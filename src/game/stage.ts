import { markQuiz } from "./way";
import { N } from "../core/util";
import { josa } from "../core/hangul";
import { PT_RATE, SEEN_LIMIT, STAGE_LEN } from "../config";
import { HINTS_PER_STAGE } from "./teacher";
import { recordSkill, weakTest } from "./skills";
import { FUN_RATE, FUN_RATE_MAP, pickIx, pickLevel, pickQuestion, pickTheme, SUBJ_ORDER, THEME_RATE_MAP } from "../quiz";
import { hasHard, recordLv, type LvGain } from "./levels";
import { LV_ALL, type LvSubj } from "../quiz/levels";
import type { Q, Subj } from "../quiz/types";
import { REG, GROUP_BY, TEACHERS, CHAPTERS, type StageSub } from "../data/regions";
import { chDone, chOpen, isHard, nextReg, passOf, setSteps, steps } from "./map";
import { rp } from "../core/util";
import { rollDay, type Player } from "./player";
import { addBonusPlay, giveTicket, eventTicket, giftItem, giveRandomSticker, giveSticker, goalStep, highStreak, luckySticker, masterSticker, mixBonus, surpriseBox, takeStkNews, stkLabel } from "./extras";
import { STK_BY } from "../data/stickers";
import type { MissionCtx } from "./missions";
import { checkMissions } from "./activity";
import { giftNews } from "./unlock";
import { STAGE, STAGE_MUL } from "./rewards";
import { PRAC_RATE, pracStamp, powersOf } from "./hub";

/** 학습지형 문제 진행 상태 */
export interface IxState {
  sel: string;                 // 고른 카드("L:0", "s:2" …)
  got: number[];               // 맞힌 것(줄 긋기 왼쪽 번호·분류한 카드·찾은 칸)
  put: Record<number, number>; // 줄 긋기 L→R, 분류 카드→바구니
  fill: number[];              // 글자·순서 카드: 놓은 카드 번호
  typed: string;               // 숫자 쓰기
  ink: [number, number][][];   // 따라 쓰기 선
  guide?: boolean;             // 빈 칸에 먼저 쓰는 문제에서 따라 쓰는 길을 켰어요
  badK: string;                // 방금 틀린 카드(흔들기)
  solved: boolean;             // 다 풀었거나 정답 공개
  mic?: 0 | 1;                 // 말하기: 1 = 듣는 중
  heard?: string;              // 말하기: 방금 들린 말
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
  hl?: number;        // 이 문제에서 쓴 힌트 수(보기 문제는 2번까지: 생각하는 방법 → 같이 풀기)
  hid: Set<number>;   // 힌트로 지운 보기
  tmsg: string;       // 선생님 말풍선
  th: string[];       // 이 지역의 테마(탐험 지도)
  grp?: string;       // 주제 연습(과목별 연습의 주제 묶음)
  ri: number;         // 탐험 지도 지역 번호(-1: 지도 아님)
  re: boolean;        // 이미 깬 지역 다시 하기(포인트·경험치 절반, 진행 없음)
  hard: boolean;      // 도전 섬(어려운 문제·큰 보상)
  need: number;       // 통과 점수(열린 섬 75 · 도전 섬 85)
  gs: number;         // 찍은 것 같은 횟수(빠르게 연달아 틀림)
  lh?: boolean;       // 🔥 도전 문제
  lv?: number;        // 과목별 연습 1~5단계(고른 단계의 문제만 나와요)
  plan?: string[];    // 탐험 지도: 문제마다 과목(h·m·e 기초 단계 문제) 또는 "o"(테마·과학·예체능·공룡 같은 재미 문제)
  dl?: [number, number]; // 탐험 지도: 이 섬의 난이도 범위
}
/** 섬마다 문제 수준: 새싹 섬 1단계 · 나침반 섬 2단계 · 수정 섬 3단계 · 그 뒤 섬은 4~5단계 */
export const MAP_LV: [number, number][] = [[1, 1], [2, 2], [3, 3], [4, 5], [4, 5], [5, 5]];
/** 섬마다 한글·수학·영어 기초 문제 비율(나머지는 테마·과학·예체능·공룡 같은 재미 문제) */
export const CORE_RATE = [0.5, 0.6, 0.7, 0.7, 0.8, 0.8];
/** 65단계: 수학은 단계마다 주제(수·연산·도형·규칙·큰 수)가 달라서, 섬에서는 여러 단계를 섞어 골고루 나와요 */
export const MAP_MATH: number[][] = [[1], [1, 2, 2], [2, 3, 3], [2, 3, 4, 4], [2, 3, 4, 5, 5], [2, 4, 5, 5]];
export const mapBand = (ch: number): [number, number] => MAP_LV[Math.max(0, Math.min(MAP_LV.length - 1, ch))];
/** 재미 문제 차례: 과학 · 예체능은 꼭 한 번씩, 그다음 지역 테마 · 공룡·친구 문제 */
const OTHER = ["o:s", "o:a", "o:t", "o:f", "o:t", "o:f"];
/** 10문제 순서: 기초 과목은 한글·수학·영어를 돌아가며, 재미 문제는 사이사이에 섞어요(재미 문제가 3개 넘게 이어지지 않게) */
export function mapPlan(ch: number, n = STAGE_LEN): string[] {
  const core = Math.round(n * CORE_RATE[Math.max(0, Math.min(CORE_RATE.length - 1, ch))]);
  const subj = ["h", "m", "e"].sort(() => Math.random() - 0.5);
  for (let t = 0; t < 50; t++) {
    const slots = [...Array(n)].map((_, i) => (i < core ? "c" : "o")).sort(() => Math.random() - 0.5);
    if (slots[0] !== "c" || /ooo/.test(slots.join(""))) continue;
    let k = 0, j = 0;
    return slots.map((x) => (x === "c" ? subj[k++ % 3] : OTHER[j++ % OTHER.length]));
  }
  let k = 0, j = 0;
  return [...Array(n)].map((_, i) => (i % 2 === 0 || i / n < CORE_RATE[ch] - 0.3 ? subj[k++ % 3] : OTHER[j++ % OTHER.length]));
}
/** 찍기가 이만큼 쌓이면 이번 단계 놀이 티켓을 받을 수 없어요 */
export const GUESS_MAX = 3;

/** 1~9번 중 3~4자리를 골라 학습지형 문제를 내요 */
export function pickIxSlots(): number[] {
  const n = 3 + Math.floor(Math.random() * 2);
  const all = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return all.slice(0, n).sort((a, b) => a - b);
}

export function startStage(p: Player, sub: StageSub, map: boolean, grp?: string, reg = -1, lv = 0, lh = false): Stage {
  const L = sub === "h" ? p.hL : sub === "m" ? p.mL : Math.round((N(p.hL) + N(p.mL)) / 2);
  const a = steps(p);
  let ri = -1;
  if (map) { ri = reg >= 0 && reg < REG.length ? reg : nextReg(a); if (ri < 0) ri = 0; }
  const re = ri >= 0 && a[ri] >= 4, hard = ri >= 0 && isHard(ri);
  // 도전 섬은 어려운 문제부터(레벨 4 이상)
  const lvOk = !map && !grp && lv >= 1 && lv <= 5 && (LV_ALL as string[]).includes(sub);
  const dl = ri >= 0 ? mapBand(REG[ri]?.ch ?? 0) : undefined;
  const d0 = lvOk ? lv : dl ? dl[0] : Math.min(5, Math.max(hard ? 4 : 1, N(L) || 1));
  return {
    sub, map, boss: ri >= 0 && (re ? Math.random() < 0.25 : a[ri] === 3), i: 0, pts: 0, d: d0,
    ri, re, hard, need: ri >= 0 ? passOf(ri) : 0, gs: 0,
    st: 0, wr: 0, used: new Set(), q: null, w: 0, bad: new Set(), ok: -1, lock: false, lockAt: 0, fb: "", er: "", first: 0,
    ix: newIx(), ixAt: pickIxSlots(), fmts: [], rv: [], wrongs: [],
    hints: HINTS_PER_STAGE + powersOf(p.eq).reduce((n, w) => n + (w.hint || 0), 0), hu: 0, hq: false, hid: new Set(), tmsg: "",
    th: grp && GROUP_BY[grp] ? [...GROUP_BY[grp].th] : ri >= 0 ? [...(REG[ri]?.th || [])] : [],
    ...(grp && GROUP_BY[grp] ? { grp } : {}),
    ...(lvOk ? { lv } : {}),
    ...(lh && !map && !grp && hasHard(sub as LvSubj) ? { lh: true } : {}),
    ...(dl ? { dl, plan: mapPlan(REG[ri]?.ch ?? 0) } : {})
  };
}

export const subjectAt = (S: Stage): Subj => (S.plan && S.plan[S.i] && !S.plan[S.i].startsWith("o") ? (S.plan[S.i] as Subj) : S.sub === "x" ? SUBJ_ORDER[S.i % 5] : S.sub);

/** 이 복습 문제가 지금 단계에 어울리나요? 주제 연습(달력·시계…)은 같은 주제만, 과목 연습은 같은 과목만 */
export const reviewFits = (S: Stage, q: Q) => (S.grp ? !!q.th && S.th.includes(q.th) : S.sub === "x" || q.s === S.sub);

export function nextQuestion(S: Stage, p: Player): Q {
  const seenAt = new Map<string, number>();
  p.seen.forEach((k, i) => seenAt.set(k, i));
  const weak = weakTest(p.id);
  let q: Q | null = null;
  // 과목별 연습 1~5단계: 고른 단계 문제만(복습·친구 문제 없이)
  // 단계 안에서는 쉬운 형식(⭕❌·고르기)부터 어려운 형식(쓰기·순서)으로 차근차근
  if (S.lv) q = pickLevel(S.sub as LvSubj, S.lv, { used: S.used, seenAt, weak: S.i >= 3 ? weak : undefined }, 200, S.i / Math.max(1, STAGE_SIZE - 1), S.lh);
  else if (S.lh) q = pickLevel(S.sub as LvSubj, [1, 2, 3, 4, 5, 4, 3, 5, 2, 4][S.i % 10], { used: S.used, seenAt }, 200, -1, true); // 도전 골고루
  // 탐험 지도: 기초 과목은 섬 수준에 맞는 단계 문제, 나머지는 이 지역 테마 · 과학 · 예체능 · 공룡·친구 문제
  const k = S.plan?.[S.i];
  if (!q && k && !k.startsWith("o")) q = pickLevel(k as LvSubj, k === "m" ? rp(MAP_MATH[REG[S.ri]?.ch ?? 0] || [S.d]) : S.d, { used: S.used, seenAt, weak });
  if (!q && k?.startsWith("o")) {
    const o = k.slice(2);
    if (o === "t" && S.th.length) q = pickTheme(rp(S.th), S.d, { used: S.used, seenAt });
    // 과학·예체능은 새 단계 문제(장면·⭕❌·듣기·분류…)와 예전 문제를 섞어요
    if (!q && (o === "s" || o === "a") && Math.random() < 0.6) q = pickLevel(o, S.d, { used: S.used, seenAt, weak });
    if (!q) q = o === "s" || o === "a" ? pickQuestion(o, S.d, { used: S.used, seenAt, fun: FUN_RATE_MAP }) : pickQuestion(rp(SUBJ_ORDER), S.d, { used: S.used, seenAt, fun: 1, theme: false });
  }
  // 복습 문제: 단계 앞쪽에 하나씩(이번 단계 주제·과목과 같은 것만)
  if (!q && !S.plan && S.rv.length && S.i < 3) {
    const k = S.rv.findIndex((r) => reviewFits(S, r) && !S.used.has(r.key));
    if (k >= 0) { q = { ...S.rv[k], rv: true }; S.rv.splice(k, 1); }
  }
  const fun = S.map ? FUN_RATE_MAP : FUN_RATE;
  // 주제 연습: 매 문제가 그 주제 묶음에서 나와요
  if (!q && S.grp) q = pickTheme(S.th[(S.i + S.d) % S.th.length], S.d, { used: S.used, seenAt });
  if (!q && !S.grp && S.ixAt.includes(S.i)) q = pickIx(subjectAt(S), S.d, { used: S.used, seenAt, fun }, S.fmts);
  // 탐험 지도: 앞 5문제로 다섯 과목을 한 번씩, 뒤 5문제는 이 지역 테마 문제가 자주 나와요
  if (!q && S.th.length && S.i >= 5 && Math.random() < THEME_RATE_MAP) q = pickTheme(rp(S.th), S.d, { used: S.used, seenAt });
  if (!q) {
    q = pickQuestion(subjectAt(S), S.d, { used: S.used, seenAt, fun });
    // 첫 문제는 익숙한 고르기(순서 맞추기·숫자 패드 같은 새 형식이 나오면 다시 골라요)
    for (let t = 0; S.i === 0 && q.f && q.f !== "mc" && t < 20; t++) q = pickQuestion(subjectAt(S), S.d, { used: S.used, seenAt, fun: t < 10 ? fun : 0 });
  }
  S.used.add(q.key); S.used.add("t:" + q.t + "#" + S.i);
  if (q.f && q.f !== "mc") S.fmts.push(q.f);
  S.q = q; S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; S.ix = newIx(); S.hq = false; S.hl = 0; S.hid = new Set();
  return q;
}

/** 본 문제로 적어 둬요(가장 최근 것이 맨 뒤) */
function sawKey(p: Player, key: string) {
  const i = p.seen.indexOf(key);
  if (i >= 0) p.seen.splice(i, 1);
  p.seen.push(key);
  if (p.seen.length > SEEN_LIMIT) p.seen.splice(0, p.seen.length - SEEN_LIMIT);
}
/** 문제 하나를 끝냈을 때 기록·난이도 조절. skip: 🙈 넘어가기(풀지 않은 문제라 정답률 · 기술 기록 · 난이도에 넣지 않아요) */
export function recordDone(S: Stage, p: Player, first: boolean, skip = false) {
  const q = S.q!;
  S.i++;
  if (skip) { if (!q.key.startsWith("fb")) { S.wrongs.push(q); sawKey(p, q.key); } p.ts = Date.now(); return; }
  if (first) S.first++;
  const f = q.f || "mc";
  const fq = (p.fq[f] ||= [0, 0]); fq[1]++; if (first) fq[0]++;
  if (!q.key.startsWith("fb") || q.key === "fb:quest") recordSkill(p.id, q.s, q.t, first);
  if (!first && !q.key.startsWith("fb")) S.wrongs.push(q);
  if (q.s === "h") { p.ht++; if (first) p.hc++; }
  else if (q.s === "m") { p.mt++; if (first) p.mc++; }
  else if (q.s === "c") { p.mt++; if (first) p.mc++; } // 코딩은 수학(생각하기) 기록에 함께 모아요
  else { const c = p.q[q.s]; c[1]++; if (first) c[0]++; }
  if (!q.key.startsWith("fb")) sawKey(p, q.key);
  if (first) { S.st++; S.wr = 0; if (S.st >= 3) { S.d = Math.min(5, S.d + 1); S.st = 0; } }
  else { S.st = 0; S.wr++; if (S.wr >= 2) { S.d = Math.max(S.hard ? 3 : 1, S.d - 1); S.wr = 0; } }
  if (S.dl) S.d = Math.max(S.dl[0], Math.min(S.dl[1], S.d)); // 탐험 지도는 섬 수준 안에서만
  if (S.lv) S.d = S.lv;
  p.ts = Date.now();
}

/** 맞히면 10점, 틀릴 때마다 −3점 */
export const gainFor = (w: number) => Math.max(0, 10 - 3 * w);

export interface Result { /** 티켓을 받을 차례였지만 벌써 가득이에요 */ tkFull?: boolean; /** 새로 생긴 장난감(놀이 상자) */ toy?: string; /** 이야기 모험: 이야기에서 해낸 일 한마디 */ story?: string; lh?: boolean; sc: number; stars: number; bonus: number; got: number; lines: string[]; win: boolean; levelUp: boolean; mapPass: boolean | null; msg: string; ev?: string[]; tk?: boolean; pt?: number; noTk?: boolean; need?: number; re?: boolean; play?: boolean; ri?: number; box?: string; prac?: boolean; lvg?: LvGain; lv?: number; lsub?: string }

export function finishStage(S: Stage, p: Player): Result {
  rollDay(p);
  const sc = Math.max(0, Math.min(100, S.pts));
  const stars = sc >= 90 ? 3 : sc >= 70 ? 2 : sc >= 50 ? 1 : 0;
  const lines: string[] = [];
  let bonus = 0;
  p.stars += stars; p.done++;
  let mapPass: boolean | null = null;
  const noTk = S.gs >= GUESS_MAX; // 찍어서 푼 단계는 놀이 티켓을 받을 수 없어요
  const tickets: string[] = [];
  let play = false;
  if (S.map && S.ri >= 0) {
    const need = S.need || 75, g = REG[S.ri], hard = S.hard;
    mapPass = sc >= need;
    if (S.re) {
      lines.push(mapPass ? `🔁 ${g.name} 다시 하기 성공!` : `🔁 다시 하기 · 🎯 ${need}점`);
    } else if (mapPass) {
      const a = steps(p), wasCh = chDone(a, g.ch);
      a[S.ri] = Math.min(4, a[S.ri] + 1);
      setSteps(p, a);
      if (S.boss) {
        bonus += hard ? STAGE.bossHard : STAGE.boss;
        lines.push(`👑 ${g.name} 보스 격파! +${hard ? STAGE.bossHard : STAGE.boss}P`);
        if (hard) {
          // 도전 섬 보스 특별 보상: 티켓 + 스티커(하루 제한 없음)
          tickets.push("👑 도전 보스 특별 티켓");
          if (giveSticker(p, "xb")) lines.push("🔥 도전 보스 스티커!");
          const st = giveRandomSticker(p, 2);
          lines.push(`🏅 도전 보스 선물 ${stkLabel(st)}`); // 티켓은 찍지 않았을 때만 아래에서 따로 알려요
        }
      } else {
        if (hard) { bonus += STAGE.hard; lines.push(`🔥 도전 섬 +${STAGE.hard}P`); }
        lines.push(`🗺️ ${g.name} ${a[S.ri]}단계 통과!`);
        const id = luckySticker(p); if (id) lines.push(`🧸 ${stkLabel(id)} 스티커!`);
      }
      if (!wasCh && chDone(a, g.ch)) {
        const c = CHAPTERS[g.ch];
        lines.push(`⭐ 별 조각을 찾았어요! ${CHAPTERS.filter((_, k) => chDone(a, k)).length}/${CHAPTERS.length}`);
        lines.push(`🎉 ${c.icon} ${c.name} 클리어! ${giftItem(p, hard ? 400 : 150)}`);
        if (addBonusPlay(p.id)) { play = true; lines.push("⚡ 놀이 기회 +1"); }
        if (giveSticker(p, "xi")) lines.push("🏝️ 섬 정복 스티커!");
        const nx = CHAPTERS[g.ch + 1];
        if (nx && nx.hard && chOpen(a, g.ch + 1)) lines.push(`🔓 새 섬 ${nx.icon} ${nx.name}!`);
      }
    } else lines.push(`💪 ${need - sc}점만 더! 🎯 ${need}점 ${S.boss ? "👑 보스" : "통과"}`);
  }
  // 오늘의 선생님 미션: 성과(점수)에 따라 티켓·스티커·힌트, 둘 다 하면 꾸미기 선물
  if (S.grp) markQuiz(p.id, S.grp); // 🗺️ 장소 길: 주제 문제를 끝까지 풀었어요
  const mc: MissionCtx = { sub: S.sub, grp: S.grp, map: S.map, mapPass, sc, hu: S.hu, first: S.first };
  lines.push(...checkMissions(p, mc, noTk));
  // 꼼꼼 보상: 찍지 않고 잘 생각해서 한 번에 맞힌 문제가 많으면
  if (S.first >= 8) { bonus += STAGE.firstTry; lines.push(`🧐 한 번에 ${S.first}개! +${STAGE.firstTry}P`); }
  // 노력 보상: 점수가 낮아도 끝까지 한 친구에게
  if (sc < 70) { bonus += STAGE.effort; lines.push(`💪 끝까지 해냈어요 +${STAGE.effort}P`); }
  // 세트 효과(세트를 모두 입고 있을 때)
  const pw = powersOf(p.eq);
  let ptMul = 1, xpMul = 1;
  for (const w of pw) {
    if (w.boss && S.map && mapPass && S.boss) { bonus += w.boss; lines.push(`${w.icon} ${w.name}: 보스 보너스 +${w.boss}P`); }
    if (w.stage) { bonus += w.stage; lines.push(`${w.icon} ${w.name}: +${w.stage}P`); }
    if (w.pt) { ptMul += w.pt; lines.push(`${w.icon} ${w.name}: 포인트 +${Math.round(w.pt * 100)}%`); }
    if (w.xp) { xpMul += w.xp; lines.push(`${w.icon} ${w.name}: 경험치 +${Math.round(w.xp * 100)}%`); }
  }
  // 도전 섬은 1.5배, 다시 하기는 절반, 연습장(과목별·주제별)도 절반 — 큰 보상은 본게임(탐험 지도)에서
  const prac = !S.map;
  const mul = (S.hard ? STAGE_MUL.hard : 1) * (S.re ? STAGE_MUL.re : 1) * (prac && !(S.lh && sc >= 80) ? PRAC_RATE : 1); // 🔥 도전에서 80점을 넘으면 연습이라도 온전히 받아요
  // 과목별 단계 연습: 단계 기록 + 처음 습득하면 메달·스티커·힌트(포인트는 절반 규칙 없이 그대로)
  let lvg: LvGain | undefined;
  if (S.lv) { lvg = recordLv(p, S.sub as LvSubj, S.lv, sc, S.lh); lines.unshift(...lvg.lines); }
  // 레벨 업 = 학습방 단계를 처음 습득했을 때. 아이가 고른 단계(hL · mL)는 모험이나 점수로 바꾸지 않아요
  const levelUp = !!lvg?.first && !S.lh;
  const got = Math.round((sc + bonus) * mul * xpMul);
  // 포인트는 점수의 일부만(아이템을 너무 빨리 사지 않도록) + 보너스
  const ptGot = Math.round((Math.round(sc * PT_RATE) + bonus) * mul * ptMul);
  p.xp += got; p.pt += ptGot; p.wx += got; p.ts = Date.now();
  // 이벤트(본게임에서만): 100점 · 지역 클리어 → 미니게임 티켓(하루 1장까지)·깜짝 상자
  const ev: string[] = [];
  if (levelUp && giveSticker(p, "xl")) lines.push(`⬆️ ${stkLabel("xl")} 스티커!`);
  if (!prac) {
    if (sc === 100) ev.push("💯 100점");
    if (mapPass && S.boss && !S.re) ev.push("🗺️ 지역 클리어");
  }
  // 높은 점수 연속(본게임 90점 이상 2번 연속) → 놀이 기회 +1
  if (!prac && highStreak(p.id, sc) && !noTk && addBonusPlay(p.id)) { play = true; lines.push("⚡ 90점 2번 연속! 놀이 기회 +1"); }
  let tkGot = false, tkFull = false, box: string | undefined;
  if (noTk) {
    lines.push(`🚫 찍은 것 같아요 · 🎟️ 없어요`);
    goalStep(p, undefined, true);
  } else {
    const had = N(p.tk), won = ev.length > 0 && eventTicket(p);
    tkGot = N(p.tk) > had; tkFull = won && !tkGot;
    if (ev.length) box = surpriseBox(p) ?? undefined;
    const ms = masterSticker(p, S.grp, sc); if (ms) lines.push(ms);
    if (prac) lines.push(...pracStamp(p, sc));
    for (const t of tickets) lines.push(`${t}: ${giveTicket(p)}`);
    lines.push(...goalStep(p));
  }
  if (!noTk) lines.push(...mixBonus(p, S.map ? "map" : "learn"));
  lines.push(...takeStkNews(), ...giftNews(p));
  const msg = sc === 100 ? "우와! 100점이야! 너는 최고의 탐험가야!" : sc >= 90 ? "정말 대단해! 거의 다 맞혔어!" : sc >= 70 ? "아주 잘했어! 멋진 탐험가야!" : sc >= 50 ? "잘했어! 조금만 더 하면 별이 더 생겨!" : "끝까지 해낸 네가 정말 멋져! 우리 같이 또 해 보자!";
  return { sc, stars, bonus, got, lines, win: sc >= 70, levelUp, mapPass, msg, ev, tk: tkGot, tkFull, pt: ptGot + (lvg?.pt || 0), noTk, need: S.need, re: S.re, play, ri: S.ri, box, prac, lvg, lh: S.lh, lv: S.lv, lsub: S.lv ? S.sub : undefined };
}

export const STAGE_SIZE = STAGE_LEN;
