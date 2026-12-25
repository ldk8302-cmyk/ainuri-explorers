/**
 * 퀴즈 자동 점검(7단계 검증)
 * - 정답이 보기 안에 딱 하나인지 · 보기 중복 · 그림/질문/읽어 줄 말이 빠진 문제
 * - 과목·단계·형식별 문제 수와 서로 다른 문제 수(중복 비율)
 * AUDIT_OUT=파일 로 실행하면 표를 마크다운으로 저장해요.
 */
import { describe, it, expect } from "vitest";
import { writeFileSync } from "fs";
import { GEN, finish, validate, voiceOf } from "../../src/quiz/index";
import { genIx } from "../../src/quiz/interactive";
import { genLevel, LV_ALL, LV_MAX } from "../../src/quiz/levels";
import { hasEmojiArt } from "../../src/ui/emoji";
import type { Q, Subj } from "../../src/quiz/types";

const N = Number(process.env.AUDIT_N || 400);
type Row = { src: string; s: string; lv: number; total: number; uniq: number; fmts: Record<string, number>; errs: string[]; emojiOnly: number; noArt: Set<string> };
/** 보고서용 형식 이름(⭕❌·장면은 고르기 안에서 따로 세요) */
export function formOf(q: Q): string {
  if (q.x?.ox) return "ox";
  if ((!q.f || q.f === "mc") && /class="scene[" ]/.test(q.big + q.opts.join(""))) return "scene";
  if (q.f === "listen" && q.x?.inst) return "listen";
  return q.f || "mc";
}
const EMO_RE = /\p{Extended_Pictographic}(?:\ufe0f|[\u{1F3FB}-\u{1F3FF}]|\u200d\p{Extended_Pictographic}\ufe0f?)*/gu;
const EMO = /^[\s\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\u200d\ufe0f]+$/u;
const plain = (s: string) => String(s || "").replace(/<[^>]*>/g, "").trim();

function check(q: Q): string[] {
  const e: string[] = [];
  const v = validate(q);
  if (v) e.push(v);
  if (!q.f || q.f === "mc" || q.f === "listen") {
    if (q.opts.filter((o) => o === q.ans).length !== 1) e.push("정답이 하나가 아님");
  }
  if (!plain(q.sub) && !q.voice) e.push("질문 없음");
  if (!voiceOf(q).text.trim()) e.push("읽어 줄 말 없음");
  if ((!q.f || q.f === "mc") && !q.big && !/<svg|<span/.test(q.sub) && !q.opts.some((o) => o.startsWith("<svg"))) e.push("그림 없음");
  return e;
}
function run(src: string, s: string, lv: number, gen: () => any): Row {
  const r: Row = { src, s, lv, total: 0, uniq: 0, fmts: {}, errs: [], emojiOnly: 0, noArt: new Set() };
  const keys = new Set<string>();
  for (let i = 0; i < N; i++) {
    let raw: any;
    try { raw = gen(); } catch (err) { r.errs.push("생성 오류: " + String(err).slice(0, 80)); continue; }
    if (!raw) continue;
    const q = finish((raw.s || s) as Subj, raw);
    r.total++; keys.add(q.key);
    const f = formOf(q); r.fmts[f] = (r.fmts[f] || 0) + 1;
    const txt = [q.big, ...q.opts, JSON.stringify(q.x || {})].join(" ").replace(/<text[^>]*>[^<]*<\/text>/g, "");
    for (const m of txt.matchAll(EMO_RE)) if (!hasEmojiArt(m[0])) r.noArt.add(m[0]);
    if ((!q.f || q.f === "mc") && EMO.test(plain(q.big)) && plain(q.big)) r.emojiOnly++;
    for (const e of check(q)) r.errs.push(`${q.t}: ${e} — ${plain(q.sub).slice(0, 40)} [${q.opts?.map(plain).join("/").slice(0, 60)}] 정답:${plain(q.ans).slice(0, 20)}`);
  }
  r.uniq = keys.size;
  return r;
}
export function auditAll(): Row[] {
  const rows: Row[] = [];
  for (const s of LV_ALL) for (let lv = 1; lv <= LV_MAX; lv++) rows.push(run("단계 연습", s, lv, () => genLevel(s, lv)));
  for (const s of (Object.keys(GEN) as Subj[]).filter((x) => x !== "c")) for (let d = 1; d <= 5; d++) rows.push(run("탐험·섞기", s, d, () => GEN[s](d)));
  for (const s of (Object.keys(GEN) as Subj[]).filter((x) => x !== "c")) for (let d = 1; d <= 5; d++) rows.push(run("학습지형", s, d, () => genIx(s, d)));
  return rows;
}

describe("퀴즈 자동 점검", () => {
  const rows = auditAll();
  it("오류 없는 문제만 나와요", () => {
    const errs = rows.flatMap((r) => r.errs.map((e) => `${r.src} ${r.s}${r.lv}: ${e}`));
    if (process.env.AUDIT_OUT) {
      const names: Record<string, string> = { h: "국어", m: "수학", e: "영어", s: "과학", a: "예체능", c: "코딩" };
      const fm = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", ");
      const md = ["| 출처 | 과목 | 단계 | 뽑은 수 | 서로 다른 문제 | 형식 수 | 형식별 | 이모지만 그림 | 그림 파일 없는 이모지 | 오류 |", "|---|---|---|---|---|---|---|---|---|---|",
        ...rows.map((r) => `| ${r.src} | ${names[r.s] || r.s} | ${r.lv} | ${r.total} | ${r.uniq} | ${Object.keys(r.fmts).length} | ${fm(r.fmts)} | ${r.emojiOnly} | ${[...r.noArt].join("")} | ${r.errs.length} |`),
        "", "## 오류 목록", ...[...new Set(errs)].slice(0, 300).map((e) => "- " + e)].join("\n");
      writeFileSync(process.env.AUDIT_OUT, md);
    }
    expect([...new Set(errs)].slice(0, 20)).toEqual([]);
  });
  it("단계 연습은 과목·단계마다 형식이 6가지 이상이에요", () => {
    const few = rows.filter((r) => r.src === "단계 연습" && Object.keys(r.fmts).length < 6).map((r) => `${r.s}${r.lv}: ${Object.keys(r.fmts).join(",")}`);
    expect(few).toEqual([]);
  });
  it("단계 연습 문제의 이모지는 모두 그림 파일이 있어요", () => {
    const miss = rows.filter((r) => r.src === "단계 연습" && r.noArt.size).map((r) => `${r.s}${r.lv}: ${[...r.noArt].join(" ")}`);
    expect(miss).toEqual([]);
  });
});
