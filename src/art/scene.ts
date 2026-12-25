/**
 * 장면 그림(그림책 느낌): 파스텔 배경 + 굵은 갈색 테두리 + 그림 부품(동물·과일·탈것…)
 * - 세기·찾기·위치·비교 문제를 ‘한 장면’ 안에서 풀어요.
 * - 부품은 이모지 일러스트(SVG 파일)를 <image>로 놓고, 모두 같은 굵은 테두리 필터를 씌워 한 세트처럼 보여요.
 * - 배경·탁자·상자·시소·연필은 직접 그린 SVG예요(저작권 캐릭터·상표 없음).
 */
import { emojiKey, hasEmojiArt, paintedEmoji } from "../ui/emoji";
import { sh } from "../core/util";
import { TOY_EMOJI_KEYS } from "./toyEmoji";

export const INK = "#5b4636";
const FONT = 'font-family="Jua,sans-serif"';
export type Bg = "yard" | "room" | "sea" | "pond" | "sky" | "table" | "plain";
export interface Item { e: string; x: number; y: number; s?: number; flip?: boolean }

/** 모든 장면이 함께 쓰는 굵은 테두리 필터(같은 내용이라 이름이 겹쳐도 괜찮아요) */
export const DEFS = `<defs><filter id="kkline" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="2" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feColorMatrix in="SourceGraphic" type="saturate" values=".88" result="p"/><feMerge><feMergeNode in="o"/><feMergeNode in="p"/></feMerge></filter></defs>`;

const st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const BG: Record<Bg, string> = {
  yard: `<rect width="320" height="200" fill="#d8f0ff"/><circle cx="282" cy="34" r="20" fill="#ffe08a" ${st}/><path d="M40 40q8-16 24-8q12-10 22 4q14 0 12 12h-58q-8-4 0-8z" fill="#fff" ${st}/><path d="M0 92q80-26 160-6t160-4v118h-320z" fill="#c4eab0" ${st}/><path d="M24 188l6-10m6 10l-4-12M268 120l5-9m5 9l-3-11" stroke="#7cbf6a" stroke-width="3" stroke-linecap="round"/>`,
  room: `<rect width="320" height="200" fill="#fff1d9"/><rect x="214" y="22" width="76" height="58" rx="8" fill="#d8f0ff" ${st}/><path d="M252 22v58M214 51h76" ${st}/><path d="M0 146h320v54h-320z" fill="#f4cfa6" ${st}/><path d="M40 146l-20 54M120 146l-8 54M200 146l8 54M280 146l20 54" stroke="#e2b788" stroke-width="2"/>`,
  sea: `<rect width="320" height="200" fill="#d8f0ff"/><circle cx="46" cy="34" r="18" fill="#ffe08a" ${st}/><path d="M0 70q20-10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0v130h-320z" fill="#a8dcf5" ${st}/><path d="M0 170q80-16 160-4t160-2v36h-320z" fill="#ffe7b3" ${st}/>`,
  pond: `<rect width="320" height="200" fill="#d8f0ff"/><path d="M0 70q80-22 160-4t160-4v138h-320z" fill="#c4eab0" ${st}/><ellipse cx="160" cy="140" rx="120" ry="44" fill="#a8dcf5" ${st}/><path d="M80 140q10-6 20 0M200 150q10-6 20 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  sky: `<rect width="320" height="200" fill="#d8f0ff"/><path d="M30 60q8-16 24-8q12-10 22 4q14 0 12 12h-58q-8-4 0-8zM210 40q8-16 24-8q12-10 22 4q14 0 12 12h-58q-8-4 0-8z" fill="#fff" ${st}/><path d="M0 176q80-12 160 0t160 0v24h-320z" fill="#c4eab0" ${st}/>`,
  table: `<rect width="320" height="200" fill="#fff1d9"/><path d="M34 178v20M286 178v20" ${st} stroke-width="8"/><path d="M34 22h252l28 142h-308z" fill="#f6c88f" ${st}/><path d="M6 164h308v16h-308z" fill="#e2a868" ${st}/>`,
  plain: `<rect width="320" height="200" rx="18" fill="#fffaf0"/>`
};

/** 부품 하나(이모지 그림이 없으면 글자로) */
export function part(it: Item) {
  const s = it.s ?? 40, x = it.x - s / 2, y = it.y - s / 2;
  const k = emojiKey(it.e);
  const fl = it.flip ? ` transform="translate(${2 * it.x} 0) scale(-1 1)"` : "";
  const pe = paintedEmoji(k);
  if (pe) return `<image href="${pe}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s}" height="${s}"${fl}/>`;
  if (hasEmojiArt(it.e)) return `<image href="emoji/${k}.svg" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s}" height="${s}" ${TOY_EMOJI_KEYS.has(k) ? "" : ' filter="url(#kkline)"'}${fl}/>`;
  return `<text x="${it.x}" y="${(it.y + s * 0.35).toFixed(1)}" font-size="${s}" text-anchor="middle">${it.e}</text>`;
}

/** 장면 하나(SVG) */
export function scene(bg: Bg, items: Item[], label: string, extra = "", over = "", w = 320) {
  return `<svg class="scene" viewBox="0 0 320 200" width="${w}" height="${Math.round((w * 200) / 320)}" role="img" aria-label="${label}">${DEFS}<g>${BG[bg]}</g>${extra}${items.map(part).join("")}${over}<rect x="1.5" y="1.5" width="317" height="197" rx="18" fill="none" ${st}/></svg>`;
}

/** 겹치지 않게 흩어 놓을 자리(칸을 나눠 섞은 뒤 조금씩 흔들어요) */
export function spots(n: number, box: [number, number, number, number], size: number): [number, number][] {
  const [x0, y0, x1, y1] = box, c = size + 6;
  const cols = Math.max(1, Math.floor((x1 - x0) / c)), rows = Math.max(1, Math.floor((y1 - y0) / c));
  const cells: [number, number][] = [];
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) cells.push([x0 + c * q + c / 2, y0 + c * r + c / 2]);
  const ox = (x1 - x0 - cols * c) / 2, oy = (y1 - y0 - rows * c) / 2;
  const j = Math.max(0, (c - size) / 2 - 1);
  return sh(cells).slice(0, n).map(([x, y]) => [x + ox + (Math.random() * 2 - 1) * j, y + oy + (Math.random() * 2 - 1) * j]);
}
/** 몇 개까지 한 장면에 놓을 수 있는지에 맞춘 크기 */
export const sizeFor = (n: number) => (n <= 6 ? 44 : n <= 10 ? 38 : n <= 16 ? 32 : 28);
const AREA: Record<Bg, [number, number, number, number]> = {
  yard: [8, 92, 312, 196], room: [8, 100, 312, 196], sea: [8, 76, 312, 168], pond: [8, 72, 312, 196], sky: [8, 10, 312, 170], table: [38, 28, 282, 160], plain: [8, 8, 312, 192]
};
/** 여러 종류를 개수만큼 흩어 놓은 장면 */
export function crowd(bg: Bg, groups: [string, number][], label: string) {
  const total = groups.reduce((a, g) => a + g[1], 0);
  let size = sizeFor(total), pos = spots(total, AREA[bg], size);
  while (pos.length < total && size > 20) { size -= 3; pos = spots(total, AREA[bg], size); }
  if (pos.length < total) pos = spots(total, AREA.plain, size);
  const items: Item[] = [];
  let i = 0;
  for (const [e, n] of groups) for (let k = 0; k < n; k++) { const p = pos[i++]; items.push({ e, x: p[0], y: p[1], s: size, flip: Math.random() < 0.3 }); }
  return scene(bg, sh(items), label);
}

// ── 위치(위·아래·안·옆) ──
export type Pos = "위" | "아래" | "안" | "옆";
export const POS_EN: Record<Pos, string> = { 위: "on", 아래: "under", 안: "in", 옆: "next to" };
const TABLE = `<path d="M96 112h128l6 14h-140z" fill="#f6c88f" ${st}/><path d="M104 126v58M216 126v58" ${st} stroke-width="7"/>`;
const BOX_BACK = `<path d="M116 118l18-16h76l-18 16z" fill="#e7b37a" ${st}/>`;
const BOX_FRONT = `<path d="M116 118h76v62h-76z" fill="#f3c48c" ${st}/><path d="M192 118l18-16v62l-18 16z" fill="#dca06a" ${st}/><path d="M140 134h28" ${st}/>`;
const BOX_SHUT = `<path d="M116 118l18-16h76l-18 16z" fill="#f6d2a2" ${st}/>` + BOX_FRONT;
/** 56단계: 한 장으로 그린 장면 그림(art/qscene/<이름>.webp, 16:10). width/height는 320×200이라 보기 칸에서는 작게 줄여 써요 */
export const qpic = (name: string, alt: string, flip = false) =>
  `<svg class="scene qscene" viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="${alt}"><image href="art/qscene/${name}.webp" width="320" height="200" preserveAspectRatio="xMidYMid slice"${flip ? ' transform="matrix(-1 0 0 1 320 0)"' : ""}/><rect x="1.5" y="1.5" width="317" height="197" rx="16" fill="none" stroke="${INK}" stroke-width="3"/></svg>`;
const POS_ANI: Record<string, string> = { "🐱": "cat", "🐶": "dog", "🐰": "rabbit", "🦆": "duck" };
const POS_KEY: Record<Pos, string> = { 위: "on", 아래: "under", 안: "in", 옆: "next" };
/** 물건(thing)이 탁자/상자의 어디에 있는지 보여 줘요(고양이·강아지·토끼·오리는 그린 그림) */
export function posScene(e: string, p: Pos, ref: "탁자" | "상자" = p === "안" ? "상자" : p === "아래" ? "탁자" : Math.random() < 0.5 ? "탁자" : "상자") {
  const lbl = `${e}${ref} ${p}`;
  if (POS_ANI[e]) return qpic(`pos-${POS_ANI[e]}-${ref === "탁자" ? "table" : "box"}-${POS_KEY[p]}`, lbl);
  if (ref === "탁자") {
    const it: Item = p === "위" ? { e, x: 160, y: 82, s: 60 } : p === "아래" ? { e, x: 160, y: 160, s: 46 } : { e, x: 266, y: 152, s: 62 };
    return scene("room", [it], lbl, TABLE);
  }
  if (p === "안") return scene("room", [{ e, x: 160, y: 108, s: 54 }], lbl, BOX_BACK, BOX_FRONT);
  const it: Item = p === "위" ? { e, x: 160, y: 74, s: 60 } : { e, x: 266, y: 152, s: 62 };
  return scene("room", [it], lbl, BOX_SHUT);
}

// ── 비교: 시소(무게) · 연필(길이) ──
/** 시소: 무거운 쪽(heavy)이 아래로 내려가요. heavyLeft=true면 왼쪽이 무거워요 */
const SEESAW: Record<string, string> = { "🍉": "watermelon", "📚": "books", "🐘": "elephant", "🎃": "pumpkin", "🧱": "brick", "🐻": "bear" };
export function seesaw(left: string, right: string, heavyLeft: boolean) {
  const heavy = heavyLeft ? left : right;
  // 그린 그림은 왼쪽이 무거운 모습 하나 → 오른쪽이 무거우면 좌우로 뒤집어요
  if (SEESAW[heavy]) return qpic(`seesaw-${SEESAW[heavy]}`, `${left} ${right} 시소`, !heavyLeft);
  const a = heavyLeft ? -12 : 12, // SVG에서 양수 각도는 오른쪽이 내려가요
    r = (a * Math.PI) / 180;
  const ex = (d: number) => [160 + d * Math.cos(r), 150 + d * Math.sin(r)];
  const [lx, ly] = ex(-110), [rx, ry] = ex(110);
  const beam = `<g transform="rotate(${a} 160 150)"><rect x="40" y="144" width="240" height="12" rx="6" fill="#ffb4c8" ${st}/></g><path d="M146 186l14-34 14 34z" fill="#9fd0ff" ${st}/>`;
  return scene("yard", [{ e: left, x: lx, y: ly - 28, s: 50 }, { e: right, x: rx, y: ry - 28, s: 50, flip: true }], `${left} ${right} 시소`, beam);
}
const PEN = ["#ff8fab", "#8fd3ff", "#ffd166", "#95d5b2"];
/** 색연필 길이 비교(len은 칸 수 2~9) */
export function pencils(lens: number[], names: string[]) {
  const rows = lens.map((l, i) => {
    const y = 30 + i * 44, w = 24 + l * 26;
    return `<text x="12" y="${y + 20}" font-size="22" fill="${INK}" ${FONT}>${names[i]}</text><path d="M44 ${y}h${w}l22 14-22 14h-${w}z" fill="${PEN[i % 4]}" ${st}/><path d="M${44 + w} ${y}l22 14-22 14z" fill="#ffe7c2" ${st}/><path d="M${60 + w} ${y + 10}l6 4-6 4z" fill="${INK}"/>`;
  }).join("");
  return `<svg class="scene" viewBox="0 0 320 ${40 + lens.length * 44}" width="320" height="${40 + lens.length * 44}" role="img" aria-label="색연필 길이">${`<rect x="1.5" y="1.5" width="317" height="${37 + lens.length * 44}" rx="18" fill="#fffaf0" ${st}/>`}${`<path d="M44 14v${lens.length * 44 + 14}" stroke="#c9b8a6" stroke-width="2" stroke-dasharray="5 5"/>`}${rows}</svg>`;
}

// ── 모양으로 만든 그림 ──
export interface ShapePic { name: string; e: string; parts: Record<"동그라미" | "세모" | "네모", number>; svg: string }
const sp = (inner: string, label: string) => `<svg class="scene" viewBox="0 0 200 160" width="220" height="176" role="img" aria-label="${label}"><rect x="1.5" y="1.5" width="197" height="157" rx="18" fill="#fffaf0" ${st}/>${inner}</svg>`;
export const SHAPE_PICS: ShapePic[] = [
  { name: "집", e: "🏠", parts: { 동그라미: 0, 세모: 1, 네모: 2 }, svg: sp(`<path d="M50 70h100v70h-100z" fill="#ffd6a5" ${st}/><path d="M40 72l60-50 60 50z" fill="#ff8fab" ${st}/><path d="M86 100h28v40h-28z" fill="#9fd0ff" ${st}/>`, "모양으로 만든 집") },
  { name: "나무", e: "🌲", parts: { 동그라미: 0, 세모: 2, 네모: 1 }, svg: sp(`<path d="M100 16l44 50h-88z" fill="#95d5b2" ${st}/><path d="M100 46l54 60h-108z" fill="#74c69d" ${st}/><path d="M88 106h24v40h-24z" fill="#c8a27a" ${st}/>`, "모양으로 만든 나무") },
  { name: "눈사람", e: "⛄", parts: { 동그라미: 2, 세모: 1, 네모: 0 }, svg: sp(`<circle cx="100" cy="112" r="34" fill="#fff" ${st}/><circle cx="100" cy="58" r="24" fill="#fff" ${st}/><path d="M100 56l22 6-22 6z" fill="#ffa94d" ${st}/>`, "모양으로 만든 눈사람") },
  { name: "자동차", e: "🚗", parts: { 동그라미: 2, 세모: 0, 네모: 2 }, svg: sp(`<path d="M30 74h140v44h-140z" fill="#ff8fab" ${st}/><path d="M62 40h70v34h-70z" fill="#9fd0ff" ${st}/><circle cx="62" cy="122" r="16" fill="#8d99ae" ${st}/><circle cx="140" cy="122" r="16" fill="#8d99ae" ${st}/>`, "모양으로 만든 자동차") },
  { name: "로켓", e: "🚀", parts: { 동그라미: 1, 세모: 3, 네모: 1 }, svg: sp(`<path d="M80 50h40v80h-40z" fill="#e9ecef" ${st}/><path d="M80 52l20-38 20 38z" fill="#ff8fab" ${st}/><path d="M80 104l-22 30h22z" fill="#ffd166" ${st}/><path d="M120 104l22 30h-22z" fill="#ffd166" ${st}/><circle cx="100" cy="80" r="12" fill="#9fd0ff" ${st}/>`, "모양으로 만든 로켓") },
  { name: "물고기", e: "🐟", parts: { 동그라미: 2, 세모: 1, 네모: 0 }, svg: sp(`<circle cx="90" cy="80" r="44" fill="#ffd166" ${st}/><path d="M132 80l40-30v60z" fill="#ffa94d" ${st}/><circle cx="68" cy="70" r="8" fill="#fff" ${st}/>`, "모양으로 만든 물고기") }
];

// ── 리듬 카드: L 긴 소리(손뼉 한 번 길게) · S 짧은 소리 ──
export function rhythmCard(seq: string) {
  const items = [...seq].map((c, i) => c === "L"
    ? `<rect x="${10 + i * 52}" y="20" width="40" height="22" rx="11" fill="#ff8fab" ${st}/>`
    : `<circle cx="${30 + i * 52}" cy="31" r="10" fill="#8fd3ff" ${st}/>`).join("");
  const w = 20 + seq.length * 52;
  return `<svg class="rhy" viewBox="0 0 ${w} 62" width="${Math.min(240, w * 1.1)}" height="62" role="img" aria-label="${[...seq].map((c) => (c === "L" ? "길게" : "짧게")).join(" ")}">${items}</svg>`;
}

/** 줄 세우기 장면(왼쪽→오른쪽): 순서·왼쪽/오른쪽 문제 */
export function lineScene(es: string[]) {
  const n = es.length, s = n <= 4 ? 54 : n <= 6 ? 46 : 38, gap = 300 / n;
  return scene("yard", es.map((e, i) => ({ e, x: 10 + gap * (i + 0.5), y: 150, s })), es.join(" "));
}
