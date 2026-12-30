// 까마귀 한 번, 달 조각 다섯 번. 중단된 시전과 끝까지 남은 화상, 둔화, 게이지가 맞는지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','sha'),before=JSON.stringify(save);
    const modes=['full','early','channel','last','batch','inherit','arena','live','calm','lite','low','auto','preview','manual',
      'north','south','near','away','off','shield','empty','half','burn','slow','both','boss','resist','strong','missing','later',
      'dead','caster','veil','kill','cleanse','replace','other','split','detach','expire','reset','win'];
    let runs=0,peak=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const base=D.wiUlt('narutto',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('sha',D.WI.narutto,key,true);
      let m=s.sim,u=m.byId[m.heroId],foe=m.live('enemy')[0];
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'narutto',wiShowA:big});
        const duel=D.arenaDuel(spec,spec,{seed:31,hall:true,hpk:6,live:mode==='live'});
        m=duel.sim;u=side>0?duel.A:duel.B;foe=side>0?duel.B:duel.A;
        m.moveTo(u,side>0?4:8,4);m.moveTo(foe,6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      if(mode==='north'||mode==='south')m.moveTo(foe,u.x,u.y+(mode==='north'?-3:3));
      if(mode==='near')m.moveTo(foe,u.x+side,u.y);
      foe.gauge=mode==='empty'?0:mode==='half'?14:100;
      foe.mhp=1e5;foe.hp=mode==='kill'?1:foe.mhp;
      if(mode==='shield')foe.buffs.shd={p:1e6,t:5};
      if(['burn','slow','both'].includes(mode))foe.fx={immune:{burn:mode!=='slow',slow:mode!=='burn'}};
      if(mode==='boss')foe.role='boss';
      if(mode==='resist')foe.fx={stRes:.5};
      if(mode==='strong')foe.st.burn={p:7,t:13,acc:0,by:'prior'};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=224;v.H=cv.height=164;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;v.sfx=()=>{};
      v.skillPreview=mode==='preview';if(v.skillPreview||mode==='auto')v.lite=v.lowFx=true;
      if(mode==='manual')v.fxK=.55;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=side;u.cd={};u.mp=u.mmp=999;
      if(mode==='live')u.skills=[key];
      check(m.cast(u,key,foe,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.ember,fx=v.skfx.filter(p=>p.a===a),w=v.vu[foe.id];
      const gear=()=>M.worn(v,c.v),burn=()=>M.worn(v,w,'cinder'),slow=()=>M.worn(v,w,'snare');
      const plan=big?[.311,.622,.933,1.244,1.555]:[.32],hits=[];
      check(c.id===base&&a.big===big&&a.target===foe.id&&D.SKFX[base].motion&&M.solo.narutto,'등록');
      check(a.times.length===plan.length&&plan.every((h,i)=>Math.abs(h-a.times[i])<.001),'타격 시각 '+a.times);
      check(c.S.eff[0].m===(big?3.8:3)&&a.heat===(big?4:3),'피해와 화상');
      check(fx.length===(mode==='off'?0:2),'그림 수');
      check(M.compactCast(v)===['low','manual','calm','lite','auto'].includes(mode),'절약 모드');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=()=>pixels(()=>{
        let rects=0;const raw=g.fillRect;g.fillRect=function(){rects++;return raw.apply(this,arguments);};
        try{for(const p of fx)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}
        finally{g.fillRect=raw;}
        peak=Math.max(peak,rects);
      });
      const first=paint();
      check(!!first===(mode!=='off'),'준비');
      let drain=0;
      for(let j=1;j<=70;j++){
        if(j===1&&mode==='early')u.dead=true;
        if(big&&j===30&&mode==='last')foe.dead=true;
        if(big&&j===9&&mode==='channel')m.moveTo(u,u.x,1);
        if(j===4&&mode==='away'){m.moveTo(foe,2,1);w.x=2;w.y=1;}
        const dt=j===1&&mode==='batch'?2:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='missing'||e.t!=='status');
        const done=ev.some(h=>h.t==='beat'&&h.last);
        if(mode==='later'&&done)ev.push({t:'statusEnd',s:'slow',id:foe.id},{t:'statusEnd',s:'burn',id:foe.id});
        if(mode==='cleanse'&&done){
          foe.busy=0;check(m.cast(foe,'cure',foe,true),'정화');ev.push(...m.drain());
        }
        const beat=ev.some(e=>e.t==='beat'||e.t==='ultPulse');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            check(e.ids.length===1&&e.ids[0]===foe.id,'단일 표적');
            if(mode!=='batch')check(m.t>=plan[hits.length]-.001&&m.t<plan[hits.length]+dt+.001,'박자 '+e.i);
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='gauge'&&e.id===foe.id&&e.by===u.id)drain-=e.v;
        }
        v.handle(ev);v.skFrame(v.gdt);
        if(!a.end)check(!burn()&&!slow()&&!gear()&&!a.links.length&&!a.drain,'시전 도중 자국 없음');
        if(j===1&&first&&!a.cut&&mode!=='batch')check((paint()===first)===v.calmN,'동작 줄이기');
        if(mode==='full'&&beat){
          check(paint()&&paint()!==first&&a.taps.length===hits.length,'명중');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          if(big&&a.end){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            check(finish(.23)&&finish(.23)!==finish(.7),'달 조각 낙하');
            for(const k of ['calmN','lite','lowFx']){
              v[k]=true;check(!finish(.23),k+' 끝동작 생략');v[k]=false;
            }
            v.skillPreview=v.lowFx=v.lite=true;
            check(finish(.23),'구경 중 자동 절약에서 마무리');
            v.fxK=.55;check(!finish(.23),'구경 중 직접 줄인 효과 생략');
            v.fxK=1;v.skillPreview=v.lowFx=v.lite=false;
          }
        }
        if(mode==='full'&&j<55)paint();
        if(mode==='calm'&&j===10){
          const freeze=paint();v.gclk+=.15;
          check(freeze&&freeze===paint(),'동작 줄이기 명중 뒤 고정');v.gclk-=.15;
        }
        if(mode==='away'&&beat)check(a.taps.at(-1).x===40&&a.taps.at(-1).y===22,'이동한 자리');
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!v.tele['q'+c.qid],'연출 회수');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()),'실제 명중 수');
      if(mode==='early'||big&&['channel','last','kill'].includes(mode)){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!gear()&&!paint(),'중단');
        check(hits.length===(mode==='early'?0:mode==='last'?4:1),'끊긴 박자');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length&&a.drain===drain,'끝 박자와 게이지');
      if(mode==='shield')check(!hits.flat().length&&a.taps.every(b=>b.blocks.length)&&gear(),'방패가 막은 피해');
      if(['missing','later','both','cleanse','kill'].includes(mode)){check(!burn()&&!slow()&&!gear(),'상태 없음');continue;}
      const heat=!['strong','burn'].includes(mode),bind=big&&mode!=='slow';
      check(!!burn()===heat&&!!slow()===bind&&!!gear()===(heat||bind),'화상과 둔화');
      const mult=['boss','resist'].includes(mode)?.5:1;
      if(heat)check(burn().a===a&&burn().full===foe.st.burn.t&&burn().full===(big?12:10)*mult,'화상 시간');
      if(bind)check(slow().a===a&&slow().full===foe.st.slow.t&&slow().full===8*mult,'둔화 시간');
      if(['full','empty','half','boss'].includes(mode))check(a.drain===(mode==='empty'?0:mode==='half'?14:(big?60:30)*mult),'깎인 게이지');
      if(['full','calm','lite','low','auto','manual','preview','inherit','arena','live','burn'].includes(mode)&&gear()){
        foe.face=-side;
        for(const z of [c.v,w]){
          z.hit=z.lunge=null;
          const art=(pose='',step=0)=>pixels(()=>{
            if(z===w)M.drawTraces(g,w,v,95,78,'',pose,step,3);
            else for(const front of [false,true])M.dress(g,gear(),z,v,95,78,front,'',pose,step,3);
          });
          const sig=[art(),art('',1),art('',2)],other=z===c.v?foe:u;
          z.u.gauge=100;z.u.busy=0;m.attack(z.u,other);v.handle(m.drain());
          check(z.lunge,'평타');z.lunge.t=.5;sig.push(art('atk'));z.lunge=null;
          m.hurt(z.u,3,other,{type:'phys'});v.handle(m.drain());check(z.hit,'피격');z.hit.t=.5;sig.push(art('hit'));
          check(sig[0]&&new Set(sig).size===(v.calmN?1:5),'양발과 평타, 피격 '+sig);
        }
      }
      if(mode==='veil'){foe.veil=true;check(!burn()&&!slow(),'숨기');foe.veil=false;check(burn(),'다시 보임');}
      if(mode==='caster'){u.dead=true;check(!gear()&&burn(),'시전 뒤에 남은 화상');}
      if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=250;j++){
          m.tick(.05);m.drain();
          check(!!slow()===!!foe.st.slow&&!!burn()===!!foe.st.burn&&!!gear()===!!foe.st.burn,'실제 만료 시점 '+j);
        }
      }else if(mode==='replace')foe.st={burn:{...foe.st.burn},slow:big?{...foe.st.slow}:null};
      else if(mode==='other'){m.addStatus(foe,'burn',15,7,'other');if(big)m.addStatus(foe,'slow',15,0,'other');}
      else if(mode==='dead')foe.dead=true;
      else{
        if(big&&mode==='split'){
          delete foe.st.slow;check(!slow()&&burn()&&gear(),'둔화 먼저 해제');
        }
        delete foe.st.burn;
        if(big&&mode==='detach')check(!burn()&&slow()&&gear(),'화상 먼저 해제');
        delete foe.st.slow;
      }
      check(!burn()&&!slow()&&!gear(),'해제');
    }
    return [runs,modes.length*4,X.stat.err,X.stat.over,JSON.stringify(save)===before,peak];
  });
  L.assert(report[0]===report[1]&&report.slice(2,5).join()==='0,0,true'&&report[5]<=100,'검은 불과 달 조각 '+report);
  await require('./skill-replay')(page,shot,L,'narutto',[5,7,8,9,11,14,17,20,21,23,26,29,33],(mark,labels)=>{
    if(mark===33)L.assert(labels[0]==='1명 명중 · 1명 화상'&&labels[1]==='5연타 · 1명 화상','한 번과 다섯 번 '+labels);
  });
};
