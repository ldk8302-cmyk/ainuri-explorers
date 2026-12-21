/**
 * 📚 그림책 읽기 이야기(24권) — 장면 그림(art/storybook)과 같은 친구들이 나와요
 * page: [한국어 문장, 크게 보여 줄 친구(toy 키), 같은 내용의 영어 문장]
 * quiz: 질문 · 보기(toy 키면 그림, 아니면 글) · 정답
 */
export interface StoryQ { q: string; opts: string[]; a: string; pic?: boolean }
/** page: [한국어, 동그라미 그림(그림 친구·소품·사람), 영어, 장면 번호(명작·옛이야기만: 0 처음 · 1 가운데 · 2 끝)] */
export type Page = [string, string, string] | [string, string, string, number];
/** cat: world 세계 명작 · korea 우리 옛이야기 · 없으면 그림책 */
export interface Story { k: string; title: string; en: string; pages: Page[]; quiz: StoryQ[]; cat?: "world" | "korea" }


/** 세계 명작(7) · 우리 옛이야기(5): 아이들이 이미 아는 이야기를 6쪽으로 짧게 다시 썼어요. 책장 맨 앞에 나와요 */
export const TALES: Story[] = [
  { k: "cinderella", cat: "world", title: "신데렐라", en: "Cinderella", pages: [
    ["신데렐라는 새엄마와 언니들과 함께 살았어요. 날마다 청소를 했어요.", "cinder", "Cinderella lived with her stepmother and stepsisters. She cleaned every day.", 0],
    ["어느 날, 성에서 무도회가 열렸어요. 신데렐라는 갈 수 없어서 울었어요.", "castle", "One day, there was a ball at the castle. Cinderella could not go, so she cried.", 0],
    ["그때 요정 할머니가 나타났어요. “얍!” 호박이 마차로 변했어요!", "coach", "Then a fairy godmother appeared. \"Poof!\" A pumpkin turned into a coach!", 1],
    ["신데렐라는 반짝이는 드레스를 입고 유리 구두를 신었어요.", "slipper", "Cinderella wore a sparkly dress and glass slippers.", 1],
    ["열두 시가 되자 신데렐라는 급히 뛰어갔어요. 유리 구두 한 짝이 벗겨졌어요.", "bell", "At midnight, Cinderella ran away fast. One glass slipper fell off.", 2],
    ["왕자님이 유리 구두의 주인을 찾았어요. 구두는 신데렐라의 발에 꼭 맞았어요!", "cinderball", "The prince looked for the owner of the slipper. It fit Cinderella perfectly!", 2]
  ], quiz: [
    { q: "호박이 무엇으로 변했나요?", opts: ["마차", "기차", "배"], a: "마차" },
    { q: "신데렐라가 잃어버린 것은?", opts: ["slipper", "crown", "umbrella"], a: "slipper", pic: true },
    { q: "신데렐라는 몇 시에 급히 뛰어갔나요?", opts: ["열두 시", "아침 일곱 시", "세 시"], a: "열두 시" }
  ] },
  { k: "snowwhite", cat: "world", title: "백설공주", en: "Snow White", pages: [
    ["욕심 많은 왕비에게는 말하는 요술 거울이 있었어요.", "mirror", "The jealous queen had a magic mirror that could talk.", 0],
    ["“세상에서 누가 제일 예쁘니?” “백설공주예요!” 왕비는 화가 났어요.", "queen", "\"Who is the fairest of all?\" \"Snow White!\" The queen got angry.", 0],
    ["백설공주는 숲으로 도망쳐 일곱 난쟁이의 작은 집에서 살게 되었어요.", "dwarf", "Snow White ran into the forest. She lived in the little house of the seven dwarfs.", 1],
    ["어느 날, 몰래 찾아온 왕비가 빨간 독사과를 주었어요.", "apple", "One day, the queen came in secret and gave her a red poison apple.", 1],
    ["사과를 한 입 먹은 백설공주는 깊은 잠에 빠졌어요. 난쟁이들은 슬퍼했어요.", "dwarf2", "Snow White took one bite and fell into a deep sleep. The dwarfs were sad.", 1],
    ["지나가던 왕자님 덕분에 백설공주는 잠에서 깨어났어요. 모두 기뻐했어요!", "snow", "Thanks to a passing prince, Snow White woke up. Everyone was happy!", 2]
  ], quiz: [
    { q: "왕비에게 있던 말하는 물건은?", opts: ["mirror", "lamp", "ball"], a: "mirror", pic: true },
    { q: "백설공주가 먹은 것은?", opts: ["apple", "cake", "banana"], a: "apple", pic: true },
    { q: "백설공주는 누구와 함께 살았나요?", opts: ["일곱 난쟁이", "아기 돼지 삼형제", "토끼와 거북이"], a: "일곱 난쟁이" }
  ] },
  { k: "aladdin", cat: "world", title: "알라딘과 요술 램프", en: "Aladdin and the Magic Lamp", pages: [
    ["알라딘은 마법사의 말을 듣고 깊은 동굴에 들어갔어요.", "magician", "Aladdin went into a deep cave because a magician told him to.", 0],
    ["동굴 안에는 반짝이는 보석과 낡은 램프가 있었어요.", "lamp", "In the cave, there were shiny jewels and an old lamp.", 0],
    ["램프를 쓱쓱 문지르자 펑! 램프의 요정이 나타났어요.", "genie", "Aladdin rubbed the lamp. Poof! A genie came out of the lamp.", 1],
    ["“주인님, 소원을 말씀하세요!” 알라딘은 멋진 궁전을 부탁했어요.", "castle", "\"Master, tell me your wish!\" Aladdin wished for a fine palace.", 1],
    ["알라딘은 착한 공주님과 결혼해 궁전에서 살았어요.", "princessA", "Aladdin married a kind princess and lived in the palace.", 2],
    ["나쁜 마법사가 램프를 훔쳐 갔지만, 알라딘은 지혜롭게 램프를 되찾았어요.", "aladdin", "The bad magician stole the lamp, but Aladdin cleverly got it back.", 2]
  ], quiz: [
    { q: "램프를 문지르자 나타난 것은?", opts: ["genie", "mirror", "goblin"], a: "genie", pic: true },
    { q: "알라딘이 동굴에서 찾은 것은?", opts: ["lamp", "umbrella", "ball"], a: "lamp", pic: true },
    { q: "램프를 훔쳐 간 사람은?", opts: ["나쁜 마법사", "공주님", "요정 할머니"], a: "나쁜 마법사" }
  ] },
  { k: "pigs", cat: "world", title: "아기 돼지 삼형제", en: "The Three Little Pigs", pages: [
    ["아기 돼지 삼형제가 각자 집을 짓기로 했어요.", "pig", "Three little pigs decided to build their own houses.", 0],
    ["첫째는 지푸라기로, 둘째는 나무로 뚝딱 집을 지었어요.", "hstraw", "The first pig used straw. The second pig used sticks.", 0],
    ["셋째는 힘들어도 벽돌로 튼튼하게 집을 지었어요.", "hbrick", "The third pig worked hard and built a strong brick house.", 0],
    ["늑대가 와서 후우! 불자 지푸라기 집과 나무 집이 날아갔어요.", "wolf", "A wolf came and blew, whoo! The straw house and the stick house flew away.", 1],
    ["하지만 벽돌집은 아무리 불어도 끄떡없었어요.", "hbrick", "But the brick house did not move at all.", 1],
    ["늑대는 도망가고, 삼형제는 벽돌집에서 사이좋게 살았어요.", "pig", "The wolf ran away, and the three pigs lived happily in the brick house.", 2]
  ], quiz: [
    { q: "늑대가 불어도 끄떡없던 집은?", opts: ["hbrick", "hstraw", "hstick"], a: "hbrick", pic: true },
    { q: "집을 후우 불어 날린 동물은?", opts: ["wolf", "sheep", "duck"], a: "wolf", pic: true },
    { q: "셋째 돼지는 무엇으로 집을 지었나요?", opts: ["벽돌", "지푸라기", "나무"], a: "벽돌" }
  ] },
  { k: "redhood", cat: "world", title: "빨간 모자", en: "Little Red Riding Hood", pages: [
    ["빨간 모자는 아픈 할머니께 빵과 우유를 가져다드리러 갔어요.", "redhood", "Little Red Riding Hood took bread and milk to her sick grandma.", 0],
    ["엄마는 “한눈팔지 말고 곧장 가렴.” 하고 말했어요.", "bread", "Mom said, \"Go straight there. Do not stop to play.\"", 0],
    ["그런데 숲에서 만난 늑대가 꽃을 꺾어 가라고 꾀었어요.", "flower", "But a wolf in the forest told her to pick flowers.", 1],
    ["그사이 늑대가 할머니 집에 먼저 갔어요. 할머니는 얼른 옷장에 숨었어요.", "grandma", "Meanwhile, the wolf got to Grandma's house first. Grandma quickly hid in the closet.", 1],
    ["“할머니, 입이 왜 이렇게 커요?” “너를 잡아먹으려고!”", "wolf", "\"Grandma, why is your mouth so big?\" \"To eat you up!\"", 2],
    ["그때 사냥꾼이 달려와 늑대를 쫓아냈어요. 빨간 모자는 엄마 말을 잘 듣기로 했어요.", "hunter", "Just then, a hunter ran in and chased the wolf away. Red Riding Hood promised to listen to Mom.", 2]
  ], quiz: [
    { q: "빨간 모자가 할머니께 가져간 것은?", opts: ["bread", "pizza", "carrot"], a: "bread", pic: true },
    { q: "할머니 집에 먼저 간 동물은?", opts: ["wolf", "bear", "pig"], a: "wolf", pic: true },
    { q: "늑대를 쫓아낸 사람은?", opts: ["사냥꾼", "왕자님", "요정 할머니"], a: "사냥꾼" }
  ] },
  { k: "jack", cat: "world", title: "잭과 콩나무", en: "Jack and the Beanstalk", pages: [
    ["잭은 소를 팔러 갔다가 소와 요술 콩을 바꿨어요.", "beans", "Jack went to sell the cow, but he traded it for magic beans.", 0],
    ["엄마는 화가 나서 콩을 창밖으로 휙 던졌어요.", "jackmom", "Mom got angry and threw the beans out the window.", 0],
    ["다음 날 아침, 콩나무가 하늘까지 쑥쑥 자라 있었어요!", "beanstalk", "The next morning, a beanstalk had grown all the way up to the sky!", 1],
    ["잭은 콩나무를 타고 올라가 거인의 성에 갔어요.", "giant", "Jack climbed the beanstalk and got to a giant's castle.", 2],
    ["거인이 쿨쿨 자는 사이, 잭은 황금 알을 낳는 닭을 안고 내려왔어요.", "hen", "While the giant was sleeping, Jack carried down a hen that laid golden eggs.", 2],
    ["잭이 콩나무를 싹둑 베어서 거인은 내려오지 못했어요. 잭과 엄마는 행복하게 살았어요.", "goldegg", "Jack chopped down the beanstalk, so the giant could not come down. Jack and Mom lived happily.", 1]
  ], quiz: [
    { q: "잭이 소와 바꾼 것은?", opts: ["beans", "carrot", "apple"], a: "beans", pic: true },
    { q: "콩나무 위 성에 살던 사람은?", opts: ["거인", "요정", "공주님"], a: "거인" },
    { q: "잭이 가져온 닭은 어떤 알을 낳나요?", opts: ["황금 알", "초콜릿 알", "돌멩이"], a: "황금 알" }
  ] },
  { k: "race", cat: "world", title: "토끼와 거북이", en: "The Tortoise and the Hare", pages: [
    ["깡충깡충 토끼가 느림보 거북이를 놀렸어요.", "bunny", "Hopping Hare made fun of slow Tortoise.", 0],
    ["“그럼 저 언덕까지 달리기 시합을 하자!” 거북이가 말했어요.", "turtle", "\"Then let's race to that hill!\" said Tortoise.", 0],
    ["토끼는 쌩쌩 앞서 달리다가 나무 아래에서 낮잠을 잤어요.", "tree", "Hare ran far ahead. Then he took a nap under a tree.", 1],
    ["거북이는 쉬지 않고 엉금엉금 계속 걸어갔어요.", "turtle", "Tortoise kept walking slowly without stopping.", 1],
    ["토끼가 깨어났을 때, 거북이는 벌써 언덕 위에 도착했어요!", "flag", "When Hare woke up, Tortoise had already reached the top of the hill!", 2],
    ["느려도 끝까지 열심히 하면 이길 수 있어요.", "star", "Even if you are slow, you can win if you keep trying.", 2]
  ], quiz: [
    { q: "시합에서 이긴 친구는?", opts: ["turtle", "bunny", "frog"], a: "turtle", pic: true },
    { q: "토끼는 시합 중에 무엇을 했나요?", opts: ["낮잠을 잤어요", "밥을 먹었어요", "수영을 했어요"], a: "낮잠을 잤어요" },
    { q: "이 이야기가 알려 주는 것은?", opts: ["끝까지 열심히 해요", "빨리만 가면 돼요", "친구를 놀려요"], a: "끝까지 열심히 해요" }
  ] },
  { k: "sunmoon", cat: "korea", title: "해님 달님", en: "The Sun and the Moon", pages: [
    ["떡을 팔고 오던 엄마 앞에 호랑이가 나타났어요. “떡 하나 주면 안 잡아먹지!”", "tiger", "A tiger stopped Mom on her way home. \"Give me a rice cake, and I won't eat you!\"", 0],
    ["호랑이는 떡을 다 빼앗아 먹고, 엄마인 척 오누이 집으로 갔어요.", "ricecake", "The tiger ate all the rice cakes. Then he went to the children's house, pretending to be Mom.", 0],
    ["“엄마 손이 왜 이렇게 털이 많아요?” 오누이는 호랑이인 걸 알았어요.", "sister", "\"Mom, why is your hand so hairy?\" The children knew it was the tiger.", 1],
    ["오누이는 뒷문으로 나가 높은 나무 위로 올라갔어요.", "tree", "The brother and sister ran out the back door and climbed a tall tree.", 1],
    ["“하늘님, 도와주세요!” 하늘에서 튼튼한 동아줄이 내려왔어요.", "rope", "\"Please help us!\" A strong rope came down from the sky.", 2],
    ["하늘로 올라간 오빠는 달님이 되고, 동생은 해님이 되었어요.", "sun", "The brother went up and became the moon. The sister became the sun.", 2]
  ], quiz: [
    { q: "엄마 앞에 나타난 동물은?", opts: ["tiger", "cat", "cow"], a: "tiger", pic: true },
    { q: "오누이를 구해 준 것은?", opts: ["하늘에서 내려온 동아줄", "커다란 배", "하늘을 나는 양탄자"], a: "하늘에서 내려온 동아줄" },
    { q: "동생은 무엇이 되었나요?", opts: ["sun", "moon", "star"], a: "sun", pic: true }
  ] },
  { k: "heungbu", cat: "korea", title: "흥부와 놀부", en: "Heungbu and Nolbu", pages: [
    ["욕심쟁이 형 놀부는 착한 동생 흥부를 집에서 내쫓았어요.", "nolbu", "Greedy Nolbu, the older brother, sent kind Heungbu away from home.", 0],
    ["흥부는 다리를 다친 제비를 정성껏 고쳐 주었어요.", "swallow", "Heungbu kindly fixed a swallow's hurt leg.", 0],
    ["봄이 되자 제비가 박씨를 물어 왔어요. 지붕 위에 커다란 박이 열렸어요.", "gourd", "In spring, the swallow brought a gourd seed. Big gourds grew on the roof.", 1],
    ["슬근슬근 톱질하세! 박 속에서 금은보화가 쏟아졌어요.", "gourdgold", "They sawed the gourd open. Gold and treasure poured out!", 2],
    ["샘이 난 놀부는 일부러 제비 다리를 다치게 했어요.", "nolbu", "Jealous Nolbu hurt a swallow's leg on purpose.", 2],
    ["놀부의 박에서는 도깨비가 나와 혼쭐을 냈어요. 놀부는 잘못을 뉘우쳤어요.", "goblin", "Goblins came out of Nolbu's gourd and scolded him. Nolbu said he was sorry.", 2]
  ], quiz: [
    { q: "흥부가 고쳐 준 새는?", opts: ["swallow", "duck", "owl"], a: "swallow", pic: true },
    { q: "흥부의 박에서 나온 것은?", opts: ["금은보화", "도깨비", "물"], a: "금은보화" },
    { q: "놀부의 박에서 나온 것은?", opts: ["goblin", "bunny", "flower"], a: "goblin", pic: true }
  ] },
  { k: "axe", cat: "korea", title: "금도끼 은도끼", en: "The Golden Axe", pages: [
    ["착한 나무꾼이 연못가에서 나무를 하다가 쇠도끼를 퐁당 빠뜨렸어요.", "axeiron", "A kind woodcutter dropped his iron axe into a pond. Plop!", 0],
    ["연못에서 산신령님이 금도끼를 들고 나타났어요. “이 도끼가 네 도끼냐?”", "axegold", "A mountain spirit came out holding a golden axe. \"Is this your axe?\"", 1],
    ["“아니요, 제 도끼는 낡은 쇠도끼예요.” 나무꾼은 정직하게 말했어요.", "woodcutter", "\"No, mine is an old iron axe,\" the woodcutter said honestly.", 1],
    ["산신령님은 정직한 나무꾼에게 금도끼, 은도끼, 쇠도끼를 모두 주었어요.", "axesilver", "The spirit gave him the golden axe, the silver axe, and the iron axe.", 2],
    ["욕심쟁이 이웃은 일부러 도끼를 빠뜨리고 “금도끼가 제 거예요!” 하고 거짓말을 했어요.", "greedy", "A greedy neighbor dropped his axe on purpose. He lied, \"The golden axe is mine!\"", 2],
    ["거짓말을 한 이웃은 자기 도끼까지 잃어버렸어요.", "axeiron", "The neighbor who lied lost even his own axe.", 2]
  ], quiz: [
    { q: "나무꾼이 빠뜨린 도끼는?", opts: ["axeiron", "axegold", "axesilver"], a: "axeiron", pic: true },
    { q: "나무꾼은 어떤 사람이었나요?", opts: ["정직한 사람", "거짓말쟁이", "게으름뱅이"], a: "정직한 사람" },
    { q: "거짓말한 이웃은 어떻게 되었나요?", opts: ["자기 도끼까지 잃어버렸어요", "금도끼를 받았어요", "부자가 되었어요"], a: "자기 도끼까지 잃어버렸어요" }
  ] },
  { k: "kongjwi", cat: "korea", title: "콩쥐 팥쥐", en: "Kongjwi and Patjwi", pages: [
    ["착한 콩쥐는 새어머니와 팥쥐 때문에 늘 힘든 일을 했어요.", "kongjwi", "Kind Kongjwi always had to do hard work for her stepmother and Patjwi.", 0],
    ["새어머니는 “밑 빠진 독에 물을 가득 채워라!” 하고 시켰어요.", "jarhole", "Her stepmother said, \"Fill this broken jar with water!\"", 0],
    ["그때 두꺼비가 나타나 구멍을 꼭 막아 주었어요.", "toad", "Then a toad came and blocked the hole.", 1],
    ["참새들도 날아와 벼를 콕콕 쪼아 껍질을 벗겨 주었어요.", "bird", "Sparrows flew in and pecked the rice to help her.", 1],
    ["잔치에 가던 콩쥐는 꽃신 한 짝을 냇가에 떨어뜨렸어요.", "kshoe", "On her way to a party, Kongjwi dropped one flower shoe by the stream.", 2],
    ["꽃신을 주운 원님이 콩쥐를 찾아왔어요. 착한 콩쥐는 행복하게 살았어요.", "magistrate", "The town governor found the shoe and came to find Kongjwi. Kind Kongjwi lived happily.", 2]
  ], quiz: [
    { q: "밑 빠진 독의 구멍을 막아 준 동물은?", opts: ["toad", "cat", "pig"], a: "toad", pic: true },
    { q: "콩쥐가 떨어뜨린 것은?", opts: ["kshoe", "crown", "umbrella"], a: "kshoe", pic: true },
    { q: "벼 껍질을 벗겨 준 친구들은?", opts: ["참새들", "물고기들", "강아지들"], a: "참새들" }
  ] },
  { k: "jara", cat: "korea", title: "토끼와 자라", en: "The Rabbit and the Turtle", pages: [
    ["바닷속 용왕님이 큰 병에 걸렸어요. “토끼 간을 먹으면 나을 거예요.”", "dragonking", "The Dragon King under the sea got very sick. \"A rabbit's liver will make him well.\"", 0],
    ["자라는 땅으로 올라가 토끼를 만났어요. “용궁에 가면 좋은 게 많아!”", "turtle", "Turtle went up to the land and met Rabbit. \"There are many wonderful things in the sea palace!\"", 1],
    ["토끼는 자라 등에 업혀 바닷속 용궁으로 갔어요.", "bunny", "Rabbit rode on Turtle's back to the sea palace.", 1],
    ["“네 간을 주어야겠다!” 용왕님 말에 토끼는 깜짝 놀랐어요.", "dragonking", "\"I need your liver!\" said the Dragon King. Rabbit was shocked.", 0],
    ["“제 간은 땅에 두고 왔어요. 가져올게요!” 토끼는 꾀를 냈어요.", "bunny", "\"I left my liver on the land. I will go get it!\" Rabbit had a clever idea.", 0],
    ["땅에 내리자마자 토끼는 깡충깡충 도망쳤어요. “간을 두고 다니는 동물이 어디 있니?”", "bunny", "As soon as they reached land, Rabbit hopped away. \"Who leaves their liver at home?\"", 2]
  ], quiz: [
    { q: "토끼를 업고 바다로 간 동물은?", opts: ["turtle", "whale", "crab"], a: "turtle", pic: true },
    { q: "용왕님이 원한 것은?", opts: ["토끼의 간", "황금 사과", "요술 램프"], a: "토끼의 간" },
    { q: "토끼는 어떻게 살아났나요?", opts: ["꾀를 내어 도망쳤어요", "바다에서 헤엄쳤어요", "잠을 잤어요"], a: "꾀를 내어 도망쳤어요" }
  ] }
];

/** 그림책(처음 12권) */
const PICTURE: Story[] = [
  { k: "picnic", title: "숲속 소풍", en: "A Picnic in the Forest", pages: [
    ["해님이 방긋 웃는 아침이에요.", "sun", "Good morning! The sun is smiling."],
    ["곰돌이와 토끼가 숲으로 소풍을 갔어요.", "bear", "Bear and Bunny went on a picnic in the forest."],
    ["토끼는 빨간 사과를 꺼냈어요. “같이 먹자!”", "apple", "Bunny took out a red apple. \"Let's share!\""],
    ["둘은 사과를 반씩 나누어 먹었어요. 정말 맛있었어요.", "bunny", "They each ate half of the apple. It was so yummy!"]
  ], quiz: [
    { q: "누구와 누구가 소풍을 갔나요?", opts: ["곰돌이와 토끼", "돼지와 병아리", "고양이와 강아지"], a: "곰돌이와 토끼" },
    { q: "토끼가 꺼낸 것은 무엇일까요?", opts: ["apple", "carrot", "cake"], a: "apple", pic: true },
    { q: "둘은 사과를 어떻게 먹었나요?", opts: ["반씩 나누어 먹었어요", "혼자 다 먹었어요", "버렸어요"], a: "반씩 나누어 먹었어요" }
  ] },
  { k: "sea", title: "바닷속 친구들", en: "Friends Under the Sea", pages: [
    ["깊은 바닷속에 커다란 고래가 살아요.", "whale", "A big whale lives deep in the sea."],
    ["작은 물고기들이 고래 옆에서 헤엄쳐요.", "fish", "Little fish swim next to the whale."],
    ["문어는 다리가 여덟 개예요. 다리를 흔들며 인사해요.", "octopus", "Octopus has eight legs. It waves its legs to say hello."],
    ["꽃게는 옆으로 옆으로 걸어요. 바닷속은 언제나 즐거워요.", "crab", "Crab walks sideways. The sea is always fun!"]
  ], quiz: [
    { q: "다리가 여덟 개인 친구는 누구일까요?", opts: ["octopus", "crab", "whale"], a: "octopus", pic: true },
    { q: "꽃게는 어떻게 걸어요?", opts: ["옆으로 걸어요", "뒤로 날아요", "깡충깡충 뛰어요"], a: "옆으로 걸어요" },
    { q: "이 이야기는 어디에서 일어났나요?", opts: ["바닷속", "우주", "눈 덮인 산"], a: "바닷속" }
  ] },
  { k: "party", title: "생일 파티", en: "The Birthday Party", pages: [
    ["오늘은 고양이의 생일이에요.", "cat", "Today is Cat's birthday."],
    ["친구들이 커다란 케이크를 가져왔어요.", "cake", "Friends brought a big cake."],
    ["반짝반짝 왕관도 썼어요. 고양이는 오늘의 주인공이에요!", "crown", "Cat wore a shiny crown. Cat is the star today!"],
    ["선물 상자를 열자 고양이가 활짝 웃었어요. “고마워!”", "gift", "Cat opened the gift and smiled. \"Thank you!\""]
  ], quiz: [
    { q: "오늘은 누구의 생일인가요?", opts: ["cat", "dog", "pig"], a: "cat", pic: true },
    { q: "고양이가 머리에 쓴 것은?", opts: ["crown", "umbrella", "sock"], a: "crown", pic: true },
    { q: "선물을 받은 고양이는 뭐라고 말했나요?", opts: ["고마워!", "싫어!", "안녕히 주무세요"], a: "고마워!" }
  ] },
  { k: "space", title: "우주 여행", en: "A Trip to Space", pages: [
    ["슝! 로켓이 하늘 높이 날아올랐어요.", "rocket", "Whoosh! The rocket flew up high."],
    ["까만 하늘에 별들이 반짝반짝 빛나요.", "star", "Stars twinkle in the dark sky."],
    ["로켓은 노란 달에 도착했어요. 달은 아주 조용했어요.", "moon", "The rocket landed on the yellow moon. The moon was very quiet."],
    ["“이제 집으로 가자!” 로켓은 다시 지구로 돌아왔어요.", "rocket", "\"Let's go home!\" The rocket came back to Earth."]
  ], quiz: [
    { q: "하늘 높이 날아오른 것은 무엇일까요?", opts: ["rocket", "bus", "boat"], a: "rocket", pic: true },
    { q: "로켓이 도착한 곳은 어디인가요?", opts: ["달", "바닷속", "농장"], a: "달" },
    { q: "이야기 마지막에 로켓은 어떻게 했나요?", opts: ["지구로 돌아왔어요", "달에서 잠들었어요", "바다에 빠졌어요"], a: "지구로 돌아왔어요" }
  ] },
  { k: "rain", title: "비 오는 날", en: "A Rainy Day", pages: [
    ["먹구름이 몰려오더니 주룩주룩 비가 내려요.", "cloud", "Dark clouds came, and rain began to fall."],
    ["개구리는 신이 나서 개굴개굴 노래해요.", "frog", "Frog is happy. Frog sings, ribbit, ribbit!"],
    ["오리는 물웅덩이에서 첨벙첨벙 놀아요.", "duck", "Duck splashes in the puddle."],
    ["우산을 쓰면 비를 맞지 않아요. 비 오는 날도 재미있어요.", "umbrella", "An umbrella keeps you dry. Rainy days are fun too!"]
  ], quiz: [
    { q: "비가 오면 무엇을 쓸까요?", opts: ["umbrella", "crown", "ball"], a: "umbrella", pic: true },
    { q: "개굴개굴 노래한 친구는?", opts: ["frog", "duck", "bee"], a: "frog", pic: true },
    { q: "오리는 어디에서 놀았나요?", opts: ["물웅덩이", "나무 위", "로켓 안"], a: "물웅덩이" }
  ] },
  { k: "farm", title: "즐거운 농장", en: "The Happy Farm", pages: [
    ["꼬끼오! 농장의 아침이 밝았어요.", "sun", "Cock-a-doodle-doo! Morning comes to the farm."],
    ["아기 병아리가 삐약삐약 엄마를 찾아요.", "chick", "Baby Chick says peep, peep. It is looking for Mom."],
    ["돼지는 꿀꿀, 양은 매에 하고 인사해요.", "pig", "Pig says oink, and Sheep says baa. They say hello."],
    ["강아지가 멍멍 짖으며 친구들을 모두 모았어요.", "dog", "Dog barks, woof, woof, and brings all the friends together."]
  ], quiz: [
    { q: "삐약삐약 엄마를 찾은 친구는?", opts: ["chick", "pig", "sheep"], a: "chick", pic: true },
    { q: "양은 어떻게 인사했나요?", opts: ["매에", "꿀꿀", "멍멍"], a: "매에" },
    { q: "친구들을 모두 모은 친구는?", opts: ["dog", "cat", "frog"], a: "dog", pic: true }
  ] },
  { k: "garden", title: "꽃밭 나들이", en: "A Walk in the Flower Garden", pages: [
    ["꽃밭에 알록달록 꽃이 활짝 피었어요.", "flower", "Colorful flowers bloom in the garden."],
    ["꿀벌이 윙윙 날아와 꿀을 모아요.", "bee", "Bee flies in, buzz, buzz, and collects honey."],
    ["나비는 팔랑팔랑 꽃 위에서 춤을 춰요.", "butterfly", "Butterfly dances on the flowers."],
    ["달팽이는 느릿느릿 기어서 꽃 구경을 했어요.", "snail", "Snail crawls slowly to see the flowers."]
  ], quiz: [
    { q: "꿀을 모은 친구는 누구일까요?", opts: ["bee", "ladybug", "snail"], a: "bee", pic: true },
    { q: "나비는 꽃 위에서 무엇을 했나요?", opts: ["춤을 췄어요", "잠을 잤어요", "노래를 불렀어요"], a: "춤을 췄어요" },
    { q: "느릿느릿 기어간 친구는?", opts: ["snail", "butterfly", "bee"], a: "snail", pic: true }
  ] },
  { k: "beach", title: "여름 바닷가", en: "Summer at the Beach", pages: [
    ["뜨거운 해님 아래 바닷가에 왔어요.", "sun", "We came to the beach under the hot sun."],
    ["알록달록 비치볼을 통통 던지며 놀아요.", "ball", "We play with a colorful beach ball."],
    ["바다 위에는 작은 배가 둥실둥실 떠 있어요.", "boat", "A little boat floats on the sea."],
    ["더울 때는 시원한 아이스크림이 최고예요!", "icecream", "Cold ice cream is the best on a hot day!"]
  ], quiz: [
    { q: "더울 때 먹은 것은 무엇일까요?", opts: ["icecream", "cake", "carrot"], a: "icecream", pic: true },
    { q: "바다 위에 떠 있던 것은?", opts: ["boat", "train", "car"], a: "boat", pic: true },
    { q: "이 이야기의 계절은 언제일까요?", opts: ["여름", "겨울", "가을"], a: "여름" }
  ] },
  { k: "winter", title: "눈 오는 날", en: "A Snowy Day", pages: [
    ["하얀 눈이 펑펑 내렸어요.", "tree", "White snow is falling."],
    ["토끼와 펭귄이 함께 눈사람을 만들어요.", "penguin", "Bunny and Penguin make a snowman together."],
    ["동글동글 눈덩이 두 개를 쌓고 모자를 씌웠어요.", "snowman", "They stack two round snowballs and put on a hat."],
    ["“눈사람아, 안녕!” 토끼가 손을 흔들었어요.", "bunny", "\"Hello, Snowman!\" Bunny waves."]
  ], quiz: [
    { q: "토끼와 펭귄이 만든 것은?", opts: ["snowman", "castle", "kite"], a: "snowman", pic: true },
    { q: "눈사람은 눈덩이 몇 개로 만들었나요?", opts: ["두 개", "다섯 개", "열 개"], a: "두 개" },
    { q: "이 이야기의 계절은 언제일까요?", opts: ["겨울", "여름", "봄"], a: "겨울" }
  ] },
  { k: "town", title: "우리 동네", en: "Our Town", pages: [
    ["우리 동네에는 예쁜 집들이 많아요.", "house", "There are many pretty houses in our town."],
    ["노란 버스가 부릉부릉 친구들을 태우고 가요.", "bus", "The yellow bus goes vroom with friends inside."],
    ["빨간 자동차는 신호등 앞에서 멈췄어요.", "car", "The red car stopped at the traffic light."],
    ["초록불이 켜지면 손을 들고 길을 건너요.", "tree", "When the light is green, raise your hand and cross the street."]
  ], quiz: [
    { q: "친구들을 태우고 간 것은?", opts: ["bus", "rocket", "boat"], a: "bus", pic: true },
    { q: "자동차는 어디에서 멈췄나요?", opts: ["신호등 앞", "바닷속", "달"], a: "신호등 앞" },
    { q: "길은 언제 건너요?", opts: ["초록불이 켜지면", "빨간불이 켜지면", "아무 때나"], a: "초록불이 켜지면" }
  ] },
  { k: "castle", title: "공주님의 성", en: "The Princess's Castle", pages: [
    ["무지개 너머에 반짝이는 성이 있어요.", "castle", "A shiny castle is over the rainbow."],
    ["성 앞 꽃밭에는 튤립이 가득 피었어요.", "tulip", "Tulips fill the garden in front of the castle."],
    ["나비가 날아와 공주님께 꽃 소식을 전했어요.", "butterfly", "Butterfly flew to the princess with flower news."],
    ["공주님은 친구들을 성으로 불러 꽃 잔치를 열었어요.", "flower", "The princess invited her friends to a flower party."]
  ], quiz: [
    { q: "성 앞 꽃밭에 가득 핀 꽃은?", opts: ["tulip", "mushroom", "apple"], a: "tulip", pic: true },
    { q: "공주님께 꽃 소식을 전한 친구는?", opts: ["butterfly", "pig", "whale"], a: "butterfly", pic: true },
    { q: "공주님은 무엇을 열었나요?", opts: ["꽃 잔치", "수영 대회", "로켓 발사"], a: "꽃 잔치" }
  ] },
  { k: "pond", title: "개굴개굴 연못", en: "The Froggy Pond", pages: [
    ["햇살이 반짝이는 연못이에요.", "sun", "The pond sparkles in the sunshine."],
    ["개구리가 연잎 위에서 폴짝 뛰었어요.", "frog", "Frog hopped on a lily pad."],
    ["거북이는 천천히 헤엄쳐 바위에 올라갔어요.", "turtle", "Turtle swam slowly and climbed onto a rock."],
    ["오리 가족은 줄지어 꽥꽥 산책을 했어요.", "duck", "The duck family walked in a line, quack, quack!"]
  ], quiz: [
    { q: "연잎 위에서 폴짝 뛴 친구는?", opts: ["frog", "turtle", "snail"], a: "frog", pic: true },
    { q: "거북이는 어디에 올라갔나요?", opts: ["바위", "나무", "구름"], a: "바위" },
    { q: "줄지어 산책한 친구들은?", opts: ["duck", "bee", "fish"], a: "duck", pic: true }
  ] }
];
/** 책장 순서: 새로 넣은 세계 명작 → 우리 옛이야기 → 그림책 */
export const STORIES: Story[] = [...TALES, ...PICTURE];
