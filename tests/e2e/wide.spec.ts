/** 🖥️ 가로 큰 화면(16:10 태블릿이 기준 · 4:3도): 꽉 차고, 아무것도 화면 밖으로 나가지 않아요 */
import { expect, test, type Frame, type Page } from "@playwright/test";

async function enter(p: Page): Promise<Frame> {
  await p.goto("http://localhost:4173/?wide=on"); await expect(p.locator("iframe[name=kkwide]")).toBeVisible();
  const f = p.frame("kkwide")!;
  await f.locator("#nm, #tapgo").first().waitFor(); if (await f.locator("#tapgo").count()) await f.locator("#tapgo").click().catch(() => { /* */ });
  await f.locator("#nm").fill("하늘이"); await f.locator("[data-act=gender][data-arg=f]").click(); await f.locator("[data-act=enter]").click();
  for (let k = 0; k < 2 && (await f.locator("#pwv").waitFor({ timeout: 3000 }).then(() => true, () => false)); k++) { for (const i of [0, 1, 2]) await f.locator(`#pwv [data-act=pwPick][data-arg="${i}"]`).click(); await p.waitForTimeout(600); }
  await f.locator("[data-act=stampOk]").click({ timeout: 4000 }).catch(() => { /* */ });
  return f;
}
const act = (f: Frame, a: string, arg = "") => f.evaluate(([a, arg]) => { const e = document.createElement("button"); e.dataset.act = a; e.dataset.arg = arg; document.querySelector("#app")!.append(e); e.click(); e.remove(); }, [a, arg]);
/** 보이는 상자들이 모두 화면 안에 있어요 */
const out = (f: Frame, sel: string) => f.evaluate((sel) => [...document.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.left < -3 || r.top < -3 || r.right > innerWidth + 3 || r.bottom > innerHeight + 3); }).map((e) => e.className), sel);

for (const [name, width, height] of [["16:10", 1280, 800], ["4:3", 1024, 768]] as const) test.describe(name, () => {
  test.use({ viewport: { width, height }, isMobile: false });
  test(`홈 · 장소 길 · 수업 · 문제가 ${name} 화면에 꽉 차요`, async ({ page }, info) => {
    test.skip(info.project.name !== "w360", "가로 화면은 한 번만 봐요");
    const errs: string[] = []; page.on("pageerror", (e) => errs.push(e.message));
    const f = await enter(page);
    const shown = (sel: string, n: number) => expect.poll(() => f.evaluate((sel) => [...document.querySelectorAll<HTMLImageElement>(sel)].filter((i) => i.naturalWidth > 100 && i.getBoundingClientRect().width > 60).length, sel)).toBe(n);
    // 홈: 네 친구와 누리가 함께 가는 그림 · 친구가 있는 방 세 개
    await shown(".wgo .wbg, .wroom .wbg", 4); await expect(f.locator(".wroom")).toHaveCount(3); expect(await out(f, ".wgo, .wroom, .wq")).toEqual([]);
    // 장소 길: 네 걸음 카드마다 친구 그림
    await f.evaluate(() => (window as any).__kk.place(7)); await expect(f.locator(".pstep")).toHaveCount(4); await shown(".pstep .ppic > img", 4); expect(await out(f, ".pstep")).toEqual([]);
    // 수업 표지: 친구 비율(언니가 곰보다 커요)
    await act(f, "lvGo", "m:1"); await expect(f.locator(".lzbox .lzteam .two")).toBeVisible(); expect(await out(f, ".lzbox, .lzbox button")).toEqual([]);
    const h = (s: string) => f.locator(s).evaluate((e) => e.getBoundingClientRect().height); expect(await h(".lzteam .two")).toBeGreaterThan(await h(".lzteam .lzpu"));
    await f.evaluate(() => document.querySelectorAll(".modal").forEach((e) => e.remove()));
    // 문제: 보기는 화면 안, 맞힌 뒤에도 문제판 크기는 그대로
    await act(f, "lvQuiz", "m:1"); await expect(f.locator(".card.play")).toBeVisible();
    await f.evaluate(() => (window as any).__kk.demoLv("m", 2, "", "") || (window as any).__kk.any("e", 2)); expect(await out(f, ".card.play, .card.play .opt, .card.play .plate")).toEqual([]);
    const box = () => f.locator(".card.play").evaluate((e) => Math.round(e.getBoundingClientRect().height)), before = await box();
    await f.evaluate(() => { const P = (window as any).__kk.play, S = P.currentStage(); S.ok = Math.max(0, S.q.opts.indexOf(S.q.ans)); S.lock = true; P.draw(); });
    await expect(f.locator(".yaypal .fr")).toBeVisible(); await expect(f.locator(".nextb")).toBeVisible(); expect(await box()).toBe(before);
    // 숨은 그림 · 다른 그림: 그림과 찾을 것이 모두 화면 안 · 끝나면 친구가 단추를 가리지 않아요
    await f.evaluate(() => { const q = (window as any).__kk; Object.assign(q.st.P[q.st.me], { tk: 9, pg: 60, lo: 60 }); });
    await act(f, "gstart", "spot"); await expect(f.locator(".g-spot .spanel")).toHaveCount(2); expect(await out(f, ".g-spot .spanel, .g-spot button:not(.hz):not([data-arg^='i:'])")).toEqual([]);
    await act(f, "gquit"); await act(f, "gstart", "hidden"); await expect(f.locator(".htargets .ht img")).toHaveCount(8); expect(await out(f, ".hfield, .ht, .g-hidden .gtop button")).toEqual([]);
    // 진짜 숨은그림은 같은 물건이 두 곳에 숨어 있기도 해요(어느 쪽을 눌러도 맞아요)
    const spots = await f.locator(".hfield .hit").count(); expect(spots).toBeGreaterThanOrEqual(8); for (let i = 0; i < spots; i++) await act(f, "g", `i:${i}`);
    await expect(f.locator(".gwin")).toBeVisible({ timeout: 9000 }); await expect(f.locator(".gwfr .fr")).toHaveCount(4); expect(await out(f, ".gwin, .gwin > button, .gwfr .fr")).toEqual([]);
    expect(await f.evaluate(() => { const B = [...document.querySelectorAll(".gwin > button")].map((e) => e.getBoundingClientRect()), F = [...document.querySelectorAll(".gwfr .fr")].map((e) => e.getBoundingClientRect()); return B.some((b) => F.some((r) => Math.min(b.right, r.right) - Math.max(b.left, r.left) > 24 && Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top) > 24)); })).toBe(false);
    expect(errs).toEqual([]);
  });
});
