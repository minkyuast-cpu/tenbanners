// 세 박자와 세 묶음 아홉 타. 젖은 손목의 비늘과 발을 당기는 그물은 따로 나타나고 풀린다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    // 독립 조각 검사에서는 전투 시계나 시전자 정보가 없다. 정지 설정일 때는 시간에 따라 변하지 않아야 한다.
    for(const up of [false,true])for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const part={up,dx,dy,lean:true,still:true,reach:64,dur:.87};
      let first;
      for(const f of [.2,.8]){
        g.clearRect(0,0,cv.width,cv.height);
        D.skfx.KINDS.wi_guest_akua.draw(g,part,f,f*.87,null,132,75);
        const pixels=g.getImageData(0,0,cv.width,cv.height).data;
        if(!pixels.some(v=>v)||g.globalAlpha!==1||!g.getTransform().isIdentity)throw Error('삼지창 조각 또는 그리기 상태');
        if(first&&pixels.some((v,i)=>v!==first[i]))throw Error('멈춘 삼지창');
        first=pixels;
      }
    }
    const views=[new D.View(cv),new D.View(cv)],save=D.G.save=D.newSave('비','pike'),before=JSON.stringify(save);
    const modes=['full','inherit','duel','live','auto','lite','calm','low','off','up','edge','batch','cancel','late','move','evade',
      'boss','empty','shield','resist','dry','fast','strong','later','wash','other','replace','expire','walk','dead','reset','end','open','down','short','omit'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('akua',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),s=D.skillSample('pike',D.WI.akua,key,true),v=views[+duel];
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:56,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];m.moveTo(d.A,4,4);m.moveTo(d.B,5,4);
      }else{
        if(mode==='up'||mode==='down')foes.slice(0,3).forEach((o,i)=>m.moveTo(o,u.x,u.y+(i+1)*(mode==='up'?-1:1)));
        if(mode==='short')m.moveTo(u,m.w-3,1);
        if(mode==='open')foes.slice(1).forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='edge')m.moveTo(u,1,1);
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
      }
      foes.forEach(o=>{
        if(mode==='shield')o.buffs.shd={p:99999,t:8};
        if(mode==='boss')o.role='boss';
        if(mode==='resist')o.fx={stRes:.3};
        if(mode==='dry'||mode==='fast')o.fx={immune:{[mode==='dry'?'wet':'slow']:1}};
        if(mode==='strong')o.st.wet={p:1,t:28,by:'other'};
        o.face=-side;
      });
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='low'||mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;
      check(m.cast(u,key,mode==='up'||mode==='down'?{x:u.x,y:u.y+(mode==='up'?-1:1)}:{x:u.x+side,y:u.y},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.shoal,actor=v.vu[u.id],target=foes[0],w=v.vu[target.id],fx=v.skfx.filter(p=>p.a===a);
      const wet=o=>M.worn(v,v.vu[o.id],'spray'),slow=o=>M.worn(v,v.vu[o.id],'snare');
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&!wet(target)&&!slow(target),'첫 그림');
      check(a.times.map(t=>Math.round(t*1000)).join()===(big?'124,247,371,495,619,743,867,990,1114':'31,767,1150'),'박자 '+a.times);
      if(mode==='up'||mode==='down')check(a.angle===(mode==='up'?-1:1)*Math.PI/2,'세로 방향');
      else check(a.sign===side&&a.len===(mode==='short'?32:80),'조준 '+a.len);
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<data.length;j+=4)sum+=data[j]*(j%1993+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),hits=[],push=[],drops=[],nets=[];
      check(!!first===(mode!=='off'),'발동');u.veil=true;check(!draw(),'숨은 시전자');u.veil=false;
      if(mode==='full'){
        const trail=()=>pixels(()=>M.solo.akua.scene(g,{...v.scenes[0],h:.41}));
        check(trail(),'첫 물길');u.veil=true;check(!trail(),'숨은 시전자 자취');u.veil=false;
      }
      for(let i=1;i<=70;i++){
        if(mode==='cancel'&&i===1||mode==='late'&&i===17)u.dead=true;
        if(mode==='move'&&i===17)m.moveTo(u,u.x,2);
        if(mode==='evade'&&i===17)m.moveTo(target,target.x,2);
        const dt=mode==='batch'&&i===1?1.7:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();const ev=m.drain().filter(h=>mode!=='omit'||!['knock','status'].includes(h.t));
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
          if(e.t==='hit'&&e.by===a.id&&e.type==='phys'&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='status'){
            if(e.s==='wet'&&mode!=='strong'&&!(e.id===target.id&&['later','wash'].includes(mode)))drops.push(e.id);
            if(e.s==='slow'&&!(e.id===target.id&&mode==='wash'))nets.push(e.id);
          }
          if(e.t==='knock'){
            const z=v.vu[e.id];if(e.x!==z.tx||e.y!==z.ty)push.push([e.id,(e.x-z.tx)*16,(e.y-z.ty)*16]);
          }
        }
        if(ev.some(e=>e.last)){
          if(mode==='later')ev.push({t:'status',id:target.id,s:'wet',re:1});
          if(mode==='wash'){target.st={};ev.push({t:'cleanse',id:target.id});}
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut){
          if(ev.length)check(!a.end&&!draw()&&!actor.cast&&!v.ultDim&&!v.scenes.length,'중단');
          continue;
        }
        check(a.taps.length===hits.length&&a.wet.join()===drops.join()&&a.slow.join()===nets.join(),'젖음과 둔화');
        if(i===2&&first)check((draw()===first)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.at(-1).at===v.gclk&&!!draw()===(mode!=='off'&&!(a.end&&v.calmN)),'박자마다');
        if(!a.end){check(!drops.length&&!nets.length&&!wet(target)&&!slow(target),'마지막 전');continue;}
        check(a.end===a.taps.at(-1)&&a.push.map(z=>[z.id,z.dx,z.dy]).join()===push.join(),'실제 밀림');
        for(const o of foes){
          check(!!wet(o)===drops.includes(o.id)&&!!slow(o)===nets.includes(o.id),'손목의 비늘과 그물');
          if(!duel){
            const k=mode==='resist'?.7:mode==='boss'?.5:1;
            if(wet(o))check(o.st.wet.t===(big?14:10)*k,'젖은 시간');
            if(slow(o))check(o.st.slow.t===7*k,'느린 시간');
          }
        }
        check(!wet(u)&&!slow(u),'시전자 제외');
        if(mode==='full'){
          check(push.length===1&&push[0][1]===16*side&&drops.length===5&&nets.length===(big?5:0),'막힌 물길');
          if(big){
            const p=v.scenes[0],tail=(t=.47)=>pixels(()=>p.motion(g,p,t,v));
            const r=tail();check(r&&tail(.63)!==r,'파도 속에서 금빛 물고기 뛰기');
            v.lowFx=true;check(!tail(),'자동 절약');v.lite=v.skillPreview=true;check(tail()===r,'도감에서 끝동작 유지');v.lowFx=v.lite=v.skillPreview=false;
            u.dead=true;check(!tail()&&!draw()&&wet(target)&&slow(target),'시전자 없이 남는 손목의 비늘과 그물');u.dead=false;
          }
        }
      }
      const cut=mode==='cancel'||mode==='late';
      check(a.cut===cut&&hits.length===(mode==='cancel'?0:cut?big?6:2:big?9:3),'시전과 중단');
      check(a.taps.every((b,i)=>b.hits.join()===hits[i].join()),'명중 대상');
      if(mode==='full')check(hits.every(h=>h.length===5),'다섯 명');
      if(mode==='evade')check(hits.map(h=>h.length).join()===(big?'5,5,5,5,5,5,4,4,4':'5,5,4')&&!wet(target)&&!slow(target),'범위 이탈');
      if(mode==='boss')check(!push.length,'강적');
      if(mode==='omit')check(!a.wet.length&&!a.slow.length&&!a.push.length,'사건이 없으면 그리지 않음');
      if(mode==='open')check(push.length===1&&push[0][1]===side*(big?32:16),'빈 길에서 밀림');
      if(mode==='down')check(drops.length===3,'아래쪽 길');
      if(mode==='up')check(drops.length===3,'위쪽 길');
      if(mode==='move')check(drops.length===5&&a.y!==u.y*16+8,'원래 물길');
      if(mode==='full'&&big)check(!!M.solo.akua,'전용 장면');
      if(['empty','shield'].includes(mode))check(!hits.flat().length,'피해 없음');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'끝');
      if(wet(target)||slow(target)){
        const gear=(step=0,pose='')=>pixels(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        const idle=gear();check(idle,'상태 표시');
        if(['full','walk','auto','lite','calm','low','dry','fast','inherit','duel','live'].includes(mode)){
          if(mode==='walk'){
            target.busy=0;target.gauge=100;check(m.step(target,(target.y-1)*m.w+target.x),'실제 이동');
            v.handle(m.drain());check(!w.t&&wet(target),'이동 중 유지');
          }
          w.t=.5;check((gear(1)===gear(2))===v.calmN,'양발');w.t=1;
          target.busy=0;target.gauge=100;m.attack(target,u);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          check((gear(0,'atk')===idle)===v.calmN,'평타 자취');w.lunge=null;
          m.hurt(target,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;
          check((gear(0,'hit')===idle)===v.calmN,'피격 때 손목의 비늘과 그물');
        }
        target.veil=true;check(!gear(),'은신');target.veil=false;check(gear(),'복귀');
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<290;j++){
            m.tick(.05);m.drain();
            check(!!wet(target)===!!target.st.wet&&!!slow(target)===!!target.st.slow,'정확한 만료');
            if(j===150)check(wet(target)&&!slow(target),'늦게 마르는 물');
          }
        }else if(mode==='replace'){
          target.st.wet={...target.st.wet};
          check(!wet(target)&&!!slow(target)===big,'젖음만 교체');delete target.st.slow;
        }else if(mode==='other'){
          target.st.wet.by='other';if(big)target.st.slow.p=2;
        }else if(mode==='dead')target.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else target.st={};
        check(!gear(),'해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='144,0,0,true','금빛 삼지창과 물고기 떼, 큰 파도, 젖음과 둔화, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'akua',[5,10,13,15,16,18,21,24],(mark,labels)=>{
    if(mark===18)L.assert(labels[0].includes('3타씩')&&labels[1].includes('9타씩')&&labels.every(l=>l.includes('1칸 밀침')),'세 타와 아홉 타, 막힌 물길');
  });
};
