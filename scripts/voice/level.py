# 🔊 책이 내는 소리 크기를 하나로 맞춰요(한국어 · 영어 · 퀴즈 보기 · 오늘의 영어). 책을 새로 녹음하면 마지막에 꼭 돌려요
#   BOOK=ocean BOOK_OUT=/tmp/ocean.json npx vitest run tests/unit/voice.test.ts
#   python3 scripts/voice/level.py /tmp/ocean.json public/voice [--check]
# - 기준: 새 동화 목소리의 크기(-14 LUFS). 기준에서 2.5dB 넘게 벗어난 녹음만 고치고, 이미 맞는 녹음은 건드리지 않아요
# - 튀는 소리는 리미터로 눌러 찌그러지지 않게 해요. 길이와 낱말 시간표(tm.json)는 그대로예요
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from polish import SR, load, save
GOAL, OK = -14.0, 2.5

def loud(x):
    e = subprocess.run(["ffmpeg", "-nostats", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-af", "apad=pad_dur=1,ebur128", "-f", "null", "-"], input=x.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    return float(re.search(r"I:\s+(-?[\d.]+)", e[e.rfind("Summary"):])[1])

def limit(x, top=0.85):
    """앞을 5ms 내다보고 부드럽게 누르는 리미터(시간이 밀리지 않아요)"""
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    g = np.minimum(1, top / np.maximum(np.abs(x), 1e-9)); w = SR // 100
    return x * uniform_filter1d(minimum_filter1d(g, 2 * w + 1), w)

def fix(p, check):
    x = load(p); a = loud(x)
    if abs(a - GOAL) <= OK or a < -60: return a, a
    if check: return a, None
    y, g = x, GOAL - a
    for _ in range(4):
        y = limit(x * 10 ** (g / 20)); d = GOAL - loud(y)
        if abs(d) < .4: break
        g += d
    assert len(y) == len(x); save(y, p)
    return a, loud(load(p))

if __name__ == "__main__":
    H, dst, check = json.load(open(sys.argv[1])), sys.argv[2], "--check" in sys.argv; bad = 0
    for l in H: # ko · en · st(학습방 목소리)
        ps = [os.path.join(dst, "" if l == "en" else l, h + ".mp3") for h in H[l]]; no = [p for p in ps if not os.path.exists(p)]
        with ThreadPoolExecutor(3) as ex: r = list(ex.map(lambda p: fix(p, check), [p for p in ps if os.path.exists(p)]))
        z = [b if b is not None else a for a, b in r]; far = sum(abs(v - GOAL) > OK for v in z); bad += far
        print(l, "녹음", len(r), "녹음 없음", len(no), "고침", sum(a != b and b is not None for a, b in r), "| 가운데", np.median(z), "가장 작은/큰", min(z), max(z), "| 벗어난 것", far, flush=True)
    sys.exit(1 if check and bad else 0)
