// 회복이 비어도 상태를 풀 수 있다. 보호막이 깨진 동료에게는 마지막 꽃잎도 남지 않는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'genie'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0,paths=0,peak=0;
    const begin=g.beginPath.bind(g),stamp=g.drawImage.bind(g),sparks=[];
    const spot=document.createElement('canvas'),glow=spot.getContext('2d',{willReadFrequently:true});
    spot.width=spot.height=32;
    function lit({img,r}){
      // 같은 배율에서 한 점만 따로 찍어 구름의 흰 테를 세지 않고 별의 흰 속까지 센다.
      glow.clearRect(0,0,32,32);glow.save();
      glow.setTransform(r.a,r.b,r.c,r.d,16,16);glow.drawImage(img,-9,-11,18,22);glow.restore();
      const data=glow.getImageData(0,0,32,32).data;
      let n=0;
      for(let j=0;j<data.length;j+=4)if(data[j]>205&&data[j+1]>147&&data[j+3]>90)n++;
      return n;
    }
    g.drawImage=(img,x,y,w,h)=>{
      if(w===18&&h===22)sparks.push({img,r:g.getTransform()});
      stamp(img,x,y,w,h);
    };
    g.beginPath=()=>{paths++;begin();};
    for(const big of [false,true])for(const right of [false,true])for(const inherit of [false,true])
      for(const mode of ['full','replaced','auto','lite','calm','cancel','healthy','clean','empty','batch','far','broken']){
        const id=D.wiUlt('genie',big),key=inherit?D.ascUltSk(id):id;
        const s=D.skillSample('mon',D.WI.genie,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const friends=m.live('ally'),patient=friends.find(o=>o!==u);
        if(mode==='healthy'||mode==='empty')friends.forEach(o=>o.hp=o.mhp);
        if(mode==='empty')friends.forEach(o=>o.gauge=100);
        if(mode!=='clean'&&mode!=='empty')patient.st.slow={t:5};
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:34,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:right?-23:0,y:0};
        v.onScreen=(x,y)=>mode!=='far'||x!==u.x||y!==u.y;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].lamp,fx=v.skfx.find(f=>f.a===a);
        check(fx&&a.big===big&&a.count===(big?3:2)&&D.SKFX[id].motion,'등불');
        const heals=[],clean=[],gains=[],guards=[];
        function compare(events){
          for(const e of events){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))heals.push([]);
            if(e.t==='heal'&&e.v>0&&!e.drain)heals[heals.length-1].push(e.id);
            if(e.t==='cleanse')clean.push(e.id);
            if(e.t==='gauge'&&e.by===u.id&&e.v>0)gains.push({id:e.id,n:e.v});
            if(e.t==='buff'&&e.s==='shd'&&e.p>0)guards.push(e.id);
          }
          check(JSON.stringify(heals)===JSON.stringify(a.pulses.map(b=>b.heals)),'회복 흐름 '+heals.length);
          check(clean.join()===a.clean.join()&&JSON.stringify(gains)===JSON.stringify(a.gains),'해제와 게이지');
          check(guards.join()===a.guards.map(h=>h.id).join(),'보호막');
        }
        compare(start);
        check(heals.length===1&&heals[0].length===(['healthy','empty'].includes(mode)?0:2),'첫 회복');
        check(clean.length===(['clean','empty'].includes(mode)?0:1)&&!patient.st.slow,'첫 해제');
        check(guards.length===(big?3:0)&&a.guards.every(h=>h.shield===m.byId[h.id].buffs.shd),'첫 보호막');
        if(mode==='empty')check(!gains.length,'가득 찬 게이지');
        if(mode==='full')check(gains.length===2&&gains.every(h=>h.n===(big?25:20)),'게이지 상한');
        if(mode==='broken')friends.forEach(o=>delete o.buffs.shd);
        if(big&&mode==='replaced')friends.forEach(o=>o.buffs.shd={...o.buffs.shd});
        const visible=()=>g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        function paint(){
          paths=0;sparks.length=0;
          g.clearRect(0,0,v.W,v.H);
          // 오른쪽에서 주문을 쓸 때도 실제 화면과 같은 원점을 써서 연기 왼쪽이 잘리지 않게 한다.
          g.translate(-v.cam.x,0);
          D.skfx.KINDS[fx.k].draw(g,fx,fx.t/fx.dur,v.time,v);
          g.translate(v.cam.x,0);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          peak=Math.max(peak,paths);
        }
        function draw(){
          paint();
          check(visible()===!a.cut,'등불과 중단 '+m.t);
          const prev=m.result;
          for(const result of ['win','lose']){
            m.result=result;paint();
            if(v.scenes.length){
              const p=v.scenes[0];
              p.draw(g,p);if(p.motion)p.motion(g,p,.5,v);
            }
            check(!visible(),'종료 뒤 그림 '+result);
          }
          m.result=prev;
        }
        draw();
        let pending=[],cloud;
        for(let i=1;i<=72;i++){
          if(mode==='cancel'&&i===2)u.dead=true;
          m.t=i*.05;m.seqTick(.05);pending.push(...m.drain());
          if(mode==='batch'&&i%6)continue;
          const events=pending;pending=[];
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(v.gdt);
          if((i===10||i===11)&&a.on&&!a.cut){
            paint();
            const area=g.getImageData(Math.round(a.x-v.cam.x)-34,Math.round(a.y)-88,68,63).data;
            const lights=sparks.filter(({r})=>r.f<a.y-32&&Math.abs(r.e+v.cam.x-a.x)<30);
            check(lights.length===heals.length&&lights.every(({r})=>Math.hypot(r.a,r.b)*18<24),'박자마다 작은 별빛 '+lights.length);
            check(lights.every(s=>lit(s)>32),'별빛 속까지 밝은 칸 '+lights.map(lit));
            let blue=0,stars=0;
            for(let j=0;j<area.length;j+=4){
              if(area[j+2]>215&&area[j]<155)blue++;
              if(area[j]>225&&area[j+1]>148&&area[j+2]<178)stars++;
            }
            // 구름보다 별이 더 크게 보이는 배지는 피한다. 움직임을 줄이면 같은 박자 안에서 구름도 멈춘다.
            check(blue>450&&stars>=6&&stars<blue*.4,'피어나는 연기와 작은 별빛 '+blue+' '+stars);
            if(cloud)check(area.some((value,j)=>value!==cloud[j])!==v.calmN,'연기 흐름과 동작 줄이기');
            cloud=area;
          }
          if(!events.length)continue;
          compare(events);draw();
          if(events.some(e=>e.t==='beat'&&e.qid===q)&&big&&['broken','replaced','full'].includes(mode)){
            const p=v.scenes[0];g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.5,v);check(visible()===(mode==='full'),'남은 보호막만');
          }
        }
        check(heals.length===(mode==='cancel'?1:big?3:2),'박자 수');
        check(a.cut===(mode==='cancel')&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세');
        if(big){
          const w=v.vu[patient.id],M=D.ultMotion;
          const leaves=()=>{
            g.clearRect(0,0,192,144);
            const r=M.worn(v,w,'vow');
            if(r)M.dress(g,r,w,v,80,67,true,null,'idle',0,2);
            return g.getImageData(0,0,192,144).data.reduce((n,b,i)=>n+(i%4===3&&b?1:0),0);
          };
          const full=leaves();
          if(mode==='broken'||mode==='replaced')check(!full,'끝난 보호막');
          else{
            const b=patient.buffs.shd;
            check(full>0,'시전 뒤 꽃잎');
            m.hurt(patient,Math.ceil(b.p*.55),null);
            const left=leaves();check(left>0&&left<full,'보호막 소모 '+[left,full]);
            m.hurt(patient,b.p,null);check(!leaves()&&!w.vow,'사라진 보호막');
          }
        }
        count++;
      }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save),peak];
  });
  L.assert(report.slice(0,4).join()==='96,0,0,true'&&report[4]>0&&report[4]<=40,'회복, 해제, 게이지, 보호막, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'genie',[5,7,11,13,16,19,22],(mark,labels)=>{
    if(mark===19)L.assert(labels[0].includes('2회')&&labels[1].includes('3회')&&labels[1].includes('3명 보호막'),'기본과 각성 '+labels);
  });
};
