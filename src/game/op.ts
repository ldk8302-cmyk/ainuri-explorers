/**
 * 🛠️ 관리자 모드(39단계)
 * - 선생님 화면(비밀번호)에서만 들어가요
 * - 모든 지역·놀이·아이템·스티커가 열리고, 티켓·포인트·놀이 횟수가 넉넉해요
 * - 기록은 남기지 않아요: 이 기기(localStorage)에도, 서버(구글 시트)에도 저장하지 않고 친구 목록에도 안 보여요
 *   새로 고침하거나 ‘나가기’를 누르면 관리자 기록은 사라져요
 */
import { ITEMS } from "../data/items";
import { STK } from "../data/stickers";
import { GROW_AT } from "./grow";
import { blank, normalize, type Player } from "./player";
import { REG_N, setSteps } from "./map";

export const OP_ID = "__op";
export const isOp = (id: string | null | undefined) => id === OP_ID;

export function opPlayer(g: "m" | "f" = "f"): Player {
  const p = normalize(OP_ID, Object.assign(blank(OP_ID), { n: "관리자", g }));
  setSteps(p, Array(REG_N).fill(4));
  p.lo = REG_N * 4; p.xp = 99999; p.pt = 999999; p.stars = 999; p.tk = 999; p.nu = GROW_AT[GROW_AT.length - 1];
  p.own = ITEMS.map((i) => i.id);
  p.stk = STK.map((s) => s[0]);
  p.ts = Date.now();
  return p;
}

/** 관리자가 놀면서 이 기기에 남긴 놀이 기록(놀이 횟수·그림 등)도 지워요 */
export function opWipe() {
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.includes(OP_ID)) localStorage.removeItem(k); }
  } catch { /* */ }
}
