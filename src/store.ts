import { API_URL } from "./config";
import { cleanName } from "./core/util";
import { blank, normalize, type Player } from "./game/player";

/** 앱 전체 상태 */
export const st = {
  P: {} as Record<string, Player>,
  me: null as string | null,
  code: "",
  cls: "",          // 반 이름(서버가 알려 줘요)
  ren: {} as Record<string, [string, number, string]>, // 선생님이 바꾼 이름: 옛 id → [새 id, 시각, 새 이름]
  net: "",          // 인터넷 안내
  msg: "",          // 화면 위 안내
  lastSave: 0,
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
  const pc = LS.get("kk-pc");
  if (pc && pc !== code) {
    LS.set("kk-p@" + pc, LS.get("kk-p") || "{}");
    LS.set("kk-me@" + pc, JSON.stringify({ me: st.me, nm: LS.get("kk-nm"), g: LS.get("kk-g") }));
    LS.set("kk-p", LS.get("kk-p@" + code) || "{}");
    let m: { me?: string | null; nm?: string | null; g?: string | null } = {};
    try { m = JSON.parse(LS.get("kk-me@" + code) || "{}") || {}; } catch { m = {}; }
    for (const [k, v] of [["kk-me", m.me], ["kk-nm", m.nm], ["kk-g", m.g]] as const) if (v) LS.set(k, v); else LS.del(k);
    LS.del("kk-cls");
    try { sessionStorage.removeItem("kk-tch"); sessionStorage.removeItem("kk-tpw"); } catch { /* 선생님 화면은 반마다 다시 열어요 */ }
  }
  LS.set("kk-pc", code); LS.set("kk-code", code);
  loadLocal();
}
/** 다른 반 코드로 들어가기(코드 입력 화면으로) */
export function leaveClass() { st.code = ""; LS.del("kk-code"); }

export function saveLocal() { LS.set("kk-p", JSON.stringify(st.P)); }

export const players = () => Object.values(st.P).filter((p) => p.n);
