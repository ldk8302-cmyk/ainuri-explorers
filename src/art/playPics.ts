/**
 * 🎨 36단계: 놀이방 · 그림책 12권 그림을 "이미 그린 그림"으로 보여 줘요(돈 들이지 않고)
 * - 순서: 놀이방용 새 그림(it-pl-<키>) → 퀴즈 그림(em-<이모지>) → 물건(it-) · 캐릭터(ch-) → 비슷한 그림 → 원래 SVG
 * - 선생님이 Gemini 앱에서 만든 그림을 scripts/art/process.py 로 넣으면 목록(painted-list.ts)이 바뀌고, 여기서 저절로 새 그림을 써요
 */
import { PAINTED_ITEMS, PAINTED_CHARS, PAINTED_EMOJI } from "./painted-list";
import { TOY_EMOJI } from "./toyEmoji";
import { TOYS, toyArt, toyAt, silhouette } from "./toy";
import { dinoArt, vehArt } from "./fun";

const IT = new Set(PAINTED_ITEMS), CH = new Set(PAINTED_CHARS), EM = new Set(PAINTED_EMOJI);
const kc = (s: string) => [...s].map((c) => c.codePointAt(0)!.toString(16)).filter((h) => h !== "fe0f").join("-");
const BY_TOY: Record<string, string[]> = {};
for (const [e, k] of Object.entries(TOY_EMOJI)) (BY_TOY[k] ||= []).push(kc(e));
/** 꼭 맞는 그림이 아직 없을 때 쓰는 비슷한 그림 */
const NEAR: Record<string, string> = {
  bear: "ch:bear", bunny: "ch:bunny", pig: "ch:pig1", frog: "it:toad", cupcake: "it:cake", boat: "em:1f6a2",
  key: "em:1f511", palette: "em:1f3a8", pencil: "em:270f", cat: "it:cat", ball: "it:ball", star: "it:star", crown: "it:crown", castle: "it:castle"
};
/** 그린 그림이 어색해서(눈사람이 짚 인형처럼 보여요) 원래 그림을 쓰는 것 */
const SKIP = new Set(["snowman"]);
const url = (ref: string) => {
  const [t, k] = ref.split(":");
  if (t === "it" && IT.has(k)) return `art/items/it-${k}.webp`;
  if (t === "ch" && CH.has(k)) return `art/chars/ch-${k}.webp`;
  if (t === "em" && EM.has(k)) return `art/emoji/${k}.webp`;
  return "";
};
const cache: Record<string, string> = {};
/** 그림 친구(TOYS 키) → 그린 그림 주소, 없으면 "" */
export function picUrl(k: string): string {
  if (k in cache) return cache[k];
  if (SKIP.has(k)) return (cache[k] = "");
  let u = url("it:pl-" + k);
  for (const c of BY_TOY[k] || []) if (!u) u = url("em:" + c);
  if (!u && NEAR[k]) u = url(NEAR[k]);
  if (!u) u = url("it:" + k) || url("ch:" + k);
  return (cache[k] = u);
}
const alt = (k: string) => TOYS[k]?.n || "";
/** 그림 한 장(img) — 없으면 원래 SVG */
export function toyPic(k: string, size = 80, cls = "toy") {
  const u = picUrl(k);
  return u ? `<img class="${cls} pic" src="${u}" width="${size}" height="${size}" alt="${alt(k)}" draggable="false" loading="lazy" decoding="async">` : toyArt(k, size, 0, cls);
}
/** SVG 안에 놓는 그림(장면 · 숨은 그림) */
export function toyPicAt(k: string, x: number, y: number, s: number, v = 0, flip = false, grow = 1.15) {
  const u = picUrl(k);
  if (!u) return toyAt(k, x, y, s, v, flip);
  const z = s * grow;
  const fl = flip ? ` transform="translate(${(2 * x).toFixed(1)} 0) scale(-1 1)"` : "";
  return `<image href="${u}" x="${(x - z / 2).toFixed(1)}" y="${(y - z / 2).toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}" preserveAspectRatio="xMidYMid meet"${fl}/>`;
}
/** 그림자(까맣게) */
export function toySil(k: string, size = 120) {
  const u = picUrl(k);
  return u ? `<img class="toy sil pic" src="${u}" width="${size}" height="${size}" alt="그림자" draggable="false">` : silhouette(k, size);
}
/** 공룡 · 탈것(그린 그림이 생기면 it-dino-<키> · it-veh-<키>) */
export function dinoPic(k: string, size = 150, label = "공룡") {
  const u = url("it:dino-" + k);
  return u ? `<img class="dino pic" src="${u}" width="${size}" height="${Math.round(size * 0.75)}" alt="${label}" draggable="false">` : dinoArt(k, size, label);
}
export function vehPic(k: string, size = 150, label = "자동차") {
  const u = url("it:veh-" + k);
  return u ? `<img class="veh pic" src="${u}" width="${size}" height="${Math.round(size * 0.75)}" alt="${label}" draggable="false">` : vehArt(k, size, label);
}
