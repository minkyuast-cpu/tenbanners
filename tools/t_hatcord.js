// 매듭과 패가 각자 제때 풀리는지, 실제 피해와 게이지 감소가 일치하는지 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','mag'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];

    const modes=['full','inherit','duel','live','auto','lite','calm','cancel','cut','move','flee','batch','boss',
      'empty','block','strong','immune','dry','owner','replace','same','expire','clean','dead','veil','off','reset','end','omit','low','half','resist','slow','mark','caster','long'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const key=D.wiUlt('zatanna',big),id=mode==='inherit'||mode==='live'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,right,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel],off=mode==='off';
      let m,u,rows,cast;
      if(duel){
        const spec=D.arenaSpec(save,'h');Object.assign(spec,{ult:key,wiShow:'zatanna',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,7,4);
        u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(mode==='live')u.skills=[id];
        cast=()=>m.cast(u,id,{x:right?4:7,y:4},mode!=='live');
      }else{
        const s=D.skillSample('mag',D.WI.zatanna,id,true);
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
      v.liveDuel=mode==='live';v.onScreen=()=>!off;
      let flips=0;v.sfx=name=>{if(name==='flip')flips++;};
      v.lowFx=mode==='low';v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      if(mode==='auto')u.auto=true;
      check((mode==='auto'?m.aiUlt(u,foes):cast()),'시전');
      v.handle(m.drain());

      const c=v.skLast[u.id],a=c.hat,w=v.vu[target.id],fx=v.skfx.filter(p=>p.a===a);
      const plan=M.beatTimes(c.S).map(t=>t+.4),wear=(o,key)=>M.worn(v,v.vu[o.id],key);
      check(a.big===big&&!a.taps.length&&D.SKFX[key].motion&&fx.length===(off?0:2),'모자와 무대');
      if(mode!=='auto')check(a.tiles.length===13&&a.warn===plan[0]&&a.x===(right?4:duel?7:6)&&a.y===4,'겨눈 칸');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity&&g.imageSmoothingEnabled,'화면 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i+=4)sum+=(px[i]+px[i+1]+px[i+3])*(i%1009);
        return sum;
      }
      const layer=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const traces=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'inf_6','',step,2));
      const first=layer();
      check(!!first!==off&&!traces(),'시전 직후');u.veil=true;check(!layer(),'시전자 은신');u.veil=false;
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='block')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:25,by:'other'});
      if(mode==='long')target.st.slow={t:20,p:0};
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true,mark:true}});
      if(mode==='slow'||mode==='mark')foes.forEach(o=>o.fx={immune:{[mode]:true}});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      foes.forEach(o=>o.gauge=mode==='dry'?0:mode==='half'?12:70);
      const taps=[],knots=[],tags=[],loss=[];
      for(let i=1;i<=68;i++){
        if(mode==='cancel'&&i===3||mode==='cut'&&i===17)u.dead=true;
        if(mode==='flee'&&i===17)m.moveTo(target,1,1);
        if(mode==='move'&&i===6){
          const prev=layer();m.moveTo(u,2,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;
          check(layer()===prev,'시전자가 움직여도 모자의 도착점은 그대로');
        }
        const dt=i===1&&mode==='batch'?1.6:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status'&&e.t!=='gauge');
        if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'status',id:target.id,s:'slow',re:1});
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-plan[taps.length])<.05001,'판정 시각');
            taps.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='magic')taps.at(-1).push(h.id);
          if(h.t==='status'&&h.s==='slow'&&!(mode==='same'&&h.id===target.id))knots.push(h.id);
          if(h.t==='status'&&h.s==='mark'&&mode!=='strong')tags.push(h.id);
          if(h.t==='gauge'&&h.v<0&&h.by===u.id)loss.push([h.id,-h.v]);
        }
        v.handle(ev);v.skFrame(dt);
        if(i===5&&mode==='calm')check(layer()===first,'동작 줄이기');
        if(!ev.length)continue;
        check(taps.length===a.taps.length&&taps.every((b,j)=>b.join()===a.taps[j].hits.map(h=>h.id).join()),'대상별 타격');
        check(knots.join()===a.knots.join()&&tags.join()===a.tags.join()&&
          JSON.stringify(loss)===JSON.stringify(a.loss.map(h=>[h.id,h.n])),'매듭과 패, 게이지');
        if(a.cut)check(!layer()&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!v.scenes.length,'시전 중단');
        if(!ev.some(e=>e.last&&e.qid===c.qid))continue;
        check(a.end===a.taps.at(-1)&&!!layer()!==off,'마지막 매듭');
        if(mode==='full')check(D.Audio.has('flip')&&flips===taps.length-1,'마지막 타격 전마다 패 넘기는 소리');
        if(mode==='full'&&big){
          const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v)),open=finish(.2);
          check(open&&open!==finish(.71),'펼친 날개');
          u.veil=true;check(!finish(.2),'은신');u.veil=false;
        }
      }
      const cut=mode==='cancel'||mode==='cut',num=duel?1:mode==='empty'?0:mode==='flee'?4:5;
      check(a.cut===cut&&taps.length===(cut?mode==='cut'?plan.filter(t=>t<=.8).length:0:big?3:2),'총 타수');
      const skip=cut||mode==='immune'||mode==='omit';
      check(knots.length===(skip||mode==='slow'?0:num-(mode==='same'?1:0)),'둔화 수 '+knots.length);
      check(tags.length===(!big||skip||mode==='strong'||mode==='mark'?0:num),'표식 수');
      const factor=mode==='boss'?.5:mode==='resist'?.65:1;
      check(loss.length===(cut||mode==='dry'||mode==='omit'?0:num)&&
        loss.every(h=>h[1]===(mode==='half'?12:Math.floor((big?45:30)*(mode==='boss'?.5:1)))),'게이지 감소량 '+JSON.stringify(loss));
      if(!cut)check(taps.at(-1).length===(mode==='block'?0:num),'마지막 적중');
      if(mode==='flee')check(taps[0].includes(target.id)&&!taps.at(-1).includes(target.id),'범위 이탈');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length&&!layer(),'끝동작 종료');
      for(const o of foes){
        const slow=wear(o,'snare'),mark=wear(o,'seam');
        check(!!slow===knots.includes(o.id)&&!!mark===tags.includes(o.id),'발목 매듭과 표식');
        if(slow)check(slow.full===(mode==='long'&&o===target?20:(big?12:9)*factor),'둔화 시간');
        if(mark)check(mark.full===8*factor,'표식 시간');
      }
      if(traces()){
        w.t=1;w.hit=w.lunge=null;
        const idle=traces();w.t=.5;const left=traces(1),rightStep=traces(2);w.t=1;
        check((left===rightStep)===v.calmN,'걸음');
        if(['full','calm','duel','slow','mark'].includes(mode)){
          target.busy=0;target.gauge=100;m.attack(target,u);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const punch=traces();w.lunge=null;
          check((traces()===punch)===v.calmN,'평타에 끌리는 끈과 패');
        }
        if(mode==='replace')for(const key in target.st)target.st[key]={...target.st[key]};
        else if(mode==='owner')for(const key in target.st)target.st[key].by='other';
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<245;j++){
            m.tick(.05);m.drain();
            check(!!wear(target,'snare')===!!target.st.slow&&!!wear(target,'seam')===!!target.st.mark,'따로 만료');
          }
        }else if(mode==='clean')target.st={};
        else if(mode==='dead')target.dead=true;
        else if(mode==='veil')target.veil=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else {
          if(mode==='caster'){u.dead=true;check(traces(),'시전자 사망');}
          if(mode==='full'){
            if(big){delete target.st.mark;check(traces()&&traces()!==idle,'매듭만 남음');}
            const old=traces();target.st.slow.t*=.25;check(old!==traces(),'풀리는 매듭');
          }
          target.st={};
        }
        check(!traces(),'장식 해제');
        if(mode==='veil'){target.veil=false;check(traces(),'은신 해제');}
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='144,0,0,true','모자와 매듭, 표식, 게이지, 전당, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'zatanna',[5,7,9,11,13,15,17,18,20,22,25,29],(mark,labels)=>{
    if(mark===22)L.assert(labels[0].includes('2타씩')&&labels[1].includes('3타씩')&&
      labels[0].includes('5명 둔화')&&labels[1].includes('5명 표식'),'둔화와 표식');
  });
};
