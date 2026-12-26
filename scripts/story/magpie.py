# 🐦 은혜 갚은 까치(The Thankful Magpies) — 전래동화
#   원작: 입으로 전해 온 우리 옛이야기(치악산 상원사 종 이야기, 지은이 없음). 누구나 쓸 수 있어요. 글은 처음부터 새로 썼어요.
# ✅ 제작 전 점검(CLAUDE.md 점검표): ① 옛이야기 · 요즘 책의 문장과 인물 모습 없음 ② 실제 아이 없음
#   ③ 무섭지 않게: 활로 쏘지 않고 막대기로 땅만 두드려요 · 구렁이는 죽지 않고 주먹밥을 먹고 화해해요 · 까치들은 머리로 종을 치지 않고 다 같이 줄을 당겨요(아무도 죽지 않아요)
#   ④ 과거형 · 선비, 까치, 구렁이가 끝에 어떻게 됐는지 있음 ⑤ 쉬운 과거형 · 대개 5~10낱말 ⑥ 모든 쪽 5화면 · 그림 2장씩
#   ⑦ 봄 이야기: 낮(1~6쪽) → 밤(7~14쪽) → 해돋이(15~17쪽) → 초여름 낮(18쪽). 그림마다 계절과 낮밤을 적어요 ⑧ 새 목소리 없이 있는 목소리로
#   ⚠️ 말하는 이가 다르면 똑같은 대사를 쓰지 않아요(같은 글은 녹음 하나를 같이 써요)
#   python3 -B scripts/story/magpie.py → 글 검사
from snowqueen import re, check as _check
TITLE, TITLE_EN = "은혜 갚은 까치", "The Thankful Magpies"
TEXT = [
"""옛날 옛날 마음씨 고운 젊은 선비가 살았어요. | Once upon a time, there lived a kind young man.
선비는 밤낮으로 열심히 책을 읽었어요. | He read his books day and night.
어느 봄날, 선비는 시험을 보러 길을 떠났어요. | One spring day, he left home to take a big test.
서울까지 가려면 높은 산을 넘어야 했어요. | He had to cross a high mountain to get to the city.
“자, 부지런히 걸어가 보자!” | “Here I go! I will walk all the way.”""",
"""산길에는 분홍 진달래가 활짝 피어 있었어요. | Pink flowers bloomed along the mountain path.
그때 어디선가 다급한 소리가 들렸어요. | Then he heard a loud cry.
“깍깍! 깍깍! 도와주세요!” | “Caw, caw! Please help us!”
커다란 나무 위에 까치 둥지가 있었어요. | There was a magpie nest high up in a big tree.
둥지 안에는 새끼 까치 세 마리가 있었어요. | Three baby magpies were in the nest.""",
"""커다란 구렁이가 스르르 나무를 오르고 있었어요. | A big snake was climbing up the tree.
“스스스, 배고프다. 맛있는 저녁이구나!” | “Hiss! I'm hungry. What a yummy dinner!”
새끼 까치들은 오들오들 떨었어요. | The baby magpies shook with fear.
“엄마, 무서워요!” | “Mommy, I'm scared!”
엄마 까치와 아빠 까치는 둥지를 꼭 지켰어요. | Mother and Father Magpie stayed by their nest.""",
"""“안 돼! 아기 까치들을 괴롭히지 마!” | “No! Leave the baby birds alone!”
선비는 기다란 나뭇가지를 주워 들었어요. | The young man picked up a long stick.
탁, 탁, 탁! 선비가 땅을 힘껏 두드렸어요. | Tap, tap, tap! He hit the ground hard.
깜짝 놀란 구렁이가 나무에서 주르르 미끄러졌어요. | The snake was surprised and slid down the tree.
“두고 보자! 내 저녁을 빼앗다니!” | “Just you wait! You took my dinner away!”""",
"""구렁이는 풀숲으로 스르르 사라졌어요. | The snake went away into the tall grass.
그런데 새끼 까치 한 마리가 풀밭에 떨어져 있었어요. | But one baby magpie was down on the grass.
선비는 새끼 까치를 두 손으로 살포시 안았어요. | He gently picked it up with both hands.
“괜찮아. 이제 집에 가자.” | “It's okay. Let's get you home.”
선비는 나무에 올라 새끼 까치를 둥지에 넣어 주었어요. | He climbed the tree and put it back in the nest.""",
"""“깍깍! 정말 고맙습니다!” | “Caw, caw! Thank you so much!”
엄마 까치와 아빠 까치는 선비 위를 빙글빙글 날았어요. | Mother and Father Magpie flew around him.
“고마운 이 은혜를 꼭 갚을게요.” | “Someday, we will help you, too.”
“하하, 아기들과 잘 지내렴!” | “Ha-ha! Take good care of your babies!”
선비는 손을 흔들고 다시 길을 걸었어요. | He waved goodbye and walked on.""",
"""어느새 해가 지고 산속이 캄캄해졌어요. | Soon the sun went down, and it was dark.
부엉부엉! 부엉이가 울었어요. | Hoo, hoo! An owl called.
“어디서 하룻밤 자고 가야겠구나.” | “I need a place to sleep tonight.”
그때 달빛 아래 낡은 빈집이 보였어요. | Then he saw an old empty house in the moonlight.
산꼭대기에는 커다란 종도 하나 보였어요. | He also saw a big bell on the mountaintop.""",
"""선비는 조심조심 문을 열었어요. | He slowly opened the door.
“아무도 안 계세요?” | “Is anybody home?”
집 안은 조용하고 아늑했어요. | It was quiet and cozy inside.
선비는 주먹밥 하나를 먹고 하나는 남겨 두었어요. | He ate one rice ball and saved the other one.
그러고는 금세 쿨쿨 잠이 들었어요. | Then he fell fast asleep.""",
"""한밤중에 스르르, 스르르 소리가 났어요. | Late at night, something went swish, swish.
선비는 몸이 답답해서 눈을 번쩍 떴어요. | He could not move, so he opened his eyes.
커다란 구렁이가 선비를 칭칭 감고 있었어요. | The big snake was wrapped all around him!
“스스스! 나를 기억하느냐?” | “Hiss! Do you remember me?”
“앗, 낮에 만난 구렁이구나!” | “Oh! You are the snake from the big tree!”""",
"""“너 때문에 나는 저녁도 못 먹었다!” | “I had no dinner because of you!”
“미안하구나. 하지만 아기들을 지켜야 했단다.” | “I'm sorry, but I had to save the babies.”
구렁이는 잠시 생각하더니 말했어요. | The snake thought for a moment.
“해 뜨기 전에 저 종이 세 번 울리면 놓아주마.” | “If the bell rings three times before sunrise, you can go.”
“하지만 아무도 없는 산에서 누가 종을 치겠느냐?” | “But who will ring it? Nobody is up there!”""",
"""선비는 창밖의 산꼭대기를 바라보았어요. | The young man looked out at the mountaintop.
종은 너무 멀고, 산은 아주 조용했어요. | The bell was far away, and all was quiet.
“이 일을 어쩌면 좋지?” | “What can I do now?”
그때 창가에 앉은 아빠 까치가 이야기를 모두 들었어요. | But Father Magpie was at the window. He heard it all.
“큰일 났다! 어서 모두에게 알려야 해!” | “Oh no! I must tell everyone!”""",
"""아빠 까치는 쌩쌩 숲으로 날아갔어요. | Father Magpie flew fast to the forest.
“일어나요! 착한 선비님이 위험해요!” | “Wake up! Our kind friend is in trouble!”
잠자던 까치들이 하나둘 눈을 떴어요. | One by one, the magpies woke up.
“걱정 말아요. 우리도 같이 갈게요!” | “Don't worry. We will go with you!”
까치들은 달빛 속으로 힘차게 날아올랐어요. | They all flew up into the moonlight.""",
"""까치들은 산꼭대기의 커다란 종 앞에 모였어요. | The magpies came to the big bell.
엄마 까치가 콕콕 쪼았지만 종은 조용했어요. | Mother Magpie pecked it, but it did not ring.
“혼자서는 안 돼요. 다 같이 줄을 당겨요!” | “I can't do it alone. Let's pull the rope together!”
까치들은 종 치는 통나무의 줄을 꽉 물었어요. | They all held the rope of the big wooden log.
“하나, 둘, 셋, 영차!” | “One, two, three, pull!”""",
"""뎅! 첫 번째 종소리가 울렸어요. | Dong! The bell rang once.
구렁이는 눈이 동그래졌어요. | The snake's eyes grew big and round.
뎅! 두 번째 종소리가 온 산에 퍼졌어요. | Dong! The bell rang again.
까치들은 날개가 아팠지만 멈추지 않았어요. | Their wings were tired, but they did not stop.
“한 번만 더! 선비님을 위해서!” | “One more time! For our friend!”""",
"""하늘 끝이 조금씩 밝아 왔어요. | Little by little, the sky grew brighter.
까치들은 마지막 힘을 모아 줄을 당겼어요. | The magpies pulled as hard as they could.
뎅! 드디어 세 번째 종소리가 울렸어요. | Dong! At last, the bell rang a third time.
바로 그때 아침 해가 쏘옥 떠올랐어요. | Just then, the morning sun came up.
“와아! 우리가 해냈어요!” | “Hooray! We did it!”""",
"""“약속은 약속이지.” 구렁이가 스르르 몸을 풀었어요. | “A promise is a promise.” The snake let him go.
“고마워. 너도 배가 많이 고프지?” | “Thank you. You must be very hungry, too.”
선비는 남겨 둔 주먹밥을 구렁이에게 주었어요. | He gave the last rice ball to the snake.
“냠냠! 이제 아기 까치들을 괴롭히지 않을게.” | “Yum! I will not bother the baby birds again.”
구렁이는 방긋 웃고 숲으로 돌아갔어요. | The snake smiled and went back to the forest.""",
"""선비는 산꼭대기로 한달음에 달려갔어요. | The young man ran up to the mountaintop.
종 옆에는 지친 까치들이 옹기종기 앉아 있었어요. | The tired magpies were resting by the bell.
“너희가 나를 살려 주었구나. 정말 고마워!” | “You saved me! Thank you, my friends!”
“선비님이 먼저 우리를 도와주셨잖아요.” | “You helped us first.”
선비는 까치들의 날개를 살살 쓰다듬어 주었어요. | He gently patted their tired wings.""",
"""선비는 시험을 아주 잘 보았어요. | The young man did very well on his test.
돌아오는 길에 까치 가족을 다시 찾아갔어요. | On his way home, he visited the magpie family.
새끼 까치들은 이제 훨훨 날 수 있었어요. | The baby magpies could fly now!
“깍깍! 반가운 손님이 왔어요!” | “Caw, caw! Our dear friend is here!”
선비와 까치들은 오래오래 행복하게 살았어요. | The young man and the magpies lived happily ever after.""",
]
QUIZ = [
 ("Who wanted to eat the baby birds? (새끼 까치를 먹으려던 것은?)", ["The snake (구렁이)", "The owl (부엉이)", "The cat (고양이)"], 0),
 ("Where did the young man sleep? (선비가 잠을 잔 곳은?)", ["On a boat (배 위)", "In an old house (낡은 집)", "In a tree (나무 위)"], 1),
 ("How many times did the bell ring? (종은 몇 번 울렸을까요?)", ["One time (한 번)", "Two times (두 번)", "Three times (세 번)"], 2),
 ("Who rang the bell? (종을 울린 친구는?)", ["The magpies (까치들)", "The rabbits (토끼들)", "The monkeys (원숭이들)"], 0),
 ("What did the young man give the snake? (선비가 구렁이에게 준 것은?)", ["An apple (사과)", "A rice ball (주먹밥)", "A fish (물고기)"], 1),
]
PAGES = [[tuple(x.strip() for x in l.split(" | ")) for l in p.strip().split("\n")] for p in TEXT]
if __name__ == "__main__":
    import snowqueen; snowqueen.PAGES = PAGES
    L = [k for p in PAGES for k, _ in p]
    print(len(PAGES), "쪽", len(L), "화면 · 같은 글", [k for k in set(L) if L.count(k) > 1], "· 영어 평균 낱말", round(sum(len(e.split()) for p in PAGES for _, e in p) / len(L), 1)); [print("⚠️", *b) for b in _check()]
