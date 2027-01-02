import { ICO } from "./icons";
import { BASE_OF, WEAR_ASP, WORN_FIT, ARM_AT, glassesImg, pinUrl, capeWear, crownWear, dollUrl, petUrl, palBox, bagUrl, HEM_AT, hatWear, outfitUrl, OUTFIT_BB, starterWorn, shoeWear, wearImg } from "./shopPics";
import type { Look, Slot } from "../data/items";

/**
 * 캐릭터 SVG (좌표계 100×120)
 *
 * 기준점(앵커) — 모든 아이템이 이 좌표에 맞춰 그려져요.
 *   정수리 y10 · 머리(얼굴) 중심 (50,44) 반지름 23.5×22 · 귀 (26.5,47)(73.5,47)
 *   모자 챙 y≈29 · 목 y58~72 · 어깨 (34,75)(66,75) · 손 (31,101)(69,101)
 *   허리 y≈84 · 다리 y102~116 · 발 y116
 *
 * 그리는 순서(아래 → 위)
 *   후광 → 날개 → 망토 → 뒷머리 → 가방 뒤판 → 다리 → 바지 → 몸(옷) → 가방끈 → 인형 → 팔·손
 *   → 손가방 → 신발 → 목 → 머리 → 얼굴 → 앞머리 → 모자 → 머리핀 → 왕관 → 망토 고리
 */

let UID = 0;
/** 38단계: 그림책 화풍 — 고동색 색연필 선(검정 대신) */
const INKC = "#7a5a44";
const OL = `stroke="${INKC}" stroke-opacity=".72" stroke-width="1.1" stroke-linejoin="round"`;
const I = (k: string | undefined, x: number, y: number, s: number) =>
  k && ICO[k] ? `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INKC}" stroke-opacity=".5" stroke-width="1" stroke-linejoin="round">${ICO[k]}</g>` : "";

/** 색을 밝게(+)/어둡게(−) */
export function shade(hex: string, amt: number) {
  const h = hex.replace("#", "");
  if (h.length !== 6) return hex;
  const n = parseInt(h, 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}

export interface AvOpt {
  size?: number;     // 가로 픽셀
  slim?: boolean;    // 선생님처럼 날씬하게
  vb?: string;       // 잘라 보기(썸네일)
  fill?: boolean;    // width/height 100%
  bg?: boolean;      // 동그란 배경
  pal?: boolean;     // 무대: 동물 친구도 함께(왼쪽), 인형과 대칭으로 조금 더 바깥에
  aura?: boolean;    // 세트 완성 반짝이
  label?: string;
}

/** 머리를 눌러 쓰는 모자(앞머리가 챙 아래로 들어가요) */
const PRESS = new Set(["cap", "tophat", "strawhat", "gradcap", "beanie", "fire", "santa", "gray", "bearb", "bucket", "beret", "rainb", "flap", "pilot", "wizard"]);
/** 머리 전체를 감싸는 것(얼굴만 쏙) */
const HOOD = new Set(["helmet", "dinohat"]);
/** 머리띠·헬멧처럼 머리를 누르지 않는 것 */
const BAND = new Set(["bunnyband", "catband", "helmet", "deerband", "party"]);

function backHair(c: Look, pressed: boolean) {
  if (pressed && (c.hs === "bun" || c.hs === "spike" || c.hs === "short")) return "";
  if (pressed && c.hs === "curly") return `<g ${OL}><circle cx="25" cy="44" r="11"/><circle cx="75" cy="44" r="11"/><circle cx="23" cy="58" r="9"/><circle cx="77" cy="58" r="9"/></g>`;
  return ({
    long: `<path d="M23 46Q19 10 50 10Q81 10 77 46L83 100Q50 109 17 100Z" ${OL}/>`,
    bob: `<path d="M24 48Q20 12 50 11Q80 12 76 48L79 68Q50 75 21 68Z" ${OL}/>`,
    pig: `<path d="M24 46Q21 12 50 11Q79 12 76 46Z" ${OL}/><ellipse cx="19" cy="64" rx="8.5" ry="16" ${OL}/><ellipse cx="81" cy="64" rx="8.5" ry="16" ${OL}/><circle cx="21" cy="49" r="3.5" fill="#ff5c9a"/><circle cx="79" cy="49" r="3.5" fill="#ff5c9a"/>`,
    bun: `<circle cx="50" cy="9" r="11.5" ${OL}/>`,
    pony: `<path d="M70 32Q97 30 91 70Q87 93 77 84Q85 62 70 50Z" ${OL}/>`,
    wave: `<path d="M23 46Q18 9 50 9Q82 9 77 46Q84 57 79 69Q86 81 80 93Q73 101 64 97Q57 100 50 97Q43 100 36 97Q27 101 20 93Q14 81 21 69Q16 57 23 46Z" ${OL}/><path d="M22 62Q27 68 22 76M78 62Q73 68 78 76M24 84Q29 90 26 95M76 84Q71 90 74 95" stroke="#fff" stroke-opacity=".28" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    curly: `<g ${OL}><circle cx="25" cy="42" r="12"/><circle cx="75" cy="42" r="12"/><circle cx="31" cy="24" r="12"/><circle cx="69" cy="24" r="12"/><circle cx="50" cy="16" r="13"/><circle cx="23" cy="58" r="9"/><circle cx="77" cy="58" r="9"/></g>`
  } as Record<string, string>)[c.hs] || "";
}

function frontHair(c: Look, pressed: boolean) {
  if (pressed) {
    // 모자 챙 아래로 살짝 보이는 앞머리
    if (c.hs === "spike") return `<path d="M26 43L28 30H72L74 43L68 35L62 39L56 34L50 39L44 34L38 39L32 35Z" ${OL}/>`;
    if (c.hs === "curly") return `<g ${OL}><circle cx="30" cy="35" r="6"/><circle cx="40" cy="32" r="6"/><circle cx="50" cy="31" r="6"/><circle cx="60" cy="32" r="6"/><circle cx="70" cy="35" r="6"/></g>`;
    // 41단계: 가운데는 모자 테두리 밑으로 숨기고(이마에 검은 띠처럼 보이지 않게) 양옆 머리만 보여요
    return `<path d="M26 44Q25 30 50 30Q75 30 74 44Q71 35 64 33Q50 30.5 36 33Q29 35 26 44Z" ${OL}/>`;
  }
  if (c.hs === "spike") return `<path d="M25 46L27 14L37 26L43 6L50 24L57 6L63 26L73 14L75 46Q69 28 50 27Q31 28 25 46Z" ${OL}/>`;
  if (c.hs === "wave") return `<path d="M25 49Q19 10 52 10Q81 11 76 47Q73 33 64 27Q53 35 37 33Q30 38 25 49Z" ${OL}/>`;
  if (c.hs === "short") return `<path d="M25 44Q22 11 50 11Q78 11 75 44Q72 30 64 27Q55 22 46 28Q36 25 29 32Q26 37 25 44Z" ${OL}/>`;
  if (c.hs === "bob") return `<path d="M25 47Q21 11 50 11Q79 11 75 47Q73 31 63 28Q50 33 37 28Q27 31 25 47Z" ${OL}/>`;
  return `<path d="M25 46Q21 11 50 11Q79 11 75 46Q70 27 58 24Q46 31 34 27Q27 32 25 46Z" ${OL}/>`;
}

/** 얼굴형(머리 중심 50,44 · 귀 높이에서 폭 47에 맞춰요) */
export const FACES = ["oval", "chubby", "vline", "square", "wide"];
function faceShape(k: string | undefined, attr: string) {
  const d = ({
    oval: "M50 21C64 21 73.5 30 73.5 43C73.5 57 63 67.5 50 67.5C37 67.5 26.5 57 26.5 43C26.5 30 36 21 50 21Z",
    chubby: "M50 22.5C65 22.5 72.5 30 73.5 40C78.5 52 71 65.5 50 65.5C29 65.5 21.5 52 26.5 40C27.5 30 35 22.5 50 22.5Z",
    vline: "M50 22C65 22 73.5 31 73.5 43C73.5 53 63 63 50 68.5C37 63 26.5 53 26.5 43C26.5 31 35 22 50 22Z",
    square: "M38 22H62Q74.5 22 74.5 34.5V54Q74.5 66 62 66H38Q25.5 66 25.5 54V34.5Q25.5 22 38 22Z",
    wide: "M50 23C68 23 76.5 31 76.5 44C76.5 57 67 65 50 65C33 65 23.5 57 23.5 44C23.5 31 32 23 50 23Z"
  } as Record<string, string>)[k || ""];
  return d ? `<path d="${d}" ${attr}/>` : `<ellipse cx="50" cy="44" rx="23.5" ry="22" ${attr}/>`;
}
/** 눈 모양(눈 중심 41,46 · 59,46) */
export const EYES = ["smile", "big", "star", "wink", "heart", "cat"];
const EYE_DOT = (x: number, rx = 3.7, ry = 4.6) => `<ellipse cx="${x}" cy="46" rx="${rx}" ry="${ry}" fill="#3a2a2e"/><ellipse cx="${x}" cy="47.6" rx="${rx * 0.72}" ry="${ry * 0.5}" fill="#7a5040" fill-opacity=".85"/><circle cx="${x + 1.3}" cy="44.2" r="${rx * 0.42}" fill="#fff"/><circle cx="${x - 1.3}" cy="48.3" r=".85" fill="#fff" fill-opacity=".8"/>`;
function eyesSvg(k?: string) {
  const ink = 'stroke="#2b2d42" stroke-width="2.2" fill="none" stroke-linecap="round"';
  switch (k) {
    case "smile": return `<path d="M37 47.5Q41 42 45 47.5M55 47.5Q59 42 63 47.5" ${ink}/>`;
    case "big": return [41, 59].map((x) => `<ellipse cx="${x}" cy="46" rx="4.8" ry="5.8" fill="#2b2d42"/><circle cx="${x + 1.8}" cy="43.6" r="2.1" fill="#fff"/><circle cx="${x - 1.6}" cy="48.6" r="1.1" fill="#fff" fill-opacity=".8"/>`).join("");
    case "star": return [41, 59].map((x) => `<ellipse cx="${x}" cy="46" rx="3.8" ry="4.6" fill="#2b2d42"/><path d="M${x} 42.6l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z" fill="#ffd23f"/>`).join("");
    case "wink": return `${EYE_DOT(41)}<path d="M55 46.5Q59 49.5 63 46.5" ${ink}/>`;
    case "heart": return [41, 59].map((x) => `<path d="M${x} 50.5C${x - 6} 46.5 ${x - 4.5} 41.5 ${x} 44C${x + 4.5} 41.5 ${x + 6} 46.5 ${x} 50.5Z" fill="#ff4f87" stroke="#c13a76" stroke-width=".6"/><circle cx="${x - 1.8}" cy="44.8" r=".8" fill="#fff"/>`).join("");
    case "cat": return `<path d="M36 46.5Q40 41.5 46 44.5Q41.5 49.5 36 46.5ZM64 46.5Q60 41.5 54 44.5Q58.5 49.5 64 46.5Z" fill="#2b2d42"/><circle cx="42.4" cy="45" r="1.1" fill="#fff"/><circle cx="57.6" cy="45" r="1.1" fill="#fff"/>`;
    default: return EYE_DOT(41) + EYE_DOT(59);
  }
}
/** 입 모양(입 중심 50,57). 립스틱을 바르면 빨갛게 */
export const MOUTHS = ["grin", "tongue", "o", "cat", "bunny"];
function mouthSvg(k: string, lip: boolean) {
  const L = lip ? "#e63965" : "#c0605a", IN = lip ? "#d42a5a" : "#b8404f";
  switch (k) {
    case "grin": return `<path d="M43 55Q50 65 57 55Z" fill="${IN}" stroke="${L}" stroke-width="1.4" stroke-linejoin="round"/><path d="M44.4 55.7H55.6Q55 57.6 50 57.6Q45 57.6 44.4 55.7Z" fill="#fff"/><path d="M47 60.5Q50 59 53 60.5Q50 62 47 60.5Z" fill="#ff8fa3"/>`;
    case "tongue": return `<path d="M48 58.3Q47.8 63.8 50 63.8Q52.2 63.8 52 58.3Z" fill="#ff6f8f" stroke="#c13a76" stroke-width=".6"/><path d="M44 56Q50 61 56 56" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case "o": return `<ellipse cx="50" cy="57.6" rx="2.8" ry="3.4" fill="${IN}" stroke="${L}" stroke-width="1"/><ellipse cx="50" cy="59" rx="1.5" ry="1.2" fill="#ff8fa3"/>`;
    case "cat": return `<path d="M44 55.5Q47 59.5 50 55.5Q53 59.5 56 55.5" stroke="${L}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "bunny": return `<path d="M44 56Q50 61 56 56" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M47.7 57.6H52.3V60.6Q50 61.4 47.7 60.6Z" fill="#fff" stroke="#0004" stroke-width=".5"/><path d="M50 57.8V60.8" stroke="#0003" stroke-width=".5"/>`;
    default: return "";
  }
}

/** 모자 (머리 위에 맞춰 직접 그려요) */
function hatSvg(k: string, u: string) {
  const G = `fill="url(#${u}h)"`;
  switch (k) {
    case "cap": {
      const C = "#3a86ff", D = shade(C, -0.25);
      const dome = "M25 31Q23 5 50 5Q77 5 75 31Z";
      return `<path d="${dome}" fill="${C}" ${OL}/><path d="${dome}" ${G}/>` +
        `<path d="M50 5V30M37 7Q33 18 35 30M63 7Q67 18 65 30" stroke="${D}" stroke-width="1" fill="none"/>` +
        `<path d="M22 30Q50 24 86 31Q88 36 81 37Q52 33 23 35Q20 33 22 30Z" fill="${D}" ${OL}/>` +
        `<circle cx="50" cy="5.5" r="2.6" fill="${D}"/>` + I("star", 42, 11, 0.38);
    }
    case "tophat": {
      const C = "#2b2d42";
      return `<ellipse cx="50" cy="28" rx="31" ry="5.5" fill="${C}" ${OL}/>` +
        `<path d="M34 27L36 -5Q50 -8 64 -5L66 27Z" fill="${C}" ${OL}/><path d="M34 27L36 -5Q50 -8 64 -5L66 27Z" ${G}/>` +
        `<path d="M34.6 17Q50 19 65.4 17L65.8 24Q50 26 34.2 24Z" fill="#e63946"/>` +
        `<path d="M39 -2V22" stroke="#fff" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round"/>` + I("star", 56, 4, 0.3);
    }
    case "strawhat":
      return `<ellipse cx="50" cy="28" rx="40" ry="8.5" fill="#f2c879" ${OL}/>` +
        `<path d="M16 29Q50 36 84 29M22 25Q50 31 78 25" stroke="#d9a548" stroke-width="1" fill="none" stroke-dasharray="2 2"/>` +
        `<path d="M30 28Q29 4 50 4Q71 4 70 28Z" fill="#f8d99b" ${OL}/><path d="M30 28Q29 4 50 4Q71 4 70 28Z" ${G}/>` +
        `<path d="M30.3 20Q50 23 69.7 20L70 27Q50 30 30 27Z" fill="#ff6fa5"/>` + I("flower", 62, 14, 0.3);
    case "gradcap":
      return `<path d="M30 31Q29 15 50 15Q71 15 70 31Q50 27 30 31Z" fill="#3b3f5c" ${OL}/>` +
        `<polygon points="50,3 86,13 50,23 14,13" fill="#2b2d42" ${OL}/><polygon points="50,5 80,13 50,15 20,13" fill="#fff" fill-opacity=".08"/>` +
        `<circle cx="50" cy="13" r="2" fill="#ffd23f"/><path d="M50 13Q70 14 76 17V29" stroke="#ffd23f" stroke-width="1.8" fill="none"/>` +
        `<path d="M73.5 28H78.5L79.5 35H72.5Z" fill="#ffd23f" ${OL}/>`;
    case "beanie": {
      const C = "#ff6fa5", D = shade(C, -0.2);
      return `<path d="M24 32Q24 3 50 3Q76 3 76 32Z" fill="${C}" ${OL}/><path d="M24 32Q24 3 50 3Q76 3 76 32Z" ${G}/>` +
        `<path d="M34 10L36 26M42 6L43 26M50 5V26M58 6L57 26M66 10L64 26" stroke="${D}" stroke-width="1" stroke-dasharray="2 2"/>` +
        `<rect x="22" y="25" width="56" height="10" rx="5" fill="${D}" ${OL}/>` +
        `<path d="M27 26V34M32 26V34M37 26V34M42 26V34M47 26V34M52 26V34M57 26V34M62 26V34M67 26V34M72 26V34" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/>` +
        `<circle cx="50" cy="3" r="7" fill="#fff" ${OL}/><circle cx="47.5" cy="1" r="2" fill="#000" fill-opacity=".06"/>`;
    }
    case "fire": {
      const C = "#e63946", D = shade(C, -0.25);
      return `<path d="M26 31Q26 4 50 4Q74 4 74 31Z" fill="${C}" ${OL}/><path d="M26 31Q26 4 50 4Q74 4 74 31Z" ${G}/>` +
        `<path d="M50 4.5V30" stroke="${D}" stroke-width="3"/>` +
        `<path d="M19 31Q50 24 81 31Q86 35 79 38Q50 32 21 38Q14 35 19 31Z" fill="${D}" ${OL}/>` +
        `<path d="M43 11H57V19Q50 26 43 19Z" fill="#ffd23f" ${OL}/><polygon points="50,12.5 51.6,15.8 55,16 52.4,18 53.2,21 50,19.3 46.8,21 47.6,18 45,16 48.4,15.8" fill="#fff"/>`;
    }
    case "dinohat": {
      const C = "#52b788", D = shade(C, -0.22);
      const hood = "M19 52Q14 3 50 3Q86 3 81 52Q78 40 74 32Q50 22 26 32Q22 40 19 52Z";
      return `<path d="M27 12L31 1L37 8ZM38 5L44 -4L49 4ZM51 4L57 -4L62 5ZM63 8L69 1L73 12Z" fill="#ffd23f" ${OL}/>` +
        `<path d="${hood}" fill="${C}" ${OL}/><path d="${hood}" ${G}/>` +
        `<g fill="${D}" fill-opacity=".5"><circle cx="30" cy="20" r="2.4"/><circle cx="70" cy="20" r="2.4"/><circle cx="62" cy="12" r="1.8"/><circle cx="38" cy="12" r="1.8"/></g>` +
        `<circle cx="40" cy="17" r="4" fill="#fff" ${OL}/><circle cx="60" cy="17" r="4" fill="#fff" ${OL}/><circle cx="40.8" cy="17.6" r="2" fill="#2b2d42"/><circle cx="60.8" cy="17.6" r="2" fill="#2b2d42"/>` +
        `<path d="M26 32Q50 22 74 32" stroke="${D}" stroke-width="2.2" fill="none"/>`;
    }
    case "santa":
      return `<path d="M25 30Q26 4 52 4Q72 4 82 22Q86 30 84 40Q78 26 70 18Q74 26 75 30Z" fill="#d62839" ${OL}/><path d="M25 30Q26 4 52 4Q72 4 82 22Q86 30 84 40Q78 26 70 18Q74 26 75 30Z" ${G}/>` +
        `<rect x="21" y="25" width="58" height="10" rx="5" fill="#fff" ${OL}/><g fill="#000" fill-opacity=".05"><circle cx="30" cy="30" r="2"/><circle cx="44" cy="31" r="2"/><circle cx="58" cy="29" r="2"/><circle cx="70" cy="31" r="2"/></g>` +
        `<circle cx="84" cy="41" r="6" fill="#fff" ${OL}/>`;
    case "deerband":
      return `<g stroke="#8a5a32" stroke-width="3.2" fill="none" stroke-linecap="round"><path d="M34 20Q30 6 24 0M30 10L22 8M27 4L30 -3"/><path d="M66 20Q70 6 76 0M70 10L78 8M73 4L70 -3"/></g>` +
        `<ellipse cx="29" cy="22" rx="5" ry="3" fill="#c8864b" transform="rotate(-30 29 22)"/><ellipse cx="71" cy="22" rx="5" ry="3" fill="#c8864b" transform="rotate(30 71 22)"/>` +
        `<path d="M26 27Q50 4 74 27" stroke="#8a5a32" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="50" cy="12.5" r="3" fill="#e63946"/>`;
    case "party":
      return `<path d="M40 22L52 -12L62 22Z" fill="#4cc9f0" ${OL}/><path d="M43 14L58 10M41 20L61 16M46 4L55 2" stroke="#ffd23f" stroke-width="2.6"/>` +
        `<circle cx="52" cy="-12" r="4" fill="#ff6fa5" ${OL}/><path d="M40 22Q51 26 62 22" stroke="#ff6fa5" stroke-width="2" fill="none"/>`;
    case "bunnyband":
      return `<g ${OL}><ellipse cx="38" cy="2" rx="6" ry="14" fill="#fff" transform="rotate(-14 38 2)"/><ellipse cx="62" cy="2" rx="6" ry="14" fill="#fff" transform="rotate(14 62 2)"/></g>` +
        `<ellipse cx="38" cy="3" rx="3" ry="10" fill="#ffb3d1" transform="rotate(-14 38 3)"/><ellipse cx="62" cy="3" rx="3" ry="10" fill="#ffb3d1" transform="rotate(14 62 3)"/>` +
        `<path d="M26 27Q50 4 74 27" stroke="#ff8fb8" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    case "catband":
      return `<g ${OL}><path d="M29 20L31 1L45 13Z" fill="#3b3f5c"/><path d="M71 20L69 1L55 13Z" fill="#3b3f5c"/></g>` +
        `<path d="M32 15L33 6L40 12ZM68 15L67 6L60 12Z" fill="#ff9ec7"/>` +
        `<path d="M26 27Q50 4 74 27" stroke="#3b3f5c" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    case "helmet":
      return `<circle cx="50" cy="42" r="32" fill="#bfe9ff" fill-opacity=".1" stroke="#e8eef8" stroke-width="5"/>` +
        `<circle cx="50" cy="42" r="32" fill="none" stroke="#9aa5bd" stroke-width="1"/>` +
        `<path d="M29 26Q36 15 48 13" stroke="#fff" stroke-opacity=".85" stroke-width="3.5" fill="none" stroke-linecap="round"/>` +
        `<rect x="74" y="34" width="8" height="14" rx="3" fill="#e8eef8" stroke="#9aa5bd"/>`;
  }
  return "";
}

/** 40단계: 정면 신발 그림 — 다리 위, 옷 뒤에(바지·치마 밑으로 신발이 보여요) */
function paintedShoes(c: Look, narrow = false) {
  const sw = c.sh ? shoeWear(c.st, c.sh) : "";
  // 한 벌 옷(체육복·소방관)은 바지 통이 좁아 신발도 좁게
  // 로켓 부츠의 옆 날개는 긴바지 밖으로 삐져나오지 않게 발목 아래만 보여요
  const cut = sw === "s_rocket" && (narrow || LONG_WORN.has(BASE_OF[c.oi || ""] || c.oi || ""));
  const id = cut ? "rk" + ++UID : "";
  return sw ? (cut ? `<clipPath id="${id}"><rect x="0" y="108.5" width="100" height="14"/></clipPath>` : "") + wearImg(sw, 50, 120.2, sw === "s_fins" ? 35 : narrow ? 26 : sw === "s_rocket" ? 34 : c.st === "boot" ? 29 : 30, cut ? ` clip-path="url(#${id})"` : "", c.st === "boot" ? 0.8 : 0.7) : "";
}
function shoes(c: Look) {
  const col = c.sh;
  if (!col) return "";
  if (shoeWear(c.st, col)) return ""; // 40단계: 정면 신발 그림은 몸 뒤에 그려요(paintedShoes)
  if (c.st === "boot")
    return [38, 62].map((x) => `<path d="M${x - 5} 104H${x + 5}V114Q${x + 11} 114 ${x + 10} 119H${x - 6}Q${x - 7} 113 ${x - 5} 112Z" fill="${col}" ${OL}/><rect x="${x - 5}" y="104" width="10" height="3" rx="1.5" fill="#fff" fill-opacity=".45"/><path d="M${x - 6} 117.5H${x + 10}" stroke="${shade(col, -0.3)}" stroke-width="1.5"/>`).join("");
  if (c.st === "shoe")
    return [38, 62].map((x) => `<ellipse cx="${x}" cy="116" rx="7.5" ry="4" fill="${col}" ${OL}/><path d="M${x - 5} 113.5Q${x} 110 ${x + 5} 113.5" stroke="${col}" stroke-width="2" fill="none"/><circle cx="${x}" cy="112.3" r="1.8" fill="#fff" fill-opacity=".85"/><ellipse cx="${x - 2.5}" cy="114.8" rx="2.5" ry="1" fill="#fff" fill-opacity=".5"/>`).join("");
  return [38, 62].map((x) => `<ellipse cx="${x}" cy="116" rx="9" ry="4.6" fill="${col}" ${OL}/><path d="M${x - 9} 117.5Q${x} 121 ${x + 9} 117.5" stroke="#fff" stroke-width="1.8" fill="none"/><path d="M${x - 3} 112.5L${x + 1} 114M${x - 1} 112L${x + 3} 113.5" stroke="${col === "#ffffff" ? "#9aa" : "#fff"}" stroke-width="1"/><ellipse cx="${x - 3}" cy="114.6" rx="3.5" ry="1.2" fill="#fff" fill-opacity=".5"/>`).join("");
}

/** 옷 모양 */
const BODY: Record<string, string> = {
  tee: "M32 70Q50 63 68 70L71 105H29Z", sport: "M32 70Q50 63 68 70L71 105H29Z", hoodie: "M32 70Q50 63 68 70L71.5 107H28.5Z",
  dress: "M33 69Q50 63 67 69L84 114H16Z", gown: "M33 69Q50 63 67 69L91 114H9Z",
  astro: "M31 70Q50 62 69 70L72 106H28Z", fire: "M31 70Q50 62 69 70L73 108H27Z",
  hanbok: "M33 69Q50 63 67 69L82 116H18Z",
  fairy: "M33 69Q50 63 67 69L80 104L72 112L64 105L56 113L50 106L44 113L36 105L28 112L20 104Z"
};
const LONG = new Set(["hoodie", "sport", "astro", "fire", "hanbok"]);
const PANTS = new Set(["tee", "sport", "hoodie", "astro", "fire"]);

function sparkle(x: number, y: number, r: number, col = "#fff", op = 0.95) {
  return `<path d="M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z" fill="${col}" fill-opacity="${op}"/>`;
}

/** 🎩 41단계: 모자 그림 자리 [아래 y, 너비, 세로 비율(1 = 그림 그대로)] — 머리 쪽 좌표(머리 꼭대기 ≈ 17, 이마 ≈ 31).
 *  [4] 이 있으면 그림 위에서부터 그 비율까지만 보여요(졸업 모자 술이 얼굴을 가리지 않게) */
const HAT_FIT: Record<string, [number, number, number, number?]> = {
  // 앞은 높고 양옆은 귀까지 내려오는 아치 모양 그림(scripts/art/hats_add.py 가 재 준 값)
  beanie: [45.1, 61, 1], bearb: [48.0, 63, 1], beret: [46.4, 68, 1], bucket: [48.3, 66, 1], cap: [40.9, 62, 1], fire: [49.0, 66, 1], flap: [62.0, 68, 1], gradcap: [51.1, 84, 1], gray: [41.7, 62, 1], tophat: [49.9, 74, 1], party: [30.5, 42, 1], pilot: [55.5, 66, 1], rainb: [43.9, 63, 1], santa: [49.3, 78, 1], strawhat: [52.1, 92, 1], wizard: [53.1, 92, 1],
  // 얼굴만 나오는 헬멧 · 머리띠
  dinohat: [84.5, 82, 1.04], helmet: [76.5, 70, 0.98], bunnyband: [45, 62, 1.02], catband: [34, 58, 0.85], deerband: [46, 60, 0.82],
};
/** 방울이 한쪽으로 늘어진 모자는 아치 가운데가 얼굴 가운데에 오게 옆으로 */
const HAT_DX: Record<string, number> = { santa: 8.6 };
/** 41단계: 입은 옷 그림의 밑단에 맞춰 다리·신발을 아래로 내려요(반바지 밑으로 다리가 보이고, 긴 바지·드레스 밑으로 신발이 보이게)
 *  밑단과 신발 윗부분(≈111.5) 사이 — 반바지 4.5(다리 보임) · 치마 2.5 · 긴 옷 -1.5(신발이 밑단 아래로 살짝) */
const LONG_WORN = new Set(["o_sport", "o_fire", "o_astro", "o_scuba", "o_gown", "o_ice", "o_star"]);
const SKIRT_WORN = new Set(["o_dress", "o_heart", "o_flower", "o_fairy", "o_hanbok", "o_base_f"]);
function legDrop(oi: string | undefined, wf?: [number, number, number, number]) {
  if (!wf || !oi) return 0;
  oi = BASE_OF[oi] || oi; // 새 옷은 바탕 옷과 똑같이
  const gap = LONG_WORN.has(oi) ? -1.5 : SKIRT_WORN.has(oi) ? 2.5 : 4.5;
  return Math.max(0, Math.min(12, +(wf[1] + wf[3] + gap - 111.5).toFixed(2)));
}
/** 🧣 망토 그림 자리 [어깨 위 y, 너비, 세로 비율] — 옷 위 · 머리 밑에 둘러서 리본과 어깨가 보여요 */
const CAPE_FIT: Record<string, [number, number, number]> = { k_red: [64.5, 68, 0.98], k_blue: [63.5, 75, 0.84], k_purple: [63.5, 80, 0.76] };
/** 👜 손가방: 상점 그림 그대로 왼손에 들어요 [가운데 x, 손잡이 위 y, 너비] */
const BAG_FIT: [number, number, number] = [27, 96, 25];
/** 망토를 둘렀을 때: 망토 자락 아래로 가방이 나와요(망토보다 먼저 그려요) */
const BAG_CAPE: [number, number, number] = [22.5, 97.5, 24];
/** 손을 허리께에 모은 긴 드레스는 가방도 그 손에 */
const BAG_AT: Record<string, [number, number, number]> = { o_gown: [33, 85.5, 25], o_ice: [33, 85.5, 25], o_star: [33, 85.5, 25] };
/** 🐾🧸 동물 친구(왼쪽) · 인형(오른쪽): 그림의 여백을 빼고 진짜 그림이 [너비, 높이] 칸에 꽉 차게, 같은 바닥에 좌우 대칭으로 세워요 */
const PAL: [number, number] = [34, 35];
export function palAt(slot: "dl" | "pe", v: string, cx: number, floor: number) {
  const [bx, by, bw, bh] = palBox(slot, v) || [0.05, 0.05, 0.9, 0.9], z = Math.min(PAL[0] / bw, PAL[1] / bh);
  return { x: +(cx - (bx + bw / 2) * z).toFixed(2), y: +(floor - (by + bh) * z).toFixed(2), z: +z.toFixed(2) };
}
/** 머리 크기: 턱(50, HEAD_Y)을 그대로 두고 HEAD_S배 — 41단계에 1.07 → 0.95(얼굴을 조금 작게) */
const HEAD_Y = 66, HEAD_S = 0.95;
/** 모자 꼭대기가 캐릭터 그림 위로 얼마나 나가나요(화면 좌표) → 그만큼 위를 넓혀 잘리지 않게 */
function hatRoom(ht?: string) {
  const f = ht && HAT_FIT[ht], id = ht && hatWear(ht);
  if (!f || !id) return 0;
  const top = f[0] - (f[1] / (WEAR_ASP[id] || 1)) * f[2];
  return Math.max(0, Math.ceil(-(HEAD_Y + (top - HEAD_Y) * HEAD_S) + 1.5));
}

/** 캐릭터 SVG */
export function av(c: Look, o: AvOpt = {}): string {
  const u = "a" + ++UID;
  const st0 = starterWorn(c); if (st0) c = { ...c, oi: st0 }; // 처음 옷도 손까지 그린 그림으로
  const hc = c.hc, sk = c.sk;
  const room = o.vb ? 0 : hatRoom(c.ht);
  // 41단계: 바닥까지 오는 드레스(입은 옷 그림)는 아래도 넓혀 밑단이 잘리지 않게
  const wf = !o.vb && c.oi && outfitUrl(c.oi, c.oc) ? WORN_FIT[c.oi] : undefined;
  const low = wf ? Math.max(0, Math.ceil(wf[1] + wf[3] - 119.5), Math.ceil(legDrop(c.oi, wf) + 1.5)) : 0;
  const V = (o.vb || `0 ${-room} 100 ${120 + room + low}`).split(" ").map(Number);
  const size = o.size || 120;
  const wh = o.fill ? 'width="100%" height="100%"' : `width="${size}" height="${Math.round((size * V[3]) / V[2])}"`;
  const pressed = !!c.ht && PRESS.has(c.ht);
  if (HOOD.has(c.ht || "")) c = { ...c, hs: ["bun", "spike", "short"].includes(c.hs) ? "short" : "bob" }; // 긴 머리는 헬멧 안에 쏙
  const ot = BODY[c.ot] ? c.ot : "tee";
  const bd = BODY[ot];
  // 39단계: 산 옷 그림(상점 그림과 똑같이) — 아이템 기본 색이면 그린 옷을 몸에 맞춰 입혀요
  const ou = c.oi ? outfitUrl(c.oi, c.oc) : "";
  const FULL = new Set(["sport", "astro", "fire"]);
  const oc = c.oc, od = shade(oc, -0.22), ol = shade(oc, 0.35);
  const S = `fill="url(#${u}s)"`;

  // ── 옷 ──
  let body = `<path d="${bd}" fill="${oc}" ${OL}/><path d="${bd}" ${S}/>`;
  if (ot === "tee") body += `<path d="M42 67Q50 76 58 67" fill="none" stroke="${od}" stroke-width="2.4"/><path d="M30 102.5H70" stroke="#000" stroke-opacity=".1" stroke-width="1.5"/>`;
  if (ot === "sport") body += `<path d="M44 66L50 72L56 66" fill="none" stroke="#fff" stroke-width="2"/><path d="M50 72V105" stroke="#fff" stroke-width="2.2" stroke-opacity=".9"/><path d="M33 76L35 105M67 76L65 105" stroke="#fff" stroke-width="2" stroke-opacity=".6"/>`;
  if (ot === "hoodie") body += `<path d="M37 67Q50 82 63 67" fill="none" stroke="${ol}" stroke-width="3"/><path d="M45 76V87M55 76V87" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="45" cy="88" r="1.3" fill="#fff"/><circle cx="55" cy="88" r="1.3" fill="#fff"/><path d="M37 91H63L61 101H39Z" fill="#000" fill-opacity=".09"/><path d="M29 104.5H71" stroke="${od}" stroke-width="3"/>`;
  if (ot === "dress") {
    const hem = [...Array(8)].map((_, i) => `q4 4.5 8 0`).join(" ");
    body += `<path d="M43 66Q46 73 50 69Q54 73 57 66" fill="#fff" stroke="#0002" stroke-width=".8"/>` +
      `<path d="M35 81Q50 86 65 81" stroke="${ol}" stroke-width="3.2" fill="none"/>` +
      `<path d="M50 83L44 79.5V86.5ZM50 83L56 79.5V86.5Z" fill="${ol}" stroke="#0002" stroke-width=".6"/><circle cx="50" cy="83" r="1.7" fill="#fff"/>` +
      `<path d="M18 110 ${hem}" stroke="#fff" stroke-width="1.6" stroke-opacity=".75" fill="none"/>`;
  }
  if (ot === "gown") {
    body += `<path d="M30 88Q50 95 70 88L86 113Q50 119 14 113Z" fill="#fff" fill-opacity=".2"/>` +
      `<path d="M38 69L50 82L62 69" stroke="${ol}" stroke-width="2" fill="none"/>` +
      `<path d="M35 80Q50 87 65 80" stroke="#fff" stroke-width="3.5" stroke-opacity=".85" fill="none"/><circle cx="50" cy="83" r="2.8" fill="#fff"/><circle cx="50" cy="83" r="1.4" fill="#ff8fc8"/>` +
      `<path d="M14 110Q50 119 86 110" stroke="#fff" stroke-width="2.4" stroke-opacity=".7" fill="none"/>` +
      sparkle(26, 100, 2.6) + sparkle(72, 96, 2.2) + sparkle(40, 106, 1.8) + sparkle(62, 108, 2.4) + sparkle(56, 94, 1.6);
  }
  if (ot === "astro") {
    body += `<path d="M42 66Q50 72 58 66" stroke="#9aa5bd" stroke-width="3" fill="none"/>` +
      `<rect x="39" y="77" width="22" height="13" rx="3" fill="#8791a6" ${OL}/><circle cx="44" cy="83.5" r="2" fill="#ff5c5c"/><circle cx="50" cy="83.5" r="2" fill="#ffd23f"/><circle cx="56" cy="83.5" r="2" fill="#52b788"/>` +
      `<path d="M29 96H71" stroke="#9aa5bd" stroke-width="3"/><circle cx="64" cy="73" r="3.2" fill="#3a86ff" ${OL}/>` + sparkle(64, 73, 1.6);
  }
  if (ot === "fire") {
    body += `<path d="M44 66L50 74L56 66" stroke="${od}" stroke-width="3" fill="none"/><path d="M50 74V107" stroke="${od}" stroke-width="2"/>` +
      `<path d="M28 90H72M27.6 98H72.4" stroke="#ffe066" stroke-width="3.2"/><path d="M28 90H72M27.6 98H72.4" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>`;
  }
  if (ot === "fairy") {
    body += `<path d="M40 68Q50 76 60 68" stroke="${ol}" stroke-width="2.4" fill="none"/>` +
      `<path d="M35 81Q50 86 65 81" stroke="#fff" stroke-width="2.4" stroke-opacity=".8" fill="none"/>` +
      `<path d="M30 96Q34 90 38 96M46 100Q50 94 54 100M62 96Q66 90 70 96" stroke="${ol}" stroke-width="1.6" fill="none"/>` +
      sparkle(30, 104, 1.8) + sparkle(68, 102, 2) + sparkle(50, 90, 1.6);
  }
  if (ot === "hanbok") {
    body += `<path d="M31 70Q50 62 69 70L70 85Q50 89 30 85Z" fill="${c.jg || "#ffd23f"}" ${OL}/><path d="M31 70Q50 62 69 70L70 85Q50 89 30 85Z" ${S}/>` +
      `<path d="M43 66L55 82" stroke="#fff" stroke-width="3"/><path d="M43 66L55 82" stroke="#0002" stroke-width=".8"/>` +
      `<path d="M54 80Q60 86 58 98M54 80Q52 88 51 99" stroke="#e63946" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="54" cy="80" r="2.4" fill="#e63946"/>` +
      `<path d="M22 108Q50 113 78 108" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none"/>`;
  }
  const pantsD = "M31 101H69L68.5 112H52.5L50 106.5L47.5 112H31.5Z";
  const pantsC = ot === "sport" || ot === "astro" || ot === "fire" ? (ot === "fire" ? od : oc) : "#3d4f86";
  let pantsOut = "";
  const worn = ou && c.oi ? WORN_FIT[c.oi] : undefined; // 41단계: 팔·손까지 그린 입은 옷 그림
  const ld = legDrop(c.oi, worn); // 다리·신발을 내리는 만큼
  const suit = !!ou && !worn && FULL.has(ot) && c.oi !== "o_ball"; // 우주복은 장화까지 그려져 있어 신발을 안 그려요
  const pants = PANTS.has(ot) && !(ou && FULL.has(ot)) && !worn ? `<path d="${pantsD}" fill="${pantsC}" ${OL}/><path d="${pantsD}" ${S}/>${ot === "fire" ? '<path d="M31.5 108H47M53 108H68.5" stroke="#ffe066" stroke-width="2.2"/>' : ""}` : "";

  // ── 팔(왼팔·오른팔은 따로: 오른팔은 손 흔들기 애니메이션) ──
  const bt = o.slim ? 'transform="translate(50 0) scale(.8 1) translate(-50 0)"' : "";
  const sleeveC = c.cd || (ot === "hanbok" ? c.jg || "#ffd23f" : oc);
  const puff = ot === "dress" || ot === "gown" || ot === "fairy";
  const sl = c.cd ? 24 : LONG.has(ot) ? 26 : ot === "tee" ? 11 : 6, sxx = sl * 0.1;
  const arm = (side: 1 | -1) => {
    const x0 = 50 + 16 * side, hx = 50 + 19 * side, ex = 50 + (17 + sxx) * side, ey = 75 + sl;
    let a = `<path d="M${x0} 75Q${50 + 21 * side} 88 ${hx} 100" stroke="${sk}" stroke-width="7" stroke-linecap="round" fill="none"/>` +
      `<path d="M${x0} 75L${ex} ${ey}" stroke="#000" stroke-opacity=".2" stroke-width="10.6" stroke-linecap="round" fill="none"/>` +
      `<path d="M${x0} 75L${ex} ${ey}" stroke="${sleeveC}" stroke-width="9" stroke-linecap="round" fill="none"/>` +
      `<path d="M${x0} 75L${ex} ${ey}" stroke="url(#${u}s)" stroke-width="9" stroke-linecap="round" fill="none"/>`;
    if (LONG.has(ot) && !c.cd) a += `<circle cx="${ex}" cy="${ey}" r="4.4" fill="${ot === "astro" ? "#9aa5bd" : ot === "fire" ? "#ffe066" : od}"/>`;
    if (ot === "hanbok" && !c.cd && !c.jg) a += ["#e63946", "#52b788", "#3a86ff"].map((k, i) => `<path d="M${50 + (17 + sxx * (0.5 + i * 0.13)) * side} ${75 + sl * (0.5 + i * 0.13)}l${-3 * side} ${1}l${6 * side} ${-2}" stroke="${k}" stroke-width="3.4" stroke-linecap="round"/>`).join("");
    if (ot === "fire") a += `<path d="M${50 + 17.4 * side} 86L${50 + 18.4 * side} 92" stroke="#ffe066" stroke-width="9" stroke-opacity=".9"/>`;
    if (puff && !c.cd) a += `<circle cx="${50 + 16 * side}" cy="74" r="6.2" fill="${oc}" ${OL}/><circle cx="${50 + 16 * side}" cy="74" r="6.2" ${S}/>`;
    return a + `<circle cx="${hx}" cy="101" r="4.3" fill="${sk}" ${OL}/>`;
  };
  let arms = `<g class="armL">${arm(-1)}</g><g class="armR">${arm(1)}</g>`;
  let paintedOt = "";
  if (ou) {
    const [x0, y0, x1, y1] = OUTFIT_BB[c.oi!] || [20, 20, 364, 364];
    const [T, B] = ot === "hoodie" ? [57.5, 104] : ot === "tee" ? [63, 103.5] : ot === "dress" ? [62, 113] : ot === "gown" ? [62, 117] : ot === "fairy" ? [62, 115] : ot === "hanbok" ? [62, 116] : [62.5, 114];
    const k = (B - T) / (y1 - y0), W = 384 * k;
    const ix = 50 - ((x0 + x1) / 2) * k, iy = T - y0 * k;
    // 40단계: 소매 끝(ARM_AT)에 팔·손을 맞춰요 — 긴소매는 손만, 반소매는 팔이 소매 밑에서 나오고, 치마 옷은 팔을 옷 위에
    const at = ARM_AT[c.oi!], longS = LONG.has(ot) && c.oi !== "o_ball", skirt = ot === "dress" || ot === "gown" || ot === "fairy";
    const ax = at ? ix + at[0] * k : 31, ay = at ? iy + at[1] * k : 78;
    const X = (x: number, side: 1 | -1) => (side < 0 ? x : 100 - x).toFixed(2);
    const hx = longS ? ax - 0.6 : skirt ? ax - 6 : ax - 1.2, hy = longS ? ay + 2.6 : skirt ? Math.min(ay + 17, 96) : Math.max(ay + 17, 96);
    const hand = (side: 1 | -1) => `<circle cx="${X(hx, side)}" cy="${hy.toFixed(2)}" r="${longS ? 4 : 4.2}" fill="${sk}" ${OL}/>`;
    const limb = (side: 1 | -1, top: boolean) => {
      const sx = top ? ax + 0.6 : ax + 2.5, sy = top ? ay - 3 : ay - 3, mx = top ? (sx + hx) / 2 - 0.6 : (sx + hx) / 2 - 1.2;
      const d = `M${X(sx, side)} ${sy.toFixed(2)}Q${X(mx, side)} ${((sy + hy) / 2).toFixed(2)} ${X(hx, side)} ${hy.toFixed(2)}`;
      return (top ? `<path d="${d}" stroke="#6b4a3a" stroke-opacity=".55" stroke-width="7.6" stroke-linecap="round" fill="none"/>` : "") + `<path d="${d}" stroke="${sk}" stroke-width="${top ? 6.4 : 7}" stroke-linecap="round" fill="none"/>`;
    };
    body = "";
    arms = longS || skirt ? "" : `<g class="armL">${limb(-1, false)}${hand(-1)}</g><g class="armR">${limb(1, false)}${hand(1)}</g>`;
    // 치마 옷: 팔을 옷 위에 그리고, 소매 아래까지 옷 윗부분을 한 번 더 덮어 팔이 소매 속에서 나오게
    const capTop = skirt ? `<clipPath id="${u}pc"><rect x="0" y="0" width="100" height="${(ay + 0.4).toFixed(2)}"/></clipPath><image href="${ou}" x="${ix.toFixed(2)}" y="${iy.toFixed(2)}" width="${W.toFixed(2)}" height="${W.toFixed(2)}" clip-path="url(#${u}pc)"/>` : "";
    const front = longS ? `<g class="armL">${hand(-1)}</g><g class="armR">${hand(1)}</g>` : skirt ? `<g class="armL">${limb(-1, true)}</g><g class="armR">${limb(1, true)}</g>${capTop}<g class="armL">${hand(-1)}</g><g class="armR">${hand(1)}</g>` : "";
    paintedOt = `<g ${bt}><image href="${ou}" x="${ix.toFixed(2)}" y="${iy.toFixed(2)}" width="${W.toFixed(2)}" height="${W.toFixed(2)}"/>${front}</g>`;
    if (worn) {
      // 옷 · 팔 · 손 · 손가락이 그림 한 장 — 코드 팔·손·반바지는 그리지 않아요
      arms = "";
      paintedOt = `<g ${bt}><image href="art/wear/wr-${c.oi}.webp" x="${worn[0]}" y="${worn[1]}" width="${worn[2]}" height="${worn[3]}" preserveAspectRatio="none"/></g>`;
    }
    // 윗옷이면 반바지를 윗옷 밑단 폭에 맞춰요(옆으로 삐져나오지 않게)
    const hm = HEM_AT[c.oi!];
    if (hm && pants && !worn) {
      const hw = Math.min(19, ((hm[1] - hm[0]) / 2) * k - 1.2);
      const pd = `M${50 - hw} 101H${50 + hw}L${50 + hw - 0.6} 112H52.5L50 106.5L47.5 112H${50 - hw + 0.6}Z`;
      pantsOut = `<path d="${pd}" fill="${pantsC}" ${OL}/><path d="${pd}" ${S}/>`;
    }
  }
  if (c.cd && !worn) body += `<path d="M33 69Q38 66 45 70L43 95Q35 97 28.5 93Z" fill="${c.cd}" ${OL}/><path d="M67 69Q62 66 55 70L57 95Q65 97 71.5 93Z" fill="${c.cd}" ${OL}/><path d="M33 69Q38 66 45 70L43 95Q35 97 28.5 93ZM67 69Q62 66 55 70L57 95Q65 97 71.5 93Z" ${S}/><g fill="#fff" fill-opacity=".9"><circle cx="43" cy="78" r="1.4"/><circle cx="42.6" cy="85" r="1.4"/><circle cx="57" cy="78" r="1.4"/><circle cx="57.4" cy="85" r="1.4"/></g>`;

  // ── 가방 ──
  const bagBack = c.bg === "backpack" ? `<rect x="24" y="70" width="52" height="34" rx="10" fill="#ff7b54" ${OL}/><rect x="24" y="70" width="52" height="34" rx="10" ${S}/>` : "";
  const bagStrap = c.bg === "backpack" ? `<path d="M39 67Q36 80 37.5 97M61 67Q64 80 62.5 97" stroke="#c9552f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M39 67Q36 80 37.5 97M61 67Q64 80 62.5 97" stroke="#fff" stroke-opacity=".25" stroke-width="1" fill="none"/>` : "";
  const handbag = c.bg === "bok"
    ? `<path d="M18 104Q23 96 31 101" stroke="#ffd23f" stroke-width="1.8" fill="none"/><path d="M19 104Q14 106 13 113Q14 120 24 120Q34 120 35 113Q34 106 29 104Q24 107 19 104Z" fill="#e63946" ${OL}/><path d="M19 104Q24 107 29 104" stroke="#ffd23f" stroke-width="1.8" fill="none"/><text x="24" y="116" font-size="7" text-anchor="middle" fill="#ffd23f" font-weight="bold">福</text>`
    : c.bg === "handbag"
    ? `<path d="M17 106Q22 92 31 101" stroke="#c13a76" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M14 106H33L35 118H12Z" fill="#ff6fa5" ${OL}/><path d="M14 106H33L35 118H12Z" ${S}/><path d="M14 109.5H33.5" stroke="#c13a76" stroke-width="1.4"/><circle cx="23.5" cy="110" r="2" fill="#ffd23f" ${OL}/>`
    : "";

  const bagU = c.bg && c.bg !== "backpack" ? bagUrl(c.bg) : "";
  const bf = c.cp ? BAG_CAPE : (worn && BAG_AT[c.oi!]) || BAG_FIT; // 망토를 두르면 손이 망토 속에 있어요 → 손잡이를 망토 자락 밑으로
  const bagPic = bagU ? `<image href="${bagU}" x="${bf[0] - bf[2] / 2}" y="${bf[1]}" width="${bf[2]}" height="${bf[2]}" preserveAspectRatio="xMidYMin meet"/>` : "";

  // ── 날개·망토 ──
  const wings = ot === "fairy"
    ? `<g fill="#bfe9ff" fill-opacity=".75" stroke="#8fd3ff" stroke-width="1"><ellipse cx="27" cy="74" rx="15" ry="10" transform="rotate(-25 27 74)"/><ellipse cx="73" cy="74" rx="15" ry="10" transform="rotate(25 73 74)"/><ellipse cx="30" cy="90" rx="10" ry="7" transform="rotate(20 30 90)"/><ellipse cx="70" cy="90" rx="10" ry="7" transform="rotate(-20 70 90)"/></g>${sparkle(17, 70, 2)}${sparkle(83, 70, 2)}`
    : "";
  const kw = c.cp ? capeWear(c.cp) : "";
  const kf = CAPE_FIT[kw] || [65, 66, 0.92];
  const cape = kw ? wearImg(kw, 50, kf[0] + (kf[1] / (WEAR_ASP[kw] || 1)) * kf[2], kf[1], "", kf[2]) : c.cp ? `<path d="M31 68L10 114Q50 122 90 114L69 68Z" fill="${c.cp}" ${OL}/><path d="M31 68L10 114Q50 122 90 114L69 68Z" ${S}/><path d="M14 108Q50 117 86 108" stroke="#ffd23f" stroke-width="2" fill="none" stroke-opacity=".8"/>` : "";
  const capeClasp = c.cp && !kw ? `<path d="M41 67.5L50 72L59 67.5" stroke="${shade(c.cp, -0.2)}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="72" r="3" fill="#ffd23f" ${OL}/>` : "";
  const hood = ot === "hoodie" && !ou ? `<path d="M33 67Q31 55 50 55Q69 55 67 67Q58 62 50 62Q42 62 33 67Z" fill="${od}" ${OL}/>` : "";

  // ── 얼굴 ──
  let f = `<g class="eyes">${eyesSvg(c.ey)}${c.ls ? '<path d="M37.8 43.6L35.2 41.6M38.6 42.3L37.2 39.8M62.2 43.6L64.8 41.6M61.4 42.3L62.8 39.8" stroke="#2b2d42" stroke-width="1.2" stroke-linecap="round"/>' : ""}</g>`;
  f += `<path d="M36 38.5Q41 35.5 46 38M54 38Q59 35.5 64 38.5" stroke="${shade(hc, -0.1)}" stroke-width="1.4" stroke-opacity=".85" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="51.4" rx="1.3" ry=".9" fill="#e59a85" fill-opacity=".8"/>`;
  f += `<ellipse cx="34.5" cy="53" rx="5" ry="3.6" fill="#ff8fa3" fill-opacity="${c.bl ? 0.75 : 0.42}" filter="url(#${u}bl)"/><ellipse cx="65.5" cy="53" rx="5" ry="3.6" fill="#ff8fa3" fill-opacity="${c.bl ? 0.75 : 0.42}" filter="url(#${u}bl)"/>`;
  if (c.sd) f += `<ellipse cx="41" cy="41.5" rx="6.5" ry="3" fill="${c.sd}" fill-opacity=".75"/><ellipse cx="59" cy="41.5" rx="6.5" ry="3" fill="${c.sd}" fill-opacity=".75"/>`;
  if (c.sp === "heart") f += `<g transform="translate(29.5 51.5) scale(.24)">${ICO.heart}</g><g transform="translate(61 51.5) scale(.24)">${ICO.heart}</g>`;
  else if (c.sp === "star") f += `<g transform="translate(29.5 51.5) scale(.24)">${ICO.star}</g><g transform="translate(61 51.5) scale(.24)">${ICO.star}</g>`;
  else if (c.sp) f += `<path d="M31 56l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1zM69 56l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z" fill="#ffd23f"/><circle cx="36" cy="57" r=".9" fill="#fff"/><circle cx="64" cy="57" r=".9" fill="#fff"/>`;
  f += c.mo ? mouthSvg(c.mo, !!c.lp) : c.lp
    ? `<path d="M44.5 56Q50 61.5 55.5 56Q50 58 44.5 56Z" fill="#e63965" stroke="#e63965" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="48" cy="57.4" rx="1.4" ry=".6" fill="#fff" fill-opacity=".6"/>`
    : `<path d="M44 56Q50 62.5 56 56" stroke="#c0605a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // 40단계: 안경은 상점 그림 그대로 눈 위에 써요(그림이 없으면 아래 그림)
  const acU = c.ac ? glassesImg(c.ac, 46, HOOD.has(c.ht || "")) : "";
  if (acU) f += acU;
  else if (c.ac === "g") f += '<g fill="#bfe9ff" fill-opacity=".25" stroke="#4a4e69" stroke-width="1.8"><circle cx="41" cy="46" r="7.5"/><circle cx="59" cy="46" r="7.5"/></g><path d="M48.5 46h3M33.5 45L28 43M66.5 45L72 43" stroke="#4a4e69" stroke-width="1.6"/>';
  else if (c.ac === "s") f += '<path d="M32 41H49V48Q49 54 41 54Q32 54 32 48ZM51 41H68V48Q68 54 59 54Q51 54 51 48Z" fill="#23243a"/><path d="M49 43H51M32 42L27 41M68 42L73 41" stroke="#23243a" stroke-width="2"/><path d="M35 43L39 43M54 43L58 43" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>';
  else if (c.ac === "h") f += `<g transform="translate(32 38) scale(.45)">${ICO.heart}</g><g transform="translate(50 38) scale(.45)">${ICO.heart}</g><path d="M47.5 46h5M32 44L27 42M68 44L73 42" stroke="#ff4f87" stroke-width="1.5"/>`;
  else if (c.ac === "r") f += '<g fill="#fff" fill-opacity=".15" stroke="#d4a017" stroke-width="1.5"><circle cx="41" cy="46" r="7"/><circle cx="59" cy="46" r="7"/></g><path d="M48 45.5Q50 44 52 45.5M34 45L28 43M66 45L72 43" stroke="#d4a017" stroke-width="1.4" fill="none"/>';

  const defs = `<defs><linearGradient id="${u}s" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff8e1" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a3d5c" stop-opacity=".2"/></linearGradient><filter id="${u}bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".9"/></filter><filter id="${u}p" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale=".38" result="d0"/><feColorMatrix in="d0" type="matrix" values=".86 .1 .04 0 .03  .06 .86 .08 0 .02  .05 .1 .8 0 .02  0 0 0 1 0" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .45  0 0 0 0 .33  0 0 0 0 .25  0 0 0 .07 0" result="g"/><feComposite in="g" in2="d" operator="in" result="gr"/><feMerge><feMergeNode in="d"/><feMergeNode in="gr"/></feMerge></filter><radialGradient id="${u}f" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#b8603f" stop-opacity=".18"/></radialGradient><radialGradient id="${u}b" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ffe3f0"/></radialGradient><linearGradient id="${u}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e1" stop-opacity=".22"/><stop offset="1" stop-color="#4a2f3f" stop-opacity=".2"/></linearGradient></defs>`;
  const shine = pressed || HOOD.has(c.ht || "") ? "" : `<path d="M33 22Q50 13 67 22" stroke="#fff8e1" stroke-opacity=".12" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const bh = HOOD.has(c.ht || "") ? "" : backHair(c, pressed);
  const legs = `<rect x="38" y="102" width="8" height="14" rx="4" fill="${sk}" ${OL}/><rect x="54" y="102" width="8" height="14" rx="4" fill="${sk}" ${OL}/>`;
  const neck = `<rect x="44.5" y="58" width="11" height="14" rx="4" fill="${sk}"/><path d="M44.5 68Q50 72 55.5 68V64H44.5Z" fill="#000" fill-opacity=".1"/>`;
  const head = `<circle cx="26.5" cy="47" r="4.2" fill="${sk}" ${OL}/><circle cx="73.5" cy="47" r="4.2" fill="${sk}" ${OL}/>${faceShape(c.fs, `fill="${sk}" ${OL}`)}${faceShape(c.fs, `fill="url(#${u}f)"`)}`;
  // 40단계: 정면 착용 그림이 있으면 그것으로(가운데 x, 아래 y, 너비) — 머리 그룹 안이라 머리 크기를 따라가요
  // [아래 y, 너비, 높이 비율(1=그림 그대로, 작을수록 납작)]
  const hw = c.ht ? hatWear(c.ht) : "", hf = HAT_FIT[c.ht || ""];
  const hatClip = hw && hf && hf[3] ? (() => { const h = (hf[1] / (WEAR_ASP[hw] || 1)) * hf[2], y0 = hf[0] - h; return `<clipPath id="${u}hc"><rect x="0" y="${(y0 - 1).toFixed(2)}" width="100" height="${(h * hf[3] + 1).toFixed(2)}"/></clipPath>`; })() : "";
  const hat = hw && hf ? hatClip + wearImg(hw, 50 + (HAT_DX[c.ht!] || 0), hf[0], hf[1], hatClip ? ` clip-path="url(#${u}hc)"` : "", hf[2]) : c.ht ? hatSvg(c.ht, u) : "";
  const band = !!c.ht && BAND.has(c.ht);
  // 40단계: 핀은 상점 그림 그대로(머리 옆에 꽂아요)
  const pinU = c.pn ? pinUrl(c.pn) : "";
  const pinAt = (x: number, y: number, z: number) => `<image href="${pinU}" x="${(x - z / 2).toFixed(1)}" y="${(y - z / 2).toFixed(1)}" width="${z}" height="${z}" transform="rotate(-12 ${x} ${y})"/>`;
  const pin = c.pn && !HOOD.has(c.ht || "") ? (pinU ? (pressed ? pinAt(68, 30, 14) : pinAt(band ? 64 : 62, band ? 22 : 12, 17)) : pressed ? I(c.pn, 68, 30, 0.42) : I(c.pn, band ? 64 : 60, band ? 22 : 7, 0.46)) : "";
  // 왕관: 머리 위에 작게 얹어요(이마를 가리지 않게, 살짝 기울여서)
  const cw = crownWear();
  const crown = c.cr && !pressed && !HOOD.has(c.ht || "") ? (cw ? wearImg(cw, 50, band ? 13 : 10, 22) : `<g transform="rotate(-6 50 12)">${I("crown", 39.5, band ? 6 : 1.5, 0.53)}</g>`) : "";
  const aura = o.aura
    ? `<g class="aura">${sparkle(10, 30, 4, "#ffd23f")}${sparkle(90, 22, 3.5, "#ff8fc8")}${sparkle(8, 78, 3, "#8fd3ff")}${sparkle(92, 70, 4, "#ffd23f")}${sparkle(20, 8, 2.5, "#c9a0ff")}${sparkle(84, 100, 2.6, "#ff8fc8")}</g>`
    : "";
  const label = o.label ? ` aria-label="${o.label}"` : ' aria-hidden="true"';
  const du = c.dl ? dollUrl(c.dl) : "";
  // 인형은 캐릭터 오른쪽 아래, 손 옆 바닥에 서 있어요(옷이 가려지지 않게 — 사용자 요청)
const palX = o.pal ? 9 : 17, floor = 119.5 + ld;
  const pic = (slot: "dl" | "pe", v: string, url: string, cx: number) => { const q = palAt(slot, v, cx, floor); return (url ? `href="${url}" ` : "") + `x="${q.x}" y="${q.y}" width="${q.z}" height="${q.z}"`; };
  const doll = du ? `<image ${pic("dl", c.dl!, du, 100 - palX)}/>` : c.dl ? I(c.dl, 84, 104 + ld, 0.62) : "";
  const pu = o.pal && c.pe ? petUrl(c.pe) : "";
  const pal = pu ? `<g class="petwrap" data-act="petpoke" role="button" aria-label="동물 친구"><svg class="pet pic" ${pic("pe", c.pe!, "", palX)} viewBox="0 0 60 60"><image href="${pu}" width="60" height="60"/></svg></g>` : "";
  /** 머리 쪽(뒷머리·얼굴·앞머리·모자·핀·왕관)은 함께 7% 크게 — 귀엽게, 자리는 그대로 */
  const HEAD = `transform="translate(50 ${HEAD_Y}) scale(${HEAD_S}) translate(-50 -${HEAD_Y})"`;
  const pencil = !o.fill && size >= 70;
  const sc = shade(hc, 0.3);
  const strands = pressed || HOOD.has(c.ht || "") ? "" : `<g stroke="${sc}" stroke-opacity=".45" stroke-width=".9" fill="none" stroke-linecap="round"><path d="M38 17Q35 24 33 33"/><path d="M47 14Q45 20 44 27"/><path d="M60 15Q63 21 66 29"/></g>`;
  return (
    `<svg class="av${ou ? " pw" : ""}" viewBox="${V.join(" ")}" ${wh} preserveAspectRatio="xMidYMid meet" role="img"${label}>${defs}<g${pencil ? ` filter="url(#${u}p)"` : ""}>` +
    (o.bg ? `<circle cx="50" cy="64" r="52" fill="url(#${u}b)"/>` : "") +
    aura + wings + (kw ? "" : cape) +
    (bh ? `<g ${HEAD}><g fill="${hc}">${bh}</g><g fill="url(#${u}h)">${bh.replace(/fill="[^"]*"/g, "")}</g></g>` : "") +
    bagBack + (suit ? "" : ld ? legs.replace(/height="14"/g, `height="${14 + ld}"`) : legs) + `<g transform="translate(0 ${ld})">` + (suit ? (c.oi === "o_astro" ? "" : paintedShoes(c, true)) : paintedShoes(c)) + "</g>" +
    `<g ${bt}>${pantsOut || pants}${body}${ou ? "" : bagStrap}${arms}${c.dc && !ou ? I(c.dc, 38, 78, 0.6) : ""}${ou || bagU ? "" : handbag}</g>` +
    `<g transform="translate(0 ${ld})">` + (suit && c.oi === "o_astro" ? "" : shoes(c)) + "</g>" + hood + neck + paintedOt + (kw ? bagPic + cape : "") + (ou && !bagU ? `<g ${bt}>${bagStrap}${handbag}</g>` : "") + pal + doll + (kw ? "" : bagPic) + `<g ${HEAD}>` + head + f +
    `<g fill="${hc}">${frontHair(c, pressed)}</g>${strands}${shine}${hat}${pin}${crown}</g>${capeClasp}` +
    `</g></svg>`
  );
}

/** 썸네일: 그 아이템을 입은 캐릭터를 잘라서 보여 줘요 (모두 1:1 비율) */
export const THUMB_VB: Record<Slot, string> = {
  hs: "12 -6 76 76", hc: "12 -6 76 76",
  ot: "4 56 92 68",
  bl: "24 26 52 52", lp: "28 34 44 44", sd: "26 24 48 48", sp: "24 28 52 52",
  ht: "8 -12 84 84", pn: "30 -6 64 64", ac: "20 20 60 60", cr: "14 -6 72 72",
  bg: "4 56 72 72", dl: "40 60 64 64",
  sh: "22 96 56 28", cp: "0 52 100 72",
  pe: "0 0 60 60", sc: "0 0 100 120",
  fs: "16 14 68 68", ey: "26 22 48 48", mo: "34 41 32 32"
};
