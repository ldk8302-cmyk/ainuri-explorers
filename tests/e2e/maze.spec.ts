import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

/** 🌀 미로 찾기: 전체 화면 · 선 긋기 · 지우개 · 되돌리기 · 도착. 화면 사진: shots/maze/ */
const shot = (p: Page, n: string) => p.screenshot({ path: `shots/maze/${n}.png` });
const M = (p: Page) => p.evaluate(() => { const m = (window as any).__kk.games.maze(); return { n: m.ink.length as number, won: m.won as boolean, path: m.path as number[], tool: m.tool as string }; });
async function open(p: Page) {
  await p.goto(LOCAL);
  await enter(p, "미로왕");
  await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 9, pg: 60, lo: 60 }); k.render(); });
  await p.locator(".rooms [data-act=games]").click();
  await p.locator("[data-act=gstart][data-arg=maze]").click();
  await expect(p.locator(".mzcard")).toHaveCount(10);
}
async function trace(p: Page, from = 0, to = 1) {
  const b = (await p.locator("#mzcv").boundingBox())!, a = (await M(p)).path, n = a.length / 2;
  const at = (i: number) => [b.x + (a[i * 2] / 1200) * b.width, b.y + (a[i * 2 + 1] / 1800) * b.height] as const;
  const i0 = Math.floor((n - 1) * from), i1 = Math.floor((n - 1) * to);
  await p.mouse.move(...at(i0)); await p.mouse.down();
  for (let i = i0 + 1; i <= i1; i++) await p.mouse.move(...at(i), { steps: 3 });
  await p.mouse.up();
}

test("미로: 화면을 꽉 채우고, 긋고 · 지우고 · 되돌리고 · 도착하면 선물을 받아요", async ({ page: p }, ti) => {
  const w = ti.project.name, errs: string[] = [];
  p.on("pageerror", (e) => errs.push(String(e)));
  await open(p);
  await p.waitForLoadState("networkidle"); await shot(p, `${w}-고르기`);
  await p.locator('[data-arg="m:garden"]').click();
  const v = p.viewportSize()!;
  expect(await p.locator(".mz").boundingBox()).toMatchObject({ x: 0, y: 0, width: v.width, height: v.height });
  for (const s of ["#mzcv", ".mztools", ".mzbar"]) { const b = (await p.locator(s).boundingBox())!; expect(b.x).toBeGreaterThanOrEqual(-1); expect(b.x + b.width).toBeLessThanOrEqual(v.width + 1); expect(b.y + b.height).toBeLessThanOrEqual(v.height + 1); }
  expect(await p.locator(".mztools").evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  await trace(p, 0, 0.5);
  expect((await M(p)).n).toBe(1);
  await shot(p, `${w}-긋는중`);
  // 지우개로 문지르면 선이 나뉘고, 되돌리면 다시 하나
  const b = (await p.locator("#mzcv").boundingBox())!, a = (await M(p)).path, k = Math.floor(a.length / 8) * 2;
  await p.locator('[data-arg="o:rub"]').click();
  await p.mouse.click(b.x + (a[k] / 1200) * b.width, b.y + (a[k + 1] / 1800) * b.height);
  expect((await M(p)).n).toBe(2);
  await shot(p, `${w}-지운뒤`);
  await p.locator('[data-arg="x:undo"]').click();
  expect((await M(p)).n).toBe(1);
  await p.locator('[data-arg="x:clear"]').click();
  expect((await M(p)).n).toBe(0);
  await p.locator(".mzpen").nth(1).click();
  await trace(p, 0, 0.6); expect((await M(p)).won).toBe(false);
  await trace(p, 0.6, 1); expect((await M(p)).won).toBe(true);
  await p.waitForTimeout(4600); await shot(p, `${w}-만남`);
  await expect(p.locator(".gwin")).toContainText("당근", { timeout: 9000 });
  expect(errs).toEqual([]);
});

test("미로 열 장 모두 끝까지 갈 수 있고, 가로 화면에서도 다 보여요", async ({ page: p }, ti) => {
  test.skip(ti.project.name !== "w390");
  await p.setViewportSize({ width: 1180, height: 820 });
  await open(p);
  await shot(p, "가로-고르기");
  for (const k of ["town", "ice", "candy", "lava", "cave", "mine", "castle"]) {
    await p.locator(`[data-arg="m:${k}"]`).click();
    await trace(p, 0, 0.7); await p.waitForLoadState("networkidle"); await shot(p, `가로-${k}`);
    const b = (await p.locator("#mzcv").boundingBox())!; expect(b.y + b.height).toBeLessThanOrEqual(821);
    // 진짜 전체 화면이 켜져 있으면 창 크기를 못 바꿔서 잠깐 꺼요
    await p.evaluate(() => document.fullscreenElement && document.exitFullscreen());
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(200); await shot(p, `세로-${k}`); await p.setViewportSize({ width: 1180, height: 820 });
    await p.locator('[data-arg="x:pick"]').click();
  }
  // 열 장 모두 손으로 그어 끝까지: 도착하면 놀이를 새로 열어 다음 미로로
  for (const k of ["garden", "town", "coral", "ice", "candy", "lava", "space", "cave", "mine", "castle"]) {
    await p.locator(`[data-arg="m:${k}"]`).click();
    await trace(p); expect((await M(p)).won, k).toBe(true);
    if (k === "castle") { await expect(p.locator(".gwin")).toBeVisible({ timeout: 9000 }); break; }
    await p.evaluate(() => (window as any).__kk.games.startGame("maze"));
  }
  expect(await p.evaluate(() => !!document.fullscreenElement)).toBe(false);
});
