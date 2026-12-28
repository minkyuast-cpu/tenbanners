// 직선과 전열을 가르는 길, 표적의 둔화와 실제로 밀린 칸을 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','cav');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['full','straight','inherit','lite','low','calm','up','down','arena','batch','lost','leave',
      'early','late','shield','immune','strong','resist','boss','empty','replace','expire','over','reset','dead','omit','same','wash','auto','stuck','caster','refresh'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('hani',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('cav',D.WI.hani,key,mode!=='straight'&&mode!=='stuck');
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
      if(dy){
        foes.forEach((o,i)=>m.moveTo(o,1+i,1));
        m.moveTo(foe,u.x,u.y+dy);
      }
      if(mode==='boss'||mode==='stuck')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
      if(mode==='resist')foe.fx={stRes:.35};
      if(mode==='strong')foe.st.slow={t:40,p:60,by:'other'};
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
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
      const c=v.skLast[u.id],a=c.sprint,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const snare=o=>M.worn(v,v.vu[o.id],'snare');
      check(a.big===big&&fx.length===2&&!snare(foe)&&D.SKFX[id].motion,'출발');
      check(a.x===u.x*16+8&&a.y===u.y*16+8,'출발점');
      check(a.dx===tiles[0][0]-u.x&&a.dy===tiles[0][1]-u.y,'달리는 방향');
      const end=tiles[a.wide?2:tiles.length-1];
      check(a.fx===end[0]*16+8&&a.fy===end[1]*16+8,'결승선');
      check(a.span===(big?.99:.474)&&!!a.lap===big,'달리는 시간');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%1993+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),taps=[],marks=[],push=[];
      check(first,'첫 그림');u.veil=true;check(!draw(),'숨은 시전자');u.veil=false;
      let dash;
      for(let i=1;i<=65;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?15:9))u.dead=true;
        if(mode==='lost'&&i===2)foe.dead=true;
        if(mode==='leave'&&i===2)m.moveTo(foe,2,2);
        const dt=i===1&&mode==='batch'?1.65:.05;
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
          if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
          if(e.t==='leap'&&e.id===u.id&&e.dash)dash=[e.x,e.y];
        }
        v.time=m.t;v.skClock();v.handle(list);v.skFrame(dt);
        if(i===1&&!a.cut&&mode!=='batch')check((draw()===first)===v.calmN,'움직임 줄이기');
        if(!list.length)continue;
        if(a.cut){check(!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length&&!draw()&&!a.end,'중단');continue;}
        check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'판정 시각');
        check(!!draw()===!(v.calmN&&a.end),'타격 화면');
        if(!a.end){check(!foes.some(snare),'마지막 타격 전');continue;}
        check(a.end===a.taps.at(-1)&&a.push.map(h=>h.id).join()===push.join(),'밀린 적');
        check(String(dash)===String(a.land),'착지');
        if(mode==='full'){
          check(a.wide===!right&&!!a.split===!right,'전열 쪼개기');
          check(taps.every(h=>h.length===(right?2:4)),'맞은 적 수');
          if(!right)check(push.length===4&&a.push.every(z=>!z.dx&&Math.abs(z.dy)===32),'네 명 양옆으로 두 칸씩');
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.55,v));
            const target=v.vu[foe.id],first=tail();
            target.x+=1;check(first&&first!==tail(),'움직인 발목');target.x-=1;
            u.veil=true;check(!tail(),'은신');u.veil=false;
          }
        }
      }
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:big?7:2:big?8:3),'타수');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'여운 종료');
      check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===taps[j].join()),'실제 타격');
      if(mode==='full')check(a.taps.map(z=>Math.round(z.at*20)).join()===(big?'2,4,5,7,8,10,11,20':'5,8,10'),'박자');
      if(mode==='straight')check(!a.wide&&taps.at(-1).length===5,'직선 다섯 명');
      if(mode==='empty'||mode==='shield')check(!taps.flat().length,'빈 땅과 보호막');
      if(mode==='boss')check(!push.length,'보스 밀침 저항');
      if(mode==='stuck')check(a.len===80&&!a.land&&!push.length&&taps.every(h=>h.length===5),'다섯 칸 모두 막힌 돌진');
      if(mode==='immune')check(!marks.length,'둔화 면역');
      if(mode==='lost'||mode==='leave')check(!taps.at(-1).includes(foe.id)&&!snare(foe),'범위 이탈');
      for(const o of foes){
        const marked=marks.includes(o.id)&&!(['strong','same','wash'].includes(mode)&&o===foe);
        check(!!snare(o)===marked&&a.tied.includes(o.id)===marked,'둔화 대상');
        if(marked)check(Math.abs(o.st.slow.t-7*(o.role==='boss'?.5:1)*(mode==='resist'&&o===foe?.65:1))<1e-5,'둔화 시간');
      }
      if(snare(foe)){
        const h=v.vu[foe.id],paint=step=>pixels(()=>M.drawTraces(g,h,v,88,72,'inf_6','',step,2));
        h.t=1;h.lunge=h.hit=null;const idle=paint(0);check(idle,'결승 띠');
        foe.face*=-1;check(paint(0)!==idle,'방향');foe.face*=-1;
        h.t=.5;check((paint(1)===paint(2))===v.calmN,'두 발');h.t=1;
        h.hit={t:.5};check((paint(0)===idle)===v.calmN,'피격');h.hit=null;
        if(['full','calm','arena'].includes(mode)){
          foe.busy=0;foe.gauge=100;m.attack(foe,u);v.handle(m.drain());
          check(h.lunge,'평타');h.lunge.t=.5;const bash=paint(0);h.lunge=null;
          check((paint(0)===bash)===v.calmN,'띠 당기기');
        }
        foe.veil=true;check(!snare(foe),'숨기');foe.veil=false;check(snare(foe),'다시 보이기');
        if(mode==='caster'){
          u.dead=true;check(snare(foe)&&paint(0),'달린 이가 쓰러진 뒤에도 둔화');
          delete foe.st.slow;
        }else if(mode==='refresh')foe.st.slow.by='other';
        else if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')foe.dead=true;
        else if(mode==='replace')foe.st.slow={...foe.st.slow};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<185;j++){
            m.tick(.05);m.drain();check(!!snare(foe)===!!foe.st.slow,'만료 '+j);
          }
        }else delete foe.st.slow;
        check(!snare(foe),'결승 띠 해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='128,0,0,true','운동화, 둔화, 결승 띠, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'hani',[5,7,9,10,12,14,15,16,18,20,22,24,26],(mark,labels)=>{
    if(mark===10)L.assert(labels[0].includes('4명 · 3타씩 · 4명 2칸 밀침'),'세 타와 밀기');
    if(mark===14)L.assert(labels[1].includes('4명 · 7타씩')&&!labels[1].includes('밀침'),'마지막 한 발 전');
    if(mark===15)L.assert(labels[1].includes('4명 · 8타씩 · 4명 2칸 밀침'),'여덟 타와 밀기');
  });
};
