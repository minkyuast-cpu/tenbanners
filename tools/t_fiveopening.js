// 분산을 누른 순서와 같은 자리로 옮겨 놓은 순서로 각각 등록한 두 상대.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, {ev,tap,until}=require('./fiveplay')(p);
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{
    DS.G.quiet=true;
    const D=DS,s=D.G.save;
    const make=(jobs,pick,slots)=>jobs.map((cls,j)=>{
      const v=D.newSave('연습',cls);D.wiStart(v,cls,()=>pick);
      const h=v.chars[v.hero];h.L=h.ps.L=80;D.stdGear(h,8);
      return {g:j+1,p:slots[j],c:D.hallSnap(v,'h')};
    });
    s.eg.gen=7;
    const team=make(['inf','cav','arc','mag','cle','mon'],.13,[2,4,10,14,0,7]);
    s.five={v:1,book:team.map(({g,c})=>({g,c})),team:[]};
    if(!D.fiveSet(s,team.slice(0,5)))throw Error('fixture');
    const foe=team.slice(0,5);
    D.hallMock(window.db={me:'mock',docs:{foe:{v:1,name:'연습',al:'수비',lv:{five:{v:1,team:[1,2,5,3,4].map(g=>foe[g-1]),plan:1}}}}});
    db.docs.other=JSON.parse(JSON.stringify(db.docs.foe));
    db.docs.other.lv.five.team=[5,1,2,3,4].map(g=>foe[g-1]);
    D.hallOpen();window.prev=JSON.stringify([db.docs,s.hall.pt,s.eg,s.five]);
  });
  await tap('[data-hl=five]');await tap('[data-fv=find]');await tap('[data-fv=refresh]');
  await p.waitForSelector('[data-fv=vs-1]');
  const result=[];
  for(let i=0;i<2;i++){
    const ready=await ev(i=>{
      // 도전할 때 고르는 씨앗만 33000으로 고정한다.
      const random=Math.random;
      try {
        Math.random=()=>32999.5/2147483646;
        document.querySelector('[data-fv=vs-'+i+']').click();
      } finally {Math.random=random;}
      const field=document.querySelector('.fv-fight:not(.ghost)');
      window.b=field.five.battle;
      const cells=[...field.querySelectorAll('[data-fighter]')];
      return cells.length===10 && cells.every(el=>{
        const u=b.sim.byId[el.dataset.fighter];
        return el.querySelector('b').textContent===u.generation+'대' &&
          el.getAttribute('aria-label')===u.generation+'대 '+u.name &&
          el.closest('.fv-strip').classList.contains('foe')===(u.side==='enemy');
      });
    },i);
    check(ready,'대수와 맹주 이름이 전투에 쓰인 맹주와 일치');
    await until(1800);
    await p.waitForSelector('.fv-fight:not(.ghost) .fv-report');
    result.push(await ev(()=>[b.win,b.tick,b.hash()].join()));
    await tap('footer [data-close]');await L.sleep(410);
  }
  check(result[0]===result[1] && result[0].startsWith('ally,779,'),'동일한 승부와 종료 상태 '+result);
  check(await ev(()=>{
    const s=DS.G.save;
    return prev===JSON.stringify([db.docs,s.hall.pt,s.eg,s.five]);
  }),'등록 문서와 개인전 점수, 세대 및 편성 유지');
};
