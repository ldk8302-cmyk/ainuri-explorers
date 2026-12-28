/** 🔢 수학 1~5단계 수업(가게 너구리) */
import * as M from "../../art/mathArt";
import { NUM_KO, NW_KO } from "../../quiz/interactive";
import { josa } from "../../core/hangul";
import { cards, drill, many, now, pic, picks, practice, row, tag, tiles, type Lesson, type LS } from "./kit";

const nk = (n: number) => (n > 10 ? "열" : "") + NW_KO[(n - 1) % 10], sino = (n: number) => { const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10; return ((h ? (h > 1 ? NUM_KO[h] : "") + "백" : "") + (t ? (t > 1 ? NUM_KO[t] : "") + "십" : "") + (o ? NUM_KO[o] : "")) || "영"; };
const cnt = (n: number) => (n > 10 ? "열" : "") + (["", "한", "두", "세", "네"][n % 10] || nk(n).replace("열", n > 10 ? "" : "열")); // 세 개 · 열두 개
const FR = ["🍎", "🍌", "🍓", "🍇", "🍊", "🍪", "🥕", "🍬", "🍩", "🌰"];
const ten = [...Array(10)].map((_, i) => i + 1);
const nums = (L: number[], at: number, k = "t") => `<div class="lzabc n5">${L.map((n, i) => `<button data-g="${k}:${i}" class="${at === i ? "on" : ""}">${n}</button>`).join("")}</div>`;

const CMP: [number, number][] = [[3, 7], [8, 5], [2, 9], [6, 4]];
const m1: Lesson = {
  hello: "어서 오세요! 너구리 가게예요. 물건을 세면서 숫자랑 친해져요!", done: "숫자랑 단짝이 되었어요! 퀴즈로 뽐내 볼까요?",
  pages: [
    { k: "ten", icon: "🔟", name: "하나부터 열까지", lines: ["우리 가게에는 맛있는 것이 많아요.", "하나, 둘, 셋! 손가락으로 콕콕 짚으며 세어요."], ask: "숫자를 누르면 그만큼 나와요!", fig: (s) => { const n = s.t >= 0 ? s.t + 1 : 3; return many(FR[n - 1], n, n > 5 ? "sm" : "") + nums(ten, s.t); }, taps: ten.map((n) => `${ten.slice(0, n).map(nk).join(", ")}!`) },
    { k: "two", icon: "🗣️", name: "숫자를 읽는 두 가지 방법", lines: ["숫자는 이름이 두 개예요!", "물건을 셀 때는 하나, 둘, 셋.", "번호를 읽을 때는 일, 이, 삼."], ask: "숫자를 눌러 두 이름을 들어 봐요!", fig: (s) => { const n = s.t >= 0 ? s.t + 1 : 3; return `<div class="lztwo"><div class="${s.t < 0 && s.on === 1 ? "on" : ""}"><small>셀 때</small>${many("🍎", n, n > 4 ? "xs" : "sm")}<b>${nk(n)}</b></div><div class="${s.t < 0 && s.on === 2 ? "on" : ""}"><small>번호</small><span class="lzbus">${pic("🚌", "l")}<em>${n}</em></span><b>${sino(n)}</b></div></div>` + nums(ten, s.t); }, taps: ten.map((n) => `셀 때는 ${nk(n)}, 번호는 ${sino(n)}!`) },
    { k: "teen", icon: "🫘", name: "열 개 묶음", lines: ["물건이 많을 때는 열 개씩 묶어요.", "열 개 묶음 하나와 낱개 세 개는, 열셋!"], ask: "낱개를 더 놓아 봐요!", fig: (s) => { const n = s.t >= 0 ? s.t + 1 : 3; return M.tenFrame(10, n) + tag(`10 + ${n} = <b>${10 + n}</b>`) + nums(ten.slice(0, 9).map((x) => x + 10), s.t); }, taps: ten.slice(0, 9).map((n) => `열 개 묶음 하나와 낱개 ${cnt(n)} 개. ${nk(10 + n)}!`) },
    { k: "cmp", icon: "⚖️", name: "더 큰 수, 더 작은 수", lines: ["탑을 쌓으면 어느 수가 큰지 바로 알 수 있어요.", "더 높은 탑이 더 큰 수예요."], ask: "탑을 바꿔 가며 견주어 봐요!", fig: (s) => { const x = CMP[now(s, [0, 0])]; return M.towers(x) + cards(CMP.map((c) => ["", `${c[0]} · ${c[1]}`] as const), s, { n: 4, cls: "ltr sm" }); }, taps: CMP.map(([a, b]) => `${sino(a)}보다 ${josa(sino(b), "이/가")} 더 ${b > a ? "커요" : "작아요"}!`) },
    { k: "line", icon: "🐸", name: "숫자 길 폴짝폴짝", lines: ["숫자는 차례대로 줄을 서요.", "오른쪽으로 한 칸 가면 하나 커지고, 왼쪽으로 한 칸 가면 하나 작아져요."], ask: "한 칸씩 뛰어 봐요!", init: { n: 5 }, fig: (s) => M.frogPath(10, s.n, s.b) + `<div class="lzr"><button data-g="mv:0">◀ 하나 작게</button><button data-g="mv:1">하나 크게 ▶</button></div>`, tap: (s, _k, v) => { const d = v ? 1 : -1; if (s.n + d < 1 || s.n + d > 10) { s.b = 0; return "여기가 끝이에요. 반대쪽으로 가 봐요!"; } s.b = d; s.n += d; return `${sino(s.n - d)} ${d > 0 ? "다음" : "앞"}은 ${sino(s.n)}!`; } },
    drill("wr", "✏️", "숫자 써 보기", practice("m", 1, "trace")),
    drill("dt", "⭐", "점 잇기 놀이", practice("m", 1, "mdotg"))
  ]
};

const add = (s: LS) => [s.a + 1, s.b + 1];
const SUB: [number, number, string][] = [[5, 2, "🐟"], [6, 1, "🍪"], [7, 3, "🍓"], [8, 4, "🧁"]];
/** 이야기마다 [그림, 처음 수, 단추, 늘거나 줄어든 수] */
const STO: [string, number, string, number][] = [["🐣", 3, "새로 왔어요", 2], ["🍩", 4, "먹었어요", -1], ["🎁", 2, "받았어요", 2], ["🧒", 6, "내렸어요", -2]];
const m2: Lesson = {
  hello: "오늘은 가게에 물건이 들어오고 나가는 날! 더하기와 빼기를 해요.", done: "계산대 앞의 천재예요! 퀴즈를 풀어 볼까요?",
  pages: [
    { k: "join", icon: "🧺", name: "모으면 더하기", lines: ["Pu언니가 사과를 두 개와 세 개, 한 바구니에 모아요.", "모두 다섯 개! 모으는 것을 더하기라고 해요."], ask: "빨간 구슬과 파란 구슬을 골라 모아 봐요!", init: { a: 1, b: 2 },
      fig: (s) => { const [a, b] = add(s); return (s.t < 0 && s.on < 1 && !s.n ? row(many("🍎", 2, "sm"), "<i class='lzp1'>+</i>", many("🍎", 3, "sm")) : s.t < 0 && !s.n ? many("🍎", 5) : M.tenFrame(a, b)) + tiles(String(a), "+", String(b), "=", s.on > 0 ? String(a + b) : "?") + picks("a", ["1", "2", "3", "4", "5"], s.a, "r") + picks("b", ["1", "2", "3", "4", "5"], s.b, "b"); },
      tap: (s, k, v) => { if (k === "a") s.a = v; else s.b = v; s.n = 1; const [a, b] = add(s); return `${sino(a)} 더하기 ${josa(sino(b), "은/는")}, ${sino(a + b)}!`; } },
    { k: "split", icon: "🍪", name: "나누면 가르기", lines: ["과자 다섯 개를 두 접시에 나누어 담아요.", "하나와 넷, 둘과 셋. 나누는 방법이 여러 가지예요!"], ask: "가르는 방법을 골라 봐요!", fig: (s) => { const n = now(s, [0, 1]) + 1; return `<div class="lzvs dish"><div>${many("🍪", n, "sm")}<b>${n}</b></div><i>5</i><div>${many("🍪", 5 - n, "sm")}<b>${5 - n}</b></div></div>` + cards([1, 2, 3, 4].map((x) => ["", `${x} · ${5 - x}`] as const), s, { n: 4, cls: "ltr sm" }); }, taps: [1, 2, 3, 4].map((n) => `다섯은 ${josa(nk(n), "과/와")} ${josa(nk(5 - n), "으로/로")} 가를 수 있어요.`) },
    { k: "sub", icon: "🐟", name: "덜어 내면 빼기", lines: ["생선 다섯 개 가운데 두 개를 랑이가 냠냠 먹었어요.", "남은 생선은 세 개! 덜어 내는 것을 빼기라고 해요."], ask: "다른 것도 덜어 내 봐요!", fig: (s) => { const x = SUB[now(s, [0, 0])], gone = s.t >= 0 || s.on > 0; return `<div class="lzmany sm">${[...Array(x[0])].map((_, i) => pic(x[2], i >= x[0] - x[1] && gone ? "gone" : "")).join("")}</div>` + (s.t <= 0 && gone ? pic("art/quest/museum/tiger.webp") : "") + tiles(String(x[0]), "−", String(x[1]), "=", gone ? String(x[0] - x[1]) : "?") + cards(SUB.map((q) => [q[2], ""] as const), s, { n: 4 }); }, taps: SUB.map(([a, b]) => `${sino(a)} 빼기 ${sino(b)}. ${josa(nk(a - b), "이/가")} 남아요!`) },
    { k: "m10", icon: "🔟", name: "열을 만드는 짝꿍", lines: ["둘을 모아 열이 되는 짝꿍 수가 있어요.", "일곱의 짝꿍은 셋! 빈칸을 세어 보면 알아요."], ask: "수를 눌러 짝꿍을 찾아 봐요!", fig: (s) => { const n = s.t >= 0 ? s.t + 1 : 7; return M.tenFrame(n, s.t >= 0 || s.on > 0 ? 10 - n : 0) + tiles(String(n), "+", s.t >= 0 || s.on > 0 ? String(10 - n) : "?", "=", "10") + nums(ten.slice(0, 9), s.t); }, taps: ten.slice(0, 9).map((n) => `${nk(n)}의 짝꿍은, ${nk(10 - n)}!`) },
    { k: "sign", icon: "🔎", name: "더할까, 뺄까?", lines: ["이야기를 잘 들으면 더할지 뺄지 알 수 있어요.", "더 생기면 더하기, 없어지면 빼기!"], ask: "이야기를 눌러 봐요!", fig: (s) => (s.t >= 0 ? (STO[s.t][3] > 0 ? row(many(STO[s.t][0], STO[s.t][1], "sm"), "<i class='lzp1'>+</i>", many(STO[s.t][0], STO[s.t][3], "sm")) : row(...(s.t === 3 ? [pic("🚌", "l")] : []), many(STO[s.t][0], STO[s.t][1], "sm", -STO[s.t][3]))) + tiles(String(STO[s.t][1]), STO[s.t][3] > 0 ? "+" : "−", String(Math.abs(STO[s.t][3])), "=", String(STO[s.t][1] + STO[s.t][3])) : "") + cards([["🐣", "새로 왔어요"], ["🍩", "먹었어요"], ["🎁", "받았어요"], ["🚌", "내렸어요"]], s, { n: 2 }), taps: ["병아리 세 마리에 두 마리가 더 왔어요. 더하기! 모두 다섯 마리예요.", "도넛 네 개 가운데 하나를 먹었어요. 빼기! 세 개 남았어요.", "선물 두 개에 두 개를 더 받았어요. 더하기! 모두 네 개예요.", "버스에 여섯 명이 있다가 두 명이 내렸어요. 빼기! 네 명 남았어요."] },
    drill("sm", "🔗", "식과 답 잇기", practice("m", 2, "msum")),
    drill("kp", "🔟", "직접 계산하기", practice("m", 2, "mcalc", "m10k"))
  ]
};

const SH: [M.Sh, string, string, string, string][] = [["원", M.RED, "동그라미", "⚽", "동그라미는 뾰족한 곳이 없어요. 데굴데굴 굴러가요!"], ["세모", M.YEL, "세모", "🍕", "세모는 뾰족한 곳이 세 군데예요. 하나, 둘, 셋!"], ["네모", M.BLUE, "네모", "🎁", "네모는 뾰족한 곳이 네 군데예요. 하나, 둘, 셋, 넷!"]];
const PO: [string, string, string][] = [["cat-box-in", "안", "고양이가 상자 안에 쏙 들어갔어요."], ["cat-box-on", "위", "고양이가 상자 위에 올라갔어요."], ["cat-box-next", "옆", "고양이가 상자 옆에 있어요."], ["cat-table-under", "아래", "고양이가 탁자 아래에 숨었어요."]];
const CB: [number[][], number, number][] = [[[[2, 1]], 3, 0], [[[2, 1], [1]], 4, 0], [[[2, 2], [1]], 5, 0], [[[3, 1], [1, 1]], 6, 0]];
const m3: Lesson = {
  hello: "세상은 모양으로 가득해요! 나랑 모양 보물찾기를 해요.", done: "모양 박사가 되었어요! 퀴즈로 가 볼까요?",
  pages: [
    { k: "shape", icon: "🔺", name: "동그라미 · 세모 · 네모", lines: ["공은 동그라미, 피자 조각은 세모, 선물 상자는 네모!", "모양마다 뾰족한 곳의 수가 달라요."], ask: "모양을 눌러 살펴봐요!", fig: (s) => (s.t >= 0 ? row(M.shp1(SH[s.t][0], SH[s.t][1], 1, 0, 130), pic(SH[s.t][3], "l")) : "") + cards(SH.map((x) => [s.t < 0 && s.on === 0 ? x[3] : M.shp1(x[0], x[1], 1, 0, 70), x[2]] as const), s), taps: SH.map((x) => x[4]) },
    { k: "pos", icon: "📦", name: "어디에 있을까?", lines: ["장난꾸러기 고양이가 숨바꼭질을 해요.", "안, 위, 옆, 아래. 있는 곳을 말해 봐요!"], ask: "단추를 눌러 고양이를 찾아봐요!", fig: (s) => `<img class="lzscene" src="art/qscene/pos-${PO[now(s, [0, 0])][0]}.webp" alt="">` + picks("t", PO.map((x) => x[1]), s.t), taps: PO.map((x) => x[2]) },
    { k: "lr", icon: "👈", name: "오른쪽과 왼쪽", lines: ["토끼 왼쪽에는 곰, 오른쪽에는 강아지가 있어요.", "그림을 볼 때는 내 손과 같은 쪽을 생각해요."], ask: "친구를 눌러 봐요!", fig: (s) => cards([["🐻", "왼쪽"], ["🐰", "가운데"], ["🐶", "오른쪽"]], s, { hot: s.on === 0 ? [0, 2] : [] }), taps: ["곰은 토끼의 왼쪽에 있어요. 왼손을 들어 봐요!", "토끼는 한가운데에 있어요.", "강아지는 토끼의 오른쪽에 있어요. 오른손을 들어 봐요!"] },
    { k: "half", icon: "🦋", name: "반으로 접으면 똑같아요", lines: ["나비를 반으로 접으면 양쪽이 꼭 겹쳐요."], ask: "반쪽을 눌러 나머지를 펼쳐 봐요!", fig: (s) => { const L: M.Half[] = ["나비", "하트", "나무", "집"], on = s.t >= 0; const h = L[on ? s.t : 0]; return (on ? M.pic(120, 100, 190, `<path d="M60 4v92" stroke="${M.RED}" stroke-width="2" stroke-dasharray="6 6"/>` + M.g(60, 50, M.HALF[h]) + `<g transform="translate(60 50) scale(-1 1)">${M.HALF[h]}</g>`, h) : M.halfLeft(h)) + cards(L.map((x) => ["", x] as const), s, { n: 4 }); }, taps: ["짠! 나비가 활짝 펼쳐졌어요.", "짠! 예쁜 하트가 되었어요.", "짠! 멋진 나무가 되었어요.", "짠! 아늑한 집이 되었어요."] },
    { k: "cube", icon: "🧊", name: "숨은 쌓기나무 찾기", lines: ["쌓기나무를 셀 때는 아래에 숨은 것도 잊지 말아요.", "위에 하나가 있으면, 그 아래에도 꼭 있어요!"], ask: "번호를 눌러 세어 봐요!", fig: (s) => { const x = CB[now(s, [0, 0])]; return M.cubes(x[0]) + (s.t >= 0 ? tag(`<b>${x[1]}</b>개`) : "") + picks("t", ["①", "②", "③", "④"], s.t); }, taps: CB.map((x) => `${ten.slice(0, x[1]).map(nk).join(", ")}! 모두 ${cnt(x[1])} 개예요.`) },
    drill("ob", "🔗", "닮은 물건 잇기", practice("m", 3, "mobj")),
    drill("dr", "✏️", "모양 그려 보기", practice("m", 3, "trace:mshape"))
  ]
};

const PT: [string, string[], string][] = [["🍎🍌", ["🍎", "🍌"], "사과, 바나나! 사과, 바나나! 두 개가 되풀이돼요."], ["🐶🐱🐱", ["🐶", "🐱", "🐱"], "강아지, 고양이, 고양이! 세 개가 되풀이돼요."], ["🌙⭐☀️", ["🌙", "⭐", "☀️"], "달, 별, 해! 세 개가 되풀이돼요."]];
const SK: [number, string][] = [[2, "이, 사, 육, 팔, 십! 둘씩 커져요."], [5, "오, 십, 십오, 이십, 이십오! 다섯씩 커져요."], [10, "십, 이십, 삼십, 사십, 오십! 열씩 커져요."]];
const DAY = ["월", "화", "수", "목", "금", "토", "일"];
const m4: Lesson = {
  hello: "내 줄무늬 꼬리 좀 봐요! 까망, 회색, 까망, 회색. 이런 게 규칙이에요!", done: "규칙 탐정 완성! 퀴즈 사건을 풀러 가요!",
  pages: [
    { k: "pat", icon: "🔁", name: "되풀이되는 규칙", lines: ["똑같은 차례가 자꾸 되풀이되면 규칙이에요.", "한 묶음을 찾으면 다음에 올 것도 알 수 있어요!"], ask: "묶음을 골라 소리 내어 읽어 봐요!", fig: (s) => { const x = PT[now(s, [0, 0])]; return `<div class="lzpat">${[0, 1, 2].map(() => `<span class="${s.t >= 0 || s.on > 0 ? "u" : ""}">${x[1].map((e) => pic(e)).join("")}</span>`).join("")}</div>` + cards(PT.map((p) => ["", p[1].map((e) => pic(e)).join("")] as const), s); }, taps: PT.map((x) => x[2]) },
    { k: "sort", icon: "🧺", name: "나누는 기준 세우기", lines: ["물건을 정리할 때는 기준이 있어야 해요.", "같은 모양들도 색깔로, 또는 모양으로 나눌 수 있어요."], ask: "기준을 눌러 봐요!",
      fig: (s) => { const A: [M.Sh, string][][] = now(s, [2, 0]) === 2 ? [[["원", M.RED], ["세모", M.BLUE], ["원", M.BLUE], ["세모", M.RED]], []] : now(s, [2, 0]) === 0 ? [[["원", M.RED], ["세모", M.RED]], [["원", M.BLUE], ["세모", M.BLUE]]] : [[["원", M.RED], ["원", M.BLUE]], [["세모", M.RED], ["세모", M.BLUE]]]; return `<div class="lzvs dish">${A.filter((x) => x.length).map((g) => `<div>${g.map(([a, c]) => M.shp1(a, c, 1, 0, 60)).join("")}</div>`).join("")}</div>` + picks("t", ["🎨 색깔", "🔺 모양"], s.t); }, taps: ["색깔로 나누었어요. 빨강은 빨강끼리, 파랑은 파랑끼리!", "모양으로 나누었어요. 동그라미끼리, 세모끼리!"] },
    { k: "size", icon: "📏", name: "차례대로 줄 세우기", lines: ["길이나 크기를 견주어 줄을 세워요.", "띠는 한쪽 끝을 맞추면 길이를 알기 쉬워요."], ask: "어떻게 줄을 설까요?", fig: (s) => { const L = [4, 2, 7, 5], c = [M.RED, M.BLUE, M.YEL, M.GRN], o = s.t === 0 ? [1, 0, 3, 2] : s.t === 1 ? [2, 3, 0, 1] : [0, 1, 2, 3]; return `<div class="lzcol">${o.map((i) => M.ribbon(L[i], c[i], 210)).join("")}</div>` + picks("t", ["짧은 것부터", "긴 것부터"], s.t); }, taps: ["짧은 띠부터 한 줄로! 점점 길어져요.", "긴 띠부터 한 줄로! 점점 짧아져요."] },
    { k: "skip", icon: "🦘", name: "껑충껑충 뛰어 세기", lines: ["캥거루처럼 껑충껑충 뛰며 셀 수 있어요.", "둘씩, 다섯씩, 열씩! 커지는 만큼이 늘 같아요."], ask: "몇씩 뛸까요?", fig: (s) => { const n = SK[now(s, [0, 0])][0]; return `<div class="lzskip">${pic("🦘", "roo")}${[1, 2, 3, 4, 5].map((k) => `<span style="--i:${k - 1}"><em class="d${n}">${"<u></u>".repeat(n)}</em><b>${k * n}</b></span>`).join("")}</div>` + picks("t", ["둘씩", "다섯씩", "열씩"], s.t); }, taps: SK.map((x) => x[1]) },
    { k: "week", icon: "📅", name: "일주일도 규칙이에요", lines: ["월, 화, 수, 목, 금, 토, 일. 일주일이 지나면 다시 월요일!"], ask: "요일을 누르면 다음 요일이 나와요!", fig: (s) => `<div class="lzabc n7">${DAY.map((d, i) => `<button data-g="t:${i}" class="${s.t === i || (s.t >= 0 && (s.t + 1) % 7 === i) ? "on" : ""}">${d}</button>`).join("")}</div>` + (s.t >= 0 ? tiles(DAY[s.t], "→", DAY[(s.t + 1) % 7]) : ""), taps: DAY.map((d, i) => `${d}요일 다음은, ${DAY[(i + 1) % 7]}요일!`) },
    drill("pt", "🧩", "규칙 이어 놓기", practice("m", 4, "mpatt")),
    drill("ct", "🧺", "나누어 담기", practice("m", 4, "mcls"))
  ]
};

const SO: [M.Solid, string, string, string][] = [["상자", "상자 모양", "🎁", "상자 모양은 평평한 면이 있어요. 쌓기 좋아요!"], ["공", "공 모양", "⚽", "공 모양은 어디로든 데굴데굴 굴러가요!"], ["둥근기둥", "둥근기둥 모양", "🥁", "둥근기둥은 세우면 서고, 눕히면 굴러가요!"], ["고깔", "고깔 모양", "🍦", "고깔 모양은 끝이 뾰족하고, 바닥은 동그래요."]];
const n3 = (s: LS) => (s.a + 1) * 100 + s.b * 10 + s.n;
const m5: Lesson = {
  hello: "이제 큰 수의 세계예요! 생각 주머니를 활짝 열어요.", done: "생각 주머니가 쑥쑥 자랐어요! 퀴즈에 도전!",
  pages: [
    { k: "place", icon: "🏢", name: "백 · 십 · 일의 자리", lines: ["숫자는 자리에 따라 크기가 달라요.", "하나가 열 개 모이면 십, 십이 열 개 모이면 백!"], ask: "자리마다 숫자를 바꿔 봐요!", init: { a: 1, b: 3, n: 2 }, fig: (s) => M.blocks(0, s.a + 1, s.b, s.n) + `<div class="lznum"><b class="b">${s.a + 1}</b><b class="g">${s.b}</b><b class="y">${s.n}</b></div>` + `<div class="lz3">${[["h", "백", ["1", "2", "3"], s.a], ["d", "십", ["0", "1", "2", "3"], s.b], ["o", "일", ["0", "1", "2", "3"], s.n]].map(([k, w, L, at]) => `<span><i>${w}</i>${picks(k as string, L as string[], at as number)}</span>`).join("")}</div>`, tap: (s, k, v) => { if (k === "h") s.a = v; else if (k === "d") s.b = v; else s.n = v; return `${sino(n3(s))}!`; } },
    { k: "col", icon: "🧮", name: "자리를 맞춰 더하기", lines: ["스물넷 더하기 열셋을 해 볼까요?", "먼저 일의 자리끼리! 사 더하기 삼은 칠.", "다음은 십의 자리끼리! 이 더하기 일은 삼.", "그래서 답은 삼십칠이에요!"], ask: "단추를 눌러 다시 한 줄씩 해 봐요!", fig: (s) => { const k = s.t >= 0 ? s.t + 1 : s.on; return `<div class="lzside">${M.column(24, 13, "+", { o: k >= 1 ? "7" : "", t: k >= 2 ? "3" : "", hot: k === 1 ? "o" : k === 2 ? "t" : "" })}<div class="lzcol">${M.blocks(0, 0, 2, 4)}${M.blocks(0, 0, 1, 3)}</div></div>` + picks("t", ["① 일의 자리", "② 십의 자리", "③ 답"], s.t); }, taps: ["일의 자리부터! 사 더하기 삼은 칠.", "십의 자리! 이 더하기 일은 삼.", "답은 삼십칠!"] },
    { k: "carry", icon: "🎒", name: "열이 넘으면 이사 가요", lines: ["여덟 더하기 다섯은 열이 넘어요.", "먼저 열을 가득 채우고, 남은 셋을 붙이면 열셋!", "열 개 묶음은 십의 자리로 이사 가요."], ask: "다른 셈도 해 봐요!", fig: (s) => { const x = [[8, 5], [9, 4], [7, 6]][now(s, [0, 0, 0])]; return M.tenFrame(x[0], x[1]) + tiles(String(x[0]), "+", String(x[1]), "=", s.t >= 0 || s.on > 0 ? String(x[0] + x[1]) : "?") + picks("t", ["8 + 5", "9 + 4", "7 + 6"], s.t); }, taps: ["여덟에 둘을 채워 열! 남은 셋을 붙이면 열셋.", "아홉에 하나를 채워 열! 남은 셋을 붙이면 열셋.", "일곱에 셋을 채워 열! 남은 셋을 붙이면 열셋."] },
    { k: "solid", icon: "🧊", name: "만져 보는 입체도형", lines: ["이번에는 손으로 만질 수 있는 모양이에요.", "굴러갈까요? 쌓을 수 있을까요?"], ask: "모양을 눌러 봐요!", fig: (s) => (s.t >= 0 ? row(M.solid(SO[s.t][0], 130), pic(SO[s.t][2], "l")) : "") + cards(SO.map((x) => [M.solid(x[0], 70), x[1].replace(" 모양", "")] as const), s, { n: 4 }), taps: SO.map((x) => x[3]) },
    { k: "grp", icon: "🍓", name: "묶어서 세기", lines: ["딸기가 두 개씩 세 접시 있어요.", "이, 사, 육! 묶어서 세면 빨라요."], ask: "접시를 늘려 봐요!", init: { n: 3 }, fig: (s) => { const n = s.t >= 0 ? s.t + 1 : 3; return `<div class="lzplates">${[...Array(n)].map(() => `<span>${pic("🍓")}${pic("🍓")}</span>`).join("")}</div>` + tag(`2개씩 ${n}묶음 = <b>${2 * n}</b>`) + picks("t", ["1접시", "2접시", "3접시", "4접시", "5접시"], s.t); }, taps: [1, 2, 3, 4, 5].map((n) => `${[...Array(n)].map((_, i) => sino(2 * (i + 1))).join(", ")}! 모두 ${cnt(2 * n)} 개예요.`) },
    drill("rd", "🔗", "큰 수 읽기 짝 찾기", practice("m", 5, "mrd")),
    drill("rl", "🧺", "굴러갈까요?", practice("m", 5, "mroll")),
    drill("cl", "🔟", "자리 맞춰 셈하기", practice("m", 5, "mcol"))
  ]
};
export const MA = { m1, m2, m3, m4, m5 };
