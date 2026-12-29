// 두 차례 칼을 긋는 동안 실제로 닿은 적과, 두 번째 박자에 방어가 오른 사람을 따로 센다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('한울','inf'),before=JSON.stringify(save),v=new D.View(cv);
    const modes=['full','inherit','arena','live','up','down','off','calm','lite','low','batch','early','late',
      'empty','shield','boss','zero','small','leave','move','edge','strong','strongSelf','omit','recast',
      'clear','replace','veil','dead','caster','over','reset','expire','stray'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('luke',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const sample=D.skillSample('inf',D.WI.luke,key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy'),team=m.live('ally');
      if(mode==='arena'||mode==='live'){
        const duel=D.arenaDuel(u,u,{seed:117,hall:true,live:mode==='live'});
        m=duel.sim;u=side<0?duel.B:duel.A;foes=[side<0?duel.A:duel.B];team=[u];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-o.x-1;m.place(o);});
      }
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:side,f=foes[0],pal=team[1];
      if(mode==='empty'||dy)foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(dy)m.moveTo(f,u.x,u.y+dy);
      if(mode==='edge')m.moveTo(pal,u.x,u.y-3);
      if(mode==='strong')pal.buffs.def={p:80,t:30};
      if(mode==='strongSelf')u.buffs.def={p:80,t:30};
      foes.forEach(o=>{
        o.hp=o.mhp=1e6;o.gauge=mode==='zero'?0:mode==='small'?6:77;
        if(mode==='shield')o.buffs.shd={t:12,p:1e6};
        if(mode==='boss')o.role='boss';
      });
      Object.assign(u,{busy:0,uc:100,gauge:100,mmp:999,mp:999,cd:{},face:side,dtype:'phys'});
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:46,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.time=v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=192;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.calmN=mode==='calm';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const w=v.vu[u.id],gear=o=>M.worn(v,v.vu[o.id],o===u?'attire':'plate');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4093+1);
        return sum;
      }
      m.drain();v.skClock();check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.stonehilt,fx=v.skfx.filter(p=>p.a===a);
      const draw=k=>pixels(()=>fx.forEach(p=>{if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      check(a===c.motionState&&a.big===big&&a.dx===dx&&a.dy===dy&&c.id===id&&D.SKFX[id].motion,'등록과 방향');
      const total=big?6:2,start=draw(1),cancel=mode==='early'||mode==='late';
      check(a.times.length===total&&a.times.at(-1)===(big?.328:1.01),'실제 타수와 시간');
      check(D.SKILLS[id].eff.filter(h=>h.t==='dmg').every(h=>h.type==='magic'&&h.m===(big?1.5:1.2)),'마법 타격');
      check(!!start===(mode!=='off')&&fx.length===(mode==='off'?0:v.calmN?1:2),'준비');
      u.veil=true;check(!draw(1),'은신');u.veil=false;
      const taps=[],party=[],loss=[];
      for(let i=1;i<=62;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?5:13))u.dead=true;
        if(mode==='leave'&&i===(big?5:13))m.moveTo(f,1,1);
        if(mode==='move'&&i===(big?5:13))m.moveTo(u,u.x,u.y+3);
        const dt=mode==='batch'&&i===1?1.2:i<=2?.02:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='buff');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const t=a.times[taps.length];check(m.t>=t-1e-6&&m.t<t+dt+.00001,'박자 시각');
            taps.push({hits:[],blocks:[]});
          }
          const b=taps.at(-1);
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic')b.hits.push(e.id);
          if(e.t==='shd'&&e.v>0)b.blocks.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss.push([e.id,-e.v]);
          if(e.t==='buff'&&e.s==='def'&&!['clear','recast'].includes(mode))party.push(e.id);
        }
        if(ev.some(e=>e.last)){
          for(const h of ev.slice())if(h.t==='buff'&&h.s==='def'){
            if(mode==='recast')ev.push({...h});
            if(mode==='clear'){delete m.byId[h.id].buffs.def;ev.push({t:'buffEnd',id:h.id,s:'def'});}
          }
          if(mode==='stray'){
            ev.splice(ev.findIndex(h=>h.last)+1,0,{t:'hit',id:f.id,by:f.id,type:'magic',v:3},{t:'gauge',id:f.id,by:f.id,v:-18});
            ev.push({t:'gauge',id:f.id,by:u.id,v:-17});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&!cancel&&start&&mode!=='batch')check((start===draw(1))===v.calmN,'준비 동작');
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&a.taps.every((b,j)=>['hits','blocks'].every(k=>
          b[k].map(h=>h.id).join()===taps[j][k].join())),'타격 순서와 방패');
        if(!a.end)check(!team.some(gear),'방어 전');
        if(a.cut)check(!a.end&&!draw(1)&&!draw(0)&&!w.cast&&!w.skp&&!v.scenes.length&&!v.ultDim,'중단');
        if(!a.end)continue;
        if(v.calmN)check(!draw(0)&&!draw(1)&&!v.shake,'움직임 줄이기');
        if(mode==='full'){
          const main=draw(1);check(main&&main!==start&&draw(0)&&a.len===(big?96:80),'칼과 자국');
          const clock=v.gclk;v.gclk+=.16;const spread=draw(1);
          v.lite=v.lowFx=true;check(draw(1)!==spread,'절약');
          v.skillPreview=true;check(draw(1)===spread,'미리 보기');
          v.skillPreview=v.lite=v.lowFx=false;v.gclk=clock;
          if(big){
            const p=v.scenes[0],t0=p.t,tail=k=>pixels(()=>{p.t=p.before+p.span*k;M.draw(v,g,1);p.t=t0;});
            const z=tail(.36);check(z&&z!==tail(.6),'바위를 거둔다');
            for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.4),'간소화');v[k]=false;}
          }
        }
      }
      count++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!draw(0)&&!draw(1),'종료');
      if(cancel){
        check(!team.some(gear)&&!a.party.length,'중단 뒤 흔적');
        if(mode==='late')check(taps.length&&taps.length<total,'도중 중단');
        continue;
      }
      check(taps.length===total&&a.end.loss.map(h=>[h.id,h.n]).join()===loss.join(),'횟수와 게이지');
      if(mode==='full')check(taps.every(b=>b.hits.length===5)&&party.length===3,'줄에 선 적과 곁의 아군');
      if(mode==='shield'||mode==='empty')check(!taps.some(b=>b.hits.length),'막힘과 빈 칸');
      if(mode==='leave')check(taps.at(-1).hits.length===4,'이탈');
      if(mode==='move')check(taps.at(-1).hits.length===5&&!gear(pal),'시전자 이동');
      if(mode==='edge')check(!!gear(pal)===big,'거리 차이');
      if(['full','boss','small','zero'].includes(mode))
        check(loss.length===(big&&mode!=='zero'?5:0)&&loss.every(h=>h[1]===(mode==='boss'?15:mode==='small'?6:30)),'실제 게이지 손실');
      check(a.party.join()===party.join()&&team.every(o=>!!gear(o)===party.includes(o.id)),'강화 대상을 확인한다');
      if(['full','calm','lite','low','inherit','arena','live'].includes(mode))for(const o of team.slice(0,2)){
        const z=v.vu[o.id],art=(pose='',step=0)=>pixels(()=>M.dress(g,gear(o),z,v,88,72,true,'',pose,step,3));
        check(gear(o).buff===o.buffs.def&&o.buffs.def.p===(big?30:20)&&o.buffs.def.t===(big?14:12),'실제 방어');
        o.face=f.x>o.x?1:-1;z.hit=z.lunge=null;z.t=1;const idle=art();
        if(mode==='full'){
          o.busy=0;o.gauge=100;check(m.step(o,(o.y-1)*m.w+o.x),'실제 걸음');
          v.handle(m.drain());check(!z.t&&z.ty===o.y,'걷는 중');
        }
        z.t=.5;const left=art('',1),right=art('',2);
        o.busy=0;o.gauge=100;m.attack(o,f);v.handle(m.drain());check(z.lunge,'평타');
        z.lunge.t=.5;const attack=art('atk');z.lunge=null;
        m.hurt(o,3,f,{type:'phys'});v.handle(m.drain());check(z.hit,'피격');
        z.hit.t=.5;const hit=art('hit');z.hit=null;
        check(idle&&new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'걸음과 평타, 피격');
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<310;j++){m.tick(.05);m.drain();check(team.every(o=>!!gear(o)===!!o.buffs.def),'만료 시간');}
      }else if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else{
        if(mode==='caster'){u.dead=true;check(!gear(u)&&gear(pal),'시전자 사망 뒤 동료의 방어');}
        if(mode==='veil'){pal.veil=true;check(!gear(pal)&&gear(u),'은신 중');pal.veil=false;check(gear(pal),'재등장');}
        for(const o of team){
          if(mode==='replace')o.buffs.def={...o.buffs.def};
          else if(mode==='dead')o.dead=true;
          else delete o.buffs.def;
          check(!gear(o),'개별 해제');
        }
      }
      check(!team.some(gear),'모두 해제');
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='136,0,0,true','빛 칼의 두 동작과 방어, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'luke',[5,6,7,8,10,13,15,18,21,24],(n,t)=>{
    if(n===21)L.assert(t[0]==='5명 · 2타씩 · 3명 방어 강화'&&t[1]==='5명 · 6타씩 · 3명 방어 강화','도감 방어 '+t);
  });
};
