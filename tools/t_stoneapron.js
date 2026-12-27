// 권율. 예고 뒤 여섯 돌과 열두 돌. 던지고 움직인 뒤의 방어와 처음 찍은 낙하지점을 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'gwonyul'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    function run(big,mode,right){
      const id=D.wiUlt('gwonyul',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('pike',D.WI.gwonyul,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      const team=m.live(u.side).filter(o=>o!==u),foes=m.live(right?'ally':'enemy');
      foes.forEach(o=>{o.gauge=mode==='empty'?0:90;if(mode==='boss')o.role='boss';});
      if(mode==='strong')team[0].buffs.def={p:99,t:12};
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
      v.handle(start);const c=v.skSeq[q],a=c.apron;
      check(a.big===big&&a.plan.length===(big?12:6)&&!a.taps.length&&!a.fin&&D.SKFX[id].motion,'첫 타격 전');
      check(a.plan[0]===start.find(e=>e.t==='mark').dur&&a.plan.at(-1)===e.dur,'예고와 마지막 돌');
      const target=[a.tx,a.ty,a.tiles].join();
      function draw(){
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const p of v.skfx)if(p.a===a){
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);n++;
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'중단 뒤 그림');
      }
      draw();
      let hits=0,beats=0;
      const dt=mode==='fast'?.25:.05,cancel=mode==='cancel';
      for(let i=1;i<=Math.ceil(4/dt);i++){
        if(cancel&&i===20)u.dead=true;
        if(mode==='move'&&i===20)m.moveTo(u,1,7);
        m.t=i*dt;m.seqTick(dt);const events=m.drain();
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
        beats+=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse')).length;
        hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
        check(a.taps.length===beats&&beats===a.plan.filter(t=>t<=(cancel?Math.min(m.t,.95):m.t)+1e-6).length,'돌의 시각 '+i);
        check(a.taps.reduce((n,b)=>n+b.hits.length,0)===hits,'피해 '+i);
        check(a.cut===(cancel&&i>=20),'중단');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.fin,'중단 뒤 자세');
        if(!a.fin)check(!a.def.length&&!a.slow.length&&!a.loss.length,'마지막 돌 전');
        if([1,2,6,14,18,21,31,37,51,54].includes(i)&&m.t<e.dur+.73)draw();
      }
      check(hits===beats*5&&target===[a.tx,a.ty,a.tiles].join(),'피해와 낙하지점 '+hits);
      if(!cancel){
        check(a.fin&&a.slow.length===5&&a.slow.every(o=>o.b===m.byId[o.id].st.slow),'둔화');
        check(a.loss.length===(big&&mode!=='empty'?5:0)&&a.loss.every(o=>o.n===(mode==='boss'?15:30)),'게이지');
        check(a.def.length===(mode==='move'?1:mode==='strong'?2:3)&&a.def.every(o=>o.b===m.byId[o.id].buffs.def&&o.b.p===(big?30:20)),'방어 '+a.def.length);
      }
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');count++;
    }
    for(const big of [false,true])for(const mode of ['full','auto','lite','calm','cancel','boss','empty','strong','fast','move','inherit'])
      for(const right of [false,true])run(big,mode,right);
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='44,0,true','예고와 착탄, 이동, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('gwonyul');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [6,9,14,20,25,31,36,40]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===31)L.assert(q.labels[0].includes('6타씩')&&q.labels[1].includes('12타씩')&&q.labels.every(t=>t.includes('5명 둔화')),'기본과 각성');
    await shot('apron-'+mark);
  }
};
