# 📦 녹음 파일을 작게(같은 mp3 · 소리 성격에 맞춰 크기를 정하는 VBR V7): python3 scripts/voice/shrink.py public/voice/st public/voice/ko …
# - 되풀이해 줄이면 소리가 나빠져요. 이미 줄인 파일(머리표 "Xing" = VBR)은 저절로 건너뛰어요. 멈췄다 다시 돌려도 돼요
# - 하나씩 원본과 견줘요: 길이 · 시작 시점 · 크기 · 소리 모양. 하나라도 어긋나거나 5%도 안 줄면 원본을 그대로 둬요
# - 새 녹음(google_tts.py · polish.py)은 처음부터 이 크기로 저장돼서 따로 돌리지 않아도 돼요
import glob, os, subprocess, sys, time
from concurrent.futures import ProcessPoolExecutor
import numpy as np
SMALL = ["-c:a", "libmp3lame", "-q:a", "7"]

def pcm(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float32)

def one(p):
    n = os.path.getsize(p)
    with open(p, "rb") as f:
        if b"Xing" in f.read(600): return p, "이미", n, n
    q = p + ".tmp.mp3"
    try:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p, "-map_metadata", "-1", *SMALL, "-ac", "1", q], check=True); m = os.path.getsize(q)
        if m > n * .95: return p, "안 줄어듦", n, n
        a, b = pcm(p), pcm(q)
        if len(a) != len(b): return p, f"길이 {len(b) - len(a)}", n, n
        ra, rb = np.sqrt((a * a).mean()), np.sqrt((b * b).mean()); c = float((a * b).mean() / max(1e-12, ra * rb)); d = 20 * np.log10(max(rb, 1e-9) / max(ra, 1e-9))
        if abs(d) > .3 or c < .97: return p, f"소리 다름 {d:.2f}dB {c:.3f}", n, n   # 시작이 밀려도 여기서 걸려요
        os.replace(q, p); return p, "ok", n, m
    except Exception as e: return p, f"실패 {e}", n, n
    finally:
        if os.path.exists(q): os.remove(q)

if __name__ == "__main__":
    L = sorted(f for d in sys.argv[1:] for f in glob.glob(os.path.join(d, "*.mp3")) if not f.endswith(".tmp.mp3")); t = time.time(); C, A, B = {}, 0, 0
    with ProcessPoolExecutor(int(os.environ.get("JOBS", "3"))) as X:
        for i, (p, r, n, m) in enumerate(X.map(one, L, chunksize=16), 1):
            k = r.split()[0]; C[k] = C.get(k, 0) + 1; A += n; B += m
            if k not in ("ok", "이미", "안"): print("원본 그대로:", p, r, flush=True)
            if i % 1000 == 0 or i == len(L): print(i, "/", len(L), C, f"{A / 1e6:.1f} → {B / 1e6:.1f}MB", round(time.time() - t), "초", flush=True)
