// 피해 없이 밀릴 때와 밀리지 않고 게이지만 깎일 때를 분리한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    D.G.save=D.newSave('한울','mag');
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','live','lite','low','calm','off','batch','boss','blocked','partial',
      'shield','empty','little','early','late','kill','target','vertical','veer','veil','gone','other'];
    let count=0;
    for(const big of [false,true])for(const face of [1,-1])for(const mode of modes){
      const id=D.wiUlt('denken',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,face,mode,msg].join(' '));};
      const s=D.skillSample('mag',D.WI.denken,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const d=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6,live:mode==='live'});
        m=d.sim;u=face<0?d.B:d.A;foes=[face<0?d.A:d.B];
        m.moveTo(u,face<0?7:5,4);m.moveTo(foes[0],6,4);
        foes[0].hp=foes[0].mhp=1e5;
      }else if(face<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const foe=foes[0];
      if(mode==='boss')foe.role='boss';
      if(mode==='blocked'||mode==='partial')m.moveTo(foes[1],foe.x+face*(mode==='blocked'?1:2),foe.y);
      if(mode==='vertical')m.moveTo(foe,u.x,u.y+1);
      if(mode==='shield')foe.buffs.shd={p:1e6,t:3};
      if(mode==='kill')foe.hp=1;
      foe.gauge=mode==='empty'?0:mode==='little'?13:75;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=208;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      const sounds=[];v.sfx=k=>sounds.push(k);
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=face;
      check(m.cast(u,key,foe,true),'시전');v.handle(m.drain());
      const w=v.vu[u.id],z=v.vu[foe.id],c=v.skLast[u.id],a=c.gust,fx=v.skfx.filter(p=>p.a===a);
      check(a.big===big&&a.aim===foe.id&&D.SKFX[id].motion&&fx.length===(mode==='off'?0:2),'바람개비');
      check(!a.tap&&!a.end,'첫 공격 전');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1993+1);
        return sum;
      }
      const render=()=>pixels(()=>fx.filter(p=>v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=render(),times=M.beatTimes(c.S),seen=[];
      check(!!first===(mode!=='off'),'시작');
      let x=foe.x,y=foe.y;
      for(let i=1;i<=55;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===8)u.dead=true;
        if(mode==='target'&&i===6)foe.dead=true;
        if(mode==='veer'&&i===5){
          m.moveTo(foe,x,y-2);y=foe.y;z.ty=z.y=y;
        }
        const dt=mode==='batch'&&i===1?1.3:.05;
        m.t+=dt;m.seqTick(dt);
        const ev=m.drain();
        if(mode==='other'&&ev.some(e=>e.last)){
          const j=ev.findIndex(e=>e.t==='seqEnd');
          ev.splice(j,0,{t:'gauge',by:foes[1].id,id:foe.id,v:-19},{t:'hit',by:u.id,id:foe.id,series:991,type:'magic',v:12});
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            check(e.ids.length===1&&e.ids[0]===foe.id,'대상');
            if(mode!=='batch')check(Math.abs(m.t-times[seen.length])<.05001,'박자');
            seen.push({x,y,hit:0,loss:0,dx:0,dy:0});
          }
          if(e.id!==foe.id)continue;
          const b=seen.at(-1);
          if(e.t==='hit'&&e.type==='magic'&&e.by===u.id&&(!e.series||e.series===c.qid))b.hit+=e.v;
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)b.loss-=e.v;
          if(e.t==='knock'&&!e.pull){b.dx=e.x-x;b.dy=e.y-y;x=e.x;y=e.y;}
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&first&&!a.cut&&mode!=='batch')check((first===render())===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.length===seen.length,'세부 타격 수');
        for(const [j,b] of seen.entries()){
          const r=a.taps[j];
          check(r.hit===b.hit&&r.loss===b.loss&&r.x===b.x*16+8&&r.y===b.y*16+10,'피해 게이지와 타격 위치 '+j+JSON.stringify([r,b]));
          check((r.push?.dx||0)===16*b.dx&&(r.push?.dy||0)===16*b.dy,'밀린 방향과 거리 '+j);
        }
        if(a.cut)check(!a.end&&!render()&&!v.scenes.length&&!v.ultDim&&!w.cast&&!w.skp,'중단');
        if(!a.end)continue;
        if(mode==='full'){
          check(render()&&a.end===a.tap&&a.end.hit&&a.end.loss===(big?40:0),'최종 타격');
          check(sounds.includes('wind')&&sounds.includes('whirl')&&sounds.includes(big?'punch':'boom'),'효과음');
          check(a.taps.filter(b=>b.push).length===(big?3:2),'두 칸과 세 칸');
          u.veil=true;check(!render(),'시전자 숨김');u.veil=false;
          if(big){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            const sand=finish(.29);check(sand&&sand!==finish(.71),'마지막 모래');
            foe.veil=true;check(!finish(.29),'숨은 대상');foe.veil=false;
          }
        }
        if(mode==='boss'||mode==='blocked')check(!a.taps.some(b=>b.push),'제자리');
        if(mode==='partial')check(a.taps.filter(b=>b.push).length===1,'한 칸만');
        if(mode==='shield')check(a.taps.every(b=>!b.hit)&&a.end.push,'피해 없는 밀기');
        if(mode==='vertical')check(a.taps.some(b=>b.push?.dy),'세로 밀기');
        if(big&&['boss','empty','little'].includes(mode))check(a.end.loss===({boss:20,empty:0,little:13})[mode],'실제 감소');
        if(mode==='veil'||mode==='gone'){
          if(mode==='veil')foe.veil=true;else z.gone=true;
          check(!render(),'사라진 대상');
        }
      }
      check(a.cut===['target','kill','early','late'].includes(mode),'중단 여부');
      if(!a.cut)check(seen.length===(big?7:4),'연타 수');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!render(),'끝');
      check(!w.traces&&!z.traces&&!M.worn(v,w)&&!M.worn(v,z),'기술 뒤 붙은 장식 없음');
      check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx,'예산');
      count++;
    }
    return [count,X.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,true','양쪽 돌개바람과 쇠주먹, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'denken',[6,8,10,12,15,17,20,23],(t,labels)=>{
    if(t===10)L.assert(labels[0]==='4연타 · 2칸 밀침'&&labels[1]==='5연타 · 1칸 밀침','돌개바람');
    if(t===15)L.assert(labels[1]==='7연타 · 3칸 밀침','마지막 쇠주먹');
  });
};
