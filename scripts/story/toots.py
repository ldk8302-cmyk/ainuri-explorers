# 💨 방귀쟁이 며느리(The Bride and Her Big Toot) — 전래동화
#   원작: 입으로 전해 온 우리 옛이야기(지은이 없음). 누구나 쓸 수 있어요. 글은 처음부터 새로 썼고, 돛단배 장면도 새로 지었어요(요즘 그림책의 문장 · 인물 모습 없음).
# ✅ 제작 전 점검(CLAUDE.md 점검표): ① 옛이야기 ② 실제 아이 없음
#   ③ 놀리거나 쫓아내지 않아요: 가족이 처음부터 다정해요 · 며느리 혼자 집안일을 하지 않고 다 같이 해요 · 방귀는 '나만의 특별한 힘'
#   ④ 과거형 · 앞뒤가 이어짐(참기 → 펑 → 고치기 → 배나무 → 돛단배 → 잔치) ⑤ fart 대신 아이들 말 toot · 대개 5~10낱말 ⑥ 모든 쪽 5화면 · 그림 2장씩
#   ⑦ 처음부터 끝까지 가을. 그림마다 계절과 낮밤, 방 안은 버선 · 신발 없음 ⑧ 새 목소리 없이 있는 목소리로 ⑨ '배'가 셋(먹는 배 · 배꼽 배 · 타는 배)이라 타는 배는 늘 '돛단배'로
#   ⚠️ 말하는 이가 다르면 똑같은 대사를 쓰지 않아요
#   python3 -B scripts/story/toots.py → 글 검사
from snowqueen import re, check as _check
TITLE, TITLE_EN = "방귀쟁이 며느리", "The Bride and Her Big Toot"
TEXT = [
"""옛날 옛날 어느 마을에 마음씨 착한 아가씨가 살았어요. | Once upon a time, there lived a kind young woman.
아가씨에게는 아무도 모르는 비밀이 하나 있었어요. | She had a secret that nobody knew.
바로 방귀 힘이 아주아주 세다는 것이었어요. | Her toots were very, very strong!
뽀오옹! 방귀를 뀌면 나뭇잎이 우수수 떨어졌어요. | Toot! When she tooted, leaves fell from the trees.
“에구머니, 누가 본 건 아니겠지?” | “Oh dear! Did anybody see me?”""",
"""어느 가을날, 아가씨는 옆 마을로 시집을 갔어요. | One fall day, she married a man from the next village.
신랑은 다정하고 잘 웃는 사람이었어요. | Her husband was sweet and smiled a lot.
시아버지와 시어머니도 며느리를 반갑게 맞아 주었어요. | His father and mother were happy to meet her.
“어서 오너라. 우리 집에 와 줘서 고맙구나.” | “Welcome to our home, dear. We are so happy!”
“이제부터 방귀는 꼭 참아야지!” | “From now on, I must hold in my toots!”""",
"""며느리는 아침부터 저녁까지 방귀를 꾹꾹 참았어요. | She held in her toots all day long.
밥을 먹을 때도, 마당에서 놀 때도 참았어요. | She held them in at meals and in the yard.
하루, 이틀, 사흘! 배가 점점 빵빵해졌어요. | Day after day, her tummy grew bigger and bigger.
얼굴은 잘 익은 호박처럼 노래졌어요. | Her face turned yellow like a pumpkin.
“아이고, 배야. 조금만 더 참자.” | “Oh, my tummy! I must wait a little longer.”""",
"""“여보, 어디 아파요?” 신랑이 걱정했어요. | “Are you sick?” asked her husband.
“얘야, 얼굴이 왜 그렇게 노랗니?” | “My dear, why is your face so yellow?”
“무슨 일이든 편하게 말해 보렴.” | “You can tell us anything.”
며느리는 고개를 푹 숙이고 작은 소리로 말했어요. | She looked down and spoke in a tiny voice.
“사실은요, 방귀를 참고 있어요.” | “Well, I am holding in a big toot.”""",
"""모두 깜짝 놀라더니 하하하 웃었어요. | Everyone was surprised. Then they all laughed.
“방귀는 참으면 병이 난단다. 어서 뀌렴!” | “Don't hold it in, dear. Just let it go!”
“하지만 제 방귀는 아주아주 힘이 세요.” | “But my toots are very, very strong.”
“모두 튼튼한 것을 꼭 잡으세요!” | “Please hold on to something, everyone!”
시아버지는 기둥을, 시어머니는 문고리를, 신랑은 나무를 잡았어요. | Father held a post, Mother held the door, and her husband held a tree.""",
"""“자, 그럼 뀝니다. 하나, 둘, 셋!” | “Here it comes! One, two, three!”
뿌우우웅! 커다란 방귀가 터졌어요. | Boom! Out came a giant toot!
기둥이 흔들흔들, 문이 덜컹덜컹! | The posts shook, and the doors banged.
지붕의 볏짚이 하늘로 훨훨 날아갔어요. | The straw roof flew up into the sky.
시아버지의 수염도 펄럭펄럭 춤을 추었어요. | Even Father's beard danced in the wind.""",
"""한참 뒤에 바람이 뚝 그쳤어요. | At last, the wind stopped.
며느리의 배는 홀쭉해지고 얼굴은 발그레해졌어요. | Her tummy was flat, and her face was pink again.
“아, 이제 살 것 같아요!” | “Ah, I feel so much better!”
그런데 마당을 보니 온통 엉망이었어요. | But the yard was a big mess!
“어쩌면 좋아요. 정말 죄송해요.” | “Oh no! I'm so sorry, everyone.”""",
"""며느리는 미안해서 눈물이 글썽글썽했어요. | She felt so bad that her eyes filled with tears.
“저 때문에 지붕이 다 날아갔어요.” | “I blew the roof away.”
시아버지는 껄껄 웃으며 어깨를 토닥여 주었어요. | Father laughed and patted her shoulder.
“지붕은 고치면 되지! 다 같이 고치자.” | “We can fix a roof! Let's do it together.”
“그 대단한 힘을 좋은 일에 써 보자꾸나.” | “Your toot is amazing. Let's use it to help people!”""",
"""가족은 뚝딱뚝딱 지붕을 고쳤어요. | The family fixed the roof together.
신랑은 볏짚을 나르고, 며느리는 줄을 묶었어요. | He carried the straw, and she tied the ropes.
일이 끝나자 신랑이 빙그레 웃었어요. | When they were done, her husband smiled.
“당신 방귀는 세상에서 제일 멋져요!” | “Your toot is the best in the world!”
며느리도 그제야 활짝 웃었어요. | At last, she smiled, too.""",
"""며칠 뒤, 마을 사람들이 큰 배나무 아래에 모였어요. | A few days later, people stood under a tall pear tree.
나무 꼭대기에는 노란 배가 주렁주렁 열려 있었어요. | Big yellow pears hung at the very top.
하지만 나무가 너무 높아서 딸 수가 없었어요. | But the tree was too tall to climb.
“아픈 할머니가 배를 드시고 싶어 해요.” | “My grandma is sick, and she wants a pear.”
작은 여자아이가 훌쩍훌쩍 울었어요. | A little girl was crying.""",
"""며느리는 잠시 생각하다가 앞으로 나섰어요. | The young woman thought for a moment. Then she stepped forward.
“제가 도와줄게요. 모두 멀리 물러나세요!” | “I can help! Please step back, everyone!”
“저 높은 배를 어떻게 따려고요?” | “How will you get those pears?”
며느리는 가족을 보며 씩씩하게 고개를 끄덕였어요. | She looked at her family and nodded bravely.
“제 방귀로 딸 거예요!” | “With my big toot!”""",
"""며느리는 엉덩이를 나무 쪽으로 쏙 내밀었어요. | She turned her bottom to the tree.
뿌우웅, 빵! 시원한 방귀 바람이 불었어요. | Toot, boom! A big wind blew.
나뭇가지가 이리저리 흔들렸어요. | The branches shook this way and that.
우수수, 툭툭! 배가 비처럼 쏟아졌어요. | Plop, plop, plop! Pears fell like rain.
“우아, 배다! 방귀 만세!” | “Wow, pears! Hooray for the toot!”""",
"""사람들은 바구니마다 배를 가득 담았어요. | People filled their baskets with pears.
며느리는 제일 큰 배를 여자아이에게 주었어요. | She gave the biggest pear to the little girl.
“어서 할머니께 갖다 드리렴.” | “Take this to your grandma.”
“고맙습니다! 할머니가 정말 좋아하실 거예요!” | “Thank you! She will be so happy!”
며느리의 마음도 따끈따끈해졌어요. | The young woman felt warm inside, too.""",
"""그러던 어느 날, 강가에서 사람들이 발을 동동 굴렀어요. | One day, people by the river looked worried.
장터로 갈 돛단배가 꼼짝도 하지 않았어요. | The sailboat to the market would not move.
바람이 한 점도 불지 않았거든요. | There was no wind at all.
“이러다가 장이 끝나겠어요!” 뱃사공이 말했어요. | “We will be late for the market!” said the boatman.
며느리가 싱긋 웃으며 돛단배에 올라탔어요. | The young woman smiled and got on the boat.""",
"""“모두 꼭 잡으세요. 출발합니다!” | “Hold on tight! Here we go!”
뿌우우웅! 하얀 돛이 둥그렇게 부풀었어요. | Toot! The white sail grew big and round.
돛단배는 물살을 가르며 씽씽 달렸어요. | The boat raced over the water.
“우아, 세상에서 제일 빠른 돛단배다!” | “Wow! This is the fastest boat ever!”
물고기들도 깜짝 놀라 퐁퐁 뛰어올랐어요. | Even the fish jumped up in surprise.""",
"""며느리의 소문은 온 나라에 퍼졌어요. | Soon, everyone in the land heard about her.
사람들은 고마운 마음을 담아 선물을 가져왔어요. | People brought gifts to thank her.
쌀과 고운 옷감, 달콤한 꿀떡이 마당에 가득했어요. | They brought rice, pretty cloth, and sweet rice cakes.
“우리만 먹기에는 너무 많아요. 다 같이 나눠요!” | “This is too much for us. Let's share it!”
그날 마을에는 큰 잔치가 열렸어요. | That day, the village had a big party.""",
"""둥둥, 덩더쿵! 모두 신나게 춤을 추었어요. | Boom, boom! The drums played, and everyone danced.
“내 방귀도 들어 볼래?” 시아버지가 말했어요. | “Do you want to hear my toot?” asked Father.
뽕! 아주 작은 방귀 소리가 났어요. | Pop! It was a tiny little toot.
모두 배꼽을 잡고 깔깔 웃었어요. | Everyone laughed and laughed.
“이제 우리 가족은 모두 방귀쟁이네요!” | “Now we all toot in this family!”""",
"""며느리는 이제 방귀를 숨기지 않았어요. | The young woman did not hide her toots anymore.
“누구나 자기만의 특별한 힘이 있단다.” | “Everyone has a special power.”
가족은 날마다 웃음꽃을 활짝 피웠어요. | The family laughed together every day.
가끔은 뽀오옹, 재미있는 소리도 들렸어요. | And sometimes there was a funny little toot.
방귀쟁이 며느리와 가족은 오래오래 행복하게 살았어요. | The bride and her family lived happily ever after.""",
]
QUIZ = [
 ("What was the young woman's secret? (아가씨의 비밀은?)", ["Her strong toots (힘센 방귀)", "Her magic drum (요술 북)", "Her big dragon (커다란 용)"], 0),
 ("What did Father hold on to? (시아버지가 꼭 잡은 것은?)", ["A balloon (풍선)", "A post (기둥)", "A kite (연)"], 1),
 ("What fell from the tall tree? (높은 나무에서 떨어진 것은?)", ["Bananas (바나나)", "Apples (사과)", "Pears (배)"], 2),
 ("What raced over the water? (물 위를 씽씽 달린 것은?)", ["The sailboat (돛단배)", "The duck (오리)", "The turtle (거북이)"], 0),
 ("What did people do at the party? (잔치에서 사람들이 한 것은?)", ["They slept (잠을 잤어요)", "They danced (춤을 추었어요)", "They cried (울었어요)"], 1),
]
PAGES = [[tuple(x.strip() for x in l.split(" | ")) for l in p.strip().split("\n")] for p in TEXT]
if __name__ == "__main__":
    import snowqueen; snowqueen.PAGES = PAGES
    L = [k for p in PAGES for k, _ in p]
    print(len(PAGES), "쪽", len(L), "화면 · 같은 글", [k for k in set(L) if L.count(k) > 1], "· 영어 평균 낱말", round(sum(len(e.split()) for p in PAGES for _, e in p) / len(L), 1)); [print("⚠️", *b) for b in _check()]
