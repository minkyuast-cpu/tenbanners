// 아홉 타가 한 묶음에 들어오거나 도중에 적이 자리를 바꿔도 맞은 사람에게만 매듭을 묶는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('달','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','lite','low','calm','off','early','late','move','swap','immune','strong','slow',
      'mark','shield','partial','boss','wall','vertical','clean','replace','repeat','dead','win','reset','turn','expire','veil','cure'];
    let count=0;
    for(const big of [false,true])for(const face of [-1,1])for(const mode of modes){
      const key=D.wiUlt('catwoman',big),inherit=['inherit','live'].includes(mode),id=inherit?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,face,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,foes,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:key,wiShow:'catwoman',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:47,hall:true,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=face>0?d.A:d.B;foes=[face>0?d.B:d.A];
        m.moveTo(foes[0],u.x+face*2,u.y);
      }else{
        const s=D.skillSample('arc',D.WI.catwoman,id,true);m=s.sim;rows=s.rows;
        u=m.byId[m.heroId];foes=m.live('enemy');
        if(face<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      if(mode==='wall'||mode==='vertical'){
        foes.forEach(o=>m.unplace(o));
        foes.forEach((o,i)=>{
          o.x=mode==='wall'?(face<0?0:m.w-1):u.x+i-2;o.y=mode==='wall'?i+1:1;m.place(o);
        });
      }
      foes.forEach(o=>{
        o.face=-face;o.hp=o.mhp=1e6;
        if(mode==='immune')o.fx={immune:{slow:true,mark:true}};
        if(mode==='slow'||mode==='mark')o.fx={immune:{[mode]:true}};
        if(mode==='shield'||mode==='partial')o.buffs.shd={p:mode==='partial'?5:1e6,t:14};
        if(mode==='boss')o.role='boss';
        if(mode==='strong')m.addStatus(o,'mark',16,38,'other');
      });
      u.face=face;u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(inherit)u.skills=[id];
      if(!v.map)v.setScene(m,{rows,seed:42,theme:'grass',decor:[],pois:[]});
      v.sim=m;v.skReset();v.vu={};v.time=v.shake=0;v.ultDim=null;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.calmN=mode==='calm';v.lowFx=mode==='low';v.lite=mode==='lite';v.fxK=v.lite?.55:1;
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,id,null,!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.moonlash,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      check(c.id===key&&a.big===big&&D.SKFX[key].motion&&M.solo.catwoman,'전용 동작');
      const targets=a.tiles.map(([x,y])=>m.at(x,y)),f=targets[0],z=v.vu[f.id],extra=foes.find(o=>!targets.includes(o));
      check(targets.length===(duel?1:4)&&fx.length===(mode==='off'?0:2),'목표와 채찍 수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<rgba.length;i+=4)sum+=(rgba[i]+rgba[i-1]+rgba[i-2])*(i%1361+1);
        return sum;
      }
      const draw=L=>pixels(()=>fx.forEach(p=>{if(p.L===L)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const first=draw(1),taps=[],skids=[],wear=()=>M.worn(v,w),cancel=mode==='early'||mode==='late';
      check(!!first===(mode!=='off'),'첫 장면');
      u.veil=true;check(!draw(0)&&!draw(1),'은신 중에는 숨김');u.veil=false;
      if(mode==='veil'){
        const sheet=draw(0);foes.forEach(o=>o.veil=true);
        check(draw(0)!==sheet,'숨은 표적');foes.forEach(o=>o.veil=false);
      }
      function move(o,x,y){
        m.moveTo(o,x,y);const q=v.vu[o.id];q.x=q.tx=x;q.y=q.ty=y;
      }
      let last;
      for(let i=1;i<=100;i++){
        if(mode==='early'&&i===1||mode==='late'&&taps.length===1)u.dead=true;
        if((mode==='move'||mode==='swap')&&taps.length===1&&f.x!==1){
          const x=f.x,y=f.y;move(f,1,1);if(mode==='swap')move(extra,x,y);
        }
        const dt=mode==='batch'&&i===1?2:.025;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        if(mode==='clean'&&ev.some(e=>e.last)){f.st={};ev.push({t:'cleanse',id:f.id});}
        if(mode==='repeat'&&ev.some(e=>e.last))ev.push(...ev.filter(e=>e.t==='status'&&e.id===f.id));
        v.time=m.t;v.skClock();
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.02501,'판정 시각');
            taps.push({at:v.gclk,hits:[],guard:[]});if(h.last)last=h;
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).hits.push(h.id);
          if(h.t==='shd'&&h.v>0)taps.at(-1).guard.push(h.id);
          if(h.t==='knock'){
            const q=v.vu[h.id],dx=16*(h.x-q.tx),dy=16*(h.y-q.ty);
            if(dx||dy)skids.push({id:h.id,x:q.tx*16+8,y:q.ty*16+14,dx,dy});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&first&&!a.cut&&mode!=='batch')check((first===draw(1))===v.calmN,'손잡이 펼치기');
        if(!a.end)check(!a.knots.length&&!wear(),'마지막 전');
        if(!ev.includes(last))continue;
        check(a.end.at===v.gclk&&a.end===a.taps.at(-1),'마지막 박자');
        if(v.calmN)check(!v.shake,'움직임 줄이기');
        if(mode==='full'){
          check(draw(0)&&draw(1),'양쪽 채찍');
          if(big){
            const p=v.scenes[0],old=p.t;
            const end=t=>pixels(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const full=end(.34);check(full&&full!==end(.66),'표식에 초승달');
            f.veil=true;check(end(.34)!==full,'숨은 적');f.veil=false;
          }
        }
      }
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'종료');
      check(JSON.stringify(taps)===JSON.stringify(a.taps)&&taps.length===(cancel?+(mode==='late'):big?9:3),'박자별 명중과 방패');
      check(JSON.stringify(skids)===JSON.stringify(a.skids),'밀친 방향과 거리');
      count++;
      if(cancel){check(!a.end&&!draw(0)&&!draw(1)&&!v.ultDim&&!w.cast,'중단');continue;}
      if(mode==='move'||mode==='swap')check(taps[0].hits.includes(f.id)&&!last.ids.includes(f.id)&&last.ids.includes(extra.id)===(mode==='swap'),'표적 교체');
      if(mode==='shield')check(taps.every(b=>!b.hits.length&&b.guard.length===4),'방패');
      if(mode==='partial')check(taps[0].hits.length===4&&taps[0].guard.length===4,'얇은 방패');
      if(mode==='wall'||mode==='boss')check(!skids.length,'밀리지 않는 상대');
      if(mode==='full')check(skids.length===4&&taps.every(b=>b.hits.length===4),'넷에게 명중');
      let slow=0;
      for(const o of foes){
        const q=v.vu[o.id],foot=M.worn(v,q,'snare'),hand=M.worn(v,q,'seam');
        const status=last.ids.includes(o.id)&&mode!=='immune'&&!(o===f&&(mode==='clean'||mode==='repeat'));
        check(!!foot===(status&&mode!=='slow'),'둔화');
        check(!!hand===(status&&big&&mode!=='mark'&&mode!=='strong'),'표식');
        const scale=o.role==='boss'?.5:1;
        if(foot){slow++;check(foot.full===(big?8:6)*scale,'둔화 시간');}
        if(hand)check(hand.full===8*scale&&o.st.mark.p===20,'표식 시간과 세기');
      }
      check(!!wear()===!!a.knots.length,'손잡이 유지');
      if(!wear())continue;
      if(['full','duel','live','calm','low','lite','mark','slow','inherit'].includes(mode)){
        for(const q of [w,z]){
          const paint=(pose='',step=0)=>pixels(()=>{
            if(q===w)M.dress(g,wear(),w,v,96,76,true,'',pose,step,3);
            else M.drawTraces(g,z,v,96,76,'',pose,step,3);
          });
          q.lunge=q.hit=null;q.t=1;
          const idle=paint();q.t=.5;const left=paint('',1),right=paint('',2);q.t=1;
          q.u.gauge=100;q.u.busy=0;m.attack(q.u,q===w?f:u);v.handle(m.drain());check(q.lunge,'평타');q.lunge.t=.5;
          const strike=paint('atk');q.lunge=null;m.hurt(q.u,3,q===w?f:u,{type:'phys'});v.handle(m.drain());
          check(q.hit,'피격');q.hit.t=.5;
          const frames=[idle,left,right,strike,paint('hit')];
          check(idle&&new Set(frames).size===(v.calmN?1:5),'걸음과 평타와 피격 '+q.u.id+' '+frames.join());
        }
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        m.tick(8.1);check(!f.st.slow&&!f.st.mark,'시간 만료');
      }else if(mode==='cure'){
        for(const o of targets){
          o.busy=0;check(m.cast(o,'cure',o,true)&&m.drain().some(e=>e.t==='cleanse'&&e.id===o.id),'정화');
          check(!!wear()===(o!==targets.at(-1)),'마지막 한 명');
        }
      }else if(mode==='replace')foes.forEach(o=>{for(const k in o.st)o.st[k]={...o.st[k]};});
      else if(mode==='dead')foes.forEach(o=>o.dead=true);
      else if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='turn'){u.dead=true;check(!wear()&&M.worn(v,z,'snare'),'먼저 쓰러진 시전자');foes.forEach(o=>o.st={});}
      else{
        if(mode==='veil'){u.veil=f.veil=true;check(!wear()&&!M.worn(v,z,'snare'),'숨은 적');u.veil=f.veil=false;}
        foes.forEach(o=>delete o.st.mark);
        check(!!wear()===!!slow,'표식이 먼저 풀림');
        foes.forEach(o=>delete o.st.slow);
      }
      check(!wear()&&!M.worn(v,z,'seam')&&!M.worn(v,z,'snare'),'해제');
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='128,0,0,true','네 갈래 채찍, 매듭과 표식, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'catwoman',[5,6,7,8,10,11,12,14,16,19],(n,labels)=>{
    if(n<6)return;
    const hits=[Math.min(3,n-5),n<11?n-5:n===11?7:9];
    L.assert(labels.every((s,i)=>s===(hits[i]===1?'4명 명중':'4명 · '+hits[i]+'타씩')+(hits[i]===(i?9:3)?' · 4명 1칸 밀침':'')),'도감 타수와 밀침 '+n+' '+labels);
  });
};
