"""72단계: 예체능 악기 소리 — 실제 악기 녹음을 다듬어 public/audio/inst/ 에 넣어요.
쓰는 법: python3 scripts/audio/instruments.py <녹음 폴더>
- 앞의 빈 소리를 자르고, 음 높이를 재고(기계가 다시 확인), 소리 크기를 똑같이 맞춰 작은 mp3로 만들어요.
- 파일 이름과 정확한 음 높이는 src/data/instSamples.ts 에 저절로 적어요.
받은 곳(docs/inst.md): VCSL · VSCO 2 CE(CC0), tonejs-instruments 의 통기타(CC BY 3.0), FluidR3 GM(MIT)
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt
SR = 44100
SRC, OUT = Path(sys.argv[1]), Path("public/audio/inst")
NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
midi = lambda s: NAMES.index(s[:-1]) + 12 * (int(s[-1]) + 1)
# 악기: (음들, 길이(초), 끝 줄이기(초), 시작으로 볼 크기 dB)
TONAL = {
  "piano": ("C3 D3 E3 C4 D4 E4 F#4 G#4 A#4 C5 D5 E5 F#5", 2.0, 0.5, -34), "guitar": ("C3 D3 E3 F3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4", 2.0, 0.6, -30),
  "violin": ("C4 E4 G4 A4 C5 E5 G5", 1.9, 0.12, -14), "recorder": ("C4 D4 E4 F#4 G#4 A#4 C5 D5", 1.9, 0.1, -20),
  "trumpet": ("C3 D#3 F3 G3 A#3", 1.9, 0.12, -20), "xylo": ("C4 G4 C5", 0.9, 0.3, -34)}
HITS = {"kung": (["frame.wav"], 0.9, 0.4), "jjak": (["clapA.wav"], 0.45, 0.2), "ttak": (["fr_castanet.wav"], 0.3, 0.12), "ching": (["tri1.wav"], 2.2, 1.2), "chal": (["tamb.wav"], 0.8, 0.4), "chik": (["fr_maraca.wav"], 0.3, 0.12)}

def load(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(r, np.float32).astype(np.float64)
    return sosfilt(butter(2, 45, "hp", fs=SR, output="sos"), x)
def env(x, w=0.006):
    n = int(SR * w); return np.sqrt(np.convolve(x * x, np.ones(n) / n, "same") + 1e-14)
def cut(x, dur, fade, db):
    e = env(x); on = int(np.argmax(e > e.max() * 10 ** (db / 20))); on = max(0, on - int(SR * 0.004))
    y = x[on:on + int(SR * dur)].copy(); a = int(SR * 0.003); y[:a] *= np.linspace(0, 1, a); f = min(len(y), int(SR * fade)); y[-f:] *= np.cos(np.linspace(0, np.pi / 2, f)) ** 2
    return y
def f0(x, near):
    """음 높이를 자기상관으로 재요. 한 옥타브 위아래까지 살펴 가장 잘 맞는 높이를 골라요"""
    s = x[int(SR * 0.12):int(SR * 0.12) + 16384]; s = s - s.mean()
    if len(s) < 8192: s = x[int(SR * 0.02):int(SR * 0.02) + 8192]
    n = len(s); F = np.fft.rfft(s * np.hanning(n), n * 4); ac = np.fft.irfft(np.abs(F) ** 2)[: n // 2]; ac /= ac[0]
    best = None
    for o in (-12, 0, 12, 24):
        f = 440 * 2 ** ((near + o - 69) / 12); lo, hi = int(SR / f / 1.05), int(SR / f * 1.05) + 2; k = lo + int(np.argmax(ac[lo:hi]))
        a, b, c = ac[k - 1], ac[k], ac[k + 1]; d = 0.5 * (a - c) / (a - 2 * b + c); v = b
        if best is None or v > best[0] + 0.04 : best = (v, SR / (k + d))
    # 낮은 옥타브도 자기상관이 높아요 → 가장 높은 옥타브부터 0.92배 안에 드는 것을 골라요
    c = []
    for o in (24, 12, 0, -12):
        f = 440 * 2 ** ((near + o - 69) / 12); lo, hi = max(2, int(SR / f / 1.05)), int(SR / f * 1.05) + 2; k = lo + int(np.argmax(ac[lo:hi])); a, b, e = ac[k - 1], ac[k], ac[k + 1]; c.append((b, SR / (k + 0.5 * (a - e) / (a - 2 * b + e))))
    m = max(v for v, _ in c); f = next(f for v, f in c if v > 0.93 * m)
    return 69 + 12 * np.log2(f / 440), m
def level(y, target):
    """가장 큰 0.25초의 크기를 똑같이, 꼭대기는 -1.2dB 아래로(넘치면 부드럽게 눌러요)"""
    n = min(len(y), int(SR * 0.25)); r = np.sqrt(np.max(np.convolve(y * y, np.ones(n) / n, "valid"))); y = y * 10 ** (target / 20) / r
    c = 10 ** (-1.2 / 20); return np.where(np.abs(y) > 0.6, np.sign(y) * (0.6 + (c - 0.6) * np.tanh((np.abs(y) - 0.6) / (c - 0.6))), y)
def save(y, name):
    p = OUT / (name + ".mp3"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "128k", str(p)], input=y.astype(np.float32).tobytes(), check=True); return p.stat().st_size
OUT.mkdir(parents=True, exist_ok=True); table, size = {}, 0
for k, (ns, dur, fade, db) in TONAL.items():
    row = []
    for n in ns.split():
        p = next(q for q in [SRC / f"{k}_{n}.wav", SRC / f"{k}_{n}.mp3", SRC / f"{k}_{n.replace('#', 's')}.mp3"] if q.exists())
        y = cut(load(p), dur, fade, db); m, c = f0(y, midi(n)); file = f"{k}-{n.replace('#', 's').lower()}"
        size += save(level(y, -15 if k in ("violin", "recorder", "trumpet") else -14), file); row.append([file, round(float(m), 2)]); print(f"{k:9}{n:4} 적힌 {midi(n)} 잰 {m:6.2f} 믿음 {c:.2f}")
    table[k] = row
for k, (fs, dur, fade) in HITS.items():
    y = cut(load(SRC / fs[0]), dur, fade, -30)
    if k == "kung":  # 휴대폰 스피커는 낮은 소리를 못 내요 → 북의 몸통 소리(250~900Hz)를 살리고 배음을 더해요
        y /= np.abs(y).max(); y = np.tanh(3 * y) * 0.6 + 2.2 * sosfilt(butter(2, [250, 900], "bp", fs=SR, output="sos"), np.tanh(4 * y))
    y = level(y, -13); size += save(y, "hit-" + k); S = np.abs(np.fft.rfft(y)) ** 2; print(k, "밝기 %.0fHz" % (np.sum(S * np.fft.rfftfreq(len(y), 1 / SR)) / S.sum()), "300Hz 위 %.2f" % (S[np.fft.rfftfreq(len(y), 1 / SR) > 300].sum() / S.sum()))
Path("src/data/instSamples.ts").write_text("/** scripts/audio/instruments.py 가 저절로 만들어요 — 악기마다 [파일, 잰 음 높이(미디 번호)] */\nexport const INST_SAMPLES: Record<string, [string, number][]> = " + json.dumps(table) + ";\nexport const HIT_SAMPLES = " + json.dumps(list(HITS)) + ";\n", encoding="utf-8")
print("모두", round(size / 1024), "KB")
