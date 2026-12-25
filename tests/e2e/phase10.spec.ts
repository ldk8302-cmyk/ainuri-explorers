import { test, expect, type Page } from "@playwright/test";
import { readRace, LOCAL, enter, closeStamp, playStage, goHome, subj, toMap, toLearn, toTopics, storyDone } from "./helpers";

const shot = async (p: Page, name: string) => { await p.waitForTimeout(700); return p.screenshot({ path: `shots/phase10/${name}.png`, fullPage: false }); };
const me = (p: Page) => p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me]; });
const setMe = (p: Page, o: Record<string, unknown>) => p.evaluate((o) => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], o); k.render(); }, o);

test.describe("10단계: 지도 위치 · 섬 미리 보기 · 배낭 섬 · 주제 연습 · 보상 · 잠금 · 새 놀이", () => {
  test("홈 화면 순서(24단계): 캐릭터 → 오늘의 모험 → 세 방 → 출석 → 선생님 미션 · 아래 탭 5개, 앱 설치 버튼은 설정 아래", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "배치왕");
    const order = await p.evaluate(() => [...document.querySelectorAll(".hero, .gocard, .rooms, .card.today, .tmiss")].map((e) => ["hero", "gocard", "rooms", "today", "tmiss"].find((c) => e.classList.contains(c))));
    expect(order).toEqual(["hero", "gocard", "rooms", "today", "tmiss"]);
    await expect(p.locator(".tabs.btabs button")).toHaveText(["홈", "상점", "스티커북", "친구", "설정"]);
    const btns = await p.locator(".sndbar button").evaluateAll((L) => L.map((b) => [b.getAttribute("data-act"), b.getBoundingClientRect().top]));
    expect(btns.map((b) => b[0])).toEqual(["install"]); // ⚙️ 설정은 아래 탭 맨 오른쪽, 캐릭터 옆에는 앱 설치
    await expect(p.locator(".btabs button").last()).toHaveAttribute("data-act", "settings");
    await expect(p.locator(".sndbar [data-act=install]")).toContainText("앱 설치");
    if (ti.project.name === "w390") await shot(p, "1-홈-지도위로");
  });

  test("잠긴 섬도 미리 보고, 지역을 누르면 어떤 퀴즈인지 안내해요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "섬구경");
    await toMap(p); await expect(p.locator(".chp")).toHaveCount(6);
    await toMap(p); await p.locator(".chp", { hasText: "배낭 섬" }).click();
    await expect(p.locator(".chname")).toContainText("배낭 섬");
    await expect(p.locator(".chname .chlock")).toBeVisible();
    await toMap(p); await expect(p.locator(".map .reg.lock")).toHaveCount(6);
    await toMap(p); expect(await p.locator(".map .reg b").allTextContents()).toEqual(["학교 가는 길", "꼬마 시장", "스마트 마을", "튼튼 몸 지킴이", "코딩 로봇 공장", "졸업의 성"]);
    await toMap(p); if (ti.project.name === "w390") { await p.locator(".mapcard").scrollIntoViewIfNeeded(); await shot(p, "2-학교섬-미리보기"); }
    await toMap(p); await p.locator(".map .reg", { hasText: "꼬마 시장" }).click();
    await expect(p.locator("#regm h2")).toHaveText("꼬마 시장");
    await expect(p.locator("#regm .regstate")).toContainText("깨면 열려요");
    if (ti.project.name === "w390") await shot(p, "3-지역안내-잠김");
    await p.locator("[data-act=regX]").click();
    await expect(p.locator("#regm")).toHaveCount(0);
    // 지금 지역: 그림 · 이름 · 단계 점 · 출발 버튼만(글을 줄였어요)
    // 새싹 섬 · 나침반 섬은 이야기 네 편(78 · 84단계), 수정 섬부터는 퀴즈예요
    await toMap(p); await p.locator(".chp", { hasText: "새싹 섬" }).click();
    await toMap(p); await p.locator(".map .reg.cur").click();
    await expect(p.locator("#regm .qeps li")).toHaveCount(4); await p.locator("[data-act=regX]").click();
    await storyDone(p); await toMap(p); await p.locator(".chp", { hasText: "수정 섬" }).click();
    await toMap(p); await p.locator(".map .reg.cur").click();
    await expect(p.locator("#regm .rdots i")).toHaveCount(4);
    await expect(p.locator("#regm [data-act=regGo]")).toContainText("출발");
    expect((await p.locator("#regm .mbox").innerText()).replace(/\s/g, "").length).toBeLessThan(20);
    if (ti.project.name === "w390") await shot(p, "4-지역안내-지금");
    await p.locator("[data-act=regX]").click();
  });

  test("배낭 섬 문제 화면: 동전 세기 · 로봇 길 찾기 · 내 몸 지키기", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "학교준비");
    await toLearn(p);
    await toTopics(p); await p.locator("[data-act=topic][data-arg=shop]").click();
    await expect(p.locator(".psubj")).toContainText("돈 세기");
    for (const [k, t, n] of [["money", "t:coin", "5-동전세기"], ["coding", "t:robot", "6-로봇길찾기"], ["mybody", "t:mybody", "7-내몸지키기"], ["digital", "t:digital", "8-디지털안전"]] as const) {
      expect(await p.evaluate(([k, t]) => (window as any).__kk.demoTheme(k, t), [k, t])).toBe(true);
      await expect(p.locator(".opt").first()).toBeVisible();
      if (t === "t:coin") await expect(p.locator(".coin").first()).toBeVisible();
      if (t === "t:robot") await expect(p.locator(".robo i.me")).toHaveCount(1);
      const fit = await p.evaluate(() => [...document.querySelectorAll(".opt")].every((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 0.5; }));
      expect(fit).toBe(true);
      if (ti.project.name === "w390") await shot(p, n);
    }
  });

  test("주제별 연습: 8개 묶음(+ 코딩 버튼), 문제는 모두 그 주제에서 나와요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "주제왕");
    await toTopics(p); await expect(p.locator(".topics [data-act=topic]")).toHaveCount(8);
    await p.locator("[data-act=topic][data-arg=korea]").click();
    await expect(p.locator(".psubj")).toContainText("우리나라");
    const keys: string[] = [];
    await playStage(p, { keys });
    expect(keys.length).toBe(10);
    await expect(p.locator(".result .score")).toBeVisible();
  });

  test("출석 도장판은 왼쪽부터 채워지고, 칸마다 선물이 있어요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "도장왕");
    // 첫 출석 → 1번째 칸(왼쪽)
    const on = await p.locator(".attrow .aday").evaluateAll((L) => L.map((e) => e.classList.contains("on")));
    expect(on).toEqual([true, false, false, false, false, false, false]);
    await expect(p.locator(".attrow .aday").nth(6)).toHaveAttribute("title", /꾸미기 선물/);
    // 4일째 출석했다고 치면 왼쪽 4칸
    await setMe(p, { ac: 4 });
    const on4 = await p.locator(".attrow .aday").evaluateAll((L) => L.map((e) => e.classList.contains("on")));
    expect(on4).toEqual([true, true, true, true, false, false, false]);
    if (ti.project.name === "w390") { await p.locator(".card.today").scrollIntoViewIfNeeded(); await shot(p, "9-출석도장판"); }
  });

  test("선생님 미션: 날마다 바뀌고, ‘바로 하기’로 시작해 성공하면 보상(티켓·힌트·선물)", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "미션왕"); await storyDone(p);
    await expect(p.locator("[data-act=mgo]")).toHaveCount(2);
    await expect(p.locator(".mgift")).toBeVisible();
    if (ti.project.name === "w390") { await p.locator(".npc").first().scrollIntoViewIfNeeded(); await shot(p, "10-선생님미션"); }
    const before = await me(p);
    for (const t of [0, 1]) {
      await p.locator(`[data-act=mgo][data-arg="${t}"]`).click();
      const book = await p.evaluate((n) => (window as any).__kk.missions.today(n) === "bk", t); // 📖 책 읽기 미션인 날
      if (book) await readRace(p); else await playStage(p, { wrong: 0 });
      await expect(p.locator(".bonus")).toContainText("선생님 미션 성공");
      if (book) await p.locator('.sdone [data-s="x"]').click(); else await goHome(p);
    }
    const after = await me(p);
    expect(after.th).toBe(1); expect(after.tm).toBe(1); expect(after.tj).toBe(1);
    expect(after.own.length).toBeGreaterThan(before.own.length); // 공동 미션: 꾸미기 선물
    await expect(p.locator(".npc .check")).toHaveCount(2);
  });

  test("보너스 힌트: 선생님 힌트 3번을 다 쓰면 모아 둔 힌트를 써요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "힌트왕");
    await setMe(p, { bh: 2 });
    await subj(p, "m");
    await expect(p.locator(".hintb small")).toContainText("+2");
    // 이 문제에서 힌트를 쓸 수 있을 때(보기가 3개 이상 남은 문제): 선생님 힌트 0개여도 보너스 힌트로 돼요
    await p.waitForTimeout(300);
    if (await p.locator(".hintb").isEnabled()) {
      await p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); S.hints = 0; (window as any).__kk.play.draw(); });
      await expect(p.locator(".hintb")).toBeEnabled();
      await p.locator(".hintb").click();
      expect((await me(p)).bh).toBe(1);
    }
    // 보너스 힌트도 없으면 잠겨요
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].bh = 0; const S = k.play.currentStage(); S.hints = 0; k.play.draw(); });
    await expect(p.locator(".hintb")).toBeDisabled();
  });

  test("잠금: 놀이 상자·놀이·꾸미기는 탐험 지도를 깨야 열려요 + 새 놀이 3가지", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "잠금왕");
    await p.locator(".rooms [data-act=games]").click();
    await expect(p.locator(".gmenu h2")).toContainText("잠겨");
    if (ti.project.name === "w390") await shot(p, "11-놀이상자-잠김");
    await setMe(p, { pg: 4, tk: 3, pt: 200 });
    await expect(p.locator(".gbtn.lockd")).toHaveCount(7); // 그림·카드·미로·풍선만 열려요(퍼즐은 6단계)
    await expect(p.locator("[data-act=buyTk]")).toBeEnabled();
    await p.locator("[data-act=buyTk]").click();
    expect((await me(p)).tk).toBe(4); expect((await me(p)).pt).toBe(140);
    await p.locator(".gbtn.lockd").first().click({ force: true });
    await expect(p.locator(".note", { hasText: "통과하면 열려요" })).toBeVisible();
    if (ti.project.name === "w390") await shot(p, "12-놀이상자-일부열림");
    // 꾸미기: 비싼 아이템은 잠겨 있어요
    await p.locator(".tabs [data-arg=shop]").click();
    for (let c = 0; c < 8 && !(await p.locator(".item.lockd").count()); c++) { const b = p.locator(`[data-act=cat][data-arg="${c}"]`); if (await b.count()) await b.click(); }
    await expect(p.locator(".item.lockd").first()).toBeVisible();
    await p.locator(".item.lockd").first().click();
    await expect(p.locator(".lockmsg")).toContainText("통과하면 살 수 있어요");
    if (ti.project.name === "w390") await shot(p, "13-꾸미기-잠김");
    // 새 놀이 3가지(지도를 많이 깬 친구)
    await setMe(p, { pg: 40, tk: 5 });
    for (const g of ["num", "simon", "shadow"]) {
      await p.evaluate(() => { const k = (window as any).__kk; localStorage.removeItem("kk-play-" + k.st.me); }); // 놀이 기회 다시 채우기
      await p.locator("[data-act=tab][data-arg=home]").click();
      await p.locator(".rooms [data-act=games]").click();
      await p.locator(`[data-act=gstart][data-arg=${g}]`).click();
      await expect(p.locator(`.g-${g}`)).toBeVisible();
      if (g === "num") {
        const n = await p.evaluate(() => (window as any).__kk.games.gameState().n);
        if (ti.project.name === "w390") await shot(p, "14-숫자징검다리");
        for (let v = 1; v <= n; v++) await p.locator(`[data-arg="n:${v}"]`).click();
      }
      if (g === "simon") {
        if (ti.project.name === "w390") { await p.waitForTimeout(400); await shot(p, "15-따라하기"); }
        for (let r = 0; r < 4; r++) {
          await expect.poll(() => p.evaluate(() => (window as any).__kk.games.gameState()?.showing), { timeout: 10000 }).toBe(false);
          const seq = await p.evaluate(() => { const G = (window as any).__kk.games.gameState(); return G.seq.slice(0, G.len); });
          for (const k of seq) await p.locator(`[data-arg="p:${k}"]`).click();
        }
      }
      if (g === "shadow") {
        if (ti.project.name === "w390") await shot(p, "16-그림자짝");
        for (let r = 0; r < 6; r++) {
          const i = await p.evaluate(() => { const G = (window as any).__kk.games.gameState(); return G.opts.indexOf(G.rounds[G.r]); });
          await p.locator(`[data-arg="h:${i}"]`).click();
          await p.waitForTimeout(1100);
        }
      }
      await expect(p.locator(".gwin")).toBeVisible({ timeout: 8000 });
      await p.locator(".gwin [data-act=gquit]").click();
      await closeStamp(p);
    }
  });
});
