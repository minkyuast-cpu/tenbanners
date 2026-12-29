// 실제 8·13타, 막타의 적과 아군 게이지, 발목에 남은 둔화가 각기 판정을 따라가는지 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','cle');
    const before=JSON.stringify(D.G.save),cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','up','down','calm','lite','low','batch','early','late','empty','shield','boss',
      'same','wash','resist','strong','away','dry','owner','replace','dead','reset','over','expire','kill','immune','long','caster','veil','omit'];
    let runs=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const key=D.wiUlt('tailung',big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
      const sample=D.skillSample('cle',D.WI.tailung,id,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=duel.sim;u=enemy?duel.B:duel.A;foes=[enemy?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(enemy){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const dy=mode==='up'?-1:mode==='down'?1:0,foe=foes[0];
      if(mode==='empty'||dy)foes.forEach((o,i)=>m.moveTo(o,1,i+1));
      if(dy)m.moveTo(foe,u.x,u.y+dy);
      if(mode==='kill')foes.slice(1).forEach(o=>o.hp=1);
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:3});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      if(mode==='strong')foes.forEach(o=>o.st.slow={p:50,t:20,by:'other'});
      if(mode==='long')foe.st.slow={p:0,t:25};
      if(mode==='dry')m.units.forEach(o=>o.gauge=o.side===u.side?100:0);
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=190;v.H=cv.height=150;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=enemy?-1:1;
      check(m.cast(u,id,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],w=v.vu[u.id],a=c.scroll,fx=v.skfx.filter(z=>z.a===a);
      const wear=(o=foe)=>M.worn(v,v.vu[o.id],'snare');
      check(D.SKFX[key].motion&&a.big===big&&fx.length===2&&!wear(),'준비');
      check(a.times.length===(big?13:8)&&a.times.at(-1)===(big?1.24:.664),'도약의 박자');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1993+1);
        return sum;
      }
      const scene=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=scene(),hits=[],drain=[],gifts=[],marks=[];
      check(first,'첫 장면');u.veil=true;check(!scene(),'은신');u.veil=false;
      for(let i=1;i<=56;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===7)u.dead=true;
        if(mode==='away'&&i===6)m.moveTo(foe,2,2);
        const dt=i===1&&mode==='batch'?1.31:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status'&&e.t!=='gauge');
        if(ev.some(e=>e.last)){
          if(mode==='same')ev.push({t:'status',id:foe.id,s:'slow',re:1});
          if(mode==='wash'){delete foe.st.slow;ev.push({t:'cleanse',id:foe.id});}
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.05001,'판정 시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.type==='magic'&&e.v>0&&e.by===u.id)hits.at(-1).push(e.id);
          if(e.t==='gauge'&&e.by===u.id){
            (e.v<0?drain:gifts).push(e.id);
            if(mode==='full'||mode==='boss')check(e.v===(e.v>0?20:(big?-40:-30)*(mode==='boss'?.5:1)),'게이지 수치');
          }
          if((mode==='same'||mode==='wash')&&e.id===foe.id)continue;
          if(e.t==='status'&&e.s==='slow'&&mode!=='strong')marks.push(e.id);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&!a.cut&&mode!=='batch')check((scene()===first)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!wear()&&!scene()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');
          continue;
        }
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk,'타격 시각');
        if(!a.end){check(!wear()&&!a.drain.length&&!a.gifts.length,'마지막 타격 전');continue;}
        check(!!scene()===!v.calmN&&a.end===a.taps.at(-1),'마지막 장면');
        if(big&&mode==='full'){
          const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
          const fall=tail(.26);check(fall&&tail(.68)!==fall,'접힌 두루마리의 여파');
          u.veil=true;check(!tail(.26),'숨은 시전자');u.veil=false;
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!scene(),'효과 종료');
      const cut=mode==='early'||mode==='late',loss=['away','kill','same','wash'].includes(mode);
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:2:big?13:8),'전체 타수 '+a.taps.length);
      check(a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'타격 대상');
      check(a.drain.join()===drain.join()&&a.gifts.join()===gifts.join(),'게이지 대상');
      check(a.slow.join()===marks.join(),'실제 둔화');
      if(mode==='full')check(drain.length===5&&gifts.length===(big?2:0)&&hits.every(h=>h.length===5),'둘레 타격과 기운 나눔');
      if(mode==='boss')check(a.slow.length===5,'보스');
      if(mode==='dry')check(!drain.length&&!gifts.length,'적이 비고 아군이 찬 게이지');
      if(mode==='empty'||mode==='shield')check(!hits.flat().length,'막힌 타격');
      if(mode==='away')check(hits[0].length===5&&hits.at(-1).length===4,'범위 이탈');
      const num=cut||mode==='empty'||mode==='omit'?0:dy||mode==='arena'||mode==='kill'?1:loss?4:5;
      check(marks.length===(mode==='strong'||mode==='immune'?0:num),'남은 상태 수');
      for(const o of foes){
        const slow=wear(o);
        check(!!slow===marks.includes(o.id),'발목');
        if(slow)check(slow.full===(mode==='long'&&o===foe?25:(big?10:8)*(mode==='boss'?.5:mode==='resist'?.65:1)),'둔화 시간');
      }
      const target=v.vu[foe.id],paint=(step=0)=>pixels(()=>M.drawTraces(g,target,v,94,72,'','',step,3));
      if(wear()){
        target.hit=target.lunge=null;
        const idle=paint();check(idle,'남은 자국');
        check((paint(1)===paint(2))===v.calmN,'걷기');
        target.hit={t:.5};check((paint()===idle)===v.calmN,'피격');target.hit=null;
        if(['full','calm','arena'].includes(mode)){
          foe.busy=0;foe.gauge=100;m.attack(foe,u);v.handle(m.drain());
          check(target.lunge,'평타');target.lunge.t=.5;
          const swinging=paint();target.lunge=null;
          check((paint()===swinging)===v.calmN,'발놀림에 맞춘 자국');
        }
        if(mode==='reset')v.skReset();
        else if(mode==='dead')foe.dead=true;
        else if(mode==='over')m.result='win';
        else if(mode==='veil')foe.veil=true;
        else if(mode==='owner')foe.st.slow.by='other';
        else if(mode==='replace')foe.st.slow={...foe.st.slow};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let i=0;i<205;i++){m.tick(.05);m.drain();check(!!wear()===!!foe.st.slow,'만료 '+i);}
        }else{
          if(mode==='caster'){u.dead=true;check(paint(),'시전자 사망');}
          if(mode==='full'){foe.st.slow.t*=.2;check(idle!==paint(),'풀리는 자국');}
          delete foe.st.slow;
        }
        check(!paint(),'상태 종료');
        if(mode==='veil'){foe.veil=false;check(paint(),'은신 해제');}
      }
      runs++;
    }
    return [runs,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='128,0,0,true','급소와 두루마리, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'tailung',[4,6,8,10,12,14,16,18,20,24,30],(mark,labels)=>{
    if(mark===30)L.assert(labels[0].includes('8타씩')&&labels[1].includes('13타씩'),'여덟 타와 열세 타');
  });
};
