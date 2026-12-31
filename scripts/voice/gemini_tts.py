# 🎭 연기 지시를 받는 구글 목소리(Gemini TTS) — 그림책 인물 대사용. 줄마다 "깜짝 놀라 외쳐요" 같은 지시를 함께 보내요
#   쓰는 법:  from gemini_tts import say;  say("Aoede", "여섯 살 여자아이 … 깜짝 놀라 외쳐요", "푸언니! 푸언니가 없어!", "out.wav")
#   지금까지 쓴 돈 보기:  python3 scripts/voice/gemini_tts.py
# 💰 돈이 드는 목소리예요(사용자 요청: 비용을 늘 확인해요). 부를 때마다 쓴 토큰으로 값을 셈해 gemini_usage.json 에 더하고,
#   한도(limit_usd)에 닿으면 멈춰요. 한도는 사용자에게 물어보고만 올려요. 키는 저장소에 없고 네트워크에서 붙여 줘요(generativelanguage.googleapis.com)
import base64, datetime, json, os, sys, threading, time, urllib.error, urllib.request, wave
MODEL = os.environ.get("GEMINI_TTS", "gemini-3.8-flash-tts")
LOG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "gemini_usage.json")
URL = "https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent"
lock = threading.Lock()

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

def say(voice, style, text, path):
    """text 를 style 대로 읽어 path(24kHz wav)에 담아요. 글은 적힌 그대로만 읽고 지시는 읽지 않아요"""
    if "3.8" not in MODEL: raise SystemExit("값표(price)와 지시 방식이 3.8 용이에요 — 다른 모델은 먼저 확인해요")
    if left() <= 0: raise SystemExit("💰 한도에 닿았어요 — 사용자에게 알려요: " + json.dumps(usage()))
    body = json.dumps({"contents": [{"role": "user", "parts": [{"text": text, "speechMetadata": {"style": style}}]}],
        "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"languageCode": "ko-KR", "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}).encode()
    for t in range(6):
        try: r = json.load(urllib.request.urlopen(urllib.request.Request(URL % MODEL, body, {"Content-Type": "application/json"}), timeout=90))
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 503): raise SystemExit(f"{e.code} " + e.read().decode()[:400])
            time.sleep(8 * (t + 1)); continue                      # 429 = 1분에 부를 수 있는 횟수를 넘음
        m = r.get("usageMetadata", {}); spend(m.get("promptTokenCount", 0), m.get("candidatesTokenCount", 0))
        for p in r["candidates"][0].get("content", {}).get("parts", []):
            if "inlineData" in p:
                b = base64.b64decode(p["inlineData"]["data"])
                if b[:4] == b"RIFF": open(path, "wb").write(b)
                else:
                    with wave.open(path, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(b)
                return path
    return None
if __name__ == "__main__":
    u = usage(); print(f"💰 {u['calls']}번 · 소리 {u['audio_sec']}초 · ${u['used_usd']:.3f} / 한도 ${u['limit_usd']}")
