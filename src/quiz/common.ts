import { R, rp, sh } from "../core/util";
import { hasJong } from "../core/hangul";
import type { QIn } from "./types";

/** 정답 a 와 서로 다른 보기 n-1개 */
export function o4(a: string, pool: readonly string[], n = 4): string[] {
  const q = new Set([a]);
  for (const x of sh(pool)) {
    if (q.size >= n) break;
    if (x !== a) q.add(x);
  }
  return sh([...q]);
}

/** 빈칸 뒤 조사가 힌트가 되지 않도록 받침이 같은 낱말만 보기로 */
export function o4j(a: string, pool: readonly string[], n = 4) {
  const j = hasJong(a);
  return o4(a, pool.filter((x) => hasJong(x) === j), n);
}

/** 서로 헷갈리지 않는 줄만 골라요(한 동물의 답이 다른 동물에게도 맞으면 함께 내지 않아요) */
export function apartRows<T extends [string, string, string, string[]]>(rows: T[], n: number): T[] {
  const out: T[] = [];
  for (const r of sh(rows)) {
    if (out.length >= n) break;
    if (out.some((o) => o[3].includes(r[2]) || r[3].includes(o[2]))) continue;
    out.push(r);
  }
  return out;
}
/** 숫자 보기 */
export function nums(a: number, lo: number, hi: number, n = 4): string[] {
  const q = new Set([a]);
  let t = 0;
  while (q.size < n && t++ < 60) {
    const v = a + R(-3, 3);
    if (v >= lo && v <= hi) q.add(v);
  }
  for (let v = lo; q.size < n && v <= hi; v++) q.add(v);
  return sh([...q]).map(String);
}

/** [질문, 정답, 오답, 오답, (그림)] 문제 은행에서 하나 */
export type BankRow = readonly [string, string, string, string, string?];
export function bank(B: readonly BankRow[], icons?: readonly string[], range?: number): QIn {
  const i = R(0, (range ? Math.min(range, B.length) : B.length) - 1);
  const b = B[i];
  const big = b[4] ?? icons?.[i] ?? "❓";
  const long = [b[1], b[2], b[3]].some((x) => x.length > 5);
  return { big, sub: b[0], opts: sh([b[1], b[2], b[3]]), ans: b[1], long };
}

/** 분류 문제: 카테고리 이름, 그림, 구성원 [그림, 이름] */
export interface Cat { name: string; icon: string; q: string; nq: string; items: readonly (readonly [string, string])[] }
export const lbl = (a: readonly [string, string]) => a[0] + " " + a[1];

export function classify(cats: readonly Cat[], groupOf?: (c: Cat) => readonly Cat[]): QIn {
  const A = rp(cats);
  const others = (groupOf ? groupOf(A) : cats).filter((c) => c !== A);
  const inA = new Set(A.items.map((x) => x[1]));
  const outPool = others.flatMap((c) => c.items).filter((x) => !inA.has(x[1]));
  const dedupe = (arr: (readonly [string, string])[]) => {
    const m = new Map<string, readonly [string, string]>();
    arr.forEach((x) => m.set(x[1], x));
    return [...m.values()];
  };
  const out = dedupe(outPool);
  if (Math.random() < 0.6 || A.items.length < 3 || !A.nq) {
    const a = rp(A.items);
    const opts = [a, ...sh(out).slice(0, 3)].map(lbl);
    return { big: A.icon, sub: A.q, opts: sh(opts), ans: lbl(a), long: true };
  }
  const three = sh(A.items).slice(0, 3);
  const odd = rp(out);
  return { big: A.icon, sub: A.nq, opts: sh([...three, odd].map(lbl)), ans: lbl(odd), long: true };
}

/** 낱말 그림 3~4개에서 고르기 [그림, 이름, 값] */
export function pickBy<T extends readonly [string, string, string]>(rows: readonly T[], sub: (r: T) => string): QIn {
  const a = rp(rows);
  return { big: a[0], sub: sub(a), opts: o4(a[2], rows.map((x) => x[2])), ans: a[2] };
}
