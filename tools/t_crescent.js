// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'pike',hero:'guanyu'});await L.closeAll(p);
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
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[cast.qid],track=c.crescent;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=-1,finish=false,targets=[];
      const drawnFx=new Set(),probed=new Set(),probe=['full','auto','lite','calm'].includes(mode)&&!inherit;
      // 화면 배율과 카메라 위치에 관계없이 한 칸 16px로 직접 그려 칼바람의 방향과 용의 크기를 잰다.
      function silhouette(f){
        const age=v.gclk-track.mark;
        if(!(finish||n===1||n===3)||age<(finish?.31:.065))return;
        probed.add(n);
        const calm=mode==='calm';
        check(f.L===(calm?0:1),'그림 순서 '+n);
        g.clearRect(0,0,192,160);
        D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,40,80);
        const data=g.getImageData(0,0,192,160).data;
        let top=0,bottom=0,area=0,head=0;
        for(let i=3;i<data.length;i+=4)if(data[i]>128){
          const px=i>>2;
          area++;
          if(px<56*192)top++;
          if(px>=99*192)bottom++;
          if(px%192>40+track.len+14)head++;
        }
        if(finish)check(area>(aw?3300:2300)&&head>256,'마지막 칸을 넘는 청룡 '+area+'/'+head);
        else if(calm)check(top+bottom<180,'동작 줄이기에서 큰 칼바람');
        else check(n===1?top>bottom+400:bottom>top+400,'내려베기와 되베기 '+n);
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;targets=e.ids.map(id=>v.vu[id]).filter(w=>!w.u.veil);
            check(Array.isArray(e.ids)&&e.ids.length>0,'타격 대상 '+n);
            if(e.last){
              finish=true;
              check(track.times.length===(aw?5:3),'청룡 출발');
            }
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)actual++;
        }
        check(track.n===n&&track.fin===finish,'박자 '+n);
        if(!cut&&n)check(track.hits.length===targets.length&&track.times.length===n,'빗나간 칼끝 '+n);
        check(track.cancel===cut,'중단');
        if(!cut&&n&&drawn<n)targets.forEach((w,i)=>{
          const point=track.hits[i];
          check(point&&point[0]===(w.x-track.x)*16&&point[1]===(w.y-track.y)*16,'실제 위치 '+n);
        });
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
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
        if(probe&&n&&!probed.has(n))for(const f of v.skfx)if(f.a===track)silhouette(f);
      }
      step(start);
      for(let i=0;i<(mode==='batch'?17:290);i++){
        if(mode==='cancel'&&n===1&&!cut){
          hero.dead=true;
        }
        const dt=mode==='batch'?.18:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        step(events);
      }
      if(probe)check(probed.size===(aw?3:2),'동작 비교 누락');
      check(actual===n*(aw?5:4),'대상별 실제 타격 '+actual);
      check(actual>0&&drawnFx.size===1&&drawnFx.has('crescent'),'타격과 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:aw?5:3),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(!cut)counts[key]=n;
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['guanyu'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===10&&!report.errors&&report.same,'기본과 각성 준비 두 장·여덟 타격·중단·절약·양쪽 계승');
  for(const id of ['guanyu']){
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [5,7,9,10,11,13,16,18,20]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===20)L.assert(data.lines[0].includes('3타')&&
        data.lines[1].includes('5타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
