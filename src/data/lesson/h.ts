/** 📗 국어 1~5단계 수업(책방 생쥐) */
import { CNAME } from "../../quiz/interactive";
import { syl } from "../../quiz/lvkor";
import { josa } from "../../core/hangul";
import { CONS, VOWS } from "../strokes";
import { cards, drill, go, many, now, pic, picks, practice, row, tag, tiles, type Lesson, type LS } from "./kit";

const CW: [string, string][] = [["🎒", "가방"], ["🦋", "나비"], ["🍩", "도넛"], ["🤖", "로봇"], ["🎩", "모자"], ["🍌", "바나나"], ["🍎", "사과"], ["🦆", "오리"], ["🚗", "자동차"], ["🧀", "치즈"], ["🐘", "코끼리"], ["🐰", "토끼"], ["🍇", "포도"], ["☀️", "해"]];
const VW: [string, string][] = [["👶", "아기"], ["⚾", "야구"], ["👩", "어머니"], ["🦊", "여우"], ["🥒", "오이"], ["🪀", "요요"], ["☂️", "우산"], ["👻", "유령"], ["🦁", "으르렁"], ["🛏️", "이불"]];
const HARD: [string, string, string, string][] = [["ㄱ", "ㅋ", "🔪 칼", "기역에 줄을 하나 더 그으면 키읔! 크, 하고 소리가 세져요."], ["ㄷ", "ㅌ", "🐰 토끼", "디귿에 줄을 하나 더 그으면 티읕! 트, 하고 소리가 세져요."], ["ㅂ", "ㅍ", "🍇 포도", "비읍이 팔다리를 쭉 뻗으면 피읖! 프, 하고 소리가 세져요."], ["ㅈ", "ㅊ", "🧀 치즈", "지읒 위에 점을 콕 찍으면 치읓! 츠, 하고 소리가 세져요."]];
const letters = (L: string[], s: LS, W: [string, string][], hot: number[] = []) => `<div class="lzabc n${L.length > 10 ? 7 : 5}">${L.map((c, i) => `<button data-g="t:${i}" class="${s.t === i || (s.t < 0 && hot.includes(i)) ? "on" : ""}">${c}</button>`).join("")}</div>${s.t >= 0 ? row(tiles(L[s.t]), pic(W[s.t][0], "l"), tag(W[s.t][1])) : ""}`;
const JC = ["ㄱ", "ㄴ", "ㄷ", "ㅁ", "ㅂ", "ㅅ", "ㅇ", "ㅎ"], JV = ["ㅏ", "ㅓ", "ㅗ", "ㅜ", "ㅡ", "ㅣ"];
const join = (s: LS) => josa(CNAME[JC[s.a]], "이랑/랑") + ` ${josa(CNAME[JV[s.b]], "이/가")} 만나면, ${syl(JC[s.a], JV[s.b])}!`;

const h1: Lesson = {
  hello: "안녕! 나는 책방 생쥐예요. 한글 나라로 함께 떠나요!", done: "자음과 모음을 다 만났어요! 이제 퀴즈로 뽐내 볼까요?",
  pages: [
    { k: "king", icon: "👑", name: "한글을 만든 임금님", lines: ["옛날에 세종대왕님이 살았어요.", "글을 몰라 답답한 사람들을 위해, 쉬운 글자를 만드셨어요. 바로 한글이에요!", "한글은 자음과 모음이 만나서 글자가 돼요."], ask: "글자를 톡 눌러 봐요!",
      fig: (s) => (s.on < 2 && s.t < 0 ? pic("art/great/great-sejong.webp", "xl") : "") + (s.on === 1 && s.t < 0 ? "" : s.on > 1 || s.t >= 0 ? cards([["", "ㄱ"], ["", "ㅏ"], ["", "가"]], s, { hot: [0, 1, 2], cls: "ltr" }) + row(tiles("자음", "+", "모음", "=", "글자")) : ""), taps: ["기역은 자음이에요.", "아는 모음이에요.", "둘이 만나 가가 되었어요!"] },
    { k: "cons", icon: "ㄱ", name: "자음 친구들", lines: ["자음은 모두 열네 개예요.", "저마다 멋진 이름이 있어요. 기역, 니은, 디귿!"], ask: "자음을 눌러 이름을 불러 봐요!", fig: (s) => letters(CONS, s, CW, s.on === 1 ? [0, 1, 2] : []), taps: CONS.map((c, i) => `${CNAME[c]}. ${josa(CW[i][1], "은/는")} ${CNAME[c]}으로 시작해요.`.replace("리을으로", "리을로")) },
    { k: "strong", icon: "💪", name: "줄 하나로 힘이 세져요", lines: ["자음에는 재미난 비밀이 있어요.", "줄을 하나 더 그으면 소리가 더 세져요!"], ask: "카드를 눌러 변신시켜 봐요!",
      fig: (s) => { const x = HARD[now(s, [0, 0])]; return tiles(x[0], "→", s.t >= 0 || s.on > 0 ? x[1] : "?") + (s.t >= 0 ? tag(x[2]) : "") + cards(HARD.map((h) => ["", `${h[0]} → ${h[1]}`] as const), s, { n: 2, cls: "ltr" }); }, taps: HARD.map((x) => x[3]) },
    { k: "vow", icon: "ㅏ", name: "모음 친구들", lines: ["모음은 긴 막대와 짧은 막대로 만들어요.", "짧은 막대가 오른쪽이면 아, 왼쪽이면 어, 위쪽이면 오, 아래쪽이면 우!", "짧은 막대가 두 개면 야, 여, 요, 유가 돼요."], ask: "모음을 눌러 소리를 들어 봐요!",
      fig: (s) => letters(VOWS, s, VW, s.on === 1 ? [0, 2, 4, 6] : s.on === 2 ? [1, 3, 5, 7] : []) + (s.t < 0 && s.on === 1 ? tiles("ㅏ", "ㅓ", "ㅗ", "ㅜ") : s.t < 0 && s.on === 2 ? tiles("ㅑ", "ㅕ", "ㅛ", "ㅠ") : ""), taps: VOWS.map((c, i) => `${CNAME[c]}! ${VW[i][1]} 할 때 ${CNAME[c]}예요.`) },
    { k: "join", icon: "🚂", name: "글자 만들기 기차", lines: ["자음 칸과 모음 칸을 이으면 글자가 돼요. 칙칙폭폭!"], ask: "자음 하나, 모음 하나를 골라 봐요!",
      fig: (s) => `<div class="lztrain" aria-hidden="true">${pic("🚂")}<b class="r">${JC[s.a]}</b><b class="b">${JV[s.b]}</b><b class="g">${syl(JC[s.a], JV[s.b])}</b></div>` + picks("c", JC, s.a, "ltr q4") + picks("v", JV, s.b, "ltr b q3"), tap: (s, k, v) => { if (k === "c") s.a = v; else s.b = v; return join(s); } },
    drill("wc", "✏️", "자음 써 보기", practice("h", 1, "trace")),
    drill("wv", "🖍️", "모음 써 보기", practice("h", 1, "trace:vow")),
    drill("mt", "🔗", "짝 찾기 놀이", practice("h", 1, "hfmatch"))
  ]
};

const BT: [string, string, string, string][] = [["고", "ㅁ", "곰", "🐻"], ["고", "ㅇ", "공", "⚽"], ["바", "ㅂ", "밥", "🍚"], ["바", "ㄹ", "발", "🦶"], ["부", "ㄱ", "북", "🥁"], ["부", "ㄹ", "불", "🔥"], ["다", "ㄹ", "달", "🌙"], ["소", "ㄴ", "손", "✋"]];
const SY: [string, string][] = [["⚽", "공"], ["🦋", "나비"], ["🍌", "바나나"], ["🌻", "해바라기"]], NUM = ["", "한", "두", "세", "네"];
const OP: [string, string, string, string][] = [["🐘", "크다", "🐭", "작다"], ["🦒", "길다", "🐛", "짧다"], ["☀️", "덥다", "❄️", "춥다"], ["🐇", "빠르다", "🐢", "느리다"], ["🗺️", "무겁다", "🍃", "가볍다"], ["😊", "웃다", "😢", "울다"]];
const UN: [string, string, string][] = [["🐶", "강아지", "한 마리"], ["🌷", "꽃", "한 송이"], ["📖", "책", "한 권"], ["✏️", "연필", "한 자루"], ["🧦", "양말", "한 켤레"], ["🚗", "자동차", "한 대"], ["🌳", "나무", "한 그루"], ["👕", "옷", "한 벌"]];
const KD: [string, string, string[], string][] = [["🐾", "동물", ["🐰", "🐶", "🐘", "🦁"], "토끼, 강아지, 코끼리, 사자. 모두 동물이에요."], ["🍎", "과일", ["🍎", "🍌", "🍇", "🍓"], "사과, 바나나, 포도, 딸기. 모두 과일이에요."], ["🚗", "탈것", ["🚗", "🚌", "🚲", "✈️"], "자동차, 버스, 자전거, 비행기. 모두 탈것이에요."], ["🎵", "악기", ["🎹", "🥁", "🎻", "🎺"], "피아노, 북, 바이올린, 나팔. 모두 악기예요."]];
const h2: Lesson = {
  hello: "이번에는 글자들이 손을 잡고 낱말이 되는 곳이에요!", done: "낱말 주머니가 가득 찼어요! 퀴즈로 꺼내 볼까요?",
  pages: [
    { k: "bat", icon: "👟", name: "받침은 글자의 신발", lines: ["글자 아래에 신는 신발을 받침이라고 해요.", "고에 미음 신발을 신기면, 곰!", "신발을 바꾸면 뜻도 달라져요."], ask: "신발을 신겨 볼까요?",
      fig: (s) => { const x = BT[now(s, [0, 0, 1])], on = s.t >= 0 || s.on > 0; return row(`<div class="lzshoe"><b>${x[0]}</b><b class="${on ? "in" : ""}">${x[1]}</b></div>`, tiles("→", on ? x[2] : "?"), on ? pic(x[3], "l") : "") + cards(BT.map((b) => ["", `${b[0]}+${b[1]}`] as const), s, { n: 4, cls: "ltr sm" }); }, taps: BT.map((x) => `${x[0]}에 ${CNAME[x[1]]} 받침을 신기면, ${x[2]}!`) },
    { k: "syl", icon: "👏", name: "손뼉 치며 글자 세기", lines: ["낱말은 글자가 모여서 만들어져요.", "한 글자마다 손뼉을 한 번씩 쳐요. 나, 비! 두 글자예요."], ask: "낱말을 누르고 손뼉을 쳐 봐요!",
      fig: (s) => { const w = SY[now(s, [1, 1])][1]; return tiles(...w) + many("👏", w.length) + cards(SY, s, { n: 4 }); }, taps: SY.map(([, w]) => [{ t: `${[...w].join(", ")}!`, s: `hits:0.45:${[...w].map(() => "jjak").join(",")}` }, `${josa(w, "은/는")} ${NUM[w.length]} 글자예요.`]) },
    { k: "kind", icon: "🧺", name: "같은 종류끼리", lines: ["비슷한 낱말끼리 묶는 이름이 있어요.", "사과, 바나나, 포도는 모두 과일이에요."], ask: "바구니를 눌러 봐요!", fig: (s) => { const x = KD[now(s, [1, 1])]; return tag(x[1]) + `<div class="lzmany">${x[2].map((e) => pic(e)).join("")}</div>` + cards(KD.map((d) => [d[0], d[1]] as const), s, { n: 4 }); }, taps: KD.map((x) => x[3]) },
    { k: "opp", icon: "↔️", name: "거꾸로 반대말", lines: ["코끼리는 크고, 생쥐인 나는 작아요!", "크다와 작다처럼 뜻이 거꾸로인 말을 반대말이라고 해요."], ask: "짝꿍을 눌러 봐요!",
      fig: (s) => { const k = now(s, [0, 0]), x = OP[k]; return `<div class="lzvs opp"><div>${pic(x[0], "l")}<b>${x[1]}</b></div><i>↔</i><div class="${k ? "" : "tiny"}">${pic(x[2], "l")}<b>${x[3]}</b></div></div>` + cards(OP.map((o) => ["", `${o[1]} ↔ ${o[3]}`] as const), s, { n: 2, cls: "sm" }); }, taps: OP.map((x) => `${x[1]}의 반대말은, ${x[3]}!`) },
    { k: "unit", icon: "🔢", name: "물건을 세는 말", lines: ["물건마다 세는 말이 달라요.", "강아지는 한 마리, 꽃은 한 송이라고 해요."], ask: "그림을 눌러 세어 봐요!", fig: (s) => tag(UN[now(s, [0, 1])][2]) + cards(UN.map((u) => [u[0], u[1]] as const), s, { n: 4, hot: [Math.min(1, s.on)] }), taps: UN.map((u) => `${josa(u[1], "은/는")} ${u[2]}!`) },
    drill("tl", "🧩", "글자 카드로 낱말 만들기", practice("h", 2, "hbuild")),
    drill("wr", "✏️", "낱말 써 보기", practice("h", 2, "trace:word"))
  ]
};

const WHO: [string, string][] = [["art/quest/museum/tiger.webp", "랑이가"], ["art/chars/ch-pu-basic.webp", "Pu언니가"], ["🐘", "코끼리가"]], WHAT: [string, string][] = [["🐟", "생선을"], ["🍓", "딸기를"], ["🎩", "모자를"]], DO = ["먹어요", "좋아해요", "찾아요"];
const JO: [string, string, string, string][] = [["🐰", "토끼", "가", "토끼는 받침이 없어요. 그래서 토끼가!"], ["🐻", "곰", "이", "곰은 받침이 있어요. 그래서 곰이!"], ["🍎", "사과", "를", "사과는 받침이 없어요. 그래서 사과를!"], ["🍚", "밥", "을", "밥은 받침이 있어요. 그래서 밥을!"], ["🦋", "나비", "는", "나비는 받침이 없어요. 그래서 나비는!"], ["🌙", "달", "은", "달은 받침이 있어요. 그래서 달은!"]];
const PU: [string, string, string, string][] = [[".", "마침표", "art/quest/library/mouse-books.webp", "나는 책을 읽어요."], ["?", "물음표", "art/quest/library/mouse-listen.webp", "너는 무엇을 읽니?"], ["!", "느낌표", "art/quest/library/mouse.webp", "우아, 정말 재미있어!"]];
const GR: [string, string, string][] = [["🌅", "아침에", "안녕히 주무셨어요?"], ["🍚", "밥 먹기 전", "잘 먹겠습니다."], ["🎁", "선물 받으면", "고맙습니다."], ["🙇", "실수했을 때", "미안해."], ["🎒", "집에 갈 때", "안녕히 계세요."], ["🌙", "잠잘 때", "안녕히 주무세요."]];
const MI: [string, string, string][] = [["⭐", "반짝반짝", "별이 반짝반짝 빛나요."], ["🐰", "깡충깡충", "토끼가 깡충깡충 뛰어요."], ["🐢", "엉금엉금", "거북이가 엉금엉금 기어요."], ["🌧️", "주룩주룩", "비가 주룩주룩 내려요."], ["🐷", "꿀꿀", "돼지가 꿀꿀 울어요."], ["🦋", "팔랑팔랑", "나비가 팔랑팔랑 날아요."]];
const sen = (s: LS) => `${WHO[s.a][1]} ${WHAT[s.b][1]} ${DO[s.n]}.`;
const h3: Lesson = {
  hello: "낱말을 줄줄이 이으면 문장이 돼요. 문장 공장에 어서 와요!", done: "문장 공장의 달인이 되었어요! 퀴즈를 풀어 볼까요?",
  pages: [
    { k: "make", icon: "🏭", name: "문장 공장", lines: ["문장에는 누가, 무엇을, 어떻게가 들어 있어요.", "랑이가, 생선을, 먹어요. 문장이 되었어요!"], ask: "마음대로 바꿔서 웃긴 문장을 만들어 봐요!",
      fig: (s) => `<div class="lzsen one"><span class="r">${pic(WHO[s.a][0])}${WHO[s.a][1]}</span><span class="b">${pic(WHAT[s.b][0])}${WHAT[s.b][1]}</span><span class="g">${pic(["🍽️", "💖", "🔍"][s.n])}${DO[s.n]}.</span></div>` + picks("w", WHO.map((x) => x[1]), s.a, "r q3") + picks("o", WHAT.map((x) => x[1]), s.b, "b q3") + picks("d", DO, s.n, "g q3"), tap: (s, k, v) => { if (k === "w") s.a = v; else if (k === "o") s.b = v; else s.n = v; return s.b === 2 && s.n === 0 ? [sen(s), "하하! 모자를 먹는다고요? 정말 웃겨요!"] : sen(s); } },
    { k: "josa", icon: "🧲", name: "낱말에 붙는 꼬마 글자", lines: ["낱말 뒤에는 꼬마 글자가 붙어요.", "받침이 없으면 가, 를, 는!", "받침이 있으면 이, 을, 은!"], ask: "낱말을 눌러 꼬마 글자를 붙여 봐요!",
      fig: (s) => (s.t >= 0 ? tiles(JO[s.t][1], "+", JO[s.t][2]) : row(tag("받침 없음 → 가 · 를 · 는"), tag("받침 있음 → 이 · 을 · 은"))) + cards(JO.map((j) => [j[0], j[1]] as const), s, { hot: s.on === 1 ? [0, 2, 4] : s.on === 2 ? [1, 3, 5] : [] }), taps: JO.map((x) => x[3]) },
    { k: "punc", icon: "❓", name: "문장 끝의 표정", lines: ["문장 끝에는 표정이 있어요.", "말을 마치면 마침표, 물어보면 물음표, 놀라거나 기쁘면 느낌표!"], ask: "부호를 눌러 어떻게 읽는지 들어 봐요!",
      fig: (s) => (s.t >= 0 ? pic(PU[s.t][2], "l") + `<p class="lzq">${PU[s.t][3].slice(0, -1)}<b>${PU[s.t][0]}</b></p>` : "") + cards(PU.map((p) => ["", `<big>${p[0]}</big>${p[1]}`] as const), s, { hot: s.on > 0 ? [0, 1, 2] : [], cls: "ltr" }), taps: PU.map((x) => [`${x[1]}예요.`, x[3]]) },
    { k: "greet", icon: "👋", name: "마음을 전하는 인사말", lines: ["때마다 어울리는 인사말이 있어요.", "인사를 하면 내 마음도 환해져요!"], ask: "이럴 땐 뭐라고 할까요? 눌러 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq">“${GR[s.t][2]}”</p>` : "") + cards(GR.map((x) => [x[0], x[1]] as const), s), taps: GR.map((x) => x[2]) },
    { k: "mim", icon: "✨", name: "소리와 모습을 흉내 내요", lines: ["반짝반짝, 깡충깡충! 흉내 내는 말을 넣으면 문장이 살아나요."], ask: "그림을 누르고 몸으로 따라 해 봐요!", fig: (s) => (s.t >= 0 ? `<p class="lzq">${MI[s.t][2]}</p>` : "") + cards(MI.map((x) => [x[0], x[1]] as const), s), taps: MI.map((x) => x[2]) },
    drill("or", "🚃", "문장 이어 만들기", practice("h", 3, "hsent")),
    drill("pu", "❗", "부호 붙이기", practice("h", 3, "hpun"))
  ]
};

const SEED = ["흙에 씨앗을 심어요.", "씨앗 위에 물을 줘요.", "작은 싹이 나와요.", "꽃이 활짝 피어요!"];
const RD: [string, string, string[], string][] = [["🐘", "코끼리", ["나는 몸이 아주 커요.", "귀가 부채처럼 펄럭여요.", "코가 아주아주 길어요."], ""], ["🍉", "수박", ["나는 둥글둥글 커다란 여름 과일이에요.", "겉은 초록색 줄무늬예요.", "속은 빨갛고, 까만 씨가 있어요."], ""], ["☂️", "우산", ["나는 비 오는 날에 나가요.", "활짝 펴면 지붕이 돼요.", "머리 위로 들고 다녀요."], ""]];
const DC: [string, string, string, string][] = [["🧊", "얼음", "어름", "소리는 어름처럼 들려도, 얼음이라고 써요."], ["🌸", "꽃이", "꼬치", "소리는 꼬치처럼 들려도, 꽃이라고 써요."], ["🎵", "음악", "으막", "소리는 으막처럼 들려도, 음악이라고 써요."], ["🚶", "걸어요", "거러요", "소리는 거러요처럼 들려도, 걸어요라고 써요."]];
const h4: Lesson = {
  hello: "쉿! 귀를 쫑긋, 눈을 반짝! 이야기 듣기 놀이를 해요.", done: "읽고, 듣고, 쓰기까지! 정말 멋져요. 퀴즈로 가 볼까요?",
  pages: [
    { k: "story", icon: "🌻", name: "차례대로 듣는 이야기", lines: SEED, ask: "처음부터 하나씩 눌러 이야기해 봐요!", fig: (s) => `<div class="lzcuts">${[1, 2, 3, 4].map((i) => `<button data-g="t:${i - 1}" class="${s.t === i - 1 || (s.t < 0 && s.on === i - 1) ? "on" : ""}${s.t < 0 && s.on < i - 1 ? " dim" : ""}">${pic(`art/code/cs-seed-${i}.webp`)}<i>${i}</i></button>`).join("")}</div>`, taps: ["맨 처음에, 흙에 씨앗을 심어요.", "그다음에, 씨앗 위에 물을 줘요.", "며칠이 지나자, 작은 싹이 나와요.", "마지막에, 꽃이 활짝 피어요!"] },
    { k: "who", icon: "🔍", name: "누가? 무엇을? 어디서?", lines: ["랑이가 마당에서 작은 상자를 찾았어요.", "이야기를 들을 때는 세 가지를 생각해요. 누가, 어디서, 무엇을!"], ask: "궁금한 것을 눌러 답을 찾아봐요!",
      fig: (s) => `<p class="lzq"><b class="${s.t === 0 ? "hl" : ""}">랑이가</b> <b class="${s.t === 1 ? "hl" : ""}">마당에서</b> <b class="${s.t === 2 ? "hl" : ""}">작은 상자를</b> 찾았어요.</p>` + cards([["art/quest/museum/tiger.webp", "누가?"], ["art/quest/honor/ho-yard.webp", "어디서?"], ["📦", "무엇을?"]], s, { hot: s.on > 0 ? [0, 1, 2] : [] }), taps: ["누가 찾았나요? 랑이가 찾았어요!", "어디서 찾았나요? 마당에서 찾았어요!", "무엇을 찾았나요? 작은 상자를 찾았어요!"] },
    { k: "riddle", icon: "🎭", name: "수수께끼는 끝까지!", lines: ["수수께끼는 끝까지 들어야 답이 보여요.", "실마리를 하나씩 모아 볼까요?"], ask: "실마리를 하나씩 들어 봐요!",
      fig: (s) => { const x = RD[s.a]; return pic(s.n > 3 ? x[0] : "❓", "l") + (s.n > 3 ? tag(x[1]) : "") + `<ol class="lzclue">${x[2].map((c, i) => `<li class="${i < s.n ? "on" : ""}">${i < s.n ? c : "💡 실마리 " + (i + 1)}</li>`).join("")}</ol>` + (s.n > 3 ? go("🔄 다른 수수께끼", "nx") : go(s.n < 3 ? "💡 실마리 듣기" : "🎉 답 보기")); },
      tap: (s, k) => { if (k === "nx") { s.a = (s.a + 1) % RD.length; s.n = 1; return RD[s.a][2][0]; } s.n = Math.min(4, s.n + 1); return s.n > 3 ? `답은 ${josa(RD[s.a][1], "이에요/예요")}!` : RD[s.a][2][s.n - 1]; } },
    { k: "note", icon: "💌", name: "초대장 읽기", lines: ["Pu언니가 생일 초대장을 보냈어요!", "안내문을 읽을 때는 언제, 어디서, 무엇을 하는지 찾아요."], ask: "초대장에서 궁금한 곳을 눌러 봐요!",
      fig: (s) => `<div class="lznote"><b>🎂 생일잔치에 와 주세요!</b>${[["📅 언제", "토요일 2시"], ["🏠 어디서", "Pu언니네 집"], ["🎁 가져올 것", "신나는 마음"]].map(([a, b], i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}"><i>${a}</i>${b}</button>`).join("")}${pic("art/chars/ch-pu-birthday.webp", "l")}</div>`, taps: ["언제 가나요? 토요일 두 시에 가요.", "어디로 가나요? Pu언니네 집으로 가요.", "무엇을 가져갈까요? 신나는 마음만 가져가요!"] },
    { k: "dict", icon: "👂", name: "소리와 글자가 달라요", lines: ["받아쓰기 비밀을 알려 줄게요!", "소리 나는 대로 쓰면 틀리는 낱말이 있어요."], ask: "낱말을 눌러 비밀을 알아봐요!",
      fig: (s) => (s.t >= 0 ? row(tag(`👂 ${DC[s.t][2]}`), tag(`✏️ <b>${DC[s.t][1]}</b>`)) : "") + cards(DC.map((d) => [d[0], d[1]] as const), s, { n: 2 }), taps: DC.map((x) => x[3]) },
    drill("sq", "🎞️", "이야기 차례 맞추기", practice("h", 4, "hseq")),
    drill("wr", "✏️", "듣고 써 보기", practice("h", 4, "trace:dict"))
  ]
};

const FEEL: [string, string][] = [["art/arts/face-happy.webp", "기쁘게"], ["art/arts/face-sad.webp", "슬프게"], ["art/arts/face-wow.webp", "놀라서"], ["art/arts/face-sleepy.webp", "졸리게"]];
const ECHO: [string, string][] = [["🐰", "토끼가 깡충깡충 뛰어요."], ["☀️", "아침 해가 방긋 웃어요."], ["🌧️", "비가 주룩주룩 내려요."], ["art/chars/ch-pu-laugh.webp", "Pu언니가 활짝 웃어요."]];
const mouth = (k: number) => `<svg class="lzmouth" viewBox="0 0 100 70" aria-hidden="true"><ellipse cx="50" cy="35" rx="${[30, 36, 40, 17, 12][k]}" ry="${[28, 17, 9, 22, 13][k]}" fill="#c2405a" stroke="#ff8f9f" stroke-width="7"/><ellipse cx="50" cy="${[50, 43, 38, 46, 41][k]}" rx="${[16, 18, 18, 9, 6][k]}" ry="${[8, 5, 3, 6, 3][k]}" fill="#ff9fb0"/></svg>`;
const h5: Lesson = {
  hello: "이번에는 멋진 이야기꾼이 되어 볼까요? 목소리를 준비해요!", done: "와, 진짜 이야기꾼 같아요! 이제 동화책을 읽어 볼까요?",
  pages: [
    { k: "mouth", icon: "👄", name: "입 풀기 체조", lines: ["말하기 전에 입을 풀어요.", "아, 에, 이, 오, 우! 입을 크게 움직여요."], ask: "글자를 누르고 따라 해 봐요!", fig: (s) => mouth(Math.max(0, s.t)) + cards(["아", "에", "이", "오", "우"].map((x) => ["", x] as const), s, { n: 5, cls: "ltr" }), taps: ["아! 입을 크게 벌려요.", "에! 입을 옆으로 벌려요.", "이! 이를 보이며 웃어요.", "오! 입술을 동그랗게 모아요.", "우! 입술을 쭉 내밀어요."] },
    { k: "pause", icon: "🫧", name: "쉬어 가며 읽기", lines: ["쉬지 않고 읽으면 무슨 말인지 몰라요.", "낱말 묶음마다 살짝 쉬어요. 콕, 콕, 콕!"], ask: "두 가지를 눌러 견주어 봐요!", fig: (s) => (s.t === 0 ? `<p class="lzq">랑이가방에서잠을자요</p>` : `<p class="lzq">랑이가 <i>∨</i> 방에서 <i>∨</i> 잠을 자요.</p>`) + cards([["art/arts/face-wow.webp", "붙여 읽기"], ["😊", "쉬어 읽기"]], s, { n: 2, hot: [Math.min(1, s.on)] }), taps: ["랑이가방에서잠을자요. 휴, 숨이 차요!", ["랑이가,", "방에서,", "잠을 자요.", "이제 잘 들리지요?"]] },
    { k: "feel", icon: "🎭", name: "마음을 담아 읽기", lines: ["같은 말도 마음에 따라 다르게 들려요.", "우리 집에 놀러 와! 하고 말해 볼까요?"], ask: "얼굴을 누르고 그 마음으로 말해 봐요!", fig: (s) => `<p class="lzq">“우리 집에 놀러 와!”</p>` + cards(FEEL, s, { n: 4 }), taps: ["활짝 웃으며 신나게 말해 봐요!", "눈물이 날 것처럼 작게 말해 봐요.", "눈을 동그랗게 뜨고 크게 말해 봐요!", "하품하며 천천히 말해 봐요."] },
    { k: "loud", icon: "📣", name: "알맞은 목소리 크기", lines: ["목소리도 크게, 작게 바꿀 수 있어요.", "생쥐처럼 속삭이고, 사자처럼 우렁차게!"], ask: "동물을 누르고 그 크기로 말해 봐요!", fig: (s) => `<div class="lzvol v${now(s, [1, 1])}">${"<i></i>".repeat(5)}</div>` + cards([["🐭", "속삭이기"], ["🐰", "말하기"], ["🦁", "우렁차게"]], s), taps: ["도서관에서는 생쥐처럼 소곤소곤 말해요.", "친구와는 토끼처럼 또박또박 말해요.", "여러 사람 앞에서는 사자처럼 크게 말해요!"] },
    { k: "echo", icon: "🎤", name: "메아리 놀이", lines: ["내가 먼저 읽으면, 메아리처럼 따라 해요!"], ask: "문장을 누르고, 듣고 나서 따라 읽어요!", fig: (s) => (s.t >= 0 ? `<p class="lzq">${ECHO[s.t][1]}</p>${s.n ? tag("🎤 이제 내 차례!") : tag("👂 잘 들어요")}` : "") + cards(ECHO.map((e) => [e[0], ""] as const), s, { n: 4 }), taps: ECHO.map((e) => [{ t: e[1], set: { n: 0 } }, { t: "이제 내 차례!", set: { n: 1 } }]) }
  ]
};
export const H = { h1, h2, h3, h4, h5 };
