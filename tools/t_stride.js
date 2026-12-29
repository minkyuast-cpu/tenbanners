// 직선 돌진과 전열 쪼개기, 발목에 남은 시간과 손목 집게를 실제 판정에서 함께 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const before=JSON.stringify(D.G.save),v=new D.View(cv);
    if(['wi_guest_skat','skat_run','skat_boot'].some(k=>X.KINDS[k]))throw Error('예전 그림');
    const modes=['straight','split','auto','inherit','up','down','sealed','empty','short','early','late','lost',
      'leave','immune','shield','boss','resist','strong','double','clear','omit','batch','calm','lite','low','off',
      'arena','live','caster','replace','owner','dead','reset','over','expire'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const check=(ok,msg)=>{if(!ok)throw Error([big,side,mode,msg].join(' '));};
      const id=D.wiUlt('skat',big),key=mode==='inherit'?D.ascUltSk(id):id,slot=big?'snare':'seam',st=big?'slow':'mark';
      const split=mode==='split'||mode==='auto',s=D.skillSample('cav',D.WI.skat,key,split);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const duel=D.arenaDuel(u,u,{seed:117,hall:true,live:mode==='live'});
        m=duel.sim;u=side<0?duel.B:duel.A;foes=[side<0?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const f=foes[0],dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:side;
      if(dy||mode==='short'||mode==='empty')foes.forEach((o,i)=>m.moveTo(o,1+i,1));
      if(dy)m.moveTo(f,u.x,u.y+dy);
      if(mode==='short'){m.block=[];m.block[u.y*m.w+u.x+3*dx]=1;}
      foes.forEach(o=>{
        o.hp=o.mhp=1e6;
        if(mode==='immune')o.fx={immune:{[st]:true}};
        if(mode==='shield')o.buffs.shd={p:1e6,t:12};
        if(mode==='boss')o.role='boss';
        if(mode==='resist')o.fx={stRes:.35};
        if(mode==='strong')o.st[st]={p:41,t:13,by:'other'};
      });
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:22,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=v.shake=0;v.vu={};v.ultDim=null;v.sfxT={};v.tele={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.sfx=()=>{};v.onScreen=()=>mode!=='off';
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      Object.assign(u,{busy:0,uc:100,gauge:100,face:side,mp:999,mmp:999,cd:{}});
      m.drain();v.skClock();
      if(mode==='auto')u.auto=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.stride,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const wear=()=>M.worn(v,w),tag=o=>M.worn(v,v.vu[o.id],slot);
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let n=0;for(let i=0;i<data.length;i++)n+=data[i]*(i%1993+1);
        return n;
      }
      const draw=layer=>pixels(()=>fx.forEach(p=>{if(p.L===layer)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const first=draw(1),cancel=mode==='early'||mode==='late',at=big?.63:.26;
      check(c.id===id&&a===c.motionState&&a.big===big&&D.SKFX[id].motion&&a.times.join()===String(at),'한 박자 등록');
      check(first?mode!=='off':mode==='off','첫 장면');u.veil=true;check(!draw(1),'은신');u.veil=false;
      check(a.dx===dx&&a.dy===dy&&a.len/16+a.forks.length===a.tiles.length,'방향과 길');
      if(split&&side===1)check(a.len===48&&a.forks.length===2&&a.forks.every(z=>z.u===32&&Math.abs(z.h)===16),'양옆을 길 끝으로 세지 않기');
      if(mode==='sealed')m.pass=()=>false;
      for(let i=1;i<=44;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===Math.ceil(at*20))u.dead=true;
        if(mode==='lost'&&i===3)f.dead=true;
        if(mode==='leave'&&i===3)m.moveTo(f,1,1);
        const dt=mode==='batch'&&i===1?.85:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        const beat=ev.find(e=>e.t==='beat'&&e.qid===c.qid),push=[];
        for(const e of ev)if(e.t==='knock'&&!e.pull){
          const z=v.vu[e.id];
          if(e.x!==z.tx||e.y!==z.ty)push.push([e.id,(e.x-z.tx)*16,(e.y-z.ty)*16]);
        }
        if(beat&&mode==='double')ev.push({t:'status',s:st,id:f.id});
        if(beat&&mode==='clear'){delete f.st[st];ev.push({t:'cleanse',id:f.id});}
        v.handle(ev);v.skFrame(dt);
        if(a.cut){check(!draw(1)&&!draw(0)&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length&&!wear()&&!foes.some(tag),'중단');continue;}
        if(!a.end){
          check(!beat&&!wear()&&!foes.some(tag),'공격 전');
          if(i===2&&first)check((first===draw(1))===v.calmN,'준비 동작');
        }
        if(!beat)continue;
        const b=a.end;
        check(b.at===v.gclk&&b.at>=at-1e-6&&b.at<at+dt,'공격 시각');
        const ids=(test)=>ev.filter(test).map(e=>e.id).join();
        check(b.hits.map(h=>h.id).join()===ids(e=>e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='phys'),'실제 명중');
        if(big&&b.hits.length){
          let d=b.hits.reduce((r,h)=>r+(h.x-a.x)*dx+(h.y-a.y)*dy,0)/b.hits.length;
          check(Math.abs(a.sole-d)<.001,'실제 맞은 무리 위에 장화');
        }
        check(b.blocks.map(h=>h.id).join()===ids(e=>e.t==='shd'&&e.v>0),'방패');
        check(b.push.map(h=>[h.id,h.dx,h.dy]).join()===push.join(),'실제 밀림');
        const dash=ev.find(e=>e.t==='leap'&&e.id===u.id&&e.dash);
        check(dash?a.land.x===dash.x*16+8&&a.land.y===dash.y*16+14:!a.land,'실제 착지');
        if(mode==='short')check(Math.abs(a.land.x-a.x)===32,'장애물 앞 착지');
        if(mode==='sealed')check(!a.land,'빈 칸 없음');
        if(split&&side===1)check(push.length===4&&push.every(([,x,y])=>Math.abs(x)+Math.abs(y)===(big?32:16)),'네 방향으로 밀기');
        if(mode==='straight'){
          check(b.hits.length===5&&a.len===96&&draw(1)&&draw(0),'여섯 칸과 적 다섯');
          const full=draw(1);v.lowFx=v.lite=true;check(draw(1)!==full,'절약');
          v.skillPreview=true;check(draw(1)===full,'구경');v.lowFx=v.lite=v.skillPreview=false;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.3)&&tail(.3)!==tail(.7),'개미가 모이는 곳');
            u.veil=true;check(!tail(.4),'끝동작 숨기기');u.veil=false;
          }
        }
        if(v.calmN){
          const t=v.gclk,r=draw(1);v.gclk+=.12;
          check(r&&r===draw(1)&&!draw(0)&&!v.shake,'정지 장면');v.gclk=t;
        }
        if(mode==='immune')check(!a.linked.length,'면역');
        for(const o of foes){
          const yes=ev.some(e=>e.t==='status'&&e.id===o.id&&e.s===st)&&mode!=='strong'&&
            !(o===f&&(mode==='clear'||mode==='double'));
          check(!!tag(o)===yes&&a.linked.includes(o.id)===yes,'상태 주인');
          if(yes){
            const span=(big?6:8)*(mode==='boss'?.5:mode==='resist'?.65:1);
            check(tag(o).full===o.st[st].t&&tag(o).a===a,'상태 연결');
            if(!['arena','live'].includes(mode))check(Math.abs(tag(o).full-span)<1e-6,'줄어든 시간');
          }
        }
      }
      count++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(0)&&!draw(1),'여운 정리');
      check(a.cut===cancel&&a.taps.length===(cancel?0:1)&&!!wear()===!!a.linked.length,'판정과 장비');
      if(!wear())continue;
      const active=m.byId[a.linked[0]],z=v.vu[active.id];
      if(['straight','calm','lite','inherit','arena','live'].includes(mode))for(const h of [w,z]){
        const paint=(pose='',step=0)=>pixels(()=>M.dress(g,h===w?wear():tag(active),h,v,88,72,true,'',pose,step,3));
        const opponent=h===w?active:u;
        if(opponent.x!==h.u.x)h.u.face=opponent.x>h.u.x?1:-1;
        h.t=1;h.lunge=h.hit=null;const idle=paint();
        if(h===z){
          const sign=active.st[st],t=sign.t;sign.t*=.18;
          check((paint()===idle)===v.calmN,'남은 시간으로 줄어드는 빛');sign.t=t;
        }
        if(mode==='straight'){
          h.u.busy=0;h.u.gauge=100;
          check(m.step(h.u,(h.u.y+1)*m.w+h.u.x),'걸음');v.handle(m.drain());check(!h.t,'걸음 시작');
        }
        h.t=.5;const left=paint('',1),right=paint('',2);
        h.u.busy=0;h.u.gauge=100;m.attack(h.u,opponent);v.handle(m.drain());check(h.lunge,'평타');
        h.lunge.t=.5;const atk=paint('atk');h.lunge=null;
        m.hurt(h.u,3,opponent,{type:'phys'});v.handle(m.drain());check(h.hit,'피격');
        h.hit.t=.5;const hit=paint('hit');h.hit=null;
        check(idle&&new Set([idle,left,right,atk,hit]).size===(v.calmN?1:5),'걷기, 평타, 피격 '+[h.u.id,idle,left,right,atk,hit]);
      }
      active.veil=true;check(!tag(active)&&wear(),'숨은 적');active.veil=false;
      if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<185;j++){m.tick(.05);m.drain();check(!!wear()===!!active.st[st]&&!!tag(active)===!!active.st[st],'실제 만료');}
      }else{
        if(mode==='caster'){u.dead=true;check(!wear()&&tag(active),'시전자가 쓰러진 뒤');}
        for(const [j,id] of a.linked.entries()){
          const o=m.byId[id];
          if(mode==='replace')o.st[st]={...o.st[st]};
          else if(mode==='owner')o.st[st].by='other';
          else if(mode==='dead')o.dead=true;
          else delete o.st[st];
          check(!tag(o)&&!!wear()===(!u.dead&&j+1<a.linked.length),'마지막 표식과 둔화');
        }
      }
      check(!wear()&&!foes.some(tag),'장비 해제');
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='140,0,0,true','개미와 장화, 전열 쪼개기와 표식, 둔화 '+report);
  await require('./skill-replay')(page,shot,L,'skat',[5,6,7,8,9,10,11,12,13,15,18,23],(mark,labels)=>{
    if(mark===23)L.assert(labels[0].includes('4명 1칸 밀침')&&labels[1].includes('4명 2칸 밀침'),'양옆까지 네 명');
  });
};
