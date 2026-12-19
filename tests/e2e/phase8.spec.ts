import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { enter, LOCAL, SERVER, openTeacher } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

const DIR = "shots/phase8";
mkdirSync(DIR, { recursive: true });
const shot = async (p: Page, name: string) => { await p.waitForTimeout(400); await p.screenshot({ path: `${DIR}/${name}.png` }); };
const tapTitle = async (p: Page, n = 5) => { for (let i = 0; i < n; i++) await p.locator("header.title").click(); };

test.describe("선생님 화면 잠금", () => {
  test("아이 화면에는 선생님 탭이 없고, 비밀번호를 정해야 열려요(이 기기 모드)", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "잠금확인");
    await expect(p.locator(".tabs button")).toHaveCount(3);
    await expect(p.locator("[data-act=tab][data-arg=admin]")).toHaveCount(0);
    await expect(p.locator(".tabs")).not.toContainText("선생님");
    // 제목을 몇 번만 누르면 아무 일도 없어요
    await tapTitle(p, 3);
    await expect(p.locator("#tpin")).toHaveCount(0);
    await p.waitForTimeout(3100);
    await tapTitle(p, 5);
    await expect(p.locator("#tpin")).toBeVisible();
    await expect(p.locator("#tpin2")).toBeVisible();
    if (ti.project.name === "w360") await shot(p, "1-비밀번호-정하기");
    // 짧거나 서로 다르면 안 돼요
    await p.locator("#tpin").fill("12");
    await p.locator("#tpin2").fill("12");
    await p.locator("[data-act=tpin]").click();
    await expect(p.locator(".tmsgx")).toContainText("4~12자");
    await p.locator("#tpin").fill("5678");
    await p.locator("#tpin2").fill("5679");
    await p.locator("[data-act=tpin]").click();
    await expect(p.locator(".tmsgx")).toContainText("달라요");
    await p.locator("#tpin").fill("5678");
    await p.locator("#tpin2").fill("5678");
    await p.locator("[data-act=tpin]").click();
    await expect(p.locator(".v-admin")).toBeVisible();
    await expect(p.locator("[data-act=tab][data-arg=admin]")).toHaveCount(1);
    if (ti.project.name === "w360") await shot(p, "2-선생님화면-열림");
    // 잠그면 탭이 사라지고, 다시 열 때는 비밀번호만(틀리면 안 열려요)
    await p.locator("[data-act=tlock]").click();
    await expect(p.locator("[data-act=tab][data-arg=admin]")).toHaveCount(0);
    await tapTitle(p);
    await expect(p.locator("#tpin2")).toHaveCount(0);
    await p.locator("#tpin").fill("1111");
    await p.locator("#tpin").press("Enter");
    await expect(p.locator(".tmsgx")).toContainText("비밀번호가 달라요");
    if (ti.project.name === "w360") await shot(p, "3-비밀번호-틀림");
    await p.locator("[data-act=tcancel]").click();
    await expect(p.locator(".hero")).toBeVisible();
    await openTeacher(p, "5678");
    // 새 탭(새 세션)에서는 다시 잠겨 있어요
    const p2 = await p.context().newPage();
    await p2.goto(LOCAL);
    await expect(p2.locator(".hero")).toBeVisible();
    await expect(p2.locator("[data-act=tab][data-arg=admin]")).toHaveCount(0);
    // 주소 #teacher 로 바로 비밀번호 화면
    await p2.goto(LOCAL + "#teacher");
    await p2.reload();
    await expect(p2.locator("#tpin")).toBeVisible();
  });

  test("구글 시트 모드: 서버 비밀번호(TEACHER_PIN)로 열려요 · 로그인 전에도 가능", async ({ browser }, info) => {
    test.skip(info.project.name !== "w390", "한 번만 실행");
    const gas = makeGas("우리반");
    const ctx: BrowserContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await ctx.route("https://mock.sheet.test/**", async (route) => {
      const req = route.request();
      if (req.method() === "GET") {
        const u = new URL(req.url());
        const extra: any = {};
        u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") extra[k] = v; });
        return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(gas.get(u.searchParams.get("k") || "", extra)) });
      }
      gas.post(req.postData() || "");
      return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });
    const p = await ctx.newPage();
    await p.goto(SERVER);
    await p.locator("#cc").fill("우리반");
    await p.locator("[data-act=setCode]").click();
    await expect(p.locator("#nm")).toBeVisible();
    // 이름 쓰는 화면에서 바로 열기
    await tapTitle(p);
    await expect(p.locator("#tpin")).toBeVisible();
    await expect(p.locator("#tpin2")).toHaveCount(0); // 서버 모드는 정하기 없음
    await p.locator("#tpin").fill("1234");
    await p.locator("[data-act=tpin]").click();
    await expect(p.locator(".tmsgx")).toContainText("TEACHER_PIN");
    gas.props.TEACHER_PIN = "9090";
    await p.locator("#tpin").fill("1234");
    await p.locator("[data-act=tpin]").click();
    await expect(p.locator(".tmsgx")).toContainText("비밀번호가 달라요");
    await p.locator("#tpin").fill("9090");
    await p.locator("[data-act=tpin]").click();
    await expect(p.locator(".v-admin")).toBeVisible();
    await expect(p.locator("[data-act=tcancel]")).toBeVisible(); // 로그인 전: 처음 화면으로
    // 비밀번호는 앱 코드에 들어 있지 않아요
    const js = await p.evaluate(() => [...document.scripts].map((s) => s.src).join(" "));
    const src = await (await ctx.request.get(js.split(" ").find((x) => x.includes("/assets/"))!)).text();
    expect(src).not.toContain("9090");
    await p.locator("[data-act=tcancel]").click();
    await expect(p.locator("#nm")).toBeVisible();
    await ctx.close();
  });
});
