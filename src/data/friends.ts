/**
 * 🧸 늘 함께 나오는 네 친구: 푸언니 · 사과푸 · 언니(여섯 살) · 동생(아기) — 홈 · 장소 길 · 수업 · 문제 · 칭찬 화면이 함께 써요.
 * 크기는 언니를 1로 볼 때의 키예요(한 화면에 여럿이 설 때 비율이 늘 같게). 그림마다 보는 곳이 달라요(아래 표) → 그림 · 문제 옆에서는 보는 친구를, 말을 걸거나 축하할 때만 정면을 쓰세요.
 */
const C = (k: string) => `art/chars/ch-${k}.webp`;
export interface Friend { src: string; h: number }
const F = (k: string, h: number): Friend => ({ src: C(k), h });
const P = (k: string, h: number): Friend => ({ src: `art/friends/fr-${k}.webp`, h }); // 새 그림(scripts/art/friends_cut.py)
export const FR = {
  puWave: F("pu-wave", .74), puHeart: F("pu-heart", .7), puLaugh: F("pu-laugh", .7), puDance: F("pu-dancer", .76), puParty: F("pu-birthday", .74), puOh: F("pu-surprise", .7), puCook: F("pu-cook", .78), puFlower: F("pu-flower", .7), puSwim: F("pu-swim", .7), puBallet: F("pu-ballet", .8),
  apple: F("p-apple", .7), big: F("chaebin", 1), big2: F("chaebin2", 1), little: F("chaeeun", .68),
  /* 정면(아이)을 봐요: 인사 · 축하 · 칭찬 */
  bigHi: P("big-hi", 1), bigJump: P("big-jump", .97), bigGood: P("big-good", 1), bigGo: P("big-go", 1), bigPencil: P("big-pencil", 1),
  littleHi: P("little-hi", .68), littleYay: P("little-yay", .68), littleClap: P("little-clap", .68),
  puJump: P("pu-jump", .74), puClap: P("pu-clap", .72), appleHi: P("apple-hi", .74), appleJump: P("apple-jump", .74),
  /* 오른쪽을 봐요 → 그림 · 문제의 왼쪽에 세워요 */
  bigPoint: P("big-point", 1), bigThink: P("big-think", 1), bigListen: P("big-listen", 1), bigLook: P("big-look", 1), bigRun: P("big-run", .95), littlePoint: P("little-point", .68), littleWow: P("little-wow", .68),
  puPoint: P("pu-point", .74), puThink: P("pu-think", .74), puLook: P("pu-look", .74), puTalk: P("pu-talk", .74), puListen: P("pu-listen", .74), puWow: P("pu-wow", .74), applePoint: P("apple-point", .74), appleThink: P("apple-think", .74),
  /* 들고 있는 것을 봐요(책 · 선물 · 블록) */
  bigRead: P("big-read", 1), bigGift: P("big-gift", 1), littleSit: P("little-sit", .58), puRead: P("pu-read", .64), appleRead: P("apple-read", .66), appleGift: P("apple-gift", .74),
  /* 랑이는 왼쪽을 봐요 → 오른쪽에 세워요 */
  tigerTalk: P("tiger-talk", .76), tigerListen: P("tiger-listen", .76), tigerWow: P("tiger-wow", .76)
};
/** 맞혔을 때 크게 나와 축하하는 차례 */
export const YAY: Friend[] = [FR.puJump, FR.bigJump, FR.appleJump, FR.littleYay, FR.puClap, FR.bigGood, FR.littleClap, FR.puLaugh, FR.appleHi, FR.bigHi, FR.littleHi];
export const friendImg = (f: Friend, unit: number, cls = "") => `<img class="fr ${cls}" src="${f.src}" alt="" draggable="false" style="height:${Math.round(unit * f.h)}px">`;
