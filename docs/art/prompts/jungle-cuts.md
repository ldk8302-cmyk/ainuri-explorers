# 📗 「정글 속을 걸어요」 중간 그림 49장 — 뮤즈용 프롬프트

> 지금은 그림 한 장에 글이 평균 12화면이에요(다른 명작은 5화면). 중간 그림을 넣으면 **2~4화면마다 그림이 바뀌어요**(14장 → 63장).
> 앱은 미리 준비해 뒀어요. **그림이 온 것부터 하나씩 바뀌고**, 아직 없는 자리에는 지금 그림이 그대로 나와요. 한 번에 다 안 만들어도 돼요.

## 만드는 방법

1. **⭐ 14장부터** 만들어요(쪽마다 1장, 가장 중요한 순간). 나머지는 시간 날 때 이어서 하면 돼요.
2. 상자 안 글을 **통째로** 복사하고, 적힌 그림을 함께 올려요. 그 쪽의 원래 그림(`jungle-pNN`)은 **장소와 화풍**을, 캐릭터 그림(`ch-…`)은 **얼굴**을 맞추는 데 써요. 올릴 수 있는 장수가 모자라면 캐릭터 그림을 먼저 넣어요.
   - 원래 그림: `public/art/tales/jungle/` 폴더
3. 뮤즈가 사람 수를 자주 틀려서, 중간 그림은 대부분 **1~3명만 크게** 나와요. 일곱 명이 다 나오는 그림에는 `ch-all7`을 올려요.
4. 저장 이름은 제목 옆 이름 그대로(예: `jungle-p01b.png`). 만든 만큼만 보내 주시면 Claude가 다듬어서 넣어요.
5. **확인할 것**: 글자가 없나요? 오른쪽 위 모서리가 비어 있나요? 적힌 친구만 나오나요? 옷 색이 맞나요?

## 한눈에 보기

`원래`는 이미 있는 그림이에요.

| 쪽 | 그림이 바뀌는 순서(괄호는 그 그림에서 읽는 글 수) |
|---|---|
| 1. 작은 초록 문 | b(2) → 원래(4) → c(2) → ⭐d(3) |
| 2. 가방에 뭐가 있어? | b(3) → c(2) → d(3) → ⭐e(3) → 원래(3) |
| 3. 정글 속을 걸어요 | 원래(3) → ⭐b(3) → c(4) |
| 4. 이게 무슨 소리지? | b(3) → 원래(4) → ⭐c(3) → 원래(1) |
| 5. 개구리와 폴짝폴짝 | b(3) → c(2) → ⭐d(4) → e(2) → 원래(2) |
| 6. 아기 코끼리와 쿵쿵쿵 | b(4) → ⭐c(2) → d(3) → 원래(3) → e(2) |
| 7. 아야! 내 무릎! | b(2) → ⭐c(4) → d(3) → e(4) → f(1) → 원래(2) |
| 8. 길을 잃었어요 | b(3) → ⭐c(3) → 원래(3) → d(2) |
| 9. 쉿! 커다란 발자국 | ⭐b(4) → 원래(3) → c(3) → d(2) |
| 10. 깜깜한 동굴 | ⭐b(3) → c(2) → d(5) → 원래(1) |
| 11. 호랑이다! | b(3) → ⭐c(2) → d(2) → 원래(2) → e(2) → f(2) |
| 12. 같이 먹자! | b(2) → 원래(2) → ⭐c(2) → d(3) → e(3) |
| 13. 다 함께 걸어요 | b(2) → ⭐c(3) → d(4) → e(3) → 원래(1) |
| 14. 내일 또 만나! | b(3) → 원래(2) → ⭐c(2) → d(3) |

## 1쪽. 작은 초록 문

### 놀이터에서 신나게 노는 일곱 친구(문은 아직 안 보여요) — `jungle-p01b.png`

함께 올릴 그림: `jungle-p01` · `ch-all7`  
이 그림에서 읽는 글: 햇살이 좋은 날이에요. / 일곱 친구가 놀이터에서 놀고 있어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p01 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-all7 (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Hayul: the child from the attached reference sheet ch-all7 (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-all7 (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Somin: the child from the attached reference sheet ch-all7 (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", a sunny playground in the morning. Roun slides down the slide with both arms up; Chaebin and Jia ride the two swings; Hayul, Somin, Juhwan and Siwoo play in the sandbox in front, laughing. A tall leafy hedge is far in the background; NO door is visible yet.
[CHECK] Count the children: exactly seven children (Chaebin in yellow, Hayul in sky blue, Jia in pink, Somin in orange, Roun in red, Juhwan in mint-and-white stripes, Siwoo in lavender), no other children. No animals. No text anywhere.
```

### 로운이가 문손잡이를 잡고, 시우가 옆에서 궁금해하는 모습 — `jungle-p01c.png`

함께 올릴 그림: `jungle-p01` · `ch-roun` · `ch-siwoo`  
이 그림에서 읽는 글: 로운: “우리 열어 보자!” / 시우: “문 뒤에 뭐가 있을까?”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p01 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", in front of the small arched soft-green wooden door in the leafy hedge. The door is still closed. Roun holds the round door knob with one hand and looks back with an excited grin. Siwoo, right next to Roun, hugs a small brown teddy bear and tilts the head, curious and a little nervous.
[CHECK] Count the children: exactly two children (Roun in red, Siwoo in lavender), no other children. No animals. No text anywhere.
```

### ⭐ 문이 활짝 열리고 커다란 정글이 보여요. 친구들은 뒷모습 — `jungle-p01d.png`

함께 올릴 그림: `jungle-p01` · `ch-all7`  
이 그림에서 읽는 글: 끼이익! 문이 열렸어요. / 문 뒤에는 커다란 초록 정글이 있었어요. / 모두: “우아!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p01 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-all7 (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Hayul: the child from the attached reference sheet ch-all7 (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-all7 (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Somin: the child from the attached reference sheet ch-all7 (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", seen from behind the children: the small arched green door is wide open, and through it a huge glowing green jungle with giant leaves, tall trees, hanging vines and warm sunbeams is revealed. The seven children stand in front of the doorway with their backs or side faces to us, arms raised in wonder.
[CHECK] Count the children: exactly seven children (Chaebin in yellow, Hayul in sky blue, Jia in pink, Somin in orange, Roun in red, Juhwan in mint-and-white stripes, Siwoo in lavender), no other children. No animals. No text anywhere.
```

## 2쪽. 가방에 뭐가 있어?

### 채빈이가 가방에서 지도를 꺼내 펼쳐 보여요 — `jungle-p02b.png`

함께 올릴 그림: `jungle-p02` · `ch-chaebin`  
이 그림에서 읽는 글: 친구들은 가방을 열어 보았어요. / 채빈: “다들 가방에 뭐가 있어?” / 채빈: “나는 지도가 있어.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p02 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-chaebin (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[SCENE] Picture book "A Walk in the Jungle", just inside the jungle, sitting on mossy ground among giant leaves. Chaebin sits with an open yellow backpack and proudly unfolds a paper map with only drawn paths and a tree on it (no writing).
[CHECK] Count the children: exactly one child (Chaebin in yellow), no other children. No animals. No text anywhere.
```

### 하율이는 돋보기를 눈에 대고, 지아는 반창고를 보여 줘요 — `jungle-p02c.png`

함께 올릴 그림: `jungle-p02` · `ch-hayul` · `ch-jia`  
이 그림에서 읽는 글: 하율: “나는 돋보기가 있어.” / 지아: “나는 반창고가 있어.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p02 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Hayul: the child from the attached reference sheet ch-hayul (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[SCENE] Picture book "A Walk in the Jungle", just inside the jungle on mossy ground. Hayul holds a round magnifying glass in front of one eye, so that eye looks funny and big. Jia, beside Hayul, opens the white heart pouch and shows three small pink bandages on an open palm.
[CHECK] Count the children: exactly two children (Hayul in sky blue, Jia in pink), no other children. No animals. No text anywhere.
```

### 소민이 도시락 · 로운이 손전등 · 시우 곰 인형 — `jungle-p02d.png`

함께 올릴 그림: `jungle-p02` · `ch-somin` · `ch-roun` · `ch-siwoo`  
이 그림에서 읽는 글: 소민: “나는 김밥이랑 딸기가 있어.” / 로운: “나는 손전등이 있어.” / 시우: “나는 곰 인형이 있어.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p02 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", just inside the jungle on mossy ground. Left to right: Somin opens an orange lunch box full of gimbap rolls and strawberries; Roun holds up a yellow flashlight; Siwoo hugs a small brown teddy bear, cheek against it.
[CHECK] Count the children: exactly three children (Somin in orange, Roun in red, Siwoo in lavender), no other children. No animals. No text anywhere.
```

### ⭐ 주환이 과자 봉지가 텅 비었어요. 소민이가 놀라요 — `jungle-p02e.png`

함께 올릴 그림: `jungle-p02` · `ch-juhwan` · `ch-somin`  
이 그림에서 읽는 글: 주환: “나는 과자가 있어. 어? 없네!” / 소민: “과자가 어디 갔어?” / 주환: “내가 다 먹었어!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p02 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[SCENE] Picture book "A Walk in the Jungle", just inside the jungle on mossy ground. Juhwan holds a plain EMPTY snack bag upside down; only a few crumbs fall out. Juhwan has crumbs around the mouth and a sheepish grin. Somin sits beside, looking at the empty bag with a surprised open mouth.
[CHECK] Count the children: exactly two children (Juhwan in mint-and-white stripes, Somin in orange), no other children. No animals. No text anywhere.
```

## 3쪽. 정글 속을 걸어요

### ⭐ 파란 나비가 지아 손끝 가까이 날아와요 — `jungle-p03b.png`

함께 올릴 그림: `jungle-p03` · `ch-jia` · `ch-hayul` · `ch-roun`  
이 그림에서 읽는 글: 지아: “저기 봐! 파란 나비야!” / 하율: “정말 예쁘다!” / 로운: “나비야, 안녕!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p03 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Hayul: the child from the attached reference sheet ch-hayul (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[SCENE] Picture book "A Walk in the Jungle", on the sunny jungle path. One large, beautiful blue butterfly flutters just above Jia's raised finger. Jia looks at it with shining eyes. Hayul clasps both hands in delight and Roun waves hello to the butterfly.
[CHECK] Count the children: exactly three children (Jia in pink, Hayul in sky blue, Roun in red), no other children. No animals except the one blue butterfly. No text anywhere.
```

### 배고픈 주환이를 소민이가 달래요 — `jungle-p03c.png`

함께 올릴 그림: `jungle-p03` · `ch-juhwan` · `ch-somin`  
이 그림에서 읽는 글: 주환: “나 배고파.” / 소민: “벌써? 방금 과자 먹었잖아!” / 주환: “그래도 배고파.” / 소민: “조금만 기다려. 이따가 같이 먹자.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p03 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[SCENE] Picture book "A Walk in the Jungle", on the jungle path. Juhwan rubs a hungry tummy with both hands and makes a droopy, funny face. Somin hugs the lunch box, wrapped in a red-and-white checked cloth, and smiles kindly with one hand on Juhwan's shoulder.
[CHECK] Count the children: exactly two children (Juhwan in mint-and-white stripes, Somin in orange), no other children. No animals. No text anywhere.
```

## 4쪽. 이게 무슨 소리지?

### 걷다가 우뚝! 모두 귀를 기울여요 — `jungle-p04b.png`

함께 올릴 그림: `jungle-p04` · `ch-all7`  
이 그림에서 읽는 글: 그때 이상한 소리가 들렸어요. / 꾸르르르릉! / 친구들은 걸음을 멈추었어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p04 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-all7 (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Hayul: the child from the attached reference sheet ch-all7 (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-all7 (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Somin: the child from the attached reference sheet ch-all7 (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", a shadowy part of the jungle path. The seven children have suddenly frozen in the middle of a step, in a line, eyes wide. Several of them cup a hand behind an ear to listen. A few big leaves tremble on the left side. Funny and curious, not scary.
[CHECK] Count the children: exactly seven children (Chaebin in yellow, Hayul in sky blue, Jia in pink, Somin in orange, Roun in red, Juhwan in mint-and-white stripes, Siwoo in lavender), no other children. No animals. No text anywhere.
```

### ⭐ 지아가 무서워하는 시우 손을 잡아 줘요 — `jungle-p04c.png`

함께 올릴 그림: `jungle-p04` · `ch-jia` · `ch-siwoo`  
이 그림에서 읽는 글: 시우: “나 조금 무서워.” / 지아: “괜찮아. 내 손 잡아.” / 시우: “고마워, 지아야.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p04 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", a shadowy part of the jungle path with one soft sunbeam falling on the two children. Jia holds Siwoo's hand and smiles warmly. Siwoo hugs a small brown teddy bear with the other arm and looks at Jia, a little teary but relieved. The joined hands are clearly visible in the center.
[CHECK] Count the children: exactly two children (Jia in pink, Siwoo in lavender), no other children. No animals. No text anywhere.
```

## 5쪽. 개구리와 폴짝폴짝

### 시냇가 돌 위에 앉은 개구리와 주환이의 인사 — `jungle-p05b.png`

함께 올릴 그림: `jungle-p05` · `ch-juhwan` · `ch-frog`  
이 그림에서 읽는 글: 친구들은 시냇물에 왔어요. / 초록 개구리가 돌 위에 앉아 있어요. / 주환: “안녕, 개구리야! 네가 꾸르르릉 했어?”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p05 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Frog: a small, round frog in soft leaf green with a pale yellow belly, big round eyes on top of the head, a wide friendly smile, sitting with front feet together.
[SCENE] Picture book "A Walk in the Jungle", a clear little stream with flat round stones. The frog sits on a big mossy stone at the right, a bit lower than the top of the picture. Juhwan squats at the edge of the bank at the left and waves hello to the frog.
[CHECK] Count the children: exactly one child (Juhwan in mint-and-white stripes), no other children. Animals: exactly one frog, no other animals. No text anywhere.
```

### 개구리가 ‘나처럼 뛰어 봐!’ 하고 높이 뛰어요 — `jungle-p05c.png`

함께 올릴 그림: `jungle-p05` · `ch-frog`  
이 그림에서 읽는 글: 개구리: “아니. 나는 개굴개굴 해.” / 개구리: “나처럼 뛰어 봐!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p05 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Frog: a small, round frog in soft leaf green with a pale yellow belly, big round eyes on top of the head, a wide friendly smile, sitting with front feet together.
[SCENE] Picture book "A Walk in the Jungle", a clear little stream with flat round stones. The frog alone, in the middle of a big happy jump above the stream, arms and legs stretched out, water drops sparkling below. No children in this picture.
[CHECK] There are no children in this picture. Animals: exactly one frog, no other animals. No text anywhere.
```

### ⭐ 로운이가 먼저 폴짝! 소민이가 다음 차례를 기다려요 — `jungle-p05d.png`

함께 올릴 그림: `jungle-p05` · `ch-roun` · `ch-somin` · `ch-frog`  
이 그림에서 읽는 글: 정글 속을 뛰어요. 폴짝, 폴짝, 폴짝! / 친구랑 같이 뛰어요. 폴짝, 폴짝, 폴짝! / 로운: “내가 먼저 할래!” / 소민: “다음은 내 차례야!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p05 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Frog: a small, round frog in soft leaf green with a pale yellow belly, big round eyes on top of the head, a wide friendly smile, sitting with front feet together.
[SCENE] Picture book "A Walk in the Jungle", a clear little stream with a row of flat round stepping stones. Roun is in the air between two stones, both arms up, laughing. Somin stands on the bank behind, knees bent, ready to jump next. The frog hops along on a stone ahead of Roun.
[CHECK] Count the children: exactly two children (Roun in red, Somin in orange), no other children. Animals: exactly one frog, no other animals. No text anywhere.
```

### 시우가 돌 앞에서 망설이고, 채빈이가 기다려 줘요 — `jungle-p05e.png`

함께 올릴 그림: `jungle-p05` · `ch-siwoo` · `ch-chaebin`  
이 그림에서 읽는 글: 시우: “기다려 줘!” / 채빈: “기다릴게. 천천히 와.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p05 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-chaebin (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[SCENE] Picture book "A Walk in the Jungle", at the edge of a clear little stream with flat round stepping stones. Siwoo stands at the edge, hugging a small brown teddy bear, looking down at the first stone, unsure. Chaebin stands on that stone, turned back toward Siwoo with a patient smile and an open hand reaching out.
[CHECK] Count the children: exactly two children (Siwoo in lavender, Chaebin in yellow), no other children. No animals. No text anywhere.
```

## 6쪽. 아기 코끼리와 쿵쿵쿵

### 진흙에서 노는 아기 코끼리가 하율이를 불러요 — `jungle-p06b.png`

함께 올릴 그림: `jungle-p06` · `ch-hayul` · `ch-elephant`  
이 그림에서 읽는 글: 이번에는 진흙 길이에요. / 아기 코끼리가 진흙에서 놀고 있어요. / 아기 코끼리: “안녕! 같이 놀래?” / 하율: “응, 좋아!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p06 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Hayul: the child from the attached reference sheet ch-hayul (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Baby elephant: a chubby baby elephant in soft blue-grey, big floppy ears with pink insides, a short curly trunk, a little tuft of hair on the head, round friendly eyes.
[SCENE] Picture book "A Walk in the Jungle", a muddy jungle path with puddles. The baby elephant sits in a mud puddle, muddy and cheerful, one front foot up as if saying hi. Hayul leans forward with hands on knees, smiling happily at the elephant.
[CHECK] Count the children: exactly one child (Hayul in sky blue), no other children. Animals: exactly one baby elephant, no other animals. No text anywhere.
```

### ⭐ 코끼리와 친구들이 진흙을 쿵쿵쿵 밟아요 — `jungle-p06c.png`

함께 올릴 그림: `jungle-p06` · `ch-hayul` · `ch-roun` · `ch-juhwan` · `ch-somin` · `ch-elephant`  
이 그림에서 읽는 글: 정글 속을 쿵쿵 걸어요. 쿵, 쿵, 쿵! / 친구랑 같이 걸어요. 쿵, 쿵, 쿵!

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p06 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Hayul: the child from the attached reference sheet ch-hayul (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Baby elephant: a chubby baby elephant in soft blue-grey, big floppy ears with pink insides, a short curly trunk, a little tuft of hair on the head, round friendly eyes.
[SCENE] Picture book "A Walk in the Jungle", a muddy jungle path with puddles. The baby elephant in the middle and four children, two on each side, march with one knee lifted high, stomping in the mud. Mud splashes up in round drops. Everyone laughs.
[CHECK] Count the children: exactly four children (Hayul in sky blue, Roun in red, Juhwan in mint-and-white stripes, Somin in orange), no other children. Animals: exactly one baby elephant, no other animals. No text anywhere.
```

### 진흙투성이 신발의 소민이 · 주환이, 볼에 진흙 묻은 로운이 — `jungle-p06d.png`

함께 올릴 그림: `jungle-p06` · `ch-somin` · `ch-juhwan` · `ch-roun`  
이 그림에서 읽는 글: 소민: “어떡해! 내 신발이 더러워졌어.” / 주환: “내 신발도 그래!” / 로운: “나 좀 봐! 얼굴에도 진흙이 묻었어!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p06 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[SCENE] Picture book "A Walk in the Jungle", a muddy jungle path. Whole bodies visible. Somin lifts one very muddy sneaker and looks at it with a surprised face; Juhwan points at both of Juhwan's own muddy sneakers; Roun, in the middle, laughs and points at a big mud spot on Roun's own cheek.
[CHECK] Count the children: exactly three children (Somin in orange, Juhwan in mint-and-white stripes, Roun in red), no other children. No animals. No text anywhere.
```

### 깨끗해진 지아가 코끼리를 안아 주고, 코끼리는 뿌우! — `jungle-p06e.png`

함께 올릴 그림: `jungle-p06` · `ch-jia` · `ch-elephant`  
이 그림에서 읽는 글: 지아: “고마워, 코끼리야. 네가 꾸르르릉 했어?” / 아기 코끼리: “아니. 나는 뿌우 해.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p06 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Baby elephant: a chubby baby elephant in soft blue-grey, big floppy ears with pink insides, a short curly trunk, a little tuft of hair on the head, round friendly eyes.
[SCENE] Picture book "A Walk in the Jungle", a sunny puddly jungle path, a few water drops still sparkling in the air. Jia gently hugs the baby elephant's neck. The elephant lifts its short trunk high in a happy toot, eyes closed with joy.
[CHECK] Count the children: exactly one child (Jia in pink), no other children. Animals: exactly one baby elephant, no other animals. No text anywhere.
```

## 7쪽. 아야! 내 무릎!

### 로운이가 빨리 달리고 채빈이가 걱정해요 — `jungle-p07b.png`

함께 올릴 그림: `jungle-p07` · `ch-roun` · `ch-chaebin`  
이 그림에서 읽는 글: 로운이가 빨리 달려요. / 채빈: “로운아, 조심해!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p07 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-chaebin (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[SCENE] Picture book "A Walk in the Jungle", a sunny jungle clearing. Roun runs very fast from left to right in the front, arms out, laughing, not looking at a small tree root on the ground ahead. Chaebin, behind on the left, reaches out one hand with a worried face.
[CHECK] Count the children: exactly two children (Roun in red, Chaebin in yellow), no other children. No animals. No text anywhere.
```

### ⭐ 넘어진 로운이, 달려온 지아 — `jungle-p07c.png`

함께 올릴 그림: `jungle-p07` · `ch-roun` · `ch-jia`  
이 그림에서 읽는 글: 쿵! 로운이가 넘어졌어요. / 로운: “아야! 내 무릎!” / 지아: “괜찮아?” / 로운: “조금 아파.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p07 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[SCENE] Picture book "A Walk in the Jungle", a sunny jungle clearing. Whole bodies visible. Roun sits on the grass holding one knee with both hands, a small tear in one eye; the knee is only a little pink (no blood). Jia crouches beside with a caring, worried face. There is no bandage on the knee yet.
[CHECK] Count the children: exactly two children (Roun in red, Jia in pink), no other children. No animals. No text anywhere.
```

### 지아는 반창고를 붙이고, 주환이는 손을 내밀어요 — `jungle-p07d.png`

함께 올릴 그림: `jungle-p07` · `ch-jia` · `ch-roun` · `ch-juhwan`  
이 그림에서 읽는 글: 지아: “내가 반창고를 붙여 줄게.” / 주환: “내가 일으켜 줄게.” / 로운: “고마워. 이제 괜찮아.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p07 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[SCENE] Picture book "A Walk in the Jungle", a sunny jungle clearing. Whole bodies visible. Roun sits on the grass in the middle, starting to smile. Jia kneels on the left and carefully puts a small pink bandage on Roun's knee. Juhwan stands on the right, bending down and holding out one hand to help Roun up. No monkey in this picture.
[CHECK] Count the children: exactly three children (Jia in pink, Roun in red, Juhwan in mint-and-white stripes), no other children. No animals. No text anywhere.
```

### 원숭이가 나무에서 내려와 ‘나도 하나 줘!’ — `jungle-p07e.png`

함께 올릴 그림: `jungle-p07` · `ch-jia` · `ch-monkey`  
이 그림에서 읽는 글: 그때 원숭이가 나무에서 내려왔어요. / 원숭이: “나도 하나 줘!” / 지아: “너도 다쳤어?” / 원숭이: “아니. 그냥 예뻐서!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p07 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Monkey: a small brown monkey with a cream-colored face and belly, big ears, a long curly tail, a cheeky grin.
[SCENE] Picture book "A Walk in the Jungle", a sunny jungle clearing. The monkey hangs by its tail from a low branch at the upper left, both hands held out as if asking for something, big hopeful eyes. The monkey has NO bandage. Jia looks up at the monkey, surprised, holding one small pink bandage.
[CHECK] Count the children: exactly one child (Jia in pink), no other children. Animals: exactly one monkey, no other animals. No text anywhere.
```

### 지아가 원숭이 코에 반창고를 붙여 줘요 — `jungle-p07f.png`

함께 올릴 그림: `jungle-p07` · `ch-jia` · `ch-monkey`  
이 그림에서 읽는 글: 지아는 원숭이 코에 반창고를 붙여 주었어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p07 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Monkey: a small brown monkey with a cream-colored face and belly, big ears, a long curly tail, a cheeky grin.
[SCENE] Picture book "A Walk in the Jungle", a sunny jungle clearing. The monkey sits on a mossy stump at the left, eyes squeezed shut in happy excitement. Jia, facing the monkey, gently sticks one small pink bandage on the monkey's nose with both hands.
[CHECK] Count the children: exactly one child (Jia in pink), no other children. Animals: exactly one monkey, no other animals. No text anywhere.
```

## 8쪽. 길을 잃었어요

### 두 갈래 길 앞에서 갸우뚱하는 채빈이와 소민이 — `jungle-p08b.png`

함께 올릴 그림: `jungle-p08` · `ch-chaebin` · `ch-somin`  
이 그림에서 읽는 글: 길이 두 개로 나뉘었어요. / 소민: “어느 쪽이야?” / 채빈: “음, 잘 모르겠어. 우리 길을 잃었나 봐.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p08 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-chaebin (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[SCENE] Picture book "A Walk in the Jungle", a fork in the jungle path: one path goes left and one goes right around a big tree. Chaebin and Somin stand in front of the fork. Somin points left with one hand and right with the other, puzzled. Chaebin looks at the paper map (only drawn paths and a tree, no writing), tilting the head.
[CHECK] Count the children: exactly two children (Chaebin in yellow, Somin in orange), no other children. No animals. No text anywhere.
```

### ⭐ 하율이가 거꾸로 든 지도를 알려 줘요 — `jungle-p08c.png`

함께 올릴 그림: `jungle-p08` · `ch-chaebin` · `ch-hayul` · `ch-somin`  
이 그림에서 읽는 글: 하율: “채빈아, 지도가 거꾸로야!” / 채빈: “어머! 미안해, 얘들아.” / 소민: “괜찮아. 그럴 수 있어.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p08 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-chaebin (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Hayul: the child from the attached reference sheet ch-hayul (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[SCENE] Picture book "A Walk in the Jungle", on the jungle path in front of a big tree. Chaebin, in the middle, holds a paper map UPSIDE DOWN (the drawn tree on it points down, no writing) and covers the mouth with one hand, embarrassed. Hayul, on the left, points at the map with a big smile. Somin, on the right, kindly pats Chaebin's shoulder. No parrot in this picture.
[CHECK] Count the children: exactly three children (Chaebin in yellow, Hayul in sky blue, Somin in orange), no other children. No animals. No text anywhere.
```

### 지도를 바로 든 채빈이가 ‘이쪽이야!’ — `jungle-p08d.png`

함께 올릴 그림: `jungle-p08` · `ch-chaebin`  
이 그림에서 읽는 글: 채빈이는 지도를 바로 들었어요. / 채빈: “이제 알겠어. 이쪽이야!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p08 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-chaebin (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[SCENE] Picture book "A Walk in the Jungle", a fork in the jungle path. Chaebin stands tall, holding the paper map the RIGHT way up (the drawn tree on it points up, no writing) in one hand, and points confidently along the sunny path on the left with the other hand, a bright proud smile.
[CHECK] Count the children: exactly one child (Chaebin in yellow), no other children. No animals. No text anywhere.
```

## 9쪽. 쉿! 커다란 발자국

### ⭐ 돋보기로 발자국을 보는 하율이, 손을 대 보는 주환이 — `jungle-p09b.png`

함께 올릴 그림: `jungle-p09` · `ch-hayul` · `ch-juhwan`  
이 그림에서 읽는 글: 하율이가 돋보기로 땅을 보았어요. / 하율: “이것 봐! 커다란 발자국이야!” / 주환: “내 손보다 더 커!” / 로운: “누구 발자국일까?”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p09 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Hayul: the child from the attached reference sheet ch-hayul (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[SCENE] Picture book "A Walk in the Jungle", a quiet shady part of the jungle, looking slightly down. In the soft mud in the center there is ONE huge round paw print (four toe pads, no claws). Hayul crouches on the left and looks at it through a round magnifying glass. Juhwan crouches on the right and holds one open hand above the print; the print is much bigger than the hand. No sloth in this picture.
[CHECK] Count the children: exactly two children (Hayul in sky blue, Juhwan in mint-and-white stripes), no other children. No animals. No text anywhere.
```

### 잠든 나무늘보와 소곤소곤 인사하는 시우 — `jungle-p09c.png`

함께 올릴 그림: `jungle-p09` · `ch-siwoo` · `ch-somin` · `ch-sloth`  
이 그림에서 읽는 글: 시우: “잘 자, 나무늘보야.” / 나무늘보: “고… 마… 워….” / 소민: “나무늘보는 정말 느리다.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p09 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Sloth: a sleepy sloth with sandy-brown fur, a cream face with soft dark-brown eye patches, a gentle sleepy smile, long arms with three soft rounded claws (not sharp).
[SCENE] Picture book "A Walk in the Jungle", a quiet shady part of the jungle. The sloth hangs from a low branch at the upper left, one eye half open, with a slow, sleepy smile. Siwoo, hugging a small brown teddy bear, looks up and waves a tiny quiet wave. Somin stands behind Siwoo with a hand over the mouth, holding in a giggle.
[CHECK] Count the children: exactly two children (Siwoo in lavender, Somin in orange), no other children. Animals: exactly one sloth, no other animals. No text anywhere.
```

### 나무늘보가 천천히 손을 흔들 때 친구들은 벌써 저 멀리 — `jungle-p09d.png`

함께 올릴 그림: `jungle-p09` · `ch-all7` · `ch-sloth`  
이 그림에서 읽는 글: 나무늘보: “안… 녕….” / 하율: “우리는 벌써 다 지나갔는데!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p09 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-all7 (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Hayul: the child from the attached reference sheet ch-all7 (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-all7 (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Somin: the child from the attached reference sheet ch-all7 (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[CHARACTER] Sloth: a sleepy sloth with sandy-brown fur, a cream face with soft dark-brown eye patches, a gentle sleepy smile, long arms with three soft rounded claws (not sharp).
[SCENE] Picture book "A Walk in the Jungle", a quiet shady part of the jungle. In the front on the left, the sloth, large, hangs from a branch and very slowly lifts one arm to wave goodbye. Far away down the winding path in the center, the seven children are already tiny, walking away, seen from behind. Funny contrast between the big slow sloth and the tiny children.
[CHECK] Count the children: exactly seven children (Chaebin in yellow, Hayul in sky blue, Jia in pink, Somin in orange, Roun in red, Juhwan in mint-and-white stripes, Siwoo in lavender), no other children. Animals: exactly one sloth, no other animals. No text anywhere.
```

## 10쪽. 깜깜한 동굴

### ⭐ 발자국이 커다란 동굴 앞에서 끝나요. 아주 작은 친구들 — `jungle-p10b.png`

함께 올릴 그림: `jungle-p10` · `ch-all7`  
이 그림에서 읽는 글: 발자국은 동굴 앞에서 끝났어요. / 꾸르르릉! 꾸르르르릉! / 소리가 아주 커졌어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Very wide view: the cave is huge and the children are small, whole bodies visible in the lower third. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p10 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-all7 (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Hayul: the child from the attached reference sheet ch-all7 (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-all7 (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Somin: the child from the attached reference sheet ch-all7 (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", late afternoon. A line of big round paw prints leads across the path to a huge rocky cave covered with vines; inside is dark navy-purple shadow (not black). A few small leaves blow out of the cave opening. The seven small children stand at the lower left, huddled together, looking up at the cave. The flashlight is off.
[CHECK] Count the children: exactly seven children (Chaebin in yellow, Hayul in sky blue, Jia in pink, Somin in orange, Roun in red, Juhwan in mint-and-white stripes, Siwoo in lavender), no other children. No animals. No text anywhere.
```

### 동굴을 가리키는 주환이, 곰 인형을 꼭 안은 시우 — `jungle-p10c.png`

함께 올릴 그림: `jungle-p10` · `ch-juhwan` · `ch-siwoo`  
이 그림에서 읽는 글: 주환: “소리가 여기서 나!” / 시우: “너무 깜깜해.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p10 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", late afternoon, right beside the dark navy-purple cave opening with hanging vines. Juhwan points into the cave with wide eyes. Siwoo hugs a small brown teddy bear tightly and peeks in from behind Juhwan's shoulder, nervous.
[CHECK] Count the children: exactly two children (Juhwan in mint-and-white stripes, Siwoo in lavender), no other children. No animals. No text anywhere.
```

### 모두 손을 잡고 하나, 둘, 셋! (손전등은 아직 꺼져 있어요) — `jungle-p10d.png`

함께 올릴 그림: `jungle-p10` · `ch-all7`  
이 그림에서 읽는 글: 로운: “걱정하지 마. 나는 손전등이 있어.” / 채빈: “우리 꼭 붙어 있자.” / 지아: “다 같이 손잡자.” / 소민: “준비됐어?” / 모두: “하나, 둘, 셋!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p10 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-all7 (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Hayul: the child from the attached reference sheet ch-all7 (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-all7 (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Somin: the child from the attached reference sheet ch-all7 (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", late afternoon, in front of the rocky cave with vines. The seven children stand in a row facing us, all holding hands in a chain, with brave, determined smiles. Roun, at the right end, holds up a yellow flashlight that is still switched OFF (no light beam).
[CHECK] Count the children: exactly seven children (Chaebin in yellow, Hayul in sky blue, Jia in pink, Somin in orange, Roun in red, Juhwan in mint-and-white stripes, Siwoo in lavender), no other children. No animals. No text anywhere.
```

## 11쪽. 호랑이다!

### 손전등 불빛 속 호랑이! 깜짝 놀란 친구들 — `jungle-p11b.png`

함께 올릴 그림: `jungle-p11` · `ch-all7` · `ch-tiger`  
이 그림에서 읽는 글: 동굴 안에 커다란 호랑이가 있었어요! / 모두: “호랑이다!” / 친구들은 깜짝 놀라 뒤로 물러났어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p11 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-all7 (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Hayul: the child from the attached reference sheet ch-all7 (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-all7 (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Somin: the child from the attached reference sheet ch-all7 (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-all7 (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[SCENE] Picture book "A Walk in the Jungle", inside a cave lit by a warm flashlight beam. On the right, the big cuddly tiger sits in the light, just as surprised as the children, round eyes wide open. On the left the seven children jump back in a comical way, hands up, mouths open, clinging to each other. Roun holds the flashlight. Funny, not scary.
[CHECK] Count the children: exactly seven children (Chaebin in yellow, Hayul in sky blue, Jia in pink, Somin in orange, Roun in red, Juhwan in mint-and-white stripes, Siwoo in lavender), no other children. Animals: exactly one tiger, no other animals. No text anywhere.
```

### ⭐ 호랑이가 눈물을 똑 떨어뜨려요 — `jungle-p11c.png`

함께 올릴 그림: `jungle-p11` · `ch-tiger`  
이 그림에서 읽는 글: 호랑이: “가지 마. 나는 너희를 해치지 않아.” / 호랑이 눈에서 눈물이 똑 떨어졌어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p11 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[SCENE] Picture book "A Walk in the Jungle", inside a cave in warm soft light. The tiger alone, sitting, ears down, one paw reaching out a little as if saying please don't go. One big shiny tear rolls down its cheek. Sad and gentle, not scary at all. No children in this picture.
[CHECK] There are no children in this picture. Animals: exactly one tiger, no other animals. No text anywhere.
```

### 시우가 곰 인형을 꼭 안고 용기 내어 한 걸음 — `jungle-p11d.png`

함께 올릴 그림: `jungle-p11` · `ch-siwoo`  
이 그림에서 읽는 글: 시우는 곰 인형을 꼭 안았어요. / 그리고 앞으로 한 걸음 나갔어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p11 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[SCENE] Picture book "A Walk in the Jungle", inside a cave in warm soft light. Whole body visible. Siwoo alone, hugging a small brown teddy bear tightly with both arms, takes one careful step forward toward the left. The face is a little scared but brave and kind. The warm light makes a soft glow around Siwoo.
[CHECK] Count the children: exactly one child (Siwoo in lavender), no other children. No animals. No text anywhere.
```

### 호랑이 배에서 꾸르르릉! 하율이가 알아챘어요 — `jungle-p11e.png`

함께 올릴 그림: `jungle-p11` · `ch-hayul` · `ch-tiger`  
이 그림에서 읽는 글: 꾸르르르릉! / 하율: “알았다! 네 배에서 나는 소리구나!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p11 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Hayul: the child from the attached reference sheet ch-hayul (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[SCENE] Picture book "A Walk in the Jungle", inside a cave in warm soft light. The tiger sits holding its round tummy with both paws and looks down at it, surprised; a few soft curved lines around the tummy show that it is rumbling (no letters). Hayul raises one finger with a bright 'I know!' face.
[CHECK] Count the children: exactly one child (Hayul in sky blue), no other children. Animals: exactly one tiger, no other animals. No text anywhere.
```

### 부끄러운 호랑이와 배를 통통 두드리는 주환이 — `jungle-p11f.png`

함께 올릴 그림: `jungle-p11` · `ch-juhwan` · `ch-tiger`  
이 그림에서 읽는 글: 호랑이: “응. 부끄러워.” / 주환: “괜찮아. 내 배도 매일 그래!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p11 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[SCENE] Picture book "A Walk in the Jungle", inside a cave in warm soft light. The tiger covers its blushing cheeks with both paws, shy and smiling a little. Juhwan stands beside the tiger, patting Juhwan's own tummy with a big friendly laugh.
[CHECK] Count the children: exactly one child (Juhwan in mint-and-white stripes), no other children. Animals: exactly one tiger, no other animals. No text anywhere.
```

## 12쪽. 같이 먹자!

### 소민이가 도시락을 활짝 열어요 — `jungle-p12b.png`

함께 올릴 그림: `jungle-p12` · `ch-somin` · `ch-tiger`  
이 그림에서 읽는 글: 소민이가 도시락을 열었어요. / 소민: “우리 같이 먹자!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p12 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[SCENE] Picture book "A Walk in the Jungle", a red-and-white checked picnic cloth on the grass in front of the cave, golden afternoon light. Somin opens an orange lunch box full of neat gimbap rolls and red strawberries. The tiger leans in from the left, eyes sparkling, both paws together.
[CHECK] Count the children: exactly one child (Somin in orange), no other children. Animals: exactly one tiger, no other animals. No text anywhere.
```

### ⭐ 지아가 준 딸기를 호랑이가 냠냠 — `jungle-p12c.png`

함께 올릴 그림: `jungle-p12` · `ch-jia` · `ch-tiger`  
이 그림에서 읽는 글: 지아: “딸기도 먹어 볼래?” / 호랑이: “응! 나는 딸기가 좋아!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p12 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[SCENE] Picture book "A Walk in the Jungle", a red-and-white checked picnic cloth in front of the cave, golden afternoon light. Jia holds out one big red strawberry to the tiger. The tiger has round full cheeks and a tiny bit of strawberry juice on its muzzle, eyes shining with happiness.
[CHECK] Count the children: exactly one child (Jia in pink), no other children. Animals: exactly one tiger, no other animals. No text anywhere.
```

### 소민이와 주환이가 김밥을 나누고, 로운이도 냠냠 — `jungle-p12d.png`

함께 올릴 그림: `jungle-p12` · `ch-somin` · `ch-juhwan` · `ch-roun`  
이 그림에서 읽는 글: 주환: “나도 하나 더 먹어도 돼?” / 소민: “그럼! 너 하나, 나 하나.” / 로운: “다 같이 먹으니까 더 맛있다.”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p12 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Roun: the child from the attached reference sheet ch-roun (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a tomato-red short-sleeve T-shirt, knee-length khaki shorts, white socks, red sneakers, a small red backpack.
[SCENE] Picture book "A Walk in the Jungle", a red-and-white checked picnic cloth in front of the cave, golden afternoon light. Somin, in the middle, gives one gimbap roll to Juhwan and keeps one in the other hand. Juhwan takes it with both hands, delighted. Roun, on the other side, chews with full cheeks and a thumbs-up.
[CHECK] Count the children: exactly three children (Somin in orange, Juhwan in mint-and-white stripes, Roun in red), no other children. No animals. No text anywhere.
```

### 용감했던 시우를 채빈이와 호랑이가 칭찬해요 — `jungle-p12e.png`

함께 올릴 그림: `jungle-p12` · `ch-siwoo` · `ch-chaebin` · `ch-tiger`  
이 그림에서 읽는 글: 채빈: “시우야, 너 정말 용감했어.” / 시우: “사실은 무서웠어. 그래도 도와주고 싶었어.” / 호랑이가 활짝 웃었어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p12 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-chaebin (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[SCENE] Picture book "A Walk in the Jungle", a red-and-white checked picnic cloth in front of the cave, golden afternoon light. Siwoo sits in the middle with a small brown teddy bear on the lap, smiling shyly with pink cheeks. Chaebin puts an arm around Siwoo's shoulder, proud. The tiger sits close on the other side with a big, warm, closed-mouth smile.
[CHECK] Count the children: exactly two children (Siwoo in lavender, Chaebin in yellow), no other children. Animals: exactly one tiger, no other animals. No text anywhere.
```

## 13쪽. 다 함께 걸어요

### 개구리 · 코끼리 · 원숭이 · 앵무새가 배웅하러 와요 — `jungle-p13b.png`

함께 올릴 그림: `jungle-p13` · `ch-frog` · `ch-elephant` · `ch-monkey` · `ch-parrot`  
이 그림에서 읽는 글: 이제 집에 갈 시간이에요. / 개구리, 아기 코끼리, 원숭이, 앵무새도 왔어요.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p13 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Frog: a small, round frog in soft leaf green with a pale yellow belly, big round eyes on top of the head, a wide friendly smile, sitting with front feet together.
[CHARACTER] Baby elephant: a chubby baby elephant in soft blue-grey, big floppy ears with pink insides, a short curly trunk, a little tuft of hair on the head, round friendly eyes.
[CHARACTER] Monkey: a small brown monkey with a cream-colored face and belly, big ears, a long curly tail, a cheeky grin.
[CHARACTER] Parrot: a round little parrot with a scarlet-red body, yellow and blue wing tips, a curved cream beak, bright curious eyes.
[SCENE] Picture book "A Walk in the Jungle", the jungle path at sunset. The baby elephant, the monkey (with one small pink bandage on its nose) and the frog come happily toward us, side by side, waving. The parrot flies above them, left of center. No children in this picture.
[CHECK] There are no children in this picture. Animals: exactly one frog, one baby elephant, one monkey, one parrot, no other animals. No text anywhere.
```

### ⭐ 나무늘보를 태운 호랑이와 시우 · 지아가 나란히 걸어요 — `jungle-p13c.png`

함께 올릴 그림: `jungle-p13` · `ch-siwoo` · `ch-jia` · `ch-tiger` · `ch-sloth`  
이 그림에서 읽는 글: 나무늘보는 호랑이 등에 탔어요. / 정글 속을 걸어요. 저벅, 저벅, 저벅! / 새 친구랑 같이 걸어요. 저벅, 저벅, 저벅!

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Medium-wide view: whole bodies visible, characters inside the lower two-thirds. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p13 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[CHARACTER] Sloth: a sleepy sloth with sandy-brown fur, a cream face with soft dark-brown eye patches, a gentle sleepy smile, long arms with three soft rounded claws (not sharp).
[SCENE] Picture book "A Walk in the Jungle", the jungle path at sunset. The tiger walks on all fours from left to right with the sleepy sloth lying on its back, arms around the tiger's neck. Siwoo (with a small brown teddy bear) and Jia walk beside the tiger, hand in hand, taking big happy steps.
[CHECK] Count the children: exactly two children (Siwoo in lavender, Jia in pink), no other children. Animals: exactly one tiger, one sloth, no other animals. No text anywhere.
```

### ‘이번에는 나 아니야!’ 손을 흔드는 호랑이 — `jungle-p13d.png`

함께 올릴 그림: `jungle-p13` · `ch-hayul` · `ch-tiger` · `ch-sloth`  
이 그림에서 읽는 글: 그때 또 소리가 들렸어요. / 꾸르르르릉! / 모두 호랑이를 보았어요. / 호랑이: “이번에는 나 아니야!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p13 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Hayul: the child from the attached reference sheet ch-hayul (bangs and two braids; same face, hairstyle and hair color, about 6–7 years old), wearing a sky-blue short-sleeve T-shirt, knee-length navy shorts, white socks, sky-blue sneakers, a small sky-blue backpack.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[CHARACTER] Sloth: a sleepy sloth with sandy-brown fur, a cream face with soft dark-brown eye patches, a gentle sleepy smile, long arms with three soft rounded claws (not sharp).
[SCENE] Picture book "A Walk in the Jungle", the jungle path at sunset. The tiger sits and waves both paws in front of its chest, a funny 'it's not me!' face. The sloth on its back opens one sleepy eye. Hayul looks at the tiger with a finger on the chin, wondering.
[CHECK] Count the children: exactly one child (Hayul in sky blue), no other children. Animals: exactly one tiger, one sloth, no other animals. No text anywhere.
```

### 주환이가 배를 잡고 머쓱, 소민이가 웃어요 — `jungle-p13e.png`

함께 올릴 그림: `jungle-p13` · `ch-juhwan` · `ch-somin`  
이 그림에서 읽는 글: 하율: “그럼 누구지?” / 주환: “미안. 나야!” / 소민: “주환아, 또 배고파?”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p13 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Juhwan: the child from the attached reference sheet ch-juhwan (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a mint-and-white horizontally striped short-sleeve T-shirt, knee-length navy shorts, white socks, mint sneakers, a small mint backpack.
[CHARACTER] Somin: the child from the attached reference sheet ch-somin (two round buns with pink ribbons; same face, hairstyle and hair color, about 6–7 years old), wearing a tangerine-orange short-sleeve T-shirt, knee-length denim shorts, white socks, orange sneakers, a small orange backpack.
[SCENE] Picture book "A Walk in the Jungle", the jungle path at sunset. Juhwan holds a rumbling tummy with one hand and scratches the back of the head with the other, a big sheepish grin and pink cheeks; a few soft curved lines around the tummy (no letters). Somin, hands on hips, laughs warmly.
[CHECK] Count the children: exactly two children (Juhwan in mint-and-white stripes, Somin in orange), no other children. No animals. No text anywhere.
```

## 14쪽. 내일 또 만나!

### 초록 문 앞에서 호랑이와 채빈이가 인사해요 — `jungle-p14b.png`

함께 올릴 그림: `jungle-p14` · `ch-chaebin` · `ch-tiger`  
이 그림에서 읽는 글: 친구들은 작은 초록 문에 도착했어요. / 호랑이: “또 놀러 와!” / 채빈: “응, 꼭 올게!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p14 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Chaebin: the child from the attached reference sheet ch-chaebin (two pigtails with a sky-blue bow; same face, hairstyle and hair color, about 6–7 years old), wearing a sunflower-yellow short-sleeve T-shirt with a small round compass patch on the chest, knee-length khaki shorts, white socks, yellow sneakers, a small yellow backpack.
[CHARACTER] Tiger: a big but cuddly tiger, warm orange fur with brown (not black) stripes, white muzzle and belly, round kind eyes, soft round paws; no visible sharp teeth or claws; looks gentle, not scary.
[SCENE] Picture book "A Walk in the Jungle", evening, a soft pink sunset sky, at the small arched green door in the leafy hedge. The door is open; the tiger leans out of the doorway on the left and holds Chaebin's hand with one soft paw. Chaebin smiles and nods, promising to come back.
[CHECK] Count the children: exactly one child (Chaebin in yellow), no other children. Animals: exactly one tiger, no other animals. No text anywhere.
```

### ⭐ 시우와 지아가 새끼손가락을 걸고 약속해요 — `jungle-p14c.png`

함께 올릴 그림: `jungle-p14` · `ch-siwoo` · `ch-jia`  
이 그림에서 읽는 글: 시우: “지아야, 다음에는 내가 손 잡아 줄게.” / 지아: “좋아! 약속!”

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. CLOSER camera than the attached page picture: the characters are large and fill most of the frame, shown from about the knees up unless the scene says otherwise. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p14 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[CHARACTER] Siwoo: the child from the attached reference sheet ch-siwoo (short dark hair; same face, hairstyle and hair color, about 6–7 years old), wearing a lavender short-sleeve T-shirt, knee-length khaki shorts, white socks, lavender sneakers, a small lavender backpack.
[CHARACTER] Jia: the child from the attached reference sheet ch-jia (a shoulder-length bob with a small hair clip; same face, hairstyle and hair color, about 6–7 years old), wearing a rose-pink short-sleeve T-shirt, knee-length khaki shorts, white socks, pink sneakers, a small white cross-body pouch with a pink heart on it.
[SCENE] Picture book "A Walk in the Jungle", evening, a soft pink sunset sky and the leafy hedge behind. Siwoo and Jia face each other and link their little fingers in a pinky promise; the linked fingers are clearly visible in the center. Siwoo holds a small brown teddy bear in the other arm. Both smile warmly.
[CHECK] Count the children: exactly two children (Siwoo in lavender, Jia in pink), no other children. No animals. No text anywhere.
```

### 닫힌 초록 문과 저녁 놀이터(사람 없음) — `jungle-p14d.png`

함께 올릴 그림: `jungle-p14`  
이 그림에서 읽는 글: 끼이익! 작은 초록 문이 닫혔어요. / 문 뒤에서 작은 소리가 들렸어요. / 꾸르르르릉! 끝.

```text
[STYLE] Children's picture-book illustration. Warm opaque gouache paint with soft colored-pencil texture on top and a subtle paper grain. Outlines are dark warm-brown colored pencil (#4A3428) of even width with soft ends, never black ink. Warm, calm pastel palette (cream, apricot, butter yellow, sky blue, lavender, rose pink, sage and leaf green, earthy brown), medium saturation, no neon colors, no pure black. Soft afternoon light from the upper left, short lavender-brown shadows to the lower right, a warm golden rim light on edges. Cute, rounded characters about 3 heads tall: big round head, small round dark-brown eyes with one white highlight, pink cheeks, small nose, small gentle mouth, small rounded hands with simple fingers. Gentle, cozy and never scary, made for 5–7 year olds. Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.
[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. Quiet view with the door in the center, a little left. The TOP-RIGHT corner area (the right quarter of the width × the top quarter of the height) must contain only simple background such as sky, leaves or rock — no faces, no characters, no important objects there (an app icon will cover it). Faces are never cut off at the edges. Eye level is the children's eye level.
[REFERENCE] The attached picture jungle-p14 shows the same place and the same painting style. Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.
[SCENE] Picture book "A Walk in the Jungle", evening, a soft pink and lavender sky with the first small stars. The small arched green door in the leafy hedge is CLOSED. A thin line of warm green light glows around the edge of the door, and one small round tiger paw print is on the ground in front of it. The empty playground slide is far in the background. No people and no animals in this picture. Peaceful bedtime feeling.
[CHECK] There are no children in this picture. No animals. No text anywhere.
```
