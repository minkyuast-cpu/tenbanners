// 여진과 채널링은 중단 조건이 다르다. 실제 전투가 내보낸 연쇄의 두 끝과 젖은 적에서 아군에게 샌 갈래를 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'storm'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let runs=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','move','fall','long','wet','single','flee','batch']){
        const id=D.wiUlt('storm',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('fly',D.WI.storm,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        if(mode==='long')for(const x of [8,9])m.add(D.enemySpec('goblin',50,{x,y:3}));
        const foes=m.live('enemy'),ally=m.live('ally')[1],target=foes[0];
        if(mode==='wet'){m.moveTo(ally,5,4);target.st.wet={t:5};}
        if(mode==='single')foes.slice(1).forEach(o=>{m.unplace(o);o.dead=true;});
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:27,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:right?39:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const a=v.skSeq[q].cell,p=v.skfx.find(o=>o.a===a);
        check(p&&a.big===big&&!a.beats.length&&D.SKFX[id].motion,'비구름');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===on,'그림 '+m.t);
        }
        const render=()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        draw(render,true);
        let n=0,hits=0,links=[];
        const delay=mode==='batch'?1.02:0;
        for(let i=1;i<=66;i++){
          if(i===7){
            if(mode==='cancel')u.dead=true;
            if(mode==='fall')target.dead=true;
            if(mode==='move')m.moveTo(u,1,3);
            if(mode==='flee'){
              m.moveTo(target,9,1);v.vu[target.id].x=9;v.vu[target.id].y=1;
            }
          }
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          n+=ev.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse')).length;
          hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.id===target.id&&e.v>0).length;
          const cut=ev.some(e=>e.qid===q&&e.t==='seqEnd'&&e.cancel);
          if(cut)check(a.cut&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length&&a.end==null,'중단 뒤');
          check(a.beats.length===n&&a.beats.filter(b=>b.hit&&b.hit.id===target.id).length===hits,'첫 표적 '+n);
          links.push(...ev.filter(e=>e.t==='chain'&&e.id===u.id).map(e=>[e.a,e.b,m.byId[e.b].side===u.side]));
          const seen=a.beats.flatMap(b=>b.links.map(l=>[l.from.id,l.to.id,l.wet]));
          check(JSON.stringify(links)===JSON.stringify(seen),'연쇄 순서 '+n);
          if(a.end==null)check(!seen.length,'마지막 타 전');
          if(i===1||ev.some(e=>e.qid===q))draw(render,!a.cut);
          if(ev.some(e=>e.qid===q&&e.last)){
            check(a.end===v.gclk,'마지막 타');
            const b=a.beats[n-1];
            if(mode==='flee')check(b.hit.x===152&&b.hit.y===24,'옮겨 간 적');
            if(mode==='wet')check(b.links.some(l=>l.wet&&l.from.id===target.id&&l.to.id===ally.id),'아군에게 샌 번개');
            if(big&&mode==='full'){
              const scene=v.scenes[0];draw(()=>scene.motion(g,scene,.5,v),true);
            }
          }
        }
        const cancel=mode==='cancel'||mode==='fall'||big&&mode==='move';
        check(a.cut===cancel&&n===(cancel?1:big?8:3)&&hits===n,'타격 수 '+n+' '+hits);
        const jumps=cancel||mode==='single'||mode==='flee'?0:mode==='long'&&big?6:4;
        check(links.length===jumps+(mode==='wet'?1:0),'연쇄 수 '+links.length);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.includes(p),'마무리');
        runs++;
      }
    return [runs,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='52,0,true','여진, 채널링, 연쇄, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'storm',[5,8,11,16,18,21,24,27],(mark,labels)=>{
    if(mark===24)L.assert(labels[0].includes('5명 · 최대 3타')&&labels[1].includes('5명 · 최대 8타'),'세 번과 여덟 번');
  });
};
