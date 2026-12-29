// 전투가 보낸 타격과 회복을 거꾸로 대조하고 손목의 약음기가 실제 약화와 함께 사라지는지 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const answer=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('한울','fly'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['normal','inherit','duel','live','batch','cancel','late','none','leave','one','boss','block',
      'full','little','drain','omit','later','expire','clear','gone','dead','veil','issuer','win','reset',
      'replace','off','lite','auto','calm'];
    let rounds=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('beru',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='live'||mode==='duel',v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=D.arenaSpec(save,'h');
        Object.assign(spec,{ult:id,wiShow:'beru',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,live:inherit});
        m=d.sim;rows=D.ARENA.map;u=side<0?d.B:d.A;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        m.moveTo(side<0?d.A:d.B,u.x+side*3,u.y);
      }else{
        const s=D.skillSample('fly',D.WI.beru,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const targets=m.live(side>0?'enemy':'ally'),allies=m.live(u.side);
      u.face=side;u.busy=0;
      targets.forEach((o,j)=>{
        o.hp=o.mhp*=4;
        if(mode==='boss')o.role='boss';
        if(mode==='block')o.buffs.shd={p:1e6,t:7};
        if(mode==='one'&&j)o.dead=true;
      });
      if(mode==='full'||mode==='little')allies.forEach(o=>o.hp=o.mhp-(mode==='little'?1:0));
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.horn,span=big?.816:.292,n=big?12:4;
      check(c.id===id&&a.big===big&&a.times.length===n&&Math.abs(a.times.at(-1)-span)<1e-9,'기술과 박자');
      const wear=w=>M.worn(v,w,'smudge');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4049+1);
        return sum;
      }
      const art=()=>paint(()=>{for(const p of v.skfx)if(p.a===a)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=art();check(!!first===(mode!=='off'),'나팔');
      u.veil=true;check(!art(),'숨은 시전자');u.veil=false;
      const taps=[],muted=[],healed=[];
      for(let i=1;i<=52;i++){
        const dt=mode==='batch'&&i===1?1.24:.05;
        if(mode==='cancel'&&i===1||mode==='late'&&i===Math.ceil(span/.05))u.dead=true;
        if(mode==='none'&&i===1||mode==='leave'&&i===5)targets.forEach(o=>o.dead=true);
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||!['buff','heal'].includes(e.t));
        if(mode==='drain'&&ev.some(e=>e.t==='buff'))ev.splice(ev.length-1,0,{t:'heal',id:u.id,v:6,drain:true});
        if(mode==='later')for(const e of ev.slice())if(e.t==='buff'&&e.s==='atk'){
          const o=m.byId[e.id];o.buffs.atk={...o.buffs.atk};ev.push({...e});
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(a.times[taps.length]-m.t)<.050001,'타격 시각');
            taps.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.type==='magic'&&e.v>0)taps.at(-1).push(e.id);
          if(e.t==='heal'&&e.v>0&&!e.drain)healed.push({id:e.id,n:e.v});
          if(e.t==='buff'&&e.s==='atk'&&e.p<0&&mode!=='later')muted.push(e.id);
        }
        v.handle(ev);v.skFrame(dt);
        check(JSON.stringify(a.taps.map(t=>t.hits.map(o=>o.id)))===JSON.stringify(taps),'실제 명중');
        check(JSON.stringify(a.healed)===JSON.stringify(healed),'회복');
        for(const o of targets)check(!!wear(v.vu[o.id])===muted.includes(o.id),'약화한 손목');
        if(v.calmN&&i===1)check(art()===first&&!v.shake,'동작 줄이기');
        if(a.cut&&ev.length)check(!art()&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length&&!a.end,'중단');
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx&&v.skq.length<=X.CAP.q,'예산');
        if(!ev.length||!a.end||mode!=='normal')continue;
        const now=art();check(now&&now!==first&&art()===now,'공격과 정지');
        if(big){
          const p=v.scenes[0],finish=t=>paint(()=>p.motion(g,p,t,v));
          check(finish(.24)&&finish(.24)!==finish(.63),'약병 열기');
          const gift=finish(.5);allies.forEach(o=>{if(o!==u)o.veil=true;});
          check(gift!==finish(.5),'숨은 동료');allies.forEach(o=>o.veil=false);
        }
      }
      rounds++;
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'시전 종료');
      if(mode==='cancel'||mode==='late'){check(a.cut&&taps.length<n&&!muted.length&&!healed.length,'중단 뒤');continue;}
      check(!a.cut&&taps.length===n,'타수 '+taps.length);
      if(['normal','inherit','batch','one'].includes(mode)){
        const count=mode==='one'?1:4;
        check(taps.every(t=>t.length===count)&&muted.length===count&&healed.length===(big?2:0),'대상 수');
      }
      if(mode==='none'||mode==='leave')check(!taps.at(-1).length&&!muted.length&&healed.length===(big?2:0),'적 이탈과 회복');
      if(mode==='block')check(taps.every(t=>!t.length)&&muted.length===4,'흡수와 약화');
      if(mode==='full')check(!healed.length,'가득 찬 체력');
      if(mode==='little'&&big)check(healed.length===3&&healed.every(h=>h.n===1),'실제 회복량');
      if(!muted.length)continue;
      const w=v.vu[muted[0]],o=w.u,r=wear(w),b=o.buffs.atk;
      check(b.p===(mode==='boss'?Math.round((big?-25:-20)/2):big?-25:-20)&&b.t===(big?10:9),'약화 수치');
      const gear=(pose,step)=>paint(()=>M.dress(g,r,w,v,88,72,true,'goblin',pose,step,4));
      const idle=gear('',0),one=gear('',1),two=gear('',2),hit=gear('hit',0);
      w.lunge={dx:-side,dy:0,t:.36};const swing=gear('atk',0);
      check(idle&&new Set([idle,one,two,hit,swing]).size===(v.calmN?1:5),'손목 동작');
      if(mode==='expire')b.t=0;
      if(mode==='clear')delete o.buffs.atk;
      if(mode==='replace')o.buffs.atk={...b};
      if(mode==='gone')w.gone=true;
      if(mode==='dead')o.dead=true;
      if(mode==='veil'){o.veil=true;check(!wear(w),'숨기');o.veil=false;}
      if(mode==='issuer')u.dead=true;
      if(mode==='reset')v.skReset();
      if(mode==='win')m.result='win';
      check(!!wear(w)===!['expire','clear','replace','gone','dead','reset','win'].includes(mode),'약음기 회수');
      if(muted.length>1&&!['reset','win'].includes(mode))check(wear(v.vu[muted[1]]),'다른 적');
    }
    return [rounds,X.stat.err,X.stat.over,before===JSON.stringify(save),['dark','shout','slash','heal','guard'].every(k=>D.Audio.has(k))];
  });
  L.assert(answer.join()==='120,0,0,true,true','나팔과 약병, 두 편과 계승, 저장 '+answer);
  await require('./skill-replay')(page,shot,L,'beru',[6,8,10,13,16,19,22],(mark,labels)=>{
    if(mark===8)L.assert(labels[0].includes('4타씩')&&labels[0].includes('4명 공격 약화'),'기본 네 번');
    if(mark===10)L.assert(labels[1].includes('6타씩'),'각성 여섯 번째');
    if(mark===13)L.assert(labels[1].includes('2명 회복')&&labels[1].includes('4명 공격 약화'),'치유의 손길');
  });
};
