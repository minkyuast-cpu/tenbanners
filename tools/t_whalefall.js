// 우영우. 물길은 실제로 밀린 칸에만, 물방울과 금빛 물결은 젖음과 느림이 걸린 적에게만 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mag',hero:'youngu'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const samples=new Set();let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','miss','boss','immune','batch']){
        const id=D.wiUlt('youngu',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('mag',D.WI.youngu,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const foes=m.live('enemy');
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{wet:1,slow:1}});
        if(enemy){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].whale;
        check(a.big===big&&Math.abs(a.wind-(big?.79:.58))<.001&&a.s===(enemy?-1:1)&&D.SKFX[id].motion,'시전 직후');
        if(mode==='miss')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        const before=foes.map(o=>[o.x,o.y]);
        function draw(){
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a){
            D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
            check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          }
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===!a.cut,'물결 '+m.t);
        }
        draw();
        const dt=mode==='batch'?.24:.05;
        let n=0;
        for(let i=1;i*dt<2.4;i++){
          if(mode==='cancel'&&i===3)u.dead=true;
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(events.some(e=>e.t==='seqEnd'&&e.cancel)){
            check(a.cut&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단');draw();
          }
          if(i===2||i===4)draw();
          if(!events.some(e=>e.qid===q&&e.t==='beat'))continue;
          n++;draw();
          if(mode==='full')samples.add(cv.toDataURL());
          check(a.mark===v.gclk&&m.t>=a.wind&&m.t<a.wind+dt,'판정 시각');
          check(a.hits.length===events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length,'피해');
          const moved=foes.map((o,j)=>[o.x-before[j][0],o.y-before[j][1]]).filter(([x,y])=>x||y);
          check(a.wakes.length===moved.length&&moved.every(([x,y])=>a.wakes.some(w=>w.dx===x*16&&w.dy===y*16)),'실제 밀림');
          if(mode==='boss')check(!a.wakes.length,'밀기 면역');
          for(const key of ['wet','slow']){
            const ids=events.filter(e=>e.t==='status'&&e.s===key).map(e=>e.id);
            check(a.signs.filter(b=>b.key===key).map(b=>b.id).join()===ids.join(),key);
          }
          if(mode==='immune'||mode==='miss')check(!a.signs.length,'면역과 헛방');
          if(mode==='full')check(a.hits.length===5&&a.signs.length===(big?10:5),'효과 수');
        }
        check(n===(mode==='cancel'?0:1)&&a.cut===(mode==='cancel'),'타수와 중단');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,samples.size,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='40,4,0,true','고래와 물길, 면역, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'youngu',[6,8,10,12,15,19,23,29]);
};
