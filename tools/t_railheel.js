// 전열을 가르면 두 번째 밀침 전에 길이 빈다. 끝까지 남은 적에게만 제동쇠가 걸리는지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','cav');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['split','straight','inherit','lite','low','calm','up','down','arena','batch','lost','leave',
      'early','late','shield','immune','strong','resist','boss','empty','replace','expire','over','reset','dead','omit',
      'same','wash','auto','stuck','caster','refresh','long','blocked'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('iida',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('cav',D.WI.iida,key,mode==='split'||mode==='auto');
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:right?-1:1,foe=foes[0];
      if(dy||mode==='empty'||mode==='blocked'){
        foes.forEach((o,i)=>m.moveTo(o,1+i,1));
        if(dy)m.moveTo(foe,u.x,u.y+dy);
        if(mode==='blocked'){
          m.block=[];m.block[u.y*m.w+u.x+3*dx]=1;
        }
      }
      if(mode==='boss'||mode==='stuck')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
      if(mode==='resist')foe.fx={stRes:.35};
      if(mode==='strong')foe.st.slow={t:40,p:60,by:'other'};
      if(mode==='long')foe.st.slow={t:12,p:0};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:16,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      if(mode==='auto')u.auto=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');
      const ev=m.drain(),tiles=ev.find(e=>e.t==='skill').tiles;v.handle(ev);
      const c=v.skLast[u.id],a=c.heel,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const snare=o=>M.worn(v,v.vu[o.id],'snare');
      check(a.big===big&&fx.length===2&&!snare(foe)&&D.SKFX[id].motion,'출발');
      check(a.x===u.x*16+8&&a.y===u.y*16+8&&a.angle===Math.atan2(tiles[0][1]-u.y,tiles[0][0]-u.x),'출발과 방향');
      check(a.len/16+a.wings.length===tiles.length&&a.span===(big?.544:.588),'선로와 길이');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<pix.length;i++)sum+=pix[i]*(i%1993+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),taps=[],marks=[],push=[];
      check(first,'추진기');u.veil=true;check(!draw(),'숨은 시전자');u.veil=false;
      let dash;
      const dest={};foes.forEach(o=>dest[o.id]=[o.x,o.y]);
      for(let i=1;i<=50;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===8)u.dead=true;
        if(mode==='lost'&&i===2)foe.dead=true;
        if(mode==='leave'&&i===2)m.moveTo(foe,2,2);
        const dt=i===1&&mode==='batch'?.8:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const list=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        if(big&&list.some(e=>e.last)){
          if(mode==='same')list.push({t:'status',id:foe.id,s:'slow',re:1});
          if(mode==='wash')list.push({t:'cleanse',id:foe.id});
        }
        for(const e of list){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
          if(e.t==='hit'&&e.type==='phys'&&e.v>0&&e.by===u.id)taps.at(-1).push(e.id);
          if(e.t==='status'&&e.s==='slow')marks.push(e.id);
          if(e.t==='knock'){
            const [x,y]=dest[e.id];
            if(x!==e.x||y!==e.y)push.push([e.id,(e.x-x)*16,(e.y-y)*16]);
            dest[e.id]=[e.x,e.y];
          }
          if(e.t==='leap'&&e.id===u.id&&e.dash)dash={x:e.x*16+8,y:e.y*16+8};
        }
        v.time=m.t;v.skClock();v.handle(list);v.skFrame(dt);
        // 각성 첫 타는 0.03초에 와서 첫 화면부터 새 판정이 있다. 같은 사건 안에서 시간만 옮겨 견준다.
        if(i===1&&!a.cut&&mode!=='batch'){
          const frame=draw(),now=v.gclk;v.gclk+=.016;
          check((draw()===frame)===v.calmN,'움직임 줄이기');v.gclk=now;
        }
        if(!list.length)continue;
        if(a.cut){check(!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length&&!draw()&&!a.end,'중단');continue;}
        check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'판정 시각');
        if(mode==='straight'||mode==='calm'||a.end)check(draw(),'타격과 제동');
        if(!a.end){check(!foes.some(snare),'마지막 타격 전');continue;}
        const moved=a.taps.flatMap(b=>b.push.map(z=>[z.id,z.dx,z.dy]));
        check(a.end===a.taps.at(-1)&&moved.join()===push.join(),'밀린 적과 거리');
        check(JSON.stringify(dash)===JSON.stringify(a.land),'착지');
        if(mode==='split'&&!right){
          check(a.len===48&&a.wings.length===2&&push.length===4,'가운데 세 칸과 양옆');
          check(taps.every((h,k)=>h.length===(k<(big?12:4)?4:0))&&!a.brakes.length,'마지막 묶음 전에 모두 밀려나감');
        }
        if(mode==='straight'&&big){
          const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.55,v)),target=v.vu[foe.id],start=tail();
          target.x+=1;check(start&&start!==tail(),'움직인 발목');target.x-=1;
          u.veil=true;check(!tail(),'은신');u.veil=false;
        }
      }
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:big?11:2:big?18:6),'중단과 타수 '+a.taps.length);
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'여운 종료');
      check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===taps[j].join()),'실제 타격');
      if(mode==='straight')check(a.taps.every((b,j)=>Math.abs(b.at-Math.ceil(a.times[j]*20-1e-5)/20)<1e-6),'가속 박자');
      if(mode==='empty'||mode==='shield')check(!taps.flat().length,'빈 땅과 보호막');
      if(mode==='stuck')check(a.len===80&&!a.land&&!push.length&&taps.every(h=>h.length===5),'다섯 칸 모두 막힌 돌진');
      if(mode==='blocked')check(Math.abs(a.land.x-a.x)===32,'장애물 앞 두 칸까지만');
      if(mode==='immune')check(!marks.length,'둔화 면역');
      if(mode==='lost'||mode==='leave')check(!taps.at(-1).includes(foe.id)&&!snare(foe),'범위 이탈');
      for(const o of foes){
        const marked=marks.includes(o.id)&&!(['strong','same','wash'].includes(mode)&&o===foe);
        check(!!snare(o)===marked&&a.brakes.includes(o.id)===marked,'둔화 대상');
        const span=mode==='long'&&o===foe?12:7*(o.role==='boss'?.5:1)*(mode==='resist'&&o===foe?.65:1);
        if(marked)check(Math.abs(snare(o).full-span)<1e-5,'둔화 시간');
      }
      if(snare(foe)){
        const h=v.vu[foe.id],paint=step=>pixels(()=>M.drawTraces(g,h,v,88,72,'inf_6','',step,3));
        h.t=1;h.lunge=h.hit=null;const idle=paint(0);check(idle,'제동쇠');
        const t=foe.st.slow.t;foe.st.slow.t=t*.25;check(paint(0)!==idle,'남은 시간');foe.st.slow.t=t;
        check((paint(1)===paint(2))===v.calmN,'두 발');
        h.hit={t:.5};check((paint(0)===idle)===v.calmN,'피격');h.hit=null;
        if(['straight','calm','arena'].includes(mode)){
          foe.busy=0;foe.gauge=100;m.attack(foe,u);v.handle(m.drain());
          check(h.lunge,'평타');h.lunge.t=.5;const bash=paint(0);h.lunge=null;
          check((paint(0)===bash)===v.calmN,'제동쇠 당기기');
        }
        foe.veil=true;check(!snare(foe),'숨기');foe.veil=false;check(snare(foe),'다시 보이기');
        if(mode==='caster'){
          u.dead=true;check(snare(foe)&&paint(0),'시전자가 쓰러진 뒤에도 둔화');delete foe.st.slow;
        }else if(mode==='refresh')foe.st.slow.by='other';
        else if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')foe.dead=true;
        else if(mode==='replace')foe.st.slow={...foe.st.slow};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<150;j++){
            m.tick(.05);m.drain();check(!!snare(foe)===!!foe.st.slow,'만료 '+j);
          }
        }else delete foe.st.slow;
        check(!snare(foe),'제동쇠 해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='136,0,0,true','추진기, 밀림, 둔화, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'iida',[5,7,8,9,10,11,12,14,16,19,21,24],(mark,labels)=>{
    if(mark===14)L.assert(labels[0].includes('4명 · 4타씩 · 4명 1칸 밀침')&&labels[1].includes('4명 · 12타씩 · 4명 1칸 밀침'),'밀려나기 전까지 맞은 횟수');
  });
};
