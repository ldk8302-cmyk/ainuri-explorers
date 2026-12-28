/** 수업을 끝까지 눌러 보며 나오는 그림과 말을 모두 모아요(시험 · 녹음 목록용) */
import { INTRO, LESSONS } from "../../src/data/lesson";
import { RECAP, REVIEW, TEACH, keyLines, recapPages } from "../../src/data/lesson/recap";
import { finale, mission } from "../../src/data/lesson/skit";
import { TRY, ending, hookOf } from "../../src/data/lesson/hook";
import type { LPage, LS, Say, SayX } from "../../src/data/lesson/kit";
export interface Heard { id: string; k: string; t: string; en: boolean; s?: string }
const X = (s: Say): SayX => (typeof s === "string" ? { t: s } : s);
export function walkPage(id: string, p: LPage, see: (html: string) => void): Heard[] {
  const out: Heard[] = [], q: LS[] = [], seen = new Set<string>(), hear = (s: Say) => { const x = X(s); if (x.t || x.s) out.push({ id, k: p.k, t: x.t.replace(/Pu언니/g, "푸언니"), en: !!x.en, s: x.s }); };
  const st: LS = { on: 0, t: -1, a: 0, b: 0, n: 0, ...p.init }, push = (s: LS) => { const k = JSON.stringify(s); if (!seen.has(k)) { seen.add(k); q.push(s); } };
  p.lines.forEach((l, i) => { hear(l); Object.assign(st, X(l).set); st.on = i; see(p.fig?.(st) ?? ""); }); st.on = p.lines.length; if (p.ask) hear(p.ask); push({ ...st });
  while (q.length) {
    const s = q.shift()!, h = p.fig?.(s) ?? ""; see(h); if (seen.size > 900) throw new Error("너무 많아요 " + id + p.k);
    for (const g of new Set([...h.matchAll(/data-g="([a-z]+):(\d+)"/g)].map((m) => m[1] + ":" + m[2]))) {
      const [a, v] = g.split(":"), n = Number(v), c = { ...s }; let r: Say | Say[] | undefined;
      if (a === "t") { c.t = n; r = p.taps?.[n] ?? p.tap?.(c, a, n); } else r = p.tap?.(c, a, n);
      if (r === undefined) throw new Error(`${id}/${p.k}: ${g} 를 눌러도 할 말이 없어요`);
      for (const x of Array.isArray(r) ? r : [r]) { hear(x); Object.assign(c, X(x).set); see(p.fig?.(c) ?? ""); }
      push(c);
    }
  }
  return out;
}
export const EXTRA = [...TRY, ...INTRO, RECAP, REVIEW, TEACH, "오늘의 생활 미션!", "한 칸은 같이 했어요! 이어서 해 볼까요?", "괜찮아요! 천천히 다시 해 봐요."];
export function walkAll(see: (html: string, at: string) => void = () => {}): Heard[] {
  const o: Heard[] = EXTRA.map((t) => ({ id: "", k: "", t: t.replace(/Pu언니/g, "푸언니"), en: false }));
  for (const [id, L] of Object.entries(LESSONS)) {
    o.push({ id, k: "hello", t: L.hello, en: false }, { id, k: "done", t: L.done, en: false }, { id, k: "mission", t: mission(id), en: false }, ...[...finale(id).map((l) => l[3]), ending(id)[2]].map((t) => ({ id, k: "end", t: t.replace(/Pu언니/g, "푸언니"), en: false })));
    L.pages.forEach((p, i) => { const h = hookOf(id, L.pages, i); if (h) o.push({ id, k: p.k + "-hook", t: h, en: false }); });
    for (const p of recapPages(L.pages)) for (const t of keyLines(id, p)) o.push({ id, k: p.k, t: t.replace(/Pu언니/g, "푸언니"), en: false });
    for (const p of L.pages) o.push(...walkPage(id, p, (h) => see(h, id + "/" + p.k)));
  }
  return o;
}
