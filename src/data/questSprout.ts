/**
 * 🌱 78단계: 새싹 섬 다섯 곳 이야기(무지개 마을 · 냠냠 숲 · 반짝 바닷가 · 안전 마을 · 새싹 성)
 * 한 곳에 네 편 — 만나기 → 단서(문제 3) → 놀이 → 해결(문제 3) → 선물
 */
import { R, sh } from "../core/util";
import { mix, nums, rep, listen, GAE, SET, type Actor, type Card, type Part, type Quest, type Shape, type Step } from "./questKit";
import type { Subj } from "../quiz/types";

type P = Extract<Step, { k: "pick" }>;
/** 고르기 문제 짧게 쓰기 */
const ask = (part: Part, bg: string, s: Subj, t: string, say: string, ans: Card, no: Card[], hint: string, more: Partial<P> = {}): Step => ({ k: "pick", part, bg, s, t: "q:" + t, say, ...mix<Card>(ans, sh(no).slice(0, 2)), hint, ...more });
const num = (part: Part, bg: string, t: string, say: string, n: number, hint: string, show?: Card[]): Step => ({ k: "pick", part, bg, s: "m", t: "q:" + t, say, ...nums(n), hint, show });
const eng = (bg: string, en: string, pic: string | Card, no: (string | Card)[], hint: string): Step => { const c = (x: string | Card): Card => (typeof x === "string" ? { pic: x } : x); return ask(3, bg, "e", "en", "영어로 불러요. 잘 듣고 골라요.", c(pic), no.map(c), hint, { en }); };
const tell = (bg: string, say: string, cast: Actor[], more: object = {}): Step => ({ k: "tell", part: 0, bg, say, cast, ...more });
const end = (bg: string, say: string, cast: Actor[], more: object = {}): Step => ({ k: "tell", part: 4, bg, end: true, say, cast, ...more });
const word = (part: Part, bg: string, w: string, say: string, hint: string): Step => ({ k: "order", part, bg, s: "h", t: "q:word", say, opts: sh([...w].map((txt, i) => ({ txt, n: i + 1 }))), seq: [...w].map((_, i) => i + 1), hint });
const line = (part: Part, bg: string, s: Subj, t: string, say: string, l: Card[], hint: string): Step => ({ k: "order", part, bg, s, t: "q:" + t, say, opts: sh(l.map((c, i) => ({ ...c, n: i + 1 }))), seq: l.map((_, i) => i + 1), hint });
const T = (txt: string): Card => ({ txt }), I = (pic: string, txt?: string): Card => (txt ? { pic, txt } : { pic });
const C = { red: "#e5483f", orange: "#ff9a3c", yellow: "#ffd23f", green: "#4fb35a", blue: "#3f8ee8", navy: "#3a4fa8", purple: "#9a5cc9", pink: "#ff9fc0" };
const c = (k: keyof typeof C): Card => ({ col: C[k] });
const S = (shape: Shape, col: keyof typeof C = "blue"): Card => ({ shape, col: C[col] });

// ───────── 🌈 무지개 마을 ─────────
const RAINBOW: Quest = {
  intro: "먹구름이 마을의 색을 몽땅 가져갔어요",
  ep: [
    { icon: "🍓", name: "사라진 빨강", gift: "빨간색이 돌아왔어요", make: () => {
      const a = R(2, 4), b = R(2, 3);
      return [
        tell("gray", "앗! 마을의 색이 몽땅 사라졌어요.", [["cat-sad", 34, 5, 46, "sad"], ["nuri-look", 80, 4, 32]]),
        tell("gray", "“먹구름이 내 물감을 가져갔어요. 야옹!”", [["cat-sad", 28, 4, 42, "sad"], ["cloud-guilty", 72, 48, 40, "hop"], ["nuri", 82, 3, 28]], { snd: "cat" }),
        listen("cat", "꼬마 화가가 불러요. 고양이 소리는 어느 상자일까요?", 1, "gray", ["dog", "bird"]),
        ask(1, "gray", "s", "color", "딸기가 색을 잃었어요. 잘 익은 딸기는 무슨 색일까요?", c("red"), [c("blue"), c("green"), c("purple")], "새콤달콤 잘 익으면 사과와 같은 색이 돼요.", { show: [{ pic: "strawberry", gray: true }] }),
        ask(1, "gray", "h", "name", "물감 통에 이름을 붙여요. ‘빨강’을 찾아요.", T("빨강"), [T("파랑"), T("노랑"), T("빨래")], "첫 글자는 ‘빨’, 끝 글자는 ‘강’이에요.", { show: [I("paint-red")] }),
        { k: "find", part: 2, bg: "gray", bg2: ["color", .35], say: "빨간색 친구들을 모두 찾아 눌러요.", yes: ["strawberry", "apple", "cherry", "tomato"], no: ["banana", "lemon", "cucumber", "grapes"], hint: "딸기처럼 빨간 것을 찾아봐요.", done: "빨간색을 모두 찾았어요!" },
        num(3, "gray", "add", `빨간 물감이 ${GAE[a]} 통, 노란 물감이 ${GAE[b]} 통. 모두 몇 통일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("paint-red", a), T("+"), ...rep("paint-yellow", b)]),
        ask(3, "gray", "m", "pattern", "깃발 색이 차례로 되풀이돼요. 다음 색은 무엇일까요?", c("red"), [c("yellow"), c("blue")], "빨강, 빨강, 노랑이 되풀이돼요.", { show: [c("red"), c("red"), c("yellow"), c("red")] }),
        eng("gray", "red", c("red"), [c("blue"), c("yellow")], "딸기와 사과의 색이에요. 다시 들어 봐요."),
        end("gray", "“빨강이 돌아왔어요! 고마워요.” 고양이가 폴짝 뛰어요.", [["cat", 38, 6, 54, "joy"], ["nuri", 82, 4, 32, "hop2"], ["strawberry", 12, 3, 15, "hop"]], { bg2: ["color", .35], snd: "cat" })
      ];
    } },
    { icon: "🎨", name: "물감을 섞어요", gift: "새 물감이 세 가지나 생겼어요", make: () => {
      const n = R(5, 6), k = R(2, 3);
      return [
        tell("gray", "“색이 모자라요. 물감을 섞어 볼까요?”", [["cat-look", 34, 5, 46, "hop"], ["paint-red", 62, 3, 18], ["paint-yellow", 78, 3, 18], ["paint-blue", 92, 7, 18]], { bg2: ["color", .35] }),
        ask(1, "gray", "s", "mix", "빨간 물감에 하얀 물감을 섞으면 무슨 색이 될까요?", c("pink"), [c("blue"), c("green"), c("navy")], "빨강이 하양을 만나 연해져요.", { show: [I("paint-red"), T("+"), I("paint-white")], bg2: ["color", .35] }),
        ask(1, "gray", "h", "read", "카드를 읽고 맞는 색을 골라요.", c("yellow"), [c("green"), c("purple"), c("red")], "‘노’로 시작해요. 바나나 색이에요.", { show: [T("노란색")], bg2: ["color", .35] }),
        num(1, "gray", "sub", `물감 ${GAE[n]} 통 가운데 ${GAE[k]} 통을 썼어요. 몇 통 남았을까요?`, n - k, "흐려진 통은 다 쓴 통이에요. 남은 통을 세어 봐요.", Array.from({ length: n }, (_, i) => ({ pic: "paint-blue", off: i >= n - k }))),
        { k: "mix", part: 2, bg: "gray", bg2: ["color", .7], say: "물감 두 개를 골라 섞어서 똑같은 색을 만들어요.", todo: sh([{ col: C.orange, name: "주황색", of: [0, 1] }, { col: C.green, name: "초록색", of: [1, 2] }, { col: C.purple, name: "보라색", of: [0, 2] }]), hint: "다른 물감과 섞어 봐요.", done: "주황, 초록, 보라! 새 물감이 생겼어요." },
        line(3, "color", "m", "shade", "연한 파랑부터 진한 파랑까지 차례로 눌러요.", [{ col: "#bfe0fb" }, { col: "#62a8ec" }, { col: "#1f4f9e" }], "하늘처럼 연한 파랑이 맨 먼저예요."),
        ask(3, "color", "s", "mix", "노랑과 파랑을 섞으면 무슨 색이 될까요?", c("green"), [c("orange"), c("purple"), c("pink")], "나뭇잎과 풀잎의 색이에요.", { show: [I("paint-yellow"), T("+"), I("paint-blue")] }),
        eng("color", "green", c("green"), [c("red"), c("yellow")], "풀잎과 나뭇잎의 색이에요. 다시 들어 봐요."),
        end("gray", "슥슥 싹싹! 나무와 꽃에도 색이 돌아왔어요.", [["cat-paint", 36, 6, 52, "joy"], ["nuri", 80, 4, 32, "hop"]], { bg2: ["color", .75] })
      ];
    } },
    { icon: "🏠", name: "모양 지붕 고치기", gift: "마을 지붕을 모두 고쳤어요", make: () => {
      const n = R(3, 4), sh1 = sh<Card>([...Array.from({ length: n }, () => S("tri", "red")), ...Array.from({ length: 6 - n }, (_, i) => S(i % 2 ? "cir" : "sq", "blue"))]);
      return [
        tell("color", "쿵! 먹구름이 지나가며 지붕을 툭 건드렸어요.", [["cat-sad", 30, 4, 42, "sad"], ["cloud-grumpy", 70, 50, 42, "hop2"], ["nuri-look", 80, 3, 30]]),
        ask(1, "color", "m", "shape", "뾰족한 꼭짓점이 세 개인 모양은 어느 것일까요?", S("tri", "red"), [S("sq"), S("cir", "yellow"), S("half", "green")], "뾰족한 곳을 하나씩 짚으며 세어 봐요."),
        ask(1, "color", "h", "name", "‘지붕’이라고 쓴 이름표를 찾아요.", T("지붕"), [T("지갑"), T("기둥"), T("지도")], "끝 글자가 ‘붕’이에요."),
        ask(1, "color", "m", "shape", "네모 모양 물건은 어느 것일까요?", I("door"), [I("ball"), I("orange"), I("triangle")], "모서리가 네 개인 물건을 찾아봐요."),
        { k: "match", part: 2, bg: "color", say: "지붕 조각과 똑같은 모양의 자리를 찾아 맞춰요.", top: sh([S("tri", "red"), S("half", "yellow"), S("sq", "blue"), S("star", "orange")]), bot: sh<Card>((["tri", "half", "sq", "star"] as Shape[]).map((shape) => ({ shape, hole: true }))), hint: "모양을 다시 살펴봐요.", done: "딱 맞아요! 지붕을 모두 고쳤어요." },
        num(3, "color", "count", "창문 모양을 세어 봐요. 세모는 모두 몇 개일까요?", n, "세모만 하나씩 짚으며 세어 봐요.", sh1),
        ask(3, "color", "m", "pattern", "모양이 차례로 되풀이돼요. 다음 모양은 무엇일까요?", S("cir", "yellow"), [S("tri", "red"), S("sq")], "세모, 동그라미, 동그라미가 되풀이돼요.", { show: [S("tri", "red"), S("cir", "yellow"), S("cir", "yellow"), S("tri", "red"), S("cir", "yellow")] }),
        eng("color", "house", "house", ["tree", "ball"], "지붕과 문이 있는 곳이에요. 다시 들어 봐요."),
        end("color", "“우리 마을이 다시 알록달록해요!”", [["cat", 38, 6, 52, "joy"], ["nuri", 82, 4, 32, "hop2"]], { snd: "cat" })
      ];
    } },
    { icon: "🌈", name: "무지개 다리", gift: "일곱 빛깔 무지개가 떴어요", make: () => [
      tell("rainhill", "먹구름이 엉엉 울어요. 비가 주룩주룩 내려요.", [["cloud-cry", 50, 46, 52, "sad"], ["cat-look", 26, 3, 34], ["nuri", 78, 3, 32]], { snd: "rain" }),
      tell("rainhill", "“색이 너무 예뻐서 갖고 싶었어요. 미안해요.”", [["cloud-guilty", 48, 26, 62, "sad"], ["nuri", 84, 3, 28]]),
      listen("rain", "톡톡, 주룩주룩! 비 내리는 소리는 어느 상자일까요?", 1, "rainhill", ["knock", "bird"]),
      ask(1, "rainhill", "h", "heart", "미안해하는 먹구름에게 해 줄 따뜻한 말은 무엇일까요?", T("괜찮아"), [T("저리 가"), T("흥, 싫어")], "들으면 마음이 따뜻해지는 말이에요."),
      ask(1, "rainhill", "s", "rain", "무지개는 언제 볼 수 있을까요?", T("비 온 뒤 해가 날 때"), [T("깜깜한 밤"), T("눈이 올 때")], "물방울과 햇빛이 함께 있어야 해요."),
      { k: "arc", part: 2, bg: "rainhill", say: "무지개 색을 차례로 눌러 다리를 놓아요.", done: "빨주노초파남보! 무지개가 떴어요." },
      num(3, "rainhill", "count", "무지개 색은 모두 몇 가지일까요?", 7, "빨, 주, 노, 초, 파, 남, 보. 손가락을 꼽아 봐요.", (["red", "orange", "yellow", "green", "blue", "navy", "purple"] as (keyof typeof C)[]).map(c)),
      word(3, "rainhill", "무지개", "글자를 차례로 눌러 ‘무지개’를 만들어요.", "천천히 말해 봐요. 무, 지, 개."),
      eng("rainhill", "rainbow", "rainbow", ["sun", "cloud"], "비가 그치면 하늘에 뜨는 일곱 빛깔이에요."),
      end("rainhill", "먹구름이 하얀 구름이 되었어요. “이제 같이 색칠하자!”", [["cloud", 50, 24, 40, "joy"], ["cat", 22, 3, 38, "hop"], ["nuri", 78, 3, 36, "hop2"]], { rainbow: true, snd: "cat" })
    ] }
  ]
};

// ───────── 🍎 냠냠 숲 ─────────
const YUM: Quest = {
  intro: "과자만 먹던 아기 곰이 기운이 없어요",
  ep: [
    { icon: "🐻", name: "기운 없는 아기 곰", gift: "아기 곰이 힘을 냈어요", make: () => {
      const n = R(6, 8), a = R(3, 4);
      return [
        tell("forest", "아기 곰이 힘없이 서 있어요. “어질어질해요.”", [["bear-sad", 38, 5, 42, "sad"], ["nuri", 80, 4, 32]]),
        ask(1, "forest", "s", "food", "아기 곰은 과자만 먹었대요. 튼튼해지려면 무엇을 먹을까요?", I("broccoli", "브로콜리"), [I("donut", "도넛"), I("candy", "사탕"), I("lolly", "막대 사탕")], "초록색 채소가 몸을 튼튼하게 해 줘요."),
        ask(1, "forest", "h", "riddle", "수수께끼! 길쭉하고 노란 과일은 무엇일까요?", I("banana"), [I("lemon"), I("apple"), I("grapes")], "껍질을 쭉 벗겨 먹는 과일이에요."),
        ask(1, "forest", "h", "name", "‘포도’라고 쓴 이름표를 찾아요.", T("포도"), [T("파도"), T("포장"), T("포크")], "첫 글자는 ‘포’, 끝 글자는 ‘도’예요.", { show: [I("grapes")] }),
        { k: "find", part: 2, bg: "forest", say: "몸에 좋은 음식을 모두 찾아 눌러요.", yes: ["apple", "carrot", "grapes", "cucumber", "orange"], no: ["candy", "donut", "lolly"], hint: "달콤한 간식은 조금만 먹어요.", done: "몸에 좋은 음식을 모두 찾았어요!" },
        { k: "give", part: 3, s: "m", t: "q:give", bg: "forest", say: `아기 곰에게 사과를 ${GAE[n]} 개 담아 줘요.`, food: "apple", n, pool: 10, show: [I("bear")], hint: "하나씩 옮기며 소리 내어 세어 봐요." },
        ask(3, "forest", "m", "more", "사과와 바나나 가운데 무엇이 더 많을까요?", I("apple"), [I("banana"), T("똑같아요")], "하나씩 짝을 지어 봐요. 짝이 없는 쪽이 더 많아요.", { show: sh([...rep("apple", a + 1), ...rep("banana", a)]) }),
        eng("forest", "apple", "apple", ["banana", "grapes"], "빨갛고 아삭한 과일이에요. 다시 들어 봐요."),
        end("forest", "“아삭아삭, 맛있어요!” 아기 곰이 힘을 내요.", [["bear", 42, 6, 56, "joy"], ["apple", 12, 3, 18, "hop"], ["nuri", 84, 4, 28, "hop2"]])
      ];
    } },
    { icon: "🧺", name: "숲속 장보기", gift: "장바구니가 가득 찼어요", make: () => {
      const a = R(3, 4), b = R(2, 4);
      return [
        tell("forest", "“비빔밥을 만들래요!” 아기 곰과 장을 보러 가요.", [["bear", 38, 5, 50, "hop"], ["basket", 72, 2, 22], ["nuri", 86, 14, 26]]),
        ask(1, "forest", "s", "root", "땅속에서 자라는 채소는 무엇일까요?", I("carrot"), [I("apple"), I("grapes"), I("banana")], "우리가 먹는 주황색 부분은 뿌리예요."),
        ask(1, "forest", "h", "read", "장보기 쪽지를 읽고 알맞은 것을 골라요.", I("cucumber"), [I("carrot"), I("cornear"), I("broccoli")], "‘오’로 시작해요. 길쭉한 초록 채소예요.", { show: [T("오이")] }),
        ask(1, "forest", "s", "cold", "시원한 냉장고에 꼭 넣어야 하는 것은 무엇일까요?", I("milk", "우유"), [I("cookie", "과자"), I("candy", "사탕")], "따뜻한 곳에 두면 쉽게 상하는 마실 것이에요."),
        { k: "sort", part: 2, bg: "forest", say: "과일과 채소를 나누어 바구니에 담아요.", items: sh([{ pic: "apple", b: 0 }, { pic: "banana", b: 0 }, { pic: "grapes", b: 0 }, { pic: "carrot", b: 1 }, { pic: "cucumber", b: 1 }, { pic: "broccoli", b: 1 }]), bins: [{ txt: "과일", pic: "basket", col: "#ffb3a7" }, { txt: "채소", pic: "basket", col: "#a9dd93" }], hint: "다른 바구니에 담아 볼까요?", done: "과일과 채소를 모두 나누었어요!" },
        num(3, "kitchen", "add", `당근 ${GAE[a]} 개와 오이 ${GAE[b]} 개를 샀어요. 모두 몇 개일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("carrot", a), T("+"), ...rep("cucumber", b)]),
        num(3, "kitchen", "coin", "사과 하나에 동전 두 개예요. 사과 두 개는 동전 몇 개일까요?", 4, "사과마다 동전을 두 개씩 놓고 세어 봐요.", [I("apple"), I("coin"), I("coin"), I("apple"), I("coin"), I("coin")]),
        eng("kitchen", "banana", "banana", ["apple", "carrot"], "껍질을 벗겨 먹는 노란 과일이에요. 다시 들어 봐요."),
        end("kitchen", "부엌으로 돌아왔어요. “이제 맛있게 만들어 볼까요?”", [["bibim", 30, 6, 40], ["bear", 74, 12, 44, "joy"]])
      ];
    } },
    { icon: "🦷", name: "치카치카 대작전", gift: "이가 반짝반짝해졌어요", make: () => [
      tell("kitchen", "“아야, 이가 아파요.” 입속에 세균이 숨어 있대요.", [["bear-tooth", 40, 6, 52, "sad"], ["germ-a", 84, 40, 20, "hop"], ["germ-c", 14, 46, 18, "hop2"]]),
      listen("brush", "세균은 이 소리를 무서워해요. 이 닦는 소리는 어느 상자일까요?", 1, "kitchen", ["snore", "knock"]),
      ask(1, "kitchen", "s", "tooth", "많이 먹으면 이가 썩기 쉬운 음식은 무엇일까요?", I("candy", "사탕"), [I("carrot", "당근"), I("milk", "우유"), I("cucumber", "오이")], "달고 끈적끈적한 음식이에요."),
      ask(1, "kitchen", "s", "when", "이는 언제 닦으면 좋을까요?", T("밥을 먹은 뒤"), [T("놀이를 할 때"), T("밥을 먹기 바로 전")], "이에 음식이 남아 있을 때 닦아요."),
      { k: "rub", part: 2, bg: "kitchen", say: "장난꾸러기 세균을 손가락으로 쓱쓱 문질러 닦아요.", items: ["germ-a", "germ-b", "germ-c", "germ-a"], to: "germ-d", hits: 6, done: "치카치카! 세균이 모두 도망갔어요." },
      line(3, "kitchen", "s", "steps", "이 닦는 차례대로 눌러요.", [T("치약 짜기"), T("이 닦기"), T("물로 헹구기")], "칫솔에 치약을 짜는 것이 맨 먼저예요."),
      num(3, "kitchen", "day", "아침, 점심, 저녁에 한 번씩 닦아요. 하루에 몇 번 닦을까요?", 3, "아침, 점심, 저녁. 손가락을 하나씩 꼽아 봐요.", [T("아침"), T("점심"), T("저녁")]),
      ask(3, "kitchen", "h", "sound", "‘치카치카’는 무엇을 할 때 나는 소리일까요?", T("이를 닦을 때"), [T("문을 열 때"), T("잠을 잘 때")], "칫솔이 움직이는 소리를 떠올려 봐요."),
      end("kitchen", "“이제 안 아파요!” 아기 곰의 이가 반짝반짝 빛나요.", [["bear-brush", 44, 6, 58, "joy"], ["nuri", 84, 5, 28, "hop2"]], { snd: "brush" })
    ] },
    { icon: "🍽️", name: "냠냠 잔치", gift: "골고루 냠냠 잔치를 열었어요", make: () => {
      const k = R(2, 3), n = 6;
      return [
        tell("feast", "오늘은 냠냠 잔치 날! 그런데 식탁이 텅 비었어요.", [["bear", 34, 4, 44, "hop"], ["nuri-look", 80, 4, 32]]),
        ask(1, "feast", "s", "wash", "맛있는 음식을 먹기 전에 꼭 할 일은 무엇일까요?", I("soap", "손 씻기"), [I("ball", "공 던지기"), I("bed", "낮잠 자기")], "손에 묻은 세균을 없애요."),
        ask(1, "feast", "h", "read", "‘골고루 먹어요’라고 쓴 카드를 찾아요.", T("골고루 먹어요"), [T("혼자서 먹어요"), T("골고루 나눠요")], "앞의 말과 뒤의 말을 모두 읽어 봐요."),
        ask(1, "feast", "s", "dish", "밥에 여러 가지 채소를 넣고 쓱쓱 비벼 먹는 음식은 무엇일까요?", I("bibim"), [I("grill"), I("fruit"), I("soup")], "하얀 밥 위에 알록달록 채소와 달걀이 있어요."),
        { k: "match", part: 2, bg: "feast", say: "음식과 이름표를 짝지어 식탁에 차려요.", top: sh([I("bibim"), I("soup"), I("grill"), I("fruit")]), bot: sh([T("비빔밥"), T("국"), T("생선"), T("과일")]), hint: "이름표를 천천히 읽어 봐요.", done: "짠! 맛있는 식탁이 되었어요." },
        num(3, "feast", "need", `친구가 ${GAE[n]} 명 와요. 국은 ${GAE[n - k]} 그릇 있어요. 몇 그릇이 더 있어야 할까요?`, k, "빈자리를 하나씩 세어 봐요.", Array.from({ length: n }, (_, i) => ({ pic: "soup", off: i >= n - k }))),
        ask(3, "feast", "m", "pattern", "과일을 차례로 꽂아요. 다음 과일은 무엇일까요?", I("orange"), [I("apple"), I("grapes")], "사과, 귤, 귤이 되풀이돼요.", { show: ["apple", "orange", "orange", "apple", "orange"].map((x) => I(x)) }),
        eng("feast", "milk", "milk", ["egg", "apple"], "하얗고 고소한 마실 것이에요. 다시 들어 봐요."),
        end("feast", "냠냠! 친구들과 골고루 먹으니 더 맛있어요.", [["bear", 34, 20, 44, "joy"], ["cat", 72, 22, 34, "hop2"], ["bibim", 20, 2, 26], ["soup", 45, 1, 20], ["fruit", 66, 2, 24], ["nuri", 88, 3, 26, "hop"]])
      ];
    } }
  ]
};

// ───────── 🐬 반짝 바닷가 ─────────
/** 조개 피아노 */
const SHELLS = ["shell", "shell", "shell", "shell"];
const SEA: Quest = {
  intro: "아기 거북이 엄마를 잃었어요",
  ep: [
    { icon: "🐢", name: "길 잃은 아기 거북", gift: "아기 거북이 엄마를 만났어요", make: () => {
      const n = R(6, 7), k = R(2, 3);
      return [
        tell("beach", "모래밭에서 아기 거북이 훌쩍훌쩍 울고 있어요.", [["bturtle-sad", 40, 6, 44, "sad"], ["nuri", 80, 4, 32]]),
        listen("waves", "엄마는 바다에 있대요. 파도 소리는 어느 상자일까요?", 1, "beach", ["horn", "bird"]),
        ask(1, "beach", "s", "turtle", "등에 단단한 집을 지고 헤엄치는 친구는 누구일까요?", I("turtle"), [I("octopus"), I("whale"), I("starfish")], "느릿느릿 걷지만 바다에서는 빨라요."),
        ask(1, "beach", "h", "name", "‘거북’이라고 쓴 이름표를 찾아요.", T("거북"), [T("거미"), T("부엌"), T("거위")], "첫 글자는 ‘거’, 끝 글자는 ‘북’이에요.", { show: [I("bturtle")] }),
        { k: "trail", part: 2, bg: "beach", say: "하나부터 차례대로 조개를 눌러 바다로 가요!", who: "turtle", walker: "bturtle", mark: "shell", n: 9, done: "저기 엄마가 있어요! 찾았다!" },
        num(3, "beach", "sub", `조개 ${GAE[n]} 개 가운데 ${GAE[k]} 개를 친구에게 주었어요. 몇 개 남았을까요?`, n - k, "흐려진 조개는 친구에게 준 거예요.", Array.from({ length: n }, (_, i) => ({ pic: "shell", off: i >= n - k }))),
        line(3, "beach", "m", "size", "몸집이 작은 친구부터 차례로 눌러요.", [I("starfish"), I("turtle"), I("whale")], "가장 작은 친구가 맨 앞이에요."),
        eng("beach", "whale", "whale", ["turtle", "crab"], "물을 뿜는 커다란 바다 친구예요. 다시 들어 봐요."),
        end("under", "“엄마!” 엄마 거북이 아기를 꼭 안아 주었어요.", [["turtle", 38, 8, 54, "joy"], ["bturtle", 76, 6, 34, "hop"]], { snd: "waves" })
      ];
    } },
    { icon: "🐙", name: "문어와 숨바꼭질", gift: "바다 친구들을 모두 찾았어요", make: () => [
      tell("under", "“나랑 숨바꼭질하자!” 문어가 다리를 흔들어요.", [["octopus", 40, 8, 56, "hop"], ["bturtle", 82, 5, 28, "hop2"]]),
      num(1, "under", "legs", "문어 다리는 모두 몇 개일까요?", 8, "그림을 보며 다리를 하나씩 세어 봐요.", [I("octopus")]),
      ask(1, "under", "s", "walk", "옆으로 걷는 바다 친구는 누구일까요?", I("crab"), [I("turtle"), I("whale"), I("starfish")], "집게 손을 가진 친구예요."),
      ask(1, "under", "s", "gill", "물고기는 물속에서 무엇으로 숨을 쉴까요?", T("아가미"), [T("코"), T("꼬리"), T("지느러미")], "머리 옆에서 뻐끔뻐끔 움직여요.", { show: [I("fish")] }),
      { k: "hide", part: 2, bg: "under", say: "바다 친구 다섯이 숨었어요. 모두 찾아요.", baby: "bturtle", babies: ["bturtle", "crab", "starfish", "octopus", "whale"], props: ["coral", "weed", "rock", "shell", "weed", "coral"], snd: "pop", n: 5, done: "찾았다! 다섯 친구를 모두 찾았어요." },
      num(3, "under", "need", "친구 다섯 가운데 셋을 찾았어요. 몇 명을 더 찾아야 할까요?", 2, "흐려진 친구는 아직 숨어 있어요.", [I("crab"), I("starfish"), I("bturtle"), { pic: "octopus", off: true }, { pic: "whale", off: true }]),
      ask(3, "under", "h", "first", "‘고래’와 같은 소리로 시작하는 것은 무엇일까요?", I("cat", "고양이"), [I("dog", "강아지"), I("octopus", "문어"), I("bear", "곰")], "‘고’라고 소리 내어 말해 봐요.", { show: [I("whale", "고래")] }),
      eng("under", "crab", "crab", ["octopus", "fish"], "집게 손을 가진 빨간 친구예요. 다시 들어 봐요."),
      end("under", "“들켰다, 하하!” 바다 친구들이 모두 모였어요.", [["octopus", 34, 20, 44, "joy"], ["whale", 76, 30, 34, "hop2"], ["crab", 20, 3, 28, "hop"], ["starfish", 52, 3, 22, "hop2"], ["bturtle", 82, 4, 28, "hop"]])
    ] },
    { icon: "🐚", name: "조개 피아노", gift: "바닷속에 노래가 울려 퍼졌어요", make: () => [
      tell("under", "바닷속 음악회 날이에요. 그런데 피아노가 고장 났어요!", [["crab", 34, 6, 46, "hop"], ["shell", 74, 4, 30], ["starfish", 88, 30, 20, "hop2"]]),
      { k: "listen", part: 1, bg: "under", s: "a", t: "q:inst", say: "음악회에 북이 필요해요. 북소리는 어느 상자일까요?", ...mix<Card>({ ani: "inst:drum" }, [{ ani: "inst:triangle" }, { ani: "inst:recorder" }]), hint: "둥둥 쿵쿵 울리는 소리를 찾아봐요." },
      ask(1, "under", "a", "inst", "손에 들고 흔들면 찰찰 소리가 나는 악기는 무엇일까요?", I("tambourine"), [I("drum"), I("piano"), I("xylo")], "둘레에 작은 쇠붙이가 달려 있어요."),
      ask(1, "under", "h", "read", "‘조개 피아노’라고 쓴 초대장을 찾아요.", T("조개 피아노"), [T("조개 피리"), T("고래 피아노")], "앞의 말과 뒤의 말을 모두 읽어 봐요."),
      { k: "band", part: 2, bg: "under", say: "조개마다 다른 소리가 나요. 잘 듣고 똑같이 눌러요.", who: SHELLS, snds: ["note:piano:60", "note:piano:64", "note:piano:67", "note:piano:72"], names: ["도", "미", "솔", "높은 도"], done: "딩동댕! 멋진 연주예요." },
      ask(3, "under", "a", "scale", "도, 레, 미 다음에 오는 소리는 무엇일까요?", T("파"), [T("도"), T("시"), T("라")], "도레미 노래를 불러 봐요.", { show: [T("도"), T("레"), T("미"), T("?")] }),
      { k: "listen", part: 3, bg: "under", s: "a", t: "q:high", say: "가장 높은 소리는 어느 상자일까요?", ...mix<Card>({ ani: "note:piano:79" }, [{ ani: "note:piano:67" }, { ani: "note:piano:55" }]), hint: "하나씩 들으며 어느 소리가 더 높은지 견주어 봐요." },
      eng("under", "fish", "fish", ["crab", "turtle"], "지느러미로 헤엄치는 친구예요. 다시 들어 봐요."),
      end("under", "바다 친구들이 노래에 맞춰 춤을 춰요.", [["octopus", 30, 18, 42, "joy"], ["crab", 70, 5, 38, "hop"], ["starfish", 50, 2, 22, "hop2"], ["bturtle", 16, 3, 26, "hop2"], ["whale", 78, 38, 32, "hop"]], { inst: "mel:star:piano:1.6" })
    ] },
    { icon: "💦", name: "바다 대청소", gift: "바다가 다시 맑아졌어요", make: () => {
      const a = R(3, 5), b = R(2, 4);
      return [
        tell("dirty", "콜록콜록! 바다에 쓰레기가 떠다녀요.", [["turtle-sad", 38, 6, 50, "sad"], ["bottle", 76, 30, 14, "hop"], ["can", 88, 10, 15], ["bag", 66, 52, 20, "hop2"]]),
        ask(1, "dirty", "s", "trash", "바다에 있으면 안 되는 것은 무엇일까요?", I("bag"), [I("weed"), I("starfish"), I("coral")], "사람이 쓰고 버린 물건을 찾아봐요."),
        ask(1, "dirty", "h", "read", "팻말을 바르게 읽어요. ‘바다를 지켜요’는 어느 것일까요?", T("바다를 지켜요"), [T("바다를 지나요"), T("바위를 지켜요")], "첫 글자부터 끝 글자까지 천천히 읽어 봐요."),
        num(1, "dirty", "count", "플라스틱 병은 모두 몇 개일까요?", 3, "파란 뚜껑이 있는 병만 세어 봐요.", sh([...rep("bottle", 3), I("can"), I("glass"), I("bag")])),
        { k: "find", part: 2, bg: "dirty", bg2: ["under", 1], say: "쓰레기만 모두 찾아 치워요.", yes: ["bottle", "can", "bag", "glass", "bottle"], no: ["crab", "starfish", "shell", "bturtle"], hint: "바다 친구는 그대로 두어요.", done: "와! 바다가 다시 맑아졌어요." },
        { k: "sort", part: 3, bg: "beach", say: "주운 쓰레기를 나누어 버려요.", items: sh([{ pic: "bottle", b: 0 }, { pic: "can", b: 1 }, { pic: "glass", b: 2 }, { pic: "bottle", b: 0 }, { pic: "can", b: 1 }, { pic: "glass", b: 2 }]), bins: [{ txt: "플라스틱", col: "#8fc7f5" }, { txt: "캔", col: "#ffd36e" }, { txt: "유리", col: "#9be3a8" }], hint: "이름표를 읽고 다시 골라 봐요.", done: "나누어 버리기 끝! 다시 쓸 수 있어요." },
        num(3, "under", "add", `물고기 ${GAE[a]} 마리가 놀고 있는데 ${GAE[b]} 마리가 더 왔어요. 모두 몇 마리일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("fish", a), T("+"), ...rep("fish2", b)]),
        eng("under", "turtle", "turtle", ["whale", "fish"], "단단한 등딱지가 있는 친구예요. 다시 들어 봐요."),
        end("under", "“고마워요, 바다 지킴이!” 모두 신나게 헤엄쳐요.", [["turtle", 32, 14, 46, "joy"], ["whale", 76, 34, 36, "hop"], ["octopus", 74, 4, 34, "hop2"], ["crab", 44, 1, 24, "hop"], ["bturtle", 12, 3, 24, "hop2"]], { snd: "waves" })
      ];
    } }
  ]
};

// ───────── 🚦 안전 마을 ─────────
const SAFE: Quest = {
  intro: "신호등이 고장 나서 마을이 깜짝 놀랐어요",
  ep: [
    { icon: "🚦", name: "고장 난 신호등", gift: "신호등이 다시 반짝여요", make: () => [
      tell("street", "빵빵! 신호등이 꺼져서 모두 깜짝 놀랐어요.", [["dog-sad", 34, 4, 42, "sad"], ["light-off", 72, 12, 24], ["nuri", 88, 3, 24]], { snd: "horn" }),
      listen("horn", "자동차가 조심하라고 알려요. 자동차 경적 소리는 어느 상자일까요?", 1, "street", ["dog", "bird"]),
      ask(1, "street", "s", "red", "빨간불일 때는 어떻게 할까요?", I("dog-stop", "멈춰요"), [I("dog-go", "건너요"), I("nuri-joy", "춤춰요")], "강아지 대원이 손바닥을 보여 줘요.", { show: [I("light-red")] }),
      ask(1, "street", "s", "green", "신호등 맨 아래에 켜지는 불은 무슨 색일까요?", c("green"), [c("red"), c("yellow"), c("blue")], "길을 건너도 된다고 알려 주는 색이에요.", { show: [I("light-off")] }),
      { k: "light", part: 2, bg: "street", say: "초록불일 때만 ‘건너요’를 눌러요.", n: 4, hint: "초록불이 켜질 때까지 기다려요.", done: "안전하게 건넜어요!" },
      line(3, "street", "s", "cross", "길을 건너는 차례대로 눌러요.", [T("멈춰요"), T("양쪽을 살펴요"), T("손 들고 건너요")], "길 앞에서는 멈추는 것이 맨 먼저예요."),
      ask(3, "street", "h", "sign", "‘멈춤’이라고 쓴 표지판을 찾아요.", T("멈춤"), [T("춤추기"), T("멈칫"), T("낮잠")], "첫 글자는 ‘멈’, 끝 글자는 ‘춤’이에요."),
      eng("street", "car", "car", ["bus", "bike"], "바퀴가 네 개이고 부릉부릉 달려요. 다시 들어 봐요."),
      end("street", "“신호를 잘 지켜 줘서 고마워요. 멍멍!”", [["dog", 36, 5, 48, "joy"], ["light-green", 72, 12, 24, "hop2"], ["nuri", 90, 3, 24, "hop"]], { snd: "dog" })
    ] },
    { icon: "🎠", name: "안전하게 놀아요", gift: "모두 다치지 않고 놀았어요", make: () => {
      const fr = sh(["chick", "lamb", "bear", "cat", "bturtle"]), at = R(1, 3);
      return [
        tell("play", "놀이터에서 콩! “아야, 뛰다가 넘어졌어요.”", [["bear-tooth", 34, 5, 42, "sad"], ["dog-sad", 76, 4, 36]]),
        ask(1, "play", "s", "slide", "미끄럼틀은 어떻게 타야 할까요?", T("앉아서 타요"), [T("서서 타요"), T("거꾸로 올라가요")], "엉덩이를 붙이면 넘어지지 않아요."),
        ask(1, "play", "s", "helmet", "자전거를 탈 때 머리를 지켜 주는 것은 무엇일까요?", I("helmet"), [I("vest"), I("pads"), I("cap")], "딱딱해서 머리를 쿵 해도 지켜 줘요."),
        num(1, "play", "wait", "그네는 두 개, 친구는 다섯 명이에요. 몇 명이 기다려야 할까요?", 3, "두 명이 먼저 타면 남은 친구를 세어 봐요.", fr.map((p, i) => ({ pic: p, off: i < 2 }))),
        { k: "match", part: 2, bg: "play", say: "놀 때 꼭 필요한 안전 도구를 짝지어요.", top: sh([I("helmet"), I("vest"), I("pads")]), bot: sh([I("biker", "자전거"), I("swim", "물놀이"), I("skate", "스케이트")]), hint: "어디를 지켜 주는 도구일까요?", done: "이제 안전하게 놀 수 있어요!" },
        ask(3, "play", "h", "opp", "‘위험해요’와 반대인 말은 무엇일까요?", T("안전해요"), [T("무서워요"), T("재미있어요")], "다치지 않고 마음이 놓이는 말이에요."),
        ask(3, "play", "m", "place", `차례차례 줄을 서요. 맨 왼쪽부터 세면 ${["", "두", "세", "네"][at]} 번째는 누구일까요?`, I(fr[at]), sh(fr.filter((_, i) => i !== at)).map((x) => I(x)), "맨 왼쪽 친구가 첫 번째예요.", { show: fr.map((x) => I(x)) }),
        eng("play", "ball", "ball", ["bus", "tree"], "통통 튀는 동그란 장난감이에요. 다시 들어 봐요."),
        end("play", "차례를 지키니 더 재미있어요. 하하 호호!", [["dog", 36, 5, 44, "joy"], ["bear", 76, 4, 36, "hop"], ["chick", 56, 1, 15, "hop2"], ["nuri", 14, 3, 26, "hop2"]], { snd: "dog" })
      ];
    } },
    { icon: "🧯", name: "연기가 나요!", gift: "불이 꺼지고 모두 안전해요", make: () => {
      const a = R(2, 4), b = R(2, 3);
      return [
        tell("street", "킁킁, 타닥타닥! 어디선가 연기가 나요.", [["dog-sad", 38, 5, 46, "sad"], ["nuri-look", 80, 4, 32]], { snd: "fire" }),
        ask(1, "street", "s", "119", "불이 나면 몇 번으로 전화할까요?", T("119"), [T("112"), T("114"), T("100")], "소방차를 불러요. 일, 일, 구!"),
        listen("siren", "소방차가 달려와요. 사이렌 소리는 어느 상자일까요?", 1, "street", ["horn", "waves"]),
        ask(1, "street", "s", "smoke", "연기가 가득하면 어떻게 나가야 할까요?", T("몸을 낮춰요"), [T("높이 뛰어요"), T("숨어 있어요")], "연기는 위로 올라가서 아래쪽 공기가 더 깨끗해요."),
        { k: "trail", part: 2, bg: "street", say: "몸을 낮추고 하나부터 차례대로 밖으로 나가요!", who: "dog-go", walker: "nuri-look", mark: "paw", n: 9, done: "밖으로 나왔어요. 이제 안전해요!" },
        line(3, "street", "s", "steps", "불이 났을 때 할 일을 차례대로 눌러요.", [T("“불이야!” 외쳐요"), T("밖으로 나가요"), T("119에 전화해요")], "먼저 둘레 사람들에게 크게 알려요."),
        num(3, "street", "add", `소방차 ${GAE[a]} 대와 구급차 ${GAE[b]} 대가 왔어요. 모두 몇 대일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("firetruck", a), T("+"), ...rep("ambul", b)]),
        ask(3, "street", "s", "stairs", "불이 났을 때 쓰면 안 되는 것은 무엇일까요?", T("엘리베이터"), [T("계단"), T("비상구")], "전기가 끊기면 안에 갇힐 수 있어요."),
        end("street", "소방관이 불을 껐어요. “침착하게 잘했어요!”", [["dog", 36, 5, 48, "joy"], ["firetruck", 76, 10, 40], ["nuri", 82, 1, 24, "hop2"]], { snd: "siren" })
      ];
    } },
    { icon: "🎖️", name: "안전 대장 행진", gift: "안전 대장 배지를 받았어요", make: () => [
      tell("parade", "오늘은 안전 행진 날! 안전 대장을 뽑아요.", [["dog", 36, 5, 48, "hop"], ["nuri", 80, 4, 32, "hop2"]], { snd: "dog" }),
      ask(1, "parade", "s", "belt", "자동차를 타면 가장 먼저 무엇을 할까요?", T("안전띠를 매요"), [T("창밖으로 손을 내밀어요"), T("의자 위에 서요")], "‘찰칵’ 소리가 나는 띠예요."),
      ask(1, "parade", "s", "stranger", "모르는 어른이 사탕을 준다며 따라오래요. 어떻게 할까요?", T("“싫어요!” 하고 가족에게 알려요"), [T("사탕을 받고 따라가요"), T("아무에게도 말하지 않아요")], "모르는 사람은 따라가지 않아요."),
      ask(1, "parade", "h", "first", "‘안전’과 같은 소리로 시작하는 말은 무엇일까요?", T("안경"), [T("우산"), T("인형"), T("연필")], "‘안’이라고 소리 내어 말해 봐요."),
      { k: "band", part: 2, bg: "parade", say: "행진 음악이에요. 잘 듣고 똑같이 눌러요.", who: ["drum", "tambourine", "triangle", "castanets"], snds: ["hit:kung", "hit:chal", "hit:ching", "hit:ttak"], names: ["북", "탬버린", "트라이앵글", "캐스터네츠"], done: "쿵짝쿵짝! 신나는 행진이에요." },
      ask(3, "parade", "m", "pattern", "신호등 색 깃발이에요. 다음 깃발은 무슨 색일까요?", c("green"), [c("red"), c("yellow")], "빨강, 노랑, 초록이 되풀이돼요.", { show: [c("red"), c("yellow"), c("green"), c("red"), c("yellow")] }),
      line(3, "parade", "m", "sort", "작은 수부터 차례대로 눌러 줄을 세워요.", (() => { const a = R(2, 3); return [T(String(a)), T(String(a + 3)), T(String(a + 6))]; })(), "가장 작은 수가 맨 앞이에요."),
      eng("parade", "bus", "bus", ["car", "bike"], "여러 사람이 함께 타는 커다란 차예요. 다시 들어 봐요."),
      end("parade", "“오늘부터 우리 모두 안전 대장이에요!”", [["dog", 50, 14, 42, "joy"], ["nuri", 20, 3, 32, "hop"], ["cat", 82, 3, 30, "hop2"], ["bear", 80, 28, 28, "hop"], ["chick", 48, 1, 14, "hop2"]], { snd: "dog" })
    ] }
  ]
};

// ───────── 🏰 새싹 성 ─────────
const CASTLE: Quest = {
  intro: "잠든 새싹 왕을 깨우고 별 조각을 찾아요",
  ep: [
    { icon: "🗝️", name: "잠긴 성문", gift: "성문이 활짝 열렸어요", make: () => [
      tell("gate", "똑똑똑! 새싹 성에 왔는데 문이 꼭 잠겼어요.", [["nuri-look", 34, 5, 42], ["dog-sad", 78, 4, 34]], { snd: "knock" }),
      listen("knock", "문을 두드려 볼까요? 문 두드리는 소리는 어느 상자일까요?", 1, "gate", ["cat", "waves"]),
      ask(1, "gate", "h", "name", "‘열쇠’라고 쓴 상자를 찾아요.", T("열쇠"), [T("열매"), T("쇠못"), T("얼음")], "첫 글자는 ‘열’, 끝 글자는 ‘쇠’예요."),
      ask(1, "gate", "m", "shape", "손잡이가 세모 모양인 열쇠는 어느 것일까요?", I("key-tri"), [I("key-cir"), I("key-sq"), I("key-star")], "뾰족한 꼭짓점이 세 개예요."),
      { k: "match", part: 2, bg: "gate", say: "열쇠와 똑같은 모양의 구멍을 찾아 열어요.", top: sh([I("key-cir"), I("key-tri"), I("key-sq"), I("key-star")]), bot: sh<Card>((["cir", "tri", "sq", "star"] as Shape[]).map((shape) => ({ shape, hole: true }))), hint: "열쇠 손잡이 모양을 살펴봐요.", done: "찰칵! 성문이 열렸어요." },
      num(3, "gate", "seq2", "계단에 적힌 수예요. 빈 곳에 들어갈 수는 무엇일까요?", 6, "둘씩 커져요. 이, 사, 다음은 무엇일까요?", [{ n: 2 }, { n: 4 }, T("?"), { n: 8 }]),
      ask(3, "gate", "s", "mix", "무지개 마을에서 배웠어요. 빨강과 노랑을 섞으면 무슨 색일까요?", c("orange"), [c("green"), c("purple"), c("blue")], "귤과 당근의 색이에요.", { show: [I("paint-red"), T("+"), I("paint-yellow")] }),
      eng("gate", "door", "door", ["house", "ball"], "똑똑 두드리고 여는 것이에요. 다시 들어 봐요."),
      end("gate", "끼이익! 문이 열렸어요. 안으로 들어가 볼까요?", [["nuri", 36, 5, 44, "joy"], ["key-star", 66, 6, 20, "hop"], ["dog", 84, 4, 32, "hop2"]])
    ] },
    { icon: "😴", name: "잠꾸러기 새싹 왕", gift: "새싹 왕이 번쩍 눈을 떴어요", make: () => [
      tell("hall", "드르렁, 쿨쿨! 새싹 왕이 깊이 잠들었어요.", [["king-sleep", 48, 12, 50, "sad"], ["nuri-look", 86, 3, 28]], { snd: "snore" }),
      listen("snore", "왕은 어떤 소리를 낼까요? 코 고는 소리는 어느 상자일까요?", 1, "hall", ["alarm", "bird"]),
      ask(1, "hall", "s", "grow", "머리 위 새싹이 자라려면 무엇이 필요할까요?", I("drop", "물"), [I("candy", "사탕"), I("socks", "양말"), I("ball", "공")], "목마른 새싹에게 주는 거예요."),
      ask(1, "hall", "h", "read", "‘일어나세요’라고 쓴 편지를 찾아요.", T("일어나세요"), [T("일하세요"), T("앉으세요"), T("잘 자세요")], "첫 글자부터 천천히 읽어 봐요."),
      { k: "band", part: 2, bg: "hall", say: "친구들 소리로 왕을 깨워요. 잘 듣고 똑같이 눌러요.", who: ["hen", "cat", "dog", "cow"], done: "꼬끼오! 새싹 왕이 깨어났어요." },
      line(3, "hall", "s", "day", "아침부터 밤까지 하는 일을 차례대로 눌러요.", [T("아침밥 먹기"), T("낮에 놀기"), T("밤에 잠자기")], "해가 뜨면 가장 먼저 하는 일을 찾아봐요."),
      ask(3, "hall", "h", "greet", "잠에서 깬 왕에게 하는 바른 인사는 무엇일까요?", T("안녕히 주무셨어요?"), [T("안녕히 주무세요"), T("잘 먹겠습니다")], "아침에 어른께 하는 인사예요."),
      eng("hall", "king", "king", ["cat", "dog"], "머리에 왕관을 쓴 사람이에요. 다시 들어 봐요."),
      end("hall", "“하아암, 잘 잤다! 너희가 나를 깨워 주었구나.”", [["king-up", 46, 11, 54, "joy"], ["nuri", 86, 3, 30, "hop2"], ["chick", 14, 3, 18, "hop"]])
    ] },
    { icon: "🗼", name: "빙글빙글 탑", gift: "탑 꼭대기에 올라왔어요", make: () => {
      const n = R(5, 8);
      return [
        tell("hall", "“별 조각은 탑 꼭대기에 있단다.” 새싹 왕이 말했어요.", [["king", 42, 11, 52, "hop"], ["nuri", 86, 3, 30]]),
        ask(1, "hall", "s", "recycle", "바닷가에서 배웠어요. 빈 캔은 어디에 넣을까요?", T("캔 통"), [T("종이 통"), T("유리 통")], "반짝이는 쇠로 만든 물건이에요.", { show: [I("can")] }),
        ask(1, "hall", "s", "stop", "안전 마을에서 배웠어요. 멈추라고 알려 주는 불은 무엇일까요?", I("light-red"), [I("light-green"), I("light-yellow")], "맨 위에 켜지는 불이에요."),
        num(1, "hall", "between", "탑의 층수예요. 빈 곳에 들어갈 수는 무엇일까요?", n, "앞의 수보다 하나 더 큰 수예요.", [{ n: n - 1 }, T("?"), { n: n + 1 }]),
        { k: "trail", part: 2, bg: "tower", say: "둘씩 뛰어 세며 탑을 올라가요. 이, 사, 육, 팔!", who: "shard-off", walker: "nuri", by: 2, n: 9, done: "영차! 탑 꼭대기에 올라왔어요." },
        ask(3, "tower", "h", "opp", "‘높다’와 반대인 말은 무엇일까요?", T("낮다"), [T("넓다"), T("크다"), T("길다")], "탑은 높고, 작은 돌은 어떨까요?"),
        ask(3, "tower", "m", "big", "세 수 가운데 가장 큰 수는 무엇일까요?", { n: 12 }, [{ n: 9 }, { n: 7 }], "열보다 큰 수를 찾아봐요."),
        eng("tower", "tree", "tree", ["house", "ball"], "초록 잎이 달린 키 큰 식물이에요. 다시 들어 봐요."),
        end("tower", "바람이 시원해요! 저기 별 조각이 보여요.", [["nuri", 28, 4, 40, "joy"], ["king-wow", 78, 4, 36, "hop"], ["shard-off", 51, 38, 16]])
      ];
    } },
    { icon: "⭐", name: "첫 번째 별 조각", gift: "첫 번째 별 조각을 찾았어요", make: () => [
      tell("tower", "별 조각이 빛을 잃고 잠들어 있어요.", [["shard-off", 51, 38, 20], ["nuri-look", 24, 4, 38], ["king-wow", 80, 4, 36]]),
      ask(1, "tower", "s", "rainbow", "무지개의 맨 바깥쪽 색은 무엇일까요?", c("red"), [c("green"), c("blue"), c("yellow")], "빨주노초파남보! 맨 처음 색이에요."),
      ask(1, "tower", "s", "eight", "다리가 여덟 개인 바다 친구는 누구일까요?", I("octopus"), [I("crab"), I("bturtle"), I("starfish")], "숨바꼭질을 하자고 한 친구예요."),
      ask(1, "tower", "s", "food", "냠냠 숲에서 배웠어요. 몸을 튼튼하게 하는 음식은 무엇일까요?", I("bibim"), [I("donut"), I("lolly"), I("candy")], "여러 가지 채소가 골고루 들어 있어요."),
      { k: "rub", part: 2, bg: "tower", say: "별 조각을 손가락으로 쓱쓱 문질러 빛나게 해요.", items: ["shard-off"], to: "shard", hits: 22, done: "반짝! 별 조각이 빛나기 시작했어요." },
      num(3, "tower", "need", "별 조각은 여섯 개예요. 하나를 찾았어요. 몇 개를 더 찾아야 할까요?", 5, "아직 빛나지 않는 조각을 세어 봐요.", [I("shard"), ...rep("shard-off", 5)]),
      word(3, "tower", "탐험대", "글자를 차례로 눌러 ‘탐험대’를 만들어요.", "천천히 말해 봐요. 탐, 험, 대."),
      eng("tower", "star", "bigstar", ["sun", "cloud"], "밤하늘에서 반짝이는 것이에요. 다시 들어 봐요."),
      end("tower", "“고맙다, 탐험대!” 다음은 나침반 섬이에요.", [["king", 78, 20, 36, "hop"], ["shard", 50, 40, 24, "joy"], ["nuri", 50, 2, 34, "joy"], ["cat", 20, 20, 28, "hop2"], ["bear", 18, 1, 26, "hop"], ["dog", 82, 1, 26, "hop2"]])
    ] }
  ]
};

export const SPROUT: Record<number, Quest> = { 0: RAINBOW, 1: YUM, 3: SEA, 4: SAFE, 5: CASTLE };
