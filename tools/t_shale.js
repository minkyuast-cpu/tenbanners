// 느린 여진을 시전한 뒤 이동해도 첫 칸에 돌이 솟고 마지막 타격 이후에만 원거리 공격을 되돌린다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mag',hero:'yoda'});await L.closeAll(page);
  const data=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true});let cases=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','cancel','move','replace','end','dead','reset','expire','close','hide','behind','recast']){
        const id=D.wiUlt('yoda',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('mag',D.WI.yoda,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const f=m.live('enemy')[0];
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');const ev=m.drain();v.handle(ev);
        const c=v.skLast[u.id],a=c.shale,w=v.vu[u.id],steps=v.skfx.filter(p=>p.a===a);
        check(a.big===big&&a.beats.length===0&&steps.length===2&&!M.worn(v,w),'준비');
        function paint(draw){
          g.clearRect(0,0,176,144);draw();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 상태');
          return g.getImageData(0,0,176,144).data.some(x=>x);
        }
        const cast=()=>paint(()=>steps.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        check(cast()&&M.visibleCaster(v,a)===w,'시전 그림');
        if(mode==='hide'){
          u.veil=1;check(!cast(),'은신 중에는 여진도 숨긴다');u.veil=0;
          w.gone=true;check(!cast(),'떠난 병사');w.gone=false;
          m.result='win';check(!cast(),'종료된 전투');m.result=null;
          check(cast(),'같은 상태로 돌아왔을 때');
        }
        const times=M.beatTimes(c.S),touched=[];
        for(let i=1;i<=32;i++){
          if(i===1&&mode==='cancel')u.dead=true;
          if(i===3&&mode==='move'){
            m.moveTo(u,2,1);w.x=w.tx=2;w.y=w.ty=1;
            check(a.x!==w.x*16+8,'여진을 남기고 이동');
          }
          const dt=i===1&&mode==='batch'?1.3:.04;
          m.t+=dt;m.seqTick(dt);const e=m.drain();
          v.time=m.t;v.skClock();v.handle(e);v.skFrame(dt);
          for(const h of e){
            if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type!=='reflect')touched.push(h.id);
          }
          check(a.beats.reduce((n,b)=>n+b.targets.length,0)===touched.length,'맞은 대상');
          check(!!M.worn(v,w)===!!u._wDf,'실제 반사 상태');
          if(e.some(h=>h.t==='beat'||h.t==='ultPulse'))check(cast(),'박자 그림');
        }
        if(mode==='cancel'){
          check(a.cut&&!cast()&&!w.attire&&!v.scenes.length&&!v.ultDim&&!w.cast,'취소');cases++;continue;
        }
        check(times.length===(big?3:1)&&a.beats.length===times.length&&a.guard===u._wDf,'박자와 부여');
        a.beats.forEach((h,i)=>check(h.at>=times[i]-1e-5&&h.at-times[i]<(mode==='batch'?1.31:.041),'시각'));
        check(a.guard.p===(big?.7:.5)&&Math.abs(a.guard.t-a.end-(big?8:6))<1e-6,'반사 시간과 비율');
        const wear=(pose='idle')=>paint(()=>{
          const r=M.worn(v,w);
          if(r)for(const front of [false,true])M.dress(g,r,w,v,85,70,front,'',pose,1,1);
        });
        check(wear(),'손등의 돌');
        u.gauge=100;m.attack(u,f);v.handle(m.drain());
        check(w.lunge,'평타');w.lunge.t=.5;check(wear('atk'),'평타 그림');
        const close=mode==='close',dx=(mode==='behind'?-u.face:u.face)*(close?1:3);
        m.moveTo(f,u.x+dx,u.y);v.vu[f.id]=v.mkVu(f,true);
        u.hp=u.mhp=50000;f.hp=f.mhp=50000;
        m.hurt(u,100,f,{type:'magic'});const hits=m.drain(),turn=hits.find(e=>e.t==='wiDeflect');
        check(close?!turn:turn&&turn.tid===f.id&&turn.id===u.id,'반사 대상');
        if(turn){
          check(D.shale.rebound(v,turn)&&a.back.dx*dx>0&&wear('hit'),'돌아선 방향');
          check(hits.some(h=>h.t==='hit'&&h.id===f.id&&h.v===(big?70:50)),'반사량');
        }
        if(mode==='hide'){u.veil=1;check(!wear(),'은신');u.veil=0;check(wear(),'다시 출현');}
        if(mode==='expire')m.t=a.guard.t;
        else if(mode==='end')m.result='win';
        else if(mode==='dead')u.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='replace')u._wDf={...u._wDf};
        else if(mode==='recast'){
          const next=D.wiUlt('yoda',!big);
          u.gauge=u.uc=100;u.cd={};u.busy=0;u.ult=next;
          check(m.cast(u,next,null,true),'다시 시전');v.handle(m.drain());
          check(wear()&&w.attire.a===a,'새 반사가 오기 전');
          m.t+=1.4;m.seqTick(1.4);v.time=m.t;v.skClock();v.handle(m.drain());
          check(wear()&&w.attire.a!==a&&w.attire.a.big!==big,'새 장비');cases++;continue;
        }else u._wDf=null;
        check(!wear()&&!w.attire&&(!turn||!D.shale.rebound(v,turn)),'해제');cases++;
      }
    return [cases,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(data[0]===68&&!data[1]&&data[2],'여진, 반사 방향, 계승, 양쪽, 저장 '+data);
};
