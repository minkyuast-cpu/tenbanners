// 어제의 배. 두 배를 같이 움직여 구한 최단 거리와 실제로 한 배씩 저은 결과를 견준다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = f => page.evaluate(f);
  const tap = sel => page.locator(sel).tap({timeout:16000});
  const act = k => tap('.fr [data-fr="'+k+'"]');
  const scene = () => ev(() => {
    const t = JSON.stringify(DS.scn(30).outro);
    return (t.includes('부엌 창문, 이제 불')?'l':'') + (t.includes('이번엔 끝까지 돼요.')?'r':'');
  });
  const state = () => ev(() => {
    const s=DS.G.save;
    return JSON.stringify([s.gold,s.bag,s.party,s.wtk,s.tickets,s.cleared,s.chars,s.zone]);
  });
  const fits = () => ev(() => {
    const root = document.querySelector('.fr');
    return root.scrollWidth <= root.clientWidth+1 && [...root.querySelectorAll('.fr-board, .fr-act button, .fr-bottom button')].every(el => {
      const r=el.getBoundingClientRect();
      return r.left>=-1 && r.right<=innerWidth+1 && r.top>=-1 && r.bottom<=innerHeight+1 && r.height>=44;
    });
  });
  // 다른 배가 마지막 칸에 머무는 것도 기다리기 한 수로 셀 수 있다.
  function shortest(m) {
    const q=[[22,22,0,0]], seen=new Set();
    const step = p => [p,p+1,p-1,p+5,p-5].filter(i=>i>=0 && i<25 && Math.abs(i%5-p%5)<=1 && !m.rocks.includes(i));
    for(let j=0;j<q.length;j++) {
      const [p,r,mask,t]=q[j];
      if(mask===(1<<m.lamps.length)-1) return t;
      for(const a of step(p)) for(const b of step(r)) {
        let next=mask;
        m.lamps.forEach(([x,y],i)=>{ if(a===x && b===y || a===y && b===x) next|=1<<i; });
        const k=[a,b,next].join();
        if(!seen.has(k)) { seen.add(k); q.push([a,b,next,t+1]); }
      }
    }
  }
  await L.newGame(page,{name:'강하늘',cls:'cav'}); await L.closeAll(page);
  const maps=await ev(()=>DS.Ferry.maps);
  A(Object.keys(maps).length===5 && Object.values(maps).every(m=>shortest(m)===m.best && m.best<=m.max),'다섯 강 모두 풀 수 있고 최단 수가 맞는다');
  A(await ev(()=>{
    const F=DS.Ferry, m=F.maps.first, s={};
    return !F.run(m,'LLL','') && !F.run(m,'LU','') && !F.run(m,'SSSSSSS','') && !F.run(m,'?','') &&
      !F.record(s,'l',2,'SLLUUURU','RRUUSSUU') && !s.ferry &&
      F.run(m,'LLUU','SSRRUU').win===6 && F.run(m,'LLUU','LLUU').count===0 &&
      F.record(s,'l',1,'LLUU','RRUU') && F.record(s,'l',1,'LLUU','SSRRUU') && s.ferry.l1==='LLUU.RRUU';
  }),'강 밖·바위·잘못된 길·건너뛰기 거부, 마지막 칸 대기와 짧은 기록 보존');
  const before=await state();
  A(!await scene(),'편지가 없는 판에는 두 답장 모두 없다');
  await tap('#bMap'); await L.sleep(480); await tap('[data-ferry]'); await L.sleep(400);
  A(await page.isDisabled('[data-fr=go2]') && await fits(),'첫 편지만 열렸다');
  await shot('letters');
  const paths = [
    ['l1','LLUU','RRUU'], ['l2','SLLUUURU','RRUUSSUU'], ['l3','SSLLUUUSSRU','RRUUSUULDLD'],
    ['r1','RRUU','LLUU'], ['r2','SSLLUUUU','RUUUSSLU'], ['r3','SSSLSSRRRUUL','RRUULUULLSSL']
  ];
  async function row(seq,pos=22) {
    for(const c of seq) {
      if(c==='S') await act('wait');
      else { pos+=({U:-5,D:5,L:-1,R:1})[c]; await tap('[data-fr-cell="'+pos+'"]'); }
    }
    return pos;
  }
  for(const [k,a,b] of paths) {
    const n=k[1];
    await act('go'+n); await act('start');
    if(k==='l1') {
      await act('hint'); await act('wait'); await act('undo');
      A(await page.isDisabled('[data-fr=today]') && await page.isDisabled('[data-fr=undo]'),'첫 수 무르기, 등불을 들르기 전 오늘로 갈 수 없다');
    }
    await row(a); await act('today');
    if(k==='l1') {
      await row('SSSSSS');
      A(await ev(()=>!DS.G.save.ferry) && await fits(),'어긋난 날은 저장하지 않는다');
      await act('retry'); await act('edit'); await act('undo'); await tap('[data-fr-cell="10"]'); await act('today');
    }
    const pos=await row(b.slice(0,-1));
    A(await fits() && await page.locator('.fr-clock .mark.next').count()===1, k+' 두 배와 다음 등불, 조작 단추가 함께 보인다');
    if(k==='l1'||k==='r3') { await L.sleep(300); await shot(k+'-together'); }
    await row(b.slice(-1),pos);
    A(await page.locator('.fr-sent').count()===1 && await page.evaluate(k=>DS.G.save.ferry[k],k)===a+'.'+b,k+' 편지 도착');
    A(await scene()===(k==='r3'?'r':k==='l1'||k==='l2'?'':'l'),k+' 끝까지 보낸 마지막 답장만 30번에 남는다');
    if(n==='3') { await shot(k+'-sent'); await act('home'); }
  }
  await act('l'); await act('view1'); await act('forward'); await act('back');
  for(let i=0;i<4;i++) await act('forward');
  A((await page.innerText('.fr-msg')).includes('밥 한 술') && await scene()==='r','다시 보기로 본편 답장이 바뀌지 않는다');
  A(await ev(()=>{
    const raw=localStorage.getItem(DS.Save.KEY), s=DS.Save.read(raw);
    if(!s || !s.ferry || Object.keys(DS.G.save.ferry).some(k=>s.ferry[k]!==DS.G.save.ferry[k])) return false;
    s.ferry.r2='UUU.UUU'; s.ferry.extra=true;
    const f=DS.Save.read(JSON.stringify(s)).ferry;
    return f.r1 && !f.r2 && !f.r3 && f.l3 && f.end==='l' && !f.extra;
  }),'저장 왕복, 잘못된 길과 이어진 편지만 걷어 낸다');
  await tap('.ov.ferry [data-close]'); await L.sleep(400);
  A(await state()===before && (await page.innerText('[data-ferry]')).includes('휘파람'),'본편의 인물과 자원은 그대로, 지도에 마지막 편지가 남는다');
  // 이미 본편을 마친 사람도 다시 읽을 때 나루의 대답을 듣는다.
  await L.closeAll(page);
  await ev(()=>{
    const s=DS.G.save;
    for(let i=1;i<=30;i++) s.cleared[i]=1;
    DS.openMenu('map');
  });
  await L.sleep(420); await tap('.menu:not(.ghost) [data-storybook]'); await L.sleep(420);
  await tap('[data-act="2"]'); await tap('[data-recall="30"]'); await L.sleep(420);
  A(await ev(()=>{
    const o=document.querySelector('.story:not(.ghost)');
    for(let i=0;i<80 && o && o.isConnected;i++) {
      if(o.querySelector('.line').textContent.includes('이번엔 끝까지 돼요.')) return o.querySelector('.who').textContent.includes('나루');
      o.click();
    }
    return false;
  }),'본편 30번 전투 후 다시 읽기에서 나루가 직접 답한다');
  await shot('reply');
};
