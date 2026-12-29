// 당근 펜이 들려준 한 마디. 깎인 게이지, 밀린 거리, 발목에 남은 테이프는 서로 다른 사건이다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','small','auto','still','out','batch','cut','lost','move','wall','half',
      'blocked','boss','empty','immune','strong','later','replace','expire','dead','win','gone','reset','cleanse'];
    let total=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('judy',big),key=['inherit','live'].includes(mode)?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel];
      let m,u,o,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'judy',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;o=side>0?d.B:d.A;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('arc',D.WI.judy,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        const foes=m.live('enemy');o=foes[0];
        if(mode==='wall'||mode==='half')m.moveTo(foes[1],o.x+(mode==='half'?2:1),o.y);
        if(side<0){
          m.units.forEach(z=>m.unplace(z));
          m.units.forEach(z=>{z.x=m.w-z.x-1;z.side=z.side==='ally'?'enemy':'ally';m.place(z);});
        }
      }
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=side;
      o.gauge=mode==='empty'?0:100;o.hp=o.mhp=1e5;o.face=-side;
      if(mode==='boss')o.role='boss';
      if(mode==='immune')o.fx={...o.fx,immune:{slow:1}};
      if(mode==='strong')o.st.slow={t:12,p:20,by:'other'};
      if(mode==='blocked')o.buffs.shd={p:1e6,t:20};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:42,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.sfxT={};v.ultDim=null;v.shake=v.time=0;v.liveDuel=mode==='live';
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='out';v.sfx=()=>{};v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';
      v.calmN=mode==='still';v.fxK=mode==='small'?.55:1;
      m.units.forEach(z=>v.vu[z.id]=v.mkVu(z,true));
      const w=v.vu[o.id],wear=()=>M.worn(v,w,'snare');
      m.drain();v.skClock();check(m.cast(u,key,o,mode!=='live'),'시전');
      if(mode==='move'){m.moveTo(o,u.x,u.y-1);m.emit({t:'move',id:o.id,x:o.x,y:o.y,dur:.36});}
      const ox=o.x,oy=o.y;
      if(mode==='batch'){m.t+=.43;m.seqTick(.43);v.skClock();}
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.voice,parts=v.skfx.filter(p=>p.a===a),span=big?.38:.12;
      check(c.id===id&&a.big===big&&a.target===o.id&&a.s===side&&D.SKFX[id].motion&&a.span===span,'두 동작과 겨눈 적');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복원');
        const pixels=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<pixels.length;i+=4)sum+=(pixels[i]+pixels[i+1]+pixels[i+3])*(i%4093+1);
        return sum;
      }
      const frame=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=frame(1);check(!!first===(mode!=='out'),'첫 펜');
      const cut=mode==='cut'||mode==='lost',caught=!['later','immune','strong'].includes(mode);
      let beats=0;
      for(let i=1;i<=42;i++){
        if(mode==='lost')o.dead=true;
        if(mode==='cut')u.dead=true;
        m.t+=.05;v.time=m.t;m.seqTick(.05);v.skClock();
        const ev=m.drain();
        if(mode==='later'){
          const status=ev.find(e=>e.t==='status'&&e.s==='slow');
          if(status)ev.push({...status});
        }
        v.handle(ev);v.skFrame(.05);
        if(i===1&&first&&!a.cut&&mode!=='batch')check((first===frame(1))===v.calmN,'펜의 기울기와 동작 줄이기');
        if(a.cut)check(!frame(0)&&!frame(1)&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!a.end&&!wear(),'중단 회수');
        if(!a.end)check(!wear()&&!frame(0),'명중 전 발목');
        if(!ev.some(e=>e.qid===c.qid&&e.last))continue;
        beats++;
        check(m.t>=span&&m.t<span+.051&&a.end.at===v.gclk,'명중 시각');
        check(!!a.end.hit===(mode!=='blocked')&&!!a.end.guard===(mode==='blocked'),'보호막과 명중');
        check(!!frame(0)===(!v.calmN&&mode!=='out'&&mode!=='blocked'),'지면 물결');
        if(v.calmN)check(!v.shake&&frame(1)===first,'축소 동작 고정');
        if(big&&['full','wall','half','boss','move'].includes(mode)){
          const scene=v.scenes[0],old=scene.t,end=t=>paint(()=>{scene.t=scene.before+scene.span*t;M.draw(v,g,0);scene.t=old;});
          const pushed=mode!=='wall'&&mode!=='boss';
          check(!!end(.28)===pushed&&(end(.28)!==end(.62))===pushed,'실제로 밀린 길의 소리');
          for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!end(.28),'장식 걷기');v[flag]=false;}
        }
        if(mode==='full'){
          const full=frame(1);w.y+=1.2;check(full&&frame(1)!==full,'움직이는 적을 따라가는 울림');w.y-=1.2;
          o.veil=true;check(!frame(0)&&!frame(1),'숨은 적');o.veil=false;
        }
      }
      check(a.cut===cut&&beats===(cut||mode==='batch'?0:1)&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      total++;if(cut)continue;
      const loss=mode==='empty'?0:(big?90:70)*(mode==='boss'?.5:1);
      check(a.end.drain===loss&&o.gauge===(mode==='empty'?0:100-loss),'실제로 깎인 게이지');
      const dist=!big||mode==='boss'||mode==='wall'?0:mode==='half'?1:2;
      check(Math.abs(o.x-ox)+Math.abs(o.y-oy)===dist&&a.end.dx===(o.x-ox)*16&&a.end.dy===(o.y-oy)*16,'밀린 칸');
      check(!!wear()===caught&&m.units.every(z=>z===o||!v.vu[z.id].snare),'실제 둔화만 표시');
      if(!caught)continue;
      const sign=o.st.slow,trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
      check(wear().a===a&&wear().full===sign.t&&sign.t===(big?10:8)*(mode==='boss'?.5:1),'남은 시간');
      w.hit=null;w.lunge=null;w.t=1;const idle=trace();
      w.t=.5;const left=trace('',1),right=trace('',2);w.t=1;
      o.busy=0;o.gauge=100;m.attack(o,u);v.handle(m.drain());check(w.lunge,'평타');
      w.lunge.t=.5;const attack=trace('atk');w.lunge=null;
      delete o.buffs.shd;m.hurt(o,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
      w.hit.t=.5;const hit=trace('hit');w.hit=null;
      check(idle&&new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'두 발과 무기에 끌리는 감개');
      o.veil=true;check(!trace(),'은신');o.veil=false;check(trace()===idle,'다시 등장');
      if(mode==='replace')o.st.slow={...sign};
      else if(mode==='expire'){m.tick(11);check(!o.st.slow,'둔화 만료');}
      else if(mode==='win')m.result='win';
      else if(mode==='dead')o.dead=true;
      else if(mode==='gone')w.gone=true;
      else if(mode==='reset')v.skReset();
      else if(mode==='cleanse')o.st={};
      else delete o.st.slow;
      check(!trace()&&!w.snare,'테이프 회수');
    }
    return [total,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='108,0,true','당근 펜과 녹음테이프, 전당과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'judy',[4,5,6,7,8,9,10,11,12,13,14,16,18,20,24,30],(n,labels)=>{
    if(n===30)L.assert(labels[0]==='1명 명중 · 1명 둔화'&&labels[1]==='1명 명중 · 2칸 밀침','한 명 둔화와 두 칸 밀침');
  });
};
