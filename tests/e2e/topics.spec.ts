import { test, expect } from "@playwright/test";
import { LOCAL, enter, toTopics, noHorizontalOverflow } from "./helpers";
const shot = (p: any, n: string) => p.screenshot({ path: `shots/topics/${n}.png` });

test.describe("🌈 주제: 사진 카드(위인 · 꽃과 식물 · 동물 · 유명한 곳)", () => {
  test("위인 카드와 퀴즈는 모두 녹음으로 읽어 줘요(소개 · 한 일 · 진짜 사진 · 질문 · 보기 · 끝)", async ({ page: p }) => {
    test.setTimeout(60_000);
    // 소리를 바로 끝난 것으로 쳐서 무엇을 차례로 읽는지 봐요
    await p.addInitScript(() => {
      localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-wa", "0");
      const w = window as any; w.__v = []; w.__tts = [];
      HTMLMediaElement.prototype.play = function () { const s = (this as HTMLMediaElement).src; if (/voice\//.test(s)) w.__v.push(s.split("/").pop()); setTimeout(() => this.dispatchEvent(new Event("ended")), 60); return Promise.resolve(); };
      if (w.speechSynthesis) w.speechSynthesis.speak = (u: any) => { w.__tts.push(u.text); setTimeout(() => u.onend?.({}), 30); };
    });
    const { PERSON } = await import("../../src/data/people"); const { voiceHash } = await import("../../src/core/speech");
    const { introSay, objSay, doneSay } = await import("../../src/ui/topicCards");
    const P = PERSON.sejong, heard = () => p.evaluate(() => (window as any).__v as string[]), file = (t: string) => voiceHash(t) + ".mp3";
    await p.goto(LOCAL); await enter(p, "듣는이"); await toTopics(p);
    await p.locator("[data-act=topic][data-arg=great]").click(); await p.locator('[data-tc="open:sejong"]').click();
    for (const t of [introSay(P), ...P.did, objSay(P)]) await expect.poll(heard, { message: t }).toContain(file(t));
    await p.locator('[data-tc="quiz"]').click();
    for (const q of P.quiz) {
      for (const t of [q[0], q[1], ...q[2].split("|")]) await expect.poll(heard, { message: t }).toContain(file(t));
      await p.locator(".tcopts .opt", { hasText: q[1] }).click(); await p.locator('[data-tc="next"]').click();
    }
    await expect.poll(heard).toContain(file(doneSay(P)));
    expect(await p.evaluate(() => (window as any).__tts)).toEqual([]); // 기기 목소리는 쓰지 않아요
  });
  test("👉 장면 넘기기: 화살표 · 옆으로 밀기 · 번호로 이야기를 골라 들어요", async ({ page: p }) => {
    // 소리가 끝나지 않게 해서 저절로 넘어가지 않게 해요
    await p.addInitScript(() => { localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-wa", "0"); HTMLMediaElement.prototype.play = () => Promise.resolve(); });
    const { PERSON } = await import("../../src/data/people"); const D = PERSON.gwan.did, say = p.locator("#tcsay"), n = p.locator("#tccut");
    const drag = async (dx: number) => { const b = (await p.locator(".tcset").boundingBox())!, x = b.x + b.width / 2, y = b.y + b.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx, y + 4, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(300); };
    await p.goto(LOCAL); await enter(p, "넘기는이"); await toTopics(p); await p.locator("[data-act=topic][data-arg=great]").click(); await p.locator('[data-tc="open:gwan"]').click();
    await expect(n).toContainText("눌러서 골라"); await expect(p.locator(".tcnav.l")).toBeHidden(); await expect(p.locator(".tchand")).toHaveCount(1);
    await p.locator(".tcnav.r").click({ force: true }); await expect(say).toHaveText(D[0]); await expect(n).toHaveText("이야기 1 / 8"); await expect(p.locator(".tchand")).toHaveCount(0);
    await drag(-120); await expect(say).toHaveText(D[1]); await expect(p.locator(".tcnav.l")).toBeVisible();
    await drag(120); await expect(say).toHaveText(D[0]);
    await drag(20); await expect(say).toHaveText(D[0]); // 살짝 움직인 것은 넘기지 않아요
    await p.locator(".tcdid li").last().click(); await expect(say).toHaveText(D[7]); await expect(p.locator(".tcnav.r")).toBeHidden(); await expect(n).toHaveText("이야기 8 / 8");
    await expect(p.locator('[data-tc="step:1"]')).toContainText("다음 카드"); await noHorizontalOverflow(p);
  });
  test("🎭 짝꿍: 코로 대신 주제마다 어울리는 친구가 나오고, 말하기 시작할 때 흐려지지 않아요", async ({ page: p }) => {
    await p.addInitScript(() => { localStorage.setItem("kk-vo", "1"); localStorage.setItem("kk-wa", "0"); (window as any).ends = []; HTMLMediaElement.prototype.play = function () { (window as any).ends.push(() => this.dispatchEvent(new Event("ended"))); return Promise.resolve(); }; });
    await p.goto(LOCAL); await enter(p, "짝꿍이"); await toTopics(p); await p.locator("[data-act=topic][data-arg=great]").click(); await p.locator('[data-tc="open:gwan"]').click();
    const c = p.locator("[data-pal]"); await expect(c).toHaveAttribute("src", /museum\/tiger/); await p.waitForTimeout(900);
    await expect.poll(async () => { await p.evaluate(() => (window as any).ends.pop()?.()); return c.evaluate((e) => e.classList.contains("talk")); }).toBe(true);
    expect(Number(await c.evaluate((e) => getComputedStyle(e).opacity))).toBe(1); // 등장 움직임이 다시 돌면 0부터 시작해요
    await expect(p.locator('img[src*="art/koro"]:visible')).toHaveCount(0);
  });
  test("🔍 진짜 사진을 누르면 크게 보이고, 한 번 더 누르면 두 배, ✕나 바깥을 누르면 카드로 돌아와요", async ({ page: p }) => {
    await p.goto(LOCAL); await enter(p, "사진이"); await toTopics(p); await p.locator("[data-act=topic][data-arg=great]").click(); await p.locator('[data-tc="open:gwan"]').click();
    await p.locator(".tcobj").click(); const z = p.locator(".tczoom img[data-tc]"); await expect(z).toBeVisible();
    expect(await z.evaluate((x: HTMLImageElement) => x.decode().then(() => x.naturalWidth))).toBeGreaterThan(480);
    const w = (await z.boundingBox())!.width; await z.click(); expect((await z.boundingBox())!.width).toBeGreaterThan(w * 1.5);
    await p.locator(".tczx").click(); await expect(z).toHaveCount(0); await expect(p.locator(".tcpic.big")).toBeVisible();
    await p.locator(".tcobj").click(); await p.locator(".tczs").click({ position: { x: 8, y: 8 } }); await expect(z).toHaveCount(0); await expect(p.locator("#tccut")).toBeVisible(); await noHorizontalOverflow(p);
  });
  test("주제를 빨리 바꿔도 앞 카드 이야기가 새 카드에서 이어지지 않아요", async ({ page: p }) => {
    await p.addInitScript(() => { (window as any).ends = []; HTMLMediaElement.prototype.play = function () { (window as any).ends.push(() => this.dispatchEvent(new Event("ended"))); return Promise.resolve(); }; });
    await p.goto(LOCAL); await enter(p, "빨리빨리"); await toTopics(p);
    await p.locator("[data-act=topic][data-arg=world]").click(); await p.locator('[data-tc="open:fr"]').click(); await p.waitForTimeout(500); await p.locator("#tcm .mx").click(); await p.locator("#tcm .mx").click();
    await p.locator("[data-act=topic][data-arg=shop]").click(); await p.locator('[data-tc="open:1000"]').click();
    for (let i = 0; i < 12; i++) { await p.evaluate(() => (window as any).ends.splice(0).forEach((f: () => void) => f())); await p.waitForTimeout(150); expect(await p.locator("#tcsay").textContent()).not.toMatch(/프랑스|파리|바게트|국기/); }
  });
  test("🔍 주제마다 액자 속 사진도 누르면 크게 보여요 · 옆으로 밀 때는 커지지 않아요", async ({ page: p }) => {
    await p.goto(LOCAL); await enter(p, "크게보기"); await toTopics(p); const z = p.locator(".tczoom img[data-tc]");
    for (const [t, k, tab] of [["great", "keller"], ["world", "fr"], ["spot", "seokgul"], ["ani", "horse"], ["ani", "dolph", "sea"], ["flower", "rose"], ["shop", "1000"]] as string[][]) {
      const topic = p.locator(`[data-act=topic][data-arg=${t}]`); if (!(await topic.count())) throw new Error("주제 없음 " + t);
      await topic.click(); if (tab) await p.locator(`[data-tc="tab:${tab}"]`).click(); if (k === "keller") await p.locator('[data-tc="tab:w"]').click();
      await p.locator(`[data-tc="open:${k}"]`).click(); await p.waitForTimeout(700);
      const f = p.locator("#tcfr"), w = (await f.boundingBox())!.width;
      await f.click({ position: { x: w / 2, y: 60 } }); await expect(z, t).toBeVisible(); expect((await z.boundingBox())!.width, t).toBeGreaterThan(w);
      await expect(p.locator(".tczoom p"), t).not.toHaveText(/^\s*🔍/); await noHorizontalOverflow(p);
      await p.locator(".tczx").click(); await expect(z).toHaveCount(0);
      await p.locator(".tczb").click(); await expect(z).toBeVisible(); await p.locator(".tczx").click();
      if (t === "ani" && !tab) { const b = (await f.boundingBox())!; await p.mouse.move(b.x + b.width * 0.8, b.y + 60); await p.mouse.down(); await p.mouse.move(b.x + 20, b.y + 60, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(400); await expect(z).toHaveCount(0); }
      await p.locator("#tcm .mx").click(); if (await p.locator("#tcm .mx").count()) await p.locator("#tcm .mx").click();
    }
  });
  test("위인: 사진 → 한 일 → 퀴즈 3문제 → ⭐", async ({ page: p }, ti) => {
    await p.goto(LOCAL); await enter(p, "위인왕"); await toTopics(p);
    const s = ti.project.name === "w390";
    await noHorizontalOverflow(p); if (s) await shot(p, "1-주제");
    await p.locator("[data-act=topic][data-arg=great]").click();
    await expect(p.locator("#tcm .tcc")).toHaveCount(33); if (s) { await p.waitForTimeout(500); await shot(p, "2-위인목록"); }
    // 사진이 없는 옛 위인: 상상 그림 + 진짜 유물 사진
    await p.locator('[data-tc="open:sejong"]').click(); await expect(p.locator(".tccap")).toContainText("상상해서 그린"); await expect(p.locator(".tcobj")).toContainText("훈민정음");
    for (const e of await p.locator("#tcm .tcpic").all()) expect(await e.evaluate((x: HTMLImageElement) => { x.loading = "eager"; return x.decode().then(() => x.naturalWidth); })).toBeGreaterThan(400);
    await noHorizontalOverflow(p); if (s) await shot(p, "3-세종"); await p.locator('[data-tc="list"]').click();
    await p.locator('[data-tc="tab:w"]').click(); await expect(p.locator("#tcm .tcc")).toHaveCount(31);
    await p.locator('[data-tc="open:keller"]').click();
    await expect(p.locator(".tcdid li")).toHaveCount((await import("../../src/data/people")).PERSON.keller.did.length);
    expect(await p.locator("#tcm .tcpic.big").evaluate((e: HTMLImageElement) => e.decode().then(() => e.naturalWidth))).toBe(480);
    if (s) await shot(p, "3-위인");
    await p.locator('[data-tc="quiz"]').click();
    for (const a of ["설리번 선생님", "손바닥", "책을 쓰고 사람들을 도왔어요"]) {
      if (a === "손바닥") { await p.locator(".tcopts .opt", { hasText: "하늘" }).click(); await expect(p.locator(".tcopts .opt.wrong")).toHaveCount(1); if (s) await shot(p, "4-위인퀴즈"); }
      await p.locator(".tcopts .opt", { hasText: a }).click();
      await expect(p.locator(".tcopts .opt.right")).toHaveCount(1);
      await p.locator('[data-tc="next"]').click();
    }
    await expect(p.locator("#tcm h2")).toContainText("이야기 끝");
    await p.locator('[data-tc="list"]').click(); await expect(p.locator(".tcstar")).toHaveCount(1);
    await p.locator('#tcm [data-tc="go"]').click(); await expect(p.locator("#tcm")).toHaveCount(0);
    await expect(p.locator(".psubj")).toContainText("위인");
  });
  for (const [g, n, first, types] of [["ani", 40, "dog", ["t:zname", "t:zpick", "t:zlook", "t:ztile", "t:zmatch", "t:zborn", "t:zeat"]], ["flower", 24, "mugung", ["t:fname", "t:fpick", "t:flook", "t:ftile", "t:fmatch"]], ["spot", 36, "gbg", ["t:pname", "t:pwhere", "t:ptell", "t:pask", "t:ppick", "t:pmatch", "t:psort"]], ["great", 33, "yu", ["t:gface", "t:gwho", "t:gdo", "t:gask", "t:gmatch"]]] as const) {
    test(`${g}: 사진첩 → 크게 보기 → 문제 종류마다 화면이 잘 보여요`, async ({ page: p }, ti) => {
      await p.goto(LOCAL); await enter(p, "사진왕"); await toTopics(p);
      const s = ti.project.name === "w390";
      await p.locator(`[data-act=topic][data-arg=${g}]`).click();
      await expect(p.locator("#tcm .tcc")).toHaveCount(n);
      if (s) { await p.waitForTimeout(600); await shot(p, `5-${g}-목록`); }
      await p.locator(`[data-tc="open:${first}"]`).click(); await expect(p.locator("#tcm .tcpic.big")).toBeVisible();
      if (s) await shot(p, `6-${g}-카드`);
      await p.locator('[data-tc="list"]').click(); await p.locator('#tcm [data-tc="go"]').click();
      await expect(p.locator(".psubj")).toBeVisible();
      for (const t of types) {
        expect(await p.evaluate(([k, t]) => (window as any).__kk.demoTheme(k, t), [g, t]), t).toBe(true);
        await expect(p.locator(".card.play")).toBeVisible(); await noHorizontalOverflow(p);
        if (s) { await p.waitForTimeout(400); await shot(p, `7-${t.slice(2)}`); }
      }
    });
  }
  test("✕ 는 늘 바로 앞 화면으로: 퀴즈 → 이야기 → 목록(보던 자리) → 주제 고르기, 문제 풀다 그만두면 보던 탭으로", async ({ page: p }) => {
    await p.goto(LOCAL); await enter(p, "돌아가기"); await toTopics(p); const x = p.locator('#tcm [data-tc="x"]'), top = () => p.locator("#tcm").evaluate((e) => e.scrollTop);
    await p.locator("[data-act=topic][data-arg=great]").click(); await p.locator('[data-tc="tab:w"]').click(); await p.locator('[data-tc="open:keller"]').click();
    await p.locator('[data-tc="quiz"]').click(); await expect(p.locator(".tcopts")).toBeVisible();
    await x.click(); await expect(p.locator(".tcdid")).toBeVisible();
    await x.click(); await expect(p.locator("#tcm .tcgrid").first()).toBeVisible(); await expect(p.locator('[data-tc="tab:w"]')).toHaveClass(/on/);
    await x.click(); await expect(p.locator("#tcm")).toHaveCount(0); await expect(p.locator(".topics")).toBeVisible();
    // 유명한 곳: 아래쪽 카드를 보고 돌아오면 보던 자리
    await p.locator("[data-act=topic][data-arg=spot]").click(); const last = p.locator("#tcm .tcc").last(); await last.scrollIntoViewIfNeeded(); const y = await top(); expect(y).toBeGreaterThan(300);
    await last.click(); await expect(p.locator("#tcm .tcdid li")).toHaveCount(4); await x.click(); await expect.poll(top).toBeGreaterThan(300);
    // 주제 퀴즈를 그만두면 보던 탭의 카드로
    await p.locator('[data-tc="tab:w"]').click(); await p.locator('#tcm [data-tc="go"]').click(); await expect(p.locator(".psubj")).toBeVisible();
    await p.locator('[data-act="quit"]').first().click(); await expect(p.locator('[data-tc="tab:w"]')).toHaveClass(/on/); await x.click(); await expect(p.locator(".topics")).toBeVisible();
  });
  test("주제 이름과 꼬리표는 한 줄이에요(두 줄로 꺾이지 않아요)", async ({ page: p }) => {
    await p.goto(LOCAL); await enter(p, "한줄이"); await toTopics(p); await noHorizontalOverflow(p);
    for (const b of await p.locator(".tpb b, .tpb .lvtag").all()) expect(await b.evaluate((e) => { const c = e.getBoundingClientRect(), q = e.closest("button")!.getBoundingClientRect(); return c.height < parseFloat(getComputedStyle(e).fontSize) * 1.9 && c.right <= q.right - 4 && e.scrollWidth <= e.clientWidth + 1; }), await b.innerText()).toBe(true);
  });
  // 나라 · 유명한 곳도 위인처럼: 이야기 → 카드 퀴즈 → ⭐, 나라에서 유명한 곳으로 갔다가 돌아오기
  test("나라 카드: 사진 3장 · 이야기 → 카드 퀴즈 → ⭐, 그 나라의 유명한 곳도 가 봐요", async ({ page: p }, ti) => {
    await p.goto(LOCAL); await enter(p, "여행왕"); await toTopics(p); const s = ti.project.name === "w390";
    const { cardQuiz } = await import("../../src/ui/topicCards"); const solve = async (k: "world" | "spot", id: string) => {
      await p.locator('#tcm [data-tc="quiz"]').click();
      const Q = cardQuiz(k, id); for (const q of Q) { await expect(p.locator(".tcq")).toContainText(q[0]); await noHorizontalOverflow(p); if (s) await shot(p, `10-${id}-${Q.indexOf(q)}`); await p.locator(".tcopts .opt").getByText(q[1], { exact: true }).click(); await p.locator('[data-tc="next"]').click(); }
      await expect(p.locator("#tcm h2")).toContainText("이야기 끝"); await expect(p.locator(".tcgain")).toContainText("+10P"); if (s) await shot(p, `10-${id}-끝`);
    };
    await p.locator("[data-act=topic][data-arg=world]").click(); await expect(p.locator(".tcprog")).toContainText("0 / 31");
    await p.locator('[data-tc="open:fr"]').click(); await expect(p.locator(".tcpics img")).toHaveCount(3); await expect(p.locator(".tcdid li")).toHaveCount(11);
    for (const e of await p.locator(".tcpics img").all()) expect(await e.evaluate((x: HTMLImageElement) => { x.loading = "eager"; return x.decode().then(() => x.naturalWidth); })).toBe(480);
    await noHorizontalOverflow(p); if (s) await p.locator("#tcm .mbox").screenshot({ path: "shots/topics/10-fr.png" });
    await p.locator('[data-tc="visit:eiffel"]').click(); await expect(p.locator("#tcm h2")).toContainText("에펠탑"); await expect(p.locator(".tcdid li")).toHaveCount(4); if (s) await p.locator("#tcm .mbox").screenshot({ path: "shots/topics/10-eiffel.png" });
    await solve("spot", "eiffel"); await p.locator('[data-tc="back"]').click(); await expect(p.locator("#tcm h2")).toContainText("프랑스");
    await solve("world", "fr"); await p.locator('[data-tc="list"]').click(); await expect(p.locator(".tcstar")).toHaveCount(1); await expect(p.locator(".tcprog")).toContainText("1 / 31"); if (s) await shot(p, "10-목록");
    await p.locator('[data-tc="x"]').click(); await p.locator("[data-act=topic][data-arg=spot]").click(); await expect(p.locator(".tcprog")).toContainText("1 / 77");
  });
  // 🌏 세계 여행 · 💰 돈 세기: 탭마다 카드 → 그 묶음 퀴즈
  const TABQ: [string, string, string, string[]][] = [
    ["ani", "sea", "수중동물", ["t:oname", "t:opick", "t:olook", "t:otile", "t:omatch", "t:obreath", "t:okind"]], ["ani", "pet", "개와 고양이", ["t:bname", "t:bpick", "t:blook", "t:btile", "t:bmatch"]], ["ani", "din", "공룡", ["t:dname", "t:dpick", "t:dlook", "t:dtile", "t:dmatch"]],
    ["flower", "pla", "식물 이름", ["t:lname", "t:lpick", "t:llook", "t:ltile", "t:lmatch"]],
    ["world", "all", "나라 특징", ["t:wpic", "t:wfeat", "t:wmatch", "t:wcap", "t:wwow", "t:wask"]], ["world", "flag", "국기", ["t:wflag", "t:wfpick", "t:wflook", "t:wfmatch"]], ["world", "hello", "인사말", ["t:whello", "t:whwho", "t:whmatch"]],
    ["world", "weather", "날씨", ["t:wwea", "t:wwwho", "t:wwsort"]], ["world", "money", "돈", ["t:wmon", "t:wmwho", "t:wmmatch"]],
    ["shop", "coin", "동전과 지폐", ["t:mwhat", "t:mcount", "t:mbig", "t:mswap", "t:mwho", "t:msort"]], ["shop", "mart", "마트 장보기", ["t:mprice", "t:mhigh", "t:mcan", "t:mexact", "t:msum", "t:mchange"]], ["shop", "slip", "영수증", ["t:rsum", "t:rchange", "t:rmany", "t:rnot", "t:rday", "t:rwhy"]]
  ];
  for (const [g, tab, name, types] of TABQ) {
    test(`${g} · ${name}: 정보 카드 → 그 묶음 퀴즈, 화면이 잘 보여요`, async ({ page: p }, ti) => {
      await p.goto(LOCAL); await enter(p, "여행자"); await toTopics(p); const s = ti.project.name === "w390";
      await p.locator(`[data-act=topic][data-arg=${g}]`).click(); await p.locator(`[data-tc="tab:${tab}"]`).click();
      await expect(p.locator(".tctabs .on")).toHaveCount(1); await noHorizontalOverflow(p);
      if (s) { await p.waitForTimeout(500); await shot(p, `8-${g}-${tab}`); }
      const card = p.locator('#tcm [data-tc^="open:"]').first();
      if (await card.count()) { await card.click(); await expect(p.locator("#tcm .tcrow")).toBeVisible(); await noHorizontalOverflow(p); if (s) { await p.waitForTimeout(300); await shot(p, `8-${g}-${tab}-카드`); } await p.locator('[data-tc="list"]').click(); }
      if (tab === "slip") { await p.locator('.tcslip [data-r="change"]').click(); await expect(p.locator("#tcslipt")).toContainText("돌려받은"); }
      await p.locator('#tcm [data-tc="go"]').click(); await expect(p.locator(".psubj")).toContainText(name);
      for (const t of types) {
        expect(await p.evaluate(([k, t]) => (window as any).__kk.demoTheme(k, t), [`${g}-${tab}`, t]), t).toBe(true);
        await expect(p.locator(".card.play")).toBeVisible(); await noHorizontalOverflow(p);
        for (const e of await p.locator(".card.play img").all()) expect(await e.evaluate((x: HTMLImageElement) => x.decode().then(() => x.naturalWidth > 0, () => false)), t).toBe(true);
        if (s) { await p.waitForTimeout(300); await shot(p, `9-${t.slice(2)}`); }
      }
    });
  }
});
