import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, toLearn, toTopics } from "./helpers";

const shot = async (p: Page, name: string) => { await p.waitForTimeout(500); return p.screenshot({ path: `shots/phase46/${name}.png`, fullPage: false }); };

test.describe("46단계: 학습방 주제 정리 · 시계 보기 · 달력", () => {
  test("📅 시간·달력: 시계 읽기·숫자 카드·시계 고르기·줄 긋기·달력 화면", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "시계왕");
    await toLearn(p);
    await toTopics(p);
    // 주제 목록에 시간·달력·자연(계절)이 있어요
    await expect(p.locator("[data-act=topic][data-arg=cal]")).toBeVisible();
    await p.locator("[data-act=topic][data-arg=clock]").click();
    await expect(p.locator(".psubj")).toContainText("시계 읽기");
    const list: [string, string, string][] = [
      ["clock", "t:ckread", "1-시계읽기"], ["clock", "t:cktile", "2-숫자카드"], ["clock", "t:ckpick", "3-시계고르기"], ["clock", "t:ckmatch", "4-줄긋기"],
      ["clock", "t:ckdigi", "5-디지털"], ["clock", "t:ckdur", "6-걸린시간"], ["clock", "t:ckdraw", "11-바늘그리기"], ["cal", "t:ccal", "7-달력요일"], ["cal", "t:ccal2", "8-달력날짜"], ["cal", "t:cwsort", "9-주말평일"], ["season", "t:ssort", "10-계절나누기"], ["world", "t:lmpic", "12-명소나라"], ["world", "t:lmname", "13-명소이름"], ["world", "t:lmmatch", "14-명소잇기"]
    ];
    for (const [k, t, n] of list) {
      expect(await p.evaluate(([k, t]) => (window as any).__kk.demoTheme(k, t), [k, t]), t).toBe(true);
      await expect(p.locator(".qtext, .sub, .card.play").first()).toBeVisible();
      if (ti.project.name === "w390") await shot(p, n);
    }
    // 시계 보기 4지선다: 보기 시계 4개가 화면 안에 다 보여요
    await p.evaluate(() => (window as any).__kk.demoTheme("clock", "t:ckpick"));
    const boxes = await p.locator(".opts.svgs .opt").evaluateAll((es) => es.map((e) => e.getBoundingClientRect().bottom));
    expect(boxes.length).toBe(4);
    for (const b of boxes) expect(b).toBeLessThanOrEqual(ti.project.name === "w360" ? 740 : 844);
  });
});
