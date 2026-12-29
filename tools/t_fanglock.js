// 세 번 치는 쇠팔을 실제 전투에 걸어 추격, 방패, 벽, 손목의 두 고리가 풀리는 순간을 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','inf'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','small','auto','still','out','batch','cut','lost','move','wall','half',
      'blocked','boss','empty','low','chase','later','replace','expire','dead','win','gone','reset','cleanse','killed'];
    let total=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('bucky',big),key=['inherit','live'].includes(mode)?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel];
      let m,u,o,rows,other;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'bucky',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;o=side>0?d.B:d.A;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('inf',D.WI.bucky,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        const foes=m.live('enemy');o=foes[0];other=foes[1];
        if(mode==='chase')m.moveTo(other,u.x,u.y-1);
        if(mode==='wall'||mode==='half')m.moveTo(foes[1],o.x+(mode==='half'?2:1),o.y);
        if(side<0){
          m.units.forEach(z=>m.unplace(z));
          m.units.forEach(z=>{z.x=m.w-z.x-1;z.side=z.side==='ally'?'enemy':'ally';m.place(z);});
        }
      }
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=side;
      o.gauge=mode==='empty'?0:100;o.hp=o.mhp=1e5;o.face=-side;
      if(mode==='boss')o.role='boss';
      if(mode==='low')o.gauge=8;
      if(mode==='chase')o.hp=1;
      if(mode==='killed')o.hp=big?150:1;
      if(mode==='blocked')o.buffs.shd={p:1e6,t:20};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:42,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.sfxT={};v.ultDim=null;v.shake=v.time=0;v.liveDuel=mode==='live';
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='out';v.sfx=()=>{};v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';
      v.calmN=mode==='still';v.fxK=mode==='small'?.55:1;
      m.units.forEach(z=>v.vu[z.id]=v.mkVu(z,true));
      const w=v.vu[u.id],z=v.vu[o.id],wear=()=>M.worn(v,w),ring=t=>M.worn(v,t,'splinter');
      m.drain();v.skClock();check(m.cast(u,key,o,mode!=='live'),'시전');
      if(mode==='move'){m.moveTo(o,u.x,u.y-1);m.emit({t:'move',id:o.id,x:o.x,y:o.y,dur:.36});}
      const ox=o.x,oy=o.y;
      const pixels=fn=>{
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복원');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4093+1);
        return sum;
      };
      let a,c,parts,start,hits=[],drain=0;
      const frame=k=>pixels(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const cut=mode==='cut'||mode==='lost',span=big?.459:.18;
      for(let i=0;i<=41;i++){
        if(mode==='lost'&&i===1)m.foes(u).forEach(t=>t.dead=true);
        if(mode==='cut'&&i===(big?5:2))u.dead=true;
        let dt=mode==='batch'&&!i?.61:i?.05:0;
        if(dt){m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();}
        const ev=m.drain();
        if(mode==='later'){
          const buff=ev.find(e=>e.t==='buff'&&e.s==='def');
          if(buff)ev.push({...buff});
        }
        for(const e of ev){
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push([e.id,e.v]);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)drain-=e.v;
        }
        v.handle(ev);if(i)v.skFrame(dt);
        if(!i){
          c=v.skLast[u.id];a=c.fang;parts=v.skfx.filter(p=>p.a===a);
          check(c.id===id&&a.big===big&&D.SKFX[id].motion&&a.plan.join()===(big?'0.153,0.306,0.459':'0.18'),'세 박자');
          check(D.WI_VFX.doom_bucky.cast===D.SKFX[id].cast&&D.skfx.KINDS[D.WI_DOOM_FX.kinds.bucky],'단독 연출 등록');
          check(parts.length===(mode==='out'?0:v.calmN?1:2),'장식 수');
          start=frame(1);check(!!start===(mode!=='out'),'손을 쥘 때');
          u.veil=true;check(!frame(1),'시전자 은신');u.veil=false;
        }
        check(JSON.stringify(hits)===JSON.stringify(a.taps.filter(b=>b.hit).map(b=>[b.id,b.hit])),'명중 순서와 피해');
        if(i===1&&start&&!cut&&mode!=='batch')check((start===frame(1))===v.calmN,'준비와 동작 줄이기');
        if(a.cut)check(!frame(0)&&!frame(1)&&!v.scenes.length&&!v.ultDim&&!w.cast&&!w.skp&&!a.end&&!wear(),'중단');
        if(!a.end)check(!wear()&&!ring(z)&&!frame(0),'마지막 손목 전');
        if(!ev.some(e=>e.qid===c.qid&&e.last))continue;
        check((mode==='batch'||m.t>=span&&m.t<span+.051)&&a.end.at===v.gclk,'마지막 박자 시각');
        check(!!a.end.hit===(mode!=='blocked')&&!!a.end.guard===(mode==='blocked'),'보호막과 명중');
        check(!!frame(0)===(!v.calmN&&mode!=='out'&&(!!a.end.hit||!!a.end.slide)),'갈라진 땅과 밀린 길');
        if(v.calmN)check(!v.shake&&frame(1)===start,'동작 줄이기');
        if(mode==='full'){
          const strike=frame(1);z.y+=1.2;check(strike&&frame(1)!==strike,'밀리는 동안 주먹이 닿는 자리');z.y-=1.2;
          o.veil=true;check(!frame(0)&&!frame(1),'숨은 적');o.veil=false;
          if(big){
            const scene=v.scenes[0],old=scene.t,end=t=>pixels(()=>{scene.t=scene.before+scene.span*t;M.draw(v,g,1);scene.t=old;});
            check(end(.24)&&end(.24)!==end(.63),'깨진 조각과 게이지');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!end(.26),'장식 걷기');v[flag]=false;}
          }
        }
      }
      check(a.cut===cut&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      total++;if(cut)continue;
      if(mode==='chase'||mode==='killed'){
        const chase=mode==='chase'&&big;
        check(o.dead&&!ring(z)&&!!wear()===chase,'쓰러진 적의 손목');
        if(chase)check(a.taps[0].id===o.id&&a.taps[1].id===other.id&&a.end.id===other.id&&ring(v.vu[other.id]),'다음 표적');
        continue;
      }
      check(hits.length===(mode==='blocked'?0:big?3:1)&&a.taps.length===(big?3:1),'타수');
      check(a.end.drain===drain&&drain===(!big||mode==='empty'?0:mode==='low'?8:mode==='boss'?15:30),'실제 게이지 감소량');
      const dist=mode==='boss'||mode==='wall'?0:mode==='half'?1:2;
      const slide=a.end.slide;
      check(Math.abs(o.x-ox)+Math.abs(o.y-oy)===dist&&!!slide===!!dist,'민 거리');
      if(slide)check(slide.dx===(o.x-ox)*16&&slide.dy===(o.y-oy)*16,'밀린 방향');
      if(mode==='later'){check(!wear()&&!ring(z),'같은 순간의 다른 약화');continue;}
      const sign=o.buffs.def;
      check(wear().a===a&&ring(z).a===a&&sign.t===(big?10:8)&&a.life===sign.t,'양쪽 손목과 남은 시간');
      check(sign.p===Math.round((big?-30:-25)/(mode==='boss'?2:1)),'보스 보정');
      for(const t of [w,z]){
        const trace=(pose='',step=0)=>pixels(()=>{
          const r=t===w?wear():ring(z);if(r)M.dress(g,r,t,v,88,72,true,'',pose,step,3);
        });
        t.hit=t.lunge=null;t.t=1;const idle=trace();
        t.t=.5;const left=trace('',1),right=trace('',2);t.t=1;
        t.u.busy=0;t.u.gauge=100;m.attack(t.u,t===w?o:u);v.handle(m.drain());check(t.lunge,'평타');
        t.lunge.t=.5;const attack=trace('atk');t.lunge=null;
        delete t.u.buffs.shd;m.hurt(t.u,3,t===w?o:u,{type:'phys'});v.handle(m.drain());check(t.hit,'피격');
        t.hit.t=.5;const hit=trace('hit');t.hit=null;
        check(idle&&new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'걸음과 공격과 피격');
        t.u.veil=true;check(!trace(),'은신');t.u.veil=false;check(trace()===idle,'다시 등장');
      }
      if(mode==='replace')o.buffs.def={...sign};
      else if(mode==='expire'){
        m.units.forEach(q=>q.busy=1e5);
        for(let j=0;j<220;j++){
          m.tick(.05);m.drain();
          check(!!wear()===!!o.buffs.def&&!!ring(z)===!!o.buffs.def,'방어가 돌아오는 순간 '+j);
        }
        check(!o.buffs.def,'만료');
      }
      else if(mode==='win')m.result='win';
      else if(mode==='dead')o.dead=true;
      else if(mode==='gone')z.gone=true;
      else if(mode==='reset')v.skReset();
      else if(mode==='cleanse')o.buffs={};
      else delete o.buffs.def;
      check(!wear()&&!ring(z),'고리와 쇠팔 회수');
    }
    return [total,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='112,0,true','쇠팔과 쇠고리, 추격과 전당과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'bucky',[4,5,6,7,8,9,10,11,12,13,14,16,18,20,24],(n,labels)=>{
    if(n===24)L.assert(labels[0]==='1명 명중 · 2칸 밀침'&&labels[1]==='3연타 · 2칸 밀침','한 번과 세 번, 두 칸 밀침');
  });
};
