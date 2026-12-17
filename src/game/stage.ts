import { N } from "../core/util";
import { PT_RATE, SEEN_LIMIT, STAGE_LEN } from "../config";
import { HINTS_PER_STAGE } from "./teacher";
import { FUN_RATE, FUN_RATE_MAP, pickIx, pickQuestion, pickTheme, SUBJ_ORDER, THEME_RATE_MAP } from "../quiz";
import type { Q, Subj } from "../quiz/types";
import { REG, GROUP_BY, TEACHERS, regionAt, type StageSub } from "../data/regions";
import { rp } from "../core/util";
import { rollDay, type Player } from "./player";
import { eventTicket, giftItem, giveSticker, goalStep } from "./extras";
import { missionReward, todayMission, type MissionCtx } from "./missions";

/** 학습지형 문제 진행 상태 */
export interface IxState {
  sel: string;                 // 고른 카드("L:0", "s:2" …)
  got: number[];               // 맞힌 것(줄 긋기 왼쪽 번호·분류한 카드·찾은 칸)
  put: Record<number, number>; // 줄 긋기 L→R, 분류 카드→바구니
  fill: number[];              // 글자·순서 카드: 놓은 카드 번호
  typed: string;               // 숫자 쓰기
  ink: [number, number][][];   // 따라 쓰기 선
  badK: string;                // 방금 틀린 카드(흔들기)
  solved: boolean;             // 다 풀었거나 정답 공개
}
export const newIx = (): IxState => ({ sel: "", got: [], put: {}, fill: [], typed: "", ink: [], badK: "", solved: false });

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
  ix: IxState;        // 학습지형 문제 상태
  ixAt: number[];     // 학습지형 문제가 나올 순서(3~4개)
  fmts: string[];     // 이번 단계에 나온 형식
  rv: Q[];            // 오늘 낼 복습 문제
  wrongs: Q[];        // 이번 단계에서 틀린 문제(내일 복습)
  hints: number;      // 남은 선생님 힌트
  hu: number;         // 이번 단계에 쓴 힌트
  hq: boolean;        // 이 문제에서 힌트를 썼나요
  hid: Set<number>;   // 힌트로 지운 보기
  tmsg: string;       // 선생님 말풍선
  th: string[];       // 이 지역의 테마(탐험 지도)
  grp?: string;       // 주제 연습(과목별 연습의 주제 묶음)
}

/** 1~9번 중 3~4자리를 골라 학습지형 문제를 내요 */
export function pickIxSlots(): number[] {
  const n = 3 + Math.floor(Math.random() * 2);
  const all = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return all.slice(0, n).sort((a, b) => a - b);
}

export function startStage(p: Player, sub: StageSub, map: boolean, grp?: string): Stage {
  const L = sub === "h" ? p.hL : sub === "m" ? p.mL : Math.round((N(p.hL) + N(p.mL)) / 2);
  return {
    sub, map, boss: map && p.pg % 4 === 3, i: 0, pts: 0, d: Math.min(5, Math.max(1, N(L) || 1)),
    st: 0, wr: 0, used: new Set(), q: null, w: 0, bad: new Set(), ok: -1, lock: false, lockAt: 0, fb: "", er: "", first: 0,
    ix: newIx(), ixAt: pickIxSlots(), fmts: [], rv: [], wrongs: [],
    hints: HINTS_PER_STAGE, hu: 0, hq: false, hid: new Set(), tmsg: "",
    th: grp && GROUP_BY[grp] ? [...GROUP_BY[grp].th] : map ? [...(REG[regionAt(N(p.pg))]?.th || [])] : [],
    ...(grp && GROUP_BY[grp] ? { grp } : {})
  };
}

export const subjectAt = (S: Stage): Subj => (S.sub === "x" ? SUBJ_ORDER[S.i % 5] : S.sub);

export function nextQuestion(S: Stage, p: Player): Q {
  const seenAt = new Map<string, number>();
  p.seen.forEach((k, i) => seenAt.set(k, i));
  let q: Q | null = null;
  // 복습 문제: 단계 앞쪽에 하나씩(이번 단계 과목과 같은 것만)
  if (S.rv.length && S.i < 3) {
    const k = S.rv.findIndex((r) => (S.sub === "x" || r.s === S.sub) && !S.used.has(r.key));
    if (k >= 0) { q = { ...S.rv[k], rv: true }; S.rv.splice(k, 1); }
  }
  const fun = S.map ? FUN_RATE_MAP : FUN_RATE;
  // 주제 연습: 매 문제가 그 주제 묶음에서 나와요
  if (!q && S.grp) q = pickTheme(S.th[(S.i + S.d) % S.th.length], S.d, { used: S.used, seenAt });
  if (!q && !S.grp && S.ixAt.includes(S.i)) q = pickIx(subjectAt(S), S.d, { used: S.used, seenAt, fun }, S.fmts);
  // 탐험 지도: 앞 5문제로 다섯 과목을 한 번씩, 뒤 5문제는 이 지역 테마 문제가 자주 나와요
  if (!q && S.th.length && S.i >= 5 && Math.random() < THEME_RATE_MAP) q = pickTheme(rp(S.th), S.d, { used: S.used, seenAt });
  if (!q) q = pickQuestion(subjectAt(S), S.d, { used: S.used, seenAt, fun });
  S.used.add(q.key);
  if (q.f && q.f !== "mc") S.fmts.push(q.f);
  S.q = q; S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; S.ix = newIx(); S.hq = false; S.hid = new Set();
  return q;
}

/** 문제 하나를 끝냈을 때 기록·난이도 조절 */
export function recordDone(S: Stage, p: Player, first: boolean) {
  const q = S.q!;
  S.i++;
  if (first) S.first++;
  const f = q.f || "mc";
  const fq = (p.fq[f] ||= [0, 0]); fq[1]++; if (first) fq[0]++;
  if (!first && !q.key.startsWith("fb")) S.wrongs.push(q);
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

export interface Result { sc: number; stars: number; bonus: number; got: number; lines: string[]; win: boolean; levelUp: boolean; mapPass: boolean | null; msg: string; ev?: string[]; tk?: boolean; pt?: number }

export function finishStage(S: Stage, p: Player): Result {
  rollDay(p);
  const sc = Math.max(0, Math.min(100, S.pts));
  const stars = sc >= 90 ? 3 : sc >= 70 ? 2 : sc >= 50 ? 1 : 0;
  const lines: string[] = [];
  let bonus = 0;
  p.stars += stars; p.done++;
  let mapPass: boolean | null = null;
  if (S.map) {
    const need = S.boss ? 70 : 50;
    mapPass = sc >= need;
    if (mapPass) {
      p.pg = Math.min(REG.length * 4, N(p.pg) + 1);
      if (S.boss) { bonus += 40; lines.push("👑 보스를 물리쳤어요! +40P"); }
      else lines.push("🗺️ 다음 길이 열렸어요!");
    } else lines.push(S.boss ? `보스까지 ${need - sc}점만 더! 다시 도전해 볼까?` : `${need - sc}점만 더 모으면 다음 길이 열려요!`);
  }
  // 오늘의 선생님 미션: 성과(점수)에 따라 티켓·스티커·힌트, 둘 다 하면 꾸미기 선물
  const mc: MissionCtx = { sub: S.sub, grp: S.grp, map: S.map, mapPass, sc, hu: S.hu, first: S.first };
  (["th", "tm"] as const).forEach((k, t) => {
    if (p[k] || !todayMission(t).ok(mc)) return;
    p[k] = 1;
    lines.push(`👩‍🏫 ${TEACHERS[t].n} 미션 성공! ${missionReward(p, sc)}`);
  });
  if (p.th && p.tm && !p.tj) { p.tj = 1; lines.push(`💞 두 선생님 공동 미션 성공! ${giftItem(p)}`); }
  // 꼼꼼 보상: 찍지 않고 잘 생각해서 한 번에 맞힌 문제가 많으면
  if (S.first >= 8) { bonus += 10; lines.push(`🧐 꼼꼼 탐험가! 한 번에 ${S.first}문제나 맞혔어요 +10P`); }
  // 노력 보상: 점수가 낮아도 끝까지 한 친구에게
  if (sc < 70) { bonus += 5; lines.push("💪 끝까지 해낸 노력 보너스 +5P"); }
  let levelUp = false;
  if (sc >= 80) {
    const ks: ("hL" | "mL")[] = S.grp ? [] : S.sub === "h" ? ["hL"] : S.sub === "m" ? ["mL"] : S.sub === "x" ? ["hL", "mL"] : [];
    ks.forEach((k) => { if (N(p[k]) < 5) { p[k] = N(p[k]) + 1; levelUp = true; } });
    if (levelUp) lines.push("⬆️ 레벨이 올랐어요!");
  }
  const got = sc + bonus;
  // 포인트는 점수의 일부만(아이템을 너무 빨리 사지 않도록) + 보너스
  const ptGot = Math.round(sc * PT_RATE) + bonus;
  p.xp += got; p.pt += ptGot; p.wx += got; p.ts = Date.now();
  // 이벤트: 100점 · 레벨 업 · 지역 클리어 → 미니게임 티켓(하루 1장까지)
  const ev: string[] = [];
  if (sc === 100) ev.push("💯 100점");
  if (levelUp) { ev.push("⬆️ 레벨 업"); giveSticker(p, "xl"); }
  if (S.map && mapPass && S.boss) ev.push("🗺️ 지역 클리어");
  const tkGot = ev.length > 0 && eventTicket(p);
  lines.push(...goalStep(p));
  const msg = sc === 100 ? "우와! 100점이야! 너는 최고의 탐험가야!" : sc >= 90 ? "정말 대단해! 거의 다 맞혔어!" : sc >= 70 ? "아주 잘했어! 멋진 탐험가야!" : sc >= 50 ? "잘했어! 조금만 더 하면 별이 더 생겨!" : "끝까지 해낸 네가 정말 멋져! 우리 같이 또 해 보자!";
  return { sc, stars, bonus, got, lines, win: sc >= 70, levelUp, mapPass, msg, ev, tk: tkGot, pt: ptGot };
}

export const STAGE_SIZE = STAGE_LEN;
