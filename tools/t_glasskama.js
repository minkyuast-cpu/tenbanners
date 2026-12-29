// 고스트의 마법 타격과 실제로 들어온 회복, 사슬이 풀리는 순간을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const who='ghost',kind='glasskama';
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const cls=D.WI[who].cls,save=D.newSave('한울',cls),before=JSON.stringify(save),v=new D.View(cv);
    const modes=['full','inherit','arena','live','up','down','calm','lite','low','off','batch','early','late',
      'empty','shield','boss','leave','kill','clear','omit','recast','replace','veil','dead','caster','over','reset','expire',
      'cap','partial','zero','lowGauge','magic','resist','immune','strong','stray','sealed'];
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
        o.gauge=mode==='zero'?0:mode==='lowGauge'?7:75;
        o.hp=o.mhp=mode==='kill'&&j?1:1e6;
        if(mode==='immune')o.fx={...o.fx,immune:{slow:1}};
        if(mode==='resist')o.fx={...o.fx,stRes:.35};
        if(mode==='strong')o.st.slow={t:13,p:4,by:'old'};
        if(mode==='boss')o.role='boss';
        if(mode==='shield')o.buffs.shd={t:10,p:1e6};
      });
      Object.assign(u,{busy:0,uc:100,gauge:100,mmp:999,mp:999,cd:{},face:side});
      if(mode==='magic')u.dtype='phys';
      u.mhp=1e5;u.hp=mode==='cap'?u.mhp:mode==='partial'?u.mhp-3:1e4;
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:36,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.time=v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=192;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.calmN=mode==='calm';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const w=v.vu[u.id],wear=()=>M.worn(v,w),scar=o=>M.worn(v,v.vu[o.id],'snare');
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

      const total=big?9:4,start=draw(1),cancel=mode==='early'||mode==='late',cap=mode==='cap';
      check(a.times.length===total&&a.times.at(-1)===(big?.382:.512),'실제 타수와 시간');
      check(D.WI_VFX.doom_ghost.cast===D.SKFX[base].cast&&D.skfx.KINDS[D.WI_DOOM_FX.kinds.ghost],'전용 등록');
      check(D.SKILLS[base].eff.filter(h=>h.t==='dmg').every(h=>h.type==='magic'&&h.drain===(big?.4:.3)),'마법과 흡수');
      check(!!start===(mode!=='off')&&fx.length===(mode==='off'?0:v.calmN?1:2),'준비');
      if(mode==='full'){
        const data=g.getImageData(0,0,v.W,v.H).data;
        let cool=0,hot=0;
        for(let i=0;i<data.length;i+=4){
          if(data[i]===52&&data[i+1]===232&&data[i+2]===255)cool++;
          if(data[i]===255&&data[i+1]===56&&data[i+2]===127)hot++;
        }
        check(cool>0&&!!hot===big,'두 번째 낫은 각성 때만');
      }
      u.veil=true;check(!draw(1),'은신');u.veil=false;
      if(mode==='sealed')m.pass=()=>false;
      const taps=[],slow=[],hp=u.hp;
      let land;
      for(let i=1;i<=50;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===7)u.dead=true;
        if(mode==='leave'&&i===7)m.moveTo(f,1,1);
        const dt=mode==='batch'&&i===1?1.2:i<=2?.02:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const t=a.times[taps.length];check(m.t>=t-1e-6&&m.t<t+dt+.00001,'박자 시각');
            taps.push({hits:[],blocks:[],life:[],loss:[]});
          }
          const b=taps.at(-1);
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic')b.hits.push(e.id);
          if(e.t==='shd'&&e.v>0)b.blocks.push(e.id);
          if(e.t==='heal'&&e.id===u.id&&e.v>0&&!e.drain)b.life.push(e.v);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)b.loss.push([e.id,e.v]);
          if(e.t==='status'&&e.s==='slow'&&!['clear','recast','strong'].includes(mode))slow.push(e.id);
          if(e.t==='leap'&&e.id===u.id&&e.dash)land={x:e.x*16+8,y:e.y*16+6};
        }
        if(ev.some(e=>e.last)){
          for(const h of ev.slice())if(h.t==='status'&&h.s==='slow'){
            if(mode==='recast')ev.push({...h});
            if(mode==='clear'){delete m.byId[h.id].st.slow;ev.push({t:'cleanse',id:h.id});}
          }
          if(mode==='stray'){
            ev.splice(ev.findIndex(h=>h.last)+1,0,{t:'heal',id:u.id,v:10,drain:true},{t:'gauge',id:f.id,by:f.id,v:-19});
            ev.push({t:'heal',id:u.id,v:10},{t:'gauge',id:f.id,by:u.id,v:-19});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&!cancel&&start&&mode!=='batch')check((start===draw(1))===v.calmN,'준비 동작');
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&a.taps.every((b,j)=>['hits','blocks'].every(k=>
          b[k].map(h=>h.id).join()===taps[j][k].join())),'타격 순서와 방패');
        check(a.taps.every((b,j)=>b.life.map(h=>h.n).join()===taps[j].life.join()&&
          b.loss.map(h=>[h.id,h.n]).join()===taps[j].loss.join()),'실제 회복과 게이지');
        if(!a.end)check(!wear()&&!foes.some(scar),'둔화 전');
        if(a.cut)check(!a.end&&!draw(1)&&!draw(0)&&!w.cast&&!w.skp&&!v.scenes.length&&!v.ultDim,'중단');
        if(!a.end)continue;
        check(JSON.stringify(a.land)===JSON.stringify(land),'돌진 끝');
        if(v.calmN)check(!draw(0)&&!draw(1)&&!v.shake,'움직임 줄이기');
        if(mode==='full'){
          check(draw(0)&&draw(1)&&a.len===80&&!a.land,'도착할 칸이 없다');
          const clock=v.gclk;v.gclk+=.17;const spread=draw(1);
          v.lite=v.lowFx=true;check(draw(1)!==spread,'절약');
          v.skillPreview=true;check(draw(1)===spread,'미리 보기');
          v.skillPreview=v.lite=v.lowFx=false;v.gclk=clock;
        }
        if(['full','leave'].includes(mode)&&big){
          const p=v.scenes[0],t0=p.t,tail=k=>pixels(()=>{p.t=p.before+p.span*k;M.draw(v,g,0);p.t=t0;});
          const z=tail(.36),prior=a.land;
          check(z&&z!==tail(.6),'착지와 제자리에서 회수');
          a.land=prior?undefined:{x:a.x+10,y:a.y-24};
          check(z!==tail(.36),'이동과 막힌 길은 서로 다른 마무리');a.land=prior;
          for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.4),'간소화');v[k]=false;}
        }
      }
      count++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!draw(0)&&!draw(1),'종료');
      if(cancel){
        check(!wear()&&!foes.some(scar)&&!land,'중단 뒤 흔적');
        if(mode==='late')check(taps.length&&taps.length<total,'도중 중단');
        continue;
      }
      check(taps.length===total,'횟수');
      if(mode==='full')check(taps.every(b=>b.hits.length===5)&&slow.length===5,'줄에 선 적');
      if(mode==='shield'||mode==='empty')check(!taps.some(b=>b.hits.length),'막힘과 빈 칸');
      if(mode==='leave')check(taps.at(-1).hits.length===4&&!scar(f)&&land,'이탈');
      if(mode==='live'||mode==='arena')check(land&&a.taps.length===total,'전당 돌진');
      if(mode==='sealed')check(!land,'막힌 길');
      const gain=taps.flatMap(b=>b.life).reduce((s,n)=>s+n,0);
      if(['cap','partial','full'].includes(mode))check(gain===u.hp-hp&&(cap?!gain:mode==='partial'?gain===3:gain>0),'넘친 회복');
      if(['full','boss','lowGauge','zero'].includes(mode)){
        const lost=a.end.loss;
        check(lost.length===(big&&mode!=='zero'?5:0)&&lost.every(h=>h.n===(mode==='boss'?-15:mode==='lowGauge'?-7:-30)),'실제 게이지 손실');
      }
      check(a.bound.join()===slow.join()&&!!wear()===!!slow.length&&foes.every(o=>!!scar(o)===slow.includes(o.id)),'발목 사슬');
      if(!wear())continue;
      const first=m.byId[slow[0]],z=v.vu[first.id],sign=first.st.slow;
      if(!['arena','live'].includes(mode))check(Math.abs(sign.t-(big?8:6)*(mode==='boss'?.5:mode==='resist'?.65:1))<1e-6,'남은 시간');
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
        for(let j=0;j<220;j++){m.tick(.05);m.drain();check(!!wear()===!!first.st.slow&&!!scar(first)===!!first.st.slow,'둔화 시간');}
      }else if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else{
        if(mode==='caster'){u.dead=true;check(!wear()&&scar(first),'시전자 사망');}
        if(mode==='veil'){first.veil=true;check(!scar(first)&&wear(),'은신 중');first.veil=false;check(scar(first),'재등장');}
        for(const [i,id] of slow.entries()){
          const o=m.byId[id];
          if(mode==='replace')o.st.slow={...o.st.slow};
          else if(mode==='dead')o.dead=true;
          else delete o.st.slow;
          check(!scar(o)&&!!wear()===(!u.dead&&i+1<slow.length),'남은 적');
        }
      }
      check(!wear()&&!foes.some(scar),'모두 해제');
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];

  });
  L.assert(result.join()==='152,0,0,true','고스트 돌진과 회복, 둔화와 저장 '+result);
  await require('./skill-replay')(page,shot,L,'ghost',[5,6,7,8,9,10,11,12,14,18,23],(n,t)=>{
    if(n===23)L.assert(t[0]==='5명 · 4타씩 · 5명 둔화'&&t[1]==='5명 · 9타씩 · 5명 둔화','도감 둔화 '+t);
  });
};
