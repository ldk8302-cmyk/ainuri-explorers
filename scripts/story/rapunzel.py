# 🌿 라푼젤(Rapunzel) — 세계 명작
#   원작: 그림 형제 『어린이와 가정을 위한 이야기』 12번(1812년 첫 책). 200년이 넘어 누구나 쓸 수 있는 이야기예요.
#   글은 처음부터 새로 썼어요. 영화에서 새로 만든 것(마법의 꽃 · 빛나는 머리카락 · 하늘로 띄우는 등 · 도둑 · 공주라는 비밀 · 곁의 동물 등)은 하나도 쓰지 않아요.
#   무서운 부분은 부드럽게: 왕자가 다치는 대신 길을 잃어요. 라푼젤은 털실 사다리를 직접 떠서 스스로 내려올 준비를 해요.
#   python3 scripts/story/rapunzel.py → 글 검사(길이 · 문장 수 · 문장부호)
# ✅ 제작 전 점검(CLAUDE.md 점검표): ① 1812년 원작 · 새로 만든 영화 설정 없음 ② 실제 아이 없음 ③ 헤어질 때 "꼭 다시 만나자", 마녀도 끝에 사과, 다치는 장면은 눈에 모래로
#   ④ 엄마 · 아빠 · 마녀가 끝에 어떻게 됐는지 있음 ⑤ 쉬운 과거형, 대개 5~10낱말 ⑥ 모든 쪽 5화면 이하 ⑦ 그림 프롬프트와 ⑧ 목소리 배역은 글이 정해진 뒤에
import re
TITLE, TITLE_EN = "라푼젤", "Rapunzel"
# 쪽마다 한글 | 영어(한 줄 = 한 화면)
TEXT = [
"""옛날 옛날에 사이좋은 엄마와 아빠가 살았어요. | Once upon a time, a kind mom and dad lived together.
곧 아기가 태어날 거예요. | They were going to have a baby soon.
창밖에는 높은 담으로 둘러싸인 예쁜 채소밭이 있었어요. | Outside the window was a pretty garden with a high wall.
“저 초록 상추, 정말 맛있겠다!” 엄마가 말했어요. | “That green lettuce looks so yummy!” said Mom.
하지만 그곳은 마녀의 밭이었어요. | But it was a witch's garden.""",
"""엄마는 상추가 자꾸자꾸 먹고 싶었어요. | Mom wanted the lettuce more and more.
“여보, 한 입만 먹으면 힘이 날 것 같아요.” | “One bite would make me feel better,” she said.
캄캄한 밤, 아빠는 담을 살금살금 넘었어요. | That night, Dad quietly climbed over the wall.
쏙쏙! 상추를 한 줌 뽑았어요. | Pop, pop! He picked a handful of lettuce.
그때 뒤에서 커다란 그림자가 나타났어요. | Then a big shadow came up behind him.""",
"""“내 상추를 몰래 가져가다니!” 마녀가 소리쳤어요. | “You are taking my lettuce!” shouted the witch.
“죄송해요. 아내가 많이 아파서 그랬어요.” | “I'm sorry. My wife is not well,” he said.
마녀는 아빠를 한참 쳐다보았어요. | The witch looked at him for a long time.
“상추는 가져가. 대신 아기가 태어나면 내가 키우겠다!” | “Take the lettuce. But I will raise your baby!”
겁이 난 아빠는 그만 고개를 끄덕였어요. | Dad was so scared that he nodded.""",
"""얼마 뒤 귀여운 여자 아기가 태어났어요. | Soon, a sweet baby girl was born.
휘이잉! 바람과 함께 마녀가 찾아왔어요. | Whoosh! The witch came with the wind.
“약속을 잊지 않았겠지? 이 아기 이름은 라푼젤이다.” | “Remember our promise? Her name is Rapunzel.”
라푼젤은 상추처럼 생긴 채소의 이름이에요. | Rapunzel is the name of a leafy green plant.
엄마와 아빠가 속삭였어요. “사랑해. 꼭 다시 만나자.” | “We love you. We will meet again,” they whispered.""",
"""라푼젤은 노래를 좋아하는 아이로 자랐어요. | Rapunzel grew up and loved to sing.
머리카락도 쑥쑥, 아주 길게 자랐어요. | Her hair grew and grew, too.
어느 날 마녀는 라푼젤을 숲속 탑으로 데려갔어요. | One day, the witch took her to a tower in the woods.
탑에는 문도 없고 계단도 없었어요. | It had no door and no stairs.
맨 꼭대기에 작은 창문 하나만 있었어요. | It had just one little window at the top.""",
"""마녀는 탑 아래에서 이렇게 불렀어요. | The witch called from under the tower.
“라푼젤, 라푼젤, 머리카락을 내려 다오!” | “Rapunzel, Rapunzel, let down your hair!”
라푼젤은 길게 땋은 머리를 창밖으로 내렸어요. | Rapunzel let her long braid down from the window.
스르르륵! 머리카락이 땅까지 닿았어요. | Swish! Her hair reached the ground.
마녀는 그것을 잡고 영차영차 올라왔어요. | The witch held it and climbed up, up, up.""",
"""마녀가 가고 나면 라푼젤은 늘 혼자였어요. | When the witch left, Rapunzel was all alone.
“저 산 너머에는 무엇이 있을까?” | “What is behind those hills?” she wondered.
라푼젤은 새들에게 빵 조각을 나누어 주었어요. | She shared her bread with the birds.
그리고 창가에 앉아 노래를 불렀어요. | Then she sat by the window and sang.
랄랄라, 노랫소리가 숲속으로 퍼졌어요. | La, la, la! Her song filled the woods.""",
"""어느 날 왕자가 숲길을 지나가고 있었어요. | One day, a prince was walking in the woods.
“어디서 이렇게 고운 노래가 들리지?” | “Who is singing that lovely song?” he asked.
왕자는 노래를 따라가다 높은 탑을 보았어요. | He followed the song and found the tall tower.
빙글빙글 돌아봐도 문이 없었어요. | He walked around and around, but there was no door.
왕자는 다음 날에도, 그다음 날에도 노래를 들으러 왔어요. | He came back to hear the song every day.""",
"""어느 저녁, 왕자는 나무 뒤에 숨어 마녀를 보았어요. | One evening, the prince hid and saw the witch.
“라푼젤, 라푼젤, 머리카락을 내려 다오!” | “Rapunzel, Rapunzel, let down your hair!”
긴 머리카락이 스르르 내려왔어요. | The long hair came down. Swish!
왕자의 눈이 동그래졌어요. | The prince's eyes grew big.
“아하! 저렇게 올라가는구나.” | “Aha! That is the way up!” he said.""",
"""다음 날, 왕자가 탑 아래에서 불렀어요. | The next day, the prince called up to the tower.
“라푼젤, 라푼젤, 머리카락을 내려 주세요!” | “Rapunzel, Rapunzel, please let down your hair!”
창문으로 올라온 사람은 마녀가 아니었어요. | It was not the witch who climbed in.
“누, 누구세요?” 라푼젤이 깜짝 놀랐어요. | “Wh-who are you?” asked Rapunzel in surprise.
“놀라게 해서 미안해요. 노래가 정말 좋아서 왔어요.” | “I'm sorry I scared you. I love your song,” said the prince.""",
"""두 사람은 금세 친구가 되었어요. | The two soon became friends.
왕자는 파란 바다와 북적북적한 시장 이야기를 들려주었어요. | The prince told her about the blue sea and busy markets.
“나도 내 눈으로 보고 싶어!” | “I want to see them, too!” said Rapunzel.
라푼젤에게 좋은 생각이 떠올랐어요. | Then she had a good idea.
“올 때마다 털실을 가져다줘. 내가 사다리를 만들게!” | “Bring me some yarn each time. I will make a ladder!”""",
"""라푼젤은 밤마다 털실 사다리를 떴어요. | Every night, Rapunzel made her yarn ladder.
한 코, 두 코, 또 한 코. | One loop, two loops, and one more loop.
손가락이 아파도 멈추지 않았어요. | Her fingers hurt, but she did not stop.
사다리는 조금씩 조금씩 길어졌어요. | The ladder grew longer and longer.
“이제 조금만 더 하면 내려갈 수 있어!” | “Just a little more, and I can go down!”""",
"""그런데 어느 날, 라푼젤이 그만 말해 버렸어요. | But one day, Rapunzel let the secret out.
“왕자님은 훨씬 빨리 올라오는데요?” | “The prince climbs up much faster than you!”
마녀의 얼굴이 빨개졌어요. “뭐라고? 왕자?” | The witch's face turned red. “What? A prince?”
마녀는 침대 밑에서 털실 사다리도 찾아냈어요. | She found the yarn ladder under the bed, too.
“네가 나를 속였구나!” | “You tricked me!” she shouted.""",
"""싹둑! 마녀가 긴 머리카락을 잘라 버렸어요. | Snip! The witch cut off the long hair.
라푼젤의 눈에 눈물이 고였어요. | Rapunzel's eyes filled with tears.
하지만 용기를 내어 말했어요. | But she was brave and spoke up.
“저는 넓은 세상을 보고 싶어요!” | “I want to see the big, wide world!”
마녀는 라푼젤을 아주 먼 들판으로 보냈어요. | The witch sent her to a field far away.""",
"""그날 저녁, 왕자가 탑에 올라왔어요. | That evening, the prince climbed the tower.
그런데 라푼젤은 없고 마녀가 서 있었어요. | But he found the witch, not Rapunzel.
왕자는 서둘러 내려오다 가시덤불에 쿵 떨어졌어요. | The prince hurried down and fell into a bush. Thump!
눈에 모래가 들어가 앞이 뿌옇게 보였어요. | Sand got in his eyes. He could not see well.
“그래도 라푼젤을 꼭 찾을 거야.” | “I will still find Rapunzel,” he said.""",
"""왕자는 숲을 지나고 냇물을 건넜어요. | The prince walked through woods and over streams.
봄이 가고, 여름이 가고, 가을이 왔어요. | Spring went by, then summer, and fall came.
그러던 어느 날, 바람에 노랫소리가 실려 왔어요. | Then one day, he heard a song in the wind.
“랄랄라… 이 노래는!” | “La, la, la… I know that song!”
왕자는 노래가 들리는 쪽으로 달려갔어요. | He ran toward the sweet sound.""",
"""들판의 작은 집에 라푼젤이 살고 있었어요. | Rapunzel was there, in her own little house.
“왕자님!” “라푼젤!” | “Prince!” “Rapunzel!”
라푼젤은 왕자를 꼭 안고 기쁨의 눈물을 흘렸어요. | Rapunzel hugged him and cried happy tears.
똑, 똑. 따뜻한 눈물이 왕자의 눈에 떨어졌어요. | Drip, drop. Her warm tears fell on his eyes.
왕자의 눈이 반짝 맑아졌어요. “라푼젤, 당신이 보여요!” | His eyes became clear. “Rapunzel, I can see you!”""",
"""두 사람은 손을 잡고 넓은 세상으로 걸어갔어요. | Hand in hand, they walked into the wide world.
라푼젤은 엄마와 아빠도 다시 만나 꼭 안았어요. | Rapunzel found her mom and dad and hugged them tight.
마녀도 말했어요. “내가 욕심을 부려서 미안하구나.” | “I was selfish. I'm sorry,” said the witch.
라푼젤은 짧은 머리를 흔들며 새 노래를 불렀어요. | Rapunzel shook her short hair and sang a new song.
그리고 모두 오래오래 행복하게 살았어요. | And they all lived happily ever after.""",
]
QUIZ = [
 ("What did Mom want to eat? (엄마는 무엇을 먹고 싶었나요?)", ["Lettuce (상추)", "An apple (사과)", "Bread (빵)"], 0),
 ("What did the witch climb? (마녀는 무엇을 잡고 올라갔나요?)", ["A long braid (긴 머리카락)", "The stairs (계단)", "A tree (나무)"], 0),
 ("What did Rapunzel make? (라푼젤은 무엇을 만들었나요?)", ["A hat (모자)", "A yarn ladder (털실 사다리)", "A kite (연)"], 1),
 ("How did the prince find Rapunzel? (왕자는 어떻게 라푼젤을 찾았나요?)", ["He saw a map. (지도를 봐서)", "He asked the witch. (마녀에게 물어서)", "He heard her song. (노래를 들어서)"], 2),
 ("What helped the prince see again? (왕자의 눈은 무엇 덕분에 나았나요?)", ["Warm tears (따뜻한 눈물)", "Glasses (안경)", "Cold snow (차가운 눈)"], 0),
]
PAGES = [[tuple(x.strip() for x in l.split(" | ")) for l in p.strip().split("\n")] for p in TEXT]
def check():
    bad = []
    n = lambda t: len([x for x in re.split(r"(?<=[.!?])\s+", re.sub(r"[“\"][^”\"]*[”\"]", "Q", t)) if x])
    for i, p in enumerate(PAGES, 1):
        for ko, en in p:
            if not 5 < len(ko) <= 60: bad.append((i, "한글 길이", ko))
            if n(ko) > 2 or n(en) > 3: bad.append((i, "문장 수", ko, en))
            if not re.match(r"^[A-Z\"“][^가-힣]+[.!?\"”]$", en): bad.append((i, "영어 부호", en))
            if len(en.split()) > 14: bad.append((i, "영어가 길어요", len(en.split()), en))
    return bad
if __name__ == "__main__":
    print(len(PAGES), "쪽", sum(map(len, PAGES)), "화면"); [print("⚠️", *b) for b in check()]
