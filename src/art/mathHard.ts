/** 🔥 도전 수학 그림: 칸 무늬 · 색종이 구멍 · 겹친 네모 · 자른 네모 · 길 찾기 판 · 세모 수 · 수 탑 */
import { INK } from "./scene";
import { BLUE, g, GRN, one, pic, RED, type Sh, txt, YEL } from "./mathArt";

const S = (w: number) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/** n×n 칸 무늬(1 = 색칠) */
export type Cells = number[][];
export const turnR = (c: Cells): Cells => c[0].map((_, x) => c.map((r) => r[x]).reverse());
export const flipX = (c: Cells): Cells => c.map((r) => [...r].reverse());
export const cellPic = (c: Cells, w = 74, col = BLUE) => {
  const n = c[0].length, m = c.length;
  return pic(n * 24 + 6, m * 24 + 6, w, c.map((r, y) => r.map((v, x) => `<rect x="${3 + x * 24}" y="${3 + y * 24}" width="24" height="24" fill="${v ? col : "#fff"}" ${S(2)}/>`).join("")).join(""), "칸 무늬");
};
/** 반으로 접은 색종이(오른쪽이 접은 선이에요): 왼쪽 반쪽 2칸×3줄에 구멍 */
export const foldPic = (h: [number, number][]) =>
  pic(150, 116, 210, `<path d="M75 8h64v100h-64z" fill="#fff" stroke="#c9b7e6" stroke-width="2" stroke-dasharray="5 5"/><rect x="11" y="8" width="64" height="100" fill="${YEL}" ${S(3)}/><path d="M75 4v108" stroke="${RED}" stroke-width="3" stroke-dasharray="7 5"/>${holes(h, 11)}<path d="M126 34c-10 -14 -26 -14 -36 -4" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/><path d="M86 36l2 -10l10 5z" fill="${RED}"/>`, "반으로 접은 색종이");
const holes = (h: [number, number][], x0: number) => h.map(([x, y]) => `<circle cx="${x0 + 17 + x * 30}" cy="${24 + y * 34}" r="8" fill="#6d5844" ${S(2)}/>`).join("");
/** 펼친 색종이: 왼쪽 구멍 a, 오른쪽 구멍 b(칸 번호는 왼쪽부터 0·1) */
export const openPic = (a: [number, number][], b: [number, number][], w = 100) =>
  pic(140, 116, w, `<rect x="6" y="8" width="128" height="100" fill="${YEL}" ${S(3)}/><path d="M70 8v100" stroke="#b58a1c" stroke-width="2" stroke-dasharray="5 5"/>${holes(a, 6)}${holes(b, 70)}`, "펼친 색종이");
/** 한 줄로 나눈 네모(크고 작은 네모 세기) */
export const splitRect = (n: number) => pic(n * 62 + 8, 74, n * 72, `<rect x="4" y="4" width="${n * 62}" height="66" fill="#dff1ff" ${S(3)}/>` + [...Array(n - 1)].map((_, i) => `<path d="M${4 + (i + 1) * 62} 4v66" ${S(3)}/>`).join(""), "나눈 네모");
/** 점선을 따라 자르는 네모 */
export const CUTS: [string, string, string, number][] = [
  ["M8 8L112 112", "세모", "대각선 한 번", 2], ["M8 8L112 112M112 8L8 112", "세모", "대각선 두 번", 4], ["M60 8V112M8 60H112", "네모", "십자", 4], ["M8 43H112M8 77H112", "네모", "가로 두 번", 3],
  ["M60 8V112M8 8L112 112M112 8L8 112", "세모", "세 번", 6], ["M60 8V112M8 43H112M8 77H112", "네모", "가로 두 번 세로 한 번", 6], ["M60 8V112M8 60H112M8 8L112 112M112 8L8 112", "세모", "네 번", 8]
];
export const cutPic = (d: string) => pic(120, 120, 140, `<rect x="8" y="8" width="104" height="104" fill="${GRN}" ${S(3)}/><path d="${d}" fill="none" stroke="#fff" stroke-width="6"/><path d="${d}" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="7 6"/>`, "점선이 그려진 네모");
/** 겹쳐 놓은 모양: 앞의 것이 맨 아래 */
export const stackPic = (a: [Sh, string][]) => pic(170, 120, 210, a.map(([s, c], i) => g([56, 86, 116][i], [48, 70, 48][i], one(s, c, 2.4), 1.25)).join(""), "겹쳐 놓은 모양");
/** 길 찾기 판 5×4: 🚩 출발(왼쪽 아래)에서 움직여요 */
export const roadPic = (items: { e: string; x: number; y: number }[]) => {
  const W = 5, H = 4, C = 44;
  return pic(W * C + 8, H * C + 8, 236, [...Array(H)].map((_, y) => [...Array(W)].map((_, x) => `<rect x="${4 + x * C}" y="${4 + y * C}" width="${C}" height="${C}" fill="${(x + y) % 2 ? "#f3fbef" : "#e2f5da"}" ${S(1.5)}/>`).join("")).join("") +
    items.map((i) => `<text x="${4 + (i.x + 0.5) * C}" y="${4 + (i.y + 0.5) * C + 10}" font-size="28" text-anchor="middle">${i.e}</text>`).join(""), "길 찾기 판");
};
/** 바둑돌 세모 */
export const triDots = (n: number, w = 74) => pic(100, 92, w, [...Array(n)].map((_, r) => [...Array(r + 1)].map((_, i) => `<circle cx="${50 + (i - r / 2) * 19}" cy="${12 + r * 17}" r="7.5" fill="${BLUE}" ${S(2)}/>`).join("")).join(""), "바둑돌");
/** 수 탑: 아래 두 수를 더하면 위의 수. null 은 물음표, "" 는 빈칸 */
export const pyramid = (rows: (number | null | "")[][]) => {
  const w = 58, h = 40, n = rows[rows.length - 1].length;
  return pic(n * w + 8, rows.length * h + 8, Math.min(300, n * 82), rows.map((r, y) => r.map((v, x) => {
    const X = 4 + (n - r.length) * w / 2 + x * w, Y = 4 + y * h;
    return `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="6" fill="${v === null ? "#fff" : "#fff0bf"}" ${v === null ? `stroke="${RED}" stroke-width="3" stroke-dasharray="6 5"` : S(2)}/>` + (v === "" ? "" : txt(X + w / 2, Y + h / 2, v === null ? "?" : v, 22, v === null ? RED : INK));
  }).join("")).join(""), "수 탑");
};
/** 네모 네 귀퉁이를 도는 점(k: 0 왼쪽 위 → 시계 방향) */
export const cornerDot = (k: number | null, w = 62) => pic(64, 64, w, `<rect x="4" y="4" width="56" height="56" rx="8" fill="#fff" ${k === null ? `stroke="${RED}" stroke-width="3" stroke-dasharray="6 5"` : S(3)}/>` + (k === null ? txt(32, 32, "?", 28, RED) : `<circle cx="${[17, 47, 47, 17][k]}" cy="${[17, 17, 47, 47][k]}" r="9" fill="${RED}" ${S(2)}/>`), "귀퉁이 점");
