// 강화를 얻은 동료에게만 장갑과 갑옷. 한쪽이 먼저 벗겨져도 다른 쪽과 원래의 옷은 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'spartacus'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','low','still','early','late','batch','strong','boss','shield','dirty','reset','dead','end','empty','same','replace','reach','guard']){
        const id=D.wiUlt('spartacus',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('pike',D.WI.spartacus,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),ally=m.live('ally'),friend=ally.find(o=>o!==u);
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')friend.buffs.atk={p:95,t:13};
        if(mode==='guard')friend.buffs.def={p:95,t:13};
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:5});
        if(mode==='dirty')friend.buffs.atk={p:-25,t:7};
        if(mode==='reach')m.moveTo(friend,1,4);
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const f=v.vu[friend.id],attire=f.attire={test:true};
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.keel,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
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
          if(mode==='early'&&i===1||mode==='late'&&i===(big?13:9))u.dead=true;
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
          const actual=a.taps.slice(taps);taps+=beats.length;
          check(taps===a.taps.length&&actual.every(b=>b.at===v.gclk),'박자 수와 시각');
          const hits=ev.filter(h=>h.t==='hit'&&h.type==='phys'&&h.by===u.id&&h.v>0).map(h=>h.id);
          check(actual.flatMap(b=>b.hits.map(z=>z.id)).join()===hits.join(),'실제 타격');
          render(true);
          if(!beats.some(h=>h.last)){check(!a.end&&!f.traces&&!w.traces,'강화 전');continue;}
          const push=ev.filter(h=>h.t==='knock'&&!h.pull&&(h.x!==v.vu[h.id].x||h.y!==v.vu[h.id].y)).map(h=>h.id);
          check(a.end===actual[actual.length-1]&&a.end.push.map(b=>b.id).join()===push.join(),'실제 밀림');
          if(mode==='empty'||mode==='shield')check(!hits.length,'빈 자리와 방패');
          if(mode==='boss')check(!push.length,'보스');
          if(mode==='full'){
            check(a.end.hits.length===5&&push.length===4&&a.parts.length===(big?6:3),'마지막 타격');
            for(const b of a.end.push)check(Math.hypot(b.tx-b.x,b.ty-b.y)===(big?32:16),'밀림 거리');
            if(big){
              const p=v.scenes[0];pixels(()=>p.motion(g,p,.42,v),true);
              ally.forEach(o=>o.veil=true);pixels(()=>p.motion(g,p,.42,v),false);ally.forEach(o=>o.veil=false);
            }
          }
          check(a.free.join()===ev.filter(h=>h.t==='cleanse').map(h=>h.id).join(),'상태 이상 해제');
          if(mode==='dirty')check(a.free.includes(friend.id),'약화가 먼저 풀림');
          for(const o of ally)for(const slot of ['rally','plate']){
            const key=slot==='rally'?'atk':'def',r=gift(slot,v.vu[o.id]);
            const got=ev.filter(h=>h.t==='buff'&&h.id===o.id&&h.s===key).length===1;
            check(!!r===got&&a.parts.some(p=>p.id===o.id&&p.slot===slot)===got,'장비 주인 '+o.id+slot);
            if(!r)continue;
            check(r.buff===o.buffs[key]&&r.buff.p===(key==='atk'?big?30:20:15)&&r.buff.t===(big?14:12),'강화와 장비');
          }
          if(mode==='reach')check(!!gift('rally')===big,'네 칸 거리');
        }
        check((mode==='early'||mode==='late')===a.cut&&(a.cut?taps<(big?12:6):taps===(big?12:6)),'중단과 타수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&f.attire===attire,'마무리');render(false);
        if(mode==='full'||mode==='still'){
          const paint=step=>pixels(()=>M.drawTraces(g,f,v,88,72,'','',step,1),true);
          const idle=paint(0);
          check((paint(1)===paint(2))===v.calmN,'발과 팔');
          friend.gauge=100;m.attack(friend,foes[0]);v.handle(m.drain());
          check(f.lunge,'평타');f.lunge.t=.5;
          check((idle===paint(0))===v.calmN,'공성추 찌르기');f.lunge=null;
          if(big){
            m.hurt(friend,16,foes[0],{type:'phys'});v.handle(m.drain());
            check(f.hit,'피격');f.hit.t=.5;
            check((idle===paint(0))===v.calmN,'겹판 펼치기');
          }
          friend.veil=true;check(!gift('rally')&&!gift('plate'),'숨기');friend.veil=false;
          check(gift('rally')&&!!gift('plate')===big,'다시 보이기');
        }
        if(!a.cut){
          if(mode==='reset')v.skReset();
          else if(mode==='dead')friend.dead=true;
          else if(mode==='end')m.result='win';
          else if(mode==='full'){
            for(let i=0;i<=(big?280:240);i++)m.tick(.05);
            check(m.drain().filter(e=>e.t==='buffEnd'&&e.id===friend.id).length===(big?2:1),'강화 만료 사건');
          }else if(mode==='replace'){
            friend.buffs.atk={...friend.buffs.atk};check(!gift('rally')&&!!gift('plate')===big,'공격 교체');
            friend.buffs.def={...friend.buffs.def};
          }else{
            const kept=gift('rally');delete friend.buffs.def;
            check(!gift('plate')&&gift('rally')===kept,'갑옷 먼저 벗기');
            if(kept)kept.buff.t=0;
          }
          check(!gift('rally')&&!gift('plate')&&f.attire===attire,'장비 걷기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','공성추와 두 겹 강화, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'spartacus',[5,9,12,16,20,22,26,31],(mark,labels)=>{
    if(mark===26)L.assert(labels[0].includes('6타씩 · 4명 1칸 밀침')&&labels[1].includes('12타씩 · 4명 2칸 밀침'),'타격과 밀림');
  });
};
