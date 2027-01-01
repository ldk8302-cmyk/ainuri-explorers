# 📦 앱의 녹음 · 배경음악 · 소리를 영상 폴더로 복사해요(원본은 읽기만). 글 → 녹음 파일 이름은 앱(src/core/speech.ts voiceHash)과 같은 방식이에요
#   python3 tools/collect.py                 → scenes/pu3-p20/media/
#   python3 tools/collect.py --book pu3      → 책 한 권의 글 · 그림 · 녹음 목록(out/pu3.json)
import json, os, re, shutil, subprocess, sys, urllib.request
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); APP = os.path.join(V, ".."); PUB = os.path.join(APP, "public")
def voice_hash(t):
    k = re.sub(r"<[^>]*>", " ", t); k = re.sub("[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200D]", "", k)
    k = re.sub(r"\s+", " ", re.sub("[‘’]", "'", re.sub("[“”]", '"', k))).strip().lower(); h, b = 0x811C9DC5, k.encode("utf-16-le")
    for i in range(0, len(b), 2): h = ((h ^ int.from_bytes(b[i:i+2], "little")) * 0x01000193) & 0xFFFFFFFF
    return "%08x" % h
def dur(f): return round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout), 2)
def book(k):
    s = open(os.path.join(APP, "src/data/stories.ts"), encoding="utf8").read(); i = s.index('{ k: "%s"' % k); b = s[i:s.index("quiz:", i)]
    m = re.search(r"cuts: (\[.*?\])", b); cuts = json.loads(m.group(1)) if m else []; n, rows = {}, []
    for ko, who, en, sc in re.findall(r'^\s*\[("(?:[^"\\]|\\.)*"), "([^"]*)", ("(?:[^"\\]|\\.)*"), (\d+)\]', b, re.M):
        sc = int(sc); j = n.get(sc, 0); n[sc] = j + 1; c = cuts[sc][j] if sc < len(cuts) and j < len(cuts[sc]) else "a"; ko, en = json.loads(ko), json.loads(en)
        f = "voice/ko/%s.mp3" % voice_hash(ko); e = "voice/%s.mp3" % voice_hash(en)
        rows.append({"page": sc + 1, "image": "art/tales/%s/%s-p%02d%s.webp" % (k, k, sc + 1, "" if c == "a" else c), "who": who, "ko": ko, "en": en, "voice_ko": f, "voice_en": e, "seconds": dur(os.path.join(PUB, f))})
    return rows
LINES = ["채빈이는 깊이 숨을 들이마셨어요. 그리고 빗속으로 뛰어들었어요!", "찰박, 찰박, 찰박!", '채빈이가 온 힘을 다해 외쳤어요. "언니! 푸동이가 왔어!"',
         "푸언니가 고개를 들었어요. 까만 눈이 동그래졌어요.", '푸언니가 벤치에서 뛰어내리며 외쳤어요. "푸동아!"', "둘은 우산꽃 아래에서 와락 껴안았어요."]
if __name__ == "__main__":
    os.makedirs(os.path.join(V, "out"), exist_ok=True)
    if "--book" in sys.argv:
        k = sys.argv[-1]; r = book(k); json.dump(r, open(os.path.join(V, "out", k + ".json"), "w"), ensure_ascii=False, indent=1)
        miss = [x for x in r for f in ("image", "voice_ko", "voice_en") if not os.path.exists(os.path.join(PUB, x[f]))]
        print(k, len(r), "줄 ·", round(sum(x["seconds"] for x in r)), "초 · 빠진 파일", len(miss)); sys.exit()
    M = os.path.join(V, "scenes/pu3-p20/media"); os.makedirs(M, exist_ok=True)
    for i, t in enumerate(LINES, 1): shutil.copy(os.path.join(PUB, "voice/ko", voice_hash(t) + ".mp3"), os.path.join(M, "line%d.mp3" % i))
    shutil.copy(os.path.join(PUB, "audio/bgm-story.mp3"), M); shutil.copy(os.path.join(PUB, "audio/ani/rain.mp3"), M)
    for w in ("korean", "latin"): shutil.copy(os.path.join(V, "node_modules/@fontsource/jua/files/jua-%s-400-normal.woff2" % w), M)
    f = os.path.join(M, "splash.mp3")  # 진짜 물 튀는 소리: ezwa 「6 short water splashes」(CC0, opengameart.org)
    if not os.path.exists(f):
        subprocess.run(["curl", "-fsSL", "-o", f, "https://opengameart.org/sites/default/files/ws.mp3"], check=True)
    print("녹음 6개 · 음악 · 빗소리 · 물소리 · 글꼴 준비 끝")
