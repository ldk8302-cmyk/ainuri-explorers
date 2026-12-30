/** 📊 과목별 정답률 표: 넘어간 문제는 빼고, 적게 푼 과목은 푼 수만, 고른 단계는 실력처럼 보이지 않게 */
import { beforeEach, describe, expect, test, vi } from "vitest";
vi.hoisted(() => { const on = { addEventListener() { /* */ } }; (globalThis as any).document ??= { ...on, documentElement: {} }; (globalThis as any).window ??= { ...on }; });
import { accuracy, blank, normalize, tryCount } from "../../src/game/player";
import { recordDone, startStage } from "../../src/game/stage";
import { skillStats } from "../../src/game/skills";
import { st } from "../../src/store";
import { adminView } from "../../src/ui/views";

const M = new Map<string, string>();
(globalThis as any).localStorage = { getItem: (k: string) => M.get(k) ?? null, setItem: (k: string, v: string) => void M.set(k, String(v)), removeItem: (k: string) => void M.delete(k), key: (i: number) => [...M.keys()][i] ?? null, get length() { return M.size; } };
const mk = (id: string, o: object = {}) => normalize(id, { ...blank(id), n: "하준", ...o });
beforeEach(() => { M.clear(); st.P = {}; st.me = null; });

describe("🙈 넘어가기", () => {
  const q = (key: string) => ({ key, s: "e", t: "lv:etsays", f: "speak", opts: [], ans: "Hi" }) as any;
  test("넘어간 문제는 정답률 · 형식 · 기술 · 난이도에 넣지 않고, 다음 문제로는 넘어가요", () => {
    const p = mk("p1"), S = startStage(p, "e", false), d = S.d;
    for (const k of ["a", "b", "c"]) { S.q = q(k); recordDone(S, p, false, true); }
    expect(tryCount(p).e).toBe(0); expect(accuracy(p).e).toBe(-1); expect(p.fq.speak).toBeUndefined();
    expect(skillStats("p1").every((x) => x.n === 0)).toBe(true);
    expect([S.i, S.d, S.wr]).toEqual([3, d, 0]);
    expect(S.wrongs.length).toBe(3); expect(p.seen).toEqual(["a", "b", "c"]); // 복습에서 다시 만나고, 바로 또 나오지는 않아요
  });
  test("맞히거나 틀린 문제는 그대로 세어요", () => {
    const p = mk("p1"), S = startStage(p, "e", false);
    S.q = q("a"); recordDone(S, p, true); S.q = q("b"); recordDone(S, p, false);
    expect(p.q.e).toEqual([1, 2]); expect(p.fq.speak).toEqual([1, 2]);
  });
});

describe("관리자 표", () => {
  const cells = (o: object) => { st.P = { p1: mk("p1", o) }; const h = adminView(), t = h.slice(h.indexOf('class="ratet"')); return [...t.slice(0, t.indexOf("</tbody>")).matchAll(/<td[^>]*>(.*?)<\/td>/g)].map((m) => m[1]); };
  test("5문제보다 적으면 푼 수만, 5문제부터 정답률, 안 풀었으면 –", () => {
    const c = cells({ hc: 1, ht: 1, mc: 2, mt: 5, q: { e: [4, 4], s: [5, 5], a: [0, 0] }, hL: 3 });
    expect(c[1]).toContain("1문제"); expect(c[1]).not.toContain("%"); expect(c[2]).toContain('lo">40%');
    expect(c[3]).toContain("4문제"); expect(c[4]).toContain('hi">100%'); expect(c[5]).toBe("–");
    expect(c[1]).toContain("고른<br>단계 3"); expect(c.join("")).not.toContain("Lv.");
  });
  test("📄은 이름 칸에 있어요", () => { expect(cells({})[0]).toMatch(/data-act="report".*하준/); });
});
