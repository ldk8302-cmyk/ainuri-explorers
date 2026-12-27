/** ⭐ 단계마다 별 다섯 개 모으기 */
import { describe, it, expect, beforeEach } from "vitest";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { blank, LS0, normalize } from "../../src/game/player";
import { recordLv, starsOf, STAR_REWARD, LV_REWARD } from "../../src/game/levels";
import { starSay, nextPics } from "../../src/ui/play";
import { voiceHash, voiceKey } from "../../src/core/speech";

describe("⭐ 별 다섯 개", () => {
  beforeEach(() => { try { localStorage.clear(); } catch { /* */ } });
  it("80점을 넘을 때마다 하나, 다섯 개면 선물 한 번 · 그다음엔 더 늘지 않아요", () => {
    const p = blank("s1"); expect(starsOf(p, "m", 1)).toBe(0);
    expect(recordLv(p, "m", 1, 70)).toMatchObject({ stars: 0 }); expect(starsOf(p, "m", 1)).toBe(0);
    const a = recordLv(p, "m", 1, 80); expect(a).toMatchObject({ stars: 1, star: true, first: true, pt: LV_REWARD });
    for (const n of [2, 3, 4]) { const r = recordLv(p, "m", 1, 90); expect(r).toMatchObject({ stars: n, star: true }); expect(r.full).toBeUndefined(); expect(r.lines).toContain(`⭐ 1단계 별 ${n}/5`); }
    const pt = p.pt, r = recordLv(p, "m", 1, 80); expect(r.full).toBe(true); expect(p.pt - pt).toBe(STAR_REWARD); expect(r.pt).toBe(STAR_REWARD);
    const pt2 = p.pt, z = recordLv(p, "m", 1, 90); expect(z.star).toBeUndefined(); expect(z.stars).toBe(5); expect(p.pt).toBe(pt2);
    expect(starsOf(p, "m", 2)).toBe(0); expect(starsOf(p, "m", 1, true)).toBe(0); // 다른 단계 · 도전은 따로
  });
  it("도전도 따로 모으고, 예전에 메달을 받은 단계는 별 1개부터", () => {
    const p = blank("s2"); recordLv(p, "c", 5, 80, true); expect(starsOf(p, "c", 5, true)).toBe(1); expect(starsOf(p, "c", 5)).toBe(0);
    p.lp = "1" + "2" + "0".repeat(14); p.ls = LS0; expect(starsOf(p, "h", 1)).toBe(1); expect(recordLv(p, "h", 1, 85).stars).toBe(2);
  });
  it("저장했다 읽어도 그대로, 이상한 값은 처음 값으로 · 서버도 같은 규칙", () => {
    const p = blank("s3"); recordLv(p, "e", 3, 100); expect(normalize("s3", JSON.parse(JSON.stringify(p))).ls).toBe(p.ls);
    expect(normalize("s3", { ...p, ls: "x" }).ls).toBe(LS0); expect(readFileSync("apps-script-code.gs", "utf8")).toContain("ls: /^[0-5]{60}$/");
  });
  it("다음 문제 그림은 아직 안 풀어 본 문제에서 서로 다르게", () => {
    const p = blank("s4"); for (const s of ["h", "m", "e", "s", "a", "c"] as const) for (const lv of [1, 3]) { const x = nextPics(p, s, lv); expect(new Set(x).size).toBe(x.length); expect(x.length).toBeLessThanOrEqual(3); }
    expect(nextPics(p, "e", 2).length).toBe(3);
  });
  it("누리가 하는 말이 모두 녹음돼 있어요", () => {
    const L = [{ stars: 0 }, { stars: 5 }, { stars: 5, star: true, full: true }, ...[1, 2, 3, 4].map((stars) => ({ stars, star: true }))].map(starSay), has = (t: string) => ["st", "ko"].some((d) => JSON.parse(readFileSync(`public/voice/${d}/index.json`, "utf8")).includes(voiceHash(t)) && existsSync(`public/voice/${d}/${voiceHash(t)}.mp3`)); // 학습방에서는 st → ko 차례로 찾아요
    const miss = Object.fromEntries(L.filter((t) => !has(t)).map((t) => [voiceHash(t), voiceKey(t)]));
    if (process.env.STAR_OUT) writeFileSync(process.env.STAR_OUT, JSON.stringify(miss));
    expect(miss).toEqual({});
  });
});
