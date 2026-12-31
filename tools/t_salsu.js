// 살수대첩의 끌어당김과 한 번의 범람. 문을 연 뒤 떠난 시전자와 원래 자리를 벗어난 적을 따로 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mag',hero:'euljimundeok'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},frames=new Set(),lengths=[];
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('euljimundeok',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('mag',D.WI.euljimundeok,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),target=foes[0];
      if(enemy){sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;}
      if(mode==='long'||mode==='boss'||mode==='resist'){
        foes.slice(1).forEach(u=>{sim.unplace(u);u.dead=true;});
        if(mode!=='resist')sim.moveTo(target,9,4);
        if(mode!=='long')target.role='boss';
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].sluice,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      const pulls=start.filter(e=>e.t==='knock'&&e.pull),origin=start.find(e=>e.t==='wiPull');
      check(a.n===1&&!a.fin&&!a.hits.length&&a.x===origin.x&&a.y===origin.y,'첫 박자');
      check(a.pull.map(t=>t.id).join()===pulls.map(t=>t.id).join()&&a.pull.length===origin.n,'끌려온 사람');
      if(mode==='long'){
        const q=a.pull[0],n=q.x-q.tx;
        check(n===(aw?3:2)&&q.tx===target.x,'거리 '+n);lengths.push(n);
      }
      if(mode==='boss')check(!a.pull.length,'버틴 사람');
      // 뒷동작의 편지와 물결이 작아진 둑이나 사라진 범람을 대신하지 않게 따로 본다.
      function paint(only){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        if(!only)for(const layer of [0,1])D.ultMotion.draw(v,g,layer);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function coverage(dx,dy,width,height){
        const data=g.getImageData(a.x*16+8+dx,a.y*16+8+dy,width,height).data;
        let n=0;
        for(let i=3;i<data.length;i+=4)if(data[i]>100)n++;
        return n;
      }
      // 막혀도 knock 사건은 온다. 첫 박자 뒤의 실제 칸을 기준으로 자취의 주인과 방향을 센다.
      const before=new Map(foes.map(u=>[u.id,{x:u.x,y:u.y}]));
      let released=false,open;
      for(let i=0;i<85;i++){
        if(i===19&&mode==='cancel')hero.dead=true;
        if(i===20&&mode==='move'){
          sim.moveTo(hero,1,1);v.vu[hero.id].x=v.vu[hero.id].y=1;
          sim.moveTo(target,9,7);v.vu[target.id].x=9;v.vu[target.id].y=7;
        }
        const dt=mode==='batch'?.22:1/30;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        const hit=events.find(e=>e.t==='beat'&&e.last);
        if(hit){
          released=true;
          const ids=events.filter(e=>e.t==='hit'&&e.by===hero.id).map(e=>e.id);
          check(a.hits.join()===ids.join(),'휩쓸린 사람');
          check(a.x===origin.x&&a.y===origin.y,'처음 겨눈 곳');
          check(a.push.every(z=>events.some(e=>e.t==='knock'&&!e.pull&&z.id===e.id&&z.tx===e.x&&z.ty===e.y)),'물살');
          if(mode==='move')check(!a.hits.includes(target.id)&&a.hits.length===4,'빠져나간 적');
          if(mode==='boss')check(!a.hits.length&&!a.push.length,'범위 밖');
          if(mode==='resist')check(a.hits.join()===target.id&&!a.push.length&&!a.pull.length&&!a.flowX&&!a.flowY,'버틴 적에게 물길 표시');
          if(mode==='full'){
            const moved=events.filter(e=>e.t==='knock'&&!e.pull&&(before.get(e.id).x!==e.x||before.get(e.id).y!==e.y));
            check(moved.length>0&&a.push.map(e=>e.id).join()===moved.map(e=>e.id).join(),'실제로 밀린 적');
            check(a.flowX*a.s===moved.reduce((n,e)=>n+e.x-before.get(e.id).x,0)&&
              a.flowY===moved.reduce((n,e)=>n+e.y-before.get(e.id).y,0),'물길 방향');
          }
          if(mode!=='batch')check(Math.abs(a.mark-a.at-1)<.001,'물길 시각');
        }
        check(a.fin===released&&a.n===(released?2:1),'문 열기');
        if(!inherit&&['full','calm','auto','lite'].includes(mode)){
          if(i===20){
            paint(true);
            check(coverage(-46,-39,92,15)>1250,'두 기둥 사이 돌둑');
            open=coverage(-48,0,96,16);
            const result=sim.result;sim.result='win';check(!paint(true),'전투 종료');sim.result=result;
          }
          if(i===28){
            paint(true);
            const tight=coverage(-48,0,96,16);
            check(mode==='calm'?tight===open:tight<open*.8,'범람 직전 물이 모이지 않음');
          }
          if(i===33&&aw&&mode!=='calm'){
            paint(true);
            check(coverage(-50,-18,27,32)>340&&coverage(23,-18,27,32)>340,'맞부딪치는 두 물마루');
          }
          if(i===41){
            paint(true);check(coverage(-72,-36,154,72)>(aw?2500:1700),'범람한 물마루');
          }
        }
        if(i%4===0||hit||a.cancel){
          const visible=paint();
          if(a.cancel)check(!visible&&!v.scenes.length,'중단 뒤 물살');
          if(i===0||hit)check(visible,'수문과 파도');
          if((i===12||i===36)&&mode==='full'&&!inherit)frames.add(cv.toDataURL());
        }
      }
      check(a.cancel===(mode==='cancel')&&released!==a.cancel,'마지막');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','long','boss','resist','batch','cancel'])run(aw,mode,false,false);
      if(aw)run(aw,'move',false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),modes,lengths,frames:frames.size,errors:D.skfx.stat.err,over:D.skfx.stat.over,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&!report.errors&&!report.over&&report.same,'시전·중단·절약·양쪽 계승과 수문');
  await p.evaluate(()=>{DS.skillPair('euljimundeok');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,10,14,16,18,21]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err;
    },i-prev);
    prev=i;L.assert(data,'수문 나란히 보기 '+i);await shot('salsu'+i);
  }
  await p.locator('.sg-pair [data-close]').tap();
};
