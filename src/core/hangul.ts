export const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const isHangul = (ch: string) => {
  const c = ch.charCodeAt(0);
  return c >= 0xac00 && c <= 0xd7a3;
};
const cc = (ch: string) => ch.charCodeAt(0) - 0xac00;
export const cho = (ch: string) => (isHangul(ch) ? CHO[Math.floor(cc(ch) / 588)] : "");
/** 받침 번호(0이면 받침 없음) */
export const jg = (ch: string) => (isHangul(ch) ? cc(ch) % 28 : 0);
/** 낱말 끝 글자에 받침이 있나요? (숫자·영어도 대략 처리) */
export function hasJong(word: string): boolean {
  const w = word.trim();
  const last = w[w.length - 1] || "";
  if (isHangul(last)) return jg(last) > 0;
  if (/[0-9]/.test(last)) return "013678".includes(last);
  if (/[a-zA-Z]/.test(last)) return /[lmnrbckpt]$/i.test(w);
  return false;
}
/** 조사 붙이기: josa("사과","을/를") → "사과를" */
export function josa(word: string, pair: string): string {
  const [a, b] = pair.split("/");
  return word + (hasJong(word) ? a : b);
}
/** 받침 있는 친구 이름은 "이"를 붙여 불러요: 하준 → 하준이 */
export const callName = (n: string) => (/[가-힣]$/.test(n) && hasJong(n) ? n + "이" : n);
export const topic = (w: string) => josa(w, "은/는");
