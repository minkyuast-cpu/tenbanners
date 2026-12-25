// 손바닥 시계. 실전에서 보낸 기본 공격과 저장을 대조한다.
'use strict';
module.exports=async function(page,shot,L){
  const A=L.assert, ev=(f,a)=>page.evaluate(f,a), wait=L.sleep;
  const width=page.viewportSize().width;
  const tap=async i=>{await page.tap('#watchFace [data-door="'+i+'"]',{timeout:12000});await wait(180);};
  await L.newGame(page,{cls:'arc'});await L.closeAll(page);
  const base=await L.edit(page,function(){
    DS.houseOpenN(s,9);DS.mercTidy(s);for(let i=1;i<17;i++)s.cleared[i]=1;s.crest=true;
    DS.charList(s).forEach(c=>{const h=c.id===s.hero?c.ps:DS.bearer(s,c);if(h){h.L=100;h.fz=1;h.exp=0}});
    DS.pSync(s);DS.mercTidy(s);s.opt.speed=1;s.opt.bark=true;s.opt.hunt=true;s.opt.cine='full';
    return JSON.stringify(s);
  });
  for(const i of width===390?[0,1,2]:width===320?[1,2]:[0,2]){
    await L.edit(page,function(){
      for(const k of Object.keys(s))delete s[k];
      Object.assign(s,JSON.parse(a));
    },base);
    await ev(()=>{
      const g=DS.G;DS.ui.closeAll();g.quiet=true;
      // 같은 부대와 같은 배치로 세 방향의 차이만 본다.
      const clock=Date.now,random=Math.random;
      try{
        Date.now=()=>1700000000017;Math.random=DS.rng(317);
        DS.startScenario(DS.scn(17));
      }finally{Date.now=clock;Math.random=random;}
      g.pause=true;g.sim.hunt=true;
      const s=g.sim,order=s.setOrder;
      s.sent=[];
      s.setOrder=function(id,o){
        if(o&&o.t==='attack')s.sent.push([id,s.byId[o.tid].watchDoor,o.tid]);
        return order.call(this,id,o);
      };
    });
    await wait(700);await L.skipStory(page,30);
    await ev(()=>{DS.G.quiet=false;DS.G.pause=true;});
    await page.waitForSelector('#watchFace');
    for(let k=0;k<8&&await ev(()=>!!document.querySelector('.lcok'));k++){await ev(()=>document.querySelector('.lcok').closest('.lootcall').click());await wait(900);}      // 앞 판에서 얻은 유니크의 카드가 남아 있으면 넘긴다
    A(await ev(()=>Array.from(document.querySelectorAll('#watchFace button')).filter(b=>{
      const r=b.getBoundingClientRect();
      return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&r.width>=32&&b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
    }).length===3),'다음 습격 세 곳 모두 누를 수 있다');
    A(await ev(()=>{
      const r=s=>document.querySelector(s).getBoundingClientRect();
      return r('#bMap').right<=r('#chips').left+1||r('#chips').right<=r('#bMap').left+1;
    }),'지도와 부대 초상이 겹치지 않는다');
    await tap(i);await tap(i);
    A(await ev(()=>DS.G.sim.watch.pick===null&&!DS.G.sim.sent.length),'같은 곳을 다시 눌러 취소');
    await tap(i);
    A(await ev(i=>DS.G.sim.watch.pick?.i===i&&!DS.G.sim.sent.length,i),'현재 싸움을 끊지 않고 예약');
    await shot('mark'+i);await ev(()=>{DS.G.pause=false;});
    await page.waitForFunction(()=>DS.G.sim.watch.now===2,null,{timeout:70000});
    await wait(250);await shot('arrival'+i);
    const sent=await ev(()=>DS.G.sim.sent);
    A(sent.length===1&&sent[0][1]===20+i,'두 번째 습격 때 선택한 쪽에만 기본 공격 '+JSON.stringify(sent));
    await page.waitForFunction(()=>DS.G.sim.result||DS.G.lost.length,null,{timeout:100000});
    A(await ev(()=>DS.G.sim.result==='win'&&!DS.G.lost.length),'17화 무사 귀환');
    const a=await ev(()=>{
      const g=DS.G,sv=DS.Save.read(JSON.stringify(g.save));
      return {won:!!sv.cleared[17],now:g.sim.watch.now,strip:!!document.querySelector('#watchFace')};
    });
    A(a.now===3&&!a.strip&&a.won,'세 번째 습격까지 막고 저장한다');
    console.log('고른 쪽',i,JSON.stringify(sent));
    await page.waitForSelector('.ov.story.drama',{timeout:24000});await wait(600);await shot('after'+i);await L.skipStory(page,60);
    A(await L.settle(page,30000),'결과 창에서 돌아온다');
    await ev(()=>DS.ui.closeAll());await L.closeAll(page);
  }
};
