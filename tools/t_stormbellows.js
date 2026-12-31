// 앞으로 터지는 바람과 끝 박자에 솟는 회오리. 시전이 끊기거나 밀림이 막힌 경우도 함께 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('한울','cle'),before=JSON.stringify(save);
    if(X.KINDS.allm_down||X.KINDS.allm_wind||X.KINDS.wi_opn_allmight)throw Error('겹치는 옛 연출');
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','inherit','arena','live','batch','still','lite','low','off','early','lost','block','empty','boss',
      'move','veil','kill','partial','sealed','short','up','down','omit','stray','manual','late','auto','fast','repeat','step','drift','preview'
    ]){
      const base=D.wiUlt('allmight',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('cle',D.WI.allmight,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'allmight',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:31,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(u,side>0?4:8,4);m.moveTo(foes[0],6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const foe=foes[0];
      if(mode==='up'||mode==='down')m.moveTo(foe,u.x,u.y+(mode==='up'?-1:1));
      if(mode==='short')m.moveTo(foes[1],foe.x+2*side,foe.y);
      foe.gauge=mode==='empty'?0:mode==='partial'?8:93;foe.mhp=foe.hp=1e5;
      if(mode==='block')foe.buffs.shd={p:1e6,t:5};
      if(mode==='boss')foe.role='boss';
      if(mode==='kill')foe.hp=1;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=208;v.H=cv.height=162;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='manual'?.55:1;v.sfx=()=>{};
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=side;u.cd={};u.mp=u.mmp=999;
      if(mode==='live'||mode==='inherit')u.skills=[key];
      if(mode==='auto')u.auto=true;
      if(mode==='repeat')u._wiN=1;
      v.skillPreview=mode==='preview';if(v.skillPreview)v.lite=v.lowFx=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,foe,!['live','inherit'].includes(mode)),'시전');
      if(mode==='sealed')m.pass=()=>false;
      if(mode!=='batch')v.handle(m.drain());
      const w=v.vu[foe.id],frames=[],taps=[],hits=[],push=[],plan=big?[505,1010]:[540];
      let c,a,fx,loss=0,measured=0;
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=layer=>pixels(()=>fx.forEach(p=>{if(layer===p.L)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      // 지도 끝에 닿아도 양쪽의 바람을 같은 범위에서 잰다. 명중한 곳을 기준으로 앞과 위를 따로 본다.
      function wind(b,above){
        const p=fx.find(p=>p.L===1);
        pixels(()=>{
          g.save();g.translate(74,113);g.scale(side,1);g.translate(-b.x,-b.y);
          X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          g.restore();
        });
        const data=(above?g.getImageData(43,8,62,45):g.getImageData(135,75,72,76)).data;
        let count=0;
        for(let i=3;i<data.length;i+=4)if(data[i]>=64)count++;
        return count;
      }
      function open(){
        c=v.skLast[u.id];a=c.bellows;fx=v.skfx.filter(p=>p.a===a);
        check(c.id===base&&a.big===big&&a.target===foe.id&&D.SKFX[base].motion&&M.solo.allmight,'등록');
        check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'1.84,2.76':'3.6'),'피해');
        check(a.times.map(t=>Math.round(t*1000)).join()===plan.join(),'공격 간격');
        check(fx.length===(mode==='off'?0:v.calmN?1:2),'그림 수');
        if(mode==='full'||mode==='repeat')check(a.hot===(mode==='full'),'첫 시전의 기세');
        return paint(1);
      }
      const start=mode==='batch'?0:open();
      if(mode!=='batch')check(!!start===(mode!=='off'),'첫 준비');
      const fast=mode==='fast';
      for(let i=1;i<=(fast?182:62);i++){
        if(i===1&&mode==='early'||i===(big?12:5)&&mode==='late')u.dead=true;
        if(i===(big?14:1)&&mode==='lost')foe.dead=true;
        if(i===6&&mode==='step'){
          m.moveTo(u,u.x,1);c.v.y=1;
        }
        if(i===2&&mode==='move'||i===13&&mode==='drift'){
          m.moveTo(foe,u.x,u.y+2);m.emit({t:'move',id:foe.id,x:foe.x,y:foe.y,dur:.22});
          w.x=u.x+.47;w.y=u.y+.21;
        }
        if(i===2&&mode==='veil')foe.veil=true;
        const dt=i===1&&mode==='batch'?1.25:fast?1/60:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||(e.t!=='knock'&&e.t!=='gauge'));
        const last=ev.find(e=>e.t==='beat'&&e.last);
        for(const e of ev){
          if(e.t==='beat'||e.t==='ultPulse'){
            if(mode!=='batch')check(Math.abs(m.t-plan[taps.length]/1000)<dt+.0001,'박자 '+e.i);
            taps.push([w.x*16+8,w.y*16+6]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&!foe.veil)hits.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0&&!foe.veil)loss-=e.v;
          if(e.t==='knock'&&!e.pull&&!foe.veil&&(e.x!==w.tx||e.y!==w.ty))push.push([e.id,(e.x-w.tx)*16,(e.y-w.ty)*16]);
        }
        if(last&&mode==='stray'){
          ev.splice(ev.indexOf(last)+1,0,{t:'gauge',id:foe.id,by:foe.id,v:-9},{t:'gauge',id:u.id,by:u.id,v:-8});
          ev.push({t:'gauge',id:foe.id,by:u.id,v:-12},{t:'knock',id:foe.id,x:1,y:1});
        }
        v.handle(ev);v.skFrame(v.gdt);if(!c)open();
        if(!a.end)check(!a.drain&&!a.taps.some(b=>b.push.length),'실제 밀림 전');
        if(a.cut)check(!v.ultDim&&!v.scenes.length&&!c.v.skp&&!paint(0)&&!paint(1),'시전 중단');
        check(m.units.every(o=>!M.worn(v,v.vu[o.id])),'가짜 잔류 효과 없음');
        if(i===(fast?9:3)&&start&&!a.cut&&!foe.dead&&!foe.veil)check((paint(1)===start)===v.calmN,'동작 줄이기');
        if(v.calmN&&!a.end)check(paint(1)===start&&!paint(0)&&!v.shake,'정지 동작');
        if(foe.veil)check(!paint(1)&&!paint(0),'숨은 적');
        if(['full','lite','low','manual','preview','block'].includes(mode)&&a.taps.length){
          const b=a.taps[a.taps.length-1],age=v.gclk-b.at;
          const rising=big&&!!a.end;
          if(age<.01)check(!wind(b,rising),'박자 시작점에서 멀리 퍼지지 않음');
          if(age>.18&&age<.22){
            measured++;
            if(mode==='block')check(!wind(b,true)&&!wind(b,false),'보호막 너머에 돌풍 없음');
            else check(wind(b,rising)>300,rising?'끝 박자에 위로 솟는 회오리':'적 뒤로 퍼지는 풍압');
          }
        }
        if(mode==='full'&&a.taps.length>frames.length)frames.push(paint(1));
        if(mode==='full'&&last){
          const b=a.end,h=b.push[0];
          check(h&&!paint(0),'먼저 그리지 않는 미끄럼');
          w.x+=h.dx/32;w.y+=h.dy/32;const half=paint(0);
          w.x=w.tx;w.y=w.ty;check(half&&half!==paint(0),'실제로 미끄러진 길');
          const full=paint(1);check(full&&full!==start,'명중');
          u.veil=true;check(!paint(1)&&!paint(0),'시전자 은신');u.veil=false;
          foe.veil=true;check(!paint(1)&&!paint(0),'대상 은신');foe.veil=false;
          v.lite=v.lowFx=true;check(paint(1)!==full,'절약');
          v.skillPreview=true;check(paint(1)===full,'도감의 자동 절약');
          v.skillPreview=v.lowFx=v.lite=false;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.23)&&tail(.23)!==tail(.65),'떨어지는 흙덩이');
            u.dead=true;check(!tail(.23)&&!paint(1)&&!paint(0),'시전자 사망');u.dead=false;
            m.result='win';check(!tail(.23)&&!paint(1)&&!paint(0),'종료');m.result=null;
            for(const k of ['calmN','lite','lowFx']){v[k]=true;check(!tail(.23),'절약 장면');v[k]=false;}
          }
        }
      }
      if(['full','lite','low','manual','preview','block'].includes(mode))check(measured===plan.length,'풍압 검사 횟수');
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!paint(0)&&!paint(1),'연출 회수');
      check(a.taps.flatMap(b=>b.hits.map(h=>h.id)).join()===hits.join(),'명중한 사람');
      if(!foe.veil)check(a.taps.map(b=>[b.x,b.y]).join()===taps.join(),'움직이는 목표');
      if(mode==='kill'){check(hits.length===1&&(!big||a.cut),'쓰러진 적');continue;}
      if(['early','late','lost'].includes(mode)){
        check(a.cut&&!a.end&&hits.length===(mode==='early'||!big?0:1),'시전 중단 시점');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length&&a.drain===loss,'마지막 내려찍기');
      check(a.end.push.map(h=>[h.id,h.dx,h.dy]).join()===push.join(),'실제 밀린 거리');
      if(mode==='full'){
        check(push[0][1]===side*(big?48:32)&&!push[0][2]&&loss===(big?40:0),'정면 충돌');
        check(frames.every(Boolean)&&new Set(frames).size===plan.length,'앞바람과 솟구치는 돌풍');
        m.moveTo(foe,u.x+side,u.y);u.busy=0;u.gauge=100;
        m.attack(u,foe);v.handle(m.drain());
        check(c.v.lunge&&!M.worn(v,c.v)&&!M.worn(v,w)&&!paint(1),'다음 평타에 남지 않음');
        u.busy=0;u.gauge=u.uc=100;u.cd={};
        check(m.cast(u,key,foe,true),'두 번째 시전');v.handle(m.drain());
        const second=v.skLast[u.id].bellows;
        check(second&&second!==a&&!second.hot&&a.hot&&!second.taps.length,'두 번째 시전의 바람');
      }
      if(mode==='step')check(a.taps[0].oy===22,'시전자를 따라가는 바람');
      if(mode==='drift'&&big)check(a.taps[0].x!==a.end.x&&a.taps[0].y!==a.end.y,'첫 타 뒤에 옮긴 적');
      if(mode==='short')check(push[0][1]===side*16,'한 칸만 밀기');
      if(['boss','sealed','omit','veil'].includes(mode))check(!push.length,'밀림 없음');
      if(mode==='block')check(!hits.length&&a.taps.every(b=>b.blocks.length),'보호막');
      if(mode==='boss')check(loss===(big?20:0),'보스 게이지');
      if(mode==='partial')check(loss===(big?8:0),'실제 감소량');
      if(['empty','omit','veil'].includes(mode))check(!loss,'깎일 게이지 없음');
    }
    return [runs,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='128,0,0,true','바람, 회오리, 밀친 거리와 게이지, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'allmight',[5,7,9,10,11,13,15,16,18,21,24,27,30],(mark,labels)=>{
    if(mark===10)L.assert(labels[0]==='1명 명중 · 2칸 밀침'&&labels[1]==='1명 명중','첫바람 '+labels);
    if(mark===21)L.assert(labels[0]==='1명 명중 · 2칸 밀침'&&labels[1]==='2연타 · 3칸 밀침','도감과 판정 '+labels);
  });
};
