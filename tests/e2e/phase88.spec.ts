import { expect, test, type Page } from "@playwright/test";
import { closeStamp, enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";

/** 🎒🌋⭐ 87~89단계: 배낭 · 용암 · 별빛 섬 새 놀이(기억하기 · 동전 내기 · 명령하기 · 저울 · 열 개씩 묶기 · 실험 · 영어 대화 · 그림자 · 단서 · 나누기 · 자물쇠 · 조각 그림) */
const tap = (p: Page, a: string) => p.locator(`.quest [data-act=q][data-arg="${a}"]`).first().click({ force: true });
const g = (p: Page) => p.evaluate(() => JSON.parse(JSON.stringify((window as any).__kk.quest()?.g || null)));
async function open(p: Page, step: object) {
  await p.goto(LOCAL); await enter(p, "배낭이"); await closeStamp(p);
  await toMap(p); await p.locator('.reg[data-arg="0"]').click(); await p.locator("#regm [data-act=regGo]").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
  await p.evaluate((s) => { const x = (window as any).__kk.quest(); x.list = [x.list[0], { part: 2, done: "잘했어요!", ...s }, x.list[x.list.length - 1]]; }, step);
  await tap(p, "next"); await noHorizontalOverflow(p);
  // 누를 것이 무대 밖으로 나가지 않아요
  expect(await p.evaluate(() => { const s = document.querySelector(".qstage")!.getBoundingClientRect(); return [...document.querySelectorAll(".qwork button, .qwork .qgoal")].filter((e) => { const r = e.getBoundingClientRect(); return r.top < s.top - 1 || r.bottom > s.bottom + 1 || r.left < s.left - 1 || r.right > s.right + 1; }).length; })).toBe(0);
}
const passed = (p: Page) => p.waitForFunction(() => (window as any).__kk.quest()?.i === 2, null, { timeout: 15_000 });
const tip = (p: Page, t: string) => expect(p.locator(".qsay.tip")).toContainText(t);
/** 틀림 표시가 사라질 때까지 */
const calm = (p: Page) => p.waitForFunction(() => { const q = (window as any).__kk.quest(), b = q.g.bad; return ["memo", "tens", "talk", "clue"].includes(q.list[q.i].k) ? b < 0 : !b || b < 0; });
const at = (p: Page, i: number) => p.waitForFunction((n) => { const q = (window as any).__kk.quest().g; return q.i === n && !q.ok && !(q.res > 0); }, i, { timeout: 8000 });

test("보고 기억하기: 외운 뒤에 넷만 골라요", async ({ page: p }) => {
  const pics = ["apple", "carrot", "milk", "bread"];
  await open(p, { k: "memo", say: "네 가지를 잘 보고 기억해요!", pics, no: ["cookie", "icecream", "banana", "donut"], hint: "빨간 과일이 있었어요." });
  await expect(p.locator(".qsee span")).toHaveCount(4); await tap(p, "ok"); await expect(p.locator(".qmem button")).toHaveCount(8);
  const it = (await g(p)).it as string[]; await tap(p, "m:" + it.findIndex((x) => !pics.includes(x))); await tip(p, "빨간 과일"); await calm(p);
  for (const x of pics) await tap(p, "m:" + it.indexOf(x)); await passed(p);
});
test("동전 내기: 딱 맞아야 지나가고, 너무 많으면 알려 줘요", async ({ page: p }) => {
  await open(p, { k: "pay", say: "값에 딱 맞게 내요!", todo: [{ pic: "candy", won: 300, say: "사탕은 삼백 원이에요." }, { pic: "apple", won: 150, say: "사과는 백오십 원이에요." }], hint: "백 원을 하나씩 더해 봐요." });
  await tap(p, "v:500"); await expect(p.locator(".qtray > b")).toHaveText("500원"); await tap(p, "ok"); await tip(p, "너무 많아요"); await calm(p);
  await tap(p, "back"); await tap(p, "v:100"); await tap(p, "ok"); await tip(p, "하나씩 더해"); await calm(p);
  await tap(p, "v:100"); await tap(p, "v:100"); await tap(p, "ok"); await at(p, 1); await expect(p.locator(".qgoal")).toContainText("백오십 원");
  await tap(p, "v:100"); await tap(p, "v:50"); await tap(p, "ok"); await passed(p);
});
test("로봇 명령: 돌에 부딪히면 처음 자리로, 되풀이 명령은 여러 번 움직여요", async ({ page: p }) => {
  await open(p, { k: "code", say: "명령을 넣어 도착해요!", who: "ball", goal: "house", loop: 2, slots: 2, todo: [{ w: 3, h: 3, at: 6, to: 2, wall: [3] }], hint: "어디서 멈췄는지 봐요." });
  await expect(p.locator(".qprog span")).toHaveCount(2); await tap(p, "a:0"); await tap(p, "go"); await tip(p, "어디서 멈췄는지"); await calm(p); expect((await g(p)).at).toBe(6);
  await tap(p, "del"); await tap(p, "a:1"); await tap(p, "a:0"); await tap(p, "a:2"); expect((await g(p)).prog).toEqual([1, 0]); await tap(p, "go"); await passed(p);
});
test("저울: 똑같아질 때까지 추를 올려요", async ({ page: p }) => {
  await open(p, { k: "scale", say: "저울이 똑같아질 때까지 추를 올려요!", todo: [{ pic: "apple", n: 2, say: "사과는 추 두 개만큼 무거워요." }], hint: "내려간 쪽이 더 무거워요." });
  await tap(p, "p"); await tap(p, "ok"); await tip(p, "더 무거워요"); await calm(p); await tap(p, "p"); await expect(p.locator(".qweight")).toHaveCount(2); await tap(p, "ok"); await tip(p, "두 개만큼"); await passed(p);
});
test("열 개씩 묶기: 열 개가 차면 자루가 되고 모두 세어 골라요", async ({ page: p }) => {
  await open(p, { k: "tens", say: "열 개씩 담아요!", pic: "acorn", bag: "basket", n: 13, hint: "자루는 열씩 세어요." });
  for (let i = 0; i < 10; i++) await tap(p, "g"); await expect(p.locator(".qbags .in")).toHaveCount(1); for (let i = 0; i < 3; i++) await tap(p, "g");
  const o = (await g(p)).opts as number[]; expect(o).toContain(13); expect(new Set(o).size).toBe(3);
  await tap(p, "o:" + ((o.indexOf(13) + 1) % 3)); await tip(p, "열씩"); await calm(p); await tap(p, "o:" + o.indexOf(13)); await passed(p);
});
test("실험: 틀려도 결과를 보여 주고 다음으로 가요", async ({ page: p }) => {
  await open(p, { k: "test", mode: "water", say: "뜰지 먼저 맞혀 봐요!", items: [{ pic: "apple", y: true, say: "사과는 어떻게 될까요?" }, { pic: "rock", y: false, say: "돌멩이는 어떻게 될까요?" }] });
  await tap(p, "a:1"); await tip(p, "물에 떴어요"); await expect(p.locator(".qlab.yes")).toBeVisible(); await at(p, 1); await tap(p, "a:1"); await tip(p, "가라앉았어요"); await passed(p);
});
test("영어 대화: 알맞지 않은 대답이면 뜻을 알려 줘요", async ({ page: p }) => {
  await open(p, { k: "talk", say: "알맞은 대답을 골라요!", who: "owl", todo: [{ en: "How are you?", ko: "“기분이 어때?” 하고 물었어요.", opts: [["I'm happy!", "기뻐요!"], ["It's a dog.", "강아지예요."], ["Good night!", "잘 자!"]] }] });
  await expect(p.locator(".qbub")).toContainText("How are you?"); const o = (await g(p)).o[0] as number[];
  await tap(p, "o:" + o.indexOf(1)); await tip(p, "기분이 어때"); await calm(p); await tap(p, "o:" + o.indexOf(0)); await expect(p.locator(".qtk .good")).toContainText("I'm happy!"); await passed(p);
});
test("그림자: 손전등이 가까우면 커지고, 같은 크기여야 맞아요", async ({ page: p }) => {
  await open(p, { k: "shadow", say: "똑같은 그림자를 만들어요!", pic: "apple", todo: [1], hint: "가까우면 그림자가 커져요." });
  const z = () => p.locator(".qwall .now").evaluate((e) => Number((e as HTMLElement).style.getPropertyValue("--z"))); const a = await z();
  await tap(p, "ok"); await tip(p, "커져요"); await calm(p); await tap(p, "n"); expect(await z()).toBeGreaterThan(a); await tap(p, "n"); await expect(p.locator('[data-arg="n"]')).toBeDisabled(); await tap(p, "ok"); await passed(p);
});
test("단서: 단서와 다른 친구를 빼면 한 명만 남아요", async ({ page: p }) => {
  await open(p, { k: "clue", say: "범인이 아닌 친구를 빼요!", who: ["fox", "owl", "deer", "bear"], todo: [{ say: "날개가 없어요.", out: ["owl"] }, { say: "갈색 곰이 아니고, 뿔도 없어요.", out: ["bear", "deer"] }], hint: "단서와 다른 친구를 눌러요." });
  await tap(p, "w:0"); await tip(p, "단서와 다른"); await calm(p); await tap(p, "w:1"); await at(p, 1); await expect(p.locator(".qgoal")).toContainText("뿔도"); await tap(p, "w:3"); await tap(p, "w:2"); await expect(p.locator(".qsus .gone")).toHaveCount(3); await passed(p);
});
test("똑같이 나누기: 다르면 알려 주고 다시 나눌 수 있어요", async ({ page: p }) => {
  await open(p, { k: "share", say: "똑같이 나눠 줘요!", pic: "apple", n: 4, to: ["fox", "bear"], hint: "같은 수인지 세어 봐요." });
  for (const x of [0, 0, 0, 1]) await tap(p, "t:" + x); await tap(p, "ok"); await tip(p, "세어 봐요"); await calm(p); await tap(p, "re"); expect((await g(p)).put).toEqual([0, 0]); for (const x of [0, 1, 0, 1]) await tap(p, "t:" + x); await tap(p, "ok"); await passed(p);
});
test("숫자 자물쇠: 돌려서 맞추면 열려요", async ({ page: p }) => {
  await open(p, { k: "dial", say: "자물쇠를 맞춰요!", todo: [{ say: "열 묶음 둘과 낱개 하나예요.", n: 21 }, { say: "아홉이에요.", n: 9 }], hint: "왼쪽은 열 묶음이에요." });
  await tap(p, "ok"); await tip(p, "왼쪽은"); await calm(p); await tap(p, "a:1"); await tap(p, "a:1"); await tap(p, "b:1"); await tap(p, "ok"); await at(p, 1); await tap(p, "b:-1"); expect((await g(p)).b).toBe(9); await tap(p, "ok"); await passed(p);
});
test("조각 그림: 두 조각을 눌러 바꾸면 완성돼요", async ({ page: p }) => {
  await open(p, { k: "jig", say: "조각을 맞춰요!", pic: "owl", w: 2, h: 3 });
  await expect(p.locator(".qjig button")).toHaveCount(6);
  for (let i = 0; i < 6; i++) { const l = (await g(p)).l as number[]; if (l[i] !== i) { await tap(p, "j:" + i); await tap(p, "j:" + l.indexOf(i)); } }
  await passed(p);
});
