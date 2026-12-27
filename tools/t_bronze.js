// 아킬레우스의 한꺼번에 맞는 다섯 타와 여섯 번의 추격을 실제 사건, 맞은 사람, 그림으로 대조한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'pike',hero:'achilles'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),bad=[],frames=new Set(),counts={};
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    cv.width=192;cv.height=160;
    function run(aw,mode,inherit,enemy){
      const base=D.wiUlt('achilles',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('pike',D.WI.achilles,key,true),m=sample.sim,u=m.byId[m.heroId];
      const foes=m.live('enemy'),v=new D.View(cv),hits=[];
      const label=[key,mode,enemy].join('/');
      function check(ok,n){if(!ok&&bad.length<12)bad.push(label+' '+n);}
      if(mode==='switch'||mode==='last')foes[0].hp=1;
      if(mode==='switch')m.moveTo(foes[1],3,3);
      if(enemy){m.units.forEach(w=>w.side=w.side==='ally'?'enemy':'ally');u.face=-1;}
      v.setScene(m,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(w=>v.vu[w.id]=v.mkVu(w,true));m.drain();v.skClock();
      if(!sample.cast())throw Error('시전 '+key);
      let cut=false,seen=false,count=0,stabs=0,a,pulses=0;
      for(let k=0;k<140;k++){
        if(k){
          if(mode==='cancel'&&hits.length>=2)u.dead=true;
          const dt=mode==='batch'?.24:1/60;
          m.t+=dt;v.time+=dt;m.seqTick(dt);v.skClock();
        }
        const ev=m.drain(),before=JSON.stringify(ev);
        v.handle(ev);v.skFrame(v.gdt);
        if(!a)a=v.skLast[u.id].bronze;
        check(before===JSON.stringify(ev),'사건 원본');
        for(const e of ev){
          if(e.t==='hit'&&e.by===u.id)hits.push(e.id);
          if(e.t==='wiStab'&&e.id===u.id)stabs++;
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='ultPulse'){pulses++;check(e.ids&&e.ids.length===1,'중간 표적');}
        }
        check(String(hits)===String(a.marks.map(h=>h.id)),'표적 '+hits);
        check(a.cancel===cut,'중단 시각');
        if(count===hits.length&&!cut)continue;
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
          seen=true;
        }
        const visible=g.getImageData(0,0,192,160).data.some(x=>x!==0);
        check(visible!==cut,'중단 뒤 그림');
        if(cut)check(!v.scenes.length,'중단 뒤 월계수');
        if(visible&&mode==='full'&&!inherit)frames.add(cv.toDataURL());
        count=hits.length;
      }
      const stop=mode==='cancel'||(aw&&mode==='last');
      check(cut===stop&&a.fin!==cut,'끝 박자');
      check(hits.length===(mode==='last'?1:mode==='cancel'?2:aw?6:5),'타수 '+hits.length);
      check(stabs===hits.length-1&&pulses===(aw?Math.min(5,hits.length):0),'추격 '+stabs+' / '+pulses);
      if(mode==='switch')check(hits[0]===foes[0].id&&hits[1]===foes[1].id,'다음 적');
      check(seen&&!v.skfx.some(f=>f.a===a)&&!Object.keys(v.skSeq).length,'그림 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','switch','last'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'switch',true,enemy);
      if(aw)run(true,'cancel',false,false);
    }
    return {bad,counts,frames:frames.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===7&&!report.errors&&report.same,'다섯 창과 추격 여섯 타, 표적 변경, 계승, 중단');
  await p.evaluate(()=>{DS.skillPair('achilles');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  for(const i of [5,8,12,16]){
    const lines=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      if(el.scrollWidth>el.clientWidth+1||el.querySelectorAll('canvas').length<2)throw Error('도감 너비');
      return [...el.querySelectorAll('small')].map(v=>v.textContent);
    },i===5?5:i===8?3:4);
    await shot('achilles'+i);
    if(i===16)L.assert(lines[0].includes('5연타')&&lines[1].includes('6연타'),'두 기술의 타수');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
