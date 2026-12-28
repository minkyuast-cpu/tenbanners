// 같은 프레임에 여러 타가 와도 맞은 자리마다만 금속을 그린다. 갑옷 조각은 실제 약화가 남아 있을 때만 붙는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mag',hero:'magneto'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','still','cancel','cut','flee','empty','batch','expire','dead','cleanse','reset']){
        const id=D.wiUlt('magneto',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mag',D.WI.magneto,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.forge,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===2&&D.SKFX[id].motion&&a.hand===(right?-1:1),'자기장과 철교');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),on)).join();
        }
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,0));
        const first=render(true),hits=[],torn=[],delay=mode==='batch'?1.4:0;
        for(let i=1;i<=68;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===15)u.dead=true;
          if(mode==='flee'&&i===14)m.moveTo(foes[0],0,0);
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')hits.at(-1).push(e.id);
            if(e.t==='buff'&&e.s==='def'&&e.p<0)torn.push(e.id);
          }
          if(i===1&&v.calmN)check(render(true)===first,'움직임 줄이기');
          if(!events.length)continue;
          check(JSON.stringify(hits)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'피해 '+i);
          if(a.cut)check(!a.end&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
          if(a.cut||a.end)render(!a.cut);
          if(events.some(e=>e.qid===q&&e.last)){
            check(a.end.at===v.gclk&&a.end===a.taps.at(-1),'마지막 박자');
            if(big&&mode==='full'){
              const p=v.scenes[0];
              check(draw(()=>p.motion(g,p,.28,v),true)!==draw(()=>p.motion(g,p,.64,v),true),'쇠못의 두 번 튕김');
            }
          }
        }
        const cut=mode==='cancel'||mode==='cut';
        check(cut===a.cut&&(cut||hits.length===(big?12:6)),'연타 '+hits.length);
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        render(false);
        check((!torn.length)===(cut||mode==='empty'),'방어 약화 유무');
        if(mode==='flee')check(!torn.includes(foes[0].id),'범위 밖');
        for(const foe of foes){
          const w=v.vu[foe.id],plate=()=>M.worn(v,w,'splinter');
          check(!!plate()===torn.includes(foe.id),'떠 있는 갑옷');
          if(!plate())continue;
          const r=plate();
          check(r.a===a&&foe.buffs.def.p===(big?-30:-25)&&foe.buffs.def.t===(big?10:8),'방어 약화 시간');
          const wear=t=>draw(()=>{w.hit={t};M.dress(g,r,w,v,88,72,true,'','',0,1);},true);
          check((wear(0)===wear(.5))===v.calmN,'벌어지는 이음매');
          foe.veil=true;check(!plate(),'은신');foe.veil=false;check(plate()===r,'은신 해제');
          if(mode==='reset')continue;
          if(mode==='cleanse')delete foe.buffs.def;
          else if(mode==='dead')foe.dead=true;
          else if(mode==='expire')foe.buffs.def.t=0;
          else foe.buffs.def={...foe.buffs.def};
          check(!plate(),'교체와 만료');
        }
        if(mode==='reset'){
          v.skReset();check(foes.every(o=>!M.worn(v,v.vu[o.id],'splinter')),'새 장면');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='56,0,true','볼트와 철교, 중단과 갑옷, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'magneto',[5,10,14,19,22,27,34],(mark,labels)=>{
    if(mark===34)L.assert(labels[0].includes('6타씩')&&labels[1].includes('12타씩')&&labels.every(t=>t.includes('2칸 밀침')),'철교가 갈라진 뒤');
  });
};
