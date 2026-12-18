import { API_URL, REFRESH_MS } from "./config";
import { st, get, saveLocal, LS } from "./store";
import { normalize, progress, type Player } from "./game/player";
import { N } from "./core/util";
import { mergeSteps, setSteps, steps } from "./game/map";

export type LoadResult = "ok" | "badcode" | "neterr" | "off";

/** 서버에서 모든 친구 기록 불러오기 (GET ?k=학급코드 — c 는 Apps Script 예약 파라미터라 쓸 수 없어요) */
export async function loadAll(): Promise<LoadResult> {
  if (!API_URL || !st.code) return "off";
  try {
    const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tm = setTimeout(() => ctl?.abort(), 12000);
    const r = await fetch(API_URL + (API_URL.includes("?") ? "&" : "?") + "k=" + encodeURIComponent(st.code) + "&t=" + Date.now(), { signal: ctl?.signal, cache: "no-store" });
    clearTimeout(tm);
    const j = await r.json();
    if (j && j.error) {
      st.code = ""; LS.del("kk-code");
      st.msg = "학급 코드가 달라요. 선생님께 여쭤보고 다시 입력해 주세요.";
      return "badcode";
    }
    const cls = typeof j?.cls === "string" ? j.cls.slice(0, 20) : "";
    if (cls !== st.cls) { st.cls = cls; if (cls) LS.set("kk-cls", cls); else LS.del("kk-cls"); }
    const list = (j && j.players) || {};
    const gone: Record<string, number> = (j && j.deleted) || {};
    // 선생님이 이름을 바꿨어요: 이 기기의 옛 기록은 새 이름으로 이어서 해요
    const ren: Record<string, [string, number, string]> = j && j.renamed && typeof j.renamed === "object" ? j.renamed : {};
    st.ren = ren;
    for (const old in ren) {
      const [to, , nm] = ren[old] || [];
      if (!st.P[old] || typeof to !== "string" || !/^p[0-9a-z]{1,10}$/.test(to)) continue;
      delete st.P[old];
      if (st.me === old) {
        st.me = to; LS.set("kk-me", to); if (nm) LS.set("kk-nm", String(nm));
        if (list[to]) st.P[to] = normalize(to, list[to]);
        st.msg = `✏️ 선생님이 이름을 ‘${String(nm || "")}’(으)로 바꿨어요. 기록은 그대로 이어져요!`;
      }
    }
    // 선생님 선물: 이 기기 기록이 아직 못 받은 선물을 더해요(번호 gs 로 한 번만)
    const grants: Record<string, [number, number, number, number, string][]> = j && j.grants && typeof j.grants === "object" ? j.grants : {};
    for (const id in grants) {
      const mine = st.P[id];
      if (!mine || !Array.isArray(grants[id])) continue;
      const got = applyGrants(mine, grants[id]);
      if (got && id === st.me) st.msg = `🎁 선생님 선물이 왔어요! ${got}`;
    }
    // 지워진 캐릭터: 지운 뒤에 새로 만든 기록이 아니면 이 기기에서도 빼요
    for (const id in gone) {
      const mine = st.P[id];
      if (!mine || N(mine.ts) > Number(gone[id])) continue;
      delete st.P[id];
      if (id === st.me) { st.me = null; LS.del("kk-me"); st.msg = "이 캐릭터는 지워졌어요. 이름을 다시 써서 새로 시작해요."; }
    }
    // 기록 합치기: 진행이 더 많은 쪽을 지켜요(초기화한 기록은 예외). 이 기기 기록이 더 많으면 서버로 다시 올려요.
    const push: string[] = [];
    for (const id in list) {
      if (!/^p[0-9a-z]{1,10}$/.test(id)) continue;
      const d = normalize(id, list[id]);
      if (!d.n) continue;
      const mine = st.P[id];
      if (id === st.me && (st.playing || Date.now() - st.lastSave < REFRESH_MS)) continue;
      if (mine && mine.n) {
        if (N(mine.rz) > N(d.rz)) { push.push(id); continue; }            // 내가 초기화했어요
        if (N(d.rz) <= N(mine.rz) && progress(mine) > progress(d)) { push.push(id); continue; } // 이 기기가 더 많이 했어요
        if (id === st.me && N(d.rz) <= N(mine.rz) && progress(mine) === progress(d) && mine.ts >= d.ts) continue;
      }
      // 지도 진행은 줄어들지 않게: 지역마다 더 많이 간 쪽(예전 Apps Script는 지역별 진행 rg 를 저장하지 않아요)
      if (mine && N(mine.rz) === N(d.rz)) {
        const srv = list[id]?.rg;
        // 서버에 rg 가 없으면 서버 pg 로 어림한 진행이라, 이 기기 기록이 더 많으면 이 기기 것을 그대로 써요
        if ((typeof srv !== "string" || !/^[0-4]+$/.test(srv)) && N(mine.pg) >= N(d.pg)) setSteps(d, steps(mine));
        else setSteps(d, mergeSteps(steps(d), steps(mine)));
      }
      // 예전 Apps Script는 새 칸(보너스 힌트·출석 수)을 저장하지 않아요: 없으면 이 기기 값을 지켜요
      if (mine && N(mine.rz) === N(d.rz)) for (const k of ["bh", "ac"] as const) if (list[id]?.[k] === undefined) d[k] = N(mine[k]);
      st.P[id] = d;
    }
    // 서버에 아직 없는 이 기기 기록(구글 시트 연결 전에 만든 기록 등)은 올려요
    for (const id of Object.keys(st.P)) {
      const p = st.P[id];
      if (!(id in list) && !(id in gone) && p.n && (id === st.me || progress(p) > 0)) push.push(id);
    }
    saveLocal();
    st.net = "";
    for (const id of push) saveMe(id).catch(() => {});
    return "ok";
  } catch {
    st.net = "친구들 점수를 아직 못 불러왔어요. 인터넷을 확인해 주세요.";
    return "neterr";
  }
}

/** 선생님 선물 더하기 → 받은 것 안내 문구(없으면 "") */
export function applyGrants(p: Player, list: [number, number, number, number, string][]): string {
  let pt = 0, tk = 0, bh = 0;
  const notes: string[] = [];
  for (const g of [...list].sort((a, b) => N(a[0]) - N(b[0]))) {
    if (!Array.isArray(g) || N(g[0]) <= N(p.gs)) continue;
    pt += N(g[1]); tk += N(g[2]); bh += N(g[3]);
    p.pt = Math.max(0, N(p.pt) + N(g[1])); p.tk = Math.max(0, Math.min(99, N(p.tk) + N(g[2]))); p.bh = Math.max(0, Math.min(20, N(p.bh) + N(g[3])));
    p.gs = N(g[0]);
    if (g[4]) notes.push(String(g[4]).slice(0, 40));
  }
  const parts = [pt ? `${pt > 0 ? "+" : ""}${pt}P` : "", tk ? `🎟️ 티켓 ${tk > 0 ? "+" : ""}${tk}` : "", bh ? `💡 힌트 ${bh > 0 ? "+" : ""}${bh}` : ""].filter(Boolean);
  return parts.length ? parts.join(" · ") + (notes.length ? ` (${notes.join(", ")})` : "") : "";
}

/** 선생님 관리(서버): 비밀번호와 함께 GET 으로 보내요 */
export type AdminOp = { op: "give"; id: string; pt?: number; tk?: number; bh?: number; note?: string } | { op: "ren"; id: string; n: string; to: string } | { op: "del"; id: string };
export async function adminCall(pin: string, a: AdminOp): Promise<{ ok?: boolean; error?: string; n?: number; wait?: boolean }> {
  if (!API_URL || !st.code) return { error: "off" };
  const q = new URLSearchParams({ k: st.code, pin, t: String(Date.now()) });
  for (const [k, v] of Object.entries(a)) if (v !== undefined && v !== "") q.set(k, String(v));
  try {
    const r = await fetch(API_URL + (API_URL.includes("?") ? "&" : "?") + q.toString(), { cache: "no-store" });
    const j = await r.json();
    if (j && j.players) return { error: "old" }; // 예전 Apps Script(관리 기능 없음)
    return j || { error: "neterr" };
  } catch {
    return { error: "neterr" };
  }
}

/** 내 기록 저장 (POST text/plain, no-cors) */
export async function saveMe(id = st.me) {
  if (!id) return;
  const p = get(id);
  if (!p.ts) p.ts = Date.now();
  saveLocal();
  if (!API_URL || !st.code) return;
  st.lastSave = Date.now();
  try {
    await fetch(API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ c: st.code, id, d: p }) });
    st.net = "";
  } catch {
    st.net = "점수 저장이 잠깐 안 됐어요. 인터넷을 확인해 주세요.";
  }
}

/** 캐릭터 지우기(서버). 서버에서 정말 지워졌는지 다시 불러와 확인해요 */
export async function deleteRemote(id: string): Promise<"ok" | "old" | "neterr" | "off"> {
  if (!API_URL || !st.code) return "off";
  try {
    await fetch(API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ c: st.code, id, del: 1 }) });
    const r = await fetch(API_URL + (API_URL.includes("?") ? "&" : "?") + "k=" + encodeURIComponent(st.code) + "&t=" + Date.now(), { cache: "no-store" });
    const j = await r.json();
    if (j && j.players && j.players[id]) return "old"; // 예전 Apps Script(지우기 기능 없음)
    return "ok";
  } catch {
    return "neterr";
  }
}

/** 선생님 비밀번호 확인(서버) */
export async function checkPin(pin: string): Promise<"ok" | "bad" | "wait" | "unset" | "old" | "neterr"> {
  try {
    const r = await fetch(API_URL + (API_URL.includes("?") ? "&" : "?") + "k=" + encodeURIComponent(st.code) + "&pin=" + encodeURIComponent(pin) + "&t=" + Date.now(), { cache: "no-store" });
    const j = await r.json();
    if (!j || j.error) return "neterr";
    if (!("pin" in j)) return "old"; // 예전 Apps Script
    if (j.pin === true) return "ok";
    return j.wait ? "wait" : j.unset ? "unset" : "bad";
  } catch {
    return "neterr";
  }
}
