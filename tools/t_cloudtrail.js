// 라듐 4타와 폴로늄 9타. 첫 적의 이동, 같은 순간에 들어온 타격, 빈 게이지와 중단을 나눠 본다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mag',hero:'curie'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const frames=new Set();let count=0;
    function run(aw,mode,right){
      const id=D.wiUlt('curie',aw),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('mag',D.WI.curie,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      function check(x,msg){if(!x)throw Error([key,mode,right,msg].join(' '));}
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      const foes=m.live(right?'ally':'enemy'),enemy=foes[0];
      if(right)m.moveTo(u,9,4);
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=224;v.H=cv.height=152;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      foes.forEach(a=>{a.gauge=mode==='empty'?0:90;});
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'첫 시전');
      const start=m.drain(),qid=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const c=v.skSeq[qid],a=c.trail;
      check(!a.taps.length&&!a.cut&&!a.fin&&a.big===aw&&a.sign===(right?-1:1),'준비');
      if(aw&&(mode==='full'||mode==='inherit')){
        // 유리 안의 색만 변하고 판이 멈춰 있던 경우를 두 방향에서 검사한다.
        const plate=D.ultMotion.solo.curie;
        for(const y of [34,112]){
          const edges=[.2,.47,.78].map(t=>{
            g.clearRect(0,0,v.W,v.H);
            plate.draw(g,{x:right?190:34,y},t,v);
            const px=g.getImageData(0,0,v.W,v.H).data;
            let sum=0,mass=0;
            for(let j=3;j<px.length;j+=4){mass+=px[j];sum+=px[j]*Math.floor(j/(v.W*4));}
            check(mass>0&&g.getTransform().isIdentity,'유리판 복원');
            return sum/mass;
          });
          const side=y===34?1:-1;
          check(side*(edges[1]-edges[0])>1&&side*(edges[2]-edges[1])>1,'유리판을 드는 방향');
        }
      }
      function draw(){
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const f of v.skfx)if(f.a===a){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,104,72);n++;
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'그림과 중단');
        if(mode==='full'&&!right)frames.add(cv.toDataURL());
      }
      let hits=0,beats=0;
      for(let i=1;i<=64;i++){
        if(i===10){
          if(mode==='cancel'){if(aw)u.dead=true;else m.moveTo(u,u.x,3);}
          if(mode==='follow'){m.moveTo(enemy,4,1);v.vu[enemy.id]=v.mkVu(enemy,true);}
        }
        m.t=i/20;if(mode!=='batch'||i>=36)m.seqTick(mode==='batch'&&i===36?1.8:.05);
        const ev=m.drain();v.time=m.t;v.skClock();v.handle(ev);v.skFrame(.05);
        hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
        beats+=ev.filter(e=>e.qid===qid&&(e.t==='beat'||e.t==='ultPulse')).length;
        check(a.taps.length===beats&&a.taps.reduce((n,t)=>n+t.hits.length,0)===hits,'매 타격 '+i);
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세와 조명');
        if(!a.fin)check(!a.poison.length&&!a.loss.length&&!a.tiles.length,'끝나기 전 효과');
        if([2,9,12,21,31,36,39].includes(i))draw();
      }
      check(!v.skSeq[qid]&&!v.skfx.some(f=>f.a===a),'마무리 정리');
      if(mode==='cancel')check(a.cut&&!a.fin&&beats===1,'중단');
      else{
        check(a.fin&&!a.cut&&beats===(aw?9:4),'연타');
        const n=!aw&&mode==='follow'?4:5;
        check(a.poison.length===n&&a.loss.length===(aw&&mode!=='empty'?n:0),'중독과 감소 '+[a.poison.length,a.loss.length]);
        check(a.tiles.length===(aw?5:13)&&a.seeds.length===(aw?5:0),'독이 남은 땅과 첫 타 '+[a.tiles.length,a.seeds.length]);
        if(mode==='follow')check(a.taps[beats-1].hits.some(h=>h[0]===72&&h[1]===25)===aw,'처음 맞은 적 따라가기');
        for(const t of ['beat','ultPulse','skill','seqEnd','zoneTick','atk']){
          c.readBeat(c,[{ids:[enemy.id]},{t},{t:'status',s:'poison',id:enemy.id}],0);
          check(a.poison.length===n,'다음 동작과 구분 '+t);
        }
      }
      count++;
    }
    for(const aw of [false,true])for(const mode of ['full','auto','lite','calm','follow','batch','empty','cancel','inherit'])
      for(const right of [false,true])run(aw,mode,right);
    return [count,frames.size,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='36,14,0,true','중단, 추적, 게이지, 계승과 저장 '+report);
  await p.evaluate(()=>{DS.skillPair('curie');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [6,10,16,20,23,28]){
    const q=await p.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 안 '+mark);
    if(mark===23)L.assert(q.labels[0].includes('4타씩')&&q.labels[1].includes('9타씩'),'기본과 각성의 연타');
    await shot('trail-'+mark);
  }
};
