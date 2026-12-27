/**
 * 🛍️ 38단계: 상점 아이템 · 동물 친구 · 인형 · 배경 그림(선생님이 무료로 만든 92장)
 * - 상점 칸: it-shop-<아이템 id> 그림
 * - 꾸민 모습: 인형(dl) · 동물 친구(pe) · 배경(sc)은 몸에 겹치지 않아서 그린 그림으로 보여 줘요
 *   (입는 옷 · 모자 · 머리 · 얼굴은 몸에 맞춰 그려야 해서 그대로 SVG)
 */
import { PAL_BOX } from "./pals";
import { ITEMS } from "../data/items";
import { PAINTED_CHARS, PAINTED_ITEMS, PAINTED_SCENE_BG } from "./painted-list";

const IT = new Set(PAINTED_ITEMS), SC = new Set(PAINTED_SCENE_BG), CH = new Set(PAINTED_CHARS);
/** 아이템 값(v) → 아이템 id (인형 · 동물 친구 · 배경) */
const BYV: Record<string, string> = {};
for (const i of ITEMS) if (["dl", "bg", "pe", "sc"].includes(i.slot)) BYV[i.slot + ":" + i.v] = i.id;

/** Pu언니 인형(d_pu_*)은 캐릭터 그림 ch-pu-* */
export const isPu = (id: string) => id.startsWith("d_pu_");
/** 🐱 코로 동물 친구(e_ko1~8)는 코로 스티커 그림 r1~r8 */
export const isKo = (id: string) => id.startsWith("e_ko");
export const shopPicUrl = (id: string) => {
  if (isKo(id)) return `art/stickers/r${id.slice(4)}.webp`;
  if (isPu(id)) { const k = "pu-" + id.slice(5); return CH.has(k) ? `art/chars/ch-${k}.webp` : ""; }
  return IT.has("shop-" + id) ? `art/items/it-shop-${id}.webp` : "";
};
/** 손가방 그림(상점 그림 그대로) */
export const bagUrl = (v: string) => shopPicUrl(BYV["bg:" + v] || "");
export const dollUrl = (v: string) => shopPicUrl(BYV["dl:" + v] || "");
/** 인형 · 동물 그림에서 진짜 그림이 있는 자리 */
export const palBox = (slot: "dl" | "pe", v: string) => PAL_BOX[BYV[slot + ":" + v] || ""];
export const petUrl = (v: string) => shopPicUrl(BYV["pe:" + v] || "");
export const sceneUrl = (v: string) => { const id = BYV["sc:" + v]; return id && SC.has("sc-" + id) ? `art/scenes/sc-${id}.webp` : ""; };

/** 처음 옷(남·여)도 손까지 그린 그림이 있어요. 색·무늬가 처음 그대로일 때만 */
export function starterWorn(c: { oi?: string; ot: string; oc: string; dc: string; cd?: string; jg?: string }): string {
  if (c.oi || c.jg) return "";
  if (c.cd) return "";
  if (c.ot === "tee" && c.oc === "#3a86ff" && c.dc === "dino") return "o_base_m";
  if (c.ot === "dress" && c.oc === "#ff8fb8" && c.dc === "heart") return "o_base_f";
  return "";
}
/** 입은 옷 그림: 아이템 기본 색 그대로일 때만(옷 색을 바꾸면 예전처럼 SVG) */
export const outfitUrl = (id: string | undefined, oc: string) => {
  if (id && /^o_base_/.test(id)) return `art/wear/wr-${id}.webp`; // 처음 옷(상점에는 없어요)
  const it = id ? ITEMS.find((i) => i.id === id) : undefined;
  return it && it.v?.c === oc ? shopPicUrl(it.id) : "";
};
/** 옷 그림에서 옷이 있는 곳(384px 기준 x0,y0,x1,y1) + 왼쪽 소매 끝(x,y) — 몸에 맞출 때 써요 */
export const OUTFIT_BB: Record<string, number[]> = {"o_astro": [46, 20, 338, 364, 70, 191], "o_ball": [66, 20, 317, 364, 99, 130], "o_bear": [20, 24, 364, 359, 63, 230], "o_car": [20, 38, 364, 346, 66, 181], "o_dino": [20, 34, 364, 350, 67, 180], "o_dress": [20, 21, 364, 363, 67, 232], "o_fairy": [20, 36, 364, 348, 60, 228], "o_fire": [84, 20, 300, 364, 108, 171], "o_flower": [20, 32, 364, 352, 66, 229], "o_gown": [20, 37, 364, 347, 57, 228], "o_hanbok": [38, 20, 346, 364, 83, 232], "o_heart": [20, 32, 364, 351, 65, 228], "o_hood": [22, 20, 361, 364, 57, 232], "o_ice": [20, 46, 364, 338, 57, 226], "o_rain": [20, 33, 364, 351, 55, 229], "o_robot": [20, 37, 364, 347, 65, 180], "o_santa": [20, 34, 364, 350, 55, 228], "o_sport": [79, 20, 304, 364, 93, 164], "o_star": [20, 56, 364, 328, 56, 223], "o_tee": [20, 42, 364, 342, 67, 190]};

/** 👕 40단계: 옷 그림의 왼쪽 소매 끝(384px 기준 x,y) — 팔·손을 여기에 맞춰요(그림을 하나하나 보고 정했어요) */
export const ARM_AT: Record<string, [number, number]> = {
  o_tee: [39, 161], o_car: [39, 153], o_dino: [39, 151], o_robot: [39, 151], o_ball: [86, 104],
  o_dress: [122, 100], o_fairy: [100, 70], o_flower: [80, 90], o_gown: [106, 80], o_heart: [70, 108], o_ice: [120, 102], o_star: [114, 102],
  o_astro: [55, 180], o_fire: [96, 168], o_sport: [88, 160], o_hanbok: [48, 176],
  o_bear: [26, 314], o_hood: [28, 328], o_rain: [26, 318], o_santa: [26, 314],
};
/** 👕 41단계: 입은 옷 그림(옷 + 팔 + 손 + 손가락, art/wear/wr-<id>.webp) — 캐릭터 좌표 [x, y, 너비, 높이].
 *  두 손 가운데를 (28.4, 99.2) · (71.6, 99.2)에 맞춰 계산했어요(scripts/art/worn.py). 공주 드레스 3벌은 목~바닥(62.5~122.5)에 맞춰요 */
export const WORN_FIT: Record<string, [number, number, number, number]> = {"o_scuba": [23.85, 61.83, 52.59, 58.44], "o_base_f": [23.4, 63.82, 53.36, 52.56], "o_base_m": [23.16, 64.84, 53.78, 50.0], "o_ballet": [21.9, 66.32, 56.98, 51.41], "o_over": [23.37, 65.05, 53.56, 50.05], "o_raincoat": [23.85, 60.37, 52.59, 59.9], "o_chef": [23.85, 60.18, 52.59, 60.1], "o_denim": [23.85, 60.57, 52.59, 59.71], "o_dinosuit": [23.85, 59.1, 52.59, 61.27], "o_dobok": [23.85, 61.64, 52.59, 58.63], "o_doctor": [23.95, 61.25, 52.49, 59.02], "o_hanboy": [23.85, 60.18, 52.59, 61.85], "o_knight": [23.85, 63.59, 52.59, 56.68], "o_knit": [23.85, 62.71, 52.59, 57.56], "o_pajama": [23.85, 60.57, 52.59, 59.71], "o_pilot": [23.85, 60.27, 52.59, 60.0], "o_pirate": [23.85, 63.1, 52.59, 57.27], "o_police": [23.85, 61.44, 52.59, 58.83], "o_puffer": [23.85, 60.08, 52.59, 60.2], "o_sailor": [23.27, 65.05, 53.76, 50.05], "o_school": [22.68, 66.13, 55.32, 51.61], "o_swim": [23.27, 65.05, 53.66, 50.05], "o_trench": [23.85, 60.08, 52.59, 60.29], "o_bee": [22.68, 66.42, 54.93, 51.22], "o_coatdress": [22.39, 65.93, 55.8, 51.8], "o_denimskirt": [22.29, 66.81, 55.61, 50.93], "o_magician": [22.68, 66.13, 54.83, 51.61], "o_mermaid": [22.39, 66.61, 55.61, 51.02], "o_rainskirt": [22.1, 66.42, 56.29, 51.22], "o_strawdress": [22.29, 66.52, 55.8, 51.12], "o_baseball": [23.27, 65.05, 53.76, 50.05], "o_basket": [23.27, 65.25, 53.76, 49.85], "o_bolthero": [23.85, 60.18, 52.59, 60.1], "o_explorer": [23.85, 60.47, 52.59, 59.8], "o_general": [23.85, 60.18, 52.59, 60.1], "o_hwarang": [23.85, 60.57, 52.59, 59.8], "o_moonhero": [23.85, 61.83, 52.59, 58.44], "o_ninja": [23.76, 62.13, 52.88, 58.15], "o_prince": [23.85, 61.64, 52.59, 58.73], "o_racer": [23.85, 60.18, 52.59, 60.1], "o_rider": [23.85, 60.37, 52.59, 59.9], "o_robosuit": [23.85, 60.37, 52.59, 60.0], "o_astro": [21.67, 58.11, 56.06, 58.07],  "o_ball": [22.82, 63.9, 54.52, 56.11],  "o_bear": [23.23, 54.74, 53.63, 54.18],  "o_car": [22.73, 58.99, 54.34, 51.86],  "o_dino": [22.94, 64.6, 54.34, 55.04],  "o_dress": [23.55, 62.0, 52.19, 51.4],  "o_fairy": [15.9, 54.03, 70.06, 63.59],  "o_fire": [23.41, 61.28, 52.52, 61.29],  "o_flower": [20.04, 66.05, 60.02, 55.8],  "o_gown": [16.72, 62.5, 66.57, 60.0],  "o_hanbok": [23.49, 59.83, 53.41, 61.27],  "o_heart": [22.16, 66.18, 56.06, 51.65],  "o_hood": [24.16, 57.83, 52.86, 56.17],  "o_ice": [14.6, 62.5, 70.79, 60.0],  "o_rain": [22.69, 53.73, 55.03, 48.44],  "o_robot": [24.33, 63.86, 52.06, 51.88],  "o_santa": [22.72, 57.01, 53.23, 50.01],  "o_sport": [23.71, 60.03, 52.66, 60.21],  "o_star": [12.02, 62.5, 75.97, 60.0],  "o_tee": [23.22, 65.1, 53.75, 50.08]};
/** 👕 새 옷 → 바탕이 된 옷(다리 내림이 같아요. 자리를 따로 적지 않은 옷은 그림 자리도 똑같아요) */
export const BASE_OF: Record<string, string> = { o_stripe: "o_tee", o_dotty: "o_tee", o_check: "o_tee", o_rbow: "o_tee", o_berry: "o_tee", o_train: "o_tee", o_lion: "o_tee", o_whale: "o_tee", o_rocket: "o_tee", o_uni: "o_tee", o_koro: "o_tee", o_puu: "o_tee", o_bred: "o_ball", o_bgreen: "o_ball", o_spink: "o_sport", o_snavy: "o_sport", o_sorange: "o_sport", o_hpink: "o_hood", o_hsky: "o_hood", o_hlemon: "o_hood", o_hnight: "o_hood", o_bpink: "o_bear", o_bgray: "o_bear", o_fsky: "o_flower", o_flav: "o_flower", o_fwhite: "o_flower", o_hmint: "o_heart", o_hblue: "o_heart", o_hanblue: "o_hanbok", o_rescue: "o_fire", o_fpink: "o_fairy", o_fblue: "o_fairy", o_gmint: "o_ice", o_gnight: "o_ice", o_over: "o_tee", o_raincoat: "o_sport", o_ballet: "o_heart", o_basket: "o_tee", o_baseball: "o_tee", o_rider: "o_sport", o_explorer: "o_sport", o_ninja: "o_sport", o_racer: "o_sport", o_hwarang: "o_sport", o_prince: "o_sport", o_bolthero: "o_sport", o_moonhero: "o_sport", o_robosuit: "o_sport", o_general: "o_sport", o_denimskirt: "o_heart", o_bee: "o_heart", o_strawdress: "o_heart", o_rainskirt: "o_heart", o_coatdress: "o_heart", o_mermaid: "o_heart", o_magician: "o_heart", o_swim: "o_tee", o_sailor: "o_tee", o_pajama: "o_sport", o_knit: "o_sport", o_denim: "o_sport", o_puffer: "o_sport", o_trench: "o_sport", o_school: "o_heart", o_hanboy: "o_sport", o_chef: "o_sport", o_dobok: "o_sport", o_doctor: "o_sport", o_police: "o_sport", o_pilot: "o_sport", o_pirate: "o_sport", o_dinosuit: "o_sport", o_knight: "o_sport" };
for (const id in BASE_OF) { const b = BASE_OF[id]; WORN_FIT[id] ||= WORN_FIT[b]; OUTFIT_BB[id] ||= OUTFIT_BB[b]; ARM_AT[id] ||= ARM_AT[b]; }
/** 윗옷 밑단 너비(384px 기준 x0,x1) — 아래 반바지를 윗옷 폭에 맞춰요 */
export const HEM_AT: Record<string, [number, number]> = {
  o_tee: [84, 297], o_car: [80, 300], o_dino: [82, 300], o_robot: [81, 299],
  o_bear: [104, 279], o_hood: [98, 285], o_rain: [97, 284], o_santa: [98, 284],
};
/** 🎩 40단계: 캐릭터에 입히는 그림(정면) — art/wear/<id>.webp, 값은 가로÷세로 */
export const WEAR_ASP: Record<string, number> = {"s_ballet": 1.220, "s_fins": 1.117, "s_dino": 1.290, "s_fur": 1.063, "s_glass": 1.226, "s_light": 1.292, "s_rocket": 1.067, "s_soccer": 1.269, "a_crown": 1.28, "k_blue": 1.335, "k_purple": 1.239, "k_red": 1.482, "s_astro": 1.071, "s_blue": 1.191, "s_boot": 1.057, "s_pink": 1.234, "s_red": 1.187, "s_white": 1.288, "t_bearb": 1.211, "t_beret": 1.591, "t_bucket": 1.221, "t_flap": 1.176, "t_gray": 1.24, "t_pilot": 1.159, "t_rainb": 0.949, "t_wizard": 1.177, "t_beanie": 0.961, "t_bunny": 1.247, "t_cap": 1.355, "t_cat": 1.231, "t_deer": 0.967, "t_dino": 0.866, "t_fire": 1.155, "t_grad": 1.47, "t_helmet": 0.995, "t_magic": 1.216, "t_party": 0.88, "t_santa": 1.326, "t_straw": 1.728};
const wearOf = (slot: string, ok: (v: any) => boolean) => { const it = ITEMS.find((i) => i.slot === slot && ok(i.v)); return it && WEAR_ASP[it.id] ? it.id : ""; };
/** 그림 한 장을 (가운데 x, 아래 y, 너비)로 놓아요 */
export function wearImg(id: string, cx: number, bottom: number, w: number, extra = "", hs = 1) {
  const h = (w / (WEAR_ASP[id] || 1)) * hs;
  return `<image href="art/wear/${id}.webp" x="${(cx - w / 2).toFixed(2)}" y="${(bottom - h).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" preserveAspectRatio="none"${extra}/>`;
}
/** 👓 40단계: 정면 안경 그림(art/wear) — [가로÷세로, 왼 렌즈 가운데 x, 오른 렌즈 가운데 x, 렌즈 구멍 가운데 높이 y] (0~1, 그림 기준 — 렌즈 구멍을 재서 정했어요) */
export const GLASSES: Record<string, [number, number, number, number]> = {
  a_glass: [976 / 332, 0.287, 0.702, 0.505], a_heart: [841 / 318, 0.259, 0.743, 0.507],
  a_round: [761 / 310, 0.244, 0.754, 0.497], a_sun: [897 / 329, 0.26, 0.734, 0.503],
};
/** 🕶️ 안경다리: 안경테 옆에서 귀 위까지 이어지는 짧은 다리 — [테 높이 y, 굵기, 색, 테두리 색] */
const LEGS: Record<string, [number, number, string, string]> = {
  a_glass: [44.4, 2.1, "#7a3d22", "#4a2413"], a_sun: [42.6, 2.6, "#45403f", "#231f20"], a_heart: [43.6, 2.3, "#ee5a48", "#a5362a"], a_round: [45.6, 1.7, "#e0a83a", "#93661a"],
};
/** 귀 위(EARX, EARY)에서 살짝 아래로 꺾여 귀 뒤로 들어가요 */
const EARX = 25.6, EARY = 42.6;
function legsOf(id: string, l: number, r: number) {
  const g = LEGS[id]; if (!g) return "";
  const [y, w, c, e] = g, one = (x: number, k: number) => `<path d="M${x.toFixed(2)} ${y}L${50 + k * (50 - EARX - 0.8)} ${EARY}Q${50 + k * (50 - EARX + 0.5)} ${EARY + 0.2} ${50 + k * (50 - EARX + 0.7)} ${EARY + 2.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const pair = (st: string) => `${one(l, -1)} ${st}/>${one(r, 1)} ${st}/>`;
  return pair(`stroke="${e}" stroke-width="${w + 0.9}"`) + pair(`stroke="${c}" stroke-width="${w}"`);
}
/** 🤿 얼굴에 꼭 맞춰 그린 고글: [x, y, 너비, 높이] (scripts/art/scuba_add.py 가 알려 줘요) */
const GOGGLES: Record<string, [number, number, number, number]> = {
  a_ski: [22.81, 33.16, 54.38, 23.10],
  a_swim: [22.81, 37.37, 54.38, 18.09],
  a_scuba: [22.81, 13.21, 55.43, 48.19],
  a_scubain: [27.36, 32.46, 44.11, 23.80],
};
/** 안경 그림을 두 눈(가운데 41·59, 높이 y)에 맞춰 놓아요 */
export function glassesImg(v: string, eyeY = 46, hood = false) {
  const it = ITEMS.find((i) => i.slot === "ac" && i.v === v), g = it && GLASSES[it.id];
  const gid = it?.id === "a_scuba" && hood ? "a_scubain" : it?.id || "", f = GOGGLES[gid]; // 얼굴을 덮는 헬멧 속에서는 숨대롱을 떼요
  if (f) return `<image href="art/wear/${gid}.webp" x="${f[0]}" y="${(f[1] + eyeY - 46).toFixed(2)}" width="${f[2]}" height="${f[3]}" preserveAspectRatio="none"/>`;
  if (!g) return "";
  const [asp, l, r, ly] = g, W = 18 / (r - l), H = W / asp, x = 50 - W * ((l + r) / 2), y = eyeY - H * ly;
  const cut = it!.id === "a_glass" ? W * 0.1 : 1.2; // 갈색 안경은 그림에 붙어 있던 짧은 다리를 잘라 냈어요
  return legsOf(it!.id, x + cut, x + W - cut) + `<image href="art/wear/${it!.id}.webp" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${W.toFixed(2)}" height="${H.toFixed(2)}" preserveAspectRatio="none"/>`;
}
/** 핀: 상점 그림을 그대로 꽂아요 */
export const pinUrl = (v: string) => { const it = ITEMS.find((i) => i.slot === "pn" && i.v === v); return it ? shopPicUrl(it.id) : ""; };
export const hatWear = (v: string) => wearOf("ht", (x) => x === v);
export const shoeWear = (t: string, c: string) => wearOf("sh", (x) => x?.t === t && x?.c === c);
export const capeWear = (c: string) => wearOf("cp", (x) => x === c);
export const crownWear = () => (WEAR_ASP.a_crown ? "a_crown" : "");
