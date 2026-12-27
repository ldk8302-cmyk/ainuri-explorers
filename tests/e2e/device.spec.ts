import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import { enter, noHorizontalOverflow, SERVER } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

/** 📱 내 기기 관리자: 한 번 로그인하면 바로 관리자로 시작하고, 모든 반을 오가도 기록이 남지 않아요 */
let posts = 0;
async function wire(ctx: BrowserContext, gas: any, old = false) {
  posts = 0;
  await ctx.route("https://mock.sheet.test/**", async (route) => {
    const req = route.request();
    if (req.method() === "GET") {
      const u = new URL(req.url()), all: any = {}; u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") all[k] = v; });
      const body = old && all.op === "cls" ? { error: "op" } : gas.get(u.searchParams.get("k") || "", all);
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(body) });
    }
    posts++; gas.post(req.postData() || "");
    return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
}
const mk = () => { const g = makeGas("blue"); Object.assign(g.props, { CLASS_NAME: "파랑새반", CLASSES: "해님반=sun2027, 달님반=moon2027", TEACHER_PIN: "7777", "TEACHER_PIN_달님반": "1111" }); return g; };
async function lock(p: Page, pin: string, mine: boolean) {
  for (let i = 0; i < 5; i++) await p.locator("header.title").click();
  await p.locator("#tpin").fill(pin); await p.screenshot({ path: "shots/device-lock.png" }); if (mine) await p.locator("#tdev").check();
  await p.locator("[data-act=tpin]").click();
}
const me = (p: Page) => p.evaluate(() => (window as any).__kk.st.me);
const saved = (p: Page) => p.evaluate(() => JSON.stringify(Object.entries(localStorage).filter(([k, v]) => k !== "kk-adm" && (k.includes("__op") || String(v).includes("__op")))));

test("한 번 로그인하면 늘 관리자로 시작 · 모든 반을 오가도 기록 없음 · 내 아이 기록은 그대로", async ({ page: p, context }, info) => {
  test.setTimeout(90_000);
  const gas = mk(); await wire(context, gas);
  await context.addInitScript(() => { (window as any).__kkNews = true; }); // 소식 창도 진짜처럼 띄워요
  await p.goto(SERVER);
  await p.locator("#cc").fill("blue"); await p.locator("[data-act=setCode]").click();
  await enter(p, "하준"); const kid = await me(p);
  await p.locator("[data-act=newsOk]").click();
  await expect.poll(() => Object.keys(gas.get("blue").players).length).toBe(1);
  await lock(p, "7777", true);
  await expect(p.locator(".opbar")).toBeVisible(); expect(await me(p)).toBe("__op");
  await expect(p.locator(".v-home")).toBeVisible();
  await noHorizontalOverflow(p); await p.screenshot({ path: `shots/device-${info.project.name}-home.png` });
  const before = posts;
  // 새로 열어도 비밀번호 없이 관리자
  await p.reload(); await expect(p.locator(".opbar")).toBeVisible(); expect(await me(p)).toBe("__op");
  await p.waitForTimeout(800); await expect(p.locator("#newsm")).toHaveCount(0); // 관리자에게는 소식 창이 안 나와요
  // 해님반으로
  await p.locator("[data-act=opCls]").click();
  await expect(p.locator('.opcl [data-arg="sun2027"]')).toBeVisible(); await expect(p.locator(".opcl button")).toHaveCount(4);
  await p.screenshot({ path: `shots/device-${info.project.name}-cls.png` });
  await p.locator('.opcl [data-arg="sun2027"]').click();
  await expect(p.locator(".clsname")).toContainText("해님반"); expect(await me(p)).toBe("__op");
  // 해님반 관리자 화면도 비밀번호 없이
  await p.locator("[data-act=opCls]").click(); await p.locator("[data-act=opAdmin]").click();
  await expect(p.locator(".v-admin")).toBeVisible();
  // 비밀번호가 따로 있는 달님반도 놀이는 바로 들어가요
  await p.locator("[data-act=opCls]").click(); await p.locator('.opcl [data-arg="moon2027"]').click();
  await expect(p.locator(".clsname")).toContainText("달님반"); await expect(p.locator(".v-home")).toBeVisible();
  // 어디에도 기록이 없어요
  for (const c of ["sun2027", "moon2027"]) expect(Object.keys(gas.get(c).players)).toEqual([]);
  expect(Object.keys(gas.get("blue").players)).toEqual([kid]); expect(posts).toBe(before);
  // 파랑새반으로 돌아와 나가면 내 아이로 이어져요
  await p.locator("[data-act=opCls]").click(); await p.locator('.opcl [data-arg="blue"]').click();
  await expect(p.locator(".clsname")).toContainText("파랑새반");
  await p.locator("[data-act=opExit]").click(); await expect.poll(() => me(p)).toBe(kid);
  await expect(p.locator(".opbar")).toHaveCount(0); expect(await saved(p)).toBe("[]"); // 이 기기에도 관리자 흔적이 없어요
  // 앱을 새로 열면(새 탭) 다시 관리자
  const p2 = await context.newPage(); await p2.goto(SERVER); await expect(p2.locator(".opbar")).toBeVisible();
  // 끄기
  await p2.locator("[data-act=opCls]").click(); await p2.locator("[data-act=opAdmin]").click(); await p2.locator("[data-act=devOff]").click();
  await expect(p2.locator(".opbar")).toHaveCount(0); expect(await p2.evaluate(() => localStorage.getItem("kk-adm"))).toBeNull();
  await p2.reload(); await expect(p2.locator(".opbar")).toHaveCount(0);
});

test("서버를 새로 배포하기 전에도 코드를 한 번 쓰면 반 목록에 남고, 틀린 코드는 안 남아요", async ({ page: p, context }) => {
  const gas = mk(); await wire(context, gas, true);
  await p.goto(SERVER);
  await p.locator("#cc").fill("blue"); await p.locator("[data-act=setCode]").click(); await expect(p.locator("#nm")).toBeVisible();
  await lock(p, "7777", true); await expect(p.locator(".opbar")).toBeVisible();
  await p.locator("[data-act=opCls]").click(); await expect(p.locator(".opcl button")).toHaveCount(2);
  await p.locator("#opCode").fill("sun2027"); await p.locator("[data-act=opAdd]").click();
  await expect(p.locator(".clsname")).toContainText("해님반");
  await p.locator("[data-act=opCls]").click(); await p.locator("#opCode").fill("nope"); await p.locator("[data-act=opAdd]").click();
  await expect(p.locator(".cvmsg")).toContainText("달라요");
  await p.locator("[data-act=opCls]").click(); await expect(p.locator('.opcl [data-arg="nope"]')).toHaveCount(0);
  await p.locator('.opcl [data-arg="sun2027"]').click(); await expect(p.locator(".opbar")).toBeVisible();
});

test("고르지 않으면 예전처럼 이 기기에 아무것도 기억하지 않아요", async ({ page: p, context }) => {
  await wire(context, mk()); await p.goto(SERVER);
  await p.locator("#cc").fill("blue"); await p.locator("[data-act=setCode]").click(); await expect(p.locator("#nm")).toBeVisible();
  await lock(p, "7777", false); await expect(p.locator(".v-admin")).toBeVisible();
  expect(await p.evaluate(() => localStorage.getItem("kk-adm"))).toBeNull();
});
