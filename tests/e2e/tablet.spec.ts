import { test, expect, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { closeStamp, enter, LOCAL } from "./helpers";

const DIR = "shots/tablet";
mkdirSync(DIR, { recursive: true });
const SIZES: [string, number, number][] = [["아이패드-세로", 768, 1024], ["아이패드-가로", 1024, 768], ["갤럭시탭-세로", 800, 1280], ["갤럭시탭-가로", 1280, 800]];

/** 가운데 고정·옆으로 안 밀림 확인 */
async function steady(p: Page) {
  const r = await p.evaluate(() => {
    window.scrollTo(300, window.scrollY);
    document.documentElement.scrollLeft = 300;
    const a = document.getElementById("app")!.getBoundingClientRect();
    return {
      sx: window.scrollX, sw: document.documentElement.scrollWidth, iw: innerWidth,
      left: Math.round(a.left), right: Math.round(innerWidth - a.right),
      ta: getComputedStyle(document.documentElement).touchAction, tb: getComputedStyle(document.body).touchAction
    };
  });
  expect(r.sx).toBe(0);
  expect(r.sw).toBeLessThanOrEqual(r.iw);
  expect(Math.abs(r.left - r.right)).toBeLessThanOrEqual(2); // 가운데
  expect(r.ta).toBe("pan-y");
  expect(r.tb).toBe("pan-y");
}

test.describe("태블릿: 세로·가로 모두 가운데 고정", () => {
  for (const [name, w, h] of SIZES) {
    test(name, async ({ browser }, ti) => {
      test.skip(ti.project.name !== "w390", "한 번만 실행");
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
      const p = await ctx.newPage();
      await p.goto(LOCAL);
      expect(await p.locator('meta[name=viewport]').getAttribute("content")).toContain("user-scalable=no");
      await steady(p);
      await enter(p, "태블릿", "f");
      await steady(p);
      await p.screenshot({ path: `${DIR}/${name}-홈.png` });
      await p.locator("[data-act=start][data-arg=m]").click();
      await expect(p.locator(".qtext")).toBeVisible();
      await steady(p);
      // 끌기 문제도 그대로 돼요(끄는 칸은 touch-action: none)
      expect(await p.evaluate(() => (window as any).__kk.demoIx("m", 1, "m:dots"))).toBe(true);
      await expect(p.locator("[data-drag]").first()).toHaveCSS("touch-action", "none");
      await p.screenshot({ path: `${DIR}/${name}-문제.png` });
      await p.goto(LOCAL);
      await closeStamp(p);
      await p.locator("[data-act=tab][data-arg=shop]").click();
      await steady(p);
      await ctx.close();
    });
  }
});
