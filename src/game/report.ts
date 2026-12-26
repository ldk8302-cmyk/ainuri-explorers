/**
 * 📄 성장 리포트(부모님용) — 핵심만: 요즘 한 일(모험 · 책 · 출석) · 과목별 정답률 · 잘하는 것 · 함께 연습할 것(집에서 할 놀이)
 * 정답률은 모두 "처음 시도"에 맞힌 비율이에요. 이야기 모험과 학습방에서 푼 문제를 함께 봐요.
 */
import { N, today } from "../core/util";
import { skillStats } from "./skills";
import { SUBJ_INFO, MAP_TOTAL } from "../data/regions";
import type { Subj } from "../quiz/types";
import { accuracy, type Player } from "./player";
import { prevDay } from "./extras";
import { GONE, readCount } from "./hub";
import { booksOf } from "./books";

/** 판단에 필요한 최소 문제 수 */
export const MIN_SUBJ = 5;
/** 잘하는 과목 · 연습할 과목 기준(%) */
export const GOOD = 80, WEAK = 60;

const SUBJ_TIP: Record<Subj, string> = {
  h: "그림책을 함께 소리 내어 읽고, 간판·과자 봉지에서 아는 글자 찾기 놀이를 해 보세요.",
  m: "간식·장난감을 하나씩 세어 보고, ‘2개 더 생기면 몇 개?’처럼 생활 속 더하기·빼기를 해 보세요.",
  e: "영어 동요를 함께 부르고, 집 안 물건에 영어 이름표를 붙여 보세요.",
  s: "산책하며 날씨·나무·곤충을 관찰하고 ‘왜 그럴까?’ 질문을 나눠 보세요.",
  a: "노래에 맞춰 박수 치기, 물감 섞기, 함께 몸으로 표현하기 놀이를 해 보세요.",
  c: "‘앞으로 두 걸음, 오른쪽으로 돌기’처럼 말로 길 찾기 놀이를 하고, 하루 일과를 순서대로 말해 보세요."
};
/** pct: 문제 수가 적어 아직 모르면 -1 */
export interface Stat { k: string; icon: string; name: string; pct: number; tip: string }
export interface Report { name: string; date: string; subj: Stat[]; good: Stat[]; weak: Stat[]; play: Stat; pg: number; books: number; days30: number }

export function buildReport(p: Player, t = today()): Report {
  const a = accuracy(p) as Record<string, number>;
  const tries: Record<string, number> = { h: N(p.ht), m: N(p.mt), e: N(p.q.e[1]), s: N(p.q.s[1]), a: N(p.q.a[1]) };
  // 코딩은 수학 기록에 함께 모여 있어요
  const subj: Stat[] = (["h", "m", "e", "s", "a"] as Subj[]).map((k) => ({ k, icon: SUBJ_INFO[k].icon, name: k === "m" ? "수학·코딩" : SUBJ_INFO[k].name, pct: tries[k] >= MIN_SUBJ ? a[k] : -1, tip: SUBJ_TIP[k] }));
  // "더하기", "받침"처럼 자세한 기술이 먼저, 그 과목의 기술 기록이 없을 때만(다른 기기에서 풀었을 때 등) 과목으로 알려 줘요
  const sk = skillStats(p.id).filter((x) => x.lv !== "new");
  const pick = (lv: "good" | "weak", ok: (s: Stat) => boolean, dir: number, max: number): Stat[] => {
    const L = sk.filter((x) => x.lv === lv).sort((x, y) => dir * (x.pct - y.pct) || y.n - x.n).map((x) => ({ k: x.sk.k, icon: x.sk.icon, name: x.sk.name, pct: x.pct, tip: x.sk.tip }));
    const has = new Set<string>(sk.map((x) => (x.sk.s === "c" ? "m" : x.sk.s)));
    return [...L, ...subj.filter((s) => s.pct >= 0 && !has.has(s.k) && ok(s)).sort((x, y) => dir * (x.pct - y.pct))].slice(0, max);
  };
  const good = pick("good", (s) => s.pct >= GOOD, -1, 3), weak = pick("weak", (s) => s.pct < WEAK, 1, 2);
  // 어려워하는 것이 없으면: 가장 낮은 과목(없으면 가장 적게 푼 과목) 놀이를 권해요
  const play = subj.filter((s) => s.pct >= 0).sort((x, y) => x.pct - y.pct)[0] ?? [...subj].sort((x, y) => tries[x.k] - tries[y.k])[0];
  let days30 = 0, d = t;
  const att = new Set(p.att);
  for (let i = 0; i < 30; i++) { if (att.has(d)) days30++; d = prevDay(d); }
  return { name: p.n, date: t, subj, good, weak, play, pg: N(p.pg), books: Math.max(readCount(p.id), Object.keys(booksOf(p)).filter((k) => !GONE.has(k)).length), days30 };
}

/** 요즘 한 일 [그림, 이름, 값]. 읽은 책은 이 기기에만 적혀 있어서, 기록이 있을 때만 보여요 */
export function reportTiles(r: Report): [string, string, string][] {
  return [["🗺️", "모험", `${r.pg}/${MAP_TOTAL}`], ...(r.books ? [["📖", "읽은 책", `${r.books}권`] as [string, string, string]] : []), ["📅", "한 달 출석", `${r.days30}일`]];
}

/** 카카오톡·문자로 보내기 좋은 글 */
export function reportText(r: Report): string {
  return [
    `📄 ${r.name}의 성장 리포트 (${r.date})`,
    reportTiles(r).map(([ic, nm, v]) => `${ic} ${nm} ${v}`).join(" · "),
    "",
    "📊 과목별 정답률",
    ...r.subj.filter((s) => s.pct >= 0).map((s) => `${s.icon} ${s.name} ${s.pct}%`),
    ...(r.subj.some((s) => s.pct >= 0) ? [] : ["문제를 조금 더 풀면 알려 드려요"]),
    ...(r.good.length ? ["", `⭐ 잘하고 있어요: ${r.good.map((s) => s.name).join(", ")}`] : []),
    "",
    r.weak.length ? "🌱 함께 연습해요" : "🏠 집에서 이런 놀이 어때요?",
    ...(r.weak.length ? r.weak : [r.play]).map((s) => `- ${s.name}: ${s.tip}`),
    "",
    "— 아이누리 탐험대"
  ].join("\n");
}
