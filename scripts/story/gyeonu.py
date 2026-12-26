# 🌌 견우와 직녀(The Magpie Bridge) — 전래동화
#   원작: 입으로 전해 온 우리 옛이야기(지은이 없음 · 고구려 무덤 벽그림에도 나와요). 누구나 쓸 수 있어요. 글은 처음부터 새로 썼어요.
# ✅ 제작 전 점검(CLAUDE.md 점검표): ① 옛이야기 ② 실제 아이 없음
#   ③ 임금님은 벌을 주지 않고 '맡은 일'을 부탁해요 · 눈물은 한 쪽만 · 만나서 웃고, 헤어질 때도 아무도 울지 않아요
#   ④ 과거형 · 앞뒤가 이어짐(놀기만 함 → 약속 → 열심히 일함 → 칠석 → 비 → 새들의 다리 → 만남 → 내년 약속) ⑤ 영어 대개 5~10낱말, 어려운 낱말(loom · Milky Way) 대신 cloth · Star River
#   ⑥ 모든 쪽 5화면 · 그림 2장씩 ⑦ 봄(1~8쪽) → 여름(10쪽부터). 강 동쪽(오른쪽) = 견우, 서쪽(왼쪽) = 직녀 ⑧ 있는 목소리로
#   ⚠️ 영어 이름(Gyeonu · Jiknyeo)은 영어 목소리가 우리말로 읽게 story_en.py NAME_KO 에 넣어요
#   python3 -B scripts/story/gyeonu.py → 글 검사
from snowqueen import re, check as _check
TITLE, TITLE_EN = "견우와 직녀", "The Magpie Bridge"
TEXT = [
"""옛날 옛날 하늘나라에 옷감을 잘 짜는 직녀가 살았어요. | Once upon a time, a young woman named Jiknyeo lived in the sky.
직녀는 하늘나라 임금님의 딸이었어요. | She was the daughter of the Sky King.
달칵달칵, 탁! 직녀는 날마다 고운 옷감을 짰어요. | Click, clack! She made beautiful cloth every day.
그 옷감은 저녁노을이 되고, 무지개가 되었어요. | Her cloth became sunsets and rainbows.
“오늘은 분홍빛 노을을 짜 볼까?” | “Today, I will make a pink sunset!”""",
"""하늘나라 넓은 들판에는 소를 돌보는 견우가 살았어요. | A young man named Gyeonu lived in the wide green fields.
견우는 소들을 아주 사랑했어요. | He loved his cows very much.
“누렁아, 많이 먹고 튼튼해지렴.” | “Eat a lot and grow strong, my friend.”
음매! 누렁이가 꼬리를 살랑살랑 흔들었어요. | Moo! The big cow swished its tail.
견우가 밭을 가꾸면 별꽃이 쑥쑥 자랐어요. | He worked hard, and star flowers grew tall.""",
"""어느 봄날, 직녀는 들판으로 산책을 나갔어요. | One spring day, Jiknyeo went for a walk in the fields.
휘이잉! 바람이 불어 분홍 옷감이 훨훨 날아갔어요. | Whoosh! The wind blew her pink cloth away.
옷감은 누렁이의 뿔에 살포시 걸렸어요. | It landed on the big cow's horns.
“하하, 우리 누렁이가 멋쟁이가 됐네요!” | “Ha ha! My cow looks so pretty!”
견우와 직녀는 마주 보고 활짝 웃었어요. | Gyeonu and Jiknyeo looked at each other and laughed.""",
"""두 사람은 금세 친한 친구가 되었어요. | Soon, they became good friends.
직녀는 새콤달콤한 딸기를 나누어 주었어요. | She shared her sweet strawberries with him.
견우는 별꽃으로 꽃목걸이를 만들어 주었어요. | He made her a necklace of star flowers.
“당신과 함께 있으면 참 즐거워요.” | “I am so happy when I am with you.”
“나도 그래요. 우리 결혼할까요?” | “Me, too. Will you marry me?”""",
"""하늘나라 임금님도 무척 기뻐했어요. | The Sky King was very happy, too.
“부지런한 두 사람이 만났으니 참 잘됐구나!” | “You both work so hard. This is wonderful!”
둥둥 북소리가 울리고, 꽃잎이 눈처럼 날렸어요. | Drums played, and petals fell like snow.
하늘나라 사람들은 구름 위에서 춤을 추었어요. | The sky people danced on the clouds.
견우와 직녀는 두 손을 꼭 잡았어요. | Gyeonu and Jiknyeo held hands.""",
"""두 사람은 날마다 함께 놀았어요. | They played together every day.
구름 미끄럼도 타고, 별똥별도 구경했어요. | They slid down clouds and watched shooting stars.
“일은 내일 하고, 오늘은 더 놀아요!” | “Let's play today and work tomorrow!”
하지만 다음 날도, 그다음 날도 놀기만 했어요. | But they played the next day, and the next day, too.
새 옷감은 하나도 없고, 소들은 배가 고팠어요. | There was no new cloth, and the cows were hungry.""",
"""배고픈 소들이 임금님의 꽃밭으로 들어갔어요. | The hungry cows walked into the King's garden.
아삭아삭! 소들이 꽃을 몽땅 먹어 버렸어요. | Munch, munch! They ate all the flowers.
하늘에는 노을도 무지개도 뜨지 않았어요. | There were no more sunsets or rainbows.
임금님은 걱정이 되어 두 사람을 불렀어요. | The King was worried, so he called them.
“얘들아, 모두가 너희 일을 기다리고 있단다.” | “My children, everyone needs your work.”""",
"""“저희가 잘못했어요. 할 일을 잊고 놀기만 했어요.” | “We are sorry. We forgot our work.”
임금님은 한참 동안 생각했어요. | The King thought for a long time.
“은하수 양쪽에서 각자 맡은 일을 하거라.” | “You must work on two sides of the Star River.”
“일곱 번째 달 일곱 번째 날에는 만나도 좋다.” | “You can meet on the seventh day of the seventh month.”
견우와 직녀는 고개를 끄덕이고 손가락을 걸었어요. | They nodded and made a pinky promise.""",
"""견우는 소들과 함께 강 동쪽으로 갔어요. | Gyeonu went to the east side with his cows.
직녀는 옷감을 짜러 강 서쪽으로 갔어요. | Jiknyeo went to the west side to make cloth.
두 사람 사이로 반짝반짝 은하수가 흘렀어요. | The bright Star River ran between them.
“일곱 번째 달에 꼭 만나요!” | “See you in the seventh month!”
“그날까지 씩씩하게 지낼게요!” | “I will be strong until then!”""",
"""견우는 아침마다 소들에게 싱싱한 풀을 주었어요. | Every morning, Gyeonu gave his cows fresh grass.
직녀는 다시 달칵달칵 옷감을 짰어요. | Click, clack! Jiknyeo made cloth again.
하늘에는 노을과 무지개가 돌아왔어요. | Sunsets and rainbows came back to the sky.
보고 싶을 때면 강 건너로 손을 흔들었어요. | When they missed each other, they waved across the river.
“견우님, 오늘 노을은 당신에게 주는 선물이에요!” | “Gyeonu, today's sunset is a gift for you!”""",
"""드디어 일곱 번째 달 일곱 번째 날, 칠석이 되었어요. | At last, the seventh day of the seventh month came.
견우와 직녀는 강가로 힘껏 달려갔어요. | They ran to the river as fast as they could.
그런데 강에는 다리가 하나도 없었어요. | But there was no bridge!
“강이 너무 넓어서 건널 수가 없어요!” | “The river is too wide to cross!”
두 사람의 눈에서 눈물이 또르르 흘렀어요. | Tears rolled down their faces.""",
"""눈물은 비가 되어 땅으로 주룩주룩 내렸어요. | Their tears fell to the earth as rain.
냇물이 불어나고, 논과 밭이 물에 잠겼어요. | The streams grew, and water covered the fields.
토끼와 다람쥐는 높은 언덕으로 올라갔어요. | Rabbits and squirrels ran up a high hill.
“왜 이렇게 비가 많이 올까?” | “Why is it raining so much?”
“저건 견우와 직녀의 눈물이야!” 까치가 말했어요. | “Those are the tears of Gyeonu and Jiknyeo!” said a magpie.""",
"""“우리가 다리를 놓아 주자!” | “Let's make a bridge for them!”
“좋아! 우리 까마귀들도 도울게.” | “Good idea! We crows will help, too.”
온 나라의 까치와 까마귀가 모여들었어요. | Magpies and crows came from all over the land.
푸드덕푸드덕! 새들은 비를 뚫고 날아올랐어요. | Flap, flap, flap! They flew up through the rain.
구름을 지나고 달을 지나 은하수까지 갔어요. | They flew past the clouds and the moon to the Star River.""",
"""새들은 은하수 위에 나란히 줄을 섰어요. | The birds lined up over the Star River.
날개와 날개를 꼭 붙이니 긴 다리가 되었어요. | Wing to wing, they made a long bridge.
“자, 우리 등을 밟고 건너세요!” | “Come on! Walk across our backs!”
“고마워요. 살금살금 걸을게요.” | “Thank you! We will walk softly.”
견우와 직녀는 한 걸음 한 걸음 가까워졌어요. | Step by step, they came closer and closer.""",
"""다리 한가운데에서 두 사람은 꼭 껴안았어요. | In the middle of the bridge, they hugged each other.
“정말 보고 싶었어요!” | “I missed you so much!”
“나도 날마다 당신을 생각했어요.” | “I thought about you every day.”
까치도 까마귀도 기뻐서 깍깍 노래했어요. | The magpies and the crows sang happily.
그러자 땅에 내리던 비가 뚝 그쳤어요. | Then the rain on the earth stopped.""",
"""두 사람은 밤새 도란도란 이야기를 나누었어요. | They talked all night long.
견우는 새로 태어난 송아지 이야기를 했어요. | Gyeonu talked about his new baby cow.
직녀는 새로 만든 무지개 이야기를 했어요. | Jiknyeo talked about her new rainbow.
임금님도 그 모습을 보고 빙그레 웃었어요. | The King saw them and smiled.
“참 부지런히 지냈구나. 내년에도 꼭 만나거라!” | “You worked so hard! You can meet again next year, too.”""",
"""아침이 되자 집으로 돌아갈 시간이 되었어요. | Morning came, and it was time to go home.
하지만 이번에는 아무도 울지 않았어요. | But this time, nobody cried.
“내년에도 우리가 다리가 되어 줄게요!” | “We will be your bridge again next year!”
까치와 까마귀의 머리 깃털은 온통 헝클어져 있었어요. | The feathers on the birds' heads were all messy.
직녀는 새들의 머리를 살살 쓰다듬어 주었어요. | Jiknyeo gently patted their heads.""",
"""지금도 여름밤이면 은하수 양쪽에 두 별이 반짝여요. | Even now, on summer nights, two stars shine by the Star River.
“저 별은 견우별, 저 별은 직녀별이야!” | “That star is Gyeonu, and that star is Jiknyeo!”
칠석날 비가 내리면 사람들은 이렇게 말해요. | When it rains on that special day, people say this.
“견우와 직녀가 만나서 기쁜가 봐.” | “Gyeonu and Jiknyeo are together, and they are happy!”
멀리 있어도 두 사람의 마음은 언제나 함께예요. | Even far apart, their hearts are always together.""",
]
QUIZ = [
 ("What did Jiknyeo make every day? (직녀가 날마다 만든 것은?)", ["Shoes (신발)", "Cloth (옷감)", "Bread (빵)"], 1),
 ("What did Gyeonu make for Jiknyeo? (견우가 직녀에게 만들어 준 것은?)", ["A flower necklace (꽃목걸이)", "A hat (모자)", "A kite (연)"], 0),
 ("Who ate the King's flowers? (임금님의 꽃을 먹은 것은?)", ["The rabbits (토끼들)", "The pigs (돼지들)", "The cows (소들)"], 2),
 ("What did their tears become? (두 사람의 눈물은 무엇이 되었나요?)", ["Snow (눈)", "Rain (비)", "Candy (사탕)"], 1),
 ("Who made the bridge? (다리를 만들어 준 것은?)", ["Magpies and crows (까치와 까마귀)", "Ducks (오리들)", "Turtles (거북이들)"], 0),
]
PAGES = [[tuple(x.strip() for x in l.split(" | ")) for l in p.strip().split("\n")] for p in TEXT]
if __name__ == "__main__":
    import snowqueen; snowqueen.PAGES = PAGES
    L = [k for p in PAGES for k, _ in p]
    print(len(PAGES), "쪽", len(L), "화면 · 같은 글", [k for k in set(L) if L.count(k) > 1], "· 영어 평균 낱말", round(sum(len(e.split()) for p in PAGES for _, e in p) / len(L), 1)); [print("⚠️", *b) for b in _check()]
