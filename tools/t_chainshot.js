// 갈고리의 위협과 총격을 구분하고, 포문마다 실제로 맞은 칸을 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mar',hero:'captainhook'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const frames=new Set();
    let count=0;
    function run(aw,mode,right){
      const id=D.wiUlt('captainhook',aw),key=mode==='inherit'?D.ascUltSk(id):id;
      const w=D.WI.captainhook,s=D.skillSample(w.cls,w,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      function check(x,msg){if(!x)throw Error([key,mode,right,msg].join(' '));}
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      const foes=m.live(right?'ally':'enemy');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=224;v.H=cv.height=152;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      foes.forEach(a=>{if(mode==='boss')a.role='boss';});
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'첫 시전');
      const start=m.drain(),qid=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const a=v.skSeq[qid].port;
      check(a.big===aw&&!a.done&&!a.cut&&!a.shots.length,'예고');
      if(mode==='empty')foes.forEach(o=>{m.unplace(o);o.dead=true;});
      for(const t of ['beat','ultPulse','skill','seqEnd','zoneTick','atk']){
        const c=v.skSeq[qid];
        c.readBeat(c,[{}, {t}, {t:'buff',s:'atk',p:-40,id:foes[0].id}],0);
        check(!a.fear.length,'다음 동작과 구분 '+t);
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
      const times=aw?[17,27,38,48]:[34,61],empty=mode==='empty',stop=mode==='cancel';
      for(let i=1;i<=150;i++){
        if(stop&&i===10)u.dead=true;
        m.t=i/60;m.seqTick(1/60);const ev=m.drain();
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(1/60);
        if(i===6)check(a.fear.length===(empty?0:5)&&a.smoke.length===3,'적과 아군 약화 '+a.fear.length+' '+a.smoke.length);
        const hits=ev.filter(e=>e.t==='hit'&&e.by===u.id),n=stop?0:times.filter(j=>j<=i).length;
        hit+=hits.length;
        check(a.shots.length===n&&a.done===(n===times.length)&&a.cut===(stop&&i>=10),'포문과 중단 '+i);
        if(!stop&&times.includes(i)){
          const pts=hits.map(e=>v.vu[e.id]).map(b=>[b.x*16+8,b.y*16+12]);
          check(pts.length===(empty?0:5)&&JSON.stringify(a.shots[n-1].hits)===JSON.stringify(pts),'명중 칸 '+i);
        }else check(!hits.length,'박자 밖의 타격 '+i);
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세와 조명');
        if([4,13,20,30,43,60].includes(i))draw();
      }
      check(hit===(stop||empty?0:5*times.length)&&!v.skSeq[qid]&&!v.skfx.some(f=>f.a===a),'타격과 끝동작 정리');count++;
    }
    for(const aw of [false,true])for(const mode of ['full','auto','lite','calm','boss','empty','cancel','inherit'])
      for(const right of [false,true])run(aw,mode,right);
    return [count,frames.size,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='32,12,0,true','첫 시전과 중단, 보스, 빈 칸, 계승과 저장 '+report);
  await p.evaluate(()=>{DS.skillPair('captainhook');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,7,10,13,16,19]){
    const q=await p.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 안 '+mark);
    if(mark===16)L.assert(q.labels.length===2&&q.labels.every((t,i)=>t.includes(i?'4타씩':'2타씩')&&t.includes('5명 공격 약화')),'위협과 포격');
    await shot('port-'+mark);
  }
};
