# (예전) 그림책 영어 녹음 + 낱말 시간표(piper 정렬) — 지금은 story_en.py(Supertonic, 천천히)를 써요. 낱말 사이 쉼(WGAP)은 뚝뚝 끊겨 들려서 0이 기본이에요
# 1) 모델에 정렬 출력 붙이기(한 번만): python3 -m piper.patch_voice_with_alignment 모델.onnx
# 2) STORY_OUT=story.json npx vitest run voice  →  python3 scripts/voice/story_tm.py story.json 모델.onnx public/voice
# 결과: public/voice/<해시>.mp3(덮어써요) · public/voice/tm.json {해시: [낱말마다 시작 ms]}
import json, os, sys, wave, subprocess, re
from piper import PiperVoice, SynthesisConfig
CORPUS, MODEL, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
voice = PiperVoice.load(MODEL); cfg = SynthesisConfig(length_scale=float(os.environ.get("LS", "1.45")))
M = json.load(open(CORPUS)); tmp = os.path.join(OUT, "tm.json")
TM = json.load(open(tmp)) if os.path.exists(tmp) else {}
bad = 0
SKIP = set("ˈˌː") | set(".,!?;:\"'—…-")
def plen(ph): return max(1, sum(1 for p in ph if p not in SKIP and p != " "))
def word_len(w):
    w2 = re.sub(r"[^A-Za-z0-9']", "", w) or w
    return plen([p for sent in voice.phonemize(w2) for p in sent])
def align(groups, words):
    """groups: [(phonemes[(ph,start)])] · words: 낱말 → 낱말마다 시작 샘플 (한 무리에 낱말 여러 개가 붙을 수 있어요)"""
    n = [word_len(w) for w in words]; G = len(groups); W = len(words)
    gl = [plen([p for p, _ in g]) for g in groups]
    INF = float("inf"); dp = [[INF] * (G + 1) for _ in range(W + 1)]; back = {}
    dp[0][0] = 0
    for i in range(W + 1):
        for j in range(G):
            if dp[i][j] == INF: continue
            acc = 0
            for k in range(i + 1, min(W, i + 4) + 1):  # 한 무리에 낱말 1~4개
                acc += n[k - 1]
                c = dp[i][j] + abs(gl[j] - acc) + (k - i - 1) * 0.5
                if c < dp[k][j + 1]: dp[k][j + 1] = c; back[(k, j + 1)] = i
    if dp[W][G] == INF: return None
    cuts = []; k = W; j = G
    while j > 0: i = back[(k, j)]; cuts.append((i, k)); k = i; j -= 1
    cuts.reverse(); out = []
    for (i, k), g in zip(cuts, groups):
        real = [(p, t) for p, t in g if p not in SKIP]
        tot = sum(n[i:k]); acc = 0
        for w in range(i, k):
            idx = min(len(real) - 1, round(acc / tot * len(real))) if real else 0
            out.append(real[idx][1] if real else g[0][1]); acc += n[w]
    return out
import numpy as np
# 아이들이 듣고 따라 말할 수 있게 천천히: 말 빠르기(LS) · 낱말 사이 쉼(WGAP초) · 문장 사이 쉼(SGAP초)
WGAP = float(os.environ.get("WGAP", "0")); SGAP = float(os.environ.get("SGAP", "0.7"))
CUT = os.environ.get("CUT", "start")
def quiet(au, a, n, rate):
    """낱말 사이(앞 낱말 끝 ~ 다음 낱말 시작)에서 가장 조용한 곳을 찾아 쉼을 넣어요(소리가 잘리지 않게)"""
    w = max(1, int(rate * 0.01)); lo = max(0, a - w * 3); hi = min(len(au) - w, a + n + w * 3)
    if hi <= lo: return a + n // 2
    best, at = None, a + n // 2
    for i in range(lo, hi, max(1, w // 4)):
        e = float(np.mean(au[i:i + w] ** 2))
        if best is None or e < best: best, at = e, i + w // 2
    return at
def fade(x, n):
    """잘린 자리가 톡 튀지 않게 살짝 줄여요"""
    if len(x) == 0: return x
    n = min(n, len(x)); x = x.astype(np.float32); x[-n:] *= np.linspace(1, 0, n); return x
for h, t in M.items():
    words = t.split()
    rate = None; out = []; groups = []; pos = 0; first = True
    for ch in voice.synthesize(t.replace("“", '"').replace("”", '"'), cfg, include_alignments=True):
        rate = ch.sample_rate; au = np.frombuffer(ch.audio_int16_bytes, np.int16).astype(np.float32)
        if not first: out.append(np.zeros(int(rate * SGAP), np.float32)); pos += int(rate * SGAP)
        first = False
        g = []; src = 0; seg0 = 0
        fl = int(rate * 0.008)
        for a in ch.phoneme_alignments or []:
            ph = a.phoneme; ns = int(a.num_samples)
            if ph in ("^", "$", "_") or ph == " ":
                if ph == " " and g:
                    groups.append(g); g = []
                    # 낱말 사이에 쉼을 넣어요(앞부분을 살짝 줄이고, 뒤는 살짝 키워요)
                    mid = quiet(au, src, ns, rate) if CUT == "quiet" else src + {"start": 0, "end": ns}.get(CUT, ns // 2)
                    piece = fade(au[seg0:mid], fl); out.append(piece); pos += len(piece)
                    out.append(np.zeros(int(rate * WGAP), np.float32)); pos += int(rate * WGAP)
                    seg0 = mid; rest = au[mid:src + ns]
                    if len(rest): au = au.copy(); m = min(fl, len(rest)); au[mid:mid + m] *= np.linspace(0, 1, m)
                src += ns; continue
            cur = pos + (src - seg0)
            if re.match(r"^[.,!?;:\"'—…-]+$", ph): src += ns; continue
            g.append((ph, cur)); src += ns
        if g: groups.append(g)
        tail = au[seg0:]; out.append(tail); pos += len(tail)
    pcm = np.clip(np.concatenate(out), -32768, 32767).astype(np.int16).tobytes() if out else b""
    st = align(groups, words)
    if not st:
        bad += 1; print("어긋남", len(groups), len(words), t); TM.pop(h, None)
    else:
        TM[h] = [round(x * 1000 / rate) for x in st]
    wp = os.path.join(OUT, h + ".wav"); mp = wp[:-4] + ".mp3"
    with wave.open(wp, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(bytes(pcm))
    # 앞의 조용한 부분을 자르지 않아요(시간표가 그대로 맞게)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wp, "-af", "apad=pad_dur=0.1", "-ac", "1", "-ar", "22050", "-c:a", "libmp3lame", "-b:a", "32k", mp], check=True)
    os.remove(wp)
json.dump(TM, open(tmp, "w"), separators=(",", ":"))
idx = os.path.join(OUT, "index.json")
json.dump(sorted(set(json.load(open(idx))) | set(M)), open(idx, "w"), separators=(",", ":"))
print("만듦", len(M), "어긋남", bad)
