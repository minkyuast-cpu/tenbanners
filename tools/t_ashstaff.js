// 지팡이가 땅에 닿은 순간, 적별 밀림과 묶임, 아군별 보호와 실제 정화를 각각 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mag',hero:'gandalf'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0,peak=0,paths=0,lit=0;
    const begin=g.beginPath.bind(g);
    g.beginPath=function(){paths++;begin();};
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','boss','shield','cancel','walk','clear','replace','dirty','far']){
        const id=D.wiUlt('gandalf',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('mag',D.WI.gandalf,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy'),friends=m.live('ally');
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:6});
        if(mode==='dirty')friends[1].st.slow={t:6,p:25};
        if(mode==='far')friends.filter(o=>o!==u).forEach((o,j)=>m.moveTo(o,2,j+1));
        if(right)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.face=-1;});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].staff,w=v.vu[u.id];
        check(a.big===big&&a.wind===(big?.54:.16)&&!M.worn(v,w)&&D.SKFX[id].motion,'준비');
        function paint(all){
          paths=0;
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          if(all){
            if(big)M.solo.gandalf.draw(g,{staff:a},.4,v);
            const worn=!m.result&&M.worn(v,w);
            if(worn)M.dress(g,worn,w,v,88,78,true,'','',0,1);
          }
          peak=Math.max(peak,paths);
          check(paths<40,'경로 수 '+paths);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          return g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        }
        function finish(){
          const prev=m.result;
          for(const result of ['win','lose']){
            m.result=result;
            check(!paint(true),result+' 직후 남은 그림');
          }
          m.result=prev;
        }
        // 지팡이와 적을 빼고 양쪽 벽과 땅에 뻗은 빛의 너비를 잰다.
        function bright(x,y,dx,dy){
          const rgba=g.getImageData(x,y,dx,dy).data;
          for(let j=0;j<rgba.length;j+=4)
            if(rgba[j]>235&&rgba[j+1]>235&&rgba[j+2]>225&&rgba[j+3]>45)return true;
          return false;
        }
        function staff(){
          g.clearRect(0,0,v.W,v.H);
          for(const front of [false,true])M.dress(g,M.worn(v,w),w,v,48,64,front,'','',0,1);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'지팡이 복구');
          return cv.toDataURL();
        }
        check(paint(),'내리찍기 전');
        check(!bright(0,0,48,144)&&!bright(128,0,48,144),'찍기 전에 퍼진 빛');
        finish();
        const dt=mode==='batch'?.39:.025,hits=[],pushes=[],wards=[],clean=[],knots=[];
        let done=false,ended=false;
        // 긴 한 프레임에서도 연출 시계는 0.25초만 진행한다.
        for(let i=1;i*dt<(mode==='batch'?5.6:4.4);i++){
          if(i===2&&mode==='cancel')u.dead=true;
          if(i===3&&mode==='walk')foes.forEach((o,j)=>{m.moveTo(o,9,j+1);v.vu[o.id]=v.mkVu(o,true);});
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          for(const e of events){
            if(e.qid===q&&e.t==='beat'){
              check(!done&&m.t>=a.wind-1e-6&&m.t<a.wind+dt+1e-6,'충격 시점');done=true;
            }
            if(e.t==='buff'&&e.s==='shd')wards.push(e.id);
            if(e.t==='cleanse')clean.push(e.id);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')hits.push(e.id);
            if(e.t==='wiHold'&&e.by===u.id){
              check(e.dur===(big?2.5:2)/(mode==='boss'?2:1),'묶는 시간');
              knots.push([e.id,m.t+e.dur]);
            }
            if(e.t==='knock'){
              const z=v.vu[e.id];if(z.tx!==e.x||z.ty!==e.y)pushes.push([e.id,e.x-z.tx,e.y-z.ty]);
            }
          }
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          check(!!M.worn(v,w)===done&&done===(a.end!=null),'보호막 시점');
          if(a.cut)check(!paint()&&!v.ultDim&&!w.cast&&!v.scenes.length,'중단');
          if(done&&mode!=='batch'&&Math.abs(v.gclk-a.end-.2)<.001){
            check(paint(true),'장벽');
            check(bright(a.x-47,a.y-40,21,26)&&bright(a.x+26,a.y-40,21,26),'지팡이 양쪽의 장벽');
            check(bright(a.x-74,a.y-3,10,6)===big&&bright(a.x+64,a.y-3,10,6)===big,'각성의 흰 섬광');
            lit++;finish();
          }
          if(events.some(e=>e.t==='beat')){
            check(paint(true),'찍은 직후');finish();
            if(a.knots.length)check(!v.skfx.some(f=>f.k==='wi_bind'),'빈칸의 올가미 제거');
            for(const k of a.pushes){
              const z=v.vu[k.id];z.x=k.x+k.dx/2;z.y=k.y+k.dy/2;paint();z.x=k.x+k.dx;z.y=k.y+k.dy;
            }
          }
          if(knots.length&&m.t>=knots[0][1])check(!paint(),'묶임 해제 뒤');
          if(knots.length&&mode!=='batch'&&m.t>=knots[0][1]-.12&&!ended){
            check(paint(),'묶임 끝나기 전');finish();
            if(mode==='clear'){a.knots.forEach(k=>delete v.vu[k.id].u._wHoldT);check(!paint(),'풀린 뿌리');}
            ended=true;
          }
        }
        check(a.cut===(mode==='cancel')&&done!==a.cut,'한 번과 중단');
        check(a.hits.map(h=>h.id).join()===hits.join()&&a.wards.map(h=>h.id).join()===wards.join(),'명중과 보호');
        check(JSON.stringify(a.pushes.map(k=>[k.id,k.dx,k.dy]))===JSON.stringify(pushes),'밀림');
        check(JSON.stringify(a.knots.map(k=>[k.id,k.until]))===JSON.stringify(knots),'묶임');
        check(a.clean.join()===clean.join()&&clean.length===+(big&&mode==='dirty'),'상태 이상 해제');
        if(done){
          check(hits.length===(mode==='shield'||mode==='walk'?0:5)&&wards.length===(mode==='far'?1:3),'명중과 보호 수 '+hits.length+' '+wards.length);
          check(knots.length===(mode==='walk'?0:5)&&pushes.length===(mode==='walk'||mode==='boss'?0:4),'묶인 수와 밀린 수 '+knots.length+' '+pushes.length);
          const rest=staff();
          u.buffs.shd.p*=.25;check(staff()!==rest,'보호막이 약해진 뒤');
          w.lunge={t:.5};const dash=staff();w.lunge=null;
          w.hit={t:.5};const tuck=staff();w.hit=null;
          check((dash===tuck)===v.calmN,'찌르기와 맞기');
          if(mode==='replace')u.buffs.shd={p:100,t:4};else u.buffs.shd.p=0;
          check(!M.worn(v,w),'보호막 끝');
        }
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,lit,D.skfx.stat.err,save===JSON.stringify(D.G.save),peak];
  });
  L.assert(report.slice(0,4).join()==='56,48,0,true'&&report[4]<40,'물푸레나무 지팡이와 뿌리, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'gandalf',[5,6,7,8,9,10,12,14,18,28],(mark,labels)=>{
    if(mark===14)L.assert(labels.every(x=>x.includes('5명 명중')&&x.includes('4명 2칸 밀침')),'다섯 명 명중, 실제로 밀린 네 명');
  });
};
