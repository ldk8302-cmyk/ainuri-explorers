import { PT_RATE } from "../config";
import { errText, fault, rp, N } from "../core/util";
import { buyable, newGames, nudgeAfterMap, type Nudge } from "../game/hub";
import { playLeft } from "../game/extras";
import { boxOpen } from "../game/unlock";
import type { Player } from "../game/player";
import { say, hush, letterSay, koRead, optLang, ttsNotice, talking } from "../core/speech";
import { listen, stopListen } from "../core/listen";
import { fallbackQ, voiceOf } from "../quiz";
import { finishStage, gainFor, nextQuestion, recordDone, startStage, STAGE_SIZE, type Result, type Stage } from "../game/stage";
import { SUBJ_INFO, GROUP_BY, type StageSub } from "../data/regions";
import { st, get, saveLocal } from "../store";
import { saveMe } from "../api";
import { clearFx, confetti, fx } from "./fx";
import { ico } from "../art/icons";
import { questOf } from "../data/quests";
import { steps } from "../game/map";
import { instrument, music, seqLen, sfx, stopInstrument, prepInst, quietBgm } from "../core/sound";
import { tuneOf } from "../quiz/interactive";
import { drawLines, ixAct, ixAnswerText, ixHtml, ixReveal, boardOf, codeReady, codeRun, codeWhy } from "./widgets";
import { ACT, ACT_POSE, DIR, poseImg, type Pose, solve as solveBoard } from "../quiz/codeKit";
import { addReview, doneReview, dueReview } from "../game/extras";
import { FMT_ICON, FMT_NAME } from "../quiz/interactive";
import { emojify } from "./emoji";
import { flag, stopIdle } from "./idle";
import { ixHint } from "./widgets";
import { teaAv } from "./views";
import { HINTS_PER_STAGE, ixTip, resultTalk, teacherFor, teacherLine, teacherName } from "../game/teacher";
import { smartHint, deepHint, wayOf } from "../quiz/hint";
import { jo } from "../core/hangul";
import { GUESS_MAX } from "../game/stage";
import type { Subj } from "../quiz/types";
import { gradeOf, HARD_STK, hasHard } from "../game/levels";
import type { LvSubj } from "../quiz/levels";

let S: Stage | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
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
export const codePlan = () => (S?.q?.f === "code" ? solveBoard(boardOf(S))[0] || [] : []);

const OKS = ["잘했어! 🎉", "대단해! ⭐", "우와, 정답이야! 👏", "멋져! 🌟", "최고야! 💖", "척척박사! 🧠"];
const TRY = ["괜찮아! 다시 한번 골라 볼까? 🙂", "아깝다! 그림을 다시 살펴봐요 👀", "좋은 생각이었어! 한 번 더! 💪"];
const app = () => document.getElementById("app")!;

/** 화면에 작은 글씨로 오류 원인 표시 */
function note(e: unknown) { if (S) S.er = errText(e); try { console.warn("[아이누리]", e); } catch { /* */ } }

function schedule(ms: number) {
  clearTimeout(timer);
  timer = setTimeout(advance, ms);
  if (S) S.lockAt = Date.now() + Math.max(0, ms - 2800); // 안내 말이 길면 감시 타이머도 그만큼 더 기다려요
}

/** 단계 연습 응원(시작할 때 · 맞혔을 때 가끔) */
const LV_CHEER = ["천천히 해도 괜찮아요 😊", "틀려도 괜찮아요. 다시 하면 돼요!", "선생님이 응원할게요! 💪", "하나씩 차근차근 해 봐요!"];
const LV_GOOD = ["와, 실력이 쑥쑥 늘고 있어요! 🌱", "정말 잘 읽었어요! 👏", "멋져요! 이렇게만 하면 메달이 보여요 🏅", "하나 더 배웠어요! ✨", "집중력 최고예요! 🌟"];
export function start(sub: StageSub, map: boolean, grp?: string, reg = -1, lv = 0, lh = false) {
  clearTimeout(timer);
  hush();
  st.playing = true; st.hold = false;
  stopIdle(); music(map ? "advq" : "studyq"); // 🎵 모험 퀴즈는 모험 곡을 아주 작게, 학습방 문제는 학습방 곡을 잔잔히
  try { S = startStage(get(st.me!), sub, map, grp, reg, lv, lh); } catch (e) { S = startStage(get(st.me!), "m", false); note(e); }
  try { S.rv = dueReview(st.me!).slice(0, 2); } catch { /* */ }
  run = 0; keep = false; readyAt = 0; coolUntil = 0; lastBad = 0; warned = 0;
  S.tmsg = S.lh ? `🔥 도전${S.lv ? ` ${S.lv}단계` : ""} 시작! 두 번 생각하면 풀 수 있어요` : S.lv ? `${S.lv}단계 시작! ${rp(LV_CHEER)}` : teacherLine(teacherFor(sub === "x" ? "a" : (sub as Subj), 0), "start");
  clearInterval(watchdog);
  // 감시 타이머: 정답 표시 후 4초가 지나도 안 넘어가면 강제로 다음 문제
  watchdog = setInterval(() => { if (S && S.lock && S.lockAt && Date.now() - S.lockAt > 4000) advance(); }, 1000);
  advance(true);
}

export function stop() {
  // 퀴즈를 하던 중일 때만 읽기를 멈춰요(화면을 다시 그릴 때마다 불려서, 그림책 읽기까지 끊기던 원인이었어요)
  const had = !!S || st.playing;
  clearTimeout(timer); clearInterval(watchdog); if (had) { hush(); stopInstrument(); } clearTimeout(moveT); clearFx();
  S = null; st.playing = false; quietBgm(false);
}

/** 다음 문제로(자동·“다음 ▶” 버튼·감시 타이머 모두 여기로) */
export function advance(firstCall = false) {
  try { stopListen(); stopInstrument(); clearTimeout(moveT); clearTimeout(instT); } catch { /* */ }
  if (!S) return;
  clearTimeout(timer);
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
    const t = tOf(S);
    if (S.i === 5) S.tmsg = teacherLine(t, "half");
    else if (S.i === STAGE_SIZE - 1) S.tmsg = teacherLine(t, "last");
    else if (S.i > 0 && !keep) S.tmsg = "";
    keep = false;
  } catch { /* */ }
  coolUntil = 0; lastBad = 0; readyAt = Date.now(); readSeq++;
  draw();
  try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; } catch { /* */ }
  try { readQuestion(); } catch (e) { note(e); }
}

let instT: ReturnType<typeof setTimeout> | undefined;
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
  if (autoRead(S.q)) { const k = S.q.key; say(v.text, v.lang, () => { if (S?.q?.key === k && !S.lock) sayAll(); }); return; }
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
  schedule(tune ? Math.min(3700, 1000 + seqLen(tune) * 1000) : q.f === "anim" ? 700 + actsNow(S).length * 750 : q.f === "paint" ? 2200 : q.f === "trace" || q.f === "match" ? 1800 : 1300); // ← 가장 먼저 다음 문제 타이머!
  try { const g = gainFor(S.w); S.pts += g; S.fb = rp(OKS) + ` +${g}점`; } catch (e) { note(e); }
  try { run = S.w === 0 && !S.hq ? run + 1 : 0; keep = run === 3 || run === 6 || run === 9; S.tmsg = keep ? teacherLine(tOf(S), "streak") : S.lv && Math.random() < 0.4 ? rp(LV_GOOD) : ""; } catch { /* */ }
  try { fx("ok"); if (tune) setTimeout(() => { if (S?.q === q) instrument(tune); }, 500); else sfx("ok"); } catch (e) { note(e); }
  try { recordDone(S, get(st.me!), S.w === 0); fault("done"); } catch (e) { note(e); }
  try { saveLocal(); } catch { /* */ }
  draw();
  try { if (q.en) say(q.en, "en-US"); else if (!tune) say(q.x?.free ? "멋진 작품이에요!" : q.f === "move" ? "멋져요!" : "정답!"); } catch { /* */ }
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
  // 처음 틀리면: 힌트를 살짝(힌트 개수는 그대로) · 학습지형에서 두 번째로 틀리면: 정답 한 조각을 놓아 줘요
  let tip = "";
  if (S.w < max) {
    try {
      const q = S.q;
      if (S.w === 1) tip = isMc(q) || wayOf(q) ? smartHint(q) : q.f === "keypad" ? "손가락을 하나씩 펴면서 천천히 세어 봐요! 🖐️" : q.f === "speak" ? `‘${q.x.say}’ 하고 또박또박 말해 봐요` : ixTip(q.f!);
      else if (S.w === 2 && piecesLeft(S) > 1 && ixHint(S) === "ok") tip = "정답 한 개를 살짝 놓아 주었어요. 나머지도 해 볼까요?";
    } catch (e) { note(e); }
  }
  const tl = S.w < max ? teacherLine(tOf(S), "wrong") : "";
  S.tmsg = S.w >= max ? `${teacherName(tOf(S))}: 정답을 같이 보고 기억해요 🌟` : tip ? `💡 ${tip}` : tl;
  try { fx("no"); sfx("no"); } catch (e) { note(e); }
  draw();
  try { say(S.w >= max ? "정답을 같이 볼까요?" : plain(tip || tl)); } catch { /* */ }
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
  readSeq++; // 보기를 고르면 읽어 주기를 멈춰요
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
    S.tmsg = `${teacherName(tOf(S))}: ${line}`;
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

/** 지금 문제를 도와주는 선생님 */
const tOf = (S: Stage) => teacherFor((S.q?.s ?? "a") as Subj, S.i);
/** 소리로 읽을 글(그림 글자·태그 빼기) */
export const plain = (t: string) => t.replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim();
const isMc = (q: NonNullable<Stage["q"]>) => !q.f || q.f === "mc" || q.f === "listen";

/** 힌트를 쓸 수 있나요? */
/** 출석·미션으로 모아 둔 보너스 힌트 */
const bonusHints = () => { try { return st.me ? N(get(st.me).bh) : 0; } catch { return 0; } };
export function canHint(S: Stage) {
  const q = S.q;
  if (!q || S.lock || (S.hints <= 0 && bonusHints() <= 0)) return false;
  if (isMc(q)) return (S.hl || 0) < 2; // 보기 문제: 1번째 생각하는 방법 · 2번째 같이 풀기
  if (S.hq) return false;
  return !S.ix.solved;
}

/** 💡 선생님 힌트: 고르기 문제는 푸는 방법을 알려 줘요 / 학습지형은 한 걸음 대신 해 주기(점수는 깎이지 않아요) */
export function hint() {
  if (!S || !S.q || !canHint(S)) return;
  const q = S.q, t = tOf(S);
  if (S.hints > 0) S.hints--; else { const p = get(st.me!); p.bh = Math.max(0, N(p.bh) - 1); }
  S.hu++; S.hq = true; S.hl = (S.hl || 0) + 1;
  let line = "";
  if (isMc(q) && S.hl >= 2) {
    // 두 번째 힌트: 이 문제의 숫자로 같이 풀어 보고, 틀린 보기 하나를 지워 줘요
    let deep: string | null = null;
    try { deep = deepHint(q); } catch (e) { note(e); }
    const wrong = q.opts.map((o, i) => i).filter((i) => q.opts[i] !== q.ans && !S!.bad.has(i) && !S!.hid.has(i));
    let drop = "";
    if (wrong.length > 1) { const k = wrong[Math.floor(Math.random() * wrong.length)]; S.hid.add(k); const nm = plain(q.opts[k]); drop = nm ? `‘${nm}’${jo(nm, "은/는")} 정답이 아니라서 지웠어요.` : "정답이 아닌 그림 하나를 지웠어요."; }
    line = [deep || "한 번 더 같이 볼까요? 질문을 🔊로 천천히 다시 듣고, 남은 보기를 하나씩 ‘이게 맞을까?’ 하고 소리 내어 생각해 봐요.", drop].filter(Boolean).join(" ");
  } else if (isMc(q)) {
    try { line = smartHint(q); } catch (e) { note(e); line = "질문을 다시 듣고 보기를 하나씩 생각해 봐요"; }
    if (S.hints + bonusHints() > 0) line += " (더 어려우면 💡를 한 번 더 눌러요)";
  } else {
    let r: string = "";
    try { r = ixHint(S); } catch (e) { note(e); }
    line = (q.f === "keypad" && wayOf(q)) || (q.f === "keypad" && String(q.x?.n ?? "").length < 2 ? "손가락을 하나씩 펴면서 세어 봐요! 🖐️" : q.f === "speak" ? `‘${q.x.say}’ 하고 말해 봐요. 선생님을 따라 해요!` : ixTip(q.f!));
    if (r === "done") { S.tmsg = `${teacherName(t)}: 같이 해냈어요! 👏`; S.ok = 0; try { sfx("pop"); } catch { /* */ } return right(); }
  }
  S.tmsg = `💡 ${line}`;
  try { sfx("sparkle"); } catch { /* */ }
  draw();
  try { if (q.f === "speak" && String(q.x.lang).startsWith("en")) say(q.x.say, q.x.lang); else say(plain(line)); } catch { /* */ }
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
  say(ko ? koRead(text) : letterSay(text), ko ? "ko-KR" : "en-US", fin);
}
const ARROW_KO: [RegExp, string][] = [[/➡️?/gu, "오른쪽"], [/⬅️?/gu, "왼쪽"], [/⬆️?/gu, "위로"], [/⬇️?/gu, "아래로"]];
/** 소리로 읽을 보기 글: 반복 명령(➡️×2)은 화살표도 말로 읽어요 */
const optText = (o: string) => plain(o.includes("×") ? ARROW_KO.reduce((t, [r, w]) => t.replace(r, ` ${w} `), o) : o);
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
  return q.opts.every((o) => /[가-힣]|[a-zA-Z]|\d/.test(plain(o)));
}
/** 글자 모양을 알아보는 문제(소리로 읽으면 답이 들려요)는 보기를 읽지 않아요 */
const NO_READ = new Set(["same", "eabc"]);
/** 문제를 읽은 뒤 보기도 자동으로 읽어 줄까요? */
export function autoRead(q: NonNullable<Stage["q"]>) {
  if (!canSay(q) || NO_READ.has(q.t) || q.x?.nr) return false;
  if (q.x?.rd) return true; // 이야기 문제: 이야기에 정답 말이 들어 있어도 보기를 읽어 줘요
  if (!q.voice) return true; // 화면 글과 같은 질문(이야기 문제 등)은 언제나 보기를 읽어 줘요
  const v = plain(q.voice).toLowerCase(), a = plain(q.ans).toLowerCase();
  return !(a && v.includes(a)); // 들려주는 소리 자체가 정답이면(듣고 고르기 등) 보기를 읽지 않아요
}
export function canRead(q: NonNullable<Stage["q"]>) {
  if (q.s !== "e" || !isMc(q)) return false;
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
    if (!S.ix.mic) { try { sfx("sparkle"); say("와, 끝까지 했어요!"); } catch { /* */ } return; }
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
  try { ixReveal(S); S.ix.solved = true; S.ok = 0; S.fb = "넓은 곳에 가면 꼭 해 봐요! 🌟"; recordDone(S, get(st.me!), false); } catch (e) { note(e); }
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
  try { recordDone(S, get(st.me!), false); } catch (e) { note(e); }
  try { saveLocal(); } catch { /* */ }
  draw();
  try { say(q.x.say, q.x.lang); } catch { /* */ }
}
/** 디자인 확인용: 기다리던 자동 진행을 취소 */
export function cancelAdvance() { clearTimeout(timer); if (S) S.lockAt = 0; }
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
  try { ears(); } catch { /* */ }
  try {
    fault("draw");
    app().innerHTML = emojify(playHtml(S), true);
    if (S.q.f === "match") { requestAnimationFrame(drawLines); }
  } catch (e) {
    note(e);
    // 그림이 그려지지 않아도 진행할 수 있는 최소 화면
    const q = S.q;
    app().innerHTML = `<div class="card play"><p class="qtext">${q.sub}</p><div class="opts">${q.opts.map((o, i) => `<button class="opt" data-act="pick" data-arg="${i}">${o}</button>`).join("")}</div><div class="err">⚠ ${S.er}</div>${S.lock ? nextBtn() : ""}<button class="ghost wide" data-act="quit">그만하기</button></div>`;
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
  <div class="card play">
    <div class="qhead${[q.rv, fmtChip, sa, koBtn].filter(Boolean).length >= 2 ? " crowd" : ""}"><span class="qno">${S.i + 1}/${STAGE_SIZE}</span>${q.rv ? '<span class="rvchip">🔁 복습</span>' : ""}${fmtChip}${sa ? '<button class="sayall" data-act="sayAll" aria-label="보기 모두 듣기">🔊 보기<span class="lg"> 듣기</span></button>' : ""}${koBtn}<button class="spk" data-act="speak" aria-label="다시 듣기">🔊</button></div>
    ${bigHtml(q, rev)}
    <p class="qtext${q.ko ? " en" : ""}">${q.sub}${q.ko ? `<small class="kosub">${q.ko}</small>` : ""}</p>
    ${q.f === "listen" && typeof q.x?.say === "string" && ttsNotice() !== "ok" ? `<details class="ttscap"><summary>🔤 소리가 안 들리면 글자로 보기</summary><b lang="${q.x.lang || "ko-KR"}">${q.x.say.replace(/[<>&]/g, "")}</b></details>` : ""}
    ${isIx ? `<div class="ix f-${q.f}">${ixHtml(S)}</div>` : `<div class="opts ${cls}${rd ? " rd" : ""}">${q.opts.map((o, i) => {
      const off = rev || S.bad.has(i) || S.hid.has(i);
      const b = `<button class="opt c${i % 4} ${rev ? (o === q.ans ? "right" : "dim") : S.bad.has(i) ? "wrong" : S.hid.has(i) ? "hoff" : ""}" data-act="pick" data-arg="${i}" ${off ? 'aria-disabled="true"' : ""}>${o}</button>`;
      return rd ? `<div class="optw">${b}<button class="sayopt" data-act="sayOpt" data-arg="${i}" aria-label="${i + 1}번 보기 듣기">🔊</button></div>` : b;
    }).join("")}</div>`}
    <div class="fb ${rev ? "good" : S.w ? "soft" : ""}" role="status">${S.fb}</div>
    ${teaBar(S)}
    ${S.er ? `<div class="err">⚠ ${S.er}</div>` : ""}
    <button class="ghost wide quit" data-act="quit">그만하기</button>
  </div>
  ${S.lock ? nextBtn() : ""}`;
}

/** 선생님 자리: 얼굴 · 말풍선 · 💡 힌트 버튼 */
function teaBar(S: Stage) {
  const t = tOf(S), ok = canHint(S);
  const bh = bonusHints();
  const msg = S.tmsg || (S.hints > 0 ? "어려우면 💡 힌트를 눌러요!" : bh > 0 ? `모아 둔 힌트가 ${bh}개 있어요. 꼭 필요할 때 써요!` : "힌트를 다 썼어요. 혼자서도 할 수 있어요! 💪");
  return `<div class="tbar t${t}"><span class="tav">${teaAv(t, 46)}</span><div class="tbub"><b>${teacherName(t)}</b><span class="tmsg">${msg}</span></div>
    <button class="hintb" data-act="hint" ${ok ? "" : 'disabled aria-disabled="true"'} aria-label="선생님 힌트 ${S.hints}번 남음">💡<small>힌트 ${S.hints}/${HINTS_PER_STAGE}${bh ? ` +${bh}` : ""}</small></button></div>`;
}

let result: Result | null = null;
export const lastResult = () => result;

/** 📖 76단계: 이야기 모험이 끝나면 같은 결과 화면과 보상으로 이어요 */
export function finishQuest(stage: Stage) { S = stage; endStage(); }
function endStage() {
  if (!S) return;
  clearTimeout(timer); clearInterval(watchdog); clearFx();
  const p = get(st.me!);
  let r: Result;
  try { fault("end"); r = finishStage(S, p); }
  catch (e) {
    note(e);
    const sc = Math.max(0, Math.min(100, S.pts));
    r = { sc, stars: sc >= 90 ? 3 : sc >= 70 ? 2 : sc >= 50 ? 1 : 0, bonus: 0, got: sc, lines: [], win: sc >= 70, levelUp: false, mapPass: null, msg: "잘했어요!" };
    try { p.xp += sc; p.pt += Math.round(sc * PT_RATE); p.done++; } catch { /* */ }
  }
  result = r;
  try { addReview(st.me!, S.wrongs); } catch { /* */ }
  let nd: Nudge | null = null;
  try { if (S.map) nd = nudgeAfterMap(p, N(p.tk) > 0 || playLeft(p.id) > 0); } catch { /* */ }
  const er = S.er;
  const rt = S.sub === "x" ? Math.floor(Math.random() * 2) : teacherFor(S.sub as Subj);
  const rtalk = resultTalk(rt, r.sc, S.hu);
  try { flag.score(r.sc); music(S.map ? "adventure" : "study"); sfx(r.sc >= 50 ? "fanfare" : "sparkle"); } catch { /* */ }
  S = null; st.playing = false; st.hold = true;
  saveMe().catch(() => {});
  const lg = r.lvg, LS = r.lsub as LvSubj | undefined, LL = r.lv || 0;
  const lvWin = lg && LS ? `<div class="lvwin ${lg.first || lg.perfect ? "big" : ""}">
      <div class="lvmedal">${lg.all ? "🎓" : lg.perfect ? "👑" : lg.first ? (r.lh ? HARD_STK[LS]?.[LL - 1][0] ?? "🔥" : "🏅") : lg.grade >= 2 ? "⭐" : "🌱"}</div>
      <b>${SUBJ_INFO[LS].name} ${r.lh ? "🔥 도전 " : ""}${LL}단계 ${lg.all ? "· 모든 단계 습득!" : lg.first && r.lh ? `성공! ${HARD_STK[LS]?.[LL - 1][1] ?? "도전"} 스티커!` : lg.first ? (lg.perfect ? "습득! 만점 왕관까지!" : "습득! 메달 획득!") : lg.perfect ? "만점 왕관!" : lg.grade >= 2 ? "복습 완료!" : "연습 완료!"}</b>
      <div class="lvdots">${[1, 2, 3, 4, 5].map((l) => { const g = gradeOf(p, LS, l, r.lh); return `<i class="g${g}${l === LL ? " cur" : ""}">${g >= 3 ? "👑" : g >= 2 ? (r.lh ? "🔥" : "🏅") : l}</i>`; }).join("")}</div>
    </div>` : "";
  const head = r.sc === 100 ? "🏆 만점이에요! 🏆" : r.win ? "🎉 축하해요! 🎉" : r.sc >= 50 ? "👏 잘했어요! 👏" : "💪 멋지게 해냈어요! 💪";
  app().innerHTML = emojify(`${r.sc >= 50 || lg?.first ? confetti(lg?.first || lg?.perfect ? 90 : r.sc === 100 ? 60 : 36) : ""}
  <div class="result">
    <div class="cong">${head}</div>
    ${lvWin}
    <div class="score ${r.sc === 100 ? "red" : ""}" id="sc">0<small>점</small></div>
    <div class="stars">${[0, 1, 2].map((i) => `<span class="${i < r.stars ? "on" : "off"}" style="animation-delay:${(0.5 + i * 0.4).toFixed(2)}s">${starSvg(i < r.stars)}</span>`).join("")}</div>
    <div class="rwds"><span class="rwd pt">${ico("coin", 26)} +${r.pt ?? r.got}P</span><span class="rwd xp">${ico("xp", 22)} +${r.got} XP</span></div>
    <div class="tres t${rt}"><span class="tav">${teaAv(rt, 56)}</span><div class="tbub"><b class="tmsg0">${r.msg}</b><span class="tmsg">${rtalk}</span></div></div>
    ${r.lines.length ? `<ul class="bonus">${r.lines.map((l) => `<li>${l}</li>`).join("")}</ul>` : ""}
    ${er ? `<div class="err">⚠ ${er}</div>` : ""}
    ${r.noTk ? `<div class="guessbox">🚫 <b>찍기 경고</b><br>👂 끝까지 듣고 🤔 생각해서 골라요!<br><small>이번엔 🎟️ 없어요</small></div>` : ""}
    ${r.ev && r.ev.length && !r.noTk ? `<div class="evbox"><b>🎁 이벤트!</b> ${r.ev.join(" · ")}<br>${r.tk ? "🎟️ +1" : "🎟️ 오늘은 이미 받았어요"}${r.box ? `<div class="boxopen"><span class="gbox">🎁</span> 깜짝 상자: <b>${r.box}</b></div>` : ""}</div>` : ""}
    ${resActs(p, r, nd, LS, LL)}
  </div>`);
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
  if (lg?.first || lg?.perfect) { try { setTimeout(() => sfx("fanfare"), 900); } catch { /* */ } say(lg.all ? `우와! ${SUBJ_INFO[LS!].name} 다섯 단계를 모두 습득했어요! 정말 대단해요!` : lg.first ? `축하해요! ${LL}단계를 습득해서 메달을 받았어요! 정말 멋져요!` : `우와! ${LL}단계 만점 왕관이에요!`); return; }
  say(r.sc === 100 ? "축하해요! 백 점이에요!" : r.win ? `축하해요! ${r.sc}점이에요!` : `${r.sc}점이에요. 끝까지 해내서 멋져요!`);
}

/** 결과 화면: 모은 것을 쓰러 가는 버튼(꾸미기·놀이방) */
/** 결과 화면 아래 버튼: 가장 할 만한 것 하나는 크게, 나머지는 같은 크기 두 줄 칸, 놀이터는 맨 아래 */
interface RAct { act: string; arg?: string; ic: string; t: string; sub?: string; cls?: string }
function resActs(p: Player, r: Result, nd: Nudge | null, LS: LvSubj | undefined, LL: number) {
  const nb = buyable(p), boxOn = boxOpen(N(p.pg));
  let main: RAct | null = null;
  const more: RAct[] = [];
  const add = (a: RAct, first = false) => { if (first && !main) main = a; else more.push(a); };
  const evGames = !!(r.ev && r.ev.length && !r.noTk && r.tk);
  if (r.mapPass === false && (r.ri ?? -1) >= 0) add({ act: "regGo", arg: String(r.ri), ic: "🔁", t: "다시 도전", sub: `🎯 ${r.need}점` }, true);
  if (r.mapPass && (r.ri ?? -1) >= 0 && questOf(r.ri!) && steps(p)[r.ri!] < 4) add({ act: "regGo", arg: String(r.ri), ic: "📖", t: "다음 이야기" }, true);
  if (evGames) add({ act: "games", ic: "🎮", t: "놀이방 가기", sub: "🎟️ +1" }, true);
  if (LS) {
    const next: RAct | null = LL < 5 ? { act: "lvGo", arg: `${LS}:${LL + 1}`, ic: "▶️", t: `${LL + 1}단계 도전` } : null;
    const again: RAct = { act: "lvGo", arg: `${LS}:${LL}`, ic: "🔁", t: `${LL}단계 다시` };
    // 기본에서 90점을 넘으면 🔥 도전을 권하고, 도전이 많이 어려웠으면 🌱 기본으로 돌아갈 길을 보여 줘요
    if (!r.lh && r.sc >= 90 && hasHard(LS)) add({ act: "lvTry", arg: `${LS}:${LL}:1`, ic: "🔥", t: "도전해 볼까?" });
    if (r.lh && r.sc < 60) add({ act: "lvTry", arg: `${LS}:${LL}:0`, ic: "🌱", t: "기본으로" });
    if (r.sc >= 80 && next) { add(next, true); add(again); }
    else { add(again, true); if (next) add(next); else add({ act: "lvpick", arg: LS, ic: "📚", t: "단계 고르기" }); }
  }
  if (r.levelUp) add({ act: "cert", ic: "📜", t: "인증서" });
  if (nd && !(nd.k === "g" && evGames)) add({ act: nd.k === "g" ? "games" : "tab", arg: nd.k === "s" ? "shop" : undefined, ic: nd.k === "g" ? "🎮" : "👗", t: plainBtn(nd.btn) });
  else {
    if (nb) add({ act: "tab", arg: "shop", ic: "👗", t: "꾸미기", sub: `🛍️ ${nb}` });
    if (boxOn && !evGames && (N(p.tk) > 0 || newGames(p) > 0)) add({ act: "games", ic: "🎮", t: "놀이방", sub: newGames(p) ? `NEW ${newGames(p)}` : `🎟️ ${N(p.tk)}` });
  }
  if (r.prac) add({ act: "adventure", ic: "🚀", t: "모험 출발" });
  const home: RAct = { act: "home", ic: "🏠", t: "홈으로" };
  if (!main) main = home;
  const btn = (a: RAct, cls: string) => `<button class="${cls}" data-act="${a.act}"${a.arg !== undefined ? ` data-arg="${a.arg}"` : ""}><span class="ri">${a.ic}</span><span class="rt"><b>${a.t}</b>${a.sub ? `<small>${a.sub}</small>` : ""}</span></button>`;
  const m = main as RAct;
  return `<div class="racts">
    ${btn(m, "rmain")}
    ${more.length ? `<div class="rgrid${more.length % 2 ? " odd" : ""}">${more.map((a) => btn(a, "rsub")).join("")}</div>` : ""}
    ${m !== home ? btn(home, "rhome") : ""}
  </div>`;
}
const plainBtn = (h: string) => h.replace(/<[^>]*>/g, " ").replace(/^[\p{Extended_Pictographic}\u{FE0F}\s]+/u, "").replace(/\s+/g, " ").trim();

function starSvg(on: boolean) {
  return `<svg viewBox="0 0 40 40" width="64" height="64" aria-hidden="true"><polygon points="20,3 25.5,14.5 38,16 29,24.5 31.5,37 20,31 8.5,37 11,24.5 2,16 14.5,14.5" fill="${on ? "#ffd23f" : "#e6e2f0"}" stroke="${on ? "#f0a800" : "#cfc8e2"}" stroke-width="2" stroke-linejoin="round"/>${on ? '<polygon points="20,8 23,15 20,19 17,15" fill="#fff" fill-opacity=".55"/>' : ""}</svg>`;
}

export function quit() { stop(); goHome(); }
