// 기본 네 번과 각성 여덟 번의 인쇄. 한 번에 여러 신호를 받거나 중간에 끊겨도 다음 타격을 미리 그리지 않는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mag',hero:'sejong'});await L.closeAll(p);
  const result=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const seen=new Set(),counts={};
    function run(aw,mode,right){
      const id=D.wiUlt('sejong',aw),key=mode==='inherit'?D.ascUltSk(id):id,tag=key+' '+mode+(right?' 오른쪽':' 왼쪽');
      const w=D.WI.sejong,s=D.skillSample(w.cls,w,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      function check(x,msg){if(!x)throw Error(tag+' '+msg);}
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=230;v.H=cv.height=168;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'첫 시전');
      const start=m.drain(),qid=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const a=v.skSeq[qid].press;
      check(a.big===aw&&!a.n&&!a.gifts.length,'시전 전 빈 활자판');
      const readers=m.units.filter(o=>o.side===u.side&&!o.dead&&o!==u&&o.ult);
      check(a.ink.join()===readers.slice(0,8).map(o=>o.id).join(),'시전 직후 게이지');
      let n=0,hits=0,cut=false,last=false,draws=0;
      const boosted=new Set();
      const dt=mode==='batch'?.25:1/60;
      for(let i=0;i<3.6/dt;i++){
        if(mode==='cancel'&&n===1)u.dead=true;
        if(mode==='move'&&n===1&&!cut)u.x++;
        m.t+=dt;v.time+=dt;m.seqTick(dt);
        const events=m.drain();v.skClock();v.handle(events);v.skFrame(dt);
        let signal;
        for(const e of events){
          if(e.qid===qid&&(e.t==='ultPulse'||e.t==='beat')){n++;signal=e;last=!!e.last;}
          if(e.t==='hit'&&e.by===u.id)hits++;
          if(e.t==='buff'&&e.s==='atk'&&e.p>0)boosted.add(e.id);
          if(e.qid===qid&&e.t==='seqEnd'&&e.cancel)cut=true;
        }
        check(a.n===n&&a.fin===last&&a.cancel===cut,'박자와 중단');
        if(signal)check(a.marks.length===signal.ids.length&&a.marks.length>0,'명중한 적');
        if(!last)check(!a.gifts.length,'찍기 전에 나간 종이');
        if(last&&signal){
          const allies=m.units.filter(o=>o.side===u.side&&!o.dead&&(boosted.has(o.id)));
          check(a.gifts.length===allies.length&&a.gifts.every(id=>boosted.has(id)),'실제 받는 동료');
          check(boosted.size===(aw?3:0)&&Object.keys(a.red).length===boosted.size&&[...boosted].every(id=>a.red[id]),'공격 강화 인장');
          check(m.live(right?'ally':'enemy').every(x=>x.st.mark),'마지막 표식');
        }
        if(!signal&&!cut)continue;
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,44,95);draws++;
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        check(g.getImageData(0,0,230,168).data.some(x=>x)!==cut,'타격 그림');
        if(!cut&&mode==='full'&&!right)seen.add(cv.toDataURL());
      }
      check(draws&&n===(cut?1:aw?8:4)&&hits===n*5,'5명에게 같은 타수');
      check(cut===(mode==='cancel'||mode==='move')&&last!==cut&&!v.skSeq[qid]&&!v.skfx.some(f=>f.a===a),'끝동작 정리');
      counts[tag]=n;
    }
    for(const aw of [false,true])for(const mode of ['full','lite','auto','calm','batch','cancel','inherit',...(aw?['move']:[])])
      for(const right of [false,true])run(aw,mode,right);
    return [Object.keys(counts).length,seen.size,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='30,12,0,true','서른 장면과 열두 타격, 저장 유지 '+result.join());
  await p.evaluate(()=>{DS.skillPair('sejong');document.querySelector('.sg-pair [data-hold]').click();});
  for(const step of [6,10,15,19,24,28]){
    const pair=await p.evaluate(n=>{
      const box=document.querySelector('.sg-pair');
      while((window.nextPrint||0)<n){box.querySelector('[data-step]').click();window.nextPrint=(window.nextPrint||0)+1;}
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },step);
    L.assert(pair.fit,'화면 안 '+step);
    if(step===24)L.assert(pair.labels[0].includes('4타')&&pair.labels[1].includes('8타')&&pair.labels[1].includes('3명 공격 강화'),'도감 기본과 각성');
    await shot('ink'+step);
  }
};
