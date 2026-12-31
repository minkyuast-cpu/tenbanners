// 고정된 게임 시계로 모든 위인의 각성기를 한 번씩 시전하고, 도감에서는 같은 박자의 두 모습을 비교한다.
'use strict';
module.exports = async function(page,shot,L,{W,H}) {
  const ev=(f,a)=>page.evaluate(f,a), A=L.assert;
  await L.newGame(page,{cls:'inf',hero:'junghyuk'}); await L.closeAll(page);
  await ev(()=>{DS.gfxOpt=Object.assign({},DS.gfxOpt,{force:1});});
  await L.sleep(500);
  await ev(()=>DS.wiDexOpen());
  for(const sel of ['[data-wiid=junghyuk]','.widet [data-show-wi]','[data-sr=both]']){
    await page.locator(sel).first().tap({timeout:14000}); await L.sleep(300);
  }
  await page.waitForFunction(()=>DS.stellar.ready && document.querySelector('.sg-pair [data-hold]'));
  await ev(()=>{
    const root=document.querySelector('.sg-pair');
    root.querySelector('[data-again]')?.click();
    if(root.querySelector('[data-step]').hidden)root.querySelector('[data-hold]').click();
    for(let i=0;i<18;i++)root.querySelector('[data-step]').click();
  });
  await shot('night');
  A(await ev(()=>document.querySelectorAll('.sg-fields canvas').length===2),'도감에서 두 기술을 나란히 본다');
  await L.closeAll(page);
  const result=await ev(()=>{
    const D=DS,X=D.skfx,atlas=D.starAtlas,base=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'), v=new D.View(cv), g=cv.getContext('2d');
    v.onScreen=()=>true; v.sfx=()=>{};
    let seen=0,painted=0,rain=0,high=0;
    const bad=[],classes={},modes=new Set(), ids=new Set();
    function cast(w,mode='normal'){
      const awake=mode!=='normalBase', id=D.wiUlt(w.id,awake), sample=D.skillSample(w.cls,w,id,true), sim=sample.sim;
      if(!v.map)v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=sim;v.skReset();v.vu={};v.time=0;v.spd=1;v.lite=mode==='lite';v.calmN=mode==='calm';
      v.fxK=v.lite ? .55 : 1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));
      sim.drain();v.skClock();
      if(!sample.cast())throw Error(id);
      const events=sim.drain();v.handle(events);
      const fx=v.skfx.filter(p=>p.k==='stellar');
      if(mode!=='normal') { if(fx.length)bad.push(id+':'+mode); return; }
      const d=D.stellar.designs[id];
      if(!d || d.cls!==w.cls || !atlas.names.includes(d.model) || fx.length!==1){bad.push(id+' '+fx.length);return;}
      classes[d.cls]=(classes[d.cls]||0)+1; modes.add(w.cls+'/'+d.mode);ids.add(id);seen++;
      const p=fx[0], start=g.getTransform();
      if(!Number.isFinite(p.hit) || p.hit<=0 || p.hit>=1)bad.push(id+' time');
      g.clearRect(0,0,cv.width,cv.height);
      for(const t of [.16,.34,p.hit*.98,p.hit,.84,.94]){
        X.KINDS.stellar.draw(g,p,t,0,v,90,70);
        if(g.globalAlpha!==1 || g.getTransform().e!==start.e)bad.push(id+' state');
      }
      if(g.getImageData(0,0,180,140).data.some((x,i)=>i%4===3&&x>0))painted++;
      else bad.push(id+' empty');
      v.skFrame(0);if(p.t!==0)bad.push(id+' pause');
      const prev=sim.result;
      g.clearRect(0,0,cv.width,cv.height);
      for(const result of ['win','lose']){
        sim.result=result;
        X.KINDS.stellar.draw(g,p,p.hit,0,v,90,70);
      }
      sim.result=prev;
      if(g.getImageData(0,0,180,140).data.some(x=>x))bad.push(id+' afterimage');
      if(w.id==='junghyuk'){
        for(let k=0;k<86;k++){
          sim.t+=.04;v.time+=.04;sim.seqTick(.04);
          const e=sim.drain(); rain+=e.filter(o=>o.t==='beat'&&o.sk===id).length;
          v.skClock();v.handle(e);v.skFrame(.04);high=Math.max(high,v.skfx.length);
        }
        if(v.skfx.includes(p))bad.push(id+' cleanup');
      }
    }
    const all=Object.values(D.WI);
    for(const w of all)cast(w);
    for(const w of all.filter(w=>w.id==='junghyuk'||w.id==='jumong'||w.id==='heojun')){
      for(const mode of ['normalBase','lite','calm'])cast(w,mode);
    }
    return {bad:bad.slice(0,20),seen,painted,classes,modes:modes.size,rain,cap:high<=X.CAP.fx,stable:base===JSON.stringify(D.G.save),all:all.length,registered:Object.keys(D.stellar.designs).length};
  });
  console.log(JSON.stringify(result));
  A(!result.bad.length && result.seen===result.all && result.painted===result.seen && result.registered===result.all && result.all>=390 && Object.keys(result.classes).length===10,'전 병과 각성 시전과 그림, 기본·가볍게·움직임 줄이기 구분');
  A(result.rain===4 && result.cap && result.stable,'네 박자와 그림 상한, 저장 보존');
};
