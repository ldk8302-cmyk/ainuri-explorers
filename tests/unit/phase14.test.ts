import { describe, it, expect, beforeAll } from "vitest";

const mem: Record<string, string> = {};
beforeAll(() => {
  (globalThis as any).localStorage = {
    getItem: (k: string) => (k in mem ? mem[k] : null),
    setItem: (k: string, v: string) => { mem[k] = String(v); },
    removeItem: (k: string) => { delete mem[k]; }
  };
});

import { josa, jo, hasJong } from "../../src/core/hangul";
import { qE, EW } from "../../src/quiz/english";
import { qS, FOOD, HOME } from "../../src/quiz/science";
import { qA, SPN } from "../../src/quiz/arts";
import { qH } from "../../src/quiz/hangul";
import { apartRows } from "../../src/quiz/common";
import { genIx } from "../../src/quiz/interactive";

/** 같은 종류의 문제가 나올 때까지 여러 번 만들어 봐요 */
function many<T>(n: number, f: () => T): T[] { return Array.from({ length: n }, f); }

describe("14단계: 조사(은/는·을/를·으로/로)", () => {
  it("영어 낱말은 우리말 소리대로 조사를 붙여요", () => {
    expect(jo("seven", "을/를")).toBe("을");
    expect(jo("one", "을/를")).toBe("을");
    expect(jo("eight", "을/를")).toBe("을");
    expect(jo("ten", "을/를")).toBe("을");
    expect(jo("two", "을/를")).toBe("를");
    expect(jo("five", "을/를")).toBe("를");
    expect(jo("green", "은/는")).toBe("은");
    expect(jo("black", "은/는")).toBe("은");
    expect(jo("brown", "은/는")).toBe("은");
    expect(jo("red", "은/는")).toBe("는");
    expect(jo("purple", "은/는")).toBe("는");
    expect(jo("orange", "은/는")).toBe("는");
    expect(jo("It is raining.", "은/는")).toBe("은");
  });
  it("알파벳과 ㄹ 받침 뒤에서는 ‘로’, 다른 받침 뒤에서는 ‘으로’", () => {
    expect(jo("M", "으로/로")).toBe("으로");
    expect(jo("N", "으로/로")).toBe("으로");
    expect(jo("L", "으로/로")).toBe("로");
    expect(jo("B", "으로/로")).toBe("로");
    expect(josa("과일", "으로/로")).toBe("과일로");
    expect(josa("동물", "으로/로")).toBe("동물로");
    expect(josa("음식", "으로/로")).toBe("음식으로");
    expect(josa("리을", "으로/로")).toBe("리을로");
  });
  it("숫자·한글 낱말", () => {
    expect(josa("펭귄", "은/는")).toBe("펭귄은");
    expect(josa("둘", "을/를")).toBe("둘을");
    expect(josa("7", "은/는")).toBe("7은");
    expect(josa("5", "은/는")).toBe("5는");
    expect(hasJong("이빨")).toBe(true);
  });
  it("문제 글에 틀린 조사가 나오지 않아요", () => {
    const bad = /‘(seven|one|nine|ten|eight)’를|‘(green|black|brown)’는|‘[MN]’로 |‘(펭귄|안경|트럭)’는|‘(둘|셋|넷|일곱|여덟|열)’를|과일으로|동물으로/;
    for (let i = 0; i < 1500; i++) {
      const q = [qE(1 + (i % 5)), qH(1 + (i % 5))][i % 2];
      expect(q.sub).not.toMatch(bad);
    }
  });
});

describe("14단계: 영어 그림·보기", () => {
  it("눈(eyes)과 이(tooth) 뜻이 분명해요", () => {
    expect(EW.find((x) => x[1] === "eyes")![2]).toBe("두 눈");
    expect(EW.find((x) => x[1] === "tooth")![2]).toBe("이빨");
  });
  it("가방·안경은 옷 묶음이 아니에요", () => {
    expect(EW.find((x) => x[1] === "bag")![3]).toBe("o");
    expect(EW.find((x) => x[1] === "glasses")![3]).toBe("o");
  });
  it("과일 문제에 채소가, 채소 문제에 과일이 오답으로 나오지 않아요", () => {
    const fruit = new Set(EW.filter((x) => x[3] === "f").map((x) => x[0] + " " + x[1]));
    const veg = new Set(EW.filter((x) => x[3] === "v").map((x) => x[0] + " " + x[1]));
    let seen = 0;
    for (let i = 0; i < 3000 && seen < 40; i++) {
      const q = qE(5);
      if (q.t !== "ecat") continue;
      seen++;
      if (q.sub.includes("과일")) expect(q.opts.filter((o) => veg.has(o))).toEqual([]);
      if (q.sub.includes("채소")) expect(q.opts.filter((o) => fruit.has(o))).toEqual([]);
    }
    expect(seen).toBeGreaterThan(5);
  });
  it("보기끼리 서로를 품지 않아요(bear/teddy bear, 눈/눈사람)", () => {
    for (let i = 0; i < 3000; i++) {
      const q = qE(3);
      if (q.t !== "epic" && q.t !== "ekor") continue;
      for (const o of q.opts) if (o !== q.ans) expect(o.includes(q.ans) || q.ans.includes(o)).toBe(false);
    }
  });
});

describe("14단계: 정답이 하나뿐인 과학·미술 문제", () => {
  it("동물 먹이·집 문제의 오답에 그 동물도 먹는 것/사는 곳이 없어요", () => {
    for (let i = 0; i < 3000; i++) {
      const q = qS(1 + (i % 5));
      if (q.t === "sfood") { const r = FOOD.find((x) => x[2] === q.ans)!; expect(q.opts.filter((o) => r[3].includes(o))).toEqual([]); }
      if (q.t === "shome") { const r = HOME.find((x) => x[2] === q.ans)!; expect(q.opts.filter((o) => r[3].includes(o))).toEqual([]); }
    }
  });
  it("‘알 다음에는’ 문제는 누구의 알인지 말하고 다른 새끼를 오답에 넣지 않아요", () => {
    let seen = 0;
    for (let i = 0; i < 4000; i++) {
      const q = qS(4);
      if (q.t !== "sgrow" || !q.big.startsWith("🥚")) continue;
      seen++;
      expect(q.sub).toMatch(/^(개구리|나비|닭) 알 다음에는/);
      const babies = ["🐟 올챙이", "🐛 애벌레", "🐣 병아리"].filter((b) => b !== q.ans);
      expect(q.opts.filter((o) => babies.includes(o))).toEqual([]);
    }
    expect(seen).toBeGreaterThan(3);
  });
  it("운동 도구 문제: 배드민턴 보기에 라켓이 없어요", () => {
    for (let i = 0; i < 3000; i++) {
      const q = qA(3 + (i % 3));
      if (q.t === "asp2") { const r = SPN.find((x) => x[2] === q.ans)!; expect(q.opts.filter((o) => r[3].includes(o))).toEqual([]); }
      if (q.t === "asp3") { const item = q.sub.match(/‘([^’]+)’/)![1]; const wrong = SPN.filter((x) => x[3].includes(item)).map((x) => x[0] + " " + x[1]); expect(q.opts.filter((o) => wrong.includes(o))).toEqual([]); }
    }
  });
  it("짝 맞추기에서 헷갈리는 짝(토끼·소, 테니스·배드민턴)이 같이 나오지 않아요", () => {
    for (let i = 0; i < 300; i++) {
      for (const rows of [FOOD, HOME, SPN] as [string, string, string, string[]][][]) {
        const r = apartRows(rows, 4);
        for (const a of r) for (const b of r) expect(a[3].includes(b[2])).toBe(false);
      }
    }
  });
  it("‘음식’과 ‘과일’로 나누는 분류 문제가 없어요", () => {
    for (let i = 0; i < 400; i++) {
      const q = genIx("h", 2 + (i % 2), ["trace", "match", "order", "tiles", "keypad", "findall", "listen"]);
      if (q && q.t === "h:cat") expect(/음식/.test(q.sub) && /과일/.test(q.sub)).toBe(false);
    }
  });
});
