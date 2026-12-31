// 서버나 원래 저장을 쓰지 않고 첫 시전과 중단, 계승한 양쪽의 그림까지 검사한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const progress=require('../docs/ultimate-progress.json');
  await L.newGame(p,{cls:'arc',hero:'robinhood'});await L.closeAll(p);
  const report=await p.evaluate(log=>{
    const D=DS,before=JSON.stringify(D.G.save),seen=new Set(),bad=[];
    for(const {id,version,cls} of log){
      if(seen.has(id)||D.WI[id]?.cls!==cls||!D.ultMotion.solo[id]||!D.NOTES.some(n=>n.ver===version))bad.push(id);
      seen.add(id);
    }
    const can=document.createElement('canvas'),g=can.getContext('2d',{willReadFrequently:true});
    can.width=212;can.height=164;
    const a=Object.keys(D.skfx.KINDS),kinds=new Set(),hits={},ends={};
    function replay(id,mode,side,inherit){
      const blade=id==='asura_dance',base=blade?id:D.wiUlt(id,true),key=inherit?D.ascUltSk(base):base;
      const w=D.WI[id],sample=D.skillSample(blade?'inf':w.cls,w,key,true),sim=sample.sim,u=sim.byId[sim.heroId];
      const v=new D.View(can);
      if(side){
        for(const z of sim.units)z.side=z.side==='enemy'?'ally':'enemy';
        u.face=-1;
      }
      if(mode==='chase')sim.units.find(z=>z.side!==u.side).hp=1;
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=can.width;v.H=can.height;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};v.spd=1;
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';
      v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(z=>v.vu[z.id]=v.mkVu(z,true));
      sim.drain();v.skClock();
      if(!sample.cast())throw Error('시전 '+key);
      const start=sim.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[e.qid],track=blade?c.asura:c.story;
      const count=[],targets=[];let countEnd=0;
      for(let i=0;i<84;i++){
        sim.t+=.033;v.time+=.033;sim.seqTick(.033);const events=sim.drain();
        v.skClock();v.handle(events);v.skFrame(.033);
        for(const b of events){
          if(b.t==='beat'&&b.sk===key){count.push(b.i);targets.push(b.ids[0]);}
        }
        if(mode==='cancel'&&count.length===1&&!track.cancel){
          v.handle([{t:'seqEnd',id:u.id,sk:key,qid:e.qid,cancel:true}]);
          if(!track.cancel||v.scenes.length)bad.push(key+' 중단');
        }
        for(const fx of v.skfx){
          if(!a.includes(fx.k)||! /^(asura|fox|oak|solEcho)/.test(fx.k))continue;
          kinds.add(fx.k);
          const isEnd=fx.k==='solEcho'||(fx.k==='asuraEdge'&&fx.fin)||fx.k==='foxWake'||(fx.k==='oakHit'&&fx.fin);
          if(isEnd&&(!count.length||count.length!==D.SKILLS[base].beats.length))bad.push(key+' 마지막 전');
          if(isEnd&&fx.k!=='solEcho')countEnd++;
          g.clearRect(0,0,can.width,can.height);
          D.skfx.KINDS[fx.k].draw(g,fx,fx.t/fx.dur,v.time,v,fx.x*16+8,fx.y*16+8);
          if(!g.getTransform().isIdentity||g.globalAlpha!==1)bad.push(key+' 그림 상태');
          if(fx.k==='asuraScript'){
            // 첫 타에 그림만 취소한 시험에서도 원래 모의전은 끝까지 흐른다. 글자 수는 첫 타에서 멈춰야 한다.
            const expected=mode==='cancel'?Math.min(1,count.length):count.length;
            if(fx.track.n!==expected||fx.L!==2)bad.push([mode,i,'검의 글자와 실제 타격',fx.track.n,expected,fx.L]);
            if(mode==='full'&&expected>0&&!g.getImageData(0,0,can.width,can.height).data.some(n=>n))bad.push('한자 표시 누락 '+expected);
            if(fx.track.cancel&&g.getImageData(0,0,can.width,can.height).data.some(n=>n))bad.push('중단된 검의 글자');
          }
          if(fx.k==='solEcho'&&fx.t>.2&&fx.t<.26){
            const lit=g.getImageData(0,0,can.width,can.height).data.some(n=>n);
            if(lit!==(mode==='auto'))bad.push(key+' 자동 절약 '+mode);
          }
        }
      }
      if(mode==='chase'&&(!track.chase||targets[0]===targets[1]))bad.push('추격');
      if((countEnd>0)!==(mode!=='cancel')||v.skfx.some(o=>/^(asura|fox|oak|solEcho)/.test(o.k)))bad.push(key+' 여운 '+mode);
      if(mode!=='cancel'&&count.length!==D.SKILLS[base].beats.length)bad.push(key+' 박자');
      hits[key]=count.length;ends[mode]=(ends[mode]||0)+1;
    }
    for(const id of ['robinhood','asura_dance']){      // sk2: 구미호는 새 장면이라 옛 여우 그림 검사에서 뺐다
      for(const mode of ['cancel','calm','lite','auto','full'])replay(id,mode,false,false);
      if(id!=='asura_dance')for(const side of [false,true])replay(id,'full',side,true);
    }
    replay('robinhood','chase',false,false);
    return {n:seen.size,total:D.WI_LIST.length,kinds:[...kinds],hits,ends,bad:bad.slice(0,10),errors:D.skfx.stat.err,same:before===JSON.stringify(D.G.save)};
  },progress);
  console.log(JSON.stringify(report));
  L.assert(report.total===390&&report.kinds.includes('asuraScript')&&report.n>=4&&!report.errors&&report.same&&!report.bad.length,'개별 명단과 양쪽 시전, 절약, 추격과 중단');
  for(const id of ['robinhood']){      // sk2: 구미호의 옛 각성 타수(9타)는 새 장면에 없다
    // 직전 창의 닫힘 애니메이션 복제본에는 클릭 처리기가 없다. 새로 연 도감만 멈춘다.
    await p.evaluate(id=>DS.skillPair(id).querySelector('[data-hold]').click(),id);
    await L.sleep(380);
    let prev=0;
    for(const i of [8,12,16,22]){
      const frame=await p.evaluate(n=>{
        const el=document.querySelector('.ov:not(.ghost) .sg-pair'),step=el.querySelector('[data-step]');
        if(step.hidden)throw Error('도감 일시 정지 실패');
        for(let j=0;j<n;j++)step.click();
        return {text:el.innerText,lines:[...el.querySelectorAll('small')].map(v=>v.innerText),ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i; L.assert(frame.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===12)L.assert(frame.lines[1].includes(id==='robinhood'?'2타':'9타'),'각성 명중 '+id);
      if(i===22)L.assert(frame.lines[0].includes(id==='robinhood'?'2명':'6타'),'기본 명중 '+id);
    }
    await p.locator('.ov:not(.ghost) .sg-pair [data-close]').tap();await L.sleep(360);
  }
};
