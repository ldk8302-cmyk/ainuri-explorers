import { EMOJI_KEYS } from "../art/emojiSet";
import { PAINTED_EMOJI } from "../art/painted-list";

/**
 * 이모지를 Fluent Emoji 그림(<img>)으로 바꿔요.
 * - 기기마다 다르게 보이던 이모지가 모든 휴대폰에서 똑같이 보여요.
 * - 태그 속성(aria-label 등)과 SVG 안의 글자는 건드리지 않아요.
 * - 그림이 없거나 불러오지 못하면 원래 이모지가 그대로 보여요(alt).
 */
const KEYS = new Set(EMOJI_KEYS.split(" ").filter(Boolean));
/** 그림책 화풍으로 새로 그린 퀴즈 그림(public/art/emoji/<코드>.webp) — 퀴즈 화면에서만 써요 */
const PAINTED = new Set(PAINTED_EMOJI);
export const paintedEmoji = (k: string) => (PAINTED.has(k) ? `art/emoji/${k}.webp` : "");
const RE = /\p{Extended_Pictographic}(?!\uFE0E)(?:️|[\u{1F3FB}-\u{1F3FF}]|‍\p{Extended_Pictographic}️?)*/gu;
export const emojiKey = (s: string) => [...s].map((c) => c.codePointAt(0)!.toString(16)).filter((h) => h !== "fe0f").join("-");
export const hasEmojiArt = (s: string) => KEYS.has(emojiKey(s));

let on = true;
/** 단추 속 ▶ ◀ 는 파란 네모 그림이 아니라 글자로 보여요 */
export const plainArrow = (html: string) => html.replace(/[▶◀↔](?![\uFE0E\uFE0F])/g, "$&\uFE0E");
/** 테스트·비교용으로 끌 수 있어요 */
export const setEmojiArt = (v: boolean) => { on = v; };

/** painted: 퀴즈 화면처럼 새 그림을 쓸 곳(버튼·메뉴의 이모지는 그대로 둬요) */
export function emojify(html: string, painted = false): string {
  if (!on || !html) return html;
  let svg = 0;
  return html.split(/(<[^>]*>)/).map((part) => {
    if (part.startsWith("<")) {
      if (/^<svg[\s>]/i.test(part)) svg++;
      else if (/^<\/svg>/i.test(part)) svg = Math.max(0, svg - 1);
      return part;
    }
    if (svg > 0 || !part) return part;
    return part.replace(RE, (m) => {
      const k = emojiKey(m);
      const pe = painted ? paintedEmoji(k) : "";
      if (pe) return `<img class="emo pe" src="${pe}" alt="${m}" draggable="false">`;
      return KEYS.has(k) ? `<img class="emo" src="emoji/${k}.svg" alt="${m}" draggable="false">` : m;
    });
  }).join("");
}
