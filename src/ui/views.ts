import { isWide } from "../wide";
import { FR, friendImg } from "../data/friends";
import { REG_SCENE } from "../data/placeArt";
import { learned } from "../game/lessonLog";
import { questOf } from "../data/quests";
import { teacherPic } from "../art/teacher";
import { esc, N } from "../core/util";
import { PW_PICS, hasPw } from "../game/pw";
import { micPref, micSupported } from "../core/listen";
import { litePref } from "./fx";
import { av } from "../art/avatar";
import { ico } from "../art/icons";
import { BASE, BASICS, basicOf, isBasic, CATS, IT, ITEMS, PAL, SET_TAB, SETS, TIER_NAME, tierOf, wornSets, inShop, seasonOf, SEASON_INFO, type Look } from "../data/items";
import { pet, scene } from "../art/extras";
import { REG, MAP_TOTAL, SUBJ_INFO, TEACHERS, CHAPTERS, GROUPS, isCastle } from "../data/regions";
import { chDone, chOpen, lockReason, nextReg, regOpen, steps } from "../game/map";
import { THEMES } from "../quiz/themes";
import { installBtn, installSnd } from "./install";
import { GAMES } from "./gameList";
import { COND_ORDER, boxOpen, claimable, condAt, condGo, condIcon, condMet, condSay, condTag, giftCond, itemCond, itemOpen } from "../game/unlock";
import { GIFT_KIND, GIFT_PATH } from "../game/rewards";
import { newStickers, stickerBook } from "./stickerBook";
import { TOYS, toysOf } from "../game/toybox";
import { todayMission, REWARD_GUIDE } from "../game/missions";
import { ACTIVITY, BADGE, DAILY } from "../game/rewards";
import { st, get, players, serverMode, isBaseClass, isBlueClass, isPreview, LS } from "../store";
import { nuriArt, nuriNext, nuriStage, NURI_STEPS, NURI_TREATS, treatsGot, treatReady } from "../game/nuri";
import { loadCare, mood, wish, restHours, ILL_TXT, MEAL, SNACK, LOVE_GOAL, type Ill } from "../game/care";
import { accuracy, lookOf, lookWith, missionState, owns, rankScore, tryCount, type Player } from "../game/player";
import { THUMB_VB } from "../art/avatar";
import { isKo, isPu, shopPicUrl } from "../art/shopPics";
import { soundPref } from "../core/sound";
import { getSpeed, SPEEDS, TONES, getTone, getVoiceName, voiceList, inAppBrowser, ttsNotice } from "../core/speech";
import { GOAL, gallery, reviewCount, streakOf, prevDay, playLeft, stampSlots, STAMP_GIFTS, type Stamp } from "../game/extras";
import { STK, STK_BY, STK_GROUP, stkPic, tierOf as sTier, TIER_NAME as S_TN, TIER_RATE } from "../data/stickers";
import { FMTS } from "../game/player";
import { FMT_ICON, FMT_NAME } from "../quiz/interactive";
import { today, weekId } from "../core/util";
import { josa } from "../core/hangul";
import { studyState } from "../game/study";
import { buildReport, MIN_SUBJ, reportTiles } from "../game/report";
import { teacherOpen, hasLocalPin } from "../game/teacherLock";
import { breakMin, studyMax, STUDY_OPTS, BREAK_OPTS, PLAY_OPTS, REFILL_OPTS, parentSet, UNL, boxMode, unlimitedStudy, unlimitedPlay, playMax } from "../game/parent";
import type { Fmt } from "../quiz/types";
import { SET_POWER, powersOf, buyable, newGames, gamesOpenCount, pracStamps, PRAC_GOAL, PRAC_PASS, readCount } from "../game/hub";
import { bookCard } from "./bookAdmin";
import { device } from "../game/device";
import { booksOf } from "../game/books";
import { LV_ALL, LV_INFO, type LvSubj } from "../quiz/levels";
import { starRow } from "./result";
import { hardOn, hardStk, HARD_STK, HARD_REWARD, hasHard, gradeOf, lvOf, masteredCount, LV_PASS, LV_STK, starsOf } from "../game/levels";

export type PwState = { id: string; n: string; g: "" | "m" | "f"; mode: "set" | "again" | "check"; picks: number[]; first: number[]; tries: number; msg: string; busy: boolean; late: boolean };
export const ui = { /** 가로 홈의 작은 창 */ hp: "" as "" | "nuri" | "day", pw: null as PwState | null, pwSkip: false, mapCh: -1, lastReg: -1, view: "home", lt: "s" as "s" | "t", cat: 0, pv: null as string | null, /** 상점에서 함께 써 보는 것들(모자 + 안경 + 핀…) */ tr: [] as string[], pvs: null as string | null, ln: "", lg: "" as "" | "m" | "f", stamp: null as Stamp | null, cv: "" as "" | "make" | "made", cvMsg: "", made: null as { code: string; name: string } | null };

/** 선생님 얼굴 액자: 소미 선생님(민트·단발), 향경 선생님(라벤더·웨이브) */
export const teaAv = (t: number, size = 52) => teacherPic(t, size);

/** 제목 글자를 한 자씩 통통 튀게(테두리는 뒤쪽 글자가 앞 글자를 덮지 않게 따로 그려요) */
const bounce = (t: string) => [...t].map((c) => `<i data-c="${c}">${c}</i>`).join("");

export function header(gear = false, slim = false) {
  const notes: string[] = [];
  if (st.me === "__op") notes.push((window as any).__kkTrial
    ? `<div class="note opbar">🎁 5분 체험 중 · 모든 게 열려 있어요 <button class="ghost" data-act="trialStop">체험 끝내기</button></div>`
    : `<div class="note opbar opon"><b>🛠️ 관리자</b><span class="opbt">${serverMode() ? `<button class="ghost opcls" data-act="opCls">🏫 반 바꾸기</button>` : ""}<button class="ghost" data-act="opExit">나가기</button></span></div>`);
  if (st.msg) notes.push(`<div class="note">${esc(st.msg)}</div>`);
  if (serverMode() && st.net) notes.push(`<div class="note warn">${esc(st.net)}</div>`);
  // 홈(slim)에서는 캐릭터·모험 카드가 한 화면에 들어오게 반 이름·기기 안내를 제목 줄 안에 작게 넣어요
  if (!serverMode() && !slim) notes.push(`<div class="note soft">📱 이 기기에만 저장돼요</div>`);
  const cn = serverMode() && st.code && st.cls ? `🏫 ${esc(st.cls)}` : "";
  const cls = cn && !slim ? `<div class="clsname">${cn}</div>` : "";
  const tag = slim ? `<small class="ttag${cn ? " clsname" : ""}">${cn || "📱 이 기기에 저장"}</small>` : "";
  return `<header class="title${slim ? " slim" : ""}" data-act="titleTap"><span class="t1">${bounce("아이누리")}</span><span class="t2">${bounce("탐험대")}</span>${tag}<span class="spark s1">✦</span><span class="spark s2">✦</span></header>${cls}${notes.join("")}`;
}

export const OPEN_CODE = "together";
/** 반 고르기 화면(74단계): 첫 화면과 같은 저녁 하늘 위에 꼭 필요한 것만 가운데에 두어요 */
const cvWrap = (body: string) => {
  const note = [st.msg, serverMode() && st.net].filter(Boolean).map((x) => `<div class="note">${esc(String(x))}</div>`).join("");
  return `<div class="cvpage"><picture class="cvbg" aria-hidden="true"><source media="(min-aspect-ratio: 1/1)" srcset="art/start/st-wide.webp"><img src="art/start/st-tall.webp" alt="" draggable="false"></picture>
    <header class="cvlogo" data-act="titleTap"><span>아이누리</span> <span class="t2">탐험대</span></header>${note}<div class="cvcard">${body}</div></div>`;
};
export function codeView() {
  const msg = ui.cvMsg ? `<p class="cvmsg" role="status">${esc(ui.cvMsg)}</p>` : "";
  if (ui.cv === "made" && ui.made) return cvWrap(`<h2>${esc(ui.made.name)}이 생겼어요!</h2>
    <button class="cvcode" data-act="cvCopy" aria-label="학급 코드 복사하기"><b id="cvCode">${esc(ui.made.code)}</b><small>눌러서 복사하기</small></button>
    <p class="cvhint">친구들에게 이 코드를 알려 주세요</p>
    <button class="cvmain" data-act="cvJoin">우리 반으로 들어가기</button>`);
  if (ui.cv === "make") return cvWrap(`<h2>새 반 만들기</h2>
    <label class="cvl">반 이름<input id="cvName" class="inp" maxlength="12" autocomplete="off" placeholder="예: 햇살반"></label>
    <label class="cvl">관리자 비밀번호<input id="cvPin" class="inp" maxlength="8" inputmode="numeric" type="password" autocomplete="new-password" placeholder="숫자 4~8자리"></label>
    ${msg}
    <button class="cvmain" data-act="cvMake">반 만들기</button>
    <button class="cvlink" data-act="cvBack">돌아가기</button>`);
  return cvWrap(`<h2>어느 반에서 놀까요?</h2>
    <button class="cvopen" data-act="cvOpen"><img src="art/start/st-nuri.webp" alt="" draggable="false"><span><b>모두의반</b><small>누구나 바로 시작</small></span><i class="cvgo" aria-hidden="true"></i></button>
    <div class="cvrow"><input id="cc" class="inp" autocomplete="off" autocapitalize="off" inputmode="text" maxlength="30" placeholder="우리 반 코드" aria-label="우리 반 코드"><button data-act="setCode">들어가기</button></div>
    ${msg}
    <button class="cvlink" data-act="cvNew">새 반 만들기</button>${device() ? `<button class="cvlink" data-act="opCls">🛠️ 관리자 · 반 목록</button>` : ""}`);
}

/** 🛡️ 개인정보 처리 안내(부모님용) */
export function privacyBox(foot: string) {
  return `<div class="mbox acct privm">
    <h2>🛡️ 개인정보 처리 안내</h2>
    <ul class="privl">
      <li><b>모으는 정보</b> 아이가 입력한 <b>별명</b>, 고른 성별(캐릭터 모양), 학습 기록(정답률·점수·진행 단계·읽은 책), 꾸미기·스티커·그림, 🔑 그림 비밀번호의 확인 값. 실명·생년월일·연락처·사진·위치는 묻지 않아요.</li>
      <li><b>저장 위치</b> 기본은 <b>이 기기(브라우저)</b>에만 저장돼요. 학급 코드로 들어오면 같은 반 기록을 모아 보도록 <b>반 관리자가 운영하는 구글 시트</b>에도 저장돼요.</li>
      <li><b>쓰는 곳</b> 이어서 공부하기, 부모님 성장 리포트, 같은 반 친구 목록·우수상에만 써요. 광고·외부 판매·추적 도구는 쓰지 않아요.</li>
      <li><b>음성</b> 🎤 말하기 문제는 브라우저의 음성 인식을 써요(브라우저에 따라 음성 인식 회사의 서버를 거칠 수 있어요). 이 앱은 녹음 파일을 저장하지 않아요. 원하지 않으면 ⚙️ 설정에서 끌 수 있어요.</li>
      <li><b>지우기</b> 👨‍👩‍👧 부모님 메뉴 → 더 보기 → 🗑️ 캐릭터 지우기로 언제든 지울 수 있어요(학급 기록 포함). 브라우저 데이터를 지워도 이 기기 기록은 사라져요.</li>
      <li><b>보관 기간</b> 직접 지울 때까지예요. 학급 기록은 관리자가 학기가 끝나면 정리할 수 있어요.</li>
      <li><b>만 14세 미만</b> 아이의 이용은 보호자가 확인하고 함께 정해 주세요.</li>
    </ul>
    ${foot}</div>`;
}

/** 처음 켰을 때 부모님 확인(한 번만) */
export function consentBox() {
  return `<div class="mbox acct consm">
    <h2>👨‍👩‍👧 부모님, 먼저 확인해 주세요</h2>
    <p>아이누리 탐험대는 5~7세 아이를 위한 학습 놀이예요.</p>
    <ul class="privl short">
      <li>✏️ 이름 칸에는 <b>실명 대신 별명</b>을 써도 좋아요.</li>
      <li>💾 기록은 이 기기에 저장돼요(학급 코드를 쓰면 반 관리자 시트에도).</li>
      <li>⏱️ 공부·쉬는 시간과 놀이 횟수는 부모님 메뉴에서 정해요.</li>
      <li>🚫 광고와 결제가 없어요.</li>
    </ul>
    <button class="ghost wide" data-act="privShow">🛡️ 개인정보 처리 안내 자세히 보기</button>
    <button class="pri big wide" data-act="consentOk">✅ 확인했어요, 시작할게요</button></div>`;
}

export function entryView() {
  const gb = (g: "m" | "f", t: string) => `<button class="gsel ${ui.lg === g ? "on" : ""}" data-act="gender" data-arg="${g}" aria-pressed="${ui.lg === g}">${av(BASE[g], { size: 110, bg: true })}<span>${t}</span></button>`;
  return `${header()}<div class="card center">
    <p class="lead">🌟 이름을 써 주세요</p>
    <input id="nm" class="inp" value="${esc(ui.ln)}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="내 이름 (8글자까지)" data-input="name">
    <p class="tiny nmtip">✏️ <b>별명</b>도 좋아요</p>
    <p class="sub">나는 어떤 친구일까요?</p>
    <div class="grid2">${gb("m", "남자 친구")}${gb("f", "여자 친구")}</div>
    <button class="pri big wide" data-act="enter">🚪 입장하기</button>
    <p class="tiny">${serverMode() ? "☁️ 같은 이름 + 🔑 그림 비밀번호면<br>어느 기기에서나 기록이 이어져요" : "같은 이름 + 🔑 그림 비밀번호면 기록이 이어져요"}</p>
  </div>${serverMode() && st.code ? `<button class="ghost wide backcls" data-act="chgClass">🏫 학급 코드 다시 입력하기</button>` : ""}${device() ? `<button class="ghost wide" data-act="opBack">🛠️ 관리자로 들어가기</button>` : ""}${installBtn("ghost wide")}`;
}

/** 🔑 그림 비밀번호 화면(처음 정하기 · 한 번 더 · 확인) */
export function pwView(w: PwState) {
  const lead = w.mode === "set" ? "그림 <b>3개</b>를 차례대로 골라요.<br>꼭 기억해요!"
    : w.mode === "again" ? "한 번 더! <b>똑같은 그림</b>을 <b>같은 순서</b>로 골라요"
    : "내가 정한 그림 3개를 차례대로 눌러요";
  const slot = (i: number) => { const k = w.picks[i]; return `<span class="pwslot ${k !== undefined ? "on" : ""}">${k === undefined ? "" : w.mode === "check" ? "⭐" : PW_PICS[k]}</span>`; };
  return `${header()}<div class="card center pwv" id="pwv" data-mode="${w.mode}">
    <div class="pwic">🔑</div>
    <h2>${esc(josa(w.n, "의/의"))} 그림 비밀번호</h2>
    <p class="lead">${lead}</p>
    <div class="pwslots">${[0, 1, 2].map(slot).join("")}</div>
    ${w.msg ? `<p class="pwmsg">${esc(w.msg)}</p>` : ""}
    <div class="pwgrid">${PW_PICS.map((e, i) => `<button class="pwpic" data-act="pwPick" data-arg="${i}" ${w.busy ? "disabled" : ""} aria-label="그림 ${i + 1}">${e}</button>`).join("")}</div>
    <div class="grid2"><button class="ghost" data-act="pwUndo" ${w.picks.length && !w.busy ? "" : "disabled"}>⬅️ 하나 지우기</button>${w.late ? `<button class="ghost" data-act="pwSkip">다음에 할게요</button>` : `<button class="ghost" data-act="pwBack">🔙 다른 이름</button>`}</div>
    <p class="tiny">🔒 내 기록을 지켜 줘요. 이 기기에선 다음부터 안 물어요.<br>잊어버리면 부모님께 말해요.</p>
  </div>`;
}

export function tabs() {
  // 아래쪽 탭: 홈 · 탐험지도 · 상점 · 스티커북 · 친구 (선생님 탭은 비밀번호로 연 기기에서만)
  const p = st.me && st.P[st.me] ? get(st.me) : null;
  // 빨간 알림 숫자: 지금 살 수 있는 꾸미기 + 받을 수 있는 도전 선물 수
  const nb = p ? buyable(p) + claimable(p).length : 0;
  // 탐험지도는 홈의 🚀 모험 카드(🗺️ 지도 버튼)에서 열어요. ⚙️ 설정은 맨 오른쪽
  const T: [string, string, string, number, string][] = [["home", "🏠", "홈", 0, "#ffd6e8"], ["shop", "🛍️", "상점", nb, "#fff1b8"], ["book", "🌟", "스티커북", st.me ? newStickers(get(st.me)) : 0, "#ece0ff"], ["board", "🤝", "친구", 0, "#d6f7e9"], ...(teacherOpen() ? [["admin", "📋", "관리자", 0, "#ffe2cc"] as [string, string, string, number, string]] : [])];
  const cur = ["learn", "map", "toys", "place"].includes(ui.view) ? "home" : ui.view;
  return `<nav class="tabs btabs">${T.map((t) => `<button class="${cur === t[0] ? "on" : ""}" data-act="tab" data-arg="${t[0]}"><span class="ti" style="--c:${t[4]}">${t[1]}</span><span class="tl">${t[2]}</span>${t[3] && ui.view !== t[0] ? `<i class="tbadge">${t[3] > 9 ? "9+" : t[3]}</i>` : ""}</button>`).join("")}<button class="tset" data-act="settings" aria-label="설정"><span class="ti" style="--c:#e8ecf3">⚙️</span><span class="tl">설정</span></button></nav>`;
}

function chips(p: Player) {
  return `<div class="chips"><span>${ico("xp", 22)} ${N(p.xp)} XP</span><span>${ico("star", 22)} ${N(p.stars)}</span><span>${ico("coin", 22)} ${N(p.pt)}P</span></div>`;
}

/** 🔇 읽어 주기가 안 되는 브라우저 안내(앱 안 브라우저 · 음성 없음) */
export function ttsWarn() {
  const ts = ttsNotice(), ia = ts === "ok" && navigator.webdriver ? "" : inAppBrowser();
  if (!ia && (ts === "ok" || ts === "wait")) return "";
  const url = location.origin + location.pathname;
  const open = ia === "kakao" ? `<a class="pri ttsgo" href="kakaotalk://web/openExternal?url=${encodeURIComponent(url)}">🌐 기본 브라우저로 열기</a>` : `<button class="pri ttsgo" data-act="copyUrl">📋 주소 복사하기</button>`;
  return `<div class="ttswarn" role="note"><b>🔇 이 화면에서는 읽어 주기 소리가 안 나올 수 있어요</b><small>${ia ? "카카오톡·네이버 같은 앱 안에서 열었어요." : "이 브라우저에 읽어 주는 목소리가 없어요."} 크롬(안드로이드)·사파리(아이폰)에서 열면 문제를 소리로 들을 수 있어요.${ts === "none" ? " 그동안 듣기 문제는 빼고 낼게요." : ""}</small>${open}</div>`;
}

export function homeView() {
  const p = get(st.me!);
  const ms = missionState(p);
  const a = steps(p), nx = nextReg(a, ui.lastReg), all = nx < 0, boss = !all && a[nx] === 3;
  const tcol = [["#fff3f8", "#ffb3d1", "#ff4f93"], ["#f1fbff", "#9fd8ff", "#3d8be0"], ["#f4fff6", "#9fe3b8", "#2f9e64"]];
  const done = TEACHERS.filter((t) => ms[t.key]).length;
  // 글을 못 읽어도 괜찮게: 짧은 그림 글 + 선생님 얼굴을 누르면 소리로 읽어 줘요
  const mission = TEACHERS.map((t, i) => {
    const ok = ms[t.key];
    const m = todayMission(i), c = tcol[i % tcol.length];
    return `<div class="npc ${ok ? "ok" : ""}" style="--b:${c[0]};--o:${c[1]};--t:${c[2]}"><button class="npcav" data-act="mread" data-arg="${i}" aria-label="${t.n} 미션 듣기">${teaAv(i, 54)}<i class="mspk">🔊</i></button><div class="bubble"><span class="mtext">${m.kid}</span><small class="mwho">${t.n}</small></div>${ok ? '<span class="check">✅</span>' : `<button class="mgo" data-act="mgo" data-arg="${i}">하기 ▶</button>`}</div>`;
  }).join("");
  if (isWide()) return wideHome(p, a, nx, all, boss, mission, TEACHERS.length - done);
  return `${ttsWarn()}<section class="hero">
      <div class="sndbar">
        ${installSnd()}
      </div>
      <div class="stagewrap">
        <div class="sbub" id="sbub" aria-live="polite">안녕?</div>
        ${stageHtml(lookOf(p), wornSets(p.eq).length > 0, 170, "stage alive", `data-act="poke" role="button" aria-label="${esc(p.n)} 캐릭터와 놀기"`, esc(p.n) + " 캐릭터")}
      </div>
      <div class="ribbon"><span>${esc(p.n)}</span></div>
    </section>
    ${goCard(p, a, nx, all, boss)}
    ${rooms(p)}
    <div class="mybag">${chips(p)}</div>
    ${nuriCard(p)}
    ${todayCard(p)}
    <div class="card tmiss"><h2>📝 선생님 미션 <small>${"⭐".repeat(done)}${"☆".repeat(TEACHERS.length - done)}</small></h2>${mission}<p class="mgift">🎁 성공하면 <span>🎟️</span><span>💡</span>${ms.tj ? "<span>🎉</span>" : "<span>👗</span>"}</p></div>`;
}

/**
 * 🖥️ 가로 홈: 넘기지 않아도 한 화면에 다 보여요. 왼쪽은 큰 내 캐릭터, 오른쪽은 큰 그림 단추 네 개(모험 · 학습방 · 놀이방 · 책방)
 * 누리 돌보기와 오늘 할 일(출석 · 목표 · 미션)은 위의 동그란 단추를 누르면 큰 창으로 열려요
 */
function wideHome(p: Player, a: number[], nx: number, all: boolean, boss: boolean, mission: string, left: number) {
  const R0 = all ? null : REG[nx], ch = R0 ? R0.ch : CHAPTERS.length - 1, sg = nuriStage(N(p.nu)), cs = loadCare(p.id), md = mood(cs), egg = sg <= 1;
  const stars = R0 ? [0, 1, 2, 3].map((k) => `<i class="${k < a[nx] ? "on" : ""}">${k === 3 ? "👑" : "⭐"}</i>`).join("") : "🏆";
  const call = cs.ill || cs.f < 30 || (!egg && (cs.poo > 0 || cs.c < 30)) || treatReady(p) >= 0;
  const boxOn = boxOpen(p), ng = boxOn ? newGames(p) : 0;
  const room = (k: string, act: string, img: string, who: string, ic: string, t: string, more = "", off = false) =>
    `<button class="wroom ${k}${off ? " off" : ""}" ${act}><img class="wbg" src="art/${img}.webp" alt="" draggable="false">${who ? `<img class="wwho" src="art/${who}.webp" alt="" draggable="false">` : ""}<b><span>${ic}</span>${t}</b>${more}</button>`;
  return `${ttsWarn()}<div class="whome rooms">
    <section class="hero">
      <div class="wtop"><div class="wname">${esc(p.n)}</div>${chips(p)}</div>
      <div class="sndbar">${installSnd()}</div>
      <div class="stagewrap"><div class="sbub" id="sbub" aria-live="polite">안녕?</div>
        ${stageHtml(lookOf(p), wornSets(p.eq).length > 0, 330, "stage alive", `data-act="poke" role="button" aria-label="${esc(p.n)} 캐릭터와 놀기"`, esc(p.n) + " 캐릭터")}
      </div>
      <div class="wquick">
        <button class="wq nq" data-act="hp" data-arg="nuri" aria-label="누리 돌보기"><span>${nuriArt(sg, 78, md)}</span><b>누리</b>${call ? '<i class="tbadge">!</i>' : ""}</button>
        <button class="wq dq" data-act="hp" data-arg="day" aria-label="오늘 할 일"><span>🍭</span><b>오늘</b>${left ? `<i class="tbadge">${left}</i>` : ""}</button>
      </div>
    </section>
    <button class="wgo gcta ${boss ? "boss" : ""}" data-act="tab" data-arg="map"><img class="wbg" src="art/islands/is-${ch + 1}.webp?v=3" alt="" draggable="false"><img class="wnuri" src="art/start/st-nuri.webp" alt="" draggable="false"><span class="wfour" aria-hidden="true">${friendImg(FR.big, 168)}${friendImg(FR.little, 168)}${friendImg(FR.puWave, 168)}${friendImg(FR.apple, 168)}</span>
      <span class="wgt"><small>${R0 ? R0.name : "다 깼어요!"} <em>${stars}</em></small><b>${boss ? "보스 도전!" : "모험 출발!"}</b></span><span class="wplay" aria-hidden="true"><svg viewBox="0 0 24 24" width="54" height="54"><path d="M7 4.6v14.8c0 1 1.1 1.6 2 1.1l12-7.4c.8-.5.8-1.7 0-2.2L9 3.500c-.9-.5-2 .1-2 1.100z" fill="#fff"/></svg></span></button>
    ${room("w1", 'data-act="tab" data-arg="learn"', "scenes/sc-g_class", "chars/ch-chaebin", "✏️", "학습방")}
    ${room("w2", 'data-act="games"', "scenes/sc-hb-toyroom", "chars/ch-pu-dancer", "🎮", "놀이방", boxOn ? (ng ? '<span class="nb">NEW!</span>' : "") : '<span class="wlk">🔒</span>', !boxOn)}
    ${room("w3", 'data-act="stories"', "scenes/sc-hb-library", "chars/ch-p-apple", "📖", "책방")}
  </div>${ui.hp ? `<div class="modal wpanel" role="dialog"><div class="mbox wpbox ${ui.hp}"><button class="wpx" data-act="hp" data-arg="" aria-label="닫기">✕</button>${ui.hp === "nuri" ? nuriCard(p) : `${todayCard(p)}<div class="card tmiss"><h2>📝 선생님 미션</h2>${mission}</div>`}</div></div>` : ""}`;
}

/** 🚀 오늘의 모험(탐험 이어하기): 홈에서 가장 크게 보여요 */
const BURST = `<svg class="burst" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2l7 20 19-11-6 21 21 2-17 13 17 13-21 2 6 21-19-11-7 20-7-20-19 11 6-21-21-2 17-13-17-13 21-2-6-21 19 11z" fill="#fff" opacity=".55"/></svg>`;
function goCard(p: Player, a: number[], nx: number, all: boolean, boss: boolean) {
  const R0 = all ? null : REG[nx];
  const icon = (g: { icon: string }) => (g.icon.length > 2 && /^[a-z]+$/.test(g.icon) ? ico(g.icon, 18) : g.icon);
  const stars = R0 ? [0, 1, 2, 3].map((k) => `<i class="${k < a[nx] ? "on" : ""}${k === 3 ? " b" : ""}">${k === 3 ? "👑" : "⭐"}</i>`).join("") : "";
  const bub = all ? "다 깼어요! 최고!" : boss ? "보스 등장!" : "출발~!";
  const t = all ? "또 모험 GO! GO!" : boss ? "보스 도전 GO! GO!" : "오늘의 모험 GO! GO!";
  const where = all ? "🏆 🏆 🏆" : `<span class="gwh">${icon(R0!)} ${R0!.name}</span><span class="gst">${stars}</span>`;
  // 출발하기 → 탐험 지도(지도에서 다음 곳이 반짝여요)
  return `<div class="gocard ${boss ? "boss" : ""}">${BURST}
    <div class="grow"><span class="grk" aria-hidden="true">${boss ? "🐉" : "🚀"}</span><div class="gtx"><span class="gbub">${bub}</span><div class="gt">${t}</div><div class="gwhere">${where}</div></div></div>
    <button class="gcta" data-act="tab" data-arg="map">${boss ? "⚔️" : "🚀"} 출발하기!</button>
  </div>`;
}

/** 학습방 · 놀이방 · 이야기 책방(푸언니 · 파랑새반 · 명작 · 전래동화 방을 모두 담는 이름) */
function rooms(p: Player) {
  const pg = N(p.pg), boxOn = boxOpen(p), ng = boxOn ? newGames(p) : 0, rd = readCount(p);
  const gsub = !boxOn ? "🔒" : `🎟️ ${N(p.tk)}</small><small class="rplay">⚡ ${unlimitedPlay() ? "♾️" : `${playLeft(p.id)}/${playMax()}`}`;
  const gnb = !boxOn ? "" : ng ? `<span class="nb">NEW!</span>` : "";
  return `<div class="rooms">
    <button class="room r1" data-act="tab" data-arg="learn"><span class="ric">✏️</span><b>학습방</b><small>가 1 A</small></button>
    <button class="room r2 ${boxOn ? "" : "off"}" data-act="games"><span class="ric">🎮</span><b>놀이방</b><small>${gsub}</small>${gnb}</button>
    <button class="room r3" data-act="stories"><span class="ric">📖</span><b>이야기 책방</b><small>📚 ${rd} / ${STORY_N + (isPreview() ? BLUE_N : isBlueClass() ? BLUE_N - BLUE_PRE : 0)}</small></button>
  </div>`;
}

/** 🗺️ 탐험지도 탭 */
/** ⭐ 77단계: 섬 하나를 모두 깨면 별 조각 하나 — 여섯 개를 모으면 별빛 섬의 큰 별이 다시 반짝여요 */
function bigStar(a: number[]) {
  const got = CHAPTERS.map((_, k) => chDone(a, k)), n = got.filter(Boolean).length, all = n === CHAPTERS.length;
  // 별 한 개를 가운데서 여섯 조각으로 나눠 그려요
  const pt = (i: number) => { const r = i % 2 ? 21 : 46, t = (i * 36 - 90) * Math.PI / 180; return [50 + r * Math.cos(t), 52 + r * Math.sin(t)]; };
  const CUT = [[0, 1, 2], [2, 3, 4], [4, 5], [5, 6], [6, 7, 8], [8, 9, 10]];
  const f = (v: number[]) => v.map((x) => x.toFixed(1)).join(",");
  const seg = CUT.map((c, k) => `<path class="${got[k] ? "on" : ""}" d="M50,52L${c.map((i) => f(pt(i % 10))).join("L")}Z"/>`).join("");
  return `<div class="bigstar ${all ? "all" : ""}"><svg viewBox="0 0 100 100" role="img" aria-label="별 조각 ${n}개">${seg}</svg><p>${all ? "큰 별이 다시 반짝여요!" : "큰 별을 밝혀요"}<small>별 조각 ${n}/${CHAPTERS.length}</small></p></div>`;
}
export function mapView() {
  const p = get(st.me!);
  const pg = N(p.pg), a = steps(p), nx = nextReg(a, ui.lastReg), all = nx < 0, boss = !all && a[nx] === 3;
  const curCh = all ? CHAPTERS.length - 1 : REG[nx].ch;
  const ch = ui.mapCh >= 0 && ui.mapCh < CHAPTERS.length ? ui.mapCh : curCh;
  const C = CHAPTERS[ch], chLock = !chOpen(a, ch);
  const region = REG.map((g, i) => ({ g, i })).filter(({ g }) => g.ch === ch).map(({ g, i }) => {
    const done = a[i], lock = !regOpen(a, i), cur = i === nx;
    const dots = [0, 1, 2, 3].map((k) => `<i class="${k < done ? "d" : ""} ${k === 3 ? "b" : ""}"></i>`).join("");
    // 🖥️ 가로: 장소마다 진짜 풍경 그림 + 그곳 친구
    const [sb, pal] = REG_SCENE[i], icon = isWide() ? `<img class="regbg" src="art/quest/${sb}.webp" alt="" draggable="false" loading="lazy"><img class="regpal" src="art/quest/${pal}.webp" alt="" draggable="false" loading="lazy">` : g.icon.length > 2 && /^[a-z]+$/.test(g.icon) ? ico(g.icon, 44) : `<span class="rie">${g.icon}</span>`;
    return `<div class="reg ${cur ? "cur" : ""} ${lock ? "lock" : ""} ${done >= 4 ? "clr" : ""}" style="--rc:${g.color}" data-act="reg" data-arg="${i}" role="button" aria-label="${g.name} 안내">${cur ? '<span class="here">다음 모험!</span>' : ""}${lock ? '<span class="rlock">🔒</span>' : ""}<div class="ri">${icon}</div><b>${g.name}</b>${questOf(i) ? '<span class="rstory">📖 이야기</span>' : ""}<div class="rdots">${dots}</div></div>`;
  }).join("");
  // 🏝️ 섬 넘겨 보기: 큰 섬 그림을 좌우로 밀어요(잠긴 섬은 구름에 가리고, 지금 모험할 섬에는 내 캐릭터가 서 있어요)
  const isles = CHAPTERS.map((c, k) => {
    const ok = chDone(a, k), lk = !chOpen(a, k);
    return `<button class="chp ${k === ch ? "on" : ""} ${ok ? "ok" : lk ? "lock" : ""}" data-act="mapch" data-arg="${k}"${k === ch ? ' aria-current="true"' : ""}><img src="art/islands/is-${k + 1}.webp?v=3" width="1200" height="675" alt="" draggable="false" decoding="async"><span class="isnm">${c.name}</span>${lk ? '<i class="fog" aria-hidden="true"><b></b><b></b><b></b><b></b></i><span class="islk" aria-label="잠겨 있어요">🔒</span>' : ok ? '<span class="isok" aria-label="모두 통과했어요">⭐</span>' : ""}${k === curCh && !lk && !all ? `<span class="isme" aria-hidden="true">${av(lookOf(p), { size: 58 })}</span>` : ""}</button>`;
  }).join("");
  const dotsHtml = CHAPTERS.map((_, k) => `<i class="${k === ch ? "on" : ""} ${chDone(a, k) ? "ok" : ""}"></i>`).join("");
  const chNote = chLock ? `<small class="chlock">🔒 ${lockReason(a, REG.findIndex((g) => g.ch === ch))}</small>`
    : C.hard ? `<small class="chhard">🔥 🎯${C.pass}점</small>` : `<small class="chfree">🎯 ${C.pass}점</small>`;
  const R0 = all ? null : REG[nx];
  const theme = R0 && R0.th.length === 1 ? THEMES[R0.th[0]]?.name : "";
  const adv = all ? "🏆 지도에서 골라요" : boss ? `👑 ${R0!.name} 보스 도전!` : `🚀 ${R0!.name} ${a[nx] + 1}단계 출발!`;
  const advSub = all ? "" : `${theme ? `${theme} · ` : ""}🎯 ${CHAPTERS[R0!.ch].pass}점`;
  // 출발 버튼은 섬 그림 바로 아래에서 통통 뛰어요: 가장 먼저 누르고 싶게
  return `<div class="zone zmain">
    <div class="card mapcard"><h2>🗺️ 탐험 지도 <small>${pg}/${MAP_TOTAL}</small></h2><div class="isbar"><button class="isar l" data-act="isgo" data-arg="-1" aria-label="앞 섬"${ch ? "" : " disabled"}>‹</button><h3 class="chname" aria-live="polite">${C.name} <span class="chstar" aria-label="어려움 여섯 가운데 ${ch + 1}">${"★".repeat(ch + 1)}<i>${"★".repeat(CHAPTERS.length - ch - 1)}</i></span><small class="chsay">${C.say}</small>${chNote}</h3><button class="isar r" data-act="isgo" data-arg="1" aria-label="다음 섬"${ch < CHAPTERS.length - 1 ? "" : " disabled"}>›</button></div><div class="isles"><div class="isrow" id="isrow">${isles}</div></div><div class="isdots" aria-hidden="true">${dotsHtml}</div>${all ? "" : `<button class="pri big wide adv isgo ${boss ? "boss" : ""}" data-act="adventure"><span class="isgt">${adv}<small class="advsub">${advSub}</small></span><span class="point" aria-hidden="true">👆</span></button>`}<div class="map ${C.hard ? "hardmap" : ""}">${region}</div><button class="tbgo" data-act="toys"><span aria-hidden="true">🎁</span><b>놀이 상자</b><em>${toysOf(p).length}<small>/${TOYS.length}</small></em></button>${bigStar(a)}</div>
    ${all ? `<p class="center">${adv}</p>` : ""}
    </div>`;
}

/** ✏️ 학습방: 과목별 · 주제별 연습 */
export function learnView() {
  const p = get(st.me!), tp = ui.lt === "t";
  // 과목 6개 · 주제 8개를 한꺼번에 보이지 않게 둘로 나눠요(그림 + 낱말 하나)
  const dots = (s: LvSubj) => { const m = masteredCount(p, s); return Array.from({ length: 5 }, (_, i) => `<i class="${i < m ? "on" : ""}"></i>`).join(""); };
  const lvBtn = (s: LvSubj) => `<button class="subj s-${s} lvsub" data-act="lvpick" data-arg="${s}"><span class="si">${SUBJ_INFO[s].icon}</span><b>${SUBJ_INFO[s].name}</b><small class="lvtag">Lv.${lvOf(p, s)}</small><span class="lvmed" aria-label="메달 ${masteredCount(p, s)}/5">${dots(s)}</span></button>`;
  if (isWide()) {
    // 🖥️ 가로: 배경 + 큰 친구 그림 + 이름 띠(그림만 봐도 무엇을 배우는지 알 수 있게)
    const pic = (c: string, act: string, arg: string, [bg, who]: string[], b: string, sub: string) =>
      `<button class="subj lvsub wsub ${c}" data-act="${act}" data-arg="${arg}"><img class="wbg" src="art/${bg}.webp" alt="" draggable="false"><img class="wwho" src="art/${who}.webp" alt="" draggable="false"><span class="wband"><b>${b}</b>${sub}</span></button>`;
    const SP: Record<string, string[]> = { h: ["wide/bg-hg", "wide/br-joy"], m: ["wide/bg-ef", "wide/hen-show"], e: ["wide/bg-en", "wide/pr-hi"], s: ["wide/bg-cv-room", "wide/owl-gear"], a: ["wide/bg-cr", "wide/ct-joy"], c: ["scenes/sc-g_space", "start/st-robot"] };
    const TP: Record<string, string[]> = { clock: ["wide/bg-cv", "wide/owl-wow"], cal: ["wide/bg-bk", "wide/cake"], shop: ["wide/bg-fs", "wide/rac-give"], world: ["wide/bg-bt", "wide/koala"], spot: ["wide/bg-st", "wide/w-camera"], great: ["wide/bg-hm", "great/great-sejong"], flower: ["wide/bg-bf", "wide/flowers"], ani: ["wide/bg-pk", "wide/ln-joy"] };
    const sub1 = (s: LvSubj) => pic(`s-${s}`, "lvpick", s, SP[s], SUBJ_INFO[s].name, `<small class="lvtag">Lv.${lvOf(p, s)}</small><span class="lvmed" aria-label="메달 ${masteredCount(p, s)}/5">${dots(s)}</span>`);
    return `<div class="roomhead r1"><span class="ric">✏️</span><div><b>학습방</b></div>${pracCard(p)}</div>
    <div class="lseg" role="tablist"><button class="${tp ? "" : "on"}" data-act="ltab" data-arg="s" role="tab" aria-selected="${!tp}">📚 과목</button><button class="${tp ? "on" : ""}" data-act="ltab" data-arg="t" role="tab" aria-selected="${tp}">🌈 주제</button></div>
    <div class="zone zprac">${tp ? `<div class="topics">${GROUPS.filter((g) => !g.hide).map((g) => pic(`tpb ${g.color ?? ""}`, "topic", g.k, TP[g.k] ?? TP.cal, g.name, "")).join("")}</div>`
      : `<div class="subjs">${(["h", "m", "e", "s", "a", "c"] as LvSubj[]).map(sub1).join("")}</div>`}</div>`;
  }
  return `<div class="roomhead r1"><span class="ric">✏️</span><div><b>학습방</b></div>${pracCard(p)}</div>
    <div class="lseg" role="tablist"><button class="${tp ? "" : "on"}" data-act="ltab" data-arg="s" role="tab" aria-selected="${!tp}">📚 과목</button><button class="${tp ? "on" : ""}" data-act="ltab" data-arg="t" role="tab" aria-selected="${tp}">🌈 주제</button></div>
    <div class="zone zprac">
    ${tp ? `<div class="topics">${GROUPS.filter((g) => !g.hide).map((g) => `<button class="subj lvsub tpb ${g.color ?? ""}" data-act="topic" data-arg="${g.k}"><span class="si">${g.icon}</span><b>${g.name}</b><small class="lvtag">${g.tag ?? ""}</small></button>`).join("")}</div>`
      : `<div class="subjs">${lvBtn("h")}${lvBtn("m")}${lvBtn("e")}${lvBtn("s")}${lvBtn("a")}${lvBtn("c")}</div>`}
    </div>`;
}

/** 🥚 누리 키우기: 누리 · 자라는 막대 · 세 칸 · 밥/간식/화장실/놀이 */
function nuriCard(p: Player) {
  const nu = N(p.nu), sg = nuriStage(nu), nx = nuriNext(nu), S = NURI_STEPS[sg], got = treatsGot(p), rd = treatReady(p);
  const pct = nx ? Math.round((nx[0] / nx[1]) * 100) : 100;
  const egg = sg <= 1, cs = loadCare(p.id), md = mood(cs), pt = N(p.pt), rh = restHours(cs);
  const treats = nx ? NURI_TREATS.map((t, i) => `<button class="ntreat ${i < got ? "got" : i === rd ? "ready" : ""}" style="left:${t.at * 100}%" data-act="nuriTreat" data-arg="${i}" aria-label="간식 상자: ${t.name}"><span>${i < got ? "✅" : i === rd ? "🎁" : "📦"}</span></button>`).join("") : "";
  const bar = (ic: string, nm: string, v: number, k: string) => `<div class="cm ${k} ${v < 30 ? "low" : ""}" aria-label="${nm} ${Math.round(v)}"><span>${ic}</span><b><i style="width:${Math.round(v)}%"></i></b></div>`;
  const btn = (act: string, ic: string, nm: string, price: number, call: boolean) =>
    `<button class="cbtn ${pt < price ? "poor" : ""} ${call ? "call" : ""}" data-act="${act}" aria-label="${nm}${price ? ` ${price}포인트` : ""}"><span>${ic}</span><small>${nm}</small>${price ? `<em>${price}P</em>` : ""}</button>`;
  const num = cs.ill ? "🤒 아파요" : rh ? `😴 ${rh}시간 쉬어요` : nx ? `🍚 ${nx[0]}/${nx[1]}` : "👑 다 자랐어요";
  return `<div class="card nuricard mini ${md}">
    <div class="nrow">
      <div class="nav"><button class="nuric" data-act="nuriTalk" aria-label="누리와 이야기하기 (${wish(cs, egg)})"><span class="nuriav s${sg}">${nuriArt(sg, isWide() ? 220 : 56, md)}</span></button>${cs.poo && !egg ? `<button class="npoo p0" data-act="careToilet" aria-label="실수했어요. 화장실 데려가기">💩</button>` : ""}</div>
      <div class="ngrow">
        <div class="ntop"><b>${egg ? "🥚" : "🐲"} ${S.name}</b><small class="nnum">${num} · <span class="clove" aria-label="사랑 하트">❤️ ${cs.love}/${LOVE_GOAL}</span></small></div>
        <span class="nbar2 ${rh || cs.ill ? "stop" : ""}"><i style="width:${pct}%"></i>${treats}</span>
        <div class="cms">${bar("🍚", "배부름", cs.f, "f")}${bar("🚽", "화장실", cs.c, "c")}${bar("⚽", "신나요", cs.j, "j")}</div>
      </div>
    </div>
    ${cs.ill ? `<button class="pri wide cshot" data-act="careIll">💉 주사 맞으러 가요</button>`
      : `<div class="cbtns">${btn("careMeal", "🍚", "밥", MEAL.price, cs.f < 30)}${btn("careSnack", "🍪", "간식", SNACK.price, false)}${btn("careToilet", "🚽", "화장실", 0, !egg && (cs.poo > 0 || cs.c < 30))}${btn("carePlay", "⚽", "놀이", 0, cs.j < 30)}</div>`}
  </div>`;
}
/** 🤒 아플 때 → 💉 주사 → 😴 쉬기 */
export function illModal(stage: number, ill: Ill, shotDone: boolean): string {
  const [why, tip] = ill ? ILL_TXT[ill] : ["", ""];
  return shotDone
    ? `<div class="mbox illbox"><h2>💉 따끔! 잘 참았어요</h2><div class="growart">${nuriArt(stage, 150, "rest")}</div><p class="lead">푹 쉬면 다 나아요</p><p>쉬는 동안은 자라지 않아요</p><button class="pri big wide" data-act="illX">잘 자, 누리야!</button></div>`
    : `<div class="mbox illbox"><h2>🤒 누리가 아파요</h2><div class="growart shaky">${nuriArt(stage, 150, "sick")}</div><p class="lead">${why}</p><p class="illtip">💡 ${tip}</p><button class="pri big wide" data-act="careShot">💉 주사 맞기</button></div>`;
}
/** 모든 반에서 보는 책: 세계 명작 10 · 전래동화 9 */
export const STORY_N = 19;
/** 🐦 파랑새반 이야기 5 · 🧸 푸언니 이야기 3(파랑새반 · 토끼반 코드로 들어왔을 때만 더해요) */
export const BLUE_N = 8;
/** 그 가운데 아직 배포하지 않은 책(pre) — 미리 보기에서만 세요 */
export const BLUE_PRE = 0;
/** 연습 도장판: 연습장 보상은 포인트 절반 + 도장 */
function pracCard(p: Player) {
  const n = pracStamps(p.id);
  const cells = Array.from({ length: PRAC_GOAL }, (_, i) => `<i class="${i < n ? "on" : ""}">${i < n ? "✏️" : i === PRAC_GOAL - 1 ? "🎁" : ""}</i>`).join("");
  return `<div class="pracbar" title="${PRAC_PASS}점을 넘으면 도장 1개 · ${PRAC_GOAL}개면 힌트+스티커"><div class="pstamps">${cells}</div></div>`;
}

/** 과목별 연습 단계 고르기 창: 1~5단계 · 지금 단계 · 단계별 메달 */
const MEDAL = ["", "🌱", "🏅", "👑"], MEDAL_T = ["도전!", "연습 중", "습득", "만점"];
export function lvModal(s: LvSubj) {
  const p = get(st.me!), cur = lvOf(p, s), info = SUBJ_INFO[s], H = hardOn(p, s), m = masteredCount(p, s, H);
  const lz = new Set(learned(p.id));
  const rows = LV_INFO[s].map((x, i) => {
    const l = i + 1, g = gradeOf(p, s, l, H);
    return `<button class="lvc g${g}${l === cur ? " cur" : ""}" data-act="lvGo" data-arg="${s}:${l}">
      <span class="lvn">${l}<small>단계</small></span>
      <span class="lvt"><b>${x.icon} ${x.title}${lz.has(`${s}${l}:all`) ? ' <em class="lvlz" title="배웠어요">📖</em>' : ""}</b>${starRow(starsOf(p, s, l, H))}</span>
      <span class="lvm"><i>${H && g >= 2 ? (g === 3 ? "👑" : "🔥") : MEDAL[g] || "⭐"}</i><small>${l === cur ? "지금 단계" : MEDAL_T[g]}</small></span>
    </button>`;
  }).join("");
  const stk = STK_BY[LV_STK[s]];
  return `<div class="mbox lvbox s-${s}${H ? " hard" : ""}">
    <div class="lvhead"><span class="lvic">${info.icon}</span><div><h2>${info.name}</h2></div></div>${hasHard(s) ? `
    <div class="lvmode" role="group" aria-label="난이도">${[["0", "🌱", "기본"], ["1", "🔥", "도전"]].map(([v, e, t]) => `<button class="${(v === "1") === H ? "on" : ""}" data-act="lvMode" data-arg="${s}:${v}" aria-pressed="${(v === "1") === H}">${e} ${t}</button>`).join("")}</div>` : ""}
    <div class="lvlist">${rows}</div>
    ${H ? `<div class="hstk" aria-label="도전 스티커">${HARD_STK[s]!.map((x, i) => `<span class="${hardStk(p, s)[i] ? "on" : ""}" title="${x[1]}">${x[0]}</span>`).join("")}</div>
    <div class="lvgoal"><small>🎯 ${LV_PASS}점 → 🔥 스티커 + ${HARD_REWARD}P · 다섯 개 → ${HARD_STK[s]![5][0]}</small></div>` : `<div class="lvgoal"><span>🏅 습득 <b>${m}</b>/5</span><span class="lvbar"><i style="width:${m * 20}%"></i></span><small>🎯 ${LV_PASS}점 → 🏅 · 🏅×5 → ${stk[1]}</small></div>`}
    <div class="lvfoot">
      <button class="lvmix" ${s === "c" ? 'data-act="topic" data-arg="code"' : `data-act="start" data-arg="${s}"`}><span class="lvmixi">🎲</span>골고루 섞어서</button>
      <button class="lvshut" data-act="lvX">닫기</button>
    </div>
  </div>`;
}

/** 지역 시작 창의 그림 뒤 풍경(하늘 · 해 · 구름 · 언덕 · 나무 · 꽃) — 색은 지역 색(--rc)을 따라가요 */
const REG_BG = (() => {
  const cloud = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" fill-opacity=".9"><circle cx="0" cy="0" r="11"/><circle cx="14" cy="-6" r="14"/><circle cx="30" cy="0" r="11"/><rect x="-6" y="0" width="42" height="11" rx="5.5"/></g>`;
  const tree = (x: number, y: number, k: number, c: string) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-3" y="-8" width="6" height="16" rx="3" fill="#a9795a"/><circle cx="0" cy="-22" r="17" fill="${c}"/><circle cx="-5" cy="-27" r="6" fill="#fff" fill-opacity=".3"/></g>`;
  const flower = (x: number, y: number, c: string) => `<g transform="translate(${x} ${y})" fill="${c}">${[0, 72, 144, 216, 288].map((r) => `<circle cx="0" cy="-4" r="3" transform="rotate(${r})"/>`).join("")}<circle r="2.4" fill="#ffd23f"/></g>`;
  const star = (x: number, y: number, k: number) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z" fill="#fff"/>`;
  return `<svg class="regbg" viewBox="0 0 320 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <circle cx="42" cy="34" r="17" fill="#ffe08a"/>${cloud(68, 44, 0.9)}${cloud(212, 30, 0.75)}${star(118, 22, 0.9)}${star(196, 62, 0.7)}${star(28, 80, 0.7)}${star(290, 84, 0.8)}
    <path d="M0 124Q70 84 150 116T320 104V170H0Z" fill="#b9e8a4"/>${tree(34, 118, 0.95, "#7fcf8e")}${tree(62, 124, 0.7, "#9bdc9a")}${tree(286, 116, 1, "#7fcf8e")}${tree(256, 122, 0.66, "#9bdc9a")}
    <path d="M0 146Q90 116 170 134T320 132V170H0Z" fill="#98d987"/>${flower(24, 152, "#ff8fbd")}${flower(74, 146, "#fff")}${flower(98, 158, "#c49bff")}${flower(226, 154, "#ff8fbd")}${flower(258, 146, "#fff")}${flower(298, 156, "#ffb35c")}</svg>`;
})();

/** 지역 시작 창: 아이가 보는 화면이라 그림 · 이름 · 단계 점 · 버튼만 보여 줘요(잠긴 곳은 여는 방법 한 줄) */
export function regionModal(i: number) {
  const p = get(st.me!), g = REG[i];
  if (!g) return "";
  const a = steps(p), done = a[i], open = regOpen(a, i);
  const dots = [0, 1, 2, 3].map((k) => `<i class="${k < done ? "d" : ""} ${k === 3 ? "b" : ""} ${open && k === done ? "n" : ""}"></i>`).join("");
  const go = done >= 4 ? "🔁 다시 하기" : done === 3 ? "👑 보스 도전!" : "🚀 출발!";
  const qu = questOf(i);
  // 📖 이야기 모험: 네 편을 차례로 열고, 끝낸 이야기는 언제든 다시 볼 수 있어요
  if (qu && open) return `<div class="mbox regbox qreg" style="--rc:${g.color}">
    <button class="regx" data-act="regX" aria-label="닫기">✕</button>
    <h2>${g.icon.length > 2 && /^[a-z]+$/.test(g.icon) ? ico(g.icon, 40) : g.icon} ${g.name}</h2><p class="qintro">${qu.intro}</p>
    <ol class="qeps">${qu.ep.map((e, k) => `<li class="${k < done ? "d" : k === done ? "n" : "l"}">${k < done ? `<button data-act="questGo" data-arg="${i}:${k}"><i>${e.icon}</i><b>${e.name}</b><em>✅</em></button>` : `<span><i>${k === done ? e.icon : "🔒"}</i><b>${e.name}</b></span>`}</li>`).join("")}</ol>
    <button class="pri big wide" data-act="regGo" data-arg="${i}">${done >= 4 ? "🔁 다시 하기" : `📖 ${done + 1}번째 이야기 출발!`}</button>
  </div>`;
  return `<div class="mbox regbox" style="--rc:${g.color}">
    <button class="regx" data-act="regX" aria-label="닫기">✕</button>
    <div class="regtop">${REG_BG}<span class="regic">${g.icon.length > 2 && /^[a-z]+$/.test(g.icon) ? ico(g.icon, 112) : g.icon}</span></div>
    <h2>${g.name}</h2>
    ${open ? `<div class="rdots" role="img" aria-label="4단계 중 ${done}단계 통과">${dots}</div><button class="pri big wide" data-act="regGo" data-arg="${i}">${go}</button>`
      : `<p class="regstate lock">🔒 ${lockReason(a, i)}</p>`}
  </div>`;
}

/** 공부 시간 막대: 60분이 되면 선생님이랑 쉬어요 */
function studyLine() {
  if (unlimitedStudy()) return "";
  const s = studyState(), SM = studyMax(), used = Math.min(SM, s.usedMin);
  const txt = s.mode === "break" ? "🌙 쉬는 시간" : s.mode === "warn" || s.mode === "due" ? `⏰ ${s.leftMin}분 뒤 쉬는 시간!` : `${used}/${SM}분`;
  return `<div class="goal study ${s.mode}"><b>⏱️</b><span class="gbar"><i style="width:${(used / SM) * 100}%"></i></span><em>${txt}</em></div>`;
}

/** 오늘: 출석 도장 · 오늘의 목표 · 복습 · 놀이방 · 스티커북 */
const CANDY = ["#ff8fbd", "#7cd9ff", "#7be0b8", "#c49bff", "#ffb35c", "#ff8f8f", "#ffd23f"];
function todayCard(p: Player) {
  const t = today(), att = new Set(p.att), streak = streakOf(p.att, t);
  // 사탕 7개: 왼쪽부터 채워요. 빈 칸에는 받을 선물 그림만(글 없이)
  const filled = stampSlots(N(p.ac) || p.att.length), todayOn = att.has(t);
  const days = STAMP_GIFTS.map(([gi, gn], i) => {
    const on = i < filled, now = on && i === filled - 1 && todayOn;
    return `<span class="aday${on ? " on" : ""}${now ? " today" : ""}" style="--cc:${CANDY[i % CANDY.length]}" title="${gn}"><i>${now ? "⭐" : on ? "" : gi}</i><small>${now ? "오늘" : i + 1}</small></span>`;
  }).join("");
  const dg = Math.min(GOAL, N(p.dg)), rv = reviewCount(p.id);
  const ss = seasonOf();
  const goal = Array.from({ length: GOAL }, (_, i) => `<i class="${i < dg ? "on" : ""}">⭐</i>`).join("");
  return `<div class="card today">
    ${ss ? `<button class="seasonbar sgo" data-act="seasonGo">${SEASON_INFO[ss].icon} <b>${SEASON_INFO[ss].name}</b> 꾸미기 ▶</button>` : ""}
    <h2>🍭 출석 사탕 <small>${streak}일째!</small></h2>
    <div class="attrow">${days}</div>
    <div class="goal"><b>🎯 오늘</b><span class="gstars">${goal}</span><em>${p.gk ? "🎉" : `${dg}/${GOAL}`}</em></div>
    ${studyLine()}
    ${rv ? `<p class="rvnote">🔁 복습 ${rv}</p>` : ""}
  </div>`;
}

export function stampModal(s: Stamp) {
  return `<div class="mbox">
    <div class="stampart"><span>출석</span><b>${s.streak}일째</b></div>
    <h2>오늘도 와 줘서 고마워요!</h2>
    ${s.lines.map((l) => `<p>${l}</p>`).join("")}
    ${s.stk.length ? `<div class="stkrow">${s.stk.map((k) => `<span class="stkbig t${Math.max(0, sTier(k))}">${stkPic(k)}</span>`).join("")}</div>` : ""}
    <button class="pri big wide" data-act="stampOk">좋아요! 👍</button>
  </div>`;
}

/** 스티커북 + 내 그림 갤러리 */
/** 54단계: 스티커 얻는 법 — 처음 들어올 때 카드 · ❓ 버튼 */
export const STK_GUIDE: [string, string][] = [["🗺️", "모험하면 깜짝 스티커!"], ["📚", "공부 잘하면 박사 스티커!"], ["📅", "매일 오면 출석 스티커!"], ["🔥", "보스를 이기면 특별 스티커!"]];
export function stkGuideModal() {
  return `<div class="mbox stkg"><h2>🧸 스티커 얻는 법</h2><div class="stkgl">${STK_GUIDE.map(([e, t]) => `<div class="stkgc"><span>${e}</span><b>${t}</b></div>`).join("")}</div>
    <button class="pri wide" data-act="stkGuideX">좋아!</button></div>`;
}
/** 빈 칸: 이 스티커 얻는 법 한 줄 + 바로 가기 [글, 동작, 값] */
export function stkHow(id: string): [string, string, string] {
  return BADGE[id] ?? ["모험하면 나와요!", "tab", "map"];
}
export function stkHowModal(id: string) {
  const [t, a, v] = stkHow(id), tier = sTier(id), mys = tier >= 3;
  return `<div class="mbox stkhow"><div class="stkbig">${mys ? "❓" : stkPic(id)}</div><p class="stkht"><b>${t}</b></p>
    <div class="row">${a ? `<button class="pri" data-act="stkGo" data-arg="${a}:${v}">가기 ▶</button>` : ""}<button class="ghost" data-act="stkX">닫기</button></div></div>`;
}

export function bookView() {
  const p = get(st.me!);
  const gal = gallery(p.id);
  return `${stickerBook(p, (id) => thumb(id, p))}
    <div class="card"><h2>🖼️ 내 그림 갤러리 <small>${gal.length}/12</small></h2>${gal.length ? '<p class="sub">👆 그림을 누르면 크게 🔍</p>' : ""}
      ${gal.length ? `<div class="gal">${gal.map((u, i) => `<figure><button class="galz" data-act="artZoom" data-arg="${i}" aria-label="내 그림 ${i + 1} 크게 보기"><img src="${u}" alt="내 그림 ${i + 1}"></button><button class="ghost" data-act="delArt" data-arg="${i}" aria-label="지우기">🗑️</button></figure>`).join("")}</div>` : '<p class="sub">🎨 아직 없어요</p>'}
      
      <button class="pri wide" data-act="gstart" data-arg="draw">🎨 그림 그리러 가기</button></div>
    <p class="center"><button class="ghost" data-act="tab" data-arg="home">🏠 홈으로</button></p>`;
}

/** 썸네일: 내 캐릭터가 그 아이템을 입은 모습을 잘라서 */
/** 캐릭터 무대: 배경 + 캐릭터(+세트 반짝이) */
export function stageHtml(look: Look, aura: boolean, size: number, cls: string, attrs = "", label = "") {
  return `<div class="${cls}${look.sc ? " hasbg" : ""}" ${attrs}>${look.sc ? scene(look.sc) : ""}${av(look, { size, aura, label, pal: true })}</div>`;
}

export function thumb(id: string, p: Player) {
  const it = IT[id];
  if (isBasic(id)) return `<img class="tpic pic" src="art/wear/wr-o_base_${id.slice(-1)}.webp" alt="" draggable="false" loading="lazy" decoding="async">`;
  const su = shopPicUrl(id); // 38단계: 그린 상점 그림
  if (su) return `<img class="tpic pic" src="${su}" alt="" draggable="false" loading="lazy" decoding="async">`;
  if (it.slot === "pe") return pet(it.v, 60, "tpet");
  if (it.slot === "sc") return scene(it.v, "tscene");
  const look = lookOf(p, id);
  if (["ot", "sh", "cp"].includes(it.slot)) { look.dl = undefined; look.bg = undefined; }
  if (it.slot === "ot") look.cp = undefined;
  return av(look, { vb: THUMB_VB[it.slot], fill: true });
}

/** 아이템 종류에 맞는 말: 옷은 입어, 얼굴·메이크업은 적용해, 모자는 써 … */
/** 40단계: 칸마다 알맞은 버튼 말 [하기, 그만하기] */
export function wearWords(slot: string): [string, string] {
  if (["fs", "ey", "mo"].includes(slot)) return ["바꾸기", "원래대로"];
  if (["bl", "lp", "sd"].includes(slot)) return ["바르기", "지우기"];
  if (slot === "sp") return ["붙이기", "떼기"];
  if (slot === "ac") return ["쓰기", "벗기"];
  if (["hs", "hc"].includes(slot)) return ["바꾸기", "원래대로"];
  if (slot === "sc") return ["배경 바꾸기", "원래 배경"];
  if (["ht", "cr"].includes(slot)) return ["쓰기", "벗기"];
  if (slot === "pn") return ["꽂기", "빼기"];
  if (["pe", "dl"].includes(slot)) return ["데려오기", "보내기"];
  if (slot === "bg") return ["들기", "내려놓기"];
  if (slot === "cp") return ["두르기", "벗기"];
  if (slot === "sh") return ["신기", "벗기"];
  return ["입기", "벗기"];
}
export function tryVerb(slot: string): string {
  if (["fs", "ey", "mo", "bl", "lp", "sd", "sp", "ac"].includes(slot)) return "적용해";
  if (["hs", "hc", "sc"].includes(slot)) return "바꿔";
  if (["ht", "pn", "cr"].includes(slot)) return "써";
  if (["pe", "dl"].includes(slot)) return "데려와";
  if (["bg", "cp"].includes(slot)) return "들어";
  if (slot === "sh") return "신어";
  return "입어";
}

/** 🔒 무엇을 하면 되는지 + 지금 얼마나 했는지 + 바로 가기 */
function wayTo(p: Player, c: string, then: string) {
  const [a, b] = condAt(p, c), go = condGo(p, c);
  return `<p class="tiny lockmsg">${condIcon(c)} <b>${condSay(c)}</b> ${then} <small>(지금 ${a}/${b})</small></p>${go ? `<button class="waygo" data-act="${go[0]}" data-arg="${go[1]}">${go[2]}</button>` : ""}`;
}
/** 계절 한정 탭 번호(세트 탭 다음) */
export const SEASON_TAB = SET_TAB + 1;
/** 🏅 도전 선물 탭 */
export const GIFT_TAB = SET_TAB + 2;
export function shopView() {
  const p = get(st.me!);
  const setTab = ui.cat === SET_TAB;
  const pv = ui.pv && IT[ui.pv] ? IT[ui.pv] : null;
  const wq = p.eq;
  const owned = pv && owns(p, pv.id);
  const isOn = (i: { id: string; slot: string }) => wq[i.slot] === i.id || (!wq[i.slot] && i.id === basicOf(p.g)); // 아무것도 안 골랐으면 내 기본 옷을 입고 있어요
  const wearing = pv && isOn(pv);
  const pset = ui.pvs ? SETS.find((x) => x.id === ui.pvs) : null;
  const vb = tryVerb(pv ? pv.slot : (CATS[ui.cat]?.[1][0] ?? "ot"));
  let action = `<p class="sub">👆 누르면 👀 ${vb} 봐요</p>`;
  if (pv) {
    const t = tierOf(pv);
    const badge = t > 1 ? ` <span class="tier t${t}">${TIER_NAME[t]}</span>` : "";
    action = wearing && pv.id === basicOf(p.g)
      ? `<div class="pvbar"><b>${pv.name}</b><span class="tag on">입고 있어요 ✨</span></div>`
      : owned
      ? `<div class="pvbar"><b>${pv.name}${badge}</b><button class="${wearing ? "" : "pri"}" data-act="wear" data-arg="${pv.id}">${wearing ? wearWords(pv.slot)[1] : wearWords(pv.slot)[0] + " ✨"}</button></div>`
      : giftCond(pv.id) && condMet(p, giftCond(pv.id))
        ? `<div class="pvbar"><b>${pv.name}${badge}</b><button class="pri claim" data-act="claim" data-arg="${pv.id}">🎁 선물 받기!</button></div>`
      : !itemOpen(pv, p)
        ? `<div class="pvbar"><b>${pv.name} 미리보기${badge}</b>${giftCond(pv.id) ? "" : `<button class="buy" disabled aria-disabled="true">🔒 ${pv.price}P</button>`}</div>${wayTo(p, giftCond(pv.id) || itemCond(pv), giftCond(pv.id) ? "선물로 받아요!" : "살 수 있어요!")}`
        : `<div class="pvbar"><b>${pv.name} 미리보기${badge}</b><button class="pri buy" data-act="buy" data-arg="${pv.id}" ${p.pt < pv.price ? "disabled" : ""}>${ico("coin", 22)} ${pv.price}P 사기</button></div>${p.pt < pv.price ? `<p class="tiny">💪 ${pv.price - p.pt}P 더 모아요!</p>` : ""}${giftCond(pv.id) ? wayTo(p, giftCond(pv.id), "그냥 받아요!") : ""}`;
  } else if (pset) {
    const have = pset.items.filter((id) => owns(p, id)).length;
    action = `<div class="pvbar"><b>${pset.name} 미리보기</b>${have === pset.items.length ? `<button class="pri" data-act="wearSet" data-arg="${pset.id}">세트 입기 ✨</button>` : `<span class="tiny">🎁 ${have}/${pset.items.length}</span>`}</div>`;
  }
  // 무대에 보여 줄 모습
  const tr = ui.tr.filter((id) => IT[id] && !isOn(IT[id]) && inShop(IT[id], p.own));
  const look = pset ? lookWith(p, pset.items) : lookWith(p, [...tr, ...(pv && (!wearing || tr.length) && !isBasic(pv.id) ? [pv.id] : pv && !wearing ? [pv.id] : [])]);
  if (tr.length && !pset) action += `<button class="undress" data-act="tryOff">↩️ 원래 모습으로</button>`;
  const aura = !!pset || wornSets(p.eq).length > 0;
  const sw = ""; // 40단계: 옷이 그린 그림이 되면서 옷 색깔 바꾸기는 없앴어요
  const tile = (i: typeof ITEMS[number]) => {
    const own = owns(p, i.id), on = isOn(i), t = tierOf(i);
    const gc = own ? "" : giftCond(i.id), got = !!gc && condMet(p, gc), lk = !own && !got && !itemOpen(i, p);
    const tag = on ? `<span class="tag on">착용 중</span>` : own ? `<span class="tag own">내 것</span>` : got ? `<span class="tag gift">🎁 받아요!</span>` : gc && lk ? `<span class="tag want">${condIcon(gc)} ${condTag(gc)}</span>` : lk ? `<span class="tag lockt">🔒 ${i.price}</span>` : `<span class="tag price">${ico("coin", 16)}${i.price}</span>`;
    const tierTag = i.ss ? `<span class="tier ss">${SEASON_INFO[i.ss].icon} 한정</span>` : t > 1 ? `<span class="tier t${t}">${TIER_NAME[t]}</span>` : "";
    return `<button class="item t${t} ${i.ss ? "season" : ""} ${ui.pv === i.id ? "sel" : ui.tr.includes(i.id) && !on ? "tried" : ""} ${on ? "worn" : ""} ${lk ? (gc ? "goal" : "lockd") : ""}" data-act="preview" data-arg="${i.id}">${tierTag}<span class="thumb">${thumb(i.id, p)}</span><span class="iname">${i.name}</span>${tag}</button>`;
  };
  let grid: string;
  if (ui.cat === GIFT_TAB) {
    grid = GIFT_KIND.map(([k, ic, t]) => {
      const xs = ITEMS.filter((i) => GIFT_PATH[i.id]?.startsWith(k + ":")).sort((a, b) => Number(GIFT_PATH[a.id].split(":")[1]) - Number(GIFT_PATH[b.id].split(":")[1]));
      const nx = xs.find((i) => !owns(p, i.id) && !condMet(p, GIFT_PATH[i.id])), c = nx ? GIFT_PATH[nx.id] : "", [a, b] = condAt(p, c), go = c && condGo(p, c);
      return `<section class="card giftc"><h3 class="subcat">${ic} ${t} <small>${xs.filter((i) => owns(p, i.id)).length}/${xs.length}</small></h3>
        ${nx ? `<div class="gprog"><span class="gbar" role="img" aria-label="${b} 가운데 ${a}"><i style="width:${Math.round((a / b) * 100)}%"></i></span><b>${a}/${b}</b>${go ? `<button data-act="${go[0]}" data-arg="${go[1]}">${go[2]}</button>` : ""}</div>` : ""}
        <div class="g3">${xs.map(tile).join("")}</div></section>`;
    }).join("");
  } else if (setTab) {
    const worn = new Set(wornSets(p.eq).map((x) => x.id));
    grid = SETS.filter((x) => x.items.every((id) => IT[id] && inShop(IT[id], p.own))).map((x) => {
      const have = x.items.filter((id) => owns(p, id)).length;
      const pw = SET_POWER[x.id];
      return `<div class="card setcard ${worn.has(x.id) ? "done" : ""}"><h2>${worn.has(x.id) ? "✨" : "🎁"} ${x.name} <small>${have}/${x.items.length}</small></h2>
        ${pw ? `<p class="spow ${worn.has(x.id) ? "on" : ""}" title="${pw.desc}">${pw.icon} <b>${pw.name}</b>${worn.has(x.id) ? " <em>✨ ON</em>" : ""}</p>` : ""}
        <div class="g3">${x.items.filter((id) => IT[id]).map((id) => tile(IT[id])).join("")}</div>
        <button class="${ui.pvs === x.id ? "pri" : ""} wide setpv" data-act="previewSet" data-arg="${x.id}">${worn.has(x.id) ? "✨ 입고 있어요!" : "👀 세트 입어 보기"}</button></div>`;
    }).join("");
  } else {
    const ssTab = ui.cat === SEASON_TAB;
    const slots = ssTab ? [] : (CATS[ui.cat] ?? CATS[0])[1];
    const list = ITEMS.filter((i) => (ssTab ? !!i.ss && i.ss === seasonOf() : slots.includes(i.slot)) && inShop(i, p.own));
    // 39단계: 인형 칸은 💗 Pu언니 묶음을 먼저 보여 줘요
    // 40단계: 지금 살 수 있는 것 먼저(값 순), 그다음 🔒 열리는 단계 순으로 묶어 보여 줘요
    const byOpen = (xs: typeof list) => {
      const ord = (i: (typeof list)[number]) => COND_ORDER.indexOf(itemCond(i));
      const srt = [...xs].sort((a, b) => ord(a) - ord(b) || a.price - b.price);
      const open = srt.filter((i) => owns(p, i.id) || itemOpen(i, p) || (giftCond(i.id) && condMet(p, giftCond(i.id))));
      const lock = srt.filter((i) => !open.includes(i) && !giftCond(i.id)), gift = srt.filter((i) => !open.includes(i) && giftCond(i.id));
      const groups = [...new Set(lock.map(itemCond))];
      return (open.length ? `<div class="g3">${open.map(tile).join("")}</div>` : "") +
        (gift.length ? `<h4 class="lockh gifth">🏅 해내면 선물로 받아요</h4><div class="g3">${gift.map(tile).join("")}</div>` : "") +
        groups.map((c) => { const [a, b] = condAt(p, c); return `<h4 class="lockh">🔒 ${condIcon(c)} ${condSay(c)} 열려요 <small>(지금 ${a}/${b})</small></h4><div class="g3">${lock.filter((i) => itemCond(i) === c).map(tile).join("")}</div>`; }).join("");
    };
    // 신발 · 가방 · 망토: 종류마다 한 묶음으로 이어서(지금 되는 것 → 🔒 열리는 차례 → 🏅 도전 선물, 저마다 값 순). 여는 길은 누르면 나와요
    const inRow = (xs: typeof list) => {
      const at = (i: (typeof list)[number]) => owns(p, i.id) || itemOpen(i, p) || (giftCond(i.id) && condMet(p, giftCond(i.id))) ? -1 : giftCond(i.id) ? 99 : COND_ORDER.indexOf(itemCond(i));
      return `<div class="g3">${[...xs].sort((a, b) => at(a) - at(b) || a.price - b.price).map(tile).join("")}</div>`;
    };
    const BAG_H: [string, string][] = [["👟 신발", "sh"], ["👜 가방", "bg"], ["🧣 망토", "cp"]];
    const pu = list.filter((i) => isPu(i.id)), ko = list.filter((i) => isKo(i.id));
    // 42단계: 악세사리는 핀 → 안경 → 머리띠 → 모자 순으로 묶어서
    const accG = (i: (typeof list)[number]) => (i.slot === "pn" ? 0 : i.slot === "ac" ? 1 : i.slot === "ht" && i.name.includes("머리띠") ? 2 : 3);
    const ACC_H = ["📌 핀", "👓 안경", "🎀 머리띠", "🎩 모자·왕관"];
    // 옷은 종류별로 묶어서(옷이 많아져서 찾기 쉽게)
    const OT_H: [string, string[]][] = [["👕 티셔츠", ["tee"]], ["🧥 겉옷·후드·운동복", ["hoodie", "sport"]], ["👗 원피스·드레스·한복", ["dress", "gown", "fairy", "hanbok"]], ["🦸 히어로·용사 옷", ["hero"]], ["🚀 직업·변신 옷", ["astro", "fire"]]];
    grid = pu.length
      ? `<h3 class="subcat pu">💗 Pu언니</h3>${byOpen(pu)}<h3 class="subcat">🧸 인형·장난감</h3>${byOpen(list.filter((i) => !isPu(i.id)))}`
      : ko.length
      ? `<h3 class="subcat pu">🐱 코로</h3>${byOpen(ko)}<h3 class="subcat">🐾 동물 친구들</h3>${byOpen(list.filter((i) => !isKo(i.id)))}`
      : slots.includes("ot")
        ? `<h3 class="subcat">🌱 기본 옷</h3><div class="g3">${BASICS.map(tile).join("")}</div>` + OT_H.map(([h, ts]) => { const xs = list.filter((i) => ts.includes(i.v.h ? "hero" : i.v.t)); return xs.length ? `<h3 class="subcat">${h}</h3>${byOpen(xs)}` : ""; }).join("")
      : slots.includes("pn") && slots.includes("ac")
        ? ACC_H.map((h, g) => { const xs = list.filter((i) => accG(i) === g); return xs.length ? `<h3 class="subcat">${h}</h3>${byOpen(xs)}` : ""; }).join("")
      : slots.includes("sh")
        ? BAG_H.map(([h, sl]) => { const xs = list.filter((i) => i.slot === sl); return xs.length ? `<h3 class="subcat">${h}</h3>${inRow(xs)}` : ""; }).join("")
        : byOpen(list);
  }
  const gn = claimable(p).length;
  const ss = seasonOf();
  const banner = ss ? `<div class="seasonbar">${SEASON_INFO[ss].icon} <b>${SEASON_INFO[ss].name}</b> 한정! ⏰</div>` : "";
  return `<div class="card shopstage">
      <div class="stagewrap">${stageHtml(look, aura, 150, "stage small")}</div>
      <div class="chips"><span>${ico("coin", 22)} ${N(p.pt)}P</span></div>
      ${action}
    </div>
    <div class="cats"><button class="giftb ${ui.cat === GIFT_TAB ? "on" : ""}" data-act="cat" data-arg="${GIFT_TAB}">🏅 도전 선물${gn ? `<i class="tbadge">${gn}</i>` : ""}</button>${CATS.map((c, i) => `<button class="${ui.cat === i ? "on" : ""}" data-act="cat" data-arg="${i}">${c[0]}</button>`).join("")}<button class="${setTab ? "on" : ""}" data-act="cat" data-arg="${SET_TAB}">🎁 세트</button>${seasonOf() ? `<button class="${ui.cat === SEASON_TAB ? "on" : ""} sstab" data-act="cat" data-arg="${SEASON_TAB}">${SEASON_INFO[seasonOf()!].icon} 한정</button>` : ""}</div>
    ${banner}
    <p class="tiny shoplock">${ui.cat === GIFT_TAB ? "🏅 포인트 없이, 해내면 선물로 받아요!" : "🔒 = 모험하면 열려요 · 🏅 = 해내면 선물"}</p>
    ${sw}
    ${grid}`;
}

/** 아이마다 가장 잘하는 과목을 찾아 칭찬 배지를 줘요(모두 받아요) */
function praise(p: Player, L: Player[]) {
  const max = (f: (x: Player) => number) => Math.max(1, ...L.map(f));
  const cand: [number, string][] = [
    [p.hc / max((x) => x.hc), "📖 국어 박사"], [p.mc / max((x) => x.mc), "🔢 수학 박사"], [p.q.e[0] / max((x) => x.q.e[0]), "🔤 영어 박사"],
    [p.q.s[0] / max((x) => x.q.s[0]), "🔬 과학 박사"], [p.q.a[0] / max((x) => x.q.a[0]), "🎨 예체능 박사"], [p.own.length / max((x) => x.own.length), "👗 멋쟁이"]
  ];
  cand.sort((a, b) => b[0] - a[0]);
  return cand[0][0] > 0 ? cand[0][1] : "🌟 새싹 탐험가";
}

/** 과목별 우수상: 많이 한 친구가 아니라 “처음 시도에 잘 맞힌” 친구(그 과목을 10문제 이상 푼 친구 중) */
export const AWARD_MIN = 10;
export function subjectAwards(L: Player[]) {
  const S: [string, string, (x: Player) => [number, number]][] = [
    ["📖", "국어 우수상", (x) => [x.hc, x.ht]], ["🔢", "수학 우수상", (x) => [x.mc, x.mt]], ["🔤", "영어 우수상", (x) => [x.q.e[0], x.q.e[1]]],
    ["🔬", "과학 우수상", (x) => [x.q.s[0], x.q.s[1]]], ["🎨", "예체능 우수상", (x) => [x.q.a[0], x.q.a[1]]]
  ];
  return S.map(([ic, name, f]) => {
    const ok = L.filter((x) => N(f(x)[1]) >= AWARD_MIN);
    const pct = (x: Player) => Math.round((N(f(x)[0]) / Math.max(1, N(f(x)[1]))) * 100);
    const m = Math.max(0, ...ok.map(pct));
    const who = m > 0 ? ok.filter((x) => pct(x) === m).map((x) => x.n) : [];
    return { ic, name, who };
  });
}

/** 👫 함께하는 친구들: 순위 없이 누가 함께하는지 · 어떻게 꾸몄는지 구경해요 */
export function boardView() {
  const t = today();
  const L = players().sort((a, b) => (a.id === st.me ? -1 : b.id === st.me ? 1 : 0) || N(b.ts) - N(a.ts) || a.n.localeCompare(b.n, "ko"));
  const aw = subjectAwards(L);
  const on = L.filter((x) => x.att.includes(t)).length;
  const card = (r: Player) => {
    const sets = wornSets(r.eq), worn = Object.values(r.eq).filter((id) => IT[id]).length, look = lookOf(r);
    const here = r.att.includes(t);
    return `<button class="fcard${r.id === st.me ? " me" : ""}" data-act="friend" data-arg="${esc(r.id)}" aria-label="${esc(r.n)} 캐릭터 구경하기">
      ${here ? '<span class="fon" title="오늘 왔어요">오늘</span>' : ""}
      <span class="fav">${av(look, { size: 92, vb: "6 -6 88 88" })}${look.pe ? `<span class="fpet">${pet(look.pe, 30)}</span>` : ""}</span>
      <b class="fnm">${esc(r.n)}${r.id === st.me ? " <em>나</em>" : ""}</b>
      <small class="fbadge">${praise(r, L)}</small>
      <small class="flook">${sets.length ? `✨ ${esc(sets[0].name)}` : worn ? `👗 꾸미기 ${worn}개` : "🌱 기본 모습"}</small>
    </button>`;
  };
  return `<div class="card friends"><h2>👫 함께하는 친구들 <small>${L.length}명${on ? ` · 오늘 ${on}명` : ""}</small></h2>
    <p class="tiny fhint">👆 친구를 누르면 꾸민 모습을 크게 볼 수 있어요</p>
    ${L.length ? `<div class="fgrid">${L.map(card).join("")}</div>` : '<p class="sub">아직 친구가 없어요</p>'}
    </div>
    <div class="card awards"><h2>🎖️ 과목별 우수상</h2>
      ${aw.map((a) => `<div class="aw"><span>${a.ic}</span><b>${a.name}</b><em>${a.who.length ? a.who.map(esc).join(" · ") : "—"}</em></div>`).join("")}
      <p class="tiny">${AWARD_MIN}문제 넘게 풀고 <b>처음에 잘 생각해 맞힌 친구</b>가 받아요.<br>모든 친구가 칭찬 배지도 받아요! 👏</p>
    </div>`;
}

export function adminView() {
  const pc = (v: number) => (v < 0 ? "–" : `<span class="pct ${v >= 80 ? "hi" : v < 50 ? "lo" : ""}">${v}%</span>`);
  const L = players().sort((a, b) => a.n.localeCompare(b.n, "ko"));
  return `<h2 class="adminh admtop">📋 관리자 화면 ${device() ? "" : `<button class="ghost tlockb" data-act="tlock">🔒 잠그기</button>`}</h2>
    <div class="card opcard"><h2>🛠️ 관리자 모드</h2><p class="sub">모든 지역·놀이·아이템·스티커가 열리고 티켓이 넉넉해요.<br><b>기록은 남지 않고</b> 친구 목록에도 안 보여요.</p>
      <div class="row2"><button class="pri" data-act="opEnter" data-arg="f">👧 여자 캐릭터로</button><button class="pri" data-act="opEnter" data-arg="m">👦 남자 캐릭터로</button></div>
      ${device() ? `<p class="tiny">📱 이 기기는 비밀번호 없이 늘 관리자로 시작해요.</p><button class="ghost wide" data-act="devOff">이 기기에서 끄기</button>` : ""}</div>
    ${manageCard(L)}
    ${teaCard()}
    <div class="card"><h2>📊 과목별 정답률</h2>
    <div class="wrap"><table class="ratet">
      <thead><tr><th>이름</th><th>국어</th><th>수학</th><th>영어</th><th>과학</th><th>예체능</th><th>완료</th><th>지도<small>/${MAP_TOTAL}</small></th></tr></thead>
      <tbody>${L.map((x) => { const a = accuracy(x), t = tryCount(x), c = (k: keyof typeof t) => (t[k] && t[k] < MIN_SUBJ ? `<span class="few">${t[k]}문제</span>` : pc(a[k])), lv = (v: number) => `<small>고른<br>단계 ${N(v)}</small>`; return `<tr><td class="nm"><button class="repb" data-act="report" data-arg="${x.id}" aria-label="${esc(x.n)} 성장 리포트">📄</button>${esc(x.n)}</td><td>${c("h")}${lv(x.hL)}</td><td>${c("m")}${lv(x.mL)}</td><td>${c("e")}</td><td>${c("s")}</td><td>${c("a")}</td><td>${N(x.done)}</td><td>${N(x.pg)}</td></tr>`; }).join("")}</tbody>
    </table></div>
    <p class="tiny">정답률은 <b>처음 시도</b>에 맞힌 비율이에요(넘어간 문제는 빼요). ${MIN_SUBJ}문제보다 적게 푼 과목은 푼 문제 수만 보여요. 빨간 칸(50% 미만) 영역을 함께 연습해 주세요.<br><b>고른 단계</b>는 실력이 아니라 아이가 고른 연습 단계예요.<br>이름 옆 📄을 누르면 아이별 성장 리포트를 부모님께 보낼 수 있어요.</p></div>
    ${fmtCard(L)}
    ${attCard(L)}
    ${bookCard(L)}
    ${soundCard()}`;
}

/** 🏫 관리자: 반 골라 들어가기 */
export function opClsBox(wait: boolean, msg = "") {
  const d = device(), L = new Map<string, string>(d?.cls || []);
  if (st.code) L.set(st.code, st.cls || L.get(st.code) || "지금 반");
  if (!L.has(OPEN_CODE)) L.set(OPEN_CODE, "모두의반");
  return `<div class="mbox opclsb"><h2>🏫 어느 반으로 갈까요?</h2>
    <div class="opcl">${[...L].map(([c, n]) => `<button class="${c === st.code ? "on" : ""}" data-act="opGo" data-arg="${esc(c)}"><b>${esc(n || c)}</b>${c === st.code ? "<small>지금 여기</small>" : ""}</button>`).join("")}</div>
    ${wait ? `<p class="tiny">반 목록을 불러오는 중…</p>` : ""}${msg ? `<p class="cvmsg" role="status">${esc(msg)}</p>` : ""}
    <div class="cvrow"><input id="opCode" class="inp" autocomplete="off" autocapitalize="off" maxlength="30" placeholder="다른 반 코드" aria-label="다른 반 코드"><button class="pri" data-act="opAdd">들어가기</button></div>
    ${st.code ? `<button class="ghost wide" data-act="opAdmin">📋 이 반 관리자 화면</button>` : ""}
    <button class="ghost wide" data-act="opClsX">닫기</button></div>`;
}

/** 우리 반 선생님 이름(게임 속 선생님·미션·인증서에 나와요) */
function teaCard() {
  const v = (i: number) => esc(TEACHERS[i].n.replace(/ 선생님$/, ""));
  return `<div class="card teac"><h2>👩‍🏫 게임 속 두 선생님 이름</h2>
    <p class="tiny">두 선생님의 말·미션·인증서에 이 이름이 나와요. ${st.cls ? `<b>${esc(st.cls)}</b>에만` : "이 반에만"} 적용돼요.</p>
    <div class="teain">
      <label>${teaAv(0, 40)}<span>국어·영어 선생님</span><input id="tn0" maxlength="10" value="${v(0)}" placeholder="예) 소미"></label>
      <label>${teaAv(1, 40)}<span>수학·과학 선생님</span><input id="tn1" maxlength="10" value="${v(1)}" placeholder="예) 향경"></label>
    </div>
    <button class="pri wide" data-act="teaSave">💾 선생님 이름 저장</button>
    <p class="tiny">이름만 쓰면 ‘선생님’은 저절로 붙어요. 비워 두면 ${isBaseClass() ? "원래 선생님" : "담임·부담임 선생님"}으로 나와요.${serverMode() ? " 저장하면 이 반 친구들 기기에 모두 반영돼요." : ""}</p></div>`;
}
/** 친구 관리: 선물(포인트·티켓·힌트) · 이름 바꾸기 · 지우기 */
function manageCard(L: Player[]) {
  return `<div class="card mng"><h2>👥 친구 관리 <small>${L.length}명</small></h2>
    <button class="pri wide" data-act="adm" data-arg="gift:*" ${L.length ? "" : "disabled"}>🎁 반 친구 모두에게 선물</button>
    <div class="wrap"><table class="mngt"><thead><tr><th>이름</th><th>포인트</th><th>🎟️</th><th>💡</th><th>관리</th></tr></thead>
    <tbody>${L.map((x) => `<tr><td class="nm">${esc(x.n)}</td><td>${N(x.pt)}P</td><td>${N(x.tk)}</td><td>${N(x.bh)}</td><td class="mbtns"><button data-act="adm" data-arg="gift:${x.id}" aria-label="${esc(x.n)} 선물">🎁</button><button data-act="adm" data-arg="ren:${x.id}" aria-label="${esc(x.n)} 이름 바꾸기">✏️</button><button data-act="adm" data-arg="del:${x.id}" aria-label="${esc(x.n)} 지우기">🗑️</button>${hasPw(x.id) ? `<button data-act="adm" data-arg="pwr:${x.id}" aria-label="${esc(x.n)} 그림 비밀번호 다시 정하기">🔑</button>` : ""}</td></tr>`).join("")}</tbody></table></div>
    <p class="tiny">${serverMode() ? "선물은 친구가 다음에 들어오면 받아요(🎁 알림). 이름을 바꾸면 기록은 그대로이고, 친구 기기도 새 이름으로 이어져요." : "이 기기에 있는 친구 기록을 바로 바꿔요."} 🔑을 누르면 그 친구의 그림 비밀번호를 지워서 다음에 들어올 때 새로 정해요.</p></div>`;
}

/** 친구 관리 창 */
export function adminModal(step: "gift" | "ren" | "del" | "pwr", id: string, msg = "") {
  const all = id === "*", p = all ? null : st.P[id];
  if (!all && !p) return "";
  const nm = p ? esc(p.n) : "반 친구 모두";
  const err = msg ? `<p class="admmsg">${esc(msg)}</p>` : "";
  if (step === "gift") return `<div class="mbox adm">
    <h2>🎁 ${nm}에게 선물</h2>
    ${p ? `<p class="tiny">지금: ${N(p.pt)}P · 🎟️ ${N(p.tk)}장 · 💡 ${N(p.bh)}개</p>` : `<p class="tiny">${players().length}명 모두에게 똑같이 줘요</p>`}
    <div class="admq">${[10, 30, 50, 100].map((n) => `<button data-act="admQ" data-arg="pt:${n}">+${n}P</button>`).join("")}<button data-act="admQ" data-arg="tk:1">🎟️ +1</button><button data-act="admQ" data-arg="bh:3">💡 +3</button></div>
    <div class="admin3">
      <label>포인트<input id="admPt" type="number" inputmode="numeric" min="-1000" max="1000" value="0"></label>
      <label>티켓<input id="admTk" type="number" inputmode="numeric" min="-5" max="5" value="0"></label>
      <label>힌트<input id="admBh" type="number" inputmode="numeric" min="-20" max="20" value="0"></label>
    </div>
    <label class="admnote">한마디(선택)<input id="admNote" maxlength="40" placeholder="예) 발표 최고!"></label>
    <p class="tiny">빼기(−)도 돼요. 포인트 ±1000, 티켓 ±5, 힌트 ±20까지(티켓은 최대 ${99}장, 힌트 최대 20개)</p>
    ${err}
    <button class="pri wide" data-act="admGo" data-arg="gift:${id}">선물 보내기</button>
    <button class="ghost wide" data-act="admX">닫기</button></div>`;
  if (step === "ren") return `<div class="mbox adm">
    <h2>✏️ ${nm} 이름 바꾸기</h2>
    <p class="tiny">점수·포인트·꾸민 모습·스티커 등 기록은 그대로예요. 친구는 다음부터 <b>새 이름</b>으로 들어와요.</p>
    <input id="admName" class="acctin" maxlength="8" autocomplete="off" placeholder="새 이름(한글·영문·숫자 8자)" value="${nm}">
    ${err}
    <button class="pri wide" data-act="admGo" data-arg="ren:${id}">이름 바꾸기</button>
    <button class="ghost wide" data-act="admX">닫기</button></div>`;
  if (step === "pwr") return `<div class="mbox adm">
    <h2>🔑 ${nm} 그림 비밀번호</h2>
    <p class="tiny">그림 비밀번호를 지우면 ${nm} 친구가 다음에 들어올 때 <b>새 그림 3개</b>를 정해요. 기록은 그대로예요.</p>
    ${err}
    <button class="pri wide" data-act="admGo" data-arg="pwr:${id}">그림 비밀번호 지우기</button>
    <button class="ghost wide" data-act="admX">닫기</button></div>`;
  return `<div class="mbox adm">
    <h2>🗑️ ${nm} 지우기</h2>
    <ul class="acctl"><li>❌ 캐릭터·점수·아이템·스티커·출석이 모두 지워져요. 되돌릴 수 없어요.</li><li>다른 기기에서도 지워지고 친구 목록에서도 사라져요.</li></ul>
    <label class="acctlab" for="acctName">확인을 위해 이름 <b>${nm}</b>${josa(p!.n, "을/를").slice(p!.n.length)} 똑같이 써 주세요</label>
    <input id="acctName" class="acctin" autocomplete="off" placeholder="${nm}" data-need="${nm}">
    ${err}
    <button class="pri wide dangerb" id="acctGo" data-act="admGo" data-arg="del:${id}" disabled>영원히 지우기</button>
    <button class="ghost wide" data-act="admX">닫기</button></div>`;
}

/** 문제 형식별 정답률 + 아이마다 약한 형식 */
function fmtCard(L: Player[]) {
  const pc = (c: number, t: number) => (t ? Math.round((c / t) * 100) : -1);
  const cell = (v: number) => (v < 0 ? "–" : `<span class="pct ${v >= 80 ? "hi" : v < 50 ? "lo" : ""}">${v}%</span>`);
  const sum = (f: string) => L.reduce((a, x) => [a[0] + (x.fq[f]?.[0] || 0), a[1] + (x.fq[f]?.[1] || 0)], [0, 0]);
  const weak = (x: Player) => {
    const c = FMTS.filter((f) => (x.fq[f]?.[1] || 0) >= 3).map((f) => [f, pc(x.fq[f][0], x.fq[f][1])] as [string, number]).sort((a, b) => a[1] - b[1]);
    return c.length && c[0][1] < 70 ? c.slice(0, 2).filter((v) => v[1] < 70).map((v) => `${FMT_ICON[v[0] as Fmt]} ${FMT_NAME[v[0] as Fmt]} ${v[1]}%`).join(", ") : "—";
  };
  return `<div class="card"><h2>🧩 문제 형식별 정답률 <small>반 전체</small></h2>
    <div class="fmtgrid">${FMTS.map((f) => { const [c, t] = sum(f); return `<div class="fmtc"><span>${FMT_ICON[f as Fmt]}</span><b>${FMT_NAME[f as Fmt]}</b>${cell(pc(c, t))}<small>${t}문제</small></div>`; }).join("")}</div>
    <div class="wrap"><table><thead><tr><th>이름</th><th>어려워하는 형식 (3문제 이상, 70% 미만)</th></tr></thead>
    <tbody>${L.map((x) => `<tr><td class="nm">${esc(x.n)}</td><td class="lt">${weak(x)}</td></tr>`).join("")}</tbody></table></div></div>`;
}

/** 지난 7일(오늘 포함, 왼쪽이 옛날) */
function week(t = today()) { const a = [t]; for (let i = 0; i < 6; i++) a.unshift(prevDay(a[0])); return a; }
const DOW = ["일", "월", "화", "수", "목", "금", "토"];
/** 출석 현황: 최근 7일 */
function attCard(L: Player[]) {
  const t = today(), w = week(t);
  return `<div class="card"><h2>📅 출석 현황 <small>최근 7일</small></h2>
    <div class="wrap"><table><thead><tr><th>이름</th>${w.map((d) => `<th>${d.slice(8)}<small>${DOW[new Date(d + "T12:00:00").getDay()]}</small></th>`).join("")}<th>연속</th><th>스티커</th></tr></thead>
    <tbody>${L.map((x) => { const a = new Set(x.att); return `<tr><td class="nm">${esc(x.n)}</td>${w.map((d) => `<td>${a.has(d) ? "🌟" : "·"}</td>`).join("")}<td>${streakOf(x.att, t)}일</td><td>${x.stk.length}</td></tr>`; }).join("")}</tbody></table></div></div>`;
}

/** 소리 설정(선생님·부모님용) */
function soundCard() {
  const sp = soundPref(), v = getSpeed();
  return `<div class="card sndset"><h2>🔊 소리 설정</h2>
    <div class="setrow"><b>읽어 주는 목소리 빠르기</b><div class="seg">${SPEEDS.map((x, i) => `<button class="${v === i ? "on" : ""}" data-act="vspeed" data-arg="${i}" aria-pressed="${v === i}">${x.name}</button>`).join("")}</div></div>
    <div class="setrow"><b>배경음악</b><div class="seg"><button class="${sp.bgm ? "on" : ""}" data-act="bgm">${sp.bgm ? "켜짐 🎵" : "꺼짐"}</button></div></div>
    <div class="setrow"><b>효과음</b><div class="seg"><button class="${sp.sfx ? "on" : ""}" data-act="sfxT">${sp.sfx ? "켜짐 🔔" : "꺼짐"}</button></div></div>
    <div class="setrow"><b>목소리 톤</b><div class="seg">${TONES.map((x, i) => `<button class="${getTone() === i ? "on" : ""}" data-act="vtone" data-arg="${i}" aria-pressed="${getTone() === i}">${x.name}</button>`).join("")}</div></div>
    ${voicePick("ko", "한국어 목소리")}
    ${voicePick("en", "영어 목소리")}
    <button class="ghost wide" data-act="vtest">🗣️ 목소리 들어 보기</button>
    <p class="tiny">목록에 “고품질”이 없으면<br>기기 설정에서 고품질 음성을 내려받으면 더 자연스러워요.</p></div>`;
}
/** 이 기기의 목소리 고르기(바꾸면 바로 들려줘요) */
function voicePick(lang: "ko" | "en", label: string) {
  const list = voiceList(lang), cur = getVoiceName(lang);
  if (!list.length) return `<div class="setrow"><b>${label}</b><span class="tiny">${lang === "en" ? "미리 녹음한 영어 목소리로 읽어요" : "이 기기에 한국어 음성이 없어요"}</span></div>`;
  const opts = [`<option value="">${lang === "en" ? "자동으로 고르기 (미리 녹음한 또렷한 목소리)" : `자동으로 고르기 (추천: ${esc(list[0].name)})`}</option>`, ...list.map((v) => `<option value="${esc(v.name)}" ${v.name === cur ? "selected" : ""}>${esc(v.name)}${v.natural ? " (고품질)" : ""}</option>`)].join("");
  return `<div class="setrow vrow"><b>${label}</b><select class="vsel" data-vlang="${lang}" aria-label="${label}">${opts}</select></div>`;
}

/** 친구 목록에서 친구를 누르면: 친구가 꾸민 캐릭터(보기만 해요) */
export function friendModal(f: Player) {
  const look = lookOf(f), sets = wornSets(f.eq);
  const catOf = (slot: string) => (CATS.find((c) => (c[1] as string[]).includes(slot)) || ["꾸미기"])[0];
  const worn = Object.values(f.eq).filter((id) => IT[id]);
  const me = f.id === st.me;
  // 친구끼리 단계(Lv.)를 견주지 않게, 모으고 해낸 것만 보여 줘요
  const got: [string, number, string][] = [["🗺️", steps(f).filter((n) => n >= 4).length, "탐험한 곳"], ["📖", readCount(f), "읽은 책"], ["🌟", f.stk.length, "스티커"], ["👗", f.own.length, "아이템"]];
  // ✏️ 학습방: 과목마다 모은 ⭐(기본 + 도전)
  const LS = LV_ALL.map((s): [string, string, number] => [SUBJ_INFO[s].icon, SUBJ_INFO[s].name, [1, 2, 3, 4, 5].reduce((n, l) => n + starsOf(f, s, l) + starsOf(f, s, l, true), 0)]), sum = LS.reduce((n, x) => n + x[2], 0);
  return `<div class="mbox fbox">
    <h2>${me ? "👑 내 캐릭터" : `${esc(f.n)}의 캐릭터`}</h2>
    <div class="fscr"><div class="stagewrap">${stageHtml(look, sets.length > 0, 160, "stage")}</div>
    ${sets.length ? `<p class="fset">✨ ${sets.map((s) => esc(s.name)).join(" · ")} 완성!</p>` : ""}
    <ul class="fgot">${got.map(([i, n, t]) => `<li><span>${i}</span><b>${n}</b><small>${t}</small></li>`).join("")}</ul>
    <h3>학습방에서 모은 별 <small>⭐ ${sum}개</small></h3>
    <ul class="fgot flv">${LS.map(([i, t, n]) => `<li class="${n ? "" : "z"}"><span>${i}</span><b>${n}</b><small>${t}</small></li>`).join("")}</ul>
    <h3>입고 있는 아이템 <small>${worn.length}개</small></h3>
    ${worn.length ? `<div class="fitems">${worn.map((id) => `<div class="fit"><div class="thumb">${thumb(id, f)}</div><small>${esc(catOf(IT[id].slot))}</small><b>${esc(IT[id].name)}</b></div>`).join("")}</div>` : '<p class="sub">아직 아이템을 입지 않았어요. 기본 모습도 멋져요!</p>'}
    </div><button class="pri big wide" data-act="friendX">닫기</button>
  </div>`;
}

export type AcctStep = "set" | "gate" | "menu" | "share" | "reset" | "del" | "bak" | "priv" | "guide" | "more" | "cls" | "out";
/** 지인에게 보내는 소개 글 */
/** 지인에게 소개하기 주소(짧은 주소) */
export const SHARE_URL = "https://buly.kr/GP67Dg0";
export function shareText(withCode: boolean) {
  const url = SHARE_URL;
  return `🗺️ 아이누리 탐험대\n5~7세 아이가 국어·수학·영어·과학·코딩을 놀이처럼 배우는 학습 게임이에요.\n탐험 지도·꾸미기·스티커 모으기로 매일 조금씩! 공부 시간 한도와 쉬는 시간도 있어서 안심이에요.\n👉 ${url}${withCode && st.code ? `\n🔑 우리 반 학급 코드: ${st.code}` : ""}`;
}
/** 한 줄에 하나씩: 이름 + 고르는 칸 */
const parRow = (k: string, name: string, opts: readonly (readonly [string | number, string])[], cur: string | number) =>
  `<label class="parrow"><b>${name}</b><select data-par="${k}">${opts.map(([v, t]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${t}</option>`).join("")}</select></label>`;
const numOpts = (L: number[], lab: (v: number) => string) => L.map((v) => [v, lab(v)] as const);
/**
 * ⚙️ 설정 창: 음악·소리 · 로그아웃 · 반 바꾸기 · 👨‍👩‍👧 부모님 메뉴(어른 확인 → 리포트 · 시간 정하기 · 백업 · 더 보기)
 * reset/del 은 이름을 똑같이 써야 실행돼요
 */
export function acctModal(step: AcctStep, p: Player, q?: { a: number; b: number }) {
  const nm = esc(p.n);
  if (step === "set") {
    const sp = soundPref();
    return `<div class="mbox acct setm">
    <h2>⚙️ 설정</h2>
    <div class="setgrid">
      <button class="setb ${sp.bgm ? "on" : "off"}" data-act="bgm" aria-pressed="${sp.bgm}"><span>🎵</span><b>배경음악</b><small>${sp.bgm ? "켜짐" : "꺼짐"}</small></button>
      <button class="setb ${sp.sfx ? "on" : "off"}" data-act="sfxT" aria-pressed="${sp.sfx}"><span>🔔</span><b>효과음</b><small>${sp.sfx ? "켜짐" : "꺼짐"}</small></button>
      <button class="setb ${litePref() ? "on" : "off"}" data-act="liteT" aria-pressed="${litePref()}"><span>🐢</span><b>효과 줄이기</b><small>${litePref() ? "켜짐" : "꺼짐"}</small></button>
      ${micSupported() ? `<button class="setb ${micPref() ? "on" : "off"}" data-act="micT" aria-pressed="${micPref()}"><span>🎤</span><b>말하기 문제</b><small>${micPref() ? "켜짐" : "꺼짐"}</small></button>` : ""}
    </div>
    <div class="setrow">
      <button class="acctb" data-act="acctStep" data-arg="out"><b>🚪 로그아웃</b><small>다른 친구로 들어가기</small></button>
      ${serverMode() ? `<button class="acctb" data-act="acctStep" data-arg="cls"><b>🏫 반 바꾸기</b><small>다른 반으로 들어가기</small></button>` : ""}
    </div>
    <button class="wide acctb par" data-act="acctStep" data-arg="menu"><b>👨‍👩‍👧 부모님 메뉴 🔒</b><small>성장 리포트 · 시간 정하기</small></button>
    </div>`;
  }
  // 실수로 눌러도 괜찮게 한 번 물어봐요(그대로 있기가 큰 버튼)
  if (step === "cls") return `<div class="mbox acct clsq">
    <h2>🏫 정말 반을 바꿀까요?</h2>
    <p>${st.code === OPEN_CODE ? "다른 반으로 가려면 그 반 코드가 있어야 해요." : "다시 돌아오려면 우리 반 코드를 써야 해요."}<br>${nm}의 기록은 그대로 남아 있어요.</p>
    <button class="pri wide" data-act="acctStep" data-arg="set">아니요, 그대로 있을래요</button>
    <button class="ghost wide" data-act="chgClass">네, 반을 바꿀래요</button></div>`;
  if (step === "out") return `<div class="mbox acct clsq">
    <h2>🚪 정말 나갈까요?</h2>
    <p>다시 들어오려면 <b>똑같은 이름</b>과<br>🔑 그림 비밀번호가 있어야 해요.<br>${nm}의 기록은 그대로 남아 있어요.</p>
    <button class="pri wide" data-act="acctStep" data-arg="set">아니요, 그대로 있을래요</button>
    <button class="ghost wide" data-act="notMe">네, 나갈래요</button></div>`;
  if (step === "gate") return `<div class="mbox acct">
    <h2>👨‍👩‍👧 어른 확인</h2>
    <p class="tiny">부모님(어른)이 풀어 주세요</p>
    <p class="aq" id="aq">${q!.a} × ${q!.b} = ?</p>
    <input id="aqIn" class="acctin" type="text" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="답">
    <p class="tmsgx" id="aqMsg" role="status"></p>
    <button class="pri wide" data-act="parGate">확인</button>
    <button class="ghost wide" data-act="acctStep" data-arg="set">← 설정으로</button></div>`;
  if (step === "menu") {
    const ps = parentSet();
    return `<div class="mbox acct parm">
    <h2>👨‍👩‍👧 부모님 메뉴</h2>
    <button class="wide acctb" data-act="report"><b>📄 ${nm}의 성장 리포트</b></button>
    <div class="parset">
      ${parRow("study", "⏱️ 공부 시간", numOpts(STUDY_OPTS, (v) => (v >= UNL ? "무제한" : v + "분")), ps.study)}
      ${parRow("brk", "🌙 쉬는 시간", numOpts(BREAK_OPTS, (v) => (v ? v + "분" : "안 쉬어요")), ps.brk)}
      ${parRow("play", "🎮 놀이 횟수", numOpts(PLAY_OPTS, (v) => (v >= UNL ? "무제한" : v ? v + "번" : "안 해요")), ps.play)}
    </div>
    <button class="wide acctb" data-act="acctStep" data-arg="bak"><b>💾 기록 백업 · 옮기기</b></button>
    <button class="wide acctb" data-act="acctStep" data-arg="more"><b>⋯ 더 보기</b></button>
    <button class="ghost wide" data-act="acctStep" data-arg="set">← 설정으로</button>
    </div>`;
  }
  if (step === "more") return `<div class="mbox acct morem">
    <h2>⋯ 더 보기</h2>
    <div class="parset">
      ${parRow("refill", "🔄 놀이 채우기", numOpts(REFILL_OPTS, (v) => (v ? v + "분마다" : "바로바로")), parentSet().refill)}
      ${parRow("box", "🔓 놀이방 열기", [["map", "지도 따라"], ["all", "모두 열기"]], boxMode())}
    </div>
    <button class="wide acctb" data-act="acctStep" data-arg="guide"><b>📖 게임 안내</b></button>
    <button class="wide acctb" data-act="acctStep" data-arg="share"><b>💌 지인에게 소개하기</b></button>
    <button class="wide acctb" data-act="acctStep" data-arg="priv"><b>🛡️ 개인정보 안내</b></button>
    <button class="wide acctb danger" data-act="acctStep" data-arg="reset"><b>🔄 처음부터 다시 하기</b></button>
    <button class="wide acctb danger" data-act="acctStep" data-arg="del"><b>🗑️ 캐릭터 지우기</b></button>
    <button class="ghost wide" data-act="acctStep" data-arg="menu">← 부모님 메뉴</button></div>`;
  if (step === "guide") return `<div class="mbox acct kguide">
    <h2>📖 게임 안내</h2>
    <ul class="acctl">
      <li>🚀 <b>모험</b>: 섬 여섯 곳을 다니며 이야기 속 문제를 풀어요. 섬을 다 깨면 별 조각을 받아요.</li>
      <li>✏️ <b>학습방</b>: 과목마다 5단계예요. ${LV_PASS}점을 넘을 때마다 ⭐ 하나, 단계마다 다섯 개까지 모아요.</li>
      <li>📖 <b>이야기 책방</b>: 한글·영어로 읽어 주는 그림책이에요. 세계 명작 · 전래동화처럼 방을 골라서 들어가요.</li>
      <li>🎮 <b>놀이방</b>: 🎟️ 티켓 1장으로 한 번 놀아요. 잘못 눌러서 10초 안에 그만두면 티켓을 돌려줘요. 모험 · 책 · 학습방을 하면 놀이가 하나씩 열려요. 티켓은 선생님 미션과 오늘의 ⭐ 목표로 받아요. 문제를 읽지 않고 찍으면 못 받아요.</li>
      <li>🥚 <b>누리</b>: 문제를 풀어 모은 💰 포인트로 밥을 주면 자라요. 간식을 너무 많이 주거나 돌보지 않으면 아파요.</li>
      <li>🛍️ <b>상점 · 스티커북</b>: 섬과 마을을 통과하면 새 물건이 열려요. 포인트로 사거나, 책 · 별 · 위인 · 출석 · 스티커로 🏅 도전 선물을 받아요(문제를 다 풀면 나오는 🎁 상자나 상점에서).</li>
    </ul>
    <details class="rwguide"><summary>🎁 무엇을 하면 무엇을 받나요?</summary><ul class="acctl">${[...Object.values(ACTIVITY).map((a) => [a.icon, a.name, a.gives]), ...DAILY].map(([i, n, g]) => `<li>${i} <b>${n}</b>: ${g}</li>`).join("")}</ul></details>
    <button class="ghost wide" data-act="acctStep" data-arg="more">← 더 보기</button></div>`;
  if (step === "share") return `<div class="mbox acct">
    <h2>💌 지인에게 소개하기</h2>
    <p class="tiny">아래 글을 카카오톡·문자로 보내요</p>
    <pre class="sharepv" id="shTxt">${esc(shareText(false))}</pre>
    ${serverMode() && st.code ? `<label class="shcode"><input type="checkbox" id="shCode" data-act="shCode"> 우리 반 학급 코드도 함께 보내기<small>같은 반 친구 부모님께만 보내 주세요</small></label>` : ""}
    <p class="rmsg" id="shMsg" role="status"></p>
    <button class="pri wide" data-act="shareApp">📤 보내기</button>
    <button class="ghost wide" data-act="acctStep" data-arg="more">← 더 보기</button></div>`;
  if (step === "bak") return `<div class="mbox acct bakm">
    <h2>💾 기록 백업 · 이어하기</h2>
    <p class="tiny">휴대폰을 바꾸거나 브라우저 기록을 지우면 이 기기의 기록이 사라질 수 있어요. 가끔 백업해 두세요.</p>
    <h3 class="seth">📤 ${nm} 기록 저장하기</h3>
    <div class="bakrow"><button class="pri" data-act="bakFile">📁 파일로 저장</button><button class="pri" data-act="bakCode">🔤 이어하기 코드</button></div>
    <div id="bakOut" class="bakout"></div>
    <h3 class="seth">📥 다른 기기의 기록 불러오기</h3>
    <textarea id="bakIn" class="bakin" rows="3" placeholder="이어하기 코드를 붙여 넣어요" autocomplete="off" spellcheck="false"></textarea>
    <div class="bakrow"><button class="pri" data-act="bakLoad">✅ 코드로 불러오기</button><label class="pri filebtn">📁 파일 고르기<input type="file" id="bakFileIn" accept=".json,application/json,text/plain" hidden></label></div>
    <p class="rmsg" id="bakMsg" role="status"></p>
    <p class="tiny">🔒 이름 · 점수 · 학습 기록이 들어 있어요.<br>믿을 만한 곳에만 보관해 주세요(서버로는 안 보내요).</p>
    <button class="ghost wide" data-act="acctStep" data-arg="menu">← 부모님 메뉴</button></div>`;
  if (step === "priv") return privacyBox(`<button class="ghost wide" data-act="acctStep" data-arg="more">← 더 보기</button>`);
  const reset = step === "reset";
  return `<div class="mbox acct">
    <h2>${reset ? "🔄 정말 처음부터 할까요?" : "🗑️ 정말 지울까요?"}</h2>
    ${reset
      ? `<ul class="acctl"><li>❌ 지워져요: XP ${N(p.xp)} · 별 ${N(p.stars)} · 포인트 ${N(p.pt)}P · 레벨 · 탐험 지도 · 산 옷·아이템 · 스티커 · 출석 도장 · 동물 친구 · 그림 · 복습 문제</li><li>✅ 남아요: 이름(${nm})</li></ul>`
      : `<ul class="acctl"><li>❌ ${nm} 캐릭터, 점수, 아이템, 스티커, 출석, 그림이 모두 지워져요.</li><li>친구 목록에서도 사라져요. 다른 기기에서도 지워져요.</li><li>같은 이름으로 들어오면 새 캐릭터로 처음부터 시작해요.</li></ul>`}
    <label class="acctlab" for="acctName">확인을 위해 이름 <b>${nm}</b>${josa(p.n, "을/를").slice(p.n.length)} 똑같이 써 주세요</label>
    <input id="acctName" class="acctin" autocomplete="off" placeholder="${nm}" data-need="${nm}">
    <button class="pri wide ${reset ? "" : "dangerb"}" id="acctGo" data-act="acctGo" data-arg="${step}" disabled>${reset ? "처음부터 하기" : "영원히 지우기"}</button>
    <button class="ghost wide" data-act="acctStep" data-arg="more">← 더 보기</button></div>`;
}

/** 📄 성장 리포트(부모님용): 요즘 한 일 · 과목별 정답률 · 잘하는 것 · 함께 연습할 것 — 한 화면에 핵심만 */
export function reportModal(p: Player) {
  const r = buildReport(p);
  return `<div class="mbox report">
    <h2>📄 ${esc(r.name)}의 성장 리포트</h2>
    <div class="rtiles">${reportTiles(r).map(([ic, nm, v]) => `<div><span>${ic}</span><b>${v}</b><small>${nm}</small></div>`).join("")}</div>
    <h3>📊 과목별 정답률</h3>
    <div class="rbars">${r.subj.map((s) => `<div class="rbar ${s.pct < 0 ? "na" : ""}"><span class="rl">${s.icon} ${s.name}</span><span class="rt"><i style="width:${Math.max(0, s.pct)}%"></i></span><b>${s.pct < 0 ? "조금 더 풀면" : s.pct + "%"}</b></div>`).join("")}</div>
    ${r.good.length ? `<h3>⭐ 잘하고 있어요</h3><div class="rgood">${r.good.map((s) => `<span>${s.icon} ${s.name}</span>`).join("")}</div>` : ""}
    <h3>${r.weak.length ? "🌱 함께 연습해요" : "🏠 집에서 이런 놀이 어때요?"}</h3>
    <div class="rtips">${(r.weak.length ? r.weak : [r.play]).map((s) => `<p><b>${s.icon} ${s.name}</b>${s.tip}</p>`).join("")}</div>
    <p class="rmsg" id="rmsg" role="status"></p>
    <button class="pri wide" data-act="repShare" data-arg="${p.id}">📤 카톡·문자로 보내기</button>
    <button class="ghost wide" data-act="repX">닫기</button>
  </div>`;
}

/** 📢 업데이트 소식(이 업데이트 뒤 처음 들어온 친구에게 한 번만) */
export const NEWS_VER = "30";
/** 📢 업데이트 소식(이번 소식 + 예전에 못 본 소식) */
export function newsModal(prev = "") {
  const seen = prev ? Number(prev) || 0 : Infinity; // 처음 온 친구에게는 지난 소식을 보여 주지 않아요
  const L = [
    ["🏅", "<b>도전 선물</b>: 책을 읽고, 별을 모으고, 위인을 만나면 멋진 옷과 친구를 <b>그냥 받아요</b>!"],
    ["🗺️", "상점과 놀이방이 <b>마을 · 섬을 통과할 때마다</b> 새로 열려요 · 🌈 골고루 공부하면 포인트가 더!"],
    ["🥚", "<b>누리 키우기</b>: 이제 <b>밥과 간식</b>을 먹으면 자라요. 가는 길에 <b>🎁 간식 상자</b>!"],
    ["🍚", "<b>누리 돌보기</b>: 밥 · 간식 · 🚽 화장실 · ⚽ 놀이! 안 돌보면 🤒 아파서 💉 주사를 맞아요"],
    ["🌈", "스티커에 <b>특별·희귀·레어·전설</b> 등급이 생겼어요. 반짝반짝, 잘 안 나와요!"],
    ["👫", "<b>친구</b> 탭에서 함께하는 친구들이 <b>어떻게 꾸몄는지</b> 구경해요"],
    ["🎤", "<b>영어 말하기</b> 문제가 많아졌어요 · 그린 그림을 누르면 <b>크게 🔍</b>"]
  ];
  if (seen < 27) L.push(["📖", "지난 소식: 명작·옛이야기를 끝까지 다시 쓰고, 한국어도 녹음 목소리로 읽어 줘요"]);
  if (seen < 26) L.push(["🏰", "지난 소식: 그림책방에 세계 명작·우리 옛이야기 12권"]);
  if (seen < 25) L.push(
    ["🧸", "글은 줄이고 <b>그림</b>은 크게! 선생님 얼굴을 누르면 미션을 <b>🔊 읽어 줘요</b>"],
    ["🚀", "<b>출발하기</b>를 누르면 탐험 지도로 가요 · 학습방은 <b>📚 과목 / 🌈 주제</b>로 나눴어요"],
    ["📖", "줄인 설명은 <b>⚙️ 설정 → 부모님 메뉴 → 더 보기 → 📖 게임 안내</b>에 모았어요"]
  );
  if (seen < 24) L.push(["🏠", "지난 소식: 새 홈 · 학습방·놀이방·그림책방 · 아래 탭"]);
  if (seen < 23) L.push(["📖", "지난 소식: 한·영 그림책 · 영어 듣기·읽기·쓰기·말하기 새 문제 · 결과 화면 정리"]);
  if (seen < 22) L.push(["📚", "지난 소식: 그림책 읽기 · 🥚 누리 · 📅 주간 도전 · 그림책 그림 · 🎙️ 영어 녹음 목소리 · 💾 기록 백업"]);
  if (seen < 21) L.push(["🧩", "지난 소식: 그림책 놀이방 · 밑그림 72가지 · 그림 퍼즐"]);
  if (seen < 20) L.push(["🔬", "지난 소식: 과학·예체능·코딩 1~5단계 · ⭕❌ 문제 · 첫 오답 힌트 · 영어로 묻고 🇰🇷 한국어 도움"]);
  if (seen < 18) L.push(["✏️", "지난 소식: 끝까지 쓰는 따라 쓰기 · 말하기 문제 🎤 · 그림 비밀번호 🔑 · 학습지처럼 차근차근 문제"]);
  if (seen < 17) L.push(["📚", "지난 소식: 과목별 연습 <b>1~5단계</b> · 단계 메달·👑 왕관·박사 스티커 · 탐험 지도 섬별 수준"]);
  if (seen < 16) L.push(["🔊", "지난 소식: 읽는 보기가 빛나요 · 힌트 두 번 · 세트 효과 · 스티커 크게 보기 · 부모님 메뉴 무제한"]);
  if (seen < 15) L.push(
    ["🧭", "<b>탐험을 떠나자!</b>가 본게임이에요. 연습장은 포인트 절반 + ✏️ 연습 도장"]
  );
  if (seen < 14) L.push(["🔍", "퀴즈를 꼼꼼히 다시 살펴봤어요: 영어 문제의 그림·보기·말투를 다듬었어요"]);
  if (seen < 13) L.push(
    ["⚙️", "캐릭터 왼쪽 <b>⚙️ 설정</b> 버튼에 음악·소리·로그아웃·부모님 메뉴가 모였어요"],
    ["👨‍👩‍👧", "<b>부모님 메뉴</b>: 성장 리포트 · 공부 시간·쉬는 시간 · 놀이방 횟수 정하기 · 지인에게 소개하기 · 기록 관리"],
    ["🎨", "남자 친구는 파란 하늘에 공룡·자동차, 여자 친구는 분홍 하늘에 공주·궁전 바탕화면!"],
    ["🎶", "배경음악 5곡 추가! 소풍 가는 길 · 꼬마 행진 · 회전목마 · 우주 탐험 · 바닷가 산책"],
    ["😊", "꾸미기에 <b>얼굴</b>이 생겼어요: 얼굴형 · 눈 모양 · 입 모양을 바꿔요 (화장은 <b>메이크업</b>으로)"]
  );
  if (seen < 12) L.push(["🤖", "지난 소식: 코딩 · 시간·달력 · 돈·가게 놀이 · 직업 탐험 · 스티커 46종 · 깜짝 상자"]);
  return `<div class="mbox news">
    <div class="newsic">📢</div>
    <h2>새로운 소식이 있어요!</h2>
    <ul class="newsl">${L.map(([i, t]) => `<li><span>${i}</span><p>${t}</p></li>`).join("")}</ul>
    <button class="pri big wide" data-act="newsOk">알겠어요! 👍</button>
  </div>`;
}

/** 선생님 화면 비밀번호 */
export function tlockView(msg = "") {
  const first = !serverMode() && !hasLocalPin();
  return `<div class="card center tlock">
    <div class="tlockic">🔒</div>
    <h2>관리자 화면</h2>
    <p class="tiny">${first ? "이 기기에서 처음 열어요. 어른만 아는 비밀번호를 정해 주세요. (4~12자)" : "관리자 비밀번호를 입력해 주세요."}</p>
    <input id="tpin" class="inp" type="password" autocomplete="off" placeholder="${first ? "새 비밀번호" : "비밀번호"}" maxlength="12">
    ${first ? '<input id="tpin2" class="inp" type="password" autocomplete="off" placeholder="한 번 더" maxlength="12">' : ""}
    ${device() ? "" : `<label class="devck"><input id="tdev" type="checkbox"><span>📱 <b>내 기기예요</b><small>다음부터 비밀번호 없이 바로 관리자로 시작해요</small></span></label>`}
    ${msg ? `<p class="tmsgx">${esc(msg)}</p>` : ""}
    <button class="pri big wide" data-act="tpin">${first ? "비밀번호 정하고 열기" : "열기"}</button>
    <button class="ghost wide" data-act="tcancel">돌아가기</button>
  </div>`;
}

/** 스티커 크게 보기 */
export function stickerModal(id: string) {
  const s = STK_BY[id];
  if (!s) return "";
  const gn = STK_GROUP.find(([g]) => g === s[3])?.[1] ?? "";
  const t = sTier(id);
  return `<div class="mbox stkzoom t${Math.max(0, t)}" data-act="stkX">
    <div class="stkart">${stkPic(id)}</div>
    <h2>${s[2]}</h2>
    <p class="tiny">${t >= 1 ? `<span class="tierchip t${t}">${S_TN[t]}</span> ` : ""}${gn}</p>
    <button class="pri wide" data-act="stkX">닫기</button>
  </div>`;
}
