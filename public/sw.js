/* 아이누리 탐험대 — 홈 화면 앱용 서비스 워커
 * 언제나 인터넷에서 새 버전을 먼저 받아요(업데이트가 바로 보여요).
 * 인터넷이 끊겼을 때만 마지막으로 받아 둔 화면을 보여 줘요.
 * 구글 시트(Apps Script) 같은 다른 주소 요청은 건드리지 않아요. */
const CACHE = "ainuri-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
  // 녹음(mp3)·부분 받기(Range)는 브라우저가 직접 받게 둬요. 서비스 워커를 거치면 안드로이드에서 소리가 중간에 멈출 수 있어요
  if (r.headers.has("range") || r.destination === "audio" || /\.mp3(\?|$)/.test(r.url)) return;
  // 화면(index.html)은 브라우저가 간직해 둔 것을 쓰지 않고 꼭 새로 물어봐요(그러지 않으면 배포 뒤 10분쯤 예전 화면이 나와요)
  e.respondWith(
    (r.mode === "navigate" ? fetch(r.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(r)).then((res) => {
      if (res && res.ok && res.type === "basic") { const c = res.clone(); caches.open(CACHE).then((ca) => ca.put(r, c)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(r).then((m) => m || caches.match("./")))
  );
});
