import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, noHorizontalOverflow } from "./helpers";

/** 누리 돌보기: 밥 · 간식 · 화장실 · 놀이 · 병과 주사 */
const me = (p: Page, o: object) => p.evaluate((o) => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], o); k.saveLocal(); k.render(); }, o);
const care = (p: Page, o: object) => p.evaluate((o) => {
  const k = (window as any).__kk, id = k.st.P[k.st.me].id, d = new Date();
  localStorage.setItem("kk-care-" + id, JSON.stringify({ f: 15, c: 80, j: 20, t: Date.now(), poo: 0, love: 0, day: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, tk: 0, hold: 0, lazy: 0, sn: 0, ill: "", rest: 0, ...o })); k.render();
}, o);
const val = (p: Page, k: string) => p.evaluate((k) => { const w = (window as any).__kk; return w.st.P[w.st.me][k]; }, k);
const start = async (p: Page, n: string) => { await p.addInitScript(() => localStorage.setItem("kk-vo", "0")); await p.goto(LOCAL); await enter(p, n); };
const shot = async (p: Page, n: string) => { const c = p.locator(".nuricard"); await c.scrollIntoViewIfNeeded(); await p.screenshot({ path: `shots/phase32/${n}.png`, clip: (await c.boundingBox())! }); };

test.describe("누리 돌보기", () => {
  test("메뉴는 밥 · 간식 · 화장실 · 놀이, 먹은 만큼 자라고 퀴즈 경험치로는 안 자라요", async ({ page: p }) => {
    await start(p, "돌보기"); await me(p, { nu: 14, pt: 100 }); await care(p, { love: 9 });
    const card = p.locator(".nuricard"), b = card.locator(".cbtn");
    expect(await b.locator("small").allTextContents()).toEqual(["밥", "간식", "화장실", "놀이"]);
    await expect(b.nth(0)).toHaveClass(/call/); // 배고프면 밥 버튼이 불러요
    await shot(p, "care-hungry");
    await b.nth(0).click();
    await expect.poll(() => val(p, "pt")).toBe(80); expect(await val(p, "nu")).toBe(15);
    await expect(p.locator(".hbub")).toContainText("티켓"); // 하트 9 → 10
    await b.nth(1).click(); await expect.poll(() => val(p, "nu")).toBe(16); expect(await val(p, "pt")).toBe(70);
    await b.nth(2).click(); await expect(p.locator(".hbub")).toContainText("시원해");
    await b.nth(3).click(); await expect(p.locator(".hbub")).toContainText("재밌다"); expect(await val(p, "pt")).toBe(70);
    await me(p, { xp: 50000 }); await expect(card).toContainText("아기 누리");
    await me(p, { pt: 5 }); await b.nth(1).click(); await expect(p.locator(".hbub")).toContainText("모자라요");
    await noHorizontalOverflow(p);
  });
  test("간식 4개째에 병 → 주사 → 쉬는 동안 안 자라요", async ({ page: p }) => {
    await start(p, "아픈누리"); await me(p, { nu: 45, pt: 500 }); await care(p, { sn: 2 });
    const b = p.locator(".nuricard .cbtn");
    await b.nth(1).click(); await expect(p.locator(".hbub")).toContainText("오늘 간식은 그만");
    await b.nth(1).click();
    await expect(p.locator("#illm")).toContainText("배탈");
    await p.waitForTimeout(1200); await p.screenshot({ path: "shots/phase32/ill.png" });
    await p.evaluate(() => document.getElementById("illm")!.remove()); // 창이 닫혀도 카드에서 다시 갈 수 있어요
    await expect(b).toHaveCount(0); await shot(p, "care-ill");
    await p.locator("[data-act=careIll]").click(); await p.locator("[data-act=careShot]").click();
    await expect(p.locator("#illm")).toContainText("잘 참았어요"); await p.waitForTimeout(700); await p.screenshot({ path: "shots/phase32/shot.png" });
    await p.locator("[data-act=illX]").click();
    await expect(p.locator(".nuricard .nnum")).toContainText("12시간"); await shot(p, "care-rest");
    const n = await val(p, "nu"); await b.nth(0).click(); await expect(p.locator(".hbub")).toContainText("맛있다"); expect(await val(p, "nu")).toBe(n);
    await b.nth(1).click(); await expect(p.locator(".hbub")).toContainText("약을 먹는 중");
  });
  test("알도 같은 메뉴로 먹고 자라요", async ({ page: p }) => {
    await start(p, "알돌보기"); await me(p, { pt: 100 }); await care(p, {});
    await p.locator(".nuricard .cbtn").nth(0).click(); await expect.poll(() => val(p, "nu")).toBe(1);
    await expect(p.locator(".hbub")).toContainText("알이"); await shot(p, "care-egg");
  });
  test("태어난 누리는 아기 목소리 녹음으로 말하고, 알일 때는 읽어 주는 목소리예요", async ({ page: p }) => {
    await p.addInitScript(() => {
      localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-wa", "0");
      const w = window as any; w.__played = [];
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) { if (/voice\//.test(this.src)) w.__played.push(this.src); return play.call(this); };
    });
    const played = () => p.evaluate(() => (window as any).__played.splice(0) as string[]);
    await p.goto(LOCAL); await enter(p, "아기말"); await care(p, {}); await me(p, { pt: 500 });
    await p.locator(".nuricard .cbtn").nth(0).click(); await expect.poll(played, { timeout: 8000 }).toContainEqual(expect.stringMatching(/voice\/st\/752bd014\.mp3$/)); // 냠냠! 알이 들썩들썩해요(책 밖은 모두 voice/st)
    await me(p, { nu: 14 }); await care(p, {});
    await p.locator("[data-act=nuriTalk]").first().click();
    await expect.poll(played, { timeout: 8000 }).toContainEqual(expect.stringMatching(/voice\/nuri\/0c737eca\.mp3$/)); // 꼬르륵… 배고파. 밥 줄래?
    await p.locator(".nuricard .cbtn").nth(0).click();
    await expect.poll(played, { timeout: 8000 }).toContainEqual(expect.stringMatching(/voice\/nuri\/0f66d108\.mp3$/)); // 냠냠! 맛있다!
  });
});
