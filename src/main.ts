import { toggleGifts } from "./ui/giftBox";
import { bindIsles, goIsle, stepIsle } from "./ui/isles";
import { loadBookList, toggleBook } from "./ui/bookAdmin";
import { cheer } from "./data/cheer";
import { seeGames, visited } from "./game/hub";
import { micOn, micPref, setMicPref } from "./core/listen";
import { applyLite, litePref, setLite } from "./ui/fx";
import { GAME_COND, TK_PRICE, claimGift, condAt, condSay, gameOpen, giftCond, itemCond, itemOpen, tkBuyOpen } from "./game/unlock";
import { missionSay, todayMission } from "./game/missions";
import { finishAloud, finishBook, finishGuide, finishLesson, finishPerson, finishPlace } from "./game/activity";
import { TREAT_PT } from "./game/rewards";
import "@fontsource/jua/400.css";
import { FUN } from "./quiz/fun";
import "./style.css";
import "./questWide.css";
import "./wide.css";
import { isWide, fullOnTap } from "./wide";
import { boxTaken, isTopic, placeAt, setPlace, stones, takeBox } from "./game/way";
import { WAY_SAY } from "./data/placeWay";
import { boxHtml, placeLine, placeView } from "./ui/place";
import { initFit } from "./ui/fit";
initFit();
import { REFRESH_MS, TK_MAX } from "./config";
import { studyMax, breakMin, setParent, adultQ, playMax, setBoxMode } from "./game/parent";
import { cleanName, errText, esc, N, pid, weekId } from "./core/util";
import { keepTries, applyItem, BASE, equip, IT, ITEMS, PAL, SETS } from "./data/items";
import { pet, scene } from "./art/extras";
import { setTeachers, teaName, TEACHERS, REG, GROUP_BY, topicOf, lvSay, MODE_SAY, CHAPTERS, type StageSub } from "./data/regions";
import { recordLv, setLv, hardOn, setHard } from "./game/levels";
import { today } from "./core/util";
import { genLevel, LV_ALL, type LvSubj } from "./quiz/levels";
import { nextReg, regOpen, setSteps, steps } from "./game/map";
import { buildReport, reportText } from "./game/report";
import { st, get, loadLocal, LS, players, isBaseClass, saveLocal, serverMode, useClass, leaveClass } from "./store";
import { adminCall, checkPin, classList, deleteRemote, loadAll, makeClass, loadOrphans, pwCall, saveMe, saveOrphans, type AdminOp } from "./api";
import { hasPw, pwActive, pwHash, setLocalPw, trust, trusted, untrust, localPw, PW_LEN } from "./game/pw";
import { blank, owns, rollDay } from "./game/player";
import { FRIENDS } from "./quiz/fun";
import { av } from "./art/avatar";
import { addStudy, breakLeft, clearStudy, reapplyStudy, setStudy, startBreak, studyState } from "./game/study";
import { breakTalk, warnTalk } from "./game/teacher";
import { openPack, packModal, peekModal, peeled } from "./ui/stickerBook";
import { stageHtml, ui, header, codeView, entryView, tabs, opClsBox, homeView, mapView, learnView, shopView, boardView, adminView, bookView, stampModal, illModal, friendModal, regionModal, lvModal, stickerModal, stkGuideModal, stkHow, stkHowModal, SEASON_TAB, reportModal, newsModal, NEWS_VER, adminModal, pwView, acctModal, tlockView, shareText, privacyBox, consentBox, OPEN_CODE, type AcctStep } from "./ui/views";
import { clearSk } from "./game/skills";
import { loadCare, saveCare, eat, play as carePlay, toilet, shot, tickle, wish, needs, mood, restHours, illSay, SHOT_SAY, MEAL, SNACK, type CareResult } from "./game/care";
import { isOp, OP_ID, opPlayer, opWipe } from "./game/op";
import { addClasses, device, dropClass, dropDevice, pause, paused, setDevG, setDevice } from "./game/device";
import { DID, GIFT, NO, OUCH, SHOT, SOON, TALK, WARN } from "./game/nurisay";
import { NURI_STEPS, nuriNext, nuriStage, nuriGrew, nuriBase, nuriArt, NURI_TREATS, EGG, GREW, boxSay, growSay, treatReady, treatsGot, markTreat, growGift, CH_STORY, chSeen, markCh } from "./game/nuri";
import { confetti as confettiHtml } from "./ui/fx";
import { makeBackup, toCode, fromText, fromFileText, applyBackup, downloadBackup, qrSvg, type Backup } from "./core/backup";
import { clearDevice, nameOk, resetScores } from "./game/account";
import { hasLocalPin, localPinOk, lockTeacher, openTeacher, pinValid, setLocalPin, teacherOpen, teacherPin, titleTap } from "./game/teacherLock";
import { GAMES, type GameKind } from "./ui/gameList";
/** 놀이방은 처음 열 때 따로 불러와요(첫 화면을 가볍게) */
type GamesMod = typeof import("./ui/games");
let gm: GamesMod | null = null;
let gmP: Promise<GamesMod> | null = null;
function loadGames(): Promise<GamesMod> {
  if (gm) return Promise.resolve(gm);
  return (gmP ??= import("./ui/games").then((m) => { gm = m; m.setGameExit(backToGames); return m; }).catch((e) => { gmP = null; throw e; }));
}
const gameState = () => (gm ? gm.gameState() : null);
const exitGame = () => { giveBack(); gm?.exitGame(); };
/** 놀이를 열자마자(10초 안에) 그만두면 잘못 누른 것으로 보고 티켓과 놀이 기회를 돌려줘요 */
const EARLY_QUIT = 10_000;
let undoPlay: (() => void) | null = null;
function giveBack() {
  const g = gameState(), undo = undoPlay; undoPlay = null;
  if (undo && g && !g.done && Date.now() - g.t0 < EARLY_QUIT) undo();
}
let gmErr = false;
/** 📚 단계별 수업 화면(단계를 고르면 그때 받아요) */
let LZ: typeof import("./ui/lesson") | null = null;
function gamesWait() {
  if (!gmErr) loadGames().then(() => { if (ui.view === "games") render(); }).catch(() => { gmErr = true; if (ui.view === "games") render(); });
  return gmErr ? `<div class="card center"><h2>📡 놀이방을 못 불러왔어요</h2><p>인터넷 연결을 확인하고 다시 눌러 주세요</p><button class="pri" data-act="gRetry">🔄 다시 불러오기</button></div>` : `<div class="card center gload"><h2>🎁 놀이방을 여는 중…</h2></div>`;
}
import { certView, makeCert } from "./ui/cert";
import { installDrag, installPad } from "./ui/widgets";
import { growPlay, addTicket, keepPlay, ticketTip, TK_FULL, delDrawing, gallery, playLeft, playWait, stampToday, streakOf, usePlay } from "./game/extras";
import { seasonOf } from "./data/items";
import { questOf } from "./data/quests";
import * as play from "./ui/play";
import { openCards, type CardTopic } from "./ui/topicCards";
import { openGuide } from "./ui/timeGuide";
import { getTone, hush, NURI, preloadVoice, say, setOnTalk, setSpeed, setTone, setVoiceName, unlockVoice } from "./core/speech";
import { startHtml } from "./ui/start";
import { duck, initSound, music, sfx, toggleBgm, toggleSfx, soundState, setSong, soundPref, tryAutoStart, soundReady } from "./core/sound";
import { flag, petPoke, poke, startIdle, stopIdle } from "./ui/idle";
import { startAwake } from "./core/awake";
import { backdrop, homeSky } from "./ui/backdrop";
import { emojify } from "./ui/emoji";
import { initInstall, installModal, platform, promptInstall, showInstall as canInstall } from "./ui/install";
import { themeQ } from "./quiz/themes";
import { josa } from "./core/hangul";
import { GEN, finish } from "./quiz";
import { genIx, GENX } from "./quiz/interactive";
import { glyphOf } from "./data/strokes";
import { newIx } from "./game/stage";
import type { Subj } from "./quiz/types";

const app = () => document.getElementById("app")!;

/** 휴대폰 맨 위 상태 줄 색: 저녁 하늘 화면(첫 화면 · 반 고르기)에서는 남색 */
function skyBar() { document.querySelector('meta[name="theme-color"]')?.setAttribute("content", document.querySelector("#tapgo:not(.bye), .cvpage") ? "#1d2160" : "#5b579e"); }
function render() {
  if (st.playing || st.hold) return;
  try {
    play.stop();
    let html: string;
    setTeachers(st.tea, isBaseClass()); // 반마다 그 반 선생님 이름
    // 선생님 화면: 잠겨 있으면 비밀번호부터(로그인하지 않아도 열 수 있어요)
    if (ui.view === "admin" && !teacherOpen()) ui.view = "tlock";
    const meOk = !!st.me && !!st.P[st.me];
    backdrop(meOk ? get(st.me!).g : "");
    if (serverMode() && !st.code) html = codeView();
    else if (ui.view === "tlock" || (ui.view === "admin" && !meOk)) {
      const back = meOk ? "" : `<p class="center"><button class="ghost" data-act="tcancel">← 처음 화면으로</button></p>`;
      html = header(meOk) + `<main class="view v-${ui.view}">${ui.view === "tlock" ? tlockView(tlockMsg) : adminView() + back}</main>` + (meOk ? tabs() : "");
    }
    else if (ui.view === "pw" && ui.pw) html = pwView(ui.pw);
    else if (!meOk) html = entryView();
    else {
      rollDay(get(st.me!));
      const me = get(st.me!);
      // 🔑 그림 비밀번호를 아직 안 정한 친구(예전에 들어온 친구)는 첫 화면에서 정하게 해요
      if (ui.view === "home" && !isOp(me.id) && pwActive() && !hasPw(me.id) && !ui.pwSkip) {
        ui.pw = { id: me.id, n: me.n, g: me.g, mode: "set", picks: [], first: [], tries: 0, msg: "", busy: false, late: true };
        ui.view = "pw";
        return render();
      }
      if (ui.view === "home" && !isOp(me.id)) {
        const sp = stampToday(me);
        if (sp.first) { ui.stamp = sp; saveMe(); setTimeout(() => sfx("fanfare"), 200); }
      }
      const body = ui.view === "shop" ? shopView() : ui.view === "board" ? boardView() : ui.view === "admin" ? adminView()
        : ui.view === "map" ? mapView() : ui.view === "place" && placeAt() >= 0 ? placeView(placeAt()) : ui.view === "toys" ? (tb ? tb.shelf() : toysWait()) : ui.view === "learn" ? learnView()
        : ui.view === "book" ? bookView() : ui.view === "games" ? (!gm ? gamesWait() : gm.gamesMenu(me, playLeft(me.id), playWait(me.id))) + `<p class="center"><button class="ghost" data-act="tab" data-arg="home">🏠 홈으로</button></p>` : homeView();
      html = header(true, ui.view === "home" || isWide()) + `<main class="view v-${ui.view}">${body}</main>` + tabs();
    }
    app().innerHTML = emojify(html);
    if (ui.view === "admin") loadBookList(() => { if (ui.view === "admin") render(); });
    skyBar(); homeSky(); bindIsles();
    showStamp();
    showNews();
    showGrow();
    // 🎵 41단계: 화면마다 다른 곡(한 곡만 재생)
    music(meOk ? ({ map: "adventure", learn: "study", shop: "shop", book: "sticker", games: "playroom", toys: "playroom" } as Record<string, string>)[ui.view] || "home" : "home");
    if (st.me && st.P[st.me] && ui.view === "home" && document.getElementById("sbub")) startIdle(get(st.me)); else stopIdle();
  } catch (e) {
    app().innerHTML = `<div class="card center"><p>앗, 화면을 그리다 문제가 생겼어요.</p><div class="err">⚠ ${errText(e)}</div><button class="pri wide" data-act="tab" data-arg="home">처음으로</button></div>`;
  }
}

/**
 * 뒤에서 반 기록이 도착했을 때 다시 그리기: 이름을 쓰는 중이면 그대로 둬요
 * (화면을 새로 그리면 쓰던 글자 · 조합 중인 한글 · 키보드가 사라져요. 성별이나 입장을 누르면 어차피 다시 그려요)
 */
function refresh() {
  if (st.code && !(st.me && st.P[st.me]) && document.activeElement?.id === "nm") return;
  render();
}

/** 선생님 비밀번호 확인 */
let tlockMsg = "";
/** 주제 카드에서 시작한 퀴즈의 주제 열쇠(그만두면 그 카드 목록으로 돌아가요) */
let cardGrp = "";
async function tryPin() {
  const pin = (document.getElementById("tpin") as HTMLInputElement | null)?.value.trim() ?? "";
  const pin2 = (document.getElementById("tpin2") as HTMLInputElement | null)?.value.trim();
  const mine = !!(document.getElementById("tdev") as HTMLInputElement | null)?.checked;
  const ok = () => {
    openTeacher(serverMode() ? pin : ""); tlockMsg = "";
    if (!mine && serverMode() && device()?.code === st.code) setDevice(pin, st.code); // 바뀐 비밀번호로 새로 기억해요
    if (mine) { setDevice(serverMode() ? pin : "", st.code); addClasses([[st.code, st.cls]]); enterOp("📱 이 기기는 이제 늘 관리자로 시작해요. 기록은 남지 않아요."); if (serverMode()) { loadAll().then(() => render()); pullClasses(); } return; }
    ui.view = "admin"; render(); if (serverMode()) loadAll().then(() => { if (ui.view === "admin") render(); }); };
  if (!pin) { tlockMsg = "비밀번호를 써 주세요."; return render(); }
  if (!serverMode()) {
    if (!hasLocalPin()) {
      if (!pinValid(pin)) { tlockMsg = "비밀번호는 4~12자로 정해 주세요."; return render(); }
      if (pin !== pin2) { tlockMsg = "두 비밀번호가 달라요. 다시 써 주세요."; return render(); }
      setLocalPin(pin); return ok();
    }
    if (localPinOk(pin)) return ok();
    tlockMsg = "비밀번호가 달라요."; return render();
  }
  tlockMsg = "확인하는 중… ⏳"; render();
  const ck = document.getElementById("tdev") as HTMLInputElement | null; if (ck) ck.checked = mine;
  const r = await checkPin(pin);
  tlockMsg = r === "bad" ? "비밀번호가 달라요."
    : r === "wait" ? "여러 번 틀렸어요. 10분 뒤에 다시 해 주세요."
    : r === "unset" ? "Apps Script의 스크립트 속성에 TEACHER_PIN(관리자 비밀번호)을 먼저 넣어 주세요."
    : r === "old" ? "Apps Script를 새 버전으로 다시 배포해야 관리자 화면을 열 수 있어요."
    : r === "neterr" ? "인터넷 연결을 확인하고 다시 해 주세요." : "";
  if (r === "ok") return ok();
  render();
}

/** 선생님: 친구 관리 창 */
function showAdm(step: "gift" | "ren" | "del" | "pwr", id: string, msg = "") {
  document.getElementById("admm")?.remove();
  const html = adminModal(step, id, msg);
  if (!html) return;
  const m = document.createElement("div");
  m.id = "admm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "친구 관리");
  m.innerHTML = emojify(html);
  document.body.appendChild(m);
}
const numIn = (id: string, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(Number((document.getElementById(id) as HTMLInputElement | null)?.value || 0)) || 0));
async function admGo(step: "gift" | "ren" | "del" | "pwr", id: string) {
  if (!teacherOpen()) return;
  const box = document.querySelector("#admm .mbox");
  let op: AdminOp, done = "";
  if (step === "gift") {
    const pt = numIn("admPt", -1000, 1000), tk = numIn("admTk", -5, 5), bh = numIn("admBh", -20, 20);
    const note = ((document.getElementById("admNote") as HTMLInputElement | null)?.value || "").replace(/[<>]/g, "").trim().slice(0, 40);
    if (!pt && !tk && !bh) return showAdm(step, id, "포인트·티켓·힌트 중 하나는 0이 아니어야 해요.");
    op = { op: "give", id, pt, tk, bh, note };
    const who = id === "*" ? "반 친구 모두" : st.P[id]?.n || "";
    done = `🎁 ${who}에게 선물을 보냈어요! ${[pt ? `${pt > 0 ? "+" : ""}${pt}P` : "", tk ? `🎟️ ${tk > 0 ? "+" : ""}${tk}` : "", bh ? `💡 ${bh > 0 ? "+" : ""}${bh}` : ""].filter(Boolean).join(" · ")}`;
  } else if (step === "ren") {
    const n = cleanName((document.getElementById("admName") as HTMLInputElement | null)?.value || "");
    const p = st.P[id];
    if (!p) return;
    if (!n) return showAdm(step, id, "새 이름을 써 주세요(한글·영문·숫자).");
    const to = pid(n);
    if (to !== id && st.P[to]?.n) return showAdm(step, id, `‘${st.P[to].n}’ 친구가 이미 있어요. 다른 이름을 써 주세요.`);
    op = { op: "ren", id, n, to };
    done = `✏️ ‘${p.n}’ → ‘${n}’ 이름을 바꿨어요.`;
  } else if (step === "pwr") {
    const p = st.P[id];
    if (!p) return;
    op = { op: "pwr", id };
    done = `🔑 ‘${p.n}’ 친구의 그림 비밀번호를 지웠어요. 다음에 들어올 때 새로 정해요.`;
  } else {
    const p = st.P[id];
    if (!p || !nameOk((document.getElementById("acctName") as HTMLInputElement | null)?.value ?? "", p.n)) return;
    op = { op: "del", id };
    done = `🗑️ ‘${p.n}’ 캐릭터를 지웠어요.`;
  }
  if (box) box.innerHTML = emojify(`<h2>처리하는 중… ⏳</h2>`);
  if (serverMode()) {
    if (!teacherPin()) { document.getElementById("admm")?.remove(); lockTeacher(); tlockMsg = "친구 관리를 하려면 비밀번호를 한 번 더 입력해 주세요."; ui.view = "admin"; return render(); }
    const r = await adminCall(teacherPin(), op);
    if (!r.ok) {
      if (r.error === "pin") { document.getElementById("admm")?.remove(); lockTeacher(); tlockMsg = r.wait ? "여러 번 틀렸어요. 10분 뒤에 다시 해 주세요." : "관리자 비밀번호가 바뀌었어요. 다시 입력해 주세요."; ui.view = "admin"; return render(); }
      const why = r.error === "old" ? "Apps Script를 새 버전으로 다시 배포해야 친구 관리를 쓸 수 있어요."
        : r.error === "exists" ? "그 이름의 친구가 이미 있어요. 다른 이름을 써 주세요."
        : r.error === "none" ? "서버에 이 친구 기록이 아직 없어요. 친구가 한 번 들어온 뒤에 해 주세요."
        : r.error === "neterr" ? "인터넷 연결을 확인하고 다시 해 주세요." : "잘 안 됐어요. 다시 해 주세요.";
      return showAdm(step, id, why);
    }
    await loadAll();
  } else {
    adminLocal(op);
    saveLocal();
  }
  document.getElementById("admm")?.remove();
  st.msg = done; render();
}
/** 우리 반 선생님 이름 저장(서버 모드: 이 반 모든 기기 · 이 기기 모드: 이 기기만) */
async function teaSave() {
  if (!teacherOpen()) return;
  const v = (i: number) => ((document.getElementById("tn" + i) as HTMLInputElement | null)?.value || "").trim();
  const t = [v(0), v(1)].map((x) => (teaName(x) ? teaName(x)!.replace(/ 선생님$/, "") : ""));
  if (serverMode()) {
    if (!teacherPin()) { lockTeacher(); tlockMsg = "선생님 이름을 바꾸려면 비밀번호를 한 번 더 입력해 주세요."; ui.view = "admin"; return render(); }
    st.msg = "저장하는 중… ⏳"; render();
    const r = await adminCall(teacherPin(), { op: "tea", id: "*", t0: t[0], t1: t[1] });
    if (!r.ok) {
      if (r.error === "pin") { lockTeacher(); tlockMsg = r.wait ? "여러 번 틀렸어요. 10분 뒤에 다시 해 주세요." : "관리자 비밀번호가 바뀌었어요. 다시 입력해 주세요."; ui.view = "admin"; return render(); }
      st.msg = r.error === "old" ? "Apps Script를 새 버전으로 다시 배포해야 반마다 선생님 이름을 저장할 수 있어요." : r.error === "neterr" ? "인터넷 연결을 확인하고 다시 해 주세요." : "잘 안 됐어요. 다시 해 주세요.";
      return render();
    }
    await loadAll();
  }
  st.tea = t; LS.set("kk-tea", JSON.stringify(t));
  setTeachers(st.tea, isBaseClass());
  st.msg = `👩‍🏫 선생님 이름을 저장했어요: ${TEACHERS.map((x) => x.n).join(" · ")}`;
  render();
}
/** 카드 위에 말풍선(조금 뒤 사라져요). party: 꽃가루도 */
function hbubble(sel: string, text: string, party = false) {
  const el = document.querySelector<HTMLElement>(sel);
  const host = el?.closest<HTMLElement>(".nuricard, .nurirow") || el?.parentElement;
  if (!el || !host) return;
  // 줄 전체 폭으로 띄우고 꼬리는 누른 쪽(왼쪽 누리 · 오른쪽 상자)을 가리켜요
  const left = el.getBoundingClientRect().left + el.offsetWidth / 2 < host.getBoundingClientRect().left + host.offsetWidth / 2;
  host.querySelectorAll(".hbub").forEach((x) => x.remove());
  const b = document.createElement("div");
  b.className = "hbub " + (left ? "l" : "r"); b.setAttribute("role", "status");
  b.innerHTML = emojify(esc(text)) + (party ? confettiHtml(16) : "");
  host.appendChild(b);
  setTimeout(() => b.remove(), 3600);
}
/** 눌렀을 때 움직임(톡 튀기 · 흔들기 · 열기) */
function wiggle(sel: string, kind = "poke") {
  const e = document.querySelector<HTMLElement>(sel); if (!e) return;
  const t = e.firstElementChild as HTMLElement | null || e;
  t.classList.remove("poke", "shake", "open"); void t.offsetWidth; t.classList.add(kind);
  setTimeout(() => t.classList.remove(kind), 900);
}
/** 이 기기에만 저장 모드: 바로 바꿔요 */
function adminLocal(op: AdminOp) {
  const ids = op.id === "*" ? Object.keys(st.P) : [op.id];
  if (op.op === "give") {
    for (const id of ids) { const p = st.P[id]; if (!p) continue; p.pt = Math.max(0, N(p.pt) + N(op.pt)); p.tk = Math.max(0, Math.min(99, N(p.tk) + N(op.tk))); p.bh = Math.max(0, Math.min(20, N(p.bh) + N(op.bh))); p.ts = Date.now(); }
    return;
  }
  if (op.op === "pwr") { setLocalPw(op.id, null); untrust(op.id); return; }
  const p = st.P[op.id];
  if (!p) return;
  if (op.op === "ren") {
    const pw = localPw()[op.id];
    if (pw) { setLocalPw(op.id, null); setLocalPw(op.to, pw); }
    delete st.P[op.id];
    st.P[op.to] = Object.assign(p, { id: op.to, n: op.n, ts: Date.now() });
    if (st.me === op.id) { st.me = op.to; LS.set("kk-me", op.to); LS.set("kk-nm", op.n); }
    return;
  }
  delete st.P[op.id];
  setLocalPw(op.id, null); untrust(op.id);
  if (st.me === op.id) { st.me = null; LS.del("kk-me"); LS.del("kk-nm"); LS.del("kk-g"); }
}

/** ⚙️ 설정 · 👨‍👩‍👧 부모님 메뉴 창 */
let acctNow: AcctStep | null = null;
let parUntil = 0, gateQ = adultQ();
const PAR_MS = 10 * 60_000; // 어른 확인은 10분 동안 유지돼요
function showAcct(step: AcctStep) {
  if (!st.me) return;
  // 부모님 메뉴·기록 관리는 어른 확인을 먼저 해요
  if ((step === "menu" || step === "share" || step === "reset" || step === "del" || step === "bak" || step === "priv" || step === "more") && Date.now() > parUntil) { gateQ = adultQ(); step = "gate"; }
  acctNow = step;
  document.getElementById("acctm")?.remove();
  const m = document.createElement("div");
  m.id = "acctm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", step === "set" ? "설정" : step === "cls" ? "반 바꾸기" : step === "out" ? "로그아웃" : "부모님 메뉴");
  m.innerHTML = emojify(acctModal(step, get(st.me), gateQ));
  // 어떤 화면에서든 바로 닫을 수 있게 오른쪽 위에 ✕ 버튼
  m.querySelector(".mbox")?.insertAdjacentHTML("afterbegin", `<button class="mx" data-act="acctX" aria-label="닫기">✕</button>`);
  document.body.appendChild(m);
  if (step === "reset" || step === "del") (document.getElementById("acctName") as HTMLInputElement | null)?.focus();
  if (step === "gate") (document.getElementById("aqIn") as HTMLInputElement | null)?.focus();
}
/** 열려 있는 설정 창을 다시 그려요(켜기/끄기를 누른 뒤) */
const refreshAcct = () => { if (acctNow && document.getElementById("acctm")) showAcct(acctNow); };
function parGate() {
  const v = Number(((document.getElementById("aqIn") as HTMLInputElement | null)?.value ?? "").replace(/[^0-9]/g, ""));
  if (v === gateQ.a * gateQ.b) { parUntil = Date.now() + PAR_MS; return showAcct("menu"); }
  gateQ = adultQ();
  showAcct("gate");
  const el = document.getElementById("aqMsg"); if (el) el.textContent = "답이 달라요. 새 문제를 풀어 주세요.";
}
/** 부모님이 정한 값 바꾸기(바로 적용돼요) */
function setPar(k: string, v: string) {
  if (k === "box") setBoxMode(v);
  else {
    const before = playMax(), was = { study: studyMax(), brk: breakMin() };
    if (!setParent(k, Number(v))) return;
    if (k === "play" && st.me) growPlay(st.me, before, playMax());
    if ((k === "study" || k === "brk") && reapplyStudy(was)) breakOver();
  }
  sfx("tap");
  if (ui.view === "home" || ui.view === "games") render();
}
async function shareApp() {
  const withCode = !!(document.getElementById("shCode") as HTMLInputElement | null)?.checked;
  const text = shareText(withCode);
  const msg = (t: string) => { const el = document.getElementById("shMsg"); if (el) el.textContent = t; };
  try {
    const nav = navigator as any;
    if (nav.share) { await nav.share({ title: "아이누리 탐험대", text }); msg("📤 보냈어요! 고마워요"); return; }
  } catch (e) { if ((e as any)?.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); msg("📋 복사했어요! 카카오톡·문자에 붙여 넣어 보내 주세요."); return; } catch { /* */ }
  const el = document.getElementById("shMsg");
  if (el) { el.innerHTML = ""; const ta = document.createElement("textarea"); ta.className = "rtext"; ta.readOnly = true; ta.value = text; el.appendChild(ta); ta.select(); }
}
async function acctGo(k: "reset" | "del") {
  if (!st.me) return;
  if (Date.now() > parUntil) return showAcct("gate");
  const p = get(st.me);
  const typed = (document.getElementById("acctName") as HTMLInputElement | null)?.value ?? "";
  if (!nameOk(typed, p.n)) return; // 2차 확인: 이름이 같아야 해요
  const box = document.querySelector("#acctm .mbox");
  if (k === "reset") {
    resetScores(p); clearSk(p.id);
    saveLocal(); await saveMe(p.id);
    document.getElementById("acctm")?.remove();
    st.msg = "🔄 이름만 남기고 모두 처음으로 돌렸어요. 새롭게 출발해요!";
    ui.view = "home"; render();
    return;
  }
  if (box) box.innerHTML = emojify(`<h2>🗑️ 지우는 중… ⏳</h2>`);
  const id = p.id, r = await deleteRemote(id);
  if (r === "neterr") {
    document.getElementById("acctm")?.remove();
    st.msg = "인터넷 연결을 확인하고 다시 해 주세요. (아직 지우지 않았어요)"; return render();
  }
  clearSk(id);
  delete st.P[id]; clearDevice(id, true);
  st.me = null; LS.del("kk-me"); LS.del("kk-nm"); LS.del("kk-g");
  saveLocal();
  document.getElementById("acctm")?.remove();
  st.msg = r === "old"
    ? "이 기기에서는 지웠어요. 친구 목록에서도 지우려면 관리자가 Apps Script를 새 버전으로 바꿔야 해요."
    : "🗑️ 캐릭터를 지웠어요. 이름을 쓰고 새로 시작할 수 있어요.";
  ui.view = "home"; render();
}

/** 🌟 첫 화면(73단계): 아직 들어오지 않은 친구에게는 늘 이 화면이 먼저 나오고, 누르면 반 고르기로 가요.
 *  들어와 있는 친구는 예전처럼 ① 소리가 바로 허락되면(설치한 앱 등) 그냥 시작 ② 막혀 있을 때만 한 번 나와요(누른 터치로 음악이 켜져요) */
function tapStart() {
  try { if ((navigator as any).webdriver && !(window as any).__tapStart) return; } catch { /* */ }
  if (!st.me && !LS.get("kk-me") && !location.hash) { showStart(); if (soundPref().bgm) tryAutoStart(); return; }
  if (soundPref().bgm) tryAutoStart().then((ok) => { if (!ok && !soundReady()) showStart(); });
}
function showStart() {
  if (document.getElementById("tapgo")) return;
  const d = document.createElement("div");
  d.id = "tapgo"; d.innerHTML = emojify(startHtml(), true);
  let done = false;
  const go = () => { if (done) return; done = true; try { sfx("sparkle"); } catch { /* */ } d.classList.add("bye"); skyBar(); setTimeout(() => d.remove(), 620); };
  d.addEventListener("click", go); // 손을 뗄 때 넘어가야 뒤 화면의 버튼이 함께 눌리지 않아요
  document.body.appendChild(d); skyBar();
}
/** 바탕화면에 추가하는 방법 창 */
function showInstall() {
  document.getElementById("instm")?.remove();
  const m = document.createElement("div");
  m.id = "instm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "바탕화면에 추가하기");
  m.innerHTML = emojify(installModal());
  document.body.appendChild(m);
}
/** 지역 안내 창 */
/** 📄 성장 리포트 창: 아이는 내 것만, 선생님은 모든 친구 */
function showReport(id: string) {
  const who = id && id !== st.me ? (teacherOpen() ? st.P[id] : null) : st.me ? get(st.me) : null;
  if (!who || !who.n) return;
  document.getElementById("repm")?.remove();
  const m = document.createElement("div");
  m.id = "repm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", who.n + " 성장 리포트");
  m.innerHTML = emojify(reportModal(who));
  document.body.appendChild(m);
}
async function shareReport(id: string) {
  const who = id && id !== st.me ? (teacherOpen() ? st.P[id] : null) : st.me ? get(st.me) : null;
  if (!who) return;
  const text = reportText(buildReport(who));
  const msg = (t: string) => { const el = document.getElementById("rmsg"); if (el) el.textContent = t; };
  try {
    const nav = navigator as any;
    if (nav.share) { await nav.share({ title: `${who.n} 성장 리포트`, text }); msg("📤 보냈어요!"); return; }
  } catch (e) { if ((e as any)?.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); msg("📋 복사했어요! 카카오톡·문자에 붙여 넣어 보내 주세요."); return; } catch { /* */ }
  // 복사도 안 되면: 글 상자를 보여 줘요(길게 눌러 복사)
  const el = document.getElementById("rmsg");
  if (el) { el.innerHTML = ""; const ta = document.createElement("textarea"); ta.className = "rtext"; ta.readOnly = true; ta.value = text; el.appendChild(ta); ta.select(); }
}
/** 과목별 연습 단계 고르기 창 */
function showLevels(s: LvSubj, talk = "") {
  if (!LV_ALL.includes(s) || !st.me) return;
  document.getElementById("lvm")?.remove();
  const m = document.createElement("div");
  m.id = "lvm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "단계 고르기");
  m.innerHTML = emojify(lvModal(s));
  document.body.appendChild(m);
  sfx("sparkle");
  say(talk || lvSay(s));
}
/** 자동 테스트 브라우저에서는 축하·이야기 창을 띄우지 않아요(__kkFx 를 켜면 띄워요) */
const fxOk = () => { try { return !(navigator as any).webdriver || !!(window as any).__kkFx; } catch { return true; } };
/** 🏝️ 섬 이야기 컷(그 섬 지역을 처음 누를 때) */
let csThen: (() => void) | null = null;
function showChStory(ch: number, then: () => void) {
  const S = CH_STORY[ch];
  if (!S || !st.me) return then();
  markCh(st.me, ch);
  csThen = then;
  document.getElementById("csm")?.remove();
  const m = document.createElement("div");
  m.id = "csm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "섬 이야기");
  m.innerHTML = emojify(`<div class="mbox csbox"><h2>${CHAPTERS[ch].icon} ${CHAPTERS[ch].name} 이야기</h2>
    <div class="csart"><img class="csisl ${ch ? "" : "off"}" src="art/islands/is-${ch ? ch + 1 : 6}.webp?v=3" alt="" draggable="false"><span class="csnuri">${nuriArt(nuriStage(N(get(st.me!).nu)), 70)}</span></div>
    <div class="cslines">${S.lines.map((l, i) => `<p style="animation-delay:${i * 0.9}s">${l}</p>`).join("")}</div>
    <button class="pri big wide" data-act="csGo">🧭 탐험 시작!</button></div>`);
  document.body.appendChild(m);
  // 문장마다 녹음을 이어 들려줘요(창을 닫으면 멈춰요)
  const read = (i: number) => { if (i < S.lines.length && m.isConnected) say(S.lines[i], "ko-KR", () => read(i + 1)); };
  read(0);
}
function showRegion(i: number) {
  if (st.me && REG[i] && fxOk() && !chSeen(st.me, REG[i].ch)) return showChStory(REG[i].ch, () => showRegion(i));
  document.getElementById("regm")?.remove();
  const m = document.createElement("div");
  m.id = "regm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "지역 안내");
  m.innerHTML = emojify(regionModal(i));
  if (!m.innerHTML) return;
  document.body.appendChild(m);
}
/** 친구 캐릭터 보기 창 */
function showFriend(id: string) {
  const f = st.P[id];
  if (!f || !f.n) return;
  document.getElementById("friendm")?.remove();
  const m = document.createElement("div");
  m.id = "friendm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", f.n + " 캐릭터");
  m.innerHTML = emojify(friendModal(f));
  document.body.appendChild(m);
  sfx("sparkle");
}

/** 출석 도장 창(화면 전체 위에) */
function showStamp() {
  let m = document.getElementById("stampm");
  if (!ui.stamp || ui.view !== "home") { m?.remove(); return; }
  if (m) return;
  m = document.createElement("div");
  m.id = "stampm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "출석 도장");
  m.innerHTML = emojify(stampModal(ui.stamp));
  document.body.appendChild(m);
}

/** 📢 업데이트 소식: 친구마다 한 번만(출석 도장 창을 닫은 뒤). 자동 테스트에서는 window.__kkNews 일 때만 */
const NVK = (id: string) => "kk-nv-" + id;
/** 🥚 누리가 자랐을 때 축하(홈에서 한 번) */
function showGrow() {
  if (isOp(st.me)) return;
  if (st.me && st.P[st.me]) nuriBase(get(st.me));
  if (!st.me || !st.P[st.me] || ui.view !== "home" || ui.stamp || st.playing || !fxOk()) return;
  if (document.querySelector("#newsm, #consm, #growm, #csm, .modal")) return;
  const p = get(st.me), g = nuriGrew(p);
  if (g === null) return;
  // 자랄 때마다 선물: 티켓 1장 + 포인트(단계 × 50)
  const gift = growGift(g);
  if (g > 0) { p.tk = Math.min(99, N(p.tk) + gift.tk); p.pt = N(p.pt) + gift.pt; p.ts = Date.now(); saveLocal(); saveMe(); }
  const m = document.createElement("div");
  m.id = "growm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "누리가 자랐어요");
  m.innerHTML = emojify(`<div class="mbox growbox">${confettiHtml(30)}<h2>🎉 누리가 자랐어요!</h2><div class="growart">${nuriArt(g, 160)}</div><p class="lead">${NURI_STEPS[g].name}</p><p>${NURI_STEPS[g].say}</p>${g > 0 ? `<p class="growgift">🎁 선물: 🎟️ 티켓 ${gift.tk}장 · 💰 ${gift.pt}포인트</p>` : ""}<button class="pri big wide" data-act="growX">좋아요!</button></div>`);
  document.body.appendChild(m);
  sfx("fanfare"); if (g > 1) say(GREW, "ko-KR", () => { if (document.getElementById("growm")) say(NURI_STEPS[g].say, NURI); }); else say(`${GREW} ${NURI_STEPS[g].say}`);
}
function showNews() {
  if (isOp(st.me)) return; // 🛠️ 관리자는 기록이 안 남아 열 때마다 다시 나와요 → 소식 창을 띄우지 않아요
  if (!st.me || !st.P[st.me] || ui.view !== "home" || ui.stamp || document.getElementById("newsm")) return;
  try { if ((navigator as any).webdriver && !(window as any).__kkNews) return; } catch { /* */ }
  if (LS.get(NVK(st.me)) === NEWS_VER) return;
  const m = document.createElement("div");
  m.id = "newsm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "새로운 소식");
  m.innerHTML = emojify(newsModal(LS.get(NVK(st.me)) || ""));
  document.body.appendChild(m);
  say("새로운 소식이 있어요!");
}

async function enter() {
  const n = cleanName((document.getElementById("nm") as HTMLInputElement | null)?.value ?? ui.ln);
  if (!n) { st.msg = "이름을 써 주세요! ✏️"; return render(); }
  let id = pid(n);
  if (serverMode()) {
    // 입장 전에 서버 최신 기록을 먼저 불러와요(예전 기록을 덮어쓰지 않도록)
    // → 다른 기기에서도 같은 이름으로 들어오면 이어서 할 수 있어요
    ui.ln = n;
    st.msg = "친구들 기록을 불러오는 중… ⏳"; render();
    const r = await loadAll();
    if (r === "badcode") return render();
    if (r !== "ok") { st.msg = "인터넷 연결을 확인하고 다시 눌러 주세요."; return render(); }
  }
  // 선생님이 이름을 바꾼 친구가 옛 이름을 쓰면 새 이름 기록으로 이어줘요
  const rn = st.ren[id];
  if (rn && st.P[rn[0]]?.n) id = rn[0];
  // 이 기기에 보관해 둔 기록(다른 반 코드로 들어왔을 때 순위에서 뺀 기록)이 있으면 이어서 해요
  if (!st.P[id]?.n) {
    const o = loadOrphans();
    if (o[id]?.n) { st.P[id] = o[id]; delete o[id]; saveOrphans(o); if (serverMode()) await saveMe(id); }
  }
  const had = !!st.P[id]?.n;
  // 이미 있는 친구는 성별을 다시 고르지 않아도 돼요
  if (!had && !ui.lg) { st.msg = "남자 친구인지 여자 친구인지 골라 주세요! 👆"; return render(); }
  // 🔑 그림 비밀번호: 이 기기에서 맞힌 적이 없으면 먼저 확인해요(처음이면 정해요)
  if (pwActive() && !(hasPw(id) && trusted(id))) {
    ui.pw = { id, n: st.P[id]?.n || n, g: ui.lg, mode: hasPw(id) ? "check" : "set", picks: [], first: [], tries: 0, msg: "", busy: false, late: false };
    ui.view = "pw"; st.msg = "";
    return render();
  }
  await finishEnter(id, n, ui.lg);
}
async function finishEnter(id: string, n: string, g: "" | "m" | "f") {
  const had = !!st.P[id]?.n;
  st.me = id;
  const p = get(id);
  if (!p.n) { Object.assign(p, blank(id), { n, g: g || "m", ts: Date.now() }); await saveMe(id); }
  LS.set("kk-me", id); LS.set("kk-nm", p.n); LS.set("kk-g", p.g); LS.set("kk-mec", st.code || "");
  st.msg = had && (N(p.done) > 0 || N(p.xp) > 0) ? `${serverMode() ? "☁️" : "📱"} ${josa(p.n, "의/의")} 기록을 이어서 해요! (별 ${N(p.stars)} · ${N(p.pt)}P)` : "";
  ui.view = "home"; ui.ln = ""; ui.lg = "";
  saveLocal();
  render();
  if (!had) offerTrial(); else askInstall();
}
/** 📲 41단계: 처음 들어와 홈 화면에 오면 "앱으로 설치할까요?" 창을 한 번 띄워요(이 기기에서 한 번만) */
function askInstall() {
  if (LS.get("kk-instask") || !canInstall() || ((navigator as any).webdriver && !(window as any).__instAsk)) return;
  whenFree(() => {
    if (LS.get("kk-instask")) return;
    LS.set("kk-instask", "1");
    const m = document.createElement("div");
    m.id = "instq"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "앱 설치");
    m.innerHTML = emojify(`<div class="mbox inst"><img class="instico" src="icons/icon-192.png?v=3" alt="" width="72" height="72"><h2>📲 앱을 설치할까요?</h2><p class="sub"><b>바탕화면 아이콘</b>으로 바로 들어와요!</p><button class="pri wide" data-act="instYes">네, 설치할래요</button><button class="ghost wide" data-act="instNo">다음에 할게요</button></div>`);
    document.body.appendChild(m);
  });
}
/** 홈 화면이고 다른 창(출석 도장 등)이 없을 때 한 번 실행해요(최대 3분 기다려요) */
function whenFree(fn: () => void, tries = 0) {
  setTimeout(() => {
    if (ui.view === "home" && !st.hold && !document.querySelector(".modal") && st.me) return fn();
    if (tries < 180) whenFree(fn, tries + 1);
  }, tries ? 1000 : 900);
}

// ───────── 🎁 41단계: 처음 한 번, 5분 동안 모든 콘텐츠 체험 ─────────
// 관리자 모드처럼 기록을 남기지 않는 임시 캐릭터로 들어가요. 5분이 지나면 원래 캐릭터로 돌아와요(이 기기에서 딱 한 번)
const TRIAL_MS = 5 * 60 * 1000;
let trialEnd = 0, trialTimer = 0, trialBack: string | null = null;
function offerTrial() {
  if (LS.get("kk-trial") || ((navigator as any).webdriver && !(window as any).__trialAsk)) return askInstall();
  whenFree(() => {
    if (LS.get("kk-trial")) return askInstall();
    LS.set("kk-trial", "1");
    const m = document.createElement("div");
    m.id = "trialq"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "5분 체험");
    const all = [["🗺️", "모든 지역"], ["🎮", "모든 놀이"], ["👗", "꾸미기"]];
    m.innerHTML = emojify(`<div class="mbox trialq"><div class="trbig">🎁</div><h2>5분 동안 모두 열려요!</h2><p class="sub">처음 온 친구에게 딱 한 번 주는 선물</p><ul class="rdo">${all.map(([e, t]) => `<li><span>${e}</span>${t}</li>`).join("")}</ul><button class="pri big wide" data-act="trialGo">체험할래요</button><button class="ghost wide" data-act="trialNo">안 할게요</button></div>`);
    document.body.appendChild(m);
  });
}
function startTrial() {
  document.getElementById("trialq")?.remove();
  const me = st.me ? get(st.me) : null;
  if (!me || isOp(me.id)) return;
  trialBack = me.id; (window as any).__kkTrial = 1;
  const p = opPlayer(me.g === "m" ? "m" : "f");
  p.n = me.n;
  st.P[OP_ID] = p; st.me = OP_ID; ui.view = "home";
  st.msg = "🎁 5분 체험 시작! 모든 게 열려 있어요. 마음껏 둘러봐요!";
  trialEnd = Date.now() + TRIAL_MS;
  clearInterval(trialTimer);
  trialTimer = window.setInterval(trialTick, 1000);
  render(); trialTick(); window.scrollTo(0, 0);
}
function trialTick() {
  const left = trialEnd - Date.now();
  if (left <= 0 || st.me !== OP_ID) return endTrial();
  let c = document.getElementById("trialc");
  if (!c) { c = document.createElement("div"); c.id = "trialc"; c.setAttribute("role", "timer"); document.body.appendChild(c); }
  const s = Math.ceil(left / 1000);
  c.className = s <= 30 ? "soon" : "";
  c.textContent = `🎁 체험 ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function endTrial() {
  clearInterval(trialTimer); trialTimer = 0;
  document.getElementById("trialc")?.remove();
  if (!trialBack) return;
  const back = trialBack; trialBack = null; (window as any).__kkTrial = 0;
  if (st.me !== OP_ID) return;
  try { if (gm) gm.exitGame(); } catch { /* */ }
  try { if (st.playing) play.quit(); } catch { /* */ }
  document.querySelectorAll(".modal").forEach((e) => e.remove());
  delete st.P[OP_ID]; opWipe();
  st.me = st.P[back] ? back : LS.get("kk-me");
  st.hold = false; ui.view = "home";
  st.msg = "⏰ 5분 체험이 끝났어요! 이제 문제를 풀면서 하나씩 열어 봐요 💪";
  render(); window.scrollTo(0, 0);
  askInstall();
}

/** 🔑 그림 비밀번호: 그림 하나 고르기 */
async function pwPick(i: number) {
  const w = ui.pw;
  if (!w || w.busy || !(i >= 0 && i < 12) || w.picks.length >= PW_LEN) return;
  w.picks.push(i); w.msg = "";
  sfx("pop");
  if (w.picks.length < PW_LEN) return render();
  const picks = w.picks;
  if (w.mode === "set") { w.first = picks; w.picks = []; w.mode = "again"; return render(); }
  const done = async () => {
    trust(w.id); ui.pw = null;
    if (w.late) { ui.view = "home"; st.msg = "🔑 그림 비밀번호를 정했어요! 꼭 기억해요"; return render(); }
    ui.view = "home";
    await finishEnter(w.id, w.n, w.g);
  };
  w.busy = true; render();
  if (w.mode === "again") {
    if (w.first.join() !== picks.join()) { Object.assign(w, { mode: "set", first: [], picks: [], busy: false, msg: "앗, 처음과 달라요. 처음부터 다시 정해요!" }); return render(); }
    const h = pwHash(w.id, picks);
    if (serverMode()) {
      const r = await pwCall(w.id, "pws", h);
      if (r === "has") { if (!st.pwk.includes(w.id)) st.pwk.push(w.id); Object.assign(w, { mode: "check", first: [], picks: [], busy: false, msg: "이 이름은 벌써 그림 비밀번호가 있어요. 정한 그림을 눌러요." }); return render(); }
      if (r !== "set") { Object.assign(w, { picks: [], busy: false, msg: "인터넷 연결을 확인하고 다시 골라 주세요." }); return render(); }
      if (!st.pwk.includes(w.id)) st.pwk.push(w.id);
    } else setLocalPw(w.id, h);
    sfx("fanfare");
    return done();
  }
  // 확인
  const h = pwHash(w.id, picks);
  const r = serverMode() ? await pwCall(w.id, "pwc", h) : localPw()[w.id] === h ? "ok" : localPw()[w.id] ? "bad" : "none";
  if (r === "ok") { sfx("coin"); return done(); }
  if (r === "none") { st.pwk = st.pwk.filter((x) => x !== w.id); Object.assign(w, { mode: "set", first: [], picks: [], busy: false, msg: "그림 비밀번호가 지워졌어요. 새로 정해요!" }); return render(); }
  w.picks = []; w.busy = false;
  if (r === "bad") { w.tries++; w.msg = w.tries >= 3 ? "그림이 달라요. 기억이 안 나면 부모님께 말해요!" : "그림이 달라요. 다시 해 볼까요?"; sfx("no"); }
  else if (r === "wait") w.msg = "여러 번 틀렸어요. 5분 뒤에 다시 해 주세요. 기억이 안 나면 부모님께 말해요!";
  else w.msg = "인터넷 연결을 확인하고 다시 눌러 주세요.";
  render();
}

function buy(id: string) {
  const p = get(st.me!), it = IT[id];
  if (!it || owns(p, id)) return;
  if (!itemOpen(it, p)) { st.msg = giftCond(id) ? `🏅 ${condSay(giftCond(id))} 받아요!` : `🔒 ${condSay(itemCond(it))} 살 수 있어요!`; return render(); }
  if (p.pt < it.price) { st.msg = "포인트가 조금 모자라요. 문제를 더 풀어 볼까요? 💪"; return render(); }
  p.pt -= it.price; p.own.push(id); equip(p.eq, it); p.ts = Date.now();
  sfx("coin"); flag.wear();
  ui.pv = id; st.msg = `🎉 ${josa(it.name, "을/를")} 샀어요!`;
  saveMe(); render();
}
function wear(id: string) {
  const p = get(st.me!), it = IT[id];
  if (!it || !owns(p, id)) return;
  if (p.eq[it.slot] === id) { delete p.eq[it.slot]; ui.pv = null; ui.tr = ui.tr.filter((x) => x !== id); sfx("tap"); } // 벗은 것을 미리보기로 다시 입혀 보여 주지 않아요
  else { equip(p.eq, it); flag.wear(); sfx("sparkle"); }
  p.ts = Date.now(); saveMe(); render();
}

/** 탐험 지도 모험: 고른 지역(reg) → 아니면 다음 갈 곳 → 모두 깼으면 아무 지역 다시 하기 */
let qm: typeof import("./ui/quest") | null = null;
/** 🎁 놀이 상자는 처음 열 때 불러와요 */
let tb: typeof import("./ui/toybox") | null = null, tbErr = false;
function toysWait() {
  if (!tbErr) Promise.all([import("./ui/toybox"), import("./ui/quest")]).then(([m, q]) => { tb = m; qm = q; m.setBack(() => ACT.toys("")); if (ui.view === "toys") { render(); m.hello(); } }).catch(() => { tbErr = true; if (ui.view === "toys") render(); });
  return tbErr ? `<div class="card center"><h2>📡 놀이 상자를 못 불러왔어요</h2><p>인터넷 연결을 확인하고 다시 눌러 주세요</p><button class="pri" data-act="toys">🔄 다시 불러오기</button></div>` : `<div class="card center gload"><h2>🎁 놀이 상자를 여는 중…</h2></div>`;
}
/** 🗺️ 장소 길 열기(가로 화면) */
function openPlace(i: number, quiet = false) {
  setPlace(i); ui.lastReg = i; st.hold = false; ui.mapCh = -1; ui.view = "place"; render(); window.scrollTo(0, 0);
  if (!quiet) say(placeLine(i));
}
/** 수업 · 카드 창을 닫으면 길을 새로 그려요(방금 배운 돌에 별이 붙게) */
new MutationObserver((L) => { if (ui.view === "place" && !st.playing && L.some((m) => [...m.removedNodes].some((n) => (n as Element).classList?.contains("modal"))) && !document.querySelector(".modal")) render(); }).observe(document.body, { childList: true });
/** 길의 돌을 눌렀어요 */
function wayGo(i: number, k: number) {
  const p = get(st.me!), s = stones(p, i)[k]; if (!s) return;
  if (!s.open) { sfx("no"); say(WAY_SAY.lock); const e = document.querySelector(`.pstep[data-arg="${i}:${k}"]`); e?.classList.remove("shake"); void (e as HTMLElement)?.offsetWidth; e?.classList.add("shake"); return; }
  if (s.k === "box") {
    if (boxTaken(p.id, i)) return say(WAY_SAY.end);
    takeBox(p.id, i); const g = finishPlace(p); saveLocal(); saveMe();
    const m = document.createElement("div"); m.id = "wboxm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "보물 상자");
    m.innerHTML = emojify(boxHtml([`💰 +${g.pt}P`, ...g.lines])); document.body.appendChild(m); sfx("fanfare"); say(cheer("win")); return;
  }
  if (s.k === "story") return ACT.questGo(`${i}:${s.ref}`);
  if (s.k === "mix") { if (studyGate()) play.start("x", false, s.ref); return; }
  const topic = isTopic(s.ref), a = topic ? s.ref.slice(2) : `${s.ref[0]}:${s.ref[1]}`;
  if (s.k === "learn") return topic ? ACT.topic(a) : ACT.lvGo(a);
  if (!topic) return ACT.lvQuiz(a);
  if (studyGate()) { play.start("x", false, a); cardGrp = a; }
}

function adventure(reg = -1, ep = -1) {
  const a = steps(get(st.me!));
  let i = reg >= 0 && regOpen(a, reg) ? reg : nextReg(a, ui.lastReg);
  if (i < 0) i = Math.floor(Math.random() * REG.length);
  ui.lastReg = i;
  if (isWide() && reg < 0) return openPlace(i); // 가로 화면은 장소 길로 가요(배우기 → 문제 → 이야기)
  // 📖 76단계: 이야기가 있는 지역은 이야기 모험, 아직 없는 지역은 다섯 과목을 섞은 종합 퀴즈예요
  if (questOf(i)) { ui.view = "map"; return void import("./ui/quest").then((m) => { qm = m; m.start(i, ep); }).catch(() => play.start("x", true, undefined, i)); }
  play.start("x", true, undefined, i);
}

/** 🛠️ 관리자로 들어가기(기록 없음). 이미 관리자면 하던 그대로 */
function enterOp(msg = "", g = device()?.g || "f") {
  opWipe(); st.P[OP_ID] = opPlayer(g); st.me = OP_ID; pause(false);
  ui.pw = null; ui.stamp = null; ui.view = "home"; st.hold = false; st.msg = msg; render(); window.scrollTo(0, 0);
}
/** 📱 서버에서 모든 반 목록 받기(예전 Apps Script면 들어가 본 반만 보여요) */
async function pullClasses() {
  const d = device(); if (!d || !serverMode()) return;
  const L = await classList(d.pin, d.code);
  if (L === "pin") setDevice("", d.code); // 비밀번호가 바뀌었어요: 관리자 화면에서 한 번 더 물어봐요
  else if (L) addClasses(L);
}
const opClsOn = () => document.getElementById("opclsm");
function drawCls(wait = false, msg = "") {
  let m = opClsOn();
  if (!m) { m = document.createElement("div"); m.id = "opclsm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "반 고르기"); document.body.appendChild(m); }
  const v = (document.getElementById("opCode") as HTMLInputElement | null)?.value || "";
  m.innerHTML = emojify(opClsBox(wait, msg));
  const i = document.getElementById("opCode") as HTMLInputElement | null; if (i) i.value = v;
}

/** 반에 들어가기(코드 확인은 서버가 해요) */
function joinClass(code: string) {
  const op = isOp(st.me) && !trialBack ? st.P[OP_ID] : null;
  useClass(code);
  if (op) { st.P[OP_ID] = op; st.me = OP_ID; ui.view = "home"; } // 🛠️ 관리자는 반을 옮겨도 그대로
  st.msg = ""; ui.cvMsg = "";
  render();
  loadAll().then((r) => {
    if (r === "badcode") dropClass(code); else if (r === "ok") addClasses([[code, st.cls]]);
    if (r === "badcode") { ui.cvMsg = code === OPEN_CODE ? "모두의반이 아직 열리지 않았어요(관리자가 Apps Script를 새로 배포해야 해요)" : "학급 코드가 달라요. 다시 한 번 확인해 주세요"; st.msg = ""; }
    else { ui.cv = ""; ui.made = null; }
    refresh();
  });
}

const ACT: Record<string, (arg: string) => void> = {
  setCode: () => {
    const v = (document.getElementById("cc") as HTMLInputElement | null)?.value.trim() || "";
    if (!v) { ui.cvMsg = "학급 코드를 써 주세요"; render(); return; }
    joinClass(v.slice(0, 30));
  },
  cvOpen: () => joinClass(OPEN_CODE),
  cvNew: () => { ui.cv = "make"; ui.cvMsg = ""; render(); },
  cvBack: () => { ui.cv = ""; ui.cvMsg = ""; render(); },
  cvMake: () => {
    const name = ((document.getElementById("cvName") as HTMLInputElement | null)?.value || "").replace(/[^가-힣a-zA-Z0-9]/g, "").slice(0, 12);
    const pin = ((document.getElementById("cvPin") as HTMLInputElement | null)?.value || "").trim();
    const fail = (m: string) => { ui.cvMsg = m; render(); const n = document.getElementById("cvName") as HTMLInputElement | null; if (n) n.value = name; };
    if (name.length < 2) return fail("반 이름을 2글자 이상 써 주세요(한글·영어·숫자)");
    if (!/^[0-9]{4,8}$/.test(pin)) return fail("비밀번호는 숫자 4~8자리로 정해 주세요");
    const b = document.querySelector<HTMLButtonElement>('[data-act="cvMake"]'); if (b) { b.disabled = true; b.textContent = "만드는 중…"; }
    makeClass(name, pin).then((r) => {
      if ("code" in r) { ui.made = r; ui.cv = "made"; ui.cvMsg = ""; sfx("fanfare"); render(); return; }
      fail(({ dup: "같은 이름의 반이 벌써 있어요. 다른 이름을 써 주세요", name: "반 이름을 다시 써 주세요", pin: "비밀번호는 숫자 4~8자리예요", many: "오늘은 반을 더 만들 수 없어요. 내일 다시 해 주세요", off: "이 서버에서는 반 만들기를 쓸 수 없어요", code: "서버가 아직 반 만들기를 몰라요(관리자가 Apps Script를 새로 배포해야 해요)", busy: "잠깐 바빠요. 다시 눌러 주세요" } as Record<string, string>)[r.err] || "📡 인터넷을 확인하고 다시 눌러 주세요");
    });
  },
  cvCopy: () => { const c = ui.made?.code || ""; try { navigator.clipboard?.writeText(c).then(() => { const b = document.querySelector('[data-act="cvCopy"]'); if (b) b.textContent = "✅ 복사했어요"; }).catch(() => {}); } catch { /* */ } },
  cvJoin: () => { if (ui.made) joinClass(ui.made.code); },
  gender: (g) => { ui.lg = g === "f" ? "f" : "m"; ui.ln = cleanName((document.getElementById("nm") as HTMLInputElement | null)?.value ?? ui.ln); st.msg = ""; render(); },
  enter: () => { enter().catch((e) => { st.msg = "입장 중 문제가 생겼어요: " + errText(e); render(); }); },
  acct: () => showAcct("menu"),
  settings: () => showAcct("set"),
  parGate: () => parGate(),
  song: (k) => { setSong(k); refreshAcct(); },
  shareApp: () => { shareApp().catch(() => { /* */ }); },
  shCode: () => { const el = document.getElementById("shTxt"); if (el) el.textContent = shareText(!!(document.getElementById("shCode") as HTMLInputElement | null)?.checked); },
  adm: (a) => { const [s, id] = a.split(":"); if (teacherOpen() && (s === "gift" || s === "ren" || s === "del" || s === "pwr")) showAdm(s, id); },
  admQ: (a) => {
    const [k, v] = a.split(":"), el = document.getElementById(k === "pt" ? "admPt" : k === "tk" ? "admTk" : "admBh") as HTMLInputElement | null;
    if (el) el.value = String(N(el.value) + N(v));
  },
  admGo: (a) => { const [s, id] = a.split(":"); admGo(s as "gift" | "ren" | "del" | "pwr", id).catch((e) => showAdm(s as "gift", id, "문제가 생겼어요: " + errText(e))); },
  admX: () => { document.getElementById("admm")?.remove(); },
  chgClass: () => { document.getElementById("acctm")?.remove(); acctNow = null; leaveClass(); st.msg = ""; ui.cv = ""; ui.cvMsg = ""; render(); },
  acctStep: (k) => showAcct((["set", "gate", "menu", "share", "reset", "del", "bak", "priv", "guide", "more", "cls", "out"].includes(k) ? k : "set") as AcctStep),
  acctX: () => { document.getElementById("acctm")?.remove(); acctNow = null; },
  acctClose: () => { document.getElementById("acctm")?.remove(); acctNow = null; },
  acctGo: (k) => { acctGo(k === "del" ? "del" : "reset").catch((e) => { st.msg = "문제가 생겼어요: " + errText(e); render(); }); },
  pwPick: (a) => { pwPick(Number(a)).catch((e) => { if (ui.pw) { ui.pw.busy = false; ui.pw.picks = []; ui.pw.msg = "문제가 생겼어요: " + errText(e); } render(); }); },
  pwUndo: () => { if (ui.pw && !ui.pw.busy) { ui.pw.picks.pop(); render(); } },
  pwBack: () => { ui.pw = null; ui.view = "home"; render(); },
  pwSkip: () => { ui.pw = null; ui.pwSkip = true; ui.view = "home"; render(); },
  // 🛠️ 관리자 모드: 선생님 화면에서만 · 기록을 남기지 않아요
  opEnter: (g) => { if (!teacherOpen()) return; const x = g === "m" ? "m" : "f"; setDevG(x); enterOp("🛠️ 관리자 모드예요. 모든 것이 열려 있고, 기록은 남지 않아요.", x); },
  opBack: () => { if (device()) enterOp(); },
  opCls: () => { if (!isOp(st.me) && !device()) return; drawCls(!!device()?.pin); if (device()?.pin) pullClasses().then(() => { if (opClsOn()) drawCls(); }); },
  opClsX: () => { opClsOn()?.remove(); },
  opGo: (c) => { if (!isOp(st.me) && !device()) return; opClsOn()?.remove(); if (!isOp(st.me)) enterOp(); if (c !== st.code) joinClass(c); },
  opAdd: () => { const v = (document.getElementById("opCode") as HTMLInputElement | null)?.value.trim() || ""; if (!v) return drawCls(false, "반 코드를 써 주세요"); ACT.opGo(v.slice(0, 30)); },
  opAdmin: () => { opClsOn()?.remove(); ui.view = teacherOpen() ? "admin" : "tlock"; tlockMsg = ""; render(); window.scrollTo(0, 0); },
  devOff: () => { dropDevice(); lockTeacher(); ACT.opExit(""); st.msg = "🔒 이 기기의 관리자를 껐어요"; render(); },
  opExit: () => { if (device()) pause(true); delete st.P[OP_ID]; opWipe(); st.me = LS.get("kk-me"); if (st.me && !st.P[st.me]) st.me = null; ui.view = "home"; st.msg = ""; render(); window.scrollTo(0, 0); },
  notMe: () => { if (st.me) untrust(st.me); document.getElementById("acctm")?.remove(); acctNow = null; st.me = null; LS.del("kk-me"); ui.view = "home"; render(); },
  titleTap: () => { if (titleTap() && !st.playing && !gameState()) { document.getElementById("acctm")?.remove(); tlockMsg = ""; ui.view = teacherOpen() ? "admin" : "tlock"; st.hold = false; render(); window.scrollTo(0, 0); } },
  tpin: () => { tryPin().catch(() => { tlockMsg = "문제가 생겼어요. 다시 해 주세요."; render(); }); },
  tcancel: () => { tlockMsg = ""; ui.view = "home"; render(); },
  bkOpen: (k) => { toggleBook(k); render(); },
  tlock: () => { lockTeacher(); ui.view = "home"; st.msg = "🔒 관리자 화면을 잠갔어요"; render(); },
  /** 🖥️ 가로 홈의 작은 창: nuri 누리 돌보기 · day 오늘(출석 · 미션) */
  hp: (k) => { ui.hp = ui.hp === k ? "" : k as typeof ui.hp; render(); },
  tab: (v) => { ui.hp = ""; setPlace(-1); if (v === "games") return ACT.games(""); if (v === "shop" && st.me) visited(st.me, "s"); ui.view = v; st.msg = ""; ui.pv = null; ui.tr = []; render(); if (v === "book") firstBook(); window.scrollTo(0, 0); if (v === "board" || v === "admin") loadAll().then(() => { if (ui.view === v) render(); }); },
  start: (s) => { document.getElementById("lvm")?.remove(); if (studyGate()) play.start(s as StageSub, false, undefined, -1, 0, !!st.me && (LV_ALL as string[]).includes(s) && hardOn(get(st.me), s as LvSubj)); },
  lvMode: (a) => { const [s, on] = a.split(":"); if (!st.me) return; setHard(get(st.me), s as LvSubj, on === "1"); saveMe().catch(() => {}); showLevels(s as LvSubj, MODE_SAY[on === "1" ? 1 : 0]); },
  lvTry: (a) => { const [s, l, on] = a.split(":"); if (!st.me) return; setHard(get(st.me), s as LvSubj, on === "1"); ACT.lvQuiz(`${s}:${l}`); },
  lvpick: (s) => showLevels(s as LvSubj),
  lvX: () => { document.getElementById("lvm")?.remove(); },
  // 단계를 고르면 먼저 배우고(수업 화면), 퀴즈로 이어져요. 수업을 못 불러오면 바로 퀴즈
  lvGo: (a) => {
    const [s, l] = a.split(":"), lv = Number(l), me = st.me;
    if (!LV_ALL.includes(s as LvSubj) || !(lv >= 1 && lv <= 5) || !me || !studyGate()) return;
    import("./ui/lesson").then((m) => {
      if (st.me !== me) return; LZ = m;
      m.openLesson({ s: s as LvSubj, lv, who: me, go: () => ACT.lvQuiz(a), ...(lv < 5 && placeAt() < 0 ? { next: () => ACT.lvGo(`${s}:${lv + 1}`) } : {}), reward: () => { const g = finishLesson(get(me)); saveLocal(); saveMe(); return g; } });
      document.getElementById("lvm")?.remove();
    }).catch(() => ACT.lvQuiz(a));
  },
  /** 퀴즈가 어려우면 배운 것을 보고 풀던 문제로 돌아와요 */
  lvPeek: () => {
    const S = play.currentStage(), me = st.me; if (!S?.lv || !me || S.lock) return;
    play.hushNow();
    import("./ui/lesson").then((m) => { if (st.me !== me || play.currentStage() !== S) return; LZ = m; m.openLesson({ s: S.sub as LvSubj, lv: S.lv!, who: me, back: true, go: () => {}, reward: () => { const g = finishLesson(get(me)); saveLocal(); saveMe(); return g; } }); }).catch(() => {});
  },
  lvQuiz: (a) => {
    const [s, l] = a.split(":"), lv = Number(l);
    if (!LV_ALL.includes(s as LvSubj) || !(lv >= 1 && lv <= 5)) return;
    document.getElementById("lvm")?.remove();
    const p = get(st.me!);
    setLv(p, s as LvSubj, lv); saveMe().catch(() => {});
    if ((s === "h" || s === "e") && lv === 5) { if (studyGate()) readAloud(s); return; }
    if (studyGate()) play.start(s as StageSub, false, undefined, -1, lv, hardOn(p, s as LvSubj));
  },
  topic: (a) => {
    const [k, tab] = a.split("-"); // "world-flag" → 그 탭이 열린 카드
    document.getElementById("lvm")?.remove();
    if (!studyGate()) return;
    const go = (g: string) => { if (studyGate()) { play.start("x", false, g); cardGrp = g; } };
    if (GROUP_BY[k]?.guide && st.me) return openGuide(k as "clock" | "cal", st.me, () => go(k), (first) => { const g = finishGuide(get(st.me!), first); saveLocal(); saveMe(); return g; }, tab === "back");
    if (GROUP_BY[k]?.cards && st.me) openCards(k as CardTopic, st.me, go, (kind, left) => { const g = finishPerson(get(st.me!), left, kind); saveLocal(); saveMe(); return g; }, tab); else go(k);
  },
  mread: (t) => { const m = todayMission(Number(t) === 1 ? 1 : 0); say(missionSay(m)); },
  mgo: (t) => {
    const g = todayMission(Number(t) === 1 ? 1 : 0).go;
    if (!studyGate()) return;
    cardGrp = "";
    if (g.book) ACT.stories(""); else if (g.map) adventure(); else play.start(g.sub, false, g.grp);
  },
  adventure: () => { ui.mapCh = -1; if (studyGate()) adventure(); },
  hint: () => play.hint(),
  sayOpt: (i) => play.sayOpt(Number(i)),
  sayAll: () => play.sayAll(),
  /** 🏅 도전 선물 받기 */
  claim: (id) => {
    const p = get(st.me!), it = claimGift(p, id);
    if (!it) return;
    equip(p.eq, it); flag.wear(); sfx("fanfare"); ui.pv = id; ui.pvs = null;
    st.msg = `🏅 ${josa(it.name, "을/를")} 받았어요!`; say(cheer("win"));
    saveMe(); render();
  },
  seasonGo: () => { ui.cat = SEASON_TAB; ui.pv = null; ui.pvs = null; ACT.tab("shop"); },
  cat: (i) => { ui.cat = Number(i) || 0; ui.tr = keepTries(ui.tr, ui.pv, ""); ui.pv = null; ui.pvs = null; st.msg = ""; render(); },
  /** 써 보기: 앞서 써 본 것 가운데 같이 쓸 수 있는 것은 그대로 두어요(모자 + 안경 + 핀) */
  preview: (id) => { ui.tr = keepTries(ui.tr, ui.pv, id); ui.pv = ui.pv === id ? null : id; ui.pvs = null; st.msg = ""; render(); },
  tryOff: () => { ui.tr = []; ui.pv = null; st.msg = ""; render(); },
  previewSet: (id) => { ui.pvs = ui.pvs === id ? null : id; ui.pv = null; ui.tr = []; st.msg = ""; render(); },
  wearSet: (id) => {
    const p = get(st.me!), set = SETS.find((x) => x.id === id);
    if (!set || !set.items.every((i) => owns(p, i))) return;
    for (const i of set.items) if (IT[i]) equip(p.eq, IT[i]);
    p.ts = Date.now(); ui.pvs = null; flag.wear(); sfx("fanfare"); saveMe(); render();
  },
  petpoke: () => { if (st.me) petPoke(get(st.me)); },
  buy, wear,
  color: (c) => { const p = get(st.me!); p.ocol = PAL.includes(c) ? c : ""; p.ts = Date.now(); saveMe(); render(); },
  pick: (i) => play.pick(Number(i)),
  next: () => play.advance(),
  speak: () => play.readQuestion(),
  koHelp: () => play.koHelp(),
  // 과목 연습을 그만하면 바로 앞 화면(1~5단계 고르기)으로 돌아가요. 탐험 지도 · 주제 놀이는 하던 대로
  quit: () => {
    const S = play.currentStage(), s = !S || S.map ? null : S.grp === "code" ? "c" : S.grp ? null : S.sub, card = S?.grp && S.grp === cardGrp && (GROUP_BY[topicOf(S.grp)]?.cards || GROUP_BY[S.grp]?.guide) ? S.grp : "";
    play.quit(); cardGrp = "";
    if (placeAt() >= 0) return openPlace(placeAt(), true); // 장소 길에서 왔으면 길로
    if (card) return ACT.topic(GROUP_BY[card]?.guide ? card + "-back" : card); // 주제 카드에서 시작한 퀴즈는 보던 카드 목록으로
    if (s && (LV_ALL as string[]).includes(s)) showLevels(s as LvSubj);
  },
  /** 점수 화면에서: 탐험 지도 · 학습방으로 */
  rgo: (v) => { setPlace(-1); st.hold = false; hush(); ui.mapCh = -1; ui.view = v; st.msg = ""; render(); window.scrollTo(0, 0); },
  rgift: () => toggleGifts(),
  home: () => { setPlace(-1); if (gameState()) exitGameQuiet(); st.hold = false; ui.view = "home"; hush(); render(); },
  ix: (a) => (LZ?.ixState() ? LZ.ix(a) : play.ix(a)),
  replay: () => play.replaySound(),
  games: () => { if (gameState()) exitGameQuiet(); st.hold = false; ui.view = "games"; try { seeGames(get(st.me!)); visited(st.me!, "g"); } catch { /* */ } hush(); render(); window.scrollTo(0, 0); },
  book: () => { if (gameState()) exitGameQuiet(); st.hold = false; ui.view = "book"; hush(); render(); window.scrollTo(0, 0); firstBook(); },
  gstart: (k) => {
    if (!st.me || !GAMES.some((g) => g[0] === k)) return;
    if (!gm) { loadGames().then(() => ACT.gstart(k)).catch(() => { st.msg = "📡 놀이를 불러오지 못했어요. 인터넷을 확인해 주세요"; render(); }); return; }
    if (!studyGate()) return;
    const p = get(st.me);
    if (!gameOpen(k, p)) { st.msg = `🔒 ${condSay(GAME_COND[k])} 열려요!`; ui.view = "games"; return render(); }
    if (k !== "draw") {
      if (N(p.tk) <= 0) { st.msg = ticketTip(p, tkBuyOpen(p)); return render(); }
    }
    // 놀이 기회(한 번에 2번, 20분마다 1번씩 다시 채워져요)
    const back = keepPlay(p.id), paid = k !== "draw" && !isOp(p.id);
    if (!usePlay(p.id)) { st.msg = !playMax() ? "👨‍👩‍👧 지금은 부모님이 놀이방을 쉬게 했어요" : `⏰ 놀이 기회를 다 썼어요! ${Math.max(1, Math.ceil(playWait(p.id) / 60_000))}분 뒤에 다시 할 수 있어요`; ui.view = "games"; return render(); }
    if (paid) { p.tk = N(p.tk) - 1; p.ts = Date.now(); saveLocal(); saveMe(); }
    st.msg = "";
    gm!.startGame(k as GameKind);
    undoPlay = isOp(p.id) ? null : () => {
      if (st.me !== p.id) return;
      back();
      if (paid) { const q = get(p.id); q.tk = N(q.tk) + 1; q.ts = Date.now(); saveLocal(); saveMe(); }
      st.msg = paid ? "↩️ 바로 그만둬서 🎟️ 티켓을 돌려줬어요" : "↩️ 바로 그만둬서 놀이 기회를 돌려줬어요";
    };
    window.scrollTo(0, 0);
  },
  g: (a) => gm?.gAct(a),
  q: (a) => qm?.qAct(a),
  qquit: () => qm?.quit(),
  // 🎁 91단계: 놀이 상자
  toys: () => { if (gameState()) exitGameQuiet(); st.hold = false; tbErr = false; hush(); ui.view = "toys"; st.msg = ""; render(); if (tb) tb.hello(); window.scrollTo(0, 0); },
  tbPick: (id) => tb?.pickSheet(id),
  tbX: () => tb?.closeSheet(),
  tbLock: (id) => { const t = tb?.locked(id); if (t) nuriToast(t, false); },
  tbGo: (a) => { const [id, lv] = a.split(":"); ui.view = "toys"; if (studyGate()) tb?.go(id, Number(lv)); else tb?.closeSheet(); },
  questGo: (a) => { const [i, e] = a.split(":").map(Number); document.getElementById("regm")?.remove(); ui.mapCh = -1; if (studyGate()) adventure(i, e); },
  gRetry: () => { gmErr = false; render(); },
  glock: (k) => { const c = GAME_COND[k], [a, b] = condAt(get(st.me!), c); st.msg = `🔒 ${condSay(c)} 열려요! (지금 ${a}/${b})`; render(); },
  buyTk: () => {
    const p = get(st.me!);
    if (!tkBuyOpen(p) || N(p.tk) >= TK_MAX) return;
    if (N(p.pt) < TK_PRICE) { st.msg = `포인트가 ${TK_PRICE - N(p.pt)}P 모자라요. 문제를 더 풀어 볼까요? 💪`; return render(); }
    p.pt = N(p.pt) - TK_PRICE; addTicket(p); p.ts = Date.now(); sfx("coin");
    st.msg = "🎟️ 티켓을 1장 샀어요!"; saveMe(); render();
  },
  gquit: () => exitGame(),
  cert: () => {
    if (!st.me) return;
    const p = get(st.me);
    app().innerHTML = `<div class="result"><div class="cong">📜 인증서를 만들고 있어요…</div></div>`;
    makeCert(p).then((u) => { if (st.hold) app().innerHTML = emojify(certView(u, p.n)); say(cheer("cert")); }).catch(() => { app().innerHTML = certView("", p.n); });
  },
  delArt: (i) => { if (st.me && confirm("이 그림을 지울까요?")) { delDrawing(st.me, Number(i)); render(); } },
  friend: (id: string) => showFriend(id),
  friendX: () => { document.getElementById("friendm")?.remove(); },
  install: () => { promptInstall().then((shown) => { if (shown) return render(); showInstall(); }); },
  instX: () => { document.getElementById("instm")?.remove(); },
  trialGo: () => startTrial(),
  trialNo: () => { document.getElementById("trialq")?.remove(); askInstall(); },
  trialStop: () => endTrial(),
  instNo: () => { document.getElementById("instq")?.remove(); },
  instYes: () => { document.getElementById("instq")?.remove(); promptInstall().then((shown) => { if (shown) return render(); showInstall(); }); },
  ltab: (k) => { ui.lt = k === "t" ? "t" : "s"; render(); },
  mapch: (k) => goIsle(Number(k)),
  isgo: (d) => stepIsle(Number(d)),
  reg: (i) => { const k = Number(i); if (!isWide() || !st.me || !REG[k] || !regOpen(steps(get(st.me)), k)) return showRegion(k);
    if (fxOk() && !chSeen(st.me, REG[k].ch)) return showChStory(REG[k].ch, () => openPlace(k)); openPlace(k); },
  place: (i) => openPlace(Number(i)),
  waySay: (i) => say(placeLine(Number(i))),
  wayGo: (a) => { const [i, k] = a.split(":").map(Number); wayGo(i, k); },
  wayBoxX: () => { document.getElementById("wboxm")?.remove(); render(); },
  growX: () => { document.getElementById("growm")?.remove(); hush(); },
  csGo: () => { document.getElementById("csm")?.remove(); hush(); const f = csThen; csThen = null; f?.(); },
  regX: () => { document.getElementById("regm")?.remove(); },
  stkZoom: (id) => {
    document.getElementById("stkm")?.remove();
    const m = document.createElement("div");
    m.id = "stkm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "스티커 크게 보기");
    m.innerHTML = emojify(stickerModal(id));
    if (!m.innerHTML) return;
    document.body.appendChild(m); sfx("sparkle");
    if (st.me) { peeled(st.me, id); const b = document.querySelector(`.stk.nw[data-arg="${id}"]`); b?.classList.remove("nw"); b?.querySelector(".nwt")?.remove(); }
  },
  stkX: () => { document.getElementById("stkm")?.remove(); },
  stkPeek: (g) => { if (st.me) stkBox("숨은 스티커", peekModal(get(st.me), g), "tap"); },
  stkPack: () => {
    if (!st.me) return;
    const ids = openPack(get(st.me)); if (!ids.length) return;
    saveMe(); render(); stkBox("첫 스티커 봉투", packModal(ids), "sparkle");
  },
  /** 54단계: 스티커 얻는 법 */
  stkHelp: () => showStkGuide(),
  stkGuideX: () => { document.getElementById("stkg")?.remove(); hush(); },
  stkHow: (id) => {
    document.getElementById("stkm")?.remove();
    const m = document.createElement("div");
    m.id = "stkm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "스티커 얻는 법");
    m.innerHTML = emojify(stkHowModal(id));
    document.body.appendChild(m); sfx("tap"); say(stkHow(id)[0]);
  },
  stkGo: (v) => {
    document.getElementById("stkm")?.remove(); hush();
    const [a, x] = String(v).split(":");
    if (a === "topic") { ACT.tab("learn"); ACT.topic(x); } else if (a === "stories") ACT.stories(""); else ACT.tab(x);
  },
  /** 🖼️ 내 그림 크게 보기(◀ ▶로 넘겨 보기) */
  artZoom: (i) => {
    if (!st.me) return;
    const g = gallery(st.me); if (!g.length) return;
    const n = (Number(i) + g.length) % g.length;
    document.getElementById("artm")?.remove();
    const m = document.createElement("div");
    m.id = "artm"; m.className = "modal artm"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "내 그림 크게 보기");
    m.innerHTML = emojify(`<div class="mbox"><div class="artbig"><img src="${g[n]}" alt="내 그림 ${n + 1}"></div>
      <div class="artnav">${g.length > 1 ? `<button class="ghost" data-act="artZoom" data-arg="${n - 1}" aria-label="앞 그림">◀</button>` : ""}<b>${n + 1} / ${g.length}</b>${g.length > 1 ? `<button class="ghost" data-act="artZoom" data-arg="${n + 1}" aria-label="다음 그림">▶</button>` : ""}</div>
      <button class="pri wide" data-act="artX">닫기</button></div>`);
    m.addEventListener("click", (e) => { if (e.target === m) m.remove(); });
    document.body.appendChild(m); sfx("pop");
  },
  artX: () => { document.getElementById("artm")?.remove(); },
  report: (id) => showReport(id || st.me || ""),
  repX: () => { document.getElementById("repm")?.remove(); },
  repShare: (id) => { shareReport(id).catch(() => {}); },
  regGo: (i) => { document.getElementById("regm")?.remove(); ui.mapCh = -1; if (studyGate()) adventure(Number(i)); },
  stampOk: () => { ui.stamp = null; document.getElementById("stampm")?.remove(); showNews(); },
  teaSave: () => { void teaSave(); },
  newsOk: () => { if (st.me) LS.set(NVK(st.me), NEWS_VER); document.getElementById("newsm")?.remove(); hush(); },
  restOk: () => { document.getElementById("rest")?.remove(); },
  brkOk: () => { if (breakLeft() <= 0) { document.getElementById("brk")?.remove(); render(); } },
  poke: () => { if (st.me) poke(get(st.me)); },
  bgm: () => { toggleBgm(); if (!st.playing && !gameState()) render(); refreshAcct(); },
  sfxT: () => { toggleSfx(); render(); refreshAcct(); },
  micT: () => { setMicPref(!micPref()); refreshAcct(); },
  bakFile: () => { const b = makeBackup(); if (!b) return; downloadBackup(b); bakMsg("📁 파일을 저장했어요. ‘다운로드’ 폴더를 확인해 주세요"); },
  bakCode: () => { void showBakCode(); },
  bakCopy: () => { const t = (document.getElementById("bakCodeTx") as HTMLTextAreaElement | null)?.value || ""; navigator.clipboard?.writeText(t).then(() => bakMsg("📋 코드를 복사했어요! 메모나 카톡 나와의 채팅에 붙여 두세요"), () => bakMsg("길게 눌러 코드를 복사해 주세요")); },
  bakLoad: () => { const t = (document.getElementById("bakIn") as HTMLTextAreaElement | null)?.value || ""; if (!t.trim()) return bakMsg("이어하기 코드를 붙여 넣어 주세요"); fromText(t).then(askRestore, (e) => bakMsg(e?.message === "old" ? "이 브라우저는 코드를 풀 수 없어요. 📁 파일로 옮겨 주세요" : "❌ 코드가 맞지 않아요. 빠진 글자가 없는지 확인해 주세요")); },
  bakYes: () => { if (!pendingBak) return; applyBackup(pendingBak); pendingBak = null; history.replaceState(null, "", location.pathname + location.search); location.reload(); },
  bakNo: () => { pendingBak = null; document.getElementById("bakq")?.remove(); if (location.hash.startsWith("#r=")) history.replaceState(null, "", location.pathname + location.search); },
  privShow: () => { const m = document.createElement("div"); m.id = "privm"; m.className = "modal top"; m.setAttribute("role", "dialog"); m.innerHTML = emojify(privacyBox(`<button class="pri wide" data-act="privX">닫기</button>`)); document.body.appendChild(m); },
  stories: () => {
    if (!st.me) return;
    if (gameState()) exitGameQuiet();
    hush();
    import("./ui/stories").then((m) => m.openShelf({
      id: st.me!, name: get(st.me!).n,
      reward: (o) => { const g = finishBook(get(st.me!), o); saveLocal(); saveMe(); return g; },
      onClose: () => { if (ui.view === "home") render(); }
    })).catch(() => { st.msg = "📡 그림책을 불러오지 못했어요. 인터넷을 확인해 주세요"; render(); });
  },
  nuriTalk: () => {
    if (!st.me) return;
    const p = get(st.me), nu = N(p.nu), sg = nuriStage(nu), S = NURI_STEPS[sg], nx = nuriNext(nu);
    const lines = sg <= 1
      ? [S.say, ...EGG.talk]
      : [S.say, ...TALK];
    if (nx) lines.push(`🍚 밥이나 간식을 ${nx[1] - nx[0]}번 더 먹으면 ${josa(NURI_STEPS[sg + 1].name, "이/가")} 돼요!`);
    const cs = loadCare(p.id); tickle(cs); saveCare(p.id, cs);
    // 돌보기가 필요하면 그것부터 말해요(배고파·똥·심심해)
    const need = needs(cs);
    const t = need ? wish(cs, sg <= 1) : lines[Math.floor(Math.random() * lines.length)];
    sfx("pop"); hbubble(".nuric", t); wiggle(".nuriav");
    // 알은 말을 못 하니까 읽어 주는 목소리로, 태어난 뒤에는 누리 목소리로
    if (sg <= 1) say(t.startsWith("🍚") ? growSay(sg) : t); else say(t.startsWith("🍚") ? SOON : t, NURI);
  },
  nuriTreat: (a) => {
    if (!st.me) return;
    const p = get(st.me), k = Number(a), got = treatsGot(p), rd = treatReady(p), nx = nuriNext(N(p.nu)), g = NURI_TREATS[k];
    if (!g || !nx) return;
    const box = `.ntreat[data-arg="${k}"]`;
    if (k !== rd) {
      const need = Math.max(0, Math.ceil(g.at * nx[1]) - nx[0]);
      const t = k < got ? `벌써 열었어요! 안에 ${g.icon} ${josa(g.name, "이/가")} 들어 있었어요` : `간식 상자예요! 🍚 ${need}번 더 먹으면 ${g.icon} ${josa(g.name, "이/가")} 나와요`;
      sfx(k < got ? "pop" : "no"); say(boxSay(k, k < got ? "had" : "wait")); hbubble(box, t); wiggle(box, "shake");
      return;
    }
    if (k === 0 && N(p.bh) >= 20) { sfx("no"); hbubble(box, "💡 힌트가 벌써 가득해요! 힌트를 하나 쓰고 열어 봐요"); return; }
    // 자랄 때 한 번뿐인 선물이라 티켓이 가득이어도 그대로 더해 줘요
    if (k === 0) p.bh = N(p.bh) + 1; else if (k === 1) p.tk = Math.min(99, N(p.tk) + 1); else p.pt = N(p.pt) + TREAT_PT;
    markTreat(p, k + 1); p.ts = Date.now(); saveLocal(); saveMe(); sfx("fanfare");
    render();
    const t = `냠냠! 누리가 간식 상자를 열었어요! ${g.icon} ${josa(g.name, "을/를")} 받았어요!`;
    say(boxSay(k, "got")); hbubble(box, t, true); wiggle(box, "open");
  },
  careMeal: () => careDo("meal"),
  careSnack: () => careDo("snack"),
  careToilet: () => careDo("toilet"),
  carePlay: () => careDo("play"),
  careIll: () => showIll(),
  careShot: () => {
    if (!st.me) return;
    const p = get(st.me), cs = loadCare(p.id);
    if (!shot(cs)) { document.getElementById("illm")?.remove(); return; }
    saveCare(p.id, cs); render(); showIll(true);
  },
  illX: () => { document.getElementById("illm")?.remove(); },
  copyUrl: () => { const u = location.origin + location.pathname; navigator.clipboard?.writeText(u).then(() => { st.msg = "📋 주소를 복사했어요! 크롬·사파리 주소창에 붙여 넣어 주세요"; render(); }, () => { st.msg = "주소: " + u; render(); }); },
  privX: () => document.getElementById("privm")?.remove(),
  consentOk: () => { LS.set("kk-ok", "1"); document.getElementById("consm")?.remove(); },
  liteT: () => { setLite(!litePref()); refreshAcct(); },
  vspeed: (i) => { setSpeed(Number(i)); LS.set("kk-vs", String(Number(i) || 0)); render(); say("이 빠르기로 읽어 줄게요!"); },
  vtone: (i) => { setTone(Number(i)); LS.set("kk-vt", String(getTone())); render(); say("이 목소리로 읽어 줄게요!"); },
  vtest: () => { say("안녕! 나는 아이누리 탐험대야. 오늘도 같이 신나게 공부하자!"); setTimeout(() => say("Hello! How are you today?", "en-US"), 4200); }
};
/** 🤒 아파요 창 · 💉 주사 맞은 뒤 창 */
function showIll(shotDone = false) {
  if (!st.me) return;
  const p = get(st.me), cs = loadCare(p.id);
  document.getElementById("illm")?.remove();
  if (!cs.ill && !shotDone) return;
  const m = document.createElement("div");
  m.id = "illm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", shotDone ? "주사를 맞았어요" : "누리가 아파요");
  m.innerHTML = emojify(illModal(nuriStage(N(p.nu)), cs.ill, shotDone));
  document.body.appendChild(m);
  sfx(shotDone ? "coin" : "no");
  // 누리가 먼저 말하고, 까닭과 약속은 읽어 주는 목소리로
  const why = shotDone ? SHOT_SAY : illSay(cs.ill as "snack");
  say(shotDone ? SHOT : OUCH, NURI, () => { if (m.isConnected) say(why); });
}
const pick1 = (a: string[]) => a[Math.floor(Math.random() * a.length)];
/** 🍚 누리 돌보기: 밥 · 간식(포인트) · 화장실 · 놀이(공짜). 하트 10개마다 🎟️ */
function careDo(kind: "meal" | "snack" | "toilet" | "play") {
  if (!st.me) return;
  const p = get(st.me), egg = nuriStage(N(p.nu)) <= 1, cs = loadCare(p.id), pt = N(p.pt);
  const food = kind === "meal" || kind === "snack", price = kind === "meal" ? MEAL.price : kind === "snack" ? SNACK.price : 0;
  const r: CareResult = food ? eat(cs, kind, pt, egg) : kind === "play" ? carePlay(cs) : toilet(cs);
  const sel = `.cbtn[data-act="care${kind[0].toUpperCase()}${kind.slice(1)}"]`;
  if (!r.ok) {
    if (r.why === "ill") return showIll();
    const t = r.why === "money" ? `💰 포인트가 ${price - pt}P 모자라요. 문제를 풀고 모아 와요!`
      : r.why === "rest" ? NO.rest
      : r.why === "full" ? (kind === "play" ? NO.playFull : kind === "snack" ? EGG.snack : egg ? EGG.full : NO.full)
      : egg ? EGG.toilet : NO.none;
    sfx("no"); hbubble(".nuric", t); wiggle(sel, "shake");
    if (egg) say(r.why === "money" ? EGG.money : t); else say(r.why === "money" ? NO.money : t, NURI);
    return;
  }
  if (price) p.pt = pt - price;
  p.nu = N(p.nu) + r.grow;
  let got = 0;
  for (let i = 0; i < r.gift; i++) if (addTicket(p)) got++;
  saveCare(p.id, cs);
  if (price || r.gift) { p.ts = Date.now(); saveLocal(); saveMe(); }
  const ic = kind === "meal" ? pick1(["🍚", "🍙", "🍜", "🍛"]) : kind === "snack" ? pick1(["🍪", "🍎", "🍌", "🍰"]) : kind === "play" ? pick1(["⚽", "🎈", "🪁"]) : "🚽";
  if (r.ill) { render(); showIll(); return; }
  const warn = WARN[r.warn];
  const t = (food ? (egg ? `${ic} ${EGG.food}` : `${ic} ${DID.food}`)
    : kind === "play" ? (egg ? `${ic} ${EGG.play}` : `${ic} ${DID.play}`) : `🚽 ${DID.toilet}`) + warn;
  sfx(kind === "toilet" ? "pop" : "coin");
  render();
  if (egg) say(t + (got ? EGG.gift : "")); else say(t + (got ? GIFT : ""), NURI);
  hbubble(".nuric", t + (got ? " 🎟️ 티켓 선물!" : r.gift ? ` 🎟️ ${TK_FULL}` : ""), !!got);
  wiggle(".nuriav", kind === "play" ? "open" : "poke");
  const av = document.querySelector<HTMLElement>(".nav");
  if (av) { const f = document.createElement("span"); f.className = "cfly " + (food ? "feed" : kind === "play" ? "play" : "clean"); f.innerHTML = emojify(ic); av.appendChild(f); setTimeout(() => f.remove(), 1200); }
}
/** 홈을 켜 두어도 세 칸이 줄어드는 게 보여요. 얼굴이나 부르는 버튼이 바뀔 때만 화면을 다시 그려요 */
let careLook = "";
setInterval(() => {
  if (!st.me || ui.view !== "home" || st.playing || document.querySelector(".modal, .storym")) return;
  const el = document.querySelector(".nuricard"); if (!el) return;
  const cs = loadCare(get(st.me).id);
  const look = [st.me, cs.poo, cs.ill, restHours(cs), mood(cs), cs.f < 30, cs.c < 30, cs.j < 30].join();
  if (careLook && look !== careLook) { careLook = look; render(); return; }
  careLook = look;
  (["f", "c", "j"] as const).forEach((k) => { const i = el.querySelector<HTMLElement>(`.cm.${k} i`); if (i) i.style.width = Math.round(cs[k]) + "%"; });
}, 20000);
/** 버튼 효과음: 따로 소리가 있는 버튼은 빼요 */
/** 🔔 41단계: 닫기·뒤로는 '뒤로' 소리, 방에 들어가기·시작은 '선택' 소리, 나머지 버튼은 '톡' */
const BACK_ACT = /(X|Close|close|quit|No|Back|cancel|Exit)$/;
const SELECT_ACT = new Set(["games", "toys", "tbGo", "learn", "stories", "start", "gstart", "regGo", "questGo", "adventure", "mgo", "seasonGo", "trialGo", "enter"]);
const QUIET = new Set(["careMeal", "careSnack", "carePlay", "careToilet", "careShot", "careIll", "pick", "poke", "petpoke", "buy", "wear", "wearSet", "sfxT", "ix", "g", "q", "replay", "hint", "sayOpt", "sayAll", "titleTap"]);
/** 💾 백업 도우미 */
let pendingBak: Backup | null = null;
const bakMsg = (t: string) => { const e = document.getElementById("bakMsg"); if (e) e.textContent = t; };
async function showBakCode() {
  const b = makeBackup(), o = document.getElementById("bakOut");
  if (!b || !o) return;
  const code = await toCode(b);
  const url = location.origin + location.pathname + "#r=" + code;
  const qr = await qrSvg(url).catch(() => null);
  o.innerHTML = `<textarea id="bakCodeTx" class="bakin" rows="3" readonly>${code}</textarea>
    <button class="pri wide" data-act="bakCopy">📋 코드 복사하기</button>
    ${qr ? `<div class="bakqr">${qr}<small>새 기기의 카메라로 찍으면 바로 불러와요</small></div>` : `<p class="tiny">기록이 많아서 QR은 만들 수 없어요. 코드나 파일로 옮겨 주세요.</p>`}`;
}
function askRestore(b: Backup) {
  pendingBak = b;
  document.getElementById("bakq")?.remove();
  const m = document.createElement("div");
  m.id = "bakq"; m.className = "modal top"; m.setAttribute("role", "dialog");
  const d = new Date(b.at);
  m.innerHTML = emojify(`<div class="mbox acct"><h2>📥 기록을 불러올까요?</h2>
    <p><b>${esc(b.n)}</b>의 기록 (${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} 저장)</p>
    <p class="tiny">이 기기에 같은 친구 기록이 있으면 백업한 기록으로 바뀌어요. 다른 친구 기록은 그대로예요.</p>
    <button class="pri big wide" data-act="bakYes">✅ 불러오기</button><button class="ghost wide" data-act="bakNo">취소</button></div>`);
  document.body.appendChild(m);
}
/** 54단계: 스티커 얻는 법 카드(처음 스티커북에 들어올 때 한 번 · ❓) */
function showStkGuide() {
  document.getElementById("stkg")?.remove();
  const m = document.createElement("div");
  m.id = "stkg"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "스티커 얻는 법");
  m.innerHTML = emojify(stkGuideModal());
  document.body.appendChild(m); sfx("sparkle");
  say("모험하면 깜짝 스티커! 공부 잘하면 박사 스티커! 매일 오면 출석 스티커! 보스를 이기면 특별 스티커!");
}
/** 스티커북의 작은 창 */
function stkBox(name: string, html: string, snd: "tap" | "sparkle") {
  document.getElementById("stkm")?.remove(); if (!html) return;
  const m = document.createElement("div"); m.id = "stkm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", name);
  m.innerHTML = emojify(html); document.body.appendChild(m); sfx(snd);
}
function firstBook() {
  if (!st.me) return;
  const k = "kk-stkg-" + st.me;
  if ((navigator as any).webdriver && !(window as any).__stkg) return; // 자동 시험은 켤 때만(다른 시험 화면을 가리지 않게)
  try { if (localStorage.getItem(k)) return; localStorage.setItem(k, "1"); } catch { return; }
  setTimeout(() => { if (ui.view === "book") showStkGuide(); }, 300);
}
function exitGameQuiet() { if (!gm) return; giveBack(); gm.setGameExit(() => {}); gm.exitGame(); gm.setGameExit(backToGames); }
/** 놀이의 ✕(그만하기)는 바로 앞 화면인 놀이방 목록으로 가요. 홈으로 가는 건 "홈으로" 버튼만 */
function backToGames() { st.hold = false; ui.view = "games"; hush(); render(); window.scrollTo(0, 0); }

document.addEventListener("click", (e) => {
  const el = (e.target as HTMLElement)?.closest?.("[data-act]") as HTMLElement | null;
  if (!el) { const z = (e.target as HTMLElement)?.closest?.("[data-zoom]") as HTMLElement | null; if (z && gm) gm.zoomAt(e as MouseEvent, z); return; }
  if (el.hasAttribute("disabled")) return;
  const f = ACT[el.dataset.act || ""];
  if (!f) return;
  { const a = el.dataset.act || ""; if (!QUIET.has(a)) sfx(BACK_ACT.test(a) ? "back" : SELECT_ACT.has(a) ? "select" : "tap"); }
  try { f(el.dataset.arg || ""); } catch (err) { st.msg = "앗! " + errText(err); if (!st.playing) render(); }
});
// 어른 확인: 답을 쓰고 엔터
document.addEventListener("keydown", (e) => { if ((e.target as HTMLElement)?.id === "aqIn" && e.key === "Enter") parGate(); });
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
// 목소리 고르기
document.addEventListener("change", (e) => {
  const t = e.target as HTMLSelectElement;
  const lang = t?.dataset?.vlang as "ko" | "en" | undefined;
  if (!lang) return;
  setVoiceName(lang, t.value); LS.set("kk-v" + lang, t.value);
  say(lang === "ko" ? "안녕! 이 목소리로 읽어 줄게요." : "Hi! I will read in this voice.", lang === "ko" ? "ko-KR" : "en-US");
});
// 👨‍👩‍👧 부모님 메뉴: 시간 · 놀이 고르기
document.addEventListener("change", (e) => {
  const t = e.target as HTMLSelectElement;
  if (t?.dataset?.par) setPar(t.dataset.par, t.value);
});
// 백업 파일 고르기
document.addEventListener("change", (e) => {
  const t = e.target as HTMLInputElement;
  if (t?.id !== "bakFileIn" || !t.files?.[0]) return;
  t.files[0].text().then(fromFileText).then(askRestore, () => bakMsg("❌ 아이누리 탐험대 백업 파일이 아니에요"));
  t.value = "";
});
// 기록 관리: 이름을 똑같이 써야 버튼이 켜져요
document.addEventListener("input", (e) => {
  const t = e.target as HTMLInputElement;
  if (t?.id !== "acctName") return;
  const b = document.getElementById("acctGo") as HTMLButtonElement | null;
  if (b) b.disabled = !nameOk(t.value, t.dataset.need || "");
});
document.addEventListener("compositionend", (e) => {
  const t = e.target as HTMLInputElement;
  if (t?.dataset?.input === "name") tidyName(t);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.isComposing) return;
  const id = (e.target as HTMLElement)?.id;
  if (id === "cc") ACT.setCode("");
  if (id === "opCode") ACT.opAdd("");
  if (id === "cvPin" || id === "cvName") ACT.cvMake("");
  if (id === "nm") ACT.enter("");
  if (id === "tpin" || id === "tpin2") ACT.tpin("");
});

// 학습방·탐험지도에서 시작한 퀴즈는 끝나면 그 방으로 돌아가요
play.setHome(() => { st.hold = false; if (!["learn", "map", "toys", "place"].includes(ui.view)) ui.view = "home"; render(); });
// 첫 화면이 뜬 뒤 쉬는 틈에 놀이방을 미리 받아 둬요(오프라인 대비)
setTimeout(() => { loadGames().catch(() => {}); }, 4000);
setTimeout(() => { try { preloadVoice(); preloadVoice("st"); preloadVoice("nu"); } catch { /* */ } }, 1500);
installDrag((a, b) => (LZ?.ixState() ? LZ.ixDrop(a, b) : play.ixDrop(a, b)));
installPad(() => LZ?.ixState() ?? play.ixState(), () => (LZ?.ixState() ? LZ.ix("tr:up") : play.ix("tr:up")));

// 화면 시간 알림: 20분마다 “눈 쉬어요” + 하루 공부 한도(60분 → 30분 쉬기)
const REST_MS = 20 * 60 * 1000;
let active = 0, lastTick = Date.now();
setInterval(studyTick, 5000);
const reading = () => { const m = document.getElementById("storym"); return !!m && !(m.classList.contains("atsh") && !document.getElementById("sresume")); }; // 책 고르는 화면은 읽는 중이 아니에요
function studyTick() {
  const now = Date.now();
  const dt = Math.min(now - lastTick, 6000);
  lastTick = now;
  if (isOp(st.me) && !(window as any).__kkTrial) return; // 🛠️ 관리자는 쉬는 시간 없이
  if (!document.hidden && st.me) {
    active += dt;
    if (addStudy(dt, now) === "warn") nuriToast(warnTalk(), !reading());
  }
  if (reading()) return; // 📖 책을 읽는 동안에는 눈 쉬기 · 쉬는 시간 화면을 띄우지 않고, 책을 닫으면 알려요
  const m = studyState(now).mode;
  // 문제를 푸는 중이면 이번 단계는 끝까지 하고, 끝나면 쉬어요
  if (m === "due" && !st.playing && !gameState()) { startBreak(now); showBreak(); return; }
  if (m === "break") { if (!document.getElementById("brk") && !st.playing && !gameState()) showBreak(); return; }
  if (active >= REST_MS && !document.getElementById("brk")) { active = 0; showRest(); }
}
/** 새 공부·놀이를 시작해도 되는지 확인(쉬는 시간이면 쉬는 화면) */
/** 🎤 국어 5단계 말하기 · 📖 영어 5단계 읽기: 동화책 문장을 먼저 읽고 확인하기(문제·점수 없음). 문장 10개를 읽으면 5단계를 습득해요 */
function readAloud(s: "h" | "e" = "h") {
  const nm = s === "e" ? "읽기" : "말하기";
  hush();
  import("./ui/readAloud").then((m) => m.openReadAloud({
    lang: s === "e" ? "en" : "ko", long: hardOn(get(st.me!), s),
    done: () => {
      const p = get(st.me!);
      const g = recordLv(p, s, 5, 100, hardOn(p, s)), out = [...g.lines];
      out.push(...finishAloud(p, s).lines);
      p.ts = Date.now(); saveLocal(); saveMe();
      return { lines: out, stars: g.stars ?? 0, star: g.star };
    },
    // 다 읽고 나가면 홈으로, 중간에 닫으면 단계 고르기로
    onClose: (fin) => { st.hold = false; if (placeAt() >= 0) return openPlace(placeAt(), true); ui.view = fin ? "home" : "learn"; render(); if (!fin) showLevels(s); }
  })).catch(() => { st.msg = "📡 " + nm + "를 불러오지 못했어요. 인터넷을 확인해 주세요"; render(); });
}
function studyGate() {
  const m = studyState().mode;
  if (m === "ok" || m === "warn") return true;
  if (m === "due") startBreak();
  showBreak();
  return false;
}
/** 누리 알림 말풍선(잠깐 보였다 사라져요) */
function nuriToast(text: string, voice = true) {
  document.getElementById("ttoast")?.remove();
  const d = document.createElement("div");
  d.id = "ttoast"; d.className = "ttoast"; d.setAttribute("role", "status");
  d.innerHTML = emojify(`<img class="ntoast" src="${import.meta.env.BASE_URL}art/quest/farm/nuri.webp" alt=""><span>${text}</span>`);
  document.body.appendChild(d);
  if (voice && !st.playing) say(play.plain(text));
  setTimeout(() => d.remove(), 9000);
}
const mmss = (ms: number) => { const t = Math.ceil(ms / 1000), m = Math.floor(t / 60); return `${m}:${String(t % 60).padStart(2, "0")}`; };
/** 54단계: 부모님이 시간을 바꿔서 쉬는 시간이 끝났어요 → 쉬는 화면을 닫고 바로 이어서 */
function breakOver() {
  document.getElementById("brk")?.remove();
  if (!st.playing && !gameState()) render();
}
/** 쉬는 시간 화면: 시간이 다 될 때까지 닫을 수 없어요(설정·부모님 메뉴는 열 수 있어요) */
function showBreak() {
  if (document.getElementById("brk")) return;
  document.getElementById("rest")?.remove();
  const left = breakLeft();
  if (left <= 0) return;
  const d = document.createElement("div");
  d.id = "brk"; d.className = "modal rest brk"; d.setAttribute("role", "dialog");
  d.innerHTML = emojify(`<div class="mbox">
    <div class="brkt"><div class="btea"><img class="ntoast" src="${import.meta.env.BASE_URL}art/quest/farm/nuri.webp" alt=""><div class="tbub">${breakTalk()}</div></div></div>
    <h2>🌙 지금은 쉬는 시간이에요</h2>
    <p>${studyMax()}분 동안 정말 열심히 했어요! 👏<br>쉬는 시간이 끝나면 다시 만나요.</p>
    <div class="brkclock" aria-live="polite">⏳ <b id="brkLeft">${mmss(left)}</b> 남았어요</div>
    <ol class="stretch"><li>💧 물 한 잔 마시기</li><li>🤸 몸 쭉쭉 늘리기</li><li>🌳 창밖 멀리 보기</li><li>📚 책 읽거나 그림 그리기</li></ol>
    <button class="pri big wide" data-act="brkOk" disabled id="brkBtn">😴 쉬는 중이에요</button>
    <button class="ghost brkset" data-act="settings">⚙️ 설정 · 부모님 메뉴</button></div>`);
  document.body.appendChild(d);
  hush();
  if (studyMax() === 60) say("한 시간 동안 열심히 했어요! 이제 쉬는 시간이에요. 물도 마시고 몸도 움직여 봐요!");
  else say("이제 쉬는 시간이에요. 물도 마시고 몸도 움직여 봐요!"); // 부모님이 정한 시간이 한 시간이 아니면 시간은 말하지 않아요
  const iv = setInterval(() => {
    const b = document.getElementById("brkBtn"), t = document.getElementById("brkLeft");
    if (!b) return clearInterval(iv);
    const l = breakLeft();
    if (l > 0) { if (t) t.textContent = mmss(l); return; }
    clearInterval(iv);
    if (t) t.textContent = "0:00";
    b.removeAttribute("disabled"); b.innerHTML = "다 쉬었어요! 다시 시작 ▶";
  }, 1000);
}
function showRest(sec = 20) {
  if (document.getElementById("rest")) return;
  const d = document.createElement("div");
  d.id = "rest"; d.className = "modal rest"; d.setAttribute("role", "dialog");
  // 누리 둘레의 고리가 줄어들고, 할 일 세 칸이 차례로 켜져요
  const DO = [["🌳", "먼 곳 보기"], ["🙆", "기지개 켜기"], ["😌", "눈 감고 후~"]];
  d.innerHTML = emojify(`<div class="mbox"><div class="rring" style="--s:${sec}s"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="on" cx="60" cy="60" r="54" pathLength="100"/></svg><img src="${import.meta.env.BASE_URL}art/quest/farm/nuri.webp" alt=""></div>
    <h2>잠깐, 눈을 쉬어요</h2>
    <ol class="rdo">${DO.map(([e, t], k) => `<li${k ? "" : ' class="on"'}><span>${e}</span>${t}</li>`).join("")}</ol>
    <button class="pri big wide" data-act="restOk" disabled id="restBtn"><span id="restSec">${sec}</span>초 남았어요</button></div>`);
  document.body.appendChild(d);
  hush();
  say("눈이 쉬어야 할 시간이에요. 먼 곳을 보고 기지개를 쭉 켜 봐요!");
  let n = sec;
  const iv = setInterval(() => {
    n--;
    const b = document.getElementById("restBtn"), t = document.getElementById("restSec");
    if (!b) return clearInterval(iv);
    const step = n > 0 ? Math.min(2, Math.floor((1 - n / sec) * 3)) : 3;
    d.querySelectorAll(".rdo li").forEach((l, k) => { l.classList.toggle("on", k === step); l.classList.toggle("ok", k < step); });
    if (n > 0) { if (t) t.textContent = String(n); return; }
    clearInterval(iv);
    b.removeAttribute("disabled"); b.innerHTML = "다 쉬었어요!";
  }, 1000);
}

fullOnTap(); // 휴대폰 위아래 막대를 숨겨 꽉 차게
startAwake(); // 만지지 않아도 화면이 꺼지지 않게
// 태블릿(아이패드 사파리)은 확대 막기 설정을 무시해서 손가락 확대 동작을 직접 막아요
for (const ev of ["gesturestart", "gesturechange", "gestureend"]) document.addEventListener(ev, (e) => e.preventDefault(), { passive: false } as AddEventListenerOptions);

// 시작
initSound();
setOnTalk(duck);
// 아이폰·아이패드: 처음 누를 때 녹음 오디오를 열어 둬야 이어 읽기가 막히지 않아요
for (const ev of ["pointerdown", "touchend", "click"]) window.addEventListener(ev, unlockVoice, { capture: true, passive: true });
setSpeed(Number(LS.get("kk-vs") ?? 1));
setTone(Number(LS.get("kk-vt") ?? 0));
setVoiceName("ko", LS.get("kk-vko") || ""); setVoiceName("en", LS.get("kk-ven") || "");
// 목소리 목록은 늦게 올 수 있어요: 선생님 화면이면 다시 그려요
try { (window as any).speechSynthesis?.addEventListener?.("voiceschanged", () => { if (ui.view === "admin" && !st.playing) render(); }); } catch { /* */ }
initInstall(() => { if (!st.playing) render(); });
loadLocal();
if (location.hash === "#teacher") ui.view = "tlock";
// 📱 내 기기 관리자: 바로 관리자 모드로 시작해요(이어하기 코드로 연 때는 빼고)
else if (device() && !paused() && !location.hash.startsWith("#r=")) { opWipe(); st.P[OP_ID] = opPlayer(device()!.g); st.me = OP_ID; }
applyLite();
render();
tapStart(); // 저장된 친구를 불러온 다음이라야 들어와 있는지 알 수 있어요
// 👨‍👩‍👧 처음 켰을 때 부모님 확인(자동 테스트에서는 kk-cf 가 있을 때만)
if (!LS.get("kk-ok") && (!navigator.webdriver || LS.get("kk-cf"))) {
  const m = document.createElement("div");
  m.id = "consm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "부모님 확인");
  m.innerHTML = emojify(consentBox());
  document.body.appendChild(m);
}
// 📥 QR·링크로 받은 이어하기 코드
if (location.hash.startsWith("#r=")) fromText(location.hash).then(askRestore, () => { st.msg = "❌ 이어하기 코드가 맞지 않아요"; render(); });
if (studyState().mode === "break" && !isOp(st.me)) showBreak();
if (serverMode() && st.code) loadAll().then(refresh);
setInterval(() => {
  if (st.playing || !serverMode() || !st.code) return;
  // 입력 중일 때는 화면을 다시 그리지 않아요
  loadAll().then(() => { if (!st.playing && document.activeElement?.tagName !== "INPUT") render(); });
}, REFRESH_MS);

// 테스트·디버그용
(window as any).__kk = {
  /** 장소 길 열기 */
  place: (i: number) => openPlace(i, true),
  /** 지도 진행을 마음대로(화면 확인용) */
  rg: (v: string) => { const p = get(st.me!); setSteps(p, [...v].map(Number)); render(); },
  quest: () => qm?.questState() ?? null, lesson: () => LZ?.stageNow() ?? null,
  install: { platform }, parent: { pass: () => { parUntil = Date.now() + PAR_MS; }, q: () => ({ ...gateQ }) }, missions: { today: (t: number) => todayMission(t).id }, st, render, play, saveLocal, sound: soundState, rest: (sec?: number) => showRest(sec), study: { set: setStudy, clear: clearStudy, state: studyState, tick: studyTick, eyes: () => { active = REST_MS; }, brk: () => { startBreak(); showBreak(); } }, games: { startGame: (k: GameKind) => gm?.startGame(k), gameState, maze: () => gm?.mazeState(), arc: () => gm?.arcState(), sketches: () => gm?.sketches() ?? [], load: () => loadGames().then(() => true) }, streakOf, seasonOf, art: { av, ITEMS, BASE, SETS, IT, applyItem, pet, scene, stageHtml },
  /** 테마 문제를 화면에 띄워요(디자인 확인용) */
  demoTheme(k: string, t?: string) {
    const S = play.currentStage();
    if (!S) return false;
    play.cancelAdvance();
    for (let i = 0; i < 3000; i++) { const raw = themeQ(k, 3); if (!t || raw.t === t) { S.q = finish(raw.s, raw); S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; S.hq = false; S.hid = new Set(); S.ix = newIx(); play.draw(); return true; } }
    return false;
  },
  /** 특정 유형의 문제를 화면에 띄워요(디자인 확인용) */
  demo(s: Subj, d: number, t: string) {
    const S = play.currentStage();
    if (!S) return false;
    play.cancelAdvance();
    for (let i = 0; i < 3000; i++) { const raw = GEN[s](d); if (raw.t === t) { S.q = finish(s, raw); S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; S.hq = false; S.hid = new Set(); S.ix = newIx(); play.draw(); return true; } }
    return false;
  },
  /** 지금 문제에 나오는 친구 이름(반마다 달라요) */
  friends: () => [...FRIENDS],
  /** 친구·캐릭터 문제 띄우기: t = 유형(예: "k:dname") */
  demoFun(s: Subj, d: number, t: string) {
    const S = play.currentStage();
    if (!S) return false;
    play.cancelAdvance();
    const row = FUN[s].find((r) => r.t === t);
    const raw = row && row.g(d);
    if (!raw) return false;
    S.q = finish(s, { ...raw, t }); S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; S.hq = false; S.hid = new Set(); S.ix = newIx(); play.draw();
    return true;
  },
  /** 학습지형 문제 띄우기: t = 유형(예: "h:pw") 또는 형식(예: "match") */
  demoIx(s: Subj, d: number, t: string) {
    const S = play.currentStage();
    if (!S) return false;
    play.cancelAdvance();
    for (let i = 0; i < 500; i++) {
      const raw = genIx(s, d);
      if (raw && (raw.t === t || raw.f === t)) { S.q = finish(s, raw); S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; S.hq = false; S.hid = new Set(); S.ix = newIx(); play.draw(); return true; }
    }
    return false;
  },
  /** 과목별 연습 단계 문제 띄우기: t = 유형(예: "lv:mtens"), g = 따라 쓰기 글자 조건(정규식) */
  micOn: () => micOn(),
  /** 아무 문제나 하나(가로 화면 배치 점검용) */
  any(s: LvSubj, lv: number, hard = false) { let t = ""; for (let i = 0; i < 9 && !t; i++) t = genLevel(s, lv, -1, hard).t; return (window as any).__kk.demoLv(s, lv, t, "", hard); },
  demoLv(s: LvSubj, lv: number, t: string, g = "", hard = false) {
    const S = play.currentStage();
    if (!S) return false;
    play.cancelAdvance();
    for (let i = 0; i < 3000; i++) {
      const raw = genLevel(s, lv, -1, hard);
      if (raw.t === t && (!g || new RegExp(g).test(raw.x?.g || ""))) { S.q = finish(s, raw); if (S.lv) S.lv = lv; S.w = 0; S.bad = new Set(); S.ok = -1; S.lock = false; S.fb = ""; S.hq = false; S.hid = new Set(); S.ix = newIx(); play.draw(); return true; }
    }
    return false;
  },
  GENX,
  glyph: (g: string) => glyphOf(g)
};
