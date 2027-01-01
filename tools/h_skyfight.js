// node tools/h_skyfight.js. 실제 11단 사양을 쓰고 다른 사람의 전당 기록이나 저장에는 접근하지 않는다.
'use strict';
var A = require('assert').strict, D = require('./load')();
function copy(x) { return JSON.parse(JSON.stringify(x)); }
function setup(cls,tk,w,L) {
  w = w || D.wiStartPool(cls)[0];
  L = L || (tk ? 110 : 100);
  var ps = {wi:w.id,L:L,g:5,wa:1,t:'keen',ul:'w_'+w.id+'_x'};
  var ch = {id:1,name:w.n,L:L,cls:cls,ps:ps};
  if (tk) {
    ch.tk = ps.tk = tk; ch.tz = ps.tz = 1;
    ch.asU = ps.asU = tk.split('+').map(function (k) { return 'w_'+D.wiStartPool(k)[0].id+'_x'; });
  }
  D.stdGear(ch,D.tierOfL(L));
  return {hero:1,chars:{1:ch},name:'물결',ally:'소나무',mercs:[]};
}
function unit(s) { return D.partyCmdSpec(s,s.chars[1],s.chars[1].ps); }
function duel(a,h,seed) {
  var sim = new D.Sim({mode:'zone',seed:seed || 77,map:Array(32).fill('.'.repeat(32))});
  a.x = 14; a.y = 20;
  var me = sim.add(a), b = sim.add(D.skySpec(h,14,14));
  sim.hunt = true; sim.leader = sim.heroId = me.id;
  sim.sky = {u:b,engaged:true,slain:0,state:{gen:h ? 2 : 1,kills:0,hero:h || null}};
  b.aggro = sim.combat = true; b.gcd = 0; b.busy = .3;
  return {s:sim,me:me,b:b};
}
function verify(s) {
  var a = unit(s), h = D.skySnap(s,{},a);
  A.ok(h,a.name+' 기록');
  A.equal(h.name,a.name); A.equal(h.own,'소나무');
  A.deepEqual(D.skyClean(copy(h)),h);
  A.ok(JSON.stringify(h).length < 2048);
  var b = D.skySpec(copy(h),3,5);
  A.equal(b.role,'boss'); A.equal(b.side,'enemy'); A.ok(b.sky && b.big);
  A.equal(b.fw,2); A.equal(b.fh,2); A.equal(b.grp,undefined);
  A.equal(b.hpK,100); A.equal(b.mhp,a.mhp*b.hpK); A.equal(b.hp,b.mhp); A.equal(b.mp,a.mmp);
  ['atk','mag','def','res'].forEach(function (k) { A.equal(b[k],Math.round(a[k]*1.5),a.name+' '+k); });
  ['spd','mv','mt','rng','dtype','kind','atkKind','basic','drain','crit','wiSt','ult','ultP','ultR'].forEach(function (k) {
    A.deepEqual(b[k],a[k],a.name+' '+k);
  });
  A.deepEqual(b.skills.slice(0,3),['sky_step','sky_cut','sky_grip']);
  A.deepEqual(b.skills.slice(3),a.skills,a.name+' 기술');
  A.equal(D.skySnap(s,{},b),null);
  return h;
}
var mag = setup('mag','arc+cav+mag'), snap = verify(mag), saved = copy(snap);
var demo = duel(unit(mag),snap), sim = demo.s, me = demo.me, b = demo.b;
A.equal(me.dtype,'magic'); A.equal(b.dtype,'magic');
for (var y=14; y<=15; y++) for (var x=14; x<=15; x++) A.equal(sim.at(x,y),b);
A.equal(sim.at(16,15),null);
me.hp = 1; me.mp = 0; me.buffs.atk = {p:400,t:10};
A.deepEqual(D.skySnap(mag,sim,me.id),saved);
A.deepEqual(D.skySnap(mag,sim,{side:'ally',role:'summon',owner:me.id}),saved);
A.equal(D.skySnap(mag,sim,null),null);
A.equal(D.skySnap(mag,sim,{side:'ally',role:'summon',owner:'없음'}),null);
A.equal(D.skySpec(D.skySnap(mag,sim,me),0,0).hp,b.mhp);
A.deepEqual(snap,saved);
var bad = [null,{},[],{hp:NaN},{def:1e8},{spd:Infinity},{w:'__proto__'},{w:'heavy.A'},
  {cls:'constructor'},{tk:'arc+cav+inf'},{wi:'prototype'},{skills:'x'},{rng:[0,20]},
  {name:'  '},{name:'가'.repeat(33)},{ult:'i_horn'},{mt:'watch'}];
bad.forEach(function (patch,i) { A.equal(D.skyClean(i < 3 ? patch : Object.assign(copy(snap),patch)),null); });
var safe = D.skyClean(Object.assign(copy(snap),{name:'<칼>',own:'<손>',fx:{echo:999},skills:['sky_step','i_horn','__proto__','e_blast',snap.skills[0]]}));
A.equal(safe.name,'칼'); A.equal(safe.own,'손'); A.equal(safe.fx,undefined);
A.deepEqual(safe.skills,[snap.skills[0]]);
var key = snap.skills[1];
delete D.SKILLS[key]; A.equal(D.skyClean(snap).skills[1],key); A.ok(D.SKILLS[key].asx);
mag.chars[1].w = D.asura.trueId + '+11';
A.equal(verify(mag).ult,D.asura.trueSid);
mag.chars[1].w = 'staff.spark';
var staff = D.skySpec(verify(mag),0,0);
A.ok(staff.fx.splash); A.deepEqual(staff.fx,unit(mag).fx);
var all = Object.keys(D.WI), groups = Object.keys(D.ASC);
all.forEach(function (id) { var w = D.WI[id]; verify(setup(w.cls,null,w)); });
groups.forEach(function (tk) { tk.split('+').forEach(function (c) { verify(setup(c,tk)); }); });

// 용병의 마지막 일격을 맹주에게 넘기지 않는다. 핏줄은 받은 두 특성으로 다시 잇는다.
var home = setup('inf'), m = {id:12, L:90, n:'다래',g:4,type:'m_sword',pid:6,tm:[0,0,0,0,0,0]};
home.mercs.push(m);
home.lin = {P:{6:{id:6,hb:1,kinArt:['keen','guard']}}};
var person = D.partyMercSpec(home,home.chars[1],m), side = duel(unit(home),null), ally = side.s.add(person);
var heir = D.skySnap(home,side.s,ally), clone = D.skySpec(heir,1,1);
A.equal(heir.name,m.n); A.equal(heir.type,m.type); A.equal(heir.w,''); A.equal(heir.a,'');
A.equal(clone.hpK,100); A.equal(clone.hp,ally.mhp*clone.hpK); A.equal(clone.kinArt.name,person.kinArt.name);
A.deepEqual(clone.skills.slice(3),ally.skills);

// 일반 가주가 천마를 쓰러뜨려도 윗길 필살기를 잃거나 승계 기록이 비면 안 된다.
function inherit(L,finish) {
  var s=setup('inf',L>100?'arc+cav+inf':null,null,L), ch=s.chars[1];
  var who={id:21,L:L,g:4,n:'다래',type:'m_sword',h:1,o:ch.id,fz:1,tm:[0,0,0,0,0,0]};
  if (ch.tk) { who.tk=ch.tk; who.tz=1; who.asU=ch.asU; }
  s.hero=2; s.mercs.push(who);
  var t=duel(D.partyCmdSpec(s,ch,who),null), q=t.s, u=t.me, b=t.b;
  if (L>100) A.equal(u.ult,D.ASC[ch.tk].ul);
  else A.ok(L>70 ? D.ULTX[u.ult] : D.ULTS[u.ult]);
  b.hp=1; b.skyOpen=q.t+3; u.busy=b.busy=999;
  q.fld={save:s,kills:0};
  if (finish==='poison') {
    q.addStatus(b,'poison',8,4,u.id); b.st.poison.acc=2; q.tick(.05);
  } else if (finish==='summon') {
    q.hurt(b,40,{id:'pet',owner:u.id,role:'summon',side:'ally',x:u.x,y:u.y},{});
  } else q.hurt(b,40,u,{});
  A.ok(b.dead && s.skyLocal && s.skyLocal.gen===2,'가주 승계 '+L+' '+finish);
  var h=D.skyClean(copy(s.skyLocal.hero));
  A.equal(h.name,who.n); A.equal(h.ult,u.ult); A.equal(D.skySpec(h,3,5).ult,u.ult);
  if (L===70) A.equal(D.skyClean(Object.assign(copy(h),{ult:D.ultUp(h.ult,71)})),null);
}
inherit(70,'hit'); inherit(71,'hit'); inherit(81,'poison'); inherit(100,'summon'); inherit(110,'hit');

// 예고 칸을 벗어나면 나머지 박자에는 맞지 않는다. 마지막 발은 그때 안에 있는 사람을 민다.
var arena = duel(unit(home),null), field = arena.s, lord = arena.me, first = arena.b;
A.equal(first.name,'천마 이천상'); A.equal(first.skyHero,null); A.equal(first.skills.length,3);
field.moveTo(lord,15,16);
lord.busy = 100; lord.hp = lord.mhp = 50000;
A.ok(field.enemySkill(first,[lord])); A.equal(first.casting.sk,'sky_step'); A.equal(first.casting.t,2);
A.ok(field.dz.ally[16*field.w+15]);
function ticks(sim,n) { for (var i=0;i<n;i++) sim.tick(.05); }
ticks(field,39); A.equal(lord.hp,50000); ticks(field,1);
var hp = lord.hp; A.ok(hp<50000);
field.moveTo(lord,20,16); ticks(field,10); A.equal(lord.hp,hp);
field.moveTo(lord,15,16); ticks(field,9); A.ok(lord.hp<hp); A.equal(lord.y,18);
var beats = field.drain().filter(function (e) { return e.t==='beat' && e.sk==='sky_step'; });
A.deepEqual(beats.map(function (e) { return e.ids.length; }),[1,0,1]);
first.gauge=100; A.ok(field.enemySkill(first,[lord])); A.equal(first.casting.sk,'sky_cut');
A.equal(first.casting.tiles.length,14); ticks(field,27); A.ok(first.y>14); A.equal(field.at(first.x+1,first.y+1),first);
field.moveTo(lord,first.x+6,first.y);
first.gauge=100; A.ok(field.enemySkill(first,[lord])); A.equal(first.casting.sk,'sky_grip');
ticks(field,31); A.equal(lord.x,first.x+3);

// 법사의 계승 공격, 필살기, 무기 효과, 적 편의 소환과 2단 고유기를 실제 엔진으로 푼다.
var turn = duel(unit(home),snap), q=turn.s, boss=turn.b, rival=turn.me;
rival.busy=100; rival.hp=rival.mhp=100000;
A.ok(q.enemySkill(boss,[rival])); A.equal(boss.casting.sk,'sky_grip'); ticks(q,31);
boss.gauge=100; A.ok(q.enemySkill(boss,[rival]));
A.ok(q.drain().some(function (e) { return e.t==='skill' && e.sk===snap.skills[0] && e.id===boss.id; }));
boss.gauge=boss.uc=100; A.ok(q.enemySkill(boss,[rival])); A.equal(boss.uc,D.ULT.hitGain*q.ultUp(boss));
A.ok(q.drain().some(function (e) { return e.t==='ult' && e.sk===snap.ult && e.id===boss.id; }));
var caster = setup('sha','arc+cav+sha'), dark = duel(unit(home),verify(caster));
A.ok(dark.s.cast(dark.b,'xsha_legion',null)); ticks(dark.s,10);
A.equal(dark.s.units.filter(function (u) { return u.role==='summon' && u.owner===dark.b.id && u.side==='enemy' && u.hp<dark.b.mhp; }).length,2);
var wi = all.filter(function (id) { return D.SECOND[id].when==='cast'; })[0], w=D.WI[wi];
var second = duel(unit(home),verify(setup(w.cls,null,w)));
second.me.hp = second.me.mhp = 50000;
D.secondCast(second.s,second.b);
A.ok(second.s.drain().some(function (e) { return e.t==='second' && e.id===second.b.id; }));

// 위인 기술이 직접 만든 소환수는 주인의 원래 체력을 따른다. 주인이 지면 들판에 남지 않는다.
var rain = setup(D.WI.zhenghe.cls,null,D.WI.zhenghe), storm = duel(unit(home),verify(rain));
storm.me.busy=100;
storm.b.uc=100; A.ok(storm.s.enemySkill(storm.b,[storm.me])); ticks(storm.s,12);
var cloud = storm.s.units.filter(function (m) { return m.pet && m.owner===storm.b.id; })[0];
A.ok(cloud && cloud.summoned && cloud.side==='enemy'); A.equal(cloud.mhp,unit(rain).mhp);
storm.s.fld={save:home,kills:0}; storm.s.kill(storm.b,storm.me);
A.ok(cloud.dead); A.equal(storm.s.fld.kills,0);
A.equal(home.skyLocal.hero.name,storm.me.name); A.equal(home.skyLocal.gen,3);

// 기술의 실제 거리에서 위인 필살기와 11단 두 기술을 한 번씩 쓴다. 돌진 뒤에도 네 칸을 지켜야 한다.
function castCheck(s,base) {
  var h = D.skySnap(s,{},unit(s)), t = duel(unit(home),h), b = t.b;
  var id = base ? h.skills[0] : h.ult, sk = D.SKILLS[id];
  t.me.hp = t.me.mhp = 999999; t.me.busy=999;
  if (base) b.skyTurn=true; else b.uc=100;
  b.hp *= .5;
  var distance = sk.rng ? sk.rng[0] : sk.r0 || (sk.area==='ring' ? 2 : 1);
  t.s.moveTo(t.me,14,15+Math.max(1,distance)); t.s.enemySkill(b,[t.me]);
  A.ok(t.s.drain().some(function (e) { return e.t==='skill' && e.sk===id; }),id);
  var duration = sk.beats ? sk.beats[sk.beats.length-1] : .6;
  b.busy=999; ticks(t.s,Math.ceil((duration+.75)*20));
  A.ok(t.s.fits(b,b.x,b.y),id);
  A.equal(t.s.occ.filter(function (v) { return v===b; }).length,4,id);
}
all.forEach(function (id) { var w=D.WI[id]; castCheck(setup(w.cls,null,w)); });
groups.forEach(function (tk) {
  var s=setup(tk.split('+')[0],tk);
  castCheck(s,false); castCheck(s,true);
});

function run(cls,seed,L) {
  var tk = groups.filter(function (k) { return k.split('+').indexOf(cls)>=0; })[0];
  var test = duel(unit(setup(cls,tk,null,L)),null,seed), n=0;
  while (!test.me.dead && !test.b.dead && n++<2400 && test.b.aggro) test.s.tick(.05);
  return test.b.dead ? 1 : 0;
}
if (process.env.SKY_RATE) [105,110].forEach(function (L) {
  var wins=0, n=0;
  Object.keys(D.RISE_OF).forEach(function (cls) {
    for (var seed=500;seed<508;seed++) { wins+=run(cls,seed,L); n++; }
  });
  console.log('L'+L,wins+'/'+n);
});
console.log('PASS 천마군림보 3타, 월식참, 흑풍장, 마지막 일격, 장비, 소환수, 위인 '+all.length+', 초월 '+groups.length*3);
