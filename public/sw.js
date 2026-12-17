/* 아이누리 탐험대 — 홈 화면 앱용 서비스 워커
 * 언제나 인터넷에서 새 버전을 먼저 받아요(업데이트가 바로 보여요).
 * 인터넷이 끊겼을 때만 마지막으로 받아 둔 화면을 보여 줘요.
 * 구글 시트(Apps Script) 같은 다른 주소 요청은 건드리지 않아요. */
const CACHE = "ainuri-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(r).then((res) => {
      if (res && res.ok && res.type === "basic") { const c = res.clone(); caches.open(CACHE).then((ca) => ca.put(r, c)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(r).then((m) => m || caches.match("./")))
  );
});
