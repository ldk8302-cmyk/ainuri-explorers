/**
 * 64단계: 🎤 국어 5단계 '말하기' · 68단계: 📖 영어 5단계 '읽기' — 이야기 책방 책 속 문장을 아이가 먼저 큰소리로 읽어요
 * - 국어는 한국어 문장, 영어는 영어 문장이 나와요(영어 아래에는 작은 한국어 뜻).
 * - 정답·점수·힌트가 없어요. 문장을 먼저 읽어 주지 않아요. 큰소리로 읽고 → 🔊 맞는지 들어 보고 → '다음' 을 누르면 다른 문장이 나와요.
 * - 문장은 책장에 보이는 책에서만 골라요(파랑새반 · 푸언니 이야기는 파랑새반에서만).
 * - 별 하나 = 읽은 다음 맞는지 끝까지 들어 본 것. 별 10개를 모으면 한 번 해낸 거예요(그냥 막 넘기면 별이 안 차요).
 */
import { cheer } from "../data/cheer";
import { STORIES, cutAt, storyFor, type Story } from "../data/stories";
import { bookPainted } from "../art/bookPainted";
import { taleArt } from "../art/tales";
import { bookVoice, say, hush, hasVoice, voiceHash, preloadVoice, warmVoice } from "../core/speech";
import { holdStory, music, sfx } from "../core/sound";
import { isBlueClass } from "../store";
import { sh } from "../core/util";
import { starRow } from "./result";
import { emojify } from "./emoji";
import { confetti } from "./fx";

export interface ReadCtx { /** 국어 = ko(기본) · 영어 = en */ lang?: "ko" | "en"; /** 🔥 도전: 더 긴 문장을 읽어요 */ long?: boolean; /** 별 10개를 모았을 때: 보상을 주고 알려 줄 말들을 돌려줘요 */ done: () => { lines: string[]; stars: number; star?: boolean }; onClose: (fin: boolean) => void }
export interface Line { b: Story; i: number; t: string; ko?: string }
export const READ_GOAL = 10;
export const ASK = "먼저 큰소리로 읽어 보세요", CHECK = "맞게 읽었나요? 한 번 더 읽어 봐요";
/** 읽기 좋은 길이만(너무 짧은 외침·두 줄 넘는 긴 말은 빼요) */
export const readable = (t: string) => t.length >= 8 && t.length <= 34;
/** 이 반에서 읽을 책(🔒 반 친구 이름은 파랑새반에서만 — 푸언니 이야기도 채빈 · 채은이가 나와서 읽기 문제에는 파랑새반에서만 써요) */
const readBooks = (blue: boolean) => STORIES.filter((s) => (blue || (s.cat !== "blue" && s.cat !== "pu")) && !s.pre).map((s) => storyFor(s, blue));
/** 읽을 문장 전부 */
export function lines(blue: boolean): Line[] {
  return readBooks(blue).flatMap((b) => b.pages.map((p, i) => ({ b, i, t: p[0] }))).filter((x) => readable(x.t));
}
/** 🔥 도전에서 읽을 긴 문장 */
export const longLines = (blue: boolean) => lines(blue).filter((x) => x.t.length >= 22);
/** 섞은 차례: 같은 책이 잇달아 나오지 않게 해요 */
export function shuffled(all: Line[]): Line[] {
  const out: Line[] = [], left = sh(all);
  while (left.length) {
    const last = out[out.length - 1], k = last ? left.findIndex((x) => x.b !== last.b) : 0;
    out.push(left.splice(Math.max(0, k), 1)[0]);
  }
  return out;
}

/** 📖 영어로 읽기 좋은 길이: 기본 3~7낱말 · 도전 8~12낱말 */
export const enWords = (t: string) => t.split(/\s+/).length;
export function linesEn(blue: boolean, long = false): Line[] {
  const [a, z] = long ? [8, 12] : [3, 7];
  return readBooks(blue).flatMap((b) => b.pages.map((p, i) => ({ b, i, t: p[2], ko: p[0] }))).filter((x) => enWords(x.t) >= a && enWords(x.t) <= z);
}
const en = () => C?.lang === "en";
const name = () => (en() ? "📖 읽기" : "🎤 말하기");

let C: ReadCtx | null = null, Q: Line[] = [], at = 0, star = 0, seq = 0, heard = false, raf = 0, wait: ReturnType<typeof setTimeout> | undefined;
let TM: Record<string, number[]> = {};
const el = () => document.getElementById("readm");

export function openReadAloud(ctx: ReadCtx) {
  C = ctx; Q = shuffled(ctx.lang === "en" ? linesEn(isBlueClass(), ctx.long) : ctx.long ? longLines(isBlueClass()) : lines(isBlueClass())); at = 0; star = 0;
  bookVoice(true); if (en()) preloadVoice("en"); holdStory(true); music("storyread");
  if (typeof fetch !== "undefined" && !Object.keys(TM).length) fetch("voice/tm.json").then((r) => (r.ok ? r.json() : {})).then((o) => { TM = o || {}; }).catch(() => { /* 시간표가 없으면 낱말 반짝임만 없어요 */ });
  el()?.remove();
  const m = document.createElement("div");
  m.id = "readm"; m.className = "storym readm"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", name().slice(3) + ": " + ASK);
  m.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("[data-r]"); if (!b) return;
    const a = b.dataset.r;
    if (a === "next") next(); else if (a === "again") read(); else if (a === "more") { star = 0; music("storyread"); step(); } else if (a === "x") close();
  });
  document.body.appendChild(m);
  show(true);
}

const stop = () => { seq++; cancelAnimationFrame(raf); clearTimeout(wait); hush(); };

function show(first = false) {
  const m = el(), L = Q[at]; if (!m || !L) return;
  const art = L.b.cat ? taleArt(L.b.k, L.b.pages[L.i][3] ?? 0, 300, "book big", cutAt(L.b, L.i)) : bookPainted(L.b.k, 300, "book big");
  m.innerHTML = emojify(`<div class="sbox ra">
    <div class="shead"><h2>${name()}<small class="sen">${L.b.title}</small></h2><button class="sx" data-r="x" aria-label="닫기">✕</button></div>
    <div class="rastars" id="rastars" aria-label="읽은 문장 ${star} / ${READ_GOAL}">${Array.from({ length: READ_GOAL }, (_, i) => `<i class="${i < star ? "on" : ""}">★</i>`).join("")}</div>
    <div class="sart raart${L.b.cat ? " tale" : ""}">${art}</div>
    <p class="stext ratext${en() ? " en" : ""}" id="ratext"${en() ? ' lang="en"' : ""}>${L.t.split(/\s+/).map((w) => `<span class="rw">${w}</span>`).join(" ")}${L.ko ? `<span class="rako" lang="ko">${L.ko}</span>` : ""}</p>
    <div class="rask on" id="rask"><span class="ram">🎤</span><b>${ASK}</b></div>
    <div class="snav"><button class="pri" data-r="again" id="racheck">🔊 맞는지 듣기</button><button class="sread" data-r="next" id="ranext">다음 ▶</button></div>
  </div>`);
  m.scrollTop = 0;
  for (const k of [1, 2]) { const n = Q[(at + k) % Q.length]; if (n) warmVoice(n.t, en() ? "en" : "ko"); }
  stop(); heard = false;
  // 문장은 읽어 주지 않아요. 첫 문장에서만 "먼저 큰소리로 읽어 보세요" 하고 알려 줘요
  if (first) say(ASK);
}

/** 한 문장을 읽는 데 적어도 걸리는 시간(ms) — 실제 낭독보다 짧게 잡아요 */
export const minRead = (t: string) => 900 + t.length * 60;

/** 🔊 맞는지 듣기: 아이가 먼저 읽은 다음 눌러서 확인해요. 다 들으면 별을 받고 '다음' 이 반짝여요 */
function read() {
  stop();
  const L = Q[at], my = seq, alive = () => my === seq && !!el();
  const had = heard; let over = false;
  const ask = (t: string, on: boolean) => { const k = document.getElementById("rask"); if (!k) return; k.classList.toggle("on", on); k.querySelector("b")!.textContent = t; };
  ask("잘 듣고 내가 읽은 것과 견주어 봐요", false);
  const ws = () => [...document.querySelectorAll<HTMLElement>("#ratext .rw")];
  let t0 = Date.now();
  const ready = () => {
    if (!alive()) return;
    // 소리가 안 나거나 바로 끝나 버려도, 문장을 읽을 만큼은 기다려요(막 눌러서 별을 채우지 않게)
    const left = t0 + minRead(L.t) - Date.now();
    if (left > 0) { clearTimeout(wait); wait = setTimeout(ready, left); return; }
    cancelAnimationFrame(raf); clearTimeout(wait);
    heard = over = true;
    ws().forEach((w) => w.classList.remove("on"));
    ask(CHECK, true);
    document.getElementById("ranext")?.classList.replace("sread", "pri"); document.getElementById("racheck")?.classList.replace("pri", "sread");
    if (!had) document.querySelectorAll("#rastars i")[star]?.classList.add("on");
  };
  const line = () => {
    if (!alive()) return;
    t0 = Date.now();
    // 끝 알림이 안 오는 기기: 넉넉히 기다린 뒤 읽을 차례로 넘어가요
    wait = setTimeout(ready, 3500 + L.t.length * 330);
    say(L.t, en() ? "en-US" : "ko-KR", ready, {
      gap: 0,
      start: (au) => {
        const tm = hasVoice(L.t, en() ? "en" : "ko") ? TM[voiceHash(L.t)] : undefined, w = ws();
        if (!au || !tm || tm.length !== w.length) return;
        const loop = () => {
          if (!alive() || au.ended || over) return;
          const t = au.currentTime * 1000 + 40; let i = 0; while (i + 1 < tm.length && tm[i + 1] <= t) i++;
          w.forEach((x, j) => x.classList.toggle("on", j === i));
          raf = requestAnimationFrame(loop);
        };
        loop();
      }
    });
  };
  line();
}

function step() { stop(); at++; if (at >= Q.length) { Q = shuffled(Q); at = 0; } show(); }

function next() {
  if (heard) { star++; sfx("pop"); }
  if (star >= READ_GOAL) return finish();
  step();
}

function finish() {
  stop();
  const m = el(); if (!m || !C) return;
  const got = C.done();
  sfx("fanfare"); music("story");
  m.innerHTML = emojify(`<div class="sbox sdone ra">${confetti(36)}
    <h2>🎉 ${en() ? "영어 " : ""}문장 ${READ_GOAL}개를 큰소리로 읽었어요!</h2>
    <div class="rastars big">${"<i class=\"on\">★</i>".repeat(READ_GOAL)}</div>
    ${starRow(got.stars, got.star)}
    ${got.lines.length ? `<ul class="bonus">${got.lines.map((l) => `<li>${l}</li>`).join("")}</ul>` : ""}
    <div class="snav"><button class="ghost" data-r="x">🏠 홈으로</button><button class="pri" data-r="more">✨ 새 문장 10개 더</button></div>
  </div>`);
  say(cheer("read"));
}

function close() {
  const fin = !!el()?.querySelector(".sdone");
  stop(); el()?.remove(); bookVoice(false); holdStory(false); music("home");
  const f = C?.onClose; C = null; f?.(fin);
}
export const readState = () => ({ at, star, heard, t: Q[at]?.t ?? "" });
