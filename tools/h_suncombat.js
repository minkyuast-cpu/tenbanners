// 실제 전당 사양의 기술과 필살기를 판정한다. 방에 접속하거나 저장을 쓰지 않는다.
'use strict';
const D=require('./load')(),R=D.sunRaid,A=require('assert').strict;
const start=R.first+R.intro;
let casts=0;
function actor(hero){
  const u={hero,d:0,tick:-1,dmg:0,hp:R.stats(hero).hp,x:5,y:6};
  return {u,f:R.combat(u,start,false)};
}
function test(h,ultimate){
  const {u,f}=actor(h);
  A.equal(f.me.mhp,h.hp);
  A.equal(f.me.mmp,h.mp);
  A.equal(f.ids.at(-1),ultimate);
  A.deepEqual(f.ids.slice(1,-1),D.hallSpec(h,'test').skills);
  f.me.uc=100;
  A(f.use(f.ids.length-1,0),ultimate);
  A(f.me.uc<100,ultimate);
  f.advance(3500);
  A(f.drain().some(e=>e.t==='ult'&&e.sk===ultimate),ultimate);
  A(!f.sim.result&&Number.isFinite(u.dmg)&&u.dmg<=R.limit(3500),ultimate);
  const snapshot=R.readFight(f.pack());
  A(snapshot,ultimate);
  const slots=R.skillSlots(D.hallSpec(h,'peer'));
  A(snapshot.casts.some(e=>slots[e.i]===ultimate),'동료 기술 칸 '+ultimate);
  casts++;
}
for(const wi of Object.keys(D.WI)){
  const cls=D.WI[wi].cls;
  for(const aw of [false,true]){
    const ul=D.wiUlt(wi,aw);
    const h=D.hallChampRow('ally',{name:'챔프',cls,wi,wa:+aw,L:95,ul,g:5,sk:D.charSkills({cls,L:95}).join(',')});
    test(h,ul);
  }
}
for(const a of Object.values(D.ASC)){
  const cls=a.cs[0],tk=a.key,L=105,sk=D.charSkills({cls,tk,L}).join(',');
  const h=D.hallChampRow('ally',{name:'챔프',cls,tk,L,sk});
  A.equal(h.skills[0],a.sk);
  test(h,a.ul);
  const {f,u}=actor(h);
  for(let i=1;i<f.ids.length-1;i++){
    f.me.mp=f.me.mmp;f.me.gauge=100;
    const t=i*5000;
    f.advance(t);
    const b=R.bossAt(0,t);u.x=Math.round(b.x);u.y=Math.round(b.y);
    A(f.use(i,t),f.ids[i]);
    f.advance(t+4000);f.drain();
    A(!f.sim.result&&Number.isFinite(f.me.mp)&&R.readFight(f.pack()),tk);
    casts++;
  }
}
{
  const {f,u}=actor(R.demo()),cost=f.stepCost();
  A.equal(f.me.gauge,60);A(cost>0);
  A(f.step(2,4,0));A.equal(f.me.gauge,60-cost);
  A.deepEqual([u.x,u.y],[4,5]);A(!f.step(2,4,f.stride()-1));
  f.advance(1000);f.me.gauge=cost-1;A(!f.step(2,4,1000));A.equal(u.x,4);
  A(f.step(2,4,2000));A.equal(u.x,3);
  u.x=10;u.y=13;A(f.state(0,2000).far);A(!f.use(0,2000));
  u.x=5;u.y=7;
  const before=f.me.mp,mp=f.state(1,2000).mp;
  A(mp>D.skMpU(f.me,D.SKILLS[f.ids[1]]));A(f.use(1,2000));
  A.equal(f.me.mp,before-mp);A(!f.use(1,2350));
}
// 권역의 실제 좌표로 움직이거나 밀릴 때만 집중이 끊긴다. 행동력이 모자라면 그대로 이어진다.
// 집중(채널링)은 옛 박자 틀의 것이다. sk2 로 새로 설계한 해솔은 고치기 전의 기술로 되돌려 엔진의 집중 끊김만 본다
if(D.sk2&&D.sk2.WAS.haesol){const S0=D.SKILLS[D.wiUlt('haesol',false)];for(const k in S0)delete S0[k];Object.assign(S0,JSON.parse(JSON.stringify(D.sk2.WAS.haesol)));}
for(const mode of ['walk','push','wait']){
  const cls='mar',wi='haesol',ul=D.wiUlt(wi,false),L=95;
  const hero=D.hallChampRow('ally',{name:'챔프',cls,wi,L,ul,g:5,sk:D.charSkills({cls,L}).join(',')});
  const {f,u}=actor(hero),hit=R.pattern(0,0).hit;
  f.me.uc=100;
  A(f.use(f.ids.length-1,hit-660));
  f.advance(hit-5);
  A(f.drain().some(e=>e.t==='ultPulse'));
  if(mode==='push'){
    A(R.bounds(u,hit,f)[0].push>0);
  }else{
    if(mode==='wait')f.me.gauge=0;
    A.equal(f.step(6,6,hit-5),mode==='walk');
  }
  f.advance(hit+1400);
  const events=f.drain();
  A.equal(events.some(e=>e.t==='seqEnd'&&e.cancel),mode!=='wait',mode);
  A.equal(events.some(e=>e.t==='beat'&&e.last),mode==='wait',mode);
}
const {f,u}=actor(R.demo());
for(const [k,stat] of [[2,'gauge'],[5,'mp']]){
  f.advance(R.pattern(0,k).hit);
  const before=f.me[stat];
  f.hurt(5,R.pattern(0,k));
  A(f.me[stat]<before);
}
A(u.hp>0);
console.log('PASS',Object.keys(D.WI).length,'위인 기본·각성, 11단',Object.keys(D.ASC).length,'조합, 시전',casts);
