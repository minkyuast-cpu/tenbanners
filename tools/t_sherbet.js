// 한 번 날아가는 과자와 되튀었다가 내려찍는 과자. 실제 게이지와 둔화, 도약을 한 가지씩 막아 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const pen=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const save=D.G.save=D.newSave('노을','arc'),before=JSON.stringify(save);
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','inherit','duel','live','low','lite','still','off','batch','cut','lost','step','up','down',
      'chase','move','noJump','shield','boss','zero','partial','immune','strong','resist','later','cure',
      'veil','hiddenBeat','dead','gone','replace','recast','expire','reset','end'
    ]){
      const id=D.wiUlt('nick',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel];
      let m,u,f,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{cls:'arc',ult:id,wiShow:'nick',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:344,hall:true,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side===1?d.A:d.B;f=side===1?d.B:d.A;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('arc',D.WI.nick,key,true);
        m=s.sim;u=m.byId[m.heroId];f=m.live('enemy')[0];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          for(const o of m.units){o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);}
        }
      }
      if(mode==='up'||mode==='down')m.moveTo(f,u.x,u.y+(mode==='up'?-2:2));
      u.face=side;u.busy=0;u.gauge=u.uc=100;u.mp=u.mmp=999;
      f.hp=f.mhp=1e6;f.face=-side;f.gauge=mode==='zero'?0:mode==='partial'?13:91;
      if(mode==='immune')f.fx={immune:{slow:1}};
      if(mode==='shield')f.buffs.shd={p:1e6,t:10};
      if(mode==='boss')f.role='boss';
      if(mode==='strong')f.st.slow={t:15,p:2,by:'other'};
      if(mode==='resist')f.fx={stRes:.25};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:36,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=v.shake=0;v.tele={};v.ultDim=null;v.sfxT={};v.liveDuel=mode==='live';
      v.W=cv.width=256;v.H=cv.height=198;v.cam={x:0,y:0};v.k=v.spd=1;
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.lowFx=mode==='low';v.lite=mode==='lite';v.calmN=mode==='still';v.fxK=v.lite?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const actor=v.vu[u.id],victim=v.vu[f.id],gear=()=>M.worn(v,actor),tie=()=>M.worn(v,victim,'snare');
      m.drain();v.skClock();check(m.cast(u,key,f,mode!=='live'),'시전');
      if(mode==='noJump')m.pass=()=>false;
      if(mode==='batch'){m.t+=1.1;m.seqTick(1.1);v.skClock();}
      const sent=m.drain();v.handle(sent);
      const c=v.skLast[u.id],a=c.sherbet,fx=v.skfx.filter(p=>p.a===a);
      check(c.id===id&&D.SKFX[id].motion&&a.big===big&&a.target===f.id,'시전자와 겨눈 적');
      check(c.S.eff[0].m===(big?4:3.2)&&a.times.join()===(big?'0.0404,1.01':'0.17'),'피해와 박자');
      check(fx.length===(mode==='off'?0:v.calmN?1:2),'그림 수');
      function pixels(fn){
        pen.clearRect(0,0,v.W,v.H);fn();
        check(pen.globalAlpha===1&&pen.getTransform().isIdentity,'붓 복구');
        const rgba=pen.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<rgba.length;j+=4)sum+=(rgba[j]+rgba[j-1])*(j%877+1);
        return sum;
      }
      const paint=L=>pixels(()=>fx.filter(p=>p.L===L).forEach(p=>X.KINDS[p.k].draw(pen,p,p.t/p.dur,v.time,v)));
      const intro=paint(1);check(!!intro===(mode!=='off'),'처음 자세');
      for(const o of [u,f]){o.veil=true;check(!paint(0)&&!paint(1),'숨은 사람');o.veil=false;}
      const cut=mode==='cut'||mode==='lost'||big&&mode==='step';
      let hits=[],jump,loss=0;
      function gather(events){
        for(const e of events){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(a.times[hits.length]-m.t)<.05001,'타격 시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='blink'&&e.id===u.id)jump=[e.x*16+8,e.y*16+10];
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
        }
      }
      gather(sent);
      for(let j=1;j<=62;j++){
        if(j===1&&mode==='cut')u.dead=true;
        if(j===1&&mode==='lost'||j===7&&mode==='step'&&big)f.dead=true;
        if(j===2&&mode==='chase'){
          const img=paint(1);m.moveTo(f,u.x+side,u.y+2);victim.x=f.x;victim.y=f.y;
          check(img&&img!==paint(1),'날아가는 중에 달라진 끝점');
        }
        if(j===15&&mode==='move'&&big){m.moveTo(u,u.x,1);actor.x=u.x;actor.y=u.y;}
        m.t+=.05;m.seqTick(.05);v.time=m.t;v.skClock();
        const ev=m.drain(),from=[actor.x*16+8,actor.y*16+10];
        if(ev.some(h=>h.last)){
          if(mode==='later')ev.push({t:'status',s:'slow',id:f.id});
          if(mode==='cure'){
            f.busy=0;check(m.cast(f,'cure',f,true),'정화');ev.push(...m.drain());
            check(ev.some(h=>h.t==='cleanse'&&h.id===f.id),'정화 사건');
          }
        }
        const hidden=mode==='hiddenBeat'&&ev.some(h=>h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse'));
        if(hidden)f.veil=true;
        gather(ev);v.handle(ev);v.skFrame(.05);
        if(hidden){
          check(!paint(0)&&!paint(1),'숨은 채로 맞은 타격');
          f.veil=false;check(paint(1),'다시 나타날 때');
        }
        if(a.cut)check(!v.ultDim&&!v.scenes.length&&!actor.skp&&!paint(0)&&!paint(1),'중단과 회수');
        if(!a.end)check(!gear()&&!tie()&&!a.jump&&!a.coins&&!paint(0),'끝 박자 전');
        if(j===1&&!cut&&intro&&mode!=='batch')check((intro===paint(1))===v.calmN,'동작 줄이기');
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end.at===v.gclk&&a.end.x===victim.x*16+8&&a.end.y===victim.y*16+6,'마지막 타격 시각과 위치');
        if(jump)check(a.jump.x===from[0]&&a.jump.y===from[1],'이동을 마친 칸에서 뛰어넘기');
        if(v.calmN)check(!v.shake&&!v.scenes.length&&!paint(0)&&intro===paint(1),'추가 움직임 줄이기');
        if(mode==='full'||mode==='noJump'){
          check(paint(0)&&paint(1),'두 겹의 그림');
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(pen,p,t,v)),early=tail(.26);
            check(!!early===!!jump&&(early!==tail(.64))===!!jump,'실제로 건너뛴 길');
            for(const k of ['calmN','lite','lowFx']){v[k]=true;check(!tail(.26),'여운 절약');v[k]=false;}
          }
          v.gclk+=.49;
          const img=paint(1),n=a.coins;a.coins=0;check(img!==paint(1),'동전');a.coins=n;v.gclk-=.49;
        }
      }
      count++;
      check(a.cut===cut&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.join()===hits[i].join()),'명중한 적');
      if(cut){check(!a.end&&(mode==='step')===!!hits.length,'끊긴 타격');continue;}
      check(a.end&&a.taps.length===(big?2:1),'총 타수');
      if(mode==='shield')check(!hits.flat().length&&a.taps.every(b=>b.block),'보호막');
      if(mode==='full'||mode==='move'||mode==='batch')check(!!jump===big,'도약');
      if(mode==='noJump')check(!jump,'빈자리 없는 도약');
      check(!!a.jump===!!jump&&(!jump||a.jump.tx===jump[0]&&a.jump.ty===jump[1]),'실제 도착지');
      const expected=mode==='zero'?0:mode==='partial'?13:(big?70:50)*(mode==='boss'?.5:1);
      check(loss===expected&&a.end.drain===loss&&a.coins===Math.ceil(loss/10),'게이지와 동전 '+loss);
      const worn=!['later','immune','strong','cure'].includes(mode);
      check(!!tie()===worn&&!!gear()===worn&&m.units.every(o=>o===f||!v.vu[o.id].snare),'실제 둔화만 표시');
      if(!worn)continue;
      check(tie().full===(big?10:8)*(mode==='boss'?.5:mode==='resist'?.75:1),'발에 붙은 시간');
      if(['full','still','lite','low','duel','live','inherit'].includes(mode)){
        for(const w of [actor,victim]){
          w.t=.5;w.hit=w.lunge=null;
          const art=(pose='',step=0)=>pixels(()=>{
            if(w===victim)M.drawTraces(pen,w,v,106,86,'',pose,step,3);
            else for(const front of [false,true])M.dress(pen,gear(),w,v,106,86,front,'',pose,step,3);
          });
          const other=w===actor?f:u;
          w.u.face=other.x<w.u.x?-1:other.x>w.u.x?1:w.u.face;
          const sig=[art(),art('',1),art('',2)];
          w.u.gauge=100;w.u.busy=0;m.attack(w.u,other);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;sig.push(art('atk'));w.lunge=null;
          m.hurt(w.u,3,other,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;sig.push(art('hit'));
          check(sig[0]&&new Set(sig).size===(v.calmN?1:5),'양발과 평타, 피격 '+sig);
        }
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<202;j++){m.tick(.05);m.drain();check(!!gear()===!!f.st.slow&&!!tie()===!!f.st.slow,'만료');}
      }else if(mode==='reset')v.skReset();
      else if(mode==='end')m.result='win';
      else{
        if(mode==='veil'){f.veil=true;u.veil=true;check(!tie()&&!gear(),'숨기');f.veil=u.veil=false;check(tie()&&gear(),'다시 등장');}
        if(mode==='replace')f.st={slow:{...f.st.slow}};
        else if(mode==='recast')m.addStatus(f,'slow',12,0,'later');
        else if(mode==='dead')f.dead=true;
        else if(mode==='gone')victim.gone=true;
        else f.st={};
      }
      check(!gear()&&!tie(),'얼음과자와 신발 회수');
    }
    return [count,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='140,0,0,true','얼음과자와 동전, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'nick',[5,7,9,12,14,16,18,21,26],(mark,labels)=>{
    if(mark===26)L.assert(labels[0]==='1명 명중 · 1명 둔화'&&labels[1]==='2연타 · 1명 둔화','도감과 판정 '+labels);
  });
};
