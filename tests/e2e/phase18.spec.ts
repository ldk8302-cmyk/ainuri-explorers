import { test, expect, type Page, type BrowserContext } from "@playwright/test";
import { LOCAL, SERVER, enter, info, openSettings, playStage, subj, traceGlyph, noHorizontalOverflow } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

const shot = async (p: Page, name: string) => { await p.waitForTimeout(500); return p.screenshot({ path: `shots/phase18/${name}.png`, fullPage: false }); };
const demo = (p: Page, s: string, lv: number, t: string) => p.evaluate(([s, lv, t]) => (window as any).__kk.demoLv(s, lv, t), [s, lv, t] as const);
const stageQ = (p: Page) => p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return S?.q ? { f: S.q.f, t: S.q.t, x: S.q.x, ans: S.q.ans, lock: S.lock, key: S.q.key, solved: S.ix.solved, gs: S.gs } : null; });

test.describe("18단계: 쓰기 판정 · 쓰기 문제 · 말하기 문제 · 화면 정리", () => {
  test("따라 쓰기: 한 획이라도 덜 쓰면 정답이 아니에요(한글 낱말·영어 낱말)", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "끝까지");
    await subj(p, "h", 2);
    for (const [s, lv, t] of [["h", 2, "trace:word"], ["e", 2, "trace:eword"]] as const) {
      expect(await demo(p, s, lv, t)).toBe(true);
      await expect(p.locator("#tpad")).toBeVisible();
      const q = (await stageQ(p))!;
      const strokes: [number, number][][] = await p.evaluate((g: string) => (window as any).__kk.glyph(g), q.x.g);
      expect(strokes.length).toBeGreaterThan(2);
      if (ti.project.name === "w390") await shot(p, `1-${t.replace(":", "-")}`);
      // 마지막 획만 빼고 써요 → 아직 정답이 아니에요
      await traceGlyph(p, strokes.slice(0, -1), 1);
      expect((await stageQ(p))!.solved).toBe(false);
      await p.locator("[data-act=ix][data-arg='tr:check']").click();
      await expect(p.locator(".fb")).toBeVisible();
      expect((await stageQ(p))!.lock).toBe(false);
      // 다 쓰면 정답
      await traceGlyph(p, strokes, 1);
      await expect(p.locator(".fb.good")).toBeVisible();
    }
  });

  test("쓰기 문제가 다양해요: 그림·듣기·빈칸·숫자·영어 낱말", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "여러쓰기");
    await subj(p, "m", 4);
    for (const [s, lv, t] of [["h", 1, "trace:first"], ["h", 4, "trace:dict"], ["h", 2, "trace:miss"], ["h", 3, "trace:sent"], ["m", 1, "trace:count"], ["m", 4, "trace:mskip"], ["e", 1, "trace:pair"], ["e", 3, "trace:eskey"]] as const) {
      expect(await demo(p, s, lv, t), t).toBe(true);
      await expect(p.locator("#tpad")).toBeVisible();
      await noHorizontalOverflow(p);
      if (t === "trace:dict") await expect(p.locator(".plate.listen")).toBeVisible();
      if (ti.project.name === "w390") await shot(p, `2-${t.replace(":", "-")}`);
    }
  });

  test("🎤 말하기: 다른 말이면 다시, 맞게 말하면 정답 · 소리가 안 들리면 틀린 걸로 치지 않아요 · 넘어가기", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "말해요");
    await subj(p, "m", 1);
    expect(await demo(p, "m", 1, "lv:msay")).toBe(true);
    await expect(p.locator(".spbtn")).toBeVisible();
    if (ti.project.name === "w390") await shot(p, "3-말하기");
    // 아무 소리도 안 들림 → 기회가 줄지 않아요
    await p.evaluate(() => { (window as any).__kkHear = ""; });
    await p.locator("[data-act=ix][data-arg='sp:go']").click();
    await expect(p.locator(".fb")).toContainText("소리가 안 들렸어요");
    expect(await p.evaluate(() => (window as any).__kk.play.currentStage().w)).toBe(0);
    // 다른 말 → 틀림
    await p.evaluate(() => { (window as any).__kkHear = "몰라요"; });
    await p.locator("[data-act=ix][data-arg='sp:go']").click();
    await expect(p.locator(".spheard b")).toContainText("몰라요");
    expect(await p.evaluate(() => (window as any).__kk.play.currentStage().w)).toBe(1);
    // 맞는 말(붙여 말해도 OK)
    const ans = (await stageQ(p))!.ans;
    await p.evaluate((a) => { (window as any).__kkHear = a + "예요"; }, ans);
    await p.locator("[data-act=ix][data-arg='sp:go']").click();
    await expect(p.locator(".fb.good")).toBeVisible();
    await expect(p.locator(".spheard.ok")).toContainText(ans);
    if (ti.project.name === "w390") await shot(p, "4-말하기-정답");
    // 영어 문장: 넘어가기 → 정답을 보여 주고 다음으로
    await p.evaluate(() => (window as any).__kk.play.advance());
    expect(await demo(p, "e", 4, "lv:etsays")).toBe(true);
    const says = (await stageQ(p))!.ans;
    await p.locator("[data-act=ix][data-arg='sp:skip']").click();
    await expect(p.locator(".fb")).toContainText(says);
    expect((await stageQ(p))!.lock).toBe(true);
  });

  test("🎤 말하기 문제가 섞인 단계를 끝까지 풀어요 · 설정에서 끄면 나오지 않아요", async ({ page: p }) => {
    await p.addInitScript(() => { (window as any).__kkHear = "?"; });
    await p.goto(LOCAL);
    await enter(p, "말하기판");
    await subj(p, "e", 3);
    const fmts: string[] = [];
    await playStage(p, { fmts, wrong: 0.3 });
    await expect(p.locator(".result")).toBeVisible();
    // 설정에서 끄기
    await p.locator("[data-act=home]").click();
    await openSettings(p);
    await expect(p.locator("#acctm [data-act=micT]")).toContainText("켜짐");
    await p.locator("#acctm [data-act=micT]").click();
    await expect(p.locator("#acctm [data-act=micT]")).toContainText("꺼짐");
    await p.locator("#acctm [data-act=acctX]").click();
    const off = await p.evaluate(() => { const q = (window as any).__kk; return q.micOn(); });
    expect(off).toBe(false);
  });

  test("⚙️ 설정은 아래 탭 맨 오른쪽 · 꾸미기 배경은 무대 가운데에 꽉 차요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "꾸미기");
    await expect(p.locator(".tabs [data-act=settings]")).toBeVisible();
    for (const tab of ["shop", "board"]) {
      await p.locator(`[data-act=tab][data-arg=${tab}]`).click();
      await expect(p.locator(`.v-${tab}`)).toBeVisible();
      await expect(p.locator("[data-act=settings]")).toHaveCount(1);
    }
    await p.locator("[data-act=tab][data-arg=shop]").click();
    await p.locator("[data-act=cat]", { hasText: "배경" }).click();
    await p.locator(".g3 .item").nth(1).click();
    const [st, sc] = await p.evaluate(() => [".shopstage .stage", ".shopstage .stage > svg.scene"].map((s) => { const r = document.querySelector(s)!.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.width)]; }));
    expect(sc[0]).toBe(st[0]);
    expect(Math.abs(sc[1] - st[1])).toBeLessThanOrEqual(1);
    if (ti.project.name === "w390") { await p.locator(".shopstage").scrollIntoViewIfNeeded(); await shot(p, "5-꾸미기-배경"); }
  });

  test("찍기 경고는 끝까지 들려줘요: 말하는 동안 다음 문제로 넘어가지 않아요", async ({ page: p }) => {
    await p.addInitScript(() => { (window as any).__kkThink = true; (window as any).__kkGuessX = 3;
      // 시험용 브라우저에는 목소리가 없어 말이 바로 끝나요 → 경고를 5초 동안 말하는 기기를 흉내 내요
      class U { lang = ""; onend: any; onerror: any; constructor(public text: string) {} }
      let t: any = 0; const ss: any = { speaking: false, pending: false, getVoices: () => [{ name: "Yuna", lang: "ko-KR" }], addEventListener() {}, resume() {}, pause() {},
        cancel() { clearTimeout(t); ss.speaking = false; }, speak(u: any) { clearTimeout(t); ss.speaking = true; t = setTimeout(() => { ss.speaking = false; u.onend?.(); }, /찍/.test(u.text) ? 5000 : 30); } };
      Object.defineProperty(window, "SpeechSynthesisUtterance", { value: U, configurable: true }); Object.defineProperty(window, "speechSynthesis", { value: ss, configurable: true });
    });
    await p.goto(LOCAL);
    await enter(p, "끝까지들어");
    await subj(p, "h");
    for (let g = 0; g < 14; g++) {
      await expect(p.locator(".qtext")).toBeVisible();
      const s = (await stageQ(p))!;
      if (s.f && s.f !== "mc") { await p.evaluate(() => (window as any).__kk.play.advance()); continue; }
      const q = await p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return { opts: S.q.opts, ans: S.q.ans, gs: S.gs }; });
      const bad = q.opts.map((_: string, i: number) => i).filter((i: number) => q.opts[i] !== q.ans);
      // 기회를 다 쓰도록 빠르게 틀려요
      for (const b of bad.slice(0, 2)) {
        await p.locator(`[data-act=pick][data-arg="${b}"]`).click();
        if ((await stageQ(p))!.lock) break;
        await p.waitForTimeout(1100); // 틀린 뒤 1초는 못 눌러요
      }
      const after = (await stageQ(p))!;
      if (after.gs >= 2 && after.lock && (await p.locator(".tbar .tmsg").textContent())?.includes("놀이 카드")) {
        // 예전에는 2.8초 뒤 넘어가서 경고가 잘렸어요 → 지금은 말이 끝날 때까지 기다려요
        await p.waitForTimeout(3500);
        expect((await stageQ(p))!.key).toBe(after.key);
        await expect.poll(async () => (await stageQ(p))!.key, { timeout: 6000 }).not.toBe(after.key); // 말이 끝나면 넘어가요
        return;
      }
      await p.evaluate(() => (window as any).__kk.play.advance());
    }
    throw new Error("찍기 경고가 나오지 않았어요");
  });
});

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

test("이름 쓰는 화면에서 학급 코드 입력으로 돌아가요", async ({ browser }, ti) => {
  test.skip(ti.project.name !== "w390", "한 번만 실행");
  const gas = makeGas("blue");
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await wire(ctx, gas);
  const p = await ctx.newPage();
  await p.goto(SERVER);
  await p.locator("#cc").fill("blue");
  await p.locator("[data-act=setCode]").click();
  await expect(p.locator("#nm")).toBeVisible();
  await expect(p.locator(".backcls")).toBeVisible();
  await shot(p, "6-학급코드로");
  await p.locator(".backcls").click();
  await expect(p.locator("#cc")).toBeVisible();
  await ctx.close();
});
