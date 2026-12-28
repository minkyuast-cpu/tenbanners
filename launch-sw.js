// 따끄쎄이버 웹판. 시작 문서 자체가 판 번호와 파일 목록이다.
// 저장, 로그인, 전당, 우편, 레이드 시계 등은 가로채지 않는다.
'use strict';
const home = new URL(self.registration.scope);
const shelf = 'tenbanners-packs-v1:' + home.pathname;
const start = '<!--tb-start-->';
const pack = /^packs\/[a-z0-9_]+\.[a-f0-9]{20}\.(js|css)$/;
let pending;

function release(text) {
  const tag = /<!--tb-release:(\d+\.\d+\.\d+):(\d+)-->\s*<\/body><\/html>\s*$/.exec(text);
  if (!tag || !text.includes(start)) return null;
  const files = new Map();
  const refs = /(?:src|href)="(packs\/[^"]+)" integrity="(sha256-[A-Za-z0-9+/]{43}=)"/g;
  let r;
  while ((r = refs.exec(text))) {
    if (!pack.test(r[1])) return null;
    files.set(new URL(r[1], home).href, r[2]);
  }
  if (!files.size || files.size !== Number(tag[2])) return null;
  return { text, files, version: tag[1].split('.').map(Number) };
}
function older(a, b) {
  for (let i=0; i<3; i++) {
    if (a.version[i] !== b.version[i]) return a.version[i] < b.version[i];
  }
  return false;
}
function page(body) {
  return new Response(body, {headers: {'Content-Type':'text/html; charset=utf-8', 'Cache-Control':'no-store'}});
}
async function check(first) {
  let cache, old;
  try {
    cache = await caches.open(shelf);
    const saved = await cache.match(home.href);
    if (saved) old = release(await saved.text());
  } catch (_) { cache = null; } // 저장을 차단한 기기도 온라인으로 실행할 수 있다.
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), old ? 4000 : 25000);
  let response, next;
  try {
    response = await fetch(home.href, {cache:first ? 'force-cache' : 'no-cache', signal:ctl.signal});
    if (response.ok && !response.redirected) next = release(await response.clone().text());
  } catch (err) {
    if (!old) throw err;
  } finally { clearTimeout(timer); }
  if (!next) return {response: old ? page(old.text) : response};
  if (!cache) return {response:page(next.text)};
  if (old && older(next, old)) return {response:page(old.text)};

  // 주소가 같으면 내용도 같다. 새 파일만 브라우저의 무결성 검사를 거쳐 한꺼번에 넣는다.
  // 설치 직후에는 방금 읽은 HTTP 캐시를 재사용한다. 성공 전에는 기존 문서를 덮지 않는다.
  const stored = new Set((await cache.keys()).map(r => r.url));
  const missing = Array.from(next.files.keys()).filter(url => !stored.has(url));
  if (old && next.text === old.text && !missing.length) return {response:page(old.text)};
  async function prepare() {
    const stop = new AbortController();
    const timeout = setTimeout(() => stop.abort(), 30000);
    try {
      if (missing.length) await cache.addAll(missing.map(url => new Request(url, {
        cache:first ? 'force-cache' : 'no-store', integrity:next.files.get(url), signal:stop.signal
      })));
      await cache.put(home.href, page(next.text));
    } catch (_) {
      return old || next;
    } finally { clearTimeout(timeout); }
    // 다른 탭이 이전 판을 여는 중일 수 있다. 바로 전 판까지 남기고 이 게임의 묶음만 정리한다.
    for (const url of stored) {
      if (url.startsWith(home.href) && pack.test(url.slice(home.href.length)) &&
          !next.files.has(url) && !(old && old.files.has(url))) await cache.delete(url).catch(() => {});
    }
    return next;
  }
  return {old, next, count:missing.length, ready:prepare()};
}

// 설치 때와 여러 창이 동시에 열릴 때도 파일을 한 번만 받는다.
function current(first) {
  if (!pending) {
    pending = check(first);
    const clear = () => { pending = null; };
    pending.then(result => result.ready).then(clear, clear);
  }
  return pending;
}
self.addEventListener('install', event => {
  event.waitUntil(current(true).then(result => result.ready).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

async function openGame() {
  const result = await current(false);
  if (result.response) return result.response.clone();
  // 파일을 받는 동안에도 첫 장면은 보인다. 전달이 끊기면 같은 첫 장면에서 이전 판을 이어 연다.
  const {old, next, count, ready} = result;
  const prefix = next.text.split(start)[0];
  if (!count || (old && !old.text.startsWith(prefix + start)) || typeof ReadableStream === 'undefined') {
    return page((await ready).text);
  }
  const bytes = new TextEncoder();
  return page(new ReadableStream({
    async start(controller) {
      controller.enqueue(bytes.encode(prefix + "<script>document.getElementById('firstLight').step(1,'새 파일 " + count + "개를 받는 중')</script>"));
      const use = await ready;
      controller.enqueue(bytes.encode(use.text.slice(prefix.length)));
      controller.close();
    }
  }));
}
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(home.href)) return;
  const path = req.url.slice(home.href.length);
  if (req.mode === 'navigate' && (path === '' || path === 'index.html')) {
    event.respondWith(openGame().catch(() => fetch(req)));
  } else if (pack.test(path)) {
    event.respondWith(caches.match(req, {cacheName:shelf}).catch(() => null).then(hit => hit || fetch(req)));
  }
});
