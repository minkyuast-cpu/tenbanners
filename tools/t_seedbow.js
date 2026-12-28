// 새총의 판정과 마지막 표식을 따로 센다. 화상이 먼저 풀리면 불빛만 사라진다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','low','lite','calm','cancel','cut','move','flee','batch','boss',
      'empty','block','strong','immune','hot','fireproof','replace','same','expire','clean','dead','veil','off','reset','end'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const key=D.wiUlt('usopp',big),id=mode==='inherit'||mode==='live'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,right,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel],off=mode==='off';
      let m,u,rows,cast;
      if(duel){
        const spec=D.arenaSpec(save,'h');Object.assign(spec,{ult:key,wiShow:'usopp',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
        u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(mode==='live')u.skills=[id];
        cast=()=>m.cast(u,id,null,mode!=='live');
      }else{
        const s=D.skillSample('arc',D.WI.usopp,id,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(right?'ally':'enemy'),target=foes[0],side=right?-1:1;
      u.face=side;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.sfxT={};v.tele={};v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.onScreen=()=>!off;v.sfx=()=>{};
      v.lowFx=mode==='low';v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();check(cast(),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.seedbow,w=v.vu[target.id],fx=v.skfx.filter(p=>p.a===a);
      check(a.big===big&&!a.taps.length&&a.s===side&&D.SKFX[key].motion&&fx.length===(off?0:2),'준비');
      check(a.plan.join()===(big?'0.046,0.598,1.15':'0.12')&&a.tiles.length===(duel?1:5),'각 발의 시각과 표적 수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i+=4)sum+=(px[i]+px[i+1]+px[i+3])*(i%1009);
        return sum;
      }
      const layer=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const sprout=()=>pixels(()=>{if(w.traces)M.drawTraces(g,w,v,88,72,'','',0,1);});
      check(!!layer()!==off&&!sprout(),'표식 전');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='block')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:41,by:'other'});
      if(mode==='hot')foes.forEach(o=>o.st.burn={t:20,p:5,by:'other'});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
      if(mode==='fireproof')foes.forEach(o=>o.fx={immune:{burn:true}});
      const taps=[],marks=[],burns=[];
      for(let i=1;i<=73;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===3)u.dead=true;
        if(mode==='flee'&&i===3)m.moveTo(target,1,1);
        if(mode==='move'&&i===2){
          const prev=layer();m.moveTo(u,2,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;
          check(layer()!==prev,'걸으며 쏘는 새총');
        }
        const dt=i===1&&mode==='batch'?1.23:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'status',id:target.id,s:'mark'});
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.05001,'판정 시각');
            taps.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='phys')taps.at(-1).push(h.id);
          if(h.t==='status'&&h.s==='mark'&&mode!=='strong'&&!(mode==='same'&&h.id===target.id))marks.push(h.id);
          if(h.t==='status'&&h.s==='burn'&&mode!=='hot')burns.push(h.id);
        }
        v.handle(ev);v.skFrame(dt);
        if(!ev.length)continue;
        check(taps.length===a.taps.length&&taps.every((b,j)=>b.join()===a.taps[j].hits.map(h=>h.id).join()),'각 발 명중');
        check(marks.join()===a.marks.join()&&Object.keys(a.coals).join()===burns.join(),'표식과 화상');
        if(a.cut)check(!layer()&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!v.scenes.length,'시전 중단');
        if(!ev.some(e=>e.last&&e.qid===c.qid))continue;
        check(a.end===v.gclk&&!!layer()!==off,'마지막 발');
        for(const o of foes)check(!!M.worn(v,v.vu[o.id],'seam')===marks.includes(o.id),'표식의 주인');
        if(mode==='full'&&big){
          const p=v.scenes[0],finish=()=>pixels(()=>p.motion(g,p,.39,v));
          check(finish(),'불꽃 잎');
          const present=foes.map(o=>o.st.burn);
          foes.forEach(o=>delete o.st.burn);check(!finish()&&sprout(),'불만 끄기');
          foes.forEach((o,j)=>o.st.burn=present[j]);
        }
      }
      const cut=mode==='cancel'||mode==='cut',num=duel?1:mode==='empty'?0:mode==='flee'?4:5;
      check(a.cut===cut&&taps.length===(cut?(big&&mode==='cut'?1:0):big?3:1),'총 타수');
      check(marks.length===(cut||mode==='strong'||mode==='immune'?0:num-(mode==='same'?1:0)),'표식 수');
      check(burns.length===(!big||cut||mode==='hot'||mode==='fireproof'?0:num),'화상 수');
      if(!cut)check(taps.at(-1).length===(mode==='block'?0:num),'마지막 명중 수');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'끝동작 종료');
      if(marks.includes(target.id)){
        const st=target.st.mark,factor=mode==='boss'?.5:1;
        check(st.p===(big?25:20)&&st.t===(big?10:8)*factor,'표식의 세기와 시간');
        w.t=1;const idle=sprout();w.t=.5;const walk=sprout();w.t=1;
        w.lunge={t:.5};const swing=sprout();w.lunge=null;w.hit={t:.5};const hit=sprout();w.hit=null;
        check(idle&&hit&&swing&&walk&&new Set([idle,hit,swing,walk]).size===(v.calmN?1:4),'싹이 걷기와 공격, 피격을 따른다');
        const heat=burns.includes(target.id);
        if(heat)check(target.st.burn.t===6*factor&&target.st.burn.p===2,'화상의 시간과 세기');
        if(target.st.burn)target.st.burn={...target.st.burn};
        check(!!sprout()&&(idle!==sprout())===heat,'이 화상에만 불꽃');
        if(mode==='replace')target.st.mark={...st};
        else if(mode==='expire')st.t=0;
        else if(mode==='clean')target.st={};
        else if(mode==='dead')target.dead=true;
        else if(mode==='veil')target.veil=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else delete target.st.mark;
        check(!sprout(),'싹 거두기');
      }
      count++;
    }
    return [count,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='112,0,true','씨앗과 표식, 화상과 면역, 전당, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'usopp',[5,6,8,10,11,13,15,16,19,22,28],(mark,labels)=>{
    if(mark===19)L.assert(labels[0].includes('5명 명중')&&labels[1].includes('3타씩')&&labels.every(l=>l.includes('5명 표식')),'다섯 명과 한 발, 세 발');
  });
};
