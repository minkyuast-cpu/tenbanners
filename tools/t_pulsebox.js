// 같은 화면에 박자가 몰려도 회복과 공격 강화 기록이 실제 사건과 일치해야 한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','mon'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','cancel','strong','later','healthy','filled','clean',
      'auto','lite','calm','off','edge','move','dead','expire','zero','replace','gone','reset','end'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('king',big),key=['inherit','live'].includes(mode)?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows,cast;
      if(duel){
        const spec=D.arenaSpec(save,'h');
        Object.assign(spec,{ult:id,wiShow:'king',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side<0?d.B:d.A;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(key!==id)u.skills=[key];
        cast=()=>m.cast(u,key,null,key===id);
      }else{
        const s=D.skillSample('mon',D.WI.king,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const team=m.live(u.side),pal=duel?u:team[1],foe=m.live(side>0?'enemy':'ally')[0];
      team.forEach(o=>o.face=side);
      if(mode==='edge')m.moveTo(u,side>0?1:9,1);
      if(mode==='strong')pal.buffs.atk={p:100,t:21};
      if(mode==='healthy')team.forEach(o=>o.hp=o.mhp);
      if(mode==='filled')team.forEach(o=>o.gauge=100);
      if(mode!=='clean')pal.st.poison={p:1,t:3};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const taps=[],given=new Set();
      function read(events){
        for(const h of events){
          if(h.t==='ultPulse'||h.t==='beat')taps.push({at:v.gclk,heal:[],clean:[],gauge:[]});
          if(h.t==='buff'&&h.s==='atk'&&h.p>0)given.add(h.id);
          if(h.t==='heal'&&h.v>0&&!h.drain)taps.at(-1).heal.push(h.id);
          if(h.t==='cleanse')taps.at(-1).clean.push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v>0)taps.at(-1).gauge.push(h.id);
        }
        if(mode==='later'&&events.some(h=>h.t==='buff'&&h.id===pal.id&&h.s==='atk')){
          pal.buffs.atk={...pal.buffs.atk};given.delete(pal.id);
          events.push({t:'buff',id:pal.id,s:'atk',p:pal.buffs.atk.p});
        }
        v.handle(events);
      }
      m.drain();v.skClock();check(cast(),'시전');read(m.drain());
      const c=v.skLast[u.id],q=c.qid,a=c.pump,w=v.vu[pal.id],actor=v.vu[u.id];
      const wear=o=>M.worn(v,v.vu[o.id],'rally');
      check(c.id===id&&a.big===big&&a.s===side&&D.SKFX[id].motion,'기술');
      check(a.times.map(t=>Math.round(1000*t)).join()===(big?'0,527,1053,1580':'0,1000'),'박자');
      check(wear(u)&&a.beats.length===1&&!a.end&&a.beats[0].clean.length===+(big&&mode!=='clean'),'첫 울림');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%4049+1);
        return sum;
      }
      const art=()=>paint(()=>{for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=art();check(!!first===(mode!=='off'),'풀무');
      const dt=mode==='batch'?1.7:.05;
      for(let i=1;i<=(dt>1?12:63);i++){
        if(mode==='cancel'&&i===3)u.dead=true;
        m.t=i*dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();read(ev);v.skFrame(dt);
        check(JSON.stringify(a.beats)===JSON.stringify(taps),'정화와 회복, 게이지');
        for(const o of team){
          const item=wear(o);
          check(!!item===(!o.dead&&given.has(o.id)),'공격 강화 '+o.id);
          if(item)check(item.buff===o.buffs.atk&&item.buff.t===(big?12:10)&&item.buff.p===(big?20:15),'공격과 시간');
        }
        check(!wear(foe),'적에게는 없음');
        if(i===2&&first)check((art()===first)===v.calmN&&(!v.calmN||!v.shake),'풀무 움직임과 동작 줄이기');
        if(a.cut)check(!art()&&!v.ultDim&&!actor.cast&&!v.scenes.length&&!a.end,'중단');
        if(ev.some(e=>e.qid===q&&e.last)){
          check(a.end===a.beats.at(-1)&&!!art()===(mode!=='off'),'마지막 울림');
          if(mode==='full'&&big){
            const p=v.scenes[0],old=p.t;
            const wind=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const r=wind(.37);check(r&&wind(.61)!==r,'나팔에서 창까지');
            pal.veil=true;check(wind(.37)!==r,'숨은 아군 건너뛰기');pal.veil=false;
            for(const flag of ['calmN','lowFx','lite']){
              v[flag]=true;check(!wind(.37),'간소화');v[flag]=false;
            }
            u.dead=true;check(!art()&&!wind(.37)&&wear(pal),'시전자가 쓰러져도 남은 창');u.dead=false;
          }
        }
      }
      check(a.cut===(mode==='cancel')&&taps.length===(a.cut?1:big?4:2),'울림 횟수');
      if(mode==='filled')check(!taps.some(o=>o.gauge.length),'가득 찬 게이지');
      if(mode==='healthy')check(!taps.some(o=>o.heal.length),'회복 없음');
      if(mode==='full')check(given.size===3&&taps.every(o=>o.heal.length===2),'회복과 강화');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      if(['later','strong'].includes(mode))check(!wear(pal),'다른 강화');
      else{
        const gear=(step=0,pose='')=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        const idle=gear();check(idle&&wear(pal),'남은 창');
        if(['full','duel','live','move','calm','auto','lite'].includes(mode)){
          if(mode==='move'){
            pal.gauge=100;pal.busy=0;check(m.step(pal,pal.y*m.w+pal.x-side),'실제 이동');
            v.handle(m.drain());check(!w.t&&wear(pal),'이동 중 유지');
          }
          w.t=.5;const walk=gear(1),back=gear(2);w.t=1;
          check(new Set([idle,walk,back]).size===(v.calmN?1:3),'양발');
          pal.gauge=100;pal.busy=0;m.attack(pal,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          check((gear(0,'atk')===idle)===v.calmN&&wear(pal),'평타 찌르기');
          w.lunge=null;m.hurt(pal,3,foe,{type:'phys'});v.handle(m.drain());
          check(w.hit,'피격');w.hit.t=.5;
          check((gear(0,'hit')===idle)===v.calmN&&wear(pal),'창 뒤로 젖히기');
        }
        pal.veil=true;check(!gear(),'숨기');pal.veil=false;check(gear(),'다시 나타나기');
        const b=pal.buffs.atk;
        if(mode==='zero')b.p=0;
        else if(mode==='expire')b.t=0;
        else if(mode==='replace')pal.buffs.atk={...b};
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')pal.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else delete pal.buffs.atk;
        check(!gear(),'끝난 강화');
      }
      count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='96,0,true','풀무와 나팔, 강화, 양쪽과 전당, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'king',[5,9,11,14,16,18,22,24,26,28,32],(mark,labels)=>{
    if(mark===5)L.assert(labels.every(t=>t==='2명 회복 · 3명 공격 강화'),'처음부터 강화');
    if(mark===22)L.assert(labels[0].includes('2회')&&labels[1].includes('4회'),'점점 큰 회복');
  });
};
