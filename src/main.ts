import "@fontsource/jua/400.css";
import "./style.css";
import { REFRESH_MS } from "./config";
import { cleanName, errText, N, pid } from "./core/util";
import { IT, PAL } from "./data/items";
import { REG, MAP_TOTAL, type StageSub } from "./data/regions";
import { st, get, loadLocal, LS, players, saveLocal, serverMode } from "./store";
import { loadAll, saveMe } from "./api";
import { blank, rollDay } from "./game/player";
import { setFriendNames } from "./quiz/math";
import { ui, header, codeView, entryView, tabs, homeView, shopView, boardView, adminView } from "./ui/views";
import * as play from "./ui/play";
import { hush } from "./core/speech";
import { josa } from "./core/hangul";
import { GEN, finish } from "./quiz";
import type { Subj } from "./quiz/types";

const app = () => document.getElementById("app")!;

function render() {
  if (st.playing || st.hold) return;
  try {
    play.stop();
    let html: string;
    if (serverMode() && !st.code) html = codeView();
    else if (!st.me || !st.P[st.me]) html = entryView();
    else {
      rollDay(get(st.me));
      setFriendNames(players().map((p) => p.n));
      const body = ui.view === "shop" ? shopView() : ui.view === "board" ? boardView() : ui.view === "admin" ? adminView() : homeView();
      html = header() + tabs() + `<main class="view v-${ui.view}">${body}</main>`;
    }
    app().innerHTML = html;
  } catch (e) {
    app().innerHTML = `<div class="card center"><p>앗, 화면을 그리다 문제가 생겼어요.</p><div class="err">⚠ ${errText(e)}</div><button class="pri wide" data-act="tab" data-arg="home">처음으로</button></div>`;
  }
}

async function enter() {
  const n = cleanName((document.getElementById("nm") as HTMLInputElement | null)?.value ?? ui.ln);
  if (!n) { st.msg = "이름을 써 주세요! ✏️"; return render(); }
  if (!ui.lg) { st.msg = "남자 친구인지 여자 친구인지 골라 주세요! 👆"; return render(); }
  const id = pid(n);
  if (serverMode()) {
    // 입장 전에 서버 최신 기록을 먼저 불러와요(예전 기록을 덮어쓰지 않도록)
    st.msg = "친구들 기록을 불러오는 중… ⏳"; render();
    const r = await loadAll();
    if (r === "badcode") return render();
    if (r !== "ok") { st.msg = "인터넷 연결을 확인하고 다시 눌러 주세요."; return render(); }
  }
  st.me = id;
  const p = get(id);
  if (!p.n) { Object.assign(p, blank(id), { n, g: ui.lg, ts: Date.now() }); await saveMe(id); }
  LS.set("kk-me", id); LS.set("kk-nm", p.n); LS.set("kk-g", p.g);
  st.msg = ""; ui.view = "home"; ui.ln = ""; ui.lg = "";
  saveLocal();
  render();
}

function buy(id: string) {
  const p = get(st.me!), it = IT[id];
  if (!it || p.own.includes(id)) return;
  if (p.pt < it.price) { st.msg = "포인트가 조금 모자라요. 문제를 더 풀어 볼까요? 💪"; return render(); }
  p.pt -= it.price; p.own.push(id); p.eq[it.slot] = id; p.ts = Date.now();
  ui.pv = id; st.msg = `🎉 ${josa(it.name, "을/를")} 샀어요!`;
  saveMe(); render();
}
function wear(id: string) {
  const p = get(st.me!), it = IT[id];
  if (!it || !p.own.includes(id)) return;
  if (p.eq[it.slot] === id) delete p.eq[it.slot]; else p.eq[it.slot] = id;
  p.ts = Date.now(); saveMe(); render();
}

function adventure() {
  const p = get(st.me!), pg = N(p.pg);
  if (pg >= MAP_TOTAL) return play.start("x", false);
  play.start(REG[Math.min(REG.length - 1, Math.floor(pg / 4))].sub, true);
}

const ACT: Record<string, (arg: string) => void> = {
  setCode: () => {
    const v = (document.getElementById("cc") as HTMLInputElement | null)?.value.trim() || "";
    if (!v) return;
    st.code = v.slice(0, 30); LS.set("kk-code", st.code); st.msg = "";
    render(); loadAll().then(() => render());
  },
  gender: (g) => { ui.lg = g === "f" ? "f" : "m"; ui.ln = cleanName((document.getElementById("nm") as HTMLInputElement | null)?.value ?? ui.ln); st.msg = ""; render(); },
  enter: () => { enter().catch((e) => { st.msg = "입장 중 문제가 생겼어요: " + errText(e); render(); }); },
  notMe: () => { st.me = null; LS.del("kk-me"); ui.view = "home"; render(); },
  tab: (v) => { ui.view = v; st.msg = ""; ui.pv = null; render(); window.scrollTo(0, 0); if (v === "board" || v === "admin") loadAll().then(() => { if (ui.view === v) render(); }); },
  start: (s) => play.start(s as StageSub, false),
  adventure,
  cat: (i) => { ui.cat = Number(i) || 0; ui.pv = null; st.msg = ""; render(); },
  preview: (id) => { ui.pv = ui.pv === id ? null : id; st.msg = ""; render(); },
  buy, wear,
  color: (c) => { const p = get(st.me!); p.ocol = PAL.includes(c) ? c : ""; p.ts = Date.now(); saveMe(); render(); },
  pick: (i) => play.pick(Number(i)),
  next: () => play.advance(),
  speak: () => play.readQuestion(),
  quit: () => play.quit(),
  home: () => { st.hold = false; ui.view = "home"; hush(); render(); }
};

document.addEventListener("click", (e) => {
  const el = (e.target as HTMLElement)?.closest?.("[data-act]") as HTMLElement | null;
  if (!el || el.hasAttribute("disabled")) return;
  const f = ACT[el.dataset.act || ""];
  if (!f) return;
  try { f(el.dataset.arg || ""); } catch (err) { st.msg = "앗! " + errText(err); if (!st.playing) render(); }
});
/** 이름 입력: 한글 조합 중(ㅎ→하→한)에는 건드리지 않고, 조합이 끝나면 정제해요 */
function tidyName(t: HTMLInputElement) {
  const c = t.value.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]/g, "").slice(0, 8);
  if (c !== t.value) t.value = c;
  ui.ln = cleanName(c);
}
document.addEventListener("input", (e) => {
  const t = e.target as HTMLInputElement;
  if (t?.dataset?.input !== "name" || (e as InputEvent).isComposing) return;
  tidyName(t);
});
document.addEventListener("compositionend", (e) => {
  const t = e.target as HTMLInputElement;
  if (t?.dataset?.input === "name") tidyName(t);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.isComposing) return;
  const id = (e.target as HTMLElement)?.id;
  if (id === "cc") ACT.setCode("");
  if (id === "nm") ACT.enter("");
});

play.setHome(() => { st.hold = false; ui.view = "home"; render(); });

// 시작
loadLocal();
render();
if (serverMode() && st.code) loadAll().then(() => render());
setInterval(() => {
  if (st.playing || !serverMode() || !st.code) return;
  // 입력 중일 때는 화면을 다시 그리지 않아요
  const a = document.activeElement as HTMLElement | null;
  loadAll().then(() => { if (!st.playing && !(a && a.tagName === "INPUT" && document.activeElement === a)) render(); });
}, REFRESH_MS);

// 테스트·디버그용
(window as any).__kk = {
  st, render, play, saveLocal,
  /** 특정 유형의 문제를 화면에 띄워요(디자인 확인용) */
  demo(s: Subj, d: number, t: string) {
    const S = play.currentStage();
    if (!S) return false;
    for (let i = 0; i < 3000; i++) { const raw = GEN[s](d); if (raw.t === t) { S.q = finish(s, raw); S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; play.draw(); return true; } }
    return false;
  }
};
