import { test, expect, type BrowserContext } from "@playwright/test";
import { enter, goHome, playStage, closeStamp, SERVER } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

async function wire(ctx: BrowserContext, gas: any) {
  await ctx.route("https://mock.sheet.test/**", async (route) => {
    const req = route.request();
    if (req.method() === "GET") {
      const u = new URL(req.url()), c = u.searchParams.get("k") || "", pin = u.searchParams.get("pin");
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(gas.get(c, pin === null ? {} : { pin })) });
    }
    gas.post(req.postData() || "");
    return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
}
const names = (p: any) => p.evaluate(() => Object.values((window as any).__kk.st.P).map((x: any) => x.n).sort());

test("여러 반: 코드마다 시트·순위가 따로, 한 기기에서 반을 바꿔도 기록이 섞이지 않아요", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390", "한 번만 실행");
  const gas = makeGas("blue");
  Object.assign(gas.props, { CLASS_NAME: "파랑새반", CLASSES: "해님반=sun2027" });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await wire(ctx, gas);
  const p = await ctx.newPage();
  await p.goto(SERVER);
  // 파랑새반
  await p.locator("#cc").fill("blue");
  await p.locator("[data-act=setCode]").click();
  await enter(p, "하준");
  await expect(p.locator(".clsname")).toContainText("파랑새반");
  await p.locator("[data-act=start][data-arg=m]").click();
  await playStage(p, { wrong: 0 });
  await goHome(p);
  await expect.poll(() => Object.keys(gas.get("blue").players).length).toBe(1);
  // 내 기록 관리 → 다른 반 코드로
  await p.locator("[data-act=acct]").click();
  await p.locator("[data-act=chgClass]").click();
  await expect(p.locator("#cc")).toBeVisible();
  await p.locator("#cc").fill("sun2027");
  await p.locator("[data-act=setCode]").click();
  await expect(p.locator("#nm")).toBeVisible(); // 해님반에서는 새로 이름을 써요
  await enter(p, "서윤", "f");
  await expect(p.locator(".clsname")).toContainText("해님반");
  await p.locator("[data-act=start][data-arg=h]").click();
  await playStage(p, { wrong: 0 });
  await goHome(p);
  await expect.poll(() => Object.values(gas.get("sun2027").players).map((x: any) => x.n)).toEqual(["서윤"]);
  expect(Object.values(gas.get("blue").players).map((x: any) => x.n)).toEqual(["하준"]); // 파랑새반에 섞이지 않아요
  expect(Object.keys(gas.sheets)).toContain("players_해님반");
  expect(await names(p)).toEqual(["서윤"]);
  await p.locator("[data-act=tab][data-arg=board]").click();
  await expect(p.locator(".board, .card").first()).not.toContainText("하준");
  // 다시 파랑새반으로: 하준이로 바로 이어서
  await p.locator("[data-act=tab][data-arg=home]").click();
  await p.locator("[data-act=acct]").click();
  await p.locator("[data-act=chgClass]").click();
  await p.locator("#cc").fill("blue");
  await p.locator("[data-act=setCode]").click();
  await closeStamp(p);
  await expect(p.locator(".ribbon")).toContainText("하준");
  await expect(p.locator(".clsname")).toContainText("파랑새반");
  await expect.poll(() => names(p)).toEqual(["하준"]);
  if (info.project.name === "w390") await p.screenshot({ path: "shots/classes-파랑새반.png" });
  await ctx.close();
});
