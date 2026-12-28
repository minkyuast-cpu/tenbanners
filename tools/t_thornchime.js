// 세 번씩 두 묶음, 여섯 번씩 두 묶음. 발을 묶은 명단과 독을 받은 명단을 섞지 않는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('봄','sha'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','mirror','inherit','arena','live','auto','lite','calm','off','cancel','cut','batch','empty','swap','block',
      'boss','immune','strong','resist','mixed','later','slain','move','expire','replace','owner','clean','dead','veil','gone','reset','end','early','walk','retie','gap'];
    let count=0;
    for(const big of [false,true])for(const side of [-1,1])for(const mode of modes){
      const key=D.wiUlt('bellatrix',big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=mode==='arena'||mode==='live',v=views[+duel],off=mode==='off';
      const s=D.skillSample('sha',D.WI.bellatrix,id,false);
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
      if(mode==='inherit')u.dtype='phys';
      u.face=side;u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:16,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>!off;v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();check(m.cast(u,id,null,true),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.chime,fx=v.skfx.filter(p=>p.a===a),actor=v.vu[u.id];
      const targets=a.tiles.map(([x,y])=>m.occ[y*m.w+x]),f=targets[0],w=v.vu[f.id],other=foes.find(o=>!targets.includes(o));
      check(c.id===key&&a.big===big&&a.s===side&&D.SKFX[key].motion&&a.tiles.length===(duel?1:big?4:3),'시전 방향과 겨눈 칸');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=0;j<px.length;j++)sum+=px[j]*(j%1291+1);
        return sum;
      }
      const art=(k='')=>pixels(()=>fx.forEach(p=>{
        if(!k||k===p.k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
      }));
      function hasVenom(){
        art('thornChime');
        const px=g.getImageData(0,0,v.W,v.H).data;
        for(let i=0;i<px.length;i+=4)
          if(px[i]===216&&px[i+1]===255&&px[i+2]===96&&px[i+3]===255)return true;
        return false;
      }
      const gear=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
      const wear=o=>M.worn(v,v.vu[o.id],'toxin');
      const start=art();check(!!start!==off&&!gear()&&!a.beats.length&&!art('thornJaws'),'지팡이 들기');
      u.veil=true;check(!art(),'시전자 은신');u.veil=false;
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='block')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{poison:true}});
      if(mode==='strong')f.st.poison={p:80,t:20,by:'other'};
      if(mode==='resist')f.fx={stRes:.35};
      if(mode==='slain')f.hp=1;
      const taps=[],holds=[],poison=[],countdown=big?2:1.5,mid=big?23:5;
      check(a.times.length===(big?12:6)&&a.times.at(-1)===(big?2.164:.328),'두 동작 길이');
      for(let i=1;i<=76;i++){
        if(i===1&&mode==='cancel'||i===mid&&mode==='cut')u.dead=true;
        if(i===1&&mode==='early'||i===mid&&mode==='walk'){
          m.moveTo(u,3,2);actor.x=u.x;actor.y=u.y;
        }
        if(i===mid&&mode==='swap'){
          m.moveTo(f,1,1);m.moveTo(other,...a.tiles[0]);v.vu[other.id]=v.mkVu(other,true);
        }
        if(i===mid&&mode==='gap')targets.forEach((o,j)=>m.moveTo(o,j+1,1));
        const dt=mode==='batch'&&i===1?2.3:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            const time=a.times[taps.length];check(m.t>=time-.00001&&m.t-time<dt,'박자 시각');taps.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='magic')taps.at(-1).push(h.id);
          if(h.t==='wiHold'&&h.by===u.id){
            check(h.dur===countdown*(mode==='boss'?.5:1),'가시 시간과 우두머리 저항');
            if(mode!=='retie'||h.id!==f.id)holds.push(h.id);
          }
          if(h.t==='status'&&h.s==='poison'&&!(h.id===f.id&&['strong','later'].includes(mode)))poison.push(h.id);
        }
        if(mode==='retie'&&ev.some(e=>e.t==='wiHold')){
          f._wHoldT=m.t+4;ev.push({t:'wiHold',id:f.id,by:other.id,dur:4});
        }
        if(ev.some(e=>e.last)){
          if(mode==='later')ev.push({t:'status',s:'poison',id:f.id});
          if(mode==='mixed'){
            const hit=ev.find(e=>e.t==='hit');
            ev.splice(1,0,{...hit,series:c.qid+1},{...hit,id:other.id},{...hit,type:'poison'},{...hit,type:'reflect'});
            ev.splice(-1,0,{...hit},{t:'atk',id:u.id},{...hit,id:other.id});
          }
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&start&&!a.beats.length)check((art()===start)===v.calmN,'턱 벌리기와 동작 줄이기');
        if(!ev.length)continue;
        check(a.beats.length===taps.length&&a.beats.every((b,j)=>b.hits.map(h=>h.id).join()===taps[j].join()),'한 박자 안의 명중');
        check(a.pins.map(h=>h.id).join()===holds.join(),'가시의 주인');
        if(a.cut){
          check(!art('thornChime')&&!art('thornShade')&&!v.ultDim&&!actor.cast&&!actor.skp&&!v.scenes.length,'집중 중단');
          check(!!art('thornJaws')===!!holds.length&&!gear(),'이미 건 가시만 유지');
        }
        if(mode==='full'&&ev.some(h=>h.t==='wiHold')){
          check(!v.skfx.some(p=>p.k==='wi_bind'),'겹친 올가미 없음');
          const knot=art('thornJaws'),until=f._wHoldT;
          check(taps.length===(big?6:3)&&!gear(),'첫 묶음 뒤에만 구속');
          const first=art('thornChime');w.x+=.75;check(first!==art('thornChime'),'번개가 움직인 적을 따라감');w.x-=.75;
          check(knot&&until===m.t+countdown&&holds.length===(big?4:3),'모두 묶기');
          f._wHoldT+=1;check(art('thornJaws')!==knot,'다시 묶이면 이전 가시 거두기');
          f._wHoldT=until;f.veil=true;check(art('thornJaws')!==knot,'은신 중 숨기기');f.veil=false;
          const now=m.t;m.t=until;check(!art('thornJaws'),'가시 시간 끝');m.t=now;
        }
        if(!ev.some(e=>e.last)){
          check(!gear()&&!a.end,'독이 맺히기 전');
          if(mode==='full')check(!hasVenom(),'중독 전 번개 빛');
          continue;
        }
        check(a.end===a.beats.at(-1)&&!!art()!==off,'마지막 박자');
        check(a.venom.join()===poison.join()&&foes.every(o=>!!wear(o)===poison.includes(o.id)),'실제 중독만');
        if(mode==='swap')check(holds.includes(f.id)&&!wear(f)&&!holds.includes(other.id)&&wear(other),'뒤에 들어온 적은 독만');
        if(mode==='gap')check(holds.length&&!poison.length&&!a.end.hits.length,'묶인 뒤 빈 칸');
        if(mode==='block')check(!taps.flat().length&&a.end.guards.length===targets.length&&poison.length===holds.length,'피해만 막음');
        if(mode==='immune')check(!poison.length&&holds.length&&!hasVenom(),'독 면역');
        if(mode==='full'){
          check(hasVenom(),'실제 중독 때 번개 빛');
          check(a.beats.every(b=>b.hits.length===(big?4:3)),'모든 타격의 명중 대상 수');
          const at=v.gclk,hit=art();v.gclk+=.18;const spill=art();check(spill&&spill!==hit,'독이 튀는 순간');
          v.lowFx=v.lite=v.skillPreview=true;check(art()===spill,'구경 중 자동 절약');
          v.lowFx=v.lite=v.skillPreview=false;v.gclk=at;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),cut=tail(.35);
            check(cut&&tail(.72)!==cut,'송곳니 날리기');
            f.veil=true;check(tail(.35)!==cut,'은신한 적 제외');f.veil=false;
          }
          u.dead=true;check(!art('thornChime')&&gear()&&art('thornJaws'),'시전자가 쓰러져도 중독과 가시는 남는다');u.dead=false;
        }
      }
      const cut=['cancel','cut'].includes(mode)||big&&['walk','early'].includes(mode);
      const steps=big?12:6;
      check(a.cut===cut&&taps.length===(cut?['cut','walk'].includes(mode)?steps/2:0:steps),'이동과 집중 중단, 총 타격 수');
      if(!cut)check(a.beats.filter(b=>b.main).length===2,'두 차례');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'장면 끝');
      if(wear(f)){
        const factor=mode==='boss'?.5:mode==='resist'?.65:1,st=f.st.poison;
        check(Math.abs(st.t-(big?12:10)*factor)<1e-5&&st.p===(big?5:4),'독의 세기와 시간');
        w.t=1;w.lunge=w.hit=null;f.face=f.x>u.x?-1:1;
        if(mode==='move'){
          const n=[1,-1,m.w,-m.w].map(d=>f.y*m.w+f.x+d).find(j=>!m.occ[j]&&s.rows[Math.floor(j/m.w)][j%m.w]==='.');
          f.gauge=100;f.busy=0;check(m.step(f,n),'한 걸음');v.handle(m.drain());check(!w.t&&gear(),'걸어도 유지');
        }
        const idle=gear();check(idle,'독방울');
        if(['full','lite','calm'].includes(mode)){
          st.acc=1.8;const drop=gear();st.acc=0;
          w.t=.5;const left=gear(1),right=gear(2);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());check(w.lunge,'공격');w.lunge.t=.5;
          const attack=gear();w.lunge=null;
          m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'다시 맞음');w.hit.t=.5;
          check(new Set([idle,drop,left,right,attack,gear()]).size===(v.calmN?1:6),'독방울의 크기와 걸음, 공격, 피격');
        }
        if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')f.dead=true;
        else if(mode==='veil')f.veil=true;
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<243;j++){
            m.tick(.05);m.drain();check(!!wear(f)===!!f.st.poison,'중독 종료 '+j);
          }
        }
        else if(mode==='replace')f.st.poison={...st};
        else if(mode==='owner')st.by='other';
        else delete f.st.poison;
        check(!gear(),'독이 풀리면 거두기');
        if(mode==='veil'){f.veil=false;check(gear(),'은신 해제');}
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='144,0,0,true','지팡이, 가시와 중독, 양쪽 전당, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'bellatrix',[5,6,7,8,9,10,12,15,17,19,22,25,27,29,32,38],(m,labels)=>{
    if(m===8)L.assert(labels[0]==='3명 · 6타씩'&&labels[1]==='4명 명중','속공 여섯 타와 집중 첫 타');
    if(m===17)L.assert(labels[1]==='4명 · 6타씩','각성 첫 묶음');
    if(m===27)L.assert(labels[1]==='4명 · 12타씩','각성 열두 번');
  });
};
