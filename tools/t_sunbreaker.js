// 불길은 실제 연타와 함께 앞으로 뻗고 끝까지 불길에 남은 적에게만 불씨를 남긴다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=D.G.save=D.newSave('한울','mag'),before=JSON.stringify(save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','auto','lite','calm','off','cancel','interrupt','batch','move','miss','vertical','stop','shield','kill',
      'boss','immune','resist','strong','same','owner','expire','dead','hide','switch','zero','gone','clean','win','reset'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('endeavor',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel];
      let m,u,f,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'endeavor',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,hpk:6,live:inherit});
        m=d.sim;u=side<0?d.B:d.A;f=side<0?d.A:d.B;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
      }else{
        const s=D.skillSample('mag',D.WI.endeavor,key,true);
        m=s.sim;u=m.byId[m.heroId];f=m.live('enemy')[0];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      u.face=side;u.gauge=u.uc=100;u.busy=0;u.cd={};u.mp=u.mmp=999;
      if(inherit)u.skills=[key];
      f.face=-side;f.gauge=100;f.hp=f.mhp=1e6;
      if(mode==='kill')f.hp=1;
      if(mode==='shield')f.buffs.shd={p:1e6,mx:1e6,t:40};
      if(mode==='immune')f.fx={immune:{burn:true}};
      if(mode==='boss')f.role='boss';
      if(mode==='resist')f.fx={stRes:.35};
      if(mode==='strong')f.st.burn={p:40,t:22,by:'other'};
      const vertical=mode==='vertical';
      if(vertical)m.moveTo(f,u.x,u.y+side);
      const start=[f.x,f.y];
      if(mode==='miss')m.moveTo(f,1,1);
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.calmN=mode==='calm';v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(m.cast(u,key,vertical?{x:u.x,y:u.y+side}:{x:u.x+side,y:u.y},!inherit),'시전');
      const actor=v.vu[u.id],w=v.vu[f.id],wear=()=>M.worn(v,w,'cinder');
      function paint(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<px.length;j+=4)sum+=px[j]*(j%1597+1);
        return sum;
      }
      const art=a=>paint(()=>v.skfx.forEach(p=>{if(p.a===a)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const trace=(step=0,pose='')=>paint(()=>M.drawTraces(g,w,v,92,76,'',pose,step,3));
      const cancelled=mode==='cancel'||mode==='interrupt'||mode==='stop';
      let seen=0,hits=0,loss=0,shield=0;
      for(let i=0;i<=78;i++){
        if(i===1&&mode==='cancel'||i===11&&mode==='interrupt')u.dead=true;
        if(i===11){
          if(mode==='stop')m.moveTo(u,1,1);
          if(mode==='move'||mode==='miss')m.moveTo(f,...(mode==='move'?[1,1]:start));
        }
        const dt=i===0?(mode==='batch'?2.5:0):.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();const ev=m.drain();
        if(mode==='same'&&ev.some(h=>h.id===f.id&&h.t==='status'&&h.s==='burn'))ev.push({t:'status',s:'burn',id:f.id});
        v.handle(ev);v.skFrame(dt);
        const c=v.skLast[u.id],a=c.jet;
        check(c.id===id&&a.big===big&&Math.abs(a.span-(big?2.425:1.816))<1e-5&&D.SKFX[id].motion,'전용 동작과 박자 '+a.span);
        if(!i&&mode!=='batch'){
          if(vertical)check(Math.abs(a.r-side*Math.PI/2)<1e-5&&a.sy>0&&a.sy<v.H,'세로 방향');
          check(!!art(a)===(mode!=='off')&&!wear(),'등 뒤 불길');
          u.veil=true;check(!art(a),'시전자 은신');u.veil=false;
        }
        for(const e of ev){
          if(e.t==='hit'&&e.type==='magic'&&e.by===u.id&&e.v>0)hits++;
          if(e.t==='shd'&&e.id===f.id&&e.v>0)shield++;
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
          if(e.t==='ultPulse'||e.t==='beat'){
            const b=a.taps[seen++];
            check(e.qid===c.qid&&b.hits.every(h=>e.ids.includes(h.id)),'타격 명단');
            if(mode!=='batch')check(Math.abs(m.t-a.plan[seen-1])<.051,'닿은 순간');
            const caught=mode==='miss'?i>=11:mode==='move'?i<11:mode!=='kill'||seen===1;
            check(e.ids.includes(f.id)===caught,'불길에 들어오고 나가기 '+i);
          }
        }
        check(seen===a.taps.length&&hits===a.taps.reduce((n,b)=>n+b.hits.length,0),'실제 명중 수');
        check(!wear()||a.end,'마지막에만 화상');
        if(i===6){
          if(vertical)check(art(a),'세로 방향 첫 타');

          const first=art(a),now=v.gclk;v.gclk+=.32;
          if(mode==='full'||mode==='calm')check(first&&(art(a)===first)===v.calmN,'불길과 동작 줄이기');
          v.gclk=now;
        }
        if(a.end&&Math.abs(m.t-a.span-.25)<.03&&['vertical','full','lite','auto'].includes(mode))check(art(a),'홍염');
        if(a.cut)check(!actor.cast&&!actor.skp&&!v.ultDim&&!v.scenes.length&&!art(a),'불 거두기');
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx,'그림 예산');
      }
      const c=v.skLast[u.id],a=c.jet;
      check(a.cut===cancelled&&seen===(mode==='cancel'?0:cancelled?(big?3:2):big?15:8),'판정 횟수 '+seen);
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!art(a),'마무리');
      if(!cancelled)check(a.end===a.last&&a.end.loss===loss&&(loss>0)===big,'행동력 감소');
      if(mode==='shield')check(shield===seen&&a.taps.every(b=>b.blocked&&!b.hits.some(h=>h.id===f.id)),'막은 타격');
      const burned=!cancelled&&!['same','strong','immune','move','kill'].includes(mode);
      check(burned===!!wear()&&burned===a.burns.includes(f.id),'실제 화상');
      if(mode==='full')check(a.burns.length===5&&a.burns.every(id=>M.worn(v,v.vu[id],'cinder')),'전원 화상');
      if(burned){
        const state=f.st.burn;
        check(state&&state.p===(big?4:3)&&state.t===(big?12:10)*(mode==='boss'?.5:mode==='resist'?.65:1),'화상 시간 '+JSON.stringify(state));
        if(['full','duel','live','auto','lite','calm'].includes(mode)){
          const sig=[trace(),trace(1),trace(2)];
          f.busy=0;f.gauge=100;m.attack(f,u);v.handle(m.drain());
          check(w.lunge,'공격');w.lunge.t=.5;sig.push(trace(0,'atk'));
          w.lunge=null;m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());w.hit.t=.5;sig.push(trace(0,'hit'));
          check(sig.every(Boolean)&&new Set(sig).size===(v.calmN?1:5),'걸음과 평타, 피격');
        }
        if(mode==='owner')state.by='other';
        else if(mode==='switch')f.st.burn={...state};
        else if(mode==='zero')state.t=0;
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')f.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='win')m.result='win';
        else if(mode==='hide'){f.veil=true;check(!trace(),'은신');f.veil=false;check(trace(),'다시 나타남');delete f.st.burn;}
        else if(mode==='expire'){
          m.units.forEach(o=>{o.busy=1e6;});
          for(let j=0;j<250;j++){m.tick(.05);m.drain();check(!!wear()===!!f.st.burn,'같이 만료');}
        }else delete f.st.burn;
        check(!trace()&&!w.cinder,'불씨 소멸');
      }
      count++;
    }
    return [count,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='128,0,0,true','불길과 흰 해의 박자, 화상, 계승, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'endeavor',[5,10,17,22,25,28,30,32,35,39],(t,labels)=>{
    if(t===35)L.assert(labels.join()==='5명 · 8타씩 · 1칸 밀침,5명 · 15타씩 · 1칸 밀침','타격과 밀침 '+labels);
  });
};
