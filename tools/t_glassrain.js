// 한 줄에 맞은 수와 박자, 발이 묶이고 표식이 찍힌 시점을 실제 전투 사건과 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'hela'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    function run(big,mode,right){
      const id=D.wiUlt('hela',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('sha',D.WI.hela,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      if(mode==='miss')m.live(right?'ally':'enemy').forEach((o,i)=>m.moveTo(o,i+1,1));
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const a=v.skSeq[q].rain;
      check(a.big===big&&!a.taps.length&&!a.marks.length&&D.SKFX[id].motion,'첫 타격 전');
      function draw(){
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const p of v.skfx)if(p.a===a){
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);n++;
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'중단 뒤 그림');
      }
      draw();
      let beats=0,hits=0,held=[],marked=[];
      for(let i=1;i<=48;i++){
        if(mode==='cancel'&&i===5)u.dead=true;
        m.t=i/20;m.seqTick(.05);const events=m.drain();
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(.05);
        beats+=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse')).length;
        hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
        held.push(...events.filter(e=>e.t==='wiHold'&&e.by===u.id).map(e=>e.id));
        marked.push(...events.filter(e=>e.t==='status'&&e.s==='mark').map(e=>e.id));
        check(a.taps.length===beats&&a.taps.reduce((n,b)=>n+b.hits.length,0)===hits,'타격 '+i);
        check(a.held.join()===held.join()&&a.marks.join()===marked.join(),'발 묶기와 표식 '+i);
        check(a.fin||(!held.length&&!marked.length),'끝나기 전');
        check(a.cut===(mode==='cancel'&&i>=5),'중단');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.fin,'중단 뒤 자세');
        if([2,4,6,8,10,12].includes(i)||big&&[17,21,24,28].includes(i))draw();
      }
      const n=mode==='miss'?0:5;
      check(beats===(mode==='cancel'?2:big?9:4)&&hits===n*beats,'연타 수 '+beats+' '+hits);
      check(a.marks.length===(a.cut?0:n)&&a.held.length===a.marks.length,'마지막 표식 '+a.marks.length);
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
      count++;
    }
    for(const big of [false,true])for(const mode of ['full','auto','lite','calm','cancel','miss','inherit'])
      for(const right of [false,true])run(big,mode,right);
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='28,0,true','칼 비, 표식, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('hela');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [4,6,8,12,16,19,22]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===16)L.assert(q.labels[0].includes('4타씩')&&q.labels[1].includes('9타씩')&&q.labels.every(x=>x.includes('5명 표식')),'기본과 각성');
    await shot('rain-'+mark);
  }
};
