// 패가 맞은 박자와 실제로 깎인 게이지, 돌아온 체력, 손목과 발에 남은 흔적을 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'agwi'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','still','cancel','cut','walk','lost','batch','immune','spent','cleanse','reset','boss','healthy','shield']){
        const id=D.wiUlt('agwi',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('sha',D.WI.agwi,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.deal,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===2&&D.SKFX[id].motion&&a.s===(right?-1:1),'패와 장갑');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),on)).join();
        }
        const w=v.vu[a.tid],foe=w.u,slot=big?'smudge':'snare',sign=()=>M.worn(v,w,slot);
        if(mode==='immune')foe.fx={immune:{slow:true}};
        if(mode==='boss')foe.role='boss';
        if(mode==='shield')foe.buffs.shd={p:1e6,t:6};
        foe.gauge=mode==='spent'?0:100;
        u.hp=mode==='healthy'?u.mhp:Math.round(u.mhp*.3);
        const first=render(true),hits=[],delay=mode==='batch'?1.4:0;
        let loss=0,heal=0;
        for(let i=1;i<=58;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===(big?13:6))u.dead=true;
          if(mode==='lost'&&i===1)foe.dead=true;
          if(mode==='walk'&&i===8){m.moveTo(foe,foe.x,foe.y+1);w.y=foe.y;}
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))hits.push(0);
            if(e.t==='hit'&&e.id===foe.id&&e.by===u.id&&e.type!=='reflect'&&e.v>0)hits[hits.length-1]=e.v;
            if(e.t==='heal'&&e.id===u.id&&!e.drain)heal+=e.v;
            if(e.t==='gauge'&&e.id===foe.id&&e.by===u.id&&e.v<0)loss-=e.v;
          }
          if(i===1&&v.calmN)check(render(true)===first,'움직임 줄이기');
          if(!events.length)continue;
          check(hits.join()===a.taps.map(h=>h.hit||0).join(),'받은 피해 '+i);
          check(heal===a.taps.reduce((s,b)=>s+(b.heal||0),0)&&loss===(a.loss||0),'게이지와 회복');
          if(!a.end)check(!sign(),'마지막 패 전');
          if(a.cut)check(!a.end&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
          if(a.cut||a.end||mode==='full')render(!a.cut);
          if(events.some(e=>e.qid===q&&e.last)){
            check(a.end.at===v.gclk&&a.end===a.taps.at(-1),'마지막 박자');
            check(a.end.x===w.x*16+8&&a.end.y===w.y*16+8,'맞은 자리');
            if(big&&mode==='full'){
              const p=v.scenes[0];
              draw(()=>p.motion(g,p,.28,v),true);
            }
          }
        }
        const cut=['cancel','cut','lost'].includes(mode);
        check(cut===a.cut&&(cut||hits.length===(big?7:3)),'연타 '+hits.length);
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');render(false);
        check(loss===(cut||mode==='spent'?0:(big?80:60)*(mode==='boss'?.5:1)),'게이지');
        if(mode==='healthy'||!big)check(!heal,'회복 없음');
        if(big&&!cut&&mode!=='healthy')check(heal>0,'준 피해만큼 회복');
        check(!!sign()===!(cut||!big&&mode==='immune'),'흔적');
        if(sign()){
          const table=big?foe.buffs:foe.st,k=big?'atk':'slow',value=table[k];
          check(sign().a===a&&value.t===(big?10:mode==='boss'?4:8),'약화 시간');
          if(big)check(value.p===(mode==='boss'?-15:-30),'공격 약화');
          const wear=q=>draw(()=>{w.lunge={t:q};M.dress(g,sign(),w,v,88,72,true,'','',q,1);},true);
          check((wear(0)===wear(.5))===v.calmN,'손목과 발걸음');
          foe.veil=true;check(!sign(),'숨은 표식');foe.veil=false;check(sign(),'다시 나타난 표식');
          if(mode==='cleanse')delete table[k];
          else if(mode==='reset')v.skReset();
          else if(mode==='inherit')table[k]={...value};
          else value.t=0;
          check(!sign(),'이전 패 걷기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='68,0,true','패와 장갑, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'agwi',[5,7,10,13,16,18,21,29],(mark,labels)=>{
    if(mark===21)L.assert(labels[0].includes('3연타')&&labels[0].includes('둔화')&&labels[1].includes('7연타')&&labels[1].includes('공격 약화'),'패와 밑장 잡기');
  });
};
