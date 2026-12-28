// 첫 울림과 두 번째 울림 사이에 들어온 적, 더 센 공격 강화와 깨진 보호막도 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'inf',hero:'boromir'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','lite','auto','calm','cancel','strong','blocked','clean','batch','range','move','gone','broken','far'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('boromir',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('inf',D.WI.boromir,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,m.t,msg].join(' '));};
      const friends=m.live('ally'),ally=friends.find(z=>z!==u),foes=m.live('enemy'),foe=foes[0];
      if(mode==='strong')ally.buffs.atk={p:90,t:12};
      if(mode==='blocked')for(const o of friends)o.buffs.atk={p:90,t:12};
      if(mode!=='clean')ally.st.slow={t:5};
      if(mode==='range')m.moveTo(foe,9,4);
      if(mode==='move')m.moveTo(foe,9,5);
      if(right){m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');u.face=-1;}
      v.setScene(m,{rows:s.rows,theme:'grass',seed:26,pois:[],decor:[]});
      v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:right?-24:0,y:0};
      v.sfx=()=>{};v.onScreen=(x,y)=>mode!=='far'||x!==u.x||y!==u.y;
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const a=v.skSeq[q].horn,fx=v.skfx.filter(f=>f.a===a);
      check(a.big===big&&a.s===(right?-1:1)&&fx.length===(mode==='far'?1:2)&&D.SKFX[id].motion,'뿔나팔');
      const atk=[],shd=[],clean=[],called=[];
      function compare(events){
        for(const e of events){
          if(e.t==='buff'&&e.s==='atk')atk.push(e.id);
          if(e.t==='buff'&&e.s==='shd')shd.push(e.id);
          if(e.t==='cleanse')clean.push(e.id);
          if(e.t==='taunt'&&e.sk&&!e.g)called.push(...e.ids);
        }
        check(a.atk.map(h=>h.id).join()===atk.join()&&a.shd.map(h=>h.id).join()===shd.join(),'공격과 보호막');
        check(a.clean.join()===clean.join()&&called.join()===a.foes.join(),'해제와 도발');
        check(a.atk.every(h=>h.buff===m.byId[h.id].buffs.atk&&h.buff.p===(big?35:25)),'공격 강화');
        check(a.shd.every(h=>h.buff===m.byId[h.id].buffs.shd&&h.buff.p>0),'보호막');
        if(mode==='strong')check(!atk.includes(ally.id),'기존 강화 유지');
      }
      function draw(layer){
        g.clearRect(0,0,v.W,v.H);
        for(const f of fx)if(layer==null||layer===f.L)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        return g.getImageData(0,0,v.W,v.H).data.some(x=>x);
      }
      compare(start);
      const received=mode==='blocked'?0:mode==='strong'?2:3;
      check(a.n===1&&!a.last&&draw(),'첫 울림');
      check(shd.length===(big?3:0)&&atk.length===(big?0:received)&&a.blue===big,'첫 강화');
      check(clean.length===(big&&mode!=='clean'?1:0)&&!!called.length===big,'첫 해제와 도발');
      if(mode==='blocked'&&!big)check(!draw(0),'약한 공격 강화는 깃발 없음');
      if(mode==='move')m.moveTo(foe,6,4);
      if(mode==='cancel')u.dead=true;
      const end=big?.42:.24;
      for(let i=1;i<=140;i++){
        m.t=i*.02;v.time=m.t;m.seqTick(.02);
        if(mode==='batch'&&i<30)continue;
        const events=m.drain();v.skClock();v.handle(events);v.skFrame(v.gdt);
        if(!events.length)continue;
        compare(events);
        if(a.cut){check(!draw()&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단');continue;}
        check(a.n===2&&a.last&&a.blue!==big&&draw(),'두 번째 울림');
        check(mode==='batch'||Math.abs(m.t-end)<.001,'두 번째 강화 시각');
        check(shd.length===3&&atk.length===received&&!ally.st.slow&&clean.length===(mode==='clean'?0:1),'두 박자');
        check(called.includes(foe.id)===(mode==='range'?big:mode==='move'?!big:true),'도발 범위와 이동');
        check(called.every(id=>m.byId[id].hate===u.id),'실제 표적');
        if(mode==='gone'){
          for(const o of foes)o.hate=null;
          for(const o of friends)o.dead=true;
          check(!draw(0),'쓰러진 아군');
        }
        if(mode==='broken'){
          for(const o of friends)o.buffs.shd.p=0;
          check(draw(0),'공격 깃발 유지');
          for(const o of friends)o.buffs.atk={p:90,t:10};
          check(!draw(0),'교체한 강화');
        }
        if(big&&['full','broken','blocked'].includes(mode)){
          const p=v.scenes[0];g.clearRect(0,0,v.W,v.H);p.motion(g,p,.5,v);
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===(mode==='full'),'마지막 깃발');
        }
      }
      check(a.cut===(mode==='cancel')&&a.n===(a.cut?1:2),'순서');
      check(!v.skSeq[q]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운');
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='60,0,true','두 가지 순서, 강화, 해제, 도발, 계승과 중단 '+report);
  await require('./skill-replay')(page,shot,L,'boromir',[5,6,7,8,10,13,16],(mark,labels)=>{
    if(mark===5)L.assert(labels[0].includes('3명 공격 강화')&&labels[1].includes('3명 보호막'),'첫 강화 '+labels);
    if(mark===10)L.assert(labels.every(t=>t.includes('3명 보호막')),'보호막 '+labels);
  });
};
