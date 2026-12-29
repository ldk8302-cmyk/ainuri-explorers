import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, closeStamp, info, playStage, subj, toMap, storyDone } from "./helpers";

const shot = async (p: Page, name: string) => { await p.waitForTimeout(700); return p.screenshot({ path: `shots/phase9/${name}.png`, fullPage: false }); };
const me = (p: Page) => p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me]; });
const stage = (p: Page) => p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return S ? { w: S.w, lock: S.lock, bad: [...S.bad], ok: S.ok, tmsg: S.tmsg, k: S.q.opts.indexOf(S.q.ans), n: S.q.opts.length } : null; });

test.describe("9단계: 탐험 지도 확장 · 찍기 방지 · 포인트 · 바탕화면 추가", () => {
  test("탐험 지도: 첫 섬은 새 이름 6곳, 24단계를 끝낸 친구는 두 번째 섬으로 이어가요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "지도왕");
    await toMap(p); await expect(p.locator(".chp")).toHaveCount(6);
    await expect(p.locator(".chname")).toContainText("새싹 섬");
    await toMap(p); await expect(p.locator(".map .reg")).toHaveCount(6);
    const names = await p.locator(".map .reg b").allTextContents();
    expect(names).toEqual(["무지개 마을", "냠냠 숲", "동물 농장", "반짝 바닷가", "안전 마을", "새싹 성"]);
    await expect(p.locator(".map")).not.toContainText("한글 숲");
    await toMap(p); await expect(p.locator("[data-act=adventure]")).toContainText("무지개 마을 1단계 출발");
    await expect(p.locator(".advsub")).toContainText("색과 모양");
    await expect(p.locator(".card", { hasText: "탐험 지도" }).locator("h2 small")).toHaveText("0/144");
    if (ti.project.name === "w390") { await p.locator(".card", { hasText: "탐험 지도" }).scrollIntoViewIfNeeded(); await shot(p, "1-지도-새싹섬"); }
    // 예전에 24단계를 모두 끝낸 친구
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].pg = 24; k.render(); });
    await expect(p.locator(".chname")).toContainText("나침반 섬");
    await toMap(p); await expect(p.locator(".chp.ok")).toHaveCount(1);
    await toMap(p); await expect(p.locator(".map .reg.cur b")).toHaveText("마음 정원");
    await toMap(p); await expect(p.locator("[data-act=adventure]")).toContainText("마음 정원 1단계 출발");
    if (ti.project.name === "w390") { await p.locator(".card", { hasText: "탐험 지도" }).scrollIntoViewIfNeeded(); await shot(p, "2-지도-모험섬"); }
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].pg = 71; k.render(); });
    await toMap(p); await expect(p.locator("[data-act=adventure]")).toContainText("지혜왕의 성 보스 도전");
    // 지도 단계를 하면 지역 테마 문제가 나와요
    await p.evaluate(() => { const k = (window as any).__kk; localStorage.setItem("kk-oldquiz", "1"); k.st.P[k.st.me].pg = 48; k.st.P[k.st.me].rg = "4".repeat(12) + "0".repeat(24); k.render(); });
    await toMap(p); await p.locator("[data-act=adventure]").click();
    const keys: string[] = [];
    await playStage(p, { auto: false, keys });
    const ts = await p.evaluate(() => (window as any).__kk.play.lastResult()?.sc);
    expect(ts).toBeGreaterThanOrEqual(50);
  });

  test("테마 문제 화면: 위치·규칙·우리 동네·안전", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "테마왕");
    await subj(p, "s");
    await expect(p.locator(".qtext")).toBeVisible();
    for (const [k, t, name] of [["puzzle", "t:pos", "위치"], ["puzzle", "t:pat", "규칙"], ["town", "t:place", "장소"], ["safe", "t:safe", "안전"], ["heart", "t:feel", "마음"], ["eco", "t:recycle", "분리수거"], ["words", "t:chain", "끝말잇기"]] as const) {
      expect(await p.evaluate(([k, t]) => (window as any).__kk.demoTheme(k, t), [k, t] as const)).toBe(true);
      await expect(p.locator(".opt").first()).toBeVisible();
      const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(w).toBeLessThanOrEqual(0);
      if (ti.project.name === "w390") await shot(p, `3-테마-${name}`);
    }
  });

  test("찍기 방지: 읽는 중에도 고를 수 있어요 · 틀린 뒤 잠깐 멈춤 · 기회 2번", async ({ page: p }, ti) => {
    await p.addInitScript(() => { (window as any).__kkThink = true; });
    await p.goto(LOCAL);
    await enter(p, "생각왕");
    await subj(p, "s");
    await expect(p.locator(".qtext")).toBeVisible();
    await p.evaluate(() => { const k = (window as any).__kk; const S = k.play.currentStage(); S.ixAt = []; S.th = []; S.i = 1; k.play.advance(); });
    let q = (await info(p))!;
    for (let g = 0; g < 30 && !(q.f === "mc" && q.n >= 3); g++) { await p.evaluate(() => { const k = (window as any).__kk; k.play.advance(); }); q = (await info(p))!; }
    // 생각 시간 잠금은 없어요(읽어 주는 중에도 고를 수 있어요)
    await expect(p.locator(".opts.think")).toHaveCount(0);
    if (ti.project.name === "w390") await shot(p, "4-생각시간");
    await p.waitForTimeout(2100); // 문제를 듣고 생각한 뒤에 틀려요(찍기 아님)
    const bad = [...Array(q.n).keys()].filter((x) => x !== q.k);
    await p.locator(`[data-act=pick][data-arg="${bad[0]}"]`).click();
    let s = (await stage(p))!;
    expect(s.w).toBe(1);
    // 틀린 뒤 1초 동안은 눌러도 안 돼요
    await p.locator(`[data-act=pick][data-arg="${bad[1]}"]`).click();
    expect((await stage(p))!.w).toBe(1);
    await p.waitForTimeout(1100);
    // 두 번째로 틀리면 정답을 보여 줘요(기회 2번)
    await p.locator(`[data-act=pick][data-arg="${bad[1]}"]`).click();
    s = (await stage(p))!;
    expect(s.w).toBe(2); expect(s.lock).toBe(true); expect(s.ok).toBe(q.k);
    await expect(p.locator(".fb")).toContainText("정답은");
    if (ti.project.name === "w390") await shot(p, "5-기회2번-정답공개");
  });

  test("포인트는 점수의 60%, 경험치는 그대로 · 2단계 응원 티켓", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "포인트왕"); await storyDone(p);
    for (let k = 0; k < 2; k++) {
      const before = await me(p);
      await toMap(p); await p.locator("[data-act=adventure]").click(); // 본게임(연습장은 절반)
      await playStage(p, {});
      const r = await p.evaluate(() => (window as any).__kk.play.lastResult());
      const after = await me(p);
      expect(after.xp - before.xp).toBe(r.got);
      // 깜짝 상자(100점·레벨 업 때)는 20P(스티커 대신)·30P가 더 나올 수 있어요
      // 오늘의 선생님 미션이 이 단계와 맞는 날은 미션 상금(💰 +40P)도 함께 받아요
      const mission = r.lines.reduce((n: number, l: string) => n + Number(/미션 성공.*💰 \+(\d+)P/.exec(l)?.[1] || 0), 0);
      const base = Math.round(r.sc * 0.6) + r.bonus + mission;
      expect(r.ev.length ? [base, base + 20, base + 30, base + 50] : [base]).toContain(after.pt - before.pt);
      await p.locator(".rgift").click(); await expect(p.locator(".gsh")).toBeVisible(); await p.waitForTimeout(3500); await p.locator(".gok").click(); // 🎁 상자를 열면 받은 것이 한 줄로 남아요
      await expect(p.locator(".result .rwd.pt")).toContainText(`+${after.pt - before.pt}P`);
      await expect(p.locator(".result .rwd.xp")).toContainText(`+${r.got} XP`);
      if (k === 1) { expect(after.tk).toBeGreaterThanOrEqual(1); await expect(p.locator(".result .bonus")).toContainText("응원 티켓"); }
      await p.locator(".result [data-act=home]").click();
      await closeStamp(p);
    }
  });

  test("바탕화면에 추가: 버튼 · 안내 창 · 앱 정보(manifest·아이콘)", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await expect(p.locator("[data-act=install]")).toBeVisible();
    await p.locator("[data-act=install]").click();
    await expect(p.locator("#instm .steps li").first()).toBeVisible();
    await expect(p.locator("#instm h2")).toContainText("바탕화면에 추가");
    if (ti.project.name === "w390") await shot(p, "7-바탕화면추가-안내");
    await p.locator("[data-act=instX]").click();
    await expect(p.locator("#instm")).toHaveCount(0);
    await enter(p, "설치왕");
    await expect(p.locator(".sndbar [data-act=install]")).toContainText("앱 설치");
    // 앱 정보
    const man = await p.evaluate(async () => { const l = document.querySelector("link[rel=manifest]") as HTMLLinkElement; const r = await fetch(l.href); return r.json(); });
    expect(man.name).toBe("아이누리 탐험대");
    expect(man.display).toBe("standalone");
    for (const ic of [...man.icons.map((x: any) => x.src), "icons/apple-touch-icon.png", "sw.js"]) {
      const st = await p.evaluate(async (u) => (await fetch(u)).status, ic);
      expect(st, ic).toBe(200);
    }
    // 플랫폼별 안내
    const kinds = await p.evaluate(() => {
      const ua: Record<string, string> = {
        ios: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        kakao: "Mozilla/5.0 (Linux; Android 13; SM-S911N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36 KAKAOTALK 10.4.0",
        sam: "Mozilla/5.0 (Linux; Android 13; SM-X700) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/23.0 Chrome/115 Safari/537.36",
        and: "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36",
        ipad: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
      };
      const pl = (window as any).__kk.install.platform;
      return { ios: pl(ua.ios, 5), kakao: pl(ua.kakao, 5), sam: pl(ua.sam, 5), and: pl(ua.and, 5), ipad: pl(ua.ipad, 5), mac: pl(ua.ipad, 0) };
    });
    expect(kinds).toEqual({ ios: "ios", kakao: "inapp", sam: "samsung", and: "android", ipad: "ios", mac: "desktop" });
  });
});

test.describe("순위: 경험치·별 숫자 없이 순위와 과목별 우수상", () => {
  test("많이 한 친구보다 잘 생각해서 맞힌 친구가 우수상", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "우수왕");
    await p.evaluate(() => {
      const k = (window as any).__kk, P = k.st.P;
      const mk = (id: string, n: string, o: any) => { P[id] = { ...P[k.st.me], id, n, own: [], eq: {}, ...o }; };
      // 많이 했지만 정답률 60% / 조금 했지만 정답률 90% / 너무 적게 해서(5문제) 상 대상 아님
      mk("pmany", "많이해", { xp: 9000, stars: 300, done: 90, hc: 120, ht: 200, mc: 60, mt: 100, q: { e: [30, 50], s: [30, 50], a: [30, 50] } });
      mk("pgood", "잘생각", { xp: 300, stars: 10, done: 3, hc: 18, ht: 20, mc: 9, mt: 10, q: { e: [9, 10], s: [6, 10], a: [0, 0] } });
      mk("pfew", "조금만", { xp: 50, stars: 1, done: 1, hc: 5, ht: 5, mc: 0, mt: 0, q: { e: [0, 0], s: [0, 0], a: [0, 0] } });
      k.saveLocal();
    });
    await p.locator(".tabs [data-act=tab][data-arg=board]").click();
    const board = p.locator(".card").first();
    await expect(board).toContainText("함께하는 친구들");
    await expect(board.locator(".fcard")).toHaveCount(await p.evaluate(() => Object.keys((window as any).__kk.st.P).length));
    await expect(board).not.toContainText("XP");
    await expect(board).not.toContainText("경험치");
    await expect(board.locator(".sc")).toHaveCount(0);
    await expect(board).not.toContainText("⭐");
    const aw = p.locator(".awards");
    for (const t of ["국어 우수상", "수학 우수상", "영어 우수상", "과학 우수상", "예체능 우수상"]) await expect(aw).toContainText(t);
    await expect(aw).not.toContainText("성장왕");
    await expect(aw).not.toContainText("꾸준");
    await expect(aw.locator(".aw", { hasText: "국어 우수상" })).toContainText("잘생각");
    await expect(aw.locator(".aw", { hasText: "국어 우수상" })).not.toContainText("조금만");
    await expect(aw.locator(".aw", { hasText: "영어 우수상" })).toContainText("잘생각");
    await expect(aw.locator(".aw", { hasText: "예체능 우수상" })).toContainText("많이해");
    // 친구 캐릭터 창에도 별 숫자는 안 보여요
    await p.locator('.fcard[data-arg="pmany"]').click();
    await expect(p.locator("#friendm")).not.toContainText("별 300");
    await p.locator("[data-act=friendX]").first().click();
    if (ti.project.name === "w390") await shot(p, "9-순위-우수상");
  });
});

test.describe("바탕화면에 추가: 아이폰에서는 사파리 공유 버튼 안내", () => {
  test.use({ userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  test("아이폰 안내", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await p.locator("[data-act=install]").click();
    await expect(p.locator("#instm .insth")).toContainText("아이폰");
    await expect(p.locator("#instm .steps").first()).toContainText("홈 화면에 추가");
    if (ti.project.name === "w390") await shot(p, "8-아이폰-안내");
  });
});
