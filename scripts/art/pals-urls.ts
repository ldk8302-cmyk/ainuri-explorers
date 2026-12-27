import { ITEMS } from "../../src/data/items";
import { dollUrl, petUrl } from "../../src/art/shopPics";
console.log(JSON.stringify(ITEMS.filter((i) => i.slot === "dl" || i.slot === "pe").map((i) => [i.id, i.slot === "dl" ? dollUrl(i.v) : petUrl(i.v)])));
