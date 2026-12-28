/**
 * 👑 위인 · 🌸 꽃과 식물 · 🦁 동물·공룡 · 🏛️ 유명한 곳: 진짜 사진을 보고 푸는 주제 문제
 * 사진 이름(alt)에는 정답을 적지 않아요.
 */
import { rp, sh } from "../core/util";
import { josa, topic } from "../core/hangul";
import { o4 } from "./common";
import { match, slots, sort } from "./interactive";
import { PEOPLE, personPic, type Person } from "../data/people";
import { FLOWERS, flowerPic, type Flower } from "../data/flowers";
import { AIR, GILL, LANDS, SEAS, SEA_KINDS, DINOS_ON, DINO_OPEN, PETS_ON, PET_OPEN, PLANTS, animalPic, dinoPic, petPic, plantPic } from "../data/nature";
import { PLACES, placePic, whereAsk } from "../data/places";
import { PLACE_STORY } from "../data/placeStory";
import type { QIn, QOut } from "./types";

type TQ = QIn & { t: string };
const T = (t: string, q: QIn): TQ => ({ ...q, t });
const img = (src: string, cls: string) => `<img class="${cls}" src="${src}" alt="사진" draggable="false">`;
/** 보기로 쓰는 사진(SVG 보기 칸을 그대로 써요) */
const optPic = (src: string, nm = "꽃 사진") => `<svg class="scene phopt" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="${nm}"><image href="${src}" width="120" height="120" preserveAspectRatio="xMidYMid slice"/></svg>`;

/** 하는 일이 닮아서 "누구일까요?" 보기에 함께 내면 헷갈리는 위인들 */
const KIN = [["gwan", "kimys", "yi", "gyebaek", "eulji", "gang", "jangbo"], ["sejong", "gwanggae", "seondeok"], ["sejong", "jusg", "jeong"], ["shin", "kimhd"], ["jang", "jeong", "kimjh"], ["gwanggae", "eulji"], ["jisung", "son", "messi", "pele"], ["kimgu", "ahn", "yu"], ["gandhi", "mandela", "king", "lincoln"], ["mozart", "beet"], ["teresa", "schw", "night"], ["newton", "ein", "hawk", "curie"], ["jobs", "gates"], ["mj", "bts", "jo"], ["yundj", "han", "ander"], ["paik", "gogh", "vinci"], ["edison", "vinci", "jang"], ["bong", "chap", "disney"], ["sejong", "yi", "shin"]];
const akin = (a: Person, b: Person) => a !== b && KIN.some((g) => g.includes(a.k) && g.includes(b.k));
type Side = "kr" | "w" | undefined;
const sideOf = <T extends { kr: boolean }>(L: T[], s: Side) => (s ? L.filter((x) => x.kr === (s === "kr")) : L);
export function greatQ(sd?: Side): TQ {
  const P = sideOf(PEOPLE, sd), p = rp(P), names = P.filter((x) => !akin(x, p)).map((x) => x.name);
  switch (rp(["ask", "ask", "face", "who", "do", "match"])) {
    case "face": {
      const F = P.filter((x) => x.face), a = rp(F);
      return T("t:gface", { big: img(personPic(a.k), "phq"), bk: "html", sub: `${josa(a.who, "이에요/예요")}. 사진 속 이 사람은 누구일까요?`, opts: o4(a.name, F.filter((x) => !akin(x, a)).map((x) => x.name)), ans: a.name });
    }
    case "who": return T("t:gwho", { big: "👑", sub: `‘${p.who}’, 누구일까요?`, opts: o4(p.name, names), ans: p.name });
    case "do": return T("t:gdo", { big: img(personPic(p.k), "phq"), bk: "html", sub: `${topic(p.name)} 어떤 사람일까요?`, opts: o4(p.who, P.filter((x) => !akin(x, p)).map((x) => x.who), 3), ans: p.who, long: true });
    case "match": return { ...match("t:gmatch", "위인과 어울리는 것을 이어요", sh([...P]).slice(0, 3).map((x) => [x.name, x.thing] as [string, string])), t: "t:gmatch" };
    default: { const q = rp(p.quiz); return T("t:gask", { big: img(personPic(p.k), "phq"), bk: "html", sub: q[0], opts: sh([q[1], ...q[2].split("|")]), ans: q[1], long: true }); }
  }
}

/** 헷갈리는 꽃은 함께 내지 않아요 */
type Near = { k: string; near?: string[] };
const apart = (a: Near, b: Near) => a !== b && !a.near?.includes(b.k) && !b.near?.includes(a.k);
function others<T extends Near>(a: T, L: T[], n: number): T[] {
  const out: T[] = [];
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
type Nat = Near & { name: string; look: string; easy?: boolean };
/** 🌿 식물 · 🦁 동물 · 🐶 개와 고양이 · 🦖 공룡: 사진 이름 · 사진 찾기 · 생김새 · 글자 카드 · 짝 잇기(문제 열쇠 t:<c>name …) */
function natQ<T extends Nat>(c: string, one: string, all: T[], src: (k: string) => string, d: number, more: string[] = []): TQ {
  const L = d <= 1 ? all.filter((x) => x.easy) : all, a = rp(L), big = img(src(a.k), "phq"), op = (x: T) => optPic(src(x.k), `${one} 사진`), O = others(a, L, 3);
  let k = rp(["name", "name", "pick", "look", "tile", "match", ...more]);
  if (k === "tile" && (a.name.length > 5 || a.name.length < 2 || a.name.includes(" "))) k = "name"; // 글자 카드는 두 글자부터 다섯 글자까지
  switch (k) {
    case "pick": return T(`t:${c}pick`, { big: "", sub: `${josa(a.name, "을/를")} 찾아봐요`, opts: sh([a, ...O]).map(op), ans: op(a) });
    case "look": return T(`t:${c}look`, { big, bk: "html", sub: `${a.look} ${c === "l" ? "이 식물의 이름은?" : "누구일까요?"}`, opts: o4(a.name, O.map((x) => x.name)), ans: a.name });
    case "tile": {
      const need = [...a.name], extra = sh([...new Set(L.flatMap((x) => [...x.name]))].filter((w) => w !== " " && !need.includes(w))).slice(0, 2);
      return slots(`t:${c}tile`, "tiles", `${one} 이름을 글자 카드로 만들어요`, need.map(() => null), need, extra, { big, voice: `사진 속 ${one} 이름을 글자 카드로 만들어요` }) as QOut;
    }
    case "match": return { ...match(`t:${c}match`, `${one} 사진과 이름을 이어요`, [a, ...O.slice(0, 2)].map((x) => [img(src(x.k), "lmsm"), x.name] as [string, string])), t: `t:${c}match` };
    case "born": return { ...sort("t:zborn", "알을 낳는 동물과 새끼를 낳는 동물로 나누어요", "알을 낳아요", "새끼를 낳아요", nms(LANDS.filter((x) => x.born === "알")), nms(LANDS.filter((x) => x.born === "새끼")), 4), t: "t:zborn" };
    case "eat": return { ...sort("t:zeat", "풀을 먹는 동물과 고기를 먹는 동물로 나누어요", "풀을 먹어요", "고기를 먹어요", nms(LANDS.filter((x) => x.eat === "풀")), nms(LANDS.filter((x) => x.eat === "고기" && x.kind !== "bug")), 4), t: "t:zeat" };
    case "breath": return { ...sort("t:obreath", "물 위로 올라와 숨을 쉬는 동물과 물속에서 숨을 쉬는 동물로 나누어요", "물 위에서 숨 쉬어요", "물속에서 숨 쉬어요", nms(AIR), nms(GILL), 4), t: "t:obreath" };
    case "sea": return { ...sort("t:okind", "고래와 상어로 나누어요", "🐋 고래", "🦈 상어", nms(SEAS.filter((x) => x.kind === "whale" && x.k !== "dolph" && x.k !== "pinkd")), nms(SEAS.filter((x) => x.kind === "shark" && x.k !== "whsha")), 4), t: "t:okind" };
    case "deat": return { ...sort("t:deat", "풀을 먹은 공룡과 고기를 먹은 공룡으로 나누어요", "풀을 먹었어요", "고기를 먹었어요", nms(DINOS_ON.filter((x) => x.kind === "풀")), nms(DINOS_ON.filter((x) => x.kind === "고기")), 4), t: "t:deat" };
    case "kind": return { ...sort("t:bkind", "강아지와 고양이로 나누어요", "🐶 강아지", "🐱 고양이", nms(PETS_ON.filter((x) => x.kind === "dog")), nms(PETS_ON.filter((x) => x.kind === "cat")), 4, "강아지와 고양이로 나누어요"), t: "t:bkind" };
    default: return T(`t:${c}name`, { big, bk: "html", sub: `이 ${one}의 이름은 무엇일까요?`, opts: o4(a.name, O.map((x) => x.name)), ans: a.name });
  }
}
const nms = (L: { name: string }[]) => L.map((x) => x.name);
const plantQ = (d: number) => natQ("l", "식물", PLANTS, plantPic, d);
const animalQ = (d: number) => natQ("z", "동물", LANDS, animalPic, d, ["born", "eat"]);
/** 🐠 수중동물: 쉬울 때는 골고루, 어려워지면 같은 묶음(상어끼리 · 고래끼리 …)에서 보기가 나와요 */
const seaQ = (d: number) => { const k = rp(SEA_KINDS)[0], L = d >= 3 && k !== "ice" && k !== "seal" ? SEAS.filter((x) => x.kind === k) : SEAS; return natQ("o", "수중동물", L, animalPic, d >= 3 ? Math.max(2, d) : d, ["breath", "sea"]); };
/** 보기는 강아지끼리 · 고양이끼리 */
const petQ = (d: number) => { const k = rp(["dog", "cat"]); return natQ("b", k === "dog" ? "강아지" : "고양이", PETS_ON.filter((x) => x.kind === k), petPic, Math.max(2, d), ["kind"]); };
const dinoQ = (d: number) => natQ("d", "공룡", DINOS_ON.filter((x) => x.kind !== "이웃"), dinoPic, d, ["deat"]); // 익룡 · 바다 이웃은 공룡이 아니라서 카드로만 만나요
/** 🏛️ 유명한 곳: 우리나라는 도시, 세계는 나라를 물어봐요(보기는 우리나라끼리 · 세계끼리) */
export function placeQ(sd?: Side): TQ {
  const a = rp(sideOf(PLACES, sd)), side = PLACES.filter((x) => x.kr === a.kr), big = img(placePic(a.k), "phq");
  const names = side.map((x) => x.name);
  let k = rp(["name", "name", "at", "tell", "ask", "ask", "pick", "match", sd ? "old" : "sort"]);
  if (k === "at" && a.name.includes(a.at)) k = "name"; // 이름에 답이 들어 있는 곳(서울시청 · 수원 화성)은 묻지 않아요
  switch (k) {
    case "at": return T("t:pwhere", { big, bk: "html", sub: whereAsk(a), opts: o4(a.at, side.map((x) => x.at).filter((x) => !(a.near ?? []).includes(x))), ans: a.at });
    case "ask": { const q = rp(PLACE_STORY[a.k].quiz); return T("t:pask", { big, bk: "html", sub: q[0], opts: sh([q[1], ...q[2].split("|")]), ans: q[1], long: true }); }
    case "tell": return T("t:ptell", { big: a.kr ? "🏯" : "🌍", sub: `${a.tell} 어디일까요?`, opts: o4(a.name, names), ans: a.name });
    case "pick": return T("t:ppick", { big: "", sub: `${josa(a.name, "을/를")} 찾아봐요`, opts: sh([a, ...sh(side.filter((x) => x !== a)).slice(0, 3)]).map((x) => optPic(placePic(x.k), "장소 사진")), ans: optPic(placePic(a.k), "장소 사진") });
    case "match": return { ...match("t:pmatch", "사진과 이름을 이어요", sh([...side]).slice(0, 3).map((x) => [img(placePic(x.k), "lmsm"), x.name] as [string, string])), t: "t:pmatch" };
    case "old": return { ...sort("t:pold", "옛날에 지은 곳과 멋진 새 건물로 나누어요", "옛날에 지은 곳", "멋진 새 건물", side.filter((x) => x.kind === "old").map((x) => x.name), side.filter((x) => x.kind === "new" && !["cityhall", "assembly", "empire", "opera", "b63"].includes(x.k)).map((x) => x.name), 4), t: "t:pold" };
    case "sort": return { ...sort("t:psort", "우리나라에 있는 곳과 다른 나라에 있는 곳으로 나누어요", "우리나라", "다른 나라", PLACES.filter((x) => x.kr).map((x) => x.name), PLACES.filter((x) => !x.kr).map((x) => x.name), 4), t: "t:psort" };
    default: return T("t:pname", { big, bk: "html", sub: "이곳의 이름은 무엇일까요?", opts: o4(a.name, names), ans: a.name });
  }
}
const th = (name: string, g: (d: number) => TQ, s: "a" | "s" = "a") => ({ s, name, g });
export const PHOTO_THEMES = {
  spot: th("유명한 곳", () => placeQ()), "spot-kr": th("국내 유명한 곳", () => placeQ("kr")), "spot-w": th("해외 유명한 곳", () => placeQ("w")),
  great: th("위인", () => greatQ()), "great-kr": th("국내 위인", () => greatQ("kr")), "great-w": th("해외 위인", () => greatQ("w")),
  flower: th("꽃과 식물", (d) => rp([flowerQ, plantQ])(d), "s"), "flower-flo": th("꽃 이름", flowerQ, "s"), "flower-pla": th("식물 이름", plantQ, "s"),
  ani: th(DINO_OPEN ? "동물·공룡" : "동물 친구", (d) => rp([animalQ, seaQ, ...(PET_OPEN ? [petQ] : []), ...(DINO_OPEN ? [dinoQ] : [])])(d), "s"), "ani-all": th("동물", animalQ, "s"), "ani-sea": th("수중동물", seaQ, "s"), ...(PET_OPEN ? { "ani-pet": th("개와 고양이", petQ, "s") } : {}), ...(DINO_OPEN ? { "ani-din": th("공룡", dinoQ, "s") } : {})
};
