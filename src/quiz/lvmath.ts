/**
 * 65단계: 수학 다섯 단계 — 숫자 탐험 · 연산 놀이 · 도형 놀이 · 규칙 찾기 · 생각 쑥쑥
 * - 단계마다 주제가 하나예요. 한 단계 안에서도 쉬운 것(d:1)에서 어려운 것(d:5)으로 차근차근 올라가요.
 * - 그림(art/mathArt.ts)은 문제의 수로 그려서, 그림을 세면 바로 답이 나와요.
 * - 틀린 보기는 아이가 실제로 헷갈리는 것(하나 더·하나 덜·자리 바꿔 쓰기·거꾸로 셈하기)으로 만들어요.
 */
import { R, rp, sh } from "../core/util";
import { jo, josa } from "../core/hangul";
import { DIGS } from "../data/strokes";
import { clock, countRows } from "../art/quizArt";
import { cornerPic, cubes, cup, column, blocks, BUILDS, buildPic, COLN, DOTS, DOT_PICS, dotCard, dotLine, growRow, groups2, halfLeft, halfRight, HALVES, hidden, holeBoard, joinPic, JOINS, matrix, money, numCards, numTable, POLY, poly, ribbon, shapeField, shp1, shpRow, solid, strip, tenFrame, topView, towers, BLUE, GRN, PUR, RED, YEL, type Sh, type Solid } from "../art/mathArt";
import { crowd, lineScene, posScene, scene, SHAPE_PICS, type Bg, type Pos } from "../art/scene";
import { dots, findall, keypad, lab, match, NUM_KO, slots, sort, speak, trace } from "./interactive";
import { OBJ } from "./math";
import { type LRow, opt, ox, pick } from "./lvkit";

// ── 수 읽기 ──
export const NW = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
const D = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
/** 한자어 수 읽기(0~9999): 345 → 삼백사십오 */
export function sino(n: number): string {
  if (!n) return "영";
  return [[1000, "천"], [100, "백"], [10, "십"], [1, ""]].map(([u, w]) => { const k = Math.floor(n / +u) % 10; return k ? (k === 1 && u !== 1 ? "" : D[k]) + w : ""; }).join("");
}
/** 정답 가까이의 헷갈리는 수(하나 더·덜 …) */
export const numOpts = (a: number, lo: number, hi: number, n = 4) => {
  const s = new Set([a]);
  for (let t = 0; s.size < n && t < 80; t++) { const v = a + R(-3, 3); if (v >= lo && v <= hi) s.add(v); }
  for (let v = lo; s.size < n && v <= hi; v++) s.add(v);
  return sh([...s]).map(String);
};
/** 정답 + 직접 고른 오답(겹치거나 음수면 빼고, 모자라면 step만큼 떨어진 수로 채워요) */
export const near = (a: number, bad: number[], step = 1, n = 4) => {
  const s = new Set([a]);
  for (const v of sh(bad)) if (s.size < n && v >= 0) s.add(v);
  for (let k = 1; s.size < n && k < 12; k++) for (const v of [a + k * step, a - k * step]) if (s.size < n && v >= 0) s.add(v);
  return sh([...s]).map(String);
};
/** 서로 다른 수 n개 */
export const uniq = (n: number, f: () => number) => { const s = new Set<number>(); for (let t = 0; s.size < n && t < 300; t++) s.add(f()); return [...s]; };
export const up = (a: number[]) => [...a].sort((x, y) => x - y);
const two = (e: string, a: number, b: number, op = "+") => `<span class="lvgrp">${countRows(e, a)}<b class="lvop">${op}</b>${countRows(e, b)}</span>`;
const goneRows = (e: string, a: number, b: number) => { let i = 0; return countRows(e, a).replace(/<i>/g, () => (i++ >= a - b ? '<i class="gone">' : "<i>")); };
const splitArt = (top: string, l: string, r: string, up2 = false) => `<span class="lvsplit${up2 ? " up" : ""}"><b>${top}</b><span class="lvlegs"><i></i><i></i></span><span class="lvbot"><b>${l}</b><b>${r}</b></span></span>`;
/** 큰 수를 소리로 읽을 때는 우리말로(300 → 삼백) */
export const calcV = (a: number, b: number, plus: boolean) => `${sino(a)} ${plus ? "더하기" : "빼기"} ${josa(sino(b), "은/는")} 얼마일까요?`;
export const J = (n: number, p: string) => josa(String(n), p);

// ── 장면 재료 ──
const SC: [string, string, string, Bg, string][] = [
  ["🐶", "강아지", "마리", "yard", "🐱"], ["🐱", "고양이", "마리", "yard", "🐶"], ["🐥", "병아리", "마리", "yard", "🐔"], ["🦆", "오리", "마리", "pond", "🐸"], ["🐸", "개구리", "마리", "pond", "🦆"],
  ["🐟", "물고기", "마리", "sea", "🦀"], ["🦀", "게", "마리", "sea", "🐟"], ["🍎", "사과", "개", "table", "🍊"], ["🍊", "귤", "개", "table", "🍎"], ["🍪", "쿠키", "개", "table", "🍩"],
  ["🦋", "나비", "마리", "sky", "🐝"], ["🎈", "풍선", "개", "sky", "⭐"], ["⚽", "공", "개", "room", "🧸"], ["🧸", "곰 인형", "개", "room", "⚽"], ["🌷", "튤립", "송이", "yard", "🦋"]
];
/** 식을 크게 보여 줘요 */
export const sent = (s: string) => `<span class="lvsent meq">${s}</span>`;
const PLACE: Record<Bg, string> = { yard: "마당에", pond: "연못가에", sea: "바다에", table: "식탁 위에", sky: "하늘에", room: "방에", plain: "그림에" };
function countScene(lo: number, hi: number, extra = true) {
  const o = rp(SC), n = R(lo, hi), k = extra ? R(1, Math.min(4, Math.max(1, 22 - n))) : 0;
  return { o, n, big: crowd(o[3], k ? [[o[0], n], [o[4], k]] : [[o[0], n]], `${o[1]} 장면`) };
}
export const LR: [string, string][] = [["🐶", "강아지"], ["🐱", "고양이"], ["🐰", "토끼"], ["🐻", "곰"], ["🐷", "돼지"], ["🐸", "개구리"], ["🦊", "여우"], ["🐼", "판다"], ["🐯", "호랑이"], ["🐵", "원숭이"]];
const ORD = ["첫째", "둘째", "셋째", "넷째", "다섯째"];

// ═════════════ 1단계 숫자 탐험: 수 세기 · 숫자 읽고 쓰기 · 수의 크기와 순서 ═════════════
const M1: LRow[] = [
  { d: 1, g: () => { const o = rp(OBJ), n = R(1, 10); return { t: "lv:mcnt2", big: countRows(o[0], n), bk: "html", sub: `${josa(o[1], "은/는")} 몇 ${o[2]}일까요?`, opts: numOpts(n, 1, 10), ans: String(n) }; }, w: 2 },
  { d: 1, g: () => { const { o, n, big } = countScene(2, 7); return { t: "lv:mscn", big, bk: "svg", sub: `${PLACE[o[3]]} ${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요?`, opts: numOpts(n, 1, 9), ans: String(n) }; }, w: 2 },
  { d: 1, g: () => { const n = R(1, 10); return { t: "lv:mframe", big: tenFrame(n), bk: "svg", sub: "구슬은 모두 몇 개일까요?", opts: numOpts(n, 1, 10), ans: String(n) }; } },
  { d: 1, g: () => { const n = R(1, 9); return { t: "lv:mpick", big: String(n), bk: "expr", sub: "숫자와 같은 수만큼 점이 있는 카드를 골라요", opts: numOpts(n, 1, 9).map((x) => dotCard(+x)), ans: dotCard(n) }; } },
  { d: 1, g: () => { const n = R(1, 10); return { t: "lv:mread", big: String(n), bk: "expr", sub: "이 수를 바르게 읽은 것은 무엇일까요?", opts: opt(NW[n - 1], NW), ans: NW[n - 1] }; } },
  { d: 1, g: () => { const n = R(1, 10); return { t: "lv:mhear", f: "listen", x: { say: NW[n - 1], lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 숫자를 골라요", voice: NW[n - 1], opts: numOpts(n, 1, 10), ans: String(n) }; } },
  { d: 1, g: () => { const { o, n, big } = countScene(2, 7, false), yes = Math.random() < 0.5, m = yes ? n : n + rp([-1, 1]); return ox("lv:mox1", `${josa(o[1], "이/가")} ${m}${o[2]} 있어요.`, yes, big); } },
  { d: 2, g: () => { const n = rp(DIGS.filter((d) => d !== "0")); return trace(n, `숫자 ${n}${jo(NUM_KO[+n], "을/를")} 따라 써 봐요`, `숫자 ${NUM_KO[+n]}${jo(NUM_KO[+n], "을/를")} 따라 써 봐요`); } },
  { d: 2, g: () => { const o = rp(OBJ), n = R(1, 9); return trace(String(n), `${josa(o[1], "을/를")} 세어 보고 숫자를 써요`, `${josa(o[1], "을/를")} 세어 보고 숫자를 써요`, { big: countRows(o[0], n), t: "trace:count" }); } },
  { d: 2, g: () => match("lv:mdots", "숫자와 같은 수의 점을 이어요", uniq(4, () => R(1, 9)).map((n) => [String(n), dotCard(n)])) },
  { d: 2, g: () => { const o = rp(OBJ), n = R(3, 10); return keypad("lv:mcnt", `${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요? 세어서 숫자를 눌러요`, n, countRows(o[0], n), undefined, "html"); } },
  { d: 2, g: () => { const row = pick(LR, 5), k = R(0, 4), A = row.map((x) => lab(x[0], x[1])); return { t: "lv:mord1", big: `<span class="lvline">🚩${row.map((e) => `<i>${e[0]}</i>`).join("")}</span>`, bk: "html", sub: `🚩 깃발 바로 옆이 첫째예요. ${ORD[k]} 동물은 누구일까요?`, opts: sh(pick(A.filter((_, i) => i !== k), 3).concat(A[k])), ans: A[k] }; } },
  { d: 2, g: () => { const s = R(1, 6), h = R(1, 3), a = s + h; return { t: "lv:mgap", big: numCards([0, 1, 2, 3, 4].map((i) => (i === h ? null : s + i))), bk: "svg", sub: "수가 차례로 놓여 있어요. ❓에 들어갈 수는?", opts: numOpts(a, 1, 10), ans: String(a) }; } },
  { d: 2, g: () => { const ns = uniq(3, () => R(1, 9)), hi = Math.random() < 0.5, a = hi ? Math.max(...ns) : Math.min(...ns); return { t: "lv:mcmp3", big: towers(ns), bk: "svg", sub: `가장 <b>${hi ? "큰" : "작은"}</b> 수는 무엇일까요?`, opts: ns.map(String), ans: String(a) }; } },
  {
    d: 2, g: () => {
      const pool = sh(SC.filter((x) => x[3] === "yard" || x[3] === "table")).slice(0, 3), ns = sh([R(2, 3), R(4, 5), R(6, 8)]), less = Math.random() < 0.4;
      const i = ns.indexOf(less ? Math.min(...ns) : Math.max(...ns));
      return { t: "lv:mmore", big: crowd("yard", pool.map((x, k) => [x[0], ns[k]] as [string, number]), "여러 가지"), bk: "svg", sub: `가장 <b>${less ? "적은" : "많은"}</b> 것은 무엇일까요?`, opts: sh(pool.map((x) => lab(x[0], x[1]))), ans: lab(pool[i][0], pool[i][1]) };
    }
  },
  { d: 2, g: () => { const o = rp(OBJ), n = R(1, 10); return speak("lv:msay", `🎤 ${josa(o[1], "은/는")} 몇 ${o[2]}일까요? 말로 대답해요`, NW[n - 1], "ko-KR", { big: countRows(o[0], n), bk: "html", voice: `${josa(o[1], "은/는")} 몇 ${o[2]}일까요? 세어 보고 말로 대답해요`, alt: [String(n), sino(n), ...(n <= 4 ? [["한", "두", "세", "네"][n - 1] + " " + o[2]] : [])] }); } },
  { d: 2, g: () => ({ t: "lv:mzero", ...rp([{ big: tenFrame(0), bk: "svg" as const, sub: "틀 안에 구슬이 하나도 없어요. 몇 개일까요?" }, { big: `<span class="lvsent">🐸 → 💨</span>`, bk: "html" as const, sub: "개구리가 모두 집에 갔어요. 연못에 남은 개구리는 몇 마리일까요?" }, { big: numCards([3, 2, 1, null]), bk: "svg" as const, sub: "하나씩 작아져요. ❓에 들어갈 수는?" }]), opts: ["0", "1", "2"], ans: "0" }) },
  { d: 3, g: () => { const p = rp(DOT_PICS); return dots("lv:mdotg", "1부터 차례로 눌러 점을 이어요. 어떤 그림이 나올까요?", p, p.pts.map((_, i) => String(i + 1))); }, w: 2 },
  { d: 3, g: () => { const inc = Math.random() < 0.5, n = inc ? R(1, 9) : R(2, 10), a = inc ? n + 1 : n - 1; return { t: inc ? "lv:mup1" : "lv:mdn1", big: String(n), bk: "expr", sub: `${n}보다 1 <b>${inc ? "큰" : "작은"}</b> 수는 무엇일까요?`, opts: near(a, [inc ? n - 1 : n + 1, n], 1), ans: String(a) }; } },
  {
    d: 3, g: () => {
      const n = R(3, 9), off = (k: number) => (k === n ? n - 1 : k), o = sh([n - 2, n - 1, n + 1].filter((v) => v >= 1 && v <= 9)).map(off);
      return findall("lv:msame", `${J(n, "을/를")} 나타내는 카드를 모두 찾아요`, [String(n), NW[n - 1], sino(n), dotCard(n)], [dotCard(o[0]), NW[o[1 % o.length] - 1], String(o[2 % o.length]), sino(o[0])], 6, 3);
    }
  },
  { d: 3, g: () => { const s = R(4, 10), k = R(3, 4); return { t: "lv:mback", big: numCards([...Array(k)].map((_, i) => s - i).concat(null as never)), bk: "svg", sub: "🚀 로켓 발사! 거꾸로 세어요. ❓에 올 수는?", voice: "로켓 발사! 거꾸로 세어요. 빈칸에 올 수는?", opts: near(s - k, [s - k + 2, s + 1, s - k - 1]), ans: String(s - k) }; } },
  { d: 3, g: () => { const n = R(1, 9); return trace(String(n + 1), `${n} 다음에 오는 수를 써요`, `${n} 다음에 오는 수를 써요`, { big: `${n} → ?`, t: "trace:mnext" }); } },
  { d: 3, g: () => { const n = R(1, 9); return trace(String(n), "잘 듣고 들은 숫자를 써요", NW[n - 1], { big: "🎧", t: "trace:mhear" }); } },
  { d: 3, g: () => { const c = rp([5, 6, 10]), lo = [...Array(c - 1)].map((_, i) => String(i + 1)), hi = [...Array(c === 10 ? 9 : 10 - c)].map((_, i) => String(c + i + 1)); return sort("lv:mbsort", `${J(c, "과/와")} 견주어 나누어 담아요`, `${c}보다 작은 수`, `${c}보다 큰 수`, lo, hi, 6, `${c}보다 작은 수와 ${c}보다 큰 수로 나누어 담아요`); } },
  { d: 3, g: () => { const ns = up(uniq(4, () => R(1, 15))).map(String); return slots("lv:mord", "order", "작은 수부터 차례로 놓아요", ns.map(() => null), ns, []); } },
  { d: 4, g: () => { const n = R(11, 20); return { t: "lv:mteen", big: tenFrame(n), bk: "svg", sub: "구슬은 모두 몇 개일까요?", opts: near(n, [n - 10, n + 1, n - 1], 1).map(String), ans: String(n) }; } },
  { d: 4, g: () => { const n = R(11, 20); return keypad("lv:mteenk", "구슬은 모두 몇 개일까요? 숫자를 눌러요", n, tenFrame(n), undefined, "svg"); } },
  { d: 4, g: () => { const n = R(11, 49), t = Math.floor(n / 10), u = n % 10, sw = u ? sino(u * 10 + t) : sino(n + 1), a = sino(n); return { t: "lv:mread2", big: String(n), bk: "expr", sub: "숫자를 바르게 읽은 것은 무엇일까요?", opts: sh([...new Set([a, sw, sino(n + 10), sino(n + 1), sino(n + 2)])].slice(0, 4)), ans: a }; } },
  { d: 4, g: () => { const { o, n, big } = countScene(9, 15); return keypad("lv:mscnk", `${PLACE[o[3]]} ${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요? 세어서 숫자를 눌러요`, n, big, undefined, "svg"); } },
  { d: 4, g: () => { const r0 = R(0, 3), rows = [0, 1, 2].map((r) => [1, 2, 3, 4, 5].map((c) => (r0 + r) * 5 + c)), a = rp(rows.flat()); return { t: "lv:mtable", big: numTable(rows, a), bk: "svg", sub: "숫자표의 ❓에 들어갈 수는?", opts: near(a, [a - 1, a + 1, a + 5, a + 10]), ans: String(a) }; } },
  { d: 4, g: () => { const ns = uniq(3, () => R(8, 30)), hi = Math.random() < 0.5; return { t: "lv:mcmpn", big: numCards(ns), bk: "svg", sub: `가장 <b>${hi ? "큰" : "작은"}</b> 수는 무엇일까요?`, opts: ns.map(String), ans: String(hi ? Math.max(...ns) : Math.min(...ns)) }; } },
  { d: 5, g: () => { const p = rp(DOT_PICS), s = rp([11, 15, 21, 26, 31, 38]); return dots("lv:mdotg", `${s}부터 차례로 눌러 점을 이어요. 어떤 그림이 나올까요?`, p, p.pts.map((_, i) => String(s + i))); } },
  { d: 5, g: () => { const n = R(11, 50); return trace(String(n), "잘 듣고 들은 수를 써요", sino(n), { big: "🎧", t: "trace:mhear2" }); } },
  { d: 5, g: () => { const t = R(1, 5), o = R(t === 5 ? 0 : 1, t === 5 ? 0 : 9), n = t * 10 + o; return { t: "lv:mtens", big: blocks(0, 0, t, o), bk: "svg", sub: `10개씩 묶음 ${t}개${o ? `와 낱개 ${o}개` : ""}예요. 모두 몇일까요?`, opts: near(n, [o * 10 + t, t + o, n + 10, n + 1]), ans: String(n) }; } },
  { d: 5, g: () => { const n = R(12, 50); return trace(String(n - 1), `${n}보다 1 작은 수를 써요`, `${sino(n)}보다 일 작은 수를 써요`, { big: `? ← ${n}`, t: "trace:mprev" }); } }
];

// ═════════════ 2단계 연산 놀이: 모으기·가르기 · 더하기 · 빼기 ═════════════
const calcOf = (hi = 10) => { const plus = Math.random() < 0.5, a = plus ? R(1, hi - 1) : R(2, hi), b = plus ? R(1, hi - a) : R(1, a - 1); return { plus, a, b, n: plus ? a + b : a - b, e: `${a} ${plus ? "+" : "−"} ${b}` }; };
/** 실수하기 쉬운 답: 하나 더·덜, 거꾸로 셈한 답 */
const calcOpts = (a: number, b: number, plus: boolean) => { const n = plus ? a + b : a - b; return near(n, [plus ? Math.abs(a - b) : a + b, n + 1, n - 1]); };
const M2: LRow[] = [
  { d: 1, g: () => { const e = rp(OBJ), a = R(1, 5), b = R(1, 5); return { t: "lv:mjoin", big: two(e[0], a, b), bk: "html", sub: `${J(a, "과/와")} ${J(b, "을/를")} 모으면 몇이 될까요?`, opts: numOpts(a + b, 2, 10), ans: String(a + b) }; }, w: 2 },
  { d: 1, g: () => { const o = rp(OBJ), a = R(1, 5), b = R(1, 4); return { t: "lv:maddp", big: two(o[0], a, b), bk: "html", sub: `${josa(o[1], "이/가")} ${a}${o[2]} 있는데 ${b}${o[2]} 더 ${o[2] === "마리" ? "왔어요" : "생겼어요"}. 모두 몇 ${o[2]}일까요?`, opts: numOpts(a + b, 2, 10), ans: String(a + b) }; }, w: 2 },
  { d: 1, g: () => { const o = rp(OBJ), a = R(3, 8), b = R(1, Math.min(4, a - 1)); return { t: "lv:msubp", big: goneRows(o[0], a, b), bk: "html", sub: `${josa(o[1], "이/가")} ${a}${o[2]} 있었는데 ${josa(`${b}${o[2]}`, "이/가")} 없어졌어요. 몇 ${o[2]} 남았을까요?`, opts: numOpts(a - b, 1, 10), ans: String(a - b) }; }, w: 2 },
  { d: 2, g: () => { const plus = Math.random() < 0.55, b = R(1, 3), a = plus ? R(1, 9 - b) : R(b + 1, 9), n = plus ? a + b : a - b; return { t: "lv:mstrip", big: strip(10, a, plus ? b : -b), bk: "svg", sub: `${a}에서 ${plus ? "오른쪽" : "왼쪽"}으로 ${b}칸! <b>${a} ${plus ? "+" : "−"} ${b}</b>의 답은?`, voice: `${sino(a)}에서 ${plus ? "오른쪽" : "왼쪽"}으로 ${["한", "두", "세"][b - 1]} 칸 뛰었어요. ${calcV(a, b, plus)}`, opts: near(n, [a, n + 1, n - 1]), ans: String(n) }; } },
  { d: 2, g: () => { const a = R(1, 6), b = R(1, 4), n = a + b; return { t: "lv:mjoin2", big: splitArt("?", String(a), String(b), true), bk: "html", sub: `${J(a, "과/와")} ${J(b, "을/를")} 모으면 몇이 될까요?`, opts: calcOpts(a, b, true), ans: String(n) }; } },
  { d: 2, g: () => { const n = R(3, 9), a = R(1, n - 1); return { t: "lv:msplit", big: splitArt(String(n), String(a), "?"), bk: "html", sub: `${J(n, "을/를")} 둘로 갈랐어요. 하나는 ${a}, 다른 하나는 몇일까요?`, opts: numOpts(n - a, 1, 9), ans: String(n - a) }; }, w: 2 },
  { d: 2, g: () => { const t = R(4, 9), o = R(1, t - 1); return { t: "lv:mhide", big: hidden(t, o), bk: "svg", sub: `구슬이 모두 ${t}개 있어요. 상자 속에 숨은 구슬은 몇 개일까요?`, opts: near(t - o, [o, t, t - o + 1]), ans: String(t - o) }; } },
  {
    d: 2, g: () => {
      const plus = Math.random() < 0.5, o = rp(OBJ), a = plus ? R(1, 5) : R(4, 8), b = plus ? rp([1, 2, 3, 4, 5].filter((v) => v !== a)) : R(1, a - 2 === 0 ? 1 : Math.min(3, a - 1));
      const E = (x: number, op: string, y: number) => `${x} ${op} ${y} = ${op === "+" ? x + y : x - y}`, A = E(a, plus ? "+" : "−", b);
      const bad = plus ? [E(Math.max(a, b), "−", Math.min(a, b)), E(a + 1, "+", b), E(a, "+", b + 1)] : [E(a, "+", b), E(a, "−", b === 1 ? 2 : b - 1), E(a - 1, "−", b === a - 1 ? 1 : b)];
      return { t: "lv:mexpr", big: plus ? two(o[0], a, b, "·") : goneRows(o[0], a, b), bk: "html", sub: plus ? "두 묶음을 모아요. 그림에 맞는 식은 무엇일까요?" : "흐린 것은 없어진 것이에요. 그림에 맞는 식은 무엇일까요?", opts: sh([A, ...[...new Set(bad)].filter((x) => x !== A).slice(0, 2)]), ans: A };
    }, w: 2
  },
  { d: 2, g: () => { const n = R(2, 9); return { t: "lv:mzero2", ...rp([{ big: `${n} + 0 = ?`, ans: String(n), voice: calcV(n, 0, true) }, { big: `${n} − 0 = ?`, ans: String(n), voice: calcV(n, 0, false) }, { big: `${n} − ${n} = ?`, ans: "0", voice: calcV(n, n, false) }]), sub: "계산해 봐요. 얼마일까요?", opts: sh([String(n), "0", String(n + 1)]) }; } },
  { d: 3, g: () => { const n = R(4, 10), a = R(1, n - 1); return keypad("lv:msplitk", `${J(n, "을/를")} 둘로 갈랐어요. 하나는 ${a}, 다른 하나는 몇일까요?`, n - a, splitArt(String(n), String(a), "?"), undefined, "html"); } },
  { d: 3, g: () => { const n = R(5, 10), ls = sh([...Array(n - 1)].map((_, i) => i + 1)).slice(0, 3); return match("lv:mpair", `모아서 ${J(n, "이/가")} 되는 두 수를 이어요`, ls.map((a) => [String(a), String(n - a)] as [string, string])); } },
  {
    d: 3, g: () => {
      const n = R(5, 9), c = (a: number, b: number) => `${a} · ${b}`, hit = [...Array(n - 1)].map((_, i) => c(i + 1, n - i - 1));
      const miss = [...Array(n - 1)].flatMap((_, i) => [n - 1, n + 1].filter((m) => m - i - 1 > 0 && m - i - 1 < 10).map((m) => c(i + 1, m - i - 1)));
      return findall("lv:mcomb", `두 수를 모아 ${J(n, "이/가")} 되는 카드를 모두 찾아요`, hit, miss, 6, 3);
    }
  },
  { d: 3, g: () => { const a = R(1, 9), b = R(1, 10 - a); return { t: "lv:madd", big: `${a} + ${b} = ?`, sub: "더하면 얼마일까요?", voice: calcV(a, b, true), opts: calcOpts(a, b, true), ans: String(a + b) }; }, w: 2 },
  { d: 3, g: () => { const a = R(2, 10), b = R(1, a - 1); return { t: "lv:msub", big: `${a} − ${b} = ?`, sub: "빼면 얼마일까요?", voice: calcV(a, b, false), opts: calcOpts(a, b, false), ans: String(a - b) }; }, w: 2 },
  { d: 3, g: () => { const c = calcOf(), yes = Math.random() < 0.5, s = yes ? c.n : c.n + rp(c.n > 1 ? [-1, 1] : [1]); return ox("lv:mox3", `${c.e} = ${s}`, yes, sent(`${c.e} = ${s}`), { sub: `계산이 맞을까요?<small class="oxq">맞으면 ⭕, 틀리면 ❌</small>`, voice: `${sino(c.a)} ${c.plus ? "더하기" : "빼기"} ${josa(sino(c.b), "은/는")} ${sino(s)}. 맞으면 동그라미, 틀리면 엑스를 골라요` }); } },
  { d: 3, g: () => { const a = R(1, 9); return { t: "lv:m10f", big: tenFrame(a, 0, 1), bk: "svg", sub: `구슬이 ${a}개 있어요. 몇 개를 더 놓으면 10개가 될까요?`, opts: near(10 - a, [a, 10 - a + 1, 10 - a - 1]), ans: String(10 - a) }; } },
  { d: 3, g: () => { const c = calcOf(); return trace(String(c.n), "계산하고 답을 써요", `${calcV(c.a, c.b, c.plus)} 답을 써요`, { big: `${c.e} = ?`, t: "trace:msum" }); } },
  { d: 3, g: () => { const plus = Math.random() < 0.5, o = rp(OBJ), a = plus ? R(2, 6) : R(4, 10), b = plus ? R(1, 9 - a) : R(1, a - 1), n = plus ? a + b : a - b; return keypad("lv:mstory3", plus ? `${josa(o[1], "이/가")} ${a}${o[2]} 있어요. ${josa(`${b}${o[2]}`, "이/가")} 더 생겼어요. 모두 몇 ${o[2]}일까요?` : `${josa(o[1], "이/가")} ${a}${o[2]} 있어요. ${josa(`${b}${o[2]}`, "이/가")} 없어졌어요. 몇 ${o[2]} 남았을까요?`, n, countRows(o[0], a), undefined, "html"); } },
  { d: 4, g: () => { const c = calcOf(); return keypad("lv:mcalc", "계산해서 답을 숫자로 써요", c.n, `${c.e} = ?`, calcV(c.a, c.b, c.plus), "expr"); }, w: 2 },
  { d: 4, g: () => { const s = new Map<number, string>(); for (let t = 0; s.size < 3 && t < 80; t++) { const c = calcOf(); if (!s.has(c.n)) s.set(c.n, c.e); } return match("lv:msum", "식과 답을 이어요", [...s].map(([n, e]) => [e, String(n)] as [string, string])); } },
  { d: 4, g: () => { const a = R(1, 9), b = R(1, 10 - a), n = a + b; return speak("lv:msayc", "🎤 계산해서 답을 말해요", String(n), "ko-KR", { big: `${a} + ${b} = ?`, voice: `${calcV(a, b, true)} 말로 대답해요`, alt: [NW[n - 1], sino(n)] }); } },
  { d: 4, g: () => { const plus = Math.random() < 0.5, a = R(4, 9), b = R(1, 3), n = plus ? a + b : a - b; return { t: "lv:msign", big: sent(`${a} ○ ${b} = ${n}`), bk: "html", sub: "○ 안에 들어갈 기호는 무엇일까요?", voice: `${sino(a)}, 동그라미, ${sino(b)}, 답은 ${sino(n)}. 동그라미 안에 들어갈 기호는 무엇일까요?`, opts: ["+ 더하기", "− 빼기"], ans: plus ? "+ 더하기" : "− 빼기" }; } },
  { d: 4, g: () => { const a = R(1, 9); return keypad("lv:m10k", "10이 되려면 얼마를 더해야 할까요?", 10 - a, `${a} + ? = 10`, `${sino(a)}에 얼마를 더하면 십이 될까요?`, "expr"); } },
  { d: 4, g: () => { const es = pick(OBJ.filter((x) => x[2] === "개"), 3), ns = [R(1, 4), R(1, 3), R(1, 3)], n = ns[0] + ns[1] + ns[2]; return { t: "lv:mthree", big: `<span class="lvgrp">${es.map((e, i) => countRows(e[0], ns[i], 2)).join('<b class="lvop">+</b>')}</span>`, bk: "html", sub: "세 가지를 모두 모으면 몇 개일까요?", opts: near(n, [ns[0] + ns[1], n + 1, n - 1]), ans: String(n) }; } },
  { d: 5, g: () => { const a = R(1, 7), b = R(1, 9 - a), c = a + b, sub = Math.random() < 0.4; return { t: "lv:mmiss", big: sent(sub ? `${c} − □ = ${a}` : `${a} + □ = ${c}`), bk: "html", sub: "□ 안에 들어갈 수는 무엇일까요?", voice: sub ? `${sino(c)}에서 얼마를 빼면 ${josa(sino(a), "이/가")} 될까요?` : `${sino(a)}에 얼마를 더하면 ${josa(sino(c), "이/가")} 될까요?`, opts: near(b, [c, a, b + 1, b - 1]), ans: String(b) }; } },
  { d: 5, g: () => { const a = R(6, 9), b = R(11 - a, 8); return { t: "lv:madd2f", big: tenFrame(a, b), bk: "svg", sub: `빨간 구슬 ${a}개와 파란 구슬 ${b}개. <b>${a} + ${b}</b>는 얼마일까요?`, voice: calcV(a, b, true), opts: near(a + b, [a + b - 1, a + b + 1, 10]), ans: String(a + b) }; }, w: 2 },
  { d: 5, g: () => { const a = R(11, 15), b = R(a - 9, 6); return { t: "lv:msub2", big: `${a} − ${b} = ?`, sub: "빼면 얼마일까요?", voice: calcV(a, b, false), opts: near(a - b, [a - b + 1, a - b - 1, 10]), ans: String(a - b) }; } },
  { d: 5, g: () => { const a = R(4, 7), b = R(1, a - 2), c = R(1, 3), n = a - b + c; return { t: "lv:mstep2", big: `<span class="spic">🚌</span>`, bk: "html", sub: `버스에 ${a}명이 탔어요. ${b}명이 내리고 ${c}명이 새로 탔어요. 지금 버스에는 몇 명일까요?`, opts: near(n, [a - b, a + c, n + 1]), ans: String(n) }; } }
];

// ═════════════ 3단계 도형 놀이: 모양 · 위치 · 공간 감각 ═════════════
const NAME3: [Sh, string][] = [["원", "동그라미"], ["세모", "세모"], ["네모", "네모"]];
export const CC = COLN.map((x) => x[0]).concat(PUR);
const OBJS: Record<string, [string, string][]> = { 원: [["🍪", "쿠키"], ["🍩", "도넛"], ["⚽", "공"], ["🍊", "귤"]], 세모: [["🍕", "피자 조각"], ["📐", "삼각자"], ["🍙", "주먹밥"]], 네모: [["🎁", "선물 상자"], ["📺", "텔레비전"], ["✉️", "편지 봉투"], ["🚪", "문"]] };
const ANI_POS: [string, string][] = [["🐱", "고양이"], ["🐶", "강아지"], ["🐰", "토끼"], ["🦆", "오리"]];
const POS_OF: Record<"탁자" | "상자", Pos[]> = { 탁자: ["위", "아래", "옆"], 상자: ["안", "위", "옆"] };
/** 3×3 선반 그림 */
const shelf = (es: string[]) => scene("plain", es.map((e, i) => ({ e, x: 78 + (i % 3) * 82, y: 36 + Math.floor(i / 3) * 64, s: 48 })), "동물 선반", `<path d="M37 68h246M37 132h246M119 6v188M201 6v188" stroke="#c9a27a" stroke-width="4" stroke-linecap="round"/><rect x="37" y="5" width="246" height="190" rx="12" fill="none" stroke="#c9a27a" stroke-width="5"/>`);
/** 쌓기나무 모양들: 가려져서 안 보이는 나무가 하나도 없는 모양만 써요(시험에서 확인해요) */
export const CUBE: number[][][] = [[[2, 1]], [[1, 1, 1]], [[1, 2]], [[1, 1], [1]], [[1, 1], [1, 1]], [[1, 2], [1]], [[3, 1]], [[1, 2], [1, 1]], [[3, 2, 1]], [[1, 1, 2], [1]], [[2, 2, 1]], [[1, 3], [1]], [[1, 1, 1], [1, 1]], [[1, 1, 2], [1, 1]], [[1, 3], [1, 1]]];
export const cubeN = (h: number[][]) => h.flat().reduce((a, b) => a + b, 0);
const M3: LRow[] = [
  { d: 1, g: () => { const f = rp(NAME3); return { t: "lv:mflat", big: shp1(f[0], rp(CC), rp([0.8, 1]), 0, 130), bk: "svg", sub: "이 모양의 이름은 무엇일까요?", opts: NAME3.map((x) => x[1]), ans: f[1] }; } },
  { d: 1, g: () => { const [a, b] = pick(["원", "세모", "네모", "별", "하트"] as Sh[], 2), cs = sh(CC), odd = shp1(b, cs[3]); return { t: "lv:modd", big: "🔍", sub: "모양이 다른 하나를 골라요", opts: sh([0, 1, 2].map((i) => shp1(a, cs[i])).concat(odd)), ans: odd }; } },
  { d: 1, g: () => { const a = rp(ANI_POS), ref = rp(["탁자", "상자"] as const), p = rp(POS_OF[ref]); return { t: "lv:mpos", big: posScene(a[0], p, ref), bk: "svg", sub: `${josa(a[1], "은/는")} ${ref}의 어디에 있나요?`, opts: ["위", "아래", "안", "옆"], ans: p }; }, w: 2 },
  { d: 1, g: () => { const n = rp(NAME3), yes = Math.random() < 0.5, said = yes ? n[1] : rp(NAME3.filter((x) => x !== n))[1]; return ox("lv:mox2", `이 모양은 ${josa(said, "이에요/예요")}.`, yes, shp1(n[0], rp(CC), 1, 0, 130)); } },
  { d: 1, g: () => { const all = ["원", "세모", "네모", "별", "하트", "반달", "십자"] as Sh[], a = rp(all); return { t: "lv:mhole", big: holeBoard(a), bk: "svg", sub: "구멍에 꼭 맞는 조각을 골라요", opts: sh(pick(all.filter((x) => x !== a), 3).concat(a)).map((x) => shp1(x, YEL)), ans: shp1(a, YEL) }; }, w: 2 },
  { d: 2, g: () => match("lv:mobj", "모양과 닮은 물건을 이어요", NAME3.map((n) => { const o = rp(OBJS[n[0]]); return [shp1(n[0], BLUE, 0.9, 0, 56), lab(o[0], o[1])] as [string, string]; })) },
  { d: 2, g: () => trace(...rp([["○", "동그라미를 그려 봐요"], ["△", "세모를 그려 봐요"], ["□", "네모를 그려 봐요"]].map(([g, v]) => [g, v, v, { t: "trace:mshape" }] as [string, string, string, { t: string }]))) },
  { d: 2, g: () => { const es = pick(LR, 5), i = R(0, 3), right = Math.random() < 0.5, j = right ? i + 1 : i, me = right ? es[i] : es[i + 1]; return { t: "lv:mlr", big: lineScene(es.map((x) => x[0])), bk: "svg", sub: `${me[1]}의 바로 <b>${right ? "오른쪽" : "왼쪽"}</b>에 있는 동물은?`, opts: sh(pick(es.filter((x) => x !== me && x !== es[j]), 3).concat([es[j]])).map((x) => lab(x[0], x[1])), ans: lab(es[j][0], es[j][1]) }; } },
  { d: 2, g: () => { const a = rp(NAME3), rest = (["원", "세모", "네모", "별", "반달", "하트"] as Sh[]).filter((x) => x !== a[0] && !(a[0] === "네모" && x === "긴네모")); const V = (s: Sh, c: string, i: number) => shp1(s, c, [1, 0.62, 0.8][i % 3], s === "원" ? 0 : [0, 25, -18][i % 3], 66); return findall("lv:mfsh", `${josa(a[1], "을/를")} 모두 찾아요. 크기와 색은 달라도 돼요`, sh(CC).slice(0, 3).map((c, i) => V(a[0], c, i)), pick(rest, 3).map((s, i) => V(s, CC[(i * 2 + 1) % 5], i)), 6, 3); } },
  { d: 2, g: () => { const p = rp(SHAPE_PICS), ks = (Object.keys(p.parts) as (keyof typeof p.parts)[]).filter((k) => p.parts[k] > 0), k = rp(ks); return { t: "lv:mshape", big: p.svg, bk: "svg", sub: `모양으로 만든 ${p.name} 그림이에요. ${josa(k, "은/는")} 몇 개일까요?`, opts: ["1", "2", "3", "4"], ans: String(p.parts[k]) }; }, w: 2 },
  { d: 2, g: () => { const n = rp([0, 3, 4, 5, 6] as const); return { t: "lv:mcorner", big: cornerPic(n), bk: "svg", sub: "뾰족한 곳은 모두 몇 군데일까요?", opts: near(n, n ? [n + 1, n - 1, 0] : [1, 2, 3]), ans: String(n) }; } },
  { d: 3, g: () => { const V = (s: Sh, c: string, k = 1) => shp1(s, c, k, 0, 58); return sort("lv:mround", "뾰족한 곳이 있는 모양과 없는 모양으로 나누어 담아요", "뾰족해요", "뾰족하지 않아요", [V("세모", RED), V("네모", BLUE), V("별", YEL), V("육각", GRN), V("마름모", PUR)], [V("원", RED), V("원", BLUE, 0.7), V("원", YEL, 0.85)], 6); } },
  {
    d: 3, g: () => {
      const a = rp(NAME3), n = R(3, 5), oth = (["원", "세모", "네모", "별", "하트"] as Sh[]).filter((x) => x !== a[0]);
      return keypad("lv:mfield", `${josa(a[1], "은/는")} 모두 몇 개일까요? 세어서 숫자를 눌러요`, n, shapeField(sh([...Array(n).fill(a[0]), ...[...Array(10 - n)].map(() => rp(oth))]).map((s) => [s as Sh, rp(CC)]), Math.random), undefined, "svg");
    }
  },
  {
    d: 3, g: () => {
      const a = pick(LR, 9), r = R(0, 2), c = R(0, 2), at = (y: number, x: number) => a[y * 3 + x], L = (x: [string, string]) => lab(x[0], x[1]);
      const mv = ([["위", -1, 0], ["아래", 1, 0], ["왼쪽", 0, -1], ["오른쪽", 0, 1]] as [string, number, number][]).filter(([, y, x]) => r + y >= 0 && r + y < 3 && c + x >= 0 && c + x < 3), m = rp(mv), T = at(r + m[1], c + m[2]);
      const mid = Math.random() < 0.2, A = mid ? at(1, 1) : T, bad = mid ? pick(a.filter((x) => x !== A), 3) : pick([...mv.filter((x) => x !== m).map(([, y, x]) => at(r + y, c + x)), ...a.filter((x) => x !== T && x !== at(r, c))], 3);
      return { t: "lv:mshelf", big: shelf(a.map((x) => x[0])), bk: "svg", sub: mid ? "선반의 <b>한가운데</b> 칸에 있는 동물은?" : `${at(r, c)[1]}의 바로 <b>${m[0]}</b> 칸에 있는 동물은?`, opts: sh([A, ...bad.filter((x) => x !== A)]).map(L), ans: L(A) };
    }, w: 2
  },
  { d: 3, g: () => { const a = rp(HALVES), oth = pick(HALVES.filter((x) => x !== a), 2), A = halfRight(a); return { t: "lv:mhalf", big: halfLeft(a), bk: "svg", sub: "반으로 접으면 꼭 맞게 겹쳐요. 알맞은 반쪽을 골라요", opts: sh([A, halfRight(a, true), ...oth.map((x) => halfRight(x))]), ans: A }; }, w: 2 },
  { d: 3, g: () => { const [a, ...o] = pick(DOTS, 4); return { t: "lv:mdotl", big: dotLine(a, 130), bk: "svg", sub: "점판에 그린 선이에요. 똑같은 그림을 골라요", opts: sh([a, ...o]).map((x) => dotLine(x)), ans: dotLine(a) }; } },
  { d: 4, g: () => { const j = rp(JOINS); return { t: "lv:mjoinp", big: joinPic(j.parts), bk: "svg", sub: `${josa(j.q, "을/를")} 딱 붙이면 어떤 모양을 만들 수 있을까요?`, opts: sh(["네모", "긴 네모", "동그라미"].filter((x) => !(j.ans === "네모" && x === "긴 네모") && !(j.ans === "긴 네모" && x === "네모")).concat("별")), ans: j.ans }; } },
  { d: 4, g: () => { const ks = Object.keys(POLY), a = rp(ks.filter((k) => k !== "O" && k !== "I")), A = poly(a, R(1, 3), YEL); return { t: "lv:mturn", big: poly(a, 0, BLUE, 130), bk: "svg", sub: "빙글 돌려 놓았어요. 똑같은 조각을 골라요", opts: sh([A, ...pick(ks.filter((k) => k !== a), 3).map((k) => poly(k, R(0, 3), YEL))]), ans: A }; }, w: 2 },
  { d: 4, g: () => { const h = rp(CUBE.filter((x) => cubeN(x) <= 5)), n = cubeN(h); return { t: "lv:mcube", big: cubes(h), bk: "svg", sub: "쌓기나무는 모두 몇 개일까요?", opts: near(n, [n + 1, n - 1, n + 2]), ans: String(n) }; }, w: 2 },
  { d: 5, g: () => { const h = rp(CUBE.filter((x) => cubeN(x) >= 5)); return keypad("lv:mcube", "쌓기나무는 모두 몇 개일까요? 숫자를 눌러요", cubeN(h), cubes(h), undefined, "svg"); } },
  { d: 5, g: () => { const s = pick(LR, 3), [a, b, c] = s; return { t: "lv:mline3", big: `<span class="lvsent">${sh(s).map((x) => x[0]).join(" ")}</span>`, bk: "html", sub: `세 친구가 한 줄로 섰어요. ${josa(a[1], "은/는")} ${b[1]}의 바로 앞에, ${josa(c[1], "은/는")} ${b[1]}의 바로 뒤에 있어요. <b>맨 앞</b>은 누구일까요?`, opts: sh(s).map((x) => lab(x[0], x[1])), ans: lab(a[0], a[1]), x: { hint: "가운데에 설 동물을 먼저 정해요. 그 앞과 뒤에 한 마리씩 놓아 봐요!" } }; } }
];

// ═════════════ 4단계 규칙 찾기: 되풀이되는 규칙 · 나누기 · 차례 ═════════════
export const PEM = ["🍎", "🍌", "⭐", "🌙", "🐶", "🐱", "🌸", "🍀", "🚗", "🐟"];
const GRP: [string, string, [string, string][]][] = [
  ["🍓", "과일", [["🍎", "사과"], ["🍌", "바나나"], ["🍇", "포도"], ["🍓", "딸기"], ["🍊", "귤"], ["🍉", "수박"]]],
  ["🐾", "동물", [["🐶", "강아지"], ["🐱", "고양이"], ["🐰", "토끼"], ["🐻", "곰"], ["🐸", "개구리"], ["🐷", "돼지"]]],
  ["🚗", "탈것", [["🚗", "자동차"], ["🚌", "버스"], ["✈️", "비행기"], ["🚲", "자전거"], ["🚢", "배"], ["🚂", "기차"]]],
  ["👕", "입는 것", [["👕", "티셔츠"], ["👖", "바지"], ["🧦", "양말"], ["👗", "원피스"], ["🧢", "모자"], ["🧤", "장갑"]]],
  ["🎺", "악기", [["🎺", "나팔"], ["🥁", "북"], ["🎸", "기타"], ["🎻", "바이올린"], ["🎹", "피아노"]]]
];
const L2 = (x: [string, string]) => lab(x[0], x[1]);
const UNITS = { 2: [[0, 1]], 3: [[0, 0, 1], [0, 1, 1], [0, 1, 2]] };
const patSeq = (u: number[], len: number) => [...Array(len)].map((_, i) => u[i % u.length]);
export const WD = ["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"];
const pats = (u: number[], len: number, hole: number) => { const em = pick(PEM, 3), s = patSeq(u, len).map((k) => em[k]), used = [...new Set(u)].map((k) => em[k]); return { s, ans: s[hole], big: s.map((x, i) => (i === hole ? "❓" : x)).join(" "), opts: sh([...used, ...pick(PEM.filter((x) => !used.includes(x)), 1)]) }; };
const M4: LRow[] = [
  { d: 1, g: () => { const len = R(5, 6), p = pats([0, 1], len + 1, len); return { t: "lv:mpat", big: p.big, sub: "되풀이되는 규칙을 찾아요. ❓에 올 것은?", opts: p.opts, ans: p.ans }; }, w: 2 },
  { d: 1, g: () => { const [a, b] = pick(GRP, 2); return sort("lv:mcls", `${josa(a[1], "과/와")} ${josa(b[1], "으로/로")} 나누어 담아요`, `${a[0]} ${a[1]}`, `${b[0]} ${b[1]}`, a[2].filter((x) => x[0] !== a[0]).map(L2), b[2].filter((x) => x[0] !== b[0]).map(L2), 6); }, w: 2 },
  { d: 1, g: () => { const [a, b, c] = pick(GRP, 3); return findall("lv:mkind", `${josa(a[1], "을/를")} 모두 찾아요`, a[2].map(L2), [...b[2], ...c[2]].map(L2), 6, 3); } },
  { d: 1, g: () => { const e = rp([["🐻", "곰"], ["🍎", "사과"], ["⭐", "별"], ["🎈", "풍선"], ["🐟", "물고기"]]), s = [20, 32, 46].map((z) => `<span style="font-size:${z}px;line-height:1">${e[0]}</span>`); return slots("lv:msz", "order", `가장 작은 ${e[1]}부터 차례로 놓아요`, [null, null, null], s, []); } },
  { d: 2, g: () => { const [a, b] = pick(GRP, 2), x = L2(rp(b[2])); return { t: "lv:modkind", big: "🔍", sub: "종류가 다른 하나를 골라요", opts: sh([...pick(a[2], 3).map(L2), x]), ans: x }; } },
  { d: 2, g: () => { const p = pats([0, 1], 7, R(2, 4)); return { t: "lv:mpatm", big: p.big, sub: "규칙대로 놓았어요. ❓에 들어갈 것은?", opts: p.opts, ans: p.ans }; } },
  {
    d: 2, g: () => {
      const s = rp(["세모", "네모", "별", "하트", "원"] as Sh[]), k = rp([0, 1, 2]), c = sh(CC);
      if (k === 0) { const u = patSeq([0, 1], 6).map((i) => [s, c[0], i ? 0.55 : 1] as [Sh, string, number]); return { t: "lv:mpats", big: shpRow([...u.slice(0, 5), null]), bk: "svg", sub: "크기의 규칙을 찾아요. ❓에 올 것은?", opts: [shp1(s, c[0], 1), shp1(s, c[0], 0.55)], ans: shp1(s, c[0], 0.55) }; }
      if (k === 1) { const u = patSeq([0, 1, 2], 7).map((i) => [s, c[i]] as [Sh, string]); return { t: "lv:mpats", big: shpRow([...u.slice(0, 5), null]), bk: "svg", sub: "색깔의 규칙을 찾아요. ❓에 올 것은?", opts: sh([0, 1, 2]).map((i) => shp1(s, c[i])), ans: shp1(s, c[2]) }; }
      const z = pick(["세모", "네모", "별", "하트", "원"] as Sh[], 3), u = patSeq([0, 1, 2], 6).map((i) => [z[i], c[0]] as [Sh, string]);
      return { t: "lv:mpats", big: shpRow([...u.slice(0, 5), null]), bk: "svg", sub: "모양의 규칙을 찾아요. ❓에 올 것은?", opts: sh(z).map((x) => shp1(x, c[0])), ans: shp1(z[2], c[0]) };
    }, w: 2
  },
  { d: 2, g: () => { const u = rp([[0, 1], [0, 1, 2]]), em = pick(PEM, 3), s = patSeq(u, 6).map((k) => em[k]), yes = Math.random() < 0.5; if (!yes) { const i = R(2, 4); s[i] = rp([...new Set(u)].map((k) => em[k]).filter((x) => x !== s[i])); } return ox("lv:mox4", "처음부터 끝까지 규칙에 맞게 놓았어요.", yes, s.join(" "), { x: { ox: 1, hint: "처음부터 소리 내어 말해 봐요. 말이 꼬이는 자리가 있나요?" } }); } },
  { d: 2, g: () => { const pool = sh(SC.filter((x) => x[3] === "yard")).slice(0, 3), ns = [R(2, 5), R(2, 5), R(2, 5)]; return keypad("lv:mgcount", `여러 가지가 섞여 있어요. ${pool[0][1]}만 세면 몇 ${pool[0][2]}일까요?`, ns[0], crowd("yard", pool.map((x, i) => [x[0], ns[i]] as [string, number]), "섞인 장면"), undefined, "svg"); } },
  { d: 3, g: () => { const u = rp(UNITS[3]), len = u.length * 2 + R(0, 2), p = pats(u, len + 1, len); return { t: "lv:mpat2", big: p.big, sub: "되풀이되는 규칙을 찾아요. ❓에 올 것은?", opts: p.opts, ans: p.ans }; }, w: 2 },
  { d: 3, g: () => { const u = rp([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]), em = pick(PEM, 4), n = u.length * 2 + 2, s = patSeq(u, n).map((k) => em[k]), k = u.length === 2 ? 4 : 6; return slots("lv:mpatt", "tiles", "규칙을 이어서 빈칸을 채워요", s.slice(0, k).concat([null, null] as never[]), s.slice(k, k + 2), [em[3]]); }, w: 2 },
  { d: 3, g: () => { const ls = up(uniq(3, () => R(2, 8))), cs = sh(CC); return slots("lv:mlong", "order", "짧은 띠부터 긴 띠까지 차례로 놓아요", ls.map(() => null), ls.map((l, i) => ribbon(l, cs[i], 80)), []); } },
  { d: 3, g: () => { const ls = up(pick([0, 1, 2, 3, 4, 5], 3)); return slots("lv:mcup", "order", "물이 적은 컵부터 많은 컵까지 차례로 놓아요", ls.map(() => null), ls.map((l) => cup(l, 46)), []); } },
  { d: 3, g: () => { const s = R(1, 3), k = rp([1, 2]), ns = [0, 1, 2, 3].map((i) => s + i * k), a = s + 4 * k; return { t: "lv:mgrow", big: growRow(ns), bk: "svg", sub: "탑이 규칙대로 높아져요. ❓에는 몇 칸짜리 탑이 올까요?", opts: near(a, [a - k, a + 1, a + 2]), ans: String(a) }; } },
  { d: 3, g: () => { const i = R(0, 6), a = WD[(i + 3) % 7]; return { t: "lv:mday", big: `<span class="lvsent mday">${[0, 1, 2].map((k) => WD[(i + k) % 7][0]).join(" → ")} → ❓</span>`, bk: "html", sub: "요일은 일주일마다 되풀이돼요. ❓에 올 요일은?", voice: `${[0, 1, 2].map((k) => WD[(i + k) % 7]).join(", ")}. 다음에 올 요일은 무엇일까요?`, opts: opt(a, WD), ans: a }; } },
  {
    d: 4, g: () => {
      const us = pick([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]], 3), W = (u: number[]) => { const em = pick(PEM, 3); return patSeq(u, 6).map((k) => em[k]).join(""); };
      return match("lv:mpatw", "그림은 달라도 규칙이 같은 것끼리 이어요", us.map((u) => { const l = W(u); let r = W(u); for (let t = 0; r === l && t < 9; t++) r = W(u); return [`<span class="patw">${l}</span>`, `<span class="patw">${r}</span>`] as [string, string]; }));
    }
  },
  { d: 4, g: () => { const s = rp(["반달", "세모"] as Sh[]), c = rp(CC), st = rp([90, -90]), r0 = rp([0, 90]), N = (r: number) => ((r % 360) + 360) % 360, o = (r: number) => shp1(s, c, 0.85, N(r)); return { t: "lv:mpatr", big: shpRow([0, 1, 2, 3].map((i) => [s, c, 0.9, N(r0 + st * i)] as [Sh, string, number, number]).concat([null] as never[])), bk: "svg", sub: "모양이 빙글빙글 돌아요. ❓에 올 것은?", opts: sh([0, 90, 180, 270]).map(o), ans: o(r0 + st * 4) }; } },
  { d: 4, g: () => { const h = R(1, 6), k = rp([1, 2]), a = h + 3 * k; return { t: "lv:mclkp", big: `<span class="clkrow">${[0, 1, 2].map((i) => clock(h + i * k, 0, 84, true)).join("")}<b>→ ❓</b></span>`, bk: "html", sub: "시계가 규칙대로 움직여요. 다음은 몇 시일까요?", opts: near(a, [a - k, a + 1, a - 1].filter((v) => v <= 12 && v > 0)).map((x) => ((+x - 1) % 12) + 1 + "시"), ans: a + "시" }; } },
  { d: 4, g: () => { const k = rp([2, 5, 10]), s = k * R(1, 3), ns = [0, 1, 2, 3].map((i) => s + i * k), a = s + 4 * k; return { t: "lv:mskip", big: numCards([...ns, null]), bk: "svg", sub: "수가 규칙대로 커져요. ❓에 올 수는?", opts: near(a, [a + 1, a - 1, ns[3] + 1, a + k]), ans: String(a) }; } },
  { d: 4, g: () => { const k = rp([2, 5, 10]), s = k * R(1, 3), ns = [0, 1, 2].map((i) => s + i * k), a = s + 3 * k; return trace(String(a), `${ns.join(", ")} 다음에 올 수를 써요`, `${ns.map(sino).join(", ")}. 다음에 올 수를 써요`, { big: `${ns.join(", ")} → ?`, t: "trace:mskip" }); } },
  {
    d: 4, g: () => {
      const how = rp(["색깔", "모양", "크기"]), c = sh([RED, BLUE, YEL, GRN]), s = pick(["원", "세모", "네모", "별"] as Sh[], 4);
      const G = (k: number): [Sh, string, number][] => { const ks = [0.62, 0.95]; const S4 = sh([0, 1, 2, 3]); return S4.map((i) => how === "색깔" ? [s[i], c[k], ks[i % 2]] : how === "모양" ? [s[k], c[i], ks[i % 2]] : [s[i], c[i], ks[k]]); };
      return { t: "lv:mhow", big: groups2(G(0), G(1)), bk: "svg", sub: "두 바구니에 나누어 담았어요. 무엇을 보고 나누었을까요?", opts: ["색깔", "모양", "크기"], ans: how };
    }, w: 2
  },
  { d: 5, g: () => { const u = rp([[0, 1], [0, 1, 2]]), em = pick(PEM, 3), s = patSeq(u, 6).map((k) => em[k]), i = R(1, 4); s[i] = pick(PEM.filter((x) => !em.includes(x)), 1)[0]; return { t: "lv:mbug", big: `<span class="lvline">${s.map((e, j) => `<i>${e}<small>${j + 1}</small></i>`).join("")}</span>`, bk: "html", sub: "규칙에 맞지 않게 놓인 것이 하나 있어요. 몇 번일까요?", opts: near(i + 1, [i, i + 2, 6, 1].filter((v) => v > 0 && v <= 6)).map((x) => x + "번"), ans: i + 1 + "번" }; } },
  { d: 5, g: () => { const [a, b] = pick(["원", "세모", "네모", "별", "하트"] as Sh[], 2), c = sh(CC), rot = [[a, c[0]], [b, c[1]]] as [Sh, string][], ask: [number, number] = [R(0, 1), R(0, 1)], cells = rot.map((r) => rot.map((q) => [r[0], q[1]] as [Sh, string])), A = cells[ask[0]][ask[1]]; return { t: "lv:mmat", big: matrix(cells, ask), bk: "svg", sub: "가로줄은 모양이 같고 세로줄은 색이 같아요. ❓에 들어갈 것은?", opts: sh(cells.flat()).map((x) => shp1(x[0], x[1])), ans: shp1(A[0], A[1]) }; } }
];

// ═════════════ 5단계 생각 쑥쑥: 큰 수(천까지) · 두 자리 셈 · 입체도형 · 수 배열 · 겹친 규칙 ═════════════
export const SOL: Solid[] = ["상자", "공", "둥근기둥", "고깔"];
export const SOLN: Record<Solid, string> = { 상자: "상자 모양", 주사위: "상자 모양", 공: "공 모양", 둥근기둥: "둥근기둥 모양", 고깔: "고깔 모양" };
/** 받아올림 없는 두 자리 셈 */
const two2 = (carry = false) => {
  for (;;) {
    const plus = carry || Math.random() < 0.5, a = R(12, 69), b = R(11, 39), n = plus ? a + b : a - b;
    if (carry ? a % 10 + b % 10 >= 11 && n < 100 : plus ? a % 10 + b % 10 < 10 && a % 10 && b % 10 && n < 100 : a % 10 >= b % 10 && n > 9 && b % 10) return { a, b, plus, n };
  }
};
const col = (c: { a: number; b: number; plus: boolean }) => column(c.a, c.b, c.plus ? "+" : "−");
const BAL: [string, string, string, string][] = [["🍎", "사과", "🍓", "딸기"], ["🍉", "수박", "🍎", "사과"], ["🐻", "곰 인형", "⚽", "공"]];
const M5: LRow[] = [
  { d: 1, g: () => { const t = R(3, 9), o = R(1, 9), n = t * 10 + o; return { t: "lv:mtno", big: blocks(0, 0, t, o), bk: "svg", sub: "수 모형이 나타내는 수는 무엇일까요?", opts: near(n, [o * 10 + t, n + 10, n - 1, n + 1]), ans: String(n) }; } },
  { d: 1, g: () => { const a = R(1, 6) * 10, b = R(1, 9 - a / 10) * 10, plus = Math.random() < 0.6, x = plus ? a : a + b, n = plus ? a + b : a; return { t: "lv:m2ten", big: `${x} ${plus ? "+" : "−"} ${b} = ?`, sub: "10개 묶음끼리 셈해요. 얼마일까요?", voice: calcV(x, b, plus), opts: near(n, [n + 10, n - 10, n / 10], 10), ans: String(n) }; }, w: 2 },
  { d: 1, g: () => { const s = rp(SOL); return { t: "lv:msolid", big: solid(s, 130, rp(CC)), bk: "svg", sub: "어떤 모양일까요?", opts: SOL.map((x) => SOLN[x]), ans: SOLN[s] }; } },
  { d: 1, g: () => sort("lv:mroll", "살짝 밀면 잘 굴러가는 것과 굴러가지 않는 것으로 나누어요", "잘 굴러가요", "굴러가지 않아요", [lab("⚽", "축구공"), lab("🏀", "농구공"), lab("🥫", "통조림"), lab("🍊", "귤")], [lab("📦", "상자"), lab("🎁", "선물 상자"), lab("📕", "책"), lab("🧱", "벽돌")], 6) },
  { d: 2, g: () => { const t = R(1, 6), rows = [0, 1, 2].map((r) => [...Array(10)].map((_, i) => (t + r) * 10 + i + 1)), a = rows[R(0, 2)][R(1, 8)], hide = rows.flat().filter((v) => v !== a && Math.abs(v - a) !== 1 && Math.abs(v - a) !== 10 && Math.random() < 0.55); return { t: "lv:mtab", big: numTable(rows, a, hide), bk: "svg", sub: "수 배열표에 빈칸이 있어요. ❓에 들어갈 수는?", opts: near(a, [a + 1, a - 1, a + 10, a - 10]), ans: String(a) }; }, w: 2 },
  { d: 2, g: () => { const h = R(1, 4), t = R(0, 5), o = R(0, 6), n = h * 100 + t * 10 + o; return { t: "lv:mhun", big: blocks(0, h, t, o), bk: "svg", sub: "100, 10, 1이 몇 개씩 있나요? 모두 얼마일까요?", opts: near(n, [h * 100 + o * 10 + t, n + 100, n + 10, h * 10 + t], 10), ans: String(n) }; }, w: 2 },
  { d: 2, g: () => { const ns = uniq(3, () => rp([R(101, 999), R(1, 9) * 100, R(1, 9) * 100 + R(1, 9) * 10, R(1, 9) * 1000])); return match("lv:mrd", "수와 읽는 말을 이어요", ns.map((n) => [String(n), `<span class="rdw">${sino(n)}</span>`])); } },
  { d: 2, g: () => { const p = rp(DOT_PICS), k = rp([10, 100]); return dots("lv:mdot10", `${k}씩 커지게 차례로 눌러 점을 이어요`, p, p.pts.map((_, i) => String((i + 1) * k))); } },
  { d: 2, g: () => { const k = rp([10, 100, 1000]), s = R(1, k === 1000 ? 4 : 5) * k, dn = Math.random() < 0.35, ns = [0, 1, 2, 3].map((i) => (dn ? s + (4 - i) * k : s + i * k)), a = dn ? s : s + 4 * k; return { t: "lv:mseq", big: numCards([...ns, null]), bk: "svg", sub: `수가 규칙대로 ${dn ? "작아져요" : "커져요"}. ❓에 올 수는?`, opts: near(a, [ns[3] + (dn ? -1 : 1), a + (dn ? 2 * k : k), ns[3] + (k === 10 ? 100 : k / 10)], k), ans: String(a) }; }, w: 2 },
  { d: 2, g: () => { const x = R(101, 989), h = Math.floor(x / 100), t = Math.floor(x / 10) % 10, o = x % 10, ns = [...new Set([x, h * 100 + o * 10 + t, t * 100 + h * 10 + o, o * 100 + t * 10 + h, x + 100 > 999 ? x - 100 : x + 100, R(101, 499), R(501, 989), x + 1])].filter((v) => v > 99).slice(0, 3), hi = Math.random() < 0.6; return { t: "lv:mbig3", big: numCards(sh(ns)), bk: "svg", sub: `가장 <b>${hi ? "큰" : "작은"}</b> 수는 무엇일까요?`, opts: sh(ns).map(String), ans: String(hi ? Math.max(...ns) : Math.min(...ns)) }; } },
  { d: 3, g: () => { const c = two2(); return { t: "lv:mcol", big: col(c), bk: "svg", sub: "자리를 맞춰 셈해요. 답은 얼마일까요?", voice: calcV(c.a, c.b, c.plus), opts: near(c.n, [c.n + 10, c.n - 10, c.n + 1, c.plus ? c.a - c.b : c.a + c.b], 10), ans: String(c.n) }; }, w: 2 },
  { d: 3, g: () => { const n = R(1, 9) * 100 + rp([0, R(1, 9)]) * 10 + rp([0, 0, R(1, 9)]); return { t: "lv:mhear3", f: "listen", x: { say: sino(n), lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 수를 골라요", voice: sino(n), opts: near(n, [n % 100 ? Math.floor(n / 100) * 100 : n / 10, n + 100, n + 10, n + 1], 10), ans: String(n) }; } },
  { d: 3, g: () => { const th = R(1, 3), h = R(1, 2), n = th * 1000 + h * 100; return { t: "lv:mtho", big: blocks(th, h, 0, 0), bk: "svg", sub: "1000과 100이 몇 개씩 있나요? 모두 얼마일까요?", opts: near(n, [th * 100 + h * 10, n + 1000, n + 100, h * 1000 + th * 100], 100), ans: String(n) }; } },
  { d: 3, g: () => { const [h, t, o] = pick([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), k = R(0, 2), dg = [h, t, o][k], a = [100, 10, 1][k] * dg, s = String(h) + t + o; return { t: "lv:mplace", big: `<span class="plv">${[...s].map((c, i) => (i === k ? `<b>${c}</b>` : c)).join("")}</span>`, bk: "html", sub: `${s}에서 빨간 숫자 ${josa(String(dg), "은/는")} 얼마를 나타낼까요?`, opts: [String(dg), String(dg * 10), String(dg * 100)], ans: String(a) }; } },
  { d: 3, g: () => { const b = rp(BUILDS), k = rp(["상자", "둥근기둥", "공"] as const); return { t: "lv:mbuildc", big: buildPic(b), bk: "svg", sub: `입체도형으로 만든 ${josa(b.name, "이에요/예요")}. ${k} 모양은 몇 개일까요?`, opts: near(b.n[k], [b.n[k] + 1, b.n[k] - 1, b.n[k] + 2].filter((v) => v > 0)), ans: String(b.n[k]) }; } },
  { d: 3, g: () => { const x = rp([["상자", "네모"], ["둥근기둥", "동그라미"], ["고깔", "동그라미"], ["주사위", "네모"]] as [Solid, string][]); return { t: "lv:mstamp", big: solid(x[0], 130, rp(CC)), bk: "svg", sub: "바닥에 물감을 묻혀 도장처럼 찍어요. 어떤 모양이 찍힐까요?", opts: ["동그라미", "세모", "네모"], ans: x[1] }; } },
  { d: 3, g: () => { const ns = up(uniq(4, () => R(10, 99) * 10 + R(0, 9))).map(String); return slots("lv:mord3", "order", "작은 수부터 차례로 놓아요", ns.map(() => null), ns, []); } },
  { d: 3, g: () => { const b = R(0, 3), h = R(b ? 0 : 1, 4), t = R(0, 4), n = b * 1000 + h * 100 + t * 10; return { t: "lv:mmoney", big: money(b, 0, h, t), bk: "svg", sub: "돈은 모두 얼마일까요?", opts: near(n, [n + 100, b * 1000 + t * 100 + h * 10, n + 10, n + 1000], 10).map((x) => x + "원"), ans: n + "원" }; } },
  { d: 3, g: () => { const n = rp([R(20, 98), R(101, 998)]); return { t: "lv:mbet", big: numCards([n - 1, null, n + 1]), bk: "svg", sub: "두 수의 사이에 있는 수는 무엇일까요?", opts: near(n, [n + 10, n - 10, n + 2, n - 2]), ans: String(n) }; } },
  { d: 3, g: () => { const k = rp([2, 5]), m = R(2, 5), o = rp(OBJ.filter((x) => x[2] === "개")); return { t: "lv:mgrp", big: `<span class="lvgrp grps">${[...Array(m)].map(() => `<span class="grpb">${countRows(o[0], k, k === 5 ? 3 : 2)}</span>`).join("")}</span>`, bk: "html", sub: `${josa(o[1], "이/가")} ${k}개씩 ${m}묶음 있어요. 모두 몇 개일까요?`, opts: near(k * m, [k + m, k * m + k, k * m - k]), ans: String(k * m) }; } },
  { d: 4, g: () => { const c = two2(); return keypad("lv:mcol", "자리를 맞춰 셈하고 답을 써요", c.n, col(c), calcV(c.a, c.b, c.plus), "svg"); }, w: 2 },
  { d: 4, g: () => { const h = R(1, 5), t = R(1, 6), o = R(0, 8), n = h * 100 + t * 10 + o; return keypad("lv:mhunk", "수 모형이 나타내는 수를 써요", n, blocks(0, h, t, o), undefined, "svg"); } },
  { d: 4, g: () => { const c = two2(), o = rp([["🍓", "딸기", "개"], ["🍪", "쿠키", "개"], ["⭐", "별 스티커", "장"], ["🌰", "밤", "개"]]); return keypad("lv:mstory2", c.plus ? `${josa(o[1], "이/가")} ${c.a}${o[2]} 있어요. ${c.b}${josa(o[2], "을/를")} 더 모았어요. 모두 몇 ${o[2]}일까요?` : `${josa(o[1], "이/가")} ${c.a}${o[2]} 있어요. 친구에게 ${c.b}${josa(o[2], "을/를")} 주었어요. 몇 ${o[2]} 남았을까요?`, c.n, `<span class="spic">${o[0]}</span>`, undefined, "html"); } },
  { d: 4, g: () => { const c = two2(), yes = Math.random() < 0.5, s = yes ? c.n : c.n + rp([10, -10, 1]), e = `${c.a} ${c.plus ? "+" : "−"} ${c.b} = ${s}`; return ox("lv:mox5", e, yes, sent(e), { sub: `계산이 맞을까요?<small class="oxq">맞으면 ⭕, 틀리면 ❌</small>`, voice: `${sino(c.a)} ${c.plus ? "더하기" : "빼기"} ${josa(sino(c.b), "은/는")} ${sino(s)}. 맞으면 동그라미, 틀리면 엑스를 골라요`, x: { ox: 1, hint: "일의 자리끼리 먼저 셈해 보고, 그다음 십의 자리를 셈해서 맞춰 봐요!" } }); } },
  { d: 4, g: () => { const V = CUBE.filter((h) => h.length > 1), h = rp(V), sig = (x: number[][]) => topView(x), o = [...new Set([[[1, 1, 1]], [[1, 1], [1]], [[1, 1], [1, 1]], [[1, 1, 1], [1]], [[1, 1, 1], [1, 1]]].map(sig))].filter((x) => x !== sig(h)); return { t: "lv:mtop", big: cubes(h), bk: "svg", sub: "하늘을 나는 새가 위에서 내려다보면 어떻게 보일까요?", opts: sh([sig(h), ...pick(o, 2)]), ans: sig(h) }; } },
  {
    d: 4, g: () => {
      const s = pick(["원", "세모", "네모", "별", "하트"] as Sh[], 3), c = sh(CC).slice(0, 2), it = (i: number) => [s[i % 3], c[i % 2]] as [Sh, string], A = it(5);
      return { t: "lv:mcpat", big: shpRow([0, 1, 2, 3, 4].map(it).concat([null] as never[])), bk: "svg", sub: "모양과 색깔이 따로따로 되풀이돼요. ❓에 올 것은?", opts: sh([shp1(...A), shp1(A[0], c[0]), shp1(s[0], c[1]), shp1(s[0], c[0])]), ans: shp1(...A) };
    }, w: 2
  },
  { d: 4, g: () => { const s = pick(["원", "세모", "네모", "별", "하트"] as Sh[], 3), c = sh(CC).slice(0, 3), ask: [number, number] = [R(0, 2), R(0, 2)], cells = s.map((x) => c.map((y) => [x, y] as [Sh, string])), A = cells[ask[0]][ask[1]]; return { t: "lv:mmat", big: matrix(cells, ask, 0.62), bk: "svg", sub: "가로줄은 모양이 같고 세로줄은 색이 같아요. ❓에 들어갈 것은?", opts: sh([A, ...pick(cells.flat().filter((x) => x !== A && (x[0] === A[0] || x[1] === A[1])), 3)]).map((x) => shp1(x[0], x[1])), ans: shp1(A[0], A[1]) }; } },
  { d: 4, g: () => { const n = R(2, 9) * 10 + R(1, 8), t = Math.floor(n / 10), o = n % 10; return { t: "lv:mriddle", big: "🕵️", sub: `나는 어떤 수일까요? 10이 ${t}개 있고, 낱개는 ${o - 1}보다 1 커요.`, opts: near(n, [n - 1, n + 1, o * 10 + t]), ans: String(n) }; } },
  { d: 5, g: () => { const c = two2(true); return { t: "lv:mcolc", big: col(c), bk: "svg", sub: "일의 자리를 더하면 10이 넘어요. 답은 얼마일까요?", voice: calcV(c.a, c.b, true), opts: near(c.n, [c.n - 10, c.n + 10, c.n + 1], 10), ans: String(c.n) }; } },
  {
    d: 5, g: () => {
      const e = pick(PEM, 3), off = sh([0, 1, 2]), G = off.map((o) => [0, 1, 2].map((i) => e[(i + o) % 3])), r = R(0, 2), c = R(0, 2);
      return { t: "lv:msudo", big: `<span class="sudo">${G.map((row, j) => row.map((x, i) => `<i${j === r && i === c ? ' class="q"' : ""}>${j === r && i === c ? "?" : x}</i>`).join("")).join("")}</span>`, bk: "html", sub: "가로줄과 세로줄마다 세 그림이 한 번씩만 들어가요. ❓에 들어갈 것은?", opts: sh(e), ans: G[r][c] };
    }, w: 2
  },
  { d: 5, g: () => { const [ns, a, w] = rp([[[1, 2, 4, 7], 11, [10, 9, 8]], [[1, 2, 4, 8], 16, [10, 12, 9]], [[1, 3, 6, 10], 15, [12, 14, 11]], [[2, 3, 5, 8], 12, [10, 11, 9]], [[20, 19, 17, 14], 10, [11, 13, 12]], [[5, 10, 20, 40], 80, [50, 60, 45]]] as [number[], number, number[]][]); return { t: "lv:mgrown", big: numCards([...ns, null]), bk: "svg", sub: "커지고 작아지는 데에도 규칙이 있어요. ❓에 올 수는?", opts: sh([a, ...w]).map(String), ans: String(a) }; } },
  { d: 5, g: () => { const b = rp(BAL), k = R(2, 3), m = R(2, 3); return { t: "lv:mbal", big: `<span class="eqrows"><span>${b[0]}<b>=</b>${b[2].repeat(k)}</span><span>${b[0].repeat(m)}<b>=</b>❓</span></span>`, bk: "html", sub: `${b[1]} 1개의 무게는 ${b[3]} ${k}개와 같아요. ${b[1]} ${m}개는 ${b[3]} 몇 개와 같을까요?`, opts: near(k * m, [k + m, k * m + 1, k * m - 1]), ans: String(k * m) }; } },
  { d: 5, g: () => { const n = R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9); return trace(String(n), "잘 듣고 들은 수를 써요", sino(n), { big: "🎧", t: "trace:mhear3" }); } }
];

export const MATH: LRow[][] = [M1, M2, M3, M4, M5];
