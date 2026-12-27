// 명부의 패와 칼바람이 실제로 맞은 순서, 추격, 막힌 밀림과 중단을 따른다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'arc',hero:'haewonmaek'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    function run(big,mode,right){
      const id=D.wiUlt('haewonmaek',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('arc',D.WI.haewonmaek,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      m.units.forEach(o=>{o.gauge=100;});
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);
      const c=v.skSeq[q],a=c.seal,target=m.sq.find(o=>o.id===q).tgt;
      check(a.big===big&&!a.taps.length&&D.SKFX[id].motion,'첫 타격 전');
      if(mode==='chase')target.hp=1;
      if(mode==='boss')target.role='boss';
      function draw(){
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const p of v.skfx)if(p.a===a){
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);n++;
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'중단 뒤 그림');
      }
      const hits=[];
      let loss=0,slow=false,push=null;
      for(let i=1;i<=50;i++){
        if(mode==='cancel'&&i===7)u.dead=true;
        const dt=mode==='burst'?.2:.05;
        m.t=i*dt;m.seqTick(dt);const events=m.drain();
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
        for(const e of events){
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push(e.id);
          if(e.t==='status'&&e.s==='slow')slow=true;
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss=-e.v;
          if(e.t==='knock')push=[e.x*16+8,e.y*16+8];
        }
        check(a.taps.filter(b=>b.hit).map(b=>b.id).join()===hits.join(),'타격 대상 '+i);
        check(a.cut===(mode==='cancel'&&i>=7),'중단');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.fin,'중단 뒤 자세');
        if(i===1||i===3||dt<.1&&[7,10,15,22].includes(i))draw();
      }
      const last=a.taps[a.taps.length-1];
      if(mode==='cancel')check(hits.length>0&&hits.length<(big?12:4),'중단 전 타격');
      else{
        check(a.fin&&hits.length===(big?12:4)&&hits.length===a.taps.length,'연타 수 '+hits.length);
        check(!!last.slow===slow&&(last.loss||0)===loss,'둔화와 게이지');
        check((last.push||[]).join()===(push||[]).join(),'밀린 자리');
        if(mode==='full')check(slow&&loss===(big?90:70)&&!!push===big,'마지막 박자 '+[slow,loss,push]);
        if(mode==='boss')check(!push,'밀기 저항');
        if(mode==='chase')check(last.id!==target.id&&hits[0]===target.id,'추격');
      }
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
      count++;
    }
    for(const big of [false,true])for(const mode of ['full','lite','calm','cancel','boss','inherit','burst','chase'])
      if(big||mode!=='chase')for(const right of [false,true])run(big,mode,right);
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='30,0,true','명부와 칼바람, 추격, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('haewonmaek');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [6,8,10,12,15,19,22]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===19)L.assert(q.labels[0].includes('4연타')&&q.labels[1].includes('12연타')&&q.labels[1].includes('2칸 밀침'),'기본과 각성');
    await shot('seal-'+mark);
  }
};
