// 적을 바꿔 쫓는 열 타와 열다섯 번째 한 방을 대조한다. 사슬이 닿아도 막힌 밀림과 화상은 남지 않아야 한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'gyomei'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','boss','block','shield','immune','clear','cancel','chase','near','walk']){
        const id=D.wiUlt('gyomei',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('cle',D.WI.gyomei,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy'),z=foes[0];
        if(mode==='boss')z.role='boss';
        if(mode==='immune')z.fx={immune:{burn:1}};
        if(mode==='shield')z.buffs.shd={p:1e6,t:6};
        if(mode==='chase')z.hp=1;
        if(right){
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';});
          m.moveTo(u,9,4);
        }
        if(mode==='block')m.moveTo(foes[1],z.x+(right?-1:1),z.y);
        if(mode==='near')m.moveTo(u,z.x+(right?1:-1),z.y);
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].orbit;
        check(a.big===big&&a.tid===z.id&&a.plan.length===(big?15:10)&&!a.taps.length&&D.SKFX[id].motion,'첫 타격 전');
        function draw(show){
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===show,'사슬과 철구 '+m.t+' '+show);
        }
        draw(true);
        const dt=mode==='batch'?.32:.025,targets=[],hits=[];
        let heavy=0,burn=false,cleared=false,done=false;
        for(let i=1;i*dt<3;i++){
          if(i===12&&mode==='cancel')u.dead=true;
          if(i===9&&mode==='walk'){m.moveTo(z,5,3);v.vu[z.id]=v.mkVu(z,true);}
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse')){
              targets.push(e.ids[0]);
              check(a.plan[targets.length-1]<=m.t+1e-6&&m.t-a.plan[targets.length-1]<dt+1e-6,'박자 '+targets.length);
              if(e.last)done=true;
            }
            if(e.t==='hit'&&e.by===u.id&&e.v>0){
              hits.push(e.id);
              if(e.heavy){heavy++;check(done&&big&&hits.length===15,'강타 시점');}
            }
            if(e.t==='status'&&e.s==='burn'){burn=true;check(done&&e.id===z.id,'화상 시점');}
            if(e.t==='knock'){
              check(done&&e.id===a.tid,'밀기 시점');
              if(a.push){
                const w=v.vu[e.id];check(a.push.tx===e.x&&a.push.ty===e.y,'밀린 자리');
                w.x=(w.x+e.x)/2;w.y=(w.y+e.y)/2;draw(true);w.x=e.x;w.y=e.y;
              }
            }
          }
          check(a.taps.map(b=>b.id).join()===targets.join()&&a.taps.every((b,j)=>b.axe===(j%2===1)),'겨눈 적과 무기');
          check(a.hits===hits.length&&a.taps.filter(b=>b.hit).map(b=>b.id).join()===hits.join(),'맞은 적');
          check(a.taps.filter(b=>b.heavy).length===heavy&&!!a.burn===burn,'강타와 화상');
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length&&!a.push,'중단 뒤 자세');
          if(events.some(e=>e.qid===q))draw(!a.cut);
          if(mode==='clear'&&burn&&!cleared&&v.gclk-a.end>.45){
            draw(true);delete z.st.burn;draw(false);cleared=true;
          }
        }
        const cancel=mode==='cancel'||big&&mode==='chase';
        check(a.cut===cancel&&done!==cancel&&(cancel?targets.length>0&&targets.length<a.plan.length:targets.length===a.plan.length),'타수와 중단');
        if(mode==='chase')check(hits[0]===z.id&&(big?hits.length===1:hits.slice(1).every(t=>t!==z.id)),'다음 적');
        check(heavy===+(big&&!cancel&&mode!=='shield')&&burn===(big&&!cancel&&mode!=='immune'),'마지막 강타와 화상');
        if(!cancel&&!['chase','walk'].includes(mode)){
          const move=a.push?a.push.tx-a.push.x:0;
          check(move===(mode==='block'||mode==='boss'?0:(right?-1:1)*(big?2:1)),'밀린 거리 '+move);
        }
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='60,0,true','사슬과 손도끼, 추격과 화상, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'gyomei',[5,7,9,12,14,16,17,18,19,21,24],(mark,labels)=>{
    if(mark===19)L.assert(labels[0].includes('10연타')&&labels[1].includes('15연타')&&labels.every((x,j)=>x.includes((j+1)+'칸 밀침')),'열 번과 열다섯 번');
  });
};
