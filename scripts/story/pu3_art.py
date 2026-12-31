# 🎨 「푸동이와 초록 단추」 그림 프롬프트 — 기준 그림 6장 + 표지 + 장면 82장을 파일 하나로
#   python3 scripts/story/pu3_art.py            → 검사(쪽 · 컷이 pu3.py 와 맞는지, 사람 · 곰 수, 단추 표, 함께 올릴 그림이 있는지)
#   python3 scripts/story/pu3_art.py --write    → docs/art/prompts/pu3-all.md
# 단추 · 옷 · 크기 · 추억 빛깔은 아래 표(WHO)에서만 적어요. 장면마다 손으로 쓰지 않아서 쪽마다 달라지지 않아요
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import pu3
ROOT = pu3.ROOT
WORK = "claude/trusting-dijkstra-o05dr7"  # 그림을 올릴 작업 가지
GH = "https://github.com/ldk8302-cmyk/ainuri-explorers"

STYLE = "STYLE: children's picture-book illustration, exactly the same drawing style as the attached Pu Unni storybook pages: soft colored pencil and gouache, fine cloth, wool and stuffing texture you can almost touch, warm brown outlines, gentle glowing light, soft film-like depth, round friendly faces with rosy cheeks. Not a photo, not 3D, not anime."
FORM = "LANDSCAPE 4:3, 1280x960, full-bleed picture. No white border."
CAM = {
    "full": "CAMERA: full-body view. Every head and every foot is completely inside the picture, with empty space above the heads and below the feet.",
    "wide": "CAMERA: wide view. The figures are small or medium and completely inside the picture, with plenty of space around them.",
    "waist": "CAMERA: close view from the waist up. No legs and no feet in the picture. Every head is completely inside the picture, with empty space above.",
    "close": "CAMERA: very close view. Only the things named in PICTURE are seen, large and clear.",
}
# ── 곳 ──
SILL = "On the wide wooden window sill lie ONE pink mitten and ONE yellow star badge, side by side."
ROOM = "The sisters' cozy bedroom, the same room as in the attached page: a wooden bed with a dark-navy blanket with yellow stars, white pillows, cream curtains, a big window with a wide wooden sill, a low wooden bookshelf, a round braided rug. " + SILL + " No shoes in the room. No branches or grass inside the room."
PARK = "The playground, the same place as in the attached playground picture: one big wide sunny-yellow slide with a pale wooden tower, a small mint-green roof and a mint-green ladder; one light-brown wooden bench with a backrest; one round street lamp behind the bench; young trees and a low hedge; soft beige ground."
FLOWER = "One giant UMBRELLA FLOWER grows right behind the bench and covers it like a roof: a coral-pink and cream cloth umbrella with a lace edge on a thick twisted green stem. Under the flower everything is completely dry."
ROAD = "Memory Road, the same place as in the attached road picture: a soft winding road glowing gentle green under a deep navy starry sky, soft cloth hills and small round clouds at both sides."
SHOP = "Inside a memory: a small claw-machine shop on a quiet city street in the evening, warm golden shop light, blue dusk outside. The claw machine is a big shiny glass box with a rounded pastel frame and one round silver button. No signs, no letters, no numbers."
CLAW = "Other toys in the glass box: one white rabbit, one gray elephant, one penguin, one green frog. Simple new designs. No other bear."
PLANE = "Inside a memory: a quiet airplane cabin at NIGHT, soft warm lamps, big comfortable cream seats, round windows with the dark night sky. No logos, no signs, no numbers."
BEACH = "Inside a memory: a wide empty beach on a clear, cold WINTER DAY, pale blue sky, gray-blue waves with white foam, pale sand, dry winter grass far away. Nobody swims."
TOWER = "Inside a memory: early EVENING, purple and orange sky. An imaginary, very tall glass tower with soft round shapes, not a real building. No signs, no flags, no letters."
SNOW = "Inside a memory: a SNOWY WINTER NIGHT. A warm living room with a big window; big soft snowflakes fall outside the window. Little round lights in red, blue and green on a string. No Christmas tree, no letters. No shoes in the room."
BED = "Inside a memory: a quiet bedroom at NIGHT, one warm small lamp, a big low bed with a soft GRAY blanket with small white flowers, cream walls, a window with thin curtains and a dark-blue night sky. No shoes in the room."
WARM = "The place where Memory Road stops. The dark ahead is a WARM dark, deep reddish brown and soft plum like the inside of a cozy blanket, with soft round folds. Not black, not cold, no monsters, no eyes, no shapes hiding in it."
YEL = "Memory Road, now filled with warm golden-yellow light. The dark-brown warm darkness melts away at the edges."
RAIN = "Early EVENING, soft blue-violet sky. Very thin, gentle drizzle like silver threads, and small round puddles. The street lamp gives warm yellow light. Cozy, not gloomy."
PRE_S = "In front of the entrance of a brand-new modern preschool on a clear spring MORNING: smooth white walls, clean flat roof, three round windows framed in mint, peach and sky blue, a wide clear glass door, a neat green lawn. No old house, no vines, no wooden beams, no sign, no letters."

# ── 나오는 이들: 열쇠 → (이름, 사람/곰, 생김새 · 옷) ──
HAIR = "a tall, slim 6-year-old Korean girl, black-brown hair parted in the middle, two neat French braids along her head ending in two LOW pigtails below her ears, soft dark brows, warm dark eyes, small nose"
LIT = "a small, chubby little Korean girl, short straight black bob and ONE tiny ponytail standing up on top of her head with a pink hair tie, round cheeks, big dark eyes"
BEAR = "a small yellow cloth teddy bear, round ears, pink headband, small round dark eyes, brown nose, rosy cheeks, a happy friendly mouth"
DRESS = "a green leaf collar and a plain pink dress"
COAT = "a fluffy chestnut-brown coat down to her knees with one small patch pocket on the side; the green leaf collar peeks out above the coat; no pink dress can be seen"
FOOT = "One flat YELLOW button on the sole of her own RIGHT foot; her left foot is plain. Show it only if that sole faces us"
NOFOOT = "Both soles are plain: NO yellow button on her feet"
HASB = "The coat HAS one big round GREEN button with four holes on the chest"
NOB = "The coat has NO button: only a small empty spot with one short loose brown thread on the chest"
DOLL = "She is a real doll here: she cannot move, soft arms and legs, always the same smile"
LIVE = "She is alive and moves by herself"
MEMO = "faded warm golden colors, like a dear old photo"
MA, DA = "MOM", "DAD"
WHO = {
    "B": ("BIG SISTER", "p", HAIR + ". Light-pink pajamas with tiny pale-yellow stars, button front, long sleeves and long pants, white socks, no shoes"),
    "Bo": ("BIG SISTER", "p", HAIR + ". A light-pink long-sleeved top under long blue denim overalls, white sneakers"),
    "Bbike": ("BIG SISTER", "p", HAIR + ". A light-pink long-sleeved top under long blue denim overalls, white sneakers, and a safe round white bike helmet with the strap closed under her chin; the two low pigtails come out below the helmet"),
    "Brain": ("BIG SISTER", "p", HAIR + ". A pink raincoat over her pink star pajamas, pink rain boots"),
    "L": ("LITTLE SISTER", "p", LIT + ". Pale-yellow pajamas with one front pocket with a small white bunny face on it, long pants, white socks, no shoes"),
    "Lb": ("LITTLE SISTER", "p", LIT + ". Pale-yellow pajamas with one front pocket with a small white bunny face on it, long pants, light-green striped socks with tiny gold bells"),
    "Lo": ("LITTLE SISTER", "p", LIT + ". A pale-yellow long-sleeved top, light-green long pants, white sneakers"),
    "Pd": ("SMALL BEAR", "b", f"{BEAR}, {DRESS}. {DOLL}. {FOOT}"),
    "Pm": ("SMALL BEAR", "b", f"{BEAR}, {DRESS}. {LIVE}. {NOFOOT}"),
    "Pmd": ("SMALL BEAR", "b", f"{BEAR}, {DRESS}. {NOFOOT}"),
    "P+": ("SMALL BEAR", "b", f"{BEAR}. She wears {COAT}. {HASB}. {LIVE}. {NOFOOT}"),
    "P-": ("SMALL BEAR", "b", f"{BEAR}. She wears {COAT}. {NOB}. {LIVE}. {NOFOOT}"),
    "Ph": ("SMALL BEAR", "b", f"{BEAR}. She wears {COAT}, and a big white knitted hat with one huge fluffy white pom-pom (the hat covers the headband, her ears stick out at the sides). {NOB}. {LIVE}. {NOFOOT}"),
    "N-": ("SMALL BEAR", "b", f"{BEAR}. She wears {COAT}. {NOB}. {LIVE}. {FOOT}. Her cloth and coat are dry and fluffy"),
    "N+": ("SMALL BEAR", "b", f"{BEAR}. She wears {COAT}. {HASB}. {LIVE}. {FOOT}"),
    "D+": ("SMALL BEAR", "b", f"{BEAR}. She wears {COAT}. {HASB}. {DOLL}. {FOOT}"),
    "U": ("BLUE BEAR", "b", "a small patchwork bear sewn from light-blue checked cloth and mid-blue cloth with raindrops, dark-blue nose, round dark eyes, rosy cheeks, a complete, neat blue knitted scarf with both ends finished. NO button anywhere on its body. It holds one small round lantern with soft blue light; NO button on the lantern"),
    "M": (MA, "p", "the TODAY MOM from the attached parents sheet, same face and hair, no earrings. A short, boxy sage-green knit cardigan, open, over a cream T-shirt, wide light-blue jeans"),
    "D": (DA, "p", "the TODAY DAD from the attached parents sheet, same face and hair. A soft medium-BLUE hooded windbreaker over a white T-shirt, straight charcoal jeans, black rain boots"),
    "M0": (MA, "p", "the PAST MOM from the attached parents sheet, same face and hair, a little younger, no earrings. A loose DUSTY-ROSE sweatshirt and wide ivory pants"),
    "D0": (DA, "p", "the PAST DAD from the attached parents sheet, same face and hair, a little younger. A loose warm MUSTARD-YELLOW hoodie with the hood down, mid-blue straight jeans"),
    "M1": (MA, "p", "the PAST MOM from the attached parents sheet, same face and hair, a little younger, no earrings. A short, puffy cream padded winter jacket, a chunky DUSTY-ROSE knit scarf, wide light-blue jeans, white sneakers"),
    "D1": (DA, "p", "the PAST DAD from the attached parents sheet, same face and hair, a little younger. A short, puffy dark-olive padded winter jacket, a chunky MUSTARD-YELLOW knit scarf, dark jeans, white sneakers"),
    "M2": (MA, "p", "the PAST MOM from the attached parents sheet, same face and hair, a little younger, no earrings. A loose, soft, simple modern long-sleeved DUSTY-ROSE knit dress down to her calves. She is going to have a baby: her round belly is completely covered by the dress"),
    "M3": (MA, "p", "the PAST MOM from the attached parents sheet, same face and hair, a little younger, no earrings. Loose, soft, long-sleeved DUSTY-ROSE pajamas"),
    "D3": (DA, "p", "the PAST DAD from the attached parents sheet, same face and hair, a little younger. Soft MUSTARD-YELLOW pajamas with long sleeves"),
    "K0": ("NEWBORN", "p", "the NEWBORN from the attached growing-girl sheet: a tiny newborn baby, only the calm sleeping face can be seen, the whole body is wrapped in a plain white swaddling cloth"),
    "K1": ("ONE-YEAR-OLD", "p", "the ONE-YEAR-OLD from the attached growing-girl sheet: a baby girl with very short soft black hair, a cream romper with tiny yellow stars, bare feet"),
    "K2": ("TWO-YEAR-OLD", "p", "the TWO-YEAR-OLD from the attached growing-girl sheet: a small girl with two tiny short pigtails, a pink long-sleeved top, cream pants, white socks"),
    "K4": ("LITTLE GIRL", "p", "the THREE-YEAR-OLD from the attached growing-girl sheet: two small French braids ending in short low pigtails, a white long-sleeved top under a pink pinafore dress, white socks, white shoes, a small pink backpack with a white bunny face"),
    "F1": ("FRIEND A", "p", "a child of about 6 with short brown hair, seen from behind, a mint-green top and beige pants. No face"),
    "F2": ("FRIEND B", "p", "a child of about 6 with a short black bob, seen from the side and small, a sky-blue top and gray pants. A simple new face"),
}
MEM = {"Pm", "Pmd", "P+", "P-", "Ph", "M0", "D0", "M1", "D1", "M2", "M3", "D3", "K0", "K1", "K2", "K4"}  # 추억 속(바랜 금빛)
NOW_IN = {"B", "L", "U"}
def fam(k): return "coat" if k in ("P+", "P-", "Ph", "N-", "N+", "D+") else ""

# ── 함께 올릴 그림: 이름 → 저장소 길 ──
REF = {"now1": "docs/art/ref/pu3/pu3-now1.webp", "now2": "docs/art/ref/pu3/pu3-now2.webp", "pu2-ref4": "docs/art/ref/pu2-ref4.webp", "pu2-p04": "public/art/tales/pu2/pu2-p04.webp", "pu2-p24": "public/art/tales/pu2/pu2-p24.webp",
       "pu2-p24b": "public/art/tales/pu2/pu2-p24b.webp", "pu2-p10": "public/art/tales/pu2/pu2-p10.webp", "pu2-p23": "public/art/tales/pu2/pu2-p23.webp", "pu-p15c": "public/art/tales/pu/pu-p15c.webp", "ch-pu-basic": "public/art/chars/ch-pu-basic.webp", "pu2-ref6": "docs/art/ref/pu2-ref6.webp",
       "ref-k-outside": "docs/art/ref/ballet/ref-k-outside.webp"}
KO_REF = {"now1": "pu3-now1(두 자매의 지금 모습)", "now2": "pu3-now2(푸언니 · 파랑이의 지금 모습)", "ref1": "pu3-ref1(엄마 아빠)", "ref2": "pu3-ref2(털옷 푸언니)", "ref3": "pu3-ref3(자라는 아이)", "ref4": "pu3-ref4(작은 물건)", "ref5": "pu3-ref5(추억의 길)", "ref6": "pu3-ref6(놀이터)"}

# ── 기준 그림 6장: (번호, 제목, 함께 올릴 그림, 확인, 프롬프트) ──
SHEET = "LANDSCAPE 4:3, 1280x960. Plain pure white background. No floor, no shadow. Nothing is cut off or overlapping, empty space on all sides. No text, no letters, no numbers, no labels, no logos."
REFS = [
 ("ref1", "엄마와 아빠(지금 · 옛날)", ["📷 두 분의 사진(그림 도구에만 직접 올려요 · GitHub에는 올리지 않아요)", "now1"],
  "어른 4명(같은 엄마 2 · 같은 아빠 2) · 네 얼굴이 두 분을 닮음 · 예전 모습은 옷만 다르고 조금 더 앳됨 · 팔 8 · 다리 8 · 두 자매와 한 가족 같은 그림체 · 귀걸이 없음 · 사진 속 옷과 배경은 따라 하지 않음",
  f"""{STYLE}
Draw one character sheet of the two parents in our picture book.
FACES (most important): 첨부한 사진 속 두 사람의 얼굴 생김새와 머리 모양을 그대로, 우리 그림책 그림체로. Keep the face shape, eyes, eyebrows, nose, mouth, smile, skin tone, hairline, hair length and hairstyle of the woman and the man in the attached photos (also glasses, if a person wears them), and draw them in our storybook style. The real people must be recognized at once. Do not beautify, do not make them thinner or younger-looking, do not mix their faces.
STORYBOOK LOOK: they must look like the family of the two sisters in the other attached picture: warm brown outlines, slightly bigger warm shining eyes, softly rounded faces, rosy cheeks, slightly bigger heads. Not a realistic portrait, not stiff like an ID photo. The man's hair is short at the sides and softly swept up and to the side, not spiky; his eyebrows are soft and light. No earrings, no jewelry.
From the photos use ONLY the faces and the hair. Do NOT copy the clothes, background, pose, light or any words in the photos. Any other people in the photos are not drawn. Use the other attached picture only for the drawing style.
CLOTHES: simple, relaxed, fashionable clothes of a young Korean couple today, loose modern fit. Nothing formal, nothing old-fashioned.
Four full-body figures stand in ONE row with clear empty space between them, front view, arms relaxed at their sides, feet flat, warm, gentle, happy smiles that also show in the eyes, eyes looking at us. Both women have the same height. Both men have the same height. From left to right:
- TODAY MOM: the woman today. A short, boxy sage-green knit cardigan, open, over a cream T-shirt, wide light-blue jeans, clean white sneakers.
- TODAY DAD: the man today. A soft medium-BLUE hooded windbreaker, open, over a white T-shirt, straight charcoal jeans, clean white sneakers.
- PAST MOM: the SAME woman some years earlier. Exactly the same face and the same hairstyle, only about eight years younger: a slightly rounder, fresher face. A loose DUSTY-ROSE sweatshirt, wide ivory pants, clean white sneakers. She is not pregnant here.
- PAST DAD: the SAME man some years earlier. Exactly the same face and the same hairstyle, only about eight years younger: a slightly rounder, fresher face. A loose warm MUSTARD-YELLOW hoodie with the hood down, mid-blue straight jeans, clean white sneakers.
COUNT: exactly 4 adult figures (the same woman twice, the same man twice), 8 arms, 8 legs. No children.
{SHEET}"""),
 ("ref2", "털옷 푸언니(단추 있음 · 단추 없음 · 뒷모습 · 방울 모자)", ["ch-pu-basic", "now2", "pu2-ref6", "pu2-ref4"],
  "같은 곰 4 · 초록 단추는 맨 왼쪽에만 1개 · 분홍 머리띠 · 무릎까지 오는 밤색 털옷 · 옆 주머니 1개 · 발바닥은 안 보임",
  f"""{STYLE}
Draw one character sheet of the SAME small bear, four times, in the same size. Copy her face, ears, headband, colors and body shape exactly from the first and second attached pictures: {BEAR}. Do not redesign her. She has the same small round body as before: the coat does not make her bigger or fatter.
COAT: a fluffy, soft CHESTNUT-BROWN coat like warm teddy wool, long sleeves, a small round collar, down to her knees. ONE button place in the middle of the chest. ONE small patch pocket low on the side of the coat, on the RIGHT side of the picture when she faces us. The green leaf collar peeks out above the coat. No pink dress can be seen. No star cape.
The four bears stand in ONE row with clear empty space between them, both feet flat on the ground so the soles cannot be seen, arms relaxed, gentle happy face. From left to right:
1. FRONT, WITH BUTTON: one big round GREEN button with four holes closes the coat on the chest. Copy the green button from the last attached picture. It is as big as a cookie, almost as wide as her nose and mouth together.
2. FRONT, NO BUTTON: the same coat, still closed neatly, but the green button is gone. At the button place there is only a small empty round spot with one short loose brown thread.
3. BACK VIEW: the coat from behind, the pink headband on the back of her head, no buttons.
4. FRONT WITH POM-POM HAT, NO BUTTON: the same as number 2 with a big white knitted hat with one huge fluffy white pom-pom. Her two ears stick out at the sides of the hat.
COUNT: exactly 4 bears (always the same one), exactly 1 green button in the whole picture, no yellow buttons. Each bear has 2 arms and 2 legs. No people.
{SHEET} An original bear. Do not copy any famous bear: no red shirt, no honey pot."""),
 ("ref3", "자라는 아이(갓난아기 · 돌쯤 · 두 살쯤 · 서너 살쯤)", ["now1", "pu-p15c"],
  "아이 4명(같은 아이) · 맨 오른쪽이 1편 15쪽 추억 그림과 같은 옷 · 지금 얼굴과 이어짐 · 갓난아기는 얼굴만 보임",
  f"""{STYLE}
Draw one character sheet that shows the SAME girl growing up. She becomes the girl with two braids in the first attached picture. In all four pictures she has the same warm dark eyes, soft dark brows, small nose, gentle smile and skin tone as that girl.
Four figures in ONE row with clear empty space between them. Each one is bigger than the one before. From left to right:
1. NEWBORN: a tiny baby asleep, calm and pink, wrapped from the neck to the toes in ONE plain white swaddling cloth. Only the face and a little soft black hair can be seen. No arms, no legs, no hat.
2. ONE-YEAR-OLD: standing with her feet a little apart, both arms out for balance, very short soft black hair, a cream romper with tiny yellow stars, bare feet, a proud smile.
3. TWO-YEAR-OLD: standing, two tiny short pigtails, a pink long-sleeved top, cream pants, white socks, a cheerful smile.
4. THREE-YEAR-OLD: standing. Hair and clothes exactly as in the second attached picture: two small French braids ending in short low pigtails, a white long-sleeved top under a pink pinafore dress, white socks, plain white shoes. A small pink backpack with a white bunny face on her back.
SIZE: the ONE-YEAR-OLD reaches the THREE-YEAR-OLD's chest. The TWO-YEAR-OLD reaches the THREE-YEAR-OLD's chin.
COUNT: exactly 4 figures (always the same girl). Figures 2, 3 and 4 have 2 arms and 2 legs each. No bear, no adults.
{SHEET}"""),
 ("ref4", "작은 물건 4개(2×2): 머리맡 나무 상자 · 파란 손등불 · 빛나는 발자국 · 분홍 단추", ["pu2-ref4", "now2"],
  "물건 4개 · 손등불에 단추 없음 · 발자국은 발가락 없는 동그라미 · 분홍 단추는 초록 단추와 같은 모양",
  f"""{STYLE}
Draw exactly 4 small things in a 2 x 2 layout, one in each quarter, far apart from each other, each one large, clear and complete.
- TOP LEFT, BEDSIDE BOX: a small honey-colored wooden box with rounded corners and an open lid, lined with soft cream cloth inside, empty, just big enough for one cookie-sized button. Plain, no picture on it.
- TOP RIGHT, BLUE HAND LANTERN: a small round hand lantern with a thin dark-brown wire handle, a little wooden top and bottom and frosted glass, shining with soft SKY-BLUE light. NO button on it, no star.
- BOTTOM LEFT, SHINING FOOTPRINT: ONE simple round bear footprint seen from above, just one soft round shape, slightly longer than wide, like a warm pool of golden-yellow light with a brighter edge. No toes, no claws, no paw pads.
- BOTTOM RIGHT, PINK BUTTON: ONE thick round soft-PINK button with four holes and a raised rim. Exactly the same shape and size as the green button in the first attached picture, only pink.
COUNT: exactly 4 things. No people, no bears, no hands.
{SHEET}"""),
 ("ref5", "추억의 길(밤 풍경)", ["pu2-p23", "ref4"],
  "사람 0 · 곰 0 · 초록빛 길 1개 · 노란 동그란 발자국이 한 줄로 · 무섭지 않은 밤",
  f"""{STYLE}
{FORM}
Use the first attached page for the drawing style and the soft cloth world. Copy the shining round footprint from the second attached picture.
PLACE AND TIME: Memory Road at NIGHT. One soft winding road starts wide at the bottom middle, bends gently to the left, then to the right, and gets narrow far away near the middle of the picture. The road looks like a soft quilted green ribbon and glows with gentle emerald and mint light. Along the middle of the road runs ONE line of round golden-yellow footprints, all the same size on the road, evenly spaced, getting smaller far away. At both sides: rounded cloth hills in deep navy and green, a few small wool-like bushes with tiny white flowers, small round clouds. Above: a deep navy sky with many small warm stars. Calm, tender and full of wonder, like walking into a dear old memory. Not scary.
COUNT: no people, no bears, no animals, no houses, exactly 1 road, exactly 1 line of footprints.
No text, no letters, no numbers, no logos. The top right corner is only simple night sky."""),
 ("ref6", "놀이터(미끄럼틀과 벤치)", ["pu2-p24"],
  "사람 0 · 미끄럼틀 1 · 벤치 1 · 가로등 1 · 미끄럼틀은 왼쪽, 벤치는 오른쪽 · 글자 없음",
  f"""{STYLE}
{FORM}
Use the attached page only for the drawing style.
PLACE AND TIME: A small, friendly neighborhood playground on a bright SPRING DAY. Fresh light-green leaves, soft blue sky, a few white clouds. This place comes back many times in the book, so draw it clear and simple.
LAYOUT (LEFT and RIGHT mean the sides of the picture):
- LEFT half: ONE big, new, wide slide, about three times as tall as a 6-year-old child. A pale wooden tower with a small MINT-GREEN roof and a mint-green ladder at the back. ONE smooth straight SUNNY-YELLOW chute with safe high sides comes down from the tower toward the lower middle of the picture and ends just above the ground.
- RIGHT half, nearer to us: ONE light-brown wooden bench with a backrest and two armrests, seen from the front and a little from the side. The seat is as high as a child's knees. Behind the bench stands ONE slim street lamp with one round glass globe.
- Behind everything: a low green hedge and three young trees. Soft beige ground, clean and flat. Open empty ground between the slide and the bench.
COUNT: no people, no bears, exactly 1 slide, exactly 1 bench, exactly 1 street lamp. No swings, no other play equipment, no cars, no buildings.
No text, no letters, no numbers, no signs, no logos. The top right corner is only simple sky and leaves."""),
]

# ── 표지 · 장면: 이름 → dict(t 제목, r 함께 올릴 그림, c 카메라, p 곳과 때, w 나오는 이들, d 그림, k 확인에 더할 말, n 사람 · 곰 수를 따로 쓸 때, x 더 지킬 것)
S = {}
def s(k, t, r, c, p, w, d, chk, x="", n=None): assert k not in S; S[k] = dict(t=t, r=r.split(), c=c, p=p, w=w.split(), d=d, k=chk, x=x, n=n)

s("00", "표지 — 초록빛 추억의 길을 걷는 두 자매와 파랑이, 길 끝의 푸언니", "ref5 now1 now2 ref2 ref4 pu2-p10", "wide", ROAD + " NIGHT.", "B L U N-",
  "This is the BOOK COVER: magical, tender and inviting. BIG SISTER and LITTLE SISTER walk hand in hand along the glowing green road in the lower middle, seen from the front three-quarter side, following a line of round golden footprints. BLUE BEAR walks at the LEFT, one step ahead of them, holds the blue lantern up high and turns its head back to them with a kind smile. BIG SISTER looks ahead along the road, brave and full of hope. LITTLE SISTER looks up at the lights with an open happy mouth. Beside the road float three big soft soap-bubble lights: at the LEFT one with a small airplane, at the upper LEFT one with a winter sea with small waves, at the RIGHT one with a tall glass tower. Far away at the end of the road, small and glowing: SMALL BEAR sits calmly on a bench under one coral-pink UMBRELLA FLOWER and looks toward them. The upper middle is open starry sky, free of important things, because the book title goes there.",
  "빛 방울 3개(비행기 · 바다 · 탑) · 푸언니는 길 끝에 아주 작게 · 위쪽 가운데는 비워 둠(책 제목 자리) · 그림에 글자 없음", "SMALL BEAR is tiny because she is far away. The bubbles have no people in them.")

# 1쪽
A1 = ROOM + " AUTUMN MORNING, warm sunlight, red maple leaves outside the window."
s("01b", "침대 위에서 초록 단추를 누르고 두드리는 두 자매", "now1 pu2-p24 now2 pu2-ref4", "full", A1, "B Lb Pd",
  "The two sisters sit on the star blanket facing each other. ONE big green button lies on the blanket between them. BIG SISTER, at the LEFT, pushes it down with both thumbs and looks at it, puzzled, her lips pushed out a little. LITTLE SISTER, at the RIGHT, bends over it and taps its edge with one finger, one ear close to the button as if she listens, a funny curious face. The button is dull and does not shine at all. SMALL BEAR sits against the pillow behind them and smiles at us.",
  "초록 단추 1개(빛나지 않음) · 여동생만 방울 양말", "Exactly 1 green button in the picture.")
s("01c", "머리맡 나무 상자에 초록 단추를 넣는 여섯 살 언니", "ref4 now1 pu2-p24b pu2-ref4", "waist", A1 + " A small wooden bedside table stands between the bed and the window.", "B",
  "BIG SISTER sits on the edge of the bed at the RIGHT, seen from the waist up. With both hands she gently lays ONE big green button into the small open wooden box on the bedside table in the middle, as if she puts a baby to bed. She looks down at the button with a soft, patient smile. The button is dull, not shining. Behind the box, on the window sill, the pink mitten and the yellow star badge can be seen clearly.",
  "초록 단추 1개 · 상자 1개 · 창가에 분홍 장갑과 별 배지", "Exactly 1 green button. Exactly 2 hands, both hers.")
s("01", "⭐ 개나리 길에서 자전거를 타는 여섯 살 언니", "now1 pu2-p24", "full", "A quiet park path in EARLY SPRING, bright DAY. Small patches of melting snow at both sides of the path, long bushes full of YELLOW forsythia flowers, bare trees with first tiny green buds, pale blue sky.", "Bbike",
  "BIG SISTER rides a small simple mint-green bicycle toward us from the LEFT to the RIGHT, three-quarter front view. Both hands hold the handlebar, both feet are on the pedals, her back is straight and proud. She looks a little taller and older than in the attached pictures, but it is the same face. She looks ahead along the path and laughs with joy. A few yellow petals fly behind her.",
  "안전모 · 바퀴 2개 · 손 둘 다 손잡이 · 눈 옆에 노란 개나리", "The bicycle has exactly 2 wheels, 2 pedals and 1 handlebar, and no training wheels. No cherry blossoms, no maple leaves.")
# 2쪽
s("02b", "친구들과 스티커 책을 보는 여섯 살 언니", "now1 pu3-p01", "full", "A sunny park lawn on a warm SPRING DAY, fresh green grass, small white and yellow wild flowers, light-green trees.", "Bo F1 F2",
  "Three children sit close together on the grass around ONE open sticker book with simple colorful stars, hearts and flowers. BIG SISTER sits in the middle, faces us, puts one sticker into the book and laughs, eyes on the book. FRIEND A sits at the LEFT with the back to us. FRIEND B sits at the RIGHT, seen from the side, looking at the book. The two friends are drawn smaller and softer than BIG SISTER.",
  "친구 2명은 뒷모습 · 옆모습 · 스티커 책에 글자 없음", "The stickers are only simple shapes: no letters, no famous characters. No bicycle.")
s("02", "⭐ 침대 위의 푸언니와, 손을 흔들고 나가는 여섯 살 언니", "now2 pu2-p24 now1 pu3-p02b", "wide", ROOM + " SPRING MORNING, soft fresh light, light-green leaves outside the window.", "Pd Bo",
  "SMALL BEAR sits on the star blanket in the front LEFT, very large, three-quarter view from the side, her face can be seen well. She faces the door. In the back RIGHT, small, BIG SISTER stands in the open door, half turned to go out, waves one hand and smiles brightly at the bear, a small bag over her shoulder. Warm morning light falls on the bear's cheek, so she looks calm and kind, not sad.",
  "푸언니는 앞에 크게 · 여섯 살 언니는 문가에 작게 · 푸언니는 늘 웃는 인형 얼굴", "BIG SISTER is outside the carpet at the door. The bear does not wave.")
s("02c", "노을빛 방에서 기다리는 푸언니", "pu3-p02 now2 pu2-p24", "full", ROOM + " Late SPRING AFTERNOON. Long warm orange and honey-colored sunlight comes through the window.", "Pd",
  "SMALL BEAR sits alone at exactly the same place on the star blanket as in the attached page 2 picture, seen from the front and a little from the side. Her soft round shadow stretches long over the blanket to the RIGHT. Golden dust sparkles in the sunlight. She smiles her usual smile. The room is quiet, warm and cozy, not lonely.",
  "그림자가 길게 · 쓸쓸하지 않게 따뜻한 빛", "The shadow has the simple shape of a bear and is friendly.")
# 3쪽
A3 = ROOM + " Bright SPRING DAY, light-green leaves outside the window. A low wooden desk stands near the window."
s("03b", "스티커를 붙이는 여섯 살 언니와 푸언니를 들어 보이는 여동생", "now1 now2 pu2-p24 pu3-p02b", "full", A3, "Bo Lo Pd",
  "BIG SISTER sits on a small chair at the desk at the RIGHT, seen from the side. She puts a sticker into an open sticker book with one hand, the other hand holds the page, and she looks only at the book. LITTLE SISTER stands at the LEFT, close to the chair, and holds SMALL BEAR up high in front of her with both hands, like showing a treasure. She looks up at BIG SISTER with big hopeful eyes and an open mouth. The bear faces us and her legs hang down.",
  "여섯 살 언니는 책을 봄 · 여동생은 언니를 봄 · 푸언니는 여동생 두 손에", "Both sisters wear soft white indoor socks here, no sneakers in the room.")
s("03", "⭐ 푸언니 볼에 뽀뽀하는 여동생과 웃는 여섯 살 언니", "pu3-p03b now1 now2", "waist", A3, "Lo Bo Pd",
  "LITTLE SISTER, in the middle, hugs SMALL BEAR with both arms and gives her a big kiss on the cheek, eyes happily closed, lips pushed out. BIG SISTER sits at the RIGHT, turned to them, one hand on the desk, and laughs warmly, looking at the bear. SMALL BEAR faces us. Two tiny white window lights shine in her round dark eyes, so her eyes seem to sparkle. Her face stays exactly the usual doll face.",
  "푸언니 표정은 그대로, 눈에 창문 빛만 반짝", "")
# 4쪽
A4 = PARK + " Bright SPRING DAY, blue sky, fresh light-green leaves."
s("04b", "새로 생긴 커다란 미끄럼틀을 올려다보는 세 식구", "ref6 now1 ref1 now2 pu3-p03b", "full", A4, "Bo Lo M Pd",
  "Seen from behind and a little from the side: the big slide stands at the LEFT and is tall. BIG SISTER, LITTLE SISTER and MOM stand in the middle and look up at the slide. BIG SISTER holds SMALL BEAR in one arm and points up at the slide with the other hand, her mouth open with joy. LITTLE SISTER holds MOM's hand and stands on her toes. MOM smiles down at LITTLE SISTER, one closed umbrella hangs over her arm. All faces can be seen from the side.",
  "미끄럼틀은 왼쪽 · 푸언니는 여섯 살 언니 한 팔에 · 엄마 팔에 접은 우산", "The bench can be seen small at the right. Nobody else in the playground.")
s("04", "⭐ 벤치에 푸언니를 앉히고 말하는 여섯 살 언니", "ref6 now1 now2 pu3-p04b", "full", A4, "Bo Pd",
  "SMALL BEAR sits on the wooden bench at the RIGHT, facing us, leaning on the backrest, legs straight in front of her. BIG SISTER stands in front of the bench at its LEFT side, bends down to the bear, puts one hand on the seat and holds up ONE finger of the other hand, smiling: only one minute! She looks into the bear's eyes. Her body already turns a little toward the slide. The yellow slide stands behind her at the LEFT.",
  "손가락 하나 · 푸언니는 벤치 위에 혼자 · 뒤에 미끄럼틀", "Exactly one finger is up on that hand.")
s("04c", "미끄럼틀을 내려오는 여섯 살 언니", "ref6 now1 pu3-p04", "full", A4, "Bo Lo",
  "The camera looks at the slide from the front RIGHT. The yellow chute goes diagonally from the upper LEFT to the lower RIGHT. BIG SISTER sits in the middle of the chute and slides down toward us, both arms up in the air, legs together in front of her, pigtails flying, laughing loudly with her eyes open. She is ALONE on the slide. LITTLE SISTER stands on the ground at the lower RIGHT, a safe step away from the end of the slide, claps her hands and looks up at her sister.",
  "미끄럼틀에는 여섯 살 언니 혼자 · 두 팔 위로 · 푸언니 없음(24쪽과 같은 구도로 다시 써요)", "The bench is outside the picture. No bear in this picture. Remember this camera and this slide: a later page repeats them.")
A4R = PARK + " SPRING, late afternoon. It suddenly starts to rain: light-gray clouds, thin soft raindrops, first small dark spots on the ground."
s("04d", "우산을 펴며 부르는 엄마와 달려오는 두 자매", "ref6 ref1 now1 pu3-p04b", "full", A4R, "M Bo Lo",
  "MOM stands at the LEFT, holds up ONE big open warm-yellow umbrella with one hand and waves with the other hand, calling, a kind hurried face. BIG SISTER and LITTLE SISTER run hand in hand from the RIGHT toward her, side view, small splashes under their shoes, surprised and giggling, eyes on MOM. The slide can be seen behind them. The bench is outside the picture.",
  "우산 1개 · 뛰는 아이 둘 · 무섭지 않은 비", "Exactly 1 umbrella. No bear in this picture. No lightning.")
s("04e", "벤치에 남은 푸언니", "pu3-p04 ref6 now2", "full", PARK + " Early EVENING in SPRING. Very thin, soft rain. The round street lamp behind the bench is on and makes a big warm golden circle of light around the bench. A leafy branch above keeps the bench almost dry.", "Pd",
  "SMALL BEAR sits alone on the wooden bench exactly as in the attached page 4 picture, facing us, leaning on the backrest, with her usual happy doll smile. She is dry and fluffy. The golden lamp light falls on her like a warm blanket. Far behind her, small, the yellow slide. The picture is quiet and tender, not sad.",
  "푸언니는 젖지 않고 늘 웃는 얼굴 · 가로등 빛이 따뜻함", "No tears, no water drops on her face, no wet cloth. The street lamp is the brightest thing.")
# 5쪽
A5 = ROOM + " Rainy SPRING NIGHT. Raindrops on the dark-blue window glass. One small warm bedside lamp is on. On the bedside table stands the small closed wooden box."
s("05b", "빈 옆자리에 놀라 일어난 여섯 살 언니와 떠올린 여동생", "now1 pu2-p04 ref4 pu2-p24", "waist", A5, "B L",
  "The two sisters are in the bed under the star blanket. BIG SISTER, at the RIGHT, has just sat up, one hand on the EMPTY pillow place beside her, eyes and mouth wide open, worried, her brows raised in the middle. LITTLE SISTER, at the LEFT, sits up too, rubs one eye with her fist and lifts one finger of the other hand, because she has just remembered something. She looks at her sister. The empty place between them is easy to see.",
  "옆자리가 비어 있음 · 푸언니 없음 · 걱정하는 눈썹(화난 눈썹 아님)", "NO bear anywhere in this picture.")
s("05d", "아빠와 손잡고 빗길을 달리는 여섯 살 언니", "ref1 now1 pu2-p04", "full", "A quiet neighborhood street on a rainy SPRING NIGHT, warm yellow street lamps, soft reflections on the wet ground, small houses with lit windows, dark-blue sky. Safe and calm. No cars.", "D Brain",
  "DAD and BIG SISTER hurry along the sidewalk from the LEFT to the RIGHT, side view, hand in hand. DAD holds ONE big open navy umbrella over both of them with his other hand and looks down at her, calm and kind. BIG SISTER runs with big steps, looks ahead, worried but determined, small golden splashes under her boots.",
  "우산 1개 · 손을 꼭 잡음 · 여섯 살 언니는 분홍 비옷과 장화", "Exactly 1 umbrella. The hood of her raincoat is down, so her braids can be seen.")
s("05", "⭐ 빈 벤치 위의 동그란 발자국 하나", "ref6 ref4 pu3-p05d ref1 now1", "full", PARK + " Rainy SPRING NIGHT, thin soft rain, dark-blue sky, the round street lamp is on.", "Brain D",
  "The EMPTY wooden bench stands in the middle. In the middle of its seat shines ONE round golden-yellow footprint like a tiny warm sun; its light falls on the bench and on the two people. In the front, seen from behind, BIG SISTER stands at the LEFT and DAD at the RIGHT, hand in hand, looking at the light. DAD holds one big open navy umbrella over both. BIG SISTER leans forward in wonder.",
  "벤치 위 발자국 정확히 1개 · 푸언니 없음 · 두 사람은 뒷모습", "Exactly 1 footprint. NO bear in this picture. The faces are not seen.")
# 6쪽
s("06b", "분홍 장갑 앞에서 울먹이는 여섯 살 언니와 안아 주는 여동생", "now1 pu2-ref4 pu2-p24b pu3-p05b", "waist", A5, "B L",
  "BIG SISTER stands at the window at the RIGHT, both hands on the wooden sill in front of the ONE pink mitten, and looks down at it. Her eyes are wet, ONE small tear on her cheek, brows raised in the middle, lips pressed together: sorry and missing someone, not crying loudly. LITTLE SISTER stands behind her at the LEFT, hugs her tightly around the waist with both arms and lays her cheek on her sister's back, eyes closed, loving.",
  "장갑 1 · 별 배지 1 · 눈물은 작게 한 방울 · 푸언니 없음", "NO bear in this picture. No mirror picture of the girls in the window.")
s("06c", "초록 단추에 떨어지는 눈물 한 방울", "ref4 pu2-ref4 pu3-p01c", "close", "On the small wooden bedside table at NIGHT, soft warm lamp light from the side, dark-blue background, out of focus.", "",
  "The small honey-colored wooden box with its lid OPEN fills most of the picture. Inside, on the soft cream cloth, lies ONE big green button with four holes. ONE clear, round, shining tear drop is in the air just above the button, about to touch it. The first tiny green spark wakes up in the middle of the button. Quiet and full of magic.",
  "단추 1 · 눈물방울 1 · 손과 얼굴 없음", "Exactly 1 green button and exactly 1 tear drop. No hands, no faces.")
s("06", "⭐ 이불 속에 열리는 초록빛 길", "pu2-p04 now1 ref4 pu3-p05b", "full", A5, "B L",
  "The two sisters kneel on the bed at the LEFT and at the RIGHT. Between them the dark-navy star blanket lifts up in the middle by itself like a small tent, and under it a glowing EMERALD-GREEN road opens and winds away into a tiny starry distance. Green light fills the room and shines on their faces. BIG SISTER, at the LEFT, holds ONE shining green button in her open hand, leans back a little, eyes wide, amazed and a little scared. LITTLE SISTER, at the RIGHT, leans forward with both hands on the blanket, mouth open in wonder. Both look into the green road.",
  "초록 길 1 · 초록 단추 1(여섯 살 언니 손) · 푸언니 없음", "Exactly 1 green button. NO bear in this picture. The light is green, not blue.")
s("06d", "초록 단추를 꼭 쥔 여섯 살 언니", "pu3-p06 now1 pu2-ref4", "waist", A5 + " Soft green light comes from below.", "B L",
  "BIG SISTER kneels in the middle, a little nearer to us, and holds ONE shining green button with both hands against her chest. Green light glows between her fingers. Her eyes are still a little wet, but her look is firm and brave, lips closed, chin up. She looks ahead, past us. LITTLE SISTER is close beside her at the LEFT, holds on to her sleeve with both hands and looks up at her with trust and a small smile.",
  "겁나지만 단단한 눈빛 · 화난 얼굴 아님 · 단추 1개", "Exactly 1 green button. NO bear in this picture.")
# 7쪽
s("07b", "파란 등불을 들고 반기는 파랑이", "ref5 now1 now2 ref4", "full", ROAD + " NIGHT. The road is still without footprints.", "B L U",
  "BLUE BEAR stands on the road at the RIGHT, holds the blue lantern up high with one arm, opens the other arm to welcome the sisters and smiles happily. BIG SISTER stands at the LEFT, bends down to BLUE BEAR and shows ONE shining green button on her open palm. She looks at BLUE BEAR, relieved. LITTLE SISTER stands beside her, both arms up with joy, and looks at BLUE BEAR. Blue lantern light and green road light meet softly between them.",
  "파랑이 몸과 등불에 단추 없음 · 목도리 온전함 · 초록 단추 1개", "Exactly 1 green button. No blue button anywhere. No footprints yet.")
s("07c", "고개 숙인 여섯 살 언니 손을 잡아 주는 파랑이", "pu3-p07b now1 now2 ref5", "full", ROAD + " NIGHT. The blue lantern stands on the road beside BLUE BEAR and shines softly.", "B U",
  "BIG SISTER kneels on the green road at the LEFT, her head bowed, quiet and a little sad. BLUE BEAR stands in front of her at the RIGHT, only as tall as she is while kneeling, holds her one hand with both its small cloth hands and looks up into her face, very kind, a gentle closed smile. Her other hand rests on her lap. No tears.",
  "파랑이는 두 손으로 여섯 살 언니 손을 잡음(등불은 바닥에) · 눈물 없음", "In this picture BLUE BEAR does not hold the lantern: the lantern stands on the road.")
s("07", "⭐ 하나둘 켜지는 동그란 발자국", "ref5 now1 now2 ref4 pu3-p07b", "wide", ROAD + " NIGHT.", "B L U",
  "A big, wide, wonderful view. From the front of the picture ONE line of round golden-yellow footprints lights up along the winding green road, the near ones bright, the far ones just waking up as tiny sparks. LITTLE SISTER jumps high in the middle, both feet off the ground, arms wide, laughing, and looks at the footprints. BIG SISTER stands at the LEFT, both hands on her heart, looks along the road and smiles with hope. BLUE BEAR stands at the RIGHT and holds the blue lantern up. Their faces are seen from the side.",
  "발자국은 한 줄, 동그라미(발가락 없음) · 여동생의 두 발이 떠 있음", "Exactly 1 line of footprints. Exactly 1 lantern.")
# 8쪽
s("08b", "유리에 코를 붙인 여동생과 뒤에 선 두 친구", "now1 now2 ref4 pu3-p07", "full", SHOP + " One round golden footprint shines on the ground in front of the machine.", "L B U",
  "Seen from the side: the shining glass box stands at the RIGHT and is taller than BIG SISTER. Colorful light from inside falls on the children. LITTLE SISTER stands on her toes and presses her nose and both hands flat against the glass, eyes huge with joy. BIG SISTER stands one step behind her at the LEFT and looks into the glass, curious. BLUE BEAR stands beside BIG SISTER, holds the lantern low and looks up at the glass box. Inside the box only soft colorful toy shapes can be seen.",
  "발자국 1개 · 유리 집에 글자 · 숫자 없음 · 푸언니는 아직 안 보임", "The toys inside are blurred: a rabbit, an elephant, a penguin and a frog. No yellow bear can be seen yet.")
s("08", "⭐ 유리 안에서 본 푸언니와 다가오는 두 사람", "now2 ref1 ref4 pu3-p08b", "waist", SHOP + " " + CLAW, "Pmd M0 D0",
  "The camera is INSIDE the glass box and looks out. SMALL BEAR sits large in the front LEFT among the other toys, seen from the side and a little from the front. She looks out through the glass with a quiet, hopeful, waiting smile. Outside the glass, in the middle and RIGHT, a young couple comes closer hand in hand, seen down to the waist: MOM and DAD smile, look at the bear in the box, and DAD points at her with his free hand. Soft reflections on the glass between them.",
  "푸언니는 유리 안, 두 사람은 유리 밖 · 다른 인형 4개에 곰 없음 · 상표 없음", "SMALL BEAR sits so that her soles cannot be seen. No other bear among the toys.")
s("08c", "눈이 동그래진 여섯 살 언니와 속삭이는 파랑이", "now1 now2 pu3-p08b", "waist", SHOP + " The background is soft and out of focus.", "B U",
  "BIG SISTER kneels in the middle, seen from the waist up, eyes round and wide, mouth open, one hand on her cheek: she has just recognized someone. She looks to the RIGHT, past us. BLUE BEAR stands on a small step at her LEFT side, so its mouth is near her ear, holds one small hand beside its mouth and whispers to her with a gentle smile.",
  "귓속말하는 모습 · 여섯 살 언니는 놀람(무서움 아님)", "MOM and DAD are not in this picture.")
# 9쪽
s("09b", "주먹을 꼭 쥔 아빠와 웃는 엄마", "ref1 pu3-p08 pu3-p08b", "waist", SHOP, "D0 M0",
  "Seen from beside the machine: a corner of the glass box is at the LEFT edge. DAD stands in front of it, leans forward, makes a fist with one hand at his chest and has the other hand on the round silver button of the machine. His face is very serious in a funny, cute way, lips pressed together, eyes on the claw. MOM stands beside him at the RIGHT, one hand on his arm, and laughs warmly, looking at him.",
  "우스울 만큼 진지한 아빠 · 화난 얼굴 아님 · 인형 뽑기에 글자 없음", "No money and no coins. SMALL BEAR is outside the picture.")
s("09", "⭐ 두 팔로 집게를 붙잡고 매달린 푸언니", "now2 pu3-p08 ref4", "full", SHOP + " " + CLAW + " The four other toys lie at the bottom of the glass box and look small.", "Pm",
  "Inside the glass box, large in the middle: ONE simple silver three-finger claw hangs from above on a cable. SMALL BEAR hugs the claw tightly with BOTH arms and hangs from it. Her legs swing to the LEFT and her pink dress swings too. Her face is very brave and funny: eyes wide open, cheeks puffed, a proud determined smile. Little curved light lines show the swinging. Warm shop light shines through the glass behind her.",
  "푸언니가 두 팔로 집게를 안음 · 다리 2개 · 무섭지 않고 우스움", "The claw holds nothing: SMALL BEAR holds the claw. Exactly 1 claw. Her soles are plain yellow cloth without a button.")
s("09c", "푸언니를 볼에 대고 안은 엄마와 만세 하는 아빠", "ref1 now2 pu3-p09b pu3-p08", "waist", SHOP, "M0 D0 Pm",
  "MOM stands in the middle and hugs SMALL BEAR with both arms, cheek to cheek, eyes closed with happiness. SMALL BEAR looks at us over MOM's arm with shining, very happy eyes and a small secret smile: she has found her home. DAD stands behind them at the RIGHT, both arms up in a big cheer, laughing, looking at the bear. The glass box glows softly behind them.",
  "푸언니의 행복한 눈 · 아빠 두 팔 만세", "SMALL BEAR's feet are outside the picture.")
# 10쪽
s("10b", "비행기 의자에 의젓하게 앉은 푸언니와 바라보는 셋", "ref2 now1 now2 ref4", "full", PLANE, "P+ B L U",
  "SMALL BEAR sits all alone, very proud and upright, in the middle of ONE big cream airplane seat at the RIGHT, seen from the front and a little from the side, hands on her lap. She is so small that her feet do not reach the edge of the seat. In the aisle at the LEFT stand BIG SISTER, LITTLE SISTER and BLUE BEAR in a row and look at her in wonder. LITTLE SISTER points at the seat and laughs. SMALL BEAR looks straight ahead and does not see them.",
  "털옷에 초록 단추 있음 · 좌석에 숫자 없음", "Exactly 1 green button in the picture, on her coat. Her soles are not turned to us.")
s("10", "⭐ 푸언니에게 안전띠를 매 주는 아빠", "ref1 ref2 pu3-p10b", "waist", PLANE, "D0 P+ M0",
  "Three seats in one row, seen from the front: DAD sits at the LEFT, SMALL BEAR sits in the middle seat, MOM sits at the RIGHT beside the window. DAD leans to the bear and carefully closes a simple gray seat belt over her brown coat with both hands, smiling, his eyes on the belt. SMALL BEAR sits up straight and looks up at DAD, proud and excited. MOM leans in, one hand on her cheek, and laughs softly, looking at the bear.",
  "안전띠 1개는 초록 단추 아래 배 쪽에 · 단추가 가려지지 않음", "The belt lies low over her tummy, below the green button, so the button can be seen clearly.")
s("10c", "창밖 불빛을 보는 푸언니와 부러워하는 여동생", "ref2 now1 pu3-p10b", "waist", PLANE, "P+ L",
  "SMALL BEAR stands on the seat at the RIGHT, seen from BEHIND, both hands and her nose on the round airplane window. Outside, far below, many tiny golden and white city lights shine in the dark night like stars. LITTLE SISTER hangs on the armrest at the LEFT, chin on her hands, and looks at the bear with big envious eyes and pushed-out lips, very funny and cute.",
  "푸언니는 뒷모습(단추 안 보임) · 창밖 밤 불빛", "Because we see her back, no green button can be seen. The pink headband can be seen on the back of her head.")
# 11쪽
s("11b", "겨울 바다에서 차를 마시는 엄마 아빠와 푸언니", "ref1 ref2 pu3-p10", "full", BEACH, "M1 D1 P+",
  "MOM and DAD sit close together on ONE checked picnic mat on the sand at the LEFT, seen from the front and a little from the side, both hands around plain cream paper cups with a little steam, happy and cozy, looking at the sea at the RIGHT. ONE more plain cup stands on the mat at the RIGHT side. SMALL BEAR sits right beside that cup, hardly taller than two cups, facing the waves, seen from the side and a little from the front, calm and happy. Her coat and the green button can be seen clearly.",
  "컵 3개(무늬 · 글자 없음) · 푸언니 가슴에 초록 단추 있음", "Exactly 3 plain cups. SMALL BEAR's soles are not seen.")
s("11c", "털옷에서 떨어져 굴러가는 초록 단추", "ref2 pu2-ref4 pu3-p11b", "close", BEACH, "P-",
  "Low camera close to the sand. SMALL BEAR sits at the upper LEFT, seen from the side. A strong wind from the LEFT blows her brown coat and the ends of her leaf collar to the RIGHT. She looks surprised at her chest: the coat has no button now, only a short loose thread. In the front RIGHT ONE green button with four holes rolls over the sand on its edge and leaves a thin curved line behind it. It is large and clear in the picture.",
  "초록 단추는 그림 전체에 1개(모래 위) · 털옷에는 없음", "Exactly 1 green button in the whole picture, on the sand. NONE on the coat. No people.")
s("11", "⭐ 단추를 보는 여섯 살 언니와 깜짝 놀란 파랑이", "now1 now2 ref2 pu3-p11b pu2-ref4", "full", BEACH + " One round golden footprint shines in the sand.", "B U P-",
  "BIG SISTER stands in the middle front, holds ONE green button on her open palm and looks from the button toward the far bear, just understanding, touched and surprised. BLUE BEAR stands beside her at the LEFT, jumps a little with surprise, mouth open, and points at the button in her hand with one arm; the other hand holds the lantern. Far away at the RIGHT, small, SMALL BEAR sits on the sand beside one plain cup, seen from the side, and quietly watches the waves. She does not see them.",
  "초록 단추 1개(여섯 살 언니 손) · 멀리 푸언니 털옷에는 단추 없음", "Exactly 1 green button, in BIG SISTER's hand. MOM and DAD are outside the picture.")
# 12쪽
s("12b", "구름 위로 솟은 유리 탑과 발자국 계단", "ref4 ref5 now1 now2", "wide", TOWER, "B L U",
  "Looking up: ONE very tall, slim, rounded glass tower rises from the bottom RIGHT up through a ring of soft pink clouds, warm yellow light inside. From the bottom LEFT a gentle staircase of round golden footprints, floating like stepping stones, winds up around the tower into the sky. At the very bottom LEFT, tiny, BIG SISTER, LITTLE SISTER and BLUE BEAR stand side by side, seen from behind, heads tilted back, looking up. BLUE BEAR's lantern is a small blue dot of light.",
  "세 친구는 아주 작게 뒷모습 · 상상의 탑(실제 건물 아님)", "The tower is a fantasy tower: no antenna like a real famous tower, no signs, no flags.")
s("12c", "발자국 계단에서 떠는 여섯 살 언니와 손을 끌어 주는 여동생", "now1 ref4 pu3-p12b", "full", TOWER + " High on the footprint staircase. Soft thick clouds lie close under the steps like big pillows, so it feels safe.", "L B",
  "Wide, round golden footprint steps go up from the lower LEFT to the upper RIGHT. LITTLE SISTER stands two steps higher at the RIGHT, turned back to her sister, and pulls gently with both hands on BIG SISTER's one hand, a big cheerful smile, eyes on her sister. BIG SISTER stands lower at the LEFT, knees bent and shaking, her other arm out for balance, brows raised in the middle, a nervous little smile. She looks only at LITTLE SISTER, not down.",
  "여동생이 위, 여섯 살 언니가 아래 · 손을 꼭 잡음", "Every foot stands fully on a glowing step.")
s("12", "⭐ 높은 창가에서 강을 보는 푸언니", "ref2 now1 pu3-p12b", "full", TOWER + " Inside the top room: one huge curved window from the floor to the ceiling, a low round cushion seat along the window. Outside, far below, a wide river with a bridge and many small yellow lights and their long reflections in the water.", "P- B",
  "SMALL BEAR sits on the cushion seat at the LEFT, large, seen from the side, hands on her knees, and looks out at the river lights with a gentle, dreamy, hopeful smile. The yellow lights shine in her eyes. BIG SISTER stands behind her at the RIGHT, a few steps away, her head tilted to one side, one finger on her chin, and looks at the bear, curious.",
  "푸언니 옆모습 · 털옷에 단추 없음 · 고개를 갸웃한 여섯 살 언니", "SMALL BEAR's soles are not seen.")
# 13쪽
s("13", "⭐ 방울 모자를 씌워 주는 엄마와 엉덩이춤 추는 여동생", "ref1 ref2 now1", "full", SNOW, "M0 D0 Ph L",
  "SMALL BEAR stands on a low wooden table in the middle, in front of the window. MOM kneels at the LEFT and puts the big white pom-pom hat on the bear's head with both hands, smiling tenderly. DAD kneels at the RIGHT and holds the string of little red, blue and green lights around the bear in a big loop with both hands, laughing. The colored lights shine on the bear's happy face; she looks up at the hat. In the front LEFT, nearer to us, LITTLE SISTER dances with her bottom pushed out to one side, arms bent, seen from behind and a little from the side, laughing back over her shoulder at us.",
  "방울 모자 1 · 전구는 빨강 · 파랑 · 초록 · 어른들은 여동생을 못 봄", "The lights do not touch the bear's face. MOM and DAD look only at the bear.")
s("13c", "창 안의 세 식구를 바라보는 여섯 살 언니", "pu3-p13 now1 ref1 ref2", "waist", "Inside a memory: a SNOWY WINTER NIGHT outside a house. Deep-blue night, big soft snowflakes. One big window full of warm golden light.", "B M0 D0 Ph",
  "BIG SISTER stands in the front RIGHT, large, seen from the side and a little from behind, both hands on her chest, and looks at the window at the LEFT. Her face can be seen well: quiet, wondering and a little left out, NO tears, brows softly raised. Behind the glass, small and golden: MOM and DAD stand close together with SMALL BEAR between them on the table, all three smiling at each other among little colored lights. BIG SISTER is not cold, and no snow lies on her.",
  "눈물 없음 · 궁금하고 허전한 얼굴 · 세 식구는 창 안에 작게", "The three in the window look at each other, not at her.")
# 14쪽
s("14b", "뚝 끊긴 발자국과 돌아보는 파랑이", "ref5 now1 now2 ref4", "full", ROAD + " " + WARM, "U B L",
  "The glowing green road with ONE line of golden footprints comes from the lower LEFT and stops suddenly in the middle; after that there is only soft warm darkness at the RIGHT. BLUE BEAR stands beside the last footprint, holds the lantern toward the darkness and turns its head back to the sisters, explaining, calm and kind. BIG SISTER and LITTLE SISTER stand hand in hand at the LEFT, seen from the side and a little from behind, and look at BLUE BEAR.",
  "따뜻한 갈색 어둠(검고 차갑지 않게) · 발자국이 가운데서 끊김", "")
s("14c", "손뼉 치는 여동생과 어둠을 바라보는 여섯 살 언니", "now1 pu3-p14b", "waist", WARM + " Soft green road light from below.", "L B",
  "LITTLE SISTER, at the LEFT, claps her hands together once in front of her chest, mouth open in a big proud 'aha!' smile, brows up, and looks at us. BIG SISTER, at the RIGHT, seen from the side, looks into the warm darkness at the RIGHT, thoughtful and hopeful, one hand on her heart.",
  "여동생은 알았다는 얼굴 · 여섯 살 언니는 오른쪽 어둠을 봄", "")
s("14", "⭐ 따뜻한 어둠에 손을 넣은 여섯 살 언니", "now1 pu3-p14b pu3-p14c", "waist", WARM, "B",
  "BIG SISTER stands at the LEFT, seen from the side, and gently puts one hand into the soft darkness at the RIGHT, as if she puts it under a warm blanket. Where her fingertips touch it, a soft ORANGE-RED glow spreads out in round rings like warm light through a curtain, like a slow heartbeat. The glow lights her face. Her eyes are half closed, her smile is peaceful and surprised: it is warm. She is not afraid at all.",
  "주황빛 동그란 물결 · 편안한 얼굴 · 무섭지 않음", "Her hand can still be seen in the glow, with five fingers. No heart symbol, no faces in the dark.")
# 15쪽
s("15b", "눈을 감고 귀 기울이는 여섯 살 언니", "now1 pu3-p14", "waist", WARM, "B",
  "BIG SISTER stands in the middle, seen from the front, eyes closed, one hand behind her ear, her head tilted a little, quiet and listening, a small wondering smile. From far away at the upper LEFT tiny golden sparks of sound float toward her in one soft curved line.",
  "눈 감음 · 금빛 알갱이 · 음표 그림 없음", "The sounds are only tiny round golden sparks, no music notes.")
s("15", "⭐ 노래가 발자국을 하나씩 켜는 장면", "now1 pu3-p15b ref4 ref5", "full", "Memory Road in the warm darkness, deep plum and reddish brown, just before it becomes light. " + "Not black, not scary.", "B",
  "BIG SISTER stands at the LEFT, seen from the side and a little from the front, eyes wide open and shining, singing with an open round mouth, one hand on her heart, the other hand stretched out softly in front of her. From her mouth ONE thin golden thread of light flows through the air like a silk ribbon, winds down to the road and touches the round footprints. One after another the footprints wake up: the near ones shine bright yellow, the next ones glimmer, the far ones are still dark. Joyful and tender.",
  "금빛 실 1줄이 발자국까지 이어짐 · 발자국 한 줄", "Exactly 1 golden thread. No music notes, no letters.")
s("15d", "환해진 길을 걷는 세 친구의 뒷모습", "pu3-p15 now1 now2 ref5", "wide", YEL, "B L U",
  "BIG SISTER in the middle, LITTLE SISTER at the RIGHT and BLUE BEAR at the LEFT walk away from us along the road, seen from BEHIND, all three hand in hand; BLUE BEAR holds the lantern in the outer hand. The line of golden footprints runs ahead of them toward one small warm window-like light far away. Long soft shadows fall toward us.",
  "세 친구 뒷모습 · 손잡음 · 노란빛 가득", "No faces are seen.")
# 16쪽
s("16b", "꽃무늬 이불 침대에 기대앉은 엄마", "ref1 pu3-p15d", "full", BED, "M2",
  "MOM sits comfortably on the bed in the middle, leaning on two big cream pillows, legs under the gray flower blanket. Both hands rest on her big round belly, round like a full moon under the soft dress. She looks down at her belly with a very loving, sleepy smile. A soft golden light seems to come from the belly. A few round golden footprints lead from the lower LEFT to the bed.",
  "엄마 혼자 · 배는 옷으로 덮임 · 회색 꽃무늬 이불", "MOM is alone on the bed. No bear yet.")
s("16", "⭐ 엄마 배에 귀를 대고 노래하는 푸언니", "pu3-p16b ref2 ref1 now1", "full", BED, "M2 P- B",
  "MOM sits on the bed in the middle RIGHT, leaning on the pillows, hands beside her belly, and smiles down. SMALL BEAR sits on the gray flower blanket right beside the belly, lays one ear and both small hands on it and sings softly to it, eyes closed, mouth a little open. Tiny golden sparks rise from her song. In the back LEFT, in the half-open door, BIG SISTER stands in clear color, both hands over her mouth, eyes wide, deeply moved. She looks at the bear.",
  "문가의 여섯 살 언니만 또렷한 색 · 털옷에 단추 없음 · 엄마 배는 옷으로 덮임", "This is one of the most important pictures: the bear is tender, small and full of love. No music notes.")
s("16c", "배 속 아기 발에 콩 하고 밀린 푸언니 볼", "pu3-p16 ref2", "close", BED, "P- M2",
  "Very close: MOM's round belly under the soft DUSTY-ROSE dress fills the RIGHT half. On it there is ONE tiny round bump, pushed out from inside. It pushes SMALL BEAR's cheek, so her cheek is squeezed up in a funny, cute way. SMALL BEAR is at the LEFT, one eye squeezed shut, the other eye wide open and surprised, a delighted laughing mouth. Two tiny curved lines beside the bump show the kick. One of MOM's hands rests on top of the belly. MOM's face is outside the picture.",
  "작은 볼록 1개 · 배는 옷으로 덮임 · 엄마 얼굴은 안 나옴", "The bump is just a small soft round bump in the cloth. No foot shape, no baby can be seen.")
s("16d", "엄마 배를 토닥이며 활짝 웃는 푸언니", "pu3-p16 pu3-p16c ref2", "waist", BED, "P- M2",
  "SMALL BEAR stands on the bed at the LEFT, seen from the side and a little from the front, both small hands flat on MOM's round belly at the RIGHT, patting it gently. She smiles as widely as she can, her eyes shine, and she talks to the belly like a proud big sister. MOM's belly in the soft DUSTY-ROSE dress and her two resting arms are seen; MOM's head is outside the picture.",
  "푸언니가 활짝 웃음 · 엄마 얼굴은 안 나옴", "MOM is seen only from the chest down, with exactly 2 arms.")
# 17쪽
s("17b", "배를 쓰다듬으며 이야기하는 엄마와 두 자매", "pu3-p16b ref1 now1", "full", BED, "M2 B L",
  "MOM sits on the edge of the bed at the RIGHT, strokes her round belly with both hands and talks to it with a loving smile, looking down at the belly. The two sisters kneel on the floor at the LEFT, close together in clear color: BIG SISTER leans forward, one hand on her chest, listening with all her heart, eyes on the belly. LITTLE SISTER leans on her and looks at MOM with a curious open mouth. MOM does not see them.",
  "엄마는 아이들을 못 봄 · 자매만 또렷한 색 · 푸언니 없음", "NO bear in this picture.")
s("17c", "두 손을 가슴에 댄 여섯 살 언니", "now1 pu3-p16 pu3-p17b", "waist", BED + " The background is soft golden light, out of focus.", "B",
  "BIG SISTER alone in the middle, seen from the front, large. Both hands lie flat on her heart. Her eyes are big and shining, her brows are raised, and her surprised open mouth is just turning into the happiest smile. Golden light falls on her face. She looks straight ahead, a little above us.",
  "놀라움이 기쁨으로 바뀌는 얼굴 · 눈물은 흐르지 않음", "Her eyes may shine, but no tears run down.")
A17 = "Inside a memory: the same bedroom as in the attached page 16 picture, some weeks later, late at NIGHT. Soft blue moonlight and one tiny warm lamp. A baby bed with clear see-through walls on a low white stand is beside the big bed."
s("17d", "투명한 아기 침대에서 자는 갓난아기", "ref3 pu3-p16b", "close", A17, "K0",
  "Seen from a little above: the clear baby bed fills the picture. On a flat, firm white mattress lies NEWBORN on the back, wrapped in the white swaddling cloth, sound asleep, tiny peaceful mouth, soft rosy cheeks. A small golden light rests on the baby. Everything is quiet and safe.",
  "아기 침대 안에는 아기와 속싸개만", "In the baby bed there is ONLY the baby and the cloth: no pillow, no blanket, no toys, no bear.")
s("17", "⭐ 꿈 구름을 쫓아 주는 푸언니", "ref3 ref2 ref1 pu3-p17d pu3-p16b", "full", A17, "P- K0 M3 D3",
  "SMALL BEAR stands on a low wooden footstool on the floor, OUTSIDE the baby bed, at its LEFT side, in the middle of the picture. She swings one arm wide like a little guard and chases away ONE small, round, gray dream cloud with a silly dizzy face, which flies off to the upper LEFT. Her other hand rests on the outside of the clear bed wall. She looks brave and funny. NEWBORN sleeps in the clear bed at the RIGHT. In the big bed behind, MOM and DAD sleep deeply side by side under the gray flower blanket, tired and happy, eyes closed.",
  "푸언니는 아기 침대 밖에 서 있음 · 꿈 구름은 작고 우스움 1개 · 침대 안에는 아기만", "The dream cloud is only as big as the bear's head and not scary. Nothing else is in the baby bed.")
# 18쪽
s("18b", "첫걸음을 떼는 아기와 팔 벌린 푸언니", "ref3 ref2 now1 pu2-ref4", "full", ROAD + " On the road a big round circle of golden memory light opens like a stage: inside it a sunny living-room floor with a soft cream mat, DAY.", "K1 P- L B",
  "Inside the golden circle in the middle: ONE-YEAR-OLD takes her very first steps toward the RIGHT, wobbly, one foot forward, arms out, laughing. In one hand she holds ONE pink mitten. SMALL BEAR stands two steps in front of her at the RIGHT, both arms wide open to catch her, cheering. In the front LEFT, outside the circle, in clear color: LITTLE SISTER pulls on the side of BIG SISTER's pajama top with both hands and looks up at her, asking, lips pushed out. BIG SISTER watches the baby and smiles with shining eyes.",
  "분홍 장갑 1짝(아기 손) · 추억 속은 금빛 · 두 자매는 또렷하게", "Exactly 1 pink mitten. SMALL BEAR's soles are not seen.")
s("18d", "엄마 배를 함께 안은 두 살 아이와 푸언니", "ref3 ref1 ref2 pu3-p16b", "full", "Inside a memory: a sunny living room in the AFTERNOON, a big cream sofa, soft curtains. No shoes in the room.", "M2 K2 P-",
  "MOM sits on the sofa in the middle, her belly big and round again under the soft dress, one arm around the little girl, and smiles down at both. TWO-YEAR-OLD stands on the sofa at the LEFT side of the belly, hugs it with both arms and speaks to it, mouth close to the belly, very happy. SMALL BEAR stands on the sofa at the RIGHT side, hugs the belly with both arms too and lays her cheek on it, smiling.",
  "아이 왼쪽 · 푸언니 오른쪽 · 배는 옷으로 덮임", "SMALL BEAR is much smaller than TWO-YEAR-OLD: her head reaches only the little girl's belly.")
s("18e", "신나게 엉덩이춤을 추는 여동생", "now1 ref5", "full", ROAD + " NIGHT, golden sparks in the air.", "L",
  "LITTLE SISTER dances alone in the middle of the glowing road, seen from behind and a little from the side, her bottom pushed out to one side, both arms up, one foot lifted. She looks back at us over her shoulder and laughs with all her heart. Small curved lines show the wiggle. Golden footprints glow around her feet.",
  "여동생 혼자 · 어깨 너머로 웃음", "Very funny and lively.")
s("18f", "어린이집 첫날, 푸언니를 꼭 안은 서너 살 아이", "pu-p15c ref3 ref-k-outside now2", "full", "Inside a memory. " + PRE_S, "K4 Pmd",
  "LITTLE GIRL stands alone on the path in front of the glass door, in the middle, seen from the front. She hugs SMALL BEAR tightly with both arms, her cheek on the bear's head. She is a little shy and nervous, but the bear gives her courage: a tiny brave smile, brows softly raised, eyes looking at us. SMALL BEAR faces forward with her usual smile and wears the PINK DRESS, not the coat. The edges of the picture fade into soft white light, like the memory picture in the first attached page.",
  "1편 15쪽 추억과 같은 머리와 옷 · 푸언니는 딸기빛 원피스(털옷 아님) · 울지 않음", "SMALL BEAR has NO coat and NO yellow button here.")
s("18", "⭐ 추억들에 둘러싸여 눈물 글썽이며 웃는 여섯 살 언니", "now1 pu3-p18b pu3-p18d pu3-p18f ref5", "waist", ROAD + " NIGHT.", "B",
  "BIG SISTER stands in the middle front, large, in clear color, both hands folded on her heart. Tears of joy shine in her eyes and she smiles, touched and thankful. She looks up at the memories. Around her float exactly THREE big round golden memory lights with small faded pictures inside: at the upper LEFT the ONE-YEAR-OLD walking to SMALL BEAR in her brown coat; at the upper middle RIGHT the TWO-YEAR-OLD and SMALL BEAR in her brown coat, side by side; at the lower RIGHT the LITTLE GIRL in the pink pinafore hugging SMALL BEAR in her pink dress. Copy these small pictures from the attached pages.",
  "크게 보이는 사람은 여섯 살 언니 1명 · 둥근 빛 정확히 3개(빛마다 작은 아이 1명과 곰 1) · 기쁜 눈물", "The three small memory pictures are soft and simple. No other faces anywhere.",
  "exactly 1 real person (BIG SISTER), large in the front, and exactly 3 round memory lights. In each memory light exactly 1 small girl and 1 small bear. Nobody else")
# 19쪽
A19 = PARK + " " + FLOWER + " " + RAIN
s("19", "⭐ 우산꽃 아래에서 옆자리를 닦는 푸언니", "ref6 ref2 pu2-p10 pu3-p04e", "full", A19 + " One last round golden footprint shines on the ground in front of the bench.", "N-",
  "SMALL BEAR sits on the wooden bench in the middle RIGHT, under the big umbrella flower, warm and dry in her brown coat. She hums a song, eyes half closed, mouth a small happy round shape, and wipes the EMPTY seat beside her at the LEFT with one small hand, as if someone very dear will sit there soon. Her face is calm, kind and full of happy waiting. Rain falls only outside the flower.",
  "푸언니는 마르고 편안한 얼굴 · 옆자리가 비어 있음 · 우산꽃 1개 · 털옷에 단추 없음", "SMALL BEAR is not wet, not cold, not sad and not crying. No music notes.")
s("19c", "미끄럼틀 뒤에서 바라보는 두 자매", "ref6 now1 pu3-p19", "full", PARK + " " + RAIN, "B L",
  "The two sisters stand behind the lower end of the yellow slide at the LEFT and look to the RIGHT, toward the bench outside the picture; warm light from there falls on their faces. BIG SISTER stands in front, half hidden by the slide, both hands on its edge, wanting to go but shy, brows raised in the middle, lips pressed. LITTLE SISTER stands behind her and gently pushes her back with both hands, nodding, with a sweet encouraging smile, looking up at her.",
  "여동생이 언니 등을 살짝 밂 · 푸언니는 그림 밖", "NO bear in this picture. The girls are almost dry. Every hand can be matched to one girl.")
s("19d", "여섯 살 언니 등을 토닥이는 파랑이", "now1 now2 pu3-p19c pu3-p07c", "full", PARK + " " + RAIN + " The blue lantern stands on the ground and shines.", "B U",
  "BIG SISTER squats beside the yellow slide at the LEFT, arms around her knees, looking down to the side, worried. BLUE BEAR stands beside her at the RIGHT, pats her back with one small hand, holds the other hand on its own heart and looks up at her face with a warm, sure smile, as if to say: I know, it will be all right. BIG SISTER turns her eyes to BLUE BEAR and begins to smile a little.",
  "파랑이가 등을 토닥임 · 등불은 바닥에 · 단추 없음", "In this picture BLUE BEAR does not hold the lantern: the lantern stands on the ground.")
# 20쪽
s("20b", "물웅덩이를 밟으며 달리는 여섯 살 언니", "now1 ref6 pu3-p19c", "full", PARK + " " + RAIN, "B",
  "BIG SISTER runs with all her strength from the LEFT to the RIGHT through a shallow round puddle, side view and a little from the front, one leg in front, one leg behind, pigtails flying, arms swinging. Big round drops of water jump up around her feet and shine gold in the lamp light like jewels. Her face is open, hopeful and determined, eyes to the RIGHT. Strong movement, bright and beautiful.",
  "달리는 다리 2개 · 금빛 물방울 · 슬프지 않고 힘찬 얼굴", "She wears her pajamas and white socks. She is not soaked.")
s("20c", "온 힘을 다해 부르는 여섯 살 언니", "now1 pu3-p20b", "waist", PARK + " " + RAIN, "B",
  "BIG SISTER stands in the middle, seen from the front and a little from the side, both hands around her mouth like a trumpet, calling as loudly as she can to the RIGHT. Eyes wide and shining, brows up, cheeks red, full of joy and longing. Warm golden light comes from the RIGHT. Fine rain sparkles behind her.",
  "두 손을 입가에 · 울부짖지 않고 반갑게", "She does not cry and does not look angry.")
s("20d", "벤치에서 뛰어내리는 푸언니", "pu3-p19 ref2 ref6", "full", A19, "N-",
  "SMALL BEAR has just jumped off the bench and is in the air in front of it, under the edge of the umbrella flower, facing the LEFT, seen from the front and a little from the side. Both arms are stretched out wide to the LEFT, her coat flies up a little, both feet are off the ground. Her eyes are big and round, her mouth is open in the happiest surprise. The seat behind her is empty now.",
  "두 발이 떠 있음 · 두 팔 활짝 · 놀랍고 기쁜 얼굴", "If the sole of her own RIGHT foot is seen, it has the flat yellow button. The coat still has no green button.")
s("20", "⭐ 우산꽃 아래에서 와락 껴안은 둘(이 책에서 가장 중요한 그림)", "now1 ref2 pu3-p19 ref6 pu2-p23", "full", A19, "B N-",
  "The most important picture of the whole book. BIG SISTER kneels on the dry ground under the umbrella flower, in front of the bench, in the middle of the picture, and hugs SMALL BEAR with both arms as tightly as she can. SMALL BEAR stands on her toes between BIG SISTER's knees and hugs her around the neck with both small arms. They are cheek to cheek, both eyes closed, both faces full of joy and relief. Their faces are seen clearly from the side, BIG SISTER at the LEFT, SMALL BEAR at the RIGHT. Warm golden light glows around them; the fine rain outside the flower shines like silver and gold threads. Large, simple, tender. Nothing takes attention away from the hug.",
  "두 얼굴이 모두 잘 보임 · 팔은 여섯 살 언니 2 · 푸언니 2 · 비는 우산꽃 밖에만", "Check the arms: BIG SISTER has exactly 2 arms, SMALL BEAR has exactly 2 arms. No tears on SMALL BEAR.")
# 21쪽
s("21b", "여섯 살 언니 눈물을 닦아 주는 푸언니", "pu3-p20 now1 ref2", "waist", A19 + " The rain is almost over.", "B N-",
  "BIG SISTER sits on the bench at the LEFT, turned to the bear, one small tear on her cheek, sorry and loving, looking into the bear's eyes. SMALL BEAR stands on the bench seat at the RIGHT and gently wipes the tear from her cheek with one small hand; the other hand rests on BIG SISTER's shoulder. SMALL BEAR smiles softly, calm and kind, like a real big sister.",
  "눈물은 여섯 살 언니만 작게 한 방울 · 푸언니는 다정하게 웃음", "SMALL BEAR never cries.")
s("21c", "벤치에 나란히 앉아 웃는 둘", "pu3-p19 now1 ref2 ref6", "full", PARK + " " + FLOWER + " Blue EVENING, the rain has just stopped, the sky opens, the street lamp shines warm.", "B N-",
  "BIG SISTER and SMALL BEAR sit side by side on the bench under the umbrella flower, seen from the front. BIG SISTER sits at the LEFT, leans down to the bear and laughs in surprise. SMALL BEAR sits at the RIGHT, one hand proudly on her own chest, chin up, telling a funny story with a big smile. They look at each other. BIG SISTER's feet touch the ground, the bear's short legs stick out over the edge of the seat.",
  "서로 마주 봄 · 푸언니 오른발 발바닥에 노란 단추 · 털옷에 초록 단추 없음", "SMALL BEAR's soles face us: a flat yellow button on her own RIGHT foot (at the LEFT side of the picture), the other foot is plain.")
s("21", "⭐ 둘을 한꺼번에 끌어안은 여동생", "pu3-p21c now1 ref2", "waist", PARK + " " + FLOWER + " Blue EVENING after the rain, first stars, warm lamp light.", "L B N-",
  "All three in one big hug, large in the picture, cheek to cheek. LITTLE SISTER has jumped in from the RIGHT and hugs both of the others with her arms wide. BIG SISTER is at the LEFT, SMALL BEAR is in the middle between the two girls' faces. All three laugh with their eyes squeezed shut. Warm, funny and full of love.",
  "세 얼굴이 모두 보임 · 푸언니가 가운데 · 팔 수 확인", "Check the arms: each girl has at most 2 arms, SMALL BEAR has exactly 2 short arms. No extra hands.")
s("21d", "별이 뜨는 하늘을 보는 셋의 뒷모습", "pu3-p21c now1 ref2 ref6", "wide", PARK + " " + FLOWER + " NIGHT begins. The clouds open and many bright stars come out in the deep-blue sky. Small puddles mirror the stars.", "B L N-",
  "The three sit side by side on the bench, seen from BEHIND, small in the lower middle: BIG SISTER at the LEFT, SMALL BEAR in the middle, LITTLE SISTER at the RIGHT. All look up at the sky. BIG SISTER points at one star. The umbrella flower bends over them. The starry sky fills more than half of the picture. Peaceful.",
  "세 친구 뒷모습 · 별밤 · 비 그침", "Because we see their backs, no faces are seen. The coat is seen from behind.")
# 22쪽
A22 = PARK + " " + FLOWER + " Clear starry NIGHT, soft green magic light from the ground."
s("22b", "털옷에 초록 단추를 달아 주는 여섯 살 언니의 손", "ref2 pu2-ref4 pu3-p21c", "close", A22 + " The background is dark and soft, out of focus.", "N+ B",
  "Very close: SMALL BEAR's chest in the fluffy chestnut-brown coat fills the picture, and her smiling mouth and chin can be seen at the top. BIG SISTER's two small hands in light-pink pajama sleeves press ONE big round green button gently onto its place in the middle of the chest. The button begins to shine green. SMALL BEAR's two small hands hang quietly at the sides. BIG SISTER's face is outside the picture.",
  "초록 단추 1개 · 여섯 살 언니 손 2개만 · 바늘과 가위 없음", "Exactly 1 green button. No needle, no scissors. Only BIG SISTER's 2 hands are seen of her, with five fingers each.")
s("22c", "새끼손가락을 내민 여섯 살 언니와 손을 맞댄 푸언니", "pu3-p22b now1 ref2 pu3-p21c", "waist", A22, "B N+",
  "BIG SISTER sits on the bench at the LEFT and holds out her little finger to SMALL BEAR, serious and loving. SMALL BEAR stands on the bench at the RIGHT and touches the little finger with her round cloth hand, nodding, with a gentle proud smile. They look into each other's eyes. The green button on the bear's chest is easy to see and shines.",
  "새끼손가락 1개 · 푸언니 손은 손가락 없는 둥근 천 손", "SMALL BEAR's hand is a simple round cloth paw without fingers.")
s("22", "⭐ 푸언니를 안고 눈을 감은 여섯 살 언니", "pu3-p22c now1 ref2 pu3-p20", "waist", A22, "B N+",
  "BIG SISTER holds SMALL BEAR in her arms, large in the middle. The bear faces us a little, so the green button on her coat can be seen; it glows softly and lights both chins with gentle green. BIG SISTER's eyes are closed, her cheek rests on the bear's head, and she smiles in deep peace. SMALL BEAR hugs her with one arm, pats her back with the other and looks tenderly up at her.",
  "초록 단추가 보임 · 여섯 살 언니 눈 감음 · 편안함", "Exactly 1 green button, on the coat.")
s("22e", "손 번쩍 든 여동생과 등불을 흔드는 파랑이", "ref5 ref6 now1 now2 ref2", "full", A22 + " From the playground a glowing green road winds away to the RIGHT into the starry night.", "L B N+ U",
  "LITTLE SISTER stands in the front LEFT, one arm straight up in the air, very proud, mouth open, looking at us. Beside her, in the middle, BIG SISTER holds SMALL BEAR on one arm; both wave their free hand and smile toward the RIGHT. At the RIGHT, on the green road, a little smaller because farther away, BLUE BEAR stands, swings the blue lantern high in a goodbye and smiles back at them.",
  "파랑이에게 단추 없음 · 푸언니 털옷에 초록 단추", "Exactly 1 green button, on SMALL BEAR's coat. Exactly 1 lantern.")
# 23쪽
A23 = ROOM + " Clear bright SPRING MORNING after the rain, fresh sunlight, light-green leaves outside the window."
s("23", "⭐ 눈 뜨자마자 푸언니를 발견한 여섯 살 언니", "pu2-p24 now1 ref2 pu3-p05b", "waist", A23, "B D+ L",
  "The bed seen from a little above, everybody under or on the star blanket. BIG SISTER lies in the middle on her side, just awake, one hand on SMALL BEAR's arm, and smiles the brightest smile at her, eyes wide with joy. SMALL BEAR lies on the pillow at the RIGHT, facing us, a doll again with her usual smile; the green button on her brown coat catches the sun and shines. LITTLE SISTER still sleeps at the LEFT, mouth open, one arm over her head.",
  "여동생은 자고 있음 · 푸언니는 다시 인형 · 초록 단추 반짝", "SMALL BEAR's paws and feet are under the blanket.")
s("23b", "놀란 엄마와 꼭 안은 여섯 살 언니", "ref1 now1 pu3-p23 ref2", "full", A23, "M B D+",
  "MOM stands in the middle, both hands on her cheeks, eyes and mouth round with happy surprise, and looks at the bed at the RIGHT. BIG SISTER stands in front of her at the LEFT, hugs MOM tightly around the waist with both arms and looks up at her, smiling, with a question in her eyes. On the bed at the RIGHT, small, SMALL BEAR sits against the pillow in her old brown coat.",
  "엄마는 푸언니를 보고 놀람 · 여섯 살 언니는 엄마를 올려다봄", "BIG SISTER's head reaches MOM's lower chest.")
s("23d", "침대에 모여 사진첩을 보는 엄마와 두 자매", "ref1 now1 pu3-p23b pu3-p10 pu3-p11b", "waist", A23, "M B L",
  "The three sit close together on the bed, seen from the front and a little from above, ONE big old open photo book with a worn brown cloth cover on MOM's lap in the middle. BIG SISTER sits at the LEFT and leans on MOM's arm, smiling. LITTLE SISTER sits at the RIGHT, points at the book with one finger, mouth open in excitement. MOM smiles at the book, a little touched. On the two open pages there are exactly FOUR small pictures drawn in our storybook style: an airplane in the night sky, a winter sea, a tall glass tower, and a swaddled newborn baby.",
  "사람 3명 · 곰 없음 · 사진첩 1권 · 작은 그림 정확히 4장 · 글자와 날짜 없음", "The small pictures are simple drawings, not real photos. No writing in the book. No bear in this picture.",
  "exactly 3 real people (MOM, BIG SISTER, LITTLE SISTER). No bears. The baby is only a small picture in the book. Nobody else")
# 24쪽
A24 = PARK + " Clear, bright SPRING AFTERNOON, blue sky, fresh light-green leaves, warm sun."
s("24b", "푸언니를 업고 친구들에게 자랑하는 여섯 살 언니", "now1 pu3-p04 ref2 ref6 pu3-p02b", "full", A24, "Bo D+ F1 F2",
  "BIG SISTER stands in the middle, seen from the front and a little from the side, and carries SMALL BEAR piggyback: she leans forward a little, both hands behind her under the bear. The bear looks over her shoulder at us with her usual smile, her two soft arms hang over BIG SISTER's shoulders, and the green button can just be seen beside BIG SISTER's shoulder. BIG SISTER smiles proudly at her friends. FRIEND A stands at the LEFT with the back to us. FRIEND B stands at the RIGHT, seen from the side, and looks at the bear with interest.",
  "끈 없이 두 손으로 업음 · 친구 2명은 뒷모습 · 옆모습", "No string, no belt, no baby carrier: only her two hands hold the bear.")
s("24", "⭐ 함께 미끄럼틀을 내려오는 여섯 살 언니와 푸언니(4쪽 c와 같은 구도)", "pu3-p04c ref6 now1 ref2 pu3-p24b", "full", A24, "Bo D+",
  "Repeat the first attached picture (page 4, the slide): the SAME camera, the SAME yellow slide in the SAME place, BIG SISTER at the SAME place in the middle of the chute, sliding down toward us from the upper LEFT to the lower RIGHT. The only differences: this time she is not alone and her arms are not up. SMALL BEAR sits on her lap, facing us, and BIG SISTER holds her tightly with BOTH arms around the tummy, below the green button. BIG SISTER laughs even more happily than before, pigtails flying. SMALL BEAR smiles her usual smile. Nobody stands at the end of the slide.",
  "4쪽 c와 나란히 놓고 견주기: 미끄럼틀 위치 · 방향이 같음 · 푸언니는 무릎 위 · 두 팔로 꼭 안음", "The bench is outside the picture, as in the first attached picture. No string or belt. The green button can be seen.")
s("24c", "노을 지는 벤치 앞에서 푸언니를 안은 여섯 살 언니", "pu3-p04 now1 ref2 ref6", "full", PARK + " SPRING, golden SUNSET, warm orange and pink sky, long soft shadows.", "Bo D+",
  "BIG SISTER stands in front of the same bench at the RIGHT, seen from the side and a little from the front, and hugs SMALL BEAR tightly with both arms, her cheek on the bear's head, eyes closed, a calm loving smile. The bench behind her is EMPTY. The slide glows in the sunset at the LEFT.",
  "벤치는 비어 있음 · 푸언니부터 꼭 안음", "")
s("24d", "떨어진 분홍 단추를 가리키는 여동생", "ref4 ref2 now1 pu3-p24c pu3-p03b", "full", PARK + " SPRING, golden SUNSET, warm orange light.", "Lo D+",
  "SMALL BEAR sits on the front edge of the bench at the RIGHT, facing us, with her usual smile; her small coat pocket is turned a little inside out. On the ground right below her lies ONE soft-PINK button with four holes, with a small secret sparkle. LITTLE SISTER squats in front of the bench at the LEFT, points at the pink button with one finger and looks up to the LEFT at someone outside the picture, eyes shining, mouth wide open with excitement.",
  "분홍 단추 1개(바닥) · 초록 단추 1개(털옷) · 여동생은 만지지 않고 가리킴", "Exactly 1 pink button and exactly 1 green button. LITTLE SISTER does not put anything near her mouth.")
s("24e", "한쪽 눈을 찡긋한 푸언니", "now2 ref2 pu3-p24d", "close", PARK + " SPRING, golden SUNSET. The background is soft and out of focus.", "D+",
  "Very close portrait of SMALL BEAR, face and chest, seen from the front. She WINKS: her own LEFT eye (at the RIGHT side of the picture) is closed in a happy curve, her other eye is open and shines. A playful, secret smile. The pink headband, the green leaf collar, the brown coat and the shining green button can be seen clearly. Warm sunset light on her cheek.",
  "한쪽 눈만 감음 · 초록 단추 1개", "Only for this one secret moment she is alive.")

# ── 검사와 글 만들기 ──
EXTRA_LINE = {
    "size_BL": "LITTLE SISTER is one full head shorter than BIG SISTER.",
    "size_PL": "SMALL BEAR is very small: standing, she is only half as tall as LITTLE SISTER.",
    "size_PB": "SMALL BEAR is very small: standing, she does not reach BIG SISTER's waist.",
    "size_PU": "BLUE BEAR and SMALL BEAR have the same small height.",
    "size_UB": "BLUE BEAR is very small: standing, it does not reach BIG SISTER's waist.",
    "size_AB": "The parents are tall adults: BIG SISTER's head reaches only an adult's lower chest.",
    "size_PA": "SMALL BEAR is as tall as an adult's knee.",
}
def names(w): return [WHO[k][0] for k in w]
def size(w):
    n = set(names(w)); o = []
    if {"BIG SISTER", "LITTLE SISTER"} <= n: o.append("size_BL")
    if "SMALL BEAR" in n: o += ["size_PL"] if "LITTLE SISTER" in n else ["size_PB"] if "BIG SISTER" in n else []
    if "SMALL BEAR" in n and n & {MA, DA} and not o: o.append("size_PA")
    if "BLUE BEAR" in n: o.append("size_PU" if "SMALL BEAR" in n else "size_UB")
    if n & {MA, DA} and n & {"BIG SISTER"}: o.append("size_AB")
    t = " ".join(EXTRA_LINE[k] for k in o)
    return "SIZE: " + t + (" The coat does not make SMALL BEAR bigger." if any(fam(k) for k in w) else "") if t else ""
def num(w): return sum(WHO[k][1] == "p" for k in w), sum(WHO[k][1] == "b" for k in w)
def count(k, v):
    if v["n"]: return "COUNT: " + v["n"] + "."
    p, b = num(v["w"]); N = names(v["w"]); P = [x for x, q in zip(N, v["w"]) if WHO[q][1] == "p"]; Q = [x for x, q in zip(N, v["w"]) if WHO[q][1] == "b"]
    return "COUNT: " + (f"exactly {p} {'person' if p == 1 else 'people'} ({', '.join(P)})" if p else "no people") + " and " + (f"exactly {b} bear{'s' if b > 1 else ''} ({', '.join(Q)})" if b else "no bears") + ". Nobody else, also not in the background."
def memo(w):
    a = [WHO[k][0] for k in w if k in MEM]; c = [WHO[k][0] for k in w if k in NOW_IN]
    if not a: return ""
    t = f"MEMORY COLORS: {', '.join(a)} and the place are drawn in {MEMO}."
    if c: t += f" {', '.join(c)} {'is' if len(c) == 1 else 'are'} in full, clear color with a thin soft GREEN light along the edges. The memory people never look at them."
    return t
NEVER = "NEVER: extra arms, hands, legs, feet or ears; loose or floating body parts; angry eyebrows on kind faces; changed hairstyles or clothes colors; any famous bear or cartoon character; red shirt or honey pot; text, letters, numbers, logos, brand marks, speech bubbles, borders or frames. The top right corner shows only the simple background of this place (sky or trees outside; a plain wall or curtain inside, never branches or leaves), no pasted patch."
def prompt(k):
    v = S[k]; mem = [x for x in v["w"] if x in MEM]
    who = "\n".join(f"- {WHO[x][0]}: {WHO[x][2]}." for x in v["w"])
    limb = "Each person has at most 2 arms, 2 hands with five fingers and 2 legs; each bear has 2 arms, 2 legs and 2 round ears; all joined to the body in the right place. Hidden hands and legs stay fully hidden." if v["w"] else ""
    L = [STYLE, FORM, CAM[v["c"]], "PLACE AND TIME: " + v["p"], "WHO IS IN THE PICTURE (copy faces, hair and clothes exactly from the attached pictures):\n" + who if who else "", size(v["w"]), memo(v["w"]),
         "PICTURE (LEFT and RIGHT mean the sides of the picture): " + v["d"], ("ALSO: " + v["x"]) if v["x"] else "", (count(k, v) + " " + limb).strip(), NEVER]
    return "\n".join(x for x in L if x)
def fname(k): return f"pu3-p{k}"
def lines(k):
    if k == "00": return "(표지)"
    p, c = int(k[:2]), k[2:] or "a"; return " / ".join(t for t, x in zip(pu3.TEXT[p][0], pu3.CUTS[p]) if x == c)
def link(r):
    if r in REF:
        br = "prompts" if "/ref/pu3/" in REF[r] else "main"
        return f"[{KO_REF.get(r, r)}]({GH}/blob/{br}/{REF[r]})"
    return "`" + (KO_REF.get(r) or r) + "`"
def check():
    want = ["00"] + [f"{p:02d}{'' if c == 'a' else c}" for p in range(1, 25) for c in sorted(set(pu3.CUTS[p]))]
    assert sorted(want) == sorted(S), set(want) ^ set(S)
    order = ["00"] + sorted([k for k in S if k != "00"], key=lambda k: (int(k[:2]), pu3.CUTS[int(k[:2])].index(k[2:] or "a")))
    made = {r[0] for r in REFS}; seen = set(); miss = []
    for k in order:
        v = S[k]; T = prompt(k); p = int(k[:2])
        assert len(set(v["r"])) == len(v["r"]) and 1 <= len(v["r"]) <= 6, k
        for r in v["r"]: assert r in REF or r in made or (r.startswith("pu3-p") and r[5:] in seen), (k, r)
        W = v["w"]; N = names(W); assert len(N) == len(set(N)), k
        for n in N:
            if n not in v["d"]: miss.append((k, n))
        bear = next((x for x in W if WHO[x][0] == "SMALL BEAR"), None)
        # 단추 표(요청문 7번)
        ok = {**{q: {"Pd"} for q in range(1, 6)}, 6: set(), 7: set(), 8: {"Pmd"}, 9: {"Pm"}, 10: {"P+"}, 11: {"P-"}, 12: {"P-"}, 13: {"Ph"}, 14: set(), 15: set(), 16: {"P-"}, 17: {"P-"}, 18: {"P-"}, 19: {"N-"}, 20: {"N-"}, 21: {"N-"}, 22: {"N+"}, 23: {"D+"}, 24: {"D+"}, 0: {"N-"}}[p]
        if k == "11b": ok = {"P+"}
        if k == "18f": ok = {"Pmd"}
        if bear: assert bear in ok, (k, bear)
        out = 2 <= p <= 4 or p == 24
        for x in W:
            if WHO[x][0] == "BIG SISTER": assert x == ("Bbike" if k == "01" else "Brain" if k in ("05d", "05") else "Bo" if out else "B"), (k, x)
            if WHO[x][0] == "LITTLE SISTER": assert x == ("Lb" if p == 1 else "Lo" if out else "L"), (k, x)
        need = {"M": "ref1", "D": "ref1"}
        if any(n in (MA, DA) for n in N) and k not in ("16c", "16d"): assert "ref1" in v["r"], (k, "ref1")
        if any(fam(x) for x in W): assert "ref2" in v["r"], (k, "ref2")
        if any(x.startswith("K") for x in W): assert "ref3" in v["r"], (k, "ref3")
        if "ref6" not in v["r"] and v["p"].startswith("The playground"): assert any(r.startswith("pu3-p") for r in v["r"]), k
        for bad in ("Chaebin", "Chae-eun", "Pu-dong", "Pooh", "Winnie", "apple bear"): assert bad not in T, (k, bad)
        assert not re.search("채빈|채은", v["t"] + v["k"]), k  # 제목 · 확인에도 실명 대신 "여섯 살 언니" · "여동생"(읽는 글은 원고 그대로)
        seen.add(k)
    assert not miss, miss
    for r in REF.values(): assert os.path.exists(os.path.join(ROOT, r)), r
    return order
def md(order):
    n = 0; o = []
    head = f"""# 🟢 「푸동이와 초록 단추」 그림 89장 — 한 번에 만들기

> 🩷 **바뀐 것(사용자 결정)**: 푸언니는 털옷 없이 책 전체에서 **분홍 원피스**이고, 배경은 **요즘 서울**이에요. 89장은 이미 만들었으니, 이제 [고칠 그림 묶음(pu3-fix.md)](https://github.com/ldk8302-cmyk/ainuri-explorers/blob/prompts/docs/art/prompts/pu3-fix.md)만 보면 돼요. 아래는 처음 만들 때의 프롬프트예요.

**이 파일 하나만 위에서 아래로 따라 하면 돼요.** 기준 그림 6장을 먼저 만들고, 이어서 표지와 장면 83장을 만든 뒤 **한꺼번에** 올려 주세요. 중간에 확인받지 않아도 돼요.

## 만드는 방법

1. **기준 그림 6장(1~6번)** 을 먼저 만들어요. 뒤의 장면이 이 그림을 함께 올려서 써요.
   - 📷 **1번 엄마 아빠 그림만 두 분을 닮을 때까지** 마음에 들게 다시 뽑아요. 두 분의 사진은 **그림 도구에만** 직접 올려요. 다음 장면부터는 사진 대신 완성한 1번 그림을 올려요.
   - **사진은 GitHub에 올리지 않아요.** 올리는 것은 완성한 그림뿐이에요.
2. **표지와 장면 83장(7~89번)** 을 번호 순서대로 만들어요. **함께 올릴 그림**은 적힌 차례대로 올려요. 앞에 있는 그림이 더 중요하니, 올릴 자리가 모자라면 뒤에서부터 빼요. 링크가 없는 이름은 이 파일에서 앞서 만든 그림이에요.
3. 한 장 만들 때마다 **확인** 줄을 봐요. 아래 다섯 가지가 틀렸으면 그 자리에서 다시 만들어요. **2번부터는 두 번까지만** 다시 해 보고, 그래도 안 되면 가장 나은 것을 두고 넘어가요. 작은 것은 나중에 제가 고쳐요.
   - 사람이나 곰의 수가 달라요
   - 팔 · 손 · 다리가 더 있거나 없어요
   - 얼굴, 머리 모양, 옷 색이 기준 그림과 달라요
   - **털옷의 초록 단추**가 있어야 하는데 없거나, 없어야 하는데 있어요(아래 표)
   - 그림에 글자 · 숫자 · 상표가 있어요
4. 이름은 제목 그대로(`pu3-p01b.png`), 크기는 **가로 4:3(1280×960)** 으로 저장해요. 자르거나 늘이지 않아요.
5. 89장을 다 만들면 아래 폴더에 **한 번에** 올려요. `main`에 올리면 바로 배포되니, 꼭 작업 가지에 올려 주세요.
   - 가지: **`{WORK}`** · 폴더: **`public/art/tales/pu3/`**
   - 👉 [여기를 눌러 올리기]({GH}/upload/{WORK}/public/art/tales/pu3) (한 번에 100장까지 올라가요)

## 한눈에 보는 단추 표

| 쪽 | 푸언니 옷 | 털옷의 초록 단추 | 오른발의 노란 단추 |
|---|---|---|---|
| 1~5 | 분홍 원피스(인형) | - | 있음 |
| 6~7 | 푸언니가 나오지 않아요 | - | - |
| 8~9 | 분홍 원피스(추억) | - | **없음** |
| 10 · 11 b | 털옷(추억) | **있음** | **없음** |
| 11 c · 11 a · 12~18 | 털옷(추억 · 13쪽은 방울 모자) | **없음** | **없음** |
| 18 f | 분홍 원피스(추억) | - | **없음** |
| 표지 · 19~21 | 털옷(지금) | **없음** | 있음(발바닥이 보일 때만) |
| 22~24 | 털옷(지금) | **있음** | 있음(발바닥이 보일 때만) |

- 두 자매와 푸언니 · 파랑이의 생김새는 1 · 2편 그림을 모은 판 두 장(`pu3-now1` · `pu3-now2`)에서 그대로 따라 그려요. 이 두 장은 이미 있어서 만들지 않아도 돼요.
- 추억 속 사람들은 조금 바랜 금빛, 지금의 두 자매와 파랑이는 또렷한 색에 초록빛 테두리예요.
- 푸언니는 어느 그림에서도 울거나 젖지 않아요.

## 기준 그림 6장
"""
    o.append(head)
    for r, t, rs, chk, pr in REFS:
        n += 1; o.append(f"### {n}. `pu3-{r}.png`: {t}\n\n- **함께 올릴 그림(차례로)**: {' → '.join(x if x.startswith('📷') else link(x) for x in rs)}\n- **확인**: {chk}\n\n```text\n{pr}\n```\n")
    o.append("## 표지와 장면 83장\n")
    for k in order:
        n += 1; v = S[k]; p, b = num(v["w"]); page = "" if k == "00" else f"{int(k[:2])}쪽 {k[2:] or 'a'} · "
        c = "" if v["n"] else " · ".join(([f"사람 {p}명"] if p else ["사람 없음"]) + ([f"곰 {b}"] if b else ["곰 없음"])) + " · "
        o.append(f"### {n}. `{fname(k)}.png`: {page}{v['t']}\n\n- **읽는 글**: {lines(k)}\n- **함께 올릴 그림(차례로)**: {' → '.join(link(r) for r in v['r'])}\n- **확인**: {c}{v['k']}\n\n```text\n{prompt(k)}\n```\n")
    assert n == 89, n
    return "\n".join(o)
if __name__ == "__main__":
    od = check(); T = md(od); print("기준", len(REFS), "표지 · 장면", len(S), "글자", len(T), "가장 긴 프롬프트", max((len(prompt(k)), k) for k in S))
    if "--write" in sys.argv: open(os.path.join(ROOT, "docs/art/prompts/pu3-all.md"), "w").write(T); print("pu3-all.md 를 썼어요")
