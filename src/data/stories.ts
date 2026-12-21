/**
 * 📚 그림책 읽기 이야기(24권) — 장면 그림(art/storybook)과 같은 친구들이 나와요
 * page: [한국어 문장, 크게 보여 줄 친구(toy 키), 같은 내용의 영어 문장]
 * quiz: 질문 · 보기(toy 키면 그림, 아니면 글) · 정답
 */
export interface StoryQ { q: string; opts: string[]; a: string; pic?: boolean }
/** page: [한국어, 동그라미 그림(그림 친구·소품·사람), 영어, 장면 번호(명작·옛이야기만: art/tales의 TALE_SCENES 순서)] */
export type Page = [string, string, string] | [string, string, string, number];
/** cat: world 세계 명작 · korea 우리 옛이야기 · 없으면 그림책 */
export interface Story { k: string; title: string; en: string; pages: Page[]; quiz: StoryQ[]; cat?: "world" | "korea" }


/** 세계 명작(7) · 우리 옛이야기(5): 아이들이 이미 아는 이야기를 처음부터 끝까지 9~12쪽으로 다시 썼어요. 쪽마다 장면 그림이 바뀌어요 */
export const TALES: Story[] = [
  { k: "cinderella", cat: "world", title: "신데렐라", en: "Cinderella", pages: [
    ["옛날에 마음씨 착한 신데렐라가 살았어요. 새엄마와 두 언니는 신데렐라에게 힘든 일만 시켰어요.", "cinder", "Long ago, there lived a kind girl named Cinderella. Her stepmother and two stepsisters gave her all the hard work.", 0],
    ["신데렐라는 아침부터 밤까지 쓸고 닦았어요. 그래도 생쥐 친구들과 노래하며 웃었어요.", "mouse", "Cinderella cleaned from morning to night. But she still sang and smiled with her mouse friends.", 1],
    ["어느 날 성에서 초대장이 왔어요. “왕자님의 무도회에 모든 아가씨를 초대합니다!”", "letter", "One day, a letter came from the castle. \"All young ladies are invited to the prince's ball!\"", 2],
    ["언니들은 고운 드레스를 입고 성으로 떠났어요. 혼자 남은 신데렐라는 훌쩍훌쩍 울었어요.", "castle", "The sisters wore pretty dresses and went to the castle. Cinderella was left alone, and she cried.", 3],
    ["그때 반짝 빛이 나더니 요정 할머니가 나타났어요. “울지 마렴. 너도 무도회에 갈 수 있단다.”", "fairygm", "Then, with a sparkle, a fairy godmother appeared. \"Don't cry. You can go to the ball, too.\"", 4],
    ["요정 할머니가 요술 지팡이를 흔들자, 호박은 황금 마차가 되고 낡은 옷은 반짝이는 드레스가 되었어요.", "coach", "The fairy godmother waved her wand. The pumpkin became a golden coach, and the old dress became a shiny gown.", 5],
    ["“밤 열두 시가 되면 마법이 풀린단다. 꼭 그 전에 돌아오렴!”", "clock", "\"The magic ends at midnight. Be sure to come back before then!\"", 6],
    ["무도회에서 왕자님은 신데렐라에게 춤을 청했어요. 둘은 밤새 즐겁게 춤을 추었어요.", "prince", "At the ball, the prince asked Cinderella to dance. They danced happily all night.", 7],
    ["땡, 땡, 땡! 열두 시 종이 울렸어요. 신데렐라는 급히 뛰어가다 유리 구두 한 짝을 떨어뜨렸어요.", "slipper", "Dong, dong, dong! The clock struck twelve. Cinderella ran out fast and dropped one glass slipper.", 8],
    ["왕자님은 유리 구두의 주인을 찾아다녔어요. 언니들은 발이 커서 구두가 들어가지 않았어요.", "sis1", "The prince looked for the owner of the slipper. The sisters' feet were too big for it.", 9],
    ["마지막으로 신데렐라가 신어 보았어요. 유리 구두는 발에 꼭 맞았어요!", "slipper", "At last, Cinderella tried it on. The glass slipper fit perfectly!", 10],
    ["신데렐라와 왕자님은 결혼해서 오래오래 행복하게 살았어요.", "cinderball", "Cinderella and the prince got married and lived happily ever after.", 11]
  ], quiz: [
    { q: "호박이 무엇으로 변했나요?", opts: ["마차", "기차", "배"], a: "마차" },
    { q: "마법은 몇 시에 풀리나요?", opts: ["밤 열두 시", "아침 일곱 시", "낮 세 시"], a: "밤 열두 시" },
    { q: "신데렐라가 떨어뜨린 것은?", opts: ["slipper", "crown", "umbrella"], a: "slipper", pic: true }
  ] },
  { k: "snowwhite", cat: "world", title: "백설공주", en: "Snow White", pages: [
    ["옛날 어느 나라에 눈처럼 하얀 얼굴의 공주가 살았어요. 사람들은 공주를 백설공주라고 불렀어요.", "snow", "Long ago, there lived a princess with skin as white as snow. People called her Snow White.", 0],
    ["새 왕비에게는 말하는 요술 거울이 있었어요. “거울아, 거울아, 세상에서 누가 제일 아름답니?”", "mirror", "The new queen had a magic mirror that could talk. \"Mirror, mirror, who is the fairest of all?\"", 1],
    ["“백설공주가 제일 아름다워요.” 화가 난 왕비는 사냥꾼에게 공주를 숲으로 데려가라고 했어요.", "queen", "\"Snow White is the fairest.\" The angry queen told a hunter to take Snow White into the forest.", 2],
    ["마음씨 착한 사냥꾼은 공주를 놓아주었어요. “공주님, 멀리 도망가세요!”", "hunter", "The kind hunter let her go. \"Run far away, Princess!\"", 3],
    ["숲속을 헤매던 공주는 작은 오두막을 찾았어요. 안에는 작은 침대가 일곱 개 있었어요.", "hstick", "Snow White wandered in the forest and found a little cottage. Inside, there were seven little beds.", 4],
    ["저녁이 되자 일곱 난쟁이가 돌아왔어요. 난쟁이들은 공주에게 함께 살자고 했어요.", "dwarf", "In the evening, seven dwarfs came home. They asked Snow White to live with them.", 5],
    ["백설공주는 난쟁이들과 함께 요리하고 노래하며 즐겁게 지냈어요.", "dwarf2", "Snow White cooked and sang with the dwarfs. They had a happy time together.", 6],
    ["그 사실을 안 왕비는 할머니로 변장하고 빨간 독사과를 만들었어요.", "hag", "When the queen found out, she dressed up as an old woman and made a red poison apple.", 7],
    ["“예쁜 아가씨, 사과 하나 먹어 보렴.” 사과를 한 입 먹은 공주는 그만 쓰러지고 말았어요.", "apple", "\"Pretty girl, try this apple.\" Snow White took one bite and fell down.", 8],
    ["공주는 깊은 잠에 빠졌어요. 난쟁이들은 엉엉 울며 공주 곁을 꽃으로 꾸며 주었어요.", "flower", "Snow White fell into a deep sleep. The dwarfs cried and put flowers all around her.", 9],
    ["지나가던 왕자님이 공주를 일으키자, 목에 걸린 사과 조각이 톡 튀어나왔어요.", "prince", "A prince passed by and lifted her up. The piece of apple popped out of her throat.", 10],
    ["백설공주는 눈을 번쩍 떴어요! 공주와 왕자님은 결혼해서 행복하게 살았어요.", "snow", "Snow White opened her eyes! She married the prince, and they lived happily ever after.", 11]
  ], quiz: [
    { q: "왕비에게 있던 말하는 물건은?", opts: ["mirror", "lamp", "ball"], a: "mirror", pic: true },
    { q: "백설공주가 한 입 먹은 것은?", opts: ["apple", "cake", "banana"], a: "apple", pic: true },
    { q: "숲속 오두막에 사는 친구들은?", opts: ["일곱 난쟁이", "아기 돼지 삼형제", "토끼와 거북이"], a: "일곱 난쟁이" }
  ] },
  { k: "aladdin", cat: "world", title: "알라딘과 요술 램프", en: "Aladdin and the Magic Lamp", pages: [
    ["먼 사막 나라에 알라딘이라는 소년이 엄마와 함께 가난하게 살았어요.", "aladdin", "In a faraway desert land, a boy named Aladdin lived with his mother. They were poor.", 0],
    ["어느 날 낯선 마법사가 찾아왔어요. “동굴에 있는 낡은 램프를 가져오면 상을 주마.”", "magician", "One day, a strange magician came. \"Bring me the old lamp in the cave, and I will reward you.\"", 1],
    ["동굴 안에는 금화와 보석이 가득했어요. 알라딘은 구석에서 낡은 램프를 찾았어요.", "lamp", "The cave was full of gold and jewels. Aladdin found the old lamp in a corner.", 2],
    ["“램프부터 내놔!” 알라딘이 머뭇거리자, 화가 난 마법사는 동굴 문을 쾅 닫아 버렸어요.", "rock", "\"Give me the lamp first!\" Aladdin waited, so the angry magician shut the cave door.", 3],
    ["깜깜한 동굴에서 알라딘이 램프를 쓱쓱 닦자, 펑! 커다란 램프의 요정 지니가 나타났어요.", "genie", "In the dark cave, Aladdin rubbed the lamp. Poof! A big genie came out.", 4],
    ["“주인님, 소원을 말씀하세요!” 알라딘이 집에 가고 싶다고 하자, 눈 깜짝할 새 집에 와 있었어요.", "aladmom", "\"Master, what is your wish?\" Aladdin wished to go home, and in a blink, he was home.", 5],
    ["어느 날 알라딘은 시장에서 마음씨 고운 공주님을 만나 친구가 되었어요.", "princessA", "One day, Aladdin met a kind princess at the market, and they became friends.", 6],
    ["지니의 도움으로 알라딘은 멋진 궁전을 지었어요. 알라딘과 공주님은 결혼했어요.", "palace2", "With the genie's help, Aladdin built a fine palace. Aladdin and the princess got married.", 7],
    ["소식을 들은 마법사가 램프 장수로 변장했어요. “헌 램프를 새 램프로 바꿔 드려요!”", "lamp", "The magician heard the news and dressed up as a lamp seller. \"New lamps for old!\"", 8],
    ["공주님은 요술 램프인 줄 모르고 바꿔 주었어요. 마법사는 궁전을 먼 곳으로 옮겨 버렸어요.", "magician", "The princess did not know it was magic, so she gave it away. The magician moved the palace far away.", 9],
    ["알라딘은 용감하게 공주님을 찾아갔어요. 둘은 마법사가 잠든 사이에 램프를 되찾았어요.", "aladdin", "Aladdin bravely went to find the princess. They took back the lamp while the magician slept.", 10],
    ["지니가 궁전을 제자리로 옮겨 주었어요. 알라딘과 공주님은 오래오래 행복하게 살았어요.", "genie", "The genie moved the palace back home. Aladdin and the princess lived happily ever after.", 11]
  ], quiz: [
    { q: "램프를 문지르자 나타난 것은?", opts: ["genie", "mirror", "goblin"], a: "genie", pic: true },
    { q: "알라딘이 동굴에서 찾은 것은?", opts: ["lamp", "umbrella", "ball"], a: "lamp", pic: true },
    { q: "램프를 가져간 사람은?", opts: ["나쁜 마법사", "공주님", "요정 할머니"], a: "나쁜 마법사" }
  ] },
  { k: "pigs", cat: "world", title: "아기 돼지 삼형제", en: "The Three Little Pigs", pages: [
    ["엄마 돼지가 말했어요. “이제 다 컸으니 각자 집을 지어 살아 보렴.”", "pig", "Mother Pig said, \"You are all grown up now. Go and build your own houses.\"", 0],
    ["첫째 돼지는 지푸라기로 뚝딱 집을 지었어요. “다 지었다! 이제 놀아야지.”", "hstraw", "The first pig quickly built a house of straw. \"All done! Now I can play.\"", 1],
    ["둘째 돼지는 나뭇가지로 집을 지었어요. “나도 다 지었다! 나도 놀아야지.”", "hstick", "The second pig built a house of sticks. \"I'm done too! Time to play.\"", 2],
    ["셋째 돼지는 벽돌을 하나하나 쌓았어요. 오래 걸렸지만 아주 튼튼한 집이 되었어요.", "hbrick", "The third pig put the bricks together one by one. It took a long time, but the house was very strong.", 3],
    ["배고픈 늑대가 지푸라기 집에 왔어요. 늑대가 “후우!” 불자, 집이 훌훌 날아갔어요.", "wolf", "A hungry wolf came to the straw house. He blew, \"Whoo!\" and the house flew away.", 4],
    ["첫째 돼지는 둘째네 나무 집으로 도망쳤어요. 늑대가 “후우우!” 불자 나무 집도 와르르 무너졌어요.", "hstick", "The first pig ran to the stick house. The wolf blew, \"Whooo!\" and the stick house fell down.", 5],
    ["두 돼지는 셋째의 벽돌집으로 뛰어갔어요. 늑대가 힘껏 불었지만 벽돌집은 끄떡없었어요.", "hbrick", "The two pigs ran to the brick house. The wolf blew with all his might, but the brick house did not move.", 6],
    ["늑대는 굴뚝으로 몰래 들어오려고 했어요. 셋째 돼지는 아궁이에 큰 솥을 올려 물을 펄펄 끓였어요.", "pot", "The wolf tried to sneak in through the chimney. The third pig boiled a big pot of water.", 7],
    ["굴뚝으로 내려온 늑대는 “앗, 뜨거!” 소리치며 멀리멀리 도망갔어요.", "wolf", "The wolf came down the chimney, shouted \"Ouch, hot!\" and ran far, far away.", 8],
    ["아기 돼지 삼형제는 튼튼한 벽돌집에서 오래오래 사이좋게 살았어요.", "pig", "The three little pigs lived happily together in the strong brick house.", 9]
  ], quiz: [
    { q: "늑대가 불어도 끄떡없던 집은?", opts: ["hbrick", "hstraw", "hstick"], a: "hbrick", pic: true },
    { q: "집을 후우 불어 날린 동물은?", opts: ["wolf", "sheep", "duck"], a: "wolf", pic: true },
    { q: "셋째 돼지가 솥에 끓인 것은?", opts: ["뜨거운 물", "우유", "주스"], a: "뜨거운 물" }
  ] },
  { k: "redhood", cat: "world", title: "빨간 모자", en: "Little Red Riding Hood", pages: [
    ["빨간 모자를 즐겨 쓰는 소녀가 있었어요. 사람들은 소녀를 빨간 모자라고 불렀어요.", "redhood", "There was a girl who loved her red hood. Everyone called her Little Red Riding Hood.", 0],
    ["“할머니가 편찮으시대. 빵과 우유를 갖다 드리렴. 숲길에서 한눈팔면 안 된다!”", "basket", "\"Grandma is sick. Take her this bread and milk. Don't stop on the forest path!\"", 1],
    ["숲길에서 늑대가 다가왔어요. “어디 가니?” “할머니 댁에 가요.”", "wolf", "On the forest path, a wolf came up. \"Where are you going?\" \"To Grandma's house.\"", 2],
    ["“저기 예쁜 꽃 좀 봐. 할머니께 갖다 드리렴.” 빨간 모자가 꽃을 꺾는 사이 늑대는 먼저 달려갔어요.", "flower", "\"Look at those pretty flowers. Take some to Grandma.\" While she picked flowers, the wolf ran ahead.", 3],
    ["늑대는 할머니를 꿀꺽 삼키고, 할머니 모자를 쓰고 침대에 누웠어요.", "nightcap", "The wolf swallowed Grandma, put on her cap, and lay down in her bed.", 4],
    ["“할머니, 귀가 왜 이렇게 커요?” “네 말을 잘 들으려고.” “눈은 왜 이렇게 커요?” “너를 잘 보려고.”", "redhood", "\"Grandma, what big ears you have!\" \"To hear you better.\" \"What big eyes you have!\" \"To see you better.\"", 5],
    ["“입은 왜 이렇게 커요?” “너를 잡아먹으려고!” 늑대는 빨간 모자도 꿀꺽 삼켰어요.", "wolf", "\"What a big mouth you have!\" \"To eat you up!\" The wolf swallowed Little Red Riding Hood, too.", 6],
    ["배부른 늑대는 드르렁드르렁 코를 골았어요. 그 소리를 들은 사냥꾼이 집 안으로 들어왔어요.", "hunter", "The full wolf fell asleep and snored loudly. A hunter heard the noise and came inside.", 7],
    ["사냥꾼이 늑대를 혼내 주자, 늑대는 두 사람을 퉤 뱉어 냈어요. 빨간 모자와 할머니는 무사했어요.", "grandma", "The hunter scolded the wolf, and the wolf spat them out. Little Red Riding Hood and Grandma were safe.", 8],
    ["늑대는 멀리 달아났어요. “이제 엄마 말씀 잘 듣고 한눈팔지 않을게요!”", "redmom", "The wolf ran far away. \"I will listen to Mom and stay on the path!\"", 9]
  ], quiz: [
    { q: "빨간 모자가 할머니께 가져간 것은?", opts: ["bread", "pizza", "candy"], a: "bread", pic: true },
    { q: "할머니 침대에 누워 있던 것은?", opts: ["wolf", "bear", "pig"], a: "wolf", pic: true },
    { q: "빨간 모자와 할머니를 구해 준 사람은?", opts: ["사냥꾼", "왕자님", "나무꾼"], a: "사냥꾼" }
  ] },
  { k: "jack", cat: "world", title: "잭과 콩나무", en: "Jack and the Beanstalk", pages: [
    ["잭은 엄마와 단둘이 살았어요. 집에는 늙은 소 한 마리밖에 없었어요.", "cow", "Jack lived with his mother. All they had was one old cow.", 0],
    ["“잭, 시장에 가서 소를 팔아 오렴.” 시장 가는 길에 잭은 이상한 할아버지를 만났어요.", "oldman", "\"Jack, go and sell the cow at the market.\" On the way, Jack met a strange old man.", 1],
    ["“이 요술 콩과 소를 바꾸자꾸나.” 잭은 신이 나서 소를 주고 콩 다섯 알을 받았어요.", "beans", "\"Let's trade your cow for these magic beans.\" Jack happily gave the cow for five beans.", 2],
    ["“소를 콩 몇 알과 바꾸다니!” 화가 난 엄마는 콩을 창밖으로 휙 던졌어요.", "jackmom", "\"You traded our cow for a few beans!\" Mom was angry and threw the beans out the window.", 3],
    ["다음 날 아침, 창밖에 하늘까지 닿는 커다란 콩나무가 자라 있었어요!", "beanstalk", "The next morning, a giant beanstalk had grown all the way up to the sky!", 4],
    ["잭은 콩나무를 타고 영차영차 올라갔어요. 구름 위에는 커다란 성이 있었어요.", "castle", "Jack climbed up and up the beanstalk. Above the clouds, there was a huge castle.", 5],
    ["성에는 무서운 거인이 살았어요. “킁킁, 사람 냄새가 나는데?” 잭은 얼른 숨었어요.", "giant", "A scary giant lived in the castle. \"Sniff, sniff. I smell a person!\" Jack hid quickly.", 6],
    ["거인이 암탉에게 “낳아라!” 하자, 암탉이 황금 알을 쏙 낳았어요.", "goldegg", "The giant said to his hen, \"Lay!\" and the hen laid a golden egg.", 7],
    ["거인이 잠들자 잭은 암탉을 안고 살금살금 나왔어요. 그때 거인이 깨어나 쫓아왔어요!", "hen", "When the giant fell asleep, Jack took the hen and tiptoed away. Then the giant woke up and chased him!", 8],
    ["콩나무를 내려온 잭은 도끼로 콩나무를 베었어요. 콩나무가 쿵 쓰러졌어요.", "axeiron", "Jack climbed down and chopped the beanstalk with an axe. The beanstalk fell down with a crash.", 9],
    ["거인은 다시는 내려오지 못했어요. 잭과 엄마는 황금 알 덕분에 행복하게 살았어요.", "hen", "The giant could never come down again. Jack and his mom lived happily with the golden eggs.", 10]
  ], quiz: [
    { q: "잭이 소와 바꾼 것은?", opts: ["beans", "apple", "carrot"], a: "beans", pic: true },
    { q: "암탉이 낳은 것은?", opts: ["goldegg", "cookie", "ball"], a: "goldegg", pic: true },
    { q: "구름 위 성에는 누가 살았나요?", opts: ["거인", "요정", "공주님"], a: "거인" }
  ] },
  { k: "race", cat: "world", title: "토끼와 거북이", en: "The Tortoise and the Hare", pages: [
    ["깡충깡충 토끼는 달리기를 아주 잘했어요. 토끼는 느릿느릿 걷는 거북이를 늘 놀렸어요.", "bunny", "Hare was a very fast runner. He always laughed at Tortoise for walking slowly.", 0],
    ["“거북아, 넌 왜 그렇게 느리니?” 거북이가 말했어요. “그럼 나랑 달리기 시합 할래?”", "turtle", "\"Tortoise, why are you so slow?\" Tortoise said, \"Then will you race me?\"", 1],
    ["동물 친구들이 모였어요. “언덕 위 깃발까지 먼저 가면 이기는 거야. 준비, 출발!”", "flag", "The animal friends came to watch. \"The first one to the flag on the hill wins. Ready, go!\"", 2],
    ["토끼는 휙휙 달려 저만치 앞서갔어요. 거북이는 아직 출발선 근처에 있었어요.", "bunny", "Hare zoomed far ahead. Tortoise was still near the start.", 3],
    ["“거북이는 한참 걸리겠네. 한숨 자고 가야지.” 토끼는 나무 그늘에서 쿨쿨 잠이 들었어요.", "tree", "\"Tortoise will take forever. I'll take a nap.\" Hare fell asleep in the shade of a tree.", 4],
    ["거북이는 쉬지 않고 엉금엉금 기어갔어요. 잠든 토끼를 지나 한 걸음, 또 한 걸음.", "turtle", "Tortoise kept going without a rest. He passed the sleeping Hare, step by step.", 5],
    ["잠에서 깬 토끼는 깜짝 놀랐어요. 거북이가 벌써 깃발 앞에 있었거든요!", "flag", "Hare woke up and was surprised. Tortoise was already near the flag!", 6],
    ["토끼가 허겁지겁 달렸지만 늦었어요. 거북이가 먼저 깃발에 닿았어요. “거북이가 이겼다!”", "turtle", "Hare ran as fast as he could, but it was too late. Tortoise reached the flag first. \"Tortoise wins!\"", 7],
    ["“놀려서 미안해.” 느려도 끝까지 포기하지 않으면 해낼 수 있어요.", "bunny", "\"Sorry I laughed at you.\" If you keep going and never give up, you can do it.", 8]
  ], quiz: [
    { q: "시합에서 이긴 동물은?", opts: ["turtle", "bunny", "fox"], a: "turtle", pic: true },
    { q: "토끼는 시합 중에 무엇을 했나요?", opts: ["낮잠을 잤어요", "밥을 먹었어요", "춤을 췄어요"], a: "낮잠을 잤어요" },
    { q: "이 이야기가 알려 주는 것은?", opts: ["끝까지 포기하지 않기", "빨리 달리기", "많이 자기"], a: "끝까지 포기하지 않기" }
  ] },
  { k: "sunmoon", cat: "korea", title: "해님 달님", en: "The Sun and the Moon", pages: [
    ["옛날 깊은 산골에 엄마와 오누이가 살았어요. 엄마는 고개 너머 잔칫집에서 일하고 떡을 얻어 왔어요.", "hmom", "Long ago, a mother lived in the mountains with her son and daughter. She worked at a party over the hills and got rice cakes.", 0],
    ["해가 진 고갯길에서 커다란 호랑이가 나타났어요. “떡 하나 주면 안 잡아먹지!”", "tiger", "On the hill after sunset, a big tiger appeared. \"Give me a rice cake, and I won't eat you!\"", 1],
    ["고개를 넘을 때마다 호랑이가 나타났어요. 떡이 다 떨어지자 호랑이는 엄마를 꿀꺽 삼켜 버렸어요.", "ricecake", "The tiger came at every hill. When the rice cakes were gone, the tiger swallowed the mother.", 2],
    ["호랑이는 엄마 옷을 입고 오누이 집으로 갔어요. “얘들아, 엄마 왔다. 문 열어라!”", "choga", "The tiger put on the mother's clothes and went to the children's house. \"Children, Mom is home. Open the door!\"", 3],
    ["“엄마 손 좀 보여 주세요.” 문틈으로 들어온 손은 털이 숭숭 난 호랑이 손이었어요!", "tigerdoor", "\"Show us your hand, Mom.\" The hand that came through the door was a hairy tiger paw!", 4],
    ["오누이는 뒷문으로 몰래 빠져나왔어요. 그리고 우물가 큰 나무 위로 올라갔어요.", "well", "The children sneaked out the back door. Then they climbed a big tree by the well.", 5],
    ["호랑이는 나무를 오르려다 자꾸 미끄러졌어요. 동생이 그만 “도끼로 찍고 올라오면 되지!” 하고 말해 버렸어요.", "tiger", "The tiger tried to climb but kept slipping. The little sister blurted out, \"Just use an axe!\"", 6],
    ["호랑이가 도끼로 쿵쿵 찍으며 올라왔어요. 오누이는 하늘에 빌었어요. “튼튼한 동아줄을 내려 주세요!”", "rope", "The tiger climbed up with an axe. The children prayed, \"Please send down a strong rope!\"", 7],
    ["튼튼한 동아줄이 내려와 오누이는 하늘로 올라갔어요. 호랑이에게는 썩은 동아줄이 내려왔어요.", "rope2", "A strong rope came down, and the children went up to the sky. A rotten rope came down for the tiger.", 8],
    ["썩은 동아줄이 뚝 끊어지며 호랑이는 수수밭에 쿵 떨어졌어요. 그래서 수숫대가 빨갛대요.", "sorghum", "The rotten rope snapped, and the tiger fell into a sorghum field. That is why sorghum stalks are red.", 9],
    ["하늘에 올라간 오빠는 달님이, 동생은 해님이 되었어요. 지금도 하늘에서 우리를 환하게 비춰 준답니다.", "sun", "In the sky, the brother became the moon, and the sister became the sun. They still shine brightly on us today.", 10]
  ], quiz: [
    { q: "호랑이가 달라고 한 음식은?", opts: ["ricecake", "pizza", "banana"], a: "ricecake", pic: true },
    { q: "오누이는 무엇을 타고 하늘로 올라갔나요?", opts: ["동아줄", "사다리", "풍선"], a: "동아줄" },
    { q: "동생은 무엇이 되었나요?", opts: ["sun", "moon", "star"], a: "sun", pic: true }
  ] },
  { k: "heungbu", cat: "korea", title: "흥부와 놀부", en: "Heungbu and Nolbu", pages: [
    ["옛날에 마음씨 착한 동생 흥부와 욕심 많은 형 놀부가 살았어요. 놀부는 재산을 혼자 다 차지했어요.", "nolbu", "Long ago lived kind Heungbu and his greedy older brother Nolbu. Nolbu kept all the family's riches.", 0],
    ["쫓겨난 흥부네 가족은 작은 초가집에서 가난하게 살았어요. 그래도 서로 아끼며 웃음을 잃지 않았어요.", "choga", "Heungbu's family was sent away to a small straw house. They were poor, but they loved each other and kept smiling.", 1],
    ["어느 봄날, 흥부는 다리를 다친 아기 제비를 보았어요. 흥부는 정성껏 다리를 고쳐 주었어요.", "swallow", "One spring day, Heungbu saw a baby swallow with a hurt leg. He gently fixed its leg.", 2],
    ["이듬해 봄, 제비가 박씨를 물고 왔어요. 박씨를 심자 지붕 위에 커다란 박이 주렁주렁 열렸어요.", "gourd", "The next spring, the swallow brought a gourd seed. Heungbu planted it, and big gourds grew all over the roof.", 3],
    ["“슬근슬근 톱질하세!” 박을 타자 쌀과 금은보화가 와르르 쏟아졌어요!", "gourdgold", "\"Saw, saw, let's saw!\" They cut the gourds open, and out came rice, gold, and jewels!", 4],
    ["부자가 된 흥부는 가난한 이웃들에게도 쌀을 나누어 주었어요.", "sack", "Heungbu became rich, and he shared his rice with his poor neighbors.", 5],
    ["소문을 들은 놀부는 심술이 났어요. 놀부는 일부러 제비 다리를 다치게 하고 고쳐 주었어요.", "swallow", "Nolbu heard the news and got jealous. He hurt a swallow's leg on purpose and then fixed it.", 6],
    ["이듬해 봄, 놀부네 지붕에도 커다란 박이 열렸어요. “나도 부자가 되겠지!”", "gourd", "The next spring, big gourds grew on Nolbu's roof, too. \"I will be rich, too!\"", 7],
    ["그런데 박을 타자 도깨비들이 우르르 튀어나와 놀부를 혼내 주었어요.", "goblin", "But when he cut the gourds, goblins jumped out and scolded Nolbu.", 8],
    ["집도 재산도 모두 잃은 놀부를 흥부는 따뜻하게 맞아 주었어요.", "heungbu", "Nolbu lost his house and all his riches. Heungbu warmly welcomed his brother.", 9],
    ["놀부는 잘못을 뉘우쳤어요. 두 형제는 그 뒤로 사이좋게 살았답니다.", "nolbu", "Nolbu was sorry for what he did. From then on, the two brothers lived together happily.", 10]
  ], quiz: [
    { q: "흥부가 고쳐 준 동물은?", opts: ["swallow", "duck", "hen"], a: "swallow", pic: true },
    { q: "흥부의 박에서 나온 것은?", opts: ["금은보화", "도깨비", "물"], a: "금은보화" },
    { q: "놀부의 박에서 나온 것은?", opts: ["goblin", "gourdgold", "swallow"], a: "goblin", pic: true }
  ] },
  { k: "axe", cat: "korea", title: "금도끼 은도끼", en: "The Golden Axe", pages: [
    ["옛날 어느 산골에 정직한 나무꾼이 살았어요. 나무꾼은 날마다 산에서 나무를 했어요.", "woodcutter", "Long ago, an honest woodcutter lived in the mountains. He cut wood every day.", 0],
    ["연못가에서 나무를 베던 날, 손이 미끄러져 도끼가 연못에 퐁당 빠졌어요.", "axeiron", "One day, while he was cutting wood by a pond, his hand slipped. His axe fell into the water. Splash!", 1],
    ["“아이고, 내 도끼! 도끼가 없으면 일을 할 수 없는데.” 나무꾼은 엉엉 울었어요.", "woodcutter", "\"Oh no, my axe! I can't work without it.\" The woodcutter cried and cried.", 2],
    ["그때 연못에서 산신령님이 나타났어요. “이 금도끼가 네 도끼냐?” “아니요, 제 도끼가 아니에요.”", "axegold", "Then a mountain spirit came out of the pond. \"Is this golden axe yours?\" \"No, it is not mine.\"", 3],
    ["“그럼 이 은도끼가 네 도끼냐?” “아니요, 그것도 아니에요.”", "axesilver", "\"Then is this silver axe yours?\" \"No, that is not mine either.\"", 4],
    ["“그럼 이 쇠도끼가 네 도끼냐?” “네, 그게 바로 제 도끼예요!”", "axeiron", "\"Then is this iron axe yours?\" \"Yes, that is my axe!\"", 5],
    ["“허허, 참 정직하구나. 상으로 금도끼와 은도끼도 모두 주마.”", "spirit", "\"Ho ho, you are very honest. As a reward, take the golden axe and the silver axe, too.\"", 6],
    ["소문을 들은 욕심쟁이 이웃은 일부러 도끼를 연못에 던졌어요. “금도끼가 네 도끼냐?” “네, 제 거예요!”", "greedy", "A greedy neighbor heard about it and threw his axe into the pond. \"Is this golden axe yours?\" \"Yes, it's mine!\"", 7],
    ["“이런 거짓말쟁이!” 산신령님은 쇠도끼도 돌려주지 않고 사라졌어요. 정직이 가장 소중해요.", "spirit", "\"What a liar!\" The spirit went away without even giving back his old axe. Being honest is the most important.", 8]
  ], quiz: [
    { q: "나무꾼의 진짜 도끼는?", opts: ["axeiron", "axegold", "axesilver"], a: "axeiron", pic: true },
    { q: "연못에서 나타난 분은?", opts: ["산신령님", "용왕님", "원님"], a: "산신령님" },
    { q: "정직한 나무꾼이 받은 상은?", opts: ["금도끼와 은도끼", "황금 알", "꽃신"], a: "금도끼와 은도끼" }
  ] },
  { k: "kongjwi", cat: "korea", title: "콩쥐 팥쥐", en: "Kongjwi and Patjwi", pages: [
    ["마음씨 고운 콩쥐는 새어머니, 팥쥐와 함께 살았어요. 새어머니는 콩쥐에게만 힘든 일을 시켰어요.", "kongjwi", "Kind Kongjwi lived with her stepmother and her stepsister Patjwi. The stepmother gave only Kongjwi the hard work.", 0],
    ["나무 호미로 돌밭을 매다 호미가 뚝 부러졌어요. 그러자 검은 소가 나타나 밭을 다 매 주었어요.", "blackcow", "Kongjwi's wooden hoe broke in the stony field. Then a black cow came and finished the work for her.", 1],
    ["원님 댁 잔치 날, 새어머니가 말했어요. “밑 빠진 독에 물을 가득 채워 놓고 오너라!”", "jarhole", "On the day of the magistrate's party, the stepmother said, \"Fill this broken jar with water before you come!\"", 2],
    ["아무리 부어도 물이 줄줄 샜어요. 그때 두꺼비가 나타났어요. “내가 구멍을 막아 줄게!”", "toad", "No matter how much she poured, the water leaked out. Then a toad appeared. \"I'll block the hole for you!\"", 3],
    ["두꺼비 덕분에 독에 물이 가득 찼어요. 그런데 이번엔 벼 한 섬을 다 찧어 놓으라고 했어요.", "jar", "Thanks to the toad, the jar was full. But next, she had to husk a whole sack of rice.", 4],
    ["그러자 참새 떼가 날아와 콕콕 쪼아 벼를 다 까 주었어요.", "bird", "Then a flock of sparrows flew down and pecked off all the husks.", 5],
    ["하늘에서 선녀님이 내려와 고운 옷과 꽃신을 주었어요. “이걸 입고 잔치에 다녀오렴.”", "kshoe", "A fairy came down from the sky and gave her a pretty dress and flower shoes. \"Wear these to the party.\"", 6],
    ["잔치에 가던 콩쥐는 원님 가마를 보고 놀라 냇가에 꽃신 한 짝을 떨어뜨렸어요.", "palanquin", "On the way, Kongjwi was startled by the magistrate's carriage and dropped one flower shoe in the stream.", 7],
    ["원님이 꽃신을 주웠어요. “이 꽃신의 주인을 찾아라!” 팥쥐는 발이 커서 신을 수 없었어요.", "magistrate", "The magistrate picked up the shoe. \"Find the owner of this shoe!\" Patjwi's foot was too big for it.", 8],
    ["콩쥐가 신어 보자 꽃신이 꼭 맞았어요. 콩쥐는 원님과 결혼해 행복하게 살았어요.", "kongjwi2", "When Kongjwi tried it on, it fit perfectly. Kongjwi married the magistrate and lived happily.", 9]
  ], quiz: [
    { q: "밑 빠진 독의 구멍을 막아 준 동물은?", opts: ["toad", "fish", "cat"], a: "toad", pic: true },
    { q: "콩쥐가 냇가에 떨어뜨린 것은?", opts: ["kshoe", "slipper", "sock"], a: "kshoe", pic: true },
    { q: "벼를 다 까 준 친구들은?", opts: ["참새들", "토끼들", "물고기들"], a: "참새들" }
  ] },
  { k: "jara", cat: "korea", title: "토끼와 자라", en: "The Rabbit and the Turtle", pages: [
    ["바닷속 용궁의 용왕님이 큰 병에 걸렸어요. “토끼의 간을 먹어야 나을 수 있습니다.”", "dragonking", "The Dragon King under the sea got very sick. \"Only a rabbit's liver can make you better.\"", 0],
    ["“제가 토끼를 데려오겠습니다!” 충성스러운 자라가 육지로 길을 떠났어요.", "turtle", "\"I will bring a rabbit!\" said the loyal turtle, and he swam off to the land.", 1],
    ["산에서 토끼를 만난 자라가 말했어요. “용궁에 가면 맛있는 음식도 실컷 먹고 높은 벼슬도 준대요.”", "bunny", "The turtle met a rabbit in the mountains. \"At the Sea Palace, you can eat lots of tasty food and get an important job.\"", 2],
    ["솔깃해진 토끼는 자라 등에 올라탔어요. 둘은 깊은 바닷속 용궁으로 내려갔어요.", "turtle", "The rabbit liked the idea and got on the turtle's back. They went down deep to the Sea Palace.", 3],
    ["그런데 용왕님이 말했어요. “토끼야, 내 병을 고치려면 네 간이 필요하구나.” 토끼는 깜짝 놀랐어요.", "dragonking", "But the Dragon King said, \"Rabbit, I need your liver to get well.\" The rabbit was shocked.", 4],
    ["토끼는 꾀를 냈어요. “아이고, 제 간은 너무 귀해서 산속 바위 밑에 숨겨 두고 왔어요!”", "rock", "The rabbit thought of a trick. \"Oh dear! My liver is so precious that I hid it under a rock in the mountains!\"", 5],
    ["용왕님은 그 말을 믿고 자라에게 토끼를 다시 육지로 데려다주라고 했어요.", "turtle", "The Dragon King believed him and told the turtle to take the rabbit back to land.", 6],
    ["땅에 닿자마자 토끼가 깡충 뛰어내렸어요. “간을 빼놓고 다니는 동물이 어디 있니? 나 잡아 봐라!”", "bunny", "As soon as they reached land, the rabbit jumped off. \"Who leaves their liver behind? Catch me if you can!\"", 7],
    ["토끼는 깡충깡충 숲속으로 달아났어요. 꾀 많은 토끼는 지혜로 위험을 벗어났답니다.", "tree", "The rabbit hopped away into the forest. The clever rabbit got out of danger by using his head.", 8]
  ], quiz: [
    { q: "토끼를 데리러 간 동물은?", opts: ["turtle", "fish", "crab"], a: "turtle", pic: true },
    { q: "용왕님은 어디에 사나요?", opts: ["바닷속 용궁", "구름 위 성", "숲속 오두막"], a: "바닷속 용궁" },
    { q: "토끼는 간을 어디에 두고 왔다고 했나요?", opts: ["바위 밑", "나무 위", "집 안"], a: "바위 밑" }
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
