// 역대 맹주전. 두 기기가 같은 순서로 싸운다. 양쪽의 지휘를 맞추고, 통신을 기다리는 동안 전투 시계도 멈춘다.
(function (D) {
'use strict';
var U = D.ui, N = D.liveNet, cur = null, lastAsk = 0, recent = [], muted = new Map();
function notify(s) { U.toast(s, 3200); }
function key() { return Date.now().toString(36) + Math.random().toString(36).slice(2,9); }
function ready() {
  return !cur && !N.busy() && !D.liveHeld() && N.quiet() && !(D.watchState && D.watchState()) &&
    !document.querySelector('#app .ov.sr-pop:not(.fv-home):not(.ghost)');
}
function clear(q) {
  if (cur !== q) return;
  clearInterval(q.timer); cur = null;
  recent.push(q.id+'|'+q.key); if (recent.length > 36) recent.shift();
  if (q.box) { q.box.onclose = null; q.box.close(); q.box = null; }
  // 퇴장 소식은 잠시 두되 뒤이어 시작한 결투의 통신을 지우지 않는다.
  setTimeout(function () {
    var n = N.now();
    if (n && n.cur && n.cur.st === 'five' && n.cur.k === q.key) n.pub(null);
  }, 4200);
}
function send(q, kind) {
  var x = { kind:kind, acts:q.acts, checks:q.checks };
  if (kind === 'ask' || kind === 'yes') x.team = q.team;
  if (kind === 'ask') x.seed = q.seed;
  if (kind === 'end') x.end = q.end;
  q.sent = Date.now();
  q.net.pub({st:'five', k:q.key, to:q.id, n:++q.n, v:String(D.BUILD), at:q.sent, x:x});
}
function stop(q, reason, tell) {
  if (q !== cur) return;
  if (tell) send(q,'bye');
  clear(q);
  if (q.field) q.field.abort();
  if (reason) notify(reason);
}
function game(q) {
  if (q.box) { q.box.onclose = null; q.box.close(); q.box = null; }
  q.state = 'play';
  var link = {
    // 먼저 도착한 쪽은 다음 지휘를 미리 정할 수 없다. 판정 전 상태가 다르면 중단한다.
    sync:function (i, grade, hash) {
      if (q !== cur) return null;
      if (q.acts.length === i) {
        q.acts += grade; q.checks.push(hash >>> 0); send(q,'play');
      }
      if (q.theirs.length <= i) return null;
      if (q.otherChecks[i] !== (hash >>> 0)) { stop(q,'두 전투의 기록이 달라 멈췄어요.',true); return null; }
      return +q.theirs[i];
    },
    finish:function (hash) {
      if (q !== cur) return false;
      if (q.end == null) { q.end = hash >>> 0; send(q,'end'); }
      if (q.otherEnd == null) return false;
      if (q.otherEnd !== q.end) { stop(q,'두 전투의 결과가 달라 멈췄어요.',true); return false; }
      send(q,'end'); clear(q); return true;
    },
    leave:function () { stop(q,'',true); }
  };
  // 먼저 신청한 쪽에 같은 진영을 고정하지 않는다. 두 창에서 참가자를 같은
  // 순서로 놓고 경기 씨앗의 홀짝으로 자리를 나눈다. 자기 화면은 항상 아래다.
  var guest = (N.me() > q.id) !== !!(q.seed % 2);
  var a = guest ? q.peer : q.team, b = guest ? q.team : q.peer;
  q.field = D.fiveField(a,b,{guest:guest, seed:q.seed, link:link, foe:q.name});
  if (!q.field) stop(q,'진형을 확인하지 못했어요.',true);
}
function create(id,k,host,team,peer,seed,name) {
  var now = Date.now(), q = cur = {id:id, key:k, team:team, peer:peer, seed:seed, name:name,
    net:N.get(), state:host?'ask':'invited', at:now, last:now, sent:0, n:0, seen:0,
    acts:'', theirs:'', checks:[], otherChecks:[], save:D.G.save};
  var o = q.box = U.overlay('<div class="fv-letter"><strong>역대 맹주전 · 실시간</strong><b>'+U.esc(name)+
    (host?'에게 도전했어요.':' 님의 도전장')+'</b><p>'+
    (host?'상대가 수락하면 바로 시작해요.':'내 편성 '+team.length+'명과 상대 '+peer.length+'명이 겨뤄요. 수락하면 지금 편성을 상대에게 보여 줘요.')+
    '</p><span></span><div><button class="btn" data-close>'+(host?'취소':'거절')+'</button>'+
    (host?'':'<button class="btn gold" data-fv-yes>수락</button>')+'</div></div>', 'modal sr-pop fv-ask');
  o.onclose = function () {
    if (q.state === 'invited') muted.set(id,Date.now()+60000);
    stop(q,'',true);
  };
  if (!host) o.querySelector('[data-fv-yes]').onclick = function () {
    if (cur !== q || q.state !== 'invited') return;
    q.state = 'yes'; q.last = Date.now();
    o.querySelector('p').textContent = '양쪽 진형을 맞추고 있어요.';
    this.disabled = true; send(q,'yes');
  };
  function tick() {
    if (q !== cur) return;
    var t = Date.now(), wait = q.state === 'ask' || q.state === 'invited', left = Math.ceil((q.last + (wait ? 26000 : 14500) - t)/1000);
    if (q.save !== D.G.save || q.net !== N.now() || q.net.err === 'denied' || left <= 0)
      return stop(q,wait?'상대와 연결되지 않았어요.':'연결이 끊겨 대전을 마쳤어요.',true);
    if (q.box) q.box.querySelector('span').textContent = left+'초';
    if (q.state !== 'invited' && t-q.sent >= (wait ? 4200 : 2000)) send(q,q.end == null ? q.state : 'end');
  }
  q.timer = setInterval(tick, 350); tick();
  return q;
}
function ask(row,team) {
  var id = row.id, n = N.get(), list = D.fiveRead(team);
  if (!list || !N.validId(id) || id === N.me() || !ready() || !n || n.err === 'denied') { notify('전투를 끝내고 접속 상태와 편성을 확인해 주세요.'); return; }
  create(id,key(),true,list,null,1+Math.floor(Math.random()*2147483646),row.name||'상대');
}
function hear(id,o,stale) {
  var q = cur, x = o.x, t = Date.now();
  if (!N.validId(id) || !x || !Number.isInteger(o.n) || o.n < 1 || o.n > 10000 || typeof o.k !== 'string' ||
      !/^[a-z0-9]{8,20}$/.test(o.k) || !Number.isFinite(o.at) || Math.abs(t-o.at)>120000 || o.v !== String(D.BUILD)) return;
  // 서로 동시에 신청하면 번호가 앞선 쪽의 한 판으로 합친다.
  var both = q && q.state === 'ask' && q.id === id && x.kind === 'ask' && N.me() > id;
  if (!q || both) {
    muted.forEach(function(until,k){if (until<=t) muted.delete(k);});
    if (x.kind !== 'ask' || stale || (!both && (t-lastAsk < 4000 || muted.has(id) || !ready())) ||
        recent.indexOf(id+'|'+o.k)>=0 ||
        !Number.isInteger(x.seed) || x.seed <= 0 || x.seed > 2147483647) return;
    var team = both ? q.team : D.fiveRead(D.fiveTeam(D.G.save)), peer = D.fiveRead(x.team);
    if (!team || !peer) return;
    var row = D.fiveNet.rows().find(function(r){return r.id===id;});
    var name = row ? row.name : D.hallFam(D.hallRowOf(id) || {id:id});
    if (both) clear(q);
    lastAsk = t;
    q = create(id,o.k,false,team,peer,x.seed,name || '상대');
    if (both) q.box.querySelector('[data-fv-yes]').click();
  }
  if (q.id !== id || q.key !== o.k || o.n <= q.seen) return;
  q.seen = o.n;
  if (x.kind === 'bye') return stop(q,q.state==='play'?'상대가 나가서 대전을 마쳤어요.':'상대가 도전을 취소했어요.');
  if (q.state === 'ask' && x.kind === 'yes') {
    q.peer = D.fiveRead(x.team);
    if (!q.peer) return stop(q,'상대 진형을 확인하지 못했어요.',true);
    q.last = t; send(q,'play'); game(q); return;
  }
  if (x.kind !== 'play' && x.kind !== 'end') return;
  if (q.state !== 'yes' && q.state !== 'play') return;
  if (typeof x.acts !== 'string' || !/^[0-4]{0,12}$/.test(x.acts) || !x.acts.startsWith(q.theirs) ||
      !Array.isArray(x.checks) || x.checks.length !== x.acts.length ||
      !x.checks.every(function (h,i) { return (h>>>0)===h && (i>=q.otherChecks.length || h===q.otherChecks[i]); })) return;
  q.last = t; q.theirs = x.acts; q.otherChecks = x.checks.slice();
  if (x.kind === 'end' && (x.end>>>0)===x.end) q.otherEnd = x.end;
  if (q.state === 'yes') { game(q); if (cur===q) send(q,'play'); }
}
D.fiveLive = { ask:ask, hear:hear, busy:function () { return !!cur; } };
})(DS);
