# 🎥 프롬프트(prompts.py) + 책에서 오린 참고 그림(refs.py) → 구글 영상 AI(Gemini Omni)로 클립 만들기
#   python3 tools/film.py 2 7        → out/클립/2_달리기_v1.mp4 …  (번호를 안 적으면 아무것도 안 해요)
# ⛔ 사용자가 유료는 쓰지 않기로 했어요(한도 0). 이 파일은 실행하지 않아요. 만든 기록으로만 남겨요
# 💰 돈이 들어요. 쓴 돈은 film_usage.json 에 쌓이고 한도(limit_usd)에 닿으면 멈춰요. 한도는 사용자에게 물어보고만 올려요
import base64, glob, json, os, sys, threading, urllib.request, urllib.error
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import prompts as P
MODEL, RES, USD = "gemini-omni-1.2-flash", os.environ.get("RES", "720p"), {"720p": .07, "1080p": .104}
URL, LOG, OUT, K = "https://generativelanguage.googleapis.com/v1beta/interactions", "film_usage.json", "out/클립", threading.Lock(); os.makedirs(OUT, exist_ok=True)
U = json.load(open(LOG)) if os.path.exists(LOG) else {"limit_usd": 5.0, "used_usd": 0.0, "clips": []}
def find(x):  # 답 어디에 있든 영상을 찾아요
    if isinstance(x, dict):
        if str(x.get("mime_type", "")).startswith("video/") or x.get("type") == "video": return x
        x = list(x.values())
    if isinstance(x, list):
        for i in x:
            r = find(i)
            if r: return r
def make(c):
    img = [{"type": "image", "mime_type": "image/jpeg", "data": base64.b64encode(open(f"out/참고/{r}.jpg", "rb").read()).decode()} for r in c[4]]
    text = P.clip(c).replace("@Image", "Image ") + "\nAVOID: " + P.NEG + "."
    body = {"model": MODEL, "input": img + [{"type": "text", "text": text}], "generation_config": {"video_config": {"task": "reference_to_video"}},
            "response_format": {"type": "video", "aspect_ratio": "16:9", "resolution": RES, "duration": f"{c[1]}s"}}
    usd = c[1] * USD[RES] + .02
    with K:
        if U["used_usd"] + usd > U["limit_usd"]: return print("한도에 닿아서 멈춰요:", c[0], U)
        U["used_usd"] = round(U["used_usd"] + usd, 3)
    try: r = json.load(urllib.request.urlopen(urllib.request.Request(URL, json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": "proxy"}), timeout=900))
    except urllib.error.HTTPError as e:
        with K: U["used_usd"] = round(U["used_usd"] - usd, 3)
        return print("실패", c[0], e.code, e.read().decode()[:900])
    v = find(r.get("steps") or r.get("outputs") or r); n = len(glob.glob(f"{OUT}/{c[0]}_v*.mp4")) + 1; f = f"{OUT}/{c[0]}_v{n}.mp4"
    if v and v.get("data"): open(f, "wb").write(base64.b64decode(v.pop("data")))
    elif v and v.get("uri"): open(f, "wb").write(urllib.request.urlopen(urllib.request.Request(v["uri"], headers={"x-goog-api-key": "proxy"}), timeout=300).read())
    else: f = None
    print(c[0], f, r.get("status"), json.dumps(r.get("usage"))[:500] if f else json.dumps(r, ensure_ascii=False)[:1200])
    with K: U["clips"].append({"clip": c[0], "sec": c[1], "res": RES, "ok": bool(f), "usd": round(usd, 3)}); json.dump(U, open(LOG, "w"), ensure_ascii=False, indent=1)
if __name__ == "__main__":
    t = [threading.Thread(target=make, args=(c,)) for c in P.CLIPS if c[0].split("_")[0] in sys.argv[1:]]; [x.start() for x in t]; [x.join() for x in t]; print("쓴 돈(어림)", U["used_usd"], "/", U["limit_usd"])
