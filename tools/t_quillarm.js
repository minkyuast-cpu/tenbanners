// 날개 창의 세 휘두름, 고치의 심동과 실제로 게이지를 받은 동료.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','pike');
    const save=JSON.stringify(D.G.save);
    let runs=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of [
      'full','inherit','arena','batch','still','lite','low','off','cancel','interrupt','shield',
      'exit','empty','gauge','dead','win'
    ]){
      const base=D.wiUlt('hyunsu',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('pike',D.WI.hyunsu,key,true);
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
      if(mode==='gauge'){foe.gauge=0;pal.gauge=100;}
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=v.lite?.55:1;v.sfx=()=>{};
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=right?-1:1;
      check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.quill,fx=v.skfx.filter(p=>p.a===a);
      const plan=M.beatTimes(c.S),hits=[],loss=[],gift=[],knock=[];
      check(c.id===base&&a.big===big&&a.s===u.face&&D.SKFX[base].motion&&M.solo.hyunsu,'등록과 방향');
      check(plan.length===(big?8:6)&&plan.at(-1)===(big?1.44:.588),'연타와 속도');
      check(fx.length===(mode==='off'?0:2),'그림 수');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=layer=>pixels(()=>fx.filter(p=>p.L===layer&&v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=paint(0);
      check(!!start===(mode!=='off')&&!!paint(1)===!!start,'팔과 날개');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,1,1+i));
      for(let i=1;i<=56;i++){
        if(i===1&&mode==='cancel'||i===7&&mode==='interrupt')u.dead=true;
        if(i===6&&mode==='exit')m.moveTo(foe,1,1);
        const dt=i===1&&mode==='batch'?1.73:.05;
        m.t+=dt;m.seqTick(dt);
        const ev=m.drain();
        for(const e of ev){
          if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid){
            if(mode!=='batch')check(Math.abs(m.t-plan[hits.length])<.05001,'박자 '+hits.length);
            check(Array.isArray(e.ids),'사이 타격 표적');hits.push([]);
          }
          if(e.t==='hit'&&e.type===(u.dtype||'phys')&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='gauge'&&e.by===u.id)(e.v>0?gift:loss).push({id:e.id,n:Math.abs(e.v)});
          if(e.t==='knock'){
            const w=v.vu[e.id];if(e.x!==w.tx||e.y!==w.ty)knock.push(e.id);
          }
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        check(a.taps.length===hits.length,'연타 누락');
        if(v.calmN)check(!c.windup&&!v.scenes.length,'동작 줄이기');
        if(!a.end)check(!a.loss.length&&!a.gift.length&&!a.push.length,'마지막 일격 전');
        if(i===3&&!a.cut&&start&&mode!=='batch'){
          check((paint(0)===start)===v.calmN,'날개를 펴기');
          u.veil=true;check(!paint(1)&&!paint(0),'은신 중 날개');u.veil=false;
        }
        if(ev.some(e=>e.t==='beat'&&e.last)){
          if(mode==='dead')u.dead=true;
          if(mode==='win')m.result='win';
          if(mode==='dead'||mode==='win')check(!paint(1)&&!paint(0),'마지막 일격 직후 회수');
          if(mode==='full'){
            check(paint(0)&&paint(1),'마지막 일격');
            check(a.loss.reduce((x,h)=>x+h.n,0)===(big?225:150),'빠진 게이지');
            check(pal.gauge===(big?100:75),'동료');
            if(big){
              const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
              check(finish(.23)&&finish(.23)!==finish(.58),'깃이 튕겨 나감');
            }
          }
        }
        if(mode==='full'&&big&&a.end&&Math.abs(v.gclk-a.end.at-.65)<.01){
          const before=paint(1);pal.veil=true;
          check(before&&paint(1)!==before,'게이지를 받은 동료의 은신');pal.veil=false;
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'날개 회수');
      check(a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'매번 맞은 적');
      if(mode==='cancel'||mode==='interrupt'){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp,'중단');
        check((mode==='interrupt')===!!hits.length,'연타 시작 전후');continue;
      }
      check(!a.cut&&a.end&&hits.length===plan.length&&a.taps.filter(b=>b.major).length===(big?4:3),'세 번 휘두르거나 세 번 뛰고 한 번 펴기');
      check(JSON.stringify(a.loss)===JSON.stringify(loss)&&JSON.stringify(a.gift)===JSON.stringify(gift),'실제 게이지 변화');
      check(a.push.map(h=>h.id).join()===knock.join(),'실제로 밀려난 적');
      if(mode==='full'){
        check(hits.flat().length===(big?40:30),'다섯 명 타격');
        // 왼쪽 칸부터 처리한다. 좌우를 바꾸면 바깥 적이 먼저 밀려 안쪽 적도 두 칸을 갈 수 있다.
        check(knock.join()===(right?'u3,u4,u1,u5,u2':'u3,u5,u4,u2')&&foe.x===(right?2:6),'막힌 칸과 열린 길');
        check(a.push.every(h=>Math.abs(h.dx)+Math.abs(h.dy)===32),'실제 두 칸 변위');
      }
      if(mode==='shield'||mode==='empty')check(!hits.flat().length,'빗나간 날');
      if(mode==='gauge')check(!loss.some(h=>h.id===foe.id)&&!gift.some(h=>h.id===pal.id),'빈 게이지와 꽉 찬 게이지');
    }
    return [runs,X.stat.err,X.stat.over,JSON.stringify(D.G.save)===save];
  });
  L.assert(report.join()==='64,0,0,true','날개 창, 고치, 밀침과 게이지 '+report);
  await require('./skill-replay')(page,shot,L,'hyunsu',[5,7,9,11,15,19,22,25],(mark,labels)=>{
    if(mark===25)L.assert(labels[0]==='5명 · 6타씩 · 4명 2칸 밀침'&&labels[1]==='5명 · 8타씩 · 4명 2칸 밀침','여섯 번과 여덟 번');
  });
};
