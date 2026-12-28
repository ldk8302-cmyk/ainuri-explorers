# ⚓ 「피터 팬」 세 아이(로운 · 시우 · 주환) 그림 프롬프트 — 5장

새로 만든 세 아이 얼굴을 꼬마 선원으로 옮기는 프롬프트예요. 전체 65장은 [peterpan.md](peterpan.md)에 있고, 이 5장도 그 안에 똑같이 들어 있어요.

## 만드는 순서

1. **`r-sailors`를 가장 먼저** 만들어요. 나머지 네 장이 모두 이 얼굴과 옷을 따라가요. 세 얼굴이 닮을 때까지 여기서 고쳐요.
2. `r-ship`(배) · `ch-hook`(후크 선장) · `peterpan-p15b`(나무통)는 [peterpan.md](peterpan.md)에 있어요. 먼저 만들어 두면 배와 나무통이 이어져요.
3. `peterpan-p10b` → `p11c` → `p15d` → `p16c` 차례로 만들어요. **함께 올릴 그림의 순서**도 그대로 지켜요.
4. 다 만들면 줄이지 말고 정사각형 그대로 `public/art/tales/peterpan/`에 올려요.

| 아이 | 옷 | 꼭 닮아야 하는 곳 |
|---|---|---|
| 로운(ORANGE SAILOR) | 주황 | 둥근 얼굴, 촘촘한 일자 앞머리 |
| 시우(SKY-BLUE SAILOR) | 하늘 | 초승달 눈, 성글게 갈라진 앞머리, 가장 큰 웃음 |
| 주환(NAVY SAILOR) | 남색 | 갸름한 얼굴, 짧고 삐죽한 앞머리, 차분한 웃음 |

세 아이 모두 눈이 가늘고 길어요. 프롬프트에는 이름을 넣지 않았어요.

## 1. `r-sailors.png`: 까메오 선원: 로운(주황) · 시우(하늘) · 주환(남색)

- **함께 올릴 그림(이 순서 그대로)**: ① [ch-roun3](https://github.com/ldk8302-cmyk/ainuri-explorers/blob/prompts/docs/art/ref/peterpan/ch-roun3.webp) → ② [ch-siwoo3](https://github.com/ldk8302-cmyk/ainuri-explorers/blob/prompts/docs/art/ref/peterpan/ch-siwoo3.webp) → ③ [ch-juhwan3](https://github.com/ldk8302-cmyk/ainuri-explorers/blob/prompts/docs/art/ref/peterpan/ch-juhwan3.webp)
- **확인**: 3명 · 팔 6 · 손 6 · 다리 6 · 로운 = 촘촘한 일자 앞머리와 둥근 얼굴 · 시우 = 성글게 갈라진 앞머리와 초승달 눈 · 주환 = 짧고 삐죽한 앞머리와 갸름한 얼굴 · 눈이 크고 동그랗지 않음 · 같은 키 · 칼 없음

```text
STYLE: children's picture-book illustration, soft colored pencil and gouache texture, warm brown outlines, gentle glowing light. Same drawing style as the attached pictures. Every child keeps his OWN face shape.
Draw a character sheet of three little sailors. Attached picture 1 is ORANGE SAILOR, picture 2 is SKY-BLUE SAILOR, picture 3 is NAVY SAILOR. Copy each boy's face, hair, ears and body proportions EXACTLY from his own picture. Change ONLY the clothes: take off the T-shirt, long pants and white sneakers and dress him as described below. A mother must recognize her own boy at once. The three boys must NOT look like brothers.
All three have the same height. They stand in ONE row, front view, clear empty space between them, arms down at their sides, feet flat, small friendly smiles, eyes looking at us. From left to right:
- ORANGE SAILOR: a 6-year-old Korean boy. FACE: round and wide with full cheeks, narrow, gently long dark eyes, softly arched brows, small round nose, ears that stand out a little. HAIR: very dark brown, thick; the bangs are dense and cut short in ONE almost straight line across the forehead. CLOTHES: plain ORANGE long-sleeved sailor shirt, ORANGE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
- SKY-BLUE SAILOR: a 6-year-old Korean boy. FACE: soft full cheeks, eyes like two thin smiling crescents, light brows, the biggest open smile of the three, ears that stand out a little. HAIR: dark brown, a little lighter than the others; the bangs are thin separate strands with skin showing between them. CLOTHES: plain SKY-BLUE long-sleeved sailor shirt, SKY-BLUE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
- NAVY SAILOR: a 6-year-old Korean boy. FACE: slim oval, narrower at the chin, narrow long dark eyes, almost straight brows, ears that stand out clearly, a small calm smile. HAIR: very dark brown and very short; the bangs are choppy and uneven, like little zigzags, high on the forehead. CLOTHES: plain NAVY-BLUE long-sleeved sailor shirt, NAVY-BLUE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
FACES: Korean 6-year-old boys, drawn in the same soft colored-pencil style, not a photo. Copy face shape, eyes, brows, ears and bangs from the attached picture of each boy. The eyes stay narrow and gently long, also when they laugh or are surprised. Never big round cartoon eyes. Never swap or mix the faces. Dark hair only, no brown or blond highlights.
COUNT: exactly 3 boys, 6 arms, 6 hands, 6 legs, 6 boots. Every arm starts at a shoulder and every leg starts at a hip.
SQUARE 1:1, 1024x1024. Plain pure white background. No floor, no shadow. Nothing is cut off, empty space on all sides. No text, no letters, no logos. New, original designs. Do not copy any movie or cartoon character.
```

## 2. `peterpan-p10b.png`: 꼬마 선원 로운이와 시우와 주환이가 나란히 서 있어요. 🔎 시험 그림

- **읽는 글**: 선원 로운이가 말했어요. “네, 선장님! 전속력으로 출발!” / 선원 시우가 말했어요. “선장님, 저기 악어가 와요!” / 선원 주환이가 말했어요. “째깍째깍 소리도 나요.”
- **함께 올릴 그림(이 순서 그대로)**: ① `r-sailors` → ② `r-ship`
- **확인**: 3명 · 왼쪽부터 주황 · 남색 · 하늘 · 팔 6 · 다리 6 · 시우의 팔이 다른 친구를 가리지 않음 · 세 얼굴이 기준 그림과 같음 · 낮 · 칼과 해골 없음

```text
STYLE: children's picture-book illustration, soft colored pencil and gouache texture, warm brown outlines, gentle glowing light. Same drawing style as the attached pictures. Every child keeps his OWN face shape.
SQUARE 1:1, 1024x1024.
CAMERA: full-body view. Every head and every foot is completely inside the picture, with empty space above the heads and below the feet.
PLACE AND TIME: On the clean wooden deck of the SHIP: one round wooden ship with ONE mast and ONE big cream sail with plum-purple stripes. No flag, no skull, no cannons. Sunny DAYTIME, blue sky, blue sea.
WHO IS IN THE PICTURE (copy faces, hair and clothes exactly from the attached sheets):
- ORANGE SAILOR: a 6-year-old Korean boy. FACE: round and wide with full cheeks, narrow, gently long dark eyes, softly arched brows, small round nose, ears that stand out a little. HAIR: very dark brown, thick; the bangs are dense and cut short in ONE almost straight line across the forehead. CLOTHES: plain ORANGE long-sleeved sailor shirt, ORANGE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
- SKY-BLUE SAILOR: a 6-year-old Korean boy. FACE: soft full cheeks, eyes like two thin smiling crescents, light brows, the biggest open smile of the three, ears that stand out a little. HAIR: dark brown, a little lighter than the others; the bangs are thin separate strands with skin showing between them. CLOTHES: plain SKY-BLUE long-sleeved sailor shirt, SKY-BLUE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
- NAVY SAILOR: a 6-year-old Korean boy. FACE: slim oval, narrower at the chin, narrow long dark eyes, almost straight brows, ears that stand out clearly, a small calm smile. HAIR: very dark brown and very short; the bangs are choppy and uneven, like little zigzags, high on the forehead. CLOTHES: plain NAVY-BLUE long-sleeved sailor shirt, NAVY-BLUE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
FACES: Korean 6-year-old boys, drawn in the same soft colored-pencil style, not a photo. Copy face shape, eyes, brows, ears and bangs from the attached picture of each boy. The eyes stay narrow and gently long, also when they laugh or are surprised. Never big round cartoon eyes. Never swap or mix the faces. Dark hair only, no brown or blond highlights.
PICTURE (LEFT and RIGHT mean the sides of the picture): Three little sailors stand in ONE row on the deck, all the same height, with a wide empty gap between them; no arm crosses another boy. ORANGE SAILOR at the LEFT salutes: one flat hand at his forehead, the other arm straight down; he looks at us, eager, with a big smile. NAVY SAILOR in the MIDDLE cups one hand behind his ear, the other arm straight down; he listens calmly and his eyes look to the RIGHT. SKY-BLUE SAILOR at the RIGHT end points out to the sea at the right edge with one arm, away from the other boys, the other arm straight down; he looks where he points, mouth open in surprise, not afraid. All six boots stand flat on the deck. Only open sea is behind them, no crocodile.
COUNT: exactly 3 people (ORANGE SAILOR, SKY-BLUE SAILOR, NAVY SAILOR). Nobody else, also not in the background. Each person has at most 2 arms and 2 hands and 2 legs, joined to the body in the right place. Hidden hands and legs stay fully hidden.
NEVER: extra arms, hands, legs or feet; loose or floating body parts; angry eyebrows on kind faces; changed clothes colors; text, letters, numbers, logos, speech bubbles, borders or frames. The top right corner is only simple natural background, no pasted patch.
```

## 3. `peterpan-p11c.png`: 꼬마 선원 로운이가 커다란 운전대를 힘차게 돌려요.

- **읽는 글**: 로운이가 운전대를 빙그르르 돌리며 말했어요. “꽉 잡으세요!”
- **함께 올릴 그림(이 순서 그대로)**: ① `r-sailors`(왼쪽 아이의 옷) → ② [ch-roun3](https://github.com/ldk8302-cmyk/ainuri-explorers/blob/prompts/docs/art/ref/peterpan/ch-roun3.webp)(얼굴) → ③ `r-ship`
- **확인**: 1명 · 운전대 1개 · 두 손이 모두 운전대를 잡음 · 다리 2 · 주황 옷 · 얼굴이 `ch-roun3`과 같음 · 낮 · 신나는 표정

```text
STYLE: children's picture-book illustration, soft colored pencil and gouache texture, warm brown outlines, gentle glowing light. Same drawing style as the attached pictures. Every child keeps his OWN face shape.
SQUARE 1:1, 1024x1024.
CAMERA: full-body view. Every head and every foot is completely inside the picture, with empty space above the heads and below the feet.
PLACE AND TIME: On the clean wooden deck of the SHIP: one round wooden ship with ONE mast and ONE big cream sail with plum-purple stripes. No flag, no skull, no cannons. Sunny DAYTIME, blue sky, blue sea.
WHO IS IN THE PICTURE (copy faces, hair and clothes exactly from the attached sheets):
- ORANGE SAILOR: a 6-year-old Korean boy. FACE: round and wide with full cheeks, narrow, gently long dark eyes, softly arched brows, small round nose, ears that stand out a little. HAIR: very dark brown, thick; the bangs are dense and cut short in ONE almost straight line across the forehead. CLOTHES: plain ORANGE long-sleeved sailor shirt, ORANGE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
FACES: Korean 6-year-old boys, drawn in the same soft colored-pencil style, not a photo. Copy face shape, eyes, brows, ears and bangs from the attached picture of each boy. The eyes stay narrow and gently long, also when they laugh or are surprised. Never big round cartoon eyes. Never swap or mix the faces. Dark hair only, no brown or blond highlights.
SIZE: the round wheel is as tall as from his knees to his shoulders. His whole face is above the wheel.
PICTURE (LEFT and RIGHT mean the sides of the picture): ORANGE SAILOR, only the LEFT boy of the first attached picture, stands behind ONE large round wooden ship's wheel on a low stand and turns it with all his strength. Each hand holds one wooden handle, one at the left side and one at the right side of the wheel. No other hands. His body leans a little into the turn, his two boots are apart and flat on the deck, seen below the wheel. The wind blows his scarf and lifts his short hair a little; his straight bangs can still be seen. He looks ahead to the LEFT, excited and brave, with a big open smile. A little white sea spray behind the railing.
COUNT: exactly 1 person (ORANGE SAILOR). Nobody else, also not in the background. Each person has at most 2 arms and 2 hands and 2 legs, joined to the body in the right place. Hidden hands and legs stay fully hidden.
NEVER: extra arms, hands, legs or feet; loose or floating body parts; angry eyebrows on kind faces; changed clothes colors; text, letters, numbers, logos, speech bubbles, borders or frames. The top right corner is only simple natural background, no pasted patch.
```

## 4. `peterpan-p15d.png`: 로운이가 나무통에 숨은 후크 선장에게 피터 팬이 왔다고 알려 줘요.

- **읽는 글**: 로운이가 쿡쿡 웃으며 말했어요. “선장님, 악어가 아니라 피터 팬이에요!”
- **함께 올릴 그림(이 순서 그대로)**: ① `r-sailors`(왼쪽 아이의 옷) → ② [ch-roun3](https://github.com/ldk8302-cmyk/ainuri-explorers/blob/prompts/docs/art/ref/peterpan/ch-roun3.webp)(얼굴) → ③ `ch-hook` → ④ `r-ship` → ⑤ `peterpan-p15b`(같은 나무통)
- **확인**: 아이 1명 + 나무통 속 선장 1명 · 로운이 손 2 · 다리 2 · 선장 손과 갈고리는 안 보임 · 로운이는 선장을 봄 · 놀리는 얼굴이 아니라 장난스럽게 웃는 얼굴 · 밤

```text
STYLE: children's picture-book illustration, soft colored pencil and gouache texture, warm brown outlines, gentle glowing light. Same drawing style as the attached pictures. Every child keeps his OWN face shape.
SQUARE 1:1, 1024x1024.
CAMERA: full-body view. Every head and every foot is completely inside the picture, with empty space above the heads and below the feet.
PLACE AND TIME: On the clean wooden deck of the SHIP: one round wooden ship with ONE mast and ONE big cream sail with plum-purple stripes. No flag, no skull, no cannons. NIGHT, deep navy starry sky, round moon, two warm lanterns. Not daytime.
WHO IS IN THE PICTURE (copy faces, hair and clothes exactly from the attached sheets):
- ORANGE SAILOR: a 6-year-old Korean boy. FACE: round and wide with full cheeks, narrow, gently long dark eyes, softly arched brows, small round nose, ears that stand out a little. HAIR: very dark brown, thick; the bangs are dense and cut short in ONE almost straight line across the forehead. CLOTHES: plain ORANGE long-sleeved sailor shirt, ORANGE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
- FUNNY CAPTAIN: a tall, plump, silly grown-up man, long black curly hair, a big curly black mustache, a round nose. Plum-purple long coat, cream lace collar, mustard pants, black boots, a wide teal hat with ONE white feather. His RIGHT hand is a normal hand. Instead of his LEFT hand he has ONE smooth, rounded silver hook. No red coat, no skull, no sword, no gun, no eye patch.
FACES: Korean 6-year-old boys, drawn in the same soft colored-pencil style, not a photo. Copy face shape, eyes, brows, ears and bangs from the attached picture of each boy. The eyes stay narrow and gently long, also when they laugh or are surprised. Never big round cartoon eyes. Never swap or mix the faces. Dark hair only, no brown or blond highlights.
SIZE: the barrel reaches ORANGE SAILOR's shoulders. The grown-up captain's head is bigger than the boy's head.
PICTURE (LEFT and RIGHT mean the sides of the picture): ONE big round wooden barrel stands on the deck at the RIGHT, the same barrel as in the last attached picture. FUNNY CAPTAIN hides inside it. Only his teal hat, his wide eyes and his nose show above the rim. His hands, his hook, his body and his legs are inside the barrel and are NOT drawn. ORANGE SAILOR, only the LEFT boy of the first attached picture, stands at the LEFT beside the barrel, both boots flat on the deck. One arm points up at the night sky at the upper left. His other hand covers part of his giggling mouth. He looks at the captain with friendly, laughing eyes. The captain looks at him, surprised in a silly way. The sky where he points is empty, only stars.
COUNT: exactly 2 people (ORANGE SAILOR, FUNNY CAPTAIN). Nobody else, also not in the background. The barrel hides the captain's hand and hook: draw NO hand and NO hook of the captain. Each person has at most 2 arms and 2 hands and 2 legs, joined to the body in the right place. Hidden hands and legs stay fully hidden.
NEVER: extra arms, hands, legs or feet; loose or floating body parts; angry eyebrows on kind faces; changed clothes colors; text, letters, numbers, logos, speech bubbles, borders or frames. The top right corner is only simple natural background, no pasted patch.
```

## 5. `peterpan-p16c.png`: 꼬마 선원 셋이 두 팔을 번쩍 들고 만세를 불러요.

- **읽는 글**: 로운이와 시우와 주환이가 말했어요. “만세! 우리도 집에 가자!”
- **함께 올릴 그림(이 순서 그대로)**: ① `r-sailors` → ② `r-ship` → ③ `peterpan-p10b`(같은 크기와 옷)
- **확인**: 3명 · 왼쪽부터 주황 · 하늘 · 남색 · 위로 든 팔 6(손 6) · 다리 6 · 팔이 서로 겹치지 않음 · 웃어도 눈이 가늘고 긺 · 밤 · 칼 없음

```text
STYLE: children's picture-book illustration, soft colored pencil and gouache texture, warm brown outlines, gentle glowing light. Same drawing style as the attached pictures. Every child keeps his OWN face shape.
SQUARE 1:1, 1024x1024.
CAMERA: full-body view. Every head and every foot is completely inside the picture, with empty space above the heads and below the feet.
PLACE AND TIME: On the clean wooden deck of the SHIP: one round wooden ship with ONE mast and ONE big cream sail with plum-purple stripes. No flag, no skull, no cannons. NIGHT, deep navy starry sky, round moon, two warm lanterns. Not daytime.
WHO IS IN THE PICTURE (copy faces, hair and clothes exactly from the attached sheets):
- ORANGE SAILOR: a 6-year-old Korean boy. FACE: round and wide with full cheeks, narrow, gently long dark eyes, softly arched brows, small round nose, ears that stand out a little. HAIR: very dark brown, thick; the bangs are dense and cut short in ONE almost straight line across the forehead. CLOTHES: plain ORANGE long-sleeved sailor shirt, ORANGE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
- SKY-BLUE SAILOR: a 6-year-old Korean boy. FACE: soft full cheeks, eyes like two thin smiling crescents, light brows, the biggest open smile of the three, ears that stand out a little. HAIR: dark brown, a little lighter than the others; the bangs are thin separate strands with skin showing between them. CLOTHES: plain SKY-BLUE long-sleeved sailor shirt, SKY-BLUE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
- NAVY SAILOR: a 6-year-old Korean boy. FACE: slim oval, narrower at the chin, narrow long dark eyes, almost straight brows, ears that stand out clearly, a small calm smile. HAIR: very dark brown and very short; the bangs are choppy and uneven, like little zigzags, high on the forehead. CLOTHES: plain NAVY-BLUE long-sleeved sailor shirt, NAVY-BLUE neck scarf, cream knee-length pants, brown boots. No hat, no glasses, no sword.
FACES: Korean 6-year-old boys, drawn in the same soft colored-pencil style, not a photo. Copy face shape, eyes, brows, ears and bangs from the attached picture of each boy. The eyes stay narrow and gently long, also when they laugh or are surprised. Never big round cartoon eyes. Never swap or mix the faces. Dark hair only, no brown or blond highlights.
PICTURE (LEFT and RIGHT mean the sides of the picture): Three little sailors stand in ONE row on the deck, all the same height, with a wide empty gap between them: ORANGE SAILOR at the LEFT, SKY-BLUE SAILOR in the MIDDLE, NAVY SAILOR at the RIGHT. They cheer “hooray”: each boy raises BOTH of his own arms straight up beside his head, palms open. The six raised hands are all inside the picture and no arm touches or crosses another boy. All six boots stand flat on the deck. ORANGE SAILOR laughs the loudest, SKY-BLUE SAILOR smiles with crescent eyes, NAVY SAILOR smiles happily but calmly. All three look at us. No captain, no other sailors.
COUNT: exactly 3 people (ORANGE SAILOR, SKY-BLUE SAILOR, NAVY SAILOR). Nobody else, also not in the background. Each person has at most 2 arms and 2 hands and 2 legs, joined to the body in the right place. Hidden hands and legs stay fully hidden.
NEVER: extra arms, hands, legs or feet; loose or floating body parts; angry eyebrows on kind faces; changed clothes colors; text, letters, numbers, logos, speech bubbles, borders or frames. The top right corner is only simple natural background, no pasted patch.
```

## 고치기 프롬프트

틀린 그림을 **첫 번째**로, 아래에 적힌 그림을 두 번째로 올려요. 한 번에 한 가지만 고쳐요. `[ ]` 안은 그 아이와 자리에 맞게 바꿔요.

### 눈이 크고 동그래졌어요 / 얼굴이 달라요
- 두 번째로 올릴 그림: ch-roun3 · ch-siwoo3 · ch-juhwan3 가운데 그 아이
```text
Edit the FIRST attached picture. The second picture, if there is one, is only a reference.
WRONG NOW: The eyes and face of the [ORANGE SAILOR] do not match the boy in the second attached picture.
FIX ONLY THIS: Redraw only his face and bangs so he is clearly the boy in the second attached picture: narrow, gently long eyes, the same face shape and the same bangs. Keep his expression and where he looks.
KEEP EXACTLY AS IT IS: every other person, face, pose, hand, color, object, the background, the light, the camera and the drawing style.
SQUARE 1:1, 1024x1024. No text, letters, numbers or logos.
```

### 앞머리가 서로 바뀌었어요
- 두 번째로 올릴 그림: r-sailors
```text
Edit the FIRST attached picture. The second picture, if there is one, is only a reference.
WRONG NOW: The bangs of the [SKY-BLUE SAILOR] look like another boy's bangs.
FIX ONLY THIS: Change only his bangs: [thin separate strands with skin showing between them].
KEEP EXACTLY AS IT IS: every other person, face, pose, hand, color, object, the background, the light, the camera and the drawing style.
SQUARE 1:1, 1024x1024. No text, letters, numbers or logos.
```

### 팔이나 손이 더 있어요
- 두 번째로 올릴 그림: 없음
```text
Edit the FIRST attached picture. The second picture, if there is one, is only a reference.
WRONG NOW: The [NAVY SAILOR] has an extra arm or hand at the [left] side.
FIX ONLY THIS: Remove only that extra arm and hand and paint the background there. He keeps exactly 2 arms and 2 hands.
KEEP EXACTLY AS IT IS: every other person, face, pose, hand, color, object, the background, the light, the camera and the drawing style.
SQUARE 1:1, 1024x1024. No text, letters, numbers or logos.
```

### 옷 색이 달라요
- 두 번째로 올릴 그림: r-sailors
```text
Edit the FIRST attached picture. The second picture, if there is one, is only a reference.
WRONG NOW: The [NAVY SAILOR]'s shirt and scarf have the wrong color.
FIX ONLY THIS: Change only his shirt and scarf to plain [NAVY-BLUE].
KEEP EXACTLY AS IT IS: every other person, face, pose, hand, color, object, the background, the light, the camera and the drawing style.
SQUARE 1:1, 1024x1024. No text, letters, numbers or logos.
```

### 나무통 밖에 선장 손이 있어요
- 두 번째로 올릴 그림: peterpan-p15b
```text
Edit the FIRST attached picture. The second picture, if there is one, is only a reference.
WRONG NOW: A hand or hook of the captain is outside the barrel.
FIX ONLY THIS: Remove it and paint the wooden barrel there. Only his hat, eyes and nose show.
KEEP EXACTLY AS IT IS: every other person, face, pose, hand, color, object, the background, the light, the camera and the drawing style.
SQUARE 1:1, 1024x1024. No text, letters, numbers or logos.
```
