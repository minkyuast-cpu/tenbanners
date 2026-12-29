// 여진, 점사, 채널링의 자리, 맞은 사람과 밀린 칸, 물기와 발목 물살의 서로 다른 수명을 본다.
'use strict';
module.exports=async(page,L,hero)=>{
  const report=await page.evaluate(hero=>{
    const channel=hero==='namor';
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','mar');
    const before=JSON.stringify(D.G.save),cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','calm','lite','low','batch','early','late','empty','shield','boss','same',
      'wash','resist','strong','move','away','owner','replace','dead','reset','over','expire','immune','long','caster','veil','omit'];
    let n=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const key=D.wiUlt(hero,big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
      const sample=D.skillSample('mar',D.WI[hero],id,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=duel.sim;u=enemy?duel.B:duel.A;foes=[enemy?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(enemy){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const foe=foes[0];
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i,0));
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:3});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{wet:true}});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      if(mode==='strong')foes.forEach(o=>o.st.slow={p:50,t:20,by:'other'});
      if(mode==='long')foe.st.wet={p:0,t:25};
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=190;v.H=cv.height=150;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=enemy?-1:1;
      check(m.cast(u,id,null,true),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],w=v.vu[u.id],a=c.surf,fx=v.skfx.filter(z=>z.a===a),origin=a.x;
      const wear=(k,o=foe)=>M.worn(v,v.vu[o.id],k);
      check(D.SKFX[key].motion&&a.big===big&&fx.length===2&&!wear('snare')&&!wear('spray'),'준비');
      check(a.span===(big?(channel?1.642:.856):1.01)&&a.s===(enemy?-1:1),'시전 방향과 길이');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1993+1);
        return sum;
      }
      const scene=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=scene(),hits=[],push=[];
      check(first,'첫 장면');u.veil=true;check(!scene(),'은신');u.veil=false;
      for(let i=1;i<=(channel?60:48);i++){
        if(mode==='early'&&i===1||mode==='late'&&i===13)u.dead=true;
        if(mode==='away'&&i===13)m.moveTo(foe,0,0);
        if(mode==='move'&&i===13)m.moveTo(u,0,0);
        const dt=i===1&&mode==='batch'?(channel?1.9:1.15):.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        if(ev.some(e=>e.last)){
          if(mode==='same')ev.push({t:'status',id:foe.id,s:'wet',re:1},{t:'status',id:foe.id,s:'slow',re:1});
          if(mode==='wash'){foe.st={};ev.push({t:'cleanse',id:foe.id});}
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.05001,'판정 시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.type==='phys'&&e.v>0&&e.by===u.id)hits.at(-1).push(e.id);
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
        if(!a.end){check(!a.wet.length&&!a.slow.length,'마지막 타격 전');continue;}
        check(!!scene()===!v.calmN&&a.end===a.taps.at(-1),'마지막 장면');
        if(big&&mode==='full'){
          const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
          const rise=tail(.26);check(rise&&tail(.68)!==rise,channel?'암초 부서짐':'꼬리로 물 치기');
          u.veil=true;check(!tail(.26),'숨은 시전자');u.veil=false;
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!scene(),'효과 종료');
      const cut=mode==='early'||mode==='late'||channel&&big&&mode==='move';
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:big?(channel?2:4):1:big?6:2),'전체 타수 '+a.taps.length);
      check(a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'타격 대상');
      check(a.push.map(z=>[z.id,z.dx,z.dy]).join()===push.join(),'실제 밀림');
      // 왼쪽 칸부터 밀기 때문에 반대로 서면 앞사람도 빈자리를 따라간다.
      if(mode==='full')check(push.length===(enemy?5:4)&&hits.every(h=>h.length===5),'둘레 타격');
      if(mode==='boss')check(!push.length,'보스');
      if(mode==='empty'||mode==='shield')check(!hits.flat().length,'막힌 타격');
      if(mode==='away')check(hits[0].length===5&&hits.at(-1).length===4,'범위 이탈');
      if(mode==='move'&&channel&&big)check(a.cut&&!a.end&&!scene(),'이동으로 채널링 중단');
      else if(mode==='move')check(hits.at(-1).length===(big?0:5)&&a.x===(big?8:origin),'여진, 점사, 채널링');
      const num=cut||mode==='empty'||mode==='omit'||mode==='move'&&big?0:mode==='arena'?1:['same','away','wash'].includes(mode)?4:5;
      check(a.wet.length===(mode==='immune'?0:num)&&a.slow.length===(big&&mode!=='strong'?num:0),'젖음과 둔화 '+[num,a.wet.length,a.slow.length]);
      for(const o of foes){
        const slow=wear('snare',o),wet=wear('spray',o),mul=mode==='boss'?.5:mode==='resist'?.65:1;
        check(!!slow===a.slow.includes(o.id)&&!!wet===a.wet.includes(o.id),'실제 받은 두 상태');
        if(slow)check(slow.full===7*mul,'둔화 시간');
        if(wet)check(wet.full===(mode==='long'&&o===foe?25:(big?14:10)*mul),'젖은 시간');
      }
      const target=v.vu[foe.id],paint=(step=0)=>pixels(()=>M.drawTraces(g,target,v,94,72,'','',step,3));
      if(wear('spray')){
        target.hit=target.lunge=null;
        const idle=paint();check(idle,'남은 자국');
        check((paint(1)===paint(2))===v.calmN,'걷기');
        target.hit={t:.5};check((paint()===idle)===v.calmN,'피격');target.hit=null;
        if(mode==='reset')v.skReset();
        else if(mode==='dead')foe.dead=true;
        else if(mode==='over')m.result='win';
        else if(mode==='veil')foe.veil=true;
        else if(mode==='owner'){foe.st.wet.by='other';check(!wear('spray')&&!!wear('snare')===big,'다른 주인');delete foe.st.slow;}
        else if(mode==='replace'){for(const k in foe.st)foe.st[k]={...foe.st[k]};}
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let i=0;i<285;i++){
            m.tick(.05);m.drain();
            check(!!wear('spray')===!!foe.st.wet&&!!wear('snare')===!!foe.st.slow,'만료 '+i);
          }
        }else{
          if(mode==='caster'){u.dead=true;check(paint(),'시전자 사망');}
          if(mode==='full'&&big){
            target.lunge={t:.5};check(paint()!==idle,'발목 물살에 당겨짐');target.lunge=null;
            delete foe.st.slow;check(paint()&&paint()!==idle,'물방울만 남음');
          }
          delete foe.st.wet;delete foe.st.slow;
        }
        check(!paint(),'상태 종료');
        if(mode==='veil'){foe.veil=false;check(paint(),'은신 해제');}
      }
      n++;
    }
    return [n,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  },hero);
  L.assert(report.join()==='116,0,0,true',hero+' 양쪽 물기와 둔화, 저장 '+report);
};
