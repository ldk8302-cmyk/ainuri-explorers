import { packEq } from "./data/items";
import { API_URL, REFRESH_MS } from "./config";
import { st, get, saveLocal, LS } from "./store";
import { normalize, progress, type Player } from "./game/player";
import { N } from "./core/util";
import { encNu, decNu } from "./game/grow";
import { booksOf, encBk, joinBk, localBk } from "./game/books";
import { mergeSteps, setSteps, steps } from "./game/map";

export type LoadResult = "ok" | "badcode" | "neterr" | "off";

let bkSent = "";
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
      st.msg = "학급 코드가 달라요. 다시 한 번 확인해 주세요.";
      return "badcode";
    }
    const cls = typeof j?.cls === "string" ? j.cls.slice(0, 20) : "";
    if (cls !== st.cls) { st.cls = cls; if (cls) LS.set("kk-cls", cls); else LS.del("kk-cls"); }
    // 반마다 선생님 이름(예전 Apps Script면 tea 가 없어요 → 이 기기에 정한 이름 그대로)
    if (Array.isArray(j?.tea)) { st.tea = j.tea.slice(0, 2).map((x: unknown) => String(x ?? "").slice(0, 10)); LS.set("kk-tea", JSON.stringify(st.tea)); }
    // 🔑 그림 비밀번호를 정한 친구(예전 Apps Script면 pwv 가 없어요 → 비밀번호 없이 들어가요)
    st.pwv = j?.pwv === 1;
    st.pwk = Array.isArray(j?.pwk) ? j.pwk.filter((x: unknown) => typeof x === "string") : [];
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
        st.msg = `✏️ 관리자가 이름을 ‘${String(nm || "")}’(으)로 바꿨어요. 기록은 그대로 이어져요!`;
      }
    }
    // 선생님 선물: 이 기기 기록이 아직 못 받은 선물을 더해요(번호 gs 로 한 번만)
    const grants: Record<string, [number, number, number, number, string][]> = j && j.grants && typeof j.grants === "object" ? j.grants : {};
    for (const id in grants) {
      const mine = st.P[id];
      if (!mine || !Array.isArray(grants[id])) continue;
      const got = applyGrants(mine, grants[id]);
      if (got && id === st.me) st.msg = `🎁 선물이 왔어요! ${got}`;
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
      if (mine && N(mine.rz) === N(d.rz)) mine.bk = d.bk = joinBk(mine.bk, d.bk); // 📖 읽은 책은 두 기기 것을 합쳐요
      if (id === st.me && (st.playing || Date.now() - st.lastSave < REFRESH_MS)) continue;
      if (mine && mine.n) {
        if (N(mine.rz) > N(d.rz)) { push.push(id); continue; }            // 내가 초기화했어요
        if (N(d.rz) <= N(mine.rz) && progress(mine) > progress(d)) { push.push(id); continue; } // 이 기기가 더 많이 했어요
        if (id === st.me && N(d.rz) <= N(mine.rz) && progress(mine) === progress(d) && mine.ts >= d.ts) continue;
      }
      // 지도 진행은 줄어들지 않게: 지역마다 더 많이 간 쪽(예전 Apps Script는 지역별 진행 rg 를 저장하지 않아요)
      if (mine && N(mine.rz) === N(d.rz)) {
        d.nu = decNu(list[id]?.eq?.nu) === null ? N(mine.nu) : Math.max(N(mine.nu), d.nu); // 누리도 작아지지 않게
        const srv = list[id]?.rg;
        // 서버에 rg 가 없으면 서버 pg 로 어림한 진행이라, 이 기기 기록이 더 많으면 이 기기 것을 그대로 써요
        if ((typeof srv !== "string" || !/^[0-4]+$/.test(srv)) && N(mine.pg) >= N(d.pg)) setSteps(d, steps(mine));
        else setSteps(d, mergeSteps(steps(d), steps(mine)));
      }
      // 예전 Apps Script는 새 칸(보너스 힌트·출석 수)을 저장하지 않아요: 없으면 이 기기 값을 지켜요
      if (mine && N(mine.rz) === N(d.rz)) for (const k of ["bh", "ac"] as const) if (list[id]?.[k] === undefined) d[k] = N(mine[k]);
      st.P[id] = d;
    }
    // 서버(이 반)에 없는 이 기기 기록:
    // - 지금 내 캐릭터는 올려요(처음 들어왔거나, 구글 시트 연결 전에 만든 기록)
    // - 다른 친구 기록은 올리지 않아요. 다른 반 기록이 이 기기에 남아 있으면 반 순위가 섞이기 때문이에요.
    //   순위에서 빼고 이 기기에 따로 보관해요(kk-orph). 그 친구가 자기 반에서 들어오면 그대로 이어져요.
    //   내 캐릭터라도 다른 반 코드로 만든 기록이면(kk-mec) 올리지 않고 보관해요.
    const orph = loadOrphans();
    const mec = LS.get("kk-mec");
    for (const id of Object.keys(st.P)) {
      if (id === "__op") continue; // 🛠️ 관리자는 서버 목록과 상관없이 그대로
      const p = st.P[id];
      if (id in list) { delete orph[id]; continue; }
      if (id === st.me && p.n && !(id in gone) && (mec === st.code || mec === "" || (mec == null && progress(p) === 0))) { push.push(id); continue; }
      if (p.n && progress(p) > 0) orph[id] = p;
      delete st.P[id];
      if (id === st.me) { st.me = null; LS.del("kk-me"); LS.del("kk-nm"); LS.del("kk-g"); }
    }
    if (st.me && st.me in list) LS.set("kk-mec", st.code);
    // 📖 이 기기에서 읽은 책이 서버에 아직 없으면 한 번 올려요(예전에 읽은 책도 관리자 화면에 나오게)
    if (st.me && st.me in list && !st.playing) {
      const up = normalize(st.me, list[st.me]).bk, mine = localBk(st.me), sig = st.me + encBk(mine);
      if (bkSent !== sig && Object.keys(mine).some((k) => up[k] === undefined || up[k] < mine[k])) { bkSent = sig; if (!push.includes(st.me)) push.push(st.me); }
    }
    saveOrphans(orph);
    saveLocal();
    st.net = "";
    for (const id of push) saveMe(id).catch(() => {});
    return "ok";
  } catch {
    st.net = "친구들 점수를 아직 못 불러왔어요. 인터넷을 확인해 주세요.";
    return "neterr";
  }
}

/** 이 반 서버에 없던 다른 친구 기록(이 기기에만 보관 · 최대 60명) */
const ORK = "kk-orph";
export function loadOrphans(): Record<string, Player> {
  try { const o = JSON.parse(LS.get(ORK) || "{}"); return o && typeof o === "object" ? o : {}; } catch { return {}; }
}
export function saveOrphans(o: Record<string, Player>) {
  const ids = Object.keys(o).sort((a, b) => N(o[b].ts) - N(o[a].ts)).slice(0, 60);
  LS.set(ORK, JSON.stringify(Object.fromEntries(ids.map((k) => [k, o[k]]))));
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
export type AdminOp = { op: "give"; id: string; pt?: number; tk?: number; bh?: number; note?: string } | { op: "ren"; id: string; n: string; to: string } | { op: "del"; id: string } | { op: "pwr"; id: string } | { op: "tea"; id: "*"; t0: string; t1: string };
export async function adminCall(pin: string, a: AdminOp): Promise<{ ok?: boolean; error?: string; n?: number; wait?: boolean; tea?: string[] }> {
  if (!API_URL || !st.code) return { error: "off" };
  const q = new URLSearchParams({ k: st.code, pin, t: String(Date.now()) });
  for (const [k, v] of Object.entries(a)) if (v !== undefined && (v !== "" || a.op === "tea")) q.set(k, String(v));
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
  if (!id || id === "__op") return; // 🛠️ 관리자는 기록을 남기지 않아요
  const p = get(id);
  p.bk = booksOf(p);
  if (!p.ts) p.ts = Date.now();
  saveLocal();
  if (!API_URL || !st.code) return;
  st.lastSave = Date.now();
  try {
    await fetch(API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ c: st.code, id, d: { ...p, eq: { ...packEq(p.eq), nu: encNu(p.nu), zo: "l" + encNu(p.lo).slice(1), zb: encBk(p.bk) } } }) });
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

/** 📱 내 기기 관리자: 모든 반 목록([코드, 이름]) — 관리자 비밀번호가 맞아야 알려 줘요. 예전 Apps Script면 null */
export async function classList(pin: string, code: string): Promise<[string, string][] | "pin" | null> {
  if (!API_URL || !code || !pin) return null;
  try {
    const q = new URLSearchParams({ k: code, pin, op: "cls", id: "*", t: String(Date.now()) });
    const r = await fetch(API_URL + (API_URL.includes("?") ? "&" : "?") + q.toString(), { cache: "no-store" });
    const j = await r.json();
    return Array.isArray(j?.classes) ? j.classes : j?.error === "pin" && !j.wait ? "pin" : null;
  } catch { return null; }
}

/** 🔑 그림 비밀번호 확인·정하기(서버) */
export async function pwCall(id: string, kind: "pwc" | "pws", h: string): Promise<"ok" | "bad" | "none" | "wait" | "set" | "has" | "neterr"> {
  if (!API_URL || !st.code) return "neterr";
  try {
    const q = new URLSearchParams({ k: st.code, id, [kind]: h, t: String(Date.now()) });
    const r = await fetch(API_URL + (API_URL.includes("?") ? "&" : "?") + q.toString(), { cache: "no-store" });
    const j = await r.json();
    const v = j?.pw;
    return ["ok", "bad", "none", "wait", "set", "has"].includes(v) ? v : "neterr";
  } catch {
    return "neterr";
  }
}

/** ➕ 새 반 만들기(GET ?mk=1&n=&pin=) — 예전 Apps Script면 { error: "code" } 가 와요 */
export async function makeClass(name: string, pin: string): Promise<{ code: string; name: string } | { err: string }> {
  if (!API_URL) return { err: "off" };
  try {
    const r = await fetch(API_URL + (API_URL.includes("?") ? "&" : "?") + "mk=1&n=" + encodeURIComponent(name) + "&pin=" + encodeURIComponent(pin) + "&t=" + Date.now(), { cache: "no-store" });
    const j = await r.json();
    if (j && j.ok && typeof j.code === "string") return { code: j.code.slice(0, 30), name: String(j.name || name).slice(0, 20) };
    return { err: String(j?.error || "net") };
  } catch { return { err: "net" }; }
}
