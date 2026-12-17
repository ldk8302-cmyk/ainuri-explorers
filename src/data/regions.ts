import type { Subj } from "../quiz/types";
export type StageSub = Subj | "x";
export interface Region { icon: string; name: string; sub: StageSub; color: string; th: string[]; ch: number }
/** 탐험 지도: 3개의 섬 × 6개 지역 × 4단계(4번째는 보스) = 72단계 */
export const CHAPTERS = [
  { name: "새싹 섬", icon: "🌱" },
  { name: "모험 섬", icon: "🧭" },
  { name: "지혜 섬", icon: "💎" }
];
const G = (ch: number, icon: string, name: string, color: string, th: string[]): Region => ({ icon, name, sub: "x", color, th, ch });
export const REG: Region[] = [
  G(0, "rainbow", "무지개 마을", "#ffb3d1", ["color"]),
  G(0, "🍎", "냠냠 숲", "#9be37a", ["food"]),
  G(0, "🐮", "동물 농장", "#ffd36e", ["farm"]),
  G(0, "🐬", "반짝 바닷가", "#8fd9ff", ["sea"]),
  G(0, "🚦", "안전 마을", "#ffb27a", ["safe"]),
  G(0, "castle", "새싹 성", "#c9a0ff", ["color", "food", "farm", "sea", "safe"]),
  G(1, "💗", "마음 정원", "#ffc2d9", ["heart"]),
  G(1, "⏰", "시계탑 마을", "#ffe08a", ["time"]),
  G(1, "🏥", "우리 동네", "#a8e6cf", ["town"]),
  G(1, "tree", "숲속 탐험", "#9be37a", ["forest"]),
  G(1, "🏯", "꼬마 박물관", "#ffcf9e", ["korea"]),
  G(1, "castle", "모험의 성", "#b5a8ff", ["heart", "time", "town", "forest", "korea"]),
  G(2, "🌙", "별빛 하늘", "#a9b8ff", ["sky"]),
  G(2, "♻️", "지구 지킴이", "#8ee0b0", ["eco"]),
  G(2, "gem", "퍼즐 동굴", "#8fd9ff", ["puzzle"]),
  G(2, "📚", "이야기 도서관", "#ffd36e", ["words"]),
  G(2, "✈️", "세계 여행", "#9fd3ff", ["world"]),
  G(2, "crown", "지혜왕의 성", "#ff9ec7", ["sky", "eco", "puzzle", "words", "world"])
];
/** 단계 번호(pg) → 지역 번호 */
export const regionAt = (pg: number) => Math.min(REG.length - 1, Math.floor(Math.max(0, pg) / 4));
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
  { n: "소미 선생님", mission: "한글 1단계 하기", key: "th" as const },
  { n: "향경 선생님", mission: "수학 1단계 하기", key: "tm" as const }
];
