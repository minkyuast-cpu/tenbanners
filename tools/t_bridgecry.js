// 다리 위에서 외친 뒤 떠나도 여진은 처음 칸에 남고 새로 맞은 적만 멈춘다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'pike',hero:'zhangfei'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('zhangfei',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('pike',D.WI.zhangfei,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),start=[hero.x,hero.y],idx=hero.y*sim.w+hero.x;
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='bridge')sim.kind[idx]='bridge';
      if(mode==='boss')foes[0].role='boss';
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].bridgeCry,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,actual=0,moved=false,latch=0;
      function draw(){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function pins(){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.holds===a.holds)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'빗장 뒤 그림 상태');
        return foes.map(u=>{
          const w=v.vu[u.id];
          return g.getImageData(w.x*16+6,w.y*16+14,4,2).data.some(x=>x!==0);
        });
      }
      function checkPins(){
        const visible=pins();
        foes.forEach((u,i)=>{
          const b=a.holds.find(b=>b.id===u.id);
          check(visible[i]===!!(b&&u._wHoldT===b.until&&b.until>sim.t&&!u.dead&&!u.veil),
            '실제로 멈춘 발 '+u.id+' '+sim.t);
        });
      }
      function step(events){
        const hits=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        for(const e of hits){
          n++;
          if(e.last)finished=true;
          if(mode!=='batch')check(Math.abs(sim.t-(aw?(e.last?1.01:.0404):.05))<.009,'외친 시각');
          check(e.ids.length===(moved?4:5),'맞은 적 수 '+n);
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        actual+=events.filter(e=>e.t==='hit'&&e.by===hero.id).length;
        const holds=events.filter(e=>e.t==='wiHold'&&e.by===hero.id);
        latch+=holds.length;
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'순서 '+n);
        check(a.holds.length===latch,'빗장 수');
        for(const e of holds){
          const time=(mode==='bridge'?(aw?4.5:3.5):(aw?2.5:2))*(sim.byId[e.id].role==='boss'?.5:1);
          check(e.dur===time&&a.holds.some(w=>w.id===e.id&&w.dur===time&&w.until===sim.byId[e.id]._wHoldT),'멈춘 시간 '+e.id);
        }
        if(holds.length){
          check(v.skfx.filter(f=>f.holds===a.holds).length===1,'빗장 한 묶음');
          check(!v.skfx.some(f=>f.k==='wi2_awe'||f.k==='wi_bind'),'발을 묶을 때 표시 중복');
        }
        if(hits.length||cut){
          if(!cut)check(a.hits.join()===hits[hits.length-1].ids.join(),'맞은 사람 '+n);
          check(draw()!==cut,'다리 '+n);
          if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 물살');
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
          if(!finished)check(!latch,'여진 전 빗장');
          if(moved){
            check(a.x===start[0]&&a.y===start[1]&&!a.hits.includes(foes[0].id),'떠난 자리');
            check(!g.getImageData(0,0,31,32).data.some(x=>x!==0),'새 위치에 잘못 그린 북');
          }
        }
      }
      step(first);
      // 한꺼번에 1.3초를 보내도 그림 시계는 한 번에 0.25초까지만 흐른다.
      let elapsed=0;
      for(let i=0;i<336;i++){
        if(mode==='cancel'&&n===(aw?1:0))hero.dead=true;
        if(mode==='move'&&!moved&&sim.t>.61){
          moved=true;sim.moveTo(hero,1,1);sim.moveTo(foes[0],2,1);
          for(const u of [hero,foes[0]]){v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;}
        }
        const d=mode==='batch'&&!i?1.3:1/120;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.length)step(events);
        if(!aw&&mode==='full'&&i===10){
          g.clearRect(0,0,192,160);
          D.direction.draw(v,g,0);
          check(g.getImageData(0,0,192,160).data.some(x=>x!==0),'기본 호령에 튕기는 북 끈');
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'호령 뒤 그림 상태');
        }
        if(cut&&i===80)check(!draw(),'중단 뒤 잔상');
        if(i===36&&!cut&&mode!=='batch'){
          draw();
          // 적편이면 노을과 말 그림자도 반대쪽에 뜬다. 절약 모드에서도 검은 몸통을 남긴다.
          const pixels=g.getImageData(enemy?115:25,27,36,32).data;
          let shadow=0,sun=0;
          for(let j=0;j<pixels.length;j+=4)if(pixels[j+3]>220){
            if(pixels[j]<54&&pixels[j+1]<42&&pixels[j+2]<64)shadow++;
            if(pixels[j]>235&&pixels[j+1]>96&&pixels[j+1]<218) sun++;
          }
          check(shadow>110&&sun>100,'노을과 말 그림자 '+shadow+'/'+sun);
        }
        if(finished&&i===180){
          checkPins();
          if(mode==='boss'){
            const w=v.vu[foes[1].id];w.x=1;w.y=1;checkPins();
            foes[2]._wHoldT+=1;foes[3].veil=true;foes[4].dead=true;
            checkPins();
          }
        }
        elapsed+=v.gdt;
        if(elapsed>2.55)break;
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(aw?2:1)-(cut?1:0)&&actual===5*n-(moved?1:0),'횟수 '+n+' / '+actual);
      check(latch===(cut?0:moved?4:5),'멈춘 적 '+latch);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      // 다리가 걷힌 다음에도 남은 빗장은 보스, 평지, 좁은 길에서 저마다 제때 풀린다.
      if(!cut){
        checkPins();
        for(let i=0;i<34;i++){
          sim.t+=.1;v.time+=.1;v.skClock();v.skFrame(.1);
          if(i%4===0)checkPins();
        }
        check(!v.skfx.some(f=>f.holds===a.holds),'빗장 종료');
      }
      counts[mode]=(counts[mode]||0)+1;
    }
    // handle만 부르면 frame 끝에서 추가하는 공용 그림을 검사할 수 없다.
    // 한 틱 안에서 다른 시전자가 다시 멈춘 적과 이어서 죽은 적을 함께 넣는다.
    function checkFrame(aw){
      const key=D.wiUlt('zhangfei',aw),s=D.skillSample('pike',D.WI.zhangfei,key,true),m=s.sim;
      const v=new D.View(document.createElement('canvas'));
      v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sfx=()=>{};v.trans=null;v.onScreen=()=>true;
      m.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));m.drain();v.skClock();
      if(!s.cast())throw Error('첫 시전 '+key);
      v.frame(.01,m.drain());
      for(let i=0;i<24;i++){
        m.t+=.05;m.seqTick(.05);
        const events=m.drain(),held=events.filter(e=>e.t==='wiHold');
        if(!held.length){v.frame(.05,events);continue;}
        if(held.length!==5)throw Error('다섯 명을 멈추는 외침 '+key);
        const [next,dead]=held;
        m.byId[next.id]._wHoldT=m.t+1;
        events.push({...next,by:'other',dur:1});
        m.byId[dead.id].dead=true;
        // 첫 외침 뒤 다른 기술을 썼어도 여진의 사건은 장판교에서만 그린다.
        if(aw){
          const id=m.heroId;
          v.skLast[id]=Object.assign(Object.create(v.skLast[id]),{id:'pike_atk',t0:v.gclk});
        }
        v.frame(.05,events);
        const pins=v.skfx.filter(f=>f.k==='bridgepin');
        if(pins.length!==1||pins[0].holds.map(k=>k.id).join()!==held.slice(2).map(e=>e.id).join())
          throw Error('남은 빗장 세 개 '+key);
        if(v.skfx.some(f=>f.k==='wi2_awe'||f.k==='wi_bind'))throw Error('교체·사망 뒤 처음 칸에 남은 표시 '+key);
        return;
      }
      throw Error('외침 누락 '+key);
    }
    for(const aw of [false,true]){
      checkFrame(aw);
      for(const mode of ['full','auto','lite','calm','cancel','batch','bridge','boss'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    run(true,'move',false,false);
    return {bad:bad.slice(0,8),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===3&&!report.errors&&report.same,'외침과 여진·중단·절약·이동과 억제 시간');
  await p.evaluate(()=>{DS.skillPair('zhangfei');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,8,12,16,18,21]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('zhangfei'+i);
    if(i===21)L.assert(data.lines[0].includes('5명 명중')&&data.lines[1].includes('2타'),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
