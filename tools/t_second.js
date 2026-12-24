// 격리한 새 저장. 1단에서 2단, 같은 적을 칠 때와 바꿔 칠 때, 동료와 떨어진 거리만 바꾼다.
'use strict';
module.exports=async (p,shot,L)=>{
 const A=L.assert, ev=(f,arg)=>p.evaluate(f,arg), wait=L.sleep;
 await L.newGame(p,{cls:'inf',hero:'musashi'});await L.closeAll(p);
 const dex=p.locator('.ov.dxhall:not(.ghost) .widex');
 const fit=()=>ev(()=>[...document.querySelectorAll('.second-card,.wipair > div,.second-do,.second-if,.second-top,.second-pair')].every(x=>x.scrollWidth<=x.clientWidth+1));
 console.log('판',await ev(()=>DS.VERSION));
 await ev(()=>{DS.wiDexOpen();});
 const input=dex.locator('input');
 await input.fill('빈칼집');
 A((await dex.locator('[data-wiid="musashi"] small').innerText()).includes('빈 칼집'),'검색한 고유기가 목록에도 보인다');
 await dex.locator('[data-wiid="musashi"]').tap({timeout:5000});
 A((await dex.locator('[data-second="musashi"]').innerText()).includes('2단에 배움') && await fit(),'1단 고유기 예고');
 await shot('preview');
 await dex.locator('[data-wipick]').tap();
 await input.fill('내 뒤로 와');
 await dex.locator('[data-wiid="seongdol"]').tap();
 const pair=await dex.locator('.wipair').innerText();
 A(['빈 칼집','내 뒤로 와','보호막','두 번 더'].every(w=>pair.includes(w)) && await fit(),'같은 병과 두 사람의 차이');
 await shot('compare');
 await L.closeAll(p);
 await ev(()=>{
   const g=DS.G,s=g.save,h=s.chars[s.hero];
   s.opt.cine='off';s.opt.hunt=false;s.opt.speed=1;s.cleared[1]=1;
   h.ps.L=h.L=10;DS.pSync(s);DS.rebuildParty();DS.startScenario(DS.scn(1));g.pause=true;
 });
 await wait(1100);await L.closeAll(p);
 const duel=swap=>ev(change=>{
   const g=DS.G,m=g.sim,u=m.byId['c'+g.save.hero],foes=m.live('enemy');
   m.t+=15;g.pause=true;m.combat=true;m.moveTo(u,4,16);
   foes.forEach((a,i)=>{a.aggro=i<2;a.veil=i>=2;a.busy=60;a.hp=a.mhp=50000;});
   m.moveTo(foes[0],5,16);m.moveTo(foes[1],4,15);
   u.auto=false;u.busy=0;u.order=null;
   g.sel=g.view.focus=g.view.sel=u.id;
   m.units.forEach(a=>g.view.vu[a.id]=g.view.mkVu(a,true));
   g.view.snap=true;g.view.tgt=null;DS.renderActs();m.drain();
   const counts=[],names=[];
   for(const v of [foes[0],foes[+change]]) {
     u.gauge=100;u.busy=0;m.attack(u,v);
     const e=m.drain();counts.push(e.filter(x=>x.t==='hit'&&x.by===u.id).length);
     names.push(...e.filter(x=>x.t==='second').map(x=>DS.SECOND[x.wi].name));
     g.view.frame(1/60,e);
   }
   return [u.wiSt,u.L,counts.join('+'),names.join(),u.gauge];
 },swap);
 const one=await duel(false);console.log(one);
 A(one[1]===10 && !one[3] && one[2]==='1+1','1단은 두 번');
 await ev(()=>{
   const s=DS.G.save,h=s.chars[s.hero]; h.ps.L=h.L=11;DS.pSync(s); DS.refreshUnits();DS.hudRepaint();
   DS.showPromo({id:h.id,cls:h.cls,from:1,to:2});
 });
 await wait(350);A(await p.locator('.promo .second-card.active').isVisible()&&await fit(),'기존 승급창에서 배운다');
 A(await ev(()=>{
  const panel=document.querySelector('.result.promo'),rect=panel.querySelector('.second-card').getBoundingClientRect();
  return rect.bottom<=innerHeight && panel.scrollWidth<=panel.clientWidth+1;
 }),'승급 첫 화면에 고유기가 보인다');
 await shot('tier2');await p.locator('.promo [data-close]').tap();await wait(350);
 const different=await duel(true),same=await duel(false);
 console.log(different,same);
 A(!different[3] && different[2]==='1+1' && same[3]==='빈 칼집' && same[2]==='1+3' && different[4]===same[4],'두 번의 기본 공격, 같은 비용, 집중하면 두 번 더');
 await wait(150);await shot('cut');
 await ev(()=>{DS.wiDexOpen('musashi');});await wait(300);
 A(await dex.locator('.second-card.active').isVisible() && await fit(),'2단에 사용 중');
 await shot('ready');await L.closeAll(p);
 await L.newGame(p,{cls:'mon',hero:'heojun'});await L.closeAll(p);
 await ev(()=>{
  const g=DS.G,s=g.save;
  for(const wi of ['seongdol','musashi','nightingale'])DS.recruitHero(s,null,{wi});
  DS.wiSync(s);
  for(let i=1;i<=6;i++)DS.applyClear(s,DS.scn(i));
  DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=c.L=11;w.exp=0;}});
  DS.mercTidy(s);DS.pSync(s);DS.rebuildParty();s.cleared[7]=1;s.opt.cine='off';s.opt.hunt=false;
  DS.startScenario(DS.scn(7));g.pause=true;
 });
 await wait(1200);await L.closeAll(p);
 const test=async d=>ev(distance=>{
   const g=DS.G,m=g.sim,u=m.cmds().find(a=>a.wiSt==='heojun'),a=m.cmds().find(b=>b!==u),v=m.live('enemy')[0];
   g.pause=true;m.t+=15;m.combat=true;v.aggro=true;v.veil=false;
   m.moveTo(u,4,16);m.moveTo(a,5,16);m.moveTo(v,5+distance,16);
   m.units.forEach(b=>g.view.vu[b.id]=g.view.mkVu(b,true));
   g.view.focus=g.sel=g.view.sel=u.id;g.view.snap=true;
   a.buffs={};a.hp=Math.floor(a.mhp*.6);const prev=a.hp;
   m.addStatus(a,'poison',8,1);m.drain();m.hurt(a,5,v);
   const e=m.drain();g.view.frame(1/60,e);
   return [a.hp-prev+5,!!a.st.poison,e.filter(x=>x.t==='second').map(x=>x.wi)];
 },d);
 const close=await test(1),far=await test(3);console.log(close,far);
 A(close[0]>0&&!close[1]&&close[2].includes('heojun')&&far[2].includes('heojun')&&!far[1],'허준이 동료의 중독을 풀고 회복');
 await shot('heal');
};
