/**
 * 💰 돈 세기 문제: 동전과 지폐 · 마트 장보기 · 영수증 — 진짜 돈과 물건값만 나와요
 * 질문 글은 되도록 같은 문장을 써요(모두 녹음으로 읽어 주려고요). 값은 그림에 나와요.
 */
import { R, rp, sh } from "../core/util";
import { josa } from "../core/hangul";
import { o4 } from "./common";
import { sort } from "./interactive";
import { billCoin, moneyRow } from "../art/moneyArt";
import { GOODS, MONEY, won } from "../data/money";
import type { QIn } from "./types";

type TQ = QIn & { t: string };
const T = (t: string, q: QIn): TQ => ({ ...q, t });
type Good = (typeof GOODS)[number];
const tag = (g: Good, n = 1) => `<span class="ptag"><span class="gi">${g[0]}</span><b>${g[1]}${n > 1 ? ` ${n}개` : ""}</b><small>${won(g[2])}</small></span>`;
const shelf = (L: Good[]) => `<div class="mshelf">${L.map((g) => tag(g)).join("")}</div>`;
const lab = (g: Good) => `${g[0]} ${g[1]}`;
/** 값을 큰돈부터 나누기 */
export function change(n: number): number[] { const out: number[] = []; for (const v of [50000, 10000, 5000, 1000, 500, 100, 50, 10]) while (n >= v) { out.push(v); n -= v; } return out; }
/** 틀린 값: 가까운 500원 · 1000원 차이로 */
const near = (n: number, step: number) => sh([n + step, n - step, n + step * 2, n - step * 2, n + step * 3].filter((x) => x > 0)).map(won);
const sum = (L: number[]) => L.reduce((a, b) => a + b, 0);

export function coinQ(d: number): TQ {
  switch (rp(["what", "count", "count", "count", "big", "swap", "who", "sort"])) {
    case "what": { const m = rp(MONEY); return T("t:mwhat", { big: `<span class="mone">${billCoin(m.v)}</span>`, bk: "html", sub: "이 돈은 얼마일까요?", opts: o4(won(m.v), MONEY.map((x) => won(x.v))), ans: won(m.v) }); }
    case "big": { const L = sh([...MONEY]).slice(0, 3), up = Math.random() < 0.5, a = L.reduce((x, y) => (up ? y.v > x.v : y.v < x.v) ? y : x); return T(up ? "t:mbig" : "t:msmall", { big: moneyRow(L.map((x) => x.v)), bk: "html", sub: up ? "가장 큰 돈은 얼마일까요?" : "가장 작은 돈은 얼마일까요?", opts: L.map((x) => won(x.v)), ans: won(a.v) }); }
    case "swap": {
      const [a, b, n] = rp<[string, string, number]>([["백 원", "십 원", 10], ["오백 원", "백 원", 5], ["천 원", "오백 원", 2], ["오천 원", "천 원", 5], ["만 원", "오천 원", 2], ["만 원", "천 원", 10], ["오십 원", "십 원", 5], ["오만 원", "만 원", 5]]);
      const v = MONEY.find((x) => x.name === a)!.v, w = MONEY.find((x) => x.name === b)!;
      const ask = (j: string) => `${josa(a, "은/는")} ${b}짜리 몇 ${j} 같을까요?`, sub = ask(w.bill ? "장과" : "개와");
      // 🎙️ "장과"는 아직 녹음이 없어요 → 녹음이 생길 때까지는 예전 녹음("장와")으로 읽어요. 네 문장을 녹음하면 voice 를 지워요(docs/voice-google.md)
      return T("t:mswap", { ...(w.bill ? { voice: ask("장와") } : {}), big: `<div class="mswap">${billCoin(v)}<i>=</i>${billCoin(w.v)}<b>× ?</b></div>`, bk: "html", sub, opts: o4(n + (w.bill ? "장" : "개"), [2, 3, 4, 5, 8, 10].map((x) => x + (w.bill ? "장" : "개"))), ans: n + (w.bill ? "장" : "개") });
    }
    case "who": { const m = rp(MONEY), L = MONEY.filter((x) => (x.v >= 100 && x.v !== 500) === (m.v >= 100 && m.v !== 500)), all = [...L, ...(L.length < 4 ? [{ pic: "거북선" }] : [])]; return T("t:mwho", { big: `<div class="mswap"><b>${m.name}</b></div>`, bk: "html", sub: `${m.name}에는 무엇이 그려져 있을까요?`, opts: o4(m.pic, all.map((x) => x.pic)), ans: m.pic }); }
    case "sort": return { ...sort("t:msort", "동전과 지폐로 나누어요", "동전", "지폐", MONEY.filter((x) => !x.bill).map((x) => won(x.v)), MONEY.filter((x) => x.bill).map((x) => won(x.v)), 4), t: "t:msort" };
    default: {
      const L = d <= 1 ? [...Array(R(1, 4)).fill(100), ...Array(R(0, 1)).fill(500)] : d <= 3 ? [...Array(R(1, 3)).fill(1000), ...Array(R(0, 1)).fill(500), ...Array(R(0, 3)).fill(100)] : [...Array(R(0, 1)).fill(10000), ...Array(R(0, 1)).fill(5000), ...Array(R(1, 3)).fill(1000), ...Array(R(0, 1)).fill(500)];
      const n = sum(L); return T("t:mcount", { big: moneyRow(L.sort((a, b) => b - a)), bk: "html", sub: "돈은 모두 얼마일까요?", opts: o4(won(n), near(n, n % 500 ? 100 : n >= 3000 ? 1000 : 100)), ans: won(n) });
    }
  }
}
export function martQ(d: number): TQ {
  const cheap = GOODS.filter((g) => g[2] <= (d <= 2 ? 3000 : 5000)), g = rp(cheap);
  switch (rp(["price", "low", "can", "sum", "sum", "change", "change", "exact"])) {
    case "price": { const L = sh([...GOODS]).filter((x, i, A) => A.findIndex((y) => y[2] === x[2]) === i).slice(0, 4), a = L[0]; return T("t:mprice", { big: shelf(sh([...L])), bk: "html", sub: `가격표를 봐요. ${josa(a[1], "은/는")} 얼마일까요?`, opts: sh(L.map((x) => won(x[2]))), ans: won(a[2]) }); }
    case "low": { const L = sh([...GOODS]).filter((x, i, A) => A.findIndex((y) => y[2] === x[2]) === i).slice(0, 3), up = Math.random() < 0.5, a = L.reduce((x, y) => (up ? y[2] > x[2] : y[2] < x[2]) ? y : x); return T(up ? "t:mhigh" : "t:mlow", { big: shelf(L), bk: "html", sub: up ? "가장 비싼 물건은 무엇일까요?" : "가장 싼 물건은 무엇일까요?", opts: L.map(lab), ans: lab(a) }); }
    case "can": { const m = rp([1000, 2000, 3000]), can = GOODS.filter((x) => x[2] <= m), no = sh(GOODS.filter((x) => x[2] > m)).slice(0, 2), a = rp(can), L = sh([a, ...no]); return T("t:mcan", { big: `<div class="mbuy">${moneyRow(change(m))}</div>${shelf(L)}`, bk: "html", sub: "이 돈으로 살 수 있는 물건은 무엇일까요?", opts: L.map(lab), ans: lab(a) }); }
    case "exact": { const w = sh([g[2] + 500, g[2] - 500, g[2] + 1000].filter((x) => x > 0)).slice(0, 2), opt = (n: number) => moneyRow(change(n), true); return T("t:mexact", { big: shelf([g]), bk: "html", sub: "값을 딱 맞게 낸 것은 어느 것일까요?", opts: sh([g[2], ...w]).map(opt), ans: opt(g[2]) }); }
    case "sum": { const b = rp(cheap.filter((x) => x !== g)), n = g[2] + b[2]; return T("t:msum", { big: shelf([g, b]), bk: "html", sub: "두 가지를 사면 모두 얼마일까요?", opts: o4(won(n), near(n, 500)), ans: won(n) }); }
    default: { const pay = [1000, 5000, 10000].find((x) => x > g[2])!, n = pay - g[2]; return T("t:mchange", { big: `${shelf([g])}<div class="mbuy"><small>낸 돈</small>${billCoin(pay)}</div>`, bk: "html", sub: "물건을 사고 돈을 냈어요. 거스름돈은 얼마일까요?", opts: o4(won(n), near(n, 500)), ans: won(n) }); }
  }
}
/** 영수증 날짜(소리로 읽어 주려고 몇 날만 써요) */
const DAYS = ["1월 3일", "3월 2일", "3월 5일", "5월 2일", "5월 5일", "7월 3일", "8월 5일", "10월 3일", "12월 5일"];
export interface Slip { items: [Good, number][]; total: number; paid: number; day: string }
export function slip(n = 3): Slip {
  const items = sh(GOODS.filter((g) => g[2] <= 5000)).slice(0, n).map((g) => [g, g[2] <= 1500 ? R(1, 3) : 1] as [Good, number]);
  const total = sum(items.map(([g, k]) => g[2] * k)), paid = [5000, 10000, 20000].find((x) => x > total)!;
  return { items, total, paid, day: rp(DAYS) };
}
export const slipHtml = (s: Slip, on = "") => {
  const r = (k: string, a: string, b: string, c = "") => `<div class="rl ${c}${on === k ? " on" : ""}" data-r="${k}"><span>${a}</span><b>${b}</b></div>`;
  return `<div class="slip"><div class="rl top${on === "shop" ? " on" : ""}" data-r="shop"><b>아이누리 마트</b></div>${r("date", "산 날", s.day)}<div class="rit${on === "items" ? " on" : ""}" data-r="items">${s.items.map(([g, k]) => `<div><span>${g[0]} ${g[1]}</span><i>${k}개</i><b>${won(g[2] * k)}</b></div>`).join("")}</div>${r("sum", "합계", won(s.total), "sum")}${r("paid", "낸 돈", won(s.paid))}${r("change", "거스름돈", won(s.paid - s.total))}</div>`;
};
export function slipQ(): TQ {
  const s = slip(R(2, 3)), big = slipHtml(s), Q = (t: string, sub: string, opts: string[], ans: string) => T(t, { big, bk: "html", sub, opts, ans }), [g, k] = rp(s.items);
  const V = [s.total, s.paid, s.paid - s.total, ...s.items.map(([x, n]) => x[2] * n)].map(won);
  switch (rp(["sum", "paid", "change", "many", "not", "day", "high", "why"])) {
    case "sum": return Q("t:rsum", "영수증을 봐요. 물건값은 모두 얼마일까요?", o4(won(s.total), V), won(s.total));
    case "paid": return Q("t:rpaid", "영수증을 봐요. 낸 돈은 얼마일까요?", o4(won(s.paid), V), won(s.paid));
    case "change": return Q("t:rchange", "영수증을 봐요. 거스름돈은 얼마일까요?", o4(won(s.paid - s.total), V), won(s.paid - s.total));
    case "many": return Q("t:rmany", `영수증을 봐요. ${josa(g[1], "을/를")} 몇 개 샀을까요?`, ["1개", "2개", "3개"], k + "개");
    case "not": { const n = rp(GOODS.filter((x) => !s.items.some(([y]) => y === x))); return Q("t:rnot", "영수증에 없는 물건은 무엇일까요?", sh([...s.items.map(([x]) => lab(x)), lab(n)]), lab(n)); }
    case "day": return Q("t:rday", "영수증을 봐요. 물건을 산 날은 언제일까요?", o4(s.day, DAYS, 3), s.day);
    case "high": { const top = Math.max(...s.items.map(([x, n]) => x[2] * n)), H = s.items.filter(([x, n]) => x[2] * n === top); if (H.length === 1) return Q("t:rhigh", "영수증에서 돈이 가장 많이 든 물건은 무엇일까요?", s.items.map(([x]) => lab(x)), lab(H[0][0])); }
    // eslint-disable-next-line no-fallthrough
    default: { const q = rp([["영수증은 왜 잘 가지고 있어야 할까요?", "물건을 바꿀 때 필요해요", "먹을 수 있어서|돈으로 쓸 수 있어서"], ["영수증은 언제 받을까요?", "물건값을 낸 뒤에", "가게에 들어갈 때|집에서 잘 때"], ["합계는 무슨 뜻일까요?", "모두 더한 돈", "가장 싼 물건|가게 이름"]]); return Q("t:rwhy", q[0], sh([q[1], ...q[2].split("|")]), q[1]); }
  }
}
const th = (name: string, g: (d: number) => TQ) => ({ s: "m" as const, name, g });
export const MONEY_THEMES = { shop: th("돈 세기", (d) => rp([coinQ, martQ, slipQ])(d)), "shop-coin": th("동전과 지폐", coinQ), "shop-mart": th("마트 장보기", martQ), "shop-slip": th("영수증", slipQ) };
