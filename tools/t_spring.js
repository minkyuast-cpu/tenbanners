// 5.19.0 두 갈래의 다음 세대. 집을 바꾸는 후계, 판의 순서와 다른 누적 승리, 기록과 이야기 다시 보기
'use strict';
module.exports = async function(page,shot,L) {
  const A=L.assert, ev=f=>page.evaluate(f), tap=s=>page.locator(s).first().click({timeout:10000});
  const see=async name=>{ await L.sleep(480); await shot(name); };
  const close=async()=>{ await L.closeAll(page); await L.sleep(300); };
  await L.newGame(page,{name:'김봄',cls:'arc'}); await close();
  const seat=await ev(()=>{
    const d=DS,s=d.newSave('김한울','arc'); d.houseOpenN(s,6); d.mercTidy(s); d.pSync(s);
    for(let i=1;i<=32;i++)s.cleared[i]=1;
    const ch=s.chars[s.hero]; ch.ls=d.ageOf(s,ch)+1; d.egStart(s);
    const r=d.egYear(s),h=r.stop.heirs.find(h=>h.raw.opt===3);
    const out=d.egSeat(s,r.stop.ch,h);
    return !!out.b && out.b!=='누군가' && s.hero!==ch.id && out.b===s.chars[s.hero].name;
  });
  A(seat,'다른 집이 이을 때 새 맹주의 실제 이름');
  const rows=await ev(()=>{
    const D=DS,G=D.G, m=[1,5,10,15,20,25,32]; G.quiet=true;
    const bad=[];
    function start(s,rev) {
      for(let i=1;i<=32;i++)s.cleared[i]=1;
      Object.assign(s.eg,{gen:2,on:1,c:{}}); s.r2={ask:2,g:0,c:{},hist:[]};
      s.bestTenths={1:501,2:789}; s.crest=true;
      if(!D.r2Pick(s,rev))bad.push('pick');
    }
    for(const rev of [false,true]) {
      const s=D.newSave('김한울','arc'); start(s,rev);
      if(D.springChapter(s,1))bad.push('early');
      for(let n=1;n<=32;n++) {
        const x=D.nextScn(s),o=D.applyClear(s,x);
        D.journeyWin(s,x,{mode:'scn',result:'win',t:12.3},o);
        if(!o.eg.fresh || o.eg.n!==n || s.eg.bestTenths[x.id]!==123 || !!o.eg.done!==(n===32))bad.push('win'+n);
        if(n===1) {
          const again=D.applyClear(s,x);
          D.journeyWin(s,x,{mode:'scn',result:'win',t:19},again);
          if(again.eg.fresh || again.eg.n!==1 || again.race.prev!==123 || s.eg.bestTenths[x.id]!==123)bad.push('repeat');
        }
        const chapter=D.springChapter(s,n);
        if(!!chapter!==m.includes(n) || chapter && chapter.lines.length<7 || D.springChapter(s,n+1))bad.push('page'+n);
      }
      const t=D.Save.read(JSON.stringify(s));
      if(t.bestTenths[1]!==501 || t.bestTenths[2]!==789 || Object.keys(t.eg.bestTenths).length!==32 ||
        !m.every(n=>D.springChapter(t,n)))bad.push('load');
      D.egStart(t);
      if(t.eg.bestTenths || t.eg.gen!==3 || D.springChapter(t,1))bad.push('reset');
    }
    const s=G.save; start(s,true);
    for(let n=0;n<5;n++)D.applyClear(s,D.nextScn(s));
    s.news=[]; s.cineQ=[]; D.openMenu('map');
    return bad;
  });
  A(!rows.length,'두 길 모두 서로 다른 승리마다 한 번, 본편과 기록 분리, 마지막 식사와 새 장 '+rows.join());
  await see('map'); await tap('.menu [data-journey]'); await see('guide');
  A(await ev(()=>{const e=document.querySelector('.journey'),b=e.querySelector('.sb');return /2대 길잡이/.test(e.innerText)&&
    /두 번째 길/.test(e.innerText)&&e.querySelectorAll('[data-jsc]').length>=3&&b.scrollWidth<=b.clientWidth+1&&
    !!e.querySelector('[data-meal="5"]')&&!e.querySelector('[data-meal="10"]');}),'다음 세 곳, 이번 대의 길과 열린 이야기만 표시');
  await tap('[data-library]'); await see('library');
  const stock=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.gold,s.tickets,s.wtk,s.gear,s.items,s.eg.c,s.chs]);});
  const before=await stock();
  A(await ev(()=>document.querySelectorAll('.jr-book [data-meal]').length===2),'두 편만 열림');
  await tap('.jr-book [data-meal="1"]'); await see('meal'); await tap('.story .skip'); await close();
  A(before===await stock(),'다시 읽기는 보상과 갈림에 영향을 주지 않는다');
  await ev(()=>{const g=DS.G,s=g.save,x=DS.egScn(DS.R2.order[4],2,s),o=DS.applyClear(s,x);
    g.gain={exp:100,gold:100,loot:[]};g.lost=[];g.stats={kills:{}};o.drops=[];o.race={time:123,prev:145};
    DS.showResult(x,o,()=>{window.springNext=o.travel;});DS.xbSkip();});
  await see('result'); await tap('.jr-foot [data-nextgate]');
  A(await ev(()=>window.springNext && window.springNext.id===DS.nextScn(DS.G.save).id),'승리 창에서 이번 길의 다음 입구로');
};
