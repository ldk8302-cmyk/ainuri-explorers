import { test, expect } from "@playwright/test";
import { LOCAL, enter, toLearn } from "./helpers";
test("⭐ 단계 고르기 창: 단계마다 별 다섯 칸, 다섯 줄이 모두 한 화면에", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "별모으기"); await toLearn(p);
  await p.evaluate(() => { const k = Object.keys(localStorage).find((x) => x.startsWith("kk-seen") || x.startsWith("kk-lp-")); const id = (window as any).__kk?.st?.me ?? k?.split("-").pop(); localStorage.setItem("kk-ls-" + id, "00000" + "53100" + "0".repeat(50)); });
  await p.locator('[data-act=lvpick][data-arg="m"]').first().click();
  await expect(p.locator("#lvm .lvstars")).toHaveCount(5);
  if (process.env.SHOT) await p.screenshot({ path: `shots/topics/pick-${ti.project.name}.png` });
  expect(await p.locator("#lvm .lvc").first().locator(".lvstars i.on").count()).toBe(5);
  const shut = (await p.locator("#lvm .lvshut").boundingBox())!; expect(shut.y + shut.height).toBeLessThanOrEqual(p.viewportSize()!.height);
});
