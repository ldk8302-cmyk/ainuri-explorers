/** 진짜 숨은그림의 보기 그림(art/emoji 에 없는 물건) → public/art/hide/obj/<이름>.svg. Fluent Emoji Flat(MIT)에서 뽑아요.  node scripts/hideObj.mjs
 *  선생님 그림(art-src/hide/icons-N.png)이 오면 같은 이름의 webp 로 바꿔요. */
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
const require = createRequire(import.meta.url), set = require("@iconify-json/fluent-emoji-flat/icons.json"), chars = require("@iconify-json/fluent-emoji-flat/chars.json");
const L = { comb: "🪮", heart: "❤️", spoon: "🥄", boot: "👢", glasses: "👓", hammer: "🔨", ladder: "🪜", feather: "🪶", toothbrush: "🪥", bottle: "🧴", star: "⭐", moon: "🌙", cup: "☕", fork: "🍴", leaf: "🍃", house: "🏠", mushroom: "🍄", crown: "👑", ribbon: "🎀", fan: "🪭", broom: "🧹", cane: "🦯",
  cat: "🐱", dog: "🐶", rabbit: "🐰", bird: "🐦", hedgehog: "🦔", elephant: "🐘", giraffe: "🦒", squirrel: "🐿️", bear: "🐻", crocodile: "🐊", snake: "🐍", camel: "🐫", lizard: "🦎", horse: "🐴", dolphin: "🐬", shell: "🐚", grapes: "🍇", tree: "🌳", shoe: "👞", trousers: "👖", skirt: "👗", bag: "👜", phone: "☎️", boat: "⛵" };
const out = new URL("../public/art/hide/obj/", import.meta.url).pathname; mkdirSync(out, { recursive: true });
for (const [n, e] of Object.entries(L)) {
  const h = [...e].map((c) => c.codePointAt(0).toString(16)); let k = chars[h.join("-")] || chars[h.filter((x) => x !== "fe0f").join("-")]; while (k && !set.icons[k]) k = set.aliases?.[k]?.parent;
  if (!k) throw new Error(n + " 그림이 없어요"); const w = set.width || 32, H = set.height || 32; writeFileSync(`${out}${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${H}">${set.icons[k].body}</svg>`);
}
console.log(Object.keys(L).length, "개");
