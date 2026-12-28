// 걸음마다 묶인 리본과 두 번의 회복을 따로 센다. 가호가 남은 다른 사람에게는 계속 보인다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'peggy'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','still','cancel','healthy','batch','strong','equal','walk','cleanse','reset','dead','end','fade']){
        const id=D.wiUlt('peggy',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mon',D.WI.peggy,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const friends=m.live('ally'),pal=friends.find(o=>o!==u),foe=m.live('enemy')[0];
        if(mode==='healthy')friends.forEach(o=>o.hp=o.mhp);
        if(mode==='strong')pal.buffs.atk={p:100,t:17};
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        friends.forEach(o=>o.face=right?-1:1);
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const granted=new Set(),heals=[],pulses=[];
        function receive(events){
          for(const e of events){
            if(e.t==='ultPulse'||e.t==='beat')pulses.push(m.t);
            if(e.t==='heal'&&e.v>0)heals.push(e.id);
            if(e.t==='buff'&&e.s==='atk'&&e.p>0)granted.add(e.id);
          }
          if(mode==='equal'&&events.some(e=>e.t==='buff'&&e.s==='atk'&&e.id===pal.id)){
            pal.buffs.atk={...pal.buffs.atk};
            events.push({t:'atk',id:pal.id,tx:foe.x,ty:foe.y},{t:'buff',s:'atk',p:pal.buffs.atk.p,id:pal.id});
            granted.delete(pal.id);
          }
          v.handle(events);
        }
        m.drain();v.skClock();check(s.cast(),'시전');receive(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.waltz,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
        const gear=o=>M.worn(v,v.vu[o.id],'rally');
        check(a.big===big&&a.beats.length===1&&fx.length===2&&D.SKFX[id].motion&&!!gear(u)===big,'첫 박자');
        function picture(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(c=>c)===on,'그림 '+m.t);
          return cv.toDataURL();
        }
        const render=()=>picture(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)),!a.cut);
        const first=render();
        for(let i=1;i<=66;i++){
          if(mode==='cancel'&&i===1)u.dead=true;
          if(mode==='walk'&&i===3){m.moveTo(pal,2,1);v.vu[pal.id].x=2;v.vu[pal.id].y=1;}
          const dt=i===1&&mode==='batch'?.8:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();receive(ev);v.skFrame(dt);
          if(i===1||ev.length){
            const pic=render();
            if(i===1&&v.calmN)check(first===pic,'움직임 줄이기');
          }
          for(const o of friends){
            const r=gear(o);
            check(!!r===(!o.dead&&granted.has(o.id)),'실제 가호 '+o.id);
            if(r)check(r.buff===o.buffs.atk&&r.buff.p===(big?25:20)&&r.buff.t===(big?14:12),'공격 강화');
          }
          check(!gear(foe),'적에게는 없음');
          check(a.beats.length===pulses.length&&a.beats.flatMap(b=>b.heals).join()===heals.join(),'실제 회복');
          if(a.cut)check(!v.ultDim&&!w.cast&&!v.scenes.length&&a.end==null,'중단');
          if(ev.some(e=>e.qid===q&&e.last)){
            check(a.end===v.gclk&&Math.abs(a.end-(mode==='batch'?.8:big?.5:.25))<1e-6,'마지막 박자');
            if(mode==='full'&&big){const p=v.scenes[0];picture(()=>p.motion(g,p,.42,v),true);}
          }
        }
        check(a.cut===(mode==='cancel')&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        if(mode==='healthy')check(!heals.length,'회복 없음');
        if(mode==='full')check(heals.length===(big?4:0)&&granted.size===3,'회복과 공격');
        if(gear(pal)){
          const b=v.vu[pal.id],draw=step=>picture(()=>M.drawTraces(g,b,v,88,72,'','',step,3),true);
          const idle=draw(0);check((draw(1)===draw(2))===v.calmN,'걸음');
          pal.busy=0;pal.gauge=100;m.attack(pal,foe);v.handle(m.drain());
          check(b.lunge,'평타');b.lunge.t=.5;
          check((draw(0)===idle)===v.calmN,'발 돌리기');
          pal.veil=true;check(!gear(pal),'숨기');pal.veil=false;check(gear(pal),'다시 보이기');
          if(mode==='cleanse')delete pal.buffs.atk;
          else if(mode==='reset')v.skReset();
          else if(mode==='dead')pal.dead=true;
          else if(mode==='end')m.result='win';
          else if(mode==='fade')pal.buffs.atk.t=0;
          else pal.buffs.atk={...pal.buffs.atk};
          check(!gear(pal),'리본 풀기');
          if(!['end','reset','cancel'].includes(mode))check(gear(u),'다른 이의 리본');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='64,0,true','춤과 가호, 실제 회복, 양쪽과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'peggy',[5,8,11,14,18,23,28,34],(mark,labels)=>{
    if(mark===34)L.assert(labels.every(t=>t.includes('3명 공격 강화'))&&labels[1].includes('2명 회복'),'회복과 공격');
  });
};
