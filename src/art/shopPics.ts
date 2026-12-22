/**
 * 🛍️ 38단계: 상점 아이템 · 동물 친구 · 인형 · 배경 그림(선생님이 무료로 만든 92장)
 * - 상점 칸: it-shop-<아이템 id> 그림
 * - 꾸민 모습: 인형(dl) · 동물 친구(pe) · 배경(sc)은 몸에 겹치지 않아서 그린 그림으로 보여 줘요
 *   (입는 옷 · 모자 · 머리 · 얼굴은 몸에 맞춰 그려야 해서 그대로 SVG)
 */
import { ITEMS } from "../data/items";
import { PAINTED_CHARS, PAINTED_ITEMS, PAINTED_SCENE_BG } from "./painted-list";

const IT = new Set(PAINTED_ITEMS), SC = new Set(PAINTED_SCENE_BG), CH = new Set(PAINTED_CHARS);
/** 아이템 값(v) → 아이템 id (인형 · 동물 친구 · 배경) */
const BYV: Record<string, string> = {};
for (const i of ITEMS) if (["dl", "pe", "sc"].includes(i.slot)) BYV[i.slot + ":" + i.v] = i.id;

/** P언니 인형(d_pu_*)은 캐릭터 그림 ch-pu-* */
export const isPu = (id: string) => id.startsWith("d_pu_");
export const shopPicUrl = (id: string) => {
  if (isPu(id)) { const k = "pu-" + id.slice(5); return CH.has(k) ? `art/chars/ch-${k}.webp` : ""; }
  return IT.has("shop-" + id) ? `art/items/it-shop-${id}.webp` : "";
};
export const dollUrl = (v: string) => shopPicUrl(BYV["dl:" + v] || "");
export const petUrl = (v: string) => shopPicUrl(BYV["pe:" + v] || "");
export const sceneUrl = (v: string) => { const id = BYV["sc:" + v]; return id && SC.has("sc-" + id) ? `art/scenes/sc-${id}.webp` : ""; };

/** 입은 옷 그림: 아이템 기본 색 그대로일 때만(옷 색을 바꾸면 예전처럼 SVG) */
export const outfitUrl = (id: string | undefined, oc: string) => {
  const it = id ? ITEMS.find((i) => i.id === id) : undefined;
  return it && it.v?.c === oc ? shopPicUrl(it.id) : "";
};
/** 옷 그림에서 옷이 있는 곳(384px 기준 x0,y0,x1,y1) + 왼쪽 소매 끝(x,y) — 몸에 맞출 때 써요 */
export const OUTFIT_BB: Record<string, number[]> = {"o_astro": [46, 20, 338, 364, 70, 191], "o_ball": [66, 20, 317, 364, 99, 130], "o_bear": [20, 24, 364, 359, 63, 230], "o_car": [20, 38, 364, 346, 66, 181], "o_dino": [20, 34, 364, 350, 67, 180], "o_dress": [20, 21, 364, 363, 67, 232], "o_fairy": [20, 36, 364, 348, 60, 228], "o_fire": [84, 20, 300, 364, 108, 171], "o_flower": [20, 32, 364, 352, 66, 229], "o_gown": [20, 37, 364, 347, 57, 228], "o_hanbok": [38, 20, 346, 364, 83, 232], "o_heart": [20, 32, 364, 351, 65, 228], "o_hood": [22, 20, 361, 364, 57, 232], "o_ice": [20, 46, 364, 338, 57, 226], "o_rain": [20, 33, 364, 351, 55, 229], "o_robot": [20, 37, 364, 347, 65, 180], "o_santa": [20, 34, 364, 350, 55, 228], "o_sport": [79, 20, 304, 364, 93, 164], "o_star": [20, 56, 364, 328, 56, 223], "o_tee": [20, 42, 364, 342, 67, 190]};
