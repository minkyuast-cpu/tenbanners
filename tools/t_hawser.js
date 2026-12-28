// 작살이 걸리는 박자와 표식이 붙는 박자를 따로 센다. 막힌 길, 큰 적과 중단 시에는 줄이 적을 끌지 않는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'blackmanta'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','boss','block','partial','late','immune','clear','move','lost','long']){
        const id=D.wiUlt('blackmanta',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('mar',D.WI.blackmanta,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const z=m.live('enemy')[0],foe=m.live('enemy')[3];
        if(mode==='boss')z.role='boss';
        if(mode==='immune')z.fx={immune:{mark:1}};
        if(mode==='long'){m.moveTo(foe,8,6);m.moveTo(z,big?9:8,4);}
        if(right){
          // 편뿐 아니라 날아가는 방향도 뒤집는다.
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';});
          const x=u.x;m.moveTo(u,z.x,z.y-2);m.moveTo(z,x,z.y);m.moveTo(u,u.x,z.y);
        }
        if(mode==='block'||mode==='partial')m.moveTo(foe,z.x+(right?1:-1)*(mode==='block'?1:2),z.y);
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].hawser;
        check(a.big===big&&a.tid===z.id&&a.teeth===(big?5:2)&&!a.taps.length&&D.SKFX[id].motion,'시전 직후');
        const visible=()=>g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        function draw(show){
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(visible()===show,'작살과 빛 '+m.t+' '+show);
        }
        draw(true);
        const dt=mode==='batch'?.32:.05,origin=z.x;
        let n=0,hits=0,marked=false,shift=0,cleared=false;
        for(let i=1;i*dt<4;i++){
          if(i===12&&mode==='move'||i===27&&mode==='late')m.moveTo(u,u.x,u.y-1);
          if(i===12&&mode==='lost')z.dead=true;
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))n++;
            if(e.t==='hit'&&e.by===u.id&&e.v>0)hits++;
            if(e.t==='knock'&&e.pull){
              check(n===a.teeth&&e.id===z.id,'끌어온 때');
              shift=Math.abs(e.x-origin);
              if(shift){
                check(a.pull.x===origin&&a.pull.tx===e.x&&a.pull.ty===e.y,'출발과 도착');
                const w=v.vu[z.id];
                w.x=(origin+e.x)/2;draw(true);w.x=e.x;
              }
            }
            if(e.t==='status'&&e.s==='mark'){marked=true;check(n===a.teeth*2&&e.id===z.id,'표식 시점');}
          }
          check(a.taps.length===n&&a.taps.filter(b=>b.hit).length===hits,'타격 수 '+i);
          check(a.taps.every((b,j)=>b.id===z.id&&b.beam===(j>=a.teeth)),'작살 뒤 붉은 빛');
          check(!!a.pull===!!shift&&!!a.sign===marked,'이동과 표식 '+i);
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤 자세');
          if((i===12&&mode==='lost')||events.some(e=>e.qid===q))draw(!a.cut&&!z.dead);
          if(mode==='clear'&&a.end!=null&&!cleared&&v.gclk-a.end>.42){
            draw(true);delete z.st.mark;draw(false);cleared=true;
          }
        }
        const early=mode==='move'||mode==='lost',cancel=early||mode==='late';
        check(a.cut===cancel&&hits===n&&(early?n>0&&n<a.teeth:cancel?n>a.teeth&&n<2*a.teeth:n===2*a.teeth),'중단과 연타 '+n);
        check(shift===(early||mode==='block'||mode==='boss'?0:mode==='partial'?1:mode==='long'?big?4:3:2),'끌어온 거리 '+shift);
        check(marked===(!cancel&&mode!=='immune')&&cleared===(mode==='clear'),'표식');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='60,0,true','작살줄과 붉은 빛, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'blackmanta',[6,9,12,15,17,20,23,25,28],(mark,labels)=>{
    if(mark===25)L.assert(labels[0].includes('4연타')&&labels[1].includes('10연타')&&labels.every(x=>x.includes('1명 끌어당김')),'작살과 붉은 빛');
  });
};
