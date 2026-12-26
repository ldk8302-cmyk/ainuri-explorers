/**
 * 📖 다 읽은 책 기록(책 → 별 0~3) — 관리자 화면에서 책마다 누가 읽었는지 봐요
 * - 읽은 기록은 원래 이 기기(kk-bk-아이id)에만 있었어요. 이제 저장할 때 서버에도 함께 올려요
 * - 서버는 정해진 칸만 받아서, 누리(eq.nu)처럼 꾸미기 칸에 글자로 담아요(eq.zb = "b_" + 소문자) → Apps Script를 다시 배포하지 않아도 돼요
 */
export type Books = Record<string, number>;
const star = (v: unknown) => Math.max(0, Math.min(3, Math.round(Number(v) || 0)));
const KEY = /^[a-z0-9]{1,20}$/, AF = "xyz0123456789";

/** 책 이름표는 a~w 그대로, x·y·z·숫자는 z+글자 · 이름표 끝은 x+별(a~d) */
export function encBk(o: Books): string {
  const s = Object.keys(o).filter((k) => KEY.test(k)).sort().map((k) => k.replace(/[xyz0-9]/g, (c) => "z" + String.fromCharCode(97 + AF.indexOf(c))) + "x" + "abcd"[star(o[k])]).join("");
  return s && "b_" + s;
}
export function decBk(v: unknown): Books {
  const o: Books = {};
  if (typeof v !== "string" || !/^b_[a-z]+$/.test(v)) return o;
  for (const m of v.slice(2).matchAll(/((?:[a-w]|z[a-m])+)x([a-d])/g)) o[m[1].replace(/z([a-m])/g, (_, c: string) => AF[c.charCodeAt(0) - 97])] = "abcd".indexOf(m[2]);
  return o;
}
export function cleanBk(v: unknown): Books {
  const o: Books = {};
  if (v && typeof v === "object") for (const [k, s] of Object.entries(v)) if (KEY.test(k)) o[k] = star(s);
  return o;
}
/** 둘을 합쳐요(별은 더 많은 쪽) */
export function joinBk(a: Books = {}, b: Books = {}): Books {
  const o = { ...a };
  for (const k in b) o[k] = Math.max(o[k] ?? 0, b[k]);
  return o;
}
/** 이 기기에서 읽은 책 */
export function localBk(id: string): Books {
  try { return cleanBk(JSON.parse(localStorage.getItem("kk-bk-" + id) || "{}")); } catch { return {}; }
}
/** 이 기기 + 다른 기기에서 읽은 책 모두 */
export const booksOf = (p: { id: string; bk?: Books }): Books => joinBk(p.bk, localBk(p.id));
