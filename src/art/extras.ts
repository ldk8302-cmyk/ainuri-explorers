/**
 * 동물 친구(펫)와 배경 그림. 모두 직접 그린 SVG예요.
 * 펫: 60×60 좌표계(바닥 y≈56) · 배경: 캐릭터와 같은 100×120 좌표계
 */
import { petUrl, sceneUrl } from "./shopPics";
const OL = 'stroke="#0003" stroke-width="1" stroke-linejoin="round"';
let UID = 0;

const eyes = (x1: number, x2: number, y: number, r = 2.4) =>
  `<circle cx="${x1}" cy="${y}" r="${r}" fill="#2b2d42"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#2b2d42"/><circle cx="${x1 + r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.38}" fill="#fff"/><circle cx="${x2 + r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.38}" fill="#fff"/>`;
const blush = (x1: number, x2: number, y: number) => `<ellipse cx="${x1}" cy="${y}" rx="2.6" ry="1.7" fill="#ff8fa3" fill-opacity=".7"/><ellipse cx="${x2}" cy="${y}" rx="2.6" ry="1.7" fill="#ff8fa3" fill-opacity=".7"/>`;
const shadow = `<ellipse cx="30" cy="56" rx="19" ry="3" fill="#000" fill-opacity=".12"/>`;

export const PETS: Record<string, string> = {
  puppy:
    shadow +
    `<path d="M44 40Q54 30 51 24" stroke="#d99a5b" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="34" cy="44" rx="15" ry="11" fill="#f2c38b" ${OL}/>` +
    `<ellipse cx="25" cy="53" rx="4" ry="3" fill="#f2c38b" ${OL}/><ellipse cx="39" cy="53" rx="4" ry="3" fill="#f2c38b" ${OL}/>` +
    `<circle cx="24" cy="27" r="13" fill="#f7d3a5" ${OL}/>` +
    `<ellipse cx="12.5" cy="28" rx="5" ry="9" fill="#b8763f" transform="rotate(18 12.5 28)" ${OL}/><ellipse cx="35.5" cy="28" rx="5" ry="9" fill="#b8763f" transform="rotate(-18 35.5 28)" ${OL}/>` +
    `<ellipse cx="24" cy="33" rx="7" ry="5" fill="#fff4e6"/><ellipse cx="24" cy="30.5" rx="2.6" ry="1.9" fill="#2b2d42"/>` +
    `<path d="M21.5 34.5Q24 37 26.5 34.5" stroke="#2b2d42" stroke-width="1" fill="none"/>` +
    eyes(19, 29, 25) + blush(15, 33, 30) +
    `<path d="M14 38Q24 43 34 38" stroke="#e63946" stroke-width="3" fill="none"/><circle cx="24" cy="41.5" r="2.3" fill="#ffd23f" ${OL}/>`,
  kitty:
    shadow +
    `<path d="M42 50Q56 46 52 30" stroke="#ff9f43" stroke-width="4.5" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="32" cy="45" rx="13" ry="11" fill="#ffb26b" ${OL}/><ellipse cx="32" cy="48" rx="7" ry="6" fill="#fff2e0"/>` +
    `<ellipse cx="26" cy="54" rx="4" ry="2.6" fill="#ffb26b" ${OL}/><ellipse cx="38" cy="54" rx="4" ry="2.6" fill="#ffb26b" ${OL}/>` +
    `<path d="M17 22L19 7L28 15ZM43 22L41 7L32 15Z" fill="#ffb26b" ${OL}/><path d="M19.5 18L20.5 10L25.5 15ZM40.5 18L39.5 10L34.5 15Z" fill="#ffb3d1"/>` +
    `<circle cx="30" cy="26" r="13" fill="#ffb26b" ${OL}/><path d="M24 15Q30 13 36 15M26 18Q30 17 34 18" stroke="#e07f24" stroke-width="1.4" fill="none"/>` +
    eyes(25, 35, 25, 2.5) + blush(21, 39, 30) +
    `<path d="M29 29H31L30 30.4Z" fill="#ff6f91"/><path d="M27.5 31.5Q30 33.5 32.5 31.5" stroke="#2b2d42" stroke-width="1" fill="none"/>` +
    `<path d="M20 29L13 28M20 31L13 32M40 29L47 28M40 31L47 32" stroke="#2b2d42" stroke-opacity=".5" stroke-width=".8"/>`,
  bunny:
    shadow +
    `<ellipse cx="24" cy="10" rx="4.5" ry="12" fill="#fff" ${OL}/><ellipse cx="36" cy="10" rx="4.5" ry="12" fill="#fff" ${OL}/><ellipse cx="24" cy="11" rx="2.2" ry="8.5" fill="#ffb3d1"/><ellipse cx="36" cy="11" rx="2.2" ry="8.5" fill="#ffb3d1"/>` +
    `<circle cx="46" cy="47" r="5" fill="#fff" ${OL}/>` +
    `<ellipse cx="31" cy="45" rx="14" ry="11" fill="#fff" ${OL}/><ellipse cx="25" cy="54" rx="4.5" ry="2.6" fill="#fff" ${OL}/><ellipse cx="37" cy="54" rx="4.5" ry="2.6" fill="#fff" ${OL}/>` +
    `<circle cx="30" cy="28" r="12" fill="#fff" ${OL}/>` +
    eyes(25.5, 34.5, 27, 2.3) + blush(21.5, 38.5, 32) +
    `<path d="M29 30.5H31L30 32Z" fill="#ff6f91"/><path d="M28 33Q30 35 32 33" stroke="#2b2d42" stroke-width="1" fill="none"/>`,
  chick:
    shadow +
    `<path d="M24 52V56M21 56H27M36 52V56M33 56H39" stroke="#ff9f1c" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="30" cy="36" r="17" fill="#ffd23f" ${OL}/><circle cx="30" cy="36" r="17" fill="url(#pch)"/>` +
    `<ellipse cx="14.5" cy="40" rx="4" ry="7" fill="#ffc21a" transform="rotate(20 14.5 40)" ${OL}/><ellipse cx="45.5" cy="40" rx="4" ry="7" fill="#ffc21a" transform="rotate(-20 45.5 40)" ${OL}/>` +
    `<path d="M28 20Q27 13 31 14Q30 17 33 15Q33 19 30 20Z" fill="#ffc21a" ${OL}/>` +
    eyes(24, 36, 31, 2.4) + blush(20, 40, 37) +
    `<path d="M27 35L33 35L30 39.5Z" fill="#ff9f1c" ${OL}/>` +
    `<defs><radialGradient id="pch" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`,
  dragon:
    shadow +
    `<path d="M44 48Q57 50 55 38L51 42" stroke="#43a572" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M20 36Q8 24 12 18Q18 26 24 30Z" fill="#c9a0ff" ${OL}/><path d="M42 36Q54 24 50 18Q44 26 38 30Z" fill="#c9a0ff" ${OL}/>` +
    `<ellipse cx="31" cy="45" rx="13" ry="11" fill="#6dd39a" ${OL}/><ellipse cx="31" cy="48" rx="7.5" ry="7" fill="#fff3c4"/>` +
    `<path d="M28 44.5H34M27.5 48H34.5M28 51.5H34" stroke="#f2c879" stroke-width="1"/>` +
    `<ellipse cx="25" cy="54" rx="4" ry="2.6" fill="#6dd39a" ${OL}/><ellipse cx="37" cy="54" rx="4" ry="2.6" fill="#6dd39a" ${OL}/>` +
    `<path d="M22 16L23 8L27 14ZM38 16L37 8L33 14Z" fill="#ffd23f" ${OL}/>` +
    `<circle cx="30" cy="26" r="12.5" fill="#6dd39a" ${OL}/><ellipse cx="30" cy="31" rx="7" ry="4.6" fill="#8fe3b3"/>` +
    `<circle cx="27.5" cy="30.5" r=".9" fill="#2b2d42"/><circle cx="32.5" cy="30.5" r=".9" fill="#2b2d42"/>` +
    eyes(25, 35, 24, 2.6) + blush(20.5, 39.5, 29) +
    `<path d="M27 34Q30 36 33 34" stroke="#2b2d42" stroke-width="1" fill="none"/>`
};

export function pet(kind: string, size = 64, cls = "") {
  const u = petUrl(kind);
  if (u) return `<svg viewBox="0 0 60 60" width="${size}" height="${size}" class="pet pic ${cls}" aria-hidden="true"><image href="${u}" x="1" y="1" width="58" height="58" preserveAspectRatio="xMidYMax meet"/></svg>`;
  const b = PETS[kind];
  if (!b) return "";
  return `<svg viewBox="0 0 60 60" width="${size}" height="${size}" class="pet ${cls}" aria-hidden="true">${b}</svg>`;
}

/** 배경: [그림, 이름] */
export function sceneBody(kind: string): string {
  const u = "sc" + ++UID;
  const sky = (a: string, b: string) => `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="-20" y="-20" width="140" height="160" fill="url(#${u})"/>`;
  const cloud = (x: number, y: number, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" fill-opacity=".9"><circle cx="0" cy="0" r="6"/><circle cx="7" cy="-3" r="7"/><circle cx="14" cy="0" r="6"/><rect x="0" y="0" width="14" height="5" rx="2.5"/></g>`;
  const tree = (x: number, y: number, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2.5" y="0" width="5" height="14" rx="2" fill="#a0673c"/><circle cx="0" cy="-6" r="10" fill="#4cbf6e"/><circle cx="-5" cy="-2" r="6" fill="#43a560"/><circle cx="4" cy="-10" r="4" fill="#7ad68f"/></g>`;
  const star = (x: number, y: number, r: number, c = "#fff6b8") => `<path d="M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z" fill="${c}"/>`;
  switch (kind) {
    case "forest":
      return sky("#bfe9ff", "#fff6fb") + `<circle cx="82" cy="18" r="9" fill="#ffd23f"/><circle cx="82" cy="18" r="13" fill="#ffd23f" fill-opacity=".25"/>` + cloud(8, 16, 0.9) + cloud(52, 10, 0.7) +
        `<path d="M-20 92Q20 70 55 88Q85 72 120 90V140H-20Z" fill="#9be37a"/><path d="M-20 104Q30 90 70 104Q95 96 120 104V140H-20Z" fill="#6fcf62"/>` +
        tree(10, 78, 1.1) + tree(90, 80, 1.2) + tree(78, 88, 0.8) +
        `<g fill="#ff8fb8"><circle cx="20" cy="110" r="2.2"/><circle cx="80" cy="114" r="2.2"/><circle cx="30" cy="116" r="1.8"/></g><g fill="#ffd23f"><circle cx="70" cy="108" r="1.8"/><circle cx="12" cy="116" r="1.6"/></g>`;
    case "sea":
      return sky("#8fd3ff", "#e6f7ff") + `<circle cx="18" cy="20" r="9" fill="#ffd23f"/>` + cloud(60, 14, 0.8) +
        `<rect x="-20" y="70" width="140" height="34" fill="#4cc9f0"/><rect x="-20" y="70" width="140" height="6" fill="#8fe0ff"/>` +
        `<path d="M-10 82q6-4 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0" stroke="#fff" stroke-opacity=".7" stroke-width="1.5" fill="none"/><path d="M-4 94q6-4 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" fill="none"/>` +
        `<path d="M-20 102Q50 96 120 102V140H-20Z" fill="#ffe6a8"/>` +
        `<path d="M82 112l4-5 4 5z" fill="#ff8fb8"/><circle cx="16" cy="113" r="2.6" fill="#fff" stroke="#f2c879"/><path d="M76 60l5 -3 5 3" stroke="#4a4e69" stroke-width="1.2" fill="none"/>`;
    case "space":
      return sky("#1b1f4b", "#4a3f8f") +
        star(12, 14, 2.6) + star(30, 40, 1.6) + star(88, 50, 2.2) + star(70, 10, 1.4) + star(8, 70, 1.8) + star(92, 86, 1.6) + star(50, 6, 1.8) +
        `<g fill="#fff" fill-opacity=".8"><circle cx="20" cy="56" r=".8"/><circle cx="62" cy="30" r=".8"/><circle cx="80" cy="72" r=".8"/><circle cx="40" cy="18" r=".8"/></g>` +
        `<circle cx="80" cy="24" r="10" fill="#ff9ec7"/><ellipse cx="80" cy="24" rx="17" ry="4" fill="none" stroke="#ffd23f" stroke-width="2" transform="rotate(-18 80 24)"/>` +
        `<path d="M-20 104Q50 94 120 104V140H-20Z" fill="#b7b9c9"/><g fill="#9a9db3"><ellipse cx="22" cy="112" rx="5" ry="2"/><ellipse cx="74" cy="110" rx="4" ry="1.6"/></g>`;
    case "class":
      return `<rect x="-20" y="-20" width="140" height="160" fill="#fff4dc"/>` +
        `<rect x="10" y="12" width="56" height="34" rx="3" fill="#2f6f4f" stroke="#a0673c" stroke-width="3"/>` +
        `<path d="M18 22l3 3 6-7M34 20h10M34 26h14M18 36q6-6 12 0t12 0" stroke="#fff" stroke-opacity=".8" stroke-width="1.4" fill="none"/>` + star(56, 22, 3.5, "#ffd23f") +
        `<rect x="74" y="14" width="22" height="26" rx="2" fill="#bfe9ff" stroke="#fff" stroke-width="3"/><path d="M85 14V40M74 27H96" stroke="#fff" stroke-width="2"/>` + cloud(78, 22, 0.35) +
        `<rect x="-20" y="98" width="140" height="42" fill="#e0b07a"/><path d="M-20 106H120M-20 114H120" stroke="#c99560" stroke-width="1"/><path d="M10 98V106M40 106V114M70 98V106M25 114V122M90 106V114" stroke="#c99560" stroke-width="1"/>` +
        `<g fill="#ff8fb8"><circle cx="84" cy="60" r="3"/></g><path d="M84 63V72" stroke="#52b788" stroke-width="1.4"/><rect x="79" y="72" width="10" height="8" rx="2" fill="#ff9f43"/>`;
    case "snow":
      return sky("#9fc6ee", "#eaf4ff") + `<path d="M-20 96Q30 84 60 94Q90 86 120 96V140H-20Z" fill="#fff"/><path d="M-20 110Q50 102 120 110V140H-20Z" fill="#eef5ff"/>` +
        `<g transform="translate(14 64)"><path d="M0 22L12 4L24 22Z" fill="#2f8f5b"/><path d="M2 32L12 12L22 32Z" fill="#2f8f5b"/><rect x="10" y="32" width="4" height="6" fill="#8a5a32"/><circle cx="12" cy="3" r="2" fill="#ffd23f"/><g fill="#e63946"><circle cx="8" cy="18" r="1.4"/><circle cx="16" cy="26" r="1.4"/></g><path d="M3 22L12 6L21 22M4 32L12 14L20 32" stroke="#fff" stroke-width="1" fill="none" stroke-dasharray="2 3"/></g>` +
        `<g transform="translate(78 78)"><circle cx="0" cy="12" r="9" fill="#fff" stroke="#cfd8e6"/><circle cx="0" cy="0" r="6.5" fill="#fff" stroke="#cfd8e6"/><circle cx="-2" cy="-1" r=".9" fill="#333"/><circle cx="2" cy="-1" r=".9" fill="#333"/><path d="M0 1l4 1.2-4 .8z" fill="#ff9f1c"/><path d="M-6 5H6" stroke="#e63946" stroke-width="2"/></g>` +
        `<g fill="#fff">${[[8, 10], [30, 22], [52, 8], [70, 30], [90, 14], [40, 44], [86, 52], [20, 40], [60, 60], [6, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join("")}</g>`;
    case "castle":
      return sky("#ffd6ea", "#fff6fb") + cloud(4, 20, 0.8) + cloud(70, 12, 0.7) +
        `<g fill="#e7d6ff" stroke="#c9a0ff" stroke-width="1"><rect x="6" y="46" width="14" height="56"/><rect x="80" y="46" width="14" height="56"/><rect x="18" y="62" width="64" height="40"/></g>` +
        `<path d="M4 47L13 30L22 47ZM78 47L87 30L96 47Z" fill="#ff8fc8"/><path d="M13 30V24M87 30V24" stroke="#c9a0ff" stroke-width="1"/><path d="M13 24l5 2-5 2zM87 24l5 2-5 2z" fill="#ffd23f"/>` +
        `<path d="M42 102V86Q50 78 58 86V102Z" fill="#c9a0ff"/><g fill="#fff6b8"><rect x="10" y="56" width="5" height="7" rx="2.5"/><rect x="85" y="56" width="5" height="7" rx="2.5"/></g>` +
        `<path d="M-20 100Q50 94 120 100V140H-20Z" fill="#b8ecb0"/>` + star(30, 18, 2.4, "#fff") + star(60, 30, 1.8, "#fff");
  }
  return "";
}

export function scene(kind: string, cls = "scene") {
  const u = sceneUrl(kind);
  if (u) return `<svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice" class="${cls} pic" aria-hidden="true"><image href="${u}" x="-10" y="0" width="120" height="120" preserveAspectRatio="xMidYMid slice"/></svg>`;
  const b = sceneBody(kind);
  return b ? `<svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice" class="${cls}" aria-hidden="true">${b}</svg>` : "";
}
