// node tools/h_fivebattle.js · MEASURE=26 으로 세 조합의 양쪽 선공, 승부와 시간을 잰다.
'use strict';
const D = require('./load')(), A = require('node:assert/strict');
const cp = a => JSON.parse(JSON.stringify(a));
const jobs = ['inf','mag','cav','mar','mon','arc','sha','cle','fly','pike'];
const places = [0,2,4,11,13];
function card(job, level, i, id) {
  const s = D.newSave('바람', job), h = s.chars[s.hero], k = jobs.indexOf(job);
  const wi = D.wiStart(s, job, () => 0, id || D.wiStartPool(job)[0].id);
  h.ps.wa = 1; h.ps.ul = 'w_' + wi + '_x'; h.L = h.ps.L = level;
  if (level > 100) {
    h.ps.tz = h.ps.fz = 1;
    h.ps.tk = D.ascKey([job, jobs[(k + 3) % 10], jobs[(k + 7) % 10]]);
  }
  D.stdGear(h, D.tierOfL(level)); D.pSync(s);
  const c = D.hallSnap(s, 'h');
  A.ok(c && c.wi === wi && c.L === level);
  return { g: i + 1, p: places[i % 5], c };
}
function make(a, b, seed = 78) { return D.fiveBattle(a,b,{seed}); }
function press(x,grade=1) {
  if (x.tick % 200 === 80) {
    A.ok(x.guard('ally',grade)); A.ok(x.guard('enemy', 1));
  }
}
function end(x) {
  while (!x.done && x.tick < 1800) { press(x); x.step(); }
  A.ok(x.done && x.t <= 90 && x.tick === Math.round(x.t * 20)); return x;
}
function pool(L) { return jobs.map((job, i) => card(job, L, i)); }
const ten = pool(100), eleven = pool(110);
const army = [ten[0],ten[1],eleven[2],ten[8],ten[9]];
const opponent = [ten[5],ten[6],ten[7],eleven[3],eleven[4]];
// 같은 줄의 반대 칸으로 옮기며, 일부만 바꿨을 때는 전체 반전으로 기록하지 않는다.
for(let p=0;p<15;p++){
  const q=D.fiveFlipSlot(p);
  A.equal(Math.floor(q/5),Math.floor(p/5));
  A.equal(p%5+q%5,4); A.equal(D.fiveFlipSlot(q),p);
}
{
  const last={places:army}, swapped=army.map(m=>({...m,p:D.fiveFlipSlot(m.p)}));
  const title=t=>D.fiveFlipLabel(D.fiveMoves(last,t),t);
  A.equal(title(swapped),'좌우 반전 · 4명 이동');
  A.equal(title(army),''); A.equal(title(swapped.slice(1)),'');
  A.equal(title(swapped.slice(0,3).concat(army.slice(3))),'');
  A.equal(D.fiveSawUntil(129,{dead:false},130),false);
  A.equal(D.fiveSawUntil(131,{dead:true,deadT:6.45},130),false);
  A.equal(D.fiveSawUntil(131,{dead:true,deadT:6.5},130),true);
}
// 양쪽 모두 받은 순서가 달라도 같은 칸·씨앗·지휘라면 매 틱 결과가 같다.
for(const reverse of [false,true]){
  const [left,right]=reverse?[opponent,army]:[army,opponent];
  const order=line=>line.slice().sort((a,b)=>a.g-b.g);
  const copy=[left.slice().reverse(),right.slice(2).concat(right.slice(0,2))], original=cp(copy);
  const first=make(order(left),order(right)), second=make(...copy);
  for(const side of ['A','B']){
    const line=order(side==='A'?left:right);
    A.equal(second[side].length,line.length);
    second[side].forEach((u,i)=>A.deepEqual([u.generation,u.slot,u.name],[line[i].g,line[i].p,line[i].c.name]));
  }
  A.equal(first.hash(),second.hash());
  while(!first.done && first.tick<1800){
    const grade=2+Math.floor(first.tick/200)%3;
    press(first,grade);press(second,grade);
    A.deepEqual(first.step(),second.step());
    A.equal(first.hash(),second.hash());
  }
  A.ok(first.done && second.done); A.equal(first.win,second.win);
  A.deepEqual(copy,original);
}
const before = cp([army,opponent]);
for (const bad of [null,{},[],ten,[army[1],army[1]],[{...army[0],p:-1}],[{...army[0],c:{}}]]) {
  A.equal(make(bad,army), null); A.equal(make(army,bad), null);
}
const x = make(army,opponent), y = make(cp(army),cp(opponent));
A.ok(x && y && x.rows.length > x.rows[0].length);
A.deepEqual(x.rows, x.rows.slice().reverse().map(r=>r.split('').reverse().join('')));
A.equal(x.sim.live().length,10);
for (let i = 0; i < 5; i++) {
  const a = x.A[i], b = x.B.find(u=>u.generation===opponent[i].g);
  A.equal(b.slot, places[i]);
  A.equal(a.generation, army[i].g); A.equal(a.slot, places[i]);
  A.equal(a.x + b.x, x.sim.w-1); A.equal(a.y + b.y, x.sim.h-1);
  A.ok(a.y > b.y && a.side === 'ally' && b.side === 'enemy');
  A.ok(x.sim.at(a.x,a.y) === a && x.sim.at(b.x,b.y) === b);
  for (const u of [a,b]) {
    A.equal(x.sim.foes(u).length,5); A.ok(u.auto && u.wiSt && u.skills.length && u.ult);
    if (u.tk) A.ok(u.skills.includes(D.ASC[u.tk].sk) && u.ult === D.ASC[u.tk].ul);
  }
}
A.equal(x.hash(), y.hash());
A.ok(!x.guard('other', 1) && [5,-1,2.2,'3','4',null].every(n=>!x.guard('ally',n)));
// 복기 수집을 켠 재도전도 매 틱의 사건과 최종 판정이 같아야 한다.
const observed = D.fiveBattle(cp(army),cp(opponent),{seed:78,trace:D.fiveTrace('ally',{g:1,tick:381})});
const seen = { ally:new Set(), enemy:new Set() };
const random = Math.random;
try {
  Math.random = () => { throw Error('싸움 중에는 씨앗만 쓴다'); };
  while (!x.done && x.tick < 1800) {
    press(x); press(y); press(observed);
    const ev = x.step();
    A.deepEqual(y.step(),ev); A.deepEqual(observed.step(),ev);
    for (const e of ev) {
      const u = x.sim.byId[e.id];
      if (u) seen[u.side].add(e.t);
      if (e.t==='die' && u.generation && x.sim.byId[e.by]?.generation) A.equal(x.defeatedBy[u.id],e.by);
      A.ok(!['reward','lose','win'].includes(e.t));
    }
    if (!(x.tick % 20)) {
      A.equal(x.hash(),y.hash()); A.equal(x.hash(),observed.hash());
      for (const u of x.sim.live()) A.ok(x.sim.at(u.x,u.y) === u);
    }
  }
} finally { Math.random = random; }
A.ok(x.done && x.win && x.win === y.win);
A.equal(observed.win,x.win); A.equal(observed.hash(),x.hash());
A.deepEqual(x.step(),[]); A.equal(x.hash(),y.hash()); A.deepEqual([army,opponent],before);
for (const side of ['ally','enemy']) {
  for (const name of ['move','skill','ult','atk','second','fiveGuard']) A.ok(seen[side].has(name), side + ' ' + name);
}
A.deepEqual(x.defeatedBy,y.defeatedBy);
{
  const z=make(army,opponent);
  z.sim.kill(z.A[0],z.B[3]); z.sim.kill(z.B[2]); z.step();
  A.equal(z.defeatedBy[z.A[0].id],z.B[3].id);
  A.ok(!Object.hasOwn(z.defeatedBy,z.B[2].id),'출처 없는 탈락은 상대를 지목하지 않는다');
}
const pair = () => make([ten[0]],[ten[0]]);
// 지휘 판정이나 화면의 반올림과 무관하게 정확히 18초마다 양쪽의 피해가 커진다.
for (const side of ['ally','enemy']) for (const tick of [0,359,360,719,720,1080,1440,1799,1800]) {
  const z=pair(), v=z.sim.live(side)[0], u=z.sim.foes(v)[0], hp=v.hp;
  z.tick=tick;
  const mult=1+Math.floor(tick/360);
  A.equal(z.heat(),mult);
  z.sim.hurt(v,100,u,{});
  A.equal(hp-v.hp,100*mult);
  z.sim.hurt(v,100,u,{refl:true});
  A.equal(hp-v.hp,100*mult+100,'반사 피해에 배율을 다시 곱하지 않는다');
}
// 등급 0은 실패, 1은 자동, 2는 성공. 이미 피하거나 보호막이 다 받은 공격에는 쓰지 않는다.
for (const side of ['ally','enemy']) for (const grade of [0,1,2]) {
  const z = pair(), v = z.sim.live(side)[0], u = z.sim.foes(v)[0], hp = v.hp;
  const h = z.hash(), hits = {};
  A.ok(z.guard(side, grade, hits));
  if (grade) A.notEqual(h,z.hash());
  v.buffs.shd = {p:100,t:2};
  z.sim.hurt(v,100,u,{}); A.equal(v.hp,hp);
  z.sim.hurt(v,100,u,{}); z.sim.hurt(v,100,u,{});
  const guards = z.sim.drain().filter(e=>e.t==='fiveGuard');
  A.equal(v.hp, hp - 200 + (grade===2?140:grade===1?35:0));
  A.deepEqual(hits[v.generation],{count:2,damage:hp-v.hp,by:{[u.generation]:hp-v.hp}});
  A.equal(guards.length,grade); A.equal(z.stats[side].blocked,200-(hp-v.hp));
  if (grade) A.deepEqual(guards[0],{t:'fiveGuard',id:v.id,grade,by:u.id,v:35*grade});
}
{
  const z = pair(), u = z.A[0], v = z.B[0];
  u.busy = v.busy = 10; z.guard('enemy',2);
  for (let i=0; i<72; i++) z.step();
  z.sim.hurt(v,100,u,{}); A.equal(v.hp,v.mhp-100);
}
// 두 진영 모두 체력을 넘긴 타격과 실제로 1을 남긴 타격을 전과에서 구분한다.
for (const side of ['ally','enemy']) for (const keep of ['none','survivor','undying']) {
  const trace=D.fiveTrace(side), hits={};
  const z=D.fiveBattle([ten[0]],[ten[0]],{seed:78,trace}), v=z.sim.live(side)[0], u=z.sim.foes(v)[0];
  u.busy=v.busy=10; trace.begin(0); z.guard(side,0,hits); z.step();
  v.hp=23; v.trait=keep==='survivor'?keep:null; v.survX=false;
  v.fx={undying:keep==='undying'?2:0};
  v.buffs.shd={p:10,t:2};
  z.sim.hurt(v,100,u,{});
  const hit=z.step().find(e=>e.t==='hit' && e.id===v.id);
  A.equal(hit.v,90,'보호막 뒤의 원래 타격 숫자');
  A.equal(z.dmg[u.id],keep==='none'?23:22);
  A.equal(z.dmg[u.id],23-Math.max(0,v.hp));
  A.equal(z.dmg[v.id],0);
  A.equal(trace.exchange(100).received,z.dmg[u.id]);
  A.deepEqual(hits[v.generation],{count:1,damage:hit.lost,by:{[u.generation]:hit.lost}});
}
// 한 방을 버티고도 체력이 줄지 않았다면 지휘 피격과 협공 인원 모두 0명이다.
for(const side of ['ally','enemy']){
  const trace=D.fiveTrace(side), hits={};
  const z=D.fiveBattle([ten[0]],[ten[0]],{seed:78,trace}), v=z.sim.live(side)[0], u=z.sim.foes(v)[0];
  v.hp=1; v.trait='survivor'; v.fx={};
  z.guard(side,1,hits); z.sim.hurt(v,100,u,{});
  A.equal(v.hp,1); A.ok(v.surv); A.equal(z.active(side),null);
  A.deepEqual(hits,{}); A.equal(trace.attackers(0,v),0);
}
// 실제 지휘 때부터 50틱만 기록한다. 엇박 대기, 과잉 피해, 반사, 다른 쪽의 전과와 분리한다.
{
  const z=pair(), u=z.A[0], v=z.B[0], hits={};
  u.busy=v.busy=10;
  z.guard('ally',4,hits); z.guard('enemy',1);
  z.sim.hurt(u,100,v,{refl:true});
  z.sim.hurt(u,100,v,{type:'poison'});
  z.sim.hurt(v,100,u,{});
  for(let i=0;i<D.FIVE_BATTLE.rally;i++)z.step();
  z.sim.hurt(u,100,v,{});
  z.step(); z.sim.hurt(u,100,v,{});
  A.deepEqual(hits[u.generation],{count:1,damage:100,by:{[v.generation]:100}});
  const next={};
  z.guard('ally',0,next); u.hp=9; z.sim.hurt(u,100,v,{});
  A.deepEqual(next[u.generation],{count:1,damage:9,by:{[v.generation]:9}});
  A.equal(hits[u.generation].count,1);
}
// 소환수가 주인과 같은 대수를 가져도 주인의 칸에 대신 적지 않는다.
for(const side of ['ally','enemy']){
  const z=make(ten.slice(0,2),ten.slice(0,2)), v=z.sim.live(side)[0], [a,b]=z.sim.foes(v), hits={};
  z.guard(side,0,hits);
  v.fx={};
  for(const [src,n] of [[a,21],[b,33],[a,15],[{side:a.side,role:'summon',generation:a.generation},19]])
    z.sim.hurt(v,n,src,{});
  A.deepEqual(hits[v.generation],{count:4,damage:88,by:{[a.generation]:36,[b.generation]:33}});
}
// 최근 1초에 직접 때린 맹주 수. 실시간에서도 같은 대수의 양 진영을 구분한다.
for(const side of ['ally','enemy'])for(const live of [false,true]){
  const trace=D.fiveTrace(side,null,live), v={side,generation:1};
  const a={side:side==='ally'?'enemy':'ally',role:'cmd',generation:1}, b={...a,generation:2};
  // 두 구간의 양끝, 소환수 제외, 불완전한 복기와 다음 지휘의 초기화
  const duel=D.fiveTrace(side,null,live), me={...v,role:'cmd'};
  // 첫 판정 이전의 연타는 한 명으로 모은다. 실시간과 아직 지휘 전인 판에는 열지 않는다.
  duel.hit(79,me,a,12); duel.hit(80,me,a,21); duel.hit(80,me,b,6);
  duel.hit(80,me,{...a,role:'summon'},100); duel.hit(80,a,me,14);
  A.equal(duel.opening(),null);
  duel.begin(80);
  for(const t of [80,81,130,131,180,181]){
    duel.hit(t,me,a,t);duel.hit(t,a,me,2*t);
    duel.hit(t,a,{...me,role:'summon'},1000);duel.hit(t,me,{...a,role:'summon'},1000);
  }
  A.equal(duel.exchange(179),null);
  A.deepEqual(duel.exchange(180),live?null:{start:80,received:211,dealt:422,late:622,lateReceived:311});
  duel.begin(280);
  A.equal(duel.exchange(400),null);
  duel.hit(331,me,a,13);
  A.deepEqual(duel.exchange(380),live?null:{start:280,received:0,dealt:0,late:0,lateReceived:13});
  A.deepEqual(duel.opening(),live?null:{
    [side]:{1:{damage:39,by:{1:33,2:6}}},[a.side]:{1:{damage:14,by:{1:14}}}
  });
  if(!live && side==='ally'){
    A.deepEqual(D.fiveOpening(duel.opening(),1),{by:{1:33,2:6},count:2,received:39,dealt:14});
    A.deepEqual(D.fiveOpening(duel.opening(),2),{by:{},count:0,received:0,dealt:0});
  }
  // 지난 탈락 틱 이후, 우리 맹주 본인이 살아서 적 맹주에게 가한 피해만 센다.
  const extra={tick:358,g:1,damage:0};
  duel.begin(280,extra);
  duel.hit(358,a,me,8);
  duel.hit(359,a,{...me,dead:true},11);
  duel.hit(360,a,{...me,generation:2},12);
  duel.hit(361,a,{...me,role:'summon'},13);
  duel.hit(362,me,a,14);
  duel.hit(363,a,me,21);duel.hit(480,b,me,25);
  duel.begin(480);
  duel.hit(481,a,me,10);
  A.equal(extra.damage,live?0:46);
  trace.hit(1,v,a,10); trace.hit(2,v,a,20);
  trace.hit(3,v,{...b,side},10); trace.hit(3,v,{...b,role:'summon'},10); trace.hit(3,v,b,0);
  A.equal(trace.attackers(3,v),1);
  trace.hit(4,v,b,1);
  A.equal(trace.attackers(4,a),0);
  const us={...v,role:'cmd'};
  trace.hit(5,a,us,10);
  trace.hit(5,a,{...us,generation:2},10);
  trace.hit(6,a,us,30);
  A.equal(trace.attackers(6,a),2);
  A.equal(trace.attackers(25,a),1);
  A.equal(trace.attackers(26,a),0);
  A.equal(trace.loss({...v,mhp:400,deadT:0.5}),null);
  A.equal(trace.attackers(4,{...v,dead:true}),0);
  A.equal(trace.attackers(21,v),2);
  A.equal(trace.attackers(22,v),1);
  A.equal(trace.attackers(24,v),0);
}
// 탈락 직전 50틱. 같은 대수의 상대·아군, 한 틱 연타, 보호막과 넘친 피해를 구별한다.
for(const side of ['ally','enemy']){
  const prior={tick:60,g:1}, trace=D.fiveTrace(side,prior);
  const z=D.fiveBattle(ten.slice(0,2),ten.slice(0,2),{seed:78,trace});
  const [u,w]=side==='ally'?z.A:z.B, [a,b]=side==='ally'?z.B:z.A;
  for(const unit of z.sim.units)unit.busy=10;
  const advance=t=>{while(z.tick<t)z.step();};
  u.hp=u.mhp=1000;
  advance(9); z.sim.hurt(u,200,a,{});
  advance(10); z.sim.hurt(u,100,a,{});
  advance(11);
  z.sim.hurt(u,40,a,{}); z.sim.hurt(u,30,a,{});
  z.sim.hurt(u,20,b,{type:'burn'}); z.sim.hurt(u,15,b,{refl:true});
  z.sim.hurt(a,30,u,{}); z.sim.hurt(w,90,b,{});
  trace.hit(11,u,{role:'summon',generation:1},40);
  advance(59); A.equal(trace.compare(z.tick,u),null);
  advance(60);
  u.buffs.shd={p:50,end:z.t+1}; z.sim.hurt(u,80,b,{});
  A.equal(trace.loss({...u,mhp:1001,deadT:3}),null);
  A.deepEqual(trace.loss({...u,deadT:3}),{g:1,tick:60,by:{1:70,2:30},damage:100,count:2});
  advance(61); u.hp=5; z.sim.hurt(u,1000,b,{});
  A.deepEqual(trace.compare(z.tick,u),{by:{1:70,2:30},damage:100,count:2});
  A.equal(trace.compare(z.tick,w),null);
  A.equal(trace.compare(z.tick,{...u,dead:true,deadT:2.95}),null);
  A.equal(trace.loss(u),null);
  A.deepEqual(trace.loss({...u,mhp:350}),{g:1,tick:61,by:{2:35},damage:35,count:1});
  A.deepEqual(D.fiveTrace(side,prior).compare(60,u),{by:{},count:0,damage:0});
}
// 돌파와 패링이 겹칠 때 실제 체력에서 더한 양과 덜어 낸 양을 따로 센다.
for (const side of ['ally','enemy']) {
  const z = make(army,opponent), s = z.sim, rival = side==='ally'?'enemy':'ally';
  const u=s.live(side)[0], [v,w]=s.live(rival);
  z.guard(side,3); z.guard(rival,2);
  for(const opt of [{refl:true},{hz:true},{type:'poison'},{type:'burn'},{type:'reflect'}]){
    A.equal(s.fiveGuard(v,100,u,opt),100);
  }
  A.equal(s.fiveGuard(v,100,w,{}),100);
  A.equal(s.fiveGuard(v,100,u,{}),54);
  A.equal(s.fiveGuard(w,100,u,{}),54);
  A.equal(z.stats[side].extra,48); A.equal(z.stats[rival].blocked,252);
  A.equal(z.active(side).total,48); A.equal(z.active(rival).total,252);
  A.deepEqual(z.active(side).by,{[u.id]:48});
  A.deepEqual(z.active(rival).by,{[v.id]:126,[w.id]:126});
  A.equal(z.stats[side].perfect,1);
  z.guard(rival,0);
  A.equal(s.fiveGuard(v,100,u,{}),180);
  v.hp=110; A.equal(s.fiveGuard(v,100,u,{}),180);
  A.equal(z.stats[side].extra,138);
  A.equal(z.active(side).by[u.id],138);
  z.guard(side,4);
  A.deepEqual(z.queued(side).by,{});
}
{
  const z=pair(),u=z.A[0],v=z.B[0];
  u.busy=v.busy=10; z.guard('ally',3);
  for(let i=0;i<50;i++)z.step();
  A.equal(z.sim.fiveGuard(v,100,u,{}),180);
  z.step(); A.equal(z.active('ally'),null); A.equal(z.sim.fiveGuard(v,100,u,{}),100);
}
// 엇박의 대기와 발동을 두 쪽에서 각각 검사한다. 첫 50틱은 무방비다.
for(const side of ['ally','enemy']){
  const z=pair(), u=(side==='ally'?z.A:z.B)[0], v=(side==='ally'?z.B:z.A)[0];
  u.busy=v.busy=10;
  const h=z.hash(); A.ok(z.guard(side,4)); A.notEqual(z.hash(),h);
  A.equal(z.active(side),null); A.equal(z.queued(side).waitUntil,50);
  z.guard(v.side,2);
  for(let i=1;i<=101;i++){
    z.step();
    A.equal(!!z.queued(side),i<=50);
    A.equal(z.active(side)?.grade,i>50&&i<=100?3:undefined);
    A.equal(z.sim.fiveGuard(u,100,v,{}),100);
    A.equal(z.sim.fiveGuard(v,100,u,{}),i<=50?30:i<=100?180:100);
  }
  A.equal(z.stats[side].perfect,1);
}
A.equal(x.active('ally'),null); A.equal(x.guard('enemy',3),false);
// 정면으로 같은 두 팀. 치료와 소환은 양쪽 모두 자신의 편에게만 가고 주인이 쓰러지면 함께 떠난다.
{
  const list = [ten[0],ten[6]], z = make(list,list), s = z.sim;
  const recovered = [], summons = [];
  for (const [hurt, healer] of [z.A,z.B]) {
    hurt.hp -= 12000;
    s.resolve(healer,'heal',[[hurt.x,hurt.y]],hurt); recovered.push(z.heal[healer.id]);
    s.resolve(healer,'sha_raise',[[healer.x,healer.y]],null);
    const sub = s.live().find(v=>v.owner===healer.id);
    A.ok(sub && sub.side === healer.side && sub.role === 'summon'); summons.push(sub);
    A.equal(sub.type,'m_skeleton');
  }
  A.ok(recovered[0] > 0); A.equal(recovered[0],recovered[1]);
  A.equal(z.A[0].hp,z.B[0].hp); A.equal(summons[0].hp, summons[1].hp);
  for (const [i,team] of [z.A,z.B].entries()) {
    s.kill(team[1]); A.ok(summons[i].dead); z.step(); A.ok(!z.done);
  }
  s.kill(z.B[0]); z.step(); A.equal(z.win,'ally'); A.equal(z.how,'ko');
}
// 판정은 생존 맹주 수, 남은 체력 비율 합 순서. 소환수와 시작할 때 인원은 더하지 않는다.
{
  const z = pair();
  z.A[0].busy = z.B[0].busy = 100;
  end(z); A.equal(z.t,90); A.equal(z.win,'draw'); A.equal(z.how,'time');
  A.deepEqual(z.decision,{ally:{n:1,hp:1000000},enemy:{n:1,hp:1000000}});
  const w = pair(); w.max = 0.05; w.A[0].hp--; w.step(); A.equal(w.win,'enemy');
  A.ok(w.decision.ally.hp<w.decision.enemy.hp);
  const v = make(ten.slice(0,2),[ten[0]]); v.max = 0.05;
  v.A.forEach(u=>u.hp=1); v.step(); A.equal(v.win,'ally');
  A.equal(v.decision.ally.n,2); A.ok(v.decision.ally.hp<v.decision.enemy.hp);
  const r = pair(); r.sim.kill(r.A[0]); r.sim.kill(r.B[0]); r.step(); A.equal(r.win,'draw'); A.equal(r.decision,undefined);
}
// ORDERS=48 · 같은 열 명, 같은 위치와 전투 씨앗으로 한쪽의 지휘만 바꿔 네 판씩 진행한다.
if (+process.env.ORDERS) {
  const n=+process.env.ORDERS, rng=D.rng(881);
  const wins=[0,0,0,0], changed=[0,0,0,0], only=[0,0,0,0];
  const lineup=list=>list.slice(0,5).map((m,i)=>({...m,p:places[i]}));
  for(let i=0;i<n;i++){
    const list=(i%3?ten:eleven).slice();
    for(let j=list.length-1;j>0;j--){
      const k=Math.floor(rng()*(j+1)); [list[j],list[k]]=[list[k],list[j]];
    }
    const outcome=[1,2,3,4].map(grade=>{
      const z=make(lineup(list),lineup(list.slice(5)),88100+i);
      while(!z.done){press(z,grade);z.step();}
      return z.win;
    });
    outcome.forEach((v,j)=>{
      wins[j]+=+(v==='ally');changed[j]+=+(v!==outcome[0]);
      if(j>0 && v==='ally' && outcome.slice(1).filter(w=>w==='ally').length===1)only[j]++;
    });
  }
  console.log('대진',n,'자동·패링·돌파·엇박 승',wins,'자동과 다른 결과',changed,'수동 중 단독 승',only.slice(1));
}
if (+process.env.MEASURE) {
  const n = +process.env.MEASURE;
  for (const [L,R] of [[ten,ten],[eleven,eleven],[ten,eleven]]) {
    const rng = D.rng(76543);
    let wins = 0, bottom = 0, first = 0, clock = 0, ults = 0, time = 0;
    for (let j=0;j<n;j++) {
      const ids = jobs.map((_,i)=>i);
      for (let i=0; i<ids.length-1; i++) {
        const k=i+Math.floor((ids.length-i)*rng()); [ids[i],ids[k]] = [ids[k],ids[i]];
      }
      const lineup = pool => ids.slice(0,5).map((k,i)=>({...pool[k],p:places[i]}));
      const a = lineup(L), b = lineup(R);
      for (const swap of [false,true]) {
        const z = swap ? make(b,a,j+544) : make(a,b,j+443);
        let hit = false;
        while (!z.done) {
          press(z);
          for (const e of z.step()) {
            if (!hit && e.t==='hit' && e.by) { first += +(z.sim.byId[e.by].side==='ally'); hit = true; }
            if (e.t==='ult') ults++;
          }
        }
        wins += +(z.win===(swap?'enemy':'ally')); bottom += +(z.win==='ally'); clock += z.t; time += +(z.how==='time');
      }
    }
    const mean = x=>(x/(n*2)).toFixed(1);
    console.log(L[0].c.L,R[0].c.L,'총',n*2,'첫 팀 승',wins,'아래 승',bottom,'아래 선공',first,'평균 초',mean(clock),'필살',mean(ults),'시간 판정',time);
  }
}
console.log('PASS 역대 맹주전 · 배치, 자동 기술, 양쪽 패링과 돌파, 회복과 소환, 같은 판정');
