// 예고 중 걸을 수 있는 기본기와 자리를 떠나면 끊기는 각성기. 판정과 발에 붙은 종을 별도로 비교한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const summary=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('한울','mag');
    const before=JSON.stringify(D.G.save);
    let n=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of [
      'full','inherit','batch','calm','low','lite','off','move','cancel','boss','immune','empty',
      'clean','replace','recast','veil','dead','expire','win','reset'
    ]){
      const base=D.wiUlt('elssa',big),id=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,s)=>{if(!ok)throw Error([id,enemy,mode,s].join(' '));};
      const sample=D.skillSample('mag',D.WI.elssa,id,true),m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy'),foe=foes[0];
      if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      if(mode==='boss')foe.role='boss';
      if(mode==='immune')foe.fx={immune:{slow:true}};
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:47,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      v.W=cv.width=192;v.H=cv.height=152;v.k=v.spd=1;v.cam={x:0,y:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.calmN=mode==='calm';
      v.lowFx=mode==='low';v.lite=mode==='lite';v.fxK=v.lite?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(sample.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.chimes,w=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
      const plan=M.beatTimes(c.S).map(t=>t+.5),hits=[],slide=[];
      check(c.id===base&&a.big===big&&a.wait===.5&&a.x===104&&a.y===72,'예고 칸');
      check(fx.length===(mode==='off'?0:2)&&M.solo.elssa&&D.SKFX[base].motion,'얼음판과 얼음 조각');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'붓 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<rgba.length;i+=4)sum+=(rgba[i]+rgba[i-1])*(i%1361+1);
        return sum;
      }
      const paint=L=>pixels(()=>fx.filter(p=>p.L===L&&v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=paint(0);check(!!first===(mode!=='off')&&!paint(1),'첫 얼음');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,1,1+i));
      for(let i=1;i<=76;i++){
        if(i===19&&mode==='cancel')u.dead=true;
        if(i===19&&mode==='move')m.moveTo(u,1,1);
        const dt=mode==='batch'&&i===1?2.2:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        if(mode==='clean'&&ev.some(h=>h.last)){foe.st={};ev.push({t:'cleanse',id:foe.id});}
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-plan[hits.length])<.05001,'타격 시각');
            hits.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.at(-1).push(h.id);
          if(h.t==='knock'&&(h.x!==v.vu[h.id].tx||h.y!==v.vu[h.id].ty))slide.push([h.id,h.x,h.y]);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===4&&first&&mode!=='batch')check((paint(0)===first)===v.calmN,'동작 줄이기');
        if(!a.end)check(!w.snare&&!a.skids.length,'일찍 붙은 종');
        if(a.cut&&i===19)check(!paint(0)&&!paint(1)&&!v.ultDim&&!v.scenes.length,'도중에 중단');
        if(mode==='full'&&ev.some(h=>h.last)){
          check(paint(0)&&paint(1)&&a.end.drain===(big?200:125),'얼음과 기운');
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.23)&&tail(.23)!==tail(.62),'뒤따르는 종');
          }
        }
      }
      n++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!paint(0)&&!paint(1),'마무리');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.join()===hits[i].join()),'매번 맞은 적');
      if(mode==='cancel'||big&&mode==='move'){
        check(a.cut&&hits.length===1&&!a.end&&!a.slow.length,'첫 타 뒤 중단');continue;
      }
      check(!a.cut&&a.end&&hits.length===(big?6:3),'타격 수');
      check(JSON.stringify(slide)===JSON.stringify(a.skids.map(h=>[h.id,(h.x+h.dx-8)/16,(h.y+h.dy-14)/16])),'실제 밀린 칸');
      const count=mode==='empty'?0:mode==='immune'||mode==='clean'?4:5;
      check(a.slow.length===count,'둔화 수 '+a.slow.length);
      for(const o of foes){
        const mark=M.worn(v,v.vu[o.id],'snare');
        check(!!mark===a.slow.includes(o.id),'발목의 종');
        if(mark)check(mark.full===(big?12:9)*(o.role==='boss'?.5:1),'둔화 시간');
      }
      if(!w.snare)continue;
      w.lunge=w.hit=null;
      const trace=(step=0)=>pixels(()=>M.drawTraces(g,w,v,96,76,'','',step,3));
      check(trace(),'발목');
      if(['full','calm','lite','low'].includes(mode)){
        const states=[trace(),trace(1),trace(2)];
        foe.gauge=100;foe.busy=0;m.attack(foe,u);v.handle(m.drain());w.lunge.t=.5;states.push(trace());
        w.lunge=null;m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());w.hit.t=.5;states.push(trace());
        check(new Set(states).size===(v.calmN?1:5),'걸음과 공격, 피격');
      }
      if(mode==='replace')foe.st.slow={...foe.st.slow};
      else if(mode==='recast')m.addStatus(foe,'slow',15,0,'other');
      else if(mode==='veil')foe.veil=true;
      else if(mode==='dead')foe.dead=true;
      else if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        for(let i=0;i<245;i++){
          m.tick(.05);m.drain();
          check(!!M.worn(v,w,'snare')===!!foe.st.slow,'둔화와 함께 만료');
        }
      }else delete foe.st.slow;
      check(!trace(),'종 회수');
    }
    return [n,X.stat.err,X.stat.over,JSON.stringify(D.G.save)===before];
  });
  L.assert(summary.join()==='80,0,0,true','엘사 타격, 이동, 둔화와 저장 '+summary);
  await require('./skill-replay')(page,shot,L,'elssa',[5,8,12,16,19,22,25,28,32],(mark,labels)=>{
    if(mark===32)L.assert(labels[0]==='5명 · 3타씩 · 5명 둔화'&&labels[1]==='5명 · 6타씩 · 4명 1칸 밀침','세 번과 여섯 번');
  });
};
