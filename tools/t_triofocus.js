// 13화, 주몽과 두 사람. 똑같은 진형에서 한 번 누르기와 한 번 끌기를 비교한다.
// 12화까지의 진행과 충전, 적 배치만 마련한다. 조합과 공격은 게임이 계산한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=(f,a)=>p.evaluate(f,a),wait=L.sleep,A=L.assert;
  const cd=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:1}]});
  const button=async()=>{const b=await p.locator('#trioBtn').boundingBox();return [b.x+b.width/2,b.y+b.height/2];};
  const tap=async()=>{await p.touchscreen.tap(...await button());await wait(290);};
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await ev(()=>{
    const g=DS.G,s=g.save;
    s.opt.hunt=false;s.opt.cine='off';s.opt.speed=1;g.quiet=true;DS.enterZone('haemil');
    for(let i=1;i<=12;i++)DS.applyClear(s,DS.scn(i));
    for(const c of ['pike','fly','inf','mag'])if(!DS.hasClass(s,c))DS.houseOpen(s,c);
    DS.mercTidy(s);DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=45;w.exp=0;w.hp=1;}});
    DS.pSync(s);DS.ui.closeAll();
  });
  async function place(pair,first){
    await ev(([pair,first])=>{
      const g=DS.G,s=g.save;g.quiet=true;g.pause=true;
      DS.ui.closeAll();DS.sortieSet(s,DS.charList(s).filter(c=>pair.includes(c.cls)).map(c=>c.id));
      if(first){DS.rebuildParty();DS.openGate(DS.scn(13));}
      else {DS.startScenario(DS.scn(13));g.pause=true;}
    },[pair,first]);
    if(first){await wait(480);await p.locator('#goScn').tap();}
    await wait(730);await L.closeAll(p);
    const key=await ev(first=>{
      const g=DS.G,s=g.sim,t=s.tri;g.pause=true;g.quiet=false;
      const foes=s.live('enemy');
      foes.forEach((v,i)=>{v.veil=i>=(first?1:3);v.aggro=!v.veil;v.busy=60;});
      const spots=first?[[0,0],[-1,0],[1,0],[0,-2]]:[[0,0],[-1,0],[1,0],[-3,-1],[-3,0],[3,-1]];
      for(let y=17;y<s.h-4;y++)for(let x=4;x<s.w-4;x++)if(spots.every(([dx,dy])=>s.pass('foot',x+dx,y+dy)&&!s.at(x+dx,y+dy))){
        [...s.cmds(),...s.trioFoes()].forEach((u,i)=>{
          s.moveTo(u,x+spots[i][0],y+spots[i][1]);
          if(i>2)u.hp=u.mhp=70000;
          u.auto=false;u.busy=0;g.view.vu[u.id]=g.view.mkVu(u,true);
        });
        t.g=100;s.t=3;s.combat=true;g.view.snap=true;g.view.tgt=null;DS.reelFrame(s,s.drain());DS.trioUI.upd();return t.key;
      }
      throw Error('싸움터에 여섯 자리 없음');
    },first);
    await wait(1100);
    A(key===['arc',...pair].sort().join('+'),'출전 '+key);
  }
  const point=i=>ev(i=>{
    const v=DS.G.view,f=DS.G.sim.trioFoes()[i],r=v.cv.getBoundingClientRect(),pt=v.screenOf(f.x,f.y);
    const x=pt.x+r.left,y=pt.y+r.top;
    if(document.elementFromPoint(x,y)!==v.cv)throw Error('가려진 적 '+JSON.stringify([i,x,y]));
    return [x,y];
  },i);
  async function drag(i,label){
    const [x,y]=await button();
    await touch('touchStart',x,y);await touch('touchMove',x-18,y-15);
    await touch('touchMove',...await point(i));await wait(450);
    const shown=await ev(()=>{
      const s=DS.G.sim,d=document.querySelector('.tr-sight div'),r=d?.getBoundingClientRect();
      return {t:d?.textContent,fit:getComputedStyle(document.querySelector('#toast')).visibility==='hidden'&&r&&r.left>=0&&r.right<=innerWidth+1&&r.top>0&&r.bottom<=innerHeight+1&&d.scrollWidth<=d.clientWidth+1,ready:!s.tri.run&&s.tri.g===100};
    });
    A(shown.fit&&shown.ready&&shown.t.includes('지금'),'조준 '+JSON.stringify(shown));
    if(label)await shot(label);
  }
  async function preserved(){
    await wait(280);A(await ev(()=>{const t=DS.G.sim.tri;return getComputedStyle(document.querySelector('#toast')).visibility!=='hidden'&&t.g===100&&!t.n&&!t.run&&!document.querySelector('.tr-sight')&&!DS.trioUI.aim;}),'취소하면 공격과 소비 없음');
  }
  async function finish(){
    await wait(300);
    const r=await ev(()=>{
      const s=DS.G.sim,t=s.tri,ids=s.trioFoes().map(v=>v.id),focus=t.run?.focus,pick=t.run?.pick;
      for(let i=0;i<240&&t.run;i++)s.trioStep(.05);
      const events=s.drain(),hits=events.filter(e=>e.t==='trioBeat').map(e=>e.ids.map(id=>ids.indexOf(id)));
      return {focus:ids.indexOf(focus),pick,hits,n:t.n,g:t.g,clear:!t.run&&!DS.trioUI.aim&&!document.querySelector('.tr-sight')};
    });
    A(r.clear&&r.n===1&&!r.g&&r.hits.length,'한 번만 발동 '+JSON.stringify(r));return r;
  }
  await place(['fly','pike'],true);await shot('ready');
  await drag(0,'ring');await touch('touchCancel');await preserved();
  await drag(0);await touch('touchMove',...await button());await touch('touchEnd');await preserved();
  await touch('touchStart',...await button());await wait(670);await touch('touchEnd');await preserved();
  await tap();const ring=await finish();
  A(ring.hits.length===3&&ring.hits.every(ids=>ids.includes(0)),'혼자 남은 적도 세 번 맞음');
  await place(['inf','pike']);await tap();const auto=await finish();
  A(auto.hits.some(a=>a.includes(0))&&!auto.hits.flat().includes(2),'한 번 눌러 왼쪽 무리');
  await place(['inf','pike']);await drag(2,'wall');await touch('touchEnd');const marked=await finish();
  A(marked.focus===2&&marked.hits.flat().includes(2)&&!marked.hits.flat().includes(0),'같은 배치에서 한 번 끌어 오른쪽 적');
  await place(['fly','mag']);await drag(0,'ground');await touch('touchEnd');const one=await finish();
  A(one.pick&&one.hits.flat().includes(0),'지점 지정도 한 번에');
  await place(['fly','mag']);await tap();A(await ev(()=>DS.trioUI.aim),'종전 두 번 누르기의 첫 단추');
  await p.touchscreen.tap(...await point(0));const two=await finish();
  A(JSON.stringify(one.pick)===JSON.stringify(two.pick)&&JSON.stringify(one.hits)===JSON.stringify(two.hits),'두 번 누르기와 같은 자리와 대상');
};
