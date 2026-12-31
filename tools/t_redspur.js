// 포위와 돌파를 전투 기록으로 구별하고 두 번째 공격이 실제로 닿은 적과 남은 게이지를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'lubu'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0,nets=0,dashes=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','line','blocked','boss','kill','miss','empty','lite','calm','auto','cancel']){
        const base=D.wiUlt('lubu',big),key=mode==='inherit'?D.ascUltSk(base):base;
        const s=D.skillSample('cav',D.WI.lubu,key,!['line','blocked'].includes(mode)),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
        const foes=m.live('enemy');
        if(mode==='empty')foes.forEach(o=>o.gauge=0);
        if(mode==='boss')foes[3].role='boss';
        if(mode==='kill')foes.forEach(o=>o.hp=1);
        if(mode==='blocked')for(let x=9;x<=10;x++){
          const last=D.enemySpec('goblin',50,{x,y:4});
          last.hp=last.mhp*=8;m.add(last);
        }
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          // 양쪽을 바꿀 때 길도 뒤집는다. 적 진영은 포위를 쓰지 않는다.
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=10-o.x;m.place(o);});
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;
        check(m.cast(u,key,{x:u.x+(right?-1:1),y:u.y},true),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const c=v.skSeq[q],a=c.spur,plan=m.sq.find(o=>o.id===q).ride;
        check(a.big===big&&a.wind===(big?.68:.32)&&!a.hits&&!a.mark&&!a.land&&D.SKFX[base].motion,'시전 직후');
        check(a.ring===!!(plan&&plan.kind==='net')&&a.r===(right?Math.PI:0),'방향과 포위');
        if(!a.ring)check(a.len===c.tiles.length*16,'돌파 거리');
        function draw(){
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'시전과 중단 '+m.t);
        }
        draw();
        // 땅의 포위 자국과 무관하게 공중에 적토마와 마지막 창날이 실제로 그려지는지 본다.
        function edge(){
          g.clearRect(0,0,v.W,v.H);
          const p=v.skfx.find(p=>p.a===a&&p.k==='spurEdge');
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'마무리 그림 복구');
          return g.getImageData(0,0,v.W,v.H).data;
        }
        let beats=0,still;
        for(let i=1;i<=45;i++){
          if(i===1&&mode==='cancel')u.dead=true;
          if(i===1&&mode==='miss')foes.forEach((o,j)=>m.moveTo(o,j+2,1));
          m.t=i/20;m.seqTick(.05);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(.05);
          const beat=events.find(e=>e.t==='beat'&&e.qid===q);
          if(beat){
            beats++;check(a.mark===v.gclk,'타격 시각');
            const hits=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0);
            const top=events.find(e=>e.t==='wiMore'&&e.k==='top'&&e.id===u.id);
            check(a.hits===hits.length&&(a.top&&a.top.id)===(top&&top.tid),'추가 타격');
            if(mode==='kill'||mode==='miss')check(!a.top,'두 번째 타격 없음');
            if(mode==='miss')check(!a.hits,'빈 땅');
            if(mode==='boss')check(a.top.id===foes[3].id,'강적 우선');
            for(const h of a.targets){
              check(h.n===hits.filter(e=>e.id===h.id).length,'실제 타격 수');
              const loss=events.find(e=>e.t==='gauge'&&e.id===h.id&&e.by===u.id&&e.v<0);
              check(h.loss===(loss?-loss.v:0),'게이지 감소');
              if(mode==='empty')check(!h.loss,'빈 게이지');
            }
            const net=events.find(e=>e.t==='ride'&&e.kind==='net'&&e.id===u.id);
            const jump=events.find(e=>e.t==='leap'&&e.dash&&e.id===u.id);
            check(a.net===!!net&&!!a.land===!!jump,'전법과 이동');
            if(net){nets++;check(!a.land&&a.ring&&net.to.join()===net.from.join(),'제자리 포위');}
            if(jump){dashes++;check(a.land.join()===[u.x*16+8,u.y*16+8].join(),'도착 칸');}
            if(mode==='blocked')check(!a.land&&!a.net,'막힌 길');
          }
          check(a.cut===(mode==='cancel'),'중단');
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.mark,'중단 뒤 자세');
          if(i===2||beat||a.mark!=null&&m.t-a.mark<.35)draw();
          if(a.mark==null)continue;
          const frame=Math.round((v.gclk-a.mark)*20);
          if(frame===4){
            const data=edge();let body=0;
            for(let j=0;j<data.length;j+=4)
              if(data[j]===49&&data[j+1]===9&&data[j+2]===24&&data[j+3]===255)body++;
            check(a.hits?body>140:body===0,'적토마 실루엣 '+body);
            if(v.calmN)still=data;
          }
          if(frame===5&&still)check(edge().every((b,j)=>b===still[j]),'동작 줄이기에서 멈춘 적토마');
          if(frame===13){
            const data=edge(),follow=!!a.top&&!v.calmN;
            let area=0;
            for(let j=3;j<data.length;j+=4)if(data[j]>120)area++;
            check(follow?area>120:area===0,'추가 타격에만 휘어 베기와 내려찍기 '+area);
            if(big&&follow)check(data[((a.top.y-6)*v.W+a.top.x)*4+3]===255,'강적에게 꽂힌 창');
          }
        }
        check(beats===(mode==='cancel'?0:1)&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save),nets>0,dashes>0];
  });
  L.assert(report.join()==='48,0,true,true,true','포위, 돌파, 추가 타격, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('lubu');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,7,8,10,11,12,14,16,18,20]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===16)L.assert(q.labels.every(t=>t.includes('4명')&&t.includes('2타')),'포위와 두 번 맞은 적');
    await shot('spur-'+mark);
  }
};
