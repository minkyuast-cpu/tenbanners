// 창끝, 실제로 멎은 칸, 적이 밀린 칸은 서로 다르다. 전법과 직선을 같은 전투 사건으로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('봄','cav'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','mirror','straight','vertical','edge','blocked','inherit','arena','live','batch','cancel','auto','lite','calm','off',
      'empty','leave','shield','boss','immune','strong','resist','later','mixed','slain','move','replace','expire','dead','gone','end','reset'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('rak',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['arena','live'].includes(mode),v=views[+duel],s=D.skillSample('cav',D.WI.rak,key,mode!=='straight');
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:27,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);foes[0].hp=foes[0].mhp=1e6;
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{
          if(mode!=='mirror')o.side=o.side==='ally'?'enemy':'ally';
          o.x=m.w-1-o.x;m.place(o);
        });
      }
      const f=foes[0],dx=mode==='vertical'?0:side,dy=dx?0:side,status=big?'slow':'mark',slot=big?'snare':'seam';
      if(dy){
        foes.forEach(o=>m.unplace(o));m.moveTo(u,5,side===1?1:7);
        foes.forEach((o,j)=>{o.x=u.x+(j===1?-1:j===2?1:0);o.y=u.y+side*(j===0?1:j===3?3:2);m.place(o);});
      }
      if(mode==='edge'||mode==='blocked'){
        foes.forEach((o,j)=>m.moveTo(o,j+1,1));
        m.moveTo(u,side>0?m.w-2:1,4);m.moveTo(f,u.x+side,4);
        if(mode==='blocked')f.role='boss';
      }
      if(mode==='empty')foes.forEach((o,j)=>m.moveTo(o,j+1,1));
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{[status]:true}});
      if(mode==='strong')f.st[status]={p:80,t:20,by:'other'};
      if(mode==='resist')f.fx={stRes:.35};
      if(mode==='slain')f.hp=1;
      if(mode==='inherit')u.dtype='magic';
      u.face=side;u.busy=0;u.uc=u.gauge=100;u.mp=u.mmp=999;u.cd={};
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:16,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');
      const ev=m.drain(),line=ev.find(e=>e.t==='skill').tiles;v.handle(ev);
      const c=v.skLast[u.id],a=c.borepoint,fx=v.skfx.filter(p=>p.a===a),actor=v.vu[u.id],w=v.vu[f.id];
      const wear=o=>M.worn(v,v.vu[o.id],slot),hits=[],blocks=[],signs=[],push=[];
      check(c.id===id&&a.big===big&&a.status===status&&a.wait===(big?.78:.28)&&D.SKFX[id].motion,'한 방');
      check(a.dx===dx&&a.dy===dy&&a.len/16+a.wings.length===line.length,'직선과 전법');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=0;j<data.length;j++)sum+=data[j]*(j%1987+1);
        return sum;
      }
      const art=(layer=-1)=>pixels(()=>fx.forEach(p=>{if(layer<0||layer===p.L)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const start=art();check(!!start===(mode!=='off')&&!a.shot&&!foes.some(wear),'창 들기');
      u.veil=true;check(!art(),'숨은 시전자');u.veil=false;
      let landed,split,beats=0;
      for(let i=1;i<=49;i++){
        if(i===2&&mode==='cancel')u.dead=true;
        if(i===2&&mode==='leave')m.moveTo(f,1,1);
        const dt=mode==='batch'&&i===1?.95:.05;
        m.t+=dt;m.seqTick(dt);
        const list=m.drain();
        for(const e of list){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){beats++;check(e.last&&m.t>=a.wait&&m.t-a.wait<dt,'한 번만');}
          if(e.t==='hit'&&e.by===u.id&&e.type===u.dtype&&e.v>0)hits.push(e.id);
          if(e.t==='shd'&&e.v>0)blocks.push(e.id);
          if(e.t==='status'&&e.s===status&&!(e.id===f.id&&(mode==='later'||mode==='strong')))signs.push(e.id);
          if(e.t==='leap'&&e.dash&&e.id===u.id)landed=[e.x,e.y];
          if(e.t==='ride'&&e.kind==='split'&&e.id===u.id)split=e.to;
          if(e.t==='knock'){
            const z=v.vu[e.id],x=16*(e.x-z.tx),y=16*(e.y-z.ty);
            if(x||y)push.push([e.id,x,y]);
          }
        }
        if(list.some(e=>e.last)){
          if(mode==='later'){
            f.st[status]={...f.st[status]};list.push({t:'status',s:status,id:f.id});
          }
          if(mode==='mixed'){
            const hit=list.find(e=>e.t==='hit');
            c.readBeat(c,[{...list[0],sk:'w_stark'},hit],0);
            check(!a.shot,'다른 기술의 박자');
            list.splice(1,0,{...hit,id:foes[3].id,series:c.qid+1});
            list.splice(-1,0,{...hit},{t:'hit',by:f.id,id:u.id,v:7,type:'phys'},
              {t:'hit',by:u.id,id:f.id,v:7,type:'reflect'},{t:'atk',id:u.id},{t:'hit',by:u.id,id:f.id,v:7,type:'phys'});
          }
        }
        v.time=m.t;v.skClock();v.handle(list);v.skFrame(dt);
        if(i===1&&start&&!a.shot)check((art()===start)===v.calmN,'들기와 동작 줄이기');
        if(!beats)check(!a.shot&&!foes.some(wear),'박자 전');
        if(a.cut)check(!art()&&!v.ultDim&&!actor.cast&&!actor.skp&&!v.scenes.length,'중단');
        if(!list.some(e=>e.last))continue;
        const b=a.shot;
        check(b.at===v.gclk&&b.hits.map(z=>z.id).join()===hits.join()&&b.blocks.map(z=>z.id).join()===blocks.join(),'닿은 적');
        check(b.signs.join()===signs.join()&&foes.every(o=>!!wear(o)===signs.includes(o.id)),'표식과 둔화');
        check(String(b.land)===String(landed)&&String(b.split)===String(split),'실제 도착 칸');
        check(JSON.stringify(b.push.map(z=>[z.id,z.dx,z.dy]))===JSON.stringify(push),'실제 밀림');
        check(!!art(0)===(mode!=='off')&&!!art(1)===(mode!=='off'),'창끝과 바람');
        if(['full','mirror','vertical'].includes(mode)){
          const tactic=side===1||mode==='mirror';
          check(!!split===tactic&&a.wings.length===(tactic?2:0)&&a.len===(tactic?48:96),'갈라진 길');
          check(hits.length===(tactic?4:2),'전법과 직선의 명중');
          if(tactic){
            check(push.length===4&&push.every(([,x,y])=>!(x*dx+y*dy)),'양옆으로 밀기');
            // 세로 전법에서는 왼쪽 뒤 칸에 동료가 버틴다. 그 앞의 적만 한 칸에서 멎는다.
            const distances=push.map(([,x,y])=>Math.abs(x)+Math.abs(y)).sort();
            check(distances.join()===(!big?'16,16,16,16':dy?'16,32,32,32':'32,32,32,32'),'실제 밀린 거리 '+distances);
          }
        }
        if(mode==='straight')check(!split&&a.len===96&&hits.length===5&&push.length===1&&Math.abs(push[0][1])===16,'직선 끝에서 멈춤');
        if(mode==='edge'||mode==='blocked')check(a.len===16&&!landed&&!push.length,'지도 가장자리');
        if(mode==='boss')check(!push.length,'보스');
        if(mode==='shield')check(!hits.length&&blocks.length&&signs.length,'피해만 막음');
        if(mode==='immune')check(!signs.length,'면역');
        if(mode==='empty')check(!hits.length&&!signs.length,'빈 땅');
        if(mode==='leave')check(!hits.includes(f.id)&&!wear(f),'범위 밖');
        if(mode==='full'){
          const at=v.gclk,impact=art();v.gclk+=.22;
          const wake=art();check(wake&&wake!==impact,'남은 바람');
          v.lowFx=v.lite=v.skillPreview=true;check(art()===wake,'구경 중 자동 절약');
          v.lowFx=v.lite=v.skillPreview=false;v.gclk=at;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),open=tail(.21);
            check(open&&tail(.72)!==open,'옥 조각');
            f.veil=true;check(tail(.21)!==open,'숨은 적 제외');f.veil=false;
          }
          u.dead=true;check(!art()&&wear(f),'시전자 사망 뒤에도 표식 유지');u.dead=false;
        }
      }
      check(beats===(mode==='cancel'?0:1)&&a.cut===(mode==='cancel'),'횟수');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'장면 끝');
      if(wear(f)){
        const p=f.st[status],expected=(big?6:8)*(f.role==='boss'?.5:1)*(mode==='resist'?.65:1);
        check(Math.abs(p.t-expected)<1e-5&&p.p===(big?0:20),'실제 시간과 세기');
        const gear=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
        w.hit=null;w.t=1;f.face=f.x>u.x?-1:1;
        if(mode==='move'){
          f.gauge=100;f.busy=0;check(m.step(f,f.y*m.w+f.x-side),'한 걸음');
          v.handle(m.drain());check(!w.t&&wear(f),'이동해도 유지');
        }
        const idle=gear();check(idle,'붙은 조각');
        if(['full','lite','calm'].includes(mode)){
          w.t=.5;const left=gear(1),right=gear(2);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());check(w.lunge,'공격');w.lunge.t=.5;
          const thrust=gear();w.lunge=null;
          m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'다시 맞음');w.hit.t=.5;
          check(new Set([idle,left,right,thrust,gear()]).size===(v.calmN?1:5),'걸음과 공격, 피격');
        }
        f.veil=true;check(!gear(),'은신');f.veil=false;check(gear(),'복귀');
        if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')f.dead=true;
        else if(mode==='expire')p.t=0;
        else if(mode==='replace')f.st[status]={...p};
        else delete f.st[status];
        check(!gear(),'상태 끝');
      }
      count++;
    }
    return [count,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='128,0,true','창끝, 전법, 표식과 둔화, 양쪽 전당, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'rak',[5,6,7,8,9,10,11,12,13,14,16,20],(mark,labels)=>{
    if(mark===9)L.assert(labels[0].includes('4명 명중')&&!labels[1].includes('명중'),'기본 창 먼저');
    if(mark===14)L.assert(labels[0]==='4명 명중 · 4명 1칸 밀침'&&labels[1]==='4명 명중 · 4명 2칸 밀침','전법의 밀기');
  });
};
