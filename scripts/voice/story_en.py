# 그림책 영어 낭독 녹음 + 낱말 시간표 — 아이가 듣고 따라 말할 수 있게 천천히(빠르기 0.7, 낱말을 끊지 않고 자연스럽게)
# (story_ko.py와 같은 방법 · 같은 목소리 F1 · 영어로)
# 목소리: Supertonic 3(Supertone, OpenRAIL-M · 만든 소리는 자유롭게 쓸 수 있어요) — 한국어 여자 목소리 F1
# 낱말 시간표: faster-whisper(small)로 녹음을 다시 들어 낱말마다 시작 시각을 찾고, 원래 글의 어절에 맞춰요
# 1) STORY_OUT=en.json npx vitest run voice
# 2) python3 scripts/voice/story_en.py en.json public/voice [목소리 F1]
# 결과: public/voice/<해시>.mp3 · public/voice/index.json · public/voice/tm.json에 {해시: [낱말마다 시작 ms]}
import json, os, sys, re, subprocess, difflib
import numpy as np
from supertonic import TTS
from faster_whisper import WhisperModel
from polish import polish_en, shift
CORPUS, OUT = sys.argv[1], sys.argv[2]
VOICE = sys.argv[3] if len(sys.argv) > 3 else "F1"
SPEED = float(os.environ.get("SPEED", "0.7"))
KO = OUT
M = json.load(open(CORPUS))
if os.environ.get("ONLY"): M = {h: t for h, t in M.items() if h in os.environ["ONLY"].split(",")}
tmp = os.path.join(OUT, "tm.json"); TM = json.load(open(tmp)) if os.path.exists(tmp) else {}
tts = TTS(auto_download=False); style = tts.get_voice_style(voice_name=VOICE)
asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8")
norm = lambda s: re.sub(r"[^0-9A-Za-z가-힣]", "", s)

def load16k(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def timings(text, wav16):
    segs, _ = asr.transcribe(wav16, language="en", word_timestamps=True, beam_size=5, initial_prompt=re.sub(r"[“”‘’\"]", "", text), vad_filter=False)
    heard, at = "", []
    for s in segs:
        for w in s.words or []:
            c = norm(w.word)
            for i, ch in enumerate(c):
                heard += ch; at.append(w.start + (w.end - w.start) * i / max(1, len(c)))
    toks = text.split(); ours, owner = "", []
    for ti, t in enumerate(toks):
        for ch in norm(t): ours += ch; owner.append(ti)
    sm = difflib.SequenceMatcher(None, ours, heard, autojunk=False)
    hit = [None] * len(ours)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): hit[a + k] = at[b + k]
    st = [None] * len(toks)
    for i, ti in enumerate(owner):
        if st[ti] is None and hit[i] is not None: st[ti] = hit[i]
    # 못 찾은 어절은 앞뒤 사이를 글자 수로 나눠 채워요
    known = [i for i, v in enumerate(st) if v is not None]
    if not known: return None, 0
    for i in range(len(st)):
        if st[i] is None:
            p = max([k for k in known if k < i], default=None); q = min([k for k in known if k > i], default=None)
            if p is None: st[i] = max(0, st[q] - 0.3 * (q - i))
            elif q is None: st[i] = st[p] + 0.35 * (i - p)
            else: st[i] = st[p] + (st[q] - st[p]) * (i - p) / (q - p)
    for i in range(1, len(st)): st[i] = max(st[i], st[i - 1] + 0.08)
    return [round(v * 1000) for v in st], sm.ratio()

# 🌊 바다 이야기의 한국 이름(Gyeol · Saebom)은 영어 목소리로 읽으면 '다이올 · 사이범'처럼 들려요.
#    그 이름만 같은 목소리(F1)의 한국어로 읽어 이어 붙여요(화면 글자는 그대로 · 낱말 시간표는 다시 들어 맞춰요)
#    🦖 「공룡 박사 주환이」의 친구 이름(Juhwan · Chaebin …)도 같은 방법으로 우리말로 읽어요
NAME_KO = {"Gyeol's": "결즈", "Saebom's": "새봄즈", "Gyeol": "결", "Saebom": "새봄",
           "Juhwan's": "주환즈", "Juhwan": "주환", "Chaebin": "채빈", "Hayul": "하율", "Jia": "지아", "Somin": "소민", "Roun": "로운",
           "Siwoo's": "시우즈", "Siwoo": "시우", "Somi": "소미", "Pooh Unni's": "푸언니즈", "Pooh Unni": "푸언니", "Hwarang Gwanchang": "화랑 관창",
           # 🏮 「푸언니 마을의 노란 등불」: 화면 글자는 그대로, 읽는 소리만 우리말로
           "Pu Unni's": "푸언니즈", "Pu Unni": "푸언니", "Chaebin's": "채빈즈", "Chae-eun's": "채은즈", "Chae-eun": "채은", "Kongi": "콩이", "Mongi": "몽이", "Apple Pu": "애플푸"}
NAME_RE = re.compile(r"\b(" + "|".join(sorted(map(re.escape, NAME_KO), key=len, reverse=True)) + r")(?![A-Za-z])")
SR = 44100
def _trim(w):
    w = np.asarray(w).reshape(-1); a = np.abs(w); nz = np.where(a > a.max() * 0.02)[0]
    return w[max(0, nz[0] - 400): nz[-1] + 800] if len(nz) else w
def synth(say, steps, speed):
    if not NAME_RE.search(say):
        return tts.synthesize(say, voice_style=style, lang="en", total_steps=steps, speed=speed, silence_duration=0.6)[0]
    out = []
    for x in NAME_RE.split(say):
        if not x: continue
        if x in NAME_KO: w = tts.synthesize(NAME_KO[x], voice_style=style, lang="ko", total_steps=steps, speed=speed + 0.1)[0]
        else:
            x2 = x.strip(" ,")
            if not re.search(r"[A-Za-z]", x2): out.append(np.zeros(int(0.12 * SR), np.float32)); continue
            w = tts.synthesize(x2, voice_style=style, lang="en", total_steps=steps, speed=speed)[0]
        out += [_trim(w), np.zeros(int(0.06 * SR), np.float32)]
    out.append(np.zeros(int(0.6 * SR), np.float32))
    return np.concatenate(out).astype(np.float32)

bad = []
for n, (h, t) in enumerate(M.items()):
    say = re.sub(r"(?<=[A-Za-z])’(?=[A-Za-z])", "'", t)  # It’s · I’m 처럼 낱말 속 ’ 는 ' 로(지우면 Its · Im 으로 읽어요)
    say = say.replace("“", "").replace("”", "").replace("‘", "").replace("’", "")
    say = re.sub(r"\b[A-Z]{3,}\b", lambda m: m.group().capitalize(), say)  # POP · WHOOOOSH 처럼 대문자 낱말은 한 글자씩 읽지 않게(OK 는 그대로)
    say = re.sub(r"([A-Za-z])\1{2,}", r"\1\1", say)  # Whoooosh → Whoosh(늘인 글자는 두 개까지만 — 길면 소리를 빼먹어요)
    say = re.sub(r"\bT\. rex\b", "tee rex", say)  # 🦖 T. rex는 점에서 끊지 않고 "티 렉스"로
    wp = os.path.join(KO, h + ".wav")
    # 다시 들어 본 글이 원래 글과 많이 다르면(발음이 뭉개짐) 설정을 바꿔 다시 만들어요 — 가장 잘 들린 것을 골라요
    best = None
    for steps, speed in ((24, SPEED), (32, SPEED), (40, SPEED + 0.04)):
        wav = synth(say, steps, speed)
        tts.save_audio(wav, wp)
        tm, ratio = timings(t, load16k(wp))
        if best is None or ratio > best[1]: best = (tm, ratio, wav)
        if ratio >= 0.9: break
    tm, ratio, wav = best; tts.save_audio(wav, wp)
    if tm is None or ratio < 0.85: bad.append((round(ratio, 2), t))
    if tm: TM[h] = tm
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wp, "-af", "apad=pad_dur=0.15", "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "48k", wp + ".raw.mp3"], check=True)
    ms = polish_en(wp + ".raw.mp3", os.path.join(KO, h + ".mp3"))  # 앞의 빈 소리를 줄여요(polish.py)
    if tm: TM[h] = shift(tm, ms)
    os.remove(wp); os.remove(wp + ".raw.mp3")
    print(n + 1, len(M), round(ratio, 2), t[:24], flush=True)
json.dump(TM, open(tmp, "w"), separators=(",", ":"))
idx = os.path.join(KO, "index.json")
old = set(json.load(open(idx))) if os.path.exists(idx) else set()
json.dump(sorted(old | set(M)), open(idx, "w"), separators=(",", ":"))
print("만듦", len(M), "다시 들어 보기", bad)
