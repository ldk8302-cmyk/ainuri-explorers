/** 📚 단계별 수업: 여섯 과목 · 다섯 단계 모두 설명 → 눌러 보기 → 연습 → 퀴즈로 이어지는지 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { LESSONS, PAL, PU, RANG } from "../../src/data/lesson";
import { ending, hookOf } from "../../src/data/lesson/hook";
import { keyLines, recapPages } from "../../src/data/lesson/recap";
import type { LS } from "../../src/data/lesson/kit";
import { voiceHash } from "../../src/core/speech";
import { walkAll } from "./lessonWalk";

const IDS = ["h", "m", "e", "s", "a", "c"].flatMap((s) => [1, 2, 3, 4, 5].map((l) => s + l));
describe("단계별 수업", () => {
  test("30개 수업이 모두 있고, 설명과 연습이 함께 있어요", () => {
    expect(Object.keys(LESSONS)).toEqual(IDS);
    for (const id of IDS) {
      const P = LESSONS[id].pages; expect(new Set(P.map((p) => p.k)).size, id).toBe(P.length);
      expect(P.filter((p) => p.fig).length, id).toBeGreaterThanOrEqual(4);
      if (id !== "h5" && id !== "e5") expect(P.filter((p) => p.q).length, id).toBeGreaterThanOrEqual(2); // 말하기 · 읽기 단계는 동화책으로 이어져요
      for (const p of P) { expect(p.fig || p.q, `${id}/${p.k}`).toBeTruthy(); if (p.fig) expect(p.ask, `${id}/${p.k}`).toBeTruthy(); }
    }
  });
  test("2단계부터는 지난 단계 복습 한 문제로 시작하고, 끝에는 배운 쪽마다 정리하는 말이 있어요", () => {
    for (const id of IDS) {
      const P = LESSONS[id].pages; expect(P[0].k).toBe("skit"); expect(P.findIndex((p) => p.k === "rev"), id).toBe(id[1] === "1" ? -1 : 1);
      expect(recapPages(P).length, id).toBeGreaterThanOrEqual(4); for (const p of recapPages(P)) for (const t of keyLines(id, p)) expect(t, id + p.k).toBeTruthy();
    }
  });
  test("🧵 쪽마다 랑이가 다음을 궁금해하고, 이야기는 마무리와 다음 단계 예고로 끝나요", () => {
    for (const id of IDS) {
      const P = LESSONS[id].pages; const from = P.findIndex((p, i) => i && p.k !== "rev") + 1; // 첫 쪽은 상황극이 이어 줘요
      for (let i = from; i < P.length; i++) expect(hookOf(id, P, i), `${id}/${P[i].k}`).toMatch(/[?!.]$/);
      expect(new Set(P.map((_, i) => hookOf(id, P, i)).filter(Boolean)).size, id).toBe(P.length - from); // 같은 말을 되풀이하지 않아요
      const E = ending(id); expect(E.filter(Boolean).length, id).toBeGreaterThanOrEqual(id[1] === "5" ? 2 : 3);
    }
  });
  test("🔢 말하는 개수만큼 그림이 나와요(\"세 개\"라고 하면 정말 세 개)", () => {
    const N = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"]; let n = 0;
    for (const id of IDS) for (const p of LESSONS[id].pages) {
      const st: LS = { on: 0, t: -1, a: 0, b: 0, n: 0, ...p.init };
      p.lines.forEach((l, i) => {
        const x = typeof l === "string" ? { t: l } : l; Object.assign(st, "set" in x ? x.set : {}); st.on = i;
        const D = [...(p.fig?.(st) ?? "").matchAll(/data-n="(\d+)"/g)].map((m) => +m[1]), sum = D.reduce((a, b) => a + b, 0);
        for (const m of x.t.matchAll(/(?<!이름이 )(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열) ?(개|마리|명|송이|대|권|자루|켤레|장)/g)) if (D.length) { n++; expect([...D, sum], `${id}/${p.k} ${x.t}`).toContain(N.indexOf(m[1])); }
      });
    }
    expect(n).toBeGreaterThanOrEqual(4);
  });
  test("연습은 그 단계 퀴즈와 같은 문제이고, 소리 내어 읽는 문제는 없어요", () => {
    for (const id of IDS) for (const p of LESSONS[id].pages) if (p.q) for (let i = 0; i < 4; i++) { const q = p.q(); expect(q.sub, id + p.k).toBeTruthy(); expect(["speak", "anim"]).not.toContain(q.f); }
  });
  test("그림이 모두 있고, 카드마다 눌렀을 때 할 말이 있어요", () => {
    const miss = new Set<string>();
    walkAll((h, at) => {
      for (const m of h.matchAll(/(?:src|href)="(art\/[^"]+)"/g)) if (!existsSync("public/" + m[1])) miss.add(at + " " + m[1]);
      expect(h, at).not.toMatch(/undefined|NaN|\[object/);
    });
    for (const p of Object.values(PAL)) for (const f of [p.bg, ...Object.values(p.face)]) if (!existsSync("public/" + f)) miss.add(f);
    for (const f of [...Object.values(PU), ...Object.values(RANG)]) if (!existsSync("public/" + f)) miss.add(f);
    expect([...miss]).toEqual([]);
  });
  test("Pu언니와 랑이가 여러 수업에 나와요", () => {
    const at = new Set<string>(); walkAll((h, a) => { if (/ch-pu-|museum\/tiger/.test(h)) at.add(a.split("/")[0]); });
    expect(at.size).toBeGreaterThanOrEqual(8);
  });
  test("코로 그림과 이름은 수업에 남아 있지 않아요(짝꿍은 랑이 하나로)", () => {
    for (const x of walkAll((h, a) => expect(h, a).not.toMatch(/art\/koro|stickers\/r\d/))) expect(x.t, x.id + x.k).not.toMatch(/코로(?! (냄새|찾|땅))/);
  });
  test("말은 짧고, 모두 녹음돼 있어요(한국어: 학습방 목소리 · 영어: 원래 목소리)", () => {
    const all = walkAll(), st = new Set(JSON.parse(readFileSync("public/voice/st/index.json", "utf8")) as string[]), en = new Set(JSON.parse(readFileSync("public/voice/index.json", "utf8")) as string[]);
    for (const x of all) { expect(x.t.length, x.t).toBeLessThanOrEqual(62); if (!x.en) expect(x.t, `${x.id}/${x.k}`).not.toMatch(/[A-Za-z<>□→]/); }
    const need: Record<string, string> = {};
    for (const x of all) if (x.t && !x.en && (!st.has(voiceHash(x.t)) || !existsSync(`public/voice/st/${voiceHash(x.t)}.mp3`))) need[voiceHash(x.t)] = x.t;
    if (process.env.LESSON_OUT) { writeFileSync(process.env.LESSON_OUT, JSON.stringify(need, null, 1)); writeFileSync(process.env.LESSON_OUT + ".all", all.map((x) => `${x.id}/${x.k}\t${x.en ? "EN " : ""}${x.t}\t${x.s ?? ""}`).join("\n")); }
    expect([...new Set(all.filter((x) => x.en && !en.has(voiceHash(x.t))).map((x) => `${x.id}/${x.k} ${x.t}`))], "영어").toEqual([]);
    expect(Object.values(need), "한국어").toEqual([]);
  });
});
