// 발밑에 남는 여진과 네 번의 연타. 도발은 다섯 명, 밀린 자국은 실제로 옮겨 간 네 곳뿐이다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'thing'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','cancel','walk','absorb','escape','stronger','clear','swap','lost','boss']){
        const id=D.wiUlt('thing',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('mar',D.WI.thing,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy'),z=foes[0];
        if(mode==='boss')foes.forEach(z=>z.role='boss');
        if(mode==='absorb')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});

        if(mode==='stronger')u.buffs.def={p:110,t:25};
        if(right)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';});
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].basalt,w=v.vu[u.id];
        check(a.big===big&&a.plan.length===(big?4:2)&&D.SKFX[id].motion&&!M.worn(v,w),'시전 직후');
        function draw(){
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===(!a.cut),'돌장갑 '+m.t);
        }
        function gear(){
          const r=M.worn(v,w);check(r&&r.a===a,'방어');
          g.clearRect(0,0,v.W,v.H);
          for(const front of [false,true])M.dress(g,r,w,v,88,80,front,null,'',0,2);
          check(g.globalAlpha===1&&g.getTransform().isIdentity&&g.getImageData(0,0,v.W,v.H).data.some(x=>x),'어깨와 팔');
          return cv.toDataURL();
        }
        draw();let beats=0,hits=[],pushes=[],armor=false;
        const dt=mode==='batch'?.4:.05;
        // 긴 프레임도 그림 시계는 한 번에 0.25초까지만 간다.
        for(let i=1;i<= (mode==='batch'?12:60);i++){
          if(i===14){
            if(mode==='cancel')u.dead=true;
            if(mode==='walk'){m.moveTo(u,2,2);w.x=w.tx=2;w.y=w.ty=2;}
            if(mode==='escape'){m.moveTo(z,9,1);v.vu[z.id]=v.mkVu(z,true);}
          }
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse')){
              const at=a.plan[beats++];
              check(m.t+1e-6>=at&&m.t-at<dt+1e-6,'박자 '+beats);
            }
            if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push(e.id);
            if(e.t==='knock'){
              check(a.end===v.gclk,'밀린 시각');const foe=v.vu[e.id];
              if(foe.x!==e.x||foe.y!==e.y)pushes.push([e.id,e.x,e.y]);
            }
            if(e.t==='buff'&&e.s==='def'&&e.p>0&&e.id===u.id){
              armor=true;check(big&&beats===4&&w.attire.buff===u.buffs.def&&u.buffs.def.t===10&&u.buffs.def.p===30,'방어 시작');
            }
          }
          check(a.beats.length===beats&&a.beats.flatMap(b=>b.hits.map(o=>o.id)).join()===hits.join(),'실제로 맞은 적');
          check(a.skids.map(o=>[o.id,o.x+o.dx,o.y+o.dy]).join()===pushes.join(),'밀린 길 '+a.skids.length+' '+pushes.length);
          check(!!M.worn(v,w)===armor,'어깨와 팔 유지');
          if(a.cut)check(!v.ultDim&&!w.cast&&!v.scenes.length&&!armor,'중단 뒤 자세');
          if(events.some(e=>e.qid===q)||i===3)draw();
        }
        const cut=mode==='cancel';
        check(a.cut===cut&&(cut?beats>0&&beats<a.plan.length:beats===a.plan.length),'중단과 타수');
        if(mode==='full'){
          check(a.targets.length===5&&pushes.length===4&&a.skids.every(o=>Math.hypot(o.dx,o.dy)===(big?2:1)),'다섯 중 네 명만 밀림');
          check(a.plan.join()===(big?'0.16,0.32,0.56,0.96':'0.505,1.01'),'중간 연타');
        }
        if(mode==='walk'&&big)check(a.beats[3].x===40&&a.beats[3].y===46,'각성 중 이동');
        if(mode==='boss')check(!pushes.length,'밀리지 않는 적');
        if(mode==='absorb')check(!hits.length,'흡수');
        if(mode==='walk'&&!big)check(a.beats[1].x===88&&a.beats[1].y===78&&hits.length===10,'이동한 뒤 여진 위치');
        if(mode==='escape')check(!a.beats[beats-1].hits.some(o=>o.id===z.id),'도중에 벗어난 적');
        check(armor===(big&&!cut&&mode!=='stronger'),'방어 조건');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        if(armor){
          const rest=gear();w.hit={t:.5};const hit=gear();w.hit=null;
          w.lunge={t:.5,dx:1,dy:0};const attack=gear();w.lunge=null;
          check((hit===rest)===v.calmN&&(attack===rest)===v.calmN,'피격과 내지르기');
          u.veil=true;check(!M.worn(v,w),'숨었을 때');u.veil=false;
          if(mode==='swap')u.buffs.def={...u.buffs.def};
          else if(mode==='lost')u.dead=true;
          else if(mode==='clear')delete u.buffs.def;
          else u.buffs.def.t=0;
          check(!M.worn(v,w),'돌장갑 벗기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='60,0,true','두 타와 네 타, 방어, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'thing',[5,6,7,8,9,10,11,12,13,14,15,16,18,20,23,27,32],(mark,labels)=>{
    if(mark===13)L.assert(labels[0].includes('5명 명중')&&labels[1].includes('3타씩'),'여진과 각성 세 번째 타격');
    if(mark===16)L.assert(labels[0].includes('2타씩 · 4명 1칸')&&labels[1].includes('4타씩 · 4명 2칸'),'밀린 길이');
  });
};
