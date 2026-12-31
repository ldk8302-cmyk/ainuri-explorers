# 🟢 「푸동이와 초록 단추」(Pu-dong and the Green Button) — 푸언니 3편(1편 pu · 2편 pu2 의 후속편). 새로 지은 이야기(받은 원고 최종본)
#   한 줄 = 한 화면(한글 한 줄 + 영어 한 줄). 한글은 받은 원고 그대로예요(한 글자도 바꾸지 않아요). 영어는 일곱 줄만 다듬었어요(4 · 5 · 6 · 10 · 14 · 18 · 19쪽).
#   python3 scripts/story/pu3.py            → 원고 검사
#   python3 scripts/story/pu3.py --write    → src/data/stories.ts 의 pu3 책 · src/art/tales.ts 의 장면 설명을 다시 써요(손으로 고치지 않아요)
#   그림 프롬프트는 scripts/story/pu3_art.py → docs/art/prompts/pu3-all.md
# ✅ 제작 전 점검표
#   1 저작권: 새로 지은 이야기 · 유명한 곰 이름과 상표 없음 / 2 아이 보호: 프롬프트에 실명 없음, 사진은 저장소에 넣지 않음 / 3 분위기: 푸언니는 울지도 젖지도 않음, 어둠은 이불 속처럼 따뜻함
#   4 한글: 지난 일("~했어요")로 통일, 한 줄 60자 이하 / 5 영어: 문법 · 쉬운 낱말 · 같은 순서 확인 / 6 쪽 나누기: 한 그림에 3화면 이하
#   7 그림: 가로 4:3, 단추 표 · 옷 표를 프롬프트마다 적음 / 8 목소리: 1 · 2편 그대로 + 아빠(papa)만 새로 / 9 소리 크기: level.py --check / 10 화면: tests/e2e/pu3.spec.ts
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")

TITLE, TITLE_EN = "푸동이와 초록 단추", "Pu-dong and the Green Button"
PRE = False  # 배포할 때 False 로 바꾸고 ON 에 나온 날을 적어요(사용자가 "배포해 줘"라고 할 때만)
ON = "2026-12-31"
# 쪽: [[한글 줄 …], [영어 줄 …]]
TEXT = {
 1: [
  [
   "방울 양말에서 나온 초록 단추를 꾹꾹 눌러도, 길은 열리지 않았어요.",
   "채은이가 단추를 톡톡 두드리며 말했어요. \"언니, 단추가 쿨쿨 자나 봐.\"",
   "채빈이가 단추를 머리맡 상자에 넣으며 말했어요. \"그럼 깰 때까지 기다리자.\"",
   "눈이 내리고, 눈이 녹고, 노란 꽃이 피었어요.",
   "채빈이는 한 뼘 더 자랐어요. 이제 자전거도 탈 수 있었어요!"
  ],
  [
   "They pushed and pushed the green button from the bell sock. But no road opened.",
   "Chae-eun tapped it and said, “I think it’s sleeping.”",
   "Chaebin put it in a little box by the bed and said, “Let’s wait until it wakes up.”",
   "Snow fell. Snow melted. Then yellow flowers opened.",
   "Chaebin was taller now. She could even ride a bike!"
  ]
 ],
 2: [
  [
   "채빈이는 날마다 바빴어요. 자전거도 타고, 친구들이랑 스티커도 모았어요.",
   "푸언니는 침대 위에서 채빈이를 기다렸어요.",
   "채빈이가 문을 나서며 말했어요. \"이따가 놀자, 푸언니!\"",
   "다음 날에도 채빈이가 말했어요. \"이따가, 이따가!\"",
   "'이따가'는 자꾸자꾸 길어졌어요."
  ],
  [
   "Chaebin was busy every day. She rode her bike and collected stickers with her friends.",
   "Pu Unni waited for her on the bed.",
   "Chaebin went out the door and said, “Let’s play later, Pu Unni!”",
   "The next day, Chaebin said, “Later, later!”",
   "“Later” got longer and longer."
  ]
 ],
 3: [
  [
   "채은이가 푸언니를 들고 와서 말했어요. \"언니, 푸언니가 심심해 보여.\"",
   "채빈이가 스티커를 붙이며 말했어요. \"나 지금 바빠.\"",
   "채은이가 푸언니 볼에 뽀뽀하며 말했어요. \"언니, 오늘은 같이 데리고 나가자!\"",
   "채빈이가 웃으며 말했어요. \"좋아. 푸언니도 놀이터 가자!\"",
   "푸언니의 까만 눈이 반짝이는 것 같았어요."
  ],
  [
   "Chae-eun brought Pu Unni and said, “Pu Unni looks bored.”",
   "Chaebin put on a sticker and said, “I’m busy now.”",
   "Chae-eun kissed Pu Unni’s cheek and said, “Let’s take her with us today!”",
   "Chaebin smiled and said, “OK. Let’s go to the playground, Pu Unni!”",
   "Pu Unni’s black eyes seemed to shine."
  ]
 ],
 4: [
  [
   "놀이터에는 새로 생긴 커다란 미끄럼틀이 있었어요!",
   "채빈이가 푸언니를 벤치에 앉히고 말했어요. \"여기서 잠깐만 기다려.\"",
   "슝, 한 번 더! 슝, 또 한 번 더!",
   "후드득후드득, 갑자기 비가 내렸어요.",
   "엄마가 우산을 펴며 외쳤어요. \"얘들아, 얼른 집에 가자!\"",
   "모두 뛰어갔어요. 벤치에는 푸언니만 남았어요."
  ],
  [
   "There was a big new slide at the playground!",
   "Chaebin put Pu Unni on a bench and said, “Wait here for a minute.”",
   "Whee, one more time! Whee, one more!",
   "Drip, drop! Suddenly, it started to rain.",
   "Mom opened an umbrella and shouted, “Let’s hurry home!”",
   "Everyone ran. Only Pu Unni was left on the bench."
  ]
 ],
 5: [
  [
   "그날 밤, 채빈이는 이불 속에서 옆자리를 더듬었어요. 텅 비어 있었어요.",
   "채빈이가 벌떡 일어나 외쳤어요. \"푸언니! 푸언니가 없어!\"",
   "채은이가 눈을 비비며 말했어요. \"나 기억나. 놀이터 벤치!\"",
   "채빈이는 아빠 손을 잡고 빗속을 달려갔어요.",
   "벤치는 비어 있었어요. 반짝이는 동그란 발자국 하나만 남아 있었어요."
  ],
  [
   "That night, Chaebin reached out in bed. The spot next to her was empty.",
   "Chaebin sat up and shouted, “Pu Unni! Pu Unni is gone!”",
   "Chae-eun rubbed her eyes and said, “I remember. The bench at the playground!”",
   "Chaebin held Dad’s hand and ran through the rain.",
   "The bench was empty. There was only one round, shining footprint."
  ]
 ],
 6: [
  [
   "집에 돌아온 채빈이가 창가의 분홍 장갑을 보며 울먹였어요. \"안 잊겠다고 했는데, 또 잊어버렸어.\"",
   "채은이가 언니를 꼭 안아 주었어요.",
   "똑! 눈물 한 방울이 머리맡 상자 속 초록 단추에 떨어졌어요.",
   "반짝, 잠자던 단추가 눈을 떴어요. 이불 속에 초록 길이 열렸어요!",
   "채빈이는 덜컥 겁이 났어요. 지켜 줄 푸언니가 옆에 없었으니까요.",
   "채빈이가 초록 단추를 꼭 쥐고 말했어요. \"그래도 갈래. 이번에는 내가 찾으러 갈 거야!\""
  ],
  [
   "Back home, Chaebin looked at the pink mitten by the window. She cried, “I said I would never forget. But I forgot again.”",
   "Chae-eun gave her a big hug.",
   "Plop! A tear fell on the green button in the little box.",
   "Flash! The sleeping button woke up. A green road opened under the blanket!",
   "Chaebin was scared. Pu Unni was not there to keep her safe.",
   "Chaebin held the green button tight and said, “I’ll still go. This time, I’ll find her!”"
  ]
 ],
 7: [
  [
   "초록 길 끝에서 파란 등불이 흔들렸어요. 파랑이였어요!",
   "파랑이가 단추를 보며 말했어요. \"초록 단추가 깨어났구나! 누가 아주 보고 싶을 때 눈을 뜨는 단추야.\"",
   "파랑이가 길을 비추며 말했어요. \"여기는 푸언니의 추억의 길이야. 너를 기다리며 이 길을 걸어갔어.\"",
   "채빈이가 고개를 숙이고 물었어요. \"푸언니가 많이 슬퍼했어?\"",
   "파랑이가 채빈이 손을 잡고 말했어요. \"기다리는 마음은 내가 잘 알아. 발자국을 따라가 보자.\"",
   "채빈이가 푸언니를 생각하자, 동그란 발자국이 하나둘 켜졌어요.",
   "채은이가 폴짝 뛰며 외쳤어요. \"푸언니 발자국이다!\""
  ],
  [
   "At the end of the green road, a blue lantern waved. It was Blue!",
   "Blue looked at the button and said, “The green button is awake! It wakes up when you really miss someone.”",
   "Blue held up the lantern and said, “This is Pu Unni’s Memory Road. She walked this way while she waited for you.”",
   "Chaebin looked down and asked, “Was she very sad?”",
   "Blue held her hand and said, “I know how it feels to wait. Let’s follow her footprints.”",
   "Chaebin thought of Pu Unni. Round footprints lit up, one by one.",
   "Chae-eun jumped up and shouted, “Pu Unni’s footprints!”"
  ]
 ],
 8: [
  [
   "첫 번째 발자국 앞에 반짝이는 유리 집이 있었어요.",
   "채은이가 유리에 코를 붙이고 외쳤어요. \"인형 뽑기다!\"",
   "인형들 사이에 푸언니가 앉아 있었어요. 누군가를 기다리는 얼굴이었어요.",
   "그때 한 남자와 여자가 손을 꼭 잡고 다가왔어요.",
   "채빈이가 눈을 동그랗게 뜨고 외쳤어요. \"어? 우리 엄마 아빠야!\"",
   "파랑이가 속삭였어요. \"네가 태어나기도 훨씬 전이야.\""
  ],
  [
   "By the first footprint, there was a shiny glass house.",
   "Chae-eun put her nose on the glass and shouted, “It’s a claw machine!”",
   "Pu Unni sat with the other dolls. She was waiting for someone.",
   "Then a man and a woman came, hand in hand.",
   "Chaebin’s eyes got big. She shouted, “Oh! It’s Mom and Dad!”",
   "Blue whispered, “This was long before you were born.”"
  ]
 ],
 9: [
  [
   "지이잉, 집게가 푸언니를 잡았어요. 앗, 툭 떨어졌어요!",
   "아빠가 주먹을 꼭 쥐고 말했어요. \"딱 한 번만 더!\"",
   "지이잉! 이번에는 푸언니가 두 팔로 집게를 꼭 붙잡았어요.",
   "대롱대롱, 대롱대롱…… 쿵!",
   "엄마가 푸언니를 안고 웃으며 말했어요. \"우리한테 와 줘서 고마워!\"",
   "푸언니가 아주 작게 속삭였어요. \"드디어 찾았다, 내 두 번째 집!\""
  ],
  [
   "Whirr! The claw picked up Pu Unni. Oh no, it dropped her!",
   "Dad made a fist and said, “Just one more time!”",
   "Whirr! This time, Pu Unni held on to the claw with both arms.",
   "Swing, swing, swing... Thump!",
   "Mom hugged Pu Unni, smiled, and said, “Thank you for coming to us!”",
   "Pu Unni whispered, “I found it! My second home!”"
  ]
 ],
 10: [
  [
   "다음 발자국은 커다란 비행기 안으로 이어졌어요.",
   "푸언니가 초록 단추가 달린 분홍 원피스를 입고 의자에 앉아 있었어요.",
   "아빠가 안전띠를 매 주며 말했어요. \"찰칵! 푸언니도 출발 준비 끝!\"",
   "비행기가 슈우웅 날아오르자, 푸언니는 창문에 코를 대고 반짝이는 불빛을 보았어요.",
   "채은이가 부러워하며 말했어요. \"우아, 자기 자리도 있어! 과자도 받았을까?\""
  ],
  [
   "The next footprints went into a big airplane.",
   "Pu Unni was in a seat. Her pink dress had a green button on it.",
   "Dad put her seat belt on and said, “Click! Pu Unni is ready to go, too!”",
   "Whoosh! The plane flew up. Pu Unni put her nose on the window and looked at the lights.",
   "Chae-eun said, “Wow, she has her own seat! Did she get snacks, too?”"
  ]
 ],
 11: [
  [
   "철썩, 철썩! 이번에는 겨울 바다였어요.",
   "엄마 아빠는 모래밭에 앉아 차를 마시고, 푸언니는 컵 옆에서 파도를 보았어요.",
   "휘잉! 바람이 불자, 원피스에서 초록 단추가 똑 떨어졌어요.",
   "단추는 데굴데굴 굴러 모래 속으로 쏙 들어갔어요.",
   "파랑이가 깜짝 놀라 외쳤어요. \"저건 내가 바닷가에서 주운 단추야! 방울 양말에 넣어 뒀는데!\"",
   "채빈이가 손안의 단추를 꼭 쥐고 말했어요. \"푸언니 단추였구나. 내가 돌려줄게.\""
  ],
  [
   "Splash, splash! Now they were at the winter sea.",
   "Mom and Dad sat on the sand and had warm tea. Pu Unni sat by a cup and watched the waves.",
   "Whoosh! The wind blew, and a green button fell off her dress.",
   "It rolled and rolled, and went into the sand.",
   "Blue was surprised and shouted, “I found that button on the beach! I put it in the bell sock!”",
   "Chaebin held the button in her hand and said, “It’s Pu Unni’s button. I’ll give it back to her.”"
  ]
 ],
 12: [
  [
   "발자국이 하늘로, 하늘로 올라갔어요. 구름에 닿을 만큼 높은 탑이었어요!",
   "채빈이가 채은이 손을 꼭 잡고 말했어요. \"너무 높아. 다리가 떨려.\"",
   "채은이가 언니 손을 당기며 말했어요. \"언니, 나만 봐. 하나, 둘, 하나, 둘!\"",
   "꼭대기 창가에 푸언니가 앉아 있었어요. 강물 위로 노란 불빛이 반짝였어요.",
   "푸언니가 불빛을 보며 혼잣말했어요. \"내 동생은 언제 올까?\"",
   "채빈이가 고개를 갸웃하며 말했어요. \"푸언니한테 동생이 있어?\""
  ],
  [
   "The footprints went up, up, up. It was a very tall tower!",
   "Chaebin held Chae-eun’s hand and said, “It’s so high. My legs are shaking.”",
   "Chae-eun pulled her hand and said, “Just look at me. One, two, one, two!”",
   "Pu Unni sat by the window at the top. Yellow lights shone on the river.",
   "Pu Unni looked at the lights and said softly, “When will my little sister come?”",
   "Chaebin asked, “Does Pu Unni have a little sister?”"
  ]
 ],
 13: [
  [
   "눈 오는 밤, 엄마가 푸언니에게 커다란 방울 모자를 씌워 주었어요.",
   "빨강, 파랑, 초록! 꼬마 전구가 푸언니를 감싸고 반짝였어요.",
   "채은이가 전구 불빛에 맞춰 엉덩이를 씰룩씰룩 흔들었어요.",
   "하지만 채빈이는 웃지 않았어요.",
   "채빈이가 작게 말했어요. \"엄마도, 아빠도, 푸언니도 있는데 나는 없어. 나는 어디 있어?\""
  ],
  [
   "It was a snowy night. Mom put a big pom-pom hat on Pu Unni.",
   "Red, blue, green! Little lights shone all around her.",
   "Chae-eun danced with the lights. Wiggle, wiggle!",
   "But Chaebin did not smile.",
   "Chaebin said softly, “Mom, Dad, and Pu Unni are all here. But where am I?”"
  ]
 ],
 14: [
  [
   "그때, 발자국이 뚝 끊겼어요. 앞은 온통 깜깜했어요.",
   "파랑이가 말했어요. \"여기까지는 네가 태어나기 전이야. 그래서 너는 없고, 기억도 안 나는 거야.\"",
   "채은이가 고개를 끄덕이며 말했어요. \"아하! 그래서 기억 대장인 나도 몰랐구나!\"",
   "채빈이가 깜깜한 길을 보며 물었어요. \"그럼 이제 내가 나와?\"",
   "파랑이가 빙긋 웃었어요. 콩닥, 콩닥, 콩닥, 작은 소리가 들렸어요.",
   "채빈이가 깜깜한 길에 손을 넣으며 말했어요. \"이불 속처럼 따뜻해. 하나도 안 무서워.\""
  ],
  [
   "Then the footprints stopped. It was all dark ahead.",
   "Blue said, “All of this was before you were born. You were not here, so you can’t remember it.”",
   "Chae-eun nodded and said, “Aha! That’s why even I didn’t know it!”",
   "Chaebin looked at the dark road and asked, “So will I be in the next one?”",
   "Blue smiled. Thump, thump, thump! They heard a little sound.",
   "Chaebin put her hand into the dark and said, “It’s warm, like a blanket. I’m not scared at all.”"
  ]
 ],
 15: [
  [
   "채빈이는 눈을 감고 가만히 귀를 기울였어요. 이번에는 노래가 들렸어요.",
   "아주 작고 포근한 노래였어요. \"자장자장, 자장자장.\"",
   "채빈이가 눈을 번쩍 뜨며 말했어요. \"내 자장노래야! 누가 부르는 거지?\"",
   "채빈이는 고운 목소리로 노래를 따라 불렀어요.",
   "반짝! 노래가 닿는 곳마다 발자국이 다시 켜졌어요.",
   "깜깜하던 길이 노란 불빛으로 환해졌어요."
  ],
  [
   "Chaebin closed her eyes and listened. Now she heard a song.",
   "It was a soft, warm song. “Sleep, sleep, little one.”",
   "Chaebin opened her eyes and said, “That’s my sleepy song! Who is singing it?”",
   "Chaebin sang along in her sweet voice.",
   "Flash! The footprints lit up again.",
   "Warm yellow light filled the dark road."
  ]
 ],
 16: [
  [
   "노래를 따라가니, 꽃무늬 이불이 있는 따뜻한 방이 나왔어요.",
   "엄마의 배가 보름달처럼 동그랬어요.",
   "푸언니가 엄마 배에 귀를 대고 노래하고 있었어요. \"자장자장, 우리 푸동이.\"",
   "채빈이가 깜짝 놀라 속삭였어요. \"내 자장노래를 푸언니가 먼저 불렀어!\"",
   "콩! 배 속에서 작은 발이 푸언니의 볼을 찼어요.",
   "푸언니가 활짝 웃으며 말했어요. \"푸동아, 나는 푸언니야. 빨리 만나자!\"",
   "푸언니가 배를 살살 토닥이며 말했어요. \"걱정 마. 내가 지켜 줄게!\""
  ],
  [
   "They followed the song to a warm room with a flower blanket.",
   "Mom’s belly was round like a full moon.",
   "Pu Unni put her ear on Mom’s belly and sang, “Sleep, sleep, my Pu-dong.”",
   "Chaebin was surprised and whispered, “Pu Unni sang my sleepy song first!”",
   "Bump! A tiny foot kicked Pu Unni’s cheek.",
   "Pu Unni gave a big smile and said, “Hi, Pu-dong. I’m Pu Unni. See you soon!”",
   "Pu Unni patted the belly and said, “Don’t worry. I’ll keep you safe!”"
  ]
 ],
 17: [
  [
   "채빈이가 작은 목소리로 물었어요. \"푸동이가 누구야?\"",
   "그때 추억 속 엄마가 배를 쓰다듬으며 말했어요. \"너는 푸언니 동생이니까, 푸동이야.\"",
   "채빈이가 두 손을 가슴에 대고 말했어요. \"나야……. 내가 푸동이였어!\"",
   "다음 발자국이 켜졌어요. 하얀 이불에 싸인 아기가 새근새근 자고 있었어요.",
   "엄마도 아빠도 잠든 밤, 푸언니가 무서운 꿈을 휙휙 쫓아 주었어요.",
   "푸언니가 아기에게 속삭였어요. \"푸동아, 드디어 만났네. 정말 오래 기다렸어.\""
  ],
  [
   "Chaebin asked in a small voice, “Who is Pu-dong?”",
   "In the memory, Mom touched her belly and said, “You are Pu Unni’s little sister. So you are Pu-dong!”",
   "Chaebin put her hands on her heart and said, “It’s me... I was Pu-dong!”",
   "The next footprint lit up. A baby was sleeping in a white blanket.",
   "Mom and Dad were asleep, too. Pu Unni chased the bad dreams away. Swoosh, swoosh!",
   "Pu Unni whispered to the baby, “Hi, Pu-dong. I waited so long for you.”"
  ]
 ],
 18: [
  [
   "아기가 첫걸음을 뗀 날에도, 푸언니가 옆에 있었어요.",
   "채은이가 언니 옷을 당기며 물었어요. \"나는? 나는 언제 나와?\"",
   "발자국 하나가 더 켜졌어요. 꼬마 채빈이와 푸언니가 엄마의 동그란 배를 안고 있었어요.",
   "꼬마 채빈이가 배에 대고 말했어요. \"채동아, 안녕! 채빈이 동생 채동아!\"",
   "채은이가 엉덩이춤을 추며 외쳤어요. \"나는 채동이다!\"",
   "채빈이가 어린이집에 처음 간 날에도, 푸언니는 채빈이 품에 있었어요.",
   "채빈이가 눈물을 글썽이며 말했어요. \"푸언니는 한 번도 나를 잊은 적이 없었어.\""
  ],
  [
   "When the baby took her first steps, Pu Unni was right there.",
   "Chae-eun pulled her sister’s sleeve and asked, “What about me? When do I come?”",
   "One more footprint lit up. Little Chaebin and Pu Unni were hugging Mom’s round belly.",
   "Little Chaebin said to the belly, “Hi, Chae-dong! You are my little sister!”",
   "Chae-eun did her wiggle dance and shouted, “I was Chae-dong!”",
   "On Chaebin’s first day of preschool, Pu Unni was in her arms.",
   "Chaebin had tears in her eyes and said, “Pu Unni never forgot me. Not even once.”"
  ]
 ],
 19: [
  [
   "마지막 발자국은 놀이터 벤치 앞에서 멈췄어요. 보슬비가 내리고 있었어요.",
   "푸언니는 커다란 우산꽃 아래에 포근하게 앉아, 콧노래를 부르고 있었어요.",
   "푸언니가 옆자리를 톡톡 닦으며 말했어요. \"푸동이가 오면 여기 앉아야지.\"",
   "채은이가 달려가려다 멈추고 말했어요. \"언니가 먼저 가.\"",
   "채빈이가 작게 말했어요. \"푸언니가 나를 미워하면 어떡해?\"",
   "파랑이가 등을 토닥이며 말했어요. \"네가 나를 찾아왔을 때, 나는 정말 기뻤어. 푸언니도 그럴 거야.\""
  ],
  [
   "The last footprint stopped at the playground bench. Soft rain was falling.",
   "Pu Unni was cozy under a big umbrella flower. She was humming a song.",
   "Pu Unni wiped the seat next to her and said, “Pu-dong can sit here.”",
   "Chae-eun started to run. Then she stopped and said, “You go first.”",
   "Chaebin said softly, “What if she is mad at me?”",
   "Blue patted her back and said, “When you came to find me, I was so happy. Pu Unni will be happy, too.”"
  ]
 ],
 20: [
  [
   "채빈이는 깊이 숨을 들이마셨어요. 그리고 빗속으로 뛰어들었어요!",
   "찰박, 찰박, 찰박!",
   "채빈이가 온 힘을 다해 외쳤어요. \"언니! 푸동이가 왔어!\"",
   "푸언니가 고개를 들었어요. 까만 눈이 동그래졌어요.",
   "푸언니가 벤치에서 뛰어내리며 외쳤어요. \"푸동아!\"",
   "둘은 우산꽃 아래에서 와락 껴안았어요."
  ],
  [
   "Chaebin took a deep breath. Then she ran into the rain!",
   "Splash, splash, splash!",
   "Chaebin shouted as loud as she could, “Unni! Pu-dong is here!”",
   "Pu Unni looked up. Her black eyes got big.",
   "Pu Unni jumped off the bench and shouted, “Pu-dong!”",
   "They hugged each other tight under the umbrella flower."
  ]
 ],
 21: [
  [
   "채빈이가 울먹이며 말했어요. \"미안해. 나만 신나게 놀고, 언니를 잊어버렸어.\"",
   "푸언니가 채빈이의 눈물을 닦아 주며 말했어요. \"조금 심심했어. 그래도 네가 올 줄 알았어.\"",
   "채빈이가 물었어요. \"어떻게 알았어?\"",
   "푸언니가 방긋 웃으며 말했어요. \"나는 기다리기 대장이잖아. 네가 태어날 때까지 기다렸는걸!\"",
   "채은이가 둘을 한꺼번에 안으며 말했어요. \"나도 안아 줘! 채동이도 왔어!\"",
   "비가 그치고, 하늘에 별이 하나둘 떴어요."
  ],
  [
   "Chaebin had tears in her eyes and said, “I’m sorry. I was having fun, and I forgot you.”",
   "Pu Unni wiped her tears and said, “I was a little bored. But I knew you would come.”",
   "Chaebin asked, “How did you know?”",
   "Pu Unni smiled and said, “I’m good at waiting. I waited for you to be born!”",
   "Chae-eun hugged them both and said, “Hug me, too! Chae-dong is here!”",
   "The rain stopped. Stars came out, one by one."
  ]
 ],
 22: [
  [
   "채빈이가 초록 단추를 푸언니의 원피스에 달아 주었어요. 꼭 맞았어요!",
   "채빈이가 새끼손가락을 내밀며 말했어요. \"다시는 언니를 안 잃어버릴게. 약속!\"",
   "푸언니가 고개를 끄덕이며 말했어요. \"약속! 그런데 푸동아, 많이 커도 괜찮아.\"",
   "푸언니가 채빈이를 꼭 안고 말했어요. \"친구들이랑 신나게 놀아. 가끔 이렇게 안아 주면 돼.\"",
   "채은이가 손을 번쩍 들고 말했어요. \"언니가 깜빡하면 내가 말해 줄게! 나는 기억 대장이야!\"",
   "추억의 길이 초록빛으로 환해지자, 파랑이가 등불을 흔들며 외쳤어요. \"또 만나자!\""
  ],
  [
   "Chaebin put the green button back on Pu Unni’s dress. It was just right!",
   "Chaebin held out her little finger and said, “I’ll never lose you again. I promise!”",
   "Pu Unni nodded and said, “I promise, too! And Pu-dong, it’s OK to grow up.”",
   "Pu Unni hugged her tight and said, “Have fun with your friends. Just give me a hug sometimes.”",
   "Chae-eun raised her hand and said, “If you forget, I’ll tell you! I remember everything!”",
   "Green light filled Memory Road. Blue waved the lantern and shouted, “See you soon!”"
  ]
 ],
 23: [
  [
   "아침이에요. 채빈이는 눈을 뜨자마자 옆자리를 만져 보았어요.",
   "푸언니가 다시 방긋 웃는 인형이 되어 누워 있었어요! 원피스에서 초록 단추가 반짝였어요.",
   "엄마가 깜짝 놀라 말했어요. \"어머, 푸언니가 돌아왔네! 이 단추는 옛날에 잃어버린 건데?\"",
   "채빈이가 엄마를 안으며 물었어요. \"엄마, 내가 푸동이였지?\"",
   "엄마가 웃으며 낡은 사진첩을 펼쳤어요. 비행기, 바다, 높은 탑, 그리고 아기 푸동이!",
   "채은이가 사진을 가리키며 외쳤어요. \"다 우리가 갔던 데야!\""
  ],
  [
   "It was morning. Chaebin opened her eyes and reached out.",
   "Pu Unni was right there! She was a smiling doll again. The green button shone on her dress.",
   "Mom was surprised and said, “Oh! Pu Unni is back! And this is the button we lost long ago!”",
   "Chaebin hugged Mom and asked, “Mom, was I Pu-dong?”",
   "Mom smiled and opened an old photo book. They saw a plane, the sea, a tall tower, and baby Pu-dong!",
   "Chae-eun pointed at the photos and shouted, “We went to all of those places!”"
  ]
 ],
 24: [
  [
   "그날 오후, 채빈이는 푸언니를 등에 꼭 업고 놀이터에 갔어요.",
   "채빈이가 친구들에게 말했어요. \"우리 언니야. 내가 태어나기 전부터 나를 기다려 줬어!\"",
   "이번에는 둘이 함께 미끄럼틀을 탔어요. 슝, 한 번 더!",
   "집에 갈 시간이 되자, 채빈이는 푸언니부터 꼭 안았어요.",
   "그때, 푸언니의 품에서 무언가 톡 떨어졌어요.",
   "채은이가 눈을 반짝이며 외쳤어요. \"언니! 분홍 단추야!\"",
   "푸언니가 한쪽 눈을 찡긋했어요."
  ],
  [
   "That afternoon, Chaebin carried Pu Unni on her back to the playground.",
   "Chaebin told her friends, “This is my big sister. She waited for me even before I was born!”",
   "This time, they went down the slide together. Whee, one more time!",
   "When it was time to go home, Chaebin hugged Pu Unni first.",
   "Just then, something fell out of Pu Unni’s arms.",
   "Chae-eun’s eyes were shining. She shouted, “Look! It’s a pink button!”",
   "Pu Unni winked."
  ]
 ],
}

# 쪽마다 어느 그림을 보여 줄지(a = ⭐ 그 쪽 그림, b · c · d … = 사이 그림)
CUTS = {1: "bbcaa", 2: "baacc", 3: "bbaaa", 4: "bacdde", 5: "bbbda", 6: "bbcaad", 7: "bbcccaa", 8: "bbaacc", 9: "bbaacc", 10: "bbacc", 11: "bbccaa", 12: "bccaaa", 13: "aaacc", 14: "bbccaa", 15: "bbaaad", 16: "bbaacdd", 17: "bbcdaa", 18: "bbddefa", 19: "aaaccd", 20: "bbcdda", 21: "bbccad", 22: "bccaee", 23: "aabbdd", 24: "bbacdde"}
# 그림 설명(한글 · 화면 읽기 프로그램용)
SCENE_KO = {
 0: "밤하늘 아래 초록빛 추억의 길을 손잡고 걷는 채빈이와 채은이, 파란 등불을 든 파랑이, 길 끝 우산꽃 아래 작게 보이는 푸언니",
 1: "녹아 가는 눈 옆으로 노란 개나리가 핀 길에서 안전모를 쓰고 활짝 웃으며 자전거를 타는 채빈이",
 2: "침대 위에 앉아 있는 푸언니와, 문가에서 손을 흔들고 나가는 채빈이",
 3: "푸언니 볼에 뽀뽀하는 채은이와 그 모습을 보고 웃는 채빈이",
 4: "나무 벤치에 푸언니를 앉히고 손가락 하나를 세우며 말하는 채빈이, 뒤에 커다란 미끄럼틀",
 5: "빈 벤치 위에서 노랗게 반짝이는 동그란 발자국 하나, 그 앞에 선 채빈이와 아빠의 뒷모습",
 6: "남색 별 이불이 들리며 그 속에 초록빛 길이 열리는 순간, 놀란 두 자매",
 7: "어두운 길 위로 하나둘 켜지는 동그란 발자국, 폴짝 뛰는 채은이와 채빈이와 파랑이",
 8: "반짝이는 유리 집 안에서 인형들 사이에 앉은 푸언니, 유리 밖에서 손잡고 다가오는 남자와 여자",
 9: "두 팔로 집게를 꼭 붙잡고 대롱대롱 매달린 푸언니",
 10: "비행기 의자에 앉은 푸언니에게 안전띠를 매 주는 아빠와 옆자리의 엄마",
 11: "겨울 바닷가에서 손안의 초록 단추를 보는 채빈이와 깜짝 놀란 파랑이, 멀리 파도를 보는 푸언니",
 12: "높은 탑 창가에 앉아 노란 불빛이 켜진 강을 보는 푸언니, 뒤에서 고개를 갸웃하는 채빈이",
 13: "눈 오는 밤, 푸언니에게 커다란 방울 모자를 씌워 주는 엄마와 전구 줄을 든 아빠, 엉덩이춤을 추는 채은이",
 14: "따뜻한 어둠에 손을 넣은 채빈이, 손끝에서 은은하게 번지는 주황빛",
 15: "노래하는 채빈이와, 노래가 금빛 실처럼 흘러 하나씩 켜지는 발자국",
 16: "엄마의 동그란 배에 귀를 대고 노래하는 푸언니, 문가에서 놀라 바라보는 채빈이",
 17: "엄마 아빠가 잠든 밤, 아기 침대 옆에서 작은 회색 꿈 구름을 쫓는 푸언니",
 18: "둥근 빛 속 추억들에 둘러싸여 눈물을 글썽이며 웃는 채빈이",
 19: "보슬비 내리는 놀이터, 커다란 우산꽃 아래 벤치에서 콧노래하며 옆자리를 닦는 푸언니",
 20: "우산꽃 아래에서 와락 껴안은 채빈이와 푸언니",
 21: "언니와 푸언니를 한꺼번에 끌어안은 채은이, 볼을 맞대고 웃는 셋",
 22: "푸언니를 안고 눈을 감은 채빈이, 원피스에서 은은하게 빛나는 초록 단추",
 23: "아침 햇살이 드는 침대에서 푸언니를 발견하고 활짝 웃는 채빈이, 옆에서 자는 채은이",
 24: "푸언니를 무릎에 꼭 안고 커다란 미끄럼틀을 내려오는 채빈이",
}
QUIZ = [  # 첫 보기가 정답(앱이 보기 순서를 섞어요)
    ("Where did Chaebin leave Pu Unni? (채빈이는 푸언니를 어디에 두고 왔나요?)", ["On a bench (벤치)", "On a bus (버스)", "In the kitchen (부엌)"]),
    ("What woke up the green button? (무엇이 초록 단추를 깨웠나요?)", ["A tear (눈물)", "The wind (바람)", "A bell (방울)"]),
    ("Where did the green button come from? (초록 단추는 원래 어디에 달려 있었나요?)", ["Pu Unni’s dress (푸언니의 원피스)", "Blue’s scarf (파랑이의 목도리)", "Mom’s hat (엄마의 모자)"]),
    ("Who was Pu-dong? (푸동이는 누구였나요?)", ["Chaebin (채빈이)", "Chae-eun (채은이)", "Blue (파랑이)"]),
    ("What did Chaebin and Pu Unni do together at the end? (마지막에 둘은 함께 무엇을 했나요?)", ["They went down the slide. (미끄럼틀을 탔어요)", "They made bread. (빵을 만들었어요)", "They rode a bike. (자전거를 탔어요)"]),
]

# 동그라미 그림: 그 줄에서 말하거나 움직이는 사람 · 곰(1 · 2편과 같은 방법)
#   엄마 · 아빠 동그라미(p3-mom · p3-dad)는 기준 그림(pu3-ref1)에서 잘라요. 받은 그림을 다듬어 앱에 넣는 것은 scripts/art/pu3_img.py
WHO = [("푸언니", "pu-basic"), ("파랑이", "p-blue"), ("채은", "chaeeun"), ("채빈", "chaebin2"), ("엄마", "p3-mom"), ("아빠", "p3-dad")]
#   15쪽(80번)의 노래는 누가 부르는지 아직 비밀이라 채빈이로 둬요. 17쪽에서 밝혀지기 전에는 푸동이가 누구인지 동그라미로도 알려 주지 않아요
FIX = {"놀이터에는 새로": "chaebin2", "똑! 눈물": "chaebin2", "반짝, 잠자던 단추가": "chaebin2", "휘잉! 바람이": "pu-basic", "단추는 데굴데굴": "pu-basic",
       "엄마도 아빠도 잠든 밤": "pu-basic"}  # 이름이 먼저 나오지만 다른 친구가 움직이는 줄
def circle(ko, prev):
    for s, k in FIX.items():
        if ko.startswith(s): return k
    first = min(((ko.find(w), i, k) for i, (w, k) in enumerate(WHO) if w in ko), default=None)
    return first[2] if first else (prev or "chaebin2")

def check():
    assert sorted(TEXT) == list(range(1, 25)) and len(QUIZ) == 5
    n = 0
    for p, (ko, en) in TEXT.items():
        assert len(ko) == len(en) == len(CUTS[p]), p
        for k, e in zip(ko, en): assert k and e and not k.endswith("\\") and not e.startswith(">"), (p, k)
        n += len(ko)
    return n

def book():
    J = lambda x: json.dumps(x, ensure_ascii=False)
    out, prev = [], None
    for p in range(1, 25):
        for k, e in zip(*TEXT[p]):
            prev = circle(k, prev); out.append(f"    [{J(k)}, {J(prev)}, {J(e)}, {p - 1}]")
    cuts = ",".join(J(CUTS[p]) for p in range(1, 25))
    quiz = ",\n".join(f"    {{ q: {J(q)}, opts: [{', '.join(J(x) for x in o)}], a: {J(o[0])} }}" for q, o in QUIZ)
    return f'  {{ k: "pu3", cat: "blue", {"pre: true, " if PRE else ""}on: "{ON}", title: {J(TITLE)}, en: {J(TITLE_EN)}, cuts: [{cuts}], pages: [\n' + ",\n".join(out) + "\n  ], quiz: [\n" + quiz + "\n  ] }"

def write():
    f = os.path.join(ROOT, "src/data/stories.ts"); s = open(f).read(); END = r"\n  \] \}(?=,?\n(?:  \{ k: |\];))"  # 다음 책이 있든 없든 이 책의 끝까지만
    if '{ k: "pu3"' in s: s = re.sub(r'  \{ k: "pu3".*?' + END, lambda m: book(), s, count=1, flags=re.S)
    else: s = re.sub(r'(  \{ k: "ballet".*?' + END + ")", lambda m: m[1] + ",\n" + book(), s, count=1, flags=re.S)
    assert s.count('{ k: "pu3"') == 1 and s.count('{ k: "ballet"') == 1; open(f, "w").write(s)
    f = os.path.join(ROOT, "src/art/tales.ts"); s = open(f).read()
    sc = "  pu3: [\n" + ",\n".join(f"    puS({p}, {json.dumps(SCENE_KO[p], ensure_ascii=False)})" for p in range(1, 25)) + "\n  ],\n"
    s = re.sub(r"  pu3: \[\n.*?\n  \],\n", "", s, flags=re.S).replace("  pu2: [\n", sc + "  pu2: [\n", 1)
    s = re.sub(r'(const PU3_COVER = \{ n: )"[^"]*"', lambda m: m[1] + json.dumps(SCENE_KO[0], ensure_ascii=False), s)
    assert s.count("  pu3: [") == 1; open(f, "w").write(s)

if __name__ == "__main__":
    print("쪽", len(TEXT), "화면", check())
    if "--write" in sys.argv: write(); print("stories.ts · tales.ts 를 다시 썼어요")
