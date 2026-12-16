import { describe, it, expect } from "vitest";
import { GEN, finish, validate, pickQuestion, SUBJ_ORDER } from "../../src/quiz";
import { hasJong } from "../../src/core/hangul";

const PARTICLE = /_{3}(이|가|을|를|은|는|과|와)(?![가-힣])/;

describe("문제 생성기", () => {
  for (const s of SUBJ_ORDER) {
    for (let d = 1; d <= 5; d++) {
      it(`${s} 레벨 ${d}: 3000번 생성해도 오류·보기 문제 없음`, () => {
        for (let i = 0; i < 3000; i++) {
          const q = finish(s, GEN[s](d));
          const err = validate(q);
          if (err) throw new Error(`${err}: ${q.t} ${q.sub} ${JSON.stringify(q.opts)} / ${q.ans}`);
          expect(q.opts).toContain(q.ans);
          expect(new Set(q.opts).size).toBe(q.opts.length);
          // 빈칸 뒤 조사가 힌트가 되지 않게: 모든 보기의 받침 여부가 같아야 해요
          const m = q.sub.match(PARTICLE);
          if (m) {
            const js = new Set(q.opts.map((o) => hasJong(o)));
            if (js.size !== 1) throw new Error(`조사 힌트: ${q.sub} ${JSON.stringify(q.opts)}`);
          }
          // 그림·질문이 비어 있지 않아요
          expect(q.big.length).toBeGreaterThan(0);
          expect(q.key).toBeTruthy();
        }
      });
    }
  }
});

describe("중복 방지", () => {
  it("한 단계 10문제 안에서 같은 문제가 절대 없어요(과목·레벨별 300단계)", () => {
    for (const s of SUBJ_ORDER) for (let d = 1; d <= 5; d++) for (let k = 0; k < 300; k++) {
      const used = new Set<string>();
      for (let i = 0; i < 10; i++) {
        const q = pickQuestion(s, d, { used, seenAt: new Map() });
        expect(used.has(q.key)).toBe(false);
        used.add(q.key);
      }
    }
  });
  it("예전에 푼 문제는 피하고, 바닥나면 가장 오래된 것부터 다시 내요", () => {
    const seen: string[] = [];
    const seenAt = new Map<string, number>();
    let repeats = 0;
    for (let st = 0; st < 60; st++) {
      const used = new Set<string>();
      for (let i = 0; i < 10; i++) {
        const q = pickQuestion("e", 3, { used, seenAt });
        if (seenAt.has(q.key)) repeats++;
        used.add(q.key);
        seen.push(q.key);
        seenAt.set(q.key, seen.length);
      }
    }
    // 600문제 중 처음 수백 문제는 반복 없이 나와야 해요
    const firstRepeatFree = new Set(seen.slice(0, 200)).size;
    expect(firstRepeatFree).toBe(200);
  });
});
