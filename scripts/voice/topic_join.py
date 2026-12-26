# 🔊 topic_cast.py 로 만든 녹음을 앱에 넣기: 소리 크기 맞춤(-14 LUFS) → mp3 · 낱말 시간표(tm.json) · index.json
#   python3 scripts/voice/topic_join.py need.json <작업 폴더> public/voice [합격 점수 0.8]
import os, sys, json, hashlib
from concurrent.futures import ProcessPoolExecutor
R = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, R)
need, src, dst = sys.argv[1:4]; OK = float(sys.argv[4]) if len(sys.argv) > 4 else .8

def job(a):
    import numpy as np, soundfile as sf, story_cast as c
    from polish import save, warm
    from level import GOAL, limit, loud
    global asr
    if "asr" not in globals():
        from faster_whisper import WhisperModel
        asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8", cpu_threads=1)
    h, t, w = a; y = sf.read(w, dtype="float32")[0]; f = int(.02 * c.SR); y[:f // 2] *= np.linspace(0, 1, f // 2); y[-f:] *= np.linspace(1, 0, f)
    tm = [round((v + .05) * 1000) for v in c.starts(asr, t, y, "ko")] if len(t.split()) > 1 else [50]
    n = len(y) / c.SR; y = warm(np.concatenate([np.zeros(int(.05 * c.SR), np.float32), c.level(y, "narr"), np.zeros(int(.12 * c.SR), np.float32)]))[:int((n + .2) * c.SR)]
    g = GOAL - loud(y)
    for _ in range(3):
        z = limit(y * 10 ** (g / 20)); d = GOAL - loud(z)
        if abs(d) < .4: break
        g += d
    save(z, os.path.join(dst, "ko", h + ".mp3")); assert len(tm) == len(t.split()), (t, tm); return h, tm

if __name__ == "__main__":
    M, G = json.load(open(need)), json.load(open(os.path.join(src, "log.json"))); J, bad = [], []
    for h, t in M.items():
        k = hashlib.md5(t.encode()).hexdigest()[:10]; ok = k in G and G[k]["sc"] >= OK
        (J if ok else bad).append((h, t, os.path.join(src, k + ".wav")))
    with ProcessPoolExecutor(int(os.environ.get("JOBS", "4"))) as ex: r = dict(ex.map(job, J, chunksize=8))
    p, q = os.path.join(dst, "tm.json"), os.path.join(dst, "ko", "index.json"); TM = json.load(open(p)); TM.update(r); json.dump(TM, open(p, "w"), separators=(",", ":"))
    json.dump(sorted(set(json.load(open(q))) | set(r)), open(q, "w"), separators=(",", ":")); print("넣음", len(r), "아직", len(bad), [t for _, t, _ in bad][:40])
