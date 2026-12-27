import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, info, solveIx, toLearn, quizNow } from "./helpers";

test.setTimeout(120_000);
const open = async (p: Page, n: string) => { await p.goto(LOCAL); await enter(p, n); await toLearn(p); await p.locator('[data-act=lvpick][data-arg="c"]').first().click(); };
const demo = (p: Page, l: number, t: string, h: boolean) => p.evaluate(([l, t, h]) => (window as any).__kk.demoLv("c", l, "lv:" + t, "", h), [l, t, h] as const);

test("코딩 단계 고르기: 다섯 단계 제목 · 기본과 도전", async ({ page: p }) => {
  await open(p, "코딩반");
  const t = await p.locator("#lvm .lvt").allInnerTexts();
  ["코딩 첫걸음", "순서 놀이", "규칙과 반복", "문제 해결", "꼬마 코딩 박사"].forEach((x, i) => expect(t[i]).toContain(x));
  await p.locator('[data-act=lvMode][data-arg="c:1"]').click(); await expect(p.locator(".hstk span")).toHaveCount(6);
  await p.locator('[data-act=lvGo][data-arg="c:4"]').click(); await quizNow(p); await expect(p.locator(".lvchip")).toBeVisible();
  expect(await p.evaluate(() => (window as any).__kk.play.currentStage().lh)).toBe(true);
});

const solveAll = (name: string, list: [number, string, boolean][]) => test(name, async ({ page: p }) => {
  await open(p, "로봇반"); await p.locator('[data-act=lvGo][data-arg="c:1"]').click(); await quizNow(p);
  for (const [l, t, h] of list) {
    expect(await demo(p, l, t, h), t).toBe(true);
    const q = (await info(p))!; await solveIx(p, q, !q.x.free && !q.x.make); await expect(p.locator(".fb.good"), t).toBeVisible();
  }
});
solveAll("명령 놓기: 틀린 길로 가 보고 다시 해도 돼요 · 고치기 · 되풀이 · 색 발판", [[1, "c1dgo", false], [2, "c2sjump", false], [4, "c4ffix", false], [5, "c5irule", false], [3, "x3lstair", true], [4, "x4fix", true], [5, "x5scombo", true]]);
solveAll("나만의 게임과 만화 영화: 만들고 움직여요", [[5, "c5sgame", false], [5, "x5sgame", true], [5, "c5sfree", false], [2, "c2sanim", false], [3, "x3lanim", true], [5, "x5smovie", true]]);

test("지도와 카드가 화면 밖으로 나가지 않고 그림이 모두 보여요", async ({ page: p }) => {
  const miss: string[] = []; p.on("response", (r) => { if (r.status() >= 400 && /art\//.test(r.url())) miss.push(r.url()); });
  await open(p, "지도반"); await p.locator('[data-act=lvGo][data-arg="c:1"]').click(); await quizNow(p);
  const W = p.viewportSize()!.width;
  for (const [l, t, h] of [[1, "x1dface", 1], [1, "x1smix", 1], [2, "x2smeet", 1], [2, "x2sgetord", 1], [3, "x3lend", 1], [3, "x3lbody", 1], [4, "x4fmaze", 1], [4, "x4fbug", 1], [4, "c4fswap", 0], [5, "x5irule", 1], [5, "x5irulew", 1], [5, "c5sfree", 0]] as const) {
    expect(await demo(p, l, t, !!h), t).toBe(true); await expect(p.locator(".card.play .quiz, .card.play svg").first()).toBeVisible(); await p.waitForTimeout(400);
    const out = await p.locator(".card.play svg.cbd, .card.play .tile, .card.play .opt, .card.play .ccard, .card.play .cslot, .card.play .acard, .card.play .apick button, .card.play .sitem").evaluateAll((els, W) => els.filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.left < 0 || b.right > W); }).length, W);
    expect(out, t).toBe(0);
  }
  expect(miss).toEqual([]);
});
