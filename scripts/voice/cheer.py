# 🎉 칭찬 · 축하하는 말(src/data/cheer.ts) 녹음 — 어린이 방송 진행자처럼 신나게 웃으며 축하하는 목소리
# 목소리: Qwen3-TTS 1.7B(Apache 2.0 — 만든 소리를 자유롭게 쓸 수 있어요). 설명(DESIGN)만으로 새로 만든 목소리예요(실제 사람 목소리 아님)
#   CHEER_OUT=c.json npx vitest run cheer
#   python3 cheer.py design <폴더> <VoiceDesign 모델> [씨앗…]   # 기준 목소리 후보 만들기 → 고른 것(d1을 3반음 낮춘 것 · 390Hz쯤)이 cast/cheer.ogg
#   PART=0/2 python3 cheer.py make c.json <폴더> <Base 모델>      # 말마다 여러 번 만들어 가장 또렷하고 신나는 것을 골라요
#   python3 cheer.py join c.json <폴더> ../../public/voice       # mp3 · 낱말 시간표 · 목록 · 소리 크기(-14 LUFS)
import difflib, json, os, sys, zlib
os.environ.setdefault("BOOK", "pu")
import numpy as np, soundfile as sf
from story_cast import SR, tidy, pitch, listen, starts, norm, speak
HERE = os.path.dirname(os.path.abspath(__file__)); REFS = os.environ.get("CHEER_REF") or os.path.join(HERE, "cast", "cheer.ogg"); TH = int(os.environ.get("THREADS", "2"))
DESIGN = {
    "a": "A super cheerful young Korean woman hosting a kids' TV show, celebrating with little children. Very bright, high-pitched, sparkling voice full of joy and excitement, big smile, laughing with delight, bouncy lively intonation that rises high. Warm and genuinely proud of the child.",
    "c": "A warm, cheerful Korean kindergarten teacher in her twenties praising a six-year-old with real joy. Bright, clear, slightly high voice, smiling audibly, excited but comfortable to listen to, lively rising and falling melody, soft laughter. Never shouting, never shrill.",
    "d": "A friendly Korean woman in her mid twenties, a children's TV presenter, happily praising a child sitting right next to her. Natural speaking voice, bright and warm, clearly smiling, cheerful rhythm with playful ups and downs. Medium-high pitch, close and soft, not shouting, not squeaky, not cartoonish.",
    "e": "A cheerful Korean older sister, about twenty years old, congratulating her little brother with a big smile. Sweet, bright, natural conversational voice, medium pitch, lively and playful melody, affectionate. Not shouting, not squeaky, not a cartoon voice.",
    "b": "An excited seven-year-old Korean girl cheering for her best friend. High, clear, sparkling child's voice, bursting with joy, smiling and giggling, bouncy energetic intonation. Genuine happy celebration, not reading.",
}
REF = "우와, 축하해요! 정말 정말 잘했어요! 만세! 최고예요!"

def same(got, t):
    """소리가 같은 받아쓰기(이예요 = 이에요 · 100점 = 백 점)는 맞은 것으로 쳐요"""
    e = lambda x: norm(x).replace('이예요', '이에요').replace('100', '백'); return difflib.SequenceMatcher(None, e(got), e(t), autojunk=False).ratio()

def tools(path):
    import torch
    from faster_whisper import WhisperModel
    from qwen_tts import Qwen3TTSModel as Q
    torch.set_num_threads(TH)
    return torch, WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8", cpu_threads=TH), Q.from_pretrained(path, device_map="cpu", dtype=torch.bfloat16)
opts = lambda x, t: dict(temperature=t, subtalker_temperature=t, max_new_tokens=int(12.5 * (len(norm(x)) * .4 + 3)))

def design(out, path, seeds):
    torch, asr, m = tools(path)
    for k in os.environ.get("WHO", "a,b").split(","):
        for s in seeds:
            torch.manual_seed(s); a, sr = m.generate_voice_design(text=REF, language="Korean", instruct=DESIGN[k], **opts(REF, .9)); y = tidy(a[0], sr); f, wd = pitch(y); q, h = listen(asr, y, REF)
            sf.write(os.path.join(out, f"{k}{s}.wav"), y, SR); print(k, s, "글자", round(q, 2), int(f), "Hz 폭", round(wd, 1), "길이", round(len(y) / SR, 1), h, flush=True)

def make(src, out, path):
    torch, asr, m = tools(path); k, n = map(int, os.environ.get("PART", "0/1").split("/")); y, sr = sf.read(REFS, dtype="float32"); f0 = pitch(y)[0]; P = m.create_voice_clone_prompt(ref_audio=(y, sr), ref_text=REF)
    for i, (h, t) in enumerate(json.load(open(src)).items()):
        p = os.path.join(out, h)
        if i % n != k or os.path.exists(p + ".json"): continue
        best = None
        for s in range(int(os.environ.get("SEED", "0")), int(os.environ.get("SEED", "0")) + int(os.environ.get("TAKES", "5"))):
            torch.manual_seed(s * 1000 + zlib.crc32(t.encode()) % 997); a, sr = m.generate_voice_clone(text=speak(t, "ko"), language="Korean", voice_clone_prompt=P, **opts(t, .8)); y = tidy(a[0], sr)
            f, wd = pitch(y); q, got = listen(asr, y, t.replace('백 점', '100점')); q = max(q, same(got, t)); per = len(y) / SR / max(4, len(norm(t))); dp = 12 * np.log2(f / f0)
            sc = q + min(wd, 14) * .012 - max(0, -dp - 1.5) * .06 - max(0, dp - 5) * .05 - max(0, per - .3) * 1.5  # 또렷하고 · 높낮이가 살아 있고 · 처지지 않게
            print("  ", t, round(sc, 2), round(q, 2), int(f), round(wd, 1), round(per, 2), got, flush=True)
            if best is None or sc > best[0]: best = (sc, y, q, f, wd, got)
            if sc >= 1.08: break
        sc, y, q, f, wd, got = best; sf.write(p + ".wav", y, SR); json.dump([t, round(sc, 2), round(q, 2), int(f), round(wd, 1), got], open(p + ".json", "w"), ensure_ascii=False); print("골랐어요", t, round(sc, 2), "글자", round(q, 2), int(f), "Hz 폭", round(wd, 1), flush=True)

def join(src, out, dst):
    from faster_whisper import WhisperModel
    from polish import save
    from level import GOAL, limit, loud
    asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8"); M = json.load(open(src)); tp, ip = os.path.join(dst, "tm.json"), os.path.join(dst, "ko", "index.json"); TM, IX = json.load(open(tp)), set(json.load(open(ip)))
    for h, t in M.items():
        y = sf.read(os.path.join(out, h + ".wav"), dtype="float32")[0]; y = np.concatenate([np.zeros(int(.03 * SR), np.float32), y, np.zeros(int(.12 * SR), np.float32)]); x = y; g = GOAL - loud(y)
        for _ in range(4): x = limit(y * 10 ** (g / 20)); g += GOAL - loud(x)
        save(x, os.path.join(dst, "ko", h + ".mp3")); TM[h] = [round(v * 1000) for v in starts(asr, t, x, "ko")]; IX.add(h); print(t, round(len(x) / SR, 2), "초", round(loud(x), 1), flush=True)
    json.dump(TM, open(tp, "w"), separators=(",", ":")); json.dump(sorted(IX), open(ip, "w"), separators=(",", ":"))

if __name__ == "__main__":
    c, a = sys.argv[1], sys.argv[2:]
    design(a[0], a[1], [int(x) for x in a[2:]] or [1, 2, 3, 4]) if c == "design" else make(*a[:3]) if c == "make" else join(*a[:3])
