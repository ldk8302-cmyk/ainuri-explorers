# 🎬 그림책 대사를 상황에 맞는 억양으로 — 놀람 · 외침 · 다짐 · 울먹 · 다정 · 속삭 · 신남 · 평서 · 물음
# 예전 방식(story_cast.py make)은 차분하게 읽은 기준 녹음 하나만 따라 해서 놀라는 말도 밋밋하고, 끝이 올라가도 걸러 내지 못했어요
# 여기서는 ① 같은 목소리로 억양 좋게 읽은 녹음을 마음별 본보기(cast/act/<이름>-<마음>-<n>.ogg)로 써서 ② 여러 번 읽히고
#         ③ 글자 · 누구 목소리인지 · 끝 억양 · 높낮이 폭 · 높이 · 빠르기를 모두 재서 가장 알맞은 것을 골라요. 목소리는 그대로예요(Qwen3-TTS Base, Apache 2.0)
#   1) python3 story_act.py bank <대사폴더>          — 본보기 저장(한 번만). 본보기 줄은 아래 BANK
#   2) BOOK=pu3 MODELS=… python3 story_act.py make <대사폴더(지금 녹음)> <새폴더> 0/2 [줄,줄…]  (다른 창에서 1/2)
#   3) BOOK=pu3 python3 story_act.py finish <새폴더>   — 아직 밋밋한 줄만 높낮이를 살짝 키우고, 올라간 끝을 내려요(praat-parselmouth 는 만들 때만 쓰는 도구예요)
#   4) chirp_ko.py join (TALK=새폴더) → level.py
import importlib, json, os, sys, time, zlib
import numpy as np, soundfile as sf, librosa
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.dont_write_bytecode = True
import story_cast as c
SR = c.SR; ACTS = os.path.join(HERE, "cast", "act")
# 본보기: 「푸동이와 초록 단추」 첫 녹음에서 억양이 좋은 줄(높낮이가 살아 있고 끝이 알맞은 것)
BANK = {
    "chaebin": {"놀람": [113, 22], "외침": [113, 22], "신남": [113, 13], "다짐": [13, 78], "평서": [2, 63], "다정": [2, 7], "울먹": [117, 26], "속삭": [26, 2], "물음": [67, 119]},
    "chaeeun": {"놀람": [38, 40], "외침": [38, 102], "신남": [102, 40], "다짐": [12, 40], "평서": [1, 12], "다정": [12, 1], "울먹": [1, 12], "속삭": [1, 12], "물음": [55, 99]},
    "mongi": {"놀람": [110, 36], "외침": [128, 110], "신남": [110, 36], "다짐": [36, 110], "평서": [36, 110], "다정": [36, 110], "속삭": [36, 110], "울먹": [36, 110], "물음": [36, 110]},
    "pu": {"놀람": [50, 90], "외침": [50, 90], "신남": [90, 120], "다짐": [91, 125], "평서": [107, 126], "다정": [126, 97], "속삭": [97, 50], "울먹": [97, 126], "물음": [66, 107]},
    "mama": {"놀람": [131, 93], "외침": [19, 93], "신남": [93, 19], "다정": [93, 19], "평서": [93, 19], "울먹": [93], "속삭": [93], "다짐": [93], "물음": [131]},
    "papa": {"놀람": [46], "외침": [46], "신남": [53, 46], "다정": [53], "평서": [46], "다짐": [46, 53], "울먹": [46], "속삭": [46], "물음": [53]},
    "baby": {"신남": [101]},
}
WANT = {"외침": (11, 1, 7), "놀람": (11, 0, 7), "신남": (11, 0, 6), "다짐": (9, -1, 4), "평서": (7, -2, 3), "다정": (8, -2, 3), "울먹": (7, -3, 3), "속삭": (7, -4, 3), "물음": (8, -1, 5)}  # 높낮이 폭(반음) 이만큼은 · 평소 높이보다 (아래, 위) 반음
KEEP = {"mama": .7, "papa": .7}  # 누구 목소리인지: 사람들 평균을 뺀 비슷함이 이만큼은 되어야 해요(나머지는 .5). 평균을 빼지 않으면 엄마와 아이도 .97 로 나와서 가릴 수 없어요

def tune(y):
    """(가운데 높이 Hz, 폭 반음, 끝 억양 반음 — 0보다 크면 올라가요)"""
    f, v, _ = librosa.pyin(y, fmin=80, fmax=800, sr=SR, frame_length=2048, hop_length=256); r = librosa.feature.rms(y=y, frame_length=2048, hop_length=256)[0][:len(f)]; ok = v & (r > r.max() * .08); t = np.arange(len(f)) * 256 / SR
    if ok.sum() < 10: return None
    m = np.median(f[ok]); s = 12 * np.log2(f[ok] / m); t = t[ok]; b = s[(t > t[-1] - .45) & (t <= t[-1] - .18)]
    return float(m), float(np.percentile(s, 95) - np.percentile(s, 5)), float(np.median(s[t > t[-1] - .12]) - np.median(b)) if len(b) else 0.

def lift(y, up, wide, tail=0.):
    """마무리: 말소리 결은 그대로 두고 높낮이 곡선만 — up 반음 올리고, 가운데에서 벌어진 폭을 wide 배로, 마지막 .3초를 tail 반음 내려요(Praat PSOLA). 조금만 써요"""
    import parselmouth; from parselmouth.praat import call
    s = parselmouth.Sound(y.astype("float64"), SR); M = call(s, "To Manipulation", .01, 80, 800); T = call(M, "Extract pitch tier"); N = call(T, "Get number of points")
    P = [(call(T, "Get time from index", i), call(T, "Get value at index", i)) for i in range(1, N + 1)]; m = np.median([f for _, f in P]); call(T, "Remove points between", 0, s.duration)
    for t, f in P: call(T, "Add point", t, float(m * 2 ** ((np.clip(12 * np.log2(f / m), -14, 14) * wide + up - tail * np.clip((t - P[-1][0] + .3) / .22, 0, 1)) / 12)))
    call([M, T], "Replace pitch tier"); return np.asarray(call(M, "Get resynthesis (overlap-add)").values[0], "float32")

def bank(src):
    os.makedirs(ACTS, exist_ok=True); used = sorted({(w, k) for w, B in BANK.items() for ks in B.values() for k in ks})
    for w, k in used:
        j = json.load(open(os.path.join(src, f"ko{k:03d}_1.json"))); assert j[0] == w, (w, k, j); sf.write(os.path.join(ACTS, f"{w}-{k:03d}.ogg"), sf.read(os.path.join(src, f"ko{k:03d}_1.wav"), dtype="float32")[0], SR)
        BT[f"{w}-{k:03d}"] = j[1]
    json.dump(BT, open(os.path.join(ACTS, "text.json"), "w"), ensure_ascii=False, indent=0); print("본보기", len(used))
BT = json.load(open(os.path.join(ACTS, "text.json"))) if os.path.exists(os.path.join(ACTS, "text.json")) else {}

def make(src, out, part, only):
    ACT = importlib.import_module(os.environ["BOOK"] + "_act").ACT; torch, asr, m = c.tools("base"); me, of = map(int, part.split("/")); os.makedirs(out, exist_ok=True); P, wav = {}, lambda p: sf.read(p, dtype="float32")[0]
    def emb(y): e = m.model.extract_speaker_embedding(audio=y, sr=SR).float().numpy(); return e / np.linalg.norm(e)
    V = {}
    for k in BT: V.setdefault(k[:-4], []).append(wav(os.path.join(ACTS, k + ".ogg")))
    C = {w: np.mean([emb(y) for y in ys], 0) for w, ys in V.items()}; mu = np.mean(list(C.values()), 0); n = lambda v: (v - mu) / np.linalg.norm(v - mu); C = {w: n(v) for w, v in C.items()}; F = {w: float(np.median([tune(y)[0] for y in ys])) for w, ys in V.items()}
    def ref(k):
        if k not in P: P[k] = m.create_voice_clone_prompt(ref_audio=(wav(os.path.join(ACTS, k + ".ogg")), SR), ref_text=c.speak(BT[k], "ko"))
        return P[k]
    L = [k for k in ACT if not only or k in only][me::of]
    for k in L:
        p = os.path.join(out, f"ko{k:03d}_1"); t0 = time.time()
        if os.path.exists(p + ".json"): continue
        w, x = json.load(open(os.path.join(src, f"ko{k:03d}_1.json")))[:2]; end, mood = ACT[k]; lo, a, b = WANT[mood]; best = None; R = BANK[w][mood]
        for t in range(2):  # 여섯 번씩 한꺼번에 읽혀요(하나씩보다 훨씬 빨라요). 알맞은 것이 있으면 그만
          N = int(os.environ.get("TAKES", "6")); torch.manual_seed(int(os.environ.get("SEED", "4000")) + t * 37 + k); o = c.opts(x); o["temperature"] = .9; pr = [ref(f"{w}-{R[i % len(R)]:03d}")[0] for i in range(N)]
          ys, sr = m.generate_voice_clone(text=[x] * N, language=["Korean"] * N, voice_clone_prompt=pr, **o)
          for y in ys:
            y = c.tidy(y, sr); g = tune(y)
            if not g: continue
            q, h = c.listen(asr, y, x); sim = float(n(emb(y)) @ C[w]); dp = 12 * np.log2(g[0] / F[w]); per = len(y) / SR / max(3, len(c.norm(x)))
            bad = {"글자": (1 - q) * 1.5, "목소리": max(0, KEEP.get(w, .5) - sim) * 1.5, "끝": (max(0, g[2] - .3) if end == "v" else max(0, 3 - g[2]) if end == "^" else 0) * .07, "폭": max(0, lo - g[1]) * .04 + max(0, g[1] - 19) * .05, "높이": (max(0, a - dp) + max(0, dp - b)) * .05, "빠르기": max(0, per - .36) * 2 + max(0, .11 - per) * 4}
            sc = 1 - sum(bad.values())
            if best is None or sc > best[0]: best = (sc, y, [w, x, round(sc, 2), round(q, 2), round(sim, 2), round(dp, 1), round(g[1], 1), round(g[2], 1), h], bad)
          if best and best[0] >= float(os.environ.get("GOOD", ".85")): break
        sf.write(p + ".wav", best[1], SR); json.dump(best[2], open(p + ".json", "w"), ensure_ascii=False); r = best[2]
        print(f"ko{k:03d}", w, mood, end, "점수", r[2], "글자", r[3], "목소리", r[4], "높이", r[5], "폭", r[6], "끝", r[7], "뽑음", N * (t + 1), x, "→", r[8], {i: round(v, 2) for i, v in best[3].items() if v > .05}, round(time.time() - t0), "초", flush=True)
    print("끝", part, flush=True)

def finish(d):
    """아직 밋밋하거나 낮거나 끝이 올라간 줄만 살짝 다듬어요(원래 것은 .raw.wav)"""
    ACT = importlib.import_module(os.environ["BOOK"] + "_act").ACT; F = {}
    for k in BT: F.setdefault(k[:-4], []).append(tune(sf.read(os.path.join(ACTS, k + ".ogg"), dtype="float32")[0])[0])
    for k, (end, mood) in ACT.items():
        p = os.path.join(d, f"ko{k:03d}_1")
        if not os.path.exists(p + ".json") or os.path.exists(p + ".raw.wav"): continue
        w, x = json.load(open(p + ".json"))[:2]; y = sf.read(p + ".wav", dtype="float32")[0]; f, wd, fin = tune(y); lo, a, b = WANT[mood]; dp = 12 * np.log2(f / np.median(F[w]))
        up = float(np.clip(a + .5 - dp, 0, 3) if dp < a else np.clip(b - dp, -3, 0)); wide = float(np.clip(lo / wd, 1, 1.4)); tail = float(np.clip(fin + 1.5, 0, 5)) if end == "v" and fin > .3 else 0.
        if abs(up) < .4 and wide < 1.08 and not tail: continue
        z = lift(y, up, wide, tail); os.replace(p + ".wav", p + ".raw.wav"); sf.write(p + ".wav", z, SR); g = tune(z); print(f"ko{k:03d}", w, mood, x, "높이 +%.1f 폭 ×%.2f 끝 -%.1f" % (up, wide, tail), "→ 높이 %.1f 폭 %.1f 끝 %.1f" % (12 * np.log2(g[0] / np.median(F[w])), g[1], g[2]), flush=True)

if __name__ == "__main__":
    if sys.argv[1] == "bank": bank(sys.argv[2])
    elif sys.argv[1] == "finish": finish(sys.argv[2])
    else: make(sys.argv[2], sys.argv[3], sys.argv[4], {int(k) for k in sys.argv[5].split(",")} if len(sys.argv) > 5 else set())
