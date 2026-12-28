// 두 바늘이 가속하는 여덟 타와 스물다섯 타를 실제 사건과 대조한다. 방어 약화와 이동은 피해와 별개다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'yor'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','mirror','inherit','calm','lite','auto','cancel','cut','batch','single','fallen','shield',
      'move','far','same','hide','dead','gone','reset','expire','replace','dispel','win','duel','live'];
    const views=[new D.View(cv),new D.View(cv)];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('yor',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel],dir=right?-1:1;
      let s,m,u,foes;
      if(duel){
        const spec=D.arenaSpec(D.G.save,'h');
        Object.assign(spec,{cls:'cle',ult:id,wiShow:'yor',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:inherit});
        m=d.sim;u=right?d.B:d.A;foes=[right?d.A:d.B];foes[0].hp=foes[0].mhp=1e6;
      }else{
        s=D.skillSample('cle',D.WI.yor,key,true);m=s.sim;u=m.byId[m.heroId];foes=m.live('enemy');
        if(mode==='single')foes.slice(1).forEach(o=>o.dead=true);
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='fallen')foes.forEach(o=>o.hp=1);
        if(mode==='far')m.moveTo(m.live('ally')[1],1,1);
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{if(mode!=='mirror')o.side=o.side==='ally'?'enemy':'ally';o.x=10-o.x;m.place(o);});
        }
      }
      u.face=dir;u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
      if(inherit)u.skills=[key];
      // 지형만 재사용하고 시전과 전투는 매번 새로 만든다.
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:21,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>true;v.sfx=()=>{};v.liveDuel=mode==='live';
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.lite=['auto','lite'].includes(mode);v.lowFx=mode==='auto';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const w=v.vu[u.id],wear=o=>M.worn(v,v.vu[o.id],'splinter');
      m.drain();v.skClock();check(m.cast(u,key,null,!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],q=c.qid,a=c.rose,steps=v.skfx.filter(o=>o.a===a),n=big?25:8;
      check(a.big===big&&a.s===dir&&!a.taps.length&&a.plan.length===n&&!a.end&&steps.length===2&&D.SKFX[id].motion,'시전 직후');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
        return sum;
      }
      const frame=()=>paint(()=>{for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=frame(),hits=[],quick=[],torn=[];let blink=null;
      check(first&&!foes.some(wear),'처음');
      for(let i=1;i<=55;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===8)u.dead=true;
        if(mode==='move'&&i===8){
          const o=foes[0],z=v.vu[o.id];
          m.moveTo(o,2,1);z.x=z.tx=o.x;z.y=z.ty=o.y;
        }
        const dt=mode==='batch'&&i===1?1.05:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();const ev=m.drain();
        const last=ev.some(h=>h.qid===q&&h.last);
        if(last&&mode==='same'){
          const e=ev.find(h=>h.t==='buff'&&h.s==='def'),o=m.byId[e.id];
          o.buffs.def={...o.buffs.def};ev.push({...e});
        }
        v.handle(ev);v.skFrame(dt);
        const old=hits.length;
        for(const h of ev){
          if(h.qid===q&&(h.t==='beat'||h.t==='ultPulse')){
            const t=a.plan[hits.length];check(t<=m.t+1e-6&&m.t-t<dt+1e-6,'박자 '+hits.length);
            hits.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.at(-1).push(h.id);
          if(h.t==='buff'&&h.s==='def'&&h.p<0&&M.lastBuff(ev,ev.indexOf(h)))torn.push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v>0)quick.push(h.id);
          if(h.t==='blink'&&h.id===u.id)blink=h;
        }
        for(let j=old;j<hits.length;j++){
          const b=a.taps[j];
          check(b&&b.hits.map(o=>o.id).join()===hits[j].join()&&b.at===v.gclk,'명중 '+j);
          if(mode==='move')check(b.hits.every(o=>o.x===v.vu[o.id].x*16+8&&o.y===v.vu[o.id].y*16+8),'이동한 표적');
        }
        check(a.taps.length===hits.length&&a.quick.join()===quick.join(),'타수와 게이지');
        if(!a.end)check(!foes.some(wear)&&!a.blink,'마지막 전');
        if(mode==='full'&&hits.length>old)check(frame(),'타격');
        if(v.calmN&&i===1&&!big)check(frame()===first,'동작 줄이기');
        if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!v.scenes.length&&!frame(),'시전 중단');
        if(last){
          if(mode==='same')torn.pop();
          check(a.end===a.taps.at(-1)&&a.end.at===v.gclk&&frame(),'마지막 타');
          check(a.torn.join()===torn.join()&&!wear(u),'방어 약화');
          check(!!blink===!!a.blink&&(!blink||a.blink.x===blink.x*16+8&&a.blink.y===blink.y*16+8),'순간이동');
          if(mode==='full'&&big){
            const p=v.scenes[0],t=p.t;
            const finish=f=>paint(()=>{p.t=p.before+p.span*f;M.draw(v,g,0);M.draw(v,g,1);p.t=t;});
            const peak=finish(.37);check(peak&&peak!==finish(.73),'바늘 회수');
            u.veil=true;check(!finish(.37),'은신');u.veil=false;
            for(const flag of ['lowFx','lite','calmN']){
              v[flag]=true;check(!finish(.37),'여운 줄이기');v[flag]=false;
            }
          }
        }
      }
      const cut=mode==='cut'||mode==='cancel';
      check(a.cut===cut&&(cut?hits.length<n:hits.length===n),'중단과 타수');
      check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'끝');
      if(mode==='full')check(hits.every(h=>h.length===3)&&torn.length===3&&quick.length===(big?2:0)&&blink,'세 명');
      if(mode==='far')check(quick.length===(big?1:0),'게이지 거리');
      if(mode==='fallen')check(!torn.length&&hits[0].length===3&&!hits.at(-1).length,'쓰러진 적');
      if(mode==='shield')check(hits.every(h=>!h.length)&&torn.length===3,'보호막에 흡수되어도 방어 약화');
      if(mode==='single'||duel)check(torn.length===1&&hits.every(h=>h.length===1),'한 명');
      check(foes.every(o=>!!wear(o)===torn.includes(o.id)),'방어가 깎인 적에게만');
      if(torn.length){
        const o=m.byId[torn[0]],z=v.vu[o.id],b=o.buffs.def;
        const gear=(step=0,pose='')=>paint(()=>{if(wear(o))M.drawTraces(g,z,v,88,80,'',pose,step,2);});
        check(b.t===(big?10:8)&&b.p===(big?-25:-20)&&gear(),'시간과 힘');
        if(mode==='full'||mode==='calm'||duel){
          check((gear(1)===gear(2))===v.calmN&&(gear(0,'hit')===gear())===v.calmN,'걸음과 피격');
          o.busy=0;o.gauge=100;m.attack(o,u);v.handle(m.drain());
          check(z.lunge,'평타');z.lunge.t=.5;const swing=gear();z.lunge=null;
          check((swing===gear())===v.calmN,'평타 반응');
        }
        if(mode==='hide'){o.veil=true;check(!gear(),'숨기');o.veil=false;check(gear(),'다시 보이기');}
        if(mode==='dead')o.dead=true;
        else if(mode==='gone')z.gone=true;
        else if(mode==='win')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='expire')b.t=0;
        else if(mode==='dispel')delete o.buffs.def;
        else o.buffs.def={...b};
        check(!gear(),'해제');
        if(torn.length>1&&mode!=='reset'&&mode!=='win')check(wear(m.byId[torn[1]]),'다른 적에게는 유지');
      }
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='100,0,true','금바늘, 방어 약화, 이동, 전당, 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('yor');});
  await page.waitForFunction(()=>[...document.querySelectorAll('.sg-pair small')].some(o=>o.innerText.includes('25타')));
  await shot('running');await L.closeAll(page);
  await require('./skill-replay')(page,shot,L,'yor',[5,6,7,8,9,10,11,12,13,15,17,19,21,24,29],(mark,labels)=>{
    if(mark===15)L.assert(labels[0].includes('3명 · 8타씩 · 3명 방어 약화')&&labels[1].includes('3명 · 25타씩 · 3명 방어 약화'),'타격과 약화');
  });
};
