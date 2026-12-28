// 타격과 밀림은 따로 센다. 도발과 방어 중 하나만 남았을 때 손에 남는 판도 견준다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','inf');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['full','inherit','arena','low','lite','calm','batch','early','late','empty','boss','shield',
      'strong','same','free','walk','leave','up','down','steal','gear','expire','replace','dead','reset','over'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('redg',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('inf',D.WI.redg,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:right?-1:1;
      if(dy)foes.slice(0,3).forEach((o,i)=>m.moveTo(o,u.x,u.y+(i+1)*dy));
      if(mode==='strong')u.buffs.def={p:80,t:20};
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='empty'||mode==='free')foes.forEach((o,i)=>{if(i||mode==='empty')m.moveTo(o,i+1,1);});
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.press,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a),wear=()=>M.worn(v,w);
      check(a.big===big&&fx.length===2&&!wear()&&D.SKFX[id].motion,'방패 들기');
      check(a.dx===dx&&a.dy===dy&&a.times.length===(big?5:3),'방향과 타수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),hits=[],push=[],calls=[];
      check(first,'첫 그림');u.veil=true;check(!draw(),'은신');u.veil=false;
      for(let i=1;i<=52;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===11)u.dead=true;
        if(mode==='walk'&&i===8)v.vu[foes[0].id].x-=dx*.4;
        if(mode==='leave'&&i===8)m.moveTo(foes[0],2,2);
        const dt=i===1&&mode==='batch'?1.2:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain();
        if(mode==='same'&&big&&ev.some(h=>h.last))ev.push({t:'buff',id:u.id,s:'def',p:30});
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
          if(e.t==='hit'&&e.type==='phys'&&e.v>0&&e.by===u.id)hits.at(-1).push(e.id);
          if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
          if(e.t==='taunt'&&e.id===u.id){if(mode==='gear')e.g=1;else calls.push(...e.ids);}
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!wear()&&!draw()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');continue;
        }
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk,'타격 시각');
        if(!a.end){check(!wear()&&draw()&&((first===draw())===v.calmN),'접은 판');continue;}
        check(!!draw()===!v.calmN,'마무리');
        check(a.end===a.taps.at(-1)&&a.end.push.map(z=>z.id).join()===push.join(),'실제 밀림');
        check(a.calls.map(z=>z.id).join()===calls.join(),'도발한 적');
        const armor=big&&mode!=='strong'&&mode!=='same';
        check(!!a.armor===armor&&!!wear()===(armor||calls.length>0),'도발과 덧판');
        if(armor)check(a.armor===u.buffs.def&&a.armor.p===30&&a.armor.t===10,'방어 강화');
        if(mode==='free')check(push.length===1&&a.end.push[0].dx===dx*(big?32:16),'한 명 밀침');
        if(mode==='boss')check(!push.length&&a.calls.length===4&&a.calls.every(z=>z.until===m.t+(big?3.5:3)),'보스');
        if(mode==='full'||mode==='arena'){
          check(hits.every(h=>h.length===(mode==='arena'?1:4)),'모두 명중');
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.51,v));
            const l=tail();w.x+=.7;check(l&&tail()!==l,'빗장 회수');w.x-=.7;
            u.veil=true;check(!tail(),'숨은 시전자');u.veil=false;
          }
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'장면 종료');
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:big?4:2:big?5:3),'전체 타수');
      check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===hits[j].join()),'타격 대상');
      if(mode==='full')check(a.taps.map(z=>Math.round(z.at*20)).join()===(big?'3,6,8,10,18':'4,8,12'),'실제 박자');
      if(mode==='empty'||mode==='shield')check(!hits.flat().length,'빈 땅과 보호막');
      if(mode==='walk')check(!push.includes(foes[0].id),'가로막힘');
      if(mode==='leave')check(hits[0].length===4&&hits.at(-1).length===3,'범위 이탈');
      if(wear()){
        const paint=(step=0,pose='')=>pixels(()=>M.dress(g,wear(),w,v,88,72,true,'inf_6',pose,step,2));
        w.t=1;w.hit=w.lunge=null;const idle=paint();check(idle,'장착');
        w.t=.5;check((paint(1)===paint(2))===v.calmN,'걸음');w.t=1;
        w.hit={t:.5};check((paint()===idle)===v.calmN,'피격');w.hit=null;
        if(['full','calm','arena'].includes(mode)){
          u.busy=0;u.gauge=100;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          const bash=paint();check(paint(0,'atk'),'평타 자세');w.lunge=null;
          check((paint()===bash)===v.calmN,'방패 밀기');
        }
        u.veil=true;check(!wear(),'숨기');u.veil=false;check(wear(),'다시 보이기');
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')u.dead=true;
        else if(mode==='replace'){u.buffs.def={...u.buffs.def};foes.forEach(o=>o.hateT++);}
        else if(mode==='steal'){
          foes.forEach(o=>o.hate='other');check(!!wear()===big,'방어만 남음');delete u.buffs.def;
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<205;j++){
            m.tick(.05);m.drain();
            check(!!wear()===(!!u.buffs.def||foes.some(o=>o.hate===u.id&&o.hateT>m.t)),'만료 '+j);
          }
        }else{
          delete u.buffs.def;
          if(mode==='full')check(wear()&&((paint()!==idle)===big),'도발만 남으면 덧판 접기');
          foes.forEach(o=>o.hate=null);
        }
        check(!wear(),'방패 걷기');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='104,0,0,true','접은 방패와 덧판, 도발과 방어, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'redg',[5,7,9,11,12,14,15,17,19,22,25,30],(mark,labels)=>{
    if(mark===30)L.assert(labels[0].includes('4명 · 3타씩')&&labels[1].includes('4명 · 5타씩 · 1명 방어 강화'),'세 타와 다섯 타');
  });
};
