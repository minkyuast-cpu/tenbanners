// 샹크스의 실제 타격, 빈자리로 이동, 아군의 칼날 유지 여부를 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'inf',hero:'shanks'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','low','still','early','late','batch','strong','zero','shield','left','reset','dead','end','empty','same','replace','reach','gap']){
        const id=D.wiUlt('shanks',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('inf',D.WI.shanks,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),ally=m.live('ally'),friend=ally.find(o=>o!==u);
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')friend.buffs.atk={p:95,t:13};
        if(mode==='gap')m.moveTo(foes[2],5,1);
        if(mode==='zero')foes.forEach(o=>o.gauge=0);
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:5});
        if(mode==='left')m.units.forEach(o=>m.moveTo(o,8-o.x,o.y));
        if(mode==='reach')m.moveTo(friend,1,3);
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const f=v.vu[friend.id],attire=f.attire={test:true};
        m.drain();v.skClock();u.busy=0;check(mode==='left'?m.cast(u,key,{x:u.x-1,y:u.y},true):s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.plume,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
        const gift=(slot,actor=f)=>M.worn(v,actor,slot);
        check(a.big===big&&!f.traces&&fx.length===2&&D.SKFX[id].motion,'시전 직후');
        function pixels(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){return pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)),on);}
        let taps=0,first=render(true);
        for(let i=1;i<=70;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?14:7))u.dead=true;
          const dt=i===1&&mode==='batch'?1.8:.05;
          m.t+=dt;m.seqTick(dt);
          const ev=m.drain(),beats=ev.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          if(mode==='same'&&beats.some(h=>h.last))ev.push({...ev.find(h=>h.t==='buff'&&h.id===friend.id&&h.s==='atk')});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&big&&v.calmN)check(render(true)===first,'움직임 줄이기');
          if(a.cut){
            check(!a.end&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length&&!f.traces&&!w.traces,'중단');
            if(ev.length)render(false);
          }
          if(!beats.length)continue;
          const actual=a.beats.slice(taps);taps+=beats.length;
          check(taps===a.beats.length&&actual.every(b=>b.at===v.gclk),'박자 수와 시각');
          const hits=ev.filter(h=>h.t==='hit'&&h.type==='phys'&&h.by===u.id&&h.v>0).map(h=>h.id);
          check(actual.flatMap(b=>b.hits.map(z=>z.id)).join()===hits.join(),'실제 타격');
          render(true);
          if(!beats.some(h=>h.last)){check(!a.end&&!f.traces&&!w.traces,'강화 전');continue;}
          const loss=ev.filter(h=>h.t==='gauge'&&h.v<0&&h.by===a.id).map(h=>h.id);
          check(a.end===actual.at(-1)&&a.end.drain.map(h=>h.id).join()===loss.join(),'게이지 감소');
          const leap=ev.find(h=>h.t==='leap'&&h.id===u.id&&h.dash);
          check(leap?a.end.leap.x===leap.x*16+8&&a.end.leap.y===leap.y*16+8:!a.end.leap,'이동');
          if(mode==='empty'||mode==='shield')check(!hits.length,'빈 자리와 방패');
          if(mode==='empty'||mode==='gap')check(leap,'빈칸으로 달리기');
          if(mode==='left')check(a.s===-1&&hits.length,'왼쪽');
          if(mode==='zero')check(!loss.length,'빈 게이지');
          if(mode==='full'){
            check(hits.length===(big?5:4)&&loss.length===hits.length&&!leap,'모두 맞고 이동 불가');
            if(big){
              const p=v.scenes[0];pixels(()=>p.motion(g,p,.42,v),true);
              ally.forEach(o=>o.veil=true);pixels(()=>p.motion(g,p,.42,v),false);ally.forEach(o=>o.veil=false);
            }
          }
          for(const o of ally){
            const r=gift('rally',v.vu[o.id]);
            const got=ev.filter(h=>h.t==='buff'&&h.id===o.id&&h.s==='atk').length===1;
            check(!!r===got&&a.allies.includes(o.id)===got,'장비 주인 '+o.id);
            if(r)check(r.buff===o.buffs.atk&&r.buff.p===(big?30:20)&&r.buff.t===(big?14:12),'강화와 장비');
          }
          if(mode==='reach')check(!!gift('rally')===big,'세 칸 거리');
        }
        check((mode==='early'||mode==='late')===a.cut&&(a.cut?taps<(big?9:3):taps===(big?9:3)),'중단과 타수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&f.attire===attire,'마무리');
        if(!a.cut){
          const paint=step=>pixels(()=>M.drawTraces(g,w,v,88,72,'inf_6','',step,1),true);
          w.t=1;w.lunge=null;const idle=paint(0);
          w.t=.5;check((paint(1)===paint(2))===v.calmN,'발과 팔');
          w.t=1;u.gauge=100;u.busy=0;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          check((idle===paint(0))===v.calmN,'휘두르기');w.lunge=null;
          u.veil=true;check(!gift('rally',w),'숨기');u.veil=false;
          check(gift('rally',w),'다시 보이기');
          if(mode==='dead')u.dead=true;
          else if(mode==='reset')v.skReset();
          else if(mode==='end')m.result='win';
          else if(mode==='replace')u.buffs.atk={...u.buffs.atk};
          else if(mode==='full')u.buffs.atk.t=0;
          else delete u.buffs.atk;
          check(!gift('rally',w),'검 해제');
          if(mode==='full'||mode==='dead'||mode==='replace')check(gift('rally'),'동료는 유지');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','칼과 공격 강화, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'shanks',[5,9,12,16,20,22,26,31],(mark,labels)=>{
    if(mark===31)L.assert(labels[0].includes('3타씩')&&labels[1].includes('9타씩')&&labels.every(s=>s.includes('3명 공격 강화')),'타격과 강화');
  });
};
