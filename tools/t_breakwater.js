// 물살과 도발의 범위, 동료 보호막, 손에 남는 창을 따로 센다. 더 센 되치기를 이미 가졌을 때는 새 무기가 없다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'hector'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','cancel','outer','absorb','far','stronger','clear','swap','lost']){
        const id=D.wiUlt('hector',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('pike',D.WI.hector,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy'),friends=m.live('ally');
        if(mode==='outer')m.moveTo(foes[0],u.x+4,u.y);
        if(mode==='absorb')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='far')m.moveTo(friends[1],1,1);
        if(mode==='stronger')u.buffs.ctr={p:110,t:25};
        if(right)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';});
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].breakwater,w=v.vu[u.id];
        check(a.big===big&&a.wind===(big?.65:.35)&&D.SKFX[id].motion&&!M.worn(v,w),'시전 직후');
        function draw(){
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===!a.cut,'파도 '+m.t);
        }
        // 전장에 놓은 세 점 중 금 바깥만 이동한다. 앞쪽은 솟고 각성 뒤쪽은 잠시 뒤 내려간다.
        function rifts(){
          const floor=v.skfx.find(p=>p.a===a&&p.k==='breakwater');
          const air=v.skfx.find(p=>p.a===a&&p.k==='breakwaterTip');
          const view=Object.create(v),xs=[a.x+66*a.s,a.x,a.x-66*a.s],y=a.y-21;
          function paint(p,t){
            view.gclk=a.end+t;
            g.clearRect(0,0,v.W,v.H);
            if(p===floor){
              g.fillStyle='#ff0000';
              for(const x of xs)g.fillRect(x-1,y-1,3,3);
            }
            D.skfx.KINDS[p.k].draw(g,p,0,view.gclk,view);
            check(g.globalAlpha===1&&g.getTransform().isIdentity,'갈라진 뒤 좌표계');
          }
          function shifts(t){
            paint(floor,t);
            return xs.map(x=>{
              const pixels=g.getImageData(x-6,y-16,13,33).data;
              let n=0,sum=0;
              for(let j=0;j<pixels.length;j+=4)if(pixels[j]>150&&pixels[j+1]<45&&pixels[j+2]<80){
                sum+=Math.floor(j/52)-16;n++;
              }
              check(n>0,'지형 유실');return Math.sign(Math.round(sum/n));
            }).join();
          }
          const fixed='0,0,0',front='-1,0,0',both=big?'-1,0,1':front;
          const small=v.calmN||v.lite||v.lowFx;
          check(shifts(.10)===(small?fixed:front)&&shifts(.26)===(small?fixed:both)&&shifts(.8)===fixed,'지형이 갈라졌다 맞물리는 순서');
          if(mode==='auto'){
            view.skillPreview=true;
            check(shifts(.26)===both,'두 기술 구경 중 자동 간소화');
            view.fxK=.55;check(shifts(.26)===fixed,'구경 중 직접 간소화');
            view.skillPreview=false;view.fxK=1;
          }
          function skyline(t){
            paint(air,t);
            return g.getImageData(0,0,v.W,30).data.filter((x,j)=>j%4===3);
          }
          const crack=skyline(.25),n=crack.filter(x=>x>100).length;
          check(n>70&&!skyline(.97).some(Boolean),'화면 끝까지 번진 금과 소멸 '+n);
          if(v.calmN)check(skyline(.1).every((x,i)=>x===crack[i]),'동작 줄이기에서는 금이 움직이지 않음');
        }
        function gear(){
          const r=M.worn(v,w);check(r&&r.a===a,'되치기');
          g.clearRect(0,0,v.W,v.H);
          for(const front of [false,true])M.dress(g,r,w,v,88,80,front,null,'',0,2);
          check(g.globalAlpha===1&&g.getTransform().isIdentity&&g.getImageData(0,0,v.W,v.H).data.some(x=>x),'창과 방패');
          return cv.toDataURL();
        }
        draw();let beats=0;
        const dt=mode==='batch'?.24:.05;
        for(let i=1;i*dt<2.3;i++){
          if(i===3&&mode==='cancel')u.dead=true;
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(events.some(e=>e.qid===q&&e.t==='beat')){
            beats++;
            const hits=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0);
            const taunt=events.find(e=>e.t==='taunt'&&e.id===u.id);
            const guards=events.filter(e=>e.t==='buff'&&e.s==='shd').map(e=>e.id);
            check(a.end===v.gclk&&m.t>=a.wind&&m.t<a.wind+dt,'판정 시각');
            check(a.hits.length===hits.length&&hits.length===(mode==='absorb'?0:mode==='outer'?4:5),'물보라 '+hits.length);
            check(a.foes.join()===taunt.ids.join()&&a.foes.length===(mode==='outer'&&!big?4:5),'도발 거리');
            check(a.guards.map(b=>b.id).join()===guards.join()&&guards.length===(mode==='far'?2:3),'동료 보호막');
            check(!!M.worn(v,w)===(mode!=='stronger'),'되치기 교체');
            if(a.counter)check(a.counter===u.buffs.ctr&&a.counter.t===(big?12:10)&&a.counter.p===(big?100:80),'되치기 시간');
            draw();
            if(['full','lite','auto','calm','inherit'].includes(mode))rifts();
          }
          if(a.cut)check(!v.ultDim&&!w.cast&&!v.scenes.length&&!M.worn(v,w),'중단 뒤 자세');
          if(i===3||beats&&m.t-a.end<.43)draw();
        }
        check(beats===(a.cut?0:1)&&a.cut===(mode==='cancel'),'중단과 타격');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        if(!a.cut&&mode!=='stronger'){
          const rest=gear();w.hit={t:.5};const hit=gear();w.hit=null;
          w.lunge={t:.5,dx:1,dy:0};const attack=gear();w.lunge=null;
          check((hit===rest)===v.calmN&&(attack===rest)===v.calmN,'피격과 찌르기');
          u.veil=true;check(!M.worn(v,w),'숨었을 때');u.veil=false;
          delete u.buffs.shd;check(gear()!==rest,'방패를 소진한 뒤 창 유지');
          if(mode==='swap')u.buffs.ctr={...a.counter};
          else if(mode==='lost')u.dead=true;
          else if(mode==='clear')delete u.buffs.ctr;
          else a.counter.t=0;
          check(!M.worn(v,w),'남은 창 거두기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='56,0,true','공간 파열과 복원, 물보라와 보호막, 되치기, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'hector',[6,8,10,12,14,16,19,23,28],(mark,labels)=>{
    if(mark===14)L.assert(labels.every(x=>x.includes('5명 명중')&&x.includes('3명 보호막')),'주변 공격과 아군 보호막');
  });
};
