import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, subj, toMap, noHorizontalOverflow, nextPic, toQuiz, openBook, toRoom } from "./helpers";

// 40단계: 그림책은 열면 바로 전체 화면이에요. 이 파일은 작은 읽기 화면을 시험해서 예전 화면으로 열어요
test.beforeEach(async ({ page }) => { await page.addInitScript(() => localStorage.setItem("kk-bk", "s")); });

/**
 * 22단계: 처음 확인 · 백업 · 개인정보 · 효과 줄이기 · 그림책 읽기 · 누리 · 주간 도전 · 섬 이야기 · 숙달 지도 · 그림 통일
 * 화면 사진: shots/phase23/
 */
const shot = (p: Page, n: string) => p.screenshot({ path: `shots/phase23/${n}.png` });
const K = (p: Page, f: string) => p.evaluate(f);
const parentPass = (p: Page) => p.evaluate(() => (window as any).__kk.parent.pass());

test.describe("22단계: 전체 점검 후 보강", () => {
  test("처음 켜면 부모님 확인 창 → 개인정보 안내 → 확인하면 다시 안 나와요 · 이름 칸 별명 안내", async ({ page: p }) => {
    await p.addInitScript(() => localStorage.setItem("kk-cf", "1"));
    await p.goto(LOCAL);
    await expect(p.locator("#consm")).toBeVisible();
    await expect(p.locator("#consm")).toContainText("별명");
    await p.locator("[data-act=privShow]").click();
    await expect(p.locator("#privm")).toContainText("모으는 정보");
    await expect(p.locator("#privm")).toContainText("광고");
    await p.locator("[data-act=privX]").click();
    await p.locator("[data-act=consentOk]").click();
    await expect(p.locator("#consm")).toHaveCount(0);
    await expect(p.locator(".nmtip")).toContainText("별명");
    await p.reload();
    await expect(p.locator("#nm")).toBeVisible();
    await expect(p.locator("#consm")).toHaveCount(0);
  });

  test("💾 이어하기 코드로 백업하고, 기록을 지운 기기에 다시 불러와요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "백업이");
    await K(p, `(() => { const k = window.__kk; Object.assign(k.st.P[k.st.me], { xp: 777, pt: 345, stars: 9 }); k.saveLocal(); localStorage.setItem("kk-sk-" + k.st.me, JSON.stringify({ madd: [3, 5, "10101"] })); })()`);
    await parentPass(p);
    await p.locator("main [data-act=acct], [data-act=settings]").first().click();
    await p.locator("#acctm [data-act=acctStep][data-arg=menu]").click();
    await p.locator("#acctm [data-act=acctStep][data-arg=bak]").click();
    await p.locator("[data-act=bakCode]").click();
    const code = await p.locator("#bakCodeTx").inputValue();
    expect(code).toMatch(/^AN[01]\./);
    await expect(p.locator(".bakqr svg")).toBeVisible();
    await shot(p, "1-백업");
    // 기록을 모두 지운 새 기기처럼
    await p.evaluate(() => { localStorage.clear(); localStorage.setItem("kk-ok", "1"); });
    await p.goto(LOCAL + "#r=" + code);
    await p.reload();
    await expect(p.locator("#bakq")).toBeVisible();
    await expect(p.locator("#bakq")).toContainText("백업이");
    await p.locator("[data-act=bakYes]").click();
    await expect(p.locator(".hero")).toBeVisible();
    const r = await K(p, `(() => { const k = window.__kk; const me = k.st.P[k.st.me]; return { n: me.n, xp: me.xp, pt: me.pt, sk: localStorage.getItem("kk-sk-" + k.st.me) }; })()`) as any;
    expect(r.n).toBe("백업이"); expect(r.xp).toBe(777); expect(r.pt).toBe(345); expect(r.sk).toContain("madd");
    expect(p.url()).not.toContain("#r=");
  });

  test("잘못된 코드는 불러오지 않아요 · 개인정보 안내는 부모님 메뉴에도 있어요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "코드틀림");
    await parentPass(p);
    await p.locator("[data-act=settings]").first().click();
    await p.locator("#acctm [data-act=acctStep][data-arg=menu]").click();
    await p.locator("#acctm [data-act=acctStep][data-arg=bak]").click();
    await p.locator("#bakIn").fill("AN1.이상한코드");
    await p.locator("[data-act=bakLoad]").click();
    await expect(p.locator("#bakMsg")).toContainText("맞지 않아요");
    await expect(p.locator("#bakq")).toHaveCount(0);
    await p.locator("#acctm [data-act=acctStep][data-arg=menu]").click();
    await p.locator("#acctm [data-act=acctStep][data-arg=more]").click();
    await p.locator("#acctm [data-act=acctStep][data-arg=priv]").click();
    await expect(p.locator("#acctm")).toContainText("보관 기간");
  });

  test("🐢 효과 줄이기를 켜고 끌 수 있어요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "효과");
    await p.locator("[data-act=settings]").first().click();
    const on0 = await p.evaluate(() => document.documentElement.classList.contains("lite"));
    await p.locator("#acctm [data-act=liteT]").click();
    expect(await p.evaluate(() => document.documentElement.classList.contains("lite"))).toBe(!on0);
    expect(await p.evaluate(() => localStorage.getItem("kk-lite"))).toBe(on0 ? "0" : "1");
    await p.reload();
    expect(await p.evaluate(() => document.documentElement.classList.contains("lite"))).toBe(!on0);
  });

  test("📚 그림책 읽기: 책 고르기 → 끝까지 읽기(낱말이 빛나요) → 질문 3개 → 포인트", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "책읽기");
    const pt0 = await K(p, `window.__kk.st.P[window.__kk.st.me].pt`) as number;
    await p.locator("[data-act=stories]").click();
    await expect(p.locator("#storym .srm")).toHaveCount(3); // 🏘️ 방을 먼저 골라요: 푸언니 · 명작 · 전래동화
    await expect(p.locator("#storym .shelfh").first()).toContainText("푸언니 이야기");
    await toRoom(p, "race");
    await expect(p.locator("#storym .sbook")).toHaveCount(10);
    await expect(p.locator("#storym .shelfh")).toContainText("세계 명작");
    await expect(p.locator("#storym .sbook").first()).toHaveAttribute("data-s", "o:peterpan");
    await shot(p, "2-책장");
    await openBook(p, "race");
    await expect(p.locator("#stext .rw").first()).toBeVisible();
    await expect(p.locator("#stext .rw.on, #stext .rw.rd").first()).toBeVisible();
    await shot(p, "3-읽기");
    for (let i = 0; i < 45; i++) await p.locator('[data-s="next"]').click();
    // 질문: 정답을 찾아 눌러요
    const ans = ["turtle", "낮잠을 잤어요", "끝까지 포기하지 않기"];
    for (let i = 0; i < 3; i++) {
      await expect(p.locator(".squiz h2")).toContainText(`질문 ${i + 1}/3`);
      if (i === 0) await shot(p, "4-질문");
      const opts = p.locator(".sopt");
      const n = await opts.count();
      let hit = -1;
      for (let j = 0; j < n; j++) { const h = await opts.nth(j).innerHTML(); if (h.includes(ans[i]) || (ans[i] === "turtle" && h.includes("거북"))) { hit = j; break; } }
      expect(hit).toBeGreaterThanOrEqual(0);
      await opts.nth(hit).click();
      await expect(p.locator(".sopt.yes")).toBeVisible();
    }
    await expect(p.locator(".sdone")).toBeVisible({ timeout: 5000 });
    await expect(p.locator('.sstars img[alt="⭐"]')).toHaveCount(3);
    await shot(p, "5-다읽음");
    const pt1 = await K(p, `window.__kk.st.P[window.__kk.st.me].pt`) as number;
    // 처음 다 읽음 40P + 별 3개 × 10P(오늘 미션이 책 읽기면 100점 미션 20P 더)
    expect(pt1 - pt0).toBe(70 + ((await K(p, `window.__kk.missions.today(0)`)) === "bk" ? 20 : 0));
    await p.locator('.sdone [data-s="x"]').click();
    await expect(p.locator("#storym")).toHaveCount(0);
    await expect(p.locator("[data-act=stories]")).toContainText(/1\s*\/\s*22/);
  });

  test("🥚 누리 키우기: 설명 · 자라면 선물 · 간식 상자(출석 카드 바로 위, 주간 상자 없음)", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "누리");
    await expect(p.locator(".nuricard")).toContainText("신비한 알");
    await expect(p.locator(".nuricard .npath")).toHaveCount(0); // 34단계: 작게 · 성장 그래프 없음
    await expect(p.locator(".wchest, .weekc")).toHaveCount(0);
    // 출석 카드 바로 위
    expect(await p.evaluate(() => document.querySelector(".nuricard")!.nextElementSibling?.className || "")).toMatch(/today|stamp|att/);
    await p.evaluate(() => { (window as any).__kkFx = 1; const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { nu: 14 }); k.render(); });
    await expect(p.locator("#growm")).toBeVisible();
    await expect(p.locator("#growm")).toContainText("아기 누리");
    await expect(p.locator("#growm .growgift")).toContainText(/티켓 1장/);
    await shot(p, "6-누리자람");
    await p.locator("[data-act=growX]").click();
    await expect(p.locator(".nuricard")).toContainText("아기 누리");
    await expect(p.locator(".ntreat")).toHaveCount(3);
    await expect(p.locator(".ntreat.ready")).toHaveCount(0); // 2 / 28
    await p.locator('.ntreat[data-arg="0"]').click({ force: true });
    await expect(p.locator(".hbub")).toContainText(/더 먹으면/);
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].nu = 28; k.render(); });
    const bh0 = await K(p, `window.__kk.st.P[window.__kk.st.me].bh`) as number;
    await expect(p.locator(".ntreat.ready")).toHaveCount(1);
    await p.locator(".ntreat.ready").click({ force: true });
    expect(await K(p, `window.__kk.st.P[window.__kk.st.me].bh`)).toBe(bh0 + 1);
    const tk0 = await K(p, `window.__kk.st.P[window.__kk.st.me].tk`) as number;
    await p.locator(".ntreat.ready").click({ force: true });
    expect(await K(p, `window.__kk.st.P[window.__kk.st.me].tk`)).toBe(Math.min(tk0 + 1, 99));
    await expect(p.locator(".ntreat.got")).toHaveCount(2);
    await expect(p.locator(".ntreat.ready")).toHaveCount(0); // 75%는 아직
    await shot(p, "7-누리간식");
  });

  test("🏝️ 섬 지역을 처음 누르면 섬 이야기 → 탐험 시작 → 지역 안내", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "섬이야기");
    await p.evaluate(() => { (window as any).__kkFx = 1; });
    await toMap(p); await p.locator(".reg[data-act=reg]").first().click();
    await expect(p.locator("#csm")).toBeVisible();
    await expect(p.locator("#csm .cslines p")).toHaveCount(3);
    await expect(p.locator("#csm .csart img").first()).toBeVisible(); // 섬 그림(webp)
    await p.waitForTimeout(2600);
    await shot(p, "8-섬이야기");
    await p.locator("[data-act=csGo]").click();
    await expect(p.locator("#regm")).toBeVisible();
    await p.locator("[data-act=regX]").first().click().catch(() => {});
    await toMap(p); await p.locator(".reg[data-act=reg]").first().click();
    await expect(p.locator("#csm")).toHaveCount(0);
  });

  test("🧠 푼 문제가 기술별로 쌓이고 부모님 리포트에 잘하는 것 · 함께 연습할 것으로 나와요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "숙달");
    await p.evaluate(() => { const k = (window as any).__kk; localStorage.setItem("kk-sk-" + k.st.me, JSON.stringify({ madd: [9, 10, "1111111111"], hjong: [1, 6, "000100"], ephon: [2, 3, "110"] })); });
    await parentPass(p);
    await p.locator("[data-act=settings]").first().click();
    await p.locator("#acctm [data-act=acctStep][data-arg=menu]").click();
    await p.locator("#acctm [data-act=report]").click();
    await expect(p.locator("#repm .rgood")).toContainText("더하기");
    await expect(p.locator("#repm .rtips")).toContainText("받침");
    await shot(p, "9-숙달지도");
  });

  test("퀴즈 그림이 그림책 그림으로 나와요 · 머리줄 버튼이 잘리지 않아요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "그림통일");
    // 그림책 그림으로 바뀐 이모지 파일(🍎)
    const svg = await p.evaluate(() => fetch("emoji/1f34e.svg").then((r) => r.text()));
    expect(svg).toContain('viewBox="-4 -4 108 108"');
    await subj(p, "e", 2);
    await expect(p.locator(".card.play")).toBeVisible();
    // 영어 ⭕❌ + 한국어 도움 + 보기 듣기가 함께 있는 문제
    let shown = false;
    for (const t of ["lv:ewox"]) if (!shown) shown = await p.evaluate((t) => (window as any).__kk.demoLv("e", 2, t), t);
    expect(shown).toBe(true);
    await expect(p.locator(".qhead .kohelp")).toBeVisible();
    const head = p.locator(".qhead");
    await expect(head).toBeVisible();
    const over = await head.evaluate((h) => [...h.children].some((c) => { const r = c.getBoundingClientRect(), hr = h.getBoundingClientRect(); return r.right > hr.right + 1 || r.left < hr.left - 1; }));
    expect(over).toBe(false);
    if (ti.project.name === "w360") await shot(p, "10-머리줄-360");
  });

  test("🔊 영어는 미리 만든 녹음으로 읽어요(녹음이 없으면 기기 목소리)", async ({ page: p }) => {
    await p.addInitScript(() => {
      localStorage.setItem("kk-vo", "1");
      (window as any).__played = [];
      HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
        (window as any).__played.push(this.src);
        setTimeout(() => this.dispatchEvent(new Event("ended")), 300);
        return Promise.resolve();
      };
    });
    await p.goto(LOCAL);
    await enter(p, "녹음목소리");
    const idx = await p.evaluate(() => fetch("voice/index.json").then((r) => r.json()));
    expect(idx.length).toBeGreaterThan(1000);
    const mp = await p.evaluate((h) => fetch(`voice/${h}.mp3`).then((r) => [r.status, r.headers.get("content-type")]), idx[0]);
    expect(mp[0]).toBe(200);
    await p.waitForTimeout(1800);
    await subj(p, "e", 1);
    await expect(p.locator(".card.play")).toBeVisible();
    await p.locator(".qhead .spk").click();
    await expect.poll(() => p.evaluate(() => (window as any).__played as string[]), { timeout: 8000 }).toContainEqual(expect.stringMatching(/voice\/[0-9a-f]{8}\.mp3$/));
  });
});

test.describe("26단계: 명작·옛이야기 · 소리와 낱말 맞추기", () => {
  test("📖 신데렐라: 쪽마다 장면이 바뀌고, 영어 녹음은 낱말 시간표를 따라 빛나요", async ({ page: p }) => {
    await p.addInitScript(() => localStorage.setItem("kk-vo", "1")); // 자동 시험에서도 녹음 목소리
    await p.goto(LOCAL);
    await enter(p, "명작");
    await p.locator("[data-act=stories]").click();
    await expect(p.locator("#storym .shelfh")).toHaveText([/푸언니 이야기/, /세계 명작/, /전래동화/]);
    await openBook(p, "cinderella");
    const scene = () => p.locator(".sart > svg").getAttribute("aria-label");
    expect(await scene()).toBe("청소하는 신데렐라");
    await p.locator('[data-s="lang:en"]').click();
    await p.locator('[data-s="read:en"]').click();
    // 녹음 재생 위치를 따라 낱말이 차례로 빛나요(끝나면 모두 읽음 표시)
    const seen = new Set<number>();
    for (let i = 0; i < 40 && seen.size < 4; i++) {
      seen.add(await p.evaluate(() => [...document.querySelectorAll("#stextEn .rw")].findIndex((x) => x.classList.contains("on"))));
      await p.waitForTimeout(150);
    }
    expect([...seen].filter((i) => i >= 0).length).toBeGreaterThanOrEqual(3);
    await nextPic(p, 2);
    expect(await scene()).toBe("성에서 온 초대장"); // 27단계: 쪽마다 장면이 한 장씩
    await nextPic(p, 3);
    expect(await scene()).toBe("요정 할머니의 마법");
    await expect(p.locator(".spop svg")).toHaveAttribute("aria-label", "호박 마차");
    await nextPic(p, 6);
    expect(await scene()).toBe("오래오래 행복하게");
    await toQuiz(p);
    await expect(p.locator(".squiz")).toBeVisible();
    await p.locator('[data-s="qread"]').waitFor();
    await noHorizontalOverflow(p);
  });
});

test.describe("27단계: 명작 한국어 낭독 녹음", () => {
  test("🔊 한국어도 녹음으로 끝까지 이어서 읽고, 낱말이 차례로 빛나요", async ({ page: p }) => {
    test.setTimeout(150_000); // 31단계: 쪽 글이 길어졌어요
    await p.addInitScript(() => {
      localStorage.setItem("kk-vo", "1");
      const w = window as any; w.__played = [];
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) { w.__played.push(this.src); return play.call(this); };
    });
    await p.goto(LOCAL);
    await enter(p, "낭독");
    await p.locator("[data-act=stories]").click();
    await openBook(p, "sunmoon"); // 한국어+English(처음 설정)
    await expect.poll(() => p.evaluate(() => (window as any).__played as string[]), { timeout: 8000 }).toContainEqual(expect.stringMatching(/voice\/ko\/[0-9a-f]{8}\.mp3$/));
    const seen = new Set<number>();
    for (let i = 0; i < 60 && seen.size < 5; i++) {
      seen.add(await p.evaluate(() => [...document.querySelectorAll("#stext .rw")].findIndex((x) => x.classList.contains("on"))));
      await p.waitForTimeout(150);
    }
    expect([...seen].filter((i) => i >= 0).length).toBeGreaterThanOrEqual(4);
    // 끝까지 읽으면 모든 낱말이 '읽음'이 돼요(중간에 끊기지 않아요)
    await expect.poll(() => p.evaluate(() => [...document.querySelectorAll("#stext .rw")].every((x) => x.classList.contains("rd"))), { timeout: 60000 }).toBe(true);
    // 28단계: 한국어가 끝나면 멈추지 않고 영어 녹음으로 이어서 읽어요(오디오 하나를 다시 써요)
    await expect.poll(() => p.evaluate(() => (window as any).__played as string[]), { timeout: 8000 }).toContainEqual(expect.stringMatching(/voice\/[0-9a-f]{8}\.mp3$/));
    await expect.poll(() => p.evaluate(() => [...document.querySelectorAll("#stextEn .rw")].every((x) => x.classList.contains("rd"))), { timeout: 60000 }).toBe(true);
    // 다음 쪽도 처음부터 이어서
    await p.locator('[data-s="next"]').click();
    await expect.poll(() => p.evaluate(() => (window as any).__played.filter((u: string) => /voice\/ko\//.test(u)).length), { timeout: 8000 }).toBeGreaterThanOrEqual(2);
  });
});
