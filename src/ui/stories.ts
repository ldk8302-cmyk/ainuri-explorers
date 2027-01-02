/**
 * 📚 그림책 읽기: 방 고르기(푸언니 · 파랑새반 · 명작 · 전래동화) → 책장 → 장면 그림 + 한 쪽씩 읽어 주기(읽는 낱말이 빛나요) → 질문 3개 → 보상
 * 처음 불러올 때 따로 받아요(첫 화면을 가볍게)
 */
import { isWide } from "../wide";
import { FR, friendImg, type Friend } from "../data/friends";
import { cheer } from "../data/cheer";
import { STORIES, SEA_FB, cutAt, storyFor, type Story } from "../data/stories";
import { bookPainted, bookPaintUrl } from "../art/bookPainted";
import { toyArt, TOYS } from "../art/toy";
import { CLASSIC_N } from "../data/classics";
import { taleArt, picArt, picName, seaCover } from "../art/tales";
import { ghost, openCover, turnArt, turnPage } from "./pageTurn";
import { DRAWN, quizBg, quizIcon, quizScene, twoLang } from "./quizArt";
import { paintedPic, paintedScene, imgSvg } from "../art/painted";
import { afterTalk, bookVoice, say, hush, getSpeed, SPEEDS, hasVoice, voiceHash, preloadVoice, warmVoice, ttsBusy, vlog, voiceLog } from "../core/speech";
import { sfx, music, holdStory } from "../core/sound";
import { emojify } from "./emoji";
import { classOnly, LS, st, isBlueClass, isPreview } from "../store";
import { confetti } from "./fx";
import { sh } from "../core/util";
import { isOp } from "../game/op";
import type { Gain } from "../game/activity";
import { BOOK } from "../game/rewards";
import { booksOf } from "../game/books";
import { dinoStars, dinoEnglish, DINO_ADULT } from "./dinoExtra";
import { hasEng, isPu, PU_NO, puChap, puDone, puEnglish, PU_SLOW } from "./puExtra";

export interface StoryCtx { id: string; name: string; reward: (o: { first: boolean; star: number; full: boolean; count: number }) => Gain; onClose: () => void }

let C: StoryCtx | null = null;
let B: Story | null = null;
let page = 0, qi = 0, okN = 0, tried = false, hlT: ReturnType<typeof setInterval> | undefined;
let opts: string[] = [];
/** 📖 크게 보기(진짜 그림책을 펼친 것처럼 화면 가득) */
let big = false;
/** 35단계: 끝까지(영어까지) 듣기 전에는 다음으로 못 넘어가요.
 * 한 번 다 들은 화면은 저장해 둬요: 책을 나갔다 와도, 다 읽은 책을 다시 봐도 바로 넘길 수 있어요. far = 앞에서부터 다 들은 화면 수 */
let far = 0;
const lockOn = () => { try { return !((navigator as any).webdriver && !LS.get("kk-lock")); } catch { return true; } };
const locked = () => lockOn() && page >= far;
function unlock() {
  far = Math.max(far, page + 1); savePos();
  document.querySelectorAll<HTMLElement>('[data-s="next"].locked').forEach((b) => { b.classList.remove("locked"); b.removeAttribute("aria-disabled"); b.classList.add("ready"); });
}
function lockedHint() {
  const b = document.querySelector<HTMLElement>('[data-s="next"]');
  if (b) { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); }
  // 멈춰 두었으면 ▶ 듣기를 눌러야 다음이 열려요 → 그 버튼도 흔들어 알려 줘요
  const pb = hold ? document.querySelector<HTMLElement>('[data-s="play"]') : null;
  if (pb) { pb.classList.remove("shake"); void pb.offsetWidth; pb.classList.add("shake"); }
  const box = document.getElementById("stextEn") || document.getElementById("stext");
  if (box) { box.classList.remove("listen"); void box.offsetWidth; box.classList.add("listen"); }
}
/** 읽기 말: 한국어+영어(기본) · 한국어만 · 영어만 */
type Lang = "both" | "ko" | "en";
const langOf = (): Lang => { const v = LS.get("kk-slang"); return v === "ko" || v === "en" ? v : "both"; };

const LANG_N: Record<Lang, [string, string]> = { both: ["가 A", "한글 + 영어"], ko: ["가", "한글만"], en: ["A", "영어만"] };

/* ── ⏸ 멈춤 · ▶ 듣기 ──
 * hold: 아이가 멈춤을 눌렀어요. 다시 누르기 전까지는 쪽을 넘겨도 저절로 읽지 않아요(책을 새로 열면 풀려요)
 * playSt: 지금 읽는 중 on · 멈춤 off · 다 읽음 done · at: 멈춘 자리(어느 말, 몇 초) */
interface At { lang: "ko" | "en"; from: number }
let hold = false, playSt: "on" | "off" | "done" = "off", at0: At | null = null;
let where: () => At | null = () => null;
const IC = {
  pause: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.6"/><rect x="14" y="4" width="5" height="16" rx="1.6"/></svg>`,
  play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.6v14.8a1.2 1.2 0 0 0 1.8 1l12-7.4a1.2 1.2 0 0 0 0-2l-12-7.4A1.2 1.2 0 0 0 7 4.6z"/></svg>`,
  again: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1.5L6.5 6 12 10.5V7.5a5 5 0 1 1-5 5H4.5A7.5 7.5 0 1 0 12 5z"/></svg>`
};
function paintPlay(s?: typeof playSt) {
  if (s) playSt = s;
  const b = document.querySelector<HTMLElement>('[data-s="play"]'); if (!b) return;
  const now = resumeFn ? "off" : playSt;
  const [ic, t] = now === "on" ? [IC.pause, "멈춤"] : now === "off" ? [IC.play, "듣기"] : [IC.again, "다시"];
  b.innerHTML = `${ic}<small>${t}</small>`; b.dataset.st = now;
  b.setAttribute("aria-label", now === "on" ? "읽기 멈춤" : now === "off" ? "이어서 듣기" : "다시 듣기");
  b.classList.toggle("nudge", !!resumeFn);
}
function pausePlay() {
  at0 = where(); hold = true; readSeq++; stopHl(); hush(); paintPlay("off");
}
function togglePlay() {
  if (resumeFn) { const f = resumeFn; resumeFn = null; f(); paintPlay("on"); return; }
  if (playSt === "on") return pausePlay();
  hold = false; read(langOf(), playSt === "off" ? at0 : null);
}
/* ── ▶▶ 자동 재생: 다 읽으면 저절로 다음 화면으로(마지막 화면에서는 멈춰서 질문을 기다려요) ── */
/** 🕒 이 책을 펼쳐 읽은 지 몇 분 지났는지 — 자동 재생 단추 옆에 같은 모양으로 보여요(앱을 내려 둔 동안은 세지 않아요) */
let readMs = 0, readTick = 0;
const readFor = () => { const m = Math.floor(readMs / 60000); return m < 1 ? "방금 시작" : `${m}분 지남`; };
setInterval(() => {
  const now = Date.now(), d = now - readTick; readTick = now;
  if (!B || document.hidden) return;
  readMs += Math.min(d, 6000); const t = readFor();
  document.querySelectorAll<HTMLElement>(".rdt b").forEach((e) => { if (e.textContent !== t) e.textContent = t; });
}, 3000);
const autoOn = () => LS.get("kk-bkauto") === "1";
const TURN = 1200; // 다 읽고 넘기기까지 쉬는 ms(그림 볼 틈)
const autoBtn = () => `<span class="sapair"><button class="sauto${autoOn() ? " on" : ""}" data-s="auto" aria-pressed="${autoOn()}" aria-label="자동 재생 ${autoOn() ? "켜짐" : "꺼짐"}"><i></i>자동 재생</button><span class="sauto rdt" title="책을 펼친 뒤 지난 시간">🕒<b>${readFor()}</b></span></span>`;
function turnSoon(seq: number) {
  if (!autoOn() || !B || page >= B.pages.length - 1) return;
  const turn = () => {
    if (seq !== readSeq || !autoOn() || !B || hold) return;
    if (document.hidden || document.getElementById("slpick")) { setTimeout(turn, 500); return; } // 창을 고르거나 앱을 내려 둔 동안은 기다려요
    page++; showPage();
  };
  setTimeout(turn, TURN + (B.k === "pu" && PU_SLOW.has((B.pages[page]?.[3] ?? -9) + 1) ? 1600 : 0)); // 🏮 아련한 쪽은 줄 사이를 더 쉬어요
}
function toggleAuto() {
  const on = !autoOn(); LS.set("kk-bkauto", on ? "1" : "0"); awake(on);
  const b = document.querySelector<HTMLElement>('[data-s="auto"]'); if (b) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", `자동 재생 ${on ? "켜짐" : "꺼짐"}`); }
  if (!on) return;
  if (playSt === "off") togglePlay(); else if (playSt === "done") turnSoon(readSeq);
}
/** 자동 재생 중에는 만지지 않아도 화면이 꺼지지 않게(되는 기기만) */
let wl: { release: () => Promise<void> } | null = null, wlWant = false;
function awake(on: boolean) {
  wlWant = on;
  if (!on) { wl?.release().catch(() => { /* */ }); wl = null; return; }
  const w = (navigator as unknown as { wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> } }).wakeLock;
  if (!wl) w?.request("screen").then((x) => { if (wlWant) wl = x; else x.release().catch(() => { /* */ }); }).catch(() => { /* */ });
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && wlWant) { wl = null; awake(true); } }); // 앱을 내리면 기기가 풀어 버려요

/** 읽기 말 고르기 창(크게 보기). 고르는 동안은 읽기를 잠깐 멈춰요 */
let pickWas = false;
function openLang() {
  pickWas = playSt === "on" && !resumeFn; if (pickWas) pausePlay();
  const L = langOf(), d = document.createElement("div");
  d.className = "slpick"; d.id = "slpick"; d.dataset.s = "lx"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "어떻게 읽을까요?");
  d.innerHTML = `<div class="slbox" data-s="lnone"><div class="shead"><h2>어떻게 읽을까요?</h2><button class="sx" data-s="lx" aria-label="닫기">✕</button></div>
    <div class="slg">${(["both", "ko", "en"] as Lang[]).map((v) => `<button class="slo${L === v ? " on" : ""}" data-s="lang:${v}" aria-pressed="${L === v}"><b>${LANG_N[v][0]}</b><span>${LANG_N[v][1]}</span></button>`).join("")}</div></div>`;
  document.getElementById("slpick")?.remove(); document.getElementById("bigv")?.appendChild(d);
}
function closeLang() { document.getElementById("slpick")?.remove(); if (pickWas) { pickWas = false; togglePlay(); } }

const key = () => "kk-bk-" + (C?.id || "");
/** 다 읽은 책: 키 → 별(맞힌 질문 수 0~3). 다른 기기에서 읽은 책도 함께 세요(처음 읽기 선물을 두 번 주지 않게) */
export const readBooks = (id: string): Record<string, number> => booksOf(st.P[id] ?? { id });
/** 읽던 자리(아이마다): 책 → [읽던 화면, 다 들은 화면 수] */
const posKey = () => "kk-bp-" + (C?.id || "");
function allPos(): Record<string, [number, number]> {
  try { const o = JSON.parse(LS.get(posKey()) || "{}"); return o && typeof o === "object" ? o : {}; } catch { return {}; }
}
function savePos(at = page) {
  if (!B || !C) return;
  const o = allPos(); o[B.k] = [at, far]; LS.set(posKey(), JSON.stringify(o));
}
/** 이 책의 읽던 자리. 다 읽은 책은 모든 화면을 바로 넘길 수 있어요 */
function posOf(s: Story): [number, number] {
  const n = s.pages.length, v = allPos()[s.k], num = (x: unknown) => Math.max(0, Math.min(n, Math.floor(Number(x)) || 0));
  // 🛠️ 관리자는 안 읽은 책도 모든 화면을 바로 보고 넘길 수 있어요(처음 온 친구 5분 체험은 빼고)
  const done = (isOp(C?.id) && !(window as any).__kkTrial) || readBooks(C?.id || "")[s.k] !== undefined;
  return [Math.min(n - 1, num(v?.[0])), done ? n : num(v?.[1])];
}
const el = () => document.getElementById("storym");

function mount(html: string) {
  let m = el();
  if (!m) {
    m = document.createElement("div");
    m.id = "storym"; m.className = "storym"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "이야기 책방");
    m.addEventListener("click", onClick);
    swipe(m);
    document.body.appendChild(m);
  }
  m.classList.toggle("big", big && !!B);
  m.classList.toggle("rot", big && !!B && portrait());
  m.classList.toggle("atsh", html.includes("sbox shelf")); // 책 고르는 화면(쉬는 시간 알림은 여기서 떠요)
  m.innerHTML = emojify(html);
  m.scrollTop = 0;
}

/** 지금 들어가 있는 방("" = 방 고르기) */
let room = "";
/** 방마다 맞아 주는 친구들(가로 화면) */
const ROOM_FR: Record<string, Friend[]> = { pu: [FR.puRead], blue: [FR.bigRead, FR.littleSit], world: [FR.appleRead, FR.bigGood], korea: [FR.littleWow, FR.tigerWow] };
export function openShelf(ctx: StoryCtx, r = "") {
  bookVoice(true); // 그림책은 그림책 목소리로
  C = ctx; B = null; stopHl(); loadTm(); preloadVoice();
  holdStory(true); music("story"); // 📖 47단계: 책방 곡(책장에서는 보통) · 49단계: 열려 있는 동안 다른 곡이 끼어들지 않게
  const R = shelves(); room = R.some(([c]) => c === r) ? r : "";
  if (room) return mountShelf(room, R.find(([c]) => c === room)!);
  // 🏘️ 첫 화면: 책이 많아져서 방(주제)을 먼저 골라요
  const done = readBooks(ctx.id), pos = allPos(), all = shown().filter((s) => done[s.k] !== undefined).length;
  mount(`${quizBg(null)}<div class="sbox shelf srooms n${R.length}">
    <div class="shead"><h2><span class="shname">📚 이야기 책방</span><span class="shcnt">다 읽은 책 <b>${all}</b>권</span></h2><button class="sx" data-s="x" aria-label="닫기">✕</button></div>
    <div class="srms">${R.map(([c, h, n]) => {
      const L = onShelf(c), d = L.filter((s) => done[s.k] !== undefined).length, nw = L.some((s) => fresh(s, done, pos));
      return `<button class="shcase srm sc-${c}" data-s="t:${c}" data-ks="${L.map((s) => s.k).join(" ")}" aria-label="${n} · 책 ${L.length}권 · ${d}권 읽었어요${nw ? " · 새 책이 있어요" : ""}"><span class="shroof" aria-hidden="true"></span><b class="shelfh">${n}</b>
        <span class="srmin" aria-hidden="true"><span class="srmic">${isWide() && ROOM_FR[c] ? `<span class="srfr">${ROOM_FR[c].map((x) => friendImg(x, 150)).join("")}</span>` : h}<small><b>${d}</b> / ${L.length}권</small></span><span class="srmbk">${L.slice(0, 3).map((s) => bookFace(s, 100)).join("")}</span></span>${nw ? `<span class="bknew">새 책</span>` : ""}</button>`;
    }).join("")}</div>
  </div>`);
}
/** 새로 나왔고 아직 펼쳐 보지 않은 책 */
const fresh = (s: Story, done: Record<string, number>, pos: ReturnType<typeof allPos>) => done[s.k] === undefined && !pos[s.k]?.[0] && isNew(s);
/** 📚 방 안의 책장 */
function mountShelf(c: string, [, h, n]: [string, string, string]) {
  const done = readBooks(C?.id || ""), pos = allPos(), L = onShelf(c), nDone = L.filter((s) => done[s.k] !== undefined).length;
  mount(`${quizBg(null)}<div class="sbox shelf in-${c}">
    <div class="shead"><h2><button class="shback" data-s="rooms" aria-label="다른 이야기 고르기"><i aria-hidden="true">◀</i>책방</button><span class="shcnt">다 읽은 책 <b>${nDone}</b> / ${L.length}권</span></h2><button class="sx" data-s="x" aria-label="닫기">✕</button></div>
    <div class="bcase"><section class="shcase sc-${c}"><div class="shroof" aria-hidden="true"></div><h3 class="shelfh">${h}${n}</h3><div class="shlights" aria-hidden="true">${"<i></i>".repeat(9)}</div><div class="shelfg">${L.map((s) => {
      const st = done[s.k], at = pos[s.k]?.[0] || 0, nw = fresh(s, done, pos);
      const tag = st !== undefined ? `<span class="shst">${"⭐".repeat(st)}${"☆".repeat(3 - st)}</span>` : at ? `<span class="shst rd" style="--p:${Math.max(8, Math.round((at / s.pages.length) * 100))}%">읽는 중</span>` : "";
      const say = st !== undefined ? ` · 다 읽었어요, 별 ${st}개` : at ? " · 읽는 중" : nw ? " · 새 책" : "";
      return `<button class="sbook" data-s="o:${s.k}" aria-label="${PU_NO[s.k] ? `${PU_NO[s.k]}권 · ` : ""}${s.title}${say}">${bookFace(s, 120)}${nw ? `<span class="bknew">새 책</span>` : ""}<small>${tag}</small></button>`;
    }).join("")}</div></section></div>
  </div>`);
  shelfDeco();
}
/** 책장 빈칸에는 인형 · 화분 같은 장식을 놓아요(줄마다 책이 몇 권 들어가는지는 화면 너비에 따라 달라요) */
const DECO = ["art/chars/ch-pu-wave.webp", "art/chars/ch-bunny.webp", "🌻", "art/chars/ch-bear.webp", "art/start/st-nuri.webp", "🌍", "🧸"], PU_DECO = ["wave", "heart", "laugh", "flower"].map((k) => `art/chars/ch-pu-${k}.webp`);
function shelfDeco() {
  let n = 0; const D = room === "pu" ? PU_DECO : DECO;
  document.querySelectorAll<HTMLElement>("#storym .shelfg").forEach((g) => {
    g.querySelectorAll(".shdeco").forEach((x) => x.remove());
    const cols = getComputedStyle(g).gridTemplateColumns.split(" ").length, left = (cols - (g.children.length % cols)) % cols;
    for (let i = 0; i < left; i++) {
      const d = D[n++ % D.length], e = document.createElement("span"); e.className = "shdeco"; e.setAttribute("aria-hidden", "true");
      e.innerHTML = d.includes(".webp") ? `<img src="${d}" alt="" draggable="false">` : emojify(d, true);
      g.appendChild(e);
    }
  });
}
window.addEventListener("resize", () => { if (document.querySelector("#storym .shelfg")) shelfDeco(); });

/** 🏘️ 책방의 방 [열쇠, 그림, 이름]: 푸언니 → 파랑새반(두 방은 파랑새반 · 토끼반 코드로 들어왔을 때만) → 세계 명작 → 전래동화 */
const shelves = () => ([
  ["pu", `<img class="shpu" src="art/chars/ch-pu-wave.webp" alt="" draggable="false">`, "푸언니 이야기"],
  ["blue", "🐦", "파랑새반 이야기"],
  ["world", "🏰", "세계 명작"], ["korea", "🏯", "전래동화"]
] as [string, string, string][]).filter(([c]) => canSee(c));
/** 🔒 푸언니 · 파랑새반 이야기는 파랑새반 · 토끼반에서만(미리 보기에서는 모두) */
const canSee = (c?: string) => !classOnly(c) || isBlueClass() || isPreview();
/** 이 반에서 볼 수 있는 책 */
const shown = () => STORIES.filter((s) => canSee(s.cat) && (!s.pre || isPreview())).map((s) => storyFor(s, isBlueClass())); // 🔒 반 친구 이름은 파랑새반에서만 · ?preview=on: 숨긴 책까지 미리 보기
/** 칸 안의 책: 새로 나온 책이 앞으로(같은 날 나온 책은 data/stories.ts 에서 뒤에 있는 책이 더 새 책 · 날짜가 없는 책은 원래 차례 그대로) */
export const onShelf = (c: string) => {
  const L = shown().filter((s) => (s.cat || "") === c);
  if (c === "pu") return L.sort((a, b) => PU_NO[a.k] - PU_NO[b.k]); // 푸언니 이야기는 1권부터 차례대로
  return L.map((s, i) => ({ s, i })).sort((a, b) => (b.s.on || "").localeCompare(a.s.on || "") || (a.s.on ? b.i - a.i : a.i - b.i)).map((x) => x.s);
};
/** 나온 지 14일이 안 된 책 */
const isNew = (s: Story) => !!s.on && Date.now() - Date.parse(s.on) < 14 * 864e5;
/** 📕 진짜 책처럼: 책등 · 표지 그림 · 제목 */
const CLOTH = ["#b5483d", "#2f6f73", "#7a4f9a", "#3c6aa8", "#a8632a", "#4d7a3a", "#a63f6b", "#4a5a8c"];
/** 푸언니 이야기는 단추 색(1권 노랑 · 2권 파랑 · 3권 초록) · 파랑새반 책은 그림에 어울리는 색 */
const CLOTH_OF: Record<string, string> = { ballet: "#c25c8a", pu: "#c98a14", pu2: "#2f62a8", pu3: "#1f7a4c", dino: "#4c8a3c", ocean: "#1c7bb0", santa: "#b9403d", jungle: "#38865a", rapunzel: "#6b7f3a", snowqueen: "#4a5fa5", patjuk: "#a4472f", magpie: "#3f5f86", toots: "#b8722c", gyeonu: "#4b4a9c", peterpan: "#2b4a78" };
function bookFace(s: Story, size: number, en = false) {
  const wide = isPu(s.k), art = cover(s, size); // 푸언니 책은 그림이 4:3
  return `<span class="bk${wide ? " wide" : ""}" style="--bc:${CLOTH_OF[s.k] || CLOTH[Math.max(0, STORIES.findIndex((x) => x.k === s.k)) % CLOTH.length]}"><span class="bkart">${art}</span>${wide ? `<span class="bkvol"><i aria-hidden="true" style="background-image:url(art/chars/ch-pu-basic.webp)"></i><span>푸언니 </span>${PU_NO[s.k]}권</span>` : ""}<span class="bkt"><b>${s.title}</b>${en ? `<i lang="en">${s.en}</i>` : ""}</span></span>`;
}
/** 표지·장면 그림 */
/** 표지로 쓸 장면(쪽 번호 0부터, 중간 그림 글자) */
const COVER_OF: Record<string, [number, string]> = { rapunzel: [6, "b"], snowqueen: [4, "b"], patjuk: [2, "a"], magpie: [17, "b"], toots: [5, "a"], gyeonu: [13, "b"], peterpan: [5, "a"] };
const cover = (s: Story, size: number) => (COVER_OF[s.k] ? taleArt(s.k, COVER_OF[s.k][0], size, "book", COVER_OF[s.k][1]) : s.k === "ocean" || s.k === "dino" || s.k === "ballet" || isPu(s.k) ? seaCover(s.k, size, "book") : s.cat ? taleArt(s.k, s.cat === "blue" ? 0 : 1, size, "book") : bookPainted(s.k, size, "book"));
/** 동그라미·보기 그림: 그림 친구 · 이야기 소품 · 사람 */
const pic = (k: string, size: number) => {
  // 세계 명작·옛이야기는 새로 그린 그림(그림이 있는 친구·물건만)
  const u = B ? (B.cat ? paintedPic(k) : bookPaintUrl(k)) : "";
  if (u) return imgSvg(u, size, "painted", picN(k));
  if (SEA_FB[k]) return TOYS[SEA_FB[k]] ? toyArt(SEA_FB[k], size) : picArt(SEA_FB[k], size); // 바다 이야기: 캐릭터 그림이 오기 전에는 비슷한 그림 친구
  return TOYS[k] ? toyArt(k, size) : picArt(k, size);
};
/** 🐦 파랑새반 이야기 친구들 이름 */
const BLUE_N: Record<string, string> = { jall: "일곱 친구", chaebin: "채빈", hayul: "하율", jia: "지아", somin: "소민", roun: "로운", juhwan: "주환", siwoo: "시우", jfrog: "개구리", jelephant: "아기 코끼리", jmonkey: "원숭이", jparrot: "앵무새", jsloth: "나무늘보", jtiger: "호랑이", chaebin2: "채빈", hayul2: "하율", jia2: "지아", somin2: "소민", roun2: "로운", juhwan2: "주환", siwoo2: "시우", roun3: "로운", siwoo3: "시우", juhwan3: "주환", sall: "일곱 친구", chaeeun: "채은", harin: "하린", yunsik: "윤식", somi: "소미 선생님", hyangkyung: "향경 선생님", "b-teacher": "발레 선생님", xsanta: "산타 할아버지", rudolph: "루돌프", rounmom: "로운이 엄마", jiamom: "지아 엄마", "pu-basic": "푸언니" };
/** 🌊 바다 이야기 동그라미 이름 · 그림이 오기 전 대신 보일 그림 친구 */
const SEA_N: Record<string, string> = { "p-mom": "푸언니 엄마", "p-dad": "푸언니 아빠", "p-kongi": "콩이", "p-mongi": "몽이", "p-apple": "사과푸", "p-folk": "마을 곰", "p-appleb": "사과푸", "p-moon": "달님", "p-blue": "파랑이", "p3-mom": "엄마", "p3-dad": "아빠", "p-owl": "부엉이 할머니", "p-ghost": "하얀 유령", "p-shadow": "그림자 대장", "p-whale": "털실 고래", chaeeun: "채은", "o-gyeol": "결", "o-saebom": "새봄", "o-mom": "엄마", "o-twins": "결이와 새봄이", "o-trio": "엄마와 쌍둥이", "o-orca": "범고래", "o-turtle": "바다거북", "o-clown": "흰동가리", "o-seahorse": "분홍 해마", "o-puffer": "복어", "o-mandarin": "만다린피시", "o-frogfish": "씬벵이", "o-babyocto": "아기 문어", "o-redocto": "빨간 문어", "o-manta": "만타가오리", "o-babymanta": "아기 만타" };
const picN = (k: string) => B?.pub?.[k] || BLUE_N[k] || SEA_N[k] || CLASSIC_N[k] || TOYS[k]?.n || picName(k) || k;

/** 몇 번째 그림인지(0부터): 명작은 장면 번호, 그림책은 화면마다 하나 */
const sceneOf = (s: Story, i: number) => (s.cat ? s.pages[i][3] ?? 0 : i);

/** 📖 책을 누르면: 큰 표지를 먼저 보여 줘요. 처음 보는 책은 "읽기 시작", 읽은 적이 있으면 어디부터 읽을지도 골라요 */
function pickBook(k: string) {
  const s = shown().find((x) => x.k === k); if (!s || !C) return;
  const [at, f] = posOf(s);
  const again = at > 0 || f >= s.pages.length; // 읽은 적이 있는 책(표지는 이 화면에서 한 번만 — 처음부터 읽기를 누르면 바로 첫 쪽)
  if (!big && LS.get("kk-bk") !== "s") setBig(true); // 82단계: 책을 고르면 바로 가로로 — 첫 화면은 표지
  B = s; // 그림 고르기(pic)가 이 책의 그림을 쓰게
  const reach = Math.max(at, Math.min(f, s.pages.length - 1)); // 여기까지는 골라서 갈 수 있어요
  const first = s.pages.map((_, i) => i).filter((i) => !i || sceneOf(s, i) !== sceneOf(s, i - 1));
  const thumb = (i: number) => {
    const u = s.cat ? paintedScene(s.k, sceneOf(s, i), cutAt(s, i)) : "";
    return u ? `<img src="${u}" alt="" loading="lazy">` : s.cat ? taleArt(s.k, sceneOf(s, i), 90, "book") : pic(s.pages[i][1], 90);
  };
  const cells = first.map((i, n) => {
    const ok = i <= reach, now = at > 0 && sceneOf(s, i) === sceneOf(s, at);
    return `<button class="srp${now ? " now" : ""}" data-s="from:${i}" ${ok ? "" : "disabled"} aria-label="${n + 1}쪽${ok ? "부터 읽기" : " · 아직 안 읽었어요"}">${ok ? thumb(i) : `<span class="srlock">🔒</span>`}<b>${n + 1}</b></button>`;
  }).join("");
  const ask = at ? "이전에 읽던 곳부터 읽을까요?" : "어디부터 읽을까요?";
  const d = document.createElement("div");
  d.className = "sresume" + (again ? "" : " cov"); d.id = "sresume"; d.dataset.k = s.k; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", `${s.title} 표지`);
  d.innerHTML = emojify(`${quizBg(s)}<button class="sx" data-s="rx" aria-label="책장으로 돌아가기">✕</button>
  <div class="srbox${again ? "" : " first"}">
    <div class="srcov"${again ? "" : ` data-s="open"`}>${bookFace(s, 320, true)}</div>
    <div class="srside">
      ${again ? `<h2>${ask}</h2>` : ""}
      ${again && at ? `<button class="pri srgo" data-s="from:${at}">${thumb(at)}<span>▶ 이어서 읽기<small>${sceneOf(s, at) + 1}쪽 · ${s.pages[at][0]}</small></span></button>` : ""}
      ${again ? "" : `<p class="srname"><b>${s.title}</b><i lang="en">${s.en}</i></p>`}
      <button class="${again && at ? "ghost" : "pri"} srfirst" data-s="open">${again ? "⏮ 처음부터 읽기" : "📖 책 펼치기"}</button>
      ${again ? `<p class="srh">그림을 눌러서 골라도 돼요</p><div class="srg">${cells}</div>` : ""}
    </div>
  </div>`);
  B = null;
  document.getElementById("sresume")?.remove(); el()?.appendChild(d); fitRot();
  const here = () => document.getElementById("sresume") === d;
  say(s.title, "ko-KR", () => {
    if (!here()) return;
    if (again) say(ask);
    else say(s.en, "en-US", () => { if (autoOn() && here()) setTimeout(() => { if (autoOn() && here()) startBook(s, 0); }, 1200); }); // ▶▶ 자동 재생이면 표지도 저절로 펼쳐요
  }); // 처음 보는 책은 제목을 한국어 → 영어로, 읽던 책은 어디부터 읽을지 물어봐요
}
/** 📖 책이 다 펼쳐질 때까지(그림이 보이고, 전체 화면 · 가로 돌리기가 끝날 때까지) 기다렸다가 읽어요 → 첫 문장을 놓치지 않게 */
let opening = false;
const OPEN_MS = 1300;
function settled(url: string): Promise<void> {
  const t0 = Date.now(); let last = t0, img = !url;
  const mark = () => { last = Date.now(); };
  window.addEventListener("resize", mark); document.addEventListener("fullscreenchange", mark);
  if (url) { const i = new Image(); i.onload = i.onerror = () => { img = true; mark(); }; i.src = url; }
  return new Promise((ok) => {
    const t = setInterval(() => {
      const n = Date.now();
      if (n - t0 < 6000 && (n - t0 < OPEN_MS || !img || n - last < 700)) return;
      clearInterval(t); window.removeEventListener("resize", mark); document.removeEventListener("fullscreenchange", mark); ok();
    }, 100);
  });
}
function startBook(s: Story, at: number) {
  hush(); const cov = document.getElementById("sresume");
  far = posOf(s)[1]; hold = false; awake(autoOn()); B = s; page = at; qi = 0; okN = 0; readMs = 0; readTick = Date.now();
  if (LS.get("kk-bk") !== "s") setBig(true); else big = false; // 40단계: 책은 바로 크게(가로로)
  opening = true; showPage();
  if (cov) { el()?.appendChild(cov); openCover(cov); } // 표지가 열리면서 첫 쪽이 나와요
}

function words(t: string) { return t.split(/(\s+)/).map((w) => (/\s+/.test(w) ? w : `<span class="rw">${w}</span>`)).join(""); }

/** 바로 앞에 보여 준 쪽(그림이 바뀌었는지 · 앞으로 갔는지 뒤로 갔는지) */
let shot: { k: string; key: string; page: number } | null = null;
function showPage() {
  if (!B) return;
  music("storyread"); // 책을 펼쳐 읽는 동안은 읽어 주는 목소리에 거슬리지 않게 아주 작게
  stopHl();
  const [txt, k, en, sc] = B.pages[page];
  savePos();
  const last = page === B.pages.length - 1, L = langOf();
  // 다음 쪽 그림을 미리 받아 둬요(넘길 때 바로 보이게)
  const nxp = B.pages[page + 1];
  if (nxp && B.cat) { const u = paintedScene(B.k, nxp[3] ?? 0, cutAt(B, page + 1)); if (u) new Image().src = u; }
  const chip = (v: Lang, t: string) => `<button class="slc ${L === v ? "on" : ""}" data-s="lang:${v}" aria-pressed="${L === v}">${t}</button>`;
  const art = B.cat ? taleArt(B.k, sc ?? 0, 300, "book big", cutAt(B, page)) : bookPainted(B.k, 300, "book big");
  const nextT = last ? "질문 ▶" : "다음 ▶";
  const lk = locked() ? " locked" : "";
  // 33단계: 명작·옛이야기는 그림 한 장에 화면이 여러 개 → 점은 그림마다 하나, 같은 그림 안에서는 작은 점으로 몇 번째인지
  const scOf = (i: number) => sceneOf(B!, i);
  const scNow = scOf(page), scN = scOf(B.pages.length - 1) + 1;
  // 35단계: 보이는 숫자는 "그림"을 세요(중간 그림까지) — 그림이 바뀔 때마다 하나씩 올라가요
  const picOf = (i: number) => (B!.cat ? paintedScene(B!.k, B!.pages[i][3] ?? 0, cutAt(B!, i)) : "") || `s${scOf(i)}`;
  const grp: number[] = []; B.pages.forEach((_, i) => grp.push(i && picOf(i) === picOf(i - 1) ? grp[i - 1] : (grp[i - 1] ?? -1) + 1));
  const gNow = grp[page], gN = grp[grp.length - 1] + 1;
  const inSc = B.pages.map((_, i) => i).filter((i) => grp[i] === gNow), sub = inSc.indexOf(page);
  // 세로 화면 아래: "그림 몇 / 모두" + 이 그림 안의 글 점(쪽 점 <i>는 위치 확인용으로만 두고 숨겨요)
  const dots = Array.from({ length: scN }, (_, i) => `<i class="${i === scNow ? "on" : i < scNow ? "d" : ""}"></i>`).join("")
    + `<b class="spg">${gNow + 1} / ${gN}</b>`
    + (inSc.length > 1 ? `<span class="ssub">${inSc.map((_, j) => `<b class="${j === sub ? "on" : j < sub ? "d" : ""}"></b>`).join("")}</span>` : "");
  // 📖 그림이 바뀌면 책장이 넘어가요(글만 바뀔 때는 그대로)
  const key1 = picOf(page), turn = !opening && !!shot && shot.k === B.k && shot.key !== key1;
  const wasBack = !!shot && page < shot.page, oldBig = turn && big ? document.getElementById("bigv") : null, oldArt = turn && !big ? document.querySelector<HTMLElement>(".reader .sart > svg, .reader .sart > img") : null;
  const g0 = oldBig && ghost(oldBig), a0 = oldArt && (oldArt.cloneNode(true) as HTMLElement);
  shot = { k: B.k, key: key1, page };
  const pos = `그림 ${gNow + 1} / ${gN}` + (inSc.length > 1 ? ` · ${sub + 1}번째 글` : "");
  if (big) {
    // 📖 크게 보기: 그림 + 글(한글 · 영어 중 고른 말)을 한 화면에(세로: 위 그림·아래 글 / 가로: 왼쪽 그림·오른쪽 글)
    mount(`<div class="bigv" id="bigv">
      <div class="bv-art">${art}</div>
      <div class="bv-side">
        <div class="bv-top">
          <button class="bv-lang" data-s="langs" aria-haspopup="dialog" aria-label="읽기 말 바꾸기 · 지금은 ${LANG_N[L][1]}"><b>${LANG_N[L][0]}</b><small>${LANG_N[L][1].replace(/ /g, "")}</small></button>
          ${autoBtn()}
          <button class="bv-s" data-s="small" aria-label="작게 보기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4v6H4M14 20v-6h6M10 10 3.5 3.5M14 14l6.5 6.5"/></svg></button>
          <button class="bv-x" data-s="x" aria-label="책 닫기">✕</button>
        </div>
        <div class="bv-text${L === "both" ? "" : " one"}" id="bvtext">
          ${dinoStars(B, page)}${puChap(B, page)}
          ${L !== "en" ? `<p class="stext" id="stext">${words(txt)}</p>` : ""}
          ${L !== "ko" ? `<p class="stext en" id="stextEn" lang="en">${words(en)}</p>` : ""}
        </div>
        <div class="bv-bar">
          <button class="sprev" data-s="prev" ${page ? "" : "disabled"} aria-label="앞 쪽">◀</button>
          <button class="splay" data-s="play"></button>
          <span class="bv-pg" aria-label="${pos}">${gNow + 1} / ${gN}${inSc.length > 1 ? `<small class="ssub">${inSc.map((_, j) => `<b class="${j === sub ? "on" : j < sub ? "d" : ""}"></b>`).join("")}</small>` : ""}</span>
          <button class="pri${lk}" data-s="next" aria-label="${last ? "질문" : "다음 쪽"}"${lk ? ' aria-disabled="true"' : ""}>${nextT}</button>
        </div>
      </div>
    </div>`);
  } else mount(`<div class="sbox reader">
    <div class="shead"><h2 data-s="dbg">${B.title}<small class="sen">${B.en}</small></h2><button class="sbig" data-s="big" aria-label="크게 보기">⛶ 크게 보기</button><button class="sx" data-s="x" aria-label="책 닫기">✕</button></div>
    <div class="sart${B.cat ? " tale" : ""}">${art}<span class="spop">${pic(k, 96)}</span></div>
    <div class="slang" role="group" aria-label="읽기 말">${chip("both", "한+영")}${chip("ko", "한국어")}${chip("en", "영어")}${autoBtn()}</div>
    <div class="stextw" id="stextw">
    ${dinoStars(B, page)}${puChap(B, page)}
    ${L !== "en" ? `<p class="stext" id="stext">${words(txt)}</p>` : ""}
    ${L !== "ko" ? `<p class="stext en" id="stextEn" lang="en">${words(en)}</p>` : ""}
    </div>
    <div class="sdots" aria-label="${pos}">${dots}</div>
    <div class="snav">
      <button class="sprev" data-s="prev" ${page ? "" : "disabled"} aria-label="앞 쪽">◀</button>
      <button class="sread" data-s="read:${L}" aria-label="다시 듣기">🔊 다시 듣기</button>
      <button class="splay" data-s="play"></button>
      <button class="pri${lk}" data-s="next"${lk ? ' aria-disabled="true"' : ""}>${nextT}</button>
    </div>
  </div>`);
  el()?.classList.toggle("bk-pu", isPu(B.k)); // 🏮 푸언니 이야기: 그림 칸이 4:3
  el()?.classList.toggle("bk-dino", B.k === "dino"); // 🦖 공룡 이야기: 숲 초록 + 금빛 바탕
  const wait = big ? turnPage(g0, document.getElementById("bigv"), wasBack) : turnArt(a0, document.querySelector(".reader .sart"), wasBack);
  if (hold) { readSeq++; at0 = null; where = () => null; paintPlay("off"); }
  else if (opening) {
    const seq = ++readSeq; at0 = null; where = () => null; paintPlay("on");
    void settled(B.cat ? paintedScene(B.k, sc ?? 0, cutAt(B, page)) : "").then(() => { if (seq === readSeq && B && !hold) read(L); });
  } else if (wait) { // 책장이 거의 넘어간 다음에 읽어요
    const seq = ++readSeq; at0 = null; where = () => null; paintPlay("on");
    setTimeout(() => { if (seq === readSeq && B && !hold) read(L); }, wait * 0.7);
  } else read(L);
  opening = false;
  // 다음 쪽 녹음을 미리 받아 두어요(넘기자마자 끊김 없이)
  const nx = B.pages[page + 1];
  if (nx) { if (L !== "en") warmVoice(nx[0], "ko"); if (L !== "ko") warmVoice(nx[2], "en"); }
}

function stopHl() { if (hlT) clearTimeout(hlT as unknown as number); hlT = undefined; if (rafId) cancelAnimationFrame(rafId); rafId = 0; clearInterval(supT); supT = undefined; nudge(null); }
/* 읽기 지킴이: 녹음이 3초 넘게 제자리면(기기가 소리를 멈춤) 멈춘 낱말부터 다시 읽어요(언어 버튼을 누른 것처럼).
 * 두 번 해도 안 되면 “이어 듣기” 버튼을 반짝여서, 누르면 멈춘 자리부터 이어 읽어요. */
let supT: ReturnType<typeof setInterval> | undefined;
let resumeFn: (() => void) | null = null;
function nudge(f: (() => void) | null) {
  resumeFn = f; paintPlay();
  const b = document.querySelector<HTMLElement>(".reader .sread");
  if (!b) return;
  b.classList.toggle("nudge", !!f);
  b.innerHTML = f ? "▶ 이어 듣기" : "🔊 다시 듣기";
}
let readSeq = 0, rafId = 0;

/* ── 읽는 소리와 낱말 맞추기 ──
 * 1) 녹음(영어 · 명작/옛이야기 한국어): 녹음을 만들 때 함께 뽑은 낱말 시간표(voice/tm.json)로, 실제 재생 위치(currentTime)를 따라가요 → 거의 딱 맞아요
 * 2) 기기 목소리: 한 쪽을 한 번에 이어서 읽어요(문장 사이에서 멈추거나 끊기지 않게)
 *    기기가 “지금 이 낱말”을 알려 주면(boundary) 그대로 따라가고, 안 알려 주면 이 기기의 읽는 빠르기(kk-rt-ko/en)로 어림해요
 *    끝 알림이 안 오는 기기도 있어서, 읽기를 중간에 끊지 않고 기기가 정말 조용해졌을 때만 다음으로 넘어가요 */
let TM: Record<string, number[]> | null = null;
function loadTm() {
  if (TM || typeof fetch === "undefined") return;
  TM = {};
  fetch("voice/tm.json").then((r) => (r.ok ? r.json() : {})).then((o) => { if (o && typeof o === "object") TM = o as Record<string, number[]>; }).catch(() => { /* */ });
}
interface Tok { w: string; at: number }
/** words()와 똑같이 나눠요: 낱말과 그 글자 위치 */
export function tokens(t: string): Tok[] {
  const out: Tok[] = []; const re = /\S+/g; let m: RegExpExecArray | null;
  while ((m = re.exec(t))) out.push({ w: m[0], at: m.index });
  return out;
}
/** 읽는 길이 어림(음절 수 + 쉼표·마침표 쉼) */
export function units(w: string, lang: "ko" | "en") {
  const ko = (w.match(/[가-힣]/g) || []).length;
  const en = (w.toLowerCase().match(/[aeiouy]+/g) || []).length;
  const num = (w.match(/[0-9]/g) || []).length * 1.5;
  let u = 0.5 + (lang === "ko" ? ko + en : en || (w.match(/[a-z]/gi) ? 1 : 0)) + num;
  if (/[,，]["”’']?$/.test(w)) u += 1.2;
  else if (/[.!?…]["”’']?$/.test(w)) u += 1.6;
  return u;
}
const RATE0 = { ko: 190, en: 210 }; // 음절 하나(빠르기 보통)의 어림 ms
function rateOf(lang: "ko" | "en") { const v = Number(LS.get("kk-rt-" + lang)); return v >= 80 && v <= 500 ? v : RATE0[lang]; }
function learnRate(lang: "ko" | "en", ms: number, u: number) {
  if (u < 3 || ms < 400) return;
  const r = Math.max(80, Math.min(500, ms / u)), old = rateOf(lang);
  LS.set("kk-rt-" + lang, String(Math.round(old * 0.5 + r * 0.5)));
}

/** 한국어를 다 읽고 영어를 시작하기까지 쉬는 ms(녹음 앞뒤 빈 소리는 scripts/voice/polish.py 가 줄여 둬요) */
const KO_EN = 150;
/** 읽어 주면서 낱말을 하나씩 빛내요. 둘 다면 한국어 → 영어 */
function read(which: Lang, at?: At | null) {
  if (!B) return;
  const [ko, , en] = B.pages[page];
  const seq = ++readSeq;
  stopHl();
  hold = false; at0 = null;
  if (!at) document.querySelectorAll<HTMLElement>(".stext .rw").forEach((w) => w.classList.remove("on", "rd"));
  const alive = () => seq === readSeq;
  let nowAt: At = at || { lang: which === "en" ? "en" : "ko", from: 0 };
  where = () => nowAt;
  paintPlay("on");
  const run = (lang: "ko" | "en", then?: () => void, from0 = 0) => {
    nowAt = { lang, from: from0 };
    const text = lang === "en" ? en : ko, vl = lang === "en" ? "en-US" : "ko-KR";
    const ws = [...document.querySelectorAll<HTMLElement>(lang === "en" ? "#stextEn .rw" : "#stext .rw")];
    const tk = tokens(text);
    let hiAt = -1;
    const hi = (i: number) => {
      ws.forEach((w, j) => { w.classList.toggle("on", j === i); w.classList.toggle("rd", j < i); });
      // 글이 길어 글 칸이 스크롤되면, 읽는 낱말이 보이게 따라가요
      if (i !== hiAt && ws[i]) { hiAt = i; const box = ws[i].closest<HTMLElement>(".bv-text, .stextw"); if (box && box.scrollHeight > box.clientHeight + 4) { const r = ws[i].getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - b.height / 3; } }
    };
    const allDone = () => { if (!alive()) return; stopHl(); ws.forEach((w) => { w.classList.remove("on"); w.classList.add("rd"); }); then?.(); };
    const f = SPEEDS[getSpeed()]?.f || 1;
    // 1) 녹음 + 낱말 시간표
    const tm = hasVoice(text, lang) ? TM?.[voiceHash(text)] : undefined;
    if (tm && tm.length === ws.length) {
      let au: HTMLAudioElement | null = null, lastP = -1, stuck = 0, tries = 0, fin = false, had = false, waitAt = 0;
      const t0 = performance.now(), want = (tm[tm.length - 1] + 2500) / f;
      const done = () => { if (fin) return; fin = true; clearInterval(supT); supT = undefined; nudge(null); allDone(); };
      const go = (from?: number) => { au = null; say(text, vl, done, { start, from, gap: 0 }); };
      const again = (why: string) => { waitAt = performance.now(); const at = Math.max(0, lastP - 0.4); vlog(`읽기 지킴이: ${why} → ${at.toFixed(1)}초부터`); hush(); nudge(null); go(at); };
      clearInterval(supT);
      supT = setInterval(() => {
        if (!alive() || fin) { clearInterval(supT); return; }
        if (document.hidden || resumeFn) { stuck = 0; return; }
        const stall = () => {
          stuck = 0;
          if (tries++ < 2) again("멈춤");
          else { vlog("읽기 지킴이: 눌러서 이어 듣기"); hush(); nudge(() => { tries = 0; again("이어 듣기 버튼"); }); }
        };
        if (!au) {
          if (had) { if (performance.now() - waitAt > 4500) stall(); } // 다시 틀었는데 소리가 안 나요
          else if (performance.now() - t0 > want + 9000) { vlog("읽기 지킴이: 소리가 안 나요 → 다음으로"); done(); }
          return;
        }
        had = true;
        if (au.ended) return;
        const p = au.currentTime || 0;
        if (p > lastP + 0.02) { lastP = p; stuck = 0; return; }
        if (++stuck < 3) return;
        stall();
      }, 1000);
      const start = (a: HTMLAudioElement | null) => {
        if (!alive()) return;
        au = a;
        if (!a) { estimate(0, ws.length, performance.now()); return; } // 녹음이 안 돼서 기기 목소리로 바뀌었어요
        // 잠깐 멈췄다 다시 이어 읽어도(안드로이드) 낱말 반짝임이 따라가요
        const loop = () => {
          if (!alive()) return;
          if (!a.paused) {
            const t = a.currentTime * 1000 + 40;
            let i = 0; while (i + 1 < tm.length && tm[i + 1] <= t) i++;
            hi(i);
          }
          if (!a.ended && au === a) rafId = requestAnimationFrame(loop);
        };
        loop();
      };
      // 멈춘 자리: 녹음은 그 자리 조금 앞부터, 기기 목소리로 바뀌었으면 그 말의 처음부터 이어 읽어요
      where = () => ({ lang, from: au ? Math.max(0, (au.currentTime || lastP) - 0.3) : from0 });
      go(from0 || undefined);
      return;
    }
    // 2) 기기 목소리: 한 쪽을 한 번에
    function estimate(a: number, b: number, t0: number) {
      const r = rateOf(lang) / f;
      let acc = 0; const at = tk.slice(a, b).map((t) => { const v = acc; acc += units(t.w, lang) * r; return v; });
      const tick = () => {
        if (!alive()) return;
        const el = performance.now() - t0;
        let i = 0; while (i + 1 < at.length && at[i + 1] <= el) i++;
        hi(a + i);
        if (i + 1 < at.length) hlT = setTimeout(tick, Math.max(30, at[i + 1] - el)) as unknown as ReturnType<typeof setInterval>;
      };
      tick();
    }
    if (!tk.length) return allDone();
    const u = tk.reduce((s, t) => s + units(t.w, lang), 0);
    let started = false, bnd = false, t0 = 0, fin = false, quiet = 0, busySeen = false;
    let poll: ReturnType<typeof setInterval> | undefined;
    const watch = () => {
      if (poll) return;
      poll = setInterval(() => {
        if (!alive()) { clearInterval(poll); return; }
        const el = performance.now() - t0, want = (u * rateOf(lang)) / f;
        // 기기 목소리가 “읽는 중”에서 멈춰 버린 경우(안드로이드): 어림한 시간의 2.5배가 지나면 다음으로
        if (el > want * 2.5 + 4000) return finish(false);
        if (ttsBusy()) { busySeen = true; quiet = 0; return; }
        // 읽는 중인지 알려 주는 기기: 1.2초 넘게 조용하고 절반 넘게 읽었을 때만 끝
        // 알려 주지 않는 기기: 어림한 시간보다 넉넉히 지난 뒤에만 끝(읽기를 끊지는 않아요)
        if (busySeen ? ++quiet >= 3 && el > want * 0.5 : el > want * 1.3 + 1500) finish(false);
      }, 400);
    };
    const begin = () => { if (started || !alive()) return; started = true; t0 = performance.now(); if (!bnd) estimate(0, tk.length, t0); watch(); };
    const rec = hasVoice(text, lang); // 녹음은 끝 알림(onended)이 확실해서 기다리기만 해요
    const fb = rec ? undefined : setTimeout(begin, 900); // 시작 알림이 안 오는 기기
    function finish(real: boolean) {
      if (fin) return; fin = true; clearTimeout(fb); if (poll) clearInterval(poll);
      if (!alive()) return;
      if (real && started && !bnd) learnRate(lang, (performance.now() - t0 - 250) * f, u);
      allDone();
    }
    say(text, vl, () => finish(true), {
      gap: 0,
      start: (au) => {
        clearTimeout(fb);
        if (au) { if (!started && alive()) { started = true; t0 = performance.now(); estimate(0, tk.length, t0); } return; }
        begin(); // 녹음이 안 돼서 기기 목소리로 바뀌었어요
      },
      word: (c) => {
        if (!alive()) return;
        bnd = true; if (!started) begin();
        stopHl();
        let i = 0; while (i + 1 < tk.length && tk[i + 1].at <= c) i++;
        hi(i);
      }
    });
  };
  // 48단계: 마지막 쪽을 다 읽으면 책방 곡을 다시 크게
  const fin = () => { if (!alive()) return; paintPlay("done"); unlock(); turnSoon(seq); if (B && page >= B.pages.length - 1) music("story"); };
  if (which === "both") {
    if (at?.lang === "en") run("en", fin, at.from);
    else run("ko", () => { where = () => ({ lang: "en", from: 0 }); setTimeout(() => { if (alive()) run("en", fin); }, KO_EN); }, at?.from);
  } else run(which, fin, at?.from);
}

const confettiQ = Array.from({ length: 10 }, (_, i) => `<i style="--a:${i * 36}deg;animation-delay:${(i % 3) * 0.05}s">${i % 2 ? "⭐" : "✨"}</i>`).join("");
function showQ() {
  if (!B) return;
  stopHl(); hush(); readSeq++; awake(false);
  const q = B.quiz[qi];
  tried = false;
  opts = sh([...q.opts]);
  const T = twoLang(q.q), yes = quizScene(B, qi, "yes"), ask = quizScene(B, qi, "ask");
  if (yes) new Image().src = yes; // 맞혔을 때 바로 바뀌게 미리 받아 둬요
  const scene = ask ? `<img class="qpic" id="qpic" src="${ask}" alt="" draggable="false">` : B.cat ? cover(B, 300) : bookPainted(B.k, 300, "book");
  const icon = (o: string, i: number) => {
    const k = quizIcon(B!, qi, o);
    return `<span class="qic${k ? "" : " num"}${[...k.replace(/\uFE0F/g, "")].length > 1 && !k.startsWith("@") ? " many" : ""}" aria-hidden="true">${!k ? i + 1 : k.startsWith("@") ? (DRAWN[k] || pic(k.slice(1), 56)) : emojify(k, true)}</span>`;
  };
  mount(`${quizBg(B)}<div class="sbox squiz">
    <div class="shead"><h2><span class="qbook">${B.title}</span> <span class="sqno">질문 ${qi + 1}/${B.quiz.length}</span></h2><button class="sx" data-s="x" aria-label="닫기">✕</button></div>
    <div class="qstep" aria-hidden="true">${B.quiz.map((_, i) => `<i class="${i < qi ? "d" : i === qi ? "on" : ""}">${i < qi ? "⭐" : i + 1}</i>`).join("")}</div>
    <div class="qframe">${scene}<span class="sqyes" id="sqyes" hidden>${confettiQ}</span></div>
    <div class="qside">
      <div class="sq"><p>${T.en ? `<b lang="en">${T.en}</b><span>${T.ko}</span>` : `<b>${T.ko}</b>`}</p><button class="sread mini" data-s="qread" aria-label="질문 듣기">🔊</button></div>
      <div class="sopts ${q.pic ? "pic" : ""}">${opts.map((o, i) => { const t = twoLang(o); return `<button class="sopt c${i}" data-s="a:${i}">${q.pic ? `${pic(o, 92)}<small>${picN(o)}</small>` : `${icon(o, i)}<span class="qtx">${t.en ? `<b lang="en">${t.en}</b><small>${t.ko}</small>` : `<b>${t.ko}</b>`}</span>`}</button>`; }).join("")}</div>
      <p class="sfb" id="sfb" role="status"></p>
    </div>
  </div>`);
  sayQ();
}
/** 보기 하나를 읽는 말: 그림 보기는 이름, 글 보기는 영어 → 한국어 뜻 차례로 */
export const optSays = (q: { pic?: boolean }, o: string): [string, string][] => {
  const T = q.pic ? { en: "", ko: picN(o) } : twoLang(o);
  return T.en ? [[T.en, "en-US"], [T.ko, "ko-KR"]] : [[T.ko, "ko-KR"]];
};
let askSeq = 0;
/** 질문 읽기: 영어 질문은 영어 목소리로, 이어서 한국어 뜻을 읽고, 보기를 하나씩 읽어요(읽는 보기가 반짝여요 · 읽는 동안에도 고를 수 있어요) */
function sayQ() {
  if (!B) return;
  const q = B.quiz[qi], T = twoLang(q.q), k = B.k, n = qi, t = ++askSeq;
  const on = (i: number) => document.querySelectorAll(".squiz .sopt").forEach((e, j) => e.classList.toggle("reading", i === j));
  const here = () => t === askSeq && B?.k === k && qi === n && !!document.querySelector(".squiz");
  const l: [string, string, number][] = [...(T.en ? [[T.en, "en-US", -1], [T.ko, "ko-KR", -1]] : [[T.ko, "ko-KR", -1]]) as [string, string, number][],
    ...opts.flatMap((o, i) => optSays(q, o).map(([x, lang]): [string, string, number] => [x, lang, i]))];
  const go = (i: number) => { if (!here()) return; if (i >= l.length) return on(-1); on(l[i][2]); say(l[i][0], l[i][1], () => go(i + 1), { gap: l[i][2] === l[i + 1]?.[2] ? 250 : 500 }); };
  go(0);
}
/** 보기 읽기를 그만해요(아이가 골랐을 때) */
function stopQ() { askSeq++; document.querySelectorAll(".sopt.reading").forEach((e) => e.classList.remove("reading")); }

function answer(i: number) {
  if (!B) return;
  const q = B.quiz[qi], o = opts[i];
  const btn = document.querySelector<HTMLElement>(`.sopt[data-s="a:${i}"]`);
  if (!btn || btn.classList.contains("no") || document.querySelector(".sopt.yes")) return;
  stopQ();
  if (o === q.a) {
    if (!tried) okN++;
    btn.classList.add("yes"); sfx("ok");
    // 🎬 정답 장면이 짠! 하고 나와요
    const im = document.getElementById("qpic") as HTMLImageElement | null, u = quizScene(B, qi, "yes");
    if (im && u) { im.src = u; im.classList.add("pop"); }
    document.getElementById("sqyes")?.removeAttribute("hidden");
    const fb = document.getElementById("sfb"); if (fb) fb.textContent = "딩동댕! 맞았어요 🎉";
    say(cheer("ok"));
    const b0 = B, q0 = qi;
    afterTalk(() => { if (B !== b0 || qi !== q0) return; qi++; if (qi < B!.quiz.length) showQ(); else finish(); }, 2200); // 정답 장면을 볼 틈 + 칭찬이 끝난 뒤
  } else {
    tried = true;
    btn.classList.add("no"); sfx("no");
    const fb = document.getElementById("sfb"); if (fb) fb.textContent = "다시 생각해 봐요. 이야기를 떠올려 봐요!";
    say("다시 생각해 봐요");
  }
}

function finish() {
  if (!B || !C) return;
  const all = readBooks(C.id), first = all[B.k] === undefined;
  const star = B.quiz.length === 3 ? okN : Math.round((okN * 3) / B.quiz.length); // 별은 늘 3개 만점(바다 이야기는 질문 5개)
  all[B.k] = Math.max(all[B.k] ?? 0, star);
  LS.set(key(), JSON.stringify(all));
  far = B.pages.length; savePos(0); // 다 읽었으니 다음에는 처음부터 · 모든 화면을 바로 넘길 수 있어요
  const n = shown().filter((s) => all[s.k] !== undefined).length; // 지금 책장에 있는 책만 세요
  const { pt, lines } = C.reward({ first, star, full: readMs >= B.pages.length * BOOK.msPerPage, count: n });
  sfx("fanfare"); music("story");
  mount(`${quizBg(B)}<div class="sbox sdone">${confetti(24)}
    <h2>📖 『${B.title}』 다 읽었어요!</h2>
    ${cover(B, 200)}
    <p class="sstars">${"⭐".repeat(star)}${"☆".repeat(3 - star)}</p>
    <p>질문 ${B.quiz.length}개 중 <b>${okN}개</b>를 한 번에 맞혔어요 · <b>+${pt}P</b></p>
    ${lines.length ? `<ul class="bonus">${lines.map((l) => `<li>${l}</li>`).join("")}</ul>` : ""}
    <p class="tiny">읽은 책 ${n}/${shown().length}권${n >= shown().length ? " · 모든 명작을 읽었어요! 📚👑" : ""}</p>
    ${B.k === "dino" ? `<p><button class="pri dEngB" data-s="deng">📘 오늘의 영어</button></p><p class="tiny dadultS"><b>읽어 주는 어른께</b> · ${DINO_ADULT}</p>` : ""}
    ${puDone(B.k)}
    <div class="snav"><button class="ghost" data-s="shelf">📚 다른 책</button><button class="pri" data-s="x">🏠 홈으로</button></div>
  </div>`);
  say(cheer("book"));
}

/** ✕ 책 닫기: 그 방의 책 고르는 화면으로 돌아가요(읽던 책이 보이는 자리로) */
function toShelf() {
  if (!C) return close();
  const k = B?.k;
  if (big) setBig(false);
  hush(); readSeq++; awake(false); openShelf(C, room);
  if (k) document.querySelector(`#storym [data-s="o:${k}"]`)?.scrollIntoView({ block: "center" });
}

function close() {
  if (big) setBig(false);
  stopHl(); hush(); readSeq++; awake(false);
  el()?.remove(); bookVoice(false);
  holdStory(false); music("home"); // 책방을 나가면 홈 곡으로(홈이 아닌 화면이면 다음 그리기 때 맞는 곡으로)
  const f = C?.onClose; C = null; B = null;
  f?.();
}

/** 크게 보기 켜고 끄기: 브라우저 전체 화면을 쓸 수 있으면 쓰고, 아이폰처럼 안 되면 화면 전체를 덮어요(읽던 쪽은 그대로) */
function setBig(on: boolean, fs = true) {
  big = on;
  if (isWide()) return; // 늘 가로 화면이라 전체 화면 · 돌리기가 필요 없어요
  const d = document as Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };
  const r = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
  try {
    if (on && fs && !(d.fullscreenElement || d.webkitFullscreenElement)) {
      if (r.requestFullscreen) r.requestFullscreen({ navigationUI: "hide" }).then(landscape, () => { /* 안 되면 덮기만(가로는 화면을 돌려 보여 줘요) */ });
      else r.webkitRequestFullscreen?.();
    } else if (on) landscape();
    else {
      try { (screen.orientation as ScreenOrientation & { unlock?: () => void })?.unlock?.(); } catch { /* */ }
      if (d.fullscreenElement || d.webkitFullscreenElement) { if (d.exitFullscreen) d.exitFullscreen().catch(() => { /* */ }); else d.webkitExitFullscreen?.(); }
    }
  } catch { /* 전체 화면이 안 되는 기기 */ }
}
/** 📱 가로로 고정(안드로이드 크롬 등 전체 화면일 때만 돼요). 안 되는 기기(아이폰)는 rot 클래스로 화면을 돌려 보여 줘요 */
function landscape() {
  try { const o = screen.orientation as ScreenOrientation & { lock?: (x: string) => Promise<void> }; o?.lock?.("landscape").catch(() => { /* */ }); } catch { /* */ }
}
const portrait = () => window.innerHeight > window.innerWidth;
/** 세로로 들고 있으면 책을 90° 돌려 가로로 보여 줘요 */
function fitRot() {
  const m = el(); if (m) m.classList.toggle("rot", big && !!B && portrait());
  const d = document.getElementById("sresume"); if (d) { d.classList.toggle("rot", big && portrait()); d.classList.toggle("land", big || !portrait()); }
}
window.addEventListener("resize", () => setTimeout(fitRot, 60));
/** 좌우로 밀어서 쪽 넘기기(크게 보기) */
function swipe(m: HTMLElement) {
  let x0 = 0, y0 = 0, t0 = 0;
  m.addEventListener("touchstart", (e) => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
  m.addEventListener("touchend", (e) => {
    const cv = document.querySelector<HTMLElement>("#sresume.cov");
    if (cv) { const t = e.changedTouches[0], d = cv.classList.contains("rot") ? t.clientY - y0 : t.clientX - x0; if (d < -50 && Date.now() - t0 < 800) cv.querySelector<HTMLElement>(".srfirst")?.click(); return; }
    if (!big || !B || (e.target as HTMLElement).closest("button, .slpick")) return;
    const t = e.changedTouches[0], rot = m.classList.contains("rot");
    // 화면을 돌려 보여 줄 때는 화면의 아래·위가 책의 오른쪽·왼쪽이에요
    const dx = rot ? t.clientY - y0 : t.clientX - x0, dy = rot ? -(t.clientX - x0) : t.clientY - y0;
    if (Date.now() - t0 > 800 || Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0 && locked()) { lockedHint(); return; }
    if (dx < 0 && page < B.pages.length - 1) { page++; showPage(); }
    else if (dx > 0 && page > 0) { page--; showPage(); }
  }, { passive: true });
}

function onClick(e: Event) {
  const t = (e.target as HTMLElement).closest<HTMLElement>("[data-s]");
  if (!t) return;
  const a = t.dataset.s!;
  if (a === "x") return document.querySelector("#storym .shelf, #storym .sdone") ? close() : toShelf(); // 책장의 ✕ · 다 읽은 뒤 "홈으로"만 홈으로 가요
  if (a === "shelf") return C && openShelf(C, room);
  if (a === "rooms") return C && openShelf(C);
  if (a.startsWith("t:")) return C && openShelf(C, a.slice(2));
  if (a.startsWith("o:")) return pickBook(a.slice(2));
  if (a === "rx") { hush(); document.getElementById("sresume")?.remove(); if (big) setBig(false); return; }
  if (a === "open") { const k = document.getElementById("sresume")?.dataset.k, s = shown().find((v) => v.k === k); if (s) startBook(s, 0); return; }
  if (a.startsWith("from:")) { const k = document.getElementById("sresume")?.dataset.k, s = shown().find((v) => v.k === k); if (s) startBook(s, Number(a.slice(5)) || 0); return; }
  if (a === "prev") { if (page > 0) { page--; showPage(); } return; }
  if (a === "next") { if (!B) return; if (locked()) return lockedHint(); if (page < B.pages.length - 1) { page++; showPage(); } else { if (big) setBig(false, false); qi = 0; okN = 0; showQ(); } return; }
  if (a === "big") { setBig(true); return showPage(); }
  if (a === "small") { setBig(false); return showPage(); }
  if (a === "dbg") return dbg();
  if (a === "play") return togglePlay();
  if (a === "auto") return toggleAuto();
  if (a === "langs") return openLang();
  if (a === "lx") return closeLang();
  if (a === "lnone") return;
  if (a.startsWith("read:") && resumeFn) { const f = resumeFn; resumeFn = null; return f(); }
  if (a.startsWith("read:")) { const v = a.slice(5); return read(v === "en" ? "en" : v === "ko" ? "ko" : "both"); }
  if (a.startsWith("lang:")) { const v = a.slice(5); LS.set("kk-slang", v === "ko" || v === "en" ? v : "both"); hush(); hold = false; return showPage(); }
  // 🦖 공룡 이야기: 오늘의 영어(낱말·문장을 누르면 영어로 들려줘요)
  if (a === "deng") { hush(); doneHtml = el()?.innerHTML || ""; mount(B && hasEng(B.k) ? puEnglish(B.k) : dinoEnglish()); return; }
  if (a === "dback") { hush(); if (doneHtml) { const m = el(); if (m) m.innerHTML = doneHtml; } return; }
  if (a.startsWith("den:")) { hush(); say(a.slice(4), "en-US"); return; }
  if (a === "qread") { sayQ(); return; }
  if (a.startsWith("a:")) return answer(Number(a.slice(2)));
}

/** 읽기 기록 보기(제목을 5번 누르면): 멈춤이 생기면 이 화면을 찍어 보내 주세요 */
let dbgN = 0, dbgT = 0;
function dbg() {
  const now = Date.now(); dbgN = now - dbgT < 1500 ? dbgN + 1 : 1; dbgT = now;
  if (dbgN < 5) return;
  dbgN = 0;
  const box = el(); if (!box) return;
  box.querySelector(".vlogbox")?.remove();
  const d = document.createElement("div"); d.className = "vlogbox";
  const ua = navigator.userAgent.replace(/^Mozilla\/5\.0 /, "").slice(0, 120);
  d.innerHTML = `<button class="sx" aria-label="닫기">✕</button><b>읽기 기록</b><pre></pre>`;
  d.querySelector("pre")!.textContent = [ua, ...voiceLog()].join("\n");
  d.querySelector("button")!.addEventListener("click", () => d.remove());
  box.appendChild(d);
}

let doneHtml = "";
/** 테스트용 */
export const storyState = () => ({ book: B?.k ?? null, page, qi, okN });
