import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, expect, test } from "vitest";
import { ACTIVITY, BADGE, BOOK, GIFT_KIND, GIFT_PATH, gamePt, goalPt, LV, MISSION_PT, MIX_PT, STAMP, SUBJ_BADGE, TOPIC_BADGE } from "../../src/game/rewards";
import { finishAloud, finishBook, finishGame, finishPerson } from "../../src/game/activity";
import { addTicket, giftItem, giveRandomSticker, stampToday, STAMP_GIFTS, takeStkNews } from "../../src/game/extras";
import { MISSIONS } from "../../src/game/missions";
import { blank, normalize } from "../../src/game/player";
import { clearDevice } from "../../src/game/account";
import { claimable, claimGift, condAt, condGo, condSay, GAME_COND, giftNews, itemCond, itemOpen, gameOpen, TK_PRICE } from "../../src/game/unlock";
import { GAMES } from "../../src/ui/gameList";
import { CHAPTERS, GROUPS, GROUP_BY, REG } from "../../src/data/regions";
import { ITEMS, RETIRED, SETS } from "../../src/data/items";
import { STK, STK_ON } from "../../src/data/stickers";
import { SET_POWER } from "../../src/game/hub";
import { MEAL } from "../../src/game/care";
import { PT_RATE } from "../../src/config";
import { STORIES } from "../../src/data/stories";
import { PEOPLE } from "../../src/data/people";
import { COUNTRIES } from "../../src/data/countries";
import { PLACES } from "../../src/data/places";
import { encNu } from "../../src/game/grow";

const mem = new Map<string, string>();
(globalThis as any).localStorage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, String(v)), removeItem: (k: string) => void mem.delete(k), clear: () => mem.clear(), key: (i: number) => [...mem.keys()][i] ?? null, get length() { return mem.size; } };

/**
 * 🎁 보상 자동 점검: 기능을 더하거나 뺐을 때 보상 · 상점 · 스티커가 어긋나면 여기서 알려 줘요.
 * 실패하면 대부분 src/game/rewards.ts 의 표에 한 줄을 더하거나 빼면 돼요.
 */
const files = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : e.name.endsWith(".ts") ? [join(d, e.name)] : []));
const SRC = files("src").map((f) => [f.replace(/\\/g, "/"), readFileSync(f, "utf8")] as const);
const seq = (id: string) => { const p = blank(id, "시험"); return p; };
beforeEach(() => { localStorage.clear(); takeStkNews(); });

describe("빠진 보상이 없어요", () => {
  test("눌러서 여는 활동 화면은 모두 보상 표(ACTIVITY)에 있어요", () => {
    const main = SRC.find(([f]) => f === "src/main.ts")![1], ui = new Set(Object.values(ACTIVITY).map((a) => a.ui));
    const open = [...main.matchAll(/import\("\.\/ui\/(\w+)"\)/g)].map((m) => m[1]);
    expect(open.length).toBeGreaterThan(3);
    expect(open.filter((x) => !ui.has(x)), "새 활동 → rewards.ts 의 ACTIVITY 에 한 줄 더하기").toEqual([]);
    for (const u of ui) expect(existsSync(`src/ui/${u}.ts`), `없어진 활동 → ACTIVITY 에서 ${u} 빼기`).toBe(true);
  });
  test("주제마다 박사 배지가 있고, 없어진 주제의 배지는 없어요", () => {
    expect(Object.keys(TOPIC_BADGE).filter((k) => !k.includes("-")).sort()).toEqual(GROUPS.map((g) => g.k).filter((k) => !k.includes("-")).sort());
    for (const k of Object.keys(TOPIC_BADGE)) expect(GROUP_BY[k], k).toBeTruthy(); // "주제-탭" 배지도 진짜 있는 탭만
  });
  test("배지마다 얻는 길과 얻는 법 글 · 그림이 있어요", () => {
    const code = SRC.filter(([f]) => f !== "src/data/stickers.ts" && f !== "src/game/rewards.ts").map((x) => x[1]).join("\n");
    const given = new Set([...Object.values(TOPIC_BADGE), ...Object.values(SUBJ_BADGE)]);
    const ids = STK.filter((s) => s[3] === "special").map((s) => s[0]);
    expect(Object.keys(BADGE).sort()).toEqual([...ids].sort());
    for (const id of ids) {
      expect(given.has(id) || code.includes(`"${id}"`), `${id} 배지를 주는 곳이 없어요`).toBe(true);
      expect(existsSync(`public/art/stickers/${id}.webp`), id).toBe(true);
      const [, a, v] = BADGE[id]; if (a === "topic") expect(TOPIC_BADGE[v]).toBe(id);
    }
  });
  test("선생님 미션은 지금 있는 주제만 가리키고, 주제마다 미션이 있어요", () => {
    const all = MISSIONS.flat(), grp = all.map((m) => m.go.grp).filter(Boolean) as string[];
    for (const g of grp) expect(GROUP_BY[g], `없어진 주제 미션: ${g}`).toBeTruthy();
    for (const g of GROUPS.filter((x) => !x.k.includes("-"))) expect(grp, `미션이 없는 주제: ${g.name}`).toContain(g.k);
    expect(all.some((m) => m.go.book)).toBe(true);
    expect(new Set(all.map((m) => m.id)).size).toBe(all.length);
  });
  test("놀이방 놀이와 열리는 조건이 똑같이 맞아요", () => {
    expect(Object.keys(GAME_COND).sort()).toEqual(GAMES.map((g) => g[0]).sort());
  });
  test("아이템 세트에는 모두 효과가 있어요", () => {
    expect(Object.keys(SET_POWER).sort()).toEqual(SETS.map((s) => s.id).sort());
  });
  test("아이마다 저장하는 기록은 '처음부터 다시 하기'에서 모두 지워져요", () => {
    const keys = new Set(SRC.flatMap(([, s]) => [...s.matchAll(/"(kk-[a-z0-9]+-)"/g)].map((m) => m[1]))); keys.delete("kk-rt-"); // 읽는 빠르기는 기기 것
    for (const k of keys) localStorage.setItem(k + "zz", "1");
    clearDevice("zz", true);
    expect([...keys].filter((k) => localStorage.getItem(k + "zz") !== null), "account.ts 의 DEV_KEYS 에 더하기").toEqual([]);
  });
  test("보상 숫자는 rewards.ts 한 곳에만 있어요", () => {
    const bad = SRC.flatMap(([f, s]) => s.split("\n").filter((l) => /\.pt\s*(\+=|=\s*N\([^)]*\.pt\)\s*\+)\s*\d/.test(l)).map((l) => `${f}: ${l.trim().slice(0, 80)}`));
    expect(bad, "포인트 숫자를 rewards.ts 로 옮기기").toEqual([]);
  });
});

describe("화면에 보이는 것 = 진짜 받는 것", () => {
  test("출석 사탕 7칸", () => {
    expect(STAMP_GIFTS.length).toBe(7);
    STAMP.forEach((g, i) => {
      localStorage.clear(); const p = seq("s" + i); p.ac = i; p.att = []; p.stk = [];
      // 이벤트 날이 아닌 날(배지가 섞이지 않게)
      const s = stampToday(p, "2026-10-08");
      expect(s.slot).toBe(i + 1); expect(p.pt, g.name).toBe(g.pt ?? 0); expect(p.bh).toBe(g.bh ?? 0); expect(p.tk).toBe(g.tk ?? 0);
      expect(p.stk.length).toBe(g.stk ? 1 : 0); expect(p.own.length).toBe(g.item ? 1 : 0);
    });
  });
  test("없앤 아이템은 선물로 나오지 않아요 · 다 모은 친구는 포인트로 받아요", () => {
    const p = seq("g1"); p.pg = 144; for (let i = 0; i < ITEMS.length; i++) giftItem(p, 400);
    for (const id of RETIRED) expect(p.own).not.toContain(id);
    const pt = p.pt; expect(giftItem(p, 400)).toContain("P"); expect(p.pt).toBeGreaterThan(pt);
    const q = seq("g2"); q.stk = STK.map((s) => s[0]); giveRandomSticker(q); expect(q.pt).toBeGreaterThan(0);
  });
  test("서버가 기억하는 칸을 넘지 않아요(지금 배포된 서버: 스티커 300 · 아이템 500)", () => {
    const gs = readFileSync("apps-script-code.gs", "utf8");
    // 스티커 300칸 · 아이템 500칸 모두 사용자가 배포를 확인해 줬어요
    // (그 전에 넘기면 먼저 산 아이템부터 서버에서 사라져요!)
    const LIVE = { stk: 300, own: 500 };
    expect(STK.length).toBeLessThanOrEqual(LIVE.stk); expect(ITEMS.length).toBeLessThanOrEqual(LIVE.own);
    expect(STK.length).toBeLessThanOrEqual(Number(/strArr_\(d\.stk, 4, (\d+)\)/.exec(gs)![1]));
    expect(ITEMS.length).toBeLessThanOrEqual(Number(/strArr_\(d\.own, 20, (\d+)\)/.exec(gs)![1]));
  });
});

describe("책 · 말하기 · 위인 카드 보상", () => {
  test("책: 처음 크게, 끝까지 다시 들으면 하루 한 번 넉넉히, 휙휙 넘기면 조금만", () => {
    const p = seq("b1"), a = finishBook(p, { first: true, star: 3, full: false, count: 1 });
    expect(a.pt).toBe(BOOK.first + 3 * BOOK.firstStar); expect(p.dg).toBe(1); expect(p.stk).not.toContain("xo");
    expect(finishBook(p, { first: false, star: 3, full: false, count: 1 }).pt).toBe(BOOK.skim + 3 * BOOK.skimStar); expect(p.dg).toBe(1);
    expect(finishBook(p, { first: false, star: 3, full: true, count: 1 }).pt).toBe(BOOK.again + 3 * BOOK.againStar); expect(p.dg).toBe(2);
    expect(finishBook(p, { first: false, star: 3, full: true, count: 1 }).pt).toBeLessThan(BOOK.again);
    finishBook(p, { first: true, star: 1, full: true, count: BOOK.badgeAt }); expect(p.stk).toContain("xo"); expect(p.gk).toBe(1);
  });
  test("책 배지는 누구나 받을 수 있어요(파랑새반이 아니어도 책이 충분해요)", () => {
    expect(STORIES.filter((s) => s.cat !== "blue" && s.cat !== "pu" && !s.pre).length).toBeGreaterThanOrEqual(BOOK.badgeAt);
  });
  test("말하기는 하루 첫 번만, 위인은 다 만나면 더", () => {
    const p = seq("a1"); expect(finishAloud(p, "h").pt).toBeGreaterThan(0); expect(finishAloud(p, "h").pt).toBe(0); expect(finishAloud(p, "e").pt).toBeGreaterThan(0); expect(p.dg).toBe(2);
    expect(finishPerson(p, 0).pt).toBeGreaterThan(finishPerson(p, 3).pt);
  });
});

describe("균형", () => {
  test("걸리는 시간에 비슷하게 받아요(1분에 2~15P)", () => {
    for (const a of Object.values(ACTIVITY)) { const r = a.pt / a.min; expect(r, a.name).toBeGreaterThanOrEqual(2); expect(r, a.name).toBeLessThanOrEqual(15); }
    expect(TK_PRICE, "티켓을 사서 놀이만 되풀이하면 손해여야 해요").toBeGreaterThan(gamePt(9));
  });
  test("하루 30분쯤 하는 친구: 밥을 주고도 며칠에 하나씩 살 수 있고, 상점은 두 달에서 일곱 달 동안 즐겨요", () => {
    const day = 3 * (85 * PT_RATE + 5) + goalPt(3) + MISSION_PT.good + STAMP.reduce((a, g) => a + (g.pt ?? 0), 0) / 7, left = day - 4 * MEAL.price;
    const shop = ITEMS.filter((i) => !i.ss && !RETIRED.has(i.id) && !GIFT_PATH[i.id]), sum = shop.reduce((a, i) => a + i.price, 0), mid = shop.map((i) => i.price).sort((a, b) => a - b)[shop.length >> 1];
    expect(mid / left).toBeLessThan(3); expect(sum / left).toBeGreaterThan(60); expect(sum / left).toBeLessThan(210);
    expect(LV.hardFirst).toBeGreaterThan(LV.first * 2);
  });
  test("상점 아이템은 모두 탐험 지도 안에서 열려요", () => {
    const all = normalize("map", { n: "가", rg: "4".repeat(REG.length), lo: 0 });
    for (const i of ITEMS) if (!GIFT_PATH[i.id]) expect(itemOpen(i, all), i.name).toBe(true);
  });
});

describe("🏅 도전 선물: 포인트 말고도 얻는 길", () => {
  const ids = Object.keys(GIFT_PATH), num = (c: string) => Number(c.split(":")[1]);
  test("진짜 있는 아이템이고, 앱 안에서 모두 해낼 수 있는 조건이에요", () => {
    const max: Record<string, number> = { book: STORIES.filter((s) => s.cat !== "blue" && s.cat !== "pu" && !s.pre).length, star: 150, man: PEOPLE.length, trip: COUNTRIES.length + PLACES.length, day: 60, stk: STK_ON.length, ch: CHAPTERS.length - 1 };
    for (const id of ids) {
      expect(ITEMS.some((i) => i.id === id && !i.ss && !RETIRED.has(id)), id).toBe(true);
      const [k] = GIFT_PATH[id].split(":"); expect(max[k], id).toBeDefined(); expect(num(GIFT_PATH[id]), id).toBeLessThanOrEqual(max[k]);
      expect(condSay(GIFT_PATH[id])).toMatch(/면$/);
    }
    expect([...new Set(ids.map((i) => GIFT_PATH[i].split(":")[0]))].sort()).toEqual(GIFT_KIND.map((k) => k[0]).sort());
    CHAPTERS.forEach((_, c) => expect(Object.values(GIFT_PATH), "섬마다 보물 하나").toContain("ch:" + c));
    for (const c of Object.values(GAME_COND)) expect(condGo(blank("z"), c), "놀이마다 바로 가기").toBeTruthy();
  });
  test("책을 읽으면 포인트 없이 한 번만 받아요 · 조건 전에는 못 받아요", () => {
    const p = seq("gf"); expect(claimable(p)).toEqual([]); expect(claimGift(p, "d_pu_wave")).toBeNull();
    p.bk = { jungle: 3 }; expect(condAt(p, "book:3")).toEqual([1, 3]);
    expect(giftNews(p).join()).toContain("인사하는 Pu언니"); expect(giftNews(p)).toEqual([]);
    expect(claimGift(p, "d_pu_wave")?.id).toBe("d_pu_wave"); expect(p.own).toEqual(["d_pu_wave"]); expect(p.pt).toBe(0); expect(claimGift(p, "d_pu_wave")).toBeNull();
  });
  test("위인과 나라 · 명소 카드는 따로 세요", () => {
    const p = seq("cd"); localStorage.setItem("kk-tc-cd", JSON.stringify(["yi", "world:kr", "spot:gyeongbok", "world:us"]));
    expect(condAt(p, "man:3")).toEqual([1, 3]); expect(condAt(p, "trip:5")).toEqual([3, 5]);
  });
  test("무작위 꾸미기 선물에는 도전 선물이 섞이지 않아요", () => {
    const p = seq("rg"); p.pg = 144; for (let i = 0; i < ITEMS.length; i++) giftItem(p, 400);
    for (const id of ids) expect(p.own).not.toContain(id);
  });
  test("예전에 열려 있던 상점 · 놀이는 다시 잠기지 않아요(서버에 다녀와도)", () => {
    const old = normalize("old", { n: "가", rg: "0000000044444444444", pg: 44 }); expect(old.lo).toBe(44);
    for (const i of ITEMS) expect(itemOpen(i, old), i.name).toBe(true);
    for (const k of Object.keys(GAME_COND)) expect(gameOpen(k, old), k).toBe(true);
    // 서버는 정해진 칸만 돌려줘요 → eq.zo 로 이어져요(그 뒤 더 나아가도 그대로 · 새 친구는 0)
    const zo = (n: number) => "l" + encNu(n).slice(1); expect(zo(44)).toMatch(/^[a-z]_[a-z]+$/);
    expect(normalize("old", { n: "가", rg: "4".repeat(15), eq: { zo: zo(44) } }).lo).toBe(44);
    const nw = normalize("nw", { n: "나", rg: "4".repeat(15), eq: { zo: zo(0) } }); expect(nw.lo).toBe(0);
    expect(itemOpen(ITEMS.find((i) => i.id === "o_gown")!, nw)).toBe(false); expect(blank("n").lo).toBe(0);
  });
});

describe("💰 포인트가 늘 20P가 아니에요", () => {
  test("골고루 하면 커지고, 같은 공부는 하루 한 번만 세요", () => {
    const p = seq("mx"); expect(finishAloud(p, "h").lines.join()).not.toContain("골고루");
    expect(finishPerson(p, 5).lines.join()).toContain(`+${MIX_PT[2]}P`); expect(finishPerson(p, 5).lines.join()).not.toContain("골고루");
    expect(finishBook(p, { first: true, star: 3, full: true, count: 1 }).lines.join()).toContain(`+${MIX_PT[3]}P`);
  });
  test("공부한 만큼 놀이 포인트가 커지고, 목표 선물은 이어서 올수록 커져요", () => {
    const p = seq("gm"), a = finishGame(p); p.dg = 3; expect(finishGame(p)).toBeGreaterThan(a);
    expect(goalPt(5)).toBeGreaterThan(goalPt(1)); expect(goalPt(99)).toBe(goalPt(7));
    expect(MISSION_PT.ok).toBeLessThan(MISSION_PT.good); expect(MISSION_PT.good).toBeLessThan(MISSION_PT.perfect);
  });
});

test("🎟️ 티켓은 5장까지 모으고, 선물로 더 많이 가진 티켓은 새 티켓을 받아도 줄지 않아요", () => {
  const p = blank("티켓"); p.tk = 4; addTicket(p); expect(p.tk).toBe(5); addTicket(p); expect(p.tk).toBe(5);
  p.tk = 12; addTicket(p); expect(p.tk).toBe(12);
});
