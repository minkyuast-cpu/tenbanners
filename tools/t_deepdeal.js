// 카드의 추적과 물기둥의 이동 중단. 판정 수, 빈 칸, 같은 틱에 온 여러 타격을 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'gambit'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const id of ['gambit','namora'])for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','cancel','batch','move','calm','auto','lite']){
        const w=D.WI[id],cards=id==='gambit',base=D.wiUlt(id,big),key=mode==='inherit'?D.ascUltSk(base):base;
        const s=D.skillSample(w.cls,w,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy');
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:82,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].deal,fx=v.skfx.find(p=>p.a===a);
        check(a.big===big&&a.cast&&D.SKFX[base].motion&&fx&&!a.steps.length,'첫 동작');
        function paint(show){
          g.clearRect(0,0,192,144);D.skfx.KINDS[fx.k].draw(g,fx,0,v.time,v);
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'붓 복구');
          check(show===g.getImageData(0,0,192,144).data.some(v=>v),'표시 '+m.t);
        }
        paint(true);
        let count=0,pending=[],moved=false;
        for(let j=1;j<=80;j++){
          if(j===1&&mode==='cancel'){
            if(cards)u.dead=true;else m.moveTo(u,u.x-1,u.y);
          }
          if(mode==='move'&&count&&!moved){
            moved=true;
            foes.forEach((o,i)=>{m.moveTo(o,1+i,1);v.vu[o.id].x=o.x;v.vu[o.id].y=o.y;});
          }
          m.t=j/20;m.seqTick(.05);pending.push(...m.drain());
          if(mode==='batch'&&j%5)continue;
          const events=pending;pending=[];
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(v.gdt);
          const beats=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          count+=beats.length;
          check(a.steps.length===count,'박자 '+count);
          if(beats.length){
            const hits=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).map(e=>e.id);
            const seen=a.steps.slice(-beats.length).flatMap(b=>b.hits.map(h=>h.id));
            check(hits.join()===seen.join(),'적중한 사람 '+hits+' '+seen);
            if(moved){
              if(cards&&big)check(seen.join()===a.lock.join()&&a.steps[count-1].hits.every(h=>h.y===25),'추적');
              if(!cards)check(!seen.length,'빈 물길');
            }
          }
          // 마지막 타격 전에 모두 걸어 나가면 기본기는 사라진다. 각성은 추적하는 카드나 물살이 남는다.
          if(j===1||beats.length){
            const leftEmpty=moved&&!big&&count===(cards?5:3);
            if(leftEmpty)check(!a.signs.length&&!a.steps[count-1].hits.length,'빈칸에 표식');
            paint(mode!=='cancel'&&!leftEmpty);
          }
        }
        check(count===(mode==='cancel'?0:cards?big?11:5:big?6:3),'판정 수 '+count);
        if(mode==='full')check(a.signs.length>0&&a.signs.every(s=>s.mark),'표식과 젖음');
        check(a.cut===(mode==='cancel')&&!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(f=>f.a===a),'마무리');
        n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='64,0,true','카드와 물기둥의 적중, 추적, 중단과 저장 '+result);
  const replay=require('./skill-replay');
  await replay(page,shot,L,'gambit',[6,10,15,23,29],(mark,labels)=>{
    if(mark===29)L.assert(labels[0].includes('5타')&&labels[1].includes('11타'),'다섯 번과 열한 번 '+labels);
  });
  await L.closeAll(page);
  await replay(page,shot,L,'namora',[8,15,20,24,29],(mark,labels)=>{
    if(mark===29)L.assert(labels[0].includes('3타')&&labels[1].includes('6타'),'세 번과 여섯 번 '+labels);
  });
};
