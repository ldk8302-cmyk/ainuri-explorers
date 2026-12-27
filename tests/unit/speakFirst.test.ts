/** 🎤 말하기: 말할 내용을 먼저 읽어 주지 않아요(아이가 먼저 읽고 확인해요) */
import { describe, it, expect } from "vitest";
import { readFileSync, writeFileSync } from "node:fs";
import { genLevel } from "../../src/quiz/levels";
import { voiceOf } from "../../src/quiz";
import { voiceHash, voiceKey, voiceParts } from "../../src/core/speech";
import type { Subj } from "../../src/quiz/types";

const n = (t: string) => ` ${t.toLowerCase().replace(/[^a-z0-9가-힣]+/g, " ").trim()} `;
const Q = new Map<string, any>();
for (const s of ["h", "e", "a"] as Subj[]) for (const hard of [false, true]) for (let lv = 1; lv <= 5; lv++) for (let i = 0; i < 2500; i++) { let q: any; try { q = genLevel(s, lv, -1, hard); } catch { break; } if (q?.f === "speak") Q.set(q.sub + q.x.say + (q.voice || ""), q); }

describe("🎤 말하기는 아이가 먼저", () => {
  it("문제를 읽어 줄 때 말할 내용이 들어 있지 않아요", () => {
    expect(Q.size).toBeGreaterThan(50);
    for (const q of Q.values()) expect(n(voiceOf(q).text), q.sub).not.toContain(n(q.x.say));
  });
  it("문제와 확인용 소리가 모두 녹음돼 있어요", () => {
    const ix = { en: new Set<string>(JSON.parse(readFileSync("public/voice/index.json", "utf8"))), ko: new Set<string>(["ko", "st"].flatMap((d) => JSON.parse(readFileSync(`public/voice/${d}/index.json`, "utf8")))) };
    const miss: Record<string, Record<string, string>> = { en: {}, ko: {} };
    const chk = (t: string, lang: string) => { const l = lang.startsWith("en") ? "en" : "ko", has = (x: string) => ix[l].has(voiceHash(x)); if (has(t)) return; for (const x of l === "en" ? voiceParts(t) : [t]) if (!has(x)) miss[l][voiceHash(x)] = voiceKey(x); };
    for (const q of Q.values()) { const v = voiceOf(q); chk(v.text, v.lang); chk(q.x.say, q.x.lang); }
    chk("먼저 큰소리로 읽어 보세요", "ko-KR");
    if (process.env.SPEAK_OUT) writeFileSync(process.env.SPEAK_OUT, JSON.stringify(miss));
    expect(miss).toEqual({ en: {}, ko: {} });
  });
});
