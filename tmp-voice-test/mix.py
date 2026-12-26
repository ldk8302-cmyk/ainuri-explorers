# 푸언니 1권 첫 쪽: 설명은 Chirp 3: HD, 채빈 · 채은이 대사는 지금 앱 녹음에서 잘라 이어요(테스트용, 이 폴더에만 저장)
#   python3 -B tmp-voice-test/mix.py Leda
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from page import LINES, OUT, ROOT, SR, chirp, join, key, loud, old, sound
TM = json.load(open(os.path.join(ROOT, "public/voice/tm.json"))); W = SR // 100

def talk(t):
    """설명과 대사 사이의 가장 긴 쉼을 찾아 대사만(낱말 시간표 앞뒤 0.7초 안에서)"""
    y = old(t); at = TM[key(t)][len(t.split('"')[0].split())] / 1000
    e = np.sqrt((y[:len(y) // W * W].reshape(-1, W) ** 2).mean(1)); q = e < e.max() * .03; best = (0, 0); k = 0
    for i in range(max(0, int(at * 100) - 70), min(len(q), int(at * 100) + 70)):
        k = k + 1 if q[i] else 0
        if k > best[0]: best = (k, i)
    n, end = best; print(f"  대사 시작 {at:.2f}초 · 쉼 {n * 10}ms ({(end - n + 1) / 100:.2f}~{(end + 1) / 100:.2f}초)")
    assert n >= 8, "쉼이 너무 짧아요: " + t
    y = y[(end - n // 2) * W:].copy(); y[:W] *= np.linspace(0, 1, W); return y

def trim(y): a, b = sound(y); return y[max(0, int((a - .03) * SR)):int((b + .08) * SR)]
def even(y): return y * 10 ** ((-20 - loud(y)) / 20)  # 두 목소리 크기를 같게(마지막에 join 이 -14 LUFS 로)

if __name__ == "__main__":
    name = sys.argv[1]; say = [t.split('"')[0].strip() for t in LINES]
    with ThreadPoolExecutor(5) as ex: N = list(ex.map(lambda a: chirp(name, *a), enumerate(say)))
    rows = []
    for t, y in zip(LINES, N):
        y = even(trim(y))
        if '"' in t: y = np.concatenate([y, np.zeros(int(SR * .3), np.float32), even(trim(talk(t)))])
        rows.append(y.astype(np.float32))
    join(f"pu1_mix_{name.lower()}", rows)
