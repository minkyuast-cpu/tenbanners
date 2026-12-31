// 김유신. 솟는 바위와 마지막 칼날, 공격 강화를 실제 전투 기록과 맞춘다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('kimyusin',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('inf',D.WI.kimyusin,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),M=D.ultMotion,party=sim.live('ally');
      const dir=({north:[0,-1],west:[-1,0],south:[0,1]})[mode];
      if(dir)sim.moveTo(foes[0],hero.x+dir[0],hero.y+dir[1]);
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='dash')sim.moveTo(foes[aw?4:3],7,2);
      if(mode==='strong')sim.live(hero.side).find(u=>u!==hero).buffs.atk={p:80,t:30};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=118;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      hero.busy=0;
      if(!(dir?sim.cast(hero,key,foes[0],true):sample.cast()))throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].sillaBlade,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      function trace(u){
        g.clearRect(0,0,192,160);
        M.drawTraces(g,v.vu[u.id],v,60,80,'inf_6','',0,1);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'고리 복구');
        return pixels(0)?cv.toDataURL():'';
      }
      function stopped(){
        for(const result of ['win','lose']){
          sim.result=result;draw();check(!pixels(0),'종료 뒤 '+result);
        }
        sim.result=null;
      }
      if(dir)check(a.dx===dir[0]&&a.dy===dir[1],'달리는 방향');
      stopped();
      draw();check(pixels(0)&&!a.beats.length&&!a.fin&&!a.gifts.length,'시전');
      const warm=cv.toDataURL(),rider=v.vu[hero.id],plan=M.beatTimes(D.SKILLS[key]);
      if(mode==='early')hero.dead=true;
      let n=0,hits=0,ended=false,swept=false,crowned=false;
      const buffs=[],drains=[];
      for(let i=0;i<100;i++){
        const dt=mode==='batch'&&!i?1.6:1/30;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.some(e=>e.t==='seqEnd'&&e.cancel)){
          ended=true;draw();check(a.cut&&!pixels(0)&&!v.scenes.length&&!rider.skp&&!rider.cast&&!v.ultDim,'중단');
        }
        if(mode==='switch'&&a.fin&&v.gclk-a.mark>.4)v.lowFx=v.lite=true;
        const steps=events.filter(e=>(e.t==='beat'||e.t==='ultPulse')&&e.sk===key);
        if(!i&&mode!=='batch'&&mode!=='early'){
          draw();check((cv.toDataURL()===warm)===(mode==='calm'),'기마 준비');
        }
        if(a.fin&&!swept&&v.gclk-a.mark>.14){
          swept=true;draw();check(pixels(0),'마지막 칼빛');
          if(!dir){
            // 봉우리보다 멀리, 맞은 적보다 높이 칼날의 두꺼운 배가 뻗어야 한다.
            const x=a.x*16+8+a.length+9, y=a.y*16+8;
            const edge=g.getImageData(x,y-49,10,31).data;
            check(edge.filter((z,j)=>j%4===3&&z>200).length>38,'높고 긴 칼날 호');
          }
          stopped();
        }
        if(a.fin&&!crowned&&v.gclk-a.mark>.72&&M.compactCast(v)){
          draw();crowned=true;
          check(g.getImageData(0,0,192,hero.y*16-5).data.some(z=>z!==0)===aw,'절약 중 금관');
          stopped();
        }
        if(!steps.length)continue;
        if(mode!=='batch')check(Math.abs(sim.t-plan[n])<.034,'타격 시각 '+n);
        for(const e of events){
          if(e.t==='buff'&&e.s==='atk'&&e.p>0)buffs.push(e.id);
          if(e.t==='gauge'&&e.by===hero.id&&e.v<0)drains.push(-e.v);
          if(e.t==='leap'&&e.id===hero.id&&e.dash)check(a.dash?.join()===[e.x,e.y].join(),'도착한 칸');
        }
        n+=steps.length;draw();
        hits+=events.filter(e=>e.t==='hit'&&e.by===hero.id&&e.v>0).length;
        check(a.hits.flat().length===hits&&a.hits.length===n,'피해 '+n+' / '+hits);
        check(a.beats.length===n&&a.mark===v.gclk&&pixels(0),'타격 시각 '+n);
        check(a.fin===(n===(aw?7:3)),'마지막 칼날');
        check(a.gifts.map(h=>h.id).join()===buffs.join(),'공격 강화 '+a.gifts.length);
        if(!dir)check(a.gifts.length===(a.fin?(mode==='strong'?2:3):0),'강화 수');
        for(const u of party)check(!!M.worn(v,v.vu[u.id],'rally')===buffs.includes(u.id),'고리 '+u.id);
        if(!dir)check(!!a.dash===(a.fin&&mode==='dash'),'돌진');
        if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        if(mode==='cancel')hero.dead=true;
      }
      check(n===(mode==='early'?0:mode==='cancel'?1:aw?7:3)&&a.cut===(mode==='cancel'||mode==='early')&&ended===a.cut,'타수와 중단');
      check(swept===a.fin,'마지막 칼빛 시점');
      if(M.compactCast(v))check(crowned===a.fin,'금관 확인 시점');
      if(mode==='full')check(drains.length===(aw?5:4)&&drains.every(x=>x===(aw?50:40)),'기력 감소');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      if(ended)check(!party.some(trace),'중단 뒤 고리');
      if(mode==='strong')check(!trace(party[1]),'더 센 강화 유지');
      if(mode==='full'||mode==='calm'){
        const rest=trace(hero);check(rest,'공격 강화 중 고리');
        hero.gauge=100;hero.busy=0;sim.attack(hero,foes[0]);v.handle(sim.drain());
        check(rider.lunge&&trace(hero),'다음 공격');
        rider.lunge.t=.5;
        check((trace(hero)===rest)===(mode==='calm'),'움직임 줄이기');
        sim.hurt(hero,10,foes[0],{type:'phys'});v.handle(sim.drain());
        check(rider.hit&&trace(hero),'피격 뒤 고리');
        hero.veil=true;check(!trace(hero),'숨은 동안');hero.veil=false;
        check(trace(hero),'다시 나타난 뒤');
        if(enemy)sim.result='lose';
        else if(inherit)hero.buffs.atk.t=0;
        else hero.buffs.atk={...hero.buffs.atk};
        check(!trace(hero)&&!rider.rally,'강화 교체·만료·패배');
      }
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','early','strong','dash','north','west','south','switch'])run(aw,mode,false,false);
      for(const enemy of [false,true])for(const mode of ['full','lite','calm','cancel'])run(aw,mode,enemy,true);
    }
    return {bad:bad.slice(0,12),modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===10&&!report.errors&&report.same,'기마·칼날·돌진·강화·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('kimyusin');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [7,10,13,19,22,26]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('kimyusin'+i);
    if(i===22)L.assert(data.lines[0].includes('3타씩')&&data.lines[1].includes('7타씩')&&data.lines.every(x=>x.includes('3명 공격 강화')),'타수와 공격 강화');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
