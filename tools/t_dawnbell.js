// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cle',hero:'bitna'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(id,aw,mode,enemy,inherit){
      const base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      sim.units.filter(u=>u.side===hero.side).forEach(u=>u.st.slow=4);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[cast.qid],track=c.bell;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=0,finish=false,wide=false;
      const swing=[];
      const drawnFx=new Set();
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            const h=track.marks[n++];
            check(h&&h.echo===(aw&&e.t==='beat')&&h.at===v.gclk,'주먹과 반동');
            check(e.ids&&h.hits.map(x=>x.id).join()===e.ids.join(),'대상 '+n);
            if(e.last){
              finish=true;
              const granted=events.filter(x=>x.t==='cleanse').map(x=>x.id).sort();
              check(granted.length>0&&String(track.allies.slice().sort())===String(granted),'정화 '+granted+' / '+track.allies);
            }
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)actual++;
        }
        check(track.n===n&&track.fin===finish,'박자 '+n);
        check(track.punch===(aw?Math.ceil(n/2):n),'주먹 수');
        check(track.cancel===cut,'중단');
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        const h=track.marks[n-1],age=h&&v.gclk-h.at;
        if(h&&!cut&&!h.echo&&swing.length<track.punch&&age>=.105){
          // 주먹과 마을이 없는 종 아래쪽에서 양옆의 실루엣을 비교한다.
          const z=track.scale,x=track.x*16+8,y=track.y*16+8+track.top;
          function lip(s){
            const data=g.getImageData(Math.round(x+18*s*z)-2,Math.round(y+28*z),4,5).data;
            let count=0;
            for(let j=3;j<data.length;j+=4)if(data[j]>205)count++;
            return count;
          }
          swing.push(lip(-h.s)-lip(h.s));
        }
        if(finish&&!wide&&age>=.36){
          // 마지막 울림이 양쪽으로 번진 뒤의 발밑만 잰다. 각성의 집과 제비는 위에 있다.
          const row=g.getImageData(0,track.y*16+8,192,18).data;
          let lo=192,hi=-1;
          for(let j=3;j<row.length;j+=4)if(row[j]>50){
            const x=(j>>2)%192;
            lo=Math.min(lo,x);hi=Math.max(hi,x);
          }
          check(mode==='calm'?hi-lo>=85&&hi-lo<=92:hi-lo>=142,'울림 너비 '+(hi-lo));
          wide=true;
        }
        if(cut||drawn<n){
          const data=g.getImageData(0,0,192,160).data;
          const visible=data.some(a=>a!==0);
          check(visible!==cut,'그림 '+n);
          if(visible){
            if(mode==='full'&&!inherit&&!enemy)samples.add(cv.toDataURL());
            drawn=n;
            const result=sim.result;
            sim.result='win';
            g.clearRect(0,0,192,160);
            for(const f of v.skfx)if(f.a===track)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
            check(!g.getImageData(0,0,192,160).data.some(a=>a!==0),'종료 뒤 잔상 '+n);
            sim.result=result;
          }
        }
        if(cut)check(!v.scenes.length,'중단 뒤 끝동작');
      }
      step(start);
      for(let i=0;i<295;i++){
        if(mode==='move'&&i===60)sim.moveTo(hero,8,5);
        if(mode==='cancel'&&n===1&&!cut){
          hero.dead=true;
        }
        sim.t+=1/120;v.time+=1/120;sim.seqTick(1/120);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(1/120);
        step(events);
      }
      check(actual>0&&drawnFx.size===1&&drawnFx.has('dawnbell'),'타격과 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:aw?8:3),'횟수 '+n);
      if(!cut){
        check(wide&&swing.length===(aw?4:3),'주먹마다 반동 검사 '+swing);
        check(swing.every(x=>mode==='calm'?Math.abs(x)<=3:x>=8),'종의 기울기 '+swing);
      }
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(mode==='move')check(track.x===5&&track.allies.length===1&&actual===15,'여진은 제자리, 정화는 이동');
      if(!cut)counts[key]=n;
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['bitna'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel'])run(id,aw,mode,false,false);
      if(!aw)run(id,aw,'move',false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===11&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 11개 박자');
  for(const id of ['bitna']){
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [6,11,15,20,30]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===30)L.assert(data.lines[0].includes('3타')&&
        data.lines[1].includes('8타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
