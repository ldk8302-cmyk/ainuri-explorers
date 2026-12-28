import { hs, R } from "../core/util";
import { micOn } from "../core/listen";
import { ttsOk, hasVoice, koRead, optLang, optText, roomHas } from "../core/speech";
import { nums } from "./common";
import { qH } from "./hangul";
import { qM } from "./math";
import { qE } from "./english";
import { qS } from "./science";
import { qA } from "./arts";
import type { Q, QOut, Subj } from "./types";
import { genIx, validateIx } from "./interactive";
import { funQ } from "./fun";
import { themeQ, themesOf } from "./themes";
import { genLevel, type LvSubj } from "./levels";

/** 친구·캐릭터 문제가 나올 비율(보통 단계 / 탐험 지도 종합 퀴즈) */
export const FUN_RATE = 0.2, FUN_RATE_MAP = 0.4;
/** 탐험 지도에서 그 지역 테마 문제가 나올 비율 / 과목별 연습에 같은 과목 테마 문제가 섞이는 비율 */
export const THEME_RATE_MAP = 0.8, THEME_RATE = 0.2;

export const GEN: Record<Subj, (d: number) => QOut> = { h: qH, m: qM, e: qE, s: qS, a: qA, c: (d) => genLevel("c", d) };
export const SUBJ_ORDER: Subj[] = ["h", "m", "e", "s", "a"];

const stripTags = (s: string) => s.replace(/<[^>]*>/g, "");

/** 문제 하나를 완성(그림 방식, 키, 읽어 줄 말) */
export function finish(s: Subj, raw: QOut): Q {
  const big = String(raw.big);
  let bk = raw.bk;
  if (!bk) {
    if (big.startsWith("<svg")) bk = "svg";
    else if (/^[\d\s+\-−=?◯○,→]+$/.test(big)) bk = "expr";
    else bk = [...big].length <= 2 ? "one" : "pic";
  }
  const q: Q = { ...raw, s, t: raw.t, bk, big, key: "" };
  // 과학·예체능: 그림(big)만 조금 다른 "같은 문제"가 새 문제로 보이지 않게 질문+정답으로만 구분해요
  q.key = hs(s + "|" + (q.f || "") + "|" + q.sub + "|" + q.ans + (s === "s" || s === "a" ? "" : "|" + big));
  return q;
}

/** 문제가 올바른지 검사: 정답 포함, 보기 중복 없음, 보기 2~4개 */
export function validate(q: Q): string | null {
  if (q.f && q.f !== "mc") return validateIx(q);
  if (!q.opts || q.opts.length < 2 || q.opts.length > 4) return "보기 수";
  if (new Set(q.opts).size !== q.opts.length) return "보기 중복";
  if (!q.opts.includes(q.ans)) return "정답 없음";
  if (!q.sub) return "질문 없음";
  return null;
}

/** 읽어 줄 말 */
export function voiceOf(q: Q): { text: string; lang: string } {
  if (q.voice) return { text: q.voice, lang: q.vlang || "ko-KR" };
  let t = stripTags(q.sub).replace(/_{2,}/g, " 무엇 ").replace(/○/g, " 무엇 ").replace(/\[.*?\]/g, "").replace(/\(.*?\)/g, "");
  return { text: t.trim(), lang: "ko-KR" };
}

export interface PickCtx {
  used: Set<string>;                 // 이번 단계에서 나온 문제
  seenAt: Map<string, number>;       // 예전에 푼 문제 → 순서(작을수록 오래됨)
  fun?: number;                      // 친구·캐릭터 문제 비율
  theme?: boolean;                   // false면 테마 문제를 섞지 않아요
  weak?: (s: Subj, t: string) => boolean; // 약한 기술 문제면 true(자동 복습)
}
/** 한 단계(10문제)에서 같은 유형은 최대 몇 번? */
export const TYPE_CAP = 2;
/** 이번 단계에 이 유형이 몇 번 나왔나요(used에 "t:유형#순서"로 적어 둬요) */
export function typeN(used: Set<string>, t: string) { let n = 0; const pre = "t:" + t + "#"; used.forEach((k) => { if (k.startsWith(pre)) n++; }); return n; }
/** 문제를 풀 때 들리는 한국어(질문 · 보기 · 따라 말할 글 · 한국어 도움말) */
export function koHeard(q: Q): string[] {
  const v = voiceOf(q), L = v.lang.startsWith("ko") ? [v.text] : [];
  if (Array.isArray(q.opts)) for (const o of q.opts) { if (typeof o !== "string" || o.startsWith("<svg")) continue; const t = optText(o); if (/[가-힣ㄱ-ㅣ\d]/.test(t) && optLang(t, q.s) === "ko-KR") L.push(koRead(t)); }
  if (typeof q.x?.say === "string" && String(q.x.lang || "").startsWith("ko")) L.push(q.x.say);
  if (Array.isArray(q.x?.steps)) for (const s of q.x.steps) if (typeof s?.[1] === "string" && /[가-힣]/.test(s[1])) L.push(s[1]);
  if (q.ko) L.push(q.ko);
  return L.filter(Boolean);
}
/** 구글 목소리가 아직 없는 말이 있는 문제인가요? */
const noVoice = (q: Q) => koHeard(q).some((t) => !roomHas(t));
/** 고르기 순서: ① 같은 유형이 아직 적은 것 ② 처음 보는 것 ③ 학습방 목소리가 있는 것 ④ 가장 오래전에 본 것 — 작을수록 좋아요 */
function rank(q: Q, ctx: PickCtx) { const at = ctx.seenAt.get(q.key); return (typeN(ctx.used, q.t) >= TYPE_CAP ? 2e9 : 0) + (at === undefined ? 0 : 1e9 + at) + (noVoice(q) ? 5e8 : 0); }
/** 약한 기술 문제를 고를 확률 */
export const WEAK_RATE = 0.35;
/** 이 기기에서 풀 수 없는 문제: 마이크가 없는데 말하기 · 읽어 주기가 없는데 듣기 */
export const cantHere = (q: Q) => (q.f === "speak" && !micOn()) || (q.f === "listen" && typeof q.x?.say === "string" && !ttsOk() && !(String(q.x?.lang || "").startsWith("en") && hasVoice(q.x.say)));

/** 학습지형 문제 고르기(실패하면 null → 보통 문제) */
export function pickIx(s: Subj, level: number, ctx: PickCtx, avoid: string[] = [], tries = 60): Q | null {
  for (let t = 0; t < tries; t++) {
    let q: Q;
    try { const raw = genIx(s, level, avoid); if (!raw) return null; q = finish(s, raw); } catch { continue; }
    if (validate(q) || cantHere(q)) continue;
    if (ctx.used.has(q.key) || ctx.seenAt.has(q.key)) continue;
    return q;
  }
  return null;
}

/** 안전한 대체 문제(모든 시도가 실패했을 때) */
export function fallbackQ(i: number): Q {
  const a = R(2, 6), b = R(2, 6);
  const q = finish("m", { t: "fb", big: `${a} + ${b} = ?`, bk: "expr", sub: "계산해 봐요", opts: nums(a + b, 0, 14), ans: String(a + b) });
  q.key = "fb" + i + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return q;
}

/**
 * 새 문제 고르기
 * 1) 이번 단계에 나온 문제는 절대 다시 안 나와요.
 * 2) 예전에 푼 문제도 피해요. 새 문제가 바닥나면 가장 오래전에 푼 문제부터 다시 내요.
 */
export function pickQuestion(s: Subj, level: number, ctx: PickCtx, tries = 400): Q {
  let oldest: Q | null = null, oldestAt = Infinity;
  for (let t = 0; t < tries; t++) {
    let q: Q;
    try {
      const f = Math.random() < (ctx.fun ?? FUN_RATE) ? funQ(s, level) : null;
      const tk = !f && ctx.theme !== false && Math.random() < THEME_RATE ? themesOf(s) : [];
      q = tk.length ? finish(s, themeQ(tk[Math.floor(Math.random() * tk.length)], level)) : finish(s, f || GEN[s](level));
    } catch { continue; }
    if (validate(q) || cantHere(q)) continue;
    if (ctx.used.has(q.key)) continue;
    // 같은 유형만 계속 나오지 않게: 새 문제여도 유형이 꽉 찼으면 다른 유형(예전에 본 것이라도)을 먼저
    const r = rank(q, ctx);
    if (r === 0) return q;
    if (r < oldestAt) { oldestAt = r; oldest = q; }
  }
  return oldest || fallbackQ(ctx.used.size);
}

/** 과목별 연습 1~5단계 문제 — 이번 단계에 나온 문제는 빼고, 예전에 푼 문제는 가장 오래된 것부터 다시 */
export function pickLevel(s: LvSubj, lv: number, ctx: PickCtx, tries = 200, prog = -1, hard = false): Q {
  let oldest: Q | null = null, oldestAt = Infinity;
  // 🧠 가끔은 약한 기술 문제를 먼저 찾아봐요(없으면 평소처럼)
  if (ctx.weak && Math.random() < WEAK_RATE) {
    for (let t = 0; t < 80; t++) {
      let q: Q;
      try { q = finish(s, genLevel(s, lv, -1, hard)); } catch { continue; }
      if (!ctx.weak(s, q.t) || validate(q) || ctx.used.has(q.key) || cantHere(q) || typeN(ctx.used, q.t) >= TYPE_CAP || noVoice(q)) continue;
      if (!ctx.seenAt.has(q.key) || t > 40) return q;
    }
  }
  for (let t = 0; t < tries; t++) {
    let q: Q;
    // 처음 100번은 지금 차례(쉬운→어려운)에 맞는 문제에서, 그래도 없으면 단계 전체에서 골라요
    try { q = finish(s, genLevel(s, lv, t < tries / 2 ? prog : -1, hard)); } catch { continue; }
    if (validate(q) || ctx.used.has(q.key)) continue;
    if (cantHere(q)) continue; // 마이크·읽어 주기를 쓸 수 없는 기기에서는 말하기·듣기 문제를 빼요
    // 같은 유형만 계속 나오지 않게(한 단계에 유형마다 최대 2번) → 그다음 처음 보는 문제 → 가장 오래된 문제
    const r = rank(q, ctx);
    if (r === 0) return q;
    if (r < oldestAt) { oldestAt = r; oldest = q; }
  }
  return oldest || fallbackQ(ctx.used.size);
}

/** 테마 문제 고르기(탐험 지도 지역 테마) — 이번 단계·예전에 푼 문제는 피해요 */
export function pickTheme(k: string, level: number, ctx: PickCtx, tries = 120): Q | null {
  let oldest: Q | null = null, oldestAt = Infinity;
  for (let t = 0; t < tries; t++) {
    let q: Q;
    try { const raw = themeQ(k, level); q = finish(raw.s, raw); q.th = k; } catch { continue; }
    if (validate(q) || cantHere(q) || ctx.used.has(q.key)) continue;
    const at = (ctx.seenAt.has(q.key) ? 1e9 + ctx.seenAt.get(q.key)! : 0) + (noVoice(q) ? 5e8 : 0);
    if (at === 0) return q;
    if (at < oldestAt) { oldestAt = at; oldest = q; }
  }
  return oldest;
}
