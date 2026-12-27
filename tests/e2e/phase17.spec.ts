import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, goHome, noHorizontalOverflow, playStage, subj, toLearn, toMap, storyDone, quizNow } from "./helpers";

const shot = async (p: Page, name: string) => { await p.waitForTimeout(500); return p.screenshot({ path: `shots/phase17/${name}.png`, fullPage: false }); };

test.describe("17단계: 과목별 연습 1~5단계", () => {
  test("한글·수학·영어 카드에 Lv · 단계 고르기 창 · 고른 단계 문제만", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "단계이");
    await toLearn(p); for (const s of ["h", "m", "e"]) await expect(p.locator(`[data-act=lvpick][data-arg=${s}] .lvtag`)).toHaveText("Lv.1");
    await toLearn(p); await p.locator("[data-act=lvpick][data-arg=e]").click();
    await expect(p.locator("#lvm .lvc")).toHaveCount(5);
    await expect(p.locator("#lvm .lvc.cur")).toHaveAttribute("data-arg", "e:1");
    await noHorizontalOverflow(p);
    if (ti.project.name === "w390") await shot(p, "1-단계고르기");
    await p.locator("[data-act=lvGo][data-arg='e:3']").click(); await quizNow(p);
    await expect(p.locator(".lvchip")).toHaveText("3단계");
    if (ti.project.name === "w390") await shot(p, "2-영어3단계");
    const keys: string[] = [];
    await playStage(p, { keys });
    await expect(p.locator(".result .lvwin")).toBeVisible();
    await expect(p.locator(".result .lvwin")).toContainText("습득");
    await expect(p.locator(".racts [data-arg='e:4']")).toBeVisible();
    if (ti.project.name === "w390") await shot(p, "3-습득");
    expect(new Set(keys).size).toBe(10);
    await goHome(p);
    await toLearn(p); await expect(p.locator("[data-act=lvpick][data-arg=e] .lvtag")).toHaveText("Lv.3");
    await toLearn(p); await expect(p.locator("[data-act=lvpick][data-arg=e] .lvmed")).toHaveAttribute("aria-label", /1\/5/);
  });

  test("한글 1단계·영어 1단계: 글자·소문자 따라 쓰기까지 끝까지 풀어요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "글자야");
    for (const s of ["h", "e"]) {
      await subj(p, s, 1);
      const fmts: string[] = [];
      await playStage(p, { fmts });
      await expect(p.locator(".result .lvwin")).toBeVisible();
      await goHome(p);
    }
  });

  test("탐험 지도 수정 섬은 3단계 수준", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "지도야"); await storyDone(p);
    await toMap(p); await p.locator("[data-act=adventure]").first().click();
    const S = await p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return { d: S.d, plan: S.plan }; });
    expect(S.d).toBe(3);
    expect(S.plan.filter((x: string) => !x.startsWith("o")).length).toBe(7);
  });
});
