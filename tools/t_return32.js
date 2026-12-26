// 격리한 새 저장에서 세대 전환과 입구 이동은 실제 동선으로, 승리만 결산 함수로 재현한다.
'use strict';
module.exports = async (p,shot,L) => {
  const ev=f=>p.evaluate(f), A=L.assert;
  const tap=async q=>{await p.locator(q).first().tap({timeout:10000}); await L.sleep(560);};
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await L.edit(p,function(){
    s.opt.cine='off';s.news=[];s.cineQ=[];
    for(let i=1;i<=DS.EG.last;i++)s.cleared[i]=1;
    s.chars[s.hero].ls=DS.ageOf(s,s.chars[s.hero])+55;
    DS.egStart(s);DS.egRunAuto(s,{keep:'none',hand:false,call:'none'});
    DS.lgFix(s);if(s.lg){s.lg.pend=[];s.lg.oweLater=true;}
    s.news=[];s.cineQ=[];DS.G.quiet=true;DS.chUi=true;
  });
  await ev(()=>{DS.ui.closeAll();DS.r2Pick(DS.G.save,false);window.before32=JSON.stringify(DS.G.save);DS.openMenu('map');});
  await L.sleep(540);await shot('map');await tap('.eg-final');await L.sleep(700);await shot('gate');
  A(await ev(()=>document.querySelector('#goScn')&&!document.querySelector('#goScn').disabled&&[...document.querySelectorAll('.trail-before')].some(b=>b.innerText.includes('다음 세대'))),'아는 길 0승에서 32화 입구');
  const result=await ev(()=>{
    DS.ui.closeAll();const s=DS.G.save, sc=DS.egScn(32,2,s), out=DS.applyClear(s,sc);
    DS.showResult(sc,out,()=>{DS.openMenu('party');});
    return [out.eg.n,out.eg.done,DS.egCanStart(s).ok,DS.egDawn(s).title];
  });
  A(result.join()==='1,true,true,대전역','한 판만 이기고 다음 대로 '+result);
  await L.sleep(1300);await shot('result');await tap('.res2 .rfoot [data-close]');await L.skipStory(p);
  await p.waitForSelector('[data-eg=start]',{timeout:10000});
  await ev(()=>{
    DS.ui.closeAll();const s=DS.G.save;Object.assign(s,JSON.parse(window.before32));
    s.lg.pend=[];s.lg.oweLater=true;s.r2={ask:2,g:0,c:{},hist:[]};DS.r2Pick(s,true);DS.openMenu('map');
  });
  await L.sleep(490);await tap('.eg-final');await L.sleep(630);await shot('road');
  A(await ev(()=>[...document.querySelectorAll('.trail-before')].some(b=>b.innerText.includes('31판'))),'두 번째 길은 31판과 완주 공훈 안내');
  await ev(()=>{DS.ui.closeAll();const s=DS.G.save;s.eg.c[32]=1;s.r2.c[32]=1;DS.ui.persist();DS.openMenu('map');});
  await L.sleep(460);await shot('already');await ev(()=>{DS.G.sim.combat=false;});await tap('[data-eg=finish]');
  A(await ev(()=>{const s=DS.G.save;return !s.eg.on&&DS.egCanStart(s).ok&&DS.r2Walk(s,2).n===1&&!DS.r2Walk(s,2).fin;}),'이미 이긴 저장은 재전투 없이 정산');
  await L.skipStory(p);await tap('[data-eg=start]');await shot('next');
};
