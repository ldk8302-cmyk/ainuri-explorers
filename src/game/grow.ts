/**
 * 🌱 누리가 자라는 양(nu) = 밥과 간식을 먹은 횟수
 * - 퀴즈 경험치와는 상관없어요(문제를 풀어 모은 포인트로 밥을 사 줘요)
 * - 서버에는 꾸미기 칸(eq)에 글자로 얹어 보내요: 이미 쓰고 있는 Apps Script를 바꾸지 않아도 저장돼요
 */
/** 단계가 시작되는 먹은 횟수: 알 · 금 간 알 · 아기 · 꼬마 · 어른 · 왕 (하루 5~7번쯤 먹으면 왕까지 한 달쯤) */
export const GROW_AT = [0, 4, 12, 40, 90, 160];
/** 예전(경험치) 기준 — 이미 키운 누리가 작아지지 않게 옮길 때만 써요 */
const OLD_XP = [0, 150, 600, 2000, 5000, 10000];
const at = (v: number, L: number[]) => { let s = 0; L.forEach((x, i) => { if (v >= x) s = i; }); return s; };
export const stageAt = (nu: number) => at(nu, GROW_AT);
/** 예전 경험치 → 같은 단계, 비슷한 자리의 먹은 횟수 */
export function fromXp(xp: number): number {
  const s = at(xp, OLD_XP);
  if (s >= GROW_AT.length - 1) return GROW_AT[s];
  return GROW_AT[s] + Math.floor(((xp - OLD_XP[s]) / (OLD_XP[s + 1] - OLD_XP[s])) * (GROW_AT[s + 1] - GROW_AT[s]));
}
/** 서버로 보낼 글자(Apps Script가 받아 주는 모양: n_ + 소문자) */
export const encNu = (n: number) => "n_" + [...Math.max(0, Math.round(n)).toString(26)].map((c) => String.fromCharCode(97 + parseInt(c, 26))).join("");
export function decNu(v: unknown): number | null {
  if (typeof v !== "string" || !/^n_[a-z]{1,5}$/.test(v)) return null;
  return [...v.slice(2)].reduce((a, c) => a * 26 + c.charCodeAt(0) - 97, 0);
}
