// 주먹이 나가는 자리, 마지막 발자국, 발목과 손목 거울의 수명을 실제 사건과 견준다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv),save=D.G.save=D.newSave('한울','cle'),before=JSON.stringify(save);
    const cases=['full','arena','live','inherit','lite','low','still','off','early','cut','batch','shield','empty','leave',
      'kill','boss','immune','strong','recast','noJump','spent','near','reset','over','expire','cleanse','change','dead','caster','veil'];
    let count=0;
    for(const big of [false,true])for(const face of [-1,1])for(const mode of cases){
      const base=D.wiUlt('hyungseok',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,why)=>{if(!ok)throw Error([key,face,mode,why].join(' '));};
      const s=D.skillSample('cle',D.WI.hyungseok,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      const duel=mode==='arena'||mode==='live';
      if(duel){
        const d=D.arenaDuel(u,u,{seed:41,hall:true,live:mode==='live'});
        m=d.sim;u=face<0?d.B:d.A;foes=[face<0?d.A:d.B];m.moveTo(d.A,5,4);m.moveTo(d.B,6,4);
      }else if(face<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      Object.assign(u,{face,uc:100,gauge:100,mp:999,mmp:999,busy:0,cd:{},dtype:'phys'});
      for(const o of foes){
        o.hp=o.mhp=1e6;o.gauge=mode==='near'?4:mode==='spent'?0:90;
        if(mode==='shield')o.buffs.shd={t:8,p:1e6};
        if(mode==='immune')o.fx={immune:{slow:true}};
        if(mode==='strong')o.st.slow={p:1,t:9,by:'other'};
        if(mode==='boss')o.role='boss';
      }
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.skReset();v.vu={};v.sim=m;v.tele={};v.sfxT={};v.ultDim=null;v.time=v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.calmN=mode==='still';v.lowFx=mode==='low';v.lite=mode==='lite';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      function ink(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pixels=g.getImageData(0,0,v.W,v.H).data;let sum=0;
        for(let j=0;j<pixels.length;j+=4)sum+=(pixels[j]+pixels[j+2]+pixels[j+3])*(j%4093+1);
        return sum;
      }
      m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.mirrorfist,fx=v.skfx.filter(o=>o.a===a),w=v.vu[u.id];
      const wear=()=>M.worn(v,w),snare=o=>M.worn(v,v.vu[o.id],'snare');
      const draw=l=>ink(()=>fx.forEach(p=>{if(l===p.L)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      check(a===c.motionState&&a.big===big&&a.s===face&&a.hitType==='magic'&&D.SKFX[base].motion,'손목 거울과 기공');
      const first=draw(1),hits=[],chips=[],slow=[];let jump,blocks=0;
      check(!!first===(mode!=='off')&&fx.length===(mode==='off'?0:v.calmN?1:2),'준비');
      u.veil=true;check(!draw(1),'숨은 시전자');u.veil=false;
      if(mode==='empty')foes.forEach(o=>o.veil=true);
      if(mode==='kill')foes[0].hp=1;
      if(mode==='noJump')m.pass=()=>false;
      if(mode==='near')v.vu[foes[0].id].x+=70;
      for(let i=1;i<=58;i++){
        if(i===1&&mode==='early'||i===5&&mode==='cut')u.dead=true;
        if(i===5&&mode==='leave')foes[0].veil=true;
        const dt=i===1&&mode==='batch'?1.4:i===1?.025:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='recast')ev.push(...ev.filter(e=>e.t==='status'&&e.s==='slow'));
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const due=a.times[hits.length];check(m.t>=due-1e-6&&m.t<due+dt+.0001,'박자');hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic')hits.at(-1).push(e.id);
          if(e.t==='shd'&&e.v>0)blocks++;
          if(e.t==='status'&&e.s==='slow'&&mode!=='recast'&&mode!=='strong')slow.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)chips.push([e.id,-e.v]);
          if(e.t==='blink'&&e.id===u.id)jump={x:e.x*16+8,y:e.y*16+8};
        }
        v.handle(ev);v.skFrame(dt);
        if(first&&i===1&&mode!=='batch'&&!u.dead)check((draw(1)===first)===v.calmN,'준비 동작');
        if(!ev.length)continue;
        check(JSON.stringify(hits)===JSON.stringify(a.taps.map(b=>b.hits)),'실제 명중 순서');
        if(!a.end)check(!wear()&&!foes.some(snare),'둔화 전');
        if(a.cut)check(!a.end&&!draw(0)&&!draw(1)&&!w.cast&&!w.skp&&!v.scenes.length&&!v.ultDim,'중단');
        if(!a.end)continue;
        check(a.end.at===v.gclk&&JSON.stringify(a.jump)===JSON.stringify(jump),'뛰어간 자리');
        check(a.chips.map(h=>[h.id,h.n]).join()===chips.join()&&a.end.drain===chips.reduce((n,z)=>n+z[1],0),'실제 차감량');
        if(v.calmN)check(!draw(0)&&!draw(1)&&!v.shake,'움직임 줄이기');
        if(mode==='full'){
          check(jump&&draw(0)&&draw(1),'순간이동과 주먹');
          const clock=v.gclk;v.gclk+=.16;const mid=draw(1);
          v.lite=v.lowFx=true;check(mid&&draw(1)!==mid,'절약');
          v.skillPreview=true;check(draw(1)===mid,'미리 보기');
          v.lite=v.lowFx=v.skillPreview=false;v.gclk=clock;
          if(big){
            const p=v.scenes[0],at=p.t,tail=t=>ink(()=>{p.t=p.before+t*p.span;M.draw(v,g,1);p.t=at;});
            check(tail(.28)&&tail(.28)!==tail(.63),'금빛 조각');
            for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.3),'조각 절약');v[k]=false;}
          }
        }
        if(mode==='noJump')check(!jump&&!draw(0),'이동 없이');
        if(mode==='near')check(a.end.x<v.W&&a.end.points.some(h=>h.x===a.end.x&&h.y===a.end.y),'몰려 있는 적에게 마지막 주먹');
      }
      const cancel=mode==='early'||mode==='cut';count++;
      check(cancel===a.cut&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!draw(0)&&!draw(1),'마무리');
      if(cancel){check(!slow.length&&!wear()&&!jump&&(mode==='early'?!hits.length:!!hits.length),'중단 뒤');continue;}
      check(hits.length===(big?12:4)&&a.taps.reduce((n,b)=>n+b.blocks.length,0)===blocks,'명중과 방패');
      if(duel||mode==='full')check(hits.every(h=>h.length===(duel?1:5))&&slow.length===(duel?1:5),'명중 수');
      if(mode==='shield'||mode==='empty')check(!hits.flat().length&&slow.length===(mode==='empty'?0:5),'막힘');
      if(mode==='leave'||mode==='kill')check(slow.length===4&&!snare(foes[0]),'자리를 떠난 적');
      if(['immune','recast','strong'].includes(mode))check(!slow.length,'다른 둔화');
      if(!big||mode==='spent')check(!chips.length,'금빛 조각 없음');
      if(big&&['full','near'].includes(mode))check(chips.length===5&&chips.every(z=>z[1]===(mode==='near'?4:25)),'깎인 양');
      check(slow.join()===a.slow.join()&&!!wear()===!!slow.length&&foes.every(o=>!!snare(o)===slow.includes(o.id)),'손목과 발목');
      if(!wear())continue;
      const target=m.byId[slow[0]],mark=target.st.slow;
      check(mark.t===(big?7:5)*(mode==='boss'?.5:1)&&mark.p===0,'실제 둔화 시간');
      if(['full','still','inherit','arena','live','lite','low'].includes(mode))for(const z of [w,v.vu[target.id]]){
        const facing=z.u.face,art=(pose='',step=0)=>ink(()=>M.dress(g,z===w?wear():snare(target),z,v,88,72,true,'',pose,step,3));
        z.t=1;z.lunge=z.hit=null;const idle=art(),o=z.u;
        if(mode==='full'){
          o.busy=0;o.gauge=100;
          const dest=[m.w,-m.w,1,-1].map(d=>o.y*m.w+o.x+d).find(k=>m.pass('foot',k%m.w,Math.floor(k/m.w))&&!m.occ[k]);
          check(dest!=null&&m.step(o,dest),'실제 걸음');v.handle(m.drain());check(z.t===0,'걷는 중');
        }
        z.t=.5;const left=art('',1),right=art('',2);
        o.busy=0;o.gauge=100;m.attack(o,z===w?target:u);v.handle(m.drain());check(z.lunge,'평타');o.face=facing;
        z.lunge.t=.5;const atk=art('atk');z.lunge=null;m.hurt(o,3,z===w?target:u,{type:'phys'});v.handle(m.drain());
        check(z.hit,'피격');z.hit.t=.5;const hit=art('hit');z.hit=null;
        check(idle&&new Set([idle,left,right,atk,hit]).size===(v.calmN?1:5),'거울의 움직임 '+o.id+' '+[idle,left,right,atk,hit]);
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<150;j++){m.tick(.05);m.drain();check(!!wear()===!!target.st.slow&&!!snare(target)===!!target.st.slow,'둔화 수명');}
      }else if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else{
        if(mode==='caster'){u.dead=true;check(!wear()&&snare(target),'시전자 사망');}
        if(mode==='veil'){target.veil=true;check(!snare(target)&&wear(),'은신 중');target.veil=false;check(snare(target),'다시 등장');}
        for(const [i,id] of slow.entries()){
          const o=m.byId[id];
          if(mode==='change')o.st.slow.by='other';
          else if(mode==='dead')o.dead=true;
          else if(mode==='inherit')o.st.slow={...o.st.slow};
          else delete o.st.slow;
          check(!snare(o)&&!!wear()===(!u.dead&&i+1<slow.length),'마지막 발목 거울');
        }
      }
      check(!wear()&&!foes.some(snare),'모두 해제');
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='120,0,0,true','거울 주먹과 둔화, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'hyungseok',[5,6,8,10,12,13,15,18,22],(mark,labels)=>{
    if(mark===6)L.assert(labels[0]==='5명 · 2타씩'&&labels[1]==='5명 명중','첫 두 주먹');
    if(mark===10)L.assert(labels[0]==='5명 · 4타씩 · 5명 둔화'&&labels[1]==='5명 · 6타씩','올려 치기');
    if(mark===22)L.assert(labels[0]==='5명 · 4타씩 · 5명 둔화'&&labels[1]==='5명 · 12타씩 · 5명 둔화','거울이 깨진 뒤');
  });
};
