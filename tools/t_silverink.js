// 각 획은 실제 타격을 따르고 마지막 상태에 따라 발목과 손목에 다른 자국이 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','sha'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','cancel','move','shield','later','omit',
      'auto','lite','calm','off','boss','expire','replace','gone','end','reset','follow','fullhp'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('snape',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=D.arenaSpec(save,'h');
        Object.assign(spec,{ult:id,wiShow:'snape',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,live:inherit});
        m=d.sim;rows=D.ARENA.map;u=side<0?d.B:d.A;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        m.moveTo(side<0?d.A:d.B,u.x+side*3,u.y);
      }else{
        const s=D.skillSample('sha',D.WI.snape,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const targets=m.live(side>0?'enemy':'ally'),f=targets[0];
      const x=u.x,y=u.y;
      u.face=side;f.face=-side;u.busy=0;
      f.hp=f.mhp*=5;f.gauge=85;
      if(mode==='shield')f.buffs.shd={p:1e6,t:7};
      if(mode==='boss')f.role='boss';
      if(mode!=='fullhp')u.hp=Math.floor(u.mhp*.45);else u.hp=u.mhp;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,f,!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],q=c.qid,a=c.inkCut,w=v.vu[f.id],actor=v.vu[u.id];
      const wear=(z=w)=>M.worn(v,z,big?'smudge':'snare');
      const span=big?.99:1.642,table=big?f.buffs:f.st,prop=big?'atk':'slow';
      check(c.id===id&&a.big===big&&a.target===f.id&&D.SKFX[id].motion,'기술');
      check(a.times.length===(big?8:6)&&a.times.at(-1)===span,'시각 '+a.times);
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%4049+1);
        return sum;
      }
      const art=kind=>paint(()=>{for(const p of v.skfx)if(p.a===a&&(!kind||p.k===kind))D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=art();check(!!first===(mode!=='off'),'깃펜과 사슴');
      f.veil=true;check(!art(),'숨은 적');f.veil=false;
      u.veil=true;check(!art(),'숨은 시전자');u.veil=false;
      const hits=[];
      for(let i=1;i<=60;i++){
        const dt=mode==='batch'&&i<5?.5:.05;
        if(mode==='cancel'&&i===1)u.dead=true;
        if(mode==='move'&&i===3)m.moveTo(u,x,y-1);
        if(mode==='follow'&&i===12){m.moveTo(f,x+side,y);w.x=w.tx=f.x;w.y=w.ty=f.y;}
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.id!==f.id||e.s!==prop);
        if(mode==='later'&&ev.some(e=>e.s===prop&&e.id===f.id)){
          table[prop]={...table[prop]};ev.push({t:big?'buff':'status',id:f.id,s:prop,p:table[prop].p});
        }
        for(const e of ev){
          if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))hits.push({at:v.gclk});
          if(e.t==='hit'&&e.id===f.id&&e.v>0)hits.at(-1).hit=true;
          if(e.t==='heal'&&e.id===u.id&&e.v>0)hits.at(-1).back=true;
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut)check(!art()&&!v.ultDim&&!actor.cast&&!v.scenes.length&&!a.end,'중단');
        if(m.t<span)check(!a.end&&!wear(),'끝나기 전');
        if(a.end&&v.gclk===a.end.at&&mode==='full'){
          const at=v.gclk;v.gclk+=.12;const open=art();
          v.gclk+=.11;check(open&&art()!==open,'두 획의 교차');
          v.lowFx=v.lite=v.skillPreview=true;v.gclk=at+.12;
          check(art()===open,'구경 중 자동 절약');
          v.fxK=.55;check(M.compactCast(v)&&art()!==open,'수동 간소화');
          v.fxK=1;v.calmN=true;check(M.compactCast(v),'움직임 줄이기');v.calmN=false;
          v.lowFx=v.lite=v.skillPreview=false;v.gclk=at;
        }
      }
      const cut=mode==='cancel'||mode==='move'&&!big;
      check(a.cut===cut&&hits.length===(cut?0:a.times.length),'중단과 타수 '+[a.cut,hits.length]);
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      check(hits.length===a.beats.length&&a.beats.every((b,j)=>b.hit===hits[j].hit&&b.at===hits[j].at&&b.back===hits[j].back),'실제 상처와 회복');
      if(mode==='full')check(hits.every(b=>b.hit)&&hits.some(b=>b.back)===big,'타격과 회복');
      if(mode==='follow')check(a.end.x===f.x*16+8&&a.end.x!==a.beats[0].x,'표적 이동');
      if(mode==='shield')check(a.beats.every(b=>b.block&&!b.hit&&!!b.back===big),'막힌 타격');
      const active=!cut&&mode!=='later'&&mode!=='omit'&&!!table[prop];
      check(!!wear()===active&&!wear(actor),'약화 대상');
      if(active){
        if(mode==='full')check(big?table.atk.t===10&&table.atk.p===-30:table.slow.t===8,'약화 시간과 세기');
        const gear=(step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
        w.hit=null;const idle=gear();check(idle,'잉크');
        if(['full','calm','auto','lite'].includes(mode)){
          w.t=.5;const walk=gear(1);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());
          check(w.lunge,'평타 시작');w.lunge.t=.5;const atk=gear();w.lunge=null;
          check(new Set([idle,walk,atk]).size===(v.calmN?1:3),'이동과 평타');
        }
        f.veil=true;check(!gear(),'숨기');f.veil=false;check(gear(),'다시 나타나기');
        if(mode==='gone')w.gone=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<225;j++){
            m.tick(.05);m.drain();check(!!wear()===!!table[prop],'만료 '+j);
          }
        }else if(mode==='replace')table[prop]={...table[prop]};
        else delete table[prop];
        check(!gear(),'풀린 약화');
      }
      count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='88,0,true','잉크와 은박, 시전과 약화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'snape',[5,7,10,13,16,18,22,25],(mark,labels)=>{
    if(mark>=22)L.assert(labels[0].includes('6연타 · 1명 둔화')&&labels[1].includes('8연타 · 1명 공격 약화'),'두 기술의 약화');
  });
};
