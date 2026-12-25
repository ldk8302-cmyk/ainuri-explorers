"""코딩 퀴즈 그림 프롬프트(뮤즈용) → docs/art/prompts/code-quiz.md"""
from pathlib import Path
STYLE = "Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture exactly. Absolutely no text, letters, numbers, arrows, logos, signatures or watermarks."
SHEET = "Square 1:1 picture divided into a clean 2×2 grid of FOUR equal square panels with a plain white gap between them. Reading order: top-left = step 1, top-right = step 2, bottom-left = step 3, bottom-right = step 4. Same character, same clothes, same place and same viewing distance in all four panels; only the step changes, so a 6-year-old can put the four pictures in order. One big clear subject in every panel, simple background, nothing cut off at the panel edge. Do not write step numbers."
KID = "a cheerful 6-year-old Korean child with short dark-brown hair and round rosy cheeks"
STORY = [
 ("snow", "눈사람 만들기", "모자를 쓴 눈사람이 4번에만 있는지", f"{KID} in a red coat, in a snowy yard", ["rolling ONE big snowball on the ground", "putting a smaller snowball on top of the big one; the snowman has NO face and NO arms yet", "adding the face: the snowman now has eyes and a carrot nose, but still NO hat and NO scarf", "the finished snowman wears a blue hat and scarf; the child cheers beside it"]),
 ("seed", "해바라기 키우기", "키가 점점 커지는지", f"{KID} in a green T-shirt beside one round flower pot", ["putting ONE seed into the soil with fingers; no plant yet", "watering the bare soil with a small watering can; still no plant", "smiling at a tiny green sprout with exactly TWO leaves", "looking up at ONE tall blooming sunflower in the same pot"]),
 ("sand", "샌드위치 만들기", "1번에는 빵 한 장만 있는지", f"the hands and face of {KID} in a yellow apron at a kitchen table", ["ONE slice of bread lying on an empty plate, nothing on it", "lettuce being put on that slice of bread", "tomato slices and cheese lying on top of the lettuce; still no top bread", "the finished sandwich closed with a second slice of bread, the child holding it happily"]),
 ("wash", "손 씻기", "2번에만 비누, 4번에만 수건", f"{KID} in a sky-blue T-shirt at a bathroom sink", ["showing two muddy hands with a surprised face; tap closed, no soap", "rubbing hands together with lots of white soap bubbles; tap closed", "rinsing the hands under running water from the tap; no bubbles left on the hands", "drying clean hands with a yellow towel, smiling"]),
 ("puppy", "강아지 목욕시키기", "1번만 흙투성이인지", "one golden-brown puppy (the same puppy as in the attached picture)", ["the puppy covered in mud, muddy paw prints on the floor", "the puppy sitting in a wooden tub, covered in white soap bubbles", "the soaking-wet puppy, no bubbles, being rinsed with water from a shower head", "the clean, dry, fluffy puppy wrapped in a towel, very happy"]),
 ("mail", "편지 보내기", "빨간 우체통이 3번에만 있는지", f"{KID} in a purple sweater", ["drawing a red heart on a sheet of paper at a desk", "putting the folded paper into a white envelope at the same desk", "standing outside, dropping the envelope into a red mailbox", "a DIFFERENT child, a grandmother with gray hair, happily holding the paper with the red heart at home"]),
 ("egg", "병아리가 나와요", "금이 점점 커지는지", "one egg in a straw nest", ["one smooth whole egg, no crack", "the same egg with one small zigzag crack", "the shell broken open at the top, a wet yellow chick's head peeking out", "a dry fluffy yellow chick standing beside two empty shell halves"]),
 ("paint", "그림 그리기", "3번은 반만 칠해졌는지", f"{KID} in an orange apron in front of an easel", ["looking at a completely blank white canvas, holding a pencil", "the canvas shows only the pencil OUTLINE of a house and a sun, no color", "painting: the house is colored but the sun is still only an outline", "the finished fully colored picture hangs in a wooden frame on the wall; the child points at it proudly"]),
 ("cake", "생일 케이크 만들기", "4번에만 초가 있는지", f"{KID} in a pink apron in a kitchen", ["stirring batter in a big bowl", "a plain brown round cake baking inside a lit oven, seen through the oven window, the child watching", "spreading white cream on the plain cake on the table, no fruit and no candles", "the finished cake with strawberries and exactly THREE lit candles"]),
 ("rain", "비 오는 날 나가기", "양말 → 장화 → 우산 차례인지", f"{KID} in a yellow raincoat, near a front door", ["sitting on the floor indoors, pulling on striped SOCKS, no boots on", "pulling on red rain BOOTS over the socks, still indoors, umbrella closed against the wall", "standing in the open doorway, opening a blue umbrella, boots on", "outside in the rain, jumping in a puddle with boots and the open blue umbrella"]),
]
ROBOT = "the SAME cute white-and-sky-blue round robot as in the attached picture (one red ball antenna, sky-blue ear pads, round friendly face with rosy cheeks, blue chest panel)"
CELL = "Square 1:1 picture divided into a clean 2×2 grid of FOUR equal squares. Plain pure white (#FFFFFF) background everywhere: no floor, no shadow, no frame, no lines between the squares. Exactly ONE robot in the center of each square, the whole body visible with 10% empty margin, the same size in all four squares."
RB = [
 ("walk", "걷는 방향 4가지", "왼쪽 위 = 앞모습, 오른쪽 위 = 뒷모습, 왼쪽 아래 = 왼쪽을 보는 옆모습, 오른쪽 아래 = 오른쪽을 보는 옆모습인지", ["walking toward the viewer, front view", "walking away from the viewer, back view (no face visible)", "walking toward the LEFT side of the picture, side view, one foot forward", "walking toward the RIGHT side of the picture, side view, one foot forward"]),
 ("act1", "움직임 ① 폴짝 · 앉기 · 손 흔들기 · 춤", "네 동작이 확실히 달라 보이는지", ["jumping, both feet high off the ground, both arms up", "sitting on its bottom with both legs stretched forward", "standing and waving ONE hand high", "dancing on one foot, one arm up and the other arm out to the side, three small music notes are NOT drawn"]),
 ("act2", "움직임 ② 잠 · 만세 · 깜짝 · 꽈당", "꽈당은 귀엽게, 아파 보이지 않게", ["sleeping lying on its side, eyes closed", "cheering with a big smile, both arms raised in a V shape, feet on the ground", "surprised, round eyes and small round open mouth, both hands on the cheeks", "sitting dizzy after bumping into something, swirly eyes, one hand on the head, cute and not hurt"]),
]
o = ["# 🤖 코딩 퀴즈 그림 — 뮤즈용 프롬프트", "",
 f"> 모두 **{len(STORY)+len(RB)}장**이에요. 한 장에 그림 네 개가 들어 있어서 제가 잘라 {(len(STORY)+len(RB))*4}개로 써요. 지금은 작은 그림과 글로 된 카드가 들어가 있어서 문제는 이미 풀 수 있어요. 온 것부터 바꿔 넣을게요.", "",
 "| 차례 | 무엇 | 장수 | 어디에 쓰나요? |", "|---|---|---|---|",
 f"| ⭐ 1 | 이야기 순서 그림 | {len(STORY)} | 그림 순서 맞추기 · 잘못된 순서 찾기 · 나만의 이야기 |",
 f"| 2 | 로봇 | {len(RB)} | 로봇이 가는 쪽을 보고 걷고, 폴짝 뛰고, 부딪히면 꽈당 |", "",
 "## 꼭 지켜 주세요", "",
 "- 이야기 그림에는 `island-style-ref.png`를, 로봇 그림에는 `robot-ref.png`를 **함께 올려 주세요**(둘 다 이 폴더에 있어요).",
 "- 한 장 안의 네 칸은 **같은 아이, 같은 옷**이어야 해요. 칸 차례는 왼쪽 위 → 오른쪽 위 → 왼쪽 아래 → 오른쪽 아래예요.",
 "- 그림 속에 글자 · 숫자 · 화살표가 있으면 답이 보이니 다시 만들어 주세요.",
 "- 파일 이름은 제목에 적힌 그대로 하면 좋지만, 달라도 제가 보고 찾을게요.", ""]
n = 0
def add(name, ko, chk, body, ref):
    global n; n += 1
    o.extend([f"## {n}. {ko} — `{name}.png`", "", f"- 함께 올릴 그림: `{ref}`", f"- 확인할 것: {chk}", "", "```text", body, "```", ""])
W = ["Panel 1 (top-left)", "Panel 2 (top-right)", "Panel 3 (bottom-left)", "Panel 4 (bottom-right)"]
o.append("# ⭐ 이야기 순서 그림\n")
for k, ko, chk, who, st in STORY:
    add(f"cs-{k}", ko, chk, "\n".join([STYLE, SHEET, f"Subject: {who}."] + [f"{w}: {s}." for w, s in zip(W, st)]), "puppy-ref.png + island-style-ref.png" if k == "puppy" else "island-style-ref.png")
o.append("# 로봇\n")
for k, ko, chk, st in RB:
    add(f"cr-{k}", ko, chk, "\n".join([STYLE, CELL, f"Character: {ROBOT}."] + [f"{w}: {s}." for w, s in zip(W, st)]), "robot-ref.png")
Path("docs/art/prompts/code-quiz.md").write_text("\n".join(o).replace("a DIFFERENT child, a grandmother", "a kind grandmother").replace(", three small music notes are NOT drawn", ""), encoding="utf-8")
