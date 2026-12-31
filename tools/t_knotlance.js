// 실제로 맞은 차례와 방어가 깎인 적, 강적의 절반 효과, 약화를 풀자마자 사라지는 방패를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'alexander'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    function run(big,mode,right){
      const id=D.wiUlt('alexander',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('cav',D.WI.alexander,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);
      const c=v.skSeq[q],a=c.knot,target=m.sq.find(o=>o.id===q).tgt;
      check(a.big===big&&a.tid===target.id&&!a.taps.length&&D.SKFX[id].motion,'첫 타격 전');
      if(mode==='boss')target.role='boss';
      target.gauge=mode==='clear'?0:mode==='low'?11:100;
      function draw(onlyEdge){
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const p of v.skfx)if(p.a===a&&(!onlyEdge||p.k==='knotEdge')){
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);n++;
        }
        check(n===(onlyEdge?1:2)&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const visible=g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        if(!onlyEdge)check(visible===!(a.cut||cleared),'중단과 약화 해제 뒤 그림');
        return visible;
      }
      // 바닥과 앞쪽을 따로 그려 매듭의 절단면과 말의 실루엣을 확인한다.
      function silhouette(kind){
        const p=v.skfx.find(p=>p.a===a&&p.k===kind),w=v.vu[target.id];
        g.clearRect(0,0,v.W,v.H);g.save();g.translate(v.W/2-w.x*16-8,v.H/2-w.y*16-8);
        D.skfx.KINDS[kind].draw(g,p,p.t/p.dur,v.time,v);g.restore();
        const data=g.getImageData(0,0,v.W,v.H).data;
        let upper=0,lower=0,seam=0,area=0;
        for(let i=3;i<data.length;i+=4)if(data[i]>90){
          const x=(i>>2)%v.W-v.W/2,y=Math.floor((i>>2)/v.W)-v.H/2;
          area++;
          if(y<-19)upper++;
          if(y>9)lower++;
          if(Math.abs(Math.sin(.58)*x+Math.cos(.58)*y)<4)seam++;
        }
        return {area,upper,lower,seam};
      }
      const hits=[],cancel=mode==='cancel'||mode==='lost';
      let loss=0,weak=0,cleared=false;
      draw();
      for(let i=1;i<=50;i++){
        if(i===7&&cancel)(mode==='lost'?target:u).dead=true;
        const dt=mode==='burst'?.2:.05;
        m.t=i*dt;m.seqTick(dt);const events=m.drain();
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
        for(const e of events){
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push(e.id);
          if(e.t==='buff'&&e.id===target.id&&e.s==='def'&&e.p<0)weak=-e.p;
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss=-e.v;
        }
        check(a.taps.filter(b=>b.hit).map(b=>b.id).join()===hits.join(),'타격 대상 '+i);
        check(a.weak===weak&&a.loss===loss,'약화 시점 '+i);
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.fin,'중단 뒤 자세');
        if(i===1||i===3||dt<.1&&[6,10,15,22].includes(i))draw();
        if(['full','lite','calm','auto'].includes(mode)){
          if(!big&&(i===5||i===15)){
            const k=silhouette('knotCharge');
            check(k.upper&&k.lower&&(i===5?k.seam>30:k.seam===0),'한 칼에 벌어진 매듭 '+i);
          }
          if(big&&i===20){
            const h=silhouette('knotEdge');
            check(a.taps.length===8&&!a.fin&&h.area>1250&&h.upper>150&&h.lower>25,'마지막 공격을 앞두고 일어선 군마');
          }
        }
        if(mode==='clear'&&!cleared&&a.fin&&v.gclk-a.mark>.44){
          check(draw(true),'방어 약화 표시');
          delete target.buffs.def;cleared=true;
          check(!draw(true),'약화 해제 뒤 방패');
        }
      }
      check(a.cut===cancel,'중단');
      if(cancel)check(hits.length>0&&hits.length<(big?9:4)&&!weak&&!loss,'중단 전 타격');
      else{
        check(a.fin&&hits.length===(big?9:4)&&hits.length===a.taps.length,'연타 수 '+hits.length);
        check(weak===(big?40:30)/(mode==='boss'?2:1),'방어 약화 '+weak);
        check(loss===(!big||mode==='clear'?0:mode==='low'?11:mode==='boss'?30:60),'게이지 감소 '+loss);
        if(mode==='clear')check(cleared,'약화 해제');
      }
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
      count++;
    }
    for(const big of [false,true])for(const mode of ['full','lite','auto','calm','cancel','boss','inherit','burst','lost','clear','low'])
      for(const right of [false,true])run(big,mode,right);
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='44,0,true','매듭과 긴 창, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('alexander');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [6,8,10,12,15,16,18,19]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===19)L.assert(q.labels[0].includes('4연타')&&q.labels[1].includes('9연타')&&q.labels.every(label=>label.includes('방어 약화')),'기본과 각성');
    await shot('lance-'+mark);
  }
};
