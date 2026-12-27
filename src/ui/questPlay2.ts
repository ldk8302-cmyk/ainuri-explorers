/**
 * 🌋⭐ 88 · 89단계: 용암 섬 · 별빛 섬 놀이 — 저울 · 열 개씩 묶기 · 실험 · 영어 대화 · 그림자 · 단서 · 똑같이 나누기 · 암호 자물쇠 · 조각 그림
 * questPlay.ts 와 같은 방법: 놀이마다 처음 상태(init2) · 모습(view2) · 눌렀을 때(act2)
 */
import type { Step } from "../data/questKit";
import { sh } from "../core/util";
import { say } from "../core/speech";
import { sfx } from "../core/sound";
import type { Api } from "./questPlay";

export type Play2 = Extract<Step, { k: "scale" | "tens" | "test" | "talk" | "shadow" | "clue" | "share" | "dial" | "jig" }>;
export const PLAYS2 = ["scale", "tens", "test", "talk", "shadow", "clue", "share", "dial", "jig"];
export const isPlay2 = (s: Step): s is Play2 => PLAYS2.includes(s.k);
const HOWMANY = "자루는 열씩, 낱개는 하나씩! 모두 몇 개일까요?";
const RES = { water: ["둥실! 물에 떴어요.", "꼬르륵! 물에 가라앉았어요."], magnet: ["찰싹! 자석에 붙었어요.", "자석에 붙지 않았어요."] };
const ASK = { water: ["⛵ 떠요", "⬇️ 가라앉아요"], magnet: ["🧲 붙어요", "🙅 안 붙어요"] };
/** 놀이가 스스로 하는 말(녹음 목록 확인용) */
export const PLAY2_SAY = [HOWMANY, ...RES.water, ...RES.magnet];
/** 지금 놀이에서 질문 다음에 읽어 줄 말 */
export const nowSay = (s: Play2, g: any): [string, string] | null =>
  s.k === "test" && s.items[g.i] ? [s.items[g.i].say, "ko-KR"] : s.k === "clue" && s.todo[g.i] ? [s.todo[g.i].say, "ko-KR"] : s.k === "dial" && s.todo[g.i] ? [s.todo[g.i].say, "ko-KR"] : s.k === "talk" && s.todo[g.i] ? [s.todo[g.i].en, "en-US"] : null;

const mixUp = (n: number) => { let l = sh([...Array(n).keys()]); while (l.some((x, i) => x === i)) l = sh(l); /* 조각마다 모두 제자리가 아니에요 */ return l; };
export function init2(s: Play2): any {
  switch (s.k) {
    case "scale": return { i: 0, put: 0, bad: 0, ok: false };
    case "tens": { const back = (s.n % 10) * 10 + Math.floor(s.n / 10); return { n: 0, bad: -1, ok: -1, opts: sh([s.n, back === s.n || !back ? s.n + 1 : back, s.n - 10]) }; }
    case "test": return { i: 0, res: 0, hit: 0 };
    case "talk": return { i: 0, bad: -1, ok: -1, o: s.todo.map((t) => sh(t.opts.map((_, i) => i))) };
    case "shadow": return { i: 0, d: s.todo[0] === 3 ? 2 : 3, bad: 0, ok: false };
    case "clue": return { i: 0, out: [] as string[], bad: "", ok: false };
    case "share": return { put: s.to.map(() => 0), bad: 0, ok: false };
    case "dial": return { i: 0, a: 0, b: 0, bad: 0, ok: false };
    case "jig": return { l: mixUp(s.w * s.h), sel: -1, ok: false };
  }
}

const btn = (arg: string, cls: string, inner: string, name: string, more = "") => `<button class="${cls}" data-act="q" data-arg="${arg}" aria-label="${name}" ${more}>${inner}</button>`;
export const WEIGHT = '<svg class="qweight" viewBox="0 0 100 100" aria-hidden="true"><path d="M38 30a12 12 0 1 1 24 0" fill="none" stroke="#5a4a3a" stroke-width="8"/><path d="M26 32h48l14 52a8 8 0 0 1-8 10H20a8 8 0 0 1-8-10z" fill="#c98f3d" stroke="#5a4a3a" stroke-width="5" stroke-linejoin="round"/><path d="M34 42h12l-6 36H26z" fill="#fff" opacity=".28"/></svg>';
/** 그림자 크기: 손전등이 가까울수록(1) 커져요 */
export const shadowSize = (d: number) => 1.12 - d * 0.16;

export function view2(s: Play2, g: any, a: Api): string {
  switch (s.k) {
    case "scale": { const t = s.todo[Math.min(g.i, s.todo.length - 1)], tip = Math.max(-3, Math.min(3, g.put - t.n)) * 4;
      return `<div class="qwork qsc"><div class="qbal ${g.bad ? "miss" : ""} ${g.ok ? "ok" : ""}" role="img" aria-label="${tip ? "기울어진 저울" : "똑같은 저울"}" style="--t:${tip}deg"><i class="post"></i><i class="foot"></i><div class="beam"><span class="pan l"><b>${a.pic(t.pic)}</b></span><span class="pan r"><b class="ws n${g.put}">${WEIGHT.repeat(g.put)}</b></span></div></div>
        <div class="qrow">${btn("m", "qpm", "➖", "추 하나 빼기", g.put && !g.ok ? "" : "disabled")}<b class="qcnt">추 ${g.put}개</b>${btn("p", "qpm", "➕", "추 하나 올리기", g.put < 9 && !g.ok ? "" : "disabled")}</div>${btn("ok", "pri big qok", "✅ 똑같아요!", "똑같아요", g.put && !g.ok ? "" : "disabled")}</div>`; }
    case "tens": { const bags = Math.floor(g.n / 10), one = g.n % 10, left = s.n - g.n;
      return `<div class="qwork qtn"><div class="qbags">${Array.from({ length: Math.floor(s.n / 10) }, (_, i) => `<span class="${i < bags ? "in" : ""}">${i < bags ? a.pic(s.bag) + "<b>10</b>" : ""}</span>`).join("")}</div>
        ${left ? `<div class="qten">${Array.from({ length: 10 }, (_, i) => `<span>${i < one ? a.pic(s.pic) : ""}</span>`).join("")}</div>${btn("g", "qheap", `${a.pic(s.pic).repeat(Math.min(left, 14))}`, "하나 담기")}` : `<div class="qten">${Array.from({ length: one }, () => `<span>${a.pic(s.pic)}</span>`).join("")}</div><div class="qopts">${g.opts.map((n: number, i: number) => btn("o:" + i, `qopt ${g.bad === i ? "miss" : ""} ${g.ok === i ? "good" : ""}`, `<b class="num">${n}</b>`, String(n))).join("")}</div>`}</div>`; }
    case "test": { const t = s.items[Math.min(g.i, s.items.length - 1)], r = g.res ? (t.y ? "yes" : "no") : "";
      return `<div class="qwork qts"><div class="qlab ${s.mode} ${r}">${s.mode === "magnet" ? `<span class="mag">${a.pic("magnet")}</span>` : `<i class="wat"></i>`}<span class="it">${a.pic(t.pic)}</span></div><div class="qrow">${ASK[s.mode].map((x, i) => btn("a:" + i, `pri big qans ${g.res === i + 1 ? "sel" : ""}`, x, x.replace(/^\S+ /, ""), g.res ? "disabled" : "")).join("")}</div><span class="qdots2">${s.items.map((_, i) => `<i class="${i < g.i || (i === g.i && g.res) ? "on" : ""}"></i>`).join("")}</span></div>`; }
    case "talk": { const j = Math.min(g.i, s.todo.length - 1), t = s.todo[j];
      return `<div class="qwork qtk"><div class="qpal">${a.pic(s.who)}${btn("en", "qbub", `<b>${t.en}</b><em>🔊</em>`, "다시 듣기")}</div><div class="qopts wide">${g.o[j].map((x: number, i: number) => btn("o:" + i, `qopt tx ${g.bad === i ? "miss" : ""} ${g.ok === i ? "good" : ""}`, `<span class="en">${t.opts[x][0]}</span><small>${t.opts[x][1]}</small>`, t.opts[x][1])).join("")}</div></div>`; }
    case "shadow": { const want = shadowSize(s.todo[Math.min(g.i, s.todo.length - 1)]), now = shadowSize(g.d);
      return `<div class="qwork qsh"><div class="qwall ${g.bad ? "miss" : ""} ${g.ok ? "ok" : ""}"><span class="want" style="--z:${want}">${a.pic(s.pic)}</span><span class="now" style="--z:${now}">${a.pic(s.pic)}</span></div><div class="qtorch"><span class="obj">${a.pic(s.pic)}</span><i class="ray" style="left:${10 + g.d * 14}%"></i><span class="lamp" style="left:${10 + g.d * 14}%">🔦</span></div>
        <div class="qrow">${btn("n", "qpm", "⬅️", "손전등 가까이", g.d > 1 && !g.ok ? "" : "disabled")}${btn("ok", "pri big qok", "✅ 똑같아요!", "똑같아요", g.ok ? "disabled" : "")}${btn("f", "qpm", "➡️", "손전등 멀리", g.d < 5 && !g.ok ? "" : "disabled")}</div></div>`; }
    case "clue": { const t = s.todo[Math.min(g.i, s.todo.length - 1)];
      return `<div class="qwork qcl"><button class="qgoal" data-act="q" data-arg="say"><i>🔎</i><b>${t.say}</b></button><div class="qsus n${s.who.length}">${s.who.map((w) => btn("w:" + s.who.indexOf(w), `${g.out.includes(w) ? "gone" : ""} ${g.bad === w ? "miss" : ""} ${g.ok && !g.out.includes(w) ? "good" : ""}`, a.pic(w) + (g.out.includes(w) ? "<em>✕</em>" : ""), a.label(w), g.out.includes(w) ? "disabled" : "")).join("")}</div></div>`; }
    case "share": { const left = s.n - g.put.reduce((x: number, y: number) => x + y, 0);
      return `<div class="qwork qhr"><div class="qpile">${a.pic(s.pic).repeat(left) || `<b>다 나눴어요!</b>`}</div><div class="qfr n${s.to.length}">${s.to.map((w, i) => btn("t:" + i, `${g.bad ? "miss" : ""} ${g.ok ? "good" : ""}`, `<span class="who">${a.pic(w, g.ok ? "joy" : "")}</span><span class="got">${a.pic(s.pic).repeat(g.put[i])}</span>`, `${a.label(w)}에게 하나 주기`)).join("")}</div>${left ? "" : `<div class="qrow">${btn("re", "ghost qre", "↩ 다시 나누기", "다시 나누기", g.ok ? "disabled" : "")}${btn("ok", "pri big qok", "✅ 똑같아요!", "똑같아요", g.ok ? "disabled" : "")}</div>`}</div>`; }
    case "dial": { const t = s.todo[Math.min(g.i, s.todo.length - 1)], w = (k: string, v: number, n: string) => `<div class="wh">${btn(k + ":1", "", "▲", n + " 올리기")}<b>${v}</b>${btn(k + ":-1", "", "▼", n + " 내리기")}</div>`;
      return `<div class="qwork qdl"><button class="qgoal" data-act="q" data-arg="say"><b>${t.say}</b></button><div class="qlock ${g.bad ? "miss" : ""} ${g.ok ? "ok" : ""}"><i class="arch"></i><div>${w("a", g.a, "십의 자리")}${w("b", g.b, "일의 자리")}</div></div>${btn("ok", "pri big qok", "🔓 열기", "열기", g.ok ? "disabled" : "")}</div>`; }
    case "jig": return `<div class="qwork qjg">${s.full && !g.ok ? `<span class="qjsee">${a.pic(s.pic)}</span>` : ""}<div class="qjig ${s.full ? "full" : ""} ${g.ok ? "ok" : ""}" style="--w:${s.w};--h:${s.h}">${g.l.map((x: number, i: number) => btn("j:" + i, `${g.sel === i ? "sel" : ""} ${x === i ? "fit" : ""}`, `<span style="left:${-(x % s.w) * 100}%;top:${-Math.floor(x / s.w) * 100}%">${a.pic(s.pic)}</span>`, `조각 ${i + 1}`)).join("")}</div></div>`;
  }
}

export function act2(s: Play2, g: any, k: string, n: number, a: Api) {
  const no = (t: string, back: () => void) => { sfx("no"); a.tip("💡 " + t); a.redraw(); say(t); a.later(() => { back(); a.redraw(); }, 700); };
  /** 하나를 마쳤어요: 말하고 다음 것으로(끝이면 놀이 끝) */
  const step = (len: number, reset: object, t: string, ms = 1300) => { sfx("sparkle"); a.tip(t); a.redraw(); if (t) say(t); (t || s.k === "talk" ? a.said : a.later)(() => { if (g.i + 1 >= len) return a.done(s.done); g.i++; Object.assign(g, { ok: false }, reset); a.tip(""); a.redraw(); const w = nowSay(s, g); if (w) say(w[0], w[1] as "ko-KR"); }, ms); };
  switch (s.k) {
    case "scale": {
      const t = s.todo[g.i]; if (!t || g.ok || g.bad) return;
      if (k === "p" && g.put < 9) { g.put++; sfx("pop"); a.tip(""); return a.redraw(); }
      if (k === "m" && g.put) { g.put--; sfx("tap"); a.tip(""); return a.redraw(); }
      if (k !== "ok" || !g.put) return;
      if (g.put !== t.n) { g.bad = 1; return no(s.hint, () => { g.bad = 0; }); }
      g.ok = true; return step(s.todo.length, { put: 0 }, t.say, 3200);
    }
    case "tens": {
      if (k === "g" && g.n < s.n) { g.n++; sfx(g.n % 10 ? "pop" : "sparkle"); a.tip(""); a.redraw(); if (g.n === s.n) say(HOWMANY); return; }
      if (k !== "o" || g.n < s.n || g.bad >= 0 || g.ok >= 0) return;
      if (g.opts[n] !== s.n) { g.bad = n; return no(s.hint, () => { g.bad = -1; }); }
      g.ok = n; sfx("sparkle"); a.tip(""); a.redraw(); return a.later(() => a.done(s.done), 900);
    }
    case "test": {
      const t = s.items[g.i]; if (!t || k !== "a" || g.res) return;
      g.res = n + 1; if ((n === 0) === t.y) g.hit++; else a.miss?.(); return step(s.items.length, { res: 0 }, RES[s.mode][t.y ? 0 : 1], 2600);
    }
    case "talk": {
      const t = s.todo[g.i]; if (!t || g.ok >= 0 || g.bad >= 0) return;
      if (k === "en") return say(t.en, "en-US"); if (k !== "o") return;
      if (g.o[g.i][n] !== 0) { g.bad = n; return no(t.ko, () => { g.bad = -1; }); }
      g.ok = n; step(s.todo.length, { ok: -1, bad: -1 }, "", 2200); return say(t.opts[0][0], "en-US");
    }
    case "shadow": {
      if (g.ok || g.bad || g.i >= s.todo.length) return;
      if (k === "n" && g.d > 1) { g.d--; sfx("tap"); a.tip(""); return a.redraw(); }
      if (k === "f" && g.d < 5) { g.d++; sfx("tap"); a.tip(""); return a.redraw(); }
      if (k !== "ok") return;
      if (g.d !== s.todo[g.i]) { g.bad = 1; return no(s.hint, () => { g.bad = 0; }); }
      g.ok = true; return step(s.todo.length, {}, "");
    }
    case "clue": {
      const t = s.todo[g.i], w = s.who[n]; if (!t || k !== "w" || g.ok || g.bad || g.out.includes(w)) return;
      if (!t.out.includes(w)) { g.bad = w; return no(s.hint, () => { g.bad = ""; }); }
      g.out.push(w); sfx("pop"); a.tip(""); if (!t.out.every((x) => g.out.includes(x))) return a.redraw();
      g.ok = g.i + 1 >= s.todo.length; return step(s.todo.length, {}, "");
    }
    case "share": {
      if (g.ok || g.bad) return; const left = s.n - g.put.reduce((x: number, y: number) => x + y, 0);
      if (k === "t" && left) { g.put[n]++; sfx("pop"); a.tip(""); return a.redraw(); }
      if (k === "re") { g.put = s.to.map(() => 0); sfx("tap"); a.tip(""); return a.redraw(); }
      if (k !== "ok" || left) return;
      if (new Set(g.put).size > 1) { g.bad = 1; return no(s.hint, () => { g.bad = 0; }); }
      g.ok = true; sfx("sparkle"); a.tip(""); a.redraw(); return a.later(() => a.done(s.done), 900);
    }
    case "dial": {
      const t = s.todo[g.i]; if (!t || g.ok || g.bad) return;
      if (k === "a" || k === "b") { g[k] = (g[k] + n + 10) % 10; sfx("tap"); a.tip(""); return a.redraw(); }
      if (k !== "ok") return;
      if (g.a * 10 + g.b !== t.n) { g.bad = 1; return no(s.hint, () => { g.bad = 0; }); }
      g.ok = true; return step(s.todo.length, { a: 0, b: 0 }, "");
    }
    case "jig": {
      if (k !== "j" || g.ok) return;
      if (g.sel < 0) { g.sel = n; sfx("tap"); return a.redraw(); }
      if (g.sel !== n) { [g.l[g.sel], g.l[n]] = [g.l[n], g.l[g.sel]]; sfx(g.l[n] === n || g.l[g.sel] === g.sel ? "sparkle" : "pop"); }
      g.sel = -1; g.ok = g.l.every((x: number, i: number) => x === i); a.redraw();
      if (g.ok) a.later(() => a.done(s.done), 1000);
    }
  }
}
