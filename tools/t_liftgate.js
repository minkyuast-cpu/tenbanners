// 두 번 울리는 성문과 바위가 실제로 세워지는 칸을 검사한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mag',hero:'jeongyakyong'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const frames=new Set(),begin=g.beginPath;let count=0,paths=0,peak=0;
    g.beginPath=function(){paths++;return begin.call(g);};
    function run(aw,mode,right){
      const id=D.wiUlt('jeongyakyong',aw),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('mag',D.WI.jeongyakyong,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(document.createElement('canvas'));
      function check(x,msg){if(!x)throw Error([key,mode,right,msg].join(' '));}
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      const foes=m.live(right?'ally':'enemy');
      if(right)m.moveTo(u,9,4);
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=v.g.canvas.width=cv.width=224;v.H=v.g.canvas.height=cv.height=152;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      foes.forEach(a=>{a.gauge=mode==='empty'?0:90;});
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'첫 시전');
      const start=m.drain(),qid=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const c=v.skSeq[qid],a=c.lift;
      check(!a.beats.length&&!a.cut&&!a.done&&Math.abs(a.first-(aw?.9404:.95))<1e-6&&a.big===aw,'준비');
      let wall,beats=0,hits=0;
      if(mode==='block'){
        m.block=m.block||new Uint8Array(m.w*m.h);
        for(const [x,y] of start.find(e=>e.t==='skill').tiles)m.block[y*m.w+x]=1;
      }
      for(let i=1;i<=62;i++){
        if(i===9&&mode==='cancel'||i===25&&mode==='late')u.dead=true;
        if(i===9&&mode==='move')m.moveTo(u,u.x,3);
        m.t=i/20;
        if(mode!=='batch'||i>=40)m.seqTick(mode==='batch'&&i===40?2:.05);
        const ev=m.drain();
        if(mode==='full')v.frame(.05,ev);
        else{v.time=m.t;v.skClock();v.handle(ev);v.skFrame(.05);}
        beats+=ev.filter(e=>e.qid===qid&&['beat','ultPulse'].includes(e.t)).length;
        hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
        wall=wall||ev.find(e=>e.t==='wiWall');
        check(beats===a.beats.length&&hits===a.beats.reduce((n,b)=>n+b.hits.length,0),'다시 본 타격 '+i);
        check(!!a.wall===!!wall,'바위가 남는 때');
        for(const o of foes){
          const snare=D.ultMotion.worn(v,v.vu[o.id],'snare');
          check(!!snare===!!(aw&&a.done&&o.st.slow),'둔화와 발의 추 '+i);
        }
        if(!['cancel','late','batch'].includes(mode))
          check(beats===Number(i>=19)+Number(aw&&i>=39),'낙하와 여진 '+i);
        if(mode==='full'&&i<(aw?50:31)||[4,11,16,20,23,34,41].includes(i)&&(aw||i<25)){
          paths=0;
          g.clearRect(0,0,v.W,v.H);let n=0;
          for(const f of v.skfx)if(f.a===a){
            D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,104,72);n++;
          }
          check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'중단 뒤 잔상 '+i);
          peak=Math.max(peak,paths);
          if(mode==='full'&&!right){
            frames.add(cv.toDataURL());
            for(const result of ['win','lose']){
              m.result=result;g.clearRect(0,0,v.W,v.H);
              for(const f of v.skfx)if(f.a===a||f.k==='wi_boulder')D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,104,72);
              check(!g.getImageData(0,0,v.W,v.H).data.some(x=>x),'승패 이후 잔상 '+i);
            }
            m.result=null;
          }
        }
      }
      const cut=mode==='cancel'||aw&&mode==='late';
      check(!v.skSeq[qid]&&!v.skfx.some(f=>f.a===a)&&!v.tele['q'+qid],'마무리');
      check(a.done===!cut&&a.cut===cut,'취소');
      if(cut||mode==='block')check(!wall,'빈자리 없음');
      else check(wall&&wall.dur===(aw?5:4)&&a.wall[0]===wall.x*16+8&&a.wall[1]===wall.y*16+8,'정확한 칸과 시간');
      if(mode==='full'){
        const stone=v.skfx.find(f=>f.k==='wi_boulder'),idx=wall.y*m.w+wall.x;
        check(stone&&stone.x===wall.x&&stone.y===wall.y&&m.block[idx],'길을 막은 칸');
        function rock(){
          g.clearRect(0,0,v.W,v.H);
          D.skfx.KINDS.wi_boulder.draw(g,stone,.5,v.time,v,104,72);
          return g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        }
        check(rock(),'막힌 칸의 바위');
        m.block[idx]=0;
        check(!rock(),'다시 열린 길');
      }
      if(aw&&mode==='full'){
        const o=foes.find(x=>x.st.slow),w=o&&v.vu[o.id];
        check(w&&w.snare,'각성 후속');
        o.st.slow={...o.st.slow};
        check(!D.ultMotion.worn(v,w,'snare'),'다른 둔화');
      }
      count++;
    }
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','block','auto','lite','calm','cancel','late','batch','inherit','move'])run(big,mode,right);
    return [count,frames.size,D.skfx.stat.err,JSON.stringify(D.G.save)===save,peak];
  });
  L.assert(report[0]===40&&report[1]>=10&&!report[2]&&report[3]&&report[4]<40,'낙하, 벽, 이동, 중단과 저장 '+report);
  await p.evaluate(()=>{DS.skillPair('jeongyakyong');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [8,11,14,19,25,32]){
    const q=await p.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 안 '+mark);
    if(mark===25)L.assert(q.labels[0].includes('2명 명중')&&q.labels[1].includes('2타씩')&&q.labels[1].includes('2명 둔화'),'착탄, 여진과 둔화');
    await shot('gate-'+mark);
  }
};
