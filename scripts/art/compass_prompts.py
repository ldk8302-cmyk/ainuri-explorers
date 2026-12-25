# 🧭 나침반 섬 이야기 모험 그림 프롬프트 → docs/art/prompts/compass.md   (python3 scripts/art/compass_prompts.py)
import os
STYLE = "Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, an even dark-brown (never black) pencil outline, rounded chubby shapes, soft light from the upper left. Match the painting style of the attached reference picture exactly. Absolutely no text, letters, numbers, arrows, logos, signatures or watermarks."
BG = "Tall 3:4 portrait picture, full bleed to all four edges, no frame. EMPTY stage for a children's game: absolutely NO animals, NO people, NO characters, NO faces. Large simple shapes, calm uncluttered middle, clear flat ground in the lower half where characters will be placed later. The most important things stay inside the middle 60% of the width. Eye level of a small child."
SH = "Square 1:1 sheet on a plain pure white (#FFFFFF) background: FOUR separate drawings in a clean 2x2 arrangement, each one complete, about the same size, with wide white space between them (nothing touches or overlaps). No ground, no shadow, no frame, no dividing lines."
def who(d, a, b, c, e): return f"{SH}\nSubject: the SAME single character in all four drawings: {d}\nTop-left: {a}\nTop-right: {b}\nBottom-left: {c}\nBottom-right: {e}"
def four(d, a, b, c, e): return f"{SH}\nSubject: FOUR different {d}, each ONE single item, simple, chubby and very easy to tell apart.\nTop-left: {a}\nTop-right: {b}\nBottom-left: {c}\nBottom-right: {e}"
def same(f, t): return f"{BG}\nScene: EXACTLY the same picture as the attached {f} picture, same camera, same objects in the same places, but now {t}"
def bg(t): return f"{BG}\nScene: {t}"
P, F = "style-place.png", "style-friend.png"
# (제목, 파일, 함께 올릴 그림, 확인할 것, 프롬프트)
W = [
 ("💗 마음 정원", "마음 꽃이 모두 시들었어요. 단짝 토끼와 고슴도치가 다투었거든요. 마음을 알아 주고 고운 말을 건네요.",
  "시든 마음 꽃 → 고운 말 물뿌리개 → 토라진 두 친구 → 👑 마음 꽃 잔치", [
  ("시든 정원", "ht-wilt", P, "꽃이 고개를 숙였는지, 무섭지 않은지", bg("a small round flower garden with a curved stone path and one empty wooden bench in the middle back. All the big heart-shaped flowers are closed and drooping, colors faded and soft greyish-green, pale cloudy sky. A little lonely, not scary.")),
  ("활짝 핀 정원", "ht-bloom", f"{P}, 완성된 ht-wilt.png", "앞 그림과 같은 길 · 같은 의자인지", same("ht-wilt", "every heart-shaped flower is wide open in pink, yellow and lilac, fresh green leaves, warm sunshine and a clear blue sky.")),
  ("비밀 나무 밑", "ht-tree", P, "나무 아래 빈터가 넓은지", bg("a quiet corner under one huge round old tree with a small heart-shaped hole in its trunk, soft moss, two flat tree-stump seats standing apart, dappled light.")),
  ("토끼", "ht-rabbit", F, "네 토끼의 노란 목도리가 똑같은지", who("a small white rabbit standing on two legs, always wearing a yellow scarf; two long ears.", "sad, ears drooping, one small tear.", "angry, cheeks puffed, arms crossed, looking away.", "shy, holding out one pink flower with both paws.", "jumping with a huge happy smile, arms open.")),
  ("고슴도치", "ht-hedge", F, "네 고슴도치의 초록 모자가 똑같은지", who("a small round brown hedgehog standing on two legs, always wearing a small green cap; soft rounded spines, never sharp.", "sad, looking down, one small tear.", "angry, cheeks puffed, arms crossed, looking away.", "surprised, both paws on the cheeks, mouth round.", "laughing with both arms raised.")),
  ("마음 꽃 넷", "ht-faces", F, "네 표정이 한눈에 다른지", four("round flowers with a cute simple face in the middle and two leaf hands", "a yellow flower with a big JOYFUL smile.", "a blue flower that is SAD with one tear.", "a red flower that is ANGRY with puffed cheeks.", "a purple flower that is SCARED, trembling, leaf hands on its cheeks.")),
 ]),
 ("⏰ 시계탑 마을", "마을의 큰 시계가 멈췄어요. 아침인지 밤인지 아무도 몰라요. 부엉이 시계 할아버지를 도와요.",
  "멈춘 시계탑 → 하루를 차례대로 → 요일 기차 → 👑 댕댕댕 종소리", [
  ("시계탑 광장", "ck-day", P, "**시계판이 텅 비어 있는지**(바늘 · 숫자는 게임이 그려요)", bg("a cozy village square in daytime with one tall friendly brick clock tower exactly in the center. The tower has ONE big round clock face, seen straight from the front, that is a completely EMPTY plain cream circle with a wooden rim: NO hands, NO numbers, NO marks. Small round-door houses on both sides.")),
  ("밤의 시계탑", "ck-night", f"{P}, 완성된 ck-day.png", "앞 그림과 같은 탑 · 빈 시계판인지", same("ck-day", "a calm deep-blue night with a round moon, a few stars and warm yellow lights in the windows. The clock face is still a completely EMPTY plain cream circle with NO hands and NO numbers.")),
  ("시계 방 안", "ck-room", P, "글자 · 숫자가 없는지", bg("inside a cozy clockmaker's workshop: a wide wooden work table at the back, a round window, big wooden and brass gears resting on the wall, a warm lamp. Any clocks on the wall are EMPTY plain circles without hands or numbers.")),
  ("부엉이 할아버지", "ck-owl", F, "네 부엉이의 안경 · 조끼가 똑같은지", who("a chubby kind old brown owl clockmaker, always wearing small round glasses and a dark-red vest.", "sleepy, half-closed eyes, holding a pillow.", "worried, one wing scratching his head.", "holding a big brass gear proudly.", "both wings raised, laughing happily.")),
  ("시계 부품", "ck-parts", F, "네 가지가 뚜렷이 다른지", four("clock parts", "one big round brass gear.", "one curly metal spring.", "one long pendulum with a round golden end.", "one shiny golden bell.")),
  ("하루의 하늘", "ck-sky", F, "아침 · 낮 · 저녁 · 밤이 한눈에 다른지", four("round badge pictures of the sky, each inside a perfect circle of the same size", "early MORNING: half of a yellow sun rising behind a green hill, pink sky.", "NOON: the full bright sun high in a clear blue sky.", "EVENING: a big orange sun setting behind the hill, orange sky.", "NIGHT: a yellow crescent moon and three stars in a dark blue sky.")),
 ]),
 ("🏥 우리 동네", "바람에 편지가 흩어져 주인을 잃었어요. 꼬마 우체부 다람쥐와 동네 곳곳을 찾아가요.",
  "주인 잃은 편지 → 아픈 친구 돕기 → 빵집 심부름 → 👑 우리 동네 지도", [
  ("동네 큰길", "tw-street", P, "간판에 글자가 없는지", bg("a friendly small-town main street with a wide clean sidewalk in front, four low colorful buildings in a row with EMPTY blank signboards, round street trees, one red mailbox at the left edge.")),
  ("빵집 안", "tw-bakery", P, "진열대 가운데가 넓게 비었는지", bg("inside a warm little bakery: a long wooden counter across the back, shelves with round breads, a window with morning light, a large empty wooden floor in front. No price tags.")),
  ("병원 안", "tw-clinic", P, "무섭지 않고 포근한지, 주사기가 없는지", bg("inside a cozy children's clinic: one small bed with a soft green blanket, a round window with a yellow curtain, a small shelf with a teddy bear and a potted plant. Friendly and calm. NO needles, NO medicine labels.")),
  ("다람쥐 우체부", "tw-mail", F, "네 다람쥐의 파란 모자 · 가방이 똑같은지", who("a small orange-brown squirrel mail carrier standing on two legs with one big fluffy tail, always wearing a blue mail cap and a brown shoulder bag.", "worried, looking into an empty bag.", "running fast with one white envelope held high.", "holding one paw at the forehead, looking for something far away.", "waving happily with a big smile.")),
  ("동네 장소 ①", "tw-place1", F, "간판에 글자가 없고 무엇인지 알아볼 수 있는지", four("small toy-like buildings seen from the front, with NO letters", "a white hospital with a green roof and a green heart sign.", "a red fire station with one big garage door and a little fire truck peeking out.", "a post office in blue with a big envelope sign.", "a bakery in warm yellow with a big bread sign and a striped awning.")),
  ("동네 장소 ②", "tw-place2", F, "간판에 글자가 없고 무엇인지 알아볼 수 있는지", four("small toy-like buildings seen from the front, with NO letters", "a police station in navy blue with a gold star sign and a police car beside it.", "a library in brown brick with a big open-book sign.", "a hair salon in pink with big scissors and comb signs.", "a school in cream color with a round clock-less bell tower and a small playground slide.")),
  ("일하는 친구들", "tw-jobs", F, "옷과 물건만 보고 직업을 알 수 있는지", four("animal workers standing on two legs", "a white sheep DOCTOR in a white coat with a stethoscope around the neck.", "a brown bear FIREFIGHTER in a red-orange suit and a red helmet, holding a hose.", "a pink pig BAKER in a tall white hat, holding a tray with one round bread.", "a grey dog POLICE officer in a navy uniform and cap, saluting.")),
 ]),
 ("🌳 숲속 탐험", "숲의 계절이 뒤죽박죽 섞였어요. 길 잃은 아기 사슴과 봄 · 여름 · 가을 · 겨울을 제자리로 돌려놓아요.",
  "뒤죽박죽 계절 → 나뭇잎 길잡이 → 애벌레의 꿈 → 👑 쿨쿨 겨울잠", [
  ("봄 숲", "fr-spring", P, "가운데 큰 나무가 하나인지(네 계절이 같은 나무예요)", bg("a forest clearing with ONE big round-topped tree standing in the center back and a small stream on the left. SPRING: the tree is covered in pink blossoms, fresh light-green grass, small yellow flowers.")),
  ("여름 숲", "fr-summer", f"{P}, 완성된 fr-spring.png", "같은 나무 · 같은 냇물인지", same("fr-spring", "SUMMER: the tree is full of thick deep-green leaves, tall green grass, bright blue sky with one big white cloud, strong sunshine.")),
  ("가을 숲", "fr-autumn", f"{P}, 완성된 fr-spring.png", "같은 나무 · 같은 냇물인지", same("fr-spring", "AUTUMN: the tree is full of red, orange and yellow leaves, many fallen leaves on the golden grass, soft warm light.")),
  ("겨울 숲", "fr-winter", f"{P}, 완성된 fr-spring.png", "같은 나무 · 같은 냇물인지", same("fr-spring", "WINTER: bare branches covered with soft white snow, snowy ground, a frozen pale-blue stream, gentle falling snow.")),
  ("아기 사슴", "fr-deer", F, "네 사슴의 빨간 리본이 똑같은지", who("a small light-brown fawn with white spots, standing on four legs, always wearing a red ribbon around the neck; two tiny antler buds.", "lost and sad, looking down.", "tilting the head, curious.", "walking happily with one front leg raised.", "jumping for joy.")),
  ("나비가 되기까지", "fr-butter", F, "알 → 애벌레 → 번데기 → 나비 차례인지", four("steps of a butterfly's life", "one green leaf with a few tiny round white EGGS on it.", "one chubby green CATERPILLAR with a cute smile on a leaf.", "one brown-green CHRYSALIS hanging from a small twig.", "one big orange BUTTERFLY with open wings and a cute smile.")),
  ("숲속 보물", "fr-leaf", F, "네 가지 모양이 뚜렷이 다른지", four("treasures found in a Korean forest", "one red MAPLE leaf with five pointed parts.", "one yellow GINKGO leaf shaped like a fan.", "one brown ACORN with its little cap.", "one round brown PINE CONE.")),
 ]),
 ("🏯 꼬마 박물관", "박물관의 보물들이 사라졌어요. 한복 입은 꼬마 호랑이와 우리나라 보물을 찾아요.",
  "사라진 보물 → 설날과 한가위 → 덩더꿍 소리 → 👑 박물관 잔치", [
  ("박물관 안", "ms-hall", P, "받침대 네 개가 비어 있는지, 글자가 없는지", bg("inside a small friendly Korean museum hall with a wooden ceiling and paper-window doors. FOUR empty low wooden display stands stand in a row at the back, soft spotlights above them. No signs, no labels.")),
  ("한옥 마당", "ms-yard", P, "보름달이 크게 보이는지", bg("the front yard of a traditional Korean hanok house at early evening: a curved tiled roof, wooden porch and paper doors at the back, a persimmon tree on the right, a huge round full moon in the soft violet sky, wide clean yard in front.")),
  ("꼬마 호랑이", "ms-tiger", F, "네 호랑이의 한복 색이 똑같은지, 무섭지 않은지", who("a small chubby friendly orange tiger cub standing on two legs, always wearing a Korean children's hanbok: rainbow-striped sleeves jacket and blue baggy pants.", "surprised, both paws on the cheeks.", "making a polite deep New Year's bow on the knees, seen from the side.", "dancing with both arms raised to the sides.", "big proud smile, one paw giving a thumbs up.")),
  ("보물 넷", "ms-treasure", F, "네 가지가 우리나라 물건처럼 보이는지", four("traditional Korean treasures", "one pale jade-green CELADON vase with a crane pattern.", "one round folding hand FAN with a red, blue and yellow swirl.", "one smiling wooden Korean MASK (hahoe tal), friendly.", "one hourglass-shaped Korean JANGGU drum with red and blue body.")),
  ("명절 음식", "ms-food", F, "네 음식이 뚜렷이 다른지", four("Korean holiday foods seen slightly from above", "one white bowl of TTEOKGUK: clear soup with white oval rice cake slices, egg strips and seaweed.", "one plate of SONGPYEON: half-moon rice cakes in white, pink and green on pine needles.", "one brass bowl of SIKHYE: pale sweet rice drink with floating rice grains.", "one plate of round flower-shaped YAKGWA honey cookies.")),
  ("민속놀이", "ms-play", F, "윷이 네 개인지", four("traditional Korean toys", "exactly FOUR wooden YUT sticks lying side by side, flat on one side.", "one rectangular shield KITE with a round hole in the middle and a short tail.", "one wooden spinning TOP with colorful stripes.", "one JEGI: a coin wrapped in paper with fluffy colorful paper tassels on top.")),
 ]),
 ("🏰 나침반 성", "길잡이 여우 여왕의 큰 나침반이 빙글빙글 돌기만 해요. 다섯 보석을 끼우고 두 번째 별 조각을 찾아요.",
  "빙글빙글 나침반 → 덤불 미로 → 찢어진 지도 → 👑 두 번째 별 조각", [
  ("성 앞", "cp-gate", P, "문이 가운데에 크게 있는지, 글자가 없는지", bg("the front of a friendly round castle with teal roofs and a large closed wooden gate in the center. Above the gate is one big round golden plate that is completely EMPTY and plain. Low green hedges on both sides, blue sky.")),
  ("덤불 미로", "cp-maze", P, "가운데가 텅 빈 풀밭인지(미로는 게임이 그려요)", bg("a castle garden seen from a high angle: a very large EMPTY flat square lawn fills the middle of the picture, surrounded on the outer edges by neat round green hedges and a few flowers.")),
  ("나침반 방", "cp-hall", P, "받침대가 비어 있는지", bg("inside a round castle room with teal and gold walls, a dome window full of soft light, and one big round EMPTY stone table exactly in the center back.")),
  ("여우 여왕", "cp-fox", F, "네 여우의 왕관 · 망토가 똑같은지", who("a small elegant orange fox queen standing on two legs with one fluffy tail, always wearing a tiny gold crown and a teal cape.", "dizzy and confused, one paw on the head.", "thinking, looking at a rolled map in her paws.", "pointing to the side with a confident smile.", "laughing with both arms raised.")),
  ("나침반과 지도", "cp-things", F, "나침반에 글자가 없는지, 보석 자리가 다섯인지", four("treasures", "one big round golden COMPASS with exactly FIVE empty round holes on its rim and NO needle, NO letters.", "the same golden COMPASS with FIVE shining gems (red, yellow, blue, green, purple) on its rim and one red-and-white needle, NO letters.", "one old treasure MAP torn into two pieces, simple green island drawing, NO letters.", "the same treasure MAP whole again, with a dotted path and a small gold star at the end, NO letters.")),
  ("다섯 보석", "cp-gems", F, "네 보석 색이 뚜렷한지(초록 보석은 제가 이 그림에서 만들게요)", four("shining round gems of the same size and shape", "a RED gem.", "a YELLOW gem.", "a BLUE gem.", "a PURPLE gem.")),
 ]),
]
N = sum(len(w[3]) for w in W)
o = [f"# 🧭 나침반 섬 이야기 모험 그림 — 뮤즈용 프롬프트 ({N}장)\n",
 "> 새싹 섬처럼 배경과 친구들을 **따로** 그려요. **한 곳씩** 보내 주시면 그곳부터 이야기로 바뀌어요.\n",
 "**이어지는 이야기**: 큰 나침반이 고장 나 섬 친구들이 모두 길을 잃었어요. 다섯 마을에서 보석을 하나씩 받아 나침반을 고치고, 두 번째 별 조각을 찾아요.\n",
 "| 차례 | 곳 | 이야기 네 편 | 장수 |\n|---|---|---|---|"]
o[-1] += "".join(f"\n| {i+1} | {w[0]} | {w[2]} | {len(w[3])} |" for i, w in enumerate(W)) + "\n"
o.append("""## 꼭 지켜 주세요

- 함께 올릴 그림은 `quest-ref` 폴더에 있어요: `style-place.png`(배경 그림체) · `style-friend.png`(친구 그림체). 새싹 섬 때와 같은 그림이에요.
- **배경에는 동물 · 사람이 하나도 없어야** 하고, 네 칸 그림은 **새하얀 바탕**이어야 해요.
- “완성된 …”이라고 적힌 배경은 앞 그림을 먼저 만든 뒤 함께 올려 주세요. 같은 자리에서 색 · 계절 · 불빛만 바뀌어야 해요.
- **시계판 · 간판 · 나침반에는 글자와 숫자가 없어야** 해요. 바늘과 숫자는 게임이 정확하게 그려 넣어요.
- 파일 이름은 달라도 제가 보고 찾을게요.
""")
n = 0
for t, story, _, L in W:
    o.append(f"# {t}\n\n*{story}*\n")
    for name, f, ref, chk, pr in L:
        n += 1; o.append(f"## {n}. {name} — `{f}.png`\n\n- 함께 올릴 그림: {ref}\n- 확인할 것: {chk}\n\n```text\n{STYLE}\n{pr}\n```\n")
open(os.path.join(os.path.dirname(__file__), "../../docs/art/prompts/compass.md"), "w").write("\n".join(o)); print(N)
