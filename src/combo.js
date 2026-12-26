// 전민 3.4.0 「연계」 (combo.js): 서로 다른 가주(맹주)의 기술이 같은 적에게 3초 안에 이어 맞으면 그 기술이 더 아프다. 규칙은 engine.js P.combo.
//   표적에 맞은 보통 기술을 동료가 이어 쓸 때의 명령과 화면: ① 맞은 적 머리 위에 「연계 2」 「연계 3!」 ② 셋째 연계에는 화면 위쪽을 가르는 띠 (누가 누구의 뒤를 이었나)
//   ③ 지금 조작하는 가주가 이으면 연계가 되는 적이 있으면 기술 줄이 금빛으로 숨 쉰다 (「연계 기회」) ④ 결과 창에 그 판의 연계 수.
//   띠는 입력을 막지 않는다. 「사건 연출: 끔」과 조용한 시험(G.quiet)에서는 띠가 뜨지 않는다 (DS.comboForce 는 시험이 켠다). 뜨는 글과 단추의 빛은 늘 보인다.
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
// 「내가 이을게」. 직접 겨눈 기술이 맞은 뒤에만, 아직 안 친 동료의 보통 기술을 한 수씩 고른다.
// 시계와 참여자는 P.combo의 표식을 그대로 쓴다. 별도 판정으로 연계나 피해를 얹지 않는다.
var moves = {
  inf_bash:'도발', cav_hunt:'뛰어들기', fly_dive:'치고 빠지기', mar_hook:'끌어오기',
  pike_pin:'둔화', arc_mark:'표식', arc_retreat:'뒤로 빠지기', cle_combo:'기 전하기',
  cle_kick:'뛰어들기', cle_palm:'밀어내기', mon_smite:'보호막', mag_ember:'화상',
  mag_frost:'둔화', mag_bolt:'번개', sha_drain:'아군 회복'
};
function stage(s) {
  return s && s.mode==='scn' && s.duet && s.combat && !s.result && !s.std && !s.expRound &&
    !(s.tri && s.tri.run) && DS.BAL.combo;
}
function live(u) { return u && !u.dead && !u.veil && !u.gone && !u.arena && u.hp>0; }
function next(s,v,c) {
  var B=stage(s);
  return B && live(v) && v.side==='enemy' && v.aggro && !(v._invT>s.t) && c && c===v.cmb &&
    c.n<B.max && s.t-c.t<=B.win && live(s.byId[c.by]);
}
function free(s,u,c,o) {
  return live(u) && u.role==='cmd' && u.side==='ally' && u.id!==c.by && !(c.ids && c.ids[u.id]) &&
    (!u.order || u.order===o) && !u.rsv && !u.rsvU && !u.casting && !u.evadeAim && !(u.holdT>s.t) &&
    !(s.watch && s.watch.pick && s.watch.pick.id===u.id) && !(s.rear && s.rear.line[u.id]) &&
    !(s.dz.ally[u.y*s.w+u.x]) && !(u.fx && u.fx.seal);
}
function move(s,u,v,id) {
  var S=DS.SKILLS[id];
  if (!Object.prototype.hasOwnProperty.call(moves,id) || !S || !S.rng || S.ult || S.item ||
      u.cd[id]>0 || u.gauge<s.skCost(u,S) || u.mp<DS.skMpU(u,S) || u.skills.indexOf(id)<0) return;
  var lag=(S.beats ? S.beats[0] : 0) + Math.max(0,u.busy || 0);
  if (s.t-v.cmb.t+lag+0.1>DS.BAL.combo.win) return;
  var d=DS.fpDist(u,v), aim;
  if (S.tg==='enemy') {
    if (d<S.rng[0] || d>S.rng[1]) return;
  } else {
    aim=DS.windPlan(s,u,S,v);
    if (!aim || aim.ids.some(function(k){return !s.byId[k].aggro;})) return;
  }
  var e=S.eff[0], boost=e.vs && DS.vsHit(v,e.vs);
  var text=moves[id];
  if (v.role==='boss' || DS.fpBig(v)) {
    if (id==='mar_hook') text='둔화';
    if (id==='cle_palm') text='기 전하기';
  }
  // 연쇄 번개가 건너갈 수 있는 범위에 다음 무리가 있으면 직접 겨눌 때까지 아낀다.
  if (id==='mag_bolt') {
    var chain=S.eff.find(function(x){return x.t==='chain';});
    if (chain && s.units.some(function(f){
      return f.side==='enemy' && !f.dead && !f.aggro && DS.fpDist(v,f)<=chain.r*chain.n;
    })) return;
  }
  if (boost) {
    var key=e.vs.split('|').filter(function(k){return DS.vsHit(v,k);})[0];
    text=(key==='low'?'약해짐':DS.STATUS[key] ? DS.STATUS[key].name : '추가')+' ×'+(e.vx || 1.5);
  }
  return {by:u.id, id:id, mp:DS.skMpU(u,S), text:text, rank:boost ? 2 : aim && aim.ids.length>1 ? 1 : 0, aim:aim};
}
// 손을 뗄 때와 발동 직전에도 같은 사람이 같은 표적에 닿아야 한다. 추적 이동이나 재예약은 없다.
DS.linkReady=function(s,u,o) {
  var v=s.byId[o.tid || o.wind];
  return next(s,v,o.link) && free(s,u,o.link,o) && move(s,u,v,o.id);
};
DS.linkOptions=function(s) {
  var a=s && s.duet && s.duet.link, v=a && s.byId[a.id], out=[];
  if (!a || !next(s,v,a.c)) return out;
  s.cmds().forEach(function(u){
    if (!free(s,u,a.c)) return;
    var best;
    u.skills.forEach(function(id){
      var p=move(s,u,v,id);
      if (p && (!best || p.rank>best.rank)) best=p;
    });
    if (best) out.push(best);
  });
  return out.slice(0,2);
};
DS.linkSend=function(s,a,p) {
  if (!a || !s.duet || a!==s.duet.link || !p) return false;
  var u=s.byId[p.by], o={t:'skill', id:p.id, tid:a.id, link:a.c};
  var now=DS.linkReady(s,u,o);
  if (!now || p.text!==now.text || p.mp!==now.mp) return false;
  if (now.aim) { delete o.tid; o.wind=a.id; o.x=now.aim.x; o.y=now.aim.y; }
  s.setOrder(u.id,o);
  DS.duetCall(s,u,o);
  return true;
};
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc;
function nm(u) { var sv = G.save; if (!u) return ''; return u.role === 'cmd' && u.ch != null && sv && sv.chars[u.ch] && DS.charName ? DS.charName(sv.chars[u.ch]) : (u.mn || u.name || ''); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function strip(sim, e) {
  if ((G.quiet && !DS.comboForce) || mode() === 'off') return;
  if (DS.finStage && DS.finStage.on()) return;      // 32화 마지막 싸움: 하늘과 별을 띠로 덮지 않는다
  var host = document.getElementById('s-game'), a = sim.byId[e.from], b = sim.byId[e.by]; if (!host || !b) return;
  var old = document.getElementById('cmbin'); if (old) old.remove();
  var el = document.createElement('div'); el.id = 'cmbin'; el.className = U.calm && U.calm() ? 'calm' : ''; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="cmbs"><b class="cmbn">연계 ' + e.n + '</b><span>' + (a ? esc(nm(a)) + '<i></i>' : '') + esc(nm(b)) + '</span></div>';
  host.appendChild(el);
  setTimeout(function () { if (el.parentNode) el.remove(); }, 1500);
}
DS.comboLast = null;
var lastF = null, finT = null;
function see(sim, e) {
  var v = sim.byId[e.id]; if (!v) return;
  DS.comboLast = { n: e.n, id: e.id, by: e.by, from: e.from, t: sim.t };
  var big = e.n >= 3;
  if (lastF && lastF.sim === sim && lastF.by === e.by && lastF.n === e.n && sim.t - lastF.t < 0.4) return;      // 4.0.0: 한 기술이 여럿을 맞혀도 글은 한 번만 뜬다 (화면이 어지럽지 않게)
  lastF = { sim: sim, by: e.by, n: e.n, t: sim.t };
  if (DS.finStage && DS.finStage.on()) { if (finT != null && sim.t - finT < 2 && sim.t >= finT) return; finT = sim.t; }      // 그 싸움에서는 글자도 2초에 한 번까지
  if (G.view && G.view.float) G.view.float(v.x, v.y, '연계 ' + e.n + (big ? '!' : ''), big ? '#ffd35a' : '#ffe9a8', { dy: -26, life: big ? 1.5 : 1.15, big: big, pk: big ? 1.5 : 1.25 });
  if (big && G.view && G.view.burst && !(U.calm && U.calm())) G.view.burst(v.x, v.y, ['#ffd35a', '#fff3c4', '#ff9d4a'], 12, { spd: 30, up: 18, life: 0.7 });
  if (DS.Audio && DS.Audio.sfx) try { DS.Audio.sfx(big ? 'slam' : 'star'); } catch (x) {}
  if (big) strip(sim, e);
}
// 두 자리의 주인은 고정한다. 손가락을 댄 뒤 사정이 바뀌어도 옆 사람의 명령으로 옮겨 가지 않는다.
var tray, showing, slots;
function closeLink() {
  if (tray) tray.remove();
  tray=showing=slots=null;
}
function visible(s) {
  return s===G.sim && stage(s) && G.scn && !G.scn.pit && !G.stand && !G.ending && !G.hold &&
    !G.aim && !G.itemsOpen && !G.softUntil && !(DS.trioUI && DS.trioUI.aim);
}
function button(s,a,p) {
  var u=s.byId[p.by], cls=DS.CLASSES[u.cls] || {}, sk=DS.SKILLS[p.id];
  var b=document.createElement('button'), label=nm(u)+' · '+sk.name+' · '+p.text+' · 마나 '+p.mp;
  b.type='button'; b.dataset.link=p.id; b.setAttribute('aria-label',label);
  var glyph=DS.ICONS.indexOf('sk_'+sk.ic)>=0 ? DS.icon('sk_'+sk.ic,15) : '';
  b.innerHTML='<span>'+glyph+esc(cls.short || cls.name || nm(u))+'</span><b>'+esc(sk.name)+'</b>'+
    '<small>'+esc(p.text)+'</small><i>'+DS.icon('drop',11)+p.mp+'</i>';
  b.classList.toggle('match',p.rank===2);
  b.addEventListener('click',function(ev) {
    ev.stopPropagation();
    if (!b.isConnected || !visible(s) || !DS.linkSend(s,a,p)) { updateLink(); return; }
    closeLink();
    if (G.pause) U.toast(nm(u)+' · '+sk.name+' 지시');
  });
  return b;
}
function updateLink() {
  var s=G.sim, a=s && s.duet && s.duet.link;
  if (!a || !visible(s)) return closeLink();
  var pick=DS.linkOptions(s), host=document.getElementById('bot');
  if (!host || !pick.length) return closeLink();
  if (showing!==a || !tray || !tray.isConnected) {
    closeLink();
    showing=a; tray=document.createElement('div'); tray.id='link-play';
    var v=s.byId[a.id];
    tray.innerHTML='<div><b>'+(a.c.n+1)+'연계</b> <span>'+esc(v.name)+'</span><i></i><em></em></div>';
    slots=s.cmds().filter(function(u){return u.id!==(a.c.from || a.c.by);}).slice(0,2).map(function(u){
      var el=document.createElement('section'); tray.appendChild(el); return {by:u.id, el:el};
    });
    host.appendChild(tray);
  }
  slots.forEach(function(slot){
    var p=pick.find(function(q){return q.by===slot.by;}), k=p && [p.id,p.text,p.mp].join('/');
    if (slot.k===k) return;
    slot.k=k; slot.el.textContent='';
    if (p) slot.el.appendChild(button(s,a,p));
  });
  var remain=Math.max(0,DS.BAL.combo.win-(s.t-a.c.t));
  tray.style.setProperty('--left',remain/DS.BAL.combo.win);
  tray.querySelector('em').textContent=remain.toFixed(1)+'초';
}
// 전투가 끝난 뒤, 실제로 이어 맞은 기술에만 그 동료가 답한다.
var replies={
  inf_bash:'방패 뒤에 붙어. 나도 눈 꼭 감았어.',
  cav_hunt:'내가 먼저 봤어. 말이 먼저 뛰었고.',
  fly_dive:'위에서도 그 표식이 딱 보이더라!',
  mar_hook:'앗쎄이! 줄 좀 잡아 주십시오! 저도 같이 갈 뻔했습니다!',
  pike_pin:'발 묶어 뒀어. 신발만 벗고 갈 줄은 몰랐지.',
  arc_mark:'다음에도 같은 데를 노려. 잘 보이게 해 둘게.',
  arc_retreat:'내가 왜 뒤로 갔게? 네 자리 비워 준 거야.',
  cle_combo:'셋까지 세고 친다니까. 주먹으로 셌지.',
  cle_kick:'신발 한 짝 못 봤어? 저쪽으로 날아갔는데.',
  cle_palm:'손바닥 한 번에 저만큼이야. 박수는 못 쳐.',
  mon_smite:'등불이 보이면 내 쪽으로 와. 한 번은 막아 줄게.',
  mag_ember:'손 시리다기에. 너무 뜨거웠어?',
  mag_frost:'창끝에 혀 대지 마. 지난번에 누가 붙었거든.',
  mag_bolt:'머리 좀 눌러 줄래? 자꾸 서네.',
  sha_drain:'따뜻하지? 어디서 났는지는 묻지 말고.'
};
function reply(s,box,kv) {
  var r=s.duet && s.duet.reply;
  if (!r || !replies[r.sk] || box.querySelector('.rlost') || (G.lost && G.lost.length)) return;
  var a=s.byId[r.from], b=s.byId[r.by];
  if (!a || !b || a.dead || b.dead) return;
  var line=r.sk==='fly_dive' && !r.mark ? '내려오는 건 쉬워. 다시 올라가는 게 일이지.' : replies[r.sk];
  kv.insertAdjacentHTML('afterend','<p class="link-after"><small>'+esc(nm(a))+' → '+esc(nm(b))+' · '+esc(DS.SKILLS[r.sk].name)+'</small>'+esc(line)+'</p>');
}
var row = null, tagEl = null, lit = false;
function chance() {      // 지금 조작하는 가주가 이으면 연계가 되는 적이 있는가
  var sim = G.sim, B = DS.BAL && DS.BAL.combo; if (!sim || !B || !sim.combat || G.ending) return false;
  var me = sim.byId[G.sel]; if (!me || me.dead || me.role !== 'cmd') return false;
  var us = sim.units, i, v, c;
  for (i = 0; i < us.length; i++) { v = us[i]; c = v.cmb; if (v.dead || v.side !== 'enemy' || !c) continue; if (c.by !== me.id && sim.t - c.t <= B.win - 0.3) return true; }
  return false;
}
setInterval(function () {
  try {
    var sim = G.sim;
    if (sim && !sim._cmbW) { sim._cmbW = 1; var e0 = sim.emit; sim.emit = function (e) { if (e && e.t === 'combo') { try { see(sim, e); } catch (x) { if (DS.DEBUG) throw x; } } return e0.call(this, e); }; }
    updateLink();
    var on = !tray && chance();
    if (on !== lit) {
      lit = on; row = document.querySelector('#acts .arow.sk');
      if (row) row.classList.toggle('cmbok', on);
      var host = document.getElementById('bot');
      if (on && host) { if (!tagEl || !tagEl.isConnected) { tagEl = document.createElement('i'); tagEl.id = 'cmbtag'; tagEl.textContent = '연계 기회'; tagEl.setAttribute('aria-hidden', 'true'); host.appendChild(tagEl); } tagEl.hidden = false; }
      else if (tagEl) tagEl.hidden = true;
    } else if (on) { var r2 = document.querySelector('#acts .arow.sk'); if (r2 && !r2.classList.contains('cmbok')) r2.classList.add('cmbok'); }      // 기술 줄이 다시 그려졌을 때
  } catch (x) { if (DS.DEBUG) throw x; }
}, 150);
// 결과 창: 그 판의 연계 수
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var sim = G.sim, n = sim ? sim.cmbN || 0 : 0, top = sim ? sim.cmbTop || 0 : 0;
  var r = sr0.apply(this, arguments);
  if (n > 0) {
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], kv = box && box.querySelector('.kv');
    if (kv) reply(sim,box,kv);
    if (kv) kv.insertAdjacentHTML('beforeend', '<span>연계</span><b class="num cmbkv">' + n + '번' + (top >= 3 ? ' <small>3연계까지</small>' : '') + '</b>');
  }
  return r;
};
})();
