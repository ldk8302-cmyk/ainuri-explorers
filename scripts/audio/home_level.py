# 🔊 홈 곡 세 가지가 앱에서 나는 크기를 재요: python3 scripts/audio/home_level.py
#   src/core/sound.ts 의 HOME_TUNE(크기 곡선)을 걸고, 모노는 두 스피커로 나오는 크기(+3dB)로 재요. 폰 = 낮은 소리가 안 나는 작은 스피커
import os, re, subprocess
import numpy as np
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); SR = 44100
src = open(os.path.join(R, "src/core/sound.ts"), encoding="utf-8").read(); src = src[src.index("export const HOME_TUNE"):]; src = src[:src.index("};")]
for f, body in re.findall(r'"(audio/[^"]+)": \[(\[.*\])\]', src):
    P = [(float(a), float(b)) for a, b in re.findall(r"\[([\d.]+), (-?[\d.]+)\]", body)]
    n = int(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "stream=channels", "-of", "csv=p=0", os.path.join(R, "public", f)]).split()[0])
    y = np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-i", os.path.join(R, "public", f), "-f", "f32le", "-ar", str(SR), "-"]), np.float32).reshape(-1, n)
    if n == 1: y = np.repeat(y, 2, axis=1)
    for name, g in (("전", np.zeros(len(y))), ("후", np.interp(np.arange(len(y)) / SR, [p[0] for p in P], [p[1] for p in P]))):
        z = (y * (10 ** ((g - 12) / 20))[:, None]).astype(np.float32); out = [f"{f[10:-4]:6} {name}"]
        for lab, af in (("전체", ""), ("폰", "highpass=f=250,highpass=f=250,")):
            e = subprocess.run(["ffmpeg", "-nostats", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-af", af + "ebur128", "-f", "null", "-"], input=z.tobytes(), capture_output=True).stderr.decode()
            v = [float(x) + 12 for x in re.findall(r" S: *(-?[\d.]+)", e)][29:]; I = float(re.findall(r"I: +(-?[\d.]+) LUFS", e)[-1]) + 12
            out.append(f"{lab} {I:.1f} (처음 15초 {np.mean(v[:120]):.1f} · 조용/보통/큰 {np.percentile(v, 10):.1f}/{np.median(v):.1f}/{np.percentile(v, 90):.1f})")
        print(" | ".join(out))
