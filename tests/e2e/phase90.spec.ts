import { expect, test, type Page } from "@playwright/test";
import { closeStamp, enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";

/** 💎🎒🌋⭐ 90단계: 수정 · 배낭 · 용암 · 별빛 섬 — 24곳 96편의 놀이를 진짜 이야기 속에서 끝까지 해요(그림이 빠지지 않았는지도 함께) */
const tap = (p: Page, a: string) => p.locator(`.quest [data-act=q][data-arg="${a}"]`).first().click({ force: true });
const g = (p: Page) => p.evaluate(() => JSON.parse(JSON.stringify((window as any).__kk.quest()?.g || null)));
const moved = (p: Page, at: number) => p.evaluate((n) => (window as any).__kk.quest()?.i !== n, at);
/** 다음 문제가 준비될 때까지 */
const at = (p: Page, i: number) => p.waitForFunction((n) => { const q = (window as any).__kk.quest()?.g; return q?.i === n && !q.ok && !(q.res > 0) && !(q.at === undefined && q.ok >= 0 && typeof q.ok === "number"); }, i, { timeout: 12_000 });
function route(wall: boolean[][], W: number, a: number, b: number): number[] {
  const D = [[0, -1], [1, 0], [0, 1], [-1, 0]], from = new Map<number, [number, number]>([[a, [-1, -1]]]), q = [a], out: number[] = [];
  while (q.length) { const c = q.shift()!; for (let d = 0; d < 4; d++) { const n = c + D[d][0] + D[d][1] * W; if (!wall[c][d] && !from.has(n)) { from.set(n, [c, d]); q.push(n); } } }
  for (let c = b; c !== a;) { const [f, d] = from.get(c)!; out.unshift(d); c = f; }
  return out;
}
/** 명령하기: 짧은 명령부터 모두 해 보고 도착하는 것을 찾아요(되풀이가 있으면 그만큼 반복) */
function program(t: any, slots: number, loop: number): number[] {
  const D = [[0, -1], [1, 0], [0, 1], [-1, 0]], seen = new Set<string>();
  const go = (c: number, d: number) => { const x = (c % t.w) + D[d][0], y = Math.floor(c / t.w) + D[d][1]; return x < 0 || y < 0 || x >= t.w || y >= t.h || (t.wall || []).includes(y * t.w + x) ? -1 : y * t.w + x; };
  let l: number[][] = [[]];
  for (let n = 0; n < slots; n++) { const nx: number[][] = []; for (const a of l) for (let d = 0; d < 4; d++) { const pr = [...a, d]; let c = t.at, hit = false; for (let r = 0; r < loop && c >= 0 && !hit; r++) for (const x of pr) { c = go(c, x); if (c === t.to) { hit = true; break; } if (c < 0) break; } if (hit) return pr; if (loop > 1) nx.push(pr); else if (c >= 0 && !seen.has("" + c)) { seen.add("" + c); nx.push(pr); } } l = nx; }
  throw new Error("길이 없어요");
}
async function play(p: Page, s: any) {
  switch (s.k) {
    case "clock": for (let i = 0; i < s.todo.length; i++) { await at(p, i); await tap(p, "n:" + s.todo[i].h); } return;
    case "maze": { const m = await g(p); let c = m.at; for (const x of [...m.get, m.goal]) { for (const d of route(m.wall, s.w, c, x)) await tap(p, "g:" + d); c = x; } return; }
    case "pairs": { const it: string[] = (await g(p)).it; for (const x of [...new Set(it)]) { const n = (await g(p)).got.length; await tap(p, "f:" + it.indexOf(x)); await tap(p, "f:" + it.lastIndexOf(x)); if (n + 2 < it.length) await p.waitForFunction((n) => (window as any).__kk.quest().g?.got?.length > n, n); } return; }
    case "sort": for (const x of s.items) await tap(p, "b:" + x.b); return;
    case "find": { const q = await g(p); for (let i = 0; i < q.it.length; i++) if (q.it[i].y) await tap(p, "p:" + i); return; }
    case "match": for (let i = 0; i < s.top.length; i++) for (let j = 0; j < s.bot.length; j++) { const q = await g(p); if (q.top[i] >= 0) break; if (q.top.includes(j)) continue; if (q.sel !== i) await tap(p, "u:" + i); await tap(p, "d:" + j); await p.waitForFunction(() => { const b = (window as any).__kk.quest()?.g?.bad; return b === undefined || b < 0; }); } return;
    case "rub": for (let i = 0; i < s.items.length; i++) for (let t = 0; t < 40 && !(await moved(p, s.at)); t++) { const q = await g(p); if (!q?.left || q.left[i] <= 0) break; await tap(p, "r:" + i); } return;
    case "band": for (let r = 2; r <= 4; r++) { await p.waitForFunction((r) => { const q = (window as any).__kk.quest()?.g; return q && q.len === r && q.seq.length === r && !q.busy; }, r, { timeout: 30_000 }); for (const n of (await g(p)).seq) await tap(p, "b:" + n); } return;
    case "light": for (let t = 0; t < 80; t++) { const q = await g(p); if (!q || q.n === undefined || q.n >= s.n) return; if (q.on === "green") await tap(p, "w"); else await p.waitForTimeout(150); } return;
    case "hide": { const a = await p.evaluate(() => (window as any).__kk.quest().g.at); for (const x of a) await tap(p, "h:" + x); return; }
    case "jump": { const ok = () => p.evaluate(() => { const x = (window as any).__kk.quest(), q = x?.g; return !q || q.ok === undefined || x.lock ? 99 : q.ok; });
      for (let t = 0; t < 40 && (await ok()) < s.n; t++) { await p.waitForFunction(() => { const x = (window as any).__kk.quest(); return !x || x.lock || (x.g && !x.g.up && x.g.x > 13 && x.g.x < 28); }, null, { polling: 30 }); if ((await ok()) < s.n) await tap(p, "j"); await p.waitForTimeout(950); } return; }
    case "stars": for (let i = 0; i < s.pts.length; i++) { const q = await g(p); if (q.n <= i) await tap(p, "s:" + i); } return;
    case "chain": for (let i = 0; i < s.todo.length; i++) { const q = await g(p); await tap(p, "w:" + q.opt.indexOf(s.todo[i].ans)); } return;
    case "off": for (let t = 0; t < 60 && !(await moved(p, s.at)); t++) { const q = await g(p); if (!q?.on || q.n >= s.n) return; if (q.on.length) await tap(p, "x:" + q.on[0]); else await p.waitForTimeout(200); } return;
    case "place": for (const t of s.todo) await tap(p, "c:" + t.at); return;
    case "memo": { await tap(p, "ok"); const it = (await g(p)).it; for (const x of s.pics) await tap(p, "m:" + it.indexOf(x)); return; }
    case "pay": for (let i = 0; i < s.todo.length; i++) { await at(p, i); let w = s.todo[i].won; for (const c of [500, 100, 50, 10]) while (w >= c && (await p.locator(`.quest [data-arg="v:${c}"]`).count())) { await tap(p, "v:" + c); w -= c; } expect(w).toBe(0); await tap(p, "ok"); } return;
    case "code": for (let i = 0; i < s.todo.length; i++) { await at(p, i); for (const d of program(s.todo[i], s.slots || 8, s.loop || 1)) await tap(p, "a:" + d); await tap(p, "go"); } return;
    case "scale": for (let i = 0; i < s.todo.length; i++) { await at(p, i); for (let j = 0; j < s.todo[i].n; j++) await tap(p, "p"); await tap(p, "ok"); } return;
    case "tens": { for (let i = 0; i < s.n; i++) await tap(p, "g"); return tap(p, "o:" + (await g(p)).opts.indexOf(s.n)); }
    case "test": for (let i = 0; i < s.items.length; i++) { await at(p, i); await tap(p, "a:" + (s.items[i].y ? 0 : 1)); } return;
    case "talk": for (let i = 0; i < s.todo.length; i++) { await p.waitForFunction((i) => { const q = (window as any).__kk.quest().g; return q.i === i && q.ok < 0; }, i, { timeout: 12_000 }); await tap(p, "o:" + (await g(p)).o[i].indexOf(0)); } return;
    case "shadow": for (let i = 0; i < s.todo.length; i++) { await at(p, i); for (let t = 0; t < 6; t++) { const q = await g(p); const d = q.d - s.todo[i]; if (!d) break; await tap(p, d > 0 ? "n" : "f"); } await tap(p, "ok"); } return;
    case "clue": for (let i = 0; i < s.todo.length; i++) { await at(p, i); for (const w of s.todo[i].out) await tap(p, "w:" + s.who.indexOf(w)); } return;
    case "share": for (let i = 0; i < s.n; i++) await tap(p, "t:" + (i % s.to.length)); return tap(p, "ok");
    case "dial": for (let i = 0; i < s.todo.length; i++) { await at(p, i); const q = await g(p); for (let t = q.a; t !== Math.floor(s.todo[i].n / 10); t = (t + 1) % 10) await tap(p, "a:1"); for (let t = q.b; t !== s.todo[i].n % 10; t = (t + 1) % 10) await tap(p, "b:1"); await tap(p, "ok"); } return;
    case "jig": for (let i = 0; i < s.w * s.h; i++) { const l: number[] = (await g(p)).l; if (l[i] !== i) { await tap(p, "j:" + i); await tap(p, "j:" + l.indexOf(i)); } } return;
    default: throw new Error("모르는 놀이: " + s.k);
  }
}
const NAME = ["별빛 하늘", "지구 지킴이", "퍼즐 동굴", "이야기 도서관", "세계 여행", "지혜왕의 성", "학교 가는 길", "꼬마 시장", "스마트 마을", "튼튼 몸 지킴이", "코딩 로봇 공장", "졸업의 성", "이야기 숲", "추리 탐정 사무소", "큰 수 광산", "꼬마 실험실", "영어 대화 마을", "용암 성", "예절 궁궐", "우주 기지", "셈쟁이 천문대", "코딩 우주선", "세계 영어 항구", "별빛 성"];
for (let r = 12; r < 24; r++) test(`${NAME[r - 12]}(${r}): 네 편의 놀이를 모두 하고 그림이 다 보여요`, async ({ page: p }) => {
  test.setTimeout(200_000);
  const lost: string[] = []; p.on("response", (x) => { if (/art\//.test(x.url()) && (x.status() >= 400 || !/image/.test(x.headers()["content-type"] || ""))) lost.push(x.url()); });
  await p.goto(LOCAL); await enter(p, "섬" + "가나다라마바사아자차카타파하고노도로모보소오조초"[r - 12]); await closeStamp(p);
  await p.evaluate((r) => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = "4".repeat(r) + "3" + "0".repeat(35 - r); P.pg = 4 * r + 3; k.render(); }, r);
  for (let e = 0; e < 4; e++) {
    await toMap(p); await p.locator(`.reg[data-arg="${r}"]`).click(); await expect(p.locator(".qeps li")).toHaveCount(4);
    await p.locator(e < 3 ? `.qeps [data-act=questGo][data-arg="${r}:${e}"]` : "#regm [data-act=regGo]").click({ timeout: 8000 }); await expect(p.locator(".quest .qnext")).toBeVisible();
    const s = await p.evaluate(() => { const x = (window as any).__kk.quest(), i = x.list.findIndex((s: any) => s.part === 2); x.i = i - 1; x.list[i - 1] = x.list[0]; return { at: i, ...JSON.parse(JSON.stringify(x.list[i])) }; });
    await tap(p, "next"); await p.waitForFunction((i) => (window as any).__kk.quest()?.i === i, s.at); await noHorizontalOverflow(p); await expect(p.locator(".quest .qnone")).toHaveCount(0);
    await play(p, s);
    await p.waitForFunction((i) => (window as any).__kk.quest()?.i === i + 1, s.at, { timeout: 14_000 });
    await p.locator("[data-act=qquit]").click(); await expect(p.locator(".v-map")).toBeVisible();
  }
  expect(lost).toEqual([]);
});
