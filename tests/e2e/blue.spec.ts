import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import { enter, SERVER, openBook, toRoom } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

async function wire(ctx: BrowserContext, gas: any) {
  await ctx.route("https://mock.sheet.test/**", async (route) => {
    const req = route.request();
    if (req.method() === "GET") {
      const u = new URL(req.url()), all: any = {}; u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") all[k] = v; });
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(gas.get(u.searchParams.get("k") || "", all)) });
    }
    gas.post(req.postData() || "");
    return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
}
const shelf = async (p: Page) => { await p.locator("[data-act=stories]").first().click(); await expect(p.locator(".shelf")).toBeVisible(); };

test("🐦 파랑새반 이야기: 파랑새반 · 토끼반 코드로 들어왔을 때만 책장에 보이고 끝까지 읽을 수 있어요", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390", "한 번만 실행");
  const gas = makeGas("blue");
  Object.assign(gas.props, { CLASS_NAME: "파랑새반", CLASSES: "해님반=sun2027,토끼반=rabbit27" });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await wire(ctx, gas);
  const p = await ctx.newPage();
  // 다른 반(해님반)에서는 안 보여요
  await p.goto(SERVER);
  await p.locator("#cc").fill("sun2027"); await p.locator("[data-act=setCode]").click();
  await enter(p, "서윤", "f");
  await expect(p.locator(".clsname")).toContainText("해님반");
  await expect(p.locator("[data-act=stories]").first()).toContainText("/ 22");
  await shelf(p);
  await expect(p.locator(".shelf")).not.toContainText("파랑새반 이야기");
  await expect(p.locator('#storym [data-ks~="jungle"]')).toHaveCount(0);
  await expect(p.locator('#storym [data-ks~="santa"]')).toHaveCount(0);
  await expect(p.locator('#storym [data-ks~="ocean"]')).toHaveCount(0);
  await expect(p.locator('#storym [data-ks~="dino"]')).toHaveCount(0);
  await expect(p.locator('#storym [data-ks~="pu"]')).toHaveCount(1); // 🧸 푸언니 이야기는 모든 반에서
  await expect(p.locator('#storym [data-ks~="pu2"]')).toHaveCount(1); // 🧸 푸언니 이야기는 모든 반에서
  await expect(p.locator('#storym [data-ks~="ballet"]')).toHaveCount(0);
  await expect(p.locator('#storym [data-ks~="pu3"]')).toHaveCount(1); // 🧸 푸언니 이야기는 모든 반에서
  await p.close();
  // 파랑새반에서는 푸언니 다음 방으로 보여요
  const q = await ctx.newPage();
  await q.goto(SERVER);
  await q.evaluate(() => { localStorage.clear(); });
  await q.goto(SERVER);
  await q.locator("#cc").fill("blue"); await q.locator("[data-act=setCode]").click();
  await enter(q, "하준");
  await expect(q.locator(".clsname")).toContainText("파랑새반");
  await expect(q.locator("[data-act=stories]").first()).toContainText("/ 27");
  await shelf(q);
  await expect(q.locator(".shelfh")).toHaveText([/푸언니 이야기/, /파랑새반 이야기/, /세계 명작/, /전래동화/]);
  await q.screenshot({ path: "shots/blue/shelf.png" });
  await openBook(q, "jungle");
  await expect(q.locator("#bigv, .reader").first()).toBeVisible();
  await q.waitForTimeout(800);
  await q.screenshot({ path: "shots/blue/read.png" });
  // 중간 그림 파일이 잘 열려요(몇 장을 골라 열어 봐요)
  const bad = await q.evaluate(async () => {
    const L = ["01b", "02c", "05c", "07f", "09d", "10d", "11e", "13b", "14d"], out: string[] = [];
    for (const n of L) { const i = new Image(); i.src = `art/tales/jungle/jungle-p${n}.webp`; await i.decode().catch(() => out.push(n)); }
    return out;
  });
  expect(bad).toEqual([]);
  // 2권 「산타 할아버지가 오실까?」
  await q.goto(SERVER);
  await shelf(q);
  await expect(q.locator('#storym [data-ks~="pu3"]')).toHaveCount(1); // 푸언니 3권 「푸동이와 초록 단추」
  await toRoom(q, "santa");
  await expect(q.locator('[data-s="o:santa"]')).toHaveCount(1);
  await expect(q.locator('[data-s="o:ocean"]')).toHaveCount(1); // 3권 「바다야, 안녕!」
  await expect(q.locator('[data-s="o:dino"]')).toHaveCount(1); // 4권 「공룡 박사 주환이」
  await openBook(q, "santa");
  await expect(q.locator("#bigv, .reader").first()).toBeVisible();
  await q.waitForTimeout(800);
  await q.screenshot({ path: "shots/blue/santa.png" });
  await q.close();
  // 🐰 토끼반에서도 파랑새반 이야기 5권을 모두 봐요
  const r = await ctx.newPage();
  await r.goto(SERVER);
  await r.evaluate(() => { localStorage.clear(); });
  await r.goto(SERVER);
  await r.locator("#cc").fill("rabbit27"); await r.locator("[data-act=setCode]").click();
  await enter(r, "지우", "f");
  await expect(r.locator(".clsname")).toContainText("토끼반");
  await expect(r.locator("[data-act=stories]").first()).toContainText("/ 27");
  await shelf(r);
  await expect(r.locator(".shelfh").nth(1)).toContainText("파랑새반 이야기");
  for (const k of ["jungle", "santa", "ocean", "dino", "pu", "pu2", "pu3", "ballet"]) await expect(r.locator(`#storym [data-ks~="${k}"]`)).toHaveCount(1);
  await ctx.close();
});
