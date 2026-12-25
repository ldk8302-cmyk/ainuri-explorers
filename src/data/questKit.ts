/** 📖 이야기 모험의 걸음 종류와 문제 만드는 도구(76 · 78단계) */
import { sh } from "../core/util";
import type { Subj } from "../quiz/types";

/** 무대 위 그림: [그림 이름, 가운데 x%, 바닥에서 y%, 폭 %, 움직임] */
export type Actor = [string, number, number, number, string?];
/** pic 그림 · txt 글 · ani 소리 상자 · n 숫자 · col 색 동그라미 · shape 모양 · hole 모양 구멍 · off 써 버린 것(흐리게) · gray 색을 잃은 것 */
export interface Card { pic?: string; txt?: string; ani?: string; n?: number; col?: string; shape?: Shape; hole?: boolean; off?: boolean; gray?: boolean; /** 시계: 시 · 분 */ clk?: [number, number] }
export type Shape = "tri" | "cir" | "sq" | "half" | "star";
/** bg2: 위에 겹치는 배경과 진하기(놀이에서는 해낸 만큼 진해져요) · rainbow: 하늘에 무지개 */
interface Base { part: Part; bg?: string; bg2?: [string, number]; rainbow?: boolean; say: string; cast?: Actor[]; }
export type Part = 0 | 1 | 2 | 3 | 4;
export const PARTS = ["만나기", "단서", "놀이", "해결", "선물"];
export type Step =
  | (Base & { k: "tell"; snd?: string; inst?: string; end?: boolean })
  | (Base & { k: "pick"; s: Subj; t: string; opts: Card[]; ans: number; show?: Card[]; hint: string; en?: string })
  | (Base & { k: "listen"; s: Subj; t: string; opts: Card[]; ans: number; hint: string })
  | (Base & { k: "give"; s: Subj; t: string; food: string; n: number; pool: number; show?: Card[]; hint: string })
  | (Base & { k: "order"; s: Subj; t: string; opts: Card[]; seq: number[]; hint: string })
  | (Base & { k: "hide"; baby: string; babies?: string[]; props?: string[]; snd: string; n: number; done: string })
  | (Base & { k: "trail"; who: string; walker?: string; mark?: string; /** 숫자 대신 쓸 글(요일) */ marks?: string[]; by?: number; n: number; done: string })
  | (Base & { k: "jump"; who: string; n: number; done: string })
  | (Base & { k: "band"; who: string[]; snds?: string[]; names?: string[]; done: string })
  // ── 78단계: 새싹 섬 놀이 ──
  /** 찾기: 맞는 것만 모두 누르기 */
  | (Base & { k: "find"; yes: string[]; no: string[]; hint: string; done: string })
  /** 나누기: 하나씩 알맞은 통에 */
  | (Base & { k: "sort"; items: { pic?: string; txt?: string; b: number }[]; bins: { txt: string; pic?: string; col: string }[]; hint: string; done: string })
  /** 색 섞기 */
  | (Base & { k: "mix"; todo: { col: string; name: string; of: [number, number] }[]; hint: string; done: string })
  /** 짝 맞추기: 위 카드 → 아래 카드 */
  | (Base & { k: "match"; top: Card[]; bot: Card[]; hint: string; done: string })
  /** 무지개 그리기 */
  | (Base & { k: "arc"; done: string })
  /** 신호등 건너기: 초록불일 때만 */
  | (Base & { k: "light"; n: number; hint: string; done: string })
  /** 문지르기: 세균 닦기 · 별 조각 빛내기 */
  | (Base & { k: "rub"; items: string[]; to: string; hits: number; done: string })
  // ── 84단계: 나침반 섬 놀이 ──
  /** 시계 맞추기: 숫자를 눌러 짧은바늘 옮기기 */
  | (Base & { k: "clock"; todo: { h: number; say: string; pic?: string }[]; hint: string; done: string })
  /** 길 찾기: 화살표로 미로 지나가기(get 이 있으면 셋을 주워야 도착) */
  | (Base & { k: "maze"; who: string; goal: string; w: number; h: number; get: string; done: string })
  /** 짝 기억하기: 카드를 두 장씩 뒤집기 */
  | (Base & { k: "pairs"; pics: string[]; hint: string; done: string });
export interface Episode { icon: string; name: string; gift: string; make: () => Step[] }
export interface Quest { intro: string; ep: Episode[] }

/** 답 하나와 다른 보기로 섞은 카드 */
export function mix<T>(ans: T, others: T[]): { opts: T[]; ans: number } {
  const o = sh([ans, ...others]);
  return { opts: o, ans: o.indexOf(ans) };
}
export const nums = (a: number) => mix<Card>({ n: a }, sh([a - 2, a - 1, a + 1, a + 2].filter((x) => x > 0)).slice(0, 2).map((n): Card => ({ n })));
/** 읽을 때 “사개”가 되지 않게 우리말로: 세 개 · 네 개 */
export const GAE = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟"], SET = ["", "하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟"];
export const rep = (pic: string, n: number): Card[] => Array.from({ length: n }, () => ({ pic }));
const SND = ["hen", "cow", "sheep", "pig"];
export const KO: Record<string, string> = { hen: "닭", cow: "소", sheep: "양", pig: "돼지", cat: "고양이", dog: "강아지", rain: "비 내리는", waves: "파도", brush: "이 닦는", siren: "사이렌", horn: "자동차 경적", knock: "문 두드리는", snore: "코 고는" };
/** 소리를 듣고 상자 고르기 */
export const listen = (a: string, say: string, part: Part, bg: string, no?: string[]): Step => {
  const m = mix<Card>({ ani: a }, (no || sh(SND.filter((x) => x !== a)).slice(0, 2)).map((ani) => ({ ani })));
  return { k: "listen", part, bg, s: "s", t: "q:listen", say, ...m, hint: `상자를 눌러 끝까지 들어 봐요. ${KO[a]} 소리는 어떤 소리였나요?` };
};

/** 🔊 읽어 줄 보기: 글로 된 보기는 질문 다음에 차례로 읽어 줘요. 글자를 읽어서 찾는 문제는 소리가 곧 정답이라 읽지 않아요 */
const NUM_SAY: Record<string, string> = { 100: "일공공", 112: "일일이", 114: "일일사", 119: "일일구" }, PIC_SAY: Record<string, string> = { apple: "사과", banana: "바나나" };
export function readOpts(s: Step): string[] {
  if ((s.k !== "pick" && s.k !== "order") || !s.opts.some((c) => c.txt) || /라고 쓴|이름을 붙여|이름표|바르게 읽어|글자를/.test(s.say) || s.opts.every((c) => !/[가-힣]/.test(c.txt || "") && !/^1\d\d$/.test(c.txt || ""))) return [];
  return s.opts.map((c) => (c.txt || PIC_SAY[c.pic || ""] || "").replace(/1\d\d/g, (n) => NUM_SAY[n] || n));
}
