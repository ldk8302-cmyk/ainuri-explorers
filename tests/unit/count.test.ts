import { it, expect } from "vitest";
import { GEN, finish, SUBJ_ORDER } from "../../src/quiz";

const NAME: Record<string, string> = { h: "한글", m: "수학", e: "영어", s: "과학", a: "예체능" };

it("과목별 서로 다른 문제 수 집계", () => {
  const out: Record<string, number> = {};
  for (const s of SUBJ_ORDER) {
    const keys = new Set<string>();
    const N = s === "m" ? 60000 : 40000;
    for (let d = 1; d <= 5; d++) for (let i = 0; i < N; i++) keys.add(finish(s, GEN[s](d)).key);
    out[NAME[s]] = keys.size;
  }
  console.log("\n서로 다른 문제 수:", JSON.stringify(out));
  expect(out["영어"]).toBeGreaterThanOrEqual(400);
  expect(out["과학"]).toBeGreaterThanOrEqual(400);
  expect(out["예체능"]).toBeGreaterThanOrEqual(400);
}, 300_000);
