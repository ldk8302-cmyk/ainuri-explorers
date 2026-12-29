import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, playStage, noHorizontalOverflow, openTeacher, subj, toLearn, toMap, toTopics, storyDone } from "./helpers";

const shot = async (p: Page, name: string) => { await p.waitForTimeout(600); return p.screenshot({ path: `shots/phase12/${name}.png`, fullPage: false }); };
const demo = (p: Page, k: string, t: string) => p.evaluate(([k, t]) => (window as any).__kk.demoTheme(k, t), [k, t]);
const cur = (p: Page) => p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return S && S.q ? { t: S.q.t, ans: S.q.ans, opts: S.q.opts, f: S.q.f || "mc" } : null; });

test.describe("12단계: 코딩 · 시간·달력 · 돈·가게 놀이 · 직업 탐험 · 스티커 · 깜짝 상자", () => {
  test("과목별 연습에 🤖 코딩, 주제별 연습에 새 주제 3개", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "코딩이");
    await toLearn(p); await expect(p.locator(".subjs .subj")).toHaveCount(6);
    await toLearn(p); await expect(p.locator(".subjs [data-arg=c]")).toContainText("코딩");
    await toTopics(p); for (const n of ["시계 읽기", "달력·날짜", "돈 세기", "세계 여행", "유명한 곳", "위인", "꽃과 식물", "동물·공룡"]) await expect(p.locator(".topics")).toContainText(n);
    await toTopics(p); await expect(p.locator(".topics [data-arg=code]")).toHaveCount(0);
    await noHorizontalOverflow(p);
    await toLearn(p); if (ti.project.name === "w390") { await p.locator(".subjs").scrollIntoViewIfNeeded(); await shot(p, "1-과목별-코딩-주제"); }
  });

  test("코딩 놀이: 문제 종류별 화면 · 정답 고르기", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "로봇이");
    await toLearn(p); await p.locator(".subjs [data-arg=c]").click();
    await p.locator("#lvm [data-act=topic][data-arg=code]").click();
    await expect(p.locator(".psubj")).toContainText("코딩");
    await expect(p.locator(".psubj")).not.toContainText("섞어서");
    for (const t of ["t:rgo", "t:rmaze", "t:rbug", "t:rshort", "t:rloop", "t:rloop2", "t:rcond", "t:ralgo", "t:rcount"]) {
      expect(await demo(p, "code2", t), t).toBe(true);
      await expect(p.locator(".qcard, .play").first()).toBeVisible();
      await noHorizontalOverflow(p);
      if (ti.project.name === "w390") await shot(p, `2-코딩-${t.slice(2)}`);
    }
    // 길 찾기 문제를 맞혀 봐요
    await demo(p, "code2", "t:rmaze");
    const q = (await cur(p))!;
    await p.locator(`.opt[data-arg="${q.opts.indexOf(q.ans)}"]`).click();
    await expect(p.locator(".opt.right").first()).toBeVisible();
  });

  test("시간·달력 · 직업 탐험 화면", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "주제야");
    const list: [string, string, string[]][] = [["clock", "clock", ["t:ckread", "t:cktile", "t:ckpick", "t:ckmatch", "t:ckdraw"]], ["clock", "job2", ["t:jfr", "t:jwant", "t:jtool", "t:jsay", "t:jmatch"]]];
    for (const [g, k, ts] of list) {
      await toTopics(p); await p.locator(`.topics [data-arg=${g}]`).click();
      await p.locator('#tgm [data-g="quiz"]').click(); // 보는 방법 안내가 먼저 나와요 → 퀴즈로
      await expect(p.locator(".psubj")).toBeVisible();
      for (const t of ts) {
        expect(await demo(p, k, t), t).toBe(true);
        await noHorizontalOverflow(p);
        if (ti.project.name === "w390") await shot(p, `3-${g}-${t.slice(2)}`);
      }
      await p.evaluate(() => (window as any).__kk.goHome?.() ?? (window as any).__kk.render?.());
      await p.goto(LOCAL);
      await expect(p.locator(".hero")).toBeVisible();
    }
  });

  test("100점이면 깜짝 상자 · 스티커북에 새 묶음과 반짝 스티커", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "상자야"); await storyDone(p);
    await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { th: 1, tm: 1 }); });
    await toMap(p); await p.locator("[data-act=adventure]").click(); // 깜짝 상자는 본게임(탐험 모험)에서만
    await playStage(p, { wrong: 0 });
    await p.locator(".rgift").click(); await p.locator(".gwhy summary").click(); // 받은 것은 🎁 안에
    await expect(p.locator(".evbox .boxopen")).toBeVisible();
    await expect(p.locator(".evbox .boxopen")).toContainText("깜짝 상자");
    if (ti.project.name === "w390") await shot(p, "4-깜짝상자");
    // 공룡 묶음 완성 + 반짝 스티커
    await p.evaluate(() => { const k = (window as any).__kk, me = k.st.P[k.st.me]; me.stk = [...new Set([...me.stk, "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "g1", "g4", "c1", "o2", "p1", "xc"])]; });
    await p.locator(".gok").click(); await p.locator("[data-act=home]").click();
    await p.locator(".tabs [data-arg=book]").click();
    await expect(p.locator(".book")).toContainText("공룡");
    await expect(p.locator(".book")).toContainText("희귀");
    expect(await p.locator(".stk.on.t2").count()).toBeGreaterThanOrEqual(2); // 깜짝 상자에서 희귀 스티커가 더 나올 수 있어요
    await expect(p.locator(".sdone")).toHaveCount(1);
    await noHorizontalOverflow(p);
    if (ti.project.name === "w390") { await shot(p, "5-스티커북"); await p.locator(".sgroup").nth(4).scrollIntoViewIfNeeded(); await shot(p, "5-스티커북-반짝"); }
  });

  test("선생님 화면에서 우리 반 선생님 이름을 바꾸면 게임 속 선생님 이름도 바뀌어요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "이름표");
    await expect(p.locator("main")).toContainText("소미 선생님");
    await openTeacher(p, "2468");
    await expect(p.locator(".teac")).toBeVisible();
    await expect(p.locator("#tn0")).toHaveValue("소미");
    await p.locator("#tn0").fill("민지");
    await p.locator("#tn1").fill("수진 선생님");
    if (ti.project.name === "w390") { await p.locator(".teac").scrollIntoViewIfNeeded(); await shot(p, "6-선생님-이름"); }
    await p.locator("[data-act=teaSave]").click();
    await expect(p.locator("body")).toContainText("민지 선생님 · 수진 선생님");
    await p.locator("[data-act=tab][data-arg=home]").click();
    await expect(p.locator("main")).toContainText("민지 선생님");
    await expect(p.locator("main")).toContainText("수진 선생님");
    await expect(p.locator("main")).not.toContainText("소미 선생님");
    await subj(p, "h");
    await expect(p.locator(".play")).toBeVisible();
    expect(await p.evaluate(() => (window as any).__kk.st.tea)).toEqual(["민지", "수진"]);
  });
});
