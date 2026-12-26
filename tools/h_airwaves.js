// node tools/h_airwaves.js
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
const first={fin:{gen:1}}, next={fin:{gen:2}}, save={}, ph=D.FINAL_TXT.ph;
save.chs={k:D.cycKey(save)};
const ALL=[1,2,'C',3,4,5,6], WHO={1:'억쇠',2:'마루',5:'보리'};      // 7.3.0: 대답은 원고의 고비마다 pick 칸에 있다 (3화 · 13화 · 24화)
for(const i of ALL)A.equal(D.airAct(save,first,i,ph[i]),ph[i]);
const replies=new Set();
for(const cls of ['mar','inf','cav','fly','pike','arc','cle','mon','mag','sha']){
  const msg=D.airThanks({chars:[{cls}]},{ch:0},{name:'가람'});
  A.ok(msg.includes('가람'));if(cls==='mar')A.ok(msg.startsWith('악!'));replies.add(msg);
}
A.equal(replies.size,10);
const old=JSON.stringify(ph);
// 갈림길을 고른 판에서는 막의 글을 그대로 두고 끝에 대답 한 줄만 붙인다
for(const a of ['a','b'])for(const b of ['a','b'])for(const c of ['a','b']){
  Object.assign(save.chs,{3:a,13:b,24:c});
  const before=JSON.stringify(save), said=[];
  for(const i of ALL){
    const base=ph[i],part=D.airAct(save,first,i,base),more=WHO[i];
    A.equal(D.airAct(save,next,i,base),base);A.equal(part.t,base.t);A.equal(part.sub,base.sub);
    A.deepEqual(part.l.slice(0,base.l.length),base.l);A.equal(part.l.length,base.l.length+(more?1:0));
    if(more){const l=part.l.at(-1);A.equal(l[0],'radio');A.equal(l[2],more);A.ok([...l[1]].length<=34);said.push(l[1]);}
  }
  replies.add(said.join());A.equal(JSON.stringify(save),before);
}
A.equal(replies.size,18);
delete save.chs[13];
A.equal(D.airAct(save,first,2,ph[2]),ph[2]);
save.runs={n:4};A.equal(D.airAct(save,first,1,ph[1]),ph[1]);
A.equal(JSON.stringify(ph),old);
const s=new D.Sim({map:['........','........'],inv:{herb:2}});
function add(x){return s.add({x,y:0,hp:100,role:'cmd',side:'ally',mt:'foot'});}
const v=add(0), u=add(2), h=add(6);
const c={tid:42,end:s.t+8,ward:false};
let ropes=8; s.fin={cnt:c,hands:()=>ropes,wardP:()=>D.FINAL.p5.ward*ropes};      // 7.3.0: 방패는 서 있는 줄의 수만큼 (한 가닥에 3.5%)
s.heroId=h.id;
const pick=()=>D.airAid(s);
A.equal(pick(),null);
v.hp=51;A.equal(pick(),null);
v.hp=50;A.equal(pick().from,v);
v.buffs.shd={p:29,t:9};A.equal(pick(),null);
v.buffs.shd.t=4;A.equal(pick().to,v);
v.hp=60;ropes=0;A.equal(pick().to,v);ropes=8;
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
