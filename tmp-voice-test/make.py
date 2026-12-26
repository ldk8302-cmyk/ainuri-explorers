# edge-tts 한국어 목소리 비교(테스트용). 이 폴더에만 저장해요: python3 tmp-voice-test/make.py
import asyncio, json, os, re, time
import edge_tts
OUT = os.path.dirname(os.path.abspath(__file__))
TEXT = "안녕하세요! 오늘은 재미있는 그림책을 읽어 줄게요. 햇살이 반짝이는 아침, 아이들이 바닷가에 모였어요. 열두 개의 조개를 주웠어요."
JOBS = [("sunhi", "ko-KR-SunHiNeural", "+0Hz"), ("injoon", "ko-KR-InJoonNeural", "+0Hz"),
        ("hyunsu", "ko-KR-HyunsuMultilingualNeural", "+0Hz"), ("sunhi_bright", "ko-KR-SunHiNeural", "+10Hz")]
norm = lambda s: re.sub(r"[^0-9a-z가-힣]", "", s.lower())

def per_word(words):
    """받은 낱말 시각 → 띄어쓰기 어절마다 하나(tm.json 과 같은 꼴). 글자가 안 맞으면 None"""
    toks, at = TEXT.split(), []
    for w in words: at += [w["ms"]] * len(norm(w["text"]))
    if "".join(norm(w["text"]) for w in words) != norm(TEXT): return None
    out, k = [], 0
    for t in toks: out.append(at[k]); k += len(norm(t))
    return out

async def one(name, voice, pitch):
    t0, first, audio, words = time.perf_counter(), None, b"", []
    async for c in edge_tts.Communicate(TEXT, voice, rate="-5%", pitch=pitch, boundary="WordBoundary", proxy=os.environ.get("HTTPS_PROXY")).stream():
        if c["type"] == "audio":
            first = first or time.perf_counter() - t0; audio += c["data"]
        elif c["type"] == "WordBoundary": words.append({"text": c["text"], "ms": round(c["offset"] / 10000)})
    sec = time.perf_counter() - t0
    open(os.path.join(OUT, name + ".mp3"), "wb").write(audio)
    return {"voice": voice, "rate": "-5%", "pitch": pitch, "make_sec": round(sec, 2), "first_audio_sec": round(first, 2), "tm": per_word(words), "words": words}

async def main():
    R = {}
    for n, v, p in JOBS:  # 시간을 정확히 재려고 하나씩
        R[n] = await one(n, v, p); print(n, R[n]["make_sec"], "초", R[n]["tm"], flush=True)
    json.dump({"text": TEXT, "tokens": TEXT.split(), "voices": R}, open(os.path.join(OUT, "timings.json"), "w"), ensure_ascii=False, indent=1)
asyncio.run(main())
