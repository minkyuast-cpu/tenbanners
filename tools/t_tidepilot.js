// 같은 길이라도 뒤가 막히거나 강적이 서면 밀린 칸이 다르다. 공격 강화와 길의 골드는 따로 센다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'zhenghe'});await L.closeAll(page);
  const summary=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','miss','boss','open','gold','near','batch']){
        const id=D.wiUlt('zhenghe',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('mar',D.WI.zhenghe,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy'),friend=m.live('ally').find(o=>o!==u);
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='open')foes.slice(1).forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='gold'){m.moveTo(foes[0],1,1);m.moveTo(friend,u.x+1,u.y);}
        if(mode==='near')m.moveTo(friend,u.x,u.y-1);
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].pilot;
        check(a.big===big&&a.wind===(big?.79:.1)&&a.len===(big?112:96)&&!a.taps.length&&D.SKFX[id].motion,'첫 타격 전');
        if(mode==='miss')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        function draw(){
          let n=0;
          for(const p of v.skfx)if(p.a===a){
            n++;g.clearRect(0,0,v.W,v.H);
            D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
            check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
            check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,p.k+' '+m.t);
          }
          check(n===2,'두 겹');
        }
        draw();
        let shots=0,hits=0,flags=[],coins=0;
        const dt=mode==='batch'?.22:.05,cut=big?6:1;
        for(let i=1;i*dt<2.4;i++){
          if(mode==='cancel'&&i===cut)u.dead=true;
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          shots+=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse')).length;
          hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
          flags.push(...events.filter(e=>e.t==='buff'&&e.s==='atk'&&e.p>0).map(e=>e.id));
          coins+=events.filter(e=>e.t==='wiGold'&&e.id===u.id).reduce((n,e)=>n+e.n,0);
          check(a.taps.length===shots&&a.taps.reduce((n,b)=>n+b.hits.length,0)===hits,'타격 '+i);
          check(a.coins===coins&&a.flags.map(f=>f.id).join()===flags.join(),'골드와 공격 강화');
          if(events.some(e=>e.qid===q&&e.t==='beat')){
            check(a.end===v.gclk,'판정 시각');
            const targets=a.taps[shots-1].hits;
            for(const h of targets){
              const end=events.find(e=>e.t==='knock'&&e.id===h.id);
              check(!!h.to===!!end&&(!end||h.to.join()===[end.x*16+8,end.y*16+8].join()),'밀린 칸');
              if(mode==='boss')check(!h.to,'밀리지 않는 적');
              if(mode==='open')check(h.to[0]-h.x===(big?48:32),'빈 길');
            }
            if(mode==='full')check(targets.map(h=>(h.to[0]-h.x)/16).join()==='0,0,0,0,1','막힌 길');
          }
          if(a.end==null)check(!flags.length&&!coins&&!a.taps.some(b=>b.hits.some(h=>h.to)),'끝나기 전');
          check(a.cut===(mode==='cancel'&&i>=cut),'중단');
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤 자세');
          if(i===1||i===cut||a.end!=null&&m.t-a.end<.35)draw();
        }
        const n=mode==='miss'?0:mode==='open'?1:mode==='gold'?4:5;
        check(shots===(a.cut?big?2:0:big?4:1)&&hits===n*shots,'타격 수 '+shots+' '+hits);
        check(coins===(mode==='gold'?1:0)&&flags.length===(a.cut?0:mode==='gold'||mode==='near'?2:1),'강화와 골드 수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(summary.join()==='48,0,true','비와 물살, 밀림, 골드, 강화, 계승, 중단과 저장 '+summary);
  await page.evaluate(()=>{DS.skillPair('zhenghe');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,6,8,10,12,13,14,16,19]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===16)L.assert(q.labels[0].includes('5명 명중')&&q.labels[1].includes('4타씩')&&q.labels.every(x=>x.includes('1칸 밀침')),'기본과 각성');
    await shot('pilot-'+mark);
  }
};
