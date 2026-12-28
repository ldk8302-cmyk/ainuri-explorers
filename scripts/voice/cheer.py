# ⏸️ 지금은 쓰지 않아요: 사용자 요청으로 칭찬도 모두 구글 목소리로 바꿨어요(docs/voice-google.md). 되돌릴 때를 위해 남겨 둬요
# 🎉 칭찬 · 축하하는 말(src/data/cheer.ts) 녹음 — 여섯 살 여자아이가 친구를 신나게 축하하는 목소리(사용자가 듣고 고른 목소리 · 바꾸지 않아요)
# 목소리: Qwen3-TTS 1.7B(Apache 2.0 — 만든 소리를 자유롭게 쓸 수 있어요). cast/hayul.ogg 로 만든 축하 견본이 기준(cast/cheer.ogg · 380Hz쯤)이에요. 실제 아이 목소리가 아니에요
#   CHEER_OUT=c.json npx vitest run cheer
#   PART=0/2 python3 cheer.py make c.json <폴더> <Base 모델>      # 말마다 여러 번 만들어 가장 또렷하고 신나는 것을 골라요
#   python3 cheer.py join c.json <폴더> ../../public/voice       # mp3 · 낱말 시간표 · 목록 · 소리 크기(-14 LUFS)
import difflib, json, os, sys, zlib
os.environ.setdefault("BOOK", "pu")
import numpy as np, soundfile as sf
from story_cast import SR, tidy, pitch, listen, starts, norm, speak
HERE = os.path.dirname(os.path.abspath(__file__)); REFS = os.environ.get("CHEER_REF") or os.path.join(HERE, "cast", "cheer.ogg"); TH = int(os.environ.get("THREADS", "2"))
REF = "정답이에요! 우와, 맞았어요! 정말 잘했어요! 축하해요! 백 점이에요!"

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

def make(src, out, path):
    torch, asr, m = tools(path); k, n = map(int, os.environ.get("PART", "0/1").split("/")); y, sr = sf.read(REFS, dtype="float32"); f0 = pitch(y)[0]; P = m.create_voice_clone_prompt(ref_audio=(y, sr), ref_text=REF)
    for i, (h, t) in enumerate(json.load(open(src)).items()):
        p = os.path.join(out, h)
        if i % n != k or os.path.exists(p + ".json"): continue
        best = None
        for s in range(int(os.environ.get("SEED", "0")), int(os.environ.get("SEED", "0")) + int(os.environ.get("TAKES", "5"))):
            torch.manual_seed(s * 1000 + zlib.crc32(t.encode()) % 997); a, sr = m.generate_voice_clone(text=speak(t, "ko"), language="Korean", voice_clone_prompt=P, **opts(t, .8)); y = tidy(a[0], sr)
            f, wd = pitch(y); q, got = listen(asr, y, t.replace('백 점', '100점')); q = max(q, same(got, t)); per = len(y) / SR / max(4, len(norm(t))); dp = 12 * np.log2(f / f0)
            sc = q + min(wd, 14) * .012 - max(0, -dp - 1.5) * .06 - max(0, dp - 5) * .05 - max(0, per - .36) * 1.5  # 또렷하고 · 높낮이가 살아 있고 · 처지지 않게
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
    make(*a[:3]) if c == "make" else join(*a[:3])
