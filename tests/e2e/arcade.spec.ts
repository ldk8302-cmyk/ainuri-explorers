import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, noHorizontalOverflow } from "./helpers";

/** 🎪 새 놀이방: 놀이공원 메뉴 · 오락실 놀이 다섯 가지(실제로 눌러서 끝까지). 화면 사진: shots/arcade/ */
const shot = (p: Page, ti: { project: { name: string } }, n: string) => p.screenshot({ path: `shots/arcade/${ti.project.name}-${n}.png` });
const arc = (p: Page) => p.evaluate(() => { const a = (window as any).__kk.games.arc(); return a && { score: a.score, on: a.on, over: a.over, left: a.left, dy: a.dy, bx: a.bx, showing: a.showing, len: a.len, pos: a.pos, seq: [...a.seq], daze: a.daze, sp: a.sp.map((s: any) => ({ k: s.k, x: s.x, y: s.y, w: s.w })), up: a.holes.map((h: any) => (h.s === 1 && h.up > 0.8 ? h.k : "")) }; });
async function start(p: Page, k: string) {
  await p.goto(LOCAL); await enter(p, "오락왕");
  await p.evaluate(() => { const q = (window as any).__kk; Object.assign(q.st.P[q.st.me], { tk: 9, pg: 60, lo: 60 }); q.render(); });
  await p.locator(".rooms [data-act=games]").click();
  await p.locator(`[data-act=gstart][data-arg=${k}]`).click();
  await expect(p.locator(`.arc-${k}`)).toBeVisible();
  await expect.poll(async () => (await arc(p))?.on, { timeout: 6000 }).toBe(true);
}
const hurry = (p: Page, s = 0.3) => p.evaluate((t) => { (window as any).__kk.games.arc().left = t; }, s);
async function finish(p: Page) {
  await expect(p.locator(".gwin .arcst img.on").first()).toBeVisible({ timeout: 8000 });
  await expect(p.locator(".gwin")).toContainText("최고 기록");
  await expect(p.locator(".arc")).toHaveCount(0);
}

test("메뉴: 두 마당 · 놀이 11가지 부스 · 놀이마다 미리보기 그림이 떠요", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "놀이왕");
  await p.evaluate(() => { const q = (window as any).__kk; Object.assign(q.st.P[q.st.me], { tk: 3, pg: 14 }); q.render(); });
  await p.locator(".rooms [data-act=games]").click();
  await expect(p.locator(".gbtn .pv")).toHaveCount(11); await expect(p.locator(".fzone")).toHaveCount(2);
  await expect(p.locator(".gbtn.lockd")).toHaveCount(6); // 세 마을 통과: 그림 · 카드 · 미로 · 퍼즐 · 두더지만 — 나머지는 책 · 학습방 별 · 새싹 섬
  await p.locator(".gbtn").last().scrollIntoViewIfNeeded();
  await expect.poll(() => p.evaluate(() => [...document.querySelectorAll<HTMLImageElement>(".gmenu img")].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src))).toEqual([]);
  await noHorizontalOverflow(p);
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500); await shot(p, ti, "메뉴1");
  await p.evaluate(() => scrollTo(0, 620)); await p.waitForTimeout(400); await shot(p, ti, "메뉴2");
  await p.evaluate(() => scrollTo(0, 9999)); await p.waitForTimeout(400); await shot(p, ti, "메뉴3");
});

test("비눗방울: 눌러서 터뜨리면 친구가 나오고 별이 쌓여요", async ({ page: p }, ti) => {
  await start(p, "bubble");
  await p.waitForTimeout(3500); await shot(p, ti, "방울");
  for (let i = 0; i < 14 && (await arc(p))!.score < 3; i++) { const h = p.viewportSize()!.height, s = (await arc(p))!.sp.find((q: any) => q.k !== "free" && q.y > 80 && q.y < h - 10); if (s) await p.mouse.click(s.x, s.y); await p.waitForTimeout(200); }
  expect((await arc(p))!.score).toBeGreaterThanOrEqual(3); await shot(p, ti, "방울-톡");
  await hurry(p); await finish(p); await shot(p, ti, "끝");
  await p.locator("[data-act=games]").click(); await expect(p.locator('[data-arg="bubble"] .best')).toBeVisible();
});

test("두더지: 까꿍 나온 두더지를 누르면 별, 아기 동물은 인사만 해요", async ({ page: p }, ti) => {
  await start(p, "mole");
  let shots = 0;
  for (let i = 0; i < 40 && (await arc(p))!.score < 4; i++) { const k = (await arc(p))!.up.findIndex((x: string) => x === "mole" || x === "gold"); if (k >= 0) { if (!shots++) await shot(p, ti, "두더지"); await p.locator(`.hole[data-i="${k}"]`).click({ force: true }); if (shots === 2) await shot(p, ti, "두더지-톡"); } await p.waitForTimeout(150); }
  expect((await arc(p))!.score).toBeGreaterThanOrEqual(4);
  await hurry(p); await finish(p);
});

test("과일 받기: 바구니를 밀어 과일을 받아요", async ({ page: p }, ti) => {
  await start(p, "catch");
  const { width, height } = p.viewportSize()!;
  await p.mouse.move(width / 2, height * 0.8); await p.mouse.down();
  for (let i = 0; i < 90 && (await arc(p))!.score < 4; i++) { const s = (await arc(p))!.sp.filter((q: any) => q.k !== "germ" && q.y < height * 0.9).sort((a: any, b: any) => b.y - a.y)[0]; if (s) await p.mouse.move(s.x, height * 0.8); if (i === 25) await shot(p, ti, "과일"); await p.waitForTimeout(80); }
  expect((await arc(p))!.score).toBeGreaterThanOrEqual(4);
  await hurry(p); await finish(p);
});

test("강아지 달리기: 누르면 뛰고, 별을 모아요", async ({ page: p }, ti) => {
  await start(p, "run");
  const seen = new Set<string>(); for (let i = 0; i < 14; i++) { seen.add(await p.locator("#arcdog .on").getAttribute("src") || ""); if (i < 3) await shot(p, ti, "달리기" + i); await p.waitForTimeout(60); } expect(seen.size).toBeGreaterThanOrEqual(3); // 다리가 움직여요
  await expect.poll(async () => (await arc(p))!.dy).toBe(0);
  await p.mouse.click(200, 300); await p.waitForTimeout(120); expect((await arc(p))!.dy).toBeLessThan(0); await expect(p.locator("#arcdog .on")).toHaveAttribute("src", /dog-jump/); await shot(p, ti, "달리기점프");
  let jumped = 0;
  for (let i = 0; i < 160 && (await arc(p))!.score < 5; i++) { const a = (await arc(p))!, dog = await p.evaluate(() => { const r = document.getElementById("arcdog")!.getBoundingClientRect(); return [r.left + r.width / 2, r.width / 1.4]; }); const b = a.sp.find((s: any) => s.k === "blk" && s.x > dog[0] && s.x < dog[0] + dog[1] * 1.35); if (b && a.dy === 0) { await p.mouse.click(200, 300); if (jumped++ === 1) { await p.waitForTimeout(150); await shot(p, ti, "달리기"); } } await p.waitForTimeout(40); }
  expect((await arc(p))!.score).toBeGreaterThanOrEqual(5);
  await hurry(p); await finish(p);
});

test("숲속 음악대: 들려준 대로 6개까지 · 틀려도 다시 들려줘요", async ({ page: p }, ti) => {
  test.setTimeout(90_000);
  await start(p, "band");
  await expect(p.locator(".bdp.lit")).toBeVisible(); await shot(p, ti, "음악대");
  const turn = () => expect.poll(async () => (await arc(p))?.showing, { timeout: 12000 }).toBe(false);
  await turn();
  const w = ((await arc(p))!.seq[0] + 1) % 6; await p.locator(`.bdp[data-i="${w}"]`).click(); // 일부러 틀리기
  await expect(p.locator("#bandmsg")).toContainText("다시"); await turn(); expect((await arc(p))!.len).toBe(2);
  for (let r = 0; r < 5; r++) { await turn(); const a = (await arc(p))!; for (const k of a.seq.slice(0, a.len)) await p.locator(`.bdp[data-i="${k}"]`).click(); }
  await finish(p); await expect(p.locator(".gwin")).toContainText("6개까지");
});

test("하다가 ✕를 눌러도 깨끗이 끝나요", async ({ page: p }) => {
  await start(p, "mole"); await p.locator(".arcx").click();
  await expect(p.locator(".arc")).toHaveCount(0); expect(await arc(p)).toBeNull();
});
test("색칠: 그림책 밑그림 16장이 다 뜨고, 칸을 누르면 그 칸만 채워져요 · 저장", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "색칠왕");
  await p.evaluate(() => { const q = (window as any).__kk; Object.assign(q.st.P[q.st.me], { tk: 9, pg: 60, lo: 60 }); q.render(); });
  await p.locator(".rooms [data-act=games]").click(); await p.locator("[data-act=gstart][data-arg=draw]").click(); await expect(p.locator(".sk img")).toHaveCount(16);
  for (const e of await p.locator(".sk img").all()) { await e.scrollIntoViewIfNeeded(); await expect.poll(() => e.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(1024); }
  await p.screenshot({ path: `shots/arcade/${ti.project.name}-색칠고르기.png`, fullPage: true });
  await p.locator('[data-arg="t:c:princess"]').click(); await p.waitForTimeout(700);
  expect((await p.locator("#dcv").boundingBox())!.y).toBeGreaterThan(0); // 아래쪽 그림을 골라도 맨 위부터 보여요
  const px = (x: number, y: number) => p.evaluate(([x, y]) => Array.from((document.getElementById("dcv") as HTMLCanvasElement).getContext("2d")!.getImageData(x, y, 1, 1).data).slice(0, 3), [x, y]);
  const tap = async (c: string, x: number, y: number) => { await p.locator(`[data-arg="o:fill"]`).click(); await p.locator(`[data-arg="c:${c}"]`).click(); await p.locator(`[data-arg="o:fill"]`).click(); await p.evaluate(() => window.scrollTo(0, 0)); const b = (await p.locator("#dcv").boundingBox())!; await p.mouse.click(b.x + (b.width * x) / 640, b.y + (b.height * y) / 640); };
  await tap("#52b788", 80, 430); await tap("#ff8fb8", 270, 560); await tap("#8ecae6", 60, 60);
  await expect.poll(() => px(80, 430)).toEqual([82, 183, 136]); expect(await px(270, 560)).toEqual([255, 143, 184]); expect(await px(600, 60)).toEqual([142, 202, 230]);
  await p.screenshot({ path: `shots/arcade/${ti.project.name}-색칠.png` });
  await p.locator("[data-arg='x:save']").click(); await expect(p.locator(".gwin")).toBeVisible();
});

test("색칠: 동물 밑그림 25장이 다 뜨고, 이은 선(사자 땅·해님)에서 색이 새지 않아요", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "동물왕");
  await p.evaluate(() => { const q = (window as any).__kk; Object.assign(q.st.P[q.st.me], { tk: 9, pg: 60, lo: 60 }); q.render(); });
  await p.locator(".rooms [data-act=games]").click(); await p.locator("[data-act=gstart][data-arg=draw]").click();
  await p.locator('[data-arg="k:동물"]').click(); await expect(p.locator(".sk img")).toHaveCount(25); await expect(p.locator(".sk svg")).toHaveCount(0);
  for (const e of await p.locator(".sk img").all()) { await e.scrollIntoViewIfNeeded(); await expect.poll(() => e.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(1024); }
  await p.evaluate(() => window.scrollTo(0, 0)); await p.screenshot({ path: `shots/arcade/${ti.project.name}-동물고르기.png`, fullPage: true });
  const px = (x: number, y: number) => p.evaluate(([a, b]) => [...(document.getElementById("dcv") as HTMLCanvasElement).getContext("2d")!.getImageData(a, b, 1, 1).data].slice(0, 3), [x, y]);
  const tap = async (c: string, x: number, y: number) => { await p.locator(`[data-arg="c:${c}"]`).click(); await p.locator(`[data-arg="o:fill"]`).click(); await p.evaluate(() => window.scrollTo(0, 0)); const b = (await p.locator("#dcv").boundingBox())!; await p.mouse.click(b.x + (b.width * x) / 640, b.y + (b.height * y) / 640); };
  await p.locator('[data-arg="t:a:lion"]').click(); await p.waitForTimeout(700); await tap("#52b788", 60, 540);
  await expect.poll(() => px(60, 540)).toEqual([82, 183, 136]); expect(await px(620, 560)).toEqual([82, 183, 136]); expect(await px(320, 30)).toEqual([255, 255, 255]);
  await p.locator('[data-arg="x:pick"]').click(); await p.locator('[data-arg="k:동물"]').click(); await p.locator('[data-arg="t:a:hen"]').click(); await p.waitForTimeout(700); await tap("#ffd23f", 117, 48);
  await expect.poll(() => px(117, 48)).toEqual([255, 210, 63]); expect(await px(20, 20)).toEqual([255, 255, 255]); expect(await px(125, 130)).toEqual([255, 255, 255]); // 햇살만 한 번에
  await tap("#8ecae6", 20, 20); await p.screenshot({ path: `shots/arcade/${ti.project.name}-동물색칠.png` });
});

test("놀이의 ✕는 놀이방으로, 결과 화면의 홈으로는 홈으로 가요", async ({ page: p }) => {
  test.setTimeout(60_000);
  await start(p, "mole"); await p.locator(".arcx").click();
  await expect(p.locator(".v-games")).toBeVisible(); await expect(p.locator('[data-act=gstart][data-arg="mole"]')).toBeVisible();
  for (const k of ["maze", "puzzle", "memory", "draw"]) {
    await p.evaluate(() => { const q = (window as any).__kk; localStorage.removeItem("kk-play-" + q.st.me); q.st.P[q.st.me].tk = 9; q.render(); });
    const b = p.locator(`[data-act=gstart][data-arg="${k}"]`); await b.click();
    await p.locator("[data-act=gquit]").first().click();
    await expect(p.locator(".v-games"), k).toBeVisible(); await expect(b, k).toBeVisible();
  }
  await p.evaluate(() => { const q = (window as any).__kk; localStorage.removeItem("kk-play-" + q.st.me); q.render(); });
  await p.locator('[data-act=gstart][data-arg="mole"]').click();
  await expect.poll(async () => (await arc(p))?.on, { timeout: 6000 }).toBe(true); await hurry(p);
  await p.locator(".gwin [data-act=home]").click({ timeout: 9000 }); await expect(p.locator(".v-home")).toBeVisible();
});
