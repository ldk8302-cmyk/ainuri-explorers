# 🎬 3권 20쪽(30초)을 AI 로 새로 만드는 프롬프트. 책 그림은 얼굴 · 옷 · 장소를 맞추는 참고로만 써요(올릴 그림은 tools/refs.py)
#   python3 tools/prompts.py      → prompts/pu3-p20.md
import os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); os.chdir(V)
LOOK = "LOOK: a hand-crafted 2D animated feature film with the warmth of a picture book. Clean confident brown outlines, smooth painterly color, only a very light paper grain that stays still, soft volumetric light, real depth of field. Crisp edges on faces, hands and fur at every frame. Not photorealistic, not plastic 3D, not anime. The picture fills the whole frame to all four edges: never a paper border, torn edge, frame or vignette."
SIS = "a tall, slim 6-year-old Korean girl, black-brown hair parted in the middle, two French braids along her head that end in two LOW pigtails, soft dark brows, warm dark eyes; light-pink pajamas with tiny pale-yellow stars and a button front, long sleeves, long pants, white socks, no shoes"
LIL = "a small, chubby little Korean girl, short straight black bob, ONE tiny ponytail standing up on top with a pink hair tie, round cheeks; pale-yellow pajamas with one front pocket with a small white bunny face, long pants, white socks"
PU = "a small yellow cloth teddy bear, half as tall as BIG SISTER, round ears, pink headband, small round dark eyes, brown nose, rosy cheeks, green leaf collar, plain pink dress with NO button on it, soft stuffed arms and legs, no fingers"
EVE = "Early EVENING in spring, soft blue-violet sky, it is raining the whole time: thin silver rain streaks are clearly visible in every frame, drops ring in the puddles, small round puddles that mirror the warm golden light of the street lamp. Cozy and hopeful, never gloomy."
CLIPS = [  # 이름, 만들 초, 쓸 초, 대사, 참고 그림, 한국어 연출, 프롬프트(시각 · 연기 · 카메라), 볼 것
 ("1_망설임", 5, 3.0, "채빈이는 깊이 숨을 들이마셨어요.", ["시트1_언니", "시트2_동생", "장소1_미끄럼틀"], "미끄럼틀 뒤에 숨은 언니. 동생이 등을 톡 밀고, 언니가 깊이 숨을 들이마신 뒤 얼굴이 바뀌어요.",
  "One continuous shot. The camera starts behind the wet edge of the yellow slide in the foreground and slides sideways around it, ending in a close-up of BIG SISTER's face.",
  ["[0-1.5s] BIG SISTER crouches behind the slide, gripping its edge with both hands. She peeks out to the RIGHT, then quickly ducks back. Her shoulders rise. Raindrops run down the slide.", "[1.5-3s] LITTLE SISTER, behind her, pokes her back twice, then pushes with both palms and nods hard. BIG SISTER rocks forward and looks over her shoulder at her.", "[3-5s] BIG SISTER turns back to the RIGHT, closes her eyes and takes one deep breath: chest and shoulders lift, pigtails shift, cheeks fill. Her eyes snap open, brave. She leans forward like a runner at the start line and leaves the frame at the RIGHT."],
  "사람 둘뿐 · 언니 얼굴이 겁남 → 용기로 바뀌는지"),
 ("2_달리기", 6, 2.6, "그리고 빗속으로 뛰어들었어요!", ["시트1_언니", "장소1_미끄럼틀"], "옆에서 나란히 달리며 따라가는 카메라. 두 발을 번갈아 힘껏 딛고, 미끄러질 뻔하다 다시 달려요.",
  "One continuous side-view tracking shot. The camera races along with BIG SISTER from LEFT to RIGHT at her speed; the green hedge, trees and puddles rush past with strong parallax. Full body, she fills most of the frame height. No bench and no umbrella anywhere in this shot: they are still far away outside the picture.",
  ["[0-2s] She bursts out from behind the slide at full speed. A true run cycle: left foot, right foot, left foot, right foot, each foot clearly lands, pushes off and leaves the ground. Arms pump in the opposite rhythm. Knees lift high, pajama cloth flaps, pigtails stream behind her.", "[2-4s] Her foot slips a little on the wet ground: she wobbles, throws both arms out, catches her balance with two quick small steps and laughs in surprise.", "[4-6s] She runs even faster, leaning forward, eyes fixed to the RIGHT. The camera drifts ahead of her to a three-quarter front view as golden lamp light spreads over her face."],
  "발이 번갈아 땅에 닿는지(미끄러지듯 떠가면 다시) · 다리 2개"),
 ("3_찰박", 4, 2.6, "찰박, 찰박, 찰박!", ["시트1_언니", "장소1_미끄럼틀"], "땅바닥 높이에서 본 발. 웅덩이를 하나, 둘, 셋 밟을 때마다 물이 왕관처럼 튀어요. 마지막 물방울이 화면을 덮으며 넘어가요.",
  "Extreme low angle, the camera almost touches the wet ground, wide lens, a row of three puddles leading toward the camera. Only BIG SISTER's legs from the knees down in white socks and pink pajama pants are seen.",
  ["[0-1.2s] Her feet run toward the camera. FIRST step: one foot stamps into the first puddle and water jumps up in a ring exactly around that foot.", "[1.2-2.2s] SECOND step: the other foot stamps into the next, nearer puddle and a bigger crown of water bursts exactly around that foot, drops fly past the camera.", "[2.2-4s] THIRD step: both feet land together in the nearest puddle with one huge sparkling splash exactly under the feet, in short slow motion. Golden drops fill the frame. Water never splashes where no foot lands."],
  "발은 2개 · 첨벙이 세 번 · 마지막 물보라로 다음 장면과 이어 붙이기"),
 ("4_외침", 8, 6.5, "채빈이가 온 힘을 다해 외쳤어요. “언니! 푸동이가 왔어!”", ["시트1_언니", "장소1_미끄럼틀"], "숨을 헐떡이며 멈춰 서요. 두 손을 모아 몸을 뒤로 젖혔다가 온몸으로 두 번 외쳐요. 카메라가 둘레를 돌아요.",
  "One continuous shot. The camera starts at knee height in front of her, rises and circles a quarter turn around BIG SISTER, then pushes in fast on each call.",
  ["[0-2s] BIG SISTER skids to a stop in the rain, bends over with hands on her knees and pants twice, shoulders heaving. She lifts her head; her eyes search and then shine.", "[2-3s] She stands up tall, cups both hands around her mouth and leans far back, filling her chest with air.", "[3-5s] FIRST call: her whole body springs forward onto her toes, mouth wide open, pigtails whip forward, tiny raindrops shake off her hair. The camera jumps closer.", "[5-8s] She gulps one more breath and calls AGAIN, longer, bouncing on her toes, then opens both arms wide, smiling with wet shining eyes. Warm golden light grows on her face from the RIGHT."],
  "반가운 외침(화나거나 우는 얼굴 아님) · 손가락 5개씩 · “언니!”와 “푸동이가 왔어!”에 몸이 한 번씩 튀는지"),
 ("5_알아봄", 5, 5.2, "푸언니가 고개를 들었어요. 까만 눈이 동그래졌어요.", ["시트3_푸언니", "장소2_벤치"], "콧노래를 부르며 옆자리를 토닥이던 푸언니. 귀가 쫑긋, 손이 멈추고, 천천히 고개를 들어 눈이 동그래져요.",
  "One continuous slow push-in from a medium shot under the umbrella flower to a big close-up of SMALL BEAR's face.",
  ["[0-1.4s] SMALL BEAR sits on the bench under the umbrella flower, swinging her short legs and nodding to her own tune. She gently pats the empty place beside her.", "[1.4-2.2s] One round ear twitches. She stops and listens.", "[2.2-3.4s] She slowly lifts her head and turns it to the LEFT. Lamp light slides across her face. She blinks once.", "[3.4-5s] Close-up of her face: her eyebrows jump up, her small mouth makes a round O and then a big smile, and she puts both paws on her cheeks. Her eyes stay simple shiny BLACK buttons, exactly as on the reference sheet, only a little rounder. No stars or gold in the eyes."],
  "푸언니는 혼자 · 초록 단추 없음 · 정지 → 놀람의 차이가 또렷한지"),
 ("6_점프", 6, 4.6, "푸언니가 벤치에서 뛰어내리며 외쳤어요. “푸동아!”", ["시트3_푸언니", "시트1_언니", "장소2_벤치"], "벤치 위에 벌떡 서서 웅크렸다가 활짝 점프! 구르듯 내려앉아 짧은 다리로 달려가고, 언니도 마주 달려와요.",
  "Dynamic low-angle shot that follows the jump, then swings around to run behind SMALL BEAR toward BIG SISTER.",
  ["[0-1.5s] SMALL BEAR scrambles up to stand on the bench seat, crouches low with both arms pulled back, the dress squashing like a spring.", "[1.5-3s] She leaps off toward the LEFT, high through the air, arms and legs wide open, dress and leaf collar fluttering, passing out from under the lace edge into the sparkling rain.", "[3-4.5s] She lands with a soft squashy bounce, tumbles over once like a plush toy, pops straight back up and runs on tiny fast legs to the LEFT, arms stretched forward.", "[4.5-6s] The camera swings low behind her: in the distance BIG SISTER runs toward her from the LEFT with open arms. They rush at each other."],
  "푸언니가 왼쪽으로 달리는지 · 둘이 한 명씩만 나오는지 · 천 인형처럼 폭신하게"),
 ("7_와락", 8, 5.5, "둘은 우산꽃 아래에서 와락 껴안았어요.", ["시트1_언니", "시트3_푸언니", "장소2_벤치"], "부딪치듯 와락! 언니가 안고 빙글 한 바퀴 돌아 우산꽃 아래에 무릎 꿇어요. 볼을 비비고, 비가 금빛 꽃잎으로 바뀌어요.",
  "Close and intimate. Start as a medium shot with both already very near each other; the two fill the frame. The camera orbits around them against their spin and pushes in to a big close-up of both faces cheek to cheek. Only in the last second it pulls back a little to show the lace edge of the glowing umbrella flower above them.",
  ["[0-1.5s] SMALL BEAR flies through the air into BIG SISTER's wide open arms from the very first frame. BIG SISTER catches her, rocks back one step from the force and hugs her tight.", "[1.5-3.5s] She spins around once with SMALL BEAR in her arms, pigtails, dress and raindrops swinging outward, and steps in under the umbrella flower.", "[3.5-6s] She sinks to her knees on the dry ground. Big close-up: they press cheek to cheek, eyes closed in overjoyed smiles, and sway gently left and right. SMALL BEAR's small arms squeeze around her neck; BIG SISTER's hand strokes her back.", "[6-8s] A soft golden glow spreads from the hug. The raindrops outside turn into slow golden sparks and pale pink petals. No ring and no circle of lights, only loose drifting sparks."],
  "언니 팔 2 · 푸언니 팔 2 · 두 얼굴이 모두 보이는지 · 눈물 없이 따뜻하게"),
]
CAST = {"시트1_언니": "BIG SISTER: a reference sheet with several views of ONE and the same girl, " + SIS, "시트2_동생": "LITTLE SISTER: a reference sheet with several views of ONE and the same girl, " + LIL, "시트3_푸언니": "SMALL BEAR: a reference sheet with several views of ONE and the same bear, " + PU, "장소1_미끄럼틀": "the PLACE: the slide side of the playground", "장소2_벤치": "the PLACE: the bench under the giant umbrella flower"}
NEG = "still picture, slideshow, pan over a still image, only blinking, paper cut-out, puppet animation, floating or sliding feet, frozen pose, slow-motion everywhere, warping, melting, flickering texture, blurry face, low resolution, changed face, changed hairstyle, changed clothes, changed size, duplicate characters, extra arms, extra legs, extra fingers, shoes, green button on the dress, crying in pain, scary, text, letters, subtitles, logo, watermark, photorealistic, plastic 3D, anime"
def clip(c):
    who = "\n".join(f"@Image{i} {CAST[r]}." for i, r in enumerate(c[4], 1)); n = [CAST[r].split(":")[0] for r in c[4] if r.startswith("시트")]
    only = f"exactly {len(n)} character{'s' if len(n) > 1 else ''}: " + " and ".join(n) + (", one of each" if len(n) > 1 else "") + ", nobody else"
    way = ("" if "SMALL BEAR" in n else " BIG SISTER always moves and looks to the RIGHT.") if "BIG SISTER" in n else " SMALL BEAR looks to the LEFT."
    if len(n) > 1 and "SMALL BEAR" in n: way = " BIG SISTER comes from the LEFT, SMALL BEAR from the RIGHT."
    return f"""{c[1]}-second shot for an animated feature film, 16:9, 24 fps.
{who}
Use the reference images only for the design of the characters and the place. Do NOT start from them, do not show them as still pictures. Stage everything new.

CAMERA: {c[6]}
ACTION:
""" + "\n".join(c[7]) + f"""

MOTION: lively, full-body character animation with anticipation, weight, follow-through and overlapping movement of hair and cloth. Something changes in every second; no one ever freezes unless the action says so. Feet grip the ground.
LIGHT: {EVE}
{LOOK}
KEEP: {only}. The same faces, hair, clothes and sizes from the first to the last frame; each has exactly 2 arms and 2 legs.{way}
SOUND: only natural sounds (rain, steps, splashes, cloth). No voices, no singing, no music, no text on screen."""
def md():
    L = [f"""# 🎬 「푸동이와 초록 단추」 20쪽 · 30초 애니메이션 프롬프트

책 그림을 움직이지 않아요. **캐릭터 생김새와 놀이터 · 우산꽃만 참고**하고, 장면 · 구도 · 움직임은 모두 AI가 새로 만들어요.

## 만드는 순서
1. 올릴 그림 5장은 **3권 책 그림에서 오려 만들어요**(`.venv/bin/python tools/refs.py` → `out/참고/`). 새로 뽑지 않아요.
2. ⛔ **유료 AI는 쓰지 않아요(사용자가 정함).** 무료로 쓸 수 있는 영상 AI에서 "참고 → 영상"을 고르고 **"첫 화면 이미지" 칸은 비워 둬요.**
3. 먼저 **2번 달리기**와 **7번 와락**을 만들어 봐요. 가장 어려운 두 장면이에요.
4. 적힌 순서대로 그림을 올려요. `@Image1`이 첫 번째 그림이에요. 부르는 법이 다르면 그것으로 바꿔요.
5. 받은 클립에 책 녹음 · 자막 · 소리를 얹어 30초로 이어요.

- 만드는 길이가 정해진 서비스(5초 · 8초 · 10초)면 **적힌 초보다 긴 쪽**을 골라요. "쓸 길이"만 잘라 써요.
- 화질은 가장 높게(1080p 이상), 비율은 가로 16:9예요.
- **아이들 보호**: 실제 사진은 올리지 않고, 공개 갤러리와 "학습에 쓰기"는 꺼요. 프롬프트에도 이름이 없어요.

## 제외할 것(Negative prompt 칸)
```text
{NEG}
```
"""]
    L.append("# 영상 클립 7개\n\n| 클립 | 만들 길이 | 쓸 길이 | 대사 |\n|---|---|---|---|\n" + "\n".join(f"| {c[0].replace('_', ' ')} | {c[1]}초 | {c[2]}초 | {c[3]} |" for c in CLIPS) + "\n")
    for c in CLIPS:
        t = clip(c); L.append(f"## {c[0].replace('_', '번 · ')} ({c[1]}초)\n- **연출**: {c[5]}\n- **대사**: {c[3]}\n- **올릴 그림(순서대로)**: " + " → ".join(f"`{r}`" for r in c[4]) + f"\n- **받은 뒤 볼 것**: {c[8]}\n\n```text\n{t}\n```\n")
    return "\n".join(L)
# ── 구글 플로용: 올릴 그림 이름을 영어로, 제외할 것까지 한 칸에 ──
FILE = {"시트1_언니": "1_big_sister", "시트2_동생": "2_little_sister", "시트3_푸언니": "3_small_bear", "장소1_미끄럼틀": "4_slide_place", "장소2_벤치": "5_bench_place"}
def flow_clip(c): return clip(c).replace("@Image", "Image ") + "\nAVOID: " + NEG + "."
def flow():
    N = {c[0][0]: c for c in CLIPS}; order = "5 2 7 4 6 3 1".split(); cr = lambda c: c[1] * 3
    L = [f"""# 🎬 구글 플로(Google Flow)에서 만들기 · 「푸동이와 초록 단추」 20쪽

> 회색 칸 오른쪽 위의 복사 단추를 누르면 프롬프트가 통째로 복사돼요.

## 💰 먼저 볼 것 (2027년 1월 1일, 구글 공식 도움말에서 확인)
- 구독하지 않아도 **하루 50크레딧이 무료**예요. 남은 것은 다음 날로 넘어가지 않아요.
- Omni Flash 1.2 는 720p **1초에 3크레딧**, 360p **1초에 1크레딧**이에요. 7개를 모두 720p 로 한 번씩 만들면 {sum(map(cr, CLIPS))}크레딧이라 **사흘**에 나눠요.
- **구독 · 업그레이드 · 크레딧 구매 단추는 누르지 않아요.** 크레딧이 모자라면 다음 날 이어서 해요.
- 안전 필터에 막히거나 실패하면 크레딧은 한 시간 안에 돌아와요.
- 무료로는 한국 시간 **밤 11시~새벽 2시쯤** 영상 만들기가 막힐 수 있어요.
- 한국의 무료 영상에는 눈에 보이는 워터마크가 붙어요.

## 처음 한 번만
1. 컴퓨터나 휴대폰 브라우저에서 `labs.google/fx/tools/flow` 를 열고 구글 계정으로 로그인해요(18세 이상).
2. **More(더보기) → "Help improve Google Flow" 를 꺼요.** 그림과 영상이 구글 개선용으로 쓰이지 않게 해요.
3. 새 프로젝트를 만들고 그림 5장을 올려요: {" · ".join(f"`{f}.jpg`" for f in FILE.values())}

## 클립마다
1. 프롬프트 칸에서 모델 이름을 누르고 **Video → Ingredients** 를 골라요. **Frames(첫 화면)는 쓰지 않아요.** 책 그림이 그대로 움직이는 영상이 돼요.
2. 모델 **Omni Flash 1.2** · 비율 **16:9** · 개수 **1개** · 길이는 아래 표대로 · 화질 **720p**. 개수가 2개 이상이면 크레딧이 더 들 수 있어요.
3. 그림을 **적힌 순서대로** 넣어요. 프롬프트의 `Image 1` 이 첫 번째 그림이에요.
4. 프롬프트를 붙여 넣고, **설정에 나오는 크레딧이 표와 같은지 본 뒤** Generate 를 눌러요.
5. 마음에 들면 More → Download 로 받아 이 대화창에 올려 주세요. 녹음 · 자막 · 소리는 무료로 얹어 드려요.

## 추천 순서
| 순서 | 클립 | 길이 | 크레딧(720p) | 까닭 |
|---|---|---|---|---|"""]
    why = {"5": "지난번에 제대로 안 나와서 꼭 필요해요", "2": "움직임이 좋은지 가장 잘 보여요", "7": "표정과 둘의 크기", "4": "외치는 몸짓", "6": "점프와 구르기", "3": "물 튀김", "1": "두 아이가 함께"}
    day, left = 1, 50
    for k in order:
        c = N[k]
        if cr(c) > left: day, left = day + 1, 50
        left -= cr(c); L.append(f"| {day}일째 | {c[0].replace('_', '번 · ')} | {c[1]}초 | {cr(c)} | {why[k]} |")
    L.append("\n첫날 5번은 **360p(5크레딧)로 한 번 맛보기**를 하고, 괜찮으면 720p 로 만들어도 50크레딧 안이에요.\n")
    for k in order:
        c = N[k]; L.append(f"## {c[0].replace('_', '번 · ')} ({c[1]}초 · {cr(c)}크레딧)\n- **장면**: {c[5]}\n- **넣을 그림(순서대로)**: " + " → ".join(f"`{FILE[r]}.jpg`" for r in c[4]) + f"\n- **받은 뒤 볼 것**: {c[8]}\n\n```text\n{flow_clip(c)}\n```\n")
    return "\n".join(L)
if __name__ == "__main__":
    d = md(); open("prompts/pu3-p20.md", "w", encoding="utf8").write(d); f = flow(); open("prompts/pu3-p20-flow.md", "w", encoding="utf8").write(f); d += f
    import re; assert not re.search("chae|pu-dong", d, re.I); print("쓸 길이", sum(c[2] for c in CLIPS), "클립 글자 수", [len(clip(c)) for c in CLIPS])
