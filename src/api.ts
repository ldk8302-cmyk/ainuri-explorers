import { API_URL, REFRESH_MS } from "./config";
import { st, get, saveLocal, LS } from "./store";
import { normalize } from "./game/player";
import { N } from "./core/util";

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
    const list = (j && j.players) || {};
    const gone: Record<string, number> = (j && j.deleted) || {};
    // 지워진 캐릭터: 지운 뒤에 새로 만든 기록이 아니면 이 기기에서도 빼요
    for (const id in gone) {
      const mine = st.P[id];
      if (!mine || N(mine.ts) > Number(gone[id])) continue;
      delete st.P[id];
      if (id === st.me) { st.me = null; LS.del("kk-me"); st.msg = "이 캐릭터는 지워졌어요. 이름을 다시 써서 새로 시작해요."; }
    }
    // 서버에 없는 친구는 순위에서 빼요(지금 내 캐릭터는 빼지 않아요)
    if (j && j.players) for (const id of Object.keys(st.P)) if (!(id in list) && id !== st.me && Date.now() - N(st.P[id].ts) > 10 * 60_000) delete st.P[id];
    for (const id in list) {
      if (!/^p[0-9a-z]{1,10}$/.test(id)) continue;
      const d = normalize(id, list[id]);
      if (!d.n) continue;
      if (id === st.me) {
        // 내 기록 보호: 플레이 중이거나 방금 저장했거나, 내 기록이 더 새것이면 덮어쓰지 않아요
        const mine = st.P[id];
        if (st.playing || Date.now() - st.lastSave < REFRESH_MS) continue;
        if (mine && mine.n && mine.ts >= d.ts) continue;
      }
      st.P[id] = d;
    }
    saveLocal();
    st.net = "";
    return "ok";
  } catch {
    st.net = "친구들 점수를 아직 못 불러왔어요. 인터넷을 확인해 주세요.";
    return "neterr";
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
