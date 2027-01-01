// 한 틱에 함께 쓰러진 맹주와 바로 다음 틱에 쓰러진 맹주를 구별한다.
'use strict';
module.exports=async function(p,shot,L){
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});
  for(const tie of [true,false]){
    await L.closeAll(p);
    await p.evaluate(together=>{
      DS.G.quiet=true;
      const s=DS.newSave('연습','inf');
      DS.wiStart(s,'inf',()=>.13);
      const c=DS.hallSnap(s,'h'),team=[{g:1,p:0,c},{g:2,p:1,c}];
      const b=DS.fiveField(team,team,{foe:'연습',seed:812,practice:true,remember:x=>window.recap=x}).battle;
      b.sim.units.forEach(u=>u.busy=120);
      // 실제 피해 계산을 거쳐 단독 선두, 동률, 지휘 해제을 차례로 재현한다.
      const step=b.step, mark=()=>document.querySelector('.fv-fight:not(.ghost) [data-best]')?.dataset.best;
      window.figures=[];

      b.step=function(){
        if(together && [12,20,28,36].includes(b.tick))figures.push(mark()||'');
        const events=step();
        if(together){
          if(b.tick===8){
            b.guard('ally',2);
            b.sim.fiveGuard(b.A[0],100,b.B[1],{});
          }
          if(b.tick===16 || b.tick===24)b.sim.fiveGuard(b.A[1],100,b.B[0],{});
          if(b.tick===32)b.guard('ally',0);
        }
        if(b.tick===90)b.sim.kill(b.A[1],b.B[0]);
        if(b.tick===(together?90:91))b.sim.kill(b.A[0],b.B[1]);
        return events;
      };
    },tie);
    await p.waitForSelector('.fv-fight:not(.ghost) .fv-report');
    L.assert(await p.evaluate(together=>{
      const f=document.querySelector('.fv-fight:not(.ghost)');
      const text=f.querySelector('.fv-review').innerText;
      const label=f.querySelector('[data-edit]').innerText;
      const first=f.querySelector('.fv-report h4').innerText;
      return together?recap.focus===0 && recap.together===2 && !recap.attacker && label==='진형 수정' &&
        first.includes('첫 탈락 2명 동시') && text.includes('2명이 함께') && !text.includes('결정타'):
        recap.focus===2 && !recap.together && recap.attacker===1 && label==='2대 이동' &&
        first.includes('첫 탈락 2대') && text.includes('결정타');
    },tie),tie?'동시 탈락 때 한 명을 지목하지 않음':'한 틱 차이라면 먼저 쓰러진 2대를 짚음');
    if(tie)L.assert(await p.evaluate(()=>figures.join('/')==='막음 70//막음 140/'),'방어 선두 동률과 지휘 해제 때 표식 없음');
    await shot(tie?'same':'apart');
  }
};
