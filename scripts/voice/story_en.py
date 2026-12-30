# 그림책 영어 낭독 녹음 + 낱말 시간표 — 아이가 듣고 따라 말할 수 있게 천천히(빠르기 0.7, 낱말을 끊지 않고 자연스럽게)
# (story_ko.py와 같은 방법 · 같은 목소리 F1 · 영어로)
# 목소리: Supertonic 3(Supertone, OpenRAIL-M · 만든 소리는 자유롭게 쓸 수 있어요) — 한국어 여자 목소리 F1
# 낱말 시간표: faster-whisper(small)로 녹음을 다시 들어 낱말마다 시작 시각을 찾고, 원래 글의 어절에 맞춰요
# 1) STORY_OUT=en.json npx vitest run voice
# 2) python3 scripts/voice/story_en.py en.json public/voice [목소리 F1]
#    🔁 문장이 여럿인 줄은 SPLIT=1 을 꼭 붙여요: WARM=1 SPEED=0.72 SPLIT=1 python3 story_en.py …
# 결과: public/voice/<해시>.mp3 · public/voice/index.json · public/voice/tm.json에 {해시: [낱말마다 시작 ms]}
import json, os, sys, re, subprocess, difflib
import numpy as np
from supertonic import TTS
from faster_whisper import WhisperModel
from polish import polish_en, shift
CORPUS, OUT = sys.argv[1], sys.argv[2]
VOICE = sys.argv[3] if len(sys.argv) > 3 else "F1"
SPEED = float(os.environ.get("SPEED", "0.7"))
STRETCH = float(os.environ.get("STRETCH", "1"))  # 🐢 0.85 = 소리 높이는 그대로 두고 15% 느리게(「파란 단추의 비밀」부터: 아이들이 따라 말하기 쉽게)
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
           "Siwoo's": "시우즈", "Siwoo": "시우", "Somi": "소미", "Hyangkyung": "향경", "Harin": "하린", "Yunsik": "윤식", "Ainuri": "아이누리", "Hwarang Gwanchang": "화랑 관창",
           # 🏮 「푸언니 마을의 노란 등불」: 화면 글자는 그대로, 읽는 소리만 우리말로
           "Pu Unni's": "푸언니즈", "Pu Unni": "푸언니", "Chaebin's": "채빈즈", "Chae-eun's": "채은즈", "Chae-eun": "채은", "Kongi": "콩이", "Mongi": "몽이", "Apple Pu": "애플푸",
           # 🟢 「푸동이와 초록 단추」
           "Unni": "언니", "Pu-dong": "푸동", "Chae-dong": "채동",
           # 🌌 「견우와 직녀」
           "Gyeonu": "견우", "Jiknyeo": "직녀"}
# 🩰 「손잡고, 하나 둘 셋!」: 발레 용어는 프랑스말이에요. 영어로 읽히면 plié → "Please"처럼 틀려서 같은 목소리(F1)의 프랑스어로 읽어 이어 붙여요
FR = ("plié", "en avant", "arabesque", "jeté", "pirouette", "révérence"); NAME_KO |= {x: x for f in FR for x in (f, f.capitalize())}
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
        if x.lower() in FR: w = tts.synthesize(x + "!", voice_style=style, lang="fr", total_steps=steps, speed=speed + 0.08)[0]
        elif x in NAME_KO: w = tts.synthesize(NAME_KO[x], voice_style=style, lang="ko", total_steps=steps, speed=speed + 0.1)[0]
        else:
            x2 = x.strip(" ,")
            if not re.search(r"[A-Za-z]", x2): out.append(np.zeros(int(0.12 * SR), np.float32)); continue
            w = tts.synthesize(x2, voice_style=style, lang="en", total_steps=steps, speed=speed)[0]
        out += [_trim(w), np.zeros(int(0.06 * SR), np.float32)]
    out.append(np.zeros(int(0.6 * SR), np.float32))
    return np.concatenate(out).astype(np.float32)

def slow(w):
    if STRETCH == 1: return w
    from pedalboard import time_stretch
    return time_stretch(np.asarray(w, np.float32).reshape(1, -1), SR, stretch_factor=STRETCH, high_quality=True)[0]

def blind(text, wav16):
    """글을 알려 주지 않고 받아 적어서 빠지거나 더 읽은 낱말을 세요(우리말 이름은 빼고) → (틀린 낱말 수, 들린 글)"""
    h = " ".join(s.text for s in asr.transcribe(wav16, language="en", beam_size=5)[0])
    f = lambda s: re.sub(r"[^a-z* ]", " ", re.sub(r"[’']", "", s.lower())).replace("okay", "ok").split()
    a, b = f(NAME_RE.sub(" * ", text)), f(h); miss = 0
    for op, i, j, k, l in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal" or ("*" in a[i:j] and l - k <= 3 * a[i:j].count("*") + (j - i)): continue
        if "".join(a[i:j]) != "".join(b[k:l]): miss += max(j - i, l - k)
    return miss, h.strip()

# ✂️ SPLIT=1 : 문장마다 따로 읽어 이어 붙여요(짧은 문장 여럿을 한 번에 읽히면 "star, star"처럼 낱말을 되풀이하거나 "f… first"처럼 더듬어요)
#   문장마다 힌트 없이 다시 듣고, 낱말이 틀리거나 문장 가운데가 끊기면 다시 만들어 가장 좋은 것을 골라요
SPLIT = os.environ.get("SPLIT") == "1"; TRIES = int(os.environ.get("TRIES", "9")); PAUSE = 0.42
NUM = {"1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven"}
def gaps(x, sr=16000, least=.12):
    """문장 가운데 소리가 끊긴 곳의 수(앞뒤 빈 소리는 빼고)"""
    w = sr // 100; n = len(x) // w; e = np.sqrt((x[:n * w].reshape(n, w) ** 2).mean(axis=1)); on = np.where(e > max(.004, e.max() * .03))[0]
    return int((np.diff(on) > least * 100).sum()) if len(on) else 9
def sentences(say): return [x for x in re.split(r"(?<=[.!?…])(?<!Ms\.)\s+", say.replace('"', "")) if re.search(r"[A-Za-z]", x)]
def one(sent):
    from scipy.signal import resample_poly
    best = None
    for k in range(TRIES):
        w = _trim(slow(synth(sent, (24, 32, 40, 28, 36)[k % 5], SPEED + (0, .02, .04)[k % 3])))
        x = resample_poly(np.concatenate([np.zeros(SR // 4, np.float32), w.astype(np.float32), np.zeros(SR // 3, np.float32)]), 160, 441).astype(np.float32)
        h = " ".join(s.text for s in asr.transcribe(x, language="en", beam_size=1, temperature=0, condition_on_previous_text=False, without_timestamps=True, max_new_tokens=60)[0]).replace("ballet", "ballay").replace("Ballet", "Ballay")
        h = re.sub(r"\d", lambda m: " " + NUM.get(m.group(), m.group()) + " ", h).replace("-", " ").replace("T. Rex", "tee rex").replace("T Rex", "tee rex")
        f = lambda s: re.sub(r"[^a-z* ]", " ", re.sub(r"[’']", "", s.lower())).replace("okay", "ok").replace("t rex", "tee rex").split()
        a, b = f(NAME_RE.sub(" * ", sent).replace("-", " ")), f(h); miss = 0
        for op, i, j, q, l in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
            if op == "equal" or ("*" in a[i:j] and l - q <= 3 * a[i:j].count("*") + (j - i)): continue
            if "".join(a[i:j]) != "".join(b[q:l]): miss += max(j - i, l - q)
        cut = max(0, gaps(x) - len(re.findall(r",\s", sent)) - len(NAME_RE.findall(sent)))
        sc = miss * 2 + cut
        if best is None or sc < best[0]: best = (sc, w, h.strip(), miss, cut)
        if sc == 0: break
    if best[0]: print("  ⚠️", sent, "→", best[2], "틀림", best[3], "끊김", best[4], flush=True)
    return best[1]
def joined(say):
    out = []
    for i, x in enumerate(sentences(say)): out += ([np.zeros(int(PAUSE * SR), np.float32)] if i else []) + [one(x)]
    return np.concatenate(out + [np.zeros(int(.6 * SR), np.float32)]).astype(np.float32)

bad = []
for n, (h, t) in enumerate(M.items()):
    say = re.sub(r"(?<=[A-Za-z])’(?=[A-Za-z])", "'", t)  # It’s · I’m 처럼 낱말 속 ’ 는 ' 로(지우면 Its · Im 으로 읽어요)
    say = say.replace("“", "").replace("”", "").replace("‘", "").replace("’", "")
    say = re.sub(r"\b[A-Z]{3,}\b", lambda m: m.group().capitalize(), say)  # POP · WHOOOOSH 처럼 대문자 낱말은 한 글자씩 읽지 않게(OK 는 그대로)
    say = re.sub(r"([A-Za-z])\1{2,}", r"\1\1", say)  # Whoooosh → Whoosh(늘인 글자는 두 개까지만 — 길면 소리를 빼먹어요)
    say = re.sub(r"\b([Ss])ewed\b", r"\1owed", say)  # 🧵 sewed 를 "수드"로 읽어서 소리가 같은 sowed 로(화면 글자는 그대로)
    say = re.sub(r"\bT\. rex\b", "tee rex", say)  # 🦖 T. rex는 점에서 끊지 않고 "티 렉스"로
    if STRETCH != 1:  # 🔵 「파란 단추의 비밀」부터: 발음기호로 확인해 틀리게 읽던 말을 소리 나는 대로(화면 글자는 그대로)
        for a, b in {"Do, re, mi": "Doe, ray, me", "Achoo": "Ah, choo", "G-g-ghosts": "Guh, guh, ghosts", "Apple Pu ": "Apple Poo "}.items(): say = say.replace(a, b)
    elif SPLIT: say = say.replace("Achoo", "Ah-choo").replace("Rawr", "Rahr")
    if SPLIT: say = say.replace("ballet", "ballay").replace("Ballet", "Ballay")  # 🩰 그대로 두면 "ballot(밸럿)"으로 읽어요(힌트 없이 듣기 9번 모두)
    wp = os.path.join(KO, h + ".wav")
    # 다시 들어 본 글이 원래 글과 많이 다르면(발음이 뭉개짐) 설정을 바꿔 다시 만들어요 — 가장 잘 들린 것을 골라요
    best = None
    for steps, speed in (((0, 0),) if SPLIT else ((24, SPEED), (32, SPEED), (40, SPEED + 0.04), (28, SPEED), (36, SPEED + 0.02))):
        wav = joined(say) if SPLIT else slow(synth(say, steps, speed))
        tts.save_audio(wav, wp)
        tm, ratio = timings(t, load16k(wp))
        miss, heard = blind(t, load16k(wp)); sc = ratio - .1 * miss
        if best is None or sc > best[3]: best = (tm, ratio, wav, sc, miss, heard)
        if ratio >= 0.9 and not miss: break
    tm, ratio, wav, _, miss, heard = best; tts.save_audio(wav, wp)
    if tm is None or ratio < 0.85 or miss: bad.append((round(ratio, 2), miss, t, heard)); print("확인", miss, t, "→", heard, flush=True)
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
