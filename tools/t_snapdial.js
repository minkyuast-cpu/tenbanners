// 같은 적을 따라가는 한 발. 피해, 게이지, 밀림, 둔화는 서로 따로 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.newSave('한울','arc'),before=JSON.stringify(save);
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','inherit','arena','live','batch','calm','lite','low','manual','off','cut','lost','block','empty','immune','boss',
      'resist','strong','later','move','veil','dead','caster','replace','clean','recast','expire','win','reset','kill','partial','sealed','omit'
    ]){
      const base=D.wiUlt('gonan',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('arc',D.WI.gonan,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'gonan',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:31,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(u,side>0?4:8,4);m.moveTo(foes[0],6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const foe=foes[0];
      foe.gauge=mode==='empty'?0:mode==='partial'?14:100;foe.mhp=foe.hp=1e5;
      if(mode==='block')foe.buffs.shd={p:1e6,t:5};
      if(mode==='immune')foe.fx={immune:{slow:true}};
      if(mode==='boss')foe.role='boss';
      if(mode==='resist')foe.fx={stRes:.5};
      if(mode==='strong')foe.st.slow={p:1,t:13,acc:0,by:'prior'};
      if(mode==='kill')foe.hp=1;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=224;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='manual'?.55:1;v.sfx=()=>{};
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=side;u.cd={};u.mp=u.mmp=999;
      if(mode==='live'||mode==='inherit')u.skills=[key];
      check(m.cast(u,key,foe,!['live','inherit'].includes(mode)),'시전');
      if(mode==='sealed')m.pass=()=>false;
      if(mode!=='batch')v.handle(m.drain());
      const hook=()=>M.worn(v,w,'snare'),w=v.vu[foe.id],actor=v.vu[u.id],wear=()=>M.worn(v,actor);
      const hits=[],span=big?.72:.34;
      let c,a,fx,loss=0,beats=0,dx=0,dy=0;
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      function open(){
        c=v.skLast[u.id];a=c.snapdial;fx=v.skfx.filter(p=>p.a===a);
        check(c.id===base&&a===c.motionState&&a.big===big&&D.SKFX[base].motion&&M.solo.gonan,'등록');
        check(a.span===span&&fx.length===(mode==='off'?0:v.calmN?1:2),'타격 시각과 그림 수');
        check(a.target===foe.id&&a.s===side,'겨눈 적과 방향');
        return paint();
      }
      const start=mode==='batch'?0:open();
      if(mode!=='batch')check(!!start===(mode!=='off'),'첫 준비');
      if(mode==='move'){
        m.moveTo(foe,u.x,u.y+2);
        w.x=w.tx=foe.x;w.y=w.ty=foe.y;
        check(paint()!==start,'겨눈 적을 따라감');
      }
      for(let i=1;i<=50;i++){
        if(i===1&&mode==='cut')u.dead=true;
        if(i===(big?12:5)&&mode==='lost')foe.dead=true;
        const dt=i===1&&mode==='batch'?1.14:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(h=>mode!=='omit'||h.t!=='status');
        if(mode==='later'&&ev.some(h=>h.t==='beat'&&h.last))ev.push({t:'status',s:'slow',id:foe.id});
        for(const e of ev){
          if(e.t==='beat'||e.t==='ultPulse'){
            check(e.last&&m.t>=span&&m.t<span+dt,'한 번 맞는 시각');beats++;
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push([e.id,e.v]);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
          if(e.t==='knock'&&e.id===foe.id){dx=(e.x-w.tx)*16;dy=(e.y-w.ty)*16;}
        }
        v.handle(ev);v.skFrame(v.gdt);if(!c)open();
        if(!a.end)check(!hook()&&!wear(),'명중 전 둔화 없음');
        if(i===1&&start&&!a.cut)check((paint()===start)===v.calmN,'동작 줄이기');
        if(a.cut)check(!paint()&&!v.ultDim&&!v.scenes.length&&!actor.cast&&!actor.skp,'중단된 자세와 그림');
        if(!ev.some(e=>e.t==='beat'))continue;
        if(v.calmN)check(paint()===start&&!v.shake&&!v.scenes.length,'고정된 그림');
        if(mode==='full'){
          check(paint()&&paint()!==start,'명중');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          foe.veil=true;check(!paint(),'대상 은신');foe.veil=false;
          const clock=v.gclk;v.gclk+=.1;const normal=paint();
          v.lite=v.lowFx=true;check(paint()!==normal,'자동 절약');
          v.skillPreview=true;check(paint()===normal,'두 기술 구경');
          v.fxK=.55;check(paint()!==normal,'직접 줄인 효과');
          v.fxK=1;v.skillPreview=v.lite=v.lowFx=false;v.gclk=clock;
          if(big){
            const p=v.scenes[0],start=p.t,tail=f=>pixels(()=>{p.t=p.before+f*p.span;M.draw(v,g,1);p.t=start;});
            check(tail(.23)&&tail(.23)!==tail(.76),'되돌아오는 공');
            for(const k of ['calmN','lite','lowFx']){v[k]=true;check(!tail(.4),k+' 끝동작 생략');v[k]=false;}
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!paint(),'연출 회수');
      if(mode==='cut'||mode==='lost'){
        check(a.cut&&!a.end&&!beats&&!hits.length&&!hook()&&!wear(),'첫 타 전 중단');continue;
      }
      const b=a.end;
      check(!a.cut&&beats===1&&b.id===foe.id&&b.loss===loss&&b.dx===dx&&b.dy===dy,'박자와 게이지, 밀림');
      if(mode==='block')check(!hits.length&&!b.hit&&b.guard,'방패가 피해를 막음');
      else check(hits.length===1&&hits[0][0]===foe.id&&hits[0][1]===b.hit,'한 발의 피해');
      if(mode==='kill'){check(!hook()&&!wear()&&!loss&&!dx&&!dy,'쓰러진 적');continue;}
      check(loss===(mode==='empty'?0:mode==='partial'?14:(big?90:70)/(mode==='boss'?2:1)),'실제 게이지 감소');
      if(['full','arena','live'].includes(mode))check(dx===(big?side*32:0)&&!dy,'두 칸 밀기');
      if(['sealed','boss'].includes(mode))check(!dx&&!dy,'밀지 못함');
      if(mode==='move')check(b.x===w.x*16+8&&b.y===w.y*16+4,'옮긴 적 명중');
      if(['immune','strong','later','omit'].includes(mode)){check(!hook()&&!wear(),'둔화 없음 또는 다른 상태');continue;}
      const r=hook();
      check(r&&r.a===a&&r.full===foe.st.slow.t&&r.full===(big?10:8)*(['boss','resist'].includes(mode)?.5:1),'둔화 시간');
      if(['full','calm','lite','low','manual','inherit','arena','live'].includes(mode))for(const t of [actor,w]){
        const art=(step=0,pose='')=>pixels(()=>{
          if(t===w)M.drawTraces(g,w,v,88,72,'',pose,step,3);
          else for(const front of [false,true])M.dress(g,wear(),actor,v,88,72,front,'',pose,step,3);
        });
        const other=t===actor?foe:u;
        t.u.face=other.x>t.u.x?1:-1;t.hit=t.lunge=null;t.t=1;
        const idle=art();check(idle,'둔화 중 장비');
        if(mode==='full'){
          const o=t.u;o.busy=0;o.gauge=100;
          const j=o.y*m.w+o.x,k=[j+m.w,j-m.w,j-side,j+side].find(k=>!m.occ[k]&&m.pass(o.mt,k%m.w,Math.floor(k/m.w)));
          check(k!=null&&m.step(o,k),'실제 걸음');
          v.handle(m.drain());check(!t.t&&t.ty===o.y,'걷는 중');
        }
        t.t=.5;const left=art(1),right=art(2);
        t.u.busy=0;t.u.gauge=100;m.attack(t.u,other);v.handle(m.drain());check(t.lunge,'평타');
        t.lunge.t=.5;const attack=art(0,'atk');t.lunge=null;
        m.hurt(t.u,3,other,{type:'phys'});v.handle(m.drain());check(t.hit,'피격');
        t.hit.t=.5;const hit=art(0,'hit');t.hit=null;
        check(new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'걸음과 평타, 피격');
      }
      if(mode==='veil'){foe.veil=true;check(!hook()&&wear(),'숨기');foe.veil=false;check(hook(),'다시 보임');}
      if(mode==='caster'){u.dead=true;check(!wear()&&hook(),'시전 뒤에 남은 둔화');}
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
          check(!!hook()===!!foe.st.slow&&!!wear()===!!foe.st.slow,'실제 만료 시점 '+j);
        }
      }else delete foe.st.slow;
      check(!hook()&&!wear(),'해제');
    }
    return [runs,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='132,0,0,true','손목시계와 공, 게이지와 둔화 '+report);
  await require('./skill-replay')(page,shot,L,'gonan',[5,6,7,8,9,10,11,12,13,14,16,18,21],(mark,labels)=>{
    if(mark===8)L.assert(labels[0]==='1명 명중 · 1명 둔화'&&labels[1].includes('모아 치기'),'바늘 먼저 명중 '+labels);
    if(mark===12)L.assert(labels[0]==='1명 명중 · 1명 둔화'&&labels[1]==='1명 명중 · 2칸 밀침','같은 적을 한 번씩 맞힘 '+labels);
  });
};
