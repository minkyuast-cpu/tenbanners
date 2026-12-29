// 한 번과 세 번의 타격, 빈 갑옷과 쓰러진 적을 부른 자리를 따로 확인한다.
'use strict';
module.exports=async(page,shot,L,hero)=>{
  await L.newGame(page,{cls:'sha',hero});await L.closeAll(page);
  const report=await page.evaluate(hero=>{
    const shoal=hero==='frankenstein';
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let runs=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','cancel','fallen','miss','batch','move']){
        const id=D.wiUlt(hero,big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('sha',D.WI[hero],key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right)m.units.forEach(w=>w.side=w.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:45,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(w=>v.vu[w.id]=v.mkVu(w,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),qid=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const a=v.skSeq[qid][shoal?'shoal':'balance'],p=v.skfx.find(o=>o.a===a);
        check(a.big===big&&(shoal?a.times.length===(big?3:1):a.wind===(big?1.15:.12))&&p&&D.SKFX[id].motion,'시전');
        if(mode==='fallen')foes[3].dead=true;
        if(mode==='miss')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='move')m.moveTo(u,1,3);
        function draw(fn,visible){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(c=>c)===visible,'그림 '+m.t);
        }
        const parts=v.skfx.filter(f=>f.a===a);
        check(parts.length===(shoal?2:1),'겹');
        const render=()=>{for(const f of parts)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);};
        draw(render,true);
        let n=0,hits=[],raised=[];
        const delay=mode==='batch'?.65:0;
        for(let i=1;i<=59;i++){
          const dt=i===1?.05+delay:.05;
          if(mode==='cancel'&&i===2)u.dead=true;
          m.t=i*.05+delay;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          n+=ev.filter(e=>e.qid===qid&&(e.t==='beat'||e.t==='ultPulse')).length;
          hits.push(...ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).map(e=>e.id));
          raised.push(...ev.filter(e=>e.t==='wiRaise'&&e.id===u.id));
          check(a.beats.length===n&&a.beats.flatMap(b=>b.hits.map(h=>h.id)).join()===hits.join(),'박자 '+n+' '+hits);
          check(a.cut===(mode==='cancel'&&i>=2),'중단');
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
          if(i<=2||ev.some(e=>e.qid===qid))draw(render,!a.cut);
          if(!raised.length)check(a.raised==null,'소환 전');
          if(ev.some(e=>e.t==='wiRaise')){
            const r=raised[0],w=v.vu[r.tid];
            check(a.end===v.gclk&&a.raised===r.tid&&a.from===r.from&&w.u.side===u.side,'소환 위치');
            check(mode==='fallen'?a.from===foes[3].id:a.from==null,'소환한 대상');
            if(shoal){
              const M=D.ultMotion,gear=M.worn(v,w);
              check(gear&&gear.a===a&&!M.worn(v,v.vu[u.id]),'소환수의 턱');
              const wear=()=>{
                g.clearRect(0,0,192,144);
                for(const front of [false,true])M.dress(g,gear,w,v,84,76,front,'','',0,1);
                check(g.getTransform().isIdentity&&g.globalAlpha===1,'턱 복구');
                return cv.toDataURL();
              };
              const idle=wear();
              w.lunge={t:.5,dx:right?-1:1,dy:0};
              check((wear()===idle)===v.calmN,'공격 자세');
              w.lunge=null;
              w.u.veil=true;check(!M.worn(v,w),'숨기');w.u.veil=false;
              check(M.worn(v,w)===gear,'다시 보이기');
              if(mode==='fallen')w.u.dead=true;
              else if(mode==='move')w.u.owner='else';
              else if(mode==='batch'){m.result='win';draw(render,false);}
              else if(mode==='lite')w.u.life=0;
              else if(mode==='auto')w.gone=true;
              if(['fallen','move','batch','lite','auto'].includes(mode))check(!M.worn(v,w)&&!w.attire,'풀림');
              if(mode==='batch')m.result=null;
            }
            if(big&&mode==='full'){
              const scene=v.scenes[0],finish=()=>scene.motion(g,scene,.5,v);
              draw(finish,true);w.u.veil=true;draw(finish,false);
            }
          }
        }
        check(n===(a.cut?+big:big?3:1)&&hits.length===(mode==='miss'?0:2*n),'타격 수 '+hits.length);
        check(raised.length===(a.cut?0:1)&&!v.skSeq[qid]&&!v.scenes.length&&!v.skfx.includes(p),'마무리');
        runs++;
      }
    return [runs,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  },hero);
  L.assert(report.join()==='40,0,true',hero+' 소환, 중단, 계승, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,hero,[4,5,6,8,9,11,12,14,16,19,21,23,26],(mark,labels)=>{
    if(mark===19)L.assert(labels[0].includes('2명 명중')&&labels[1].includes('3타씩'),'한 번과 세 번');
  });
};
