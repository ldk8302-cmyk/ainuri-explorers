# 🐲 누리의 아기 목소리 녹음
# 목소리: Qwen3-TTS 1.7B(Apache 2.0 — 만든 소리를 자유롭게 쓸 수 있어요). 실제 사람 목소리를 따라 한 것이 아니라, 아래 설명(DESIGN)으로 새로 만든 목소리예요
#   기준 녹음 scripts/voice/nuri-ref.mp3 — 새 말을 더해도 늘 이 녹음과 같은 목소리로 만들어요
#   NURI_OUT=nuri.json npx vitest run nurisay
#   python3 scripts/voice/nuri.py nuri.json public/voice/nuri <Base 모델 폴더>        # 없는 녹음만 만들어요(다시 만들려면 그 파일을 지워요)
#   python3 scripts/voice/nuri.py design <저장할 wav> <VoiceDesign 모델 폴더>        # 목소리를 아예 새로 지을 때만
# 만든 뒤 힌트 없이 다시 들어 보고, 글과 많이 다르면 다시 만들어 가장 또렷한 것을 골라요
# 준비: pip install qwen-tts faster-whisper librosa · ffmpeg · huggingface 의 Qwen/Qwen3-TTS-12Hz-1.7B-Base(-VoiceDesign)
import difflib, json, os, re, sys
import librosa, numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
HERE = os.path.dirname(os.path.abspath(__file__)); torch.set_num_threads(int(os.environ.get("THREADS", os.cpu_count() or 2)))
DESIGN = "A tiny, adorable 4-year-old Korean girl. Very soft, sweet, innocent and loving voice with a light airy tone and slightly babyish pronunciation. She speaks slowly and gently, smiling warmly, with a little giggle in her voice. Never bratty, never shouting, never sharp."
REF = "안녕! 나는 누리야. 같이 탐험하자! 오늘도 같이 공부하자! 배가 고파. 밥 줄래? 냠냠, 맛있다. 고마워!"
norm = lambda s: re.sub(r"[^0-9A-Za-z가-힣]", "", s)
clean = lambda t: t.replace("쏴아~ 아이 시원해!", "쏴아! 아이, 시원해!").replace("콜콜…", "콜콜,").replace("~", "").replace("…", "..")

def model(p): return Qwen3TTSModel.from_pretrained(p, device_map="cpu", dtype=torch.bfloat16)

def main():
    if sys.argv[1] == "design":
        torch.manual_seed(1); w, sr = model(sys.argv[3]).generate_voice_design(text=REF, language="Korean", instruct=DESIGN); sf.write(sys.argv[2], w[0], sr); return
    from faster_whisper import WhisperModel
    from polish import SR, LEAD, TAIL, load, save, sound
    M, OUT = json.load(open(sys.argv[1])), sys.argv[2]; os.makedirs(OUT, exist_ok=True); raw = os.environ.get("RAW")  # RAW: 이미 만든 wav 가 있는 폴더
    k, n = map(int, os.environ.get("PART", "0/1").split("/"))
    todo = [(h, t) for i, (h, t) in enumerate(M.items()) if i % n == k and not os.path.exists(os.path.join(OUT, h + ".mp3"))]
    asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8", cpu_threads=2); m = P = None; bad = []
    for h, t in todo:
        best = None
        for seed in range(int(os.environ.get("SEED", "1")), int(os.environ.get("SEED", "1")) + 5):
            f = raw and os.path.join(raw, h + ".wav")
            if f and best is None and os.path.exists(f): w, sr = sf.read(f, dtype="float32")
            else:
                if m is None: m = model(sys.argv[3]); r = load(os.path.join(HERE, "nuri-ref.mp3")); P = m.create_voice_clone_prompt(ref_audio=(r, SR), ref_text=REF)
                torch.manual_seed(seed); ws, sr = m.generate_voice_clone(text=clean(t), language="Korean", voice_clone_prompt=P, temperature=0.7, subtalker_temperature=0.7); w = ws[0]
            y = librosa.resample(np.asarray(w, np.float32), orig_sr=sr, target_sr=SR)
            heard = "".join(s.text for s in asr.transcribe(librosa.resample(y, orig_sr=SR, target_sr=16000), language="ko", beam_size=3)[0])
            q = difflib.SequenceMatcher(None, norm(t), norm(heard), autojunk=False).ratio(); per = len(y) / SR / max(1, len(norm(t)))
            if per > 0.42: q -= 0.2  # 말이 끝난 뒤 길게 늘어지거나 딴소리가 붙은 것
            if best is None or q > best[0]: best = (q, y, heard)
            if q >= 0.9: break
        q, y, heard = best
        if q < 0.85: bad.append((round(q, 2), t, heard))
        a, b = sound(y); y = y[int(max(0, a - LEAD) * SR):int((b + TAIL) * SR)].copy()
        k = librosa.feature.rms(y=y)[0]; y *= 0.09 / max(1e-6, np.sqrt((k[k > k.max() * .1] ** 2).mean()))  # 말마다 크기를 같게
        p = np.abs(y).max(); y *= min(1, 0.95 / p); f = int(SR * 0.03); y[-f:] *= np.linspace(1, 0, f)
        save(y, os.path.join(OUT, h + ".mp3")); print(round(q, 2), t, flush=True)
    json.dump(sorted(M), open(os.path.join(OUT, "index.json"), "w"), separators=(",", ":"))
    print("만듦", len(todo), "다시 들어 보기", bad)
main()
