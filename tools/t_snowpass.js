// 가속 두 타, 각성 두 쌍. 한 번에 여러 신호를 받거나 중간에 끊겨도 다음 타격을 미리 그리지 않는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cav',hero:'mulan'});await L.closeAll(p);
  const result=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const seen=new Set(),counts={};
    function run(aw,mode,right){
      const id=D.wiUlt('mulan',aw),key=mode==='inherit'?D.ascUltSk(id):id,tag=key+' '+mode+(right?' 오른쪽':' 왼쪽');
      const w=D.WI.mulan,s=D.skillSample(w.cls,w,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      function check(x,msg){if(!x)throw Error(tag+' '+msg);}
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=230;v.H=cv.height=168;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'첫 시전');
      const start=m.drain(),qid=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const a=v.skSeq[qid].pass;
      check(a.big===aw&&a.len===(aw?112:96)&&!a.n,'거리');
      // 땅에 깐 설산과 눈더미만 떼서 본다. 유닛과 피해 숫자는 이 위에 남아야 한다.
      const fx=v.skfx.find(f=>f.a===a);
      check(fx.L===0,'사람 뒤에 눈사태');
      function render(at,angle=0){
        g.clearRect(0,0,cv.width,cv.height);
        D.skfx.KINDS[fx.k].draw(g,{a:{...a,r:angle}},0,0,{...v,gclk:at},110,95);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
      }
      function area(x,y,w,h){
        const pixels=g.getImageData(x,y,w,h).data;
        let count=0;
        for(let j=3;j<pixels.length;j+=4)if(pixels[j]>64)count++;
        return count;
      }
      if(mode==='full'){
        render(a.at+a.lead*.95);
        check(area(65,25,125,30)>200,'불화살이 닿을 높은 설산');
      }
      let n=0,hits=0,cut=false,last=false,draws=0;
      const dt=mode==='batch'?.25:1/60;
      for(let i=0;i<2.25/dt;i++){
        if(mode==='cancel'&&n===1)u.dead=true;
        m.t+=dt;v.time+=dt;m.seqTick(dt);
        const events=m.drain();v.skClock();v.handle(events);v.skFrame(dt);
        let signal;
        for(const e of events){
          if(e.qid===qid&&(e.t==='ultPulse'||e.t==='beat')){n++;signal=e;last=!!e.last;}
          if(e.t==='hit'&&e.by===u.id)hits++;
          if(e.qid===qid&&e.t==='seqEnd'&&e.cancel)cut=true;
        }
        check(a.n===n&&a.fin===last&&a.cancel===cut,'박자와 중단');
        if(signal)check(a.hits.length===signal.ids.length&&a.hits.length>0,'명중한 적');
        if(signal&&mode==='full'){
          const edge=right?110+a.len-30:110-a.len;
          render(v.gclk+(last?.22:0),right?0:Math.PI);
          const swept=area(edge,115,30,25);
          if(n===1)check(swept<50,'먼 칸에 눈더미가 먼저 닿지 않음');
          if(last)check(swept>130,'마지막 타격 뒤 먼 칸으로 눈더미가 밀림');
        }
        if(signal&&mode==='calm'){
          render(v.gclk+.01);
          const still=cv.toDataURL();
          render(v.gclk+.06);
          check(cv.toDataURL()===still,'동작 줄이기에서 눈과 말 정지');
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
      check(draws&&n===(cut?1:aw?4:2)&&hits===n*5,'5명에게 같은 타수');
      check(cut===(mode==='cancel')&&last!==cut&&!v.skSeq[qid]&&!v.skfx.some(f=>f.a===a),'끝동작 정리');
      counts[tag]=n;
    }
    for(const aw of [false,true])for(const mode of ['full','lite','auto','calm','batch','cancel','inherit'])
      for(const right of [false,true])run(aw,mode,right);
    return [Object.keys(counts).length,seen.size,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='28,6,0,true','스물여덟 장면과 여섯 타격, 저장 유지 '+result.join());
  await p.evaluate(()=>{DS.skillPair('mulan');document.querySelector('.sg-pair [data-hold]').click();});
  for(const step of [5,10,14,19]){
    const pair=await p.evaluate(n=>{
      const box=document.querySelector('.sg-pair');
      while((window.nextSnow||0)<n){box.querySelector('[data-step]').click();window.nextSnow=(window.nextSnow||0)+1;}
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },step);
    L.assert(pair.fit,'화면 안 '+step);
    if(step===19)L.assert(pair.labels[0].includes('2타')&&pair.labels[1].includes('4타'),'도감 기본과 각성');
    await shot('snow'+step);
  }
};
