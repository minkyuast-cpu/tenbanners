// 같은 사격에 붙은 엄호 피해와 한 겹에 여러 번 맞는 돌창. 남은 표식과 밀린 칸은 실제 사건을 따른다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'arc',hero:'riza'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const before={V:{sim:{sq:[{id:1,tgt:{id:'left'}},{id:2,tgt:{id:'right'}}]}},qid:1};
    if(D.ultMotion.castTarget(before)!=='left')throw Error('다른 시전의 조준');
    before.V.sim.sq.shift();
    if(D.ultMotion.castTarget(before)!=null)throw Error('이미 끝난 시전의 조준');
    let runs=0;
    for(const id of ['riza','edward'])for(const big of [false,true])for(const right of [false,true]){
      const shot=id==='riza',w=D.WI[id],base=D.wiUlt(id,big);
      for(const mode of ['full','inherit','lite','auto','calm','cancel','batch','move',shot?'support':'empty']){
        const key=mode==='inherit'?D.ascUltSk(base):base;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample(w.cls,w,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(mode==='support')m.moveTo(m.live('ally')[1],6,3);
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:56,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const a=v.skSeq[q].motionState,p=v.skfx.find(o=>o.a===a);
        check(a.big===big&&p&&D.SKFX[base].motion,'첫 동작');
        const draw=(on,scene)=>{
          g.clearRect(0,0,v.W,v.H);
          if(scene)scene.motion(g,scene,.4,v);else D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===on,'그림 '+m.t);
        };
        draw(true);
        if(mode==='cancel')u.dead=true;
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='move'){m.moveTo(foes[0],8,3);Object.assign(v.vu[foes[0].id],{x:8,y:3});}
        const hits=[],dest={},gift=[],loss={};
        for(let i=1;i<=70;i++){
          const dt=i===1&&mode==='batch'?1.6:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          for(const e of ev){
            if(e.t==='hit'&&e.by===u.id&&e.type!=='reflect'&&e.v>0)hits.push(e.id);
            if(e.t==='knock')dest[e.id]=[16*e.x+8,16*e.y+14];
            if(e.t==='gauge'&&e.by===u.id){
              if(e.v>0)gift.push(e.id);
              if(e.v<0)loss[e.id]=-e.v;
            }
          }
          if(i===1&&mode==='cancel'){
            check(a.cut&&a.end==null&&!v.ultDim&&!v.scenes.length&&!v.vu[u.id].cast,'중단');draw(false);
          }
          if(!ev.some(e=>e.qid===q&&e.last))continue;
          check(a.end===v.gclk,'마지막 박자');draw(true);
          if(shot){
            check(a.hits===hits.length&&a.hits===(mode==='support'?2:1),'실제 탄착 '+hits);
            check(a.target===foes[0].id&&a.tx===16*foes[0].x+8&&a.ty===16*foes[0].y+8,'대상 위치');
            check(!!a.mark===big,'표식');
            if(big&&mode==='full'){
              const scene=v.scenes[0];draw(true,scene);
              delete foes[0].st.mark;draw(false,scene);
            }
          }else{
            check(a.waves.length===(big?10:6)&&a.waves.at(-1).layer===(big?3:2),'돌창과 돌손');
            check(a.waves.flatMap(b=>b.hits.map(h=>h.id)).join()===hits.join(),'명중 명단');
            check(JSON.stringify(a.to)===JSON.stringify(dest)&&JSON.stringify(a.loss)===JSON.stringify(loss),'밀침과 게이지');
            check(a.gifts.join()===gift.join()&&gift.length===(big?2:0),'아군에게 전달');
            if(mode==='full')check(hits.length===(big?50:30)&&Object.keys(dest).length===5,'다섯 적');
            if(mode==='empty')check(!hits.length&&!Object.keys(dest).length,'빈 땅');
          }
        }
        check((a.end==null)===(mode==='cancel')&&!v.skSeq[q]&&!v.scenes.length&&!v.skfx.includes(p),'마무리');
        runs++;
      }
    }
    return [runs,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='72,0,true','탄착과 돌창, 계승, 중단, 양쪽과 저장 '+report);
  const replay=require('./skill-replay');
  await replay(page,shot,L,'riza',[6,9,13,17],(t,l)=>{
    if(t===13)L.assert(l[0]==='1명 명중'&&l[1].includes('1명 표식'),'엄호와 표식');
  });
  await L.closeAll(page);
  await replay(page,shot,L,'edward',[9,13,17,22],(t,l)=>{
    if(t===22)L.assert(l[0].includes('6타씩')&&l[1].includes('10타씩')&&l.every(x=>x.includes('4명 2칸 밀침')),'돌주먹과 밀린 칸');
  });
};
