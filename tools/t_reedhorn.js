// 확성기는 빈 박자를 명중으로 세지 않는다. 마지막 발목의 주름과 손의 소리굽쇠는 따로 떨어진다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('한울','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','cancel','stop','calm','auto','lite','off','shield',
      'clean','immune','strong','expire','swap','hide','dead','win','reset','boss'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const base=D.wiUlt('inumaki',big),inherit=mode==='inherit'||mode==='live',key=inherit?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel];
      let u,m,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'inumaki',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:71,hall:true,live:inherit});
        m=d.sim;u=side>0?d.A:d.B;rows=D.ARENA.map;
        m.moveTo(side>0?d.B:d.A,u.x+side*3,u.y);
      }else{
        const s=D.skillSample('arc',D.WI.inumaki,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      }
      u.face=side;u.busy=0;u.hp=Math.ceil(u.mhp*.37);u.gauge=u.uc=100;u.cd={};u.mmp=u.mp=999;
      if(inherit)u.skills=[key];
      const foes=m.live(side>0?'enemy':'ally'),f=foes[0];
      foes.forEach(o=>{o.mhp=o.hp=200000;});
      if(mode==='shield')f.buffs.shd={p:1e6,mx:1e6,t:40};
      if(mode==='boss')f.role='boss';
      if(mode==='strong')f.st.mark={t:20,p:37,by:'other'};
      if(mode==='immune')f.fx={immune:{slow:true}};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      v.W=cv.width=256;v.H=cv.height=192;v.k=v.spd=1;v.cam={x:0,y:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.calmN=mode==='calm';v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(m.cast(u,key,null,!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.voice,w=v.vu[f.id],actor=v.vu[u.id],pack=v.skfx.filter(p=>p.a===a);
      check(a&&c.id===base&&a.big===big&&a.times.length===(big?6:3)&&D.SKFX[base].motion,'박자');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<rgba.length;i+=4)sum+=rgba[i]*(i%1531+1);
        return sum;
      }
      const horn=()=>paint(()=>pack.filter(p=>v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const gear=(step=0,pose='')=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
      const first=horn(),hits=[];
      check(!!first===(mode!=='off')&&!gear(),'첫 준비');
      u.veil=true;check(!horn(),'시전자 숨기기');u.veil=false;
      for(let j=1;j<=68;j++){
        if(mode==='cancel'&&j===1||mode==='stop'&&j===10)u.dead=true;
        const dt=mode==='batch'&&j===1?1.8:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();const ev=m.drain();
        if(mode==='clean'&&ev.some(e=>e.last)){f.st={};ev.push({t:'cleanse',id:f.id});}
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.05001,'소리 시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
        }
        v.handle(ev);v.skFrame(dt);
        if(j===1&&first&&!a.cut&&mode!=='batch')check((first===horn())===v.calmN,'동작 줄이기');
        if(a.cut)check(!a.end&&!horn()&&!actor.cast&&!actor.skp&&!v.ultDim&&!v.scenes.length,'중단');
        check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.join()===hits[i].join()),'실제 명중');
        if(!a.end)check(!a.slow.length&&!a.mark.length,'마지막 전');
        if(mode==='full'&&ev.some(e=>e.last)){
          check(horn()&&a.end.at===v.gclk,'마지막 파열');
          if(big){
            const p=v.scenes[0],tail=t=>paint(()=>p.motion(g,p,t,v));
            check(tail(.22)&&tail(.22)!==tail(.64),'울림 조각');
          }
        }
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx,'그림 예산');
      }
      const cancel=mode==='cancel'||mode==='stop';
      check(a.cut===cancel&&hits.length===(cancel?(mode==='stop'?1:0):big?6:3),'타수 '+hits.length);
      check(!horn()&&!v.skSeq[c.qid]&&!v.scenes.length,'마무리');
      if(mode==='shield')check(!hits.some(row=>row.includes(f.id)),'보호막');
      if(mode==='full')check(hits.every(h=>h.length===4)&&a.slow.length===4&&a.mark.length===(big?4:0),'네 명 모두에게 마지막 효과 적용');
      const slow=!cancel&&!['immune','clean'].includes(mode),mark=big&&!cancel&&!['strong','clean'].includes(mode);
      check(slow===!!M.worn(v,w,'snare')&&mark===!!M.worn(v,w,'seam'),'상태 귀속');
      if(slow)check(w.snare.full===(big?8:6)*(mode==='boss'?.5:1),'둔화 시간');
      if(mark)check(w.seam.full===(mode==='boss'?4:8)&&f.st.mark.p===20,'표식');
      if(slow||mark){
        w.lunge=w.hit=null;
        if(['full','auto','lite','calm'].includes(mode)){
          const poses=[gear(),gear(1),gear(2)];f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());
          check(w.lunge,'공격');w.lunge.t=.5;poses.push(gear(0,'atk'));
          check(poses.every(Boolean)&&new Set(poses).size===(v.calmN?1:4),'양발과 평타');
        }
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<170;j++){m.tick(.05);m.drain();check(!!M.worn(v,w,'snare')===!!f.st.slow&&!!M.worn(v,w,'seam')===!!f.st.mark,'실제 만료');}
        }else if(mode==='dead')f.dead=true;
        else if(mode==='swap'){f.st.slow={...f.st.slow};if(mark)f.st.mark={...f.st.mark};}
        else if(mode==='win')m.result='win';
        else if(mode==='reset')v.skReset();
        else{
          if(mode==='hide'){f.veil=true;check(!gear(),'은신');f.veil=false;check(gear(),'복귀');}
          delete f.st.slow;check(!!gear()===mark,'발목만 해제');delete f.st.mark;
        }
        check(!gear()&&!w.snare&&!w.seam,'거두기');
      }
      count++;
    }
    return [count,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='88,0,0,true','풀무와 메아리, 전당과 계승, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'inumaki',[5,7,8,9,10,13,14,16,19,21,23,25],(mark,labels)=>{
    if(mark===21)L.assert(labels[0]==='4명 · 3타씩 · 4명 1칸 밀침'&&labels[1]==='4명 · 6타씩 · 4명 1칸 밀침','마지막 울림 '+labels);
  });
};
