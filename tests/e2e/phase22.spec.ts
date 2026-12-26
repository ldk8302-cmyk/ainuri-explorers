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
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 9, pg: 60, lo: 60 }); k.render(); });
    await p.locator(".rooms [data-act=games]").click();
    await expect(p.locator(".gbtn .gi.art.pv")).toHaveCount(11); // 놀이마다 미리보기 그림
    await shot(p, "0-놀이상자");
    for (const g of ["spot", "hidden", "memory", "puzzle", "draw", "bubble", "mole", "catch", "run", "band"]) {
      await open(p, g);
      await expect(p.locator(`.g-${g} :is(svg, img)`).first()).toBeVisible();
      if (g === "memory") { await p.locator('[data-arg="m:0"]').click(); await p.locator('[data-arg="m:1"]').click(); }
      if (g === "spot") await p.locator('.sphit[data-arg="c:0"]').first().click();
      if (g === "hidden") await p.locator('[data-arg="i:0"]').click();
      await p.waitForTimeout(500);
      expect(await p.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src))).toEqual([]);
      await shot(p, g);
      await quit(p);
    }
  });

  test("그림 퍼즐: 조각 두 개를 눌러 바꾸면 완성돼요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "퍼즐왕");
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 3, pg: 6, lo: 6 }); k.render(); });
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

  test("그림 퍼즐: 조각을 끌어다 놓으면 바뀌고, 맞은 조각은 붙고, 밖에 놓으면 돌아와요", async ({ page: p }, ti) => {
    await p.goto(LOCAL); await enter(p, "끌기왕");
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 3, pg: 6, lo: 6 }); k.render(); });
    await open(p, "puzzle"); await p.locator('[data-arg="n:4"]').click(); await expect(p.locator(".pz")).toHaveCount(16);
    const ord = async (): Promise<number[]> => (await G(p)).order;
    const mid = async (i: number) => { const b = (await p.locator(`[data-arg="z:${i}"]`).boundingBox())!; return [b.x + b.width / 2, b.y + b.height / 2]; };
    const drag = async (a: number, to: number[], pic = "") => { const m = await mid(a); await p.mouse.move(m[0], m[1]); await p.mouse.down(); await p.mouse.move((m[0] + to[0]) / 2, (m[1] + to[1]) / 2, { steps: 3 }); await p.mouse.move(to[0], to[1], { steps: 3 }); if (pic) await shot(p, pic); await p.mouse.up(); await p.waitForTimeout(230); };
    const o0 = await ord(), bad = o0.findIndex((v, i) => v !== i);
    await drag(bad, [5, 5]); expect(await ord()).toEqual(o0); await expect(p.locator(".pz.drag, .pz.sel, .pz.aim")).toHaveCount(0); // 밖에 놓기
    let first = true;
    for (let i = 0; i < 16; i++) { const o = await ord(); if (o[i] === i) continue; const j = o.indexOf(i); await drag(j, await mid(i), first && ti.project.name === "w390" ? "puzzle-끌기" : ""); first = false; const q = await ord(); expect(q[i]).toBe(i); if (q.every((v, k) => v === k)) break;
      if (i === 5) { const k = q.findIndex((v, x) => v !== x); await drag(k, await mid(5)); expect(await ord()).toEqual(q); await drag(5, await mid(k)); expect(await ord()).toEqual(q); } } // 맞은 조각은 안 움직여요
    await expect(p.locator(".pzgrid.done")).toBeVisible(); await expect(p.locator(".gwin")).toBeVisible({ timeout: 6000 });
  });

  test("그림 퍼즐: 손가락 터치로 끌어도 화면이 밀리지 않고 조각이 바뀌어요", async ({ page: p }) => {
    await p.goto(LOCAL); await enter(p, "터치왕");
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 3, pg: 6, lo: 6 }); k.render(); });
    await open(p, "puzzle");
    const o: number[] = (await G(p)).order, i = o.findIndex((v, k) => v !== k), j = o.indexOf(i), y0 = await p.evaluate(() => scrollY);
    const mid = async (k: number) => { const b = (await p.locator(`[data-arg="z:${k}"]`).boundingBox())!; return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
    const a = await mid(j), b = await mid(i), c = await p.context().newCDPSession(p), t = (type: string, q?: { x: number; y: number }) => c.send("Input.dispatchTouchEvent", { type, touchPoints: q ? [q] : [] } as any);
    await t("touchStart", a); for (let k = 1; k <= 6; k++) await t("touchMove", { x: a.x + ((b.x - a.x) * k) / 6, y: a.y + ((b.y - a.y) * k) / 6 }); await t("touchEnd");
    await expect.poll(async () => (await G(p)).order[i]).toBe(i); expect(await p.evaluate(() => scrollY)).toBe(y0);
  });

  test("그림 그리기: 밑그림이 70가지 넘고, 채우기는 선 안쪽만 칠해요 · 되돌리기 · 저장", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "색칠왕");
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { tk: 3, pg: 6, lo: 6 }); k.render(); });
    await open(p, "draw");
    const n = await p.evaluate(() => (window as any).__kk.games.sketches().length);
    expect(n).toBeGreaterThanOrEqual(70);
    for (const c of ["동물", "탈것"]) { await p.locator(`[data-arg="k:${c}"]`).click(); await expect(p.locator(".sk").first()).toBeVisible(); }
    if (ti.project.name === "w390") await shot(p, "draw-고르기");
    await p.locator(`[data-arg="k:동물"]`).click();
    // 그림 친구(SVG 선) 밑그림도 칸 하나만 칠해져요
    await p.locator(`[data-arg="k:음식"]`).click(); await p.locator('[data-arg="t:t:apple"]').click(); await p.waitForTimeout(600);
    const b0 = (await p.locator("#dcv").boundingBox())!; await p.mouse.click(b0.x + b0.width / 2, b0.y + b0.height * 0.6);
    const part = () => p.evaluate(() => { const d = (document.getElementById("dcv") as HTMLCanvasElement).getContext("2d")!.getImageData(0, 0, 640, 640).data; let k = 0; for (let i = 2; i < d.length; i += 4) if (d[i] < 200) k++; return k / 409600; });
    await expect.poll(part).toBeGreaterThan(0.05); expect(await part()).toBeLessThan(0.8);
    await p.locator("[data-arg='x:pick']").click(); await p.locator(`[data-arg="k:동물"]`).click();
    await p.locator('[data-arg="t:a:bear"]').click();
    await expect(p.locator("#dcv")).toBeVisible();
    await expect(p.locator(".dtool.on")).toContainText("채우기");
    // 곰 얼굴 가운데(볼 근처)를 노랑으로 채워요: 바깥 하얀 곳은 그대로
    await p.locator("[data-arg='c:#ffd23f']").click();
    const box = (await p.locator("#dcv").boundingBox())!;
    const px = async (x: number, y: number) => p.evaluate(([x, y]) => { const c = (document.getElementById("dcv") as HTMLCanvasElement).getContext("2d")!; return Array.from(c.getImageData(x, y, 1, 1).data); }, [x, y]);
    // 밑그림 선 지도가 준비될 때까지 기다렸다가 채워요(곰 이마는 640 캔버스의 (370,150)쯤)
    await p.waitForTimeout(600);
    const cx = 370 / 640, cy = 150 / 640;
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
