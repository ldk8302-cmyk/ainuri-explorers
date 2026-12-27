import { describe, expect, test, beforeEach } from "vitest";
const mem: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => mem[k] ?? null, setItem: (k: string, v: string) => { mem[k] = String(v); }, removeItem: (k: string) => { delete mem[k]; } };
import { GROUPS, GROUP_BY, REG } from "../../src/data/regions";
import { STK, STK_BY, STK_GROUP, GOLD_RATE, randomSticker, groupDone } from "../../src/data/stickers";
import { blank } from "../../src/game/player";
import { finishStage, startStage, nextQuestion, recordDone } from "../../src/game/stage";
import { themeQ, THEMES } from "../../src/quiz/themes";
import { genLevel } from "../../src/quiz/levels";
import { finish, validate } from "../../src/quiz";
import { smartHint } from "../../src/quiz/hint";
import { runPath, JOBS } from "../../src/quiz/life";
import { DAYS, hw } from "../../src/quiz/timecal";
import { BOX_MAX, boxesLeft, giveSticker, masterSticker, surpriseBox, takeStkNews, bonusPlay } from "../../src/game/extras";
import { today } from "../../src/core/util";
import { FRIENDS, funQ } from "../../src/quiz/fun";

beforeEach(() => { for (const k of Object.keys(mem)) delete mem[k]; takeStkNews(); });
const quiet = (id: string) => { const p = blank(id); p.n = "테스트"; p.day = today(); p.th = 1; p.tm = 1; p.tj = 1; p.gk = 1; p.dg = 5; return p; };
const gen = (k: string, n = 150) => { const out = []; for (let d = 1; d <= 5; d++) for (let i = 0; i < n; i++) { const raw = themeQ(k, d); out.push(finish(raw.s, raw)); } return out; };

// 그림(HTML) 읽기: 칸 · 프로그램
const strip = (s: string) => s.replace(/\uFE0F/g, "");
function board(big: string) {
  const cells = [...big.matchAll(/<i class="([^"]*)">(.*?)<\/i>/g)].map((m) => ({ cls: m[1], v: strip(m[2]) }));
  const n = Math.round(Math.sqrt(cells.length));
  const at = (i: number): [number, number] => [i % n, Math.floor(i / n)];
  const me = at(cells.findIndex((c) => c.v === "🤖"));
  const goalI = cells.findIndex((c) => c.v === "⭐");
  const walls = cells.map((c, i) => (c.v === "🌳" ? at(i) : null)).filter(Boolean) as [number, number][];
  return { n, cells, me, goal: goalI >= 0 ? at(goalI) : null, walls };
}
const DIR: Record<string, "R" | "L" | "U" | "D"> = { "➡": "R", "⬅": "L", "⬆": "U", "⬇": "D" };
const toPath = (s: string) => [...strip(s)].filter((c) => c in DIR).map((c) => DIR[c]);

describe("12단계: 🤖 코딩 놀이", () => {
  test("과목별 연습에 코딩 버튼(숨은 주제 묶음)이 있고, 코딩 문제만 나와요", () => {
    expect(GROUP_BY.code.hide).toBe(true);
    const p = quiet("pc"); const S = startStage(p, "x", false, "code");
    for (let i = 0; i < 10; i++) { const q = nextQuestion(S, p); expect(q.t).toMatch(/^t:(r|robot|steps)/); S.pts += 10; recordDone(S, p, true); }
    expect(REG.filter((r) => r.th.includes("code2")).length).toBeGreaterThanOrEqual(2);
  });
  test("문제가 항상 올바르고 종류가 다양해요", () => {
    const qs = gen("code2");
    for (const q of qs) { expect(validate(q), `${q.t} ${q.sub}`).toBeNull(); expect(q.sub).not.toMatch(/undefined|NaN/); }
    const kinds = new Set(qs.map((q) => q.t));
    for (const t of ["t:rgo", "t:rmaze", "t:rloop", "t:rbug", "t:rshort", "t:ralgo", "t:rcond", "t:rcount"]) expect(kinds.has(t), t).toBe(true);
    expect(new Set(qs.map((q) => q.key)).size).toBeGreaterThan(200);
  });
  test("명령 따라가기 · 길 찾기 · 가장 짧은 길 · 버그 · 화살표 개수: 정답이 정말 맞고 하나뿐이에요", () => {
    for (const q of gen("code2", 250)) {
      if (q.t === "t:rgo") {
        const b = board(q.big), prog = /<div class="prog">(.*?)<\/div>/.exec(q.big)![1];
        const e = runPath(b.n, b.me, toPath(prog))!;
        expect(e).not.toBeNull();
        expect(b.cells[e[1] * b.n + e[0]].v).toBe(strip(q.ans.split(" ")[0]));
      }
      if (q.t === "t:rmaze") {
        const b = board(q.big);
        const ok = q.opts.filter((o) => { const e = runPath(b.n, b.me, toPath(o), b.walls); return !!e && e[0] === b.goal![0] && e[1] === b.goal![1]; });
        expect(ok).toEqual([q.ans]);
      }
      if (q.t === "t:rshort") {
        const b = board(q.big);
        for (const o of q.opts) { const e = runPath(b.n, b.me, toPath(o))!; expect(e).toEqual(b.goal); }
        const L = q.opts.map((o) => toPath(o).length), min = Math.min(...L);
        expect(L.filter((x) => x === min).length).toBe(1);
        expect(toPath(q.ans).length).toBe(min);
      }
      if (q.t === "t:rbug") {
        const b = board(q.big), prog = toPath(/<div class="prog">(.*?)<\/div><\/div>$/.exec(q.big)![1]);
        const k = Number(q.ans.replace("번째", "")) - 1;
        // 정답 화살표만 고치면 ⭐에 가고, 다른 화살표 하나를 어떻게 바꿔도 안 돼요
        const fixes = prog.map((_, j) => (["R", "L", "U", "D"] as const).some((d) => { const p2 = [...prog]; p2[j] = d; const e = runPath(b.n, b.me, p2); return !!e && e[0] === b.goal![0] && e[1] === b.goal![1]; }));
        expect(fixes[k]).toBe(true);
        expect(fixes.filter(Boolean).length).toBe(1);
      }
      if (q.t === "t:rcount") {
        const b = board(q.big), arrow = /(➡|⬅|⬆|⬇)/.exec(q.sub)![1];
        const dx = Math.abs(b.goal![0] - b.me[0]), dy = Math.abs(b.goal![1] - b.me[1]);
        expect(Number(q.ans)).toBe(arrow === "➡" || arrow === "⬅" ? dx : dy);
      }
      if (q.t === "t:rloop3") { const [, r, m] = /➡️ (\d)칸 가기를 (\d)번/.exec(q.sub)!; expect(q.ans).toBe(Number(r) * Number(m) + "칸"); }
    }
  });
});

describe("12단계: 📅 시간·달력 · 🛒 돈·가게 놀이 · 👩‍🚒 직업 탐험", () => {
  test("주제별 연습에 세 주제가 보이고, 그 주제 문제만 나와요", () => {
    const shown = GROUPS.filter((g) => !g.hide).map((g) => g.name);
    for (const n of ["시계 읽기", "달력·날짜", "돈 세기", "세계 여행", "유명한 곳", "위인"]) expect(shown).toContain(n);
    for (const n of ["세계 나라", "우리나라"]) expect(shown).not.toContain(n);
    const want: Record<string, RegExp> = { clock: /^t:ck/, cal: /^t:c(?!k)/, shop: /^t:[mr]/, "shop-slip": /^t:r/, "world-money": /^t:wm/ };
    for (const g of Object.keys(want)) {
      const p = quiet("p" + g); const S = startStage(p, "x", false, g);
      for (let i = 0; i < 10; i++) { const q = nextQuestion(S, p); expect(q.t, g).toMatch(want[g]); S.pts += 10; recordDone(S, p, true); }
    }
  });
  test("문제가 항상 올바르고, 정답 계산이 맞아요", () => {
    for (const k of ["cal", "shop", "job2"]) {
      const qs = gen(k);
      for (const q of qs) { expect(validate(q), `${q.t} ${q.sub}`).toBeNull(); expect(q.sub).not.toMatch(/undefined|NaN|은\(는\)|이\(가\)/); }
      expect(new Set(qs.map((q) => q.key)).size, k).toBeGreaterThan(80);
    }
    for (const q of gen("cal", 200)) {
      if (q.t === "t:cday") {
        const today_ = DAYS.findIndex((d) => q.sub.includes(`오늘은 ${d}`) || q.sub.includes(`“오늘은 ${d}`));
        const off = q.sub.includes("내일은") ? 1 : q.sub.includes("어제는") ? -1 : q.sub.includes("모레는") ? 2 : -2;
        expect(q.ans).toBe(DAYS[(today_ + off + 7) % 7]);
      }
      if (q.t === "t:ccal2") { const [, n] = /(\d+)일\(동그라미\)/.exec(q.sub)!; const off = q.sub.includes("내일은") ? 1 : q.sub.includes("어제는") ? -1 : q.sub.includes("모레는") ? 2 : 7; expect(q.ans).toBe(Number(n) + off + "일"); }
    }
    const W = (t: string) => Number(t.replace(/[^\d]/g, ""));
    for (const q of gen("shop-mart", 300)) {
      const tags = [...String(q.big).matchAll(/<small>([\d,]+)원<\/small>/g)].map((m) => W(m[1])), pay = [...String(q.big).matchAll(/art\/money\/(\d+)/g)].reduce((n, m) => n + Number(m[1]), 0);
      if (q.t === "t:mchange") expect(W(q.ans)).toBe(pay - tags[0]);
      if (q.t === "t:msum") expect(W(q.ans)).toBe(tags[0] + tags[1]);
      if (q.t === "t:mcan") expect(tags.filter((t) => t <= pay).length).toBe(1);
    }
  });
  test("직업 탐험: 친구가 주인공이고 조사가 자연스러워요", () => {
    const qs = gen("job2", 200).filter((q) => q.t === "t:jfr" || q.t === "t:jwant" || q.t === "t:jtool" || q.t === "t:jsay");
    expect(qs.length).toBeGreaterThan(50);
    for (const q of qs) expect(FRIENDS.some((f) => q.sub.includes(f)), q.sub).toBe(true);
    const fr = qs.find((q) => q.t === "t:jfr" && q.sub.includes("소방관"));
    if (fr) expect(fr.sub).toMatch(/소방관이 되면/);
    expect(JOBS.map((j) => j.n)).toEqual(expect.arrayContaining(["소방관", "의사", "요리사"]));
  });
  test("힌트는 정답을 알려 주지 않아요", () => {
    for (const k of ["code2", "cal", "shop", "job2"]) for (const q of gen(k, 40)) {
      const h = smartHint(q);
      expect(h.length, q.t).toBeGreaterThan(8);
      if (q.ans.length >= 2 && !/^\d/.test(q.ans)) expect(h.includes(q.ans), `${q.t} ${h}`).toBe(false);
    }
  });
});

describe("12단계: 스티커 · 깜짝 상자", () => {
  test("스티커 종류가 늘었고 id는 서버 규칙(소문자+숫자, 300개 이하)에 맞아요", () => {
    expect(STK.length).toBeGreaterThanOrEqual(100); expect(STK.length).toBeLessThanOrEqual(300); // 서버는 한 사람당 300개까지 저장
    for (const s of STK) expect(s[0]).toMatch(/^[a-z][a-z0-9]{1,3}$/);
    expect(new Set(STK.map((s) => s[0])).size).toBe(STK.length);
    for (const g of ["dino", "car", "sea", "fairy"]) expect(STK.filter((s) => s[3] === g).length, g).toBe(8);
    expect(STK.filter((s) => s[3] === "gold").length).toBe(19); // 기발한 스티커 5 · 40단계: Pu언니 희귀 3장 · 41단계: 코로 희귀 1장 · 이야기책 친구 2장
    expect(STK_GROUP.length).toBe(21); // 웃긴 묶음 5 · 📖 이야기책 친구 · // 39단계 💗 Pu언니 · 41단계 🐱 코로
  });
  test("💎 희귀(반짝) 스티커는 가끔만 나와요", () => {
    let gold = 0; const N = 4000;
    for (let i = 0; i < N; i++) if (STK_BY[randomSticker([])][3] === "gold") gold++;
    expect(gold / N).toBeGreaterThan(GOLD_RATE * 0.6); expect(gold / N).toBeLessThan(GOLD_RATE * 1.5);
    expect(STK_BY[randomSticker([], () => 0.1)][3]).toBe("gold");
    expect(STK_BY[randomSticker([], () => 0.5)][3]).not.toBe("gold");
  });
  test("한 묶음을 다 모으면 꾸미기 선물 + 놀이 기회 +1(한 번만)", () => {
    const p = quiet("pg");
    const dino = STK.filter((s) => s[3] === "dino").map((s) => s[0]);
    dino.slice(0, 7).forEach((id) => giveSticker(p, id));
    expect(takeStkNews()).toEqual([]);
    const own = p.own.length, pt = p.pt;
    giveSticker(p, dino[7]);
    expect(groupDone(p.stk, "dino")).toBe(true);
    const news = takeStkNews();
    expect(news.join(" ")).toMatch(/공룡 스티커 다 모았어요/);
    expect(p.own.length > own || p.pt > pt).toBe(true); expect(bonusPlay(p.id)).toBe(1);
    expect(giveSticker(p, dino[7])).toBe(false); expect(takeStkNews()).toEqual([]);
  });
  test("주제 연습 80점 이상 → 주제 박사 스티커(처음 한 번)", () => {
    const p = quiet("pm");
    expect(masterSticker(p, "code", 70)).toBeNull();
    expect(masterSticker(p, "code", 80)).toMatch(/코딩 박사/); expect(p.stk).toContain("xc");
    expect(masterSticker(p, "code", 100)).toBeNull();
    const S = startStage(p, "x", false, "shop"); S.pts = 90; const r = finishStage(S, p);
    expect(r.lines.join(" ")).toMatch(/꼬마 사장님/); expect(p.stk).toContain("xs");
  });
  test("깜짝 상자: 이벤트가 있으면 열리고, 하루 3개까지", () => {
    const p = quiet("pb");
    for (let i = 0; i < BOX_MAX; i++) expect(surpriseBox(p)).toBeTruthy();
    expect(surpriseBox(p)).toBeNull(); expect(boxesLeft(p.id)).toBe(0);
    expect(boxesLeft(p.id, "2099-01-01")).toBe(BOX_MAX);
    // 100점 단계 → 결과에 깜짝 상자
    const q = quiet("pb2"); const S = startStage(q, "x", true, undefined, 0); S.pts = 100;
    const r = finishStage(S, q); expect(r.ev!.length).toBeGreaterThan(0); expect(r.box).toBeTruthy();
    // 찍기 단계는 상자도 없어요
    const z = quiet("pb3"); const Z = startStage(z, "x", true, undefined, 0); Z.pts = 100; Z.gs = 3;
    expect(finishStage(Z, z).box).toBeUndefined();
  });
});

describe("문제에는 실제 반 친구 이름이 나오지 않아요", () => {
  test("모든 문제의 친구는 지어낸 이름이에요", () => {
    const real = ["지아", "유하", "현서", "로운", "시우", "지우", "재이", "주환", "하린", "하율", "채빈", "도현", "소민", "채이"];
    // 새로운 · 지우개 · 도현(도형) 같은 낱말은 이름이 아니에요: 앞이 한글이 아니고, 뒤에 이름 토씨가 올 때만 봐요
    const is = new RegExp(`(?<![가-힣])(${real.join("|")})(?=$|[^가-힣]|(이는|이가|이의|이와|는 |가 |의 |와 |은 |이 |에게|야|아))`);
    for (const f of FRIENDS) expect(real).not.toContain(f);
    const bad = new Set<string>(), see = (q: any) => { const t = [q.sub, q.voice, q.ans, ...(q.opts || []), q.x?.say, q.x?.hint].filter((x) => typeof x === "string").join(" / ").replace(/<[^>]*>/g, " "); if (is.test(t)) bad.add(t.slice(0, 80)); };
    for (const s of ["h", "m", "e", "s", "a", "c"] as const) for (let l = 1; l <= 5; l++) for (const h of [false, true]) for (let i = 0; i < 250; i++) { try { see(genLevel(s, l, -1, h)); } catch { /* 어려운 단계가 없는 과목 */ } }
    for (const k of Object.keys(THEMES)) for (let i = 0; i < 200; i++) see(themeQ(k as any, 1 + (i % 5)));
    for (let i = 0; i < 2000; i++) { const q = funQ((["h", "m", "e", "s", "a"] as const)[i % 5], 1 + (i % 5)); if (q) see(q); }
    expect([...bad]).toEqual([]);
  });
});

import { TEACHERS, setTeachers, teaName, BASE_TEACHERS } from "../../src/data/regions";
import { breakTalk, warnTalk } from "../../src/game/teacher";
describe("12단계: 반마다 그 반 선생님 이름", () => {
  test("이름만 써도 ‘선생님’이 붙고, 빈 칸은 기본 이름", () => {
    expect(teaName("민지")).toBe("민지 선생님"); expect(teaName("민지 선생님")).toBe("민지 선생님"); expect(teaName("<>")).toBeNull();
    setTeachers(["민지", ""], false);
    expect(TEACHERS.map((t) => t.n)).toEqual(["민지 선생님", "부담임 선생님"]);
    setTeachers([], true);
    expect(TEACHERS.map((t) => t.n)).toEqual(BASE_TEACHERS);
  });
  test("쉬는 시간 말은 누리가 해요(선생님은 오늘의 미션에서만)", () => {
    expect(breakTalk()).not.toMatch(/선생님/); expect(warnTalk()).toMatch(/^10분 뒤/);
  });
});
