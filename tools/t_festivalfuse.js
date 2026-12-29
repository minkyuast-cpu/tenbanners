// 폭죽의 표적과 실제 타격, 전법으로 빠지는 방향, 도발과 둔화의 남은 시간을 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','cav');
    const before=JSON.stringify(D.G.save),cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','calm','lite','low','batch','early','late','empty','shield','boss','same',
      'wash','resist','strong','gear','away','owner','replace','dead','reset','over','expire','immune','long','caster','veil','omit','up','down','edge'];
    let n=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const key=D.wiUlt('buggy',big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
      const sample=D.skillSample('cav',D.WI.buggy,id,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=duel.sim;u=enemy?duel.B:duel.A;foes=[enemy?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(enemy){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const foe=foes[0],dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:enemy?-1:1;
      if(dy)m.moveTo(foe,u.x,u.y+dy);
      if(mode==='edge')m.moveTo(u,enemy?1:m.w-2,2);
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i,0));
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:3});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      if(mode==='strong')foes.forEach(o=>o.st.slow={p:50,t:20,by:'other'});
      if(mode==='long')foe.st.slow={p:0,t:25};
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=190;v.H=cv.height=150;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=enemy?-1:1;
      check(m.cast(u,id,{x:u.x+dx,y:u.y+dy},true),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],w=v.vu[u.id],a=c.festival,fx=v.skfx.filter(z=>z.a===a),bells=()=>M.worn(v,w);
      const wear=(k,o=foe)=>M.worn(v,v.vu[o.id],k);
      check(D.SKFX[key].motion&&a.big===big&&fx.length===2&&!wear('snare')&&!bells(),'준비');
      check(a.span===(big?1.272:1.01)&&Math.abs(a.dx-dx)<.01&&Math.abs(a.dy-dy)<.01&&a.len===c.e.tiles.length*16,'시전 방향과 길이');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1993+1);
        return sum;
      }
      const scene=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=scene(),hits=[],push=[],calls=[];
      check(first,'첫 장면');u.veil=true;check(!scene(),'은신');u.veil=false;
      for(let i=1;i<=62;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===13)u.dead=true;
        if(mode==='away'&&i===13){m.moveTo(foe,2,2);v.vu[foe.id].x=v.vu[foe.id].y=2;}
        const dt=i===1&&mode==='batch'?1.45:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        if(ev.some(e=>e.last)){
          if(mode==='same')ev.push({t:'status',id:foe.id,s:'slow',re:1});
          if(mode==='wash'){foe.st={};ev.push({t:'cleanse',id:foe.id});}
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.05001,'판정 시각');
            check(Array.isArray(e.ids),'중간 타격 대상');
            hits.push([]);
          }
          if(e.t==='hit'&&e.type==='phys'&&e.v>0&&e.by===u.id)hits.at(-1).push(e.id);
          if(e.t==='taunt'&&e.id===u.id){
            if(mode==='gear')e.g=1;
            else calls.push(...e.ids);
          }
          const z=v.vu[e.id];
          if(e.t==='knock'&&(z.tx!==e.x||z.ty!==e.y))push.push([e.id,(e.x-z.tx)*16,(e.y-z.ty)*16]);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&!a.cut&&mode!=='batch')check((scene()===first)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!scene()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');
          continue;
        }
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk,'타격 시각');
        if(!a.end){check(!bells()&&!a.slow.length,'마지막 타격 전');continue;}
        check(!!scene()===!v.calmN&&a.end===a.taps.at(-1),'마지막 장면');
        check(!!bells()===!!calls.length&&a.calls.map(h=>h.id).join()===calls.join(),'도발한 대상');
        check(a.calls.every(h=>h.until===m.t+(big?6:5)/(mode==='boss'?2:1)),'도발 시간');
        if(big&&mode==='full'){
          const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
          const rise=tail(.26);check(rise&&tail(.68)!==rise,'색종이와 불꽃');
          u.veil=true;check(!tail(.26),'숨은 시전자');u.veil=false;
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!scene(),'효과 종료');
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:1:big?4:2),'전체 타수 '+a.taps.length);
      check(a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'타격 대상');
      check(a.push.map(z=>[z.id,z.dx,z.dy]).join()===push.join(),'실제 밀림');
      if(mode==='full'){
        check(hits.every(h=>h.length===5)&&calls.length===5&&a.slow.length===5,'다섯 명');
        check(enemy?!a.ride:a.ride&&a.ride.to[0]===a.ride.from[0]-2*dx,'유인');
        check(push.length===(big?1:0),'맨 뒤 한 칸');
      }
      if(mode==='boss')check(!push.length,'보스');
      if(mode==='empty'||mode==='shield')check(!hits.flat().length,'막힌 타격');
      if(mode==='away')check(hits[0].length===5&&hits.at(-1).length===(big?5:4)&&
        (a.center.y<70)===big,'처음 맞은 적을 따라감');
      const num=cut||['empty','edge','omit','strong','immune'].includes(mode)?0:dy||mode==='arena'?1:
        ['same','wash'].includes(mode)||mode==='away'&&!big?4:5;
      check(a.slow.length===num,'둔화 '+[num,a.slow.length]);
      for(const o of foes){
        const slow=wear('snare',o),mul=mode==='boss'?.5:mode==='resist'?.65:1;
        check(!!slow===a.slow.includes(o.id),'실제 걸린 둔화');
        if(slow)check(slow.full===(mode==='long'&&o===foe?25:(big?7:5)*mul),'둔화 시간');
      }
      const target=v.vu[foe.id],paint=(step=0)=>pixels(()=>M.drawTraces(g,target,v,94,72,'','',step,3));
      const ring=(step=0)=>pixels(()=>M.dress(g,bells(),w,v,94,72,true,'','',step,3));
      if(bells()){
        w.hit=w.lunge=null;
        check(ring()&&((ring(1)===ring(2))===v.calmN),'걸을 때 흔들리는 방울');
        if(mode==='owner'){
          for(const o of foes)o.hate='other';
          check(!bells()&&paint(),'다른 도발');
        }
      }
      if(wear('snare')){
        target.hit=target.lunge=null;
        const idle=paint();check(idle,'매듭');
        check((paint(1)===paint(2))===v.calmN,'걷기');
        target.hit={t:.5};check((paint()===idle)===v.calmN,'피격');target.hit=null;
        if(mode==='reset')v.skReset();
        else if(mode==='dead')foe.dead=true;
        else if(mode==='over')m.result='win';
        else if(mode==='veil')foe.veil=true;
        else if(mode==='replace')foe.st.slow={...foe.st.slow};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let i=0;i<145;i++){
            m.tick(.05);m.drain();
            check(!!wear('snare')===!!foe.st.slow&&!!bells()===(foe.hate===u.id&&foe.hateT>m.t),'만료 '+i);
          }
        }else{
          if(mode==='caster'){u.dead=true;check(!bells()&&paint(),'시전자 사망');}
          if(mode==='full'){
            target.lunge={t:.5};check(paint()!==idle,'매듭 늘어남');target.lunge=null;
            foe.st.slow.t*=.2;check(paint()!==idle,'풀리는 끈');
          }
          delete foe.st.slow;
        }
        check(!paint(),'상태 종료');
        if(mode==='veil'){foe.veil=false;check(paint(),'은신 해제');}
      }
      n++;
    }
    return [n,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='128,0,0,true','폭죽과 폭탄, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'buggy',[5,7,10,13,15,16,17,18,19,21,24,27,31],(mark,labels)=>{
    if(mark===18)L.assert(labels[0].includes('2타씩 · 5명 둔화')&&labels[1].includes('4타씩 · 1칸 밀침'),'두 타와 네 타');
  });
};
