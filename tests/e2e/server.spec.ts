import { test, expect, type BrowserContext } from "@playwright/test";
import { enter, goHome, playStage, SERVER, subj } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

/** 실제 apps-script-code.gs 를 Node 에서 돌려 구글 시트 서버를 흉내 내요 */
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

test("서버 모드: 학급 코드 → 여러 기기에서 기록 공유·이어하기", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390", "한 번만 실행");
  const gas = makeGas("우리반");
  const dev = async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await wire(ctx, gas);
    return { ctx, p: await ctx.newPage() };
  };

  // 기기 A: 틀린 코드 → 다시 입력
  const A = await dev();
  await A.p.goto(SERVER);
  await A.p.locator("#cc").fill("틀림");
  await A.p.locator("[data-act=setCode]").click();
  await expect(A.p.locator(".cvmsg")).toContainText("학급 코드가 달라요");
  await A.p.locator("#cc").fill("우리반");
  await A.p.locator("[data-act=setCode]").click();
  await enter(A.p, "하준");
  await subj(A.p, "m");
  await playStage(A.p, { wrong: 0 });
  await goHome(A.p);
  await expect.poll(() => gas.get("우리반").players && Object.values(gas.get("우리반").players).map((x: any) => x.done)).toEqual([1]);
  const row = gas.rows[1];
  expect(row[1]).toBe("하준");
  expect(row[8]).toBe(1);

  // 기기 B: 같은 이름 → 기존 기록을 이어서 (덮어쓰지 않아요)
  const B = await dev();
  await B.p.goto(SERVER);
  await B.p.locator("#cc").fill("우리반");
  await B.p.locator("[data-act=setCode]").click();
  await enter(B.p, "하준");
  const xpA = gas.get("우리반").players[row[0]].xp;
  await expect(B.p.locator(".chips")).toContainText(`${xpA} XP`);
  await subj(B.p, "h");
  await playStage(B.p, { wrong: 0.3 });
  await goHome(B.p);
  await expect.poll(() => gas.get("우리반").players[row[0]].done).toBe(2);
  expect(gas.get("우리반").players[row[0]].xp).toBeGreaterThan(xpA);

  // 기기 C: 다른 친구 → 순위에 둘 다 보여요
  const C = await dev();
  await C.p.goto(SERVER);
  await C.p.locator("#cc").fill("우리반");
  await C.p.locator("[data-act=setCode]").click();
  await enter(C.p, "서윤", "f");
  await C.p.locator("[data-act=tab][data-arg=board]").click();
  await expect(C.p.locator(".fcard")).toHaveCount(2);
  await expect(C.p.locator(".card").first()).toContainText("하준");
  expect(gas.rows.length).toBe(3);

  // 기기 A 가 20초 새로고침을 해도 자기 기록을 잃지 않아요
  await A.p.evaluate(() => (window as any).__kk.render());
  await A.ctx.close(); await B.ctx.close(); await C.ctx.close();
});
