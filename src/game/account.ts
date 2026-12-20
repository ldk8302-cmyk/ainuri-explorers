import { LP0, LQ0, type Player } from "./player";
import { today } from "../core/util";

/**
 * 내 기록 관리: 점수·포인트 초기화 / 캐릭터 지우기
 * 초기화는 공부 기록(점수·포인트·레벨·지도·정답률·티켓)만 처음으로 돌리고,
 * 이름·성별·꾸민 모습(산 아이템)·출석 도장·스티커는 그대로 둬요.
 */
export function resetScores(p: Player, now = Date.now()) {
  Object.assign(p, {
    xp: 0, pt: 0, stars: 0, hL: 1, mL: 1, hc: 0, ht: 0, mc: 0, mt: 0,
    q: { e: [0, 0], s: [0, 0], a: [0, 0] }, done: 0, pg: 0, seen: [],
    day: today(), th: 0, tm: 0, tj: 0, wx: 0, fq: {}, tk: 0, dg: 0, gk: 0,
    ts: now, rz: now, lp: LP0, lq: LQ0
  });
  clearDevice(p.id, false);
  return p;
}

/** 이 기기에 따로 저장된 그 친구의 기록(복습·놀이 기회·이벤트 티켓, 지울 때는 그림까지) */
export function clearDevice(id: string, all: boolean) {
  const keys = ["kk-rv-", "kk-play-", "kk-et-", "kk-lp-", ...(all ? ["kk-gal-"] : [])];
  for (const k of keys) { try { localStorage.removeItem(k + id); } catch { /* */ } }
}

/** 2차 확인: 이름을 똑같이 써야 해요(띄어쓰기 무시) */
export const nameOk = (typed: string, name: string) => typed.replace(/\s+/g, "") === name.replace(/\s+/g, "") && !!name;
