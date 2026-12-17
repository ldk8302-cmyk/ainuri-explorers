/**
 * 공룡 8종 · 공사 차량 4종 그림(SVG)
 * 한 종류씩 특징(뿔·판·돛·긴 목·곤봉 꼬리·날개·둥근 머리)이 또렷하게 보이도록 그렸어요.
 * 몸통 조각은 바깥선 층을 먼저 그리고 그 위에 색을 칠해 한 덩어리로 보이게 해요.
 */
const LINE = "#3d3355";
const sil = (shapes: string, fill: string) =>
  `<g fill="${LINE}" stroke="${LINE}" stroke-width="5" stroke-linejoin="round">${shapes}</g><g fill="${fill}">${shapes}</g>`;
const ol = (d: string, fill: string, w = 2.4) => `<path d="${d}" fill="${fill}" stroke="${LINE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const eye = (x: number, y: number, r = 4.2) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${LINE}" stroke-width="1.6"/><circle cx="${x + r * 0.25}" cy="${y + 0.3}" r="${r * 0.55}" fill="#2b2d42"/><circle cx="${x + r * 0.45}" cy="${y - r * 0.2}" r="${r * 0.2}" fill="#fff"/>`;
const blush = (x: number, y: number) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="2.2" fill="#ff8fab" opacity="0.65"/>`;
const smile = (d: string) => `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="1.8" stroke-linecap="round"/>`;
const ground = `<ellipse cx="60" cy="86" rx="50" ry="3.2" fill="#000" opacity="0.08"/>`;

/** 공룡 그림 */
const DINO_SVG: Record<string, string> = {
  trex: ground +
    sil(`<path d="M44 50 Q22 50 5 67 Q26 65 46 66 Z"/><rect x="33" y="64" width="10" height="16" rx="5"/><rect x="29" y="77" width="16" height="8" rx="4"/>` +
      `<ellipse cx="52" cy="56" rx="20" ry="15"/><path d="M58 46 L66 28 L82 36 L72 58 Z"/><rect x="62" y="16" width="42" height="24" rx="11"/><rect x="66" y="32" width="33" height="12" rx="6"/>` +
      `<ellipse cx="50" cy="64" rx="11" ry="12"/><rect x="44" y="66" width="12" height="18" rx="5"/><rect x="42" y="78" width="21" height="8" rx="4"/><rect x="66" y="50" width="13" height="5.5" rx="2.7" transform="rotate(32 66 50)"/>`, "#7bc96f") +
    `<ellipse cx="58" cy="62" rx="11" ry="8" fill="#d8f3b8"/><circle cx="40" cy="48" r="2.4" fill="#5aa64e"/><circle cx="48" cy="44" r="2" fill="#5aa64e"/><circle cx="32" cy="54" r="1.8" fill="#5aa64e"/>` +
    `<path d="M70 38 L99 38" stroke="${LINE}" stroke-width="1.8" stroke-linecap="round"/><path d="M75 38 l2 3.4 l2 -3.4 M82 38 l2 3.4 l2 -3.4 M89 38 l2 3.4 l2 -3.4" fill="#fff" stroke="${LINE}" stroke-width="1"/>` +
    `<circle cx="100" cy="22" r="1.3" fill="${LINE}"/>` + eye(84, 25) + blush(80, 33),
  tri: ground +
    `<ellipse cx="80" cy="36" rx="21" ry="25" fill="#f7c873" stroke="${LINE}" stroke-width="2.4"/>` +
    `<g fill="#f2a541">${[[63, 24], [70, 16], [79, 13], [88, 15], [95, 21], [99, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join("")}</g>` +
    sil(`<path d="M28 50 Q12 52 4 62 Q18 63 30 60 Z"/><rect x="29" y="58" width="11" height="25" rx="5"/><rect x="62" y="58" width="11" height="25" rx="5"/>` +
      `<ellipse cx="52" cy="52" rx="28" ry="18"/><rect x="40" y="58" width="11" height="26" rx="5"/><rect x="72" y="58" width="11" height="26" rx="5"/><ellipse cx="89" cy="52" rx="16" ry="13"/><path d="M99 48 L113 56 L101 63 Z"/>`, "#f4a259") +
    ol("M86 42 L97 21 L92 44 Z", "#fff8e1") + ol("M80 41 L86 19 L84 43 Z", "#fff8e1") + ol("M103 49 L108 40 L106 51 Z", "#fff8e1", 2) +
    `<ellipse cx="54" cy="60" rx="16" ry="7" fill="#f7c873" opacity="0.8"/>` + eye(91, 49, 3.8) + blush(94, 57) + smile("M101 60 q-4 2 -7 0"),
  steg: ground +
    [[30, 46, 7], [41, 40, 9], [54, 37, 10], [67, 38, 9], [78, 44, 7]].map(([x, y, s]) => ol(`M${x - s * 0.8} ${y + 8} Q${x - s * 0.7} ${y - s * 0.6} ${x} ${y - s * 1.3} Q${x + s * 0.7} ${y - s * 0.6} ${x + s * 0.8} ${y + 8} Z`, "#ff8c61")).join("") +
    ol("M10 47 L4 38 L14 44 Z", "#fff8e1", 2) + ol("M14 46 L12 35 L19 44 Z", "#fff8e1", 2) +
    sil(`<path d="M28 50 Q16 50 8 44 Q12 58 30 62 Z"/><rect x="30" y="58" width="11" height="24" rx="5"/><rect x="64" y="58" width="11" height="24" rx="5"/>` +
      `<ellipse cx="54" cy="54" rx="30" ry="17"/><rect x="40" y="60" width="11" height="25" rx="5"/><rect x="72" y="60" width="11" height="25" rx="5"/><path d="M78 50 L94 55 L92 66 L76 64 Z"/><ellipse cx="96" cy="61" rx="11" ry="7.5"/>`, "#5cb8b2") +
    `<ellipse cx="54" cy="62" rx="20" ry="7" fill="#9ee0d6"/>` + eye(97, 58, 3.4) + blush(100, 64) + smile("M106 63 q-3 2 -6 0"),
  brachio: ground +
    sil(`<path d="M24 58 Q10 62 3 73 Q16 71 26 66 Z"/><rect x="26" y="64" width="11" height="21" rx="5"/><rect x="52" y="60" width="11" height="25" rx="5"/>` +
      `<ellipse cx="46" cy="60" rx="26" ry="15"/><path d="M56 52 Q70 30 78 11 L91 14 Q84 36 70 62 Z"/><ellipse cx="89" cy="12" rx="13" ry="8.5"/>` +
      `<rect x="36" y="64" width="11" height="22" rx="5"/><rect x="62" y="60" width="11" height="26" rx="5"/>`, "#8fa8ff") +
    `<ellipse cx="46" cy="66" rx="17" ry="6" fill="#c3d0ff"/><path d="M74 30 l5 2 M70 40 l5 2 M66 50 l5 2" stroke="#6d86e0" stroke-width="2" stroke-linecap="round"/>` +
    eye(91, 9, 3.4) + blush(94, 15) + smile("M101 15 q-3 2 -6 0"),
  ankylo: ground +
    sil(`<path d="M24 56 Q14 55 10 59 L11 64 Q17 63 26 63 Z"/><ellipse cx="9" cy="61" rx="7.5" ry="6.5"/><rect x="28" y="58" width="11" height="16" rx="4"/><rect x="66" y="58" width="11" height="16" rx="4"/>` +
      `<path d="M20 64 Q22 34 56 31 Q90 34 92 64 Z"/><rect x="38" y="60" width="11" height="18" rx="4"/><rect x="76" y="60" width="11" height="18" rx="4"/><ellipse cx="96" cy="58" rx="12" ry="9"/>`, "#c2a36b") +
    `<g fill="#9c7f48">${[[36, 44], [50, 38], [64, 38], [78, 44], [44, 54], [58, 50], [72, 54], [86, 56], [30, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6"/>`).join("")}</g>` +
    [24, 36, 48, 60, 72, 84].map((x) => ol(`M${x} 64 l3 6 l3 -6 Z`, "#fff8e1", 1.6)).join("") +
    `<circle cx="9" cy="61" r="2.4" fill="#9c7f48"/>` + eye(98, 55, 3.4) + blush(101, 61) + smile("M106 62 q-3 2 -6 0"),
  ptera:
    sil(`<path d="M60 44 L6 28 Q22 44 30 60 L60 52 Z"/><path d="M60 44 L114 28 Q98 44 90 60 L60 52 Z"/><ellipse cx="60" cy="52" rx="9" ry="13"/>` +
      `<ellipse cx="66" cy="34" rx="9" ry="7"/><path d="M70 31 L100 38 L70 39 Z"/><path d="M62 31 L42 20 L64 28 Z"/>`, "#b38cd9") +
    `<path d="M14 32 Q34 44 40 56 M106 32 Q86 44 80 56" fill="none" stroke="#8f66bf" stroke-width="1.8"/><ellipse cx="60" cy="56" rx="5" ry="8" fill="#e3d1f7"/>` +
    `<path d="M55 64 l-2 7 M65 64 l2 7" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round"/>` + eye(68, 33, 3.4) + blush(70, 39),
  spino: ground +
    ol("M34 52 Q38 14 56 9 Q74 12 78 50 Z", "#ffd166") + `<path d="M44 46 L46 22 M54 46 L56 14 M64 46 L65 16 M72 48 L72 28" stroke="#f2a541" stroke-width="2" stroke-linecap="round"/>` +
    sil(`<path d="M36 54 Q16 54 4 66 Q20 67 38 64 Z"/><rect x="36" y="64" width="10" height="17" rx="5"/><rect x="32" y="78" width="16" height="8" rx="4"/>` +
      `<ellipse cx="56" cy="57" rx="24" ry="14"/><path d="M70 50 L80 38 L90 44 L80 60 Z"/><rect x="76" y="34" width="38" height="11" rx="5.5"/><rect x="80" y="42" width="31" height="7" rx="3.5"/>` +
      `<ellipse cx="54" cy="64" rx="11" ry="12"/><rect x="48" y="66" width="12" height="18" rx="5"/><rect x="46" y="78" width="21" height="8" rx="4"/><rect x="74" y="56" width="12" height="5" rx="2.5" transform="rotate(30 74 56)"/>`, "#e07a5f") +
    `<ellipse cx="60" cy="63" rx="12" ry="8" fill="#f6b9a6"/><path d="M84 45 L110 45" stroke="${LINE}" stroke-width="1.6" stroke-linecap="round"/>` + eye(86, 37, 3.6) + blush(84, 44),
  pachy: ground +
    sil(`<path d="M38 52 Q20 50 6 60 Q22 64 40 62 Z"/><rect x="32" y="62" width="10" height="18" rx="5"/><rect x="28" y="77" width="16" height="8" rx="4"/>` +
      `<ellipse cx="50" cy="56" rx="19" ry="15"/><path d="M58 48 L70 30 L84 38 L68 60 Z"/><ellipse cx="81" cy="36" rx="16" ry="12"/><path d="M92 36 L103 42 L92 46 Z"/>` +
      `<ellipse cx="50" cy="64" rx="11" ry="12"/><rect x="44" y="66" width="12" height="18" rx="5"/><rect x="42" y="78" width="21" height="8" rx="4"/><rect x="64" y="52" width="12" height="5" rx="2.5" transform="rotate(30 64 52)"/>`, "#f6bd60") +
    ol("M66 30 Q68 12 82 12 Q96 13 96 30 Q82 25 66 30 Z", "#e0913e") +
    `<g fill="#fff8e1" stroke="${LINE}" stroke-width="1.2">${[[64, 31], [68, 35], [97, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g>` +
    `<ellipse cx="54" cy="62" rx="11" ry="8" fill="#fbe0a8"/>` + eye(86, 34, 3.8) + blush(88, 42) + smile("M99 43 q-4 2 -7 0")
};

/** 공사 차량 그림 */
const wheel = (x: number, y: number, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3d3d4e" stroke="${LINE}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="#c9cbd8"/>`;
const win = (x: number, y: number, w: number, h: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="#bde0fe" stroke="${LINE}" stroke-width="1.8"/><path d="M${x + 3} ${y + h - 3} L${x + w * 0.5} ${y + 3}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.8"/>`;
const VEH_SVG: Record<string, string> = {
  dig: ground +
    `<rect x="8" y="66" width="64" height="17" rx="8.5" fill="#4a4a5a" stroke="${LINE}" stroke-width="2.4"/>` + [18, 30, 42, 54, 63].map((x) => `<circle cx="${x}" cy="74.5" r="4" fill="#8d8fa3"/>`).join("") +
    ol("M60 46 L88 14 L96 20 L70 52 Z", "#ffc93c") + ol("M88 14 L94 12 L110 50 L102 53 Z", "#ffc93c") +
    ol("M100 50 L116 48 Q118 62 106 66 L98 62 Z", "#8d8fa3") + `<path d="M104 66 l2 5 l2 -5 M109 64 l3 4 l1 -5" fill="#fff" stroke="${LINE}" stroke-width="1"/>` +
    `<circle cx="91" cy="16" r="2.6" fill="${LINE}"/><circle cx="66" cy="49" r="2.6" fill="${LINE}"/>` +
    ol("M14 64 L14 44 L38 44 L38 26 L64 26 L66 64 Z", "#ffc93c") + win(42, 30, 18, 15) + `<rect x="16" y="52" width="48" height="5" fill="#2b2d42" opacity="0.8"/>`,
  mix: ground +
    `<rect x="8" y="62" width="104" height="9" rx="3" fill="#6b6b7b" stroke="${LINE}" stroke-width="2"/>` +
    `<path d="M24 62 L30 52 M68 62 L62 52" stroke="${LINE}" stroke-width="3"/>` +
    `<g transform="rotate(-14 48 42)"><ellipse cx="48" cy="42" rx="36" ry="19" fill="#f4f4f6" stroke="${LINE}" stroke-width="2.4"/>` +
    `<path d="M24 26 Q34 42 26 58 M42 23 Q54 42 44 61 M60 23 Q72 42 62 61" fill="none" stroke="#ff8c42" stroke-width="5" stroke-linecap="round"/><ellipse cx="84" cy="42" rx="3" ry="10" fill="#c9cbd8" stroke="${LINE}" stroke-width="1.6"/></g>` +
    ol("M86 64 L86 36 Q86 30 92 30 L106 30 Q112 30 114 38 L116 64 Z", "#ff6b6b") + win(92, 34, 16, 13) +
    wheel(24, 74) + wheel(44, 74) + wheel(98, 74),
  dump: ground +
    `<rect x="8" y="62" width="104" height="8" rx="3" fill="#6b6b7b" stroke="${LINE}" stroke-width="2"/>` +
    `<ellipse cx="14" cy="76" rx="10" ry="6" fill="#a9744f"/><circle cx="6" cy="70" r="3.5" fill="#8a5a3b"/><circle cx="20" cy="72" r="3" fill="#8a5a3b"/>` +
    `<g transform="rotate(-24 16 62)"><path d="M14 60 L78 60 L80 36 L16 32 Z" fill="#4cc9f0" stroke="${LINE}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M18 33 Q32 22 46 30 Q60 22 78 36" fill="#a9744f" stroke="${LINE}" stroke-width="1.6"/><path d="M30 40 L30 56 M46 40 L46 56 M62 40 L62 56" stroke="#2fa6d0" stroke-width="2.4"/></g>` +
    ol("M84 64 L84 36 Q84 30 90 30 L104 30 Q112 30 114 40 L116 64 Z", "#ff9f1c") + win(90, 34, 16, 13) +
    wheel(32, 74) + wheel(50, 74) + wheel(98, 74),
  crane: ground +
    `<path d="M104 9 L104 44" stroke="${LINE}" stroke-width="1.8"/>` + ol("M100 44 L108 44 L106 50 Q104 56 100 54", "none", 2.4) +
    ol("M96 54 L112 54 L112 66 L96 66 Z", "#ff8fab", 2) +
    ol("M34 50 L100 6 L106 12 L42 56 Z", "#ffc93c") + `<path d="M46 46 L52 50 M58 38 L64 42 M70 30 L76 34 M82 22 L88 26 M94 14 L99 17" stroke="${LINE}" stroke-width="1.6"/>` +
    `<rect x="8" y="54" width="80" height="14" rx="4" fill="#ffc93c" stroke="${LINE}" stroke-width="2.4"/><rect x="24" y="44" width="22" height="12" rx="3" fill="#ffc93c" stroke="${LINE}" stroke-width="2.2"/>` +
    `<circle cx="38" cy="52" r="3" fill="${LINE}"/>` +
    ol("M86 68 L86 42 Q86 36 92 36 L104 36 Q110 36 112 44 L114 68 Z", "#e63946") + win(91, 40, 15, 12) +
    wheel(20, 74) + wheel(38, 74) + wheel(60, 74) + wheel(100, 74)
};

export const DINO_KEYS = Object.keys(DINO_SVG);
export const VEH_KEYS = Object.keys(VEH_SVG);
const wrap = (inner: string, size: number, label: string, cls: string) =>
  `<svg class="${cls}" viewBox="0 0 120 90" width="${size}" height="${Math.round(size * 0.75)}" role="img" aria-label="${label}">${inner}</svg>`;
export const dinoArt = (k: string, size = 150, label = "공룡") => wrap(DINO_SVG[k], size, label, "dino");
export const vehArt = (k: string, size = 150, label = "자동차") => wrap(VEH_SVG[k], size, label, "veh");
