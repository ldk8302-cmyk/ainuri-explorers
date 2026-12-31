/** 🎈 이야기 질문 꾸미기: 질문마다 보여 줄 장면 그림과, 글을 아직 못 읽는 아이도 고를 수 있는 보기 그림 */
import { paintedScene } from "../art/painted";
import type { Story } from "../data/stories";

/**
 * [묻는 동안 장면, 맞힌 뒤 장면, 보기 그림(글로 된 보기만 · 데이터의 보기 순서 그대로)]
 * - 장면: 그림 파일 이름 뒤쪽("08c" → <책>-p08c.webp). 묻는 동안 그림에는 정답이 보이지 않게 골라요.
 * - 보기 그림: 이모지, 또는 "@그림 친구 키". 보기마다 모두 넣거나 모두 비워요(비우면 색 번호).
 */
type QA = [string, string, string[]?];
export const QUIZ_ART: Record<string, QA[]> = {
  pu: [
    ["03", "04b", ["🛏️", "🍽️", "🚪"]],
    ["05", "08c", ["@button", "🎀", "⭐"]],
    ["13", "13", ["☁️", "😴", "🍞"]],
    ["15", "16", ["💛", "🔥", "🍞"]],
    ["09", "18", ["🏠🏠", "🏠", "🏠🏠🏠"]]
  ],
  ballet: [
    ["02", "17c", ["🩰", "🏊", "🍳"]],
    ["12", "10d", ["🍞", "🐟", "🚗"]],
    ["13c", "14", ["💪", "🏠", "😴"]],
    ["15c", "16b", ["@chaebin2", "@hayul2", "@somin2"]],
    ["21e", "22c", ["🎵", "😢", "🏃"]]
  ],
  pu2: [
    ["01b", "02c", ["🧸", "🛏️", "🍳"]],
    ["06", "07b", ["⭐", "🌳", "☂️"]],
    ["06b", "09b", ["🧶", "🎀", "☁️"]],
    ["15b", "19", ["😢", "🍞", "😴"]],
    ["18c", "18", ["🎵", "🏃", "✋"]]
  ],
  pu3: [
    ["05b", "04e", ["@bench", "🚌", "🍳"]],
    ["01c", "06c", ["💧", "🍃", "🔔"]],
    ["11", "10b", ["@shop-o_dress", "🧣", "👒"]],
    ["16", "17c", ["@chaebin2", "@chaeeun", "@p-blue"]],
    ["24c", "24", ["@slide", "🍞", "🚲"]]
  ],
  dino: [["05", "06"], ["07", "07b"], ["04", "09c"], ["12", "15", ["🍖", "🦶", "😴"]], ["19", "20b", ["🎩", "⭐", "🧣"]]],
  ocean: [
    ["15", "16b", ["🐙", "🐢", "🐠"]],
    ["11b", "11c"],
    ["19", "20", ["🕸️", "👜", "⛵"]],
    ["18", "20", ["👦", "👩", "👧"]],
    ["22", "23b", ["🐳", "🐙", "🐧"]]
  ],
  jungle: [
    ["04", "11e", ["🐯", "🦁", "⛈️"]],
    ["07e", "07f", ["🩹", "🌷", "🍃"]],
    ["14", "13", ["@juhwan", "@jtiger", "@jfrog"]]
  ],
  santa: [
    ["05", "06", ["😌", "📢", "🙈"]],
    ["16b", "16", ["🧭", "🖍️", "🥚"]],
    ["08b", "08", ["🍪🍪", "😋", "🗑️"]]
  ],
  magpie: [
    ["03b", "03", ["@bigsnake", "🦉", "🐱"]],
    ["07", "08b", ["⛵", "@hut", "🌳"]],
    ["13b", "15", ["🔔", "🔔🔔", "🔔🔔🔔"]],
    ["11", "13b", ["@magpies", "🐰", "🐵"]],
    ["16", "16b", ["🍎", "@riceball", "🐟"]]
  ],
  peterpan: [
    ["03", "04b", ["@shadow", "🎩", "⛵"]],
    ["07b", "07c", ["@acorn", "👒", "@pillow"]],
    ["11b", "11", ["🐊", "🧜‍♀️", "🐶"]],
    ["14b", "14d", ["👏", "🎵", "😴"]],
    ["17c", "18b", ["🌸", "☀️", "⛄"]]
  ],
  gyeonu: [
    ["01", "01b", ["👟", "@cloth", "🍞"]],
    ["04", "04b", ["@flowerneck", "🎩", "🪁"]],
    ["07b", "07", ["🐰", "🐷", "🐮"]],
    ["11b", "12", ["❄️", "🌧️", "🍬"]],
    ["11", "14b", ["@starbirds", "🦆", "🐢"]]
  ],
  toots: [
    ["01", "01b", ["💨", "🥁", "🐉"]],
    ["05", "05b", ["🎈", "@post", "🪁"]],
    ["10", "12b", ["🍌", "🍎", "@kpear"]],
    ["14", "15b", ["⛵", "🦆", "🐢"]],
    ["16", "17", ["😴", "🎵", "😢"]]
  ],
  patjuk: [
    ["01b", "04", ["@redbean", "🥕", "🌽"]],
    ["10", "18", ["@ricecake", "@patjuk", "🍜"]],
    ["11b", "07b", ["@chestnut", "@strawmat", "@softturtle"]],
    ["13b", "14", ["@poop", "🍌", "🧊"]],
    ["15b", "16", ["@millstone", "@jige", "@patgranny"]]
  ],
  snowqueen: [
    ["02", "01b", ["🌹", "🌻", "🌷"]],
    ["04b", "03b", ["🌸", "@mirror", "🍬"]],
    ["12", "13", ["@crow", "@bird", "@reindeer"]],
    ["14", "15", ["🧩", "🍳", "💃"]],
    ["15b", "16b", ["☀️", "💧", "🔥"]]
  ],
  rapunzel: [
    ["02", "02b", ["🥬", "🍎", "🍞"]],
    ["06", "06b", ["@rapunzel", "@rope", "🌳"]],
    ["11b", "12b", ["🎩", "@ladder", "🪁"]],
    ["16", "16b", ["🗺️", "@rwitch", "🎵"]],
    ["15b", "17b", ["💧", "👓", "❄️"]]
  ],
  cinderella: [["05", "06", ["@coach", "🚂", "⛵"]], ["07", "09", ["🕛", "🕖", "🕒"]], ["08", "09"]],
  snowwhite: [["01", "02"], ["05", "09"], ["05", "06", ["@dwarf", "@pig1", "@turtle"]]],
  aladdin: [["04", "05"], ["02", "03"], ["08", "10", ["@magician", "@princessA", "@fairygm"]]],
  pigs: [["01", "07"], ["02", "05"], ["04", "08", ["♨️", "🥛", "🧃"]]],
  redhood: [["01", "02"], ["04", "05"], ["07", "09", ["@hunter", "@prince", "@woodcutter"]]],
  jack: [["01", "03"], ["06", "08"], ["06", "07", ["@giant", "@fairygm", "@princessA"]]],
  race: [["03", "08"], ["04", "05", ["😴", "🍚", "💃"]], ["04", "09", ["🏁", "💨", "🛌"]]],
  sunmoon: [["01", "02"], ["07", "09", ["@rope", "@ladder", "🎈"]], ["09", "11"]],
  heungbu: [["02", "03"], ["04", "05", ["💰", "@goblin", "💧"]], ["08", "09"]],
  axe: [["01", "06"], ["03", "04", ["@spirit", "@dragonking", "@magistrate"]], ["04", "07", ["@axegold", "@goldegg", "@kshoe"]]],
  kongjwi: [["03", "04"], ["07", "08"], ["02", "06", ["🐦", "🐰", "🐟"]]],
  jara: [["01", "03"], ["03", "01", ["🌊", "☁️", "🌳"]], ["05", "06", ["@rock", "🌳", "🏠"]]]
};

/** 그림이 따로 없는 보기: 파란 단추(구멍 네 개) · 나무 사다리 */
export const DRAWN: Record<string, string> = {
  "@cloth": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M7 12h27v24c0 4-3 6-6 6H13c-4 0-6-3-6-6z" fill="#f7a8c4" stroke="#b5587e" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 19h27M7 26h27" stroke="#fbe08a" stroke-width="3"/><path d="M7 32.500h27" stroke="#8fc7ea" stroke-width="3"/><path d="M34 12a5.500 5.500 0 0 1 7 5.500c0 3-2 5-4 5h-3z" fill="#e888ab" stroke="#b5587e" stroke-width="1.800" stroke-linejoin="round"/><path d="M5 12a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v5H10a5 5 0 0 1-5-5z" fill="#fbc3d6" stroke="#b5587e" stroke-width="1.800" stroke-linejoin="round"/></svg>`,
  "@shadow": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><ellipse cx="24" cy="42" rx="15" ry="3" fill="#c9cfe0"/><path d="M24 5a6 6 0 0 1 6 6c0 2.200-1 4-2.500 5l9 4.500c1.600.8 2 2.600 1 3.700-.7.8-1.800.9-2.800.5L30 22.500V28l3 11.500c.4 1.500-.5 2.700-1.900 2.700-1 0-1.900-.6-2.200-1.700L24 31l-4.900 9.500c-.5 1-1.500 1.600-2.500 1.400-1.300-.2-2-1.400-1.600-2.700L18 28v-5.500l-5 6c-.7.9-1.900 1-2.800.4-1-.8-1-2.200-.2-3.200l7-8.500c.9-1 2-1.300 3.500-1.200A6 6 0 0 1 24 5z" fill="#4a5273"/></svg>`,
  "@acorn": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M11 21c0 12 6 20 13 23 7-3 13-11 13-23z" fill="#d9995a" stroke="#7a4d2b" stroke-width="1.800" stroke-linejoin="round"/><path d="M7 21c0-8 8-12 17-12s17 4 17 12c0 1.500-1 2-2 2H9c-1 0-2-.5-2-2z" fill="#9a6538" stroke="#7a4d2b" stroke-width="1.800"/><path d="M24 9V4" stroke="#7a4d2b" stroke-width="3" stroke-linecap="round"/><path d="M13 19l4-5M21 19l4-6M29 19l4-5" stroke="#7a4d2b" stroke-width="1.400" stroke-linecap="round"/><circle cx="21" cy="31" r="1.700" fill="#7a4d2b"/><circle cx="27" cy="31" r="1.700" fill="#7a4d2b"/></svg>`,
  "@pillow": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M6 12c6 2 30 2 36 0 2 0 3 1 2 3-2 6-2 12 0 18 1 2 0 3-2 3-6-2-30-2-36 0-2 0-3-1-2-3 2-6 2-12 0-18-1-2 0-3 2-3z" fill="#fdf3e4" stroke="#b08a63" stroke-width="1.800" stroke-linejoin="round"/><path d="M12 18c3 4 3 8 0 12M36 18c-3 4-3 8 0 12" fill="none" stroke="#e2c9a6" stroke-width="1.800" stroke-linecap="round"/></svg>`,
  "@flowerneck": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M9 7c-6 17 1 33 15 33S45 24 39 7" fill="none" stroke="#6fa552" stroke-width="2.400" stroke-linecap="round"/>${[[9, 12], [9, 23], [15, 33], [24, 38], [33, 33], [39, 23], [39, 12]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-3.600" rx="2.300" ry="3" transform="rotate(${r})" fill="${i % 2 ? "#ffd95a" : "#fff"}" stroke="${i % 2 ? "#c9962a" : "#b9a98f"}" stroke-width=".8"/>`).join("")}<circle r="1.900" fill="${i % 2 ? "#f08a4b" : "#f6b93b"}"/></g>`).join("")}</svg>`,
  "@post": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M6 7h36v6H6z" fill="#a8703d" stroke="#6f4522" stroke-width="1.8" stroke-linejoin="round"/><path d="M19 13h10v24H19z" fill="#c58a4e" stroke="#6f4522" stroke-width="1.8"/><path d="M22.500 17v9M25.800 21v12M22.500 30v4" stroke="#96602f" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M14 37h20l3 6H11z" fill="#b9b5aa" stroke="#7b776c" stroke-width="1.800" stroke-linejoin="round"/></svg>`,
  "@kpear": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M24 13c1-4 2-6 4-8" stroke="#7a4d26" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M27 9c5-5 11-4 13-2-3 5-9 6-13 2z" fill="#7bb055" stroke="#4d7a33" stroke-width="1.500"/><path d="M24 14c4-2.500 17-2 17 13S31 43 24 43 7 42 7 27s13-15.500 17-13z" fill="#e9b949" stroke="#a87420" stroke-width="1.800"/><g fill="#c48c2c"><circle cx="16" cy="25" r="1"/><circle cx="21" cy="32" r="1"/><circle cx="29" cy="24" r="1"/><circle cx="33" cy="32" r="1"/><circle cx="25" cy="38" r="1"/><circle cx="14" cy="34" r="1"/></g><path d="M12.500 22c1-2.500 3-4 5-4.500" stroke="#fbe6a8" stroke-width="2.400" fill="none" stroke-linecap="round"/></svg>`,
  "@hut": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M10 25h28v15H10z" fill="#ecd3a4" stroke="#8a5f35" stroke-width="1.8"/><path d="M20 28h8.5v12H20z" fill="#fff6df" stroke="#8a5f35" stroke-width="1.6"/><path d="M24.2 28v12M20 32h8.5M20 36h8.5M13 29.5h4v4h-4zM32 29.5h4v4h-4z" fill="none" stroke="#8a5f35" stroke-width="1.1"/><path d="M3.5 27C7 15 14 9.5 24 9.5S41 15 44.5 27c-6-2.6-13-3.4-20.5-3.4S9.500 24.400 3.500 27z" fill="#d8ab58" stroke="#8a5f35" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 17l-3 6M18 13l-2 9M24 12v10M30 13l2 9M36 17l3 6" stroke="#b28338" stroke-width="1.4" stroke-linecap="round"/><path d="M6 41h36" stroke="#9c8a63" stroke-width="2" stroke-linecap="round"/></svg>`,
  "@riceball": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M4 33c8-7 32-7 40 0-6 8-34 8-40 0z" fill="#6fa653" stroke="#41702f" stroke-width="1.8"/><path d="M7 33.500h34" stroke="#41702f" stroke-width="1.200"/><circle cx="24" cy="22.500" r="13.500" fill="#fffdf6" stroke="#c9b58f" stroke-width="1.800"/><g fill="none" stroke="#e2d6bb" stroke-width="1.800" stroke-linecap="round"><path d="M17 18l2-1.500M23 14.500h2.200M29.500 18l1.600 1.600M19 25l2 1.200M26 23l2.200-.8M31 27l-1.500 1.500M23 30.500h2.200M16 23.500v1.800"/></g></svg>`,
  "@redbean": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><g fill="#8f2230" stroke="#5e1420" stroke-width="1.6"><ellipse cx="17" cy="19" rx="8" ry="6" transform="rotate(-24 17 19)"/><ellipse cx="32" cy="21" rx="8" ry="6" transform="rotate(20 32 21)"/><ellipse cx="24" cy="33" rx="8.5" ry="6.2" transform="rotate(-6 24 33)"/></g><g stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M13 18.5l4-2M29 18l4 1M21 31.5h5"/></g></svg>`,
  "@patjuk": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><path d="M5 22h38c0 11-7 18-19 18S5 33 5 22z" fill="#c08a4e" stroke="#7d5228" stroke-width="2"/><ellipse cx="24" cy="22" rx="19" ry="7" fill="#7c2530" stroke="#7d5228" stroke-width="2"/><g fill="#fff" stroke="#e3d3c4"><circle cx="17" cy="21.5" r="3.2"/><circle cx="26" cy="24" r="3.2"/><circle cx="32" cy="20.5" r="3"/></g><path d="M18 11c-2-3 2-4 0-7M29 11c-2-3 2-4 0-7" stroke="#b9a99a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  "@slide": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><ellipse cx="25" cy="43" rx="20" ry="2.400" fill="#d8cdbd"/><g stroke="#5b4a3a" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round"><path d="M6 42L9 17M14 42V17" stroke="#3f9c8c" stroke-width="2.600" fill="none"/><path d="M8.300 24h5.700M7.500 30h6.500M6.800 36h7.200" stroke="#3f9c8c" stroke-width="2.200" fill="none"/><path d="M7 17V9M21 17V9" stroke="#b79b7c" stroke-width="2.200" fill="none"/><path d="M4 10l10-6 10 6z" fill="#5fc2ae"/><path d="M6 17h16v3.500H6z" fill="#dba266"/><path d="M19 17c7 1 9 17 17 20.500 2.500 1 5 1 8 1V42c-5 .4-9 .2-12-1.500C24 36 23 22 19 21z" fill="#ffc83d"/></g><path d="M22.500 20.500c4.500 4.500 6 14 13 17.800 2 1 4.500 1.200 7 1.200" stroke="#fff0b8" stroke-width="1.500" fill="none" stroke-linecap="round"/></svg>`,
  "@bench": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><ellipse cx="24" cy="42" rx="19" ry="2.600" fill="#d8cdbd"/><g stroke="#7a4d2b" stroke-width="1.600" stroke-linejoin="round"><path d="M9 11h3.500v30H9zM35.500 11H39v30h-3.500z" fill="#b57a45"/><path d="M5.500 12h37v5.200h-37zM5.500 19.500h37v5.200h-37z" fill="#dba266"/><path d="M4 28.500h40l1.500 5.500h-43z" fill="#e9b87c"/><path d="M6 34h4v8H6zM38 34h4v8h-4z" fill="#b57a45"/></g><path d="M8 13.800h12M8 21.300h9M8 30.500h15" stroke="#f7dcb4" stroke-width="1.300" stroke-linecap="round"/></svg>`,
  "@button": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><circle cx="24" cy="25.5" r="19" fill="#1f5fae"/><circle cx="24" cy="23.5" r="19" fill="#3f8fe6"/><circle cx="24" cy="23.5" r="13.5" fill="#5aa7f2" stroke="#2f78cc" stroke-width="2"/><path d="M10 16a17 17 0 0 1 11-9" fill="none" stroke="#bfe0ff" stroke-width="3" stroke-linecap="round"/><g fill="#1d4f94"><circle cx="19.5" cy="19" r="2.7"/><circle cx="28.5" cy="19" r="2.7"/><circle cx="19.5" cy="28" r="2.7"/><circle cx="28.5" cy="28" r="2.7"/></g></svg>`,
  "@ladder": `<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><g transform="rotate(12 24 24)" stroke-linecap="round" fill="none"><path d="M17 5v38M31 5v38" stroke="#8a5a2b" stroke-width="5.5"/><path d="M17 5v38M31 5v38" stroke="#c98f4e" stroke-width="3"/><path d="M17 12h14M17 20h14M17 28h14M17 36h14" stroke="#8a5a2b" stroke-width="5"/><path d="M18 11.6h12M18 19.6h12M18 27.6h12M18 35.6h12" stroke="#e2b176" stroke-width="2.6"/></g></svg>` };

/** 질문 장면 그림 주소(when: 묻는 동안 · 맞힌 뒤) · 없으면 "" */
export function quizScene(s: Story, qi: number, when: "ask" | "yes"): string {
  const f = QUIZ_ART[s.k]?.[qi]?.[when === "ask" ? 0 : 1];
  return f ? paintedScene(s.k, Number(f.slice(0, 2)) - 1, f.slice(2)) : "";
}
export const quizIcon = (s: Story, qi: number, opt: string): string =>
  QUIZ_ART[s.k]?.[qi]?.[2]?.[s.quiz[qi].opts.indexOf(opt)] || "";

/** "Under the table (식탁 밑)" → 영어와 한국어로 나눠요. 한국어만 있으면 ko만 */
export function twoLang(t: string): { en: string; ko: string } {
  const m = /^([^가-힣]+?)\s*\(([^()]*[가-힣][^()]*)\)$/.exec(t);
  return m ? { en: m[1], ko: m[2] } : { en: "", ko: t };
}

/** 책마다 다른 배경: 밤하늘 마을 · 바다 · 정글 · 공룡 숲 · 눈 · 명작 · 전래동화 */
export const quizTheme = (s: Story): string =>
  s.k === "pu2" || s.k === "pu3" ? "pu" : ["pu", "dino", "ocean", "jungle", "santa", "ballet"].includes(s.k) ? s.k : s.cat === "korea" ? "korea" : s.cat === "world" ? "world" : "pic";

/** 화면 맨 뒤 배경(언덕 두 겹 + 별 · 물방울 · 눈) */
export function quizBg(s: Story | null): string {
  const dots = Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 37 + 6) % 97}%;top:${(i * 23 + 3) % 78}%;--s:${4 + ((i * 7) % 5) * 1.6}px;animation-delay:${-((i * 13) % 40) / 10}s"></i>`).join("");
  return `<div class="sqbg sq-${s ? quizTheme(s) : "shelf"}" aria-hidden="true">${dots}<svg viewBox="0 0 400 120" preserveAspectRatio="none"><path class="h1" d="M0 52 C60 14 120 20 190 48 S330 78 400 30 V120 H0Z"/><path class="h2" d="M0 86 C70 58 150 62 220 84 S350 96 400 68 V120 H0Z"/></svg></div>`;
}
