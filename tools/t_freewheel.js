// 아군과 자리 바꾸기, 그냥 달려가기, 길이 막히기. 밀었다는 사건이 와도 제자리인 적은 빼야 한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'mumen'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','batch','wall','shield','strong','boss','line','break','spent','left','up','down','reset','replace','expire','veil']){
        const id=D.wiUlt('mumen',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('cav',D.WI.mumen,key,mode!=='line'&&mode!=='wall'),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),ally=m.live('ally').filter(o=>o!==u);
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='left')m.moveTo(u,9,4);
        if(mode==='up')m.moveTo(u,4,7);
        if(mode==='down')m.moveTo(u,4,1);
        if(mode==='wall')m.moveTo(ally[0],9,4);
        if(mode==='boss')foes[2].role='boss';
        if(mode==='strong')u.buffs.shd={p:140,t:7};
        if(mode==='shield')foes[1].buffs.shd={p:1e6,t:7};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'첫 시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].freewheel,w=v.vu[u.id],steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.steps.length&&steps.length===2&&D.SKFX[id].motion,'자전거와 바퀴 자국');
        check(e.dur===(big?.78:1.01)&&a.times.join()===(big?'0.3,0.6,0.78':'0.505,1.01'),'시작과 끝');
        if(mode==='left')check(a.s===-1&&a.ang===0,'왼쪽');
        if(mode==='up'||mode==='down')check(a.ang===(mode==='up'?-1:1)*Math.PI/2,'세로');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          check(data.some(c=>c)===on,'그림 '+m.t);
          return data.reduce((sum,n)=>sum+n,0);
        }
        const frame=()=>draw(()=>{
          for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },!a.cut);
        frame();check(!M.worn(v,w),'보호막 전');
        let hits=0,beats=0;
        for(let i=1;i<=50;i++){
          if(mode==='cancel'&&i===(big?8:14))u.dead=true;
          const dt=i===1&&mode==='batch'?1.04:.05;
          m.t+=dt;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          const taps=events.filter(ev=>ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'));
          if(a.cut)check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast,'중단 뒤');
          if(!taps.length){if(a.cut&&events.length)frame();continue;}
          beats+=taps.length;
          hits+=events.filter(ev=>ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect').length;
          check(beats===a.steps.length&&hits===a.steps.reduce((n,p)=>n+p.hits.length,0),'박자와 명중');
          frame();
          const last=taps.some(ev=>ev.last);
          check(!!a.end===last&&!!a.land===last,'마무리 박자');
          if(!last){check(!a.shd&&!a.called.length&&!M.worn(v,w),'준비 중');continue;}
          const jump=events.find(o=>o.t==='leap'&&o.id===u.id&&o.dash);
          const taunt=events.find(o=>o.t==='taunt'&&o.id===u.id);
          check(a.land.join()===[u.x*16+8,u.y*16+8].join(),'실제 도착');
          check((taunt?taunt.ids:[]).join()===a.called.join(),'도발');
          check(a.shd&&M.worn(v,w),'실제 보호막');
          if(mode==='full'){
            check(a.pushed.length===(big?1:0)&&(!big||a.pushed[0].id===foes[2].id),'맨 끝만 밀림 '+a.pushed.length);
            if(!enemy)check(events.some(o=>o.t==='ride'&&o.kind==='save')&&u.x===5,'아군과 자리 바꾸기');
            else check(u.x===(big?8:4),'반대편에서 직선 돌진');
          }
          if(mode==='strong')check(a.full===140,'더 두꺼운 보호막');
          if(mode==='boss')check(!a.pushed.length,'밀리지 않는 적');
          if(mode==='line')check(!events.some(o=>o.t==='ride'&&o.kind==='save'),'직선 돌진');
          if(mode==='wall')check(!jump,'빈칸 없음');
          if(mode==='shield')check(hits===beats*2,'보호막');
          if(mode==='full'){
            check(jump&&a.shd.p>0&&a.shd.t===(big?12:10)&&hits===beats*3,'보호막 수치와 타수');
            if(big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.37,v);
              draw(finish,true);
              const center=g.getImageData(w.x*16+5,w.y*16+3,6,11).data;
              check(!center.some(n=>n),'방패를 접을 때 몸통 가림');
              u.veil=true;draw(finish,false);u.veil=false;
            }
          }
        }
        check(a.cut===(mode==='cancel')&&beats===(a.cut?1:big?3:2),'중단과 타수 '+beats);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'여운 종료');
        if(a.shd){
          const r=M.worn(v,w);check(r&&r.a===a&&r.buff===a.shd,'남은 보호막');
          if(mode==='full'||mode==='calm'){
            const wear=front=>draw(()=>M.dress(g,r,w,v,88,72,front,'cav_6','',0,1),front);
            w.t=1;wear(false);const idle=wear(true);
            w.t=.5;check((idle===wear(true))===(mode==='calm'),'걸음');
            w.t=1;u.gauge=100;
            const foe=foes[0];m.attack(u,foe);v.handle(m.drain());
            check(w.lunge,'일반 공격');w.lunge.t=.5;
            const attack=wear(true);w.lunge=null;const guard=wear(true);
            check((guard===attack)===(mode==='calm'),'공격');
            const before=u.hp;
            m.hurt(u,10,foe,{type:'phys'});v.handle(m.drain());
            check(before===u.hp&&guard!==wear(true)&&a.shd.p<a.full&&(v.calmN||w.react.kind==='block'),'막음과 남은 보호막');
          }
          if(mode==='break'){
            // 피격에 반응해 새 보호막이 생겨도 먼저 받은 바퀴는 없어져야 한다.
            m.hurt(u,a.full*2,foes[0],{type:'phys'});v.handle(m.drain());check(a.shd.p===0&&u.buffs.shd!==a.shd,'보호막 소진');
          }
          else if(mode==='spent')a.shd.p=0;
          else if(mode==='reset')v.skReset();
          else if(mode==='replace')u.buffs.shd={...a.shd};
          else if(mode==='expire')a.shd.t=0;
          else if(mode==='veil')u.veil=true;
          else delete u.buffs.shd;
          check(!M.worn(v,w),'착용 종료');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='84,0,true','양쪽 돌진, 도발과 보호막, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'mumen',[6,8,10,12,14,16,18,20,23,29],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('2타씩 · 1명 보호막')&&labels[1].includes('3타씩 · 1칸 밀침'),'두 번 맞고 보호막, 세 번 맞고 한 칸 밀침');
  });
};
