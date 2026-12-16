export const R = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
export const rp = <T>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)];
export function sh<T>(a: readonly T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
export const N = (x: unknown) => {
  const v = Number(x);
  return Number.isFinite(v) ? v : 0;
};
export const uniq = <T>(a: T[]) => [...new Set(a)];

/** 기존 버전과 같은 해시(이름→id 호환을 위해 절대 바꾸지 마세요) */
export const hs = (t: string) => {
  let h = 5381;
  for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0;
  return h.toString(36);
};

/** 이름: 한글·영문·숫자만, 최대 8자 */
export const cleanName = (x: unknown) => String(x ?? "").replace(/[^가-힣a-zA-Z0-9]/g, "").slice(0, 8);
export const pid = (n: string) => "p" + hs(n.toLowerCase());

/** HTML에 넣는 모든 텍스트는 이 함수를 거쳐요 */
export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
/** 주 번호(월요일 시작) — 성장왕 계산용 */
export const weekId = () => {
  const d = new Date();
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export const errText = (e: unknown) =>
  String((e as any)?.message || e).replace(/[<>&"']/g, "").slice(0, 80);

/**
 * 테스트용 오류 주입: window.__kkFault = { draw: 1, done: 1, ... }
 * 값이 숫자면 그 횟수만큼, true 면 매번 오류를 던져요. 평소에는 아무 일도 안 해요.
 */
export function fault(name: string) {
  const g: any = typeof window !== "undefined" ? (window as any).__kkFault : undefined;
  if (!g || !g[name]) return;
  if (typeof g[name] === "number") g[name]--;
  throw new Error("테스트 오류: " + name);
}
