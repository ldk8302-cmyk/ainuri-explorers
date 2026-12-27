# 🎬 「푸언니 마을의 노란 등불」 진짜 애니메이션 만들기

> 회색 칸 오른쪽 위의 복사 단추를 누르면 프롬프트가 통째로 복사돼요.

- 책 그림을 움직이는 것이 아니라, **캐릭터만 그대로 두고 장면은 새로 연출**해요. 카메라 · 연기 · 구도가 모두 새것이에요.
- 클립 61개 · 장면 146개 · 전체 약 11분 33초(한국어 녹음 길이에 맞췄어요) · 화면은 영화처럼 가로 16:9

## 꼭 이 기능으로 만들어요
**"이미지 → 영상(첫 화면)"이 아니라 "참고 → 영상"** 을 골라요(Reference to Video · Elements · 캐릭터 참고). 첫 화면 칸에 책 그림을 넣으면 예전처럼 그림이 일그러져요.

## 순서
1. **캐릭터 시트 6장**(아래 1부): 그림 AI에 기준판(C1~C6)을 올려 만들어요. 책과 똑같은지 꼼꼼히 보고, 다르면 다시 뽑아요. **여기서 닮아야 영상도 닮아요.**
2. **시험**: **43번(등불이 켜지는 장면)과 12번(여럿이 나오는 장면)** 두 개를 먼저 만들어 봐요.
3. **본 작업**(2부): 클립마다 적힌 그림을 **적힌 순서대로** 올리고 프롬프트를 붙여 넣어요. `@Image1`은 첫 번째로 올린 그림이에요. AI마다 부르는 법이 다르면(@이름 · @Element1) 그것으로 바꿔요.
4. 같은 번호의 녹음을 얹고 이어요. AI가 말소리를 넣으면 꺼요.

## 제외할 것 (Negative prompt 칸이 있으면 똑같이)
```text
still image, slideshow, only blinking, warping, morphing, melting shapes, sliding feet, changed face, changed hairstyle, changed clothes, changed size, duplicate characters, extra arms, extra fingers, text, letters, subtitles, logo, watermark, photorealistic, plastic 3D look, scary, honey pot
```

## 만들면서 봐요
- 얼굴 · 옷 · 키 순서(엄마 아빠 곰 > 언니 > 동생 > 푸언니), 손과 팔 수, 같은 인물이 둘 나오지 않는지.
- 1쪽 · 21쪽 · 22쪽 · 회상 속 푸언니는 **움직이지 않는 인형**이에요(22쪽 맨 끝 윙크만 빼고).
- 파랑이네 집은 끝까지 깜깜해요. 노란 단추는 19쪽부터 푸언니 **오른발**에만 있어요.
- **아이들 보호**: 실제 사진은 올리지 않아요. 이름이 나오는 녹음은 편집할 때만 얹고, "공개 갤러리"와 "학습에 쓰기"는 꺼요.


# 1부 · 캐릭터 시트 6장(그림 AI)

## C1 언니
올릴 그림: 기준판 `C1_언니.jpg` → 저장 이름: `시트_C1_언니`

```text
Make a clean character model sheet for an animated film from the attached reference board. Subject: one girl. The four pictures show the SAME girl. Two neat French braids ending in low pigtails, light pink pajamas with tiny yellow stars and a button front, long pants, white socks. Leave out the bear, the spoon and the background.
Show the full body from the front, three-quarter, side and back, then a second row with four big close-ups of the face: happy, surprised, pouting or worried, eyes closed. Standing in a relaxed pose, head to toe, nothing cut off, nothing overlapping, same scale.
Copy the face, hair, proportions, colors and clothes EXACTLY from the reference board. Do not redesign, beautify or change the age. Keep the same soft colored-pencil picture book texture.
Plain white background, even light, no shadows, no props, no text, no labels. Landscape 16:9, high resolution.
```

## C2 동생
올릴 그림: 기준판 `C2_동생.jpg` → 저장 이름: `시트_C2_동생`

```text
Make a clean character model sheet for an animated film from the attached reference board. Subject: one toddler girl. The four pictures show the SAME girl. Short black hair with one tiny ponytail standing up on top, pink hair tie, chubby cheeks, pale yellow pajamas with a front pocket and a small bunny picture on the pocket, long pants, white socks. Leave out the bear, flower, button and background. No green stick in her hair.
Show the full body from the front, three-quarter, side and back, then a second row with four big close-ups of the face: happy, surprised, pouting or worried, eyes closed. Standing in a relaxed pose, head to toe, nothing cut off, nothing overlapping, same scale.
Copy the face, hair, proportions, colors and clothes EXACTLY from the reference board. Do not redesign, beautify or change the age. Keep the same soft colored-pencil picture book texture.
Plain white background, even light, no shadows, no props, no text, no labels. Landscape 16:9, high resolution.
```

## C3 푸언니
올릴 그림: 기준판 `C3_푸언니.jpg` → 저장 이름: `시트_C3_푸언니`

```text
Make a clean character model sheet for an animated film from the attached reference board. Subject: one small yellow cloth bear named Pu. Pink headband, green leaf collar, pink dress, brown nose, rosy cheeks. Smooth soles: no buttons on the feet. Leave out all people and the background.
Show the full body from the front, three-quarter, side and back, then a second row with four big close-ups of the face: happy, surprised, pouting or worried, eyes closed. Standing in a relaxed pose, head to toe, nothing cut off, nothing overlapping, same scale.
Copy the face, hair, proportions, colors and clothes EXACTLY from the reference board. Do not redesign, beautify or change the age. Keep the same soft colored-pencil picture book texture.
Plain white background, even light, no shadows, no props, no text, no labels. Landscape 16:9, high resolution.
```

## C4 엄마아빠
올릴 그림: 기준판 `C4_엄마아빠.jpg` → 저장 이름: `시트_C4_엄마아빠`

```text
Make a clean character model sheet for an animated film from the attached reference board. Subject: two big yellow cloth bears: Mom Bear (white apron, bare arms) in the top row and Dad Bear (round brown glasses, brown knitted vest over a cream shirt, brown pants) in the bottom row. Both have the same height. Leave out the small bear, people and background.
Show the full body from the front, three-quarter, side and back for each character. Standing in a relaxed pose, head to toe, nothing cut off, nothing overlapping, same scale.
Copy the face, hair, proportions, colors and clothes EXACTLY from the reference board. Do not redesign, beautify or change the age. Keep the same soft colored-pencil picture book texture.
Plain white background, even light, no shadows, no props, no text, no labels. Landscape 16:9, high resolution.
```

## C5 친구들
올릴 그림: 기준판 `C5_친구들.jpg` → 저장 이름: `시트_C5_친구들`

```text
Make a clean character model sheet for an animated film from the attached reference board. Subject: three small cloth bears of the same height, one row each: Kongi (green cap, no clothes), Mongi (purple ribbon on one ear, no clothes), Apple Bear (round red apple costume with a hood, brown stem and green leaf).
Show the full body from the front, three-quarter, side and back for each character. Standing in a relaxed pose, head to toe, nothing cut off, nothing overlapping, same scale.
Copy the face, hair, proportions, colors and clothes EXACTLY from the reference board. Do not redesign, beautify or change the age. Keep the same soft colored-pencil picture book texture.
Plain white background, even light, no shadows, no props, no text, no labels. Landscape 16:9, high resolution.
```

## C6 마을곰
올릴 그림: 기준판 `C6_마을곰.jpg` → 저장 이름: `시트_C6_마을곰`

```text
Make a clean character model sheet for an animated film from the attached reference board. Subject: four yellow cloth bears, one row each: Grandpa Bear (white moustache and eyebrows, gray scarf, white shirt, brown vest and pants, cane), Baker Bear (white chef hat, floury white apron, brown pants), Grandma Bear (round glasses, pink knitted shawl, long cream skirt), Baby Bear (tiny, blue bib with a star, blue pacifier). Leave out the children and background.
Show the full body from the front, three-quarter, side and back for each character. Standing in a relaxed pose, head to toe, nothing cut off, nothing overlapping, same scale.
Copy the face, hair, proportions, colors and clothes EXACTLY from the reference board. Do not redesign, beautify or change the age. Keep the same soft colored-pencil picture book texture.
Plain white background, even light, no shadows, no props, no text, no labels. Landscape 16:9, high resolution.
```


# 2부 · 영상 클립

## 00번 · 표지 (8초)

- 푸언니 마을의 노란 등불<br>The Yellow Lantern of Pu Unni’s Village

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L3_마을풍경`

```text
8-second animated film sequence, 1 shot, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: a valley village made of cloth: patchwork roofs, yarn trees, cotton clouds, button flowers, a yellow lantern in every window, navy night sky.

[0-8s] Slow aerial glide over the cloth village at night, lanterns twinkling and cotton clouds drifting past, up to a hilltop where Big Sister, Pu and Little Sister stand hand in hand, seen from behind. Leave calm open sky for a title.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```


# 1장 · 창문에 온 노란 불빛

## 01번 · 1쪽 (10초)

- 잠잘 시간이에요.<br>It was bedtime.
- 채빈이가 고운 목소리로 노래를 불렀어요. "자장자장, 푸언니."<br>Chaebin sang in a sweet voice, “Sleep, sleep, Pu Unni.”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L0_아이방_저녁`

```text
10-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the sisters' real bedroom in the evening: wooden bed, navy blanket with yellow stars, warm bedside lamp.

[0-2.5s] Wide shot outside the bedroom window at dusk; the camera glides through the curtains into the cozy room where Big Sister fluffs her pillow and Little Sister rolls across the bed.
[2.5-5.5s] Medium shot: Big Sister leans back, cradles Pu, sings and rocks her from side to side.
[5.5-10s] Close-up: her fingers tuck the blanket under Pu's chin.

Pu is only a cloth toy in this clip: she never moves, blinks or changes expression by herself.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 02번 · 1쪽 (15초)

- 동생 채은이가 엉덩이춤을 추며 말했어요. "나도! 나도 푸언니 안을래!"<br>Her little sister Chae-eun danced and said, “Me too! I want to hug Pu Unni!”
- 채빈이가 고개를 저었어요. "안 돼. 푸언니는 내 거야."<br>Chaebin shook her head and said, “No. Pu Unni is mine.”
- 채은이의 입이 삐죽 나왔어요.<br>Chae-eun made a sad face.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L0_아이방_저녁`

```text
15-second animated film sequence, 4 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the sisters' real bedroom in the evening: wooden bed, navy blanket with yellow stars, warm bedside lamp.

[0-3.5s] Full shot: Little Sister springs up on the mattress, turns around and shakes her bottom left and right, the bed bouncing under her.
[3.5-7s] she spins to face Big Sister and stretches out both arms, begging.
[7-12s] Over Little Sister's shoulder: Big Sister shakes her head, swings Pu away to her other side and turns her back.
[12-15s] Close-up: Little Sister drops down to sit with a bounce, crosses her arms and pushes out her lower lip.

Pu is only a cloth toy in this clip: she never moves, blinks or changes expression by herself.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 03번 · 2쪽 (12초)

- 깜깜한 밤, 창문에 노란 불빛이 깜빡였어요.<br>It was dark. A yellow light blinked at the window.
- 톡톡. 누가 채빈이의 볼을 두드리며 속삭였어요. "채빈아, 자?"<br>Tap, tap. Someone touched Chaebin’s face and said softly, “Chaebin, are you sleeping?”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L1_아이방_밤`

```text
12-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: the sisters' real bedroom at night: wooden bed, navy blanket with yellow stars, window with curtains, round rug.

[0-4.5s] Slow pan across the dark sleeping room; outside the window a yellow light blinks on and off, its glow sweeping over the floor and up the bed.
[4.5-8s] Low close-up at pillow height: Pu's toe wiggles, then she pushes herself up, tiptoes over the pillow and taps Big Sister's cheek with her paw.
[8-12s] she leans in and whispers into Big Sister's ear.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 04번 · 2쪽 (11초)

- 채빈이는 눈을 번쩍 떴어요.<br>Chaebin opened her eyes.
- 푸언니가 말을 했어요!<br>Pu Unni was talking!
- 채은이도 벌떡 일어나 소리쳤어요. "언니! 푸언니가 말해!"<br>Chae-eun jumped up and shouted, “Look! Pu Unni can talk!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L1_아이방_밤`

```text
11-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the sisters' real bedroom at night: wooden bed, navy blanket with yellow stars, window with curtains, round rug.

[0-3s] Extreme close-up: Big Sister's eyes snap open, the yellow light reflected in them.
[3-5s] Her point of view: Pu stands on the blanket, twirls once and waves hello with both arms.
[5-11s] Medium wide: Little Sister throws off the blanket, jumps to her feet on the bed and points at Pu with her whole arm, bouncing with excitement.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 05번 · 3쪽 (12초)

- 푸언니가 말했어요. "나, 집에 놀러 갈 거야. 같이 갈래?"<br>Pu Unni said, “I’m going to visit my home. Do you want to come?”
- 채빈이가 물었어요. "집? 여기가 푸언니 집이잖아."<br>Chaebin asked, “Home? Isn’t this your home?”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L1_아이방_밤`

```text
12-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: the sisters' real bedroom at night: wooden bed, navy blanket with yellow stars, window with curtains, round rug.

[0-6.5s] Medium shot: Pu hops along the blanket, puts a paw on her chest and invites the sisters, swinging her arms.
[6.5-12s] Close-up: Big Sister tilts her head, looks around the room and opens one hand, puzzled.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 06번 · 3쪽 (15초)

- 푸언니가 대답했어요. "집이 하나 더 있어. 엄마 아빠가 사는 포근한 마을이야!"<br>Pu Unni said, “I have one more home. My mom and dad live there!”
- 푸언니에게도 엄마 아빠가 있다니! 채빈이는 한 번도 생각해 본 적이 없었어요.<br>Pu Unni had a mom and dad! Chaebin never knew that.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L1_아이방_밤`

```text
15-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the sisters' real bedroom at night: wooden bed, navy blanket with yellow stars, window with curtains, round rug.

[0-4s] Pu climbs onto a pillow like a small stage and spreads her arms wide to show a big cozy house.
[4-7.5s] Little Sister crawls close and listens with her chin on her hands.
[7.5-15s] Slow push-in on Big Sister: her mouth slowly opens, she sits back on her heels and looks at Pu in a new way.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 07번 · 3쪽 (8초)

- 푸언니가 창밖을 보며 말했어요. "오늘은 노란 등불의 밤이야. 신나는 잔치가 열려!"<br>Pu Unni looked out the window and said, “Tonight is Yellow Lantern Night. There is a big party!”

올릴 그림(순서대로): `시트_C3_푸언니` → `L1_아이방_밤`

```text
8-second animated film sequence, 2 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 place: the sisters' real bedroom at night: wooden bed, navy blanket with yellow stars, window with curtains, round rug.

[0-4s] Pu runs across the bed, leaps up to the window sill and points outside.
[4-8s] Over her shoulder: far away on the dark horizon one golden light twinkles.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 08번 · 4쪽 (13초)

- 푸언니가 이불을 살짝 들었어요.<br>Pu Unni lifted the blanket.
- 이불 속에 길고 긴 길이 있었어요!<br>There was a long, long road under it!
- 채빈이가 뒤로 물러섰어요. "너무 깜깜해. 나 무서워."<br>Chaebin stepped back and said, “It’s too dark. I’m scared.”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L1_아이방_밤` → `L2_이불터널`

```text
13-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: the sisters' real bedroom at night: wooden bed, navy blanket with yellow stars, window with curtains, round rug.
@Image4 place: an endless round tunnel inside the navy blanket, walls of cloth with glowing yellow stars.

[0-3.5s] @Image3 place. Low angle: Pu slides down from the bed post, takes the corner of the star blanket with both paws and lifts it; golden light spills out over her face.
[3.5-6.5s] @Image4 place. The camera dives under the blanket: the dark cloth opens into an endless tunnel and stars light up one after another into the distance.
[6.5-13s] @Image3 place. Medium shot: Big Sister leans in to look, then steps back and hugs her own arms, golden light flickering on her face.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 09번 · 4쪽 (10초)

- 쏙! 채은이가 먼저 들어가서 외쳤어요. "언니, 빨리 와!"<br>Zip! Chae-eun went in first and shouted, “Come on, hurry up!”
- 엉금엉금, 엉금엉금…… 뿅!<br>They crawled and crawled... and POP!

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L1_아이방_밤` → `L2_이불터널`

```text
10-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the sisters' real bedroom at night: wooden bed, navy blanket with yellow stars, window with curtains, round rug.
@Image5 place: an endless round tunnel inside the navy blanket, walls of cloth with glowing yellow stars.

[0-3s] @Image4 place. Little Sister dives head first under the blanket, her feet kicking and vanishing.
[3-6s] her face pops out again from the glowing hole, she waves her sister in.
[6-10s] @Image5 place. The camera flies backward through the tunnel as Little Sister, Pu and Big Sister crawl fast toward us, then bright light bursts and all three tumble out.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 10번 · 5쪽 (13초)

- 하늘에는 솜으로 만든 구름이 둥실둥실.<br>The clouds were soft cotton.
- 나무에는 털실 잎이 복슬복슬.<br>The trees had fluffy yarn leaves.
- 풀밭에는 단추 꽃이 알록달록.<br>The flowers were colorful buttons.

올릴 그림(순서대로): `시트_C2_동생` → `시트_C3_푸언니` → `L3_마을풍경`

```text
13-second animated film sequence, 3 shots, 16:9.
@Image1 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: a valley village made of cloth: patchwork roofs, yarn trees, cotton clouds, button flowers, a yellow lantern in every window, navy night sky.

[0-4s] The camera rises from the three characters on a hilltop up through soft cotton clouds that roll and part.
[4-8s] Tracking shot beside Little Sister running under a yarn tree; fluffy yarn leaves brush her hair and float down.
[8-13s] Low close-up: button flowers pop open one by one as Pu skips past them.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 11번 · 5쪽 (14초)

- 집집마다 창가에 노란 등불이 켜져 있었어요.<br>There was a yellow lantern in every window.
- 채은이가 손가락으로 가리켰어요. "우아……. 언니, 저기 봐!"<br>Chae-eun pointed and said, “Wow... Look over there!”
- 마을 사람들이 모두 푸언니를 닮았어요!<br>Everyone looked like Pu Unni!

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L3_마을풍경` → `L4_마을길`

```text
14-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: a valley village made of cloth: patchwork roofs, yarn trees, cotton clouds, button flowers, a yellow lantern in every window, navy night sky.
@Image5 place: the cloth village street at night: cobblestones, patchwork roofs, street lamps, yellow windows.

[0-4.5s] @Image4 place. Big sweeping aerial shot: the whole valley appears, windows light up with yellow lanterns like a wave.
[4.5-10.5s] Medium shot: Little Sister grabs Big Sister's sleeve, pulls her forward and points far down the hill.
[10.5-14s] @Image5 place. Reveal: the camera turns to a street full of yellow village bears who look like Pu, all turning around and waving.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```


# 2장 · 모두 푸언니를 닮은 마을

## 12번 · 6쪽 (11초)

- 채은이가 달려가 누군가를 와락 안았어요. "푸언니!"<br>Chae-eun ran and hugged someone. She said, “Pu Unni!”
- 할아버지 곰이 웃었어요. "허허, 나는 할아버지란다."<br>A grandpa bear laughed and said, “Ho ho! I’m a grandpa.”

올릴 그림(순서대로): `시트_C2_동생` → `시트_C6_마을곰` → `L5_빵집광장`

```text
11-second animated film sequence, 2 shots, 16:9.
@Image1 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image2 Grandpa Bear: big yellow bear, white moustache and eyebrows, gray scarf, cane.
@Image3 place: the small village square at night in front of a patchwork bakery with glowing windows.

[0-5.5s] Tracking shot: Little Sister runs across the square and jumps into a hug around Grandpa Bear's belly; he wobbles.
[5.5-11s] Close-up: Grandpa Bear looks down, his moustache lifts and he chuckles, patting her head.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 13번 · 6쪽 (10초)

- 채은이가 옆 사람을 안았어요. "그럼, 푸언니!"<br>Chae-eun hugged the next one and said, “Then you are Pu Unni!”
- 그 사람이 깜짝 놀랐어요. "나는 빵집 아저씨야!"<br>He was surprised and said, “No, I’m the baker!”

올릴 그림(순서대로): `시트_C2_동생` → `시트_C6_마을곰` → `L5_빵집광장`

```text
10-second animated film sequence, 2 shots, 16:9.
@Image1 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image2 Baker Bear: big yellow bear, white chef hat, floury apron.
@Image3 place: the small village square at night in front of a patchwork bakery with glowing windows.

[0-5s] Little Sister lets go, spins and hugs Baker Bear around the waist from the side.
[5-10s] Baker Bear jumps in surprise, his chef hat pops up and a cloud of flour bursts into the air.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 14번 · 6쪽 (15초)

- 채은이가 이번에는 작은 곰을 안았어요. "그럼 진짜 푸언니!"<br>Chae-eun hugged a little bear and said, “Then YOU are Pu Unni!”
- 작은 곰이 울었어요. "응애!" 앗, 아기였어요! 모두 배를 잡고 웃었어요.<br>The little bear cried, “Waah!” Oops, it was a baby! Everyone laughed and laughed.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `시트_C6_마을곰` → `L5_빵집광장`

```text
15-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 Grandpa Bear: big yellow bear, white moustache and eyebrows, gray scarf, cane.
@Image4 Baker Bear: big yellow bear, white chef hat, floury apron.
@Image4 Baby Bear: tiny yellow bear, blue bib, pacifier.
@Image5 place: the small village square at night in front of a patchwork bakery with glowing windows.

[0-5.5s] Little Sister bends down, scoops up Baby Bear and hugs it cheek to cheek, very sure this time.
[5.5-10s] Close-up: Baby Bear's pacifier drops, its mouth opens wide and it cries; Little Sister freezes with round eyes.
[10-15s] Wide shot: Big Sister, Pu, Grandpa Bear and Baker Bear bend over laughing, holding their bellies.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 15번 · 7쪽 (14초)

- 저 멀리서 누가 두 팔을 벌리고 뛰어오며 외쳤어요. "우리 아가!"<br>Someone ran to them with open arms and shouted, “My baby!”
- 푸언니도 달려가며 외쳤어요. "엄마! 아빠!"<br>Pu Unni ran, too. She shouted, “Mom! Dad!”
- 푸언니는 엄마 품에 폭 안겼어요.<br>Pu Unni jumped into her mom’s arms.

올릴 그림(순서대로): `시트_C3_푸언니` → `시트_C4_엄마아빠` → `L6_푸언니집앞`

```text
14-second animated film sequence, 3 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image2 Dad Bear: big yellow cloth bear, round glasses, brown knitted vest, slightly taller than Big Sister.
@Image3 place: the front yard of Pu's patchwork house at night: heart window door, glowing lantern, button flowers, quilt path.

[0-6s] Long lens shot: Mom Bear runs down the lantern-lit path with open arms, apron flying, Dad Bear behind her holding his glasses.
[6-10.5s] Low tracking shot behind Pu: she drops everything and runs on her short legs, arms wide open.
[10.5-14s] Mom Bear drops to her knees, catches Pu in the air and spins her around into a tight hug; Dad Bear wraps his arms around both.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 16번 · 7쪽 (11초)

- 채은이가 고개를 갸웃했어요. "언니, 푸언니가 아기야?"<br>Chae-eun asked, “Is Pu Unni a baby?”
- 채빈이가 웃으며 말했어요. "응. 엄마한테는 아기인가 봐."<br>Chaebin smiled and said, “Yes. I think she is her mom’s baby.”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `L6_푸언니집앞`

```text
11-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 place: the front yard of Pu's patchwork house at night: heart window door, glowing lantern, button flowers, quilt path.

[0-5s] Medium two-shot: Little Sister tugs Big Sister's sleeve, tilts her head and whispers a question.
[5-11s] Close-up: Big Sister watches the hug, smiles and gently bumps her shoulder against Little Sister.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 17번 · 8쪽 (14초)

- 푸언니의 친구 콩이와 몽이도 왔어요. 콩이가 말했어요. "베개 언덕에서 놀자!"<br>Pu Unni’s friends, Kongi and Mongi, came too. Kongi said, “Let’s play on Pillow Hill!”
- 사과 모자를 쓴 친구 사과푸도 깡충깡충 뛰어왔어요.<br>Apple Pu came hopping, too. She had an apple hat!

올릴 그림(순서대로): `시트_C3_푸언니` → `시트_C5_친구들` → `L7_베개언덕`

```text
14-second animated film sequence, 3 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 Kongi: Pu-sized yellow bear, green cap, no dress.
@Image2 Mongi: Pu-sized yellow bear, purple ribbon on one ear, no dress.
@Image2 Apple Bear: Pu-sized bear in a red apple costume with a stem and leaf on the hood.
@Image3 place: Pillow Hill at night: a hill made of giant soft pillows beside a meadow of button flowers.

[0-4.5s] Kongi and Mongi race in from the left, skid to a stop in front of Pu and high-five her.
[4.5-8.5s] Kongi points up at the giant hill of pillows and runs.
[8.5-14s] Apple Bear hops in with big bouncy jumps, the leaf on the hood flapping, and lands beside Pu.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 18번 · 8쪽 (14초)

- 채은이가 먼저 달려가며 외쳤어요. "내가 일등!"<br>Chae-eun ran ahead and shouted, “Me first!”
- 데굴데굴, 콩! 채은이가 머리를 문지르며 웃었어요. "아야! 헤헤, 괜찮아."<br>Roll, roll, bump! Chae-eun laughed and said, “Ouch! Hee hee, I’m OK.”

올릴 그림(순서대로): `시트_C2_동생` → `L7_베개언덕`

```text
14-second animated film sequence, 3 shots, 16:9.
@Image1 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image2 place: Pillow Hill at night: a hill made of giant soft pillows beside a meadow of button flowers.

[0-4.5s] Tracking shot: Little Sister sprints past all the bears and climbs the pillows on hands and knees, one fist in the air.
[4.5-9s] Little Sister rolls down the pillow slope like a ball, pillows puffing, and bumps softly into the last one.
[9-14s] she sits up, rubs her head and giggles.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 19번 · 8쪽 (7초)

- 채은이가 금세 일어나 말했어요. "이제 그만할래. 어? 이게 뭐지?"<br>Soon Chae-eun got up and said, “I’m done now. Oh? What’s this?”

올릴 그림(순서대로): `시트_C2_동생` → `시트_C3_푸언니` → `시트_C5_친구들` → `L7_베개언덕`

```text
7-second animated film sequence, 1 shot, 16:9.
@Image1 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 Kongi: Pu-sized yellow bear, green cap, no dress.
@Image4 place: Pillow Hill at night: a hill made of giant soft pillows beside a meadow of button flowers.

[0-7s] Behind her Pu and Kongi keep rolling; Little Sister stands, brushes off her pajamas, then stops and stares at something in the grass.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 20번 · 8쪽 (10초)

- 풀밭에 파란 단추가 떨어져 있었어요. 쿠키만큼 커요!<br>There was a blue button on the grass. It was as big as a cookie!
- 채은이는 단추를 잠옷 주머니에 쏙 넣었어요.<br>Chae-eun put it in her pajama pocket.

올릴 그림(순서대로): `L7_베개언덕`

```text
10-second animated film sequence, 2 shots, 16:9.
@Image1 place: Pillow Hill at night: a hill made of giant soft pillows beside a meadow of button flowers.

[0-5.5s] Close-up through the grass: a shiny blue button, as big as a cookie, lies between the flowers; her small hand reaches in and picks it up.
[5.5-10s] Insert shot: she drops the blue button into her front pocket and pats it twice.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 21번 · 9쪽 (13초)

- 저녁 식탁에 따끈따끈한 별빵과 보라색 수프가 나왔어요.<br>They had warm star bread and purple soup for dinner.
- 채빈이가 활짝 웃었어요. "와, 빵이다!" 하지만 처음 보는 수프는 보기만 했어요.<br>Chaebin smiled and said, “Yay, bread!” But the soup was new to her. She just looked at it.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C4_엄마아빠` → `L8_부엌`

```text
13-second animated film sequence, 4 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image3 place: Pu's cozy kitchen at night: fireplace, checked cloth, dried lavender, a lantern in the window.

[0-2.5s] Overhead shot: Mom Bear sets a basket of steaming star-shaped bread and bowls of purple soup on the checked table.
[2.5-5s] everyone slides onto the chairs.
[5-8.5s] Medium shot: Big Sister happily grabs a star bread and takes a big bite.
[8.5-13s] a bowl of purple soup slides in front of her; she stops chewing and leans away a little, only looking.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 22번 · 9쪽 (13초)

- 채은이는 수프를 세 그릇째 먹으며 말했어요. "냠냠! 더 주세요!"<br>Chae-eun had her third bowl of soup. She said, “Yum! More, please!”
- 푸언니가 작은 의자를 보고 외쳤어요. "내 의자다! 그대로 있네!"<br>Pu Unni saw a little chair and shouted, “My chair! It’s still here!”

올릴 그림(순서대로): `시트_C2_동생` → `시트_C3_푸언니` → `L8_부엌`

```text
13-second animated film sequence, 2 shots, 16:9.
@Image1 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: Pu's cozy kitchen at night: fireplace, checked cloth, dried lavender, a lantern in the window.

[0-6.5s] Little Sister lifts her bowl and drinks it all, puts it on a stack of empty bowls and holds it up for more, purple soup around her mouth.
[6.5-13s] Pu gasps, jumps off her seat and runs across the rug to a little wooden chair by the fire, hugging its back.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 23번 · 9쪽 (12초)

- 의자는 먼지 하나 없이 반짝반짝했어요.<br>The chair was so clean and shiny.
- 푸언니 아빠가 웃으며 말했어요. "우리 아가가 온다고 해서, 반짝반짝 닦아 놓았지!"<br>Pu Unni’s dad smiled and said, “You were coming, so I made it shine!”

올릴 그림(순서대로): `시트_C3_푸언니` → `시트_C4_엄마아빠` → `L8_부엌`

```text
12-second animated film sequence, 2 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 Dad Bear: big yellow cloth bear, round glasses, brown knitted vest, slightly taller than Big Sister.
@Image3 place: Pu's cozy kitchen at night: fireplace, checked cloth, dried lavender, a lantern in the window.

[0-5s] Close-up gliding along the clean shiny wood of the little chair, firelight running over it; Pu sits down and wiggles in it.
[5-12s] Dad Bear kneels beside the chair, gives it one last proud wipe with a cloth and opens his arm; Pu leans on him.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 24번 · 10쪽 (11초)

- 채빈이가 창가를 보며 물었어요. "이 등불은 왜 켜 놓은 거예요?"<br>Chaebin looked at the window and asked, “Why is this lantern on?”
- 푸언니 엄마가 대답했어요. "오늘은 신나는 잔칫날이거든!"<br>Pu Unni’s mom said, “It’s a party day!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C4_엄마아빠` → `L9_부엌창가`

```text
11-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image3 place: the kitchen window at night, looking out over the cloth village.

[0-6s] Big Sister walks to the window, stands on her toes and looks closely at the glowing yellow lantern, light dancing on her face.
[6-11s] Mom Bear comes up beside her, lifts the lantern and answers with a warm smile.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 25번 · 10쪽 (8초)

- "노란 등불은 '어서 와, 사랑해!' 하는 인사란다.”<br>“A yellow lantern says, ‘Welcome! I love you!’”
- 그런데 앞집 창문만 깜깜했어요.<br>But one house was dark.

올릴 그림(순서대로): `시트_C4_엄마아빠` → `L9_부엌창가`

```text
8-second animated film sequence, 2 shots, 16:9.
@Image1 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image2 place: the kitchen window at night, looking out over the cloth village.

[0-4.5s] Close-up: Mom Bear holds the lantern between them, one paw on her heart, golden light glowing on both faces.
[4.5-8s] The camera glides out through the window over glowing roofs, then slows and stops on one single house with a dark window.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 26번 · 10쪽 (9초)

- 푸언니 엄마가 말했어요. "저긴 파랑이네 집이야. 파랑이는 신나는 여행 중이란다."<br>Pu Unni’s mom said, “That is Blue’s house. Blue is on a fun trip.”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C4_엄마아빠` → `L9_부엌창가`

```text
9-second animated film sequence, 1 shot, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image3 place: the kitchen window at night, looking out over the cloth village.

[0-9s] Back inside: Mom Bear points at the dark house; Big Sister rests her chin on the sill and listens.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```


# 3장 · 깜깜바람이 부는 밤

## 27번 · 11쪽 (15초)

- 밤이 되자, 언덕에서 잔치가 열렸어요.<br>At night, there was a party on the hill.
- 채은이는 제일 신나게 춤을 추었어요.<br>Chae-eun was the best dancer.
- 채빈이는 용기 내어 보라색 수프를 한 입 먹고 말했어요. "어? 맛있다!"<br>Chaebin was brave. She tried the purple soup and said, “Oh? It’s good!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C5_친구들` → `L10_언덕잔치`

```text
15-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Kongi: Pu-sized yellow bear, green cap, no dress.
@Image3 Mongi: Pu-sized yellow bear, purple ribbon on one ear, no dress.
@Image4 place: a night party on the village hill: strings of paper lanterns, long table with a purple soup pot and star bread, quilt ground.

[0-4.5s] Crane shot: strings of lanterns light up one after another above the hill as villagers stream in with bread and drums.
[4.5-7.5s] Little Sister dances in the middle of a ring of clapping bears, spins, jumps and shakes her bottom; Kongi and Mongi copy her.
[7.5-15s] Close-up: Big Sister closes her eyes tight, puts a spoon of purple soup into her mouth, waits... her eyes pop open and she smiles.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 28번 · 11쪽 (15초)

- 사과푸가 웃으며 말했어요. "사실 이건 달콤한 꿀이었어! 푸언니가 제일 좋아하는 꿀!"<br>Apple Pu laughed and said, “It was sweet honey! Pu Unni loves honey!”
- 그때, 푸언니 엄마가 웃으며 말했어요. "다 같이 노니까 정말 좋다!"<br>Then Pu Unni’s mom smiled and said, “It’s so fun to play together!”

올릴 그림(순서대로): `시트_C3_푸언니` → `시트_C4_엄마아빠` → `시트_C5_친구들` → `L10_언덕잔치`

```text
15-second animated film sequence, 3 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image2 Dad Bear: big yellow cloth bear, round glasses, brown knitted vest, slightly taller than Big Sister.
@Image3 Apple Bear: Pu-sized bear in a red apple costume with a stem and leaf on the hood.
@Image4 place: a night party on the village hill: strings of paper lanterns, long table with a purple soup pot and star bread, quilt ground.

[0-4s] Apple Bear leans over the table and shares a secret behind a paw.
[4-7.5s] Pu holds up her own bowl, drinks and licks her lips happily.
[7.5-15s] Wide shot: Mom Bear takes Pu's paws and swings her in a dance, both laughing, Dad Bear clapping.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 29번 · 11쪽 (10초)

- 채빈이는 푸언니를 가만히 바라보았어요.<br>Chaebin looked at Pu Unni.
- 채빈이는 속으로 생각했어요. '푸언니는 우리 집도 좋아할까?'<br>Chaebin thought, “Does Pu Unni like my home, too?”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `시트_C4_엄마아빠` → `L10_언덕잔치`

```text
10-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image4 place: a night party on the village hill: strings of paper lanterns, long table with a purple soup pot and star bread, quilt ground.

[0-4.5s] Slow push-in through the dancers to Big Sister, who stands still and watches Pu, lanterns soft behind her.
[4.5-7.5s] Her point of view: Pu laughs in Mom Bear's arms.
[7.5-10s] Close-up: Big Sister lowers her eyes to her bowl, thinking, with a small wondering smile.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 30번 · 12쪽 (13초)

- 그때였어요. 휘이이이잉!<br>Then it came. WHOOOOSH!
- 콩이가 소리쳤어요. "깜깜바람이다!"<br>Kongi shouted, “It’s the Dark Wind!”
- 후! 후! 후! 등불이 하나씩 꺼졌어요.<br>Puff! Puff! Puff! The lanterns went out one by one.

올릴 그림(순서대로): `시트_C5_친구들` → `L10_언덕잔치`

```text
13-second animated film sequence, 3 shots, 16:9.
@Image1 Kongi: Pu-sized yellow bear, green cap, no dress.
@Image2 place: a night party on the village hill: strings of paper lanterns, long table with a purple soup pot and star bread, quilt ground.

[0-3s] Sudden stop: everyone looks up; a huge swirl of dark blue wind rolls over the hill, tablecloth and scarves flying.
[3-7s] Quick push-in: Kongi grabs his cap with one paw, points at the sky and shouts.
[7-13s] The camera races along the string of lanterns as they go out one by one, each with a puff of smoke, darkness chasing the light.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 31번 · 12쪽 (9초)

- 푸언니 아빠가 외쳤어요. "이런! 등불이 꺼지면 길이 숨어 버려!"<br>Pu Unni’s dad shouted, “Oh no! When the lanterns go out, the road hides!”
- 이불 길이 꼭꼭 숨어 버렸어요.<br>The blanket road was hiding.

올릴 그림(순서대로): `시트_C4_엄마아빠` → `L10_언덕잔치` → `L11_꺼진잔치`

```text
9-second animated film sequence, 2 shots, 16:9.
@Image1 Dad Bear: big yellow cloth bear, round glasses, brown knitted vest, slightly taller than Big Sister.
@Image2 place: a night party on the village hill: strings of paper lanterns, long table with a purple soup pot and star bread, quilt ground.
@Image3 place: the same party hill after all lanterns went out: deep navy moonlight, dark lanterns on strings.

[0-5.5s] @Image2 place. Dad Bear runs forward against the wind, arms up, his glasses slipping, and calls to everyone.
[5.5-9s] @Image3 place. Wide shot: the glowing star blanket road at the edge of the hill rolls itself up and slips away into the dark like a shy snake.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 32번 · 12쪽 (10초)

- 채은이가 말했어요. "언니, 깜깜해." 채빈이가 꼭 안아 주었어요. "괜찮아. 언니 여기 있어."<br>Chae-eun said, “It’s dark.” Chaebin hugged her and said, “It’s OK. I’m here.”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `L11_꺼진잔치`

```text
10-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 place: the same party hill after all lanterns went out: deep navy moonlight, dark lanterns on strings.

[0-5s] Little Sister feels for her sister's hand and presses close.
[5-10s] Big Sister kneels, pulls her into a hug and strokes her back; Little Sister's shoulders relax.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 33번 · 13쪽 (10초)

- 푸언니가 말했어요. "언덕 꼭대기의 큰 등불을 켜야 해!"<br>Pu Unni said, “We must light the big lantern on top of the hill!”
- 콩이가 용감하게 달려갔어요. 그런데, 휘잉!<br>Kongi ran up the hill. But, whoosh!

올릴 그림(순서대로): `시트_C3_푸언니` → `시트_C5_친구들` → `L12_깜깜한언덕`

```text
10-second animated film sequence, 2 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 Kongi: Pu-sized yellow bear, green cap, no dress.
@Image3 place: a tall stitched cloth hill in deep navy night, a huge unlit cloth lantern on its top, wind.

[0-5.5s] Pu jumps onto a rock and points up; the camera tilts up the long dark hill to the huge unlit lantern on top.
[5.5-10s] Kongi charges up the slope with pumping arms, slower and slower, until a gust lifts him off his feet.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 34번 · 13쪽 (8초)

- 콩이가 데굴데굴 굴러 내려오며 외쳤어요. "으아아! 우리는 솜이라서 날아가!"<br>Kongi rolled all the way down and shouted, “Aaah! We are cotton! We fly away!”

올릴 그림(순서대로): `시트_C3_푸언니` → `시트_C5_친구들` → `L12_깜깜한언덕`

```text
8-second animated film sequence, 2 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 Kongi: Pu-sized yellow bear, green cap, no dress.
@Image3 place: a tall stitched cloth hill in deep navy night, a huge unlit cloth lantern on its top, wind.

[0-3.5s] Kongi comes rolling and bouncing down like a ball of cotton, paws waving, funny and unhurt.
[3.5-8s] he lands in Pu's arms and both sit down with a bump.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 35번 · 13쪽 (13초)

- 채빈이는 깜깜한 언덕을 올려다보았어요. 가슴이 콩닥콩닥 뛰었어요.<br>Chaebin looked up at the dark hill. Her heart went thump, thump.
- 채빈이가 푸언니를 꼭 안고 말했어요. "좋아, 내가 갈게!"<br>Chaebin hugged Pu Unni and said, “OK. I will go!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L12_깜깜한언덕`

```text
13-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: a tall stitched cloth hill in deep navy night, a huge unlit cloth lantern on its top, wind.

[0-4s] From behind Big Sister, very low: she looks tiny in front of the huge dark hill.
[4-7.5s] Close-up: her hand presses on her chest, wind in her hair.
[7.5-13s] Slow push-in: Big Sister lifts Pu into her arms, hugs her, breathes in, and her face turns brave as she takes the first step.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 36번 · 14쪽 (10초)

- 채은이가 씩씩하게 언니 손을 잡았어요. "나도 갈래!"<br>Brave Chae-eun held her sister’s hand and said, “I’ll go, too!”
- 한 발, 또 한 발. 바람이 쌩쌩 불었어요.<br>One step. Then one more step. The wind was so strong.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L13_언덕길`

```text
10-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: a windy stitched path climbing the dark hill, the unlit village far below, white ribbons of wind.

[0-2.5s] Close-up on hands: Little Sister's small hand grabs Big Sister's hand.
[2.5-4.5s] they look at each other and nod.
[4.5-10s] Side tracking shot: both lean into the wind and push forward step by step, hair and pajamas flapping, Pu held tight.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 37번 · 14쪽 (14초)

- 채은이가 털썩 주저앉았어요. "힘들어. 그만할래."<br>Chae-eun sat down and said, “It’s hard. I’m done.”
- 채빈이가 말했어요. "그럼 노래하면서 갈까?" 채빈이가 노래하자, 채은이 엉덩이가 씰룩씰룩!<br>Chaebin said, “Let’s sing and walk!” Chaebin sang, and Chae-eun danced. Wiggle, wiggle!

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `L13_언덕길`

```text
14-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 place: a windy stitched path climbing the dark hill, the unlit village far below, white ribbons of wind.

[0-5.5s] Little Sister's legs give up; she plops down on the path, arms hanging, and shakes her head.
[5.5-9.5s] Big Sister crouches down, smiles and starts to sing, swaying.
[9.5-14s] Little Sister's foot taps, then she jumps up and shakes her bottom to the song while marching uphill.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 38번 · 14쪽 (13초)

- 푸언니가 속삭였어요. "채빈아, 무서우면 나를 꼭 안아. 늘 그랬잖아."<br>Pu Unni said softly, “Chaebin, hug me when you are scared. You always do.”
- 채빈이는 푸언니를 꼭 안고, 채은이와 끝까지 올라갔어요.<br>Chaebin hugged her, and they went all the way up.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L13_언덕길`

```text
13-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: a windy stitched path climbing the dark hill, the unlit village far below, white ribbons of wind.

[0-6.5s] Close-up: Pu, in Big Sister's arms, reaches up and whispers in her ear; Big Sister hugs her more tightly.
[6.5-13s] Big heroic crane shot: the two sisters climb the last steps, Big Sister pulls Little Sister up, and the huge dark lantern rises before them.

The mood is exciting, never frightening.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 39번 · 15쪽 (12초)

- 채빈이가 물었어요. "성냥이 없는데 어떻게 켜?"<br>Chaebin asked, “We have no fire. How can we light it?”
- 푸언니가 대답했어요. "사랑하는 마음으로 켜는 거야. 좋았던 일을 생각해 봐!"<br>Pu Unni said, “We light it with love. Think of a happy time!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L14_큰등불`

```text
12-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the hilltop: one huge round patchwork cloth lantern, three times taller than Mom Bear, dark village below.

[0-4.5s] Big Sister walks around the huge lantern, touching the cloth, then turns with empty hands; Little Sister peeks into its round dark hole.
[4.5-12s] Medium shot: Pu, standing on the lantern's base, puts both paws on her heart, then opens them toward the lantern.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 40번 · 15쪽 (12초)

- 채빈이는 눈을 감고 말했어요. "어린이집에 처음 간 날, 조금 떨렸어."<br>Chaebin closed her eyes and said, “On my first day of school, I was a little scared.”
- "그런데 푸언니를 꼭 안으니까, 금방 웃음이 났어.”<br>“But I hugged Pu Unni, and soon I smiled.”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L15_어린이집회상`

```text
12-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: a soft sunny memory of a bright white kindergarten room, faded white edges.

[0-6.5s] Close-up of Big Sister closing her eyes, dissolving into a sunny memory: Big Sister alone on a rug in a white top and pink dress, holding on to her skirt.
[6.5-12s] In the memory she pulls Pu out of her backpack, hugs her, and a smile slowly grows as sunlight fills the room.

Inside the sunny memory Pu is only a cloth toy and does not move by herself. The sister wears daytime clothes there, not pajamas.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 41번 · 15쪽 (8초)

- 반짝! 작은 불빛이 켜졌어요.<br>Blink! A little light came on.
- 하지만 아직 아주 작았어요.<br>But it was still very small.

올릴 그림(순서대로): `시트_C3_푸언니` → `L14_큰등불`

```text
8-second animated film sequence, 2 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 place: the hilltop: one huge round patchwork cloth lantern, three times taller than Mom Bear, dark village below.

[0-4.5s] Extreme close-up inside the dark lantern: a single golden spark pops into life and floats.
[4.5-8s] The camera pulls back: the spark is only a tiny dot inside the giant dark lantern, the sisters and Pu leaning in to look.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 42번 · 16쪽 (10초)

- 채은이가 작게 말했어요. "나도 있어. 푸언니랑 놀 때 말했어. 우리 언니가 최고라고.”<br>Chae-eun said softly, “I have one, too. When I played with Pu Unni, I said, ‘My sister is the best!’”
- 채빈이의 눈이 동그래졌어요.<br>Chaebin’s eyes got big.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L16_방회상` → `L14_큰등불`

```text
10-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: a soft sunny memory of the sisters' bedroom floor in daytime, faded white edges.
@Image5 place: the hilltop: one huge round patchwork cloth lantern, three times taller than Mom Bear, dark village below.

[0-7.5s] @Image4 place. Little Sister looks down shyly and speaks, dissolving into a sunny memory: in a yellow T-shirt and blue shorts she bounces Pu on her knees and tells her a secret, showing a thumbs-up.
[7.5-10s] @Image5 place. Close-up: Big Sister turns to Little Sister, eyes growing wide and shiny, the tiny golden light between them.

Inside the sunny memory Pu is only a cloth toy and does not move by herself. The sister wears daytime clothes there, not pajamas.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 43번 · 16쪽 (10초)

- 채빈이는 채은이와 푸언니를 함께 꼭 안고, 자장노래를 불렀어요.<br>She hugged Chae-eun and Pu Unni together and sang a bedtime song.
- 화아아악! 큰 등불이 환하게 켜졌어요!<br>FLASH! The big lantern was bright again!

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L14_큰등불` → `L17_켜진등불`

```text
10-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the hilltop: one huge round patchwork cloth lantern, three times taller than Mom Bear, dark village below.
@Image5 place: the hilltop with the huge patchwork lantern shining bright gold.

[0-5.5s] @Image4 place. Big Sister opens her arms and pulls Little Sister and Pu into one big hug; they rock and sing with closed eyes, the light behind them beating brighter like a heart.
[5.5-10s] @Image5 place. The huge lantern bursts into golden light; a ring of light rolls outward over the hill, the wind stops, sparks rise around the hugging sisters.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```


# 4장 · 집이 두 개라서 좋아

## 44번 · 17쪽 (8초)

- 푸언니 할머니가 하늘을 보며 외쳤어요. "사랑한다, 우리 손녀!" 반짝!<br>Pu Unni’s grandma looked up and shouted, “I love you, my sweet girl!” Blink!

올릴 그림(순서대로): `시트_C6_마을곰` → `L18_할머니집`

```text
8-second animated film sequence, 2 shots, 16:9.
@Image1 Grandma Bear: big yellow bear, round glasses, pink knitted shawl, long cream skirt.
@Image2 place: a cloth village street at night where lanterns are coming back on, golden sparks in the air.

[0-4s] The wave of light reaches the village: Grandma Bear steps out of her door, cups her paws and calls to the sky.
[4-8s] the lantern beside her flashes on.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 45번 · 17쪽 (13초)

- 몽이도 외쳤어요. "네가 최고야, 내 친구야!" 반짝!<br>Mongi shouted, too, “You are the best, my friend!” Blink!
- 노란 등불이 모두 켜지고, 이불 길도 다시 나타났어요.<br>All the yellow lanterns came on. The blanket road came back!

올릴 그림(순서대로): `시트_C5_친구들` → `L18_할머니집` → `L3_마을풍경`

```text
13-second animated film sequence, 3 shots, 16:9.
@Image1 Mongi: Pu-sized yellow bear, purple ribbon on one ear, no dress.
@Image2 place: a cloth village street at night where lanterns are coming back on, golden sparks in the air.
@Image3 place: a valley village made of cloth: patchwork roofs, yarn trees, cotton clouds, button flowers, a yellow lantern in every window, navy night sky.

[0-3.5s] @Image2 place. Mongi leaps onto a doorstep, throws both arms up and cheers.
[3.5-7s] the lantern next to her bursts on in a shower of sparks.
[7-13s] @Image3 place. Aerial shot flying over the village: lanterns light up street by street, and the star blanket road unrolls down from the sky.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 46번 · 17쪽 (8초)

- 마을이 밤하늘처럼 반짝였어요.<br>The village was shining like the night sky.
- 그런데 파랑이네 등불만 아직 깜깜했어요.<br>But Blue’s lantern was still dark.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L3_마을풍경` → `L19_파랑이집`

```text
8-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: a valley village made of cloth: patchwork roofs, yarn trees, cotton clouds, button flowers, a yellow lantern in every window, navy night sky.
@Image5 place: one small house with a blue patchwork roof, completely dark, among glowing houses.

[0-3s] @Image4 place. Very wide shot: the shining village below mirrors the starry sky; Big Sister, Little Sister and Pu are small figures on the hill.
[3-8s] @Image5 place. The camera flies down and slows: Little Sister stops in front of one completely dark house, tilts her head and touches her pocket.

The dark house stays completely unlit until the end.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 47번 · 18쪽 (10초)

- 뎅, 뎅. 돌아갈 시간이에요.<br>Ding, dong. It was time to go.
- 채빈이가 발끝을 보며 물었어요. "푸언니, 우리 집도 좋아?"<br>Chaebin looked down and asked, “Pu Unni, do you like my home, too?”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L20_집앞계단`

```text
10-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: quilted steps in front of Pu's house, a clock tower with a blank face, a small bell, a glowing lantern.

[0-3.5s] Close-up: a small bell swings twice, ringing; the camera drops down to Big Sister and Pu on the steps.
[3.5-10s] Big Sister looks at her toes, draws a circle with one foot, then shyly looks at Pu and asks.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 48번 · 18쪽 (10초)

- 푸언니가 활짝 웃으며 말했어요. "그럼! 너희 옆도 내 집이야. 나는 집이 두 개야!"<br>Pu Unni smiled and said, “Of course! My home is with you, too. I have two homes!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L20_집앞계단`

```text
10-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: quilted steps in front of Pu's house, a clock tower with a blank face, a small bell, a glowing lantern.

[0-4.5s] Pu jumps up, spreads her arms, points far away and then at Big Sister's heart, and holds up two paws, beaming.
[4.5-10s] she hops into Big Sister's lap.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 49번 · 18쪽 (8초)

- 채빈이는 너무 기뻐서 눈물이 찔끔 났어요. 푸언니가 톡톡 닦아 주었어요.<br>Chaebin was so happy that she had a little tear in her eye. Pu Unni wiped it away.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L20_집앞계단`

```text
8-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: quilted steps in front of Pu's house, a clock tower with a blank face, a small bell, a glowing lantern.

[0-4s] Close-up: Big Sister laughs, a tiny happy tear in the corner of her eye.
[4-8s] Pu stands on tiptoe and dries it with soft pats, and they touch foreheads.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 50번 · 19쪽 (11초)

- 푸언니 엄마가 푸언니 발에 노란 단추를 달아 주며 말했어요. "놀러 오고 싶을 때 꾹 눌러 봐. 언제든 길이 열릴 거야!"<br>Pu Unni’s mom put a yellow button on Pu Unni’s foot and said, “Push it when you want to visit. The road will always open!”

올릴 그림(순서대로): `시트_C3_푸언니` → `시트_C4_엄마아빠` → `L6_푸언니집앞`

```text
11-second animated film sequence, 2 shots, 16:9.
@Image1 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image2 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image3 place: the front yard of Pu's patchwork house at night: heart window door, glowing lantern, button flowers, quilt path.

[0-5s] Close-up: Mom Bear's paws finish the last stitch of a shiny yellow button on the sole of Pu's right foot.
[5-11s] Pu wiggles the foot, presses the button and it glows once.

A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 51번 · 19쪽 (10초)

- 푸언니 엄마는 채빈이와 채은이도 꼭 안고 말했어요. "또 놀러 오렴. 별빵을 잔뜩 구워 놓을게!"<br>She hugged Chaebin and Chae-eun, too. She said, “Come again! I will make lots of star bread!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C4_엄마아빠` → `L6_푸언니집앞`

```text
10-second animated film sequence, 1 shot, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image4 place: the front yard of Pu's patchwork house at night: heart window door, glowing lantern, button flowers, quilt path.

[0-10s] Mom Bear opens her arms wide; Big Sister and Little Sister run in and she lifts both off the ground in a hug.

Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 52번 · 19쪽 (11초)

- 채빈이가 대답했어요. "네! 푸언니랑 또 올게요!"<br>Chaebin said, “Yes! We will come again with Pu Unni!”
- 채은이도 대답했어요. "저는 별빵 열 개 먹을래요!"<br>Chae-eun said, “I want ten pieces of star bread!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `시트_C4_엄마아빠` → `L6_푸언니집앞`

```text
11-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image4 Dad Bear: big yellow cloth bear, round glasses, brown knitted vest, slightly taller than Big Sister.
@Image5 place: the front yard of Pu's patchwork house at night: heart window door, glowing lantern, button flowers, quilt path.

[0-5.5s] Medium shot: Big Sister takes Pu's paw, nods and promises with a bright smile.
[5.5-11s] Little Sister pushes in front, stretches out all ten fingers and hops; Dad Bear and Mom Bear burst out laughing.

A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 53번 · 20쪽 (14초)

- 이불 길을 걷다가, 푸언니가 뒤를 돌아보았어요.<br>On the blanket road, Pu Unni looked back.
- 엄마 아빠가 웃으며 손을 흔들고 있었어요.<br>Mom and Dad were smiling and waving.
- 푸언니도 손을 흔들며 외쳤어요. "또 올게요!"<br>Pu Unni waved, too. She shouted, “See you soon!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `시트_C4_엄마아빠` → `L21_이불길`

```text
14-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image4 Dad Bear: big yellow cloth bear, round glasses, brown knitted vest, slightly taller than Big Sister.
@Image5 place: a road made of the navy star blanket, winding above the clouds, the tiny glowing village far away.

[0-4.5s] Tracking shot from behind on the star road above the clouds: Big Sister, Pu and Little Sister walk hand in hand, then Pu slows and looks back.
[4.5-9s] Her point of view: far away at the end of the road tiny Mom Bear and Dad Bear wave in front of the glowing village.
[9-14s] Pu runs a few steps back, jumps and waves both arms high, calling.

A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 54번 · 20쪽 (13초)

- 엄마 아빠도 크게 대답했어요. "그래, 또 만나자!"<br>Mom and Dad shouted, “Yes! See you soon!”
- 노란 등불은 작아지고, 또 작아지더니<br>The yellow lantern got smaller and smaller.
- 밤하늘의 별이 되어 반짝반짝 인사했어요.<br>Then it was a star. Twinkle, twinkle, good night!

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `시트_C4_엄마아빠` → `L21_이불길`

```text
13-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 Mom Bear: big yellow cloth bear, white apron, slightly taller than Big Sister.
@Image4 Dad Bear: big yellow cloth bear, round glasses, brown knitted vest, slightly taller than Big Sister.
@Image5 place: a road made of the navy star blanket, winding above the clouds, the tiny glowing village far away.

[0-5.5s] Long shot: Dad Bear lifts Mom Bear up so she can wave higher, both calling back.
[5.5-9s] The camera pulls away and up: the village shrinks to one golden point of light.
[9-13s] The point of light floats up into the night sky and becomes a twinkling yellow star; Big Sister, Little Sister and Pu sit side by side, seen from behind, watching it.

A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 55번 · 21쪽 (11초)

- 아침이에요. 푸언니는 다시 방긋 웃는 인형이 되었어요.<br>It was morning. Pu Unni was a smiling doll again.
- 채빈이가 눈을 비비며 말했어요. "꿈이었나?"<br>Chaebin rubbed her eyes and said, “Was it a dream?”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L22_아이방_아침`

```text
11-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: the sisters' real bedroom in fresh morning sunlight, navy star blanket.

[0-5.5s] Sunlight slides across the star blanket to Pu, lying still between the two sleeping sisters with her stitched smile.
[5.5-11s] Big Sister sits up with messy hair, rubs her eyes, looks under the blanket and finds only the bed sheet.

Pu is only a cloth toy in this clip: she never moves, blinks or changes expression by herself.
A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 56번 · 21쪽 (14초)

- 채은이가 소리쳤어요. "언니, 푸언니 발 좀 봐!" 노란 단추가 반짝였어요.<br>Chae-eun shouted, “Look at Pu Unni’s foot!” The yellow button was shining.
- 채빈이가 푸언니를 채은이에게 안겨 주며 말했어요. "오늘은 네가 안아."<br>Chaebin gave Pu Unni to Chae-eun and said, “You can hug her today.”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L22_아이방_아침`

```text
14-second animated film sequence, 3 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the sisters' real bedroom in fresh morning sunlight, navy star blanket.

[0-3.5s] Little Sister jumps up, grabs Pu's right foot and holds it up.
[3.5-7.5s] Close-up: the yellow button flashes in the sun.
[7.5-14s] Big Sister looks at Pu, then at her sister, and gently puts Pu into Little Sister's arms.

Pu is only a cloth toy in this clip: she never moves, blinks or changes expression by herself.
A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 57번 · 21쪽 (12초)

- 채은이가 깜짝 놀라 물었어요. "진짜? 언니 거잖아."<br>Chae-eun was surprised. She asked, “Really? But isn’t she yours?”
- 채빈이가 웃으며 말했어요. "아니야. 이제 우리 푸언니야."<br>Chaebin smiled and said, “No. She is ours now.”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L22_아이방_아침`

```text
12-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the sisters' real bedroom in fresh morning sunlight, navy star blanket.

[0-5.5s] Close-up: Little Sister freezes, looks at Pu, then up at her sister with big eyes.
[5.5-12s] Big Sister puts an arm around her; Little Sister hugs Pu, and the sisters fall back laughing onto the pillows.

Pu is only a cloth toy in this clip: she never moves, blinks or changes expression by herself.
A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 58번 · 22쪽 (11초)

- 그날 밤, 채빈이가 창밖의 노란 별을 보며 말했어요. "푸언니 엄마, 안녕히 주무세요. 또 놀러 갈게요!"<br>That night, Chaebin looked at the yellow star and said, “Good night, Pu Unni’s mom. See you soon!”

올릴 그림(순서대로): `시트_C1_언니` → `시트_C3_푸언니` → `L23_밤창가`

```text
11-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image3 place: the bedroom window at night, one bright yellow star in the sky.

[0-5.5s] From outside the window, slowly moving in: Big Sister leans on the sill beside Pu and talks to one yellow star.
[5.5-11s] the star twinkles back.

Pu is only a cloth toy in this clip: she never moves, blinks or changes expression by herself.
A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 59번 · 22쪽 (15초)

- 그때, 채은이의 주머니에서 파란 단추가 깜빡, 깜빡!<br>Then the blue button in Chae-eun’s pocket went blink, blink!
- 채은이가 말했어요. "나 기억나! 파랑이네 집만 깜깜했어. 언니, 파랑이가 우리를 부르나 봐. 가자!"<br>Chae-eun said, “I remember! Only Blue’s house was dark. I think Blue is calling us. Let’s go!”

올릴 그림(순서대로): `시트_C2_동생` → `L23_밤창가`

```text
15-second animated film sequence, 3 shots, 16:9.
@Image1 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image2 place: the bedroom window at night, one bright yellow star in the sky.

[0-4.5s] Close-up: soft blue light blinks twice through the cloth of Little Sister's pocket and lights up her chin.
[4.5-10s] Little Sister pulls out the glowing blue button and gasps, remembering.
[10-15s] she waves it, points at the sky and tugs her sister toward the bed.

Pu is only a cloth toy in this clip: she never moves, blinks or changes expression by herself.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```

## 60번 · 22쪽 (9초)

- 채빈이는 조금 무서웠지만, 채은이 손을 꼭 잡았어요.<br>Chaebin was a little scared. But she held Chae-eun’s hand.
- 푸언니가 한쪽 눈을 찡긋했어요.<br>Pu Unni winked.

올릴 그림(순서대로): `시트_C1_언니` → `시트_C2_동생` → `시트_C3_푸언니` → `L23_밤창가`

```text
9-second animated film sequence, 2 shots, 16:9.
@Image1 Big Sister: tallest child, two braids into low pigtails, pink star pajamas, white socks.
@Image2 Little Sister: a head shorter, short black hair with one tiny top ponytail, pale yellow pajamas with a front pocket, white socks.
@Image3 Pu: small yellow cloth bear, pink headband, green leaf collar, pink dress, half of Little Sister's height.
@Image4 place: the bedroom window at night, one bright yellow star in the sky.

[0-5.5s] Close-up: Big Sister hesitates, bites her lip, then takes Little Sister's hand and squeezes it.
[5.5-9s] The sisters look at the button in the background while the camera pushes in on Pu on the sill: her head turns to us, she winks one eye, and the picture fades to dark.

Pu is only a cloth toy until the final wink: she never moves, blinks or changes expression by herself.
A cookie-sized yellow button is sewn on the sole of Pu's right foot only.
Characters must match their sheets exactly in every shot: same face, hair, outfit, colors and size. Use the place image only for materials, colors and mood; do not copy its composition, poses or figures. Build new camera angles. Exactly one of each named character.
Style: a fully animated hand-painted feature film, with the soft colored-pencil, felt and yarn texture of the reference sheets. Real character acting: whole bodies move with weight, anticipation, follow-through and lively expressions; lips move naturally when they talk or sing. Hair, cloth and light react. Moving camera, depth and parallax, warm film lighting.
No spoken voices, no music, no on-screen text; only soft natural sound effects.
```
