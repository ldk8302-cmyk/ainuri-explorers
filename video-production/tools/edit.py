# ✂️ 만든 클립 7개 + 책 녹음 · 자막 · 실제 소리 → 30초 영상. 돈이 들지 않아요(FFmpeg만)
#   python3 tools/edit.py      → out/푸동이_30초.mp4
import os, subprocess
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
M, C, T = "scenes/pu3-p20/media", "out/클립", "out/편집"; os.makedirs(T, exist_ok=True)
CUT = [  # (클립, [(처음, 끝, 빠르기)…], 화면에 나오는 길이)
 ("1_망설임_v1", [(1.75, 4.75, 1)], 3.0), ("2_달리기_v2", [(.3, 2.95, 1.152)], 2.3), ("3_찰박_v2", [(.3, 3.1, 1)], 2.8), ("4_외침_v1", [(.5, 7.9, 1)], 7.4),
 ("5_알아봄_v1", [(2.42, 5.46, 1)], 3.7), ("6_점프_v1", [(.3, 5.35, 1)], 5.05), ("7_와락_v2", [(.2, 3.6, 1.7), (3.6, 7.95, 1.16)], 5.75)]
SAY = [(.35, 3.0, "채빈이는 깊이 숨을 들이마셨어요."), (3.05, 5.27, "그리고 빗속으로 뛰어들었어요!"), (5.3, 8.08, "찰박, 찰박, 찰박!"), (8.25, 10.5, "채빈이가 온 힘을 다해 외쳤어요."), (10.6, 14.6, "“언니! 푸동이가 왔어!”"),
 (15.35, 17.4, "푸언니가 고개를 들었어요."), (17.5, 19.65, "까만 눈이 동그래졌어요."), (19.75, 22.95, "푸언니가 벤치에서 뛰어내리며 외쳤어요."), (23.05, 24.22, "“푸동아!”"), (24.6, 28.8, "둘은 우산꽃 아래에서 와락 껴안았어요.")]
VOICE = [.35, 5.3, 8.25, 14.65, 19.75, 24.35]
SPLASH = [(4.1, .17, .42, .3), (4.45, 1.38, .34, .3), (5.5, .17, .42, .8), (6.5, 1.38, .34, .85), (7.5, 4.08, .5, 1), (21.9, 2.66, .3, .45)]  # (영상 시각, 녹음 시각, 길이, 크기)
run = lambda *a: subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def font():
    from fontTools.ttLib import TTFont
    for l in ("korean", "latin"):
        f = TTFont(f"{M}/jua-{l}-400-normal.woff2"); f.flavor = None
        for n in f["name"].names:
            if n.nameID in (1, 4, 16): n.string = "Jua"
        f.save(f"{T}/jua-{l}.ttf")
def subs():
    t = lambda s: f"0:00:{s:05.2f}"
    h = "[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\n\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding\nStyle: s,Jua,70,&H00FFFFFF,&H00263A5A,&H80000000,0,1,5,2,2,80,80,54,1\n\n[Events]\nFormat: Layer,Start,End,Style,Text\n"
    open(f"{T}/sub.ass", "w", encoding="utf8").write(h + "".join(f"Dialogue: 0,{t(a)},{t(b)},s,{{\\fad(120,120)}}{x}\n" for a, b, x in SAY))
def main():
    font(); subs(); I, F, n = [], [], 0
    for k, (c, ps, d) in enumerate(CUT):
        I += ["-i", f"{C}/{c}.mp4"]
        for j, (a, b, v) in enumerate(ps): F.append(f"[{k}:v]trim={a}:{b},setpts=(PTS-STARTPTS)/{v}[p{k}{j}]")
        z = "scale=w='2*trunc(960*(1+0.07*max(0,t-2.5)))':h=-2:eval=frame:flags=bicubic,crop=1920:1080:(iw-1920)*0.42:(ih-1080)*0.4," if c.startswith("5") else ""
        F.append("".join(f"[p{k}{j}]" for j in range(len(ps))) + f"concat=n={len(ps)}:v=1:a=0,fps=24,tpad=stop_mode=clone:stop_duration=2,trim=0:{d},setpts=PTS-STARTPTS,scale=1920:1080:flags=lanczos,{z}unsharp=5:5:0.35,setsar=1,format=yuv420p[v{k}]")
    F.append("".join(f"[v{k}]" for k in range(len(CUT))) + f"concat=n={len(CUT)}:v=1:a=0,fade=in:0:8,fade=out:st=29.3:d=0.7,ass={T}/sub.ass:fontsdir={T}[v]")
    b = len(CUT); A = []
    for i, s in enumerate(VOICE): I += ["-i", f"{M}/line{i + 1}.mp3"]; F.append(f"[{b + i}:a]aresample=48000,pan=stereo|c0=c0|c1=c0,adelay={round(s * 1000)}:all=1[a{i}]"); A.append(f"[a{i}]")
    b += len(VOICE); I += ["-i", f"{M}/bgm-story.mp3", "-stream_loop", "-1", "-i", f"{M}/rain.mp3", "-i", f"{M}/splash.mp3"]
    F += [f"[{b}:a]aresample=48000,atrim=0:30,volume=0.13,afade=in:d=0.8,afade=out:st=28:d=2[m]", f"[{b + 1}:a]aresample=48000,atrim=0:30,volume=0.10,afade=out:st=25:d=4[r]", f"[{b + 2}:a]aresample=48000,asplit={len(SPLASH)}" + "".join(f"[q{i}]" for i in range(len(SPLASH)))]; A += ["[m]", "[r]"]
    for i, (at, fr, d, v) in enumerate(SPLASH): F.append(f"[q{i}]atrim={fr}:{fr + d},asetpts=PTS-STARTPTS,volume={v * .9},afade=out:st={d - .12}:d=0.12,adelay={round(at * 1000)}:all=1[s{i}]"); A.append(f"[s{i}]")
    F.append("".join(A) + f"amix=inputs={len(A)}:normalize=0:duration=longest,apad,atrim=0:30[a]")
    run(*I, "-filter_complex", ";".join(F), "-map", "[v]", "-map", "[a]", "-t", "30", "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-c:a", "pcm_s16le", f"{T}/raw.mov")
    subprocess.run(["bash", "tools/finish.sh", f"{T}/raw.mov", "out/푸동이_30초.mp4"], check=True)
if __name__ == "__main__": main()
