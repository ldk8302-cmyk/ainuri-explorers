import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, noHorizontalOverflow, openSettings, openParent, notMe, subj } from "./helpers";

const shot = async (p: Page, name: string) => { await p.waitForTimeout(500); return p.screenshot({ path: `shots/phase13/${name}.png`, fullPage: false }); };

test.describe("13단계: 설정 · 부모님 메뉴 · 바탕화면 · 배경음악 · 얼굴 꾸미기", () => {
  test("⚙️ 설정: 맨 위 버튼 하나에 음악·소리·내가 아니에요·부모님 메뉴", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "설정이");
    // 놀이터에는 음악·소리·리포트·기록 관리 버튼이 따로 없어요
    await expect(p.locator(".hero [data-act=bgm], .hero [data-act=sfxT], main [data-act=report], main [data-act=acct], main [data-act=notMe]")).toHaveCount(0);
    await expect(p.locator(".tabs [data-act=settings]")).toBeVisible(); // 아래 탭 맨 오른쪽
    await openSettings(p);
    if (ti.project.name === "w390") await shot(p, "1-설정");
    await p.locator("#acctm [data-act=bgm]").click();
    await expect(p.locator("#acctm [data-act=bgm]")).toContainText("꺼짐");
    expect(await p.evaluate(() => (window as any).__kk.sound().bgm)).toBe(false);
    await p.locator("#acctm [data-act=sfxT]").click();
    await expect(p.locator("#acctm [data-act=sfxT]")).toContainText("꺼짐");
    await p.locator("#acctm [data-act=bgm]").click();
    await p.locator("#acctm [data-act=sfxT]").click();
    // 놀이터 음악 고르기
    await p.locator("#acctm [data-act=song][data-arg=home2]").click();
    await expect(p.locator("#acctm [data-act=song][data-arg=home2]")).toHaveClass(/on/);
    expect(await p.evaluate(() => localStorage.getItem("kk-song"))).toBe("home2");
    // 내가 아니에요
    await p.locator("#acctm [data-act=notMe]").click();
    await expect(p.locator("#nm")).toBeVisible();
    await expect(p.locator("#acctm")).toHaveCount(0);
  });

  test("👨‍👩‍👧 부모님 메뉴: 어른 확인 → 공부·쉬는 시간·놀이 횟수가 바로 적용돼요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "부모님");
    await openSettings(p);
    await p.locator("#acctm [data-act=acctStep][data-arg=menu]").click();
    await expect(p.locator("#aq")).toContainText("×");
    await p.locator("#aqIn").fill("1");
    await p.locator("[data-act=parGate]").click();
    await expect(p.locator("#aqMsg")).toContainText("달라요"); // 틀리면 새 문제
    if (ti.project.name === "w390") await shot(p, "2-어른-확인");
    await openParent(p);
    if (ti.project.name === "w390") await shot(p, "3-부모님-메뉴");
    await noHorizontalOverflow(p);
    // 공부 30분 · 쉬는 시간 10분
    await p.locator("[data-act=parSet][data-arg='study:30']").click();
    await p.locator("[data-act=parSet][data-arg='brk:10']").click();
    await expect(p.locator("[data-act=parSet][data-arg='study:30']")).toHaveClass(/on/);
    await p.locator("[data-act=acctX]").click();
    await expect(p.locator(".goal.study em")).toContainText("/30분");
    await p.evaluate(() => (window as any).__kk.study.set(30));
    expect(await p.evaluate(() => (window as any).__kk.study.state().mode)).toBe("due");
    await p.evaluate(() => (window as any).__kk.study.clear());
    // 놀이 상자 4번 · 다시 채우기 10분
    await openParent(p); // 10분 동안은 다시 묻지 않아요
    await expect(p.locator("#aqIn")).toHaveCount(0);
    await p.locator("[data-act=parSet][data-arg='play:4']").click();
    await p.locator("[data-act=parSet][data-arg='refill:10']").click();
    await p.locator("[data-act=acctX]").click();
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].pg = 5; k.st.P[k.st.me].tk = 3; k.render(); });
    await p.locator("[data-act=games]").first().click();
    await expect(p.locator(".pchance em")).toContainText("2/4"); // 늘어난 칸은 채우기 시간마다 1개씩 채워져요
    await expect(p.locator(".gmenu")).toContainText("10분마다");
    // 안 해요(0번)
    await openParent(p);
    await p.locator("[data-act=parSet][data-arg='play:0']").click();
    await p.locator("[data-act=acctX]").click();
    await expect(p.locator(".v-games")).toBeVisible(); // ⚙️ 설정은 아래 탭에 있어서 놀이 상자 화면 그대로예요
    await expect(p.locator(".gmenu .restnote")).toContainText("부모님이 놀이 상자를 쉬게 했어요");
    expect(await p.evaluate(() => JSON.parse(localStorage.getItem("kk-par") || "{}"))).toEqual({ study: 30, brk: 10, play: 0, refill: 10 });
  });

  test("👨‍👩‍👧 부모님 메뉴: 리포트 · 지인 공유 · 기록 관리", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await p.evaluate(() => { (navigator as any).share = undefined; });
    await p.context().grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
    await enter(p, "공유해");
    await openParent(p);
    await p.locator("#acctm [data-act=report]").click();
    await expect(p.locator("#repm .report")).toBeVisible();
    await p.locator("#repm [data-act=repX]").click();
    await p.locator("#acctm [data-act=acctStep][data-arg=share]").click();
    await expect(p.locator("#shTxt")).toContainText("아이누리 탐험대");
    await expect(p.locator("#shTxt")).toContainText("https://buly.kr/GP67Dg0"); // 짧은 소개 주소
    if (ti.project.name === "w390") await shot(p, "4-지인-공유");
    await p.locator("[data-act=shareApp]").click();
    await expect(p.locator("#shMsg")).not.toBeEmpty();
    // 기록 관리: 처음부터
    await p.locator("#acctm [data-act=acctStep][data-arg=menu]").click();
    await p.locator("#acctm [data-act=acctStep][data-arg=reset]").click();
    await p.locator("#acctName").fill("공유해");
    await p.locator("#acctGo").click();
    await expect(p.locator(".note").first()).toContainText("처음으로 돌렸어요");
  });

  test("🎨 바탕화면: 남자 친구는 파란 하늘·공룡·자동차, 여자 친구는 분홍 하늘·공주·궁전", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await expect(p.locator("html")).not.toHaveAttribute("data-g", /./);
    await enter(p, "공룡이", "m");
    await expect(p.locator("html")).toHaveAttribute("data-g", "m");
    await expect(p.locator("#sky .deco img[alt='🦕']").first()).toBeAttached();
    const bg = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--sky1").trim());
    expect(bg).toBe("#b9e2ff");
    if (ti.project.name === "w390") await shot(p, "5-바탕-남자");
    await notMe(p);
    await expect(p.locator("html")).not.toHaveAttribute("data-g", /./);
    await enter(p, "공주야", "f");
    await expect(p.locator("html")).toHaveAttribute("data-g", "f");
    await expect(p.locator("#sky .deco img[alt='👸']").first()).toBeAttached();
    await expect(p.locator("#sky .deco img[alt='🏰']").first()).toBeAttached();
    if (ti.project.name === "w390") await shot(p, "6-바탕-여자");
    await noHorizontalOverflow(p);
  });

  test("😊 꾸미기: 얼굴(얼굴형·눈·입)과 메이크업", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "얼굴이", "f");
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].pt = 2000; k.st.P[k.st.me].pg = 10; k.render(); });
    await p.locator(".tabs [data-arg=shop]").click();
    await expect(p.locator(".cats [data-act=cat]").nth(2)).toHaveText("얼굴");
    await expect(p.locator(".cats [data-act=cat]").nth(3)).toHaveText("메이크업");
    await p.locator(".cats [data-act=cat][data-arg='2']").click();
    await expect(p.locator(".item")).toHaveCount(16);
    if (ti.project.name === "w390") await shot(p, "7-얼굴-아이템");
    for (const id of ["f_vline", "y_star", "u_grin"]) {
      await p.locator(`.item[data-arg=${id}]`).click();
      await p.locator("[data-act=buy]").click();
    }
    const eq = await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].eq; });
    expect(eq).toMatchObject({ fs: "f_vline", ey: "y_star", mo: "u_grin" });
    if (ti.project.name === "w390") await shot(p, "8-얼굴-바꾸기");
    await p.locator(".cats [data-act=cat][data-arg='3']").click();
    await expect(p.locator(".item[data-arg=m_blush]")).toBeVisible();
    await noHorizontalOverflow(p);
  });

  test("🎶 배경음악: 화면마다 다른 곡(41단계 새 9곡) + 오른쪽 위 켜기/끄기", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "음악이");
    const S = () => p.evaluate(() => (window as any).__kk.sound());
    await p.mouse.click(5, 300);
    await expect.poll(async () => (await S()).kind).toBe("home");
    expect(["home1", "home2", "home3"]).toContain((await S()).want);
    await subj(p, "m");
    await expect.poll(async () => (await S()).want).toBe("study");
    await p.locator("[data-act=quit]").click();
    await expect(p.locator(".v-learn")).toBeVisible();
    await expect.poll(async () => (await S()).want).toBe("study");
    for (const [t, w] of [["shop", "shop"], ["book", "sticker"], ["home", ""]] as const) {
      await p.locator(`.tabs [data-act=tab][data-arg=${t}]`).click();
      if (w) await expect.poll(async () => (await S()).want).toBe(w);
      else await expect.poll(async () => (await S()).kind).toBe("home");
    }
    // 오른쪽 위 버튼으로 끄고 켜요
    await p.locator("#sndq").click();
    await expect.poll(async () => (await S()).bgm).toBe(false);
    await expect(p.locator("#sndq.off")).toBeVisible();
    await p.locator("#sndq").click();
    await expect.poll(async () => (await S()).bgm).toBe(true);
  });

});

test("25단계: 부모님 메뉴 → 📖 아이 화면 안내(아이 화면에서 줄인 설명)", async ({ page: p }) => {
  await p.goto(LOCAL);
  await enter(p, "안내야");
  await openParent(p);
  await p.locator("#acctm [data-act=acctStep][data-arg=guide]").click();
  await expect(p.locator("#acctm .kguide")).toContainText("놀이표");
  await expect(p.locator("#acctm .kguide")).toContainText("연습 도장");
  await p.locator("#acctm [data-act=acctStep][data-arg=menu]").click();
  await expect(p.locator("#acctm .parm")).toBeVisible();
  await noHorizontalOverflow(p);
});
