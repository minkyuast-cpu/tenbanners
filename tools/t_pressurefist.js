// 기본은 즉시 한 방, 각성은 모아 한 방이다. 실제 밀린 거리와 방어가 낮아진 동안만 남는 조각을 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    D.G.save=D.newSave('한울','cle');
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','lite','low','calm','off','batch','boss','blocked',
      'shield','strong','replace','recast','over','dead','dispel','expire','reset','kill','cancel'];
    let n=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      if(!big&&mode==='cancel')continue;
      const id=D.wiUlt('choibaedal',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('cle',D.WI.choibaedal,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const d=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=d.sim;u=right?d.B:d.A;foes=[right?d.A:d.B];
        m.moveTo(u,right?7:5,4);m.moveTo(foes[0],6,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const foe=foes[0],tx=foe.x,ty=foe.y;
      if(mode==='boss')foe.role='boss';
      if(mode==='blocked')m.moveTo(foes[1],tx+(right?-1:1),ty);
      if(mode==='shield')foe.buffs.shd={p:1e6,t:3};
      if(mode==='strong')foe.buffs.def={p:-69,t:40};
      if(mode==='kill')foe.hp=1;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      check(m.cast(u,key,foe,true),'시전');
      const w=v.vu[u.id],z=v.vu[foe.id],wear=()=>M.worn(v,z,'splinter');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1993+1);
        return sum;
      }
      let c,a,fx,first,hits=0;
      const render=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      for(let i=0;i<=52;i++){
        const dt=mode==='batch'&&i===1?.91:.05;
        if(i===7&&mode==='cancel')u.dead=true;
        if(i){m.t+=dt;m.seqTick(dt);}
        const ev=m.drain(),last=ev.some(e=>e.t==='beat'||e.t==='skill'&&!e.qid);
        if(last&&mode==='recast'){
          foe.buffs.def={p:big?-40:-30,t:9};
          ev.push({t:'buff',s:'def',id:foe.id,p:foe.buffs.def.p});
        }
        v.time=m.t;v.skClock();v.handle(ev);if(i)v.skFrame(dt);
        if(!i){
          c=v.skLast[u.id];a=c.pressure;fx=v.skfx.filter(p=>p.a===a);
          check(a.big===big&&D.SKFX[id].motion&&fx.length===(mode==='off'?0:2),'전용 그림');
          check(!!a.end!==big&&!M.worn(v,w),'시전 직후');
          first=render();u.veil=true;check(!render(),'숨은 몸');u.veil=false;
        }
        if(i===2&&mode!=='batch'&&first)check((first===render())===v.calmN,'움직임 줄이기');
        if(!a.end)check(!wear()&&!hits,'아직 맞기 전');
        if(!last)continue;
        const hit=ev.find(e=>e.t==='hit'&&e.by===u.id&&e.v>0),b=a.end;
        if(hit)hits++;
        check(b.at===v.gclk&&b.hit===(hit&&hit.id),'실제 명중');
        check((b.push?b.push.dx:0)===(foe.x-tx)*16,'밀린 거리');
        check(!!render()===!!(hit&&mode!=='off'),'맞은 순간');
        if(mode==='full'){
          check(b.hit===foe.id&&a.x===tx*16+8&&Math.abs(foe.x-tx)===(big?2:1),'원래 자리와 거리');
          check(foe.buffs.def.p===(big?-40:-30)&&foe.buffs.def.t===(big?12:10),'방어 감소');
          if(big){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            check(finish(.26)&&finish(.26)!==finish(.7),'퍼지는 바람');
          }
        }
        if(mode==='strong')check(foe.buffs.def.p===(big?-40:-30),'앞선 약화 교체');
        if(mode==='blocked')check(!b.push,'막힌 뒤쪽');
        if(mode==='shield')check(!b.hit,'보호막');
        check(!!wear()===!!(foe.buffs.def&&!foe.dead&&mode!=='recast'),'남은 조각');
      }
      check(a.cut===(mode==='cancel')&&hits<2,'중단과 한 방');
      if(a.cut)check(!a.end&&!w.cast&&!w.skp&&!v.ultDim&&!render(),'중단 뒤');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
      check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx,'예산');
      if(wear()){
        const draw=(step=0,pose='')=>pixels(()=>M.drawTraces(g,z,v,88,72,'cle_6',pose,step,2));
        z.t=.5;z.hit=z.lunge=null;
        const idle=draw(),one=draw(1),two=draw(2);
        z.lunge={t:.5,dx:1,dy:0};const swing=draw(0,'atk');z.lunge=null;
        z.hit={t:.5};const hit=draw(0,'hit');z.hit=null;
        check(idle&&new Set([idle,one,two,swing,hit]).size===(v.calmN?1:5),'걸음, 공격과 피격');
        foe.veil=true;check(!wear(),'숨기');foe.veil=false;check(wear(),'다시 보이기');
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=245;j++){
            m.tick(.05);m.drain();
            check(!!wear()===!!foe.buffs.def,'약화가 풀리는 순간 '+j);
          }
        }else if(mode==='dead')foe.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='over')m.result='win';
        else if(mode==='dispel')delete foe.buffs.def;
        else foe.buffs.def={...foe.buffs.def};
        check(!wear(),'해제');
      }
      n++;
    }
    return [n,X.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='82,0,true','한 방의 시각, 밀린 거리와 방어, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'choibaedal',[6,8,10,12,13,14,16,20],(mark,labels)=>{
    if(mark===6)L.assert(labels[0].includes('1칸 밀침')&&!labels[1].includes('명중'),'기본 한 방');
    if(mark===13)L.assert(labels[1].includes('2칸 밀침'),'각성 한 방');
  });
};
