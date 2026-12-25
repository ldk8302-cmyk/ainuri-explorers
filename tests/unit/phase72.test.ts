import { describe, it, expect } from "vitest";
import { existsSync, statSync } from "fs";
import { INSTS, instFiles } from "../../src/core/sound";
import { HIT_SAMPLES, INST_SAMPLES } from "../../src/data/instSamples";
import { ART } from "../../src/quiz/lvart";
import { ART_H } from "../../src/quiz/lvartH";
import { ACT_POSE, poseImg, type Pose } from "../../src/quiz/codeKit";
import { COD } from "../../src/quiz/lvcode";
import { COD_H } from "../../src/quiz/lvcodeH";
import { TUNES } from "../../src/data/tunes";

const OCT: Record<string, number> = { xylo: 12, recorder: 12, guitar: -12 };
describe("72단계: 실제 악기 녹음", () => {
  it("악기마다 녹음 파일이 있고, 적어 둔 파일이 모두 있어요", () => {
    for (const i of INSTS) expect(instFiles(i).length, i).toBeGreaterThan(0);
    const all = [...Object.values(INST_SAMPLES).flat().map((x) => x[0]), ...HIT_SAMPLES.map((x) => "hit-" + x)];
    for (const f of all) { const p = `public/audio/inst/${f}.mp3`; expect(existsSync(p), p).toBe(true); expect(statSync(p).size).toBeLessThan(60_000); }
  });
  it("문제에 나오는 모든 소리에 녹음이 있고, 음은 두 음(반음 4개) 안에서만 맞춰요", () => {
    const words = new Set<string>();
    for (const r of [...ART, ...ART_H, ...COD, ...COD_H].flat()) for (let i = 0; i < 25; i++) for (const m of JSON.stringify(r.g()).matchAll(/"((?:then|seq|hits|note|hit|mel|multi|rhy):[^"\\]+)"/g)) words.add(m[1]);
    expect(words.size).toBeGreaterThan(50); const far = new Set<string>();
    const ck = (i: string, m: number) => { const w = m + (OCT[i] || 0), d = Math.min(...INST_SAMPLES[i].map((x) => Math.abs(x[1] - w))); if (d > 4) far.add(`${i} ${m}`); };
    for (const w of words) {
      expect(instFiles(w).length, w).toBeGreaterThan(0);
      for (const p of w.replace(/^then:/, "").split(";").map((x) => x.split(":"))) {
        if (p[0] === "seq") p[3].split(",").forEach((x) => x[0] !== "-" && ck(p[1], parseInt(x)));
        if (p[0] === "note") ck(p[1], +p[2]);
        if (p[0] === "mel") TUNES[p[1]].n.forEach((x) => ck(p[2] || "piano", x[0]));
      }
    }
    expect([...far]).toEqual([]);
  });
  it("로봇 동작 그림이 모두 있어요", () => {
    for (const p of ["R", "L", "U", "D", "jump", "sit", "wave", "dance", "sleep", "cheer", "wow", "dizzy", ...Object.values(ACT_POSE)] as Pose[]) expect(existsSync("public/" + poseImg("robot", p)), p).toBe(true);
  });
});
