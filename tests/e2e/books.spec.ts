import { test, expect, type BrowserContext } from "@playwright/test";
import { enter, openTeacher, SERVER } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

/** 📖 관리자 화면: 책마다 읽은 친구 · 아직 안 읽은 친구 — 예전에 이 기기에서 읽은 기록도 들어오면 올라가요 */
test("📖 관리자 화면에서 공룡 박사 주환이를 누가 읽었는지 봐요", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390", "한 번만 실행");
  const gas = makeGas("ainuri"); gas.props.TEACHER_PIN = "5678";
  const wire = (ctx: BrowserContext) => ctx.route("https://mock.sheet.test/**", async (route) => {
    const req = route.request();
    if (req.method() !== "GET") { gas.post(req.postData() || ""); return route.fulfill({ status: 200, contentType: "application/json", body: "{}" }); }
    const u = new URL(req.url()), extra: any = {};
    u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") extra[k] = v; });
    return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(gas.get(u.searchParams.get("k") || "", extra)) });
  });
  const dev = async () => { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); await wire(ctx); const p = await ctx.newPage(); await p.goto(SERVER); await p.locator("#cc").fill("ainuri"); await p.locator("[data-act=setCode]").click(); return p; };
  const find = (n: string) => Object.values(gas.get("ainuri").players).find((x: any) => x.n === n) as any;
  const A = await dev(); await enter(A, "하준");
  await expect.poll(() => find("하준")?.pt).toBe(10);
  // 이 기능이 생기기 전에 읽은 기록이 기기에만 있어요 → 다시 들어오면 서버로
  await A.evaluate(() => localStorage.setItem("kk-bk-" + localStorage.getItem("kk-me"), '{"dino":3}'));
  await A.reload();
  await expect.poll(() => find("하준")?.eq?.zb).toBe("b_dinoxd");
  const B = await dev(); await enter(B, "서윤", "f");
  await expect.poll(() => find("서윤")?.pt).toBe(10);
  const T = await dev(); await openTeacher(T, "5678");
  await expect(T.locator(".v-admin")).not.toContainText("운영자");
  await expect(T.locator(".opcard")).toContainText("관리자 모드");
  const r = T.locator('[data-act=bkOpen][data-arg="dino"]');
  await expect(r).toContainText("공룡 박사 주환이"); await expect(r).toContainText("1 / 2명");
  await r.click();
  await expect(T.locator(".bkwho p").nth(0)).toContainText("하준 ★★★"); await expect(T.locator(".bkwho p").nth(1)).toContainText("서윤");
  await T.locator(".bkadm").scrollIntoViewIfNeeded(); await T.locator(".bkadm").screenshot({ path: "shots/admin/books.png" });
  expect(await T.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await r.click(); await expect(T.locator(".bkwho")).toHaveCount(0);
});
