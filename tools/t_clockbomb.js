// 시계 폭탄의 착지와 판정, 화상과 게이지를 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];

    const modes=['full','inherit','duel','live','auto','lite','calm','cancel','cut','move','flee','batch','boss',
      'empty','block','strong','immune','dry','owner','replace','same','expire','clean','dead','veil','off','reset','end'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const key=D.wiUlt('rocket',big),id=mode==='inherit'||mode==='live'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,right,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel],off=mode==='off';
      let m,u,rows,cast;
      if(duel){
        const spec=D.arenaSpec(save,'h');Object.assign(spec,{ult:key,wiShow:'rocket',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,7,4);
        u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(mode==='live')u.skills=[id];
        cast=()=>m.cast(u,id,{x:right?4:7,y:4},mode!=='live');
      }else{
        const s=D.skillSample('arc',D.WI.rocket,id,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
          cast=()=>{u.busy=0;return m.cast(u,id,{x:4,y:4},true);};
        }
      }
      const foes=m.live(right?'ally':'enemy'),target=foes[0],side=right?-1:1;
      u.face=side;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.sfxT={};v.tele={};v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.onScreen=()=>!off;v.sfx=()=>{};
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();check(cast(),'시전');
      v.handle(m.drain());

      const c=v.skLast[u.id],a=c.timer,w=v.vu[target.id],fx=v.skfx.filter(p=>p.a===a);
      const plan=M.beatTimes(c.S).map(t=>t+.9);
      check(a.big===big&&!a.taps.length&&a.s===side&&D.SKFX[key].motion&&fx.length===(off?0:2),'준비');
      check(a.tiles.length===13&&a.fall===.9&&a.warn===plan[0]&&a.x===(right?4:duel?7:6)&&a.y===4,'예고 칸과 낙하 시간');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i+=4)sum+=(px[i]+px[i+1]+px[i+3])*(i%1009);
        return sum;
      }
      const layer=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const cuff=(pose='',step=0)=>pixels(()=>{if(w.traces)M.drawTraces(g,w,v,88,72,'',pose,step,2);});
      const first=layer();
      check(!!first!==off&&!cuff(),'시전 직후');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='block')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='strong')foes.forEach(o=>o.st.burn={t:20,p:5,by:'other'});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{burn:true}});
      foes.forEach(o=>o.gauge=mode==='dry'?0:70);
      const taps=[],burns=[],drain=[];
      for(let i=1;i<=93;i++){
        if(mode==='cancel'&&i===3||mode==='cut'&&i===26)u.dead=true;
        if(mode==='flee'&&i===25)m.moveTo(target,1,1);
        if(mode==='move'&&i===13){
          const prev=layer();m.moveTo(u,2,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;
          check(layer()===prev,'던진 뒤 이동해도 착지점 유지');
        }
        const dt=i===1&&mode==='batch'?3:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'status',id:target.id,s:'burn'});
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-plan[taps.length])<.05001,'판정 시각');
            taps.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='phys')taps.at(-1).push(h.id);
          if(h.t==='status'&&h.s==='burn'&&mode!=='strong'&&!(mode==='same'&&h.id===target.id))burns.push(h.id);
          if(h.t==='gauge'&&h.v<0&&h.by===u.id)drain.push({id:h.id,v:h.v});
        }
        v.handle(ev);v.skFrame(dt);
        if(i===5&&mode==='calm')check(layer()===first,'던지는 동작 줄이기');
        if(i===18&&mode==='full')check(layer()!==first&&!a.taps.length&&!cuff(),'폭발 직전의 착지');
        if(!ev.length)continue;
        check(taps.length===a.taps.length&&taps.every((b,j)=>b.join()===a.taps[j].hits.map(h=>h.id).join()),'타격별 명중');
        check(burns.join()===a.burns.join()&&JSON.stringify(drain)===JSON.stringify(a.drain),'화상과 게이지');
        if(a.cut)check(!layer()&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!v.scenes.length,'시전 중단');
        if(!ev.some(e=>e.last&&e.qid===c.qid))continue;
        check(a.end===a.taps.at(-1)&&!!layer()!==off,'마지막 폭발');
        for(const o of foes)check(!!M.worn(v,v.vu[o.id],'cinder')===burns.includes(o.id),'장갑을 낀 적');
        if(mode==='full'&&big){
          const p=v.scenes[0],finish=()=>pixels(()=>p.motion(g,p,.39,v));
          const both=finish(),present=foes.map(o=>o.st.burn);
          foes.forEach(o=>delete o.st.burn);
          check(finish()&&both!==finish()&&!cuff(),'화상만 풀면 떨어지는 톱니만 남는다');
          foes.forEach((o,j)=>o.st.burn=present[j]);
        }
      }
      const cut=mode==='cancel'||mode==='cut',num=duel?1:mode==='empty'?0:mode==='flee'?4:5;
      check(a.cut===cut&&taps.length===(cut?mode==='cut'?plan.filter(t=>t<=1.25).length:0:big?16:8),'총 타수');
      check(burns.length===(cut||mode==='strong'||mode==='immune'?0:num-(mode==='same'?1:0)),'화상 수');
      const factor=mode==='boss'?.5:1;
      check(drain.length===(!big||cut||mode==='dry'?0:num)&&drain.every(h=>h.v===-30*factor),'게이지 감소량 '+JSON.stringify(drain));
      if(!cut)check(taps.at(-1).length===(mode==='block'?0:num)&&a.taps.filter(b=>b.main).length===4,'네 차례 폭발');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'끝동작 종료');
      if(burns.includes(target.id)&&mode!=='full'){
        const st=target.st.burn;
        check(st.p===(big?3:2)&&st.t===(big?10:8)*factor,'화상의 세기와 시간');
        w.t=1;w.hit=w.lunge=null;
        const idle=cuff();w.t=.5;const left=cuff('',1),rightStep=cuff('',2);w.t=1;
        w.lunge={t:.5,dx:-side,dy:0};const swing=cuff('atk');w.lunge=null;w.hit={t:.5};const hit=cuff('hit');w.hit=null;
        check(idle&&hit&&swing&&left&&rightStep&&new Set([idle,hit,swing,left,rightStep]).size===(v.calmN?1:5),'걷기와 공격, 피격에 반응하는 장갑');
        if(mode==='replace')target.st.burn={...st};
        else if(mode==='owner')st.by='other';
        else if(mode==='expire')st.t=0;
        else if(mode==='clean')target.st={};
        else if(mode==='dead')target.dead=true;
        else if(mode==='veil')target.veil=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else delete target.st.burn;
        check(!cuff(),'장갑 거두기');
        if(mode==='veil'){target.veil=false;check(cuff(),'은신 해제');}
      }
      count++;
    }
    return [count,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='112,0,true','시계 폭탄, 화상과 게이지, 전당, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'rocket',[5,8,13,15,18,24,29,35,38,42],(mark,labels)=>{
    if(mark===24)L.assert(labels.every(l=>l.includes('8타씩'))&&labels[0].includes('5명 화상')&&!labels[1].includes('화상'),'먼저 끝난 여덟 발');
    if(mark===35)L.assert(labels.every(l=>l.includes('5명 화상'))&&labels[1].includes('16타씩'),'열여섯 발과 다섯 명 화상');
  });
};
