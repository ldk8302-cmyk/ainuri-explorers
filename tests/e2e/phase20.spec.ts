import { test, expect, type Page, type BrowserContext } from "@playwright/test";
import { LOCAL, SERVER, closeStamp, enter, notMe, openTeacher, passPw } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

const pick = async (p: Page, ...ix: number[]) => { for (const i of ix) await p.locator(`#pwv [data-act=pwPick][data-arg="${i}"]`).click(); };
const shot = async (p: Page, name: string) => { await p.waitForTimeout(300); await p.screenshot({ path: `shots/phase20/${name}.png` }); };

async function wire(ctx: BrowserContext, gas: any) {
  await ctx.route("https://mock.sheet.test/**", async (route) => {
    const req = route.request();
    if (req.method() === "GET") {
      const u = new URL(req.url()), all: any = {};
      u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") all[k] = v; });
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(gas.get(u.searchParams.get("k") || "", all)) });
    }
    gas.post(req.postData() || "");
    return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
}
async function device(browser: any, gas: any) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await wire(ctx, gas);
  const p = await ctx.newPage();
  await p.goto(SERVER);
  await p.locator("#cc").fill("우리반");
  await p.locator("[data-act=setCode]").click();
  await expect(p.locator("#nm")).toBeVisible();
  return { ctx, p };
}
async function typeName(p: Page, n: string, g = "m") {
  await p.locator("#nm").fill(n);
  if (await p.locator(`[data-act=gender][data-arg=${g}]`).count()) await p.locator(`[data-act=gender][data-arg=${g}]`).click();
  await p.locator("[data-act=enter]").click();
  await expect(p.locator("#pwv")).toBeVisible();
}

test.describe("🔑 그림 비밀번호: 다른 친구가 내 이름으로 들어오지 못해요", () => {
  test("이 기기 모드: 정하기(두 번 확인) → 내가 아니에요 → 틀리면 못 들어가요 → 맞히면 들어가요 → 선생님이 지우면 새로 정해요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await typeName(p, "도윤");
    await expect(p.locator("#pwv")).toHaveAttribute("data-mode", "set");
    if (ti.project.name === "w390") await shot(p, "1-정하기");
    await pick(p, 3, 6, 9);
    await expect(p.locator("#pwv")).toHaveAttribute("data-mode", "again");
    await pick(p, 3, 6, 8); // 다르게 → 처음부터
    await expect(p.locator("#pwv")).toHaveAttribute("data-mode", "set");
    await expect(p.locator(".pwmsg")).toContainText("처음과 달라요");
    await pick(p, 3, 6, 9);
    await pick(p, 3, 6);
    await p.locator("[data-act=pwUndo]").click();
    await pick(p, 6, 9);
    await expect(p.locator(".hero")).toBeVisible();
    await closeStamp(p);
    // 같은 기기는 다음부터 묻지 않아요
    await p.reload();
    await expect(p.locator(".hero")).toBeVisible();
    // 다른 친구가 이 기기에서 도윤이 이름으로 들어오려고 해요
    await notMe(p);
    await typeName(p, "도윤");
    await expect(p.locator("#pwv")).toHaveAttribute("data-mode", "check");
    await pick(p, 0, 1, 2);
    await expect(p.locator(".pwmsg")).toContainText("그림이 달라요");
    await expect(p.locator(".hero")).toHaveCount(0);
    if (ti.project.name === "w390") await shot(p, "2-틀림");
    await pick(p, 3, 6, 9);
    await expect(p.locator(".hero")).toBeVisible();
    await closeStamp(p);
    // 선생님이 그림 비밀번호를 지워요
    await openTeacher(p);
    await p.locator(".mngt [data-act=adm][data-arg^='pwr:']").click();
    await p.locator("#admm [data-act=admGo]").click();
    await expect(p.locator(".mngt [data-act=adm][data-arg^='pwr:']")).toHaveCount(0);
    await p.locator("[data-act=tab][data-arg=home]").first().click();
    // 지금 들어와 있는 친구는 첫 화면에서 새로 정해요(다음에 할게요도 돼요)
    await expect(p.locator("#pwv")).toHaveAttribute("data-mode", "set");
    await expect(p.locator("[data-act=pwSkip]")).toBeVisible();
    await p.locator("[data-act=pwSkip]").click();
    await expect(p.locator(".hero")).toBeVisible();
  });

  test("서버 모드: 다른 기기에서 내 이름 → 그림을 맞혀야 들어가요 · 친구 목록에 암호가 없어요", async ({ browser }) => {
    const gas = makeGas("우리반");
    const A = await device(browser, gas);
    await enter(A.p, "하린", "f"); // 테스트 그림 🐶🐱🐰
    const id = Object.keys(gas.get("우리반").players)[0];
    expect(id).toBeTruthy();
    const list = gas.get("우리반");
    expect(list.pwv).toBe(1);
    expect(list.pwk).toEqual([id]);
    expect(JSON.stringify(list)).not.toContain(JSON.parse(gas.props.PW)[id]); // 암호는 목록에 안 나와요
    const B = await device(browser, gas);
    await typeName(B.p, "하린");
    await expect(B.p.locator("#pwv")).toHaveAttribute("data-mode", "check");
    for (let k = 0; k < 2; k++) { await pick(B.p, 5, 4, 3); await expect(B.p.locator(".pwmsg")).toContainText("그림이 달라요"); }
    await expect(B.p.locator(".hero")).toHaveCount(0);
    await pick(B.p, 0, 1, 2);
    await expect(B.p.locator(".hero")).toBeVisible();
    // 5번 넘게 틀리면 잠깐 쉬어요(서버가 막아요)
    const C = await device(browser, gas);
    await typeName(C.p, "하린");
    for (let k = 0; k < 5; k++) await pick(C.p, 9, 9, 9);
    await pick(C.p, 0, 1, 2);
    await expect(C.p.locator(".pwmsg")).toContainText("5분 뒤");
    await expect(C.p.locator(".hero")).toHaveCount(0);
    for (const d of [A, B, C]) await d.ctx.close();
  });

  test("예전 Apps Script(그림 비밀번호 없음)에서는 이름만으로 들어가요", async ({ browser }) => {
    const gas = makeGas("우리반");
    const ctx = await browser.newContext();
    await ctx.route("https://mock.sheet.test/**", async (route) => {
      const req = route.request();
      if (req.method() === "GET") { const j = gas.get(new URL(req.url()).searchParams.get("k") || ""); delete j.pwv; delete j.pwk; return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(j) }); }
      gas.post(req.postData() || ""); return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });
    const p = await ctx.newPage();
    await p.goto(SERVER);
    await p.locator("#cc").fill("우리반");
    await p.locator("[data-act=setCode]").click();
    await p.locator("#nm").fill("예전");
    await p.locator("[data-act=gender][data-arg=m]").click();
    await p.locator("[data-act=enter]").click();
    await expect(p.locator(".hero")).toBeVisible();
    await expect(p.locator("#pwv")).toHaveCount(0);
    await ctx.close();
  });
});
