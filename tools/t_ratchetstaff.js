// 쇠봉의 마디와 걸쇠, 약화된 적의 팔 보호대, 아군에게 돌아간 게이지를 각각 사건과 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const views=[new D.View(cv),new D.View(cv)],save=JSON.stringify(D.G.save);
    const modes=['full','inherit','arena','live','auto','lite','low','manual','calm','off','batch','cancel','interrupt',
      'vertical','short','empty','exit','kill','boss','shield','later','omit','veil','over','reset','gone','dead','dispel',
      'switch','zero','expire','cap','room','far','step','sender','silent','other'];
    let count=0;
    for(const big of [false,true])for(const dx of [1,-1])for(const mode of modes){
      const id=D.wiUlt('robin',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,dx,mode,msg].join(' '));};
      const duel=mode==='arena'||mode==='live',v=views[+duel];
      const sample=D.skillSample('pike',D.WI.robin,key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:72,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=dx<0?d.B:d.A;foes=[dx<0?d.A:d.B];
        m.moveTo(d.A,4,4);m.moveTo(d.B,5,4);
      }else if(dx<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const first=foes[0],team=m.live(u.side),vertical=mode==='vertical';
      if(vertical){
        m.moveTo(u,u.x,dx<0?7:1);
        foes.forEach((o,i)=>m.moveTo(o,u.x,u.y+dx*(i+1)));
      }
      if(mode==='short'){
        m.moveTo(u,dx<0?1:m.w-2,5);
        m.moveTo(first,u.x+dx,u.y);
      }
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='kill')first.hp=1;
      if(mode==='boss')first.role='boss';
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
      if(mode==='cap')team.forEach(o=>o.gauge=100);
      if(mode==='room'){team[1].gauge=98;team[2].gauge=25;}
      if(mode==='silent')team.forEach(o=>{if(o!==u)o.role='mob';});
      if(mode==='far')m.moveTo(team[1],u.x,u.y-3);
      if(mode==='auto')u.auto=true;
      foes.forEach(o=>o.face=-dx);u.face=dx;u.busy=0;u.uc=u.gauge=100;
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:sample.rows,theme:'grass',seed:17,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.shake=0;v.tele={};v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:208;v.H=cv.height=duel?192:160;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='low';v.lite=mode==='lite';v.fxK=mode==='manual'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();
      const goal=vertical?{x:u.x,y:u.y+dx}:{x:u.x+dx,y:u.y};
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,goal,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.rod,fx=v.skfx.filter(p=>p.a===a),hits=[],guards=[],gifts=[],loose=[];
      const gear=o=>M.worn(v,v.vu[o.id],'splinter');
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&!foes.some(gear)&&!a.taps.length,'첫 그림');
      check(a.plan.map(t=>Math.round(1000*t)).join()===(big?'97,190,277,360,438,510,578,641,699,752,801,844,882,916,944,968':'73,146,219,292'),'시각');
      check((vertical?Math.sin(a.angle):Math.cos(a.angle))*dx>.99,'방향');
      if(mode==='short'||mode==='full')check(a.len===(mode==='short'?16:80),'끝 칸');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%4021+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=draw();check(!!start===(mode!=='off'),'발동');
      if(mode==='full'){
        const scene=()=>pixels(()=>M.solo.robin.scene(g,{...v.scenes[0],pulse:.52,h:.4}));
        check(scene(),'시작');u.veil=true;check(!draw()&&!scene(),'은신');u.veil=false;
      }
      for(let i=1;i<=49;i++){
        if(i===1&&mode==='cancel'||i===5&&mode==='interrupt')u.dead=true;
        if(i===5&&mode==='exit')m.moveTo(first,1,1);
        const dt=mode==='batch'&&i===1?1.1:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        let ev=m.drain();
        if(mode==='omit')ev=ev.filter(e=>e.t!=='buff'&&e.t!=='gauge');
        if(ev.some(e=>e.last)){
          if(mode==='later')ev.push({t:'buff',s:'def',p:first.buffs.def.p,id:first.id});
          if(mode==='other')ev.push({t:'gauge',by:first.id,v:15,id:team[1].id},{t:'gauge',id:first.id,by:u.id,v:12});
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[hits.length])<.051,'시각');
            hits.push([]);guards.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.type==='phys'&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='shd'&&e.v>0)guards.at(-1).push(e.id);
          if(e.t==='buff'&&e.s==='def'&&e.p<0&&!(mode==='later'&&e.id===first.id))loose.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v>0&&m.byId[e.id].side===u.side)gifts.push({id:e.id,n:e.v});
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut){
          check(!a.end&&!draw()&&!v.ultDim&&!v.scenes.length&&!c.v.cast&&!foes.some(gear),'중단');
          continue;
        }
        check(a.taps.length===hits.length,'박자');
        if(i===1&&start&&mode!=='batch')check((draw()===start)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.at(-1).at===v.gclk&&!!draw()===(mode!=='off'),'타격');
        if(mode==='calm')check(draw()===start,'정지한 쇠봉');
        if(!a.end)check(!foes.some(gear)&&!a.gifts.length,'마지막 전');
        else if(mode==='full'){
          const w=v.vu[team[1].id],hold=v.gclk;v.gclk+=.31;
          const trail=draw();w.x-=1;check(draw()!==trail,'움직이는 아군');w.x+=1;
          w.u.veil=true;check(draw()!==trail,'숨은 아군');w.u.veil=false;v.gclk=hold;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.3)&&tail(.3)!==tail(.65),'쇠깃');
            u.dead=true;check(!tail(.46)&&!draw()&&gear(first),'시전자 사망');u.dead=false;
          }
        }
      }
      count++;
      check(a.taps.every((b,i)=>b.hits.map(p=>p.id).join()===hits[i].join()&&b.guard.join()===guards[i].join()),'맞은 사람과 막은 사람');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'끝');
      if(['cancel','interrupt'].includes(mode)){
        check(a.cut&&!a.gifts.length&&!loose.length&&!!hits.length===(mode==='interrupt'),'중단 시점');continue;
      }
      check(a.end===a.taps.at(-1)&&hits.length===(big?16:4),'전체 박자');
      check(JSON.stringify(a.gifts)===JSON.stringify(gifts),'실제 게이지');
      if(mode==='full')check(hits.every(h=>h.length===5)&&loose.length===5&&gifts.length===2&&gifts.every(h=>h.n===(big?25:20)),'다섯 명과 아군 둘');
      if(mode==='exit')check(hits[0].length===5&&hits.at(-1).length===4&&!gear(first),'이탈');
      if(mode==='short')check(hits.every(h=>h.length===1),'짧은 길');
      if(mode==='empty')check(!hits.flat().length&&!loose.length,'빈 길');
      if(mode==='shield')check(!hits.flat().length&&guards.every(h=>h.length===5)&&gear(first),'방어와 보호막');
      if(mode==='cap'||mode==='silent'||mode==='omit')check(!gifts.length,'전달 없음');
      if(mode==='room')check(gifts.map(b=>b.n).sort((a,b)=>a-b).join()===(big?'2,30':'2,20'),'빈 만큼만');
      if(mode==='far')check(gifts.length===(big?2:1),'거리');
      check(!team.some(gear)&&foes.every(o=>!!gear(o)===loose.includes(o.id)),'풀린 보호대');
      if(!gear(first))continue;
      const b=first.buffs.def,w=v.vu[first.id];
      check(b.t===(big?10:8)&&b.p===Math.round((big?-25:-20)/(mode==='boss'?2:1)),'방어와 시간');
      const arm=(step=0,pose='')=>pixels(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
      w.hit=w.lunge=null;
      const idle=arm();check(idle,'손목');
      if(mode==='step'){
        first.busy=0;first.gauge=100;check(m.step(first,(first.y-1)*m.w+first.x),'이동');
        v.handle(m.drain());check(!w.t&&gear(first),'이동 중');
      }
      w.t=.5;check((arm(1)===arm(2))===v.calmN,'걸음');w.t=1;
      if(['full','calm','lite','manual','low','arena','live','inherit','auto'].includes(mode)){
        first.gauge=100;first.busy=0;m.attack(first,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;check((arm()===idle)===v.calmN&&(arm(0,'atk')===idle)===v.calmN,'휘두르기');w.lunge=null;
        m.hurt(first,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
        w.hit.t=.5;check((arm()===idle)===v.calmN&&(arm(0,'hit')===idle)===v.calmN,'젖히기');
      }
      if(mode==='veil'){first.veil=true;check(!arm(),'숨기');first.veil=false;check(arm(),'복귀');}
      if(mode==='sender'){u.dead=true;check(arm(),'쓰러진 뒤에도 약화 유지');}
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let i=0;i<215;i++){m.tick(.05);m.drain();check(!!gear(first)===!!first.buffs.def,'시간 만료');}
      }else if(mode==='over')m.result='win';
      else if(mode==='dead')first.dead=true;
      else if(mode==='gone')w.gone=true;
      else if(mode==='reset')v.skReset();
      else if(mode==='switch')first.buffs.def={...b};
      else if(mode==='zero')b.p=0;
      else delete first.buffs.def;
      check(!arm(),'약화 해제');
    }
    return [count,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='152,0,0,true','쇠봉과 보호대, 게이지, 중단, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'robin',[5,6,7,8,9,10,12,14,16,18,20,22,24,26,28,30,32],(mark,labels)=>{
    if(mark===8)L.assert(labels[0]==='5명 · 4타씩 · 5명 방어 약화'&&labels[1]==='5명 · 3타씩','첫 약화');
    if(mark===16)L.assert(labels[1]==='5명 · 16타씩 · 5명 방어 약화','각성 가속과 약화');
  });
};
