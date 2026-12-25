import { describe, expect, test, beforeEach } from "vitest";

const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };

import { addStudy, breakLeft, canStudy, clearStudy, startBreak, studyState } from "../../src/game/study";
import { BREAK_MIN, STUDY_MAX_MIN, STUDY_WARN_MIN } from "../../src/config";
import { HINTS_PER_STAGE, teacherName, ixTip } from "../../src/game/teacher";
import { HELP } from "../../src/game/nurisay";
import { GENX } from "../../src/quiz/interactive";
import { finish } from "../../src/quiz";
import { ixHint, ixAct } from "../../src/ui/widgets";
import { startStage, nextQuestion } from "../../src/game/stage";
import { blank } from "../../src/game/player";
import type { Subj } from "../../src/quiz/types";

const MIN = 60_000;
/** 화면을 켜 둔 채로 min분 보내기(5초 간격) */
function run(min: number, t0: number) {
  let t = t0, warn = 0;
  for (let i = 0; i < (min * MIN) / 5000; i++) { t += 5000; if (addStudy(5000, t) === "warn") warn++; }
  return { t, warn };
}

describe("공부 시간 한도", () => {
  beforeEach(() => clearStudy());
  test("설정: 길어도 1시간이면 쉬어요", () => {
    expect(STUDY_MAX_MIN).toBeLessThanOrEqual(60);
    expect(STUDY_WARN_MIN).toBeLessThan(STUDY_MAX_MIN);
    expect(BREAK_MIN).toBeGreaterThanOrEqual(15);
  });
  test("50분에 한 번만 알려 주고, 60분이면 쉬어야 해요", () => {
    const t0 = 1_700_000_000_000;
    const a = run(STUDY_WARN_MIN - 1, t0);
    expect(a.warn).toBe(0);
    expect(studyState(a.t).mode).toBe("ok");
    const b = run(5, a.t);
    expect(b.warn).toBe(1);
    expect(studyState(b.t).mode).toBe("warn");
    expect(canStudy(b.t)).toBe(true);
    const c = run(STUDY_MAX_MIN - STUDY_WARN_MIN, b.t);
    expect(c.warn).toBe(0);
    expect(studyState(c.t).mode).toBe("due");
    expect(canStudy(c.t)).toBe(false);
    startBreak(c.t);
    expect(studyState(c.t).mode).toBe("break");
    expect(breakLeft(c.t)).toBe(BREAK_MIN * MIN);
    // 쉬는 동안 화면을 켜 둬도 시간이 쌓이지 않아요
    const d = run(10, c.t);
    expect(studyState(d.t).mode).toBe("break");
    expect(studyState(d.t).usedMin).toBe(0);
    // 쉬는 시간이 끝나면 다시 0분부터
    const end = c.t + BREAK_MIN * MIN + 1;
    expect(studyState(end).mode).toBe("ok");
    expect(canStudy(end)).toBe(true);
  });
  test("앱을 오래 꺼 두면(쉬는 시간 이상) 이미 쉰 것으로 봐요", () => {
    const t0 = 1_700_000_000_000;
    const a = run(40, t0);
    expect(studyState(a.t).usedMin).toBe(40);
    const back = a.t + (BREAK_MIN - 1) * MIN;
    expect(studyState(back).usedMin).toBe(40); // 잠깐 껐다 켜면 그대로
    const later = a.t + BREAK_MIN * MIN;
    expect(studyState(later).usedMin).toBe(0);
  });
  test("한 번에 큰 시간이 들어와도 10초까지만 더해요(시계 바뀜 방지)", () => {
    const t0 = 1_700_000_000_000;
    addStudy(5000, t0);
    addStudy(99 * MIN, t0 + 6000);
    expect(studyState(t0 + 6000).usedMin).toBe(0);
  });
});

describe("선생님", () => {
  test("두 선생님 이름(오늘의 미션에서 만나요)", () => {
    expect(teacherName(0)).toBe("소미 선생님");
    expect(teacherName(1)).toBe("향경 선생님");
  });
  test("문제를 풀 때 누리의 말은 짧고, 방법이 필요한 형식에는 한 문장이 있어요", () => {
    for (const t of Object.values(HELP)) { expect(t.length).toBeLessThanOrEqual(20); expect(t).not.toContain("선생님"); }
    for (const f of ["trace", "move", "code", "anim", "match"] as const) expect(ixTip(f).length).toBeGreaterThan(5);
  });
  test("단계를 시작하면 힌트 3개", () => {
    const S = startStage(blank("t1"), "h", false);
    expect(S.hints).toBe(HINTS_PER_STAGE);
    expect(HINTS_PER_STAGE).toBe(3);
    S.hq = true; S.hid.add(1);
    nextQuestion(S, blank("t1"));
    expect(S.hq).toBe(false);
    expect(S.hid.size).toBe(0);
  });
  test("학습지형 힌트: 언제나 맞는 한 걸음이라, 계속 누르면 끝까지 풀려요", () => {
    const fails: string[] = [];
    let n = 0;
    for (const s of ["h", "m", "e", "s", "a"] as Subj[]) for (const r of GENX[s]) for (let d = r.lo; d <= r.hi; d++) for (let k = 0; k < 8; k++) {
      if (["trace", "keypad", "listen", "mc"].includes(r.f)) continue;
      const S = startStage(blank("t2"), s, false);
      S.q = finish(s, r.g(d)!);
      let done = false;
      for (let i = 0; i < 20 && !done; i++) {
        const res = ixHint(S);
        if (res === "done") done = true;
        else if (res !== "ok") { fails.push(`${s}:${r.f}:${S.q.t} → ${res}`); break; }
      }
      if (!done) fails.push(`${s}:${r.f}:${S.q.t} 안 끝남`);
      n++;
    }
    expect(fails).toEqual([]);
    expect(n).toBeGreaterThan(100);
  });
  test("힌트 뒤에도 아이가 이어서 풀 수 있어요(줄 긋기)", () => {
    const row = GENX.m.find((r) => r.f === "match")!;
    const S = startStage(blank("t3"), "m", false);
    S.q = finish("m", row.g(2)!);
    expect(ixHint(S)).toBe("ok");
    const x = S.q.x;
    let last = "";
    for (let i = 0; i < x.L.length; i++) {
      if (S.ix.got.includes(i)) continue;
      ixAct(S, `L:${i}`); last = ixAct(S, `R:${x.m[i]}`);
    }
    expect(last).toBe("done");
  });
  test("숫자 입력 힌트: 두 자리면 앞자리를 적어 줘요", () => {
    const row = GENX.m.find((r) => r.f === "keypad")!;
    for (let i = 0; i < 40; i++) {
      const S = startStage(blank("t4"), "m", false);
      S.q = finish("m", row.g(Math.min(row.hi, 5))!);
      ixHint(S);
      const n = String(S.q.x.n);
      expect(S.ix.typed).toBe(n.length > 1 ? n[0] : "");
    }
  });
});
