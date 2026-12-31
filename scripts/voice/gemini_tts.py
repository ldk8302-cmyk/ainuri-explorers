# 🎭 연기 지시를 받는 구글 목소리(Gemini TTS) — 그림책 인물 대사용. 줄마다 "깜짝 놀라 외쳐요" 같은 지시를 함께 보내요
#   쓰는 법:  from gemini_tts import say;  say("Aoede", "여섯 살 여자아이 … 깜짝 놀라 외쳐요", "푸언니! 푸언니가 없어!", "out.wav")
#   지금까지 쓴 돈 보기:  python3 scripts/voice/gemini_tts.py
# 💰 돈이 드는 목소리예요(사용자 요청: 비용을 늘 확인해요). 부를 때마다 쓴 토큰으로 값을 셈해 gemini_usage.json 에 더하고,
#   한도(limit_usd)에 닿으면 멈춰요. 한도는 사용자에게 물어보고만 올려요. 키는 저장소에 없고 네트워크에서 붙여 줘요(generativelanguage.googleapis.com)
import base64, datetime, json, os, re, sys, threading, time, urllib.error, urllib.request, wave
MODEL = os.environ.get("GEMINI_TTS", "gemini-3.8-flash-tts")
LOG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "gemini_usage.json")
URL = "https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent"
lock, gate, free = threading.Lock(), threading.Lock(), [0.0]; GAP = float(os.environ.get("GAP", "6.2"))  # 1분에 10번까지만 받아 줘요(모델마다 따로)
def turn():
    """고르게 하나씩 보내요(GAP 초에 하나). 몰아서 보내면 1분 한도에 걸려 오히려 느려요"""
    with gate: t = max(time.time(), free[0]); free[0] = t + GAP
    time.sleep(max(0., t - time.time()))
def rest(sec):
    with gate: free[0] = max(free[0], time.time() + sec)

def price():
    """백만 토큰 값(달러): 글, 소리. 소리 1초 = 25토큰. 2027-01-01부터 두 배(https://cloud.google.com/text-to-speech/pricing)"""
    return (1.0, 18.0) if datetime.date.today() >= datetime.date(2027, 1, 1) else (.5, 9.0)
def usage(): return json.load(open(LOG))
def left():
    u = usage(); return u["limit_usd"] - u["used_usd"]
def spend(tin, tout):
    a, b = price()
    with lock:
        u = usage(); u["used_usd"] = round(u["used_usd"] + (tin * a + tout * b) / 1e6, 5); u["calls"] += 1; u["audio_sec"] = round(u["audio_sec"] + tout / 25, 1)
        json.dump(u, open(LOG, "w"), ensure_ascii=False, indent=1)

def ask(voice, style, text):
    return {"contents": [{"role": "user", "parts": [{"text": text, "speechMetadata": {"style": style}}]}],
        "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"languageCode": "ko-KR", "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
def put(r, path):
    """답에서 소리를 꺼내 path 에 담고 값을 적어요"""
    m = r.get("usageMetadata", {}); spend(m.get("promptTokenCount", 0), m.get("candidatesTokenCount", 0))
    for p in r["candidates"][0].get("content", {}).get("parts", []):
        if "inlineData" in p:
            b = base64.b64decode(p["inlineData"]["data"])
            if b[:4] == b"RIFF": open(path, "wb").write(b)
            else:
                with wave.open(path, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(b)
            return path
    return None

def say(voice, style, text, path):
    """text 를 style 대로 읽어 path(24kHz wav)에 담아요. 글은 적힌 그대로만 읽고 지시는 읽지 않아요"""
    if "3.8" not in MODEL: raise SystemExit("값표(price)와 지시 방식이 3.8 용이에요 — 다른 모델은 먼저 확인해요")
    if left() <= 0: raise SystemExit("💰 한도에 닿았어요 — 사용자에게 알려요: " + json.dumps(usage()))
    body = json.dumps(ask(voice, style, text)).encode()
    for t in range(8):
        turn()
        try: r = json.load(urllib.request.urlopen(urllib.request.Request(URL % MODEL, body, {"Content-Type": "application/json"}), timeout=45))
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 503): raise SystemExit(f"{e.code} " + e.read().decode()[:400])
            msg = e.read().decode(); w = re.search(r'"retryDelay": "([0-9.]+)s"', msg); q = re.search(r'"quotaId": "([^"]+)"', msg)
            if q and "PerDay" in q[1]: raise SystemExit("하루 한도(모델마다 100번)를 다 썼어요 — batch 를 쓰거나 우리 시간 오후 5시(여름 4시) 뒤에 다시 해요")
            print("기다려요", e.code, q and q[1], w and w[1], flush=True); rest(min(60., float(w[1]) + 1 if w else 10.)); continue
        except (TimeoutError, OSError) as e: print("다시", repr(e)[:80], flush=True); continue
        return put(r, path)
    return None

def http(url, body=None):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(url, json.dumps(body).encode() if body else None, {"Content-Type": "application/json"}), timeout=90))
    except urllib.error.HTTPError as e: raise SystemExit(f"{e.code} " + e.read().decode()[:600])
def batch(jobs):
    """묶음 주문: [(목소리, 지시, 글, 길)…] 을 한 번에 맡겨요(하루 한도가 따로). 돌려주는 이름으로 fetch 해요. 값은 넉넉히 보통 값으로 적어 둬요"""
    if "3.8" not in MODEL: raise SystemExit("값표(price)와 지시 방식이 3.8 용이에요 — 다른 모델은 먼저 확인해요")
    a, b = price(); guess = sum(400 * a + max(2, len(t) * .28) * 25 * b for _, _, t, _ in jobs) / 1e6; print(f"💰 예상 ${guess:.3f} · 남은 한도 ${left():.3f}")
    if guess > left(): raise SystemExit("💰 한도를 넘어요 — 사용자에게 알려요")
    r = http(URL.replace(":generateContent", ":batchGenerateContent") % MODEL, {"batch": {"displayName": "book-lines", "inputConfig": {"requests": {"requests": [{"request": ask(v, s, t), "metadata": {"key": p}} for v, s, t, p in jobs]}}}}); return r["name"]
def fetch(name):
    """다 됐으면 소리를 담고 (상태, 담은 수, 못 만든 길)을 돌려줘요"""
    r = http("https://generativelanguage.googleapis.com/v1beta/" + name); m = r.get("metadata", {}); st = m.get("state", "")
    if not r.get("done"): return st, m.get("batchStats"), []
    got = r.get("response", {}).get("inlinedResponses", {}); got = got.get("inlinedResponses", got) if isinstance(got, dict) else got; n, bad = 0, []
    for x in got:
        p = x["metadata"]["key"]
        if os.path.exists(p): continue
        if "response" in x and put(x["response"], p): n += 1
        else: bad.append((p, str(x.get("error"))[:120]))
    return st, n, bad
if __name__ == "__main__":
    u = usage(); print(f"💰 {u['calls']}번 · 소리 {u['audio_sec']}초 · ${u['used_usd']:.3f} / 한도 ${u['limit_usd']}")
