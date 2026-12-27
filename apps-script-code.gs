/**
 * 아이누리 탐험대 — 구글 시트 서버 (Google Apps Script 웹앱)
 *
 * 설치 방법은 README.md 의 "구글 시트 연결" 을 보세요.
 *
 * ▶ 학급 코드 바꾸기
 *   1) [프로젝트 설정(톱니바퀴)] → [스크립트 속성] → 속성 CLASS_CODE 의 값을 바꾸면 돼요. (추천)
 *   2) 스크립트 속성이 없으면 아래 DEFAULT_CODE 를 사용해요.
 *   코드를 바꾼 뒤에는 아이들 기기에서 새 코드를 한 번 입력해야 해요.
 *
 * ▶ 다른 반 추가하기(같은 게임을 다른 반 친구들도 따로 쓰기)
 *   [스크립트 속성]에 속성 CLASSES 를 만들고 값에 "반이름=코드" 를 쉼표(,)로 이어서 써요.
 *     예) 해님반=sun2027, 별님반=star2027
 *   - 반마다 시트(players_해님반 …)·순위·지운 캐릭터 목록이 따로예요. 기존 반(CLASS_CODE)은 그대로 players 시트를 써요.
 *   - 기존 반 이름은 속성 CLASS_NAME(예: 파랑새반)으로 정하면 앱 제목 아래에 보여요.
 *   - 선생님 비밀번호: 반마다 TEACHER_PIN_반이름(예: TEACHER_PIN_해님반)을 만들 수 있어요. 없으면 TEACHER_PIN 을 같이 써요.
 *   - 반을 추가할 때는 다시 배포하지 않아도 돼요(이 코드로 한 번만 배포해 두면 돼요).
 *
 * ▶ 🌈 모두의반(공동 학습반): 학급 코드 없이 누구나 들어오는 반이에요. 코드는 'together'(시트 players_모두의반).
 *   선생님 비밀번호는 TEACHER_PIN 을 같이 써요. 끄려면 스크립트 속성 OPEN_CLASS 를 off 로 해요.
 *
 * ▶ ➕ 앱에서 반 만들기: 처음 화면에서 반 이름과 선생님 비밀번호(숫자 4~8자리)를 정하면 새 학급 코드를 만들어 줘요.
 *   만든 반은 스크립트 속성 MADE_CLASSES("반이름=코드, …")에, 비밀번호는 TEACHER_PIN_반이름 에 저장돼요.
 *   하루 30개 · 모두 200개까지. 끄려면 스크립트 속성 MAKE_CLASS 를 off 로 해요.
 *
 * API
 *   GET  ?mk=1&n=반이름&pin=숫자4~8자리 → { ok, code, name } 새 반 만들기
 *   GET  ?k=학급코드             → { players: { id: 플레이어문서, ... } }  (코드가 틀리면 { error: "code" })
 *   POST {"c":학급코드,"id":..,"d":{...}}  (text/plain) → 내 기록 저장
 *   GET  ?k=학급코드&pin=비밀번호  → { pin: true/false }  선생님 화면 열기(스크립트 속성 TEACHER_PIN)
 *        10분에 5번 넘게 틀리면 잠깐 막아요 → { pin: false, wait: true }
 *   GET  ?k=학급코드&pin=비밀번호&op=…  → 선생님 관리(비밀번호가 맞아야 해요)
 *        op=tea&t0=이름&t1=이름 → 이 반 선생님 이름(앱 선생님 화면에서 정해요. 속성 TEACHERS / TEACHERS_반이름)
 *        op=cls&id=*  → { classes: [[코드, 반이름], …] } 모든 반 목록(TEACHER_PIN 이 맞을 때만. 📱 내 기기 관리자가 써요)
 *        op=give&id=아이id(* = 반 전체)&pt=&tk=&bh=&note=  포인트·티켓·힌트 선물(빼기도 돼요)
 *        op=ren&id=아이id&n=새이름&to=새id                이름 바꾸기(기록은 그대로)
 *        op=del&id=아이id                                 캐릭터 지우기
 *   POST {"c":학급코드,"id":..,"del":1}       (text/plain) → 캐릭터 지우기
 *        지운 id는 60일 동안 기억해서, 다른 기기에 남은 옛 기록이 다시 저장되지 않게 막아요.
 *        (같은 이름으로 새로 시작하면 다시 만들어져요)
 */
var DEFAULT_CODE = 'ainuri';
var SHEET_NAME = 'players';
var HEAD = ['id', '이름', '경험치', '별', '포인트', '한글레벨', '수학레벨', '정답 수', '완료 단계', '지도 진행', '마지막 저장', 'data'];
var SEEN_LIMIT = 1500;
var OPEN_CODE = 'together', OPEN_NAME = '모두의반';
var MAKE_DAY = 30, MAKE_MAX = 200;

function classCode_() {
  var p = PropertiesService.getScriptProperties().getProperty('CLASS_CODE');
  return String(p || DEFAULT_CODE).trim();
}

/** 반 목록: 기존 반(CLASS_CODE → players 시트) + 스크립트 속성 CLASSES("반이름=코드, …") */
function classes_() {
  var props = PropertiesService.getScriptProperties();
  var L = [{ code: classCode_(), name: String(props.getProperty('CLASS_NAME') || '').trim().slice(0, 20), sheet: SHEET_NAME, sfx: '' }];
  if (String(props.getProperty('OPEN_CLASS') || '').trim() !== 'off' && L[0].code !== OPEN_CODE) L.push({ code: OPEN_CODE, name: OPEN_NAME, sheet: SHEET_NAME + '_' + OPEN_NAME, sfx: '_' + OPEN_NAME, open: true });
  var parts = (String(props.getProperty('CLASSES') || '') + ',' + String(props.getProperty('MADE_CLASSES') || '')).split(/[,\n]/);
  for (var i = 0; i < parts.length; i++) {
    var kv = parts[i].split('=');
    if (kv.length !== 2) continue;
    var name = kv[0].replace(/[^가-힣a-zA-Z0-9]/g, '').slice(0, 20), code = kv[1].trim();
    if (!name || !code) continue;
    var dup = false;
    for (var j = 0; j < L.length; j++) if (L[j].code === code || L[j].name === name) dup = true;
    if (!dup) L.push({ code: code, name: name, sheet: SHEET_NAME + '_' + name, sfx: '_' + name });
  }
  return L;
}
/** 코드 → 반(없으면 null) */
function classOf_(c) {
  c = String(c || '').trim();
  if (!c) return null;
  var L = classes_();
  for (var i = 0; i < L.length; i++) if (L[i].code === c) return L[i];
  return null;
}

function sheet_(cls) {
  var name = (cls && cls.sheet) || SHEET_NAME;
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#ffe3f0');
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* ── 입력값 정제: 공개 정보는 이름과 학습 성과로만 제한해요 ── */
function cleanName_(x) { return String(x == null ? '' : x).replace(/[^가-힣a-zA-Z0-9]/g, '').slice(0, 8); }
function num_(v, lo, hi) { v = Math.round(Number(v)); if (!isFinite(v)) v = 0; return Math.max(lo, Math.min(hi, v)); }
function pair_(v) { return (v && v.length === 2) ? [num_(v[0], 0, 1e7), num_(v[1], 0, 1e7)] : [0, 0]; }
function strArr_(a, maxLen, maxItems) {
  if (!(a instanceof Array)) return [];
  var out = [];
  for (var i = 0; i < a.length; i++) if (typeof a[i] === 'string' && a[i].length <= maxLen && /^[0-9a-zA-Z_]+$/.test(a[i])) out.push(a[i]);
  return out.slice(-maxItems);
}
function clean_(d) {
  d = d || {};
  var q = d.q || {};
  var eq = {};
  if (d.eq && typeof d.eq === 'object') for (var k in d.eq) if (/^[a-z]{2}$/.test(k) && typeof d.eq[k] === 'string' && /^[a-z]_[a-z]+$/.test(d.eq[k])) eq[k] = d.eq[k];
  // 문제 형식별 정답률 [처음 시도 정답, 푼 수]
  var fq = {}, FM = ['mc', 'trace', 'match', 'order', 'tiles', 'sort', 'keypad', 'findall', 'listen', 'speak'];
  if (d.fq && typeof d.fq === 'object') for (var f = 0; f < FM.length; f++) if (d.fq[FM[f]]) fq[FM[f]] = pair_(d.fq[FM[f]]);
  // 출석한 날(YYYY-MM-DD, 최근 60일)
  var att = [];
  if (d.att instanceof Array) for (var a = 0; a < d.att.length && a < 400; a++) if (typeof d.att[a] === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.att[a]) && att.indexOf(d.att[a]) < 0) att.push(d.att[a]);
  att = att.sort().slice(-60);
  return {
    n: cleanName_(d.n), g: d.g === 'f' ? 'f' : 'm',
    xp: num_(d.xp, 0, 1e9), pt: num_(d.pt, 0, 1e9), stars: num_(d.stars, 0, 1e7),
    hL: num_(d.hL || 1, 1, 5), mL: num_(d.mL || 1, 1, 5),
    hc: num_(d.hc, 0, 1e7), ht: num_(d.ht, 0, 1e7), mc: num_(d.mc, 0, 1e7), mt: num_(d.mt, 0, 1e7),
    q: { e: pair_(q.e), s: pair_(q.s), a: pair_(q.a) },
    done: num_(d.done, 0, 1e7), pg: num_(d.pg, 0, 200),
    own: strArr_(d.own, 20, 500), eq: eq,
    ocol: /^#[0-9a-fA-F]{6}$/.test(d.ocol || '') ? d.ocol : '',
    seen: strArr_(d.seen, 40, SEEN_LIMIT),
    day: String(d.day || '').slice(0, 10), th: d.th ? 1 : 0, tm: d.tm ? 1 : 0, tj: d.tj ? 1 : 0,
    ts: num_(d.ts, 0, 1e13), wk: String(d.wk || '').slice(0, 10), wx: num_(d.wx, 0, 1e9),
    fq: fq, tk: num_(d.tk, 0, 99), stk: strArr_(d.stk, 4, 300).filter(function (x) { return /^[a-z][a-z0-9]{1,3}$/.test(x); }), att: att,
    dg: num_(d.dg, 0, 99), gk: d.gk ? 1 : 0, rz: num_(d.rz, 0, 1e13), gs: num_(d.gs, 0, 1e13),
    bh: num_(d.bh, 0, 20), ac: num_(d.ac, 0, 100000),
    // 지역별 통과 단계(지역마다 0~4 숫자 한 글자)
    rg: /^[0-4]{1,60}$/.test(String(d.rg || '')) ? String(d.rg) : '',
    // 과목별 연습 1~5단계(영어 고른 단계 + 단계별 기록 15칸)
    lp: /^[1-5][0-3]{15}$/.test(String(d.lp || '')) ? String(d.lp) : '',
    // 과학·예체능·코딩 1~5단계(고른 단계 3칸 + 단계별 기록 15칸)
    lh: /^[01]{6}[0-3]{30}$/.test(String(d.lh || '')) ? String(d.lh) : '',
    ls: /^[0-5]{60}$/.test(String(d.ls || '')) ? String(d.ls) : '',
    lq: /^[1-5]{3}[0-3]{15}$/.test(String(d.lq || '')) ? String(d.lq) : ''
  };
}

/** 지운 캐릭터 목록 { id: 지운 시각 } (60일 지나면 잊어요) */
function tomb_(cls) {
  var t = {};
  try { t = JSON.parse(PropertiesService.getScriptProperties().getProperty('DELETED' + ((cls && cls.sfx) || '')) || '{}') || {}; } catch (err) { t = {}; }
  var now = Date.now(), out = {};
  for (var k in t) if (/^p[0-9a-z]{1,10}$/.test(k) && now - Number(t[k]) < 60 * 864e5) out[k] = Number(t[k]);
  return out;
}
function saveTomb_(t, cls) { PropertiesService.getScriptProperties().setProperty('DELETED' + ((cls && cls.sfx) || ''), JSON.stringify(t)); }

/** 선생님 비밀번호 확인 */
function checkPin_(pin, cls) {
  var props = PropertiesService.getScriptProperties(), sfx = (cls && cls.sfx) || '';
  var want = String((sfx && props.getProperty('TEACHER_PIN' + sfx)) || props.getProperty('TEACHER_PIN') || '').trim();
  if (!want) return { pin: false, unset: true };
  var cache = CacheService.getScriptCache();
  var fails = Number(cache.get('pinfail' + sfx) || 0);
  if (fails >= 5) return { pin: false, wait: true };
  if (String(pin).trim() === want) return { pin: true };
  cache.put('pinfail' + sfx, String(fails + 1), 600);
  return { pin: false };
}

/* ══════════ 🔑 그림 비밀번호(아이마다 그림 3개) ══════════
 * 기록 시트와 따로 스크립트 속성 PW(반마다 PW_해님반 …)에 { id: 암호 } 로 보관해요.
 * 친구 목록(doGet)에는 암호를 절대 내보내지 않고, 비밀번호가 있는 아이 id 만 알려 줘요. */
function pwKey_(cls) { return 'PW' + ((cls && cls.sfx) || ''); }
function pwMap_(cls) {
  var t = {};
  try { t = JSON.parse(PropertiesService.getScriptProperties().getProperty(pwKey_(cls)) || '{}') || {}; } catch (err) { t = {}; }
  return t;
}
function savePw_(cls, t) { PropertiesService.getScriptProperties().setProperty(pwKey_(cls), JSON.stringify(t)); }
function pwOk_(h) { return /^[0-9a-f]{8,16}$/.test(String(h || '')); }
/** 그림 비밀번호 확인(틀리면 5번까지, 그다음은 5분 쉬어요) / 처음 정하기 */
function pwCall_(cls, e) {
  var id = String(e.parameter.id || '');
  if (!/^p[0-9a-z]{1,10}$/.test(id)) return { error: 'id' };
  var cache = CacheService.getScriptCache(), ck = 'pwfail' + ((cls && cls.sfx) || '') + id;
  if (e.parameter.pwc !== undefined) {
    var want = pwMap_(cls)[id];
    if (!want) return { pw: 'none' };
    var fails = Number(cache.get(ck) || 0);
    if (fails >= 5) return { pw: 'wait' };
    if (String(e.parameter.pwc) === want) { cache.remove(ck); return { pw: 'ok' }; }
    cache.put(ck, String(fails + 1), 300);
    return { pw: 'bad' };
  }
  var h = String(e.parameter.pws || '');
  if (!pwOk_(h)) return { error: 'pw' };
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return { error: 'busy' };
  try {
    var t = pwMap_(cls);
    if (t[id]) return { pw: 'has' }; // 이미 정했어요(바꾸려면 선생님이 먼저 지워 줘요)
    t[id] = h; savePw_(cls, t);
    return { pw: 'set' };
  } finally { lock.releaseLock(); }
}

function doGet(e) {
  // 학급 코드는 ?k= 로 받아요(c 는 Apps Script 예약 이름). 예전 앱(?c=)도 받아요.
  if (e && e.parameter && e.parameter.mk !== undefined) return json_(makeClass_(e.parameter));
  var c = String((e && e.parameter && (e.parameter.k || e.parameter.c)) || '').trim();
  var cls = classOf_(c);
  if (!cls) return json_({ error: 'code' });
  if (e.parameter.pin !== undefined) {
    var pr = checkPin_(e.parameter.pin, cls);
    if (!e.parameter.op) return json_(pr);
    if (!pr.pin) return json_({ error: 'pin', wait: !!pr.wait });
    return json_(admin_(cls, e.parameter));
  }
  if (e.parameter.pwc !== undefined || e.parameter.pws !== undefined) return json_(pwCall_(cls, e));
  var sh = sheet_(cls);
  var last = sh.getLastRow();
  var players = {};
  if (last > 1) {
    var rows = sh.getRange(2, 1, last - 1, HEAD.length).getValues();
    for (var i = 0; i < rows.length; i++) {
      var id = String(rows[i][0]);
      if (!/^p[0-9a-z]{1,10}$/.test(id)) continue;
      try { players[id] = JSON.parse(rows[i][HEAD.length - 1]); } catch (err) { /* 망가진 줄은 건너뛰어요 */ }
    }
  }
  return json_({ players: players, deleted: tomb_(cls), renamed: renamed_(cls), grants: grantsBy_(cls, null), at: Date.now(), cls: cls.name, tea: teachers_(cls), pwv: 1, pwk: Object.keys(pwMap_(cls)) });
}

function doPost(e) {
  var body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ error: 'json' }); }
  var cls = body ? classOf_(body.c) : null;
  if (!cls) return json_({ error: 'code' });
  var id = String(body.id || '');
  if (!/^p[0-9a-z]{1,10}$/.test(id)) return json_({ error: 'id' });
  var del = !!body.del;
  var d = del ? null : clean_(body.d);
  if (!del && !d.n) return json_({ error: 'name' });

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return json_({ error: 'busy' });
  try {
    var sh = sheet_(cls);
    var tomb = tomb_(cls);
    if (del) {
      var lastD = sh.getLastRow();
      if (lastD > 1) {
        var idsD = sh.getRange(2, 1, lastD - 1, 1).getValues();
        for (var j = idsD.length - 1; j >= 0; j--) if (String(idsD[j][0]) === id) sh.deleteRow(j + 2);
      }
      tomb[id] = Date.now();
      saveTomb_(tomb, cls);
      return json_({ ok: true, deleted: id });
    }
    // 선생님이 이름을 바꾼 옛 id 는 받지 않아요(그 기기는 다음에 불러올 때 새 이름으로 이어져요)
    if (renamed_(cls)[id]) return json_({ ok: false, error: 'renamed' });
    if (tomb[id]) {
      // 지우기 전에 만들어진 옛 기록은 받지 않아요. 지운 뒤에 새로 시작한 기록이면 다시 받아요.
      if (d.ts <= tomb[id]) return json_({ ok: false, error: 'deleted' });
      delete tomb[id];
      saveTomb_(tomb, cls);
    }
    var last = sh.getLastRow();
    var rowNo = -1, old = null;
    if (last > 1) {
      var ids = sh.getRange(2, 1, last - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) { rowNo = i + 2; break; }
    }
    if (rowNo > 0) {
      try { old = JSON.parse(sh.getRange(rowNo, HEAD.length).getValue()); } catch (err) { old = null; }
      if (old) {
        var oRz = num_(old.rz, 0, 1e13), oDone = num_(old.done, 0, 1e7), oXp = num_(old.xp, 0, 1e9);
        // 초기화하기 전의 옛 기록은 받지 않아요
        if (oRz > d.rz) return json_({ ok: false, stale: true });
        // 진행이 더 적은 기록(새 기기에서 처음 만든 빈 기록 등)은 초기화가 아니면 덮어쓰지 않아요
        if (d.rz <= oRz && (oDone > d.done || (oDone === d.done && oXp > d.xp && num_(old.ts, 0, 1e13) > d.ts))) return json_({ ok: false, stale: true });
      }
    }
    // 선생님 선물 중 이 기기가 아직 못 받은 것을 더해요(오래된 기기가 저장해도 선물이 사라지지 않게)
    applyGrants_(d, grantsBy_(cls, id)[id] || []);
    var correct = d.hc + d.mc + d.q.e[0] + d.q.s[0] + d.q.a[0];
    var data = JSON.stringify(d);
    // 시트 한 칸은 5만 자까지: 길면 '본 문제' 기록만 줄여요(아이템 · 스티커는 그대로)
    for (var keep = 800; data.length > 45000 && keep >= 50; keep = Math.floor(keep / 2)) { d.seen = d.seen.slice(-keep); data = JSON.stringify(d); }
    var row = [id, d.n, d.xp, d.stars, d.pt, d.hL, d.mL, correct, d.done, d.pg, new Date(), data];
    if (rowNo > 0) sh.getRange(rowNo, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

/* ══════════ 선생님 관리: 선물(포인트·티켓·힌트) · 이름 바꾸기 · 지우기 ══════════ */
var GRANT_DAYS = 60;
/** 선물 기록 시트(반마다 따로): id, 번호(시각), 포인트, 티켓, 힌트, 메모, 날짜 */
function grantSheet_(cls) {
  var name = 'grants' + ((cls && cls.sfx) || '');
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(['id', '번호', '포인트', '티켓', '힌트', '메모', '날짜']);
  return sh;
}
/** 최근 선물 { id: [[번호, 포인트, 티켓, 힌트, 메모], …] } (only 가 있으면 그 아이만) */
function grantsBy_(cls, only) {
  var sh = grantSheet_(cls), last = sh.getLastRow(), out = {}, since = Date.now() - GRANT_DAYS * 864e5;
  if (last < 2) return out;
  var rows = sh.getRange(2, 1, last - 1, 6).getValues();
  for (var i = 0; i < rows.length; i++) {
    var id = String(rows[i][0]), seq = Number(rows[i][1]);
    if (only && id !== only) continue;
    if (!/^p[0-9a-z]{1,10}$/.test(id) || !(seq > since)) continue;
    (out[id] = out[id] || []).push([seq, Number(rows[i][2]) || 0, Number(rows[i][3]) || 0, Number(rows[i][4]) || 0, String(rows[i][5] || '')]);
  }
  return out;
}
/** 아직 안 받은 선물을 기록에 더해요(번호 gs 로 한 번만) */
function applyGrants_(d, list) {
  for (var i = 0; i < list.length; i++) {
    var g = list[i];
    if (g[0] <= num_(d.gs, 0, 1e13)) continue;
    d.pt = num_(num_(d.pt, 0, 1e9) + g[1], 0, 1e9);
    d.tk = num_(num_(d.tk, 0, 99) + g[2], 0, 99);
    d.bh = num_(num_(d.bh, 0, 20) + g[3], 0, 20);
    d.gs = g[0];
  }
  return d;
}
function renamed_(cls) {
  var t = {};
  try { t = JSON.parse(PropertiesService.getScriptProperties().getProperty('RENAMED' + ((cls && cls.sfx) || '')) || '{}') || {}; } catch (err) { t = {}; }
  var now = Date.now(), out = {};
  for (var k in t) if (t[k] && now - Number(t[k][1]) < 60 * 864e5) out[k] = t[k];
  return out;
}
/** 시트에서 아이 줄 찾기 → 줄 번호(없으면 -1) */
function rowOf_(sh, id) {
  var last = sh.getLastRow();
  if (last < 2) return -1;
  var ids = sh.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) return i + 2;
  return -1;
}
function writeRow_(sh, rowNo, id, d) {
  var correct = d.hc + d.mc + d.q.e[0] + d.q.s[0] + d.q.a[0];
  var row = [id, d.n, d.xp, d.stars, d.pt, d.hL, d.mL, correct, d.done, d.pg, new Date(), JSON.stringify(d)];
  if (rowNo > 0) sh.getRange(rowNo, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
/* ══════════ 반마다 선생님 이름(스크립트 속성 TEACHERS, TEACHERS_해님반 …) ══════════ */
function teaClean_(x) { return String(x || '').replace(/<[^>]*>/g, '').replace(/[^가-힣a-zA-Z ]/g, '').replace(/\s+/g, ' ').trim().replace(/\s*선생님$/, '').trim().slice(0, 10); }
/** 이 반 선생님 이름 두 칸(정하지 않은 칸은 '') — 속성 값은 ["소미","향경"] 또는 "소미, 향경" */
function teachers_(cls) {
  var raw = PropertiesService.getScriptProperties().getProperty('TEACHERS' + ((cls && cls.sfx) || '')) || '';
  var L = [];
  try { L = JSON.parse(raw); } catch (err) { L = String(raw).split(','); }
  if (!Array.isArray(L)) L = [];
  return [teaClean_(L[0]), teaClean_(L[1])];
}
function admin_(cls, p) {
  var op = String(p.op || ''), id = String(p.id || '');
  if (id !== '*' && !/^p[0-9a-z]{1,10}$/.test(id)) return { error: 'id' };
  if (op === 'cls') {
    // 반 하나의 비밀번호(TEACHER_PIN_반이름)로는 다른 반 코드를 알 수 없어요
    var ps = PropertiesService.getScriptProperties();
    if ((cls.sfx && ps.getProperty('TEACHER_PIN' + cls.sfx)) || !ps.getProperty('TEACHER_PIN')) return { error: 'master' };
    return { ok: true, classes: classes_().map(function (c) { return [c.code, c.name]; }) };
  }
  if (op === 'tea') {
    var tea = [teaClean_(p.t0), teaClean_(p.t1)];
    PropertiesService.getScriptProperties().setProperty('TEACHERS' + ((cls && cls.sfx) || ''), JSON.stringify(tea));
    return { ok: true, tea: tea };
  }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return { error: 'busy' };
  try {
    var sh = sheet_(cls), now = Date.now();
    if (op === 'pwr') {
      var pm = pwMap_(cls); delete pm[id]; savePw_(cls, pm);
      CacheService.getScriptCache().remove('pwfail' + ((cls && cls.sfx) || '') + id);
      return { ok: true };
    }
    if (op === 'give') {
      var pt = num_(p.pt, -1000, 1000), tk = num_(p.tk, -5, 5), bh = num_(p.bh, -20, 20), note = String(p.note || '').replace(/[<>]/g, '').slice(0, 40);
      if (!pt && !tk && !bh) return { error: 'empty' };
      var ids = [];
      if (id === '*') {
        var last = sh.getLastRow();
        if (last > 1) { var all = sh.getRange(2, 1, last - 1, 1).getValues(); for (var i = 0; i < all.length; i++) if (/^p[0-9a-z]{1,10}$/.test(String(all[i][0]))) ids.push(String(all[i][0])); }
      } else ids.push(id);
      var gsh = grantSheet_(cls), n = 0;
      for (var j = 0; j < ids.length; j++) {
        var rowNo = rowOf_(sh, ids[j]);
        if (rowNo < 0) continue;
        var seq = now + j; // 아이마다 서로 다른 번호
        gsh.appendRow([ids[j], seq, pt, tk, bh, note, new Date()]);
        var d = clean_(JSON.parse(sh.getRange(rowNo, HEAD.length).getValue()));
        applyGrants_(d, [[seq, pt, tk, bh, note]]);
        writeRow_(sh, rowNo, ids[j], d);
        n++;
      }
      return n ? { ok: true, n: n } : { error: 'none' };
    }
    if (op === 'ren') {
      var nm = cleanName_(p.n), to = String(p.to || '');
      if (!nm || !/^p[0-9a-z]{1,10}$/.test(to)) return { error: 'name' };
      var r0 = rowOf_(sh, id);
      if (r0 < 0) return { error: 'none' };
      if (to !== id && rowOf_(sh, to) > 0) return { error: 'exists' };
      var d2 = clean_(JSON.parse(sh.getRange(r0, HEAD.length).getValue()));
      d2.n = nm; d2.ts = now;
      if (to === id) { writeRow_(sh, r0, id, d2); return { ok: true }; }
      writeRow_(sh, r0, to, d2); // 같은 줄에 새 id 로
      // 선물 기록도 새 id 로 옮겨요
      var gsh2 = grantSheet_(cls), gl = gsh2.getLastRow();
      if (gl > 1) { var gid = gsh2.getRange(2, 1, gl - 1, 1).getValues(); for (var k = 0; k < gid.length; k++) if (String(gid[k][0]) === id) gsh2.getRange(k + 2, 1, 1, 1).setValues([[to]]); }
      // 옛 id 는 지운 것으로(다른 기기의 옛 기록이 다시 저장되지 않게) + 바뀐 이름 알림(그 기기가 새 이름으로 이어서 하도록)
      var tomb = tomb_(cls); tomb[id] = now; if (tomb[to]) delete tomb[to]; saveTomb_(tomb, cls);
      var pm2 = pwMap_(cls); if (pm2[id]) { pm2[to] = pm2[id]; delete pm2[id]; savePw_(cls, pm2); }
      var rn = renamed_(cls); rn[id] = [to, now, nm];
      PropertiesService.getScriptProperties().setProperty('RENAMED' + cls.sfx, JSON.stringify(rn));
      return { ok: true, to: to };
    }
    if (op === 'del') {
      var r1 = rowOf_(sh, id);
      while (r1 > 0) { sh.deleteRow(r1); r1 = rowOf_(sh, id); }
      var tb = tomb_(cls); tb[id] = now; saveTomb_(tb, cls);
      var pm3 = pwMap_(cls); if (pm3[id]) { delete pm3[id]; savePw_(cls, pm3); }
      return { ok: true };
    }
    return { error: 'op' };
  } finally {
    lock.releaseLock();
  }
}

/** 편집기에서 한 번 실행해 권한을 허락하고 시트를 만들어요 */
/* ══════════ ➕ 앱에서 반 만들기 ══════════ */
var CODE_WORDS = ['sun', 'star', 'moon', 'tree', 'leaf', 'bear', 'frog', 'bee', 'cat', 'duck', 'fish', 'kite', 'ship', 'cake', 'bird', 'rain'];
function makeClass_(p) {
  var props = PropertiesService.getScriptProperties();
  if (String(props.getProperty('MAKE_CLASS') || '').trim() === 'off') return { error: 'off' };
  var name = String(p.n || '').replace(/[^가-힣a-zA-Z0-9]/g, '').slice(0, 12);
  if (name.length < 2) return { error: 'name' };
  var pin = String(p.pin || '').trim();
  if (!/^[0-9]{4,8}$/.test(pin)) return { error: 'pin' };
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return { error: 'busy' };
  try {
    var L = classes_();
    if (name === OPEN_NAME || name === 'players') return { error: 'dup' };
    for (var i = 0; i < L.length; i++) if (L[i].name === name) return { error: 'dup' };
    var made = String(props.getProperty('MADE_CLASSES') || '').split(',').filter(function (x) { return x.indexOf('=') > 0; });
    if (made.length >= MAKE_MAX) return { error: 'many' };
    var cache = CacheService.getScriptCache(), day = Number(cache.get('mkday') || 0);
    if (day >= MAKE_DAY) return { error: 'many' };
    var code = '';
    for (var t = 0; t < 50 && !code; t++) {
      var c = CODE_WORDS[Math.floor(Math.random() * CODE_WORDS.length)] + (100 + Math.floor(Math.random() * 900));
      if (!classOf_(c)) code = c;
    }
    if (!code) return { error: 'busy' };
    made.push(name + '=' + code);
    props.setProperty('MADE_CLASSES', made.join(','));
    props.setProperty('TEACHER_PIN_' + name, pin);
    cache.put('mkday', String(day + 1), 21600);
    return { ok: true, code: code, name: name };
  } finally {
    lock.releaseLock();
  }
}

function setup() {
  sheet_(null);
  if (!PropertiesService.getScriptProperties().getProperty('CLASS_CODE')) {
    PropertiesService.getScriptProperties().setProperty('CLASS_CODE', DEFAULT_CODE);
  }
  Logger.log('준비 완료! 학급 코드: ' + classCode_());
}
