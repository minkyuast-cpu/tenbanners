// 츠유의 채찍은 여섯 타와 아홉 타. 밀린 물길, 젖은 연잎, 떨어진 행동 게이지를 각각 실제 사건과 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const views=[new D.View(cv),new D.View(cv)],save=D.G.save=D.newSave('비','mar'),before=JSON.stringify(save);
    const modes=['full','inherit','duel','live','auto','lite','calm','low','off','up','down','short','open','batch',
      'cancel','late','move','evade','boss','empty','shield','resist','immune','strong','long','later','wash','other',
      'replace','expire','walk','dead','reset','end','omit','lowGauge','zeroGauge','fallen'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('tsuyu',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),s=D.skillSample('mar',D.WI.tsuyu,key,true),v=views[+duel];
      const vertical=mode==='down'?1:mode==='up'?-1:0;
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:56,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];m.moveTo(d.A,4,4);m.moveTo(d.B,5,4);
      }else{
        if(vertical)foes.slice(0,3).forEach((o,i)=>m.moveTo(o,u.x,u.y+(i+1)*vertical));
        if(mode==='short')m.moveTo(u,m.w-3,1);
        if(mode==='open')foes.slice(1).forEach((o,i)=>m.moveTo(o,i+1,1));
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
        if(mode==='immune')o.fx={immune:{wet:1}};
        if(mode==='strong'||mode==='long')o.st.wet={p:mode==='strong'?1:0,t:28,by:'other'};
        if(mode==='lowGauge'||mode==='zeroGauge')o.gauge=mode==='lowGauge'?9:0;
        o.face=-side;
      });
      const target=foes[0];if(mode==='fallen')target.hp=1;
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='low'||mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;
      check(m.cast(u,key,{x:u.x+(vertical?0:side),y:u.y+vertical},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.rainwhip,actor=v.vu[u.id],w=v.vu[target.id],fx=v.skfx.filter(p=>p.a===a);
      const wet=(o=target)=>M.worn(v,v.vu[o.id],'spray');
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&!wet(),'첫 그림');
      check(a.times.length===(big?9:6)&&a.times.at(-1)===(big?1.97:.856),'박자');
      if(vertical)check(a.angle===vertical*Math.PI/2,'세로 방향');
      else check(a.s===side&&a.len===(Math.min(big?6:5,side<0?u.x:m.w-u.x-1)*16),'조준 '+a.len);
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<data.length;j+=4)sum+=(data[j]+data[j-1])*(j%1993+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),hits=[],push=[],drops=[],loss=[];
      check(!!first===(mode!=='off'),'발동');u.veil=true;check(!draw(),'숨은 시전자');u.veil=false;
      if(mode==='full'){
        const trail=()=>pixels(()=>M.solo.tsuyu.scene(g,{...v.scenes[0],h:.41}));
        check(trail(),'첫 물길');u.veil=true;check(!trail(),'숨은 시전자 자취');u.veil=false;
      }
      const pos=Object.fromEntries(foes.map(o=>[o.id,[o.x,o.y]]));
      for(let i=1;i<=70;i++){
        if(mode==='cancel'&&i===1||mode==='late'&&i===14)u.dead=true;
        if(mode==='move'&&i===14)m.moveTo(u,u.x,2);
        if(mode==='evade'&&i===14)m.moveTo(target,target.x,2);
        const dt=mode==='batch'&&i===1?2.1:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(h=>mode!=='omit'||!['knock','status','gauge'].includes(h.t));
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(v.gclk-a.times[hits.length])<.05001,'판정 시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===a.id&&e.type==='magic'&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='status'&&e.s==='wet'&&mode!=='strong'&&!(e.id===target.id&&['later','wash'].includes(mode)))drops.push(e.id);
          if(e.t==='gauge'&&e.by===a.id&&e.v<0)loss.push([e.id,-e.v]);
          if(e.t==='knock'){
            const [x,y]=pos[e.id];if(e.x!==x||e.y!==y)push.push([e.id,(e.x-x)*16,(e.y-y)*16]);
            pos[e.id]=[e.x,e.y];
          }
        }
        if(ev.some(e=>e.last)){
          if(mode==='later')ev.push({t:'status',id:target.id,s:'wet',re:1});
          if(mode==='wash'){target.st={};ev.push({t:'cleanse',id:target.id});}
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut){
          if(ev.length)check(!a.end&&!draw()&&!actor.cast&&!actor.skp&&!v.ultDim&&!v.scenes.length,'중단');
          continue;
        }
        if(i===2&&first&&mode!=='batch')check((draw()===first)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk,'타격 시각');
        check(!!draw()===(mode!=='off'&&!(a.end&&v.calmN)),'박자마다');
        check(a.taps.flatMap(b=>b.push.map(z=>[z.id,z.dx,z.dy])).join()===push.join(),'실제 밀림');
        if(!a.end){check(!drops.length&&!loss.length&&!wet(),'마지막 전');continue;}
        check(a.end===a.taps.at(-1)&&a.end.loss.map(z=>[z.id,z.n]).join()===loss.join(),'실제 게이지');
        for(const o of foes){
          check(!!wet(o)===drops.includes(o.id),'연잎');
          if(wet(o)&&!duel){
            const k=mode==='resist'?.7:mode==='boss'?.5:1;
            check(wet(o).full===(mode==='long'?28:(big?12:10)*k),'젖은 시간');
          }
        }
        check(!wet(u),'시전자 제외');
        if(mode==='full'){
          check(push.length===(big?3:2)&&drops.length===(big?5:4)&&loss.length===(big?5:0),'막힌 물길');
          if(big){
            const p=v.scenes[0],tail=(t=.47)=>pixels(()=>p.motion(g,p,t,v));
            const r=tail();check(r&&tail(.63)!==r,'빗물을 털고 피는 꽃');
            v.lowFx=true;check(!tail(),'자동 절약');v.lite=v.skillPreview=true;check(tail()===r,'도감에서 끝동작 유지');v.lowFx=v.lite=v.skillPreview=false;
            u.dead=true;check(!tail()&&!draw()&&wet(),'시전자 없이 남는 연잎');u.dead=false;
          }
        }
      }
      const cut=mode==='cancel'||mode==='late';
      check(a.cut===cut&&hits.length===(mode==='cancel'?0:cut?big?2:4:big?9:6),'시전과 중단 '+hits.length);
      check(a.taps.every((b,i)=>b.hits.join()===hits[i].join()),'명중 대상');
      if(mode==='full')check(hits.map(h=>h.length).join()===(big?'5,5,5,5,5,5,5,5,5':'5,5,5,5,4,4'),'다섯 명');
      if(mode==='evade')check(!hits.at(-1).includes(target.id)&&!wet(),'범위 이탈');
      if(mode==='boss')check(!push.length&&loss.every(e=>e[1]===20),'강적');
      if(mode==='lowGauge')check(loss.every(e=>e[1]===9),'남은 게이지만 감소');
      if(mode==='zeroGauge')check(!loss.length,'게이지 바닥');
      if(mode==='omit')check(!drops.length&&!loss.length&&!push.length&&!wet(),'사건이 없으면 그리지 않음');
      if(mode==='open')check(push.length===(big?3:2)&&push.every(e=>e[1]===16*side),'빈 길에서 밀림');
      if(mode==='move')check(drops.length===4&&a.y!==u.y*16+8,'원래 물길');
      if(['empty','shield'].includes(mode))check(!hits.flat().length,'피해 없음');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'끝');
      if(wet()){
        const gear=(step=0,pose='')=>pixels(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        w.hit=w.lunge=null;
        const idle=gear();check(idle,'상태 표시');
        if(['full','walk','auto','lite','calm','low','inherit','duel','live'].includes(mode)){
          if(mode==='walk'){
            target.busy=0;target.gauge=100;check(m.step(target,(target.y-1)*m.w+target.x),'실제 이동');
            v.handle(m.drain());check(!w.t&&wet(),'이동 중 유지');
          }
          w.t=.5;check((gear(1)===gear(2))===v.calmN,'양발');w.t=1;
          target.busy=0;target.gauge=100;m.attack(target,u);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          check((gear(0,'atk')===idle)===v.calmN,'평타 자취');w.lunge=null;
          m.hurt(target,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;
          check((gear(0,'hit')===idle)===v.calmN,'피격 때 연잎');
        }
        target.veil=true;check(!gear(),'은신');target.veil=false;check(gear(),'복귀');
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<250;j++){
            m.tick(.05);m.drain();
            check(!!wet()===!!target.st.wet,'정확한 만료');
          }
        }else if(mode==='replace')target.st.wet={...target.st.wet};
        else if(mode==='other')target.st.wet.by='other';
        else if(mode==='dead')target.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else target.st={};
        check(!gear(),'해제');
      }
      count++;
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='152,0,0,true','츠유의 연못, 빗물, 게이지와 저장 '+report);
  await require('./skill-replay')(page,shot,L,'tsuyu',[2,4,6,9,13,17,20,24,27],(mark,labels)=>{
    if(mark===24)L.assert(labels[0]==='5명 · 최대 6타 · 2명 1칸 밀침'&&labels[1]==='5명 · 8타씩 · 2명 1칸 밀침','마지막 여진 직전');
    if(mark===27)L.assert(labels[0]==='5명 · 최대 6타 · 2명 1칸 밀침'&&labels[1]==='5명 · 9타씩 · 3명 1칸 밀침','여섯 타와 아홉 타, 밀림');
  });
};
