// 움직여도 남는 세 물줄기와 발을 따라가는 큰 물결. 상태를 걷은 대상과 기운을 받은 대상은 다를 수 있다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,X=D.skfx,M=D.ultMotion,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('물길','cle');
    const save=JSON.stringify(D.G.save);
    let n=0;
    for(const big of [false,true])for(const mode of ['first','inherit','clean','wash','empty','blocked','away','lite','low','calm','cancel','veil','batch']){
      const base=D.wiUlt('daewi',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const sample=D.skillSample('cle',D.WI.daewi,key,true),m=sample.sim,u=m.byId[m.heroId];
      const ally=m.live('ally').find(w=>w!==u),foes=m.live('enemy');
      const check=(ok,s)=>{if(!ok)throw Error([key,mode,s].join(' '));};
      if(mode==='wash'||mode==='away')ally.st.slow={p:10,t:4};
      if(mode==='empty')foes.forEach((f,i)=>m.moveTo(f,1,i+1));
      if(mode==='blocked')foes.forEach(f=>f.buffs.shd={p:1e6,t:3});
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.tele={};v.ultDim=null;v.spd=v.k=1;
      v.W=cv.width=208;v.H=cv.height=174;v.onScreen=()=>true;v.sfx=()=>{};
      v.calmN=mode==='calm';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(sample.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.sluice,fx=v.skfx.filter(e=>e.a===a),start=a.x;
      check(fx.length===2&&a.big===big&&!a.end,'첫 동작');
      const paint=()=>{
        g.clearRect(0,0,v.W,v.H);
        for(const p of fx)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=px[i]*(i%1031+1);
        return sum;
      };
      const opening=paint();check(opening,'준비');
      const hits=[],wash=[],gifts=[];
      for(let i=1;i<=49;i++){
        if(i===2&&mode==='cancel')u.dead=true;
        if(i===3&&mode==='away')m.moveTo(u,u.x-1,u.y);
        const dt=i===1&&mode==='batch'?1.6:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        for(const e of ev){
          if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid)hits.push([]);
          if(e.t==='hit'&&e.by===u.id&&e.type==='magic'&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='cleanse')wash.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v>0)gifts.push(e.id);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===5&&mode!=='cancel'&&mode!=='batch'){
          check((paint()===opening)===v.calmN,'준비와 솟구침');
          if(mode==='veil'){u.veil=true;check(!paint(),'숨기');u.veil=false;}
        }
        if(i===13&&mode==='away')check(a.x===start-(big?16:0),'판정 중심');
        if(ev.some(e=>e.last)&&!v.calmN)check(paint(),'마무리');
      }
      if(mode==='cancel')check(a.cut&&!a.end&&!a.taps.length&&!paint(),'시전 중단');
      else{
        check(a.end&&a.taps.length===(big?9:3)&&a.taps.length===hits.length,'타수');
        check(a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()),'피해가 난 곳');
        check(a.wash.join()===wash.join()&&a.gifts.join()===gifts.join(),'정화와 게이지');
        if(mode==='wash')check(a.wash.length===1&&a.wash[0]===ally.id&&!ally.st.slow,'둔화 해제');
        if(mode==='clean')check(!a.wash.length&&(big?a.gifts.length>0:!a.gifts.length),'깨끗한 아군');
        if(mode==='blocked'||mode==='empty')check(!hits.flat().length,'헛물');
        check(!paint(),'끝동작 이후');
      }
      check(!Object.keys(v.skSeq).length,'시전 기록 해제');
      n++;
    }
    return [n,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='26,0,0,true','샘과 물기둥의 판정과 정화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'daewi',[6,9,13,17,19,21,29],(mark,labels)=>{
    if(mark===29)L.assert(labels[0].includes('3타씩')&&labels[1].includes('9타씩'),'기본 세 타와 각성 아홉 타');
  });
};
