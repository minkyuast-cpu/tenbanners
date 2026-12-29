// 신호탄, 깃창과 손방패를 실제 여섯 타와 여덟 타, 방어 약화와 게이지 사건에 맞춰 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','vertical','short','lite','low','calm','off','batch','shield',
      'boss','kill','exit','recast','dispel','expire','reset','replace','result','dead','cancel','interrupt','cap'];
    let runs=0;
    for(const big of [false,true])for(const left of [false,true])for(const mode of modes){
      const id=D.wiUlt('erwin',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,left,mode,msg].join(' '));};
      const s=D.skillSample('pike',D.WI.erwin,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const d=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=d.sim;u=left?d.B:d.A;foes=[left?d.A:d.B];
        m.moveTo(u,left?7:5,4);m.moveTo(foes[0],6,4);
      }else if(left){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const first=foes[0],dx=left?-1:1,vertical=mode==='vertical';
      if(vertical){
        m.moveTo(u,u.x,left?7:1);
        foes.forEach((o,j)=>m.moveTo(o,u.x,u.y+dx*(j+1)));
      }
      if(mode==='short'){
        m.moveTo(u,left?1:m.w-2,5);
        m.moveTo(first,u.x+dx,u.y);foes=[first];
      }
      if(mode==='boss')first.role='boss';
      if(mode==='cap')m.units.forEach(o=>o.gauge=100);
      if(mode==='kill')first.hp=1;
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:3});
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=dx;
      check(m.cast(u,key,vertical?{x:u.x,y:u.y+dx}:{x:u.x+dx,y:u.y},true),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.standard,fx=v.skfx.filter(p=>p.a===a),wear=o=>M.worn(v,v.vu[o.id],'splinter');
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&a.plan.length===(big?8:6),'동작과 박자');
      check(vertical?Math.sin(a.angle)===dx:Math.cos(a.angle)===dx,'방향');
      const signals=fx.filter(p=>p.k==='marchSignal');
      if(['full','calm','lite','low','off'].includes(mode)){
        const count=mode==='calm'||mode==='off'?0:mode==='full'?(big?3:2):1;
        check(signals.length===count,'신호탄 수');
      }
      if(mode==='short')check(a.len===16,'한 칸');
      if(mode==='full')check(a.len===80,'다섯 칸');
      function ink(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1973+1);
        return sum;
      }
      const render=()=>ink(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=render(),hits=[],gauge=[];
      check(!!start===(mode!=='off')&&!foes.some(wear),'첫 칼');
      u.veil=true;check(!render(),'은신');u.veil=false;
      for(let i=1;i<=53;i++){
        const dt=mode==='batch'&&i===1?1.18:.05;
        if(i===1&&mode==='cancel'||i===9&&mode==='interrupt')u.dead=true;
        if(i===6&&mode==='exit')m.moveTo(first,1,1);
        m.t+=dt;m.seqTick(dt);
        const ev=m.drain();
        if(ev.some(e=>e.last)&&mode==='recast')ev.push({t:'buff',s:'def',id:first.id,p:first.buffs.def.p});
        for(const e of ev){
          if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid)hits.push([]);
          if(e.t==='hit'&&e.by===u.id&&e.type==='phys'&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v>0)gauge.push({id:e.id,n:e.v});
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(mode==='full'&&i===23)check(!signals.some(p=>v.skfx.includes(p))&&v.skfx.some(p=>p.k==='marchLine'),'연기 먼저 걷힘');
        check(a.taps.length===hits.length&&a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'사이 타격과 방패');
        if(!a.end)check(!foes.some(wear)&&!a.gifts.length,'아직 약화나 전달 없음');
        if(i===2&&start&&!a.cut&&mode!=='batch')check(render()&&(render()===start)===v.calmN,'신호탄');
        if(ev.some(e=>e.last)){
          check(a.end.at===v.gclk&&!!render()===(mode!=='off'),'마지막 칼');
          check(!m.units.some(o=>o.side===u.side&&wear(o)),'아군 보호');
          if(mode==='full'&&big){
            const p=v.scenes[0],end=q=>ink(()=>p.motion(g,p,q,v));
            check(p.landed&&end(.26)&&end(.26)!==end(.61),'착지한 깃발');
            u.veil=true;check(!end(.46),'숨은 시전자');u.veil=false;
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!render(),'여운 종료');
      if(mode==='cancel'||mode==='interrupt'){
        u.dead=false;
        check(a.cut&&!a.end&&!render()&&!foes.some(wear)&&!v.ultDim&&!c.v.skp&&!c.v.cast,'시전 중단');
        check((mode==='interrupt')===!!hits.length,'첫 타 앞뒤');continue;
      }
      check(a.end&&hits.length===(big?8:6),'연타 수');
      check(JSON.stringify(gauge)===JSON.stringify(a.gifts),'받은 만큼만 전달');
      if(mode==='cap')check(!gauge.length,'이미 가득 찬 아군');
      if(mode==='shield')check(!hits.flat().length,'전부 막음');
      if(mode==='full')check(hits.flat().length===(big?40:30)&&gauge.length===2&&gauge[0].n===(big?25:20),'다섯 명과 아군 둘');
      const missing=['kill','recast','exit'].includes(mode);
      for(const o of foes)check(!!wear(o)===(o!==first||!missing),'약화된 사람 '+o.id);
      if(missing)continue;
      const z=v.vu[first.id],b=first.buffs.def;
      check(b.t===(big?10:8)&&b.p===Math.round((big?-25:-20)/(mode==='boss'?2:1)),'약화 시간과 수치');
      z.hit=z.lunge=null;z.t=.48;
      const draw=step=>ink(()=>M.drawTraces(g,z,v,80,75,'','',step,2));
      const idle=draw(0);
      check(idle&&(draw(1)===draw(2))===v.calmN,'걸음');
      if(mode==='full'){first.gauge=100;m.attack(first,u);v.handle(m.drain());check(z.lunge,'실제 공격');}
      z.lunge={t:.5};check((idle===draw(0))===v.calmN,'평타');z.lunge=null;
      z.hit={t:.5};check((idle===draw(0))===v.calmN,'피격');z.hit=null;
      first.veil=true;check(!wear(first),'숨은 적');first.veil=false;check(wear(first),'다시 보이는 적');
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=225;j++){
          m.tick(.05);m.drain();check(!!wear(first)===!!first.buffs.def,'약화가 풀리는 순간 '+j);
        }
      }else if(mode==='dead')first.dead=true;
      else if(mode==='reset')v.skReset();
      else if(mode==='result')m.result='win';
      else if(mode==='replace')first.buffs.def={...b};
      else{u.dead=true;check(wear(first),'쓰러져도 이미 받은 약화 유지');delete first.buffs.def;}
      check(!wear(first),'약화 종료');
    }
    return [runs,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,0,true','돌격 신호와 부서진 방패, 양쪽과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'erwin',[3,5,7,9,11,13,16,19,22,26],(mark,labels)=>{
    if(mark===26)L.assert(labels[0]==='5명 · 6타씩 · 5명 방어 약화'&&labels[1]==='5명 · 8타씩 · 5명 방어 약화','연타와 방어 약화');
  });
};
