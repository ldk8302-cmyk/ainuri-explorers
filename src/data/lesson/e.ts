/** 🔤 영어 1~5단계 수업(앵무새). 영어 말은 이미 녹음돼 있는 낱말 · 문장만 써요(시험이 확인해요) */
import { ABC, CMD, QA, SAY, SEN, full } from "../../quiz/lveng";
import { letterSay } from "../../core/speech";
import { josa } from "../../core/hangul";
import { cards, drill, now, pic, picks, practice, row, tag, tiles, type LPage, type Lesson, type LS, type SayX } from "./kit";

const en = (t: string): SayX => ({ t, en: 1 });
const AZ = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], WORD: Record<string, [string, string]> = Object.fromEntries([...ABC].reverse().map((x) => [x[0].toUpperCase(), [x[2], x[1]]]));
// 말하는 낱말(letterSay)과 그림이 꼭 같아야 해요
Object.assign(WORD, { X: ["🦊", "fox"], J: ["🧥", "jacket"], K: ["🪁", "kite"], W: ["💧", "water"] });
const abc = (L: string[], s: LS, n = 6) => `<div class="lzabc n${n}">${L.map((c, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}">${c}</button>`).join("")}</div>`;
const MIX: [string, string, string][] = [["b", "d", "배가 오른쪽이면 비, 왼쪽이면 디!"], ["p", "q", "동그라미 옆 막대가 왼쪽이면 피, 오른쪽이면 큐!"], ["m", "n", "언덕이 두 개면 엠, 하나면 엔!"], ["i", "j", "짧고 곧으면 아이, 아래가 구부러지면 제이!"]];
const e1: Lesson = {
  hello: "헬로! 나는 말하기 대장 앵무새예요. 알파벳 노래를 부르러 가요!", done: "알파벳 친구 스물여섯을 다 만났어요! 퀴즈로 가 볼까요?",
  pages: [
    { k: "az", icon: "🔠", name: "알파벳 친구 스물여섯", lines: ["영어 글자를 알파벳이라고 해요.", "에이부터 지까지, 모두 스물여섯 개예요!"], ask: "글자를 누르면 이름과 낱말이 나와요!", fig: (s) => (s.t >= 0 ? row(tiles(AZ[s.t] + AZ[s.t].toLowerCase()), pic(WORD[AZ[s.t]][0], "l"), tag(WORD[AZ[s.t]][1])) : "") + abc(AZ, s), taps: AZ.map((c) => en(letterSay(c))) },
    { k: "big", icon: "🐘", name: "큰 글자와 작은 글자", lines: ["알파벳은 큰 글자와 작은 글자가 짝꿍이에요.", "씨와 에스는 크기만 달라요. 에이와 지는 모양도 달라요!"], ask: "큰 글자를 누르면 작은 짝꿍이 나와요!",
      fig: (s) => { const L = ["A", "B", "D", "G", "R", "S"], c = L[now(s, [5, 0])]; return `<div class="lzvs"><div class="big">${tiles(c)}<b>엄마 글자</b></div><i>💞</i><div>${tiles(c.toLowerCase())}<b>아기 글자</b></div></div>` + abc(L, s); }, taps: ["A", "B", "D", "G", "R", "S"].map((c) => en(letterSay(c))) },
    { k: "mix", icon: "👀", name: "헷갈리는 쌍둥이 글자", lines: ["어떤 글자들은 쌍둥이처럼 닮았어요.", "막대가 어느 쪽에 있는지 잘 보면 알 수 있어요!"], ask: "쌍둥이를 눌러 비밀을 알아봐요!", fig: (s) => { const x = MIX[now(s, [0, 0])]; return `<div class="lzvs mix">${[0, 1].map((i) => `<div class="${s.n === i + 1 ? "on" : ""}">${tiles(x[i])}${s.n === i + 1 ? pic(WORD[x[i].toUpperCase()][0]) : ""}</div>`).join("<i>≠</i>")}</div>` + cards(MIX.map((m) => ["", `${m[0]} · ${m[1]}`] as const), s, { n: 4, cls: "ltr" }); }, taps: MIX.map((x) => [{ t: x[2], set: { n: 0 } }, { ...en(letterSay(x[0])), set: { n: 1 } }, { ...en(letterSay(x[1])), set: { n: 2 } }]) },
    { k: "first", icon: "🍎", name: "낱말의 첫소리", lines: ["낱말은 첫 글자의 소리로 시작해요.", "앞에 어떤 글자가 숨어 있는지 들어 봐요!"], ask: "그림을 누르고 첫소리를 잘 들어요!", fig: (s) => { const L = ["B", "C", "D", "F", "P", "T"]; return (s.t >= 0 ? `<p class="lzq en"><b>${WORD[L[s.t]][1][0]}</b>${WORD[L[s.t]][1].slice(1)}</p>` : "") + cards(L.map((c) => [WORD[c][0], ""] as const), s); }, taps: ["B", "C", "D", "F", "P", "T"].map((c) => [en(WORD[c][1]), en(letterSay(c))]) },
    drill("wr", "✏️", "큰 글자 써 보기", practice("e", 1, "trace:eaup")),
    drill("wl", "🖍️", "작은 글자 써 보기", practice("e", 1, "trace:ealow")),
    drill("mt", "🔗", "큰 글자 작은 글자 짝꿍", practice("e", 1, "eacase"))
  ]
};

const W: [string, string, [string, string, string][]][] = [
  ["🐾", "동물", [["🐶", "dog", "강아지"], ["🐱", "cat", "고양이"], ["🐰", "rabbit", "토끼"], ["🦁", "lion", "사자"], ["🐘", "elephant", "코끼리"], ["🐵", "monkey", "원숭이"]]],
  ["🍎", "먹는 것", [["🍎", "apple", "사과"], ["🍌", "banana", "바나나"], ["🥛", "milk", "우유"], ["🥚", "egg", "달걀"], ["🍇", "grapes", "포도"], ["🍞", "bread", "빵"]]],
  ["🚗", "탈것", [["🚗", "car", "자동차"], ["🚌", "bus", "버스"], ["🚂", "train", "기차"], ["🚲", "bike", "자전거"], ["🚢", "ship", "배"], ["✈️", "airplane", "비행기"]]],
  ["🙂", "내 몸", [["👀", "eyes", "눈"], ["👂", "ears", "귀"], ["👃", "nose", "코"], ["👄", "mouth", "입"], ["✋", "hand", "손"], ["🦶", "foot", "발"]]]
];
const words = (k: number, icon: string, name: string, lines: string[]): LPage => ({ k: "w" + k, icon, name, lines, ask: "그림을 누르고 큰 소리로 따라 해요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${W[k][2][s.t][1]}</b><small>${W[k][2][s.t][2]}</small></p>` : "") + cards(W[k][2].map((x) => [x[0], x[1]] as const), s, { cls: "en" }), taps: W[k][2].map((x) => [en(x[1]), `${josa(x[2], "이에요/예요")}.`, en(x[1])]) });
const CO: [string, string, string][] = [["red", "#ff5d6c", "빨간색"], ["blue", "#4d8dff", "파란색"], ["yellow", "#ffd23f", "노란색"], ["green", "#52b788", "초록색"], ["pink", "#ff8fb8", "분홍색"], ["purple", "#a77bff", "보라색"]], N10 = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const BL: [string, string][] = [["cat", "🐱"], ["dog", "🐶"], ["sun", "☀️"], ["bus", "🚌"], ["bed", "🛏️"], ["pig", "🐷"]];
const e2: Lesson = {
  hello: "내 가방에 영어 낱말이 가득 들었어요. 하나씩 꺼내 볼까요?", done: "낱말 가방이 꽉 찼어요! 퀴즈로 꺼내 봐요!",
  pages: [
    words(0, "🐶", "동물 친구들", ["영어 나라 동물원에 왔어요!", "내가 말하면 앵무새처럼 따라 해 봐요."]), words(1, "🍎", "맛있는 낱말", ["꼬르륵, 배가 고파요!", "먹고 싶은 것을 영어로 말해 볼까요?"]), words(3, "👃", "내 몸 낱말", ["내 몸도 영어 이름이 있어요.", "그림을 누르고, 내 몸의 그곳을 짚어 봐요!"]),
    { k: "col", icon: "🎨", name: "알록달록 색깔", lines: ["내 깃털은 색깔이 참 많아요!", "색깔 이름을 영어로 불러 볼까요?"], ask: "물감을 톡 눌러 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${CO[s.t][0]}</b><small>${CO[s.t][2]}</small></p>` : "") + `<div class="lzg n3">${CO.map((c, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}"><i class="lzdot" style="background:${c[1]}"></i><b>${c[0]}</b></button>`).join("")}</div>`, taps: CO.map((c) => [en(c[0]), `${josa(c[2], "이에요/예요")}.`]) },
    { k: "num", icon: "🔟", name: "숫자를 영어로", lines: ["원, 투, 쓰리! 숫자도 영어로 셀 수 있어요."], ask: "숫자를 눌러 함께 세어 봐요!", fig: (s) => (s.t >= 0 ? `<div class="lzmany sm">${[...Array(s.t + 1)].map(() => pic("⭐")).join("")}</div><p class="lzq en"><b>${N10[s.t]}</b></p>` : "") + abc(N10.map((_, i) => String(i + 1)), s, 5), taps: N10.map((w) => en(w)) },
    { k: "spell", icon: "🧩", name: "소리를 모아 낱말로", lines: ["글자를 하나씩 이으면 낱말이 돼요.", "씨, 에이, 티! 모으면 캣!"], ask: "낱말을 눌러 글자를 모아 봐요!", fig: (s) => { const x = BL[now(s, [0, 0])]; return row(tiles(...x[0]), pic(x[1], "l")) + cards(BL.map((b) => ["", b[0]] as const), s, { cls: "en" }); }, taps: BL.map((b) => en(b[0])) },
    drill("mt", "🔗", "그림과 낱말 잇기", practice("e", 2, "ewmatch")),
    drill("wr", "✏️", "영어 낱말 써 보기", practice("e", 2, "trace:eword"))
  ]
};

const S = (k: string) => { const x = SEN.find((y) => full(y[1]) === k)!; if (!x) throw new Error(k); return x; };
const FR: [string, string, [string, string][]][] = [["I like", "나는 좋아해요", [["🍎", "I like apples."], ["🐶", "I like dogs."]]], ["I see", "나는 봐요", [["⭐", "I see a star."], ["🐦", "I see a bird."]]], ["I have", "나는 가지고 있어요", [["⚽", "I have a ball."], ["🪁", "I have a kite."]]], ["I can", "나는 할 수 있어요", [["🏊", "I can swim."], ["💃", "I can dance."]]]];
const PO: [string, string, string, string][] = [["cat-box-on", "on", "위", "The cat is on the box."], ["dog-table-under", "under", "아래", "The ball is under the table."], ["cat-box-in", "in", "안", ""]];
const e3: Lesson = {
  hello: "낱말이 줄을 서면 영어 문장이 돼요. 줄을 세워 볼까요?", done: "영어 문장을 술술 만들었어요! 퀴즈로 가요!",
  pages: [
    { k: "order", icon: "🚂", name: "영어는 순서가 달라요", lines: ["우리말은, 나는 사과를 좋아해요.", "영어는, 나는 좋아해요 사과를! 이렇게 말해요.", { ...en("I like apples."), set: { a: 1 } }], ask: "기차 칸을 눌러 뜻을 알아봐요!", fig: (s) => `<div class="lzsen"><span class="r">나는</span><span class="b">사과를</span><span class="g">좋아해요</span></div>` + (s.on > 0 || s.t >= 0 ? `<div class="lzsen en">${["I", "like", "apples."].map((w, i) => `<button data-g="t:${i}" class="${["r", "g", "b"][i]}${s.t === i ? " on" : ""}">${w}</button>`).join("")}</div>` : ""), taps: ["아이는 나라는 뜻이에요. 늘 큰 글자로 써요!", "라이크는 좋아한다는 뜻이에요.", "애플스는 사과들이에요. 문장 끝에는 점을 콕!"] },
    { k: "frame", icon: "🧱", name: "문장 틀에 쏙쏙", lines: ["앞머리를 알면 문장을 많이 만들 수 있어요.", "아이 라이크, 아이 씨, 아이 해브, 아이 캔!"], ask: "틀을 고르고 그림을 눌러 봐요!", fig: (s) => `<p class="lzq en"><b>${s.n ? FR[s.a][2][s.b][1] : FR[s.a][0] + " …"}</b><small>${s.n ? S(FR[s.a][2][s.b][1])[0] : FR[s.a][1]}</small></p>` + picks("f", FR.map((x) => x[0]), s.a, "q4") + cards(FR[s.a][2].map((x) => [x[0], ""] as const), s, { n: 2, k: "g" }), tap: (s, k, v) => { if (k === "f") { s.a = v; s.n = 0; return `${FR[v][1]}, 하고 말하는 틀이에요.`; } s.b = v; s.n = 1; const x = FR[s.a][2][v][1]; return [en(x), S(x)[0]]; } },
    { k: "an", icon: "☝️", name: "하나일 때 붙는 말", lines: ["하나를 말할 때는 앞에 어를 붙여요.", "애플처럼 아, 에, 이, 오, 우 소리로 시작하면 앤을 붙여요!"], ask: "그림을 눌러 무엇이 붙는지 봐요!", fig: (s) => { const L: [string, string, string][] = [["🐱", "a", "cat"], ["🍎", "an", "apple"], ["⚽", "a", "ball"], ["🥚", "an", "egg"]]; return (s.t >= 0 ? tiles(L[s.t][1], "+", L[s.t][2]) : row(tiles("a"), tiles("an"))) + cards(L.map((x) => [x[0], x[2]] as const), s, { n: 4, cls: "en sm" }); }, taps: ["캣은 크 소리로 시작해요. 어 캣!", "애플은 애 소리로 시작해요. 앤 애플!", "볼은 브 소리로 시작해요. 어 볼!", "에그는 에 소리로 시작해요. 앤 에그!"] },
    { k: "pos", icon: "📦", name: "온 · 언더 · 인", lines: ["있는 곳을 말하는 작은 낱말이 있어요.", "위는 온, 아래는 언더, 안은 인!"], ask: "낱말을 눌러 봐요!", fig: (s) => { const x = PO[now(s, [0, 0])]; return `<img class="lzscene" src="art/qscene/pos-${x[0]}.webp" alt=""><p class="lzq en"><b>${x[1]}</b><small>${x[2]}</small></p>` + picks("t", PO.map((p) => p[1]), s.t); }, taps: [["고양이가 상자 위에 있어요. 온!", en("The cat is on the box.")], "강아지가 탁자 아래에 있어요. 언더!", "고양이가 상자 안에 있어요. 인!"] },
    { k: "polite", icon: "🙏", name: "부탁하고 함께하는 말", lines: ["무엇을 해 달라고 할 때는 뒤에 플리즈를 붙여요.", "플리즈는 마법의 말이에요!"], ask: "그림을 누르고 따라 말해 봐요!", fig: (s) => { const L: [string, string][] = [["🚪", "Open the door, please."], ["🧼", "Wash your hands."], ["🧸", "Let's play together!"]]; return (s.t >= 0 ? `<p class="lzq en"><b>${L[s.t][1]}</b><small>${S(L[s.t][1])[0]}</small></p>` : "") + cards(L.map((x) => [x[0], ""] as const), s); }, taps: ["Open the door, please.", "Wash your hands.", "Let's play together!"].map((x) => [en(x), S(x)[0]]) },
    drill("or", "🚃", "낱말로 문장 만들기", practice("e", 3, "esord")),
    drill("mt", "🔗", "뜻이 같은 문장 잇기", practice("e", 3, "esmatch"))
  ]
};

const say = (t: string) => { const x = SAY.find((y) => y[1] === t)!; return x; }, qa = (q: string) => QA.find((y) => y[0] === q)!;
const HI = ["Good morning!", "Thank you!", "I'm sorry.", "Goodbye!", "Good night!", "Happy birthday!"].map(say);
const QW: [string, string, string][] = [["What", "무엇", "What is this?"], ["Who", "누구", "Who is she?"], ["Where", "어디", "Where is the ball?"], ["How many", "몇 개", "How many dogs?"], ["How old", "몇 살", "How old are you?"]];
/** 탁자 아래에 있는 공 */
const BALL = `<svg viewBox="0 0 170 110" width="170" height="110" aria-hidden="true"><ellipse cx="85" cy="102" rx="72" ry="6" fill="#0001"/><path d="M34 38v62M136 38v62" stroke="#a9713f" stroke-width="10" stroke-linecap="round"/><rect x="14" y="22" width="142" height="18" rx="8" fill="#d9a066" stroke="#8a5a2b" stroke-width="3"/><image href="art/emoji/26bd.webp" x="64" y="58" width="42" height="42"/></svg>`;
const chat = (rows: [string, string, number][]) => `<div class="lzchat">${rows.map(([w, t, r]) => `<p class="${r ? "me" : ""}">${pic(w)}<span>${t}</span></p>`).join("")}</div>`;
const D = [["How are you?", "I'm good, thank you.", "Let's play!"], ["Are you hungry?", "Yes, I am.", "Here you are."]], FE: [string, string][] = [["😊", "happy"], ["😢", "sad"], ["😠", "angry"], ["😴", "sleepy"]], WE: [string, string][] = [["☀️", "sunny"], ["🌧️", "rainy"], ["❄️", "snowy"], ["☁️", "cloudy"]];
const KOF: Record<string, string> = { happy: "기뻐요", sad: "슬퍼요", angry: "화가 나요", sleepy: "졸려요", sunny: "해가 쨍쨍해요", rainy: "비가 와요", snowy: "눈이 와요", cloudy: "구름이 많아요" };
const e4: Lesson = {
  hello: "이제 외국 친구와 이야기해 볼까요? 용기만 있으면 돼요!", done: "외국 친구를 만나도 걱정 없어요! 퀴즈로 가요!",
  pages: [
    { k: "hi", icon: "👋", name: "마음을 여는 인사", lines: ["인사는 대화의 문을 여는 열쇠예요.", "아침에도, 헤어질 때도, 고마울 때도 인사해요!"], ask: "이럴 땐 뭐라고 할까요?", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${HI[s.t][1]}</b><small>${HI[s.t][0]}</small></p>` : "") + cards(HI.map((x) => [x[3], x[0].replace(/ /, "<br>")] as const), s, { cls: "sm" }), taps: HI.map((x) => [`${x[0]}.`, en(x[1])]) },
    { k: "qw", icon: "❓", name: "물어보는 말의 첫마디", lines: ["물어보는 문장은 첫마디가 가장 중요해요.", "왓은 무엇, 후는 누구, 웨얼은 어디!"], ask: "첫마디를 눌러 질문을 들어 봐요!", fig: (s) => (s.t >= 0 ? chat([["art/chars/ch-pu-basic.webp", QW[s.t][2], 0], ["art/quest/museum/tiger.webp", qa(QW[s.t][2])[2], 1]]) + (s.t === 2 ? BALL : s.t < 4 ? `<div class="lzmany">${[["🐱"], ["👵"], [], ["🐶", "🐶"]][s.t].map((e) => pic(e, "l")).join("")}</div>` : tiles("6")) : "") + `<div class="lzr">${QW.map((x, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}">${x[0]}<small>${x[1]}</small></button>`).join("")}</div>`, taps: QW.map((x) => [en(x[2]), `${qa(x[2])[1]} 하고 묻는 말이에요.`, en(qa(x[2])[2])]) },
    { k: "feel", icon: "😊", name: "기분과 날씨 말하기", lines: ["오늘 기분이 어때요? 날씨는 어때요?", "낱말 하나만 바꾸면 대답할 수 있어요!"], ask: "오늘의 기분과 날씨를 골라 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${[...FE, ...WE][s.t][1]}</b><small>${KOF[[...FE, ...WE][s.t][1]]}</small></p>` : "") + cards([...FE, ...WE], s, { n: 4, cls: "en sm" }), taps: [...FE, ...WE].map((x) => [en(x[1]), `${KOF[x[1]]}.`]) },
    { k: "cmd", icon: "🏫", name: "교실에서 듣는 영어", lines: ["선생님이 영어로 말하면 몸으로 대답해요!"], ask: "듣고 진짜로 따라 해 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq en"><b>${CMD[s.t][0]}</b><small>${CMD[s.t][1]}</small></p>` : "") + cards(CMD.slice(0, 6).map((x) => [x[2], ""] as const), s), taps: CMD.slice(0, 6).map((x) => [en(x[0]), `${x[1]}!`]) },
    { k: "talk", icon: "💬", name: "세 마디 대화", lines: ["묻고, 대답하고, 또 말하면 멋진 대화가 돼요.", "Pu언니와 랑이가 영어로 이야기해요!"], ask: "대화를 골라 들어 봐요!", fig: (s) => { const d = D[now(s, [0])]; return chat([["art/chars/ch-pu-wave.webp", d[0], 0], ["art/quest/museum/tiger.webp", d[1], 1], ["art/chars/ch-pu-basic.webp", d[2], 0]].slice(0, s.t < 0 ? 3 : Math.max(1, s.n)) as [string, string, number][]) + picks("t", ["만났을 때", "배고플 때"], s.t, "q2"); }, taps: D.map((d) => [{ ...en(d[0]), set: { n: 1 } }, { ...en(d[1]), set: { n: 2 } }, { ...en(d[2]), set: { n: 3 } }]) },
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
