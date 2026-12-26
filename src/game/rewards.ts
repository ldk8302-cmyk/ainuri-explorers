/**
 * 🎁 보상 표 — 포인트 · 티켓 · 배지 숫자는 이 파일 한 곳에서만 정해요
 *
 * 기능을 더하거나 빼면 여기 한 줄만 고치면 돼요. 빠뜨리면 tests/unit/rewards.test.ts 가 무엇이 빠졌는지 알려 줘요.
 *  - 새 활동(화면) → ACTIVITY 에 한 줄 · 새 주제(regions.ts GROUPS) → TOPIC_BADGE 에 배지 하나
 *  - 새 배지 → BADGE 에 얻는 법 · 게임 안내의 보상 표도 여기서 저절로 만들어져요
 * 균형: 걸리는 시간에 비슷하게 맞춰요(대략 1분에 2~15P). 큰 보상은 본게임(탐험 지도)과 처음 해낸 일에.
 */
import type { LvSubj } from "../quiz/levels";

// ── 🗺️ 모험 · ✏️ 연습 한 단계(점수 × PT_RATE 에 더해요) ──
export const STAGE = { boss: 40, bossHard: 80, hard: 15, firstTry: 10, effort: 5 } as const;
/** 도전 섬은 1.5배 · 다시 하기와 연습은 절반 */
export const STAGE_MUL = { hard: 1.5, re: 0.5, prac: 0.5 } as const;
/** 연습 도장 다 모으면 */
export const PRAC_GIFT = { bh: 2, pt: 20 } as const;
// ── 🏅 학습방 단계(처음 한 번씩) ──
export const LV = { first: 30, perfect: 20, all: 100, stars: 50, hardFirst: 70, hardPerfect: 50, hardAll: 300, hardStars: 80 } as const;
// ── 📖 책: 한 권에 20분쯤 걸려서 처음 읽을 때 크게, 끝까지 들으며 다시 읽어도 하루 한 번은 넉넉히 ──
export const BOOK = { first: 40, firstStar: 10, again: 15, againStar: 5, skim: 3, skimStar: 1, /** 이만큼 읽으면 책 배지 */ badgeAt: 3, /** 한 화면에 적어도 이만큼(ms)은 머물러야 '끝까지 들었다'로 봐요 */ msPerPage: 3000 } as const;
// ── 🎤 말하기 · 읽기(문장 10개, 하루 첫 번) · 👑 위인 카드(한 명 처음 끝낼 때) · 🎮 놀이 ──
export const ALOUD = 20;
export const PERSON_PT = 10;
export const PERSON_ALL = 50;
export const GAME_PT = 20;
/** 🎁 놀이 상자 한 판(쉬움 · 보통 · 어려움) · 하루에 포인트를 주는 판 수(오늘의 장난감은 두 배) */
export const TOYBOX = { pt: [6, 9, 12], perDay: 8 } as const;
// ── 📅 날마다 ──
export const GOAL_PT = 20;
export const MISSION_PT = 20;
export const BOX_PT = { small: 20, big: 30 } as const;
/** 스티커를 이미 다 모았을 때 대신 주는 포인트 */
export const DUP_STK_PT = 30;
/** 줄 꾸미기 아이템이 더 없을 때 대신 주는 포인트 */
export const GIFT_PT = { small: 40, big: 150 } as const;
/** 출석 사탕 7칸: 화면에 보이는 선물 = 진짜 받는 선물 */
export interface StampGift { icon: string; name: string; pt?: number; bh?: number; tk?: number; stk?: boolean; item?: boolean }
export const STAMP: StampGift[] = [
  { icon: "💰", name: "10P", pt: 10 }, { icon: "💡", name: "힌트 +1", bh: 1 }, { icon: "💰", name: "20P", pt: 20 }, { icon: "🧸", name: "스티커", stk: true },
  { icon: "🎟️", name: "티켓", tk: 1 }, { icon: "💡", name: "힌트 +2", bh: 2 }, { icon: "🎁", name: "꾸미기 선물 + 스티커", stk: true, item: true }
];
// ── 🥚 누리 ──
export const TREAT_PT = 50;
export const GROW_PT = 50;

// ── 🏅 배지 ──
/** 주제 연습 80점 → 그 주제 박사 배지(열쇠가 "주제-탭"이면 그 탭만의 배지) */
export const TOPIC_BADGE: Record<string, string> = { clock: "xt", cal: "xy", shop: "xs", world: "xw", spot: "xp", "spot-kr": "xj", great: "xu", flower: "xf", code: "xc" };
/** 과목 5단계를 모두 습득 → 과목 박사 배지 */
export const SUBJ_BADGE: Record<LvSubj, string> = { h: "xh", m: "xq", e: "xe", s: "xz", a: "xa", c: "xr" };
/** 배지마다 [얻는 법, 바로 가기 동작, 값] — 스티커북 빈 칸을 누르면 나와요 */
export const BADGE: Record<string, [string, string, string]> = {
  x3: ["3일 연속 출석!", "", ""], x7: ["7일 연속 출석!", "", ""], xg: ["오늘의 목표 해내기!", "tab", "home"],
  xm: ["크리스마스에 와요!", "", ""], xn: ["설날에 와요!", "", ""], xk: ["어린이날에 와요!", "", ""],
  xl: ["레벨 업 하기!", "tab", "map"], xb: ["도전 보스 이기기!", "tab", "map"], xi: ["섬 하나 다 깨기!", "tab", "map"],
  xo: [`책 ${BOOK.badgeAt}권 다 읽기!`, "stories", ""],
  xc: ["코딩 주제 80점!", "topic", "code"], xt: ["시계 읽기 주제 80점!", "topic", "clock"], xs: ["돈 세기 주제 80점!", "topic", "shop"], xj: ["국내 유명한 곳 퀴즈 80점!", "topic", "spot-kr"],
  xy: ["달력·날짜 주제 80점!", "topic", "cal"], xw: ["지구촌 여행 퀴즈 80점!", "topic", "world"], xp: ["유명한 곳 퀴즈 80점!", "topic", "spot"], xu: ["위인 퀴즈 80점!", "topic", "great"], xf: ["꽃 이름 퀴즈 80점!", "topic", "flower"],
  xh: ["국어 5단계 끝!", "tab", "learn"], xq: ["수학 5단계 끝!", "tab", "learn"], xe: ["영어 5단계 끝!", "tab", "learn"],
  xz: ["과학 5단계 끝!", "tab", "learn"], xa: ["예체능 5단계 끝!", "tab", "learn"], xr: ["코딩 5단계 끝!", "tab", "learn"]
};

// ── 활동마다 무엇을 받나요 ──
export interface Activity {
  icon: string; name: string;
  /** 게임 안내에 보여 줄 짧은 말 */ gives: string;
  /** 잘했을 때 받는 포인트(대략) · 걸리는 시간(분) — 균형을 시험할 때 써요 */ pt: number; min: number;
  /** 이 활동의 화면 파일(src/ui) */ ui: string;
}
export const ACTIVITY: Record<string, Activity> = {
  map: { icon: "🗺️", name: "모험", gives: "점수만큼 💰 · 보스 · 섬 완성 선물 · 스티커", pt: 60, min: 5, ui: "quest" },
  learn: { icon: "✏️", name: "학습방", gives: "💰 · 단계마다 ⭐과 스티커 · 박사 배지", pt: 30, min: 4, ui: "play" },
  book: { icon: "📖", name: "책 읽기", gives: `처음 ${BOOK.first + BOOK.firstStar * 3}P까지 · 다시 읽어도 하루 한 번 ${BOOK.again + BOOK.againStar * 3}P까지`, pt: BOOK.first + BOOK.firstStar * 2, min: 20, ui: "stories" },
  aloud: { icon: "🎤", name: "말하기 · 영어 읽기", gives: `하루 첫 번 ${ALOUD}P`, pt: ALOUD, min: 5, ui: "readAloud" },
  cards: { icon: "👑", name: "위인 · 나라 · 유명한 곳 카드", gives: `한 장 끝낼 때마다 ${PERSON_PT}P · 다 모으면 ${PERSON_ALL}P`, pt: PERSON_PT, min: 2, ui: "topicCards" },
  games: { icon: "🎮", name: "놀이방", gives: `${GAME_PT}P · 가끔 스티커`, pt: GAME_PT, min: 3, ui: "games" },
  toybox: { icon: "🎁", name: "놀이 상자", gives: `한 판 ${TOYBOX.pt[0]}~${TOYBOX.pt[2]}P · 하루 ${TOYBOX.perDay}판 · 황금 장난감은 스티커`, pt: TOYBOX.pt[1], min: 1.5, ui: "toybox" }
};
/** 날마다 받는 것(게임 안내) */
export const DAILY: [string, string, string][] = [
  ["📅", "출석", "7칸마다 꾸미기 선물"],
  ["🎯", "오늘의 목표", `세 가지 하면 🎟️ + ${GOAL_PT}P (모험 · 학습방 · 책 · 말하기 모두 세요)`],
  ["👩‍🏫", "선생님 미션", "잘할수록 🎟️ · 💰 · 💡"]
];
