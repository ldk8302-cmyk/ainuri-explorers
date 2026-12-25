import { expect, test, type Page } from "@playwright/test";
import { closeStamp, enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";

/** 🧭 84단계: 나침반 섬 놀이 — 시계 맞추기 · 길 찾기 · 짝 기억하기 · 글 카드 나누기 · 요일 기차
 *  (그림이 오기 전에도 시험할 수 있게, 열려 있는 이야기 속에 새 놀이를 끼워 넣어요) */
const tap = (p: Page, a: string) => p.locator(`.quest [data-act=q][data-arg="${a}"]`).click({ force: true });
const g = (p: Page) => p.evaluate(() => JSON.parse(JSON.stringify((window as any).__kk.quest()?.g || null)));
async function open(p: Page, step: object) {
  await p.goto(LOCAL); await enter(p, "나침반"); await closeStamp(p);
  await toMap(p); await p.locator('.reg[data-arg="0"]').click(); await p.locator("#regm [data-act=regGo]").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
  await p.evaluate((s) => { const x = (window as any).__kk.quest(); x.list = [x.list[0], { part: 2, ...s }, x.list[x.list.length - 1]]; }, step);
  await tap(p, "next"); await noHorizontalOverflow(p);
}
const inside = (p: Page, sel: string) => p.evaluate((q) => { const s = document.querySelector(".qstage")!.getBoundingClientRect(); return [...document.querySelectorAll(q)].filter((e) => { const r = e.getBoundingClientRect(); return r.top < s.top - 1 || r.bottom > s.bottom + 1 || r.left < s.left - 1 || r.right > s.right + 1; }).length; }, sel);
const passed = (p: Page) => p.waitForFunction(() => (window as any).__kk.quest()?.i === 2, null, { timeout: 15_000 });

test("시계 맞추기: 틀리면 힌트, 맞히면 다음 시간", async ({ page: p }) => {
  await open(p, { k: "clock", say: "숫자를 눌러 짧은바늘을 옮겨요.", todo: [{ h: 8, say: "일어나는 시간은 여덟 시예요." }, { h: 12, say: "점심 먹는 시간은 열두 시예요." }], hint: "짧은바늘을 맞춰 봐요.", done: "다 했어요!" });
  expect(await inside(p, ".qdial button")).toBe(0);
  await tap(p, "n:3"); await expect(p.locator(".qsay.tip")).toContainText("짧은바늘");
  await p.waitForFunction(() => !(window as any).__kk.quest().g.bad); await tap(p, "n:8");
  await p.waitForFunction(() => (window as any).__kk.quest().g.i === 1); await expect(p.locator(".qgoal")).toContainText("열두 시"); await tap(p, "n:12"); await passed(p);
});
test("길 찾기: 벽은 못 지나가고, 셋을 모두 주워야 도착해요", async ({ page: p }) => {
  await open(p, { k: "maze", say: "화살표를 눌러 길을 찾아요.", who: "nuri", goal: "house", w: 5, h: 5, get: "acorn", done: "도착했어요!" });
  expect(await inside(p, ".qmaze, .qpad button")).toBe(0);
  const m = await g(p), W = 5, D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const wall = m.wall[m.at].findIndex((x: boolean) => x); await tap(p, "g:" + wall); expect((await g(p)).at).toBe(m.at);
  const way = (a: number, b: number) => { const from = new Map<number, [number, number]>([[a, [-1, -1]]]), q = [a]; while (q.length) { const c = q.shift()!; for (let d = 0; d < 4; d++) { const n = c + D[d][0] + D[d][1] * W; if (!m.wall[c][d] && !from.has(n)) { from.set(n, [c, d]); q.push(n); } } } const l: number[] = []; for (let c = b; c !== a; c = from.get(c)![0]) l.unshift(from.get(c)![1]); return l; };
  let at = m.at; for (const d of way(at, m.goal)) await tap(p, "g:" + d); at = m.goal;
  if ((await g(p)).get.length) await expect(p.locator(".qsay.tip")).toContainText("주울 것");
  for (const x of [...(await g(p)).get, m.goal]) { for (const d of way(at, x)) await tap(p, "g:" + d); at = x; }
  await passed(p);
});
test("짝 기억하기: 다르면 다시 덮이고, 모두 찾으면 끝나요", async ({ page: p }) => {
  await open(p, { k: "pairs", say: "똑같은 그림끼리 짝지어요.", pics: ["apple", "banana", "drum", "piano", "fish", "hen"], hint: "", done: "모두 찾았어요!" });
  expect(await inside(p, ".qmem button")).toBe(0);
  const it: string[] = (await g(p)).it, no = it.findIndex((x) => x !== it[0]);
  await tap(p, "f:0"); await tap(p, "f:" + no); await expect(p.locator(".qmem .up")).toHaveCount(2); await expect(p.locator(".qmem .up")).toHaveCount(0);
  for (const x of [...new Set(it)]) { const n = (await g(p)).got.length; await tap(p, "f:" + it.indexOf(x)); await tap(p, "f:" + it.lastIndexOf(x)); if (n < 10) await p.waitForFunction((n) => (window as any).__kk.quest().g?.got?.length > n, n); }
  await passed(p);
});
test("글 카드 나누기와 요일 기차", async ({ page: p }) => {
  test.setTimeout(60_000);
  await open(p, { k: "sort", say: "고운 말과 미운 말을 나누어요.", items: [{ txt: "같이 놀자", b: 0 }, { txt: "저리 가", b: 1 }], bins: [{ txt: "꽃밭", col: "#ffd6e6" }, { txt: "휴지통", col: "#dde" }], hint: "들으면 어떤 마음일까요?", done: "잘했어요!" });
  await expect(p.locator(".qword")).toHaveText("같이 놀자"); expect(await inside(p, ".qword, .qbin")).toBe(0);
  await tap(p, "b:0"); await expect(p.locator(".qchip")).toHaveText("같이 놀자"); await tap(p, "b:1"); await passed(p);
  await p.evaluate(() => { const x = (window as any).__kk.quest(); x.list = [x.list[0], { part: 2, k: "trail", say: "월요일부터 차례대로 눌러요!", who: "hen", n: 7, marks: [..."월화수목금토일"], done: "이어졌어요!" }, x.list[2]]; x.i = 0; x.end = false; x.lock = false; });
  await tap(p, "next"); await expect(p.locator(".qt b").first()).toHaveText("월");
  for (let j = 1; j <= 7; j++) await tap(p, "t:" + j);
  await passed(p);
});
