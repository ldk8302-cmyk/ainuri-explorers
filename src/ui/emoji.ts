import { EMOJI_KEYS } from "../art/emojiSet";

/**
 * 이모지를 Fluent Emoji 그림(<img>)으로 바꿔요.
 * - 기기마다 다르게 보이던 이모지가 모든 휴대폰에서 똑같이 보여요.
 * - 태그 속성(aria-label 등)과 SVG 안의 글자는 건드리지 않아요.
 * - 그림이 없거나 불러오지 못하면 원래 이모지가 그대로 보여요(alt).
 */
const KEYS = new Set(EMOJI_KEYS.split(" ").filter(Boolean));
const RE = /\p{Extended_Pictographic}(?:️|[\u{1F3FB}-\u{1F3FF}]|‍\p{Extended_Pictographic}️?)*/gu;
export const emojiKey = (s: string) => [...s].map((c) => c.codePointAt(0)!.toString(16)).filter((h) => h !== "fe0f").join("-");
export const hasEmojiArt = (s: string) => KEYS.has(emojiKey(s));

let on = true;
/** 테스트·비교용으로 끌 수 있어요 */
export const setEmojiArt = (v: boolean) => { on = v; };

export function emojify(html: string): string {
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
      return KEYS.has(k) ? `<img class="emo" src="emoji/${k}.svg" alt="${m}" draggable="false">` : m;
    });
  }).join("");
}
