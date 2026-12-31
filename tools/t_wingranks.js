// 즉시 돌파하는 한 자루와 가속하는 여덟 자루. 구출, 실제 오른 게이지와 표식, 막힌 길도 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'valkyrie'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0,saves=0,blocked=0,paths=0,peak=0;
    const begin=g.beginPath;
    g.beginPath=function(){paths++;begin.call(g);};
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','blocked','miss','immune','cap','lite','calm','auto','batch','cancel']){
        if(!big&&mode==='cancel')continue;
        const id=D.wiUlt('valkyrie',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('cav',D.WI.valkyrie,key,mode!=='blocked'),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy');
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
        if(mode==='miss')foes.forEach((o,i)=>m.moveTo(o,i+2,1));
        if(mode==='cap'||mode==='full')m.live('ally').forEach(o=>{if(o!==u)o.gauge=mode==='cap'?100:5;});
        if(mode==='blocked'){
          const o=D.enemySpec('goblin',50,{x:9,y:4});o.hp=o.mhp*=8;m.add(o);
        }
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=10-o.x;m.place(o);});
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;
        check(m.cast(u,key,{x:u.x+(right?-1:1),y:u.y},true),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skLast[u.id].ranks;
        check(a.big===big&&a.r===(right?Math.PI:0)&&a.len===96&&!!q===big&&D.SKFX[id].motion,'시전 직후');
        check(a.plan.length===(big?8:0)&&a.plan.every((t,i,l)=>!i||t>l[i-1]),'미리 본 박자');
        let n=0,hits=0,marks=[],gifts=[],jump,rescue;
        function verify(ev){
          for(const e of ev){
            if(e.t==='beat'||e.t==='ultPulse'||e.t==='skill'&&!e.qid)n++;
            if(e.t==='hit'&&e.by===u.id&&e.v>0)hits++;
            if(e.t==='status'&&e.s==='mark')marks.push(e.id);
            if(e.t==='gauge'&&e.v>0&&e.by===u.id)gifts.push([e.id,e.v]);
            if(e.t==='leap'&&e.dash&&e.id===u.id)jump=[e.x*16+8,e.y*16+13];
            if(e.t==='ride'&&e.kind==='save'&&e.id===u.id)rescue=e.aid;
          }
          check(a.taps.length===n&&a.taps.reduce((sum,b)=>sum+b.hits.length,0)===hits,'박자와 피해 '+n+' '+hits);
          check(a.marks.map(b=>b.id).join()===marks.join(),'표식');
          check(a.gifts.map(b=>[b.id,b.n]).join()===gifts.join(),'게이지');
          check(String(a.land)===String(jump)&&a.saved===rescue,'돌파와 구출');
          if(n<(big?8:1))check(a.end==null&&!marks.length&&!gifts.length&&!jump,'마지막 타격 전');
          if(a.end!=null&&ev.some(e=>e.t==='beat'||e.t==='skill'))check(a.end===v.gclk,'도착 순간');
        }
        const pixels=()=>new Uint32Array(g.getImageData(0,0,v.W,v.H).data.buffer);
        function paint(){
          paths=0;
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          peak=Math.max(peak,paths);
          check(paths<40,'한 화면에 그린 경로 '+paths);
          return pixels().some(x=>x);
        }
        function draw(){
          check(paint()===!a.cut,'그림 '+m.t);
          flight();
          if(mode!=='full'&&mode!=='inherit')return;
          const prior=m.result;
          for(const result of ['win','lose']){
            m.result=result;
            check(!paint(),'종료 뒤 남은 말과 창 '+result);
          }
          m.result=prior;
        }
        // 흰 말의 몸과 날개가 출발점 위에서 내려와 창대 너머에서 펼쳐지는지 본다.
        function white(x,y,w,h){
          const data=g.getImageData(x,y,w,h).data;
          let n=0;
          for(let i=0;i<data.length;i+=4)if(data[i]>210&&data[i+1]>210&&data[i+2]>210&&data[i+3]>175)n++;
          return n;
        }
        function flight(){
          if(!['full','inherit','lite','auto','calm'].includes(mode))return;
          if(!v.calmN&&m.t===(big?.25:.05)){
            check(white(a.x+(right?-60:-16),a.y-74,76,45)>160,'도약 높이와 크기');
            v.skillPreview=true;
            paint();
            check(white(a.x-32,a.y-68,64,42)>150,'도감의 흰 말');
            check(!white(0,a.y-78,v.W,9),'도감 위쪽 잘림');
            v.skillPreview=false;
          }
          if(m.t===(big?1:.55))
            check(white(a.x+(right?-108:36),a.y-67,72,58)>340,'착지 뒤 펼친 흰 날개');
        }
        verify(start);draw();
        const dt=mode==='batch'?.36:.05;
        for(let i=1;i*Math.min(dt,.25)<2.5;i++){
          if(i===4&&mode==='cancel')u.dead=true;
          m.t=i*dt;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          verify(ev);
          if(m.t<=(big?1.15:.6)||ev.some(e=>e.t==='beat'))draw();
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤 자세');
          if(mode==='full'&&big&&m.t===1){
            const p=v.scenes[0];g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.45,v);check(g.getImageData(0,0,v.W,v.H).data.some(x=>x),'표식 날개');
            for(const result of ['win','lose']){
              const prior=m.result;m.result=result;g.clearRect(0,0,v.W,v.H);p.motion(g,p,.45,v);
              check(!pixels().some(x=>x),'종료 뒤 표식 '+result);
              m.result=prior;
            }
            const signs=foes.map(o=>o.st.mark);
            foes.forEach(o=>o.st.mark={...o.st.mark});g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.45,v);check(!pixels().some(x=>x),'다른 표식으로 교체');
            foes.forEach((o,i)=>{o.st.mark=signs[i];o.st.mark.t=0;});g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.45,v);check(!pixels().some(x=>x),'표식 만료');
            foes.forEach(o=>o.st.mark=null);g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.45,v);check(!g.getImageData(0,0,v.W,v.H).data.some(x=>x),'표식 해제');
          }
        }
        check(a.cut===(mode==='cancel')&&n===(big&&!a.cut?8:1),'타수와 중단');
        if(mode==='immune'||mode==='miss')check(!marks.length,'면역과 빈 땅');
        if(mode==='miss')check(!hits,'빈 땅의 피해');
        if(mode==='cap')check(!gifts.length,'가득 찬 게이지');
        if(mode==='blocked'){check(!jump&&!rescue,'막힌 길');blocked++;}
        if(mode==='full'&&!right){
          check(!!rescue&&marks.length===3&&hits===3*n,'구출과 표식');
          check(gifts.length===2&&gifts.every(b=>b[1]===(big?40:25)),'동료의 게이지');saves++;
        }
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,saves,blocked,D.skfx.stat.err,save===JSON.stringify(D.G.save),peak];
  });
  L.assert(report.slice(0,5).join()==='42,2,4,0,true'&&report[5]>0&&report[5]<40,'돌파, 구출, 계승, 표식, 게이지, 저장과 최대 경로 수 '+report);
  await require('./skill-replay')(page,shot,L,'valkyrie',[5,6,8,10,12,14,17,21]);
};
