// 한 타씩 가해진 마법과 밀린 거리, 게이지 손실과 방어가 깎인 갑옷을 실제 사건과 맞춰 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','mag'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','batch','cancel','cut',
      'blocked','boss','later','emptyGauge','move','missing','flee','replaced','gone','expire','reset','clean','end','dead','veil'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('wanda',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'wanda',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('mag',D.WI.wanda,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally');
      if(mode==='emptyGauge')foes.forEach(o=>o.gauge=0);
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1000000,t:10});
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=side;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';v.fxK=mode==='small'?.55:1;v.calmN=mode==='still';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,mode!=='live'),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.shale,parts=v.skfx.filter(p=>p.a===a);
      const taps=[],cracks=[];
      check(c.id===id&&a.big===big&&D.SKFX[id].motion,'두 동작');
      check(a.plan.length===(big?12:6),'타격 수');
      check(D.SKILLS[id].eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'0.616,0.616,0.616,1.109':'0.618,0.618,0.927'),'마법 보정');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const q=g.getImageData(0,0,v.W,v.H).data;
        let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
        return s;
      }
      const layer=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=layer(1);
      check(!!first===(mode!=='off')&&!!layer(0)===!!first,'양손과 바닥');
      if(mode==='missing')foes.forEach((o,i)=>m.moveTo(o,i+1,0));

      for(let i=1;i<=72;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===11)u.dead=true;
        if(mode==='move'&&i===11)m.moveTo(u,1,1);
        if(mode==='flee'&&i===6)m.moveTo(foes[0],0,0);
        const dt=mode==='batch'&&i===1?2.7:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        const later=mode==='later'&&ev.find(e=>e.t==='buff'&&e.s==='def');
        if(later)ev.push({...later});
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.051,'한 타 시각');
            taps.push({hits:[],guards:[],skids:[],drain:[]});
          }
          const b=taps.at(-1);
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='magic')b.hits.push(h.id);
          if(h.t==='shd'&&h.v>0)b.guards.push(h.id);
          if(h.t==='knock'&&!h.pull&&(v.vu[h.id].tx!==h.x||v.vu[h.id].ty!==h.y))b.skids.push(h.id);
          if(h.t==='buff'&&h.s==='def'&&h.p<0&&(!later||h.id!==later.id))cracks.push(h.id);
          if(h.t==='gauge'&&h.v<0&&h.by===u.id)b.drain.push(h.id+':'+(-h.v));
        }
        v.handle(ev);v.skFrame(dt);
        check(taps.length===a.taps.length&&taps.every((b,j)=>Object.keys(b).every(k=>
          b[k].join()===a.taps[j][k].map(o=>k==='drain'?o.id+':'+o.n:o.id).join())),'명중, 보호막, 밀기와 게이지');
        check(a.taps.every(b=>b.skids.every(o=>Math.abs(o.dx)+Math.abs(o.dy)===16)),'실제로 밀린 한 칸씩');
        if(!a.end)check(!a.cracks.length,'마지막 타격 전');
        if(a.cut)check(!layer(0)&&!layer(1)&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!a.end,'중단');
        if(i===1&&first&&!a.cut&&mode!=='batch'){
          check((layer(1)===first)===v.calmN&&(!v.calmN||!v.shake),'붉은 실');
        }
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end===a.taps.at(-1),'마지막 타격');
        check(cracks.join()===a.cracks.join(),'방어 약화');
        for(const o of m.units)check(!!M.worn(v,v.vu[o.id],'splinter')===cracks.includes(o.id),'갈라진 갑옷');
        if(mode==='emptyGauge'||!big)check(!a.end.drain.length,'게이지 그대로');
        if(mode==='boss')check(!a.taps.some(b=>b.skids.length)&&(!big||a.end.drain.every(h=>h.n===15)),'큰 적');
        if(mode==='full'){
          check(layer(0)&&layer(1)&&a.end.hits.length===5,'다섯 사람');
          // 왼쪽부터 처리하므로 같은 줄의 두 적이 오른쪽에 있을 때만 첫 밀기가 한 번 막힌다.
          check(a.taps.flatMap(b=>b.skids).length===(side>0?9:10),'두 차례 밀기 '+a.taps.flatMap(b=>b.skids).length);
          check(cracks.length===5&&(!big||a.end.drain.length===5&&a.end.drain.every(o=>o.n===30)),'깎인 방어와 게이지');
          if(big){
            const p=v.scenes[0],old=p.t,burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const x=burst(.35);check(x&&burst(.57)!==x,'두 번 튀는 돌');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.35),'간소화');v[flag]=false;}
          }
        }
      }
      const cut=['cut','cancel'].includes(mode)||mode==='move'&&big;
      check(a.cut===cut&&a.taps.length===(cut?mode==='cancel'?0:big?2:3:big?12:6),'전체 박자 '+a.taps.length);
      if(!cut)check(a.end.hits.length===(['blocked','missing','move'].includes(mode)?0:duel?1:mode==='flee'?4:5),'끝 타격 '+a.end.hits.length);
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      if(cracks.length){
        const pal=m.byId[cracks[0]],w=v.vu[pal.id],b=pal.buffs.def,p=big?-30:-25;
        const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
        if(!duel)check(b.t===(big?10:8)&&b.p===(mode==='boss'?Math.round(p/2):p),'약화 시간과 힘');
        pal.face=-side;w.hit=null;w.t=1;const idle=trace();w.t=.5;const left=trace('',1),right=trace('',2);w.t=1;
        pal.busy=0;pal.gauge=100;m.attack(pal,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;const atk=trace('atk');w.lunge=null;
        delete pal.buffs.shd;m.hurt(pal,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
        w.hit.t=.5;const hit=trace('hit');
        check(idle&&new Set([idle,left,right,atk,hit]).size===(v.calmN?1:5),'걷고 공격하고 맞을 때의 이음매');
        if(mode==='replaced')pal.buffs.def={...b};
        else if(mode==='expire'){
          pal.busy=1e6;u.busy=1e6;
          for(let j=0;j<210;j++){
            m.tick(.05);m.drain();
            check(!!M.worn(v,w,'splinter')===!!pal.buffs.def,'약화 만료 '+j);
          }
        }
        else if(mode==='gone')w.gone=true;
        else if(mode==='clean')delete pal.buffs.def;
        else if(mode==='veil')pal.veil=true;
        else if(mode==='dead')pal.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else b.p=25;
        check(!trace(),'금이 사라짐');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='104,0,true','붉은 실, 돌결과 방어, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'wanda',[5,7,10,12,14,17,20,22,24,25,26,27,28,29,31,34]);
};
