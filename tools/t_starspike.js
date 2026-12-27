// 다크 스피어와 봉인 해제. 예고 칸이 뜨고 마지막 박자가 오기 전에는 창이 닿지 않는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'sha',hero:'frank'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const frames=new Set();
    let count=0;
    function run(aw,mode,right){
      const id=D.wiUlt('frank',aw),key=mode==='inherit'?D.ascUltSk(id):id;
      const w=D.WI.frank,s=D.skillSample(w.cls,w,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      function check(x,msg){if(!x)throw Error([key,mode,right,msg].join(' '));}
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      const foes=m.live(right?'ally':'enemy');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=224;v.H=cv.height=152;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      foes.forEach(a=>{a.gauge=mode==='empty'?0:90;if(mode==='boss')a.role='boss';});
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'첫 시전');
      const start=m.drain(),qid=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const a=v.skSeq[qid].spike;
      const at=aw?.85:.65;
      check(a.big===aw&&a.span===at&&!a.hit&&!a.cut&&!a.spent.length,'예고 '+a.span);
      for(const t of ['beat','ultPulse','skill','seqEnd','zoneTick','atk']){
        const c=v.skSeq[qid];
        c.readBeat(c,[{}, {t}, {t:'status',s:'slow',id:foes[0].id}],0);
        check(!a.slow.length,'다음 동작과 구분 '+t);
      }
      const draw=()=>{
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const f of v.skfx)if(f.a===a){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,112,80);n++;
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'그림과 중단');
        if(mode==='full'&&!right)frames.add(cv.toDataURL());
      };
      let hit=start.filter(e=>e.t==='hit'&&e.by===u.id).length;
      check(hit===0,'예고 중 피해 없음');
      for(let i=1;i<=45;i++){
        if(mode==='cancel'&&i===5)u.dead=true;
        m.t=i/20;m.seqTick(.05);const ev=m.drain();
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(.05);
        for(const e of ev){
          if(e.t==='beat'&&e.qid===qid){
            check(i===Math.round(at*20)&&a.hit&&!a.cut,'낙하 시점 '+i);
            const used=ev.filter(o=>o.t==='gauge'&&o.by===u.id&&o.v<0);
            check(used.length===(mode==='empty'?0:5)&&used.map(o=>o.id).join()===a.spent.join(),'게이지 감소');
            check(a.mark.length===5&&a.slow.length===(aw?5:0),'표식과 둔화 '+a.mark.length+' '+a.slow.length);
          }
          if(e.t==='hit'&&e.by===u.id)hit++;
        }
        check(a.hit===(mode!=='cancel'&&i>=Math.round(at*20))&&a.cut===(mode==='cancel'&&i>=5),'타격 동기화 '+i);
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세와 조명');
        if([3,8,11,14,18,21].includes(i))draw();
      }
      check(hit===(mode==='cancel'?0:5)&&!v.skSeq[qid]&&!v.skfx.some(f=>f.a===a),'타격과 끝동작 정리');count++;
    }
    for(const aw of [false,true])for(const mode of ['full','auto','lite','calm','boss','empty','cancel','inherit'])
      for(const right of [false,true])run(aw,mode,right);
    return [count,frames.size,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='32,12,0,true','첫 시전과 중단, 보스, 게이지, 계승과 저장 '+report);
  await p.evaluate(()=>{DS.skillPair('frank');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,7,10,13,16,19]){
    const q=await p.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 안 '+mark);
    if(mark===16)L.assert(q.labels.length===2&&q.labels.every(t=>t.includes('5명 명중')&&t.includes('5명 표식')),'낙하와 표식');
    await shot('spike-'+mark);
  }
};
