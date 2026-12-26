# 푸언니 1권 첫 쪽을 모두 Chirp 3: HD 로: 설명 Leda · 채빈 Achernar · 채은 Erinome(테스트용, 이 폴더에만 저장)
#   python3 -B tmp-voice-test/kids.py · 두 번째 파일은 아이 대사만 UP 반음 올린 것 · 준비: pip install pedalboard scipy requests
import os, time
import numpy as np
import page
from mix import LINES, SR, chirp, even, join, trim
from pedalboard import time_stretch
KID = {1: "Achernar", 2: "Erinome", 3: "Achernar"}; UP = float(os.environ.get("UP", "4"))

def say(name, i, t, rate):
    page.RATE = rate
    for n in range(4):
        try: return even(trim(chirp(name, i, t)))
        except SystemExit as e:
            if "429" not in str(e) or n == 3: raise
            time.sleep(8 * (n + 1))  # 잠깐 많이 보내면 막혀요

def young(y): return time_stretch(y.astype(np.float32)[None, :], SR, stretch_factor=1.0, pitch_shift_in_semitones=UP, high_quality=True, preserve_formants=False)[0]

if __name__ == "__main__":
    N = [say("Leda", i, t.split('"')[0].strip(), .9) for i, t in enumerate(LINES)]
    K = {i: say(v, i + 10, LINES[i].split('"')[1], .95) for i, v in KID.items()}
    for name, f in (("pu1_kids_chirp", lambda y: y), ("pu1_kids_chirp_up", young)):
        join(name, [np.concatenate([y, np.zeros(int(SR * .3), np.float32), even(f(K[i]))]).astype(np.float32) if i in K else y.astype(np.float32) for i, y in enumerate(N)])
