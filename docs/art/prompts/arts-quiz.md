# 🎨 예체능 퀴즈 그림 — 뮤즈용 프롬프트

> 모두 **45장**이에요. 지금은 코드로 그린 그림이 들어가 있어서 문제는 이미 풀 수 있어요. 그림이 오면 온 것부터 바꿔 넣어요.

## 만드는 차례

| 차례 | 무엇 | 장수 | 왜 필요한가요? |
|---|---|---|---|
| ⭐ 1 | 악기 | 16 | 가장 급해요. 실로폰·트라이앵글·장구처럼 이모지에 없는 악기가 많고, 악기 이름을 배우는 문제에 계속 나와요. |
| ⭐ 2 | 듣기 장면 | 8 | 음악을 듣고 어울리는 장면을 고르는 문제의 보기예요. |
| 3 | 몸동작 어린이 | 15 | 따라 하기·춤·균형 잡기. 14가지 동작이 **모두 같은 아이**여야 해요. |
| 4 | 얼굴 표정 | 6 | 마음을 표정으로 나타내기. 몸동작과 같은 아이예요. |

## 꼭 지켜 주세요

1. 상자 안 영어를 **통째로** 복사하고, `docs/art/prompts/island-style-ref.png`를 그림체 참고로 늘 함께 올려요.
2. 몸동작과 표정은 **3-0번 `kid-ref`를 먼저** 만들고, 나머지에 그 그림을 함께 올려요. 그래야 같은 아이가 나와요.
3. 몸동작은 **팔과 다리의 자리가 곧 정답**이에요. 조금만 달라도 문제가 틀려지니 [확인]을 꼭 봐 주세요.
4. 파일 이름은 제목 옆 이름 그대로 보내 주세요. 만든 만큼만 보내셔도 돼요.
5. **명화(별이 빛나는 밤, 해바라기 …)는 만들지 마세요.** 진짜 그림이 아니면 잘못 배우게 돼요. 누구나 쓸 수 있는 진짜 그림 파일을 제가 구해서 넣을게요.
6. 색칠 그림·종이접기·리듬 카드·색 섞기는 칸과 개수가 문제마다 바뀌어야 해서 코드로 그려요. 만들지 않으셔도 돼요.

## 1. ⭐ 악기

### 피아노 — `in-piano.png`

함께 올릴 그림: `island-style-ref`  
[확인] 흰 건반과 검은 건반(검은 건반은 두 개·세 개씩)이 또렷한지 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a small upright piano seen from a slight front angle.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] The keyboard clearly shows white keys, with black keys in the real pattern: groups of two and three. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 실로폰 — `in-xylo.png`

함께 올릴 그림: `island-style-ref`  
[확인] 막대 8개, 왼쪽이 길고 오른쪽으로 갈수록 짧은지 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a children's rainbow xylophone with exactly 8 metal bars and two mallets resting on it.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Bars go from longest on the left to shortest on the right, colored red, orange, yellow, green, sky blue, blue, purple, red. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 기타 — `in-guitar.png`

함께 올릴 그림: `island-style-ref`  
[확인] 줄이 여섯 개인지, 소리 구멍이 있는지 · 악기 하나만 · 글자 없음

```text
[TASK] Draw an acoustic guitar standing upright.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Six strings, one round sound hole, a natural wood body. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 바이올린 — `in-violin.png`

함께 올릴 그림: `island-style-ref`  
[확인] 줄 네 개, 활이 옆에 있는지 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a violin with its bow placed beside it.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Four strings, f-shaped sound holes, chin rest; the bow is next to the violin and not touching it. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 리코더 — `in-recorder.png`

함께 올릴 그림: `island-style-ref`  
[확인] 구멍이 앞쪽에 한 줄로 있는지 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a cream-colored soprano recorder placed diagonally.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Finger holes in one straight line on the front, a clear mouthpiece at the top. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 트럼펫 — `in-trumpet.png`

함께 올릴 그림: `island-style-ref`  
[확인] 누르는 단추(밸브) 세 개 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a shiny golden trumpet, side view.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Exactly three valves, one bell, one mouthpiece. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 북 — `in-drum.png`

함께 올릴 그림: `island-style-ref`  
[확인] 북채 두 개 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a red children's snare-style drum with two wooden drumsticks resting on top.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Exactly two drumsticks. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 트라이앵글 — `in-triangle.png`

함께 올릴 그림: `island-style-ref`  
[확인] 한쪽 모서리가 열려 있는지, 치는 막대가 있는지 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a silver triangle instrument hanging from a short string loop, with its metal beater beside it.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] The metal triangle is open at one bottom corner. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 탬버린 — `in-tambourine.png`

함께 올릴 그림: `island-style-ref`  
[확인] 테두리에 작은 쇠 방울 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a round tambourine with small metal jingles around the wooden rim.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Five pairs of jingles spaced around the rim. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 마라카스 — `in-maraca.png`

함께 올릴 그림: `island-style-ref`  
[확인] 두 개 한 쌍 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a pair of colorful maracas crossed gently.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Exactly two maracas. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 캐스터네츠 — `in-castanets.png`

함께 올릴 그림: `island-style-ref`  
[확인] 빨강·파랑 두 짝 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a pair of children's castanets, one red shell and one blue shell joined by an elastic string.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Two round shells slightly open like a clam. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 장구 — `in-janggu.png`

함께 올릴 그림: `island-style-ref`  
[확인] 가운데가 잘록하고 양쪽에 둥근 가죽 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a Korean traditional janggu, an hourglass-shaped drum lying on its side.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Slim waist in the middle, a round white leather head on both ends, red-brown body, V-shaped tightening ropes along the body. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 소고 — `in-sogo.png`

함께 올릴 그림: `island-style-ref`  
[확인] 손잡이가 달린 작은 북 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a Korean traditional sogo, a small flat hand drum with a short wooden handle.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Round flat drum with a short handle at the bottom and a small blue-and-red taegeuk swirl in the center. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 징 — `in-jing.png`

함께 올릴 그림: `island-style-ref`  
[확인] 끈 손잡이와 천을 감은 채 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a Korean traditional jing, a large round brass gong with a rope handle and one padded mallet.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Wide smooth golden brass disc with a shallow rim, a rope loop at the top, one mallet with a cloth-wrapped head. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 가야금 — `in-gayageum.png`

함께 올릴 그림: `island-style-ref`  
[확인] 줄 열두 개 정도, 줄마다 받침(안족) · 악기 하나만 · 글자 없음

```text
[TASK] Draw a Korean traditional gayageum, a long wooden zither placed diagonally.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Long narrow wooden body, twelve strings, a small wooden bridge under each string. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 꽹과리 — `in-kkwaenggwari.png`

함께 올릴 그림: `island-style-ref`  
[확인] 징보다 작고 끈이 짧은지 · 악기 하나만 · 글자 없음

```text
[TASK] Draw a Korean traditional kkwaenggwari, a small round brass hand gong with a small wooden mallet.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[DETAILS] Small brass disc with a thin short cord, and one slim wooden mallet with a round tip. Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

## 2. ⭐ 듣기 장면

### 아기가 새근새근 자는 밤 — `mood-sleep.png`

함께 올릴 그림: `island-style-ref`  
[확인] 이 그림의 소리: 느린 자장가 · 사람과 동물 수가 맞는지 · 글자 없음

```text
[TASK] A baby sleeping peacefully in a crib at night, moonlight through the window, a teddy bear beside the baby. Very quiet, calm mood.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[LAYOUT] A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes).
```

### 운동회 달리기 — `mood-race.png`

함께 올릴 그림: `island-style-ref`  
[확인] 이 그림의 소리: 빠르고 힘찬 음악 · 사람과 동물 수가 맞는지 · 글자 없음

```text
[TASK] Exactly THREE children running fast side by side on a sunny school sports field, colorful blank bunting above. Very energetic mood.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[LAYOUT] A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes).
```

### 눈썰매 — `mood-sled.png`

함께 올릴 그림: `island-style-ref`  
[확인] 이 그림의 소리: 딸랑딸랑 신나는 음악 · 사람과 동물 수가 맞는지 · 글자 없음

```text
[TASK] Exactly TWO laughing children riding one wooden sled down a snowy hill, snow flying. Joyful, fast mood.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[LAYOUT] A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes).
```

### 생일잔치 — `mood-party.png`

함께 올릴 그림: `island-style-ref`  
[확인] 이 그림의 소리: 생일 노래 · 사람과 동물 수가 맞는지 · 글자 없음

```text
[TASK] Exactly THREE children around a table with one birthday cake with candles, balloons, plain party hats. Joyful mood.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[LAYOUT] A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes).
```

### 보슬비 내리는 창가 — `mood-rain.png`

함께 올릴 그림: `island-style-ref`  
[확인] 이 그림의 소리: 마라카스 소리 · 사람과 동물 수가 맞는지 · 글자 없음

```text
[TASK] One child sitting by a window, watching soft rain fall on green leaves and puddles outside. Calm mood.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[LAYOUT] A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes).
```

### 별이 반짝이는 밤 — `mood-stars.png`

함께 올릴 그림: `island-style-ref`  
[확인] 이 그림의 소리: 트라이앵글 소리 · 사람과 동물 수가 맞는지 · 글자 없음

```text
[TASK] A wide deep-blue night sky full of twinkling stars above a small sleeping village on a hill. No people. Quiet, magical mood.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[LAYOUT] A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes).
```

### 다그닥 달리는 말 — `mood-horse.png`

함께 올릴 그림: `island-style-ref`  
[확인] 이 그림의 소리: 캐스터네츠 소리 · 사람과 동물 수가 맞는지 · 글자 없음

```text
[TASK] Exactly ONE brown horse galloping across a green meadow, seen from the side. Lively mood.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[LAYOUT] A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes).
```

### 쿵쿵 걷는 코끼리 — `mood-elephant.png`

함께 올릴 그림: `island-style-ref`  
[확인] 이 그림의 소리: 북소리 · 사람과 동물 수가 맞는지 · 글자 없음

```text
[TASK] Exactly ONE big friendly elephant walking with heavy steps on a savanna path, small dust puffs at its feet. Slow, heavy mood.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[LAYOUT] A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes).
```

## 3. 몸동작 어린이

### 3-0. 기준이 되는 아이(먼저 만들어요) — `kid-ref.png`

함께 올릴 그림: `island-style-ref`  
[확인] 온몸이 보이는지 · 옷에 무늬가 없는지

```text
[TASK] Create a character reference: Exactly ONE cheerful 6-year-old Korean child with short dark-brown hair and round rosy cheeks, plain coral-pink long-sleeve T-shirt, light-blue leggings, white sneakers, child proportions (about 3.5 heads tall). Standing, facing the viewer, whole body visible, gentle smile, arms slightly away from the body.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 차렷 — `pose-stand.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing straight, arms relaxed down at the sides, feet together. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 만세 — `pose-hooray.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing, both arms raised high in a V shape, hands open. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 두 팔 벌리기 — `pose-wide.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing, both arms stretched straight out to the sides at shoulder height, making a T shape. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 허리에 손 — `pose-hips.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing, both hands on the hips, elbows pointing out. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 손뼉 치기 — `pose-clap.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing, clapping both hands together in front of the chest. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 머리 위로 하트 — `pose-heart.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing, both arms curved above the head with fingertips touching, making one big heart shape. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 한 팔 들기 — `pose-onearm.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing, ONLY the arm on the right side of the picture raised straight up, the other arm down. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 한 발로 서기 — `pose-oneleg.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is balancing on ONE leg (the leg on the left side of the picture); the other knee is lifted and bent to the side; both arms stretched out to the sides. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 쪼그려 앉기 — `pose-squat.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is squatting low, both knees fully bent, both feet flat on the ground, hands on the knees. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 다리 벌리기 — `pose-legs.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing with both legs spread wide apart, both hands on the hips. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 옆으로 기울이기 — `pose-bend.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is standing, upper body bending clearly toward the left side of the picture; the arm on the right side of the picture reaches over the head, the other hand is on the hip. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 비행기 자세 — `pose-plane.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is airplane balance pose: standing on ONE leg, upper body leaning toward the left side of the picture, both arms spread like wings, the other leg stretched out toward the right side. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 발차기 — `pose-kick.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is gently kicking: standing on the leg on the left side of the picture, the other leg stretched out sideways to the right side of the picture. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 폴짝 뛰기 — `pose-jump.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.
[POSE] The child is jumping in the air, both feet off the ground, knees bent, both arms raised. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

## 4. 얼굴 표정

### 기뻐요 — `face-happy.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 표정이 한눈에 보이는지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref, head and shoulders only.
[EXPRESSION] The child looks a big happy open smile, eyes curved like crescents. The feeling must be recognizable at a very small size.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 슬퍼요 — `face-sad.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 표정이 한눈에 보이는지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref, head and shoulders only.
[EXPRESSION] The child looks sad: eyebrows drooping, mouth turned down, one tear on the cheek. The feeling must be recognizable at a very small size.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 화나요 — `face-angry.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 표정이 한눈에 보이는지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref, head and shoulders only.
[EXPRESSION] The child looks angry (still cute, not scary): eyebrows slanted down toward the nose, cheeks puffed, mouth pressed into a frown. The feeling must be recognizable at a very small size.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 깜짝 놀랐어요 — `face-wow.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 표정이 한눈에 보이는지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref, head and shoulders only.
[EXPRESSION] The child looks surprised: eyes wide and round, eyebrows raised, small round open mouth. The feeling must be recognizable at a very small size.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 졸려요 — `face-sleepy.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 표정이 한눈에 보이는지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref, head and shoulders only.
[EXPRESSION] The child looks sleepy: eyes almost closed, yawning a little, one hand near the mouth. The feeling must be recognizable at a very small size.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```

### 무서워요 — `face-scared.png`

함께 올릴 그림: `island-style-ref` · `kid-ref`  
[확인] 표정이 한눈에 보이는지 · `kid-ref`와 같은 아이

```text
[TASK] Draw the SAME child as in the attached kid-ref, head and shoulders only.
[EXPRESSION] The child looks a little scared (gentle): shoulders raised, eyebrows worried, hands held near the cheeks. The feeling must be recognizable at a very small size.
[STYLE] Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks.
[BACKGROUND] Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1.
```
