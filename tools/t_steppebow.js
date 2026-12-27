// 시연에는 적이 다섯뿐이다. 여섯 번째 적과 첫 화살이 날아간 뒤 옮긴 자리까지 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'arc',hero:'genghis'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','cancel','immune','strong','lite','calm','auto','fast','six','move']){
        const base=D.wiUlt('genghis',big),key=mode==='inherit'?D.ascUltSk(base):base;
        const s=D.skillSample('arc',D.WI.genghis,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        if(mode==='six'){
          const foe=D.enemySpec('goblin',50,{x:8,y:3});foe.hp=foe.mhp*=8;m.add(foe);
        }
        const enemies=m.live('enemy'),limit=big?enemies.length:4;
        if(mode==='immune')enemies.forEach(e=>{e.fx=Object.assign({},e.fx,{immune:{slow:true}});});
        if(mode==='strong')u.buffs.quick={p:75,t:13};
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-o.x-1;m.place(o);});
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),ev=start.find(e=>e.t==='skill'&&e.sk===key),q=ev.qid;
        v.handle(start);const a=v.skSeq[q].steppe;
        check(a.big===big&&!a.fin&&!a.waves.length&&a.sign===(right?-1:1)&&D.SKFX[base].motion,'발동 전');
        check(a.plan.length===(big?8:3)&&a.tiles.length===limit&&a.plan.at(-1)===ev.dur,'화살 수와 시각');
        function draw(){
          g.clearRect(0,0,v.W,v.H);let n=0;
          for(const p of v.skfx)if(p.a===a){
            D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);n++;
          }
          check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'중단 뒤 그림');
        }
        draw();
        let beats=0,hits=0,moved;
        const dt=mode==='fast'?.25:.05;
        for(let i=1;i<=Math.ceil(3.1/dt);i++){
          if(mode==='cancel'&&i===7)u.dead=true;
          if(mode==='move'&&i===7){
            moved=a.waves[0].hits[0].id;
            const x=right?7:3;
            m.moveTo(m.byId[moved],x,6);Object.assign(v.vu[moved],{x,y:6,tx:x,ty:6});
          }
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          const taps=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          beats+=taps.length;hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
          check(a.waves.length===beats&&a.waves.reduce((n,w)=>n+w.hits.length,0)===hits,'판정 수 '+i);
          for(let j=0;j<taps.length;j++){
            const index=beats-taps.length+j,t=taps[j],wave=a.waves[index];
            check(wave.at===v.gclk&&a.plan[index]===(t.last?ev.dur:t.at),'타격 시각');
            check(wave.hits.map(h=>h.id).join()===t.ids.join(),'맞은 적');
            if(big)check(a.lock.join()===t.ids.join(),'첫 대상 유지');
            if(moved){
              const h=wave.hits.find(h=>h.id===moved);
              check(big?h&&h.y===6*16+8:!h,'이동한 적 추적');
            }
          }
          check(a.cut===(mode==='cancel'&&i>=7),'중단');
          if(a.cut)check(!a.fin&&!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세');
          if(!a.fin)check(!a.quick&&!a.slow.length,'일찍 켜진 상태');
          if(taps.length||i===1||i===7||i===19||i===29||i===39){
            if(m.t<ev.dur+.49)draw();
          }
        }
        check(beats===(a.cut?1:a.plan.length),'연타 수');
        if(!a.cut){
          const final=limit-(!big&&moved?1:0);
          check(a.fin&&hits===limit+final*(beats-1),'피해 횟수');
          check(a.slow.length===(mode==='immune'?0:final)&&a.slow.every(o=>o.b===m.byId[o.id].st.slow),'둔화');
          check(mode==='strong'?!a.quick:a.quick===u.buffs.quick&&a.quick.p===(big?40:30),'가속');
        }
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='44,0,true','여섯 적과 이동, 둔화와 가속, 중단, 계승과 저장 '+result);
  await page.evaluate(()=>{DS.skillPair('genghis');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,6,8,12,15,17,19,22,25]){
    const info=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(info.fit,'화면 너비 '+mark);
    if(mark===22)L.assert(info.labels[0].includes('4명 · 3타씩 · 4명 둔화')&&info.labels[1].includes('5명 · 8타씩 · 5명 둔화'),'세 차례와 여덟 차례');
    await shot('steppe-'+mark);
  }
};
