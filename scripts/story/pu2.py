# 🔵 「파란 단추의 비밀」(The Secret of the Blue Button) — 「푸언니 마을의 노란 등불」의 후속편. 새로 지은 이야기(받은 원고 최종본)
#   한 줄 = 한 화면(한글 한 줄 + 영어 한 줄). 한글은 받은 원고 그대로이고, 확인받은 다섯 줄(1 · 4 · 5 · 11 · 20쪽)만 바꿨어요. 영어는 다듬은 최종본이에요.
#   python3 scripts/story/pu2.py            → 원고 검사
#   python3 scripts/story/pu2.py --write    → src/data/stories.ts 의 pu2 책 · src/art/tales.ts 의 장면 설명을 다시 써요(손으로 고치지 않아요)
# ✅ 점검표: 저작권(새로 지은 이야기) · 아이 보호(프롬프트에 실명 없음) · 분위기(무서운 장면도 귀엽게, 따뜻한 끝) · 한글(지난 일로 통일) · 영어(점검 끝) · 쪽 나누기(한 그림에 3화면 이하)
#   남은 것: 그림 받기 · 새 목소리(파랑이 · 부엉이 할머니 · 이불 유령 · 그림자 대장) · 녹음 · 소리 크기
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")

TITLE, TITLE_EN = "파란 단추의 비밀", "The Secret of the Blue Button"
PRE = False  # 배포할 때 False 로 바꾸고 ON 에 나온 날을 적어요
ON = "2026-12-26"
# 쪽: [[한글 줄 …], [영어 줄 …]]
TEXT = {
 1: [
  [
   "봄이 가고, 여름이 가고, 빨간 나뭇잎이 떨어졌어요.",
   "채빈이는 키가 훌쩍 자랐고, 채은이는 신발이 작아졌어요.",
   "푸언니 마을에 다녀온 일도 먼 꿈처럼 희미해졌어요.",
   "그날 밤 깜빡이던 파란 단추도 다시 잠들더니, 어디론가 사라졌어요.",
   "채빈이가 푸언니를 안고 물었어요. \"푸언니, 그건 꿈이었을까?\"",
   "푸언니는 아무 말 없이 방긋 웃기만 했어요."
  ],
  [
   "Spring went by. Summer went by. Red leaves began to fall.",
   "Chaebin was much taller now. Chae-eun’s shoes were too small.",
   "Their trip to Pu Unni’s village felt like a dream from long ago.",
   "The blue button blinked that night, but it went back to sleep. Then it was gone.",
   "Chaebin hugged Pu Unni and asked, “Pu Unni, was it just a dream?”",
   "Pu Unni said nothing. She just smiled."
  ]
 ],
 2: [
  [
   "어느 날 밤, 채은이가 토끼 인형을 찾다가 장난감 상자를 뒤집었어요. 와르르!",
   "맨 밑에서 파란 단추가 데구루루 굴러 나왔어요.",
   "채은이가 눈을 동그랗게 뜨고 외쳤어요. \"언니, 나 기억나! 파랑이 단추야!\"",
   "채빈이가 작게 말했어요. \"맞아……. 우리가 잊고 있었어.\"",
   "잠들어 있던 단추가 희미하게 깜빡, 깜빡!"
  ],
  [
   "One night, Chae-eun was looking for her toy rabbit. She turned the toy box upside down. Crash!",
   "The blue button rolled out from the very bottom.",
   "Chae-eun’s eyes got big. She shouted, “I remember! It’s Blue’s button!”",
   "Chaebin said softly, “You’re right... We forgot about it.”",
   "The sleeping button woke up with a soft light. Blink, blink!"
  ]
 ],
 3: [
  [
   "파란 빛이 닿자, 푸언니 발의 노란 단추도 반짝! 푸언니가 벌떡 일어났어요.",
   "푸언니가 활짝 웃으며 말했어요. \"오랜만이야, 채빈아! 채은아!\"",
   "채은이가 펄쩍 뛰며 외쳤어요. \"언니! 푸언니가 또 말해!\"",
   "채빈이는 눈이 동그래졌다가, 금세 눈물이 핑 돌았어요.",
   "채빈이가 푸언니를 와락 안으며 말했어요. \"꿈이 아니었어! 정말 보고 싶었어!\"",
   "푸언니가 채빈이를 토닥이며 말했어요. \"나도. 나는 늘 네 곁에 있었어.\""
  ],
  [
   "The blue light touched the yellow button on Pu Unni’s foot. Blink! Pu Unni jumped up!",
   "Pu Unni gave a big smile and said, “It’s been a long time, Chaebin and Chae-eun!”",
   "Chae-eun jumped up and shouted, “Look! Pu Unni is talking again!”",
   "Chaebin’s eyes got big. Then they filled with happy tears.",
   "Chaebin hugged Pu Unni tight and said, “It wasn’t a dream! I missed you so much!”",
   "Pu Unni patted her back and said, “I missed you, too. I was always right beside you.”"
  ]
 ],
 4: [
  [
   "푸언니가 별 손수건을 망토처럼 두르고 말했어요. \"파랑이가 아직 집에 못 왔어. 같이 찾으러 가자!\"",
   "채빈이가 창밖을 보며 말했어요. \"너무 깜깜해. 유령이 나오면 어떡해?\"",
   "푸언니가 가슴을 쭉 펴고 말했어요. \"걱정 마. 내가 지켜 줄게!\"",
   "채빈이가 웃으며 말했어요. \"푸언니랑 함께라면 하나도 안 무서워!\"",
   "채은이가 엉덩이춤을 추며 외쳤어요. \"푸언니 출동!\"",
   "채빈이가 두 단추를 가만히 살펴보다가 말했어요. \"알았다! 둘을 같이 눌러 보자.\"",
   "하나, 둘, 셋, 꾹! 이불 속에 파란 길이 열렸어요!"
  ],
  [
   "Pu Unni put on a star cloth like a cape and said, “Blue is still not home. Let’s go and find Blue!”",
   "Chaebin looked out the window and said, “It’s so dark. What if there are ghosts?”",
   "Pu Unni stood tall and said, “Don’t worry. I’ll keep you safe!”",
   "Chaebin smiled and said, “I’m not scared at all when I’m with you!”",
   "Chae-eun did her wiggle dance and shouted, “Let’s go, Pu Unni!”",
   "Chaebin looked closely at the two buttons and said, “I know! Let’s push them together.”",
   "One, two, three, push! A blue road opened under the blanket!"
  ]
 ],
 5: [
  [
   "푸언니 마을에는 노란 등불이 반짝였어요. 파랑이네 집만 아직도 깜깜했어요.",
   "푸언니 엄마가 별빵을 안겨 주며 말했어요. \"파랑이가 여행을 떠난 지 참 오래됐단다.\"",
   "푸언니 아빠가 낡은 지도를 펼치며 말했어요. \"파란 단추가 없으면 파랑이네 등불도 못 켜고, 이 지도도 볼 수 없단다.\"",
   "채은이가 주머니에서 단추를 꺼내며 외쳤어요. \"파란 단추, 여기 있어요!\"",
   "파란 빛이 닿자, 지도에 고래와 거꾸로 숲과 은빛 호수가 나타났어요.",
   "채빈이가 지도를 꼭 쥐고 말했어요. \"우리가 파랑이를 꼭 찾아올게요!\"",
   "채은이가 볼록한 볼로 말했어요. \"별빵 하나만 더 먹고요!\""
  ],
  [
   "Yellow lanterns were shining in Pu Unni’s village. Only Blue’s house was still dark.",
   "Pu Unni’s mom gave them star bread and said, “Blue went on a trip a long time ago.”",
   "Pu Unni’s dad opened an old map and said, “Without the blue button, we can’t light Blue’s lantern or read this map.”",
   "Chae-eun took the button out of her pocket and shouted, “The blue button is right here!”",
   "The blue light touched the map. Now they could see a whale, an upside-down forest, and a silver lake!",
   "Chaebin held the map tight and said, “We will bring Blue home!”",
   "Chae-eun’s cheeks were full. She said, “One more piece of star bread first, please!”"
  ]
 ],
 6: [
  [
   "친구 사과푸가 솜구름 배를 태워 주었어요. 배는 구름 바다로 둥실 떠올랐어요.",
   "채은이가 배 끝에서 춤을 추다가 외쳤어요. \"어, 어어어!\"",
   "휙! 푸언니가 날아가 채은이를 안고 말했어요. \"걱정 마. 내가 지켜 줄게!\"",
   "섬만큼 커다란 고래가 나타나자, 채빈이가 외쳤어요. \"지도에 있던 털실 고래야!\"",
   "고래가 입을 크게 벌리더니…… 꿀꺽! 배를 삼켜 버렸어요!"
  ],
  [
   "Their friend Apple Pu gave them a ride in a cloud boat. It floated up into a sea of clouds.",
   "Chae-eun was dancing at the end of the boat. She shouted, “Oh, oh, oh no!”",
   "Swoosh! Pu Unni flew to her, held her tight, and said, “Don’t worry. I’ll keep you safe!”",
   "They saw a whale as big as an island. Chaebin shouted, “It’s the yarn whale from the map!”",
   "The whale opened its mouth wide and... GULP! It ate the boat!"
  ]
 ],
 7: [
  [
   "고래 배 속은 깜깜하지 않았어요. 별이 가득한 음악회장이었어요!",
   "채빈이가 별 하나를 건드리자, 딩동! 맑은 소리가 났어요.",
   "채은이가 별 위를 폴짝폴짝 뛰며 외쳤어요. \"도, 레, 미! 재밌다!\"",
   "고래가 간지러워서 들썩들썩했어요. 에, 에, 에취!",
   "솜구름 배가 하늘 높이 슈우웅 날아갔어요."
  ],
  [
   "It was not dark inside the whale. It was a music hall full of stars!",
   "Chaebin touched a star. Ding-dong! It made a pretty sound.",
   "Chae-eun hopped from star to star and shouted, “Do, re, mi! This is fun!”",
   "It tickled! The whale shook and shook. Ah, ah, ACHOO!",
   "WHOOSH! The cloud boat flew high up into the sky."
  ]
 ],
 8: [
  [
   "배가 내린 곳은 거꾸로 숲이었어요.",
   "나무는 하늘에서 자라고, 비는 땅에서 하늘로 톡톡 올라갔어요.",
   "분홍 물고기들이 나뭇가지 사이를 헤엄쳐 다녔어요.",
   "채은이가 거꾸로 걸으며 깔깔 웃었어요. \"언니, 내 머리 좀 봐!\"",
   "채빈이가 나뭇가지를 가리키며 말했어요. \"저기 봐! 파란 털실이야!\""
  ],
  [
   "The boat landed in the Upside-Down Forest.",
   "Trees grew down from the sky, and rain went up from the ground. Drip, drop!",
   "Pink fish swam in and out of the branches.",
   "Chae-eun walked upside down. She laughed and said, “Look at my hair!”",
   "Chaebin pointed at a branch and said, “Look over there! It’s blue yarn!”"
  ]
 ],
 9: [
  [
   "사과푸가 털실을 보고 외쳤어요. \"파랑이 목도리에서 풀린 실이야!\"",
   "채빈이가 눈을 반짝이며 말했어요. \"이 실을 따라가면 파랑이가 있을 거야.\"",
   "솜구름 배는 실을 따라 무지개를 넘고, 은빛 호수를 건넜어요.",
   "호수에서는 둥근 달님이 어푸어푸 세수를 하고 있었어요.",
   "채은이가 손을 흔들며 외쳤어요. \"달님, 코에 거품 묻었어요!\""
  ],
  [
   "Apple Pu saw the yarn and shouted, “It came from Blue’s scarf!”",
   "Chaebin’s eyes were shining. She said, “Let’s follow the yarn. Then we can find Blue!”",
   "The cloud boat followed the yarn over a rainbow and across the silver lake.",
   "In the lake, the round moon was washing its face. Splash, splash!",
   "Chae-eun waved and shouted, “Moon, you have bubbles on your nose!”"
  ]
 ],
 10: [
  [
   "실을 따라가니, 잊어버린 것들의 섬이 나왔어요.",
   "짝 잃은 양말들이 새처럼 날고, 오래된 우산들이 꽃처럼 피어 있었어요.",
   "채은이가 양말 새를 쫓아가며 외쳤어요. \"앗, 내 양말이다! 거기 서!\"",
   "작은 분홍 장갑 하나가 채빈이에게 손을 흔들었어요.",
   "채빈이가 깜짝 놀라 말했어요. \"내가 아기 때 끼던 장갑이야!\""
  ],
  [
   "They followed the yarn to the Island of Forgotten Things.",
   "Lost socks flew like birds, and old umbrellas opened like flowers.",
   "Chae-eun ran after a sock bird and shouted, “Hey, that’s my sock! Stop!”",
   "A little pink mitten waved at Chaebin.",
   "Chaebin was surprised and said, “I wore that mitten when I was a baby!”"
  ]
 ],
 11: [
  [
   "섬을 지키는 부엉이 할머니가 말했어요. \"오래 잊힌 것들은 모두 여기로 온단다.\"",
   "채빈이가 물었어요. \"파랑이도 여기 왔어요?\"",
   "부엉이 할머니가 고개를 끄덕였어요. \"집에 오다가 자기 집 등불만 꺼진 걸 보고, 모두 자기를 잊은 줄 알더구나.\"",
   "채빈이가 분홍 장갑을 꼭 안고 말했어요. \"이제 안 잊을게. 파랑이도 꼭 찾을게!\"",
   "파란 실은 저 멀리 깜깜섬으로 이어져 있었어요."
  ],
  [
   "Grandma Owl took care of the island. She said, “Things come here when they are forgotten for a long time.”",
   "Chaebin asked, “Did Blue come here, too?”",
   "Grandma Owl nodded and said, “Yes. Blue was coming home and saw only one dark lantern. It was Blue’s! Blue thought, ‘Everyone forgot me.’”",
   "Chaebin hugged the pink mitten and said, “I won’t forget you again. And I’ll find Blue!”",
   "The blue yarn went on and on, all the way to Dark Island."
  ]
 ],
 12: [
  [
   "깜깜섬으로 가는 길에 하얀 안개가 스르르 몰려왔어요.",
   "안개 속에서 이상한 소리가 났어요. \"우우우우!\"",
   "하얀 유령들이 배를 빙글빙글 돌았어요!",
   "사과푸가 납작 엎드리며 외쳤어요. \"유, 유령이다!\"",
   "채은이는 눈을 가리고, 손가락 사이로 살짝 보았어요.",
   "채빈이가 푸언니 손을 꼭 잡고 말했어요. \"괜찮아. 우리한테는 푸언니가 있어!\""
  ],
  [
   "On the way to Dark Island, white fog rolled in.",
   "A strange sound came from the fog. “Woooooo!”",
   "White ghosts flew around and around the boat!",
   "Apple Pu lay down flat and shouted, “G-g-ghosts!”",
   "Chae-eun covered her eyes, but she peeked through her fingers.",
   "Chaebin held Pu Unni’s hand tight and said, “It’s OK. We have Pu Unni!”"
  ]
 ],
 13: [
  [
   "푸언니가 배 앞에 우뚝 서서 외쳤어요. \"푸언니 파워, 반짝!\"",
   "푸언니가 유령들을 하나씩 안아 주었어요. 꼬옥! 꼬옥! 꼬옥!",
   "유령들이 깔깔 웃었어요. \"아하하, 간지러워! 따뜻해!\"",
   "알고 보니, 유령들은 심심한 아기 이불이었어요!",
   "이불 유령이 속삭였어요. \"조심해. 깜깜섬에는 그림자 대장이 있어.\"",
   "채은이가 주먹을 쥐고 말했어요. \"대장? 내가 이길 거야!\""
  ],
  [
   "Pu Unni stood tall at the front of the boat and shouted, “Pu Unni Power, SHINE!”",
   "Pu Unni hugged the ghosts one by one. Hug! Hug! Hug!",
   "The ghosts laughed and said, “Ha ha ha! That tickles! You’re so warm!”",
   "They were not real ghosts. They were just bored baby blankets!",
   "A blanket ghost said softly, “Be careful. The Shadow King is on Dark Island.”",
   "Chae-eun made a fist and said, “A king? I will win!”"
  ]
 ],
 14: [
  [
   "배가 깜깜섬에 닿았어요. 쿵. 쿵. 쿵! 산만큼 큰 그림자가 일어났어요!",
   "그림자 대장이 외쳤어요. \"저리 가!\"",
   "푸언니가 번개처럼 날아오르며 외쳤어요. \"내 친구들은 내가 지킨다!\"",
   "반짝! 휙! 빙글! 그림자 대장이 뒤로 물러났어요.",
   "채은이가 폴짝폴짝 뛰며 응원했어요. \"푸언니, 이겨라!\""
  ],
  [
   "The boat came to Dark Island. Boom. Boom. BOOM! A shadow as big as a mountain stood up!",
   "The Shadow King shouted, “Go away!”",
   "Pu Unni flew up like lightning and shouted, “I’ll keep my friends safe!”",
   "Shine! Swoosh! Spin! The Shadow King moved back.",
   "Chae-eun jumped up and down and shouted, “Go, Pu Unni, go!”"
  ]
 ],
 15: [
  [
   "그런데 그림자 대장이 점점 더 커졌어요.",
   "푸언니는 친구들 앞을 막고, 또 막아 주었어요.",
   "노란 단추의 빛이 깜빡, 깜빡, 작아졌어요.",
   "푸언니가 휘청 떨어지자, 채빈이가 달려가 두 팔로 받았어요.",
   "푸언니가 졸린 눈으로 말했어요. \"힘을 다 썼나 봐. 조금만 쉴게.\""
  ],
  [
   "But the Shadow King got bigger and bigger.",
   "Pu Unni stood in front of her friends and kept them safe, again and again.",
   "The yellow button’s light got smaller. Blink... blink...",
   "Pu Unni began to fall. Chaebin ran and caught her in her arms!",
   "Pu Unni’s eyes were sleepy. She said, “I think I used all my power. I’ll rest a little.”"
  ]
 ],
 16: [
  [
   "채빈이는 속으로 생각했어요. '나 혼자 할 수 있을까?'",
   "푸언니가 채빈이 손을 꼭 쥐고 말했어요. \"채빈아, 너한테도 힘이 있어.\"",
   "채빈이는 품속의 푸언니를 바라보았어요. 늘 채빈이를 지켜 주던 푸언니였어요.",
   "채빈이가 별 망토를 어깨에 두르고 말했어요. \"걱정 마. 이번에는 내가 지켜 줄게!\""
  ],
  [
   "Chaebin thought, “Can I do it all by myself?”",
   "Pu Unni held her hand tight and said, “Chaebin, you have power, too.”",
   "Chaebin looked at Pu Unni in her arms. Pu Unni always kept her safe.",
   "Chaebin put on the star cape and said, “Don’t worry. This time, I’ll keep you safe!”"
  ]
 ],
 17: [
  [
   "채은이가 푸언니를 받아 안고 말했어요. \"언니, 푸언니는 내가 지킬게!\"",
   "채빈이는 그림자 대장을 가만히, 아주 가만히 살펴보았어요.",
   "파란 실이 그림자 밑으로 쏙 들어가 있었어요!",
   "실 끝에서 작은 발 두 개가 덜덜 떨고 있었어요.",
   "채빈이가 다정하게 물었어요. \"혹시…… 너, 파랑이니?\""
  ],
  [
   "Chae-eun took Pu Unni in her arms and said, “I’ll keep Pu Unni safe!”",
   "Chaebin looked at the Shadow King very, very carefully.",
   "The blue yarn went right under the shadow!",
   "At the end of the yarn, two tiny feet were shaking.",
   "Chaebin asked in a kind voice, “Are you... Blue?”"
  ]
 ],
 18: [
  [
   "그림자 대장이 소리쳤어요. \"오지 마! 다들 나를 잊었잖아!\"",
   "채빈이는 한 발, 또 한 발 다가갔어요. 다리가 떨렸지만 멈추지 않았어요.",
   "채빈이가 고운 목소리로 노래했어요. \"자장자장, 괜찮아. 우리가 너를 찾아왔어.\"",
   "포근한 노래가 깜깜섬에 울려 퍼졌어요.",
   "그림자가 작아지고, 작아지고, 또 작아졌어요."
  ],
  [
   "The Shadow King shouted, “Don’t come closer! Everyone forgot me!”",
   "One step. Then one more step. Chaebin’s legs were shaking, but she did not stop.",
   "Chaebin sang in a sweet voice, “Sleep, sleep, it’s OK. We came to find you.”",
   "Her warm song filled all of Dark Island.",
   "The shadow got smaller, and smaller, and smaller."
  ]
 ],
 19: [
  [
   "그림자가 사라지자, 작은 파란 곰이 나타났어요. 파랑이였어요!",
   "파랑이가 훌쩍이며 말했어요. \"외로울수록 내 그림자가 자꾸 커졌어.\"",
   "채빈이가 파랑이를 꼭 안고 말했어요. \"늦어서 미안해. 이제 같이 집에 가자.\"",
   "채빈이가 별빵을 나누어 주며 물었어요. \"배고팠지?\"",
   "파랑이가 별빵을 앙 물고 활짝 웃었어요.",
   "채은이가 입을 크게 벌리고 말했어요. \"나도 한 입!\""
  ],
  [
   "The shadow was gone, and there was a little blue bear. It was Blue!",
   "Blue cried a little and said, “When I felt lonely, my shadow got bigger and bigger.”",
   "Chaebin hugged Blue tight and said, “I’m sorry we’re late. Let’s go home together.”",
   "Chaebin shared her star bread and asked, “Are you hungry?”",
   "Blue took a big bite of star bread and gave a big smile.",
   "Chae-eun opened her mouth wide and said, “One bite for me, too!”"
  ]
 ],
 20: [
  [
   "채은이가 파란 단추를 꺼내 꼭 쥐고 말했어요. \"이거…… 내가 찾은 보물인데.\"",
   "채은이는 언니를 보고, 품속의 푸언니를 보았어요.",
   "채은이가 단추를 쑥 내밀며 말했어요. \"언니도 나한테 푸언니를 나눠 줬어. 자, 네 거야!\"",
   "파랑이가 단추를 가슴에 대고 꾹 눌렀어요. 화아악! 깜깜섬이 파랗게 빛났어요.",
   "반짝! 푸언니의 노란 단추에도 다시 불이 켜졌어요."
  ],
  [
   "Chae-eun took out the blue button, held it tight, and said, “But this is... the treasure I found.”",
   "Chae-eun looked at her sister. Then she looked at Pu Unni in her arms.",
   "Chae-eun held out the button and said, “My sister shared Pu Unni with me. Here, this is yours!”",
   "Blue held the button close and pushed it. FLASH! Dark Island was full of blue light.",
   "Blink! Pu Unni’s yellow button was bright again, too."
  ]
 ],
 21: [
  [
   "푸언니가 눈을 번쩍 뜨고 말했어요. \"채빈아, 네가 우리 모두를 지켜 줬구나!\"",
   "채빈이의 노래를 듣고 온 털실 고래가 모두를 등에 태우고 마을로 날아갔어요.",
   "파랑이가 창가 등불에 파란 단추를 달고 꾹 눌렀어요.",
   "오래 깜깜하던 집에 파란 등불이 환하게 켜졌어요!",
   "푸언니 엄마가 파랑이를 안고 말했어요. \"어서 와. 우리는 늘 너를 기다렸단다.\""
  ],
  [
   "Pu Unni opened her eyes wide and said, “Chaebin, you kept us all safe!”",
   "The yarn whale heard Chaebin’s song and came. It carried everyone to the village on its back.",
   "Blue put the blue button on the lantern in the window and pushed it.",
   "The house was dark for a long time. Now its blue lantern was shining!",
   "Pu Unni’s mom hugged Blue and said, “Welcome home. We were always waiting for you.”"
  ]
 ],
 22: [
  [
   "언덕에서 잔치가 열렸어요. 채은이는 따라온 이불 유령들과 엉덩이춤을 추었어요.",
   "파랑이가 여행에서 가져온 별 배지를 채빈이에게 달아 주며 말했어요. \"제일 용감한 친구에게!\"",
   "채은이가 발을 동동 구르며 물었어요. \"나는? 나는?\"",
   "파랑이가 방울 양말을 신겨 주며 말했어요. \"제일 기억을 잘하는 친구에게!\"",
   "딸랑딸랑! 채은이가 더 신나게 춤을 추었어요."
  ],
  [
   "There was a party on the hill. The blanket ghosts came, too, and Chae-eun danced with them. Wiggle, wiggle!",
   "Blue gave Chaebin a star badge from the trip and said, “This is for the bravest friend!”",
   "Chae-eun stamped her feet and asked, “What about me? What about me?”",
   "Blue put bell socks on her feet and said, “These are for the friend who remembers best!”",
   "Jingle, jingle! Chae-eun danced even more happily."
  ]
 ],
 23: [
  [
   "집으로 가는 길에 채빈이가 물었어요. \"푸언니는 무서운 게 없어?\"",
   "푸언니가 속삭였어요. \"나도 가끔 무서워. 그런데 네가 안아 주면 힘이 나.\"",
   "채빈이가 눈을 반짝이며 말했어요. \"나도 그래! 푸언니를 안으면 용기가 나.\"",
   "푸언니가 웃으며 말했어요. \"그럼 우리는 서로의 히어로네!\"",
   "채은이가 둘 사이에 쏙 끼어들며 외쳤어요. \"나도! 나도 히어로야!\""
  ],
  [
   "On the way home, Chaebin asked, “Pu Unni, are you ever scared?”",
   "Pu Unni said softly, “Yes, sometimes. But when you hug me, I feel strong.”",
   "Chaebin’s eyes were shining. She said, “Me too! When I hug you, I feel brave.”",
   "Pu Unni smiled and said, “Then we are each other’s heroes!”",
   "Chae-eun jumped in between them and shouted, “Me too! I’m a hero, too!”"
  ]
 ],
 24: [
  [
   "아침이에요. 푸언니는 다시 방긋 웃는 인형이 되었어요.",
   "채빈이는 분홍 장갑과 별 배지를 창가에 나란히 놓았어요. 다시는 잊지 않게요.",
   "그때, 채은이의 방울 양말이 저절로 울렸어요. 딸랑, 딸랑!",
   "채은이가 양말 속에 손을 넣고 외쳤어요. \"언니! 초록 단추야!\"",
   "이번에는 채빈이가 먼저 이불을 번쩍 들고 말했어요. \"푸언니, 같이 갈래?\"",
   "푸언니가 한쪽 눈을 찡긋했어요."
  ],
  [
   "It was morning. Pu Unni was a smiling doll again.",
   "Chaebin put the pink mitten and the star badge side by side at the window. She would never forget again.",
   "Just then, Chae-eun’s bell socks rang all by themselves. Jingle, jingle!",
   "Chae-eun put her hand in a sock and shouted, “Look! It’s a green button!”",
   "This time, Chaebin lifted the blanket first. She said, “Pu Unni, do you want to come?”",
   "Pu Unni winked."
  ]
 ],
}

# 쪽마다 어느 그림을 보여 줄지(a = ⭐ 그 쪽 그림, b · c · d = 사이 그림)
CUTS = {1: "aabbcc", 2: "bccaa", 3: "bbccaa", 4: "bcccdaa", 5: "bccaadd", 6: "bccaa", 7: "baacc", 8: "bbaac", 9: "bbcaa", 10: "bbcaa", 11: "bbcaa", 12: "bbaacc", 13: "baaacc", 14: "bbaac", 15: "bbbac", 16: "bcca", 17: "baacc", 18: "bcaad", 19: "bbaacc", 20: "bbcaa", 21: "bcdaa", 22: "bcdda", 23: "bbcca", 24: "bbccad"}
# 그림 설명(한글 · 화면 읽기 프로그램용) — 받은 장면 표 그대로
SCENE_KO = {
 0: "솜구름 배를 타고 파란 실을 따라가는 채빈이와 채은이, 망토를 휘날리는 푸언니, 뒤로 거대한 털실 고래와 거꾸로 숲",
 1: "빨간 나뭇잎이 떨어지는 창가, 푸언니를 안고 멀리 바라보는 채빈이, 작아진 신발을 신어 보는 채은이",
 2: "쏟아진 장난감 더미 속에서 희미하게 빛나는 파란 단추, 놀란 두 자매",
 3: "다시 깨어난 푸언니를 와락 안고 기쁜 눈물이 맺힌 채빈이, 깜짝 놀라 펄쩍 뛰는 채은이 (망토는 아직 없음)",
 4: "별 망토를 두른 푸언니 앞에서 두 단추를 함께 누르는 두 자매, 이불 속에서 터져 나오는 파란 빛",
 5: "채은이가 든 파란 단추의 빛에 낡은 지도의 그림이 떠오르는 순간, 들여다보는 채빈이와 푸언니 가족, 창밖의 깜깜한 파랑이네 집",
 6: "구름 바다에서 입을 크게 벌린 거대한 털실 고래와 그 앞의 조그만 솜구름 배, 채은이를 안은 푸언니",
 7: "별이 가득한 고래 배 속, 피아노 건반처럼 놓인 별 위를 뛰는 채은이와 별을 살짝 만지는 채빈이",
 8: "나무가 하늘에서 거꾸로 자라는 숲, 위로 올라가는 비, 나뭇가지 사이의 분홍 물고기, 머리카락이 쏟아진 채은이",
 9: "은빛 호수에서 거품 세수를 하는 둥근 달, 솜구름 배를 타고 무지개를 넘으며 손을 흔드는 두 자매",
 10: "양말 새들이 날고 우산 꽃이 핀 섬, 손을 흔드는 작은 분홍 장갑과 놀란 채빈이",
 11: "부엉이 할머니 앞에서 분홍 장갑을 가슴에 안은 채빈이, 멀리 깜깜섬으로 이어지는 파란 실",
 12: "안개 속에서 배를 도는 하얀 이불 유령들, 푸언니 손을 잡은 채빈이와 납작 엎드린 사과푸",
 13: "노란 빛 속에서 이불 유령을 꼭 안아 주는 푸언니, 깔깔 웃는 유령들, 주먹을 쥔 채은이",
 14: "산처럼 커다란 그림자 앞으로 날아오르는 작은 푸언니, 아래에서 응원하는 두 자매",
 15: "힘이 빠져 떨어지는 푸언니를 두 팔로 받는 채빈이",
 16: "푸언니를 품에 안고 별 망토를 두른 채빈이, 겁나지만 단단한 눈빛",
 17: "파란 실이 그림자 밑의 작은 발로 이어진 것을 발견한 채빈이, 뒤에서 푸언니를 안은 채은이",
 18: "노래하며 걸어가는 채빈이, 노래가 금빛 실처럼 퍼지며 작아지는 그림자",
 19: "작은 파랑이를 꼭 안아 주는 채빈이, 손에 든 별빵",
 20: "한 팔에 푸언니를 안고 단추를 내민 채은이와 가슴의 단추를 누르는 파랑이, 깜깜섬 가득 번지는 파란 빛",
 21: "노란 등불 마을에 처음 켜진 파란 등불, 집 앞에서 파랑이를 안은 푸언니 엄마, 하늘에 떠 있는 털실 고래",
 22: "언덕 잔치, 별 배지를 단 채빈이와 방울 양말을 신고 춤추는 채은이",
 23: "별빛 이불 길 위에서 꼭 안은 채빈이와 푸언니, 사이로 쏙 들어온 채은이",
 24: "아침 햇살이 드는 방, 창가의 장갑과 별 배지, 이불을 번쩍 든 채빈이와 초록 단추를 든 채은이, 찡긋한 푸언니",
}
QUIZ = [  # 첫 보기가 정답(앱이 보기 순서를 섞어요)
    ("Where was the blue button? (파란 단추는 어디에 있었나요?)", ["In the toy box (장난감 상자 속)", "Under the bed (침대 밑)", "In the kitchen (부엌)"]),
    ("What was inside the whale? (고래 배 속에는 무엇이 있었나요?)", ["Stars (별)", "Trees (나무)", "Umbrellas (우산)"]),
    ("What did they follow? (무엇을 따라갔나요?)", ["Blue yarn (파란 털실)", "A red ribbon (빨간 리본)", "A white cloud (하얀 구름)"]),
    ("Why did the shadow get big? (그림자는 왜 커졌나요?)", ["Blue was lonely. (파랑이가 외로워서)", "Blue was hungry. (파랑이가 배고파서)", "Blue was sleepy. (파랑이가 졸려서)"]),
    ("How did Chaebin make the shadow small? (채빈이는 그림자를 어떻게 작게 만들었나요?)", ["She sang a song. (노래를 불렀어요)", "She ran away. (도망갔어요)", "She pushed it. (밀었어요)"]),
]

# 동그라미 그림: 그 줄에서 말하거나 움직이는 사람 · 곰(1편과 같은 방법)
WHO = [("사과푸", "p-appleb"), ("푸언니 엄마", "p-mom"), ("푸언니 아빠", "p-dad"), ("부엉이 할머니", "p-owl"), ("유령", "p-ghost"), ("그림자", "p-shadow"), ("고래", "p-whale"),
       ("달님", "p-moon"), ("파랑이", "p-blue"), ("채은", "chaeeun"), ("채빈", "chaebin2"), ("푸언니", "pu-basic")]
FIX = {"파란 빛이 닿자, 지도에": "chaeeun", "섬만큼 커다란 고래가 나타나자, 채빈이가": "chaebin2", "배가 내린 곳은": "chaebin2", "알고 보니, 유령들은": "p-ghost",
       "채빈이의 노래를 듣고 온 털실 고래가": "p-whale", "그림자가 사라지자, 작은 파란 곰이": "p-blue"}  # 이름이 먼저 나오지만 다른 친구가 움직이는 줄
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
    return f'  {{ k: "pu2", cat: "blue", {"pre: true, " if PRE else ""}on: "{ON}", title: {J(TITLE)}, en: {J(TITLE_EN)}, cuts: [{cuts}], pages: [\n' + ",\n".join(out) + "\n  ], quiz: [\n" + quiz + "\n  ] }"

def write():
    f = os.path.join(ROOT, "src/data/stories.ts"); s = open(f).read()
    if '{ k: "pu2"' in s: s = re.sub(r'  \{ k: "pu2".*?\n  \] \}(?=,?\n(?:  \{ k: |\];))', lambda m: book(), s, flags=re.S)
    else: s = s.replace("\n];\nexport const STORIES", ",\n" + book() + "\n];\nexport const STORIES", 1)
    assert s.count('{ k: "pu2"') == 1; open(f, "w").write(s)
    f = os.path.join(ROOT, "src/art/tales.ts"); s = open(f).read()
    sc = "  pu2: [\n" + ",\n".join(f"    puS({p}, {json.dumps(SCENE_KO[p], ensure_ascii=False)})" for p in range(1, 25)) + "\n  ],\n"
    s = re.sub(r"  pu2: \[\n.*?\n  \],\n", "", s, flags=re.S).replace("  pu: [\n", sc + "  pu: [\n", 1)
    assert s.count("  pu2: [") == 1; open(f, "w").write(s)

if __name__ == "__main__":
    print("쪽", len(TEXT), "화면", check())
    if "--write" in sys.argv: write(); print("stories.ts · tales.ts 를 다시 썼어요")
