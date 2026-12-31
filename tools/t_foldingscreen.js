// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mag',hero:'jeonwoochi'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=160;
    // 같은 종이를 실제로 찍은 수와 높이를 잰다. 붉은 불꽃, 산수화, 구름은 따로 센다.
    const M=D.ultMotion,paint=g.drawImage.bind(g),begin=g.beginPath.bind(g),cards=[];
    let paths=0,peak=0,burst=0,cloud=0,folds=0;
    g.beginPath=function(){paths++;begin();};
    g.drawImage=function(img,x,y,w,h){
      if(w===10&&h===20)cards.push(g.getTransform());
      if(w===20&&h===25)burst++;
      if(w===50&&h===16)cloud++;
      if(w===14&&h===42)folds++;
      paint(img,x,y,w,h);
    };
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
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[cast.qid],track=c.scroll;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=0,finish=false;
      const drawnFx=new Set(),slow=new Set(),weak=new Set();
      let peakRain=0,peakFire=0,mist=false,high=160,low=0,blink=false,torn=false;
      function draw(){
        paths=burst=cloud=folds=cards.length=0;
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            if(e.last){
              finish=true;
              check(track.times.length===(aw?6:2),'병풍과 부적');
            }
          }
          if(e.t==='blink'&&e.id===hero.id){
            blink=true;
            check(track.fin&&hero.x===e.x&&hero.y===e.y,'구름');
          }
          if(e.t==='status'&&e.s==='slow')slow.add(e.id);
          if(e.t==='buff'&&e.s==='atk'&&e.p<0)weak.add(e.id);
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)actual++;
        }
        check(track.n===n&&track.fin===finish,'박자 '+n);
        if(!cut&&n)check(track.hits.length>0,'빗나간 낙관 '+n);
        check(track.cancel===cut,'중단');
        draw();
        check(!!track.jump===blink,'이동 판정');
        if(!cut&&v.skfx.some(f=>f.a===track)){
          check(folds===(aw?n:0),'병풍 폭 수 '+folds);
          check(!!cloud===blink,'이동 뒤에만 구름');
        }
        check(!burst||finish,'판정 전에 폭발');
        if(!finish&&cards.length){
          peakRain=Math.max(peakRain,cards.length);
          high=Math.min(high,cards[0].f);
          low=Math.max(low,cards[0].f);
        }
        if(cloud)mist=true;
        if(burst>18&&aw)torn=true;
        peakFire=Math.max(peakFire,burst);
        // 전투가 끝나도 시계가 멎은 채 그려지는 미리 보기에서도 즉시 걷혀야 한다.
        if(mode==='full'&&(drawn<n||!n&&Math.abs(sim.t-.12)<.005||
          finish&&Math.abs(v.gclk-track.mark-.24)<.005)){
          for(const result of ['win','lose']){
            const prev=sim.result;sim.result=result;
            draw();M.draw(v,g,1);
            for(const w of Object.values(v.vu)){
              const copy={...w};
              check(!M.worn(v,copy,'snare')&&!M.worn(v,copy,'smudge'),result+' 상태 잔상');
            }
            check(!g.getImageData(0,0,192,160).data.some(a=>a!==0),result+' 잔상 '+n);
            sim.result=prev;
          }
          draw();
        }
        if(v.scenes.length)M.draw(v,g,1);
        peak=Math.max(peak,paths);
        check(paths<=40,'그림 경로 '+paths);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        if(cut||drawn<n){
          const data=g.getImageData(0,0,192,160).data;
          const visible=data.some(a=>a!==0);
          check(visible!==cut,'그림 '+n);
          if(visible){
            if(mode==='full'&&!inherit&&!enemy)samples.add(cv.toDataURL());
            drawn=n;
          }
        }
        if(cut)check(!v.scenes.length,'중단 뒤 끝동작');
      }
      step(start);
      for(let i=0;i<295;i++){
        if(mode==='cancel'&&n===1&&!cut){
          hero.dead=true;
        }
        sim.t+=1/120;v.time+=1/120;sim.seqTick(1/120);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(1/120);
        step(events);
      }
      check(actual>0&&drawnFx.size===1&&drawnFx.has('foldingscreen'),'타격과 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:aw?6:2),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(cut)check(!c.v.skp&&!c.v.cast&&!v.ultDim&&!mist&&!peakFire,'중단 뒤 자세·구름·폭발');
      else{
        counts[key]=n;
        const full=mode==='full';
        check(peakRain>=(full?16:9),'부적 비 '+peakRain);
        if(mode==='calm')check(!peakFire&&low===high,'동작 줄이기');
        else{
          check(low-high>40,'낙하 거리 '+(low-high));
          check(peakFire>=(full?16:9),'타격 뒤 폭발 '+peakFire);
          if(full&&aw)check(torn,'큰 부적');
        }
        check(mist&&slow.size&&!!weak.size===aw,'구름·둔화·공격 감소');
        for(const w of Object.values(v.vu)){
          for(const [bag,slot,table,k] of [[slow,'snare','st','slow'],[weak,'smudge','buffs','atk']]){
            const r=M.worn(v,w,slot);
            check(!!(r&&r.a===track)===bag.has(w.u.id),'약화 표시 '+k+' '+w.u.id);
            if(!r)continue;
            w.u[table][k]={...w.u[table][k]};
            check(!M.worn(v,w,slot),'다른 시전의 약화 '+k);
          }
        }
      }
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['jeonwoochi'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])for(const mode of ['full','lite','calm','cancel'])run(id,aw,mode,enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,peak,over:D.skfx.stat.over,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===8&&!report.errors&&!report.over&&report.same,'시전·중단·절약·양쪽 계승과 8개 박자');
  for(const id of ['jeonwoochi']){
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
      if(i===30)L.assert(data.lines[0].includes('2타')&&
        data.lines[1].includes('6타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
