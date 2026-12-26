/** 📖 이야기 모험의 걸음 종류와 문제 만드는 도구(76 · 78단계) */
import { sh } from "../core/util";
import type { Subj } from "../quiz/types";

/** 무대 위 그림: [그림 이름, 가운데 x%, 바닥에서 y%, 폭 %, 움직임] */
export type Actor = [string, number, number, number, string?];
/** pic 그림 · txt 글 · ani 소리 상자 · n 숫자 · col 색 동그라미 · shape 모양 · hole 모양 구멍 · off 써 버린 것(흐리게) · gray 색을 잃은 것 */
export interface Card { pic?: string; txt?: string; ani?: string; n?: number; col?: string; shape?: Shape; hole?: boolean; off?: boolean; gray?: boolean; /** 시계: 시 · 분 */ clk?: [number, number]; /** 동전(원) */ won?: number[]; /** 까만 그림자 */ sil?: boolean; /** 짝 맞추기에서 같은 짝 이름 */ key?: string }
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
  | (Base & { k: "trail"; who: string; walker?: string; mark?: string; /** 숫자 대신 쓸 글(요일) */ marks?: string[]; by?: number; /** 🎁 놀이 상자: 누를 수의 차례 · 자리 섞기 */ nums?: number[]; mess?: boolean; n: number; done: string })
  | (Base & { k: "jump"; who: string; /** 달려오는 시간 */ ms?: number; n: number; done: string })
  | (Base & { k: "band"; who: string[]; snds?: string[]; names?: string[]; /** 몇 소리부터 몇 소리까지(보통 2~4) */ len?: [number, number]; done: string })
  // ── 78단계: 새싹 섬 놀이 ──
  /** 찾기: 맞는 것만 모두 누르기 */
  | (Base & { k: "find"; yes: string[]; no: string[]; hint: string; done: string })
  /** 나누기: 하나씩 알맞은 통에 */
  | (Base & { k: "sort"; items: { pic?: string; txt?: string; b: number }[]; bins: { txt: string; pic?: string; col: string }[]; hint: string; done: string })
  /** 색 섞기 */
  | (Base & { k: "mix"; todo: { col: string; name: string; of: [number, number] }[]; /** 하얀 물감도 */ white?: boolean; hint: string; done: string })
  /** 짝 맞추기: 위 카드 → 아래 카드 */
  | (Base & { k: "match"; top: Card[]; bot: Card[]; hint: string; done: string })
  /** 무지개 그리기 */
  | (Base & { k: "arc"; done: string })
  /** 신호등 건너기: 초록불일 때만 */
  | (Base & { k: "light"; /** 빨강 · 초록 · 노랑 시간 */ ms?: [number, number, number]; n: number; hint: string; done: string })
  /** 문지르기: 세균 닦기 · 별 조각 빛내기 */
  | (Base & { k: "rub"; items: string[]; to: string; hits: number; done: string })
  // ── 84단계: 나침반 섬 놀이 ──
  /** 시계 맞추기: 숫자를 눌러 짧은바늘 옮기기 */
  | (Base & { k: "clock"; todo: { h: number; say: string; pic?: string; /** 처음 가리키는 시 */ from?: number }[]; hint: string; done: string })
  /** 길 찾기: 화살표로 미로 지나가기(get 이 있으면 셋을 주워야 도착) */
  | (Base & { k: "maze"; who: string; goal: string; w: number; h: number; get: string; done: string })
  /** 짝 기억하기: 카드를 두 장씩 뒤집기 */
  | (Base & { k: "pairs"; pics: string[]; hint: string; done: string })
  // ── 86단계: 수정 섬 놀이 ──
  /** 별자리 잇기: 별을 수의 차례대로(by 씩 뛰어 세기) */
  | (Base & { k: "stars"; pts: [number, number][]; by?: number; /** 다 이으면 더 그을 줄 */ more?: [number, number][]; done: string })
  /** 끝말잇기 기차: 앞말의 끝 글자로 시작하는 말 고르기 */
  | (Base & { k: "chain"; first: string; todo: { ans: string; no: string[] }[]; hint: string; done: string })
  /** 새는 물 잠그기: 켜진 것만 얼른 눌러 끄기 */
  | (Base & { k: "off"; on: string; off: string; /** 다음 것이 켜지는 시간 */ ms?: number; n: number; hint: string; done: string })
  /** 말한 자리에 놓기: 선반 칸(왼쪽 위부터 0) */
  | (Base & { k: "place"; w: number; h: number; todo: { pic: string; say: string; at: number }[]; hint: string; done: string })
  // ── 87단계: 배낭 섬 놀이 ──
  /** 보고 기억하기: 넷을 보고 나서 여덟 가운데 찾기 */
  | (Base & { k: "memo"; pics: string[]; no: string[]; hint: string; done: string })
  /** 동전으로 딱 맞게 내기 */
  | (Base & { k: "pay"; todo: { pic: string; won: number; say: string }[]; hint: string; done: string })
  /** 로봇에게 명령하기: 화살표를 차례로 넣고 출발(칸은 왼쪽 위부터 0) */
  | (Base & { k: "code"; who: string; goal: string; todo: { w: number; h: number; at: number; to: number; wall: number[] }[]; /** 명령 칸 수 */ slots?: number; /** 넣은 명령을 몇 번 되풀이할지 */ loop?: number; hint: string; done: string })
  // ── 88단계: 용암 섬 놀이 ──
  /** 저울 맞추기: 추를 올려 똑같게 */
  | (Base & { k: "scale"; todo: { pic: string; n: number; say: string }[]; hint: string; done: string })
  /** 열 개씩 묶기: 열 개를 누르면 자루 하나 → 모두 몇 개인지 고르기 */
  | (Base & { k: "tens"; pic: string; bag: string; n: number; hint: string; done: string })
  /** 직접 실험하기: 먼저 맞혀 보고 결과 보기 */
  | (Base & { k: "test"; mode: "water" | "magnet"; items: { pic: string; y: boolean; say: string }[]; done: string })
  /** 영어로 대화하기: 듣고 알맞은 대답 고르기(보기 맨 앞이 답) */
  | (Base & { k: "talk"; who: string; todo: { en: string; ko: string; opts: [string, string][] }[]; done: string })
  /** 그림자 크기 맞추기: 손전등 자리(1 가까이 ~ 5 멀리) */
  | (Base & { k: "shadow"; pic: string; todo: number[]; hint: string; done: string })
  /** 단서로 범인 찾기: 단서에 맞지 않는 친구 빼기 */
  | (Base & { k: "clue"; who: string[]; todo: { say: string; out: string[] }[]; hint: string; done: string })
  // ── 89단계: 별빛 섬 놀이 ──
  /** 똑같이 나누기 */
  | (Base & { k: "share"; pic: string; n: number; to: string[]; hint: string; done: string })
  /** 숫자 암호 자물쇠: 십의 자리 · 일의 자리 돌리기 */
  | (Base & { k: "dial"; todo: { say: string; n: number }[]; hint: string; done: string })
  /** 조각 그림 맞추기: 두 조각을 눌러 자리 바꾸기 */
  | (Base & { k: "jig"; pic: string; /** 배경 그림을 꽉 차게 */ full?: boolean; w: number; h: number; done: string });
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

// ── 이야기 자료를 짧게 쓰는 도구(84단계부터 섬마다 함께 써요) ──
type P = Extract<Step, { k: "pick" }>;
export const ask = (part: Part, bg: string, s: Subj, t: string, say: string, ans: Card, no: Card[], hint: string, more: Partial<P> = {}): Step => ({ k: "pick", part, bg, s, t: "q:" + t, say, ...mix<Card>(ans, sh(no).slice(0, 2)), hint, ...more });
export const num = (part: Part, bg: string, t: string, say: string, n: number, hint: string, show?: Card[]): Step => ({ k: "pick", part, bg, s: "m", t: "q:" + t, say, ...nums(n), hint, show });
export const eng = (bg: string, en: string, pic: string, no: string[], hint: string): Step => ask(3, bg, "e", "en", "영어로 불러요. 잘 듣고 골라요.", { pic }, no.map((x) => ({ pic: x })), hint, { en });
export const tell = (bg: string, say: string, cast: Actor[], more: object = {}): Step => ({ k: "tell", part: 0, bg, say, cast, ...more });
export const end = (bg: string, say: string, cast: Actor[], more: object = {}): Step => ({ k: "tell", part: 4, bg, end: true, say, cast, ...more });
export const word = (part: Part, bg: string, w: string, say: string, hint: string): Step => ({ k: "order", part, bg, s: "h", t: "q:word", say, opts: sh([...w].map((txt, i) => ({ txt, n: i + 1 }))), seq: [...w].map((_, i) => i + 1), hint });
export const line = (part: Part, bg: string, s: Subj, t: string, say: string, l: Card[], hint: string): Step => ({ k: "order", part, bg, s, t: "q:" + t, say, opts: sh(l.map((c, i) => ({ ...c, n: i + 1 }))), seq: l.map((_, i) => i + 1), hint });
export const T = (txt: string): Card => ({ txt }), I = (pic: string, txt?: string): Card => (txt ? { pic, txt } : { pic });
/** 시계 그림: 시 · 분 */
export const K = (h: number, m = 0): Card => ({ clk: [h, m] });
/** 여덟보다 큰 수도 우리말로 */
export const SETN = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
/** 영어 문장을 듣고 고르기 */
export const hear = (part: Part, bg: string, say: string, en: string, ans: Card, no: Card[], hint: string): Step => ask(part, bg, "e", "hear", say, ans, no, hint, { en });
