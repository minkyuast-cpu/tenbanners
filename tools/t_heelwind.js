// 차올리기와 내려찍기가 히트마다 맞은 자리를 읽는지, 방어가 돌아오면 금이 사라지는지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'rocklee'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','still','cancel','cut','flee','empty','batch','shield','charged','cleanse','reset','boss','near']){
        const id=D.wiUlt('rocklee',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('cle',D.WI.rocklee,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.heels,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===2&&D.SKFX[id].motion&&a.s===(right?-1:1),'붕대와 추');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j%1993+1)*(j%1993+1);
          if(on!=null)check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),on)).join();
        }
        const team=m.units.filter(o=>o.side===u.side);
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,0));
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:4});
        if(mode==='charged')team.forEach(o=>o.gauge=100);
        if(mode==='near')team.forEach(o=>o.gauge=96);
        const first=render(true),hits=[],gifts=[],cracks=[],delay=mode==='batch'?1.6:0;
        let jump=null;
        for(let i=1;i<=64;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===8)u.dead=true;
          if(mode==='flee'&&i===8){
            const h=a.taps.find(b=>b.hits.length);
            if(h)m.moveTo(m.byId[h.hits[0].id],0,0);
          }
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')hits.at(-1).push(e.id);
            if(e.t==='buff'&&e.s==='def'&&e.p<0)cracks.push(e.id);
            if(e.t==='gauge'&&e.by===u.id&&e.v>0)gifts.push([e.id,e.v]);
            if(e.t==='blink'&&e.id===u.id)jump=e;
          }
          if(i===1&&v.calmN&&!a.taps.length)check(render(true)===first,'움직임 줄이기');
          if(!events.length)continue;
          check(JSON.stringify(hits)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'피해 '+i);
          check(JSON.stringify(gifts)===JSON.stringify(a.gifts.map(h=>[h.id,h.n])),'게이지');
          check(cracks.join()===a.cracks.join(),'방어 약화');
          if(a.cut)check(!a.end&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
          if(a.cut||a.end||mode==='full')render(a.cut?false:['empty','shield'].includes(mode)?null:true);
          if(events.some(e=>e.qid===q&&e.last)){
            check(a.end.at===v.gclk&&a.end===a.taps.at(-1),'마지막 박자');
            check(!!jump===!!a.jump&&(!jump||a.jump.x===jump.x*16+8&&a.jump.y===jump.y*16+13),'뛰어간 자리');
            if(big&&mode==='full'){
              const p=v.scenes[0];
              draw(()=>p.motion(g,p,.28,v),true);
            }
          }
        }
        const cut=mode==='cancel'||mode==='cut';
        check(cut===a.cut&&(cut||hits.length===(big?18:8)),'연타 '+hits.length);
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');render(false);
        if(mode==='full')check(hits.every(h=>h.length===3)&&cracks.length===3&&jump,'세 명과 도약');
        if(mode==='flee')check(cracks.length===2,'벗어난 한 명 '+cracks.length);
        if(mode==='shield')check(hits.every(h=>!h.length)&&cracks.length===3,'보호막');
        if(cut||!big||mode==='charged')check(!gifts.length,'채울 양이 없음');
        if(big&&mode==='near')check(gifts.length&&gifts.every(h=>h[1]===4),'게이지가 거의 찼을 때');
        for(const foe of foes){
          const w=v.vu[foe.id],seal=()=>M.worn(v,w,'splinter');
          check(!!seal()===cracks.includes(foe.id),'담당 표식');
          if(!seal())continue;
          const value=foe.buffs.def;
          check(seal().a===a&&value.t===(big?10:8)&&value.p===Math.round((big?-25:-20)*(mode==='boss'?.5:1)),'방어 약화 정도와 시간');
          const wear=q=>draw(()=>{w.hit={t:q};M.dress(g,seal(),w,v,88,72,true,'','',q,1);},true);
          check((wear(0)===wear(.5))===v.calmN,'벌어진 흉갑');
          foe.veil=true;check(!seal(),'숨은 표식');foe.veil=false;check(seal(),'다시 나타난 표식');
          if(mode==='reset')continue;
          if(mode==='cleanse')delete foe.buffs.def;
          else if(mode==='inherit')foe.buffs.def={...value};
          else value.t=0;
          check(!seal(),'흔적 걷기');
        }
        if(mode==='reset'){
          v.skReset();
          check(foes.every(o=>!M.worn(v,v.vu[o.id],'splinter')),'새 장면');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='64,0,true','붕대와 쇠추, 위치, 게이지, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'rocklee',[5,7,10,12,14,17,20,23,27],(mark,labels)=>{
    if(mark===23)L.assert(labels[0].includes('8타씩')&&labels[1].includes('18타씩')&&labels.every(t=>t.includes('3명 방어 약화')),'세 명에게 닿은 발차기');
  });
};
