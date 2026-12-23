/**
 * ⏰ 시계 보기 · 📅 달력 · 🍂 계절
 * 시계 보기는 시계 학습지 차례를 따라가요(쉬운 것 → 어려운 것)
 *   1) 정각  2) 30분(반)  3) 15분·45분, 5분 단위  4) 5분 단위  5) 1분 단위
 * - 바늘 시계 보고 몇 시 몇 분 고르기 / 숫자 카드로 시·분 맞추기 / 알맞은 시계 고르기
 * - 디지털 시계 ↔ 바늘 시계, 긴 바늘이 가리키는 숫자 → 분, 시간이 흐른 뒤 시각, 걸린 시간
 * 달력은 요일·날짜·달만 다뤄요(계절은 따로 🍂 계절 주제로 옮겼어요)
 * 그림은 모두 코드로 정확하게 그려요(시각·날짜가 그림과 꼭 맞아야 해서 사진·그림 파일을 쓰지 않아요)
 */
import { R, rp, sh } from "../core/util";
import { callName, josa } from "../core/hangul";
import { bank, classify, o4, type BankRow, type Cat } from "./common";
import { clock, digital, monthCal } from "../art/quizArt";
import { FRIENDS } from "./fun";
import { match, sort } from "./interactive";
import type { QIn } from "./types";

type TQ = QIn & { t: string };
const T = (t: string, q: QIn): TQ => ({ ...q, t });
const friend = () => callName(rp(FRIENDS));

// ─────────────────────────── ⏰ 시계 보기 ───────────────────────────
/** 1~12 로 돌려요 */
export const hw = (h: number) => ((((h - 1) % 12) + 12) % 12) + 1;
/** 시각 이름: 3시 · 3시 30분 */
export const tlab = (h: number, m: number) => `${hw(h)}시${m ? ` ${m}분` : ""}`;
/** 조사(을/를): “3시를”, “3시 30분을” */
const tlabJ = (h: number, m: number) => tlab(h, m) + (m ? "을" : "를");
/** 숫자 + 을/를(1을 2를 3을 …) */
const numJ = (n: number) => n + ([0, 1, 3, 6, 7, 8, 10].includes(n % 10) || n === 10 ? "을" : "를");

/** 단계 → 나올 수 있는 분 */
function minutesFor(lv: number): number {
  if (lv <= 1) return 0;
  if (lv === 2) return rp([0, 30]);
  if (lv === 3) return rp([0, 30, 15, 45, 5 * R(1, 11)]);
  if (lv === 4) return 5 * R(0, 11);
  return Math.random() < 0.45 ? R(1, 59) : 5 * R(0, 11);
}
/** 단계는 가끔 한 칸 위도 섞어요(늘 같은 것만 나오지 않게) */
const lvOf = (d: number) => Math.max(1, Math.min(5, (d || 1) + (Math.random() < 0.3 ? 1 : 0)));

/** 시계 보기에서 아이들이 자주 하는 실수로 오답 만들기 */
function readWrong(h: number, m: number): string[] {
  const out: string[] = [];
  const n = m / 5; // 긴 바늘이 가리키는 숫자
  if (m === 0) out.push(tlab(h + 1, 0), tlab(h - 1, 0), hw(h) === 12 ? "6시" : "12시");
  else {
    out.push(tlab(h + 1, m), tlab(h - 1, m)); // 짧은 바늘 잘못 읽기(다음 시·앞 시)
    if (Number.isInteger(n) && n !== m) out.push(tlab(h, n)); // 숫자를 그대로 ‘분’으로 읽기
    out.push(tlab(h, (m + (m % 5 ? 1 : 5)) % 60 || 5), tlab(h, m - (m % 5 ? 1 : 5) || 55));
  }
  return out.filter((x) => x !== tlab(h, m));
}

/** 하루 생활: 시계는 낮과 밤을 구별하지 않으니, 누구나 알 만한 때만 써요 */
const DAY: [string, string, number, number][] = [
  ["🌅", "아침에 일어나요", 7, 0], ["🎒", "유치원에 가요", 8, 30], ["🍚", "점심을 먹어요", 12, 0], ["🤸", "놀이터에서 놀아요", 3, 0],
  ["🍽️", "저녁을 먹어요", 6, 0], ["🛁", "목욕을 해요", 7, 30], ["😴", "잠자리에 들어요", 9, 0], ["📖", "그림책을 읽어요", 4, 30]
];

const CLOCK_B: BankRow[] = [
  ["시계의 짧은 바늘이 알려 주는 것은?", "몇 시", "몇 분", "무슨 요일", "🕰️"],
  ["시계의 긴 바늘이 알려 주는 것은?", "몇 분", "몇 시", "몇 월", "🕰️"],
  ["긴 바늘이 숫자 12를 가리키면 몇 분일까요?", "0분(정각)", "12분", "30분", "🕛"],
  ["긴 바늘이 숫자 6을 가리키면 몇 분일까요?", "30분", "6분", "60분", "🕧"],
  ["1시간은 몇 분일까요?", "60분", "10분", "100분", "⏳"],
  ["긴 바늘이 한 바퀴를 돌면 얼마나 지날까요?", "1시간", "1분", "하루", "🔄"],
  ["시계 바늘은 어느 쪽으로 돌까요?", "1, 2, 3… 숫자가 커지는 쪽", "숫자가 작아지는 쪽", "마음대로 돌아요", "🔁"],
  ["‘3시 30분’을 다르게 부르는 말은?", "3시 반", "3시 정각", "4시 반", "🕞"]
];
const CLOCK_B5: BankRow[] = [
  ["긴 바늘이 숫자 한 칸(1에서 2까지)을 가면 몇 분이 지날까요?", "5분", "1분", "10분", "⏱️"],
  ["긴 바늘이 숫자 3을 가리키면 몇 분일까요?", "15분", "3분", "30분", "🕒"],
  ["긴 바늘이 숫자 9를 가리키면 몇 분일까요?", "45분", "9분", "90분", "🕘"],
  ["하루는 몇 시간일까요?", "24시간", "12시간", "60시간", "🌍"]
];

export function clockQ(d: number): TQ {
  const lv = lvOf(d);
  let h = R(1, 12), m = minutesFor(lv);
  const kinds: string[] = ["read", "read", "read", "tiles", "tiles", "day", "concept", "draw"];
  if (lv >= 2) kinds.push("pick", "pick", "digi", "later");
  if (lv >= 2) kinds.push("match");
  if (lv >= 3) kinds.push("hand", "hand", "dur");
  const k = rp(kinds);
  const askOf = (mm: number) => (mm ? "몇 시 몇 분일까요?" : "몇 시일까요?");

  if (k === "read") {
    const ans = tlab(h, m);
    return T("t:ckread", { big: clock(h, m), bk: "svg", sub: `시계를 보고 ${askOf(m)}`, opts: o4(ans, readWrong(h, m)), ans });
  }
  if (k === "tiles") {
    // 숫자 카드로 시와 분을 채워요
    const hs = [hw(h), hw(h + 1), hw(h - 1)];
    if (!m) {
      const pool = sh([...new Set([...hs, hw(h) === 12 ? 6 : 12])].map(String));
      return T("t:cktile", { f: "tiles", x: { slots: [null, "시"], need: [String(hw(h))], pool, wide: false }, big: clock(h, m), bk: "svg", sub: "시계를 보고 몇 시인지 숫자 카드를 골라요", opts: [], ans: tlab(h, m) });
    }
    const n = m / 5, ms = [m, Number.isInteger(n) && n !== m ? n : (m + 10) % 60 || 10, (m + 5) % 60 || 5];
    const need = [String(hw(h)), String(m)];
    const pool = sh([...need, ...[...new Set([String(hw(h + 1)), ...ms.map(String)])].filter((v) => !need.includes(v))]);
    return T("t:cktile", { f: "tiles", x: { slots: [null, "시", null, "분"], need, pool, wide: false }, big: clock(h, m), bk: "svg", sub: "시계를 보고 시와 분을 숫자 카드로 맞춰요", opts: [], ans: tlab(h, m) });
  }
  if (k === "day") {
    const [ic, act, dh, dm] = rp(DAY);
    h = dh; m = lv >= 4 ? dm + rp([0, 5, 10, 15, 20]) : lv >= 2 ? dm : 0;
    const f = friend(), ans = tlab(h, m);
    return T("t:ckday", { big: clock(h, m), bk: "svg", sub: `${ic} ${josa(f, "은/는")} 이 시각에 ${act}. ${askOf(m)}`, opts: o4(ans, readWrong(h, m)), ans, long: true });
  }
  if (k === "draw") {
    // 바늘 그려 넣기: 짧은 바늘만 있는 시계에 긴 바늘이 갈 숫자를 골라요
    if (m % 5) m -= m % 5;
    const n = m / 5 || 12, ans = String(n);
    const pool = [String(n === 12 ? 6 : 12), String(hw(h)), String((n % 12) + 1), String(((n + 10) % 12) + 1), String(m || 6)].filter((x) => x !== ans && Number(x) <= 12);
    return T("t:ckdraw", { big: clock(h, m, 170, true, true), bk: "svg", sub: `${tlab(h, m)}${m ? "이" : "가"} 되려면 긴 바늘은 어느 숫자를 가리켜야 할까요?`, opts: o4(ans, pool), ans, voice: `${tlab(h, m)}${m ? "이" : "가"} 되려면 긴 바늘은 어느 숫자를 가리켜야 할까요?` });
  }
  if (k === "match") {
    // 시계와 시각 이어 줄 긋기
    const n = lv >= 4 ? 4 : 3, seen = new Set<string>(), pairs: [string, string][] = [];
    while (pairs.length < n) {
      const hh = R(1, 12), mm = minutesFor(Math.max(2, lv)), lb = tlab(hh, mm);
      if (seen.has(lb) || seen.has(tlab(hh + 1, mm))) continue;
      seen.add(lb); pairs.push([clock(hh, mm, 92, true), lb]);
    }
    return { ...match("t:ckmatch", "시계와 시각을 알맞게 이어요", pairs), t: "t:ckmatch" };
  }
  if (k === "pick") {
    // 알맞은 시계 고르기(보기 4개가 모두 시계)
    if (!m && lv >= 3) m = 30;
    const cand: [number, number][] = [[h + 1, m], [h - 1, m]];
    const n = m / 5;
    if (Number.isInteger(n) && n !== hw(h) && n > 0) cand.push([n, (hw(h) * 5) % 60]); // 두 바늘을 바꿔 읽은 시계
    if (m) cand.push([h, (m + 30) % 60]); else cand.push([h, 30]);
    const key = (a: [number, number]) => `${hw(a[0])}:${a[1]}`;
    const uniq = new Map<string, [number, number]>([[key([h, m]), [h, m]]]);
    for (const c of sh(cand)) { if (uniq.size >= 4) break; if (!uniq.has(key(c))) uniq.set(key(c), c); }
    const svgOf = (a: [number, number]) => clock(a[0], a[1], 110, true);
    const ans = svgOf([h, m]);
    return T("t:ckpick", { big: "", sub: `${tlabJ(h, m)} 가리키는 시계는?`, opts: sh([...uniq.values()].map(svgOf)), ans, voice: `${tlabJ(h, m)} 가리키는 시계를 골라요` });
  }
  if (k === "digi") {
    // 디지털 시계 ↔ 바늘 시계
    if (Math.random() < 0.5) {
      const ans = tlab(h, m);
      return T("t:ckdigi", { big: digital(hw(h), m), bk: "html", sub: `디지털 시계가 가리키는 시각은?`, opts: o4(ans, readWrong(h, m)), ans, voice: "디지털 시계가 가리키는 시각은 몇 시 몇 분일까요?" });
    }
    const dl = (hh: number, mm: number) => `${hw(hh)}:${String(mm).padStart(2, "0")}`;
    const ans = dl(h, m), n = m / 5;
    const pool = [dl(h + 1, m), dl(h - 1, m), Number.isInteger(n) && n !== m ? dl(h, n) : dl(h, (m + 30) % 60), dl(h, (m + 5) % 60)];
    return T("t:ckdigi2", { big: clock(h, m), bk: "svg", sub: "바늘 시계와 같은 시각을 나타내는 디지털 시계는?", opts: o4(ans, pool.filter((x) => x !== ans)), ans });
  }
  if (k === "hand") {
    // 긴 바늘이 가리키는 숫자 → 몇 분(5씩 뛰어 세기)
    const n = R(1, 11), mm = n * 5;
    const ans = `${mm}분`;
    return T("t:ckhand", { big: clock(h, mm), bk: "svg", sub: `긴 바늘이 숫자 ${numJ(n)} 가리켜요. 몇 분일까요?`, opts: o4(ans, [`${n}분`, `${mm + 5}분`, `${mm - 5 || 55}분`, `${(mm + 10) % 60 || 10}분`].filter((x) => x !== ans)), ans });
  }
  if (k === "later") {
    // 시간이 흐른 뒤 몇 시 몇 분?
    const steps: [string, number][] = lv >= 4 ? [["1시간", 60], ["2시간", 120], ["30분", 30], ["10분", 10], ["15분", 15]] : [["1시간", 60], ["2시간", 120], ["30분", 30]];
    const [nm, add] = rp(steps);
    if (lv < 4) m = rp([0, 30]);
    const t2 = h * 60 + m + add, ans = tlab(Math.floor(t2 / 60), t2 % 60);
    const back = h * 60 + m - add, wrong = [tlab(Math.floor(back / 60), ((back % 60) + 60) % 60), tlab(h, m), tlab(Math.floor((t2 + 60) / 60), t2 % 60), tlab(Math.floor((t2 - 30) / 60), (t2 - 30) % 60)];
    return T("t:cklater", { big: clock(h, m), bk: "svg", sub: `지금 시각에서 ${nm}이 지나면 몇 시${(t2 % 60) ? " 몇 분" : ""}일까요?`, opts: o4(ans, wrong.filter((x) => x !== ans)), ans, long: true });
  }
  if (k === "dur") {
    // 걸린 시간: 시작 시계 → 끝 시계
    const f = friend(), act = rp(["그림을 그렸어요", "블록 놀이를 했어요", "공원에서 놀았어요", "책을 읽었어요"]);
    const long = rp([1, 2, 3]);
    const s = R(1, 9), e = s + long;
    const fig = (hh: number, cap: string) => `<figure>${clock(hh, 0, 120, true)}<figcaption>${cap}</figcaption></figure>`;
    const big = `<div class="clk2">${fig(s, "시작")}<span>➡️</span>${fig(e, "끝")}</div>`;
    const ans = `${long}시간`;
    return T("t:ckdur", { big, bk: "html", sub: `${josa(f, "은/는")} ${tlab(s, 0)}부터 ${tlab(e, 0)}까지 ${act}. 몇 시간 동안 했을까요?`, opts: o4(ans, ["1시간", "2시간", "3시간", "4시간"]), ans, long: true });
  }
  return T("t:ckidea", { ...bank(lv >= 3 ? [...CLOCK_B, ...CLOCK_B5] : CLOCK_B), long: true });
}

// ─────────────────────────── 📅 달력 ───────────────────────────
export const DAYS = ["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"];
/** 달력 순서(일요일부터) */
const KD = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
const dayAt = (i: number) => DAYS[((i % 7) + 7) % 7];
const MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const mon = (n: number) => `${((((n - 1) % 12) + 12) % 12) + 1}월`;

const CAL_B: BankRow[] = [
  ["오늘의 바로 전날은?", "어제", "내일", "모레", "⏪"], ["오늘의 바로 다음 날은?", "내일", "어제", "그저께", "⏩"],
  ["내일의 다음 날은?", "모레", "어제", "오늘", "📅"], ["어제의 전날은?", "그저께", "모레", "내일", "📅"],
  ["일주일은 며칠일까요?", "7일", "5일", "10일", "📅"], ["토요일과 일요일을 함께 부르는 말은?", "주말", "평일", "방학", "🏡"],
  ["1년은 몇 달일까요?", "12달", "7달", "10달", "🗓️"], ["1년 중 가장 첫 번째 달은?", "1월", "3월", "12월", "🎍"],
  ["1년 중 가장 마지막 달은?", "12월", "10월", "1월", "🎄"], ["새해 첫날은 몇 월 며칠일까요?", "1월 1일", "12월 31일", "3월 1일", "🎉"],
  ["생일은 1년에 몇 번 올까요?", "한 번", "두 번", "매달 한 번", "🎂"], ["달력에서 빨간 글씨로 쓴 날은 보통 무슨 날일까요?", "일요일이나 쉬는 날", "생일", "월요일", "🔴"]
];

export function calQ(d: number): TQ {
  const lv = lvOf(d);
  const kinds = ["day", "day", "idea"];
  if (lv >= 2) kinds.push("order", "month", "cread", "cread", "wsort");
  if (lv >= 3) kinds.push("cnext", "cnext", "clast");
  if (lv >= 4) kinds.push("ccount", "morder");
  const k = rp(kinds);

  if (k === "day") {
    // 오늘이 ○요일이면 내일·어제(모레·그저께)는?
    const i = R(0, 6), f = friend();
    const ask: [string, number][] = lv >= 3 ? [["내일", 1], ["어제", -1], ["모레", 2], ["그저께", -2]] : [["내일", 1], ["어제", -1]];
    const [w, off] = rp(ask);
    const ans = dayAt(i + off);
    const lead = Math.random() < 0.5 ? `오늘은 ${DAYS[i]}이에요.` : `${josa(f, "이/가")} “오늘은 ${DAYS[i]}이야!” 하고 말했어요.`;
    return T("t:cday", { big: "📅", sub: `${lead} ${josa(w, "은/는")} 무슨 요일일까요?`, opts: o4(ans, [dayAt(i), dayAt(i - off), dayAt(i + off + 1), dayAt(i + off - 1)].filter((x) => x !== ans)), ans, long: true });
  }
  if (k === "idea") return T("t:cwhen", { ...bank(CAL_B), long: true });
  if (k === "order") {
    // 요일 순서 카드
    const s = R(0, 6), n = lv >= 4 ? 4 : 3, need = [...Array(n)].map((_, j) => dayAt(s + j));
    return T("t:cdays", { f: "order", x: { slots: need.map(() => null), need, pool: sh(need), wide: false }, big: "📅", sub: `${need[0]}부터 요일 순서대로 놓아요`, opts: [], ans: need.join(" ") });
  }
  if (k === "wsort") {
    const q = sort("t:cwsort", "쉬는 날(주말)과 유치원·학교에 가는 날(평일)을 나눠요", "🏡 주말", "🎒 평일", ["토요일", "일요일"], DAYS.slice(0, 5), 5);
    return { ...q, t: "t:cwsort" };
  }
  if (k === "month") {
    const n = R(1, 12), next = Math.random() < 0.6, ans = mon(next ? n + 1 : n - 1);
    return T("t:cmon", { big: "🗓️", sub: `${mon(n)}의 ${next ? "다음" : "바로 앞"} 달은?`, opts: o4(ans, [mon(n), mon(next ? n - 1 : n + 1), mon(n + 2), mon(n - 2)].filter((x) => x !== ans)), ans });
  }
  if (k === "morder") {
    const s = R(1, 12), need = [0, 1, 2].map((j) => mon(s + j));
    return T("t:cmons", { f: "order", x: { slots: need.map(() => null), need, pool: sh(need), wide: false }, big: "🗓️", sub: `${need[0]}부터 달의 순서대로 놓아요`, opts: [], ans: need.join(" ") });
  }
  // 아래는 그려진 달력을 보고 풀어요
  const M = R(1, 12), st = R(0, 6), days = MDAYS[M - 1];
  const dow = (n: number) => KD[(st + n - 1) % 7];
  if (k === "cread") {
    const n = R(1, days), ans = dow(n), ci = KD.indexOf(ans);
    return T("t:ccal", { big: monthCal(M, st, days, n), bk: "svg", sub: `달력을 보세요. ${M}월 ${n}일(동그라미)은 무슨 요일일까요?`, opts: o4(ans, [KD[(ci + 1) % 7], KD[(ci + 6) % 7], KD[(ci + 2) % 7], KD[(ci + 5) % 7]]), ans, long: true });
  }
  if (k === "cnext") {
    const asks: [string, number][] = lv >= 4 ? [["내일", 1], ["어제", -1], ["모레", 2], ["일주일 뒤", 7]] : [["내일", 1], ["어제", -1]];
    const [w, off] = rp(asks), n = R(Math.max(1, 1 - off), Math.min(days, days - off)), ans = `${n + off}일`;
    const wrong = [`${n}일`, `${n - off}일`, `${n + off + 1}일`, `${n + off - 1}일`, `${n + 1}일`].filter((x) => x !== ans && parseInt(x) >= 1);
    return T("t:ccal2", { big: monthCal(M, st, days, n), bk: "svg", sub: `오늘은 ${M}월 ${n}일(동그라미)이에요. ${josa(w, "은/는")} 며칠일까요?`, opts: o4(ans, wrong), ans, long: true });
  }
  if (k === "clast") {
    const ans = `${days}일`;
    return T("t:ccal3", { big: monthCal(M, st, days), bk: "svg", sub: `달력을 보세요. ${M}월은 며칠까지 있을까요?`, opts: o4(ans, ["28일", "30일", "31일", "29일"].filter((x) => x !== ans)), ans });
  }
  // 이 달에 ○요일은 몇 번?
  const wd = R(0, 6), cnt = [...Array(days)].filter((_, i) => (st + i) % 7 === wd).length, ans = `${cnt}번`;
  return T("t:ccal4", { big: monthCal(M, st, days), bk: "svg", sub: `달력을 보세요. ${M}월에 ${KD[wd]}은 몇 번 있을까요?`, opts: o4(ans, ["3번", "4번", "5번", "6번"].filter((x) => x !== ans)), ans });
}

// ─────────────────────────── 🍂 계절 ───────────────────────────
const SEASONS = ["봄", "여름", "가을", "겨울"];
const SEASON_B: BankRow[] = [
  ["🌸 벚꽃이 활짝 피는 계절은?", "봄", "겨울", "여름", "🌸"], ["🍉 수박을 먹고 바다에서 물놀이하는 계절은?", "여름", "겨울", "가을", "🍉"],
  ["🍁 나뭇잎이 빨갛고 노랗게 물드는 계절은?", "가을", "봄", "여름", "🍁"], ["⛄ 눈사람을 만드는 계절은?", "겨울", "여름", "봄", "⛄"],
  ["🦋 새싹이 돋고 나비가 날아다니는 계절은?", "봄", "가을", "겨울", "🦋"], ["🧤 장갑과 목도리를 하는 계절은?", "겨울", "여름", "봄", "🧤"],
  ["🌾 벼가 노랗게 익어 추수하는 계절은?", "가을", "봄", "겨울", "🌾"], ["🦟 모기가 많고 매미가 우는 계절은?", "여름", "겨울", "봄", "🌳"],
  ["🌰 밤과 도토리를 줍는 계절은?", "가을", "여름", "봄", "🌰"], ["🛷 눈썰매를 타는 계절은?", "겨울", "여름", "가을", "🛷"],
  ["가장 더운 계절은?", "여름", "겨울", "봄", "🥵"], ["가장 추운 계절은?", "겨울", "여름", "가을", "🥶"]
];
const SEASON_CAT: Cat[] = [
  { name: "봄", icon: "🌸", q: "봄에 볼 수 있는 것은?", nq: "봄과 어울리지 않는 것은?", items: [["🌸", "벚꽃"], ["🦋", "나비"], ["🌱", "새싹"], ["🐝", "꿀벌"]] },
  { name: "여름", icon: "☀️", q: "여름에 어울리는 것은?", nq: "여름과 어울리지 않는 것은?", items: [["🍉", "수박"], ["🏖️", "해수욕"], ["🍦", "아이스크림"], ["🌻", "해바라기"]] },
  { name: "가을", icon: "🍁", q: "가을에 볼 수 있는 것은?", nq: "가을과 어울리지 않는 것은?", items: [["🍁", "단풍잎"], ["🌰", "밤"], ["🍂", "낙엽"], ["🌾", "벼 이삭"]] },
  { name: "겨울", icon: "❄️", q: "겨울에 어울리는 것은?", nq: "겨울과 어울리지 않는 것은?", items: [["⛄", "눈사람"], ["🧤", "장갑"], ["🧣", "목도리"], ["🎄", "크리스마스 트리"]] }
];

export function seasonQ(d: number): TQ {
  const k = R(0, d >= 2 ? 4 : 2);
  if (k === 4 || (k === 2 && Math.random() < 0.4)) {
    // 계절 바구니 나누기
    const [A, B] = sh(SEASON_CAT);
    const q = sort("t:ssort", `${A.name}과 ${B.name}에 어울리는 것을 나눠요`, `${A.icon} ${A.name}`, `${B.icon} ${B.name}`, A.items.map((x) => x.join(" ")), B.items.map((x) => x.join(" ")), 4);
    return { ...q, t: "t:ssort" };
  }
  if (k === 0) return T("t:cseason", { ...bank(SEASON_B), long: true });
  if (k === 1) return T("t:cseasonc", classify(SEASON_CAT));
  if (k === 2) { const i = R(0, 3), n = SEASONS[(i + 1) % 4]; return T("t:season", { big: `${SEASONS[i]} ➡️ ❓`, bk: "text", sub: `${SEASONS[i]} 다음에 오는 계절은?`, opts: sh([...SEASONS]), ans: n }); }
  const s = R(0, 3), need = [0, 1, 2, 3].map((j) => SEASONS[(s + j) % 4]);
  return T("t:seasons", { f: "order", x: { slots: need.map(() => null), need, pool: sh(need), wide: false }, big: "🌸☀️🍁❄️", sub: `${need[0]}부터 계절 순서대로 놓아요`, opts: [], ans: need.join(" ") });
}

export const TIME_THEMES = {
  clock: { s: "m" as const, name: "시계 보기", g: clockQ },
  cal: { s: "m" as const, name: "달력", g: calQ },
  season: { s: "s" as const, name: "계절", g: seasonQ }
};
