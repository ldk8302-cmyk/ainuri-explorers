# 영어 녹음 만들기(piper-tts, en_US-lessac-medium) — python3 scripts/voice/synth.py corpus.json 모델.onnx public/voice
import json, wave, subprocess, os, sys
from multiprocessing import Pool
CORPUS, MODEL, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def init():
    global voice, cfg
    from piper import PiperVoice, SynthesisConfig
    voice = PiperVoice.load(MODEL); cfg = SynthesisConfig(length_scale=1.12)
def job(item):
    h, t = item; mp = os.path.join(OUT, h + ".mp3")
    if os.path.exists(mp): return 0
    wp = mp[:-4] + ".wav"
    with wave.open(wp, "wb") as w: voice.synthesize_wav(t.replace("“", '"').replace("”", '"'), w, syn_config=cfg)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wp, "-af", "silenceremove=start_periods=1:start_threshold=-50dB,apad=pad_dur=0.1",
                    "-ac", "1", "-ar", "22050", "-c:a", "libmp3lame", "-b:a", "32k", mp], check=True)
    os.remove(wp); return 1
if __name__ == "__main__":
    M = json.load(open(CORPUS)); os.makedirs(OUT, exist_ok=True)
    with Pool(4, initializer=init) as p: print("new", sum(p.imap_unordered(job, list(M.items()), 8)))
    json.dump(sorted(set(M) | {f[:-4] for f in os.listdir(OUT) if f.endswith(".mp3")}), open(os.path.join(OUT, "index.json"), "w"), separators=(",", ":"))
