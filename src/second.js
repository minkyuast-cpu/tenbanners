// 두 번째 단에 피는 솜씨. 전투 중에만 기억한다. 새 저장 칸, 단추, 발동 주사위는 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var dist = DS.bodyDist, book = DS.SECOND, CD = DS.SECOND_CD = 12;
var when = {
  repeat:'같은 적을 연달아 맞히면', swap:'앞과 다른 적을 맞히면', third:'세 번째 적중마다',
  run:'이동 후 2초 안에 맞히면', plant:'2초 이상 자리를 지키고 맞히면',
  pair:'두 칸 안에 동료를 두고 맞히면', alone:'두 칸 안에 동료 없이 맞히면',
  duel:'혼자 떨어진 적을 맞히면', pack:'두 칸 안에 다른 적이 있는 적을 맞히면',
  high:'체력 80% 이상인 적을 맞히면', low:'체력이 절반 이하가 된 적을 맞히면',
  brave:'내 체력이 절반 이하일 때 맞히면', team:'동료가 4초 안에 맞힌 적을 맞히면',
  revenge:'마지막으로 나를 때린 적을 6초 안에 맞히면', dirty:'상태 이상에 걸린 적을 맞히면',
  ready:'행동 게이지가 반 이상 찬 적을 맞히면', line:'가로세로 일직선으로 맞히면',
  big:'최대 체력이 나 이상인 적을 맞히면', far:'세 칸 이상 떨어져 맞히면', kill:'적을 쓰러뜨리면',
  cast:'일반 기술을 마치면', hurt:'내가 맞으면', close:'붙은 적에게 맞으면',
  shot:'떨어진 적에게 맞으면', risk:'맞아서 내 체력이 절반 이하면',
  save:'동료가 맞아 체력이 절반 이하면', guard:'두 칸 안의 동료가 맞으면',
  arrow:'동료가 떨어진 적에게 맞으면', aid:'동료가 맞으면'
};
var aims = {
  mark:'그 적', twin:'그 적과 두 칸 안의 적 하나', fan:'그 적을 포함해 둘레 두 칸의 적 셋까지',
  line:'그 적과 그 뒤 직선 두 칸의 적', wave:'내 둘레 두 칸의 적 셋까지',
  next:'곁의 다른 적 하나, 없으면 그 적', fastest:'행동 게이지가 가장 찬 적', heavy:'최대 체력이 가장 큰 적',
  far:'가장 먼 적', low:'남은 체력 비율이 가장 낮은 적', near:'가장 가까운 적',
  self:'나', both:'나와 동료 한 명', ally:'맞은 동료', weak:'체력 비율이 가장 낮은 아군',
  two:'체력 비율이 낮은 아군 둘', front:'적과 가장 가까운 아군', rear:'적과 가장 먼 아군',
  side:'가장 가까운 동료', high:'공격이나 마공이 가장 높은 아군', wait:'행동 게이지가 가장 빈 아군', apart:'가장 먼 동료'
};
var effects = {
  double:'두 번 더 벤다', pierce:'방어를 무시하고 찌른다', smash:'적이 다칠수록 세게 내리친다',
  drink:'한 번 더 치고 그만큼 내 체력을 채운다', share:'한 번 더 치고 그만큼 가장 다친 아군을 고친다',
  cut:'베고 방어를 낮춘다', blast:'한 번 더 치고 행동 게이지를 깎는다', rebound:'받아치고 내게 보호막을 친다',
  seed:'6초 안에 다음 기본 공격을 맞으면 한 번 더 터진다', relay:'6초 안에 이 적을 기본 공격으로 먼저 친 아군의 행동 게이지 +10',
  wash:'젖게 하고 행동 게이지를 깎는다', tide:'젖으면 더 세게 때리고 물을 끼얹는다',
  spark:'젖은 적에게 두 배로 번개를 내린다', ignite:'불을 붙인다. 이미 타면 불꽃이 터진다',
  poison:'독을 건다', burn:'불을 붙인다', venom:'독을 걸고 공격을 낮춘다',
  delay:'행동 게이지를 22 깎는다', tax:'행동 게이지를 최대 14 훔쳐 내게 옮긴다', steal:'행동 게이지를 최대 14 빼앗아 가장 다친 아군에게 준다',
  snare:'느리게 만든다', ice:'느리게 하고 행동 게이지도 8 깎는다', silk:'느리게 하고 공격을 낮춘다',
  expose:'표식을 남기고 방어를 낮춘다', hunt:'표식을 남겨 아군 모두 더 세게 치게 한다',
  'break':'4초 동안 방어를 17% 낮춘다', fear:'공격과 방어를 함께 낮춘다', rewindFoe:'지금 찬 행동 게이지의 34%를 깎는다',
  stomp:'찍어서 느리게 한다', push:'한 칸 민다. 막히면 한 번 더 친다', gravity:'한 칸 당긴다. 못 당기면 느리게 한다',
  magnet:'두 적을 한 칸씩 당긴다. 움직일 수 없으면 행동 게이지를 깎는다',
  taunt:'나를 노리게 한다', tauntGuard:'보호막을 두르고 두 칸 안의 적을 도발한다',
  adapt:'행동 게이지가 60 이상이면 깎고, 아니면 체력이 반 이하일 때 추가타, 그 밖엔 방어를 낮춘다', contrast:'타는 적은 얼리고 나머지는 불태운다',
  order:'공격과 행동 게이지를 올린다', banner:'보호막을 씌우고 공격을 높인다', wall:'보호막을 씌운다',
  warm:'체력을 채우고 남은 몫은 보호막으로 돌린다', brace:'방어를 높이고 붙은 적을 되친다',
  riposte:'붙어서 때리는 적을 되친다', heal:'잃은 체력 일부를 되찾는다', cure:'해로운 효과를 풀고 보호막을 준다',
  tonic:'해로운 효과를 풀고 체력을 채운다', feast:'체력과 행동 게이지를 채운다', escape:'보호막과 행동 게이지를 준다',
  rewind:'대기 시간이 가장 길게 남은 일반 기술을 2초 앞당긴다. 없으면 행동 게이지를 준다',
  aim:'6초 안에 다음 기본 공격이 방어를 꿰뚫는 한 발을 더 쏜다', firehand:'6초 안에 다음 기본 공격에 불을 붙인다',
  rush:'행동 게이지 +20', spring:'둔화를 풀고 행동 게이지를 채운다', wind:'마나 +6. 넘친 몫은 행동 게이지로 간다',
  adaptAid:'해로운 효과가 있으면 풀고, 체력이 반 이하면 고치고, 아니면 보호막을 준다',
  copy:'공격과 방어 중 더 센 가호를 따라 한다. 없으면 되칠 준비를 한다'
};
function defensive(k) { return k === 'save' || k === 'guard' || k === 'arrow' || k === 'aid'; }
DS.secondInfo = function (id) {
  var g = book[id]; if (!g || !g.name) return null;
  return describe(g);
};
function describe(g) {
  var t = g.when, a = g.aim, w = when[t], aim = aims[a];
  if (a === 'both') aim = defensive(t) ? '나와 맞은 동료' : '나와 가장 가까운 동료';
  if (a === 'mark' && (defensive(t) || /^(hurt|shot|close|risk)$/.test(t))) aim = '때린 적';
  if (!defensive(t) && !/^(hurt|shot|close|risk|cast)$/.test(t)) w = '기본 공격 · ' + w;
  return {name:g.name, when:w, aim:aim, effect:effects[g.act], cd:CD};
}
DS.kinInfo = function (g,L) {
  var info=describe(g);
  info.cd=DS.kinCD(L);
  info.backup='조건을 못 채워도 기본 공격 '+DS.kinHits(L)+'회 적중 시 발동';
  return info;
};
function field(s) { return (s.mode === 'scn' || s.mode === 'zone') && s.expRound == null && !s.result; }
var ME = 'ally', VS = false;
// 천마의 고유기만 적 쪽에서 본다. 도중에 상대의 맞을 때 효과가 끼어들면 먼저 쓰던 쪽으로 돌아간다.
function see(s, u, f) {
  var side = ME, vs = VS;
  VS = !!(s.vs || u.sky); ME = VS ? u.side : 'ally';
  try { return f(); } finally { ME = side; VS = vs; }
}
function friend(a) { return a.side === ME && !a.dead && !a.veil && !a.gone && (VS || !a.arena) && (a.role === 'cmd' || a.role === 'merc' || a.sky); }
function foe(s, a) { return a && (VS ? a.side !== ME && a.side !== 'neutral' : a.side === 'enemy') && a.hp > 0 && !a.dead && !a.veil && !a.gone && (VS || !a.arena && a.aggro) && !(a.calmT > s.t || a._invT > s.t); }
function talent(u) {
  if (u.kinArt && (!VS || u.sky) && friend(u)) return u.kinArt;
  return u.wiSt && friend(u) && DS.tierOfL(u.L) >= 2 && book[u.wiSt];
}
function memo(u) {
  var id=u.kinArt?u.kinArt.id:u.wiSt;
  if (!u._second || u._second.id !== id) u._second = {id:id, n:0, ready:0};
  return u._second;
}
function hp(a) { return a.hp / a.mhp; }
function power(a) { return Math.max(a.atk || 0, a.mag || 0, 1); }
function allies(s) { return s.units.filter(friend); }
function enemies(s, u) { return s.units.filter(function (a) { return foe(s,a) && dist(u,a) <= 7; }); }
function near(a) { return function (b) { return dist(a,b); }; }
function rank(list, f) { return list.slice().sort(function (a,b) { return f(a)-f(b); }); }
function select(s, u, v, mate, a) {
  if (a === 'mark') return [v];
  if (a === 'self') return [u];
  if (a === 'ally') return [mate];
  var list, other;
  if (/^(both|weak|two|front|rear|side|high|wait|apart)$/.test(a)) {
    list = allies(s);
    if (a === 'two' || a === 'weak') return rank(list,hp).slice(0,a === 'two' ? 2 : 1);
    if (a === 'front' || a === 'rear') list = rank(list,near(v));
    if (a === 'high') list = rank(list,power);
    if (a === 'wait') list = rank(list,function (b) { return b.gauge; });
    if (a === 'side' || a === 'apart' || a === 'both') {
      list = rank(list.filter(function (b) { return b !== u; }),near(u));
      if (a === 'both') return mate || list.length ? [u,mate || list[0]] : [u];
    }
    return [(/^(rear|high|apart)$/.test(a) ? list[list.length-1] : list[0]) || u];
  }
  list = enemies(s,u);
  if (a === 'wave') return rank(list.filter(function (b) { return dist(u,b)<=2; }),near(u)).slice(0,3);
  if (a === 'fastest') return rank(list,function (b) { return -b.gauge; }).slice(0,1);
  if (a === 'heavy') return rank(list,function (b) { return -b.mhp; }).slice(0,1);
  if (a === 'low') return rank(list,hp).slice(0,1);
  if (a === 'near') return rank(list,near(u)).slice(0,1);
  if (a === 'far') return rank(list,near(u)).slice(-1);
  other = rank(list.filter(function (b) { return b !== v && dist(v,b)<=2; }),near(v));
  if (a === 'next') return [other[0] || v];
  if (a === 'line') {
    var x = v.x-u.x, y = v.y-u.y;
    return [v].concat(other.filter(function (b) {
      var dx = b.x-v.x, dy = b.y-v.y;
      return x*dy === y*dx && dx*x+dy*y > 0;
    }).slice(0,2));
  }
  return [v].concat(other.slice(0,a === 'twin' ? 1 : 2));
}
// 작은 덤은 공격 한 번보다 약하게. 여럿이면 나눈다. 맞을 때마다 난수를 더 뽑지 않는다.
function gauge(s,v,n,u) {
  var before = v.gauge;
  v.gauge = Math.max(0,Math.min(100,before+(n<0 && v.role === 'boss' ? n/2 : n)));
  var d = v.gauge-before;
  if (d) s.emit({t:'gauge',id:v.id,v:Math.round(d),by:u.id});
  return d;
}
function buff(s,v,k,p,t) {
  var b = v.buffs[k];
  if (p<0 && v.role === 'boss') p = Math.round(p/2);
  if (b && (p*b.p<0 || Math.abs(b.p)>Math.abs(p) || (b.p===p && b.t>=t))) return false;
  v.buffs[k] = {p:p,t:t};
  if (k === 'shd') v.buffs[k].mx = p;
  s.emit({t:'buff',id:v.id,s:k,p:p});
  return true;
}
function cleanse(s,v,slow) {
  if (slow ? !v.st.slow : !DS.aiDirty(v)) return false;
  if (slow) { delete v.st.slow; s.emit({t:'statusEnd',id:v.id,s:'slow'}); }
  else {
    v.st = {};
    for (var k in v.buffs) if (v.buffs[k].p<0) delete v.buffs[k];
    s.emit({t:'cleanse',id:v.id});
  }
  return true;
}
function pull(s,v,to) {
  if (!to || dist(v,to)<=1 || v.role==='boss' || v.fw>1 || v.fh>1) return false;
  var dx=to.x-v.x, dy=to.y-v.y, x=v.x, y=v.y;
  if (Math.abs(dx)>=Math.abs(dy)) x+=dx>0?1:-1; else y+=dy>0?1:-1;
  if (!s.pass(v.mt,x,y) || s.occ[y*s.w+x]) return false;
  s.moveTo(v,x,y);
  s.emit({t:'knock',id:v.id,x:x,y:y,pull:1});
  return true;
}
function taunt(s,u,v) {
  if (v.hateT>s.t && v.hateP>20) return false;
  v.hate=u.id; v.hateT=s.t+(v.role==='boss'?1:2); v.hateP=20;
  s.emit({t:'taunt',id:u.id,n:1,ids:[v.id],sk:1});
  return true;
}
function hit(s,u,v,k,pure) {
  if (!foe(s,v) || !friend(u) || s.result) return 0;
  var a=power(u)*s.bf(u,'atk'), d=pure ? 0 : (u.dtype==='phys'?v.def:v.res)*s.bf(v,'def')*0.5;
  var prev=v.hp, n=Math.max(1,Math.round(k*Math.max(a*0.15,a-d)));
  s.hurt(v,n,u,{type:u.dtype || 'phys',refl:true});
  return Math.max(0,Math.min(prev,prev-v.hp));
}
function effect(s,u,v,k,scale,other) {
  var amount=Math.max(1,Math.round(power(u)*scale*0.36)), n, a, b, key, ok=false;
  function strike(m,pure) { var h=hit(s,u,v,m*scale,pure); if (h) ok=true; return h; }
  function gain(p) { if (gauge(s,v,p,u)) ok=true; }
  function give(key,p,t) { if (buff(s,v,key,p,t || 4)) ok=true; }
  function status(key,t,p) {
    if (v.dead || s.result || v.st[key] && v.st[key].p>(p||0)) return;
    if (s.addStatus(v,key,t,p,u.id)) ok=true;
  }
  function heal(p) { var h=s.heal(v,p,false,u); if (h) ok=true; return h; }
  function wall(p) { if (p>0) give('shd',p,5); }
  switch (k) {
    case 'double': strike(0.22); strike(0.22); break;
    case 'pierce': strike(0.32,true); break;
    case 'smash': strike(0.25+0.42*(1-hp(v))); break;
    case 'drink': case 'share':
      a=k==='drink'?u:rank(allies(s),hp)[0];
      n=strike(0.15); if (n && !s.result) s.heal(a,n,false,u);
      break;
    case 'cut': give('def',-9); strike(0.24); break;
    case 'blast': gain(-7); strike(0.28); break;
    case 'rebound': ok=buff(s,u,'shd',amount,4); strike(0.24); break;
    case 'seed': case 'relay': case 'aim': case 'firehand':
      v['_second_'+k]={by:u.id,until:s.t+6,scale:scale}; ok=true; break;
    case 'wash': status('wet',5); gain(-10); break;
    case 'tide': n=v.st.wet?0.54:0.27; status('wet',5); strike(n); break;
    case 'spark': strike(v.st.wet?0.64:0.32,true); break;
    case 'ignite': if (v.st.burn) strike(0.5); else status('burn',5,1); break;
    case 'poison': status('poison',7,1); break;
    case 'burn': status('burn',5,1.5); break;
    case 'venom': status('poison',5,1); give('atk',-7); break;
    case 'delay': gain(-22); break;
    case 'tax': case 'steal':
      n=-gauge(s,v,-14,u);
      if (n) { gauge(s,k==='tax'?u:rank(allies(s),hp)[0],n,u); ok=true; }
      break;
    case 'snare': status('slow',3); break;
    case 'ice': status('slow',1.6); gain(-8); break;
    case 'silk': status('slow',1.8); give('atk',-8); break;
    case 'expose': status('mark',3,6); give('def',-8); break;
    case 'hunt': status('mark',4,10); break;
    case 'break': give('def',-17); break;
    case 'fear': give('def',-8); give('atk',-8); break;
    case 'rewindFoe': gain(-Math.ceil(v.gauge*0.34)); break;
    case 'stomp': status('slow',1.6); strike(0.24); break;
    case 'push': if (s.push1(u,v)) ok=true; else strike(0.34); break;
    case 'gravity': if (pull(s,v,u)) ok=true; else status('slow',2.6); break;
    case 'magnet': if (pull(s,v,other)) ok=true; else gain(-15); break;
    case 'taunt': ok=taunt(s,u,v); break;
    case 'tauntGuard':
      wall(amount);
      select(s,u,null,null,'wave').forEach(function (e) { if (taunt(s,u,e)) ok=true; });
      break;
    case 'adapt':
      if (v.gauge>=60) gain(-22); else if (hp(v)<=0.5) strike(0.5); else give('def',-14);
      break;
    case 'contrast':
      if (v.st.burn) { status('slow',2); gain(-9); } else status('burn',5,1.5);
      break;
    case 'order': give('atk',8); gain(8); break;
    case 'banner': give('atk',7); wall(amount); break;
    case 'wall': wall(Math.round(amount*1.6)); break;
    case 'warm': wall(amount-heal(amount)); break;
    case 'brace': give('def',10); give('ctr',16,2); break;
    case 'riposte': give('ctr',25,3); break;
    case 'heal': heal(Math.min(amount*2,(v.mhp-v.hp)*0.12)); break;
    case 'cure': ok=cleanse(s,v); wall(amount); break;
    case 'tonic': ok=cleanse(s,v); heal(amount); break;
    case 'feast': heal(amount); gain(8); break;
    case 'escape': wall(amount); gain(10); break;
    case 'rewind':
      n=0;
      for (key in v.cd) if (v.skills.indexOf(key)>=0 && v.cd[key]>n && DS.SKILLS[key] && !DS.SKILLS[key].ult) { n=v.cd[key]; a=key; }
      if (a) { v.cd[a]=Math.max(0,n-2); ok=true; } else gain(12);
      break;
    case 'rush': gain(20); break;
    case 'spring': ok=cleanse(s,v,true); gain(14); break;
    case 'wind':
      n=Math.min(6,Math.max(0,(v.mmp||0)-(v.mp||0)));
      if (n) { v.mp+=n; ok=true; }
      gain(2*(6-n)); break;
    case 'adaptAid':
      if (DS.aiDirty(v)) ok=cleanse(s,v);
      else if (hp(v)<=0.5) heal(amount*2); else wall(Math.round(amount*1.4));
      break;
    case 'copy':
      n=0;
      s.units.forEach(function (f) {
        if (f===u || !(friend(f) || foe(s,f)) || dist(u,f)>7) return;
        ['atk','def'].forEach(function (c) { b=f.buffs[c]; if (b && b.p>n) { n=b.p; a=c; } });
      });
      if (a) give(a,Math.min(15,n)); else give('ctr',20,3);
      break;
  }
  return ok;
}
function fire(s,u,g,v,mate) {
  var m=memo(u);
  if (s.result || m.ready>s.t || !friend(u)) return;
  if (!foe(s,v)) v=rank(enemies(s,u),near(u))[0];
  if (!v || dist(u,v)>7) return;
  var list=select(s,u,v,mate,g.aim), done=[];
  list.forEach(function (b,i) {
    if (!b || s.result || u.dead || !(friend(b) || foe(s,b))) return;
    if (effect(s,u,b,g.act,1/Math.sqrt(list.length),list[1-i])) done.push(b.id);
  });
  if (!done.length) return;
  var event={t:'second',id:u.id,wi:g.id,ids:done,help:list[0].side===ME};
  if (g===u.kinArt) {
    m.n=0; m.ready=s.t+DS.kinCD(u.L); event.kinArt=g;
  } else m.ready=s.t+CD;
  s.emit(event);
}
// 일회성 후속타. 새 고유기보다 먼저 꺼내야 심은 사람이 같은 칼질로 터뜨리지 않는다.
function follow(s,u,v) {
  ['seed','relay','aim','firehand'].forEach(function (key) {
    var a=key==='aim' || key==='firehand' ? u : v, k='_second_'+key, tip=a[k];
    if (!tip) return;
    delete a[k];
    var owner=s.byId[tip.by];
    if (tip.until<s.t || !owner || !friend(owner) || !foe(s,v) || s.result) return;
    if (key==='relay') gauge(s,u,10,owner);
    if (key==='seed') hit(s,owner,v,0.56*tip.scale);
    if (key==='aim') hit(s,u,v,0.36,true);
    if (key==='firehand') s.addStatus(v,'burn',5,1.5,owner.id);
  });
}
DS.secondHit = function (s,u,v,before) { return see(s,u,function () { return hit2(s,u,v,before); }); };
function hit2(s,u,v,before) {
  if (!field(s) || !friend(u) || (v.arena && !VS)) return;
  var g=talent(u), t=g && g.when, m=g && memo(u), last=m && m.last, team=v._secondBy && v._secondBy!==u.id && s.t-v._secondAt<=4;
  v._secondBy=u.id; v._secondAt=s.t;
  if (m) { m.last=v.id; if (!u.kinArt || m.ready<=s.t) m.n++; }
  if (v._second_seed || v._second_relay || u._second_aim || u._second_firehand) follow(s,u,v);
  if (!g || m.ready>s.t || s.result || u.dead) return;
  // 기본 공격 한 번에 한 칸만 찬다. 지원기는 마지막 적이 쓰러지면 다음 교전까지 기다린다.
  if (u.kinArt && m.n>=DS.kinHits(u.L)) { fire(s,u,g,v); return; }
  if (v.dead) { if (t==='kill') fire(s,u,g,null); return; }
  if (!foe(s,v)) return;
  var ok=false;
  switch (t) {
    case 'repeat': ok=last===v.id; break;
    case 'swap': ok=last && last!==v.id; break;
    case 'third': ok=m.n%3===0; break;
    case 'run': ok=u._stT!=null && s.t-u._stT<2; break;
    case 'plant': ok=s.t-(u._stT||0)>=2; break;
    case 'pair': case 'alone':
      ok=allies(s).some(function (b) { return b!==u && dist(u,b)<=2; }) === (t==='pair'); break;
    case 'duel': case 'pack':
      ok=enemies(s,u).some(function (b) { return b!==v && dist(v,b)<=2; }) === (t==='pack'); break;
    case 'high': ok=before>=0.8*v.mhp; break;
    case 'low': ok=hp(v)<=0.5; break;
    case 'brave': ok=hp(u)<=0.5; break;
    case 'team': ok=team; break;
    case 'revenge': ok=m.attacker===v.id && s.t-m.at<=6; break;
    case 'dirty': ok=DS.aiDirty(v); break;
    case 'ready': ok=v.gauge>=50; break;
    case 'line': ok=v.x===u.x || v.y===u.y; break;
    case 'big': ok=v.mhp>=u.mhp; break;
    case 'far': ok=dist(u,v)>=3; break;
  }
  if (ok) fire(s,u,g,v);
};
DS.secondHurt = function (s,v,src) { return see(s,v,function () { return hurt2(s,v,src); }); };
function hurt2(s,v,src) {
  if (!field(s) || !friend(v) || !foe(s,src)) return;
  var close=dist(v,src)<=1, low=hp(v)<=0.5;
  allies(s).forEach(function (u) {
    var g=talent(u); if (!g || src.dead || s.result) return;
    var t=g.when, ok=false;
    if (u===v) {
      if (t==='revenge') { var m=memo(u); m.attacker=src.id; m.at=s.t; }
      ok=t==='hurt' || (t==='risk' && low) || (t==='close' && close) || (t==='shot' && !close);
    } else {
      ok=t==='aid' || (t==='save' && low) || (t==='guard' && dist(u,v)<=2) || (t==='arrow' && !close);
    }
    if (ok) fire(s,u,g,src,v);
  });
};
DS.secondCast = function (s,u) { return see(s,u,function () { return cast2(s,u); }); };
function cast2(s,u) {
  var g=talent(u);
  if (g && g.when==='cast' && field(s)) fire(s,u,g,null);
};
})();
