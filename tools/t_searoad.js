// 쾌속과 보호막을 받는 순서가 서로 반대다. 시전 도중 끊기면 뒤에 받을 가호는 없어야 한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mar',hero:'jangbogo'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=160;
    // 돛과 항구를 뺀 긴 선체만 실제로 찍힌 좌표에서 센다.
    const hulls=[],paint=g.drawImage.bind(g),M=D.ultMotion;
    g.drawImage=function(img,x,y,w,h){
      if(w>h*2)hulls.push(g.getTransform());
      paint(img,x,y,w,h);
    };
    let paths=0;
    const begin=g.beginPath.bind(g);
    g.beginPath=function(){paths++;begin();};
    function run(id,aw,mode,enemy,inherit){
      const base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      sim.byId.test1.gauge=0;
      if(mode==='strong')sim.byId.test2.buffs.quick={p:90,t:9};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[cast.qid],track=c.voyage;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,hits=0,drawn=0,finish=false;
      const drawnFx=new Set(),sails=[];
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            finish=!!e.last;
            const ward=aw!==finish,kind=ward?'shd':'quick';
            const got=events.filter(b=>b.t==='buff'&&b.s===kind).map(b=>b.id);
            check(track.ward===ward&&track.fin===finish,'강화 순서 '+n);
            check(got.length===(mode==='strong'&&!ward?2:3)&&got.join()===track.ports.join(),'받은 사람 '+got+' / '+track.ports);
            for(const id of got){
              const w=v.vu[id],r=M.worn(v,w,ward?'vow':'pace');
              check(r&&r.a===track&&(r.shd||r.buff)===w.u.buffs[kind],'가호 연결 '+id);
            }
            if(mode==='strong'&&!ward)check(!v.vu.test2.pace,'더 센 순풍 유지');
            check(events.every(b=>b.t!=='buff'||b.s===kind),'다른 가호');
            check(sim.byId.test1.gauge===(!ward||finish?(aw?55:40):0),'게이지 '+sim.byId.test1.gauge);
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)hits++;
        }
        check(track.cancel===cut,'중단');
        paths=0;hulls.length=0;g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        check(paths<=40,'함대 그림 경로 수 '+paths);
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
        if(!cut&&(i===65||i===107)){
          const sign=track.dir;
          if(!aw)check(hulls.length===6&&hulls.every(h=>h.a*sign>0),'나란히 가는 여섯 척');
          else check(hulls.some(h=>h.a<0)&&hulls.some(h=>h.a>0),'양쪽 포구로 이동');
          if(hulls.length)sails.push(hulls[hulls.length-1].e*sign);
        }
      }
      check(hits===0&&drawnFx.size===1&&drawnFx.has('searoad'),'피해 없이 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:2),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      const w=v.vu.test1,b=w.u.buffs;
      if(cut){
        check(!c.v.skp&&!c.v.cast&&!v.ultDim,'중단 뒤 준비 자세');
        check(!!M.worn(v,w,'vow')===aw&&!!M.worn(v,w,'pace')!==aw,'이미 받은 가호만 유지');
      }else{
        counts[key]=n;
        check(sails.length===2&&(v.calmN?sails[1]===sails[0]:sails[1]>sails[0]+6),'큰 배의 이동 '+sails);
        // 큰 그림이 걷힌 뒤에도 소모된 보호막과 실제 공격을 각각 읽어야 한다.
        function area(slot,pose){
          g.clearRect(0,0,192,160);
          const r=M.worn(v,w,slot);
          if(r)M.dress(g,r,w,v,80,65,true,null,pose,0,2);
          const data=g.getImageData(0,0,192,160).data;
          let count=0;for(let i=3;i<data.length;i+=4)if(data[i])count++;
          return count;
        }
        const full=area('vow'),rest=area('pace'),attack=area('pace','atk');
        check(rest>0&&(v.calmN?attack===rest:attack>rest),'공격 뒤 순풍 '+rest+' '+attack);
        sim.hurt(w.u,Math.floor(b.shd.p*.6),null);
        const left=area('vow');
        check(left>0&&left<full,'맞고 남은 뱃전 '+left+' '+full);
        sim.hurt(w.u,b.shd.p,null);
        check(!area('vow')&&!w.vow&&area('pace')===rest,'보호막만 소멸');
        b.quick={...b.quick};
        check(!area('pace')&&!w.pace,'같은 순풍 교체');
        sim.result=enemy?'lose':'win';
        check(!M.worn(v,v.vu[hero.id],'vow')&&!M.worn(v,v.vu[hero.id],'pace'),'승패 뒤 가호');
      }
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['jangbogo'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','strong'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])for(const mode of ['full','lite','calm','cancel'])run(id,aw,mode,enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,errors:D.skfx.stat.err,over:D.skfx.stat.over,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&!report.errors&&!report.over&&report.same,'시전·중단·절약·양쪽 계승과 네 박자');
  for(const id of ['jangbogo']){
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [5,9,13,18]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===18)L.assert(data.lines.every(s=>s.includes('3명 보호막')),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
