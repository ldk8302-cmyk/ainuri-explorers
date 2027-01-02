import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { closeStamp, enter, goHome, LOCAL, playStage, SERVER, openParent, openParentStep, subj, passPw } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

const DIR = "shots/phase7";
mkdirSync(DIR, { recursive: true });
/** 새로고침 뒤에는 앱이 켜지는 중일 수 있어서(src/boot.ts) -2로 두고 다시 재요 */
const myXp = (p: Page) => p.evaluate(() => { const k = (window as any).__kk; return !k?.st ? -2 : k.st.me ? k.st.P[k.st.me].xp : -1; });
const shot = async (p: Page, name: string) => { await p.waitForTimeout(500); await p.screenshot({ path: `${DIR}/${name}.png` }); };

/** 실제 apps-script-code.gs 를 Node 에서 돌려 구글 시트 서버를 흉내 내요(old: 지우기 기능 없는 예전 서버) */
async function wire(ctx: BrowserContext, gas: any, old = false) {
  await ctx.route("https://mock.sheet.test/**", async (route) => {
    const req = route.request();
    if (req.method() === "GET") {
      const u = new URL(req.url()), all: any = {}; u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") all[k] = v; });
      const j = gas.get(u.searchParams.get("k") || "", all);
      if (old) delete j.deleted;
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(j) });
    }
    const body = req.postData() || "";
    if (!(old && JSON.parse(body).del)) gas.post(body);
    return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });
}
async function device(browser: any, gas: any, old = false) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await wire(ctx, gas, old);
  const p = await ctx.newPage();
  await p.goto(SERVER);
  await p.locator("#cc").fill("우리반");
  await p.locator("[data-act=setCode]").click();
  await expect(p.locator("#nm")).toBeVisible();
  return { ctx, p };
}
/** 이름만 쓰고(성별 고르지 않고) 들어가기 */
async function enterName(p: Page, name: string) {
  await p.locator("#nm").fill(name);
  await p.locator("[data-act=enter]").click();
  await passPw(p);
  await expect(p.locator(".hero")).toBeVisible();
  await closeStamp(p);
}
async function openAcct(p: Page, step: "reset" | "del") {
  await openParentStep(p, step);
  await expect(p.locator("#acctGo")).toBeDisabled();
}

test.describe("7단계: 기록 이어하기 · 점수 초기화 · 캐릭터 지우기", () => {
  test("다른 기기에서 같은 이름 → 이어하기 / 초기화 / 지우기가 모든 기기에 반영돼요", async ({ browser }, info) => {
    test.skip(info.project.name !== "w390", "한 번만 실행");
    test.setTimeout(240_000);
    const gas = makeGas("우리반");
    const A = await device(browser, gas);
    await enter(A.p, "지아", "f");
    await subj(A.p, "m");
    await playStage(A.p);
    await goHome(A.p);
    await expect.poll(() => Object.values(gas.get("우리반").players).map((x: any) => x.done)).toEqual([1]);
    const id = gas.rows[1][0];
    const xpA = gas.get("우리반").players[id].xp;

    // 기기 B: 이름만 쓰면(성별 안 골라도) 이어서 해요
    const B = await device(browser, gas);
    await enterName(B.p, "지아");
    await expect(B.p.locator(".note").first()).toContainText("이어서 해요");
    await expect(B.p.locator(".chips")).toContainText(`${xpA} XP`);
    await shot(B.p, "1-다른기기-이어하기");
    // 처음 보는 이름은 성별을 골라야 해요
    const C = await device(browser, gas);
    await C.p.locator("#nm").fill("유하");
    await C.p.locator("[data-act=enter]").click();
    await expect(C.p.locator(".note").first()).toContainText("골라 주세요");
    await C.p.locator("[data-act=gender][data-arg=f]").click();
    await C.p.locator("[data-act=enter]").click();
    await passPw(C.p);
    await expect(C.p.locator(".hero")).toBeVisible();
    await closeStamp(C.p);

    // 기기 B: 점수 초기화(2차 확인)
    await openAcct(B.p, "reset");
    await shot(B.p, "2-초기화-확인");
    await B.p.locator("#acctName").fill("지");
    await expect(B.p.locator("#acctGo")).toBeDisabled();
    await B.p.locator("#acctName").fill("유하");
    await expect(B.p.locator("#acctGo")).toBeDisabled();
    await B.p.locator("#acctName").fill("지아");
    await expect(B.p.locator("#acctGo")).toBeEnabled();
    await B.p.locator("#acctGo").click();
    await expect(B.p.locator("#acctm")).toHaveCount(0);
    await expect.poll(() => myXp(B.p)).toBe(0);
    await expect(B.p.locator(".note").first()).toContainText("처음으로");
    await expect.poll(() => gas.get("우리반").players[id].xp).toBe(0);
    // 출석도 처음부터: 첫 화면으로 돌아오며 오늘 첫 도장 하나만 새로 찍혀요
    await expect.poll(() => gas.get("우리반").players[id].att.length).toBe(1); expect(gas.get("우리반").players[id].ac).toBe(1);
    await shot(B.p, "3-초기화-완료");
    await closeStamp(B.p); // 새 첫 도장 창을 닫고 이어서 해요

    // 기기 A(옛 기록을 들고 있음): 새로 열면 초기화된 기록으로 바뀌어요
    await A.p.goto(SERVER);
    await closeStamp(A.p);
    await expect.poll(() => myXp(A.p), { timeout: 15000 }).toBe(0);

    // 기기 B: 캐릭터 지우기(2차 확인)
    await openAcct(B.p, "del");
    await shot(B.p, "4-지우기-확인");
    await B.p.locator("#acctName").fill("지아");
    await B.p.locator("#acctGo").click();
    await expect(B.p.locator("#nm")).toBeVisible();
    await expect(B.p.locator(".note").first()).toContainText("지웠어요");
    await shot(B.p, "5-지우기-완료");
    expect(gas.get("우리반").players[id]).toBeUndefined();
    expect(gas.rows.length).toBe(2); // 머리줄 + 유하

    // 기기 A: 새로 열면 지워졌다고 알려 주고 이름 쓰는 화면으로
    await A.p.goto(SERVER);
    await expect(A.p.locator("#nm")).toBeVisible({ timeout: 15000 });
    await expect(A.p.locator(".note").first()).toContainText("지워졌어요");
    expect(gas.get("우리반").players[id]).toBeUndefined(); // 옛 기록이 되살아나지 않아요
    // 기기 C: 순위에서 사라져요
    await C.p.goto(SERVER);
    await closeStamp(C.p);
    await C.p.locator("[data-act=tab][data-arg=board]").click();
    await expect(C.p.locator(".board, .card").filter({ hasText: "유하" }).first()).toBeVisible();
    await expect(C.p.getByText("지아", { exact: true })).toHaveCount(0);

    // 같은 이름으로 다시 들어오면 새 캐릭터로 시작
    await enter(A.p, "지아", "f");
    expect(await myXp(A.p)).toBe(0);
    await expect.poll(() => gas.get("우리반").players[id]?.n).toBe("지아");
    for (const d of [A, B, C]) await d.ctx.close();
  });

  test("연결 전 기록이 있던 기기 + 새 기기에서 빈 캐릭터를 만든 경우에도 원래 기록으로 이어져요", async ({ browser }, info) => {
    test.skip(info.project.name !== "w390", "한 번만 실행");
    test.setTimeout(120_000);
    const gas = makeGas("우리반");
    const ID = "p38awx"; // 지아
    // 새 기기 B: 서버에 기록이 없어서 남자아이 빈 캐릭터가 먼저 생겼어요
    const B = await device(browser, gas);
    await enter(B.p, "지아", "m");
    await expect.poll(() => gas.get("우리반").players[ID]?.g).toBe("m");
    expect(gas.get("우리반").players[ID].done).toBe(0);
    // 원래 기기 A: 구글 시트 연결 전에 만든 여자아이 기록이 이 기기에만 있어요
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await wire(ctx, gas);
    const A = await ctx.newPage();
    await A.goto(SERVER);
    await A.evaluate((ID) => {
      const rec = { n: "지아", g: "f", xp: 520, pt: 210, stars: 11, done: 7, pg: 3, hL: 2, mL: 2, own: [], eq: {}, ts: Date.now() - 86400000, att: ["2026-12-10"] };
      localStorage.setItem("kk-p", JSON.stringify({ [ID]: rec }));
      localStorage.setItem("kk-me", ID); localStorage.setItem("kk-nm", "지아"); localStorage.setItem("kk-g", "f"); localStorage.setItem("kk-code", "우리반");
    }, ID);
    await A.reload();
    await passPw(A);
    await closeStamp(A);
    await expect(A.locator(".hero")).toBeVisible();
    // A의 기록이 서버로 올라가 빈 기록을 대신해요
    await expect.poll(() => gas.get("우리반").players[ID]?.done, { timeout: 15000 }).toBe(7);
    expect(gas.get("우리반").players[ID].g).toBe("f");
    expect(await myXp(A)).toBe(520);
    // B를 새로 열면 원래 기록(여자아이)으로 바뀌어요
    await B.p.goto(SERVER);
    await closeStamp(B.p);
    await expect.poll(() => myXp(B.p), { timeout: 15000 }).toBe(520);
    expect(await B.p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].g; })).toBe("f");
    // 또 다른 기기 D: 같은 이름이면 성별을 다르게 골라도 원래 캐릭터로
    const D = await device(browser, gas);
    await D.p.locator("#nm").fill("지아");
    await D.p.locator("[data-act=gender][data-arg=m]").click();
    await D.p.locator("[data-act=enter]").click();
    await passPw(D.p);
    await expect(D.p.locator(".hero")).toBeVisible();
    await closeStamp(D.p);
    expect(await myXp(D.p)).toBe(520);
    expect(await D.p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].g; })).toBe("f");
    await expect(D.p.locator(".note").first()).toContainText("이어서 해요");
    for (const c of [ctx, B.ctx, D.ctx]) await c.close();
  });

  test("예전 Apps Script(지우기 없음)면 이 기기에서만 지우고 안내해요", async ({ browser }, info) => {
    test.skip(info.project.name !== "w390", "한 번만 실행");
    const gas = makeGas("우리반");
    const A = await device(browser, gas, true);
    await enter(A.p, "로운");
    await openAcct(A.p, "del");
    await A.p.locator("#acctName").fill("로운");
    await A.p.locator("#acctGo").click();
    await expect(A.p.locator(".note").first()).toContainText("Apps Script");
    await A.ctx.close();
  });

  test("이 기기에만 저장 모드: 초기화·지우기", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "채이", "f");
    await subj(p, "h");
    await playStage(p);
    await goHome(p);
    expect(await myXp(p)).toBeGreaterThan(0);
    await openParent(p);
    if (ti.project.name === "w360") await shot(p, "0-기록관리-메뉴");
    await p.locator("[data-act=acctX]").click();
    await expect(p.locator("#acctm")).toHaveCount(0);
    await openAcct(p, "reset");
    await p.locator("#acctName").fill("채이");
    await p.locator("#acctGo").click();
    await expect.poll(() => myXp(p)).toBe(0);
    await p.locator("[data-act=stampOk]").waitFor({ timeout: 4000 }).catch(() => {});
    await closeStamp(p); // 42단계: 출석도 처음부터라 오늘 도장 창이 다시 떠요
    await openAcct(p, "del");
    await p.locator("#acctName").fill("채이");
    await p.locator("#acctGo").click();
    await expect(p.locator("#nm")).toBeVisible();
    expect(await p.evaluate(() => Object.values((window as any).__kk.st.P).length)).toBe(0);
    await p.reload();
    await expect(p.locator("#nm")).toBeVisible();
  });
});
