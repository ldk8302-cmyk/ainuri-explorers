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
    ["옛날 옛날에 신데렐라라는 마음씨 고운 아이가 살았어요. 신데렐라는 새엄마, 두 언니와 함께 살았어요. 새엄마가 눈을 가늘게 뜨고 말했어요. “오늘도 부엌을 깨끗이 치워 놓으렴!” 언니는 “흥!” 하고 고개를 돌렸어요. 신데렐라는 빗자루를 꼭 쥐고 고개를 끄덕였어요.", "cinder", "Once upon a time, there was a kind girl named Cinderella. She lived with her stepmother and two stepsisters. \"Clean the kitchen again today!\" said the stepmother. Her stepsister turned away. \"Hmph!\" Cinderella held her broom and nodded quietly.", 0],
    ["신데렐라는 아침부터 밤까지 쓱싹쓱싹 바닥을 쓸었어요. “휴, 할 일이 정말 많네.” 그래도 신데렐라는 콧노래를 흥얼흥얼 불렀어요. 그러자 작은 생쥐 두 마리가 쪼르르 달려왔어요. 신데렐라는 생쥐 친구들에게 방긋 웃어 주었어요.", "mouse", "Cinderella swept the floor from morning to night. Swish, swish, swish! \"Phew, there is so much to do.\" But she hummed a happy song. Two little mice came running to her. Cinderella smiled at her mouse friends.", 1],
    ["어느 날 성에서 반짝이는 편지가 왔어요. 새엄마가 편지를 높이 들고 읽었어요. “왕자님이 무도회를 연대요. 모든 아가씨를 초대한대요!” 두 언니는 “와, 무도회다!” 하며 폴짝폴짝 뛰었어요. 신데렐라도 가슴이 콩닥콩닥 뛰었어요.", "letter", "One day, a shiny letter came from the castle. The stepmother held it up and read it. \"The prince is having a ball! All young ladies are invited!\" \"A ball! A ball!\" The sisters jumped up and down. Cinderella's heart went thump, thump, thump.", 2],
    ["하지만 새엄마는 신데렐라를 데려가지 않았어요. “너는 집에 남아서 일이나 하렴.” 언니들은 고운 드레스를 입고 성으로 떠났어요. 신데렐라는 문 앞에 쪼그려 앉아 멀리 성을 바라보았어요. 그리고 훌쩍훌쩍 울었어요.", "castle", "But the stepmother did not take Cinderella. \"You stay home and work,\" she said. The sisters went to the castle in pretty dresses. Cinderella sat by the door and looked at the castle. Sniff, sniff. She began to cry.", 3],
    ["그때 반짝반짝 빛이 쏟아지더니 요정 할머니가 나타났어요. 신데렐라는 눈이 동그래졌어요. “누, 누구세요?” 요정 할머니가 별 지팡이를 들고 빙그레 웃었어요. “울지 마렴, 착한 아이야. 너도 무도회에 갈 수 있단다.”", "fairygm", "Then, sparkle, sparkle! A fairy godmother appeared. Cinderella's eyes grew wide. \"Who are you?\" she asked. The fairy godmother smiled and held up her star wand. \"Don't cry, sweet girl. You can go to the ball, too.\"", 4],
    ["요정 할머니가 지팡이를 휘휘 흔들었어요. 그러자 커다란 호박이 반짝이는 황금 마차로 변했어요. 낡은 옷은 별처럼 반짝이는 파란 드레스가 되었어요. 신데렐라는 빙글빙글 돌며 말했어요. “와, 꿈만 같아요!” 생쥐 친구들도 찍찍 기뻐했어요.", "coach", "The fairy godmother waved her wand. Swish, swish! A big pumpkin turned into a golden coach. Cinderella's old dress became a sparkly blue gown. She spun around and around. \"Wow! It is like a dream!\" The little mice squeaked with joy.", 5],
    ["요정 할머니가 손가락 하나를 들고 말했어요. “꼭 기억하렴. 밤 열두 시가 되면 마법이 풀린단다.” 커다란 시계가 똑딱똑딱 움직였어요. 신데렐라는 고개를 끄덕였어요. “네, 열두 시 전에 꼭 돌아올게요!”", "clock", "The fairy godmother raised one finger. \"Remember this, my dear. The magic ends at midnight.\" Tick, tock, tick, tock went the big clock. Cinderella nodded. \"I will come back before midnight!\"", 6],
    ["성 안은 반짝반짝 불빛으로 가득했어요. 왕자님이 신데렐라에게 다가와 손을 내밀었어요. “저와 함께 춤을 추실래요?” 신데렐라는 수줍게 웃으며 손을 잡았어요. 둘은 사뿐사뿐 춤을 추느라 시간 가는 줄도 몰랐어요.", "prince", "The castle was full of twinkling lights. The prince came and held out his hand. \"Will you dance with me?\" Cinderella smiled shyly and took his hand. They danced and danced. They forgot all about the time.", 7],
    ["그때 땡, 땡, 땡! 열두 시 종이 울렸어요. “앗, 마법이 풀리겠어!” 신데렐라는 치맛자락을 잡고 계단을 후다닥 뛰어 내려갔어요. 너무 서두르다가 유리 구두 한 짝이 벗겨졌어요. 하지만 주울 시간이 없었어요.", "slipper", "Then, dong, dong, dong! The clock struck twelve. \"Oh no! The magic will end!\" Cinderella ran down the stairs, fast, fast, fast. One glass slipper slipped off her foot. But she had no time to pick it up.", 8],
    ["다음 날, 왕자님은 유리 구두를 들고 집집마다 찾아다녔어요. “이 구두가 꼭 맞는 아가씨를 찾고 있어요.” 첫째 언니가 발을 쑥 내밀었어요. “끙끙, 안 들어가!” 둘째 언니는 혀를 쏙 내밀며 샐쭉했어요. 언니들의 발은 구두보다 훨씬 컸어요.", "sis1", "The next day, the prince came with the glass slipper. \"I am looking for the girl it fits.\" The first sister pushed her foot in. \"Ugh! It won't go in!\" The second sister made a funny face. Their feet were much too big.", 9],
    ["“이 집에 아가씨가 또 있나요?” 왕자님이 물었어요. 신데렐라가 조용히 의자에 앉아 발을 내밀었어요. 유리 구두가 쏙! 발에 꼭 맞았어요. 왕자님의 얼굴이 환하게 밝아졌어요. “바로 당신이군요!”", "slipper", "\"Is there another girl in this house?\" asked the prince. Cinderella sat down and held out her foot. The glass slipper slid on. It fit just right! The prince's face lit up. \"It's you!\"", 10],
    ["신데렐라와 왕자님은 꽃이 활짝 핀 정원에서 결혼했어요. 꽃잎이 팔랑팔랑 날아다녔어요. 생쥐 친구들도 쪼르르 따라와 축하해 주었어요. 신데렐라는 이제 슬프지 않았어요. 둘은 오래오래 행복하게 살았어요.", "cinderball", "Cinderella and the prince got married in a flower garden. Flower petals danced in the air. The little mice came to cheer for them. Cinderella was not sad anymore. And they lived happily ever after.", 11]
  ], quiz: [
    { q: "호박이 무엇으로 변했나요?", opts: ["마차", "기차", "배"], a: "마차" },
    { q: "마법은 몇 시에 풀리나요?", opts: ["밤 열두 시", "아침 일곱 시", "낮 세 시"], a: "밤 열두 시" },
    { q: "신데렐라가 떨어뜨린 것은?", opts: ["slipper", "crown", "umbrella"], a: "slipper", pic: true }
  ] },
  { k: "snowwhite", cat: "world", title: "백설공주", en: "Snow White", pages: [
    ["옛날 옛날 어느 성에 마음씨 고운 공주가 살았어요. 공주의 얼굴은 눈처럼 하얗고, 머리카락은 까맣게 반짝였어요. 사람들은 공주를 백설공주라고 불렀어요. 백설공주는 정원에서 파랑새들과 노는 걸 좋아했어요. “안녕, 작은 새들아!” 새들도 짹짹 노래했어요.", "snow", "Once upon a time, a kind princess lived in a castle. Her skin was as white as snow. People called her Snow White. She loved to play with the bluebirds in the garden. \"Hello, little birds!\" Tweet, tweet! The birds sang back.", 0],
    ["성에는 새 왕비도 살았어요. 왕비에게는 말하는 요술 거울이 있었어요. 왕비는 날마다 거울 앞에 서서 물었어요. “거울아, 거울아, 세상에서 누가 제일 아름답니?” 거울은 늘 “왕비님이 제일 아름다워요.” 하고 대답했어요.", "mirror", "A new queen also lived in the castle. She had a magic mirror that could talk. Every day, she stood in front of the mirror. \"Mirror, mirror, who is the fairest of all?\" \"You are, my queen,\" said the mirror.", 1],
    ["그런데 어느 날 거울이 다르게 대답했어요. “이제는 백설공주가 제일 아름다워요.” 왕비는 얼굴이 빨개지도록 화가 났어요. 왕비는 사냥꾼을 손가락으로 가리키며 말했어요. “백설공주를 깊은 숲으로 데려가 버려라!” 사냥꾼은 모자를 꼭 쥐고 고개를 숙였어요.", "queen", "But one day, the mirror gave a new answer. \"Now Snow White is the fairest.\" The queen got very, very angry. She pointed at a hunter. \"Take Snow White deep into the forest!\" The hunter held his hat and bowed.", 2],
    ["사냥꾼은 백설공주와 함께 숲으로 갔어요. 하지만 사냥꾼은 마음씨가 착했어요. “공주님, 왕비님이 화가 나셨어요. 멀리멀리 도망가세요!” 백설공주는 고맙다고 인사하고 숲속으로 걸어갔어요. 바스락바스락, 나뭇잎 밟는 소리가 들렸어요.", "hunter", "The hunter took Snow White into the forest. But the hunter had a kind heart. \"Princess, the queen is angry. Run far, far away!\" Snow White thanked him and walked into the woods. Crunch, crunch went the leaves.", 3],
    ["백설공주는 숲속을 한참 헤맸어요. “어디로 가야 할까?” 그때 나무 사이로 작은 오두막이 보였어요. 문도 조그맣고 창문도 조그마했어요. 백설공주는 두 손을 모으고 살며시 다가갔어요.", "hstick", "Snow White walked and walked in the forest. \"Where should I go?\" Then she saw a little cottage in the trees. It had a tiny door and tiny windows. Snow White tiptoed up to the house.", 4],
    ["오두막 안에는 작은 침대가 일곱 개 있었어요. 저녁이 되자 일곱 난쟁이가 집으로 돌아왔어요. “어? 누구세요?” 난쟁이들은 눈이 휘둥그레졌어요. 백설공주는 손을 흔들며 그동안 있었던 일을 이야기했어요. “그럼 우리랑 같이 살아요!”", "dwarf", "Inside, there were seven little beds. In the evening, seven dwarfs came home. \"Oh! Who are you?\" they asked. Snow White waved and told them her story. \"Then come and live with us!\"", 5],
    ["백설공주는 난쟁이들과 즐겁게 지냈어요. 함께 요리하고, 함께 청소했어요. 저녁이면 꽃밭에서 손을 잡고 춤을 추었어요. 난쟁이 한 명은 삐리리 피리를 불었어요. 오두막에는 웃음소리가 가득했어요.", "dwarf2", "Snow White had happy days with the dwarfs. They cooked together and cleaned together. In the evening, they danced in the flowers. One dwarf played a flute. Toot, toot! The little house was full of laughter.", 6],
    ["그런데 거울이 왕비에게 또 말했어요. “숲속 오두막의 백설공주가 제일 아름다워요.” “뭐라고? 백설공주가 아직 있다고?” 왕비는 보글보글 끓는 솥 앞에서 마법을 부렸어요. 그리고 할머니로 변장했어요. 손에는 한 입 먹으면 깊이 잠드는 빨간 사과를 들었어요.", "hag", "But the mirror spoke to the queen again. \"Snow White in the cottage is the fairest.\" \"What? She is still there?\" The queen made magic over a bubbling pot. Then she dressed up as an old woman. She held a red apple that made people sleep.", 7],
    ["할머니로 변장한 왕비가 오두막 창문을 똑똑 두드렸어요. “예쁜 아가씨, 맛있는 사과 하나 먹어 보렴.” 백설공주는 빨간 사과를 보고 손을 내밀었어요. “와, 정말 반짝반짝 예쁘네요.” 사과를 한 입 먹자, 백설공주는 그만 스르르 잠이 들었어요.", "apple", "The old woman knocked on the window. Knock, knock! \"Pretty girl, try this yummy apple.\" Snow White reached out for the shiny red apple. \"Oh, it looks so pretty!\" She took one bite and fell fast asleep.", 8],
    ["난쟁이들이 집에 돌아왔어요. 백설공주는 아무리 불러도 깨어나지 않았어요. “공주님, 일어나세요!” 난쟁이들은 모자를 벗어 들고 엉엉 울었어요. 그리고 공주 둘레를 고운 꽃으로 가득 꾸며 주었어요.", "flower", "The dwarfs came home. Snow White would not wake up. \"Princess, please wake up!\" The dwarfs held their hats and cried. They put pretty flowers all around her.", 9],
    ["그때 이웃 나라 왕자님이 지나가다 공주를 보았어요. 왕자님이 공주를 살며시 일으켜 주었어요. 그러자 목에 걸려 있던 사과 조각이 톡 튀어나왔어요! 백설공주가 눈을 번쩍 떴어요. “어머, 제가 잠들었었나요?”", "prince", "Then a prince was passing by. He gently helped Snow White up. Pop! The piece of apple flew out. Snow White opened her eyes. \"Oh my, did I fall asleep?\"", 10],
    ["난쟁이들은 모자를 하늘 높이 던지며 기뻐했어요. “만세! 공주님이 깨어났다!” 백설공주와 왕자님은 성에서 결혼식을 올렸어요. 일곱 난쟁이도 함께 축하해 주었어요. 둘은 오래오래 행복하게 살았어요.", "snow", "The dwarfs threw their hats high into the air. \"Hooray! The princess is awake!\" Snow White and the prince got married at the castle. The seven dwarfs came to cheer. And they lived happily ever after.", 11]
  ], quiz: [
    { q: "왕비에게 있던 말하는 물건은?", opts: ["mirror", "lamp", "ball"], a: "mirror", pic: true },
    { q: "백설공주가 한 입 먹은 것은?", opts: ["apple", "cake", "banana"], a: "apple", pic: true },
    { q: "숲속 오두막에 사는 친구들은?", opts: ["일곱 난쟁이", "아기 돼지 삼형제", "토끼와 거북이"], a: "일곱 난쟁이" }
  ] },
  { k: "aladdin", cat: "world", title: "알라딘과 요술 램프", en: "Aladdin and the Magic Lamp", pages: [
    ["옛날 옛날 먼 사막 나라에 알라딘이라는 소년이 살았어요. 알라딘은 엄마와 단둘이 작은 집에서 살았어요. 집이 가난해서 빵 한 조각도 나누어 먹었어요. “엄마, 이건 엄마 드세요.” “고마워, 우리 알라딘.” 둘은 서로를 보며 빙긋 웃었어요.", "aladdin", "Once upon a time, a boy named Aladdin lived in a faraway desert land. He lived with his mother in a small house. They were poor, so they shared their bread. \"Mom, this piece is for you.\" \"Thank you, my dear.\" They smiled at each other.", 0],
    ["어느 날 시장에 키 큰 마법사가 나타났어요. 마법사는 콧수염을 배배 꼬며 말했어요. “얘야, 동굴에 있는 낡은 램프 하나만 가져다주렴.” “그러면 큰 상을 주마.” 알라딘은 고개를 갸웃했지만 따라가기로 했어요.", "magician", "One day, a tall magician came to the market. He twirled his long mustache. \"Boy, bring me an old lamp from a cave.\" \"Then I will give you a big reward.\" Aladdin wondered why, but he went along.", 1],
    ["동굴 안은 반짝반짝 눈이 부셨어요. 금화와 보석이 산처럼 쌓여 있었어요. “우아, 이게 다 뭐지?” 알라딘은 구석에서 낡은 램프를 찾았어요. 램프는 먼지투성이였어요.", "lamp", "Inside, the cave sparkled and shone. Gold coins were piled up like mountains. \"Wow! What is all this?\" Aladdin found an old lamp in a corner. It was very dusty.", 2],
    ["알라딘은 램프를 안고 동굴 입구로 나왔어요. “램프부터 이리 내놔!” 마법사가 손을 쑥 내밀었어요. “먼저 꺼내 주세요.” 알라딘이 머뭇거렸어요. 그러자 화가 난 마법사가 커다란 바위로 동굴 입구를 쿵 막아 버렸어요.", "rock", "Aladdin carried the lamp to the cave door. \"Give me the lamp first!\" said the magician. \"Please help me out first,\" said Aladdin. The magician got very angry. Boom! He blocked the cave with a big rock.", 3],
    ["깜깜한 동굴에 알라딘 혼자 남았어요. “어떡하지?” 알라딘은 램프의 먼지를 쓱쓱 닦았어요. 그러자 펑! 연기와 함께 커다란 요정 지니가 나타났어요. “주인님, 소원을 말씀하세요!”", "genie", "Aladdin was alone in the dark cave. \"What should I do?\" He rubbed the dusty lamp. Rub, rub, rub! Poof! A big genie came out in a puff of smoke. \"Master, what is your wish?\"", 4],
    ["“집에 가고 싶어요. 엄마가 보고 싶어요!” 지니가 손가락을 딱 튕겼어요. 눈 깜짝할 사이에 알라딘은 집 앞에 와 있었어요. 엄마가 달려와 알라딘을 꼭 안아 주었어요. 지니도 하늘에서 방긋 웃었어요.", "aladmom", "\"I want to go home. I miss my mom!\" The genie snapped his fingers. Snap! In a blink, Aladdin was home. His mother ran and hugged him tight. The genie smiled from the sky.", 5],
    ["어느 날 알라딘은 시장에서 공주님을 만났어요. 공주님은 과일 바구니 옆에서 상냥하게 웃고 있었어요. “안녕? 나는 알라딘이야.” “반가워. 시장 구경은 정말 재미있구나!” 둘은 금세 친한 친구가 되었어요.", "princessA", "One day, Aladdin met a princess at the market. She was smiling next to a fruit basket. \"Hello! I am Aladdin.\" \"Nice to meet you. The market is so much fun!\" They soon became good friends.", 6],
    ["알라딘은 지니에게 소원을 빌었어요. “공주님과 함께 살 멋진 궁전이 있으면 좋겠어요.” 그러자 하얀 궁전이 뚝딱 생겼어요. 알라딘과 공주님은 손을 꼭 잡고 결혼했어요. 지니는 꽃잎을 팔랑팔랑 뿌려 주었어요.", "palace2", "Aladdin made a wish to the genie. \"I wish for a fine palace for the princess and me.\" Ta-da! A white palace appeared. Aladdin and the princess held hands and got married. The genie threw flower petals in the air.", 7],
    ["이 소식을 들은 마법사는 샘이 났어요. “흥, 그 램프는 내 거야!” 마법사는 램프 장수로 변장하고 수레를 끌고 왔어요. “헌 램프를 새 램프로 바꿔 드려요!” 수레 위에는 번쩍번쩍 새 램프가 가득했어요.", "lamp", "The magician heard the news and got jealous. \"Hmph! That lamp should be mine!\" He dressed up as a lamp seller with a cart. \"New lamps for old! New lamps for old!\" His cart was full of shiny new lamps.", 8],
    ["공주님은 요술 램프인 줄 모르고 헌 램프를 내주었어요. 마법사는 램프를 손에 넣고 히죽 웃었어요. “지니, 궁전을 먼 사막으로 옮겨라!” 지니는 시무룩했지만 말을 들을 수밖에 없었어요. 휘익! 궁전은 구름을 타고 멀리멀리 날아갔어요.", "magician", "The princess did not know the lamp was magic. She gave the old lamp away. The magician grinned. \"Genie, move the palace far away!\" The genie looked sad, but he had to obey. Whoosh! The palace flew away on a cloud.", 9],
    ["알라딘은 용감하게 사막을 건너 공주님을 찾아갔어요. 마법사는 푹신한 의자에 앉아 꾸벅꾸벅 졸고 있었어요. “쉿, 조용히.” 알라딘과 공주님은 살금살금 다가갔어요. 그리고 탁자 위의 램프를 살짝 집어 들었어요.", "aladdin", "Aladdin bravely crossed the desert to find the princess. The magician was dozing in a soft chair. \"Shh, be quiet.\" Aladdin and the princess tiptoed closer. Then they picked up the lamp from the table.", 10],
    ["“지니, 궁전을 제자리로 돌려 줘!” 휘익! 궁전은 다시 원래 자리로 돌아왔어요. 지니는 두 팔을 번쩍 들고 기뻐했어요. 알라딘과 공주님도 활짝 웃었어요. 그 뒤로 모두 오래오래 행복하게 살았어요.", "genie", "\"Genie, please take the palace back home!\" Whoosh! The palace was back in its place. The genie raised his arms with joy. Aladdin and the princess smiled big smiles. And they all lived happily ever after.", 11]
  ], quiz: [
    { q: "램프를 문지르자 나타난 것은?", opts: ["genie", "mirror", "goblin"], a: "genie", pic: true },
    { q: "알라딘이 동굴에서 찾은 것은?", opts: ["lamp", "umbrella", "ball"], a: "lamp", pic: true },
    { q: "램프를 가져간 사람은?", opts: ["나쁜 마법사", "공주님", "요정 할머니"], a: "나쁜 마법사" }
  ] },
  { k: "pigs", cat: "world", title: "아기 돼지 삼형제", en: "The Three Little Pigs", pages: [
    ["옛날 옛날에 엄마 돼지와 아기 돼지 삼형제가 살았어요. 어느 날 엄마 돼지가 말했어요. “얘들아, 이제 다 컸으니 각자 집을 지어 살아 보렴.” “네, 엄마!” 삼형제는 씩씩하게 대답했어요. 셋째 돼지는 노란 안전모를 꾹 눌러썼어요.", "pig", "Once upon a time, there were a mother pig and three little pigs. One day, Mother Pig said, \"You are all grown up now.\" \"Go and build your own houses.\" \"Yes, Mom!\" said the three little pigs. The third pig put on his yellow hard hat.", 0],
    ["첫째 돼지는 지푸라기를 모았어요. 슥슥 쌓고 꽁꽁 묶으니 금세 집이 뚝딱 생겼어요. “다 지었다! 이제 공놀이해야지.” 첫째 돼지는 두 팔을 번쩍 들고 신이 났어요. 하지만 지푸라기 집은 조금 흔들흔들했어요.", "hstraw", "The first pig gathered some straw. He piled it up and tied it fast. \"All done! Now I can play ball!\" He threw his arms up with joy. But the straw house was a little wobbly.", 1],
    ["둘째 돼지는 나뭇가지를 주워 왔어요. 뚝딱뚝딱 망치질을 하니 나무 집이 생겼어요. “나도 다 지었다! 나도 놀아야지.” 둘째 돼지는 망치를 들고 씩 웃었어요. 나무 집은 지푸라기 집보다 조금 더 튼튼했어요.", "hstick", "The second pig found some sticks. Bang, bang! He hammered them together. \"I'm done, too! Time to play!\" He smiled with his hammer in his hand. The stick house was a bit stronger.", 2],
    ["셋째 돼지는 벽돌을 하나하나 쌓았어요. 영차영차, 이마에 땀이 송골송골 맺혔어요. “셋째야, 같이 놀자!” 형들이 불렀지만 셋째는 고개를 저었어요. “튼튼한 집을 먼저 다 지을 거야.” 오래 걸렸지만 아주 튼튼한 벽돌집이 되었어요.", "hbrick", "The third pig laid the bricks one by one. Heave-ho! He worked hard and got sweaty. \"Come and play!\" called his brothers. \"Not yet. I will finish my strong house first.\" It took a long time, but the brick house was very strong.", 3],
    ["그때 배고픈 늑대가 어슬렁어슬렁 나타났어요. “아기 돼지야, 문 좀 열어 주렴.” “싫어요!” 늑대는 숨을 크게 들이마시고 “후우!” 불었어요. 지푸라기 집이 훌훌 날아가 버렸어요. 첫째 돼지는 “으악!” 하고 도망쳤어요.", "wolf", "Then a hungry wolf came along. \"Little pig, let me come in.\" \"No, no, no!\" The wolf took a big breath and blew. Whoo! The straw house flew away. \"Help!\" cried the first pig, and he ran.", 4],
    ["첫째 돼지는 둘째의 나무 집으로 달려갔어요. 하지만 늑대가 쫓아와 “후우우!” 더 세게 불었어요. 나무 집이 와르르 무너졌어요. 두 돼지는 허둥지둥 뛰었어요. “셋째네 집으로 가자!”", "hstick", "The first pig ran to the stick house. But the wolf followed and blew harder. Whooo! Crash! The stick house fell down. The two pigs ran as fast as they could. \"Let's go to our brother's house!\"", 5],
    ["두 돼지는 벽돌집으로 쏙 들어갔어요. 삼형제는 창문으로 빼꼼 늑대를 내다보았어요. 늑대는 “후우우우!” 힘껏 불었어요. 하지만 벽돌집은 끄떡없었어요. 늑대는 숨이 차서 헉헉거렸어요.", "hbrick", "The two pigs ran into the brick house. The three pigs peeked out the window. The wolf blew with all his might. Whoooo! But the brick house did not move. The wolf huffed and puffed and got tired.", 6],
    ["“흥, 그럼 굴뚝으로 들어가야지.” 늑대가 지붕 위로 살금살금 올라갔어요. 셋째 돼지가 그 소리를 들었어요. “형들, 큰 솥에 물을 끓이자!” 솥 안의 물이 보글보글 펄펄 끓었어요.", "pot", "\"Hmph! I will go down the chimney.\" The wolf crept up onto the roof. The third pig heard him. \"Let's boil water in the big pot!\" Bubble, bubble went the hot water.", 7],
    ["굴뚝으로 내려온 늑대는 뜨거운 물에 엉덩이를 데었어요. “앗, 뜨거! 앗, 뜨거!” 늑대는 펄쩍펄쩍 뛰며 굴뚝 밖으로 튀어나갔어요. 그리고 멀리멀리 도망가 다시는 오지 않았어요. 아기 돼지는 문 앞에서 빙그레 웃었어요.", "wolf", "The wolf slid down into the hot water. \"Ouch, hot! Ouch, hot!\" He jumped out of the chimney. Then he ran far, far away. He never came back again. A little pig smiled at the door.", 8],
    ["삼형제는 튼튼한 벽돌집 앞에 나란히 섰어요. “셋째야, 고마워!” “이제 우리 같이 살자!” 첫째와 둘째도 이제는 부지런히 일하기로 했어요. 아기 돼지 삼형제는 오래오래 사이좋게 살았어요.", "pig", "The three pigs stood in front of the brick house. \"Thank you, little brother!\" \"Let's all live here together!\" The two older pigs promised to work hard, too. And the three little pigs lived happily ever after.", 9]
  ], quiz: [
    { q: "늑대가 불어도 끄떡없던 집은?", opts: ["hbrick", "hstraw", "hstick"], a: "hbrick", pic: true },
    { q: "집을 후우 불어 날린 동물은?", opts: ["wolf", "sheep", "duck"], a: "wolf", pic: true },
    { q: "셋째 돼지가 솥에 끓인 것은?", opts: ["뜨거운 물", "우유", "주스"], a: "뜨거운 물" }
  ] },
  { k: "redhood", cat: "world", title: "빨간 모자", en: "Little Red Riding Hood", pages: [
    ["옛날 옛날 숲 가까운 마을에 한 소녀가 살았어요. 소녀는 할머니가 만들어 준 빨간 모자를 무척 좋아했어요. 날마다 그 모자를 쓰고 다녀서 모두 빨간 모자라고 불렀어요. 빨간 모자는 꽃길을 걸으며 방긋 웃었어요. “오늘도 날씨가 참 좋다!”", "redhood", "Once upon a time, a little girl lived near a forest. Her grandma made her a red hood. She wore it every single day. So everyone called her Little Red Riding Hood. \"What a lovely day!\" she said with a smile.", 0],
    ["어느 날 엄마가 바구니를 건네주었어요. “할머니가 편찮으시대. 빵과 우유를 갖다 드리렴.” 엄마는 손가락을 들고 말했어요. “숲길에서 한눈팔면 안 된다! 모르는 동물과 이야기하지 말고.” “네, 엄마! 꼭 기억할게요.”", "basket", "One day, Mom gave her a basket. \"Grandma is sick. Take her this bread and milk.\" Mom held up one finger. \"Stay on the path. Don't talk to strangers.\" \"Yes, Mom! I will remember.\"", 1],
    ["빨간 모자는 숲길을 총총 걸어갔어요. 그때 나무 뒤에서 늑대가 슬그머니 나타났어요. 늑대가 혀를 날름거리며 물었어요. “꼬마야, 어디 가니?” “할머니 댁에 가요. 할머니가 아프시거든요.” 빨간 모자는 그만 엄마 말을 깜빡 잊었어요.", "wolf", "Little Red Riding Hood walked down the path. Then a wolf popped out from behind a tree. He licked his lips. \"Little girl, where are you going?\" \"To Grandma's house. She is sick.\" Oh no! She forgot what Mom said.", 2],
    ["“저기 예쁜 꽃 좀 봐. 할머니께 꽃을 꺾어 드리렴.” 빨간 모자는 쪼그려 앉아 꽃을 하나둘 꺾었어요. “할머니가 좋아하시겠다!” 그 사이 늑대는 히죽 웃으며 살금살금 사라졌어요. 할머니 댁으로 먼저 달려간 거예요.", "flower", "\"Look at the pretty flowers. Pick some for Grandma.\" She sat down and picked flowers, one by one. \"Grandma will love these!\" The wolf grinned and sneaked away. He ran to Grandma's house first.", 3],
    ["늑대가 할머니 댁 문을 똑똑 두드렸어요. 할머니는 늑대를 보고 깜짝 놀라 옷장 속에 쏙 숨었어요. 늑대는 할머니 잠옷을 입고 모자를 썼어요. 그리고 침대에 누워 이불을 끌어당겼어요. “히히, 이제 빨간 모자를 기다려야지.”", "nightcap", "The wolf knocked on Grandma's door. Knock, knock! Grandma saw the wolf and hid in the closet. The wolf put on Grandma's nightgown and cap. He got into bed and pulled up the blanket. \"Hee hee, now I will wait.\"", 4],
    ["빨간 모자가 할머니 댁에 도착했어요. 그런데 할머니 모습이 어딘가 이상했어요. “할머니, 귀가 왜 이렇게 커요?” “네 말을 잘 들으려고 그렇지.” “할머니, 눈은 왜 이렇게 커요?” “너를 잘 보려고 그렇지.”", "redhood", "Little Red Riding Hood came to Grandma's house. But Grandma looked a little strange. \"Grandma, what big ears you have!\" \"To hear you better.\" \"Grandma, what big eyes you have!\" \"To see you better.\"", 5],
    ["“할머니, 입은 왜 이렇게 커요?” “너를 꿀꺽 잡아먹으려고!” 늑대가 이불을 휙 젖히고 벌떡 일어났어요. “꺄악!” 빨간 모자는 재빨리 옷장으로 뛰어가 숨었어요. 옷장 안에는 할머니도 숨어 있었어요.", "wolf", "\"Grandma, what a big mouth you have!\" \"To eat you up!\" The wolf jumped out of bed. \"Eek!\" She ran and hid in the closet. Grandma was hiding there, too!", 6],
    ["늑대는 옷장 문을 열려고 낑낑댔지만 꼼짝도 하지 않았어요. “에잇, 힘들어. 좀 쉬었다 하자.” 늑대는 침대에 벌렁 누워 드르렁드르렁 코를 골았어요. 그 소리를 들은 사냥꾼이 문을 빼꼼 열었어요. “어? 할머니 댁에 웬 늑대지?”", "hunter", "The wolf pulled and pulled, but the closet door did not open. \"Phew, I'm tired. I'll rest a bit.\" He lay on the bed and snored. Snore, snore! A hunter heard the noise and peeked inside. \"A wolf in Grandma's house?\"", 7],
    ["“이 녀석!” 사냥꾼이 소리치자 늑대는 화들짝 깨어 달아났어요. 사냥꾼이 옷장 문을 열어 주었어요. 할머니와 빨간 모자가 무사히 나왔어요. 할머니는 빨간 모자를 꼭 안아 주었어요. “우리 손녀, 무사해서 정말 다행이다.”", "grandma", "\"Get out of here!\" shouted the hunter. The wolf woke up and ran. The hunter opened the closet door. Grandma and Little Red Riding Hood came out safe. Grandma gave her a big hug. \"I am so glad you are safe.\"", 8],
    ["늑대는 멀리멀리 달아나 다시는 오지 않았어요. 엄마도 달려와 셋이 함께 손을 잡았어요. 빨간 모자가 말했어요. “이제 엄마 말씀 잘 듣고 한눈팔지 않을게요.” 엄마와 할머니는 빙그레 웃으며 고개를 끄덕였어요.", "redmom", "The wolf ran far away and never came back. Mom came, and they all held hands. \"Mom, I will always listen to you,\" she said. \"I will stay on the path.\" Mom and Grandma smiled and nodded.", 9]
  ], quiz: [
    { q: "빨간 모자가 할머니께 가져간 것은?", opts: ["bread", "pizza", "candy"], a: "bread", pic: true },
    { q: "할머니 침대에 누워 있던 것은?", opts: ["wolf", "bear", "pig"], a: "wolf", pic: true },
    { q: "빨간 모자와 할머니를 구해 준 사람은?", opts: ["사냥꾼", "왕자님", "나무꾼"], a: "사냥꾼" }
  ] },
  { k: "jack", cat: "world", title: "잭과 콩나무", en: "Jack and the Beanstalk", pages: [
    ["옛날 옛날에 잭이라는 소년이 엄마와 단둘이 살았어요. 집에는 늙은 소 한 마리밖에 없었어요. 소는 이제 우유도 잘 나오지 않았어요. 엄마는 한숨을 푹 쉬었어요. “이제 먹을 것이 하나도 없구나.”", "cow", "Once upon a time, a boy named Jack lived with his mother. All they had was one old cow. The cow did not give milk anymore. Mom gave a big sigh. \"We have nothing left to eat.\"", 0],
    ["“잭, 시장에 가서 소를 팔아 오렴.” 잭은 소를 끌고 터벅터벅 시장으로 갔어요. 딸랑딸랑, 소 목에 걸린 방울이 울렸어요. 그때 길가에서 낯선 할아버지가 손짓을 했어요. “얘야, 이리 와 보렴.”", "oldman", "\"Jack, go and sell the cow at the market.\" Jack walked the cow down the road. Ding, ding went the cow's bell. Then a strange old man waved at him. \"Come here, boy.\"", 1],
    ["할아버지가 손바닥을 펴 보였어요. 손바닥 위에는 반짝이는 콩 다섯 알이 있었어요. “이건 요술 콩이란다. 소랑 바꾸지 않으련?” 잭은 눈이 반짝 빛났어요. “좋아요!” 잭은 소를 주고 콩을 받았어요.", "beans", "The old man opened his hand. There were five shiny beans. \"These are magic beans. Will you trade your cow?\" Jack's eyes lit up. \"Yes!\" He gave the cow and took the beans.", 2],
    ["잭은 신이 나서 집으로 달려왔어요. “엄마, 요술 콩이에요!” 엄마는 깜짝 놀라고 화가 났어요. “소를 겨우 콩 몇 알이랑 바꾸다니!” 엄마는 콩을 창밖으로 휙 던졌어요. 잭은 고개를 푹 숙였어요.", "jackmom", "Jack ran home happily. \"Mom, look! Magic beans!\" Mom was shocked and angry. \"You traded our cow for a few beans?\" She threw the beans out the window. Jack hung his head.", 3],
    ["다음 날 아침, 잭은 창밖을 보고 깜짝 놀랐어요. 커다란 콩나무가 쑥쑥 자라 있었어요! 콩나무는 구름을 뚫고 하늘까지 닿아 있었어요. “우아, 진짜 요술 콩이었어!” 잭은 입을 쩍 벌렸어요.", "beanstalk", "The next morning, Jack looked out the window. A giant beanstalk had grown overnight! It went up through the clouds. \"Wow! They really were magic beans!\" Jack's mouth fell open.", 4],
    ["잭은 콩나무를 타고 영차영차 올라갔어요. 위로, 위로, 또 위로 올라갔어요. 어느새 폭신한 구름 위에 닿았어요. 구름 위에는 커다란 성이 우뚝 서 있었어요. “저 성에는 누가 살까?”", "castle", "Jack climbed up the beanstalk. Up, up, up he went! Soon he reached the fluffy clouds. A huge castle stood on top of the clouds. \"Who lives in that castle?\"", 5],
    ["성 안에는 덩치 큰 거인이 살았어요. 거인은 부엌에서 우걱우걱 빵을 먹다가 코를 킁킁거렸어요. “킁킁, 어디서 사람 냄새가 나는데?” 잭은 얼른 빵 바구니 뒤에 숨었어요. 가슴이 콩닥콩닥 뛰었어요.", "giant", "A big giant lived in the castle. He was munching bread in the kitchen. Sniff, sniff! \"I smell a person!\" Jack quickly hid behind a bread basket. His heart went thump, thump.", 6],
    ["거인은 식탁 위의 암탉을 가리켰어요. “암탉아, 알을 낳아라!” 그러자 암탉이 꼬꼬댁 울며 알을 쏙 낳았어요. 그 알은 반짝반짝 빛나는 황금 알이었어요! 잭은 숨어서 눈을 동그랗게 떴어요.", "goldegg", "The giant pointed at a hen on the table. \"Hen, lay an egg!\" Cluck, cluck! The hen laid an egg. It was a shiny golden egg! Jack watched with big, round eyes.", 7],
    ["배부른 거인은 드르렁 잠이 들었어요. 잭은 암탉을 안고 살금살금 빠져나왔어요. 그때 암탉이 “꼬꼬댁!” 하고 울었어요. 거인이 벌떡 깨어 쫓아왔어요. “거기 서라!” 잭은 콩나무 쪽으로 힘껏 달렸어요.", "hen", "The full giant fell asleep. Jack picked up the hen and tiptoed out. Then the hen clucked loudly. Cluck! The giant woke up and ran after him. \"Stop right there!\" Jack ran to the beanstalk as fast as he could.", 8],
    ["잭은 콩나무를 타고 쏜살같이 내려왔어요. “엄마, 도끼 좀 주세요!” 잭은 도끼로 콩나무를 쿵쿵 찍었어요. 콩나무가 쿵 쓰러졌어요. 엄마는 깜짝 놀라 두 손으로 입을 가렸어요.", "axeiron", "Jack climbed down very fast. \"Mom, give me the axe!\" Chop, chop, chop! Jack chopped the beanstalk. Crash! The beanstalk fell down. Mom covered her mouth in surprise.", 9],
    ["콩나무가 없으니 거인은 다시는 내려오지 못했어요. 암탉은 날마다 황금 알을 낳아 주었어요. 잭과 엄마는 이제 배고프지 않았어요. “엄마, 콩을 던져 줘서 고마워요!” 잭과 엄마는 오래오래 행복하게 살았어요.", "hen", "The giant could never come down again. The hen laid a golden egg every day. Jack and his mom were never hungry again. \"Mom, thank you for throwing the beans!\" And they lived happily ever after.", 10]
  ], quiz: [
    { q: "잭이 소와 바꾼 것은?", opts: ["beans", "apple", "carrot"], a: "beans", pic: true },
    { q: "암탉이 낳은 것은?", opts: ["goldegg", "cookie", "ball"], a: "goldegg", pic: true },
    { q: "구름 위 성에는 누가 살았나요?", opts: ["거인", "요정", "공주님"], a: "거인" }
  ] },
  { k: "race", cat: "world", title: "토끼와 거북이", en: "The Tortoise and the Hare", pages: [
    ["옛날 옛날 푸른 언덕에 토끼와 거북이가 살았어요. 토끼는 깡충깡충 아주 빨리 달렸어요. 거북이는 엉금엉금 아주 천천히 걸었어요. 토끼는 거북이 옆을 휙 지나가며 웃었어요. “거북아, 나 잡아 봐라!”", "bunny", "Once upon a time, Hare and Tortoise lived on a green hill. Hare could run very fast. Hop, hop, hop! Tortoise walked very slowly. Hare zoomed past Tortoise and laughed. \"Catch me if you can!\"", 0],
    ["토끼는 배를 잡고 깔깔 웃었어요. “넌 왜 그렇게 느리니? 하하하!” 거북이는 화를 내지 않고 차분하게 말했어요. “그럼 나랑 달리기 시합 할래?” “뭐? 나랑? 좋아, 해 보자!”", "turtle", "Hare held his tummy and laughed. \"Why are you so slow? Ha, ha, ha!\" Tortoise did not get angry. \"Then will you race me?\" he said calmly. \"Race you? Okay, let's go!\"", 1],
    ["소문을 듣고 동물 친구들이 모였어요. 곰과 여우가 박수를 짝짝 쳤어요. 여우가 말했어요. “언덕 위 깃발까지 먼저 가면 이기는 거야!” 토끼와 거북이가 출발선에 나란히 섰어요. “준비, 출발!”", "flag", "The animal friends came to watch. Bear and Fox clapped their hands. \"The first one to the flag on the hill wins!\" said Fox. Hare and Tortoise stood at the starting line. \"Ready, set, go!\"", 2],
    ["토끼는 휙휙 바람처럼 달렸어요. 금세 저만치 앞서갔어요. 거북이는 엉금엉금 한 걸음씩 걸었어요. 거북이는 아직 출발선 근처에 있었어요. 그래도 거북이는 멈추지 않았어요.", "bunny", "Hare ran like the wind. Zoom! Soon he was far ahead. Tortoise took one small step at a time. He was still near the start. But Tortoise did not stop.", 3],
    ["토끼가 뒤를 돌아보았어요. 거북이는 보이지도 않았어요. “거북이는 한참 걸리겠네. 한숨 자고 가야지.” 토끼는 나무 그늘에 기대앉았어요. 그리고 곧 쿨쿨 잠이 들었어요.", "tree", "Hare looked back. He could not see Tortoise at all. \"Tortoise will take forever. I'll take a nap.\" Hare sat down under a shady tree. Soon he was fast asleep. Zzz.", 4],
    ["거북이는 쉬지 않고 엉금엉금 기어갔어요. 이마에 땀이 송골송골 맺혔어요. 잠든 토끼 옆을 조용히 지나갔어요. “한 걸음, 또 한 걸음.” 거북이는 계속 앞으로 나아갔어요.", "turtle", "Tortoise kept going without a rest. He was hot and sweaty. He quietly walked past the sleeping Hare. \"One step, and one more step.\" Tortoise kept on going.", 5],
    ["한참 뒤에 토끼가 잠에서 깼어요. “아함, 잘 잤다.” 토끼는 기지개를 켜다가 깜짝 놀랐어요. 거북이가 벌써 언덕 위 깃발 가까이에 있었거든요! “어? 어떻게 된 거지?”", "flag", "After a long time, Hare woke up. \"Yawn! What a good nap.\" Then he stretched and got a big surprise. Tortoise was almost at the flag! \"What? How did that happen?\"", 6],
    ["토끼는 허겁지겁 달렸어요. 하지만 이미 늦었어요. 거북이가 먼저 깃발에 닿았어요. 곰이 박수를 치며 외쳤어요. “거북이가 이겼다!” 거북이는 두 팔을 번쩍 들고 기뻐했어요.", "turtle", "Hare ran as fast as he could. But it was too late. Tortoise reached the flag first. Bear clapped and shouted, \"Tortoise wins!\" Tortoise raised his arms with joy.", 7],
    ["토끼는 머리를 긁적이며 거북이에게 다가갔어요. “거북아, 놀려서 미안해.” 거북이는 빙그레 웃으며 손을 내밀었어요. “괜찮아. 우리 친구 하자.” 느려도 끝까지 포기하지 않으면 해낼 수 있어요.", "bunny", "Hare scratched his head and walked to Tortoise. \"Tortoise, I'm sorry I laughed at you.\" Tortoise smiled and held out his hand. \"That's okay. Let's be friends.\" Slow and steady, you can do it, too!", 8]
  ], quiz: [
    { q: "시합에서 이긴 동물은?", opts: ["turtle", "bunny", "fox"], a: "turtle", pic: true },
    { q: "토끼는 시합 중에 무엇을 했나요?", opts: ["낮잠을 잤어요", "밥을 먹었어요", "춤을 췄어요"], a: "낮잠을 잤어요" },
    { q: "이 이야기가 알려 주는 것은?", opts: ["끝까지 포기하지 않기", "빨리 달리기", "많이 자기"], a: "끝까지 포기하지 않기" }
  ] },
  { k: "sunmoon", cat: "korea", title: "해님 달님", en: "The Sun and the Moon", pages: [
    ["옛날 옛날 깊은 산골 마을에 엄마와 오누이가 살았어요. 엄마는 날마다 고개 너머 잔칫집에 가서 일을 했어요. 어느 날 엄마는 떡을 한 바구니 얻었어요. “얘들아, 오늘은 맛있는 떡을 가져올게.” “네, 엄마! 빨리 오세요!”", "hmom", "Once upon a time, a mother lived in a mountain village with her son and daughter. Every day, she went over the hills to work. One day, she got a basket of rice cakes. \"Children, I will bring you yummy rice cakes.\" \"Yes, Mom! Come home soon!\"", 0],
    ["해가 뉘엿뉘엿 지는 고갯길이었어요. 바위 뒤에서 커다란 호랑이가 어슬렁 나타났어요. 호랑이가 입맛을 쩝쩝 다시며 말했어요. “떡 하나 주면 안 잡아먹지!” 엄마는 깜짝 놀라 떡 하나를 휙 던져 주었어요.", "tiger", "The sun was going down over the hill. A big tiger came out from behind a rock. He licked his lips. \"Give me a rice cake, and I won't eat you!\" The mother quickly threw him a rice cake.", 1],
    ["고개를 넘을 때마다 호랑이가 또 나타났어요. “떡 하나 주면 안 잡아먹지!” 떡이 다 떨어지자 호랑이는 떡 바구니를 통째로 빼앗았어요. 엄마는 너무 놀라 겉옷을 떨어뜨리고 산속 깊이 숨었어요. 호랑이는 엄마 옷을 주워 들고 히죽 웃었어요.", "ricecake", "At every hill, the tiger came back. \"Give me a rice cake, and I won't eat you!\" When the rice cakes were gone, he took the whole basket. The mother dropped her coat and hid deep in the mountains. The tiger picked up her coat and grinned.", 2],
    ["호랑이는 엄마 옷을 입고 오누이 집으로 갔어요. 그리고 문을 쿵쿵 두드렸어요. “얘들아, 엄마 왔다. 문 열어라!” 그런데 목소리가 이상하게 굵고 거칠었어요. “엄마 목소리가 왜 그래요?” “고개를 넘느라 목이 쉬었단다.”", "choga", "The tiger put on the mother's clothes and went to the house. Bang, bang! He knocked on the door. \"Children, Mom is home. Open the door!\" But his voice was low and rough. \"Mom, why does your voice sound funny?\" \"I got a sore throat on the hills.\"", 3],
    ["“그럼 엄마 손 좀 보여 주세요.” 문틈으로 손 하나가 쑥 들어왔어요. 그 손은 털이 숭숭 난 커다란 호랑이 손이었어요! 오누이는 서로 꼭 끌어안았어요. “오빠, 엄마가 아니야. 호랑이야!”", "tigerdoor", "\"Then show us your hand, Mom.\" A hand came in through the door. It was a big, hairy tiger paw! The children hugged each other tight. \"Brother, it's not Mom. It's a tiger!\"", 4],
    ["오누이는 뒷문으로 살금살금 빠져나왔어요. 그리고 우물가에 있는 큰 나무로 달려갔어요. “빨리 올라가자!” 오빠가 먼저 나무에 오르고 동생의 손을 잡아 주었어요. 오누이는 높은 가지 위에 숨었어요.", "well", "The children sneaked out the back door. They ran to the big tree by the well. \"Let's climb up, quick!\" The brother climbed first and helped his sister. They hid high up in the branches.", 5],
    ["호랑이가 나무 아래로 달려왔어요. 호랑이는 나무를 오르려다 주르륵 미끄러졌어요. “얘들아, 어떻게 올라갔니?” 동생이 그만 깔깔 웃으며 말했어요. “도끼로 찍고 올라오면 되지!” “앗, 말하면 안 되는데!”", "tiger", "The tiger ran to the tree. He tried to climb but kept slipping down. \"Children, how did you get up there?\" The little sister giggled and said, \"Just use an axe!\" \"Oops! I should not have said that!\"", 6],
    ["호랑이가 도끼로 나무를 쿵쿵 찍으며 올라왔어요. 오누이는 두 손을 모으고 하늘에 빌었어요. “하느님, 저희를 살려 주시려면 튼튼한 동아줄을 내려 주세요!” 그러자 하늘에서 동아줄이 스르르 내려왔어요.", "rope", "Chop, chop! The tiger climbed up with an axe. The children put their hands together and prayed. \"Please send down a strong rope to save us!\" Then a rope came down from the sky.", 7],
    ["오누이는 동아줄을 꼭 잡고 하늘로 올라갔어요. “오빠, 우리 날고 있어!” 호랑이도 따라 빌었어요. “나에게도 동아줄을 내려 주세요!” 그러자 호랑이에게도 동아줄이 내려왔어요. 하지만 그 줄은 낡고 썩은 동아줄이었어요.", "rope2", "The children held the rope and went up to the sky. \"Brother, we are flying!\" The tiger prayed, too. \"Send me a rope, too!\" A rope came down for the tiger. But it was an old, rotten rope.", 8],
    ["호랑이가 줄을 잡고 올라가는데, 뚝! 썩은 동아줄이 끊어졌어요. 호랑이는 수수밭에 쿵 엉덩방아를 찧었어요. “아이고, 내 엉덩이야!” 호랑이는 부끄러워 산속으로 도망갔어요. 그때부터 수숫대가 빨갛게 물들었대요.", "sorghum", "The tiger climbed the rope. Snap! The rotten rope broke. Thump! The tiger fell into a sorghum field. \"Ouch, my bottom!\" He felt silly and ran into the mountains. Since then, sorghum has been red.", 9],
    ["하늘에 올라간 오빠는 밤하늘을 비추는 달님이 되었어요. 동생은 낮을 밝히는 해님이 되었어요. 산속에 숨어 있던 엄마도 무사히 집에 돌아왔어요. 엄마는 하늘을 보며 방긋 웃었어요. 해님과 달님은 지금도 우리를 환하게 비춰 준답니다.", "sun", "In the sky, the brother became the moon. The sister became the sun. Their mother came home safe from the mountains. She looked up at the sky and smiled. The sun and the moon still shine on us today.", 10]
  ], quiz: [
    { q: "호랑이가 달라고 한 음식은?", opts: ["ricecake", "pizza", "banana"], a: "ricecake", pic: true },
    { q: "오누이는 무엇을 타고 하늘로 올라갔나요?", opts: ["동아줄", "사다리", "풍선"], a: "동아줄" },
    { q: "동생은 무엇이 되었나요?", opts: ["sun", "moon", "star"], a: "sun", pic: true }
  ] },
  { k: "heungbu", cat: "korea", title: "흥부와 놀부", en: "Heungbu and Nolbu", pages: [
    ["옛날 옛날에 흥부와 놀부 형제가 살았어요. 동생 흥부는 마음씨가 착했어요. 형 놀부는 욕심이 아주 많았어요. 놀부는 돈주머니를 꼭 쥐고 대문 밖을 가리켰어요. “이 집 재산은 다 내 거야. 너는 나가!” 흥부는 눈만 끔뻑끔뻑했어요.", "nolbu", "Once upon a time, there lived two brothers, Heungbu and Nolbu. Heungbu, the younger brother, was very kind. Nolbu, the older brother, was very greedy. Nolbu held his money bag and pointed at the gate. \"Everything here is mine. Go away!\" Heungbu just blinked.", 0],
    ["흥부네 가족은 작은 초가집으로 이사했어요. 지붕에는 구멍이 뻥 뚫려 있었어요. 밥상에는 죽 한 그릇뿐이었어요. 그래도 흥부네는 서로 나누어 먹으며 웃었어요. “우리 가족이 함께 있으니 행복해요.”", "choga", "Heungbu's family moved into a little straw house. There was a big hole in the roof. They had only one bowl of porridge. But they shared it and smiled. \"We are happy because we are together.\"", 1],
    ["어느 봄날, 흥부는 마당에서 아기 제비를 보았어요. 아기 제비는 다리를 다쳐서 파닥파닥 날지 못했어요. “아이고, 많이 아프겠구나.” 흥부는 쪼그려 앉아 헝겊으로 다리를 살살 감아 주었어요. 제비는 고맙다는 듯 짹짹 울었어요.", "swallow", "One spring day, Heungbu saw a baby swallow in the yard. Its leg was hurt, and it could not fly. \"Oh, you must be in pain.\" Heungbu knelt down and gently wrapped its leg. Tweet, tweet! The swallow said thank you.", 2],
    ["다리가 나은 제비는 남쪽 나라로 날아갔어요. 이듬해 봄, 제비가 박씨 하나를 물고 돌아왔어요. 흥부가 박씨를 심자 박 덩굴이 쑥쑥 자랐어요. 지붕 위에 커다란 박이 주렁주렁 열렸어요. “와, 박이 정말 크다!”", "gourd", "The swallow got better and flew south. The next spring, it came back with a gourd seed. Heungbu planted the seed, and it grew and grew. Big gourds grew all over the roof. \"Wow! Look at these big gourds!\"", 3],
    ["흥부와 아내는 박을 따서 톱으로 켰어요. “슬근슬근 톱질하세!” 박이 쩍 갈라지자 무엇이 나왔을까요? 쌀과 금은보화가 와르르 쏟아졌어요! 흥부와 아내는 깜짝 놀라 활짝 웃었어요.", "gourdgold", "Heungbu and his wife cut open a gourd. \"Saw, saw, let's saw!\" Crack! What came out? Rice, gold, and jewels poured out! Heungbu and his wife laughed with joy.", 4],
    ["흥부는 큰 부자가 되었어요. 하지만 흥부는 욕심을 부리지 않았어요. “이웃님, 이 쌀 가져가세요.” 흥부는 배고픈 이웃들에게 쌀을 한 바가지씩 나누어 주었어요. 이웃들은 고맙다며 고개를 꾸벅 숙였어요.", "sack", "Heungbu became very rich. But he was not greedy. \"Neighbor, please take some rice.\" He shared his rice with hungry neighbors. They bowed and said thank you.", 5],
    ["이 소문이 놀부 귀에도 들어갔어요. “흥, 나도 부자가 될 테야!” 놀부는 하나도 안 다친 제비를 붙잡았어요. 그리고 다리에 헝겊을 칭칭 감으며 히죽 웃었어요. “자, 나도 고쳐 줬으니 박씨를 가져와!”", "swallow", "Nolbu heard the news. \"Hmph! I want to be rich, too!\" He caught a swallow that was not hurt at all. He wrapped its leg and grinned. \"There! Now bring me a gourd seed!\"", 6],
    ["이듬해 봄, 놀부네 지붕에도 커다란 박이 열렸어요. 놀부는 두 손을 비비며 신이 났어요. “히히, 금은보화가 잔뜩 나오겠지?” 놀부는 엽전을 세며 침을 꼴깍 삼켰어요. 박은 점점 더 커졌어요.", "gourd", "The next spring, big gourds grew on Nolbu's roof, too. Nolbu rubbed his hands. \"Hee hee! I will get lots of gold!\" He counted his coins and licked his lips. The gourds grew bigger and bigger.", 7],
    ["놀부가 박을 쩍 갈랐어요. 그런데 금은보화 대신 장난꾸러기 도깨비들이 우르르 튀어나왔어요! “욕심쟁이 놀부를 혼내 주자!” 도깨비들은 놀부의 재산을 몽땅 가져갔어요. 놀부는 엽전을 움켜쥐고 허둥지둥 도망쳤어요.", "goblin", "Nolbu cut open a gourd. Crack! But naughty goblins jumped out, not gold! \"Let's teach greedy Nolbu a lesson!\" The goblins took all of Nolbu's riches. Nolbu grabbed some coins and ran away.", 8],
    ["집도 재산도 다 잃은 놀부는 흥부를 찾아갔어요. 놀부는 부끄러워 얼굴이 빨개졌어요. 흥부는 두 팔을 활짝 벌리며 말했어요. “형님, 어서 오세요. 우리 같이 살아요.” 놀부는 아무 말도 하지 못했어요.", "heungbu", "Nolbu lost his house and his riches. He went to see Heungbu. His face turned red with shame. Heungbu opened his arms wide. \"Brother, welcome! Let's live together.\" Nolbu could not say a word.", 9],
    ["“흥부야, 내가 잘못했다.” 놀부는 진심으로 뉘우쳤어요. 흥부네 아이들도 큰아버지를 반갑게 맞아 주었어요. 그 뒤로 놀부도 이웃과 나누며 살았어요. 두 형제는 오래오래 사이좋게 살았답니다.", "nolbu", "\"Heungbu, I was wrong,\" said Nolbu. He was truly sorry. Heungbu's children welcomed their uncle. From then on, Nolbu shared with his neighbors, too. The two brothers lived happily ever after.", 10]
  ], quiz: [
    { q: "흥부가 고쳐 준 동물은?", opts: ["swallow", "duck", "hen"], a: "swallow", pic: true },
    { q: "흥부의 박에서 나온 것은?", opts: ["금은보화", "도깨비", "물"], a: "금은보화" },
    { q: "놀부의 박에서 나온 것은?", opts: ["goblin", "gourdgold", "swallow"], a: "goblin", pic: true }
  ] },
  { k: "axe", cat: "korea", title: "금도끼 은도끼", en: "The Golden Axe", pages: [
    ["옛날 옛날 깊은 산골에 정직한 나무꾼이 살았어요. 나무꾼은 날마다 산에 올라 나무를 했어요. 쿵, 쿵, 도끼 소리가 숲에 울렸어요. 나무꾼은 땀을 닦으며 씩 웃었어요. “오늘도 열심히 일해야지!”", "woodcutter", "Once upon a time, an honest woodcutter lived in the mountains. Every day, he went up the mountain to cut wood. Chop, chop! The sound filled the forest. He wiped his sweat and smiled. \"I will work hard again today!\"", 0],
    ["어느 날 나무꾼은 연못가에서 나무를 베고 있었어요. 영차, 도끼를 높이 들었는데 그만 손이 미끄러졌어요. 도끼가 휙 날아가 연못에 퐁당 빠졌어요. “어어, 내 도끼!” 물결만 동그랗게 퍼져 나갔어요.", "axeiron", "One day, the woodcutter was cutting wood by a pond. He lifted his axe high, but his hand slipped. The axe flew into the pond. Splash! \"Oh no, my axe!\" Only little ripples were left.", 1],
    ["나무꾼은 연못가 바위에 털썩 주저앉았어요. “아이고, 내 도끼! 도끼가 없으면 일을 할 수 없는데.” 나무꾼은 두 손으로 얼굴을 감싸고 엉엉 울었어요. 눈물이 뚝뚝 떨어졌어요. 연못은 조용하기만 했어요.", "woodcutter", "The woodcutter sat down on a rock. \"Oh, my axe! I can't work without it.\" He covered his face and cried. Boo hoo! His tears dropped into the pond. The pond was very quiet.", 2],
    ["그때 연못에서 보글보글 물방울이 올라왔어요. 하얀 수염의 산신령님이 구름을 타고 나타났어요. 산신령님은 번쩍번쩍 금도끼를 들고 물었어요. “이 금도끼가 네 도끼냐?” 나무꾼은 고개를 저었어요. “아니요, 제 도끼가 아니에요.”", "axegold", "Then bubbles came up from the pond. Bubble, bubble! A spirit with a white beard came up on a cloud. He held up a shiny golden axe. \"Is this golden axe yours?\" The woodcutter shook his head. \"No, it is not mine.\"", 3],
    ["산신령님은 다시 물속에 들어갔다 나왔어요. 이번에는 반짝반짝 은도끼를 들고 있었어요. “그럼 이 은도끼가 네 도끼냐?” 나무꾼은 또 고개를 저었어요. “아니요, 그것도 제 도끼가 아니에요.”", "axesilver", "The spirit went back into the water. This time, he held a shiny silver axe. \"Then is this silver axe yours?\" The woodcutter shook his head again. \"No, that is not mine either.\"", 4],
    ["산신령님이 마지막으로 낡은 쇠도끼를 들고 나왔어요. “그럼 이 쇠도끼가 네 도끼냐?” 나무꾼의 얼굴이 환하게 밝아졌어요. “네, 그게 바로 제 도끼예요!” 나무꾼은 두 팔을 번쩍 들고 기뻐했어요.", "axeiron", "At last, the spirit held up an old iron axe. \"Then is this iron axe yours?\" The woodcutter's face lit up. \"Yes! That is my axe!\" He raised his arms with joy.", 5],
    ["“허허, 너는 참 정직하구나.” 산신령님은 쇠도끼와 함께 금도끼, 은도끼도 모두 주었어요. 나무꾼은 도끼 세 자루를 품에 꼭 안았어요. “고맙습니다, 산신령님!” 나무꾼은 싱글벙글 웃으며 집으로 돌아갔어요.", "spirit", "\"Ho, ho! You are very honest.\" The spirit gave him all three axes. The woodcutter hugged the three axes. \"Thank you, Mountain Spirit!\" He smiled all the way home.", 6],
    ["이 소문을 들은 욕심쟁이 이웃이 연못으로 달려왔어요. 욕심쟁이는 일부러 도끼를 연못에 풍덩 던졌어요. 산신령님이 금도끼를 들고 나타나 물었어요. “이 금도끼가 네 도끼냐?” “네, 네! 그게 제 거예요!” 욕심쟁이는 손을 쑥 내밀었어요.", "greedy", "A greedy neighbor heard the story and ran to the pond. He threw his axe into the water on purpose. Splash! The spirit came up with a golden axe. \"Is this golden axe yours?\" \"Yes, yes! It's mine!\" He held out his hands.", 7],
    ["“이런 거짓말쟁이 같으니라고!” 산신령님은 금도끼를 들고 물속으로 쏙 사라졌어요. 욕심쟁이는 자기 쇠도끼도 돌려받지 못했어요. 욕심쟁이는 털썩 주저앉아 엉엉 울었어요. “거짓말을 하지 말걸.” 정직한 마음이 가장 소중해요.", "spirit", "\"You are telling a lie!\" said the spirit. He went back into the water with the golden axe. The greedy man did not even get his own axe back. He sat down and cried. \"I should not have lied.\" Being honest is the best.", 8]
  ], quiz: [
    { q: "나무꾼의 진짜 도끼는?", opts: ["axeiron", "axegold", "axesilver"], a: "axeiron", pic: true },
    { q: "연못에서 나타난 분은?", opts: ["산신령님", "용왕님", "원님"], a: "산신령님" },
    { q: "정직한 나무꾼이 받은 상은?", opts: ["금도끼와 은도끼", "황금 알", "꽃신"], a: "금도끼와 은도끼" }
  ] },
  { k: "kongjwi", cat: "korea", title: "콩쥐 팥쥐", en: "Kongjwi and Patjwi", pages: [
    ["옛날 옛날에 콩쥐라는 마음씨 고운 아이가 살았어요. 콩쥐는 새어머니, 팥쥐와 함께 살았어요. 팥쥐는 마루에 앉아 맛있는 것을 먹으며 놀았어요. 하지만 콩쥐는 혼자 마당을 쓱싹쓱싹 쓸었어요. 새어머니는 콩쥐에게만 힘든 일을 시켰어요.", "kongjwi", "Once upon a time, there was a kind girl named Kongjwi. She lived with her stepmother and her stepsister, Patjwi. Patjwi sat on the porch and ate snacks. But Kongjwi swept the yard all by herself. Swish, swish! The stepmother gave only Kongjwi the hard work.", 0],
    ["어느 날 새어머니가 나무 호미를 주며 말했어요. “돌밭을 다 매고 오너라!” 콩쥐가 땅을 파자 그만 호미가 뚝 부러졌어요. “어떡하지?” 그때 검은 소 한 마리가 음매 하고 나타났어요. 검은 소는 돌밭을 순식간에 다 매 주었어요.", "blackcow", "One day, the stepmother gave her a wooden hoe. \"Go and dig the whole stony field!\" Kongjwi dug, and snap! The hoe broke. \"What should I do?\" Then a black cow came. Moo! The cow finished the field in no time.", 1],
    ["원님 댁에서 큰 잔치가 열리는 날이었어요. 팥쥐는 신이 나서 손을 흔들었어요. 새어머니가 커다란 독을 가리키며 말했어요. “이 독에 물을 가득 채워 놓고 오너라!” 그런데 독 밑에는 커다란 구멍이 뻥 뚫려 있었어요. 콩쥐는 시무룩해졌어요.", "jarhole", "One day, there was a big party at the magistrate's house. Patjwi waved with excitement. The stepmother pointed at a big jar. \"Fill this jar with water before you come!\" But there was a big hole in the jar. Kongjwi felt very sad.", 2],
    ["콩쥐는 물을 길어 와 독에 부었어요. 하지만 물이 구멍으로 줄줄 새어 나갔어요. 그때 커다란 두꺼비가 엉금엉금 기어 나왔어요. “콩쥐야, 걱정 마. 내가 구멍을 막아 줄게!” 두꺼비가 구멍 앞에 쏙 들어앉았어요.", "toad", "Kongjwi poured water into the jar. But the water leaked out of the hole. Drip, drip! Then a big toad crawled out. \"Don't worry, Kongjwi. I will block the hole!\" The toad sat right in the hole.", 3],
    ["두꺼비 덕분에 독에 물이 찰랑찰랑 가득 찼어요. “두꺼비야, 정말 고마워!” 그런데 새어머니가 또 일을 시켰어요. “벼 한 섬을 다 찧어 놓고 오너라.” 콩쥐는 커다란 벼 자루를 보고 한숨을 푹 쉬었어요.", "jar", "Thanks to the toad, the jar was full of water. \"Thank you so much, Toad!\" But the stepmother gave her more work. \"Husk this whole sack of rice.\" Kongjwi looked at the big sack and sighed.", 4],
    ["그때 하늘에서 참새 떼가 짹짹 날아왔어요. 참새들은 멍석 위의 벼를 콕콕 쪼았어요. 눈 깜짝할 사이에 껍질이 다 벗겨졌어요. 콩쥐는 두 손을 모으고 활짝 웃었어요. “참새들아, 고마워!”", "bird", "Then a flock of sparrows flew down. Tweet, tweet! They pecked at the rice. Peck, peck, peck! In a blink, all the rice was husked. Kongjwi smiled a big smile. \"Thank you, little sparrows!\"", 5],
    ["이번에는 하늘에서 선녀님이 사뿐히 내려왔어요. 선녀님은 고운 한복과 꽃신을 건네주었어요. “콩쥐야, 이걸 입고 잔치에 다녀오렴.” 콩쥐의 눈이 반짝반짝 빛났어요. “고맙습니다, 선녀님!”", "kshoe", "Then a fairy floated down from the sky. She gave Kongjwi a pretty hanbok and flower shoes. \"Kongjwi, wear these to the party.\" Kongjwi's eyes sparkled. \"Thank you, fairy!\"", 6],
    ["콩쥐는 고운 옷을 입고 잔치에 갔어요. 냇물의 징검다리를 콩콩 건너는데 원님의 가마가 다가왔어요. 콩쥐는 깜짝 놀라 서두르다가 꽃신 한 짝을 물에 퐁당 빠뜨렸어요. “어머, 내 꽃신!” 꽃신은 물살을 따라 둥실둥실 떠내려갔어요.", "palanquin", "Kongjwi went to the party in her pretty clothes. She hopped across the stepping stones. Then the magistrate and his men came near. Kongjwi was startled and dropped a shoe. Plop! \"Oh no, my shoe!\" The shoe floated down the stream.", 7],
    ["원님이 냇가에서 꽃신을 주웠어요. “이렇게 고운 꽃신의 주인을 찾아라!” 팥쥐가 먼저 달려와 발을 쑥 넣었어요. “낑낑, 안 들어가!” 팥쥐의 발은 꽃신보다 훨씬 컸어요.", "magistrate", "The magistrate found the shoe in the stream. \"Find the owner of this pretty shoe!\" Patjwi ran up and pushed her foot in. \"Ugh! It won't fit!\" Her foot was much too big.", 8],
    ["마지막으로 콩쥐가 꽃신을 신어 보았어요. 꽃신이 쏙, 발에 꼭 맞았어요! 원님이 환하게 웃었어요. “바로 이 아가씨였군요.” 콩쥐는 원님과 결혼해 오래오래 행복하게 살았어요.", "kongjwi2", "At last, Kongjwi tried on the shoe. It slid right on. It fit perfectly! The magistrate smiled brightly. \"It was you!\" Kongjwi married the magistrate and lived happily ever after.", 9]
  ], quiz: [
    { q: "밑 빠진 독의 구멍을 막아 준 동물은?", opts: ["toad", "fish", "cat"], a: "toad", pic: true },
    { q: "콩쥐가 냇가에 떨어뜨린 것은?", opts: ["kshoe", "slipper", "sock"], a: "kshoe", pic: true },
    { q: "벼를 다 까 준 친구들은?", opts: ["참새들", "토끼들", "물고기들"], a: "참새들" }
  ] },
  { k: "jara", cat: "korea", title: "토끼와 자라", en: "The Rabbit and the Turtle", pages: [
    ["옛날 옛날 깊은 바닷속 용궁에 용왕님이 살았어요. 어느 날 용왕님이 큰 병에 걸려 끙끙 앓아누웠어요. 이마에는 차가운 수건을 올려놓았어요. 바닷속 의사가 말했어요. “토끼의 간을 먹어야 나으실 수 있어요.” 자라가 용왕님 곁에서 걱정스럽게 바라보았어요.", "dragonking", "Once upon a time, the Dragon King lived in a palace under the sea. One day, he got very sick. He lay in bed with a cold towel on his head. The sea doctor said, \"Only a rabbit's liver can make you well.\" The turtle looked at the king with worry.", 0],
    ["“용왕님, 제가 토끼를 데려오겠습니다!” 충성스러운 자라가 앞으로 나섰어요. 자라는 네 발로 헤엄을 치며 위로 위로 올라갔어요. 보글보글 물거품이 피어올랐어요. 저 멀리 육지가 보이기 시작했어요.", "turtle", "\"My king, I will bring a rabbit!\" said the loyal turtle. He swam up, up, up. Bubble, bubble went the water. Soon he could see the land far away.", 1],
    ["자라는 산 아래에서 토끼를 만났어요. “토끼님, 안녕하세요? 용궁 구경 가지 않으실래요?” “용궁? 거기가 어딘데?” “맛있는 음식도 실컷 먹고, 멋진 선물도 많이 준대요.” 토끼는 귀를 쫑긋 세웠어요.", "bunny", "The turtle met a rabbit near a mountain. \"Hello, Rabbit! Would you like to visit the Sea Palace?\" \"The Sea Palace? Where is that?\" \"You can eat yummy food and get lots of presents.\" The rabbit perked up his ears.", 2],
    ["토끼는 신이 나서 자라 등에 폴짝 올라탔어요. “꽉 잡으세요!” 둘은 깊은 바닷속으로 쑥쑥 내려갔어요. 알록달록 물고기들이 반갑게 꼬리를 흔들었어요. 저 멀리 반짝이는 용궁이 보였어요.", "turtle", "The rabbit happily hopped onto the turtle's back. \"Hold on tight!\" Down, down, down they went into the sea. Colorful fish waved their tails. Soon they saw the shining Sea Palace.", 3],
    ["용왕님이 토끼를 보고 손가락으로 가리켰어요. “토끼야, 잘 왔다. 내 병을 고치려면 네 간이 필요하단다.” “네? 제 간이요?” 토끼는 깜짝 놀라 귀가 쫑긋 섰어요. 맛있는 음식 이야기는 꾀였던 거예요.", "dragonking", "The Dragon King pointed at the rabbit. \"Welcome, Rabbit. I need your liver to get well.\" \"What? My liver?\" The rabbit's ears shot straight up. The yummy food was just a trick!", 4],
    ["토끼는 잠깐 생각하다가 좋은 꾀를 냈어요. “아이고, 용왕님! 제 간은 너무 귀해서요.” “산속 바위 밑에 꼭꼭 숨겨 두고 왔지 뭐예요. 얼른 가서 가져올게요!” 용왕님은 고개를 끄덕였어요. “그래, 빨리 다녀오너라.”", "rock", "The rabbit thought for a moment. Then he had a clever idea. \"Oh, my king! My liver is very special.\" \"I hid it under a rock in the mountains. I will go and get it!\" The king nodded. \"Then go quickly.\"", 5],
    ["자라는 토끼를 등에 태우고 다시 육지로 헤엄쳤어요. 토끼는 등 위에서 몰래 히죽 웃었어요. “히히, 내 꾀가 통했어!” 둘은 햇살이 비치는 바다 위로 쑥쑥 올라갔어요. 자라는 아무것도 모르고 열심히 헤엄쳤어요.", "turtle", "The turtle swam back to land with the rabbit on his back. The rabbit grinned to himself. \"Hee hee, my trick worked!\" Up, up they went toward the sunlight. The turtle did not know and kept swimming.", 6],
    ["모래밭에 닿자마자 토끼가 폴짝 뛰어내렸어요. “자라야, 간을 빼놓고 다니는 동물이 어디 있니?” 자라는 깜짝 놀라 눈만 끔뻑였어요. “속았구나!” 토끼는 깡충깡충 뛰며 소리쳤어요. “나 잡아 봐라!”", "bunny", "As soon as they reached the beach, the rabbit jumped off. \"Turtle, who leaves their liver at home?\" The turtle just blinked in surprise. \"You tricked me!\" The rabbit hopped away and shouted, \"Catch me if you can!\"", 7],
    ["토끼는 깡충깡충 숲속으로 달아났어요. 자라는 바다로 돌아가며 한숨을 푹 쉬었어요. 토끼는 뒤를 돌아보며 손을 흔들었어요. “자라야, 잘 가!” 꾀 많은 토끼는 지혜로 위험을 벗어났답니다.", "tree", "The rabbit hopped away into the forest. The turtle went back to the sea with a big sigh. The rabbit looked back and waved. \"Bye-bye, Turtle!\" The clever rabbit used his head to stay safe.", 8]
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
