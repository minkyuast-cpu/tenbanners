// 한 번의 판정 이전에는 솥도 땅도 깨지지 않는다. 맞은 칸과 실제로 밀린 칸을 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'xiangyu'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;const logs={};
    for(const big of [false,true])for(const right of [false,true])
      for(const inherit of [false,true])for(const mode of ['full','cancel','miss','calm','auto','lite','empty','resist','replace','edge']){
        const base=D.wiUlt('xiangyu',big),key=inherit?D.ascUltSk(base):base;
        const s=D.skillSample('pike',D.WI.xiangyu,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy');
        foes.forEach(o=>{
          o.gauge=mode==='empty'?0:50;
          if(mode==='resist')o.role='boss';
        });
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        if(mode==='edge')v.cam.y=u.y*16-6;
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const c=v.skSeq[q],a=c.mountain;
        check(a.big===big&&a.wind===(big?.91:.36)&&!a.hits.length&&!a.mark&&D.SKFX[base].motion,'발동 전');
        check(a.face===u.face&&!!c.windup===!v.calmN&&v.skfx.filter(f=>f.a===a).length===2,'방향과 도약');
        if(mode==='replace'){
          // 다음 시전이 시작된 뒤에 이전 중단 신호가 도착한 경우.
          const next=start.find(e=>e.t==='skill'&&e.sk===key);
          v.handle([{...next,qid:q+100}]);
          const current=v.skSeq[q+100].mountain,dim=v.ultDim;
          v.handle([{t:'seqEnd',cancel:true,qid:q,id:u.id,sk:key}]);
          check(a.cut&&!current.cut&&a.cast!==current.cast&&v.vu[u.id].cast===current.cast&&v.vu[u.id].skp===v.skSeq[q+100].windup&&v.ultDim===dim,'다음 기술 보존');
          count++;continue;
        }
        function draw(stopped){
          for(const f of v.skfx)if(f.a===a){
            g.clearRect(0,0,v.W,v.H);
            D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
            check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
            const pixels=g.getImageData(0,0,v.W,v.H).data,visible=pixels.some(x=>x);
            const behind=f.k==='peakFault',ready=m.t>=a.wind*.5;
            if(stopped||a.cut)check(!visible,'종료와 중단 '+f.k+' '+m.t);
            else if(!behind||ready)check(visible,f.k+' '+m.t);
            if(big&&!behind&&!stopped&&!a.cut&&a.mark==null&&mode!=='edge'&&m.t<a.wind*.93){
              // 들어 올리는 내내 솥과 자루가 항우의 체력 막대와 얼굴을 가리지 않아야 한다.
              const center=g.getImageData(a.x-7,a.y-16,14,19).data;
              check(!center.some(x=>x),'솥 아래 시야 '+m.t);
            }
            if(!stopped&&!a.cut&&behind&&a.mark==null){
              // 창끝이 닿기 전에는 들어 올린 능선 아래로 금이 번지지 않는다.
              check(!pixels.slice((a.y+6)*v.W*4).some(x=>x),'판정 전 땅');
              if(ready&&mode!=='edge'){
                let l=v.W,r=0;
                for(let i=3;i<pixels.length;i+=4)if(pixels[i]>127){
                  const x=(i>>2)%v.W;l=Math.min(l,x);r=Math.max(r,x);
                }
                check(r-l>=(big?108:96),'산 너비 '+(r-l));
              }
            }
          }
        }
        let beats=0;const log=[];
        for(let i=1;i<=49;i++){
          if(mode==='cancel'&&i===1)u.dead=true;
          if(mode==='miss'&&i===1)foes.forEach((o,j)=>m.moveTo(o,j,0));
          m.t=i/20;m.seqTick(.05);const events=m.drain();
          for(const e of events)if(['beat','hit','knock','gauge','seqEnd'].includes(e.t))log.push([i,e.t,e.id,e.x,e.y,e.v,e.by]);
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(.05);
          const beat=events.find(e=>e.qid===q&&e.t==='beat');
          if(beat){
            beats++;check(a.mark===v.gclk,'판정 시각');
            const hits=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0);
            check(a.hits.map(h=>h.id).join()===hits.map(e=>e.id).join()&&hits.length===(mode==='miss'?0:5),'맞은 적');
            for(const h of a.hits){
              const end=events.find(e=>e.t==='knock'&&e.id===h.id);
              check(!!h.end===!!end&&(!end||h.end.join()===[end.x*16+8,end.y*16+8].join()),'밀린 칸');
              const cost=events.find(e=>e.t==='gauge'&&e.id===h.id&&e.by===a.id&&e.v<0);
              check(h.loss===(cost?-cost.v:0),'게이지 감소 '+h.loss);
              if(big&&mode==='resist')check(h.loss===15,'강적의 절반 저항');
              if(!big||mode==='empty')check(!h.loss,'없는 게이지는 표시하지 않는다');
            }
          }
          check((a.mark!=null)===!!beats&&a.cut===(mode==='cancel'),'중단과 판정');
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp,'중단 뒤 자세');
          if((big&&mode==='full'&&i<=16)||i===5||i===Math.ceil(a.wind*13)||beat||(a.mark!=null&&m.t-a.mark<.38))draw();
          if(i===5||beat||i===Math.ceil(a.wind*20)+5){
            for(const result of ['win','lose']){m.result=result;draw(true);}
            m.result=null;
          }
        }
        if(mode==='full')logs[key+right]=JSON.stringify(log);
        if(['auto','calm','lite','edge'].includes(mode))check(logs[key+right]===JSON.stringify(log),'판정 일치');
        check(beats===(mode==='cancel'?0:1)&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='80,0,true','솥과 균열, 밀림, 중단, 계승과 저장 '+result);
  await page.evaluate(()=>{DS.skillPair('xiangyu');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [6,8,10,12,13,14,16,19,24]){
    const fit=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return box.scrollWidth<=box.clientWidth+1;
    },mark-last);
    last=mark;L.assert(fit,'화면 너비 '+mark);
    await shot('peak-'+mark);
  }
};
