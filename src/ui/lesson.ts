/**
 * 📚 단계별 수업 화면: 단계를 고르면 퀴즈보다 먼저 나와요(글과 그림: src/data/lesson/)
 * - 첫 화면(배울 것) → 한 쪽씩(캐릭터가 말하고 그림이 바뀌어요 · 눌러 보기 · 써 보기) → 끝 → 퀴즈
 * - 이미 아는 친구는 첫 화면의 퀴즈 버튼으로 바로 갈 수 있어요. ✕ 는 바로 앞 화면으로 가요
 * - 연습은 점수 없이: 틀려도 다시 하고, 세 번 틀리면 한 칸을 같이 해 줘요
 */
import { say, hush, warmVoice } from "../core/speech";
import { animal, instrument, seqLen, sfx, stopInstrument } from "../core/sound";
import { emojify } from "./emoji";
import { drawLines, codeReady, codeRun, ixAct, ixHint, ixHtml } from "./widgets";
import { DIR, poseImg, type Pose } from "../quiz/codeKit";
import { finish, voiceOf } from "../quiz";
import { LV_INFO, type LvSubj } from "../quiz/levels";
import { newIx, type Stage } from "../game/stage";
import { cheer } from "../data/cheer";
import { learned, markLearned as mark } from "../game/lessonLog";
import { INTRO, KORO, LESSONS, PAL, PU } from "../data/lesson";
import { RECAP, REVIEW, TEACH, keyLines, recapPages } from "../data/lesson/recap";
import { mission, speaker } from "../data/lesson/skit";
import type { LPage, LS, Say, SayX } from "../data/lesson/kit";
import type { Gain } from "../game/activity";

export interface LessonOpt { s: LvSubj; lv: number; who: string; go: () => void; reward?: () => Gain; quiet?: boolean; /** 퀴즈를 풀다가 잠깐 보러 왔어요 */ back?: boolean }
interface State extends LessonOpt { /** 정리에서 눌러 본 별 */ seen?: Set<number>; taught?: boolean; i: number; run: number; st: LS; /** 말풍선에 보이는 말 */ now: string; S: Stage | null; miss: number; /** Pu언니의 첫인사를 했는지 */ heard?: boolean; gain?: Gain }
let G: State | null = null;
const root = () => document.getElementById("lzm");
const id = () => G!.s + G!.lv, L = () => LESSONS[id()], page = (): LPage => L().pages[G!.i];
const has = (k: string) => learned(G!.who).includes(`${id()}:${k}`);
const X = (s: Say): SayX => (typeof s === "string" ? { t: s } : s);
const plain = (t: string) => t.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const fresh = (p?: LPage): LS => ({ on: 0, t: -1, a: 0, b: 0, n: 0, ...p?.init });

export function openLesson(o: LessonOpt) {
  root()?.remove();
  G = { ...o, i: -1, run: 0, st: fresh(), now: "", S: null, miss: 0 };
  const m = document.createElement("div");
  m.id = "lzm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", LV_INFO[o.s][o.lv - 1].title + " 배우기");
  m.addEventListener("click", onClick); document.body.appendChild(m); paint();
  if (!o.quiet) { sfx("sparkle"); say(L().hello); }
}
export function closeLesson() { if (!G) return; G.run++; G = null; hush(); stopInstrument(); root()?.remove(); }
/** 따라 쓰기 판이 이 화면의 것인지(main.ts 가 물어봐요) */
export const ixState = () => G?.S?.ix ?? null;
/** 지금 연습 문제(시험에서 써요) */
export const stageNow = () => G?.S ?? null;

// ───────── 화면 ─────────
const close = `<button class="mx" data-g="x" aria-label="닫기">✕</button>`;
const img = (cls: string, src: string, alt: string) => `<img class="${cls}" src="${src}" alt="${alt}" draggable="false">`;
/** 무대: 과목 친구가 가르쳐 주고(연습할 때는 Pu언니), 코로는 옆에서 같이 배워요 */
function stage(face: string, talk: string, big = false) {
  const p = PAL[G!.s], pal = img("lzpal", p.face[face] || p.face.hi, p.name), at = `style="background-image:url(${p.bg})"`, bub = `<div class="lzsay" id="lzsay" ${big ? "" : 'data-g="skip:0"'} aria-live="polite">${talk}</div>`;
  if (big) return `<div class="lzst big" ${at}>${bub}<div class="lzteam">${pal}${img("lzpu", face === "joy" ? PU.heart : PU.wave, "Pu언니")}${img("lzko", face === "joy" ? KORO.heart : KORO.hi, "코로")}</div></div>`;
  if (page().k === "skit") return `<div class="lzst skit" ${at}>${bub}</div>`;
  return `<div class="lzst" ${at}>${G!.S ? img("lzpal pu", PU[G!.s], "Pu언니") : pal}${bub}${img("lzko", KORO.sit, "코로")}</div>`;
}
/** 코로와 Pu언니가 반응해요 */
function react(k: "hi" | "joy" | "hm") {
  const ko = document.querySelector<HTMLImageElement>("#lzm .lzst:not(.big) .lzko"), pu = document.querySelector<HTMLImageElement>("#lzm .lzpal.pu"); if (!ko || !G) return;
  ko.src = KORO[k]; ko.classList.remove("hop"); void ko.offsetWidth; ko.classList.add("hop"); if (pu) pu.src = k === "joy" ? PU.laugh : k === "hm" ? PU.oh : PU[G.s];
}
function list() {
  const P = L().pages, n = P.filter((p) => has(p.k)).length, all = n === P.length, next = Math.max(0, P.findIndex((p) => !has(p.k))), info = LV_INFO[G!.s][G!.lv - 1];
  return `${close}<h2>${info.icon} ${info.title}</h2>${stage("hi", L().hello, true)}
    <p class="tcprog">⭐ ${n} / ${P.length}<span><i style="width:${Math.round((n / P.length) * 100)}%"></i></span></p>
    <div class="lzmap">${P.map((p, i) => `<button data-g="open:${i}" class="${has(p.k) ? "done" : i === next && !all ? "next" : ""}"><i>${p.icon}</i><b>${p.name}</b>${has(p.k) ? "<em>⭐</em>" : ""}</button>`).join("")}</div>
    <div class="tcfoot lzfoot">${all ? "" : `<button class="pri" data-g="open:${next}">${n ? "이어서 배우기" : "배우기 시작"} ▶</button>`}<button class="${all ? "pri" : "ghost"}" data-g="quiz">${QZ()}</button></div>`;
}
const big = (S: Stage) => { const q = S.q!; return q.big ? `<div class="lzbig ${q.bk}">${q.big}</div>` : ""; };
function fig(): string {
  const g = G!, p = page(), S = g.S;
  if (!S) return p.fig ? p.fig(g.st) : "";
  const q = S.q!, dn = S.ix.solved;
  const mc = !q.f || q.f === "mc" || q.f === "listen";
  return `${big(S)}${mc ? `<div class="opts lzopt${q.long ? " long" : ""}">${q.opts.map((o, i) => `<button class="opt${dn && o === q.ans ? " good" : ""}${S.bad.has(i) ? " off" : ""}" data-g="opt:${i}" ${dn || S.bad.has(i) ? "disabled" : ""}>${o}</button>`).join("")}</div>` : `<div class="ix f-${q.f}">${ixHtml(S)}</div>`}
    ${dn ? `<div class="lzyes">🎉 참 잘했어요!<button class="ghost" data-g="again:0">🔄 한 번 더</button></div>` : ""}`;
}
function body() {
  const p = page(), P = L().pages, last = G!.i === P.length - 1;
  return `${close}<div class="tcdots">${P.map((_, i) => `<i class="${i < G!.i ? "d" : i === G!.i ? "c" : ""}"></i>`).join("")}</div><h2>${p.icon} ${p.name}</h2>
    ${stage(p.q ? "look" : "talk", G!.now)}<div class="lzfig" id="lzfig">${fig()}</div>
    <div class="tcfoot lzfoot"><div class="tcrow"><button class="ghost" data-g="step:-1">◀ ${G!.i ? "앞" : "처음"}</button><button class="ghost" data-g="read:0">🔊 다시</button><button class="pri" id="lznext" data-g="step:1">${last ? "다 배웠어요!" : "다음 ▶"}</button></div></div>`;
}
/** 아직 안 한 쪽(없으면 -1) */
const rest = () => L().pages.findIndex((p) => !has(p.k));
const QZ = () => (G!.back ? "풀던 퀴즈로 돌아가기 ▶" : "퀴즈 풀기 ▶");
const doneView = () => `${close}<h2>🎉 다 배웠어요!</h2>${stage("joy", L().done, true)}${G!.gain ? `<p class="tcgain">💰 +${G!.gain.pt}P${G!.gain.lines.map((l) => `<br>${l}`).join("")}</p>` : ""}
  <div class="lzmis"><b>🏡 오늘의 생활 미션</b><span>${mission(id())}</span></div><div class="lzstars">${recapPages(L().pages).map((p, i) => `<button data-g="recap:${i}" aria-label="${p.name} 다시 듣기" class="${G!.seen?.has(i) ? "on" : ""}"><i>${p.icon}</i><b>${p.name}</b></button>`).join("")}</div>
  ${rest() < 0 ? "" : `<button class="pri wide" data-g="open:${rest()}">🌟 남은 것 마저 하기</button>`}<button class="${rest() < 0 ? "pri" : "ghost"} big wide" data-g="quiz">${QZ()}</button><button class="ghost wide" data-g="list">배운 것 다시 보기</button>`;
function paint() {
  const m = root(); if (!m || !G) return;
  m.innerHTML = emojify(`<div class="mbox tcbox lzbox s-${G.s}">${G.i < 0 ? list() : G.i >= L().pages.length ? doneView() : body()}</div>`, true); m.scrollTop = 0; lines();
}
const lines = () => { if (G?.S?.q?.f === "match") requestAnimationFrame(drawLines); };
function redraw() { const f = document.getElementById("lzfig"); if (!f || !G) return; f.innerHTML = emojify(fig(), true); lines(); }
function talk(t: string) { if (!G) return; G.now = t; const e = document.getElementById("lzsay"); if (e) { e.innerHTML = emojify(t, true); e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); } }

/** 연습을 시작하는 말(복습 문제는 따로) */
const intro = () => (page().k === "rev" ? REVIEW : INTRO[G!.i % INTRO.length]);

// ───────── 말하기 ─────────
let T: ReturnType<typeof setTimeout> | undefined;
const stop = () => { clearTimeout(T); if (G) G.run++; hush(); stopInstrument(); };
const sound = (k: string) => { if (k.startsWith("ani:")) { animal(k.slice(4), 2.6); return 2700; } instrument(k); return Math.min(9000, Math.max(900, seqLen(k) * 1000 + 350)); };
let skipNow: (() => void) | null = null;
/** 한 마디씩 이어 말해요(each: 말하기 바로 전). 소리를 껐을 때는 읽을 시간을 줘요 */
function tell(list: Say[], each: (x: SayX, i: number) => void, end?: () => void) {
  if (!G) return; const run = ++G.run;
  const step = (i: number) => {
    if (!G || G.run !== run) return;
    if (i >= list.length) { skipNow = null; return end?.(); }
    const x = X(list[i]), at = Date.now(); let gone = false;
    const next = () => { if (!gone && G?.run === run) { gone = true; clearTimeout(T); step(i + 1); } };
    skipNow = () => { hush(); stopInstrument(); next(); };
    if (x.set) Object.assign(G.st, x.set); each(x, i);
    const after = () => { if (gone || G?.run !== run) return; if (x.s) { T = setTimeout(next, sound(x.s)); return; } const w = Date.now() - at < 350 && x.t ? 900 + x.t.length * 60 : 120; T = setTimeout(next, w); };
    if (list[i + 1]) { const y = X(list[i + 1]); if (y.t) warmVoice(y.t, y.en ? "en" : "ko"); }
    if (x.t) say(x.t.replace(/Pu언니/g, "푸언니"), x.en ? "en-US" : "ko-KR", after); else after();
  };
  step(0);
}
function read() {
  const g = G; if (!g || g.i < 0 || g.i >= L().pages.length) return;
  const p = page(); stop();
  if (g.S) { const v = voiceOf(g.S.q!), q = g.S.q!; const ask = q.sub + (q.ko ? `<small>${q.ko}</small>` : ""), first = !g.heard; g.heard = true;
    tell([...(first ? [intro()] : []), { t: plain(v.text), ...(v.lang.startsWith("en") ? { en: 1 as const } : {}), s: q.x?.inst }], (_x, i) => talk(first && !i ? intro() : ask), () => talk(ask)); return; }
  g.st = fresh(p);
  tell(p.lines, (x, i) => { g.st.on = i; if (x.t) talk(x.t); if (p.k === "skit") { const b = document.getElementById("lzsay"); b?.classList.toggle("ko", speaker(id(), i) === "k"); } redraw(); }, () => { g.st.on = p.lines.length; mark(g.who, `${id()}:${p.k}`); redraw(); ready(); if (p.ask) { talk("👆 " + p.ask); say(p.ask); } });
}
const ready = () => document.getElementById("lznext")?.classList.add("bob");
function newQ() { const g = G!, raw = page().q!(); g.miss = 0; g.S = { q: finish(g.s, raw), ix: newIx(), w: 0, bad: new Set(), ok: -1, lock: false, fb: "", hid: new Set() } as unknown as Stage; }
function open(i: number) {
  const g = G!; stop(); g.i = i; g.S = null; sfx("tap");
  if (i >= L().pages.length) {
    g.gain = undefined; // 포인트는 처음 한 번만, 모두 배웠을 때
    if (!has("all") && L().pages.every((p) => has(p.k))) { mark(g.who, id() + ":all"); g.gain = g.reward?.(); }
    paint(); sfx("fanfare"); g.seen = new Set(); tell([L().done, RECAP, "오늘의 생활 미션!", mission(id())], (x, i) => { if (i < 2) talk(x.t); }); return;
  }
  g.st = fresh(page()); g.heard = false; if (page().q) newQ(); g.now = g.S ? intro() : X(page().lines[0]).t; paint(); read();
}
const back = () => { if (!G || G.i < 0) return closeLesson(); stop(); G.i = -1; G.S = null; sfx("tap"); paint(); };

// ───────── 연습 ─────────
function good() { const g = G!; stop(); g.S!.ix.solved = true; mark(g.who, `${id()}:${page().k}`); redraw(); ready(); react("joy"); sfx("ok"); const t = cheer("ok"); talk(t); say(t); }
function wrong(redo: () => void) {
  const g = G!; g.miss++; g.S!.w = Math.min(2, g.miss); sfx("no"); redraw(); react("hm");
  if (g.miss >= 3) { g.miss = 0; redo(); if (g.S!.ix.solved) return good(); redraw(); talk("한 칸은 같이 했어요! 이어서 해 볼까요?"); say("한 칸은 같이 했어요! 이어서 해 볼까요?"); }
  else { talk("괜찮아요! 천천히 다시 해 봐요."); say("괜찮아요! 천천히 다시 해 봐요."); }
}
/** 문제 판 누르기(끌어서 놓기 · 따라 쓰기도 여기로 와요) */
export function ix(arg: string) {
  const S = G?.S; if (!S || S.ix.solved) return;
  const f = S.q!.f;
  if (f === "play" && arg === "n:hear") { stop(); if (S.q!.x.inst) sound(S.q!.x.inst); return; }
  if (f === "play" && S.q!.x.pads[Number(arg.slice(2))]) { stop(); instrument(S.q!.x.pads[Number(arg.slice(2))].s); }
  if (f === "move" && arg === "mv:skip") return good();
  if (f === "code" && arg === "cd:go") return codeGo(S);
  const r = ixAct(S, arg);
  if (f === "move" && arg === "mv:go") return moveGo(S);
  if (r === "done") return good();
  if (r === "bad") return wrong(() => { ixHint(S); });
  if (f !== "play" && !arg.startsWith("tr:")) sfx(r === "ok" ? "pop" : "tap");
  redraw(); if (S.fb) { talk(S.fb); S.fb = ""; }
}
export function ixDrop(from: string, to: string) { const S = G?.S; if (!S) return; S.ix.sel = ""; ix(from); if (S.q!.f !== "order" && S.q!.f !== "tiles" && G?.S === S && !S.ix.solved && S.ix.sel) ix(to); }
const pace = (ms: number) => Number((window as any).__kkMoveMs) || ms;
function moveGo(S: Stage) {
  const x = S.q!.x, show = () => { if (G?.S !== S || S.ix.solved) return; redraw(); if (!S.ix.mic) { sfx("sparkle"); return; } say(plain(x.steps[S.ix.fill.length - 1][1]), "ko-KR", () => { if (G?.S === S && x.beat && S.ix.mic) instrument(x.beat); }); T = setTimeout(() => { if (G?.S === S) { ixAct(S, "mv:next"); show(); } }, pace(x.sec * 1000)); };
  stop(); show();
}
/** 놓은 명령대로 한 칸씩 움직여요 */
function codeGo(S: Stage) {
  if (S.ix.mic || !codeReady(S)) return;
  stop(); const r = codeRun(S), hero = S.q!.x.b.hero, ms = pace(460); ixAct(S, "cd:go"); redraw(); let i = 0;
  const step = () => {
    if (!S || G?.S !== S || !S.ix.mic) return;
    const me = document.querySelector<SVGGElement>("#lzm .cbox .cme"), im = me?.querySelector("image"), s = r.steps[i++], look = (p: Pose) => im?.setAttribute("href", poseImg(hero, p));
    if (!s || !me) { look(r.ok ? "cheer" : "wow"); T = setTimeout(() => { if (G?.S === S) ix("cd:end"); }, ms); return; }
    look(s.ev === "bump" ? "dizzy" : s.ev === "jump" ? "jump" : (s.d as Pose)); const v = DIR[s.d], k = s.ev === "bump" ? 14 : 0;
    me.style.transition = `transform ${ms * 0.8}ms`; me.style.transform = `translate(${s.x * 60 + v[0] * k}px,${s.y * 60 + v[1] * k}px)`; sfx(s.ev === "get" ? "sparkle" : s.ev === "bump" ? "no" : "tap"); T = setTimeout(step, ms);
  };
  T = setTimeout(step, ms * 0.4);
}

// ───────── 누르기 ─────────
function onClick(ev: Event) {
  const m = root(), g = G; if (!g || !m) return;
  if (ev.target === m) return back();
  const e = (ev.target as Element).closest<HTMLElement>("[data-g]"); if (!e) return;
  const [a, v] = e.dataset.g!.split(":"), n = Number(v);
  switch (a) {
    case "x": return back();
    case "list": stop(); g.i = -1; g.S = null; sfx("tap"); return paint();
    case "quiz": { const { go } = g; closeLesson(); return go(); }
    case "open": return open(n);
    case "step": return g.i + n < 0 ? back() : (n > 0 && !g.S && mark(g.who, `${id()}:${page().k}`), open(g.i + n));
    case "recap": { const P = recapPages(L().pages); if (!P[n]) return; stop(); sfx("sparkle"); g.seen ??= new Set(); g.seen.add(n); e.classList.add("on");
      const fin = g.seen.size === P.length && !g.taught; if (fin) g.taught = true; tell([...keyLines(id(), P[n]), ...(fin ? [TEACH] : [])], (x) => talk(x.t)); return; }
    case "read": return read();
    case "skip": return skipNow?.();
    case "again": newQ(); g.heard = true; g.now = g.S!.q!.sub; paint(); return read();
    case "opt": { const S = g.S; if (!S || S.ix.solved) return; if (S.q!.opts[n] === S.q!.ans) return good(); S.bad.add(n); return wrong(() => { S.bad = new Set(S.q!.opts.map((o, i) => (o === S.q!.ans ? -1 : i)).filter((i) => i >= 0)); }); }
  }
  // 직접 눌러 보기: 설명을 멈추고 그림을 바꾼 뒤 말해 줘요
  const p = page(); stop(); g.st.on = p.lines.length; sfx("pop"); react(Math.random() < 0.5 ? "hi" : "joy");
  let r: Say | Say[]; if (a === "t") { g.st.t = n; r = p.taps?.[n] ?? p.tap?.(g.st, a, n) ?? ""; } else r = p.tap?.(g.st, a, n) ?? "";
  redraw(); tell((Array.isArray(r) ? r : [r]).filter((x) => typeof x !== "string" || x), (x) => { if (x.t) talk(x.t); if (x.set) redraw(); }, () => { mark(g.who, `${id()}:${p.k}`); ready(); });
}
