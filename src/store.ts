import { API_URL } from "./config";
import { cleanName } from "./core/util";
import { blank, normalize, type Player } from "./game/player";

/** 앱 전체 상태 */
export const st = {
  P: {} as Record<string, Player>,
  me: null as string | null,
  code: "",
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

export function saveLocal() { LS.set("kk-p", JSON.stringify(st.P)); }

export const players = () => Object.values(st.P).filter((p) => p.n);
