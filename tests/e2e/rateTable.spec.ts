import { test, expect, type Page } from "@playwright/test";
import { enter, subj, openTeacher, LOCAL } from "./helpers";

const rec = (p: Page) => p.evaluate(() => { const x: any = Object.values(JSON.parse(localStorage.getItem("kk-p") || "{}"))[0]; return { e: x.q.e[1], a: x.q.a[1], f: Object.keys(x.fq).length }; });
for (const [nm, s, lv, t, go] of [["🎤 말하기", "e", 4, "lv:etsays", "sp:skip"], ["🤸 몸동작", "a", 4, "lv:b4gbal", "mv:skip"]] as const)
  test(`${nm} 문제를 넘어가도 틀린 것으로 세지 않아요`, async ({ page: p }) => {
    await p.addInitScript(() => { (window as any).__kkHear = "?"; });
    await p.goto(LOCAL); await enter(p, "넘어가"); await subj(p, s, lv);
    expect(await p.evaluate(([s, lv, t]) => (window as any).__kk.demoLv(s, lv, t), [s, lv, t] as const)).toBe(true);
    const i = await p.evaluate(() => (window as any).__kk.play.currentStage().i);
    await p.locator(`[data-act=ix][data-arg='${go}']`).click();
    await expect.poll(() => p.evaluate(() => (window as any).__kk.play.currentStage().i)).toBe(i + 1);
    expect(await rec(p)).toEqual({ e: 0, a: 0, f: 0 });
  });

test("📊 정답률 표: 옆으로 밀지 않아도 📄과 지도 칸까지 다 보이고, 📄을 누르면 리포트가 열려요", async ({ page: p }) => {
  const mk = (id: string, n: string, o: object) => [id, { id, n, g: "m", ...o }];
  await p.addInitScript((x) => { if (!localStorage.getItem("kk-p")) localStorage.setItem("kk-p", x); }, JSON.stringify(Object.fromEntries([
    mk("p1", "하나둘셋", { hc: 100, ht: 100, mc: 100, mt: 100, q: { e: [100, 100], s: [100, 100], a: [100, 100] }, hL: 5, mL: 5, done: 144, pg: 144 }),
    mk("p2", "하준", { hc: 1, ht: 1, q: { e: [2, 5], s: [0, 0], a: [3, 3] }, done: 2, pg: 1 })
  ])));
  await p.goto(LOCAL); await expect(p.locator("#nm")).toBeVisible(); await openTeacher(p);
  const w = p.locator(".wrap", { has: p.locator(".ratet") });
  const over = await w.evaluate((e) => e.scrollWidth - e.clientWidth);
  expect(over).toBeLessThanOrEqual(0);
  await p.locator(".ratet .repb").nth(1).click();
  await expect(p.locator(".modal").last()).toContainText("하준");
});
