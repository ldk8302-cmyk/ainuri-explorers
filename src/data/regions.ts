import type { Subj } from "../quiz/types";
export type StageSub = Subj | "x";
export interface Region { icon: string; name: string; sub: StageSub; color: string; th: string[]; ch: number; desc: string }
/** 탐험 지도: 4개의 섬 × 6개 지역 × 4단계(4번째는 보스) = 96단계 */
export const CHAPTERS = [
  { name: "새싹 섬", icon: "🌱" },
  { name: "모험 섬", icon: "🧭" },
  { name: "지혜 섬", icon: "💎" },
  { name: "학교 섬", icon: "🏫" }
];
const G = (ch: number, icon: string, name: string, color: string, th: string[], desc: string): Region => ({ icon, name, sub: "x", color, th, ch, desc });
export const REG: Region[] = [
  G(0, "rainbow", "무지개 마을", "#ffb3d1", ["color"], "색깔 이름·색 섞기·모양 나누기"),
  G(0, "🍎", "냠냠 숲", "#9be37a", ["food"], "몸에 좋은 음식·건강한 생활 습관"),
  G(0, "🐮", "동물 농장", "#ffd36e", ["farm"], "동물 울음소리·새끼 이름·농장 이야기"),
  G(0, "🐬", "반짝 바닷가", "#8fd9ff", ["sea"], "바다 생물·바다 친구 나누기"),
  G(0, "🚦", "안전 마을", "#ffb27a", ["safe"], "신호등·횡단보도·위험할 때 행동"),
  G(0, "castle", "새싹 성", "#c9a0ff", ["color", "food", "farm", "sea", "safe"], "새싹 섬 다섯 지역 총정리 보스전"),
  G(1, "💗", "마음 정원", "#ffc2d9", ["heart"], "기분 알기·고운 말·친구 마음"),
  G(1, "⏰", "시계탑 마을", "#ffe08a", ["time"], "요일 순서·계절 순서·시간 약속"),
  G(1, "🏥", "우리 동네", "#a8e6cf", ["town"], "직업 알기·동네 장소 찾기"),
  G(1, "tree", "숲속 탐험", "#9be37a", ["forest"], "숲속 식물·나무·곤충"),
  G(1, "🏯", "꼬마 박물관", "#ffcf9e", ["korea"], "한복·명절·우리나라 문화"),
  G(1, "castle", "모험의 성", "#b5a8ff", ["heart", "time", "town", "forest", "korea"], "모험 섬 다섯 지역 총정리 보스전"),
  G(2, "🌙", "별빛 하늘", "#a9b8ff", ["sky"], "해·달·별·우주와 날씨"),
  G(2, "♻️", "지구 지킴이", "#8ee0b0", ["eco"], "분리수거·물 아끼기·환경"),
  G(2, "gem", "퍼즐 동굴", "#8fd9ff", ["puzzle"], "규칙 찾기·위아래 위치·크기 비교"),
  G(2, "📚", "이야기 도서관", "#ffd36e", ["words"], "반대말·흉내 내는 말·끝말잇기"),
  G(2, "✈️", "세계 여행", "#9fd3ff", ["world"], "세계 인사말·쉬운 영어 낱말·여러 나라"),
  G(2, "crown", "지혜왕의 성", "#ff9ec7", ["sky", "eco", "puzzle", "words", "world"], "지혜 섬 다섯 지역 총정리 보스전"),
  G(3, "🎒", "학교 가는 길", "#ffd36e", ["school"], "교실·급식실·수업 시간 약속"),
  G(3, "🐷", "꼬마 시장", "#ffb3d1", ["money"], "동전 세기·저금·꼭 필요한 것 고르기"),
  G(3, "📱", "스마트 마을", "#9fd3ff", ["digital"], "화면 시간 약속·개인정보 지키기"),
  G(3, "💪", "튼튼 몸 지킴이", "#9be37a", ["mybody"], "내 몸은 소중해·싫어요 말하기·건강 습관"),
  G(3, "🤖", "코딩 로봇 공장", "#b5a8ff", ["coding"], "화살표로 로봇 길 찾기·일의 순서"),
  G(3, "🎓", "졸업의 성", "#ff9ec7", ["school", "money", "digital", "mybody", "coding"], "초등학교 입학 준비 최종 보스전")
];
/** 단계 번호(pg) → 지역 번호 */
export const regionAt = (pg: number) => Math.min(REG.length - 1, Math.floor(Math.max(0, pg) / 4));
export const MAP_TOTAL = REG.length * 4;
/** 과목별 연습의 주제 묶음(누리과정 생활 주제) */
export const GROUPS: { k: string; icon: string; name: string; th: string[] }[] = [
  { k: "safe", icon: "🛡️", name: "안전·건강", th: ["safe", "food", "mybody"] },
  { k: "heart", icon: "💗", name: "마음·예절", th: ["heart"] },
  { k: "town", icon: "🏘️", name: "동네·나라", th: ["town", "korea", "world"] },
  { k: "nature", icon: "🌿", name: "자연·환경", th: ["farm", "sea", "forest", "sky", "eco"] },
  { k: "think", icon: "🧩", name: "생각 놀이", th: ["puzzle", "time", "color", "coding"] },
  { k: "words", icon: "📚", name: "말놀이", th: ["words"] },
  { k: "school", icon: "🏫", name: "학교 준비", th: ["school", "money", "digital"] }
];
export const GROUP_BY = Object.fromEntries(GROUPS.map((g) => [g.k, g]));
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
