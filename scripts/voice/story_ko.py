# 그림책 한국어 낭독 녹음 + 낱말 시간표 — 기기 목소리 대신 또렷하고 끊기지 않는 녹음으로 읽어 줘요
# 목소리: Supertonic 3(Supertone, OpenRAIL-M · 만든 소리는 자유롭게 쓸 수 있어요) — 한국어 여자 목소리 F1
# 낱말 시간표: faster-whisper(small)로 녹음을 다시 들어 낱말마다 시작 시각을 찾고, 원래 글의 어절에 맞춰요
# 1) STORY_OUT_KO=ko.json npx vitest run voice
# 2) python3 scripts/voice/story_ko.py ko.json public/voice [목소리 F1]
# 결과: public/voice/ko/<해시>.mp3 · public/voice/ko/index.json · public/voice/tm.json에 {해시: [어절마다 시작 ms]}
import json, os, sys, re, subprocess, difflib
import numpy as np
from supertonic import TTS
from faster_whisper import WhisperModel
from polish import polish_ko, shift
CORPUS, OUT = sys.argv[1], sys.argv[2]
VOICE = sys.argv[3] if len(sys.argv) > 3 else "F1"
KO = os.path.join(OUT, "ko"); os.makedirs(KO, exist_ok=True)
M = json.load(open(CORPUS))
if os.environ.get("ONLY"): M = {h: t for h, t in M.items() if h in os.environ["ONLY"].split(",")}
tmp = os.path.join(OUT, "tm.json"); TM = json.load(open(tmp)) if os.path.exists(tmp) else {}
TH = int(os.environ.get("THREADS", 0))  # 여러 갈래로 나눠 돌릴 때는 THREADS=1
tts = TTS(auto_download=False, intra_op_num_threads=TH or None); style = tts.get_voice_style(voice_name=VOICE)
asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8", cpu_threads=TH)
SP = float(os.environ.get("KO_SPEED", "0.9"))
norm = lambda s: re.sub(r"[^0-9A-Za-z가-힣]", "", s)

def load16k(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def timings(text, wav16):
    segs, _ = asr.transcribe(wav16, language="ko", word_timestamps=True, beam_size=5, initial_prompt=re.sub(r"[“”‘’\"]", "", text), vad_filter=False)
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

bad = []
for n, (h, t) in enumerate(M.items()):
    say = t.replace("“", "").replace("”", "").replace("‘", "").replace("’", "")
    say = re.sub(r"\s*[\u2600-\u27bf\u2b00-\u2bff\U0001F300-\U0001FAFF\uFE0F]", "", say)  # ⭐ 같은 그림 문자는 소리 내어 읽지 않아요
    wp = os.path.join(KO, h + ".wav")
    # 다시 들어 본 글이 원래 글과 많이 다르면(발음이 뭉개짐) 설정을 바꿔 다시 만들어요 — 가장 잘 들린 것을 골라요
    best = None
    for steps, speed in ((24, SP), (32, SP - 0.04), (40, SP + 0.04)):
        wav, dur = tts.synthesize(say, voice_style=style, lang="ko", total_steps=steps, speed=speed)
        tts.save_audio(wav, wp)
        tm, ratio = timings(t, load16k(wp))
        if best is None or ratio > best[1]: best = (tm, ratio, wav)
        if ratio >= 0.9: break
    tm, ratio, wav = best; tts.save_audio(wav, wp)
    if tm is None or ratio < 0.85: bad.append((round(ratio, 2), t))
    if tm: TM[h] = tm
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wp, "-af", "apad=pad_dur=0.15", "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "48k", wp + ".raw.mp3"], check=True)
    ms = polish_ko(wp + ".raw.mp3", os.path.join(KO, h + ".mp3"))  # 톤을 높이고 앞의 빈 소리를 줄여요(polish.py)
    if tm: TM[h] = shift(tm, ms)
    os.remove(wp); os.remove(wp + ".raw.mp3")
    print(n + 1, len(M), round(ratio, 2), t[:24], flush=True)
json.dump(TM, open(tmp, "w"), separators=(",", ":"))
idx = os.path.join(KO, "index.json")
old = set(json.load(open(idx))) if os.path.exists(idx) else set()
json.dump(sorted(old | set(M)), open(idx, "w"), separators=(",", ":"))
print("만듦", len(M), "다시 들어 보기", bad)
