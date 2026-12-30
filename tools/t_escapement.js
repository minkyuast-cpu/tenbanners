// 빠른 타격도 한 박자씩 읽어 실제로 맞은 자리, 남은 둔화와 마지막 이동을 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('가람','cle'),before=JSON.stringify(save);
    const modes=['full','inherit','arena','live','one','drop','move','shield','boss','resist','immune','partial','empty','quiet',
      'low','lite','manual','auto','batch','first','mid','last','off','omit','reset','over','veil','dead','clean','refresh','same','expire'];
    // 전용 조각의 두 층을 실제로 그려 네모와 캐시된 그림을 함께 센다.
    const peak=[0,0];
    let count=0,calls=0;
    for(const method of ['fillRect','drawImage']){
      const fn=g[method];g[method]=function(...args){calls++;return fn.apply(this,args);};
    }
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const base=D.wiUlt('jotaro',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,why)=>{if(!ok)throw Error([key,side,mode,why].join(' '));};
      const sample=D.skillSample('cle',D.WI.jotaro,key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'jotaro',wiShowA:big});
        const duel=D.arenaDuel(spec,spec,{seed:52,hall:true,hpk:5,live:mode==='live'});
        m=duel.sim;u=side>0?duel.A:duel.B;foes=[side>0?duel.B:duel.A];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const f=foes[0],n=big?40:12,duration=big?1.6:.436;
      Object.assign(u,{face:side,busy:0,uc:100,gauge:100,mp:999,mmp:999,cd:{}});
      if(mode==='live')u.skills=[key];
      for(const o of foes){
        o.mhp=o.hp=1e6;o.gauge=mode==='empty'?0:mode==='partial'?9:100;
        if(mode==='shield')o.buffs.shd={p:1e6,t:10};
      }
      if(mode==='one')foes.slice(1).forEach(o=>{m.unplace(o);o.dead=true;});
      if(mode==='boss')f.role='boss';
      if(mode==='immune')f.fx=Object.assign({},f.fx,{immune:{slow:true}});
      if(mode==='resist')f.fx=Object.assign({},f.fx,{stRes:.6});
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:44,pois:[],decor:[]});
      v.sim=m;v.skReset();v.tele={};v.vu={};v.ultDim=null;v.shake=v.time=0;v.sfxT={};v.sfx=()=>{};
      v.W=cv.width=224;v.H=cv.height=160;v.spd=v.k=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=['lite','auto'].includes(mode);v.lowFx=['low','auto'].includes(mode);
      v.calmN=mode==='quiet';v.fxK=mode==='manual'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.gear,fx=v.skfx.filter(p=>p.a===a),w=v.vu[f.id],trace=o=>M.worn(v,v.vu[o.id],'snare');
      check(c.id===base&&a===c.motionState&&a.big===big&&D.SKFX[base].own&&D.SKFX[base].motion,'전용 등록');
      check(c.e.dur===duration&&a.times.length===n&&a.pieces===n&&c.S.eff[0].m===(big?2.1:1.6),'시간과 피해');
      check(c.S.n===5&&c.S.eff[1].dur===(big?7:5)&&(!big||c.S.eff[2].v===-25),'적 다섯과 상태');
      if(mode==='full')check(a.boost===.75,'여럿일 때');
      if(mode==='one')check(a.boost===1.35,'한 명일 때');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const d=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<d.length;i+=4)sum+=(d[i]+d[i+1]+d[i+3])*(i%1997+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=draw(),cancel=['first','mid','last'].includes(mode);
      check(!!start===(mode!=='off')&&fx.length===(mode==='off'?0:v.calmN?1:2),'첫 장면');
      v.skFrame(0);check(draw()===start,'멈춘 시계');u.veil=true;check(!draw(),'시전자 숨기기');u.veil=false;
      const loss=[],taps=[],slow=[],shots=[];
      let blink,blocks=0,hits=0,held=false;
      for(let j=1;j<=58;j++){
        if(mode==='first'&&j===1||mode==='mid'&&j===6||mode==='last'&&j===(big?30:9))u.dead=true;
        if(j===5&&mode==='drop'){m.unplace(f);f.dead=true;}
        if(j===5&&mode==='move'){
          const prev=draw();m.moveTo(f,1,1);w.x=w.tx=f.x;w.y=w.ty=f.y;check(draw()!==prev,'이동 추적');
        }
        const dt=mode==='batch'&&j===1?1.68:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||!['status','gauge','blink'].includes(e.t));
        let seq;
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const at=a.times[taps.length];check(m.t+1e-6>=at&&m.t<at+dt+.00001,'타격 시각');
            taps.push(seq={ids:e.ids,hits:[],blocks:[],at:v.gclk,last:!!e.last});
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic'){seq.hits.push(e.id);hits++;}
          if(e.t==='shd'&&e.v>0){seq.blocks.push(e.id);blocks++;}
          if(e.t==='status'&&e.s==='slow')slow.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss.push([e.id,-e.v]);
          if(e.t==='blink'&&e.id===u.id)blink=e;
        }
        if(mode==='same'&&seq?.last){
          m.addStatus(f,'slow',9,0,'other');ev.push(...m.drain());
        }
        v.handle(ev);v.skFrame(v.gdt);
        check(a.taps.length===taps.length,'한 타씩 읽기');
        if(seq){
          const b=a.taps[a.taps.length-1];
          for(const h of b.hits){
            const unit=v.vu[h.id];
            check(a.lit[h.id].at===v.gclk&&unit.x*16+8===h.x&&unit.y*16+6===h.y,'각 타격 자리');
          }
        }
        if(mode==='full'){
          calls=0;
          for(const p of v.skfx)if(p.a===a)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          peak[+big]=Math.max(peak[+big],calls+v.skfx.length);
        }
        if(!a.end){
          check(!a.jump&&!a.loss.length&&!foes.some(trace),'마지막 타격 전');
          if(a.cut)check(!draw()&&!v.scenes.length&&!v.ultDim&&!c.v.cast,'중단');
          if(mode==='full'&&[1,3,5,7].includes(j))shots.push(draw());
          if(mode==='quiet'&&j===6)check(draw()===start,'동작 줄이기');
          if(big&&mode==='full'&&j===25){
            const hold=draw();v.gclk+=.21;
            check(taps.length===39&&draw()===hold&&hold,'마흔째 전의 멈춤쇠');held=true;v.gclk-=.21;
          }
          continue;
        }
        if(!seq)continue;
        check(seq.last&&a.end===a.taps[n-1]&&a.end.at===v.gclk,'마지막 박자');
        check(a.loss.map(z=>[z.id,z.n]).join()===loss.join(),'깎인 게이지만');
        if(blink)check(a.jump&&a.jump.tx===blink.x*16+8&&a.jump.ty===blink.y*16+12&&a.jump.x===a.x&&a.jump.y===a.y+6,'이동한 자리');
        else check(!a.jump,'제자리');
        if(mode!=='off')check(draw(),'마무리');
        if(mode==='quiet')check(!v.scenes.length&&!v.shake,'동작 줄이기');
        for(const o of foes){
          const has=slow.includes(o.id)&&!(mode==='same'&&o===f);
          check(!!trace(o)===has,'둔화된 발 '+o.id);
          if(has)check(trace(o).full===o.st.slow.t,'둔화 시간');
        }
        if(mode==='boss'||mode==='resist')check(Math.abs(trace(f).full-(big?7:5)*(mode==='boss'?.5:.4))<.001,'둔화 저항');
        if(mode==='immune'||mode==='same')check(!trace(f),'면역 또는 다른 둔화');
        if(mode==='one'){
          const now=draw();a.boost=1;check(now!==draw(),'금빛 소매');a.boost=1.35;
        }
        if(mode==='full'){
          const clk=v.gclk;v.gclk+=.16;
          const show=draw();check(show&&a.jump,'여운');
          const q=a.jump;a.jump=null;check(draw()!==show,'이동 자국');a.jump=q;
          v.lowFx=v.lite=true;check(draw()!==show,'자동 절약');
          v.skillPreview=true;check(draw()===show,'기술 구경');
          v.fxK=.55;check(draw()!==show,'직접 줄이기');
          v.fxK=1;v.lowFx=v.lite=v.skillPreview=false;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.3)&&tail(.3)!==tail(.7),'부서진 톱니');
            const z=a.loss.pop();check(draw()!==show,'금니');a.loss.push(z);
          }
          const mark=()=>pixels(()=>M.dress(g,trace(f),w,v,76,55,true,'','',0,1));
          const cur=mark();v.gclk+=.28;check(cur&&cur!==mark(),'흔들리는 추');v.gclk=clk;
        }
        if(mode==='over'){m.result='win';check(!draw()&&!trace(f),'전투 끝');}
        if(mode==='reset'){v.skReset();check(!v.skfx.length&&!v.scenes.length&&!trace(f),'초기화');}
        if(mode==='veil'){f.veil=true;check(!trace(f),'은신');f.veil=false;check(trace(f),'은신 해제');}
        if(mode==='dead'){f.dead=true;check(!trace(f),'사망');}
        if(mode==='clean'){f.st={};check(!trace(f),'해제');}
        if(mode==='refresh'){m.addStatus(f,'slow',11,0,'other');check(!trace(f),'다른 둔화');m.drain();}
        if(mode==='expire'){f.st.slow.t=0;check(!trace(f),'만료');}
      }
      count++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'그림 회수');
      for(const [j,b] of a.taps.entries()){
        const r=taps[j];
        check(b.at===r.at&&b.aim.map(h=>h.id).join()===r.ids.join(),'겨눈 적 '+j);
        check(b.hits.map(h=>h.id).join()===r.hits.join()&&b.blocks.map(h=>h.id).join()===r.blocks.join(),'닿은 적 '+j);
      }
      if(cancel){check(a.cut&&!a.end&&!slow.length&&!loss.length&&!blink,'중단');continue;}
      check(!a.cut&&taps.length===n&&a.end,'연타 수');
      if(mode==='full'){
        check((!big||held)&&shots.every(Boolean)&&new Set(shots).size===4,'멈춤과 연타');
        check(slow.length===5&&!!blink&&loss.length===(big?5:0),'다섯 명');
        u.busy=0;u.gauge=100;m.attack(u,f);v.handle(m.drain());
        check(!draw()&&trace(f)&&a.taps.length===n,'다음 평타');
      }
      if(mode==='shield')check(blocks&&!hits,'피해 흡수');
      if(mode==='empty')check(!loss.length,'빈 게이지');
      if(mode==='partial'&&big)check(loss.length===5&&loss.every(z=>z[1]===9),'게이지 아홉');
      if(mode==='drop')check(!trace(f)&&a.end.aim.length===4,'사라진 적');
    }
    return [count,modes.length*4,X.stat.err,X.stat.over,before===JSON.stringify(save),...peak];
  });
  L.assert(report[0]===report[1]&&report.slice(2,5).join()==='0,0,true','강철 장갑과 멈춤쇠 '+report);
  L.assert(report[5]>0&&report[5]<=400&&report[6]>0&&report[6]<=400&&report[6]<=report[5]+8,'네모와 그림 호출 상한 '+report.slice(5));
  await require('./skill-replay')(page,shot,L,'jotaro',[3,4,5,6,7,8,9,10,12,14,15,17,19,20,21,23,25,28,30]);
};
