// 새총과 다섯 가닥 고무줄. 순간 이동, 기세, 실제 둔화에 맞춰 늘고 줄어드는 매듭을 함께 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','fly'),before=JSON.stringify(save);
    const id='elasti',status='slow';
    const modes=['full','inherit','arena','live','batch','calm','lite','low','auto','preview','off','early','late','shield',
      'empty','immune','resist','move','edge','veil','dead','caster','replace','recast','expire','win','reset','omitted','manual',
      'still','zero','override','shift'];
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const plan=big?[.09625,.1925,.28875,.67375,.77]:[.0404,1.01];
      const base=D.wiUlt(id,big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample(D.WI[id].cls,D.WI[id],key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:id,wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:31,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(u,side>0?4:8,4);m.moveTo(foes[0],6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const foe=foes[0];
      if(mode==='edge'){
        foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        m.moveTo(u,side===1?m.w-3:2,4);m.moveTo(foe,u.x+2*side,4);
      }
      for(const o of foes){
        o.gauge=mode==='zero'?0:100;o.mhp=o.hp=1e5;
        if(mode==='shield')o.buffs.shd={p:1e6,t:5};
        if(mode==='immune')o.fx={immune:{[status]:true}};
        if(mode==='resist')o.fx={stRes:.5};
      }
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
      check(m.cast(u,key,null,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.motionState,fx=v.skfx.filter(p=>p.a===a),hits=[],loss=[];
      let jump;
      const gear=()=>M.worn(v,c.v),tag=o=>M.worn(v,v.vu[o.id],'snare');
      check(c.id===base&&a.big===big&&D.SKFX[base].motion&&M.solo[id],'등록');
      check(a.times.length===plan.length&&plan.every((h,i)=>Math.abs(h-a.times[i]-c.e.fall)<.001),'타격 간격 '+a.times);
      check(fx.length===(mode==='off'?0:2),'그림 수');
      check(c.S.eff[0].m===(big?2.1:1.6),'피해');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=paint();
      check(!!start===(mode!=='off'),'첫 준비');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      const cancel=mode==='early'||mode==='late';
      for(let j=1;j<=72;j++){
        if(j===1&&mode==='early'||j===5&&mode==='late')u.dead=true;
        if(j===4&&mode==='move')m.moveTo(u,u.x,1);
        if(j===5&&mode==='shift')m.moveTo(foe,1,1);
        const dt=j===1&&mode==='batch'?1.4:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>(mode!=='omitted'||e.t!=='status')&&(mode!=='still'||e.t!=='blink'));
        if(mode==='override'&&ev.some(e=>e.t==='status')){
          foes.forEach(o=>m.addStatus(o,status,16,0,'other'));ev.push(...m.drain());
        }
        for(const e of ev){
          if(e.t==='blink'&&e.id===u.id)jump=e;
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss.push([e.id,-e.v]);
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(m.t>=plan[hits.length]-.001&&m.t<plan[hits.length]+dt+.001,'박자 '+e.i);
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
        }
        v.handle(ev);v.skFrame(v.gdt);
        if(!a.end)check(!foes.some(tag)&&!gear(),'마지막 전 자국 없음');
        if(j===1&&start&&!a.cut&&mode!=='batch')check((paint()===start)===v.calmN,'동작 줄이기');
        if(mode==='full'&&ev.some(e=>e.t==='beat'||e.t==='ultPulse')){
          check(paint()&&paint()!==start&&a.taps.length===hits.length,'명중');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          if(big&&a.end){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            check(finish(.23)&&finish(.23)!==finish(.7),'끝동작');
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!v.tele['q'+c.qid],'연출 회수');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()),'명중한 적과 타수');
      if(cancel){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!foes.some(tag)&&!paint(),'중단');
        check((mode!=='early')===!!hits.length,'끊긴 박자');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length,'끝 박자');
      check(!!jump===!!a.jump&&(!jump||a.jump.x===jump.x*16+8&&a.jump.y===jump.y*16+5),'순간 이동');
      check(a.loss.map(h=>[h.id,h.n]).join()===loss.join(),'줄어든 기세');
      if(mode==='full'){
        check(hits.every(h=>h.length===5)&&foes.every(tag)&&jump,'다섯 명');
        check(loss.length===(big?5:0)&&loss.every(z=>z[1]===25),'기세 25');
      }
      if(mode==='shift')check(hits[0].includes(foe.id)&&!hits.at(-1).includes(foe.id)&&!tag(foe),'떠난 적');
      if(mode==='shield')check(!hits.flat().length&&a.taps.every(b=>b.blocks.length)&&gear(),'방패');
      if(mode==='zero')check(!loss.length,'바닥난 기세');
      if(mode==='empty')check(!hits.flat().length,'빈 칸');
      if(['omitted','empty','immune','override'].includes(mode)){check(!foes.some(tag)&&!gear(),'다른 상태');continue;}
      for(const o of foes){
        const z=tag(o);
        if(z)check(z.a===a&&z.full===o.st[status].t&&z.full===(big?7:5)*(mode==='resist'?.5:1),'지속 시간');
      }
      check(!!gear()===foes.some(tag),'연결');
      if(['full','inherit','arena','live','calm','lite','low','manual','auto','preview'].includes(mode)){
        check(gear()&&tag(foe),'손과 발의 연결');
        const victim=v.vu[foe.id];
        victim.hit=c.v.lunge=null;u.face=foe.x<u.x?-1:1;
        const foot=step=>pixels(()=>M.drawTraces(g,victim,v,100,88,'','',step,3));
        const hand=pose=>pixels(()=>{
          for(const front of [false,true])M.dress(g,gear(),c.v,v,94,79,front,'',pose,0,3);
        });
        const rest=hand(''),steps=[foot(0),foot(1),foot(2)];
        u.busy=0;u.gauge=100;m.attack(u,foe);v.handle(m.drain());
        check(c.v.lunge,'평타');c.v.lunge.t=.5;
        check(rest&&hand('atk')&&(hand('atk')===rest)===v.calmN,'평타 궤적');
        m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());
        check(victim.hit,'피격');victim.hit.t=.5;steps.push(foot(0));
        check(steps.every(Boolean)&&new Set(steps).size===(v.calmN?1:4),'발걸음과 피격');
      }
      if(mode==='veil'){foe.veil=true;check(!tag(foe),'숨기');foe.veil=false;check(tag(foe),'다시 보임');}
      if(mode==='caster'){u.dead=true;check(!gear()&&tag(foe),'시전 뒤에 남은 효과');}
      if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=170;j++){
          m.tick(.05);m.drain();
          check(!!tag(foe)===!!foe.st[status]&&!!gear()===!!foe.st[status],'실제 만료 시점 '+j);
        }
      }else for(const o of foes){
        if(mode==='replace')o.st={[status]:{...o.st[status]}};
        else if(mode==='recast')m.addStatus(o,status,15,0,'other');
        else if(mode==='dead')o.dead=true;
        else delete o.st[status];
        check(!tag(o)&&!!gear()===(!u.dead&&foes.some(tag)),'한 사람씩 풀기');
      }
      check(!foes.some(tag)&&!gear(),'해제');
    }
    return [runs,modes.length*4,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report[0]===report[1]&&report.slice(2).join()==='0,0,true','새총과 매듭 '+report);
  await require('./skill-replay')(page,shot,L,'elasti',[5,8,11,13,15,18,20,23,26,30],(mark,labels)=>{
    if(mark===8)L.assert(labels[0]==='5명 명중'&&labels[1]==='5명 · 3타씩','첫 박자 '+labels);
    if(mark===13)L.assert(labels[0]==='5명 명중'&&labels[1]==='5명 · 5타씩 · 5명 둔화','각성 끝 '+labels);
    if(mark===30)L.assert(labels[0]==='5명 · 2타씩 · 5명 둔화'&&labels[1]==='5명 · 5타씩 · 5명 둔화','기본 끝 '+labels);
  });
};
