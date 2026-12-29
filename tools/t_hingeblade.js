// 두 차례 휘는 날, 여섯 번 물린 뒤 쏘는 한 발과 표식의 수명을 실제 판정과 견준다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','pike');
    const before=JSON.stringify(D.G.save),cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','up','down','calm','lite','low','batch','early','late','empty','shield','boss',
      'same','wash','resist','strong','away','off','owner','replace','dead','reset','over','expire','kill','immune','long','caster','veil','omit'];
    let n=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const key=D.wiUlt('renji',big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
      const sample=D.skillSample('pike',D.WI.renji,id,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=duel.sim;u=enemy?duel.B:duel.A;foes=[enemy?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(enemy){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:enemy?-1:1,foe=foes[0];
      if(mode==='empty'||dy)foes.forEach((o,i)=>m.moveTo(o,dy?1:i+1,dy?i+1:1));
      if(dy)m.moveTo(foe,u.x,u.y+dy);
      if(mode==='kill')foes.slice(1).forEach(o=>o.hp=1);
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:3});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      if(mode==='strong')foes.forEach(o=>o.st.mark={p:50,t:20,by:'other'});
      if(mode==='long')foe.st.mark={p:25,t:25};
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=190;v.H=cv.height=150;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=enemy?-1:1;
      check(m.cast(u,id,{x:u.x+dx,y:u.y+dy},true),'시전');
      const cast=m.drain(),tiles=cast.find(e=>e.t==='skill').tiles;v.handle(cast);
      const c=v.skLast[u.id],w=v.vu[u.id],a=c.hinge,fx=v.skfx.filter(z=>z.a===a);
      const wear=(o=foe)=>M.worn(v,v.vu[o.id],'seam');
      check(!wear()&&a.big===big&&D.SKFX[key].motion&&a.dx===dx&&a.dy===dy,'준비와 방향');
      check(a.len===tiles.length*16&&a.times.at(-1)===(big?.95:.512),'실제 직선과 판정 길이');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i++)sum+=px[i]*(i%1277+1);
        return sum;
      }
      const art=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const initial=art(),hits=[],push=[],mark=[];
      check(!!initial===(mode!=='off'),'준비 장면');u.veil=true;check(!art(),'은신');u.veil=false;
      for(let i=1;i<=44;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===8)u.dead=true;
        if(mode==='away'&&i===7)m.moveTo(foe,1,1);
        const dt=mode==='batch'&&i===1?1.12:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const t=a.times[hits.length];check(m.t>=t-.00001&&m.t-t<dt+.00001,'판정 시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.type===(u.dtype||'phys')&&e.v>0&&e.by===u.id)hits.at(-1).push(e.id);
          if(e.t==='knock'){
            const z=v.vu[e.id],x=(e.x-z.tx)*16,y=(e.y-z.ty)*16;
            if(x||y)push.push([e.id,x,y]);
          }
          if(e.t==='status'&&e.s==='mark'&&mode!=='strong'&&!(e.id===foe.id&&['same','wash'].includes(mode)))mark.push(e.id);
        }
        if(ev.some(e=>e.last)){
          if(mode==='same')ev.push({t:'status',id:foe.id,s:'mark'});
          if(mode==='wash'){delete foe.st.mark;ev.push({t:'cleanse',id:foe.id});}
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&initial&&!a.cut&&mode!=='batch')check((art()===initial)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.length===hits.length&&a.taps.every((t,j)=>t.hits.map(h=>h.id).join()===hits[j].join()),'사이 타격');
        if(a.cut)check(!a.end&&!art()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');
        if(!a.end){check(!wear()&&!a.marks.length,'마지막 전');continue;}
        check(a.end===a.taps.at(-1)&&!!art()===(mode!=='off'),'마지막 박자');
        check(a.end.push.map(h=>[h.id,h.dx,h.dy]).join()===push.join(),'실제 밀림');
        if(mode==='full'){
          const blast=art(),clock=v.gclk;v.gclk+=.16;const recoil=art();
          check(recoil&&blast!==recoil,'칼을 거두거나 포구를 젖히기');
          v.lite=v.lowFx=true;check(art()!==recoil,'효과 줄이기');
          v.skillPreview=true;check(art()===recoil,'구경 중 자동 절약');
          v.skillPreview=v.lite=v.lowFx=false;v.gclk=clock;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),middle=tail(.42);
            check(middle&&tail(.71)!==middle,'어깨에 잠긴 톱니');
            foe.veil=true;check(tail(.42)!==middle,'은신한 적 제외');foe.veil=false;
          }
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!art(),'끝동작 종료');
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&hits.length===(cut?mode==='early'?0:a.times.filter(t=>t<=.35).length:big?7:4),'총 타격 수');
      if(mode==='full')check(hits.every(h=>h.length===(big?5:4))&&mark.length===(big?5:0),'줄에 선 적');
      if(mode==='boss')check(!push.length,'보스');
      if(mode==='empty'||mode==='shield')check(!hits.flat().length,'빈 칸과 막힘');
      if(mode==='away')check(hits[0].length===hits.at(-1).length+1,'이탈');
      check(a.marks.map(h=>h.id).join()===mark.join()&&foes.every(o=>!!wear(o)===mark.includes(o.id)),'남은 표식');
      if(wear()){
        const z=foe.st.mark,r=v.vu[foe.id],trace=(step=0)=>pixels(()=>M.drawTraces(g,r,v,92,72,'','',step,3));
        check(z.p===25&&z.t===(mode==='long'?25:mode==='boss'?5:mode==='resist'?6.5:10),'표식 시간과 힘');
        r.lunge=r.hit=null;foe.face=foe.x>u.x?-1:1;
        const idle=trace(),left=trace(1),right=trace(2);
        if(['full','lite','calm'].includes(mode)){
          foe.busy=0;foe.gauge=100;m.attack(foe,u);v.handle(m.drain());check(r.lunge,'평타');
          r.lunge.t=.5;const jab=trace();r.lunge=null;
          m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());r.hit.t=.5;
          check(idle&&new Set([idle,left,right,jab,trace()]).size===(v.calmN?1:5),'걸음과 공격, 피격');
        }
        if(mode==='dead')foe.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='over')m.result='win';
        else if(mode==='veil')foe.veil=true;
        else if(mode==='owner')z.by='other';
        else if(mode==='replace')foe.st.mark={...z};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let i=0;i<210;i++){m.tick(.05);m.drain();check(!!wear()===!!foe.st.mark,'실제 만료');}
        }else{
          if(mode==='caster'){u.dead=true;check(trace(),'시전자 사망');}
          delete foe.st.mark;
        }
        check(!trace(),'표식 종료');
        if(mode==='veil'){foe.veil=false;check(trace(),'은신 해제');}
      }
      n++;
    }
    return [n,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='128,0,0,true','두 마디 칼, 적과 아군, 남은 표식과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'renji',[5,7,9,11,13,15,18,21],(m,t)=>{
    if(m===18)L.assert(t[0]==='4명 · 4타씩'&&t[1]==='5명 · 7타씩 · 1칸 밀침','일곱 번째 타격');
  });
};
