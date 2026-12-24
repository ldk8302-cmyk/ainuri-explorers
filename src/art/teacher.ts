/** 선생님 얼굴 액자 — 얼굴·머리·옷깃만 그려서 동그란 액자 안에 딱 맞춰요(밖으로 절대 나오지 않아요) */
type T = { hair: string; hi: string; lo: string; sk: string; sh: string; bg: [string, string]; rim: string; rimIn: string; top: string; topLo: string; eye: string; lip: string; back: string; front: string; strands: string; pin: string };
const LOOK: T[] = [
  { // 소미 선생님: 어깨에 닿는 단발, 옆으로 넘긴 앞머리, 민트 블라우스
    hair: "#6a4230", hi: "#a87455", lo: "#4b2c20", sk: "#ffe9d9", sh: "#f6c3a8", bg: ["#fffdf4", "#c9f1e4"], rim: "#63c9ae", rimIn: "#ffffff", top: "#8fdcc6", topLo: "#5fbda3", eye: "#6b4028", lip: "#ee7d8a",
    back: "M50 11C29 10 20 26 20 45C20 60 17 70 20 78C26 84 36 82 40 76H60C64 82 74 84 80 78C83 70 80 60 80 45C80 26 71 10 50 11Z",
    front: "M50 12.5C33 12 24 24 23.5 40C23 54 23.5 66 26.5 74C31 70 31.5 60 30.5 50C31 43 34 37.5 39 33.5C46 36 56 35 62 29C64.5 35 68.5 40 69.5 50C68.5 60 69 70 73.5 74C76.5 66 77 54 76.5 40C76 24 67 12 50 12.5Z",
    strands: "M61 28C55 33.5 47 35 40 33M36 21C31 26 28 34 27.5 43M66 21C71 27 73 35 73 44M27 56C27 62 27.5 66 28 69M73 56C73 62 72.5 66 72 69",
    pin: '<g transform="translate(70 30) rotate(18)"><path d="M0-5L1.5-1.6 5-1.4 2.3.9 3.2 4.4 0 2.4-3.2 4.4-2.3.9-5-1.4-1.5-1.6Z" fill="#ffd55e" stroke="#c98f2b" stroke-width=".7" stroke-linejoin="round"/></g>'
  },
  { // 향경 선생님: 굵은 웨이브 긴 머리, 가운데 가르마, 라벤더 가디건
    hair: "#8a5238", hi: "#c98c66", lo: "#643826", sk: "#ffeee2", sh: "#f7c7b0", bg: ["#fffaf6", "#e2d3ff"], rim: "#ab8bea", rimIn: "#ffffff", top: "#cdb4fb", topLo: "#a283e0", eye: "#7a4a30", lip: "#e9728c",
    back: "M50 11C30 10 20 25 20 43C20 52 14 57 15 66C16 73 11 78 13 88C15 97 24 99 32 98H68C76 99 85 97 87 88C89 78 84 73 85 66C86 57 80 52 80 43C80 25 70 10 50 11Z",
    front: "M50 13C33 12 24 24 23.5 40C23 50 18 57 19.5 66C20.5 73 17 78 20 86C28 82 25.5 74 28 68C31 61 29.5 55 30.5 48C32 38 42 32 49 22C56 32 68 38 69.5 48C70.5 55 69 61 72 68C74.5 74 72 82 80 86C83 78 79.5 73 80.5 66C82 57 77 50 76.5 40C76 24 67 12 50 13Z",
    strands: "M48 20C41 27 33 32 28 41M52 20C59 27 67 32 72 41M25 52C22 59 24 64 23 71M75 52C78 59 76 64 77 71",
    pin: '<g transform="translate(29.5 33) rotate(-24)"><path d="M0 0C-5-5-8-3-7 0-8 3-5 5 0 0C5-5 8-3 7 0 8 3 5 5 0 0Z" fill="#ff9fc4" stroke="#d2608f" stroke-width=".7"/><circle r="1.5" fill="#ff7bab" stroke="#d2608f" stroke-width=".6"/></g>'
  }
];
let N = 0;
export function teacherPic(t: number, size = 52, label = ""): string {
  const i = t === 1 ? 1 : 0, c = LOOK[i], u = "tp" + ++N, ink = "#6b4436";
  const eye = (x: number, s: 1 | -1) =>
    `<g transform="translate(${x} 51.5) scale(${s} 1)"><ellipse rx="4.5" ry="5.2" fill="#fff"/><ellipse cy=".3" rx="3.8" ry="4.7" fill="${c.eye}"/><ellipse cy="1.9" rx="2.7" ry="2.7" fill="#c58a5e" fill-opacity=".6"/><ellipse cy="-.1" rx="1.9" ry="2.5" fill="#2f1b14"/>` +
    `<path d="M-4.9-1.6C-3.6-6.2 2.9-6.7 5.3-1.6L7.1-2.9M4.4-3.8L6-5.6" fill="none" stroke="#43281d" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></g>` +
    `<circle cx="${x + 1.4}" cy="49.3" r="1.55" fill="#fff"/><circle cx="${x - 1.4}" cy="53.6" r=".8" fill="#fff" fill-opacity=".9"/>`;
  return `<svg class="tpic" viewBox="0 0 100 100" width="${size}" height="${size}" overflow="hidden" role="img"${label ? ` aria-label="${label}"` : ' aria-hidden="true"'}><defs>` +
    `<clipPath id="${u}c"><circle cx="50" cy="50" r="45"/></clipPath><radialGradient id="${u}b" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="${c.bg[0]}"/><stop offset="1" stop-color="${c.bg[1]}"/></radialGradient>` +
    `<linearGradient id="${u}h" x1=".3" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${c.hi}"/><stop offset=".45" stop-color="${c.hair}"/><stop offset="1" stop-color="${c.lo}"/></linearGradient>` +
    `<radialGradient id="${u}k"><stop offset="0" stop-color="#ff8f9f" stop-opacity=".55"/><stop offset="1" stop-color="#ff8f9f" stop-opacity="0"/></radialGradient></defs>` +
    `<circle cx="50" cy="50" r="49" fill="${c.rim}"/><circle cx="50" cy="50" r="46.4" fill="${c.rimIn}"/><g clip-path="url(#${u}c)"><rect width="100" height="100" fill="url(#${u}b)"/><g transform="translate(50 50) scale(1.1) translate(-50 -48.5)">` +
    `<path d="${c.back}" fill="${c.lo}"/>` +
    // 목 · 어깨 · 옷깃
    `<path d="M43 68V80Q50 88 57 80V68Z" fill="${c.sk}"/><path d="M43 72Q50 80 57 72V76Q50 83 43 76Z" fill="${c.sh}" fill-opacity=".75"/>` +
    `<path d="M14 102C15 88 28 83 42 79.5Q50 88 58 79.5C72 83 85 88 86 102Z" fill="${c.top}" stroke="${ink}" stroke-width="1"/>` +
    (i ? `<path d="M42 79.5Q50 88 58 79.5L62 102H38Z" fill="#fffaf5"/><path d="M42 79.5Q39 90 39 102M58 79.5Q61 90 61 102" fill="none" stroke="${c.topLo}" stroke-width="1.6"/><path d="M43 81Q50 90 57 81" fill="none" stroke="#e9c46a" stroke-width=".7"/><circle cx="50" cy="86" r="1.3" fill="#ffd55e"/>`
      : `<path d="M42 79.5Q43 88 50 88Q57 88 58 79.5L64 83Q62 94 50 90Q38 94 36 83Z" fill="#fff" stroke="${c.topLo}" stroke-width=".8" stroke-linejoin="round"/>`) +
    // 얼굴
    `<path d="M50 24C36 24 29.5 34 29.5 48C29.5 60 38 72.5 50 74.5C62 72.5 70.5 60 70.5 48C70.5 34 64 24 50 24Z" fill="${c.sk}" stroke="${ink}" stroke-opacity=".55" stroke-width=".9"/>` +
    `<circle cx="36.5" cy="59.5" r="6.2" fill="url(#${u}k)"/><circle cx="63.5" cy="59.5" r="6.2" fill="url(#${u}k)"/>` +
    eye(40.5, -1) + eye(59.5, 1) +
    `<path d="M35 43.2Q39.5 40.4 44.5 42.4M65 43.2Q60.5 40.4 55.5 42.4" fill="none" stroke="${c.hair}" stroke-width="1.25" stroke-linecap="round"/>` +
    `<path d="M49.2 58.6Q50.2 59.5 51.2 58.6" fill="none" stroke="#dc9279" stroke-width=".95" stroke-linecap="round"/>` +
    `<path d="M45.2 63.6Q50 65 54.8 63.6Q53.4 68.4 50 68.4Q46.6 68.4 45.2 63.6Z" fill="${c.lip}" stroke="#c4566a" stroke-width=".7" stroke-linejoin="round"/><path d="M46.8 64.3Q50 65.3 53.2 64.3L52.6 65.5Q50 66.2 47.4 65.5Z" fill="#fff"/>` +
    // 앞머리
    `<path d="${c.front}" fill="url(#${u}h)" stroke="${c.lo}" stroke-width=".9" stroke-linejoin="round"/><path d="${c.strands}" fill="none" stroke="${c.lo}" stroke-opacity=".45" stroke-width=".8" stroke-linecap="round"/>` +
    `<path d="M33 25Q41 17.5 51 17.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/>${c.pin}</g></g></svg>`;
}
