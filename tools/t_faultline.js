// 한 타에 실제로 밀린 거리, 남은 방어 감소, 주먹이 떨어진 자리와 중단을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'sakura'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','lost','batch','left','up','wall','one','boss','shield','blink','reset','replace','expire','veil','fallen']){
        const id=D.wiUlt('sakura',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('cle',D.WI.sakura,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),target=foes[0];
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='left')m.moveTo(u,5,4);
        if(mode==='up'){m.moveTo(foes[2],7,2);m.moveTo(u,4,5);}
        if(mode==='wall'||mode==='one')m.moveTo(foes[1],mode==='wall'?5:6,4);
        if(mode==='boss')target.role='boss';
        if(mode==='shield')target.buffs.shd={p:1e6,t:7};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],f=v.vu[target.id],hp=u.hp;
        m.drain();v.skClock();check(s.cast(),'첫 시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].faultline,steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.end==null&&steps.length===2&&D.SKFX[id].motion,'돌장갑과 바닥');
        check(e.dur===(big?.59:.11)&&hp>u.hp&&a.tid===target.id,'시작과 체력 소모');
        if(mode==='left')check(a.s===-1,'왼쪽');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          check(data.some(c=>c)===on,'그림 '+m.t);
        }
        const frame=()=>draw(()=>{
          for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },!a.cut);
        frame();check(!f.splinter,'방어 감소 전');
        if(mode==='blink'){m.moveTo(target,6,4);v.handle([{t:'blink',id:target.id,x:6,y:4}]);frame();}
        const x=target.x,y=target.y;
        let beats=0;
        for(let i=1;i<=56;i++){
          if(i===(big?6:2)){
            if(mode==='cancel')u.dead=true;
            if(mode==='lost')target.dead=true;
          }
          const dt=i===1&&mode==='batch'?.75:.05;
          m.t+=dt;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(a.cut&&events.length){
            check(a.end==null&&!v.ultDim&&!v.scenes.length&&!w.cast&&!f.splinter,'중단 뒤');
            frame();
          }
          if(!events.some(ev=>ev.qid===q&&ev.t==='beat'))continue;
          beats++;frame();
          const hits=events.filter(ev=>ev.t==='hit'&&ev.by===u.id&&ev.id===target.id&&ev.type!=='reflect'&&ev.v>0);
          const z=a.mark,dist=Math.abs(x-target.x)+Math.abs(y-target.y);
          check(a.end===v.gclk&&z&&z.id===target.id&&hits.length===(z.hit?1:0),'한 번 맞은 적');
          check(z.x===x*16+8&&z.y===y*16+13,'주먹 닿은 자리');
          check(z.armor===target.buffs.def&&f.traces&&M.worn(v,f,'splinter').a===a,'방어 감소');
          check(z.armor.p===(big?-40:-30)/(mode==='boss'?2:1)&&z.armor.t===(big?12:10),'방어 수치와 시간');
          check(dist===(z.move?z.move.n:0),'밀린 거리');
          if(dist)check(z.move.x===target.x*16+8&&z.move.y===target.y*16+13,'멈춘 자리');
          if(mode==='wall'||mode==='boss')check(!z.move,'밀리지 않는 적');
          if(mode==='one')check(dist===1,'한 칸 뒤에 벽');
          if(mode==='shield')check(!z.hit&&z.block&&dist===(big?2:1),'막아도 밀림');
          if(mode==='full'){
            check(dist===(big?2:1)&&z.hit,'거리와 명중');
            if(big){
              const p=v.scenes[0];draw(()=>p.motion(g,p,.45,v),true);
            }
          }
        }
        check(a.cut===(mode==='cancel'||mode==='lost')&&beats===(a.cut?0:1),'중단과 타수');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(f.splinter){
          const wear=()=>{
            draw(()=>M.drawTraces(g,f,v,88,72,'goblin','',0,1),true);
            return g.getImageData(72,55,32,32).data.join(',');
          };
          if(mode==='full'||mode==='calm'){
            f.hit=null;const idle=wear();m.hurt(target,2,u,{type:'phys'});v.handle(m.drain());
            check(f.hit,'다음 피격');f.hit.t=.5;
            check((idle===wear())===(mode==='calm'),'몸을 따라가는 금');
          }
          if(mode==='reset')v.skReset();
          else if(mode==='replace')target.buffs.def={...a.mark.armor};
          else if(mode==='expire')a.mark.armor.t=0;
          else if(mode==='fallen')target.dead=true;
          else if(mode==='veil')target.veil=true;
          else delete target.buffs.def;
          check(!M.worn(v,f,'splinter'),'금이 사라짐');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','돌장갑과 실제 밀림, 방어와 저장 '+report);
  await require('./skill-replay')(page,shot,L,'sakura',[5,7,9,11,14,19],(mark,labels)=>{
    if(mark===14)L.assert(labels[0].includes('1명 명중 · 1칸 밀침')&&labels[1].includes('1명 명중 · 2칸 밀침'),'한 번 치고 한 칸 또는 두 칸 밀침');
  });
};
