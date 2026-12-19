// 따끄쎄이버 — 5.3.0 실시간 결투: 둘이 같은 때 접속해 전당의 챔프끼리 겨룬다 (기술 · 필살기 · 이동을 직접 누른다)
//   · 싸움은 두 기기가 따로, 똑같이 돌린다 (엔진에는 난수 · 시계가 없다: 씨앗과 명령이 같으면 싸움도 같다). 오가는 것은 명령뿐이다.
//   · 건 쪽이 「방장」(청 · arA), 받은 쪽이 「손님」(홍 · arB). 명령은 방장이 차례를 매긴다: 받은 틱 + dly 틱 뒤에 두 기기에서 같이 넣는다.
//     손님은 방장이 알려 준 틱(h) + dly - 1 까지만 앞서 돈다 (그 뒤의 명령은 아직 모를 수 있다).
//   · 20틱(1초)마다 싸움의 값을 견준다 (D.hash). 다르면 무효 — 기록도 점수도 없다.
//   · 통로: 아티팩트 = 방의 presence (lv 칸) · 웹 = 전당 문서의 lv 칸 (받는 쪽은 lvTo == 나 인 문서만 듣는다) · 시험 = DS.liveMock
//   · 나가면 진다 (bye). 소식이 끊기면(lost) 남은 쪽은 상대를 자동으로 돌려 끝까지 싸운다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var LV = DS.LIVE = { tick: 50, chk: 20, ask: 30000, askOld: 60000, lost: 8000, wait: 12000, room: { hb: 150, ghb: 450, dly: 6, gap: 90 }, db: { hb: 500, ghb: 2000, dly: 18, gap: 400 }, maxOut: 40, maxIn: 64 };
var OPS = { k: 1, u: 1, m: 1, a: 1, s: 1 };

// ───────── 걸음 맞추기 (화면 없이도 돈다 — 시험: DS.liveCore) ─────────
function Core(role, D, dly) {
  this.role = role; this.D = D; this.dly = dly; this.tick = 0; this.q = {};
  this.log = []; this.seq = 0;            // 방장: 차례를 매긴 명령 [seq, tick, side(0 청 · 1 홍), op, a, b, gseq]
  this.gq = []; this.gseq = 0;            // 손님: 내가 보낸 명령 [gseq, op, a, b]
  this.gSeen = 0; this.ack = 0;           // 방장: 손님 명령을 어디까지 받았나 · 손님이 내 명령을 어디까지 받았나
  this.lseq = 0; this.ga = 0;             // 손님: 방장 명령을 어디까지 넣었나 · 방장이 내 명령을 어디까지 받았나
  this.hz = dly - 1; this.lastH = 0; this.lastHAt = 0; this.t0 = null;
  this.hs = {}; this.ph = {}; this.bad = ''; this.solo = false; this.sent = {};
}
var CP = Core.prototype;
CP.side = function () { return this.role === 'host' ? 'arA' : 'arB'; };
CP.put = function (t, side, op, a, b) { (this.q[t] = this.q[t] || []).push([side, op, a | 0, b | 0]); };
CP.order = function (side, op, a, b, gseq) {
  var t = this.tick + this.dly; this.log.push([++this.seq, t, side === 'arB' ? 1 : 0, op, a | 0, b | 0, gseq | 0]); this.put(t, side, op, a, b); return t;
};
// 내 명령 하나
CP.input = function (op, a, b) {
  if (!OPS[op] || this.D.done) return false;
  if (this.solo) { this.put(this.tick + 1, this.side(), op, a, b); return true; }
  if (this.role === 'host') { this.order('arA', op, a, b, 0); return true; }
  if (this.gq.length >= LV.maxOut) return false;
  this.gq.push([++this.gseq, op, a | 0, b | 0]); this.sent[this.gseq] = op + ':' + (a | 0) + ':' + (b | 0); return true;
};
CP.step = function () {
  var c = this.q[this.tick], i, D = this.D;
  if (c) { for (i = 0; i < c.length; i++) D.cmd(c[i][0], c[i][1], c[i][2], c[i][3]); delete this.q[this.tick]; }
  var ev = D.step(0, true); this.tick++;
  if (this.tick % LV.chk === 0) { this.hs[this.tick] = D.hash(); this.check(this.tick); var old = this.tick - LV.chk * 12; if (this.hs[old] != null) { delete this.hs[old]; delete this.ph[old]; } }
  return ev;
};
CP.check = function (tk) { if (!this.solo && this.hs[tk] != null && this.ph[tk] != null && this.hs[tk] !== this.ph[tk]) this.bad = 'desync'; };
CP.marks = function () { var out = [], t = this.tick - this.tick % LV.chk, i; for (i = 0; i < 3 && t > 0; i++, t -= LV.chk) if (this.hs[t] != null) out.push([t, this.hs[t]]); return out; };
CP.takeMarks = function (x) {
  if (!Array.isArray(x)) return;
  for (var i = 0; i < x.length && i < 4; i++) { var e = x[i]; if (!Array.isArray(e)) continue; var tk = e[0] | 0, h = e[1] >>> 0; if (tk > 0 && tk % LV.chk === 0 && this.ph[tk] == null) { this.ph[tk] = h; this.check(tk); } }
};
// 내보낼 것 (늘 지금의 모두: 통로는 마지막 것만 남겨도 된다)
CP.out = function () {
  if (this.role === 'host') return { h: this.tick, ga: this.gSeen, c: this.log.filter(function (e) { return e[0] > this.ack; }, this).slice(0, LV.maxOut), x: this.marks() };
  return { g: this.tick, ha: this.lseq, c: this.gq.filter(function (e) { return e[0] > this.ga; }, this).slice(0, LV.maxOut), x: this.marks() };
};
// 받은 것. now = 받은 때 (ms)
CP.take = function (m, now) {
  if (!m || typeof m !== 'object' || this.solo) return;
  var c = Array.isArray(m.c) ? m.c : [], i, e, self = this;
  if (this.role === 'host') {
    var ha = m.ha | 0; if (ha > this.ack && ha <= this.seq) { this.ack = ha; this.log = this.log.filter(function (x) { return x[0] > self.ack; }); }
    for (i = 0; i < c.length && i < LV.maxIn; i++) {
      e = c[i]; if (!Array.isArray(e) || (e[0] | 0) !== this.gSeen + 1) continue;      // 차례대로만 (이미 받은 것 · 건너뛴 것은 버린다: 다음 소식에 다시 온다)
      this.gSeen++; if (OPS[e[1]] && !this.D.done) this.order('arB', e[1], e[2], e[3], this.gSeen);
    }
  } else {
    var h = m.h | 0, ga = m.ga | 0;
    if (ga > this.ga && ga <= this.gseq) { this.ga = ga; this.gq = this.gq.filter(function (x) { return x[0] > self.ga; }); }
    for (i = 0; i < c.length && i < LV.maxIn; i++) {
      e = c[i]; if (!Array.isArray(e) || (e[0] | 0) !== this.lseq + 1) continue;
      var t = e[1] | 0, side = e[2] ? 'arB' : 'arA', op = e[3];
      if (!OPS[op] || t < this.tick) { this.bad = 'late'; return; }      // 지나간 틱의 명령: 방장이 약속을 어겼다
      if (side === 'arB' && this.sent[e[6] | 0] !== op + ':' + (e[4] | 0) + ':' + (e[5] | 0)) { this.bad = 'forge'; return; }      // 내가 내지 않은 내 명령
      this.lseq++; this.put(t, side, op, e[4], e[5]);
    }
    if (h >= this.lastH) { if (h > this.lastH || !this.lastHAt) this.lastHAt = now; this.lastH = h; this.hz = h + this.dly - 1; }
  }
  this.takeMarks(m.x);
};
// 소식이 끊겼다: 혼자 끝까지 (상대는 자동)
CP.goSolo = function () {
  if (this.solo) return; this.solo = true;
  var me = this.side(), other = me === 'arA' ? 'arB' : 'arA', self = this;
  if (this.role !== 'host') this.gq.forEach(function (e) { if (e[0] > self.ga) self.put(self.tick + 1, me, e[1], e[2], e[3]); });
  this.put(this.tick + 1, other, 'a', 1, 0);
};
// 실제 시간만큼 걷는다 → 이번에 생긴 일들
CP.pump = function (now) {
  var D = this.D, evs = [], n = 0, want;
  if (this.t0 == null) this.t0 = now;
  if (this.role === 'host' || this.solo) {
    want = Math.floor((now - this.t0) / LV.tick);
    if (want - this.tick > 40) { this.t0 = now - (this.tick + 4) * LV.tick; want = this.tick + 4; }      // 멈춰 있었다 (창을 내려 둠): 몰아서 돌리지 않는다
    while (this.tick < want && n++ < 6 && !D.done) evs = evs.concat(this.step());
  } else {
    want = Math.floor(this.lastH + (this.lastHAt ? Math.min(now - this.lastHAt, 1500) / LV.tick : 0));      // 방장의 걸음을 따라간다
    while (this.tick < want && this.tick <= this.hz && n++ < 6 && !D.done) evs = evs.concat(this.step());
  }
  return evs;
};
DS.liveCore = function (role, D, dly) { return new Core(role, D, dly); };

// ───────── 여기서부터는 화면 ─────────
if (typeof window === 'undefined' || typeof document === 'undefined') return;
var T = DS.LIVE_TXT = {
  btn: '실시간', title: '실시간 결투', hint: '지금 접속한 상대와 바로 겨룬다. 기술과 필살기는 직접 누른다.',
  asking: function (who) { return who + '에게 실시간 결투를 청했다.'; }, waitAns: '답을 기다리는 중', cancel: '그만두기',
  asked: function (who, ch) { var j = ch; try { j = DS.ui.josa(ch, '이가'); } catch (x) { j = ch + '이'; } return who + '의 ' + j + ' 실시간 결투를 청했다.'; }, yes: '받는다', no: '거절',
  off: '공식 결투다. 이기면 점수를 얻고 지면 잃는다. 도중에 나가면 진다.', pr: '연습 결투다. 기록에 남지 않는다.',
  noAns: '답이 없다. 상대가 자리에 없는 듯하다.', refused: '상대가 거절했다.', busy: '상대가 지금 싸우는 중이다.', ver: '서로 게임 판이 다르다. 둘 다 새로 고친 뒤 다시 청한다.', gone: '상대가 청을 거두었다.',
  needChamp: '먼저 내 챔프를 전당에 올린다.', needNet: '실시간 결투는 온라인에 로그인해야 한다.', inUse: '이미 실시간 결투를 하는 중이다.', badChamp: '상대의 챔프 기록을 읽지 못했다.',
  dbNo: '저장소가 실시간 결투의 칸을 받지 않는다. 운영자가 저장소 규칙을 고쳐야 한다.',
  noteHost: '실시간 결투다. 기술과 필살기는 직접 누른다. 싸움터를 찍으면 그리로 간다.',
  voidT: '두 기기의 싸움이 어긋나 무효가 됐다. 기록도 점수도 없다.', lostT: '상대의 소식이 끊겼다. 상대는 자동으로 싸운다.', byeT: '상대가 나갔다.',
  quit: '나가기', quitAsk: '한 번 더 누르면 나간다. 나가면 진다.', meTag: '나',
  auto: '자동', man: '직접', ult: '필살기', move: '이동', rsv: '준비', cd: function (n) { return n + '초'; }, mp: '마나', wait: '상대를 기다리는 중',
  resOut: '상대가 나가서 이겼다', resVoid: '무효'
};
function U() { return DS.ui; }
function A(n) { try { U().A(n); } catch (x) {} }
function sv() { return DS.G && DS.G.save; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function okId(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..' ? id : null; }
function HL() { return DS.hallLive; }
function nowMs() { return Date.now(); }

// ── 통로 ──
var MOCK = null, NET = null, SEEN = {}, ONLINE = {}, S = null, NN = 0, DONE_K = {};
// 시험: { me, kind: 'room' | 'db', send(글) }. 받는 쪽은 DS.liveIn(보낸 이, 글)
DS.liveMock = function (m) { MOCK = m || null; if (NET && NET.close) { try { NET.close(); } catch (x) {} } NET = null; SEEN = {}; S = null; return MOCK; };
DS.liveIn = function (from, json) { var o = null; try { o = typeof json === 'string' ? JSON.parse(json) : json; } catch (x) {} onState(from, o); };
function netKind() { var O = DS.Online; if (MOCK) return MOCK.kind || 'room'; if (!O || O.st !== 'ready' || !O.uid) return ''; if (O.room && O.room.presence && O.room.onPeers) return 'room'; return O.db ? 'db' : ''; }
function meId() { return MOCK ? MOCK.me : (DS.Online && DS.Online.uid) || null; }
function net() {
  if (NET) return NET;
  var kind = netKind(), O = DS.Online; if (!kind) return null;
  var N = { kind: kind, cur: undefined, at: 0, tm: 0, busy: false, dirty: false, err: '', unsub: null };
  N.pub = function (obj) {
    N.cur = obj || null; N.dirty = true;
    var gap = LV[kind === 'db' ? 'db' : 'room'].gap, wait = Math.max(0, N.at + gap - nowMs());
    if (!obj || (obj.st !== 'run')) wait = 0;      // 묻기 · 답 · 끝은 바로
    clearTimeout(N.tm); N.tm = setTimeout(N.flush, wait);
  };
  N.flush = function () {
    if (!N.dirty || N.busy) return; N.dirty = false; N.at = nowMs();
    var o = N.cur, done = function () { N.busy = false; if (N.dirty) N.flush(); };
    try {
      if (MOCK) { MOCK.send(JSON.stringify(o)); return; }
      if (kind === 'room') { Promise.resolve(O.room.presence({ lv: o })).then(null, function (e) { N.err = (e && e.code) || 'err'; }); return; }
      N.busy = true;
      Promise.resolve(O.db.doc('hall/' + O.uid).update({ lvTo: o ? o.to : null, lv: o })).then(done, function (e) { N.err = /denied|unauth|not_granted|invalid/.test((e && e.code) || '') ? 'denied' : 'later'; done(); if (N.err === 'denied') dbDenied(); });
    } catch (x) { N.busy = false; }
  };
  N.close = function () { clearTimeout(N.tm); if (N.unsub) { try { N.unsub(); } catch (x) {} } };
  if (!MOCK) {
    try {
      if (kind === 'room') N.unsub = O.room.onPeers(function (ch) {
        var on = {};
        (ch.peers || []).forEach(function (p) {
          if (!p || p.isMe || p.kind !== 'viewer') return;
          var id = okId(p.by) || okId(p.presence && p.presence.u); if (!id) return;
          on[id] = 1; var lv = p.presence && p.presence.lv; if (lv && lv.to === O.uid) onState(id, lv);
        });
        ONLINE = on;
        if (S && S.st === 'run' && !on[S.id] && S.core && !S.core.solo) S.lastIn = Math.min(S.lastIn, nowMs() - LV.lost + 1500);      // 방을 나갔다: 곧 끊긴 것으로 본다
      }, function () { NET = null; });
      else N.unsub = O.db.collection('hall').where('lvTo', '==', O.uid).onSnapshot(function (snap) {
        (snap.docs || []).forEach(function (d) { try { if (d.exists === false || d.id === O.uid) return; var x = d.data(); if (x && x.lv && x.lv.to === O.uid && okId(d.id)) onState(d.id, x.lv); } catch (e) {} });
      }, function () { N.err = 'denied'; });
    } catch (x) { return null; }
  }
  NET = N; return N;
}
function dbDenied() { if (S) { var was = S; endSession(); if (was.ov && was.ov.close) was.ov.close(); U().toast(T.dbNo, 5200); } }
function pub(o) { var N = net(); if (!N) return false; if (o) { o.n = ++NN; o.v = String(DS.BUILD || ''); o.at = nowMs(); } N.pub(o); return true; }
// 전당 문서를 통째로 다시 쓸 때 실시간 칸을 지우지 않게 (hall.js myDoc)
DS.liveDoc = function () { return NET && NET.kind === 'db' && !MOCK && NET.cur ? NET.cur : null; };
DS.liveOnline = function (id) { return !!ONLINE[id]; };
DS.liveReady = function () { return !!netKind() && !!(HL() && HL().me()); };
// 듣기 시작 (청을 받으려면 먼저 듣고 있어야 한다)
DS.liveListen = function () { if (DS.liveReady()) net(); };

// ── 한 판의 상태 ──
function endSession() { if (S) { clearTimeout(S.tm); clearInterval(S.iv); DONE_K[S.k] = 1; } S = null; }
function clearPub(ms) { setTimeout(function () { if (!S && NET) NET.pub(null); }, ms || 0); }
function quiet() { var g = DS.G; return !!(g && g.save && g.sim && !g.scn && !g.ending && !g.sim.combat && !(DS.arenaCan && DS.arenaCan())); }
function sane(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  if (['ask', 'ok', 'no', 'run', 'end', 'bye', 'void'].indexOf(o.st) < 0) return null;
  if (typeof o.k !== 'string' || !/^[a-z0-9]{6,16}$/.test(o.k)) return null;
  return o;
}
function onState(from, raw) {
  var o = sane(raw), me = meId(); from = okId(from);
  if (!o || !from || !me || from === me || o.to !== me) return;
  var n = +o.n || 0, key = from + ':' + o.k; if (SEEN[key] != null && n <= SEEN[key]) return; SEEN[key] = n;
  if (o.st === 'ask') return onAsk(from, o);
  if (!S || S.id !== from || S.k !== o.k) return;
  S.lastIn = nowMs();
  if (o.st === 'no') { var why = o.why === 'busy' ? T.busy : o.why === 'ver' ? T.ver : T.refused; closeAsk(); endSession(); clearPub(); A('deny'); U().toast(why, 3600); return; }
  if (o.st === 'ok' && S.role === 'host' && S.st === 'ask') return onOk(o);
  if (o.st === 'void') return voidOut(false);
  if (o.st === 'bye') return onBye();
  if ((o.st === 'run' || o.st === 'end') && S.st !== 'ask') {
    if (S.role === 'guest' && S.st === 'wait' && (o.sd | 0) > 0) startDuel(o.sd | 0);
    if (S.core) S.core.take(o, performance.now()); else S.early = o;
    if (o.st === 'end') S.peerEnd = { w: o.w === 'arB' ? 'arB' : 'arA' };
  }
}
function famOfPeer(p) { return p.fam || '상대'; }
// 청하기 (방장)
DS.liveAsk = function (id) {
  var H = HL(), me = H && H.me(); id = okId(id);
  if (!me) { A('deny'); U().toast(T.needChamp); return false; }
  if (S) { A('deny'); U().toast(T.inUse); return false; }
  var why = DS.arenaCan ? DS.arenaCan() : null; if (why) { A('deny'); U().toast(why); return false; }
  if (!id || id === me.id || !net()) { A('deny'); U().toast(T.needNet); return false; }
  var k = Math.random().toString(36).slice(2, 12).replace(/[^a-z0-9]/g, '0'); while (k.length < 8) k += '0';
  var row = DS.hallRowOf ? DS.hallRowOf(id) : null, who = row && DS.hallFam ? DS.hallFam(row) : '';
  S = { id: id, k: k, role: 'host', st: 'ask', lastIn: nowMs(), who: who || '상대' };
  pub({ st: 'ask', to: id, k: k, c: me.c, pt: me.pt, al: me.al });
  var left = Math.round(LV.ask / 1000);
  var ov = U().overlay('<div class="result lvask"><h2>' + T.title + '</h2><p>' + esc(T.asking(S.who)) + '</p><p class="lvwait"><i class="lvdot"></i>' + T.waitAns + ' <b class="num">' + left + '</b></p><button class="btn wide" data-close>' + T.cancel + '</button></div>', 'modal center lvov');
  S.ov = ov; ov.classList.add('nodismiss'); A('open');
  S.iv = setInterval(function () { left--; var b = ov.querySelector('.lvwait b'); if (b) b.textContent = Math.max(0, left); if (left <= 0 && S && S.st === 'ask') { closeAsk(); endSession(); clearPub(); A('deny'); U().toast(T.noAns, 3600); } }, 1000);
  ov.onclose = function () { if (S && S.st === 'ask' && S.ov === ov) { var bid = S.id, bk = S.k; endSession(); pub({ st: 'bye', to: bid, k: bk }); clearPub(2500); } };      // 청을 거둔다 (상대의 묻는 창도 닫힌다)
  return true;
};
function closeAsk() { if (S && S.ov) { var o = S.ov; S.ov = null; try { o.onclose = null; o.close(); } catch (x) {} } }
// 청을 받았다 (손님)
function onAsk(from, o) {
  var H = HL(), me = H && H.me();
  if (DONE_K[o.k] || Math.abs(nowMs() - (+o.at || 0)) > LV.askOld) return;
  if (S) { if (S.id === from && S.k === o.k) return; return; }      // 다른 일을 하는 중: 답하지 않는다 (청한 쪽이 기다리다 거둔다)
  var reply = function (why) { DONE_K[o.k] = 1; pub({ st: 'no', to: from, k: o.k, why: why }); clearPub(3000); };
  if (!me) return;
  if (String(o.v || '') !== String(DS.BUILD || '')) return reply('ver');
  if (!quiet() || document.querySelector('#app .ov.lvov')) return reply('busy');
  var peer = H.peer(from, o.c, o.pt, o.al, 'lvA'); if (!peer) return reply('bad');
  S = { id: from, k: o.k, role: 'guest', st: 'asked', lastIn: nowMs(), peer: peer };
  var can = H.can(peer), left = Math.round((LV.ask - 5000) / 1000);
  var ov = U().overlay('<div class="result lvask"><h2>' + T.title + '</h2><p>' + esc(T.asked(famOfPeer(peer), peer.row.name)) + '</p><p class="hint sm">' + peer.row.tier + '단 · 전투력 ' + (+peer.row.pow || 0).toLocaleString() + '</p><p class="lvrule ' + (can.off ? 'off' : 'pr') + '">' + (can.off ? T.off + ' ' + DS.HALL_TXT.stake(can.pw, can.pl) : T.pr) + '</p><p class="lvwait"><b class="num">' + left + '</b></p>' +
    '<div class="hlbtn2"><button class="btn" data-lv="no">' + T.no + '</button><button class="btn gold" data-lv="yes">' + T.yes + '</button></div></div>', 'modal center lvov');
  S.ov = ov; ov.classList.add('nodismiss'); A('open'); try { U().haptic(40); } catch (x) {}
  var decline = function () { if (S && S.st === 'asked' && S.k === o.k) { closeAsk(); endSession(); reply('no'); } };
  S.iv = setInterval(function () { left--; var b = ov.querySelector('.lvwait b'); if (b) b.textContent = Math.max(0, left); if (left <= 0) decline(); }, 1000);
  ov.addEventListener('click', function (e) {
    if (e.target.closest('[data-lv="no"]')) { A('cancel'); decline(); return; }
    if (!e.target.closest('[data-lv="yes"]') || !S || S.st !== 'asked') return;
    var why = DS.arenaCan ? DS.arenaCan() : null; if (why) { A('deny'); U().toast(why); decline(); return; }
    var mine = HL().me(); if (!mine) { decline(); return; }
    A('slam'); clearInterval(S.iv); closeAsk(); S.st = 'wait'; S.mine = mine; S.lastIn = nowMs();
    pub({ st: 'ok', to: from, k: o.k, c: mine.c, pt: mine.pt, al: mine.al });
    S.tm = setTimeout(function () { if (S && S.st === 'wait' && S.k === o.k) { endSession(); clearPub(); U().toast(T.gone, 3200); } }, LV.wait);
  });
  ov.onclose = function () { if (S && S.st === 'asked' && S.ov === ov) decline(); };
}
// 상대가 받았다 (방장)
function onOk(o) {
  var H = HL(), me = H.me(), peer = me && H.peer(S.id, o.c, o.pt, o.al, 'lvB');
  clearInterval(S.iv); closeAsk();
  if (!peer || String(o.v || '') !== String(DS.BUILD || '')) { var id = S.id, k = S.k; endSession(); pub({ st: 'no', to: id, k: k, why: peer ? 'ver' : 'bad' }); clearPub(3000); A('deny'); U().toast(peer ? T.ver : T.badChamp, 3600); return; }
  S.peer = peer; S.mine = me; S.st = 'wait';
  startDuel(1 + Math.floor(Math.random() * 60000));
}
function runState(extra) { var o = S.core ? S.core.out() : (S.role === 'host' ? { h: 0, ga: 0, c: [], x: [] } : { g: 0, ha: 0, c: [], x: [] }); o.st = 'run'; o.to = S.id; o.k = S.k; if (S.role === 'host') o.sd = S.seed; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
// 싸움터를 연다 (두 쪽 모두)
function startDuel(seed) {
  var H = HL(), host = S.role === 'host', mine = host ? H.row(S.mine.c, 'lvA') : H.row(S.mine.c, 'lvB');
  var a = H.entry(host ? mine : S.peer.row, 'x:a', host), b = H.entry(host ? S.peer.row : mine, 'x:b', !host);
  var sess = S, can = H.can(S.peer); clearTimeout(S.tm);
  S.st = 'run'; S.seed = seed; S.can = can; S.lastIn = nowMs(); S.kindCfg = LV[net() && net().kind === 'db' ? 'db' : 'room'];
  H.start(S.peer, can);
  pub(runState());
  var last = null;
  var ov = DS.arenaHallDuel({ a: a, b: b, seed: seed, note: T.noteHost, live: hooks(sess),
    onDone: function (res) {
      if (S !== sess) return { win: false, off: false };
      var D = sess.D, w = D ? D.win : null, myWin = w === (host ? 'arA' : 'arB');
      if (sess.core && sess.peerEnd && !sess.core.solo && D && D.how !== 'out' && sess.peerEnd.w !== w) { sess.voided = 1; H.abort(); pub({ st: 'void', to: sess.id, k: sess.k }); return { win: myWin, off: false, 'void': 1 }; }
      last = H.settle(sess.peer, can, myWin);
      if (D && D.how !== 'out') pub(runState({ st: 'end', w: w }));
      return last;
    },
    line: function (o) { return o && o['void'] ? T.resVoid : o && o.off ? DS.HALL_TXT.resOff(o.w, o.l, o.d, o.pt) : DS.HALL_TXT.resPr; }, back: DS.HALL_TXT.resBack,
    after: function () { if (S === sess) endSession(); H.done(last); clearPub(1500); last = null; } });
  if (!ov) { H.abort(); pub({ st: 'bye', to: sess.id, k: sess.k }); endSession(); clearPub(1500); return; }
  sess.ov2 = ov;
}
function voidOut(tell) {
  if (!S) return; var sess = S;
  if (sess.voided) return; sess.voided = 1;
  if (tell) pub({ st: 'void', to: sess.id, k: sess.k });
  HL().abort(); if (DS.arenaHallAbort) DS.arenaHallAbort();
  if (S === sess) endSession(); clearPub(1500);
  A('deny'); U().toast(T.voidT, 5200);
}
function onBye() {
  var sess = S; if (!sess) return;
  if (sess.st === 'ask' || sess.st === 'asked' || sess.st === 'wait') { closeAsk(); endSession(); clearPub(); U().toast(T.gone, 3200); if (sess.st !== 'ask') HL().abort(); return; }
  var D = sess.D; if (!D) { sess.byeEarly = 1; return; }
  if (!D.done) { D.win = sess.role === 'host' ? 'arA' : 'arB'; D.how = 'out'; D.done = true; U().toast(T.byeT, 3200); }
}
// ── 연무장이 부르는 것들 ──
function hooks(sess) {
  var my = function (D) { return sess.role === 'host' ? D.A : D.B; }, hudAt = 0, pend = {};
  function ensure(D) {
    if (sess.core) return sess.core;
    sess.D = D; sess.core = new Core(sess.role, D, sess.kindCfg.dly);
    if (sess.early) { sess.core.take(sess.early, performance.now()); sess.early = null; }
    if (sess.byeEarly) { D.win = sess.role === 'host' ? 'arA' : 'arB'; D.how = 'out'; D.done = true; }
    return sess.core;
  }
  function bar(D, root) {
    var el = root.querySelector('.lvbar'); if (!el) return;
    var u = my(D), SKL = DS.SKILLS, h = '';
    (u.skills || []).slice(0, 5).forEach(function (id, i) { var K = SKL[id]; if (!K || K.ult) return; h += '<button class="sy lvk" data-ar="lv" data-op="k" data-i="' + i + '"><b>' + esc(K.name) + '</b><small>&nbsp;</small></button>'; });
    if (u.ult && SKL[u.ult]) h += '<button class="sy lvk lvu" data-ar="lv" data-op="u"><b>' + T.ult + '</b><small>&nbsp;</small></button>';
    h += '<button class="sy lvk lva" data-ar="lv" data-op="a"><b>' + T.man + '</b><small>조작</small></button>';
    h += '<button class="sy lvk lvq" data-ar="lv" data-op="q"><b>' + T.quit + '</b><small>&nbsp;</small></button>';
    el.innerHTML = h; el.dataset.on = '1';
    var hp = root.querySelector('.ar-hp.' + (sess.role === 'host' ? 'L' : 'R') + ' b'); if (hp && !hp.dataset.me) { hp.dataset.me = '1'; hp.insertAdjacentHTML('beforeend', ' <i class="lvme">' + T.meTag + '</i>'); }
  }
  function hud(D, root, now) {
    if (now - hudAt < 180) return; hudAt = now;
    var el = root.querySelector('.lvbar'); if (!el) return; if (!el.dataset.on) bar(D, root);
    var u = my(D), Lm = D.live[u.id], SKL = DS.SKILLS, sim = D.sim;
    el.querySelectorAll('.lvk').forEach(function (b) {
      var op = b.dataset.op, sm = b.querySelector('small'), txt = '', on = false, dim = false;
      if (op === 'k') {
        var id = (u.skills || [])[+b.dataset.i], K = SKL[id], cd = u.cd && u.cd[id] > 0 ? Math.ceil(u.cd[id]) : 0, need = K ? DS.skMpU(u, K) : 0;
        on = u.rsv === id; dim = !!cd || (u.mp || 0) < need; txt = on ? T.rsv : cd ? T.cd(cd) : (u.mp || 0) < need ? T.mp : need ? T.mp + ' ' + Math.round(need) : '';
        if (!Lm.man) dim = true;
      } else if (op === 'u') { var full = (u.uc || 0) >= 100; on = !!Lm.ult; dim = !full && !on; txt = on ? T.rsv : full ? '가득' : Math.floor(u.uc || 0) + '%'; b.classList.toggle('full', full); if (!Lm.man) dim = true; }
      else if (op === 'a') { on = !Lm.man; b.querySelector('b').textContent = Lm.man ? T.man : T.auto; txt = '조작'; }
      else if (op === 'q') { b.classList.toggle('on', pend.q > now); return; }
      if (pend[op + (b.dataset.i || '')] > now) on = true;
      b.classList.toggle('on', on); b.classList.toggle('dim', dim && !on); if (sm && txt) sm.textContent = txt; else if (sm) sm.innerHTML = '&nbsp;';
    });
    var cast = root.querySelector('.ar-tcast span');
    if (cast && sess.role === 'guest' && sess.core && !sess.core.solo && sess.core.tick > sess.core.hz && !D.done) { if (!sess.stall) sess.stall = now; if (now - sess.stall > 1200) cast.textContent = T.wait; } else sess.stall = 0;
  }
  return {
    ctlHtml: function () { return '<div class="lvbar"></div>'; },
    begin: function (D) { var c = ensure(D); c.t0 = performance.now(); },
    pump: function (D, now, view, root) {
      var c = ensure(D), evs = c.pump(now), t = nowMs();
      if (c.bad && !sess.voided) { voidOut(true); return evs; }
      if (!c.solo && t - sess.lastIn > LV.lost) { c.goSolo(); U().toast(T.lostT, 3600); }
      var gap = sess.role === 'guest' && !c.gq.length ? sess.kindCfg.ghb : sess.kindCfg.hb;      // 손님은 낼 명령이 없으면 드문드문 (살아 있다는 표시와 견줌 값만)
      if (!sess.pubAt || t - sess.pubAt >= gap) { sess.pubAt = t; if (S === sess && !c.solo) pub(runState()); }
      try { hud(D, root, now); } catch (x) { if (DS.DEBUG) throw x; }
      return evs;
    },
    click: function (t, D) {
      var c = sess.core; if (!c || D.done) return;
      var op = t.dataset.op, u = my(D), Lm = D.live[u.id], ok = false;
      if (op === 'q') { if (pend.q > performance.now()) { DS.arenaClose(); return; } pend.q = performance.now() + 3000; A('deny'); U().toast(T.quitAsk, 2600); return; }
      if (op === 'k') { if (!Lm.man) { A('deny'); return; } ok = c.input('k', +t.dataset.i, 0); pend['k' + t.dataset.i] = performance.now() + c.dly * LV.tick + 300; }
      else if (op === 'u') { if (!Lm.man) { A('deny'); return; } ok = c.input('u', 0, 0); pend.u = performance.now() + c.dly * LV.tick + 300; }
      else if (op === 'a') ok = c.input('a', Lm.man ? 1 : 0, 0);
      A(ok ? 'tap' : 'deny');
    },
    tap: function (x, y, D, view) {
      var c = sess.core; if (!c || D.done || !D.sim.inb(x, y)) return;
      if (c.input('m', x, y)) { A('tap'); try { view.float(x, y, T.move, '#9fd0ff', { dy: -6, life: 0.8, s: 0.9 }); } catch (e) {} }
    },
    leave: function (D) {      // 내가 나간다: 진다
      if (D.done) return;
      if (S === sess) pub({ st: 'bye', to: sess.id, k: sess.k });
      D.win = sess.role === 'host' ? 'arB' : 'arA'; D.how = 'out'; D.done = true;
    }
  };
}
DS.liveState = function () { return S ? { st: S.st, role: S.role, id: S.id, k: S.k, tick: S.core ? S.core.tick : 0, hz: S.core ? S.core.hz : 0, solo: !!(S.core && S.core.solo), bad: S.core ? S.core.bad : '', seed: S.seed || 0 } : null; };
DS.liveInput = function (op, a, b) { return !!(S && S.core && S.core.input(op, a, b)); };      // 시험
DS.liveDbg = function () { return S; };      // 시험
// 듣기: 게임이 서고 챔프가 있으면 (20초마다 살핀다)
setTimeout(function () { DS.liveListen(); setInterval(function () { if (!NET) DS.liveListen(); }, 20000); }, 9000);
})();
