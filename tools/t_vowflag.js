// 잔 다르크. 두 박자에 들어온 보호막·공격 강화·정화·도발을 대조하고 남은 보호막과 방향을 다시 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'jeanne'});await L.closeAll(p);
  const result=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},frames=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('jeanne',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('inf',D.WI.jeanne,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),allies=sim.live('ally'),guest=allies[1];
      if(enemy){sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;}
      if(mode==='strong')guest.buffs.atk={p:999,t:12};
      if(mode==='edge'){
        sim.moveTo(foes[0],9,4);sim.moveTo(foes[1],1,3);
        sim.moveTo(guest,1,1);
      }
      if(mode==='dirty'){
        guest.buffs.def={p:-15,t:2};allies[2].st.burn={p:7,t:4};
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].vow,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finish=false,unfurled;
      const got={clear:[],atk:[],shd:[]},called=[];
      function draw(layer){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        D.ultMotion.draw(v,g,layer);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      // 검 끝의 창과 발밑의 표시는 빼고 천이 좌우로 얼마나 펼쳐졌는지 본다.
      function cloth(){
        const f=v.skfx.find(f=>f.a===a&&f.k==='vowFlag');
        g.clearRect(0,0,192,160);D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        const pixels=g.getImageData(0,0,192,160).data;
        let left=192,right=0,top=160,bottom=0;
        for(let i=3;i<pixels.length;i+=4)if(pixels[i]){
          const x=(i>>2)%192,y=Math.floor(i/768);
          left=Math.min(left,x);right=Math.max(right,x);
          top=Math.min(top,y);bottom=Math.max(bottom,y);
        }
        check(left>0&&right<191&&top>=v.cam.y&&bottom<v.cam.y+v.H,'화면 안 군기');
        check(left<hero.x*16+8&&right>hero.x*16+8&&right-left>=(aw?140:98),'부대 위로 펼친 폭');
        return cv.toDataURL();
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            if(e.last)finish=true;
            if(mode!=='batch')check(Math.abs(sim.t-(e.last?(aw?.32:.22):0))<.009,'강화 시각');
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='taunt'&&e.sk&&!e.g&&e.id===hero.id)called.push(...e.ids);
          if(e.t==='buff'&&got[e.s])got[e.s].push(e.id);
          if(e.t==='cleanse')got.clear.push(e.id);
        }
        check(a.n===n&&a.fin===finish&&a.cancel===cut,'순서 '+n);
        check(a.foes.join()===called.join(),'도발된 적');
        for(const k of ['atk','shd','clear'])check(a[k].map(b=>b.id).join()===got[k].join(),'받은 동료 '+k);
        check(draw(0)!==cut,'깃발 '+n);
        if(mode==='full'&&!inherit)frames.add(cv.toDataURL());
        check(draw(1)!==cut,'발치의 표시 '+n);
        if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 잔상');
        const guard=finish||!aw,attack=finish||aw;
        check(got.atk.length===(attack?mode==='strong'?2:3:0),'공격 강화');
        check(got.shd.length===(guard?3:0),'보호막');
        check(got.clear.length===(guard&&mode==='dirty'?2:0),'정화');
        check(called.length===(guard?mode==='edge'?aw?4:3:5:0),'도발 거리');
      }
      step(start);
      check(n===1&&a.loc.s===(enemy?-1:1),'첫 판정과 깃발 방향');
      for(let i=0;i<320;i++){
        if(mode==='cancel')hero.dead=true;
        const dt=mode==='batch'&&!i?.68:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.length)step(events);
        if(cut&&i===80)check(!draw(0)&&!draw(1),'중단 뒤 잔상');
        if(!cut&&mode!=='batch'){
          if(i===108)unfurled=cloth();
          if(i===118)check((unfurled===cloth())===v.calmN,'천의 움직임과 동작 줄이기');
        }
        if(i===81&&mode==='block'){
          draw(1);const full=cv.toDataURL(),amt=guest.buffs.shd.p;
          sim.hurt(guest,Math.floor(amt*.5),foes[0],{type:'phys'});
          draw(1);const half=cv.toDataURL();
          sim.hurt(guest,guest.buffs.shd.p,foes[0],{type:'phys'});
          draw(1);
          check(full!==half&&!guest.buffs.shd&&half!==cv.toDataURL(),'줄고 깨지는 보호막');
          sim.drain();
        }
        if(i===80&&mode==='turn'){
          // 시전자를 옮겼을 때 시전자 자신의 표시는 비교에서 제외한다.
          const foe=v.vu[foes[0].id];
          const arrow=()=>{
            draw(1);
            const rgba=g.getImageData(foe.x*16+3,foe.y*16+11,10,8).data;
            return [...rgba].join();
          };
          const left=arrow();
          v.vu[hero.id].x+=2;
          const right=arrow();
          const blank=new Uint8Array(10*8*4).join();
          foes[0].hateT+=1;check(arrow()===blank,'새 도발로 교체');
          foes[0].hateT-=1;foes[0].hate=null;
          check(left!==blank&&right!==blank&&left!==right&&arrow()===blank,'도발 방향과 해제');
        }
        if(mode==='full'&&i===135){
          g.clearRect(0,0,192,160);D.ultMotion.draw(v,g,0);
          check(g.getImageData(0,0,192,160).data.some(x=>x!==0)===aw,'백합 마무리');
        }
      }
      check(cut===(mode==='cancel')&&finish!==cut&&n===(cut?1:2),'마지막');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      const M=D.ultMotion,w=v.vu[guest.id];
      const trace=(pose='')=>{
        g.clearRect(0,0,192,160);M.drawTraces(g,w,v,88,72,'',pose,0,1);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'가호 그리기 복원');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0)?cv.toDataURL():'';
      };
      const guard=M.worn(v,w,'vow'),boost=M.worn(v,w,'rally');
      check(!!guard===((!cut||!aw)&&mode!=='block')&&(!guard||guard.shd===guest.buffs.shd),'발치의 보호막');
      check(!!boost===((!cut||aw)&&mode!=='strong')&&(!boost||boost.buff===guest.buffs.atk),'발치의 공격 강화');
      const full=trace();
      check(full&&((full!==trace('atk'))===(!!boost&&!v.calmN)),'다음 공격의 금실');
      guest.veil=true;check(!trace(),'은신');guest.veil=false;check(trace()===full,'은신 해제');
      if(guard){
        sim.hurt(guest,Math.floor(guard.shd.p*.5),foes[0],{type:'phys'});
        check(trace()&&trace()!==full,'군기를 거둔 뒤 피격');
        guest.buffs.shd={...guest.buffs.shd};
        check(!M.worn(v,w,'vow')&&!!trace()===!!boost,'다른 보호막');
      }
      if(mode==='full'){
        guest.busy=0;guest.gauge=100;sim.moveTo(foes[0],guest.x+1,guest.y);sim.attack(guest,foes[0]);
        const events=sim.drain(),before=trace();v.handle(events);
        check(w.lunge&&events.some(e=>e.t==='atk'&&e.id===guest.id)&&before!==trace(),'다음 평타');
      }
      if(boost)guest.buffs.atk.t=0;
      check(!trace()&&!w.traces,'가호 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','strong','dirty','edge','block','turn'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),modes,frames:frames.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(result));
  L.assert(!result.bad.length&&result.frames===4&&!result.errors&&result.same,'공격·보호막·정화·도발·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('jeanne');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,7,9,11,15,18]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('jeanne'+i);
    if(i===5)L.assert(data.lines[0]==='3명 보호막'&&data.lines[1]==='3명 공격 강화','첫 박자');
    if(i===15)L.assert(data.lines.every(x=>x==='3명 보호막'),'두 번째 박자');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
