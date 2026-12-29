// 돌진의 타수, 끝 칸이 막혔을 때 밀린 거리, 적마다 따로 풀리는 방어 약화와 장비를 대조한다.
'use strict';
module.exports=async(page,L,spec)=>{
  const result=await page.evaluate(({who,kind,countByTier,range,pushByTier})=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const cls=D.WI[who].cls,save=D.G.save=D.newSave('한울',cls),before=JSON.stringify(save),v=new D.View(cv);
    const modes=['full','inherit','arena','live','up','down','calm','lite','low','off','batch','early','late',
      'empty','shield','boss','leave','kill','clear','omit','recast','replace','veil','dead','caster','over','reset','expire'];
    let count=0;
    for(const big of [false,true])for(const side of [-1,1])for(const mode of modes){
      const base=D.wiUlt(who,big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,why)=>{if(!ok)throw Error([key,side,mode,why].join(' '));};
      const sample=D.skillSample(cls,D.WI[who],key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const duel=D.arenaDuel(u,u,{seed:117,hall:true,live:mode==='live'});
        m=duel.sim;u=side<0?duel.B:duel.A;foes=[side<0?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-o.x-1;m.place(o);});
      }
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:side,f=foes[0];
      if(mode==='empty'||dy)foes.forEach((o,i)=>m.moveTo(o,1,i+1));
      if(dy)m.moveTo(f,u.x,u.y+dy);
      foes.forEach((o,j)=>{
        o.hp=o.mhp=mode==='kill'&&j?1:1e6;
        if(mode==='boss')o.role='boss';
        if(mode==='shield')o.buffs.shd={t:10,p:1e6};
      });
      Object.assign(u,{busy:0,uc:100,gauge:100,mmp:999,mp:999,cd:{},face:side});
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:36,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.time=v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=192;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.calmN=mode==='calm';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const w=v.vu[u.id],wear=()=>M.worn(v,w),scar=o=>M.worn(v,v.vu[o.id],'splinter');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4093+1);
        return sum;
      }
      m.drain();v.skClock();check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.motionState,fx=v.skfx.filter(p=>p.a===a);
      const draw=k=>pixels(()=>fx.forEach(p=>{if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      check(a===c[kind]&&a.big===big&&a.dx===dx&&a.dy===dy&&c.id===base&&D.SKFX[base].motion,'등록과 방향');
      const total=countByTier[+big],start=draw(1),cancel=mode==='early'||mode==='late';
      check(!!start===(mode!=='off')&&fx.length===(mode==='off'?0:v.calmN?1:2),'준비');
      u.veil=true;check(!draw(1),'은신');u.veil=false;
      const taps=[],push=[],broken=[];let land,blocks=0;
      for(let i=1;i<=50;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(total===1?3:9))u.dead=true;
        if(mode==='leave'&&i===(total===1?2:9))m.moveTo(f,1,1);
        const dt=mode==='batch'&&i===1?1.2:i<=2?.02:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='buff');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const t=a.times[taps.length];check(m.t>=t-1e-6&&m.t<t+dt+.00001,'박자 시각');taps.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type===(u.dtype||'phys'))taps.at(-1).push(e.id);
          if(e.t==='shd'&&e.v>0)blocks++;
          if(e.t==='buff'&&e.s==='def'&&e.p<0&&!['clear','recast'].includes(mode))broken.push(e.id);
          if(e.t==='knock'){
            const z=v.vu[e.id],x=(e.x-z.tx)*16,y=(e.y-z.ty)*16;
            if(x||y)push.push([e.id,x,y]);
          }
          if(e.t==='leap'&&e.id===u.id&&e.dash)land={x:e.x*16+8,y:e.y*16+6};
        }
        if(ev.some(e=>e.last)){
          for(const h of ev.slice())if(h.t==='buff'&&h.s==='def'){
            if(mode==='recast')ev.push({...h});
            if(mode==='clear'){delete m.byId[h.id].buffs.def;ev.push({t:'buffEnd',id:h.id,s:'def'});}
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&!cancel&&start&&mode!=='batch')check((start===draw(1))===v.calmN,'준비 동작');
        if(mode==='full'&&kind==='wingheel'&&big&&i===12){
          const mid=draw(1),clock=v.gclk;v.gclk+=.15;
          check(mid&&mid!==draw(1)&&!wear()&&!a.end,'두 충격 사이의 뒤축');v.gclk=clock;
        }
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&a.taps.every((b,j)=>b.hits.map(h=>h.id).join()===taps[j].join()),'타격 순서');
        if(!a.end)check(!wear()&&!foes.some(scar),'방어 감소 전');
        if(a.cut)check(!a.end&&!draw(1)&&!draw(0)&&!w.cast&&!w.skp&&!v.scenes.length&&!v.ultDim,'중단');
        if(!a.end)continue;
        check(a.end.at===v.gclk&&a.end.push.map(h=>[h.id,h.dx,h.dy]).join()===push.join(),'밀린 칸');
        check(JSON.stringify(a.land)===JSON.stringify(land),'돌진 끝');
        if(v.calmN)check(!draw(0)&&!draw(1)&&!v.shake,'움직임 줄이기');
        if(mode==='full'){
          check(draw(0)&&draw(1)&&a.len===range*16,'두 그림과 길이');
          if(kind==='wingheel'||kind==='sawtooth'){
            check(land&&push.length===1&&push[0][1]===side*16,'울타리 앞 한 칸만');
            check(a.taps.every(b=>b.reach===range*16),'각 타가 닿은 거리');
          }else check(!land&&!push.length,'막힌 길');
          const clock=v.gclk;v.gclk+=.17;const spread=draw(1);
          v.lite=v.lowFx=true;check(draw(1)!==spread,'절약');
          v.skillPreview=true;check(draw(1)===spread,'미리 보기');
          v.skillPreview=v.lite=v.lowFx=false;v.gclk=clock;
          if(big){
            const p=v.scenes[0],t0=p.t,tail=k=>pixels(()=>{p.t=p.before+p.span*k;M.draw(v,g,1);p.t=t0;});
            check(tail(.36)&&tail(.36)!==tail(.6),'갑옷 파편');
            for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.4),'파편 절약');v[k]=false;}
          }
        }
      }
      count++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!draw(0)&&!draw(1),'종료');
      if(cancel){
        check(!wear()&&!foes.some(scar)&&!land&&!push.length,'중단 뒤 흔적');
        if(mode==='late'&&total>1)check(taps.length&&taps.length<total,'도중 중단');
        continue;
      }
      check(taps.length===total&&a.taps.reduce((t,b)=>t+b.blocks.length,0)===blocks,'방패와 타수');
      if(mode==='full')check(taps.every(h=>h.length===range)&&broken.length===range,'줄에 선 적');
      if(mode==='shield'||mode==='empty')check(!taps.flat().length,'막힘과 빈 칸');
      if(mode==='boss')check(!push.length,'보스');
      if(mode==='leave')check(taps.at(-1).length===range-1&&!scar(f),'이탈');
      if(mode==='live'||mode==='arena'){
        const steps=pushByTier[+big];
        check(land&&push.length===+!!steps&&(!steps||push[0][1]===side*16*steps),'전당 돌진');
      }
      check(a.broken.join()===broken.join()&&!!wear()===!!broken.length&&foes.every(o=>!!scar(o)===broken.includes(o.id)),'갑옷 약화');
      if(!wear())continue;
      const first=m.byId[broken[0]],z=v.vu[first.id],sign=first.buffs.def;
      check(sign.t===(big?10:8)&&sign.p===Math.round((big?-25:-20)/(mode==='boss'?2:1)),'약화 수치');
      if(['full','calm','lite','low','inherit','arena','live'].includes(mode))for(const t of [w,z]){
        const art=(pose='',step=0)=>pixels(()=>M.dress(g,t===w?wear():scar(first),t,v,88,72,true,'',pose,step,3));
        t.u.face=(t===w?first.x:u.x)>t.u.x?1:-1;
        t.hit=t.lunge=null;t.t=1;const idle=art();
        if(mode==='full'){
          const o=t.u;o.busy=0;o.gauge=100;
          check(m.step(o,(o.y+1)*m.w+o.x),'실제 걸음');
          v.handle(m.drain());check(!t.t&&t.ty===o.y,'걷는 중');
        }
        t.t=.5;const left=art('',1),right=art('',2);
        t.u.busy=0;t.u.gauge=100;m.attack(t.u,t===w?first:u);v.handle(m.drain());check(t.lunge,'평타');
        t.lunge.t=.5;const attack=art('atk');t.lunge=null;
        m.hurt(t.u,3,t===w?first:u,{type:'phys'});v.handle(m.drain());check(t.hit,'피격');
        t.hit.t=.5;const hit=art('hit');t.hit=null;
        check(idle&&new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'걸음과 평타, 피격');
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<220;j++){m.tick(.05);m.drain();check(!!wear()===!!first.buffs.def&&!!scar(first)===!!first.buffs.def,'약화 시간');}
      }else if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else{
        if(mode==='caster'){u.dead=true;check(!wear()&&scar(first),'시전자 사망');}
        if(mode==='veil'){first.veil=true;check(!scar(first)&&wear(),'은신 중');first.veil=false;check(scar(first),'재등장');}
        for(const [i,id] of broken.entries()){
          const o=m.byId[id];
          if(mode==='replace')o.buffs.def={...o.buffs.def};
          else if(mode==='dead')o.dead=true;
          else delete o.buffs.def;
          check(!scar(o)&&!!wear()===(!u.dead&&i+1<broken.length),'남은 적');
        }
      }
      check(!wear()&&!foes.some(scar),'모두 해제');
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
  },spec);
  L.assert(result.join()==='112,0,0,true',spec.who+' 돌진과 방어 약화, 저장 '+result);
};
