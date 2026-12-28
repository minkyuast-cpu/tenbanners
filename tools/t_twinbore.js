// 좌우 조리개와 실제 4타·9타, 채널링 취소와 살아 있는 방어 약화를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('여름','pike'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','arena','live','edge','vertical','early','late','batch','auto','lite','calm','off',
      'shift','order','cleanse','leave','empty','shield','boss','later','mixed','fullGauge','few','slain','move','zero','expire','replace','dead','gone','end','reset'];
    let total=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('shuri',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['arena','live'].includes(mode),v=views[+duel],s=D.skillSample('pike',D.WI.shuri,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),pal=m.live('ally')[1];
      if(duel){
        const d=D.arenaDuel(u,u,{seed:54,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);foes[0].hp=foes[0].mhp=1e6;
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const f=foes[0],dx=mode==='vertical'?0:side,dy=dx?0:side;
      if(dy){
        m.moveTo(u,5,dy>0?1:7);foes.forEach((o,j)=>m.moveTo(o,5,u.y+dy*(j+1)));
      }
      if(mode==='edge'){
        foes.forEach((o,j)=>m.moveTo(o,j+1,1));m.moveTo(u,side>0?m.w-2:1,4);m.moveTo(f,u.x+side,4);
      }
      if(mode==='empty')foes.forEach((o,j)=>m.moveTo(o,j+1,1));
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='boss')f.role='boss';
      if(mode==='slain')f.hp=1;
      if(mode==='inherit')u.dtype='magic';
      if(mode==='fullGauge')pal.gauge=100;
      if(mode==='few')pal.gauge=94;
      if(mode==='cleanse')pal.gauge=0;
      u.face=side;f.face=-side;u.busy=0;u.uc=u.gauge=100;u.mp=u.mmp=999;u.cd={};
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:42,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const from=[u.x,u.y];
      m.drain();v.skClock();check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.twinbore,actor=v.vu[u.id],w=v.vu[f.id],fx=v.skfx.filter(p=>p.a===a);
      const wear=o=>M.worn(v,v.vu[o.id],'splinter'),taps=[],gains=[],plates=[];
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&D.SKFX[id].own,'동작');
      check(a.times.map(t=>Math.round(t*1000)).join()===(big?'211,423,634,846,1057,1269,1480,1692,1903':'367,734,1101,1468'),'타격 시각');
      check(a.dx===dx&&a.dy===dy&&a.len===(mode==='edge'?16:80),'겨눈 줄 '+a.len);
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=0;j<data.length;j++)sum+=data[j]*(j%1987+1);
        return sum;
      }
      const art=(layer=-1)=>pixels(()=>fx.forEach(p=>{if(layer<0||layer===p.L)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const start=art();
      check(!art(0)&&!!start===(mode!=='off')&&!foes.some(wear),'충전 전');
      u.veil=true;check(!art(),'숨은 시전자');u.veil=false;
      for(let i=1;i<=82;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?36:28))u.dead=true;
        if(mode==='leave'&&i===16)m.moveTo(f,1,1);
        if(mode==='shift'&&i===16)m.moveTo(u,1,1);
        if(mode==='order'&&i===16)m.cutChannel(u);
        const dt=mode==='batch'&&i===1?2.1:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            check(Array.isArray(e.ids),'각 타격의 실제 표적');
            check(m.t>=a.times[taps.length]-1e-6&&m.t-a.times[taps.length]<dt+1e-6,'박자');
            taps.push({at:v.gclk,index:e.i,pulse:e.t==='ultPulse',hits:[],blocks:[]});
          }
          if(e.t==='hit'&&e.v>0&&e.type===u.dtype&&e.by===u.id)taps.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)taps.at(-1).blocks.push(e.id);
          if(e.t==='gauge'&&e.v>0&&e.by===u.id)gains.push({id:e.id,n:e.v});
          if(e.t==='buff'&&e.s==='def'&&e.p<0&&!(mode==='later'&&e.id===f.id))plates.push(e.id);
        }
        if(ev.some(e=>e.last)){
          if(mode==='later'){
            f.buffs.def={...f.buffs.def};ev.push({t:'buff',s:'def',id:f.id,p:f.buffs.def.p});
          }
          if(mode==='mixed'){
            const hit=ev.find(e=>e.t==='hit');
            c.readBeat(c,[{...ev[0],sk:'w_rak'},hit],0);
            check(!a.end,'다른 기술의 박자');
            ev.splice(1,0,{...hit,id:foes[1].id,series:c.qid+1});
            ev.splice(-1,0,{...hit},{t:'gauge',v:5,id:pal.id,by:f.id},{t:'hit',type:'reflect',v:7,id:f.id,by:u.id},
              {t:'atk',id:u.id},{t:'hit',type:'phys',v:7,id:f.id,by:u.id});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(v.calmN&&!a.end)check(art()===start,'움직임 줄이기');
        if(i===1&&start&&!a.cut&&!a.end)check((art()===start)===v.calmN&&!art(0),'충전과 동작 줄이기');
        if(a.cut)check(!art()&&!actor.cast&&!actor.skp&&!v.ultDim&&!v.scenes.length&&!a.end,'중단');
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&taps.every((t,j)=>{
          const b=a.taps[j];
          return b.at===t.at&&b.index===t.index&&b.pulse===t.pulse&&b.hits.join()===t.hits.join()&&
            b.blocks.join()===t.blocks.join();
        }),'실제 타격과 보호막');
        if(!a.end){check(!a.gifts.length&&!foes.some(wear),'끝 박자 전');continue;}
        check(a.end===a.taps.at(-1)&&a.end.at===v.gclk,'마지막 포격');
        check(!!art(0)===(mode!=='off'&&!v.calmN)&&!!art(1)===(mode!=='off'),'포신과 바닥');
        check(foes.every(o=>!!wear(o)===plates.includes(o.id))&&a.plates.join()===plates.join(),'방어 약화와 가슴판');
        check(JSON.stringify(a.gifts)===JSON.stringify(gains),'게이지');
        if(mode==='fullGauge')check(!gains.some(o=>o.id===pal.id),'가득 찬 게이지');
        if(mode==='few')check(gains.find(o=>o.id===pal.id).n===6,'남은 만큼');
        if(mode==='leave')check(taps[0].hits.length===5&&a.end.hits.length===4&&!wear(f),'포격 중 빠져나간 적');
        check(a.x===from[0]*16+8&&a.y===from[1]*16+8,'포격한 자리');
        if(mode==='cleanse'){
          check(gains.find(h=>h.id===pal.id).n===(big?30:20),'빈 게이지');
          delete f.buffs.def;check(!wear(f)&&wear(foes[1]),'한 명의 약화만 풀기');
        }
        if(mode==='empty')check(!plates.length&&taps.every(o=>!o.hits.length),'빈 줄');
        if(mode==='shield')check(taps.every(t=>!t.hits.length&&t.blocks.length===5)&&plates.length===5,'피해만 막음');
        if(mode==='full'||mode==='boss'){
          const b=f.buffs.def;
          check(b.p===Math.round((big?-25:-20)*(mode==='boss'?.5:1))&&b.t===(big?10:8),'방어와 시간');
          check(gains.length===2&&gains.every(o=>o.n===(big?25:20)),'받은 동료 둘');
          check(taps.every(t=>t.hits.length===5),'한 줄 다섯 명');
        }
        if(mode==='full'){
          const at=v.gclk,impact=art();v.gclk+=.16;
          const echo=art();check(echo!==impact,'반동');
          v.lowFx=v.lite=v.skillPreview=true;check(art()===echo,'기술 구경 자동 절약');
          v.lowFx=v.lite=v.skillPreview=false;v.gclk=at;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),open=tail(.26);
            check(open&&open!==tail(.68),'동료에게 돌아가는 전기');
            const receiver=v.vu[pal.id];receiver.x++;check(open!==tail(.26),'이동한 동료');receiver.x--;
            const shard=tail(.42);w.x+=.7;check(shard!==tail(.42),'이동 중인 적과 떨어진 조각');w.x-=.7;
            f.veil=true;check(shard!==tail(.42),'은신한 적의 조각');f.veil=false;
            u.veil=true;check(!tail(.26),'시전자 은신');u.veil=false;
          }
          u.dead=true;check(!art()&&wear(f),'시전자 사망 뒤 방어 약화');u.dead=false;
        }
      }
      const interrupt=mode==='shift'||mode==='order',cancel=interrupt||mode==='early'||mode==='late';
      const expected=interrupt?(big?3:2):mode==='early'?0:a.times.length-(mode==='late'?1:0);
      check(a.cut===cancel&&!!a.end!==cancel&&taps.length===expected,'중단과 타격 횟수');
      if(!cancel)check(taps.filter(t=>t.pulse).length===(big?6:2),'사이 타격 수');
      else check(!plates.length&&!gains.length&&!foes.some(wear),'중단 뒤 빈 장비');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'장면 끝');
      if(wear(f)){
        const trace=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
        w.hit=null;const idle=trace();check(idle,'갈라진 갑옷');
        if(['full','move','calm','lite'].includes(mode)){
          if(mode==='move'){
            f.gauge=100;f.busy=0;check(m.step(f,(f.y+1)*m.w+f.x),'이동');v.handle(m.drain());
            check(!w.t&&wear(f),'이동 중 유지');
          }
          w.t=.5;const left=trace(1),right=trace(2);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());check(w.lunge,'공격');w.lunge.t=.5;
          const thrust=trace();w.lunge=null;
          m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'다시 맞음');w.hit.t=.5;
          check(new Set([idle,left,right,thrust,trace()]).size===(v.calmN?1:5),'두 걸음과 공격, 피격');
        }
        f.veil=true;check(!trace(),'은신');f.veil=false;check(trace(),'돌아오기');
        if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')f.dead=true;
        else if(mode==='zero')f.buffs.def.p=0;
        else if(mode==='expire')f.buffs.def.t=0;
        else if(mode==='replace')f.buffs.def={...f.buffs.def};
        else delete f.buffs.def;
        check(!trace(),'약화 끝');
      }
      total++;
    }
    return [total,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='132,0,0,true','두 포구와 반동, 양쪽 전당, 방어와 게이지, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'shuri',[5,7,9,11,13,16,18,20,22,24,26,28,31,35],(mark,labels)=>{
    if(mark===20)L.assert(labels[0]==='5명 · 4타씩 · 5명 방어 약화'&&labels[1]==='5명 · 7타씩','기본만 약화');
    if(mark===26)L.assert(labels[0]==='5명 · 4타씩 · 5명 방어 약화'&&labels[1]==='5명 · 9타씩 · 5명 방어 약화','각성의 마지막 한 발');
  });
};
