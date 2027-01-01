// node tools/h_skyfield.js · 실제 들판과 전투 틱. 전당에 접속하지 않는다.
'use strict';
const A = require('node:assert/strict'), D = require('./load')(), F = D.skyField;
function save() {
  const s = D.newSave('솔바람','inf'), h = s.chars[s.hero];
  const id = D.wiStart(s,'inf',()=>0,D.wiStartPool('inf')[0].id);
  h.ps.wa = 1; h.ps.ul = 'w_'+id+'_x'; h.L = h.ps.L = 110;
  h.ps.tz = h.ps.fz = 1; h.ps.tk = D.ascKey(['inf','cav','mag']);
  D.stdGear(h,11); D.pSync(s); s.ally = '바람숲';
  return s;
}
function field(s,zone) {
  const z = D.buildZone(zone||'starfall'), p = D.zoneEntry(z);
  const sim = new D.Sim({mode:'zone',seed:123,map:z.rows,inv:s.items});
  const me = sim.add(Object.assign({},D.partySpecs(s)[0],{x:p.x,y:p.y}));
  sim.leader = sim.heroId = me.id;
  D.fieldEnter(sim,z,s);
  return {sim,me,a:sim.sky};
}
function run(sim,n) { for (let i=0;i<n;i++) sim.tick(.05); }
const s = save(), {sim,me,a} = field(s), b = a.u, seen = new Set();
A.ok(!field(save(),'dawn').a);
A.equal(b.mhp,310000); A.equal(b.fw,2); A.equal(b.fh,2); A.match(b.name,/이천상/);
sim.rouse(b); sim.hurt(b,100,me,{});
A.ok(!b.aggro); A.equal(b.hp,b.mhp);
for (let i=0;i<13;i++) {
  run(sim,20); seen.add(b.x+','+b.y);
  A.equal(sim.occ.filter(e=>e===b).length,4);
  for (let x=b.x;x<b.x+2;x++) for (let y=b.y;y<b.y+2;y++) A.equal(sim.at(x,y).id,b.id);
}
A.ok(seen.size>=6,'순찰 '+[...seen]);
function start(m,a) {
  A.ok(F.start(m));
  for(let i=0;i<700 && !a.engaged;i++) m.tick(.05);
  A.ok(a.engaged && a.u.aggro,'추적 후 전투 '+JSON.stringify([a.u.x,a.u.y,m.cmds().map(u=>[u.x,u.y])]));
}
start(sim,a);
me.hp=me.mhp*.301; F.tick(sim); A.ok(!a.ask); A.ok(!F.beg(sim));
me.hp=me.mhp*.3; F.tick(sim); A.ok(a.ask); a.ask=false;
sim.t+=20; F.tick(sim); A.ok(!a.ask);
me.hp=me.mhp*.4; F.tick(sim); me.hp=me.mhp*.28; F.tick(sim); A.ok(a.ask);
A.ok(sim.t<a.until);
const hp=me.hp, spot=D.fieldSafeSpot(sim);
A.ok(F.beg(sim)); A.equal(me.hp,hp); A.ok(!a.ask && !a.engaged && !a.u);
A.equal(s.skyLocal.wins,1); A.ok(!F.beg(sim)); A.equal(s.skyLocal.wins,1);
A.equal(D.fpTile(spot.x,spot.y,me),0); A.ok(!sim.occ.includes(b));
run(sim,170); start(sim,a);
sim.kill(a.u,me);
A.equal(s.skyLocal.gen,2); A.equal(s.skyLocal.wins,0);
A.equal(s.skyLocal.hero.own,s.ally);
const next=JSON.parse(JSON.stringify(s)), t=field(next);
A.equal(t.a.u.mhp,me.mhp*100); A.equal(t.a.u.atk,Math.round(me.atk*1.5));
A.equal(t.a.u.ult,me.ult); start(t.sim,t.a);
t.me.hp=t.me.mhp*.3; F.tick(t.sim); A.ok(t.a.ask); t.a.ask=false;
t.sim.t=t.a.next-.1; F.tick(t.sim); A.ok(!t.a.ask);
t.sim.t=t.a.next; F.tick(t.sim); A.ok(t.a.ask); t.a.ask=false;
F.down(t.sim,{role:'merc',side:'ally'},t.a.u);
A.equal(next.skyLocal.wins,0); A.ok(t.a.engaged);
t.sim.kill(t.me,t.a.u);
A.equal(next.skyLocal.wins,1);
const r=field(next); A.equal(r.a.state.wins,1); start(r.sim,r.a);
r.sim.kill(r.a.u,r.me);
A.equal(next.skyLocal.gen,3); A.equal(next.skyLocal.wins,0); run(r.sim,70);
A.equal(r.a.u.mhp,me.mhp*100);
console.log('PASS 천마 · 2×2 순찰, 추적, 30%, 항복, 계승, 사망과 다음 대');

// 이전 저장에 값이 없어도 그대로 둔다. 이상한 값은 첫 주인으로 돌아간다.
const clean = s => D.fixSave(JSON.parse(JSON.stringify(s)));
A.equal(clean(save()).skyLocal,undefined);
A.deepEqual(clean(s).skyLocal,s.skyLocal);
const broken = Object.assign({},s,{skyLocal:{hero:{name:'x'},gen:55,wins:-1}});
const reset={era:2,gen:1,wins:0,hero:null};
A.deepEqual(clean(broken).skyLocal,reset);
const legacy=JSON.parse(JSON.stringify(s));
legacy.skyLocal.kills=7; delete legacy.skyLocal.wins;
A.deepEqual(clean(legacy).skyLocal,{...s.skyLocal,wins:7});
delete legacy.skyLocal.era;
const again=clean(legacy);
A.deepEqual(again.skyLocal,reset);
A.equal(again.chars[again.hero].w,s.chars[s.hero].w);
A.equal(field(again).a.u.mhp,310000);
const timed=field(again);
start(timed.sim,timed.a);
const pursuit=timed.sim, pursuer=timed.a.u;
D.fieldTeleport(pursuit,pursuer.x<pursuit.w/2 ? pursuit.w-2 : 1,pursuer.y<pursuit.h/2 ? pursuit.h-2 : 1);
A.ok(D.fpDist(pursuer,timed.me)>12);
pursuit.aiEnemy(pursuer);
A.ok(pursuer.aggro,'거리를 벌려도 결투 유지');
pursuer.stuck=14; pursuit.aiEnemy(pursuer);
A.ok(pursuer.aggro,'길이 막혀도 결투 유지');
pursuit.chk=0; pursuit.lastHit=pursuit.t-26; pursuit.tick(.05);
A.ok(timed.a.engaged && pursuer.aggro && pursuit.combat,'들판의 25초 추적 종료와 별개');
timed.sim.t=timed.a.until; F.tick(timed.sim);
A.ok(!timed.a.engaged && !timed.me.dead && !timed.a.u);
A.deepEqual(again.skyLocal,reset);

// 첫 손해가 30% 선을 건너뛰는 경우, 같은 틱의 추가 피해와 배속까지 멈춘다.
const c=field(clean(s)), m=c.sim, u=c.me, boss=c.a.u;
boss.fx={toll:1}; m.combat=true;
run(m,15); A.equal(boss.uc||0,0); A.equal(u.hp,u.mhp); delete boss.fx;
start(m,c.a); u.hp=Math.ceil(u.mhp*.31);
const hit=src=>m.hurt(u,u.mhp*4,src,{});
hit(boss);
A.ok(c.a.ask && u.hp>0 && u.hp<=u.mhp*.3);
const safe=u.hp, before=m.t;
hit({owner:boss.id,side:'enemy'}); m.update(.6);
A.equal(u.hp,safe); A.equal(m.t,before);
c.a.ask=false;
u.hp=Math.ceil(u.mhp*.31); F.tick(m); m.t+=4; hit(boss);
A.ok(c.a.ask && u.hp===1 && !u.dead,'다시 30%를 넘었다가 강타를 맞아도 먼저 경고한다');
c.a.ask=false;
u.hp=u.mhp; F.tick(m);
m.t+=3;
hit(boss); A.ok(u.hp>=.65*u.mhp);
hit(boss); A.ok(u.hp>=.52*u.mhp);
m.addStatus(u,'burn',12,3,boss.id);
m.addStatus(u,'slow',6,1,'another');
u.hp=Math.floor(u.mhp*.25); F.tick(m);
A.ok(F.beg(m)); A.ok(!u.st.burn && u.st.slow);

// 천마에게 실제로 들어가는 피해와 붉은 칸을 벗어난 뒤 열린 빈틈의 시작, 만료.
const d=field(clean(s)), q=d.sim, heir=d.a.u, player=d.me;
start(q,d.a);
function damage() {
  const n=heir.hp; q.hurt(heir,100,player,{}); return n-heir.hp;
}
A.equal(damage(),20);
q.resolve(heir,'sky_grip',[[player.x,player.y]],null); A.equal(damage(),20);
q.resolve(heir,'sky_grip',[[0,0]],null); A.equal(damage(),20,'빗나간 공격만으로 풀리지 않는다');
q.hurt(heir,heir.mhp*4,player,{});
A.equal(heir.hp,F.floor(heir)); A.equal(damage(),0);
// 같은 칸을 두 번 겨냥해도 취소된 예고의 회피는 다음 무공에 넘기지 않는다.
function escape(sk,manual) {
  q.moveTo(player,70,21); player.gauge=100;
  const c=heir.casting={sk,tiles:[[70,21]],c:[70,21]};
  player.order=manual ? {t:'move'} : null;
  A.ok(q.step(player,21*q.w+69));
  player.order=heir.casting=null;
  return c.c;
}
q._at=escape('sky_grip',false);
q.resolve(heir,'sky_grip',[[70,21]],null); A.equal(damage(),0);
escape('sky_grip',true); q._at=[70,21];
q.resolve(heir,'sky_grip',[[70,21]],null); A.equal(damage(),0);
q._at=escape('sky_step',true);
q.resolve(heir,'sky_step',[[70,21]],null,{b:0}); A.equal(damage(),0);
q.resolve(heir,'sky_step',[[70,21]],null,{b:2}); A.equal(damage(),300);
q.moveTo(player,70,27); A.equal(damage(),600);
q.t+=F.GAP; A.equal(damage(),0,'강기 회복 때 잃은 체력을 도로 채우지 않는다');
q._at=escape('sky_grip',true); q.moveTo(player,70,21);
q.resolve(heir,'sky_grip',[[70,21]],null); A.equal(damage(),0,'다시 들어와서 맞음');
console.log('PASS 저장 호환, 한방과 연속타, 같은 틱 항복 보호, 호신강기의 빈틈');

// 같은 틱에 양쪽의 지연 타격이 터질 때 옛 천마의 폭발을 무주공산 피해로 돌리지 않는다.
const e=field(clean(s)), king=e.a.u;
start(e.sim,e.a);
const who=e.me, hp0=who.hp;
king.hp=1; king.skyOpen=e.sim.t+1;
e.sim._wDmL=[{v:king,by:who,t:0,d:10,type:'magic'},{v:who,by:king,t:0,d:who.mhp*2,type:'magic'}];
run(e.sim,1);
A.ok(king.dead && !who.dead && who.hp===hp0 && !e.sim._wDmL.length);
const duel=field(clean(s)), foe=duel.a.u;
start(duel.sim,duel.a);
foe.hp=1; foe.skyOpen=duel.sim.t+1; foe.fx={hitSt:{poison:1}}; duel.me.fx={reflect:.4}; duel.sim.rand=()=>0;
duel.sim.attack(foe,duel.me);
A.ok(foe.dead && !duel.me.st.poison,'반사로 쓰러진 천마가 독을 남기지 않는다');
console.log('PASS 전대 천마의 동시 폭발과 반사');
