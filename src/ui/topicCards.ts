/**
 * 👑 위인 · 🌸 꽃 이름 · 🏛️ 유명한 곳: 사진 카드를 먼저 보고 퀴즈를 풀어요
 * - 위인: 목록 → 사진 · 한 일(소리로 읽어 줘요) → 그 사람 퀴즈 3문제 → ⭐
 * - 꽃 · 유명한 곳: 사진첩 → 누르면 크게 보며 이름 듣기
 * - 아래 큰 버튼은 여러 카드를 섞은 10문제 주제 연습(보상은 그대로 stage.ts)
 */
import { cheer } from "../data/cheer";
import { say, hush, warmVoice } from "../core/speech";
import { sfx } from "../core/sound";
import { sh } from "../core/util";
import { josa } from "../core/hangul";
import { emojify } from "./emoji";
import { DRAWN, DRAWN_CAP, PEOPLE, PERSON, personPhoto, personPic, type Person } from "../data/people";
import { FLOWERS, flowerPic } from "../data/flowers";
import { PLACES, placePic } from "../data/places";
import type { Gain } from "../game/activity";

/** 이름은 낱말만 뚝 읽지 않고 문장으로("수국이에요.") */
export const nameSay = (n: string) => josa(n, "이에요/예요") + ".";
/** 위인 카드에서 읽어 주는 글: 이름과 소개 → 한 일 → (상상 그림이면) 함께 보여 주는 진짜 사진 */
export const introSay = (p: Person) => `${p.name}, ${josa(p.who, "이에요/예요")}.`;
export const objSay = (p: Person) => `사진은 ${josa(p.cap, "이에요/예요")}.`;
export const doneSay = (p: Person) => `${p.name} 이야기를 다 들었어요! 별을 받았어요!`;
export const NO_SAY = "다시 생각해 봐요";
export type CardTopic = "great" | "flower" | "spot";
const TITLE: Record<CardTopic, string> = { great: "👑 위인", flower: "🌸 꽃 이름", spot: "🏛️ 유명한 곳" };
const HELLO: Record<CardTopic, string> = { great: "만나고 싶은 위인을 골라요!", flower: "꽃을 누르면 이름을 들려줘요!", spot: "가 보고 싶은 곳을 골라요!" };
/** 사진첩(누르면 크게 보며 이름 듣기) */
interface Card { k: string; name: string; src: string; sub: string; tell: string }
const ALBUM: Record<"flower" | "spot", Card[]> = {
  flower: FLOWERS.map((f) => ({ k: f.k, name: f.name, src: flowerPic(f.k), sub: `🗓️ ${f.when}`, tell: f.look })),
  spot: PLACES.map((p) => ({ k: p.k, name: p.name, src: placePic(p.k), sub: `📍 ${p.at}`, tell: p.tell }))
};
const album = () => ALBUM[C!.k === "spot" ? "spot" : "flower"];
interface State { who: string; go: (k: CardTopic) => void; k: CardTopic; at: string; page: "list" | "card" | "quiz" | "done"; qi: number; opts: string[]; wrong: Set<string>; ok: boolean; run: number; reward?: (left: number) => Gain; gain?: Gain }
let C: State | null = null;
const KEY = (id: string) => "kk-tc-" + id;
const seen = (id: string): string[] => { try { const a = JSON.parse(localStorage.getItem(KEY(id)) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } };
const mark = (id: string, k: string) => { try { localStorage.setItem(KEY(id), JSON.stringify([...new Set([...seen(id), k])])); } catch { /* */ } };
const root = () => document.getElementById("tcm");
const pic = (src: string, cls = "") => `<img class="tcpic ${cls}" src="${src}" alt="" draggable="false" loading="lazy">`;

export function openCards(k: CardTopic, who: string, go: (k: CardTopic) => void, reward?: (left: number) => Gain) {
  root()?.remove();
  C = { who, go, k, at: "", page: "list", qi: 0, opts: [], wrong: new Set(), ok: false, run: 0, reward };
  const m = document.createElement("div");
  m.id = "tcm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", TITLE[k].replace(/^\S+ /, ""));
  m.addEventListener("click", onClick);
  document.body.appendChild(m);
  paint();
  sfx("sparkle"); say(HELLO[k]);
}
export function closeCards() { if (!C) return; C = null; hush(); root()?.remove(); }

function paint() {
  const m = root(); if (!m || !C) return;
  m.innerHTML = emojify(`<div class="mbox tcbox ${C.k}">${C.page === "list" ? list() : C.k !== "great" ? photo() : C.page === "card" ? person() : C.page === "quiz" ? quiz() : done()}</div>`);
  m.scrollTop = 0;
}
const X = `<button class="mx" data-tc="x" aria-label="닫기">✕</button>`;
function list() {
  const got = new Set(seen(C!.who)), G = C!.k === "great";
  const cells = G
    ? PEOPLE.map((p) => `<button class="tcc" data-tc="open:${p.k}">${pic(personPic(p.k))}<b>${p.name}</b>${got.has(p.k) ? `<i class="tcstar">⭐</i>` : ""}</button>`)
    : album().map((f) => `<button class="tcc" data-tc="open:${f.k}">${pic(f.src)}<b>${f.name}</b></button>`);
  const nk = PLACES.filter((p) => p.kr).length;
  const grid = (L: string[]) => `<div class="tcgrid">${L.join("")}</div>`;
  return `${X}<h2>${TITLE[C!.k]}</h2>${C!.k === "spot" ? `<h3 class="tch3">🇰🇷 우리나라</h3>${grid(cells.slice(0, nk))}<h3 class="tch3">🌍 세계</h3>${grid(cells.slice(nk))}` : grid(cells)}
    <div class="tcfoot"><button class="pri big wide" data-tc="go">${G ? "👑 위인 퀴즈" : C!.k === "spot" ? "🏛️ 어디일까? 퀴즈" : "🌸 꽃 이름 맞히기"} ▶</button></div>`;
}
function person() {
  const p = PERSON[C!.at];
  return `${X}<h2>${p.name}</h2><p class="tcwhen">${p.when}</p>${pic(personPic(p.k), "big")}<p class="tccap">${DRAWN.includes(p.k) ? DRAWN_CAP : p.cap}</p>
    <p class="tcwho">${p.who}</p>${DRAWN.includes(p.k) ? `<div class="tcobj">${pic(personPhoto(p.k))}<span><b>진짜 사진</b>${p.cap}</span></div>` : ""}
    <ol class="tcdid">${p.did.map((t, i) => `<li data-tc="line:${i}" data-i="${i}">${t}</li>`).join("")}</ol>
    <div class="tcrow"><button class="ghost" data-tc="list">◀ 목록</button><button class="ghost" data-tc="read">🔊 듣기</button><button class="pri" data-tc="quiz">퀴즈 ▶</button></div>`;
}
function quiz() {
  const p = PERSON[C!.at], q = p.quiz[C!.qi];
  return `${X}<div class="tcdots">${p.quiz.map((_, i) => `<i class="${i < C!.qi ? "d" : i === C!.qi ? "c" : ""}"></i>`).join("")}</div>
    ${pic(personPic(p.k), "mid")}<p class="tcq">${q[0]} <button class="tcear" data-tc="hear" aria-label="문제와 보기 다시 듣기">🔊</button></p>
    <div class="tcopts">${C!.opts.map((o, i) => `<button class="opt ${C!.ok && o === q[1] ? "right" : C!.wrong.has(o) ? "wrong" : ""}" data-tc="pick:${i}" ${C!.ok || C!.wrong.has(o) ? "disabled" : ""}>${o}</button>`).join("")}</div>
    ${C!.ok ? `<button class="pri big wide" data-tc="next">다음 ▶</button>` : `<button class="ghost" data-tc="card">◀ 다시 읽어 보기</button>`}`;
}
function done() {
  const p = PERSON[C!.at], rest = PEOPLE.find((x) => !seen(C!.who).includes(x.k));
  return `${X}<h2>⭐ ${p.name} 이야기 끝!</h2>${pic(personPic(p.k), "mid")}<p class="tcwho">${p.who}</p>${C!.gain ? `<p class="tcgain">💰 +${C!.gain.pt}P${C!.gain.lines.map((l) => `<br>${l}`).join("")}</p>` : ""}
    ${rest ? `<button class="pri big wide" data-tc="open:${rest.k}">다음 위인: ${rest.name} ▶</button>` : `<button class="pri big wide" data-tc="go">👑 위인 퀴즈 ▶</button>`}<button class="ghost wide" data-tc="list">목록으로</button>`;
}
function photo() {
  const f = album().find((x) => x.k === C!.at)!;
  return `${X}<h2>${f.name}</h2>${pic(f.src, "big")}<p class="tcwho">${f.sub}</p><p class="tclook">${f.tell}</p>
    <div class="tcrow"><button class="ghost" data-tc="step:-1" aria-label="앞 사진">◀</button><button class="ghost" data-tc="list">목록</button><button class="ghost" data-tc="read">🔊 듣기</button><button class="ghost" data-tc="step:1" aria-label="다음 사진">▶</button></div>`;
}
/** 여러 줄을 차례로 읽으며 읽는 줄을 밝혀요 */
function read(lines: string[], i = 0, run = ++C!.run, on: (i: number) => void = light) {
  if (!C || C.run !== run || i >= lines.length) { if (C?.run === run) on(-1); return; }
  on(i);
  if (lines[i + 1]) warmVoice(lines[i + 1], "ko");
  say(lines[i], "ko-KR", () => read(lines, i + 1, run, on));
}
const light = (i: number) => root()?.querySelectorAll<HTMLElement>(".tcdid li").forEach((e) => e.classList.toggle("on", Number(e.dataset.i) === i));
const stop = () => { if (C) C.run++; hush(); };
function ask() {
  const q = PERSON[C!.at].quiz[C!.qi];
  C!.opts = sh([q[1], ...q[2].split("|")]); C!.wrong = new Set(); C!.ok = false; C!.page = "quiz";
  paint(); readQuiz();
}
/** 퀴즈: 질문 → 보기를 차례로 읽으며 읽는 보기를 밝혀요(읽는 중에도 고를 수 있어요) */
function readQuiz() {
  const left = C!.opts.map((_, i) => i).filter((i) => !C!.wrong.has(C!.opts[i]));
  read([PERSON[C!.at].quiz[C!.qi][0], ...left.map((i) => C!.opts[i])], 0, undefined, (n) => root()?.querySelectorAll<HTMLElement>(".tcopts .opt").forEach((e, i) => e.classList.toggle("reading", n > 0 && left[n - 1] === i)));
}
function onClick(ev: Event) {
  const m = root(); if (!C || !m) return;
  if (ev.target === m) { closeCards(); return; }
  const el = (ev.target as HTMLElement).closest<HTMLElement>("[data-tc]"); if (!el) return;
  ev.stopPropagation();
  const [a, x = ""] = el.dataset.tc!.split(":");
  stop();
  if (a === "x") return closeCards();
  if (a === "go") { const { go, k } = C; closeCards(); return go(k); }
  if (a === "list") { C.page = "list"; sfx("tap"); return paint(); }
  if (a === "step") { const L = album(), n = L.length; return show(L[(L.findIndex((f) => f.k === C!.at) + Number(x) + n) % n].k); }
  if (a === "open") return show(x);
  if (a === "card") { C.page = "card"; return paint(); }
  if (a === "read") return readNow();
  if (a === "line") { light(Number(x)); say(PERSON[C.at].did[Number(x)], "ko-KR", () => light(-1)); return; }
  if (a === "hear") return readQuiz();
  if (a === "quiz") { C.qi = 0; return ask(); }
  if (a === "pick") {
    const o = C.opts[Number(x)], p = PERSON[C.at];
    if (o === p.quiz[C.qi][1]) { C.ok = true; sfx("ok"); paint(); read([cheer("ok"), o], 0, undefined, () => { /* */ }); } else { C.wrong.add(o); sfx("no"); paint(); say(NO_SAY); }
    return;
  }
  if (a === "next") { if (++C.qi < PERSON[C.at].quiz.length) return ask(); const first = !seen(C.who).includes(C.at); mark(C.who, C.at); C.gain = first ? C.reward?.(PEOPLE.filter((x) => !seen(C!.who).includes(x.k)).length) : undefined; C.page = "done"; sfx("sparkle"); paint(); say(doneSay(PERSON[C.at])); }
}
function show(k: string) { C!.at = k; C!.page = "card"; sfx("tap"); paint(); readNow(); }
function readNow() {
  if (C!.k !== "great") { const f = album().find((x) => x.k === C!.at)!; read([nameSay(f.name), f.tell]); }
  else { const p = PERSON[C!.at]; read([introSay(p), ...p.did, ...(DRAWN.includes(p.k) ? [objSay(p)] : [])], 0, undefined, (i) => light(i - 1)); }
}
