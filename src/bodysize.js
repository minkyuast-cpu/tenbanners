// 덩치 (6.6.0): 해그리드는 크고 요다는 작다. 싸움터와 마을에 선 모습의 크기만 바꾼다. 차지하는 칸, 부딪침, 능력치는 모두 그대로다.
//   발을 기준으로 키우거나 줄이고, 머리 위 체력 막대는 새 키에 맞춰 올리거나 내린다 (view.js drawUnit 이 DS.wiBodyOf 를 읽는다).
//   한 칸은 16 이다. 1.26 보다 크면 옆 사람을 가리고 0.66 보다 작으면 얼굴이 안 보인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = {
  1.24: 'hagrid hunk grut kaido hector tanosu sauron',
  1.18: 'colossus thing katakuri king shrek panda rak ryuk alphonse nightking',
  1.13: 'allmight chewie incredible gyomei jinbe beast po sengoku popeye mbaku kisame sentry doflamingo xiangyu',
  1.08: 'akainu kizaru sindbad brook drogo attuma redg endeavor todo reiner grievous donquixote darthvader lubu zhangfei blackbeard brienne igris beru jiraiya gangrim',
  0.92: 'edward ribawi rukia huatuo tsuyu hitsugaya krillin nezuko wednesday aura nick donkey peterpan sinbi',
  0.85: 'wusong hannibal gimli frodo dende tatsumaki hani buzz doraeng dooly ppopa youngi',
  0.79: 'gonan jjangi hooni kiyoung anya dash jessie woody recoverygirl olaf douner rocket judy pororo',
  0.73: 'yoda chopper shifu puss ttochi crong huidong',
  0.68: 'grogu tinker'
};
var K = DS.WI_BODY = {};
Object.keys(T).forEach(function (k) { T[k].split(' ').forEach(function (id) { K[id] = +k; }); });
// 그림 이름(「…#wi=yoda,…」)에서 그 사람의 키. 아이 모습은 이미 작게 그리므로 더 줄이지 않는다
var memo = {}, n = 0;
DS.wiBodyOf = function (name) {
  if (typeof name !== 'string') return 1;
  var r = memo[name]; if (r) return r;
  var m = /[#,]wi=(\w+)/.exec(name); r = m && Object.prototype.hasOwnProperty.call(K, m[1]) ? K[m[1]] : 1;
  if (r < 1 && /[#,]\w+=child\b/.test(name)) r = 1;
  if (++n > 800) { memo = {}; n = 1; } return memo[name] = r;
};
// 쓰러지는 장면도 같은 키로
var V = DS.View && DS.View.prototype, dd = V && V.drawDeath;
if (dd) V.drawDeath = function (g, v) {
  var k = v && v.bz || 1; if (k === 1) return dd.apply(this, arguments);
  var x = v.x * 16 + 8, y = v.y * 16 + 14; g.save(); g.transform(k, 0, 0, k, x * (1 - k), y * (1 - k));
  try { return dd.apply(this, arguments); } finally { g.restore(); }
};
})();
