// 화살은 칸을 겨눈다. 쏜 뒤에 오간 적, 한 프레임에 들어온 여러 타격, 두 상태의 수명을 따로 확인한다.
'use strict';
module.exports=async(page,L,hero)=>{
  const result=await page.evaluate(hero=>{
    // 각 무기가 한 차례에 몇 번씩 쏘는지와 몇 차례 쏘는지를 따로 센다.
    const patterns={khun:[[2,1],[5,1]],kate:[[4,2],[9,3]],fern:[[9,3],[24,4]]};
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('봄','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','mirror','inherit','arena','live','auto','lite','calm','off','cancel','cut','batch','empty','swap','block',
      'boss','immune','strong','resist','mixed','later','slain','move','expire','replace','owner','clean','dead','veil','gone','reset','end'];
    let count=0;
    for(const big of [false,true])for(const side of [-1,1])for(const mode of modes){
      const [strikes,rounds]=patterns[hero][+big],key=D.wiUlt(hero,big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=mode==='arena'||mode==='live',v=views[+duel],off=mode==='off';
      const s=D.skillSample('arc',D.WI[hero],id,false);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:27,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(d.A,4,4);m.moveTo(d.B,7,4);foes[0].hp=foes[0].mhp=1e6;
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{
          if(mode!=='mirror')o.side=o.side==='ally'?'enemy':'ally';
          o.x=m.w-1-o.x;m.place(o);
        });
      }
      if(mode==='inherit')u.dtype='magic';
      u.face=side;u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:16,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>!off;v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();check(m.cast(u,id,null,true),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.motionState,fx=v.skfx.filter(p=>p.a===a),actor=v.vu[u.id];
      const targets=a.tiles.map(([x,y])=>m.occ[y*m.w+x]),f=targets[0],w=v.vu[f.id],other=foes.find(o=>!targets.includes(o));
      check(c.id===key&&a.big===big&&a.s===side&&D.SKFX[key].motion&&a.tiles.length===(duel?1:4),'시전 방향과 겨눈 칸');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=0;j<px.length;j++)sum+=px[j]*(j%1291+1);
        return sum;
      }
      const art=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const wear=(o,slot)=>!!M.worn(v,v.vu[o.id],slot),gear=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
      const start=art();check(!!start!==off&&!gear()&&!a.taps.length,'시전 직후');
      u.veil=true;check(!art(),'시전자 은신');u.veil=false;
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='block')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true,mark:true}});
      if(mode==='strong')for(const k of ['slow','mark'])f.st[k]={p:80,t:20,by:'other'};
      if(mode==='resist')f.fx={stRes:.35};
      if(mode==='slain')f.hp=1;
      const taps=[],slow=[],mark=[],push=[];
      for(let i=1;i<=59;i++){
        if(i===(a.times[0]<=.05?1:2)&&mode==='cancel'||i===7&&mode==='cut')u.dead=true;
        if(i===7&&mode==='swap'){m.moveTo(f,1,1);m.moveTo(other,...a.tiles[0]);v.vu[other.id]=v.mkVu(other,true);}
        const dt=i===1&&mode==='batch'?Math.max(1.14,a.times.at(-1)+.08):.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            const time=a.times[taps.length];check(m.t>=time-.00001&&m.t-time<dt,'박자 시각');taps.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type===u.dtype)taps.at(-1).push(h.id);
          if(h.t==='status'&&!(h.id===f.id&&['strong','later'].includes(mode)))(h.s==='slow'?slow:mark).push(h.id);
          if(h.t==='knock'){
            const z=v.vu[h.id],x=16*(h.x-z.tx),y=16*(h.y-z.ty);
            if(x||y)push.push([h.id,x,y]);
          }
        }
        if(ev.some(e=>e.last)){
          if(mode==='later')ev.push({t:'status',s:'slow',id:f.id},{t:'status',s:'mark',id:f.id});
          if(mode==='mixed'){
            const hit=ev.find(e=>e.t==='hit');
            ev.splice(1,0,{...hit,series:c.qid+1},{...hit,id:other.id},{...hit,by:f.id},{...hit,type:'reflect'});
            ev.splice(-1,0,{...hit},{t:'atk',id:u.id},{...hit,id:other.id});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&start&&!a.taps.length)check((art()===start)===v.calmN,'준비와 동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&a.taps.every((b,j)=>b.hits.map(h=>h.id).join()===taps[j].join()),'사이 타격과 명중');
        if(a.cut)check(!art()&&!v.ultDim&&!actor.cast&&!actor.skp&&!v.scenes.length,'시전 중단');
        if(!ev.some(e=>e.last)){check(!gear()&&!a.end,'마지막 박자 전');continue;}
        check(a.end===a.taps.at(-1)&&!!art()===(!off&&mode!=='empty'),'마지막 박자');
        check(a.marks.map(h=>h.id).join()===mark.join(),'표식만 남기기');
        check(foes.every(o=>wear(o,'snare')===slow.includes(o.id)&&wear(o,'seam')===mark.includes(o.id)),'두 상태 따로');
        check(JSON.stringify(a.end.push.map(h=>[h.id,h.dx,h.dy]))===JSON.stringify(push),'밀린 거리');
        if(mode==='swap')check(!wear(f,'snare')&&wear(other,'snare')&&a.tags[other.id]===0,'도중에 들어선 적');
        if(mode==='boss')check(!push.length,'보스는 밀리지 않는다');
        if(mode==='block')check(!taps.flat().length&&a.end.blocks.length===4&&slow.length===4,'피해만 막음');
        if(mode==='immune')check(!slow.length&&!mark.length,'면역');
        if(mode==='full'){
          check(slow.length===4&&mark.length===(big?4:0)&&new Set(Object.values(a.tags)).size===4,'겨눈 네 칸');
          const at=v.gclk,hit=art();v.gclk+=.18;const flare=art();
          check(flare&&flare!==hit,'마지막 타격과 여운');
          if(hero==='fern'){
            v.lite=true;const reduced=art();v.lite=false;
            check(reduced&&reduced!==flare,'간소화에서도 고리 유지');
          }
          v.lowFx=v.lite=v.skillPreview=true;check(art()===flare,'구경 중 자동 절약');
          v.lowFx=v.lite=v.skillPreview=false;v.gclk=at;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),mid=tail(.42);
            check(mid&&tail(.72)!==mid,'뒤풀이');
            f.veil=true;check(tail(.42)!==mid,'은신한 적 제외');f.veil=false;
          }
          u.dead=true;check(!art()&&gear(),'시전자가 쓰러져도 둔화는 유지');u.dead=false;
        }
      }
      const cut=['cancel','cut'].includes(mode);
      check(a.cut===cut&&taps.length===(cut?mode==='cut'?a.times.filter(t=>t<=.3).length:0:strikes),'총 타격 수');
      if(!cut)check(a.taps.filter(b=>b.main).length===rounds,'발사 횟수');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'장면 끝');
      if(wear(f,'snare')){
        const factor=mode==='boss'?.5:mode==='resist'?.65:1;
        check(Math.abs(f.st.slow.t-(big?8:6)*factor)<1e-5&&f.st.slow.p===0,'둔화의 시간');
        if(big)check(Math.abs(f.st.mark.t-8*factor)<1e-5&&f.st.mark.p===20,'표식의 시간과 세기');
        w.t=1;w.lunge=w.hit=null;f.face=f.x>u.x?-1:1;
        if(mode==='move'){
          const n=[1,-1,m.w,-m.w].map(d=>f.y*m.w+f.x+d).find(j=>!m.occ[j]&&s.rows[Math.floor(j/m.w)][j%m.w]==='.');
          f.gauge=100;f.busy=0;check(m.step(f,n),'한 걸음');v.handle(m.drain());check(!w.t&&gear(),'걸어도 유지');
        }
        const idle=gear();check(idle,'남은 장식');
        if(['full','lite','calm'].includes(mode)){
          w.t=.5;const left=gear(1),right=gear(2);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());check(w.lunge,'공격');w.lunge.t=.5;
          const attack=gear();w.lunge=null;
          m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'다시 맞음');w.hit.t=.5;
          check(new Set([idle,left,right,attack,gear()]).size===(v.calmN?1:5),'걸음과 공격, 피격');
        }
        if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')f.dead=true;
        else if(mode==='veil')f.veil=true;
        else{
          const first=big&&side<0?'mark':'slow',last=first==='mark'?'slow':'mark';
          for(const key of big?[first,last]:[first]){
            if(mode==='expire')f.st[key].t=0;
            else if(mode==='replace')f.st[key]={...f.st[key]};
            else if(mode==='owner')f.st[key].by='other';
            else delete f.st[key];
            if(big&&key===first)check(gear()&&gear()!==idle&&!wear(f,key==='mark'?'seam':'snare'),'한쪽만 풀기');
          }
        }
        check(!gear(),'장식 거두기');
        if(mode==='veil'){f.veil=false;check(gear(),'은신 해제');}
      }
      count++;
    }
    return [count,D.skfx.stat.err,JSON.stringify(save)===before];
  },hero);
  L.assert(result.join()==='128,0,true',hero+' 네 칸, 표식과 둔화, 양쪽 전당, 저장 '+result);
};
