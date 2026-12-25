# 🌊 「바다야, 안녕! — Hello, Ocean!」 그림 프롬프트 (뮤즈용)

> 원고(최종본)는 `scripts/story/ocean.py`에 그대로 있어요. 이 문서는 그림 만들기용이에요.
> 그림 **72장**: 캐릭터 → 표지(00) → 장면 01~24 → 중간 그림 47장. 한 그림이 글 2줄 이하만 맡아서, 앞 책들보다 자주 그림이 바뀌어요.

## 0. 만들기 전에 꼭 읽어 주세요

1. **프롬프트는 영어**예요. 상자 안 글을 통째로 복사해 주세요. 위에 한국어 요약 · 함께 올릴 그림 · [확인]을 적었어요.
2. **순서**: ① 결 · 새봄 · 엄마 캐릭터(사진을 함께 넣어서) → ② 바다 동물 → ③ 표지 `ocean-p00` → ④ 장면 01~24 → ⑤ 중간 그림. 앞에서 만든 그림을 뒤 그림에 참고로 넣어야 얼굴과 장비가 같게 나와요.
3. 🔒 **아이 사진은 뮤즈에만 올리고, 저에게 보내거나 저장소에 올리지 마세요.** 저는 완성된 그림만 받아요.
4. **그림체**: 이 책은 정글 · 산타와 달라요. 실사보다 더 아름다운 바닷속(영화 같은 빛 · 실제와 똑같은 바다 동물) + 따뜻한 애니메이션 영화 수준의 사람이에요. 정글 · 산타 그림은 참고로 넣지 마세요.
5. **스쿠버 장비**(뮤즈가 잘 틀려요) — 그림마다 확인해 주세요:
   - 물속에서는 **호흡기를 늘 입에 물고** 있어요(입을 벌리고 웃거나 말하지 않아요. 마음은 눈과 눈썹으로).
   - 공기방울은 **호흡기 옆**에서 올라가요(코나 머리 위가 아니에요). 물안경이 **코까지 덮어요**.
   - 공기통은 **한 사람에 하나**, 등에. 호스: 오른쪽 어깨 → 호흡기, 왼쪽 어깨 → 부력조절기.
   - 엄마는 **노란 보조 호흡기**(가슴), **잔압계**(왼쪽 허리), **손목 컴퓨터**, 긴 검정 오리발.
   - 색: 엄마 검정+청록 · 결 남색+청록 · 새봄 분홍+흰색. 산호를 밟거나 동물을 만지지 않아요.
6. **[확인]**: 사람 수 · 쌍둥이 얼굴이 서로 다른지 · 장비 · 동물이 실제 종과 같은지 · 글자 없음 · 오른쪽 위 모서리가 자연스러운 배경(앱 아이콘 자리). 틀리면 한 가지씩 고쳐 달라고 해 주세요(예: "호흡기를 입에 물려 줘", "공기통을 하나만").
7. **파일 이름**: `ocean-p00.png` … `ocean-p24.png`, 중간 그림 `ocean-p05b.png`처럼요. `00.png`, `05b.png`처럼 짧게 보내셔도 제가 맞춰요. 정사각형이 아니어도 자르지 않고 바다색으로 채워요.

## 1. 캐릭터 — 사람 (사진 + 이 프롬프트)

동그라미 그림용 `ch-…`(잠수복, 초록 배경)과, 집 · 비행기 장면 참고용 `ref-…`(평상복)을 사람마다 한 장씩 만들어요.

### 결 — `ch-o-gyeol.png` (잠수복)

첨부: 결 사진(뮤즈에만)

```text
[TASK] Turn the person in the attached photo into a character for a premium picture book: keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable; do not copy the photo's clothes, background or pose.
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical).
[OUTFIT] Scuba diving gear (draw exactly): a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins. The mask is pushed up on the forehead and the regulator hangs at the chest so the whole face is visible, smiling.
[POSE] Standing, facing the viewer, whole body visible including the fins.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 결 — `ref-o-gyeol.png` (평상복 · 참고용)

첨부: `ch-o-gyeol.png`

```text
[TASK] Draw the same person as in the attached character sheet ch-o-gyeol (same face, hair, age). Only the clothes change.
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[OUTFIT] a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[POSE] Standing, facing the viewer, a friendly smile, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 새봄 — `ch-o-saebom.png` (잠수복)

첨부: 새봄 사진(뮤즈에만)

```text
[TASK] Turn the person in the attached photo into a character for a premium picture book: keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable; do not copy the photo's clothes, background or pose.
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical).
[OUTFIT] Scuba diving gear (draw exactly): a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins. The mask is pushed up on the forehead and the regulator hangs at the chest so the whole face is visible, smiling.
[POSE] Standing, facing the viewer, whole body visible including the fins.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 새봄 — `ref-o-saebom.png` (평상복 · 참고용)

첨부: `ch-o-saebom.png`

```text
[TASK] Draw the same person as in the attached character sheet ch-o-saebom (same face, hair, age). Only the clothes change.
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[OUTFIT] a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[POSE] Standing, facing the viewer, a friendly smile, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 엄마 — `ch-o-mom.png` (잠수복)

첨부: 엄마 사진(뮤즈에만)

```text
[TASK] Turn the person in the attached photo into a character for a premium picture book: keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable; do not copy the photo's clothes, background or pose.
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes.
[OUTFIT] Scuba diving gear (draw exactly): a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard. The mask is pushed up on the forehead and the regulator hangs at the chest so the whole face is visible, smiling.
[POSE] Standing, facing the viewer, whole body visible including the fins.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 엄마 — `ref-o-mom.png` (평상복 · 참고용)

첨부: `ch-o-mom.png`

```text
[TASK] Draw the same person as in the attached character sheet ch-o-mom (same face, hair, age). Only the clothes change.
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[OUTFIT] a white linen shirt with rolled sleeves, khaki pants, hair in a low bun.
[POSE] Standing, facing the viewer, a friendly smile, whole body visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 쌍둥이 나란히 — `ch-o-twins.png` · 셋 나란히 — `ch-o-trio.png`

첨부: `ch-o-gyeol.png` `ch-o-saebom.png` (+ `ch-o-mom.png`)

```text
[TASK] Put the attached characters side by side in ONE row, same scale, copied exactly from their own sheets (do not mix their faces — they are fraternal twins and look completely different).
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[ORDER] Left to right: Gyeol (navy-and-turquoise wetsuit), Saebom (coral-pink-and-white wetsuit). For ch-o-trio: Gyeol, Mom (black-and-teal wetsuit, in the middle), Saebom.
[POSE] Masks on foreheads, regulators hanging, friendly smiles, whole bodies visible.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. The row centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

## 2. 캐릭터 — 바다 동물 (사진처럼 정확하게)

### 범고래 — `ch-o-orca.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a wild orca (killer whale): glossy black back, crisp white eye patch, white belly and chin, grey saddle patch behind the tall dorsal fin, accurate proportions. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 바다거북 — `ch-o-turtle.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a large, calm green sea turtle (Chelonia mydas): a domed brown-olive shell with a natural tile pattern and a little green algae, scaly flippers, kind dark eyes. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 흰동가리 — `ch-o-clown.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a clownfish (Amphiprion ocellaris): bright orange with three white bands edged in thin black lines, rounded fins with black edges. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 분홍 해마 — `ch-o-seahorse.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a pygmy seahorse (Hippocampus bargibanti), only 2 cm long: pink body covered in round pink-red bumps that match its pink sea fan, tiny snout, curled tail. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 작은 복어 — `ch-o-puffer.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a small white-spotted pufferfish (Arothron hispidus): grey-brown with tiny white spots, big round eyes, small beak-like mouth. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 만다린피시 — `ch-o-mandarin.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a mandarinfish (Synchiropus splendidus): swirling electric-blue and orange-green psychedelic pattern, big dorsal fin, small and shy. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 씬벵이 — `ch-o-frogfish.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a painted frogfish (Antennarius pictus): round lumpy body, yellow-orange with dark spots, hand-like pectoral fins it uses to walk. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 아기 문어 — `ch-o-babyocto.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a tiny baby octopus, the size of a fingernail: soft translucent brown-pink skin, two shiny black eyes, eight little arms. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 빨간 문어 — `ch-o-redocto.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a big friendly day octopus (Octopus cyanea) colored deep red: soft bumpy skin, golden eyes, long curling arms with suckers. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 엄마 만타가오리 — `ch-o-manta.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a mother reef manta ray (Mobula alfredi): huge diamond-shaped wings, black back with white shoulder patches, white belly, two cephalic fins at the front, a gentle eye. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

### 아기 만타 — `ch-o-babymanta.png`

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. Absolutely no text.
[ANIMAL] a baby reef manta ray (Mobula alfredi), about one meter wide: same colors as its mother, black back, white shoulder patches. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.
[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no water, no bubbles, no cast shadow, no glow or outline halo. Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.
```

## 3. 표지 · 장면 · 중간 그림

> 쪽마다 ① 원래 그림(`ocean-pNN`) → ② 중간 그림(b, c, d) 순서로 만들어요. ⭐는 그 쪽에서 가장 중요한 그림이에요(먼저 만들면 좋아요).

### 표지 — `ocean-p00.png` · 📕 책장 표지

첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-manta.png`, `ch-o-turtle.png`, `ch-o-clown.png`  
[확인] 사람 3명(엄마·결·새봄) · 쌍둥이 얼굴이 서로 다름 · 장비 색(엄마 검정+청록, 결 남색+청록, 새봄 분홍+흰색) · 글자 없음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a mother reef manta ray (Mobula alfredi): huge diamond-shaped wings, black back with white shoulder patches, white belly, two cephalic fins at the front, a gentle eye.
[ANIMAL] a large, calm green sea turtle (Chelonia mydas): a domed brown-olive shell with a natural tile pattern and a little green algae, scaly flippers, kind dark eyes.
[ANIMAL] a clownfish (Amphiprion ocellaris): bright orange with three white bands edged in thin black lines, rounded fins with black edges.
[SCENE] Picture book "Hello, Ocean!": Book cover. Mom, Gyeol and Saebom swim side by side over a glowing coral reef, the twins holding hands between them, looking up in wonder. Above them a graceful reef manta ray glides through the sunbeams; a green sea turtle, a clownfish in its anemone and a school of small silver fish around them. Magical, inviting, wide view; the upper area is open blue water with light rays.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 1쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 결이와 새봄이는 쌍둥이예요. 하지만 얼굴은 완전히 달라요! | Gyeol and Saebom are twins. But they look very different! |
| 2 | a | 엄마는 바닷속을 누비는 바다 탐험가예요. | Their mom is an ocean explorer. |
| 3 | b | 엄마가 돌아온 날이면, 집 안에 바다 이야기가 가득했어요. | When Mom came home, she told them sea stories. |
| 4 | b | "엄마, 오늘은 누구를 만났어?" | "Mom, who did you meet today?" |
| 5 | c | "범고래! 버스만큼 컸어!" | "An orca! It was as big as a bus!" |
| 6 | c | "우아! 나도 범고래 보고 싶어!" | "Wow! I want to see an orca, too!" |

#### 바다 탐험가 엄마가 커다란 잠수 가방을 들고 집에 돌아오자 결이와 새봄이가 달려가요. — `ocean-p01.png`

이 그림에서 읽는 글: 결이와 새봄이는 쌍둥이예요. 하지만 얼굴은 완전히 달라요! / 엄마는 바닷속을 누비는 바다 탐험가예요.  
첨부: `ref-o-mom.png`, `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`  
[확인] 사람 3명 · 쌍둥이 얼굴이 완전히 다름

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a white linen shirt with rolled sleeves, khaki pants, hair in a low bun.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[SCENE] Picture book "Hello, Ocean!": A cozy, sunlit Korean apartment living room. Mom has just come home from an expedition, a big dive bag on her shoulder and a rolled wetsuit under her arm; Gyeol and Saebom run to hug her. On the wall, framed underwater photos (no text) and a big blue world map; a shell collection on a shelf.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 엄마가 소파에서 바다 이야기를 들려주고, 쌍둥이가 눈을 반짝이며 들어요. — `ocean-p01b.png`

이 그림에서 읽는 글: 엄마가 돌아온 날이면, 집 안에 바다 이야기가 가득했어요. / "엄마, 오늘은 누구를 만났어?"  
첨부: `ref-o-mom.png`, `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p01.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a white linen shirt with rolled sleeves, khaki pants, hair in a low bun.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[SCENE] Picture book "Hello, Ocean!": Evening, the same living room. Mom sits on the sofa telling a sea story, hands spread wide; Gyeol and Saebom sit close on either side, eyes shining, listening.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 엄마 머리 위 꿈 구름 속에서 버스만큼 커다란 범고래가 헤엄쳐요. — `ocean-p01c.png`

이 그림에서 읽는 글: "범고래! 버스만큼 컸어!" / "우아! 나도 범고래 보고 싶어!"  
첨부: `ref-o-mom.png`, `ref-o-gyeol.png`, `ref-o-saebom.png`, `ch-o-orca.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p01.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 범고래가 버스와 길이가 비슷함 · 꿈 구름 안에만 범고래·버스 · 글자 없음(버스에도)

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a white linen shirt with rolled sleeves, khaki pants, hair in a low bun.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[ANIMAL] a wild orca (killer whale): glossy black back, crisp white eye patch, white belly and chin, grey saddle patch behind the tall dorsal fin, accurate proportions.
[SCENE] Picture book "Hello, Ocean!": The same sofa. Mom stretches her arms as wide as she can; above the three of them floats a big, softly glowing dream-cloud showing a real orca swimming beside a yellow city bus for size — the orca is as long as the bus. Gyeol and Saebom gaze up at the dream with open mouths of wonder.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 2쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | "나도 바다에 갈래!" | "I want to go, too!" |
| 2 | a | 새봄이가 폴짝 뛰었어요. | Saebom jumped up and down. |
| 3 | b | 결이는 이불 속으로 쏙 숨었어요. | Gyeol hid under his blanket. |
| 4 | b | "바다는 깊고 캄캄하잖아. 난 무서워." | "The sea is deep and dark. I am scared." |

#### 새봄이가 침대 위에서 폴짝폴짝 뛰며 바다에 가고 싶어 해요. — `ocean-p02.png`

이 그림에서 읽는 글: "나도 바다에 갈래!" / 새봄이가 폴짝 뛰었어요.  
첨부: `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p01.png(앞 쪽 · 이어지게)`  
[확인] 아이 2명 · 잠옷

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: light-blue pajamas with small whales.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: pink pajamas with small stars.
[SCENE] Picture book "Hello, Ocean!": The twins' bedroom at night, warm lamp light. Saebom, in pajamas, jumps up high on her bed with both arms raised, full of excitement. In the next bed Gyeol, in pajamas, pulls his blanket up to his nose.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 결이가 이불 속에서 빼꼼 내다보고, 작은 구름 속에 깊고 캄캄한 바다가 보여요. — `ocean-p02b.png`

이 그림에서 읽는 글: 결이는 이불 속으로 쏙 숨었어요. / "바다는 깊고 캄캄하잖아. 난 무서워."  
첨부: `ref-o-gyeol.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p02.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 결 1명 · 무섭지 않게

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: light-blue pajamas with small whales.
[SCENE] Picture book "Hello, Ocean!": Close-up: Gyeol peeks out from under a thick blanket, only his worried eyes and hair visible. A small dream-cloud beside him shows deep, dark blue water fading into darkness — mysterious, not scary.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 3쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 어느 날, 엄마가 작은 물안경 두 개를 꺼냈어요. | One day, Mom took out two small masks. |
| 2 | a | "너희도 많이 컸구나. 우리 같이 바닷속 세상을 구경해 볼까?" | "You are big now. Let's go see the world under the sea!" |
| 3 | b | "좋아!" 새봄이는 후다닥 가방을 쌌어요. | "Yes!" Saebom packed her bag fast. |
| 4 | b | 결이는 가만히 서 있었어요. | But Gyeol did not move. |
| 5 | c | "걱정 마. 나만 믿어!" | "Don't worry. I am with you!" |
| 6 | c | 새봄이가 결이의 손을 꼭 잡았어요. | Saebom held his hand. |

#### 엄마가 작은 물안경 두 개를 꺼내 쌍둥이에게 보여 줘요. — `ocean-p03.png`

이 그림에서 읽는 글: 어느 날, 엄마가 작은 물안경 두 개를 꺼냈어요. / "너희도 많이 컸구나. 우리 같이 바닷속 세상을 구경해 볼까?"  
첨부: `ref-o-mom.png`, `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p02.png(앞 쪽 · 이어지게)`  
[확인] 물안경 정확히 2개(청록·분홍) · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a white linen shirt with rolled sleeves, khaki pants, hair in a low bun.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[SCENE] Picture book "Hello, Ocean!": Bright morning in the living room. Mom kneels and holds out two small children's diving masks — one with a turquoise frame, one with a pink frame. Gyeol and Saebom lean in to look.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 새봄이는 후다닥 가방을 싸고, 결이는 물안경을 들고 가만히 서 있어요. — `ocean-p03b.png`

이 그림에서 읽는 글: "좋아!" 새봄이는 후다닥 가방을 쌌어요. / 결이는 가만히 서 있었어요.  
첨부: `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p03.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[SCENE] Picture book "Hello, Ocean!": Saebom hurriedly stuffs a swimsuit, a towel and her pink mask into a small backpack; behind her Gyeol stands still holding his turquoise mask, unsure.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 새봄이가 결이의 손을 꼭 잡고 활짝 웃어요. — `ocean-p03c.png`

이 그림에서 읽는 글: "걱정 마. 나만 믿어!" / 새봄이가 결이의 손을 꼭 잡았어요.  
첨부: `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p03.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손을 잡은 모습 · 아이 2명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[SCENE] Picture book "Hello, Ocean!": Close-up of the twins: Saebom firmly holds Gyeol's hand in both of hers and smiles encouragingly; Gyeol looks at her, a little calmer.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 4쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 슈웅! 비행기가 날아올랐어요. | Zoom! The airplane flew up high. |
| 2 | b | 인도네시아의 작은 섬에 도착했어요. | They came to a small island in Indonesia. |
| 3 | b | 바다가 별을 뿌린 것처럼 반짝반짝 빛났어요. | The sea was shining like stars. |
| 4 | c | "우아, 하늘보다 더 파래!" | "Wow! It is bluer than the sky!" |

#### 비행기가 구름 위로 슈웅 날아올라요. — `ocean-p04.png`

이 그림에서 읽는 글: 슈웅! 비행기가 날아올랐어요.  
첨부: `ocean-p00.png(표지 · 그림체)`, `ocean-p03.png(앞 쪽 · 이어지게)`  
[확인] 비행기에 글자·로고 없음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCENE] Picture book "Hello, Ocean!": A passenger airplane (no logo, no text) zooms up through fluffy white clouds above a sparkling turquoise ocean dotted with tiny green islands, bright sun.
[CHECK] Exactly 0 people — no people. No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 인도네시아의 작은 섬에 도착하니 바다가 별처럼 반짝반짝 빛나요. — `ocean-p04b.png`

이 그림에서 읽는 글: 인도네시아의 작은 섬에 도착했어요. / 바다가 별을 뿌린 것처럼 반짝반짝 빛났어요.  
첨부: `ref-o-mom.png`, `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p04.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명 · 별처럼 반짝이는 바다

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a white linen shirt with rolled sleeves, khaki pants, hair in a low bun.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[SCENE] Picture book "Hello, Ocean!": Arrival at a tiny tropical island in Raja Ampat, Indonesia: white sand, palm trees, green limestone islets, a wooden jetty. Mom and the twins walk along the jetty with their bags; the clear turquoise water glitters with thousands of sparkles like stars.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 새봄이가 하늘과 바다를 가리키며 바다가 더 파랗다고 감탄해요. — `ocean-p04c.png`

이 그림에서 읽는 글: "우아, 하늘보다 더 파래!"  
첨부: `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p04.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명 · 바다가 하늘보다 파람

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a sky-blue T-shirt with a small white whale on the chest, navy shorts.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a sunny-yellow T-shirt with a small white starfish on the chest, denim shorts.
[SCENE] Picture book "Hello, Ocean!": Close-up at the end of the jetty: Saebom points from the sky to the sea, amazed; Gyeol looks too. The sea below is a deeper, brighter blue than the pale sky above.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 5쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 물안경을 쓰고, 오리발을 신어요. | Put on your mask. Put on your fins. |
| 2 | a | 공기통도 메요. 뒤뚱뒤뚱! | Put on your air tank. Wobble, wobble! |
| 3 | b | "결이야, 너 펭귄 같아!" | "Gyeol, you look like a penguin!" |
| 4 | b | "새봄이 너도 펭귄 같아!" | "Saebom, you look like a penguin, too!" |
| 5 | c | 엄마가 손가락으로 동그라미를 만들었어요. | Mom made a circle with her fingers. |
| 6 | c | "물속에서 이건 '괜찮아!'라는 뜻이야." | "In the water, this means 'I'm OK!'" |

#### 배 위에서 엄마가 쌍둥이에게 물안경과 오리발을 씌워 줘요. — `ocean-p05.png`

이 그림에서 읽는 글: 물안경을 쓰고, 오리발을 신어요. / 공기통도 메요. 뒤뚱뒤뚱!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p04.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 장비가 자세함

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": On the wooden deck of a traditional Indonesian dive boat (phinisi). Mom, already in her wetsuit, helps the twins get ready: she adjusts Saebom's mask strap while Gyeol pulls on his fins. Neatly arranged scuba gear on the deck.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 장비를 다 입은 쌍둥이가 펭귄처럼 뒤뚱뒤뚱 걸으며 서로 보고 웃어요. — `ocean-p05b.png`

이 그림에서 읽는 글: "결이야, 너 펭귄 같아!" / "새봄이 너도 펭귄 같아!"  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p05.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명 · 오리발·공기통·물안경

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": Gyeol and Saebom in full scuba gear (masks pushed up on their foreheads, regulators hanging, fins on) waddle on the deck like penguins, arms out for balance, laughing at each other.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 엄마가 손가락으로 동그라미를 만들어 '괜찮아' 신호를 알려 줘요. — `ocean-p05c.png`

이 그림에서 읽는 글: 엄마가 손가락으로 동그라미를 만들었어요. / "물속에서 이건 '괜찮아!'라는 뜻이야."  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p05.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손 모양이 정확한 OK 신호 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": Close-up on the boat: Mom shows the scuba OK sign — thumb and index finger touching to make a circle, the other three fingers straight up — and the twins copy it carefully.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 6쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 드디어 바닷속 세상으로 떠나는 날이에요! | It was time to see the world under the sea! |
| 2 | a | 엄마가 풍덩! 새봄이도 풍덩! | Mom jumped in. Splash! Saebom jumped in. Splash! |
| 3 | b | 결이는 다리가 후들후들. 하나, 둘, 셋, 풍덩! | Gyeol's legs were shaking. One, two, three, splash! |
| 4 | b | 뽀글뽀글! 결이 뒤에서 공기방울이 올라왔어요. | Bubble, bubble! Bubbles came up behind Gyeol. |
| 5 | c | "결이야, 너 방귀 뀌었어?" | "Gyeol, did you fart?" |
| 6 | c | "아니야! 그냥 공기방울이야!" | "No! It was just bubbles!" |

#### 엄마와 새봄이가 배에서 바다로 풍덩 뛰어들어요. — `ocean-p06.png`

이 그림에서 읽는 글: 드디어 바닷속 세상으로 떠나는 날이에요! / 엄마가 풍덩! 새봄이도 풍덩!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p05.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 물튀김

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": From the side of the dive boat: Mom does a giant-stride entry into the turquoise sea with a big white splash; Saebom jumps right after her, holding her mask and regulator with one hand; Gyeol watches from the edge.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 다리가 후들후들 떨리던 결이도 하나, 둘, 셋, 풍덩 뛰어들어요. — `ocean-p06b.png`

이 그림에서 읽는 글: 결이는 다리가 후들후들. 하나, 둘, 셋, 풍덩! / 뽀글뽀글! 결이 뒤에서 공기방울이 올라왔어요.  
첨부: `ch-o-gyeol.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p06.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 결 1명 · 물안경·호흡기를 손으로 누름

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": Gyeol at the edge of the boat, knees shaking, one hand holding his mask and regulator, jumping into the sea — mid-air above a splash.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 물속에서 결이 뒤로 공기방울이 뽀글뽀글 올라와 새봄이가 깔깔 웃어요. — `ocean-p06c.png`

이 그림에서 읽는 글: "결이야, 너 방귀 뀌었어?" / "아니야! 그냥 공기방울이야!"  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p06.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명 · 호흡기를 물고 있음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Just under the sparkling surface: a big burst of silvery bubbles rises behind Gyeol (they come from his regulator); Saebom points at the bubbles with laughing eyes; Gyeol's eyes look embarrassed.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 7쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 셋은 천천히 내려갔어요. 뽀글뽀글! | Down, down, down they went. Bubble, bubble! |
| 2 | a | 분홍 산호, 노랑 산호, 초록 산호! | Pink coral! Yellow coral! Green coral! |
| 3 | b | 바닷속에 커다란 꽃밭이 숨어 있었어요! | There was a big flower garden under the sea! |
| 4 | b | 결이가 손가락으로 동그라미를 만들었어요. | Gyeol made a circle with his fingers. |
| 5 | c | '괜찮아!' | I'm OK! |

#### 셋이 공기방울을 뽀글뽀글 내며 산호 위로 천천히 내려가요. — `ocean-p07.png`

이 그림에서 읽는 글: 셋은 천천히 내려갔어요. 뽀글뽀글! / 분홍 산호, 노랑 산호, 초록 산호!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p06.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 공기방울은 호흡기에서

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Mom, Gyeol and Saebom descend slowly together toward the reef, side by side, bubbles rising from their regulators; below them pink, yellow and green corals begin to appear.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 분홍·노랑·초록 산호가 꽃밭처럼 피어 있고, 결이가 손가락으로 동그라미를 만들어요. — `ocean-p07b.png`

이 그림에서 읽는 글: 바닷속에 커다란 꽃밭이 숨어 있었어요! / 결이가 손가락으로 동그라미를 만들었어요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p07.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 분홍·노랑·초록 산호 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": A breathtaking coral garden like a field of flowers: pink soft corals, yellow sea fans, green table corals, purple anemones, schools of tiny orange anthias. The three float above it; Gyeol starts to form a circle with his thumb and index finger.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 결이가 '괜찮아' 손 신호를 하고 눈으로 활짝 웃어요. — `ocean-p07c.png`

이 그림에서 읽는 글: '괜찮아!'  
첨부: `ch-o-gyeol.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p07.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 정확한 OK 손 신호 · 호흡기를 물고 있음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Close-up: Gyeol shows a perfect scuba OK sign (thumb and index finger touching in a circle, other three fingers straight up) in front of his mask; his eyes smile; corals glow behind him.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 8쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 조금 더 깊이 내려갔어요. | They went down a little more. |
| 2 | b | 앗! 결이의 귀가 아팠어요. | Ouch! Gyeol's ears hurt. |
| 3 | b | 결이는 얼른 귀를 가리켰어요. | He pointed to his ear. |
| 4 | c | 엄마가 결이의 손을 잡았어요. | Mom held his hand. |
| 5 | c | 셋은 함께 천천히 올라왔어요. | They all went up slowly. |

#### 조금 더 깊은 푸른 바다로 셋이 내려가요. — `ocean-p08.png`

이 그림에서 읽는 글: 조금 더 깊이 내려갔어요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p07.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Deeper, cooler blue water along a reef wall; the three divers sink a little deeper, the light softer.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 귀가 아픈 결이가 얼굴을 찡그리며 손가락으로 귀를 가리켜요. — `ocean-p08b.png`

이 그림에서 읽는 글: 앗! 결이의 귀가 아팠어요. / 결이는 얼른 귀를 가리켰어요.  
첨부: `ch-o-gyeol.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p08.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손가락이 귀를 가리킴 · 호흡기를 물고 있음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Close-up: Gyeol, frowning in discomfort behind his mask, points his index finger at his ear (the diver's sign for ear trouble).
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 엄마가 결이의 손을 잡고 셋이 함께 천천히 올라가요. — `ocean-p08c.png`

이 그림에서 읽는 글: 엄마가 결이의 손을 잡았어요. / 셋은 함께 천천히 올라왔어요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p08.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손잡은 모습 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Mom holds Gyeol's hand, and the three ascend slowly together, looking at each other, a gentle stream of bubbles above them.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 9쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | "나 그만할래." 결이는 눈물이 글썽글썽했어요. | "I want to stop," said Gyeol. He had tears in his eyes. |
| 2 | a | "괜찮아. 엄마도 처음엔 무서웠어." | "It's OK. I was scared, too," said Mom. |
| 3 | b | "엄마도?" | "You, too?" |
| 4 | b | "그럼! 귀가 아프기 전에 코를 잡고 살살, 흥!" | "Yes! Hold your nose and blow softly. Do it before your ears hurt." |
| 5 | c | 새봄이도 코를 잡고 흥! 얼굴이 찐빵이 됐어요. | Saebom held her nose and blew. What a funny face! |
| 6 | c | 결이는 푸하하 웃었어요. | Gyeol laughed and laughed. |

#### 배 위에서 눈물이 글썽한 결이를 엄마가 다정하게 달래요. — `ocean-p09.png`

이 그림에서 읽는 글: "나 그만할래." 결이는 눈물이 글썽글썽했어요. / "괜찮아. 엄마도 처음엔 무서웠어."  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p08.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 물안경이 이마 위

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": Back on the boat deck, masks pushed up. Gyeol sits wrapped in a towel with tears in his eyes; Mom kneels and gently holds his shoulders, speaking kindly; Saebom sits close.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 엄마가 물안경 위로 코를 잡고 살살 바람을 넣는 법을 보여 줘요. — `ocean-p09b.png`

이 그림에서 읽는 글: "엄마도?" / "그럼! 귀가 아프기 전에 코를 잡고 살살, 흥!"  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p09.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 코를 물안경 위로 잡음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": Mom, wearing her mask, demonstrates how to equalize: she pinches her nose through the soft nose pocket of the mask with thumb and index finger and blows gently. The twins watch closely.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 코를 잡고 흥 하는 새봄이의 얼굴이 찐빵처럼 부풀어 결이가 푸하하 웃어요. — `ocean-p09c.png`

이 그림에서 읽는 글: 새봄이도 코를 잡고 흥! 얼굴이 찐빵이 됐어요. / 결이는 푸하하 웃었어요.  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p09.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명 · 볼이 빵빵한 얼굴

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": Saebom pinches her nose through her mask and puffs her cheeks into a big round funny face like a steamed bun; Gyeol bursts out laughing beside her.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 10쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 결이는 엄마 손과 새봄이 손을 잡았어요. | Gyeol held Mom's hand and Saebom's hand. |
| 2 | a | 조금 내려가고, 흥! | Down a little. Blow! |
| 3 | b | 또 조금 내려가고, 흥! | Down a little more. Blow! |
| 4 | b | 어? 이제 귀가 안 아파요! | His ears did not hurt now. |
| 5 | c | '내가 해냈어!' | I did it! |

#### 결이가 엄마 손과 새봄이 손을 잡고 조금 내려가서 코를 잡고 흥 해요. — `ocean-p10.png`

이 그림에서 읽는 글: 결이는 엄마 손과 새봄이 손을 잡았어요. / 조금 내려가고, 흥!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p09.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 결이 가운데

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Under water, the three descend in a row holding hands — Gyeol in the middle; he pinches his nose through his mask's nose pocket and blows gently, a few steps down a sandy reef slope.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 조금 더 내려가 다시 흥 하자, 결이의 귀가 하나도 안 아파요. — `ocean-p10b.png`

이 그림에서 읽는 글: 또 조금 내려가고, 흥! / 어? 이제 귀가 안 아파요!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p10.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명 · 안도하는 눈

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": A little deeper along the reef: Gyeol pinches his nose again, and his eyes open wide with surprised relief — his ears don't hurt; Mom and Saebom watch him, still holding his hands.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 해낸 결이가 눈을 반짝이며 자랑스러워해요. — `ocean-p10c.png`

이 그림에서 읽는 글: '내가 해냈어!'  
첨부: `ch-o-gyeol.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p10.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 결 1명 · 자랑스러운 눈

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Close-up: Gyeol's eyes shine with pride behind his mask; he gives a big scuba OK sign with one hand, bubbles bursting upward like celebration.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 11쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 까꿍! 말미잘 속에서 흰동가리가 쏙 나왔어요. | Peekaboo! A clownfish came out. |
| 2 | a | 깜짝 놀란 결이는 커다란 바위 뒤로 숨었어요. | Gyeol hid behind a big rock. |
| 3 | b | 어? 바위가 움직여요! | Oh! The rock is moving! |
| 4 | b | 바위에 눈도 있어요. 깜빡깜빡! | The rock has eyes. Blink, blink! |
| 5 | c | 바위가 아니라 바다거북이에요! | It is not a rock. It is a sea turtle! |

#### 말미잘 속에서 흰동가리가 까꿍 하고 나오고 결이가 깜짝 놀라요. — `ocean-p11.png`

이 그림에서 읽는 글: 까꿍! 말미잘 속에서 흰동가리가 쏙 나왔어요. / 깜짝 놀란 결이는 커다란 바위 뒤로 숨었어요.  
첨부: `ch-o-gyeol.png`, `ch-o-clown.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p10.png(앞 쪽 · 이어지게)`  
[확인] 흰동가리 1마리 · 결 1명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[ANIMAL] a clownfish (Amphiprion ocellaris): bright orange with three white bands edged in thin black lines, rounded fins with black edges.
[SCENE] Picture book "Hello, Ocean!": A clownfish pops out of a wavy magnificent sea anemone right in front of Gyeol's mask; Gyeol jerks back in surprise.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 결이가 커다란 바위 뒤에 숨었는데, 바위가 움직이기 시작해요. — `ocean-p11b.png`

이 그림에서 읽는 글: 어? 바위가 움직여요! / 바위에 눈도 있어요. 깜빡깜빡!  
첨부: `ch-o-gyeol.png`, `ch-o-turtle.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p11.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 바위처럼 보이는 거북 등딱지

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[ANIMAL] a large, calm green sea turtle (Chelonia mydas): a domed brown-olive shell with a natural tile pattern and a little green algae, scaly flippers, kind dark eyes.
[SCENE] Picture book "Hello, Ocean!": Gyeol hides behind what looks like a big mossy rock; the 'rock' (really the algae-covered shell of a sea turtle) starts to lift and move.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 바위가 아니라 커다란 바다거북이 눈을 깜빡이며 결이를 봐요. — `ocean-p11c.png`

이 그림에서 읽는 글: 바위가 아니라 바다거북이에요!  
첨부: `ch-o-gyeol.png`, `ch-o-turtle.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p11.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 바다거북 1마리 · 결 1명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[ANIMAL] a large, calm green sea turtle (Chelonia mydas): a domed brown-olive shell with a natural tile pattern and a little green algae, scaly flippers, kind dark eyes.
[SCENE] Picture book "Hello, Ocean!": The sea turtle turns its head and blinks its kind eye right at Gyeol, face to face; Gyeol's eyes are wide with wonder.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 12쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 엄마가 분홍 산호를 가리켰어요. | Mom pointed to the pink coral. |
| 2 | a | '여기 누가 숨어 있게?' | Who is hiding here? |
| 3 | b | 결이도 새봄이도 고개를 갸웃갸웃. | The twins looked and looked. |
| 4 | b | 앗, 찾았다! 손가락보다 작은 분홍 해마예요! | There! A pink seahorse! |
| 5 | c | 숨바꼭질 대장이에요. | It was smaller than a finger. It was good at hide-and-seek! |

#### 엄마가 분홍 산호를 가리키며 누가 숨어 있는지 물어요. — `ocean-p12.png`

이 그림에서 읽는 글: 엄마가 분홍 산호를 가리켰어요. / '여기 누가 숨어 있게?'  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p11.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Mom points at a big pink gorgonian sea fan with a playful look; Gyeol and Saebom hover close, curious.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 쌍둥이가 고개를 갸웃거리며 찾다가 분홍 해마를 발견해요. — `ocean-p12b.png`

이 그림에서 읽는 글: 결이도 새봄이도 고개를 갸웃갸웃. / 앗, 찾았다! 손가락보다 작은 분홍 해마예요!  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-seahorse.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p12.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명 · 작은 해마

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a pygmy seahorse (Hippocampus bargibanti), only 2 cm long: pink body covered in round pink-red bumps that match its pink sea fan, tiny snout, curled tail.
[SCENE] Picture book "Hello, Ocean!": Gyeol and Saebom bring their masks close to the pink sea fan, tilting their heads, searching; Saebom's eyes suddenly widen — she has found a tiny pink seahorse hiding among the pink bumps.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 손가락보다 작은 분홍 해마가 산호에 꼭 숨어 있어요. — `ocean-p12c.png`

이 그림에서 읽는 글: 숨바꼭질 대장이에요.  
첨부: `ch-o-saebom.png`, `ch-o-seahorse.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p12.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 해마 1마리, 손가락보다 작음 · 만지지 않음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a pygmy seahorse (Hippocampus bargibanti), only 2 cm long: pink body covered in round pink-red bumps that match its pink sea fan, tiny snout, curled tail.
[SCENE] Picture book "Hello, Ocean!": Extreme macro close-up: a tiny pink pygmy seahorse clings to the pink sea fan, perfectly camouflaged; Saebom's fingertip hovers nearby for size (not touching) — the seahorse is smaller than her finger.
[CHECK] Exactly 1 person (Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 13쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 작은 복어가 헤엄쳐 왔어요. | A little pufferfish came by. |
| 2 | a | 새봄이와 눈이 딱! 복어가 깜짝 놀랐어요. | It saw Saebom. Oh! It was surprised! |
| 3 | b | 뿌우욱! 복어가 공처럼 빵빵해졌어요. | Puff! It got big and round like a ball. |
| 4 | b | 결이는 새봄이를 보고, 복어를 보았어요. | Gyeol looked at Saebom. He looked at the fish. |
| 5 | c | '흥! 할 때 새봄이 얼굴이랑 똑같아!' | They have the same funny face! |

#### 작은 복어가 새봄이의 물안경 앞으로 헤엄쳐 와 눈이 딱 마주쳐요. — `ocean-p13.png`

이 그림에서 읽는 글: 작은 복어가 헤엄쳐 왔어요. / 새봄이와 눈이 딱! 복어가 깜짝 놀랐어요.  
첨부: `ch-o-saebom.png`, `ch-o-puffer.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p12.png(앞 쪽 · 이어지게)`  
[확인] 복어 1마리

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a small white-spotted pufferfish (Arothron hispidus): grey-brown with tiny white spots, big round eyes, small beak-like mouth.
[SCENE] Picture book "Hello, Ocean!": A small white-spotted pufferfish swims right up to Saebom's mask; they look eye to eye, both surprised.
[CHECK] Exactly 1 person (Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 깜짝 놀란 복어가 공처럼 빵빵하게 부풀었어요. — `ocean-p13b.png`

이 그림에서 읽는 글: 뿌우욱! 복어가 공처럼 빵빵해졌어요. / 결이는 새봄이를 보고, 복어를 보았어요.  
첨부: `ch-o-saebom.png`, `ch-o-puffer.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p13.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 둥글게 부푼 복어

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a small white-spotted pufferfish (Arothron hispidus): grey-brown with tiny white spots, big round eyes, small beak-like mouth.
[SCENE] Picture book "Hello, Ocean!": The pufferfish has puffed up into a big round ball in front of Saebom; she gazes at it with wide eyes.
[CHECK] Exactly 1 person (Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 결이가 빵빵한 복어와 새봄이를 번갈아 보며 웃음을 참아요. — `ocean-p13c.png`

이 그림에서 읽는 글: '흥! 할 때 새봄이 얼굴이랑 똑같아!'  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-puffer.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p13.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a small white-spotted pufferfish (Arothron hispidus): grey-brown with tiny white spots, big round eyes, small beak-like mouth.
[SCENE] Picture book "Hello, Ocean!": Gyeol looks from the round pufferfish to Saebom and back, eyes squeezed with giggles; a small dream-bubble beside him shows Saebom's puffed-cheek face from the boat next to the round pufferfish.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 14쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 바닷속에서 패션쇼가 열렸어요! | It was a fashion show under the sea! |
| 2 | b | 맨 먼저, 꼭꼭 숨어 사는 만다린피시가 나왔어요. | First came a mandarin fish. It is very hard to find. |
| 3 | b | 무지개 옷을 입고 살랑살랑! | It had a rainbow dress. Swish, swish! |
| 4 | c | 다음은 걷는 물고기, 씬벵이예요. 헤엄은 안 치고 지느러미로 걸어요. | Next came a frogfish. It did not swim. It walked! |
| 5 | c | 뒤뚱뒤뚱! 꼭 오리발 신은 결이 같아요. | Wobble, wobble! It walked just like Gyeol! |

#### 바닷속에서 물고기 패션쇼가 열리고 쌍둥이가 구경해요. — `ocean-p14.png`

이 그림에서 읽는 글: 바닷속에서 패션쇼가 열렸어요!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p13.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": An underwater 'fashion show': a sunbeam shines like a spotlight on a 'stage' of coral rubble, lined with colorful corals; reef fish gather like an audience, and the three divers watch from the side.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 무지개 옷을 입은 만다린피시가 살랑살랑 뽐내요. — `ocean-p14b.png`

이 그림에서 읽는 글: 맨 먼저, 꼭꼭 숨어 사는 만다린피시가 나왔어요. / 무지개 옷을 입고 살랑살랑!  
첨부: `ch-o-mandarin.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p14.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 만다린피시 1마리

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[ANIMAL] a mandarinfish (Synchiropus splendidus): swirling electric-blue and orange-green psychedelic pattern, big dorsal fin, small and shy.
[SCENE] Picture book "Hello, Ocean!": Close-up: a mandarinfish shows off on the coral stage, its rainbow pattern glowing, fins spread wide, swishing gracefully.
[CHECK] Exactly 0 people — no people. No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 지느러미로 뒤뚱뒤뚱 걷는 씬벵이 뒤에서 결이도 오리발로 뒤뚱거려요. — `ocean-p14c.png`

이 그림에서 읽는 글: 다음은 걷는 물고기, 씬벵이예요. 헤엄은 안 치고 지느러미로 걸어요. / 뒤뚱뒤뚱! 꼭 오리발 신은 결이 같아요.  
첨부: `ch-o-gyeol.png`, `ch-o-frogfish.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p14.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 씬벵이 1마리

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[ANIMAL] a painted frogfish (Antennarius pictus): round lumpy body, yellow-orange with dark spots, hand-like pectoral fins it uses to walk.
[SCENE] Picture book "Hello, Ocean!": A painted frogfish walks across the sand on its hand-like fins; right behind it Gyeol, in his fins, copies its wobbly walk, kicking clumsily — funny and cute.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 15쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 모래 위에 작은 조개껍데기가 있어요. | There was a little shell on the sand. |
| 2 | a | 달싹달싹! 뚜껑이 열렸어요. | Click, clack! The shell opened. |
| 3 | b | 까만 눈 두 개가 쏙! | Two black eyes looked out. |
| 4 | b | 손톱만큼 작은 아기 문어예요! | It was a tiny, tiny octopus! |
| 5 | c | 아기 문어가 작은 다리를 흔들었어요. '안녕!' | It was as small as a fingernail. It waved. Hello! |

#### 모래 위 작은 조개껍데기가 달싹달싹 열려요. — `ocean-p15.png`

이 그림에서 읽는 글: 모래 위에 작은 조개껍데기가 있어요. / 달싹달싹! 뚜껑이 열렸어요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p14.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 조개 1개

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Mom and the twins hover over white sand, peering at one small shell that is just starting to open.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 조개 안에서 까만 눈 두 개가 쏙 나와요. 아기 문어예요! — `ocean-p15b.png`

이 그림에서 읽는 글: 까만 눈 두 개가 쏙! / 손톱만큼 작은 아기 문어예요!  
첨부: `ch-o-babyocto.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p15.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아기 문어 1마리 · 까만 눈 2개

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[ANIMAL] a tiny baby octopus, the size of a fingernail: soft translucent brown-pink skin, two shiny black eyes, eight little arms.
[SCENE] Picture book "Hello, Ocean!": Extreme macro close-up: inside the half-open shell, two shiny black eyes peek out — a tiny baby octopus.
[CHECK] Exactly 0 people — no people. No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 손톱만 한 아기 문어가 작은 다리를 흔들며 인사해요. — `ocean-p15c.png`

이 그림에서 읽는 글: 아기 문어가 작은 다리를 흔들었어요. '안녕!'  
첨부: `ch-o-saebom.png`, `ch-o-babyocto.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p15.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손톱만 한 크기 · 만지지 않음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a tiny baby octopus, the size of a fingernail: soft translucent brown-pink skin, two shiny black eyes, eight little arms.
[SCENE] Picture book "Hello, Ocean!": Macro: the fingernail-sized baby octopus waves one little arm hello; Saebom's fingertip is nearby for size (not touching) — the octopus is as small as her fingernail.
[CHECK] Exactly 1 person (Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 16쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 이번에는 빨간 문어가 나타났어요! | Then a red octopus came by! |
| 2 | b | 스르륵, 철퍼덕! 엄마 머리 위에 앉았어요. | Plop! It sat on Mom's head. |
| 3 | b | 꼭 우스꽝스러운 빨간 모자를 쓴 것 같아요! | It looked like a funny red hat! |
| 4 | c | 엄마는 아무것도 몰라요. | Mom did not know. |
| 5 | c | 쌍둥이는 배를 잡고 웃었어요. 뽀글뽀글뽀글! | The twins laughed and laughed. Bubble, bubble, bubble! |

#### 작은 빨간 문어가 스르륵 엄마 쪽으로 다가오고, 쌍둥이가 손가락으로 가리켜요. — `ocean-p16.png`

이 그림에서 읽는 글: 이번에는 빨간 문어가 나타났어요!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-redocto.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p15.png(앞 쪽 · 이어지게)`  
[확인] 빨간 문어 1마리 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a big friendly day octopus (Octopus cyanea) colored deep red: soft bumpy skin, golden eyes, long curling arms with suckers.
[SCENE] Picture book "Hello, Ocean!": A small, cute red octopus (about the size of a child's head) floats gently toward Mom, arms flowing; Mom is looking at the reef and does not see it; the twins notice it.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 작은 빨간 문어가 엄마 머리 위에 철퍼덕 앉아 우스꽝스러운 모자 같아요. — `ocean-p16b.png`

이 그림에서 읽는 글: 스르륵, 철퍼덕! 엄마 머리 위에 앉았어요. / 꼭 우스꽝스러운 빨간 모자를 쓴 것 같아요!  
첨부: `ch-o-mom.png`, `ch-o-redocto.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p16.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 문어가 엄마 머리 위

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[ANIMAL] a big friendly day octopus (Octopus cyanea) colored deep red: soft bumpy skin, golden eyes, long curling arms with suckers.
[SCENE] Picture book "Hello, Ocean!": Close-up: the small, cute red octopus has plopped onto Mom's head and sits there like a funny floppy red hat, arms dangling around her mask.
[CHECK] Exactly 1 person (Mom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 아무것도 모르는 엄마 옆에서 쌍둥이가 배를 잡고 웃어요. — `ocean-p16c.png`

이 그림에서 읽는 글: 엄마는 아무것도 몰라요. / 쌍둥이는 배를 잡고 웃었어요. 뽀글뽀글뽀글!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p16.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명 · 아이들 웃는 눈

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Mom, with the octopus still on her head, has no idea and gives a calm OK sign; Gyeol and Saebom hold their bellies laughing, huge bursts of bubbles rising.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 17쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 그때, 누가 불을 끈 것처럼 바다가 어두워졌어요. | Suddenly, the sea got dark, like night. |
| 2 | a | 문어가 휙! 물고기들도 휙! 모두 숨었어요. | The octopus hid. The fish hid, too. |
| 3 | b | 커다란 그림자가 점점 다가왔어요. | A big shadow came closer and closer. |
| 4 | b | 용감한 새봄이도 덜덜 떨었어요. | Now Saebom was scared, too. |
| 5 | c | 결이가 새봄이의 손을 꼭 잡았어요. | Gyeol held her hand. |
| 6 | c | '걱정 마. 이번엔 나만 믿어!' | Don't worry. I am with you! |

#### 갑자기 바다가 어두워지고 문어와 물고기들이 휙 숨어요. — `ocean-p17.png`

이 그림에서 읽는 글: 그때, 누가 불을 끈 것처럼 바다가 어두워졌어요. / 문어가 휙! 물고기들도 휙! 모두 숨었어요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p16.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 무섭지 않게

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Suddenly the water dims as if a cloud covered the sun; the octopus and the reef fish dart into holes and corals to hide. The three divers look up.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 커다란 그림자가 다가오고 새봄이가 덜덜 떨어요. — `ocean-p17b.png`

이 그림에서 읽는 글: 커다란 그림자가 점점 다가왔어요. / 용감한 새봄이도 덜덜 떨었어요.  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p17.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 큰 그림자 · 무섭지 않게

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": A huge soft shadow slowly glides over them from above, blocking the sunbeams; Saebom trembles, her eyes scared; Gyeol beside her.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 결이가 새봄이의 손을 꼭 잡고 용감한 눈빛을 보내요. — `ocean-p17c.png`

이 그림에서 읽는 글: 결이가 새봄이의 손을 꼭 잡았어요. / '걱정 마. 이번엔 나만 믿어!'  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p17.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손잡은 모습 · 결의 용감한 눈

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Close-up: Gyeol firmly holds Saebom's hand and looks at her with brave, reassuring eyes; she squeezes back.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 18쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 그림자는 엄마 만타가오리였어요! | It was a mother manta ray! |
| 2 | a | 그런데 자꾸 같은 곳만 빙글빙글 돌아요. 어쩐지 슬퍼 보여요. | But she swam around and around. She looked so sad. |
| 3 | b | '왜 안 가지?' 결이가 바위 아래를 보았어요. | Why? Gyeol looked under the rocks. |
| 4 | b | 앗! 아기 만타가 낡은 그물에 걸렸어요! | Oh, no! Her baby was in an old net! |

#### 그림자는 엄마 만타가오리였어요. 같은 곳을 빙글빙글 돌아요. — `ocean-p18.png`

이 그림에서 읽는 글: 그림자는 엄마 만타가오리였어요! / 그런데 자꾸 같은 곳만 빙글빙글 돌아요. 어쩐지 슬퍼 보여요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-manta.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p17.png(앞 쪽 · 이어지게)`  
[확인] 만타 1마리

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a mother reef manta ray (Mobula alfredi): huge diamond-shaped wings, black back with white shoulder patches, white belly, two cephalic fins at the front, a gentle eye.
[SCENE] Picture book "Hello, Ocean!": The shadow is a huge mother reef manta ray, gliding in a slow circle above the reef, looking sad; the divers watch in awe from below.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 바위 아래에서 낡은 그물에 걸린 아기 만타를 결이가 발견해요. — `ocean-p18b.png`

이 그림에서 읽는 글: '왜 안 가지?' 결이가 바위 아래를 보았어요. / 앗! 아기 만타가 낡은 그물에 걸렸어요!  
첨부: `ch-o-gyeol.png`, `ch-o-babymanta.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p18.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아기 만타 1마리 · 그물

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[ANIMAL] a baby reef manta ray (Mobula alfredi), about one meter wide: same colors as its mother, black back, white shoulder patches.
[SCENE] Picture book "Hello, Ocean!": Under a rocky overhang, Gyeol discovers a baby manta ray tangled in an old green fishing net with frayed ropes; the baby looks frightened.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 19쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 바위 아래는 더 깊고 캄캄했어요. | It was deep and dark under the rocks. |
| 2 | a | 쿵쿵쿵! 결이의 가슴이 뛰었어요. | Boom, boom, boom! went Gyeol's heart. |
| 3 | b | '무서워. 하지만 아기 만타는 더 무서울 거야.' | I am scared. But the baby is scared, too. |
| 4 | b | 결이는 코를 잡고 흥! 손전등을 딸깍! | He held his nose and blew. He turned on his light. Click! |
| 5 | c | 그리고 엄마와 새봄이의 손을 잡고 내려갔어요. | He went down with Mom and Saebom. |

#### 캄캄한 바위 아래에서 결이의 가슴이 쿵쿵 뛰어요. — `ocean-p19.png`

이 그림에서 읽는 글: 바위 아래는 더 깊고 캄캄했어요. / 쿵쿵쿵! 결이의 가슴이 뛰었어요.  
첨부: `ch-o-gyeol.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p18.png(앞 쪽 · 이어지게)`  
[확인] 결 1명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": At the edge of a dark crevice under the rocks, Gyeol places a hand on his chest, his eyes nervous; darkness below.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 무섭지만 아기 만타를 생각하며 결이가 코를 잡고 손전등을 딸깍 켜요. — `ocean-p19b.png`

이 그림에서 읽는 글: '무서워. 하지만 아기 만타는 더 무서울 거야.' / 결이는 코를 잡고 흥! 손전등을 딸깍!  
첨부: `ch-o-gyeol.png`, `ch-o-babymanta.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p19.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손전등 빛 · 결 1명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[ANIMAL] a baby reef manta ray (Mobula alfredi), about one meter wide: same colors as its mother, black back, white shoulder patches.
[SCENE] Picture book "Hello, Ocean!": Gyeol looks toward the trapped baby manta, his eyes turning determined; he pinches his nose through his mask and switches on his small dive torch — click — a bright beam cuts the dark.
[CHECK] Exactly 1 person (Gyeol). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 결이가 엄마와 새봄이와 함께 아래로 내려가요. — `ocean-p19c.png`

이 그림에서 읽는 글: 그리고 엄마와 새봄이의 손을 잡고 내려갔어요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p19.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Gyeol leads the way down with his torch beam, Mom and Saebom right beside him, into the dark space under the rocks.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 20쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 결이가 불을 비췄어요. | Gyeol held the light. |
| 2 | a | 새봄이가 엉킨 줄을 찾아 가리켰어요. | Saebom pointed to the ropes. |
| 3 | b | 엄마가 가위로 싹둑! 또 싹둑! | Mom cut one rope. Snip! She cut one more. Snip! |
| 4 | b | 그런데 마지막 줄이 안 잘려요! | But the last rope was too strong! |
| 5 | c | 아기 만타가 파르르 떨었어요. | The baby was shaking. |
| 6 | c | '힘내! 하나, 둘, 셋!' 싹둑! | You can do it! One, two, three! SNIP! |

#### 결이가 불을 비추고 새봄이가 엉킨 줄을 가리켜요. — `ocean-p20.png`

이 그림에서 읽는 글: 결이가 불을 비췄어요. / 새봄이가 엉킨 줄을 찾아 가리켰어요.  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-babymanta.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p19.png(앞 쪽 · 이어지게)`  
[확인] 아기 만타 · 손전등

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a baby reef manta ray (Mobula alfredi), about one meter wide: same colors as its mother, black back, white shoulder patches.
[SCENE] Picture book "Hello, Ocean!": Gyeol shines his torch on the tangled net; Saebom points to where the ropes are knotted around the baby manta's wing.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 엄마가 잠수 가위로 그물 줄을 싹둑싹둑 잘라요. — `ocean-p20b.png`

이 그림에서 읽는 글: 엄마가 가위로 싹둑! 또 싹둑! / 그런데 마지막 줄이 안 잘려요!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p20.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 가위 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[SCENE] Picture book "Hello, Ocean!": Mom carefully cuts the net ropes with small stainless dive shears, one rope at a time; the twins hold the torch and watch.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 셋이 힘을 모아 마지막 줄을 싹둑 자르는 순간이에요. — `ocean-p20c.png`

이 그림에서 읽는 글: 아기 만타가 파르르 떨었어요. / '힘내! 하나, 둘, 셋!' 싹둑!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-babymanta.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p20.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 마지막 줄이 끊어짐 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a baby reef manta ray (Mobula alfredi), about one meter wide: same colors as its mother, black back, white shoulder patches.
[SCENE] Picture book "Hello, Ocean!": The last thick rope: Mom cuts while Gyeol holds the light and Saebom holds the net steady — SNIP — the rope falls apart; the baby manta begins to slip free.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 21쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 펄럭! 아기 만타가 빠져나왔어요! | Flap! The baby was free! |
| 2 | a | 엄마 만타가 아기를 날개로 감싸 주었어요. | The mother hugged her baby with her big wings. |
| 3 | b | 그러자 만타들이 한 마리, 두 마리, 어느새 열 마리나 왔어요! | Then more mantas came. One, two, three... ten! |
| 4 | b | 만타들은 세 사람의 머리 위에서 빙글빙글 춤을 추었어요. | They danced over Mom and the twins. |
| 5 | c | 꼭 바닷속 하늘을 나는 커다란 새들 같았어요. | They looked like big birds in the sea! |
| 6 | c | 숨었던 바다 친구들도 모두 구경하러 나왔어요! | All their sea friends came out to see! |

#### 빠져나온 아기 만타를 엄마 만타가 날개로 감싸 안아요. — `ocean-p21.png`

이 그림에서 읽는 글: 펄럭! 아기 만타가 빠져나왔어요! / 엄마 만타가 아기를 날개로 감싸 주었어요.  
첨부: `ch-o-babymanta.png`, `ch-o-manta.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p20.png(앞 쪽 · 이어지게)`  
[확인] 만타 2마리(엄마·아기)

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[ANIMAL] a baby reef manta ray (Mobula alfredi), about one meter wide: same colors as its mother, black back, white shoulder patches.
[ANIMAL] a mother reef manta ray (Mobula alfredi): huge diamond-shaped wings, black back with white shoulder patches, white belly, two cephalic fins at the front, a gentle eye.
[SCENE] Picture book "Hello, Ocean!": The baby manta glides free; the mother manta wraps her great wings around her baby in a hug, sunbeams around them.
[CHECK] Exactly 0 people — no people. No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 열 마리 만타가 셋의 머리 위에서 빙글빙글 춤을 춰요. — `ocean-p21b.png`

이 그림에서 읽는 글: 그러자 만타들이 한 마리, 두 마리, 어느새 열 마리나 왔어요! / 만타들은 세 사람의 머리 위에서 빙글빙글 춤을 추었어요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-manta.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p21.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 만타 정확히 10마리 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a mother reef manta ray (Mobula alfredi): huge diamond-shaped wings, black back with white shoulder patches, white belly, two cephalic fins at the front, a gentle eye.
[SCENE] Picture book "Hello, Ocean!": Ten reef manta rays dance in a slow spiral above the three divers like giant birds flying through the underwater sky, sunbeams streaming between them.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 숨어 있던 바다 친구들이 모두 나와 구경해요. — `ocean-p21c.png`

이 그림에서 읽는 글: 꼭 바닷속 하늘을 나는 커다란 새들 같았어요. / 숨었던 바다 친구들도 모두 구경하러 나왔어요!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-turtle.png`, `ch-o-clown.png`, `ch-o-puffer.png`, `ch-o-redocto.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p21.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 거북·흰동가리·복어·문어

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a large, calm green sea turtle (Chelonia mydas): a domed brown-olive shell with a natural tile pattern and a little green algae, scaly flippers, kind dark eyes.
[ANIMAL] a clownfish (Amphiprion ocellaris): bright orange with three white bands edged in thin black lines, rounded fins with black edges.
[ANIMAL] a small white-spotted pufferfish (Arothron hispidus): grey-brown with tiny white spots, big round eyes, small beak-like mouth.
[ANIMAL] a big friendly day octopus (Octopus cyanea) colored deep red: soft bumpy skin, golden eyes, long curling arms with suckers.
[SCENE] Picture book "Hello, Ocean!": All the sea friends come out to watch: the sea turtle, the clownfish, the pufferfish, the red octopus and a school of tiny fish gather around the three divers.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 22쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 푸하! 셋은 배로 돌아왔어요. | They came back to the boat. |
| 2 | a | "결이야, 무서웠는데 어떻게 해냈어?" | "Gyeol, you were scared. How did you do it?" asked Mom. |
| 3 | b | "엄마랑 새봄이가 손을 꼭 잡아 줬잖아. 함께라서 용기가 났어!" | "You and Saebom held my hand. We were together!" |
| 4 | b | 새봄이가 씩 웃었어요. | Saebom smiled. |
| 5 | c | "나도 네가 손을 잡아 줘서 힘이 났어!" | "You held my hand. You helped me, too!" |

#### 셋이 배로 돌아오고, 엄마가 결이에게 어떻게 해냈는지 물어요. — `ocean-p22.png`

이 그림에서 읽는 글: 푸하! 셋은 배로 돌아왔어요. / "결이야, 무서웠는데 어떻게 해냈어?"  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p21.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 물 밖

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": On the wooden dive boat, the three have just climbed aboard, masks pushed up, faces wet and happy; Mom kneels in front of Gyeol and asks him with a proud smile.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 결이가 함께라서 용기가 났다고 말하고, 새봄이가 씩 웃어요. — `ocean-p22b.png`

이 그림에서 읽는 글: "엄마랑 새봄이가 손을 꼭 잡아 줬잖아. 함께라서 용기가 났어!" / 새봄이가 씩 웃었어요.  
첨부: `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p22.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": Gyeol, wrapped in a towel, talks happily, holding up his hand that was held; Saebom grins at him beside him.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 쌍둥이가 손을 꼭 잡고 웃고, 엄마가 둘을 꼭 안아요. — `ocean-p22c.png`

이 그림에서 읽는 글: "나도 네가 손을 잡아 줘서 힘이 났어!"  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p22.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 손잡은 쌍둥이 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[SCENE] Picture book "Hello, Ocean!": On the deck in golden afternoon light, Gyeol and Saebom sit holding hands and smiling at each other; Mom hugs them both from behind.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 23쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 그때, 저 멀리서 푸슈우! 물이 솟았어요. | Then, whoosh! Water shot up from the sea. |
| 2 | a | 까맣고 하얀 커다란 등이 보여요! | They saw something big, black and white. |
| 3 | b | "범고래다!" | "It's an orca!" |
| 4 | b | 범고래가 하늘 높이 펄쩍! 철썩! | The orca jumped up high. SPLASH! |
| 5 | c | 셋은 물벼락을 맞고 깔깔 웃었어요. | They all got wet and laughed. |
| 6 | c | "엄마, 진짜 버스만큼 커!" | "Mom, it really is as big as a bus!" |

#### 멀리서 물이 푸슈우 솟고, 까맣고 하얀 범고래 등이 보여요. — `ocean-p23.png`

이 그림에서 읽는 글: 그때, 저 멀리서 푸슈우! 물이 솟았어요. / 까맣고 하얀 커다란 등이 보여요!  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-orca.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p22.png(앞 쪽 · 이어지게)`  
[확인] 사람 3명 · 범고래 등

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[ANIMAL] a wild orca (killer whale): glossy black back, crisp white eye patch, white belly and chin, grey saddle patch behind the tall dorsal fin, accurate proportions.
[SCENE] Picture book "Hello, Ocean!": Seen from INSIDE the boat, slightly behind the three: Mom, Gyeol and Saebom stand on the wooden deck with both feet on the deck, INSIDE the boat, holding the metal railing in front of them — the railing is between them and the sea; nobody leans over it, sits on it or is outside the boat. All three face the RIGHT side of the picture and look at the same spot. Far away on the RIGHT-middle of the sea (below the top-right corner) a tall spout of water shoots up and a glossy black-and-white orca back with a tall dorsal fin rises from the sea. Gyeol stretches his RIGHT arm straight out toward the orca, his index finger pointing exactly at it (his arm, finger and the orca are on one straight line); Mom and Saebom follow his finger with their eyes. Masks are pushed up on their foreheads, no regulators in their mouths.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 범고래가 하늘 높이 펄쩍 뛰어올라요. — `ocean-p23b.png`

이 그림에서 읽는 글: "범고래다!" / 범고래가 하늘 높이 펄쩍! 철썩!  
첨부: `ch-o-orca.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p23.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 범고래 1마리 · 배와 거리가 있음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[ANIMAL] a wild orca (killer whale): glossy black back, crisp white eye patch, white belly and chin, grey saddle patch behind the tall dorsal fin, accurate proportions.
[SCENE] Picture book "Hello, Ocean!": A magnificent orca breaches high into the air at a safe distance from the boat, water streaming off its body, sunlight sparkling on the spray.
[CHECK] Exactly 0 people — no people. No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 물벼락을 맞은 셋이 흠뻑 젖어 깔깔 웃어요. — `ocean-p23c.png`

이 그림에서 읽는 글: 셋은 물벼락을 맞고 깔깔 웃었어요. / "엄마, 진짜 버스만큼 커!"  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-orca.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p23.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 사람 3명 · 흠뻑 젖음

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: her black wetsuit with teal-blue side panels (scuba gear exactly as the scene says).
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: his navy-blue wetsuit with turquoise panels (scuba gear exactly as the scene says).
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: her coral-pink wetsuit with white panels (scuba gear exactly as the scene says).
[ANIMAL] a wild orca (killer whale): glossy black back, crisp white eye patch, white belly and chin, grey saddle patch behind the tall dorsal fin, accurate proportions.
[SCENE] Picture book "Hello, Ocean!": The three on deck are drenched by a big shower of spray and laugh out loud, water dripping from their hair; the orca's tail in the distance.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

### 24쪽

| 줄 | 그림 | 한글 | English |
|---|---|---|---|
| 1 | a | 집에 돌아온 밤이에요. | They were home again. It was night. |
| 2 | a | 결이가 이불을 번쩍 들었어요. 이제 숨지 않아요! | Gyeol picked up his blanket. But he did not hide! |
| 3 | b | "펄럭펄럭! 나는 만타다!" | "Flap, flap! I am a manta ray!" |
| 4 | b | "푸슈우! 나는 범고래다!" 새봄이도 외쳤어요. | "Whoosh! I am an orca!" said Saebom. |
| 5 | c | 엄마가 빨간 모자를 머리에 척 올렸어요. | Mom put a red hat on her head. |
| 6 | c | "그럼 엄마는 문어다!" | "Then I am the octopus!" |
| 7 | d | 그날 밤, 셋은 꿈속에서 다시 바다로 풍덩 뛰어들었어요. | That night, they jumped into the sea again in their dreams. Splash! |

#### 밤이 되어 집에 돌아오고, 결이가 이불을 번쩍 들어 올려요. — `ocean-p24.png`

이 그림에서 읽는 글: 집에 돌아온 밤이에요. / 결이가 이불을 번쩍 들었어요. 이제 숨지 않아요!  
첨부: `ref-o-mom.png`, `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p23.png(앞 쪽 · 이어지게)`  
[확인] 잠옷 · 사람 3명

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a soft grey lounge set.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: light-blue pajamas with small whales.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: pink pajamas with small stars.
[SCENE] Picture book "Hello, Ocean!": Night at home, the twins' bedroom with a starry night-light. Gyeol, in pajamas, lifts his blanket high over his head with both arms — no longer hiding.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### ⭐ 이불을 날개처럼 펄럭이는 결이와 범고래 흉내를 내는 새봄이가 신나게 놀아요. — `ocean-p24b.png`

이 그림에서 읽는 글: "펄럭펄럭! 나는 만타다!" / "푸슈우! 나는 범고래다!" 새봄이도 외쳤어요.  
첨부: `ref-o-gyeol.png`, `ref-o-saebom.png`, `ch-o-manta.png`, `ch-o-orca.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p24.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 아이 2명 · 잠옷

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: light-blue pajamas with small whales.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: pink pajamas with small stars.
[ANIMAL] a mother reef manta ray (Mobula alfredi): huge diamond-shaped wings, black back with white shoulder patches, white belly, two cephalic fins at the front, a gentle eye.
[ANIMAL] a wild orca (killer whale): glossy black back, crisp white eye patch, white belly and chin, grey saddle patch behind the tall dorsal fin, accurate proportions.
[SCENE] Picture book "Hello, Ocean!": Gyeol flaps his blanket like big manta wings; Saebom pretends to be an orca, arms making a big tail splash, both laughing on their beds.
[CHECK] Exactly 2 people (Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 빨간 모자를 머리에 올린 엄마가 문어 흉내를 내요. — `ocean-p24c.png`

이 그림에서 읽는 글: 엄마가 빨간 모자를 머리에 척 올렸어요. / "그럼 엄마는 문어다!"  
첨부: `ref-o-mom.png`, `ref-o-gyeol.png`, `ref-o-saebom.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p24.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 엄마의 빨간 모자

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary with a gentle touch of fairy-tale magic: soft, glowing natural light, rich true-to-life colors and textures. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a soft grey lounge set.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: light-blue pajamas with small whales.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: pink pajamas with small stars.
[SCENE] Picture book "Hello, Ocean!": Mom puts a floppy red knitted hat on her head and wiggles her arms like octopus arms; the twins giggle.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```

#### 셋이 꿈속에서 다시 바다로 풍덩 뛰어들어 만타·범고래와 헤엄쳐요. — `ocean-p24d.png`

이 그림에서 읽는 글: 그날 밤, 셋은 꿈속에서 다시 바다로 풍덩 뛰어들었어요.  
첨부: `ch-o-mom.png`, `ch-o-gyeol.png`, `ch-o-saebom.png`, `ch-o-manta.png`, `ch-o-orca.png`, `ch-o-turtle.png`, `ch-o-redocto.png`, `ocean-p00.png(표지 · 그림체)`, `ocean-p24.png(이 쪽 원래 그림 · 같은 장소)`  
[확인] 꿈처럼 은은한 빛

```text
[STYLE] A breathtaking, hyper-detailed cinematic illustration that looks MORE beautiful than a real photograph — like a frame from a premium nature documentary filmed in Indonesia's Coral Triangle (Raja Ampat), with a gentle touch of fairy-tale magic. Crystal-clear turquoise water, sunbeams (god rays) streaming down from the surface, dancing caustic light patterns on sand and coral, tiny floating particles sparkling like stardust, soft depth haze fading to deep blue. Every sea animal is anatomically accurate and true to its real species (correct body shape, fins, eyes, colors, patterns, skin and scale texture). Corals and sponges are richly detailed and colorful. People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. Safe, joyful and wondrous for 6–7-year-olds: never scary, no blood, no sharp teeth shown. Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on equipment).
[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — open water, surface light, sky or wall — no faces, no animals, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. Main characters are large and clear, whole heads visible, nothing important cut off at the edges.
[SCUBA REALISM — follow exactly] Under water every diver ALWAYS has the regulator mouthpiece in the mouth (never an open smiling mouth, never talking); show feelings with the eyes and eyebrows only. Exhaled bubbles rise from the regulator exhaust beside the cheek, never from the nose or the top of the head. Each mask is ONE tempered-glass lens (or two lenses with a center bridge) plus a soft clear-silicone skirt that covers the nose (the nose sits inside a nose pocket); the mask strap goes around the back of the head. No snorkels in the mouth while diving. Each diver wears exactly ONE tank on the back, held by the BCD tank band; the first stage sits on the tank valve and the hoses run over the right shoulder to the regulator and over the left shoulder to the BCD inflator. Fins are worn on both feet. Hair floats softly. Divers are horizontal and calm, never standing on coral, never touching animals. 
[CHARACTER] Mom: the twins' mother, a Korean ocean explorer in her late 30s, sun-kissed skin, kind confident eyes. Same face and hair as the attached character sheet ch-o-mom. Wearing: a black 3 mm full-length wetsuit with teal-blue side panels; a black jacket-style BCD with a black low-pressure inflator hose on the left shoulder; one silver aluminum tank with a black valve; a black regulator second stage in her mouth; a bright-yellow alternate air source (octopus regulator) clipped at the chest; a small round pressure gauge on a hose at her left hip; a black wrist dive computer on the left wrist; a black frameless mask; long black open-heel fins with spring straps; a black weight belt with small square weights; a small dive light on a wrist lanyard.
[CHARACTER] Gyeol: a 6–7-year-old Korean boy, one of fraternal twins (his face is completely different from Saebom's — they are NOT identical). Same face and hair as the attached character sheet ch-o-gyeol. Wearing: a child-size navy-blue full-length wetsuit with bright turquoise shoulder and chest panels; a small navy child BCD; one short child-size silver tank; a black regulator in his mouth; a child mask with a turquoise frame and clear silicone skirt; turquoise full-foot child fins.
[CHARACTER] Saebom: a 6–7-year-old Korean girl, one of fraternal twins (her face is completely different from Gyeol's — they are NOT identical). Same face and hair as the attached character sheet ch-o-saebom. Wearing: a child-size coral-pink full-length wetsuit with white shoulder and chest panels; a small white child BCD with pink trim; one short child-size silver tank; a black regulator in her mouth; a child mask with a pink frame and clear silicone skirt; coral-pink full-foot child fins.
[ANIMAL] a mother reef manta ray (Mobula alfredi): huge diamond-shaped wings, black back with white shoulder patches, white belly, two cephalic fins at the front, a gentle eye.
[ANIMAL] a wild orca (killer whale): glossy black back, crisp white eye patch, white belly and chin, grey saddle patch behind the tall dorsal fin, accurate proportions.
[ANIMAL] a large, calm green sea turtle (Chelonia mydas): a domed brown-olive shell with a natural tile pattern and a little green algae, scaly flippers, kind dark eyes.
[ANIMAL] a big friendly day octopus (Octopus cyanea) colored deep red: soft bumpy skin, golden eyes, long curling arms with suckers.
[SCENE] Picture book "Hello, Ocean!": A dreamy, glowing night-sea scene: Mom and the twins, in their dive gear, swim again in their dream with the mantas, the orca, the turtle and the red octopus under a starry, moonlit surface.
[CHECK] Exactly 3 people (Mom, Gyeol, Saebom). No extra people or divers. The twins' faces are clearly different. No text anywhere. The top-right corner is natural background.
```
