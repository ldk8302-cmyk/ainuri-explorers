# 한영 동화책 「공룡 박사 주환이 — Juhwan, the Dinosaur Doctor」 — 원고 + 뮤즈용 그림 프롬프트 + 앱 데이터
#   python3 scripts/story/dino.py          → docs/art/prompts/dino.md
#   python3 scripts/story/dino.py --ts x.json → 앱에 넣을 쪽 목록
# 원고는 최종본이에요. TEXT의 한글 · 영어는 한 글자도 바꾸지 않아요(한 줄 = 앱 한 화면). 그림체 · 화면은 「바다야, 안녕!」(ocean.py)과 같아요.
import os, re, sys, json

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")

# 원고(최종본) — 요청문의 글을 그대로 옮겼어요. {쪽: [한글 줄들, 영어 줄들]}
TEXT = {
 "1": [
  [
   "주환이는 공룡 박사예요.",
   "\"주환아, 이 공룡은 뭐야?\"",
   "\"스테고사우루스.\"",
   "\"그럼 이건?\"",
   "\"안킬로사우루스. 너무 쉽네.\"",
   "주환이는 어깨를 으쓱했어요."
  ],
  [
   "Juhwan is a dinosaur doctor. He knows all their names!",
   "\"Juhwan, what is this dinosaur?\"",
   "\"Stegosaurus.\"",
   "\"And this one?\"",
   "\"Ankylosaurus. Too easy.\"",
   "Juhwan shrugged."
  ]
 ],
 "2": [
  [
   "낮잠 시간이에요.",
   "\"어? 장난감 티라노 발이 덜렁거려. 아프겠다.\"",
   "채빈이가 걱정했어요.",
   "\"장난감은 안 아파.\"",
   "그래도 주환이는 파란 손수건을 주머니에 쏙 넣고 누웠어요. '이따 발을 묶어 줘야지.'"
  ],
  [
   "It was nap time.",
   "\"Oh, the toy T. rex has a bad foot. Poor thing!\"",
   "Chaebin was worried.",
   "\"It's a toy. It doesn't hurt,\" said Juhwan.",
   "But Juhwan put his blue handkerchief in his pocket and lay down. \"I'll tie up its foot later.\""
  ]
 ],
 "3": [
  [
   "스르르 잠이 들려는데, 반짝! 베개 밑에서 빛이 났어요.",
   "처음 보는 공룡 책이에요! \"얘들아, 이것 봐!\"",
   "친구들이 모여들자, 책장이 스르륵 넘어가고 글자가 나타났어요.",
   "'이름을 맞혀라! 별 일곱 개를 모으면 집에 갈 수 있다.'",
   "\"집에 간다고? 우린 아무 데도 안 갔는데?\"",
   "그 순간, 슈우우웅!"
  ],
  [
   "He was falling asleep. Flash! There was a light under his pillow.",
   "It was a dinosaur book he had never seen! \"Look, everyone!\"",
   "The friends came over. The pages turned, and words came out.",
   "\"Say the names! Get seven stars, and you can go home.\"",
   "\"Go home? But we didn't go anywhere!\"",
   "Then, WHOOSH!"
  ]
 ],
 "4": [
  [
   "쿵! 일곱 친구가 풀밭에 떨어졌어요.",
   "나무는 빌딩만큼 크고, 잠자리는 독수리만큼 커요!",
   "\"여기가 어디야?\" 채빈이가 푸언니를 꼭 안았어요.",
   "주환이의 눈이 반짝반짝 빛났어요.",
   "\"공룡 시대야! 걱정 마. 난 공룡 박사잖아.\""
  ],
  [
   "Bump! Seven friends fell on the grass.",
   "The trees were as tall as buildings. The dragonflies were as big as eagles!",
   "\"Where are we?\" Chaebin hugged Pooh Unni.",
   "Juhwan's eyes were shining.",
   "\"This is dinosaur time! Don't worry. I'm a dinosaur doctor.\""
  ]
 ],
 "5": [
  [
   "바스락바스락! 풀숲에서 뭔가 톡 튀어나왔어요.",
   "닭만큼 작은 공룡이에요!",
   "폴짝! 푸언니 머리 위에 앉았어요.",
   "\"내 푸언니야! 내려와!\"",
   "주환이가 씩 웃었어요. \"콤프소그나투스!\"",
   "딩동댕! 첫 번째 별이 켜졌어요. ⭐"
  ],
  [
   "Rustle, rustle! Something jumped out of the grass.",
   "It was a dinosaur as small as a chicken!",
   "Hop! It sat on Pooh Unni's head.",
   "\"That's my Pooh Unni! Get down!\"",
   "Juhwan smiled. \"Compsognathus!\"",
   "Ding-dong! The first star lit up. ⭐"
  ]
 ],
 "6": [
  [
   "아장아장, 아기 공룡이 걸어왔어요.",
   "\"뿔이 하나, 둘, 셋!\" 하율이가 세었어요.",
   "\"뿔이 세 개면, 트리케라톱스!\"",
   "딩동댕! 두 번째 별!",
   "\"아이, 귀여워.\" 시우가 머리를 쓰다듬었어요.",
   "에, 에, 에취! 시우 얼굴이 콧물 범벅이 됐어요."
  ],
  [
   "A baby dinosaur came walking.",
   "\"One, two, three horns!\" said Hayul.",
   "\"Three horns? Triceratops!\"",
   "Ding-dong! The second star!",
   "\"So cute!\" Siwoo patted its head.",
   "Ah, ah, ACHOO! Siwoo's face was all wet."
  ]
 ],
 "7": [
  [
   "\"아이, 힘들어.\" 소민이가 커다란 나무에 기댔어요.",
   "어? 나무가 움직여요!",
   "위로, 위로, 더 위로. 저 높은 곳에 얼굴이 있어요!",
   "\"브라키오사우루스!\" 세 번째 별!",
   "\"내가 제일 좋아하는 공룡이야!\" 겁 많던 채빈이가 제일 먼저 올라탔어요.",
   "채빈이와 소민이, 주환이가 긴 목을 타고 주르륵! 세상에서 제일 긴 미끄럼틀이에요!"
  ],
  [
   "\"I'm tired.\" Somin leaned on a big tree.",
   "Oh! The tree is moving!",
   "Up, up, up! There was a face at the top!",
   "\"Brachiosaurus!\" The third star!",
   "\"It's my favorite dinosaur!\" Chaebin was not scared now. She got on first!",
   "Chaebin, Somin and Juhwan slid down its long neck. Wheee! It was the longest slide in the world!"
  ]
 ],
 "8": [
  [
   "꽝! 꽝! 어디서 나는 소리일까요?",
   "공룡 두 마리가 머리로 박치기를 해요.",
   "\"헬멧을 썼나 봐!\" 로운이가 말했어요.",
   "\"헬멧이 아니라 머리뼈야. 파키케팔로사우루스!\"",
   "딩동댕! 네 번째 별!",
   "두 공룡은 어질어질, 빙글빙글, 털썩!"
  ],
  [
   "Bonk! Bonk! What was that sound?",
   "Two dinosaurs were bumping heads.",
   "\"Are they wearing helmets?\" said Roun.",
   "\"No, that's their hard heads. Pachycephalosaurus!\"",
   "Ding-dong! The fourth star!",
   "The two dinosaurs went round and round. Plop!"
  ]
 ],
 "9": [
  [
   "휘이잉! 커다란 그림자가 하늘을 날아요.",
   "\"하늘을 나는 공룡이다!\" 모두 소리쳤어요.",
   "삐이! 책에서 이상한 소리가 났어요.",
   "\"땡! 쟤는 공룡이 아니야.\" 주환이가 말했어요.",
   "\"하늘을 나는 파충류, 프테라노돈!\"",
   "딩동댕! 다섯 번째 별! \"역시 공룡 박사!\""
  ],
  [
   "Swoosh! A big shadow flew by.",
   "\"A flying dinosaur!\" they all shouted.",
   "Beep! The book made a funny sound.",
   "\"No! That's not a dinosaur,\" said Juhwan.",
   "\"It's a flying reptile. Pteranodon!\"",
   "Ding-dong! The fifth star! \"You are the best, Doctor!\""
  ]
 ],
 "10": [
  [
   "갑자기 숲이 조용해졌어요.",
   "풀숲에서 노란 눈이 번쩍! 번쩍! 번쩍!",
   "\"날카로운 발톱에, 깃털…… 벨로키랍토르다!\"",
   "여섯 번째 별이 켜졌지만, 아무도 웃지 않았어요."
  ],
  [
   "Suddenly, the forest was quiet.",
   "Yellow eyes in the grass! Two, four, six!",
   "\"Sharp claws and feathers... Velociraptor!\"",
   "The sixth star lit up. But no one smiled."
  ]
 ],
 "11": [
  [
   "그런데 랍토르들이 우뚝 멈췄어요.",
   "덜덜 떨더니, 꽁지 빠지게 달아났어요.",
   "쿵. 쿵. 쿵! 땅이 흔들렸어요.",
   "커다란 머리! 뾰족한 이빨! 짧은 앞발!",
   "\"와! 티라노사우루스다!\"",
   "크아아아앙!"
  ],
  [
   "But the raptors stopped.",
   "They were shaking. Then they ran away!",
   "Boom. Boom. BOOM! The ground shook.",
   "A big head! Sharp teeth! Short arms!",
   "\"Wow! It's a Tyrannosaurus rex!\"",
   "ROAR!"
  ]
 ],
 "12": [
  [
   "모두 바위 뒤로 쏙 숨었어요.",
   "\"이름을 맞혔으니까 이제 집에 가는 거지?\"",
   "그런데 일곱 번째 별이 켜지지 않아요!",
   "\"티라노사우루스! 티라노사우루스 렉스!\"",
   "주환이가 또 외쳤지만, 별은 깜깜했어요.",
   "\"이상하다. 내가 틀릴 리가 없는데…….\""
  ],
  [
   "They all hid behind a big rock.",
   "\"You said the name. Now we can go home, right?\"",
   "But the seventh star did not light up!",
   "\"Tyrannosaurus! Tyrannosaurus rex!\"",
   "Juhwan said it again. The star was still dark.",
   "\"That's strange. I am never wrong...\""
  ]
 ],
 "13": [
  [
   "그때, 책에 새 글자가 나타났어요.",
   "'이름만 보지 말고, 마음을 보아라.'",
   "\"마음?\" 주환이가 바위 너머를 살짝 보았어요.",
   "쿵…… 절뚝. 쿵…… 절뚝.",
   "티라노의 눈에 눈물이 그렁그렁했어요.",
   "\"화난 게 아니야. 발이 아픈 거야!\""
  ],
  [
   "Then new words came out in the book.",
   "\"Don't just look at the name. Look at the heart.\"",
   "\"The heart?\" Juhwan looked over the rock.",
   "Boom... limp. Boom... limp.",
   "The T. rex had tears in its eyes.",
   "\"It's not angry. Its foot hurts!\""
  ]
 ],
 "14": [
  [
   "\"가지 마! 잡아먹히면 어떡해!\"",
   "주환이도 무서웠어요. 손이 덜덜 떨렸어요.",
   "하지만 한 발, 또 한 발 다가갔어요.",
   "\"안녕? 난 주환이야. 많이 아프지?\"",
   "커다란 콧구멍이 코앞까지 왔어요. 킁킁!",
   "티라노가 천천히, 아픈 발을 내밀었어요."
  ],
  [
   "\"Don't go! It will eat you!\"",
   "Juhwan was scared, too. His hands were shaking.",
   "But he took one step. Then one more step.",
   "\"Hi, I'm Juhwan. Does it hurt a lot?\"",
   "The big nose came very close. Sniff, sniff!",
   "Slowly, the T. rex showed him its foot."
  ]
 ],
 "15": [
  [
   "발바닥에 커다란 가시가 박혀 있었어요!",
   "\"으으으!\" 주환이가 힘껏 당겼지만 꿈쩍도 안 해요.",
   "\"우리가 도와줄게!\" 지아가 주환이 허리를 잡았어요.",
   "시우, 소민, 로운, 하율, 채빈이도 줄줄이 붙었어요.",
   "\"하나, 둘, 셋, 영차!\" 쏘오옥!",
   "일곱 친구가 뒤로 발라당!"
  ],
  [
   "There was a big thorn in its foot!",
   "\"Ugh!\" Juhwan pulled hard. It did not move.",
   "\"We will help you!\" Jia held on to Juhwan.",
   "Siwoo, Somin, Roun, Hayul and Chaebin held on, too.",
   "\"One, two, three, pull!\" POP!",
   "Seven friends all fell down!"
  ]
 ],
 "16": [
  [
   "주환이는 파란 손수건을 꺼내 발에 꼭 묶어 주었어요.",
   "\"이제 괜찮아. 잘 참았어.\"",
   "티라노가 고개를 숙이더니, 할짝!",
   "주환이 머리가 하늘로 뾰족 솟았어요.",
   "\"앗, 내 멋진 머리!\" 모두 깔깔 웃었어요.",
   "딩동댕! 드디어 일곱 번째 별이 켜졌어요! ⭐"
  ],
  [
   "Juhwan took out his blue handkerchief. He tied it on the foot.",
   "\"You're OK now. You were very brave.\"",
   "The T. rex put its head down. LICK!",
   "Juhwan's hair stood up!",
   "\"Oh no, my cool hair!\" They all laughed.",
   "Ding-dong! At last, the seventh star lit up! ⭐"
  ]
 ],
 "17": [
  [
   "\"크앙!\" 티라노가 숲을 향해 외쳤어요. 친구들을 부르는 소리예요!",
   "아기 트리케라톱스도, 브라키오사우루스도 달려왔어요.",
   "\"와, 공룡 친구들이 다 모였어!\" 로운이가 소리쳤어요.",
   "티라노 발이 아직 아프니까, 모두 천천히 걸었어요.",
   "프테라노돈은 하늘에서 빙글빙글 춤을 추었어요."
  ],
  [
   "\"Rawr!\" The T. rex called out to the forest. It was calling its friends!",
   "The baby Triceratops came. The Brachiosaurus came, too.",
   "\"Wow, all the dinosaur friends are here!\" shouted Roun.",
   "The T. rex's foot still hurt. So they all walked slowly.",
   "The Pteranodon danced in the sky."
  ]
 ],
 "18": [
  [
   "일곱 개의 별이 하늘로 날아올랐어요.",
   "집에 갈 시간이에요.",
   "\"발 다 나으면, 신나게 뛰어놀아!\"",
   "주환이가 티라노의 코를 꼭 안았어요.",
   "티라노도 짧은 앞발을 흔들었어요. 파닥파닥!",
   "그리고 슈우우웅!"
  ],
  [
   "Seven stars flew up to the sky.",
   "It was time to go home.",
   "\"When your foot is better, run and play!\"",
   "Juhwan hugged the T. rex's nose.",
   "The T. rex waved its short arms. Flap, flap!",
   "And then, WHOOSH!"
  ]
 ],
 "19": [
  [
   "\"주환아, 일어나야지.\"",
   "눈을 떠 보니, 소미 선생님이 웃고 있었어요.",
   "공룡도 없고, 빛나는 책도 없어요.",
   "\"에이, 꿈이었잖아.\"",
   "\"그런데 주환아, 머리가 왜 그래?\"",
   "주환이 머리가 하늘로 뾰족 솟아 있었어요!"
  ],
  [
   "\"Juhwan, time to wake up.\"",
   "He opened his eyes. Teacher Somi was smiling.",
   "No dinosaurs. No magic book.",
   "\"Oh, it was just a dream.\"",
   "\"But Juhwan, what happened to your hair?\"",
   "His hair was standing up!"
  ]
 ],
 "20": [
  [
   "주환이는 장난감 티라노에게 달려갔어요.",
   "\"아까는 미안해. 발 많이 아팠지?\"",
   "손수건을 꺼내려는데, 어? 주머니가 텅 비었어요.",
   "티라노의 발에 파란 손수건이 꼭 묶여 있었거든요!",
   "\"주환아, 이 공룡은 이름이 뭐야?\" 채빈이가 물었어요.",
   "주환이가 씩 웃었어요. \"티라노사우루스. 내 친구야.\""
  ],
  [
   "Juhwan ran to the toy T. rex.",
   "\"I'm sorry. Your foot hurt a lot, right?\"",
   "He looked for his handkerchief. But his pocket was empty!",
   "The blue handkerchief was on the T. rex's foot!",
   "\"Juhwan, what is this dinosaur?\" asked Chaebin.",
   "Juhwan smiled. \"Tyrannosaurus. He is my friend.\""
  ]
 ]
}

# 장 제목(앱에서는 그 장 첫 화면에 작게)
CHAPTERS = {"1": "1장. 이상한 공룡 책", "5": "2장. 이름을 맞혀라!", "11": "3장. 켜지지 않는 별", "17": "4장. 안녕, 공룡 친구들"}

# ───────── 화면마다: 중간 그림 글자(cuts) · ⭐ 가장 중요한 그림 ─────────
# cuts: 글 한 줄 = 글자 하나. a = 그 쪽 원래 그림(dino-pNN), b·c = 중간 그림(dino-pNNb …). 한 그림은 글 2줄까지만.
CUTS = {p: "aabbcc" for p in range(1, 21)}
CUTS.update({2: "aabbc", 4: "aabbc", 10: "aabb", 17: "abbcc"})  # 10쪽: 로운이가 도망가는 줄은 뺐어요 · 17쪽: 티라노가 부름 → 공룡 친구들이 옴 → 천천히 함께 걸음
STAR = {1: "c", 2: "b", 3: "c", 4: "c", 5: "b", 6: "c", 7: "c", 8: "c", 9: "c", 10: "c", 11: "c", 12: "b", 13: "c", 14: "c",
        15: "b", 16: "b", 17: "c", 18: "b", 19: "c", 20: "b"}

# ───────── 그림 공통 문장(뮤즈용 · 영어) ─────────
STYLE = ("[STYLE] A breathtaking, hyper-detailed cinematic fantasy picture-book illustration that looks MORE beautiful than a real photograph — the same art style as the attached "
 "\"Hello, Ocean!\" picture: soft glowing natural light, rich true-to-life colors and textures, deep cinematic depth, a gentle touch of fairy-tale magic. "
 "The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, "
 "softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. "
 "Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. "
 "People are warm, appealing, semi-realistic characters at the quality of a high-end animated feature film (natural skin, real hair and fabric texture) and look exactly like the attached character sheets. "
 "Safe, funny and wondrous for 6–7-year-olds: exciting but never gory — no blood, no wounds, no one gets hurt. "
 "Absolutely no text, letters, numbers, speech bubbles, logos, brand names, signatures or watermarks anywhere (also none on the book, toys or clothes).")
STYLE_IN = STYLE.replace("The prehistoric world is a dreamy dinosaur kingdom: trees as tall as skyscrapers, giant tree ferns and cycads, sunbeams (god rays) pouring down through the canopy, "
 "softly glowing flowers, tiny floating light particles sparkling like stardust, a distant smoking volcano. "
 "Every dinosaur is anatomically accurate like a modern scientific reconstruction (correct body shape, skin, scales, feathers and colors) with clear, living, friendly eyes. ",
 "This scene is in a cozy, sunlit Korean kindergarten (daycare) room: warm wooden floor, low shelves with picture books and toy dinosaurs, children's drawings of dinosaurs on the wall (no words), soft light from big windows. ")
COMP = ("[COMPOSITION] Square 1:1, full-bleed: the image fills all four edges, no border, frame or white margin. "
 "The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background — sky, leaves, wall or window light — "
 "no faces, no dinosaurs, no important objects there (an app icon will cover it). Keep that corner painted naturally; never paste a flat patch of color there. "
 "Main characters are large and clear, whole heads visible, nothing important cut off at the edges.")
GREEN = ("[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no gradient, no floor, no grass, no cast shadow, no glow or outline halo. "
 "Exactly one subject, centered, whole body visible with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.")
BOOK = ("[MAGIC BOOK] The magic dinosaur book: a thick, old leather-bound book with a deep-green cover, a gold-embossed dinosaur footprint in the middle (no letters, no title), "
 "and seven small star-shaped gems set in an arc above the footprint. Unlit gems are dark grey; lit gems glow warm gold.")

# 일곱 친구: 얼굴·머리는 산타 책 캐릭터 그림(ch-<이름>2)과 똑같이, 옷은 이 책의 티셔츠 색(모든 쪽에서 같아요)
KIDS = {
 "juhwan": ("주환", "Juhwan", "boy", "short straight black hair with soft straight bangs across the forehead, a slim oval face, friendly narrow eyes that curve into crescents when he smiles, ears showing a little", "a plain navy-blue T-shirt, light-grey shorts, white sneakers with navy laces"),
 "chaebin": ("채빈", "Chaebin", "girl", "two high pigtails tied with a sky-blue bow and a small hair clip", "a plain pink T-shirt, white shorts, pink sneakers"),
 "hayul": ("하율", "Hayul", "girl", "straight bangs and two braids with pink hair ties", "a plain purple T-shirt, navy shorts, lilac sneakers"),
 "jia": ("지아", "Jia", "girl", "shoulder-length hair with a small pink hair clip", "a plain red T-shirt, denim shorts, red sneakers"),
 "somin": ("소민", "Somin", "girl", "two round buns on top of the head with pink ribbons", "a plain yellow T-shirt, khaki shorts, yellow sneakers"),
 "roun": ("로운", "Roun", "boy", "short, slightly messy hair", "a plain orange T-shirt, navy shorts, orange sneakers"),
 "siwoo": ("시우", "Siwoo", "boy", "short black hair and a round face", "a plain green T-shirt, khaki shorts, green sneakers"),
}
SOMI = ("소미 선생님", "Teacher Somi", "a kind young kindergarten teacher in her late 20s — same face, hair and look as the attached character sheet ch-somi: shoulder-length dark-brown hair, warm smile; "
        "a cream knit cardigan over a white shirt, a pale-yellow apron, a long beige skirt, white indoor shoes")
POOH = ("Pooh Unni, Chaebin's favorite plush toy — copy the attached sheet ch-pu-basic exactly: a soft yellow teddy bear wearing a pink dress with a green leaf collar and a pink headband, "
        "rosy cheeks, a big happy smile; about the size of Chaebin's upper body. An original toy, NOT Winnie-the-Pooh (no red shirt, no honey pot)")
DINO = {
 "d-compy": ("콤프소그나투스", "a Compsognathus: a tiny, slender two-legged dinosaur only as big as a chicken, long thin tail, small head with big bright eyes, olive-green and tan skin with fine stripes, three-fingered little hands"),
 "d-trike": ("아기 트리케라톱스", "a baby Triceratops, about the size of a big dog: chubby four-legged body, a short bony frill with a scalloped edge, exactly THREE short rounded horns (two above the eyes, one small on the nose), a parrot-like beak, sandy-brown skin with soft darker spots, huge innocent eyes"),
 "d-brachio": ("브라키오사우루스", "a gigantic, gentle Brachiosaurus: front legs longer than the back legs, a very long neck held high like a crane, a small head with a rounded bony crest over the nose, short tail, grey-green wrinkled skin, calm kind eyes"),
 "d-pachy": ("파키케팔로사우루스", "a Pachycephalosaurus: a two-legged plant-eater as tall as a grown-up, a thick smooth bony dome on top of the head ringed with small rounded knobs, short arms, long tail, brown skin with pale stripes"),
 "d-ptera": ("프테라노돈", "a Pteranodon (a flying reptile, NOT a dinosaur): huge leathery wings stretched between the long fourth finger and the legs, a long pointed TOOTHLESS beak, a long backward-pointing crest on the back of the head, a short body, no feathers, no tail"),
 "d-raptor": ("벨로키랍토르", "a Velociraptor, about the size of a turkey (smaller than the children): covered in brown-and-cream feathers with wing-like feathered arms, a long stiff feathered tail, a slim snout, sharp-looking curved claws on the feet (clean, never bloody), bright yellow eyes"),
 "d-trex": ("티라노사우루스", "a gigantic Tyrannosaurus rex: a huge head with a long snout, big teeth (clean, never bloody), tiny arms with exactly TWO fingers each, powerful two legs, a thick tail held straight out behind, dark olive-brown pebbly skin with a lighter belly, warm golden-brown eyes that look sad or kind rather than evil"),
}
TOY = ("a plastic toy Tyrannosaurus rex about the length of a child's forearm, dark green with a cream belly; its RIGHT foot is loose and dangles from the leg")
DRAGONFLY = "a giant prehistoric dragonfly (Meganeura) as big as an eagle, with four shimmering transparent wings"

# ───────── 장면 · 중간 그림 ─────────
# 쪽: {글자: (한글 대체 텍스트 한 문장, 나오는 사람·인형, 공룡 목록, 물건(book/toy/hk/spiky), 영어 장면 설명, [확인])}
ALL = ["juhwan", "chaebin", "hayul", "jia", "somin", "roun", "siwoo"]
D = lambda alt, who, dinos, extra, en, chk: (alt, who, dinos, extra, en, chk)
SC = {
 0: {"a": D("빛나는 공룡 책을 든 주환이 뒤로 커다란 티라노사우루스가 다정하게 고개를 숙이고, 나무 사이로 친구들이 얼굴을 내밀어요.", ALL + ["pooh"], ["d-trex"], ["book", "hk"],
   "Book cover. In a sunlit prehistoric forest clearing, Juhwan stands in front holding the open magic dinosaur book, its pages glowing warm gold. Behind him a gigantic Tyrannosaurus rex lowers its head gently over him, "
   "friendly and curious. From behind giant ferns and tree trunks on the left and right, the six friends peek out with excited faces; Chaebin hugs Pooh Unni. Volcano far away, light rays, floating sparkles.",
   ["사람 7명", "티셔츠 색", "티라노 앞발가락 2개", "푸언니", "글자 없음(책 표지에도)"])},
 1: {"a": D("어린이집 교실에서 주환이가 공룡 장난감 앞에 앉아 있고, 친구들이 둘러앉아 있어요.", ALL + ["pooh"], [], [],
   "The kindergarten classroom. Juhwan sits at a low round table covered with many plastic toy dinosaurs (a Stegosaurus, an Ankylosaurus, a Triceratops, a long-neck), proud and calm. "
   "The six friends gather around the table watching him with admiring eyes; Chaebin holds Pooh Unni.", ["사람 7명", "티셔츠 색 7가지", "장난감에도 글자 없음"]),
     "b": D("채빈이가 장난감 스테고사우루스를 들고 묻자, 주환이가 바로 대답해요.", ["juhwan", "chaebin", "pooh"], [], [],
   "Close-up at the same table: Chaebin holds up a toy Stegosaurus (plates on its back, spikes on its tail) and asks; Juhwan answers right away with a small confident smile.", ["사람 2명", "스테고사우루스 등판·꼬리 가시"]),
     "c": D("하율이가 안킬로사우루스를 내밀자, 주환이가 팔짱을 끼고 어깨를 으쓱해요.", ["juhwan", "hayul", "siwoo"], [], [],
   "Hayul holds out a toy Ankylosaurus (armored back, club tail). Juhwan folds his arms and shrugs with a slightly cool, 'too easy' face; Siwoo beside him gasps in amazement.", ["사람 3명", "주환이 팔짱 · 으쓱"])},
 2: {"a": D("이불이 깔린 낮잠 방에서 채빈이가 발이 덜렁거리는 장난감 티라노를 들어 보여요.", ALL + ["pooh"], [], ["toy"],
   "Nap time in the kindergarten nap room: soft futon mattresses and colorful blankets in rows on the floor, curtains half closed, warm dim light. The children are getting ready to lie down. "
   "Chaebin sits on her futon holding up the toy T. rex whose right foot dangles loosely.", ["사람 7명", "장난감 티라노의 오른발이 덜렁"]),
     "b": D("걱정스러운 채빈이 옆에서 주환이가 장난감은 안 아프다고 말해요. 뒤에서는 친구들이 이불에 누워 있어요.", ALL + ["pooh"], [], ["toy"],
   "Chaebin cradles the toy T. rex with a worried face, Pooh Unni beside her on the blanket. Juhwan, sitting on the next futon, shrugs and says toys don't feel pain. Chaebin and Juhwan are big in the front. "
   "BEHIND them, on the neighboring futons in a row, the other five friends (Hayul, Jia, Somin, Roun, Siwoo) are already lying down under their blankets with heads on pillows, small and soft in the background, some yawning or with eyes closed.", ["사람 7명(앞 2명 크게, 뒤 5명 누워 있음)", "장난감 오른발", "신발 없음"]),
     "c": D("주환이가 파란 손수건을 주머니에 쏙 넣고 이불에 누워요.", ["juhwan"], [], [],
   "Juhwan lies down on his futon under a blanket and tucks a small light-blue handkerchief into the right pocket of his shorts; a corner of the blue cloth peeks out. His pillow is under his head.", ["주환이 크게", "파란 손수건 · 오른쪽 주머니", "신발 없음"])},
 3: {"a": D("어두운 낮잠 방에서 주환이 베개 밑으로 금빛이 반짝 새어 나와요.", ["juhwan"], [], ["hk"],
   "The dark nap room, everyone asleep in the background as soft shapes under blankets. A bright golden light shines out from under Juhwan's pillow; Juhwan lifts the pillow, eyes wide.", ["주환이만 또렷하게", "금빛"]),
     "b": D("처음 보는 공룡 책이 저절로 펼쳐지며 반짝이는 빛이 솟아올라요.", ["juhwan", "chaebin", "hayul", "pooh"], [], ["book", "hk"],
   "The magic dinosaur book lies open on Juhwan's blanket; its pages turn by themselves and golden sparkles rise from them like floating stars (no letters). On the open page, seven empty star outlines glow faintly. "
   "Juhwan stares; Chaebin and Hayul wake up and lean in.", ["사람 3명", "책에 글자 없음 · 별 모양 7개"]),
     "c": D("눈부신 빛 소용돌이 속으로 주환이와 여섯 친구가 슈우웅 빨려 들어가요.", ALL + ["pooh"], [], ["book", "hk"],
   "WHOOSH! A swirling tunnel of golden light bursts from the book and pulls Juhwan and the six friends in, their hair and blankets flying, surprised faces, Chaebin clutching Pooh Unni. Magical, exciting, not scary.", ["사람 7명", "무섭지 않게"])},
 4: {"a": D("빌딩만큼 큰 나무와 고사리 숲 풀밭에 일곱 친구가 쿵 떨어지고, 독수리만 한 잠자리가 날아요.", ALL + ["pooh"], [], ["book", "hk", "dragonfly"],
   "BUMP! A huge prehistoric forest: trees as tall as skyscrapers, giant ferns, sunbeams. The seven friends have just tumbled onto soft grass in a heap, sitting up dazed. "
   "A giant dragonfly as big as an eagle hovers above them. The magic book lies on the grass next to Juhwan.", ["사람 7명", "잠자리가 독수리만큼 큼", "나무가 엄청 높음"]),
     "b": D("채빈이가 푸언니를 꼭 안고, 주환이는 눈을 반짝반짝 빛내요.", ["chaebin", "juhwan", "pooh"], [], ["book", "hk"],
   "Chaebin hugs Pooh Unni tightly, looking around nervously. Next to her, Juhwan's eyes shine and sparkle with excitement as he looks up at the giant forest, the magic book under his arm.", ["사람 2명", "주환이 눈이 반짝"]),
     "c": D("주환이가 허리에 손을 얹고 공룡 시대라며 씩씩하게 말해요.", ALL + ["pooh"], [], ["book", "hk"],
   "Juhwan stands in front with hands on his hips and a confident grin: 'Don't worry, I'm a dinosaur doctor!' The six friends stand behind him, a bit less scared now. A distant volcano and a long-neck silhouette far away.", ["사람 7명", "주환이가 앞쪽에 크게"])},
 5: {"a": D("바스락거리는 풀숲에서 닭만 한 작은 공룡이 톡 튀어나와요.", ["juhwan", "chaebin", "jia", "pooh"], ["d-compy"], ["book", "hk"],
   "Rustle, rustle! Low ferns shake and a tiny Compsognathus, as small as a chicken, hops out onto a mossy log. Juhwan, Chaebin and Jia crouch and look at it, surprised.", ["사람 3명", "공룡이 닭만큼 작음"]),
     "b": D("작은 공룡이 푸언니 머리 위에 폴짝 올라앉자 채빈이가 내려오라고 해요.", ["chaebin", "pooh"], ["d-compy"], [],
   "Close-up: the tiny Compsognathus has hopped onto Pooh Unni's head, held in Chaebin's arms, and sits there like a little hat. Chaebin frowns and shouts 'Get down!', funny, not scary.", ["채빈 1명", "공룡이 푸언니 머리 위"]),
     "c": D("주환이가 씩 웃으며 이름을 말하자 책의 첫 번째 별이 반짝 켜져요.", ["juhwan", "chaebin", "pooh"], ["d-compy"], ["book", "hk"],
   "Juhwan grins and points at the little dinosaur while holding up the magic book; on its cover exactly ONE star gem lights up gold (the other six stay dark grey). Chaebin looks over, the Compsognathus still on Pooh Unni.", ["별 1개만 켜짐", "사람 2명"])},
 6: {"a": D("아기 트리케라톱스가 아장아장 걸어오고, 하율이가 손가락으로 뿔을 세어요.", ["hayul", "juhwan", "siwoo"], ["d-trike"], ["book", "hk"],
   "A baby Triceratops toddles out from the ferns. Hayul crouches and counts its horns on her fingers (three fingers up). Juhwan and Siwoo watch behind her.", ["사람 3명", "뿔 정확히 3개"]),
     "b": D("주환이가 트리케라톱스라고 외치자 두 번째 별이 켜져요.", ["juhwan", "hayul"], ["d-trike"], ["book", "hk"],
   "Juhwan says 'Triceratops!' with a proud smile, holding up the magic book: exactly TWO star gems now glow gold on the cover (five stay dark). Hayul cheers. The baby Triceratops tilts its head.", ["별 2개", "뿔 3개"]),
     "c": D("시우가 아기 공룡을 쓰다듬다가 에취! 콧물 세례를 받고, 주환이와 하율이가 웃음을 참아요.", ["siwoo", "juhwan", "hayul"], ["d-trike"], ["hk"],
   "Funny moment: Siwoo pats the baby Triceratops's head and it sneezes — ACHOO! — right in his face; his face and hair are dripping with clear, harmless sneeze-water, eyes squeezed shut. "
   "Juhwan and Hayul cover their mouths, trying not to laugh.", ["사람 3명", "우스꽝스럽게 · 더럽지 않게"])},
 7: {"a": D("지친 소민이가 커다란 나무에 기댔는데, 그 나무는 사실 공룡 다리예요.", ["somin", "juhwan"], ["d-brachio"], ["book", "hk"],
   "Somin, tired, leans her back against what looks like a huge grey tree trunk — but it is actually the front leg of a Brachiosaurus (only the leg and part of the body visible, rough grey-green skin). Juhwan notices and his eyes go wide.", ["사람 2명", "나무처럼 보이는 공룡 다리"]),
     "b": D("고개를 들어 올려다보니 아주 높은 곳에 브라키오사우루스의 얼굴이 있어요.", ["somin", "juhwan", "chaebin", "pooh"], ["d-brachio"], ["book", "hk"],
   "Dramatic low angle looking up: the long neck rises up, up, up to the gentle face of the Brachiosaurus high above, near the treetops, looking down kindly. Somin, Juhwan and Chaebin look up with open mouths; "
   "the magic book in Juhwan's hands glows with exactly THREE lit star gems.", ["올려다본 구도", "별 3개"]),
     "c": D("친구들이 브라키오사우루스의 긴 목을 미끄럼틀처럼 타고 주르륵 내려와요. 맨 앞은 채빈이에요.", ALL + ["pooh"], ["d-brachio"], ["hk"],
   "Wheee! The Brachiosaurus lowers its long neck like a giant slide and the children slide down it in a row, laughing: Chaebin first with Pooh Unni and a huge smile, Juhwan right behind her, then the others. "
   "Low angle so you feel the height.", ["사람 7명", "맨 앞 채빈, 바로 뒤 주환"])},
 8: {"a": D("꽝! 꽝! 공룡 두 마리가 머리로 박치기를 하고, 친구들이 고사리 뒤에서 지켜봐요.", ["roun", "juhwan", "jia"], ["d-pachy"], ["book", "hk"],
   "BONK! In a sunny clearing two Pachycephalosaurus butt their thick dome heads together; dust and leaves fly. Roun, Juhwan and Jia watch from behind big ferns.", ["사람 3명", "파키케팔로사우루스 2마리"]),
     "b": D("로운이가 헬멧이냐고 묻자, 주환이가 머리뼈라고 손가락으로 설명해요.", ["roun", "juhwan"], ["d-pachy"], ["book", "hk"],
   "Roun points at the domes asking if they wear helmets; Juhwan taps his own head with one finger, explaining 'It's their hard head!' The magic book under his arm shows exactly FOUR lit star gems.", ["사람 2명", "별 4개"]),
     "c": D("박치기한 공룡 두 마리가 어질어질 빙글빙글 돌다가 털썩 주저앉아요.", ["roun", "juhwan"], ["d-pachy"], ["hk"],
   "The two Pachycephalosaurus are dizzy: their eyes swirl and a ring of little twinkling sparkles circles above their heads as they spin and plop down on their bottoms. Roun and Juhwan laugh.", ["공룡 2마리", "웃기게"])},
 9: {"a": D("노을 진 하늘에 커다란 그림자가 휘익 지나가고, 친구들이 하늘을 가리켜요.", ALL + ["pooh"], ["d-ptera"], ["book", "hk"],
   "Golden sunset on a grassy hill. A huge winged shadow sweeps over the grass; all seven friends look up and point at the sky, shouting in excitement.", ["사람 7명", "노을"]),
     "b": D("책에서 삐 소리가 나고, 주환이가 쟤는 공룡이 아니라고 손가락을 저어요.", ["juhwan", "jia", "somin"], [], ["book", "hk"],
   "Juhwan holds the magic book, which flashes a soft red warning glow (beep!). He wags one finger: 'No, that's not a dinosaur!' Jia and Somin look surprised.", ["사람 3명", "책이 빨갛게 반짝(글자 없음)"]),
     "c": D("노을빛 하늘을 나는 프테라노돈을 주환이가 언덕 위에서 자신 있게 가리키자 다섯 번째 별이 켜져요.", ["juhwan", "roun", "hayul"], ["d-ptera"], ["book", "hk"],
   "A magnificent Pteranodon soars across the orange-pink sunset sky. On the hilltop Juhwan points up at it confidently, the magic book glowing with exactly FIVE lit star gems; Roun and Hayul cheer 'You're the best!'", ["프테라노돈: 이빨 없는 부리·뒤쪽 볏", "별 5개"])},
 10: {"a": D("조용해진 숲속 풀숲에서 노란 눈 세 쌍이 번쩍여요.", ALL + ["pooh"], [], ["book", "hk"],
   "Suddenly the forest is quiet and dim, blue evening shadows. The seven friends huddle close together. In the tall dark grass ahead, three pairs of glowing yellow eyes shine. Tense but not horrifying.", ["사람 7명", "노란 눈 3쌍(6개)"]),
     "b": D("깃털 달린 벨로키랍토르 세 마리가 나타나고, 여섯 번째 별이 켜져도 아무도 웃지 않아요.", ["juhwan", "jia", "siwoo"], ["d-raptor"], ["book", "hk"],
   "Three feathered Velociraptors, each smaller than the children, step out of the grass, heads tilted, watching. Juhwan whispers their name; the magic book shows exactly SIX lit star gems, but nobody smiles — Jia and Siwoo hold hands nervously.", ["랍토르 3마리 · 아이보다 작음 · 깃털", "별 6개"]),
     "c": D("로운이가 나를 따르라 외치더니 제일 먼저 도망가요.", ["roun", "juhwan", "chaebin", "pooh"], ["d-raptor"], ["hk"],
   "Funny: Roun raises one arm high like a brave young knight shouting 'Follow me!' — and is already running away first, legs a blur. Juhwan and Chaebin (with Pooh Unni) stare after him; the raptors blink.", ["로운이가 맨 앞에서 달아남", "웃기게"])},
 11: {"a": D("랍토르들이 우뚝 멈춰 덜덜 떨더니 꽁지 빠지게 달아나요.", ["juhwan", "roun"], ["d-raptor"], ["hk"],
   "The three feathered Velociraptors suddenly freeze, feathers puffed up, trembling — then they turn and run away into the ferns as fast as they can. Juhwan and Roun watch, confused.", ["랍토르 3마리"]),
     "b": D("쿵! 쿵! 쿵! 땅이 흔들리고 나무들이 흔들려요.", ALL + ["pooh"], [], ["book", "hk"],
   "BOOM. BOOM. BOOM! The ground shakes: a puddle ripples in rings, leaves rain down, tall trees sway. The seven friends hold onto each other and look back toward the dark trees. A giant three-toed footprint in the mud beside them.", ["사람 7명", "큰 발자국"]),
     "c": D("나무 사이로 거대한 티라노사우루스가 나타나 크게 울부짖고, 주환이가 아래에서 올려다봐요.", ["juhwan"], ["d-trex"], ["book", "hk"],
   "ROAR! Between giant tree trunks a gigantic Tyrannosaurus rex appears, head raised, roaring to the sky (mouth open, clean teeth). Its RIGHT hind foot is lifted a little off the ground (it is hurt — subtle). "
   "Tiny Juhwan stands below, looking up in awe. Low angle, epic scale, exciting rather than horrifying.", ["주환 1명", "티라노 앞발가락 2개", "오른발이 살짝 들림"])},
 12: {"a": D("일곱 친구가 커다란 바위 뒤에 쏙 숨어 있어요.", ALL + ["pooh"], ["d-trex"], ["book", "hk"],
   "All seven friends hide behind a big mossy rock, squeezed together, peeking at each other. Beyond the rock, the T. rex's big shadow falls across the ground. Chaebin hugs Pooh Unni.", ["사람 7명", "바위 뒤"]),
     "b": D("주환이가 티라노사우루스를 외치지만 책의 일곱 번째 별은 깜깜해요.", ["juhwan"], [], ["book", "hk"],
   "Close-up: Juhwan holds the magic book and shouts the name again; on the cover exactly SIX star gems glow gold, but the SEVENTH star gem (the last one at the end of the arc) stays dark grey.", ["별 6개 켜짐 · 7번째는 어두움"]),
     "c": D("주환이가 머리를 긁적이며 당황하고, 친구들이 걱정스럽게 바라봐요.", ["juhwan", "hayul", "somin"], [], ["book", "hk"],
   "Juhwan scratches his head, puzzled and a little embarrassed: 'I am never wrong...' Hayul and Somin look at him worriedly behind the rock.", ["사람 3명"])},
 13: {"a": D("책에서 따뜻한 하트 모양 빛이 솟아올라요.", ["juhwan", "chaebin", "pooh"], [], ["book", "hk"],
   "The open magic book glows softly and a warm, heart-shaped light rises from the page like a gentle message (no letters). Juhwan and Chaebin look at it, wondering.", ["글자 없음 · 하트 빛"]),
     "b": D("주환이가 바위 너머를 살짝 보니, 티라노가 오른발을 들고 절뚝거려요.", ["juhwan"], ["d-trex"], ["hk"],
   "Juhwan peeks over the rock. The T. rex limps slowly — BOOM... limp — holding its RIGHT hind foot up off the ground.", ["오른발을 들고 절뚝"]),
     "c": D("티라노의 눈에 눈물이 그렁그렁하고, 주환이가 발이 아픈 거라고 깨달아요.", ["juhwan"], ["d-trex"], ["hk"],
   "Close-up of the T. rex's big golden-brown eye with a large tear rolling down; in the foreground Juhwan's face softens as he understands: 'It's not angry. Its foot hurts!'", ["티라노 눈물", "주환이 표정이 부드러워짐"])},
 14: {"a": D("친구들이 가지 말라며 주환이 옷을 붙잡아요.", ["juhwan", "jia", "roun", "chaebin", "pooh"], [], ["hk"],
   "Behind the rock, Jia, Roun and Chaebin grab the back of Juhwan's T-shirt, begging him not to go. Juhwan looks toward the T. rex, scared but determined.", ["사람 4명"]),
     "b": D("주환이가 덜덜 떨리는 손을 내밀며 한 발, 또 한 발 다가가요.", ["juhwan"], ["d-trex"], ["hk"],
   "Juhwan walks alone across the clearing, one small step at a time, his hand stretched out and trembling. The huge T. rex in front of him lowers its head, watching quietly.", ["주환 1명", "떨리는 손"]),
     "c": D("커다란 티라노 콧구멍이 코앞까지 다가와 킁킁 냄새를 맡고, 티라노가 아픈 발을 내밀어요.", ["juhwan"], ["d-trex"], ["hk"],
   "Sniff, sniff! The T. rex's giant nose is right in front of Juhwan's face; its breath blows his hair back. Slowly, the T. rex lifts its RIGHT foot toward him.", ["콧바람에 머리카락이 날림", "오른발"])},
 15: {"a": D("티라노 발바닥에 박힌 커다란 나무 가시를 주환이가 힘껏 당겨요.", ["juhwan"], ["d-trex"], ["hk"],
   "Close-up: a big wooden thorn, like a thick sharp splinter of a branch, is stuck in the sole of the T. rex's RIGHT foot (no blood). Juhwan grips it with both hands and pulls with all his strength, cheeks puffed.", ["오른발", "피 없음"]),
     "b": D("지아가 주환이 허리를 잡고, 친구들이 기차처럼 줄줄이 붙어 당겨요.", ALL + ["pooh"], ["d-trex"], ["hk"],
   "Jia holds Juhwan around the waist, and behind her Siwoo, Somin, Roun, Hayul and Chaebin hold on to each other like a train, all pulling together: 'One, two, three, pull!' The T. rex waits patiently, right foot raised.", ["순서: 주환-지아-시우-소민-로운-하율-채빈", "사람 7명"]),
     "c": D("가시가 쏘옥 빠지고 일곱 친구가 뒤로 발라당 넘어져요.", ALL + ["pooh"], ["d-trex"], ["hk"],
   "POP! The thorn comes out and all seven friends tumble backward onto the soft grass in a laughing pile, legs in the air; Juhwan holds the big thorn up. The T. rex looks relieved.", ["사람 7명", "가시가 빠짐"])},
 16: {"a": D("주환이가 파란 손수건을 꺼내 티라노의 오른발에 꼭 묶어 줘요.", ["juhwan"], ["d-trex"], [],
   "Juhwan takes the light-blue handkerchief out of his pocket and ties it carefully around the T. rex's RIGHT foot like a bandage. The T. rex holds still, eyes gentle.", ["손수건은 오른발", "주머니에서 꺼냄"]),
     "b": D("티라노가 고개를 숙여 주환이를 할짝 핥자, 주환이 머리가 뾰족 솟아요.", ["juhwan"], ["d-trex"], ["tied", "spiky"],
   "LICK! The T. rex bends down and licks Juhwan with a huge tongue; his hair is pushed straight up into a tall spiky point. Juhwan's surprised face, eyes squeezed. The blue handkerchief is tied on the T. rex's right foot.", ["주환이 머리가 위로 뾰족", "손수건 오른발"]),
     "c": D("친구들이 깔깔 웃고, 드디어 일곱 번째 별이 켜져요.", ALL + ["pooh"], ["d-trex"], ["book", "tied", "spiky"],
   "All the friends laugh out loud. Juhwan touches his spiky hair ('Oh no, my cool hair!'). The magic book on the grass glows bright: ALL SEVEN star gems are lit gold. The T. rex looks happy.", ["별 7개 모두", "주환이 머리 뾰족", "손수건 오른발"])},
 17: {"a": D("티라노가 등을 낮추자 친구들이 하나둘 올라타요.", ALL + ["pooh"], ["d-trex"], ["tied", "spiky"],
   "The T. rex lowers its body to the ground ('Get on!'); the children climb up its tail and back one by one, helping each other.", ["사람 7명", "손수건 오른발"]),
     "b": D("일곱 친구가 티라노를 타고 초원을 쿵쾅쿵쾅 달려요.", ALL + ["pooh"], ["d-trex"], ["tied", "spiky"],
   "Boom, boom! The seven friends ride on the T. rex's back as it runs across a wide sunny meadow, wind in their hair, Roun in front shouting with joy. No cars, no logos.", ["사람 7명", "자동차 그리지 않기"]),
     "c": D("아기 트리케라톱스와 브라키오사우루스가 따라오고, 하늘에서 프테라노돈이 빙글빙글 춤춰요.", ALL + ["pooh"], ["d-trex", "d-trike", "d-brachio", "d-ptera"], ["tied", "spiky"],
   "Wide, joyful view: the T. rex carrying the seven friends runs across the meadow; the baby Triceratops trots beside it and the Brachiosaurus strides behind, while the Pteranodon circles and dances in the sky.", ["공룡 4종", "사람 7명"])},
 18: {"a": D("밤하늘로 별 일곱 개가 반짝이며 날아올라요.", ALL + ["pooh"], ["d-trex"], ["book", "tied", "spiky"],
   "Night falls over the prehistoric valley. Seven glowing golden stars rise out of the open magic book and fly up into the deep blue starry sky. The friends and the T. rex watch them.", ["별 7개", "밤"]),
     "b": D("주환이가 티라노의 코를 꼭 안아 줘요.", ["juhwan"], ["d-trex"], ["tied", "spiky"],
   "Juhwan hugs the T. rex's big nose tightly with both arms, eyes closed, saying goodbye. The T. rex closes its eyes too. Soft starlight.", ["주환이 머리 뾰족", "손수건 오른발"]),
     "c": D("티라노가 짧은 앞발을 파닥파닥 흔들고, 친구들이 빛 속으로 슈우웅 사라져요.", ALL + ["pooh"], ["d-trex"], ["tied", "spiky"],
   "The T. rex waves its tiny two-fingered arms — flap, flap! — as a swirl of golden starlight lifts the seven friends up and away. WHOOSH!", ["티라노 앞발가락 2개", "손수건 오른발"])},
 19: {"a": D("낮잠 방에서 소미 선생님이 웃으며 주환이를 깨워요.", ["juhwan", "somi"], [], ["spiky"],
   "The kindergarten nap room in soft afternoon light. Teacher Somi kneels by Juhwan's futon and gently wakes him with a smile.", ["사람 2명", "주환이 머리 뾰족"]),
     "b": D("주환이가 눈을 비비며 둘러보니 공룡도 빛나는 책도 없어요.", ["juhwan"], [], ["spiky", "toy"],
   "Juhwan sits up rubbing his eyes and looks around: just the ordinary nap room, blankets and pillows — no dinosaurs, no magic book. The toy T. rex stands on a shelf in the background. His legs are under the blanket or bare.", ["책 없음", "주환이 머리 뾰족", "신발 없음"]),
     "c": D("선생님과 친구들이 뾰족 솟은 주환이 머리를 보고 웃어요.", ["juhwan", "somi", "chaebin", "roun", "pooh"], [], ["spiky"],
   "Teacher Somi, Chaebin and Roun point at Juhwan's hair, standing straight up in a tall spike, and laugh warmly; Juhwan touches it, puzzled.", ["사람 4명", "머리 뾰족"])},
 20: {"a": D("주환이가 장난감 티라노에게 달려가 미안하다고 말해요.", ["juhwan"], [], ["toytied"],
   "The sunny classroom. Juhwan (his hair is normal again) kneels in front of the toy shelf and talks softly to the toy T. rex: 'I'm sorry.'", ["주환이 머리 보통", "장난감 티라노"]),
     "b": D("텅 빈 주머니를 뒤집어 본 주환이가, 장난감 티라노 발에 묶인 파란 손수건을 발견해요.", ["juhwan"], [], ["toytied"],
   "Juhwan pulls his empty shorts pocket inside out, surprised — then sees it: the light-blue handkerchief is tied around the RIGHT foot of the toy T. rex, exactly like in the dream.", ["손수건은 장난감 오른발", "빈 주머니"]),
     "c": D("채빈이가 공룡 이름을 묻자, 장난감 티라노를 든 주환이가 씩 웃어요.", ["juhwan", "chaebin", "pooh"], [], ["toytied"],
   "Chaebin (holding Pooh Unni) asks the toy's name; Juhwan holds up the toy T. rex with the blue handkerchief on its right foot and smiles warmly: 'Tyrannosaurus. He is my friend.' Sunlight through the window.", ["사람 2명", "손수건 오른발"])},
}

# ───────── 다시 확인한 뒤 고친 장면(2차 검수) ─────────
# 낮 → 밤이 뒤섞인 곳, 처음 온 곳에서 웃는 표정, 재채기 방향, 미끄럼틀, 공룡 크기를 바로잡아요.
SC[2]["b"] = D("걱정스러운 채빈이 옆에서 주환이가 장난감은 안 아프다고 말해요. 뒤에서는 친구들이 이불에 누워 있어요.", ALL + ["pooh"], [], ["toy"],
   "Chaebin sits on her pink futon in front, cradling the toy T. rex with a worried face, Pooh Unni beside her. Juhwan sits cross-legged on the next futon (blue blanket) and shrugs: toys don't feel pain. "
   "Chaebin and Juhwan are big in the front. BEHIND them, on the neighboring futons in a row, the other five friends (Hayul, Jia, Somin, Roun, Siwoo) are already lying down under their blankets with heads on pillows, "
   "smaller in the background, some yawning or with eyes closed.", ["사람 7명(앞 2명 크게, 뒤 5명 누워 있음)", "장난감 오른발", "신발 없음"])
SC[3]["a"] = D("커튼을 친 낮잠 방에서 주환이 베개 밑으로 금빛이 반짝 새어 나와요.", ["juhwan"], [], ["hk", "bgsleep"],
   "Juhwan, half asleep on his futon, lifts the corner of his pillow and a bright golden light shines out from under it, lighting up his surprised face. "
   "Around him, the friends are asleep under their blankets on the other futons (only soft blanket shapes, no faces).", ["주환이만 또렷하게", "금빛", "낮(커튼 사이로 햇빛)"])
SC[3]["b"] = D("처음 보는 공룡 책이 저절로 펼쳐지고, 채빈이와 하율이가 졸린 눈을 비비며 다가와요.", ["juhwan", "chaebin", "hayul", "pooh"], [], ["book", "hk"],
   "The magic dinosaur book lies open on Juhwan's blanket; its pages turn by themselves and golden sparkles rise from them like floating stars (no letters). On the open page, seven empty star outlines glow faintly. "
   "Juhwan kneels in front of it. Chaebin (with Pooh Unni) and Hayul have just crawled over from their futons, rubbing their sleepy eyes and leaning in.", ["사람 3명", "책에 글자 없음 · 별 모양 7개", "낮"])
SC[3]["c"] = D("책에서 터져 나온 금빛 소용돌이에 일곱 친구가 깜짝 놀라며 빨려 들어가요.", ALL + ["pooh"], [], ["book", "hk"],
   "WHOOSH! A swirling tunnel of golden light bursts out of the open book on the futon and sweeps the seven friends up into the air; hair and blankets fly. Chaebin clutches Pooh Unni. "
   "The golden light is the brightest thing in the softly dimmed daytime nap room.", ["사람 7명", "놀란 얼굴(웃지 않음)", "낮"])
SC[4]["a"] = D("빌딩만큼 큰 나무 숲 풀밭에 일곱 친구가 쿵 떨어져 어리둥절하고, 독수리만 한 잠자리가 날아요.", ALL + ["pooh"], [], ["book", "hk", "dragonfly"],
   "BUMP! A huge prehistoric forest: trees as tall as skyscrapers, giant ferns, sunbeams. The seven friends have just tumbled onto soft grass in a messy heap and are sitting up, "
   "rubbing their heads, blinking and staring around at this strange new place. A giant dragonfly hovers just above them — its wings are as wide as a child's open arms. "
   "The magic book lies closed on the grass next to Juhwan.", ["사람 7명", "어리둥절한 얼굴(웃지 않음)", "잠자리 날개 = 아이 팔 벌린 만큼"])
SC[4]["c"] = D("주환이가 허리에 손을 얹고 씩씩하게 말하지만, 뒤의 친구들은 아직 불안해요.", ALL + ["pooh"], [], ["book", "hk"],
   "Juhwan steps forward with his hands on his hips and a brave grin: 'Don't worry, I'm a dinosaur doctor!' The magic book is tucked under his arm. "
   "The six friends stand close together behind him, still uneasy — holding hands or each other's sleeves, glancing around; Chaebin hugs Pooh Unni. "
   "Far away between the trees, the faint silhouette of a long-necked dinosaur and a smoking volcano.", ["사람 7명", "친구들은 아직 불안", "주환이가 앞쪽에 크게"])
SC[5]["a"] = D("바스락거리는 풀숲에서 닭만 한 공룡이 톡 튀어나와 세 친구가 깜짝 놀라요.", ["juhwan", "chaebin", "jia", "pooh"], ["d-compy"], ["book", "hk"],
   "Rustle, rustle! Low ferns shake and a tiny Compsognathus hops out onto a mossy log right in front of Juhwan, Chaebin and Jia, who were walking along a forest path. "
   "They jump back in surprise — Chaebin gasps and hugs Pooh Unni, Jia leans back, Juhwan's eyes go wide.", ["사람 3명", "놀란 얼굴", "공룡은 닭만 함"])
SC[6]["a"] = D("아기 트리케라톱스가 아장아장 걸어오고, 하율이가 손가락 세 개를 펴고 뿔을 세어요.", ["hayul", "juhwan", "siwoo"], ["d-trike"], ["book", "hk"],
   "A baby Triceratops toddles out of the ferns toward the children. Hayul crouches in front, pointing at its horns one by one and holding up EXACTLY THREE fingers on her other hand "
   "(index, middle and ring finger up, thumb holding down the little finger — clearly three, NOT a V sign). Juhwan and Siwoo bend down behind her.", ["사람 3명", "손가락 정확히 3개", "뿔 정확히 3개"])
SC[6]["c"] = D("아기 공룡이 시우 얼굴 쪽으로 에취! 재채기를 해서 시우 얼굴이 젖어요.", ["siwoo", "juhwan", "hayul"], ["d-trike"], ["hk"],
   "Funny moment, side view. Siwoo kneels on the LEFT facing right, his hand on the baby's head. The baby Triceratops stands on the RIGHT and FACES LEFT toward Siwoo, its nose close to his face. "
   "It sneezes — ACHOO! — and a burst of clear, harmless droplets sprays out of its NOSE straight to the LEFT onto Siwoo's face: the spray clearly starts at the baby's nose and lands on Siwoo's face and bangs, nowhere else. "
   "Siwoo's eyes are squeezed shut, face dripping. Juhwan and Hayul stand behind them, covering their mouths, trying not to laugh.", ["재채기: 아기 코 → 시우 얼굴(왼쪽)", "사람 3명", "더럽지 않게"])
SC[7]["b"] = D("올려다보니 나무보다 높은 곳에 브라키오사우루스의 얼굴이 있어요. 세 친구는 공룡 발목에도 못 미쳐요.", ["somin", "juhwan", "chaebin", "pooh"], ["d-brachio"], ["book", "hk"],
   "Dramatic low angle looking up. The Brachiosaurus's front leg, thicker than an old tree trunk, rises on the left; its neck goes up, up, up past the treetops to its small gentle face high above, looking down kindly. "
   "At the bottom, Somin, Juhwan and Chaebin stand beside one of its huge round feet — they only reach its ankle — heads tilted far back, mouths open.", ["올려다본 구도", "아이 키 = 공룡 발목 높이", "별 3개"])
SC[7]["c"] = D("브라키오사우루스가 긴 목을 땅까지 내려 주고, 친구들이 그 목을 미끄럼틀처럼 주르륵 타고 내려와요. 맨 앞은 채빈이에요.", ALL + ["pooh"], ["d-brachio"], ["hk"],
   "Wheee! The WHOLE Brachiosaurus is shown, side view: its huge body and long front legs stand on the LEFT side of the picture, high above the children. "
   "It has lowered its long neck in one smooth, gentle downward curve from its shoulders (upper left) all the way down to the grass on the RIGHT, where its head rests on the ground at the bottom right, chin on the grass, smiling. "
   "The top of the neck is the slide: the children slide DOWN the neck from the shoulders toward the head, one behind another, laughing with arms up. "
   "Chaebin (with Pooh Unni) is at the front — lowest, nearest the head, about to slide off onto the grass; Juhwan right behind her; the other five friends higher up the neck toward the shoulders. "
   "The neck grows out of the dinosaur's shoulders as part of its body — never a separate tube, never coming out of the ground. Sunny late morning.", ["몸통 · 다리 · 목 · 머리가 한 몸", "머리가 오른쪽 아래 땅에", "맨 앞 채빈, 바로 뒤 주환", "사람 7명"])
SC[9]["a"] = D("파란 하늘 아래 언덕에 커다란 날개 그림자가 휘익 지나가고, 친구들이 하늘을 가리켜요.", ALL + ["pooh"], ["d-ptera"], ["book", "hk"],
   "An open grassy hilltop under a blue sky with white clouds. A huge winged shadow sweeps across the grass over the children — wider than all seven of them standing in a row — and the Pteranodon glides past above. "
   "All seven friends look up and point, shouting excitedly.", ["사람 7명", "낮 · 파란 하늘", "그림자가 아이 7명보다 넓음"])
SC[9]["b"] = D("책에서 삐 소리가 나고, 주환이가 쟤는 공룡이 아니라고 손가락을 저어요.", ["juhwan", "jia", "somin"], [], ["book", "hk"],
   "Same sunny hilltop. Juhwan holds the magic book with both hands; it flashes a soft red warning glow (beep!) — no letters. He wags one finger: 'No, that's not a dinosaur!' Jia and Somin look surprised.", ["사람 3명", "낮", "손수건은 주머니(손에 들지 않음)"])
SC[9]["c"] = D("파란 하늘을 나는 프테라노돈을 주환이가 자신 있게 가리키자 다섯 번째 별이 켜져요.", ["juhwan", "roun", "hayul"], ["d-ptera"], ["book", "hk"],
   "Same sunny hilltop, blue sky. A magnificent Pteranodon soars overhead with its wings spread wide. Juhwan points up at it confidently, holding the magic book in his other arm; Roun and Hayul cheer with fists up: 'You're the best, Doctor!'", ["낮 · 파란 하늘", "프테라노돈: 이빨 없는 부리 · 뒤쪽 볏", "별 5개"])
SC[10]["a"] = D("빽빽한 숲 그늘이 갑자기 조용해지고, 풀숲에서 노란 눈 세 쌍이 번쩍여요.", ALL + ["pooh"], [], ["book", "hk"],
   "The deepest, shadiest part of the forest under a thick canopy. Suddenly everything is quiet. The seven friends huddle close together among tall ferns. "
   "In the tall grass ahead, exactly three pairs of glowing yellow eyes shine out of the shadow. Tense but not horrifying.", ["사람 7명", "노란 눈 3쌍(6개)", "낮의 숲 그늘(밤 아님)"])
SC[10]["b"] = D("칠면조만 한 깃털 공룡 벨로키랍토르 세 마리가 나타나고, 여섯 번째 별이 켜져도 아무도 웃지 않아요.", ["juhwan", "jia", "siwoo"], ["d-raptor"], ["book", "hk"],
   "Same shady forest. Three feathered Velociraptors step out of the grass, heads tilted, watching. Juhwan whispers their name, holding the magic book; nobody smiles — Jia and Siwoo hold hands nervously.", ["랍토르 3마리 · 아이 허리 높이 · 깃털", "별 6개", "밤 아님"])
SC[10]["c"] = D("로운이가 나를 따르라 외치더니 제일 먼저 도망가요.", ["roun", "juhwan", "chaebin", "pooh"], ["d-raptor"], ["hk"],
   "Same shady forest, a path through the ferns. Funny: Roun raises one fist high like a brave young hero shouting 'Follow me!' — while already running away first toward the LEFT, legs a blur. "
   "Juhwan and Chaebin (with Pooh Unni) stare after him in shock; the three raptors in the ferns behind blink.", ["로운이가 앞에서 달아남", "랍토르는 아이보다 작음", "밤 아님"])
SC[11]["a"] = D("랍토르들이 우뚝 멈춰 덜덜 떨더니 꽁지 빠지게 달아나요.", ["juhwan", "roun"], ["d-raptor"], ["hk"],
   "Same shady forest. The three feathered Velociraptors suddenly freeze, feathers puffed up, trembling — then they turn and run away into the ferns as fast as they can. Juhwan and Roun watch, puzzled.", ["랍토르 3마리 · 아이보다 작음", "밤 아님"])
SC[11]["b"] = D("쿵! 쿵! 쿵! 땅이 흔들리고, 친구들이 서로 꼭 붙잡아요.", ALL + ["pooh"], [], ["book", "hk"],
   "Same shady forest. BOOM. BOOM. BOOM! The ground shakes: a puddle ripples in rings, leaves rain down, tall trees sway. The seven friends cling to each other and look back toward the shadowy trees. "
   "Beside them in the mud is one giant three-toed footprint — longer than a child is tall.", ["사람 7명", "발자국이 아이 키보다 김", "밤 아님"])
SC[11]["c"] = D("나무 사이로 거대한 티라노사우루스가 햇빛 속으로 나와 울부짖고, 주환이는 티라노 무릎에도 못 미쳐요.", ["juhwan"], ["d-trex"], ["book", "hk"],
   "ROAR! A gigantic Tyrannosaurus rex steps out between giant tree trunks into a shaft of sunlight, head raised high, roaring to the sky (mouth open, clean teeth). "
   "Its RIGHT hind foot is lifted a little off the ground (it is hurt — subtle). Juhwan stands in the foreground at the bottom, holding the magic book, so small that he only reaches the T. rex's knee, looking up. "
   "Low angle, epic scale; show the T. rex's full height — crop its tail if needed, never shrink it.", ["주환이 키 = 티라노 무릎 높이", "티라노 앞발가락 2개", "오른발이 살짝 들림"])
SC[12]["a"] = D("일곱 친구가 커다란 바위 뒤에 몸을 낮추고 숨어서 겁먹은 얼굴로 속삭여요.", ALL + ["pooh"], ["d-trex"], ["book", "hk"],
   "All seven friends crouch low behind a big mossy boulder, squeezed together, whispering with scared faces; Chaebin hugs Pooh Unni; Juhwan holds the magic book. "
   "Beyond the rock, the T. rex's huge shadow falls across the path (only the shadow is visible).", ["사람 7명", "겁먹은 얼굴(웃지 않음)"])
SC[13]["b"] = D("주환이가 바위 너머를 살짝 보니, 멀리서 거대한 티라노가 오른발을 들고 절뚝거려요.", ["juhwan"], ["d-trex"], ["hk"],
   "Juhwan peeks over the top of a mossy boulder in the foreground (only his head and hands are visible). Across the clearing, the gigantic T. rex limps slowly past — BOOM... limp — holding its RIGHT hind foot up off the ground. "
   "Even far away it is huge: its head is about four times higher than the boulder, as high as the lower tree branches.", ["오른발을 들고 절뚝", "멀리서도 거대함"])
SC[14]["b"] = D("주환이가 떨리는 손을 내밀며 한 발, 또 한 발 거대한 티라노에게 다가가요.", ["juhwan"], ["d-trex"], ["hk"],
   "Juhwan walks alone across the sunny clearing toward the T. rex, one small step at a time, his right hand stretched out and trembling. The gigantic T. rex stands in front of him and slowly lowers its huge head toward him. "
   "Juhwan only reaches the T. rex's knee, and its head alone is bigger than Juhwan.", ["주환 1명", "떨리는 손", "주환이 키 = 티라노 무릎 높이"])
SC[14]["c"] = D("티라노의 커다란 콧구멍이 코앞까지 와서 킁킁 냄새를 맡고, 티라노가 아픈 오른발을 천천히 내밀어요.", ["juhwan"], ["d-trex"], ["hk"],
   "Side view. The T. rex has lowered its giant head (longer than Juhwan is tall) right in front of Juhwan — its nostrils almost touch him: sniff, sniff! Its warm breath only makes his bangs flutter a little; "
   "his hair stays normal (NOT standing up). At the same time the T. rex slowly lifts its RIGHT hind foot forward off the ground toward him, showing the sole. Juhwan stands very still, holding his breath.", ["주환이 머리는 보통(아직 안 솟음)", "오른발을 내밂", "머리가 주환이보다 큼"])
SC[15]["b"] = D("지아가 주환이 허리를 잡고, 친구들이 기차처럼 줄줄이 붙어 함께 가시를 당겨요.", ALL + ["pooh"], ["d-trex"], ["hk"],
   "Wide view of the sunny clearing. The gigantic T. rex sits on the ground with its RIGHT hind foot stretched forward, the big wooden thorn sticking out of its sole; even sitting, its head is high above the children (about three times a child's height). "
   "Juhwan grips the thorn with both hands; Jia holds Juhwan around the waist; behind her Siwoo, Somin, Roun, Hayul and Chaebin hold on to each other like a train, all leaning back and pulling together: 'One, two, three, pull!'", ["순서: 주환-지아-시우-소민-로운-하율-채빈", "사람 7명", "앉은 티라노 머리 = 아이 키 3배 높이"])
SC[17]["c"] = D("아기 트리케라톱스와 브라키오사우루스가 따라오고, 하늘에서 프테라노돈이 빙글빙글 춤춰요.", ALL + ["pooh"], ["d-trex", "d-trike", "d-brachio", "d-ptera"], ["tied", "spiky"],
   "Wide, joyful view across a sunny meadow: the gigantic T. rex carrying the seven friends on its back runs to the right; the baby Triceratops (big-dog size) trots beside its feet; "
   "behind them the Brachiosaurus strides along — about three times taller than the T. rex, its head high in the sky; the Pteranodon circles and dances in the sky.", ["공룡 4종", "사람 7명", "크기: 브라키오 > 티라노 > 아기 트리케라톱스"])
SC[18]["a"] = D("노을 진 하늘로 별 일곱 개가 반짝이며 날아올라요.", ALL + ["pooh"], ["d-trex"], ["book", "tied", "spiky"],
   "The seven friends sit around the open magic book on the grass; seven glowing golden stars rise out of the book one after another and fly up into the sunset sky. "
   "The gigantic T. rex sits behind them and watches.", ["별 7개", "노을(밤 아님)", "사람 7명"])
SC[18]["b"] = D("티라노가 머리를 땅에 내려놓고, 주환이가 커다란 코를 꼭 안아 줘요.", ["juhwan"], ["d-trex"], ["tied", "spiky"],
   "The T. rex lies down and rests its huge head on the grass; Juhwan hugs the end of its big nose with both arms, eyes closed, saying goodbye. The T. rex closes its eyes too. Its head is much bigger than Juhwan.", ["주환이 머리 뾰족", "손수건 오른발", "노을"])
SC[18]["c"] = D("티라노가 짧은 앞발을 파닥파닥 흔들고, 친구들이 금빛 속으로 슈우웅 날아올라요.", ALL + ["pooh"], ["d-trex"], ["tied", "spiky"],
   "The T. rex stands and waves its tiny two-fingered arms — flap, flap! — as a swirl of golden starlight lifts the seven friends up into the sky, waving goodbye. WHOOSH!", ["티라노 앞발가락 2개", "손수건 오른발", "노을"])

# 시간 · 빛: 쪽마다 하나로 정해요(낮잠은 이른 오후 → 꿈속은 늦은 아침부터 노을까지 → 깨어나면 오후)
DAY = "Bright late-morning sunshine in the dinosaur world: blue sky, sunbeams pouring through the canopy."
TIME = {1: "Early afternoon in the kindergarten playroom: bright daylight through the big windows.",
        2: "Early afternoon, nap time: the curtains are half drawn, so the room is softly dimmed but clearly DAYTIME — warm daylight glows through and around the curtains. Not night: no dark-blue colors, no moon, no stars outside.",
        3: "The same early-afternoon nap time with the curtains drawn: a cozy, softly dimmed room in warm amber-beige tones, daylight glowing around the curtain edges. It is DAYTIME, not night — no deep-blue night colors, no moon, no stars, no lamps.",
        4: DAY, 5: DAY, 6: DAY, 7: DAY, 8: DAY,
        9: "Bright early-afternoon sunshine on an open grassy hill: clear blue sky with a few white clouds. NOT sunset — no orange or pink sky.",
        10: "Still DAYTIME (early afternoon), but the children are in the deepest, shadiest part of the forest under a thick canopy: cool green shade, only thin sunbeams reach the ground. NOT night: no dark-blue night sky, no moon, no stars, no fireflies.",
        11: "Still DAYTIME (early afternoon) in the deep, shady forest under a thick canopy: cool green shade with thin sunbeams. NOT night: no night sky, no moon, no stars, no fireflies.",
        12: "Warm afternoon sunshine in a forest clearing: blue sky, sunbeams.", 13: "Warm afternoon sunshine in a forest clearing: blue sky, sunbeams.",
        14: "Warm afternoon sunshine in a forest clearing: blue sky, sunbeams.", 15: "Warm afternoon sunshine in a forest clearing: blue sky, sunbeams.",
        16: "Warm afternoon sunshine in a forest clearing: blue sky, sunbeams.",
        17: "Late afternoon: warm golden sunlight across a wide meadow, blue sky.",
        18: "Sunset over the valley: the sky glows orange, pink and lavender, warm golden light on everyone; not yet night (no dark-blue sky, no moon). The magic stars are the brightest lights.",
        19: "Mid-afternoon right after nap time: the curtains are open and the room is bright with daylight.",
        20: "Mid-afternoon: the classroom is bright with daylight."}
# 크기: 아이 키(약 115cm)와 견줘서
SCALE = {"d-compy": "as small as a chicken — its back is lower than a child's knee; small enough to sit on Pooh Unni's head like a little hat.",
         "d-trike": "a BABY about as big as a large dog — the top of its frill is level with a child's chest; much smaller than a grown-up Triceratops.",
         "d-brachio": "GIGANTIC — about 13 m tall, as tall as a four-story building. Each leg is as thick as a big old tree trunk and about three times taller than a child; a child beside its foot only reaches its ankle. Its head is high above the treetops.",
         "d-pachy": "about as tall as a grown-up man — clearly taller than the children (its dome head is at about 1.6 m); about 4 m long with its tail.",
         "d-ptera": "enormous wings — about 6 m from wingtip to wingtip, wider than a minibus; its shadow on the ground covers several children.",
         "d-raptor": "only as big as a turkey — its head reaches a child's waist; clearly SMALLER than the children.",
         "d-trex": "GIGANTIC — about 12 m long. Standing, its hips are about 3.5 m high and its head about 4 m above the ground, so a child (115 cm) only reaches the T. rex's knee. "
                   "Its head alone is longer than a child is tall. Even lying down, its back is higher than a grown-up. Never draw it small."}
# 얼굴 · 마음: 그림마다
MOOD = {
 (0, "a"): "Juhwan: confident, joyful. Friends: excited, curious.",
 (1, "a"): "Juhwan: relaxed, proud little smile. Friends: curious, admiring, leaning in.",
 (1, "b"): "Chaebin: curious, asking. Juhwan: answers instantly with a small confident smile.",
 (1, "c"): "Juhwan: cool 'too easy' face, arms folded, shrugging. Hayul: cheerful. Siwoo: amazed, mouth open.",
 (2, "a"): "Chaebin: worried, eyebrows raised, holding the toy carefully. Others: sleepy, getting under their blankets.",
 (2, "b"): "Chaebin: worried, sad eyes. Juhwan: casual shrug, a bit dismissive. Background friends: sleepy, eyes closed or yawning.",
 (2, "c"): "Juhwan: thoughtful — a small caring look as he tucks the handkerchief away (secretly he does worry about the toy); eyes getting heavy.",
 (3, "a"): "Juhwan: sleepy eyes suddenly wide open in surprise and wonder.",
 (3, "b"): "Juhwan: amazed, mouth open. Chaebin and Hayul: just woken up, rubbing their eyes, curious and a little puzzled.",
 (3, "c"): "Everyone: startled and astonished — mouths open in an 'O', eyebrows up, arms flailing. NOT laughing, NOT grinning. Magical, not scary.",
 (4, "a"): "Everyone: dazed and bewildered — they have just landed in a strange place for the first time: rubbing heads, blinking, mouths open, looking around; Chaebin clutches Pooh Unni, a little scared. Nobody laughs or grins.",
 (4, "b"): "Chaebin: anxious, eyes darting around, hugging Pooh Unni tightly. Juhwan: eyes shining with excitement, amazed open smile.",
 (4, "c"): "Juhwan: brave, confident grin. The six friends: still uneasy and unsure — worried eyebrows, glancing around; only one or two start to relax a little. Not everyone smiling.",
 (5, "a"): "Juhwan, Chaebin, Jia: startled — jumping back a little, eyes wide; Chaebin gasps. No smiles yet.",
 (5, "b"): "Chaebin: annoyed, frowning, shouting 'Get down!' (funny, not mean).",
 (5, "c"): "Juhwan: knowing grin, pointing. Chaebin: still a little grumpy but curious.",
 (6, "a"): "Hayul: delighted, counting carefully. Juhwan and Siwoo: charmed, gentle smiles. The baby: shy and cute.",
 (6, "b"): "Juhwan: proud. Hayul: cheering.",
 (6, "c"): "Siwoo: eyes squeezed shut, surprised 'ugh!' face, dripping — funny. Juhwan and Hayul: hands over their mouths, trying not to laugh.",
 (7, "a"): "Somin: tired, eyes half closed. Juhwan: noticing the 'tree' move — eyes wide, mouth open, pointing up.",
 (7, "b"): "All three: awe, mouths open, heads tilted far back. Chaebin: a little scared, holding Pooh Unni close.",
 (7, "c"): "Everyone: thrilled, laughing 'Wheee!', arms up. Chaebin at the front: the happiest, brave now.",
 (8, "a"): "Roun, Juhwan, Jia: wide-eyed, startled by the loud BONK, peeking.",
 (8, "b"): "Roun: curious, asking. Juhwan: explaining like a little teacher, confident.",
 (8, "c"): "Roun and Juhwan: laughing at the dizzy dinosaurs.",
 (9, "a"): "Everyone: excited and amazed, shouting, pointing up.",
 (9, "b"): "Juhwan: firm, wagging a finger, a little smug. Jia and Somin: surprised.",
 (9, "c"): "Juhwan: confident, pointing up. Roun and Hayul: cheering, fists up.",
 (10, "a"): "Everyone: frightened — huddled close, holding each other, eyes wide, lips pressed tight. Nobody smiles.",
 (10, "b"): "Juhwan: whispering, worried. Jia and Siwoo: scared, holding hands. Nobody smiles.",
 (10, "c"): "Roun: comically 'brave' — shouting, yet running away. Juhwan and Chaebin: shocked, mouths open.",
 (11, "a"): "Juhwan and Roun: confused, puzzled.",
 (11, "b"): "Everyone: scared, clinging to each other, looking toward the sound.",
 (11, "c"): "Juhwan: awe — a dinosaur fan meeting his favorite dinosaur — mouth open, a little scared too.",
 (12, "a"): "Everyone: scared and tense, whispering, crouched low. Nobody laughs or grins.",
 (12, "b"): "Juhwan: frustrated, shouting, eyebrows pinched.",
 (12, "c"): "Juhwan: puzzled, embarrassed, scratching his head. Hayul and Somin: worried.",
 (13, "a"): "Juhwan and Chaebin: wondering, thoughtful, gentle.",
 (13, "b"): "Juhwan: careful, curious, peeking.",
 (13, "c"): "T. rex: sad, teary. Juhwan: understanding, compassionate.",
 (14, "a"): "Jia, Roun, Chaebin: very scared, pleading. Juhwan: scared but determined.",
 (14, "b"): "Juhwan: brave but nervous — trembling hand, careful steps, gentle face. T. rex: calm, curious.",
 (14, "c"): "Juhwan: holding his breath, standing very still, brave; NOT laughing. T. rex: gentle, trusting.",
 (15, "a"): "Juhwan: straining with all his strength, cheeks puffed, teeth gritted.",
 (15, "b"): "Everyone: determined, pulling hard together. T. rex: patient.",
 (15, "c"): "Everyone: laughing with relief. T. rex: relieved.",
 (16, "a"): "Juhwan: kind, careful, gentle smile. T. rex: calm, grateful.",
 (16, "b"): "Juhwan: surprised, eyes squeezed shut, starting to laugh. T. rex: affectionate.",
 (16, "c"): "Everyone: laughing out loud. Juhwan: touching his spiky hair, embarrassed but happy. T. rex: happy.",
 (17, "a"): "Everyone: excited, helping each other climb.",
 (17, "b"): "Everyone: joyful, wind in their hair; Roun: shouting with joy.",
 (17, "c"): "Everyone: joyful.",
 (18, "a"): "Everyone: amazed, and a little sad that it is time to go.",
 (18, "b"): "Juhwan: a tender goodbye, eyes closed. T. rex: eyes closed, peaceful.",
 (18, "c"): "Friends: happy, waving goodbye. T. rex: waving.",
 (19, "a"): "Juhwan: just waking up, sleepy blink, confused. Teacher Somi: warm smile.",
 (19, "b"): "Juhwan: sleepy, rubbing his eyes, a little disappointed it was only a dream.",
 (19, "c"): "Teacher Somi, Chaebin, Roun: laughing kindly. Juhwan: puzzled, touching his hair.",
 (20, "a"): "Juhwan: sorry, gentle.",
 (20, "b"): "Juhwan: surprised, amazed.",
 (20, "c"): "Juhwan: warm smile. Chaebin: curious.",
}
SIZE_NAME = {"d-compy": "The Compsognathus is", "d-trike": "The baby Triceratops is", "d-brachio": "The Brachiosaurus is", "d-pachy": "Each Pachycephalosaurus is",
             "d-ptera": "The Pteranodon has", "d-raptor": "Each Velociraptor is", "d-trex": "The Tyrannosaurus rex is"}
STAR_AT = {5: 5, 6: 3, 7: 3, 8: 4, 9: 5, 10: 3, 16: 5}  # 그 쪽에서 별이 켜지는 줄(0부터)

def lit(p, cut):
    """그 그림이 맡은 마지막 줄까지 켜진 별 수"""
    last = max(i for i, c in enumerate(CUTS[p]) if c == cut) if p else 0
    n = sum(1 for q in STAR_AT if q < p)
    return n + (1 if p in STAR_AT and last >= STAR_AT[p] else 0)


# ── 3차 고침(사용자 의견): 7쪽 미끄럼틀은 서 있는 공룡의 머리 → 등, 2~3명만 · 10쪽 도망 장면 빼기 · 17쪽 아픈 발로 달리지 않기 · 손수건은 늘 오른발
del SC[10]["c"]
STAR[10] = "b"  # 대표 그림: 벨로키랍토르가 나타나는 그림
SC[7]["c"] = D("브라키오사우루스가 서 있고, 채빈 · 소민 · 주환이가 높이 든 머리에서 긴 목을 타고 등 쪽으로 주르륵 미끄러져 내려와요. 맨 앞은 채빈이에요.", ["chaebin", "somin", "juhwan", "pooh"], ["d-brachio"], ["hk"],
   "Wheee! The whole Brachiosaurus STANDS on all four legs on the grass, side view, facing LEFT: its big body, back and tail are in the lower RIGHT half of the picture, and its long neck rises from its shoulders diagonally up toward the upper LEFT, where its small gentle head is held high and smiling. "
   "The top of the neck is a long, smooth slide going DOWN from the head to the shoulders and the broad back. Exactly three children slide down it in a row, laughing with arms up: "
   "Chaebin (hugging Pooh Unni) is in front — lowest, almost at the shoulders, about to land softly on the dinosaur's broad back; Somin right behind her in the middle of the neck; Juhwan last, still near the head. "
   "The neck clearly grows out of the dinosaur's body (never a separate tube, never coming out of the ground). The children are tiny next to the dinosaur. The top-right corner shows only sky and leaves (the dinosaur's back stays below it).",
   ["공룡은 네 다리로 서 있음", "머리(왼쪽 위) → 목 → 등(오른쪽)으로 미끄럼", "아이 3명: 맨 앞 채빈, 소민, 주환", "목이 몸통에 붙어 있음"])
SC[14]["c"] = D("티라노(왼쪽, 오른쪽을 봄)의 커다란 콧구멍이 주환이 코앞까지 와서 킁킁 냄새를 맡고, 아픈 오른발(보는 사람 쪽 발)을 천천히 들어 보여요.", ["juhwan"], ["d-trex"], ["hk"],
   "Side view, same direction as the picture before: the T. rex is on the LEFT side of the picture and faces RIGHT toward Juhwan, who stands on the right. It has lowered its giant head (longer than Juhwan is tall) right in front of him — its nostrils almost touch him: sniff, sniff! "
   "Its warm breath only makes his bangs flutter a little; his hair stays normal (NOT standing up). At the same time the T. rex slowly lifts its RIGHT hind foot — the foot NEARER to the viewer — a little off the ground toward him, showing the sole with a big thorn stuck in it. Juhwan stands very still, holding his breath.",
   ["티라노는 왼쪽에서 오른쪽을 봄", "들어 올린 발 = 오른발(보는 사람 쪽)", "주환이 머리는 보통"])
SC[17] = {
 "a": D("티라노가 숲을 향해 크앙! 친구들을 부르고, 일곱 친구는 옆 풀밭에 서서 바라봐요.", ALL + ["pooh"], ["d-trex"], ["tied", "spiky"],
   "A sunny meadow at the edge of the forest. The T. rex stands with its head raised toward the trees and calls out 'Rawr!' — a friendly call, mouth open, eyes kind, not angry. "
   "It stands with most of its weight on its LEFT foot; its RIGHT hind foot, tied with the light-blue handkerchief, rests lightly on the grass. The seven friends stand on the grass beside it (NOT on its back), looking toward the forest; Juhwan (spiky hair) covers his ears playfully. Nobody rides the T. rex.",
   ["사람 7명, 모두 땅에 서 있음", "아무도 티라노를 타지 않음", "손수건 오른발"]),
 "b": D("아기 트리케라톱스와 커다란 브라키오사우루스가 숲에서 다가오고, 로운이가 신나서 두 팔을 들고 소리쳐요.", ["roun", "juhwan", "siwoo"], ["d-trike", "d-brachio"], ["spiky"],
   "The baby Triceratops trots happily out of the ferns toward the children, and behind it the huge Brachiosaurus steps out of the forest, its small head high above the treetops — the children reach only its ankle. "
   "In front, Roun throws both arms up and shouts with joy ('All the dinosaur friends are here!'); Juhwan (spiky hair) and Siwoo smile and wave at the dinosaurs.",
   ["사람 3명(로운 · 주환 · 시우)", "아기 트리케라톱스 + 브라키오사우루스", "크기: 브라키오 ≫ 아이"]),
 "c": D("모두 함께 천천히 걸어요. 티라노는 손수건 묶은 오른발로 조심조심, 브라키오사우루스와 아기 트리케라톱스도 함께, 하늘에는 프테라노돈이 빙글빙글.", ALL + ["pooh"], ["d-trex", "d-trike", "d-brachio", "d-ptera"], ["tied", "spiky"],
   "Wide, calm view across a golden meadow: everyone walks together slowly and gently. The T. rex walks carefully with small steps, its RIGHT hind foot tied with the light-blue handkerchief; the seven children walk on the grass beside it (nobody rides it), some holding hands. "
   "The baby Triceratops trots next to the children, and the Brachiosaurus strolls behind — about three times taller than the T. rex, its head high in the sky. The Pteranodon circles and dances in the sky above. No running, no dust clouds.",
   ["사람 7명, 모두 걸어감", "아무도 타지 않음 · 달리지 않음", "공룡 4종 · 브라키오 > 티라노 > 아기 트리케라톱스", "손수건 오른발"])}
SC[13]["c"] = D("주환이는 아직 바위 뒤에 숨어 있고, 멀리 있는 티라노의 눈에 눈물이 그렁그렁해요. 주환이가 발이 아픈 거라고 깨달아요.", ["juhwan"], ["d-trex"], ["hk"],
   "Juhwan is STILL hiding behind the big mossy rock — he has not moved toward the T. rex yet. Over-the-shoulder view: in the lower-left foreground, Juhwan crouches behind the rock, only his head and hands showing over the top, seen from behind and a little to the side so we see his face in profile. "
   "FAR AWAY across the clearing, about twenty meters off, the gigantic T. rex stands on its left foot, holding its RIGHT hind foot up off the ground; its big golden-brown eye has a large tear rolling down. It is clearly far from Juhwan, with open ground between them. "
   "Juhwan's face softens as he understands: 'It's not angry. Its foot hurts!'",
   ["주환이는 아직 바위 뒤(가까이 가지 않음)", "티라노는 멀리, 사이에 빈 땅", "티라노 눈물 · 오른발을 들고 있음"])
SC[2]["c"] = D("주환이가 자기 이불 위에 앉아 파란 손수건을 반바지 오른쪽 주머니에 쏙 넣어요. 둘레 이불에는 친구 여섯 명이 누워 있어요.", ALL + ["pooh"], [], [],
   "Same nap room as the picture before, seen from a little above. In the front, Juhwan SITS UP on his own futon with the blanket still folded down at his feet (not covering him), so his light-grey shorts are clearly visible. "
   "With his right hand he is pushing a small light-blue handkerchief into the RIGHT pocket of his shorts — the hand, the pocket and the handkerchief are all in plain view, ABOVE the blanket; a corner of the blue cloth still peeks out of the pocket. He is about to lie down. "
   "Around him, on the neighboring futons, the other six friends are already lying down under their blankets, sleepy or asleep: Chaebin (hugging Pooh Unni) on the futon right next to him, glancing at him drowsily; Hayul, Jia, Somin, Roun and Siwoo further back. Everyone in socks, no shoes.",
   ["사람 7명(주환이 앞 · 친구 6명 누워 있음)", "주환이는 앉아 있고 이불은 발 쪽에 접혀 있음", "손 · 주머니 · 손수건이 이불 밖에 다 보임", "신발 없음"])
MOOD[(2, "c")] = "Juhwan: thoughtful, a small caring look as he tucks the handkerchief away (secretly he does worry about the toy). Friends: sleepy, eyes half closed or asleep. Chaebin: drowsy, still a little worried."
MOOD.pop((10, "c"), None)
MOOD.update({(7, "c"): "Chaebin: the happiest, brave now, laughing 'Wheee!'. Somin and Juhwan: thrilled, arms up.",
             (17, "a"): "Everyone: curious and a little surprised by the loud friendly call; Juhwan: smiling, covering his ears.",
             (17, "b"): "Roun: overjoyed, shouting. Juhwan and Siwoo: happy, waving.",
             (17, "c"): "Everyone: calm and happy, gentle smiles. The T. rex: content, walking carefully."})

# ───────── 검사 · 문서 ─────────
TEXT = {int(k): v for k, v in TEXT.items()}
NAMES = {k: v[0] for k, v in KIDS.items()}
NAMES.update({"somi": "소미 선생님"}); NAMES.update({k: v[0] for k, v in DINO.items()})
INDOOR = {1, 2, 3, 19, 20}

def check():
    assert sorted(TEXT) == list(range(1, 21))
    for p, (ko, en) in TEXT.items():
        assert len(ko) == len(en) == len(CUTS[p]), p
        assert set(CUTS[p]) == set(SC[p]), p
        assert STAR[p] in CUTS[p] and STAR[p] != "a", p
        for r in re.findall(r"((.)\2*)", CUTS[p]): assert len(r[0]) <= 2, (p, CUTS[p])
    return sum(len(x[0]) for x in TEXT.values())

def kid(k, extra):
    ko, en, g, hair, outfit = KIDS[k]
    s = f"[CHARACTER] {en}: a 6–7-year-old Korean {g}, exactly the same face, eyes, nose, mouth and hairstyle as the attached character sheet ch-d-{k} ({hair}). Wearing: {outfit}."
    if k == "juhwan":
        if "spiky" in extra: s += " His hair is pushed straight UP into one tall, funny spike (licked by the T. rex)."
        else: s += " His hair is his normal neat hair."
        if "hk" in extra: s += " A corner of a small light-blue handkerchief peeks out of the RIGHT pocket of his shorts (in the pocket, NOT in his hand)."
    if INSIDE: s = s.replace(f", {outfit.split(', ')[-1]}.", ", white socks and NO shoes (children never wear shoes indoors in a Korean kindergarten).")
    return s

INSIDE = False

def prompt(p, cut):
    global INSIDE
    alt, who, dinos, extra, en, chk = SC[p][cut]
    INSIDE = p in INDOOR
    L = [STYLE_IN if p in INDOOR else STYLE, COMP]
    if p in TIME: L.append(f"[TIME & LIGHT] {TIME[p]} Keep exactly this time of day.")
    people = [k for k in who if k in KIDS or k == "somi"]
    for k in who:
        if k in KIDS: L.append(kid(k, extra))
        elif k == "somi": L.append(f"[CHARACTER] {SOMI[1]}: {SOMI[2]}.")
        elif k == "pooh": L.append(f"[TOY] {POOH}.")
    if "book" in extra:
        n = lit(p, cut)
        L.append(BOOK + (f" Right now exactly {n} of the 7 star gems {'glows' if n == 1 else 'glow'} gold and the other {7 - n} {'is' if 7 - n == 1 else 'are'} dark grey." if 4 <= p <= 17 else
                         " Right now all 7 star gems are dark grey (none lit)." if p < 4 else ""))
    if "toy" in extra: L.append(f"[TOY] {TOY}.")
    if "toytied" in extra: L.append(f"[TOY] {TOY.replace('its RIGHT foot is loose and dangles from the leg', 'a light-blue handkerchief is tied around its RIGHT foot like a bandage')}.")
    if "dragonfly" in extra: L.append(f"[ANIMAL] {DRAGONFLY}.")
    for d in dinos:
        s = f"[DINOSAUR] {DINO[d][1]}."
        if d == "d-pachy": s = s.replace("a Pachycephalosaurus:", "TWO Pachycephalosaurus, each:")
        if d == "d-raptor": s = s.replace("a Velociraptor,", "THREE Velociraptors, each")
        if d == "d-trex":
            s += (" A light-blue handkerchief is tied around its RIGHT hind foot like a bandage — its own right foot: when the T. rex faces the right side of the picture this is the foot NEARER to the viewer, when it faces left it is the farther foot. Never on the left foot." if "tied" in extra
                  else " Its RIGHT hind foot is the sore one." + ("" if p == 16 else " No handkerchief or bandage on its feet yet."))
        L.append(s)
        L.append(f"[SIZE] Each child is about 115 cm tall. {SIZE_NAME[d]} {SCALE[d]}")
    if (p, cut) in MOOD: L.append(f"[FACES] {MOOD[(p, cut)]}")
    L.append(f"[SCENE] Picture book \"Juhwan, the Dinosaur Doctor\": {en}")
    n = len(people)
    names = ", ".join(KIDS[k][1] if k in KIDS else SOMI[1] for k in people)
    L.append(f"[CHECK] Exactly {n} {'person' if n == 1 else 'people'} ({names})" + (" clearly shown; the sleeping friends are only soft blanket shapes with no faces" if "bgsleep" in extra else "")
             + ". No extra people. Each child keeps their own face and T-shirt color "
             "(Juhwan navy, Chaebin pink, Hayul purple, Jia red, Somin yellow, Roun orange, Siwoo green). Five fingers on each hand. "
             + ("T. rex arms have exactly two fingers. " if "d-trex" in dinos else "") + "No text anywhere. The top-right corner is natural background."
             + (" Indoors: NO shoes anywhere — not on feet, not beside the futons." if INSIDE else "")
             + (f" Time of day must match [TIME & LIGHT]." if p in TIME else ""))
    return L

def atts(p, cut):
    alt, who, dinos, extra, en, chk = SC[p][cut]
    a = [("ch-pu-basic.png" if k == "pooh" else f"ch-d-{k}.png") for k in who]
    a += [f"ch-{d}.png" for d in dinos]
    if "book" in extra: a.append("ref-d-book.png")
    if {"toy", "toytied"} & set(extra): a.append("ch-d-toytrex.png")
    a.append("dino-p00.png(표지 · 그림체)" if p else "ocean-p00.png(바다 책 · 그림체)")
    if cut != "a": a.append(f"dino-p{p:02d}.png(이 쪽 원래 그림 · 같은 장소)")
    elif p > 1: a.append(f"dino-p{p - 1:02d}.png(앞 쪽 · 이어지게)")
    return a

def build():
    out = []; A = out.append
    blk = lambda *x: "```text\n" + "\n".join(x) + "\n```\n"
    nimg = 1 + sum(len(set(c)) for c in CUTS.values())
    A("# 🦖 「공룡 박사 주환이 — Juhwan, the Dinosaur Doctor」 그림 프롬프트 (뮤즈용)\n")
    A("> 원고(최종본)는 `scripts/story/dino.py`에 그대로 있어요. 이 문서는 그림 만들기용이에요.")
    A(f"> 그림 **{nimg}장**: 캐릭터 → 표지(00) → 장면 01~20 → 중간 그림 40장. 「바다야, 안녕!」처럼 한 그림이 글 2줄까지만 맡아요(앱에서 한 줄씩 읽어요).\n")
    A("## 0. 만들기 전에 꼭 읽어 주세요\n")
    A("1. **프롬프트는 영어**예요. 상자 안 글을 통째로 복사해 주세요. 위에 한국어 요약 · 함께 올릴 그림 · [확인]을 적었어요.")
    A("2. **순서**: ① 친구 일곱 명 · 소미 선생님 캐릭터 → ② 공룡 · 장난감 · 마법 책 → ③ 표지 `dino-p00` → ④ 장면 01~20 → ⑤ 중간 그림(b, c). 먼저 01 · 07 · 14를 만들어 그림체를 확인해 보세요.")
    A("3. **친구 얼굴**: 산타 책 때 쓴 캐릭터 그림(`ch-juhwan2` …, 함께 보내 드린 묶음)을 넣고 **바다 책 그림체로** 다시 그려요. 🔒 아이 사진은 뮤즈에만 올리고 저에게 보내지 마세요.")
    A("4. **그림체**: 「바다야, 안녕!」과 같아요(실사보다 아름다운 영화 같은 빛 + 애니메이션 영화 수준의 사람). 정글 · 산타 그림은 **얼굴 참고로만** 쓰고 그림체는 따르지 않아요.")
    A("5. **뮤즈가 잘 틀리는 곳** — 그림마다 확인해 주세요:")
    A("   - 티셔츠 색: 주환 **남색** · 채빈 **분홍** · 하율 **보라** · 지아 **빨강** · 소민 **노랑** · 로운 **주황** · 시우 **초록** (모든 쪽 같게)")
    A("   - 티라노의 아픈 발은 늘 **오른발**. 파란 손수건은 **16쪽부터** 티라노 오른발에 묶여 있어요(15쪽까지는 없음). 2쪽 · 20쪽 장난감도 **오른발**.")
    A("   - 주환이 머리는 **16쪽 b부터 19쪽까지** 위로 뾰족, 20쪽은 다시 보통 머리.")
    A("   - 티라노 앞발가락 **2개** · 벨로키랍토르는 **깃털**에 아이보다 작음 · 프테라노돈은 **이빨 없는 부리 + 뒤쪽 볏** · 트리케라톱스 뿔 **3개**.")
    A("   - 마법 책 표지의 **별 보석 수**: 5쪽 c부터 1개 → 6쪽 2개 → 7쪽 3개 → 8쪽 4개 → 9쪽 5개 → 10~15쪽 6개 → 16쪽 c부터 7개.")
    A("   - 채빈이 인형 **푸언니**는 앱의 P언니 그림(`ch-pu-basic`: 노란 곰 + 분홍 드레스)을 그대로. 곰돌이 푸가 아니에요.")
    A("   - 그림 속 글자 · 숫자 없음, 피 · 상처 없음.")
    A("6. **[확인]**: 사람 수 · 얼굴 · 티셔츠 색 · 공룡 생김새 · 글자 없음 · 오른쪽 위 모서리가 자연스러운 배경(앱 아이콘 자리). 틀리면 한 가지씩 고쳐 달라고 해 주세요(예: \"티라노 앞발가락을 두 개로\").")
    A("7. **파일 이름**: `dino-p00.png` … `dino-p20.png`, 중간 그림 `dino-p05b.png`처럼요. `00.png`, `05b.png`처럼 짧게 보내셔도 제가 맞춰요. **정사각형(1:1)** 으로 만들어 주세요(바다 책과 같은 화면). 정사각형이 아니어도 자르지 않고 어울리는 색으로 채워요.\n")
    A("## 1. 캐릭터 — 친구 일곱 명 · 소미 선생님\n")
    A("동그라미 그림 · 장면 참고용 `ch-d-…`(초록 배경)을 한 명씩 만들어요.\n")
    for k, (ko, en, g, hair, outfit) in KIDS.items():
        ph = "주환이 사진(🔒 뮤즈에만 · 얼굴), " if k == "juhwan" else ""
        A(f"### {ko} — `ch-d-{k}.png`\n\n첨부: {ph}`ch-{k}2.png`(산타 책 캐릭터 · 얼굴), `ocean-p00.png`(바다 책 · 그림체)\n")
        A(blk(("[TASK] The attached photo shows the real Juhwan: keep his face shape, eyes, nose, smile, hairstyle and hair color clearly recognizable (do not copy the photo's clothes, hat, background or any text). " if k == "juhwan" else "") +
              f"[TASK] Redraw the child from the attached character sheet ch-{k}2 as a character for a premium picture book in the art style of the attached \"Hello, Ocean!\" picture. "
              f"Keep the face shape, eyes, nose, mouth, hairstyle and hair color clearly recognizable ({hair}); only the drawing style and the clothes change. Do not mix in any other child's face.",
              STYLE_IN, f"[CHARACTER] {en}: a 6–7-year-old Korean {g}.", f"[OUTFIT] {outfit}." + (" A corner of a small light-blue handkerchief peeks out of the right shorts pocket." if k == "juhwan" else "")
              + (" Hugging Pooh Unni is NOT needed in this sheet." if k == "chaebin" else ""),
              "[POSE] Standing, facing the viewer, a natural friendly expression" + (" (a slightly cool, confident little smile)" if k == "juhwan" else "") + ", whole body visible.", GREEN))
    A("### 일곱 친구 나란히 — `ch-d-all.png`\n\n첨부: `ch-d-juhwan.png` … `ch-d-siwoo.png` 일곱 장\n")
    A(blk("[TASK] Put the seven attached children side by side in ONE row, same height and scale, copied exactly from their own sheets (do not mix their faces).", STYLE_IN,
          "[ORDER] Left to right: Juhwan (navy T-shirt), Chaebin (pink), Hayul (purple), Jia (red), Somin (yellow), Roun (orange), Siwoo (green).",
          "[POSE] Friendly smiles, whole bodies visible.", GREEN.replace("Exactly one subject, centered", "The row centered")))
    A("### 소미 선생님 — `ch-d-somi.png`\n\n첨부: `ch-somi.png`(산타 책 그림 · 얼굴), `ocean-p00.png`(그림체)\n")
    A(blk("[TASK] Redraw the teacher from the attached sheet ch-somi in the art style of the attached \"Hello, Ocean!\" picture; keep her face, hair and outfit.", STYLE_IN,
          f"[CHARACTER] {SOMI[1]}: {SOMI[2]}.", "[POSE] Standing, facing the viewer, a warm smile, whole body visible.", GREEN))
    A("## 2. 공룡 · 장난감 · 마법 책 (복원도처럼 정확하게)\n")
    for k, (ko, d) in DINO.items():
        A(f"### {ko} — `ch-{k}.png`\n\n첨부: `ocean-p00.png`(그림체)\n")
        A(blk(STYLE.split(" People are")[0] + " Absolutely no text.", f"[DINOSAUR] {d}. Shown whole, in a natural, friendly pose, side view slightly turned to the viewer.", GREEN))
    A("### 장난감 티라노 — `ch-d-toytrex.png`\n")
    A(blk(STYLE_IN.split(" People are")[0] + " Absolutely no text.", f"[TOY] {TOY}. Shown whole, standing, side view slightly turned to the viewer; the loose right foot hangs a little lower than the left.", GREEN))
    A("### 마법 공룡 책 — `ref-d-book.png`\n")
    A(blk(STYLE_IN.split(" People are")[0] + " Absolutely no text.", BOOK, "[POSE] The closed book standing upright, front cover facing the viewer; the first three star gems lit gold, the other four dark grey (to show both states).", GREEN))
    A("## 3. 표지 · 장면 · 중간 그림\n")
    A("> 쪽마다 ① 원래 그림(`dino-pNN`) → ② 중간 그림(b, c) 순서로 만들어요. ⭐는 그 쪽에서 가장 중요한 그림이에요.\n")
    A("### 표지 — `dino-p00.png` · 📕 책장 표지\n")
    A(f"첨부: {', '.join('`' + x + '`' for x in atts(0, 'a'))}  \n[확인] {' · '.join(SC[0]['a'][5])}\n")
    A(blk(*prompt(0, "a")))
    for p in range(1, 21):
        ko, en = TEXT[p]
        ch = CHAPTERS.get(str(p))
        if ch: A(f"## {ch}\n")
        A(f"### {p}쪽\n")
        A("| 줄 | 그림 | 한글 | English |\n|---|---|---|---|")
        for j, (c, k, e) in enumerate(zip(CUTS[p], ko, en), 1): A(f"| {j} | {c} | {k} | {e} |")
        A("")
        for c in sorted(set(CUTS[p])):
            fn = f"dino-p{p:02d}{'' if c == 'a' else c}.png"
            lines = [i + 1 for i, x in enumerate(CUTS[p]) if x == c]
            A(f"#### {'⭐ ' if c == STAR[p] else ''}{SC[p][c][0]} — `{fn}`\n")
            A(f"이 그림에서 읽는 글: {' / '.join(ko[i - 1] for i in lines)}  ")
            A(f"첨부: {', '.join('`' + x + '`' for x in atts(p, c))}  \n[확인] {' · '.join(SC[p][c][5])}\n")
            A(blk(*prompt(p, c)))
    open(os.path.join(ROOT, "docs", "art", "prompts", "dino.md"), "w").write("\n".join(out))

if __name__ == "__main__":
    n = check(); build()
    print("쪽", len(TEXT), "화면", n, "그림", 1 + sum(len(set(c)) for c in CUTS.values()))

# ───────── 앱 데이터 ─────────
# 동그라미 그림(화면 구석): 그 줄의 주인공 — 산타 책 캐릭터 그림(ch-<이름>2)을 그대로 써요 · 공룡은 공룡 그림 친구
KID_KO = {"주환": "juhwan2", "채빈": "chaebin2", "하율": "hayul2", "지아": "jia2", "소민": "somin2", "로운": "roun2", "시우": "siwoo2"}
DINO_KO = ("콤프소그나투스", "트리케라톱스", "브라키오사우루스", "파키케팔로사우루스", "프테라노돈", "벨로키랍토르", "랍토르", "티라노", "공룡")
CIRCLE_FIX = {(8, 0): 'sall', (1, 1): 'sall', (1, 3): 'sall', (2, 1): 'chaebin2', (2, 3): 'juhwan2', (3, 1): 'juhwan2', (3, 2): 'juhwan2', (4, 4): 'juhwan2', (5, 3): 'chaebin2', (6, 2): 'juhwan2', (7, 2): 'dino', (7, 3): 'juhwan2', (8, 3): 'juhwan2', (9, 1): 'sall', (9, 4): 'juhwan2', (9, 5): 'sall', (10, 2): 'juhwan2', (10, 3): 'sall', (11, 4): 'juhwan2', (12, 3): 'juhwan2', (14, 0): 'sall', (19, 0): 'somi', (19, 2): 'juhwan2', (19, 3): 'juhwan2', (19, 4): 'somi', (20, 4): 'chaebin2'}  # (쪽, 줄): 손으로 고친 동그라미
def circle(p, i, ko, prev):
    if (p, i) in CIRCLE_FIX: return CIRCLE_FIX[(p, i)]
    if "선생님" in ko: return "somi"
    if "푸언니" in ko and not any(n in ko for n in KID_KO): return "pu-basic"
    for n, k in sorted(KID_KO.items(), key=lambda x: ko.find(x[0]) if x[0] in ko else 99):
        if n in ko: return k
    if any(d in ko for d in DINO_KO) and "장난감" not in ko: return "dino"
    if any(w in ko for w in ("친구", "모두", "일곱", "다 함께", "우리")): return "sall"
    return prev or "juhwan2"

# 별 일곱 개: 이름을 맞혀 별이 켜지는 줄(쪽: 줄 번호 0부터) — 그 줄부터 켜져요
STAR_AT = {5: 5, 6: 3, 7: 3, 8: 4, 9: 5, 10: 3, 16: 5}

def ts():
    pages, prev = [], None
    for p in range(1, 21):
        for i, (k, e) in enumerate(zip(*TEXT[p])):
            c = circle(p, i, k, prev); prev = c
            pages.append(f"    [{json.dumps(k, ensure_ascii=False)}, {json.dumps(c)}, {json.dumps(e, ensure_ascii=False)}, {p - 1}],")
    cuts = "[" + ",".join(json.dumps(CUTS[p]) for p in range(1, 21)) + "]"
    scenes = []
    for p in range(1, 21):
        alts = {c: SC[p][c][0] for c in sorted(SC[p]) if c != "a"}
        scenes.append(f"    dinoS({p}, {json.dumps(SC[p]['a'][0], ensure_ascii=False)}, {json.dumps(alts, ensure_ascii=False)}),")
    return "\n".join(pages), cuts, "\n".join(scenes), SC[0]["a"][0]

if "--ts" in sys.argv:
    a, b, c, d = ts(); json.dump({"pages": a, "cuts": b, "scenes": c, "cover": d}, open(sys.argv[-1], "w"), ensure_ascii=False)
