// 주몽의 한 발. 시위를 놓기 전과 중단 뒤에는 화살이 따로 날아가지 않아야 한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('jumong',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('arc',D.WI.jumong,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy');
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='shield')foes[1].buffs.shd={p:99999,t:10};
      if(mode==='single')foes.slice(1).forEach((u,i)=>sim.moveTo(u,5+i,2));
      if(mode==='ally')foes[3].side=hero.side;
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].sunstring,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(arrowOnly=false){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a&&(!arrowOnly||f.k==='jumong_arrow'))D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      // 맨 앞 적에게 숫자가 뜬 뒤에도 금빛 촉과 화살대가 따로 읽혀야 한다.
      function gold(x,y,w,h){
        const data=g.getImageData(x,y,w,h).data;
        let n=0;
        for(let i=0;i<data.length;i+=4)if(data[i]>220&&data[i+1]>160&&data[i+3]>160)n++;
        return n;
      }
      function checkShot(){
        const x=a.x*16+8,y=a.y*16+5,clock=v.gclk;
        function at(d){v.gclk=a.release+d;draw(true);}
        if(!v.calmN){
          at(.05);
          check(!gold(x+80,y-12,18,24),'촉보다 앞선 마지막 칸의 깃');
        }
        at(.16);
        check(gold(x+10,y-2,65,4)>120,'한 줄을 꿰뚫는 금빛 화살대');
        check(gold(x+85,y-14,30,28)>(aw?110:70),'마지막 칸을 뚫고 나온 넓은 촉');
        check(!gold(x+32,y-32,80,14),'피해 숫자 자리');
        if(aw&&mode==='full'){
          at(.66);
          check(pixels(x+8),'깃이 걷힌 뒤의 해');
          const m=a.brands[2],w=v.vu[m.id];
          w.u.st.mark={...m.b};at(.66);
          check(!gold(w.x*16+2,w.y*16+11,12,12),'새 표식에 남은 옛 해');
          w.u.st.mark=m.b;
        }
        v.gclk=clock;
      }
      draw();check(pixels(0)&&!pixels(84)&&!a.shot&&!a.marks.length,'시위 밖의 화살');
      if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
      if(mode==='cancel')hero.dead=true;
      let n=0;
      for(let i=0;i<80;i++){
        const dt=mode==='batch'&&!i?.61:1/40;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.some(e=>e.t==='seqEnd'&&e.cancel)){
          draw();check(a.cut&&!pixels(0)&&!v.scenes.length,'중단');
        }
        if(!events.some(e=>e.t==='beat'&&e.sk===key))continue;
        n++;draw();
        const hits=events.filter(e=>e.t==='hit'&&(e.by===hero.id||mode==='ally'&&e.id===foes[3].id));
        const brands=events.filter(e=>e.t==='status'&&e.s==='mark');
        check(a.shot&&a.release===v.gclk&&pixels(0),'놓는 시각');
        check(a.marks.length===hits.length&&a.marks.every(m=>hits.some(h=>h.id===m.id)),'깃과 실제 피해');
        check(a.brands.length===brands.length&&a.brands.every(m=>brands.some(h=>h.id===m.id)),'표식');
        check(a.marks.length===(mode==='shield'?4:mode==='single'?1:5),'관통한 수');
        if(mode==='ally')check(a.marks.filter(m=>m.ally).length===1,'아군 한 명');
        if(mode==='single')check(a.instant&&a.marks[0].at===0,'한 명');
        if(['full','auto','lite','calm'].includes(mode))checkShot();
        if(mode==='full'&&!inherit){
          draw();
          check(a.marks.every((m,j)=>m.d===16*(1+j)&&Math.abs(m.at-.016*j)<.0001),'촉과 숫자의 시각');
          check(a.brands.length===(aw?5:0),'각성 표식');
          samples.add(cv.toDataURL());
        }
      }
      check(n===(mode==='cancel'?0:1)&&a.cut===(mode==='cancel'),'한 발');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      if(mode==='full'&&aw){
        const units=a.brands.map(b=>b.id).map(id=>v.vu[id]),trace=w=>D.ultMotion.worn(v,w,'seam');
        check(units.length===5&&units.every(w=>trace(w)?.a===a),'관통 끝난 뒤에도 대상 추적');
        units[0].u.st.mark={...units[0].u.st.mark};
        units[1].u.st.mark.t=0;units[2].u.dead=true;delete units[3].u.st.mark;
        check(units.slice(0,4).every(w=>!trace(w))&&trace(units[4]),'관통 교체·만료·사망·해제');
      }
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','shield','single','ally'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&!report.errors&&report.same,'시위·관통·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('jumong');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,7,9,11,15]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('jumong'+i);
    if(i===15)L.assert(data.lines[0].includes('5명 명중')&&data.lines[1].includes('5명 표식'),'관통과 표식');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
