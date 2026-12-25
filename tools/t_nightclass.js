// 지난 대의 글씨와 나란히 놓인 두 답. 본편, 아는 길, 두 번째 길, 29화와 다시 보기.
'use strict';
module.exports=async function(p,shot,L){
  const A=L.assert,ev=(fn,a)=>p.evaluate(fn,a),wait=L.sleep;
  const tap=async sel=>{await p.locator(sel).first().tap({timeout:13000});await wait(420);};
  const fits=()=>ev(()=>{
    const rows=Array.from(document.querySelectorAll('.chov:not(.ghost) .chb,.nc-head,.chbox .line'));
    return rows.length===4 && rows.every(x=>{
      const r=x.getBoundingClientRect();
      return r.top>=0&&r.bottom<=innerHeight+1&&r.left>=0&&r.right<=innerWidth+1&&x.scrollWidth<=x.clientWidth+1;
    });
  });
  const lines=()=>ev(()=>{
    const o=document.querySelector('.story.drama'),b=o.querySelector('.line'),v=b.getBoundingClientRect();
    return {first:b.textContent,cut:o.querySelector('.dr-view').dataset.cut,art:!!o.querySelector('.dr-view').firstElementChild,
      safe:v.top>o.querySelector('.skip').getBoundingClientRect().bottom&&v.bottom<o.querySelector('.dr-meter').getBoundingClientRect().top};
  });
  await L.newGame(p,{cls:'inf'});await L.closeAll(p);
  await L.edit(p,function(){
    s.opt.cine='off';s.cineQ=[];s.news=[];
    for(let i=1;i<=32;i++)s.cleared[i]=1;
    s.chars[s.hero].ls=DS.ageOf(s,s.chars[s.hero])+55;
    DS.chUi=true; DS.G.quiet=true;
  });
  await ev(()=>DS.chOpen(3,DS.scn(3),()=>{})&&true);await wait(510);
  A(await fits()&&!(await p.locator('.nc-head').innerText()).includes('지난 대'),'첫 여정의 두 답과 보상');
  await shot('pass');await tap('.chb[data-ch="a"]');await L.skipStory(p);
  const base=await ev(()=>{
    const s=DS.G.save;
    DS.chSet(s,13,'a');DS.chSet(s,24,'a');
    DS.egStart(s);DS.egRunAuto(s,{keep:'none',hand:false,call:'none'});
    s.news=[];s.cineQ=[];return JSON.stringify(s);
  });
  for(const k of ['a','b']){
    A(await ev(([raw,k])=>{
      const s=DS.G.save=DS.Save.read(raw);
      if(s.lg){s.lg.pend=[];s.lg.oweLater=true;} // 결산은 아래 별도 저장에서 직접 진행한다.
      return DS.r2Pick(s,k==='b') && !DS.chPick(s,3) && DS.chOld(s,3)==='a';
    },[base,k]),'이번 대와 지난 대 분리 '+k);
    const seen={};
    for(const n of [3,13,24]){
      await ev(n=>{
        DS.ui.closeAll();
        const s=DS.G.save,sc=DS.egScn(n,s.eg.gen,s);
        DS.applyClear(s,sc);DS.chOpen(n,sc,()=>{});
      },n);
      await wait(540);
      A(await fits() && await ev(n=>document.querySelector('.nc-head').innerText.includes(DS.CHOICE_TXT[n].a.tag),n),'지난 답과 양쪽 단추 '+k+n);
      if(n===13||n===24&&k==='b')await shot(k+n+'ask');
      await tap('.chb[data-ch="'+k+'"]');
      const r=await lines();seen[n]=r.first;
      A(r.art && r.safe && r.cut==='desk/'+n+'/'+k+'/0' && await ev(([k,n,t])=>{
        const s=DS.G.save,c=DS.nightClass(s,n),l=c.lines[0];
        return DS.chPick(s,n)===k && !DS.chSet(s,n,k) && t===(l.t||l) &&
          document.querySelector('.ov.story .next').textContent.includes('/ '+(c.lines.length+1));
      },[k,n,r.first]),'한 번 고른 뒤 컷과 줄 수 '+k+n+' '+r.first);
      if(n===13||n===24&&k==='b')await shot(k+n+'answer');
      await L.skipStory(p);
    }
    const before=await ev(()=>{
      const s=DS.G.save=DS.Save.read(JSON.stringify(DS.G.save));
      s.cineQ=[];s.news=[]; DS.ui.closeAll();
      const x=DS.egScn(29,s.eg.gen,s);
      DS.ui.story(x.intro,null,x.name);
      return x.intro.findIndex(l=>l.night);
    });
    A(before>=0,'29화 전투 전 세 갈림이 만난다');await wait(530);
    for(let i=0;i<before;i++)await tap('.story .line');
    for(let i=0;i<3;i++){
      const r=await lines();
      A(r.art && r.safe && r.cut==='desk/29/'+k.repeat(3)+'/'+i,'첫 숙제 '+r.cut+' '+r.first);
      if(i<2)await tap('.story .line');
    }
    await shot('letter'+k);
    await tap('.story .back');A((await lines()).cut.endsWith('/1'),'편지를 쓰기 전으로');
    await L.skipStory(p);await L.closeAll(p);
    const stock=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.chs,s.gold,s.tickets,s.gear,s.eg.c,s.cleared,s.chPend]);});
    await ev(()=>{DS.G.save.eg.c[29]=1;DS.openMenu('map');});
    await wait(490);await tap('.menu:not(.ghost) [data-storybook]');
    const snap=await stock();
    A(await ev(()=>document.querySelectorAll('.jr-book [data-night]').length===4&&
      [...document.querySelectorAll('.jr-book .nc-pages button')].every(x=>x.scrollWidth<=x.clientWidth+1)),'이번 대의 네 장면');
    if(k==='b')await shot('book');
    await tap('.jr-book [data-night="13"]');
    A((await lines()).first===seen[13],'다시 보기의 답');
    await tap('.story .dr-read');A(await ev(()=>document.querySelector('.story .dr-read').getAttribute('aria-pressed')==='true'),'자동 읽기');
    await L.skipStory(p);
    await tap('.jr-book [data-night="29"]');
    A((await lines()).cut==='desk/29/'+k.repeat(3)+'/0','첫 숙제 다시 보기');
    await L.skipStory(p);await L.closeAll(p);
    A(snap===await stock() && !await p.locator('.chov').count(),'선택, 보상, 승리, 옛 기록 보존');
  }
  // 13화를 맨 나중에 이기면 applyClear 안에서 장이 닫힌다. 승리 직후의 저장으로 이어 본다.
  const pending=await ev(raw=>{
    DS.ui.closeAll();
    const g=DS.G, s=g.save=DS.Save.read(raw);
    DS.r2Pick(s,false);
    for(let i=1;i<=32;i++)if(i!==13)s.eg.c[i]=1;
    const sc=g.scn=DS.nextScn(s),out=DS.applyClear(s,sc);
    g.scn=null; g.save=DS.Save.read(JSON.stringify(s));
    const lg=g.save.lg;
    if(lg && lg.pend.length)DS.lgCeremony(g.save,lg.pend[0]);
    return out.eg.done && !g.save.eg.on && g.save.chPend?.n===13 && [g.save.gold,g.save.chPend.g];
  },base);
  A(pending && pending[1]===2,'닫힌 장에 남은 마지막 갈림길');
  // 옛 저장의 위업 결산이 먼저 열리면 끝까지 받고 나서 들판으로 돌아간다.
  for(let i=0;i<10;i++){
    const next=await p.waitForSelector('.ov:not(.ghost) :is(.chb,#lgxGo,#lgxTake)',{timeout:12000});
    if(await next.evaluate(x=>x.matches('.chb')))break;
    await wait(480);
    A(await next.evaluate(x=>{
      const box=x.closest('.sheet');
      return box.scrollHeight<=box.clientHeight || getComputedStyle(box).overflowY==='auto';
    }),'결산과 가호의 마지막 단추까지 내릴 수 있다');
    if(await next.evaluate(x=>x.id==='lgxGo'))await tap('#lgxGo');
    else {await tap('[data-lgb]');await tap('#lgxTake');}
  }
  await wait(460);
  await tap('.chb[data-ch="b"]');
  A(await ev(gold=>{
    const s=DS.G.save;
    return !s.chPend && DS.chPick(s,13)==='b' && !DS.chSet(s,13,'b') && s.gold===gold+3000;
  },pending[0]),'다시 열어도 한 번만 지급');
  await L.skipStory(p);
};
