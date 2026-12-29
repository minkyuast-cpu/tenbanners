// 새해 첫 종. 기기 시각을 움직여도 예고와 피해는 같은 칸에서 한 번만 나온다.
'use strict';
const assert=require('node:assert/strict'),D=require('./load')(),R=D.sunRaid,B=R.bell,d=B.day;
const start=Date.parse('2027-01-01T22:00:00+09:00');
assert.equal(d,5);
for(const [delta,mode] of [[-1800001,'early'],[-1800000,'hall'],[-1,'hall'],[0,'intro'],[8999,'intro'],[9000,'fight'],[1800000,'over']]){
  const s=B.schedule(start+delta);assert.equal(s.mode,mode);assert.equal(s.d,5);assert.equal(s.start,start);
}
assert.equal(B.schedule(R.first).mode,'early');
assert.equal(B.life(1000,1500,0),150);
assert.equal(B.life(1000,1500,149),1);
assert.equal(B.life(1000,1000,150),0);
const tiles=Array.from({length:110},(_,i)=>({x:i%11,y:4+Math.floor(i/11)}));
const dist=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
for(const C of [B.live,B.trial]){
  const moves=new Set();
  assert.equal(C.name(C.reveal-1),'첫눈의 산양');assert.equal(C.phase(C.reveal-1),3);
  assert.equal(C.name(C.reveal),'달을 삼킨 늑대');assert.equal(C.phase(C.reveal),4);
  for(const day of [d,d+1])for(let i=0;i<=R.maxTick;i++){
    const p=C.pattern(day,i);
    if(p.hit>=R.length)continue;
    moves.add(p.move);
    assert.equal(p.rocks.length,({5:2,11:5,15:3})[p.move]||0);
    for(const rock of p.rocks)assert(R.red(p,rock),p.name+' 착탄 지점');
    assert.equal(new Set(p.rocks.map(r=>r.y*11+r.x)).size,p.rocks.length);
    assert.equal(C.hazard(day,p.at).i,i);
    assert.equal(C.hazard(day,p.hit).i,i);
    assert(p.at<p.hit&&p.hit<C.cue(i+1)-360);
    assert.equal(p.phase,C.phase(p.hit));
    if(p.at<C.reveal)assert(p.move<12);
    const a=C.bossAt(day,p.at),b=C.bossAt(day,p.hit);
    assert.equal(dist(a,b),0);assert.equal(dist(a,p.origin),0);
    const spawn=C.spawn(day,p.hit-1);
    assert.equal(spawn.tick,i-1);assert.equal(C.spawn(day,p.hit).tick,i);assert(!R.red(p,spawn));
    const safe=tiles.filter(t=>!R.red(p,t)),hot=tiles.filter(t=>R.red(p,t));
    assert(safe.length&&(hot.length||p.freeze));
    for(const t of hot){
      const steps=Math.min(...safe.map(n=>dist(n,t)));
      assert(steps*230+450<p.hit-p.at,p.name);
    }
    const u={...hot[0],course:C,d:day,tick:i-1,hp:2500,slipped:i};
    assert.equal(R.bounds(u,p.hit-1).length,0);
    assert(R.bounds(u,p.hit)[0].hurt>0);
    assert.equal(R.bounds(u,p.hit).length,0);
  }
  assert.equal(moves.size,16);
}
const C=B.trial;
function trial(i,x,y){
  const u={d,hero:R.demo(),course:C,x,y,hp:2200,tick:i-1,id:'self',dmg:0};
  return [u,R.combat(u,start,true),C.pattern(d,i)];
}
{
  const [u,f,p]=trial(8,5,8);
  assert(f.use(0,p.at+50));
  f.advance(p.hit-1);
  assert(B.broken(p,u));assert(u.dmg>0);
  const hp=u.hp;assert(R.bounds(u,p.hit,f)[0].break);assert.equal(u.hp,hp);assert(u.focus);
}
for(const moving of [false,true]){
  const [u,f,p]=trial(7,5,8);
  if(moving)assert(f.step(6,8,p.hit-900));else assert(f.use(0,p.hit-900));
  const e=R.bounds(u,p.hit,f)[0];
  assert(moving?e.hurt:e.evade);
}
{
  const [u,f,p]=trial(4,2,10);
  const [v,g]=trial(4,8,7);
  f.advance(p.hit-1);f.me.mp=0;
  assert(R.bounds(u,p.hit,f)[0].evade);assert(f.me.mp>0);
  R.bounds(v,p.hit,g);f.me.gauge=10;
  const same={id:'one',d,fight:R.readFight(f.pack())},other={id:'two',d,fight:R.readFight(g.pack())};
  assert(!B.link(u,[same],p.hit,f));assert(!B.link(u,[other],p.hit+5000,f));
  assert(B.link(u,[other],p.hit+100,f));assert.equal(f.me.gauge,40);
  assert(!B.link(u,[other],p.hit+200,f));
  const back={...u,fight:f.pack(),linked:null,chime:null};
  assert(!B.link(back,[other],p.hit+900,R.combat(back,start,true)));
}
{
  const [u,f]=trial(0,5,7);
  assert(f.use(0,100));f.advance(1000);
  const hit=f.pack().hits[0];assert(hit.n>0&&hit.sum<=u.dmg);
  const hits=[{...hit,n:100,sum:100,t:100},{...hit,n:25,sum:125,t:200}];
  const wire={...f.pack(),hits};
  const read=R.readFight(wire);assert.equal(read.hits.length,2);
  assert.equal(R.readFight({...wire,hits:[...hits,...hits]}).hits.length,2);
  for(const bad of [{x:11},{y:3},{t:2000},{k:0},{n:101},{sum:-1}])
    assert.equal(R.readFight({...wire,hits:[{...hits[0],...bad}]}).hits.length,0);
  const row={...u,dmg:125,active:true,fight:read},s=B.stream();
  s.receive([],0);s.receive([row],1000);s.receive([row],1040);
  assert.equal(s.frame(1041)[0].n,100);assert.equal(s.frame(1089)[0].n,25);
  assert.equal(s.frame(1800).length,0);
  const back=B.stream();back.receive([row],1200);assert.equal(back.frame(1200).length,0);
}
console.log('PASS first bell · 4 acts / 16 moves · dodge, interrupt, frost, link, comeback, hit order');

// 전당 기본 장비를 든 열 병과. 매 8번째 또는 4번째 회피를 건너뛴다.
// 통신 지연과 두 등불 보너스를 제외하고, 행동력이 찬 뒤에만 접근·공격한다.
const classes=new Set(),heroes=[];
for(const tk of Object.keys(D.ASC)){
 const cls=D.CLASSES[D.ascCls(tk)].role[0];
 if(classes.has(cls))continue;
 classes.add(cls);
 const ch={id:classes.size,cls,tk,L:105};D.stdGear(ch,11);const st=D.charStats(ch),rng=D.cmdSpec(ch,true).rng;
 const h=D.hallChampRow('trial',{name:D.ASC[tk].t,cls,tk,L:105,g:4,hp:st.hp,mp:st.mp,atk:st.atk,mag:st.mag,spd:Math.round(st.spd*100),r0:rng[0],r1:rng[1],sk:D.charSkills(ch).join(',')});
 heroes.push(h);
}
assert.equal(heroes.length,10);
for(const miss of [8,4]){
const group=heroes.map((h,id)=>{
 const v={id:'g'+id,hero:h,d,active:true,hp:R.stats(h).hp,x:id+1,y:8,tick:-1,dmg:0,course:B.live};
 return {u:v,f:R.combat(v,0,false),next:id*115,deaths:0};
});
for(let t=0;t<R.length;t+=230){
 const p=B.live.hazard(d,t),b=B.live.bossAt(d,t);
 for(const [j,a] of group.entries()){
   let u=a.u,f=a.f;
   if(u.dead){
     if(t<u.fell+R.retryMs)continue;
     Object.assign(u,B.live.spawn(d,t),{dead:0,hp:R.stats(u.hero).hp,returned:t});
     f=a.f=R.combat(u,0,false);
   }
   R.bounds(u,t,f);f.advance(t);
   if(u.dead){a.deaths++;continue;}
   if(p&&t<p.hit&&t>p.at+500&&!p.freeze&&!p.breakable&&R.red(p,u)&&((j*7+p.i*19)%miss)){
      let tile,dist=Infinity;
      for(let y=4;y<14;y++)for(let x=0;x<11;x++){
        let n=Math.hypot(x-u.x,y-u.y)+Math.hypot(x-b.x,y-b.y)*.44;
        if(n<dist&&!p.mask[11*y+x]){tile={x,y};dist=n;}
      }
      if(tile&&f.step(tile.x,tile.y,t))u.dodge=p.i;
   }else if(t>a.next){
     const x=Math.round(b.x),y=Math.round(b.y);
     if(f.use(f.ids.length-1,t)||f.use(1,t)||f.use(0,t))a.next=t+1080;
     else if(f.state(0,t).far&&(!p||t>p.hit||p.breakable))f.step(x,y,t);
   }
   f.drain();
 }
 const sum=group.reduce((s,a)=>s+a.u.dmg,0),late=group.reduce((s,a)=>s+(a.u.late||0),0);
 if(!B.life(R.maxHp(d),sum,late)||t>R.length-230){
  assert(t>B.live.reveal&&t<R.length-230);
  assert.equal(B.life(R.maxHp(d),sum,late),0);
  console.log('11단 열 병과 · 회피 생략 간격',miss,'회 · 토벌',t/1000,'초 · 전투 불능',group.reduce((n,a)=>n+a.deaths,0));
  break;
 }
}
}
