import type { Subj } from "../quiz/types";
export type StageSub = Subj | "x";
export interface Region { icon: string; name: string; sub: StageSub; color: string }
export const REG: Region[] = [
  { icon: "tree", name: "한글 숲", sub: "h", color: "#9be37a" },
  { icon: "house", name: "숫자 마을", sub: "m", color: "#ffd36e" },
  { icon: "lion", name: "동물 왕국", sub: "s", color: "#ffb27a" },
  { icon: "gem", name: "보물 동굴", sub: "e", color: "#8fd9ff" },
  { icon: "castle", name: "지혜의 성", sub: "x", color: "#c9a0ff" },
  { icon: "crown", name: "지식왕의 성", sub: "x", color: "#ff9ec7" }
];
export const MAP_TOTAL = REG.length * 4;
export const SUBJ_INFO: Record<StageSub, { name: string; icon: string; hint: string }> = {
  h: { name: "한글", icon: "📖", hint: "가나다" },
  m: { name: "수학", icon: "🔢", hint: "1 2 3" },
  e: { name: "영어", icon: "🔤", hint: "ABC" },
  s: { name: "과학", icon: "🔬", hint: "왜 그럴까?" },
  a: { name: "예체능", icon: "🎨", hint: "음악·미술·체육" },
  x: { name: "섞어서", icon: "🌈", hint: "다섯 과목" }
};
export const TEACHERS = [
  { n: "이소미 선생님", mission: "한글 1단계 하기", key: "th" as const },
  { n: "김향경 선생님", mission: "수학 1단계 하기", key: "tm" as const }
];
