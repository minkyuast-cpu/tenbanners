// 게이지가 바닥난 적과 둔화 면역인 적, 완쾌한 아군과 가호를 받은 아군을 나눠 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('이슬','mon'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','low','lite','calm','off','cut','late','healthy',
      'move','reach','empty','boss','immune','strong','cancelled','replace','expire','reset','win','dead'];
    let count=0;
    for(const big of [false,true])for(const face of [-1,1])for(const mode of modes){
      const key=D.wiUlt('huatuo',big),inherit=['inherit','live'].includes(mode),id=inherit?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,face,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,f,pal,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:key,wiShow:'huatuo',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:47,hall:true,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=pal=face>0?d.A:d.B;f=face>0?d.B:d.A;
        m.moveTo(f,u.x+face,u.y);u.hp=Math.ceil(u.mhp*.31);
      }else{
        const s=D.skillSample('mon',D.WI.huatuo,id,true);m=s.sim;rows=s.rows;
        u=m.byId[m.heroId];pal=m.live('ally')[1];f=m.live('enemy')[0];
        if(face<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      if(mode==='healthy')m.live(u.side).forEach(o=>o.hp=o.mhp);
      if(mode==='immune')f.fx={immune:{slow:true}};
      if(mode==='boss')f.role='boss';
      if(mode==='strong')pal.buffs.def={p:50,t:12};
      if(mode==='reach')m.moveTo(pal,u.x-3*face,u.y);
      pal.face=u.face=face;f.face=-face;f.gauge=mode==='empty'?0:100;
      u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(inherit)u.skills=[id];
      if(!v.map)v.setScene(m,{rows,seed:42,theme:'grass',decor:[],pois:[]});
      v.sim=m;v.skReset();v.vu={};v.time=v.shake=0;v.ultDim=null;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.calmN=mode==='calm';v.lowFx=mode==='low';v.lite=mode==='lite';v.fxK=v.lite?.55:1;
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const taps=[],loss=[],snare=()=>M.worn(v,v.vu[f.id],'snare'),brace=()=>M.worn(v,v.vu[pal.id],'plate');
      function read(){
        const ev=m.drain();
        for(const e of [...ev]){
          if(e.t==='ultPulse'||e.t==='beat'){
            check(Array.isArray(e.ids),'한꺼번에 풀린 박자에도 표적이 있음');
            taps.push({at:v.gclk,heal:[]});
          }
          if(e.t==='heal'&&e.v>0&&!e.drain)taps.at(-1).heal.push({id:e.id,n:e.v});
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss.push({id:e.id,n:-e.v});
          if(mode==='cancelled'&&(e.t==='buff'&&e.id===pal.id||e.t==='status'&&e.id===f.id))ev.push({...e});
        }
        v.handle(ev);
      }
      m.drain();v.skClock();const cost=m.skCost(u,D.SKILLS[id]);
      check(m.cast(u,id,null,!inherit),'시전');read();
      const c=v.skLast[u.id],a=c.dewings,parts=v.skfx.filter(o=>o.a===a);
      const bound=!['immune','cancelled'].includes(mode),guard=big&&!['strong','cancelled'].includes(mode);
      check(c.id===key&&a.s===face&&a.big===big&&D.SKFX[key].motion&&D.WI_HFX.huatuo.cast===D.SKFX[key].cast,'전용 동작');
      check(!X.KINDS.shino_swarm&&parts.length===(mode==='off'?0:2),'앞뒤 두 겹');
      check(taps.length===1&&!!snare()===bound&&!!brace()===guard,'회복과 함께 적용');
      if(inherit)check(u.gauge===100-cost-(big?0:20)&&u.cd[id]>0,'계승 비용과 행동력 감소');
      if(bound)check(f.st.slow.t===(big?12:10)*(mode==='boss'?.5:1),'둔화 시간');
      if(guard)check(brace().buff===pal.buffs.def&&brace().buff.p===25&&brace().buff.t===12,'각성 방어');
      check(f.gauge===(mode==='empty'?0:100-(big?80:60)*(mode==='boss'?.5:1)),'행동력');
      check(JSON.stringify(loss)===JSON.stringify(a.loss),'실제 감소량');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복원');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let n=0;for(let i=3;i<pix.length;i+=4)n+=(pix[i]+pix[i-1])*(i%1907+1);
        return n;
      }
      const frame=()=>pixels(()=>parts.forEach(p=>X.KINDS[p.k].draw(g,p,0,v.time,v)));
      const first=frame(),times=M.beatTimes(c.S);
      check(!!first===(mode!=='off'),'첫 동작');
      u.veil=true;check(!frame(),'숨은 주인');u.veil=false;
      for(let i=1;i<=68;i++){
        if(mode==='cut'&&i===2||mode==='late'&&i===(big?24:9))u.dead=true;
        if(mode==='move'&&i===4)m.moveTo(u,1,1);
        const dt=mode==='batch'&&i===1?2:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();read();v.skFrame(dt);
        if(i===1&&first&&mode!=='batch')check((first===frame())===v.calmN&&(!v.calmN||!v.shake),'동작 줄이기');
        if(i===34&&mode==='full'&&big){
          const p=v.scenes[0],old=p.t;
          const end=t=>pixels(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
          const full=end(.34);check(full&&full!==end(.66),'마지막 날개');
          pal.veil=true;check(end(.34)!==full,'숨은 동료');pal.veil=false;
        }
      }
      const cut=mode==='cut'||mode==='late';
      check(a.cut===cut&&taps.length===(mode==='cut'?1:mode==='late'?(big?3:2):big?4:3),'회복 횟수');
      if(cut)check(!frame()&&!a.end&&!v.ultDim&&!v.vu[u.id].cast,'시전 중단');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
      check(taps.length===a.beats.length&&taps.every((b,i)=>b.at===a.beats[i].at&&JSON.stringify(b.heal)===JSON.stringify(a.beats[i].heal)),'회복 대상과 양');
      if(mode!=='batch')check(taps.every((b,i)=>b.at>=times[i]-.001&&b.at<times[i]+.051),'회복 박자');
      if(mode==='full')check(taps.map(b=>b.heal.length).join('')===(big?'2222':'221'),'완쾌한 동료');
      if(mode==='move')check(taps.slice(1).every(b=>!b.heal.length),'떠난 뒤');
      if(mode==='reach')check(taps[0].heal.some(h=>h.id===pal.id)===big,'세 칸의 동료');
      if(mode==='healthy')check(taps.every(b=>!b.heal.length),'건강한 부대');
      check(!!snare()===bound&&!!brace()===guard,'남은 둔화와 방어');
      for(const o of [f,pal]){
        const w=v.vu[o.id],trace=(pose='',step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        const idle=trace();
        check(!!idle===(o===f?bound:guard),'효과를 입은 사람만');
        if(!idle)continue;
        w.t=.5;const left=trace('',1),right=trace('',2);w.t=1;
        check(new Set([idle,left,right]).size===(v.calmN?1:3),'양발');
        o.busy=0;o.gauge=100;m.attack(o,o===pal?f:pal);v.handle(m.drain());
        check(w.lunge,'평타');w.lunge.t=.5;
        check((idle===trace('atk'))===v.calmN,'공격');w.lunge=null;
        o.veil=true;check(!trace(),'은신');o.veil=false;check(trace(),'복귀');
      }
      if(mode==='replace'){if(big)pal.buffs.def={...pal.buffs.def};f.st.slow={...f.st.slow};}
      else if(mode==='expire'){m.tick(12.1);check(!pal.buffs.def&&!f.st.slow,'시간 만료');}
      else if(mode==='reset')v.skReset();
      else if(mode==='win')m.result='win';
      else if(mode==='dead')f.dead=pal.dead=true;
      else{delete pal.buffs.def;delete f.st.slow;}
      check(!brace()&&!snare(),'꺼진 효과');count++;
    }
    return [count,X.stat.err,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='96,0,true','꽃바늘과 유리 날개, 전당과 계승 '+report);
  await require('./skill-replay')(page,shot,L,'huatuo',[5,7,8,10,11,16,21,24,27],(t,labels)=>{
    const expected=[t<8?1:t<11?2:3,t<10?1:t<16?2:t<21?3:4];
    L.assert(labels.every((s,i)=>s==='2명 회복'+(expected[i]>1?' · '+expected[i]+'회':'')+' · 5명 둔화'),'회복 횟수와 둔화 '+t);
  });
};
