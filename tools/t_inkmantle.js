// 첫 강화와 이후의 베기, 막힌 밀침, 방어 감소와 외투의 수명을 각각 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'raven'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','boss','strong','shield','cancel','early','walk','clear','replace']){
        const id=D.wiUlt('raven',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('sha',D.WI.raven,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy');
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='strong')u.buffs.atk={p:140,t:8};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:6});
        if(right)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.face=-1;});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].mantle,w=v.vu[u.id];
        check(a.big===big&&!a.waves.length&&!M.worn(v,w)&&D.SKFX[id].motion,'첫 강화 전');
        function paint(){
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          return g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        }
        function outfit(){
          g.clearRect(0,0,v.W,v.H);
          for(const front of [false,true])M.dress(g,M.worn(v,w),w,v,48,40,front,'','',0,1);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'옷 복구');
          return cv.toDataURL();
        }
        check(paint(),'접은 깃날');
        const dt=mode==='batch'?.39:.025,hits=[],pushes=[];
        let atk=false,cost=false,done=false,moved=false;
        for(let i=1;i*dt<3;i++){
          if(i===1&&mode==='early'||i===7&&mode==='cancel')u.dead=true;
          if(!moved&&mode==='walk'&&(big?hits.length===1:atk)){
            foes.forEach((o,j)=>{m.moveTo(o,8,j+1);v.vu[o.id]=v.mkVu(o,true);});moved=true;
          }
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          for(const e of events){
            if(e.qid===q&&e.i>0&&(e.t==='beat'||e.t==='ultPulse')){
              hits.push([]);
              if(e.last)done=true;
            }
            if(e.t==='buff'&&e.id===u.id){
              if(e.s==='atk')atk=true;
              if(e.s==='def')cost=true;
            }
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')hits[hits.length-1].push(e.id);
            if(e.t==='knock'){
              check(done,'밀림 시점');
              const z=v.vu[e.id];if(z.tx!==e.x||z.ty!==e.y)pushes.push([e.id,e.x-z.tx,e.y-z.ty]);
            }
          }
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          check(!!M.worn(v,w)===(atk&&!u.dead)&&!!a.cost===cost,'외투와 방어');
          check(JSON.stringify(a.waves.map(b=>b.hits.map(h=>h.id)))===JSON.stringify(hits),'타격 순서');
          check(JSON.stringify(a.pushes.map(k=>[k.id,k.dx,k.dy]))===JSON.stringify(pushes),'실제 밀림');
          if(a.cut)check(!paint()&&!v.ultDim&&!w.cast&&!v.scenes.length,'중단');
          if(events.some(e=>e.qid===q)&&!a.cut)check(paint(),'펼친 깃날');
          if(events.some(e=>e.t==='knock'))for(const k of a.pushes){
            const z=v.vu[k.id];z.x=k.x+k.dx/2;z.y=k.y+k.dy/2;paint();z.x=k.x+k.dx;z.y=k.y+k.dy;
          }
        }
        const cancel=mode==='cancel'||mode==='early';
        check(a.cut===cancel&&done!==cancel&&hits.length===(cancel?0:big?4:1),'타수와 중단');
        check(atk===(mode!=='strong'&&mode!=='early')&&cost===(mode!=='early'),'강화와 대가');
        if(!cancel){
          check(hits.every((b,j)=>b.length===(mode==='shield'||mode==='walk'&&(!big||j>0)?0:3)),'맞은 수 '+hits.map(x=>x.length));
          check(pushes.length===(['walk','boss'].includes(mode)?0:2)&&pushes.every(k=>Math.hypot(k[1],k[2])===(big?2:1)),'밀린 수와 거리 '+pushes);
          if(atk){
            const rest=outfit();
            w.lunge={t:.5};const dash=outfit();w.lunge=null;
            w.hit={t:.5};const tuck=outfit();w.hit=null;
            check(new Set([rest,dash,tuck]).size===(v.calmN?1:3),'찌르기와 맞기');
            if(mode==='clear'){delete u.buffs.def;check(outfit()!==rest,'안감 회복');}
            if(mode==='replace')u.buffs.atk={p:100,t:4};else u.buffs.atk.t=0;
            check(!M.worn(v,w),'효과 끝');
          }
        }
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='56,0,true','먹빛 깃날과 외투, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'raven',[5,6,7,8,9,10,11,12,14,18,28],(mark,labels)=>{
    if(mark===14)L.assert(labels[0].includes('2명 1칸 밀침')&&labels[1].includes('4타씩')&&labels[1].includes('2명 2칸 밀침'),'한 타와 네 타, 밀림 차이');
  });
};
