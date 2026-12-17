import { describe, it, expect } from "vitest";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

describe("apps-script-code.gs", () => {
  it("학급 코드 검사·저장·불러오기·정제", () => {
    const g = makeGas("우리반");
    expect(g.get("틀린코드")).toEqual({ error: "code" });
    expect(g.post(JSON.stringify({ c: "틀린코드", id: "p1", d: { n: "하준" } }))).toEqual({ error: "code" });
    const r = g.post(JSON.stringify({ c: "우리반", id: "pabc", d: { n: "<b>하준</b>", xp: 50, stars: 2, pt: 40, hc: 3, ht: 5, q: { e: [1, 2] }, done: 1, pg: 1, ts: 10, evil: "x", own: ["h_bob", "<script>"] } }));
    expect(r.ok).toBe(true);
    expect(g.rows.length).toBe(2);
    expect(g.rows[0]).toEqual(["id", "이름", "경험치", "별", "포인트", "한글레벨", "수학레벨", "정답 수", "완료 단계", "지도 진행", "마지막 저장", "data"]);
    const row = g.rows[1];
    expect(row[1]).toBe("b하준b");
    expect(row[7]).toBe(4); // 정답 수 = 3 + 1
    const all = g.get("우리반");
    expect(all.players.pabc.n).toBe("b하준b");
    expect(all.players.pabc.evil).toBeUndefined();
    expect(all.players.pabc.own).toEqual(["h_bob"]);
    // 같은 id 는 같은 줄을 고쳐 써요
    g.post(JSON.stringify({ c: "우리반", id: "pabc", d: { n: "하준", xp: 90, done: 2, ts: 20 } }));
    expect(g.rows.length).toBe(2);
    expect(g.get("우리반").players.pabc.xp).toBe(90);
    // 확실히 오래된 기록은 덮어쓰지 않아요
    const st = g.post(JSON.stringify({ c: "우리반", id: "pabc", d: { n: "하준", xp: 10, done: 1, ts: 5 } }));
    expect(st.stale).toBe(true);
    expect(g.get("우리반").players.pabc.xp).toBe(90);
    // 잘못된 id 거부
    expect(g.post(JSON.stringify({ c: "우리반", id: "../x", d: { n: "a" } }))).toEqual({ error: "id" });
  });
});

describe("apps-script-code.gs 3·4단계 필드", () => {
  it("형식별 정답률·티켓·스티커·출석·오늘의 목표를 지키고 이상한 값은 버려요", () => {
    const g = makeGas("우리반");
    g.post(JSON.stringify({ c: "우리반", id: "pq1", d: {
      n: "서윤", ts: 1,
      fq: { match: [3, 4], trace: [1, "x"], evil: [9, 9] }, tk: 500, stk: ["k1", "xg", "<b>", "toolongid"],
      att: ["2026-12-14", "2026-12-15", "bad", "2026-12-15", "<x>"], dg: 2, gk: 1, eq: { ht: "t_santa", ot: "o_hanbok" }, own: ["t_santa", "o_hanbok"]
    } }));
    const p = g.get("우리반").players.pq1;
    expect(p.fq).toEqual({ match: [3, 4], trace: [1, 0] });
    expect(p.tk).toBe(99);
    expect(p.stk).toEqual(["k1", "xg"]);
    expect(p.att).toEqual(["2026-12-14", "2026-12-15"]);
    expect(p.dg).toBe(2); expect(p.gk).toBe(1);
    expect(p.eq).toEqual({ ht: "t_santa", ot: "o_hanbok" });
  });
});

describe("apps-script-code.gs 캐릭터 지우기", () => {
  it("지우면 줄이 없어지고, 지우기 전 옛 기록은 다시 저장되지 않아요", () => {
    const g = makeGas("우리반");
    const post = (o: any) => g.post(JSON.stringify({ c: "우리반", ...o }));
    post({ id: "pa1", d: { n: "지아", xp: 50, done: 3, ts: 100 } });
    post({ id: "pa2", d: { n: "유하", xp: 20, done: 1, ts: 100 } });
    expect(g.rows.length).toBe(3);
    expect(post({ id: "pa1", del: 1 })).toEqual({ ok: true, deleted: "pa1" });
    expect(g.rows.length).toBe(2);
    const all = g.get("우리반");
    expect(all.players.pa1).toBeUndefined();
    expect(all.players.pa2.n).toBe("유하");
    expect(typeof all.deleted.pa1).toBe("number");
    // 다른 기기에 남아 있던 옛 기록(지운 시각 이전)은 받지 않아요
    expect(post({ id: "pa1", d: { n: "지아", xp: 60, done: 4, ts: 200 } }).error).toBe("deleted");
    expect(g.get("우리반").players.pa1).toBeUndefined();
    // 지운 뒤 같은 이름으로 새로 시작하면 다시 받아요
    expect(post({ id: "pa1", d: { n: "지아", xp: 0, done: 0, ts: Date.now() + 1000 } }).ok).toBe(true);
    const again = g.get("우리반");
    expect(again.players.pa1.xp).toBe(0);
    expect(again.deleted.pa1).toBeUndefined();
    // 잘못된 코드·id로는 지울 수 없어요
    expect(g.post(JSON.stringify({ c: "틀림", id: "pa2", del: 1 }))).toEqual({ error: "code" });
    expect(post({ id: "../x", del: 1 })).toEqual({ error: "id" });
    expect(g.get("우리반").players.pa2.n).toBe("유하");
  });
  it("점수 초기화(더 새 시각, 완료 단계 0)는 받아들여요", () => {
    const g = makeGas("우리반");
    const post = (o: any) => g.post(JSON.stringify({ c: "우리반", ...o }));
    post({ id: "pb1", d: { n: "로운", xp: 500, pt: 300, done: 9, ts: 100, own: ["h_bob"] } });
    expect(post({ id: "pb1", d: { n: "로운", xp: 0, pt: 0, done: 0, ts: 200, own: ["h_bob"] } }).ok).toBe(true);
    const p = g.get("우리반").players.pb1;
    expect([p.xp, p.pt, p.done]).toEqual([0, 0, 0]);
    expect(p.own).toEqual(["h_bob"]);
  });
});
