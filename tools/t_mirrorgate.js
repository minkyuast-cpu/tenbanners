// 묶여 오는 세 차례의 여진, 처음 놓은 거울, 실제로 나타난 검병과 순간 이동을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,X=D.skfx,M=D.ultMotion,save=D.G.save=D.newSave('한울','pike'),before=JSON.stringify(save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const spec=D.arenaSpec(save,'h'),mk=D.arenaDuel(spec,spec,{seed:483,hall:true}).sim.mk;
    const modes=['full','inherit','lite','low','off','calm','batch','cancel','cut','move','leave','absorb',
      'one','blocked','dead','veil','issuer','expire','gone','reset','win','other','zero','walk'];
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const id=D.wiUlt('rokki',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
      const s=D.skillSample('pike',D.WI.rokki,key,true),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(enemy){
        m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        m.mk=mk;
      }
      u.face=enemy?-1:1;
      if(mode==='absorb')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
      if(mode==='zero')foes.forEach(o=>o.gauge=0);
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.ultDim=null;v.tele={};v.sfxT={};
      for(const field of ['parts','rings','shapes','floats','lights','lines','projs'])v[field]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.mirror,fx=v.skfx.filter(p=>p.a===a);
      check(a.big===big&&a.times.length===(big?3:1)&&a.s===u.face&&fx.length===(mode==='off'?0:2),'첫 동작');
      function sample(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=0;j<px.length;j+=4)sum+=(px[j]+px[j+1]+px[j+3])*(j%1009);
        return sum;
      }
      const render=()=>sample(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=render();check(!!first===(mode!=='off')&&!a.issued.length,'거울과 소환 전');
      u.veil=true;check(!render(),'은신');u.veil=false;
      if(mode==='one'){
        const add=m.add;let spawned=false;
        m.add=function(o){if(spawned)return null;spawned=true;return add.call(this,o);};
      }
      if(mode==='blocked')m.pass=()=>false;
      const hits=[],drain=[],spawn=[];let jump;
      for(let i=1;i<=55;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===(big?13:2))u.dead=true;
        if(mode==='move'&&i===(big?12:2)){
          const prev=render();
          m.moveTo(u,1,2);v.vu[u.id].x=1;v.vu[u.id].y=2;
          check(prev===render(),'떠난 자리에 남는 거울');
        }
        if(mode==='leave'&&i===3)foes.forEach((o,j)=>m.moveTo(o,1+j,1));
        const dt=mode==='batch'&&i===1?1.48:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();v.time=m.t;v.skClock();
        for(const e of ev){
          if(e.t==='beat'||e.t==='ultPulse'){
            if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.05001,'박자');
            hits.push([]);
          }
          if(e.t==='hit'&&e.v>0&&e.by===u.id)hits.at(-1).push(e.id);
          if(e.t==='gauge'&&e.v<0&&e.by===u.id)drain.push([e.id,-e.v]);
          if(e.t==='spawn')spawn.push(e.id);
          if(e.t==='blink')jump=e;
        }
        v.handle(ev);v.skFrame(dt);
        check(JSON.stringify(hits)===JSON.stringify(a.taps.map(b=>b.points.map(h=>h.id))),'실제 타격만');
        check(JSON.stringify(drain)===JSON.stringify(a.taps.flatMap(b=>b.drain.map(h=>[h.id,h.n]))),'게이지 감소');
        check(spawn.join()===a.issued.map(h=>h.id).join(),'소환 차례');
        check(!!jump===!!a.jump&&(!jump||a.jump.x===jump.x*16+8&&a.jump.y===jump.y*16+7),'이동한 칸');
        for(const who of spawn)check(M.worn(v,v.vu[who])?.a===a,'소환 직후 검');
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx&&v.skq.length<=X.CAP.q,'예산');
        if(mode==='calm'&&i===1){
          const still=render();v.gclk+=.02;check(still===render(),'동작 줄이기');v.gclk-=.02;
        }
        if(!ev.length)continue;
        if(a.cut)check(!render()&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단');
        if(mode==='full'&&a.end&&big){
          const p=v.scenes[0],finish=t=>sample(()=>p.motion(g,p,t,v));
          check(finish(.2)&&finish(.2)!==finish(.75),'조각이 칼로 바뀌는 동작');
          for(const who of spawn)v.vu[who].u.veil=true;
          check(!finish(.4),'검병이 숨을 때');for(const who of spawn)v.vu[who].u.veil=false;
        }
      }
      count++;
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'시전 종료');
      if(mode==='cancel'||mode==='cut'){check(a.cut&&!a.end&&!spawn.length&&!jump,'소환 전 취소');continue;}
      check(!a.cut&&hits.length===(big?3:1)&&!M.worn(v,v.vu[u.id]),'타수와 시전자');
      if(mode==='full')check(hits.every(h=>h.length===3)&&drain.length===(big?3:0)&&jump,'기본 판정');
      if(mode==='leave')check(!hits.at(-1).length,'이탈');
      if(mode==='absorb')check(hits.every(h=>!h.length),'흡수');
      if(mode==='zero')check(!drain.length,'빈 게이지');
      if(mode==='blocked'){check(!jump&&!spawn.length,'빈자리 없음');continue;}
      check(spawn.length===(mode==='one'?1:big?3:2),'병사 수');
      const w=v.vu[spawn[0]],soldier=w.u,r=M.worn(v,w);
      check(soldier.life===(enemy?20:big?22:18)&&r.a===a,'소환 시간');
      function picture(pose,step){
        return sample(()=>{for(const front of [false,true])M.dress(g,r,w,v,88,72,front,'m_sword',pose,step,3);});
      }
      const idle=picture('',0),one=picture('',1),two=picture('',2),hit=picture('hit',0);
      w.lunge={dx:u.face,dy:0,t:.21};const strike=picture('atk',0);w.lunge.t=.51;const end=picture('atk',0);
      check(idle&&new Set([idle,one,two,hit,strike,end]).size===(v.calmN?1:6),'검의 걸음과 베기');
      if(mode==='other'){
        const o=m.add({...soldier,id:'next',x:1,y:1});v.handle(m.drain());check(!M.worn(v,v.vu[o.id]),'후속 소환');
      }
      if(mode==='dead')soldier.dead=true;
      if(mode==='issuer')u.dead=true;
      if(mode==='expire')soldier.life=0;
      if(mode==='gone')w.gone=true;
      if(mode==='veil'){soldier.veil=true;check(!M.worn(v,w),'숨기');soldier.veil=false;}
      if(mode==='win')m.result='win';
      if(mode==='reset')v.skReset();
      check(!!M.worn(v,w)===!['dead','expire','gone','reset','win'].includes(mode),'검 회수');
      if(spawn.length>1&&!['reset','win'].includes(mode))check(M.worn(v,v.vu[spawn[1]]),'옆 병사');
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(save),['magic','dark','wolvieSnikt','iceBreak'].every(k=>D.Audio.has(k))];
  });
  L.assert(result.join()==='96,0,0,true,true','거울과 파편 검, 양쪽과 계승, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'rokki',[5,6,9,11,14,16,19,22,29,34],(mark,labels)=>{
    if(mark===6)L.assert(labels.every(l=>l.includes('3명 명중')),'첫 타');
    if(mark===11)L.assert(labels[1].includes('2타씩'),'각성 두 번째');
    if(mark===16)L.assert(labels[0].includes('3명 명중')&&labels[1].includes('3타씩'),'마지막 타격');
  });
};
