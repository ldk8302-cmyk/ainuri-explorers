import { describe, it, expect } from "vitest";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

describe("apps-script-code.gs", () => {
  it("모든 반 목록(op=cls)은 관리자 비밀번호 TEACHER_PIN 으로만 받아요", () => {
    const g = makeGas("blue");
    Object.assign(g.props, { CLASS_NAME: "파랑새반", CLASSES: "해님반=sun2027", TEACHER_PIN: "7777", "TEACHER_PIN_해님반": "1111" });
    expect(g.get("blue", { pin: "7777", op: "cls", id: "*" }).classes).toEqual([["blue", "파랑새반"], ["together", "모두의반"], ["sun2027", "해님반"]]);
    expect(g.get("blue", { pin: "0000", op: "cls", id: "*" })).toEqual({ error: "pin", wait: false });
    expect(g.get("sun2027", { pin: "1111", op: "cls", id: "*" })).toEqual({ error: "master" });
    g.props["TEACHER_PIN_해님반"] = "7777"; // 우연히 같아도 반 비밀번호로는 안 돼요
    expect(g.get("sun2027", { pin: "7777", op: "cls", id: "*" })).toEqual({ error: "master" });
  });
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

describe("apps-script-code.gs 아이템 · 스티커 칸", () => {
  it("아이템 500개 · 스티커 300개까지 기억하고, 기록이 길어도 시트 한 칸(5만 자)을 넘지 않아요", () => {
    const g = makeGas("우리반"), L = "abcdefghijklmnopqrstuvwxyz";
    const own = Array.from({ length: 500 }, (_, i) => "o_" + "abcdefghijklmnop" + L[i % 26] + L[Math.floor(i / 26)]), stk = Array.from({ length: 300 }, (_, i) => "z" + (100 + i));
    const seen = Array.from({ length: 1500 }, (_, i) => "q".repeat(34) + (1000 + i));
    g.post(JSON.stringify({ c: "우리반", id: "pbig", d: { n: "부자", ts: 1, own, stk, seen } }));
    const p = g.get("우리반").players.pbig;
    expect(p.own).toEqual(own); expect(p.stk).toEqual(stk);
    expect(JSON.stringify(p).length).toBeLessThan(50000); expect(p.seen.at(-1)).toBe(seen.at(-1));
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
    expect(post({ id: "pb1", d: { n: "로운", xp: 0, pt: 0, done: 0, ts: 200, rz: 200, own: ["h_bob"] } }).ok).toBe(true);
    const p = g.get("우리반").players.pb1;
    expect([p.xp, p.pt, p.done]).toEqual([0, 0, 0]);
    expect(p.own).toEqual(["h_bob"]);
  });
});

describe("apps-script-code.gs 선생님 비밀번호", () => {
  it("TEACHER_PIN 과 같아야 열리고, 여러 번 틀리면 잠깐 막아요", () => {
    const g = makeGas("우리반");
    expect(g.get("우리반", { pin: "1234" })).toEqual({ pin: false, unset: true });
    g.props.TEACHER_PIN = "7788";
    expect(g.get("틀림", { pin: "7788" })).toEqual({ error: "code" });
    expect(g.get("우리반", { pin: "7788" })).toEqual({ pin: true });
    expect(g.get("우리반", { pin: " 7788 " })).toEqual({ pin: true });
    const r = g.get("우리반", { pin: "1111" });
    expect(r).toEqual({ pin: false });
    expect(r.players).toBeUndefined(); // 비밀번호 확인 때는 기록을 주지 않아요
    for (let i = 0; i < 4; i++) g.get("우리반", { pin: "0000" });
    expect(g.get("우리반", { pin: "7788" })).toEqual({ pin: false, wait: true });
    // 비밀번호는 기록 불러오기 응답에 들어가지 않아요
    const all = g.get("우리반"); delete all.at; // 시간값에 우연히 같은 숫자가 들어갈 수 있어요
    expect(JSON.stringify(all)).not.toContain("7788");
  });
});

describe("apps-script-code.gs 기록 합치기", () => {
  it("새 기기의 빈 기록은 진행이 많은 기록을 덮어쓰지 못해요 · 초기화는 돼요 · 초기화 전 옛 기록은 안 돼요", () => {
    const g = makeGas("우리반");
    const post = (d: any) => g.post(JSON.stringify({ c: "우리반", id: "pg1", d: { n: "지아", ...d } }));
    expect(post({ g: "f", xp: 800, done: 12, ts: 100 }).ok).toBe(true);
    // 다른 기기에서 처음 들어와 만든 빈 기록(더 최근 시각)
    expect(post({ g: "m", xp: 0, done: 0, ts: 500 }).stale).toBe(true);
    expect(g.get("우리반").players.pg1.g).toBe("f");
    expect(g.get("우리반").players.pg1.done).toBe(12);
    // 더 많이 한 기록은 시각이 옛날이어도 받아요(연결 전 기기 기록 올리기)
    expect(post({ g: "f", xp: 900, done: 13, ts: 50 }).ok).toBe(true);
    // 점수 초기화(rz)
    expect(post({ g: "f", xp: 0, done: 0, ts: 600, rz: 600 }).ok).toBe(true);
    expect(g.get("우리반").players.pg1.done).toBe(0);
    // 초기화 전 기록을 가진 기기가 올리면 막아요
    expect(post({ g: "f", xp: 900, done: 13, ts: 700, rz: 0 }).stale).toBe(true);
    expect(g.get("우리반").players.pg1.rz).toBe(600);
    // 초기화 뒤에 더 한 기록은 받아요
    expect(post({ g: "f", xp: 30, done: 1, ts: 800, rz: 600 }).ok).toBe(true);
  });
  it("서버에 없던 기록은 그대로 저장돼요", () => {
    const g = makeGas("우리반");
    expect(g.post(JSON.stringify({ c: "우리반", id: "pg2", d: { n: "유하", g: "f", xp: 40, done: 2, ts: 1 } })).ok).toBe(true);
  });
});

describe("apps-script-code.gs 학급 코드 파라미터", () => {
  it("?k= 로 받아요(예전 ?c= 도 돼요)", () => {
    const g = makeGas("우리반");
    g.post(JSON.stringify({ c: "우리반", id: "pk1", d: { n: "도현", ts: 1 } }));
    expect(g.get("", { k: "우리반" }).players.pk1.n).toBe("도현");
    expect(g.get("우리반").players.pk1.n).toBe("도현");
    expect(g.get("", { k: "틀림" })).toEqual({ error: "code" });
    g.props.TEACHER_PIN = "4321";
    expect(g.get("", { k: "우리반", pin: "4321" })).toEqual({ pin: true });
  });
});

describe("apps-script-code.gs 11단계: 지역별 지도 진행", () => {
  it("rg(지역마다 0~4)를 저장하고 이상한 값은 버려요", () => {
    const g = makeGas("우리반");
    g.post(JSON.stringify({ c: "우리반", id: "prg1", d: { n: "지도", ts: 1, pg: 6, rg: "0420004" } }));
    expect(g.get("우리반").players.prg1.rg).toBe("0420004");
    expect(g.get("우리반").players.prg1.pg).toBe(6);
    g.post(JSON.stringify({ c: "우리반", id: "prg2", d: { n: "나쁜값", ts: 1, rg: "45<x>" } }));
    expect(g.get("우리반").players.prg2.rg).toBe("");
    g.post(JSON.stringify({ c: "우리반", id: "prg3", d: { n: "긴값", ts: 1, rg: "4".repeat(61) } }));
    expect(g.get("우리반").players.prg3.rg).toBe("");
  });
});

describe("apps-script-code.gs 반마다 선생님 이름", () => {
  it("선생님 화면에서 저장하면 그 반에만, 비밀번호가 맞아야 해요", () => {
    const g = makeGas("blue");
    Object.assign(g.props, { TEACHER_PIN: "7788", CLASSES: "해님반=sun2027" });
    expect(g.get("blue").tea).toEqual(["", ""]);
    expect(g.get("sun2027", { pin: "0000", op: "tea", id: "*", t0: "민지", t1: "수진" }).error).toBe("pin");
    expect(g.get("sun2027", { pin: "7788", op: "tea", id: "*", t0: "민지 선생님<b>", t1: "" })).toEqual({ ok: true, tea: ["민지", ""] });
    expect(g.get("sun2027").tea).toEqual(["민지", ""]);
    expect(g.get("blue").tea).toEqual(["", ""]); // 다른 반은 그대로
    expect(g.props["TEACHERS_해님반"]).toBe('["민지",""]');
    // 스크립트 속성에 직접 써도 돼요("소미, 향경")
    g.props.TEACHERS = "소미, 향경 선생님";
    expect(g.get("blue").tea).toEqual(["소미", "향경"]);
  });
});

describe("apps-script-code.gs 23단계: 모두의반 · 반 만들기", () => {
  it("together 코드로 누구나 들어와요(따로 시트) · OPEN_CLASS=off 면 막혀요", () => {
    const g = makeGas("우리반");
    expect(g.post(JSON.stringify({ c: "together", id: "pt1", d: { n: "하늘", ts: 1 } })).ok).toBe(true);
    const all = g.get("together");
    expect(all.cls).toBe("모두의반");
    expect(all.players.pt1.n).toBe("하늘");
    expect(g.sheets["players_모두의반"].rows.length).toBe(2);
    expect(g.rows.length).toBe(0); // 기존 반 시트와 섞이지 않아요
    g.props.OPEN_CLASS = "off";
    expect(g.get("together")).toEqual({ error: "code" });
  });
  it("반 이름·비밀번호로 새 반을 만들고, 그 코드로 들어가고, 선생님 화면은 그 비밀번호로 열려요", () => {
    const g = makeGas("우리반");
    const mk = (n: string, pin: string) => g.get("", { mk: "1", n, pin });
    expect(mk("가", "1234")).toEqual({ error: "name" });
    expect(mk("햇살반", "12")).toEqual({ error: "pin" });
    expect(mk("모두의반", "1234")).toEqual({ error: "dup" });
    const r = mk("<b>햇살반</b>", "4321");
    expect(r.ok).toBe(true);
    expect(r.name).toBe("b햇살반b");
    const r2 = mk("햇살반", "4321");
    expect(r2.ok).toBe(true);
    expect(r2.code).toMatch(/^[a-z]+\d{3}$/);
    expect(mk("햇살반", "1111")).toEqual({ error: "dup" });
    expect(g.get(r2.code).cls).toBe("햇살반");
    expect(g.get(r2.code, { pin: "4321" })).toEqual({ pin: true });
    expect(g.get(r2.code, { pin: "0000" }).pin).toBe(false);
    expect(g.props.MADE_CLASSES).toContain("햇살반=" + r2.code);
    g.props.MAKE_CLASS = "off";
    expect(mk("달빛반", "1234")).toEqual({ error: "off" });
  });
  it("하루에 너무 많이 만들 수 없어요", () => {
    const g = makeGas("우리반");
    for (let i = 0; i < 30; i++) expect(g.get("", { mk: "1", n: "반" + i + "번", pin: "1234" }).ok).toBe(true);
    expect(g.get("", { mk: "1", n: "넘치는반", pin: "1234" })).toEqual({ error: "many" });
  });
});
