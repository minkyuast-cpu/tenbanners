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
  A(R.readFight(f.pack()),ultimate);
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
  const {f}=actor(h);
  for(let i=1;i<f.ids.length-1;i++){
    f.me.mp=f.me.mmp;f.me.gauge=100;
    const t=i*5000;
    f.advance(t);
    A(f.use(i,t),f.ids[i]);
    f.advance(t+4000);f.drain();
    A(!f.sim.result&&Number.isFinite(f.me.mp)&&R.readFight(f.pack()),tk);
    casts++;
  }
}
const {f,u}=actor(R.demo());
for(const [k,stat] of [[2,'gauge'],[5,'mp']]){
  const before=f.me[stat];
  f.hurt(5,R.pattern(0,k));
  A(f.me[stat]<before);
}
A(u.hp>0);
console.log('PASS',Object.keys(D.WI).length,'위인 기본·각성, 11단',Object.keys(D.ASC).length,'조합, 시전',casts);
