// 한 틱 안에 들어온 여러 타, 막힌 타, 실제로 되받아친 순간을 구별한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'neji'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','block','batch','strong','expire','replace','veil']){
        const id=D.wiUlt('neji',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('cle',D.WI.neji,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foe=m.live('enemy')[0];
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].palm,steps=v.skfx.filter(o=>o.a===a),w=v.vu[u.id];
        check(a.big===big&&!a.count&&steps.length===2&&D.SKFX[id].motion,'마루와 바람');
        check(e.dur===(big?1.14:.95),'시작과 끝');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          check(data.some(c=>c)===on,'그림 '+m.t);
          return data.reduce((sum,n)=>sum+n,0);
        }
        function render(){
          for(const p of steps)draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),!a.cut);
        }
        render();check(!M.worn(v,w),'시전 전');
        if(mode==='block')foe.buffs.shd={p:1e6,t:5};
        if(mode==='strong')u.buffs.def={p:150,t:8};
        let hits=0,pulses=0,def=false,ctr=false;
        const delay=mode==='batch'?.55:0;
        for(let i=1;i<=52;i++){
          if(mode==='cancel'&&i===1)u.dead=true;
          if(mode==='cut'&&i===14)foe.dead=true;
          if(mode==='flee'&&i===7){
            m.moveTo(foe,7,2);v.vu[foe.id].x=7;v.vu[foe.id].y=2;
          }
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&ev.i&&(ev.t==='beat'||ev.t==='ultPulse'))pulses++;
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')hits++;
            if(ev.t==='buff'&&ev.id===u.id){
              if(ev.s==='def')def=true;
              if(ev.s==='ctr')ctr=true;
            }
          }
          check(hits===a.count&&pulses===a.pulses,'박자 '+i+' '+[hits,a.count,pulses,a.pulses]);
          check(!!a.ctr===ctr&&!!a.def===def&&!!M.worn(v,w)===(ctr||def),'가호 '+i);
          if(a.cut)check(a.end==null&&!v.ultDim&&!w.cast&&!v.scenes.length,'중단 뒤');
          if(i===1||i===14||events.some(ev=>ev.qid===q))render();
          if(events.some(ev=>ev.last&&ev.qid===q)){
            check(a.end===v.gclk,'끝 박자');
            if(mode==='full'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
              draw(finish,true);u.veil=true;draw(finish,false);u.veil=false;
            }
          }
        }
        const early=mode==='cancel',cut=mode==='cut',all=big?128:3;
        check(a.cut===(early||cut)&&!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
        if(!cut&&!early){
          check(pulses===all&&hits===(mode==='block'?0:all),'판정 수 '+[pulses,hits]);
          check(mode==='block'?!a.hit:a.hit.id===foe.id&&a.hit.last,'실제 명중');
          if(mode==='flee')check(a.hit.x===120&&a.hit.y===40,'이동한 적');
        }
        if(!early){
          const r=M.worn(v,w);check(r&&r.a===a&&!!a.def===(mode!=='strong'),'시전 뒤 가호');
          const wear=front=>draw(()=>M.dress(g,r,w,v,88,72,front,'cle_6','',0,1),front||def);
          wear(false);
          const waiting=wear(true);
          if(!cut){
            m.moveTo(foe,u.x+u.face,u.y);v.vu[foe.id].x=foe.x;v.vu[foe.id].y=foe.y;
            m.hurt(u,10,foe,{type:'phys'});const ev=m.drain();v.handle(ev);
            check(ev.some(e=>e.t==='ctr'&&!e.g&&e.id===u.id&&e.tid===foe.id),'실제 되치기');
            check((wear(true)===waiting)===(mode==='calm'),'되치기 바람');
          }
          if(mode==='expire'){a.ctr.t=0;check(M.worn(v,w),'남은 방어');a.def.t=0;}
          else if(mode==='replace'){u.buffs.def={...a.def};check(M.worn(v,w),'남은 반격');u.buffs.ctr={...a.ctr};}
          else if(mode==='veil')u.veil=true;
          else {delete u.buffs.def;delete u.buffs.ctr;}
          check(!M.worn(v,w),'강화 끝');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='56,0,true','양쪽의 회천과 되치기, 3타와 128타, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'neji',[5,6,8,10,11,12,13,14,15,16,17,18,20,23,26,30,35],(mark,labels)=>{
    if(mark===16)L.assert(labels[0].includes('3연타')&&labels[1].includes('128연타'),'세 번과 백스물여덟 번');
  });
};
