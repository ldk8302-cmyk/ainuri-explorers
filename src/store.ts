import { API_URL } from "./config";
import { cleanName } from "./core/util";
import { blank, normalize, type Player } from "./game/player";

/** 앱 전체 상태 */
export const st = {
  P: {} as Record<string, Player>,
  me: null as string | null,
  code: "",
  cls: "",          // 반 이름(서버가 알려 줘요)
  tea: [] as string[], // 이 반 선생님 이름(서버 또는 이 기기)
  ren: {} as Record<string, [string, number, string]>, // 선생님이 바꾼 이름: 옛 id → [새 id, 시각, 새 이름]
  net: "",          // 인터넷 안내
  msg: "",          // 화면 위 안내
  lastSave: 0,
  pwv: false,       // 서버가 그림 비밀번호를 알아요(새 Apps Script)
  pwk: [] as string[], // 그림 비밀번호를 정한 친구 id
  playing: false,
  hold: false       // 결과 화면을 보여 주는 중
};

const LS = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* 저장 공간이 없어도 계속 */ } },
  del(k: string) { try { localStorage.removeItem(k); } catch { /* */ } }
};
export { LS };

export const serverMode = () => !!API_URL;

export function get(id: string): Player {
  const p = st.P[id];
  if (p && p.id === id) return p;
  st.P[id] = normalize(id, p || blank(id));
  return st.P[id];
}

export function loadLocal() {
  st.code = LS.get("kk-code") || "";
  st.cls = LS.get("kk-cls") || "";
  try { const t = JSON.parse(LS.get("kk-tea") || "[]"); st.tea = Array.isArray(t) ? t.map((x) => String(x ?? "")).slice(0, 2) : []; } catch { st.tea = []; }
  // 이 기기의 기록(kk-p)이 어느 반 것인지 기억해요(예전 기기: 지금 코드의 반)
  if (st.code && LS.get("kk-pc") === null) LS.set("kk-pc", st.code);
  st.me = LS.get("kk-me");
  let raw: Record<string, unknown> = {};
  try { raw = JSON.parse(LS.get("kk-p") || "{}") || {}; } catch { raw = {}; }
  st.P = {};
  for (const id in raw) { const p = normalize(id, raw[id]); if (p.n) st.P[id] = p; }
  // 내 기록이 없으면 이름·성별로 다시 만들어요
  if (st.me && !st.P[st.me]) {
    const n = cleanName(LS.get("kk-nm"));
    if (!n) st.me = null;
    else st.P[st.me] = Object.assign(blank(st.me), { n, g: LS.get("kk-g") === "f" ? "f" : "m" });
  }
}

/**
 * 반(학급 코드) 바꾸기: 지금 반의 기록은 따로 보관하고, 새 반의 기록을 꺼내요.
 * 한 기기를 여러 반이 같이 써도 친구 목록·순위·내 캐릭터가 섞이지 않아요.
 */
export function useClass(code: string) {
  st.pwv = false; st.pwk = []; // 🔑 그림 비밀번호 목록은 그 반 서버에서 새로 받아요
  const pc = LS.get("kk-pc");
  if (pc && pc !== code) {
    LS.set("kk-p@" + pc, LS.get("kk-p") || "{}");
    LS.set("kk-me@" + pc, JSON.stringify({ me: st.me === "__op" ? LS.get("kk-me") : st.me, nm: LS.get("kk-nm"), g: LS.get("kk-g"), mec: LS.get("kk-mec") }));
    LS.set("kk-p", LS.get("kk-p@" + code) || "{}");
    let m: { me?: string | null; nm?: string | null; g?: string | null; mec?: string | null } = {};
    try { m = JSON.parse(LS.get("kk-me@" + code) || "{}") || {}; } catch { m = {}; }
    for (const [k, v] of [["kk-me", m.me], ["kk-nm", m.nm], ["kk-g", m.g]] as const) if (v) LS.set(k, v); else LS.del(k);
    if (typeof m.mec === "string") LS.set("kk-mec", m.mec); else LS.del("kk-mec");
    LS.del("kk-cls"); LS.del("kk-tea"); // 반 이름·선생님 이름은 새 반 서버가 다시 알려 줘요
    try { sessionStorage.removeItem("kk-tch"); sessionStorage.removeItem("kk-tpw"); } catch { /* 선생님 화면은 반마다 다시 열어요 */ }
  }
  LS.set("kk-pc", code); LS.set("kk-code", code);
  loadLocal();
}
/** 다른 반 코드로 들어가기(코드 입력 화면으로) */
export function leaveClass() { st.code = ""; LS.del("kk-code"); st.pwv = false; st.pwk = []; }

/** 🛠️ 관리자(__op)는 저장하지 않아요 */
export function saveLocal() { const { __op: _, ...rest } = st.P; LS.set("kk-p", JSON.stringify(rest)); }

export const players = () => Object.values(st.P).filter((p) => p.n && p.id !== "__op");
/** 기존 반(파랑새반)인가요? 다른 반은 서버가 반 이름을 알려 줘요. 이 기기에만 저장하는 모드도 기존 반으로 봐요 */
export const isBaseClass = () => !st.cls || /파랑새/.test(st.cls);
/** 🐦 파랑새반 코드로 들어왔나요?(서버 모드 · 기존 반 코드 · 모두의반 아님) — 파랑새반 이야기 책장을 보여 줘요
 *  기존 반은 반 이름(CLASS_NAME)이 "파랑새반"이거나 아직 이름이 없어요. 🐰 토끼반도 함께 봐요. 다른 반·모두의반은 서버가 반 이름을 꼭 알려 줘요 */
/** 🔒 미리 보기 책(아직 배포하지 않은 책): 주소 끝에 ?preview=on 을 붙여 한 번 들어오면 그 기기에서 보여요(?preview=off 로 다시 숨겨요) */
export function isPreview(): boolean {
  try {
    const q = new URLSearchParams(location.search).get("preview");
    if (q === "on") localStorage.setItem("kk-preview", "1"); else if (q === "off") localStorage.removeItem("kk-preview");
    return localStorage.getItem("kk-preview") === "1";
  } catch { return false; }
}
/** 🐰 토끼반도 파랑새반 이야기를 모두 함께 봐요(반 이름에 "토끼"가 들어간 반) */
export const isRabbitClass = () => !!st.cls && /토끼/.test(st.cls);
/** 🔒 파랑새반 · 토끼반에서만 보이는 책방의 방: 파랑새반 이야기 · 푸언니 이야기 */
export const classOnly = (cat?: string) => cat === "blue" || cat === "pu";
export const isBlueClass = () => serverMode() && !!st.code && st.code !== "together" && (isBaseClass() || isRabbitClass());
