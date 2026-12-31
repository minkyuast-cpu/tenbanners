// 연기를 마신 아군과 적, 포격 전에 피한 적을 실제 공격 약화와 피해 사건으로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'blackbeard'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0,paths=0,maxPaths=0;
    const beginPath=g.beginPath.bind(g);
    g.beginPath=()=>{paths++;beginPath();};
    const drawn=()=>g.getImageData(0,0,cv.width,cv.height).data.some(x=>x);
    function run(big,mode,right){
      const id=D.wiUlt('blackbeard',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('mar',D.WI.blackbeard,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      if(mode==='miss')m.live(right?'ally':'enemy').forEach((o,i)=>m.moveTo(o,i+1,1));
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const a=v.skSeq[q].keel;
      check(a.big===big&&!a.shots.length&&!a.weak.length&&a.fog===null&&D.SKFX[id].motion,'첫 타격 전');
      function draw(result){
        paths=0;m.result=result;
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const p of v.skfx)if(p.a===a){
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);n++;
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        maxPaths=Math.max(maxPaths,paths);
        check(drawn()===(!a.cut&&!result),'중단과 승패 뒤 그림 '+result);
        m.result=null;
      }
      draw();
      let shots=0,hits=[],weak=[];
      const far=m.live(right?'ally':'enemy').find(o=>o.x===7&&o.y===4);
      for(let i=1;i<=48;i++){
        if(mode==='cancel'&&i===(big?12:5))u.dead=true;
        if(mode==='evade'&&i===5)m.moveTo(far,9,1);
        m.t=i/20;m.seqTick(.05);
        // 한 화면에 연기와 강화가 차례로 들어오면 이미 강해진 발밑에는 연기가 없어야 한다.
        if(mode==='boost'&&i===2)m.cast(m.byId.test1,'attackUp',u,true);
        const events=m.drain();
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(.05);
        if(mode==='boost'&&i===2){
          const wake=v.skfx.find(p=>p.a===a&&p.k==='smokeWake');
          g.clearRect(0,0,v.W,v.H);D.skfx.KINDS.smokeWake.draw(g,wake,0,v.time,v);
          const smoke=o=>g.getImageData(o.x*16+6,o.y*16+12,4,4).data.some(x=>x);
          check(u.buffs.atk.p===30&&!smoke(u)&&smoke(m.byId.test1),'강화로 바뀐 아군의 연기');
        }
        shots+=events.filter(e=>e.qid===q&&e.i===1&&(e.t==='beat'||e.t==='ultPulse')).length;
        hits.push(...events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).map(e=>e.id));
        weak.push(...events.filter(e=>e.t==='buff'&&e.s==='atk'&&e.p<0).map(e=>e.id+' '+e.p));
        check(a.shots.length===shots&&a.shots.flatMap(t=>t.hits.map(w=>w.id)).join()===hits.join(),'포격 '+i);
        check(a.weak.map(w=>w.id+' '+w.p).join()===weak.join(),'공격 약화 '+i);
        check((a.fog!==null)===(i>=2),'연기 '+i);
        check(a.cut===(mode==='cancel'&&i>=(big?12:5)),'중단');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.fin,'중단 뒤 자세');
        if([2,4,6,8,10,12].includes(i)||big&&[17,21,24,28].includes(i)){
          draw();draw('win');draw('lose');
        }
      }
      const n=mode==='miss'?0:5;
      check(shots===(mode==='cancel'?(big?1:0):big?3:1)&&hits.length===(mode==='evade'?4:n)*shots,'포격 수 '+shots+' '+hits.length);
      check(a.weak.filter(w=>w.ally).length===3&&a.weak.length===n+3,'연기 범위 '+a.weak.length);
      check(a.weak.every(w=>w.p===(w.ally?(big?-10:-15):(big?-35:-25))),'아군과 적의 공격 약화');
      if(mode==='evade')check(a.weak.some(w=>w.id===far.id)&&!hits.includes(far.id),'피하기');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
      // 시전 그림이 끝나고 약해진 대상이 평타를 칠 때만 손끝에 검댕이 남는다.
      const w=v.vu.test1;
      function trace(){
        g.clearRect(0,0,v.W,v.H);
        D.ultMotion.drawTraces(g,w,v,40,40,'','atk',0,1);
        return drawn();
      }
      check(trace()===!a.cut,'마지막 포격 뒤 공격 약화');
      w.u.veil=true;check(!trace(),'숨은 대상');w.u.veil=false;
      check(trace()===!a.cut,'다시 나타난 대상');
      if(mode==='full')w.u.buffs.atk={...w.u.buffs.atk};
      else w.u.buffs.atk.t=0;
      check(!trace(),'다른 시전으로 바뀌거나 끝난 약화');
      count++;
    }
    for(const big of [false,true])for(const mode of ['full','auto','lite','calm','cancel','miss','evade','inherit','boost'])
      for(const right of [false,true])run(big,mode,right);
    if(maxPaths>=40||!maxPaths)throw Error('그림 경로 '+maxPaths);
    console.log('검은 수염 최대 그림 경로 '+maxPaths);
    if(!D.Audio.has('hf_gun'))throw Error('권총 소리');
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='36,0,true','포격, 공격 약화, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('blackbeard');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [4,6,9,12,16,19,22]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===16)L.assert(q.labels[0].includes('5명 명중')&&q.labels[1].includes('3타씩')&&q.labels.every(x=>x.includes('5명 공격 약화')),'기본과 각성');
    await shot('keel-'+mark);
  }
};
