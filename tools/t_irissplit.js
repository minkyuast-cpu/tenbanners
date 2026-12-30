// 한 번 모은 빛이 닿는 자리와, 거기서 다시 꺾이는 빛의 두 끝을 전투 사건과 직접 견준다.
'use strict';
module.exports=async(page,shot,L)=>{
  const results=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('가람','mag'),before=JSON.stringify(save);
    const modes=['full','inherit','arena','live','youth','elder','boss','shield','one','none','empty','partial','off','calm',
      'low','lite','manual','batch','first','late','dead','track','veil','vertical','omit','over','reset','next'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const base=D.wiUlt('merlin',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,why)=>{if(!ok)throw Error([key,side,mode,why].join(' '));};
      const sample=D.skillSample('mag',D.WI.merlin,key,true);
      let m=sample.sim,u=m.byId[m.heroId],f=m.live('enemy')[0];
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'merlin',wiShowA:big});
        const duel=D.arenaDuel(spec,spec,{seed:52,hall:true,hpk:5,live:mode==='live'});
        m=duel.sim;u=side>0?duel.A:duel.B;f=side>0?duel.B:duel.A;
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      if(mode==='vertical')m.moveTo(f,u.x,u.y+2*side);
      if(mode==='one'||mode==='none')m.live(f.side).slice(mode==='one'?2:1).forEach(o=>{m.unplace(o);o.dead=true;});
      Object.assign(u,{face:side,busy:0,uc:100,gauge:100,mp:999,mmp:999,cd:{}});
      if(mode==='live')u.skills=[key];
      if(mode==='youth'||mode==='elder')u.ageSt=mode;
      f.mhp=f.hp=1e6;f.gauge=mode==='empty'?0:mode==='partial'?13:100;
      if(mode==='boss')f.role='boss';
      if(mode==='shield')m.live(f.side).forEach(o=>o.buffs.shd={p:1e6,t:10});
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:44,pois:[],decor:[]});
      v.sim=m;v.skReset();v.tele={};v.vu={};v.ultDim=null;v.shake=v.time=0;v.sfxT={};v.sfx=()=>{};
      v.W=cv.width=224;v.H=cv.height=160;v.spd=v.k=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='manual'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,f,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.iris,fx=v.skfx.filter(p=>p.a===a),w=v.vu[f.id],duration=big?1.04:.92;
      check(c.id===base&&a===c.motionState&&a.big===big&&a.target===f.id&&D.SKFX[base].motion,'전용 등록');
      check(D.SKFX[base].own&&D.WI_HFX.merlin.cast===D.SKFX[base].cast&&D.WI_VFX.merlin.cast===D.SKFX[base].cast,'옛 그림과 교체');
      check(a.duration===duration&&c.S.eff[0].m===(big?4.5:3.6)&&c.S.eff[1].v===(big?-50:-40),'타격 시각과 피해');
      if(mode==='youth'||mode==='elder')check(a.power===(mode==='youth'?1.25:.75),'기세');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const d=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<d.length;i+=4)sum+=(d[i]+d[i+1]+d[i+3])*(i%1997+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=draw(),cancel=['first','late','dead'].includes(mode);
      check(!!start===(mode!=='off')&&fx.length===(mode==='off'?0:v.calmN?1:2),'첫 장면');
      v.skFrame(0);check(draw()===start,'일시 정지');
      u.veil=true;check(!draw(),'시전자 숨기기');u.veil=false;
      let loss=0,beats=0;const links=[],hits=[],blocks=[],frames=[];
      for(let j=1;j<=53;j++){
        if(j===1&&mode==='first'||j===17&&mode==='late')u.dead=true;
        if(j===10&&mode==='dead')f.dead=true;
        if(j===14&&mode==='track'){
          const prev=draw();m.moveTo(f,f.x,f.y-2);w.y=w.ty=f.y;check(draw()!==prev,'움직이는 적');
        }
        const dt=mode==='batch'&&j===1?1.2:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='gauge'&&e.t!=='chain');
        for(const e of ev){
          if(e.qid===c.qid&&e.t==='beat'){
            check(duration<=m.t+1e-6&&m.t<duration+dt+.00001&&e.ids.join()===f.id,'박자와 적');beats++;
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic')hits.push(e.id);
          if(e.t==='shd'&&e.v>0)blocks.push(e.id);
          if(e.t==='chain'&&e.id===u.id)links.push([e.a,e.b]);
          if(e.t==='gauge'&&e.by===u.id&&e.id===f.id)loss-=e.v;
        }
        if(mode==='next'&&beats&&ev.length)ev.push({t:'gauge',id:f.id,v:-2,by:u.id},{t:'chain',id:u.id,a:f.id,b:'u4'});
        v.handle(ev);v.skFrame(v.gdt);
        check(!M.worn(v,c.v)&&!w.traces,'남는 강화나 상태 없음');
        if(mode==='full'&&[3,9,15,18].includes(j))frames.push(draw());
        if(j===1&&!cancel&&start&&mode!=='batch')check((draw()===start)===v.calmN,'준비 동작');
        if(!beats){
          check(!a.end,'타격 전');
          if(a.cut)check(!draw()&&!v.scenes.length&&!v.ultDim&&!c.v.skp&&!c.v.cast,'시전 중단');
          continue;
        }
        if(!ev.length)continue;
        const b=a.end;
        check(b&&b.at===v.gclk&&b.id===f.id&&b.drain===loss,'실제 감소량');
        check(b.x===w.x*16+8&&b.y===w.y*16+6,'명중 위치');
        check(b.links.map(l=>[l.from.id,l.to.id]).join()===links.join(),'연쇄 경로');
        check(!!b.hit===hits.includes(f.id)&&!!b.block===blocks.includes(f.id),'첫 적의 방패');
        for(const l of b.links)check(!!l.hit===hits.includes(l.to.id)&&!!l.block===blocks.includes(l.to.id),'곁에 선 적의 방패');
        if(mode!=='off')check(draw(),'명중 장면');
        if(v.calmN)check(!v.scenes.length&&!v.shake,'동작 줄이기');
        if(mode==='over'){m.result='win';check(!draw(),'전투 끝');}
        if(mode==='reset'){v.skReset();check(!v.skfx.length&&!v.scenes.length,'초기화');}
        if(mode==='veil'){f.veil=true;check(!draw(),'적 숨기기');f.veil=false;}
        if(mode==='full'){
          const clk=v.gclk;v.gclk+=.23;
          const show=draw();check(show,'파편');
          w.y++;check(draw()===show,'맞은 자리 고정');w.y--;
          b.hit=false;check(draw()!==show,'맞은 뒤에만 열리는 틈');b.hit=true;
          b.drain=0;check(draw()!==show,'빠진 게이지 조각');b.drain=loss;
          v.lowFx=v.lite=true;check(draw()!==show,'자동 절약');
          v.skillPreview=true;check(draw()===show,'기술 구경');
          v.fxK=.55;check(draw()!==show,'직접 줄이기');
          v.gclk=clk;v.fxK=1;v.lowFx=v.lite=v.skillPreview=false;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.3)&&tail(.3)!==tail(.7),'접히는 유리');
            const edge=b.links.pop();v.gclk+=.23;check(draw()!==show,'실제 연쇄만');b.links.push(edge);v.gclk=clk;
          }
        }
      }
      count++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'그림 회수');
      if(cancel){check(a.cut&&!a.end&&!loss&&!beats&&!links.length,'중단');continue;}
      check(!a.cut&&a.end&&beats===1,'끝 박자');
      if(mode==='full'){
        check(frames.every(Boolean)&&new Set(frames).size===4,'빛 모으기와 발사');
        u.busy=0;u.gauge=100;m.attack(u,f);v.handle(m.drain());
        check(!draw()&&a.end.links.length===links.length,'다음 평타');
      }
      if(mode==='shield')check(blocks.length===1+links.length&&!hits.length,'피해 흡수');
      if(['full','one','none','omit'].includes(mode))check(links.length===(!big||['none','omit'].includes(mode)?0:mode==='one'?1:2),'연쇄 수');
      check(loss===(['empty','omit'].includes(mode)?0:mode==='partial'?13:(big?50:40)/(mode==='boss'?2:1)),'감소량 '+loss);
    }
    return [count,modes.length*4,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(results[0]===results[1]&&results.slice(2).join()==='0,0,true','두 빛과 유리 '+results);
  await require('./skill-replay')(page,shot,L,'merlin',[3,5,7,9,10,11,12,13,15,18,21]);
};
