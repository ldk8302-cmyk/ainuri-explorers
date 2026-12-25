import { test, expect, type Page, type BrowserContext } from "@playwright/test";
import { LOCAL, SERVER, enter, subj, playStage, openBook } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

// 40단계: 그림책은 열면 바로 전체 화면이에요. 이 파일은 작은 읽기 화면을 시험해서 예전 화면으로 열어요
test.beforeEach(async ({ page }) => { await page.addInitScript(() => localStorage.setItem("kk-bk", "s")); });

/**
 * 23단계: 반 만들기 · 🌈 모두의반 · 그림책 한·영 함께 읽기 · 영어 보강 · 결과 화면 정리
 * 화면 사진: shots/phase24/
 */
const shot = (p: Page, n: string) => p.screenshot({ path: `shots/phase24/${n}.png` });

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

test.describe("23단계", () => {
  test("🌈 모두의반: 코드 없이 바로 들어가고, 기록은 모두의반 시트에 저장돼요", async ({ browser }, ti) => {
    const gas = makeGas("우리반");
    const ctx = await browser.newContext({ viewport: ti.project.use.viewport!, isMobile: true, hasTouch: true });
    await wire(ctx, gas);
    const p = await ctx.newPage();
    await p.goto(SERVER);
    await expect(p.locator(".cvopen")).toBeVisible();
    await expect(p.locator("#cc")).toBeVisible();
    await expect(p.locator("[data-act=cvNew]")).toBeVisible();
    if (ti.project.name === "w360") await shot(p, "1-반고르기");
    await p.locator(".cvopen").click();
    await enter(p, "모두친구");
    await expect(p.locator(".clsname")).toContainText("모두의반");
    await expect.poll(() => Object.values(gas.get("together").players).map((x: any) => x.n)).toContain("모두친구");
    expect(gas.rows.length).toBe(0);
    await ctx.close();
  });

  test("➕ 새 반 만들기: 이름·비밀번호 확인 → 코드가 나오고 → 그 반으로 들어가요", async ({ browser }, ti) => {
    const gas = makeGas("우리반");
    const ctx = await browser.newContext({ viewport: ti.project.use.viewport!, isMobile: true, hasTouch: true });
    await wire(ctx, gas);
    const p = await ctx.newPage();
    await p.goto(SERVER);
    await p.locator("[data-act=cvNew]").click();
    await p.locator("#cvName").fill("가");
    await p.locator("#cvPin").fill("1234");
    await p.locator("[data-act=cvMake]").click();
    await expect(p.locator(".cvmsg")).toContainText("2글자");
    await p.locator("#cvName").fill("햇살반");
    await p.locator("#cvPin").fill("12");
    await p.locator("[data-act=cvMake]").click();
    await expect(p.locator(".cvmsg")).toContainText("숫자 4~8자리");
    await p.locator("#cvPin").fill("4321");
    if (ti.project.name === "w360") await shot(p, "2-반만들기");
    await p.locator("[data-act=cvMake]").click();
    await expect(p.locator(".cvcode")).toBeVisible();
    const code = (await p.locator("#cvCode").textContent())!.trim();
    expect(code).toMatch(/^[a-z]+\d{3}$/);
    if (ti.project.name === "w360") await shot(p, "3-반코드");
    await p.locator("[data-act=cvJoin]").click();
    await enter(p, "햇살");
    await expect(p.locator(".clsname")).toContainText("햇살반");
    await expect.poll(() => Object.values(gas.get(code).players).map((x: any) => x.n)).toContain("햇살");
    expect(gas.get(code, { pin: "4321" })).toEqual({ pin: true });
    await ctx.close();
  });

  test("예전 서버(반 만들기 모름)면 새로 배포하라고 알려 줘요 · 틀린 코드는 안내", async ({ browser }, ti) => {
    test.skip(ti.project.name !== "w390", "한 번만 실행");
    const gas = makeGas("우리반");
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await ctx.route("https://mock.sheet.test/**", (route) => route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ error: "code" }) }));
    const p = await ctx.newPage();
    await p.goto(SERVER);
    await p.locator("#cc").fill("없는반");
    await p.locator("[data-act=setCode]").click();
    await expect(p.locator(".cvmsg")).toContainText("학급 코드가 달라요");
    await p.locator("[data-act=cvNew]").click();
    await p.locator("#cvName").fill("달빛반"); await p.locator("#cvPin").fill("1234");
    await p.locator("[data-act=cvMake]").click();
    await expect(p.locator(".cvmsg")).toContainText("새로 배포");
    void gas;
    await ctx.close();
  });

  test("📚 그림책: 한 쪽에 한국어와 영어 문장이 함께 · English만 · 한국어만", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "두말책");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:cinderella"]').click(); // 표지 화면에 영어 제목
    await expect(p.locator("#sresume .bkt")).toContainText("Cinderella"); await p.locator('[data-s="rx"]').click();
    await openBook(p, "race");
    await expect(p.locator("#stext")).toContainText("옛날 옛날 푸른 언덕");
    await expect(p.locator("#stextEn")).toContainText("Once upon a time");
    await expect(p.locator('[data-s="read:both"]')).toHaveText(/다시 듣기/); // 28단계: 읽기 버튼은 하나
    // 한국어 다 읽고 영어 낱말도 빛나요(읽어 주기 시간 어림)
    await expect(p.locator("#stextEn .rw.on, #stextEn .rw.rd").first()).toBeVisible({ timeout: 15000 });
    if (ti.project.name === "w360") await shot(p, "4-그림책-한영");
    await p.locator('[data-s="lang:en"]').click();
    await expect(p.locator("#stext")).toHaveCount(0);
    await expect(p.locator("#stextEn")).toBeVisible();
    await p.locator('[data-s="next"]').click();
    await expect(p.locator("#stextEn")).toContainText("Hare could run");
    if (ti.project.name === "w360") await shot(p, "5-그림책-영어만");
    await p.locator('[data-s="lang:ko"]').click();
    await expect(p.locator("#stextEn")).toHaveCount(0);
    await expect(p.locator("#stext")).toContainText("깡충깡충");
    expect(await p.evaluate(() => localStorage.getItem("kk-slang"))).toBe("ko");
  });

  test("🔤 영어 새 문제(듣기·읽기·쓰기·말하기)가 실제 화면에 나와요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "영어보강");
    await subj(p, "e", 1);
    await expect(p.locator(".card.play")).toBeVisible();
    const seen: string[] = [];
    for (const [lv, t] of [[1, "lv:eafor"], [1, "lv:eastart"], [2, "lv:ewbody"], [2, "trace:eword"], [3, "lv:escol"], [3, "lv:esblank"], [4, "lv:etcmd"], [4, "lv:etbl"], [4, "lv:etans"], [4, "lv:ethear"]] as [number, string][]) {
      const ok = await p.evaluate(([lv, t]) => (window as any).__kk.demoLv("e", lv, t), [lv, t] as [number, string]);
      if (ok) { seen.push(t); await expect(p.locator(".card.play")).toBeVisible(); }
      if (ok && ti.project.name === "w360" && ["lv:escol", "lv:etcmd", "lv:etbl"].includes(t)) await shot(p, "6-" + t.slice(3));
    }
    expect(seen.length).toBeGreaterThanOrEqual(8);
  });

  test("🏁 결과 화면: 큰 버튼 하나 + 같은 크기 칸 + 놀이터, 버튼이 화면 밖으로 안 나가요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "결과정리");
    await subj(p, "m", 1);
    await playStage(p, { wrong: 0 });
    await expect(p.locator(".result .racts")).toBeVisible();
    await expect(p.locator(".racts .rmain")).toHaveCount(1);
    await expect(p.locator(".racts .rmain")).toContainText("새 문제 10개 더");
    await expect(p.locator(".racts [data-act=home]")).toBeVisible();
    await expect(p.locator(".rwd.pt")).toContainText("P");
    // ⭐ 별 다섯 칸 중 하나 · 다음 문제 그림 · 다음 단계 버튼도 그대로
    await expect(p.locator(".result .lvstars i")).toHaveCount(5); await expect(p.locator(".result .lvstars i.on")).toHaveCount(1);
    await expect(p.locator(".racts .rsub[data-act=lvGo]")).toContainText("2단계");
    await p.waitForTimeout(2500); if (process.env.SHOT) await p.screenshot({ path: `shots/topics/star-${ti.project.name}.png` });
    const bad = await p.evaluate(() => {
      const W = document.documentElement.clientWidth, out: string[] = [];
      document.querySelectorAll(".racts button").forEach((b) => { const r = b.getBoundingClientRect(); if (r.left < -1 || r.right > W + 1) out.push(b.textContent || ""); });
      const g = [...document.querySelectorAll<HTMLElement>(".rgrid .rsub")].map((b) => Math.round(b.getBoundingClientRect().height));
      if (g.length > 1 && Math.max(...g) - Math.min(...g) > 2) out.push("칸 높이가 달라요 " + g.join(","));
      return out;
    });
    expect(bad).toEqual([]);
    await p.locator(".racts .rmain").click(); await expect(p.locator(".lvchip")).toContainText("1단계"); // 같은 단계의 새 문제로
    if (ti.project.name === "w360") { await p.waitForTimeout(1500); await p.screenshot({ path: "shots/phase24/7-결과.png", fullPage: true }); }
  });
});
