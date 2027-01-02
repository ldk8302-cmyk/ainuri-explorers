import { isWide } from "../wide";
import { friendImg, YAY } from "../data/friends";
import { PT_RATE } from "../config";
import { cheer } from "../data/cheer";
import { errText, fault, rp, N } from "../core/util";
import { buyable, newGames, nudgeAfterMap, type Nudge } from "../game/hub";
import { playLeft } from "../game/extras";
import { boxOpen } from "../game/unlock";
import type { Player } from "../game/player";
import { afterTalk, voiceParts, optText, plain, NURI, say, hush, letterSay, koRead, optLang, ttsNotice, talking } from "../core/speech";
import { listen, stopListen } from "../core/listen";
import { fallbackQ, voiceOf } from "../quiz";
import { finishStage, gainFor, nextQuestion, recordDone, reviewFits, startStage, STAGE_SIZE, type Result, type Stage } from "../game/stage";
import { SUBJ_INFO, GROUP_BY, type StageSub } from "../data/regions";
import { st, get, saveLocal } from "../store";
import { saveMe } from "../api";
import { clearFx, confetti, fx } from "./fx";
import { ico } from "../art/icons";
import { questOf } from "../data/quests";
import { steps } from "../game/map";
import { toyFrom } from "../game/toybox";
import { instrument, music, seqLen, sfx, stopInstrument, prepInst, quietBgm } from "../core/sound";
import { tuneOf } from "../quiz/interactive";
import { drawLines, ixAct, ixAnswerText, ixHtml, ixReveal, boardOf, codeReady, codeRun, codeWhy } from "./widgets";
import { ACT, ACT_POSE, DIR, poseImg, type Pose, solve as solveBoard } from "../quiz/codeKit";
import { addReview, doneReview, dueReview } from "../game/extras";
import { FMT_ICON, FMT_NAME } from "../quiz/interactive";
import { emojify } from "./emoji";
import { flag, stopIdle } from "./idle";
import { ixHint } from "./widgets";
import { ixTip } from "../game/teacher";
import { HELP } from "../game/nurisay";
import { firstOf, short, showOf, type Show } from "../quiz/nurihint";
import { countWith, countables, lineOf, mark, nuriBar, stopHelp } from "./nurihelp";
import { againOf, resultHtml, starRow } from "./result";
import { gains, setGifts, snap } from "./giftBox";
import { pickLevel } from "../quiz";
import { smartHint, wayOf } from "../quiz/hint";
import { jo, soft } from "../core/hangul";
import { GUESS_MAX } from "../game/stage";
import type { Q, Subj } from "../quiz/types";
import { HARD_STK, STAR_MAX } from "../game/levels";
import type { LvSubj } from "../quiz/levels";

let S: Stage | null = null;
let unwait = () => { /* */ };
let watchdog: ReturnType<typeof setInterval> | undefined;
let goHome: () => void = () => {};
let run = 0; // 처음 시도에 연달아 맞힌 수(선생님 칭찬용)
let keep = false; // 칭찬 말풍선을 다음 문제까지 남겨요
// ── 찍기 방지: 문제를 듣기도 전에 · 틀리자마자 바로 또 누르면 "찍기"로 세요 ──
// 문제와 보기를 읽어 주는 동안에도 고를 수 있어요. 대신 빠르게 연달아 틀리면 경고하고,
// 찍기가 GUESS_MAX번 쌓이면 이번 단계는 놀이 티켓(놀이 카드)을 받을 수 없어요.
let readyAt = 0;   // 이 문제가 나온 시각
let coolUntil = 0; // 틀린 뒤 잠깐 멈춤
let lastBad = 0;   // 방금 틀린 시각
let warned = 0;    // 경고한 찍기 수
/** 이만큼(밀리초) 안에 틀리면 찍은 것으로 봐요 */
export const GUESS_FIRST_MS = 2000, GUESS_AGAIN_MS = 3000;
/** 자동 테스트(웹드라이버)에서는 찍기를 세지 않아요. window.__kkThink = true 면 켜져요 */
const thinkOn = () => { try { return !(navigator as any).webdriver || !!(window as any).__kkThink; } catch { return true; } };
/** 고르기 문제의 기회: 보기 2개면 1번, 3~4개면 2번(마구 눌러서 맞히지 못하게) */
export const triesOf = (q: NonNullable<Stage["q"]>) => (isMc(q) ? (q.opts.length <= 2 ? 1 : 2) : 3);
export const setHome = (f: () => void) => { goHome = f; };
export const currentStage = () => S;
/** 내가 만든 게임의 풀이(시험에서 써요) */
export const codePlan = (s: Stage | null = S) => (s?.q?.f === "code" ? solveBoard(boardOf(s))[0] || [] : []);

const OKS = ["잘했어! 🎉", "대단해! ⭐", "우와, 정답이야! 👏", "멋져! 🌟", "최고야! 💖", "척척박사! 🧠"];
const TRY = ["괜찮아! 다시 한번 골라 볼까? 🙂", "아깝다! 그림을 다시 살펴봐요 👀", "좋은 생각이었어! 한 번 더! 💪"];
const app = () => document.getElementById("app")!;

/** 화면에 작은 글씨로 오류 원인 표시 */
function note(e: unknown) { if (S) S.er = errText(e); try { console.warn("[아이누리]", e); } catch { /* */ } }

function schedule(ms: number) {
  unwait();
  unwait = afterTalk(() => advance(), ms); // 칭찬 · 정답 안내를 끝까지 들려주고 넘어가요
  if (S) S.lockAt = Date.now() + Math.max(0, ms - 2800); // 안내 말이 길면 감시 타이머도 그만큼 더 기다려요
}

export function start(sub: StageSub, map: boolean, grp?: string, reg = -1, lv = 0, lh = false) {
  unwait();
  hush();
  st.playing = true; st.hold = false;
  stopIdle(); music(map ? "advq" : "studyq"); // 🎵 모험 퀴즈는 모험 곡을 아주 작게, 학습방 문제는 학습방 곡을 잔잔히
  try { S = startStage(get(st.me!), sub, map, grp, reg, lv, lh); } catch (e) { S = startStage(get(st.me!), "m", false); note(e); }
  try { const s0 = S; S.rv = dueReview(st.me!).filter((q) => reviewFits(s0, q)).slice(0, 2); } catch { /* */ }
  run = 0; keep = false; readyAt = 0; coolUntil = 0; lastBad = 0; warned = 0;
  S.tmsg = HELP.idle; help = null;
  clearInterval(watchdog);
  // 감시 타이머: 정답 표시 후 4초가 지나도 안 넘어가면 강제로 다음 문제
  watchdog = setInterval(() => { if (S && S.lock && S.lockAt && Date.now() - S.lockAt > (talking() ? 11000 : 4000)) advance(); }, 1000);
  advance(true);
}

export function stop() {
  // 퀴즈를 하던 중일 때만 읽기를 멈춰요(화면을 다시 그릴 때마다 불려서, 그림책 읽기까지 끊기던 원인이었어요)
  const had = !!S || st.playing;
  unwait(); clearInterval(watchdog); if (had) { hush(); stopInstrument(); } clearTimeout(moveT); clearFx();
  S = null; st.playing = false; quietBgm(false);
}

/** 다음 문제로(자동·“다음 ▶” 버튼·감시 타이머 모두 여기로) */
export function advance(firstCall = false) {
  try { stopListen(); stopInstrument(); clearTimeout(moveT); clearTimeout(instT); } catch { /* */ }
  if (!S) return;
  unwait();
  if (!firstCall) S.lockAt = 0;
  if (S.i >= STAGE_SIZE) return endStage();
  try {
    fault("next");
    nextQuestion(S, get(st.me!));
  } catch (e) {
    note(e);
    S.q = fallbackQ(S.i); S.used.add(S.q.key); S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; S.hq = false; S.hid = new Set();
    S.ix = { sel: "", got: [], put: {}, fill: [], typed: "", ink: [], badK: "", solved: false };
  }
  try { if (S.q?.rv) doneReview(st.me!, S.q.key); } catch { /* */ }
  try {
    help = null; freeHelp = false; stopHelp();
    if (S.i === 5) S.tmsg = HELP.half;
    else if (S.i === STAGE_SIZE - 1) S.tmsg = HELP.last;
    else if (S.i > 0 && !keep) S.tmsg = "";
    keep = false;
  } catch { /* */ }
  coolUntil = 0; lastBad = 0; readyAt = Date.now(); readSeq++;
  draw();
  try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; } catch { /* */ }
  try { readQuestion(); } catch (e) { note(e); }
}

let instT: ReturnType<typeof setTimeout> | undefined, unread = () => { /* */ };
export function readQuestion() {
  if (!S?.q) return;
  const v = voiceOf(S.q);
  clearTimeout(instT);
  const inst = S.q.x?.inst;
  if (inst) {
    // 악기·리듬 문제: 질문을 다 읽은 "뒤에" 소리를 한 번만 들려줘요(겹치면 리듬을 들을 수 없어요)
    const k = S.q.key, t0 = Date.now(), seq = readSeq;
    let done = false;
    const go = () => { if (done || S?.q?.key !== k || seq !== readSeq) return; done = true; clearTimeout(instT); instrument(inst); };
    // 끝 알림이 안 오는 기기: 아직 읽는 중이면 조금 더 기다려요(최대 9초)
    const wait = () => { if (done) return; if (talking() && Date.now() - t0 < 9000) { instT = setTimeout(wait, 300); return; } go(); };
    say(v.text, v.lang, () => setTimeout(go, 350));
    instT = setTimeout(wait, 1200 + v.text.length * 150);
    return;
  }
  // 글을 아직 못 읽는 친구를 위해: 질문을 읽고 나서 보기도 차례로 읽어 줘요(읽는 중에도 고를 수 있어요)
  if (autoRead(S.q)) {
    const k = S.q.key, seq = ++readSeq; let on = false; markReading(-1); // 앞에 읽던 보기는 멈추고 처음부터(🔊 다시 듣기)
    const go = () => { if (on) return; on = true; clearTimeout(instT); unread(); if (S?.q?.key === k && !S.lock && seq === readSeq) sayAll(); };
    say(v.text, v.lang, go);
    unread(); unread = afterTalk(go, 1500 + v.text.length * 110, 20000); // 질문을 소리로 못 읽는 기기에서도 보기는 읽어 줘요
    return;
  }
  say(v.text, v.lang);
}
/** 🇰🇷 영어 지시문 문제의 한국어 도움말 */
export function koHelp() { if (S?.q?.ko) { hush(); say(S.q.ko, "ko-KR"); } }
/** 악기 소리만 다시 */
export function replaySound() {
  if (!S?.q) return;
  if (S.q.x?.inst) { clearTimeout(instT); readSeq++; hush(); instrument(S.q.x.inst); } else readQuestion();
}

/** 정답(고르기·학습지형 공통) */
function right() {
  if (!S || !S.q) return;
  const q = S.q;
  S.lock = true;
  if (q.f === "anim") setTimeout(() => { if (S?.q === q) animShow(actsNow(S), 0.7); }, 60);
  const tune = q.f === "play" ? tuneOf(q.x.pads, S.ix.fill) : "";
  schedule(tune ? Math.min(3700, 1000 + seqLen(tune) * 1000) : q.f === "anim" ? 700 + actsNow(S).length * 750 : q.f === "paint" ? 2200 : q.f === "speak" ? Math.min(5500, 1500 + q.x.say.length * 90) : q.f === "trace" || q.f === "match" ? 1800 : 1300); // ← 가장 먼저 다음 문제 타이머!
  try { const g = gainFor(S.w); S.pts += g; S.fb = rp(OKS) + ` +${g}점`; } catch (e) { note(e); }
  try { run = S.w === 0 && !S.hq ? run + 1 : 0; keep = run === 3 || run === 6 || run === 9; S.tmsg = keep ? HELP.streak : ""; help = null; stopHelp(); } catch { /* */ }
  try { fx("ok"); if (tune) setTimeout(() => { if (S?.q === q) instrument(tune); }, 500); else sfx("ok"); } catch (e) { note(e); }
  try { recordDone(S, get(st.me!), S.w === 0); fault("done"); } catch (e) { note(e); }
  try { saveLocal(); } catch { /* */ }
  draw();
  try { if (q.en) say(q.en, "en-US"); else if (q.f === "speak") say(q.x.say, q.x.lang); // 내가 말한 게 맞는지 바로 들려줘요
    else if (!tune) say(cheer(q.x?.free ? "art" : q.f === "move" ? "move" : "ok")); } catch { /* */ }
}

/** 틀림(고르기·학습지형 공통): 기회를 다 쓰면(고르기 2번·학습지형 3번) 정답을 보여 주고 넘어가요 */
function wrong(reveal: () => string) {
  if (!S || !S.q) return;
  S.w++;
  const max = triesOf(S.q);
  if (S.w >= max) {
    S.lock = true;
    schedule(2800); // ← 먼저 타이머
    try { S.fb = reveal(); } catch (e) { note(e); }
    try { recordDone(S, get(st.me!), false); fault("done"); } catch (e) { note(e); }
    try { saveLocal(); } catch { /* */ }
  } else {
    S.fb = S.q.f === "code" ? `${codeWhy(S)} (−3점)` : rp(TRY) + (max - S.w === 1 && isMc(S.q) ? " (−3점 · 마지막 기회!)" : " (−3점)");
  }
  run = 0;
  // 처음 틀리면: 누리가 힌트를 저절로 보여 줘요(힌트 수는 그대로) · 학습지형에서 두 번째로 틀리면: 정답 한 조각을 놓아 줘요
  stopHelp(); help = null; let go = () => { say(HELP.wrong, NURI); };
  S.tmsg = HELP.wrong;
  if (S.w >= max) { S.tmsg = HELP.reveal; go = () => say(HELP.reveal, NURI); }
  else {
    try {
      if (S.w === 1) { freeHelp = true; go = helpNow(1); }
      else if (S.w === 2 && piecesLeft(S) > 1 && ixHint(S) === "ok") { S.tmsg = HELP.step; go = () => say(HELP.step, NURI); }
    } catch (e) { note(e); }
  }
  try { fx("no"); sfx("no"); } catch (e) { note(e); }
  draw();
  try { go(); } catch { /* */ }
}
/** 학습지형 문제에서 아직 남은 조각 수 */
function piecesLeft(S: Stage): number {
  const q = S.q!, x = q.x || {}, I = S.ix;
  switch (q.f) {
    case "match": return x.L.length - I.got.length;
    case "order": case "tiles": return x.need.length - I.fill.length;
    case "sort": return x.items.length - I.got.length;
    case "dots": return x.pts.length - I.fill.length;
    case "findall": return x.hit.length - I.got.length;
    case "paint": return x.free ? 0 : x.regs.length - I.got.length;
    case "play": case "anim": return x.free ? 0 : x.need.length - I.fill.length;
    case "code": return x.free ? 0 : x.sol.length; // 명령 놓기: 다음 명령을 놓아 줘도 출발은 아이가 눌러요
    default: return 0;
  }
}

export function pick(k: number) {
  if (!S || S.lock || !S.q || S.bad.has(k) || S.hid.has(k)) return;
  const q = S.q, now = Date.now();
  if (now < coolUntil) return; // 틀린 뒤 잠깐 생각하는 시간
  readSeq++; stopHelp(); // 보기를 고르면 읽어 주기를 멈춰요
  let ok = false;
  try { ok = q.opts[k] === q.ans; } catch (e) { note(e); }
  if (ok) { S.ok = k; return right(); }
  S.bad.add(k);
  let guess = false;
  if (thinkOn()) {
    coolUntil = now + 1000;
    // 문제가 나오자마자 · 틀리자마자 또 눌러서 틀렸어요 → 찍기
    const slow = Number((window as any).__kkGuessX) || 1; // 테스트(느린 기기 흉내)에서만 시간을 늘려요
    guess = lastBad ? now - lastBad < GUESS_AGAIN_MS * slow : now - readyAt < GUESS_FIRST_MS * slow;
    lastBad = now;
    if (guess) S.gs++;
  }
  wrong(() => {
    S!.ok = q.opts.indexOf(q.ans);
    return `정답은 “${q.ans.startsWith("<svg") || q.ans.includes("<span") ? "반짝이는 보기" : q.ans}”예요. 같이 기억해요! 🌟`;
  });
  if (guess && S.gs >= 2 && warned < S.gs) {
    warned = S.gs;
    const line = S.gs >= GUESS_MAX
      ? "🚫 찍었어요! 이번엔 🎟️ 놀이 카드가 없어요. 끝까지 듣고 골라요!"
      : "✋ 잠깐! 빨리 찍으면 🎟️ 놀이 카드가 없어요. 끝까지 듣고 골라요!";
    S.tmsg = line; help = null;
    draw();
    // 경고는 끝까지 들려줘요: 말하는 동안은 보기를 못 누르고, 다음 문제로 넘어가는 것도 말이 끝난 뒤에 해요
    const text = plain(line), dur = Math.min(12000, 1500 + text.length * 150);
    coolUntil = Date.now() + dur;
    const moving = S.lock;
    if (moving) schedule(dur + 600); // 말이 끝났다는 신호가 안 오는 기기도 있어서 넉넉히
    try { say(text, "ko-KR", () => { coolUntil = 0; if (moving && S?.lock) schedule(700); }); } catch { /* */ }
  }
}
/** 찍기 경고를 받은 단계인가요? */
export const guessCount = () => S?.gs ?? 0;

// ── 🐲 누리가 보여 주는 힌트 ──
let help: Show | null = null; // 지금 보여 주는 그림 힌트
let helpQ: Q | null = null;
let freeHelp = false;         // 이 문제에서 틀려서 저절로 나온 힌트가 있었나요
/** 도움 한 가지를 준비해요(말풍선 글 · 그림) → 화면을 그린 다음에 할 일(소리 · 반짝이기)을 돌려줘요 */
function helpNow(lv: number): () => void {
  const q = S!.q!;
  const v = showOf(q, (n) => countables(n).length > 0), f = firstOf(q);
  help = lv === 1 ? v : v?.k !== "first" && f ? f : null;
  if (!help) { // 그림으로 보여 주기 어려운 문제: 생각하는 방법 한 문장
    const w = isMc(q) || wayOf(q) ? short(smartHint(q)) : q.f === "speak" ? HELP.hear : WAY_IX.has(q.f!) ? ixTip(q.f!) : HELP.wrong;
    S!.tmsg = w;
    return () => (q.f === "speak" ? say(q.x.say, q.x.lang, undefined, { slow: 0.75 }) : w === HELP.wrong ? say(w, NURI) : say(hintSay(w)));
  }
  const h = help, line = lineOf(h);
  S!.tmsg = line;
  return () => {
    const same = () => S?.q === q && help === h && !S.lock;
    say(line, NURI, () => {
      if (!same()) return;
      if (h.k === "count") countWith(h.n, !!h.en);
      else if (h.k === "hear") { const t = voiceOf(q); if (q.x?.inst) replaySound(); else say(typeof q.x?.say === "string" ? q.x.say : t.text, q.x?.lang || t.lang, undefined, { slow: 0.72 }); }
      else if (h.k === "first" && h.say) say(h.en ? letterSay(h.say) : h.say, h.en ? "en-US" : "ko-KR", undefined, { slow: 0.85 });
      else if (h.k === "syl") say(h.s.join(", "), "ko-KR", undefined, { slow: 0.8 });
      else if (h.k === "spot") say(plain(h.t), "ko-KR", undefined, { slow: 0.85 });
    });
  };
}
/** 한 걸음을 대신 해 주지 않고 방법만 말해도 되는 형식 */
const WAY_IX = new Set<string>(["trace", "move", "code", "anim"]);
export { optText, plain };
/** 힌트를 읽는 말: 🔊 그림은 "소리"라고 읽어요("를 다시 듣고"처럼 들리지 않게) */
export const hintSay = (w: string) => plain(w.replace(/🔊(?=[를을로])/gu, "소리"));
const isMc = (q: NonNullable<Stage["q"]>) => !q.f || q.f === "mc" || q.f === "listen";

/** 힌트를 쓸 수 있나요? */
/** 출석·미션으로 모아 둔 보너스 힌트 */
const bonusHints = () => { try { return st.me ? N(get(st.me).bh) : 0; } catch { return 0; } };
export function canHint(S: Stage) {
  const q = S.q;
  if (!q || S.lock || (S.hints <= 0 && bonusHints() <= 0)) return false;
  if (isMc(q) || q.f === "keypad") return (S.hl || 0) < 2; // 1번째 그림으로 보기 · 2번째 틀린 보기 지우기(숫자 쓰기는 앞자리)
  if (S.hq) return false;
  return !S.ix.solved;
}

/** 배운 것을 보러 가기 전에 읽던 말을 멈춰요 */
export const hushNow = () => { readSeq++; stopHelp(); clearTimeout(instT); hush(); };

/** 💡 누리 힌트(점수는 깎이지 않아요): 1번째 그림 · 소리로 보여 주기 → 2번째 틀린 보기를 지워 둘만 남기기 / 학습지형은 한 걸음 대신 해 주기 */
export function hint() {
  if (!S || !S.q || !canHint(S)) return;
  const q = S.q;
  if (S.hints > 0) S.hints--; else { const p = get(st.me!); p.bh = Math.max(0, N(p.bh) - 1); }
  S.hu++; S.hq = true; S.hl = (S.hl || 0) + 1;
  readSeq++; stopHelp(); clearTimeout(instT); hush();
  const lv = S.hl >= 2 || freeHelp ? 2 : 1; // 틀렸을 때 이미 한 번 보여 줬으면 바로 다음 도움으로
  let go = () => {}, glow = false;
  if (isMc(q)) {
    try { go = helpNow(lv); } catch (e) { note(e); help = null; S.tmsg = HELP.think; }
    // 두 번째 도움이거나, 그림으로 보여 줄 것이 없으면 틀린 보기를 지워요(늘 둘은 남겨요)
    const left = q.opts.map((_, i) => i).filter((i) => !S!.bad.has(i) && !S!.hid.has(i)), out = left.filter((i) => q.opts[i] !== q.ans).sort(() => Math.random() - 0.5);
    const n = Math.min(left.length - 2, lv === 2 ? 2 : help ? 0 : 1);
    if (n > 0) { out.slice(0, n).forEach((i) => S!.hid.add(i)); const g = go; S.tmsg = `❌ ${HELP.not} ${S.tmsg}`; go = () => say(HELP.not, NURI, () => { if (S?.q === q && !S.lock) g(); }); }
  } else if (q.f === "keypad" && (lv === 1 || String(q.x?.n ?? "").length < 2)) {
    go = helpNow(lv);
  } else {
    let r = "";
    try { r = ixHint(S); } catch (e) { note(e); }
    if (r === "done") { S.tmsg = HELP.done; S.ok = 0; try { sfx("pop"); } catch { /* */ } return right(); }
    glow = true; help = null;
    if (q.f === "speak" || WAY_IX.has(q.f!)) go = helpNow(1); else { S.tmsg = HELP.step; go = () => say(HELP.step, NURI); }
  }
  try { sfx("sparkle"); } catch { /* */ }
  const sig = (e: Element) => e.className + "|" + e.innerHTML, box = () => [...document.querySelectorAll(".ix button, .ix .slot, .ix .kin, .ix [data-act] > *")];
  const old = new Map<string, number>(); if (glow) box().forEach((e) => old.set(sig(e), (old.get(sig(e)) || 0) + 1));
  draw();
  if (glow) box().forEach((e) => { const k = sig(e), n = old.get(k) || 0; if (n) old.set(k, n - 1); else e.classList.add("hstep"); }); // 누리가 해 준 곳이 반짝여요
  try { go(); } catch { /* */ }
}

// ── 보기 읽어 주기: 지금 읽는 보기를 노랗게 빛내요 ──
let readSeq = 0;
/** 읽고 있는 보기 표시(-1: 모두 끄기) */
function markReading(i: number) {
  try {
    document.querySelectorAll(".opt.reading, .sayopt.reading").forEach((e) => e.classList.remove("reading"));
    if (i < 0) return;
    document.querySelector(`.opt[data-act=pick][data-arg="${i}"]`)?.classList.add("reading");
    document.querySelector(`.sayopt[data-arg="${i}"]`)?.classList.add("reading");
  } catch { /* */ }
}
/** 보기 하나 읽기 → 다 읽으면 done(onend가 안 오는 기기도 있어서 시간이 지나면 넘어가요) */
function readOne(i: number, text: string, seq: number, done: () => void) {
  const ko = optLang(text, S?.q?.s || "") === "ko-KR";
  let over = false;
  const fin = () => { if (over) return; over = true; clearTimeout(fb); if (seq === readSeq) done(); };
  const fb = setTimeout(fin, 2200 + text.length * (ko ? 260 : 150));
  markReading(i);
  say(ko ? koRead(text) : S?.q?.x?.ln ? text : letterSay(text), ko ? "ko-KR" : "en-US", fin);
}
/** 영어 보기 읽어 주기(🔊 버튼) */
export function sayOpt(k: number) {
  const o = S?.q?.opts[k];
  if (!o) return;
  const t = optText(o);
  const seq = ++readSeq;
  if (t) readOne(k, t, seq, () => markReading(-1));
}
/** 보기를 하나씩 차례로 읽어 줘요(읽는 보기가 빛나요) */
export function sayAll() {
  const q = S?.q;
  if (!q) return;
  const idx = q.opts.map((o, i) => i).filter((i) => !(S!.bad.has(i) || S!.hid.has(i)) && plain(q.opts[i]));
  if (!idx.length) return;
  const seq = ++readSeq;
  let n = 0;
  const next = () => {
    if (seq !== readSeq || !S || S.q !== q || S.lock || n >= idx.length) { markReading(-1); return; }
    const i = idx[n++];
    readOne(i, optText(q.opts[i]), seq, next);
  };
  next();
}
/** 읽기 멈추기(다음 문제·보기를 눌렀을 때) */
export function stopReading() { readSeq++; markReading(-1); }
/** 보기를 소리로 모두 읽어 줄 수 있나요? (글자·숫자로 된 보기) */
export function canSay(q: NonNullable<Stage["q"]>) {
  if (!isMc(q) || q.opts.some((o) => o.startsWith("<svg"))) return false;
  return q.opts.every((o) => /[가-힣ㄱ-ㅣ]|[a-zA-Z]|\d/.test(plain(o)));
}
/** 글자 모양을 알아보는 문제(소리로 읽으면 답이 들려요)는 보기를 읽지 않아요 */
const NO_READ = new Set(["same", "eabc"]);
const bare = (t: string) => plain(t).toLowerCase().replace(/[.!?:,"“”‘’']/g, "").trim();
/** 문제를 읽은 뒤 보기도 자동으로 읽어 줄까요? */
export function autoRead(q: NonNullable<Stage["q"]>) {
  if (!canSay(q) || NO_READ.has(q.t) || q.x?.nr) return false;
  if (q.x?.rd) return true; // 이야기 문제: 이야기에 정답 말이 들어 있어도 보기를 읽어 줘요
  if (!q.voice) return true; // 화면 글과 같은 질문(이야기 문제 등)은 언제나 보기를 읽어 줘요
  // 들려준 소리 자체가 정답이면(“치즈” 듣고 고르기) 보기를 읽지 않아요. 이야기 · 질문 속에 정답 낱말이 섞여 있는 것은 괜찮아요
  const a = bare(q.ans);
  return !(a && voiceParts(q.voice).some((x) => bare(x) === a));
}
export function canRead(q: NonNullable<Stage["q"]>) {
  if (q.s !== "e" || !isMc(q) || q.x?.nr === 2) return false;
  if (q.f === "listen" && typeof q.x?.say === "string" && bare(q.x.say) === bare(q.ans)) return false; // 들은 소리와 똑같은 보기를 고르는 문제: 보기를 들려주면 글자를 안 봐도 맞혀요
  return q.opts.every((o) => !o.startsWith("<svg") && !!plain(o));
}

/** 학습지형 문제 동작(누르기·끌어서 놓기·따라 쓰기) */
export function ix(arg: string) {
  if (!S || S.lock || !S.q || !S.q.f || S.q.f === "mc" || S.q.f === "listen") return;
  if (S.q.f === "speak" && arg === "sp:go") return micGo();
  if (S.q.f === "speak" && arg === "sp:model") { try { hush(); say(S.q.x.say, S.q.x.lang); } catch { /* */ } return; }
  if (S.q.f === "speak" && arg === "sp:skip") return micSkip("");
  if (S.q.f === "play" && arg === "n:hear") return replaySound();
  if (S.q.f === "move" && arg === "mv:go") return moveGo();
  if (S.q.f === "move" && arg === "mv:skip") return moveSkip();
  if (S.q.f === "code" && arg === "cd:go") return codeGo();
  if (S.q.f === "anim" && arg === "an:see") return animGo();
  if (S.q.f === "play") { // 🎹 누른 소리가 바로 나요(문제를 읽던 말과 들려주던 가락은 멈춰요)
    const pad = S.q.x.pads[Number(arg.slice(2))];
    if (pad) { clearTimeout(instT); readSeq++; hush(); stopInstrument(); instrument(pad.s); }
  }
  let r: string = "";
  try { r = ixAct(S, arg); } catch (e) { note(e); }
  if (r === "done") { S.ok = 0; return right(); }
  if (r === "bad") {
    return wrong(() => { ixReveal(S!); S!.ok = 0; return ixAnswerText(S!) + " 같이 기억해요! 🌟"; });
  }
  if (S.q.f === "play") { /* 악기 소리가 나니까 톡 소리는 빼요 */ }
  else if (r === "ok") { try { sfx("pop"); } catch { /* */ } }
  else if (arg.startsWith("tr:")) { /* 따라 쓰기: 조용히 */ }
  else { try { sfx("tap"); } catch { /* */ } }
  draw();
}
export const ixState = () => S?.ix ?? null;

// ── 🤸 몸으로 해요: 시작을 누르면 동작 그림이 차례로 바뀌고, 다 하면 "다 했어요!" ──
let moveT: ReturnType<typeof setTimeout> | undefined;
function moveGo() {
  if (!S?.q || S.lock || S.ix.mic) return;
  const q = S.q, x = q.x, ms = Number((window as any).__kkMoveMs) || x.sec * 1000;
  clearTimeout(moveT); clearTimeout(instT); readSeq++;
  ixAct(S, "mv:go");
  const show = () => {
    if (!S || S.q !== q || S.lock) return;
    draw();
    const k = S.ix.fill.length - 1;
    if (!S.ix.mic) { try { sfx("sparkle"); say(cheer("tried")); } catch { /* */ } return; }
    try { hush(); let on = false; const go = () => { if (!on && S?.q === q && S.ix.mic && S.ix.fill.length - 1 === k) { on = true; if (x.beat) instrument(x.beat); } }; say(plain(x.steps[k][1]), "ko-KR", go); setTimeout(go, 2600); } catch { /* */ }
    moveT = setTimeout(() => { if (S && S.q === q && !S.lock) { ixAct(S, "mv:next"); show(); } }, ms);
  };
  show();
}
// ── 🤖 명령 놓기: 출발을 누르면 놓은 명령대로 한 칸씩 움직여요 ──
const stepMs = (ms: number) => Number((window as any).__kkMoveMs) || ms;
function codeGo() {
  if (!S?.q || S.lock || S.ix.mic || !codeReady(S)) return;
  const q = S.q, r = codeRun(S), ms = stepMs(q.x.rule ? 360 : 430), rule = !!q.x.rule;
  ixAct(S, "cd:go"); S.tmsg = "";
  try { readSeq++; hush(); } catch { /* */ }
  draw();
  const live = () => S?.q === q && !S.lock && !!S.ix.mic;
  const b0 = boardOf(S); if (b0.hero === "robot") (["R", "L", "U", "D", "jump", "dizzy", "wow", "cheer"] as Pose[]).forEach((p) => { new Image().src = poseImg("robot", p); }); // 움직일 때 깜빡이지 않게
  let i = 0;
  const step = () => {
    if (!live()) return;
    const me = document.querySelector<SVGGElement>(".cbox .cme"), s = r.steps[i++];
    document.querySelectorAll(".cslot.run").forEach((e) => e.classList.remove("run"));
    const img = me?.querySelector("image"), look = (p: Pose) => { if (img && b0.hero === "robot") img.setAttribute("href", poseImg("robot", p)); };
    if (!s && !r.bump) look(r.ok ? "cheer" : "wow");
    if (!s || !me) { setTimeout(() => { if (live()) ix("cd:end"); }, ms * (b0.hero === "robot" ? 1.6 : 0.6)); return; }
    if (!rule) document.querySelector(`.cslot[data-k="${s.k}"]`)?.classList.add("run");
    const X = s.x * 60, Y = s.y * 60, to = `translate(${X}px,${Y}px)`, v = DIR[s.d], from = getComputedStyle(me).transform; look(s.ev === "jump" ? "jump" : (s.d as Pose)); if (s.ev === "bump") setTimeout(() => look("dizzy"), ms * 0.45);
    try {
      if (s.ev === "bump") me.animate([{ transform: to }, { transform: `translate(${X + v[0] * 16}px,${Y + v[1] * 16}px)` }, { transform: `translate(${X - v[0] * 5}px,${Y - v[1] * 5}px)` }, { transform: to }], { duration: ms });
      else if (s.ev === "jump") { const m = new DOMMatrixReadOnly(from); me.animate([{ transform: from }, { transform: `translate(${(m.e + X) / 2}px,${(m.f + Y) / 2 - 26}px)` }, { transform: to }], { duration: ms, easing: "ease-in-out" }); }
      else me.animate([{ transform: from }, { transform: to }], { duration: ms * 0.85, easing: "ease-in-out" });
    } catch { /* */ }
    me.style.transform = to;
    if (s.ev === "get") { const g = boardOf(S!).get.findIndex((p) => p[0] === s.x && p[1] === s.y); setTimeout(() => document.querySelector(`.cget[data-k="${g}"]`)?.setAttribute("opacity", "0"), ms * 0.6); }
    try { if (s.ev !== "bump") sfx(s.ev === "get" ? "sparkle" : "tap"); } catch { /* */ }
    setTimeout(step, ms);
  };
  setTimeout(step, ms * 0.4);
}

// ── 🎬 애니메이션: 놓은 카드 차례대로 주인공이 움직여요 ──
/** 지금 보여 줄 움직임(맞히는 문제는 본보기, 만드는 문제는 내가 놓은 것) */
const actsNow = (s: Stage): string[] => { const x = s.q!.x; return x.free ? s.ix.fill.map((k) => x.acts[k]) : x.need; };
const AN: Record<string, Keyframe[]> = {
  jump: [{ transform: "none" }, { transform: "translateY(-46px)" }, { transform: "none" }, { transform: "translateY(-26px)" }, { transform: "none" }],
  spin: [{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }], big: [{ transform: "none" }, { transform: "scale(1.65)" }, { transform: "scale(1.65)" }, { transform: "none" }],
  hi: [{ transform: "none" }, { transform: "rotate(-9deg)" }, { transform: "rotate(9deg)" }, { transform: "none" }], nap: [{ transform: "none" }, { transform: "rotate(86deg) translateY(6px)" }, { transform: "rotate(86deg) translateY(6px)" }, { transform: "none" }],
  shake: [{ transform: "none" }, { transform: "translateX(-14px) rotate(-10deg)" }, { transform: "translateX(14px) rotate(10deg)" }, { transform: "translateX(-14px) rotate(-10deg)" }, { transform: "translateX(14px) rotate(10deg)" }, { transform: "none" }],
  hide: [{ opacity: 1 }, { opacity: 0, transform: "scale(.2)" }, { opacity: 0, transform: "scale(.2)" }, { opacity: 1, transform: "none" }], wow: [{ transform: "none" }, { transform: "scale(1.15,.88)" }, { transform: "scale(.9,1.14)" }, { transform: "scale(1.1,.94)" }, { transform: "none" }]
};
function animShow(acts: string[], sp = 1, done?: () => void) {
  const q = S?.q, ms = stepMs(1050 * sp); let i = 0, at = 60;
  const step = () => {
    if (!S || S.q !== q) return;
    const p = document.querySelector<SVGGElement>(".abox .anp"), h = p?.querySelector<SVGGElement>(".anh"), b = p?.querySelector<SVGGElement>(".anb"), a = acts[i];
    document.querySelectorAll(".aslot.run").forEach((e) => e.classList.remove("run"));
    if (!p || !h || !b || !a) return done?.();
    if (q!.x.free || S.lock) document.querySelector(`.aslot[data-k="${i}"]`)?.classList.add("run");
    const im = h.querySelector("image")!, bot = /\/cr-/.test(im.getAttribute("href") || "");
    if (bot) { im.setAttribute("href", poseImg("robot", ACT_POSE[a] || "D")); setTimeout(() => im.setAttribute("href", poseImg("robot", "D")), ms * 0.92); }
    try {
      if (a === "go") { const nx = at > 230 ? 60 : at + 50; p.animate([{ transform: `translate(${at}px,132px)` }, { transform: `translate(${(at + nx) / 2}px,124px)` }, { transform: `translate(${nx}px,132px)` }], { duration: ms * 0.8 }); p.style.transform = `translate(${nx}px,132px)`; at = nx; }
      else if (bot && a === "nap") h.animate([{ transform: "none" }, { transform: "translateY(3px) scale(1.03,.97)" }, { transform: "none" }, { transform: "translateY(3px) scale(1.03,.97)" }, { transform: "none" }], { duration: ms * 0.85, easing: "ease-in-out" });
      else h.animate(AN[a], { duration: ms * 0.85, easing: "ease-in-out" });
      const say_ = ACT[a][2]; b.querySelector("text")!.textContent = say_; if (say_) b.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 1 }, { opacity: 0 }], { duration: ms * 0.9 });
      sfx(a === "jump" ? "pop" : "tap");
    } catch { /* */ }
    i++; setTimeout(step, ms);
  };
  step();
}
function animGo() {
  if (!S?.q || S.lock || S.ix.mic) return;
  const q = S.q, acts = actsNow(S); if (!acts.length) return;
  try { readSeq++; hush(); } catch { /* */ }
  ixAct(S, "an:see"); draw();
  setTimeout(() => animShow(acts, 1, () => { if (S?.q === q && !S.lock) { ixAct(S, "an:end"); draw(); } }), 250);
}
/** 지금 움직이기 어려운 곳이면 그냥 넘어가요 */
function moveSkip() {
  if (!S?.q || S.lock) return;
  clearTimeout(moveT);
  S.lock = true; schedule(1500);
  try { ixReveal(S); S.ix.solved = true; S.ok = 0; S.fb = "넓은 곳에 가면 꼭 해 봐요! 🌟"; recordDone(S, get(st.me!), false, true); } catch (e) { note(e); }
  try { saveLocal(); } catch { /* */ }
  draw();
}
/** 🎤 말하기: 한 번 듣고 맞았는지 봐요(소리가 안 들리면 틀린 걸로 치지 않아요) */
function micGo() {
  if (!S?.q || S.ix.mic) return;
  const q = S.q;
  try { hush(); } catch { /* */ }
  S.ix.mic = 1; S.ix.heard = ""; S.ix.badK = ""; S.fb = "";
  try { sfx("tap"); } catch { /* */ }
  draw();
  listen(q.x.lang, (alts) => {
    if (!S || S.q !== q) return;
    ix("sp:h:" + JSON.stringify(alts.slice(0, 5)));
  }, (why) => {
    if (!S || S.q !== q) return;
    S.ix.mic = 0;
    if (why === "denied") return micSkip("🎤 마이크를 쓸 수 없어서 말하기 문제는 넘어가요. (설정에서 마이크를 허락하면 다시 나와요)");
    S.fb = why === "none" ? "🎤 소리가 안 들렸어요. 버튼을 누르고 크게 말해요!" : "🎤 잘 안 들렸어요. 다시 한 번 해 봐요!";
    draw();
  });
}
/** 말하기가 어려우면 정답을 들려주고 넘어가요 */
function micSkip(msg: string) {
  if (!S?.q || S.lock) return;
  const q = S.q;
  stopListen();
  S.lock = true;
  schedule(2800);
  try { ixReveal(S); S.ok = 0; S.fb = msg || `정답은 “${q.x.say}”예요. 다음에 또 말해 봐요! 🌟`; } catch (e) { note(e); }
  try { recordDone(S, get(st.me!), false, true); } catch (e) { note(e); }
  try { saveLocal(); } catch { /* */ }
  draw();
  try { say(q.x.say, q.x.lang); } catch { /* */ }
}
/** 디자인 확인용: 기다리던 자동 진행을 취소 */
export function cancelAdvance() { unwait(); if (S) S.lockAt = 0; }
export const ixDrop = (from: string, to: string) => {
  if (!S?.q) return;
  if (S.q.f === "order" || S.q.f === "tiles") return ix(from);
  ix(from);
  if (S && !S.lock && S.ix.sel) ix(to);
};

function bigHtml(q: NonNullable<Stage["q"]>, revealed: boolean) {
  if (q.f === "listen" || q.big === "🎧") return `<button class="plate listen" data-act="replay" aria-label="다시 듣기"><span class="lsp">🔊</span><small>눌러서 다시 들어요</small></button>`;
  if (!q.big) return "";
  const cls = q.bk === "one" ? "pic one" : q.bk;
  const inner = q.bk === "pic" || q.bk === "one" || q.bk === "text" ? `<span class="ems ${q.sil && !revealed ? "sil" : ""}">${q.big}</span>` : q.big;
  return `<div class="plate ${cls}">${inner}</div>`;
}

/** 이 문제에서 나는 악기 소리들(있으면 배경음악이 쉬고, 녹음을 미리 받아 둬요) */
const sounds = (q: any): string[] => [q.x?.inst, q.x?.beat, ...(q.f === "play" ? (q.x?.pads || []).map((p: any) => p.s) : [])].filter(Boolean);
let prepped = "";
function ears() {
  const q = S!.q!, w = sounds(q); quietBgm(w.length > 0);
  if (w.length && prepped !== q.key) { prepped = q.key; prepInst(w); }
}
export function draw() {
  if (!S || !S.q) return;
  if (S.q !== helpQ) { if (helpQ && help) { help = null; S.tmsg = ""; } helpQ = S.q; freeHelp = false; S.hl = 0; } // 새 문제에는 앞 문제 힌트가 남지 않아요
  try { ears(); } catch { /* */ }
  try {
    fault("draw");
    app().innerHTML = emojify(playHtml(S), true);
    if (S.q.f === "match") { requestAnimationFrame(drawLines); }
    if (help) mark(help);
  } catch (e) {
    note(e);
    // 그림이 그려지지 않아도 진행할 수 있는 최소 화면
    const q = S.q;
    app().innerHTML = `<div class="card play" data-sj="${q.s}"><p class="qtext">${q.sub}</p><div class="opts">${q.opts.map((o, i) => `<button class="opt" data-act="pick" data-arg="${i}">${o}</button>`).join("")}</div><div class="err">⚠ ${S.er}</div>${S.lock ? nextBtn() : ""}<button class="ghost wide" data-act="quit">그만하기</button></div>`;
  }
}
const nextBtn = () => `<div class="nextbar"><button class="pri nextb" data-act="next">다음 ▶</button></div>`;

function playHtml(S: Stage) {
  const q = S.q!, rev = S.ok >= 0;
  const info = SUBJ_INFO[q.s];
  const prog = [...Array(STAGE_SIZE)].map((_, i) => `<i class="${i < S.i ? "d" : i === S.i ? "c" : ""}"></i>`).join("");
  const sv = q.opts.some((o) => o.startsWith("<svg"));
  const emo = !sv && q.opts.every((o) => [...o].length <= 2 && /\p{Extended_Pictographic}/u.test(o));
  const long = !sv && (q.long || q.opts.some((o) => o.length > 9));
  const labs = q.opts.some((o) => o.includes('class="lab"'));
  const cls = q.x?.ox ? "ox" : sv ? "svgs" : labs ? "labs" : emo ? "emos" : long ? "long" : q.opts.length === 2 ? "two" : "";
  const isIx = !!q.f && q.f !== "mc" && q.f !== "listen";
  const fmtChip = q.x?.ox ? (q.ko ? "" : `<span class="fmtchip">⭕❌ 맞을까 틀릴까</span>`) : q.f && q.f !== "mc" ? `<span class="fmtchip">${FMT_ICON[q.f]} ${q.f === "trace" && q.x?.g?.startsWith("@") ? "따라 그리기" : FMT_NAME[q.f]}</span>` : "";
  const koBtn = q.ko ? `<button class="kohelp" data-act="koHelp" aria-label="한국어로 도움 듣기">🇰🇷 <span class="lg">한국어 </span>도움</button>` : "";
  const rd = canRead(q), sa = rd || autoRead(q);
  return `
  <div class="playtop">
    <span class="chip psubj">${S.lv ? `${info.icon} ${info.name} · <b class="lvchip">${S.lh ? "🔥" : ""}${S.lv}단계</b>` : S.grp && GROUP_BY[S.grp] ? `${GROUP_BY[S.grp].icon} ${GROUP_BY[S.grp].name}${GROUP_BY[S.grp].hide ? "" : ` · ${info.icon} ${info.name}`}` : `${info.icon} ${info.name}`}${S.boss ? ` · <span class="bosschip">${ico("boss", 20)} 보스</span>` : ""}</span>
    <div class="prog" aria-label="${S.i + 1}번째 문제">${prog}</div>
    <span class="chip pscore">${S.pts}점</span>
    ${S.gs >= GUESS_MAX ? '<span class="chip notk" title="찍어서 푼 단계">🚫🎟️</span>' : ""}
  </div>
  <div class="card play" data-sj="${q.s}">
    <div class="qhead${[q.rv, fmtChip, sa, koBtn].filter(Boolean).length >= 2 ? " crowd" : ""}"><span class="qno">${S.i + 1}/${STAGE_SIZE}</span>${q.rv ? '<span class="rvchip">🔁 복습</span>' : ""}${fmtChip}${sa ? '<button class="sayall" data-act="sayAll" aria-label="보기 모두 듣기">🔊 보기<span class="lg"> 듣기</span></button>' : ""}${koBtn}<button class="spk" data-act="speak" aria-label="다시 듣기">🔊</button></div>
    ${bigHtml(q, rev)}
    <p class="qtext${q.ko ? " en" : ""}">${q.sub}${q.ko ? `<small class="kosub">${q.ko}</small>` : ""}</p>
    ${q.f === "listen" && typeof q.x?.say === "string" && ttsNotice() !== "ok" ? `<details class="ttscap"><summary>🔤 소리가 안 들리면 글자로 보기</summary><b lang="${q.x.lang || "ko-KR"}">${q.x.say.replace(/[<>&]/g, "")}</b></details>` : ""}
    ${isIx ? `<div class="ix f-${q.f}">${ixHtml(S)}</div>` : `<div class="opts ${cls}${rd ? " rd" : ""}">${q.opts.map((o, i) => {
      const off = rev || S.bad.has(i) || S.hid.has(i);
      const b = `<button class="opt c${i % 4} ${rev ? (o === q.ans ? "right" : "dim") : S.bad.has(i) ? "wrong" : S.hid.has(i) ? "hoff" : ""}" data-act="pick" data-arg="${i}" ${off ? 'aria-disabled="true"' : ""}>${soft(o)}</button>`;
      return rd ? `<div class="optw">${b}<button class="sayopt" data-act="sayOpt" data-arg="${i}" aria-label="${i + 1}번 보기 듣기">🔊</button></div>` : b;
    }).join("")}</div>`}
    <div class="fb ${rev ? "good" : S.w ? "soft" : ""}" role="status">${S.fb}</div>
    ${S.lv && S.w && !rev && !S.map ? `<button class="ghost lvpeek" data-act="lvPeek">📖 배운 것 보고 오기</button>` : ""}
    ${teaBar(S)}
    ${S.er ? `<div class="err">⚠ ${S.er}</div>` : ""}
    <button class="ghost wide quit" data-act="quit">그만하기</button>
  </div>
  ${rev && isWide() ? `<div class="yaypal" aria-hidden="true">${friendImg(YAY[(S.i + q.ans.length + q.sub.length) % YAY.length], 240)}</div>` : ""}${S.lock ? nextBtn() : ""}`;
}

/** 누리 자리: 얼굴(누르면 힌트) · 짧은 말 · 그림 힌트 */
function teaBar(S: Stage) {
  const bh = bonusHints(), q = S.q!;
  return nuriBar({ msg: S.tmsg || (S.hints + bh > 0 || S.lock ? "" : HELP.none), show: help, ok: canHint(S), hints: S.hints, more: bh,
    mood: S.lock ? (S.w < triesOf(q) ? "joy" : "look") : help?.k === "hear" || (q.f === "listen" && !help) ? "listen" : help || S.w ? "look" : "" });
}

let result: Result | null = null;
export const lastResult = () => result;

/** 📖 76단계: 이야기 모험이 끝나면 같은 결과 화면과 보상으로 이어요 */
export function finishQuest(stage: Stage, ep = -1) { S = stage; endStage(ep); }
function endStage(ep = -1) {
  if (!S) return;
  unwait(); clearInterval(watchdog); clearFx();
  const p = get(st.me!), was = snap(p);
  let r: Result;
  try { fault("end"); r = finishStage(S, p); }
  catch (e) {
    note(e);
    const sc = Math.max(0, Math.min(100, S.pts));
    r = { sc, stars: sc >= 90 ? 3 : sc >= 70 ? 2 : sc >= 50 ? 1 : 0, bonus: 0, got: sc, lines: [], win: sc >= 70, levelUp: false, mapPass: null, msg: "잘했어요!" };
    try { p.xp += sc; p.pt += Math.round(sc * PT_RATE); p.done++; } catch { /* */ }
  }
  // 🎁 이야기를 처음 끝내면 그 놀이가 장난감으로 놀이 상자에 들어가요
  const ty = ep >= 0 && S.map && !S.re && r.mapPass ? toyFrom(S.ri, ep) : undefined; if (ty) { r.lines.push(`🎁 새 장난감: ${ty.name}`); r.toy = ty.name; }
  if (ep >= 0) r.story = questOf(S.ri)?.ep[ep]?.gift;
  setGifts(gains(was, p, ty), r);
  result = r;
  try { addReview(st.me!, S.wrongs); } catch { /* */ }
  let nd: Nudge | null = null;
  try { if (S.map) nd = nudgeAfterMap(p, N(p.tk) > 0 || playLeft(p.id) > 0); } catch { /* */ }
  const er = S.er;
  const ag = againOf(S, ep);
  try { flag.score(r.sc); music(S.map ? "adventure" : "study"); sfx(r.sc >= 50 ? "fanfare" : "sparkle"); } catch { /* */ }
  S = null; st.playing = false; st.hold = true;
  saveMe().catch(() => {});
  const lg = r.lvg, LS = r.lsub as LvSubj | undefined, LL = r.lv || 0;
  const lvWin = lg && LS ? `<div class="lvwin ${lg.first || lg.perfect ? "big" : ""}">
      <div class="lvmedal">${lg.all ? "🎓" : lg.perfect ? "👑" : lg.first ? (r.lh ? HARD_STK[LS]?.[LL - 1][0] ?? "🔥" : "🏅") : lg.grade >= 2 ? "⭐" : "🌱"}</div>
      <b>${SUBJ_INFO[LS].name} ${r.lh ? "🔥 도전 " : ""}${LL}단계 ${lg.all ? "· 모든 단계 습득!" : lg.first && r.lh ? `성공! ${HARD_STK[LS]?.[LL - 1][1] ?? "도전"} 스티커!` : lg.first ? (lg.perfect ? "습득! 만점 왕관까지!" : "습득! 메달 획득!") : lg.perfect ? "만점 왕관!" : lg.full ? "별 다섯 개 완성!" : lg.star ? "별 하나 더!" : "연습 완료!"}</b>
      ${starRow(lg.stars ?? 0, lg.star)}
    </div>` : "";
  const stars = [0, 1, 2].map((i) => `<span class="${i < r.stars ? "on" : "off"}" style="animation-delay:${(0.5 + i * 0.4).toFixed(2)}s">${starSvg(i < r.stars)}</span>`).join("");
  const canPlay = boxOpen(p) && newGames(p) > 0;
  app().innerHTML = emojify((r.sc >= 50 || lg?.first ? confetti(lg?.first || lg?.perfect ? 90 : r.sc === 100 ? 60 : 36) : "") + resultHtml({ p, r, nd, ag, lvWin, stars, er, canPlay: canPlay || !!r.tk, LS, LL, pics: LS && (lg?.stars ?? 0) < STAR_MAX ? nextPics(p, LS, LL, r.lh) : [] }));
  try { window.scrollTo(0, 0); } catch { /* */ }
  const el = () => document.getElementById("sc");
  let n = 0;
  const stp = Math.max(1, Math.ceil(r.sc / 45));
  const iv = setInterval(() => {
    n = Math.min(r.sc, n + stp);
    const e = el();
    if (e) e.innerHTML = `${n}<small>점</small>`;
    if (n >= r.sc || !e) clearInterval(iv);
  }, 28);
  // ⭐ 점수를 말한 다음: 별을 몇 개 모았는지 · 새 문제가 더 있다고 알려 줘요(그사이 다른 화면으로 가면 말하지 않아요)
  const more = lg && LS ? () => { if (result === r && !S && document.getElementById("sc")) say(starSay(lg)); } : undefined;
  if (lg?.first || lg?.perfect || lg?.full) { try { setTimeout(() => sfx("fanfare"), 900); } catch { /* */ } if (lg.full && !lg.first && !lg.perfect) { more!(); return; } say(cheer(lg.all ? "master" : lg.first ? "medal" : "crown"), "ko-KR", more); return; }
  const bravo = () => say(cheer(r.sc === 100 ? "full" : r.win ? "win" : "done"), "ko-KR", more);
  // 📖 이야기는 해낸 일을 먼저 말하고 칭찬해요(그사이 선물 상자를 열면 상자 쪽 말이 나와요)
  if (r.story) say(r.story + "!", "ko-KR", () => { if (result === r && !S && document.getElementById("rsheet")?.hidden) bravo(); }); else bravo();
}

/** 끝 화면에서 누리가 하는 말 */
export const starSay = (lg: { stars?: number; star?: boolean; full?: boolean }) => lg.full ? "별 다섯 개를 모두 모았어요! 정말 대단해요!"
  : (lg.stars ?? 0) >= STAR_MAX ? "별 다섯 개를 모두 모은 단계예요. 다음 단계에도 가 볼까요?"
  : lg.star ? `별을 ${["", "한", "두", "세", "네"][lg.stars!]} 개 모았어요! 새로운 문제가 더 기다리고 있어요.` : "새로운 문제가 더 기다리고 있어요. 한 번 더 해 볼까요?";
const NOPIC = new Set(["🎧", "🎤", "🔊", "❓", "👂", "🙋", "👉", "👇", "⭐", "✅", "❌", "➡", "➕", "➖"]);
/** ✨ 다음 판에 나올 만한, 아직 안 풀어 본 문제의 그림 세 개 — 실제로 문제를 고르는 방법(pickLevel)과 똑같이 골라 봐요 */
export function nextPics(p: Player, s: LvSubj, lv: number, hard = false): string[] {
  const out: string[] = [], used = new Set<string>(), seenAt = new Map(p.seen.map((k, i) => [k, i] as const));
  try {
    for (let i = 0; i < 40 && out.length < 3; i++) {
      const q = pickLevel(s, lv, { used, seenAt }, 60, (i % 10) / 9, hard); used.add(q.key);
      if (seenAt.has(q.key)) continue;
      const e = (`${q.big} ${q.opts.join(" ")}`.replace(/<[^>]*>/g, " ").match(/\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*/gu) || []).find((x) => !NOPIC.has(x.replace("\uFE0F", "")) && !out.includes(x));
      if (e) out.push(e);
    }
  } catch (e) { note(e); }
  return out;
}

function starSvg(on: boolean) {
  return `<svg viewBox="0 0 40 40" width="64" height="64" aria-hidden="true"><polygon points="20,3 25.5,14.5 38,16 29,24.5 31.5,37 20,31 8.5,37 11,24.5 2,16 14.5,14.5" fill="${on ? "#ffd23f" : "#e6e2f0"}" stroke="${on ? "#f0a800" : "#cfc8e2"}" stroke-width="2" stroke-linejoin="round"/>${on ? '<polygon points="20,8 23,15 20,19 17,15" fill="#fff" fill-opacity=".55"/>' : ""}</svg>`;
}

export function quit() { stop(); goHome(); }
