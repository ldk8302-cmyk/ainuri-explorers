import { test, expect } from "@playwright/test";
import { closeStamp, enter, goHome, LOCAL, noHorizontalOverflow, playStage, openTeacher, notMe } from "./helpers";

test.describe("과목별 10단계 연속 플레이", () => {
  for (const s of ["h", "m", "e", "s", "a"]) {
    test(`과목 ${s}: 입장 → 10단계 → 결과 → 홈, 문제 중복 없음`, async ({ page: p }) => {
      test.setTimeout(900_000); // 학습지형 문제(따라 쓰기 등)까지 진짜로 풀어서 오래 걸려요
      const errors: string[] = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(LOCAL);
      await enter(p, "테스트" + s, s === "a" ? "f" : "m");
      const keys: string[] = [];
      for (let k = 0; k < 10; k++) {
        await p.locator(`[data-act=start][data-arg=${s}]`).click();
        await playStage(p, { wrong: 0.3, keys });
        await expect(p.locator(".stars")).toBeVisible();
        await expect(p.locator(".pts")).toContainText("P 획득");
        await goHome(p);
      }
      expect(keys.length).toBe(100);
      // 다른 단계까지 포함해 100문제 동안 같은 문제가 다시 나오지 않아요
      expect(new Set(keys).size).toBe(keys.length);
      const done = await p.evaluate(() => (window as any).__kk.st.P[(window as any).__kk.st.me].done);
      expect(done).toBe(10);
      expect(errors).toEqual([]);
    });
  }

  test("탐험 지도 모험 + 섞기 단계(보스 포함)", async ({ page: p }) => {
    test.setTimeout(900_000);
    await p.goto(LOCAL);
    await enter(p, "모험왕");
    for (let k = 0; k < 10; k++) {
      await p.locator("[data-act=adventure]").click();
      await playStage(p, { wrong: 0 });
      await goHome(p);
    }
    const pg = await p.evaluate(() => (window as any).__kk.st.P[(window as any).__kk.st.me].pg);
    expect(pg).toBe(10); // 100점이면 모든 단계 통과
    await expect(p.locator(".reg.cur")).toContainText("동물 농장");
  });

  test("만점 결과 화면: 빨간 100점·만점 문구·별 3개·포인트 배지", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "만점이");
    await p.locator("[data-act=start][data-arg=m]").click();
    await playStage(p, { wrong: 0 });
    await expect(p.locator(".cong")).toContainText("만점이에요");
    await expect(p.locator(".score.red")).toContainText("100", { timeout: 4000 });
    await expect(p.locator(".stars .on")).toHaveCount(3);
    await expect(p.locator(".pts")).toContainText("+");
  });
});

test.describe("안정성", () => {
  test("정답 뒤 아무것도 누르지 않아도 다음 문제로 넘어가요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "기다림");
    await p.locator("[data-act=start][data-arg=h]").click();
    await playStage(p, { auto: true, wrong: 0.4 });
    await goHome(p);
  });

  test("일부러 오류를 넣어도 멈추지 않아요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "오류쟁이");
    for (const s of ["h", "m", "e", "s", "a"]) {
      await p.evaluate(() => { (window as any).__kkFault = { draw: 3, done: 3, next: 3, fx: 50, say: 999, end: 1 }; });
      await p.locator(`[data-act=start][data-arg=${s}]`).click();
      await playStage(p, { wrong: 0.3, auto: s === "h" || s === "s" });
      await expect(p.locator(".result .err")).toBeVisible(); // 원인을 작은 글씨로 보여 줘요
      await goHome(p);
    }
    const done = await p.evaluate(() => (window as any).__kk.st.P[(window as any).__kk.st.me].done);
    expect(done).toBeGreaterThanOrEqual(4);
  });

  test("음성·저장소가 없는 인앱 브라우저(카카오톡 흉내)에서도 동작", async ({ browser }) => {
    const ctx = await browser.newContext({
      viewport: { width: 360, height: 700 }, isMobile: true, hasTouch: true,
      userAgent: "Mozilla/5.0 (Linux; Android 13; SM-S911N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36 KAKAOTALK 10.4.3"
    });
    await ctx.addInitScript(() => {
      try { delete (window as any).speechSynthesis; } catch { /* */ }
      (window as any).speechSynthesis = undefined;
      Object.defineProperty(window, "localStorage", { get() { throw new Error("storage blocked"); } });
    });
    const p = await ctx.newPage();
    const errors: string[] = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(LOCAL);
    await enter(p, "카톡친구", "f");
    await p.locator("[data-act=start][data-arg=e]").click();
    await playStage(p, { wrong: 0.3 });
    await goHome(p);
    expect(errors).toEqual([]);
    await ctx.close();
  });

  test("삼성 인터넷 사용자 에이전트에서도 동작", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 384, height: 800 }, isMobile: true, hasTouch: true, userAgent: "Mozilla/5.0 (Linux; Android 14; SM-A546N) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0 Mobile Safari/537.36" });
    const p = await ctx.newPage();
    await p.goto(LOCAL);
    await enter(p, "삼성");
    await p.locator("[data-act=start][data-arg=a]").click();
    await playStage(p, { wrong: 0.2 });
    await goHome(p);
    await ctx.close();
  });
});

test.describe("입장·꾸미기", () => {
  test("이름 정제·같은 이름 이어하기·내가 아니에요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await p.locator("#nm").fill("<img src=x>지우!!123456");
    await expect(p.locator("#nm")).toHaveValue("imgsrcx지");
    // 한글 자모(조합 중 글자)는 입력 칸에서 지우지 않아요
    await p.locator("#nm").fill("");
    await p.locator("#nm").pressSequentially("ㅈ");
    await expect(p.locator("#nm")).toHaveValue("ㅈ");
    await p.locator("#nm").fill("지우");
    await p.locator("[data-act=enter]").click();
    await expect(p.locator(".note", { hasText: "골라 주세요" })).toBeVisible();
    await p.locator("[data-act=gender][data-arg=f]").click();
    await p.locator("[data-act=enter]").click();
    await closeStamp(p);
    await p.locator("[data-act=start][data-arg=h]").click();
    await playStage(p, { wrong: 0 });
    await goHome(p);
    const xp = (await p.locator(".chips").textContent()) || "";
    await notMe(p);
    await enter(p, "다른친구");
    await expect(p.locator(".ribbon")).toContainText("다른친구");
    await notMe(p);
    await enter(p, "지우", "f");
    await expect(p.locator(".chips")).toHaveText(xp);
  });

  test("상점: 미리보기 → 사기 → 착용/해제, 옷 색깔, 가로 넘침 없음·좌우 여백 같음", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "멋쟁이", "f");
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].pt = 5000; k.st.P[k.st.me].pg = Math.max(k.st.P[k.st.me].pg || 0, 60); });
    await p.locator(".tabs [data-arg=shop]").click();
    const cats = await p.locator("[data-act=cat]").count();
    const ss = await p.evaluate(() => !!(window as any).__kk.seasonOf());
    expect(cats).toBe(10 + (ss ? 1 : 0)); // 9가지 분류(얼굴·메이크업 포함) + 세트 (+ 계절 한정 탭)
    for (let c = 0; c < cats; c++) {
      await p.locator(`[data-act=cat][data-arg="${c}"]`).click();
      await noHorizontalOverflow(p);
      const m = await p.evaluate(() => {
        const g = document.querySelector(".g3")!.getBoundingClientRect();
        const items = [...document.querySelectorAll(".g3 .item")].map((e) => e.getBoundingClientRect());
        return { l: g.left, r: window.innerWidth - g.right, over: items.filter((r) => r.right > g.right + 0.5 || r.left < g.left - 0.5).length, cols: new Set(items.map((r) => Math.round(r.left))).size, imgs: document.querySelectorAll(".g3 .thumb svg").length, n: items.length };
      });
      expect(Math.abs(m.l - m.r)).toBeLessThanOrEqual(1);
      expect(m.over).toBe(0);
      expect(m.cols).toBe(Math.min(3, m.n));
      expect(m.imgs).toBe(m.n);
    }
    await expect(p.locator(".g3 .thumb img, .g3 .thumb .emoji")).toHaveCount(0); // 썸네일은 SVG(이벤트 '한정' 꼬리표 아이콘은 예외)
    // 옷: 미리보기 → 사기
    await p.locator("[data-act=cat][data-arg='1']").click();
    await p.locator("[data-act=preview][data-arg=o_gown]").click();
    await expect(p.locator(".pvbar")).toContainText("미리보기");
    await p.locator("[data-act=buy]").click();
    await expect(p.locator("[data-act=preview][data-arg=o_gown] .tag.on")).toBeVisible();
    const pt = await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].pt; });
    expect(pt).toBe(4700);
    await p.locator("[data-act=wear]").click();
    await expect(p.locator("[data-act=preview][data-arg=o_gown] .tag.own")).toBeVisible();
    await p.locator("[data-act=color]").nth(5).click();
    const col = await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].ocol; });
    expect(col).toMatch(/^#/);
  });

  test("순위·선생님 화면", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "순위왕");
    await p.locator("[data-act=start][data-arg=s]").click();
    await playStage(p, { wrong: 0.5 });
    await goHome(p);
    await p.locator("[data-act=tab][data-arg=board]").click();
    await expect(p.locator(".row.me")).toContainText("순위왕");
    await expect(p.locator(".awards")).toContainText("과학 우수상");
    await expect(p.locator(".row .sc")).toHaveCount(0); // 경험치·별 숫자는 순위에 안 보여요
    await noHorizontalOverflow(p);
    await openTeacher(p);
    await expect(p.locator("table").first()).toContainText("순위왕");
    await expect(p.locator("main")).toContainText("어려워하는 형식");
    await expect(p.locator("main")).toContainText("연속");
    await noHorizontalOverflow(p);
  });
});
