// 반달칼과 향로의 연타, 실제로 걸린 발목추와 깎인 게이지를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{

  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;D.G.save=D.newSave('한울','cle');
    const save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv);let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','still','cancel','cut','flee','empty','batch','shield','spent','cleanse','reset','boss','near','arena','off','recast','dead','over','expire','kill','noblink','immune','strong','owner','change']){
        const id=D.wiUlt('kurt',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('cle',D.WI.kurt,key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const d=D.arenaDuel(u,u,{seed:41,hall:1,hpk:6});
          m=d.sim;u=right?d.B:d.A;foes=[right?d.A:d.B];
          m.moveTo(d.A,5,4);m.moveTo(d.B,6,4);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=right?-1:1;
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.skReset();v.vu={};v.sim=m;v.time=0;v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.pot,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===(mode==='off'?0:2)&&D.SKFX[id].motion&&a.s===(right?-1:1),'향로');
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
        if(mode==='empty')foes.forEach(o=>o.veil=true);
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
        if(mode==='strong')foes.forEach(o=>o.st.slow={p:1,t:8,by:'other'});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:4});
        if(mode==='kill')foes[0].hp=1;
        if(mode==='noblink')m.pass=()=>false;
        if(mode==='spent')foes.forEach(o=>o.gauge=0);
        if(mode==='near')foes.forEach(o=>o.gauge=4);
        const first=render(true),hits=[],ash=[],slow=[],delay=mode==='batch'?1.6:0;
        let jump=null;
        u.veil=true;render(false);u.veil=false;
        for(let i=1;i<=64;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===4)u.dead=true;
          if(mode==='flee'&&i===4){
            const h=a.taps.find(b=>b.hits.length);
            if(h)m.byId[h.hits[0]].veil=true;
          }
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          if(mode==='recast'&&events.some(e=>e.last))events.push(...events.filter(e=>e.t==='status'&&e.s==='slow'));
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')hits.at(-1).push(e.id);
            if(mode!=='recast'&&mode!=='strong'&&e.t==='status'&&e.s==='slow')slow.push(e.id);
            if(e.t==='gauge'&&e.by===u.id&&e.v<0)ash.push([e.id,-e.v]);
            if(e.t==='blink'&&e.id===u.id)jump=e;
          }
          if(i===1&&mode!=='batch'&&mode!=='off'&&!u.dead&&!a.cut)check((render(true)===first)===v.calmN,'움직임 줄이기');
          if(!events.length)continue;
          check(JSON.stringify(hits)===JSON.stringify(a.taps.map(b=>b.hits)),'피해 '+i);
          check(JSON.stringify(ash)===JSON.stringify(a.ash.map(h=>[h.id,h.n])),'게이지');
          check(slow.join()===a.slow.join(),'둔화');
          if(a.cut)check(!a.end&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
          if(a.cut||a.end||mode==='full')render(!a.cut&&!(a.end&&v.calmN));
          if(events.some(e=>e.qid===q&&e.last)){
            check(a.end.at===v.gclk&&a.end===a.taps.at(-1),'마지막 박자');
            check(!!jump===!!a.jump&&(!jump||a.jump.x===jump.x*16+8&&a.jump.y===jump.y*16+8),'뛰어간 자리');
            if(big)check(a.end.drain===ash.reduce((n,h)=>n+h[1],0),'게이지 차감');
            if(big&&mode==='full'&&ash.length){
              const p=v.scenes[0];
              draw(()=>p.motion(g,p,.28,v),true);
            }
          }
        }
        const cut=mode==='cancel'||mode==='cut';
        check(cut===a.cut&&(cut||hits.length===(big?6:4)),'연타 '+hits.length);
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');render(false);
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=D.skfx.CAP.fx,'그림 예산');
        if(mode==='noblink')check(!jump,'이동 불가');
        if(mode==='arena')check(hits.every(h=>h.length===1)&&slow.length===1,'결투');
        if(mode==='empty')check(!hits.flat().length&&!slow.length,'빈 칸');
        if(mode==='full')check(a.taps.map(b=>Math.round(b.at*20)).join()===(big?'3,6,9,12,15,18':'2,3,5,6'),'박자 '+a.taps.map(b=>Math.round(b.at*20)));
        if(mode==='full')check(hits.every(h=>h.length===5)&&slow.length===5&&jump&&(!big||ash.every(h=>h[1]===25)),'다섯 명과 순간이동');
        if(mode==='kill')check(foes[0].dead&&slow.length===4,'쓰러진 한 명');
        if(mode==='flee')check(slow.length===4,'벗어난 한 명 '+slow.length);
        if(mode==='shield')check(hits.every(h=>!h.length)&&slow.length===5&&a.taps.every(b=>b.blocks.length===5),'보호막');
        if(cut||!big||mode==='spent')check(!ash.length,'깎을 양이 없음');
        if(mode==='owner')u.dead=true;
        if(['immune','strong','recast'].includes(mode))check(!slow.length,'다른 둔화 보호');
        if(big&&mode==='near')check(ash.length&&ash.every(h=>h[1]===4),'게이지가 거의 비었을 때');
        for(const foe of foes){
          const w=v.vu[foe.id],seal=()=>M.worn(v,w,'snare');
          check(!!seal()===slow.includes(foe.id),'담당 표식');
          if(!seal())continue;
          const value=foe.st.slow;
          check(seal().a===a&&value.t===(big?7:5)*(mode==='boss'?.5:1)&&value.p===0,'둔화 정도와 시간');
          const wear=(s=0)=>draw(()=>M.dress(g,seal(),w,v,88,72,true,'cle_6','',s,2),true);
          w.hit=w.lunge=null;
          const idle=wear();w.hit={t:.5};const harm=wear();w.hit=null;
          w.lunge={t:.5};const swing=wear();w.lunge=null;
          check(new Set([idle,harm,swing,wear(1),wear(2)]).size===(v.calmN?1:5),'평타, 피격과 걸음');
          foe.veil=true;check(!seal(),'숨은 표식');foe.veil=false;check(seal(),'다시 나타난 표식');
          if(['reset','expire','over'].includes(mode))continue;
          if(mode==='dead')foe.dead=true;
          else if(mode==='cleanse')delete foe.st.slow;
          else if(mode==='inherit')foe.st.slow={...value};
          else if(mode==='change')value.by='other';
          else value.t=0;
          check(!seal(),'흔적 걷기');
        }
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let i=0;i<=205;i++){
            m.tick(.05);m.drain();
            check(foes.every(o=>!!M.worn(v,v.vu[o.id],'snare')===!!o.st.slow),'둔화 해제 '+i);
          }
        }
        if(mode==='over'){
          m.result='win';check(foes.every(o=>!M.worn(v,v.vu[o.id],'snare')),'전투 종료');
        }
        if(mode==='reset'){
          v.skReset();
          check(foes.every(o=>!M.worn(v,v.vu[o.id],'snare')),'새 장면');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='112,0,true','반달칼과 향로, 위치, 게이지, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'kurt',[4,5,6,7,8,10,12,13,14,16,19,22],(mark,labels)=>{
    if(mark===22)L.assert(labels[0]==='5명 · 4타씩 · 5명 둔화'&&labels[1]==='5명 · 6타씩 · 5명 둔화','다섯 명에게 닿은 반달칼');
  });
};
