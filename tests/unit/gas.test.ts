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
