/**
 * 📚 그림책 읽기 이야기(12권) — 장면 그림(art/storybook)과 같은 친구들이 나와요
 * page: [한국어 문장, 크게 보여 줄 친구(toy 키), 같은 내용의 영어 문장]
 * quiz: 질문 · 보기(toy 키면 그림, 아니면 글) · 정답
 */
export interface StoryQ { q: string; opts: string[]; a: string; pic?: boolean }
export interface Story { k: string; title: string; en: string; pages: [string, string, string][]; quiz: StoryQ[] }

export const STORIES: Story[] = [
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
