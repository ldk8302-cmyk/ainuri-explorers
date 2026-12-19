// apps-script-code.gs 를 Node 에서 실행해 보는 가짜 구글 시트
const fs = require("fs");
const vm = require("vm");
const path = require("path");

function makeGas(code = "testclass") {
  // 시트 이름마다 따로(반마다 다른 시트). rows 는 기존 반(players) 시트예요
  const mk = () => {
    const rows = [];
    return {
      rows,
      getLastRow: () => rows.length,
      appendRow: (r) => rows.push(r.slice()),
      deleteRow: (n) => rows.splice(n - 1, 1),
      setFrozenRows: () => {},
      getRange: (r, c, nr = 1, nc = 1) => ({
        getValues: () => rows.slice(r - 1, r - 1 + nr).map((x) => x.slice(c - 1, c - 1 + nc)),
        getValue: () => rows[r - 1][c - 1],
        setValues: (v) => v.forEach((row, i) => row.forEach((val, j) => { rows[r - 1 + i][c - 1 + j] = val; })),
        setFontWeight() { return this; }, setBackground() { return this; }
      })
    };
  };
  const sheets = { players: mk() };
  const rows = sheets.players.rows;
  const props = { CLASS_CODE: code };
  const cache = {};
  const ctx = {
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mk()) }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k], setProperty: (k, v) => { props[k] = v; } }) },
    CacheService: { getScriptCache: () => ({ get: (k) => (cache[k] ?? null), put: (k, v) => { cache[k] = v; }, remove: (k) => { delete cache[k]; } }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) },
    ContentService: { createTextOutput: (s) => ({ s, setMimeType() { return this; } }), MimeType: { JSON: "json" } },
    Logger: { log: () => {} }, Date, JSON, Math, String, Number, Array, isFinite
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "apps-script-code.gs"), "utf8"), ctx);
  return {
    rows, props, sheets,
    get: (c, extra = {}) => JSON.parse(ctx.doGet({ parameter: { c, ...extra } }).s),
    cache,
    post: (body) => JSON.parse(ctx.doPost({ postData: { contents: body } }).s)
  };
}
module.exports = { makeGas };
