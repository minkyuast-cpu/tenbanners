// 뛰어든 자리와 방어를 받은 사람이 다를 때도 이동 자국과 보호대가 각자 맞는지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'colossus'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','still','cancel','batch','water','blocked','empty','strong','same','replace','reset','dead','end','cleanse','fade','shield','solo']){
        const id=D.wiUlt('colossus',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mar',D.WI.colossus,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        if(mode==='water')for(const y of [2,6]){
          const o=D.enemySpec('goblin',50,{x:3,y});o.side='ally';m.add(o);
        }
        const allies=m.live('ally'),pal=allies.find(o=>o!==u),foes=m.live('enemy');
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        allies.forEach(o=>o.face=right?-1:1);
        if(mode==='strong')pal.buffs.def={p:95,t:17};
        if(mode==='blocked')m.freeNear=()=>null;
        if(mode==='water')m.kind[m.w*u.y+u.x]='water';
        if(mode==='solo')allies.forEach(o=>{if(o!==u)o.role='shade';});
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:5});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        const start={};
        m.units.forEach(o=>{v.vu[o.id]=v.mkVu(o,true);start[o.id]=[o.x*16+8,o.y*16+13];});
        const w=v.vu[u.id],b=v.vu[pal.id],attire=b.attire={test:true};
        const gear=o=>M.worn(v,v.vu[o.id],'plate');
        m.drain();v.skClock();u.busy=0;
        check(m.cast(u,key,{x:right?4:6,y:mode==='empty'?1:4},true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.forge,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.dir===(right?-1:1)&&a.end===null&&!gear(u)&&!gear(pal)&&fx.length===2&&D.SKFX[id].motion,'발판 준비');
        function pixels(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          check(!!sum===on,'그림 '+v.gclk);
          return sum;
        }
        const render=on=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)),on);
        const first=render(true);
        let beats=0;
        for(let i=1;i<=58;i++){
          if(mode==='cancel'&&i===1)u.dead=true;
          const dt=i===1&&mode==='batch'?.8:.05;
          m.t+=dt;m.seqTick(dt);
          const ev=m.drain(),last=ev.some(h=>h.qid===q&&h.last);
          if(mode==='same'&&last){
            pal.buffs.def={...pal.buffs.def};
            ev.push({t:'buff',s:'def',id:pal.id,p:pal.buffs.def.p});
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&v.calmN)check(first===render(true),'움직임 줄이기');
          if(a.cut){
            check(!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length&&!a.party.length&&a.end===null,'중단');
            if(i===1)render(false);
          }
          if(!last)continue;
          beats++;check(a.end===v.gclk&&Math.abs(a.end-(mode==='batch'?.8:big?.5:.15))<1e-6,'한 방의 시각');
          render(true);
          const leaps=ev.filter(h=>h.t==='leap'),gifts=ev.filter(h=>h.t==='buff'&&h.s==='def'&&(mode!=='same'||h.id!==pal.id));
          const hits=ev.filter(h=>h.t==='hit'&&h.by===u.id&&h.v>0),loss=ev.filter(h=>h.t==='gauge'&&h.by===u.id&&h.v<0);
          const ids=list=>list.map(o=>o.id).join();
          check(ids(a.leaps)===ids(leaps)&&a.party.join()===ids(gifts),'도약과 방어 구별');
          check(ids(a.hits)===ids(hits)&&ids(a.loss)===ids(loss),'타격과 게이지 구별');
          for(const [j,h] of leaps.entries()){
            const p=a.leaps[j];
            check([p.x,p.y].join()===start[h.id].join()&&p.tx===h.x*16+8&&p.ty===h.y*16+13,'출발과 도착');
          }
          for(const o of m.units){
            const r=gear(o);
            check(!!r===gifts.some(h=>h.id===o.id),'실제 강화 '+o.id);
            if(r)check(r.buff===o.buffs.def&&r.buff.p===(big?40:30)&&r.buff.t===(big?14:12),'세기와 시간');
          }
          if(mode==='blocked')check(!leaps.length&&a.party.join()===u.id,'빈칸 없음');
          if(mode==='water')check(leaps.length===(big?5:4),'물가의 일행');
          if(mode==='solo')check(leaps.length===1&&a.party.join()===u.id,'혼자');
          if(mode==='strong')check(leaps.some(h=>h.id===pal.id)&&!gear(pal),'더 강한 방어');
          if(mode==='empty'||mode==='shield')check(!hits.length,'빗나가거나 막힘');
          if(mode==='full'){
            check(leaps.length===(big?3:2)&&hits.length===2&&loss.length===2,'기본과 각성');
            if(big){
              const p=v.scenes[0];pixels(()=>p.motion(g,p,.42,v),true);
              allies.forEach(o=>o.veil=true);pixels(()=>p.motion(g,p,.42,v),false);allies.forEach(o=>o.veil=false);
            }
          }
        }
        check(beats===(mode==='cancel'?0:1)&&a.cut===(mode==='cancel'),'중단과 타수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&b.attire===attire,'마무리');render(false);
        if(gear(pal)){
          const paint=step=>pixels(()=>M.drawTraces(g,b,v,88,72,'','',step,3),true);
          // 방향 전환과 보호대의 움직임을 따로 비교한다.
          if(foes[0].x!==pal.x)pal.face=foes[0].x>pal.x?1:-1;
          const idle=paint(0);check((paint(1)===paint(2))===v.calmN,'보폭');
          pal.gauge=100;pal.busy=0;m.attack(pal,foes[0]);v.handle(m.drain());
          check(b.lunge,'평타');b.lunge.t=.5;
          check((paint(0)===idle)===v.calmN,'보호대 내밀기');b.lunge=null;
          m.hurt(pal,10,foes[0],{type:'phys'});v.handle(m.drain());check(b.hit,'피격');b.hit.t=.5;
          check((paint(0)===idle)===v.calmN,'보호대 접기');b.hit=null;
          pal.veil=true;check(!gear(pal),'숨기');pal.veil=false;check(gear(pal),'다시 보이기');
          if(mode==='reset')v.skReset();
          else if(mode==='dead')pal.dead=true;
          else if(mode==='end')m.result='win';
          else if(mode==='cleanse')delete pal.buffs.def;
          else if(mode==='fade')pal.buffs.def.t=0;
          else if(mode==='full'){
            for(let j=0;j<=(big?280:240);j++)m.tick(.05);
            check(m.drain().some(h=>h.t==='buffEnd'&&h.s==='def'&&h.id===pal.id),'실제 만료');
          }else pal.buffs.def={...pal.buffs.def};
          check(!gear(pal)&&b.attire===attire,'보호대 걷기');
          if(!['reset','end','full'].includes(mode))check(gear(u),'동료의 강화와 독립');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','도약과 쇠판, 두 진영과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'colossus',[5,7,9,11,13,16,19,24],(mark,labels)=>{
    if(mark===13)L.assert(labels[0].includes('2명 명중 · 2명 방어 강화')&&labels[1].includes('2명 명중 · 3명 방어 강화'),'함께 뛰고 방어를 얻은 수');
  });
};
