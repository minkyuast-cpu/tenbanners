// 두 번과 네 번의 실제 타격, 마지막에 옮겨 간 칸, 공격을 낮춘 걸쇠를 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','sha'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','cancel','late','up','down','empty','shield','later',
      'auto','lite','calm','off','boss','move','zero','expire','replace','gone','end','reset','lost','shift',
      'partial','omit','caster','follow'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('mystique',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=D.arenaSpec(save,'h');
        Object.assign(spec,{ult:id,wiShow:'mystique',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,live:inherit});
        m=d.sim;rows=D.ARENA.map;u=side<0?d.B:d.A;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        m.moveTo(side<0?d.A:d.B,u.x+side*3,u.y);
      }else{
        const s=D.skillSample('sha',D.WI.mystique,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const targets=m.live(side>0?'enemy':'ally'),f=targets[0];
      const x=u.x,y=u.y;
      u.face=side;f.face=-side;u.busy=0;
      f.hp=f.mhp*=5;f.gauge=85;
      if(mode==='shield')f.buffs.shd={p:1e6,t:7};
      if(mode==='boss')f.role='boss';
      if(mode==='up'||mode==='down')m.moveTo(f,x,y+(mode==='up'?-3:3));
      if(mode==='empty')f.gauge=0;
      if(mode==='partial')f.gauge=13;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,f,!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],q=c.qid,a=c.mirrorscale,w=v.vu[f.id],actor=v.vu[u.id];
      const wear=(z=w)=>M.worn(v,z,'smudge');
      const times=big?[.171,.342,.513,.684]:[.505,1.01],span=times.at(-1);
      check(c.id===id&&a.big===big&&a.target===f.id&&D.SKFX[id].motion,'기술');
      check(a.times.join()===times.join(),'예정 시각 '+a.times);
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%4049+1);
        return sum;
      }
      const art=kind=>paint(()=>{for(const p of v.skfx)if(p.a===a&&(!kind||p.k===kind))D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=art();check(!!first===(mode!=='off'),'거울');
      f.veil=true;check(!art(),'숨은 적');f.veil=false;
      u.veil=true;check(!art(),'숨은 시전자');u.veil=false;
      let jump,drain=0,debuff=false,taps=[],blinks=0;
      for(let i=1;i<=60;i++){
        const dt=mode==='batch'&&i===1?1.2:.05;
        if(mode==='cancel'&&i===1||mode==='late'&&i===Math.ceil(span/.05))u.dead=true;
        if(mode==='lost'&&i===3)f.dead=true;
        if(mode==='follow'&&i===12){
          m.moveTo(f,x+side,y);w.x=w.tx=f.x;w.y=w.ty=f.y;
        }
        if(mode==='shift'&&i===12){
          m.moveTo(u,x,y-1);actor.x=actor.tx=u.x;actor.y=actor.ty=u.y;
        }
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||!['blink','gauge','buff'].includes(e.t));
        if(mode==='later'&&ev.some(e=>e.t==='buff'&&e.s==='atk'&&e.id===f.id)){
          f.buffs.atk={...f.buffs.atk};ev.push({t:'buff',id:f.id,s:'atk',p:f.buffs.atk.p});
        }
        for(const e of ev){
          if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))taps.push({at:v.gclk});
          if(e.t==='hit'&&e.by===u.id&&e.type==='magic'&&e.v>0)taps.at(-1).hit=e.id;
          if(e.t==='blink'&&e.id===u.id){jump=e;blinks++;}
          if(e.t==='gauge'&&e.id===f.id&&e.v<0)drain=-e.v;
          if(e.t==='buff'&&e.id===f.id&&e.s==='atk'&&e.p<0)debuff=mode!=='later';
        }
        v.handle(ev);v.skFrame(dt);
        if(v.calmN&&i===1)check(art()===first&&!v.shake,'동작 줄이기');
        if(a.cut&&ev.length)check(!art()&&!v.ultDim&&!actor.cast&&!v.scenes.length&&!a.end,'중단');
        if(m.t<span)check(!a.end&&!wear()&&!a.jump&&!a.drain,'막타 전');
        if(!ev.some(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse')))continue;
        check(taps.length===a.taps.length&&a.taps.at(-1).at===v.gclk,'타격 시각');
        if(mode!=='off')check(art(),'비늘과 날');
        if(!a.end){
          if(v.calmN)check(art()===first,'동작 줄이기 정지');
          continue;
        }
        check(a.end===a.taps.at(-1)&&m.t>=span&&m.t<span+dt,'마지막 타격');
        if(mode==='omit')check(!art('mirrorFan'),'이동이 없는 경우');
        if(mode==='full'){
          const at=v.gclk;v.gclk+=.21;const fan=art('mirrorFan');v.gclk+=.48;
          const open=art('mirrorFan');check(fan&&open&&open!==fan,'거울이 부채가 됨');
          v.lowFx=v.lite=v.skillPreview=true;check(art('mirrorFan')===open,'구경 중 자동 절약');
          v.lowFx=v.lite=v.skillPreview=false;v.gclk=at;
          if(big){
            const p=v.scenes[0],old=p.t;
            const bits=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,1);p.t=old;});
            const r=bits(.4);check(r&&bits(.65)!==r,'유리 조각');
            for(const flag of ['calmN','lowFx','lite']){
              v[flag]=true;check(!bits(.4),'절약');v[flag]=false;
            }
          }
        }
      }
      const cut=['cancel','late','lost'].includes(mode);
      check(a.cut===cut&&taps.length===(cut?mode==='late'?times.length-1:0:times.length),'중단과 타수');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      check(a.taps.every((b,j)=>b.hit===taps[j].hit&&b.at===taps[j].at),'대상과 시각');
      if(mode==='follow')check(a.end.x===f.x*16+8&&a.taps[0].x!==a.end.x,'옮긴 표적');
      check(a.drain===drain&&!!a.jump===!!jump,'게이지와 이동');
      if(jump)check(blinks===1&&a.jump.x===x*16+8&&a.jump.y===(y-(mode==='shift'?1:0))*16+9&&
        a.jump.tx===jump.x*16+8&&a.jump.ty===jump.y*16+9,'출발과 착지');
      if(mode==='full')check(jump&&drain===(big?40:0)&&taps.every(b=>b.hit===f.id),'타격과 이동');
      if(mode==='empty'||mode==='partial')check(drain===(mode==='partial'&&big?13:0),'남은 게이지');
      if(mode==='shield')check(!taps.some(b=>b.hit)&&wear(),'피해가 막혀도 남은 약화');
      check(!!wear()===debuff&&!wear(actor)&&!targets.slice(1).some(o=>wear(v.vu[o.id])),'공격 약화 대상');
      if(debuff){
        const b=f.buffs.atk;
        check(b.p===Math.round((big?-35:-30)/(mode==='boss'?2:1))&&b.t===(big?12:10),'약화 수치와 시간');
        const gear=(step=0,pose='')=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        w.hit=null;const idle=gear();check(idle,'걸쇠');
        if(['full','move','calm','auto','lite'].includes(mode)){
          if(mode==='move'){
            f.gauge=100;f.busy=0;check(m.step(f,(f.y-1)*m.w+f.x),'실제 이동');
            v.handle(m.drain());check(!w.t&&wear(),'이동 중 유지');
          }
          w.t=.5;const walk=gear(1),back=gear(2);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());
          check(w.lunge,'평타 시작');w.lunge.t=.5;const atk=gear();w.lunge=null;
          m.hurt(f,2,u,{type:'phys'});v.handle(m.drain());
          check(w.hit,'다시 맞음');w.hit.t=.5;
          check(new Set([idle,walk,back,atk,gear()]).size===(v.calmN?1:5),'양발과 공격과 피격');
        }
        f.veil=true;check(!gear(),'숨기');f.veil=false;check(gear(),'다시 나타나기');
        if(mode==='gone')w.gone=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='zero')f.buffs.atk.p=0;
        else if(mode==='caster'){u.dead=true;check(wear(),'시전자 사망 뒤 약화');delete f.buffs.atk;}
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<245;j++){
            m.tick(.05);m.drain();check(!!wear()===!!f.buffs.atk,'만료 '+j);
          }
        }else if(mode==='replace')f.buffs.atk={...f.buffs.atk};
        else delete f.buffs.atk;
        check(!gear(),'풀린 약화');
      }
      count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='120,0,true','두 모습과 전당, 중단, 공격 약화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'mystique',[5,7,8,10,12,15,17,19,22,25],(mark,labels)=>{
    labels.forEach((t,i)=>{
      const n=(i?[7,8,10,12]:[10,15]).filter(k=>mark>=k).length;
      L.assert((!n||t.includes(n===1?'1명 명중':n+'연타'))&&t.includes('1명 공격 약화')===(mark>=(i?12:15)),'판정 '+mark);
    });
  });
};
