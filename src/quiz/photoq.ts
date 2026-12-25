/**
 * 👑 위인 · 🌸 꽃 이름 · 🏛️ 유명한 곳: 진짜 사진을 보고 푸는 주제 문제
 * 사진 이름(alt)에는 정답을 적지 않아요.
 */
import { rp, sh } from "../core/util";
import { josa, topic } from "../core/hangul";
import { o4 } from "./common";
import { match, slots, sort } from "./interactive";
import { PEOPLE, personPic } from "../data/people";
import { FLOWERS, flowerPic, type Flower } from "../data/flowers";
import { PLACES, placePic } from "../data/places";
import type { QIn, QOut } from "./types";

type TQ = QIn & { t: string };
const T = (t: string, q: QIn): TQ => ({ ...q, t });
const img = (src: string, cls: string) => `<img class="${cls}" src="${src}" alt="사진" draggable="false">`;
/** 보기로 쓰는 사진(SVG 보기 칸을 그대로 써요) */
const optPic = (src: string, nm = "꽃 사진") => `<svg class="scene phopt" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="${nm}"><image href="${src}" width="120" height="120" preserveAspectRatio="xMidYMid slice"/></svg>`;

export function greatQ(): TQ {
  const p = rp(PEOPLE), names = PEOPLE.map((x) => x.name);
  switch (rp(["ask", "ask", "face", "who", "do", "match"])) {
    case "face": {
      const F = PEOPLE.filter((x) => x.face), a = rp(F);
      return T("t:gface", { big: img(personPic(a.k), "phq"), bk: "html", sub: `${josa(a.who, "이에요/예요")}. 사진 속 이 사람은 누구일까요?`, opts: o4(a.name, F.map((x) => x.name)), ans: a.name });
    }
    case "who": return T("t:gwho", { big: "👑", sub: `‘${p.who}’, 누구일까요?`, opts: o4(p.name, names), ans: p.name });
    case "do": return T("t:gdo", { big: img(personPic(p.k), "phq"), bk: "html", sub: `${topic(p.name)} 어떤 사람일까요?`, opts: o4(p.who, PEOPLE.map((x) => x.who), 3), ans: p.who, long: true });
    case "match": return { ...match("t:gmatch", "위인과 어울리는 것을 이어요", sh([...PEOPLE]).slice(0, 3).map((x) => [x.name, x.thing] as [string, string])), t: "t:gmatch" };
    default: { const q = rp(p.quiz); return T("t:gask", { big: img(personPic(p.k), "phq"), bk: "html", sub: q[0], opts: sh([q[1], ...q[2].split("|")]), ans: q[1], long: true }); }
  }
}

/** 헷갈리는 꽃은 함께 내지 않아요 */
const apart = (a: Flower, b: Flower) => a !== b && !a.near?.includes(b.k) && !b.near?.includes(a.k);
function others(a: Flower, L: Flower[], n: number): Flower[] {
  const out: Flower[] = [];
  for (const x of sh([...L])) { if (out.length >= n) break; if (apart(a, x) && out.every((o) => apart(o, x))) out.push(x); }
  return out;
}
export function flowerQ(d: number): TQ {
  const L = d <= 1 ? FLOWERS.filter((f) => f.easy) : FLOWERS, a = rp(L);
  const big = img(flowerPic(a.k), "phq");
  switch (rp(["name", "name", "pick", "look", "tile", "match"])) {
    case "pick": return T("t:fpick", { big: "", sub: `${josa(a.name, "을/를")} 찾아봐요`, opts: sh([a, ...others(a, L, 3)]).map((x) => optPic(flowerPic(x.k))), ans: optPic(flowerPic(a.k)) });
    case "look": return T("t:flook", { big, bk: "html", sub: `${a.look} 이 꽃의 이름은?`, opts: o4(a.name, others(a, L, 3).map((x) => x.name)), ans: a.name });
    case "tile": {
      const need = [...a.name], extra = sh([...new Set(L.flatMap((x) => [...x.name]))].filter((c) => !need.includes(c))).slice(0, 2);
      return slots("t:ftile", "tiles", "꽃 이름을 글자 카드로 만들어요", need.map(() => null), need, extra, { big, voice: "사진 속 꽃 이름을 글자 카드로 만들어요" }) as QOut;
    }
    case "match": { const pick = [a, ...others(a, L, 2)]; return { ...match("t:fmatch", "꽃 사진과 이름을 이어요", pick.map((x) => [img(flowerPic(x.k), "lmsm"), x.name] as [string, string])), t: "t:fmatch" }; }
    default: return T("t:fname", { big, bk: "html", sub: "이 꽃의 이름은 무엇일까요?", opts: o4(a.name, others(a, L, 3).map((x) => x.name)), ans: a.name });
  }
}
/** 🏛️ 유명한 곳: 우리나라는 도시, 세계는 나라를 물어봐요(보기는 우리나라끼리 · 세계끼리) */
export function placeQ(): TQ {
  const a = rp(PLACES), side = PLACES.filter((x) => x.kr === a.kr), big = img(placePic(a.k), "phq");
  const names = side.map((x) => x.name);
  let k = rp(["name", "name", "at", "tell", "pick", "match", "sort"]);
  if (k === "at" && a.name.includes(a.at)) k = "name"; // 이름에 답이 들어 있는 곳(서울시청 · 수원 화성)은 묻지 않아요
  switch (k) {
    case "at": return T("t:pwhere", { big, bk: "html", sub: a.kr ? `${josa(a.name, "은/는")} 어디에 있을까요?` : `${josa(a.name, "은/는")} 어느 나라에 있을까요?`, opts: o4(a.at, side.map((x) => x.at)), ans: a.at });
    case "tell": return T("t:ptell", { big: a.kr ? "🏯" : "🌍", sub: `${a.tell} 어디일까요?`, opts: o4(a.name, names), ans: a.name });
    case "pick": return T("t:ppick", { big: "", sub: `${josa(a.name, "을/를")} 찾아봐요`, opts: sh([a, ...sh(side.filter((x) => x !== a)).slice(0, 3)]).map((x) => optPic(placePic(x.k), "장소 사진")), ans: optPic(placePic(a.k), "장소 사진") });
    case "match": return { ...match("t:pmatch", "사진과 이름을 이어요", sh([...side]).slice(0, 3).map((x) => [img(placePic(x.k), "lmsm"), x.name] as [string, string])), t: "t:pmatch" };
    case "sort": return { ...sort("t:psort", "우리나라에 있는 곳과 다른 나라에 있는 곳으로 나누어요", "우리나라", "다른 나라", PLACES.filter((x) => x.kr).map((x) => x.name), PLACES.filter((x) => !x.kr).map((x) => x.name), 4), t: "t:psort" };
    default: return T("t:pname", { big, bk: "html", sub: "이곳의 이름은 무엇일까요?", opts: o4(a.name, names), ans: a.name });
  }
}
export const PHOTO_THEMES = {
  spot: { s: "a" as const, name: "유명한 곳", g: placeQ },
  great: { s: "a" as const, name: "위인", g: greatQ },
  flower: { s: "s" as const, name: "꽃 이름", g: flowerQ }
};
