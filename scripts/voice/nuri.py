# 🐲 누리의 아기 목소리 녹음
# 목소리: Supertonic 3(OpenRAIL-M) 한국어 F2 → 입 모양(포먼트)까지 SMALL 반음 작게 + 높이만 HIGH 반음 더 올려서 아기처럼
#   NURI_OUT=nuri.json npx vitest run nurisay
#   python3 scripts/voice/nuri.py nuri.json public/voice/nuri
# 만든 뒤 faster-whisper로 다시 들어 보고, 글과 많이 다르면 설정을 바꿔 다시 만들어요
# 준비: pip install supertonic pedalboard faster-whisper librosa · ffmpeg
import difflib, json, os, re, sys
import librosa, numpy as np
from faster_whisper import WhisperModel
from pedalboard import time_stretch
from supertonic import TTS
from polish import SR as OUT_SR, LEAD, TAIL, save, sound
VOICE, SMALL, HIGH = os.environ.get("NU_VOICE", "F2"), float(os.environ.get("NU_SMALL", "4")), float(os.environ.get("NU_HIGH", "3"))
M, OUT = json.load(open(sys.argv[1])), sys.argv[2]; os.makedirs(OUT, exist_ok=True)
tts = TTS(auto_download=os.environ.get("HF_HUB_DISABLE_XET") == "1"); style = tts.get_voice_style(voice_name=VOICE)
asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8")
norm = lambda s: re.sub(r"[^0-9A-Za-z가-힣]", "", s)
up = lambda x, n, keep: time_stretch(x[None], tts.sample_rate, stretch_factor=1.0, pitch_shift_in_semitones=n, high_quality=True, preserve_formants=keep)[0]
bad = []
# 이미 있는 녹음은 건너뛰어요(다시 만들려면 그 파일을 지워요). PART=0/2 처럼 나눠서 함께 돌릴 수 있어요
k, n = map(int, os.environ.get("PART", "0/1").split("/"))
todo = [(h, t) for i, (h, t) in enumerate(M.items()) if i % n == k and not os.path.exists(os.path.join(OUT, h + ".mp3"))]
for h, t in todo:
    best = None
    for steps, speed in ((20, 0.98), (28, 0.92), (36, 1.02), (24, 0.88)):
        w, _ = tts.synthesize(t.replace("~", ""), voice_style=style, lang="ko", total_steps=steps, speed=speed)
        y = up(up(np.asarray(w).reshape(-1).astype(np.float32), SMALL, False), HIGH, True)
        heard = "".join(s.text for s in asr.transcribe(librosa.resample(y, orig_sr=tts.sample_rate, target_sr=16000), language="ko", beam_size=3)[0])
        q = difflib.SequenceMatcher(None, norm(t), norm(heard), autojunk=False).ratio()
        if best is None or q > best[0]: best = (q, y, heard)
        if q >= 0.93: break
    q, y, heard = best
    if q < 0.85: bad.append((round(q, 2), t, heard))
    y = librosa.resample(y, orig_sr=tts.sample_rate, target_sr=OUT_SR); y *= 0.9 / max(1e-6, np.abs(y).max())
    a, b = sound(y); y = y[int(max(0, a - LEAD) * OUT_SR):int((b + TAIL) * OUT_SR)].copy()
    f = int(OUT_SR * 0.03); y[-f:] *= np.linspace(1, 0, f)
    save(y, os.path.join(OUT, h + ".mp3"))
    print(round(q, 2), t, flush=True)
json.dump(sorted(M), open(os.path.join(OUT, "index.json"), "w"), separators=(",", ":"))
print("만듦", len(todo), "다시 들어 보기", bad)
