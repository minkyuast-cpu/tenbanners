// node tools/h_airwaves.js
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
const first={fin:{gen:1}}, next={fin:{gen:2}}, save={}, ph=D.FINAL_TXT.ph;
save.chs={k:D.cycKey(save)};
for(const i of [1,2,3,4,5])A.equal(D.airAct(save,first,i,ph[i]),ph[i]);
const replies=new Set();
for(const cls of ['mar','inf','cav','fly','pike','arc','cle','mon','mag','sha']){
  const msg=D.airThanks({chars:[{cls}]},{ch:0},{name:'가람'});
  A.ok(msg.includes('가람'));if(cls==='mar')A.ok(msg.startsWith('악!'));replies.add(msg);
}
A.equal(replies.size,10);
const old=JSON.stringify(ph);
for(const a of ['a','b'])for(const b of ['a','b'])for(const c of ['a','b']){
  Object.assign(save.chs,{3:a,13:b,24:c});
  const before=JSON.stringify(save);
  const rise=gen=>D.airDawn(save,{fin:{gen,dawn:()=>true}},'원문');
  A.equal(rise(2),'원문');A.ok(rise(1).includes(a==='a'?'둘이서':'업자'));
  const scenes=[1,2,3,4,5].map(i=>{
    const original=ph[i], part=D.airAct(save,first,i,original);
    A.equal(D.airAct(save,next,i,original),original);
    A.equal(part.t,original.t);A.equal(part.l.length,original.l.length);
    A.ok(!/undefined|NaN/.test(D.airSky(i,part.air)));return part.air;
  });
  A.deepEqual(scenes,['wire',a==='a'?'lamp':'whistle',b==='a'?'flag':'song',c==='a'?'step':'brothers','sun']);
  A.equal(JSON.stringify(save),before);
}
delete save.chs[13];
A.equal(D.airAct(save,first,3,ph[3]),ph[3]);
save.runs={n:4};A.equal(D.airAct(save,first,2,ph[2]),ph[2]);
A.equal(JSON.stringify(ph),old);
const s=new D.Sim({map:['........','........'],inv:{herb:2}});
function add(x){return s.add({x,y:0,hp:100,role:'cmd',side:'ally',mt:'foot'});}
const v=add(0), u=add(2), h=add(6);
const c={tid:42,end:s.t+8,ward:false};
s.fin={cnt:c,dawn:()=>h.dead?null:h};
s.heroId=h.id;
const pick=()=>D.airAid(s);
A.equal(pick(),null);
v.hp=42;A.equal(pick(),null);
v.hp=41;A.equal(pick().from,v);
v.buffs.shd={p:29,t:9};A.equal(pick(),null);
v.buffs.shd.t=4;A.equal(pick().to,v);
v.hp=60;h.dead=true;A.equal(pick().to,v);h.dead=false;
c.ward=true;A.equal(pick().to,v);v.buffs.shd={p:25,t:9};A.equal(pick(),null);
c.ward=false;v.buffs={};v.hp=36;u.fx={itemUp:.25};
const cost=s.itemCost(u);A.equal(pick().from,u);
for(const key of ['order','rsv','rsvU','casting','veil','dead','evadeAim']){
  u[key]=true;A.equal(pick().from,v);u[key]=null;
}
u.gauge=cost-.1;A.equal(pick().from,v);u.gauge=cost;
v.order={t:'attack',tid:'foe'};A.equal(pick().from,u);u.busy=10;A.equal(pick(),null);u.busy=0;
h.order={t:'item',key:'herb'};A.equal(pick(),null);h.order=null;
s.inv.herb=0;A.equal(pick(),null);s.inv.herb=2;
function order(){s.setOrder(u.id,{t:'item',key:'herb',tid:v.id,air:c.tid});}
for(const cancel of ['distance','healed','newcast','ended','reserved','down']){
  order();
  if(cancel==='distance')s.moveTo(u,3,0);
  if(cancel==='healed')v.hp=85;
  if(cancel==='newcast')c.tid++;
  if(cancel==='ended')s.fin.cnt=null;
  if(cancel==='reserved')u.rsvU=true;
  if(cancel==='down')v.dead=true;
  s.runOrder(u);
  A.equal(u.order,null);A.equal(s.inv.herb,2);A.equal(u.gauge,cost);
  s.moveTo(u,2,0);v.hp=36;c.tid=42;s.fin.cnt=c;u.rsvU=false;v.dead=false;
}
order();A.equal(pick(),null);s.runOrder(u);
A.equal(s.inv.herb,1);A.equal(u.gauge,0);A.equal(v.hp,86);
A.equal(v.order.t,'attack');A.equal(pick(),null);
// 장비의 한 번 버티기가 남은 동료는 단축 명령을 고르지 않아도 원래대로 체력 1에서 버틴다.
v.hp=36;v.survX=true;v.buffs.shd={p:25,t:6};
A.equal(pick(),null);s.hurt(v,66,null,{type:'dark'});
A.equal(v.hp,1);A.equal(v.surv,true);A.equal(s.inv.herb,1);
console.log('PASS 갈림 8가지 · 옛 저장 · 다음 세대 · 방패와 사거리 · 예약 보존 · 약초 차감과 취소');
