/**
 * 🌏 지구촌 여행 문제: 나라 특징 · 국기 · 인사말 · 날씨 · 돈
 * 같은 인사말(올라 · 헬로) · 같은 돈(유로 · 달러 · 페소)을 쓰는 나라는 보기에 함께 내지 않아요(답이 둘이 되지 않게)
 */
import { rp, sh } from "../core/util";
import { o4 } from "./common";
import { match, sort } from "./interactive";
import { COUNTRIES, FLAG_NEAR, WEATHER, flagPic, landPic, type Bundle, type Country, type Weather } from "../data/countries";
import { LAND_STORY, WOW_NEAR } from "../data/landStory";
import type { QIn } from "./types";

type TQ = QIn & { t: string };
const T = (t: string, q: QIn): TQ => ({ ...q, t, long: q.long || (!q.opts[0].startsWith("<") && wide(q.opts)) });
const img = (src: string, cls: string) => `<img class="${cls}" src="${src}" alt="사진" draggable="false">`;
const optFlag = (c: Country) => `<svg class="scene phopt fl" viewBox="0 0 120 90" width="120" height="90" role="img" aria-label="국기"><image href="${flagPic(c.k)}" width="120" height="90"/></svg>`;
/** 줄 긋기 칸: 국기 아래에 나라 이름 */
const flCap = (c: Country) => `<span class="flcap">${img(flagPic(c.k), "flsm")}<small>${c.name}</small></span>`;
/** 긴 이름이 있으면 보기를 한 줄에 하나씩 */
const wide = (o: string[]) => o.some((x) => x.length > 5);
/** 사진 · 특징이 닮은 나라 */
const LAND_NEAR = [["ke", "za"], ["eg", "sa"], ["ch", "no"], ["us", "ca"], ["it", "gr"]];
const near = (N: string[][], a: Country, b: Country) => N.some((g) => g.includes(a.k) && g.includes(b.k));
/** a 와 헷갈리지 않는 나라 n 곳(서로도 헷갈리지 않게) */
function others(a: Country, L: Country[], n: number, bad: (x: Country, y: Country) => boolean): Country[] {
  const out: Country[] = [];
  for (const x of sh([...L])) { if (out.length >= n) break; if (x !== a && !bad(a, x) && out.every((o) => !bad(o, x))) out.push(x); }
  return out;
}
const pool = (d: number) => (d <= 1 ? COUNTRIES.filter((c) => c.easy) : COUNTRIES);
const nm = (L: Country[]) => L.map((c) => c.name);
const landBad = (x: Country, y: Country) => near(LAND_NEAR, x, y), flagBad = (x: Country, y: Country) => near(FLAG_NEAR, x, y);
const helloBad = (x: Country, y: Country) => x.hello === y.hello, monBad = (x: Country, y: Country) => x.money === y.money;

function landQ(d: number): TQ {
  const L = pool(d), a = rp(L), O = others(a, L, 3, landBad);
  switch (rp(["pic", "pic", "feat", "match", "cap", "wow", "ask", "ask"])) {
    case "feat": return T("t:wfeat", { big: "🌏", sub: `${a.feat} 어느 나라일까요?`, opts: sh(nm([a, ...O])), ans: a.name, long: true });
    case "cap": return T("t:wcap", { big: img(flagPic(a.k), "flq"), bk: "html", sub: `${a.name}의 수도는 어디일까요?`, opts: sh([a, ...O]).map((c) => LAND_STORY[c.k].cap), ans: LAND_STORY[a.k].cap });
    case "wow": { const W = others(a, L, 3, (x, y) => near(WOW_NEAR, x, y)); return T("t:wwow", { big: "💡", sub: `${LAND_STORY[a.k].wow} 어느 나라일까요?`, opts: sh(nm([a, ...W])), ans: a.name, long: true }); }
    case "ask": { const q = rp(LAND_STORY[a.k].quiz); return T("t:wask", { big: img(landPic(a.k), "phq"), bk: "html", sub: q[0], opts: sh([q[1], ...q[2].split("|")]), ans: q[1], long: true }); }
    case "match": return { ...match("t:wmatch", "사진과 어울리는 나라를 이어요", [a, ...O.slice(0, 2)].map((c) => [img(landPic(c.k), "lmsm"), c.name] as [string, string])), t: "t:wmatch" };
    default: return T("t:wpic", { big: img(landPic(a.k), "phq"), bk: "html", sub: "사진과 어울리는 나라는 어디일까요?", opts: sh(nm([a, ...O])), ans: a.name });
  }
}
function flagQ(d: number): TQ {
  const L = pool(d), a = rp(L), O = others(a, L, 3, flagBad);
  switch (rp(["name", "name", "pick", "look", "match"])) {
    case "pick": return T("t:wfpick", { big: "", sub: `${a.name} 국기를 찾아봐요`, opts: sh([a, ...O]).map(optFlag), ans: optFlag(a) });
    case "look": return T("t:wflook", { big: "🚩", sub: `${a.flag} 어느 나라 국기일까요?`, opts: sh(nm([a, ...O])), ans: a.name, long: true });
    case "match": return { ...match("t:wfmatch", "국기와 나라 이름을 이어요", [a, ...O.slice(0, 2)].map((c) => [img(flagPic(c.k), "flsm"), c.name] as [string, string])), t: "t:wfmatch" };
    default: return T("t:wflag", { big: img(flagPic(a.k), "flq"), bk: "html", sub: "이 국기는 어느 나라의 국기일까요?", opts: sh(nm([a, ...O])), ans: a.name });
  }
}
function helloQ(d: number): TQ {
  const L = pool(d), a = rp(L), O = others(a, L, 3, helloBad), fl = img(flagPic(a.k), "flq");
  switch (rp(["how", "how", "who", "match"])) {
    case "who": return T("t:whwho", { big: `<div class="hiq">${a.hello}<small>${a.native}</small></div>`, bk: "html", sub: `${a.hello}, 하고 인사하는 나라는 어디일까요?`, opts: sh(nm([a, ...O])), ans: a.name });
    case "match": return { ...match("t:whmatch", "나라와 인사말을 이어요", [a, ...O.slice(0, 2)].map((c) => [flCap(c), c.hello] as [string, string])), t: "t:whmatch" };
    default: return T("t:whello", { big: fl, bk: "html", sub: `${a.name}에서는 어떻게 인사할까요?`, opts: sh([a, ...O].map((c) => c.hello)), ans: a.hello });
  }
}
/** 날씨마다 함께 내도 헷갈리지 않는 보기 */
const WOPT: Record<Weather, Weather[]> = { four: ["hot", "dry"], hot: ["cold", "four"], cold: ["hot", "mild"], dry: ["cold", "mild"], mild: ["hot", "cold"] };
const WASK: [Weather, string, Weather[]][] = [["hot", "일 년 내내 더운 나라는 어디일까요?", ["cold", "mild"]], ["cold", "겨울이 길고 추운 나라는 어디일까요?", ["hot", "dry"]], ["dry", "비가 적고 메마른 나라는 어디일까요?", ["hot"]]];
function weatherQ(d: number): TQ {
  const by = (w: Weather[]) => COUNTRIES.filter((c) => w.includes(c.w));
  switch (rp(["how", "how", "who", "sort"])) {
    case "who": { const [w, sub, no] = rp(WASK), a = rp(by([w])); return T("t:wwwho", { big: WEATHER[w][0], sub, opts: o4(a.name, nm(by(no))), ans: a.name }); }
    case "sort": return { ...sort("t:wwsort", "더운 나라와 추운 나라로 나누어요", "더운 나라", "추운 나라", nm(by(["hot"])), nm(by(["cold"])), 4), t: "t:wwsort" };
    default: { const a = rp(pool(d)); return T("t:wwea", { big: `${img(flagPic(a.k), "flq")}`, bk: "html", sub: `${a.name}의 날씨는 어떨까요?`, opts: sh([a.w, ...WOPT[a.w]].map((w) => WEATHER[w].join(" "))), ans: WEATHER[a.w].join(" "), long: true }); }
  }
}
function wmoneyQ(d: number): TQ {
  const L = pool(d), a = rp(L), O = others(a, L, 3, monBad);
  switch (rp(["how", "how", "who", "match"])) {
    case "who": return T("t:wmwho", { big: `<div class="hiq">💰 ${a.money}</div>`, bk: "html", sub: `${a.money}, 이 돈을 쓰는 나라는 어디일까요?`, opts: sh(nm([a, ...O])), ans: a.name });
    case "match": return { ...match("t:wmmatch", "나라와 돈 이름을 이어요", [a, ...O.slice(0, 2)].map((c) => [flCap(c), c.money] as [string, string])), t: "t:wmmatch" };
    default: return T("t:wmon", { big: img(flagPic(a.k), "flq"), bk: "html", sub: `${a.name}에서는 어떤 돈을 쓸까요?`, opts: sh([a, ...O].map((c) => c.money)), ans: a.money });
  }
}
export const WORLD_Q: Record<Bundle, (d: number) => TQ> = { all: landQ, flag: flagQ, hello: helloQ, weather: weatherQ, money: wmoneyQ };
const th = (name: string, g: (d: number) => TQ) => ({ s: "a" as const, name, g });
export const WORLD_THEMES = { world: th("지구촌 여행", (d) => rp([landQ, landQ, flagQ, helloQ, weatherQ, wmoneyQ])(d)), "world-all": th("나라 특징", landQ), "world-flag": th("국기", flagQ), "world-hello": th("인사말", helloQ), "world-weather": th("날씨", weatherQ), "world-money": th("나라마다 다른 돈", wmoneyQ) };
