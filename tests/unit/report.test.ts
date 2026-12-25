import { describe, expect, it, beforeEach } from "vitest";
import { blank } from "../../src/game/player";
import { buildReport, reportText, reportTiles } from "../../src/game/report";
import { loadSk, skillOf } from "../../src/game/skills";
import { recordDone, startStage } from "../../src/game/stage";
import { ALL_QUESTS } from "../../src/data/quests";
import type { Q } from "../../src/quiz/types";

const mem: Record<string, string> = {};
beforeEach(() => {
  for (const k in mem) delete mem[k];
  (globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };
});

describe("📄 성장 리포트", () => {
  it("이야기 모험 문제는 모두 기술에 연결돼 있어요", () => {
    const miss = new Set<string>();
    for (const q of Object.values(ALL_QUESTS)) for (const e of q.ep) for (const s of e.make()) if ("s" in s && s.s && !skillOf(s.s, s.t)) miss.add(`${s.s} ${s.t}`);
    expect([...miss]).toEqual([]);
  });
  it("이야기 모험에서 푼 문제가 기술 기록에 쌓여요(복습 상자에는 넣지 않아요)", () => {
    const p = blank("qk"), S = startStage(p, "x", true, undefined, 0);
    S.q = { key: "fb:quest", s: "m", t: "q:add" } as unknown as Q;
    recordDone(S, p, true); recordDone(S, p, false);
    expect(loadSk("qk").madd).toEqual([1, 2, "10"]);
    expect(p.seen).toEqual([]); expect(S.wrongs).toEqual([]);
  });
  it("자세한 기술이 먼저, 기록이 없는 과목은 과목으로 알려 줘요", () => {
    const p = blank("rp"); p.n = "하준";
    p.hc = 9; p.ht = 10; p.mc = 4; p.mt = 10; p.q.e = [5, 6]; p.q.s = [1, 2];
    let r = buildReport(p);
    expect(r.good.map((s) => s.k)).toEqual(["h", "e"]);
    expect(r.weak.map((s) => s.k)).toEqual(["m"]);
    expect(r.subj.find((s) => s.k === "s")!.pct).toBe(-1); // 2문제는 아직 판단하지 않아요
    mem["kk-sk-rp"] = JSON.stringify({ msub: [1, 6, "000100"], madd: [9, 10, "1111111111"] });
    r = buildReport(p);
    expect(r.weak.map((s) => s.k)).toEqual(["msub"]); // 수학은 "빼기"로 — 같은 말을 두 번 하지 않아요
    expect(r.good.map((s) => s.k)).toEqual(["madd", "h", "e"]);
    const t = reportText(r);
    expect(t).toContain("하준의 성장 리포트"); expect(t).toContain("함께 연습해요\n- 빼기:"); expect(t).not.toContain("형식별");
  });
  it("아직 안 풀었어도 놀이 하나를 권하고, 읽은 책은 기록이 있을 때만 보여요", () => {
    const p = blank("r0"); p.n = "지유";
    const r = buildReport(p);
    expect(r.good).toEqual([]); expect(r.weak).toEqual([]); expect(r.play.tip.length).toBeGreaterThan(10);
    expect(reportTiles(r).map((x) => x[1])).toEqual(["모험", "한 달 출석"]);
    mem["kk-bk-r0"] = JSON.stringify({ ocean: 3, sea: 2 }); // sea 는 책장에서 뺀 책
    expect(reportTiles(buildReport(p))[1]).toEqual(["📖", "읽은 책", "1권"]);
  });
});
