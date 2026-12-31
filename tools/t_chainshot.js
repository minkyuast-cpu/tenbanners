// 갈고리의 위협과 총격을 구분하고, 포문마다 실제로 맞은 칸을 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mar',hero:'captainhook'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const frames=new Set();
    let count=0,paths=0,maxPaths=0;
    const begin=g.beginPath.bind(g),M=D.ultMotion;
    g.beginPath=()=>{paths++;begin();};
    const drawn=()=>g.getImageData(0,0,cv.width,cv.height).data.some(x=>x);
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
      const draw=(result=null)=>{
        m.result=result;paths=0;
        g.clearRect(0,0,v.W,v.H);let n=0;
        for(const f of v.skfx)if(f.a===a){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,112,80);n++;
        }
        check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(drawn()===(!a.cut&&!result),'그림과 중단 '+result);
        maxPaths=Math.max(maxPaths,paths);
        m.result=null;if(result)return;
        if(mode==='full'&&!right)frames.add(cv.toDataURL());
      };
      let hit=start.filter(e=>e.t==='hit'&&e.by===u.id).length;
      check(hit===0,'예고 중 피해 없음');
      const times=aw?[17,27,38,48]:[34,61],empty=mode==='empty',stop=mode==='cancel'?10:mode==='break'?times[0]+1:0;
      const scene=v.scenes.find(p=>p.qid===qid);
      if(mode==='full')check(scene&&scene.port===a,'각성 마무리와 시전 연결');
      const trace=(w,pose)=>{
        g.clearRect(0,0,cv.width,cv.height);
        M.drawTraces(g,w,v,64,56,'',pose,0,2);
        return drawn();
      };
      for(let i=1;i<=150;i++){
        if(i===stop)u.dead=true;
        if(mode==='evade'&&i===12)m.moveTo(foes[0],1,1);
        m.t=i/60;m.seqTick(1/60);const ev=m.drain();
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(1/60);
        if(i===6){
          check(a.fear.length===(empty?0:5)&&a.smoke.length===3,'적과 아군 약화 '+a.fear.length+' '+a.smoke.length);
          for(const id of a.fear.concat(a.smoke)){
            const w=v.vu[id],ally=w.u.side===u.side;
            const power=ally?(aw?-10:-15):(aw?-35:-25);
            check(w.u.buffs.atk.p===(w.u.role==='boss'?Math.round(power/2):power),'약화 수치');
            check(w.smudge&&w.smudge.a===a&&trace(w,'cast'),'갈고리와 화약 연기');
          }
        }
        const hits=ev.filter(e=>e.t==='hit'&&e.by===u.id),n=times.filter(j=>j<=i&&(!stop||j<stop)).length;
        hit+=hits.length;
        check(a.shots.length===n&&a.done===(n===times.length)&&a.cut===!!(stop&&i>=stop),'포문과 중단 '+i);
        if(!a.cut&&times.includes(i)){
          const pts=hits.map(e=>v.vu[e.id]).map(b=>[b.x*16+8,b.y*16+12]);
          check(pts.length===(empty?0:mode==='evade'?4:5)&&JSON.stringify(a.shots[n-1].hits)===JSON.stringify(pts),'명중 칸 '+i);
        }else check(!hits.length,'박자 밖의 타격 '+i);
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세와 조명');
        if([4,13,20,30,43,60].includes(i)||times.includes(i)){
          draw();draw('win');draw('lose');
        }
        if(aw&&i===85&&mode==='full'){
          for(const result of [null,'win','lose']){
            m.result=result;g.clearRect(0,0,v.W,v.H);
            scene.motion(g,scene,.52,v);check(drawn()===!result,'포격 뒤 닻과 승패');
          }
          m.result=null;
        }
      }
      check(hit===(empty?0:mode==='evade'?4:5)*(stop?times.filter(j=>j<stop).length:times.length)&&!v.skSeq[qid]&&!v.skfx.some(f=>f.a===a),'타격과 끝동작 정리');
      for(const id of a.fear.concat(a.smoke)){
        const w=v.vu[id];
        check(trace(w,'atk')===!a.cut,'약화 중 다음 공격');
        w.u.veil=true;check(!trace(w,'atk'),'숨은 대상');w.u.veil=false;
        if(mode==='full')w.u.buffs.atk={...w.u.buffs.atk};
        else if(mode==='lite')m.result='win';
        else w.u.buffs.atk.t=0;
        check(!trace(w,'atk')&&!w.smudge,'약화 교체와 만료, 승패');m.result=null;
      }
      count++;
    }
    for(const aw of [false,true])for(const mode of ['full','auto','lite','calm','boss','empty','cancel','inherit','break','evade'])
      for(const right of [false,true])run(aw,mode,right);
    return [count,frames.size,D.skfx.stat.err,save===JSON.stringify(D.G.save),maxPaths];
  });
  L.assert(report.slice(0,4).join()==='40,18,0,true'&&report[4]>0&&report[4]<40,'첫 시전과 중단, 보스, 빈 칸, 계승과 저장 '+report);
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
