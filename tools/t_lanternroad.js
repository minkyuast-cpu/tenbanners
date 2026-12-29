// 돌길의 양 끝은 순간 이동에서, 등불과 칼은 소환된 검병의 실제 상태에서 읽는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=D.G.save=D.newSave('한울','pike'),before=JSON.stringify(save);
    const spec=D.arenaSpec(save,'h'),mk=D.arenaDuel(spec,spec,{seed:483,hall:true}).sim.mk;
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['full','inherit','lite','low','off','calm','batch','cancel','move','leave','absorb','empty','short',
      'one','none','blocked','dead','veil','issuer','expire','gone','reset','win','replace','later','owner'];
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const id=D.wiUlt('frodo',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
      const s=D.skillSample('pike',D.WI.frodo,key,true),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(enemy){
        m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        m.mk=mk;
      }
      u.face=enemy?-1:1;
      if(mode==='absorb')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
      if(mode==='empty'||mode==='short')foes.forEach(o=>o.gauge=mode==='short'?9:0);
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.ultDim=null;v.tele={};v.sfxT={};
      for(const field of ['parts','rings','shapes','floats','lights','lines','projs'])v[field]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.road,fx=v.skfx.filter(p=>p.a===a);
      check(a.big===big&&a.wait===(big?.52:.03)&&a.s===u.face&&fx.length===(mode==='off'?0:2),'첫 동작');
      function sample(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=0;j<px.length;j+=4)sum+=(px[j]+px[j+1]+px[j+3])*(j%1009);
        return sum;
      }
      const render=()=>sample(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=render();check(!!first===(mode!=='off')&&!a.issued.length&&!a.to,'검병이 오기 전');
      u.veil=true;check(!render(),'은신');u.veil=false;
      if(mode==='one'||mode==='none'){
        const add=m.add;let left=mode==='one'?1:0;
        m.add=function(o){return left-->0?add.call(this,o):null;};
      }
      if(mode==='blocked')m.pass=()=>false;
      if(mode==='cancel')u.dead=true;
      if(mode==='move')m.moveTo(u,1,1);
      if(mode==='leave')foes.forEach((o,j)=>m.moveTo(o,1+j,1));
      const hits=[],drain=[],spawn=[];let jump,from;
      for(let i=1;i<=54;i++){
        const dt=mode==='batch'&&i===1?1.2:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();v.time=m.t;v.skClock();
        for(const e of ev){
          if(e.t==='beat'){
            check(!from&&(mode==='batch'||Math.abs(m.t-a.wait)<.05001),'박자');
            from=e.from;
          }
          if(e.t==='hit'&&e.v>0&&e.by===u.id)hits.push(e.id);
          if(e.t==='gauge'&&e.v<0&&e.by===u.id)drain.push([e.id,-e.v]);
          if(e.t==='spawn')spawn.push(e.id);
          if(e.t==='blink')jump=e;
        }
        v.handle(ev);v.skFrame(dt);
        check(hits.join()===a.hits.map(h=>h.id).join(),'실제 타격만');
        check(JSON.stringify(drain)===JSON.stringify(a.paid.map(h=>[h.id,h.n])),'게이지 감소');
        check(spawn.join()===a.issued.map(h=>h.id).join(),'소환 차례');
        check(!!jump===!!a.to&&(!jump||a.to.x===jump.x*16+8&&a.to.y===jump.y*16+7),'도착');
        if(from)check(a.x===from[0]*16+8&&a.y===from[1]*16+7,'출발');
        for(const who of spawn)check(M.worn(v,v.vu[who])?.a===a,'지급');
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx&&v.skq.length<=X.CAP.q,'예산');
        if(mode==='calm'&&i===14)check(first===render(),'동작 줄이기');
        if(mode==='full'&&i===15){
          const p=render();v.skFrame(0);check(p===render()&&p!==first,'정지');
          u.dead=true;check(!render(),'시전자 사망');u.dead=false;
        }
        if(!ev.length)continue;
        if(a.cut)check(!render()&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단');
        if(big&&from&&['full','none','one','replace'].includes(mode)){
          const p=v.scenes[0],finish=t=>sample(()=>p.motion(g,p,t,v));
          if(!spawn.length){check(!finish(.35),'검병이 없으면 등불 없음');continue;}
          check(finish(.35)&&finish(.35)!==finish(.75),'등불이 옮겨가는 동작');
          for(const who of spawn)v.vu[who].u.veil=true;
          check(!finish(.4),'숨은 검병');for(const who of spawn)v.vu[who].u.veil=false;
          if(mode==='replace'){
            const w=v.vu[spawn[0]],prev=w.attire;
            const all=finish(.45);w.attire={...prev,a:{id:u.id}};
            check(finish(.45)!==all,'교체한 장비에는 등불을 보내지 않음');w.attire=prev;
          }
        }
      }
      count++;
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'시전 종료');
      if(mode==='cancel'){check(a.cut&&a.end==null&&!spawn.length&&!jump,'소환 전 취소');continue;}
      check(!a.cut&&from&&!M.worn(v,v.vu[u.id]),'시전자');
      if(mode==='full')check(hits.length===3&&drain.length===(big?3:0)&&jump,'기본 판정');
      if(mode==='leave'||mode==='absorb'||mode==='move')check(!hits.length,'피해 없음');
      if(mode==='empty')check(!drain.length,'빈 게이지');
      if(mode==='short'&&big)check(drain.length===3&&drain.every(o=>o[1]===9),'남은 만큼');
      if(mode==='blocked'||mode==='none'){check(!!jump===(mode==='none')&&!spawn.length,'빈자리 없음');continue;}
      check(spawn.length===(mode==='one'?1:big?3:2),'병사 수');
      const w=v.vu[spawn[0]],soldier=w.u,r=M.worn(v,w);
      check(soldier.life===(enemy?20:big?22:18)&&r.a===a,'소환 시간');
      function picture(pose,step){
        return sample(()=>{for(const front of [false,true])M.dress(g,r,w,v,88,72,front,'m_sword',pose,step,3);});
      }
      const idle=picture('',0),one=picture('',1),two=picture('',2),hit=picture('hit',0);
      w.lunge={dx:u.face,dy:0,t:.21};const strike=picture('atk',0);w.lunge.t=.51;const end=picture('atk',0);
      check(idle&&new Set([idle,one,two,hit,strike,end]).size===(v.calmN?1:6),'검과 등짐');
      if(mode==='later'){
        const o=m.add({...soldier,id:'next',x:1,y:1});v.handle(m.drain());check(!M.worn(v,v.vu[o.id]),'후속 소환');
      }
      if(mode==='owner')soldier.owner='next';
      if(mode==='dead')soldier.dead=true;
      if(mode==='issuer')u.dead=true;
      if(mode==='expire')soldier.life=0;
      if(mode==='gone')w.gone=true;
      if(mode==='veil'){soldier.veil=true;check(!M.worn(v,w),'숨기');soldier.veil=false;}
      if(mode==='win')m.result='win';
      if(mode==='reset')v.skReset();
      check(!!M.worn(v,w)===!['dead','expire','gone','reset','win','owner'].includes(mode),'검 회수');
      if(spawn.length>1&&!['reset','win'].includes(mode))check(M.worn(v,v.vu[spawn[1]]),'옆 병사');
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(save),['dark','quakeHit','star'].every(k=>D.Audio.has(k))];
  });
  L.assert(result.join()==='104,0,0,true,true','금반지와 돌길, 두 편과 계승, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'frodo',[5,8,10,13,16,20,23,29],(mark,labels)=>{
    if(mark===5)L.assert(labels[0].includes('3명 명중')&&labels[1].includes('모아 치기'),'기본 속공');
    if(mark>=10)L.assert(labels.every(l=>l.includes('3명 명중')),'각성 한 방');
  });
};
