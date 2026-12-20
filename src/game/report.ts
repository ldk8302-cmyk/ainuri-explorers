/**
 * 📄 성장 리포트(부모님용): 과목별 · 문제 형식별 정답률로 우리 아이의 강점과 더 연습할 점,
 * 집에서 해 볼 놀이를 알려 줘요. 정답률은 모두 "처음 시도"에 맞힌 비율이에요.
 */
import { N, today } from "../core/util";
import { skillStats, type SkStat, type Lvl } from "./skills";
import { josa } from "../core/hangul";
import { SUBJ_INFO } from "../data/regions";
import { FMT_ICON, FMT_NAME } from "../quiz/interactive";
import type { Fmt, Subj } from "../quiz/types";
import { accuracy, FMTS, type Player } from "./player";
import { MAP_TOTAL } from "../data/regions";
import { prevDay, streakOf } from "./extras";

/** 판단에 필요한 최소 문제 수 */
export const MIN_SUBJ = 5, MIN_FMT = 3;
/** 강점·연습할 점 기준(%) */
export const GOOD = 80, WEAK = 60;

const SUBJ_TIP: Record<Subj, string> = {
  h: "그림책을 함께 소리 내어 읽고, 간판·과자 봉지에서 아는 글자 찾기 놀이를 해 보세요.",
  m: "간식·장난감을 하나씩 세어 보고, ‘2개 더 생기면 몇 개?’처럼 생활 속 더하기·빼기를 해 보세요.",
  e: "영어 동요를 함께 부르고, 집 안 물건에 영어 이름표를 붙여 보세요.",
  s: "산책하며 날씨·나무·곤충을 관찰하고 ‘왜 그럴까?’ 질문을 나눠 보세요.",
  a: "노래에 맞춰 박수 치기, 물감 섞기, 함께 몸으로 표현하기 놀이를 해 보세요.",
  c: "‘앞으로 두 걸음, 오른쪽으로 돌기’처럼 말로 길 찾기 놀이를 하고, 하루 일과를 순서대로 말해 보세요."
};
const FMT_TIP: Record<string, string> = {
  mc: "책을 읽은 뒤 ‘누가? 왜?’를 물어보며 끝까지 듣고 답하는 연습을 해 보세요.",
  trace: "이름·숫자를 위에서 아래로, 왼쪽에서 오른쪽으로 천천히 따라 쓰게 해 주세요.",
  match: "그림 카드와 낱말 카드로 짝 맞추기 놀이를 해 보세요.",
  order: "하루 일과나 그림책 이야기를 ‘처음–다음–마지막’ 순서로 말해 보게 해 주세요.",
  tiles: "자석 글자나 글자 카드로 낱말 만들기 놀이를 해 보세요.",
  sort: "빨래 개기·장난감 정리를 하며 색깔·종류별로 나누어 보게 해 주세요.",
  keypad: "달력·엘리베이터·리모컨의 숫자를 읽고 직접 눌러 보게 해 주세요.",
  findall: "숨은그림찾기, ‘빨간 것 모두 찾기’ 같은 놀이가 도움이 돼요.",
  listen: "동물 소리·낱말을 듣고 그림을 가리키는 소리 맞히기 놀이를 해 보세요.",
  speak: "그림책을 읽을 때 아이가 한 낱말씩 소리 내어 따라 읽게 해 주세요."
};

export const LV_TXT: Record<Lvl, string> = { new: "시작", weak: "연습 중", grow: "자라는 중", good: "잘해요" };
export interface Stat { k: string; icon: string; name: string; pct: number; n: number }
export interface Report {
  name: string; date: string;
  subj: Stat[]; fmt: Stat[];
  good: Stat[]; weak: Stat[];
  tips: string[]; summary: string;
  sk: SkStat[];                    // 🧠 기술별 숙달(이 기기 기록, 푼 적 있는 것만)
  pg: number; total: number; done: number; stars: number; days30: number; streak: number; hL: number; mL: number;
}

const pc = (c: number, t: number) => (t ? Math.round((c / t) * 100) : -1);

export function buildReport(p: Player, t = today()): Report {
  const a = accuracy(p);
  const tries: Record<Subj, number> = { h: N(p.ht), m: N(p.mt), e: N(p.q.e[1]), s: N(p.q.s[1]), a: N(p.q.a[1]), c: 0 };
  const subj: Stat[] = (["h", "m", "e", "s", "a"] as Subj[]).map((k) => ({ k, icon: SUBJ_INFO[k].icon, name: SUBJ_INFO[k].name, pct: (a as Record<string, number>)[k] ?? -1, n: tries[k] }));
  const fmt: Stat[] = FMTS.map((f) => ({ k: f, icon: FMT_ICON[f as Fmt], name: FMT_NAME[f as Fmt], pct: pc(p.fq[f]?.[0] || 0, p.fq[f]?.[1] || 0), n: p.fq[f]?.[1] || 0 }));
  const judged = [...subj.filter((s) => s.n >= MIN_SUBJ), ...fmt.filter((s) => s.n >= MIN_FMT && s.k !== "mc")];
  const good = judged.filter((s) => s.pct >= GOOD).sort((x, y) => y.pct - x.pct).slice(0, 3);
  const weak = judged.filter((s) => s.pct < WEAK).sort((x, y) => x.pct - y.pct).slice(0, 3);
  const sk = skillStats(p.id).filter((x) => x.n > 0);
  const skWeak = sk.filter((x) => x.lv === "weak").sort((a, b) => a.pct - b.pct).slice(0, 3);
  const tips = skWeak.map((x) => `${x.sk.icon} ${x.sk.name}: ${x.sk.tip}`);
  tips.push(...weak.filter((s) => !(s.k in SUBJ_TIP) || !skWeak.some((x) => x.sk.s === s.k)).map((s) => (s.k in SUBJ_TIP ? `${s.icon} ${s.name}: ${SUBJ_TIP[s.k as Subj]}` : `${s.icon} ${s.name}: ${FMT_TIP[s.k] ?? ""}`)));
  tips.splice(4);
  if (!tips.length) {
    // 약한 곳이 없으면: 가장 낮은 과목(또는 아직 적게 푼 과목)을 권해요
    const low = subj.filter((s) => s.n >= MIN_SUBJ).sort((x, y) => x.pct - y.pct)[0] ?? [...subj].sort((x, y) => x.n - y.n)[0];
    if (low) tips.push(`${low.icon} ${low.name}: ${SUBJ_TIP[low.k as Subj]}`);
  }
  const nm = p.n;
  const list = (a: Stat[]) => a.map((s) => `${s.name}(${s.pct}%)`).join(", ");
  let summary: string;
  if (!judged.length) summary = `${josa(nm, "은/는")} 아직 푼 문제가 적어요. 문제를 조금 더 풀면 강점과 연습할 점을 알려 드릴게요.`;
  else {
    summary = good.length ? `${josa(nm, "은/는")} ${list(good)}에서 특히 잘하고 있어요.` : `${josa(nm, "은/는")} 고르게 차근차근 배우고 있어요.`;
    summary += weak.length ? ` ${josa(list(weak), "은/는")} 조금 더 연습하면 좋아요.` : " 크게 어려워하는 영역은 없어요. 👍";
  }
  let days30 = 0, d = t;
  const att = new Set(p.att);
  for (let i = 0; i < 30; i++) { if (att.has(d)) days30++; d = prevDay(d); }
  if (skWeak.length) summary += ` 요즘은 ${skWeak.map((x) => x.sk.name).join(", ")} 문제를 조금 더 자주 내 줄게요.`;
  return { name: nm, date: t, subj, fmt, good, weak, tips, summary, sk, pg: N(p.pg), total: MAP_TOTAL, done: N(p.done), stars: N(p.stars), days30, streak: streakOf(p.att, t), hL: N(p.hL), mL: N(p.mL) };
}

/** 카카오톡·문자로 보내기 좋은 글 */
export function reportText(r: Report): string {
  const row = (s: Stat) => `${s.icon} ${s.name} ${s.pct < 0 ? "아직 없음" : `${s.pct}%`}${s.n ? ` (${s.n}문제)` : ""}`;
  return [
    `📄 아이누리 탐험대 성장 리포트 — ${r.name} (${r.date})`,
    "",
    `💬 ${r.summary}`,
    "",
    "📊 과목별 정답률(처음 시도)",
    ...r.subj.map(row),
    "",
    "🧩 문제 형식별 정답률",
    ...r.fmt.filter((s) => s.n > 0).map(row),
    "",
    r.good.length ? `⭐ 강점: ${r.good.map((s) => `${s.name} ${s.pct}%`).join(", ")}` : "",
    r.weak.length ? `🌱 더 연습할 점: ${r.weak.map((s) => `${s.name} ${s.pct}%`).join(", ")}` : "",
    "",
    ...(r.sk.length ? ["🧠 기술별 숙달", ...r.sk.filter((x) => x.lv !== "new").map((x) => `${x.sk.icon} ${x.sk.name} ${LV_TXT[x.lv]} (${x.pct}%)`), ""] : []),
    "🏠 집에서 해 보면 좋은 놀이",
    ...r.tips.map((x) => `- ${x}`),
    "",
    `🗺️ 탐험 지도 ${r.pg}/${r.total}단계 · 끝낸 단계 ${r.done}개 · 별 ${r.stars}개 · 최근 30일 출석 ${r.days30}일 (연속 ${r.streak}일)`
  ].filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
}
