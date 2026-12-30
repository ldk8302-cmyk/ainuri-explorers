/** 🔧 전체 점검에서 찾은 여섯 가지: 백업에 섞인 다른 정보 · 저절로 오르던 단계 · 맞는 말이 오답 · 책 기록 · 놀이 되돌리기 · 안내와 실제가 다른 것 */
import { beforeEach, describe, expect, test, vi } from "vitest";
vi.hoisted(() => { const on = { addEventListener() { /* */ } }; (globalThis as any).document ??= { ...on, documentElement: {} }; (globalThis as any).window ??= { ...on }; }); // 책 화면 파일은 열릴 때 화면을 찾아요
import { applyBackup, makeBackup, type Backup } from "../../src/core/backup";
import { today } from "../../src/core/util";
import { TK_MAX } from "../../src/config";
import { booksOf } from "../../src/game/books";
import { addBonusPlay, addHints, bonusPlay, giveHints, giveTicket, goalStep, keepPlay, PLAY_BONUS_MAX, playLeft, ticketTip, usePlay } from "../../src/game/extras";
import { GONE, readCount } from "../../src/game/hub";
import { lvOf, setLv } from "../../src/game/levels";
import { missionReward } from "../../src/game/missions";
import { blank, normalize } from "../../src/game/player";
import { finishStage, startStage } from "../../src/game/stage";
import { PLAY, playRows, qA } from "../../src/quiz/arts";
import { qH, SO } from "../../src/quiz/hangul";
import { coinQ } from "../../src/quiz/moneyq";
import { st } from "../../src/store";
import { readBooks } from "../../src/ui/stories";
import { newsModal } from "../../src/ui/views";

const M = new Map<string, string>();
(globalThis as any).localStorage = { getItem: (k: string) => M.get(k) ?? null, setItem: (k: string, v: string) => void M.set(k, String(v)), removeItem: (k: string) => void M.delete(k), key: (i: number) => [...M.keys()][i] ?? null, get length() { return M.size; }, clear: () => M.clear() };
const mk = (id: string) => normalize(id, { ...blank(id), n: "하준", day: today() });
/** 오늘 선생님 미션은 이미 했다고 두어요(날마다 바뀌는 미션 선물이 섞이지 않게) */
const quiet = (id: string) => { const p = mk(id); p.th = p.tm = p.tj = 1; return p; };
beforeEach(() => { M.clear(); st.P = {}; st.me = null; });

describe("1. 백업에는 내 것만", () => {
  const ME = "pme1", YOU = "pyou2";
  const fill = () => {
    for (const k of ["kk-adm", "kk-admoff", "kk-tpin", "kk-tpw", "kk-tch", "kk-orph", "kk-cls", "kk-p"]) M.set(k, "비밀");
    M.set("kk-pw", JSON.stringify({ [ME]: "내것", [YOU]: "남의것" })); M.set("kk-pwok", JSON.stringify([YOU, ME]));
    for (const id of [ME, YOU]) for (const k of ["kk-bk-", "kk-gal-", "kk-care-", "kk-arc-"]) M.set(k + id + (k === "kk-arc-" ? "-mole" : ""), id);
    M.set("kk-par", "{}"); M.set("kk-par-box", "1"); M.set("kk-study", "{}"); M.set("kk-gal-__op", "관리자");
    st.me = ME; st.P[ME] = mk(ME);
  };
  test("관리자 · 선생님 정보와 다른 친구 기록은 넣지 않고, 내 기록과 기기 설정은 그대로 넣어요", () => {
    fill(); const kv = makeBackup()!.kv;
    expect(Object.keys(kv).sort()).toEqual(["kk-arc-pme1-mole", "kk-bk-pme1", "kk-care-pme1", "kk-gal-pme1", "kk-par", "kk-par-box", "kk-pw", "kk-pwok", "kk-study"]);
    expect(JSON.stringify(kv)).not.toMatch(/비밀|남의것|pyou2|관리자/);
    expect(JSON.parse(kv["kk-pw"])).toEqual({ [ME]: "내것" }); expect(JSON.parse(kv["kk-pwok"])).toEqual([ME]);
  });
  test("예전에 만든 백업을 불러와도 이 기기의 관리자 정보 · 다른 친구 기록 · 비밀번호를 덮어쓰지 않아요", () => {
    M.set("kk-adm", "이 기기"); M.set("kk-bk-" + YOU, "이 기기"); M.set("kk-pw", JSON.stringify({ [YOU]: "이 기기" })); M.set("kk-pwok", JSON.stringify([YOU]));
    applyBackup({ app: "ainuri", v: 1, at: 1, me: ME, n: "하준", p: mk(ME), kv: { "kk-adm": "옛것", "kk-tpin": "옛것", "kk-orph": "옛것", ["kk-bk-" + YOU]: "옛것", ["kk-bk-" + ME]: "내 책", "kk-pw": JSON.stringify({ [ME]: "내것", [YOU]: "옛것" }), "kk-pwok": JSON.stringify([ME, "pthree"]) } } as Backup);
    expect(M.get("kk-adm")).toBe("이 기기"); expect(M.has("kk-tpin")).toBe(false); expect(M.has("kk-orph")).toBe(false);
    expect(M.get("kk-bk-" + YOU)).toBe("이 기기"); expect(M.get("kk-bk-" + ME)).toBe("내 책");
    expect(JSON.parse(M.get("kk-pw")!)).toEqual({ [YOU]: "이 기기", [ME]: "내것" }); expect(JSON.parse(M.get("kk-pwok")!)).toEqual([YOU, ME]);
  });
});

describe("2. 학습방 단계는 아이가 고른 그대로", () => {
  test("모험이나 도전 골고루를 잘해도 국어 · 수학 단계가 바뀌지 않아요", () => {
    const p = quiet("plv"); setLv(p, "h", 2); setLv(p, "m", 1);
    for (let i = 0; i < 4; i++) { const S = startStage(p, "x", true, undefined, 0); S.pts = 100; const r = finishStage(S, p); expect(r.levelUp).toBe(false); expect(r.ev).not.toContain("⬆️ 레벨 업"); }
    const H = startStage(p, "h", false, undefined, -1, 0, true); H.pts = 90; finishStage(H, p);
    expect([lvOf(p, "h"), lvOf(p, "m")]).toEqual([2, 1]);
  });
  test("학습방 단계를 처음 습득하면 레벨 업 스티커(한 번만)", () => {
    const p = quiet("plv2"), go = () => { const S = startStage(p, "s", false, undefined, -1, 1); S.pts = 90; return finishStage(S, p); };
    const r = go(); expect(r.levelUp).toBe(true); expect(p.stk).toContain("xl"); expect(r.lines.join()).toContain("레벨 업");
    expect(go().levelUp).toBe(false);
  });
});

describe("3. 맞는 말은 틀린 보기로 내지 않아요", () => {
  const hits = <T,>(f: () => T, ok: (q: T) => boolean, n = 30000) => { const L: T[] = []; for (let i = 0; i < n; i++) { const q = f(); if (ok(q)) L.push(q); } expect(L.length).toBeGreaterThan(20); return L; };
  test("악기: 북 ↔ 실로폰 · 캐스터네츠, 트럼펫 ↔ 리코더가 한 문제에 함께 나오지 않아요", () => {
    const hit = ["두드려서", "채로 두드려서", "맞부딪쳐서"], blow = ["입으로 불어서", "구멍을 막고 불어서"], n = (L: string[], G: string[]) => L.filter((x) => G.includes(x)).length;
    for (const q of hits(() => qA(3), (x) => /어떻게 소리를 낼까요/.test(x.sub))) { if (hit.includes(q.ans)) expect(n(q.opts!, hit)).toBe(1); if (blow.includes(q.ans)) expect(n(q.opts!, blow)).toBe(1); expect(q.opts!.length).toBeGreaterThanOrEqual(3); }
    for (let i = 0; i < 500; i++) { const w = playRows(4).map((r) => r[2]); expect(w.length).toBe(4); expect(n(w, hit)).toBeLessThanOrEqual(1); expect(n(w, blow)).toBeLessThanOrEqual(1); }
    expect(PLAY.length).toBeGreaterThan(6);
  });
  test("동물 움직임: 토끼 ↔ 캥거루, 뱀 ↔ 거북이", () => {
    const G = [["깡충깡충 뛰어요", "껑충껑충 뛰어요"], ["구불구불 기어요", "엉금엉금 기어요"]], A = [["토끼", "캥거루"], ["뱀", "거북이"]];
    for (const q of hits(() => qA(1), (x) => (x.opts || []).some((o) => G.flat().includes(o)) || G.flat().some((g) => String(x.sub + x.big).includes(g)))) {
      for (const g of G) if (g.includes(q.ans)) expect(q.opts!.filter((o) => g.includes(o))).toEqual([q.ans]);
      for (const g of A) if (g.some((a) => q.ans.endsWith(a))) expect(q.opts!.filter((o) => g.some((a) => o.endsWith(a)))).toEqual([q.ans]);
    }
  });
  test("문장 순서: 움직임 말이 맨 끝에 오는 문장은 정답 하나뿐이에요", () => {
    const ends = SO.map((s) => s[s.length - 1]), whole = new Set(SO.map((s) => s.join(" ")));
    for (const q of hits(() => qH(4), (x) => whole.has(x.ans))) expect(q.opts!.filter((o) => ends.some((e) => o.endsWith(" " + e))), q.opts!.join(" / ")).toEqual([q.ans]);
  });
  test("지폐는 ‘몇 장과’, 동전은 ‘몇 개와’", () => {
    for (const q of hits(() => coinQ(3), (x) => x.t === "t:mswap", 3000)) { expect(q.sub).toMatch(/몇 (장과|개와) 같을까요/); expect(q.ans.endsWith(q.sub.includes("장과") ? "장" : "개")).toBe(true); }
  });
});

describe("4. 읽은 책은 어느 기기에서나 같아요", () => {
  test("다른 기기에서 읽은 책도 세고, 처음 읽은 책으로 치지 않아요(책장에서 뺀 책은 세지 않아요)", () => {
    const gone = [...GONE][0], p = mk("pbk"); p.bk = { dino: 3, [gone]: 2 }; st.P[p.id] = p; M.set("kk-bk-" + p.id, JSON.stringify({ peter: 1 }));
    expect(readCount(p)).toBe(Object.keys(booksOf(p)).filter((k) => !GONE.has(k)).length); expect(readCount(p)).toBeGreaterThanOrEqual(1);
    expect(readBooks(p.id)).toEqual(booksOf(p)); expect(readBooks(p.id).dino).toBe(3);
    expect(readBooks("pnobody")).toEqual({});
  });
});

describe("5. 놀이를 바로 그만두면", () => {
  test("쓴 놀이 기회(충전 · 보너스)를 그대로 되돌려요", () => {
    const id = "pgm"; addBonusPlay(id); const full = playLeft(id);
    let back = keepPlay(id); expect(usePlay(id)).toBe(true); expect(playLeft(id)).toBe(full - 1); back(); expect(playLeft(id)).toBe(full);
    while (playLeft(id) > 1) usePlay(id);
    back = keepPlay(id); expect(bonusPlay(id)).toBe(1); expect(usePlay(id)).toBe(true); expect(bonusPlay(id)).toBe(0); back(); expect(bonusPlay(id)).toBe(1);
  });
});

describe("6. 보이는 선물 = 진짜 받는 선물", () => {
  test("티켓 · 힌트 · 놀이 기회가 가득이면 +1이라고 하지 않아요", () => {
    const p = mk("pf"); p.tk = TK_MAX; p.bh = 20;
    expect(giveTicket(p)).not.toContain("+"); expect(giveHints(p, 2)).not.toContain("+"); expect([p.tk, p.bh]).toEqual([TK_MAX, 20]);
    p.bh = 19; expect(giveHints(p, 2)).toContain("+1"); expect(addHints(p, 1)).toBe(0);
    expect(missionReward(p, 100)).not.toContain("티켓 +1");
    expect(goalStep(p)).toEqual([]); for (let i = 0; i < 2; i++) { const l = goalStep(p); expect(l).toHaveLength(1); expect(l[0]).toContain("가득"); expect(l[0]).not.toMatch(/티켓 \+1|🎟️ \+1/); }
    for (let i = 0; i < PLAY_BONUS_MAX; i++) expect(addBonusPlay(p.id)).toBe(true); expect(addBonusPlay(p.id)).toBe(false);
  });
  test("찍어서 이긴 도전 보스에는 🎟️를 보여 주지 않고, 잘 풀면 진짜로 한 장 줘요", () => {
    const boss = (guess: boolean) => { M.clear(); const p = quiet(guess ? "pb1" : "pb2"); p.rg = "4".repeat(18) + "3"; p.pg = 75; const S = startStage(p, "x", true, undefined, 18); expect([S.hard, S.boss]).toEqual([true, true]); S.pts = 90; if (guess) S.gs = 99; const was = p.tk, r = finishStage(S, p); return { r, got: p.tk - was, t: r.lines.filter((l) => /도전 보스/.test(l)).join(" ") }; };
    const a = boss(true); expect(a.r.noTk).toBe(true); expect(a.got).toBe(0); expect(a.t).not.toContain("🎟️");
    const b = boss(false); expect(b.r.noTk).toBeFalsy(); expect(b.got).toBeGreaterThanOrEqual(1); expect(b.t).toContain("🎟️ 티켓 +1");
  });
  test("티켓이 없을 때 안내는 오늘 아직 받을 수 있는 길만 말해요", () => {
    const p = mk("pt"); expect(ticketTip(p)).toContain("2번 더"); goalStep(p); expect(ticketTip(p)).toContain("1번 더");
    goalStep(p); expect(ticketTip(p)).toContain("1번 더"); goalStep(p); expect(ticketTip(p)).toContain("선생님 미션");
    p.th = p.tm = 1; expect(ticketTip(p)).toContain("100점"); M.set("kk-et-pt", today()); expect(ticketTip(p, true)).toMatch(/내일.*포인트로/);
  });
  test("처음 온 친구의 소식 창에는 지난 소식이 없고, 오래 쉰 친구에게는 있어요", () => {
    const n = (h: string) => (h.match(/<li/g) || []).length; expect(newsModal()).not.toContain("지난 소식"); expect(n(newsModal())).toBe(7);
    expect(newsModal("12")).toContain("지난 소식"); expect(n(newsModal("12"))).toBeGreaterThan(20);
  });
});
