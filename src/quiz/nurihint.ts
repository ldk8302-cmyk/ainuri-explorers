/**
 * 🐲 83단계: 누리가 보여 주는 힌트 — 긴 설명 대신 눈에 보이고 귀에 들리는 도움
 * 문제를 보고 알맞은 도움 하나를 골라요(그리기는 src/ui/nurihelp.ts).
 * 마지막 한 걸음(정답)은 늘 "?"로 남겨 아이가 말하게 해요.
 */
import { cho } from "../core/hangul";
import type { Q } from "./types";

export type Show =
  | { k: "count"; n: number; en?: boolean }              // 그림이 하나씩 반짝여요(화면에 정말 n개가 있을 때만)
  | { k: "dots"; op: "+" | "-" | "?"; a: number; b: number } // 구슬: 이어 세기 · 하나씩 빼기 · 빈칸 세기
  | { k: "tens"; op: "+" | "-" | ""; a: number; b: number }  // 십 막대와 낱개
  | { k: "hop"; xs: (number | null)[]; by: string[] }    // 수 사이를 폴짝(+2, +2, …)
  | { k: "size"; ns: number[] }                          // 수의 크기를 막대로
  | { k: "digit"; ns: number[] }                         // 큰 수: 맨 앞 숫자부터
  | { k: "syl"; s: string[] }                            // 손뼉 치며 한 글자씩
  | { k: "first"; t: string; say: string; en?: boolean } // 첫소리
  | { k: "spot"; t: string }                             // 글에서 다시 읽을 문장
  | { k: "unit" }                                        // 되풀이되는 묶음에 같은 색 테두리
  | { k: "hear" };                                       // 천천히 다시 듣기

export const strip = (t: string) => t.replace(/<br[^>]*>/g, " ").replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim();
const EN_N = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const isKo = (c: string) => /[가-힣]/.test(c);

/** 정답이 나타내는 수(6 · 6마리 · six · Three bees.) */
export function ansNum(q: Q): number {
  if (q.f === "keypad") return Number(q.x?.n);
  const a = strip(q.ans), m = a.match(/^(\d+)\s*(개|마리|대|명|송이|번째|장|권|자루|그루|군데)?$/);
  if (m) return Number(m[1]);
  const w = a.toLowerCase().match(/^([a-z]+)\b/);
  return w && /how many/i.test(strip(q.sub) + (q.voice || "") + strip(q.big)) ? EN_N.indexOf(w[1]) : -1;
}

/** 식: 6 + 3 = ? · 9 − 4 = ? · 4 + ? = 10 */
function expr(q: Q): Show | null {
  const t = strip(q.big).replace(/[□❓]/g, "?").replace(/−/g, "-").replace(/\b[a-z]+\b/gi, (w) => (EN_N.includes(w.toLowerCase()) ? String(EN_N.indexOf(w.toLowerCase())) : w));
  const m = t.match(/^(\d+|\?) ?([+-]) ?(\d+|\?) ?= ?(\d+|\?)$/);
  if (!m) return null;
  const [, A, op, B, C0] = m, C = q.x?.ox ? "?" : C0, a = Number(A), b = Number(B), c = Number(C);
  if (C === "?") {
    if (a > 99 || b > 99 || (op === "-" && b > a)) return null;
    if (op === "+") { const [x, y] = a >= b ? [a, b] : [b, a]; return x <= 10 && y <= 10 && y > 0 ? { k: "dots", op: "+", a: x, b: y } : { k: "tens", op: "+", a, b }; }
    return a <= 20 && b > 0 ? { k: "dots", op: "-", a, b } : { k: "tens", op: "-", a, b };
  }
  if (op === "+" && c <= 20) { const s = A === "?" ? b : a; return c > s ? { k: "dots", op: "?", a: s, b: c - s } : null; }
  return null;
}

/** 이야기 문제 · 모으기와 가르기: 두 수와 정답이 더하기나 빼기로 이어지면 구슬로 보여 줘요 */
function story(q: Q): Show | null {
  const t = strip(q.sub), n = ansNum(q);
  if (q.s !== "m" || q.x?.ox || n < 0 || /씩|묶음|줄|번째|사이|보다 \d+ (큰|작은)|카드/.test(t)) return null;
  const w = [...t.matchAll(/\d+/g)].map((m) => Number(m[0]));
  if (w.length !== 2) return null;
  const a = Math.max(...w), b = Math.min(...w);
  if (!b || a > 99 || a === b) return a + b === n && b && a <= 10 ? { k: "dots", op: "+", a, b } : null;
  if (a + b === n) return a <= 10 ? { k: "dots", op: "+", a, b } : { k: "tens", op: "+", a, b };
  if (a - b !== n) return null;
  if (/더 놓으면|갈랐|숨은|처음에/.test(t) && a <= 20) return /숨은/.test(t) ? null : { k: "dots", op: "?", a: b, b: n };
  return a <= 20 ? { k: "dots", op: "-", a, b } : { k: "tens", op: "-", a, b };
}
/** 상자 속에 숨은 구슬: 모두 8개, 밖에 2개 */
function hide(q: Q): Show | null { const m = strip(q.sub).match(/모두 (\d+)개.*숨은/), n = ansNum(q); return m && n > 0 && Number(m[1]) > n ? { k: "dots", op: "?", a: Number(m[1]) - n, b: n } : null; }

/** 화면에 차례로 놓인 수(그림 속 글자 포함). 수와 물음표만 있을 때 */
function row(q: Q): (number | null)[] | null {
  const svg = q.big.startsWith("<svg");
  const raw = svg ? [...q.big.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1].trim()) : q.big.replace(/<[^>]*>/g, " ").replace(/[○◯❓]/gu, " ? ").split(/[\s,→]+/);
  const w = raw.filter(Boolean);
  if (w.length < 2 || w.length > 8 || w.some((x) => !/^(\d+|\?|❓)$/.test(x))) return null;
  return w.map((x) => (/\d/.test(x) ? Number(x) : null));
}
const sg = (d: number) => (d > 0 ? `+${d}` : `−${-d}`);
function hop(q: Q): Show | null {
  if (q.x?.ox) return null;
  const sub = strip(q.sub), m = sub.match(/(\d+)보다 (\d+) (큰|작은) 수/);
  if (m && Number(m[2]) <= 10 && !/사이|낱개|보다 크고/.test(sub)) return { k: "hop", xs: [Number(m[1]), null], by: [(m[3] === "큰" ? "+" : "−") + m[2]] };
  if (/모두 몇 개|잘못|카드/.test(sub)) return null;
  const xs = row(q);
  if (!xs || xs.filter((x) => x === null).length !== 1) return null;
  const known = xs.map((x, i) => [x, i] as const).filter(([x]) => x !== null) as [number, number][];
  if (known.length === 1) { // 바로 앞 · 바로 뒤의 수
    const v = known[0][0];
    return xs[0] === null ? { k: "hop", xs: [null, v, v + 1], by: ["+1", "+1"] } : { k: "hop", xs: v > 0 ? [v - 1, v, null] : [v, null], by: v > 0 ? ["+1", "+1"] : ["+1"] };
  }
  const [[v0, i0], [v1, i1]] = known, d = (v1 - v0) / (i1 - i0);
  if (d && Number.isInteger(d) && known.every(([v, i]) => v === v0 + d * (i - i0))) return { k: "hop", xs, by: xs.slice(1).map(() => sg(d)) };
  const by = xs.slice(1).map((x, i) => (x === null || xs[i] === null ? "?" : sg(x - xs[i]!)));
  const s = by.filter((x) => x !== "?");
  return s.length >= 2 && (s.every((x) => x[0] === "+") || s.every((x) => x[0] !== "+")) ? { k: "hop", xs, by } : null;
}
function size(q: Q): Show | null {
  if (!/(가장|더) (큰|작은)|(큰|작은) 수부터/.test(strip(q.sub)) || /카드/.test(strip(q.sub)) || q.x?.ox) return null;
  const ns = row({ ...q, big: q.big.replace(/[◯○]/gu, " ") });
  if (!ns || ns.includes(null) || ns.length > 4) return null;
  const v = ns as number[], top = Math.max(...v);
  return top > 99 ? (v.every((x) => String(x).length === String(top).length) ? { k: "digit", ns: v } : null) : { k: "size", ns: v };
}

/** 낱말의 첫소리를 물어보는 문제에는 첫소리 힌트가 답이 돼요 · 조사는 소리로 골라야 해요 */
const NO_FIRST = /^(lv:)?(hjosa2?|hhjosa|hhcho|hhvowq|init|first|k:pfirst|k:first|k:last|eastart|ehoddf|estart|efirst|hjoin|hhswap|hhcomp|hchain|t:chain|odd|hodd|ewodd|ehrodd|diff|jong|hhomo)$/;
export function firstOf(q: Q): Show | null {
  if (q.x?.ox || q.f === "keypad" || NO_FIRST.test(q.t) || q.opts.length < 3) return null;
  const a = strip(q.ans), o = q.opts.map(strip);
  if (!a || o.some((x) => !x) || a.split(" ").length > 2 || a.length > 9 || /\d/.test(a)) return null;
  if (isKo(a[0])) {
    const c = cho(a[0]);
    if (!c || !o.every((x) => isKo(x[0])) || o.filter((x) => cho(x[0]) === c).length === o.length) return null;
    return { k: "first", t: c, say: a.replace(/\s/g, "").length > 1 ? a[0] : "" };
  }
  if (/^[A-Za-z]{2,}/.test(a) && a.split(" ").length === 1) {
    const f = a[0].toLowerCase();
    if (o.filter((x) => x[0]?.toLowerCase() === f).length === o.length) return null;
    return { k: "first", t: f, say: f.toUpperCase(), en: true };
  }
  return null;
}

/** 글을 읽고 푸는 문제: 답을 찾을 수 있는 문장 하나 */
export function spotOf(q: Q): Show | null {
  if (q.s !== "h" || q.f === "listen" || /hhmerge|hhtitle/.test(q.t) || /않|아닌/.test(strip(q.sub).split(/[.!] /).pop() || "")) return null;
  const txt = (h: string) => h.replace(/<[^>]*>/g, "\n").split(/\n|(?<=[.!?”])\s+/).map((x) => x.trim()).filter((x) => /[가-힣]{2}/.test(x));
  const big = txt(q.big), sub = txt(q.sub);
  const asks = (s: string) => /\?$|맞으면|골라요$|____/.test(s);
  const body = [...(big.length > 1 ? big : []), ...sub.filter((s) => !asks(s))].filter((s) => /[.!”]$/.test(s) || big.includes(s));
  if (body.length < 2) return null;
  const ask = q.x?.ox ? sub.filter((s) => /[.]$/.test(s)).pop() || sub[0] : sub.filter(asks).join(" "), src = q.x?.ox ? big : body;
  if (src.length < 2) return null;
  const stems = (s: string) => s.replace(/[^가-힣 ]/g, " ").split(/\s+/).filter((w) => w.length > 1).map((w) => w.slice(0, 2));
  const A = strip(q.ans).replace(/[^가-힣 ]/g, "").trim(), as = q.x?.ox ? [] : A.length === 1 ? [A] : stems(A), qs = stems(ask);
  const pt = (s: string) => as.filter((w) => s.includes(w)).length * 3 + qs.filter((w) => s.includes(w)).length;
  const best = src.map((s) => [pt(s), s] as const).sort((x, y) => y[0] - x[0]);
  // 까닭을 묻는데 답이 글에 그대로 없으면, 그 일 바로 앞 문장에 까닭이 있어요
  const at = src.indexOf(best[0][1]);
  if (/왜/.test(ask) && at > 0 && !as.some((w) => best[0][1].includes(w))) return { k: "spot", t: src[at - 1] };
  return best[0][0] >= 2 && best[0][0] > (best[1]?.[0] ?? 0) ? { k: "spot", t: best[0][1] } : null;
}

const syl = (q: Q): Show | null => { const m = /몇 글자/.test(strip(q.sub)) && strip(q.sub).match(/‘([가-힣]+)’/); return m ? { k: "syl", s: [...m[1]] } : null; };
/** 십 막대로 읽기: 23 */
const read = (q: Q): Show | null => { const m = /읽/.test(q.sub) && strip(q.big).match(/^(\d\d)$/); return m && Number(m[1]) > 10 ? { k: "tens", op: "", a: Number(m[1]), b: 0 } : null; };

/** 첫 번째 도움(보이는 것 · 들리는 것). canCount: 화면에 셀 수 있는 그림이 정말 n개 있나요? */
export function showOf(q: Q, canCount: (n: number) => boolean = () => false): Show | null {
  const e = expr(q); if (e) return e;
  const n = ansNum(q);
  if (n >= 2 && n <= 20 && !q.x?.ox && canCount(n)) return { k: "count", n, en: q.s === "e" };
  if (q.x?.ox && q.s === "m" && /\d+(개|마리|대|명).*있어요/.test(strip(q.sub)) && canCount(0)) return { k: "count", n: 0 };
  if (q.bk === "pic" && /규칙|되풀이|묶음/.test(q.sub) && !q.x?.ox && (q.big.match(/\p{Extended_Pictographic}/gu) || []).length > 4) return { k: "unit" };
  const v = story(q) || hide(q) || hop(q) || size(q) || syl(q) || read(q) || spotOf(q);
  if (v) return v;
  if (q.f === "listen") return { k: "hear" };
  return q.s === "h" || q.s === "e" ? firstOf(q) : null;
}
/** 긴 풀이 글은 첫 문장만 */
export function short(t: string): string {
  const p = t.split(/(?<=[.!?])\s+/); let s = p[0] || t;
  if (s.length < 14 && p[1]) s += " " + p[1];
  return s;
}
