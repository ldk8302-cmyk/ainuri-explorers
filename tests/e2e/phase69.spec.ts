import { test, expect } from "@playwright/test";
import { LOCAL, enter, toLearn, quizNow } from "./helpers";

test.setTimeout(90_000);

test("과학 단계 고르기: 다섯 단계 제목 · 기본과 도전", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "과학반"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="s"]').first().click();
  const t = await p.locator("#lvm .lvt").allInnerTexts();
  ["자연 탐험", "신기한 과학", "과학 원리", "재미있는 실험", "꼬마 과학자"].forEach((x, i) => expect(t[i]).toContain(x));
  await p.locator('[data-act=lvMode][data-arg="s:1"]').click(); await expect(p.locator(".hstk span")).toHaveCount(6);
  await p.locator('[data-act=lvGo][data-arg="s:4"]').click(); await quizNow(p); await expect(p.locator(".lvchip")).toBeVisible();
  expect(await p.evaluate(() => (window as any).__kk.play.currentStage().lh)).toBe(true);
});

test("그림이 많은 과학 문제: 카드와 보기가 화면 밖으로 나가지 않아요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "실험반"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="s"]').first().click(); await p.locator('[data-act=lvGo][data-arg="s:1"]').click(); await quizNow(p);
  const W = p.viewportSize()!.width;
  for (const [l, t, h] of [[2, "n2fmatch", 0], [2, "u2wshade", 1], [3, "u3afair", 1], [3, "u3alife", 1], [4, "u4fvolm", 1], [4, "u4fshbig", 1], [5, "u5worder", 1], [5, "u5alayer", 1]] as const) {
    await p.evaluate(([l, t, h]) => (window as any).__kk.demoLv("s", l, "lv:" + t, "", !!h), [l, t, h] as const);
    await expect(p.locator("svg.sci, svg.scene").first()).toBeVisible();
    const out = await p.locator(".card.play svg.scene, .card.play .tile, .card.play .opt").evaluateAll((els, W) => els.filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.left < 0 || b.right > W); }).length, W);
    expect(out, t).toBe(0);
    if (t === "u3alife") { const b = await p.locator(".f-order .tile").evaluateAll((e) => e.map((x) => Math.round(x.getBoundingClientRect().top))); expect(new Set(b).size, "카드가 두 줄").toBeLessThanOrEqual(2); }
  }
});
