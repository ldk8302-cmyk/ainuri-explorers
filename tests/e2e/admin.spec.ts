import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import { enter, goHome, playStage, closeStamp, openTeacher, SERVER, LOCAL, notMe, subj } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

async function wire(ctx: BrowserContext, gas: any) {
  await ctx.route("https://mock.sheet.test/**", async (route) => {
    const req = route.request();
    if (req.method() === "GET") {
      const u = new URL(req.url()), extra: any = {};
      u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") extra[k] = v; });
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(gas.get(u.searchParams.get("k") || "", extra)) });
    }
    gas.post(req.postData() || "");
    return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
}
const row = (p: Page, n: string) => p.locator(".mngt tr", { has: p.locator("td.nm", { hasText: new RegExp(`^${n}$`) }) });
const shot = async (p: Page, name: string) => { await p.waitForTimeout(500); await p.screenshot({ path: `shots/admin/${name}.png` }); };

test("선생님 친구 관리(구글 시트): 선물·모두에게 선물·이름 바꾸기·지우기가 아이 기기에 반영돼요", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390", "한 번만 실행");
  const gas = makeGas("우리반"); gas.props.TEACHER_PIN = "5678";
  const dev = async () => { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await wire(ctx, gas); const p = await ctx.newPage(); await p.goto(SERVER); await p.locator("#cc").fill("우리반"); await p.locator("[data-act=setCode]").click(); return { ctx, p }; };
  // 아이 기기 두 대
  const A = await dev(); await enter(A.p, "하준");
  await subj(A.p, "m"); await playStage(A.p, { wrong: 0 }); await goHome(A.p);
  const B = await dev(); await enter(B.p, "서윤", "f");
  const C = await dev(); await enter(C.p, "지우개");
  await expect.poll(() => Object.keys(gas.get("우리반").players).length).toBe(3);
  await expect.poll(() => (Object.values(gas.get("우리반").players).find((x: any) => x.n === "서윤") as any)?.pt).toBe(10); // 첫 출석 도장 +10P 가 서버에 닿은 뒤에
  const ha = () => Object.values(gas.get("우리반").players).find((x: any) => x.n === "하준") as any;
  const ptA = ha().pt, tkA = ha().tk, bhA = Number(ha().bh) || 0; // 깜짝 상자 힌트 등 이미 가진 것
  // 하준 기기는 잠시 닫아 둬요(열어 두면 자동 새로고침이 선물을 먼저 받아 가서, 다시 열었을 때 알림이 안 보여요)
  await A.p.goto("about:blank");
  // 선생님 기기
  const T = await dev();
  await expect(T.p.locator("#nm")).toBeVisible();
  for (let i = 0; i < 5; i++) await T.p.locator("header.title").click();
  await T.p.locator("#tpin").fill("5678"); await T.p.locator("[data-act=tpin]").click();
  await expect(T.p.locator(".mng")).toBeVisible();
  await expect(T.p.locator(".mngt tbody tr")).toHaveCount(3);
  await T.p.evaluate(() => document.querySelector(".mng")?.scrollIntoView()); await shot(T.p, "1-친구관리"); // 자동 새로고침으로 다시 그려질 수 있어요
  // 하준에게 선물: +50P, 티켓 1, 힌트 3, 한마디
  await row(T.p, "하준").locator("[data-act=adm][data-arg^=gift]").click();
  await T.p.locator("[data-act=admQ][data-arg='pt:50']").click();
  await T.p.locator("[data-act=admQ][data-arg='tk:1']").click();
  await T.p.locator("[data-act=admQ][data-arg='bh:3']").click();
  await T.p.locator("#admNote").fill("발표 최고");
  await shot(T.p, "2-선물창");
  await T.p.locator("[data-act=admGo]").click();
  await expect(T.p.locator(".note")).toContainText("하준에게 선물을 보냈어요");
  await expect(row(T.p, "하준")).toContainText(`${ptA + 50}P`);
  // 모두에게 +10P
  await T.p.locator("[data-act=adm][data-arg='gift:*']").click();
  await T.p.locator("#admPt").fill("10");
  await T.p.locator("[data-act=admGo]").click();
  await expect(row(T.p, "서윤")).toContainText("20P"); // 도장 10 + 선물 10
  // 서윤 → 서윤이 이름 바꾸기
  await row(T.p, "서윤").locator("[data-act=adm][data-arg^=ren]").click();
  await T.p.locator("#admName").fill("서윤이");
  await shot(T.p, "3-이름바꾸기");
  await T.p.locator("[data-act=admGo]").click();
  await expect(row(T.p, "서윤이")).toHaveCount(1);
  // 이미 있는 이름으로는 안 돼요
  await row(T.p, "서윤이").locator("[data-act=adm][data-arg^=ren]").click();
  await T.p.locator("#admName").fill("하준");
  await T.p.locator("[data-act=admGo]").click();
  await expect(T.p.locator(".admmsg")).toContainText("이미 있어요");
  await T.p.locator("[data-act=admX]").click();
  // 지우개 지우기(이름 확인)
  await row(T.p, "지우개").locator("[data-act=adm][data-arg^=del]").click();
  await expect(T.p.locator("#acctGo")).toBeDisabled();
  await T.p.locator("#acctName").fill("지우개");
  await T.p.locator("#acctGo").click();
  await expect(T.p.locator(".mngt tbody tr")).toHaveCount(2);
  expect(Object.values(gas.get("우리반").players).map((x: any) => x.n).sort()).toEqual(["서윤이", "하준"]);
  // 아이 기기: 다시 불러오면 선물 알림 · 새 이름 · 지워짐
  await A.p.goto(SERVER); await closeStamp(A.p);
  await expect(A.p.locator(".note")).toContainText("선물이 왔어요");
  await expect(A.p.locator(".chips")).toContainText(`${ptA + 60}P`);
  expect(await A.p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].tk; })).toBe(tkA + 1);
  expect(await A.p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].bh; })).toBe(bhA + 3);
  await shot(A.p, "4-아이-선물알림");
  await B.p.reload(); await closeStamp(B.p);
  await expect(B.p.locator(".ribbon")).toContainText("서윤이");
  // 이름을 바꾼 친구가 예전 이름으로 놀아도(옛 기기에 남은 기록) 서버에 옛 이름이 다시 생기지 않아요
  await C.p.reload();
  await expect(C.p.locator("#nm")).toBeVisible();
  // 선생님 선물은 옛 기기가 선물 전 기록을 저장해도 사라지지 않아요
  const before = Object.values(gas.get("우리반").players).find((x: any) => x.n === "하준") as any;
  gas.post(JSON.stringify({ c: "우리반", id: Object.keys(gas.get("우리반").players).find((k) => gas.get("우리반").players[k].n === "하준"), d: { ...before, pt: 0, tk: 0, gs: 0, done: before.done + 1, ts: Date.now() } }));
  expect((Object.values(gas.get("우리반").players).find((x: any) => x.n === "하준") as any).pt).toBe(60);
  for (const x of [A, B, C, T]) await x.ctx.close();
});

test("선생님 친구 관리(이 기기 모드): 선물·이름 바꾸기·지우기", async ({ page: p }, info) => {
  test.skip(info.project.name !== "w360", "한 번만 실행");
  await p.goto(LOCAL);
  await enter(p, "민준");
  await notMe(p);
  await enter(p, "하린", "f");
  await openTeacher(p, "4321");
  await row(p, "민준").locator("[data-act=adm][data-arg^=gift]").click();
  await p.locator("#admTk").fill("2");
  await p.locator("[data-act=admGo]").click();
  await expect(row(p, "민준")).toContainText("2");
  expect(await p.evaluate(() => Object.values((window as any).__kk.st.P).find((x: any) => x.n === "민준")!.tk)).toBe(2);
  await row(p, "하린").locator("[data-act=adm][data-arg^=ren]").click();
  await p.locator("#admName").fill("하린이");
  await p.locator("[data-act=admGo]").click();
  await expect(row(p, "하린이")).toHaveCount(1);
  expect(await p.evaluate(() => (window as any).__kk.st.P[(window as any).__kk.st.me].n)).toBe("하린이");
  await row(p, "민준").locator("[data-act=adm][data-arg^=del]").click();
  await p.locator("#acctName").fill("민준");
  await p.locator("#acctGo").click();
  await expect(p.locator(".mngt tbody tr")).toHaveCount(1);
});
