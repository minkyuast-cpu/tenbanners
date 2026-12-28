// 뛰어든 자리에서 실제로 닿은 본타와 둘레 베기를 분리한다. 끝까지 성공했을 때만 방어가 붙는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'inf',hero:'yoriichi'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','lost','batch','left','up','strong','shield','solo','blink','reset','replace','expire','veil','fallen','result']){
        const id=D.wiUlt('yoriichi',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('inf',D.WI.yoriichi,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),target=foes[0];
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='left')m.moveTo(u,9,4);
        if(mode==='up')m.moveTo(u,6,7);
        if(mode==='strong')u.buffs.def={p:75,t:24};
        if(mode==='shield')target.buffs.shd={p:1e6,t:7};
        if(mode==='solo')m.moveTo(foes[2],7,6);
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].sunforge,w=v.vu[u.id],steps=v.skfx.filter(o=>o.a===a),n=big?12:6;
        check(a.big===big&&!a.beats.length&&steps.length===2&&D.SKFX[id].motion,'해와 칼날');
        check(a.tid===target.id&&e.dur===(big?1.19:.588)&&a.times.length===n&&start.some(z=>z.t==='leap'),'시작과 끝');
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
        frame();check(!M.worn(v,w),'방어 전');
        let beats=0,hits=0;
        for(let i=1;i<=61;i++){
          if(i===6){
            if(mode==='cancel')u.dead=true;
            if(mode==='lost')target.dead=true;
            if(mode==='blink'){m.moveTo(target,8,2);v.handle([{t:'blink',id:target.id,x:8,y:2}]);frame();}
          }
          const dt=i===1&&mode==='batch'?1.21:.05;
          m.t+=dt;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(a.cut&&events.length){
            check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast&&!M.worn(v,w),'중단 뒤');
            frame();
          }
          const taps=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          if(!taps.length)continue;
          for(const tap of taps){
            const time=tap.last?e.dur:tap.at;
            check(Math.abs(a.times[beats++]-time)<1e-6&&tap.ids[0]===target.id,'본타 시각과 상대');
          }
          hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect').length;
          check(a.beats.length===beats&&a.beats.reduce((sum,b)=>sum+b.hits.length,0)===hits,'본타와 둘레 '+beats+' '+hits);
          check(!!a.end===(beats===n),'끝타');
          if(mode==='blink'&&i>=6)check(a.x===136&&a.y===40,'옮긴 자리');
          frame();
          if(!a.end){check(!M.worn(v,w),'연타 중 방어');continue;}
          const main=a.beats.reduce((sum,b)=>sum+b.hits.filter(h=>h.main).length,0);
          check(main===(mode==='shield'?0:n),'실제 본타 '+main);
          check(!!M.worn(v,w)===(mode!=='strong'),'받은 방어');
          if(mode==='solo')check(hits===n+1,'한 명');
          if(mode==='shield')check(hits===1&&a.end.hits[0].id===foes[2].id,'주위만 맞음');
          if(mode==='full'){
            check(hits===n+2&&a.end.hits.length===3,'마지막에 둘레 베기');
            if(big){
              const p=v.scenes[0];draw(()=>p.motion(g,p,.45,v),true);
            }
          }
        }
        check(a.cut===(mode==='cancel'||mode==='lost')&&beats===(a.cut?big?4:1:n),'중단과 타수 '+beats);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(a.end&&mode!=='strong'){
          const r=M.worn(v,w),b=u.buffs.def;
          check(r&&r.a===a&&r.buff===b&&b.p===(big?35:25)&&b.t===(big?12:10),'방어 수치와 시간');
          const wear=()=>{
            draw(()=>M.dress(g,r,w,v,88,72,true,'inf_6','',0,1),true);
            return g.getImageData(70,51,36,27).data.join(',');
          };
          if(mode==='full'||mode==='calm'){
            const idle=wear();m.hurt(u,10,target,{type:'phys'});v.handle(m.drain());
            check(w.hit,'다음 피격');w.hit.t=.5;
            check((idle===wear())===(mode==='calm'),'칼막이');w.hit=null;
            u.gauge=100;m.attack(u,target);v.handle(m.drain());check(w.lunge,'다음 공격');w.lunge.t=.5;
            check((idle===wear())===(mode==='calm'),'공격에 따라 기울기');
          }
          if(mode==='reset')v.skReset();
          else if(mode==='replace')u.buffs.def={...b};
          else if(mode==='expire')b.t=0;
          else if(mode==='fallen')u.dead=true;
          else if(mode==='result')m.result='win';
          else if(mode==='veil')u.veil=true;
          else delete u.buffs.def;
          check(!M.worn(v,w),'칼막이 벗기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='80,0,true','연타와 둘레 베기, 방어와 저장 '+result);
  await require('./skill-replay')(page,shot,L,'yoriichi',[6,8,10,12,15,17,20,25],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('2명 · 최대 7타 · 1명 방어 강화')&&labels[1].includes('2명 · 최대 13타 · 1명 방어 강화'),'둘레 베기와 방어 강화');
  });
};
