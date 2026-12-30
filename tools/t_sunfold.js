// 옮겨 간 적과 마지막 칸. 돌문과 광선의 타격, 적의 발과 쏜 손에 남는 자국을 함께 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','fly'),before=JSON.stringify(save);
    const modes=['full','inherit','arena','live','batch','calm','lite','low','auto','preview','off','early','late','shield',
      'empty','immune','resist','move','edge','veil','dead','caster','replace','recast','expire','win','reset','omitted','manual'];
    // 좌우 어느 자리에서도 확대하고 회전한 주먹 끝이 정해진 적 칸에 닿아야 한다.
    const pen=document.createElement('canvas').getContext('2d'),ellipse=pen.ellipse;
    for(const s of [-1,1]){
      let hand;
      pen.ellipse=function(x,y,rx,ry,...rest){
        if(rx===3&&ry===2.8)hand=this.getTransform().transformPoint({x,y});
        ellipse.call(this,x,y,rx,ry,...rest);
      };
      X.KINDS.sup_dive.draw(pen,{x1:6,y1:4,s,go:.75,dur:1},.75,0,v,104-48*s,68);
      if(!hand||Math.hypot(hand.x-104,hand.y-68)>.01)throw Error('주먹과 착지점 '+s);
    }
    let runs=0;
    for(const id of ['toru','vegeta','superman'])for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const gate=id==='toru',status=gate?'slow':'burn',one=!gate&&big;
      const dive=id==='superman',single=one||dive;
      const plan=dive?[big?.78:.45]:gate?(big?[.5684,.842,1.1156,1.3892,1.6628,1.9364,2.21]:[.811,1.122,1.433,1.744,2.055]):
        one?[.46]:[.711,1.022,1.333,1.644,1.955];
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
        o.gauge=100;o.mhp=o.hp=1e5;
        if(mode==='shield')o.buffs.shd={p:1e6,t:5};
        if(mode==='immune')o.fx={immune:{[status]:true,mark:true}};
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
      const goal={x:foe.x,y:foe.y};
      check(m.cast(u,key,goal,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.motionState,fx=v.skfx.filter(p=>p.a===a),hits=[];
      const mark=o=>M.worn(v,v.vu[o.id],'seam'),tag=o=>M.worn(v,v.vu[o.id],gate?'snare':'cinder');
      const gear=()=>M.worn(v,c.v),linked=o=>mark(o)||tag(o);
      check(c.id===base&&a.big===big&&D.SKFX[base].motion&&M.solo[id],'등록');
      check(a.times.length===plan.length&&plan.every((h,i)=>Math.abs(h-a.times[i]-c.e.fall)<.001),'타격 간격 '+a.times);
      check(fx.length===(mode==='off'?0:gate?2:1),'그림 수');
      check(c.S.eff[0].m===(big?2.9:2.2),'피해');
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
      check(c.S.tempo.channel===(!big&&!dive),'이동 중단 규칙');
      const cancel=mode==='early'||mode==='late'||mode==='move'&&!big&&!dive;
      for(let j=1;j<=83;j++){
        if(j===1&&mode==='early'||j===(single?6:20)&&mode==='late')u.dead=true;
        if(j===(single?4:18)&&mode==='move')m.moveTo(u,u.x,1);
        const dt=j===1&&mode==='batch'?2.61:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omitted'||e.t!=='status');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(m.t>=plan[hits.length]-.001&&m.t<plan[hits.length]+dt+.001,'박자 '+e.i);
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
        }
        v.handle(ev);v.skFrame(v.gdt);
        if(!a.end)check(!foes.some(linked)&&!gear(),'마지막 전 자국 없음');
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
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!foes.some(linked)&&!paint(),'중단');
        check((mode!=='early'&&!single)===!!hits.length,'끊긴 박자');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length,'끝 박자');
      if(mode==='full')check(hits.every(h=>h.length===5)&&foes.every(tag)&&(!gate||a.end.push.length),'다섯 명');
      if(mode==='shield')check(!hits.flat().length&&a.taps.every(b=>b.blocks.length)&&gear(),'방패');
      if(mode==='empty')check(!hits.flat().length,'빈 칸');
      if(['omitted','empty','immune'].includes(mode)){check(!foes.some(linked)&&!gear(),'다른 상태');continue;}
      for(const o of foes){
        const r=mark(o),z=tag(o);
        if(r)check(one&&r.a===a&&r.full===o.st.mark.t,'표식');
        if(z)check(z.a===a&&o.st[status].t===(big?8:6)*(mode==='resist'?.5:1),'지속 시간');
      }
      check(!!gear()===foes.some(linked),'연결');
      if(['full','inherit','arena','live','calm','lite','low','manual','auto','preview'].includes(mode)){
        check(gear()&&tag(foe)&&!!mark(foe)===one,'손과 발의 연결');
        const victim=v.vu[foe.id];
        victim.hit=c.v.lunge=null;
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
      if(mode==='veil'){foe.veil=true;check(!linked(foe),'숨기');foe.veil=false;check(linked(foe),'다시 보임');}
      if(mode==='caster'){u.dead=true;check(!gear()&&tag(foe),'시전 뒤에 남은 효과');}
      if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=170;j++){
          m.tick(.05);m.drain();
          check(!!mark(foe)===!!foe.st.mark&&!!tag(foe)===!!foe.st[status]&&!!gear()===!!foe.st[status],'실제 만료 시점 '+j);
        }
      }else for(const o of foes){
        if(mode==='replace'){
          o.st={[status]:{...o.st[status]},mark:one?{...o.st.mark}:null};
        }else if(mode==='recast'){
          m.addStatus(o,status,15,7,'other');if(one)m.addStatus(o,'mark',15,60,'other');
        }else if(mode==='dead')o.dead=true;
        else{
          delete o.st[status];
          if(one&&mode==='full')check(!tag(o)&&mark(o)&&gear(),'화상 먼저 해제');
          delete o.st.mark;
        }
        check(!linked(o)&&!!gear()===(!u.dead&&foes.some(linked)),'한 사람씩 풀기');
      }
      check(!foes.some(linked)&&!gear(),'해제');
    }
    return [runs,modes.length*12,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report[0]===report[1]&&report.slice(2).join()==='0,0,true','돌문과 광선 '+report);
  await require('./skill-replay')(page,shot,L,'toru',[5,10,14,16,20,23,25,27,29,33,36],(mark,labels)=>{
    if(mark===36)L.assert(labels[0].includes('5타씩')&&labels[1].includes('7타씩'),'돌문 '+labels);
  });
  await page.evaluate(()=>DS.ui.closeAll());
  await page.waitForSelector('.sg-pair',{state:'detached'});
  await require('./skill-replay')(page,shot,L,'superman',[4,7,9,11,13,16,19,21,24],(mark,labels)=>{
    if(mark===24)L.assert(labels[0]==='5명 명중 · 5명 화상'&&labels[1]==='5명 명중 · 5명 표식','하늘에서 쏜 빛 '+labels);
  });
  await page.evaluate(()=>DS.ui.closeAll());
  await page.waitForSelector('.sg-pair',{state:'detached'});
  await require('./skill-replay')(page,shot,L,'vegeta',[4,8,10,12,14,18,22,24,29,33,36],(mark,labels)=>{
    if(mark===36)L.assert(labels[0]==='5명 · 5타씩 · 5명 화상'&&labels[1]==='5명 명중 · 5명 표식','광선 '+labels);
  });
};
