/** 🔤 영어 1~5단계 수업(앵무새). 영어 말은 이미 녹음돼 있는 낱말 · 문장만 써요(시험이 확인해요) */
import { ABC, CMD, CVC, LEARN, QA, SAY, SEN, full } from "../../quiz/lveng";
import { _lvengH as HX } from "../../quiz/lvengH";
import { ECOL, EW } from "../../quiz/english";
import { letterSay, voiceParts } from "../../core/speech";
import { josa } from "../../core/hangul";
import { cards, drill, now, pic, picks, practice, row, tag, tiles, type LPage, type Lesson, type LS, type SayX } from "./kit";

const en = (t: string): SayX => ({ t, en: 1 });
const AZ = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], WORD: Record<string, [string, string]> = Object.fromEntries([...ABC].reverse().map((x) => [x[0].toUpperCase(), [x[2], x[1]]]));
// 말하는 낱말(letterSay)과 그림이 꼭 같아야 해요
Object.assign(WORD, { X: ["🦊", "fox"], J: ["🧥", "jacket"], K: ["🪁", "kite"], W: ["💧", "water"] });
/** 글자마다 만나는 낱말들: 이름과 함께 말하는 낱말 + 문제에 나오는 낱말 */
const MORE: Record<string, [string, string][]> = Object.fromEntries(AZ.map((c) => [c, [WORD[c], ...ABC.filter((x) => x[0].toUpperCase() === c && x[1] !== WORD[c][1]).map((x) => [x[2], x[1]] as [string, string])]]));
/** 이 글자부터 네 글자(끝에서는 W X Y Z) */
const four = (i: number) => { const k = Math.min(i, 22); return AZ.slice(k, k + 4); };
const abc = (L: string[], s: LS, n = 6) => `<div class="lzabc n${n}">${L.map((c, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}">${c}</button>`).join("")}</div>`;
const MIX: [string, string, string][] = [["b", "d", "배가 오른쪽이면 비, 왼쪽이면 디!"], ["p", "q", "동그라미 옆 막대가 왼쪽이면 피, 오른쪽이면 큐!"], ["m", "n", "언덕이 두 개면 엠, 하나면 엔!"], ["i", "j", "짧고 곧으면 아이, 아래가 구부러지면 제이!"]];
const e1: Lesson = {
  hello: "헬로! 나는 말하기 대장 앵무새예요. 알파벳 노래를 부르러 가요!", done: "알파벳 친구 스물여섯을 다 만났어요! 퀴즈로 가 볼까요?",
  pages: [
    { k: "az", icon: "🔠", name: "알파벳 친구 스물여섯", lines: ["영어 글자를 알파벳이라고 해요.", "에이부터 지까지, 모두 스물여섯 개예요!"], ask: "글자를 누르면 이름과 낱말이 나와요!", fig: (s) => (s.t >= 0 ? row(tiles(AZ[s.t] + AZ[s.t].toLowerCase()), ...MORE[AZ[s.t]].map((x, _, L) => `<div class="lzcol">${pic(x[0], L.length > 2 ? "" : "l")}${tag(x[1])}</div>`)) : "") + abc(AZ, s), taps: AZ.map((c) => [en(letterSay(c)), ...MORE[c].slice(1).map((x) => en(x[1]))]) },
    { k: "big", icon: "🐘", name: "큰 글자와 작은 글자", lines: ["알파벳은 큰 글자와 작은 글자가 짝꿍이에요.", "씨와 에스는 크기만 달라요. 에이와 지는 모양도 달라요!"], ask: "큰 글자를 누르면 작은 짝꿍이 나와요!",
      fig: (s) => { const L = ["A", "B", "D", "G", "R", "S"], c = L[now(s, [5, 0])]; return `<div class="lzvs"><div class="big">${tiles(c)}<b>엄마 글자</b></div><i>💞</i><div>${tiles(c.toLowerCase())}<b>아기 글자</b></div></div>` + abc(L, s); }, taps: ["A", "B", "D", "G", "R", "S"].map((c) => en(letterSay(c))) },
    { k: "mix", icon: "👀", name: "헷갈리는 쌍둥이 글자", lines: ["어떤 글자들은 쌍둥이처럼 닮았어요.", "막대가 어느 쪽에 있는지 잘 보면 알 수 있어요!"], ask: "쌍둥이를 눌러 비밀을 알아봐요!", fig: (s) => { const x = MIX[now(s, [0, 0])]; return `<div class="lzvs mix">${[0, 1].map((i) => `<div class="${s.n === i + 1 ? "on" : ""}">${tiles(x[i])}${s.n === i + 1 ? pic(WORD[x[i].toUpperCase()][0]) : ""}</div>`).join("<i>≠</i>")}</div>` + cards(MIX.map((m) => ["", `${m[0]} · ${m[1]}`] as const), s, { n: 4, cls: "ltr" }); }, taps: MIX.map((x) => [{ t: x[2], set: { n: 0 } }, { ...en(letterSay(x[0])), set: { n: 1 } }, { ...en(letterSay(x[1])), set: { n: 2 } }]) },
    { k: "order", icon: "🎵", name: "알파벳은 차례가 있어요", lines: ["알파벳은 늘 똑같은 차례로 줄을 서요.", "에이 다음은 비, 비 다음은 씨! 노래하면 금방 외워요."], ask: "글자를 누르면 네 글자를 차례로 불러 줘요!", fig: (s) => tiles(...four(Math.max(0, s.t))) + abc(AZ, s), taps: AZ.map((_, i) => en(four(i).join(", "))) },
    { k: "first", icon: "🍎", name: "낱말의 첫소리", lines: ["낱말은 첫 글자의 소리로 시작해요.", "앞에 어떤 글자가 숨어 있는지 들어 봐요!"], ask: "그림을 누르고 첫소리를 잘 들어요!", fig: (s) => { const L = ["B", "C", "D", "F", "P", "T"]; return (s.t >= 0 ? `<p class="lzq en"><b>${WORD[L[s.t]][1][0]}</b>${WORD[L[s.t]][1].slice(1)}</p>` : "") + cards(L.map((c) => [WORD[c][0], ""] as const), s); }, taps: ["B", "C", "D", "F", "P", "T"].map((c) => [en(WORD[c][1]), en(letterSay(c))]) },
    drill("wr", "✏️", "큰 글자 써 보기", practice("e", 1, "trace:eaup")),
    drill("wl", "🖍️", "작은 글자 써 보기", practice("e", 1, "trace:ealow")),
    drill("mt", "🔗", "큰 글자 작은 글자 짝꿍", practice("e", 1, "eacase"))
  ]
};

/** 문제에서 자주 만나는 낱말 묶음(LEARN)을 그림 · 뜻과 함께 */
const wl = (k: keyof typeof LEARN) => LEARN[k].map((w) => { const x = EW.find((y) => y[1] === w)!; return [x[0], x[1], x[2]] as [string, string, string]; });
const W: [string, string, string][][] = [wl("a"), wl("f"), [...wl("t"), ...wl("c")], [...wl("b"), ["🦶", "foot", "발"]], wl("o")];
const words = (k: number, icon: string, name: string, lines: string[]): LPage => ({ k: "w" + k, icon, name, lines, ask: "그림을 누르고 큰 소리로 따라 해요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${W[k][s.t][1]}</b><small>${W[k][s.t][2]}</small></p>` : "") + cards(W[k].map((x) => [x[0], x[1]] as const), s, { cls: "en" }), taps: W[k].map((x) => [en(x[1]), `${josa(x[2], "이에요/예요")}.`, en(x[1])]) });
const CKO: Record<string, string> = { red: "빨간색", blue: "파란색", yellow: "노란색", green: "초록색", pink: "분홍색", orange: "주황색", purple: "보라색", black: "검은색", white: "하얀색", brown: "갈색", gray: "회색" }, CO = ECOL.map((c) => [c[0], c[2], CKO[c[0]]] as const), N10 = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const BL: [string, string][] = CVC.filter((x) => !["ant", "egg"].includes(x[1])).map((x) => [x[1], x[0]]);
/** 탭으로 나뉜 카드: 탭을 고르면 설명을, 카드를 누르면 영어와 뜻을 들려줘요. [그림, 카드 글, 말할 영어, 뜻] */
type Tab = [string, string, [string, string, string, string?][]];
const tabs = (k: string, icon: string, name: string, lines: string[], ask: string, T: Tab[], n = 3): LPage => ({ k, icon, name, lines, ask,
  fig: (s) => { const L = T[s.a][2], x = s.n ? L[s.b] : null; return picks("f", T.map((t) => t[0]), s.a, "q" + T.length) + (x ? `<p class="lzq en"><b>${x[2]}</b>${x[3] ? `<small>${x[3]}</small>` : ""}</p>` : "") + cards(L.map((c) => [c[0], c[1]] as const), s, { n: x || L[0][0] ? n : 2, cls: "en sm", k: "g" }); },
  tap: (s, c, v) => { if (c === "f") { s.a = v; s.b = 0; s.n = 0; return T[v][1]; } s.b = v; s.n = 1; const x = T[s.a][2][v]; return [...voiceParts(x[2]).map(en), x[3] ?? ""]; } });
const OPP: [string, string, string][] = [["big", "small", "크다, 작다."], ["hot", "cold", "뜨겁다, 차갑다."], ["happy", "sad", "기쁘다, 슬프다."], ["fast", "slow", "빠르다, 느리다."], ["tall", "short", "키가 크다, 키가 작다."], ["up", "down", "위로, 아래로."], ["open", "close", "열다, 닫다."], ["in", "out", "안, 밖."], ["day", "night", "낮, 밤."], ["new", "old", "새것, 헌것."]];
const E2X: Tab[] = [
  ["반대말", "뜻이 거꾸로인 짝꿍 낱말이에요.", OPP.map(([a, b, k]) => ["", `${a} · ${b}`, `${a}, ${b}`, k])],
  ["끝소리", "끝소리가 똑같으면 노래처럼 들려요.", ["cat|hat", "dog|frog", "sun|run", "box|fox", "cake|lake", "star|car", "bee|tree", "pen|ten"].map((x) => { const [a, b] = x.split("|"); return ["", `${a} · ${b}`, `${a}, ${b}`]; })],
  ["요일", "일주일은 일곱 날이에요. 차례대로 불러 봐요.", HX.DAYS.map((d, i) => ["", d, d, `${"월화수목금토일"[i]}요일.`])]
];
const e2: Lesson = {
  hello: "내 가방에 영어 낱말이 가득 들었어요. 하나씩 꺼내 볼까요?", done: "낱말 가방이 꽉 찼어요! 퀴즈로 꺼내 봐요!",
  pages: [
    words(0, "🐶", "동물 친구들", ["영어 나라 동물원에 왔어요!", "내가 말하면 앵무새처럼 따라 해 봐요."]), words(1, "🍎", "맛있는 낱말", ["꼬르륵, 배가 고파요!", "먹고 싶은 것을 영어로 말해 볼까요?"]), words(2, "🚗", "탈것과 옷", ["부릉부릉! 탈것도 영어 이름이 있어요.", "내가 입은 옷도 영어로 불러 봐요."]), words(4, "🏠", "우리 집 물건", ["우리 집에도 영어 낱말이 숨어 있어요!", "하나씩 찾아서 이름을 불러 볼까요?"]), words(3, "👃", "내 몸 낱말", ["내 몸도 영어 이름이 있어요.", "그림을 누르고, 내 몸의 그곳을 짚어 봐요!"]),
    { k: "col", icon: "🎨", name: "알록달록 색깔", lines: ["내 깃털은 색깔이 참 많아요!", "색깔 이름을 영어로 불러 볼까요?"], ask: "물감을 톡 눌러 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${CO[s.t][0]}</b><small>${CO[s.t][2]}</small></p>` : "") + `<div class="lzg n4 sm">${CO.map((c, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}"><i class="lzdot" style="background:${c[1]}"></i><b>${c[0]}</b></button>`).join("")}</div>`, taps: CO.map((c) => [en(c[0]), `${josa(c[2], "이에요/예요")}.`]) },
    { k: "num", icon: "🔟", name: "숫자를 영어로", lines: ["원, 투, 쓰리! 숫자도 영어로 셀 수 있어요.", "하우 매니, 하고 물으면 몇 개인지 말해 줘요.", "둘부터는 낱말 끝에 에스가 꼬리처럼 붙어요!"], ask: "숫자를 눌러 함께 세어 봐요!", fig: (s) => (s.t >= 0 ? `<div class="lzmany sm">${[...Array(s.t + 1)].map(() => pic("⭐")).join("")}</div><p class="lzq en"><b>${N10[s.t]}</b> star${s.t ? "<b>s</b>" : ""}</p>` : "") + abc(N10.map((_, i) => String(i + 1)), s, 5), taps: N10.map((w, i) => [en(w), en(`${w} star${i ? "s" : ""}`)]) },
    { k: "spell", icon: "🧩", name: "소리를 모아 낱말로", lines: ["글자를 하나씩 이으면 낱말이 돼요.", "씨, 에이, 티! 모으면 캣!"], ask: "낱말을 눌러 글자를 모아 봐요!", fig: (s) => { const x = BL[now(s, [0, 0])]; return row(tiles(...x[0]), pic(x[1], "l")) + cards(BL.map((b) => ["", b[0]] as const), s, { n: 4, cls: "en" }); }, taps: BL.map((b) => en(b[0])) },
    tabs("plus", "🔥", "한 걸음 더: 낱말 놀이", ["낱말끼리도 짝꿍이 있어요!", "도전 문제를 풀기 전에 살짝 만나 볼까요?"], "위의 이름을 고르고 카드를 눌러 봐요!", E2X, 2),
    drill("mt", "🔗", "그림과 낱말 잇기", practice("e", 2, "ewmatch")),
    drill("wr", "✏️", "영어 낱말 써 보기", practice("e", 2, "trace:eword"))
  ]
};

const S = (k: string) => { const x = SEN.find((y) => full(y[1]) === k)!; if (!x) throw new Error(k); return x; };
const FR: [string, string, [string, string][]][] = [["I like", "나는 좋아해요", [["🍎", "I like apples."], ["🐶", "I like dogs."]]], ["I see", "나는 봐요", [["⭐", "I see a star."], ["🐦", "I see a bird."]]], ["I have", "나는 가지고 있어요", [["⚽", "I have a ball."], ["🪁", "I have a kite."]]], ["I can", "나는 할 수 있어요", [["🏊", "I can swim."], ["💃", "I can dance."]]], ["I am", "나는 이래요", [["😊", "I am happy."], ["😴", "I am sleepy."]]], ["This is", "이것은 이거예요", [["📖", "This is a book."], ["🎒", "This is my bag."]]]];
const PO: [string, string, string, string][] = [["cat-box-on", "on", "위", "The cat is on the box."], ["dog-table-under", "under", "아래", "The dog is under the table."], ["cat-box-in", "in", "안", "The cat is in the box."], ["cat-box-next", "next to", "옆", "The cat is next to the box."]];
const BEE = ["She is my mom.", "He is my dad.", "The lion is big.", "The mouse is small.", "The sun is hot.", "The banana is yellow."];
/** 빈칸을 채운 문장 */
const fill = (t: string, w: string) => t.replace("____", w);
const E3X: Tab[] = [
  ["am is are", "나는 앰, 하나는 이즈, 너와 여럿은 아를 써요.", ([["I", 0, "나는 기뻐요."], ["She", 1, "이분은 우리 엄마예요."], ["The cat", 4, "고양이는 작아요."], ["We", 2, "우리는 친구예요."], ["You", 5, "너는 내 친구야."], ["The dogs", 3, "강아지들은 커요."]] as [string, number, string][]).map(([w, i, k]) => [HX.BE[i][2], w, fill(HX.BE[i][0], HX.BE[i][1]), k])],
  ["and but or so", "앤드는 그리고, 벗은 하지만, 오어는 아니면, 소는 그래서예요.", [1, 2, 3, 4].map((i) => ["", HX.CONN[i][1], fill(HX.CONN[i][0], HX.CONN[i][1]), HX.CONN[i][2] + (/[?!.]$/.test(HX.CONN[i][2]) ? "" : ".")])],
  ["-ing", "끝에 아이엔지가 붙으면, 지금 하고 있다는 말이에요.", [["🏃", "running", "He is running.", "달리고 있어요."], ["🏊", "swimming", "She is swimming.", "수영하고 있어요."], ["😴", "sleeping", "He is sleeping.", "자고 있어요."], ["💃", "dancing", "She is dancing.", "춤추고 있어요."], ["📖", "reading", "He is reading.", "책을 읽고 있어요."], ["🎨", "drawing", "She is drawing.", "그림을 그리고 있어요."]]]
];
const e3: Lesson = {
  hello: "낱말이 줄을 서면 영어 문장이 돼요. 줄을 세워 볼까요?", done: "영어 문장을 술술 만들었어요! 퀴즈로 가요!",
  pages: [
    { k: "order", icon: "🚂", name: "영어는 순서가 달라요", lines: ["우리말은, 나는 사과를 좋아해요.", "영어는, 나는 좋아해요 사과를! 이렇게 말해요.", { ...en("I like apples."), set: { a: 1 } }], ask: "기차 칸을 눌러 뜻을 알아봐요!", fig: (s) => `<div class="lzsen"><span class="r">나는</span><span class="b">사과를</span><span class="g">좋아해요</span></div>` + (s.on > 0 || s.t >= 0 ? `<div class="lzsen en">${["I", "like", "apples."].map((w, i) => `<button data-g="t:${i}" class="${["r", "g", "b"][i]}${s.t === i ? " on" : ""}">${w}</button>`).join("")}</div>` : ""), taps: ["아이는 나라는 뜻이에요. 늘 큰 글자로 써요!", "라이크는 좋아한다는 뜻이에요.", "애플스는 사과들이에요. 문장 끝에는 점을 콕!"] },
    { k: "frame", icon: "🧱", name: "문장 틀에 쏙쏙", lines: ["앞머리를 알면 문장을 많이 만들 수 있어요.", "아이 라이크, 아이 씨, 아이 해브, 아이 캔! 틀은 그대로, 낱말만 바꿔요."], ask: "틀을 고르고 그림을 눌러 봐요!", fig: (s) => `<p class="lzq en"><b>${s.n ? FR[s.a][2][s.b][1] : FR[s.a][0] + " …"}</b><small>${s.n ? S(FR[s.a][2][s.b][1])[0] : FR[s.a][1]}</small></p>` + picks("f", FR.map((x) => x[0]), s.a, "q3") + cards(FR[s.a][2].map((x) => [x[0], ""] as const), s, { n: 2, k: "g" }), tap: (s, k, v) => { if (k === "f") { s.a = v; s.n = 0; return `${FR[v][1]}, 하고 말하는 틀이에요.`; } s.b = v; s.n = 1; const x = FR[s.a][2][v][1]; return [en(x), S(x)[0]]; } },
    { k: "an", icon: "☝️", name: "하나일 때 붙는 말", lines: ["하나를 말할 때는 앞에 어를 붙여요.", "애플처럼 아, 에, 이, 오, 우 소리로 시작하면 앤을 붙여요!"], ask: "그림을 눌러 무엇이 붙는지 봐요!", fig: (s) => { const L: [string, string, string][] = [["🐱", "a", "cat"], ["🍎", "an", "apple"], ["⚽", "a", "ball"], ["🥚", "an", "egg"]]; return (s.t >= 0 ? tiles(L[s.t][1], "+", L[s.t][2]) : row(tiles("a"), tiles("an"))) + cards(L.map((x) => [x[0], x[2]] as const), s, { n: 4, cls: "en sm" }); }, taps: ["캣은 크 소리로 시작해요. 어 캣!", "애플은 애 소리로 시작해요. 앤 애플!", "볼은 브 소리로 시작해요. 어 볼!", "에그는 에 소리로 시작해요. 앤 에그!"] },
    { k: "be", icon: "👩", name: "쉬 · 히 · 이즈", lines: ["여자 한 명은 쉬, 남자 한 명은 히라고 해요.", "이즈는 무엇이 어떤지 이어 주는 말이에요!"], ask: "그림을 눌러 문장을 들어 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${BEE[s.t]}</b><small>${S(BEE[s.t])[0]}</small></p>` : "") + cards(BEE.map((x) => [S(x)[3], x.split(" ").slice(0, -1).join(" ").replace(/ my$/, "") + " …"] as const), s, { cls: "en sm" }), taps: BEE.map((x) => [en(x), S(x)[0]]) },
    { k: "pos", icon: "📦", name: "어디에 있을까요?", lines: ["있는 곳을 말하는 작은 낱말이 있어요.", "위는 온, 아래는 언더, 안은 인, 옆은 넥스트 투!"], ask: "낱말을 눌러 봐요!", fig: (s) => { const x = PO[now(s, [0, 0])]; return `<img class="lzscene" src="art/qscene/pos-${x[0]}.webp" alt=""><p class="lzq en"><b>${x[1]}</b><small>${x[2]}</small></p>` + picks("t", PO.map((p) => p[1]), s.t, "q4"); }, taps: [["고양이가 상자 위에 있어요. 온!", en("The cat is on the box.")], ["강아지가 탁자 아래에 있어요. 언더!", en("The dog is under the table.")], ["고양이가 상자 안에 있어요. 인!", en("The cat is in the box.")], ["고양이가 상자 옆에 있어요. 넥스트 투!", en("The cat is next to the box.")]] },
    { k: "polite", icon: "🙏", name: "부탁하고 함께하는 말", lines: ["무엇을 해 달라고 할 때는 뒤에 플리즈를 붙여요.", "플리즈는 마법의 말이에요!"], ask: "그림을 누르고 따라 말해 봐요!", fig: (s) => { const L: [string, string][] = [["🚪", "Open the door, please."], ["🧼", "Wash your hands."], ["🧸", "Let's play together!"]]; return (s.t >= 0 ? `<p class="lzq en"><b>${L[s.t][1]}</b><small>${S(L[s.t][1])[0]}</small></p>` : "") + cards(L.map((x) => [x[0], ""] as const), s); }, taps: ["Open the door, please.", "Wash your hands.", "Let's play together!"].map((x) => [en(x), S(x)[0]]) },
    tabs("plus", "🔥", "한 걸음 더: 긴 문장", ["문장을 더 길고 멋지게 만드는 비법이에요!", "도전 문제를 풀기 전에 살짝 만나 볼까요?"], "위의 이름을 고르고 카드를 눌러 봐요!", E3X),
    drill("or", "🚃", "낱말로 문장 만들기", practice("e", 3, "esord")),
    drill("mt", "🔗", "뜻이 같은 문장 잇기", practice("e", 3, "esmatch"))
  ]
};

const say = (t: string) => { const x = SAY.find((y) => y[1] === t)!; return x; }, qa = (q: string) => QA.find((y) => y[0] === q)!;
const HI = ["Good morning!", "Thank you!", "I'm sorry.", "Goodbye!", "Good night!", "Happy birthday!"].map(say);
const KIND = ["Let's play!", "Water, please.", "Help me, please.", "Good job!", "Nice to meet you.", "Here you are."].map(say);
/** 짝꿍 대답 */
const RE = ["Thank you!", "I'm sorry.", "Goodbye!", "Let's play!", "Here you are.", "Nice to meet you."].map(qa);
const ASK = ["What's your name?", "What color is it?", "What time is it?", "What day is it?", "What do you want?", "What are you doing?", "Can you swim?", "Do you like ice cream?"].map(qa);
const E4X: Tab[] = [
  ["언제 · 왜", "웬은 언제, 와이는 왜라는 뜻이에요. 왜냐하면은 비코즈!", [["🎂", "When …?", "When is your birthday? It's in May.", "생일이 언제니? 오월이야."], ["🛏️", "When …?", "When do you go to bed? At nine o'clock.", "언제 자니? 아홉 시에."], ["😢", "Why …?", "Why are you sad? Because I lost my toy.", "왜 슬프니? 장난감을 잃어버렸어."], ["😊", "Why …?", "Why are you happy? Because it's my birthday.", "왜 기쁘니? 내 생일이거든."]]],
  ["이럴 땐 이렇게", "이런 일이 있을 때는 이렇게 말해요.", HX.SIT.map((x) => [x[0], "", x[2], x[1] + "."])]
];
const QW: [string, string, string][] = [["What", "무엇", "What is this?"], ["Who", "누구", "Who is she?"], ["Where", "어디", "Where is the ball?"], ["How many", "몇 개", "How many dogs?"], ["How old", "몇 살", "How old are you?"]];
/** 탁자 아래에 있는 공 */
const BALL = `<svg viewBox="0 0 170 110" width="170" height="110" aria-hidden="true"><ellipse cx="85" cy="102" rx="72" ry="6" fill="#0001"/><path d="M34 38v62M136 38v62" stroke="#a9713f" stroke-width="10" stroke-linecap="round"/><rect x="14" y="22" width="142" height="18" rx="8" fill="#d9a066" stroke="#8a5a2b" stroke-width="3"/><image href="art/emoji/26bd.webp" x="64" y="58" width="42" height="42"/></svg>`;
const chat = (rows: [string, string, number][]) => `<div class="lzchat">${rows.map(([w, t, r]) => `<p class="${r ? "me" : ""}">${pic(w)}<span>${t}</span></p>`).join("")}</div>`;
const D = [["How are you?", "I'm good, thank you.", "Let's play!"], ["Are you hungry?", "Yes, I am.", "Here you are."]], FE: [string, string][] = [["😊", "happy"], ["😢", "sad"], ["😠", "angry"], ["😴", "sleepy"], ["🤒", "sick"]], WE: [string, string][] = [["☀️", "sunny"], ["🌧️", "rainy"], ["❄️", "snowy"], ["☁️", "cloudy"]];
const KOF: Record<string, string> = { happy: "기뻐요", sad: "슬퍼요", angry: "화가 나요", sleepy: "졸려요", sick: "아파요", sunny: "해가 쨍쨍해요", rainy: "비가 와요", snowy: "눈이 와요", cloudy: "구름이 많아요" };
/** 기분은 I'm …, 날씨는 It's … */
const FW = (i: number) => (i < FE.length ? `I'm ${FE[i][1]}.` : `It's ${WE[i - FE.length][1]}.`);
const e4: Lesson = {
  hello: "이제 외국 친구와 이야기해 볼까요? 용기만 있으면 돼요!", done: "외국 친구를 만나도 걱정 없어요! 퀴즈로 가요!",
  pages: [
    { k: "hi", icon: "👋", name: "마음을 여는 인사", lines: ["인사는 대화의 문을 여는 열쇠예요.", "아침에도, 헤어질 때도, 고마울 때도 인사해요!"], ask: "이럴 땐 뭐라고 할까요?", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${HI[s.t][1]}</b><small>${HI[s.t][0]}</small></p>` : "") + cards(HI.map((x) => [x[3], x[0].replace(/ /, "<br>")] as const), s, { cls: "sm" }), taps: HI.map((x) => [`${x[0]}.`, en(x[1])]) },
    { k: "kind", icon: "🎈", name: "친구에게 건네는 말", lines: ["놀고 싶을 때, 도움이 필요할 때도 영어로 말해요.", "끝에 플리즈를 붙이면 더 예의 바른 말이 돼요!"], ask: "그림을 누르고 따라 말해 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${KIND[s.t][1]}</b><small>${KIND[s.t][0]}</small></p>` : "") + cards(KIND.map((x) => [x[3], x[0].replace(/ /, "<br>")] as const), s, { cls: "sm" }), taps: KIND.map((x) => [`${x[0]}.`, en(x[1])]) },
    { k: "reply", icon: "🏓", name: "짝꿍 대답", lines: ["말을 들으면 짝꿍 대답을 해 줘요.", "주고받으면 탁구처럼 재미있어요!"], ask: "말을 누르고 대답을 들어 봐요!", fig: (s) => (s.t >= 0 ? chat([["art/chars/ch-pu-basic.webp", RE[s.t][0], 0], ["art/quest/museum/tiger.webp", RE[s.t][2], 1]]) : "") + cards(RE.map((x) => [x[4], x[1]] as const), s, { cls: "sm" }), taps: RE.map((x) => [en(x[0]), en(x[2]), x[5]]) },
    { k: "qw", icon: "❓", name: "물어보는 말의 첫마디", lines: ["물어보는 문장은 첫마디가 가장 중요해요.", "왓은 무엇, 후는 누구, 웨얼은 어디!"], ask: "첫마디를 눌러 질문을 들어 봐요!", fig: (s) => (s.t >= 0 ? chat([["art/chars/ch-pu-basic.webp", QW[s.t][2], 0], ["art/quest/museum/tiger.webp", qa(QW[s.t][2])[2], 1]]) + (s.t === 2 ? BALL : s.t < 4 ? `<div class="lzmany">${[["🐱"], ["👵"], [], ["🐶", "🐶"]][s.t].map((e) => pic(e, "l")).join("")}</div>` : tiles("6")) : "") + `<div class="lzr">${QW.map((x, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}">${x[0]}<small>${x[1]}</small></button>`).join("")}</div>`, taps: QW.map((x) => [en(x[2]), `${qa(x[2])[1]} 하고 묻는 말이에요.`, en(qa(x[2])[2])]) },
    { k: "more", icon: "🙋", name: "궁금한 것을 더 물어봐요", lines: ["왓 뒤에 다른 낱말이 붙으면 물어보는 것이 달라져요.", "캔 유와 두 유로 물으면, 예스나 노로 대답해요!"], ask: "질문을 누르고 대답까지 들어 봐요!", fig: (s) => (s.t >= 0 ? chat([["art/chars/ch-pu-basic.webp", ASK[s.t][0], 0], ["art/quest/museum/tiger.webp", ASK[s.t][2], 1]]) : "") + cards(ASK.map((x) => [x[4], x[1]] as const), s, { cls: "sm" }), taps: ASK.map((x) => [en(x[0]), `${x[1]} 하고 묻는 말이에요.`, en(x[2])]) },
    { k: "feel", icon: "😊", name: "기분과 날씨 말하기", lines: ["오늘 기분이 어때요? 날씨는 어때요?", "기분은 아임 뒤에, 날씨는 이츠 뒤에 낱말만 바꿔요!"], ask: "오늘의 기분과 날씨를 골라 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${FW(s.t)}</b><small>${KOF[[...FE, ...WE][s.t][1]]}</small></p>` : "") + cards([...FE, ...WE], s, { cls: "en sm" }), taps: [...FE, ...WE].map((x, i) => [en(x[1]), en(FW(i)), `${KOF[x[1]]}.`]) },
    { k: "cmd", icon: "🏫", name: "교실에서 듣는 영어", lines: ["선생님이 영어로 말하면 몸으로 대답해요!"], ask: "듣고 진짜로 따라 해 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${CMD[s.t][0]}</b><small>${CMD[s.t][1]}</small></p>` : "") + cards(CMD.map((x) => [x[2], ""] as const), s), taps: CMD.map((x) => [en(x[0]), `${x[1]}!`]) },
    { k: "talk", icon: "💬", name: "세 마디 대화", lines: ["묻고, 대답하고, 또 말하면 멋진 대화가 돼요.", "Pu언니와 랑이가 영어로 이야기해요!"], ask: "대화를 골라 들어 봐요!", fig: (s) => { const d = D[now(s, [0])]; return chat([["art/chars/ch-pu-wave.webp", d[0], 0], ["art/quest/museum/tiger.webp", d[1], 1], ["art/chars/ch-pu-basic.webp", d[2], 0]].slice(0, s.t < 0 ? 3 : Math.max(1, s.n)) as [string, string, number][]) + picks("t", ["만났을 때", "배고플 때"], s.t, "q2"); }, taps: D.map((d) => [{ ...en(d[0]), set: { n: 1 } }, { ...en(d[1]), set: { n: 2 } }, { ...en(d[2]), set: { n: 3 } }]) },
    tabs("plus", "🔥", "한 걸음 더: 멋진 대화", ["언제인지, 왜인지도 영어로 물어볼 수 있어요!", "도전 문제를 풀기 전에 살짝 만나 볼까요?"], "위의 이름을 고르고 카드를 눌러 봐요!", E4X, 4),
    drill("mt", "🔗", "질문과 대답 잇기", practice("e", 4, "etmatch")),
    drill("or", "💬", "대화 차례 맞추기", practice("e", 4, "etord"))
  ]
};
const EC = ["I see a star.", "The lion is big.", "The banana is yellow.", "I love my grandma."].map(S);
const e5: Lesson = {
  hello: "영어 동화책을 읽으러 갈 시간이에요! 읽는 비법을 알려 줄게요.", done: "읽기 비법을 다 배웠어요! 이제 영어 동화책을 펼쳐 볼까요?",
  pages: [
    { k: "point", icon: "👆", name: "손가락으로 짚으며 읽기", lines: ["영어는 낱말 사이가 떨어져 있어요.", "낱말마다 손가락으로 콕콕 짚으며 읽어요."], ask: "낱말을 하나씩 눌러 봐요!", fig: (s) => `<div class="lzsen en">${["The", "lion", "is", "big."].map((w, i) => `<span class="${s.t === 0 ? (s.n >= i ? "on r" : "") : "b"}">${w}</span>`).join("")}</div>${pic("🦁", "l")}` + picks("t", ["👆 짚으며 듣기"], s.t), taps: [[{ t: "잘 보세요.", set: { n: -1 } }, { t: "", set: { n: 0 }, s: "note:xylo:60" }, { t: "", set: { n: 1 }, s: "note:xylo:62" }, { t: "", set: { n: 2 }, s: "note:xylo:64" }, { ...en("The lion is big."), set: { n: 3 } }]] },
    { k: "clue", icon: "🖼️", name: "그림이 뜻을 알려 줘요", lines: ["모르는 낱말이 나와도 괜찮아요!", "그림을 먼저 보면 뜻을 짐작할 수 있어요."], ask: "그림을 보고 문장을 들어 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${full(EC[s.t][1])}</b><small>${EC[s.t][0]}</small></p>` : "") + cards(EC.map((x) => [x[3], ""] as const), s, { n: 4 }), taps: EC.map((x) => [en(full(x[1])), x[0]]) },
    { k: "sound", icon: "🔤", name: "첫 글자 소리부터", lines: ["읽기 어려운 낱말은 첫 글자부터 소리 내요."], ask: "낱말을 눌러 첫 글자를 들어 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${BL[s.t][0]}</b></p>` : "") + cards(BL.map((b) => [b[1], b[0]] as const), s, { cls: "en" }), taps: BL.map((b) => [en(letterSay(b[0][0])), en(b[0])]) },
    { k: "echo", icon: "🎤", name: "메아리 읽기", lines: ["내가 먼저 읽을게요. 메아리처럼 따라 읽어요!"], ask: "문장을 누르고 따라 읽어요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${full(EC[s.t][1])}</b></p>${s.n ? tag("🎤 이제 내 차례!") : tag("👂 잘 들어요")}` : "") + cards(EC.map((x) => [x[3], ""] as const), s, { n: 4 }), taps: EC.map((x) => [{ ...en(full(x[1])), set: { n: 0 } }, { t: "이제 내 차례!", set: { n: 1 } }]) }
  ]
};
export const E = { e1, e2, e3, e4, e5 };
