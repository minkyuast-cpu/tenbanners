// 설치에 서비스 워커가 필요한 브라우저용. 시작 문서만 네트워크에서 읽는다.
// 게임을 따로 보관하지 않아 판이 바뀌어도 예전 파일을 돌려주지 않는다.
'use strict';
const home = new URL(self.registration.scope);
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin === home.origin && (url.pathname === home.pathname || url.pathname === home.pathname + 'index.html')) {
    event.respondWith(fetch(event.request));
  }
});
