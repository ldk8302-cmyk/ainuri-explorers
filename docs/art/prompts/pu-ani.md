# 🎬 「푸언니 마을의 노란 등불」 애니메이션 만들기 — 그림 · 본문 · 프롬프트

> 회색 칸 오른쪽 위의 복사 단추를 누르면 프롬프트가 통째로 복사돼요. 프롬프트는 영어가 잘 통해서 영어로 썼고, 한글 본문은 그 위에 있어요.

- 그림 63장(표지 포함) · 영상 조각 83개 · 한국어 녹음에 맞춘 전체 길이 약 10분 59초
- 새로 그리지 않고 **책 그림을 첫 화면으로 올려 움직이게 하는 방식**(image to video)이에요. 그래야 얼굴 · 옷이 책과 똑같아요.

## 만드는 순서
1. 영상 AI에서 **이미지 → 영상(Image to Video)** 을 골라요.
2. 그 장면의 그림을 **첫 화면(시작 프레임)** 으로 올리고, 회색 칸의 프롬프트를 붙여 넣어요.
3. 비율은 **원본(4:3)**, 길이는 장면에 적힌 초로. AI가 만드는 **소리는 꺼요**(책 녹음을 써요).
4. "이어서" 프롬프트가 있는 장면은, 첫 조각의 **마지막 화면을 저장해 다시 첫 화면으로** 올려 만들어요.
5. 조각을 순서대로 잇고 같은 번호의 녹음을 얹어요. 영상이 조금 짧으면 살짝 느리게, 길면 끝을 잘라요. (초는 한국어 기준이에요. 영어 녹음은 몇 장면이 더 길어서 영상을 더 느리게 해야 해요.)

## 제외할 것 (Negative prompt 칸이 있으면 모든 장면에 똑같이)
```text
extra people, extra bears, extra arms, extra fingers, extra legs, morphing face, changed clothes, changed hairstyle, characters growing or shrinking, text, letters, subtitles, logo, watermark, photorealistic, 3D plastic look, fast motion, flicker, scary mood, honey pot, red shirt on the small yellow bear
```

## 꼭 봐요
- 비율에 4:3이나 "원본 유지"가 없는 AI는 머리와 발이 잘릴 수 있어요. 결제하기 전에 확인해요.
- **아이들 보호**: 두 아이 이름은 프롬프트에 넣지 않았어요(Big Sister · Little Sister). 실제 사진은 올리지 말고, 이름이 나오는 녹음은 영상 AI가 아니라 편집할 때만 얹어요. "공개 갤러리"와 "학습에 쓰기"는 꺼요.
- **01 → 14 → 45번을 먼저 시험**해 보고(조용한 장면 · 여럿이 있는 장면 · 빛이 터지는 장면) 마음에 들면 나머지를 만들어요.
- 만든 조각마다 얼굴이 바뀌지 않는지 · 손과 팔 수 · 곰의 수 · 푸언니 크기를 봐요. 이상하면 같은 프롬프트로 다시 만들어요.
- 1쪽 · 회상 장면 · 21쪽 · 60번의 푸언니는 **움직이지 않는 인형**이에요. 움직이면 다시 만들어요.
- 48번에서 **파랑이네 집은 끝까지 깜깜해야** 해요(2탄으로 이어지는 단서).

## 00번 · 표지 (그림: 00_p00.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p00.webp" width="420">

- 푸언니 마을의 노란 등불<br>The Yellow Lantern of Pu Unni’s Village

녹음 3초 → 영상 5초

```text
Seen from behind, Big Sister, the small yellow bear and Little Sister stand hand in hand on the hill. The village lanterns twinkle, cotton clouds drift and thin smoke rises from the chimneys. Very slow push-in. Keep the sky calm for a title.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```


# 1장 · 창문에 온 노란 불빛

## 01번 · 1쪽 (그림: 01_p01b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p01b.webp" width="420">

- 잠잘 시간이에요.<br>It was bedtime.
- 채빈이가 고운 목소리로 노래를 불렀어요. "자장자장, 푸언니."<br>Chaebin sang in a sweet voice, “Sleep, sleep, Pu Unni.”

녹음 9초 → 영상 10초

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Big Sister sings a lullaby: her lips move softly, she slowly rocks the toy bear in her arms and blinks sleepily. The bedside lamp glows warmly. Slow push-in.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 02번 · 1쪽 (그림: 02_p01.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p01.webp" width="420">

- 동생 채은이가 엉덩이춤을 추며 말했어요. "나도! 나도 푸언니 안을래!"<br>Her little sister Chae-eun danced and said, “Me too! I want to hug Pu Unni!”
- 채빈이가 고개를 저었어요. "안 돼. 푸언니는 내 거야."<br>Chaebin shook her head and said, “No. Pu Unni is mine.”

녹음 12초 → 영상 10초 + 5초

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Little Sister, standing on the bed, wiggles her hips in a funny little dance and reaches both hands toward the bear. Big Sister stays seated and hugs the bear. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Big Sister gently shakes her head and turns her shoulder to keep the bear close. Little Sister stops dancing and slowly lowers her arms.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 03번 · 1쪽 (그림: 03_p01c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p01c.webp" width="420">

- 채은이의 입이 삐죽 나왔어요.<br>Chae-eun made a sad face.

녹음 3초 → 영상 5초

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Little Sister in front pouts: her lower lip pushes out, she looks sideways and lets out a small sigh. Big Sister behind keeps hugging the bear. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 04번 · 2쪽 (그림: 04_p02b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p02b.webp" width="420">

- 깜깜한 밤, 창문에 노란 불빛이 깜빡였어요.<br>It was dark. A yellow light blinked at the window.
- 톡톡. 누가 채빈이의 볼을 두드리며 속삭였어요. "채빈아, 자?"<br>Tap, tap. Someone touched Chaebin’s face and said softly, “Chaebin, are you sleeping?”

녹음 11초 → 영상 10초

```text
Dark quiet night. A soft yellow light blinks slowly across the bed from the window. Both sisters sleep, breathing gently. The small yellow bear is alive: it pats Big Sister's cheek twice with its paw and whispers in her ear.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 05번 · 2쪽 (그림: 05_p02.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p02.webp" width="420">

- 채빈이는 눈을 번쩍 떴어요.<br>Chaebin opened her eyes.
- 푸언니가 말을 했어요!<br>Pu Unni was talking!
- 채은이도 벌떡 일어나 소리쳤어요. "언니! 푸언니가 말해!"<br>Chae-eun jumped up and shouted, “Look! Pu Unni can talk!”

녹음 10초 → 영상 10초

```text
Big Sister blinks with wide surprised eyes. The small yellow bear is alive: it waves a paw and talks happily. Little Sister bounces up and points at the bear, her mouth open in delight. The beam of yellow light shimmers.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 06번 · 3쪽 (그림: 06_p03b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p03b.webp" width="420">

- 푸언니가 말했어요. "나, 집에 놀러 갈 거야. 같이 갈래?"<br>Pu Unni said, “I’m going to visit my home. Do you want to come?”
- 채빈이가 물었어요. "집? 여기가 푸언니 집이잖아."<br>Chaebin asked, “Home? Isn’t this your home?”
- 푸언니가 대답했어요. "집이 하나 더 있어. 엄마 아빠가 사는 포근한 마을이야!"<br>Pu Unni said, “I have one more home. My mom and dad live there!”

녹음 20초 → 영상 10초 + 10초

```text
The small yellow bear sits on the blanket and talks cheerfully, moving its paws. Big Sister listens with her chin on her hands and blinks. Little Sister peeks out from under the blanket and smiles. Very slow push-in.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Big Sister tilts her head and asks a question, her lips moving. The bear nods and answers happily, one paw on its heart. Little Sister giggles under the blanket.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 07번 · 3쪽 (그림: 07_p03.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p03.webp" width="420">

- 푸언니에게도 엄마 아빠가 있다니! 채빈이는 한 번도 생각해 본 적이 없었어요.<br>Pu Unni had a mom and dad! Chaebin never knew that.
- 푸언니가 창밖을 보며 말했어요. "오늘은 노란 등불의 밤이야. 신나는 잔치가 열려!"<br>Pu Unni looked out the window and said, “Tonight is Yellow Lantern Night. There is a big party!”

녹음 14초 → 영상 10초 + 5초

```text
Big Sister kneels on the bed and looks at the bear in quiet wonder. The small bear on the window sill gazes at a tiny yellow light far away. The curtain sways and the far light twinkles. Slow push-in toward the window.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
The bear on the window sill lifts one paw toward the far yellow light, excited, and turns its head a little. Big Sister leans forward to look. The far light blinks brighter.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 08번 · 4쪽 (그림: 08_p04b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p04b.webp" width="420">

- 푸언니가 이불을 살짝 들었어요.<br>Pu Unni lifted the blanket.
- 이불 속에 길고 긴 길이 있었어요!<br>There was a long, long road under it!

녹음 6초 → 영상 10초

```text
All three peek into the star-filled blanket: they hold up its edge and lean in, eyes wide with wonder. The golden stars twinkle one after another and light their faces. Slow push-in.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 09번 · 4쪽 (그림: 09_p04.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p04.webp" width="420">

- 채빈이가 뒤로 물러섰어요. "너무 깜깜해. 나 무서워."<br>Chaebin stepped back and said, “It’s too dark. I’m scared.”
- 쏙! 채은이가 먼저 들어가서 외쳤어요. "언니, 빨리 와!"<br>Zip! Chae-eun went in first and shouted, “Come on, hurry up!”

녹음 12초 → 영상 10초 + 5초

```text
Big Sister pulls back a little and holds her hands to her chest, unsure. The bear holds up the edge of the blanket. The stars inside the tunnel twinkle. Camera still.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Little Sister, on hands and knees in the tunnel, looks back with a big smile, calls out, then crawls deeper into the starlight. Big Sister watches from the bed.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 10번 · 4쪽 (그림: 10_p04c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p04c.webp" width="420">

- 엉금엉금, 엉금엉금…… 뿅!<br>They crawled and crawled... and POP!

녹음 4초 → 영상 5초

```text
Little Sister crawls on hands and knees toward the camera, laughing. The bear and Big Sister crawl behind her. The camera glides backward through the tunnel as golden stars stream past.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 11번 · 5쪽 (그림: 11_p05b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p05b.webp" width="420">

- 하늘에는 솜으로 만든 구름이 둥실둥실.<br>The clouds were soft cotton.
- 나무에는 털실 잎이 복슬복슬.<br>The trees had fluffy yarn leaves.
- 풀밭에는 단추 꽃이 알록달록.<br>The flowers were colorful buttons.

녹음 12초 → 영상 10초 + 5초

```text
The fluffy cotton cloud drifts slowly and bobs under Big Sister's fingertips. Little Sister bends down and smells a button flower. The small bear bounces happily with open arms.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Yarn leaves and button flowers sway in a light breeze. Little Sister gently touches the flower petals. Big Sister looks around in wonder. Slow pan to the right.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 12번 · 5쪽 (그림: 12_p05.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p05.webp" width="420">

- 집집마다 창가에 노란 등불이 켜져 있었어요.<br>There was a yellow lantern in every window.
- 채은이가 손가락으로 가리켰어요. "우아……. 언니, 저기 봐!"<br>Chae-eun pointed and said, “Wow... Look over there!”

녹음 10초 → 영상 10초

```text
Lanterns in the windows of the cloth village glow and flicker softly. Little Sister points at the village, her mouth open in amazement. Big Sister looks from house to house. Cotton clouds drift. Slow wide push-in.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 13번 · 5쪽 (그림: 13_p05c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p05c.webp" width="420">

- 마을 사람들이 모두 푸언니를 닮았어요!<br>Everyone looked like Pu Unni!

녹음 3초 → 영상 5초

```text
The village bears wave hello and smile. The small yellow bear skips a few steps along the stone path. The two sisters look around in surprise. Slow push-in.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```


# 2장 · 모두 푸언니를 닮은 마을

## 14번 · 6쪽 (그림: 14_p06.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p06.webp" width="420">

- 채은이가 달려가 누군가를 와락 안았어요. "푸언니!"<br>Chae-eun ran and hugged someone. She said, “Pu Unni!”
- 할아버지 곰이 웃었어요. "허허, 나는 할아버지란다."<br>A grandpa bear laughed and said, “Ho ho! I’m a grandpa.”

녹음 10초 → 영상 10초

```text
Little Sister hugs the grandpa bear tightly and rubs her cheek on him with her eyes closed. The grandpa bear chuckles, his shoulders shaking. The baker bear holds his belly and laughs. Big Sister giggles. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 15번 · 6쪽 (그림: 15_p06b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p06b.webp" width="420">

- 채은이가 옆 사람을 안았어요. "그럼, 푸언니!"<br>Chae-eun hugged the next one and said, “Then you are Pu Unni!”
- 그 사람이 깜짝 놀랐어요. "나는 빵집 아저씨야!"<br>He was surprised and said, “No, I’m the baker!”

녹음 9초 → 영상 10초

```text
Little Sister hugs the baker bear around the waist. He throws up his arms in surprise and a little puff of flour floats in the air. Big Sister laughs with a hand on her forehead. The small yellow bear hops.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 16번 · 6쪽 (그림: 16_p06c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p06c.webp" width="420">

- 채은이가 이번에는 작은 곰을 안았어요. "그럼 진짜 푸언니!"<br>Chae-eun hugged a little bear and said, “Then YOU are Pu Unni!”
- 작은 곰이 울었어요. "응애!" 앗, 아기였어요! 모두 배를 잡고 웃었어요.<br>The little bear cried, “Waah!” Oops, it was a baby! Everyone laughed and laughed.

녹음 14초 → 영상 10초 + 5초

```text
Little Sister holds the baby bear, which opens its mouth wide and cries. Her eyes grow round with surprise and she holds it carefully. Camera still.
Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Everyone bursts out laughing: Big Sister bends over holding her belly, the grandpa bear and the baker bear shake with laughter. Little Sister gently rocks the baby bear.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 17번 · 7쪽 (그림: 17_p07b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p07b.webp" width="420">

- 저 멀리서 누가 두 팔을 벌리고 뛰어오며 외쳤어요. "우리 아가!"<br>Someone ran to them with open arms and shouted, “My baby!”
- 푸언니도 달려가며 외쳤어요. "엄마! 아빠!"<br>Pu Unni ran, too. She shouted, “Mom! Dad!”

녹음 11초 → 영상 10초

```text
Seen from behind the two sisters: the mom bear runs toward the camera along the glowing path with open arms, the dad bear follows holding his glasses. The small yellow bear runs away from the camera toward them. The sisters stand and watch.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 18번 · 7쪽 (그림: 18_p07.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p07.webp" width="420">

- 푸언니는 엄마 품에 폭 안겼어요.<br>Pu Unni jumped into her mom’s arms.

녹음 3초 → 영상 5초

```text
The mom bear hugs the small yellow bear tightly and sways from side to side, eyes closed. The dad bear wipes a happy tear under his glasses. The two sisters watch with soft smiles. Slow push-in.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 19번 · 7쪽 (그림: 19_p07c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p07c.webp" width="420">

- 채은이가 고개를 갸웃했어요. "언니, 푸언니가 아기야?"<br>Chae-eun asked, “Is Pu Unni a baby?”
- 채빈이가 웃으며 말했어요. "응. 엄마한테는 아기인가 봐."<br>Chaebin smiled and said, “Yes. I think she is her mom’s baby.”

녹음 11초 → 영상 10초

```text
Little Sister whispers a question into Big Sister's ear behind her hand. Big Sister smiles and nods. Behind them the mom bear keeps hugging the small bear. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 20번 · 8쪽 (그림: 20_p08b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p08b.webp" width="420">

- 푸언니의 친구 콩이와 몽이도 왔어요. 콩이가 말했어요. "베개 언덕에서 놀자!"<br>Pu Unni’s friends, Kongi and Mongi, came too. Kongi said, “Let’s play on Pillow Hill!”
- 사과 모자를 쓴 친구 사과푸도 깡충깡충 뛰어왔어요.<br>Apple Pu came hopping, too. She had an apple hat!
- 채은이가 먼저 달려가며 외쳤어요. "내가 일등!"<br>Chae-eun ran ahead and shouted, “Me first!”

녹음 18초 → 영상 10초 + 10초

```text
The three small bears, the bear in the red apple hat and Big Sister run and hop across the grass toward Pillow Hill, bouncing lightly. Lamplight flickers. The camera follows slowly to the right.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Little Sister runs ahead of everyone with one arm raised, laughing. The small bears hop after her. The camera follows slowly to the right.
Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 21번 · 8쪽 (그림: 21_p08.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p08.webp" width="420">

- 데굴데굴, 콩! 채은이가 머리를 문지르며 웃었어요. "아야! 헤헤, 괜찮아."<br>Roll, roll, bump! Chae-eun laughed and said, “Ouch! Hee hee, I’m OK.”
- 채은이가 금세 일어나 말했어요. "이제 그만할래. 어? 이게 뭐지?"<br>Soon Chae-eun got up and said, “I’m done now. Oh? What’s this?”

녹음 15초 → 영상 10초 + 5초

```text
Big Sister and the three small bears slide gently down the soft pillow hill, giggling, and the pillows squish and bounce. Little Sister sits on the grass, rubs her head and laughs.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Little Sister looks curiously at the big blue button in her raised hand and turns it slowly. The small bears wave their paws on the pillows.
Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 22번 · 8쪽 (그림: 22_p08c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p08c.webp" width="420">

- 풀밭에 파란 단추가 떨어져 있었어요. 쿠키만큼 커요!<br>There was a blue button on the grass. It was as big as a cookie!
- 채은이는 단추를 잠옷 주머니에 쏙 넣었어요.<br>Chae-eun put it in her pajama pocket.

녹음 10초 → 영상 10초

```text
Little Sister looks at the big blue button with sparkling eyes, turns it in her hand, then slips it into the front pocket of her yellow pajamas and pats the pocket. Slow push-in.
Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 23번 · 9쪽 (그림: 23_p09.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p09.webp" width="420">

- 저녁 식탁에 따끈따끈한 별빵과 보라색 수프가 나왔어요.<br>They had warm star bread and purple soup for dinner.
- 채빈이가 활짝 웃었어요. "와, 빵이다!" 하지만 처음 보는 수프는 보기만 했어요.<br>Chaebin smiled and said, “Yay, bread!” But the soup was new to her. She just looked at it.
- 채은이는 수프를 세 그릇째 먹으며 말했어요. "냠냠! 더 주세요!"<br>Chae-eun had her third bowl of soup. She said, “Yum! More, please!”

녹음 19초 → 영상 10초 + 10초

```text
Steam rises from the star-shaped bread and the purple soup. Big Sister holds her bread and looks down at the soup, unsure. The mom bear and dad bear smile. The lamp flame flickers. Camera still.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Little Sister happily eats purple soup with a spoon and looks up for more. The small bear on its little chair swings its feet. The mom bear and dad bear nod warmly.
Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 24번 · 9쪽 (그림: 24_p09b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p09b.webp" width="420">

- 푸언니가 작은 의자를 보고 외쳤어요. "내 의자다! 그대로 있네!"<br>Pu Unni saw a little chair and shouted, “My chair! It’s still here!”
- 의자는 먼지 하나 없이 반짝반짝했어요.<br>The chair was so clean and shiny.
- 푸언니 아빠가 웃으며 말했어요. "우리 아가가 온다고 해서, 반짝반짝 닦아 놓았지!"<br>Pu Unni’s dad smiled and said, “You were coming, so I made it shine!”

녹음 18초 → 영상 10초 + 10초

```text
The small yellow bear hugs its little wooden chair and rubs its cheek on it, eyes closed. Firelight dances on the walls. Big Sister watches with a hand on her heart. Slow push-in.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
The kneeling dad bear smiles proudly and talks, the cleaning cloth in his paws. The mom bear pats his shoulder. The small bear on its chair opens its eyes and smiles.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 25번 · 10쪽 (그림: 25_p10.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p10.webp" width="420">

- 채빈이가 창가를 보며 물었어요. "이 등불은 왜 켜 놓은 거예요?"<br>Chaebin looked at the window and asked, “Why is this lantern on?”
- 푸언니 엄마가 대답했어요. "오늘은 신나는 잔칫날이거든!"<br>Pu Unni’s mom said, “It’s a party day!”
- "노란 등불은 '어서 와, 사랑해!' 하는 인사란다.”<br>“A yellow lantern says, ‘Welcome! I love you!’”

녹음 16초 → 영상 10초 + 5초

```text
Big Sister looks at the glowing lantern on the window sill and asks a question. The mom bear, holding the lantern, turns her head to her and answers kindly. The lantern flame breathes softly. Camera still.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
The mom bear and Big Sister look at the lantern together. The village windows outside twinkle. One house in the middle stays completely dark. Slow push-in to the lantern.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 26번 · 10쪽 (그림: 26_p10b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p10b.webp" width="420">

- 그런데 앞집 창문만 깜깜했어요.<br>But one house was dark.
- 푸언니 엄마가 말했어요. "저긴 파랑이네 집이야. 파랑이는 신나는 여행 중이란다."<br>Pu Unni’s mom said, “That is Blue’s house. Blue is on a fun trip.”

녹음 11초 → 영상 10초

```text
The mom bear puts an arm around Big Sister and they look out at the village. All windows twinkle except one house, which stays completely dark. Slow push-in through the window toward the dark house.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```


# 3장 · 깜깜바람이 부는 밤

## 27번 · 11쪽 (그림: 27_p11b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p11b.webp" width="420">

- 밤이 되자, 언덕에서 잔치가 열렸어요.<br>At night, there was a party on the hill.
- 채은이는 제일 신나게 춤을 추었어요.<br>Chae-eun was the best dancer.

녹음 8초 → 영상 10초

```text
A happy night party: Little Sister dances in the middle with her arms up, the small bears hop around her, the bigger bears and Big Sister clap to the beat. Paper lanterns sway on their strings.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 28번 · 11쪽 (그림: 28_p11c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p11c.webp" width="420">

- 채빈이는 용기 내어 보라색 수프를 한 입 먹고 말했어요. "어? 맛있다!"<br>Chaebin was brave. She tried the purple soup and said, “Oh? It’s good!”
- 사과푸가 웃으며 말했어요. "사실 이건 달콤한 꿀이었어! 푸언니가 제일 좋아하는 꿀!"<br>Apple Pu laughed and said, “It was sweet honey! Pu Unni loves honey!”

녹음 14초 → 영상 10초 + 5초

```text
Big Sister carefully lifts the spoon of purple soup and tastes it. Her eyes grow bright and she smiles. The small bear beside her drinks from its bowl. Camera still.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
The bear in the red apple hat giggles and tells a secret, a paw beside its mouth. The small bear laughs. Big Sister laughs too, holding her spoon.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 29번 · 11쪽 (그림: 29_p11.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p11.webp" width="420">

- 그때, 푸언니 엄마가 웃으며 말했어요. "다 같이 노니까 정말 좋다!"<br>Then Pu Unni’s mom smiled and said, “It’s so fun to play together!”
- 채빈이는 푸언니를 가만히 바라보았어요.<br>Chaebin looked at Pu Unni.
- 채빈이는 속으로 생각했어요. '푸언니는 우리 집도 좋아할까?'<br>Chaebin thought, “Does Pu Unni like my home, too?”

녹음 17초 → 영상 10초 + 10초

```text
In the background Little Sister and the bears dance in a circle, holding hands. The mom bear laughs with her paws on the small bear's shoulders. Big Sister in front watches, holding her soup bowl. Lanterns sway.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Focus slowly moves to Big Sister's face in front. She blinks and gazes quietly at the small bear with a soft, wondering smile. The dance goes on softly behind her.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 30번 · 12쪽 (그림: 30_p12b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p12b.webp" width="420">

- 그때였어요. 휘이이이잉!<br>Then it came. WHOOOOSH!
- 콩이가 소리쳤어요. "깜깜바람이다!"<br>Kongi shouted, “It’s the Dark Wind!”

녹음 7초 → 영상 10초

```text
A big swirl of dark blue wind turns in the sky. Hair, scarves, tablecloth and lantern strings blow hard to one side. The small bear in the green cap points up. The sisters hold each other. Exciting, not scary.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 31번 · 12쪽 (그림: 31_p12.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p12.webp" width="420">

- 후! 후! 후! 등불이 하나씩 꺼졌어요.<br>Puff! Puff! Puff! The lanterns went out one by one.
- 푸언니 아빠가 외쳤어요. "이런! 등불이 꺼지면 길이 숨어 버려!"<br>Pu Unni’s dad shouted, “Oh no! When the lanterns go out, the road hides!”

녹음 11초 → 영상 10초

```text
The lanterns on the string go out one by one from right to left, each leaving a thin curl of smoke. The dad bear raises both arms and calls out. The sisters hug each other as the wind blows their hair.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 32번 · 12쪽 (그림: 32_p12c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p12c.webp" width="420">

- 이불 길이 꼭꼭 숨어 버렸어요.<br>The blanket road was hiding.
- 채은이가 말했어요. "언니, 깜깜해." 채빈이가 꼭 안아 주었어요. "괜찮아. 언니 여기 있어."<br>Chae-eun said, “It’s dark.” Chaebin hugged her and said, “It’s OK. I’m here.”

녹음 13초 → 영상 10초 + 5초

```text
Dark night after the wind. Little Sister leans on Big Sister and looks up at her. The small bear holds on to Little Sister. The dark lanterns above swing slowly. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Big Sister gently strokes Little Sister's back and speaks to comfort her. Little Sister calms down and leans closer. A little moonlight brightens their faces. Slow push-in.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 33번 · 13쪽 (그림: 33_p13b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p13b.webp" width="420">

- 푸언니가 말했어요. "언덕 꼭대기의 큰 등불을 켜야 해!"<br>Pu Unni said, “We must light the big lantern on top of the hill!”
- 콩이가 용감하게 달려갔어요. 그런데, 휘잉!<br>Kongi ran up the hill. But, whoosh!

녹음 10초 → 영상 10초

```text
The small yellow bear in the pink dress points up at the big unlit lantern on top of the hill. The small bear in the green cap starts to run up the hill and a gust of wind blows its fur. The sisters look up.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 34번 · 13쪽 (그림: 34_p13.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p13.webp" width="420">

- 콩이가 데굴데굴 굴러 내려오며 외쳤어요. "으아아! 우리는 솜이라서 날아가!"<br>Kongi rolled all the way down and shouted, “Aaah! We are cotton! We fly away!”
- 채빈이는 깜깜한 언덕을 올려다보았어요. 가슴이 콩닥콩닥 뛰었어요.<br>Chaebin looked up at the dark hill. Her heart went thump, thump.

녹음 15초 → 영상 10초 + 5초

```text
A gust of wind blows and the small bear on the slope rolls down the hill, soft and light like a ball of cotton, unhurt and funny. Big Sister watches, holding her bear. Leaves fly past.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Big Sister looks up at the dark hill and takes a deep breath, holding her bear close. Grass bends in the wind and clouds drift past the moon. Slow tilt up to the unlit lantern.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 35번 · 13쪽 (그림: 35_p13c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p13c.webp" width="420">

- 채빈이가 푸언니를 꼭 안고 말했어요. "좋아, 내가 갈게!"<br>Chaebin hugged Pu Unni and said, “OK. I will go!”

녹음 5초 → 영상 5초

```text
Big Sister hugs the small bear, looks up at the hill and takes a deep breath. Her worried face slowly becomes brave and she nods. Wind blows her hair. Slow push-in to her face.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 36번 · 14쪽 (그림: 36_p14.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p14.webp" width="420">

- 채은이가 씩씩하게 언니 손을 잡았어요. "나도 갈래!"<br>Brave Chae-eun held her sister’s hand and said, “I’ll go, too!”
- 한 발, 또 한 발. 바람이 쌩쌩 불었어요.<br>One step. Then one more step. The wind was so strong.

녹음 9초 → 영상 10초

```text
Hand in hand, the two sisters walk up the hill path step by step, leaning into the wind. Their hair and pajamas flutter. White ribbons of wind stream past. The camera follows slowly.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 37번 · 14쪽 (그림: 37_p14b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p14b.webp" width="420">

- 채은이가 털썩 주저앉았어요. "힘들어. 그만할래."<br>Chae-eun sat down and said, “It’s hard. I’m done.”

녹음 5초 → 영상 5초

```text
Little Sister sits on the path, tired, and lets out a sigh. Big Sister bends down with the bear in one arm and reaches out her hand to her. Wind ribbons stream past. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 38번 · 14쪽 (그림: 38_p14c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p14c.webp" width="420">

- 채빈이가 말했어요. "그럼 노래하면서 갈까?" 채빈이가 노래하자, 채은이 엉덩이가 씰룩씰룩!<br>Chaebin said, “Let’s sing and walk!” Chaebin sang, and Chae-eun danced. Wiggle, wiggle!

녹음 8초 → 영상 10초

```text
Big Sister sings, her lips moving, and sways with the bear in her arms. Little Sister wiggles her hips and dances happily with her arms up in the circle of moonlight. The wind grows calmer.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 39번 · 14쪽 (그림: 39_p14d.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p14d.webp" width="420">

- 푸언니가 속삭였어요. "채빈아, 무서우면 나를 꼭 안아. 늘 그랬잖아."<br>Pu Unni said softly, “Chaebin, hug me when you are scared. You always do.”
- 채빈이는 푸언니를 꼭 안고, 채은이와 끝까지 올라갔어요.<br>Chaebin hugged her, and they went all the way up.

녹음 12초 → 영상 10초 + 5초

```text
The small bear in Big Sister's arms whispers to her. She hugs it more tightly while they walk. Little Sister holds her hand. The wind blows their hair. Slow push-in.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
The two sisters climb the last few steps to the huge unlit lantern on the hilltop, pulling each other by the hand. The camera slowly rises to show how big the lantern is.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 40번 · 15쪽 (그림: 40_p15b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p15b.webp" width="420">

- 채빈이가 물었어요. "성냥이 없는데 어떻게 켜?"<br>Chaebin asked, “We have no fire. How can we light it?”
- 푸언니가 대답했어요. "사랑하는 마음으로 켜는 거야. 좋았던 일을 생각해 봐!"<br>Pu Unni said, “We light it with love. Think of a happy time!”

녹음 12초 → 영상 10초

```text
Little Sister looks into the round dark hole of the huge cloth lantern. Big Sister touches the lantern and asks a question. The small bear in her arm looks up and answers softly. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 41번 · 15쪽 (그림: 41_p15c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p15c.webp" width="420">

- 채빈이는 눈을 감고 말했어요. "어린이집에 처음 간 날, 조금 떨렸어."<br>Chaebin closed her eyes and said, “On my first day of school, I was a little scared.”
- "그런데 푸언니를 꼭 안으니까, 금방 웃음이 났어.”<br>“But I hugged Pu Unni, and soon I smiled.”

녹음 11초 → 영상 10초

```text
A soft, bright memory with faded white edges: Big Sister sits on the rug, a little nervous, then hugs the small bear closely, and a gentle smile grows on her face. Sunlight moves on the floor. The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Slow push-in.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 42번 · 15쪽 (그림: 42_p15.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p15.webp" width="420">

- 반짝! 작은 불빛이 켜졌어요.<br>Blink! A little light came on.
- 하지만 아직 아주 작았어요.<br>But it was still very small.

녹음 7초 → 영상 10초

```text
Dark hilltop. Big Sister keeps her eyes closed and hugs the small bear. Inside the big dark lantern one tiny golden spark appears and glows softly, staying very small. Slow push-in toward the spark.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 43번 · 16쪽 (그림: 43_p16b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p16b.webp" width="420">

- 채은이가 작게 말했어요. "나도 있어. 푸언니랑 놀 때 말했어. 우리 언니가 최고라고.”<br>Chae-eun said softly, “I have one, too. When I played with Pu Unni, I said, ‘My sister is the best!’”

녹음 7초 → 영상 10초

```text
A soft, bright memory with faded white edges: Little Sister hugs the small bear on the floor and tells it a happy secret, her lips moving, rocking from side to side. Sunlight glows. The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Camera still.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 44번 · 16쪽 (그림: 44_p16c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p16c.webp" width="420">

- 채빈이의 눈이 동그래졌어요.<br>Chaebin’s eyes got big.

녹음 3초 → 영상 5초

```text
The tiny golden light between them flickers. Big Sister looks at Little Sister and her eyes slowly grow wide, touched and surprised. The small bear smiles up at them. Slow push-in.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 45번 · 16쪽 (그림: 45_p16.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p16.webp" width="420">

- 채빈이는 채은이와 푸언니를 함께 꼭 안고, 자장노래를 불렀어요.<br>She hugged Chae-eun and Pu Unni together and sang a bedtime song.
- 화아아악! 큰 등불이 환하게 켜졌어요!<br>FLASH! The big lantern was bright again!

녹음 10초 → 영상 10초

```text
Big Sister hugs Little Sister and the small bear, eyes closed, singing softly and rocking them. Behind them the big lantern grows brighter and brighter until warm golden rays spread everywhere and sparks float up.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```


# 4장 · 집이 두 개라서 좋아

## 46번 · 17쪽 (그림: 46_p17b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p17b.webp" width="420">

- 푸언니 할머니가 하늘을 보며 외쳤어요. "사랑한다, 우리 손녀!" 반짝!<br>Pu Unni’s grandma looked up and shouted, “I love you, my sweet girl!” Blink!
- 몽이도 외쳤어요. "네가 최고야, 내 친구야!" 반짝!<br>Mongi shouted, too, “You are the best, my friend!” Blink!

녹음 15초 → 영상 10초 + 5초

```text
The grandma bear in the pink shawl looks up at the sky and calls out with her paws beside her mouth. The big lantern beside her glows brighter. Golden sparks rise over the roofs.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
The small bear with the purple ribbon raises both arms and cheers. The lantern beside it lights up in a burst of golden sparks. More windows down the street light up one by one.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 47번 · 17쪽 (그림: 47_p17.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p17.webp" width="420">

- 노란 등불이 모두 켜지고, 이불 길도 다시 나타났어요.<br>All the yellow lanterns came on. The blanket road came back!
- 마을이 밤하늘처럼 반짝였어요.<br>The village was shining like the night sky.

녹음 8초 → 영상 10초

```text
Wide view: lanterns light up all over the village, wave after wave, and the winding road of stars in the sky shines brighter. The small bears cheer and the sisters watch in joy. One small house stays dark.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 48번 · 17쪽 (그림: 48_p17c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p17c.webp" width="420">

- 그런데 파랑이네 등불만 아직 깜깜했어요.<br>But Blue’s lantern was still dark.

녹음 5초 → 영상 5초

```text
Little Sister stands and looks at the one dark house. All the other lanterns glow and twinkle; the dark house stays completely unlit. Slow push-in toward the dark house. Quiet and curious mood.
Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 49번 · 18쪽 (그림: 49_p18b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p18b.webp" width="420">

- 뎅, 뎅. 돌아갈 시간이에요.<br>Ding, dong. It was time to go.
- 채빈이가 발끝을 보며 물었어요. "푸언니, 우리 집도 좋아?"<br>Chaebin looked down and asked, “Pu Unni, do you like my home, too?”

녹음 9초 → 영상 10초

```text
The small bell sways gently. Big Sister looks down at her feet and shyly asks a question, moving one foot. The small bear looks up at her and listens. The lantern glows. Camera still.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 50번 · 18쪽 (그림: 50_p18.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p18.webp" width="420">

- 푸언니가 활짝 웃으며 말했어요. "그럼! 너희 옆도 내 집이야. 나는 집이 두 개야!"<br>Pu Unni smiled and said, “Of course! My home is with you, too. I have two homes!”
- 채빈이는 너무 기뻐서 눈물이 찔끔 났어요. 푸언니가 톡톡 닦아 주었어요.<br>Chaebin was so happy that she had a little tear in her eye. Pu Unni wiped it away.

녹음 17초 → 영상 10초 + 10초

```text
The small bear talks happily to Big Sister, bouncing a little with one paw on her cheek. Big Sister listens and laughs with joy. The lantern glows warmly. Camera still.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Big Sister smiles with a tiny happy tear in the corner of her eye. The small bear pats her cheek softly with its paw and wipes the tear away. Slow push-in.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 51번 · 19쪽 (그림: 51_p19.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p19.webp" width="420">

- 푸언니 엄마가 푸언니 발에 노란 단추를 달아 주며 말했어요. "놀러 오고 싶을 때 꾹 눌러 봐. 언제든 길이 열릴 거야!"<br>Pu Unni’s mom put a yellow button on Pu Unni’s foot and said, “Push it when you want to visit. The road will always open!”

녹음 10초 → 영상 10초

```text
The mom bear finishes sewing a yellow button on the sole of the small bear's foot and pats it. The button gleams once. She talks kindly. The sisters lean in to look and the dad bear smiles.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 52번 · 19쪽 (그림: 52_p19b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p19b.webp" width="420">

- 푸언니 엄마는 채빈이와 채은이도 꼭 안고 말했어요. "또 놀러 오렴. 별빵을 잔뜩 구워 놓을게!"<br>She hugged Chaebin and Chae-eun, too. She said, “Come again! I will make lots of star bread!”

녹음 9초 → 영상 10초

```text
The mom bear hugs both sisters tightly and slowly sways from side to side, talking gently with her eyes closed. The sisters snuggle in. Warm light glows from the open door. Slow push-in.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 53번 · 19쪽 (그림: 53_p19c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p19c.webp" width="420">

- 채빈이가 대답했어요. "네! 푸언니랑 또 올게요!"<br>Chaebin said, “Yes! We will come again with Pu Unni!”
- 채은이도 대답했어요. "저는 별빵 열 개 먹을래요!"<br>Chae-eun said, “I want ten pieces of star bread!”

녹음 10초 → 영상 10초

```text
Big Sister smiles and nods as she answers. Little Sister waves one arm high and calls out cheerfully. The small bear between them swings their hands. Lanterns twinkle. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 54번 · 20쪽 (그림: 54_p20.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p20.webp" width="420">

- 이불 길을 걷다가, 푸언니가 뒤를 돌아보았어요.<br>On the blanket road, Pu Unni looked back.
- 엄마 아빠가 웃으며 손을 흔들고 있었어요.<br>Mom and Dad were smiling and waving.

녹음 9초 → 영상 10초

```text
On the starry blanket road above the clouds, the small bear and the two sisters stop and look back. The clouds drift slowly. Far away the little village glows and its lanterns twinkle. Camera still.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 55번 · 20쪽 (그림: 55_p20b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p20b.webp" width="420">

- 푸언니도 손을 흔들며 외쳤어요. "또 올게요!"<br>Pu Unni waved, too. She shouted, “See you soon!”
- 엄마 아빠도 크게 대답했어요. "그래, 또 만나자!"<br>Mom and Dad shouted, “Yes! See you soon!”

녹음 10초 → 영상 10초

```text
The small bear stands with its back to the camera and waves its arm at the far glowing village. The sisters hold each other and watch. The far lights blink back. Clouds drift slowly.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 56번 · 20쪽 (그림: 56_p20c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p20c.webp" width="420">

- 노란 등불은 작아지고, 또 작아지더니<br>The yellow lantern got smaller and smaller.
- 밤하늘의 별이 되어 반짝반짝 인사했어요.<br>Then it was a star. Twinkle, twinkle, good night!

녹음 8초 → 영상 10초

```text
The three sit side by side on the blanket road, seen from behind, looking at the one big yellow star. The star twinkles gently as if saying good night. Clouds drift. The camera slowly pulls back and up.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 57번 · 21쪽 (그림: 57_p21b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p21b.webp" width="420">

- 아침이에요. 푸언니는 다시 방긋 웃는 인형이 되었어요.<br>It was morning. Pu Unni was a smiling doll again.
- 채빈이가 눈을 비비며 말했어요. "꿈이었나?"<br>Chaebin rubbed her eyes and said, “Was it a dream?”

녹음 11초 → 영상 10초

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Morning sunlight moves softly over the bed. Big Sister sits up, rubs one eye and blinks sleepily. Little Sister sleeps, breathing gently. The curtain sways. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 58번 · 21쪽 (그림: 58_p21c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p21c.webp" width="420">

- 채은이가 소리쳤어요. "언니, 푸언니 발 좀 봐!" 노란 단추가 반짝였어요.<br>Chae-eun shouted, “Look at Pu Unni’s foot!” The yellow button was shining.

녹음 7초 → 영상 10초

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Little Sister points out the yellow button on the toy bear's foot, her mouth open in delight. Big Sister looks at it with wide eyes. The button gleams in the sunlight. Slow push-in to the button.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 59번 · 21쪽 (그림: 59_p21.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p21.webp" width="420">

- 채빈이가 푸언니를 채은이에게 안겨 주며 말했어요. "오늘은 네가 안아."<br>Chaebin gave Pu Unni to Chae-eun and said, “You can hug her today.”
- 채은이가 깜짝 놀라 물었어요. "진짜? 언니 거잖아."<br>Chae-eun was surprised. She asked, “Really? But isn’t she yours?”
- 채빈이가 웃으며 말했어요. "아니야. 이제 우리 푸언니야."<br>Chaebin smiled and said, “No. She is ours now.”

녹음 17초 → 영상 10초 + 10초

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Big Sister gently places the toy bear into Little Sister's arms. Little Sister looks up at her in surprise, blinking. Morning light shimmers on the blanket. Camera still.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Little Sister hugs the toy bear and smiles happily. Big Sister nods and talks with a warm smile. Very slow push-in.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 60번 · 22쪽 (그림: 60_p22b.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p22b.webp" width="420">

- 그날 밤, 채빈이가 창밖의 노란 별을 보며 말했어요. "푸언니 엄마, 안녕히 주무세요. 또 놀러 갈게요!"<br>That night, Chaebin looked at the yellow star and said, “Good night, Pu Unni’s mom. See you soon!”

녹음 11초 → 영상 10초

```text
The yellow bear is a lifeless toy here: its face and limbs never move by themselves. Big Sister rests her chin on the window sill beside the toy bear, looks up at the yellow star and softly says good night. The star twinkles. The curtain sways. Slow push-in.
Big Sister wears pink pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 61번 · 22쪽 (그림: 61_p22c.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p22c.webp" width="420">

- 그때, 채은이의 주머니에서 파란 단추가 깜빡, 깜빡!<br>Then the blue button in Chae-eun’s pocket went blink, blink!
- 채은이가 말했어요. "나 기억나! 파랑이네 집만 깜깜했어. 언니, 파랑이가 우리를 부르나 봐. 가자!"<br>Chae-eun said, “I remember! Only Blue’s house was dark. I think Blue is calling us. Let’s go!”

녹음 15초 → 영상 10초 + 5초

```text
The blue button in Little Sister's pocket blinks with soft blue light, twice, and lights up both faces. Both sisters look down at it in surprise. Camera still.
Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

이어서(앞 조각의 마지막 화면을 올려요)

```text
Little Sister looks up with a bright idea and talks excitedly, holding her pocket open. The blue light keeps blinking softly. Big Sister listens and looks at the button.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```

## 62번 · 22쪽 (그림: 62_p22.jpg)

<img src="https://github.com/ldk8302-cmyk/ainuri-explorers/raw/main/public/art/tales/pu/pu-p22.webp" width="420">

- 채빈이는 조금 무서웠지만, 채은이 손을 꼭 잡았어요.<br>Chaebin was a little scared. But she held Chae-eun’s hand.
- 푸언니가 한쪽 눈을 찡긋했어요.<br>Pu Unni winked.

녹음 9초 → 영상 10초

```text
Big Sister looks a little nervous, then squeezes Little Sister's hand and smiles. Blue light pulses in the pocket. The small bear on the window sill holds a playful wink and tilts its head slightly. The star twinkles.
Big Sister wears pink pajamas. Little Sister wears yellow pajamas.
Animate the input image as a gentle storybook film. Keep its exact art style: soft colored-pencil texture, felt, yarn, cotton and stitched cloth, warm yellow light. Keep every face, hairstyle, outfit, body size and the number of characters exactly as in the image. Slow, smooth, natural motion. One continuous shot, no cuts, no text.
```
