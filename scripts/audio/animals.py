"""76단계: 모험 「동물 농장」의 동물 소리 — 실제 농장 녹음(CC0)을 다듬어 public/audio/ani/ 에 넣어요.
쓰는 법: python3 scripts/audio/animals.py <ESC-50 에서 받은 wav 폴더>
받은 곳과 허가는 docs/ani.md 에 있어요."""
import subprocess, sys
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt
SR = 44100
SRC, OUT = Path(sys.argv[1]), Path("public/audio/ani")
# 이름: (녹음, 시작, 끝, 낮은 잡음 자르기 Hz)
CUTS = {"hen": ("4-197103-A-6", 0.40, 2.84, 180), "cow": ("3-163727-A-3", 0.02, 1.98, 60), "sheep": ("1-121951-A-8", 0.68, 1.74, 200), "pig": ("3-257858-A-2", 2.70, 4.80, 90)}
CUTS |= {  # 78단계: 새싹 섬 이야기
  "cat": ("5-214759-A-5", 0, 3, 150), "dog": ("3-155312-A-0", 0, 2.6, 100), "bird": ("2-122616-A-14", 0, 3, 500), "brush": ("3-139331-A-27", .2, 3.2, 200), "snore": ("3-151557-B-28", 0, 3.7, 50), "knock": ("2-134915-A-30", 0, 2.2, 60),
  "waves": ("4-204618-A-11", 0, 4.4, 40), "horn": ("2-54086-A-43", 0, 2.1, 80), "fire": ("4-181563-A-12", .5, 3.7, 60), "siren": ("2-70936-A-42", 0, 3.4, 150), "rain": ("1-56311-A-10", .3, 3.8, 80), "alarm": ("2-102435-A-37", 0, 2.5, 150)}
OUT.mkdir(parents=True, exist_ok=True)
for k, (f, a, b, hp) in CUTS.items():
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(SRC / (f + ".wav")), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = sosfilt(butter(2, hp, "hp", fs=SR, output="sos"), np.frombuffer(r, np.float32).astype(np.float64))[int(a * SR):int(b * SR)].copy()
    n = int(SR * 0.012); x[:n] *= np.linspace(0, 1, n); n = int(SR * 0.12); x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2
    w = int(SR * 0.25); x *= 10 ** (-15 / 20) / np.sqrt(np.max(np.convolve(x * x, np.ones(w) / w, "valid")))
    c = 10 ** (-1.2 / 20); x = np.where(np.abs(x) > 0.6, np.sign(x) * (0.6 + (c - 0.6) * np.tanh((np.abs(x) - 0.6) / (c - 0.6))), x)
    p = OUT / (k + ".mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "128k", str(p)], input=x.astype(np.float32).tobytes(), check=True)
    print(k, round(len(x) / SR, 2), "초", p.stat().st_size // 1024, "KB")
