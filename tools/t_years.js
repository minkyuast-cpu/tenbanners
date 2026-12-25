// W=320 H=568 MOBILE=1 node tools/shot.js tools/t_years.js
// 전투를 치른 저장에서 같은 사람을 같은 이름으로 만나고, 어느 날의 일인지 놓치지 않는지 확인한다.
'use strict';
module.exports=async function(p,shot,L) {
  const ev=(fn,arg)=>p.evaluate(fn,arg), A=L.assert;
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  await ev(()=>{
    const g=DS.G,s=g.save;
    g.quiet=true;s.founder='다온';
    for(let i=1;i<=32;i++)DS.applyClear(s,DS.scn(i));
    s.chs={k:DS.cycKey(s),3:'a',13:'b',24:'a'};
    s.opt.hunt=false;
  });
  const state=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.gold,s.cleared,s.chs,s.party,s.founder,s.bag,s.tickets]);});
  const before=await state();
  A(await ev(()=>DS.LORE.boss.chime.title.includes('작은 종')&&
    DS.storyResolve(DS.scn(31).intro).some(l=>/한빛탑 전망대.*큰 종.*이불 속 가짜 종/.test(l.t))),
    '큰 종을 따라 울리는 가짜 종');
  const checks=[
    [1,0,'grok','전민동 이웃'],[1,1,'','전화하기 직전'],[4,0,'heron','큰물 때 배를 몬 사람'],
    [6,1,'','지금 한빛탑이 선 자리'],[7,1,'','나루는 전쟁 때'],[13,0,'king','물밑 왕릉의 임금'],
    [19,0,'basil','대전역 안내 방송'],[20,0,'belmar','나루의 오빠'],[22,0,'kardan','요람 옆'],
    [25,0,'morga','장태산 병실의 의원'],[31,0,'chime','성심당이 탑으로 보낸 종'],
    [33,0,'','한빛탑이 두 번']
  ];
  for(const [id,after,key,target] of checks){
    const row=await ev(({id,after,key,target})=>{
      const sc=id===33?null:DS.scn(id), lines=sc?(after?sc.outro:sc.intro):DS.LORE.ending;
      const all=DS.storyResolve(lines), name=key && DS.BOSSES[key].name;
      DS.ui.closeAll();DS.ui.story(lines,null,sc?sc.name:'엔딩',{shot:{id,after:!!after}});
      const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
      for(let j=0;j<all.length;j++){
        const w=o.querySelector('.who'), line=o.querySelector('.line'),role=w.dataset.role||'';
        if(key ? name===w.textContent && role.includes(target) : line.textContent.includes(target))
          return [w.textContent,role,line.textContent,j+1,all.length];
        if(j+1<all.length)o.click();
      }
      return null;
    },{id,after,key,target});
    A(row,'이름과 단서 '+id+' '+target);
    await L.sleep(380);
    const fit=await ev(()=>{
      const root=document.querySelector('.ov.drama:not(.ghost)'),q=sel=>root.querySelector(sel);
      const line=q('.line'),r=line.getBoundingClientRect();
      return r.top>=q('.skip').getBoundingClientRect().bottom-1 && r.bottom<=q('.dr-meter').getBoundingClientRect().top+1 &&
        line.scrollHeight<=line.clientHeight+2 && r.left>=-1 && r.right<=innerWidth+1;
    });
    A(fit,'대사 영역 '+id+' '+row.join(' '));
    await shot('ep'+id+(after?'end':'start'));
  }
  await ev(()=>DS.ui.closeAll());
  A(before===await state(),'선택과 진행, 소지품 유지');
};
