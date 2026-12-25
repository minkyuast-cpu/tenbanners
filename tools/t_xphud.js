// 1화에서 실제 보상 사건을 처리한다. 화면을 그리느라 받은 양이나 승급 수가 바뀌지 않게 한다.
'use strict';
module.exports = async function (p,shot,L) {
  const A = L.assert, ev=(f,x)=>p.evaluate(f,x), sleep=L.sleep;
  await L.newGame(p,{cls:'inf',hero:'kimyusin'}); await L.closeAll(p);
  A(!await p.locator('.xp-track').count(),'마을의 원래 초상');
  await ev(()=>{
    const g=DS.G,s=g.save;
    s.opt.cine='off';s.opt.hunt=false;
    DS.houseOpenN(s,3);
    s.party.forEach((id,i)=>{
      const w=DS.bearer(s,s.chars[id],true);
      w.L=[1,10,69][i];w.exp=i ? DS.expNeed(w.L)-1 : DS.expNeed(w.L)*.3;
    });
    DS.pSync(s);DS.enterZone('haemil');DS.startScenario(DS.scn(1));g.pause=true;
  });
  await sleep(1100);await L.closeAll(p);
  const inspect=()=>ev(()=>{
    const g=DS.G,s=g.save;
    return s.party.map(id=>{
      const c=g.chipEls['c'+id],ch=s.chars[id],w=DS.bearer(s,ch,true),el=c.el.querySelector('.xp-track'),box=c.el.getBoundingClientRect(),r=el.getBoundingClientRect();
      const need=DS.expNeed(w.L),cap=DS.pCap(w),f=w.L>=cap?1:w.exp/need, txt=w.L>=cap?(cap===70?'합일':'최고'):Math.floor(f*100)+'%';
      return {L:w.L,txt,seen:el.querySelector('strong').innerText,fill:+el.querySelector('i').style.transform.match(/\(([.\de-]+)/)[1],f,
        fit:r.left>=box.left && r.right<=box.right && r.bottom<=box.bottom+1 && r.top>=c.lv.getBoundingClientRect().bottom-1 && el.scrollWidth<=el.clientWidth+1 &&
          r.left>=0 && r.right<=innerWidth+1 && c.tk.getBoundingClientRect().bottom<r.top && el.querySelector('.xp-rail').offsetWidth>=17};
    });
  });
  const check=async tag=>{
    const r=await inspect();
    A(r.length===3 && r.every(x=>x.fit && x.txt===x.seen && Math.abs(x.f-x.fill)<.0001),tag+' '+JSON.stringify(r));return r;
  };
  const emit=(n,exp,far=false)=>ev(([n,amount,far])=>{
    const g=DS.G,s=g.save,m=g.sim,u=m.byId['c'+s.hero],q=JSON.parse(JSON.stringify(s));
    for(let i=0;i<n;i++){
      DS.gainExp(q,amount,2);
      m.emit({t:'reward',exp:amount,L:2,gold:10,type:'goblin',x:far?-500:u.x,y:u.y});
    }
    return q.party.map(id=>[q.chars[id].L,q.chars[id].exp]);
  },[n,exp,far]);
  const unchanged=async q=>A(await ev(vals=>{
    const s=DS.G.save;return s.party.every((id,i)=>vals[i][0]===s.chars[id].L && vals[i][1]===s.chars[id].exp);
  },q),'표시와 무관하게 실제 지급량 일치');
  const waitFor=(f)=>p.waitForFunction(f,null,{timeout:6000});
  const settle=()=>waitFor(()=>!document.querySelector('.xp-mote,.xp-track.arrive'));
  await check('시작');await shot('before');
  const q=await emit(1,40);
  await waitFor(()=>document.querySelectorAll('.xp-mote').length===3);
  await shot('split'); await unchanged(q);
  await waitFor(()=>document.querySelector('.xp-track.arrive'));
  await sleep(215);await shot('land');await settle();
  const leveled=await check('승급과 넘침');
  A(leveled[1].L===11 && leveled[2].seen==='합일','승급과 합일 대기');await shot('up');
  await ev(()=>{window._motes=0;new MutationObserver(()=>{window._motes=Math.max(window._motes,document.querySelectorAll('.xp-mote').length);}).observe(document.getElementById('s-game'),{childList:true})});
  await emit(5,1);await sleep(170);const burst=await emit(3,4);
  await sleep(100);await unchanged(burst);await sleep(1340);await settle();await check('연속 처치');
  A(await ev(()=>window._motes>0 && window._motes<=2),'합일 대기 제외, 보상 겹쳐도 한 사람 한 가닥');
  await ev(()=>{DS.gfxOpt=Object.assign({},DS.gfxOpt,{calm:true});window._motes=0;});
  const calm=await emit(1,25);await sleep(360);await unchanged(calm);await check('움직임 줄이기');
  A(await ev(()=>window._motes===0&&!document.querySelector('.xp-track.arrive')),'줄이기에서 바로 반영');
  await ev(()=>{DS.gfxOpt.calm=false});await emit(1,15,true);await sleep(1350);
  A(await ev(()=>window._motes===0),'화면 밖 적의 꼬리 생략');await check('화면 밖');
  await ev(()=>{DS.ui.closeAll();DS.enterZone('dawn');DS.G.pause=true});await sleep(480);await check('들판');
  await emit(1,10);await waitFor(()=>document.querySelector('.xp-mote'));
  await ev(()=>{DS.hudRepaint();});await sleep(1780);await check('들판에서 초상 갱신');
  await emit(1,10);await waitFor(()=>document.querySelector('.xp-mote'));
  await ev(()=>DS.enterZone('haemil'));
  A(!await p.locator('.xp-track,.xp-mote,#top.has-xp').count(),'마을로 바꾸면 정리');
  // 5.65.0 주인 결정: 경험치는 예전의 두 배 (모든 처치 보상이 지나는 한 곳 DS.gainExp)
  A(await ev(()=>{const s=JSON.parse(JSON.stringify(DS.G.save)),t=JSON.parse(JSON.stringify(s)),k=DS.BAL.exp,g=(q,x)=>{DS.BAL.exp=x;const w=DS.heroPs(q);w.L=5;w.exp=0;DS.pSync(q);DS.gainExp(q,10,5);return DS.heroPs(q).exp;};const a=g(s,1),b=g(t,k);DS.BAL.exp=k;return k===2&&a>0&&Math.abs(b/a-2)<1e-6;}),'경험치가 두 배');
};
