# 그림책 낭독 녹음 다듬기 — 한국어 목소리를 조금 높고 밝게 + 앞뒤 빈 소리 줄이기(한국어 → 영어가 바로 이어지게)
#   python3 scripts/voice/polish.py <원본 폴더> <저장 폴더> <tm.json> ko|en
# - ko: 목소리 높이를 KO_PITCH 반음 올려요. 빠르기와 입 모양(포먼트)은 그대로라 어색하지 않아요. 원본 평균 199Hz
# - en: 높이는 그대로 두고 앞의 빈 소리만 잘라요
# - 자른 만큼 낱말 시간표(tm.json)도 당겨요
# ⚠️ 이미 다듬은 파일에 또 돌리면 계속 높아져요. 꼭 원본 폴더와 저장 폴더를 따로 두세요(story_ko.py 는 새로 만든 녹음을 알아서 다듬어요)
# 준비: pip install pedalboard numpy · ffmpeg
import json, os, subprocess, sys
import numpy as np
WARM = os.environ.get("WARM") == "1"  # 📖 동화 구연 목소리(「푸언니 마을」부터): 조금만 높이고(1반음) 낮은 소리는 포근하게, 날카로운 소리는 부드럽게
KO_PITCH = float(os.environ.get("KO_PITCH", "1" if WARM else "3"))
#   WARM=1 KO_SPEED=0.82 python3 story_ko.py … · WARM=1 SPEED=0.72 python3 story_en.py …
SR, LEAD, TAIL = 24000, 0.05, 0.12

def load(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def sound(x):
    """소리가 나는 첫 자리·끝 자리(초). 작게 사라지는 끝소리도 남게 문턱을 낮게 잡아요"""
    w = SR // 100; n = len(x) // w
    e = np.sqrt((x[:n * w].reshape(n, w) ** 2).mean(axis=1))
    on = np.where(e > max(0.0015, e.max() * 0.008))[0]
    return on[0] / 100, (on[-1] + 1) / 100

def shift(tm, ms):
    out = []
    for v in tm: out.append(max(0 if not out else out[-1] + 1, round(v - ms)))
    return out

def save(x, dst):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-c:a", "libmp3lame", "-b:a", "56k", dst], input=x.astype(np.float32).tobytes(), check=True)

def warm(y):
    from pedalboard import Pedalboard, LowShelfFilter, HighShelfFilter, Compressor, Reverb
    fx = Pedalboard([LowShelfFilter(260, 2.5), HighShelfFilter(6500, -3), Compressor(-22, 2), Reverb(room_size=.12, wet_level=.05, dry_level=.95)])
    y = fx(np.concatenate([y, np.zeros(int(SR * 0.2), np.float32)]).astype(np.float32)[None, :], SR)[0]
    return y / max(1e-6, np.abs(y).max()) * 0.85

def polish_ko(src, dst):
    from pedalboard import time_stretch
    x = load(src)
    y = time_stretch(x[None, :], SR, stretch_factor=1.0, pitch_shift_in_semitones=KO_PITCH, high_quality=True, preserve_formants=True)[0]
    if WARM: y = warm(y)
    y = y * min(1.0, 0.98 / max(1e-6, np.abs(y).max()))
    a, b = sound(y); a = max(0, a - LEAD)
    y = y[int(a * SR):int((b + TAIL) * SR)].copy()
    f = int(SR * 0.03); y[-f:] *= np.linspace(1, 0, f)
    save(y, dst)
    return a * 1000

def polish_en(src, dst):
    x = load(src)
    if WARM: x = warm(x)
    a = max(0, sound(x)[0] - LEAD) if np.abs(x).max() > 0.01 else 0
    save(x[int(a * SR):], dst)
    return a * 1000

def job(t): return t[2], (polish_ko if t[3] == "ko" else polish_en)(t[0], t[1])

if __name__ == "__main__":
    from multiprocessing import Pool
    src, dst, tmp, lang = sys.argv[1:5]
    assert os.path.realpath(src) != os.path.realpath(dst), "원본 폴더와 저장 폴더를 따로 두세요"
    TM = json.load(open(tmp)); hs = sorted(f[:-4] for f in os.listdir(src) if f.endswith(".mp3"))
    with Pool(os.cpu_count()) as p:
        for h, ms in p.imap_unordered(job, [(f"{src}/{h}.mp3", f"{dst}/{h}.mp3", h, lang) for h in hs], 8):
            if h in TM and ms: TM[h] = shift(TM[h], ms)
    json.dump(TM, open(tmp, "w"), separators=(",", ":")); print("다듬음", len(hs))
