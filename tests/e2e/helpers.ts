import { expect, type Page } from "@playwright/test";

export const LOCAL = process.env.E2E_URL || "http://localhost:4173/"; // 다른 빌드를 나란히 시험할 때만 주소를 바꿔요
export const SERVER = "http://localhost:4174/";

export async function enter(p: Page, name: string, g: "m" | "f" = "m") {
  await p.locator("#nm").fill(name);
  await p.locator(`[data-act=gender][data-arg=${g}]`).click();
  await p.locator("[data-act=enter]").click();
  await passPw(p);
  await expect(p.locator(".hero")).toBeVisible();
  await closeStamp(p);
}
/** 🔑 그림 비밀번호 화면이 나오면 테스트용 그림(🐶🐱🐰)으로 정하거나 확인해요 */
export const PW_TEST = [0, 1, 2];
export async function passPw(p: Page, picks = PW_TEST) {
  await expect(p.locator(".hero, #pwv").first()).toBeVisible();
  for (let k = 0; k < 2 && (await p.locator("#pwv").count()); k++) {
    for (const i of picks) await p.locator(`#pwv [data-act=pwPick][data-arg="${i}"]`).click();
    await expect(p.locator(".hero, #pwv[data-mode=again]").first()).toBeVisible();
  }
}
/** 하루 첫 입장 때 나오는 출석 도장 창 닫기 */
export async function closeStamp(p: Page) {
  const b = p.locator("[data-act=stampOk]");
  if (await b.count()) { await b.click(); await expect(b).toHaveCount(0); }
}

export interface QInfo { i: number; k: number; n: number; lock: boolean; key: string; f: string; x: any; fill: number[]; ok: number }
export const info = (p: Page) => p.evaluate((): QInfo | null => {
  const L = (window as any).__kk.lesson?.(), S = L || (window as any).__kk.play.currentStage(); // 단계별 수업의 연습도 같은 방법으로 풀어요
  if (!S || !S.q) return null;
  return { i: S.i ?? 0, k: S.q.opts.indexOf(S.q.ans), n: S.q.opts.length, lock: L ? L.ix.solved : S.lock, key: S.q.key, f: S.q.f || "mc", x: S.q.x || null, fill: S.ix.fill, ok: S.ok };
});
const IX = new Set(["trace", "match", "order", "tiles", "sort", "keypad", "findall", "speak", "dots", "paint", "play", "move", "code", "anim"]);
const tap = (p: Page, arg: string) => p.locator(`[data-act=ix][data-arg="${arg}"]`).first().click();

/** 따라 쓰기: 마우스로 안내선을 따라 그어요 */
export async function traceGlyph(p: Page, strokes: [number, number][][], jitter = 0) {
  const box = (await p.locator("#tpad").boundingBox())!;
  const vw = Number(await p.locator("#tpad").getAttribute("data-w")) || 108;
  const at = (x: number, y: number) => [box.x + ((x + 4) / vw) * box.width, box.y + ((y + 4) / 108) * box.height] as const;
  for (const s of strokes) {
    if (await p.evaluate(() => { const L = (window as any).__kk.lesson?.(), S = (window as any).__kk.play.currentStage(); return L ? L.ix.solved : !S || S.lock; })) return;
    const [x0, y0] = at(s[0][0], s[0][1]);
    await p.mouse.move(x0, y0); await p.mouse.down();
    for (let i = 1; i < s.length; i++) {
      const [x, y] = at(s[i][0] + (Math.random() - 0.5) * jitter, s[i][1] + (Math.random() - 0.5) * jitter);
      await p.mouse.move(x, y, { steps: 6 });
    }
    await p.mouse.up();
  }
}

/** 학습지형 문제 풀기(진짜로 눌러서) */
export async function solveIx(p: Page, q: QInfo, wrong: boolean) {
  const x = q.x;
  switch (q.f) {
    case "match":
      if (wrong) { await tap(p, "L:0"); await tap(p, `R:${(x.m[0] + 1) % x.m.length}`); }
      for (let i = 0; i < x.L.length; i++) { await tap(p, `L:${i}`); await tap(p, `R:${x.m[i]}`); }
      break;
    case "order": case "tiles": {
      const used = new Set<number>();
      for (const v of x.need) { const k = (x.pool as string[]).findIndex((t, j) => t === v && !used.has(j)); used.add(k); await tap(p, `t:${k}`); }
      break;
    }
    case "sort":
      if (wrong) { await tap(p, "s:0"); await p.locator(`[data-arg="b:${1 - x.items[0][1]}"]`).click(); }
      for (let i = 0; i < x.items.length; i++) { await tap(p, `s:${i}`); await p.locator(`[data-arg="b:${x.items[i][1]}"]`).click(); }
      break;
    case "keypad":
      if (wrong) { for (const c of String(x.n + 1)) await tap(p, `k:${c}`); await tap(p, "k:ok"); }
      for (const c of String(x.n)) await tap(p, `k:${c}`);
      await tap(p, "k:ok");
      break;
    case "findall":
      if (wrong) { const m = x.cells.findIndex((_: string, i: number) => !x.hit.includes(i)); await tap(p, `c:${m}`); }
      for (const i of x.hit) await tap(p, `c:${i}`);
      break;
    case "dots":
      if (wrong) await tap(p, "d:2");
      for (let i = 0; i < x.pts.length; i++) await tap(p, `d:${i}`);
      break;
    case "paint": { // 크레파스를 고르고 칸을 눌러요(칸이 서로 겹쳐서 클릭을 바로 보내요)
      const reg = (i: number) => p.locator(`.preg[data-arg="r:${i}"]`).dispatchEvent("click");
      if (wrong && !x.free) { await tap(p, `p:${(x.want[0] + 1) % x.pal.length}`); await reg(0); }
      for (let i = 0; i < x.regs.length; i++) { await tap(p, `p:${x.free ? i % x.pal.length : x.want[i]}`); await reg(i); }
      if (x.free) await tap(p, "p:ok");
      break;
    }
    case "play":
      if (wrong && !x.free) await tap(p, `n:${(x.need[0] + 1) % x.pads.length}`);
      for (const k of x.free ? [...Array(x.free)].map((_, i) => i % x.pads.length) : x.need) await tap(p, `n:${k}`);
      if (x.free) await tap(p, "n:ok");
      break;
    case "move":
      await p.evaluate(() => { (window as any).__kkMoveMs = 60; });
      await tap(p, "mv:go");
      await tap(p, "mv:ok");
      break;
    case "code": {
      // 명령을 놓고 출발! 틀린 길로도 한 번 가 봐요
      await p.evaluate(() => { (window as any).__kkMoveMs = 40; });
      const c = (k: string) => tap(p, `c:${x.cards.indexOf(k)}`);
      const go = async (ok: boolean) => { await tap(p, "cd:go"); if (ok) await expect(p.locator(".fb.good, .result, #lznext.bob").first()).toBeVisible(); else await expect(p.locator('[data-arg="cd:go"]')).toBeEnabled(); };
      if (x.make) { // 나만의 게임: 빈칸을 차례로 골라 놓고, 힌트를 따라 풀어요
        for (let i = 0, n = x.b.w * x.b.h; i < n && await p.locator(".mkask").count(); i++) await p.locator(`.mkc[data-arg="m:${i}"]`).dispatchEvent("click");
        const plan = await p.evaluate(() => (window as any).__kk.play.codePlan((window as any).__kk.lesson?.() ?? undefined));
        for (const k of plan) await c(k);
        await go(true); break;
      }
      const fill = async (sol: string[], from: string[] = []) => { for (let i = 0; i < sol.length; i++) { if (from[i] === sol[i]) continue; if (x.fix || x.rule) await tap(p, `q:${i}`); await c(sol[i]); } };
      if (wrong && !x.rule) { if (!x.fix) await c(x.cards.find((k: string) => k !== x.sol[0])!); await go(false); if (!x.fix) await tap(p, "cd:clear"); }
      await fill(x.sol, x.fix); await go(true);
      break;
    }
    case "anim": {
      await p.evaluate(() => { (window as any).__kkMoveMs = 40; });
      if (x.free) { await tap(p, "h:1"); await tap(p, "g:2"); for (let i = 0; i < x.free; i++) await tap(p, `a:${i % x.acts.length}`); await tap(p, "an:ok"); break; }
      await p.locator('[data-arg="an:see"]').dispatchEvent("click"); /* 콩닥콩닥 움직이는 단추 */ await expect(p.locator('[data-arg="an:see"]')).toContainText("다시 보기"); await expect(p.locator('[data-arg="a:0"]')).toBeEnabled();
      if (wrong) await tap(p, `a:${x.acts.findIndex((a: string) => a !== x.need[0])}`);
      for (const a of x.need) await tap(p, `a:${x.acts.indexOf(a)}`);
      break;
    }
    case "speak": {
      // 🎤 마이크 대신 들린 말을 정해 줘요(틀리기 → 정답)
      if (wrong) { await p.evaluate(() => { (window as any).__kkHear = "음음"; }); await tap(p, "sp:go"); await expect(p.locator(".spheard b")).toBeVisible(); }
      await p.evaluate((a: string) => { (window as any).__kkHear = a; }, x.say);
      await tap(p, "sp:go");
      break;
    }
    case "trace": {
      const strokes = await p.evaluate((g: string) => (window as any).__kk.glyph(g), x.g);
      await traceGlyph(p, strokes, 2);
      if (!(await info(p))?.lock) await tap(p, "tr:check");
      break;
    }
  }
}

export interface PlayOpt {
  wrong?: number;        // 문제마다 틀릴 확률(0~1)
  auto?: boolean;        // “다음 ▶” 버튼을 누르지 않고 자동 진행을 기다려요
  keys?: string[];       // 나온 문제 키를 모아요
  fmts?: string[];       // 나온 문제 형식을 모아요
}

/** 한 단계를 끝까지 풀어요. 멈추면 실패해요. */
export async function playStage(p: Page, o: PlayOpt = {}) {
  let lastI = -1, stuck = 0;
  for (let guard = 0; guard < 200; guard++) {
    if (await p.locator(".result").count()) return;
    const q = await info(p);
    if (!q) { await p.waitForTimeout(60); if (++stuck > 150) throw new Error("문제가 나타나지 않아요"); continue; }
    stuck = 0;
    if (!q.lock) {
      if (q.i !== lastI) { o.keys?.push(q.key); o.fmts?.push(q.f); lastI = q.i; }
      if (IX.has(q.f)) {
        await solveIx(p, q, !!o.wrong && Math.random() < o.wrong);
        await expect(p.locator(".fb.good, .err, .result").first()).toBeVisible();
        await next(p, o, q.i, q.key);
        continue;
      }
      if (o.wrong && Math.random() < o.wrong) {
        const bad = [...Array(q.n).keys()].filter((x) => x !== q.k);
        // 고르기 기회는 2번(보기 2개면 1번): 기회를 다 쓰면 정답을 보여 주고 넘어가요
        const times = 1 + Math.floor(Math.random() * Math.min(2, bad.length));
        for (let t = 0; t < times; t++) {
          await p.locator(`[data-act=pick][data-arg="${bad[t]}"]`).click();
          if ((await info(p))?.lock) break;
        }
        const q2 = await info(p);
        if (q2 && q2.lock) { await next(p, o, q.i, q.key); continue; }
      }
      await p.locator(`[data-act=pick][data-arg="${q.k}"]`).click();
      await expect(p.locator(".fb.good, .err, .result").first()).toBeVisible();
    }
    await next(p, o, q.i, q.key);
  }
  throw new Error("단계가 끝나지 않아요");
}

async function next(p: Page, o: PlayOpt, i: number, key = "") {
  // 정답 뒤에는 “다음 ▶” 버튼이 화면 아래에 고정돼 있어야 해요
  const nb = p.locator("[data-act=next]");
  if (!o.auto) {
    if (await nb.count()) {
      await expect(nb).toBeInViewport();
      await nb.click({ timeout: 3000 }).catch(() => {});
    }
  }
  // 자동 진행: 3.5초 안에 다음 문제(또는 결과 화면)로 넘어가야 해요
  await expect.poll(async () => {
    if (await p.locator(".result").count()) return true;
    const q = await info(p);
    // 다음 문제가 화면에 나왔어요(정답 공개 뒤에는 i가 먼저 올라가므로 문제 키로 확인해요)
    return !!q && (key ? q.key !== key && !q.lock : q.i !== i || !q.lock);
  }, { timeout: 5000, intervals: [50, 100, 200] }).toBe(true);
}

export async function goHome(p: Page) {
  await expect(p.locator(".result .score")).toBeVisible();
  await p.locator("[data-act=home]").click();
  await expect(p.locator(".hero")).toBeVisible();
}

export async function noHorizontalOverflow(p: Page) {
  const [sw, w] = await p.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  expect(sw).toBeLessThanOrEqual(w);
}

/** 선생님 화면 열기: 이미 열린 기기면 탭, 아니면 제목 5번 → 비밀번호(이 기기 모드: 처음엔 정하기) */
export async function openTeacher(p: Page, pin = "1234") {
  await p.waitForFunction(() => !!(window as any).__kk?.art); // 앱이 다 불러와진 뒤에 봐요
  const tab = p.locator("[data-act=tab][data-arg=admin]");
  if (await tab.count()) { await tab.click(); await expect(p.locator(".v-admin")).toBeVisible(); return; }
  for (let i = 0; i < 5; i++) await p.locator("header.title").click();
  await expect(p.locator("#tpin")).toBeVisible();
  await p.locator("#tpin").fill(pin);
  if (await p.locator("#tpin2").count()) await p.locator("#tpin2").fill(pin);
  await p.locator("[data-act=tpin]").click();
  await expect(p.locator(".v-admin")).toBeVisible();
}

/** ⚙️ 설정 창 열기 */
export async function openSettings(p: Page) {
  // ⚙️ 설정은 첫 화면에만 있어요(18단계)
  if (!(await p.locator("[data-act=settings]").count())) await p.locator("[data-act=tab][data-arg=home]").first().click();
  await p.locator("[data-act=settings]").first().click();
  await expect(p.locator("#acctm .setm")).toBeVisible();
}
/** 👨‍👩‍👧 부모님 메뉴 열기(어른 확인 곱셈 문제를 진짜로 풀어요) */
export async function openParent(p: Page) {
  if (await p.locator("#acctm .parm").count()) return;
  if (!(await p.locator("#aqIn").count())) {
    if (!(await p.locator("#acctm .setm").count())) await openSettings(p);
    await p.locator("#acctm [data-act=acctStep][data-arg=menu]").click();
  }
  if (await p.locator("#aqIn").count()) {
    const t = (await p.locator("#aq").textContent()) || "";
    const [a, b] = t.match(/\d+/g)!.map(Number);
    await p.locator("#aqIn").fill(String(a * b));
    await p.locator("[data-act=parGate]").click();
  }
  await expect(p.locator("#acctm .parm")).toBeVisible();
}
/** 부모님 메뉴의 안쪽 화면 열기: 백업은 바로, 나머지는 ⋯ 더 보기 안에 있어요 */
export async function openParentStep(p: Page, step: string) {
  await openParent(p);
  if (step !== "bak") await p.locator("#acctm [data-act=acctStep][data-arg=more]").click();
  if (step !== "more") await p.locator(`#acctm [data-act=acctStep][data-arg=${step}]`).click();
}
/** 로그아웃(설정 안에 있어요) */
export async function notMe(p: Page) {
  await openSettings(p);
  await p.locator("#acctm [data-act=acctStep][data-arg=out]").click();
  await p.locator("#acctm .clsq [data-act=notMe]").click();
}

/** 단계를 고르면 먼저 나오는 수업 화면에서 "퀴즈 풀기"를 눌러요(수업은 lesson.spec.ts 에서 봐요) */
export async function quizNow(p: Page) { await p.locator('#lzm [data-g="quiz"]').click(); await p.locator("#lzm").waitFor({ state: "detached" }); }

/** 과목별 연습 시작: 모든 과목은 단계 고르기 창에서 “골고루 섞어서 연습”(lv 를 주면 그 단계) */
export async function subj(p: Page, s: string, lv = 0) {
  if (["h", "m", "e", "s", "a", "c"].includes(s)) {
    if (!(await p.locator(`[data-act=lvpick][data-arg=${s}]`).count())) await toLearn(p);
    await p.locator(`[data-act=lvpick][data-arg=${s}]`).first().click();
    if (lv) { await p.locator(`[data-act=lvGo][data-arg="${s}:${lv}"]`).click(); await quizNow(p); return; }
    if (s === "c") { await p.locator(`#lvm [data-act=topic][data-arg=code]`).click(); return; }
    await p.locator(`#lvm [data-act=start][data-arg=${s}]`).click();
    return;
  }
  await p.locator(`[data-act=start][data-arg=${s}]`).first().click();
}
/** 🗺️ 탐험지도 탭 / ✏️ 학습방으로 가기(이미 있으면 그대로) */
export async function toMap(p: Page) {
  if (!(await p.locator(".v-map").count())) {
    if (!(await p.locator(".gcta").count())) {
      if (await p.locator(".tabs").count()) await p.locator(".tabs [data-act=tab][data-arg=home]").click();
      else await p.locator("[data-act=home]").last().click();
    }
    await p.locator(".gcta").click();
  }
  await expect(p.locator(".mapcard")).toBeVisible();
}
export async function toLearn(p: Page) {
  if (!(await p.locator(".v-learn").count())) {
    if (!(await p.locator(".rooms").count())) await p.locator(".tabs [data-act=tab][data-arg=home]").click();
    await p.locator(".rooms [data-act=tab][data-arg=learn]").click();
  }
  if (!(await p.locator(".subjs").count())) await p.locator("[data-act=ltab][data-arg=s]").click();
  await expect(p.locator(".subjs")).toBeVisible();
}
export async function toTopics(p: Page) {
  if (!(await p.locator(".v-learn .topics").count())) { await toLearn(p); await p.locator("[data-act=ltab][data-arg=t]").click(); }
  await expect(p.locator(".topics")).toBeVisible();
}
/** 33단계: 명작·옛이야기는 그림 한 장에 화면이 여러 개예요. 다음 그림이 나올 때까지 ▶를 눌러요(n번) */
export async function nextPic(p: Page, n = 1) {
  const cur = () => p.evaluate(() => {
    const b = document.querySelector(".bv-pg"); if (b) return parseInt(b.textContent || "0");
    return document.querySelectorAll(".sdots > i.d").length + 1;
  });
  for (let k = 0; k < n; k++) {
    const c = await cur();
    for (let i = 0; i < 12 && (await cur()) === c; i++) await p.locator('[data-s="next"]').first().click();
  }
}
/** 마지막 화면까지 넘기고 질문으로 가요 */
export async function toQuiz(p: Page) {
  for (let i = 0; i < 80 && !(await p.locator(".squiz").count()); i++) await p.locator('[data-s="next"]').first().click();
}
/** 📚 책장에서 책을 꺼내 처음부터 읽기: 책 → 표지 → 읽기 시작 */
/** 🏘️ 책방 첫 화면(방 고르기)이면 그 책이 있는 방으로 들어가요 */
export async function toRoom(p: Page, k: string) {
  await expect(p.locator("#storym .shelf")).toBeVisible();
  if (!(await p.locator("#storym .srooms").count()) && !(await p.locator(`[data-s="o:${k}"]`).count())) await p.locator('#storym [data-s="rooms"]').click(); // 다른 방에 있으면 방 고르기로
  if (await p.locator("#storym .srooms").count()) await p.locator(`#storym [data-ks~="${k}"]`).click();
  await expect(p.locator(`[data-s="o:${k}"]`)).toBeVisible();
}
/** 책장에서 책을 눌러요(표지가 나와요) */
export async function pickBook(p: Page, k: string) { await toRoom(p, k); await p.locator(`[data-s="o:${k}"]`).click(); }
export async function openBook(p: Page, k: string) {
  await pickBook(p, k);
  await p.locator("#sresume .srfirst").click(); // 처음 보는 책: 책 펼치기 · 읽던 책: 처음부터 읽기 → 바로 첫 쪽
  await p.evaluate(() => { const w = window as any; if ("__wa" in w) w.__wa = 0; if (w.__vlog) w.__vlog.length = 0; }); // 표지에서 읽어 준 제목은 세지 않아요(읽기는 책이 펼쳐진 뒤에 시작해요)
}
/** 📖 열린 책장에서 토끼와 거북이를 끝까지 읽고 질문 3개를 모두 맞혀요 */
export async function readRace(p: Page) {
  await openBook(p, "race"); await toQuiz(p);
  for (const a of ["거북", "낮잠을 잤어요", "끝까지 포기하지 않기"]) { await p.locator(".sopt", { hasText: a }).click(); await expect(p.locator(".sopt.yes")).toBeVisible(); await expect(p.locator(".sopt.yes")).toHaveCount(0, { timeout: 6000 }); }
  await expect(p.locator(".sdone")).toBeVisible();
}
/** 새싹 섬 · 나침반 섬을 모두 끝낸 친구로, 수정 섬부터는 예전 10문제 퀴즈로(90단계부터 지도는 모두 이야기 모험이라 퀴즈 틀은 이렇게 시험해요) */
export async function storyDone(p: Page) {
  await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; localStorage.setItem("kk-oldquiz", "1"); P.rg = "4".repeat(12) + "0".repeat(24); P.pg = 48; k.render(); });
}

/** 읽어 주는 말을 __said 에 모아요 */
/** 읽어 준 말 기록(가짜 speechSynthesis) */
export const fakeSpeech = () => {
  const log: any[] = [];
  (window as any).__said = log;
  class U { text: string; lang = ""; rate = 1; pitch = 1; volume = 1; voice: any = null; onend: any; onerror: any; constructor(t: string) { this.text = t; } }
  Object.defineProperty(window, "SpeechSynthesisUtterance", { value: U, configurable: true, writable: true });
  Object.defineProperty(window, "speechSynthesis", { configurable: true, value: {
    getVoices: () => [{ name: "Samantha", lang: "en-US" }, { name: "Yuna", lang: "ko-KR" }], cancel() {}, addEventListener() {},
    speak(u: any) { log.push({ text: u.text, lang: u.lang }); setTimeout(() => u.onend?.(), 30); }
  } });
};
export const stage = (p: Page) => p.evaluate(() => { const S = (window as any).__kk.play.currentStage(); return S ? { hints: S.hints, hu: S.hu, hq: S.hq, hid: [...S.hid], bad: [...S.bad], w: S.w, lock: S.lock, tmsg: S.tmsg, got: S.ix.got.length, ans: S.q.opts.indexOf(S.q.ans), pts: S.pts } : null; });
