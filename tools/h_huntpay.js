// 들판, 보호 부적, 지급 우편의 경계. node tools/h_huntpay.js
'use strict';
const D=require('./load')(), A=require('assert').strict;
const s=D.newSave('하늘','arc'),h=s.chars[s.hero],mail='sun1227sorry';
s.ver='8.7.14';s.time=100;s.crest=true;
const prev=D.Save.read(JSON.stringify(s)),budget=prev.gold;
A.equal(D.giftInbox(prev).filter(m=>m.id===mail).length,1);
D.giftClaim(prev,[mail]);D.giftMail(prev);D.giftClaim(prev,[mail]);
A.equal(prev.gold,budget+500000);A(!D.giftInbox(D.Save.read(JSON.stringify(prev))).some(m=>m.id===mail));
s.gold=1e8;s.items.prot=4;
for(const id of ['sword.A','heavy.A']){
  s.gear[id+'+14']=1;
  A(D.enhance(s,{id:id+'+14',prot:true},()=>0).ok);
  const gold=s.gold,n=s.items.prot;
  A.equal(D.enhance(s,{id:id+'+15',prot:true},()=>.99),null);
  A.equal(s.items.prot,n);A.equal(s.gold,gold);A.equal(s.gear[id+'+15'],1);
  A(!D.enhance(s,{id:id+'+15'},()=>.99).ok);A(!s.gear[id+'+15']);
}
A.equal(s.items.prot,2);
for(const [q,t] of [[.409,'plain'],[.41,'uq'],[.71,'leg'],[.959,'leg'],[.96,'prot']]){
  A.equal(D.bladesRoll(s,()=>q,{flat:true}).k,t);
}
s.items.prot=0;
for(let i=0;i<3;i++){
  s.time=(3+5*i)*180+45;
  for(let j=0;j<26;j++)D.moonKill(s,()=>i===2?.49:.50);
  A.equal(s.items.prot,i===2?2:1);
}
s.time=100;
for(const q of [.49,.5]){
  s.bty={list:[],sh:D.BTY.shard.need};
  const r=D.bountyReward(s,{id:9,L:80,z:'windy',r:{}},()=>q);
  A(r.some(o=>o.kind==='gear'&&o.grade===5)); A.equal(r.some(o=>o.id==='prot'),q<.5);
}
const en=(zone,gi=0,more={})=>D.fieldSpec('goblin',105,{x:2,y:2,save:s,grp:13,zone,gi,...more});
const base=['windy','beyond','starfall'].map(z=>en(z));
for(const c of [h,h.ps])Object.assign(c,{L:110,tk:'arc+cav+fly',tz:1,fz:1,g:5});
D.pSync(s);A(D.ascSolo(s));A.equal(en('windy').hp,base[0].hp);
for(const [zone,i] of [['beyond',1],['starfall',2]]){
  s.bty={list:[]};const u=base[i],k=D.OUTER_HUNT[zone];
  A.equal(en(zone,null).hp,u.hp);
  s.time=585; A(D.isBlood(s));
  A.equal(en(zone).hp,Math.round(u.hp*(zone==='starfall'?1.4:1.5)));
  A.equal(en(zone).dk,k.drop);
  s.time=100;
  const sim=new D.Sim({map:Array(6).fill('......'),mode:'zone',mk:(t,o)=>en(zone,o.gi),inv:{},seed:3});
  const g={id:13,x:2,y:2,L:105,list:['goblin']};
  for(let round=0;round<2;round++){
    sim.spawnGroup(g);const m=sim.live('enemy')[0];A.equal(m.hp,Math.round(u.hp*k.hp));A.equal(m.atk,u.atk);
    sim.hurt(m,m.hp*3,null,{});const e=sim.drain().find(x=>x.t==='reward');
    A.equal(e.exp,Math.round(u.exp*k.exp));A.equal(e.gold,Math.round(u.gold*k.gold));A.equal(e.dk,k.drop);
  }
  s.bty.list=[{k:'elite',z:zone,g:13,id:17,name:'정예'}];
  A.equal(en(zone).elite,17);A.equal(en(zone,1).eliteCrew,17);A(!en(zone).ek&&!en(zone,1).dk);
}
console.log('PASS 우편 한 번, 부적 사용과 지급 경계, 11단 들판 처치·재생성·정예 제외');
