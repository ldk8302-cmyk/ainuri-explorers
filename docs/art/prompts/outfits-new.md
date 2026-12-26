# 👕 새 모양 옷 20벌 — 캐릭터가 진짜 입은 것처럼

> ✅ **20벌 모두 앱에 넣었어요.** 받은 원본은 `docs/art/outfit-src/`, 넣는 방법은 `scripts/art/outfit_add.py`. 옷을 더 만들 때도 똑같은 방법으로 해요.

> 목표: **캐릭터와 따로 놀지 않고 자연스럽게 입혀지는 옷.** 그래서 옷을 새로 상상해서 그리게 하지 않고, **지금 앱의 캐릭터가 입고 있는 그림을 올리고 "옷만" 갈아입혀요.** 손 · 팔 · 어깨 · 목 자리와 선 굵기 · 살색이 그대로 남아서 얼굴과 신발에 꼭 맞아요.

## 만드는 방법 (한 벌에 그림 2장)

1. **입은 그림**: 옷마다 적힌 **바탕 그림 1장만** 올리고, 회색 상자를 통째로 복사해 붙여 넣어요. → `wr-o_….png`
2. **상점 그림**: 1번에서 나온 그림을 올리고, 맨 아래 **[상점 그림 프롬프트]**를 붙여 넣어요(모든 옷이 같아요). → `it-shop-o_….png`
3. 옷마다 **새 대화**에서 시작해 주세요. 이어서 하면 앞 옷의 색이 섞여요.

| 바탕 그림 | 언제 |
|---|---|
| [`base-short.png`](outfit-base/base-short.png) | 반팔 + 반바지 |
| [`base-long.png`](outfit-base/base-long.png) | 긴팔 + 긴바지(남색 체육복) |
| [`base-skirt.png`](outfit-base/base-skirt.png) | 반팔 원피스 |

## 받은 그림 확인

- [ ] 바탕 그림과 **겹쳐 놓은 듯 같은 자리**예요(손 · 어깨 · 목둘레). 커지거나 옮겨지지 않았어요.
- [ ] 손이 두 개, 손가락이 다섯 개씩이고 옷에 가려지지 않았어요.
- [ ] 머리 · 목 · 다리 · 신발이 없고, 목둘레 안쪽도 초록이에요.
- [ ] 살색이 바탕 그림과 같아요(더 분홍빛이거나 어둡지 않아요).
- [ ] 정사각형이고, 글자 · 로고가 없어요.

**어긋나면 이어서 이렇게 말해요**
- 자리가 옮겨졌을 때: `Keep the new clothes, but put the hands, shoulders and neckline back in exactly the same position and size as in the first picture.`
- 머리나 다리가 생겼을 때: `Remove the head, neck, legs and shoes. Fill those areas with flat #00FF00 green.`
- 옷이 붙인 것처럼 보일 때: `Make the clothes wrap around the arms and shoulders: curved sleeve openings, a thin soft shadow on the skin below each edge, same outline thickness as the first picture.`

## 옷 프롬프트

### 1. 멜빵바지 — `wr-o_over.png` · `it-shop-o_over.png`

- 요약: 크림색 줄무늬 반팔 티 + 청 멜빵 반바지, 노란 단추
- 함께 올릴 그림: [`base-short.png`](outfit-base/base-short.png) (반팔 + 반바지)

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: Soft blue denim dungaree shorts over a cream T-shirt with thin coral stripes. Two denim straps go over the shoulders and fasten on the bib with two round yellow buttons. One small pocket in the middle of the bib. The striped short sleeves and round neckline of the T-shirt stay visible. The shorts end at exactly the same height as in the reference, with two separate leg openings.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with bare forearms showing below short sleeves. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 2. 세일러복 — `wr-o_sailor.png` · `it-shop-o_sailor.png`

- 요약: 하얀 반팔 + 남색 세일러 깃 + 빨간 리본, 남색 반바지
- 함께 올릴 그림: [`base-short.png`](outfit-base/base-short.png) (반팔 + 반바지)

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A white short-sleeved sailor top with a wide navy sailor collar lying flat on the shoulders, two thin white lines along the collar edge, and one small red ribbon bow at the centre of the chest. Navy shorts. The shorts end at exactly the same height as in the reference, with two separate leg openings.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with bare forearms showing below short sleeves. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 3. 물놀이 옷 — `wr-o_swim.png` · `it-shop-o_swim.png`

- 요약: 하늘·노랑 래시가드 + 파도 무늬 반바지
- 함께 올릴 그림: [`base-short.png`](outfit-base/base-short.png) (반팔 + 반바지)

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A smooth, slightly stretchy swim shirt: sky blue body, sunny yellow short sleeves, one small orange starfish on the chest. Turquoise swim shorts with a simple white wave line near the hem. The shorts end at exactly the same height as in the reference, with two separate leg openings.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with bare forearms showing below short sleeves. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 4. 청재킷 — `wr-o_denim.png` · `it-shop-o_denim.png`

- 요약: 하늘색 청재킷 + 하얀 티 + 베이지 긴바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A light blue denim jacket worn open over a plain white T-shirt, with a small turned-down collar, two chest pockets with brass buttons and folded cuffs. Beige cotton trousers. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 5. 노란 비옷 — `wr-o_raincoat.png` · `it-shop-o_raincoat.png`

- 요약: 노란 비옷(모자는 등 뒤로), 둥근 단추 셋, 남색 긴바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A bright yellow raincoat with a soft shine, buttoned at the front with three large round buttons and with two flap pockets. Its hem is at the hips. The hood is DOWN, folded softly behind the neck and only peeking out on both sides of the neckline. Navy trousers. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 6. 포근 패딩 — `wr-o_puffer.png` · `it-shop-o_puffer.png`

- 요약: 하늘색 패딩 + 크림색 털 깃, 회색 긴바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A light, gently padded sky blue winter jacket with four soft horizontal quilted sections, a front zip and a low cream fleece collar. Keep it only slightly puffy, so the shoulders and arms are no wider than in the reference by more than a little. Warm grey trousers. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 7. 달님 잠옷 — `wr-o_pajama.png` · `it-shop-o_pajama.png`

- 요약: 연보라 잠옷, 노란 달·별 무늬, 하얀 깃
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: Matching lavender pyjamas: a button-front top with a small rounded collar with white piping, one chest pocket, and trousers of the same fabric. A sparse, even pattern of small yellow crescent moons and stars. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 8. 눈꽃 스웨터 — `wr-o_knit.png` · `it-shop-o_knit.png`

- 요약: 빨강 니트 + 하얀 눈꽃 띠, 짙은 회색 긴바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A cosy red knitted sweater with a round ribbed neckline, ribbed cuffs and hem, and one white band of simple snowflakes across the chest that continues at the same height on both sleeves. Charcoal trousers. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 9. 요리사 옷 — `wr-o_chef.png` · `it-shop-o_chef.png`

- 요약: 하얀 요리사 윗옷(단추 두 줄) + 빨간 목수건 + 체크 바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A white double-breasted chef jacket with two rows of round buttons and a small red neckerchief tied low at the neckline. A short cream apron around the waist. Trousers in a fine grey-and-white check. No hat. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 10. 의사 가운 — `wr-o_doctor.png` · `it-shop-o_doctor.png`

- 요약: 하얀 가운 + 하늘색 윗옷, 청진기, 하늘색 바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A clean white doctor coat worn open over a light blue V-neck top, with two pockets. The coat hem is just below the hips. A simple grey stethoscope hangs around the collar and lies flat on the chest. Light blue trousers. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 11. 경찰관 옷 — `wr-o_police.png` · `it-shop-o_police.png`

- 요약: 하늘색 셔츠 + 남색 넥타이 + 금빛 별 배지, 남색 바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A friendly, invented police uniform: light blue long-sleeved shirt with a collar, short navy tie, navy shoulder tabs, one plain golden star badge on the chest, navy belt with a simple square buckle. Navy trousers. No real emblem, no weapon, no equipment. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 12. 비행기 조종사 옷 — `wr-o_pilot.png` · `it-shop-o_pilot.png`

- 요약: 남색 재킷 + 금단추 + 금빛 소매 줄, 하얀 셔츠
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: An airline pilot uniform: navy jacket with four gold buttons, white shirt collar and a short black-brown tie, two gold stripes around each cuff, one small plain golden wing pin on the chest. Navy trousers. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 13. 태권도복 — `wr-o_dobok.png` · `it-shop-o_dobok.png`

- 요약: 하얀 도복 + 노란 띠
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A white taekwondo uniform: V-neck jacket with a plain white collar, slightly loose sleeves ending at the wrists, and a yellow belt tied in a neat knot at the centre of the waist with two short ends hanging down. White trousers. Use soft cream-grey shading so the white fabric reads clearly. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 14. 꼬마 기사 옷 — `wr-o_knight.png` · `it-shop-o_knight.png`

- 요약: 은빛 갑옷 소매 + 파란 겉옷(금빛 별), 갈색 허리띠
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A gentle storybook knight costume: soft silver-grey sleeves with rounded shoulder plates, a royal blue sleeveless tunic with one golden star on the chest and gold trim, and a brown belt with a round buckle. Light grey trousers. The bare hands stay fully visible, no gauntlets. No sword, no shield, no helmet. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 15. 꼬마 해적 옷 — `wr-o_pirate.png` · `it-shop-o_pirate.png`

- 요약: 빨강·하양 줄무늬 셔츠 + 남색 조끼 + 노란 허리천
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A playful storybook pirate costume: long-sleeved shirt with red and white stripes, open navy waistcoat with gold buttons, mustard yellow sash tied at the waist, brown trousers. No skull, no weapon, no hat. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 16. 공룡 옷 — `wr-o_dinosuit.png` · `it-shop-o_dinosuit.png`

- 요약: 청록색 공룡 옷(한 벌) + 크림색 배 + 주황 등뿔은 어깨 뒤로 살짝
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A soft fleece one-piece dinosaur costume in deep teal with a large cream oval tummy patch with three curved lines. The hood is DOWN behind the neck, with two small rounded orange spikes peeking out above the shoulders. Wrists and ankles have ribbed cuffs. The bare hands stay fully visible, no claws. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 17. 꼬마 탐정 코트 — `wr-o_trench.png` · `it-shop-o_trench.png`

- 요약: 베이지 트렌치코트 + 허리띠, 갈색 바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A beige trench coat with a turned-down collar, two rows of brown buttons, a belt tied at the waist and two slanted pockets. The coat hem is mid-thigh. Brown trousers show below it. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 18. 도령 한복 — `wr-o_hanboy.png` · `it-shop-o_hanboy.png`

- 요약: 옥색 저고리 + 남색 배자(조끼) + 회보라 바지
- 함께 올릴 그림: [`base-long.png`](outfit-base/base-long.png) (긴팔 + 긴바지(남색 체육복))

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A Korean boy hanbok: pale jade-blue jeogori jacket with a white collar strip crossing at the chest, a navy sleeveless vest over it with small gold embroidery along the edges, a short cloth tie at the chest, and loose grey-lavender baji trousers gathered at the ankles with ribbons. Sleeves are gently curved but end at the wrists. Accurate traditional Korean shape, not Chinese or Japanese. The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with long sleeves ending at the wrists, only the hands showing. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 19. 발레복 — `wr-o_ballet.png` · `it-shop-o_ballet.png`

- 요약: 연분홍 발레 윗옷 + 겹겹이 튤 치마
- 함께 올릴 그림: [`base-skirt.png`](outfit-base/base-skirt.png) (반팔 원피스)

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A pale pink ballet dress: smooth bodice with short puffed sleeves of sheer tulle, one small satin bow at the centre of the waist, and a soft knee-length skirt of three layered tulle tiers. The skirt keeps the same width and ends at exactly the same height as in the reference.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with bare arms showing below short sleeves, hands resting in front of the skirt sides. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

### 20. 체크 교복 원피스 — `wr-o_school.png` · `it-shop-o_school.png`

- 요약: 하얀 반팔 블라우스 + 남색 체크 점퍼스커트 + 빨간 리본
- 함께 올릴 그림: [`base-skirt.png`](outfit-base/base-skirt.png) (반팔 원피스)

```text
Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: A navy-and-burgundy checked pinafore dress over a white blouse with short puffed sleeves and a rounded collar. One small red ribbon bow under the collar, two gold buttons on the bodice, and wide soft pleats in the skirt. The skirt keeps the same width and ends at exactly the same height as in the reference.

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with bare arms showing below short sleeves, hands resting in front of the skirt sides. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green.
```

## [상점 그림 프롬프트] — 모든 옷에 똑같이

- 함께 올릴 그림: 방금 만든 `wr-o_….png`

```text
Use the attached picture only as the design reference. Draw the SAME outfit by itself, as a neat shop picture: laid flat and seen from the front, top and bottoms arranged one above the other if there are two pieces, sleeves slightly spread to the sides. Keep every colour, pattern, button, pocket and trim exactly the same.
No arms, no hands, no body, no mannequin, no hanger, no letters or numbers.
Style: clean, warm children's picture-book illustration, soft shading with a very fine coloured-pencil grain, even dark brown outline, never pure black.
Square 1:1, 1024x1024. The whole outfit is centred with about 8% empty space on every side. Background is one completely flat chroma green (#00FF00), no shadow, no glow. Do not use this bright green in the clothes.
```
