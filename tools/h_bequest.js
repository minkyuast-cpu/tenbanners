// 정찰로 고른 첫 공격만 원래 비용으로 쓴다. 평소 명령이나 저장에 없는 결말을 만들지 않는다.
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
function field(cls){
  const save=D.newSave('별',cls),s=new D.Sim({map:Array(17).fill('.'.repeat(28)),mode:'zone',seed:1294});
  const u=s.add({...D.partySpecs(save)[0],x:2,y:8,auto:false});
  s.leader=u.id;
  const enemy=(x,y,id)=>s.add({...D.fieldSpec('orc',18,{x,y,grp:id,zone:'stone',save}),x,y,hp:12000,mhp:12000});
  const v=enemy(24,8,'nm1'),g=enemy(23,9,'nm1'),other=enemy(11,7,'g1');
  v.nem=1; v.nmk=1;
  s.nmF={R:{id:1},u:v,esc:[g]};
  s.drain();return {s,u,v,g,other};
}
const classes=['inf','cav','fly','mar','pike','arc','mon','cle','mag','sha'];
for(const cls of classes)for(const guard of [true,false]){
  const {s,u,v,g,other}=field(cls),t=guard?g:v;
  const before=JSON.stringify([u.x,u.y,u.order,s.ev,s.hunt,u.gauge]);
  const o=D.vowPath(s,u,t);
  A.ok(o?.path.length>10);
  A.equal(JSON.stringify([u.x,u.y,u.order,s.ev,s.hunt,u.gauge]),before);
  A.ok(o.path.every(j=>Math.abs(j%s.w-other.x)+Math.abs(Math.floor(j/s.w)-other.y)>s.noticeRange(other)));
  s.setOrder(u.id,o);
  s.combat=true;A.equal(s.runOrder(u),false);A.equal(u.order,o);A.equal(s.nmF.first,undefined);s.combat=false;
  for(let i=0;i<80 && u.order;i++){
    s.t+=.4;u.busy=0;u.gauge=100;
    const p=u.x,q=u.y;
    if(o.t==='attack' && Math.abs(p-t.x)+Math.abs(q-t.y)<=s.reach(u)){
      u.gauge=0;s.runOrder(u);A.equal(s.nmF.first,undefined);A.equal(u.order,o);
      u.gauge=100;u.busy=0;
    }
    s.runOrder(u);A.ok(Math.abs(p-u.x)+Math.abs(q-u.y)<=1);
  }
  A.equal(s.nmF.first,guard?'guard':'mark',cls);
  A.equal(u.order,null);A.equal(u.gauge,100-s.atkCost(u));
  A.deepEqual(s.drain().filter(e=>e.t==='atk').map(e=>e.tid),[t.id]);
}
for(const k of ['gone','new','leader','safe','cancel']){
  const {s,u,v,g}=field('arc');s.setOrder(u.id,D.vowPath(s,u,g));
  if(k==='gone')g.dead=true;
  if(k==='new')s.nmF.R.id=2;
  if(k==='leader')s.leader='c2';
  if(k==='safe')s.safe=1;
  if(k==='cancel')s.setOrder(u.id,{t:'hold'});
  s.runOrder(u);
  A.equal(s.nmF.first,undefined);
  A.equal(u.order?.t,k==='cancel'?'hold':undefined);
}
for(const rel of ['kid','gkid','sp','sib','heir','par','']){
  A.notEqual(D.vowLine({rel},'guard'),D.vowLine({rel},'mark'));
  A.equal(D.vowLine({rel},null),'');
}
const past={type:'orc',nm:'별',y:5,y0:3,L:10,v:[{n:'솔'},{n:'봄'}]};
for(const [first,vi] of [['mark',1],['guard',1],['truth',-1],[{},100],[null,1.5],[undefined,undefined]]){
  const s={nem:{past:[{...past,first,vi}]}};D.nemFix(s);const r=s.nem.past[0];
  A.equal(r.first,first==='guard'||first==='mark'?first:undefined);A.equal(r.vi,vi===1?1:undefined);
}
console.log('PASS',classes.length,'병과의 두 표적, 이동과 비용, 취소 5종, 관계별 답, 저장 정리');
