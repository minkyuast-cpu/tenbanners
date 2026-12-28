// 기본은 떠난 자리에서 여진이 이어지고 각성은 이동하면 멈춘다. 깃대와 손의 시간을 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','inf');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['full','inherit','arena','low','lite','calm','batch','walk','auto','early','late','empty','boss','shield',
      'same','strong','leave','steal','gear','expire','replace','dead','reset','over'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('gandal',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('inf',D.WI.gandal,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      if(mode==='strong')u.buffs.shd={p:8888,mx:8888,t:20};
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='full')m.units.filter(o=>o.side===u.side&&o!==u).forEach(o=>{o.gauge=86;o.role='cmd';});
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='low'||mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      if(mode==='auto')u.auto=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.mast,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const sword=()=>M.worn(v,w),shield=()=>M.worn(v,w,'vow');
      check(a.big===big&&a.plan.length===(big?8:4)&&fx.length===2&&!sword()&&!shield()&&D.SKFX[id].motion,'시전 그림');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),hits=[],push=[],calls=[],gifts=[];
      check(first,'첫 그림');u.veil=true;check(!draw(),'은신');u.veil=false;
      for(let i=1;i<=76;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?35:25))u.dead=true;
        if(mode==='leave'&&i===8)m.moveTo(foes[0],2,2);
        if(mode==='walk'&&i===11){
          m.moveTo(u,2,2);w.x=w.tx=u.x;w.y=w.ty=u.y;
        }
        const dt=i===1&&mode==='batch'?2.1:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain();
        if(mode==='same'&&ev.some(h=>h.last))ev.push({t:'buff',id:u.id,s:'shd',p:u.buffs.shd.p});
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
          if(e.t==='taunt'&&e.id===u.id){if(mode==='gear')e.g=1;else calls.push(...e.ids);}
          if(e.t==='gauge'&&e.by===u.id&&e.v>0)gifts.push([e.id,e.v]);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!sword()&&!shield()&&!draw()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');continue;
        }
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk,'타격 시각');
        if(!a.end){check(!sword()&&!shield()&&draw()&&((first===draw())===v.calmN),'베기');continue;}
        check(draw()&&a.end===a.taps.at(-1)&&a.push.map(z=>z.id).join()===push.join(),'실제 밀림');
        check(a.calls.map(z=>z.id).join()===calls.join()&&!!sword()===!!calls.length,'도발');
        check(a.gifts.map(z=>[z.id,z.n]).join()===gifts.join(),'실제 게이지 회복');
        check(!!shield()===(mode!=='same'),'보호막 교체');
        if(shield())check(shield().shd===u.buffs.shd&&shield().shd.t===(big?12:10),'보호막 시간');
        if(mode==='strong')check(shield().full===8888,'두꺼운 보호막');
        if(mode==='boss')check(!push.length&&a.calls.length===5&&a.calls.every(z=>z.until===m.t+(big?3.5:3)),'보스');
        if(mode==='walk')check(a.x===88&&a.y===72&&hits.at(-1).length===5,'여진은 처음 칸');
        if(mode==='full'){
          check(a.calls.every(z=>z.until===m.t+(big?7:6)),'도발 시간');
          // 왼쪽부터 판정하므로 반대로 선 무리는 바깥의 적이 먼저 밀려 안쪽의 길이 열린다.
          check(hits.every(h=>h.length===5)&&push.length===(right?5:4),'명중과 밀침 '+push.length);
          check(a.push.every(z=>Math.hypot(z.dx,z.dy)===32),'두 칸 밀침');
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.51,v));
            const l=tail();w.x+=.7;check(l&&tail()!==l,'손목으로 돌아오는 금빛 날개');w.x-=.7;
            check(gifts.length===2&&gifts.every(z=>z[1]===14),'남은 만큼 게이지 회복');
            const m0=v.vu[gifts[0][0]];m0.u.veil=true;check(l!==tail(),'숨은 동료');m0.u.veil=false;
            u.veil=true;check(!tail(),'숨은 시전자');u.veil=false;
          }
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'장면 끝');
      const cut=mode==='early'||mode==='late'||mode==='walk'&&big;
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:mode==='walk'?2:big?7:3:big?8:4),'전체 타수 '+a.taps.length);
      check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===hits[j].join()),'타격 대상');
      if(mode==='full')check(a.taps.map(z=>Math.round(z.at*20)).join()===(big?'5,10,14,19,23,28,32,37':'7,13,20,26'),'실제 박자');
      if(mode==='empty'||mode==='shield')check(!hits.flat().length,'빈 땅과 보호막');
      if(mode==='leave')check(hits[0].length===5&&hits.at(-1).length===4,'범위 이탈');
      if(!cut){
        const paint=(part,step=0,pose='')=>pixels(()=>M.dress(g,part(),w,v,88,72,true,'inf_6',pose,step,2));
        w.t=1;w.hit=w.lunge=null;
        for(const part of [sword,shield])if(part()){
          const idle=paint(part);check(idle,'장착');
          u.face*=-1;check(idle!==paint(part),'방향 변경');u.face*=-1;
          w.t=.5;check((paint(part,1)===paint(part,2))===v.calmN,'걸음');w.t=1;
          if(part===sword){w.hit={t:.5};check((paint(part)===idle)===v.calmN,'피격');w.hit=null;}
          u.veil=true;check(!part(),'숨기');u.veil=false;check(part(),'다시 보이기');
        }
        if(['full','calm','arena','auto','inherit','lite','low'].includes(mode)){
          u.busy=0;u.gauge=100;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          const slash=paint(sword);check(paint(sword,0,'atk'),'칼끝');w.lunge=null;
          check((paint(sword)===slash)===v.calmN,'칼 휘두르기');
          const full=paint(shield),hp=u.hp;
          m.hurt(u,Math.floor(u.buffs.shd.p*.6),foes[0]);v.handle(m.drain());
          const block=paint(shield);
          check(shield().block===v.gclk&&hp===u.hp&&full!==block,'보호막이 받아 낸 피해');
          m.t+=.4;v.skClock();check((block===paint(shield))===v.calmN,'막은 뒤 손 내리기');
          m.hurt(u,u.buffs.shd.p+1,foes[0]);v.handle(m.drain());
          check(!shield()&&sword(),'도발만 남음');
        }
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')u.dead=true;
        else if(mode==='replace'){u.buffs.shd={...u.buffs.shd};foes.forEach(o=>o.hateT++);}
        else if(mode==='steal'){
          foes.forEach(o=>o.hate='other');check(!sword()&&shield(),'보호막만 남음');delete u.buffs.shd;
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<245;j++){
            m.tick(.05);m.drain();
            check(!!shield()===!!u.buffs.shd&&!!sword()===foes.some(o=>o.hate===u.id&&o.hateT>m.t),'만료 '+j);
          }
        }else{delete u.buffs.shd;foes.forEach(o=>o.hate=null);}
        check(!sword()&&!shield(),'장비 해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='96,0,0,true','깃대와 방패, 도발과 흡수, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'gandal',[6,8,10,12,14,16,18,20,22,23,24,26,28,32],(mark,labels)=>{
    if(mark===16)L.assert(labels[0].includes('3타씩')&&labels[1].includes('5타씩'),'칼날이 모이는 동안');
    if(mark===23)L.assert(labels[0].includes('5명 · 4타씩 · 4명 2칸 밀침')&&labels[1].includes('5명 · 8타씩 · 4명 2칸 밀침'),'네 타와 여덟 타');
  });
};
