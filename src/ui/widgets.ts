/**
 * 학습지형 문제 화면과 동작
 * - 모든 끌기(드래그)는 “눌러서 고르고 → 눌러서 놓기”로도 똑같이 할 수 있어요.
 * - ixAct 결과: "ok" 한 칸 맞힘 · "bad" 틀림 · "done" 다 풀었어요 · "" 고르기만
 */
import type { Stage } from "../game/stage";
import { scoreBlind, glyphOf, glyphCells, LOW_GLYPH, scoreTrace, type Pt } from "../data/strokes";
import { heardOk } from "../core/listen";
import { esc } from "../core/util";

type Res = "ok" | "bad" | "done" | "";
const PAIR = ["#ff6fa5", "#4cc9f0", "#52b788", "#ff9f1c", "#9b6bff"];

// ── 화면 ──
export function ixHtml(S: Stage): string {
  const q = S.q!, x = q.x, I = S.ix, solved = I.solved;
  const shake = (k: string) => (I.badK === k ? " shake" : "");
  switch (q.f) {
    case "trace": return tracePad(x.g, I.ink, solved, S.w, !!x.blind && !I.guide && !S.w);
    case "speak": {
      const en = String(x.lang).startsWith("en");
      const said = solved ? `<p class="spheard ok">✅ <b>${esc(x.say)}</b></p>` : I.heard ? `<p class="spheard${I.badK === "sp" ? " shake" : ""}">👂 들린 말: <b>“${esc(I.heard)}”</b></p>` : `<p class="spheard tip">${I.mic ? "또박또박 크게 말해요 🗣️" : en ? "🔊 먼저 들어 보고 따라 말해도 좋아요" : "🎤 버튼을 누르고 또박또박 말해요"}</p>`;
      return `<div class="spkq">${said}
        ${solved ? "" : `<button class="spbtn${I.mic ? " on" : ""}" data-act="ix" data-arg="sp:go" aria-label="말하기"><span class="spmic">🎤</span><b>${I.mic ? "듣고 있어요…" : "눌러서 말하기"}</b></button>
        <div class="spsub"><button class="ghost" data-act="ix" data-arg="sp:model">🔊 들어 보기</button><button class="ghost" data-act="ix" data-arg="sp:skip">🙈 넘어가기</button></div>`}
      </div>`;
    }
    case "match": {
      const L = x.L as string[], Rr = x.R as string[];
      const rOf: Record<number, number> = {};
      for (const i in I.put) rOf[I.put[i]] = +i;
      const colL = L.map((h, i) => {
        const k = I.got.indexOf(i);
        return `<button class="mc${k >= 0 ? " done" : ""}${I.sel === "L:" + i ? " sel" : ""}${shake("L:" + i)}" ${k >= 0 ? `style="--pc:${PAIR[k % 5]}"` : ""} data-act="ix" data-arg="L:${i}" data-drag="L:${i}" data-drop="L:${i}" data-side="L" data-i="${i}">${h}<span class="dot"></span></button>`;
      }).join("");
      const colR = Rr.map((h, j) => {
        const i = rOf[j], k = i === undefined ? -1 : I.got.indexOf(i);
        return `<button class="mc${k >= 0 ? " done" : ""}${I.sel === "R:" + j ? " sel" : ""}${shake("R:" + j)}" ${k >= 0 ? `style="--pc:${PAIR[k % 5]}"` : ""} data-act="ix" data-arg="R:${j}" data-drag="R:${j}" data-drop="R:${j}" data-side="R" data-i="${j}"${k >= 0 ? ` data-pair="${i}"` : ""}><span class="dot"></span>${h}</button>`;
      }).join("");
      return `<div class="mwrap"><svg class="mlines" aria-hidden="true"></svg><div class="mcol cl">${colL}</div><div class="mcol cr">${colR}</div></div><p class="ixhint">${solved ? "" : "👆 왼쪽 카드를 누르고 짝이 되는 오른쪽 카드를 눌러요 (끌어서 이어도 돼요)"}</p>`;
    }
    case "order": case "tiles": {
      const slotsA = x.slots as (string | null)[], pool = x.pool as string[];
      let b = 0;
      const row = slotsA.map((v) => {
        if (v !== null) return `<span class="slot fixed">${v}</span>`;
        const k = I.fill[b++];
        return k === undefined ? `<span class="slot empty${b - 1 === I.fill.length ? " next" : ""}" data-drop="slot">${b}</span>` : `<span class="slot filled">${pool[k]}</span>`;
      }).join("");
      const tiles = pool.map((t, k) => I.fill.includes(k) ? `<span class="tile used"></span>` : `<button class="tile${shake("t:" + k)}" data-act="ix" data-arg="t:${k}" data-drag="t:${k}">${t}</button>`).join("");
      return `<div class="slots${x.wide ? " wide" : ""}">${row}</div><div class="tiles${x.wide ? " wide" : ""}">${solved ? "" : tiles}</div><p class="ixhint">${solved ? "" : q.f === "order" ? "👆 차례대로 카드를 눌러요 (끌어서 놓아도 돼요)" : "👆 알맞은 카드를 눌러 빈칸에 넣어요"}</p>`;
    }
    case "sort": {
      const items = x.items as [string, number][];
      const basket = (n: 0 | 1) => `<div class="basket b${n}${I.sel ? " ready" : ""}${shake("b:" + n)}" data-act="ix" data-arg="b:${n}" data-drop="b:${n}" role="button"><div class="bhead">${n ? x.B : x.A}</div><div class="bin">${items.map((it, i) => (I.put[i] === n ? `<span class="chipi">${it[0]}</span>` : "")).join("")}</div></div>`;
      const left = items.map((it, i) => (I.put[i] !== undefined ? "" : `<button class="sitem${I.sel === "s:" + i ? " sel" : ""}${shake("s:" + i)}" data-act="ix" data-arg="s:${i}" data-drag="s:${i}">${it[0]}</button>`)).join("");
      return `<div class="sortpool">${left}</div><div class="baskets">${basket(0)}${basket(1)}</div><p class="ixhint">${solved ? "" : "👆 카드를 누르고 알맞은 바구니를 눌러요 (끌어서 넣어도 돼요)"}</p>`;
    }
    case "keypad": {
      const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "ok"];
      return `<div class="kdisp${shake("k:ok")}${solved ? " good" : ""}" aria-live="polite">${I.typed || '<span class="ph">?</span>'}</div>
        <div class="kpad">${keys.map((k) => `<button class="key${k === "ok" ? " kok pri" : k === "del" ? " kdel" : ""}" data-act="ix" data-arg="k:${k}" ${solved ? "disabled" : ""} aria-label="${k === "ok" ? "확인" : k === "del" ? "지우기" : k}">${k === "ok" ? "✔" : k === "del" ? "⌫" : k}</button>`).join("")}</div>`;
    }
    case "dots": {
      const pts = x.pts as Pt[], n = I.fill.length, P = pts.map((p) => p.join(" "));
      const line = solved ? `<path d="M${P.join("L")}z" class="dpfill"/>` : n > 1 ? `<path d="M${P.slice(0, n).join("L")}" class="dpline"/>` : "";
      return `<div class="dotpic${solved ? " solved" : ""}"><svg viewBox="0 0 300 212" aria-hidden="true">${line}</svg>${pts.map((p, i) => `<button class="dpt${x.labels[i].length > 2 ? " sm" : ""}${i < n || solved ? " on" : ""}${i === n && !n ? " first" : ""}${shake("d:" + i)}" style="left:${(p[0] / 3).toFixed(2)}%;top:${(p[1] / 2.12).toFixed(2)}%" data-act="ix" data-arg="d:${i}" ${solved ? "disabled" : ""}>${x.labels[i]}</button>`).join("")}</div>
        <p class="ixhint">${solved ? `${x.e} <b>${x.name}</b> 그림이 나왔어요!` : n ? `👆 ${x.labels[n - 1]} 다음 수를 눌러요` : `👆 ${x.labels[0]}부터 차례로 눌러요`}</p>`;
    }
    case "findall": {
      const cells = x.cells as string[], hit = x.hit as number[];
      const left = hit.length - I.got.length;
      return `<div class="fgrid n${cells.length}">${cells.map((c, i) => `<button class="fcell${I.got.includes(i) ? " found" : ""}${shake("c:" + i)}" data-act="ix" data-arg="c:${i}">${c}${I.got.includes(i) ? '<span class="fmark">✔</span>' : ""}</button>`).join("")}</div>
        <p class="ixhint">${solved ? "" : `🔍 ${left}개 남았어요`}</p>`;
    }
  }
  return "";
}

/** 획의 시작에서 t만큼 간 자리와 그곳의 방향 */
function along(s: Pt[], t: number): [number, number, number, number] {
  for (let i = 1; i < s.length; i++) {
    const [a, b] = s[i - 1], [c, e] = s[i], L = Math.hypot(c - a, e - b);
    if (!L) continue;
    if (t <= L || i === s.length - 1) { const u = Math.min(1, t / L); return [a + (c - a) * u, b + (e - b) * u, (c - a) / L, (e - b) / L]; }
    t -= L;
  }
  return [s[0][0], s[0][1], 0, 0];
}
/** 획 번호 자리: 같은 곳에서 시작하는 획(ㅁ·ㄹ·E…)은 뒤 번호를 제 획을 따라 조금 옮겨서 번호끼리 겹치지 않게 해요 */
export function numSpots(G: Pt[][], r: number): [number, number, number, number][] {
  const out: [number, number, number, number][] = [];
  for (const s of G) {
    const len = s.reduce((v, p, i) => (i ? v + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0), 0);
    let best = along(s, 0), bd = -1;
    for (let t = 0; t <= Math.min(len, r * 6); t += 1) {
      const q = along(s, t), d = Math.min(99, ...out.map((o) => Math.hypot(o[0] - q[0], o[1] - q[1])));
      if (d > bd + 0.01) { best = q; bd = d; }
      if (d >= r * 1.85) break;
    }
    out.push(best);
  }
  return out;
}
/** 번호 동그라미 크기: 글자 수가 많으면 칸이 작아지니까 화면에서 비슷한 크기로 보이게 키워요 */
export const numR = (n: number) => (n <= 1 ? 6 : n === 2 ? 7.4 : n === 3 ? 8 : 9.6);
/** 획 번호: 방향 선 → 동그라미 → 숫자 순서로 쌓아요(숫자가 늘 맨 위). 번호는 글자마다 1부터 */
function strokeNums(G: Pt[][], n: number): string {
  const r = numR(n), at = numSpots(G, r), cnt: Record<number, number> = {}, f = (v: number) => v.toFixed(1);
  const arr = at.map(([x, y, u, v]) => `<path d="M${f(x)} ${f(y)}L${f(x + u * (r + 3))} ${f(y + v * (r + 3))}" class="tarr"/>`).join("");
  const dot = at.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}"/>`).join("");
  const txt = at.map(([x, y], i) => {
    const cell = Math.min(n - 1, Math.max(0, Math.floor((G[i][0][0] + 2) / 100)));
    const k = (cnt[cell] = (cnt[cell] || 0) + 1);
    return `<text x="${f(x)}" y="${f(y + r * 0.58)}" font-size="${f(r * (k > 9 ? 1.4 : 1.7))}">${k}</text>`;
  }).join("");
  return arr + dot + txt;
}

function tracePad(g: string, ink: Pt[][], solved: boolean, w: number, blind = false) {
  if (solved) blind = false;
  const G = glyphOf(g) || [];
  const n = glyphCells(g), W = n * 100;
  const d = (s: Pt[]) => "M" + s.map((p) => p.join(" ")).join("L");
  const guide = G.map((s) => `<path d="${d(s)}"/>`).join("");
  const demo = G.map((s, i) => `<path d="${d(s)}" pathLength="100" style="animation-delay:${(i * (n > 1 ? 0.6 : 0.9)).toFixed(1)}s"/>`).join("");
  const nums = strokeNums(G, n);
  const inkP = ink.map((s) => (s.length > 1 ? `<path d="${d(s)}"/>` : `<circle cx="${s[0][0]}" cy="${s[0][1]}" r="3"/>`)).join("");
  const low = [...g].every((c) => LOW_GLYPH[c]);
  const lines = low ? `<path d="M-3 8H${W + 3}M-3 96H${W + 3}" class="tcross"/><path d="M-3 38H${W + 3}" class="tcross tmid"/><path d="M-3 74H${W + 3}" class="tbase"/>`
    : [...Array(n)].map((_, i) => `<path d="M${i * 100 + 50} -3V103M${i * 100 - 3} 50H${i * 100 + 103}" class="tcross"/>`).join("") + [...Array(n - 1)].map((_, i) => `<path d="M${(i + 1) * 100} -3V103" class="tsep"/>`).join("");
  const thin = [...g].some((c) => c >= "가" && c <= "힣"); // 자음·모음이 모인 글자는 안내선을 조금 가늘게(획끼리 붙어 보이지 않게)
  return `<div class="trwrap${thin ? " syl" : ""}${solved ? " solved" : ""}${n > 1 ? " wide n" + Math.min(n, 4) : ""}">
    <svg id="tpad" class="tpad" viewBox="-4 -4 ${W + 8} 108" data-w="${W + 8}" aria-label="글자 따라 쓰기 칸">
      <rect x="-3" y="-3" width="${W + 6}" height="106" rx="10" class="tbg"/>
      ${lines}
      ${blind ? "" : `<g class="tguide">${guide}</g>
      <g class="tdemo${w > 0 ? " again" : ""}">${demo}</g>`}
      <g class="tink">${inkP}</g><path id="tcur" class="tcur"/>
      ${solved || blind ? "" : `<g class="tnums">${nums}</g>`}
    </svg>
    <div class="trbtns">${solved ? "" : `<button class="ghost" data-act="ix" data-arg="tr:clear">🔄 다시 쓰기</button>${blind ? `<button class="ghost" data-act="ix" data-arg="tr:guide">👀 길 보기</button>` : ""}<button class="pri" data-act="ix" data-arg="tr:check">✔ 다 썼어요</button>`}</div>
  </div>`;
}

// ── 동작 ──
export function ixAct(S: Stage, arg: string): Res {
  const q = S.q!, x = q.x, I = S.ix;
  if (I.solved) return "";
  I.badK = "";
  const [k, v] = [arg.slice(0, arg.indexOf(":")), arg.slice(arg.indexOf(":") + 1)];
  const n = Number(v);
  switch (q.f) {
    case "match": {
      if (k !== "L" && k !== "R") return "";
      if (k === "L" && I.got.includes(n)) return "";
      if (k === "R" && Object.values(I.put).includes(n)) return "";
      const prev = I.sel;
      if (!prev || prev[0] === k) { I.sel = arg; return ""; }
      const li = k === "L" ? n : Number(prev.slice(2)), rj = k === "R" ? n : Number(prev.slice(2));
      I.sel = "";
      if (x.m[li] === rj) {
        I.got.push(li); I.put[li] = rj;
        return I.got.length === x.L.length ? finish(I) : "ok";
      }
      I.badK = arg;
      return "bad";
    }
    case "order": case "tiles": {
      if (k !== "t" || I.fill.includes(n)) return "";
      const want = x.need[I.fill.length];
      if (x.pool[n] === want) { I.fill.push(n); return I.fill.length === x.need.length ? finish(I) : "ok"; }
      I.badK = arg;
      return "bad";
    }
    case "sort": {
      if (k === "s") { if (I.put[n] === undefined) I.sel = I.sel === arg ? "" : arg; return ""; }
      if (k !== "b" || !I.sel) return "";
      const i = Number(I.sel.slice(2));
      I.sel = "";
      if (x.items[i][1] === n) { I.put[i] = n; I.got.push(i); return I.got.length === x.items.length ? finish(I) : "ok"; }
      I.badK = "s:" + i;
      return "bad";
    }
    case "keypad": {
      if (v === "del") { I.typed = I.typed.slice(0, -1); return ""; }
      if (v === "ok") {
        if (!I.typed) return "";
        if (Number(I.typed) === x.n) return finish(I);
        I.typed = ""; I.badK = "k:ok";
        return "bad";
      }
      if (/^\d$/.test(v) && I.typed.length < Math.max(3, String(x.n).length)) I.typed = (I.typed === "0" ? "" : I.typed) + v;
      return "";
    }
    case "dots": {
      if (k !== "d" || n < I.fill.length) return "";
      if (n === I.fill.length) { I.fill.push(n); return I.fill.length === x.pts.length ? finish(I) : "ok"; }
      I.badK = arg;
      return "bad";
    }
    case "findall": {
      if (k !== "c" || I.got.includes(n)) return "";
      if (x.hit.includes(n)) { I.got.push(n); return I.got.length === x.hit.length ? finish(I) : "ok"; }
      I.badK = arg;
      return "bad";
    }
    case "speak": {
      if (k !== "sp" || !v.startsWith("h:")) return "";
      let alts: string[] = [];
      try { alts = JSON.parse(v.slice(2)); } catch { /* */ }
      I.mic = 0; I.heard = alts[0] || "";
      if (heardOk([x.say, ...((x.alt as string[]) || [])], alts, x.lang)) return finish(I);
      I.badK = "sp";
      return "bad";
    }
    case "trace": {
      const sc = scoreTrace(glyphOf(x.g) || [], I.ink);
      if (v === "clear") { I.ink = []; return ""; }
      if (v === "up") return (x.blind && !I.guide && !S.w ? sc.pass && sc.outside <= 0.15 : sc.pass) ? finish(I) : "";
      if (v === "guide") { I.ink = []; I.guide = true; return ""; }
      // 64단계: 받아쓰기·계산은 길 없이 먼저 써 봐요. 크기·자리가 조금 달라도 모양이 맞으면 정답,
      // 안 맞으면 틀린 걸로 치지 않고 길을 보여 줘요(손글씨라 잘못 읽었을 수도 있으니까요)
      if (v === "check" && x.blind && !I.guide && !S.w) {
        if (scoreBlind(glyphOf(x.g) || [], I.ink)) return finish(I);
        const wrote = I.ink.length > 0;
        I.ink = []; I.guide = true; S.fb = wrote ? "글자 길을 보여 줄게요. 따라 써 봐요!" : "먼저 써 봐요. 어려우면 길을 따라 써도 좋아요!";
        return "";
      }
      if (v === "check") { if (sc.pass) return finish(I); I.ink = []; I.badK = "tr"; return "bad"; }
      return "";
    }
  }
  return "";
}
const finish = (I: Stage["ix"]): Res => { I.solved = true; I.sel = ""; return "done"; };

/** 선생님 힌트: 맞는 한 걸음을 대신 해 줘요("done"이면 다 풀림) */
export function ixHint(S: Stage): Res {
  const q = S.q!, x = q.x, I = S.ix;
  if (I.solved) return "";
  I.sel = ""; I.badK = "";
  switch (q.f) {
    case "match": {
      const li = x.L.findIndex((_: string, i: number) => !I.got.includes(i));
      if (li < 0) return "";
      I.got.push(li); I.put[li] = x.m[li];
      return I.got.length === x.L.length ? finish(I) : "ok";
    }
    case "order": case "tiles": {
      const want = x.need[I.fill.length];
      const k = (x.pool as string[]).findIndex((t, j) => t === want && !I.fill.includes(j));
      if (k < 0) return "";
      I.fill.push(k);
      return I.fill.length === x.need.length ? finish(I) : "ok";
    }
    case "sort": {
      const i = x.items.findIndex((_: unknown, j: number) => I.put[j] === undefined);
      if (i < 0) return "";
      I.put[i] = x.items[i][1]; I.got.push(i);
      return I.got.length === x.items.length ? finish(I) : "ok";
    }
    case "dots": I.fill.push(I.fill.length); return I.fill.length === x.pts.length ? finish(I) : "ok";
    case "keypad": { const n = String(x.n); I.typed = n.length > 1 ? n[0] : ""; return "ok"; }
    case "findall": {
      const h = (x.hit as number[]).find((n) => !I.got.includes(n));
      if (h === undefined) return "";
      I.got.push(h);
      return I.got.length === x.hit.length ? finish(I) : "ok";
    }
    case "trace": I.ink = []; I.guide = true; return "ok";
  }
  return "";
}

/** 세 번 틀리면 정답을 보여 줘요 */
export function ixReveal(S: Stage) {
  const q = S.q!, x = q.x, I = S.ix;
  I.solved = true; I.sel = ""; I.badK = "";
  switch (q.f) {
    case "match": x.L.forEach((_: string, i: number) => { if (!I.got.includes(i)) { I.got.push(i); I.put[i] = x.m[i]; } }); break;
    case "order": case "tiles": {
      const used = new Set<number>(I.fill);
      for (let b = I.fill.length; b < x.need.length; b++) {
        const k = (x.pool as string[]).findIndex((t, j) => t === x.need[b] && !used.has(j));
        used.add(k); I.fill.push(k);
      }
      break;
    }
    case "sort": x.items.forEach((it: [string, number], i: number) => { if (I.put[i] === undefined) { I.put[i] = it[1]; I.got.push(i); } }); break;
    case "keypad": I.typed = String(x.n); break;
    case "findall": I.got = [...x.hit]; break;
    case "dots": I.fill = x.pts.map((_: unknown, i: number) => i); break;
    case "trace": I.ink = []; break;
  }
}

/** 정답 안내 글(세 번 틀렸을 때) */
export function ixAnswerText(S: Stage) {
  const q = S.q!;
  switch (q.f) {
    case "keypad": return `정답은 ${q.x.n}이에요.`;
    case "trace": return "글자 쓰는 순서를 같이 볼까요?";
    case "speak": return `정답은 “${q.x.say}”예요.`;
    default: return "정답을 같이 볼까요?";
  }
}

// ── 줄 긋기 선 ──
export function drawLines() {
  const wrap = document.querySelector(".mwrap") as HTMLElement | null;
  const svgEl = wrap?.querySelector(".mlines") as SVGElement | null;
  if (!wrap || !svgEl) return;
  const r0 = wrap.getBoundingClientRect();
  svgEl.setAttribute("viewBox", `0 0 ${r0.width.toFixed(0)} ${r0.height.toFixed(0)}`);
  let out = "";
  wrap.querySelectorAll<HTMLElement>(".cl .mc.done").forEach((l) => {
    const i = l.dataset.i!, col = l.style.getPropertyValue("--pc");
    const r = wrap.querySelector<HTMLElement>(`.cr .mc[data-pair="${i}"]`);
    if (!r) return;
    const a = l.getBoundingClientRect(), b = r.getBoundingClientRect();
    const x1 = a.right - r0.left - 4, y1 = a.top + a.height / 2 - r0.top, x2 = b.left - r0.left + 4, y2 = b.top + b.height / 2 - r0.top;
    out += `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" stroke="${col}" data-l="${i}"/>`;
  });
  svgEl.innerHTML = out;
}

// ── 끌어서 놓기(드래그) → 탭 동작으로 바꿔요 ──
let drag: { el: HTMLElement; arg: string; x: number; y: number; ghost: HTMLElement | null; id: number } | null = null;
let swallow = 0;
export function installDrag(drop: (from: string, to: string) => void) {
  document.addEventListener("pointerdown", (e) => {
    const el = (e.target as HTMLElement)?.closest?.("[data-drag]") as HTMLElement | null;
    if (!el || e.button > 0) return;
    drag = { el, arg: el.dataset.drag!, x: e.clientX, y: e.clientY, ghost: null, id: e.pointerId };
  });
  document.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 12) return;
      const g = drag.el.cloneNode(true) as HTMLElement;
      const r = drag.el.getBoundingClientRect();
      g.classList.add("ghost-drag"); g.removeAttribute("data-act"); g.removeAttribute("data-drag"); g.removeAttribute("data-drop");
      g.style.width = r.width + "px"; g.style.height = r.height + "px";
      document.body.appendChild(g);
      drag.ghost = g; drag.el.classList.add("dragging");
    }
    drag.ghost.style.left = e.clientX + "px"; drag.ghost.style.top = e.clientY + "px";
    e.preventDefault();
  }, { passive: false });
  const end = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.ghost) return;
    d.ghost.remove(); d.el.classList.remove("dragging");
    swallow = Date.now();
    const t = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const to = t?.closest?.("[data-drop]") as HTMLElement | null;
    if (to && to !== d.el) drop(d.arg, to.dataset.drop!);
  };
  document.addEventListener("pointerup", end);
  document.addEventListener("pointercancel", (e) => { if (drag?.ghost) drag.ghost.remove(); drag?.el.classList.remove("dragging"); if (drag && e.pointerId === drag.id) drag = null; });
  // 끌기가 끝난 뒤 따라오는 클릭은 무시
  document.addEventListener("click", (e) => { if (Date.now() - swallow < 350) { e.stopPropagation(); e.preventDefault(); swallow = 0; } }, true);
}

// ── 따라 쓰기 판 ──
export function installPad(getIx: () => Stage["ix"] | null, onUp: () => void) {
  let cur: Pt[] | null = null, pid = -1;
  const pt = (e: PointerEvent, el: Element): Pt => {
    const r = el.getBoundingClientRect(), vw = Number((el as HTMLElement).dataset?.w) || 108;
    return [+((((e.clientX - r.left) / r.width) * vw) - 4).toFixed(1), +((((e.clientY - r.top) / r.height) * 108) - 4).toFixed(1)];
  };
  document.addEventListener("pointerdown", (e) => {
    const el = (e.target as Element)?.closest?.("#tpad");
    const I = getIx();
    if (!el || !I || I.solved) return;
    e.preventDefault();
    cur = [pt(e, el)]; pid = e.pointerId;
    try { (el as Element).setPointerCapture?.(e.pointerId); } catch { /* */ }
    el.classList.add("drawing");
  });
  document.addEventListener("pointermove", (e) => {
    if (!cur || e.pointerId !== pid) return;
    const el = document.getElementById("tpad");
    if (!el) { cur = null; return; }
    const p = pt(e, el), l = cur[cur.length - 1];
    if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 1.2) return;
    cur.push(p);
    document.getElementById("tcur")?.setAttribute("d", "M" + cur.map((q) => q.join(" ")).join("L"));
  });
  const up = (e: PointerEvent) => {
    if (!cur || e.pointerId !== pid) return;
    const I = getIx();
    if (I && !I.solved) I.ink.push(cur);
    cur = null;
    document.getElementById("tpad")?.classList.remove("drawing");
    onUp();
  };
  document.addEventListener("pointerup", up);
  document.addEventListener("pointercancel", up);
}
