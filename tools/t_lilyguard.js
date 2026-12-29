// 한 박자에 두세 번 긋는 칼, 직선 끝의 빈 칸과 밀려난 사람의 실제 도착지를 각각 본다.
'use strict';
module.exports=async (page,shot,L)=>{
  const got=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const save=D.newSave('단비','inf'),before=JSON.stringify(save);
    let n=0;
    for(const big of [false,true])for(const sign of [1,-1])for(const mode of [
      'first','inherit','duel','live','still','small','auto','off','batch','cancel','break',
      'empty','blocked','boss','open','replaced','end','dead','veil','reset'
    ]){
      const id=D.wiUlt('chahaein',big),key=['inherit','live'].includes(mode)?D.ascUltSk(id):id;
      const check=(ok,s)=>{if(!ok)throw Error([key,mode,sign,s].join(' '));};
      const duel=mode==='duel'||mode==='live';
      let m,u,rows;
      if(duel){
        const spec={...D.arenaSpec(save,'h'),ult:id,wiShow:'chahaein',wiShowA:big};
        const game=D.arenaDuel(spec,spec,{seed:11,hall:true,hpk:6,live:mode==='live'});
        m=game.sim;rows=D.ARENA.map;u=sign===1?game.A:game.B;
        m.moveTo(game.A,4,4);m.moveTo(game.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const sample=D.skillSample('inf',D.WI.chahaein,key,true);
        m=sample.sim;u=m.byId[m.heroId];rows=sample.rows;
        if(sign<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(sign>0?'enemy':'ally');
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
      if(mode==='open'){foes.slice(1).forEach((o,i)=>m.moveTo(o,1,i+1));m.moveTo(foes[0],u.x+sign,u.y);}
      u.busy=0;u.face=sign;u.gauge=u.uc=100;u.mp=u.mmp=999;
      if(!v.map)v.setScene(m,{rows,seed:19,theme:'grass',pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.tele={};v.ultDim=null;v.sfx=()=>{};
      v.W=cv.width=256;v.H=cv.height=192;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=mode==='small';v.fxK=v.lite?.55:1;v.calmN=mode==='still';
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,{x:u.x+sign,y:u.y},mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.lily,plan=M.beatTimes(c.S),fx=v.skfx.filter(p=>p.a===a);
      const ink=draw=>{
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=px[i]*(1+i%1021);
        return sum;
      };
      const paint=layer=>ink(()=>{for(const p of fx)if(layer==null||p.L===layer)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const start=paint();
      check(c.id===id&&a.big===big&&a.s===sign&&!!start===(mode!=='off'),'첫 칼날');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,1,i+1));
      const taps=[],moved=[],def=[];
      let land=null;
      for(let i=1;i<=54;i++){
        if(mode==='cancel'&&i===1||mode==='break'&&i===8)u.dead=true;
        const dt=mode==='batch'&&i===1?1.95:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(plan[taps.length]-m.t)<.051,'시각');
            taps.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).push(h.id);
          if(h.t==='buff'&&h.s==='def'&&h.p<0)def.push(h.id);
          if(h.t==='leap'&&h.id===u.id&&h.dash)land=[h.x*16+8,h.y*16+8];
          const o=v.vu[h.id];
          if(h.t==='knock'&&(h.x!==o.x||h.y!==o.y))moved.push([h.id,h.x*16+8,h.y*16+9]);
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&start&&!a.cut&&mode!=='batch')check((paint()===start)===v.calmN,'손목');
        if(!a.end)check(!a.land&&!a.push.length&&!def.length,'이른 이동');
        if(mode==='first'&&ev.some(h=>h.last)){
          check(paint(1)&&(!a.land||paint(0)),'끝 칼날과 돌파 자국');
          check(def.length===4&&!a.push.length&&!land,'빈 곳으로만 밀기');
        }
      }
      check(a.taps.length===taps.length&&taps.every((x,j)=>a.taps[j].hits.join()===x.join()),'실제 타격');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!paint(),'동작 종료');
      n++;
      if(mode==='cancel'||mode==='break'){
        check(a.cut&&!a.end&&!land&&!def.length&&!v.ultDim,'중단');continue;
      }
      check(a.end&&taps.length===(big?16:8)&&a.notes.length===(big?6:4),'박자 수');
      check(JSON.stringify(moved)===JSON.stringify(a.push.map(o=>[o.id,o.tx,o.ty])),'밀어낸 위치');
      check(land?[a.land.x,a.land.y].join()===land.join():!a.land,'돌파 위치');
      if(mode==='boss')check(!a.land&&!moved.length,'막힌 길');
      if(mode==='open')check(land&&a.land.x===a.tx&&moved.length===(big?1:0),'끝까지 달리기');
      if(['empty','blocked'].includes(mode))check(!taps.flat().length,'빈 길과 보호막');
      if(!def.length)continue;
      const w=v.vu[def[0]],o=w.u,d=o.buffs.def;
      const trace=step=>ink(()=>M.drawTraces(g,w,v,48,46,'','',step,2));
      if(!duel)check(d.p===Math.round((big?-25:-20)/(mode==='boss'?2:1))&&d.t===(big?10:8),'방어 약화');
      check(M.worn(v,w,'splinter')&&trace(0),'갑옷');
      if(mode==='first'||mode==='still'){
        w.hit=w.lunge=null;
        const states=[trace(0),trace(1),trace(2)];w.hit={t:.5};states.push(trace(0));
        w.hit=null;w.lunge={t:.5};states.push(trace(0));
        check(new Set(states).size===(v.calmN?1:5),'걸음과 피격, 평타');
      }
      if(mode==='replaced')o.buffs.def={...d};
      else if(mode==='dead')o.dead=true;
      else if(mode==='end')m.result='win';
      else if(mode==='veil')o.veil=true;
      else if(mode==='reset')v.skReset();
      else d.t=0;
      check(!trace(0),'갑옷 회수');
    }
    return [n,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(got.join()==='80,0,0,true','검무와 백합, 밀기, 계승과 대결, 저장 '+got);
  await require('./skill-replay')(page,shot,L,'chahaein',[5,7,9,11,13,16,18,20,22,28],(mark,labels)=>{
    if(mark===28)L.assert(labels[0].includes('8타씩')&&labels[1].includes('16타씩'),'가속 여덟 타와 끝 박자 열여섯 타');
  });
};
