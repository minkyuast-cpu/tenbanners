// 판정이 빠른 기술에서 큰 프레임 하나에 여러 타가 들어와도 실제 명중 수, 둔화, 만료가 맞아야 한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const summary=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','cle');
    const before=JSON.stringify(D.G.save);
    let n=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','calm','lite','auto','batch','early','interrupt','move','immune','boss','clean','off','veil','expire','replace','dead','win','reset']){
        const key=D.wiUlt('shangchi',big),id=mode==='inherit'?D.ascUltSk(key):key;
        const sample=D.skillSample('cle',D.WI.shangchi,id,true),m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy'),foe=foes[0];
        const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        if(mode==='boss')foe.role='boss';
        if(mode==='immune')foe.fx={immune:{slow:true}};
        if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',pois:[],decor:[],seed:42});
        v.skReset();v.sim=m;v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','floats','shapes','lights','lines','projs'])v[k]=[];
        v.W=cv.width=192;v.H=cv.height=152;v.k=v.spd=1;v.cam={x:0,y:0};
        v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.lite=mode==='lite';v.lowFx=mode==='auto';v.fxK=v.lite?.55:1;v.calmN=mode==='calm';
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
        check(sample.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.tide,z=v.vu[foe.id],fx=v.skfx.find(p=>p.a===a);
        check(a.big===big&&!!fx===(mode!=='off')&&D.SKFX[key].motion,'전용 동작');
        function pixels(fn){
          g.clearRect(0,0,192,152);fn();
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
          const rgba=g.getImageData(0,0,192,152).data;
          let sum=0;for(let i=3;i<rgba.length;i+=4)sum+=(rgba[i]+rgba[i-1])*(i%1361+1);
          return sum;
        }
        const draw=()=>pixels(()=>{if(fx&&v.skfx.includes(fx))X.KINDS[fx.k].draw(g,fx,fx.t/fx.dur,v.time,v);});
        const first=draw(),hits=[];
        check(!!first===!!fx,'첫 장면');
        for(let i=1;i<=54;i++){
          if(mode==='early'&&i===1||mode==='interrupt'&&i===5)u.dead=true;
          if(mode==='move'&&i===5)m.moveTo(u,1,1);
          const dt=mode==='batch'&&i===1?.95:.04;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          if(mode==='clean'&&ev.some(e=>e.last)){foe.st={};ev.push({t:'cleanse',id:foe.id});}
          for(const h of ev){
            if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
              if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.04001,'타격 시각');
              hits.push([]);
            }
            if(h.t==='hit'&&h.v>0&&h.by===u.id)hits.at(-1).push(h.id);
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&first&&!a.cut&&mode!=='batch')check((first===draw())===v.calmN,'동작 줄이기');
          if(!ev.length)continue;
          check(a.taps.length===hits.length&&a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'명중');
          if(a.cut)check(!a.end&&!draw()&&!v.scenes.length&&!v.ultDim,'중단');
          if(!a.end)check(!z.snare,'둔화 전');
          else if(mode==='full'){
            check(draw()&&a.end.at===v.gclk&&a.end===a.taps.at(-1),'마지막 타격');
            if(big){
              const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
              check(tail(.21)&&tail(.21)!==tail(.63),'엇물결');
            }
          }
        }
        const cancel=['early','interrupt'].includes(mode);
        check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.scenes.length&&!draw(),'종료');
        if(mode==='move'){
          check(hits.length===(big?10:5)&&!a.end.hits.length&&a.x===24&&a.y===17,'이동한 칸에서 헛손질');
        }else check(cancel?hits.length<(big?10:5):hits.length===(big?10:5)&&hits.every(b=>b.length),'다섯 쌍과 열 고리');
        for(const o of foes){
          const r=v.vu[o.id],snare=M.worn(v,r,'snare');
          check(!!snare===!!o.st.slow,'대상별 둔화');
          if(snare)check(big&&snare.full===(o.role==='boss'?3:6),'둔화 시간');
        }
        if(big&&!cancel){
          check(!!z.snare===!['immune','clean','move'].includes(mode),'면역과 해제');
          if(z.snare){
            const paint=(step=0)=>pixels(()=>M.drawTraces(g,z,v,96,76,'','',step,3));
            z.lunge=z.hit=null;
            const idle=paint();check(idle&&(paint(1)===paint(2))===v.calmN,'걸음');
            z.lunge={t:.5};check((paint()===idle)===v.calmN,'공격');z.lunge=null;
            if(mode==='veil')foe.veil=true;
            else if(mode==='dead')foe.dead=true;
            else if(mode==='win')m.result='win';
            else if(mode==='reset')v.skReset();
            else if(mode==='replace')foe.st.slow={...foe.st.slow};
            else if(mode==='expire')foe.st.slow.t=0;
            if(['veil','dead','win','reset','replace','expire'].includes(mode))check(!paint(),'물살 회수');
          }
        }
        n++;
      }
    return [n,X.stat.err,X.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(summary.join()==='76,0,0,true','고리와 발목, 상태와 저장 '+summary);
  await require('./skill-replay')(page,shot,L,'shangchi',[1,2,3,5,7,9,12,14]);
};
