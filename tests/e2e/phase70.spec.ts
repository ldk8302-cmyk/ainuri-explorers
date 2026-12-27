import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, info, solveIx, toLearn, quizNow } from "./helpers";

test.setTimeout(120_000);
const open = async (p: Page, n: string) => { await p.goto(LOCAL); await enter(p, n); await toLearn(p); await p.locator('[data-act=lvpick][data-arg="a"]').first().click(); };
const demo = (p: Page, l: number, t: string, h = false) => p.evaluate(([l, t, h]) => (window as any).__kk.demoLv("a", l, "lv:" + t, "", h), [l, t, h] as const);

test("예체능 단계 고르기: 다섯 단계 제목 · 기본과 도전", async ({ page: p }) => {
  await open(p, "예술반");
  const t = await p.locator("#lvm .lvt").allInnerTexts();
  ["색깔 놀이", "음악 놀이", "미술 탐험", "몸으로 표현하기", "예술가 도전"].forEach((x, i) => expect(t[i]).toContain(x));
  await p.locator('[data-act=lvMode][data-arg="a:1"]').click(); await expect(p.locator(".hstk span")).toHaveCount(6);
  await p.locator('[data-act=lvGo][data-arg="a:4"]').click(); await quizNow(p); await expect(p.locator(".lvchip")).toBeVisible();
  expect(await p.evaluate(() => (window as any).__kk.play.currentStage().lh)).toBe(true);
});

test("색칠 · 연주 · 몸으로 해요 · 그림 따라 그리기: 틀려도 다시 하고, 다 하면 맞아요", async ({ page: p }) => {
  await open(p, "놀이반"); await p.locator('[data-act=lvGo][data-arg="a:1"]').click(); await quizNow(p);
  for (const [l, t, h] of [[1, "b1cpaint", false], [1, "b1ctpic", false], [2, "b2mxylo", false], [2, "g2mhide", true], [3, "b3tfree", false], [4, "b4gdance", false], [5, "b5thalf", false], [5, "b5mfreem", false], [5, "g5msong", true]] as const) {
    expect(await demo(p, l, t, h), t).toBe(true);
    const q = (await info(p))!; await solveIx(p, q, q.f === "paint" || q.f === "play"); await expect(p.locator(".fb.good"), t).toBeVisible();
  }
});

test("그림이 많은 문제: 화면 밖으로 나가지 않고 그림이 모두 보여요", async ({ page: p }) => {
  const miss: string[] = []; p.on("response", (r) => { if (r.status() >= 400 && /art\//.test(r.url())) miss.push(r.url()); });
  await open(p, "그림반"); await p.locator('[data-act=lvGo][data-arg="a:1"]').click(); await quizNow(p);
  const W = p.viewportSize()!.width;
  for (const [l, t, h] of [[1, "g1cmir", 1], [2, "b2mmood", 0], [2, "g2mkor", 1], [2, "g2mbox", 1], [3, "g3tpunch", 1], [3, "g3tlayer", 1], [4, "b4gsame", 0], [4, "g4gmir", 1], [4, "g4gshade", 1], [5, "b5cart", 0], [5, "b5cartm", 0], [5, "b5cartp", 0], [5, "g5mfree", 1]] as const) {
    expect(await demo(p, l, t, !!h), t).toBe(true); await expect(p.locator(".card.play svg, .card.play .pad").first()).toBeVisible(); await p.waitForTimeout(450); // 가락 만들기는 그림 없이 글자 건반만 있어요
    const out = await p.locator(".card.play svg.scene, .card.play .tile, .card.play .opt, .card.play .pnt, .card.play .pad, .card.play .pcol").evaluateAll((els, W) => els.filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.left < 0 || b.right > W); }).length, W);
    expect(out, t).toBe(0);
  }
  expect(miss).toEqual([]);
});
