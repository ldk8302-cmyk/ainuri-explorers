export const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const isHangul = (ch: string) => {
  const c = ch.charCodeAt(0);
  return c >= 0xac00 && c <= 0xd7a3;
};
const cc = (ch: string) => ch.charCodeAt(0) - 0xac00;
export const cho = (ch: string) => (isHangul(ch) ? CHO[Math.floor(cc(ch) / 588)] : "");
/** 받침 번호(0이면 받침 없음) */
export const jg = (ch: string) => (isHangul(ch) ? cc(ch) % 28 : 0);
/** 영어 낱말을 우리말로 읽었을 때 끝소리: "" 받침 없음, "l" ㄹ 받침, "j" 그 밖의 받침
 *  (red→레드, green→그린, black→블랙, L→엘, M→엠, seven→세븐, eight→에잇) */
const EN_LETTER: Record<string, string> = { l: "l", m: "j", n: "j", r: "l" };
const EN_FIX: Record<string, string> = { eight: "j", night: "j", cat: "j", hat: "j", foot: "j", milk: "j", cup: "j", up: "j", stop: "j", ship: "j" };
export function enEnd(word: string): string {
  const w = word.toLowerCase().replace(/[^a-z ]/g, "").trim().split(" ").pop() || "";
  if (!w) return "";
  if (w.length === 1) return EN_LETTER[w] || "";
  if (EN_FIX[w] != null) return EN_FIX[w];
  if (/(ll|l)$/.test(w) && !/[^aeiou]le$/.test(w)) return "l";
  if (/(ng|m|n)$/.test(w)) return "j";
  if (/[aeiou](ne|me)$/.test(w)) return "j";
  if (/[aeiou](le)$/.test(w)) return "l";
  if (/(ck|[aeiou]k)$/.test(w)) return "j";
  if (/[aeiou][pt]$/.test(w) && !/ght$/.test(w)) return "j";
  return "";
}
/** 낱말 끝 글자에 받침이 있나요? (숫자·영어도 처리) */
export function hasJong(word: string): boolean {
  const w = word.trim().replace(/[.!?,’'"…)\]]+$/, "");
  const last = w[w.length - 1] || "";
  if (isHangul(last)) return jg(last) > 0;
  if (/[0-9]/.test(last)) return "013678".includes(last);
  if (/[a-zA-Z]/.test(last)) return enEnd(w) !== "";
  return false;
}
/** 끝소리가 ㄹ 받침인가요? ("으로/로"는 ㄹ 받침 뒤에서 "로"를 써요) */
function rieul(word: string): boolean {
  const w = word.trim().replace(/[.!?,’'"…)\]]+$/, "");
  const last = w[w.length - 1] || "";
  if (isHangul(last)) return jg(last) === 8;
  if (/[0-9]/.test(last)) return "178".includes(last);
  if (/[a-zA-Z]/.test(last)) return enEnd(w) === "l";
  return false;
}
/** 조사 붙이기: josa("사과","을/를") → "사과를", josa("물","으로/로") → "물로" */
export function josa(word: string, pair: string): string {
  const [a, b] = pair.split("/");
  if (a === "으로" && rieul(word)) return word + b;
  return word + (hasJong(word) ? a : b);
}
/** 영어 글자 뒤의 조사: 엘 · 엠 · 엔 · 알은 받침이 있어요. josaL("R","을/를") → "R을", josaL("N","으로/로") → "N으로" */
export const josaL = (c: string, pair: string) => { const [a, b] = pair.split("/"), u = c.toUpperCase(); return c + ("MN".includes(u) || ("LR".includes(u) && a !== "으로") ? a : b); };
/** 조사만: jo("seven","을/를") → "을" */
export const jo = (word: string, pair: string) => josa(word, pair).slice(word.length);
/** 받침 있는 친구 이름은 "이"를 붙여 불러요: 하준 → 하준이 */
export const callName = (n: string) => (/[가-힣]$/.test(n) && hasJong(n) ? n + "이" : n);
export const topic = (w: string) => josa(w, "은/는");
/** 긴 공룡 이름은 뜻이 나뉘는 자리에서만 줄을 바꿔요: 스테고/사우루스(보여 줄 때만 써요) */
export const soft = (h: string) => h.replace(/^([가-힣]{2,})(사우루스|케라톱스|롤로푸스)$/, (_, a, b) => `<span class="soft">${a}<wbr>${b}</span>`);
