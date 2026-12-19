import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, subj, noHorizontalOverflow } from "./helpers";

const demo = (p: Page, s: string, lv: number, t: string) => p.evaluate(([s, lv, t]) => (window as any).__kk.demoLv(s, lv, t), [s, lv, t] as const);
const ans = (p: Page) => p.evaluate(() => { const q = (window as any).__kk.play.currentStage().q; return q.opts.indexOf(q.ans); });

test.describe("19단계: 학습지 순서로 더한 문제", () => {
  test("받침 붙이기·몇 글자·쌍자음·1 큰 수·순서·모양·비교·규칙·몇십·시계·라임이 화면에 잘 나오고 풀려요", async ({ page: p }, ti) => {
    test.setTimeout(120_000);
    await p.goto(LOCAL);
    await enter(p, "학습지");
    await subj(p, "m", 1);
    const list = [["h", 2, "lv:hbat"], ["h", 2, "lv:hsyl"], ["h", 3, "lv:hssang"], ["h", 3, "lv:hssw"], ["m", 1, "lv:mup1"], ["m", 1, "lv:mord1"], ["m", 2, "lv:mflat"], ["m", 2, "lv:msolid"], ["m", 3, "lv:mcmp"], ["m", 3, "lv:mpat"], ["m", 4, "lv:mtenx"], ["m", 4, "lv:mtenr"], ["m", 4, "lv:mclk"], ["m", 5, "lv:mclk30"], ["e", 3, "lv:erhyme"]] as const;
    for (const [s, lv, t] of list) {
      expect(await demo(p, s, lv, t), t).toBe(true);
      await expect(p.locator(".opts .opt").first()).toBeVisible();
      await noHorizontalOverflow(p);
      if (ti.project.name === "w390") { await p.waitForTimeout(300); await p.screenshot({ path: `shots/phase19/${t.replace(":", "-")}.png` }); }
      const i = await ans(p);
      await p.locator(`.opts .opt[data-arg="${i}"]`).click();
      await expect(p.locator(".fb.good")).toBeVisible();
    }
  });
});
