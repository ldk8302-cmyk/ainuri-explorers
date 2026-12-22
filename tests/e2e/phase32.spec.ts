import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter } from "./helpers";

/** 32단계: 누리 돌보기(다마고치처럼 밥·똥·놀이) */
const setMe = (p: Page, f: (pl: any) => void) => p.evaluate((src) => {
  const k = (window as any).__kk; const pl = k.st.P[k.st.me]; new Function("pl", src)(pl); k.saveLocal(); k.render();
}, `(${f.toString()})(pl)`);

test.describe("32단계: 누리 돌보기", () => {
  test("포인트로 밥 주고, 똥 치우고, 놀아 줘요", async ({ page: p }) => {
    await p.addInitScript(() => localStorage.setItem("kk-vo", "0"));
    await p.goto(LOCAL); await enter(p, "돌보기");
    await setMe(p, (pl) => { pl.xp = 700; pl.pt = 100; });
    // 배고픈 누리(하루 지난 것처럼)
    await p.evaluate(() => { const k = (window as any).__kk; const id = k.st.P[k.st.me].id; localStorage.setItem("kk-care-" + id, JSON.stringify({ f: 15, c: 80, j: 20, t: Date.now(), pend: 1, dg: Date.now() - 4 * 60000, poo: 0, love: 9, day: "x", tk: 0 })); k.render(); });
    const card = p.locator(".nuricard");
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator(".npoo")).toHaveCount(1); // 밥 먹고 3분 지나서 똥 1개
    await expect(card.locator(".nuric")).toHaveAttribute("aria-label", /똥/);
    await p.screenshot({ path: "shots/phase32/care-before.png", fullPage: false, clip: (await card.boundingBox())! });
    await card.locator('.cbtn[data-arg="rice"]').click();
    await expect.poll((() => p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].pt; }))).toBe(80);
    await expect(p.locator(".hbub")).toContainText("티켓"); // 하트 9 → 10: 🎟️
    await card.locator(".npoo").first().click();
    await expect(card.locator(".npoo")).toHaveCount(0);
    await card.locator('.cbtn[data-arg="ball"]').click();
    await expect.poll((() => p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].pt; }))).toBe(65);
    await setMe(p, (pl) => { pl.pt = 5; });
    await card.locator('.cbtn[data-arg="cake"]').click();
    await expect(p.locator(".hbub")).toContainText("모자라요");
    await p.waitForTimeout(3800);
    await p.screenshot({ path: "shots/phase32/care-after.png", clip: (await card.boundingBox())! });
  });
  test("알일 때는 햇볕·담요·노래로 돌봐요", async ({ page: p }) => {
    await p.addInitScript(() => localStorage.setItem("kk-vo", "0"));
    await p.goto(LOCAL); await enter(p, "알돌보기");
    const card = p.locator(".nuricard");
    for (const [i, nm] of ["햇볕", "담요", "모닥불", "노래"].entries()) await expect(card.locator(".cbtn").nth(i)).toHaveAttribute("aria-label", new RegExp(nm));
    await card.scrollIntoViewIfNeeded();
    await p.screenshot({ path: "shots/phase32/care-egg.png", clip: (await card.boundingBox())! });
  });
});
