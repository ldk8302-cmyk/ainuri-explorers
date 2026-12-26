import { expect, test } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

// 🎁 처음 온 친구 5분 체험: 이 기기에서 딱 한 번만 물어봐요
const ask = (p: any) => p.addInitScript(() => { (window as any).__trialAsk = 1; });
test("5분 체험: 안 할게요 → 다시 묻지 않아요", async ({ page: p }, ti) => {
  await ask(p); await p.clock.install({ time: new Date("2026-12-26T10:00:00") });
  await p.goto(LOCAL); await enter(p, "체험이"); await p.clock.runFor(4000);
  const q = p.locator("#trialq");
  await expect(q).toBeVisible(); await expect(q).toContainText("안 할게요"); await expect(q).not.toContainText("다음에");
  // 제목은 가운데 한 줄, 두 버튼은 겹치지 않아요
  const g = await q.evaluate((m) => { const b = (s: string) => m.querySelector(s)!.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(m.querySelector("h2")!); const t = r.getBoundingClientRect(), x = b(".mbox"); return { off: Math.abs((t.left + t.right) / 2 - (x.left + x.right) / 2), h: t.height, gap: b(".ghost").top - b(".pri").bottom, over: [...m.querySelectorAll(".rdo li")].filter((l) => l.scrollWidth > l.clientWidth + 1).length }; });
  expect(g.off).toBeLessThan(3); expect(g.h).toBeLessThan(45); expect(g.gap).toBeGreaterThan(6); expect(g.over).toBe(0);
  await p.screenshot({ path: `shots/trial-${ti.project.name}.png` });
  await p.setViewportSize({ width: 740, height: 360 }); await p.screenshot({ path: `shots/trial-land-${ti.project.name}.png` });
  expect(await q.locator(".ghost").evaluate((b) => b.getBoundingClientRect().bottom <= innerHeight)).toBe(true);
  await p.setViewportSize(ti.project.use.viewport!);
  await q.locator("[data-act=trialNo]").click(); await expect(q).toHaveCount(0);
  await p.clock.setSystemTime(new Date("2026-12-27T10:00:00")); await p.reload(); await p.clock.runFor(5000); await expect(q).toHaveCount(0);
});
test("5분 체험: 체험할래요 → 남은 시간이 보여요", async ({ page: p }) => {
  await ask(p); await p.clock.install({ time: new Date("2026-12-26T10:00:00") });
  await p.goto(LOCAL); await enter(p, "체험이"); await p.clock.runFor(4000);
  await p.locator("#trialq [data-act=trialGo]").click(); await p.clock.runFor(1500); await expect(p.locator("#trialc")).toBeVisible();
});
