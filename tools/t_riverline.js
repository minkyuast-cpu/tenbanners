// 물길 길이, 돌진 끝, 처치 게이지와 방어 약화는 같은 박자의 실제 사건과 견준다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'inf',hero:'caesar'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    function run(big,mode,right){
      const id=D.wiUlt('caesar',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('inf',D.WI.caesar,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
      const foes=m.live('enemy');
      if(mode==='blocked'&&big){
        // 끝 칸의 적도 도감 표적처럼 버텨야 처치로 길이 열리지 않는다.
        const last=D.enemySpec('goblin',50,{x:9,y:4});
        last.hp=last.mhp*=8;m.add(last);
      }
      if(mode==='kill'||mode==='cap')foes[3].hp=1;
      if(mode==='edge'){
        foes.forEach((o,i)=>m.moveTo(o,i+4,1));
        m.moveTo(u,8,4);m.moveTo(foes[0],9,4);
      }
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();if(mode==='edge'){
        u.busy=0;check(m.cast(u,key,{x:9,y:4},true),'가장자리 시전');
      }else check(s.cast(),'시전');
      if(mode==='kill')u.gauge=0;
      if(mode==='cap')u.gauge=95;
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const c=v.skSeq[q],a=c.river;
      check(a.big===big&&!a.hits.length&&!a.gain&&!a.loss&&!a.land&&D.SKFX[id].motion,'발동 전');
      function draw(){
        g.clearRect(0,0,v.W,v.H);
        for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'중단 뒤 그림');
      }
      draw();
      let beats=0;
      for(let i=1;i<=48;i++){
        if(mode==='cancel'&&i===1)u.dead=true;
        if(mode==='miss'&&i===1)foes.forEach((o,j)=>m.moveTo(o,j+4,2));
        m.t=i/20;m.seqTick(.05);const events=m.drain();
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(.05);
        const beat=events.find(e=>e.qid===q&&e.t==='beat');
        if(beat){
          beats++;
          const hits=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0);
          const jump=events.find(e=>e.t==='leap'&&e.id===u.id&&e.dash);
          const gain=events.find(e=>e.t==='gauge'&&e.by===u.id&&e.id===u.id);
          check(a.hits.map(p=>p.id).join()===hits.map(e=>e.id).join(),'맞은 적');
          check(a.hits.length===(mode==='miss'?0:mode==='edge'?1:mode==='blocked'&&big?6:5),'적 수 '+a.hits.length);
          check(a.len===16*beat.tiles.length,'강 너비 '+a.len);
          check(!!a.land===!!jump&&(!jump||a.land.join()===[16*jump.x+8,16*jump.y+8].join()),'내린 칸');
          if(mode==='blocked')check(!a.land&&u.x===3&&u.y===4,'빈 칸이 없으면 제자리');
          if(mode==='kill')check(a.land&&u.x===(big?9:7)&&u.y===4,'처치 뒤 가장 먼 빈 칸');
          if(a.land)check(a.land[0]===16*u.x+8&&a.land[1]===16*u.y+8,'그림과 실제 도착 칸');
          check(a.loss&&a.loss===u.buffs.def&&a.loss.p===-40,'방어 감소');
          check(a.gain===(gain?gain.v:0)&&a.gain===(mode==='cap'?5:mode==='kill'?big?40:30:0),'채운 양 '+a.gain);
          draw();
        }
        check(a.cut===(mode==='cancel'),'중단');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.mark,'중단 뒤 자세');
        if(i===2||a.mark&&m.t-a.mark<.85)draw();
      }
      check(beats===(mode==='cancel'?0:1)&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
      count++;
    }
    for(const big of [false,true])for(const mode of ['full','auto','lite','calm','cancel','blocked','kill','cap','edge','miss','inherit'])
      for(const right of [false,true])run(big,mode,right);
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='44,0,true','강과 방패, 돌진, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('caesar');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,6,8,9,11,13,15,17]){
    const fit=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return box.scrollWidth<=box.clientWidth+1;
    },mark-last);
    last=mark;L.assert(fit,'화면 너비 '+mark);
    await shot('river-'+mark);
  }
};
