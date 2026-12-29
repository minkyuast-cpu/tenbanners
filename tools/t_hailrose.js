// 나침반, 각 주먹의 실제 표적, 적의 얼어붙은 두 발과 각성으로 게이지를 받은 동료를 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','cle');
    const save=JSON.stringify(D.G.save);
    let runs=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of [
      'full','inherit','arena','batch','still','lite','low','off','cancel','interrupt','shield','immune',
      'boss','resist','strong','later','exit','empty','gauge','veil','dead','caster','replace','clean','recast','expire','win','reset'
    ]){
      const base=D.wiUlt('akaza',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('cle',D.WI.akaza,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const d=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=d.sim;u=right?d.B:d.A;foes=[right?d.A:d.B];
        m.moveTo(u,right?7:5,4);m.moveTo(foes[0],6,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const foe=foes[0],pal=m.live(u.side)[1];
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:5});
      if(mode==='immune')foe.fx={immune:{slow:true}};
      if(mode==='boss')foe.role='boss';
      if(mode==='resist')foe.fx={stRes:.5};
      if(mode==='strong')foe.st.slow={p:1,t:13,acc:0,by:'prior'};
      if(mode==='gauge'){foe.gauge=0;pal.gauge=100;}
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=v.lite?.55:1;v.sfx=()=>{};
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=right?-1:1;
      check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.hail,w=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
      const shoe=o=>M.worn(v,v.vu[o.id],'snare');
      const plan=M.beatTimes(c.S),hits=[],loss=[],gift=[];
      check(c.id===base&&a.big===big&&a.s===u.face&&D.SKFX[base].motion&&M.solo.akaza,'등록과 방향');
      check(plan.length===(big?32:12)&&plan.at(-1)===(big?1.38:.436),'원래 연타와 속도');
      check(fx.length===(mode==='off'?0:2),'그림 수');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=layer=>pixels(()=>fx.filter(p=>p.L===layer&&v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=paint(0);check(!!start===(mode!=='off')&&!paint(1),'준비');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,1,1+i));
      let stillFist;
      for(let i=1;i<=62;i++){
        if(i===1&&mode==='cancel'||i===5&&mode==='interrupt')u.dead=true;
        if(i===4&&mode==='exit')m.moveTo(foe,1,1);
        const dt=i===1&&mode==='batch'?1.73:.05;
        m.t+=dt;m.seqTick(dt);
        const ev=m.drain();
        if(mode==='later'&&ev.some(h=>h.t==='beat'&&h.last))ev.push({t:'status',s:'slow',id:foe.id});
        for(const e of ev){
          if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid){
            if(mode!=='batch')check(Math.abs(m.t-plan[hits.length])<.05001,'박자 '+hits.length);
            check(Array.isArray(e.ids),'사이 타격 표적');hits.push([]);
          }
          if(e.t==='hit'&&e.type==='magic'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='gauge'&&e.by===u.id)(e.v>0?gift:loss).push({id:e.id,n:Math.abs(e.v)});
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        check(a.taps.length===hits.length,'연타 누락');
        if(v.calmN){
          check(!a.jab&&!c.windup&&!v.scenes.length,'준비와 주먹 동작 줄이기');
          if(a.blow&&(!a.end||v.gclk-a.end.at<.4)){
            if(!stillFist)stillFist=paint(1);
            check(stillFist&&paint(1)===stillFist,'연타 중 멈춘 주먹');
          }
        }
        if(!a.end)check(!foes.some(shoe),'마지막 주먹 전에 둔화 없음');
        if(i===3&&!a.cut&&start&&mode!=='batch'){
          check((paint(0)===start)===v.calmN,'동작 줄이기');
          if(mode==='full'){
            check(paint(1),'사이 주먹');
            u.veil=true;check(!paint(1)&&!paint(0),'은신 중 나침반');u.veil=false;
            foes.forEach(o=>o.veil=true);check(!paint(1),'안 보이는 적');foes.forEach(o=>o.veil=false);
          }
        }
        if(mode==='full'&&ev.some(e=>e.t==='beat'&&e.last)){
          check(paint(0)&&paint(1),'마지막 주먹 '+[paint(0),paint(1),fx.map(p=>p.dur)]);
          check(a.end.drain===(big?200:150),'빠진 게이지 '+a.end.drain);
          check(!shoe(u)&&!shoe(pal)&&pal.gauge===(big?95:75),'동료');
          if(big){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            const near=finish(.79);check(near&&near!==finish(.36),'바늘을 나눔');
            pal.veil=true;check(near!==finish(.79),'숨은 동료');pal.veil=false;
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'나침반 회수');
      check(a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'매번 맞은 적');
      if(mode==='cancel'||mode==='interrupt'){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!c.v.lunge&&!foes.some(shoe),'중단');
        check((mode==='interrupt')===!!hits.length,'연타 시작 전후');continue;
      }
      check(!a.cut&&a.end&&hits.length===plan.length&&a.taps.filter(b=>b.major).length===4,'네 차례');
      check(JSON.stringify(a.loss)===JSON.stringify(loss)&&JSON.stringify(a.gift)===JSON.stringify(gift),'실제 게이지 변화');
      if(mode==='full')check(hits.flat().length===(big?160:60),'다섯 명');
      if(mode==='shield'||mode==='empty')check(!a.blow&&!hits.flat().length,'막힌 주먹');
      if(mode==='gauge')check(!loss.some(h=>h.id===foe.id)&&!gift.some(h=>h.id===pal.id),'빈 게이지와 꽉 찬 게이지');
      const miss=['exit','immune','strong','later'].includes(mode);
      for(const o of foes){
        const r=shoe(o),st=o.st.slow;
        check(!!r===(mode!=='empty'&&(o!==foe||!miss)),'느려진 발 '+o.id);
        if(r){
          const half=o===foe&&['boss','resist'].includes(mode);
          check(r.a===a&&r.full===st.t&&st.t===(big?10:8)*(half?.5:1),'적마다 다른 둔화 시간');
        }
      }
      if(!shoe(foe))continue;
      const trace=(step=0,pose='')=>pixels(()=>M.drawTraces(g,w,v,87,71,'',pose,step,3));
      w.lunge=w.hit=w.cast=null;w.t=.5;foe.face=u.x<foe.x?-1:1;
      const idle=trace();check(idle,'두 발');
      if(['full','still','lite','low','inherit','arena'].includes(mode)){
        const frames=[idle,trace(1),trace(2),trace(0,'cast')];
        foe.gauge=100;foe.busy=0;m.attack(foe,u);v.handle(m.drain());check(w.lunge,'평타');w.lunge.t=.5;
        frames.push(trace());w.lunge=null;
        m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());w.hit.t=.3;frames.push(trace());w.hit=null;
        check(new Set(frames).size===(v.calmN?1:6),'걸음, 시전, 공격과 피격 '+frames.join());
        foe.st.slow.t=.19;check(trace()!==idle,'끝부터 녹는 얼음');
      }
      if(mode==='veil'){foe.veil=true;check(!trace(),'숨기');foe.veil=false;check(trace()===idle,'다시 보임');}
      if(mode==='caster'){u.dead=true;check(trace()===idle,'시전자가 쓰러져도 남는 둔화');}
      if(mode==='replace')foe.st.slow={...foe.st.slow};
      else if(mode==='recast')m.addStatus(foe,'slow',15,0,'other');
      else if(mode==='clean')foe.st={};
      else if(mode==='dead')foe.dead=true;
      else if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=225;j++){
          m.tick(.05);m.drain();
          check(!!shoe(foe)===!!foe.st.slow,'실제 만료 시점 '+j);
        }
      }else delete foe.st.slow;
      check(!shoe(foe)&&!trace(),'해제');
    }
    return [runs,X.stat.err,X.stat.over,JSON.stringify(D.G.save)===save];
  });
  L.assert(report.join()==='112,0,0,true','눈꽃 나침반, 연타, 게이지와 둔화 '+report);
  await require('./skill-replay')(page,shot,L,'akaza',[4,5,6,8,10,13,16,18,20,23,26,30],(mark,labels)=>{
    if(mark===30)L.assert(labels[0]==='5명 · 12타씩 · 5명 둔화'&&labels[1]==='5명 · 32타씩 · 5명 둔화','열두 번과 서른두 번');
  });
};
