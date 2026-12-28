// 수면 한 번과 가속 열 번을 실제 타격과 비교한다. 물은 시전이 아니라 마지막 공격 강화에 붙는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'inf',hero:'giyu'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','empty','move','batch','dispel']){
        const id=D.wiUlt('giyu',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('inf',D.WI.giyu,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].tide,blades=v.skfx.filter(o=>o.a===a),w=v.vu[u.id];
        check(a.big===big&&!a.cuts.length&&blades.length===2&&D.SKFX[id].motion,'수면과 칼');
        check(e.dur===(big?.74:.15)&&a.plan.length===(big?11:2)&&a.plan.at(-1)===e.dur,'시작과 끝');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(c=>c)===on,'그림 '+m.t);
        }
        function render(){
          for(const p of blades)draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),!a.cut);
        }
        render();check(!M.worn(v,w),'강화 전');
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        const pulses=[],marks=[],delay=mode==='batch'?.55:0;
        let buff=0;
        for(let i=1;i<=49;i++){
          if(mode==='cancel'&&i===2||mode==='cut'&&i===7)u.dead=true;
          if(mode==='move'&&i===2){m.moveTo(u,1,2);w.x=u.x;w.y=u.y;}
          if(mode==='flee'&&i===6)m.moveTo(foes[0],9,1);
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'))pulses.push([]);
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')pulses.at(-1).push(ev.id);
            if(ev.t==='status'&&ev.s==='mark')marks.push(ev.id);
            if(ev.t==='buff'&&ev.s==='atk'&&ev.id===u.id)buff++;
          }
          check(JSON.stringify(pulses)===JSON.stringify(a.cuts.map(c=>c.hits.map(h=>h.id))),'피해 '+i);
          check(marks.join()===a.marks.map(h=>h.id).join(),'표식');
          check(!!M.worn(v,w)===!!buff,'공격 강화 '+i);
          if(a.cut)check(a.end==null&&!v.ultDim&&!w.cast&&!v.scenes.length,'중단 뒤');
          if(i<=2||events.some(ev=>ev.qid===q))render();
          if(events.some(ev=>ev.qid===q&&ev.last)){
            check(a.end===v.gclk,'끝 박자');
            if(mode==='move')check(a.cuts.at(-1).x===24&&a.cuts.at(-1).y===42,'바뀐 중심');
            if(mode==='full'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
              draw(finish,true);
              for(const h of a.marks)delete m.byId[h.id].st.mark;
              draw(finish,false);
            }
          }
        }
        const cancel=mode==='cancel'||big&&mode==='cut';
        check(a.cut===cancel&&pulses.length===(mode==='cancel'?0:cancel?2:big?10:1),'타격 수 '+pulses.length);
        check(marks.length===(cancel||mode==='move'||mode==='empty'?0:mode==='flee'&&big?2:3),'표식 수 '+marks.length);
        check(buff===+(!cancel&&big)&&!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
        if(buff){
          const r=M.worn(v,w);check(r&&r.a===a&&u.buffs.atk.p===20,'연출 뒤에도 남은 물');
          const hands=[];
          for(const [act,pose,step] of [['rest','',0],['stride','',1],['strike','atk',0]]){
            w.lunge=pose?{t:.41}:null;
            for(const front of [false,true])
              draw(()=>M.dress(g,r,w,v,88,72,front,'inf_6#wi=giyu,wa=1,act='+act,pose,step,1),true);
            hands.push(a.grip.angle);
          }
          check(new Set(hands).size===3,'걷고 베는 손목');
          if(mode==='dispel')delete u.buffs.atk;
          else u.buffs.atk={p:20,t:10};
          check(!M.worn(v,w),'다른 강화로 교체');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='48,0,true','한 칼과 열 칼, 움직임, 표식과 공격 강화, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'giyu',[5,6,8,10,12,15,19,29,36],(mark,labels)=>{
    if(mark===15)L.assert(labels[0].includes('3명 명중')&&labels[1].includes('10타씩'),'세 명과 열 번');
  });
};
