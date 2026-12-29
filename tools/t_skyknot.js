// 달려드는 세 타와 빛을 모으는 일곱 타. 유인으로 물러난 자리와 느려진 발의 매듭을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','cav'),before=JSON.stringify(save);
    const modes=['full','up','down','inherit','arena','live','resist','immune','strong','calm','lite','low','manual','off','batch','early','late',
      'empty','shield','boss','escape','move','kill','clear','omit','recast','replace','veil','dead','caster','over','reset','expire'];
    let count=0;
    for(const big of [false,true])for(const side of [-1,1])for(const mode of modes){
      const base=D.wiUlt('jjangi',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,why)=>{if(!ok)throw Error([key,side,mode,why].join(' '));};
      const sample=D.skillSample('cav',D.WI.jjangi,key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'jjangi',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:117,hall:true,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-o.x-1;m.place(o);});
      }
      const f=foes[0],x=u.x,y=u.y;
      if(side<0&&u.side==='enemy')u.aggro=true;
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:side;
      if(mode==='empty'||dy)foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(dy)m.moveTo(f,u.x,u.y+dy);
      foes.forEach((o,j)=>{
        o.hp=o.mhp=mode==='kill'&&j?1:1e6;
        if(mode==='resist')o.fx={...o.fx,stRes:.35};
        if(mode==='immune')o.fx={...o.fx,immune:{slow:1}};
        if(mode==='strong')o.st.slow={p:4,by:'old',t:13};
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
      const w=v.vu[u.id],wear=()=>M.worn(v,w),scar=o=>M.worn(v,v.vu[o.id],'snare');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4093+1);
        return sum;
      }
      m.drain();v.skClock();check(m.cast(u,key,{x:x+dx,y:y+dy},mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.sky,fx=v.skfx.filter(p=>p.a===a);
      const draw=k=>pixels(()=>fx.forEach(p=>{if(p.L===k)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      check(a===c.motionState&&a.big===big&&a.dx===dx&&a.dy===dy&&c.id===base&&D.SKFX[base].motion,'등록과 방향');
      const plan=big?[247,494,741,988,1235,1482,1729]:[91,183,274];
      check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'3.1':'2.4'),'피해 배율');
      check(a.times.map(t=>Math.round(t*1000)).join()===plan.join(),'박자');
      const start=draw(1),cancel=mode==='early'||mode==='late'||big&&mode==='move';
      check(!!start===(mode!=='off')&&fx.length===(mode==='off'?0:2),'준비');
      u.veil=true;check(!draw(1),'은신');u.veil=false;
      const taps=[],push=[],linked=[],frames=[];let land,ride;
      for(let i=1;i<=80;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?17:5))u.dead=true;
        if(mode==='escape'&&i===(big?12:5))m.moveTo(f,1,1);
        if(big&&mode==='move'&&i===14){m.moveTo(u,1,1);w.x=w.tx=w.y=w.ty=1;}
        const dt=mode==='batch'&&i===1?1.9:i<=2?.02:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const t=a.times[taps.length];check(m.t>=t-1e-6&&m.t<t+dt+.00001,'박자 시각');taps.push({hits:[],blocks:[]});
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type===(u.dtype||'phys'))taps.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)taps.at(-1).blocks.push(e.id);
          if(e.t==='status'&&e.s==='slow'&&!['clear','recast','strong'].includes(mode))linked.push(e.id);
          if(e.t==='ride'&&e.id===u.id)ride=e;
          if(e.t==='leap'&&e.id===u.id)land={x:e.x*16+8,y:e.y*16+12,back:!!e.back};
          if(e.t==='knock'){
            const z=v.vu[e.id],sx=(e.x-z.tx)*16,sy=(e.y-z.ty)*16;
            if(sx||sy)push.push([e.id,sx,sy]);
          }
        }
        if(ev.some(e=>e.last))for(const h of ev.slice())if(h.t==='status'&&h.s==='slow'){
          if(mode==='recast')ev.push({...h});
          if(mode==='clear'){delete m.byId[h.id].st.slow;ev.push({t:'cleanse',id:h.id});}
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&!cancel&&start&&mode!=='batch')check((start===draw(1))===v.calmN,'준비 동작');
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&a.taps.every((b,j)=>['hits','blocks'].every(k=>b[k].map(h=>h.id).join()===taps[j][k].join())),'명중과 방패');
        if(!a.end)check(!wear()&&!foes.some(scar),'둔화 전');
        if(a.cut)check(!a.end&&!draw(1)&&!draw(0)&&!w.cast&&!w.skp&&!v.scenes.length&&!v.ultDim,'중단');
        if(mode==='full')frames.push(draw(1));
        if(!a.end)continue;
        check(a.end.at===v.gclk&&a.end.push.map(h=>[h.id,h.dx,h.dy]).join()===push.join(),'밀린 칸');
        if(v.calmN){
          const clock=v.gclk,front=draw(1),back=draw(0);v.gclk+=.2;
          check(front===draw(1)&&back===draw(0)&&!v.shake&&!v.scenes.length,'동작 줄이기');v.gclk=clock;
        }
        if(mode==='full'){
          check(draw(0)&&draw(1),'발자국과 강아지');
          check(push.length===(big?1:0)&&push.every(h=>Math.abs(h[1])+Math.abs(h[2])===16),'마지막 적 한 칸 '+push);
          check((side===1)===(ride?.kind==='bait')&&JSON.stringify(land)===JSON.stringify(a.land),'유인과 착지');
          const clock=v.gclk;v.gclk+=.17;const spread=draw(1);
          v.lite=v.lowFx=true;check(draw(1)!==spread,'자동 절약');
          v.skillPreview=true;check(draw(1)===spread,'두 기술 구경');
          v.fxK=.55;check(draw(1)!==spread,'직접 줄인 효과');
          v.fxK=1;v.skillPreview=v.lite=v.lowFx=false;v.gclk=clock;
          if(big){
            const p=v.scenes[0],t0=p.t,tail=k=>pixels(()=>{p.t=p.before+p.span*k;M.draw(v,g,1);p.t=t0;});
            check(tail(.36)&&tail(.36)!==tail(.6),'돌아오는 막대');
            for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.4),'막대 절약');v[k]=false;}
          }
        }
      }
      count++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!draw(0)&&!draw(1),'종료');
      if(cancel){
        check(!wear()&&!foes.some(scar)&&!push.length&&!!taps.length===(mode!=='early'),'중단 뒤 흔적');
        continue;
      }
      check(taps.length===plan.length&&a.x===x*16+8&&a.y===y*16+6,'시전 위치와 타수');
      if(mode==='full')check(taps.every(h=>h.hits.length===5)&&linked.length===5,'줄에 선 적');
      if(mode==='full')check(frames.every(Boolean)&&new Set(frames).size===frames.length,'세 발과 일곱 발');
      if(mode==='shield'||mode==='empty')check(taps.every(h=>!h.hits.length&&h.blocks.length===(mode==='shield'?5:0)),'막힘과 빈 칸');
      if(mode==='boss')check(!push.length,'보스');
      if(mode==='escape')check(taps[0].hits.includes(f.id)&&!taps.at(-1).hits.includes(f.id)&&!scar(f),'이탈');
      if(mode==='live'||mode==='arena')check(push.length===(big?1:0)&&(!big||push[0][1]===side*16),'전당 한 칸 밀기 '+push);
      check(a.slow.slice().sort().join()===linked.slice().sort().join()&&!!wear()===!!linked.length&&foes.every(o=>!!scar(o)===linked.includes(o.id)),'둔화 연결');
      if(!wear())continue;
      const first=m.byId[linked[0]],z=v.vu[first.id],sign=first.st.slow;
      check(sign.p===0&&Math.abs(sign.t-(big?7:5)*(mode==='boss'?.5:mode==='resist'?.65:1))<1e-6,'둔화 시간 '+sign.t);
      if(mode==='full')check(a.calls.length===5&&foes.every(o=>o.hate===u.id&&Math.abs(o.hateT-a.end.at-(big?6:5))<1e-6),'도발 시간');
      if(['full','calm','lite','low','inherit','arena','live'].includes(mode))for(const t of [w,z]){
        const art=(pose='',step=0)=>pixels(()=>M.dress(g,t===w?wear():scar(first),t,v,88,72,true,'',pose,step,3));
        t.u.face=(t===w?first.x:u.x)>t.u.x?1:-1;
        t.hit=t.lunge=null;t.t=1;const idle=art();
        if(mode==='full'){
          const o=t.u;o.busy=0;o.gauge=100;
          // 유인 뒤에도 추격할 수 있게 가까운 빈칸부터 고른다.
          const j=o.y*m.w+o.x,other=t===w?first:u;
          const distance=k=>Math.abs(other.x-k%m.w)+Math.abs(other.y-Math.floor(k/m.w));
          const to=[j+m.w,j-m.w,j-1,j+1].sort((a,b)=>distance(a)-distance(b))
            .find(k=>!m.occ[k]&&m.stepCost(o,k)>0&&m.stepCost(o,k)<=o.gauge);
          check(to!=null&&m.step(o,to),'실제 걸음 '+[o.id,j,to,o.gauge,m.paced(o)]);
          v.handle(m.drain());check(!t.t&&t.ty===o.y&&t.tx===o.x,'걷는 중');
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
        for(let j=0;j<220;j++){m.tick(.05);m.drain();check(!!wear()===!!first.st.slow&&!!scar(first)===!!first.st.slow,'약화 시간');}
      }else if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else{
        if(mode==='caster'){u.dead=true;check(!wear()&&scar(first),'시전자 사망');}
        if(mode==='veil'){first.veil=true;check(!scar(first)&&wear(),'은신 중');first.veil=false;check(scar(first),'재등장');}
        for(const [i,id] of linked.entries()){
          const o=m.byId[id];
          if(mode==='replace')o.st.slow={...o.st.slow};
          else if(mode==='dead')o.dead=true;
          else delete o.st.slow;
          check(!scar(o)&&!!wear()===(!u.dead&&i+1<linked.length),'남은 적');
        }
      }
      check(!wear()&&!foes.some(scar),'모두 해제');
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='132,0,0,true','흰 강아지와 둔화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'jjangi',[5,6,8,10,12,15,19,22,24,26,32],(n,t)=>{
    if(n===10)L.assert(t[0]==='5명 · 3타씩 · 5명 둔화','강아지 세 타 '+t);
    if(n===24)L.assert(t[1]==='5명 · 7타씩 · 1칸 밀침','빛줄기 일곱 타 '+t);
  });
};
