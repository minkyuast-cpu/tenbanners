// 기본 여덟 타와 각성 열다섯 타. 연달아 처리한 마지막 박자에서도 표식과 공격 강화의 주인을 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx;
    D.G.save=D.newSave('한울','inf');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','low','lite','calm','inherit','off','batch','empty','strong','shield','early','during',
                         'immune','replace','expire','cleanse','reset','dead','over','later']){
        const id=D.wiUlt('batman',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,why)=>{if(!ok)throw Error([key,right,mode,why].join(' '));};
        const sample=D.skillSample('inf',D.WI.batman,key,true),m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')u.buffs.atk={p:61,t:40};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:11,decor:[],pois:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
        v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
        u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
        const w=v.vu[u.id],c=v.skLast[u.id],a=c.clasp,fx=v.skfx.filter(p=>p.a===a);
        const gear=()=>M.worn(v,w),mark=o=>M.worn(v,v.vu[o.id],'seam');
        check(a.s===u.face&&fx.length===(mode==='off'?0:2)&&!gear()&&!foes.some(mark),'시작');
        function pixels(f){
          g.clearRect(0,0,v.W,v.H);f();check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
          const buf=g.getImageData(0,0,176,144).data;
          let n=0;for(let i=3;i<buf.length;i+=4)n+=buf[i]*i;
          return n;
        }
        const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        let hits=0,beats=0;
        for(let i=1;i<=50;i++){
          if(mode==='early'&&i===1||mode==='during'&&i===7)u.dead=true;
          const d=mode==='batch'&&i===1?.75:.05;
          m.t+=d;m.seqTick(d);const ev=m.drain();
          for(const e of ev){
            if(e.t==='hit'&&e.by===u.id&&e.v>0)hits++;
            if(e.t==='beat'||e.t==='ultPulse')beats++;
          }
          if(mode==='later'&&ev.some(e=>e.last)){
            u.buffs.atk={p:20,t:30};ev.push({t:'buff',s:'atk',p:20,id:u.id});
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(d);
          check(a.taps.length===beats&&a.taps.reduce((n,b)=>n+b.hits.length,0)===hits,'타격 수 '+i);
          if(!a.end)check(!gear()&&!foes.some(mark),'마지막 타격 전');
          if(a.cut)check(!draw()&&!a.end&&!v.scenes.length&&!w.cast&&!w.skp,'중단');
          if(ev.some(e=>e.last)){
            check(!!draw()===(mode!=='off'),'결정타');
            if(mode==='full'){
              check(a.end.at===v.gclk&&!!gear()===big,'타격 순간');
              check(foes.filter(mark).length===3&&hits===(big?45:24),'세 명 명중');
            }
          }
        }
        if(mode==='shield'||mode==='empty')check(!hits,'막히거나 빗나감');
        if(mode==='strong'||mode==='later')check(!gear(),'기존 강화와 교체');
        if(mode==='immune')check(!foes.some(mark),'면역');
        check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝');
        if(mode==='early'||mode==='during')check(a.cut&&beats<(big?15:8),'조기 중단');
        else check(beats===(big?15:8),'마지막 박자');
        if(gear()){
          function paint(step,pose){
            return pixels(()=>{for(const front of [false,true])M.dress(g,gear(),w,v,88,72,front,'inf_6',pose,step,2);});
          }
          w.hit=w.lunge=null;
          const frames=[paint(0,''),paint(1,''),paint(2,'')];
          w.lunge={t:.5,dx:1,dy:0};frames.push(paint(0,'atk'));w.lunge=null;
          w.hit={t:.5};frames.push(paint(0,'hit'));
          check(frames.every(Boolean)&&new Set(frames).size===(v.calmN?1:5),'손목과 걸음');
          u.veil=true;check(!gear(),'숨김');u.veil=false;check(gear(),'복귀');
        }
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e5);
          for(let j=0;j<208;j++){
            m.tick(.05);m.drain();
            check(!!gear()===!!u.buffs.atk&&foes.every(o=>!!mark(o)===!!o.st.mark),'서로 다른 만료 시점');
          }
        }else if(mode==='reset')v.skReset();
        else if(mode==='over')m.result='win';
        else if(mode==='dead')m.units.forEach(o=>o.dead=true);
        else if(mode==='cleanse'){delete u.buffs.atk;foes.forEach(o=>delete o.st.mark);}
        else{
          if(u.buffs.atk)u.buffs.atk={...u.buffs.atk};
          for(const o of foes)if(o.st.mark)o.st.mark={...o.st.mark};
        }
        check(!gear()&&!foes.some(mark),'해제');count++;
      }
    return [count,X.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='80,0,true','반달 날과 손목 '+result);
  await require('./skill-replay')(page,shot,L,'batman',[6,9,10,12,15,18,23],(n,labels)=>{
    if(n===12)L.assert(labels[0].includes('8타씩')&&labels[1].includes('15타씩'),'두 연타');
  });
};
