/**
 * 🎁 91단계: 놀이 상자의 문제 만들기 — 장난감(놀이)마다 쉬움 0 · 보통 1 · 어려움 2, 할 때마다 다른 문제
 * 말은 정해진 문장을 골라 쓰거나 이어 써서 모두 녹음할 수 있어요(tests/unit/playbox.test.ts)
 */
import { sh, rp } from "../core/util";
import { CHEER } from "./cheer";
import { HOUR } from "./questCompass";
import { ALL_QUESTS } from "./quests";
import type { Card, Shape, Step } from "./questKit";

type Lv = 0 | 1 | 2;
type Row = [string, string]; // 그림 이름 · 부르는 이름
const DONE = [...CHEER.box];
const base = (say: string, bg: string | string[]) => ({ part: 2 as const, say, bg: typeof bg === "string" ? bg : rp(bg), done: rp(DONE) });
const pick = <T,>(l: readonly T[], n: number) => sh([...l]).slice(0, n);
const PLAIN = ["color", "forest", "beach", "ht-bloom", "ck-day", "tw-street", "fr-spring", "ec-clean", "wd-field", "bd-field"];
/** 서로 다른 문제 n판 */
const times = (n: number, f: (i: number) => Step) => Array.from({ length: n }, (_, i) => f(i));

// ── 그림 낱말 ──
const FRUIT: Row[] = [["apple", "사과"], ["strawberry", "딸기"], ["banana", "바나나"], ["grapes", "포도"], ["cherry", "체리"], ["orange", "귤"], ["watermelon", "수박"], ["lemon", "레몬"]];
const VEG: Row[] = [["carrot", "당근"], ["cucumber", "오이"], ["broccoli", "브로콜리"], ["cornear", "옥수수"]];
const SNACK: Row[] = [["candy", "사탕"], ["donut", "도넛"], ["cookie", "과자"], ["icecream", "아이스크림"], ["pizza", "피자"]];
const PET: Row[] = [["cat", "고양이"], ["dog", "강아지"], ["cow", "소"], ["pig", "돼지"], ["hen", "닭"], ["rabbit", "토끼"], ["bear", "곰"], ["tiger", "호랑이"]];
const SEA: Row[] = [["whale", "고래"], ["octopus", "문어"], ["crab", "게"], ["fish", "물고기"], ["starfish", "불가사리"], ["bturtle", "거북이"]];
const RIDE: Row[] = [["car", "자동차"], ["bus", "버스"], ["bike", "자전거"], ["firetruck", "소방차"], ["ambul", "구급차"], ["plane", "비행기"], ["ship", "배"]];
const WEAR: Row[] = [["cap", "모자"], ["gloves", "장갑"], ["socks", "양말"], ["scarf", "목도리"]];
const MUSIC: Row[] = [["drum", "북"], ["piano", "피아노"], ["triangle", "트라이앵글"], ["tambourine", "탬버린"], ["xylo", "실로폰"], ["castanets", "캐스터네츠"]];
const SKY: Row[] = [["sun", "해"], ["cloud", "구름"], ["rainbow", "무지개"], ["plane", "비행기"], ["butterfly", "나비"]];
const THING: Row[] = [["house", "집"], ["bed", "침대"], ["ball", "공"], ["umbrella", "우산"], ["schoolbag", "가방"], ["ck-clock", "시계"]];
const ids = (l: Row[]) => l.map(([p]) => p);

// ── 찾기 ──
const FIND: [string, string[], string[]][][] = [
  [["과일을 모두 찾아 눌러요.", ids(FRUIT), ids([...PET, ...RIDE])], ["동물을 모두 찾아 눌러요.", ids(PET), ids([...FRUIT, ...THING])], ["타고 다니는 것을 모두 찾아 눌러요.", ids(RIDE), ids([...SNACK, ...PET])], ["몸에 입거나 쓰는 것을 모두 찾아 눌러요.", ids(WEAR), ids([...FRUIT, ...THING.slice(0, 3)])]],
  [["채소를 모두 찾아 눌러요.", ids(VEG), ids(FRUIT)], ["바다 친구를 모두 찾아 눌러요.", ids(SEA), ids(PET)], ["악기를 모두 찾아 눌러요.", ids(MUSIC), ["bell", "ball", "ck-clock", "cap", "cookie"]], ["빨간 과일과 채소를 모두 찾아 눌러요.", ["apple", "strawberry", "cherry", "tomato"], ["banana", "lemon", "cucumber", "grapes", "orange", "carrot"]], ["바퀴가 있는 것을 모두 찾아 눌러요.", ["car", "bus", "bike", "firetruck", "ambul"], ["ship", "house", "whale", "ball", "bed"]]],
  [["먹을 수 없는 것을 모두 찾아 눌러요.", ["ball", "socks", "umbrella", "cap", "ck-clock", "schoolbag"], ids([...FRUIT, ...SNACK])], ["동물이 아닌 것을 모두 찾아 눌러요.", ["tree", "car", "house", "umbrella", "apple", "sun"], ids([...PET, ...SEA])], ["하늘에서 볼 수 있는 것을 모두 찾아 눌러요.", ids(SKY), ["octopus", "carrot", "bed", "car", "socks", "whale"]], ["추운 날에 어울리는 것을 모두 찾아 눌러요.", ["gloves", "scarf", "snowman", "snowflake"], ["watermelon", "icecream", "swim", "flower-joy", "butterfly", "umbrella"]], ["과일도 채소도 아닌 것을 모두 찾아 눌러요.", ids(SNACK), ids([...FRUIT, ...VEG])]]
];
const find = (lv: Lv) => pick(FIND[lv], [2, 3, 3][lv]).map(([say, yes, no]): Step => ({ ...base(say, PLAIN), k: "find", yes: pick(yes, [3, 4, 4][lv]), no: pick(no, [3, 4, 5][lv]), hint: "말한 것과 어울리는지 다시 살펴봐요." }));

// ── 물감 섞기 ──
const MIX: [string, string, [number, number]][] = [["#ff9a3c", "주황색", [0, 1]], ["#9a5cc9", "보라색", [0, 2]], ["#4fb35a", "초록색", [1, 2]], ["#ff9fc0", "분홍색", [0, 3]], ["#fff0a6", "연노란색", [1, 3]], ["#9fd4f7", "하늘색", [2, 3]]];
const mixs = (lv: Lv): Step[] => { const l = lv === 0 ? sh(MIX.slice(0, 3)) : lv === 1 ? sh([...pick(MIX.slice(0, 3), 2), ...pick(MIX.slice(3), 2)]) : sh(MIX);
  return [{ ...base("물감 두 개를 섞어서 똑같은 색을 만들어요.", "color"), k: "mix", white: lv > 0, todo: l.map(([col, name, of]) => ({ col, name, of })), hint: "다른 물감과 섞어 봐요." }]; };

// ── 짝꿍 찾기 ──
const SHAPES: Shape[] = ["tri", "cir", "sq", "half", "star"], COLS = ["#3f8ee8", "#ff9a3c", "#ffd23f", "#e5483f", "#58b862"];
const REL: [string, string][] = [["job-doc", "pl-hosp"], ["job-fire", "pl-fire"], ["job-baker", "pl-bread"], ["job-police", "pl-police"], ["cow", "milk"], ["hen", "egg"], ["bug-egg", "butterfly"], ["seed-1", "seed-4"], ["cloud", "umbrella"], ["rabbit", "carrot"]];
const pairUp = (say: string, l: [Card, Card][], hint: string): Step => ({ ...base(say, PLAIN), k: "match", top: sh(l.map(([a], i) => ({ ...a, key: "k" + i }))), bot: sh(l.map(([, b], i) => ({ ...b, key: "k" + i }))), hint });
const MATCH: ((n: number) => Step)[][] = [
  [(n) => pairUp("똑같은 모양끼리 짝을 맞춰요.", pick(SHAPES, n).map((s, i) => [{ shape: s, col: COLS[i] }, { shape: s, hole: true }]), "모양을 다시 살펴봐요."), (n) => pairUp("그림자의 주인을 찾아 짝을 맞춰요.", pick(["apple", "car", "umbrella", "crab", "butterfly", "bike", "house", "whale", "key-star", "banana"], n).map((p) => [{ pic: p }, { pic: p, sil: true }]), "귀나 꼬리 같은 튀어나온 곳을 봐요.")],
  [(n) => pairUp("서로 어울리는 것끼리 짝을 맞춰요.", pick(REL, n).map(([a, b]) => [{ pic: a }, { pic: b }]), "무엇과 함께 있으면 좋을지 생각해 봐요."), (n) => pairUp("그림자의 주인을 찾아 짝을 맞춰요.", pick(rp([["cat", "dog", "rabbit", "bear", "pig", "cow"], ["whale", "fish", "bturtle", "octopus", "crab"], ["car", "bus", "firetruck", "ambul", "bike"]]), n).map((p) => [{ pic: p }, { pic: p, sil: true }]), "귀나 꼬리 같은 튀어나온 곳을 봐요."), (n) => pairUp("시계와 시각의 짝을 맞춰요.", pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], n).map((h) => [{ clk: [h, 0] }, { txt: h + "시" }]), "빨간 짧은바늘이 가리키는 수를 봐요.")],
  [(n) => pairUp("더해서 같은 수가 되는 짝을 맞춰요.", pick([3, 4, 5, 6, 7, 8, 9], n).map((t) => { const a = 1 + Math.floor(Math.random() * (t - 1)); return [{ txt: `${a}+${t - a}` }, { n: t }]; }), "손가락으로 더해 봐요."), (n) => pairUp("빼면 얼마인지 짝을 맞춰요.", pick([1, 2, 3, 4, 5, 6], n).map((t) => { const b = 1 + Math.floor(Math.random() * (9 - t)); return [{ txt: `${t + b}-${b}` }, { n: t }]; }), "손가락을 하나씩 접어 봐요."), (n) => pairUp("동전과 값의 짝을 맞춰요.", pick([[100, 100], [100, 50], [500], [500, 100], [100, 100, 100], [50]], n).map((w) => [{ won: w }, { txt: w.reduce((a, b) => a + b, 0) + "원" }]), "동전에 적힌 수를 더해 봐요."), (n) => pairUp("시계와 시각의 짝을 맞춰요.", pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11], n).map((h, i) => [{ clk: [h, i % 2 ? 30 : 0] }, { txt: i % 2 ? `${h}시 반` : `${h}시` }]), "긴바늘이 육에 있으면 반이에요.")]
];
const match = (lv: Lv) => { const f = sh(MATCH[lv]); return times([2, 3, 3][lv], (i) => f[i % f.length](lv ? 4 : 3)); };

// ── 나누기 ──
type Sort = [string, [string, string, string][], Row[][], string];
const SORT: Sort[][] = [
  [["과일과 동물을 나누어 담아요.", [["과일", "basket", "#ffb3a7"], ["동물", "house", "#a9dd93"]], [FRUIT, PET], "먹는 것인지 살아 움직이는지 봐요."], ["먹는 것과 타는 것을 나누어 담아요.", [["먹는 것", "basket", "#ffd9a8"], ["타는 것", "crate", "#a9cdf5"]], [[...SNACK, ...FRUIT.slice(0, 4)], RIDE], "입으로 먹을 수 있을까요?"], ["여름과 겨울에 어울리는 것을 나누어 담아요.", [["여름", "sun", "#ffe9a8"], ["겨울", "snowflake", "#d6ecff"]], [[["watermelon", "수박"], ["icecream", "아이스크림"], ["swim", "물놀이"]], [["snowman", "눈사람"], ["gloves", "장갑"], ["scarf", "목도리"]]], "더울 때일까요, 추울 때일까요?"]],
  [["과일과 채소를 나누어 담아요.", [["과일", "basket", "#ffb3a7"], ["채소", "basket", "#a9dd93"]], [FRUIT, VEG], "나무에 열리는지 밭에서 자라는지 떠올려 봐요."], ["땅과 바다와 하늘로 나누어 보내요.", [["땅", "tree", "#c5e8b0"], ["바다", "coral", "#a9cdf5"], ["하늘", "cloud", "#e3e9ff"]], [[["car", "자동차"], ["cow", "소"], ["bike", "자전거"], ["rabbit", "토끼"]], [["whale", "고래"], ["octopus", "문어"], ["ship", "배"], ["starfish", "불가사리"]], [["plane", "비행기"], ["butterfly", "나비"], ["rainbow", "무지개"], ["sun", "해"]]], "어디에서 볼 수 있는지 떠올려 봐요."], ["쓰레기를 나누어 알맞은 통에 넣어요.", [["종이", "bin-paper", "#a9cdf5"], ["플라스틱", "bin-plastic", "#ffe08a"], ["유리", "bin-glass", "#a9dd93"]], [[["letter", "편지"], ["paper", "종이"], ["book-red", "책"]], [["bottle", "플라스틱 병"], ["bottle", "플라스틱 병"]], [["glass", "유리병"], ["starjar", "유리병"]]], "무엇으로 만들었는지 살펴봐요."]],
  [["이름이 몇 글자인지 세어 나누어 담아요.", [["두 글자", "basket", "#ffd6e6"], ["세 글자", "basket", "#d9c9f7"]], [[["apple", "사과"], ["strawberry", "딸기"], ["cap", "모자"], ["bus", "버스"], ["butterfly", "나비"], ["cloud", "구름"], ["carrot", "당근"], ["whale", "고래"]], [["banana", "바나나"], ["car", "자동차"], ["cat", "고양이"], ["rainbow", "무지개"], ["plane", "비행기"], ["cornear", "옥수수"], ["tomato", "토마토"], ["dog", "강아지"]]], "손뼉을 치며 이름을 말해 봐요."], ["이름이 몇 글자인지 세어 나누어 담아요.", [["한 글자", "basket", "#ffe9a8"], ["두 글자", "basket", "#ffd6e6"], ["세 글자", "basket", "#d9c9f7"]], [[["house", "집"], ["ball", "공"], ["sun", "해"], ["bread", "빵"]], [["grapes", "포도"], ["socks", "양말"], ["pig", "돼지"], ["umbrella", "우산"]], [["bike", "자전거"], ["piano", "피아노"], ["tomato", "토마토"], ["scarf", "목도리"]]], "손뼉을 치며 이름을 말해 봐요."], ["첫소리가 같은 것끼리 나누어 담아요.", [["ㄱ", "crate", "#ffe08a"], ["ㅂ", "crate", "#a9cdf5"], ["ㅅ", "crate", "#a9dd93"]], [[["whale", "고래"], ["cloud", "구름"], ["cat", "고양이"], ["bear", "곰"]], [["bus", "버스"], ["plane", "비행기"], ["banana", "바나나"], ["drum", "북"]], [["apple", "사과"], ["watermelon", "수박"], ["firetruck", "소방차"], ["candy", "사탕"]]], "이름을 천천히 말하며 첫소리를 들어 봐요."]]
];
const sort = (lv: Lv) => pick(SORT[lv], 2).map(([say, bins, pool, hint]): Step => { const n = bins.length === 2 ? [3, 4, 4][lv] : [2, 2, 3][lv]; return { ...base(say, PLAIN), k: "sort", items: sh(pool.flatMap((l, b) => pick(l, n).map(([pic, txt]) => ({ pic, txt, b })))), bins: bins.map(([txt, pic, col]) => ({ txt, pic, col })), hint }; });

// ── 수 징검다리 ──
const TRAIL: [string, number[]][][] = [
  [["하나부터 차례대로 찾아 눌러요!", [1, 2, 3, 4, 5, 6, 7]], ["하나부터 차례대로 찾아 눌러요!", [1, 2, 3, 4, 5, 6, 7, 8, 9]]],
  [["둘씩 뛰어 세며 차례대로 눌러요!", [2, 4, 6, 8, 10, 12, 14, 16, 18]], ["아홉부터 거꾸로 세며 눌러요!", [9, 8, 7, 6, 5, 4, 3, 2, 1]], ["작은 수부터 차례대로 눌러요!", [11, 12, 13, 14, 15, 16, 17, 18, 19]]],
  [["다섯씩 뛰어 세며 차례대로 눌러요!", [5, 10, 15, 20, 25, 30, 35, 40, 45]], ["열씩 뛰어 세며 차례대로 눌러요!", [10, 20, 30, 40, 50, 60, 70, 80, 90]], ["셋씩 뛰어 세며 차례대로 눌러요!", [3, 6, 9, 12, 15, 18, 21, 24, 27]], ["스물부터 거꾸로 세며 눌러요!", [20, 19, 18, 17, 16, 15, 14, 13, 12]]]
];
const WALK: [string, string, string][] = [["turtle", "bturtle", "shell"], ["calf", "nuri", "print-cow"], ["dog-go", "nuri", "paw"]], WBG = ["beach", "path", "street"];
const trail = (lv: Lv) => { const t = lv ? sh(TRAIL[lv]) : TRAIL[0]; return times(2, (i): Step => { const w = Math.floor(Math.random() * 3), [who, walker, mark] = WALK[w], [say, nums] = t[i]; return { ...base(say, WBG[w]), k: "trail", who, walker, mark, nums, mess: true, n: nums.length }; }); };

const jump = (lv: Lv): Step[] => { const who = pick([["lamb", "hill"], ["duck", "bd-field"], ["calf", "hill"], ["rabbit", "bd-field"], ["monk", "sp-mars"], ["frog", "bd-field"]], 2); return times(lv ? 2 : 1, (i): Step => ({ ...base("울타리 앞에 오면 ‘폴짝!’을 눌러요.", who[i][1]), k: "jump", who: who[i][0], ms: [2300, 1650, 1200][lv] - i * 150, n: [4, 4, 5][lv] })); };

const BANDS: { bg: string; who: string[]; snds?: string[]; names?: string[] }[] = [
  { bg: "dusk", who: ["hen", "cow", "sheep", "pig"] }, { bg: "hall", who: ["hen", "cat", "dog", "cow"] },
  { bg: "under", who: ["shell", "shell", "shell", "shell"], snds: ["note:piano:60", "note:piano:64", "note:piano:67", "note:piano:72"], names: ["도", "미", "솔", "높은 도"] },
  { bg: "parade", who: ["drum", "tambourine", "triangle", "castanets"], snds: ["hit:kung", "hit:chal", "hit:ching", "hit:ttak"], names: ["북", "탬버린", "트라이앵글", "캐스터네츠"] },
  { bg: "ms-yard", who: ["janggu", "drum", "castanets", "triangle"], snds: ["hit:kung", "hit:ttak", "hit:jjak", "hit:ching"], names: ["쿵", "딱", "짝", "칭"] }];
const band = (lv: Lv): Step[] => { const b = rp(BANDS); return [{ ...base("소리를 잘 듣고 똑같이 눌러요.", b.bg), k: "band", who: b.who, snds: b.snds, names: b.names, len: [[2, 3], [2, 4], [3, 5]][lv] as [number, number] }]; };

const light = (lv: Lv): Step[] => [{ ...base("초록불일 때만 ‘건너요’를 눌러요.", rp(["street", "sc-road"])), k: "light", n: [4, 6, 8][lv], ms: [[2400, 3200, 1100], [1700, 1900, 800], [1100, 1150, 600]][lv] as [number, number, number], hint: "초록불이 켜질 때까지 기다려요." }];

// ── 카드 뒤집기 · 미로 · 시계 ──
const DECK: string[][] = [ids(FRUIT), ids(PET), [...ids(SEA), "coral", "shell"], [...ids(RIDE), "ufo"], ["flower-joy", "flower-sad", "flower-angry", "flower-scared", "butterfly", "maple", "ginkgo", "acorn"], ["gem-red", "gem-yellow", "gem-blue", "gem-green", "gem-purple", "bigstar", "gold", "wkey"], ["fd-tteok", "fd-song", "fd-yak", "bibim", "fd-sushi", "fd-pasta", "fd-taco", "pizza"]];
const pairs = (lv: Lv) => pick(DECK, lv ? 1 : 2).map((d, i): Step => ({ ...base("카드를 뒤집어서 똑같은 그림끼리 짝지어요.", PLAIN), k: "pairs", pics: pick(d, [i ? 6 : 4, 6, 8][lv]), hint: "어디에 있었는지 잘 기억해 봐요." }));

const MZ: [string, string, string, string][] = [["rabbit", "hedge", "ht-tree", "carrot"], ["mail-run", "pl-post", "tw-street", "letter"], ["deer-walk", "house", "fr-autumn", "acorn"], ["nuri", "fox", "cp-maze", "gem-green"], ["star", "sol-earth", "sk-space", "bigstar"]];
const maze = (lv: Lv) => pick(MZ, 2).map(([who, goal, bg, get]): Step => ({ ...base(lv ? "세 개를 모두 주워서 도착해요. 화살표를 눌러요." : "길을 찾아 도착해요. 화살표를 눌러요.", bg), k: "maze", who, goal, w: [4, 5, 6][lv], h: [4, 5, 6][lv], get: lv ? get : "" }));

const clk = (h: number, k: number) => ((h - 1 + k + 12) % 12) + 1;
/** 몇 시간 뒤 · 앞 */
const AGO: [number, string][] = [[1, "한 시간 뒤로"], [2, "두 시간 뒤로"], [3, "세 시간 뒤로"], [-1, "한 시간 전으로"], [-2, "두 시간 전으로"]];
const FROM = [2, 4, 5, 7, 8, 10];
const clock = (lv: Lv): Step[] => [{ ...base("숫자를 눌러 짧은바늘을 옮겨 시계를 맞춰요!", ["ck-day", "ck-room"]), k: "clock", hint: lv ? "짧은바늘을 한 칸씩 옮기며 세어 봐요." : "말한 시간과 같은 숫자를 눌러요.",
  todo: lv ? pick(FROM, lv + 3).map((h) => { const [k, t] = rp(lv === 1 ? [AGO[0], AGO[3]] : [AGO[1], AGO[2], AGO[4]]); return { h: clk(h, k), from: h, say: `지금은 ${HOUR[h]}예요. ${t} 맞춰요.` }; }) : pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 5).map((h) => ({ h, say: `시계를 ${HOUR[h]}에 맞춰요.` })) }];

// ── 별자리 · 잠그기 · 선반 · 끝말잇기 ──
const STAR: { pts: [number, number][]; more?: [number, number][] }[] = [
  { pts: [[14, 36], [30, 18], [70, 18], [86, 36], [50, 36], [50, 68], [20, 48]], more: [[6, 4], [4, 0]] }, // 돛단배
  { pts: [[50, 82], [60, 58], [84, 58], [65, 43], [72, 18], [50, 33], [28, 18], [35, 43], [16, 58], [40, 58]], more: [[9, 0]] }, // 별
  { pts: [[50, 78], [68, 72], [80, 56], [80, 36], [66, 20], [34, 20], [20, 36], [20, 56], [32, 72]], more: [[8, 0]] }, // 동그라미
  { pts: [[50, 20], [22, 44], [16, 62], [30, 76], [50, 62], [70, 76], [84, 62], [78, 44]], more: [[7, 0]] }, // 하트
  { pts: [[24, 16], [24, 50], [50, 80], [76, 50], [76, 16], [56, 16], [56, 36], [40, 36], [40, 16]], more: [[8, 0]] }, // 집
  { pts: [[14, 50], [34, 68], [62, 62], [86, 78], [80, 48], [86, 20], [62, 36], [34, 30]], more: [[7, 0]] } // 물고기
];
const stars = (lv: Lv) => { const by = lv === 0 ? [1, 1] : lv === 1 ? sh([1, 2]) : pick([3, 5, 10], 2), S: Record<number, string> = { 1: "수의 차례대로 별을 이어 그림을 그려요!", 2: "둘씩 뛰어 세며 별을 이어 그림을 그려요!", 3: "셋씩 뛰어 세며 별을 이어 그림을 그려요!", 5: "다섯씩 뛰어 세며 별을 이어 그림을 그려요!", 10: "열씩 뛰어 세며 별을 이어 그림을 그려요!" };
  return pick(STAR, 2).map((x, i): Step => ({ ...base(S[by[i]], ["sk-hill", "sk-space", "ob-hill"]), k: "stars", ...x, by: by[i] })); };

const OFF: [string, string, string, string, string][] = [["ec-clean", "tap-on", "tap-off", "물이 나오는 수도꼭지를 얼른 눌러 잠가요!", "물이 콸콸 나오는 것을 눌러요."], ["sm-town", "sm-phone-bad", "sm-phone", "이상한 메시지가 켜지면 얼른 눌러 닫아요!", "빨간 느낌표가 뜬 전화기를 눌러요."], ["rb-hall", "rb-bug", "rb-power", "벌레가 붙은 기계를 얼른 눌러 고쳐요!", "꼬물꼬물 보라색 벌레를 눌러요."], ["sp-base", "shoot", "cloud", "별똥별이 나타나면 얼른 눌러 소원을 빌어요!", "꼬리가 반짝이는 별을 눌러요."]];
const off = (lv: Lv) => pick(OFF, 2).map(([bg, on, of, say, hint]): Step => ({ ...base(say, bg), k: "off", on, off: of, n: [8, 11, 14][lv], ms: [1200, 800, 520][lv], hint }));

/** 선반 자리: 왼쪽 위부터 0(3 × 3) */
export const SPOTS = ["맨 위 왼쪽에 놓아요.", "맨 위 한가운데에 놓아요.", "맨 위 오른쪽에 놓아요.", "가운데 줄 왼쪽에 놓아요.", "한가운데에 놓아요.", "가운데 줄 오른쪽에 놓아요.", "맨 아래 왼쪽에 놓아요.", "맨 아래 한가운데에 놓아요.", "맨 아래 오른쪽에 놓아요."];
const place = (lv: Lv) => times(2, (): Step => { const h = lv ? 3 : 2, at = pick(Array.from({ length: h * 3 }, (_, i) => i), [3, 4, 6][lv]), pics = pick(rp([["cry-pink", "cry-yellow", "cry-blue", "cry-green", "cry-purple", "gem-red"], ids(PET).slice(0, 6), ids(FRUIT).slice(0, 6), ids(SEA), [...ids(THING)]]), at.length);
  return { ...base("말하는 자리를 잘 듣고 놓아요.", ["pz-cave", "lb-hall", "ho-room", "ms-hall"]), k: "place", w: 3, h, todo: at.map((a, i) => ({ pic: pics[i], at: a, say: SPOTS[h === 2 && a > 2 ? a + 3 : a] })), hint: "위와 아래, 왼쪽과 오른쪽을 다시 살펴봐요." }; });

export const WORDS = "사과 과자 과일 자전거 자동차 자두 거북이 거미 거울 이불 이사 이마 불고기 불꽃 기차 기린 기러기 차표 표지판 판다 다리미 다람쥐 미역 미끄럼틀 도토리 도시락 도마뱀 리본 리코더 나무 나비 나팔 나라 무지개 무당벌레 개나리 개미 개구리 비누 비행기 비둘기 누나 누룽지 지우개 지구 지도 지갑 구두 구름 구급차 두부 두더지 부채 부엉이 채소 소나무 소방차 소풍 풍선 선물 선생님 선인장 물고기 물개 고구마 고래 고양이 고추 마늘 마이크 모자 모기 가위 가지 가방 방울 방패 라디오 라면 오리 오이 오징어 어부 어깨 피아노 노래 노루 토끼 토마토 토성 장미 장화 장갑 화분 화가 가수 수박 수저 수영 저울 저금통 통나무 우산 우유 유리창 창문 문어 포도 공룡 공원 원숭이 사자 사다리 사탕 주사위 주전자 전화기 의자 치마 치약 약국 국자 국수".split(" ");
const last = (w: string) => w[w.length - 1];
/** 끝말이 이어지는 낱말 줄(len + 1개) */
function train(len: number): string[] {
  for (;;) { const l = [rp(WORDS)]; while (l.length <= len) { const nx = WORDS.filter((w) => w[0] === last(l[l.length - 1]) && !l.includes(w)); if (!nx.length) break; l.push(rp(nx)); } if (l.length > len) return l; }
}
const chain = (lv: Lv) => times([1, 2, 2][lv], (): Step => { const l = train([4, 4, 6][lv]);
  return { ...base("끝 글자로 시작하는 낱말을 골라 기차를 이어요.", ["lb-hall", "ws-hall"]), k: "chain", first: l[0], hint: "앞 낱말의 마지막 글자를 봐요.",
    todo: l.slice(1).map((ans, i) => { const c = last(l[i]), no = WORDS.filter((w) => w[0] !== c && !l.includes(w)), hard = no.filter((w) => w.includes(c) || w.includes(last(ans)) || w[0] === l[i][0]); return { ans, no: lv === 2 && hard.length > 1 ? pick(hard, 2) : pick(no, 2) }; }) }; });

// ── 기억 · 동전 · 로봇 ──
const memo = (lv: Lv) => times(2, (): Step => { const all = lv === 2 ? rp([ids([...FRUIT, ...VEG]), ids([...PET, ...SEA]).slice(0, 12), ids([...RIDE, ...THING])]) : [rp(FRUIT), rp(PET), rp(SEA), rp(RIDE), rp(WEAR), rp(MUSIC), rp(THING), rp(SNACK)].map(([p]) => p), l = pick([...new Set(all)], [6, 8, 10][lv]), n = [3, 4, 5][lv];
  return { ...base("잘 보고 기억했다가 모두 찾아요!", PLAIN), k: "memo", pics: l.slice(0, n), no: l.slice(n), hint: "아까 본 그림을 천천히 떠올려 봐요." }; });

const BAEK = ["", "백", "이백", "삼백", "사백", "오백", "육백", "칠백", "팔백", "구백"];
export const wonSay = (w: number) => `값은 ${BAEK[Math.floor(w / 100)]}${w % 100 ? "오십" : ""} 원이에요.`;
const pay = (lv: Lv): Step[] => [{ ...base("동전을 눌러 값에 딱 맞게 내요!", "mk-shop"), k: "pay", hint: lv ? "오백 원을 먼저 내고 나머지를 더해 봐요." : "백 원을 하나씩 더해 봐요. 백, 이백, 삼백!",
  todo: pick(lv === 0 ? [100, 200, 300, 400, 500] : lv === 1 ? [500, 600, 700, 800, 900, 150, 250] : [350, 450, 550, 650, 750, 850, 950], [3, 3, 4][lv]).map((won, i) => ({ won, pic: pick(["candy", "apple", "cookie", "milk", "bread", "ball", "socks", "cap", "banana", "icecream"], 10)[i], say: wonSay(won) })) }];

const MOVE = (c: number, d: number, w: number, h: number, wall: number[]) => { const x = (c % w) + [0, 1, 0, -1][d], y = Math.floor(c / w) + [-1, 0, 1, 0][d]; return x < 0 || y < 0 || x >= w || y >= h || wall.includes(y * w + x) ? -1 : y * w + x; };
/** 가장 짧은 길(갈 수 없으면 99) */
export function far(w: number, h: number, at: number, to: number, wall: number[]) { const D = new Map([[at, 0]]), q = [at]; while (q.length) { const c = q.shift()!; for (const d of [0, 1, 2, 3]) { const n = MOVE(c, d, w, h, wall); if (n >= 0 && !D.has(n)) { D.set(n, D.get(c)! + 1); q.push(n); } } } return D.get(to) ?? 99; }
/** 칸 · 돌 수 · 길이가 정해진 새 길. 돌 때문에 곧장 가지 못하는 길도 나와요 */
function road(w: number, h: number, stones: number, lo: number, hi: number) {
  for (;;) { const c = sh(Array.from({ length: w * h }, (_, i) => i)), [at, to] = c, wall = c.slice(2, 2 + stones), n = far(w, h, at, to, wall); if (n >= lo && n <= hi) return { w, h, at, to, wall }; }
}
/** 세 번 되풀이하면 도착하는 길: 구석에서 맞은편 구석으로(명령 두 개) */
function loop3() { const [at, to, a, b] = rp([[12, 3, 0, 1], [0, 15, 2, 1], [15, 0, 0, 3], [3, 12, 2, 3]]), [x, y] = sh([a, b]), way = new Set([at]); let c = at; for (let i = 0; i < 6; i++) { c = MOVE(c, i % 2 ? y : x, 4, 4, []); way.add(c); } return { w: 4, h: 4, at, to, wall: pick(Array.from({ length: 16 }, (_, i) => i).filter((i) => !way.has(i)), 4) }; }
const BOT: [string, string, string][] = [["bolt", "rb-gift", "rb-yard"], ["ufo", "fuel", "cs-ship"], ["em-red", "lantern", "lv-cold"]];
const code = (lv: Lv): Step[] => { const [who, goal, bg] = rp(BOT), one: Step = { ...base("화살표를 차례로 넣고 출발! 돌을 피해 가요.", bg), k: "code", who, goal, hint: "돌이 없는 길을 손가락으로 먼저 따라가 봐요.", todo: lv === 0 ? [road(3, 3, 0, 2, 3), road(3, 3, 1, 3, 4)] : lv === 1 ? [road(4, 3, 2, 3, 4), road(4, 4, 3, 4, 5)] : [road(4, 4, 4, 5, 6), road(4, 4, 5, 6, 8)] };
  return lv < 2 ? [one] : [one, { ...base("넣은 명령을 세 번 되풀이해요. 짧게 넣어 봐요!", bg), k: "code", who, goal, slots: 3, loop: 3, hint: "한 번에 어디까지 가면 될지 생각해 봐요.", todo: [loop3()] }]; };

// ── 저울 · 수수께끼 · 묶어 세기 · 실험 · 그림자 · 영어 ──
const CNT = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉"];
export const heavy = (n: number) => `추 ${CNT[n]} 개만큼 무거워요!`;
const scale = (lv: Lv): Step[] => { const r = [[1, 2, 3, 4], [3, 4, 5, 6], [5, 6, 7, 8, 9]][lv], pics = pick(["apple", "watermelon", "ball", "schoolbag", "milk", "jar-full", "gold", "rduck", "ko-vase"], 4); return [{ ...base("저울이 똑같아질 때까지 추를 올려요!", "dt-room"), k: "scale", todo: pick(r, [2, 3, 4][lv]).map((n, i) => ({ pic: pics[i], n, say: heavy(n) })), hint: "내려간 쪽이 더 무거워요. 가벼운 쪽에 더 올려요." }]; };

/** 수수께끼에 나오는 그림의 성질: 맞음 1 · 헷갈려서 쓰지 않음 ?(없으면 아님) */
const TRAIT: Record<string, Record<string, 1 | "?">> = {
  apple: { food: 1, red: 1 }, strawberry: { food: 1, red: 1 }, tomato: { food: 1, red: 1 }, banana: { food: 1 }, carrot: { food: 1 }, cookie: { food: 1 },
  whale: { live: 1, sea: 1 }, octopus: { live: 1, sea: 1, red: "?", food: "?" }, crab: { live: 1, sea: 1, red: 1, food: "?" }, cat: { live: 1 }, dog: { live: 1 }, rabbit: { live: 1 }, butterfly: { live: 1, fly: 1 }, owl: { live: 1, fly: 1, red: "?" },
  car: { wheel: 1 }, bus: { wheel: 1 }, bike: { wheel: 1 }, firetruck: { wheel: 1, red: "?" }, plane: { fly: 1, wheel: "?" },
  cap: { wear: 1 }, gloves: { wear: 1 }, socks: { wear: 1 }, scarf: { wear: 1, red: "?" }, drum: { music: 1, red: "?" }, piano: { music: 1 }, triangle: { music: 1 }
};
export const CLUE: Record<string, [string, string]> = {
  food: ["숨은 그림은 음식이에요.", "숨은 그림은 음식이 아니에요."], live: ["숨은 그림은 살아 있는 동물이에요.", "숨은 그림은 동물이 아니에요."], sea: ["숨은 그림은 바닷속에 살아요.", "숨은 그림은 바닷속에 살지 않아요."], fly: ["숨은 그림은 하늘을 날아요.", "숨은 그림은 하늘을 날지 못해요."],
  wheel: ["숨은 그림은 바퀴로 굴러가요.", "숨은 그림은 바퀴가 없어요."], wear: ["숨은 그림은 몸에 입거나 쓰는 거예요.", "숨은 그림은 몸에 입거나 쓰는 것이 아니에요."], music: ["숨은 그림은 악기예요.", "숨은 그림은 악기가 아니에요."], red: ["숨은 그림은 빨간색이에요.", "숨은 그림은 빨간색이 아니에요."]
};
/** 단서를 차례로 들으면 하나만 남아요(단서마다 적어도 하나씩 빠져요). 어려움은 '아니에요' 단서가 많아요 */
export function riddle(n: number, clues: number, neg: boolean): Step {
  for (let t = 0; ; t++) {
    const who = pick(Object.keys(TRAIT), n), ans = who[0]; let left = [...who]; const todo: { say: string; out: string[] }[] = [];
    for (const k of sh(Object.keys(CLUE))) {
      if (todo.length >= clues || left.length < 2) break;
      if (left.some((w) => TRAIT[w][k] === "?")) continue;
      const yes = !!TRAIT[ans][k]; if (t < 4000 && (neg ? yes && todo.length < clues - 1 : !yes && todo.length < 1)) continue;
      const out = left.filter((w) => !!TRAIT[w][k] !== yes); if (!out.length || (left.length - out.length < 2 && todo.length < clues - 1)) continue;
      todo.push({ say: CLUE[k][yes ? 0 : 1], out }); left = left.filter((w) => !out.includes(w));
    }
    if (left.length === 1 && todo.length === clues) return { ...base("단서를 듣고 아닌 그림을 눌러 빼요!", ["dt-room", "dt-yard"]), k: "clue", who: sh(who), todo, hint: "단서와 다른 그림을 눌러요." };
  }
}
const clue = (lv: Lv) => times([2, 2, 3][lv], () => riddle(lv ? 6 : 4, lv === 2 ? 3 : 2, lv === 2));

const BAGS: [string, string, string, string][] = [["onestar", "starbag", "ob-dome", "별을 눌러 열 개씩 주머니에 담아요!"], ["gold", "goldbag", "mn-cave", "금덩이를 눌러 열 개씩 자루에 담아요!"]];
const tens = (lv: Lv) => pick(BAGS, lv ? 1 : 2).map(([pic, bag, bg, say]): Step => ({ ...base(say, bg), k: "tens", pic, bag, n: rp([[12, 13, 14, 15, 16], [21, 23, 24, 25, 26, 27], [31, 32, 34, 35, 36]][lv]), hint: "자루는 열씩, 낱개는 하나씩 세어 봐요." }));

type Lab = [string, string, boolean];
export const LAB: Record<"water" | "magnet", Lab[]> = {
  water: [["rduck", "고무 오리는", true], ["nail", "쇠못은", false], ["block", "나무토막은", true], ["rock", "돌멩이는", false], ["apple", "사과는", true], ["ball", "비치 볼은", true], ["gear", "쇠톱니바퀴는", false], ["leaf", "나뭇잎은", true], ["bottle", "빈 플라스틱 병은", true], ["coin1", "동전은", false], ["gold", "금덩이는", false], ["carrot", "당근은", false]],
  magnet: [["nail", "쇠못은", true], ["block", "나무토막은", false], ["gear", "쇠톱니바퀴는", true], ["rduck", "고무 오리는", false], ["leaf", "나뭇잎은", false], ["spring-coil", "쇠 용수철은", true], ["socks", "양말은", false], ["book-red", "책은", false], ["apple", "사과는", false], ["glass", "유리병은", false]]
};
export const labSay = (m: "water" | "magnet", n: string) => (m === "water" ? `${n} 물에 뜰까요, 가라앉을까요?` : `${n} 자석에 붙을까요?`);
const test = (lv: Lv) => sh(["water", "magnet"] as const).map((mode): Step => { const l = LAB[mode].slice(0, [5, 8, 12][lv]), n = [3, 4, 5][lv], y = pick(l.filter((x) => x[2]), Math.floor(n / 2)), no = pick(l.filter((x) => !x[2]), n - y.length); return { ...base(mode === "water" ? "물에 뜰지 가라앉을지 맞혀 봐요!" : "자석에 붙을지 안 붙을지 맞혀 봐요!", mode === "water" ? "la-yard" : "la-room"), k: "test", mode, items: sh([...y, ...no]).map(([pic, nm, ok]) => ({ pic, y: ok, say: labSay(mode, nm) })) }; });

const shadow = (lv: Lv): Step[] => { const n = [3, 4, 5][lv]; let l: number[]; do l = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 5)); while (l.some((x, i) => i && x === l[i - 1])); return [{ ...base("손전등을 옮겨 보라색 그림자와 똑같게 만들어요!", "la-room"), k: "shadow", pic: rp(["rduck", "apple", "cat", "car", "butterfly", "key-star", "umbrella"]), todo: l, hint: "손전등이 가까우면 그림자가 커져요." }]; };

type Talk = Extract<Step, { k: "talk" }>;
/** 이야기 모험에서 배운 영어 대화를 모두 모아 섞어요(녹음도 그대로) */
const TALK = () => { const M = new Map<string, Talk["todo"][number]>(); for (const q of Object.values(ALL_QUESTS)) for (const e of q.ep) for (const s of e.make()) if (s.k === "talk") for (const t of s.todo) M.set(t.en, t); return [...M.values()]; };
const talk = (lv: Lv): Step[] => { const l = TALK(), w = rp([["parr-talk", "en-plaza"], ["parr-listen", "en-cafe"], ["seal-ask", "ha-port"]]); return [{ ...base("영어를 잘 듣고 알맞은 대답을 골라요!", w[1]), k: "talk", who: w[0], todo: pick(l, [3, 5, 7][lv]) }]; };

// ── 나누기 · 자물쇠 · 조각 그림 ──
const SHARE: [number, number][][] = [[[6, 2], [8, 2], [4, 2], [6, 3]], [[9, 3], [12, 3], [10, 2]], [[15, 3], [12, 4], [16, 4], [18, 3]]];
const share = (lv: Lv) => pick(SHARE[lv], 2).map(([n, k]): Step => ({ ...base("친구를 눌러 모두 똑같이 나눠 줘요!", ["ob-dome", "ht-bloom", "forest"]), k: "share", pic: rp(["onestar", "strawberry", "cookie", "candy", "acorn", "fd-song"]), n, to: pick(["duck", "bear", "rabbit", "tiger", "cat", "mouse"], k), hint: "모두 같은 수를 가졌는지 세어 봐요." }));

/** 자물쇠 문제: 말 · 답 */
export const DIAL: [string, number][][] = [
  [["열 묶음 하나와 낱개 셋이에요.", 13], ["열 묶음 하나와 낱개 일곱이에요.", 17], ["열 묶음 둘이에요.", 20], ["열 묶음 둘과 낱개 하나예요.", 21], ["열 묶음 둘과 낱개 다섯이에요.", 25], ["열 묶음 셋과 낱개 둘이에요.", 32], ["열 묶음 넷과 낱개 넷이에요.", 44], ["열 묶음 다섯이에요.", 50]],
  [["열아홉보다 하나 큰 수예요.", 20], ["스물보다 하나 작은 수예요.", 19], ["스물아홉보다 하나 큰 수예요.", 30], ["서른보다 하나 작은 수예요.", 29], ["서른다섯보다 하나 큰 수예요.", 36], ["마흔보다 둘 큰 수예요.", 42], ["쉰보다 하나 작은 수예요.", 49], ["열보다 다섯 큰 수예요.", 15]],
  [["스물셋보다 열 큰 수예요.", 33], ["마흔다섯보다 열 큰 수예요.", 55], ["서른여섯보다 열 작은 수예요.", 26], ["쉰하나보다 열 작은 수예요.", 41], ["스물넷과 스물여섯 사이의 수예요.", 25], ["서른아홉과 마흔하나 사이의 수예요.", 40], ["예순보다 하나 작은 수예요.", 59], ["열둘 더하기 셋이에요.", 15], ["스물 더하기 스물이에요.", 40], ["열여덟 빼기 다섯이에요.", 13]]
];
const dial = (lv: Lv): Step[] => [{ ...base("문제를 풀어 숫자 자물쇠를 열어요!", ["ob-dome", "fi-gate"]), k: "dial", todo: pick(DIAL[lv], [3, 4, 4][lv]).map(([say, n]) => ({ say, n })), hint: "왼쪽은 열 묶음, 오른쪽은 낱개예요." }];

const SCENES = ["color", "feast", "party", "parade", "ck-day", "tw-street", "fr-autumn", "fr-winter", "ms-yard", "sk-hill", "wd-plaza", "mk-street", "sm-town", "rb-yard", "tl-wood", "en-plaza", "ho-yard", "sp-base", "ob-hill", "cs-home", "ha-port", "fi-light"];
const jig = (lv: Lv) => pick(SCENES, lv === 2 ? 1 : 2).map((pic, i): Step => { const [w, h] = lv === 0 ? [2, 2] : lv === 1 ? (i ? [2, 3] : [2, 2]) : [3, 3]; return { ...base("두 조각을 눌러 자리를 바꿔 그림을 맞춰요!", "fi-dark"), k: "jig", pic, full: true, w, h }; });

const MAKE: Record<string, (lv: Lv) => Step[]> = { find, mix: mixs, match, sort, trail, jump, band, light, pairs, maze, clock, stars, off, place, chain, memo, pay, code, scale, clue, tens, test, shadow, talk, share, dial, jig };
/** 장난감 하나의 한 판(이어서 하는 문제들) */
export const makeBox = (id: string, lv: number): Step[] => MAKE[id](Math.max(0, Math.min(2, lv)) as Lv);
/** 끝났을 때 누리가 하는 말(별 하나 · 둘 · 셋 · 황금 장난감) */
export const BOX_END = CHEER.boxEnd;
export const BOX_HELLO = "하고 싶은 놀이를 골라요!", BOX_LOCK = "이야기 모험을 하면 만날 수 있어요!";
