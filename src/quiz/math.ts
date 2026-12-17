import { R, rp, sh } from "../core/util";
import { callName, josa, topic } from "../core/hangul";
import { nums, o4 } from "./common";
import { bars, calendar, clock, coins, COL, countRows, dot, dotsPattern, shape, shapeRow } from "../art/quizArt";
import type { Gen, QOut } from "./types";
import { FRIENDS } from "./fun";

/** 문장제에 나오는 친구 이름(입장한 친구들) */
let NAMES: string[] = [];
export const setFriendNames = (n: string[]) => { NAMES = n.filter(Boolean); };
/** 우리 반 친구 이름 + 입장한 친구 이름 */
const nm = () => callName(rp([...FRIENDS, ...NAMES.filter((n) => /^[가-힣]{2,4}$/.test(n))]));

export const OBJ: [string, string, string][] = [["🍬", "사탕", "개"], ["🍪", "쿠키", "개"], ["🍎", "사과", "개"], ["🎈", "풍선", "개"], ["🌷", "꽃", "송이"], ["🐟", "물고기", "마리"], ["🐥", "병아리", "마리"], ["⭐", "별", "개"], ["🍓", "딸기", "개"], ["🧸", "인형", "개"], ["🚗", "자동차", "대"], ["🍩", "도넛", "개"]];
const EM = ["🍎", "⭐", "🐥", "🍪", "🦋", "🌷", "🍓", "🎈", "🐞", "🍩"];
const WB: [string, string, string, string, string][] = [["🐘", "코끼리", "🐭", "생쥐", "무거운"], ["🐋", "고래", "🐟", "물고기", "큰"], ["🦒", "기린", "🐕", "강아지", "키가 큰"], ["🏔️", "산", "🏠", "집", "높은"], ["🚌", "버스", "🚲", "자전거", "긴"], ["🌳", "나무", "🌷", "꽃", "키가 큰"], ["🍉", "수박", "🍒", "체리", "무거운"], ["🐻", "곰", "🐿️", "다람쥐", "큰"]];
const NW = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
const DAYS = ["월", "화", "수", "목", "금", "토", "일"];

function mon(a: number, st: number) {
  const c = sh([-2, -1, 1, 2, 3].map((k) => a + k * st).filter((v) => v > 0)).slice(0, 3);
  return sh([a, ...c]).map((v) => v + "원");
}
const big = (s: string) => ({ big: s, bk: "expr" as const });

export function qM(d: number): QOut {
  const mx = d <= 2 ? 9 : 19;
  const T: Gen = {
    cnt: () => { const n = R(3, d === 1 ? 10 : 15), e = rp(EM); return { big: countRows(e, n), bk: "html", sub: "모두 몇 개일까요?", opts: nums(n, 1, 15), ans: String(n) }; },
    more: () => {
      const a = R(2, 9); let b = R(2, 9); if (b === a) b = a === 9 ? 8 : a + 1;
      const e1 = rp(EM), e2 = rp(EM);
      return { big: `<span class="vs">${countRows(e1, a, 3)}<b class="vsb" aria-hidden="true"></b>${countRows(e2, b, 3)}</span>`, bk: "html", sub: "어느 쪽이 더 많을까요?", opts: ["👈 왼쪽", "오른쪽 👉"], ans: a > b ? "👈 왼쪽" : "오른쪽 👉" };
    },
    nxt: () => { const n = R(1, mx); return { big: `${n} → ?`, bk: "expr", sub: `${n} 바로 다음에 오는 수는?`, opts: nums(n + 1, 1, mx + 1), ans: String(n + 1) }; },
    prv: () => { const n = R(2, mx + 1); return { big: `? → ${n}`, bk: "expr", sub: `${n} 바로 앞에 오는 수는?`, opts: nums(n - 1, 1, mx + 1), ans: String(n - 1) }; },
    mis: () => { const s = R(1, mx - 3), h = R(1, 3), q = [0, 1, 2, 3, 4].map((i) => (i === h ? "○" : String(s + i))); return { ...big(q.join(", ")), sub: "○에 들어갈 수는?", opts: nums(s + h, 1, mx + 3), ans: String(s + h) }; },
    add10: () => {
      const a = R(2, 9), b = R(1, 10 - a), c = a + b, t = R(0, 2);
      const x: [string, number] = t === 0 ? [`${a} + ${b} = ?`, c] : t === 1 ? [`${c} − ${a} = ?`, b] : [`${a} + ? = ${c}`, b];
      return { ...big(x[0]), sub: "계산해 봐요", opts: nums(x[1], 0, 10), ans: String(x[1]) };
    },
    pic10: () => {
      const a = R(1, 5), b = R(1, 5), e = rp(EM);
      return { big: `<span class="vs">${countRows(e, a, 5)}<b>+</b>${countRows(e, b, 5)}</span>`, bk: "html", sub: `${a} 더하기 ${b}는 얼마일까요?`, opts: nums(a + b, 1, 10), ans: String(a + b) };
    },
    fr10: () => { const a = R(1, 9); return { ...big(`${a} + ? = 10`), sub: "10이 되는 짝꿍 수를 찾아요", opts: nums(10 - a, 0, 10), ans: String(10 - a) }; },
    add20: () => { const a = R(6, 15), b = R(2, 20 - a), m = Math.random() < 0.5, r = m ? a + b : a; return { ...big(m ? `${a} + ${b} = ?` : `${a + b} − ${b} = ?`), sub: "계산해 봐요", opts: nums(r, 0, 20), ans: String(r) }; },
    cmp: () => { const a = R(10, 30); let b = R(10, 30); if (b === a) b++; const bg = Math.random() < 0.5; return { ...big(`${a}  ◯  ${b}`), sub: bg ? "더 큰 수를 골라요" : "더 작은 수를 골라요", opts: sh([String(a), String(b)]), ans: String(bg ? Math.max(a, b) : Math.min(a, b)) }; },
    pat: () => { const s = R(1, 6), k = R(2, 3), r = s + k * 3; return { ...big([s, s + k, s + 2 * k].join(", ") + ", ?"), sub: "규칙을 찾아봐요", opts: nums(r, 1, 25), ans: String(r) }; },
    dbl: () => { const a = R(2, 9); return { ...big(`${a} + ${a} = ?`), sub: "같은 수를 두 번 더해요", opts: nums(2 * a, 2, 18), ans: String(2 * a) }; },
    wd: () => {
      const o = rp(OBJ), n = nm();
      if (Math.random() < 0.5) {
        const a = R(3, 9), b = R(2, Math.min(9, 20 - a));
        return { big: `<span class="vs">${countRows(o[0], a, 5)}<b>+</b>${countRows(o[0], b, 5)}</span>`, bk: "html", sub: `${topic(n)} ${o[1]} ${a}${o[2]}를 가지고 있어요. 친구가 ${b}${o[2]}를 더 주었어요. 모두 몇 ${o[2]}일까요?`, opts: nums(a + b, 0, 20), ans: String(a + b), long: false };
      }
      const a = R(8, 15), b = R(2, a - 3);
      return { big: countRows(o[0], a, 5), bk: "html", sub: `${topic(n)} ${o[1]} ${a}${o[2]}가 있었어요. ${b}${o[2]}를 친구에게 주었어요. 몇 ${o[2]}가 남았을까요?`, opts: nums(a - b, 0, 20), ans: String(a - b) };
    },
    shape: () => { const t = rp([["삼각형", 3], ["사각형", 4], ["오각형", 5], ["원", 0], ["육각형", 6]] as [string, number][]); const all = ["삼각형", "사각형", "오각형", "원", "육각형"]; return { big: shape(t[1]), bk: "svg", sub: "이 도형의 이름은?", opts: o4(t[0], all), ans: t[0] }; },
    corner: () => { const n = R(3, 6), nmz = ["", "", "", "삼각형", "사각형", "오각형", "육각형"][n]; return { big: shape(n), bk: "svg", sub: `${topic(nmz)} 꼭짓점이 몇 개일까요?`, opts: nums(n, 2, 8), ans: String(n) }; },
    clock: () => { const h = R(1, 12); return { big: clock(h, 0), bk: "svg", sub: "시계가 가리키는 시각은? (짧은 빨간 바늘이 ‘시’예요)", opts: nums(h, 1, 12).map((x) => x + "시"), ans: h + "시" }; },
    half: () => { const h = R(1, 12); return { big: clock(h, 30), bk: "svg", sub: "시계가 가리키는 시각은? (긴 바늘이 6에 있으면 30분)", opts: nums(h, 1, 12).map((x) => x + "시 30분"), ans: h + "시 30분" }; },
    money: () => { const a = R(1, 3), b = R(1, 2), c = R(0, 2), t = 100 * a + 50 * b + 10 * c; return { big: coins([...Array(a).fill(100), ...Array(b).fill(50), ...Array(c).fill(10)]), bk: "svg", sub: "동전은 모두 얼마일까요?", opts: mon(t, c ? 10 : 50), ans: t + "원" }; },
    money2: () => { const a = R(1, 3), b = R(0, 2), c = R(1, 2), t = 500 * c + 100 * a + 50 * b; return { big: coins([...Array(c).fill(500), ...Array(a).fill(100), ...Array(b).fill(50)]), bk: "svg", sub: "동전은 모두 얼마일까요?", opts: mon(t, 100), ans: t + "원" }; },
    cmpw: () => { const w = rp(WB), r = Math.random() < 0.5; return { big: r ? `${w[0]}　❔　${w[2]}` : `${w[2]}　❔　${w[0]}`, bk: "text", sub: `둘 중에서 더 ${w[4]} 것은?`, opts: sh([w[0] + " " + w[1], w[2] + " " + w[3]]), ans: w[0] + " " + w[1] }; },
    two: () => { const o = rp(OBJ), n = nm(), a = R(10, 20), b = R(2, 8), c = R(2, 8), r = a - b + c; return { big: countRows(o[0], a, 5), bk: "html", sub: `${topic(n)} ${o[1]} ${a}${o[2]}가 있었어요. ${b}${o[2]}를 주고, ${c}${o[2]}를 더 받았어요. 지금은 몇 ${o[2]}일까요?`, opts: nums(r, 0, 40), ans: String(r) }; },
    tens: () => {
      if (Math.random() < 0.6) { const a = R(11, 35), b = R(10, 35); return { ...big(`${a} + ${b} = ?`), sub: "큰 수의 덧셈이에요", opts: nums(a + b, 10, 80), ans: String(a + b) }; }
      const a = R(30, 60), b = R(10, 25); return { ...big(`${a} − ${b} = ?`), sub: "큰 수의 뺄셈이에요", opts: nums(a - b, 5, 60), ans: String(a - b) };
    },
    pat4: () => { const s = R(2, 10), k = R(3, 6), r = s + k * 4; return { ...big([s, s + k, s + 2 * k, s + 3 * k].join(", ") + ", ?"), sub: "규칙을 찾아봐요", opts: nums(r, 1, 50), ans: String(r) }; },
    grp: () => {
      const o = rp(OBJ.filter((x) => x[2] === "개")), n = R(2, 4), k = R(2, 5);
      return { big: `<span class="bags">${[...Array(n)].map(() => `<span class="bag">${countRows(o[0], k, 5)}</span>`).join("")}</span>`, bk: "html", sub: `한 봉지에 ${o[1]} ${k}${o[2]}씩 ${n}봉지가 있어요. ${topic(o[1])} 모두 몇 ${o[2]}일까요?`, opts: nums(n * k, 1, 25), ans: String(n * k) };
    },
    bars: () => {
      const q = new Set<number>(); while (q.size < 3) q.add(R(3, 10));
      const a = [...q], lg = Math.random() < 0.5, tg = lg ? Math.max(...a) : Math.min(...a), lab = ["가", "나", "다"];
      return { big: bars(a, lab), bk: "svg", sub: lg ? "가장 긴 막대는?" : "가장 짧은 막대는?", opts: lab, ans: lab[a.indexOf(tg)] };
    },
    dots: () => {
      const k = rp([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]), cs = sh(COL).slice(0, 3), seq: string[] = [];
      for (let i = 0; i < 6; i++) seq.push(cs[k[i % k.length]]);
      const ans = seq[5], cl = new Set([ans]);
      for (const c of sh(COL)) { if (cl.size >= 4) break; cl.add(c); }
      return { big: dotsPattern(seq.slice(0, 5)), bk: "svg", sub: "규칙을 찾아서 ?에 들어갈 색을 골라요", opts: sh([...cl]).map((c) => dot(c)), ans: dot(ans) };
    },
    cntshape: () => {
      const t = R(0, 2), name = ["동그라미", "삼각형", "사각형"][t], n = R(2, 6), tot = R(8, 10);
      const arr = sh([...Array(tot)].map((_, i) => (i < n ? t : rp([0, 1, 2].filter((x) => x !== t)))));
      return { big: shapeRow(arr), bk: "svg", sub: `${topic(name)} 모두 몇 개일까요?`, opts: nums(n, 1, 8), ans: String(n) };
    },
    numword: () => {
      const n = R(1, 10);
      if (Math.random() < 0.5) return { big: NW[n - 1], bk: "word", sub: `‘${NW[n - 1]}’를 숫자로 쓰면?`, opts: nums(n, 1, 10), ans: String(n) };
      return { ...big(String(n)), sub: `숫자 ${josa(String(n), "을/를")} 우리말로 세면?`, opts: o4(NW[n - 1], NW), ans: NW[n - 1] };
    },
    weekday: () => { const i = R(0, 6), nx = Math.random() < 0.5, t = (nx ? i + 1 : i + 6) % 7; return { big: calendar(DAYS[i]), bk: "svg", sub: `${DAYS[i]}요일 ${nx ? "다음" : "전"} 날은 무슨 요일?`, opts: o4(DAYS[t] + "요일", DAYS.map((x) => x + "요일")), ans: DAYS[t] + "요일" }; },
    sortn: () => {
      const q = new Set<number>(); while (q.size < 3) q.add(R(2, 30));
      const a = [...q], asc = Math.random() < 0.5, ok = [...a].sort((x, y) => (asc ? x - y : y - x)).join(" → "), bad = new Set<string>();
      let t = 0; while (bad.size < 2 && t++ < 60) { const x = sh(a).join(" → "); if (x !== ok) bad.add(x); }
      return { ...big(a.join("   ")), sub: asc ? "작은 수부터 순서대로 놓으면?" : "큰 수부터 순서대로 놓으면?", opts: sh([ok, ...bad]), ans: ok, long: true };
    },
    big3: () => { const q = new Set<number>(); while (q.size < 3) q.add(R(10, 60)); const a = [...q], bg = Math.random() < 0.5; return { ...big(a.join("   ")), sub: bg ? "가장 큰 수는?" : "가장 작은 수는?", opts: sh(a.map(String)), ans: String(bg ? Math.max(...a) : Math.min(...a)) }; }
  };
  const L = [
    ["cnt", "more", "nxt", "prv", "mis", "cntshape", "numword", "bars", "pic10"],
    ["add10", "fr10", "nxt", "mis", "cnt", "more", "dots", "cntshape", "numword", "bars", "pic10", "shape"],
    ["add20", "cmp", "pat", "dbl", "mis", "fr10", "dots", "weekday", "sortn", "corner"],
    ["wd", "shape", "clock", "money", "cmpw", "add20", "pat", "sortn", "weekday", "dots", "corner"],
    ["two", "tens", "pat4", "grp", "half", "money2", "big3", "wd", "sortn", "dots", "clock"]
  ][d - 1];
  const t = rp(L);
  return Object.assign(T[t](), { t });
}
