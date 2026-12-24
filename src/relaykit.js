// 「내 것 쓰고 가」. 편성에서 자리를 내주는 사람과 새로 나갈 사람이 장비 한 점도 맞바꿀 수 있다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var last = new WeakMap();
function member(s,c) { return c.id===s.hero ? c.ps : DS.bearer(s,c,true); }
function label(c) { return DS.CLASSES[c.cls].name; }
function spec(s,c) { return DS.cmdSpec(c,c.id===s.hero,member(s,c)); }
function pair(u) { return u.fx && u.fx.pair || ''; }
function match(a,b) {
  return a && b && a!==b && a.split('.')[0]===b.split('.')[0];
}
// 무기와 옷이 모두 짝 장비일 때도 실제 출전 사양에 남은 한 쪽만 센다.
function mates(s,team,u) {
  var key=pair(u);
  return key && team.filter(function (c) { return match(key,pair(spec(s,c))); })[0];
}
function family(u) { return pair(u).split('.')[0]==='sun' ? '해와 달' : '형제'; }
function safe(s,id) {
  return id && !(s.lock && s.lock[id]) && !DS.hlOf(s,id);
}
function change(before,after,cls) {
  var fields=[DS.gearPowKind(null,cls)==='mag'?['mag','마공']:['atk','공격'],['def','방어'],['res','마방'],['mhp','체력']];
  for (var i=0;i<fields.length;i++) {
    var k=fields[i][0], a=Math.round(before[k]), b=Math.round(after[k]);
    if (a!==b && isFinite(a+b)) return fields[i][1]+' '+a+'→'+b;
  }
  return '';
}
// 짧은 칸에서는 방어가 깎이는 까닭도 같이 읽을 수 있게 한다.
function edge(g,t) {
  var e=g.fx && g.fx.eng;
  if (!e) return '';
  if (t) return {firstHit:'첫 공격',critTwin:'치명타 한 번 더',fightGauge:'첫 게이지 +'+t.v,
    mpRefund:'마나 회수',shieldLow:'위기 때 방패'}[t.key] || t.name;
  if (e.hurtGauge) return '맞으면 게이지 +'+e.hurtGauge;
  if (e.guardAlly) return '동료 피해 나눔';
  if (e.firstHit) return '첫 공격 +'+Math.round(e.firstHit*100)+'%';
  if (e.moonPhase) return '달에 따라 공방 교대';
  if (e.eva) return '회피 +'+Math.round(e.eva*100)+'%';
  if (e.hpRegen) return '체력 회복';
  return '';
}
function stamp(s,list) {
  return JSON.stringify(list.map(function (c) {
    var m=member(s,c);
    return [c.id,c.cls,c.L,m && m.id,m && m.pid,c.w,c.a];
  }));
}
DS.relayPlan=function (s,id,out) {
  var a=s.chars[id], b=s.chars[out], ready=DS.sortieCands(s);
  if (!a || !b || id===out || s.sortie.length!==DS.SORTIE_N() || !DS.sortieOn(s,out) ||
      DS.sortieOn(s,id) || ready.indexOf(a)<0 || ready.indexOf(b)<0 || s.party.indexOf(out)<0 ||
      s.party.indexOf(id)>=0 || s.sortie.some(function (e) { return ready.indexOf(s.chars[e.h])<0; })) return null;
  var team=s.party.filter(function (i) { return i!==out; }).map(function (i) { return s.chars[i]; });
  if (team.length!==DS.SORTIE_N() || team.some(function (c) { return !c || c.vac || c.down; })) return null;
  var before=spec(s,a), leaving=spec(s,b), old=mates(s,team,leaving), stays=mates(s,team,before);
  var plain=stays ? family(before)+(old && pair(before)===pair(leaving) ? ' 유지' : ' 완성') :
    old ? family(leaving)+' 풀림' : '';
  var best=null, recent=last.get(s);
  ['w','a'].forEach(function (sl) {
    var take=b[sl], give=a[sl];
    if (take===give || !safe(s,take) || !safe(s,give)) return;
    var g=DS.gear(take), r=DS.gear(give);
    if (!g || !r || g.slot!==sl || r.slot!==sl || !DS.canEquip(a,take) || !DS.canEquip(b,give) ||
        !DS.gearFits(a.cls,g) || !DS.gearFits(b.cls,r)) return;
    var copy=Object.assign({},a); copy[sl]=take;
    var after=spec(s,copy), ally=mates(s,team,after);
    var join=ally && pair(before)!==pair(after), undo=recent && recent.a===b && recent.b===a &&
      recent.sl===sl && recent.take===give && recent.give===take;
    // 1순위는 바로 되돌리기, 다음은 짝. 원래 장비로도 살아 있는 짝은 저절로 깨지 않게 한다.
    if (stays && !ally && !undo) return;
    var skill=(after.skills || []).filter(function (k) { return DS.SKILLS[k] && (before.skills || []).indexOf(k)<0; })[0];
    var grain=DS.temper(g,false,a.cls), prev=DS.temper(r,false,a.cls);
    var diff=change(before,after,a.cls), gain=DS.gearScore(g,a)-DS.gearScore(r,a);
    var rank=undo ? 6 : join ? 5 : skill ? 4 : grain && (!prev || grain.key!==prev.key || grain.v>prev.v) ? 3 :
      gain>0 && diff && (g.grade>=4 || g.enh || !DS.gearFits(a.cls,r)) ? 2 : 0;
    if (!rank || (best && rank<=best.rank)) return;
    var why=skill ? DS.SKILLS[skill].name : edge(g,grain) || diff;
    if (!why && !join && !undo) return;
    if (join) why=label(ally)+' · '+family(after)+(old && pair(leaving)===pair(after) ? ' 유지' : ' 완성');
    else if (undo) why='원래 장비로'+(stays && !ally ? ' · 짝 풀림' : '');
    else if (diff && why!==diff) why+=' · '+diff;
    best={rank:rank,a:a,b:b,sl:sl,take:take,give:give,why:why,mate:join ? ally.id : null, link:join ? pair(after) : null,
      key:stamp(s,team.concat([a,b])),who:member(s,a),from:member(s,b)};
  });
  return {plain:plain,offer:best};
};
// 두 사람 모두 원래 갖고 있던 물건만 교환한다. 미리 보기 뒤 주인이나 장비가 바뀌면 둘 다 그대로 둔다.
DS.relayWear=function (s,offer) {
  if (!offer) return false;
  var plan=DS.relayPlan(s,offer.a.id,offer.b.id), p=plan && plan.offer;
  if (!p || p.key!==offer.key || p.sl!==offer.sl || p.a!==offer.a || p.b!==offer.b ||
      p.from!==offer.from || p.who!==offer.who || p.why!==offer.why) return false;
  // 가방의 같은 장비나 후계 몫은 건드리지 않는다. 두 번의 장착이 모두 성공해야 내력까지 반영한다.
  // ghTouch가 착용자 전원의 레벨까지 맞추므로 장비를 건네지 않는 동료도 따로 복사한다.
  var rows=JSON.parse(JSON.stringify({chars:s.chars,mercs:s.mercs,gh:s.gh || {}}));
  var d=Object.assign({},s,rows,{gear:{}}), a=d.chars[p.a.id], b=d.chars[p.b.id];
  [p.take,p.give].forEach(function (id) { if (DS.gear(id).grade>=4 && !d.gh[id]) d.gh[id]={h:[]}; });
  DS.ghTouch(d);
  DS.unequip(d,b,p.sl);
  if (!DS.equip(d,a,p.take) || !DS.equip(d,b,p.give) || a[p.sl]!==p.take || b[p.sl]!==p.give) return false;
  p.a[p.sl]=p.take; p.b[p.sl]=p.give; s.gh=d.gh;
  last.set(s,p);
  return true;
};
DS.relayButton=function (p,index) {
  if (!p) return '';
  var esc=DS.ui.esc, g=DS.gear(p.take), give=DS.gear(p.give), name=label(p.b);
  return '<button type="button" class="kit-pass" data-pass="'+index+'" style="grid-column:'+(index+1)+'" aria-label="'+
    esc(name+' 대신 출전, '+g.name+' 받고 '+give.name+' 건네기')+'">'+
    '<b>'+DS.iconHtml('gear',p.take,{size:18})+(p.sl==='w'?'무기':'방어구')+'도 교환</b>'+
    '<span>'+esc(give.name)+' → <strong>'+esc(g.name)+'</strong></span><small>'+esc(p.why)+'</small></button>';
};
// 이 자리에서 건넨 물건은 다음 본편 한 판에서만 말을 건다. 교환과 내력 자체는 원래 저장에 남는다.
DS.relayStart=function (sim,s,sc) {
  var p=last.get(s);
  if (!p || p.spent || !sc || !sc.id || sc.pit) return;
  p.spent=true;
  var u=sim.byId['c'+p.a.id];
  if (!u || u.dead || p.a!==s.chars[p.a.id] || p.b!==s.chars[p.b.id] || p.a[p.sl]!==p.take ||
      p.b[p.sl]!==p.give || p.who!==member(s,p.a) || p.from!==member(s,p.b) || s.party.indexOf(p.b.id)>=0) return;
  var gear=DS.gear(p.take), t=DS.temper(gear,false,p.a.cls);
  sim.relayKit={id:u.id,gear:p.take,slot:p.sl,cls:p.a.cls,from:DS.charName(p.b,s),to:DS.charName(p.a,s),
    grain:t && t.key, mate:p.mate && p.link===pair(u) && 'c'+p.mate, count:0};
};
DS.relayEvent=function (sim,e) {
  var r=sim.relayKit, u=sim.byId[r.id];
  if (!u || u.dead) return;
  if (e.t==='gearfx' && e.id===u.id) {
    var m=r.mate && sim.byId[r.mate];
    if (e.k==='pair' && !r.linked && m && !m.dead && match(pair(m),pair(u))) {
      r.linked=family(u);
      sim.relayLight={a:m.id,b:u.id,armor:pair(u).split('.')[0]!=='sun'};
    }
    if (e.k===r.grain) r.grainUsed=true;
  }
  if (e.t!=='hit' || !(e.v>0)) return;
  var foe=sim.byId[r.slot==='w' ? e.id : e.by];
  if (!foe || foe.side===u.side || (r.slot==='w' ? e.by : e.id)!==u.id) return;
  r.count++;
};
function reply(r) {
  if (r.cls==='mar') return '악! 장비 이상 무! 제 손은 조금 떨립니다!';
  if (r.linked==='형제') return '안주머니에 쪽지가 있더라. ‘다치면 혼난다.’ 글씨 보니 네가 썼지?';
  if (r.linked==='해와 달') return r.cls==='arc' ? '시위에 달이 걸리길래 쏴 봤어. 저쪽 칼에서 해가 뜨더라.' :
    '집에 오는 길에 자꾸 손이 들리더라. 둘이 인사하나 봐.';
  if (r.slot==='a' && !r.count) return '옷을 갈아입는데 주머니에서 엿이 나왔어. 다음에도 한 번만 더 바꿔 입자.';
  if (r.slot==='a') return r.grainUsed && r.grain==='fightGauge' ? '옷이 가벼워서 먼저 뛰었어. 신발은 놓고 갈 뻔했네.' :
    '여기 푹 들어간 데 있지? 네가 이걸 안 줬으면 내 옆구리였어.';
  if (r.cls==='cav') return '말이 이걸 좋아해. 아까부터 줄곧 네 쪽에 고개를 숙이잖아.';
  if (r.cls==='mon') return '손잡이에 손가락 자국이 딱 맞더라. 우리 손 한번 대 볼래?';
  if (r.cls==='fly') return '하늘에서 떨어뜨릴까 봐 손에 묶었거든. 잠깐만, 이 매듭 좀 풀어 줘.';
  if (r.cls==='arc') return '네가 손잡이에 파 둔 눈금 말이야. 나도 옆에 한 줄 그었어.';
  return '손에 안 맞을 줄 알았는데. 봐, 다 끝났는데도 쥐고 있잖아.';
}
DS.relayResult=function (r) {
  if (!r || !(r.count || r.grainUsed || r.linked)) return '';
  var g=DS.gear(r.gear), esc=DS.ui.esc;
  return '<div class="fc-recap kit-reply">'+DS.iconHtml('gear',g.id,{size:32})+
    '<div><div class="fc-meta"><b>'+esc(r.from)+' → '+esc(r.to)+'</b><strong>'+esc(g.name)+(r.linked?' · '+r.linked:'')+
    '</strong></div><div class="fc-line">“'+esc(reply(r))+'”</div></div></div>';
};
// 첫 짝 발동 한 번만. 해와 달은 서로 스치고, 형제는 한가운데서 방패를 맞댄다.
DS.relayDraw=function (v,g) {
  var k=v.sim.relayLight, a=v.vu[k.a], b=v.vu[k.b];
  if (k.t==null) k.t=v.time;
  var t=(v.time-k.t)/1.3;
  if (t>=1 || !a || !b || a.u.dead || b.u.dead || v.calmN || DS.cineMode()==='off') { v.sim.relayLight=null; return; }
  var x=a.x*16+8, y=a.y*16+12, dx=(b.x-a.x)*16, dy=(b.y-a.y)*16;
  g.save();g.globalAlpha*=Math.min(1,t*6,(1-t)*3);
  g.strokeStyle='#fff0be';g.lineWidth=.75;g.beginPath();g.moveTo(x,y);
  g.quadraticCurveTo(x+dx/2,y+dy/2+14,x+dx,y+dy);g.stroke();
  for (var i=0;i<2;i++) {
    var f=(1-Math.cos(Math.PI*t))/2;
    if (k.armor) f=Math.min(.43,f);
    if (i) f=1-f;
    g.save();g.translate(x+dx*f,y+dy*f+28*f*(1-f));
    g.fillStyle=i?'#8cf4ff':'#ffda76';g.lineWidth=1;g.strokeStyle='#2a1f33';g.beginPath();
    if (k.armor) {
      g.moveTo(-3,-3);g.lineTo(3,-3);g.lineTo(3,1);g.lineTo(0,4);g.lineTo(-3,1);g.closePath();
    } else {
      g.arc(0,0,3.6,0,Math.PI*2);
      if (i) { g.moveTo(3,0);g.arc(1,0,2,0,Math.PI*2,true); }
    }
    g.fill();g.stroke();g.restore();
  }
  g.restore();
};
})();
