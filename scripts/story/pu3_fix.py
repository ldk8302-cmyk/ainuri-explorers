# 🩹 「푸동이와 초록 단추」 그림 마지막 고치기 묶음 — 이미 만든 그림을 올리고 "이것만 바꿔 주세요"
#   python3 scripts/story/pu3_fix.py --write → docs/art/prompts/pu3-fix.md
#   사용자 결정: 푸언니는 책 전체에서 분홍 원피스(털옷 없음) · 아빠 머리는 그대로 · 사람과 인형 크기를 똑같이 · 80년대 느낌 말고 요즘 서울
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import pu3_art as A
KEEP = "Edit the FIRST attached picture. Keep the same moment: the same camera and composition, the same people and bears with the same faces, hairstyles and poses, standing in the same places, and the same soft colored-pencil picture-book drawing. LANDSCAPE 4:3, 1280x960. Change ONLY the things listed here."
COLOR = ("COLORS: clean, fresh and bright, like a brand-new picture book from today. White things are really white. Skin is a light natural peach, not yellow and not orange. Clear light and airy colors. "
         "NO sepia, NO yellow or brown tint over the picture, NO old paper texture, nothing that looks like the 1980s.")
PLACE = {
 "play": ("놀이터", "THE PLACE is a playground in a brand-new apartment complex in Seoul TODAY. Behind the playground stand tall, slim, white-and-glass apartment towers with clean blue windows, close and clearly visible between a few young slim trees. There is no thick hedge wall and no old forest. "
   "The ground is smooth soft rubber in light gray, mint and coral with clean round shapes. The slide tower stands in the same place with the same sunny-yellow chute and mint-green roof, but it is sleek and new: slim white metal posts, simple smooth panels. The bench stands in the same place: light wood slats on a thin white metal frame. The street lamp is a slim modern white LED lamp, not an old lantern."),
 "street": ("밤길", "THE PLACE is a wide, clean walkway in a brand-new apartment complex in Seoul TODAY, on a rainy spring night. Tall glass-and-white apartment towers with many lit windows, a bright glass entrance hall, thin LED light lines along the path, slim LED lamps, smooth wet pavement with clear reflections, a few young cherry trees. No old house, no stone gate posts, no iron fence, no old lanterns."),
 "river": ("강변 자전거길", "THE PLACE is the wide modern riverside park of Seoul TODAY on a sunny spring morning: a smooth new bicycle path, the broad blue river beside it, one slim modern bridge and a skyline of tall glass towers across the water. The yellow forsythia bushes stay beside the path. No old brick path, no old lamp."),
 "cabin": ("비행기", "THE PLACE is the cabin of a brand-new airplane TODAY: clean white walls and ceiling, soft blue-lavender LED light along the ceiling, modern light-gray and navy seats with a simple smooth shape. No beige leather armchairs, no yellow lamp light, no wood."),
 "living": ("거실", "THE PLACE is a living room high up in a new apartment tower in Seoul TODAY, on a snowy winter night: white walls, one very big clean window with a slim frame, outside many tall lit city towers in the falling snow, a simple light-gray sofa, thin hidden LED light at the ceiling, a small simple white-and-light-wood table in the same place. No frilly curtains, no old lamp with a cloth shade, no dark wooden shelves. The room is cozy but bright and clean."),
 "sunny": ("거실(낮)", "THE PLACE is a living room high up in a new apartment tower in Seoul TODAY, on a sunny afternoon: white walls, one very big clean window with a slim frame, outside blue sky and tall glass city towers, a simple light-gray sofa, one plain picture without letters, one green plant. No old wooden shelf, no beige tint."),
 "bed": ("엄마 아빠 방", "THE PLACE is a bedroom high up in a new apartment tower in Seoul TODAY, at night: white walls, a low simple bed with a smooth light-gray padded headboard, white pillows, the same soft gray blanket with small white flowers, one slim modern white bedside light with a soft warm glow, a big clean window with a slim frame and the lit towers of the city outside. No carved wood, no old lamp with a cloth shade, no tied curtains, no mountains outside. Cozy, but the walls are white, not yellow."),
 "shop": ("뽑기 가게", "THE PLACE is a bright new claw-machine shop in Seoul TODAY at night: glossy white-and-pastel machines, clean LED light lines, a big glass front with the lit city street outside. No yellow lamp light, no letters."),
}
CLO = "THE PARENTS' CLOTHES are simple and new: MOM's sweatshirt is smooth plain cotton in soft dusty pink. DAD's hoodie is smooth plain cotton in light butter-yellow. No knitted wool, no mustard brown. DAD keeps the same short spiky hair."
DRESS = ("THE YELLOW BEAR'S CLOTHES (most important): take off her brown coat and dress her in the simple STRAWBERRY-PINK DRESS from the SECOND attached picture: a sleeveless pink cloth dress down to her knees with the green leaf collar around her neck. "
         "Both arms are bare YELLOW cloth from the shoulders to the paws. There is NO brown cloth on her at all: no coat, no sleeves, no pocket. The pink headband, her face, her pose and her place stay the same.")
BTN = {"+": "On the middle of the dress's chest, just below the leaf collar, there is exactly ONE big round GREEN button with four holes.", "-": "The dress has NO button.",
       "h": "The big white pom-pom hat stays on her head. The dress has NO button.", "B": "If the chest of the dress can be seen, there is ONE green button on it; if it is hidden, do not add one."}
A_ = [  # 새로 고친 그림에서 털옷만 분홍 원피스로
 ("10", "+", "The gray seat belt lies low over her tummy, below the green button.", "초록 단추 있음"),
 ("13", "h", "", "방울 모자 그대로 · 단추 없음"), ("13c", "h", "", "방울 모자 그대로 · 단추 없음"),
 ("17", "-", "Make the yellow bear a little smaller: her head is clearly smaller than the heads of MOM and DAD. She still stands on the same footstool.", "단추 없음 · 푸언니를 조금 작게"),
 ("18d", "-", "Keep the bear as small as she is now.", "단추 없음 · 크기는 지금 그대로"),
 ("20", "-", "Keep the bear as small as she is now. Both of her bare yellow arms hug the girl.", "가장 중요한 그림 · 단추 없음 · 크기는 지금 그대로"),
 ("24b", "B", "", "큰아이 멜빵바지 그대로"), ("24", "+", "", "초록 단추 있음 · 멜빵바지 그대로"), ("24c", "B", "", "멜빵바지 그대로"),
 ("24d", "+", "Keep the bear as small as she is now. The one pink button on the ground stays.", "초록 단추 있음 · 크기는 지금 그대로")]
B_ = [  # 크기만(앞의 말: 어느 그림을 고치는지)
 ("02", 0, "Make the yellow bear smaller, about two thirds of her size now: a small doll on a big bed, not wider than one pillow. She stays in the same place on the blanket.", "푸언니를 더 작게"),
 ("02c", 0, "Make the yellow bear smaller, about two thirds of her size now: a small doll on a big bed, not wider than one pillow. She stays in the same place on the blanket.", "푸언니를 더 작게"),
 ("04b", 0, "BIG SISTER is too tall next to MOM. Make her smaller: the top of her head reaches only MOM's chest. Make the bear in her arm smaller in the same way. LITTLE SISTER is one full head shorter than BIG SISTER. All stand at the same distance from us.", "여섯 살 언니를 엄마 가슴 높이로"),
 ("09c", 1, "Make the yellow bear smaller: her head is only two thirds as big as MOM's head. MOM still hugs her with both arms.", "푸언니를 더 작게"),
 ("10b", 0, "Make the yellow bear smaller in the big seat: sitting, the top of her head reaches only the middle of the seat back, and her head is clearly smaller than BIG SISTER's head. The green button on her pink dress stays. Her seat is the MIDDLE seat in ONE ROW OF THREE, as in the second attached picture: at the LEFT and the RIGHT of it we see a part of the next seat with an armrest between, both empty. The window is behind the seat at the RIGHT side.", "푸언니를 더 작게(초록 단추 그대로) · 세 자리 줄의 가운데 자리"),
 ("12", 0, "Make the yellow bear smaller, about two thirds of her size now: her head is clearly smaller than BIG SISTER's head. She still sits on the same cushion.", "푸언니를 더 작게"),
 ("18b", 0, "Make the yellow bear in the golden circle smaller: standing, the top of her head reaches only the chest of the ONE-YEAR-OLD. Her feet stay on the same round rug.", "푸언니를 아기보다 작게"),
 ("21c", 0, "Make the yellow bear smaller: sitting side by side on the bench, the top of her head reaches only BIG SISTER's shoulder. The dress has no button.", "푸언니를 더 작게"),
 ("22e", 0, "Make LITTLE SISTER smaller: she is one full head shorter than BIG SISTER, the top of her head reaches only BIG SISTER's shoulder. Both stand at the same distance from us.", "여동생을 언니보다 머리 하나 작게")]
# 요즘 서울로 바꿀 장소(두 아이 방 · 추억의 길 · 우산꽃 놀이터의 밤은 1 · 2편과 이어지는 곳이라 그대로)
WHERE = {"play": "24 04 04b 04c 04d 04e 05 24b 24c 24d 24e", "street": "05d", "river": "01", "cabin": "10 10b 10c", "living": "13 13c", "sunny": "18d", "bed": "16 16b 17 17b", "shop": "08 09b 09c"}
PILOT = ["24", "13", "05d", "10"]
HEAD = {"play": "24", "cabin": "10", "living": "13", "bed": "16", "shop": "08"}  # 같은 곳의 나머지 그림이 함께 올릴 본보기
SKY = {"04e": "It is a warm early evening: soft pink-blue sky, some windows are lit.", "04d": "It is raining lightly: soft gray-blue sky.", "05": "It is a rainy night: many lit windows, wet shiny ground.", "24c": "It is sunset: soft pink and peach sky, some windows are lit.", "24d": "It is sunset: soft pink and peach sky.", "24e": "It is sunset: soft pink and peach sky.",
       "13c": "BIG SISTER still looks in from outside, at night in the snow. We see the bright room through the big clean window."}
FIX2 = {"05d": "BIG SISTER is a tall 6-year-old: the top of her head reaches DAD's lower chest. Her two low pigtails can be seen."}
SRC_NEW = {"01", "05d", "08", "09b", "09c"} | {x[0] for x in A_}  # 새로 고친 그림에서 시작하는 컷
KEY = {"BIG SISTER": "the 6-year-old girl with two low pigtails", "LITTLE SISTER": "the small girl with one tiny ponytail on top", "ONE-YEAR-OLD": "the baby taking her first steps", "TWO-YEAR-OLD": "the small girl hugging the belly", "NEWBORN": "the baby in the white bed",
       "BLUE BEAR": "the blue patchwork bear with a scarf", "SMALL BEAR": "the yellow bear with the pink headband", "MOM": "the woman", "DAD": "the man"}
def size(k): return re.sub(r" The coat.*", "", A.size(A.S[k]["w"])).replace("SIZE:", "SIZE CHECK:")
# ✈️ 사용자 추억 그대로: 세 자리 줄에서 비어 있는 가운데 자리에 푸언니 혼자 앉아 안전띠를 맸어요(실제 사진은 쓰지 않아요)
ROW3 = """Edit the attached picture. Keep the same two people with the same faces, hair and clothes, the same new white airplane cabin with the soft blue light, the same clean colors and the same soft colored-pencil drawing. LANDSCAPE 4:3, 1280x960.
MAIN CHANGE: show clearly that this is ONE ROW OF THREE SEATS and that the small yellow bear has the MIDDLE SEAT all to herself, like a real passenger.
1. CAMERA: move back a little and look at the row from the front, so that we see all THREE seats side by side: three seat backs, three headrests and three seat cushions, all the same light-gray and navy. Between the seats there are armrests: one armrest between the LEFT seat and the MIDDLE seat, and one armrest between the MIDDLE seat and the RIGHT seat, both down.
2. LEFT SEAT: DAD sits in his own seat. MIDDLE SEAT: only the bear. RIGHT SEAT, next to the window: MOM sits in her own seat. DAD and MOM do not sit on the middle seat and do not cover it.
3. THE BEAR sits in the middle of the wide middle seat, her back against the seat back, her two short legs straight out to the front on the cushion. She is a small doll in a big seat: the top of her head reaches only the middle of the seat back, and there is a lot of empty seat to see above her and on both sides of her. Same face, pink headband, pink dress with the green leaf collar, bare yellow arms, exactly ONE round green button.
4. THE SEAT BELT: one plain navy belt with a silver buckle comes from both sides of the middle seat and lies low over her tummy, below the green button. DAD leans over the armrest from his seat and closes the buckle with both hands. His fingers touch the buckle. He looks at it and smiles.
5. MOM rests her cheek on her hand, looks at the bear and laughs happily.
COUNT: exactly 2 people (DAD, MOM), exactly 1 bear, exactly 3 seats in the row. Each person has 2 arms and 2 hands with five fingers. The bear has 2 arms and 2 legs.
No text, no letters, no numbers, no logos, nothing written on the buckle, no extra arms, hands or legs."""
def block(n, k):
    if k == "10": return f"## {n}. `pu3-p10.png`: 세 자리 줄의 가운데 자리에 혼자 앉은 푸언니\n\n- **함께 올릴 그림**: 가장 최근에 만든 `pu3-p10`\n- **확인**: 의자 3개 · 가운데 자리에는 푸언니만 · 팔걸이 2개 · 아빠 손이 안전띠 고리에 닿음\n\n```text\n{ROW3}\n```\n"
    a = next((x for x in A_ if x[0] == k), None); b = next((x for x in B_ if x[0] == k), None); pl = next((p for p, v in WHERE.items() if k in v.split()), None)
    ch, ko = [], []; at = [f"`{A.fname(k)}`(" + ("**새로 고친 것**" + (", 털옷" if a else "") if k in SRC_NEW else "**처음 만든 것**") + ")"]
    if a: ch.append(DRESS + " " + BTN[a[1]]); ko.append("분홍 원피스로(" + a[3] + ")"); at.append("`pu3-ref2`(**처음 만든 것**, 분홍 원피스 네 마리)")
    if a and a[2]: ch.append(a[2])
    if b: ch.append(b[2]); ko.append(b[3])
    if k in FIX2: ch.append(FIX2[k])
    if pl:
        ch.append(PLACE[pl][1] + (" " + SKY[k] if k in SKY else "")); ko.append("요즘 서울 " + PLACE[pl][0])
        if HEAD.get(pl, k) != k: at.append(f"`pu3-p{HEAD[pl]}`(**이 묶음에서 만든 것**, 같은 장소와 색의 본보기)")
        elif k not in PILOT: at.append("`pu3-p13`(**견본**, 색의 본보기)")
    if any(x in ("Mp", "Dp") or A.WHO[x][0] in ("MOM", "DAD") for x in A.S[k]["w"]) and pl in ("cabin", "living", "shop"): ch.append(CLO); ko.append("엄마 아빠 옷을 산뜻하게")
    ch.append(COLOR)
    if k in ("20", "21c", "22e", "12", "18b"): ch[-1] = "Keep the same evening or night light, but make it clean and clear: no sepia, no brown tint, no old paper texture. Skin is a light natural peach, not yellow."
    t = "\n".join(x for x in (size(k), A.count(k, A.S[k])) if x); nm = "; ".join(f"{a} = {b}" for a, b in KEY.items() if re.search(r"\b" + a + r"\b", t + " ".join(ch)))
    return f"## {n}. `{A.fname(k)}.png`: {' · '.join(ko)}\n\n- **함께 올릴 그림(차례로)**: {' → '.join(at)}\n\n```text\n{KEEP}\n" + "\n".join(f"{i}. {c}" for i, c in enumerate(ch, 1)) + (f"\nNAMES: {nm}." if nm else "") + f"\n{t}\nNo text, no letters, no numbers, no logos, no signs, no famous real building, no extra arms, hands or legs.\n```\n"
def build():
    W = [k for v in WHERE.values() for k in v.split()]; rest = [x[0] for x in A_ + B_ if x[0] not in W]
    al = PILOT + [k for k in W + rest if k not in PILOT]; assert len(al) == len(set(al)) and all(k in A.S for k in al)
    back = ["11", "11b", "11c", "16c", "16d", "18", "19", "20d", "21", "21b", "21d", "22", "22b", "22c", "23", "23b"]; assert not set(back) & set(al)
    nm = lambda ks: " · ".join(f"`{k}`" for k in ks)
    o = [f"""# 🏙️ 「푸동이와 초록 단추」 요즘 서울로 고치기 {len(al)}장

**정해진 것**
- 푸언니는 책 처음부터 끝까지 **분홍 원피스**예요. 갈색 털옷은 쓰지 않아요.
- 배경은 **요즘 서울**이에요. 새 아파트, 유리 건물, 하얗고 밝은 방, 맑은 색. 누런 색과 옛날 가구는 없어요.
- 아빠 머리는 지금 그대로예요.

## 만드는 방법

1. ✅ **견본 `p24` · `p13` · `p05d`는 합격이에요.** 다시 만들지 않아요. **4번 `p10`만 다시** 만들고, 비행기 그림 `p10b` · `p10c`는 새 `p10`이 나온 뒤에 만들어요. 나머지는 지금 만들어도 돼요.
2. **함께 올릴 그림**을 적힌 차례대로 올려요. **첫 번째가 고칠 그림**이에요.
   - **새로 고친 것** = 두 번째로 만든 그림 · **처음 만든 것** = 맨 처음 만든 그림
   - `pu3-ref2`는 **처음 만든 분홍 원피스 네 마리**예요. 없으면 {A.link('ch-pu-basic')}을 올려요.
3. 확인할 것: 갈색 털옷이 없음 · 초록 단추가 적힌 대로 · 크기 · 누런 색이 없음 · 사람 수. 두 번까지만 다시 하고 넘어가요.
4. 같은 이름(`pu3-p10.png`)으로 저장해요.

## 고치지 않는 그림

- ↩️ **처음 만든 그림(분홍 원피스)으로 되돌려요**: {nm(back)}
- ✅ **나머지는 처음 만든 그림 그대로** 써요. 누런 기운은 제가 책에 넣을 때 한꺼번에 맑게 고쳐요.

## 📏 크기 기준(모든 그림에서 똑같이)

| 누구 | 크기 |
|---|---|
| 아빠 | 가장 커요. 엄마보다 머리 반 개쯤 더 |
| 엄마 | 아빠 눈높이쯤 |
| 여섯 살 언니 | 엄마 · 아빠의 **가슴 높이** |
| 여동생 | 언니보다 **머리 하나 작게**(언니 어깨쯤) |
| 푸언니 · 파랑이 | 둘이 같은 크기. 서 있어도 **언니 허리에 못 미치고, 여동생 키의 절반쯤** |

# 1부. 견본 {len(PILOT)}장 (1~3번은 합격 · 4번만 다시)
"""]
    for n, k in enumerate(al, 1):
        if n == len(PILOT) + 1: o.append(f"# 2부. 나머지 {len(al) - len(PILOT)}장\n")
        o.append(block(n, k))
    return al, "\n".join(o)
# 🩹 배포 뒤 다시 그릴 두 장(사용자가 책에서 찾음: 팔이 길고 몸이 꺾인 푸언니 · 목에서 나온 두 팔). 고치기가 아니라 처음부터 새로 — 망가진 그림은 함께 올리지 않아요
#   python3 scripts/story/pu3_fix.py --write2 → docs/art/prompts/pu3-fix2.md
BODY = """THE YELLOW BEAR (most important, copy her exactly from the bear on the FAR LEFT of the FIRST attached picture, the one with the green button; draw only ONE bear): a small soft stuffed toy with a big round head and a small body. HEAD: two round ears, a thin pink headband, two SMALL SOLID DARK-BROWN OVAL EYES with one tiny white dot of light (no white around the eyes), a brown oval nose, a soft round pink blush on each cheek, a happy smile. The cheeks are smooth, no lump. BODY: the head sits straight on the body with the full ring of green leaves around the neck. The strawberry-pink sleeveless dress hangs straight down to her knees. On its chest, just below the leaves, is exactly ONE round GREEN button with four holes. ARMS: exactly two, SHORT and chubby, each about as long as her head is high, never longer; one starts at her left shoulder, one at her right shoulder, both just below the leaf ring. LEGS: exactly two, short and chubby, side by side under the dress. Her paws and soles are plain yellow cloth."""
END = """STYLE: the same soft colored-pencil picture-book drawing as the attached pictures. LANDSCAPE 4:3, 1280x960. Keep some space above the top of the picture's main figures, nothing is cut off.
No text, no letters, no numbers, no logos, no signs, no swing lines, no extra arms, hands, paws or legs."""
REDO = [
 ("09", "두 팔로 집게를 꼭 붙잡고 매달린 푸언니", ["pu3-ref2", "pu3-p08"], "팔은 짧고 두 개, 어깨에서 위로 똑바로 · 앞모습 · 다리 두 개 · 초록 단추 1개 · 흰자 없는 눈 · 하얗고 밝은 뽑기 가게",
  f"""Draw a NEW picture. FIRST attached picture: how the yellow bear looks. SECOND attached picture: the drawing style, the clean white-and-blue light, the claw machine and the four other toys.
THE MOMENT: inside a claw machine, the little yellow bear bravely holds on to the claw all by herself and is lifted up. It is funny and cute, not scary.
THE POSE (very simple, seen straight from the FRONT, like a child hanging from a climbing bar): the bear hangs upright in the middle of the picture. Her head is up, her body is straight below her head, her feet are down. The claw is right above her head. Both short arms go straight UP, one on each side of her head, and each paw holds one metal finger of the claw, right beside her ears. Her face is fully free: the arms and the claw do not cover it. Her two legs hang down side by side, a little apart, and both feet are in the air. Her dress hangs straight down. She looks at us with a proud, brave smile.
{BODY}
THE CLAW: exactly one simple shiny SILVER claw with three fingers on one straight cable that comes from the ceiling of the machine.
THE PLACE: we look through the clean front glass into a glossy white-and-pastel claw machine with white LED light. Far below her feet lie soft pastel balls, and among them sit exactly four small toys: one white rabbit, one gray elephant, one penguin, one green frog. Behind the glass at the back is a bright new shop in Seoul today at night with the blue lit city outside, soft and out of focus. No street, no old street lamp, no yellow or brown tint: the light is clean and white like in the SECOND picture.
COUNT: exactly 1 bear, exactly 4 other toys, no people.
{END}"""),
 ("09c", "엄마가 푸언니를 품에 안고, 아빠가 만세", ["pu3-ref2", "pu3-p09b", "pu3-p08"], "푸언니는 앞을 봄 · 팔 두 개가 양쪽 어깨에서 · 다리 두 개가 엄마 팔 아래로 · 초록 단추 1개 · 엄마 손 두 개 · 아빠 두 팔 만세",
  f"""Draw a NEW picture. FIRST attached picture: how the yellow bear looks. SECOND attached picture: the woman (MOM) and the man (DAD) with the same faces, hair and clothes, and the same bright claw-machine shop. THIRD attached picture: the drawing style and the size of the bear next to the parents.
THE MOMENT: MOM and DAD have just won the bear. MOM hugs her, full of thanks. The bear has found her home.
THE POSE (very simple, all seen from the FRONT): MOM stands in the middle of the picture, seen from the waist up. She holds the bear in front of her chest like a little child sitting on her arm. The BEAR FACES US: her head is up and straight, her back leans against MOM's chest. MOM's one arm is under the bear's bottom, her other arm goes around the bear's tummy BELOW the green button, so that the button, the leaf ring, both arms and both legs of the bear can be seen clearly. The bear's two short arms rest on MOM's arm, one on the left side and one on the right side. The bear's two short legs hang down side by side below MOM's arm. MOM bends her head to the side and lays her cheek softly on the top of the bear's head, eyes closed, a warm happy smile. The bear looks at us with a very happy smile. DAD stands behind MOM at the RIGHT, both arms up in a big cheer, laughing, and looks down at the bear.
{BODY}
SIZE: the bear is a small doll: her head is about two thirds as big as MOM's head.
MOM has exactly 2 arms and 2 hands, five fingers on each hand. DAD has exactly 2 arms and 2 hands (fists). MOM wears the plain dusty-pink sweatshirt, DAD the plain light butter-yellow hoodie.
THE PLACE: the same bright new claw-machine shop as in the SECOND picture: at the LEFT edge a part of the glossy white machine with pastel balls, behind them a big glass front with the blue lit city at night. Clean white light, no yellow or brown tint.
COUNT: exactly 2 people (MOM, DAD) and exactly 1 bear. No other bear in the machine.
{END}""")]
def build2():
    P = lambda k: f"[{k}](https://github.com/ldk8302-cmyk/ainuri-explorers/blob/main/" + (f"docs/art/ref/pu3/{k}.webp" if "-ref" in k else f"public/art/tales/pu3/{k}.webp") + ")"
    o = ["""# 🩹 「푸동이와 초록 단추」 다시 그릴 그림 2장

9쪽 두 장에서 푸언니 몸이 이상하게 나왔어요. 고치면 이상한 자세가 남으니 **처음부터 새로** 그려요. 지금 책에 있는 `p09` · `p09c`는 **올리지 마세요**.

## 만드는 방법
1. 아래 **함께 올릴 그림**을 적힌 차례대로 올리고, 회색 칸의 글을 그대로 붙여 넣어요.
2. 확인할 것: **팔 2개가 양쪽 어깨에서 나오는지 · 다리 2개 · 팔이 짧은지 · 눈에 흰자가 없는지 · 초록 단추 1개**.
3. 이상하면 "The bear's body is wrong. Copy the body of the bear in the FIRST picture exactly: short arms, two legs." 라고 한 번 더 부탁해요.
4. `pu3-p09.png` · `pu3-p09c.png` 이름으로 저장해서 대화창에 올려 주세요.
"""]
    for n, (k, ko, at, ck, t) in enumerate(REDO, 1): o.append(f"## {n}. `pu3-p{k}.png`: {ko}\n\n- **함께 올릴 그림(차례로)**: {' → '.join(map(P, at))}\n- **확인**: {ck}\n\n```text\n{t}\n```\n")
    return "\n".join(o)
if __name__ == "__main__":
    A.check(); al, T = build(); print("고칠 그림", len(al), al); assert "채빈" not in T and "채은" not in T
    if "--write" in sys.argv: open(os.path.join(A.ROOT, "docs/art/prompts/pu3-fix.md"), "w").write(T)
    if "--write2" in sys.argv: open(os.path.join(A.ROOT, "docs/art/prompts/pu3-fix2.md"), "w").write(build2())
