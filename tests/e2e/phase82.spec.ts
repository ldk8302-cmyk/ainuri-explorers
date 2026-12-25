import { test, expect } from "@playwright/test";
import { LOCAL, enter, openBook } from "./helpers";

/** 📖 82단계: 책을 고르면 가로 · 표지 먼저, 그림이 바뀔 때 책장 넘기기 */
test("📖 읽던 책도 '처음부터'를 누르면 표지가 먼저 · 가로 화면, 그림이 바뀔 때만 책장이 넘어가요", async ({ page: p }, info) => {
  test.setTimeout(90_000); p.setDefaultTimeout(8000);
  const shot = (n: string) => p.screenshot({ path: `shots/phase82/${info.project.name}-${n}.png` });
  await p.goto(LOCAL + "?preview=on"); await enter(p, "표지");
  await p.locator("[data-act=stories]").first().click(); await expect(p.locator(".shcase")).toHaveCount(4); await p.waitForTimeout(400); await shot("shelf");
  await openBook(p, "pu"); await expect(p.locator("#storym.big .bigv")).toBeVisible();
  const next = p.locator('#storym [data-s="next"]'), fx = p.locator(".pgfx");
  await expect(p.locator(".sresume.opening")).toHaveCount(0);
  const key = () => p.locator("#bigv > .bv-art image, #bigv > .bv-art img").first().evaluate((e) => e.getAttribute("href") || e.getAttribute("src"));
  let flips = 0;
  for (let i = 0; i < 6; i++) {
    const a = await key(); await next.click(); const n = await fx.count(), b = await key();
    expect(n).toBe(a === b ? 0 : 1); flips += n;
    if (n) { for (const [k, t] of [["a", 180], ["b", 200], ["c", 200]] as const) { if (flips > 1) break; await p.waitForTimeout(t); await shot("flip-" + k); } await expect(fx).toHaveCount(0); }
  }
  expect(flips).toBeGreaterThan(1);
  await p.locator('#storym [data-s="small"]').click(); await p.locator('#storym [data-s="x"]').click();
  await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:pu"]').click();
  const d = p.locator("#sresume"), land = async () => { const r = (await d.boundingBox())!; const rot = await d.evaluate((e) => e.classList.contains("rot")); return rot ? r.height > r.width : r.width > r.height; };
  await expect(d.locator(".srp").first()).toBeVisible(); expect(await land()).toBe(true); await p.waitForTimeout(500); await shot("pick");
  await d.locator(".srfirst").click();
  await expect(p.locator("#sresume.cov")).toBeVisible(); expect(await land()).toBe(true); await expect(p.locator("#stext")).toHaveCount(0);
  await p.waitForTimeout(2500); await expect(p.locator("#stext")).toHaveCount(0); await shot("cover"); // 누르기 전에는 읽지 않아요
  await p.locator("#sresume.cov .srcov").click(); await p.waitForTimeout(350); await shot("open");
  await expect(p.locator("#stext")).toBeVisible();
  // 표지에서 ✕ → 책장으로
  await p.locator('#storym [data-s="small"]').click(); await p.locator('#storym [data-s="x"]').click();
  await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:picnic"]').click(); await p.locator('[data-s="rx"]').click();
  await expect(d).toHaveCount(0); await expect(p.locator("#storym.rot, #storym.big")).toHaveCount(0); await expect(p.locator(".shcase").first()).toBeVisible();
});
