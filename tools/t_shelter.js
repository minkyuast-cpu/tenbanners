// 첫 박자에 풀린 상태와 걸린 두 가호, 실제로 받은 회복량을 따로 센다. 막아 낸 보호막만 접힌다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'heiter'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','cancel','far','stronger','clear','swap','lost','well','expire','newShield']){
        const id=D.wiUlt('heiter',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mon',D.WI.heiter,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const friends=m.live('ally'),foes=m.live('enemy'),z=friends[1],f=friends[2];
        if(mode==='far')m.moveTo(z,1,1);
        if(mode==='stronger')u.buffs.def={p:90,t:20};
        if(mode==='well')friends.forEach(o=>o.hp=o.mhp);
        else z.st.poison={p:1,t:4};
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[z.id],wear=o=>M.worn(v,v.vu[o.id],'shelter');
        const other=w.borrowed={epoch:v.wearEpoch,keep:()=>true};
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const a=v.skSeq[q].shelter,pieces=v.skfx.filter(p=>p.a===a);
        check(a.big===big&&a.pulses.length===1&&D.SKFX[id].motion&&pieces.length===2,'시작');
        check(a.pulses[0].clean.join()===(mode==='well'?'':z.id)&&!z.st.poison,'해제');
        check(!foes.some(wear)&&friends.every(o=>!!wear(o)===(o!==u||big||mode!=='stronger')),'받은 사람');
        check(!!a.gifts[z.id].shd===big&&z.buffs.def.t===(big?14:12)&&z.buffs.def.p===(big?30:20),'방어');
        check(!big||a.gifts[z.id].shd===z.buffs.shd&&z.buffs.shd.t===12,'보호막');
        function paint(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===on,'그림 '+m.t);
        }
        function render(){
          for(const p of pieces)paint(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),
            !a.cut&&(p.k==='votiveCup'||a.pulses.at(-1).heal.length>0||a.pulses.at(-1).clean.length>0));
        }
        const pulses=[];
        function read(events){
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))pulses.push([]);
            if(e.t==='heal'&&e.v>0&&!e.drain)pulses.at(-1).push([e.id,e.v]);
          }
          check(JSON.stringify(pulses)===JSON.stringify(a.pulses.map(b=>b.heal.map(h=>[h.id,h.hp]))),'회복한 사람과 양');
        }
        read(start);render();
        const dt=mode==='batch'?.72:.05;
        for(let i=1;i<=(mode==='batch'?17:60);i++){
          if(i===3&&mode==='cancel')u.dead=true;
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          read(events);
          if(events.some(e=>e.qid===q))render();
          if(a.cut)check(a.end==null&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length&&!wear(u),'중단');
          if(events.some(e=>e.qid===q&&e.last)){
            check(a.end===v.gclk,'마지막 회복');
            if(big&&mode==='full'){
              const p=v.scenes[0];paint(()=>p.motion(g,p,.4,v),true);
              friends.forEach(o=>o.veil=true);paint(()=>p.motion(g,p,.4,v),false);
              friends.forEach(o=>o.veil=false);
            }
          }
        }
        check(a.cut===(mode==='cancel')&&pulses.length===(a.cut?1:big?3:2),'기도 횟수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        function gear(){
          const r=wear(z);check(r&&r.a===a,'남은 가호');
          paint(()=>{for(const front of [false,true])M.dress(g,r,w,v,88,80,front,null,'',0,2);},true);
          return cv.toDataURL();
        }
        const rest=gear();
        if(big){
          m.hurt(z,4,null);const ev=m.drain();v.handle(ev);
          check(ev.some(e=>e.t==='shd'&&!e.end)&&w.shelter.block===v.gclk&&!v.vu[f.id].shelter.block,'가로막기');
          check((gear()===rest)===v.calmN,'막은 순간에만 접기');
          v.gclk+=.42;check(gear()===rest,'다시 펴기');
          if(mode==='newShield')z.buffs.shd={...z.buffs.shd};
          else m.hurt(z,z.buffs.shd.p,null);
          v.handle(m.drain());check(gear()!==rest,'보호막이 없어져도 남은 방어');
          delete f.buffs.def;check(wear(f),'방어가 먼저 끝나도 남은 보호막');
          f.buffs.shd.t=0;check(!wear(f),'보호막 시간');
        }
        check(M.worn(v,w,'borrowed')===other,'빌린 날개 유지');
        z.veil=true;check(!wear(z),'숨김');z.veil=false;
        if(mode==='swap')z.buffs.def={...z.buffs.def};
        else if(mode==='lost')z.dead=true;
        else if(mode==='clear')delete z.buffs.def;
        else if(mode==='expire')v.wearEpoch++;
        else z.buffs.def.t=0;
        check(!wear(z),'방어 끝');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='60,0,true','회복, 해제, 방어, 보호막, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'heiter',[5,6,8,10,12,15,17,18,20,23,26,30],(mark,labels)=>{
    if(mark===6)L.assert(labels[0].includes('3명 방어 강화')&&labels[1].includes('3명 보호막'),'첫 박자에 받은 가호');
    if(mark===18)L.assert(labels[0].includes('2명 회복 · 2회')&&labels[1].includes('2명 회복 · 3회'),'회복한 사람과 횟수');
  });
};
