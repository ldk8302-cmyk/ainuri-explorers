import { test, expect, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { closeStamp, enter, goHome, info, LOCAL, noHorizontalOverflow, playStage } from "./helpers";

/** 단계 중간에 홈으로(새로 열기) */
async function leave(p: Page) {
  await p.goto(LOCAL);
  await closeStamp(p);
  await expect(p.locator(".hero")).toBeVisible();
}

const DIR = "shots/phase5";
mkdirSync(DIR, { recursive: true });
const shot = async (p: Page, name: string, full = false) => {
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${DIR}/${name}.png`, fullPage: full });
};

test.describe("5단계: 종합 퀴즈 · 친구·캐릭터 문제", () => {
  test("친구·캐릭터 문제가 잘 보이고 풀려요(좁은 화면)", async ({ page: p }, ti) => {
    test.setTimeout(300_000);
    await p.goto(LOCAL);
    await enter(p, "캐릭터왕");
    const LIST: [string, number, string, string][] = [
      ["h", 3, "k:dname", "공룡이름"], ["h", 2, "k:vname", "탈것이름"], ["h", 1, "k:first", "친구이름-첫글자"], ["h", 3, "k:ping", "티니핑-빈칸"],
      ["m", 2, "k:dino+", "공룡-덧셈"], ["m", 3, "k:line", "줄서기"], ["m", 4, "k:ping−", "티니핑-뺄셈"], ["m", 4, "k:wheel", "바퀴"],
      ["e", 2, "k:eword", "영어-캐릭터"], ["s", 3, "k:dclue", "공룡-특징"], ["s", 2, "k:deat", "공룡-먹이"], ["s", 3, "k:job", "탈것-하는일"],
      ["a", 2, "k:story", "공주-이야기"], ["a", 2, "k:sound", "탈것-소리"]
    ];
    let cur = "";
    for (const [s, d, t, name] of LIST) {
      if (s !== cur) {
        if (cur) await leave(p);
        await p.locator(`[data-act=start][data-arg=${s}]`).click();
        await expect(p.locator(".qtext")).toBeVisible();
        cur = s;
      }
      expect(await p.evaluate(([s, d, t]) => (window as any).__kk.demoFun(s, d, t), [s, d, t] as const)).toBe(true);
      await expect(p.locator(".opt").first()).toBeVisible();
      await noHorizontalOverflow(p);
      // 보기는 화면 안에 다 들어가요
      const fit = await p.evaluate(() => [...document.querySelectorAll(".opt")].every((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 0.5; }));
      expect(fit, name).toBe(true);
      if (ti.project.name === "w360") { await p.waitForTimeout(1200); await shot(p, "5-" + name); } // 앞 문제의 ‘정답!’ 효과가 사라진 뒤
      // 한 번 틀리고, 다시 맞혀요
      const q = (await info(p))!;
      if (q.n > 2) { await p.locator(`[data-act=pick][data-arg="${(q.k + 1) % q.n}"]`).click(); await expect(p.locator(".opt.wrong")).toHaveCount(1); }
      await p.locator(`[data-act=pick][data-arg="${q.k}"]`).click();
      await expect(p.locator(".opt.right")).toHaveCount(1);
    }
  });

  test("공룡·탈것 학습지형 문제(줄 긋기·분류)도 풀 수 있어요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "공룡분류");
    for (const [s, d, t, name] of [["h", 4, "h:dino", "공룡-줄긋기"], ["s", 4, "s:deat", "공룡-분류"], ["s", 2, "s:veh", "탈것-분류"]] as const) {
      await p.locator(`[data-act=start][data-arg=${s}]`).click();
      await expect(p.locator(".qtext")).toBeVisible();
      expect(await p.evaluate(([s, d, t]) => (window as any).__kk.demoIx(s, d, t), [s, d, t] as const)).toBe(true);
      await noHorizontalOverflow(p);
      if (ti.project.name === "w360") await shot(p, "5-" + name);
      const x = (await info(p))!.x;
      if (t === "h:dino") for (let i = 0; i < x.L.length; i++) { await p.locator(`[data-act=ix][data-arg="L:${i}"]`).click(); await p.locator(`[data-act=ix][data-arg="R:${x.m[i]}"]`).click(); }
      else for (let i = 0; i < x.items.length; i++) { await p.locator(`[data-act=ix][data-arg="s:${i}"]`).click(); await p.locator(`[data-arg="b:${x.items[i][1]}"]`).click(); }
      await expect.poll(() => p.evaluate(() => (window as any).__kk.play.currentStage().ix.solved)).toBe(true);
      await leave(p);
    }
  });

  test("탐험 지도: 어느 지역이든 다섯 과목 종합 퀴즈 + 친구·캐릭터 문제", async ({ page: p }, ti) => {
    test.setTimeout(600_000);
    await p.goto(LOCAL);
    await enter(p, "종합왕");
    await expect(p.locator("[data-act=adventure]")).toContainText("점 넘으면 통과");
    const subj = new Set<string>(), types: string[] = [];
    for (let k = 0; k < 2; k++) {
      await p.locator("[data-act=adventure]").click();
      await expect(p.locator(".qtext")).toBeVisible();
      if (k === 0 && ti.project.name === "w360") await shot(p, "5-종합퀴즈");
      const watch = setInterval(() => {
        p.evaluate(() => { const q = (window as any).__kk.play.currentStage()?.q; return q ? [q.s, q.t] : null; }).then((r) => { if (r) { subj.add(r[0]); types.push(r[1]); } }).catch(() => {});
      }, 300);
      await playStage(p, { wrong: 0 });
      clearInterval(watch);
      await goHome(p);
    }
    expect([...subj].sort()).toEqual(["a", "e", "h", "m", "s"]);
    expect(types.some((t) => t.startsWith("k:"))).toBe(true);
    const pg = await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].pg; });
    expect(pg).toBe(2);
  });
});

test.describe("5단계: 공룡 박사 · 탈것 박사", () => {
  for (const g of ["dino", "car"]) {
    test(`${g === "dino" ? "공룡" : "탈것"} 박사: 6문제 맞히면 스티커와 포인트`, async ({ page: p }, ti) => {
      await p.goto(LOCAL);
      await enter(p, g === "dino" ? "공룡박사" : "탈것박사");
      await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].tk = 3; k.st.P[k.st.me].pg = Math.max(k.st.P[k.st.me].pg || 0, 60); });
      await p.locator("[data-act=games]").first().click();
      await expect(p.locator(".gbtn")).toHaveCount(11);
      await p.locator(`[data-act=gstart][data-arg=${g}]`).click();
      await expect(p.locator(`.g-${g} .gpicbox`)).toBeVisible();
      await noHorizontalOverflow(p);
      const pt0 = await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].pt; });
      for (let r = 0; r < 6; r++) {
        const G = await p.evaluate(() => { const s = (window as any).__kk.games.gameState(); return { ans: s.rounds[s.r].n, opts: s.opts, who: s.who }; });
        expect(await p.evaluate(() => (window as any).__kk.friends())).toContain(G.who); // 우리 반 친구 이름(기본 명단 + 들어온 친구)
        await expect(p.locator(".gq")).toContainText(G.who);
        const k = G.opts.indexOf(G.ans);
        if (r === 0) {
          await p.locator(`[data-act=g][data-arg="q:${(k + 1) % 3}"]`).click();
          await expect(p.locator(".gopt.no")).toHaveCount(1); // 틀려도 다시 고를 수 있어요
          if (ti.project.name === "w390") await shot(p, `5-${g === "dino" ? "공룡박사" : "탈것박사"}`);
        }
        await p.locator(`[data-act=g][data-arg="q:${k}"]`).click();
        await expect(p.locator(".gopt.yes")).toHaveCount(1);
        if (r < 5) await expect(p.locator(".gslot.on")).toHaveCount(r + 1);
      }
      await expect(p.locator(".gwin")).toBeVisible({ timeout: 8000 });
      await expect(p.locator(".gwin")).toContainText("박사님");
      if (ti.project.name === "w390" && g === "dino") await shot(p, "5-박사-보상");
      const pt1 = await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].pt; });
      expect(pt1 - pt0).toBe(20);
    });
  }
});

test.describe("5단계: 순위에서 친구 캐릭터 보기", () => {
  test("친구를 누르면 꾸민 모습·입은 아이템·세트가 보여요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "구경꾼");
    // 꾸민 친구 두 명(서버에서 불러온 것처럼)
    await p.evaluate(() => {
      const k = (window as any).__kk;
      const me = k.st.P[k.st.me];
      const mk = (id: string, n: string, eq: Record<string, string>, extra: any = {}) => {
        const f = JSON.parse(JSON.stringify(me));
        Object.assign(f, { id, n, eq, own: Object.values(eq), stars: 12, xp: 300, done: 5, stk: ["a1", "a2"], ts: Date.now() }, extra);
        k.st.P[id] = f;
      };
      const set = k.art.SETS.find((s: any) => s.id === "princess");
      const eq: Record<string, string> = {};
      for (const id of set.items) eq[k.art.IT[id].slot] = id;
      mk("pfriend1", "지아", eq, { lg: "f" });
      mk("pfriend2", "도현", {});
      k.saveLocal();
    });
    await p.locator(".tabs [data-act=tab][data-arg=board]").click();
    await expect(p.locator(".fhint")).toBeVisible();
    await p.locator('.row[data-arg="pfriend1"]').click();
    const m = p.locator("#friendm");
    await expect(m).toBeVisible();
    await expect(m).toContainText("지아의 캐릭터");
    await expect(m).toContainText("공주 세트 완성");
    await expect(m.locator(".fit")).toHaveCount(4);
    await expect(m.locator(".stage svg").first()).toBeVisible();
    await noHorizontalOverflow(p);
    if (ti.project.name === "w390") await shot(p, "5-친구캐릭터");
    // 보기만 해요: 내 꾸미기는 그대로
    const mine = await p.evaluate(() => { const k = (window as any).__kk; return Object.keys(k.st.P[k.st.me].eq).length; });
    await m.locator("[data-act=friendX]").click();
    await expect(m).toHaveCount(0);
    await p.locator('.row[data-arg="pfriend2"]').click();
    await expect(p.locator("#friendm")).toContainText("아직 아이템을 입지 않았어요");
    await p.locator("#friendm [data-act=friendX]").click();
    expect(await p.evaluate(() => { const k = (window as any).__kk; return Object.keys(k.st.P[k.st.me].eq).length; })).toBe(mine);
    if (ti.project.name === "w390") await shot(p, "5-순위", true);
  });
});

test.describe("놀이 상자 조절: 한 번에 2번, 20분마다 1번씩 채워져요", () => {
  test("놀이 기회를 다 쓰면 잠기고, 시간이 지나면 다시 채워져요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "조절왕");
    await p.evaluate(() => { const k = (window as any).__kk; k.st.P[k.st.me].tk = 5; k.st.P[k.st.me].pg = Math.max(k.st.P[k.st.me].pg || 0, 60); k.render(); });
    await expect(p.locator(".treasure [data-act=games] small")).toHaveText(/기회\s*2\s*$/);
    for (const g of ["dino", "draw"]) {
      await p.locator("[data-act=games]").first().click();
      await p.locator(`[data-act=gstart][data-arg=${g}]`).click();
      await expect(p.locator(`.g-${g}`)).toBeVisible();
      await p.locator("[data-act=gquit]").first().click();
      await expect(p.locator(".hero")).toBeVisible();
    }
    // 티켓은 공룡 박사에만 1장 썼어요(그림 그리기는 티켓 없이, 기회만 1번)
    expect(await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].tk; })).toBe(4);
    await expect(p.locator(".treasure [data-act=games] small")).toHaveText(/기회\s*0\s*$/);
    await p.locator("[data-act=games]").first().click();
    await expect(p.locator(".restnote")).toContainText("분 뒤");
    await expect(p.locator(".gbtn.off")).toHaveCount(11);
    if (ti.project.name === "w390") await shot(p, "5-놀이기회-다씀", true);
    await p.locator("[data-act=gstart][data-arg=car]").click({ force: true });
    await expect(p.locator(".note", { hasText: "놀이 기회를 다 썼어요" })).toBeVisible();
    expect(await p.evaluate(() => (window as any).__kk.games.gameState())).toBeNull();
    // 공부 탐험 버튼으로 바로 공부하러 가요
    await expect(p.locator(".gmenu [data-act=adventure]")).toBeVisible();
    // 21분이 지난 것처럼: 기회 1번이 채워져요
    await p.evaluate(() => {
      const k = (window as any).__kk, key = "kk-play-" + k.st.me;
      const a = JSON.parse(localStorage.getItem(key) || "[]") as number[];
      localStorage.setItem(key, JSON.stringify([a[0] - 21 * 60_000, a[1]]));
    });
    await p.locator(".tabs [data-act=tab][data-arg=home]").click();
    await expect(p.locator(".treasure [data-act=games] small")).toHaveText(/기회\s*1\s*$/);
    await p.locator("[data-act=games]").first().click();
    await expect(p.locator(".pips i.on")).toHaveCount(1);
    await expect(p.locator(".gbtn.off")).toHaveCount(0);
    if (ti.project.name === "w390") await shot(p, "5-놀이기회-채워짐", true);
  });
});

test.describe("영어 기초 회화(상황별 묻고 답하기)", () => {
  test("말풍선 회화 문제와 학습지형 회화를 풀 수 있어요", async ({ page: p }, ti) => {
    await p.goto(LOCAL);
    await enter(p, "영어회화");
    await p.locator("[data-act=start][data-arg=e]").click();
    await expect(p.locator(".qtext")).toBeVisible();
    for (const [d, t, name] of [[1, "c:reply", "회화-대답"], [2, "c:feel", "회화-기분"], [1, "c:say", "회화-상황"], [1, "c:mean", "회화-교실영어"], [3, "c:like", "회화-좋아해"], [5, "c:doing", "회화-뭐해"]] as const) {
      expect(await p.evaluate(([d, t]) => (window as any).__kk.demo("e", d, t), [d, t] as const)).toBe(true);
      await noHorizontalOverflow(p);
      const fit = await p.evaluate(() => [...document.querySelectorAll(".opt, .tk-bub")].every((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 0.5; }));
      expect(fit, name).toBe(true);
      if (ti.project.name === "w360") { await p.waitForTimeout(1200); await shot(p, "5-" + name); }
      const q = (await info(p))!;
      await p.locator(`[data-act=pick][data-arg="${q.k}"]`).click();
      await expect(p.locator(".opt.right")).toHaveCount(1);
    }
    for (const [d, t, name] of [[4, "e:dlg", "회화-대화순서"], [3, "e:qa", "회화-질문대답"], [2, "e:hear", "회화-듣고장면"]] as const) {
      expect(await p.evaluate(([d, t]) => (window as any).__kk.demoIx("e", d, t), [d, t] as const)).toBe(true);
      await noHorizontalOverflow(p);
      if (ti.project.name === "w360") { await p.waitForTimeout(1200); await shot(p, "5-" + name); }
      const q = (await info(p))!;
      const x = q.x;
      if (t === "e:dlg") { const used = new Set<number>(); for (const v of x.need) { const k = (x.pool as string[]).findIndex((s, j) => s === v && !used.has(j)); used.add(k); await p.locator(`[data-act=ix][data-arg="t:${k}"]`).click(); } }
      else if (t === "e:qa") for (let i = 0; i < x.L.length; i++) { await p.locator(`[data-act=ix][data-arg="L:${i}"]`).click(); await p.locator(`[data-act=ix][data-arg="R:${x.m[i]}"]`).click(); }
      else await p.locator(`[data-act=pick][data-arg="${q.k}"]`).click();
      await expect.poll(() => p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return S.ix.solved || S.lock; })).toBe(true);
    }
  });
});
