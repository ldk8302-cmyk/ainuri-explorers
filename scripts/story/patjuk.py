# 🍲 팥죽 할멈과 호랑이(Red Bean Grandma and the Tiger) — 전래동화
#   원작: 입으로 전해 온 우리 옛이야기(지은이 없음). 누구나 쓸 수 있어요. 글은 처음부터 새로 썼고, 요즘 그림책의 문장 · 인물 모습은 쓰지 않아요.
# ✅ 제작 전 점검(CLAUDE.md 점검표): ① 옛이야기 ② 실제 아이 없음 ③ 무섭지 않게: 뾰족한 송곳은 빼고, 알밤은 눈이 아니라 코에 톡, 호랑이는 헤엄쳐 달아나며 사과해요
#   ④ 호랑이도 친구들도 끝에 어떻게 됐는지 있음 ⑤ 쉬운 과거형, 대개 5~10낱말 ⑥ 모든 쪽 5화면 ⑦ 멍석 · 지게 · 맷돌처럼 낯선 물건은 글에서 무엇인지 알려 줘요
#   ⚠️ 말하는 이가 다르면 똑같은 대사를 쓰지 않아요(같은 글은 녹음 하나를 같이 써요)
#   python3 -B scripts/story/patjuk.py → 글 검사
from snowqueen import re, check as _check
TITLE, TITLE_EN = "팥죽 할멈과 호랑이", "Red Bean Grandma and the Tiger"
TEXT = [
"""옛날 옛날 깊은 산골에 할머니가 혼자 살았어요. | Once upon a time, an old woman lived alone in the mountains.
봄이 되자 할머니는 밭에 팥을 심었어요. | In spring, she planted red beans in her field.
영차, 영차! 풀도 부지런히 뽑았어요. | She worked hard and pulled out the weeds, too.
“무럭무럭 자라라. 맛있는 팥죽을 쑤어 먹자.” | “Grow big, little beans. I will make yummy porridge.”
할머니의 이마에 땀방울이 송골송골 맺혔어요. | Little drops of sweat shone on her face.""",
"""그때 커다란 호랑이가 어슬렁어슬렁 나타났어요. | Just then, a big tiger came along.
“어흥! 배고프다. 할멈을 잡아먹어야겠다!” | “Roar! I'm hungry. I will eat you up!”
할머니는 깜짝 놀라 호미를 툭 떨어뜨렸어요. | The old woman jumped and dropped her hoe.
하지만 곧 좋은 꾀가 떠올랐어요. | But soon she had a good idea.
“호랑아, 이 팥이 다 자랄 때까지만 기다려 다오.” | “Tiger, please wait until my beans grow.”""",
"""“겨울에 팥죽을 쑤면 너도 한 그릇 주마.” | “In winter, I will make red bean porridge for you, too.”
“팥죽도 먹고 할멈도 먹고? 그거 좋지!” | “First the porridge, and then you? Great!”
호랑이는 침을 꼴깍 삼켰어요. | The tiger licked his lips.
“그럼 겨울 동짓날 밤에 다시 오마!” | “I will come back on the longest night of winter!”
호랑이는 꼬리를 살랑거리며 산으로 돌아갔어요. | He swished his tail and went back to the mountains.""",
"""여름이 되자 팥이 쑥쑥 자랐어요. | In summer, the beans grew and grew.
가을에는 빨간 팥을 한 바구니 거두었어요. | In fall, she picked a big basket of red beans.
와르르! 팥알이 보석처럼 반짝였어요. | The red beans shone like little jewels.
하지만 할머니는 자꾸 걱정이 되었어요. | But the old woman was worried.
“겨울이 오면 호랑이도 오겠구나.” | “When winter comes, the tiger will come, too.”""",
"""드디어 일 년 중 밤이 가장 긴 동짓날이 되었어요. | At last, the longest night of the year came.
할머니는 커다란 가마솥에 팥죽을 쑤었어요. | She made porridge in a big iron pot.
보글보글, 보글보글! 달콤한 냄새가 퍼졌어요. | Bubble, bubble! It smelled so sweet.
“이게 마지막 팥죽이면 어쩌나.” | “What if this is my last porridge?”
할머니는 훌쩍훌쩍 눈물을 닦았어요. | The old woman wiped her tears.""",
"""그때 알밤이 떼굴떼굴 굴러왔어요. | Then a little chestnut came rolling in.
“할머니, 할머니, 왜 울어요?” | “Grandma, Grandma, why are you crying?”
“오늘 밤에 호랑이가 나를 잡아먹으러 온단다.” | “A tiger is coming to eat me tonight.”
“팥죽 한 그릇 주면 내가 도와줄게요!” | “Give me some porridge, and I will help you!”
알밤은 팥죽을 냠냠 먹고 아궁이에 쏙 숨었어요. | The chestnut ate it all and hid in the fireplace.""",
"""이번에는 자라가 엉금엉금 기어 왔어요. | Next, a turtle came crawling in.
“할머니, 눈이 왜 빨개요?” | “Grandma, why are your eyes so red?”
할머니는 호랑이 이야기를 들려주었어요. | She told the turtle about the tiger.
“팥죽 한 그릇 주면 나도 도와줄게요!” | “Give me some porridge, and I will help, too!”
자라는 팥죽을 후루룩 먹고 물항아리에 퐁당 숨었어요. | The turtle ate it all and hid in the water jar.""",
"""다음에는 개똥이 질퍽질퍽 걸어왔어요. | Then a little dog poop came. Squish, squish!
“에구머니, 너도 왔니?” 할머니가 웃었어요. | “Oh my! You came, too?” The old woman laughed.
“히히, 나는 아주아주 미끄러워요!” | “Hee-hee! I am very, very slippery!”
개똥도 팥죽 한 그릇을 싹싹 비웠어요. | The poop ate a whole bowl of porridge, too.
그러고는 물항아리 앞에 납작 누웠어요. | Then it lay down flat by the water jar.""",
"""쿵, 쿵! 콩을 가는 무거운 맷돌도 걸어왔어요. | Thump, thump! A heavy grinding stone came next.
“할머니, 걱정 말아요. 나는 힘이 세요!” | “Don't worry, Grandma. I am strong!”
“고맙구나. 팥죽부터 한 그릇 먹으렴.” | “Thank you. Have some porridge first.”
맷돌은 팥죽을 꿀꺽꿀꺽 먹었어요. | The grinding stone gulped it down.
그러고는 부엌문 위로 끙끙 올라갔어요. | Then it climbed up above the kitchen door.""",
"""짚으로 만든 멍석과 짐을 나르는 지게도 왔어요. | A straw mat and a wooden carrier came, too.
“우리도 팥죽 한 그릇 주세요!” | “May we have some porridge, too?”
둘은 나란히 앉아 팥죽을 후후 불어 먹었어요. | They sat side by side and blew on the hot porridge.
멍석은 마당에 쫙 펴고 누웠어요. | The mat lay down flat in the yard.
지게는 담 옆에 가만히 섰어요. | The carrier stood still by the wall.""",
"""밤이 깊어지자 온 세상이 조용해졌어요. | Late at night, everything was quiet.
뽀드득, 뽀드득! 눈 밟는 소리가 들렸어요. | Crunch, crunch! Someone was walking in the snow.
“어흥! 할멈, 내가 왔다!” | “Roar! Old woman, I'm here!”
할머니는 떨렸지만 씩씩하게 말했어요. | She was scared, but she spoke bravely.
“춥지? 부엌에 가서 불부터 쬐렴.” | “You must be cold. Go and warm up in the kitchen.”""",
"""호랑이는 아궁이 앞에 쪼그리고 앉았어요. | The tiger sat down by the fireplace.
“아이, 따뜻해!” 호랑이가 후후 불을 불었어요. | “Ah, so warm!” He blew on the fire.
바로 그때, 탁! 알밤이 튀어나왔어요. | Just then, pop! The chestnut jumped out.
알밤은 호랑이 코에 딱 부딪쳤어요. | It hit the tiger right on the nose.
“앗, 뜨거워! 내 코!” | “Ouch! Hot, hot! My nose!”""",
"""호랑이는 코를 식히려고 물항아리에 앞발을 넣었어요. | He put his paw in the water jar to cool his nose.
그러자 자라가 앞발을 꽉 물었어요. | Snap! The turtle bit his paw.
“아야야! 이건 또 뭐야?” | “Ow, ow! What is this?”
호랑이는 깜짝 놀라 펄쩍 뛰었어요. | The tiger was so surprised that he jumped.
자라는 물속에서 킥킥 웃었어요. | The turtle giggled in the water.""",
"""호랑이는 뒤로 물러서다 개똥을 꾹 밟았어요. | The tiger stepped back, right onto the poop.
미끌, 꽈당! 호랑이가 엉덩방아를 찧었어요. | Slip, bump! He fell on his bottom.
“으악, 냄새! 이게 무슨 냄새야?” | “Yuck! What is that smell?”
“히히, 나야 나!” 개똥이 웃었어요. | “Hee-hee! It's me!” laughed the poop.
호랑이는 코를 막고 문으로 달려갔어요. | The tiger held his nose and ran to the door.""",
"""문 위에서 맷돌이 쿵 떨어졌어요. | Bonk! The grinding stone fell from above the door.
호랑이 머리 위에서 별이 빙글빙글 돌았어요. | The tiger saw stars going around and around.
비틀비틀 걷다가 멍석 위에 털썩 누웠어요. | He wobbled and fell onto the mat.
멍석이 호랑이를 둘둘 말았어요. | The mat rolled him up tight.
“살려 줘! 꼼짝도 못 하겠어!” | “Help! I can't move!”""",
"""지게가 호랑이를 번쩍 들어 업었어요. | The carrier picked up the tiger.
겅중겅중! 지게는 강가로 달려갔어요. | Hop, hop! It ran to the river.
“하나, 둘, 셋!” 호랑이가 강물에 풍덩 빠졌어요. | “One, two, three!” Splash! The tiger fell into the river.
호랑이는 어푸어푸 헤엄치며 외쳤어요. | The tiger swam away and shouted.
“잘못했어요! 다시는 안 올게요!” | “I'm sorry! I will never come back!”""",
"""친구들이 모두 할머니 곁으로 모였어요. | All the friends came back to the old woman.
“고맙다, 얘들아. 너희 덕분에 살았구나.” | “Thank you, my dear friends. You saved me.”
“작아도 함께하면 힘이 세요!” | “We are small, but together we are strong!”
이제 할머니는 활짝 웃었어요. | Now the old woman had a big smile.
“자, 팥죽을 한 그릇씩 더 먹자꾸나!” | “Now, let's all have one more bowl!”""",
"""모두 따뜻한 방에 둘러앉아 팥죽을 먹었어요. | They all sat in a warm room and ate porridge.
후루룩, 냠냠! 달콤하고 맛있었어요. | Slurp, yum! It was sweet and yummy.
창밖에는 하얀 눈이 소복소복 쌓였어요. | Outside, white snow fell softly.
할머니는 이제 혼자가 아니었어요. | The old woman was not alone anymore.
할머니와 친구들은 오래오래 행복하게 살았어요. | The old woman and her friends lived happily ever after.""",
]
QUIZ = [
 ("What did the old woman plant? (할머니가 밭에 심은 것은?)", ["Red beans (팥)", "Carrots (당근)", "Corn (옥수수)"], 0),
 ("What did the friends eat? (친구들이 먹은 것은?)", ["Rice cakes (떡)", "Red bean porridge (팥죽)", "Noodles (국수)"], 1),
 ("Who hid in the water jar? (물항아리에 숨은 친구는?)", ["The chestnut (알밤)", "The straw mat (멍석)", "The turtle (자라)"], 2),
 ("What did the tiger step on? (호랑이가 밟고 미끄러진 것은?)", ["The dog poop (개똥)", "A banana (바나나)", "The ice (얼음)"], 0),
 ("Who carried the tiger to the river? (호랑이를 강가로 업고 간 친구는?)", ["The grinding stone (맷돌)", "The wooden carrier (지게)", "The old woman (할머니)"], 1),
]
PAGES = [[tuple(x.strip() for x in l.split(" | ")) for l in p.strip().split("\n")] for p in TEXT]
if __name__ == "__main__":
    import snowqueen; snowqueen.PAGES = PAGES
    L = [k for p in PAGES for k, _ in p]
    print(len(PAGES), "쪽", len(L), "화면 · 같은 글", [k for k in set(L) if L.count(k) > 1], "· 영어 평균 낱말", round(sum(len(e.split()) for p in PAGES for _, e in p) / len(L), 1)); [print("⚠️", *b) for b in _check()]
