/**
 * 66단계: 🔥 도전 수학 — 기본 다섯 단계와 주제는 같고, 두 번 생각해야 풀리는 문제예요
 * - 숫자만 키우지 않아요. 거꾸로 생각하기 · 두 가지 조건 함께 보기 · 한 단계 더 가기로 어렵게 만들어요.
 * - 틀린 보기는 "한 번만 생각했을 때 나오는 답"으로 만들어요(중간 답 · 거꾸로 셈한 답).
 */
import { R, rp, sh } from "../core/util";
import { josa } from "../core/hangul";
import { clock, countRows } from "../art/quizArt";
import { cubes, DOT_PICS, dotLine, money, numCards, shp1, shpRow, solid, BLUE, GRN, PUR, RED, YEL, type Sh, type Solid } from "../art/mathArt";
import { type Cells, cellPic, cornerDot, cutPic, CUTS, flipX, foldPic, openPic, pyramid, roadPic, splitRect, stackPic, triDots, turnR } from "../art/mathHard";
import { lineScene } from "../art/scene";
import { dots, findall, keypad, lab, match, slots, sort, trace } from "./interactive";
import { calcV, CC, CUBE, cubeN, J, LR, near, PEM, sent, sino, SOLN, uniq, up, WD } from "./lvmath";
import { type LRow, opt, ox, pick } from "./lvkit";

const L = (x: [string, string]) => lab(x[0], x[1]);
const big = (e: string) => `<span class="spic">${e}</span>`;
const ORDN = ["", "첫째", "둘째", "셋째", "넷째", "다섯째", "여섯째", "일곱째"];
const KID = ["지호", "민서", "하윤", "서아", "준이", "유나"];
const TH: [string, string, string][] = [["🍬", "사탕", "개"], ["🍓", "딸기", "개"], ["🍪", "쿠키", "개"], ["🌰", "밤", "개"], ["🎈", "풍선", "개"], ["🍊", "귤", "개"]];
const row = (e: string, n: number) => countRows(e, n);

// ═════════════ 1단계 숫자 탐험 ═════════════
const H1: LRow[] = [
  { d: 1, g: () => { const t = R(3, 9), o = R(1, 9), n = t * 10 + o; return trace(String(n), `10이 ${t}개, 1이 ${o}개인 수를 써요`, `십이 ${sino(t)} 개, 일이 ${sino(o)} 개인 수를 써요`, { big: "✏️", t: "trace:mhtens" }); } },
  { d: 1, g: () => { const p = rp(DOT_PICS), s = rp([2, 10, 20, 30]); return dots("lv:mhdot2", `${s}부터 2씩 뛰어 세며 점을 이어요`, p, p.pts.map((_, i) => String(s + i * 2))); } },
  { d: 2, g: () => { const t = R(2, 8), o = R(1, 9), n = t * 10 + o; return { t: "lv:mhwho", big: "🕵️", sub: `나는 ${t * 10}보다 크고 ${t * 10 + 10}보다 작아요. 낱개는 ${o}개예요. 나는 어떤 수일까요?`, opts: near(n, [n + 10, o * 10 + t, n - 10, t * 10 + (o % 9) + 1]), ans: String(n) }; }, w: 2 },
  { d: 2, g: () => { const n = R(21, 88), k = rp([10, -10]); return keypad("lv:mhten", `${n}보다 10 <b>${k > 0 ? "큰" : "작은"}</b> 수는 얼마일까요?`, n + k, String(n), `${sino(n)}보다 십 ${k > 0 ? "큰" : "작은"} 수는 얼마일까요?`, "expr"); } },
  { d: 2, g: () => { const [t, o] = pick([2, 3, 4, 5, 6, 7, 8, 9], 2), c = rp([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== o && v !== t)), ns = [...new Set([t * 10 + o, o * 10 + t, t * 10 + c, c * 10 + t])].sort((a, b) => b - a).map(String); return slots("lv:mhdesc", "order", "<b>큰 수</b>부터 차례로 놓아요", ns.map(() => null), ns, []); } },
  { d: 2, g: () => { const es = pick(LR, 7), k = R(2, 5), T = es[7 - k]; return { t: "lv:mhback", big: `<span class="lvline">${es.map((e) => `<i>${e[0]}</i>`).join("")}</span>`, bk: "html", sub: `오른쪽 끝이 맨 뒤예요. 뒤에서 ${ORDN[k]} 동물은 누구일까요?`, opts: sh([T, ...pick(es.filter((x) => x !== T), 3, [])]).slice(0, 4).map(L), ans: L(T) }; } },
  { d: 3, g: () => { const k = rp([2, 5, 10]), s = k === 2 ? R(6, 30) * 2 + 1 : k === 5 ? R(2, 12) * 5 : R(11, 49), dn = Math.random() < 0.4, ns = [0, 1, 2, 3].map((i) => s + (dn ? 4 - i : i) * k), a = dn ? s : s + 4 * k; return { t: "lv:mhskip", big: numCards([...ns, null]), bk: "svg", sub: "수가 몇씩 달라지나요? ❓에 올 수를 골라요", opts: near(a, [a + 1, a - 1, a + (dn ? -k : k), ns[3] + (dn ? -1 : 1)]), ans: String(a) }; }, w: 2 },
  { d: 3, g: () => { const a = R(12, 80), n = R(2, 5), b = a + n + 1; return keypad("lv:mhbetn", `${J(a, "과/와")} ${b} 사이에 있는 수는 모두 몇 개일까요?`, n, `${a} → ? → ${b}`, `${josa(sino(a), "과/와")} ${sino(b)} 사이에 있는 수는 모두 몇 개일까요?`, "expr"); }, w: 2 },
  { d: 3, g: () => { const V = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]; return sort("lv:mhpair", "둘씩 짝을 지어요. 짝이 딱 맞는 수와 하나가 남는 수로 나누어 담아요", "딱 맞아요", "하나 남아요", V.filter((v) => v % 2 === 0).map(String), V.filter((v) => v % 2).map(String), 6); } },
  { d: 3, g: () => { const a = R(2, 5) * 10, b = a + 20; const all = (lo: number, hi: number) => [...Array(hi - lo + 1)].map((_, i) => String(lo + i)); return findall("lv:mhrange", `${a}보다 크고 ${b}보다 작은 수를 모두 찾아요`, all(a + 1, b - 1), [...all(a - 9, a - 1), ...all(b + 1, b + 9)], 6, 3); } },
  { d: 3, g: () => { const n = R(3, 9) * 10, k = R(1, 3), yes = Math.random() < 0.5, m = yes ? n - k : n - k + rp([-1, 1]) || n - k - 1; return ox("lv:mhox1", `${J(n, "은/는")} ${m}보다 ${k} 큰 수예요.`, yes, `${m} → ${n}`, { bk: "expr", voice: `${josa(sino(n), "은/는")} ${sino(m)}보다 ${sino(k)} 큰 수예요. 맞으면 동그라미, 틀리면 엑스를 골라요` }); } },
  { d: 4, g: () => { const t = R(2, 6), o = R(11, 18), n = t * 10 + o; return { t: "lv:mhover", big: big("🥚"), bk: "html", sub: `달걀이 10개씩 ${t}판 있고, 낱개로 ${o}개 더 있어요. 모두 몇 개일까요?`, opts: near(n, [t * 10 + (o % 10), n + 10, t + o]), ans: String(n) }; }, w: 2 },
  { d: 4, g: () => { const c = pick([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), s = up(c), hi = Math.random() < 0.6, a = hi ? s[2] * 10 + s[1] : s[0] * 10 + s[1]; return { t: "lv:mhcard", big: numCards(c), bk: "svg", sub: `카드 두 장을 골라 두 자리 수를 만들어요. 만들 수 있는 <b>가장 ${hi ? "큰" : "작은"}</b> 수는?`, opts: near(a, hi ? [s[1] * 10 + s[2], s[2] * 10 + s[0], s[1] * 10 + s[0]] : [s[1] * 10 + s[0], s[0] * 10 + s[2], s[2] * 10 + s[0]]), ans: String(a) }; }, w: 2 },
  { d: 4, g: () => { const n = R(31, 78), a = n + R(1, 2), b = n - R(1, 3), T: [string, number][] = [[`${sino(n)}`, n], [`${a + 1}보다 1 작은 수`, a], [`10이 ${Math.floor(b / 10)}개, 1이 ${b % 10}개`, b]]; return { t: "lv:mhsay3", big: "🔍", sub: "가장 <b>큰</b> 수를 나타내는 것은 무엇일까요?", opts: sh(T.map((x) => x[0])), ans: T[1][0], long: true }; } },
  { d: 5, g: () => { const f = R(2, 5), b = R(2, 4), n = f + b - 1, k = rp(LR); return { t: "lv:mhline", big: big(k[0]), bk: "html", sub: `${josa(k[1], "은/는")} 앞에서 ${ORDN[f]}, 뒤에서 ${ORDN[b]}에 서 있어요. 줄을 선 동물은 모두 몇 마리일까요?`, opts: near(n, [f + b, f + b + 1, n - 1]), ans: String(n) }; }, w: 2 },
  { d: 5, g: () => { const o = R(1, 6), k = R(1, 3), t = o + k, n = t * 10 + o; return { t: "lv:mhclue", big: "🔐", sub: `비밀번호는 두 자리 수예요. 앞 숫자는 뒤 숫자보다 ${k} 커요. 두 숫자를 더하면 ${t + o}! 비밀번호는?`, opts: near(n, [o * 10 + t, (t + 1) * 10 + o - 1, (t - 1) * 10 + o + 1, n + 10]), ans: String(n) }; } }
];

// ═════════════ 2단계 연산 놀이 ═════════════
const H2: LRow[] = [
  { d: 1, g: () => { const a = R(6, 9), b = R(11 - a, 9), n = a + b; return { t: "lv:mhadd", big: `${a} + ${b} = ?`, sub: "10을 먼저 만들어 더해요. 얼마일까요?", voice: calcV(a, b, true), opts: near(n, [n + 1, n - 1, n - 10 > 1 ? n - 10 : n + 2]), ans: String(n) }; } },
  { d: 1, g: () => { const a = R(11, 18), b = R(a - 9, 9), n = a - b; return { t: "lv:mhsub", big: `${a} − ${b} = ?`, sub: "10에서 먼저 빼 봐요. 얼마일까요?", voice: calcV(a, b, false), opts: near(n, [n + 1, n - 1, 10 - (a - 10)]), ans: String(n) }; } },
  { d: 2, g: () => { const a = R(2, 8), c = rp([1, 2, 3, 4, 5, 6, 7].filter((v) => v !== a)), xs = sh([a, 10 - a, c]); return keypad("lv:mhsum3", "10이 되는 두 수를 먼저 찾으면 쉬워요. 모두 더하면?", 10 + c, `${xs.join(" + ")} = ?`, `${xs.map(sino).join(" 더하기 ")}. 모두 더하면 얼마일까요?`, "expr"); } },
  { d: 2, g: () => { const m = rp([2, 3, 4]), k = R(2, m === 4 ? 3 : 4), o = rp(TH); return { t: "lv:mhshare", big: row(o[0], m * k), bk: "html", sub: `${o[1]} ${m * k}개를 ${m}명이 똑같이 나누어 가져요. 한 명이 몇 개씩 가질까요?`, opts: near(k, [m === k ? k + 1 : m, k + 1, k - 1].filter((v) => v > 0)), ans: String(k) }; }, w: 2 },
  { d: 2, g: () => { const v = uniq(3, () => R(6, 16)), hi = Math.max(...v), E = v.map((n) => { if (Math.random() < 0.5) { const a = R(Math.max(1, n - 9), Math.min(9, n - 1)); return `${a} + ${n - a}`; } const b = R(2, 5); return `${n + b} − ${b}`; }); return { t: "lv:mhbig", big: "🏆", sub: "계산한 답이 가장 <b>큰</b> 식은 무엇일까요?", opts: E, ans: E[v.indexOf(hi)] }; } },
  { d: 3, g: () => { const a = R(5, 9), b = R(2, 4), c = R(2, 6), n = a - b + c; return keypad("lv:mhmix", "앞에서부터 차례로 셈해요", n, `${a} − ${b} + ${c} = ?`, `${sino(a)} 빼기 ${sino(b)} 더하기 ${josa(sino(c), "은/는")} 얼마일까요?`, "expr"); } },
  { d: 3, g: () => { const n = R(11, 15), hit = [...Array(9)].map((_, i) => i + 1).filter((a) => n - a > 0 && n - a < 10).map((a) => `${a} + ${n - a}`), miss = [n - 1, n + 1].flatMap((m) => [...Array(9)].map((_, i) => i + 1).filter((a) => m - a > 0 && m - a < 10).map((a) => `${a} + ${m - a}`)); return findall("lv:mhfind", `답이 ${J(n, "이/가")} 되는 식을 모두 찾아요`, hit, miss, 6, 3); } },
  { d: 3, g: () => { const [a, b] = pick(KID, 2), o = rp(TH), n = R(3, 7), k = R(2, 4), more = Math.random() < 0.5, m = more ? n + k : n - Math.min(k, n - 1), kk = Math.abs(m - n); return { t: "lv:mhmore", big: row(o[0], n), bk: "html", sub: `${josa(a, "은/는")} ${josa(o[1], "을/를")} ${n}개 가졌어요. ${josa(b, "은/는")} ${a}보다 ${kk}개 더 ${more ? "많이" : "적게"} 가졌어요. ${josa(b, "은/는")} 몇 개일까요?`, opts: near(m, [more ? n - kk : n + kk, kk, m + 1]), ans: String(m) }; }, w: 2 },
  { d: 3, g: () => { const a = R(1, 5), b = R(1, 4), c = R(1, 5), top = a + b + (b + c), k = rp([0, 1]); return { t: "lv:mhpyr", big: pyramid(k ? [[null], [a + b, b + c], [a, b, c]] : [[top], [a + b, null], [a, b, c]]), bk: "svg", sub: "아래 두 수를 더하면 위의 수가 돼요. ❓는 얼마일까요?", opts: near(k ? top : b + c, k ? [a + b + c, top + 1, top - 1] : [b + c + 1, b + c - 1, top]), ans: String(k ? top : b + c) }; }, w: 2 },
  { d: 4, g: () => { const n = R(3, 9), k = R(2, 6), out = Math.random() < 0.5; return { t: "lv:mhstart", big: big(out ? "🚌" : "🎈"), bk: "html", sub: out ? `버스에서 ${k}명이 내렸더니 ${n}명이 남았어요. 처음에는 몇 명이 타고 있었을까요?` : `풍선을 ${k}개 더 받았더니 모두 ${n + k}개가 되었어요. 처음에는 몇 개였을까요?`, opts: near(out ? n + k : n, out ? [Math.abs(n - k), n, n + k + 1] : [n + 2 * k, n + k, n + 1]), ans: String(out ? n + k : n) }; }, w: 2 },
  { d: 4, g: () => { const a = R(3, 8), b = R(2, 6), s = a + b, c = rp([...Array(s - 1)].map((_, i) => i + 1).filter((v) => v !== a && v !== b)); return { t: "lv:mhsame", big: sent(`${a} + ${b} = ${c} + □`), bk: "html", sub: "양쪽이 똑같아야 해요. □ 안에 들어갈 수는?", voice: `${sino(a)} 더하기 ${josa(sino(b), "과/와")} 같아지려면, ${sino(c)}에 얼마를 더해야 할까요?`, opts: near(s - c, [s, s - c + 1, s - c - 1]), ans: String(s - c) }; } },
  { d: 4, g: () => { const a = R(2, 5), b = rp([1, 2, 3, 4, 5].filter((v) => v !== a)), [x, y] = pick(["🍎", "🍌", "🍇", "🍊", "🍓"], 2); return { t: "lv:mhfruit", big: `<span class="eqrows"><span>${x} + ${x} = ${2 * a}</span><span>${x} + ${y} = ${a + b}</span></span>`, bk: "html", sub: `같은 그림은 같은 수예요. <b>둘째 줄에 새로 나온 과일</b>은 얼마일까요?`, voice: "같은 그림은 같은 수예요. 첫 줄에서 그림 하나가 얼마인지 먼저 찾아요. 둘째 줄의 다른 그림은 얼마일까요?", opts: near(b, [a, a + b, b + 1]), ans: String(b) }; }, w: 2 },
  { d: 5, g: () => { const [a, b] = pick(KID, 2), o = rp(TH), n = R(3, 6), k = R(1, 4); return { t: "lv:mhboth", big: big(o[0]), bk: "html", sub: `${josa(a, "은/는")} ${o[1]} ${n}개, ${josa(b, "은/는")} ${a}보다 ${k}개 더 많이 가졌어요. <b>두 사람</b>의 ${josa(o[1], "은/는")} 모두 몇 개일까요?`, opts: near(2 * n + k, [n + k, 2 * n + k + 1, 2 * n]), ans: String(2 * n + k) }; }, w: 2 },
  { d: 5, g: () => { const y = R(2, 6), k = rp([2, 4]), o = rp(TH), n = 2 * y + k; return { t: "lv:mhdiff", big: row(o[0], n), bk: "html", sub: `${o[1]} ${n}개를 형과 동생이 나누어 가져요. 형이 동생보다 ${k}개 더 많아요. <b>동생</b>은 몇 개일까요?`, opts: near(y, [y + k, n / 2, y + 1]), ans: String(y) }; } },
  { d: 5, g: () => { const P: [string, (a: number, b: number, c: number) => number][] = [["+, +", (a, b, c) => a + b + c], ["+, −", (a, b, c) => a + b - c], ["−, +", (a, b, c) => a - b + c], ["−, −", (a, b, c) => a - b - c]]; const [b, c] = pick([1, 2, 3, 4], 2), a = R(b + c + 1, 9), i = R(1, 2), n = P[i][1](a, b, c); return { t: "lv:mhsign", big: sent(`${a} ○ ${b} ○ ${c} = ${n}`), bk: "html", sub: "○ 안에 들어갈 기호를 차례대로 골라요", voice: `답이 ${josa(sino(n), "이/가")} 되려면 동그라미에 어떤 기호가 차례로 들어가야 할까요?`, opts: sh(P.map((x) => x[0])), ans: P[i][0] }; } }
];

// ═════════════ 3단계 도형 놀이 ═════════════
/** 돌려도 뒤집어도 모두 달라 보이는 3×3 무늬 */
export const PATS: Cells[] = [[[1, 1, 0], [0, 1, 0], [0, 0, 0]], [[1, 1, 1], [1, 0, 0], [0, 0, 0]], [[1, 1, 0], [0, 1, 0], [0, 1, 0]], [[1, 0, 0], [1, 1, 0], [0, 0, 1]], [[1, 1, 1], [0, 1, 1], [0, 0, 0]], [[0, 1, 1], [1, 1, 0], [0, 0, 0]]];
const SOL_R: [Solid, string][] = [["공", "나는 뾰족한 곳도, 평평한 곳도 없어요. 어느 쪽으로 밀어도 굴러가요."], ["상자", "나는 평평한 곳만 있어요. 밀어도 굴러가지 않고, 차곡차곡 쌓을 수 있어요."], ["둥근기둥", "나는 위와 아래가 동그랗고 평평해요. 눕히면 굴러가고, 세우면 쌓을 수 있어요."], ["고깔", "나는 바닥이 동그랗고, 위는 뾰족해요. 뾰족한 쪽에는 아무것도 쌓을 수 없어요."]];
const CORN: [Sh, string, number][] = [["세모", "세모", 3], ["네모", "네모", 4], ["육각", "육각형", 6]];
const H3: LRow[] = [
  { d: 1, g: () => { const a = pick(["원", "세모", "네모", "별", "하트"] as Sh[], 3), c = sh([RED, BLUE, YEL, GRN]), low = Math.random() < 0.5, q = a.map((s, i) => [s, c[i]] as [Sh, string]), A = q[low ? 0 : 2]; return { t: "lv:mhstack", big: stackPic(q), bk: "svg", sub: `모양 세 개를 겹쳐 놓았어요. <b>맨 ${low ? "아래" : "위"}</b>에 있는 모양은?`, opts: sh(q).map((x) => shp1(...x)), ans: shp1(...A) }; } },
  { d: 1, g: () => { const es = pick(LR, 6), i = R(0, 5), j = i < 3 ? i + 2 : i - 2, right = i < 3, b = right ? j - 1 : j + 1; return { t: "lv:mhmove", big: lineScene(es.map((x) => x[0])), bk: "svg", sub: `${es[i][1]}에서 ${right ? "오른쪽" : "왼쪽"}으로 <b>두 칸</b> 간 곳에 있는 동물은?`, opts: sh([es[j], es[b], es[i], rp(es.filter((_, k) => k !== i && k !== j && k !== b))]).map(L), ans: L(es[j]) }; } },
  { d: 2, g: () => { const s = rp(SOL_R); return { t: "lv:mhsol", big: "🕵️", sub: `${s[1]} 나는 누구일까요?`, opts: sh(SOL_R.map((x) => x[0])).map((x) => solid(x, 74)), ans: solid(s[0], 74) }; } },
  { d: 2, g: () => { const c = rp(CUTS.slice(0, 5)); return { t: "lv:mhcut", big: cutPic(c[0]), bk: "svg", sub: `점선을 따라 모두 자르면 ${josa(c[1], "이/가")} 몇 개 생길까요?`, opts: near(c[3], [c[3] + 1, c[3] - 1, c[3] + 2]), ans: String(c[3]) }; }, w: 2 },
  { d: 2, g: () => { const V = (c: Cells) => cellPic(c, 60, PUR); return sort("lv:mhsym", "반으로 접으면 꼭 겹치는 모양과 겹치지 않는 모양으로 나누어요", "꼭 겹쳐요", "안 겹쳐요", [V([[1, 1, 1], [0, 1, 0], [0, 1, 0]]), V([[1, 0, 1], [1, 1, 1], [1, 0, 1]]), V([[0, 1, 0], [1, 1, 1], [0, 1, 0]]), V([[1, 0, 1], [0, 1, 0], [0, 1, 0]])], [V([[1, 0, 0], [1, 0, 0], [1, 1, 0]]), V([[1, 1, 0], [0, 1, 1], [0, 0, 1]].map((r, y) => (y === 2 ? [0, 0, 0] : r))), V([[1, 0, 0], [1, 1, 0], [0, 1, 0]]), V([[1, 1, 0], [0, 1, 0], [0, 1, 0]])], 6); } },
  { d: 3, g: () => { const [a, b] = pick(CORN, 2), x = R(1, 3), y = R(1, 2), n = a[2] * x + b[2] * y; return { t: "lv:mhcorn", big: shpRow([...Array(x).fill([a[0], BLUE]), ...Array(y).fill([b[0], YEL])]), bk: "svg", sub: "그림에 있는 뾰족한 곳은 모두 몇 군데일까요?", opts: near(n, [n + 1, n - 1, x + y, n + 2]), ans: String(n) }; } },
  { d: 3, g: () => { const p = rp(PATS), A = flipX(p), o = [p, turnR(p), turnR(turnR(p)), turnR(A)].map((c) => cellPic(c)).filter((x) => x !== cellPic(A)); return { t: "lv:mhflip", big: cellPic(p, 110), bk: "svg", sub: "이 무늬 바로 <b>오른쪽</b>에 거울을 세워요. 거울에는 어떻게 비칠까요?", opts: sh([cellPic(A), ...pick([...new Set(o)], 3)]), ans: cellPic(A) }; }, w: 2 },
  {
    d: 3, g: () => {
      const x = R(1, 4), y = R(1, 3), T = rp(LR), at = `${x},${3 - y}`, bad = pick([[y, 3 - x], [x - 1, 3 - y], [x, 4 - y], [Math.min(4, x + 1), 3 - y], [0, 0], [4, 3], [2, 1]].filter(([a, b]) => a >= 0 && a < 5 && b >= 0 && b < 4 && !(a === 0 && b === 3)).map((v) => v.join()).filter((v) => v !== at), 3), oth = pick(LR.filter((e) => e !== T), 3);
      return { t: "lv:mhroad", big: roadPic([{ e: "🚩", x: 0, y: 3 }, { e: T[0], x, y: 3 - y }, ...[...new Set(bad)].map((v, i) => ({ e: oth[i][0], x: +v.split(",")[0], y: +v.split(",")[1] }))]), bk: "svg", sub: `🚩에서 <b>오른쪽으로 ${x}칸, 위로 ${y}칸</b> 가요. 누구를 만날까요?`, voice: `깃발에서 오른쪽으로 ${["", "한", "두", "세", "네"][x]} 칸, 위로 ${["", "한", "두", "세"][y]} 칸 가요. 누구를 만날까요?`, opts: sh([T, ...oth]).map(L), ans: L(T) };
    }, w: 2
  },
  { d: 4, g: () => { const p = rp(PATS), A = turnR(p), o = [turnR(turnR(p)), turnR(turnR(turnR(p))), p, flipX(A)]; return { t: "lv:mhturn", big: cellPic(p, 110), bk: "svg", sub: "시곗바늘이 도는 쪽(오른쪽)으로 <b>한 번</b> 돌려 눕히면 어떤 모양이 될까요?", opts: sh([cellPic(A), ...pick([...new Set(o.map((c) => cellPic(c)))].filter((x) => x !== cellPic(A)), 3)]), ans: cellPic(A) }; }, w: 2 },
  { d: 4, g: () => { const [x, y] = [R(0, 1), R(0, 2)] as [number, number], y2 = rp([0, 1, 2].filter((v) => v !== y)), h: [number, number][] = Math.random() < 0.5 ? [[x, y]] : [[x, y], [1 - x, y2]], m = (a: [number, number][]) => a.map(([p, q]) => [1 - p, q] as [number, number]), ud = (a: [number, number][]) => a.map(([p, q]) => [p, (q + 1) % 3] as [number, number]); return { t: "lv:mhfold", big: foldPic(h), bk: "svg", sub: "색종이를 반으로 접어 구멍을 뚫었어요. 펼치면 어떤 모양일까요?", opts: sh([openPic(h, m(h)), openPic(h, h), openPic(h, []), openPic(h, ud(m(h)))]), ans: openPic(h, m(h)) }; }, w: 2 },
  { d: 4, g: () => { const h = rp(CUBE.filter((x) => cubeN(x) <= 6)), n = cubeN(h), T = R(n + 2, 10); return { t: "lv:mhcube", big: cubes(h), bk: "svg", sub: `쌓기나무 ${T}개가 필요해요. 그림의 나무에 몇 개를 더 가져와야 할까요?`, opts: near(T - n, [n, T, T - n + 1, T - n - 1]), ans: String(T - n) }; }, w: 2 },
  { d: 5, g: () => { const n = rp([2, 3, 3]); return { t: "lv:mhrects", big: splitRect(n), bk: "svg", sub: "작은 네모도 있고, 붙여서 만든 큰 네모도 있어요. 네모는 <b>모두</b> 몇 개일까요?", opts: n === 2 ? ["2", "3", "4"] : ["3", "4", "5", "6"], ans: n === 2 ? "3" : "6" }; } },
  { d: 5, g: () => { const s = pick(LR, 4), Q = R(0, 3); return { t: "lv:mhrank", big: big("🏁"), bk: "html", sub: `달리기를 했어요. ${josa(s[1][1], "은/는")} ${s[0][1]} 바로 다음, ${josa(s[2][1], "은/는")} ${s[1][1]} 바로 다음에 들어왔어요. ${josa(s[3][1], "은/는")} 맨 꼴찌예요. <b>${Q + 1}등</b>은 누구일까요?`, opts: sh(s).map(L), ans: L(s[Q]) }; } }
];

// ═════════════ 4단계 규칙 찾기 ═════════════
const NTH = ["", "", "", "", "", "", "", "일곱", "여덟", "아홉", "열", "열한", "열두"];
const UN: number[][] = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]];
const arrow = (x: string, y: string) => `<span class="lvgrp">${x}<b class="lvop">→</b>${y}</span>`;
const H4: LRow[] = [
  { d: 1, g: () => { const u = rp([[0, 0, 1, 1], [0, 1, 1, 2], [0, 1, 2, 1], [0, 0, 1, 2]]), em = pick(PEM, 4), len = R(6, 7), s = [...Array(len)].map((_, i) => em[u[i % 4]]), a = em[u[len % 4]]; return { t: "lv:mhpat4", big: `${s.join(" ")} ❓`, sub: "몇 개가 한 묶음일까요? ❓에 올 것을 골라요", opts: sh(em), ans: a }; }, w: 2 },
  { d: 2, g: () => { const [a, b] = pick(["원", "세모", "네모", "별", "하트"] as Sh[], 2), [c, d] = pick([RED, BLUE, YEL, GRN], 2), k = rp([0, 1]), M = (s: Sh, co: string, z: number) => shp1(s, co, z, 0, 62), A = k ? M(b, d, 0.5) : M(b, d, 1); return { t: "lv:mhana", big: `<span class="eqrows">${k ? arrow(M(a, c, 1), M(a, c, 0.5)) + arrow(M(b, d, 1), "❓") : arrow(M(a, c, 0.5), M(a, c, 1)) + arrow(M(b, d, 0.5), "❓")}</span>`, bk: "html", sub: "윗줄이 어떻게 바뀌었나요? 아랫줄도 똑같이 바꾸면?", opts: sh([M(b, d, 1), M(b, d, 0.5), M(a, d, k ? 0.5 : 1), M(b, c, k ? 0.5 : 1)]), ans: A }; } },
  { d: 2, g: () => { const S3 = ["원", "세모", "네모", "별"] as Sh[], a = rp(S3), c = rp([[RED, "빨갛고"], [BLUE, "파랗고"], [YEL, "노랗고"]]), oc = [RED, BLUE, YEL, GRN].filter((x) => x !== c[0]), os = S3.filter((x) => x !== a), V = (s: Sh, co: string, z = 1) => shp1(s, co, z, 0, 62), nm = { 원: "동그라미", 세모: "세모", 네모: "네모", 별: "별" } as Record<string, string>; return findall("lv:mhtwo", `${c[1]} ${nm[a]}인 것을 모두 찾아요`, [V(a, c[0]), V(a, c[0], 0.65)], [...oc.slice(0, 2).map((x) => V(a, x)), ...os.slice(0, 2).map((x) => V(x, c[0]))], 6, 2); } },
  { d: 2, g: () => { const k = R(2, 5), plus = Math.random() < 0.7, xs = uniq(3, () => R(plus ? 1 : 6, plus ? 8 : 12)), f = (v: number) => (plus ? v + k : v - k), a = f(xs[2]); return { t: "lv:mhbox", big: `<span class="eqrows">${xs.map((v, i) => `<span>${v} → 📦 → ${i < 2 ? f(v) : "❓"}</span>`).join("")}</span>`, bk: "html", sub: "요술 상자에 수를 넣으면 규칙대로 바뀌어 나와요. ❓는 얼마일까요?", opts: near(a, [xs[2], plus ? xs[2] - k : xs[2] + k, a + 1, f(xs[1])]), ans: String(a) }; }, w: 2 },
  { d: 2, g: () => { const st = rp([1, 3]), s = R(0, 3), k = (i: number) => (s + i * st) % 4; return { t: "lv:mhcor", big: `<span class="lvgrp">${[0, 1, 2, 3].map((i) => cornerDot(k(i), 54)).join("")}${cornerDot(null, 54)}</span>`, bk: "html", sub: "빨간 점이 귀퉁이를 따라 움직여요. 다음에는 어디에 있을까요?", opts: [0, 1, 2, 3].map((i) => cornerDot(i, 74)), ans: cornerDot(k(4), 74) }; } },
  { d: 3, g: () => { const i = R(0, 6), k = R(3, 6), a = WD[(i + k) % 7]; return { t: "lv:mhday", big: "📅", sub: `오늘은 ${WD[i]}이에요. ${k}일 뒤는 무슨 요일일까요?`, opts: opt(a, [WD[(i + k + 1) % 7], WD[(i + k + 6) % 7], WD[(i + 7 - k) % 7], WD[(i + k + 2) % 7]].filter((x) => x !== a)), ans: a }; } },
  { d: 3, g: () => { const u = rp(UN.slice(1)), n = R(9, 12), em = pick(PEM, 3), s = [...Array(6)].map((_, i) => em[u[i % 3]]), a = em[u[(n - 1) % 3]], ks = [...new Set(u)].map((k) => em[k]); return { t: "lv:mhnth", big: `${s.join(" ")} …`, sub: `이 규칙대로 계속 놓으면 <b>${NTH[n]} 번째</b>에는 무엇이 올까요?`, opts: sh(ks.concat(pick(PEM.filter((x) => !em.includes(x)), 3 - ks.length))), ans: a }; }, w: 2 },
  { d: 3, g: () => { const k = rp([2, 3, 5]), s = k * R(1, 3), i = R(1, 3), ns = [0, 1, 2, 3, 4].map((j) => s + j * k), bad = ns[i] + rp([-1, 1]); ns[i] = bad; return { t: "lv:mhbad", big: numCards(ns), bk: "svg", sub: "규칙대로 뛰어 세는데 <b>잘못 쓴 수</b>가 하나 있어요. 어느 것일까요?", opts: sh([bad, ...pick(ns.filter((v) => v !== bad), 3)]).map(String), ans: String(bad) }; } },
  { d: 3, g: () => { const n = R(3, 4), a = (n * (n + 1)) / 2; return { t: "lv:mhtri", big: `<span class="lvgrp">${[1, 2, 3, 4].slice(0, n - 1).map((i) => triDots(i, 92)).join("")}<b class="lvop">❓</b></span>`, bk: "html", sub: "바둑돌이 규칙대로 늘어나요. ❓에는 바둑돌이 몇 개일까요?", opts: near(a, [a - 1, a + 1, a - n + 1]), ans: String(a) }; } },
  { d: 4, g: () => { const [ns, a, w] = rp([[[1, 2, 4, 7], 11, [10, 9, 8]], [[3, 4, 6, 9], 13, [12, 11, 10]], [[2, 4, 8, 16], 32, [18, 24, 20]], [[1, 3, 6, 10], 15, [14, 13, 12]], [[20, 19, 17, 14], 10, [11, 13, 12]], [[1, 1, 2, 3, 5], 8, [6, 7, 9]]] as [number[], number, number[]][]); return { t: "lv:mhgrow", big: numCards([...ns, null]), bk: "svg", sub: "늘어나거나 줄어드는 수가 조금씩 달라져요. ❓에 올 수는?", opts: near(a, w), ans: String(a) }; } },
  { d: 4, g: () => { const u = rp([[0, 0, 1], [0, 1, 1], [0, 1, 2, 0]]), em = pick(["🍎", "🍌", "🍇", "🍊", "🍓"], 3), n = u.length === 3 ? 9 : 12, m = u.length * 2, c = u.filter((v) => v === 0).length * (n / u.length); return keypad("lv:mhhow", `이 규칙대로 ${n}개를 놓아요. <b>맨 처음에 놓은 과일</b>은 모두 몇 개가 될까요?`, c, `${[...Array(m)].map((_, i) => em[u[i % u.length]]).join(" ")} …`, `이 규칙대로 ${n === 9 ? "아홉" : "열두"} 개를 놓으면, 맨 처음에 놓은 과일은 모두 몇 개일까요?`, "pic"); } },
  {
    d: 4, g: () => {
      const s = pick(["원", "세모", "네모", "별", "하트"] as Sh[], 3), c = pick(CC, 2), it = (i: number) => [s[i % 3], c[i % 2], i % 2 ? 0.6 : 1] as [Sh, string, number], n = R(5, 6), A = it(n), V = (x: [Sh, string, number]) => shp1(x[0], x[1], x[2]);
      return { t: "lv:mh3way", big: shpRow([...[...Array(n)].map((_, i) => it(i)), null]), bk: "svg", sub: "모양, 색깔, 크기가 함께 바뀌어요. ❓에 올 것은?", opts: sh([V(A), V([A[0], c[(n + 1) % 2], A[2]]), V([A[0], A[1], A[2] === 1 ? 0.6 : 1]), V([s[(n + 1) % 3], A[1], A[2]])]), ans: V(A) };
    }, w: 2
  },
  { d: 5, g: () => { const a = R(1, 3), b = R(10, 14), p = R(1, 2), q = rp([-1, 1]), ns = [a, b, a + p, b + q, a + 2 * p, b + 2 * q], A = a + 3 * p; return { t: "lv:mhtwin", big: numCards([...ns, null]), bk: "svg", sub: "두 가지 규칙이 번갈아 나와요. 한 칸씩 건너뛰며 봐요. ❓에 올 수는?", opts: near(A, [b + 3 * q, A + 1, ns[5] + 1]), ans: String(A) }; }, w: 2 },
  {
    d: 5, g: () => {
      const e = pick(PEM, 4), B = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]], G = B.map((r) => r.map((v) => e[v])), r = R(0, 3), c = R(0, 3), hide = sh([...Array(16)].map((_, i) => i)).filter((i) => Math.floor(i / 4) !== r).slice(0, 4);
      return { t: "lv:mhsudo", big: `<span class="sudo s4">${G.map((w, j) => w.map((x, i) => { const q = j === r && i === c, h = hide.includes(j * 4 + i); return `<i${q ? ' class="q"' : ""}>${q ? "?" : h ? "" : x}</i>`; }).join("")).join("")}</span>`, bk: "html", sub: "가로줄과 세로줄마다 네 그림이 한 번씩만 들어가요. ❓에 들어갈 것은?", opts: sh(e), ans: G[r][c] };
    }, w: 2
  }
];

// ═════════════ 5단계 생각 쑥쑥 ═════════════
const carry = (plus: boolean) => { for (;;) { const a = plus ? R(15, 58) : R(31, 92), b = R(13, plus ? 39 : 58); if (plus ? (a % 10) + (b % 10) > 10 && a + b < 100 : a % 10 < b % 10 && a - b > 8) return [a, b, plus ? a + b : a - b]; } };
const H5: LRow[] = [
  { d: 1, g: () => { const r = R(2, 5), c = R(3, 5), o = rp(TH); return { t: "lv:mhmul", big: `<span class="lvgrp grps">${[...Array(r)].map(() => `<span class="grpb">${countRows(o[0], c, 3)}</span>`).join("")}</span>`, bk: "html", sub: `${josa(o[1], "이/가")} 한 접시에 ${c}개씩, 접시가 ${r}개 있어요. 모두 몇 개일까요?`, opts: near(r * c, [r + c, r * c + c, r * c - 1]), ans: String(r * c) }; } },
  { d: 2, g: () => { const [a, b, n] = carry(true); return keypad("lv:mhcar", "일의 자리부터 더해요. 10이 넘으면 앞으로 하나 올려 줘요", n, `${a} + ${b} = ?`, calcV(a, b, true), "expr"); }, w: 2 },
  { d: 2, g: () => { const k = pick(KID, 3), hi = Math.random() < 0.5; return { t: "lv:mhtall", big: "📏", sub: `${josa(k[0], "은/는")} ${k[1]}보다 키가 크고, ${josa(k[2], "은/는")} ${k[1]}보다 키가 작아요. 키가 <b>가장 ${hi ? "큰" : "작은"}</b> 어린이는?`, opts: sh(k), ans: hi ? k[0] : k[2] }; } },
  { d: 2, g: () => { const s = R(1, 6), k = R(2, 4); return { t: "lv:mhhour", big: `<span class="clkrow">${clock(s, 0, 104, true)}<b>→</b>${clock(s + k, 0, 104, true)}</span>`, bk: "html", sub: "놀이를 시작한 시각과 끝난 시각이에요. 몇 시간 동안 놀았을까요?", opts: near(k, [k + 1, k - 1, s + k]).map((x) => x + "시간"), ans: k + "시간" }; } },
  { d: 3, g: () => { const [a, b, n] = carry(false); return { t: "lv:mhbor", big: `${a} − ${b} = ?`, sub: "일의 자리에서 뺄 수 없으면 10을 빌려 와요. 얼마일까요?", voice: calcV(a, b, false), opts: near(n, [n + 10, n - 10, n + 2 * ((b % 10) - (a % 10)) > 0 ? n + 10 - 2 * (10 - (b % 10) + (a % 10)) + 10 : n + 1, n + 1], 10), ans: String(n) }; }, w: 2 },
  { d: 3, g: () => { const have = rp([5, 6, 7, 8, 9]), use = R(2, have - 2); return { t: "lv:mhshop", big: money(0, 1, have - 5, 0), bk: "svg", sub: `이 돈으로 ${use * 100}원짜리 과자를 하나 샀어요. 얼마가 남을까요?`, opts: near((have - use) * 100, [have * 100, use * 100, (have - use + 1) * 100], 100).map((x) => x + "원"), ans: (have - use) * 100 + "원" }; }, w: 2 },
  { d: 3, g: () => { const c = up(pick([1, 2, 3, 4, 5, 6, 7, 8, 9], 3)), hi = Math.random() < 0.5, V = (x: number[]) => x[0] * 100 + x[1] * 10 + x[2], a = hi ? V([c[2], c[1], c[0]]) : V(c); return { t: "lv:mhcard3", big: numCards(sh(c)), bk: "svg", sub: `카드 세 장을 모두 써서 만들 수 있는 <b>가장 ${hi ? "큰" : "작은"}</b> 수는?`, opts: near(a, hi ? [V([c[2], c[0], c[1]]), V([c[1], c[2], c[0]]), V(c)] : [V([c[0], c[2], c[1]]), V([c[1], c[0], c[2]]), V([c[2], c[1], c[0]])]), ans: String(a) }; } },
  { d: 3, g: () => { const n = rp([6, 8, 9, 10, 12]), ds = [2, 3, 4, 5].filter((d) => n % d === 0 && n / d > 1), k = rp(ds), o = rp(TH); return { t: "lv:mhbag", big: row(o[0], n), bk: "html", sub: `${o[1]} ${n}개를 한 봉지에 ${k}개씩 담아요. 봉지는 몇 개 필요할까요?`, opts: near(n / k, [k === n / k ? k + 1 : k, n / k + 1, n / k - 1, n - k]), ans: String(n / k) }; } },
  { d: 4, g: () => { const h = R(1, 4), t = R(11, 16), n = h * 100 + t * 10; return { t: "lv:mhhun", big: "🧮", sub: `100이 ${h}개, 10이 ${t}개인 수는 얼마일까요?`, opts: near(n, [h * 100 + t, n - 100, n + 100, h * 100 + (t % 10) * 10], 10), ans: String(n) }; } },
  { d: 4, g: () => { const a = R(2, 3), b = R(2, 3); return { t: "lv:mhbal2", big: `<span class="eqrows"><span>🍉<b>=</b>${"🍎".repeat(a)}</span><span>🍎<b>=</b>${"🍓".repeat(b)}</span></span>`, bk: "html", sub: "양쪽의 무게가 같아요. 수박 1개는 딸기 몇 개와 무게가 같을까요?", opts: near(a * b, [a + b, a, a * b + 1]), ans: String(a * b) }; }, w: 2 },
  { d: 4, g: () => { const a = R(2, 3); return { t: "lv:mhwear", big: `<span class="eqrows"><span>${["👕", "👚", "👔"].slice(0, a).join(" ")}</span><span>👖 🩳</span></span>`, bk: "html", sub: `윗옷 ${a}벌과 바지 2벌이 있어요. 하나씩 골라 입는 방법은 모두 몇 가지일까요?`, opts: near(a * 2, [a + 2, a, a * 2 + 1]), ans: String(a * 2) }; } },
  { d: 4, g: () => { const k = pick(KID, 4); return { t: "lv:mhtall4", big: "🏃", sub: `${josa(k[0], "은/는")} ${k[1]}보다 빨라요. ${josa(k[1], "은/는")} ${k[2]}보다 빨라요. ${josa(k[3], "은/는")} ${k[0]}보다 빨라요. <b>둘째</b>로 빠른 어린이는?`, opts: sh(k), ans: k[0] }; } },
  { d: 4, g: () => { const s = R(1, 8), k = R(1, 3), e = s + k; return { t: "lv:mhhalf", big: clock(s, 0, 150), bk: "svg", sub: `지금 시각에서 ${k}시간 30분이 지나면 몇 시 몇 분일까요?`, opts: opt(`${e}시 30분`, [`${e}시`, `${e + 1}시 30분`, `${s}시 30분`]), ans: `${e}시 30분` }; } },
  { d: 5, g: () => { const d = R(1, 3), c = R(1, 3), t = d + c, legs = d * 4 + c * 2; return { t: "lv:mhlegs", big: big("🐔🐶"), bk: "html", sub: `닭과 강아지가 모두 ${t}마리 있어요. 다리를 세어 보니 모두 ${legs}개예요. 강아지는 몇 마리일까요?`, opts: near(d, [c, t, d + 1, d - 1].filter((v) => v > 0)), ans: String(d) }; }, w: 2 },
  { d: 5, g: () => { const n = R(4, 6), k = R(2, 3); return { t: "lv:mhgap", big: `<span class="lvline">${"<i>🌳</i>".repeat(n)}</span>`, bk: "html", sub: `나무 ${n}그루가 한 줄로 서 있어요. 나무와 나무 사이는 ${k}걸음이에요. 첫 나무에서 끝 나무까지 몇 걸음일까요?`, opts: near((n - 1) * k, [n * k, (n - 1) * k + 1, n + k]), ans: String((n - 1) * k) }; } },
  { d: 5, g: () => { const e = pick(["🍎", "🍌", "🍇", "🍊"], 3), a = R(2, 4), b = R(1, 3), c = rp([1, 2, 3, 4, 5].filter((v) => v !== a)); return { t: "lv:mhfr3", big: `<span class="eqrows"><span>${e[0]} + ${e[0]} + ${e[0]} = ${a * 3}</span><span>${e[0]} + ${e[1]} = ${a + b}</span><span>${e[1]} + ${e[2]} = ${b + c}</span></span>`, bk: "html", sub: "같은 그림은 같은 수예요. <b>셋째 줄에 새로 나온 과일</b>은 얼마일까요?", opts: near(c, [a, b, b + c, c + 1]), ans: String(c) }; }, w: 2 }
];

export const MATH_H: LRow[][] = [H1, H2, H3, H4, H5];

/** 도전 수학: 푸는 방법(답은 말하지 않아요) */
export const MATH_WAY_H: Record<string, string> = {
  mhdot2: "2씩 뛰어 세요. 지금 누른 수에서 두 번 이어 세면 다음 수가 나와요.", mhwho: "먼저 앞 숫자를 정해요. 두 수 사이에 있는 수는 앞 숫자가 모두 같아요. 그다음 낱개를 뒤에 붙여요.",
  mhten: "10이 하나 늘거나 줄면 앞 숫자만 바뀌어요. 뒤 숫자는 그대로예요!", mhdesc: "앞 숫자가 큰 수부터 찾아요. 앞 숫자가 같으면 뒤 숫자를 견주어요.", mhback: "맨 뒤에 손가락을 대고, 앞으로 오면서 ‘첫째, 둘째’ 하고 세어 봐요.",
  mhskip: "바로 옆에 있는 두 수가 얼마나 다른지 먼저 세어 봐요. 그만큼 또 뛰면 돼요.", mhbetn: "앞의 수 바로 다음 수부터 손가락을 하나씩 펴며 세요. 끝의 수는 세지 않아요!", mhpair: "손가락을 그 수만큼 펴고 둘씩 짝지어 봐요. 10은 딱 맞으니까 뒤 숫자만 봐도 돼요.",
  mhrange: "작은 쪽 수보다 큰지, 큰 쪽 수보다 작은지 두 가지를 모두 확인해요.", mhover: "낱개가 10개를 넘었어요. 낱개에서 10개를 묶으면 한 판이 더 생겨요!", mhcard: "앞자리에 놓을 카드를 먼저 정하고, 남은 카드에서 뒷자리를 골라요.",
  mhsay3: "보기를 하나씩 숫자로 바꾸어 적어 봐요. 그다음 크기를 견주어요.", mhline: "동그라미를 그려 봐요. 그 동물 앞에 몇 마리, 뒤에 몇 마리가 있나요? 그 동물은 한 번만 세어요.", mhclue: "더해서 그 수가 되는 두 숫자를 찾아보고, 그중에 앞 숫자가 더 큰 것을 골라요.",
  mhadd: "큰 수가 10이 되려면 몇이 더 필요한가요? 작은 수에서 그만큼 떼어 주고, 남은 것을 더해요.", mhsub: "10에서 먼저 빼고, 남은 낱개를 다시 더해 봐요.", mhsum3: "더해서 10이 되는 짝을 먼저 찾아요. 순서를 바꾸어 더해도 답은 같아요.",
  mhshare: "한 명에게 하나씩 차례로 나누어 주는 것처럼 짚어 봐요. 모두 똑같아야 해요.", mhbig: "식을 하나씩 계산해서 답을 견주어 봐요.", mhmix: "앞의 두 수를 먼저 셈하고, 그 답에 마지막 수를 셈해요.", mhfind: "카드마다 두 수를 더해 봐요. 하나 많거나 하나 적은 것은 아니에요!",
  mhmore: "누가 더 많이 가졌는지 먼저 생각해요. 더 많으면 더하고, 더 적으면 빼요.", mhpyr: "❓ 바로 아래에 있는 두 수를 찾아 더해요.", mhstart: "이야기를 거꾸로 돌려 봐요. 내린 사람은 다시 태우고, 받은 것은 다시 돌려줘요.",
  mhsame: "한쪽을 먼저 계산해요. 다른 쪽도 그 수가 되려면 얼마가 더 필요한가요?", mhfruit: "첫 줄부터 풀어요. 똑같은 수 두 개를 더해 그 수가 되는 것은 무엇인가요?", mhboth: "두 번 셈해야 해요. 먼저 두 번째 친구가 가진 수를 구하고, 두 사람 것을 더해요.",
  mhdiff: "형에게 더 많은 만큼 먼저 주고, 남은 것을 둘이 똑같이 나누어 봐요.", mhsign: "보기의 기호를 하나씩 넣어 계산해 봐요. 답이 맞는 것을 찾아요.",
  mhstack: "다른 모양에 가려져 있으면 아래에 있는 거예요. 하나도 안 가려진 것은 맨 위예요.", mhmove: "지금 있는 자리는 세지 않아요. 옆 칸부터 하나, 둘 세며 가요.", mhsol: "설명을 하나씩 읽으며 맞지 않는 모양을 지워 봐요. 굴러가나요? 쌓을 수 있나요?",
  mhcut: "선으로 나누어진 조각을 손가락으로 하나씩 짚으며 세어 봐요.", mhsym: "가운데를 접는다고 생각해요. 왼쪽과 오른쪽이 똑같이 겹치나요?", mhcorn: "모양 하나에 뾰족한 곳이 몇 군데인지 세고, 차례로 더해요.",
  mhflip: "거울에서는 왼쪽과 오른쪽이 바뀌어요. 위와 아래는 그대로예요.", mhroad: "먼저 오른쪽으로 간 칸에 손가락을 대고, 거기서 위로 올라가요. 깃발 칸은 세지 않아요.", mhturn: "맨 윗줄이 어디로 가는지 봐요. 오른쪽으로 돌리면 윗줄은 오른쪽 줄이 돼요.",
  mhfold: "접은 선에서 가까운 구멍은 펼쳐도 가까이 있어요. 양쪽이 거울처럼 똑같아야 해요.", mhcube: "그림의 나무가 몇 개인지 먼저 세어요. 거기서 필요한 수까지 이어 세어 봐요.", mhrects: "한 칸짜리, 두 칸짜리, 전체를 차례로 세어서 모두 더해요.",
  mhrank: "종이에 동그라미를 줄지어 그리고, 이야기대로 이름을 하나씩 놓아 봐요.",
  mhpat4: "소리 내어 읽으며 처음 그림이 다시 나오는 곳을 찾아요. 거기까지가 한 묶음이에요.", mhana: "윗줄에서 무엇이 바뀌고 무엇이 그대로인지 봐요. 모양, 색깔, 크기를 하나씩 살펴요.", mhtwo: "두 가지를 모두 봐요. 색이 맞는지, 모양이 맞는지 하나씩 확인해요.",
  mhbox: "첫 줄과 둘째 줄에서 들어간 수와 나온 수가 얼마나 다른지 세어 봐요.", mhcor: "점이 어느 쪽으로 한 칸씩 가는지 손가락으로 따라가 봐요.", mhday: "내일부터 하루씩 손가락을 접으며 요일을 세어 봐요. 오늘은 세지 않아요.",
  mhnth: "몇 개가 한 묶음인지 찾고, 이어서 놓는다고 생각하며 번호를 세어 봐요.", mhbad: "수가 몇씩 커지는지 앞에서부터 세어 봐요. 갑자기 다르게 뛰는 곳이 있어요.", mhtri: "맨 아랫줄이 한 개씩 늘어나요. 바로 앞 그림에 새 줄을 더해 봐요.",
  mhgrow: "옆 수와 얼마나 다른지 사이에 적어 봐요. 그 수들에도 규칙이 있어요.", mhhow: "한 묶음에 그 과일이 몇 개 있나요? 묶음이 몇 번 되풀이되는지 세어 봐요.", mh3way: "모양만 보고 한 번, 색깔만 보고 한 번, 크기만 보고 한 번. 세 번 나누어 봐요.",
  mhtwin: "첫째, 셋째, 다섯째 수만 따로 읽어 봐요. 규칙이 보여요!", mhsudo: "❓가 있는 가로줄을 먼저 봐요. 네 그림 가운데 아직 없는 것이 무엇인가요?",
  mhmul: "한 접시에 있는 수만큼씩 뛰어 세어요. 접시 수만큼 뛰면 돼요.", mhcar: "일의 자리끼리 더해 10이 넘으면, 10은 십의 자리로 보내요.", mhtall: "세 친구를 그림처럼 줄 세워 봐요. 가운데는 누구인가요?", mhhour: "짧은바늘이 몇 칸 움직였는지 세어 봐요.",
  mhbor: "십의 자리에서 10을 빌려 와 일의 자리에 더한 다음 빼요. 십의 자리는 하나 줄어요!", mhshop: "먼저 가진 돈이 얼마인지 세어요. 거기서 과자 값을 빼요.", mhcard3: "맨 앞자리가 가장 중요해요. 맨 앞, 가운데, 끝 차례로 카드를 골라요.", mhbag: "봉지에 담는 것처럼 손가락으로 묶어 가며 몇 묶음인지 세어 봐요.",
  mhhun: "10이 열 개 모이면 100이 하나 돼요. 100을 하나 더 만들고 남은 것을 봐요.", mhbal2: "사과 하나를 딸기로 바꾸어 봐요. 사과가 여러 개면 그만큼 되풀이해요.", mhwear: "윗옷 하나를 고르고 바지를 바꾸어 입혀 봐요. 그다음 윗옷도 똑같이 해요.", mhtall4: "앞에서 달리는 어린이부터 이름을 줄 세워 봐요.",
  mhhalf: "먼저 시간만큼 짧은바늘을 옮기고, 그다음 30분을 더해요.", mhlegs: "모두 닭이라면 다리가 몇 개일까요? 닭을 강아지로 하나 바꿀 때마다 다리가 2개 늘어요.", mhgap: "나무가 아니라 나무와 나무 ‘사이’를 세어 봐요. 사이는 나무보다 하나 적어요.", mhfr3: "첫 줄부터 차례로 풀어요. 알아낸 수를 다음 줄에 넣어 봐요."
};
