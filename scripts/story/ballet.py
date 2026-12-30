# 🩰 「손잡고, 하나 둘 셋!」(Hold Hands! One, Two, Three!) — 다섯 친구의 발레 이야기(표지 + 23쪽). 새로 지은 이야기(받은 원고 최종본)
#   한 줄 = 한 화면. 한글은 받은 원고 그대로, 영어는 사용자가 확인한 글이에요. 2 · 5 · 6 · 8 · 9 · 10 · 11 · 13 · 23쪽은 사용자가 확인하고 바꿨어요(채은이는 밥, 채빈이는 빵을 좋아해요).
#   python3 scripts/story/ballet.py            → 원고 검사
#   python3 scripts/story/ballet.py --write    → src/data/stories.ts 의 ballet 책 · src/art/tales.ts 의 장면 설명을 다시 써요(손으로 고치지 않아요)
# ✅ 점검표: 저작권(새로 지은 이야기 · 노래는 "라라라"만) · 아이 보호(프롬프트에 실명 없음 · 실제 사진 없음) · 분위기(밝고 따뜻한 끝) · 한글(지난 일로 통일) · 영어(확인받음) · 쪽 나누기(한 그림에 2화면 이하)
#   어린이집은 앞으로 모든 책에서 최신 양옥(CLAUDE.md 그림 규칙) · "Hold hands! One, two, three!"는 8 · 16 · 21 · 23쪽에서 똑같이
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")

TITLE, TITLE_EN = "손잡고, 하나 둘 셋!", "Hold Hands! One, Two, Three!"
PRE = False  # 배포할 때 False 로 바꾸고 ON 에 나온 날을 적어요
ON = "2026-12-27"
# 🏫 앞으로 모든 책의 어린이집(사용자가 준 글 그대로 프롬프트에 넣어요: 안 장면은 INSIDE, 바깥이 보이면 OUTSIDE 도 함께, AVOID 는 늘)
KINDERGARTEN = """[KINDERGARTEN OUTSIDE]도 함께 넣어 줘.

```text
[KINDERGARTEN OUTSIDE] A brand-new, modern Korean kindergarten built in the 2020s: a bright two-story contemporary building with a clean flat roof, smooth white walls with a few light-oak panels, very large frameless floor-to-ceiling glass windows, a wide glass entrance door, and a few round windows framed in pastel mint, peach and sky blue. In front: a neat green lawn, a soft pastel rubber playground floor, a simple modern slide and young trees. Crisp, clean, sunny. NOT an old house, NOT a cottage, NOT a country house, NOT a traditional Korean hanok. No sign, no letters.
[KINDERGARTEN INSIDE] Inside the same modern kindergarten: smooth white walls, a high ceiling with small recessed lights, a pale-oak floor, one huge window made of a single sheet of clear glass with a thin white frame, low white and pastel furniture with rounded corners, soft pastel cushions, clear fresh daylight with true whites (no yellow or brown tint).
[AVOID] Old or rustic buildings, small windows divided into many panes, thick wooden window frames, wooden beams or posts, log or stone walls, tiled or thatched or steep pointed roofs, lattice doors, hanging vines, braided rugs, dark brown furniture, lanterns, dim yellow light."""
# 쪽: [[한글 줄 …], [영어 줄 …]]
TEXT = {
 1: [
  [
   "극장의 불이 꺼지고, 커다란 막이 열렸어요.",
   "발레리나가 나비처럼 폴짝 뛰어올랐어요.",
   "채빈이가 작게 말했어요. \"우와, 예쁘다.\"",
   "채은이가 벌떡 일어나 말했어요. \"나도 할래!\""
  ],
  [
   "The theater went dark, and the big curtain opened.",
   "A ballerina leaped up like a butterfly.",
   "Chaebin said softly, “Wow, so pretty.”",
   "Chae-eun jumped up and said, “I want to do it, too!”"
  ]
 ],
 2: [
  [
   "다음 날, 지아가 친구들에게 말했어요. \"우리 발레 배우자!\"",
   "소민이가 손을 번쩍 들고 말했어요. \"좋아! 내가 먼저 할래!\"",
   "하율이가 말했어요. \"나 발레 책 읽었어. 내가 알려 줄게.\"",
   "채빈이는 푸언니를 꼭 안고 말했어요. \"푸언니, 우리 발레 배운대!\"",
   "지아가 말했어요. \"맞아. 우리 같이 하자.\""
  ],
  [
   "The next day, Jia said to her friends, “Let’s learn ballet!”",
   "Somin raised her hand high and said, “Yes! I want to go first!”",
   "Hayul said, “I read a ballet book. I’ll show you how.”",
   "Chaebin hugged Pu Unni tight and said, “Pu Unni, we’re going to learn ballet!”",
   "Jia said, “That’s right. Let’s do it together.”"
  ]
 ],
 3: [
  [
   "발레 교실에 가는 첫날이에요.",
   "발레 선생님이 말했어요. \"언니들은 큰별반, 채은이는 꼬마별반이에요.\"",
   "채은이가 말했어요. \"나도 언니랑 할래!\"",
   "채빈이가 말했어요. \"언니는 바로 옆 교실에 있어. 끝나고 만나자.\"",
   "채은이가 새끼손가락을 내밀며 말했어요. \"약속!\""
  ],
  [
   "It was the first day of ballet class.",
   "The ballet teacher said, “Big girls, you’re in the Big Star Class. Chae-eun, you’re in the Little Star Class.”",
   "Chae-eun said, “I want to be with my sister!”",
   "Chaebin said, “I’ll be right next door. See you after class.”",
   "Chae-eun held out her pinky and said, “Promise!”"
  ]
 ],
 4: [
  [
   "발레 선생님이 말했어요. \"무릎을 살짝 굽혀요. 플리에!\"",
   "발레 선생님이 또 말했어요. \"발끝을 쭉 뻗어요. 포인!\"",
   "발레 선생님이 한 발로 서서 말했어요. \"다리를 뒤로 쭉, 아라베스크!\"",
   "친구들도 따라 했어요. 흔들흔들, 비틀비틀, 꽈당!",
   "소민이가 깔깔 웃으며 말했어요. \"괜찮아! 한 번 더 할래!\""
  ],
  [
   "The ballet teacher said, “Bend your knees a little. Plié!”",
   "The ballet teacher also said, “Stretch your toes. Point!”",
   "The ballet teacher stood on one foot and said, “Stretch one leg back. Arabesque!”",
   "The friends tried it, too. Wobble, wobble, plop!",
   "Somin laughed and said, “It’s okay! I’ll try again!”"
  ]
 ],
 5: [
  [
   "꼬마별반에서 채은이는 엉덩이를 살랑살랑, 신나게 춤을 췄어요.",
   "발레 선생님이 말했어요. \"두 팔을 앞으로 둥글게, 아나방!\"",
   "채은이가 말했어요. \"아나빵? 와, 동그란 빵이다!\"",
   "그런데 조금 뒤, 채은이의 배에서 꼬르륵 소리가 났어요.",
   "채은이가 말했어요. \"나는 빵보다 밥이 좋아!\""
  ],
  [
   "In the Little Star Class, Chae-eun wiggled her bottom and danced happily.",
   "The ballet teacher said, “Make a circle with your arms in front. En avant!”",
   "Chae-eun said, “En avant? Wow, it’s round bread!”",
   "But a little later, Chae-eun’s hungry tummy growled.",
   "Chae-eun said, “I like rice more than bread!”"
  ]
 ],
 6: [
  [
   "어느 날, 발레 선생님이 말했어요. \"우리 발레 대회에 나가 볼까요?\"",
   "채은이는 혼자 추는 개인부, 언니들은 넷이 추는 단체부예요.",
   "소민이가 말했어요. \"와, 재미있겠다!\"",
   "채빈이가 눈을 반짝이며 물었어요. \"우리 무대에서 춤춰요?\""
  ],
  [
   "One day, the ballet teacher said, “Shall we join a ballet contest?”",
   "Chae-eun would dance alone, and the big girls would dance as a team.",
   "Somin said, “Wow, that sounds fun!”",
   "Chaebin’s eyes sparkled. She asked, “Will we dance on a stage?”"
  ]
 ],
 7: [
  [
   "큰별반 친구들이 연습을 시작했어요. 지아는 왼쪽, 소민이는 오른쪽. 쿵!",
   "하율이가 말했어요. \"좋은 생각이 있어. 그림을 그리자!\"",
   "하율이가 그림을 보며 말했어요. \"꽃처럼 굽히면 플리에, 나비처럼 뛰면 주테!\"",
   "하율이가 또 말했어요. \"바람처럼 돌면 피루엣, 별처럼 뻗으면 아라베스크!\"",
   "채빈이가 말했어요. \"아하! 이제 쉽다.\""
  ],
  [
   "The Big Star friends began to practice. Jia went left, and Somin went right. Bump!",
   "Hayul said, “I have a good idea. Let’s draw pictures!”",
   "Hayul looked at the pictures and said, “Bend like a flower, plié! Leap like a butterfly, jeté!”",
   "Hayul also said, “Spin like the wind, pirouette! Stretch like a star, arabesque!”",
   "Chaebin said, “Aha! Now it’s easy.”"
  ]
 ],
 8: [
  [
   "하지만 채빈이는 자꾸 늦게 시작했어요.",
   "채빈이가 말했어요. \"어? 나만 또 늦었네. 언제 시작하지?\"",
   "지아가 말했어요. \"그럼 손잡고 같이 시작하자.\"",
   "네 친구가 함께 말했어요. \"손잡고, 하나, 둘, 셋!\"",
   "이번에는 모두 함께 움직였어요."
  ],
  [
   "But Chaebin kept starting late.",
   "Chaebin said, “Oh! I’m late again. When do I start?”",
   "Jia said, “Then let’s hold hands and start together.”",
   "The four friends said together, “Hold hands! One, two, three!”",
   "This time, they all moved together."
  ]
 ],
 9: [
  [
   "집에서는 채은이가 연습했어요.",
   "한 번 돌고, 채은이가 말했어요. \"그다음이 뭐더라?\"",
   "채빈이는 제일 좋아하는 빵을 보았어요. 그리고 방긋 웃었어요.",
   "채빈이가 말했어요. \"채은아, 우리 빵 발레 하자!\""
  ],
  [
   "At home, Chae-eun practiced.",
   "Chae-eun turned once and said, “What comes next?”",
   "Chaebin saw her favorite bread. Then she smiled.",
   "Chaebin said, “Chae-eun, let’s do bread ballet!”"
  ]
 ],
 10: [
  [
   "채빈이가 두 팔을 둥글게 모으고 말했어요. \"동그란 빵, 아나방!\"",
   "채은이가 한 다리를 뒤로 뻗고 말했어요. \"기다란 빵, 아라베스크!\"",
   "채은이가 빙그르르 돌며 말했어요. \"꽈배기 빵, 피루엣!\"",
   "채은이는 처음으로 끝까지 춤을 췄어요.",
   "채은이가 말했어요. \"나 다 기억나! 이제 밥 먹자!\""
  ],
  [
   "Chaebin made a circle with her arms and said, “Round bread, en avant!”",
   "Chae-eun stretched one leg back and said, “Long bread, arabesque!”",
   "Chae-eun spun around and said, “Twisty bread, pirouette!”",
   "For the first time, Chae-eun danced all the way to the end.",
   "Chae-eun said, “I remember it all! Now let’s eat some rice!”"
  ]
 ],
 11: [
  [
   "대회 전날 밤, 채빈이는 잠이 오지 않았어요.",
   "채빈이가 말했어요. \"채은아, 언니는 가슴이 콩닥콩닥해.\"",
   "채은이가 말했어요. \"그럼 푸언니랑 나랑 같이 자자.\"",
   "채은이가 채빈이의 손을 꼭 잡았어요."
  ],
  [
   "The night before the contest, Chaebin could not sleep.",
   "Chaebin said, “Chae-eun, my heart is going boom, boom.”",
   "Chae-eun said, “Then sleep with Pu Unni and me.”",
   "Chae-eun held Chaebin’s hand tight."
  ]
 ],
 12: [
  [
   "드디어 대회 날이에요. 채은이가 먼저 나갈 차례예요.",
   "채은이가 물었어요. \"언니, 나 혼자 가?\"",
   "채빈이가 말했어요. \"응. 언니가 여기서 보고 있을게.\"",
   "채은이는 자기 두 손을 꼭 맞잡았어요.",
   "채은이가 말했어요. \"나는 내 손잡고, 하나, 둘, 셋!\""
  ],
  [
   "At last, it was contest day. Chae-eun was going first.",
   "Chae-eun asked, “Chaebin, do I go alone?”",
   "Chaebin said, “Yes. I’ll be right here, watching you.”",
   "Chae-eun held her own two hands tight.",
   "Chae-eun said, “I hold my own hands! One, two, three!”"
  ]
 ],
 13: [
  [
   "음악이 흐르고, 채은이가 춤을 췄어요.",
   "동그란 빵, 아나방! 기다란 빵, 아라베스크!",
   "그런데 그만, 꽈당!",
   "채빈이는 푸언니를 꼭 안고 응원했어요. \"채은아, 힘내!\""
  ],
  [
   "The music played, and Chae-eun danced.",
   "Round bread, en avant! Long bread, arabesque!",
   "But then, plop!",
   "Chaebin hugged Pu Unni tight and cheered, “You can do it, Chae-eun!”"
  ]
 ],
 14: [
  [
   "채은이가 벌떡 일어났어요. 그리고 활짝 웃었어요.",
   "채은이가 큰 소리로 말했어요. \"꽈배기 빵, 피루엣!\"",
   "빙글빙글, 빙그르르!",
   "채은이는 끝까지 춤을 췄어요.",
   "짝짝짝! 사람들이 크게 손뼉을 쳤어요."
  ],
  [
   "Chae-eun jumped back up. Then she gave a big smile.",
   "Chae-eun said in a loud voice, “Twisty bread, pirouette!”",
   "Round and round, twirl, twirl!",
   "Chae-eun danced all the way to the end.",
   "Clap, clap, clap! Everyone clapped loudly."
  ]
 ],
 15: [
  [
   "이제 언니들 차례예요. 채빈이의 발이 움직이지 않았어요.",
   "지아가 작게 말했어요. \"사실은 나도 떨려.\"",
   "채빈이가 물었어요. \"지아야, 너도?\"",
   "하율이가 말했어요. \"나도 떨려.\"",
   "소민이가 말했어요. \"나도! 그래도 하고 싶어.\""
  ],
  [
   "Now it was the big girls’ turn. Chaebin’s feet would not move.",
   "Jia said softly, “Actually, I’m scared, too.”",
   "Chaebin asked, “You too, Jia?”",
   "Hayul said, “I’m scared, too.”",
   "Somin said, “Me, too! But I still want to do it.”"
  ]
 ],
 16: [
  [
   "채빈이는 벌떡 일어나던 채은이를 떠올렸어요.",
   "넘어져도 괜찮아. 다시 하면 돼.",
   "채빈이가 먼저 손을 내밀며 말했어요. \"얘들아, 같이 가자.\"",
   "네 친구가 함께 말했어요. \"손잡고, 하나, 둘, 셋!\""
  ],
  [
   "Chaebin remembered how Chae-eun jumped back up.",
   "It’s okay to fall. You can try again.",
   "Chaebin held out her hand first and said, “Come on, let’s go together.”",
   "The four friends said together, “Hold hands! One, two, three!”"
  ]
 ],
 17: [
  [
   "꽃처럼 플리에, 나비처럼 주테!",
   "바람처럼 피루엣, 별처럼 아라베스크!",
   "넷이 함께 추니까 무대가 무섭지 않았어요.",
   "채은이가 크게 외쳤어요. \"우리 언니 최고!\""
  ],
  [
   "Plié like a flower, jeté like a butterfly!",
   "Pirouette like the wind, arabesque like a star!",
   "They danced together, so the stage was not scary.",
   "Chae-eun shouted, “My sister is the best!”"
  ]
 ],
 18: [
  [
   "발레 선생님이 말했어요. \"개인부 1등은 채은이예요!\"",
   "채은이가 금메달을 보며 말했어요. \"우와, 커다란 쿠키 같아!\"",
   "채빈이가 채은이를 꼭 안고 말했어요. \"넘어져도 다시 일어나서 정말 멋졌어.\""
  ],
  [
   "The ballet teacher said, “First prize for solo dance goes to Chae-eun!”",
   "Chae-eun looked at her gold medal and said, “Wow, it looks like a big cookie!”",
   "Chaebin hugged Chae-eun tight and said, “You fell, but you got back up. You were amazing!”"
  ]
 ],
 19: [
  [
   "발레 선생님이 또 말했어요. \"단체상은 큰별반 친구들이에요!\"",
   "소민이가 폴짝 뛰며 말했어요. \"우리가 해냈어!\"",
   "하율이가 말했어요. \"우리 넷이 딱 맞았어!\"",
   "지아가 눈물을 닦으며 말했어요. \"너희랑 같이 해서 정말 좋아.\""
  ],
  [
   "The ballet teacher also said, “The team prize goes to the Big Star Class!”",
   "Somin jumped up and said, “We did it!”",
   "Hayul said, “The four of us were perfect together!”",
   "Jia wiped her tears and said, “I’m so happy I did this with you.”"
  ]
 ],
 20: [
  [
   "채은이가 언니들의 상을 보며 말했어요. \"나도 언니들이랑 같이 추고 싶어.\"",
   "채빈이가 말했어요. \"그럼 우리 다섯이 함께 추자!\"",
   "지아가 말했어요. \"어린이집에서 공연하자!\"",
   "채은이가 폴짝폴짝 뛰며 말했어요. \"좋아! 좋아!\""
  ],
  [
   "Chae-eun looked at the big girls’ trophy and said, “I want to dance with you, too.”",
   "Chaebin said, “Then let’s all dance together!”",
   "Jia said, “Let’s have a show at our kindergarten!”",
   "Chae-eun hopped up and down and said, “Yes! Yes!”"
  ]
 ],
 21: [
  [
   "아이누리 어린이집에서 공연이 열렸어요.",
   "소미 선생님과 향경 선생님, 시우와 로운이와 주환이가 왔어요.",
   "동생 하린이와 윤식이도 맨 앞에 앉았어요.",
   "다섯 친구가 함께 말했어요. \"손잡고, 하나, 둘, 셋!\"",
   "그런데 갑자기 음악이 뚝 멈췄어요."
  ],
  [
   "There was a show at Ainuri Kindergarten.",
   "Ms. Somi, Ms. Hyangkyung, Siwoo, Roun, and Juhwan came.",
   "Little Harin and Yunsik sat in the front row, too.",
   "The five friends said together, “Hold hands! One, two, three!”",
   "But suddenly, the music stopped."
  ]
 ],
 22: [
  [
   "모두 채빈이를 바라보았어요.",
   "채빈이는 의자에 앉은 푸언니를 보고, 숨을 크게 쉬었어요.",
   "그리고 노래를 부르기 시작했어요. \"라라라, 라라라.\"",
   "채은이가 노래에 맞춰 엉덩이를 살랑살랑 흔들었어요.",
   "다섯 친구는 다시 춤을 췄어요. 모두가 짝짝짝 손뼉을 쳤어요."
  ],
  [
   "Everyone looked at Chaebin.",
   "Chaebin looked at Pu Unni on the chair and took a deep breath.",
   "Then Chaebin began to sing, “La la la, la la la.”",
   "Chae-eun wiggled her bottom to the song.",
   "The five friends danced again. Everyone clapped. Clap, clap, clap!"
  ]
 ],
 23: [
  [
   "공연이 끝나고, 다섯 친구가 발레 인사를 했어요. 레베랑스!",
   "채빈이가 말했어요. \"나 또 하고 싶어!\"",
   "지아와 하율이와 소민이가 말했어요. \"나도!\"",
   "채은이가 말했어요. \"나는 이제 밥 먹을래!\"",
   "모두 하하하 웃었어요.",
   "다섯 친구는 손을 잡고 달려갔어요. \"손잡고, 하나, 둘, 셋!\""
  ],
  [
   "After the show, the five friends took a ballet bow. Révérence!",
   "Chaebin said, “I want to do it again!”",
   "Jia, Hayul, and Somin said, “Me, too!”",
   "Chae-eun said, “Now I want to eat rice!”",
   "Everyone laughed. Ha ha ha!",
   "The five friends held hands and ran. “Hold hands! One, two, three!”"
  ]
 ],
}
CUTS = {1: "abcd", 2: "abcdd", 3: "abccd", 4: "abcdd", 5: "abbcc", 6: "aabb", 7: "abccd", 8: "aabcc", 9: "abbc", 10: "abcde", 11: "aabb", 12: "abbcc", 13: "abcd", 14: "abbcd", 15: "abbcc", 16: "aabc", 17: "abcd", 18: "abc", 19: "abbc", 20: "abcc", 21: "abcde", 22: "abcde", 23: "abbccd"}  # a = 쪽의 원래 그림, b · c … = 중간 그림
# 그림 설명(한글 · 화면 읽기 프로그램용): 쪽 → {a 원래 그림, b · c … 중간 그림}
SCENE_KO = {
 0: "꽃과 풍선으로 꾸민 어린이집 무대에서 색색의 발레 옷을 입은 다섯 친구가 손잡고 폴짝 뛰어올라요.",
 1: {"a": "커다란 공연장에서 분홍 막이 열리고 무대에서 빛이 쏟아져요.", "b": "발레리나가 빛나는 나비 날개와 함께 높이 뛰어올라요.", "c": "채빈이가 두 손을 모으고 무대를 바라봐요.", "d": "채은이가 벌떡 일어나 한 팔을 번쩍 들어요."},
 2: {"a": "어린이집 잔디 마당에서 지아가 친구들에게 이야기해요.", "b": "소민이가 손을 번쩍 들고, 채빈이는 푸언니를 안고 있어요.", "c": "하율이가 발레 책을 펼치고 팔을 우아하게 들어요.", "d": "푸언니를 안은 채빈이와 지아가 마주 보며 웃어요."},
 3: {"a": "다섯 친구가 나란히 발레 교실로 걸어가요.", "b": "발레 선생님이 큰 별 문과 작은 별 문을 알려 줘요.", "c": "채은이가 언니를 꼭 붙잡고, 채빈이가 옆 교실을 가리켜요.", "d": "두 자매가 새끼손가락을 걸고 약속해요."},
 4: {"a": "발레 선생님과 친구들이 무릎을 살짝 굽혀요.", "b": "소민이와 지아가 앉아서 발끝을 쭉 뻗어요.", "c": "발레 선생님이 한 발로 서서 다리를 뒤로 쭉 뻗어요.", "d": "엉덩방아를 찧은 소민이가 깔깔 웃고, 친구들은 한 발로 비틀거려요."},
 5: {"a": "채은이가 엉덩이를 살랑살랑 흔들며 춤을 춰요.", "b": "채은이가 둥글게 모은 두 팔을 보며 동그란 빵을 떠올려요.", "c": "채은이가 배를 만지며 김이 모락모락 나는 밥을 떠올려요."},
 6: {"a": "발레 선생님이 다섯 친구에게 대회 이야기를 해요.", "b": "소민이는 신나서 뛰고, 채빈이는 눈을 반짝여요."},
 7: {"a": "소민이와 지아가 엉덩이를 쿵 부딪쳐요.", "b": "네 친구가 꽃, 나비, 바람, 별 그림을 둘러앉아 봐요.", "c": "하율이 둘레에서 그림이 반짝이며 살아나요.", "d": "채빈이가 노란 별 그림을 들고 활짝 웃어요."},
 8: {"a": "친구들은 벌써 춤을 추고, 채빈이는 고개를 갸웃해요.", "b": "지아가 채빈이에게 손을 내밀어요.", "c": "네 친구가 손을 잡고 처음으로 함께 움직여요."},
 9: {"a": "채은이가 집에서 한 바퀴 돌아요.", "b": "채빈이가 식탁 위의 빵 세 개를 보고 방긋 웃고, 채은이는 고개를 갸웃해요.", "c": "채빈이가 동그란 빵을 들어 채은이에게 보여 줘요."},
 10: {"a": "채빈이의 둥근 팔 옆에 동그란 빵이 떠올라요.", "b": "다리를 뒤로 뻗은 채은이 위에 기다란 빵이 떠올라요.", "c": "빙그르르 도는 채은이 옆에 꽈배기 빵이 떠올라요.", "d": "두 자매가 거실에서 빵 구름과 함께 춤춰요.", "e": "채빈이는 빵을, 채은이는 밥을 맛있게 먹어요."},
 11: {"a": "밤에 잠이 오지 않는 채빈이를 채은이가 바라봐요.", "b": "푸언니를 사이에 두고 두 자매가 손을 꼭 잡아요."},
 12: {"a": "채은이가 막 사이로 커다란 무대를 바라봐요.", "b": "채빈이가 채은이 앞에 앉아 꽃 화관을 고쳐 줘요.", "c": "채은이가 자기 두 손을 꼭 맞잡고 용기를 내요."},
 13: {"a": "채은이가 음악 물결이 흐르는 무대에서 춤을 시작해요.", "b": "채은이가 다리를 뒤로 뻗고, 뒤에 빵 모양 빛이 반짝여요.", "c": "채은이가 무대에서 엉덩방아를 찧고 눈이 동그래졌어요.", "d": "채빈이가 푸언니를 꼭 안고 채은이를 응원해요."},
 14: {"a": "채은이가 벌떡 일어나 활짝 웃어요.", "b": "채은이가 반짝이는 빛 속에서 빙그르르 돌아요.", "c": "채은이가 끝까지 춤을 추고 멋지게 멈춰요.", "d": "사람들이 채은이에게 크게 손뼉을 쳐요."},
 15: {"a": "채빈이가 무대 앞에서 발을 떼지 못해요.", "b": "지아가 채빈이에게 작은 소리로 속삭여요.", "c": "네 친구가 가까이 모여 떨린다고 이야기해요."},
 16: {"a": "채빈이가 벌떡 일어나던 채은이를 떠올려요.", "b": "채빈이가 활짝 웃으며 먼저 손을 내밀어요.", "c": "네 친구가 손을 잡고 환한 무대로 걸어 나가요."},
 17: {"a": "네 친구가 꽃처럼 굽히고 나비처럼 뛰어요.", "b": "네 친구가 바람처럼 돌고 별처럼 뻗어요.", "c": "꽃과 나비와 별빛이 가득한 무대에서 네 친구가 함께 춤춰요.", "d": "무대 옆에서 채은이가 언니들을 크게 응원해요."},
 18: {"a": "발레 선생님이 채은이에게 금메달을 걸어 줘요.", "b": "채은이가 금메달을 쿠키처럼 바라봐요.", "c": "채빈이가 금메달을 건 채은이를 꼭 안아 줘요."},
 19: {"a": "발레 선생님이 네 친구에게 트로피를 줘요.", "b": "소민이가 폴짝 뛰고 하율이가 손뼉을 쳐요.", "c": "네 친구가 트로피를 함께 들고, 지아가 눈물을 닦아요."},
 20: {"a": "채은이가 언니들의 트로피를 살짝 만져 봐요.", "b": "파란 하늘 아래 다섯 친구가 손을 한데 모아요.", "c": "지아가 어린이집 공연을 떠올리고, 채은이가 폴짝폴짝 뛰어요."},
 21: {"a": "공연이 열리는 하얀 어린이집에 풍선과 꽃이 가득해요.", "b": "소미 선생님과 향경 선생님, 시우와 로운이와 주환이가 공연을 보러 왔어요.", "c": "하린이와 윤식이가 맨 앞에 앉아 있어요.", "d": "다섯 친구가 무대에서 손을 잡아요.", "e": "음악이 멈춰 다섯 친구가 깜짝 놀라요."},
 22: {"a": "네 친구가 가운데 선 채빈이를 바라봐요.", "b": "채빈이가 의자에 앉은 푸언니를 보며 숨을 크게 쉬어요.", "c": "채빈이의 노래가 분홍빛 물결이 되어 퍼져요.", "d": "채은이가 노래에 맞춰 엉덩이를 살랑살랑 흔들어요.", "e": "다섯 친구가 둥글게 손잡고 춤추고 모두가 손뼉을 쳐요."},
 23: {"a": "다섯 친구가 치마를 잡고 발레 인사를 해요.", "b": "채빈이가 두근두근 웃고 친구들이 손을 번쩍 들어요.", "c": "채은이가 배를 톡톡 두드리고 언니들이 크게 웃어요.", "d": "다섯 친구가 손잡고 햇살 속으로 달려가요."},
}
QUIZ = [  # 첫 보기가 정답(앱이 보기 순서를 섞어요)
    ("What did the friends learn? (친구들은 무엇을 배웠나요?)", ["Ballet (발레)", "Swimming (수영)", "Cooking (요리)"]),
    ("What did Chae-eun think of when she danced? (채은이는 춤출 때 무엇을 떠올렸나요?)", ["Bread (빵)", "Fish (물고기)", "Cars (자동차)"]),
    ("What did Chae-eun do after she fell? (채은이는 넘어진 뒤 어떻게 했나요?)", ["She got up again. (다시 일어났어요)", "She went home. (집에 갔어요)", "She fell asleep. (잠들었어요)"]),
    ("Who held out her hand first? (누가 먼저 손을 내밀었나요?)", ["Chaebin (채빈이)", "Hayul (하율이)", "Somin (소민이)"]),
    ("What did Chaebin do when the music stopped? (음악이 멈추자 채빈이는 무엇을 했나요?)", ["She sang. (노래했어요)", "She cried. (울었어요)", "She ran away. (도망갔어요)"]),
]

# 동그라미 그림: 그 줄에서 말하거나 움직이는 사람
WHO = [("발레 선생님", "b-teacher"), ("소미 선생님", "somi"), ("하린", "harin"), ("채은", "chaeeun"), ("채빈", "chaebin2"), ("하율", "hayul2"), ("소민", "somin2"), ("지아", "jia2")]
FIX = {"극장의 불이": "chaebin2", "발레리나가": "chaebin2", "친구들도 따라": "somin2", "네 친구가 함께": "chaebin2", "꽃처럼 플리에": "hayul2", "바람처럼 피루엣": "hayul2", "모두 채빈이를": "chaebin2", "발레 교실에 가는": "chaeeun", "다음 날, 지아가": "jia2"}
def circle(ko, prev):
    for s, k in FIX.items():
        if ko.startswith(s): return k
    first = min(((ko.find(w), i, k) for i, (w, k) in enumerate(WHO) if w in ko), default=None)
    return first[2] if first else (prev or "chaebin2")

def check():
    assert sorted(TEXT) == list(range(1, 24)) and len(QUIZ) == 5
    n = 0
    for p, (ko, en) in TEXT.items():
        assert len(ko) == len(en) == len(CUTS[p]) and set(CUTS[p]) == set(SCENE_KO[p]), p
        for k, e in zip(ko, en): assert k and e and not k.endswith("\\") and len(k) <= 60, (p, k)
        n += len(ko)
    assert [p for p, (_, en) in TEXT.items() if any("Hold hands! One, two, three!" in e for e in en)] == [8, 16, 21, 23]
    return n

def book():
    J = lambda x: json.dumps(x, ensure_ascii=False)
    out, prev = [], None
    for p in range(1, 24):
        for k, e in zip(*TEXT[p]):
            prev = circle(k, prev); out.append(f"    [{J(k)}, {J(prev)}, {J(e)}, {p - 1}]")
    cuts = ",".join(J(CUTS[p]) for p in range(1, 24))
    quiz = ",\n".join(f"    {{ q: {J(q)}, opts: [{', '.join(J(x) for x in o)}], a: {J(o[0])} }}" for q, o in QUIZ)
    return f'  {{ k: "ballet", cat: "blue", {"pre: true, " if PRE else ""}on: "{ON}", title: {J(TITLE)}, en: {J(TITLE_EN)}, cuts: [{cuts}], pages: [\n' + ",\n".join(out) + "\n  ], quiz: [\n" + quiz + "\n  ] }"

def write():
    f = os.path.join(ROOT, "src/data/stories.ts"); s = open(f).read()
    if '{ k: "ballet"' in s: s = re.sub(r'  \{ k: "ballet".*?\n  \] \}(?=,?\n(?:  \{ k: |\];))', lambda m: book(), s, flags=re.S)
    else: s = re.sub(r"(\{ k: \"pu2\".*?\n  \] \})(?=\n\];)", lambda m: m[1] + ",\n" + book(), s, count=1, flags=re.S)
    assert s.count('{ k: "ballet"') == 1; open(f, "w").write(s)
    f = os.path.join(ROOT, "src/art/tales.ts"); s = open(f).read(); J = lambda x: json.dumps(x, ensure_ascii=False)
    sc = "  ballet: [\n" + ",\n".join(f"    balS({p}, {J(SCENE_KO[p]['a'])}, {J({k: v for k, v in SCENE_KO[p].items() if k != 'a'})})" for p in range(1, 24)) + "\n  ],\n"
    s = re.sub(r"  ballet: \[\n.*?\n  \],\n", "", s, flags=re.S).replace("  pu2: [\n", sc + "  pu2: [\n", 1)
    s = re.sub(r"(const BALLET_COVER = \{ n: )\"[^\"]*\"", lambda m: m[1] + J(SCENE_KO[0]), s)
    assert s.count("  ballet: [") == 1; open(f, "w").write(s)

if __name__ == "__main__":
    print("쪽", len(TEXT), "화면", check())
    if "--write" in sys.argv: write(); print("stories.ts · tales.ts 를 다시 썼어요")
