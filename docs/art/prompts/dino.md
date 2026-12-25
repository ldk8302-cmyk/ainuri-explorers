# 🦖 「공룡 박사 주환이 — Juhwan, the Dinosaur Doctor」 그림 프롬프트 (뮤즈용)

> 원고(최종본)는 `scripts/story/dino.py`에 그대로 있어요. 이 문서는 그림 만들기용이에요.
> 그림 **61장**: 캐릭터 → 표지(00) → 장면 01~20 → 중간 그림 40장. 「바다야, 안녕!」처럼 한 그림이 글 2줄까지만 맡아요(앱에서 한 줄씩 읽어요).

## 0. 만들기 전에 꼭 읽어 주세요

1. **프롬프트는 영어**예요. 상자 안 글을 통째로 복사해 주세요. 위에 한국어 요약 · 함께 올릴 그림 · [확인]을 적었어요.
2. **순서**: ① 친구 일곱 명 · 소미 선생님 캐릭터 → ② 공룡 · 장난감 · 마법 책 → ③ 표지 `dino-p00` → ④ 장면 01~20 → ⑤ 중간 그림(b, c). 먼저 01 · 07 · 14를 만들어 그림체를 확인해 보세요.
3. **친구 얼굴**: 산타 책 때 쓴 캐릭터 그림(`ch-juhwan2` …, 함께 보내 드린 묶음)을 넣고 **바다 책 그림체로** 다시 그려요. 🔒 아이 사진은 뮤즈에만 올리고 저에게 보내지 마세요.
4. **그림체**: 「바다야, 안녕!」과 같아요(실사보다 아름다운 영화 같은 빛 + 애니메이션 영화 수준의 사람). 정글 · 산타 그림은 **얼굴 참고로만** 쓰고 그림체는 따르지 않아요.
5. **뮤즈가 잘 틀리는 곳** — 그림마다 확인해 주세요:
   - 티셔츠 색: 주환 **남색** · 채빈 **분홍** · 하율 **보라** · 지아 **빨강** · 소민 **노랑** · 로운 **주황** · 시우 **초록** (모든 쪽 같게)
   - 티라노의 아픈 발은 늘 **오른발**. 파란 손수건은 **16쪽부터** 티라노 오른발에 묶여 있어요(15쪽까지는 없음). 2쪽 · 20쪽 장난감도 **오른발**.
   - 주환이 머리는 **16쪽 b부터 19쪽까지** 위로 뾰족, 20쪽은 다시 보통 머리.
   - 티라노 앞발가락 **2개** · 벨로키랍토르는 **깃털**에 아이보다 작음 · 프테라노돈은 **이빨 없는 부리 + 뒤쪽 볏** · 트리케라톱스 뿔 **3개**.
   - 마법 책 표지의 **별 보석 수**: 5쪽 c부터 1개 → 6쪽 2개 → 7쪽 3개 → 8쪽 4개 → 9쪽 5개 → 10~15쪽 6개 → 16쪽 c부터 7개.
   - 채빈이 인형 **푸언니**는 앱의 P언니 그림(`ch-pu-basic`: 노란 곰 + 분홍 드레스)을 그대로. 곰돌이 푸가 아니에요.
   - 17쪽 람보르기니: 대사로만 나와요. **자동차 · 로고를 그리지 않아요.** 그림 속 글자 · 숫자 없음, 피 · 상처 없음.
6. **[확인]**: 사람 수 · 얼굴 · 티셔츠 색 · 공룡 생김새 · 글자 없음 · 오른쪽 위 모서리가 자연스러운 배경(앱 아이콘 자리). 틀리면 한 가지씩 고쳐 달라고 해 주세요(예: "티라노 앞발가락을 두 개로").
7. **파일 이름**: `dino-p00.png` … `dino-p20.png`, 중간 그림 `dino-p05b.png`처럼요. `00.png`, `05b.png`처럼 짧게 보내셔도 제가 맞춰요. **정사각형(1:1)** 으로 만들어 주세요(바다 책과 같은 화면). 정사각형이 아니어도 자르지 않고 어울리는 색으로 채워요.

## 1. 캐릭터 — 친구 일곱 명 · 소미 선생님

동그라미 그림 · 장면 참고용 `ch-d-…`(초록 배경)을 한 명씩 만들어요.

### 주환 — `ch-d-juhwan.png`

첨부: 주환이 사진(🔒 뮤즈에만 · 얼굴), `ch-juhwan2.png`(산타 책 캐릭터 · 얼굴), `ocean-p00.png`(바다 책 · 그림체)

```text
[TASK] The attached photo shows the real Juhwan: keep his face shape, eyes, nose, smile, hairstyle and hair color clearly recognizable (do not copy the photo's clothes, hat, background or any text). [TASK] Redraw the child from the attached character sheet ch-juhwan2 as a character for a premium picture book in the art style of the attached "Hello, Ocean!" picture. Keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little); only the drawing style and the clothes change. Do not mix in any other child's face.
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[CHARACTER] Juhwan: a 6–7-year-old Korean boy.
[OUTFIT] a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. A corner of a small light-blue handkerchief peeks out of the right shorts pocket.
[POSE] Standing, facing the viewer, a natural friendly expression (a slightly cool, confident little smile), whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 채빈 — `ch-d-chaebin.png`

첨부: `ch-chaebin2.png`(산타 책 캐릭터 · 얼굴), `ocean-p00.png`(바다 책 · 그림체)

```text
[TASK] Redraw the child from the attached character sheet ch-chaebin2 as a character for a premium picture book in the art style of the attached "Hello, Ocean!" picture. Keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable (two high pigtails tied with a sky-blue bow and a small hair clip); only the drawing style and the clothes change. Do not mix in any other child's face.
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl.
[OUTFIT] a plain pink T-shirt, white shorts, pink sneakers. Hugging Pooh Unni is NOT needed in this sheet.
[POSE] Standing, facing the viewer, a natural friendly expression, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 하율 — `ch-d-hayul.png`

첨부: `ch-hayul2.png`(산타 책 캐릭터 · 얼굴), `ocean-p00.png`(바다 책 · 그림체)

```text
[TASK] Redraw the child from the attached character sheet ch-hayul2 as a character for a premium picture book in the art style of the attached "Hello, Ocean!" picture. Keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable (straight bangs and two braids with pink hair ties); only the drawing style and the clothes change. Do not mix in any other child's face.
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[CHARACTER] Hayul: a 6–7-year-old Korean girl.
[OUTFIT] a plain purple T-shirt, navy shorts, lilac sneakers.
[POSE] Standing, facing the viewer, a natural friendly expression, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 지아 — `ch-d-jia.png`

첨부: `ch-jia2.png`(산타 책 캐릭터 · 얼굴), `ocean-p00.png`(바다 책 · 그림체)

```text
[TASK] Redraw the child from the attached character sheet ch-jia2 as a character for a premium picture book in the art style of the attached "Hello, Ocean!" picture. Keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable (shoulder-length hair with a small pink hair clip); only the drawing style and the clothes change. Do not mix in any other child's face.
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[CHARACTER] Jia: a 6–7-year-old Korean girl.
[OUTFIT] a plain red T-shirt, denim shorts, red sneakers.
[POSE] Standing, facing the viewer, a natural friendly expression, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 소민 — `ch-d-somin.png`

첨부: `ch-somin2.png`(산타 책 캐릭터 · 얼굴), `ocean-p00.png`(바다 책 · 그림체)

```text
[TASK] Redraw the child from the attached character sheet ch-somin2 as a character for a premium picture book in the art style of the attached "Hello, Ocean!" picture. Keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable (two round buns on top of the head with pink ribbons); only the drawing style and the clothes change. Do not mix in any other child's face.
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[CHARACTER] Somin: a 6–7-year-old Korean girl.
[OUTFIT] a plain yellow T-shirt, khaki shorts, yellow sneakers.
[POSE] Standing, facing the viewer, a natural friendly expression, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 로운 — `ch-d-roun.png`

첨부: `ch-roun2.png`(산타 책 캐릭터 · 얼굴), `ocean-p00.png`(바다 책 · 그림체)

```text
[TASK] Redraw the child from the attached character sheet ch-roun2 as a character for a premium picture book in the art style of the attached "Hello, Ocean!" picture. Keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable (short, slightly messy hair); only the drawing style and the clothes change. Do not mix in any other child's face.
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[CHARACTER] Roun: a 6–7-year-old Korean boy.
[OUTFIT] a plain orange T-shirt, navy shorts, orange sneakers.
[POSE] Standing, facing the viewer, a natural friendly expression, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 시우 — `ch-d-siwoo.png`

첨부: `ch-siwoo2.png`(산타 책 캐릭터 · 얼굴), `ocean-p00.png`(바다 책 · 그림체)

```text
[TASK] Redraw the child from the attached character sheet ch-siwoo2 as a character for a premium picture book in the art style of the attached "Hello, Ocean!" picture. Keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable (short black hair and a round face); only the drawing style and the clothes change. Do not mix in any other child's face.
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[CHARACTER] Siwoo: a 6–7-year-old Korean boy.
[OUTFIT] a plain green T-shirt, khaki shorts, green sneakers.
[POSE] Standing, facing the viewer, a natural friendly expression, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 일곱 친구 나란히 — `ch-d-all.png`

첨부: `ch-d-juhwan.png` … `ch-d-siwoo.png` 일곱 장

```text
[TASK] Put the seven attached children side by side in ONE row, same height and scale, copied exactly from their own sheets (do not mix their faces).
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[ORDER] Left to right: Juhwan (navy T-shirt), Chaebin (pink), Hayul (purple), Jia (red), Somin (yellow), Roun (orange), Siwoo (green).
[POSE] Friendly smiles, whole bodies visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. The row centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 소미 선생님 — `ch-d-somi.png`

첨부: `ch-somi.png`(산타 책 그림 · 얼굴), `ocean-p00.png`(그림체)

```text
[TASK] Redraw the teacher from the attached sheet ch-somi in the art style of the attached "Hello, Ocean!" picture; keep her face, hair and outfit.
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[CHARACTER] Teacher Somi: a kind young kindergarten teacher in her late 20s — same face, hair and look as the attached character sheet ch-somi: shoulder-length dark-brown hair, warm smile; a cream knit cardigan over a white shirt, a pale-yellow apron, a long beige skirt, white indoor shoes.
[POSE] Standing, facing the viewer, a warm smile, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

## 2. 공룡 · 장난감 · 마법 책 (복원도처럼 정확하게)

### 콤프소그나투스 — `ch-d-compy.png`

첨부: `ocean-p00.png`(그림체)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. Absolutely no text.
[DINOSAUR] a Compsognathus: a tiny, slender two-legged dinosaur only as big as a chicken, long thin tail, small head with big bright eyes, olive-green and tan skin with fine stripes, three-fingered little hands. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 아기 트리케라톱스 — `ch-d-trike.png`

첨부: `ocean-p00.png`(그림체)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. Absolutely no text.
[DINOSAUR] a baby Triceratops, about the size of a big dog: chubby four-legged body, a short bony frill with a scalloped edge, exactly THREE short rounded horns (two above the eyes, one small on the nose), a parrot-like beak, sandy-brown skin with soft darker spots, huge innocent eyes. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 브라키오사우루스 — `ch-d-brachio.png`

첨부: `ocean-p00.png`(그림체)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. Absolutely no text.
[DINOSAUR] a gigantic, gentle Brachiosaurus: front legs longer than the back legs, a very long neck held high like a crane, a small head with a rounded bony crest over the nose, short tail, grey-green wrinkled skin, calm kind eyes. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 파키케팔로사우루스 — `ch-d-pachy.png`

첨부: `ocean-p00.png`(그림체)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. Absolutely no text.
[DINOSAUR] a Pachycephalosaurus: a two-legged plant-eater as tall as a grown-up, a thick smooth bony dome on top of the head ringed with small rounded knobs, short arms, long tail, brown skin with pale stripes. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 프테라노돈 — `ch-d-ptera.png`

첨부: `ocean-p00.png`(그림체)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. Absolutely no text.
[DINOSAUR] a Pteranodon (a flying reptile, NOT a dinosaur): huge leathery wings stretched between the long fourth finger and the legs, a long pointed TOOTHLESS beak, a long backward-pointing crest on the back of the head, a short body, no feathers, no tail. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 벨로키랍토르 — `ch-d-raptor.png`

첨부: `ocean-p00.png`(그림체)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. Absolutely no text.
[DINOSAUR] a Velociraptor, about the size of a turkey (smaller than the children): covered in brown-and-cream feathers with wing-like feathered arms, a long stiff feathered tail, a slim snout, sharp-looking curved claws on the feet (clean, never bloody), bright yellow eyes. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 티라노사우루스 — `ch-d-trex.png`

첨부: `ocean-p00.png`(그림체)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. Absolutely no text.
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 장난감 티라노 — `ch-d-toytrex.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. Absolutely no text.
[TOY] a plastic toy Tyrannosaurus rex about the length of a child's forearm, dark green with a cream belly; its RIGHT foot is loose and dangles from the leg. Shown whole, standing, side view slightly turned to the viewer; the loose right foot hangs a little lower than the left.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 마법 공룡 책 — `ref-d-book.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. Absolutely no text.
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold.
[POSE] The closed book standing upright, front cover facing the viewer; the first three star gems lit gold, the other four dark grey (to show both states).
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

## 3. 표지 · 장면 · 중간 그림

> 쪽마다 ① 원래 그림(`dino-pNN`) → ② 중간 그림(b, c) 순서로 만들어요. ⭐는 그 쪽에서 가장 중요한 그림이에요.

### 표지 — `dino-p00.png` · 📕 책장 표지

첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `ref-d-book.png`, `ocean-p00.png(바다 책 · 그림체)`  
[확인] 사람 7명 · 티셔츠 색 · 티라노 앞발가락 2개 · 푸언니 · 글자 없음(책 표지에도)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now all 7 star gems are dark grey (none lit).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: confident, joyful. Friends: excited, curious.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Book cover. In a sunlit prehistoric forest clearing, Juhwan stands in front holding the open magic dinosaur book, its pages glowing warm gold. Behind him a gigantic Tyrannosaurus rex lowers its head gently over him, friendly and curious. From behind giant ferns and tree trunks on the left and right, the six friends peek out with excited faces; Chaebin hugs Pooh Unni. Volcano far away, light rays, floating sparkles.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background.
```

## 1장. 이상한 공룡 책

### 1쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 주환이는 공룡 박사예요. | Juhwan is a dinosaur doctor. He knows all their names! |
| 2 | a | "주환아, 이 공룡은 뭐야?" | "Juhwan, what is this dinosaur?" |
| 3 | b | "스테고사우루스." | "Stegosaurus." |
| 4 | b | "그럼 이건?" | "And this one?" |
| 5 | c | "안킬로사우루스. 너무 쉽네." | "Ankylosaurus. Too easy." |
| 6 | c | 주환이는 어깨를 으쓱했어요. | Juhwan shrugged. |

#### 어린이집 교실에서 주환이가 공룡 장난감 앞에 앉아 있고, 친구들이 둘러앉아 있어요. — `dino-p01.png`

이 그림에서 읽는 글: 주환이는 공룡 박사예요. / "주환아, 이 공룡은 뭐야?"  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `dino-p00.png(표지 · 그림체)`  
[확인] 사람 7명 · 티셔츠 색 7가지 · 장난감에도 글자 없음

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Early afternoon in the kindergarten playroom: bright daylight through the big windows. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[FACES] Juhwan: relaxed, proud little smile. Friends: curious, admiring, leaning in.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The kindergarten classroom. Juhwan sits at a low round table covered with many plastic toy dinosaurs (a Stegosaurus, an Ankylosaurus, a Triceratops, a long-neck), proud and calm. The six friends gather around the table watching him with admiring eyes; Chaebin holds Pooh Unni.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### 채빈이가 장난감 스테고사우루스를 들고 묻자, 주환이가 바로 대답해요. — `dino-p01b.png`

이 그림에서 읽는 글: "스테고사우루스." / "그럼 이건?"  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-pu-basic.png`, `dino-p00.png(표지 · 그림체)`, `dino-p01.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 2명 · 스테고사우루스 등판·꼬리 가시

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Early afternoon in the kindergarten playroom: bright daylight through the big windows. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[FACES] Chaebin: curious, asking. Juhwan: answers instantly with a small confident smile.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Close-up at the same table: Chaebin holds up a toy Stegosaurus (plates on its back, spikes on its tail) and asks; Juhwan answers right away with a small confident smile.
[CHECK] Exactly 2 people (Juhwan, Chaebin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### ⭐ 하율이가 안킬로사우루스를 내밀자, 주환이가 팔짱을 끼고 어깨를 으쓱해요. — `dino-p01c.png`

이 그림에서 읽는 글: "안킬로사우루스. 너무 쉽네." / 주환이는 어깨를 으쓱했어요.  
첨부: `ch-d-juhwan.png`, `ch-d-hayul.png`, `ch-d-siwoo.png`, `dino-p00.png(표지 · 그림체)`, `dino-p01.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명 · 주환이 팔짱 · 으쓱

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Early afternoon in the kindergarten playroom: bright daylight through the big windows. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[FACES] Juhwan: cool 'too easy' face, arms folded, shrugging. Hayul: cheerful. Siwoo: amazed, mouth open.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Hayul holds out a toy Ankylosaurus (armored back, club tail). Juhwan folds his arms and shrugs with a slightly cool, 'too easy' face; Siwoo beside him gasps in amazement.
[CHECK] Exactly 3 people (Juhwan, Hayul, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

### 2쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 낮잠 시간이에요. | It was nap time. |
| 2 | a | "어? 장난감 티라노 발이 덜렁거려. 아프겠다." | "Oh, the toy T. rex has a bad foot. Poor thing!" |
| 3 | b | 채빈이가 걱정했어요. | Chaebin was worried. |
| 4 | b | "장난감은 안 아파." | "It's a toy. It doesn't hurt," said Juhwan. |
| 5 | c | 그래도 주환이는 파란 손수건을 주머니에 쏙 넣고 누웠어요. '이따 발을 묶어 줘야지.' | But Juhwan put his blue handkerchief in his pocket and lay down. "I'll tie up its foot later." |

#### 이불이 깔린 낮잠 방에서 채빈이가 발이 덜렁거리는 장난감 티라노를 들어 보여요. — `dino-p02.png`

이 그림에서 읽는 글: 낮잠 시간이에요. / "어? 장난감 티라노 발이 덜렁거려. 아프겠다."  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-toytrex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p01.png(앞 쪽 · 이어지게)`  
[확인] 사람 7명 · 장난감 티라노의 오른발이 덜렁

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Early afternoon, nap time: the curtains are half drawn, so the room is softly dimmed but clearly DAYTIME — warm daylight glows through and around the curtains. Not night: no dark-blue colors, no moon, no stars outside. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[TOY] a plastic toy Tyrannosaurus rex about the length of a child's forearm, dark green with a cream belly; its RIGHT foot is loose and dangles from the leg.
[FACES] Chaebin: worried, eyebrows raised, holding the toy carefully. Others: sleepy, getting under their blankets.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Nap time in the kindergarten nap room: soft futon mattresses and colorful blankets in rows on the floor, curtains half closed, warm dim light. The children are getting ready to lie down. Chaebin sits on her futon holding up the toy T. rex whose right foot dangles loosely.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### ⭐ 걱정스러운 채빈이 옆에서 주환이가 장난감은 안 아프다고 말해요. 뒤에서는 친구들이 이불에 누워 있어요. — `dino-p02b.png`

이 그림에서 읽는 글: 채빈이가 걱정했어요. / "장난감은 안 아파."  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-toytrex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p02.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 7명(앞 2명 크게, 뒤 5명 누워 있음) · 장난감 오른발 · 신발 없음

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Early afternoon, nap time: the curtains are half drawn, so the room is softly dimmed but clearly DAYTIME — warm daylight glows through and around the curtains. Not night: no dark-blue colors, no moon, no stars outside. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[TOY] a plastic toy Tyrannosaurus rex about the length of a child's forearm, dark green with a cream belly; its RIGHT foot is loose and dangles from the leg.
[FACES] Chaebin: worried, sad eyes. Juhwan: casual shrug, a bit dismissive. Background friends: sleepy, eyes closed or yawning.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Chaebin sits on her pink futon in front, cradling the toy T. rex with a worried face, Pooh Unni beside her. Juhwan sits cross-legged on the next futon (blue blanket) and shrugs: toys don't feel pain. Chaebin and Juhwan are big in the front. BEHIND them, on the neighboring futons in a row, the other five friends (Hayul, Jia, Somin, Roun, Siwoo) are already lying down under their blankets with heads on pillows, smaller in the background, some yawning or with eyes closed.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### 주환이가 파란 손수건을 주머니에 쏙 넣고 이불에 누워요. — `dino-p02c.png`

이 그림에서 읽는 글: 그래도 주환이는 파란 손수건을 주머니에 쏙 넣고 누웠어요. '이따 발을 묶어 줘야지.'  
첨부: `ch-d-juhwan.png`, `dino-p00.png(표지 · 그림체)`, `dino-p02.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 주환이 크게 · 파란 손수건 · 오른쪽 주머니 · 신발 없음

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Early afternoon, nap time: the curtains are half drawn, so the room is softly dimmed but clearly DAYTIME — warm daylight glows through and around the curtains. Not night: no dark-blue colors, no moon, no stars outside. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[FACES] Juhwan: thoughtful — a small caring look as he tucks the handkerchief away (secretly he does worry about the toy); eyes getting heavy.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan lies down on his futon under a blanket and tucks a small light-blue handkerchief into the right pocket of his shorts; a corner of the blue cloth peeks out. His pillow is under his head.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

### 3쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 스르르 잠이 들려는데, 반짝! 베개 밑에서 빛이 났어요. | He was falling asleep. Flash! There was a light under his pillow. |
| 2 | a | 처음 보는 공룡 책이에요! "얘들아, 이것 봐!" | It was a dinosaur book he had never seen! "Look, everyone!" |
| 3 | b | 친구들이 모여들자, 책장이 스르륵 넘어가고 글자가 나타났어요. | The friends came over. The pages turned, and words came out. |
| 4 | b | '이름을 맞혀라! 별 일곱 개를 모으면 집에 갈 수 있다.' | "Say the names! Get seven stars, and you can go home." |
| 5 | c | "집에 간다고? 우린 아무 데도 안 갔는데?" | "Go home? But we didn't go anywhere!" |
| 6 | c | 그 순간, 슈우우웅! | Then, WHOOSH! |

#### 커튼을 친 낮잠 방에서 주환이 베개 밑으로 금빛이 반짝 새어 나와요. — `dino-p03.png`

이 그림에서 읽는 글: 스르르 잠이 들려는데, 반짝! 베개 밑에서 빛이 났어요. / 처음 보는 공룡 책이에요! "얘들아, 이것 봐!"  
첨부: `ch-d-juhwan.png`, `dino-p00.png(표지 · 그림체)`, `dino-p02.png(앞 쪽 · 이어지게)`  
[확인] 주환이만 또렷하게 · 금빛 · 낮(커튼 사이로 햇빛)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] The same early-afternoon nap time with the curtains drawn: a cozy, softly dimmed room in warm amber-beige tones, daylight glowing around the curtain edges. It is DAYTIME, not night — no deep-blue night colors, no moon, no stars, no lamps. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[FACES] Juhwan: sleepy eyes suddenly wide open in surprise and wonder.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan, half asleep on his futon, lifts the corner of his pillow and a bright golden light shines out from under it, lighting up his surprised face. Around him, the friends are asleep under their blankets on the other futons (only soft blanket shapes, no faces).
[CHECK] Exactly 1 person (Juhwan) clearly shown; the sleeping friends are only soft blanket shapes with no faces. No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### 처음 보는 공룡 책이 저절로 펼쳐지고, 채빈이와 하율이가 졸린 눈을 비비며 다가와요. — `dino-p03b.png`

이 그림에서 읽는 글: 친구들이 모여들자, 책장이 스르륵 넘어가고 글자가 나타났어요. / '이름을 맞혀라! 별 일곱 개를 모으면 집에 갈 수 있다.'  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-pu-basic.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p03.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명 · 책에 글자 없음 · 별 모양 7개 · 낮

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] The same early-afternoon nap time with the curtains drawn: a cozy, softly dimmed room in warm amber-beige tones, daylight glowing around the curtain edges. It is DAYTIME, not night — no deep-blue night colors, no moon, no stars, no lamps. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now all 7 star gems are dark grey (none lit).
[FACES] Juhwan: amazed, mouth open. Chaebin and Hayul: just woken up, rubbing their eyes, curious and a little puzzled.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The magic dinosaur book lies open on Juhwan's blanket; its pages turn by themselves and golden sparkles rise from them like floating stars (no letters). On the open page, seven empty star outlines glow faintly. Juhwan kneels in front of it. Chaebin (with Pooh Unni) and Hayul have just crawled over from their futons, rubbing their sleepy eyes and leaning in.
[CHECK] Exactly 3 people (Juhwan, Chaebin, Hayul). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### ⭐ 책에서 터져 나온 금빛 소용돌이에 일곱 친구가 깜짝 놀라며 빨려 들어가요. — `dino-p03c.png`

이 그림에서 읽는 글: "집에 간다고? 우린 아무 데도 안 갔는데?" / 그 순간, 슈우우웅!  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p03.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 7명 · 놀란 얼굴(웃지 않음) · 낮

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] The same early-afternoon nap time with the curtains drawn: a cozy, softly dimmed room in warm amber-beige tones, daylight glowing around the curtain edges. It is DAYTIME, not night — no deep-blue night colors, no moon, no stars, no lamps. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now all 7 star gems are dark grey (none lit).
[FACES] Everyone: startled and astonished — mouths open in an 'O', eyebrows up, arms flailing. NOT laughing, NOT grinning. Magical, not scary.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": WHOOSH! A swirling tunnel of golden light bursts out of the open book on the futon and sweeps the seven friends up into the air; hair and blankets fly. Chaebin clutches Pooh Unni. The golden light is the brightest thing in the softly dimmed daytime nap room.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

### 4쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 쿵! 일곱 친구가 풀밭에 떨어졌어요. | Bump! Seven friends fell on the grass. |
| 2 | a | 나무는 빌딩만큼 크고, 잠자리는 독수리만큼 커요! | The trees were as tall as buildings. The dragonflies were as big as eagles! |
| 3 | b | "여기가 어디야?" 채빈이가 푸언니를 꼭 안았어요. | "Where are we?" Chaebin hugged Pooh Unni. |
| 4 | b | 주환이의 눈이 반짝반짝 빛났어요. | Juhwan's eyes were shining. |
| 5 | c | "공룡 시대야! 걱정 마. 난 공룡 박사잖아." | "This is dinosaur time! Don't worry. I'm a dinosaur doctor." |

#### 빌딩만큼 큰 나무 숲 풀밭에 일곱 친구가 쿵 떨어져 어리둥절하고, 독수리만 한 잠자리가 날아요. — `dino-p04.png`

이 그림에서 읽는 글: 쿵! 일곱 친구가 풀밭에 떨어졌어요. / 나무는 빌딩만큼 크고, 잠자리는 독수리만큼 커요!  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p03.png(앞 쪽 · 이어지게)`  
[확인] 사람 7명 · 어리둥절한 얼굴(웃지 않음) · 잠자리 날개 = 아이 팔 벌린 만큼

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 0 of the 7 star gems glow gold and the other 7 are dark grey.
[ANIMAL] a giant prehistoric dragonfly (Meganeura) as big as an eagle, with four shimmering transparent wings.
[FACES] Everyone: dazed and bewildered — they have just landed in a strange place for the first time: rubbing heads, blinking, mouths open, looking around; Chaebin clutches Pooh Unni, a little scared. Nobody laughs or grins.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": BUMP! A huge prehistoric forest: trees as tall as skyscrapers, giant ferns, sunbeams. The seven friends have just tumbled onto soft grass in a messy heap and are sitting up, rubbing their heads, blinking and staring around at this strange new place. A giant dragonfly hovers just above them — its wings are as wide as a child's open arms. The magic book lies closed on the grass next to Juhwan.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 채빈이가 푸언니를 꼭 안고, 주환이는 눈을 반짝반짝 빛내요. — `dino-p04b.png`

이 그림에서 읽는 글: "여기가 어디야?" 채빈이가 푸언니를 꼭 안았어요. / 주환이의 눈이 반짝반짝 빛났어요.  
첨부: `ch-d-chaebin.png`, `ch-d-juhwan.png`, `ch-pu-basic.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p04.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 2명 · 주환이 눈이 반짝

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 0 of the 7 star gems glow gold and the other 7 are dark grey.
[FACES] Chaebin: anxious, eyes darting around, hugging Pooh Unni tightly. Juhwan: eyes shining with excitement, amazed open smile.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Chaebin hugs Pooh Unni tightly, looking around nervously. Next to her, Juhwan's eyes shine and sparkle with excitement as he looks up at the giant forest, the magic book under his arm.
[CHECK] Exactly 2 people (Chaebin, Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 주환이가 허리에 손을 얹고 씩씩하게 말하지만, 뒤의 친구들은 아직 불안해요. — `dino-p04c.png`

이 그림에서 읽는 글: "공룡 시대야! 걱정 마. 난 공룡 박사잖아."  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p04.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 7명 · 친구들은 아직 불안 · 주환이가 앞쪽에 크게

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 0 of the 7 star gems glow gold and the other 7 are dark grey.
[FACES] Juhwan: brave, confident grin. The six friends: still uneasy and unsure — worried eyebrows, glancing around; only one or two start to relax a little. Not everyone smiling.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan steps forward with his hands on his hips and a brave grin: 'Don't worry, I'm a dinosaur doctor!' The magic book is tucked under his arm. The six friends stand close together behind him, still uneasy — holding hands or each other's sleeves, glancing around; Chaebin hugs Pooh Unni. Far away between the trees, the faint silhouette of a long-necked dinosaur and a smoking volcano.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

## 2장. 이름을 맞혀라!

### 5쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 바스락바스락! 풀숲에서 뭔가 톡 튀어나왔어요. | Rustle, rustle! Something jumped out of the grass. |
| 2 | a | 닭만큼 작은 공룡이에요! | It was a dinosaur as small as a chicken! |
| 3 | b | 폴짝! 푸언니 머리 위에 앉았어요. | Hop! It sat on Pooh Unni's head. |
| 4 | b | "내 푸언니야! 내려와!" | "That's my Pooh Unni! Get down!" |
| 5 | c | 주환이가 씩 웃었어요. "콤프소그나투스!" | Juhwan smiled. "Compsognathus!" |
| 6 | c | 딩동댕! 첫 번째 별이 켜졌어요. ⭐ | Ding-dong! The first star lit up. ⭐ |

#### 바스락거리는 풀숲에서 닭만 한 공룡이 톡 튀어나와 세 친구가 깜짝 놀라요. — `dino-p05.png`

이 그림에서 읽는 글: 바스락바스락! 풀숲에서 뭔가 톡 튀어나왔어요. / 닭만큼 작은 공룡이에요!  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-jia.png`, `ch-pu-basic.png`, `ch-d-compy.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p04.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 놀란 얼굴 · 공룡은 닭만 함

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 0 of the 7 star gems glow gold and the other 7 are dark grey.
[DINOSAUR] a Compsognathus: a tiny, slender two-legged dinosaur only as big as a chicken, long thin tail, small head with big bright eyes, olive-green and tan skin with fine stripes, three-fingered little hands.
[SIZE] Each child is about 115 cm tall. The Compsognathus is as small as a chicken — its back is lower than a child's knee; small enough to sit on Pooh Unni's head like a little hat.
[FACES] Juhwan, Chaebin, Jia: startled — jumping back a little, eyes wide; Chaebin gasps. No smiles yet.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Rustle, rustle! Low ferns shake and a tiny Compsognathus hops out onto a mossy log right in front of Juhwan, Chaebin and Jia, who were walking along a forest path. They jump back in surprise — Chaebin gasps and hugs Pooh Unni, Jia leans back, Juhwan's eyes go wide.
[CHECK] Exactly 3 people (Juhwan, Chaebin, Jia). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 작은 공룡이 푸언니 머리 위에 폴짝 올라앉자 채빈이가 내려오라고 해요. — `dino-p05b.png`

이 그림에서 읽는 글: 폴짝! 푸언니 머리 위에 앉았어요. / "내 푸언니야! 내려와!"  
첨부: `ch-d-chaebin.png`, `ch-pu-basic.png`, `ch-d-compy.png`, `dino-p00.png(표지 · 그림체)`, `dino-p05.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 채빈 1명 · 공룡이 푸언니 머리 위

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] a Compsognathus: a tiny, slender two-legged dinosaur only as big as a chicken, long thin tail, small head with big bright eyes, olive-green and tan skin with fine stripes, three-fingered little hands.
[SIZE] Each child is about 115 cm tall. The Compsognathus is as small as a chicken — its back is lower than a child's knee; small enough to sit on Pooh Unni's head like a little hat.
[FACES] Chaebin: annoyed, frowning, shouting 'Get down!' (funny, not mean).
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Close-up: the tiny Compsognathus has hopped onto Pooh Unni's head, held in Chaebin's arms, and sits there like a little hat. Chaebin frowns and shouts 'Get down!', funny, not scary.
[CHECK] Exactly 1 person (Chaebin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 주환이가 씩 웃으며 이름을 말하자 책의 첫 번째 별이 반짝 켜져요. — `dino-p05c.png`

이 그림에서 읽는 글: 주환이가 씩 웃었어요. "콤프소그나투스!" / 딩동댕! 첫 번째 별이 켜졌어요. ⭐  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-pu-basic.png`, `ch-d-compy.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p05.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 별 1개만 켜짐 · 사람 2명

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 1 of the 7 star gems glows gold and the other 6 are dark grey.
[DINOSAUR] a Compsognathus: a tiny, slender two-legged dinosaur only as big as a chicken, long thin tail, small head with big bright eyes, olive-green and tan skin with fine stripes, three-fingered little hands.
[SIZE] Each child is about 115 cm tall. The Compsognathus is as small as a chicken — its back is lower than a child's knee; small enough to sit on Pooh Unni's head like a little hat.
[FACES] Juhwan: knowing grin, pointing. Chaebin: still a little grumpy but curious.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan grins and points at the little dinosaur while holding up the magic book; on its cover exactly ONE star gem lights up gold (the other six stay dark grey). Chaebin looks over, the Compsognathus still on Pooh Unni.
[CHECK] Exactly 2 people (Juhwan, Chaebin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 6쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 아장아장, 아기 공룡이 걸어왔어요. | A baby dinosaur came walking. |
| 2 | a | "뿔이 하나, 둘, 셋!" 하율이가 세었어요. | "One, two, three horns!" said Hayul. |
| 3 | b | "뿔이 세 개면, 트리케라톱스!" | "Three horns? Triceratops!" |
| 4 | b | 딩동댕! 두 번째 별! | Ding-dong! The second star! |
| 5 | c | "아이, 귀여워." 시우가 머리를 쓰다듬었어요. | "So cute!" Siwoo patted its head. |
| 6 | c | 에, 에, 에취! 시우 얼굴이 콧물 범벅이 됐어요. | Ah, ah, ACHOO! Siwoo's face was all wet. |

#### 아기 트리케라톱스가 아장아장 걸어오고, 하율이가 손가락 세 개를 펴고 뿔을 세어요. — `dino-p06.png`

이 그림에서 읽는 글: 아장아장, 아기 공룡이 걸어왔어요. / "뿔이 하나, 둘, 셋!" 하율이가 세었어요.  
첨부: `ch-d-hayul.png`, `ch-d-juhwan.png`, `ch-d-siwoo.png`, `ch-d-trike.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p05.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 손가락 정확히 3개 · 뿔 정확히 3개

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 1 of the 7 star gems glows gold and the other 6 are dark grey.
[DINOSAUR] a baby Triceratops, about the size of a big dog: chubby four-legged body, a short bony frill with a scalloped edge, exactly THREE short rounded horns (two above the eyes, one small on the nose), a parrot-like beak, sandy-brown skin with soft darker spots, huge innocent eyes.
[SIZE] Each child is about 115 cm tall. The baby Triceratops is a BABY about as big as a large dog — the top of its frill is level with a child's chest; much smaller than a grown-up Triceratops.
[FACES] Hayul: delighted, counting carefully. Juhwan and Siwoo: charmed, gentle smiles. The baby: shy and cute.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": A baby Triceratops toddles out of the ferns toward the children. Hayul crouches in front, pointing at its horns one by one and holding up EXACTLY THREE fingers on her other hand (index, middle and ring finger up, thumb holding down the little finger — clearly three, NOT a V sign). Juhwan and Siwoo bend down behind her.
[CHECK] Exactly 3 people (Hayul, Juhwan, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 주환이가 트리케라톱스라고 외치자 두 번째 별이 켜져요. — `dino-p06b.png`

이 그림에서 읽는 글: "뿔이 세 개면, 트리케라톱스!" / 딩동댕! 두 번째 별!  
첨부: `ch-d-juhwan.png`, `ch-d-hayul.png`, `ch-d-trike.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p06.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 별 2개 · 뿔 3개

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 2 of the 7 star gems glow gold and the other 5 are dark grey.
[DINOSAUR] a baby Triceratops, about the size of a big dog: chubby four-legged body, a short bony frill with a scalloped edge, exactly THREE short rounded horns (two above the eyes, one small on the nose), a parrot-like beak, sandy-brown skin with soft darker spots, huge innocent eyes.
[SIZE] Each child is about 115 cm tall. The baby Triceratops is a BABY about as big as a large dog — the top of its frill is level with a child's chest; much smaller than a grown-up Triceratops.
[FACES] Juhwan: proud. Hayul: cheering.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan says 'Triceratops!' with a proud smile, holding up the magic book: exactly TWO star gems now glow gold on the cover (five stay dark). Hayul cheers. The baby Triceratops tilts its head.
[CHECK] Exactly 2 people (Juhwan, Hayul). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 아기 공룡이 시우 얼굴 쪽으로 에취! 재채기를 해서 시우 얼굴이 젖어요. — `dino-p06c.png`

이 그림에서 읽는 글: "아이, 귀여워." 시우가 머리를 쓰다듬었어요. / 에, 에, 에취! 시우 얼굴이 콧물 범벅이 됐어요.  
첨부: `ch-d-siwoo.png`, `ch-d-juhwan.png`, `ch-d-hayul.png`, `ch-d-trike.png`, `dino-p00.png(표지 · 그림체)`, `dino-p06.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 재채기: 아기 코 → 시우 얼굴(왼쪽) · 사람 3명 · 더럽지 않게

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[DINOSAUR] a baby Triceratops, about the size of a big dog: chubby four-legged body, a short bony frill with a scalloped edge, exactly THREE short rounded horns (two above the eyes, one small on the nose), a parrot-like beak, sandy-brown skin with soft darker spots, huge innocent eyes.
[SIZE] Each child is about 115 cm tall. The baby Triceratops is a BABY about as big as a large dog — the top of its frill is level with a child's chest; much smaller than a grown-up Triceratops.
[FACES] Siwoo: eyes squeezed shut, surprised 'ugh!' face, dripping — funny. Juhwan and Hayul: hands over their mouths, trying not to laugh.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Funny moment, side view. Siwoo kneels on the LEFT facing right, his hand on the baby's head. The baby Triceratops stands on the RIGHT and FACES LEFT toward Siwoo, its nose close to his face. It sneezes — ACHOO! — and a burst of clear, harmless droplets sprays out of its NOSE straight to the LEFT onto Siwoo's face: the spray clearly starts at the baby's nose and lands on Siwoo's face and bangs, nowhere else. Siwoo's eyes are squeezed shut, face dripping. Juhwan and Hayul stand behind them, covering their mouths, trying not to laugh.
[CHECK] Exactly 3 people (Siwoo, Juhwan, Hayul). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 7쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | "아이, 힘들어." 소민이가 커다란 나무에 기댔어요. | "I'm tired." Somin leaned on a big tree. |
| 2 | a | 어? 나무가 움직여요! | Oh! The tree is moving! |
| 3 | b | 위로, 위로, 더 위로. 저 높은 곳에 얼굴이 있어요! | Up, up, up! There was a face at the top! |
| 4 | b | "브라키오사우루스!" 세 번째 별! | "Brachiosaurus!" The third star! |
| 5 | c | "내가 제일 좋아하는 공룡이야!" 겁 많던 채빈이가 제일 먼저 올라탔어요. | "It's my favorite dinosaur!" Chaebin was not scared now. She got on first! |
| 6 | c | 모두 긴 목을 타고 주르륵! 세상에서 제일 긴 미끄럼틀이에요! | They all slid down its long neck. Wheee! It was the longest slide in the world! |

#### 지친 소민이가 커다란 나무에 기댔는데, 그 나무는 사실 공룡 다리예요. — `dino-p07.png`

이 그림에서 읽는 글: "아이, 힘들어." 소민이가 커다란 나무에 기댔어요. / 어? 나무가 움직여요!  
첨부: `ch-d-somin.png`, `ch-d-juhwan.png`, `ch-d-brachio.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p06.png(앞 쪽 · 이어지게)`  
[확인] 사람 2명 · 나무처럼 보이는 공룡 다리

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 2 of the 7 star gems glow gold and the other 5 are dark grey.
[DINOSAUR] a gigantic, gentle Brachiosaurus: front legs longer than the back legs, a very long neck held high like a crane, a small head with a rounded bony crest over the nose, short tail, grey-green wrinkled skin, calm kind eyes.
[SIZE] Each child is about 115 cm tall. The Brachiosaurus is GIGANTIC — about 13 m tall, as tall as a four-story building. Each leg is as thick as a big old tree trunk and about three times taller than a child; a child beside its foot only reaches its ankle. Its head is high above the treetops.
[FACES] Somin: tired, eyes half closed. Juhwan: noticing the 'tree' move — eyes wide, mouth open, pointing up.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Somin, tired, leans her back against what looks like a huge grey tree trunk — but it is actually the front leg of a Brachiosaurus (only the leg and part of the body visible, rough grey-green skin). Juhwan notices and his eyes go wide.
[CHECK] Exactly 2 people (Somin, Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 올려다보니 나무보다 높은 곳에 브라키오사우루스의 얼굴이 있어요. 세 친구는 공룡 발목에도 못 미쳐요. — `dino-p07b.png`

이 그림에서 읽는 글: 위로, 위로, 더 위로. 저 높은 곳에 얼굴이 있어요! / "브라키오사우루스!" 세 번째 별!  
첨부: `ch-d-somin.png`, `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-pu-basic.png`, `ch-d-brachio.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p07.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 올려다본 구도 · 아이 키 = 공룡 발목 높이 · 별 3개

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 3 of the 7 star gems glow gold and the other 4 are dark grey.
[DINOSAUR] a gigantic, gentle Brachiosaurus: front legs longer than the back legs, a very long neck held high like a crane, a small head with a rounded bony crest over the nose, short tail, grey-green wrinkled skin, calm kind eyes.
[SIZE] Each child is about 115 cm tall. The Brachiosaurus is GIGANTIC — about 13 m tall, as tall as a four-story building. Each leg is as thick as a big old tree trunk and about three times taller than a child; a child beside its foot only reaches its ankle. Its head is high above the treetops.
[FACES] All three: awe, mouths open, heads tilted far back. Chaebin: a little scared, holding Pooh Unni close.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Dramatic low angle looking up. The Brachiosaurus's front leg, thicker than an old tree trunk, rises on the left; its neck goes up, up, up past the treetops to its small gentle face high above, looking down kindly. At the bottom, Somin, Juhwan and Chaebin stand beside one of its huge round feet — they only reach its ankle — heads tilted far back, mouths open.
[CHECK] Exactly 3 people (Somin, Juhwan, Chaebin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 브라키오사우루스가 긴 목을 땅까지 내려 주고, 친구들이 그 목을 미끄럼틀처럼 주르륵 타고 내려와요. 맨 앞은 채빈이에요. — `dino-p07c.png`

이 그림에서 읽는 글: "내가 제일 좋아하는 공룡이야!" 겁 많던 채빈이가 제일 먼저 올라탔어요. / 모두 긴 목을 타고 주르륵! 세상에서 제일 긴 미끄럼틀이에요!  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-brachio.png`, `dino-p00.png(표지 · 그림체)`, `dino-p07.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 몸통 · 다리 · 목 · 머리가 한 몸 · 머리가 오른쪽 아래 땅에 · 맨 앞 채빈, 바로 뒤 주환 · 사람 7명

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] a gigantic, gentle Brachiosaurus: front legs longer than the back legs, a very long neck held high like a crane, a small head with a rounded bony crest over the nose, short tail, grey-green wrinkled skin, calm kind eyes.
[SIZE] Each child is about 115 cm tall. The Brachiosaurus is GIGANTIC — about 13 m tall, as tall as a four-story building. Each leg is as thick as a big old tree trunk and about three times taller than a child; a child beside its foot only reaches its ankle. Its head is high above the treetops.
[FACES] Everyone: thrilled, laughing 'Wheee!', arms up. Chaebin at the front: the happiest, brave now.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Wheee! The WHOLE Brachiosaurus is shown, side view: its huge body and long front legs stand on the LEFT side of the picture, high above the children. It has lowered its long neck in one smooth, gentle downward curve from its shoulders (upper left) all the way down to the grass on the RIGHT, where its head rests on the ground at the bottom right, chin on the grass, smiling. The top of the neck is the slide: the children slide DOWN the neck from the shoulders toward the head, one behind another, laughing with arms up. Chaebin (with Pooh Unni) is at the front — lowest, nearest the head, about to slide off onto the grass; Juhwan right behind her; the other five friends higher up the neck toward the shoulders. The neck grows out of the dinosaur's shoulders as part of its body — never a separate tube, never coming out of the ground. Sunny late morning.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 8쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 꽝! 꽝! 어디서 나는 소리일까요? | Bonk! Bonk! What was that sound? |
| 2 | a | 공룡 두 마리가 머리로 박치기를 해요. | Two dinosaurs were bumping heads. |
| 3 | b | "헬멧을 썼나 봐!" 로운이가 말했어요. | "Are they wearing helmets?" said Roun. |
| 4 | b | "헬멧이 아니라 머리뼈야. 파키케팔로사우루스!" | "No, that's their hard heads. Pachycephalosaurus!" |
| 5 | c | 딩동댕! 네 번째 별! | Ding-dong! The fourth star! |
| 6 | c | 두 공룡은 어질어질, 빙글빙글, 털썩! | The two dinosaurs went round and round. Plop! |

#### 꽝! 꽝! 공룡 두 마리가 머리로 박치기를 하고, 친구들이 고사리 뒤에서 지켜봐요. — `dino-p08.png`

이 그림에서 읽는 글: 꽝! 꽝! 어디서 나는 소리일까요? / 공룡 두 마리가 머리로 박치기를 해요.  
첨부: `ch-d-roun.png`, `ch-d-juhwan.png`, `ch-d-jia.png`, `ch-d-pachy.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p07.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 파키케팔로사우루스 2마리

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 3 of the 7 star gems glow gold and the other 4 are dark grey.
[DINOSAUR] TWO Pachycephalosaurus, each: a two-legged plant-eater as tall as a grown-up, a thick smooth bony dome on top of the head ringed with small rounded knobs, short arms, long tail, brown skin with pale stripes.
[SIZE] Each child is about 115 cm tall. Each Pachycephalosaurus is about as tall as a grown-up man — clearly taller than the children (its dome head is at about 1.6 m); about 4 m long with its tail.
[FACES] Roun, Juhwan, Jia: wide-eyed, startled by the loud BONK, peeking.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": BONK! In a sunny clearing two Pachycephalosaurus butt their thick dome heads together; dust and leaves fly. Roun, Juhwan and Jia watch from behind big ferns.
[CHECK] Exactly 3 people (Roun, Juhwan, Jia). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 로운이가 헬멧이냐고 묻자, 주환이가 머리뼈라고 손가락으로 설명해요. — `dino-p08b.png`

이 그림에서 읽는 글: "헬멧을 썼나 봐!" 로운이가 말했어요. / "헬멧이 아니라 머리뼈야. 파키케팔로사우루스!"  
첨부: `ch-d-roun.png`, `ch-d-juhwan.png`, `ch-d-pachy.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p08.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 2명 · 별 4개

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 3 of the 7 star gems glow gold and the other 4 are dark grey.
[DINOSAUR] TWO Pachycephalosaurus, each: a two-legged plant-eater as tall as a grown-up, a thick smooth bony dome on top of the head ringed with small rounded knobs, short arms, long tail, brown skin with pale stripes.
[SIZE] Each child is about 115 cm tall. Each Pachycephalosaurus is about as tall as a grown-up man — clearly taller than the children (its dome head is at about 1.6 m); about 4 m long with its tail.
[FACES] Roun: curious, asking. Juhwan: explaining like a little teacher, confident.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Roun points at the domes asking if they wear helmets; Juhwan taps his own head with one finger, explaining 'It's their hard head!' The magic book under his arm shows exactly FOUR lit star gems.
[CHECK] Exactly 2 people (Roun, Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 박치기한 공룡 두 마리가 어질어질 빙글빙글 돌다가 털썩 주저앉아요. — `dino-p08c.png`

이 그림에서 읽는 글: 딩동댕! 네 번째 별! / 두 공룡은 어질어질, 빙글빙글, 털썩!  
첨부: `ch-d-roun.png`, `ch-d-juhwan.png`, `ch-d-pachy.png`, `dino-p00.png(표지 · 그림체)`, `dino-p08.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 공룡 2마리 · 웃기게

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy. Keep exactly this time of day.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[DINOSAUR] TWO Pachycephalosaurus, each: a two-legged plant-eater as tall as a grown-up, a thick smooth bony dome on top of the head ringed with small rounded knobs, short arms, long tail, brown skin with pale stripes.
[SIZE] Each child is about 115 cm tall. Each Pachycephalosaurus is about as tall as a grown-up man — clearly taller than the children (its dome head is at about 1.6 m); about 4 m long with its tail.
[FACES] Roun and Juhwan: laughing at the dizzy dinosaurs.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The two Pachycephalosaurus are dizzy: their eyes swirl and a ring of little twinkling sparkles circles above their heads as they spin and plop down on their bottoms. Roun and Juhwan laugh.
[CHECK] Exactly 2 people (Roun, Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 9쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 휘이잉! 커다란 그림자가 하늘을 날아요. | Swoosh! A big shadow flew by. |
| 2 | a | "하늘을 나는 공룡이다!" 모두 소리쳤어요. | "A flying dinosaur!" they all shouted. |
| 3 | b | 삐이! 책에서 이상한 소리가 났어요. | Beep! The book made a funny sound. |
| 4 | b | "땡! 쟤는 공룡이 아니야." 주환이가 말했어요. | "No! That's not a dinosaur," said Juhwan. |
| 5 | c | "하늘을 나는 파충류, 프테라노돈!" | "It's a flying reptile. Pteranodon!" |
| 6 | c | 딩동댕! 다섯 번째 별! "역시 공룡 박사!" | Ding-dong! The fifth star! "You are the best, Doctor!" |

#### 파란 하늘 아래 언덕에 커다란 날개 그림자가 휘익 지나가고, 친구들이 하늘을 가리켜요. — `dino-p09.png`

이 그림에서 읽는 글: 휘이잉! 커다란 그림자가 하늘을 날아요. / "하늘을 나는 공룡이다!" 모두 소리쳤어요.  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-ptera.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p08.png(앞 쪽 · 이어지게)`  
[확인] 사람 7명 · 낮 · 파란 하늘 · 그림자가 아이 7명보다 넓음

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright early-afternoon sunshine on an open grassy hill: clear blue sky with a few white clouds. NOT sunset — no orange or pink sky. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 4 of the 7 star gems glow gold and the other 3 are dark grey.
[DINOSAUR] a Pteranodon (a flying reptile, NOT a dinosaur): huge leathery wings stretched between the long fourth finger and the legs, a long pointed TOOTHLESS beak, a long backward-pointing crest on the back of the head, a short body, no feathers, no tail.
[SIZE] Each child is about 115 cm tall. The Pteranodon has enormous wings — about 6 m from wingtip to wingtip, wider than a minibus; its shadow on the ground covers several children.
[FACES] Everyone: excited and amazed, shouting, pointing up.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": An open grassy hilltop under a blue sky with white clouds. A huge winged shadow sweeps across the grass over the children — wider than all seven of them standing in a row — and the Pteranodon glides past above. All seven friends look up and point, shouting excitedly.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 책에서 삐 소리가 나고, 주환이가 쟤는 공룡이 아니라고 손가락을 저어요. — `dino-p09b.png`

이 그림에서 읽는 글: 삐이! 책에서 이상한 소리가 났어요. / "땡! 쟤는 공룡이 아니야." 주환이가 말했어요.  
첨부: `ch-d-juhwan.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p09.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명 · 낮 · 손수건은 주머니(손에 들지 않음)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright early-afternoon sunshine on an open grassy hill: clear blue sky with a few white clouds. NOT sunset — no orange or pink sky. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 4 of the 7 star gems glow gold and the other 3 are dark grey.
[FACES] Juhwan: firm, wagging a finger, a little smug. Jia and Somin: surprised.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Same sunny hilltop. Juhwan holds the magic book with both hands; it flashes a soft red warning glow (beep!) — no letters. He wags one finger: 'No, that's not a dinosaur!' Jia and Somin look surprised.
[CHECK] Exactly 3 people (Juhwan, Jia, Somin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 파란 하늘을 나는 프테라노돈을 주환이가 자신 있게 가리키자 다섯 번째 별이 켜져요. — `dino-p09c.png`

이 그림에서 읽는 글: "하늘을 나는 파충류, 프테라노돈!" / 딩동댕! 다섯 번째 별! "역시 공룡 박사!"  
첨부: `ch-d-juhwan.png`, `ch-d-roun.png`, `ch-d-hayul.png`, `ch-d-ptera.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p09.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 낮 · 파란 하늘 · 프테라노돈: 이빨 없는 부리 · 뒤쪽 볏 · 별 5개

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Bright early-afternoon sunshine on an open grassy hill: clear blue sky with a few white clouds. NOT sunset — no orange or pink sky. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 5 of the 7 star gems glow gold and the other 2 are dark grey.
[DINOSAUR] a Pteranodon (a flying reptile, NOT a dinosaur): huge leathery wings stretched between the long fourth finger and the legs, a long pointed TOOTHLESS beak, a long backward-pointing crest on the back of the head, a short body, no feathers, no tail.
[SIZE] Each child is about 115 cm tall. The Pteranodon has enormous wings — about 6 m from wingtip to wingtip, wider than a minibus; its shadow on the ground covers several children.
[FACES] Juhwan: confident, pointing up. Roun and Hayul: cheering, fists up.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Same sunny hilltop, blue sky. A magnificent Pteranodon soars overhead with its wings spread wide. Juhwan points up at it confidently, holding the magic book in his other arm; Roun and Hayul cheer with fists up: 'You're the best, Doctor!'
[CHECK] Exactly 3 people (Juhwan, Roun, Hayul). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 10쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 갑자기 숲이 조용해졌어요. | Suddenly, the forest was quiet. |
| 2 | a | 풀숲에서 노란 눈이 번쩍! 번쩍! 번쩍! | Yellow eyes in the grass! Two, four, six! |
| 3 | b | "날카로운 발톱에, 깃털…… 벨로키랍토르다!" | "Sharp claws and feathers... Velociraptor!" |
| 4 | b | 여섯 번째 별이 켜졌지만, 아무도 웃지 않았어요. | The sixth star lit up. But no one smiled. |
| 5 | c | "화랑 관창처럼, 나를 따르라!" 로운이가 외쳤어요. | "Follow me, like Hwarang Gwanchang!" shouted Roun. |
| 6 | c | 그러고는 제일 먼저 도망갔어요. | Then he ran away first! |

#### 빽빽한 숲 그늘이 갑자기 조용해지고, 풀숲에서 노란 눈 세 쌍이 번쩍여요. — `dino-p10.png`

이 그림에서 읽는 글: 갑자기 숲이 조용해졌어요. / 풀숲에서 노란 눈이 번쩍! 번쩍! 번쩍!  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p09.png(앞 쪽 · 이어지게)`  
[확인] 사람 7명 · 노란 눈 3쌍(6개) · 낮의 숲 그늘(밤 아님)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Still DAYTIME (early afternoon), but the children are in the deepest, shadiest part of the forest under a thick canopy: cool green shade, only thin sunbeams reach the ground. NOT night: no dark-blue night sky, no moon, no stars, no fireflies. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 5 of the 7 star gems glow gold and the other 2 are dark grey.
[FACES] Everyone: frightened — huddled close, holding each other, eyes wide, lips pressed tight. Nobody smiles.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The deepest, shadiest part of the forest under a thick canopy. Suddenly everything is quiet. The seven friends huddle close together among tall ferns. In the tall grass ahead, exactly three pairs of glowing yellow eyes shine out of the shadow. Tense but not horrifying.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 칠면조만 한 깃털 공룡 벨로키랍토르 세 마리가 나타나고, 여섯 번째 별이 켜져도 아무도 웃지 않아요. — `dino-p10b.png`

이 그림에서 읽는 글: "날카로운 발톱에, 깃털…… 벨로키랍토르다!" / 여섯 번째 별이 켜졌지만, 아무도 웃지 않았어요.  
첨부: `ch-d-juhwan.png`, `ch-d-jia.png`, `ch-d-siwoo.png`, `ch-d-raptor.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p10.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 랍토르 3마리 · 아이 허리 높이 · 깃털 · 별 6개 · 밤 아님

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Still DAYTIME (early afternoon), but the children are in the deepest, shadiest part of the forest under a thick canopy: cool green shade, only thin sunbeams reach the ground. NOT night: no dark-blue night sky, no moon, no stars, no fireflies. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 6 of the 7 star gems glow gold and the other 1 is dark grey.
[DINOSAUR] THREE Velociraptors, each about the size of a turkey (smaller than the children): covered in brown-and-cream feathers with wing-like feathered arms, a long stiff feathered tail, a slim snout, sharp-looking curved claws on the feet (clean, never bloody), bright yellow eyes.
[SIZE] Each child is about 115 cm tall. Each Velociraptor is only as big as a turkey — its head reaches a child's waist; clearly SMALLER than the children.
[FACES] Juhwan: whispering, worried. Jia and Siwoo: scared, holding hands. Nobody smiles.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Same shady forest. Three feathered Velociraptors step out of the grass, heads tilted, watching. Juhwan whispers their name, holding the magic book; nobody smiles — Jia and Siwoo hold hands nervously.
[CHECK] Exactly 3 people (Juhwan, Jia, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 로운이가 나를 따르라 외치더니 제일 먼저 도망가요. — `dino-p10c.png`

이 그림에서 읽는 글: "화랑 관창처럼, 나를 따르라!" 로운이가 외쳤어요. / 그러고는 제일 먼저 도망갔어요.  
첨부: `ch-d-roun.png`, `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-pu-basic.png`, `ch-d-raptor.png`, `dino-p00.png(표지 · 그림체)`, `dino-p10.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 로운이가 앞에서 달아남 · 랍토르는 아이보다 작음 · 밤 아님

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Still DAYTIME (early afternoon), but the children are in the deepest, shadiest part of the forest under a thick canopy: cool green shade, only thin sunbeams reach the ground. NOT night: no dark-blue night sky, no moon, no stars, no fireflies. Keep exactly this time of day.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] THREE Velociraptors, each about the size of a turkey (smaller than the children): covered in brown-and-cream feathers with wing-like feathered arms, a long stiff feathered tail, a slim snout, sharp-looking curved claws on the feet (clean, never bloody), bright yellow eyes.
[SIZE] Each child is about 115 cm tall. Each Velociraptor is only as big as a turkey — its head reaches a child's waist; clearly SMALLER than the children.
[FACES] Roun: comically 'brave' — shouting, yet running away. Juhwan and Chaebin: shocked, mouths open.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Same shady forest, a path through the ferns. Funny: Roun raises one fist high like a brave young hero shouting 'Follow me!' — while already running away first toward the LEFT, legs a blur. Juhwan and Chaebin (with Pooh Unni) stare after him in shock; the three raptors in the ferns behind blink.
[CHECK] Exactly 3 people (Roun, Juhwan, Chaebin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

## 3장. 켜지지 않는 별

### 11쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 그런데 랍토르들이 우뚝 멈췄어요. | But the raptors stopped. |
| 2 | a | 덜덜 떨더니, 꽁지 빠지게 달아났어요. | They were shaking. Then they ran away! |
| 3 | b | 쿵. 쿵. 쿵! 땅이 흔들렸어요. | Boom. Boom. BOOM! The ground shook. |
| 4 | b | 커다란 머리! 뾰족한 이빨! 짧은 앞발! | A big head! Sharp teeth! Short arms! |
| 5 | c | "와! 티라노사우루스다!" | "Wow! It's a Tyrannosaurus rex!" |
| 6 | c | 크아아아앙! | ROAR! |

#### 랍토르들이 우뚝 멈춰 덜덜 떨더니 꽁지 빠지게 달아나요. — `dino-p11.png`

이 그림에서 읽는 글: 그런데 랍토르들이 우뚝 멈췄어요. / 덜덜 떨더니, 꽁지 빠지게 달아났어요.  
첨부: `ch-d-juhwan.png`, `ch-d-roun.png`, `ch-d-raptor.png`, `dino-p00.png(표지 · 그림체)`, `dino-p10.png(앞 쪽 · 이어지게)`  
[확인] 랍토르 3마리 · 아이보다 작음 · 밤 아님

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Still DAYTIME (early afternoon) in the deep, shady forest under a thick canopy: cool green shade with thin sunbeams. NOT night: no night sky, no moon, no stars, no fireflies. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[DINOSAUR] THREE Velociraptors, each about the size of a turkey (smaller than the children): covered in brown-and-cream feathers with wing-like feathered arms, a long stiff feathered tail, a slim snout, sharp-looking curved claws on the feet (clean, never bloody), bright yellow eyes.
[SIZE] Each child is about 115 cm tall. Each Velociraptor is only as big as a turkey — its head reaches a child's waist; clearly SMALLER than the children.
[FACES] Juhwan and Roun: confused, puzzled.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Same shady forest. The three feathered Velociraptors suddenly freeze, feathers puffed up, trembling — then they turn and run away into the ferns as fast as they can. Juhwan and Roun watch, puzzled.
[CHECK] Exactly 2 people (Juhwan, Roun). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 쿵! 쿵! 쿵! 땅이 흔들리고, 친구들이 서로 꼭 붙잡아요. — `dino-p11b.png`

이 그림에서 읽는 글: 쿵. 쿵. 쿵! 땅이 흔들렸어요. / 커다란 머리! 뾰족한 이빨! 짧은 앞발!  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p11.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 7명 · 발자국이 아이 키보다 김 · 밤 아님

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Still DAYTIME (early afternoon) in the deep, shady forest under a thick canopy: cool green shade with thin sunbeams. NOT night: no night sky, no moon, no stars, no fireflies. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 6 of the 7 star gems glow gold and the other 1 is dark grey.
[FACES] Everyone: scared, clinging to each other, looking toward the sound.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Same shady forest. BOOM. BOOM. BOOM! The ground shakes: a puddle ripples in rings, leaves rain down, tall trees sway. The seven friends cling to each other and look back toward the shadowy trees. Beside them in the mud is one giant three-toed footprint — longer than a child is tall.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 나무 사이로 거대한 티라노사우루스가 햇빛 속으로 나와 울부짖고, 주환이는 티라노 무릎에도 못 미쳐요. — `dino-p11c.png`

이 그림에서 읽는 글: "와! 티라노사우루스다!" / 크아아아앙!  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p11.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 주환이 키 = 티라노 무릎 높이 · 티라노 앞발가락 2개 · 오른발이 살짝 들림

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Still DAYTIME (early afternoon) in the deep, shady forest under a thick canopy: cool green shade with thin sunbeams. NOT night: no night sky, no moon, no stars, no fireflies. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 6 of the 7 star gems glow gold and the other 1 is dark grey.
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: awe — a dinosaur fan meeting his favorite dinosaur — mouth open, a little scared too.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": ROAR! A gigantic Tyrannosaurus rex steps out between giant tree trunks into a shaft of sunlight, head raised high, roaring to the sky (mouth open, clean teeth). Its RIGHT hind foot is lifted a little off the ground (it is hurt — subtle). Juhwan stands in the foreground at the bottom, holding the magic book, so small that he only reaches the T. rex's knee, looking up. Low angle, epic scale; show the T. rex's full height — crop its tail if needed, never shrink it.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 12쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 모두 바위 뒤로 쏙 숨었어요. | They all hid behind a big rock. |
| 2 | a | "이름을 맞혔으니까 이제 집에 가는 거지?" | "You said the name. Now we can go home, right?" |
| 3 | b | 그런데 일곱 번째 별이 켜지지 않아요! | But the seventh star did not light up! |
| 4 | b | "티라노사우루스! 티라노사우루스 렉스!" | "Tyrannosaurus! Tyrannosaurus rex!" |
| 5 | c | 주환이가 또 외쳤지만, 별은 깜깜했어요. | Juhwan said it again. The star was still dark. |
| 6 | c | "이상하다. 내가 틀릴 리가 없는데……." | "That's strange. I am never wrong..." |

#### 일곱 친구가 커다란 바위 뒤에 몸을 낮추고 숨어서 겁먹은 얼굴로 속삭여요. — `dino-p12.png`

이 그림에서 읽는 글: 모두 바위 뒤로 쏙 숨었어요. / "이름을 맞혔으니까 이제 집에 가는 거지?"  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p11.png(앞 쪽 · 이어지게)`  
[확인] 사람 7명 · 겁먹은 얼굴(웃지 않음)

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 6 of the 7 star gems glow gold and the other 1 is dark grey.
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Everyone: scared and tense, whispering, crouched low. Nobody laughs or grins.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": All seven friends crouch low behind a big mossy boulder, squeezed together, whispering with scared faces; Chaebin hugs Pooh Unni; Juhwan holds the magic book. Beyond the rock, the T. rex's huge shadow falls across the path (only the shadow is visible).
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 주환이가 티라노사우루스를 외치지만 책의 일곱 번째 별은 깜깜해요. — `dino-p12b.png`

이 그림에서 읽는 글: 그런데 일곱 번째 별이 켜지지 않아요! / "티라노사우루스! 티라노사우루스 렉스!"  
첨부: `ch-d-juhwan.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p12.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 별 6개 켜짐 · 7번째는 어두움

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 6 of the 7 star gems glow gold and the other 1 is dark grey.
[FACES] Juhwan: frustrated, shouting, eyebrows pinched.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Close-up: Juhwan holds the magic book and shouts the name again; on the cover exactly SIX star gems glow gold, but the SEVENTH star gem (the last one at the end of the arc) stays dark grey.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 주환이가 머리를 긁적이며 당황하고, 친구들이 걱정스럽게 바라봐요. — `dino-p12c.png`

이 그림에서 읽는 글: 주환이가 또 외쳤지만, 별은 깜깜했어요. / "이상하다. 내가 틀릴 리가 없는데……."  
첨부: `ch-d-juhwan.png`, `ch-d-hayul.png`, `ch-d-somin.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p12.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 6 of the 7 star gems glow gold and the other 1 is dark grey.
[FACES] Juhwan: puzzled, embarrassed, scratching his head. Hayul and Somin: worried.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan scratches his head, puzzled and a little embarrassed: 'I am never wrong...' Hayul and Somin look at him worriedly behind the rock.
[CHECK] Exactly 3 people (Juhwan, Hayul, Somin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 13쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 그때, 책에 새 글자가 나타났어요. | Then new words came out in the book. |
| 2 | a | '이름만 보지 말고, 마음을 보아라.' | "Don't just look at the name. Look at the heart." |
| 3 | b | "마음?" 주환이가 바위 너머를 살짝 보았어요. | "The heart?" Juhwan looked over the rock. |
| 4 | b | 쿵…… 절뚝. 쿵…… 절뚝. | Boom... limp. Boom... limp. |
| 5 | c | 티라노의 눈에 눈물이 그렁그렁했어요. | The T. rex had tears in its eyes. |
| 6 | c | "화난 게 아니야. 발이 아픈 거야!" | "It's not angry. Its foot hurts!" |

#### 책에서 따뜻한 하트 모양 빛이 솟아올라요. — `dino-p13.png`

이 그림에서 읽는 글: 그때, 책에 새 글자가 나타났어요. / '이름만 보지 말고, 마음을 보아라.'  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-pu-basic.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p12.png(앞 쪽 · 이어지게)`  
[확인] 글자 없음 · 하트 빛

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 6 of the 7 star gems glow gold and the other 1 is dark grey.
[FACES] Juhwan and Chaebin: wondering, thoughtful, gentle.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The open magic book glows softly and a warm, heart-shaped light rises from the page like a gentle message (no letters). Juhwan and Chaebin look at it, wondering.
[CHECK] Exactly 2 people (Juhwan, Chaebin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 주환이가 바위 너머를 살짝 보니, 멀리서 거대한 티라노가 오른발을 들고 절뚝거려요. — `dino-p13b.png`

이 그림에서 읽는 글: "마음?" 주환이가 바위 너머를 살짝 보았어요. / 쿵…… 절뚝. 쿵…… 절뚝.  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p13.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 오른발을 들고 절뚝 · 멀리서도 거대함

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: careful, curious, peeking.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan peeks over the top of a mossy boulder in the foreground (only his head and hands are visible). Across the clearing, the gigantic T. rex limps slowly past — BOOM... limp — holding its RIGHT hind foot up off the ground. Even far away it is huge: its head is about four times higher than the boulder, as high as the lower tree branches.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 티라노의 눈에 눈물이 그렁그렁하고, 주환이가 발이 아픈 거라고 깨달아요. — `dino-p13c.png`

이 그림에서 읽는 글: 티라노의 눈에 눈물이 그렁그렁했어요. / "화난 게 아니야. 발이 아픈 거야!"  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p13.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 티라노 눈물 · 주환이 표정이 부드러워짐

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] T. rex: sad, teary. Juhwan: understanding, compassionate.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Close-up of the T. rex's big golden-brown eye with a large tear rolling down; in the foreground Juhwan's face softens as he understands: 'It's not angry. Its foot hurts!'
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 14쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | "가지 마! 잡아먹히면 어떡해!" | "Don't go! It will eat you!" |
| 2 | a | 주환이도 무서웠어요. 손이 덜덜 떨렸어요. | Juhwan was scared, too. His hands were shaking. |
| 3 | b | 하지만 한 발, 또 한 발 다가갔어요. | But he took one step. Then one more step. |
| 4 | b | "안녕? 난 주환이야. 많이 아프지?" | "Hi, I'm Juhwan. Does it hurt a lot?" |
| 5 | c | 커다란 콧구멍이 코앞까지 왔어요. 킁킁! | The big nose came very close. Sniff, sniff! |
| 6 | c | 티라노가 천천히, 아픈 발을 내밀었어요. | Slowly, the T. rex showed him its foot. |

#### 친구들이 가지 말라며 주환이 옷을 붙잡아요. — `dino-p14.png`

이 그림에서 읽는 글: "가지 마! 잡아먹히면 어떡해!" / 주환이도 무서웠어요. 손이 덜덜 떨렸어요.  
첨부: `ch-d-juhwan.png`, `ch-d-jia.png`, `ch-d-roun.png`, `ch-d-chaebin.png`, `ch-pu-basic.png`, `dino-p00.png(표지 · 그림체)`, `dino-p13.png(앞 쪽 · 이어지게)`  
[확인] 사람 4명

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[FACES] Jia, Roun, Chaebin: very scared, pleading. Juhwan: scared but determined.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Behind the rock, Jia, Roun and Chaebin grab the back of Juhwan's T-shirt, begging him not to go. Juhwan looks toward the T. rex, scared but determined.
[CHECK] Exactly 4 people (Juhwan, Jia, Roun, Chaebin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 주환이가 떨리는 손을 내밀며 한 발, 또 한 발 거대한 티라노에게 다가가요. — `dino-p14b.png`

이 그림에서 읽는 글: 하지만 한 발, 또 한 발 다가갔어요. / "안녕? 난 주환이야. 많이 아프지?"  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p14.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 주환 1명 · 떨리는 손 · 주환이 키 = 티라노 무릎 높이

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: brave but nervous — trembling hand, careful steps, gentle face. T. rex: calm, curious.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan walks alone across the sunny clearing toward the T. rex, one small step at a time, his right hand stretched out and trembling. The gigantic T. rex stands in front of him and slowly lowers its huge head toward him. Juhwan only reaches the T. rex's knee, and its head alone is bigger than Juhwan.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 티라노의 커다란 콧구멍이 코앞까지 와서 킁킁 냄새를 맡고, 티라노가 아픈 오른발을 천천히 내밀어요. — `dino-p14c.png`

이 그림에서 읽는 글: 커다란 콧구멍이 코앞까지 왔어요. 킁킁! / 티라노가 천천히, 아픈 발을 내밀었어요.  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p14.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 주환이 머리는 보통(아직 안 솟음) · 오른발을 내밂 · 머리가 주환이보다 큼

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: holding his breath, standing very still, brave; NOT laughing. T. rex: gentle, trusting.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Side view. The T. rex has lowered its giant head (longer than Juhwan is tall) right in front of Juhwan — its nostrils almost touch him: sniff, sniff! Its warm breath only makes his bangs flutter a little; his hair stays normal (NOT standing up). At the same time the T. rex slowly lifts its RIGHT hind foot forward off the ground toward him, showing the sole. Juhwan stands very still, holding his breath.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 15쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 발바닥에 커다란 가시가 박혀 있었어요! | There was a big thorn in its foot! |
| 2 | a | "으으으!" 주환이가 힘껏 당겼지만 꿈쩍도 안 해요. | "Ugh!" Juhwan pulled hard. It did not move. |
| 3 | b | "우리가 도와줄게!" 지아가 주환이 허리를 잡았어요. | "We will help you!" Jia held on to Juhwan. |
| 4 | b | 시우, 소민, 로운, 하율, 채빈이도 줄줄이 붙었어요. | Siwoo, Somin, Roun, Hayul and Chaebin held on, too. |
| 5 | c | "하나, 둘, 셋, 영차!" 쏘오옥! | "One, two, three, pull!" POP! |
| 6 | c | 일곱 친구가 뒤로 발라당! | Seven friends all fell down! |

#### 티라노 발바닥에 박힌 커다란 나무 가시를 주환이가 힘껏 당겨요. — `dino-p15.png`

이 그림에서 읽는 글: 발바닥에 커다란 가시가 박혀 있었어요! / "으으으!" 주환이가 힘껏 당겼지만 꿈쩍도 안 해요.  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p14.png(앞 쪽 · 이어지게)`  
[확인] 오른발 · 피 없음

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: straining with all his strength, cheeks puffed, teeth gritted.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Close-up: a big wooden thorn, like a thick sharp splinter of a branch, is stuck in the sole of the T. rex's RIGHT foot (no blood). Juhwan grips it with both hands and pulls with all his strength, cheeks puffed.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 지아가 주환이 허리를 잡고, 친구들이 기차처럼 줄줄이 붙어 함께 가시를 당겨요. — `dino-p15b.png`

이 그림에서 읽는 글: "우리가 도와줄게!" 지아가 주환이 허리를 잡았어요. / 시우, 소민, 로운, 하율, 채빈이도 줄줄이 붙었어요.  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p15.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 순서: 주환-지아-시우-소민-로운-하율-채빈 · 사람 7명 · 앉은 티라노 머리 = 아이 키 3배 높이

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Everyone: determined, pulling hard together. T. rex: patient.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Wide view of the sunny clearing. The gigantic T. rex sits on the ground with its RIGHT hind foot stretched forward, the big wooden thorn sticking out of its sole; even sitting, its head is high above the children (about three times a child's height). Juhwan grips the thorn with both hands; Jia holds Juhwan around the waist; behind her Siwoo, Somin, Roun, Hayul and Chaebin hold on to each other like a train, all leaning back and pulling together: 'One, two, three, pull!'
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 가시가 쏘옥 빠지고 일곱 친구가 뒤로 발라당 넘어져요. — `dino-p15c.png`

이 그림에서 읽는 글: "하나, 둘, 셋, 영차!" 쏘오옥! / 일곱 친구가 뒤로 발라당!  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p15.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 7명 · 가시가 빠짐

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair. A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one. No handkerchief or bandage on its feet yet.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Everyone: laughing with relief. T. rex: relieved.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": POP! The thorn comes out and all seven friends tumble backward onto the soft grass in a laughing pile, legs in the air; Juhwan holds the big thorn up. The T. rex looks relieved.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 16쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 주환이는 파란 손수건을 꺼내 발에 꼭 묶어 주었어요. | Juhwan took out his blue handkerchief. He tied it on the foot. |
| 2 | a | "이제 괜찮아. 잘 참았어." | "You're OK now. You were very brave." |
| 3 | b | 티라노가 고개를 숙이더니, 할짝! | The T. rex put its head down. LICK! |
| 4 | b | 주환이 머리가 하늘로 뾰족 솟았어요. | Juhwan's hair stood up! |
| 5 | c | "앗, 내 멋진 머리!" 모두 깔깔 웃었어요. | "Oh no, my cool hair!" They all laughed. |
| 6 | c | 딩동댕! 드디어 일곱 번째 별이 켜졌어요! ⭐ | Ding-dong! At last, the seventh star lit up! ⭐ |

#### 주환이가 파란 손수건을 꺼내 티라노의 오른발에 꼭 묶어 줘요. — `dino-p16.png`

이 그림에서 읽는 글: 주환이는 파란 손수건을 꺼내 발에 꼭 묶어 주었어요. / "이제 괜찮아. 잘 참았어."  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p15.png(앞 쪽 · 이어지게)`  
[확인] 손수건은 오른발 · 주머니에서 꺼냄

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is his normal neat hair.
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. Its RIGHT hind foot is the sore one.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: kind, careful, gentle smile. T. rex: calm, grateful.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan takes the light-blue handkerchief out of his pocket and ties it carefully around the T. rex's RIGHT foot like a bandage. The T. rex holds still, eyes gentle.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 티라노가 고개를 숙여 주환이를 할짝 핥자, 주환이 머리가 뾰족 솟아요. — `dino-p16b.png`

이 그림에서 읽는 글: 티라노가 고개를 숙이더니, 할짝! / 주환이 머리가 하늘로 뾰족 솟았어요.  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p16.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 주환이 머리가 위로 뾰족 · 손수건 오른발

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. A light-blue handkerchief is tied around its RIGHT hind foot like a bandage.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: surprised, eyes squeezed shut, starting to laugh. T. rex: affectionate.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": LICK! The T. rex bends down and licks Juhwan with a huge tongue; his hair is pushed straight up into a tall spiky point. Juhwan's surprised face, eyes squeezed. The blue handkerchief is tied on the T. rex's right foot.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 친구들이 깔깔 웃고, 드디어 일곱 번째 별이 켜져요. — `dino-p16c.png`

이 그림에서 읽는 글: "앗, 내 멋진 머리!" 모두 깔깔 웃었어요. / 딩동댕! 드디어 일곱 번째 별이 켜졌어요! ⭐  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p16.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 별 7개 모두 · 주환이 머리 뾰족 · 손수건 오른발

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Warm afternoon sunshine in a forest clearing: blue sky, sunbeams. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold. Right now exactly 7 of the 7 star gems glow gold and the other 0 are dark grey.
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. A light-blue handkerchief is tied around its RIGHT hind foot like a bandage.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Everyone: laughing out loud. Juhwan: touching his spiky hair, embarrassed but happy. T. rex: happy.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": All the friends laugh out loud. Juhwan touches his spiky hair ('Oh no, my cool hair!'). The magic book on the grass glows bright: ALL SEVEN star gems are lit gold. The T. rex looks happy.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

## 4장. 안녕, 공룡 친구들

### 17쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | "크앙!" 티라노가 등을 낮췄어요. 타라는 뜻이에요! | "Rawr!" The T. rex put its back down. It meant, "Get on!" |
| 2 | a | 쿵쾅쿵쾅! 일곱 친구는 티라노를 타고 달렸어요. | Boom, boom! Seven friends rode on the T. rex. |
| 3 | b | "와, 람보르기니보다 빨라!" 로운이가 소리쳤어요. | "Wow, it's faster than a Lamborghini!" shouted Roun. |
| 4 | c | 아기 트리케라톱스도, 브라키오사우루스도 따라왔어요. | The baby Triceratops came. The Brachiosaurus came, too. |
| 5 | c | 프테라노돈은 하늘에서 빙글빙글 춤을 추었어요. | The Pteranodon danced in the sky. |

#### 티라노가 등을 낮추자 친구들이 하나둘 올라타요. — `dino-p17.png`

이 그림에서 읽는 글: "크앙!" 티라노가 등을 낮췄어요. 타라는 뜻이에요! / 쿵쾅쿵쾅! 일곱 친구는 티라노를 타고 달렸어요.  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p16.png(앞 쪽 · 이어지게)`  
[확인] 사람 7명 · 손수건 오른발

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Late afternoon: warm golden sunlight across a wide meadow, blue sky. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. A light-blue handkerchief is tied around its RIGHT hind foot like a bandage.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Everyone: excited, helping each other climb.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The T. rex lowers its body to the ground ('Get on!'); the children climb up its tail and back one by one, helping each other.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 일곱 친구가 티라노를 타고 초원을 쿵쾅쿵쾅 달려요. — `dino-p17b.png`

이 그림에서 읽는 글: "와, 람보르기니보다 빨라!" 로운이가 소리쳤어요.  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p17.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 7명 · 자동차 그리지 않기

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Late afternoon: warm golden sunlight across a wide meadow, blue sky. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. A light-blue handkerchief is tied around its RIGHT hind foot like a bandage.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Everyone: joyful, wind in their hair; Roun: shouting with joy.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Boom, boom! The seven friends ride on the T. rex's back as it runs across a wide sunny meadow, wind in their hair, Roun in front shouting with joy. No cars, no logos.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 아기 트리케라톱스와 브라키오사우루스가 따라오고, 하늘에서 프테라노돈이 빙글빙글 춤춰요. — `dino-p17c.png`

이 그림에서 읽는 글: 아기 트리케라톱스도, 브라키오사우루스도 따라왔어요. / 프테라노돈은 하늘에서 빙글빙글 춤을 추었어요.  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `ch-d-trike.png`, `ch-d-brachio.png`, `ch-d-ptera.png`, `dino-p00.png(표지 · 그림체)`, `dino-p17.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 공룡 4종 · 사람 7명 · 크기: 브라키오 > 티라노 > 아기 트리케라톱스

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Late afternoon: warm golden sunlight across a wide meadow, blue sky. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. A light-blue handkerchief is tied around its RIGHT hind foot like a bandage.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[DINOSAUR] a baby Triceratops, about the size of a big dog: chubby four-legged body, a short bony frill with a scalloped edge, exactly THREE short rounded horns (two above the eyes, one small on the nose), a parrot-like beak, sandy-brown skin with soft darker spots, huge innocent eyes.
[SIZE] Each child is about 115 cm tall. The baby Triceratops is a BABY about as big as a large dog — the top of its frill is level with a child's chest; much smaller than a grown-up Triceratops.
[DINOSAUR] a gigantic, gentle Brachiosaurus: front legs longer than the back legs, a very long neck held high like a crane, a small head with a rounded bony crest over the nose, short tail, grey-green wrinkled skin, calm kind eyes.
[SIZE] Each child is about 115 cm tall. The Brachiosaurus is GIGANTIC — about 13 m tall, as tall as a four-story building. Each leg is as thick as a big old tree trunk and about three times taller than a child; a child beside its foot only reaches its ankle. Its head is high above the treetops.
[DINOSAUR] a Pteranodon (a flying reptile, NOT a dinosaur): huge leathery wings stretched between the long fourth finger and the legs, a long pointed TOOTHLESS beak, a long backward-pointing crest on the back of the head, a short body, no feathers, no tail.
[SIZE] Each child is about 115 cm tall. The Pteranodon has enormous wings — about 6 m from wingtip to wingtip, wider than a minibus; its shadow on the ground covers several children.
[FACES] Everyone: joyful.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Wide, joyful view across a sunny meadow: the gigantic T. rex carrying the seven friends on its back runs to the right; the baby Triceratops (big-dog size) trots beside its feet; behind them the Brachiosaurus strides along — about three times taller than the T. rex, its head high in the sky; the Pteranodon circles and dances in the sky.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 18쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 일곱 개의 별이 하늘로 날아올랐어요. | Seven stars flew up to the sky. |
| 2 | a | 집에 갈 시간이에요. | It was time to go home. |
| 3 | b | "발 다 나으면, 신나게 뛰어놀아!" | "When your foot is better, run and play!" |
| 4 | b | 주환이가 티라노의 코를 꼭 안았어요. | Juhwan hugged the T. rex's nose. |
| 5 | c | 티라노도 짧은 앞발을 흔들었어요. 파닥파닥! | The T. rex waved its short arms. Flap, flap! |
| 6 | c | 그리고 슈우우웅! | And then, WHOOSH! |

#### 노을 진 하늘로 별 일곱 개가 반짝이며 날아올라요. — `dino-p18.png`

이 그림에서 읽는 글: 일곱 개의 별이 하늘로 날아올랐어요. / 집에 갈 시간이에요.  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `ref-d-book.png`, `dino-p00.png(표지 · 그림체)`, `dino-p17.png(앞 쪽 · 이어지게)`  
[확인] 별 7개 · 노을(밤 아님) · 사람 7명

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Sunset over the valley: the sky glows orange, pink and lavender, warm golden light on everyone; not yet night (no dark-blue sky, no moon). The magic stars are the brightest lights. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold.
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. A light-blue handkerchief is tied around its RIGHT hind foot like a bandage.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Everyone: amazed, and a little sad that it is time to go.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The seven friends sit around the open magic book on the grass; seven glowing golden stars rise out of the book one after another and fly up into the sunset sky. The gigantic T. rex sits behind them and watches.
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### ⭐ 티라노가 머리를 땅에 내려놓고, 주환이가 커다란 코를 꼭 안아 줘요. — `dino-p18b.png`

이 그림에서 읽는 글: "발 다 나으면, 신나게 뛰어놀아!" / 주환이가 티라노의 코를 꼭 안았어요.  
첨부: `ch-d-juhwan.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p18.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 주환이 머리 뾰족 · 손수건 오른발 · 노을

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Sunset over the valley: the sky glows orange, pink and lavender, warm golden light on everyone; not yet night (no dark-blue sky, no moon). The magic stars are the brightest lights. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. A light-blue handkerchief is tied around its RIGHT hind foot like a bandage.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Juhwan: a tender goodbye, eyes closed. T. rex: eyes closed, peaceful.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The T. rex lies down and rests its huge head on the grass; Juhwan hugs the end of its big nose with both arms, eyes closed, saying goodbye. The T. rex closes its eyes too. Its head is much bigger than Juhwan.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

#### 티라노가 짧은 앞발을 파닥파닥 흔들고, 친구들이 금빛 속으로 슈우웅 날아올라요. — `dino-p18c.png`

이 그림에서 읽는 글: 티라노도 짧은 앞발을 흔들었어요. 파닥파닥! / 그리고 슈우우웅!  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-d-hayul.png`, `ch-d-jia.png`, `ch-d-somin.png`, `ch-d-roun.png`, `ch-d-siwoo.png`, `ch-pu-basic.png`, `ch-d-trex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p18.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 티라노 앞발가락 2개 · 손수건 오른발 · 노을

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Sunset over the valley: the sky glows orange, pink and lavender, warm golden light on everyone; not yet night (no dark-blue sky, no moon). The magic stars are the brightest lights. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces. His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, pink sneakers.
[CHARACTER] Hayul: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-hayul (straight bangs and two braids with pink hair ties). Wearing: a plain purple T-shirt, navy shorts, lilac sneakers.
[CHARACTER] Jia: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-jia (shoulder-length hair with a small pink hair clip). Wearing: a plain red T-shirt, denim shorts, red sneakers.
[CHARACTER] Somin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-somin (two round buns on top of the head with pink ribbons). Wearing: a plain yellow T-shirt, khaki shorts, yellow sneakers.
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, orange sneakers.
[CHARACTER] Siwoo: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-siwoo (short black hair and a round face). Wearing: a plain green T-shirt, khaki shorts, green sneakers.
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[DINOSAUR] a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil. A light-blue handkerchief is tied around its RIGHT hind foot like a bandage.
[SIZE] Each child is about 115 cm tall. The Tyrannosaurus rex is GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small.
[FACES] Friends: happy, waving goodbye. T. rex: waving.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The T. rex stands and waves its tiny two-fingered arms — flap, flap! — as a swirl of golden starlight lifts the seven friends up into the sky, waving goodbye. WHOOSH!
[CHECK] Exactly 7 people (Juhwan, Chaebin, Hayul, Jia, Somin, Roun, Siwoo). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. T. rex arms have exactly two fingers. No text anywhere. The top-right corner is natural background. Time of day must match [TIME & LIGHT].
```

### 19쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | "주환아, 일어나야지." | "Juhwan, time to wake up." |
| 2 | a | 눈을 떠 보니, 소미 선생님이 웃고 있었어요. | He opened his eyes. Teacher Somi was smiling. |
| 3 | b | 공룡도 없고, 빛나는 책도 없어요. | No dinosaurs. No magic book. |
| 4 | b | "에이, 꿈이었잖아." | "Oh, it was just a dream." |
| 5 | c | "그런데 주환아, 머리가 왜 그래?" | "But Juhwan, what happened to your hair?" |
| 6 | c | 주환이 머리가 하늘로 뾰족 솟아 있었어요! | His hair was standing up! |

#### 낮잠 방에서 소미 선생님이 웃으며 주환이를 깨워요. — `dino-p19.png`

이 그림에서 읽는 글: "주환아, 일어나야지." / 눈을 떠 보니, 소미 선생님이 웃고 있었어요.  
첨부: `ch-d-juhwan.png`, `ch-d-somi.png`, `dino-p00.png(표지 · 그림체)`, `dino-p18.png(앞 쪽 · 이어지게)`  
[확인] 사람 2명 · 주환이 머리 뾰족

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Mid-afternoon right after nap time: the curtains are open and the room is bright with daylight. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[CHARACTER] Teacher Somi: a kind young kindergarten teacher in her late 20s — same face, hair and look as the attached character sheet ch-somi: shoulder-length dark-brown hair, warm smile; a cream knit cardigan over a white shirt, a pale-yellow apron, a long beige skirt, white indoor shoes.
[FACES] Juhwan: just waking up, sleepy blink, confused. Teacher Somi: warm smile.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The kindergarten nap room in soft afternoon light. Teacher Somi kneels by Juhwan's futon and gently wakes him with a smile.
[CHECK] Exactly 2 people (Juhwan, Teacher Somi). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### 주환이가 눈을 비비며 둘러보니 공룡도 빛나는 책도 없어요. — `dino-p19b.png`

이 그림에서 읽는 글: 공룡도 없고, 빛나는 책도 없어요. / "에이, 꿈이었잖아."  
첨부: `ch-d-juhwan.png`, `ch-d-toytrex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p19.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 책 없음 · 주환이 머리 뾰족 · 신발 없음

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Mid-afternoon right after nap time: the curtains are open and the room is bright with daylight. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[TOY] a plastic toy Tyrannosaurus rex about the length of a child's forearm, dark green with a cream belly; its RIGHT foot is loose and dangles from the leg.
[FACES] Juhwan: sleepy, rubbing his eyes, a little disappointed it was only a dream.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan sits up rubbing his eyes and looks around: just the ordinary nap room, blankets and pillows — no dinosaurs, no magic book. The toy T. rex stands on a shelf in the background. His legs are under the blanket or bare.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### ⭐ 선생님과 친구들이 뾰족 솟은 주환이 머리를 보고 웃어요. — `dino-p19c.png`

이 그림에서 읽는 글: "그런데 주환아, 머리가 왜 그래?" / 주환이 머리가 하늘로 뾰족 솟아 있었어요!  
첨부: `ch-d-juhwan.png`, `ch-d-somi.png`, `ch-d-chaebin.png`, `ch-d-roun.png`, `ch-pu-basic.png`, `dino-p00.png(표지 · 그림체)`, `dino-p19.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 4명 · 머리 뾰족

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Mid-afternoon right after nap time: the curtains are open and the room is bright with daylight. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is pushed straight UP into one tall, funny spike (licked by the T. rex).
[CHARACTER] Teacher Somi: a kind young kindergarten teacher in her late 20s — same face, hair and look as the attached character sheet ch-somi: shoulder-length dark-brown hair, warm smile; a cream knit cardigan over a white shirt, a pale-yellow apron, a long beige skirt, white indoor shoes.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[CHARACTER] Roun: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-roun (short, slightly messy hair). Wearing: a plain orange T-shirt, navy shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[FACES] Teacher Somi, Chaebin, Roun: laughing kindly. Juhwan: puzzled, touching his hair.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Teacher Somi, Chaebin and Roun point at Juhwan's hair, standing straight up in a tall spike, and laugh warmly; Juhwan touches it, puzzled.
[CHECK] Exactly 4 people (Juhwan, Teacher Somi, Chaebin, Roun). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

### 20쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 주환이는 장난감 티라노에게 달려갔어요. | Juhwan ran to the toy T. rex. |
| 2 | a | "아까는 미안해. 발 많이 아팠지?" | "I'm sorry. Your foot hurt a lot, right?" |
| 3 | b | 손수건을 꺼내려는데, 어? 주머니가 텅 비었어요. | He looked for his handkerchief. But his pocket was empty! |
| 4 | b | 티라노의 발에 파란 손수건이 꼭 묶여 있었거든요! | The blue handkerchief was on the T. rex's foot! |
| 5 | c | "주환아, 이 공룡은 이름이 뭐야?" 채빈이가 물었어요. | "Juhwan, what is this dinosaur?" asked Chaebin. |
| 6 | c | 주환이가 씩 웃었어요. "티라노사우루스. 내 친구야." | Juhwan smiled. "Tyrannosaurus. He is my friend." |

#### 주환이가 장난감 티라노에게 달려가 미안하다고 말해요. — `dino-p20.png`

이 그림에서 읽는 글: 주환이는 장난감 티라노에게 달려갔어요. / "아까는 미안해. 발 많이 아팠지?"  
첨부: `ch-d-juhwan.png`, `ch-d-toytrex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p19.png(앞 쪽 · 이어지게)`  
[확인] 주환이 머리 보통 · 장난감 티라노

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Mid-afternoon: the classroom is bright with daylight. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[TOY] a plastic toy Tyrannosaurus rex about the length of a child's forearm, dark green with a cream belly; a light-blue handkerchief is tied around its RIGHT foot like a bandage.
[FACES] Juhwan: sorry, gentle.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": The sunny classroom. Juhwan (his hair is normal again) kneels in front of the toy shelf and talks softly to the toy T. rex: 'I'm sorry.'
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### ⭐ 텅 빈 주머니를 뒤집어 본 주환이가, 장난감 티라노 발에 묶인 파란 손수건을 발견해요. — `dino-p20b.png`

이 그림에서 읽는 글: 손수건을 꺼내려는데, 어? 주머니가 텅 비었어요. / 티라노의 발에 파란 손수건이 꼭 묶여 있었거든요!  
첨부: `ch-d-juhwan.png`, `ch-d-toytrex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p20.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손수건은 장난감 오른발 · 빈 주머니

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Mid-afternoon: the classroom is bright with daylight. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[TOY] a plastic toy Tyrannosaurus rex about the length of a child's forearm, dark green with a cream belly; a light-blue handkerchief is tied around its RIGHT foot like a bandage.
[FACES] Juhwan: surprised, amazed.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Juhwan pulls his empty shorts pocket inside out, surprised — then sees it: the light-blue handkerchief is tied around the RIGHT foot of the toy T. rex, exactly like in the dream.
[CHECK] Exactly 1 person (Juhwan). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```

#### 채빈이가 공룡 이름을 묻자, 장난감 티라노를 든 주환이가 씩 웃어요. — `dino-p20c.png`

이 그림에서 읽는 글: "주환아, 이 공룡은 이름이 뭐야?" 채빈이가 물었어요. / 주환이가 씩 웃었어요. "티라노사우루스. 내 친구야."  
첨부: `ch-d-juhwan.png`, `ch-d-chaebin.png`, `ch-pu-basic.png`, `ch-d-toytrex.png`, `dino-p00.png(표지 · 그림체)`, `dino-p20.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 2명 · 손수건 오른발

```text
[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "Hello, Ocean!" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[TIME & LIGHT] Mid-afternoon: the classroom is bright with daylight. Keep exactly this time of day.
[CHARACTER] Juhwan: a 6–7-year-old Korean boy, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-juhwan (short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little). Wearing: a plain navy-blue T-shirt, light-grey shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten). His hair is his normal neat hair.
[CHARACTER] Chaebin: a 6–7-year-old Korean girl, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-chaebin (two high pigtails tied with a sky-blue bow and a small hair clip). Wearing: a plain pink T-shirt, white shorts, white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).
[TOY] Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot).
[TOY] a plastic toy Tyrannosaurus rex about the length of a child's forearm, dark green with a cream belly; a light-blue handkerchief is tied around its RIGHT foot like a bandage.
[FACES] Juhwan: warm smile. Chaebin: curious.
[SCENE] Picture book "Juhwan, the Dinosaur Doctor": Chaebin (holding Pooh Unni) asks the toy's name; Juhwan holds up the toy T. rex with the blue handkerchief on its right foot and smiles warmly: 'Tyrannosaurus. He is my friend.' Sunlight through the window.
[CHECK] Exactly 2 people (Juhwan, Chaebin). No extra people. Each child keeps their own face and T-shirt color (Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. No text anywhere. The top-right corner is natural background. Indoors: NO shoes anywhere — not on feet, not beside the futons. Time of day must match [TIME & LIGHT].
```
