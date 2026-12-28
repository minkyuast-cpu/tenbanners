// 발차기마다 실제 피해를 확인하고 아군 선택, 보호 교체와 혼자일 때의 방어를 따로 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'ran'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','empty','switch','batch','solo','dispel','dead','expire']){
        const id=D.wiUlt('ran',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('cle',D.WI.ran,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].knot,steps=v.skfx.filter(o=>o.a===a),w=v.vu[u.id];
        check(a.big===big&&!a.kicks.length&&steps.length===2&&D.SKFX[id].motion,'디딤과 차기');
        check(e.dur===(big?.94:.474),'시작과 끝');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(c=>c)===on,'그림 '+m.t);
        }
        function render(){
          for(const p of steps)draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),!a.cut);
        }
        render();check(!M.worn(v,w),'보호 전');
        const pals=m.units.filter(o=>o.side===u.side&&o!==u);
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='solo')pals.forEach(o=>o.dead=true);
        const pulses=[],delay=mode==='batch'?.55:0;
        let cover=null,def=0;
        for(let i=1;i<=53;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===7)u.dead=true;
          if(mode==='switch'&&i===3)pals[1].hp=1;
          if(mode==='flee'&&i===7)m.moveTo(foes[0],9,1);
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'))pulses.push([]);
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')pulses.at(-1).push(ev.id);
            if(ev.t==='wiMark'&&ev.k==='cover'&&ev.id===u.id)cover=ev.ids[0];
            if(ev.t==='buff'&&ev.s==='def'&&ev.id===u.id)def++;
          }
          check(JSON.stringify(pulses)===JSON.stringify(a.kicks.map(c=>c.hits.map(h=>h.id))),'피해 '+i);
          check((a.ally||null)===cover&&!!a.def===!!def,'보호 시작 '+i);
          check(!!M.worn(v,w)===(!u.dead&&!!(cover||def)),'보호띠 '+i);
          if(a.cut)check(a.end==null&&!v.ultDim&&!w.cast&&!v.scenes.length,'중단 뒤');
          if(i<=2||events.some(ev=>ev.qid===q))render();
          if(events.some(ev=>ev.qid===q&&ev.last)){
            check(a.end===v.gclk,'끝 박자');
            if(mode==='full'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v),f=m.byId[cover];
              draw(finish,true);const cv=f._wCv;
              f._wCv=null;draw(finish,false);f._wCv=cv;
            }
          }
        }
        const early=mode==='cancel',cut=mode==='cut';
        check(a.cut===(cut||early)&&pulses.length===(early?0:cut?big?3:1:big?7:3),'타격 수 '+pulses.length);
        if(!early){
          if(mode==='solo')check(!cover,'혼자');
          else check(cover===pals[+(mode==='switch')].id&&m.byId[cover]._wCv===a.cover,'다친 아군');
          if(mode==='flee')check(pulses.at(-1).length===2,'이탈');
        }
        check(def===+(!early&&big)&&!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
        if(!u.dead&&(cover||def)){
          const r=M.worn(v,w),f=m.byId[cover];check(r&&r.a===a,'시전 뒤에도 남은 띠');
          for(const step of [0,1,2]){
            if(f&&step===1){v.vu[cover].x=7;v.vu[cover].y=6;}
            w.lunge=step===2?{t:.41}:null;
            for(const front of [false,true])
              draw(()=>M.dress(g,r,w,v,88,72,front,'cle_6',step===2?'atk':'',step,1),true);
          }
          if(mode==='solo')delete u.buffs.def;
          else if(mode==='dead')f.dead=true;
          else if(mode==='expire')m.t=a.cover.t;
          else if(mode==='dispel')delete f._wCv;
          else f._wCv={by:u.id,t:m.t+12};
          check(!M.worn(v,w),'보호 종료');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='60,0,true','차기와 보호, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'ran',[5,6,7,8,10,13,14,17,22,29,36],(mark,labels)=>{
    if(mark===17)L.assert(labels[0].includes('3타씩')&&labels[1].includes('7타씩'),'세 번과 일곱 번');
  });
};
