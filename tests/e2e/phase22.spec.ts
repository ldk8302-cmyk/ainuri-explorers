import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

/**
 * 21단계: 놀이 상자 그림책 그림 · 밑그림 70가지 · 채우기 · 그림 퍼즐
 * 화면 사진: shots/phase22/
 */
const shot = (p: Page, n: string) => p.screenshot({ path: `shots/phase22/${n}.png` });
const G = (p: Page) => p.evaluate(() => (window as any).__kk.games.gameState());

async function open(p: Page, g: string) {
  await p.evaluate(() => { const k = (window as any).__kk; localStorage.removeItem("kk-play-" + k.st.me); k.st.P[k.st.me].tk = 9; });
  await p.locator(".tabs [data-act=tab][data-arg=home]").click().catch(() => {});
  await p.locator(".rooms [data-act=games]").first().click();
  await p.locator(`[data-act=gstart][data-arg=${g}]`).click();
  await expect(p.locator(`.g-${g}`)).toBeVisible();
}
const quit = async (p: Page) => { await p.locator("[data-act=gquit]").first().click(); };

test.describe("21단계: 놀이 상자 그림책 그림", () => {
  test("놀이마다 그림책 그림이 나오고(이모지만 쓰지 않아요), 화면 사진을 남겨요", async ({ page: p }, ti) => {
    test.skip(ti.project.name !== "w390");
    test.setTimeout(240_000);
    await p.goto(LOCAL);
    await enter(p, "그림책");
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 9, pg: 60 }); k.render(); });
    await p.locator(".rooms [data-act=games]").click();
    await expect(p.locator(".gbtn .gi.art :is(svg, img.pic)")).toHaveCount(11); // 36단계: 그린 그림(img)도 그림책 그림이에요
    await shot(p, "0-놀이상자");
    for (const g of ["spot", "hidden", "memory", "shadow", "simon", "num", "dots", "balloon", "puzzle"]) {
      await open(p, g);
      await expect(p.locator(`.g-${g} :is(svg, img.pic, img.pzthumb)`).first()).toBeVisible();
      if (g === "memory") { await p.locator('[data-arg="m:0"]').click(); await p.locator('[data-arg="m:1"]').click(); }
      if (g === "shadow") await expect(p.locator(".shbox .sil")).toBeVisible();
      if (g === "dots") { const n = (await G(p)).pts.length; for (let i = 1; i <= n; i++) await p.locator(`[data-arg="d:${i}"]`).click({ force: true }); await expect(p.locator(".dreveal :is(svg, img.pic)")).toBeVisible(); }
      if (g === "simon" || g === "balloon") await p.waitForTimeout(900);
      if (g === "num") { await p.locator('[data-arg="n:1"]').click(); await p.locator('[data-arg="n:2"]').click(); }
      await p.waitForTimeout(500);
      await shot(p, g);
      if (g === "dots") await expect(p.locator(".gwin")).toBeVisible({ timeout: 5000 });
      await quit(p);
    }
  });

  test("그림 퍼즐: 조각 두 개를 눌러 바꾸면 완성돼요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "퍼즐왕");
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 3, pg: 6 }); k.render(); });
    await open(p, "puzzle");
    await expect(p.locator(".pz")).toHaveCount(9);
    for (let i = 0; i < 9; i++) {
      const o: number[] = (await G(p)).order;
      if (o[i] === i) continue;
      const j = o.indexOf(i);
      await p.locator(`[data-arg="z:${i}"]`).click();
      await expect(p.locator(".pz.sel")).toHaveCount(1);
      await p.locator(`[data-arg="z:${j}"]`).click();
    }
    await expect(p.locator(".pzgrid.done")).toBeVisible();
    await expect(p.locator(".gwin")).toBeVisible({ timeout: 6000 });
  });

  test("그림 그리기: 밑그림이 70가지 넘고, 채우기는 선 안쪽만 칠해요 · 되돌리기 · 저장", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "색칠왕");
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 3, pg: 6 }); k.render(); });
    await open(p, "draw");
    const n = await p.evaluate(() => (window as any).__kk.games.sketches().length);
    expect(n).toBeGreaterThanOrEqual(70);
    for (const c of ["동물", "탈것"]) { await p.locator(`[data-arg="k:${c}"]`).click(); await expect(p.locator(".sk").first()).toBeVisible(); }
    if (ti.project.name === "w390") await shot(p, "draw-고르기");
    await p.locator(`[data-arg="k:동물"]`).click();
    await p.locator('[data-arg="t:t:bear"]').click();
    await expect(p.locator("#dcv")).toBeVisible();
    await expect(p.locator(".dtool.on")).toContainText("채우기");
    // 곰 얼굴 가운데(볼 근처)를 노랑으로 채워요: 바깥 하얀 곳은 그대로
    await p.locator("[data-arg='c:#ffd23f']").click();
    const box = (await p.locator("#dcv").boundingBox())!;
    const px = async (x: number, y: number) => p.evaluate(([x, y]) => { const c = (document.getElementById("dcv") as HTMLCanvasElement).getContext("2d")!; return Array.from(c.getImageData(x, y, 1, 1).data); }, [x, y]);
    // 밑그림 선 지도가 준비될 때까지 기다렸다가 채워요(viewBox -4..104 → 곰 머리 (50,42)는 캔버스의 약 (326,281)
    await p.waitForTimeout(600);
    const cx = (50 + 4) / 108, cy = (32 + 4) / 108;
    await p.mouse.click(box.x + box.width * cx, box.y + box.height * cy);
    await expect.poll(() => px(Math.round(640 * cx), Math.round(640 * cy))).toEqual([255, 210, 63, 255]);
    expect(await px(10, 10)).toEqual([255, 255, 255, 255]); // 그림 바깥은 칠해지지 않아요
    if (ti.project.name === "w390") await shot(p, "draw-채우기");
    await p.locator("[data-arg='x:undo']").click();
    await expect.poll(() => px(Math.round(640 * cx), Math.round(640 * cy))).toEqual([255, 255, 255, 255]);
    await p.mouse.click(box.x + box.width * cx, box.y + box.height * cy);
    await p.locator("[data-arg='o:rainbow']").click();
    await p.mouse.move(box.x + 30, box.y + box.height - 30); await p.mouse.down(); await p.mouse.move(box.x + box.width - 30, box.y + box.height - 40, { steps: 12 }); await p.mouse.up();
    await p.locator("[data-arg='x:save']").click();
    await expect(p.locator(".gwin")).toBeVisible();
    await p.locator(".gwin [data-act=book]").click();
    await expect(p.locator(".gal figure")).toHaveCount(1);
  });
});
