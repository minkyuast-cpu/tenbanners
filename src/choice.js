// 전민 戰民, 열 가문의 시대 — 2.5.0 「판의 선택지」: 3 · 13 · 24번 맺음 끝에 두 갈래 (글은 story2.js DS.CHOICE_TXT · 경전 §11)
//   고른 것은 대마다 따로 (DS.cycKey — 다음 세대의 장 · 대가 끊겨 다시 걸을 때 처음부터 다시 고른다). 뒷글은 줄의 ch 로 갈린다 (story.js DS.chOk): 4 · 8 · 14 · 16 · 18 · 20 · 21 · 23 · 25 · 27 · 29 · 31 · 32번, 엔딩, 막간 「배 위의 불」, 다음 세대의 장 29번 도입.
//   아직 안 골랐으면('') 뒷글은 처음 쓴 그대로(그 갈림의 '-' 줄) — 이미 그 판을 지난 옛 저장은 묻지 않고 그 길로 읽힌다.
//   보상은 작고 값이 비슷하다 (DS.CHOICE). 고를 때 한 번, 그 대에 한 번.
//   묻는 때: 그 판을 처음 깬 맺음 끝 (다음 세대의 장에서는 그 장에서 처음 깰 때 — 맺음 대신 묻는 줄 하나). 자동 시험(DS.G.quiet)과 봇(tools/bot.js → DS.chAuto)은 묻지 않고 a 를 고른다.
// 저장: save.chs = { k: 이번 대의 열쇠, 3: 'a' | 'b', 13: …, 24: … } (DS.chFix — save.js 의 fixSave 가 부른다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.CHOICE_IDS = [3, 13, 24];
//  tk 영웅 모집권 · gold 골드 · ember 맹주 병과의 〈불목〉 방어구 · uw 맹주 병과의 유니크 무기 (그 판 레벨)
DS.CHOICE = { 3: { a: { tk: 1 }, b: { ember: 1 } }, 13: { a: { tk: 1 }, b: { gold: 3000 } }, 24: { a: { uw: 1 }, b: { tk: 1 } } };
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function key(s) { return DS.cycKey ? DS.cycKey(s) : 'g1r0'; }
DS.chPick = function (s, n) { var c = s && s.chs; return c && typeof c === 'object' && c.k === key(s) && (c[n] === 'a' || c[n] === 'b') ? c[n] : ''; };
DS.chFix = function (s) {
  if (!s || typeof s !== 'object' || s.chs == null) return s;
  var c = s.chs; if (typeof c !== 'object' || Array.isArray(c) || typeof c.k !== 'string') { delete s.chs; return s; }
  var o = { k: c.k.slice(0, 16) }; DS.CHOICE_IDS.forEach(function (n) { if (c[n] === 'a' || c[n] === 'b') o[n] = c[n]; });
  if (validBack(c.back)) o.back = c.back;
  s.chs = o; return s;
};
// 지난 답은 첫 선택 직전까지는 옛 chs, 그 뒤에는 이번 chs.back에서 읽는다.
// 세 칸만 옮긴다. 대가 끊겼거나 바로 전 대가 아니면 가져오지 않는다.
function validBack(x) { return typeof x === 'string' && x.length === 3 && /^[ab-]{3}$/.test(x) && x !== '---'; }
function back(s) {
  var c = s && s.chs, g = s && DS.egGen(s);
  if (!c || !(g > 1)) return '';
  var now = key(s);
  if (c.k === now) return validBack(c.back) ? c.back : '';
  if (c.k !== now.replace(/^g[0-9]+r/, 'g' + (g - 1) + 'r')) return '';
  var a = DS.CHOICE_IDS.map(function (n) { return c[n] === 'a' || c[n] === 'b' ? c[n] : '-'; }).join('');
  return validBack(a) ? a : '';
}
DS.chOld = function (s, n) {
  var k = back(s).charAt(DS.CHOICE_IDS.indexOf(+n));
  return k === 'a' || k === 'b' ? k : '';
};
function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function heroCls(s) { var h = s && s.chars && s.chars[s.hero]; return h ? h.cls : 'inf'; }
function emberId(s) { var G0 = DS.CLS_GEAR[heroCls(s)] || DS.CLS_GEAR.inf; return G0.a[0] + '.A~ember'; }
DS.chRwText = function (n, k) {
  var r = DS.CHOICE[n] && DS.CHOICE[n][k]; if (!r) return '';
  if (r.tk) return '영웅 모집권 ' + r.tk + '장';
  if (r.gold) return fmt(r.gold) + '골드';
  if (r.ember) { var eg = DS.gear('heavy.A~ember'), ax = eg && (eg.affix || []).filter(function (x) { return x.key === 'ember'; })[0]; return '〈불목〉 방어구 한 점, ' + (ax ? ax.desc : '용암에서 화상을 입지 않는다'); }
  if (r.uw) return '맹주 병과의 유니크 무기 한 점';
  return '';
};
// 보상을 넣는다. 돌려주는 것: { txt: 받은 것, drop: 장비면 결과 창 줄 }
function give(s, n, k, sc) {
  var r = DS.CHOICE[n][k], out = { txt: DS.chRwText(n, k) };
  if (r.tk) s.tickets = (s.tickets || 0) + r.tk;
  if (r.gold) s.gold = (s.gold || 0) + r.gold;
  if (r.ember || r.uw) {
    var id = r.ember ? emberId(s) : null;
    if (r.uw) { var Gw = DS.CLS_GEAR[heroCls(s)] || DS.CLS_GEAR.inf; try { id = DS.rollGear({ L: (sc && sc.L) || 30, cat: Gw.w[0], grade: 4, boss: true, save: s }); } catch (x) { id = null; } if (!id || !DS.gear(id)) id = Gw.w[0] + '.A~keen5'; }
    var d = DS.lootPut ? DS.lootPut(s, id, { at: (sc && sc.name) || '' }) : null;
    if (!DS.lootPut) s.gear[id] = (s.gear[id] || 0) + 1;
    var g = DS.gear(id); out.id = id; out.drop = d;
    if (g) out.txt = g.name + (d && d.sold ? ' (가방이 가득해 ' + fmt(d.sold) + '골드에 팔았다)' : '');
  }
  return out;
}
// 고른다 (순수 — 화면 · 봇 · 시험이 같은 것). 이 대에 이미 골랐으면 null
DS.chSet = function (s, n, k, sc) {
  if (!s || DS.CHOICE_IDS.indexOf(+n) < 0 || (k !== 'a' && k !== 'b') || DS.chPick(s, n)) return null;
  var c = s.chs;
  if (!c || typeof c !== 'object' || c.k !== key(s)) {
    var old = back(s);
    c = s.chs = { k: key(s) };
    if (old) c.back = old;
  }
  c[n] = k; if (s.chPend && +s.chPend.n === +n) delete s.chPend;
  if (DS.egDawnAnswer && completed(s, DS.egGen(s))) DS.egDawnAnswer(s, n, k);
  return give(s, n, k, sc || (DS.scn ? DS.scn(n) : null));
};
// 순서가 자유로운 장에서는 갈림길이 서른 번째 승리일 수 있다.
// applyClear에서 이미 장이 닫힌 뒤라 이번 장을 다 깼다는 기록까지 맞춰 본다.
function completed(s,g) {
  var e=s.eg;
  return !!(g>1 && e && e.gen===g && !e.on && e.c && DS.egOn(s) &&
    e.hist && e.hist.some(function (h) { return h.g===g; }) &&
    DS.SCENARIOS.every(function (b) { return e.c[b.id]; }));
}
// 지금 물어야 하는가 (결과 창 앞): 그 판을 이 대에 처음 깼고 아직 안 골랐다
DS.chDue = function (s, sc, out) {
  if (!s || !sc || sc.pit || DS.CHOICE_IDS.indexOf(sc.id) < 0 || DS.chPick(s, sc.id)) return 0;
  if (sc.gen) {
    if (DS.egActive(s) && s.eg.gen === sc.gen) return sc.id;
    var eg=out && out.eg;
    return eg && eg.fresh && eg.done && eg.g===sc.gen && completed(s,sc.gen) ? sc.id : 0;
  }
  var p = s.chPend; if (p && typeof p === 'object' && +p.n === sc.id && p.k === key(s)) return sc.id;      // 4.2.0: 이긴 뒤 고르기 전에 창을 닫았던 판
  return out && out.first ? sc.id : 0;
};
DS.chAuto = function (s, sc, out) { var n = DS.chDue(s, sc, out || { first: true }); return n ? DS.chSet(s, n, 'a', sc) : null; };      // 봇: 묻지 않고 a
// 고른 뒤의 줄 (+ 받은 것 메모)
DS.chAfter = function (n, k, got, s) {
  var T = DS.CHOICE_TXT[n], scene = s && DS.nightClass(s, n);
  var l = scene && scene.pick === k ? scene.lines : (T && T[k] && T[k].after || []).slice();
  if (got && got.txt) l.push(DS.say('memo', String(DS.CHOICE_TXT.got).replace('{r}', got.txt)));
  return l;
};
// 다음 세대의 장 29번 도입: 이 장에서 고른 갈림의 뒷모습 (지난 대의 것은 이미 장부에)
DS.chEgLines = function (s) {
  var scene = DS.nightClass(s, 29);
  if (scene) return scene.lines;
  var out = []; DS.CHOICE_IDS.forEach(function (n) { var k = DS.chPick(s, n), T = DS.CHOICE_TXT[n]; if (k && T && T[k] && T[k].eg) out.push(T[k].eg); });
  return out;
};
var es0 = DS.egScn;
if (es0) DS.egScn = function (n, g, save) {
  var sc = es0.apply(this, arguments);
  if (sc && save && n === 29) { var l = []; try { l = DS.chEgLines(save); } catch (x) { l = []; } if (l.length) sc.intro = (sc.intro || []).concat(l); }
  return sc;
};

// ── 화면 (브라우저에서만) ──
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc;
DS.chUi = false;      // 시험이 켜면 자동 시험(quiet)에서도 창을 띄운다
DS.chOpen = function (n, sc, cb) {
  var sv = G.save, T = DS.CHOICE_TXT[n], egc = !!(sc && sc.gen);
  if (!T || !sv) { if (cb) cb(); return null; }
  function after(k) {
    var got = DS.chSet(sv, n, k, sc); U.persist();
    if (!got) { if (cb) cb(); return; }
    var l = DS.chAfter(n, k, got, sv); try { l = DS.storyFit ? DS.storyFit(l, sv) : l; } catch (x) {}
    if (G.quiet && !DS.chUi) { U.toast(String(DS.CHOICE_TXT.got).replace('{r}', got.txt), 2400); if (cb) cb(); return; }
    // 본편에서 줄마다 다른 소품을 준비한 경우에는 다시 보기와 같은 그림을 쓴다.
    var ownArt = !egc && l.some(function(line){return line && line.pic;});
    var night = !ownArt && DS.nightShot(sv, n, k);
    U.story(l, cb, T.who, { night: night || null, shot: { id: n, after: true } });      // 답은 그 화의 무대에서 잇는다 (창의 이름이 화의 이름과 달라도)
  }
  if (G.quiet && !DS.chUi) { after('a'); return null; }
  var old = egc ? DS.chOld(sv, n) : '', night = DS.nightAsk(n,old);
  var btn = function (k) { return '<button class="chb" data-ch="' + k + '">' + DS.nightIcon(n,k) + '<b>' + esc(T[k].l) + '</b>' + (T[k].sub ? '<i>' + esc(T[k].sub) + '</i>' : '') + '<small>보상: ' + esc(DS.chRwText(n, k)) + '</small></button>'; };
  var o = U.overlay('<div class="nc-view" aria-hidden="true">' + (DS.storyPic('choice_' + n) || DS.nightArt(n, old, 0, true)) + '</div>' +
    '<div class="story-box talk chbox"><div class="nc-head"><p class="who">' + esc(T.who) + '</p><span>' +
    (old ? '지난 대 · ' + esc(T[old].tag) : n + '화 · 이번 대의 선택') + '</span></div>' +
    '<p class="line">' + esc(night || (egc ? T.qg : T.q)) + '</p><div class="chs">' + btn('a') + btn('b') +
    '</div><p class="chn">이번 대에 한 번만 골라요. 뒷이야기가 달라져요.</p></div>', 'modal chov nc-ask');
  var picked = false;
  o.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ch]'); if (!b || picked || !o.isConnected || G.save !== sv || performance.now() - o.born < 300) return;
    picked = true; U.A('ok'); o.close(); after(b.dataset.ch);
  });
  return o;
};
// 4.2.0: 처음 깬 그 자리에서 「아직 고르지 않았다」를 저장에 적는다 (onWin 의 저장보다 앞). 결과 창 앞에서 게임을 닫아도 다시 열면 이어 묻는다
//   (예전: 깬 것만 저장되어, 다시 열면 그 대에는 영영 고를 수 없었다)
var ac0 = DS.applyClear;
if (ac0) DS.applyClear = function (save, s) {
  var out = ac0.apply(this, arguments);
  try { if (save && save === G.save && G.sim && G.scn === s && s && !s.pit && out && (out.first || s.gen) && DS.chDue(save, s, out)) { save.chPend = { n: s.id, k: key(save) }; if (s.gen) save.chPend.g = s.gen; } } catch (x) { if (DS.DEBUG) throw x; }      // 4.3.0: 다음 세대의 장에서도 적는다 (g = 그 세대)
  return out;
};
var pendBusy = false;
setInterval(function () {
  try {
    var sv = G.save, p = sv && sv.chPend; if (!p || pendBusy) return;
    if (typeof p !== 'object' || DS.CHOICE_IDS.indexOf(+p.n) < 0 || p.k !== key(sv) || DS.chPick(sv, +p.n)) { delete sv.chPend; return; }
    if (p.g && !(DS.egActive(sv) && sv.eg.gen === p.g) && !completed(sv,p.g)) { delete sv.chPend; return; }
    if (p.g ? !(sv.eg.c && sv.eg.c[+p.n]) : !(sv.cleared && sv.cleared[+p.n])) { delete sv.chPend; return; }      // 깨지 않은 판의 것은 받지 않는다 (손댄 저장)
    var sg = document.getElementById('s-game'); if (!sg || sg.hidden || G.scn || G.ending || !G.sim || G.sim.combat || document.querySelector('.ov, .story, .cine')) return;      // 들판에 서 있고 아무 창도 없을 때만
    pendBusy = true; DS.chOpen(+p.n, p.g ? DS.egScn(+p.n, p.g, sv) : DS.scn(+p.n), function () { pendBusy = false; });
    setTimeout(function () { if (pendBusy && !document.querySelector('.ov.chov, .story')) pendBusy = false; }, 4000);      // 고르지 않고 닫혔으면 다시 묻는다
  } catch (x) { pendBusy = false; if (DS.DEBUG) throw x; }
}, 1500);
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var self = this, args = arguments, n = 0; try { n = DS.chDue(G.save, s, out); } catch (x) { n = 0; }
  if (!n) return sr0.apply(self, args);
  DS.chOpen(n, s, function () { sr0.apply(self, args); });
  return null;
};
})();
