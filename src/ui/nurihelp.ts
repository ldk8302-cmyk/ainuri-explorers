/** 🐲 83단계: 누리 자리(얼굴 = 힌트 버튼 · 말풍선 · 그림 힌트) — 무엇을 보여 줄지는 src/quiz/nurihint.ts 가 골라요 */
import type { Show } from "../quiz/nurihint";
import { COUNT, HELP } from "../game/nurisay";
import { NURI, say } from "../core/speech";

const B = import.meta.env.BASE_URL + "art/quest/farm/";
export type Mood = "" | "joy" | "look" | "listen";
const face = (m: Mood) => `${B}nuri${m ? "-" + m : ""}.webp`;

/** 도움 종류마다 누리가 하는 짧은 말 */
export const lineOf = (v: Show): string => v.k === "dots" ? (v.op === "+" ? HELP.plus : v.op === "-" ? HELP.minus : HELP.miss) : HELP[v.k];

// ── 그림 ──
const bead = (c: string, t: number | string = "", d = 0) => `<i class="hb ${c}" style="--d:${d.toFixed(2)}s">${t}</i>`;
const rows = (l: string[]) => `<span class="hbs">${l.join("")}</span>`;
const many = <T,>(n: number, f: (i: number) => T) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
/** 십 막대 t개와 낱개 o개(xt · xo: 뒤에서 지울 개수) */
const tens = (t: number, o: number, c: string, xt = 0, xo = 0) => `<span class="hten">${many(t, (i) => `<i class="hr ${c} ${i >= t - xt ? "x" : ""}"></i>`).join("")}<span class="ho">${many(o, (i) => `<i class="h1 ${c} ${i >= o - xo ? "x" : ""}"></i>`).join("")}</span></span>`;
function pic(v: Show): string {
  switch (v.k) {
    case "dots": {
      const { a, b, op } = v;
      if (op === "+") return rows([...many(a, (i) => bead("a", i === a - 1 ? a : "")), ...many(b, (i) => bead("b", i === b - 1 ? "?" : a + i + 1, 0.5 + i * 0.45))]);
      if (op === "-") return rows(many(a, (i) => bead(i >= a - b ? "a x" : "a", "", 0.5 + (a - 1 - i) * 0.4)));
      return rows([...many(a, (i) => bead("a", i === a - 1 ? a : "")), ...many(b, (i) => bead("o", "", 0.4 + i * 0.25))]);
    }
    case "tens": {
      const { a, b, op } = v, t = (x: number) => Math.floor(x / 10), o = (x: number) => x % 10;
      if (op === "-") { const br = o(a) < o(b) ? 1 : 0; return tens(t(a) - br, o(a) + br * 10, "a", t(b), o(b)); } // 낱개가 모자라면 막대 하나를 낱개 10개로 풀어요
      return tens(t(a), o(a), "a") + (op ? `<b class="hpl">+</b>${tens(t(b), o(b), "b")}` : "");
    }
    case "hop": { const c = v.xs.length > 3 && v.xs[v.xs.length - 1] === null ? v.xs.length - 3 : 0; // 말풍선에는 빈칸 앞 두 수만(한 줄)
      return `<span class="hhop">${v.xs.slice(c).map((x, i) => `${i ? `<em style="--d:${(0.3 + i * 0.35).toFixed(2)}s">${v.by[i - 1 + c]}</em>` : ""}<b class="${x === null ? "q" : ""}">${x ?? "?"}</b>`).join("")}</span>`; }
    case "size": { const top = Math.max(...v.ns); return `<span class="hsize">${v.ns.map((n, i) => `<span><b>${n}</b><u><i style="--w:${Math.max(4, Math.round((n / top) * 100))}%;--d:${0.2 + i * 0.3}s"></i></u></span>`).join("")}</span>`; }
    case "digit": { // 맨 앞에서부터 처음으로 달라지는 자리를 크게
      const s = v.ns.map(String); let k = 0; while (k < s[0].length - 1 && s.every((x) => x[k] === s[0][k])) k++;
      return `<span class="hdig">${s.map((x) => `<b>${[...x].map((c, i) => `<i class="${i === k ? "on" : ""}">${c}</i>`).join("")}</b>`).join("")}</span>`;
    }
    case "syl": return `<span class="hsyl">${v.s.map((c, i) => `<b style="--d:${i * 0.6}s"><i>👏</i>${c}</b>`).join("")}</span>`;
    case "first": return `<span class="hfirst"><b>${v.t}</b><i></i><i></i><i></i></span>`;
    case "hear": return `<span class="hwave">${many(9, (i) => `<i style="--d:${(i * 0.11).toFixed(2)}s"></i>`).join("")}</span>`;
    default: return "";
  }
}

/** 누리 자리: 얼굴을 누르면 힌트 */
export function nuriBar(o: { msg: string; show: Show | null; mood: Mood; ok: boolean; hints: number; more: number }) {
  const v = o.show ? pic(o.show) : "";
  return `<div class="tbar nhelp ${v ? "big" : ""}">
    <button class="hintb" data-act="hint" ${o.ok ? "" : 'disabled aria-disabled="true"'} aria-label="누리 힌트 ${o.hints}번 남음"><img src="${face(o.mood)}" alt=""><small>💡${o.hints}${o.more ? ` +${o.more}` : ""}</small></button>
    ${o.msg || v ? `<div class="tbub"><span class="tmsg">${o.msg}</span>${v ? `<div class="hpic h-${o.show!.k}" aria-hidden="true">${v}</div>` : ""}</div>` : ""}</div>`;
}

// ── 문제 그림에서 반짝이기 ──
const plate = () => document.querySelector<HTMLElement>(".card.play .plate");
const hrefOf = (e: Element) => e.getAttribute("src") || e.getAttribute("href") || e.getAttribute("xlink:href") || "";
/** 셀 수 있는 그림: 정확히 n개인 무리(n이 0이면 가장 많은 무리) */
export function countables(n: number): Element[] {
  const p = plate(); if (!p) return [];
  const seen = (e: Element) => { const r = e.getBoundingClientRect(); return r.width > 7 && r.height > 7 && Number(getComputedStyle(e).opacity) > 0.6; };
  const pools = [[...p.querySelectorAll("img.emo")], [...p.querySelectorAll("svg image")]];
  const dots = [...p.querySelectorAll("svg circle")].filter((c) => { const f = c.getAttribute("fill"); return f && f !== "none" && !/^#?(fff|ffffff|white)$/i.test(f); });
  const by = (l: Element[], f: (e: Element) => string) => { const m = new Map<string, Element[]>(); l.forEach((e) => m.set(f(e), [...(m.get(f(e)) || []), e])); return [...m.values()]; };
  const groups: Element[][] = [];
  for (const l of pools) { const v = l.filter(seen); groups.push(...by(v, hrefOf).sort((a, b) => b.length - a.length)); if (n) groups.push(v); }
  for (const l of by(dots.filter(seen), (e) => e.getAttribute("r") || "")) { groups.push(...by(l, (e) => e.getAttribute("fill") || "")); if (n) groups.push(l); }
  const g = n ? groups.find((x) => x.length === n) : groups.filter((x) => x.length > 1 && x.length < 20)[0];
  if (!g) return [];
  const at = (e: Element) => e.getBoundingClientRect(), h = at(g[0]).height * 0.6; // 위에서 아래로, 왼쪽에서 오른쪽으로
  return [...g].sort((a, b) => { const x = at(a), y = at(b); return Math.abs(x.top - y.top) > h ? x.top - y.top : x.left - y.left; });
}
/** 가로 화면처럼 낮은 곳에서는 반짝이는 곳이 보이도록 올려 줘요 */
const see = (e: Element | null) => { try { if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: "start", behavior: "smooth" }); } catch { /* */ } };
let seq = 0;
/** 하던 도움을 멈춰요(다음 문제 · 보기를 골랐을 때) */
export const stopHelp = () => { seq++; };
/** 하나씩 반짝이며 함께 세기 — 마지막 하나는 아이가 말해요 */
export function countWith(n: number, en: boolean) {
  const g = countables(n), me = ++seq, out = document.querySelector(".nhelp .tmsg");
  if (!g.length) return;
  see(plate()); g.forEach((e) => e.classList.add("hdim"));
  const EN = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const step = (i: number) => {
    if (me !== seq || !g[0].isConnected) return;
    const last = i === g.length - 1;
    g[i]?.classList.remove("hdim"); g[i]?.classList.add("hglow");
    if (out) out.innerHTML = `<b class="hnum ${last ? "q" : ""}">${last ? "?" : i + 1}</b>`;
    if (last) { say(HELP.next, NURI); return; }
    let on = false; const go = () => { if (!on) { on = true; step(i + 1); } };
    if (en && EN[i]) say(EN[i], "en-US", go); else say(COUNT[i] || "", NURI, go);
    setTimeout(go, 1500);
  };
  step(0);
}
/** 글 속의 한 문장 · 되풀이되는 묶음에 표시해요(화면을 다시 그릴 때마다) */
export function mark(v: Show | null) {
  try {
    if (v?.k === "spot") {
      const w = document.createTreeWalker(document.querySelector(".card.play")!, NodeFilter.SHOW_TEXT);
      for (let t = w.nextNode() as Text | null; t; t = w.nextNode() as Text | null) {
        const at = t.data.indexOf(v.t); if (at < 0 || t.parentElement?.closest(".opts, .nhelp")) continue;
        const r = t.splitText(at); r.splitText(v.t.length);
        const m = document.createElement("mark"); m.className = "hspot"; r.replaceWith(m); m.append(r); see(m); return;
      }
    }
    if (v?.k === "unit") {
      const l = [...(plate()?.querySelectorAll("img.emo") || [])], k = l.map((e) => (/❓|2753/.test((e.getAttribute("alt") || "") + hrefOf(e)) ? "" : hrefOf(e)));
      for (let p = 1; p <= Math.ceil(k.length / 2); p++) if (k.every((x, i) => k.every((y, j) => (i - j) % p !== 0 || !x || !y || x === y))) { if (p > 1) l.forEach((e, i) => e.classList.add("hu", "hu" + (Math.floor(i / p) % 2))); if (p > 1) see(plate()); return; }
    }
  } catch { /* 표시가 안 돼도 게임은 계속돼요 */ }
}
