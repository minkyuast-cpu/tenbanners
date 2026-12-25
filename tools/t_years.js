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
  // 말하는 보스마다 처음 입을 여는 화에서, 이름 곁의 관계(drama.js ROLE)와 글자리를 본다
  const checks=await ev(()=>{
    const out=[];
    for(const sc of DS.SCENARIOS)for(const after of [0,1]){
      const ls=DS.storyResolve(after?sc.outro:sc.intro);
      for(const l of ls)if(l.c&&DS.BOSSES[l.c]&&l.w===DS.BOSSES[l.c].name&&!out.some(x=>x[2]===l.c))out.push([sc.id,after,l.c,'']);
    }
    out.push([33,0,'',DS.storyResolve(DS.LORE.ending)[5].t]);
    return out;
  });
  A(checks.length>=12,'말하는 보스 '+checks.length);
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
