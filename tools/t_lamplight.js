// 7화에서 다친 동료를 바꾼다. 같은 필살기 단추 한 번으로 집중 치료와 등불이 함께 움직인다.
'use strict';
module.exports=async(p,shot,L)=>{
 const A=L.assert;
 await L.newGame(p,{cls:'mon',hero:'nightingale'});await L.closeAll(p);
 await p.evaluate(()=>{
  const g=DS.G,s=g.save;
  for(const wi of ['seosan','seongdol','nightingale'])DS.recruitHero(s,null,{wi});
  DS.wiSync(s);
  for(let i=1;i<=6;i++)DS.applyClear(s,DS.scn(i));
  DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=50;w.exp=0;}});
  DS.mercTidy(s);DS.pSync(s);DS.rebuildParty();s.cleared[7]=1;s.opt.cine='off';s.opt.hunt=false;s.opt.speed=1;
  DS.startScenario(DS.scn(7));g.pause=true;
 });
 await L.sleep(1400);await L.closeAll(p);
 const seen=new Set();
 for(const chosen of [1,2,0]){
  await p.evaluate(k=>{
   const g=DS.G,m=g.sim,units=m.cmds(),u=units[0];
   g.pause=true;m.combat=true;
   m.live('enemy').forEach((a,i)=>{a.busy=50;a.veil=!!i;a.aggro=!i;});
   units.forEach((a,i)=>{
    m.moveTo(a,[5,3,7][i],16);
    a.hp=i===k?Math.round(.25*a.mhp):a.mhp;
    a.auto=false;a.gauge=a.uc=100;a.busy=0;a.cd={};a.order=null;a.buffs={};a.st={};
   });
   m.t+=2;m._hv=(m._hv||0)+1;g.view.skReset();g.view.snap=true;g.view.tgt=null;
   m.units.forEach(a=>g.view.vu[a.id]=g.view.mkVu(a,true));
   g.sel=g.view.focus=g.view.sel=u.id;DS.renderActs();m.drain();
   if(u.ult!=='w_nightingale_x')throw Error('각성한 맹주 필요');
  },chosen);
  await L.sleep(330);
  await p.tap('#acts .act.ult',{timeout:8000});await L.sleep(200);
  const r=await p.evaluate(k=>{
   const g=DS.G,m=g.sim,u=m.cmds()[0],a=m.cmds()[k],events=[];
   if(!u.order)throw Error('명령 없음');
   m.runOrder(u);
   for(let i=0;i<62;i++){m.t+=1/60;m.seqTick(1/60);const e=m.drain();events.push(...e);g.view.frame(1/60,e);}
   const lamp=g.view.skfx.find(o=>o.k==='aw_motion'&&o.move.path==='lamp');
   return {name:a.name,casts:events.filter(e=>e.t==='skill').length,correct:events.find(e=>e.t==='mend')?.tid===a.id,spot:[a.x,a.y],lit:lamp?.lit,uc:u.uc,err:DS.skfx.stat.err};
  },chosen);
  console.log(JSON.stringify(r));
  A(r.correct && r.lit?.join()===r.spot.join() && r.casts===1 && r.uc<5 && !r.err,'집중 치료를 받은 사람의 자리 '+r.name);
  seen.add(r.name);await shot('lamp'+chosen);
 }
 A(seen.size===3,'동료 둘과 자신');
};
