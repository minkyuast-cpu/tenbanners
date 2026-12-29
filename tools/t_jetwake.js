// 포물선이 실제로 맞은 곳에만 닿는지, 각성의 추적 핀이 끝 타격에서 붙어 언제 떨어지는지 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','fly');});
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=D.G.save,before=JSON.stringify(save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','low','lite','calm','off','batch','early','late',
      'leave','empty','shield','immune','strong','resist','boss','same',
      'replace','expire','dead','over','reset','clean','hide'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const key=D.wiUlt('boba',big),id=mode==='inherit'||mode==='live'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,right,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',off=mode==='off',v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=D.arenaSpec(save,'h');Object.assign(spec,{ult:key,wiShow:'boba',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
        u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(mode==='live')u.skills=[id];
      }else{
        const s=D.skillSample('fly',D.WI.boba,id,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(right?'ally':'enemy');u.face=right?-1:1;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.sfxT={};v.tele={};v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.onScreen=()=>!off;v.sfx=()=>{};
      v.lowFx=mode==='low';v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      u.busy=0;
      check(m.cast(u,id,{x:u.x+u.face,y:u.y},mode!=='live'),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.jet,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const mark=o=>M.worn(v,v.vu[o.id],'seam'),total=big?9:6;
      check(a.big===big&&a.s===u.face&&D.SKFX[key].motion&&fx.length===(off?0:1),'첫 동작');
      check(a.times.length===total&&!a.taps.length&&!foes.some(mark),'점사 준비');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 상태');
        const p=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<p.length;j+=4)sum+=p[j]*j;
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const opening=draw();
      check(!!opening!==off,'비행 장치');
      u.veil=true;check(!draw(),'숨은 사수');u.veil=false;
      if(mode==='empty')foes.forEach((o,j)=>m.moveTo(o,j+1,1));
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:30});
      if(mode==='strong')foes.forEach(o=>o.st.mark={p:45,t:32,by:'other'});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      const hits=[];
      for(let i=1;i<=55;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===9)u.dead=true;
        if(mode==='leave'&&i===16)foes.forEach((o,j)=>{
          m.moveTo(o,j+1,1);v.vu[o.id].x=o.x;v.vu[o.id].y=o.y;
        });
        const d=mode==='batch'&&i===1?1.33:.05;
        m.t+=d;m.seqTick(d);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.05001,'시각');
            hits.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.at(-1).push(h.id);
        }
        if(mode==='same'&&ev.some(e=>e.last))foes.forEach(o=>ev.push({t:'status',s:'mark',id:o.id}));
        v.handle(ev);v.skFrame(d);
        check(a.taps.length===hits.length&&a.taps.every((tap,j)=>tap.hits.length===hits[j].length),'박자별 타수');
        if(!a.end)check(!a.blast&&!foes.some(mark),'이른 표식과 폭발');
        if(a.cut)check(!a.end&&!draw()&&!w.skp&&!w.cast&&!v.ultDim&&!v.scenes.length,'중단');
        if(i===15&&mode==='full')check(draw()&&draw()!==opening,'가속과 제동');
        if(ev.some(e=>e.last)){
          check(a.end.at===v.gclk&&!!draw()!==off,'마지막 타격');
          const xs=hits.at(-1).map(id=>v.vu[id].x*16+8);
          if(xs.length)check(a.blast.x===(right?Math.min(...xs):Math.max(...xs)),'실제 탄착점');
          else check(!a.blast,'허공에 폭발 없음');
          if(mode==='full'){
            check(xs.length===5&&foes.filter(mark).length===(big?5:0),'다섯 명 점사');
            if(big){
              const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
              check(finish(.25)&&finish(.25)!==finish(.6),'표식으로 떨어지는 핀');
              foes.forEach(o=>o.veil=true);check(!finish(.42),'숨은 표식');foes.forEach(o=>o.veil=false);
            }
          }
        }
      }
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'끝');
      if(mode==='shield'||mode==='empty')check(!hits.flat().length&&!a.blast,'막힌 탄환');
      if(mode==='leave')check(hits.flat().length&&!a.blast,'사수가 놓친 마지막 한 발');
      if(mode==='early'||mode==='late')check(a.cut&&hits.length<total,'중단한 타격');
      else check(hits.length===total,'박자 수');
      const o=foes.find(mark);
      check(!!o===(big&&!['early','late','same','immune','strong','leave','empty'].includes(mode)),'표식의 주인');
      if(o){
        const z=v.vu[o.id],dur=8*(mode==='boss'?.5:mode==='resist'?.65:1);
        check(o.st.mark.p===20&&Math.abs(o.st.mark.t-dur)<.001,'지속 시간과 세기');
        const paint=(step,pose)=>pixels(()=>M.dress(g,mark(o),z,v,88,72,true,'',pose,step,2));
        z.hit=z.lunge=null;const frames=[paint(0,''),paint(1,''),paint(2,'')];
        z.lunge={t:.5};frames.push(paint(0,'atk'));z.lunge=null;z.hit={t:.5};frames.push(paint(0,'hit'));z.hit=null;
        check(frames.every(Boolean)&&new Set(frames).size===(v.calmN?1:5),'걸음과 공격과 피격');
        if(mode==='hide'){o.veil=true;check(!mark(o),'숨기');o.veil=false;check(mark(o),'다시 보이기');}
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<205;j++){m.tick(.05);m.drain();check(!!mark(o)===!!o.st.mark,'만료 '+j);}
        }else if(mode==='reset')v.skReset();
        else if(mode==='over')m.result='win';
        else if(mode==='dead')o.dead=true;
        else if(mode==='replace')o.st.mark={...o.st.mark};
        else o.st={};
        check(!mark(o),'해제');
      }
      count++;
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='104,0,0,true','점사와 제동, 표식 핀, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'boba',[5,7,9,11,12,13,14,16,19,23]);
};
