// 한 칸씩 조여도 막판에 적이 빠져나가면 집게가 걸리지 않는다. 서로 다른 두 약화가 풀리는 순서까지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const summary=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('눈금','mag'),before=JSON.stringify(save);
    const modes=['full','inherit','duel','calm','lite','auto','batch','early','late','move','immune','strong','boss',
      'clean','away','off','veil','expire','replace','dead','win','reset','mark','slow','shield','zero','low','wall','vertical','repeat','turn','cure'];
    let n=0;
    for(const big of [false,true])for(const face of [-1,1])for(const mode of modes){
      const key=D.wiUlt('reed',big),id=mode==='inherit'?D.ascUltSk(key):key,s=D.skillSample('mag',D.WI.reed,id,true);
      const check=(ok,msg)=>{if(!ok)throw Error([id,face,mode,msg].join(' '));};
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
      if(mode==='duel'){
        const d=D.arenaDuel(u,u,{live:1,seed:473});m=d.sim;
        u=face>0?d.A:d.B;f=face>0?d.B:d.A;foes=[f];m.moveTo(f,u.x+face*2,u.y);
      }else if(face<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      if(mode==='wall'){
        foes.forEach((o,j)=>m.moveTo(o,j+1,1));
        m.moveTo(u,face>0?m.w-7:6,4);m.moveTo(f,u.x+6*face,4);
      }
      if(mode==='vertical')m.moveTo(f,u.x,u.y-2);
      const aim={x:f.x,y:f.y};
      if(mode==='boss')f.role='boss';
      foes.forEach(o=>{
        o.face=-face;o.gauge=mode==='zero'?0:mode==='low'?7:100;o.hp=o.mhp=1e6;
        if(mode==='immune')o.fx={immune:{slow:true,mark:true}};
        if(mode==='slow'||mode==='mark')o.fx={immune:{[mode]:true}};
        if(mode==='shield')o.buffs.shd={t:14,p:1e6};
      });
      if(mode==='strong')m.addStatus(f,'mark',16,38,'other');
      u.busy=0;u.mp=u.mmp=999;u.gauge=u.uc=100;u.face=face;u.cd={};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',pois:[],decor:[],seed:42});
      v.skReset();v.sim=m;v.time=v.shake=0;v.vu={};v.tele={};v.ultDim=null;v.sfxT={};
      for(const k of ['parts','rings','floats','shapes','lights','lines','projs'])v[k]=[];
      v.W=cv.width=192;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.lowFx=mode==='auto';v.lite=mode==='lite';v.fxK=v.lite?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(m.cast(u,id,aim,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.rule,w=v.vu[u.id],z=v.vu[f.id],fx=v.skfx.filter(p=>p.a===a);
      check(c.id===key&&a.big===big&&D.SKFX[key].motion&&M.solo.reed,'전용 동작');
      check(D.WI_VFX.doom_reed.cast===D.SKFX[key].cast&&X.KINDS[D.WI_DOOM_FX.kinds.reed],'전용 그림');
      check(a.x===aim.x*16+8&&a.y===aim.y*16+8&&a.tiles.length===(mode==='wall'?9:13),'겨눈 칸');
      check(fx.length===(mode==='off'?0:v.calmN?1:2),'조각 수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<rgba.length;i+=4)sum+=(rgba[i]+rgba[i-1]+rgba[i-2])*(i%1361+1);
        return sum;
      }
      const draw=L=>pixels(()=>fx.forEach(p=>{if(p.L===L)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const first=draw(1),hits=[],wear=()=>M.worn(v,w),cancel=mode==='early'||mode==='late';
      check(!!first===(mode!=='off'),'첫 장면');
      u.veil=true;check(!draw(0)&&!draw(1),'은신 중에는 숨김');u.veil=false;
      let drain=0;
      for(let i=1;i<=78;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?18:8))u.dead=true;
        if(mode==='move'&&i===(big?17:8)){m.moveTo(f,1,1);m.moveTo(u,u.x,u.y+1);}
        if(mode==='away'&&i===1)foes.forEach((o,j)=>m.moveTo(o,j+1,1));
        const dt=mode==='batch'&&i===1?2.4:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        if(mode==='clean'&&ev.some(e=>e.last)){f.st={};ev.push({t:'cleanse',id:f.id});}
        if(mode==='repeat'&&ev.some(e=>e.last))ev.push(...ev.filter(e=>e.t==='status'&&e.id===f.id));
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.05001,'판정 시각');
            hits.push([]);
          }
          if(h.t==='hit'&&h.type==='magic'&&h.v>0&&h.by===u.id)hits.at(-1).push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v<0)drain-=h.v;
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&first&&!a.cut&&mode!=='batch')check((first===draw(1))===v.calmN,'집게를 펴는 동작');
        check(a.taps.length===hits.length&&a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'박자별 명중');
        if(a.cut)check(!a.end&&!draw(0)&&!draw(1)&&!v.scenes.length&&!v.ultDim&&!w.cast,'중단');
        if(!a.end)check(!a.slow.length&&!a.mark.length&&!wear(),'마지막 전');
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end.at===v.gclk&&a.end===a.taps.at(-1)&&a.end.drain===drain,'마지막 박자와 게이지');
        if(v.calmN)check(!draw(0)&&!draw(1)&&!v.shake,'움직임 줄이기');
        if(mode==='full'||mode==='zero'){
          check(draw(0)&&draw(1),'두 겹의 접자');
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(mode==='zero'?!tail(.27):tail(.27)&&tail(.27)!==tail(.63),'게이지 조각');
            for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.4),'눈금 절약');v[k]=false;}
          }
        }
      }
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'종료');
      check(hits.length===(cancel?big&&mode==='late'?3:0:big?4:1),'타수');
      n++;if(cancel)continue;
      if(mode==='move')check(!hits.at(-1).includes(f.id)&&(!big||hits[0].includes(f.id)),'마지막에 빠진 적');
      if(mode==='shield')check(hits.every(row=>!row.length),'방패');
      if(mode==='full'||mode==='boss'||mode==='low'||mode==='zero'){
        const spent=mode==='zero'?0:mode==='low'?7:big?45:30;
        check(drain===5*spent-(mode==='boss'?Math.ceil(spent/2):0),'실제 게이지 감소 '+drain);
      }
      for(const o of foes){
        const q=v.vu[o.id],foot=M.worn(v,q,'snare'),hand=M.worn(v,q,'seam');
        const inRange=a.tiles.some(([x,y])=>x===o.x&&y===o.y);
        const status=inRange&&mode!=='immune'&&!(o===f&&(mode==='clean'||mode==='repeat'));
        check(!!foot===(status&&mode!=='slow')&&!!foot===a.slow.includes(o.id),'발의 둔화');
        check(!!hand===(status&&big&&mode!=='mark'&&!(mode==='strong'&&o===f))&&!!hand===a.mark.includes(o.id),'손목 표식');
        const scale=o.role==='boss'?.5:1;
        if(foot)check(foot.full===(big?12:9)*scale,'둔화 시간');
        if(hand)check(hand.full===8*scale&&o.st.mark.p===20,'표식 시간과 세기');
      }
      check(!!wear()===!!(a.slow.length||a.mark.length),'접자 유지');
      if(!wear())continue;
      if(['full','duel','calm','auto','lite','mark','slow','inherit'].includes(mode)){
        for(const q of [w,z]){
          const paint=(pose='',step=0)=>pixels(()=>{
            if(q===w)M.dress(g,wear(),w,v,96,76,true,'',pose,step,3);
            else M.drawTraces(g,z,v,96,76,'',pose,step,3);
          });
          q.lunge=q.hit=null;
          const idle=paint(),left=paint('',1),right=paint('',2);
          q.u.gauge=100;q.u.busy=0;m.attack(q.u,q===w?f:u);v.handle(m.drain());check(q.lunge,'평타');q.lunge.t=.5;
          const strike=paint('atk');q.lunge=null;m.hurt(q.u,3,q===w?f:u,{type:'phys'});v.handle(m.drain());
          check(q.hit,'피격');q.hit.t=.5;
          const frames=[idle,left,right,strike,paint('hit')];
          check(idle&&new Set(frames).size===(v.calmN?1:5),'걸음과 평타와 피격 '+q.u.id+' '+frames.join());
        }
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let i=0;i<251;i++){
          m.tick(.05);m.drain();
          check(!!M.worn(v,z,'snare')===!!f.st.slow&&!!M.worn(v,z,'seam')===!!f.st.mark,'몸의 약화 만료');
          check(!!wear()===!!(f.st.slow||f.st.mark),'마지막 약화 만료');
        }
      }else if(mode==='cure'){
        for(const o of foes){
          o.busy=0;check(m.cast(o,'cure',o,true)&&m.drain().some(e=>e.t==='cleanse'&&e.id===o.id),'정화');
          check(!!wear()===(o!==foes.at(-1)),'마지막 한 명');
        }
      }else if(mode==='replace')foes.forEach(o=>{for(const k in o.st)o.st[k]={...o.st[k]};});
      else if(mode==='dead')foes.forEach(o=>o.dead=true);
      else if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='turn'){u.dead=true;check(!wear()&&M.worn(v,z,'snare'),'먼저 쓰러진 시전자');foes.forEach(o=>o.st={});}
      else{
        if(mode==='veil'){u.veil=f.veil=true;check(!wear()&&!M.worn(v,z,'snare'),'숨은 적');u.veil=f.veil=false;}
        foes.forEach(o=>delete o.st.mark);
        check(!!wear()===!!a.slow.length,'표식이 먼저 풀림');
        foes.forEach(o=>delete o.st.slow);
      }
      check(!wear()&&!M.worn(v,z,'seam')&&!M.worn(v,z,'snare'),'해제');
    }
    return [n,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(summary.join()==='128,0,0,true','집게, 표식과 둔화, 저장 '+summary);
  await require('./skill-replay')(page,shot,L,'reed',[6,9,10,11,13,16,17,19,23,27],(n,labels)=>{
    if(n===27)L.assert(labels[0]==='5명 명중 · 5명 둔화'&&labels[1]==='5명 · 4타씩 · 5명 표식','도감 타수와 표식 '+labels);
  });
};
