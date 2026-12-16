import { N } from "../core/util";
import { SEEN_LIMIT, STAGE_LEN } from "../config";
import { pickQuestion, SUBJ_ORDER } from "../quiz";
import type { Q, Subj } from "../quiz/types";
import { REG, type StageSub } from "../data/regions";
import { rollDay, type Player } from "./player";

export interface Stage {
  sub: StageSub; map: boolean; boss: boolean;
  i: number;          // 끝낸 문제 수
  pts: number;        // 점수
  d: number;          // 지금 난이도 1~5
  st: number;         // 처음 시도 연속 정답
  wr: number;         // 연속 틀린 문제
  used: Set<string>;
  q: Q | null;
  w: number;          // 이 문제에서 틀린 횟수
  bad: Set<number>;   // 틀린 보기
  ok: number;         // 정답 보기 번호(공개되면)
  lock: boolean;      // 다음 문제로 넘어가는 중
  lockAt: number;
  fb: string;         // 안내 문구
  er: string;         // 오류 문구
  first: number;      // 처음 시도에 맞힌 문제 수
}

export function startStage(p: Player, sub: StageSub, map: boolean): Stage {
  const L = sub === "h" ? p.hL : sub === "m" ? p.mL : Math.round((N(p.hL) + N(p.mL)) / 2);
  return {
    sub, map, boss: map && p.pg % 4 === 3, i: 0, pts: 0, d: Math.min(5, Math.max(1, N(L) || 1)),
    st: 0, wr: 0, used: new Set(), q: null, w: 0, bad: new Set(), ok: -1, lock: false, lockAt: 0, fb: "", er: "", first: 0
  };
}

export const subjectAt = (S: Stage): Subj => (S.sub === "x" ? SUBJ_ORDER[S.i % 5] : S.sub);

export function nextQuestion(S: Stage, p: Player): Q {
  const seenAt = new Map<string, number>();
  p.seen.forEach((k, i) => seenAt.set(k, i));
  const q = pickQuestion(subjectAt(S), S.d, { used: S.used, seenAt });
  S.used.add(q.key);
  S.q = q; S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = "";
  return q;
}

/** 문제 하나를 끝냈을 때 기록·난이도 조절 */
export function recordDone(S: Stage, p: Player, first: boolean) {
  const q = S.q!;
  S.i++;
  if (first) S.first++;
  if (q.s === "h") { p.ht++; if (first) p.hc++; }
  else if (q.s === "m") { p.mt++; if (first) p.mc++; }
  else { const c = p.q[q.s]; c[1]++; if (first) c[0]++; }
  if (!q.key.startsWith("fb")) {
    const i = p.seen.indexOf(q.key);
    if (i >= 0) p.seen.splice(i, 1);
    p.seen.push(q.key);
    if (p.seen.length > SEEN_LIMIT) p.seen.splice(0, p.seen.length - SEEN_LIMIT);
  }
  if (first) { S.st++; S.wr = 0; if (S.st >= 3) { S.d = Math.min(5, S.d + 1); S.st = 0; } }
  else { S.st = 0; S.wr++; if (S.wr >= 2) { S.d = Math.max(1, S.d - 1); S.wr = 0; } }
  p.ts = Date.now();
}

/** 맞히면 10점, 틀릴 때마다 −3점 */
export const gainFor = (w: number) => Math.max(0, 10 - 3 * w);

export interface Result { sc: number; stars: number; bonus: number; got: number; lines: string[]; win: boolean; levelUp: boolean; mapPass: boolean | null; msg: string }

export function finishStage(S: Stage, p: Player): Result {
  rollDay(p);
  const sc = Math.max(0, Math.min(100, S.pts));
  const stars = sc >= 90 ? 3 : sc >= 70 ? 2 : sc >= 50 ? 1 : 0;
  const lines: string[] = [];
  let bonus = 0;
  p.stars += stars; p.done++;
  if (sc >= 50) {
    if ((S.sub === "h" || S.sub === "x") && !p.th) { p.th = 1; bonus += 30; lines.push("👩‍🏫 이소미 선생님 미션 성공! +30P"); }
    if ((S.sub === "m" || S.sub === "x") && !p.tm) { p.tm = 1; bonus += 30; lines.push("👩‍🏫 김향경 선생님 미션 성공! +30P"); }
    if (p.th && p.tm && !p.tj) { p.tj = 1; bonus += 30; lines.push("💞 두 선생님 공동 미션 성공! +30P"); }
  }
  let mapPass: boolean | null = null;
  if (S.map) {
    const need = S.boss ? 70 : 50;
    mapPass = sc >= need;
    if (mapPass) {
      p.pg = Math.min(REG.length * 4, N(p.pg) + 1);
      if (S.boss) { bonus += 50; lines.push("👑 보스를 물리쳤어요! +50P"); }
      else lines.push("🗺️ 다음 길이 열렸어요!");
    } else lines.push(S.boss ? `보스까지 ${need - sc}점만 더! 다시 도전해 볼까?` : `${need - sc}점만 더 모으면 다음 길이 열려요!`);
  }
  // 노력 보상: 점수가 낮아도 끝까지 한 친구에게
  if (sc < 70) { bonus += 10; lines.push("💪 끝까지 해낸 노력 보너스 +10P"); }
  let levelUp = false;
  if (sc >= 80) {
    const ks: ("hL" | "mL")[] = S.sub === "h" ? ["hL"] : S.sub === "m" ? ["mL"] : S.sub === "x" ? ["hL", "mL"] : [];
    ks.forEach((k) => { if (N(p[k]) < 5) { p[k] = N(p[k]) + 1; levelUp = true; } });
    if (levelUp) lines.push("🆙 레벨이 올랐어요!");
  }
  const got = sc + bonus;
  p.xp += got; p.pt += got; p.wx += got; p.ts = Date.now();
  const msg = sc === 100 ? "우와! 100점이야! 너는 최고의 탐험가야!" : sc >= 90 ? "정말 대단해! 거의 다 맞혔어!" : sc >= 70 ? "아주 잘했어! 멋진 탐험가야!" : sc >= 50 ? "잘했어! 조금만 더 하면 별이 더 생겨!" : "끝까지 해낸 네가 정말 멋져! 우리 같이 또 해 보자!";
  return { sc, stars, bonus, got, lines, win: sc >= 70, levelUp, mapPass, msg };
}

export const STAGE_SIZE = STAGE_LEN;
