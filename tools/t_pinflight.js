// 기본은 겨눈 칸에, 각성은 처음 맞은 적에게 이어지는 줄. 표식, 이동, 실제로 찬 게이지를 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    if(!D.G.save)D.G.save=D.newSave('봄','fly');
    const before=JSON.stringify(D.G.save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','mirror','inherit','arena','live','auto','lite','calm','off','cancel','cut','batch','empty','swap','block',
      'boss','immune','strong','resist','mixed','later','slain','move','expire','replace','owner','clean','dead','veil','gone','reset','end','gauge','far','partial','quiet'];
    let count=0;
    for(const big of [false,true])for(const side of [-1,1])for(const mode of modes){
      const key=D.wiUlt('hange',big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=mode==='arena'||mode==='live',v=views[+duel],off=mode==='off';
      const s=D.skillSample('fly',D.WI.hange,id,false);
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
      const c=v.skLast[u.id],a=c.pinflight,fx=v.skfx.filter(p=>p.a===a),actor=v.vu[u.id];
      const targets=a.tiles.map(([x,y])=>m.occ[y*m.w+x]),f=targets[0],w=v.vu[f.id],other=foes.find(o=>!targets.includes(o));
      const friends=m.units.filter(o=>o.side===u.side&&o!==u);
      check(c.id===key&&a.big===big&&a.s===side&&D.SKFX[key].motion&&a.tiles.length===(duel?1:4),'처음 겨눈 적');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<px.length;j+=4)sum+=px[j]*(j%1291+1);
        return sum;
      }
      const art=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const mark=o=>M.worn(v,v.vu[o.id],'seam'),gear=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
      const start=art();check(!!start!==off&&!gear()&&!a.taps.length,'시전 직후');
      u.veil=true;check(!art(),'시전자 은신');u.veil=false;
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='block')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
      if(mode==='strong')f.st.mark={p:80,t:20,by:'other'};
      if(mode==='resist')f.fx={stRes:.35};
      if(mode==='slain')f.hp=1;
      if(mode==='gauge')friends.forEach(o=>o.gauge=6);
      if(mode==='partial')friends.forEach((o,i)=>o.gauge=i?100:96);
      if(mode==='far')friends.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='quiet')m.pass=()=>false;
      const taps=[],marks=[],gifts=[],ticks=[];let jump=null;
      for(let i=1;i<=82;i++){
        if(i===1&&mode==='cancel'||i===11&&mode==='cut')u.dead=true;
        if(i===7&&mode==='swap'){
          m.moveTo(f,1,1);m.moveTo(other,...a.tiles[0]);v.vu[other.id]=v.mkVu(other,true);w.x=w.y=1;
        }
        const dt=i===1&&mode==='batch'?2.18:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            const time=a.times[taps.length];check(m.t>=time-.00001&&m.t-time<dt,'박자 시각');
            taps.push({at:m.t,main:h.t==='beat',hits:[],blocks:[]});ticks.push(i);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type===u.dtype)taps.at(-1).hits.push(h.id);
          if(h.t==='shd'&&h.v>0)taps.at(-1).blocks.push(h.id);
          if(h.t==='status'&&h.s==='mark'&&!(h.id===f.id&&['strong','later'].includes(mode)))marks.push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v>0)gifts.push({id:h.id,n:h.v});
          if(h.t==='blink'&&h.id===u.id)jump={x:h.x*16+8,y:h.y*16+3};
        }
        if(ev.some(e=>e.last)){
          if(mode==='later')ev.push({t:'status',s:'mark',id:f.id});
          if(mode==='mixed'){
            const hit=ev.find(e=>e.t==='hit');
            ev.splice(1,0,{...hit,series:c.qid+1},{...hit,id:other.id},{...hit,by:f.id},{...hit,type:'reflect'});
            ev.splice(-1,0,{...hit},{t:'atk',id:u.id},{...hit,id:other.id});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(!ev.length)continue;
        check(a.taps.length===taps.length,'사이 타격 수');
        if(a.cut){
          check(!art()&&!v.ultDim&&!actor.cast&&!actor.skp&&!v.scenes.length,'시전 중단');
          continue;
        }
        if(!a.end){
          check(!gear()&&!a.gifts.length&&!a.marks.length&&!a.jump,'마지막 박자 전');
          if(mode==='calm')check(art()===start,'동작 줄이기');
          if(mode==='full'||mode==='lite'){
            const z=art();w.x+=1;check(z&&z!==art(),'이동 중인 적을 따라가는 줄');w.x--;
            f.veil=true;check(z!==art(),'숨은 적');f.veil=false;
          }
          continue;
        }
        check(a.end===a.taps.at(-1)&&a.end.at===m.t&&a.marks.join()===marks.join(),'표식을 단 대상');
        check(foes.every(o=>!!mark(o)===marks.includes(o.id)),'남은 표식');
        check(JSON.stringify(a.gifts)===JSON.stringify(gifts),'실제 게이지 증가량');
        check(JSON.stringify(a.jump||null)===JSON.stringify(jump),'실제 이동 위치');
        if(mode==='full'){
          check(a.end.hits.length===4&&marks.length===4&&a.count===4&&!!jump===big,'네 적과 이동');
          check(gifts.length===2&&gifts.every(z=>z.n===(big?25:20)),'동료 둘에게 채우기');
          const at=v.gclk,hit=art();v.gclk+=.32;const flare=art();
          check(hit&&flare&&flare!==hit,'폭발');
          const pal=v.vu[gifts[0].id];pal.x++;check(flare!==art(),'동료의 새 위치');pal.x--;
          v.lowFx=v.lite=v.skillPreview=true;check(art()===flare,'구경 중 자동 절약');
          v.lowFx=v.lite=v.skillPreview=false;v.gclk=at;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),mid=tail(.42);
            check(mid&&tail(.72)!==mid,'안전핀 회수');
            f.veil=true;check(tail(.42)!==mid,'은신한 적 제외');f.veil=false;
          }
          u.dead=true;check(!art()&&gear(),'시전자가 쓰러져도 표식은 유지');u.dead=false;
        }
        if(mode==='swap')check(!!mark(f)===big&&!!mark(other)!==big,'도중에 들어선 적');
        if(mode==='block')check(a.taps.every(b=>!b.hits.length&&b.blocks.length===4)&&marks.length===4,'피해만 막음');
        if(mode==='immune')check(!marks.length,'면역');
        if(mode==='empty')check(!marks.length&&!a.count,'빈 칸');
        if(mode==='gauge')check(gifts.length===2&&gifts.every(z=>z.n===(big?30:20)),'게이지 전체');
        if(mode==='partial')check(gifts.length===1&&gifts[0].n===4,'모자란 만큼만 채움');
        if(mode==='far')check(!gifts.length,'세 칸 밖');
        if(mode==='quiet')check(!a.jump,'빈 자리가 없을 때');
      }
      const cut=mode==='cancel'||mode==='cut';
      check(a.cut===cut&&taps.length===(cut?mode==='cut'?a.times.filter(t=>t<=.5).length:0:big?12:8),'총 타격 수');
      check(JSON.stringify(a.taps.map(b=>({...b,hits:b.hits.map(h=>h.id)})))===JSON.stringify(taps),'각 박자의 피해와 흡수');
      if(mode==='full')check(ticks.join()===(big?'1,7,8,16,18,18,24,26,33,35,35,42':'3,6,8,11,13,16,18,21'),'박자 간격');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!art(),'장면 끝');
      if(mark(f)){
        const factor=mode==='boss'?.5:mode==='resist'?.65:1;
        check(Math.abs(f.st.mark.t-(big?12:10)*factor)<1e-5&&f.st.mark.p===(big?30:25),'표식의 시간과 세기');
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
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e5);
          for(let j=0;j<245;j++){m.tick(.05);m.drain();check(!!mark(f)===!!f.st.mark,'자연 만료');}
        }
        else if(mode==='replace')f.st.mark={...f.st.mark};
        else if(mode==='owner')f.st.mark.by='other';
        else delete f.st.mark;
        check(!gear(),'장식 거두기');
        if(mode==='veil'){f.veil=false;check(gear(),'은신 해제');}
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,JSON.stringify(D.G.save)===before];
  });
  L.assert(result.join()==='144,0,0,true','갈고리 줄, 표식, 이동, 게이지, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'hange',[5,7,9,11,14,15,17,19,22,24,25,26,28,31,34,37],(m,labels)=>{
    if(m===37)L.assert(labels[0]==='4명 · 8타씩 · 4명 표식'&&labels[1]==='4명 · 12타씩 · 4명 표식','여덟 타와 열두 타');
  });
};
