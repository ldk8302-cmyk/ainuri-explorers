import { describe, it, expect } from "vitest";
import { MATH, CUBE, sino } from "../../src/quiz/lvmath";
import { LV_INFO } from "../../src/quiz/levels";
import { finish, validate } from "../../src/quiz/index";
import { wayOf } from "../../src/quiz/hint";
import { skillOf } from "../../src/game/skills";
import { DOT_PICS } from "../../src/art/mathArt";
import { newIx } from "../../src/game/stage";
import { ixAct } from "../../src/ui/widgets";

const N = 120;
const QS = MATH.flatMap((rows, l) => rows.flatMap((r) => [...Array(N)].map(() => ({ lv: l + 1, d: r.d, q: finish("m", r.g()) as any }))));
const of = (...t: string[]) => QS.filter((x) => t.includes(x.q.t)).map((x) => x.q);
const nums = (s: string) => (s.replace(/<small[\s\S]*?<\/small>/g, "").replace(/<[^>]*>/g, " ").match(/\d+/g) || []).map(Number);
const calc = (s: string) => { const m = s.replace(/<[^>]*>/g, "").match(/(\d+) ([+−]) (\d+)/)!; return m[2] === "+" ? +m[1] + +m[3] : +m[1] - +m[3]; };
const plain = (s: string) => String(s).replace(/<[^>]*>/g, "").trim();

describe("65단계: 수학 다섯 단계", () => {
  it("제목이 선생님이 정한 다섯 가지예요", () => {
    expect(LV_INFO.m.map((x) => x.title)).toEqual(["숫자 탐험", "연산 놀이", "도형 놀이", "규칙 찾기", "생각 쑥쑥"]);
  });
  it("모든 문제가 규칙에 맞고, 풀이 방법과 약한 곳 분류가 있어요", () => {
    const bad = new Set<string>();
    for (const { q } of QS) {
      const v = validate(q);
      if (v) bad.add(q.t + " " + v);
      if (!skillOf("m", q.t)) bad.add("분류 " + q.t);
      if (q.t.startsWith("lv:") && !q.x?.ox && !/m(add|sub|sub2)$/.test(q.t) && !wayOf(q)) bad.add("힌트 " + q.t);
      if (/undefined|NaN|null/.test(q.sub + q.big + q.opts.join() + (q.voice || ""))) bad.add("빈 값 " + q.t);
    }
    expect([...bad]).toEqual([]);
  });
  it("세 자리 수 견주기: 아무리 여러 번 만들어도 보기 세 개가 모두 달라요", () => {
    const g = MATH.flat().find((r) => (r.g() as any).t === "lv:mbig3")!.g;
    for (let i = 0; i < 20000; i++) { const o = (g() as any).opts as string[]; expect(new Set(o).size === 3, o.join()).toBe(true); }
  });
  it("단계마다 20가지가 넘고, 쉬운 것부터 어려운 것까지 있어요", () => {
    for (const rows of MATH) { expect(rows.length).toBeGreaterThanOrEqual(20); expect(rows.every((r) => r.d)).toBe(true); expect(new Set(rows.map((r) => r.d)).size).toBeGreaterThanOrEqual(4); }
  });
  it("셈 문제의 답을 다시 계산해도 똑같아요", () => {
    for (const q of of("lv:madd", "lv:msub", "lv:msub2", "lv:mzero2", "lv:m2ten")) expect(Number(q.ans), q.big).toBe(calc(q.big));
    for (const q of of("lv:mcalc")) expect(q.x.n, q.big).toBe(calc(q.big));
    for (const q of of("trace:msum")) expect(q.x.g, q.big).toBe(String(calc(q.big)));
    for (const q of of("lv:mstrip", "lv:madd2f")) expect(Number(q.ans), q.sub).toBe(calc(q.sub));
    for (const q of of("lv:msum")) q.x.L.forEach((e: string, i: number) => expect(+q.x.R[q.x.m[i]], e).toBe(calc(e)));
    for (const q of of("lv:mox3", "lv:mox5")) { const s = plain(q.big); expect(/맞/.test(q.ans), s).toBe(calc(s) === Number(s.split("= ")[1])); }
    for (const q of of("lv:mexpr")) { const [a, b, c] = nums(q.ans); expect(/\+/.test(q.ans) ? a + b : a - b).toBe(c); expect(q.opts.filter((o: string) => calc(o) !== nums(o)[2])).toEqual([]); }
    for (const q of of("lv:mstep2")) { const [a, b, c] = nums(q.sub); expect(+q.ans).toBe(a - b + c); }
    for (const q of of("lv:mmiss")) { const [a, b] = nums(q.big); expect(+q.ans, q.big).toBe(Math.abs(a - b)); }
    for (const q of of("lv:mstory2", "lv:mstory3")) { const [a, b] = nums(q.sub); expect(q.x.n, q.sub).toBe(/더/.test(q.sub) ? a + b : a - b); }
    for (const q of of("lv:msplit", "lv:msplitk")) { const [t, a] = nums(q.sub); expect(q.f === "keypad" ? q.x.n : +q.ans).toBe(t - a); }
  });
  it("모두 찾기: 맞는 카드는 전부, 틀린 카드는 하나도 안 섞여요", () => {
    for (const q of of("lv:mcomb")) { const n = nums(q.sub)[0]; q.x.cells.forEach((c: string, i: number) => { const [a, b] = nums(c); expect(a + b === n, c + "→" + n).toBe(q.x.hit.includes(i)); }); }
    const U = ["", "하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉"];
    for (const q of of("lv:msame")) {
      const n = nums(q.sub)[0];
      q.x.cells.forEach((c: string, i: number) => { const lab = c.match(/점 (\d+)개/), v = lab ? +lab[1] : /^\d+$/.test(c) ? +c : U.includes(c) ? U.indexOf(c) : [..."영일이삼사오육칠팔구"].indexOf(c); expect(v === n, `${c}→${n}`).toBe(q.x.hit.includes(i)); });
    }
    for (const q of of("lv:mbsort")) { const c = nums(q.sub)[0]; for (const [v, b] of q.x.items) expect(+plain(v) > c ? 1 : 0).toBe(b); }
  });
  it("큰 수: 읽기·견주기·순서·규칙이 맞아요", () => {
    expect([0, 10, 11, 100, 101, 110, 345, 1000, 2300, 9999].map(sino)).toEqual(["영", "십", "십일", "백", "백일", "백십", "삼백사십오", "천", "이천삼백", "구천구백구십구"]);
    for (const q of of("lv:mrd")) q.x.L.forEach((n: string, i: number) => expect(plain(q.x.R[q.x.m[i]])).toBe(sino(+n)));
    for (const q of of("lv:mbig3", "lv:mcmp3", "lv:mcmpn")) expect(+q.ans).toBe((/큰/.test(q.sub) ? Math.max : Math.min)(...q.opts.map(Number)));
    for (const q of of("lv:mplace")) { const [n, d] = nums(q.sub); expect([100, 10, 1].some((u) => Math.floor(n / u) % 10 === d && d * u === +q.ans)).toBe(true); }
    for (const q of of("lv:mriddle")) { const [, t, o] = nums(q.sub); expect(+q.ans).toBe(t * 10 + o + 1); }
    for (const q of of("trace:mskip")) { const a = nums(q.sub); expect(+q.x.g).toBe(2 * a[2] - a[1]); }
  });
  it("보기 3개 이상(⭕❌·＋−·크기 규칙은 2개), 두 보기가 같아 보이지 않아요", () => {
    for (const { q } of QS) if (!q.f && !q.x?.ox && !/msign|mpats/.test(q.t)) expect(q.opts.length, q.t).toBeGreaterThanOrEqual(3);
    for (const { q } of QS) if (q.opts.length) expect(new Set(q.opts).size, q.t).toBe(q.opts.length);
  });
  it("쌓기나무는 가려져서 안 보이는 나무가 없어요", () => {
    // 왼쪽 앞(r+1)·오른쪽 앞(c+1)·위가 모두 막히면 안 보여요. 대각선 앞(r+1,c+1,k+1)도 가려요
    for (const h of CUBE) h.forEach((row, r) => row.forEach((n, c) => {
      const at = (y: number, x: number, z: number) => (h[y]?.[x] || 0) > z;
      for (let k = 0; k < n; k++) {
        let diag = false; for (let t = 1; t < 5; t++) diag ||= at(r + t, c + t, k + t);
        const seen = [!at(r + 1, c, k), !at(r, c + 1, k), !at(r, c, k + 1)].filter(Boolean).length;
        expect(!diag && seen > 0, JSON.stringify(h) + [r, c, k]).toBe(true);
      }
    }));
  });
  it("점 잇기: 점끼리 겹치지 않고, 차례로 누르면 그림이 나와요", () => {
    for (const p of DOT_PICS) p.pts.forEach((a, i) => p.pts.forEach((b, j) => { if (i < j) expect(Math.hypot(a[0] - b[0], a[1] - b[1]), `${p.name} ${i + 1}-${j + 1}`).toBeGreaterThan(38); }));
    const q = of("lv:mdotg")[0], S: any = { q, ix: newIx() };
    expect(ixAct(S, "d:3")).toBe("bad");
    q.x.pts.forEach((_: unknown, i: number) => expect(ixAct(S, "d:" + i)).toBe(i === q.x.pts.length - 1 ? "done" : "ok"));
  });
});
