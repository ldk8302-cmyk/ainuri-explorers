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

/** 한 단계 문제 수 */
export const STAGE_LEN = 10;
