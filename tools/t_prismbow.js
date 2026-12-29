// 기본과 각성의 발사, 이동 중인 표적, 아군이 곁에 있을 때의 추가 피해와 새로 붙은 표식만 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','arc');});
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=D.G.save,before=JSON.stringify(save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','low','lite','calm','off','batch','cancel','lost','friend',
      'move','shield','immune','strong','resist','boss','same','replace','expire','dead','over','reset','clean','hide'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const key=D.wiUlt('williamtell',big),id=mode==='inherit'||mode==='live'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,right,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',off=mode==='off',v=views[+duel];
      let m,u,rows,cast;
      if(duel){
        const spec=D.arenaSpec(save,'h');Object.assign(spec,{ult:key,wiShow:'williamtell',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
        u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(mode==='live')u.skills=[id];
        cast=()=>m.cast(u,id,right?d.A:d.B,mode!=='live');
      }else{
        const s=D.skillSample('arc',D.WI.williamtell,id,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      u.face=right?-1:1;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.sfxT={};v.tele={};v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.onScreen=()=>!off;v.sfx=()=>{};
      v.lowFx=mode==='low';v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();check(cast(),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.prism,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const z=v.vu[a.target],target=z.u,mark=()=>M.worn(v,z,'seam');
      check(a.big===big&&a.span===(big?.68:.12)&&D.SKFX[key].motion&&fx.length===(off?0:2),'시전과 시간');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i+=4)sum+=(px[i]+px[i+1]+px[i+3])*(i%1009);
        return sum;
      }
      const render=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=render();check(!!start!==off&&!mark(),'시위와 표식');
      u.veil=true;check(!render(),'숨은 사수');u.veil=false;
      target.veil=true;check(!render(),'숨은 표적');target.veil=false;
      if(mode==='friend'){
        const ally=m.units.find(o=>o!==u&&o.side===u.side);
        m.moveTo(ally,target.x+(right?1:-1),target.y);
      }
      if(mode==='cancel')u.dead=true;
      if(mode==='lost')target.dead=true;
      if(mode==='shield')target.buffs.shd={p:1e6,t:40};
      if(mode==='boss')target.role='boss';
      if(mode==='immune')target.fx={immune:{mark:true}};
      if(mode==='resist')target.fx={stRes:.35};
      if(mode==='strong')target.st.mark={t:24,p:40,by:'other'};
      let hit=0,beat=0,signed=false;
      for(let i=1;i<=48;i++){
        const dt=mode==='batch'&&i===1?.89:.05;
        if(mode==='move'&&i===(big?11:2)){
          check(a.fired,'발사');
          const before=render();
          m.moveTo(target,3,2);z.x=z.tx=3;z.y=z.ty=2;
          const chase=render();check(before!==chase,'표적 따라가기');
          m.moveTo(u,1,1);w.x=w.tx=1;w.y=w.ty=1;
          check(chase===render(),'손을 떠난 화살');
        }
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();const events=m.drain();
        for(const e of events){
          if(e.t==='hit'&&e.by===u.id&&e.id===target.id&&e.v>0)hit++;
          if(e.t==='beat'){beat++;check(mode==='batch'||Math.abs(m.t-a.span)<.05,'박자');}
          if(e.t==='status'&&e.s==='mark')signed=true;
        }
        if(mode==='same'&&signed&&beat&&a.end==null)events.push({t:'status',id:target.id,s:'mark'});
        v.handle(events);v.skFrame(dt);
        check(a.hits===hit&&!!mark()===(signed&&mode!=='strong'&&mode!=='same'),'명중과 표식 '+i);
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx&&v.skq.length<=X.CAP.q,'예산');
        if(i===1&&v.calmN)check(start===render(),'동작 줄이기');
        if(!events.length)continue;
        if(a.cut)check(!render()&&!v.ultDim&&!w.cast&&!v.scenes.length,'중단');
        else if(!off&&!v.calmN)check(render()&&a.x===z.x*16+8&&a.y===z.y*16+6,'명중 위치');
        if(mode==='full'&&big){
          const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
          check(finish(.23)&&finish(.23)!==finish(.68),'표식으로 모이는 수정');
          target.veil=true;check(!finish(.38),'숨은 표식');target.veil=false;
        }
      }
      const cut=mode==='cancel'||mode==='lost';
      check(a.cut===cut&&beat===(cut?0:1)&&hit===(cut||a.block?0:mode==='friend'?2:1),'타수 '+beat+' '+hit);
      check(!!a.extra===(mode==='friend')&&!!a.block===(mode==='shield'),'협공과 흡수');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'종료');
      if(mode==='full')check(!!mark()===big,'각성 표식');
      if(mark()){
        const span=mode==='boss'?5:mode==='resist'?6.5:10;
        check(target.st.mark.p===25&&Math.abs(target.st.mark.t-span)<1e-5,'세기와 시간');
        const paint=(step=0)=>pixels(()=>M.dress(g,mark(),z,v,88,72,true,'arc_6','',step,2));
        z.t=1;z.lunge=z.hit=null;const idle=paint();z.t=.5;const one=paint(1),two=paint(2);z.t=1;
        z.lunge={t:.5};const atk=paint();z.lunge=null;z.hit={t:.5};const dmg=paint();z.hit=null;
        check(idle&&new Set([idle,one,two,atk,dmg]).size===(v.calmN?1:5),'걸음과 피격');
      }
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<205;j++){
          m.tick(.05);m.drain();
          check(!!mark()===!!target.st.mark,'만료 '+j);
        }
      }else if(mode==='hide'){
        target.veil=true;check(!mark(),'숨기');target.veil=false;
        check(!!mark()===big,'다시 나타나기');target.st={};
      }else if(mode==='dead')target.dead=true;
      else if(mode==='reset')v.skReset();
      else if(mode==='over')m.result='win';
      else if(mode==='replace')target.st=JSON.parse(JSON.stringify(target.st));
      else target.st={};
      check(!mark(),'해제');count++;
    }
    return [count,X.stat.err,X.stat.over,JSON.stringify(save)===before,['runeTick','arrow','iceShot','iceBreak','guard'].every(k=>D.Audio.has(k))];
  });
  L.assert(report.join()==='104,0,0,true,true','수정 활과 표식, 전당과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'williamtell',[5,6,8,10,11,12,14,16,19,22],(mark,labels)=>{
    if(mark===6)L.assert(labels[0]==='1명 명중'&&!labels[1].includes('명중'),'빠른 한 발');
    if(mark===12)L.assert(labels[1].includes('1명 명중')&&labels[1].includes('1명 표식'),'각성 표식');
  });
};
