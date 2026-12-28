/** 단계 문제 은행을 만들 때 함께 쓰는 작은 도구들 */
import { sh } from "../core/util";
import type { QOut } from "./types";

export type G = () => QOut;
/** g: 문제 만들기 · w: 더 자주 나오게(기본 1) · d: 단계 안에서 어려운 정도 1~5(없으면 형식으로 어림해요) */
export interface LRow { g: G; w?: number; d?: number }
export const pick = <T,>(a: readonly T[], n: number, keep: T[] = []) => { const out = [...keep]; for (const x of sh(a)) { if (out.length >= n) break; if (!out.includes(x)) out.push(x); } return out; };
/** 정답 a + 다른 보기(모두 섞어서) */
export const opt = (a: string, pool: readonly string[], n = 4) => sh(pick([...new Set(pool)].filter((x) => x !== a), n - 1, []).concat(a));
export const NR = { nr: 1 }; // 보기를 소리로 읽어 주면 답이 들리는 문제(읽기 연습)
export const NB = { nr: 2 }; // 🔊를 눌러도 읽지 않아요: 글자 모양 · 쓰는 법을 보는 문제라 소리가 도움이 안 되거나 바로 답이 돼요
export const LN = { ln: 1 }; // 글자 보기를 이름만 읽어요("S is for sun"이라고 하면 sun의 첫 글자를 알려 주게 돼요)
export const sent = (s: string) => `<span class="lvsent">${s}</span>`;

/** ⭕❌ 참/거짓 문제: 보기는 언제나 ⭕ 맞아요 · ❌ 아니에요(순서도 같아요) */
export const OX_O = "⭕ 맞아요", OX_X = "❌ 아니에요";
export const OX_EN_O = "⭕ Yes", OX_EN_X = "❌ No";
export function ox(t: string, stmt: string, truth: boolean, big: string, o: Partial<QOut> & { en?: string; enMode?: boolean } = {}): QOut {
  const { enMode, ...rest } = o;
  const [O, X] = enMode ? [OX_EN_O, OX_EN_X] : [OX_O, OX_X];
  return {
    t, big, bk: big.startsWith("<svg") ? "svg" : big.startsWith("<") ? "html" : undefined,
    sub: `${stmt}<small class="oxq">${enMode ? "Yes or No?" : "맞으면 ⭕, 틀리면 ❌"}</small>`,
    voice: enMode ? `${stmt.replace(/<[^>]*>/g, "")} Yes or no?` : `${stmt.replace(/<[^>]*>/g, "")} 맞으면 동그라미, 틀리면 엑스를 골라요`,
    vlang: enMode ? "en-US" : undefined,
    opts: [O, X], ans: truth ? O : X, x: { ox: 1 }, ...rest
  };
}
