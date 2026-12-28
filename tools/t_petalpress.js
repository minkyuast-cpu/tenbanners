// 첫 박자의 체질 처방과 해제, 이후에 커지는 회복을 각각 실제 판정과 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'tamayo'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),modes=['full','inherit','lite','auto','calm','clean','healthy','strong','replace','quick','atk','far','batch','cancel'];
    let checks=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('tamayo',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('mon',D.WI.tamayo,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const [patient,second]=m.live('ally').filter(o=>o!==u);
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,m.t,msg].join(' '));};
      if(mode==='quick')patient.cls='fly';
      if(mode==='atk')patient.cls='cle';
      if(mode==='strong')patient.buffs.def={p:80,t:10};
      if(mode==='healthy'){patient.hp=patient.mhp;second.hp=second.mhp;}
      if(mode!=='clean')patient.st.slow={t:10};
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:18,pois:[],decor:[]});
      v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:right?-24:0,y:0};
      v.onScreen=(x,y)=>mode!=='far'||x!==u.x||y!==u.y;v.sfx=()=>{};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);
      const a=v.skSeq[q].press,fx=v.skfx.find(f=>f.a===a);
      check(fx&&a.big===big&&a.count===(big?4:3)&&a.s===(right?-1:1)&&D.SKFX[id].motion,'약병');
      const doses=[],clean=[],gifts=[];
      function compare(events){
        for(const e of events){
          if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))doses.push({});
          const b=doses[doses.length-1];
          if(e.t==='heal'&&e.v>0&&!e.drain)b[e.id]=(b[e.id]||0)+e.v;
          if(e.t==='cleanse')clean.push(e.id);
          if(e.t==='buff'&&e.p>0)gifts.push([e.id,e.s]);
        }
        check(JSON.stringify(doses)===JSON.stringify(a.doses.map(b=>b.heals)),'박자별 회복량');
        check(JSON.stringify(gifts)===JSON.stringify(a.gifts.map(h=>[h.id,h.k]))&&a.clean.join()===clean.join(),'처방과 해제');
      }
      compare(start);
      check(doses.length===1&&Object.keys(doses[0]).length===(mode==='healthy'?0:2),'첫 회복');
      check(clean.length===(big&&mode!=='clean'?1:0),'첫 해제');
      check(gifts.length===(mode==='strong'?0:1),'받은 강화만');
      if(gifts.length)check(gifts[0][1]===(['quick','atk'].includes(mode)?mode:'def')&&a.gifts[0].buff.p===(big?30:20),'병과');
      if(mode==='replace')patient.buffs.def={p:80,t:10};
      function draw(){
        g.clearRect(0,0,v.W,v.H);D.skfx.KINDS[fx.k].draw(g,fx,fx.t/fx.dur,v.time,v);
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        return g.getImageData(0,0,v.W,v.H).data.some(x=>x);
      }
      check(draw(),'첫 박자 그림');
      if(['full','strong','replace'].includes(mode)){
        // 다음 박자 전에는 이미 지워진 강화나 더 센 가호를 바꾸지 못한 처방이 보이지 않는다.
        v.gclk=.51;
        draw();
        check(g.getImageData(patient.x*16,patient.y*16+14,16,10).data.some(x=>x)===(mode==='full'),'남은 처방');
        v.gclk=0;
      }
      let pending=[];
      for(let i=1;i<=80;i++){
        if(mode==='cancel'&&i===2)u.dead=true;
        m.t=i*.05;m.seqTick(.05);pending.push(...m.drain());
        if(mode==='batch'&&i<32)continue;
        const events=pending;pending=[];
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(v.gdt);
        if(!events.length)continue;
        compare(events);check(draw()===!a.cut,'중단 처리');
        if(mode==='full'&&big&&events.some(e=>e.t==='beat')){
          const p=v.scenes[0];g.clearRect(0,0,v.W,v.H);p.motion(g,p,.5,v);
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x),'네 송이 마무리');
        }
      }
      check(doses.length===(mode==='cancel'?1:a.count),'회복 횟수');
      if(mode==='full')check(doses.every((b,i)=>!i||b[patient.id]>doses[i-1][patient.id]),'점점 큰 회복');
      check(a.cut===(mode==='cancel')&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'남은 그림');
      if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세');
      checks++;
    }
    return [checks,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='56,0,true','회복과 체질 처방, 해제, 계승, 중단과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'tamayo',[5,8,12,15,18,22,25],(mark,labels)=>{
    if(mark===22)L.assert(labels.length===2&&labels.every((t,i)=>t.includes('2명 회복 · '+(3+i)+'회')&&t.includes('1명 방어 강화')),'두 모습 '+labels);
  });
};
