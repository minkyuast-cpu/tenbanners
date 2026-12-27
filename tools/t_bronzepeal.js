// 종이 울리는 수와 실제 타격 수, 보호 대상과 방어가 붙은 시점을 한 타씩 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'samyeong'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    function run(big,mode,right){
      const id=D.wiUlt('samyeong',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('cle',D.WI.samyeong,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      const team=m.live(u.side).filter(o=>o!==u);
      if(mode==='alone')team.forEach(o=>{m.unplace(o);o.dead=true;});
      if(mode==='other')team[1].hp=1;
      if(mode==='miss')m.live(right?'ally':'enemy').slice(0,3).forEach((o,i)=>m.moveTo(o,9,i+1));
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const c=v.skSeq[q],a=c.peal;
      check(a.big===big&&!a.taps.length&&!a.link&&!a.def&&D.SKFX[id].motion,'첫 타격 전');
      function draw(){
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const p of v.skfx)if(p.a===a){
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);n++;
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'중단 뒤 그림');
      }
      draw();
      let beats=0,hits=0;
      for(let i=1;i<=48;i++){
        if(mode==='cancel'&&i===7)u.dead=true;
        m.t=i/20;m.seqTick(.05);const events=m.drain();
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(.05);
        beats+=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse')).length;
        hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
        check(a.taps.length===beats&&a.taps.reduce((n,b)=>n+b.hits.length,0)===hits,'타격 '+i);
        check(!!a.link===(mode!=='alone'&&beats>=(big?3:1)),'보호 시점 '+i);
        check(!!a.def===(big&&beats>=3),'방어 시점 '+i);
        if(a.link){
          const target=team[mode==='other'?1:0];
          check(a.link.id===target.id&&a.link.cv===target._wCv&&a.link.cv.by===u.id,'보호 대상');
        }
        check(a.cut===(mode==='cancel'&&i>=7),'중단');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.fin,'중단 뒤 자세');
        if([2,6,8,13,18,21].includes(i))draw();
      }
      check(beats===(mode==='cancel'?(big?3:1):(big?6:3))&&hits===(mode==='miss'?0:3*beats),'연타 수 '+beats+' '+hits);
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
      count++;
    }
    for(const big of [false,true])for(const mode of ['full','auto','lite','calm','cancel','alone','other','miss','inherit'])
      for(const right of [false,true])run(big,mode,right);
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='36,0,true','타격과 보호, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('samyeong');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,7,11,14,19,23]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===14)L.assert(q.labels[0].includes('3타씩')&&q.labels[1].includes('6타씩')&&q.labels[1].includes('방어 강화'),'기본과 각성');
    await shot('peal-'+mark);
  }
};
