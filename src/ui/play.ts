import { errText, fault, rp } from "../core/util";
import { say, hush } from "../core/speech";
import { fallbackQ, voiceOf } from "../quiz";
import { finishStage, gainFor, nextQuestion, recordDone, startStage, STAGE_SIZE, type Result, type Stage } from "../game/stage";
import { SUBJ_INFO, type StageSub } from "../data/regions";
import { st, get, saveLocal } from "../store";
import { saveMe } from "../api";
import { clearFx, confetti, fx } from "./fx";
import { ico } from "../art/icons";

let S: Stage | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let watchdog: ReturnType<typeof setInterval> | undefined;
let goHome: () => void = () => {};
export const setHome = (f: () => void) => { goHome = f; };
export const currentStage = () => S;

const OKS = ["잘했어! 🎉", "대단해! ⭐", "우와, 정답이야! 👏", "멋져! 🌟", "최고야! 💖", "척척박사! 🧠"];
const TRY = ["괜찮아! 다시 한번 골라 볼까? 🙂", "아깝다! 그림을 다시 살펴봐요 👀", "좋은 생각이었어! 한 번 더! 💪"];
const app = () => document.getElementById("app")!;

/** 화면에 작은 글씨로 오류 원인 표시 */
function note(e: unknown) { if (S) S.er = errText(e); try { console.warn("[아이누리]", e); } catch { /* */ } }

function schedule(ms: number) {
  clearTimeout(timer);
  timer = setTimeout(advance, ms);
  if (S) S.lockAt = Date.now();
}

export function start(sub: StageSub, map: boolean) {
  clearTimeout(timer);
  hush();
  st.playing = true; st.hold = false;
  try { S = startStage(get(st.me!), sub, map); } catch (e) { S = startStage(get(st.me!), "m", false); note(e); }
  clearInterval(watchdog);
  // 감시 타이머: 정답 표시 후 4초가 지나도 안 넘어가면 강제로 다음 문제
  watchdog = setInterval(() => { if (S && S.lock && S.lockAt && Date.now() - S.lockAt > 4000) advance(); }, 1000);
  advance(true);
}

export function stop() {
  clearTimeout(timer); clearInterval(watchdog); hush(); clearFx();
  S = null; st.playing = false;
}

/** 다음 문제로(자동·“다음 ▶” 버튼·감시 타이머 모두 여기로) */
export function advance(firstCall = false) {
  if (!S) return;
  clearTimeout(timer);
  if (!firstCall) S.lockAt = 0;
  if (S.i >= STAGE_SIZE) return endStage();
  try {
    fault("next");
    nextQuestion(S, get(st.me!));
  } catch (e) {
    note(e);
    S.q = fallbackQ(S.i); S.used.add(S.q.key); S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = "";
  }
  draw();
  try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; } catch { /* */ }
  try { readQuestion(); } catch (e) { note(e); }
}

export function readQuestion() {
  if (!S?.q) return;
  const v = voiceOf(S.q);
  say(v.text, v.lang);
}

export function pick(k: number) {
  if (!S || S.lock || !S.q || S.bad.has(k)) return;
  const q = S.q;
  let right = false;
  try { right = q.opts[k] === q.ans; } catch (e) { note(e); }
  if (right) {
    S.lock = true;
    schedule(1300); // ← 가장 먼저 다음 문제 타이머!
    try { S.ok = k; const g = gainFor(S.w); S.pts += g; S.fb = rp(OKS) + ` +${g}점`; } catch (e) { note(e); }
    try { fx("ok"); } catch (e) { note(e); }
    try { recordDone(S, get(st.me!), S.w === 0); fault("done"); } catch (e) { note(e); }
    try { saveLocal(); } catch { /* */ }
    draw();
    try { if (q.en) say(q.en, "en-US"); else say("정답!"); } catch { /* */ }
    return;
  }
  S.w++;
  S.bad.add(k);
  if (S.w >= 3) {
    S.lock = true;
    schedule(2800); // ← 먼저 타이머
    try { S.ok = q.opts.indexOf(q.ans); S.fb = `정답은 “${q.ans.startsWith("<svg") ? "반짝이는 보기" : q.ans}”예요. 같이 기억해요! 🌟`; } catch (e) { note(e); }
    try { recordDone(S, get(st.me!), false); fault("done"); } catch (e) { note(e); }
    try { saveLocal(); } catch { /* */ }
  } else {
    S.fb = rp(TRY) + " (−3점)";
  }
  try { fx("no"); } catch (e) { note(e); }
  draw();
  try { say(S.w >= 3 ? "정답을 같이 볼까요?" : "다시 한번 생각해 볼까요?"); } catch { /* */ }
}

function bigHtml(q: NonNullable<Stage["q"]>, revealed: boolean) {
  const cls = q.bk === "one" ? "pic one" : q.bk;
  const inner = q.bk === "pic" || q.bk === "one" || q.bk === "text" ? `<span class="ems ${q.sil && !revealed ? "sil" : ""}">${q.big}</span>` : q.big;
  return `<div class="plate ${cls}">${inner}</div>`;
}

export function draw() {
  if (!S || !S.q) return;
  try {
    fault("draw");
    app().innerHTML = playHtml(S);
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
  const cls = sv ? "svgs" : emo ? "emos" : long ? "long" : q.opts.length === 2 ? "two" : "";
  return `
  <div class="playtop">
    <span class="chip psubj">${info.icon} ${info.name}${S.boss ? ` · <span class="bosschip">${ico("boss", 20)} 보스</span>` : ""}</span>
    <div class="prog" aria-label="${S.i + 1}번째 문제">${prog}</div>
    <span class="chip pscore">${S.pts}점</span>
  </div>
  <div class="card play">
    <div class="qhead"><span class="qno">${S.i + 1}/${STAGE_SIZE}</span><button class="spk" data-act="speak" aria-label="다시 듣기">🔊</button></div>
    ${bigHtml(q, rev)}
    <p class="qtext">${q.sub}</p>
    <div class="opts ${cls}">${q.opts.map((o, i) => `<button class="opt c${i % 4} ${rev ? (o === q.ans ? "right" : "dim") : S.bad.has(i) ? "wrong" : ""}" data-act="pick" data-arg="${i}" ${rev || S.bad.has(i) ? 'aria-disabled="true"' : ""}>${o}</button>`).join("")}</div>
    <div class="fb ${rev ? "good" : S.w ? "soft" : ""}" role="status">${S.fb}</div>
    ${S.er ? `<div class="err">⚠ ${S.er}</div>` : ""}
    <button class="ghost wide quit" data-act="quit">그만하기</button>
  </div>
  ${S.lock ? nextBtn() : ""}`;
}

let result: Result | null = null;
export const lastResult = () => result;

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
    try { p.xp += sc; p.pt += sc; p.done++; } catch { /* */ }
  }
  result = r;
  const er = S.er;
  S = null; st.playing = false; st.hold = true;
  saveMe().catch(() => {});
  const head = r.sc === 100 ? "🏆 만점이에요! 🏆" : r.win ? "🎉 축하해요! 🎉" : r.sc >= 50 ? "👏 잘했어요! 👏" : "💪 멋지게 해냈어요! 💪";
  app().innerHTML = `${r.sc >= 50 ? confetti(r.sc === 100 ? 60 : 36) : ""}
  <div class="result">
    <div class="cong">${head}</div>
    <div class="score ${r.sc === 100 ? "red" : ""}" id="sc">0<small>점</small></div>
    <div class="stars">${[0, 1, 2].map((i) => `<span class="${i < r.stars ? "on" : "off"}" style="animation-delay:${(0.5 + i * 0.4).toFixed(2)}s">${starSvg(i < r.stars)}</span>`).join("")}</div>
    <div class="pts">${ico("coin", 30)} +${r.got}P 획득!</div>
    <p class="msg">${r.msg}</p>
    ${r.lines.length ? `<div class="bonus">${r.lines.map((l) => `<div>${l}</div>`).join("")}</div>` : ""}
    ${er ? `<div class="err">⚠ ${er}</div>` : ""}
    <button class="pri big wide" data-act="home">🏠 놀이터로 돌아가기</button>
  </div>`;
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
  say(r.sc === 100 ? "축하해요! 백 점이에요!" : r.win ? `축하해요! ${r.sc}점이에요!` : `${r.sc}점이에요. 끝까지 해내서 멋져요!`);
}

function starSvg(on: boolean) {
  return `<svg viewBox="0 0 40 40" width="64" height="64" aria-hidden="true"><polygon points="20,3 25.5,14.5 38,16 29,24.5 31.5,37 20,31 8.5,37 11,24.5 2,16 14.5,14.5" fill="${on ? "#ffd23f" : "#e6e2f0"}" stroke="${on ? "#f0a800" : "#cfc8e2"}" stroke-width="2" stroke-linejoin="round"/>${on ? '<polygon points="20,8 23,15 20,19 17,15" fill="#fff" fill-opacity=".55"/>' : ""}</svg>`;
}

export function quit() { stop(); goHome(); }
