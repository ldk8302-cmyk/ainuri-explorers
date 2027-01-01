# 🎬 3권 20쪽(30초)을 AI 로 새로 만드는 프롬프트와 기준판. 책 그림은 얼굴 · 옷 · 장소를 맞추는 참고로만 써요
#   python3 tools/prompts.py      → prompts/pu3-p20.md · out/기준판/*.jpg(올릴 그림)
import os
from PIL import Image
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); os.chdir(V)
P = lambda n, *b: ("../public/art/tales/pu3/pu3-p%s.webp" % n, b); R = lambda n, *b: ("../docs/art/ref/pu3/pu3-%s.webp" % n, b)
BOARD = {  # 이름: [(그림, 자를 곳)…]
 "기준1_언니": [P("21b", 120, 110, 745, 950), P("20b", 270, 290, 690, 915), P("06d", 410, 20, 900, 530), P("22c", 290, 110, 860, 700)],
 "기준2_동생": [P("07b", 585, 440, 840, 790), P("18e", 520, 335, 920, 840), P("21", 690, 330, 1130, 800), P("06d", 60, 370, 450, 830)],
 "기준3_푸언니": [R("ref2", 340, 215, 635, 790), R("ref2", 655, 215, 950, 790), P("20d", 680, 480, 965, 795), P("22c", 840, 370, 1225, 715)],
 "기준4_놀이터": [P("19",), P("21c",)],
}
def boards():
    os.makedirs("out/기준판", exist_ok=True); H, G = 1000, 40
    for n, xs in BOARD.items():
        t = [Image.open(f).convert("RGB") for f, _ in xs]; t = [i.crop(b) if b else i for i, (_, b) in zip(t, xs)]; t = [i.resize((round(i.width * H / i.height), H), Image.LANCZOS) for i in t]
        b = Image.new("RGB", (sum(i.width for i in t) + G * (len(t) + 1), H + 2 * G), "white"); x = G
        for i in t: b.paste(i, (x, G)); x += i.width + G
        b.save("out/기준판/%s.jpg" % n, quality=93)
LOOK = "LOOK: a hand-crafted 2D animated feature film with the warmth of a picture book. Clean confident brown outlines, smooth painterly color, only a very light paper grain that stays still, soft volumetric light, real depth of field. Crisp edges on faces, hands and fur at every frame. Not photorealistic, not plastic 3D, not anime."
SIS = "a tall, slim 6-year-old Korean girl, black-brown hair parted in the middle, two French braids along her head that end in two LOW pigtails, soft dark brows, warm dark eyes; light-pink pajamas with tiny pale-yellow stars and a button front, long sleeves, long pants, white socks, no shoes"
LIL = "a small, chubby little Korean girl, short straight black bob, ONE tiny ponytail standing up on top with a pink hair tie, round cheeks; pale-yellow pajamas with one front pocket with a small white bunny face, long pants, white socks"
PU = "a small yellow cloth teddy bear, half as tall as BIG SISTER, round ears, pink headband, small round dark eyes, brown nose, rosy cheeks, green leaf collar, plain pink dress with NO button on it, soft stuffed arms and legs, no fingers"
SHEETS = [
 ("시트1_언니", "기준1_언니", "여섯 살 언니", "BIG SISTER, " + SIS + ". Every picture on the board shows the SAME girl", "Row 1: full body, standing, front / three-quarter / side / back. Row 2: full-body action poses: running hard in side view with pigtails flying; calling out loudly with both hands cupped around her mouth; kneeling with both arms open wide. Row 3: four big close-ups of the face: shy and worried, brave and determined, calling with joy, eyes closed in a happy smile", "Exactly 2 arms, 2 hands with 5 fingers each, 2 legs in every pose. No tears or water drops on her face. Leave out the bear, the other girl, the button and all backgrounds."),
 ("시트2_동생", "기준2_동생", "어린 동생", "LITTLE SISTER, " + LIL + ". Every picture on the board shows the SAME girl", "Row 1: full body, standing, front / three-quarter / side / back. Row 2: gently pushing forward with both hands; cheering with both arms up; and two big close-ups of the face: encouraging smile, laughing", "Exactly 2 arms, 2 hands, 2 legs in every pose. No tears or water drops on her face. Leave out all other people, bears and backgrounds."),
 ("시트3_푸언니", "기준3_푸언니", "푸언니", "SMALL BEAR, " + PU + ". Every picture on the board shows the SAME bear", "Row 1: full body, standing, front / three-quarter / side / back. Row 2: full-body action poses: sitting on a bench seen from the front; leaping through the air with both arms wide open; running in side view facing LEFT with both arms stretched forward. Row 3: four big close-ups of the face: humming peacefully with half-closed eyes, very surprised with big round eyes, overjoyed with open mouth, eyes closed in a happy smile", "One flat yellow button is sewn on the sole of her own RIGHT foot only. No green button on the dress. Exactly 2 arms and 2 legs in every pose. No human fingers, no honey pot, no shirt. Leave out all people and backgrounds."),
]
PLACE = [
 ("장소1_놀이터", "비 오는 놀이터 전체", "a wide, eye-level view of the whole playground", "At the LEFT one big sunny-yellow slide with a pale wooden tower and a small mint-green roof. At the RIGHT one light-brown wooden bench. One giant UMBRELLA FLOWER grows behind the bench and covers it like a roof: a coral-pink and cream cloth umbrella with a lace edge on one thick twisted green stem. One round street lamp behind it. A long open path of wet ground with several shallow puddles lies between the slide and the bench, wide enough for a long run. Low green hedge, young trees with a few pale pink blossoms, soft distant apartment buildings"),
 ("장소2_벤치", "우산꽃 아래 벤치(가까이)", "a low, closer view of the bench under the umbrella flower, from the front and slightly from the left", "The underside of the umbrella flower fills the top of the picture and glows warm like a lantern. The wooden bench is empty and dry. Rain falls in a thin silver curtain only outside the lace edge. One glowing round golden footprint lies on the ground in front of the bench. The yellow slide is small and soft in the far LEFT background"),
]
EVE = "Early EVENING in spring, soft blue-violet sky, very fine silver rain, small round puddles that mirror the warm golden light of the street lamp. Cozy and hopeful, never gloomy."
CLIPS = [  # 이름, 만들 초, 쓸 초, 대사, 참고 그림, 한국어 연출, 프롬프트(시각 · 연기 · 카메라), 볼 것
 ("1_망설임", 5, 3.0, "채빈이는 깊이 숨을 들이마셨어요.", ["시트1_언니", "시트2_동생", "장소1_놀이터"], "미끄럼틀 뒤에 숨은 언니. 동생이 등을 톡 밀고, 언니가 깊이 숨을 들이마신 뒤 얼굴이 바뀌어요.",
  "One continuous shot. The camera starts behind the wet edge of the yellow slide in the foreground and slides sideways around it, ending in a close-up of BIG SISTER's face.",
  ["[0-1.5s] BIG SISTER crouches behind the slide, gripping its edge with both hands. She peeks out to the RIGHT, then quickly ducks back. Her shoulders rise. Raindrops run down the slide.", "[1.5-3s] LITTLE SISTER, behind her, pokes her back twice, then pushes with both palms and nods hard. BIG SISTER rocks forward and looks over her shoulder at her.", "[3-5s] BIG SISTER turns back to the RIGHT, closes her eyes and takes one deep breath: chest and shoulders lift, pigtails shift, cheeks fill. Her eyes snap open, brave. She leans forward like a runner at the start line and leaves the frame at the RIGHT."],
  "사람 둘뿐 · 언니 얼굴이 겁남 → 용기로 바뀌는지"),
 ("2_달리기", 6, 2.6, "그리고 빗속으로 뛰어들었어요!", ["시트1_언니", "장소1_놀이터"], "옆에서 나란히 달리며 따라가는 카메라. 두 발을 번갈아 힘껏 딛고, 미끄러질 뻔하다 다시 달려요.",
  "One continuous side-view tracking shot. The camera races along with BIG SISTER from LEFT to RIGHT at her speed; the hedge, trees and puddles rush past with strong parallax.",
  ["[0-2s] She bursts out from behind the slide at full speed. A true run cycle: left foot, right foot, left foot, right foot, each foot clearly lands, pushes off and leaves the ground. Arms pump in the opposite rhythm. Knees lift high, pajama cloth flaps, pigtails stream behind her.", "[2-4s] Her foot slips a little on the wet ground: she wobbles, throws both arms out, catches her balance with two quick small steps and laughs in surprise.", "[4-6s] She runs even faster, leaning forward, eyes fixed to the RIGHT. The camera drifts ahead of her to a three-quarter front view as golden lamp light spreads over her face."],
  "발이 번갈아 땅에 닿는지(미끄러지듯 떠가면 다시) · 다리 2개"),
 ("3_찰박", 5, 2.6, "찰박, 찰박, 찰박!", ["시트1_언니", "장소1_놀이터"], "땅바닥 높이에서 본 발. 웅덩이를 하나, 둘, 셋 밟을 때마다 물이 왕관처럼 튀어요. 마지막 물방울이 화면을 덮으며 넘어가요.",
  "Extreme low angle, the camera almost touches the wet ground, wide lens, a row of three puddles leading toward the camera. Only BIG SISTER's legs from the knees down in white socks and pink pajama pants are seen.",
  ["[0-1.5s] Far away her feet run toward the camera. FIRST step into the first puddle: water jumps up in a ring, the golden reflection breaks into pieces.", "[1.5-3s] SECOND step with the other foot into the nearer puddle: a bigger crown of water, drops fly past the camera, ripples race outward.", "[3-5s] THIRD step, both feet land together in the nearest puddle: one huge sparkling splash in short slow motion. Golden drops fill the whole frame and cover the lens."],
  "발은 2개 · 첨벙이 세 번 · 마지막 물보라로 다음 장면과 이어 붙이기"),
 ("4_외침", 8, 6.5, "채빈이가 온 힘을 다해 외쳤어요. “언니! 푸동이가 왔어!”", ["시트1_언니", "장소1_놀이터"], "숨을 헐떡이며 멈춰 서요. 두 손을 모아 몸을 뒤로 젖혔다가 온몸으로 두 번 외쳐요. 카메라가 둘레를 돌아요.",
  "One continuous shot. The camera starts at knee height in front of her, rises and circles a quarter turn around BIG SISTER, then pushes in fast on each call.",
  ["[0-2s] BIG SISTER skids to a stop in the rain, bends over with hands on her knees and pants twice, shoulders heaving. She lifts her head; her eyes search and then shine.", "[2-3s] She stands up tall, cups both hands around her mouth and leans far back, filling her chest with air.", "[3-5s] FIRST call: her whole body springs forward onto her toes, mouth wide open, pigtails whip forward, tiny raindrops shake off her hair. The camera jumps closer.", "[5-8s] She gulps one more breath and calls AGAIN, longer, bouncing on her toes, then opens both arms wide, smiling with wet shining eyes. Warm golden light grows on her face from the RIGHT."],
  "반가운 외침(화나거나 우는 얼굴 아님) · 손가락 5개씩 · “언니!”와 “푸동이가 왔어!”에 몸이 한 번씩 튀는지"),
 ("5_알아봄", 7, 5.2, "푸언니가 고개를 들었어요. 까만 눈이 동그래졌어요.", ["시트3_푸언니", "장소2_벤치"], "콧노래를 부르며 옆자리를 닦던 푸언니. 귀가 쫑긋, 손이 멈추고, 천천히 고개를 들어 눈이 동그래져요.",
  "One continuous slow push-in from a medium shot under the umbrella flower to a big close-up of SMALL BEAR's face.",
  ["[0-2s] SMALL BEAR sits on the bench, swinging her short legs and nodding to her own tune with half-closed eyes, wiping the empty seat beside her in small circles with one paw.", "[2-3.5s] One ear twitches. The paw stops. The legs stop swinging. She holds perfectly still and listens.", "[3.5-5s] She slowly lifts her head and turns to the LEFT; lamp light slides across her face.", "[5-7s] She blinks twice. Her eyes grow big and round and fill with a bright golden sparkle, her mouth opens, both paws fly up to her cheeks, and her whole body begins to tremble with joy."],
  "푸언니는 혼자 · 초록 단추 없음 · 정지 → 놀람의 차이가 또렷한지"),
 ("6_점프", 6, 4.6, "푸언니가 벤치에서 뛰어내리며 외쳤어요. “푸동아!”", ["시트3_푸언니", "시트1_언니", "장소2_벤치"], "벤치 위에 벌떡 서서 웅크렸다가 활짝 점프! 구르듯 내려앉아 짧은 다리로 달려가고, 언니도 마주 달려와요.",
  "Dynamic low-angle shot that follows the jump, then swings around to run behind SMALL BEAR toward BIG SISTER.",
  ["[0-1.5s] SMALL BEAR scrambles up to stand on the bench seat, crouches low with both arms pulled back, the dress squashing like a spring.", "[1.5-3s] She leaps off toward the LEFT, high through the air, arms and legs wide open, dress and leaf collar fluttering, passing out from under the lace edge into the sparkling rain.", "[3-4.5s] She lands with a soft squashy bounce, tumbles over once like a plush toy, pops straight back up and runs on tiny fast legs to the LEFT, arms stretched forward.", "[4.5-6s] The camera swings low behind her: in the distance BIG SISTER runs toward her from the LEFT with open arms. They rush at each other."],
  "푸언니가 왼쪽으로 달리는지 · 둘이 한 명씩만 나오는지 · 천 인형처럼 폭신하게"),
 ("7_와락", 8, 5.5, "둘은 우산꽃 아래에서 와락 껴안았어요.", ["시트1_언니", "시트3_푸언니", "장소2_벤치"], "부딪치듯 와락! 언니가 안고 빙글 한 바퀴 돌아 우산꽃 아래에 무릎 꿇어요. 볼을 비비고, 비가 금빛 꽃잎으로 바뀌어요.",
  "One continuous shot. The camera orbits around the two in the opposite direction to their spin, then slowly rises and pulls back to show the whole glowing umbrella flower.",
  ["[0-1.5s] SMALL BEAR jumps into BIG SISTER's arms. BIG SISTER catches her, rocks back one step from the force and hugs her tight.", "[1.5-3.5s] She spins around once with SMALL BEAR in her arms, pigtails, dress and raindrops swinging outward, and steps in under the umbrella flower.", "[3.5-6s] She sinks to her knees on the dry ground. They press cheek to cheek, eyes closed, and sway gently left and right. SMALL BEAR's small arms squeeze around her neck; BIG SISTER's hand strokes her back.", "[6-8s] A soft golden glow spreads from the hug. The raindrops outside turn into slow golden sparks and pale pink petals. The camera rises and pulls back."],
  "언니 팔 2 · 푸언니 팔 2 · 두 얼굴이 모두 보이는지 · 눈물 없이 따뜻하게"),
]
CAST = {"시트1_언니": "BIG SISTER: " + SIS, "시트2_동생": "LITTLE SISTER: " + LIL, "시트3_푸언니": "SMALL BEAR: " + PU, "장소1_놀이터": "the PLACE: the playground", "장소2_벤치": "the PLACE: the bench under the giant umbrella flower"}
NEG = "still picture, slideshow, pan over a still image, only blinking, paper cut-out, puppet animation, floating or sliding feet, frozen pose, slow-motion everywhere, warping, melting, flickering texture, blurry face, low resolution, changed face, changed hairstyle, changed clothes, changed size, duplicate characters, extra arms, extra legs, extra fingers, shoes, green button on the dress, crying in pain, scary, text, letters, subtitles, logo, watermark, photorealistic, plastic 3D, anime"
def sheet(s): return f"""Create one clean character model sheet for an animated film from the attached reference board.
SUBJECT: {s[3]}.
SHOW: {s[4]}. All figures have the same scale and do not overlap. Nothing is cut off.
KEEP EXACTLY: the same face, age, hair, body proportions, colors and clothes as on the board. Do not redesign, beautify or make older.
DRAW FRESH: do not copy, trace or paste the pictures of the board. Redraw the character cleanly at high resolution, ready for animation.
{LOOK}
CHECK: {s[5]}
Plain white background, even light, no props, no text, no labels, no frame lines. LANDSCAPE 16:9, highest resolution."""
def place(p): return f"""Create one background painting for an animated film. The attached board shows the same playground; use it only to keep the design of the slide, the bench and the umbrella flower.
PICTURE: {p[2]}. {p[3]}.
{EVE}
DRAW FRESH: a completely new painting with a new camera angle, more depth and richer light. Do not copy or paste the board.
EMPTY SET: no people, no bears, no animals.
{LOOK}
No text, no signs, no letters. LANDSCAPE 16:9, highest resolution."""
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
1. **그림 AI**로 시트 3장과 장소 2장을 만들어요(1부 · 2부). 기준판을 한 장씩 올리고 프롬프트를 붙여 넣어요. **여기서 얼굴이 닮아야 영상도 닮아요.** 다르면 다시 뽑아요.
2. **영상 AI**에서 "참고 → 영상"(Reference to Video · Elements · 캐릭터 참고)을 골라요. **"첫 화면 이미지" 칸에는 아무것도 넣지 않아요.** 책 그림을 첫 화면에 넣으면 이번처럼 그림이 그대로 움직이는 영상이 돼요.
3. 먼저 **2번 달리기**와 **7번 와락**만 만들어 봐요. 가장 어려운 두 장면이라, 여기서 괜찮으면 나머지도 괜찮아요.
4. 적힌 순서대로 그림을 올려요. `@Image1`이 첫 번째 그림이에요. 부르는 법이 다르면 그것으로 바꿔요.
5. 클립마다 2~3개씩 뽑아 좋은 것을 저에게 주세요. 책 녹음 · 자막 · 소리를 얹어 30초로 이을게요.

- 만드는 길이가 정해진 서비스(5초 · 8초 · 10초)면 **적힌 초보다 긴 쪽**을 골라요. "쓸 길이"만 잘라 써요.
- 화질은 가장 높게(1080p 이상), 비율은 가로 16:9예요.
- **아이들 보호**: 실제 사진은 올리지 않고, 공개 갤러리와 "학습에 쓰기"는 꺼요. 프롬프트에도 이름이 없어요.

## 제외할 것(Negative prompt 칸)
```text
{NEG}
```

# 1부 · 캐릭터 시트 3장(그림 AI)
"""]
    for s in SHEETS: L.append(f"## {s[0].replace('_', ' · ')}\n올릴 그림: `{s[1]}.jpg` → 저장 이름 `{s[0]}`\n\n```text\n{sheet(s)}\n```\n")
    L.append("# 2부 · 장소 2장(그림 AI)\n")
    for p in PLACE: L.append(f"## {p[0].replace('_', ' · ')}\n{p[1]}. 올릴 그림: `기준4_놀이터.jpg` → 저장 이름 `{p[0]}`\n\n```text\n{place(p)}\n```\n")
    L.append("# 3부 · 영상 클립 7개(영상 AI)\n\n| 클립 | 만들 길이 | 쓸 길이 | 대사 |\n|---|---|---|---|\n" + "\n".join(f"| {c[0].replace('_', ' ')} | {c[1]}초 | {c[2]}초 | {c[3]} |" for c in CLIPS) + "\n")
    for c in CLIPS:
        t = clip(c); L.append(f"## {c[0].replace('_', '번 · ')} ({c[1]}초)\n- **연출**: {c[5]}\n- **대사**: {c[3]}\n- **올릴 그림(순서대로)**: " + " → ".join(f"`{r}`" for r in c[4]) + f"\n- **받은 뒤 볼 것**: {c[8]}\n\n```text\n{t}\n```\n")
    return "\n".join(L)
if __name__ == "__main__":
    boards(); d = md(); open("prompts/pu3-p20.md", "w", encoding="utf8").write(d)
    import re; assert not re.search("chae|pu-dong", d, re.I); print("쓸 길이", sum(c[2] for c in CLIPS), "클립 글자 수", [len(clip(c)) for c in CLIPS])
