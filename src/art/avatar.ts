import { ICO } from "./icons";
import type { Look, Slot } from "../data/items";

let UID = 0;
const OL = 'stroke="#0003" stroke-width="1" stroke-linejoin="round"';
const I = (k: string | undefined, x: number, y: number, s: number) =>
  k && ICO[k] ? `<g transform="translate(${x} ${y}) scale(${s})" stroke="#0002" stroke-width="1" stroke-linejoin="round">${ICO[k]}</g>` : "";

/** 모자 위치 [x, y, 크기] */
const HAT: Record<string, [number, number, number]> = {
  cap: [26, -8, 1.2], tophat: [28, -12, 1.1], strawhat: [27, -9, 1.15], gradcap: [28, 2, 1.1]
};

export interface AvOpt {
  size?: number;     // 가로 픽셀
  slim?: boolean;    // 선생님처럼 날씬하게
  vb?: string;       // 잘라 보기(썸네일)
  fill?: boolean;    // width/height 100%
  bg?: boolean;      // 동그란 배경
  label?: string;
}

function backHair(c: Look) {
  return ({
    long: `<path d="M23 46Q19 10 50 10Q81 10 77 46L83 100Q50 109 17 100Z" ${OL}/>`,
    bob: `<path d="M24 48Q20 12 50 11Q80 12 76 48L79 68Q50 75 21 68Z" ${OL}/>`,
    pig: `<ellipse cx="19" cy="64" rx="8.5" ry="16" ${OL}/><ellipse cx="81" cy="64" rx="8.5" ry="16" ${OL}/><circle cx="21" cy="49" r="3.5" fill="#ff5c9a"/><circle cx="79" cy="49" r="3.5" fill="#ff5c9a"/>`,
    bun: `<circle cx="50" cy="9" r="11.5" ${OL}/>`,
    pony: `<path d="M70 32Q97 30 91 70Q87 93 77 84Q85 62 70 50Z" ${OL}/>`,
    curly: `<g ${OL}><circle cx="25" cy="42" r="12"/><circle cx="75" cy="42" r="12"/><circle cx="31" cy="24" r="12"/><circle cx="69" cy="24" r="12"/><circle cx="50" cy="16" r="13"/><circle cx="23" cy="58" r="9"/><circle cx="77" cy="58" r="9"/></g>`
  } as Record<string, string>)[c.hs] || "";
}

function frontHair(c: Look) {
  if (c.hs === "spike") return `<path d="M25 46L27 14L37 26L43 6L50 24L57 6L63 26L73 14L75 46Q69 28 50 27Q31 28 25 46Z" ${OL}/>`;
  if (c.hs === "short") return `<path d="M25 44Q22 11 50 11Q78 11 75 44Q72 30 64 27Q55 22 46 28Q36 25 29 32Q26 37 25 44Z" ${OL}/>`;
  return `<path d="M25 46Q21 11 50 11Q79 11 75 46Q70 27 58 24Q46 31 34 27Q27 32 25 46Z" ${OL}/>`;
}

function shoes(c: Look) {
  const col = c.sh;
  if (!col) return "";
  if (c.st === "boot")
    return [38, 62].map((x) => `<path d="M${x - 5} 104H${x + 5}V114Q${x + 11} 114 ${x + 10} 119H${x - 6}Q${x - 7} 113 ${x - 5} 112Z" fill="${col}" ${OL}/><rect x="${x - 5}" y="104" width="10" height="3" rx="1.5" fill="#fff" fill-opacity=".45"/>`).join("");
  if (c.st === "shoe")
    return [38, 62].map((x) => `<ellipse cx="${x}" cy="116" rx="7.5" ry="4" fill="${col}" ${OL}/><path d="M${x - 5} 113.5Q${x} 110 ${x + 5} 113.5" stroke="${col}" stroke-width="2" fill="none"/><circle cx="${x}" cy="112.3" r="1.8" fill="#fff" fill-opacity=".85"/><ellipse cx="${x - 2.5}" cy="114.8" rx="2.5" ry="1" fill="#fff" fill-opacity=".5"/>`).join("");
  return [38, 62].map((x) => `<ellipse cx="${x}" cy="116" rx="9" ry="4.6" fill="${col}" ${OL}/><path d="M${x - 9} 117.5Q${x} 121 ${x + 9} 117.5" stroke="#fff" stroke-width="1.8" fill="none"/><path d="M${x - 3} 112.5L${x + 1} 114M${x - 1} 112L${x + 3} 113.5" stroke="${col === "#ffffff" ? "#9aa" : "#fff"}" stroke-width="1"/><ellipse cx="${x - 3}" cy="114.6" rx="3.5" ry="1.2" fill="#fff" fill-opacity=".5"/>`).join("");
}

/** 캐릭터 SVG */
export function av(c: Look, o: AvOpt = {}): string {
  const u = "a" + ++UID;
  const hc = c.hc, sk = c.sk;
  const V = (o.vb || "0 0 100 120").split(" ").map(Number);
  const size = o.size || 120;
  const wh = o.fill ? 'width="100%" height="100%"' : `width="${size}" height="${Math.round((size * V[3]) / V[2])}"`;
  const sleeve = c.ot === "hoodie" || c.ot === "sport" ? 26 : c.ot === "tee" ? 11 : 8;
  const bd = ({
    tee: "M32 70Q50 63 68 70L71 105H29Z", sport: "M32 70Q50 63 68 70L71 105H29Z", hoodie: "M32 70Q50 63 68 70L71.5 107H28.5Z",
    dress: "M33 69Q50 63 67 69L84 114H16Z", gown: "M33 69Q50 63 67 69L91 114H9Z"
  } as Record<string, string>)[c.ot] || "M32 70Q50 63 68 70L72 112H28Z";

  let body = `<path d="${bd}" fill="${c.oc}" ${OL}/><path d="${bd}" fill="url(#${u}s)"/>`;
  const pants = c.ot === "tee" || c.ot === "sport" || c.ot === "hoodie" ? `<path d="M31 101H69L68.5 112H52.5L50 106.5L47.5 112H31.5Z" fill="${c.ot === "sport" ? c.oc : "#3d4f86"}" ${OL}/><path d="M31 101H69L68.5 112H52.5L50 106.5L47.5 112H31.5Z" fill="url(#${u}s)"/>` : "";
  if (c.ot === "sport") body += '<path d="M50 66V105" stroke="#fff" stroke-width="3" stroke-opacity=".85"/><path d="M33 76L35 105M67 76L65 105" stroke="#fff" stroke-width="2" stroke-opacity=".6"/>';
  if (c.ot === "hoodie") body += '<path d="M37 67Q50 82 63 67" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".9"/><path d="M45 76V88M55 76V88" stroke="#fff" stroke-width="1.6"/><rect x="38" y="92" width="24" height="9" rx="4" fill="#000" fill-opacity=".1"/>';
  if (c.ot === "tee") body += '<path d="M42 67Q50 77 58 67Z" fill="#000" fill-opacity=".16"/>';
  if (c.ot === "dress") body += '<path d="M35 79Q50 85 65 79" stroke="#fff" stroke-width="3" stroke-opacity=".7" fill="none"/><path d="M26 106Q50 112 74 106" stroke="#fff" stroke-width="2" stroke-opacity=".5" fill="none" stroke-dasharray="3 3"/>';
  if (c.ot === "gown") body += '<path d="M35 79Q50 86 65 79" stroke="#fff" stroke-width="3.5" stroke-opacity=".8" fill="none"/><path d="M18 105Q50 114 82 105" stroke="#fff" stroke-width="2.5" stroke-opacity=".6" fill="none"/><circle cx="50" cy="82" r="2.6" fill="#fff" fill-opacity=".9"/><path d="M22 98Q30 94 36 100M78 98Q70 94 64 100" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" fill="none"/>';
  const bt = o.slim ? 'transform="translate(50 0) scale(.8 1) translate(-50 0)"' : "";
  const sx = sleeve * 0.1;
  const arms =
    `<path d="M34 75Q29 88 31 100M66 75Q71 88 69 100" stroke="${sk}" stroke-width="7" stroke-linecap="round" fill="none"/>` +
    `<path d="M34 75L${33 - sx} ${75 + sleeve}M66 75L${67 + sx} ${75 + sleeve}" stroke="${c.oc}" stroke-width="9" stroke-linecap="round" fill="none"/>` +
    `<path d="M34 75L${33 - sx} ${75 + sleeve}M66 75L${67 + sx} ${75 + sleeve}" stroke="url(#${u}s)" stroke-width="9" stroke-linecap="round" fill="none"/>` +
    `<circle cx="31" cy="101" r="4.2" fill="${sk}" ${OL}/><circle cx="69" cy="101" r="4.2" fill="${sk}" ${OL}/>`;

  // 얼굴
  let f = `<ellipse cx="41" cy="46" rx="3.4" ry="4.3" fill="#2b2d42"/><ellipse cx="59" cy="46" rx="3.4" ry="4.3" fill="#2b2d42"/><circle cx="42.4" cy="44.3" r="1.5" fill="#fff"/><circle cx="60.4" cy="44.3" r="1.5" fill="#fff"/><circle cx="39.8" cy="47.9" r=".75" fill="#fff" fill-opacity=".75"/><circle cx="57.8" cy="47.9" r=".75" fill="#fff" fill-opacity=".75"/>`;
  f += `<path d="M36 38.5Q41 35.5 46 38M54 38Q59 35.5 64 38.5" stroke="${hc}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M49 51Q50 52.5 51 51" stroke="#c98a70" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  f += `<ellipse cx="34.5" cy="53" rx="4.4" ry="3.4" fill="#ff8fa3" fill-opacity="${c.bl ? 0.75 : 0.3}"/><ellipse cx="65.5" cy="53" rx="4.4" ry="3.4" fill="#ff8fa3" fill-opacity="${c.bl ? 0.75 : 0.3}"/>`;
  if (c.sd) f += `<ellipse cx="41" cy="41.5" rx="6.5" ry="3" fill="${c.sd}" fill-opacity=".75"/><ellipse cx="59" cy="41.5" rx="6.5" ry="3" fill="${c.sd}" fill-opacity=".75"/>`;
  if (c.sp) f += `<path d="M31 56l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1zM69 56l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z" fill="#ffd23f"/><circle cx="36" cy="57" r=".9" fill="#fff"/><circle cx="64" cy="57" r=".9" fill="#fff"/>`;
  f += c.lp
    ? `<path d="M44.5 56Q50 61.5 55.5 56Q50 58 44.5 56Z" fill="#e63965" stroke="#e63965" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="48" cy="57.4" rx="1.4" ry=".6" fill="#fff" fill-opacity=".6"/>`
    : `<path d="M44 56Q50 62.5 56 56" stroke="#c0605a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if (c.ac === "g") f += '<g fill="#bfe9ff" fill-opacity=".25" stroke="#4a4e69" stroke-width="1.8"><circle cx="41" cy="46" r="7.5"/><circle cx="59" cy="46" r="7.5"/></g><path d="M48.5 46h3M33.5 45L28 43M66.5 45L72 43" stroke="#4a4e69" stroke-width="1.6"/>';
  if (c.ac === "s") f += '<path d="M32 41H49V48Q49 54 41 54Q32 54 32 48ZM51 41H68V48Q68 54 59 54Q51 54 51 48Z" fill="#23243a"/><path d="M49 43H51M32 42L27 41M68 42L73 41" stroke="#23243a" stroke-width="2"/><path d="M35 43L39 43M54 43L58 43" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>';
  if (c.ac === "h") f += `<g transform="translate(32 38) scale(.45)">${ICO.heart}</g><g transform="translate(50 38) scale(.45)">${ICO.heart}</g><path d="M47.5 46h5M32 44L27 42M68 44L73 42" stroke="#ff4f87" stroke-width="1.5"/>`;

  const defs = `<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient><radialGradient id="${u}f" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#b8603f" stop-opacity=".18"/></radialGradient><radialGradient id="${u}b" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ffe3f0"/></radialGradient><linearGradient id="${u}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient></defs>`;
  const shine = `<path d="M33 22Q50 13 67 22" stroke="#fff" stroke-opacity=".32" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  const bh = backHair(c);
  const cape = c.cp ? `<path d="M31 68L10 114Q50 122 90 114L69 68Z" fill="${c.cp}" ${OL}/><path d="M31 68L10 114Q50 122 90 114L69 68Z" fill="url(#${u}s)"/><path d="M31 68Q50 76 69 68" stroke="#ffd23f" stroke-width="2.5" fill="none"/>` : "";
  const legs = `<rect x="38" y="102" width="8" height="14" rx="4" fill="${sk}" ${OL}/><rect x="54" y="102" width="8" height="14" rx="4" fill="${sk}" ${OL}/>`;
  const neck = `<rect x="44.5" y="58" width="11" height="14" rx="4" fill="${sk}"/><path d="M44.5 68Q50 72 55.5 68V64H44.5Z" fill="#000" fill-opacity=".1"/>`;
  const head = `<circle cx="26.5" cy="47" r="4.2" fill="${sk}" ${OL}/><circle cx="73.5" cy="47" r="4.2" fill="${sk}" ${OL}/><ellipse cx="50" cy="44" rx="23.5" ry="22" fill="${sk}" ${OL}/><ellipse cx="50" cy="44" rx="23.5" ry="22" fill="url(#${u}f)"/>`;
  const hat = c.ht && HAT[c.ht] ? I(c.ht, ...HAT[c.ht]) : "";
  const label = o.label ? ` aria-label="${o.label}"` : ' aria-hidden="true"';
  return (
    `<svg viewBox="${V.join(" ")}" ${wh} preserveAspectRatio="xMidYMid meet" role="img"${label}>${defs}` +
    (o.bg ? `<circle cx="50" cy="64" r="52" fill="url(#${u}b)"/>` : "") +
    (bh ? `<g fill="${hc}">${bh}</g><g fill="url(#${u}h)">${bh.replace(/fill="[^"]*"/g, "")}</g>` : "") +
    cape + legs +
    `<g ${bt}>${pants}${body}${arms}${c.dc ? I(c.dc, 38, 78, 0.6) : ""}</g>` +
    shoes(c) + neck + head + f +
    `<g fill="${hc}">${frontHair(c)}</g>${shine}${hat}` +
    (c.pn ? I(c.pn, 58, 6, 0.5) : "") +
    (c.cr ? I("crown", 31, c.ht ? -16 : 0, 0.9) : "") +
    (c.bg ? I(c.bg, 4, 84, 0.62) : "") +
    (c.dl ? I(c.dl, 66, 80, 0.78) : "") +
    `</svg>`
  );
}

/** 썸네일: 그 아이템을 입은 캐릭터를 잘라서 보여 줘요 (모두 1:1 비율) */
export const THUMB_VB: Record<Slot, string> = {
  hs: "12 -6 76 76", hc: "12 -6 76 76",
  ot: "8 60 84 64",
  bl: "24 26 52 52", lp: "28 34 44 44", sd: "26 24 48 48", sp: "24 28 52 52",
  ht: "12 -16 76 76", pn: "24 -4 64 64", ac: "20 20 60 60", cr: "14 -6 72 72",
  bg: "-4 56 64 64", dl: "40 56 64 64",
  sh: "22 96 56 28", cp: "0 52 100 72"
};
