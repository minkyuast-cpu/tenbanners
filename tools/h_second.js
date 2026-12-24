// 2단 경계 양쪽에서 위인 전원에게 같은 판을 차린다. 실제 기본 공격, 피격, 기술 마무리를 거친다.
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
const list=D.WI_LIST, book=D.SECOND, names=new Set(), rules=new Set(), texts=new Set();
function setup(id,L=11,mode='scn') {
  const w=D.WI[id], g=book[id], t=g.when;
  const save=D.newSave('시험',w.cls), h=save.chars[save.hero];
  D.wiStart(save,w.cls,null,id);h.L=h.ps.L=L;h.ps.exp=0; D.pSync(save);
  const spec=D.cmdSpec(h,true,h.ps);
  A.equal(spec.wiSt,id); A.equal(spec.L,L);
  const s=new D.Sim({map:Array(13).fill('.............'),mode,seed:45});
  const body={hp:3600,mhp:10000,atk:100,mag:100,def:10,res:10,spd:10,role:'cmd',side:'ally',gauge:51,dtype:'phys',mt:'foot',rng:[1,4],L};
  const u=s.add({...spec,x:5,y:5,hp:Math.max(10,Math.floor(spec.mhp*.4)),gauge:55});
  const a=s.add({...body,x:t==='alone'?1:4,y:5,id:'a',hp:2300});
  const e={...body,hp:t==='high'?10000:4000,role:'mob',side:'enemy',gauge:78};
  const v=s.add({...e,x:t==='far'||t==='shot'?8:6,y:5,id:'v'});
  const b=s.add({...e,x:t==='duel'?9:6,y:6,id:'b',gauge:64});
  v.aggro=b.aggro=true;
  s.combat=true;s.t=5;s.drain();
  return {s,u,a,v,b,g,save};
}
function run(f) {
  const {s,u,v,a,b,g}=f,t=g.when;
  function swing(x,y){ x.gauge=100; s.attack(x,y); }
  if (t==='cast') s.resolve(u,'mag_bolt',[[v.x,v.y]],v);
  else if (['aid','arrow','guard','save'].includes(t)) s.hurt(a,2,v);
  else if (['risk','hurt','shot','close'].includes(t)) s.hurt(u,2,v);
  else {
    if (t==='kill') v.hp=1;
    if (t==='dirty') s.addStatus(v,'wet',4,0);
    if (t==='revenge') s.hurt(u,2,v);
    if (t==='run') s.moveTo(u,5,4);
    if (t==='team') swing(a,v);
    if (t==='swap') swing(u,b);
    if (t==='repeat' || t==='third') swing(u,v);
    if (t==='third') swing(u,v);
    swing(u,v);
  }
  return s.drain();
}
const proc=e=>e.t==='second';
for (const w of list) {
  const g=book[w.id], txt=D.secondInfo(w.id);
  A(g && txt && txt.when && txt.effect && txt.aim && !JSON.stringify(txt).includes('undefined'),w.id);
  names.add(g.name); rules.add([g.when,g.aim,g.act].join('/'));texts.add([txt.when,txt.aim,txt.effect].join('/'));
  A.equal(run(setup(w.id,10)).filter(proc).length,0,w.id+' 1단');
  const f=setup(w.id), before=JSON.stringify(f.save), events=run(f), res=events.filter(proc);
  A.equal(res.length,1,w.id+' '+g.when+' '+g.act+' '+JSON.stringify(events).slice(0,300));
  A.equal(res[0].wi,w.id);A(res[0].ids.length>0);
  A.equal(JSON.stringify(f.save),before,w.id+' 저장 불변');
  A.equal(f.u._second.ready,f.s.t+D.SECOND_CD);
  A(!run(f).some(proc),w.id+' 재사용 대기');
  A.deepEqual(run(setup(w.id)).filter(proc),res,w.id+' 재현');
}
for(const group of [Object.keys(book),names,rules,texts]) A.equal(Array.from(group).length,list.length);
for(const mode of ['zone','town']) A.equal(run(setup('musashi',11,mode)).some(proc),mode==='zone');
for(const key of ['arena','exp','plain','shield']) {
  const f=setup('musashi');
  if(key==='arena')f.u.arena=1;
  if(key==='exp')f.s.expRound=1;
  if(key==='plain')delete f.u.wiSt;
  if(key==='shield')f.v.buffs.shd={p:10000,t:5};
  A(!run(f).some(proc),key);
}
{
  const f=setup('musashi',10); A(!run(f).some(proc));
  f.u.L=11; f.u.twin=true;
  const e=run(f); A.equal(e.filter(proc).length,1);
  A.equal(e.filter(x=>x.t==='hit').length,6,'쌍수 두 번에 후속 두 번');
  f.s.t+=12; A(run(f).some(proc));
}
for(const id of ['trunks','minato']) {
  const f=setup(id);run(f);const {s,a,v}=f;
  s.attack(a,v);
  const e=s.drain(); A(id==='trunks'?e.filter(x=>x.t==='hit').length===2:e.some(x=>x.t==='gauge'&&x.id===a.id));
  a.gauge=100;s.attack(a,v);A.equal(s.drain().filter(x=>x.t==='hit').length,1);
}
{
  const f=setup('heojun');f.a.st.burn={t:5,p:1};run(f);A(!f.a.st.burn && f.a.hp>2300);
  const l=setup('nightingale');l.s.moveTo(l.a,6,4); A(!run(l).some(proc));l.s.moveTo(l.a,2,4);A(run(l).some(proc));
  const m=setup('seongdol');m.s.moveTo(m.a,1,1);A(!run(m).some(proc));m.s.moveTo(m.a,4,5);run(m);A(m.a.buffs.shd);
}
{
  const f=setup('mihawk'); f.s.moveTo(f.b,7,5);
  A.deepEqual(run(f).find(proc).ids,['v','b'],'큰 적 뒤쪽에도 닿는다');
  const t=setup('thor'); t.b.st.wet={p:0,t:5};
  const e=run(t).filter(x=>x.t==='hit'); A(e[2].v>=2*e[1].v-1,'젖은 적에게 번개');
  const w=setup('janggeum'); A.equal(run(w).find(proc).ids.length,2);
  const m=setup('musashi');m.u.role='merc';A(run(m).some(proc),'가솔일 때도 배운다');
  const lurk=setup('yisunsin');lurk.b.aggro=false;A(!run(lurk).some(proc),'싸우지 않는 무리는 깨우지 않는다');
  const c=setup('minato');run(c);c.s.t+=7;c.s.attack(c.a,c.v);
  A(!c.s.drain().some(x=>x.t==='gauge'),'약속 만료');
}
console.log('PASS',list.length,'위인 · 1단 잠김 · 2단 실제 발동 · 고유 조합 · 재사용 · 후속타 · 저장 불변');
