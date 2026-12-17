/**
 * ▼▼ 설정은 이 파일 한 곳에서만 바꾸면 돼요 ▼▼
 *
 * API_URL: 구글 Apps Script 웹앱 주소(…/exec)를 따옴표 안에 붙여 넣으세요.
 *          비워 두면 "이 기기에만 저장" 모드로 동작해요(localStorage).
 *
 * 빌드할 때 환경 변수 VITE_API_URL 로 넣어도 돼요. (예: Netlify 환경 변수)
 */
export const API_URL: string = (import.meta.env?.VITE_API_URL as string | undefined) || "";

/** 친구들 점수를 다시 불러오는 간격(밀리초) */
export const REFRESH_MS = 20_000;

/** 아이별로 기억하는 "이미 푼 문제" 개수 */
export const SEEN_LIMIT = 1500;

/**
 * 놀이 상자(미니게임) 조절 — 이 앱은 놀이보다 공부가 먼저예요.
 * PLAY_MAX: 한 번에 연달아 할 수 있는 놀이 횟수
 * PLAY_REFILL_MIN: 쓴 놀이 기회 1개가 다시 채워지는 시간(분)
 * TK_MAX: 모아 둘 수 있는 티켓 최대 장수
 */
export const PLAY_MAX = 2;
export const PLAY_REFILL_MIN = 20;
export const TK_MAX = 5;

/**
 * 포인트(아이템 사는 돈) 모이는 빠르기
 * PT_RATE: 단계 점수 중 포인트로 바뀌는 비율(0.6 = 100점이면 60P). 경험치(XP)는 점수 그대로 쌓여요.
 */
export const PT_RATE = 0.6;

/** 한 단계 문제 수 */
export const STAGE_LEN = 10;

/**
 * 공부 시간 한도 — 오래 붙잡혀 있지 않도록 쉬는 시간을 꼭 가져요.
 * STUDY_MAX_MIN: 화면을 켜고 공부·놀이한 시간이 이만큼(분) 되면 쉬어요
 * STUDY_WARN_MIN: 이때(분) 선생님이 "곧 쉬어요" 하고 미리 알려 줘요
 * BREAK_MIN: 쉬는 시간(분). 이 시간 동안은 문제·놀이를 시작할 수 없어요
 * (앱을 BREAK_MIN 이상 꺼 두었다면 이미 쉰 것으로 보고 다시 0분부터 세요)
 */
export const STUDY_MAX_MIN = 60;
export const STUDY_WARN_MIN = 50;
export const BREAK_MIN = 30;
