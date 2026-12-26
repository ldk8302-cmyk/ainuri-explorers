# 한국어 · 영어 목소리 비교(테스트용, 이 폴더에만 저장): python3 tmp-voice-test/compare.py edge|chirp
#   chirp = Google Cloud Text-to-Speech v1 text:synthesize, 키는 저장소 맨 위 .env 의 GOOGLE_TTS_API_KEY
#   목소리 바꾸기: CHIRP_KO=Aoede,Leda CHIRP_EN=Aoede
import asyncio, base64, json, os, statistics, sys, time
OUT = os.path.dirname(os.path.abspath(__file__)); ENV = os.path.join(OUT, "..", ".env")
KO = "안녕하세요! 오늘은 재미있는 그림책을 읽어 줄게요. 햇살이 반짝이는 아침, 아이들이 바닷가에 모였어요. 열두 개의 조개를 주웠어요."
EN = "Hello! Today I'm going to read you a fun picture book. On a sunny morning, the kids gathered by the beach and picked up twelve seashells."
RUNS = 3  # 시간은 세 번 재서 가운데 값도 보여 줘요(파일은 첫 번째 것)

def report(name, voice, takes):
    data = takes[0][1]; open(os.path.join(OUT, name + ".mp3"), "wb").write(data); s = [round(t, 2) for t, _ in takes]
    print(f"{name}.mp3 | {voice} | {s} 가운데 {statistics.median(s)}초 | {len(data) / 1024:.1f}KB", flush=True)

async def edge():
    import edge_tts
    for name, voice, text in (("edge_ko", "ko-KR-SunHiNeural", KO), ("edge_en", "en-US-AvaMultilingualNeural", EN)):
        takes = []
        for _ in range(RUNS):
            t0, b = time.perf_counter(), b""
            async for c in edge_tts.Communicate(text, voice, rate="-5%", proxy=os.environ.get("HTTPS_PROXY")).stream():
                if c["type"] == "audio": b += c["data"]
            takes.append((time.perf_counter() - t0, b))
        report(name, voice, takes)

def key():
    if os.path.exists(ENV):
        for l in open(ENV, encoding="utf-8"):
            k, _, v = l.strip().partition("=")
            if k.strip() == "GOOGLE_TTS_API_KEY" and v.strip(): return v.strip().strip("\"'")
    sys.exit("키가 없어요: 저장소 맨 위 .env 에 GOOGLE_TTS_API_KEY=... 한 줄을 넣어 주세요")

def chirp():
    import requests
    s = requests.Session(); s.headers["X-Goog-Api-Key"] = key(); url = "https://texttospeech.googleapis.com/v1/"
    def ok(r):
        if not r.ok: sys.exit(f"HTTP {r.status_code}: {r.text[:400]}")
        return r.json()
    names = {}
    for lang in ("ko-KR", "en-US"):
        names[lang] = {v["name"] for v in ok(s.get(url + "voices", params={"languageCode": lang}, timeout=30))["voices"] if "Chirp3-HD" in v["name"] and v["ssmlGender"] == "FEMALE"}
        print(lang, "여성", sorted(n.split("-")[-1] for n in names[lang]))
    ko, en = os.environ.get("CHIRP_KO", "Aoede,Leda").split(","), os.environ.get("CHIRP_EN", "Aoede")
    for name, lang, w, text in [(f"chirp_ko_{i}", "ko-KR", w, KO) for i, w in enumerate(ko, 1)] + [("chirp_en", "en-US", en, EN)]:
        voice = f"{lang}-Chirp3-HD-{w}"; takes = []
        if voice not in names[lang]: sys.exit(f"지원 목록에 없어요: {voice}")
        for _ in range(RUNS):
            t0 = time.perf_counter(); r = ok(s.post(url + "text:synthesize", timeout=60, json={"input": {"text": text}, "voice": {"languageCode": lang, "name": voice}, "audioConfig": {"audioEncoding": "MP3"}}))
            takes.append((time.perf_counter() - t0, base64.b64decode(r["audioContent"])))
        report(name, voice, takes)

if sys.argv[1:] == ["edge"]: asyncio.run(edge())
elif sys.argv[1:] == ["chirp"]: chirp()
else: sys.exit(__doc__ or "edge 또는 chirp 를 적어 주세요")
