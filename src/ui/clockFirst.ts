/**
 * ⏰ 첫 시계 수업: 그림과 목소리로 천천히 배우는 전체 화면 수업(말은 data/clockFirst.ts)
 * 이야기(떨어진 바늘 달기) → 배우기 → 같이 하기 → 혼자 하기(친구 셋) → 선물. 짧은 바늘만 배워요.
 * - 무대는 높이 600 자리로 그리고 화면에 맞춰 통째로 늘려요. 설명하는 친구는 왼쪽에서 오른쪽(시계)을 봐요
 * - 숫자를 눌러도, 바늘을 끌어도 돼요. 바늘은 늘 시계 방향으로만 가요
 */
import { say, hush, warmVoice } from "../core/speech";
import { instrument, prepInst, sfx } from "../core/sound";
import { alarmBody, SHORT } from "../art/alarmClock";
import { CF, SOLO, TOGETHER, cfAt, cfFind, cfMade, cfSet } from "../data/clockFirst";
import { FR, type Friend } from "../data/friends";
import { emojify } from "./emoji";
import type { Gain } from "../game/activity";

const STOP = Symbol("stop"), N = (k: string): Friend => ({ src: `art/clock/${k}.webp`, h: 1 });
const NU = { show: N("n-show"), joy: N("n-joy"), look: N("n-look"), listen: N("n-listen"), left: N("nt-point") };
const XY = (h: number, r: number) => [200 + Math.sin((h * Math.PI) / 6) * r, 200 - Math.cos((h * Math.PI) / 6) * r];
const SCALE = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79];
let live: (() => void) | null = null;
export const closeFirst = () => live?.();

/** again: 이미 배운 친구(혼자 하기 첫 문제가 달라져요) · end: 끝까지 배웠을 때(선물) · shut: ✕ · next: 다음 수업으로 */
export function openFirst(o: { again: boolean; end: () => Gain | undefined; shut: () => void; next: () => void; quiz: () => void }) {
  closeFirst(); prepInst(["xylo"]);
  const root = document.createElement("div"); root.id = "cfm"; root.className = "modal"; root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "첫 시계 수업");
  root.innerHTML = emojify(`<div class="cfs"><div class="cfd"></div><div class="cfp"></div><p class="cfb" aria-live="polite"></p><button class="cfx mx" aria-label="닫기">✕</button><button class="cfr" aria-label="다시 듣기">🔊</button></div>`);
  document.body.append(root);
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!, st = $(".cfs"), box = $(".cfp"), bub = $(".cfb");
  let on = true, W = 960, H = 600, line = "", part = () => {}; const offs = new Set<() => void>();
  const size = () => { const k = Math.min(innerHeight / 600, innerWidth / 800); W = innerWidth / k; H = innerHeight / k; Object.assign(st.style, { width: W + "px", height: H + "px", transform: `scale(${k})` }); };
  const fast = () => !!(window as unknown as { __cfFast?: number }).__cfFast, off = () => { on = false; hush(); offs.forEach((f) => f()); removeEventListener("resize", re); root.remove(); live = null; };
  let tm = 0; const re = () => { clearTimeout(tm); tm = window.setTimeout(() => { if (!on) return; const w = W, h = H; size(); if (Math.abs(W - w) > 20 || Math.abs(H - h) > 20) part(); }, 250); };
  live = off; size(); addEventListener("resize", re);
  $(".cfx").onclick = () => { off(); sfx("tap"); o.shut(); };
  $(".cfr").onclick = () => { if (line) say(line); };

  /** 장면 하나(화면 크기가 바뀌거나 "한 번 더"면 처음부터 다시). 앞 장면에서 기다리던 것은 모두 그만둬요 */
  let run = 0; const scene = (f: () => Promise<void>) => { part = () => { run++; offs.forEach((x) => x()); offs.clear(); hush(); f().catch((e) => { if (e !== STOP) throw e; }); }; part(); };
  const hold = <T>(go: (ok: (v: T) => void) => void) => { const r = run; return new Promise<T>((ok, no) => { const cut = () => no(STOP); offs.add(cut); go((v) => { offs.delete(cut); if (on && r === run) ok(v); else no(STOP); }); }); };
  const wait = (ms: number) => hold<void>((ok) => { setTimeout(ok, fast() ? 12 : ms); });
  const tell = (t: string) => { line = t; bub.textContent = t; bub.classList.add("on"); };
  const talk = async (t: string) => { tell(t); if (fast()) return wait(1); await hold<void>((ok) => { const z = setTimeout(ok, 3000 + t.length * 220); say(t, "ko-KR", () => { clearTimeout(z); ok(); }); }); await wait(120); };

  // ── 무대 ──
  const G = () => H - 30, L = () => Math.min(330, W * 0.28);
  const el = (h: string, x: number, y: number, w: number, c = "") => { const e = document.createElement("div"); e.className = "cfe " + c; e.innerHTML = emojify(h); Object.assign(e.style, { left: x - w / 2 + "px", top: y + "px", width: w + "px" }); box.append(e); return e; };
  const pop = (e: Element, d = 0) => e.animate?.([{ scale: "0" }, { scale: "1.12", offset: 0.7 }, { scale: "1" }], { duration: 420, delay: d, fill: "backwards", easing: "ease-out" });
  const puff = (e: Element, s = 1.08) => e.animate?.([{ scale: "1" }, { scale: String(s) }, { scale: "1" }], { duration: 420 });
  const shake = (e: Element) => e.animate?.([{ translate: "-9px 0" }, { translate: "9px 0" }, { translate: "0 0" }], { duration: 130, iterations: 3 });
  /** 친구: 발이 늘 같은 바닥에 닿아요(h = 키) */
  const who = (f: Friend, x: number, h: number, c = "") => { const e = el(`<img src="${f.src}" alt="" draggable="false">`, x, G() - h, 0, "cfw " + c); e.style.height = h + "px"; return e; };
  const face = (e: HTMLElement, f: Friend, unit: number) => { const i = e.querySelector("img")!; i.src = f.src; const h = unit * f.h; e.style.height = h + "px"; e.style.top = G() - h + "px"; puff(e, 1.05); };
  const say0 = (x: number, y: number, w: number, side = "") => { Object.assign(bub.style, { left: x + "px", bottom: H - y + "px", width: w + "px" }); bub.className = "cfb " + side; };
  const clear = (k: number, bg = "day") => { box.replaceChildren(); st.dataset.bg = bg; bub.classList.remove("on"); $(".cfd").innerHTML = [0, 1, 2, 3].map((i) => `<i class="${i < k ? "d" : i === k ? "c" : ""}"></i>`).join("") + "<b>🎁</b>"; };
  const KID = 300; // 네 친구 키의 기준(언니 = 1)
  /** 문제 · 설명 화면: 친구는 왼쪽에 작게, 시계는 크게 */
  const desk = (k: number, f: Friend = NU.show, h = 230) => { clear(k); say0(14, G() - h - 16, L() - 8); const p = who(f, L() / 2, h); pop(p); return p; };
  /** 친구만 나올 때: 크게 */
  const star = (k: number, f: Friend) => { clear(k); const h = H * 0.66; say0(W * 0.57, H * 0.56, Math.min(420, W * 0.4), "r"); const p = who(f, W * 0.34, h); pop(p); return p; };
  const party = (n = 36) => { for (let i = 0; i < n; i++) { const e = el("", Math.random() * W, -20, 14, "cfc"); e.style.background = ["#ff5c8d", "#ffd23f", "#4cc9f0", "#7bd88f", "#b18cff"][i % 5]; const a = e.animate?.([{ transform: "none" }, { transform: `translate(${Math.random() * 160 - 80}px,${H + 40}px) rotate(${Math.random() * 900}deg)` }], { duration: 1500 + Math.random() * 1400, delay: Math.random() * 400, easing: "ease-in", fill: "both" }); if (a) a.onfinish = () => e.remove(); else e.remove(); } };
  const ding = (i: number) => instrument(`note:xylo:${SCALE[i % 12]}`);

  // ── 시계 ──
  interface Clock { e: HTMLElement; h: number; hand: SVGGElement; keys: HTMLButtonElement[]; drag: boolean; to: (n: number, ms?: number) => Promise<void>; lit: (n: number, on?: boolean) => void }
  const clock = (x: number, w: number, h: number, up = 0): Clock => {
    const k = w / 400, e = el(`<svg viewBox="0 -40 400 460" role="img" aria-label="시계">${alarmBody()}<g class="cfn">${Array.from({ length: 12 }, (_, i) => { const [a, b] = XY(i + 1, 124); return `<text x="${a.toFixed(1)}" y="${b.toFixed(1)}" data-h="${i + 1}">${i + 1}</text>`; }).join("")}</g><g class="cfh">${SHORT}</g><circle cx="200" cy="200" r="13" fill="#4b2a6b"/></svg>`, x, G() - 455 * k - up, w, "cfclock"); pop(e);
    const hand = e.querySelector<SVGGElement>(".cfh")!, turn = (ms: number) => { hand.style.transition = ms ? `transform ${fast() ? 1 : ms}ms ease-in-out` : "none"; hand.style.transform = `rotate(${c.h * 30}deg)`; e.dataset.h = String(((c.h % 12) + 12) % 12 || 12); };
    const c: Clock = { e, h, hand, keys: [], drag: false, lit: (n, v = true) => { e.querySelector(`[data-h="${n}"]`)!.classList.toggle("lit", v); }, to: async (n, ms = 700) => { const d = (((n - c.h) % 12) + 12) % 12; c.h += d; void hand.getBoundingClientRect(); turn(ms); await wait(ms + 60); } };
    turn(0);
    for (let i = 1; i <= 12; i++) { const [a, b] = XY(i, 121), t = document.createElement("button"), s = 78 * k; t.className = "cfk"; t.dataset.n = String(i); t.setAttribute("aria-label", String(i)); Object.assign(t.style, { left: a * k - s / 2 + "px", top: (b + 40) * k - s / 2 + "px", width: s + "px", height: s + "px" }); e.append(t); c.keys.push(t); }
    // 바늘 끌기: 놓은 자리에서 가까운 숫자를 누른 것과 같아요
    e.addEventListener("pointerdown", (v) => {
      if (!c.drag) return; const q = e.querySelector("circle")!.getBoundingClientRect(), x0 = v.clientX, y0 = v.clientY; let moved = false;
      const mv = (m: PointerEvent) => { if (!moved && Math.hypot(m.clientX - x0, m.clientY - y0) < 14) return; moved = true; c.h = ((Math.atan2(m.clientX - q.left - q.width / 2, -(m.clientY - q.top - q.height / 2)) * 6) / Math.PI + 12) % 12; turn(0); };
      const end = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", end); removeEventListener("pointercancel", end); if (!moved || !c.drag) return; const n = Math.round(c.h) % 12 || 12; c.h = n; turn(0); setTimeout(() => c.keys[n - 1].dispatchEvent(new CustomEvent("cfpick")), 0); };
      addEventListener("pointermove", mv); addEventListener("pointerup", end); addEventListener("pointercancel", end);
    });
    return c;
  };
  /** 하나를 누를 때까지 기다려요. 오래 쉬면 말을 다시 해 주고, help 가 있으면 손가락으로 알려 줘요 */
  const tap = async (L: HTMLElement[], t: string, help?: HTMLElement | null) => {
    let fin: HTMLElement | null = null, z = 0; const E = new AbortController(), point = () => { if (!help || fin) return; fin = document.createElement("span"); fin.className = "cff"; fin.innerHTML = emojify("👆"); help.append(fin); };
    if (help) z = window.setTimeout(point, 1500); const rep = window.setInterval(() => { if (!fast()) { say(t); point(); } }, 12000);
    try { return await hold<HTMLElement>((ok) => L.forEach((e) => ["click", "cfpick"].forEach((k) => e.addEventListener(k, () => ok(e), { signal: E.signal })))); } finally { E.abort(); clearTimeout(z); clearInterval(rep); (fin as HTMLElement | null)?.remove(); hush(); }
  };
  const key = (t: string, x: number, y: number, w: number, c = "", lab = "") => { const b = document.createElement("button"); b.className = "cfo " + c; b.innerHTML = emojify(t); if (lab) b.setAttribute("aria-label", lab); Object.assign(b.style, { left: x - w / 2 + "px", top: y + "px", width: w + "px" }); box.append(b); pop(b); return b; };
  const turnTo = async (c: Clock, n: number, t: string, help: boolean) => {
    let miss = 0; c.drag = true; root.dataset.ans = String(n);
    for (;;) { const b = await tap(c.keys, t, help || miss > 1 ? c.keys[n - 1] : null), v = Number(b.dataset.n); await c.to(v); if (v === n) { c.drag = false; c.lit(n); sfx("ok"); puff(c.e); return; } miss++; sfx("no"); shake(c.e); await talk(cfFind(n)); }
  };
  /** 큰 시계의 너비와 자리(opt: 오른쪽에 보기 칸을 남겨요) */
  const big = (opt = 0) => { const r = W - L() - 16, w = Math.min((H - 86) * (400 / 460), r - opt); return { w, x: L() + (r - opt) / 2, r: L() + r - opt / 2 + 4 }; };

  // ── 1 이야기 ──
  const story = async () => {
    clear(0, "town"); const w = Math.min(430, W * 0.42), x = W * 0.47, k = w / 400, kid = who(FR.littlePoint, W * 0.13, KID * FR.littlePoint.h, "hop"), c = clock(x, w, 12); say0(14, G() - KID * 0.68 - 18, W * 0.24);
    kid.animate?.([{ translate: "-300px 0" }, { translate: "0 0" }], { duration: fast() ? 1 : 1300 }); await wait(1300); kid.classList.remove("hop"); await talk(CF.wait);
    const hx = x + w * 0.5 + 62, hw = 80 * k, home = { left: x - hw / 2, top: G() - 455 * k + 135 * k }, h = key(`<svg viewBox="160 95 80 125">${SHORT}</svg>`, 0, 0, hw, "cfdrop", "떨어진 바늘");
    Object.assign(h.style, { left: home.left + "px", top: home.top + "px" }); c.hand.innerHTML = ""; sfx("no"); shake(c.e); face(kid, FR.littleWow, KID);
    const to = { left: hx - hw / 2 + "px", top: G() - 125 * k + "px" }; h.animate?.([{ left: home.left + "px", top: home.top + "px", rotate: "0deg" }, { left: to.left, top: to.top, rotate: "470deg" }], { duration: 900, easing: "ease-in" }); Object.assign(h.style, to, { rotate: "110deg" });
    const n = who(NU.left, W - 120, 250); n.animate?.([{ translate: "340px 0" }, { translate: "0 0" }], { duration: 800, easing: "ease-out" }); say0(Math.min(x + w / 2 - 10, W - 300), G() - 262, W - Math.min(x + w / 2 - 10, W - 300) - 14);
    await talk(CF.drop); await tap([h], CF.drop, h); sfx("sparkle"); face(n, NU.joy, 250);
    h.animate?.([{ left: to.left, top: to.top, rotate: "110deg" }, { left: home.left + "px", top: home.top + "px", rotate: "0deg" }], { duration: fast() ? 1 : 700, easing: "ease-in-out" }); Object.assign(h.style, { left: home.left + "px", top: home.top + "px", rotate: "0deg" }); await wait(720); h.remove(); c.hand.innerHTML = SHORT; sfx("ok"); puff(c.e, 1.1); face(kid, FR.littleYay, KID); await wait(900); scene(learn);
  };
  // ── 2 배우기 ──
  const learn = async () => {
    star(0, NU.show); [CF.twelve, CF.top, CF.bottom, CF.short].forEach((t) => warmVoice(t, "ko")); await talk(CF.hi); await wait(200);
    let n = desk(0); const b = big(), c = clock(b.x, b.w, 12), blink = () => c.hand.firstElementChild?.animate?.([{ opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }], { duration: 500, iterations: 3 });
    await talk(CF.twelve); for (let i = 1; i <= 12; i++) { c.lit(i); ding(i - 1); await wait(260); c.lit(i, false); }
    c.lit(12); await talk(CF.top); c.lit(12, false); c.lit(6); await talk(CF.bottom); c.lit(6, false); await wait(200);
    blink(); await talk(CF.short); for (const [h, t] of [[1, CF.one], [2, CF.two]] as const) { await c.to(h, 1000); c.lit(h); ding(h - 1); await talk(t); c.lit(h, false); await wait(200); }
    await c.to(3, 1000); face(n, NU.listen, 230); await talk(CF.which); root.dataset.ans = "3";
    for (;;) { const k = await tap(c.keys, CF.which, c.keys[2]); if (k.dataset.n === "3") break; sfx("no"); shake(c.e); await talk(cfFind(3)); }
    c.lit(3); sfx("ok"); face(n, NU.joy, 230); await talk(CF.three); await wait(500);
    face(n, NU.show, 230); await c.to(3.4, 1100); blink(); await talk(CF.past); await wait(400);
    n = desk(0, NU.look); const r = W - L() - 16, w = Math.min((H - 190) * (400 / 460), r / 2 - 6), xa = L() + r / 4, xb = L() + (r * 3) / 4, tag = (t: string, x: number, k: string) => pop(el(t, x, G() - 84, 190, "cft " + k)), A = clock(xa, w, 7, 92); A.lit(7);
    await talk(CF.two2); tag("7시", xa, "a"); ding(0); await talk(CF.seven); const B = clock(xb, w, 7, 92); await B.to(7.4, 900); B.lit(7); tag("7시쯤", xb, "b"); ding(2); await talk(CF.near); await wait(700);
    star(0, NU.joy); party(20); await talk(CF.sum); tell(CF.again); const y = H * 0.66, x = Math.min(W * 0.57 + 230, W - 190), go = key("같이 하기 ›", x + 40, y, 260, "go"), re2 = key("🔄", x - 148, y, 92, "re", "한 번 더 보기"); say(CF.again);
    const k = await tap([go, re2], CF.again); sfx("tap"); scene(k === re2 ? learn : together);
  };
  // ── 3 같이 하기 ──
  const together = async () => { for (const [n, from, t] of TOGETHER) { const u = desk(1, NU.show), b = big(), c = clock(b.x, b.w, from); await talk(t); await turnTo(c, n, t, true); face(u, NU.joy, 230); await talk(cfMade(n)); await wait(500); } scene(alone); };
  // ── 4 혼자 하기: 친구들이 물어보러 와요 ──
  const alone = async () => {
    const V: [Friend, Friend][] = [[FR.puThink, FR.puJump], [FR.appleThink, FR.appleJump], [FR.littleWow, FR.littleYay]]; let i = 0;
    for (const s of SOLO[o.again ? 1 : 0]) {
      if (!i) { star(2, NU.joy); await talk(CF.self); } const [ask, yay] = V[i++];
      const u = desk(2, ask, KID * ask.h), h = s[1];
      if (s[0] === "turn") { const b = big(), c = clock(b.x, b.w, 6), t = cfSet(h); await talk(t); await turnTo(c, h, t, false); await talk(CF.ok); await talk(cfMade(h)); }
      else {
        const b = big(Math.min(250, W * 0.24)), c = clock(b.x, b.w, h + (s[2] ? 0.4 : 0)), t = s[2] ? CF.read2 : CF.read, z = (n: number) => `${n}시${s[2] ? "쯤" : ""}`; await talk(t); root.dataset.ans = String(h);
        const gap = (G() - 90) / 3, K = s[3].map((n, j) => { const q = key(z(n), b.r, 84 + gap * j, Math.min(240, W * 0.225), "pick c" + j); q.style.height = gap - 18 + "px"; q.dataset.n = String(n); return q; });
        for (let miss = 0; ; miss++) { const q = await tap(K, t, miss > 1 ? K[s[3].indexOf(h)] : null); if (q.dataset.n === String(h)) { q.classList.add("ok"); sfx("ok"); puff(q); break; } q.classList.add("no"); sfx("no"); shake(q); await talk(CF.look); c.lit(h); puff(c.e, 1.04); await talk(cfAt(h)); c.lit(h, false); }
        c.lit(h); await talk(CF.ok);
      }
      await wait(400); box.querySelectorAll(".cfclock,.cfo").forEach((e) => e.remove()); u.remove(); const big2 = H * 0.66; say0(W * 0.57, H * 0.5, Math.min(360, W * 0.38), "r"); pop(who(yay, W * 0.34, big2)); party(); sfx("sparkle"); await talk(CF.thanks); await wait(350);
    }
    scene(finish);
  };
  // ── 5 선물 ──
  let gain: Gain | undefined, got = false;
  const finish = async () => {
    clear(4, "town"); party(50); const s = Math.min(1, W / 960) * 225; say0(W / 2 - 230, H * 0.3, 460, "c");
    const P = ([[NU.joy, 0.085, 0.84], [FR.puJump, 0.245], [FR.appleJump, 0.735], [FR.littleYay, 0.84], [FR.bigJump, 0.93]] as [Friend, number, number?][]).map(([f, x, h]) => who(f, W * x, s * (h ?? f.h))); P.forEach((e, i) => pop(e, i * 90));
    await talk(CF.did); const b = key(`<img src="art/clock/gift.webp" alt="">`, W / 2, H - 290, 230, "cfgift", "선물 상자"); await talk(CF.gift); await tap([b], CF.gift, b); sfx("fanfare"); if (!got) { got = true; gain = o.end(); } party(40); b.remove();
    bub.classList.remove("on"); line = CF.did; pop(el(`<b>⭐</b>${gain ? `<p>💰 +${gain.pt}P</p>${gain.lines.map((l) => `<small>${l}</small>`).join("")}` : "<p>참 잘했어요!</p>"}`, W / 2, H * 0.14, Math.min(420, W * 0.44), "cfgain"));
    const nx = key("다음 배우기 ›", W / 2, H - 226, 270, "go"), qz = key("⏰ 시계 퀴즈", W / 2, H - 116, 270, "re"); const k = await tap([nx, qz], CF.did); off(); sfx("tap"); (k === qz ? o.quiz : o.next)();
  };
  scene(story);
}
