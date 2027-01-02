import { ANIMALS, DINOS_ON, DINO_OPEN, PETS_ON, PET_OPEN } from "./nature";
import type { Subj } from "../quiz/types";
export type StageSub = Subj | "x";
export interface Region { icon: string; name: string; sub: StageSub; color: string; th: string[]; ch: number; desc: string }
/**
 * 탐험 지도: 6개의 섬 × 6개 지역 × 4단계(4번째는 보스) = 144단계
 * - 열린 섬(새싹·나침반·수정): 처음부터 아무 지역이나 골라서 풀어요. 75점 이상이면 단계 통과
 * - 도전 섬(배낭·용암·별빛): 잠겨 있다가 하나씩 열려요. 어려운 문제 · 큰 보상 · 85점 이상이면 통과
 */
/** say: 섬마다 하는 일(어려움 ★ 은 섬 차례와 같아요) */
export interface Chapter { say: string; name: string; icon: string; hard: boolean; pass: number }
export const CHAPTERS: Chapter[] = [
  { name: "새싹 섬", say: "첫걸음 떼기", icon: "🌱", hard: false, pass: 75 },
  { name: "나침반 섬", say: "길 찾기", icon: "🧭", hard: false, pass: 75 },
  { name: "수정 섬", say: "곰곰이 생각하기", icon: "💎", hard: false, pass: 75 },
  { name: "배낭 섬", say: "학교 갈 준비하기", icon: "🎒", hard: true, pass: 85 },
  { name: "용암 섬", say: "용기 내기", icon: "🌋", hard: true, pass: 85 },
  { name: "별빛 섬", say: "마지막 모험", icon: "⭐", hard: true, pass: 85 }
];
/** 열린 섬 수(처음부터 모두 열려 있어요) */
export const OPEN_CH = CHAPTERS.filter((c) => !c.hard).length;
const G = (ch: number, icon: string, name: string, color: string, th: string[], desc: string): Region => ({ icon, name, sub: "x", color, th, ch, desc });
export const REG: Region[] = [
  G(0, "rainbow", "무지개 마을", "#ffb3d1", ["color"], "색깔 이름·색 섞기·모양 나누기"),
  G(0, "🍎", "냠냠 숲", "#9be37a", ["food"], "몸에 좋은 음식·건강한 생활 습관"),
  G(0, "🐮", "동물 농장", "#ffd36e", ["farm"], "동물 울음소리·새끼 이름·농장 이야기"),
  G(0, "🐬", "반짝 바닷가", "#8fd9ff", ["sea"], "바다 생물·바다 친구 나누기"),
  G(0, "🚦", "안전 마을", "#ffb27a", ["safe"], "신호등·횡단보도·위험할 때 행동"),
  G(0, "castle", "새싹 성", "#c9a0ff", ["color", "food", "farm", "sea", "safe"], "새싹 섬 다섯 지역 총정리 보스전"),
  G(1, "💗", "마음 정원", "#ffc2d9", ["heart"], "기분 알기·고운 말·친구 마음"),
  G(1, "⏰", "시계탑 마을", "#ffe08a", ["clock", "clock", "cal"], "바늘 시계 보고 몇 시 몇 분·요일·달력 보기"),
  G(1, "🏥", "우리 동네", "#a8e6cf", ["town", "job2"], "동네 장소 찾기·여러 직업 알기"),
  G(1, "tree", "숲속 탐험", "#9be37a", ["forest", "season"], "숲속 식물·나무·곤충·사계절"),
  G(1, "🏯", "꼬마 박물관", "#ffcf9e", ["spot-kr", "great-kr"], "우리나라의 유명한 곳과 위인"),
  G(1, "castle", "나침반 성", "#b5a8ff", ["heart", "clock", "town", "forest", "spot-kr"], "나침반 섬 다섯 지역 총정리 보스전"),
  G(2, "🌙", "별빛 하늘", "#a9b8ff", ["sky"], "해·달·별·우주와 날씨"),
  G(2, "♻️", "지구 지킴이", "#8ee0b0", ["eco"], "분리수거·물 아끼기·환경"),
  G(2, "gem", "퍼즐 동굴", "#8fd9ff", ["puzzle"], "규칙 찾기·위아래 위치·크기 비교"),
  G(2, "📚", "이야기 도서관", "#ffd36e", ["words"], "반대말·흉내 내는 말·끝말잇기"),
  G(2, "✈️", "세계 여행", "#9fd3ff", ["world"], "세계 인사말·국기·날씨·돈"),
  G(2, "crown", "지혜왕의 성", "#ff9ec7", ["sky", "eco", "puzzle", "words", "world"], "수정 섬 다섯 지역 총정리 보스전"),
  G(3, "🎒", "학교 가는 길", "#ffd36e", ["school"], "교실·급식실·수업 시간 약속"),
  G(3, "🐷", "꼬마 시장", "#ffb3d1", ["shop"], "동전과 지폐·마트 장보기·영수증"),
  G(3, "📱", "스마트 마을", "#9fd3ff", ["digital"], "화면 시간 약속·개인정보 지키기"),
  G(3, "💪", "튼튼 몸 지킴이", "#9be37a", ["mybody"], "내 몸은 소중해·싫어요 말하기·건강 습관"),
  G(3, "🤖", "코딩 로봇 공장", "#b5a8ff", ["coding", "code2"], "로봇 길 찾기·반복·버그 고치기·일의 순서"),
  G(3, "🎓", "졸업의 성", "#ff9ec7", ["school", "shop", "digital", "mybody", "coding"], "초등학교 입학 준비 최종 보스전"),
  G(4, "📖", "이야기 숲", "#ffb27a", ["story"], "짧은 이야기를 듣고 누가·무엇을·왜 답하기"),
  G(4, "🕵️", "추리 탐정 사무소", "#c9a0ff", ["logic"], "두 단서로 추리하기·줄 서기·저울·주머니 속 공"),
  G(4, "⛏️", "큰 수 광산", "#ffd36e", ["calc"], "10개씩 묶음·두 자리 셈·거스름돈·뛰어 세기"),
  G(4, "🧪", "꼬마 실험실", "#8ee0b0", ["lab"], "녹기·얼기·자석·뜨고 가라앉기·그림자"),
  G(4, "💬", "영어 대화 마을", "#9fd3ff", ["eng2"], "쉬운 영어 문장 듣고 뜻 알기"),
  G(4, "🌋", "용암 성", "#ff8a7a", ["story", "logic", "calc", "lab", "eng2"], "용암 섬 총정리 보스전"),
  G(5, "🙇", "예절 궁궐", "#ffc2d9", ["honor"], "높임말·바른 말로 마음 전하기"),
  G(5, "🚀", "우주 기지", "#a9b8ff", ["sky", "lab"], "하늘과 우주 + 꼬마 실험"),
  G(5, "🔭", "셈쟁이 천문대", "#ffe08a", ["calc", "logic"], "큰 수 계산과 추리 섞어 풀기"),
  G(5, "🛸", "코딩 우주선", "#b5a8ff", ["code2", "logic"], "장애물 피해 길 찾기·반복·두 단계 추리"),
  G(5, "🗽", "세계 영어 항구", "#9fd3ff", ["eng2", "world"], "영어 문장과 세계 여러 나라"),
  G(5, "🌠", "별빛 성", "#ff9ec7", ["honor", "story", "calc", "logic", "eng2"], "아이누리 탐험대 최종 보스전")
];
/** 섬의 마지막(6번째) 지역은 총정리 성이에요 */
export const isCastle = (i: number) => i % 6 === 5;
/** (예전 방식) 단계 번호(pg) → 지역 번호 */
export const regionAt = (pg: number) => Math.min(REG.length - 1, Math.floor(Math.max(0, pg) / 4));
export const MAP_TOTAL = REG.length * 4;
/** 학습방 주제: 과목(국어·수학·영어·과학·예체능·코딩)에서 배우지 않는 생활 내용만 담아요. 과목과 겹치는 묶음(자연·생각 놀이·말놀이)은 뺐어요 */
export const GROUPS: { k: string; icon: string; name: string; th: string[]; hide?: boolean; cards?: boolean; /** 보는 방법 안내를 먼저 보여 줘요(ui/timeGuide.ts) */ guide?: boolean; /** 과목 버튼과 같은 모양: 색 · 짧은 말 */ color?: string; tag?: string }[] = [
  { k: "clock", icon: "⏰", name: "시계 읽기", th: ["clock"], guide: true, color: "s-m", tag: "몇 시?" },
  { k: "cal", icon: "📅", name: "달력·날짜", th: ["cal"], guide: true, color: "s-e", tag: "며칠?" },
  // 카드를 먼저 보고 퀴즈를 풀어요(ui/topicCards.ts)
  { k: "shop", icon: "💰", name: "돈 세기", th: ["shop"], cards: true, color: "s-h", tag: "얼마?" },
  { k: "world", icon: "🌏", name: "세계 여행", th: ["world"], cards: true, color: "s-c", tag: "31개 나라" },
  { k: "spot", icon: "🏛️", name: "유명한 곳", th: ["spot"], cards: true, color: "s-g", tag: "국내·해외" },
  { k: "great", icon: "👑", name: "위인", th: ["great"], cards: true, color: "s-a", tag: "50명" },
  { k: "flower", icon: "🌸", name: "꽃과 식물", th: ["flower"], cards: true, color: "s-p", tag: "48가지" },
  { k: "ani", icon: "🦁", name: DINO_OPEN ? "동물·공룡" : "동물 친구", th: ["ani"], cards: true, color: "s-s", tag: `${ANIMALS.length + (PET_OPEN ? PETS_ON.length : 0) + (DINO_OPEN ? DINOS_ON.length : 0)}가지` },
  // 카드 안 탭마다 따로 푸는 퀴즈(주제 목록에는 안 보여요). 열쇠는 "주제-탭"
  ...([["shop-coin", "🟡", "동전과 지폐"], ["shop-mart", "🛒", "마트 장보기"], ["shop-slip", "🧾", "영수증"],
    ["world-all", "🧳", "나라 특징"], ["world-flag", "🚩", "국기"], ["world-hello", "👋", "인사말"], ["world-weather", "🌤️", "날씨"], ["world-money", "💱", "나라마다 다른 돈"],
    ["spot-kr", "🏯", "국내 유명한 곳"], ["spot-w", "🗽", "해외 유명한 곳"], ["flower-flo", "🌸", "꽃 이름"], ["flower-pla", "🌿", "식물 이름"], ["ani-all", "🦁", "동물"], ["ani-sea", "🐠", "수중동물"], ...(PET_OPEN ? [["ani-pet", "🐶", "개와 고양이"] as const] : []), ...(DINO_OPEN ? [["ani-din", "🦖", "공룡"] as const] : []), ["great-kr", "👑", "국내 위인"], ["great-w", "👑", "해외 위인"]] as const).map(([k, icon, name]) => ({ k, icon, name, th: [k], hide: true })),
  // 🏰 성: 섬에서 배운 것을 모아 풀기(장소 길 · game/way.ts)
  ...CHAPTERS.map((c, k) => ({ k: `isle-${k + 1}`, icon: c.icon, name: `${c.name} 모아 풀기`, th: REG[k * 6 + 5].th, hide: true })),
  // 과목별 연습의 🤖 코딩 버튼(주제 목록에는 안 보여요)
  { k: "code", icon: "🤖", name: "코딩", th: ["code2", "code2", "coding"], hide: true }
];
/** 탭 퀴즈의 큰 주제("world-flag" → "world") */
export const topicOf = (g = "") => g.split("-")[0];
export const GROUP_BY = Object.fromEntries(GROUPS.map((g) => [g.k, g]));
export const SUBJ_INFO: Record<StageSub, { name: string; icon: string; hint: string }> = {
  h: { name: "국어", icon: "📖", hint: "가나다" },
  m: { name: "수학", icon: "🔢", hint: "1 2 3" },
  e: { name: "영어", icon: "🔤", hint: "ABC" },
  s: { name: "과학", icon: "🔬", hint: "왜 그럴까?" },
  a: { name: "예체능", icon: "🎨", hint: "음악·미술·체육" },
  c: { name: "코딩", icon: "🤖", hint: "로봇에게 명령" },
  x: { name: "섞어서", icon: "🌈", hint: "다섯 과목" }
};
/** 기존 반(파랑새반) 선생님 · 선생님 이름을 아직 안 정한 다른 반 */
export const BASE_TEACHERS = ["소미 선생님", "향경 선생님"];
export const NEW_TEACHERS = ["담임 선생님", "부담임 선생님"];
/** 두 선생님(반마다 setTeachers 가 이름을 바꿔요) — 0: 국어·영어, 1: 수학·과학 */
export const TEACHERS = [
  { n: BASE_TEACHERS[0], mission: "국어 1단계 하기", key: "th" as const },
  { n: BASE_TEACHERS[1], mission: "수학 1단계 하기", key: "tm" as const }
];
/** 선생님이 쓴 이름 → 부를 이름(“민지” → “민지 선생님”). 비었거나 이상하면 null */
export function teaName(raw: unknown): string | null {
  const n = String(raw ?? "").replace(/<[^>]*>/g, "").replace(/[^가-힣a-zA-Z ]/g, "").replace(/\s+/g, " ").trim().replace(/\s*선생님$/, "").trim().slice(0, 10);
  return n ? `${n} 선생님` : null;
}
/** 반의 선생님 이름 정하기: 비어 있는 칸은 기존 반이면 원래 선생님, 다른 반이면 담임·부담임 선생님 */
export function setTeachers(names: unknown[] | null | undefined, base: boolean) {
  const d = base ? BASE_TEACHERS : NEW_TEACHERS;
  TEACHERS.forEach((t, i) => { t.n = teaName(names?.[i]) ?? d[i]; });
}
/** 🔊 단계 고르기 창에서 하는 말 · 기본/도전을 바꿨을 때 하는 말 */
export const lvSay = (s: StageSub) => `${SUBJ_INFO[s].name} 단계를 골라요. 어느 단계든 마음대로 골라도 돼요!`;
export const MODE_SAY = ["🌱 기본! 차근차근 배워요.", "🔥 도전! 두 번 생각해야 풀리는 문제예요. 도전 스티커를 모아 봐요!"];
