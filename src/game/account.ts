import { LH0, LS0, LP0, LQ0, blank, type Player } from "./player";
import { today } from "../core/util";

/**
 * 내 기록 관리: 점수·포인트 초기화 / 캐릭터 지우기
 * 초기화는 이름·성별만 남기고 모두(점수·포인트·옷·스티커·출석·펫·그림) 처음으로 돌려요.
 * 선생님 선물 번호(gs)만 남겨서 이미 받은 선물을 또 받지는 않아요.
 */
export function resetScores(p: Player, now = Date.now()) {
  // 🔄 42단계: 이름(과 남자/여자)만 남기고 모두 처음으로 — 옷·스티커·출석·펫·그림까지
  const keep = { id: p.id, n: p.n, g: p.g, gs: p.gs };
  Object.assign(p, blank(keep.id), keep, { day: today(), ts: now, rz: now, lp: LP0, lq: LQ0, lh: LH0, ls: LS0 });
  clearDevice(p.id, true);
  return p;
}

/** 이 기기에 따로 저장된 그 친구의 기록(복습·놀이 기회·펫·스티커 기록 등, all이면 그림·인형 방까지 모두) */
const DEV_KEYS = ["kk-rv-", "kk-lz-", "kk-play-", "kk-stkn-", "kk-et-", "kk-lp-", "kk-lq-", "kk-lh-", "kk-ls-", "kk-xq-", "kk-bk-", "kk-bp-", "kk-bx-", "kk-care-", "kk-cs-", "kk-gseen-", "kk-hs-", "kk-nr-", "kk-nt-", "kk-nudge-", "kk-nv-", "kk-pb-", "kk-prac-", "kk-sd-", "kk-tb-", "kk-wt-", "kk-bd-", "kk-ra-", "kk-rae-", "kk-sk-", "kk-stkg-", "kk-tc-", "kk-tch-", "kk-tg-", "kk-mix-", "kk-gn-", "kk-seen-"];
export function clearDevice(id: string, all: boolean) {
  const keys = all ? [...DEV_KEYS, "kk-gal-"] : ["kk-rv-", "kk-lz-", "kk-play-", "kk-et-", "kk-lp-"];
  for (const k of keys) { try { localStorage.removeItem(k + id); } catch { /* */ } }
}

/** 2차 확인: 이름을 똑같이 써야 해요(띄어쓰기 무시) */
export const nameOk = (typed: string, name: string) => typed.replace(/\s+/g, "") === name.replace(/\s+/g, "") && !!name;
