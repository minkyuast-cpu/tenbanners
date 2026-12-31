// 포탄은 시전자가 떠나도 겨눈 곳으로 떨어진다. 예고와 중단, 두 번의 여진, 대상이 비킨 뒤를 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cav',hero:'napoleon'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const frames=new Set();let count=0;
    function run(aw,mode,right){
      const id=D.wiUlt('napoleon',aw),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('cav',D.WI.napoleon,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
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
      v.handle(start);const c=v.skSeq[qid],a=c.battery;
      check(!a.taps.length&&!a.cut&&!a.end&&Math.abs(a.first-(aw?.846:.92))<1e-6&&a.big===aw&&a.s===(right?-1:1),'준비');
      const from=a.x;
      // 포탄과 숫자가 가리지 않는 바닥 그림에서만 안개와 일출을 확인한다.
      let fog;
      function dawn(i){
        if(!['full','auto','lite','calm'].includes(mode))return;
        if(i===2)fog=cv.toDataURL();
        if(i===14)check((fog===cv.toDataURL())===(mode==='calm'),'안개 흐름과 동작 줄이기');
        function span(y,h){
          const pixels=g.getImageData(0,y,v.W,h).data;
          let lo=v.W,hi=-1;
          for(let j=0;j<pixels.length;j+=4){
            if(pixels[j]>236&&pixels[j+1]>125&&pixels[j+2]<=pixels[j+1]&&pixels[j+3]>210){
              const x=j/4%v.W;lo=Math.min(lo,x);hi=Math.max(hi,x);
            }
          }
          return Math.max(0,hi+1-lo);
        }
        if(i===14||aw&&i===32)check(!span(0,32),'착탄 전과 남은 여진 동안 낮은 해');
        if(i===(aw?48:28))check(span(0,32)>=(aw?60:36),'마지막 박자의 큰 해');
        if(aw&&i===43&&mode!=='calm')check(span(69,13)>110,'마지막 여진의 양쪽 불길');
      }
      function draw(i){
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const f of v.skfx)if(f.a===a){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,104,72);n++;
          if(f.k==='np_dawn'){check(f.L===0&&n===1,'유닛 뒤의 해');dawn(i);}
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'그림과 중단');
        if(mode==='full'&&!right)frames.add(cv.toDataURL());
      }
      let hits=0,beats=0;
      for(let i=1;i<=64;i++){
        if(i===10){
          if(mode==='cancel')u.dead=true;
          if(mode==='move'){m.moveTo(u,u.x,3);v.vu[u.id]=v.mkVu(u,true);}
        }
        if(i===23){
          if(mode==='leave'){m.moveTo(enemy,4,1);v.vu[enemy.id]=v.mkVu(enemy,true);}
          if(mode==='late'&&aw)u.dead=true;
        }
        m.t=i/20;if(mode!=='batch'||i>=40)m.seqTick(mode==='batch'&&i===40?2:.05);
        const ev=m.drain();v.time=m.t;v.skClock();v.handle(ev);v.skFrame(.05);
        hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
        beats+=ev.filter(e=>e.qid===qid&&(e.t==='beat'||e.t==='ultPulse')).length;
        check(a.taps.length===beats&&a.taps.reduce((n,t)=>n+t.hits.length,0)===hits,'매 타격 '+i);
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세와 조명');
        if(!a.end)check(!a.slow.length&&!a.loss.length,'끝나기 전 효과');
        if(mode!=='cancel'&&mode!=='batch'){
          const expected=aw?Number(i>=17)+(mode==='late'?0:Number(i>=28)+Number(i>=39)):Number(i>=19);
          check(beats===expected&&a.x===from&&a.y===72,'낙하와 여진 '+[i,beats,expected]);
        }
        if([2,9,14,20,24,28,32].includes(i)||aw&&[40,43,48,52].includes(i))draw(i);
      }
      check(!v.skSeq[qid]&&!v.skfx.some(f=>f.a===a)&&!v.tele['q'+qid],'마무리 정리');
      if(mode==='cancel'||mode==='late'&&aw)check(a.cut&&!a.end&&beats===(mode==='late'?1:0),'중단');
      else{
        check(a.end&&!a.cut&&beats===(aw?3:1),'착탄과 여진');
        const n=aw&&mode==='leave'?4:5;
        check(a.slow.length===n&&a.loss.length===(mode==='empty'?0:n),'둔화와 감소 '+[a.slow.length,a.loss.length]);
        check(a.loss.every(e=>e.n===(aw?50:30)),'게이지 감소량');
        check(a.taps[0].hits.length===5&&a.taps[beats-1].hits.length===n,'비킨 상대 구분');
        if(mode==='full'){
          const units=a.slow.map(id=>v.vu[id]),trace=w=>D.ultMotion.worn(v,w,'snare');
          check(units.length===5&&units.every(w=>trace(w)?.a===a),'폭발 끝난 뒤에도 대상 추적');
          units[0].u.st.slow={...units[0].u.st.slow};
          units[1].u.st.slow.t=0;units[2].u.dead=true;delete units[3].u.st.slow;
          check(units.slice(0,4).every(w=>!trace(w))&&trace(units[4]),'폭발 교체·만료·사망·해제');
        }
        for(const t of ['beat','ultPulse','skill','seqEnd','zoneTick','atk']){
          c.readBeat(c,[{ids:[enemy.id]},{t},{t:'status',s:'slow',id:enemy.id}],0);
          check(a.slow.length===n,'다음 동작과 구분 '+t);
        }
      }
      count++;
    }
    for(const aw of [false,true])for(const mode of ['full','auto','lite','calm','move','leave','batch','empty','cancel','late','inherit'])
      for(const right of [false,true])run(aw,mode,right);
    return [count,frames.size,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='44,18,0,true','낙하, 중단, 이동, 게이지, 계승과 저장 '+report);
  await p.evaluate(()=>{DS.skillPair('napoleon');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [8,11,14,19,25,32]){
    const q=await p.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 안 '+mark);
    if(mark===25)L.assert(q.labels[0].includes('5명 명중')&&q.labels[1].includes('3타씩')&&q.labels.every(x=>x.includes('5명 둔화')),'착탄, 여진과 둔화');
    await shot('sun-'+mark);
  }
};
