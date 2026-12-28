// 길이 막힐 때의 실제 밀림, 금화를 받은 수, 손에 남은 살을 각각 전투 사건과 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('봄','mar'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','auto','lite','calm','off','edge','vertical','arena','live','batch','cancel','left',
      'empty','boss','open','shield','gold','far','strong','later','walk','expire','replace','zero','dead','reset','end'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('hagrid',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='arena'||mode==='live',v=views[+duel];
      const s=D.skillSample('mar',D.WI.hagrid,key,true);
      let m=s.sim,u=m.byId[m.heroId],pal=m.live('ally')[1],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:47,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;pal=u;foes=[side<0?d.A:d.B];
        m.moveTo(d.A,4,4);m.moveTo(d.B,5,4);
      }else{
        m.moveTo(pal,u.x,u.y-1);
        if(['gold','far'].includes(mode)){
          const i=mode==='gold'?0:2;
          m.moveTo(foes[i],1,1);m.moveTo(pal,u.x+i+1,u.y);
        }
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:999999,t:18});
        if(mode==='open'||mode==='empty')foes.slice(mode==='open'?1:0).forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')pal.buffs.atk={t:20,p:99};
        if(mode==='edge')m.moveTo(u,1,1);
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const team=m.live(u.side);team.forEach(o=>o.face=side);
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.shake=0;v.tele={};v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;
      const goal=mode==='vertical'?{x:u.x,y:u.y+side}:{x:u.x+side,y:u.y};
      check(m.cast(u,key,goal,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.canopy,w=v.vu[pal.id],actor=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const wear=o=>M.worn(v,v.vu[o.id],'rally');
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&!wear(u)&&!a.taps.length,'첫 그림');
      check(a.plan.map(t=>Math.round(1000*t)).join()===(big?'199,399,598':'90'),'시각');
      check(mode==='vertical'?a.dy*side>0&&!a.dx:a.dx*side>0&&!a.dy,'방향');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%4021+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),hits=[],push=[],given=[];
      check(!!first===(mode!=='off'),'발동');u.veil=true;check(!draw(),'은신');u.veil=false;
      let coins=0;
      if(mode==='full'){
        const trail=()=>pixels(()=>M.solo.hagrid.scene(g,{...v.scenes[0],h:.41}));
        check(trail(),'첫 자취');u.veil=true;check(!trail(),'숨은 시전자 자취');u.veil=false;
      }
      for(let i=1;i<=54;i++){
        if(mode==='cancel'&&i===(big?6:1))u.dead=true;
        if(mode==='left'&&i===6)m.moveTo(foes[0],1,1);
        const dt=mode==='batch'&&i===1?.7:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='knock'){
            const z=v.vu[e.id];
            if(z.tx!==e.x||z.ty!==e.y)push.push([16*(e.x-z.tx),16*(e.y-z.ty)]);
          }
          if(e.t==='buff'&&e.s==='atk'&&e.p>0&&!(mode==='later'&&e.id===pal.id))given.push(e.id);
          if(e.t==='wiGold'&&e.id===u.id)coins+=e.n;
        }
        if(mode==='later'&&ev.some(e=>e.last)){
          pal.buffs.atk={...pal.buffs.atk};
          ev.push({t:'buff',s:'atk',p:pal.buffs.atk.p,id:pal.id});
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut){
          check(!a.end&&!draw()&&!v.ultDim&&!v.scenes.length&&!actor.cast&&!wear(u),'중단');
          continue;
        }
        check(a.taps.length===hits.length&&a.coins===coins&&a.gifts.join()===given.join(),'박자와 골드와 공격');
        if(i===1&&first)check((draw()===first)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.at(-1).at===v.gclk&&!!draw()===(mode!=='off'),'타격');
        if(!a.end){check(!coins&&!given.length&&!wear(u),'마지막 전');continue;}
        check(a.end===a.taps.at(-1)&&a.push.map(z=>[z.dx,z.dy]).join()===push.join(),'실제 밀림');
        for(const o of team){
          const r=wear(o);
          check(!!r===given.includes(o.id),'받은 사람');
          if(r)check(r.buff===o.buffs.atk&&r.buff.t===(big?12:10)&&r.buff.p===(big?25:15),'세기와 시간');
        }
        check(!wear(foes[0]),'적에게는 없음');
        if(mode==='full'){
          check(push.length===1&&push[0][0]===side*16&&given.length===2,'막힌 길');
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.46,v));
            const r=tail();w.x+=1;check(r&&tail()!==r,'따라가는 살');w.x-=1;
            pal.veil=true;check(tail()!==r,'숨은 동료');pal.veil=false;
            u.dead=true;check(!tail()&&!draw()&&wear(pal),'시전자가 쓰러져도 남는 날');u.dead=false;
          }
        }
      }
      check(a.cut===(mode==='cancel')&&hits.length===(a.cut?big?1:0:big?3:1),'전체 박자');
      check(a.taps.every((b,i)=>b.hits.map(z=>z.id).join()===hits[i].join()),'명중한 적');
      if(mode==='full')check(hits.every(h=>h.length===5),'다섯 명');
      if(mode==='left'&&big)check(hits.map(h=>h.length).join()==='5,4,4','범위 이탈');
      if(mode==='boss')check(!push.length,'강적');
      if(mode==='open')check(push.length===1&&push[0][0]===side*(big?48:32),'빈 길');
      if(['empty','shield'].includes(mode))check(!hits.flat().length,'피해 없음');
      check(coins===+(['gold','far'].includes(mode)||mode==='vertical'&&side<0),'금화');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'끝');
      if(['later','strong','far'].includes(mode))check(!wear(pal),'먼 동료와 더 센 강화');
      if(wear(pal)){
        const gear=(step=0,pose='')=>pixels(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        const idle=gear();check(idle,'무기');
        if(['full','walk','lite','calm','auto','arena','live','inherit'].includes(mode)){
          if(mode==='walk'){
            pal.busy=0;pal.gauge=100;check(m.step(pal,pal.y*m.w+pal.x+side),'이동');
            v.handle(m.drain());check(!w.t&&wear(pal),'이동 중 유지');
          }
          w.t=.5;check((gear(1)===gear(2))===v.calmN,'걸음');w.t=1;
          pal.gauge=100;pal.busy=0;m.attack(pal,foes[0]);v.handle(m.drain());check(w.lunge,'평타');
          w.lunge.t=.5;check((gear(0,'atk')===idle)===v.calmN,'날 펴기');w.lunge=null;
          m.hurt(pal,3,foes[0],{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
          w.hit.t=.5;check((gear(0,'hit')===idle)===v.calmN,'뒤로 젖히기');
        }
        pal.veil=true;check(!gear(),'숨기');pal.veil=false;check(gear(),'복귀');
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<245;j++){
            m.tick(.05);m.drain();check(!!wear(pal)===!!pal.buffs.atk,'공격 만료');
          }
        }else if(mode==='zero')pal.buffs.atk.p=0;
        else if(mode==='dead')pal.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='replace')pal.buffs.atk={...pal.buffs.atk};
        else if(mode==='end')m.result='win';
        else delete pal.buffs.atk;
        check(!gear(),'해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='112,0,0,true','우산과 바퀴, 공격, 밀침, 골드, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'hagrid',[5,6,7,9,11,13,15,17,19,22],(mark,labels)=>{
    if(mark===9)L.assert(labels[0].includes('5명 명중')&&labels[1].includes('2타씩'),'속공과 두 번째 타격');
    if(mark===13)L.assert(labels[1].includes('3타씩')&&labels.every(l=>l.includes('1칸 밀침')),'마지막 타격');
  });
};
