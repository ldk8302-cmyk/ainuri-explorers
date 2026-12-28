/**
 * 수학 그림(65단계): 10칸 틀 · 숫자 띠 · 숫자표 · 숨은 구슬 · 도형 · 쌓기나무 · 입체도형 · 수 모형 · 규칙 그림
 * - 모두 코드로 그려서 그림과 답이 늘 똑같아요(그림 속 수를 세면 바로 정답이에요).
 * - 색만으로 푸는 문제가 되지 않게, 색을 묻는 규칙 문제 말고는 모양·글자로도 알 수 있게 그려요.
 */
import { INK } from "./scene";

const F = 'font-family="Jua,sans-serif"';
const S3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const S2 = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
/** 문제 그림 하나(vb: 폭·높이, w: 화면에 놓을 폭) */
export const pic = (W: number, H: number, w: number, inner: string, label = "", cls = "mart") =>
  `<svg class="${cls}" viewBox="0 0 ${f1(W)} ${f1(H)}" width="${w}" height="${Math.round((w * H) / W)}" role="img"${label ? ` aria-label="${label}"` : ""}>${inner}</svg>`;
export const txt = (x: number, y: number, s: string | number, size: number, fill = INK) => `<text x="${f1(x)}" y="${f1(y + size * 0.35)}" font-size="${size}" text-anchor="middle" fill="${fill}" ${F}>${s}</text>`;

export const RED = "#ff7a90", BLUE = "#6bbcf0", YEL = "#ffd54f", GRN = "#7fd08f", PUR = "#b893f0";
export const COLN: [string, string][] = [[RED, "빨강"], [BLUE, "파랑"], [YEL, "노랑"], [GRN, "초록"]];

// ── 수와 셈 ──
/** 10칸 틀(다섯 칸씩 두 줄). a: 빨간 구슬, b: 이어서 놓은 파란 구슬. 10이 넘으면 틀을 하나 더 */
export function tenFrame(a: number, b = 0, frames = Math.max(1, Math.ceil((a + b) / 10))) {
  const c = 34, W = frames * (c * 5 + 8) + (frames - 1) * 12 + 4, H = c * 2 + 12;
  let o = "";
  for (let k = 0; k < frames; k++) {
    const x0 = 4 + k * (c * 5 + 20);
    o += `<rect x="${x0}" y="4" width="${c * 5 + 4}" height="${c * 2 + 4}" rx="8" fill="#fff8e6" ${S3}/>`;
    for (let i = 0; i < 10; i++) {
      const x = x0 + 2 + (i % 5) * c, y = 6 + Math.floor(i / 5) * c, n = k * 10 + i;
      if (i % 5) o += `<path d="M${x} ${y}v${c}" stroke="#d9c49a" stroke-width="2"/>`;
      if (n < a + b) o += `<circle cx="${x + c / 2}" cy="${y + c / 2}" r="12" fill="${n < a ? RED : BLUE}" ${S2}/>`;
    }
    o += `<path d="M${x0 + 2} ${6 + c}h${c * 5}" stroke="#d9c49a" stroke-width="2"/>`;
  }
  return pic(W, H, frames > 1 ? 316 : 230, o, "10칸 틀");
}
/** 숫자 띠: 1부터 n까지. from에서 hop칸(음수면 왼쪽으로) 뛰는 화살표를 그려요 */
export function strip(n: number, from: number, hop: number) {
  const c = 30, W = n * c + 6, dir = Math.sign(hop), top = 30;
  let o = "";
  for (let i = 1; i <= n; i++) o += `<rect x="${3 + (i - 1) * c}" y="${top}" width="${c}" height="34" fill="${i === from ? YEL : "#fff"}" ${S2}/>` + txt(3 + (i - 0.5) * c, top + 17, i, i > 9 ? 16 : 19);
  for (let k = 0; k < Math.abs(hop); k++) {
    const x = 3 + (from + dir * k - 0.5) * c, x2 = x + dir * c;
    o += `<path d="M${x} ${top - 3}q${(dir * c) / 2} -22 ${dir * (c - 3)} 0" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/><path d="M${x2 - dir * 11} ${top - 7}L${x2 - dir * 3} ${top - 2}L${x2 - dir * 2} ${top - 12}" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return pic(W, top + 38, Math.min(316, W * 1.05), o, "숫자 띠");
}
/** 줄지어 놓은 수 카드. null이면 빈칸(?) */
export function numCards(ns: (number | null)[], w = 0) {
  const big = Math.max(...ns.map((n) => String(n ?? "").length)), c = [0, 44, 48, 60, 74][big] || 48, g = 8, W = ns.length * (c + g) + 2;
  const o = ns.map((n, i) => {
    const x = 3 + i * (c + g), y = 4;
    return n === null ? `<rect x="${x}" y="${y}" width="${c}" height="46" rx="10" fill="#fff" stroke="${RED}" stroke-width="3" stroke-dasharray="6 5"/>` + txt(x + c / 2, y + 23, "?", 26, RED)
      : `<rect x="${x}" y="${y}" width="${c}" height="46" rx="10" fill="#fff6d8" ${S2}/>` + txt(x + c / 2, y + 23, n, 26);
  }).join("");
  return pic(W, 54, w || Math.min(316, W * 1.1), o, "수 카드");
}
/** 숫자표(가로 cols칸). hide에 있는 수는 빈칸, ask는 빨간 물음표 */
export function numTable(rows: number[][], ask: number, hide: number[] = []) {
  const c = rows[0].length > 5 ? 34 : 44, h = 36, cols = rows[0].length, W = cols * c + 6, H = rows.length * h + 6;
  let o = "";
  rows.forEach((r, j) => r.forEach((n, i) => {
    const x = 3 + i * c, y = 3 + j * h, q = n === ask, gone = hide.includes(n);
    o += `<rect x="${x}" y="${y}" width="${c}" height="${h}" fill="${q ? "#ffe3ec" : (i + j) % 2 ? "#fff" : "#eef8ff"}" ${S2}/>`;
    if (q) o += txt(x + c / 2, y + h / 2, "?", 24, "#e0315a"); else if (!gone) o += txt(x + c / 2, y + h / 2, n, 19);
  }));
  return pic(W, H, Math.min(316, W * 1.2), o, "숫자표");
}
/** 블록 탑 두 개: 수의 크기를 높이로 견주어요 */
export function towers(ns: number[], nums = true) {
  const mx = Math.max(...ns), b = 14, W = ns.length * 74, H = mx * b + 40;
  const o = ns.map((n, i) => {
    const x = 74 * i + 22;
    return [...Array(n)].map((_, k) => `<rect x="${x}" y="${H - 34 - (k + 1) * b}" width="30" height="${b}" rx="3" fill="${[RED, BLUE, YEL, GRN][i % 4]}" ${S2}/>`).join("") + (nums ? txt(x + 15, H - 14, n, 24) : "");
  }).join("");
  return pic(W, H, Math.min(260, W * 1.5), o, "블록 탑");
}
/** 상자 속에 숨은 구슬: 모두 total개, 밖에 out개 */
export function hidden(total: number, out: number) {
  let o = `<rect x="4" y="4" width="112" height="34" rx="12" fill="#fff6d8" ${S2}/>` + txt(60, 21, `모두 ${total}개`, 20);
  for (let i = 0; i < out; i++) o += `<circle cx="${22 + (i % 4) * 32}" cy="${64 + Math.floor(i / 4) * 32}" r="13" fill="${RED}" ${S2}/><circle cx="${18 + (i % 4) * 32}" cy="${60 + Math.floor(i / 4) * 32}" r="3.5" fill="#fff" fill-opacity=".7"/>`;
  o += `<path d="M160 50h104v70h-104z" fill="#f3c48c" ${S3}/><path d="M152 34h120v18h-120z" fill="#e7b37a" ${S3}/>` + txt(212, 86, "?", 46, "#fff");
  return pic(280, 134, 270, o, `구슬 ${out}개와 상자`);
}
/** 세 가지 묶음 더하기 그림에 쓰는 점 무더기(보기 카드) */
export function dotCard(n: number, c = RED) {
  const P: Record<number, [number, number][]> = {
    1: [[2, 2]], 2: [[1, 2], [3, 2]], 3: [[2, 1], [1, 3], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]],
    6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]], 7: [[1, 1], [3, 1], [1, 2], [2, 2], [3, 2], [1, 3], [3, 3]], 8: [[1, 1], [2, 1], [3, 1], [1, 2], [3, 2], [1, 3], [2, 3], [3, 3]], 9: [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3]]
  };
  return pic(80, 80, 72, `<rect x="4" y="4" width="72" height="72" rx="14" fill="#fff" ${S2}/>` + (P[n] || []).map(([x, y]) => `<circle cx="${x * 20}" cy="${y * 20}" r="7.5" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`).join(""), `점 ${n}개`);
}

// ── 평면도형 ──
export type Sh = "원" | "세모" | "네모" | "별" | "하트" | "반달" | "육각" | "십자" | "긴네모" | "마름모";
/** 도형 길(가운데 0,0 · 크기 약 ±28) */
const SHP: Record<Sh, string> = {
  원: "M28 0A28 28 0 1 1 -28 0A28 28 0 1 1 28 0z", 세모: "M0 -28L30 26H-30z", 네모: "M-25 -25H25V25H-25z", 긴네모: "M-31 -16H31V16H-31z", 마름모: "M0 -31L26 0L0 31L-26 0z",
  별: "M0 -30L8.8 -10.5L29 -9L13.5 5L18.5 25.5L0 14.5L-18.5 25.5L-13.5 5L-29 -9L-8.8 -10.5z", 하트: "M0 27C-34 4 -31 -24 -14 -24C-5 -24 0 -17 0 -12C0 -17 5 -24 14 -24C31 -24 34 4 0 27z",
  반달: "M-29 12A29 29 0 0 1 29 12z", 육각: "M28 0L14 25H-14L-28 0L-14 -25H14z", 십자: "M-10 -29H10V-10H29V10H10V29H-10V10H-29V-10H-10z"
};
export const g = (x: number, y: number, inner: string, k = 1, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)})${r ? ` rotate(${r})` : ""}${k !== 1 ? ` scale(${k})` : ""}">${inner}</g>`;
export const one = (s: Sh, c: string, sw = 3) => `<path d="${SHP[s]}" fill="${c}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
/** 보기 칸에 놓는 도형 하나(k: 크기, r: 돌린 각도) */
export const shp1 = (s: Sh, c = BLUE, k = 1, r = 0, w = 70) => pic(80, 80, w, g(40, 40, one(s, c, 3 / k), k, r), s);
/** 옆으로 놓은 도형 줄. null이면 물음표 칸 */
export function shpRow(a: ([Sh, string, number?, number?] | null)[], w = 0) {
  const c = 52, W = a.length * c + 8;
  const o = a.map((x, i) => x ? g(4 + (i + 0.5) * c, 32, one(x[0], x[1], 3 / (0.72 * (x[2] ?? 1))), 0.72 * (x[2] ?? 1), x[3] ?? 0)
    : `<rect x="${8 + i * c}" y="10" width="44" height="44" rx="10" fill="#fff" stroke="${RED}" stroke-width="3" stroke-dasharray="6 5"/>` + txt(4 + (i + 0.5) * c, 32, "?", 26, RED)).join("");
  return pic(W, 64, w || Math.min(318, W * 1.05), o, "규칙 그림");
}
/** 구멍 난 판: 구멍에 꼭 맞는 조각 찾기 */
export const holeBoard = (s: Sh) => pic(200, 120, 230, `<rect x="4" y="4" width="192" height="112" rx="18" fill="#ffd9a0" ${S3}/>` + g(100, 60, `<path d="${SHP[s]}" fill="#6d5844" stroke="${INK}" stroke-width="2"/>`, 1.45), "구멍 난 판");
/** 반쪽 그림: 왼쪽 반쪽(문제) / 오른쪽 반쪽(보기) */
export type Half = "나비" | "나무" | "하트" | "별" | "집" | "꽃병";
export const HALF: Record<Half, string> = {
  나비: `<path d="M0 -14C-12 -44 -44 -40 -42 -14C-41 0 -20 4 0 2z" fill="#b893f0" ${S3}/><path d="M0 2C-22 4 -36 14 -30 30C-24 42 -6 30 0 14z" fill="#ffb4c8" ${S3}/><path d="M0 -22v44" ${S3} stroke-width="7"/><path d="M0 -22q-6 -16 -14 -18" fill="none" ${S3}/>`,
  나무: `<path d="M0 -42L-26 -8H-12L-36 22H0z" fill="#7fd08f" ${S3}/><path d="M0 22h-9v20h9z" fill="#c8a27a" ${S3}/>`,
  하트: `<path d="M0 36C-48 4 -42 -34 -20 -34C-7 -34 0 -24 0 -17z" fill="#ff7a90" ${S3}/>`,
  별: `<path d="M0 -42L-12 -15L-41 -12L-19 7L-26 36L0 20z" fill="#ffd54f" ${S3}/>`,
  집: `<path d="M0 -40L-42 -4H0z" fill="#ff7a90" ${S3}/><path d="M0 -4H-32V38H0z" fill="#fff1c9" ${S3}/><path d="M0 12H-10V38H0z" fill="#6bbcf0" ${S3}/>`,
  꽃병: `<path d="M0 -36H-14V-22C-14 -10 -34 -4 -34 14C-34 32 -20 38 0 38z" fill="#6bbcf0" ${S3}/><path d="M0 8H-34" ${S3}/>`
};
export const HALVES = Object.keys(HALF) as Half[];
export const halfLeft = (h: Half) => pic(120, 100, 170, `<path d="M60 4v92" stroke="${RED}" stroke-width="3" stroke-dasharray="6 6"/>` + g(60, 50, HALF[h]) + `<rect x="63" y="8" width="46" height="84" rx="10" fill="#fff" stroke="#d6cbef" stroke-width="2" stroke-dasharray="5 5"/>` + txt(86, 50, "?", 30, "#b9a7dd"), "반쪽 그림");
export const halfRight = (h: Half, back = false) => pic(60, 100, 54, `<g transform="translate(${back ? 54 : 6} 50)${back ? "" : " scale(-1 1)"}">${HALF[h]}</g>`, "반쪽");
/** 칸으로 만든 조각(폴리오미노). r: 90도씩 돌린 횟수 */
export const POLY: Record<string, [number, number][]> = { L: [[0, 0], [0, 1], [0, 2], [1, 2]], T: [[0, 0], [1, 0], [2, 0], [1, 1]], S: [[1, 0], [2, 0], [0, 1], [1, 1]], I: [[0, 0], [0, 1], [0, 2], [0, 3]], O: [[0, 0], [1, 0], [0, 1], [1, 1]], V: [[0, 0], [0, 1], [1, 1]], P: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]] };
export function poly(k: string, r: number, c = BLUE, w = 70) {
  let ps = POLY[k];
  for (let i = 0; i < r; i++) ps = ps.map(([x, y]) => [-y, x]);
  const X = Math.min(...ps.map((p) => p[0])), Y = Math.min(...ps.map((p) => p[1])), W = Math.max(...ps.map((p) => p[0])) - X + 1, H = Math.max(...ps.map((p) => p[1])) - Y + 1;
  const z = 18, ox = (80 - W * z) / 2, oy = (80 - H * z) / 2;
  return pic(80, 80, w, ps.map(([x, y]) => `<rect x="${ox + (x - X) * z}" y="${oy + (y - Y) * z}" width="${z}" height="${z}" fill="${c}" ${S2}/>`).join(""), "조각");
}
/** 점판(3×3) 위에 이은 선: 똑같은 모양 찾기 */
export const DOTS: number[][] = [[0, 2, 8, 0], [0, 6, 8], [1, 5, 7, 3, 1], [0, 2, 4, 0], [2, 0, 6, 8], [0, 4, 2, 8, 6, 0], [0, 1, 7, 8], [6, 1, 8], [0, 2, 6, 8], [1, 7, 6, 0], [3, 1, 5, 8, 6, 3], [0, 6, 4, 8, 2], [0, 3, 5, 2], [1, 3, 5, 7]];
export function dotLine(path: number[], w = 74) {
  const P = (i: number) => [18 + (i % 3) * 26, 18 + Math.floor(i / 3) * 26];
  return pic(88, 88, w, `<rect x="3" y="3" width="82" height="82" rx="12" fill="#fffdf4" stroke="#d9c49a" stroke-width="2"/>` + [...Array(9)].map((_, i) => `<circle cx="${P(i)[0]}" cy="${P(i)[1]}" r="3.6" fill="#c9b58a"/>`).join("") + `<path d="M${path.map((i) => P(i).join(" ")).join("L")}" fill="none" stroke="#e0315a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`, "점판 그림");
}
/** 여러 모양을 크기·방향을 달리해 흩어 놓은 그림(칸마다 하나씩) */
export function shapeField(list: [Sh, string][], rnd: () => number) {
  const n = list.length, cols = n > 8 ? 5 : 4, rows = Math.ceil(n / cols), c = 62;
  const o = list.map(([s, col], i) => g(6 + ((i % cols) + 0.5) * c, 6 + (Math.floor(i / cols) + 0.5) * c, one(s, col), 0.55 + rnd() * 0.35, s === "원" ? 0 : Math.round(rnd() * 24 - 12))).join("");
  return pic(cols * c + 12, rows * c + 12, 300, `<rect x="2" y="2" width="${cols * c + 8}" height="${rows * c + 8}" rx="16" fill="#fffaf0" ${S2}/>` + o, "여러 가지 모양");
}
/** 모양 조각 둘 붙이기: [두 조각 그림, 붙인 그림] */
export const JOINS: { q: string; parts: string; done: string; ans: string }[] = [
  { q: "똑같은 세모 두 개", ans: "네모", parts: `<path d="M10 70V10H70z" fill="${YEL}" ${S3}/><path d="M150 14V74H90z" fill="${BLUE}" ${S3}/>`, done: "" },
  { q: "똑같은 네모 두 개", ans: "긴 네모", parts: `<path d="M12 16h54v54h-54z" fill="${YEL}" ${S3}/><path d="M94 16h54v54h-54z" fill="${BLUE}" ${S3}/>`, done: "" },
  { q: "반달 모양 두 개", ans: "동그라미", parts: `<path d="M12 48A30 30 0 0 1 72 48z" fill="${YEL}" ${S3}/><path d="M88 36A30 30 0 0 0 148 36z" fill="${BLUE}" ${S3}/>`, done: "" }
];
export const joinPic = (p: string) => pic(160, 84, 240, p, "조각 두 개");
/** 뾰족한 곳에 점을 찍어 보여 주는 큰 도형 */
export function cornerPic(n: 0 | 3 | 4 | 5 | 6) {
  if (!n) return pic(120, 120, 140, `<circle cx="60" cy="60" r="44" fill="${GRN}" ${S3}/>`, "도형");
  const o = n === 4 ? -Math.PI / 4 : -Math.PI / 2, P = [...Array(n)].map((_, i) => { const a = o + (i * 2 * Math.PI) / n; return `${f1(60 + 50 * Math.cos(a))} ${f1(62 + 50 * Math.sin(a))}`; });
  return pic(120, 120, 140, `<path d="M${P.join("L")}z" fill="${({ 3: RED, 4: BLUE, 5: YEL, 6: PUR } as Record<number, string>)[n]}" ${S3}/>`, "도형");
}

// ── 입체도형·쌓기나무 ──
export type Solid = "상자" | "주사위" | "공" | "둥근기둥" | "고깔";
export function solid(s: Solid, w = 120, c = BLUE) {
  const lt = "#fff", d = `fill="${c}" ${S3}`;
  const P: Record<Solid, string> = {
    주사위: `<path d="M22 44h52v52h-52z" ${d}/><path d="M22 44l20 -20h52l-20 20z" fill="${lt}" fill-opacity=".55" ${S3}/><path d="M22 44l20 -20h52l-20 20zM74 44l20 -20v52l-20 20z" fill="${c}" fill-opacity=".55" ${S3}/>`,
    상자: `<path d="M8 56h78v36h-78z" ${d}/><path d="M8 56l22 -20h78l-22 20zM86 56l22 -20v36l-22 20z" fill="${c}" fill-opacity=".55" ${S3}/>`,
    공: `<circle cx="58" cy="60" r="38" ${d}/><ellipse cx="58" cy="60" rx="38" ry="12" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="5 5"/><ellipse cx="44" cy="42" rx="10" ry="6" fill="#fff" fill-opacity=".7" transform="rotate(-35 44 42)"/>`,
    둥근기둥: `<path d="M28 32v56a30 11 0 0 0 60 0v-56z" ${d}/><ellipse cx="58" cy="32" rx="30" ry="11" fill="#fff" fill-opacity=".6" ${S3}/>`,
    고깔: `<path d="M58 14L26 88a32 12 0 0 0 64 0z" ${d}/>`
  };
  return pic(116, 112, w, P[s], s);
}
const cubeAt = (x: number, y: number, a: number, c: [string, string, string]) =>
  `<path d="M${f1(x)} ${f1(y)}l${a} ${-a / 2}l${a} ${a / 2}l${-a} ${a / 2}z" fill="${c[0]}" ${S2}/><path d="M${f1(x)} ${f1(y)}v${a}l${a} ${a / 2}v${-a}z" fill="${c[1]}" ${S2}/><path d="M${f1(x + 2 * a)} ${f1(y)}v${a}l${-a} ${a / 2}v${-a}z" fill="${c[2]}" ${S2}/>`;
/** 쌓기나무: h[줄][칸] = 쌓은 높이. 뒤(왼쪽 위)부터 그려요 */
export function cubes(h: number[][], w = 230) {
  const a = 22, R = h.length, C = Math.max(...h.map((r) => r.length)), mx = Math.max(...h.flat());
  const W = (R + C) * a + 12, H = ((R + C) * a) / 2 + mx * a + 22, ox = R * a + 6 - a, oy = mx * a + 6 + a / 2;
  let o = "";
  for (let r = 0; r < R; r++) for (let c = 0; c < h[r].length; c++) for (let k = 0; k < h[r][c]; k++) {
    // 왼쪽 앞으로 r, 오른쪽 앞으로 c
    o += cubeAt(ox + (c - r) * a, oy + ((c + r) * a) / 2 - (k + 1) * a + a / 2, a, k % 2 ? ["#ffe9a8", "#ffd54f", "#eeb92f"] : ["#cfeaff", "#8fd0f8", "#62b4e8"]);
  }
  return pic(W, H, Math.min(w, W * 2.1), o, "쌓기나무");
}
/** 위에서 내려다본 모양(1이면 칸) */
export function topView(h: number[][], w = 74) {
  const z = 22, C = Math.max(...h.map((r) => r.length)), W = C * z, H = h.length * z, ox = (80 - W) / 2, oy = (80 - H) / 2;
  let o = "";
  h.forEach((r, j) => r.forEach((v, i) => { if (v) o += `<rect x="${ox + i * z}" y="${oy + j * z}" width="${z}" height="${z}" fill="${BLUE}" ${S2}/>`; }));
  return pic(80, 80, w, o, "위에서 본 모양");
}
/** 입체도형으로 만든 로봇·성·기차(모양마다 몇 개인지 세어요) */
const cyl = (x: number, y: number, w: number, h: number, c: string) => `<path d="M${x} ${y}v${h}a${w / 2} ${w / 6} 0 0 0 ${w} 0v${-h}z" fill="${c}" ${S3}/><ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${w / 6}" fill="#fff" fill-opacity=".7" ${S3}/>`;
const box = (x: number, y: number, w: number, h: number, c: string, d = 10) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c}" ${S3}/><path d="M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}zM${x + w} ${y}l${d} ${-d}v${h}l${-d} ${d}z" fill="${c}" ${S3}/><path d="M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}z" fill="#fff" fill-opacity=".45"/>`;
const ball = (x: number, y: number, r: number, c: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${S3}/><ellipse cx="${x - r * 0.35}" cy="${y - r * 0.4}" rx="${r * 0.28}" ry="${r * 0.17}" fill="#fff" fill-opacity=".8"/>`;
export const BUILDS: { name: string; n: Record<"상자" | "둥근기둥" | "공", number>; svg: string }[] = [
  { name: "로봇", n: { 상자: 2, 둥근기둥: 4, 공: 1 }, svg: ball(100, 22, 14, RED) + box(74, 48, 48, 34, BLUE) + box(64, 98, 68, 44, YEL) + cyl(34, 104, 20, 34, GRN) + cyl(150, 104, 20, 34, GRN) + cyl(72, 150, 20, 28, PUR) + cyl(108, 150, 20, 28, PUR) },
  { name: "기차", n: { 상자: 3, 둥근기둥: 1, 공: 4 }, svg: box(18, 88, 46, 44, RED) + box(80, 100, 44, 32, YEL) + box(140, 100, 40, 32, BLUE) + cyl(28, 48, 20, 28, GRN) + ball(36, 150, 13, PUR) + ball(76, 150, 13, PUR) + ball(122, 150, 13, PUR) + ball(164, 150, 13, PUR) },
  { name: "성", n: { 상자: 1, 둥근기둥: 2, 공: 2 }, svg: cyl(22, 66, 38, 88, YEL) + cyl(144, 66, 38, 88, YEL) + box(70, 102, 60, 56, RED) + ball(41, 44, 15, BLUE) + ball(163, 44, 15, BLUE) },
  { name: "강아지", n: { 상자: 1, 둥근기둥: 4, 공: 2 }, svg: cyl(56, 118, 16, 36, GRN) + cyl(80, 118, 16, 36, GRN) + cyl(116, 118, 16, 36, GRN) + cyl(140, 118, 16, 36, GRN) + box(52, 76, 104, 40, YEL) + ball(38, 60, 24, BLUE) + ball(178, 72, 9, RED) }
];
export const buildPic = (b: (typeof BUILDS)[number]) => pic(204, 190, 236, `<rect x="2" y="2" width="200" height="186" rx="18" fill="#fffaf0" ${S2}/>` + b.svg, b.name);

// ── 큰 수 모형: 천(큰 상자) · 백(판) · 십(막대) · 일(낱개) ──
export function blocks(th: number, h: number, t: number, o1: number) {
  let x = 6, o = "";
  const U = 5, B = 118;
  for (let i = 0; i < th; i++) { o += `<path d="M${x} ${B - 50}h50v50h-50z" fill="#ffb4a2" ${S2}/><path d="M${x} ${B - 50}l12 -12h50l-12 12zM${x + 50} ${B - 50}l12 -12v50l-12 12z" fill="#ff9a86" ${S2}/>` + txt(x + 25, B - 25, "1000", 17); x += 68; }
  for (let i = 0; i < h; i++) { o += `<rect x="${x}" y="${B - 50}" width="50" height="50" fill="#cfeaff" ${S2}/>` + [...Array(9)].map((_, k) => `<path d="M${x + (k + 1) * U} ${B - 50}v50M${x} ${B - 50 + (k + 1) * U}h50" stroke="#7fb9dd" stroke-width=".7"/>`).join("") + `<rect x="${x + 9}" y="${B - 35}" width="32" height="19" rx="6" fill="#fff"/>` + txt(x + 25, B - 25, "100", 15); x += h > 5 ? 26 : 56; }
  if (h > 5) x += 30;
  if (h) x += 4;
  for (let i = 0; i < t; i++) { o += `<rect x="${x}" y="${B - 50}" width="9" height="50" fill="#c9f0c9" ${S2}/>` + [...Array(9)].map((_, k) => `<path d="M${x} ${B - 50 + (k + 1) * U}h9" stroke="#6bb06b" stroke-width="1"/>`).join(""); x += 13; }
  if (t) x += 6;
  for (let i = 0; i < o1; i++) o += `<rect x="${x + (i % 3) * 13}" y="${B - 10 - Math.floor(i / 3) * 13}" width="10" height="10" rx="2" fill="${YEL}" ${S2}/>`;
  if (o1) x += Math.min(3, o1) * 13;
  const W = x + 6, top = th ? 48 : 60;
  return `<svg class="mart" viewBox="0 ${top} ${W} ${B - top + 6}" width="${Math.round(Math.min(316, W * 1.5))}" height="${Math.round((Math.min(316, W * 1.5) * (B - top + 6)) / W)}" role="img" aria-label="수 모형">${o}</svg>`;
}
/** 세로셈: 자리를 맞춰 쓴 식 */
const HOT = `stroke="#ff7b54" stroke-width="4"`;
/** ans: 답 줄까지 보여 줄 때(수업). hot: 지금 더하는 자리 */
export function column(a: number, b: number, op: "+" | "−", ans?: { o: string; t: string; hot: string }) {
  const x = ans ? 32 : 0;
  const A = String(a).padStart(3, " "), D = String(b).padStart(3, " "), X = [36, 66, 96], h1 = A[0] !== " " || D[0] !== " ";
  let o = `<rect x="2" y="2" width="136" height="${124 + x}" rx="16" fill="#fffdf4" ${S2}/>`;
  if (!h1) o += `<rect x="50" y="12" width="32" height="${104 + x}" rx="8" fill="#e9f7e9" ${ans?.hot === "t" ? HOT : ""}/><rect x="82" y="12" width="32" height="${104 + x}" rx="8" fill="#fff3cd" ${ans?.hot === "o" ? HOT : ""}/>` + txt(66, 24, "십", 12, "#5b9a5b") + txt(98, 24, "일", 12, "#b58a1c");
  [A, D].forEach((s, r) => [...s].forEach((c, i) => { if (c !== " ") o += txt(X[i] + (h1 ? 0 : 1), 47 + r * 32, c, 30); }));
  o += txt(h1 ? 16 : 28, 79, op, 26, "#e0315a") + `<path d="M${h1 ? 10 : 20} 97h${h1 ? 112 : 100}" ${S3}/>`;
  if (ans) o += txt(67, 119, ans.t || "□", 30, ans.t ? "#e0315a" : "#cbbfa6") + txt(97, 119, ans.o || "□", 30, ans.o ? "#e0315a" : "#cbbfa6");
  return pic(140, 128 + x, 190, o, "세로셈");
}
/** 🐸 숫자 길: 개구리가 at 칸에 앉아 있어요. hop: 방금 뛴 쪽(1 · -1 · 0) */
export function frogPath(n: number, at: number, hop: number) {
  const c = 30, W = n * c + 6, top = 40, x = (k: number) => 3 + (k - 0.5) * c; let o = "";
  for (let i = 1; i <= n; i++) o += `<rect x="${3 + (i - 1) * c}" y="${top}" width="${c}" height="34" fill="${i === at ? YEL : "#fff"}" ${S2}/>` + txt(x(i), top + 17, i, i > 9 ? 16 : 19);
  if (hop) o += `<path d="M${x(at - hop)} ${top - 4}q${(hop * c) / 2} -30 ${hop * c} 0" fill="none" stroke="${RED}" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/>`;
  return pic(W, top + 38, 316, o + `<g class="lzfrog" style="--d:${-hop * c}px"><image href="art/emoji/1f438.webp" x="${x(at) - 16}" y="${top - 31}" width="32" height="32"/></g>`, "숫자 길");
}
/** 돈: 1000원 종이돈(우리 놀이 돈) + 동전 */
export function money(b1000: number, c500: number, c100: number, c10: number) {
  let x = 4, o = "", y = 4;
  const nl = (w: number) => { if (x + w > 250) { x = 4; y += 50; } };
  for (let i = 0; i < b1000; i++) { nl(82); o += `<rect x="${x}" y="${y + 3}" width="76" height="40" rx="6" fill="#cfe6ff" ${S2}/><rect x="${x + 5}" y="${y + 8}" width="66" height="30" rx="4" fill="none" stroke="#6f9fd0" stroke-width="1.5"/>` + txt(x + 38, y + 23, "1000원", 17); x += 82; }
  const coin = (v: number, r: number, f: string) => { nl(r * 2 + 6); o += `<circle cx="${x + r}" cy="${y + 23}" r="${r}" fill="${f}" ${S2}/>` + txt(x + r, y + 23, v, v > 99 ? 15 : 14); x += r * 2 + 6; };
  for (let i = 0; i < c500; i++) coin(500, 21, "#eef1f8");
  for (let i = 0; i < c100; i++) coin(100, 18, "#dfe4ee");
  for (let i = 0; i < c10; i++) coin(10, 14, "#f0b98a");
  return pic(256, y + 50, 296, o, "돈");
}

// ── 규칙·분류·순서 ──
/** 계단처럼 커지는 규칙: 칸 수가 ns인 탑들, 마지막은 물음표 */
export function growRow(ns: number[], c = GRN) {
  const z = 15, mx = Math.max(...ns) + 1, W = (ns.length + 1) * 52 + 4, H = mx * z + 12;
  let o = "";
  ns.forEach((n, i) => { for (let k = 0; k < n; k++) o += `<rect x="${i * 52 + 14}" y="${H - 6 - (k + 1) * z}" width="26" height="${z}" rx="3" fill="${c}" ${S2}/>`; });
  const x = ns.length * 52 + 8;
  o += `<rect x="${x}" y="${H - 50}" width="40" height="44" rx="10" fill="#fff" stroke="${RED}" stroke-width="3" stroke-dasharray="6 5"/>` + txt(x + 20, H - 28, "?", 26, RED);
  return pic(W, H, Math.min(300, W * 1.25), o, "커지는 규칙");
}
/** 컵에 담긴 물의 높이(0~5) */
export const cup = (lv: number, w = 60) => pic(60, 76, w, `<path d="M8 ${68 - lv * 11}H${52}L49 70H11z" fill="#8fd3ff"/><path d="M6 8L11 70H49L54 8" fill="none" ${S3}/>${lv ? `<path d="M${f1(11 - (lv * 11 + 2) * 0.08)} ${68 - lv * 11}H${f1(49 + (lv * 11 + 2) * 0.08)}" stroke="#4aa8dd" stroke-width="3"/>` : ""}`, "물컵");
/** 길이가 다른 색 띠(보기 카드) */
export const ribbon = (len: number, c: string, w = 96) => pic(104, 34, w, `<rect x="4" y="8" width="${len * 12}" height="18" rx="5" fill="${c}" ${S2}/>`, "띠");
/** 두 바구니에 나누어 담은 모양: 어떻게 나누었을까요? */
export function groups2(a: [Sh, string, number][], b: [Sh, string, number][]) {
  const bx = (x: number, l: [Sh, string, number][]) => `<rect x="${x}" y="4" width="146" height="112" rx="18" fill="#fffaf0" ${S3}/>` + l.map(([s, c, k], i) => g(x + 40 + (i % 2) * 66, 33 + Math.floor(i / 2) * 54, one(s, c, 3 / k), k)).join("");
  return pic(312, 120, 316, bx(4, a) + bx(162, b), "두 바구니");
}
/** 표 규칙(가로는 색, 세로는 모양 …): ask 칸은 물음표 */
export function matrix(cells: [Sh, string, number?][][], ask: [number, number], k = 0.7) {
  const c = 56, n = cells.length, m = cells[0].length;
  let o = "";
  cells.forEach((r, j) => r.forEach((x, i) => {
    const q = ask[0] === j && ask[1] === i;
    o += `<rect x="${3 + i * c}" y="${3 + j * c}" width="${c}" height="${c}" fill="${q ? "#ffe3ec" : "#fff"}" ${S2}/>` + (q ? txt(3 + (i + 0.5) * c, 3 + (j + 0.5) * c, "?", 30, "#e0315a") : g(3 + (i + 0.5) * c, 3 + (j + 0.5) * c, one(x[0], x[1], 3 / (k * (x[2] ?? 1))), k * (x[2] ?? 1)));
  }));
  return pic(m * c + 6, n * c + 6, Math.min(210, m * 72), o, "규칙 표");
}

// ── 점 잇기(순서대로 톡톡): 점을 이으면 그림이 나와요 ──
export interface DotPic { name: string; e: string; pts: [number, number][]; close?: boolean }
export const DOT_PICS: DotPic[] = [
  { name: "별", e: "⭐", close: true, pts: [[150, 14], [188, 72], [270, 80], [214, 128], [230, 194], [150, 162], [70, 194], [86, 128], [30, 80], [112, 72]] },
  { name: "집", e: "🏠", close: true, pts: [[78, 190], [78, 112], [24, 112], [86, 62], [150, 16], [214, 62], [276, 112], [222, 112], [222, 190], [150, 190]] },
  { name: "물고기", e: "🐟", close: true, pts: [[30, 106], [78, 56], [140, 40], [198, 74], [262, 34], [246, 104], [262, 176], [198, 138], [140, 172], [78, 156]] },
  { name: "돛단배", e: "⛵", close: true, pts: [[150, 12], [236, 98], [180, 98], [180, 152], [274, 152], [226, 200], [74, 200], [26, 152], [122, 152], [122, 62]] },
  { name: "나무", e: "🌲", close: true, pts: [[150, 12], [216, 68], [178, 90], [240, 146], [174, 152], [174, 200], [126, 200], [126, 152], [60, 146], [122, 90], [84, 68]] },
  { name: "하트", e: "❤️", close: true, pts: [[150, 58], [180, 22], [228, 20], [260, 58], [252, 108], [204, 156], [150, 198], [96, 156], [48, 108], [40, 58], [72, 20], [120, 22]] }
];
