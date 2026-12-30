// 기본 두 차례와 각성 세 차례의 실제 여섯 타와 열두 타, 방어가 낮아진 적과 쏜 쪽의 안경을 함께 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','arc'),before=JSON.stringify(save);
    const modes=['full','weak','edge','inherit','arena','live','up','down','calm','lite','low','manual','off','batch','early','late',
      'empty','shield','boss','escape','move','kill','clear','omit','recast','replace','veil','dead','caster','over','reset','expire'];
    let count=0;
    for(const big of [false,true])for(const side of [-1,1])for(const mode of modes){
      const base=D.wiUlt('cyclops',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,why)=>{if(!ok)throw Error([key,side,mode,why].join(' '));};
      const sample=D.skillSample('arc',D.WI.cyclops,key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'cyclops',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:117,hall:true,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-o.x-1;m.place(o);});
      }
      if(mode==='edge'){
        foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        m.moveTo(u,side===1?m.w-2:1,4);m.moveTo(foes[0],u.x+side,4);
      }
      if(mode==='weak')u.hp=Math.floor(u.mhp*.39);
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:side,f=foes[0],x=u.x,y=u.y;
      if(mode==='empty'||dy)foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(dy)m.moveTo(f,u.x,u.y+dy);
      foes.forEach((o,j)=>{
        o.hp=o.mhp=mode==='kill'&&j?1:1e6;
        if(mode==='boss')o.role='boss';
        if(mode==='shield')o.buffs.shd={t:10,p:1e6};
      });
      Object.assign(u,{busy:0,uc:100,gauge:100,mmp:999,mp:999,cd:{},face:side});
      if(mode==='live')u.skills=[key];
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:36,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.time=v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=224;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.liveDuel=mode==='live';v.calmN=mode==='calm';v.lite=mode==='lite';
      v.lowFx=mode==='low';v.fxK=mode==='manual'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const w=v.vu[u.id],wear=()=>M.worn(v,w),scar=o=>M.worn(v,v.vu[o.id],'splinter');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4093+1);
        return sum;
      }
      m.drain();v.skClock();check(m.cast(u,key,{x:x+dx,y:y+dy},mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.garnet,fx=v.skfx.filter(p=>p.a===a);
      const draw=k=>pixels(()=>fx.forEach(p=>{if(p.L===k)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      check(a===c.motionState&&a.big===big&&a.dx===dx&&a.dy===dy&&c.id===base&&D.SKFX[base].motion,'등록과 방향');
      check(X.KINDS[D.WI_DOOM_FX.kinds.cyclops]&&D.WI_VFX.doom_cyclops.cast===D.SKFX[base].cast,'전용 그림 연결');
      const plan=big?[180,361,541,721,902,1082,1263,1443,1623,1804,1984,2164]:[274,547,821,1095,1368,1642];
      check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'0.901,0.901,1.802':'1.276,1.559'),'피해 배율');
      if(mode==='weak'||mode==='full')check(a.cracked===(mode==='weak'),'안경에 난 금');
      if(mode==='edge')check(a.len===16,'지도 끝 한 칸');
      check(a.times.map(t=>Math.round(t*1000)).join()===plan.join(),'박자');
      const start=draw(1),cancel=mode==='early'||mode==='late'||mode==='move';
      check(!!start===(mode!=='off')&&fx.length===(mode==='off'?0:v.calmN?1:2),'준비');
      u.veil=true;check(!draw(1),'은신');u.veil=false;
      const taps=[],push=[],broken=[],frames=[];
      for(let i=1;i<=85;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===23)u.dead=true;
        if(mode==='escape'&&i===9)m.moveTo(f,1,1);
        if(mode==='move'&&i===23){m.moveTo(u,1,1);w.x=w.tx=w.y=w.ty=1;}
        const dt=mode==='batch'&&i===1?2.3:i<=2?.02:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='buff');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const t=a.times[taps.length];check(m.t>=t-1e-6&&m.t<t+dt+.00001,'박자 시각');taps.push({hits:[],blocks:[]});
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type===(u.dtype||'phys'))taps.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)taps.at(-1).blocks.push(e.id);
          if(e.t==='buff'&&e.s==='def'&&e.p<0&&!['clear','recast'].includes(mode))broken.push(e.id);
          if(e.t==='knock'){
            const z=v.vu[e.id],sx=(e.x-z.tx)*16,sy=(e.y-z.ty)*16;
            if(sx||sy)push.push([e.id,sx,sy]);
          }
        }
        if(ev.some(e=>e.last))for(const h of ev.slice())if(h.t==='buff'&&h.s==='def'){
          if(mode==='recast')ev.push({...h});
          if(mode==='clear'){delete m.byId[h.id].buffs.def;ev.push({t:'buffEnd',id:h.id,s:'def'});}
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&!cancel&&start&&mode!=='batch')check((start===draw(1))===v.calmN,'준비 동작');
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&a.taps.every((b,j)=>['hits','blocks'].every(k=>b[k].map(h=>h.id).join()===taps[j][k].join())),'명중과 방패');
        if(!a.end)check(!wear()&&!foes.some(scar),'방어 감소 전');
        if(a.cut)check(!a.end&&!draw(1)&&!draw(0)&&!w.cast&&!w.skp&&!v.scenes.length&&!v.ultDim,'중단');
        if(mode==='full')frames.push(draw(1));
        if(!a.end)continue;
        check(a.end.at===v.gclk&&a.end.push.map(h=>[h.id,h.dx,h.dy]).join()===push.join(),'밀린 칸');
        if(v.calmN)check(!draw(0)&&draw(1)===start&&!v.shake&&!v.scenes.length,'움직임 줄이기');
        if(mode==='full'){
          check(draw(0)&&draw(1)&&a.len===96&&a.shots.length===(big?3:2),'안경을 올려 쏜 횟수와 길이');
          check(push.length===1&&push[0][1]===side*16,'울타리 앞 한 칸만');
          const clock=v.gclk;v.gclk+=.17;const spread=draw(1);
          v.lite=v.lowFx=true;check(draw(1)!==spread,'자동 절약');
          v.skillPreview=true;check(draw(1)===spread,'두 기술 구경');
          v.fxK=.55;check(draw(1)!==spread,'직접 줄인 효과');
          v.fxK=1;v.skillPreview=v.lite=v.lowFx=false;v.gclk=clock;
          if(big){
            const p=v.scenes[0],t0=p.t,tail=k=>pixels(()=>{p.t=p.before+p.span*k;M.draw(v,g,1);p.t=t0;});
            check(tail(.36)&&tail(.36)!==tail(.6),'접히는 안경테');
            for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.4),'안경 절약');v[k]=false;}
          }
        }
      }
      count++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!draw(0)&&!draw(1),'종료');
      if(cancel){
        check(!wear()&&!foes.some(scar)&&!push.length&&!!taps.length===(mode!=='early'),'중단 뒤 흔적');
        continue;
      }
      check(taps.length===plan.length&&a.x===x*16+8&&a.y===y*16+6,'고정한 줄과 타수');
      if(mode==='full')check(taps.every(h=>h.hits.length===5)&&broken.length===(big?5:0),'줄에 선 적');
      if(mode==='full')check(frames.every(Boolean)&&new Set(frames).size===frames.length,'박자마다 달라지는 빛줄기');
      if(mode==='shield'||mode==='empty')check(taps.every(h=>!h.hits.length&&h.blocks.length===(mode==='shield'?5:0)),'막힘과 빈 칸');
      if(mode==='boss')check(!push.length,'보스');
      if(mode==='escape')check(taps[0].hits.includes(f.id)&&!taps.at(-1).hits.includes(f.id)&&!scar(f),'이탈');
      if(mode==='live'||mode==='arena')check(push.length===1&&push[0][1]===side*32,'전당 두 칸 밀기 '+push);
      check(a.broken.join()===broken.join()&&!!wear()===!!broken.length&&foes.every(o=>!!scar(o)===broken.includes(o.id)),'갑옷 약화');
      if(!wear())continue;
      const first=m.byId[broken[0]],z=v.vu[first.id],sign=first.buffs.def;
      check(big&&sign.t===10&&sign.p===Math.round(-25/(mode==='boss'?2:1)),'약화 수치');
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
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='128,0,0,true','안경과 방어 약화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'cyclops',[5,7,10,12,13,16,19,21,24,27,29,33,36],(n,t)=>{
    if(n===29)L.assert(t[0]==='5명 · 6타씩 · 1칸 밀침'&&t[1]==='5명 · 12타씩 · 1칸 밀침','안경 여섯 타와 열두 타 '+t);
  });
};
