// 갈라지는 전기와 표식의 수명. 한꺼번에 들어온 32타도 이동 사건은 마지막 한 번만 읽는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('한울','cav');
    const save=JSON.stringify(D.G.save),modes=['full','calm','low','lite','inherit','batch','off','shield','heal','blocked',
      'cancel','during','immune','strong','later','hide','expire','boss','resist','reset','cleanse','replace','dead','over'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const sid=D.wiUlt('yoruichi',big),key=mode==='inherit'?D.ascUltSk(sid):sid;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('cav',D.WI.yoruichi,key,true),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      u.face=right?-1:1;
      if(mode==='strong')foes.forEach(o=>o.st.mark={p:45,t:32,by:'other'});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:30});
      if(mode==='heal')u.hp=Math.ceil(u.mhp*.15);
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.ultDim=null;v.time=0;v.tele={};v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.lowFx=mode==='low';v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();check(s.cast(),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.paws,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const mark=o=>M.worn(v,v.vu[o.id],'seam');
      check(a.big===big&&a.s===u.face&&D.SKFX[sid].motion&&fx.length===(mode==='off'?0:2),'첫 동작');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 상태');
        const p=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<p.length;j+=4)sum+=p[j]*j;
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const opening=draw();
      check(!!opening===(mode!=='off')&&!a.jump&&!foes.some(mark),'번개 고양이');
      if(mode==='blocked')m.pass=()=>false;
      let hits=0,beats=0,drain=false;
      for(let i=1;i<=49;i++){
        if(mode==='cancel'&&i===1||mode==='during'&&i===7)u.dead=true;
        const d=mode==='batch'&&i===1?.93:.05,ox=w.x,oy=w.y;
        m.t+=d;m.seqTick(d);v.time=m.t;v.skClock();
        const ev=m.drain(),jump=ev.find(e=>e.t==='blink'&&e.id===u.id);
        for(const h of ev){
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits++;
          if(h.t==='beat'||h.t==='ultPulse')beats++;
          if(h.t==='heal'&&h.id===u.id&&h.v>0)drain=true;
        }
        if(mode==='later'&&ev.some(e=>e.last))foes.forEach(o=>ev.push({t:'status',s:'mark',id:o.id}));
        v.handle(ev);v.skFrame(d);
        check(a.taps.length===beats&&a.taps.reduce((n,b)=>n+b.hits.length,0)===hits,'맞은 사람과 타격 수');
        if(!a.end)check(!a.jump&&!foes.some(mark),'이른 표식과 순간 이동');
        if(a.cut)check(!a.end&&!draw()&&!w.skp&&!w.cast&&!v.ultDim&&!v.scenes.length,'중단');
        if(ev.some(e=>e.last)){
          check(a.end.at===v.gclk&&!!draw()===(mode!=='off'),'마지막 타격');
          check(!!jump===!!a.jump,'이동 판정');
          if(jump)check(a.jump.x===ox*16+8&&a.jump.y===oy*16+8&&
            a.jump.tx===jump.x*16+8&&a.jump.ty===jump.y*16+8,'실제로 옮긴 두 칸');
          if(mode==='full'){
            check(jump&&foes.filter(mark).length===4&&hits===(big?128:32),'네 명에게 여덟 타와 서른두 타');
            if(big){
              const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
              check(finish(.25)&&finish(.25)!==finish(.6),'천둥북에서 표식까지');
              foes.forEach(o=>o.veil=true);check(!finish(.42),'숨은 표식');foes.forEach(o=>o.veil=false);
            }
          }
        }
      }
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'끝');
      if(mode==='blocked')check(!a.jump,'갈 곳 없는 이동');
      if(mode==='shield')check(!hits&&!a.trail.length,'막은 타격');
      if(mode==='heal')check(!!a.sips.length===drain&&drain===big,'흡혈');
      if(mode==='cancel'||mode==='during')check(a.cut&&beats<(big?32:8),'중단한 타격');
      else check(beats===(big?32:8),'박자 수');
      const o=foes.find(mark);
      check(!!o===!['cancel','during','later','immune','strong'].includes(mode),'표식의 주인');
      if(o){
        const z=v.vu[o.id],dur=(big?10:8)*(mode==='boss'?.5:mode==='resist'?.65:1);
        check(o.st.mark.p===(big?25:20)&&Math.abs(o.st.mark.t-dur)<.001,'지속 시간과 세기');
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
    return [count,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,0,true','두 방향의 발자국과 순간 이동, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'yoruichi',[5,7,9,11,13,15,18,22],(at,labels)=>{
    if(at===13)L.assert(labels.every(s=>s.includes('4명 표식'))&&labels[0].includes('8타씩')&&labels[1].includes('32타씩'),'네 명의 표식과 타격 수');
  });
};
