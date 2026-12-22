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
