// 여섯 번과 열 번의 발굽, 마지막에 실제로 밀린 거리와 아군이 돌려받은 게이지를 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','cav');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    const modes=['full','inherit','arena','batch','lite','low','calm','early','late','boss','shield',
      'empty','lost','leave','move','range','max','omit','over','veil'];
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('eomer',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('cav',D.WI.eomer,key,true);
      let m=s.sim,u=m.byId[m.heroId],enemies=m.live('enemy'),friends=m.live('ally').filter(o=>o!==u);
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;enemies=[right?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      if(mode==='boss')enemies.forEach(o=>o.role='boss');
      if(mode==='shield')enemies.forEach(o=>o.buffs.shd={p:1e6,t:30});
      if(mode==='empty')enemies.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='max')friends.forEach(o=>o.gauge=100);
      if(mode==='range'){
        m.moveTo(friends[0],u.x,1);m.moveTo(friends[1],u.x+1,7);
        friends.forEach(o=>o.gauge=0);
      }
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.hornrun,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const taps=[],gifts=[],tracks=[],foe=enemies[0];
      check(fx.length===2&&a.big===big&&a.s===u.face&&D.SKFX[id].motion,'시작');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw();check(first,'금테와 뿔피리');
      u.veil=true;check(!draw(),'숨은 시전자');u.veil=false;
      for(let i=1;i<=56;i++){
        if(i===1&&mode==='early'||i===10&&mode==='late')u.dead=true;
        if(i===9&&mode==='lost')foe.dead=true;
        if(i===9&&mode==='leave')m.moveTo(foe,1,1);
        if(i===9&&mode==='move'){m.moveTo(u,1,1);w.x=w.tx=u.x;w.y=w.ty=u.y;}
        const dt=i===1&&mode==='batch'?1.5:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const events=m.drain().filter(h=>mode!=='omit'||h.t!=='gauge'&&h.t!=='knock');
        for(const h of events){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse'))taps.push([]);
          if(h.t==='hit'&&h.by===u.id&&h.type==='phys'&&h.v>0)taps.at(-1).push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v>0)gifts.push({id:h.id,n:h.v});
          if(h.t==='knock'&&(v.vu[h.id].tx!==h.x||v.vu[h.id].ty!==h.y))tracks.push(h.id);
        }
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
        if(i===1&&!a.cut&&mode!=='batch')check((draw()===first)===v.calmN,'움직임 줄이기');
        if(!events.length)continue;
        if(a.cut){check(!a.end&&!v.ultDim&&!w.cast&&!v.scenes.length&&!draw(),'중단');continue;}
        check(a.beats.length===taps.length&&a.beats.at(-1).at===v.gclk,'박자');
        if(!a.end)continue;
        check(a.end===a.beats.at(-1)&&draw(),'마지막 충돌');
        if(big&&mode==='full'){
          const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
          check(tail(.3)&&tail(.3)!==tail(.64),'흩어진 말총');
          u.veil=true;check(!tail(.52),'숨기');u.veil=false;
        }
        if(mode==='over'){m.result='win';check(!draw(),'전투 종료');}
        if(mode==='veil'){
          v.gclk+=.41;
          const before=draw();friends.forEach(o=>o.veil=true);
          check(draw()!==before,'숨은 아군에게 빛을 보내지 않기');v.gclk-=.41;
        }
      }
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&taps.length===(cut?mode==='early'?0:big?4:3:big?10:6),'중단과 타수 '+taps.length);
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'마무리');
      check(a.beats.every((b,i)=>b.hits.map(o=>o.id).join()===taps[i].join()),'발굽이 닿은 적');
      if(!cut){
        check(JSON.stringify(a.end.gifts)===JSON.stringify(gifts),'게이지');
        check(a.end.tracks.map(o=>o.id).join()===tracks.join(),'밀려난 길');
      }
      if(mode==='full'){
        check(taps.every(h=>h.length===5)&&tracks.length===(right?5:4),'왼쪽 먼 적이 먼저 밀리면 다섯 명');
        check(a.end.tracks.every(h=>Math.abs(h.dx+h.dy)===(big?32:16)),'밀어낸 거리');
        check(gifts.length===2&&gifts.every(h=>h.n===25),'차오른 만큼만 표시');
        check(a.beats.map(b=>Math.round(b.at*20)).join()===(big?'3,6,8,9,10,11,12,13,14,28':'3,6,9,12,15,18'),'판정 시각');
      }
      if(mode==='range')check(gifts.length===(big?2:1)&&gifts.every(h=>h.n===(big?45:30)),'세 칸과 네 칸');
      if(mode==='boss'||mode==='empty'||mode==='omit')check(!tracks.length,'흔적 없음');
      if(mode==='max'||mode==='omit')check(!gifts.length,'게이지 회복 없음');
      if(mode==='shield'||mode==='empty')check(!taps.flat().length,'보호막과 빈 땅');
      if(mode==='move')check(!taps.at(-1).length&&a.x===24&&a.y===24,'이동한 시전자');
      if(mode==='leave'||mode==='lost')check(!taps.at(-1).includes(foe.id),'표적 이탈');
      check(!w.attire&&!m.units.some(o=>v.vu[o.id].traces),'강화 없음');
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,0,true','뿔피리와 기병, 발굽 자국, 게이지 '+report);
  await require('./skill-replay')(page,shot,L,'eomer',[5,7,9,12,14,16,17,19,21,24,27,30],(mark,labels)=>{
    if(mark===30)L.assert(labels[0].includes('5명 · 6타씩 · 4명 1칸 밀침')&&labels[1].includes('5명 · 10타씩 · 4명 2칸 밀침'),'여섯 타와 열 타');
  });
};
