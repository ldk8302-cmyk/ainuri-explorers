import { test, expect, type BrowserContext } from "@playwright/test";
import { enter, goHome, playStage, closeStamp, SERVER, openSettings, subj } from "./helpers";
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
const names = (p: any) => p.evaluate(() => Object.values((window as any).__kk.st.P).map((x: any) => x.n).sort());

test("여러 반: 코드마다 시트·순위가 따로, 한 기기에서 반을 바꿔도 기록이 섞이지 않아요", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390", "한 번만 실행");
  const gas = makeGas("blue");
  Object.assign(gas.props, { CLASS_NAME: "파랑새반", CLASSES: "해님반=sun2027", "TEACHERS_해님반": '["민지",""]' });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await wire(ctx, gas);
  const p = await ctx.newPage();
  await p.goto(SERVER);
  // 파랑새반
  await p.locator("#cc").fill("blue");
  await p.locator("[data-act=setCode]").click();
  await enter(p, "하준");
  await expect(p.locator(".clsname")).toContainText("파랑새반");
  await subj(p, "m");
  await playStage(p, { wrong: 0 });
  await goHome(p);
  await expect.poll(() => Object.keys(gas.get("blue").players).length).toBe(1);
  // 설정 → 반 바꾸기 → 다른 반 코드로
  await openSettings(p);
  await p.locator("#acctm [data-act=acctStep][data-arg=cls]").click();
  // 정말 바꿀지 한 번 물어봐요: "아니요"는 설정으로 돌아가고 반은 그대로예요
  await expect(p.locator("#acctm .clsq")).toContainText("정말 반을 바꿀까요?");
  await p.waitForTimeout(500); await p.screenshot({ path: "shots/반-바꾸기-확인.png" });
  await p.locator("#acctm .clsq [data-act=acctStep][data-arg=set]").click();
  await expect(p.locator("#acctm .setm")).toBeVisible();
  await expect(p.locator(".clsname")).toContainText("파랑새반");
  await p.locator("#acctm [data-act=acctStep][data-arg=cls]").click();
  await p.locator("#acctm [data-act=chgClass]").click();
  await expect(p.locator("#cc")).toBeVisible();
  await p.locator("#cc").fill("sun2027");
  await p.locator("[data-act=setCode]").click();
  await expect(p.locator("#nm")).toBeVisible(); // 해님반에서는 새로 이름을 써요
  await enter(p, "서윤", "f");
  await expect(p.locator(".clsname")).toContainText("해님반");
  // 해님반 문제에는 해님반 친구 이름만(파랑새반 이름은 안 나와요)
  const fr = (): Promise<string[]> => p.evaluate(() => (window as any).__kk.friends());
  expect(await fr()).toContain("서윤");
  expect(await fr()).not.toContain("지아");
  // 해님반 선생님 이름(정하지 않은 칸은 부담임 선생님) · 파랑새반 선생님은 안 나와요
  await expect(p.locator(".card:has(.npc)")).toContainText("민지 선생님");
  await expect(p.locator(".card:has(.npc)")).toContainText("부담임 선생님");
  await expect(p.locator("main")).not.toContainText("소미 선생님");
  await subj(p, "h");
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
  await openSettings(p);
  await p.locator("#acctm [data-act=acctStep][data-arg=cls]").click();
  await p.locator("#acctm [data-act=chgClass]").click();
  await p.locator("#cc").fill("blue");
  await p.locator("[data-act=setCode]").click();
  await closeStamp(p);
  await expect(p.locator(".ribbon")).toContainText("하준");
  await expect(p.locator(".clsname")).toContainText("파랑새반");
  await expect.poll(() => names(p)).toEqual(["하준"]);
  expect(await fr()).toEqual(expect.arrayContaining(["지아", "하준"])); // 파랑새반: 원래 명단 + 들어온 친구
  expect(await fr()).not.toContain("서윤");
  await expect(p.locator("main")).toContainText("소미 선생님");
  await expect(p.locator("main")).not.toContainText("민지 선생님");
  if (info.project.name === "w390") await p.screenshot({ path: "shots/classes-파랑새반.png" });
  await ctx.close();
});

test("반 코드가 없던 예전 기기: 다른 반 코드로 들어가도 예전 반 친구가 새 반 시트·순위에 섞이지 않아요", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390", "한 번만 실행");
  const gas = makeGas("blue");
  Object.assign(gas.props, { CLASS_NAME: "파랑새반", CLASSES: "해님반=sun2027" });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await wire(ctx, gas);
  const p = await ctx.newPage();
  await p.goto(SERVER);
  await p.locator("#cc").fill("blue");
  await p.locator("[data-act=setCode]").click();
  await enter(p, "하준");
  await subj(p, "m");
  await playStage(p, { wrong: 0 });
  await goHome(p);
  await expect.poll(() => Object.keys(gas.get("blue").players).length).toBe(1);
  // 여러 반 기능 전에 쓰던 기기처럼: 반 표시(kk-pc·kk-mec)가 없어요
  await p.evaluate(() => { localStorage.removeItem("kk-pc"); localStorage.removeItem("kk-mec"); });
  await openSettings(p);
  await p.locator("#acctm [data-act=acctStep][data-arg=cls]").click();
  await p.locator("#acctm [data-act=chgClass]").click();
  await p.locator("#cc").fill("sun2027");
  await p.locator("[data-act=setCode]").click();
  await expect(p.locator("#nm")).toBeVisible(); // 파랑새반 하준이로 이어서 들어가지 않아요
  await enter(p, "서윤", "f");
  await expect.poll(() => Object.values(gas.get("sun2027").players).map((x: any) => x.n)).toEqual(["서윤"]);
  expect(await names(p)).toEqual(["서윤"]);
  await p.locator("[data-act=tab][data-arg=board]").click();
  await expect(p.locator("main")).toContainText("서윤");
  await expect(p.locator("main")).not.toContainText("하준");
  expect(Object.values(gas.get("blue").players).map((x: any) => x.n)).toEqual(["하준"]);
  await ctx.close();
});
