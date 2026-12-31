// 잔물결이 이는 때와 물살이 갈라지는 때, 마지막 회피 뒤의 되치기까지 실제 싸움의 사건과 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'brucelee'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','cancel','cut','early','move','shield','wall','shieldwall','veil','reset','replace','same','expire','fallen','win','pair','blocked','mix']){
        const id=D.wiUlt('brucelee',big),key=mode==='inherit'?D.ascUltSk(id):id;
        function check(ok,msg){if(!ok)throw Error([key,right,mode,msg].join(' '));}
        const s=D.skillSample('cle',D.WI.brucelee,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const [foe,far]=m.live('enemy'),uses=big?3:2,n=big?21:10;
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,7,4);u.face=-1;
        }
        const wall=mode==='wall'||mode==='shieldwall',shield=mode==='shield'||mode==='shieldwall';
        if(wall)m.moveTo(far,right?4:6,4);
        if(shield)foe.buffs.shd={p:1e6,t:6};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],z=v.vu[foe.id];
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.tide,steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.s===(right?-1:1)&&a.target===foe.id&&!a.end,'방향과 표적');
        check(a.times.length===n&&a.times.at(-1)===(big?1.6:.74)&&a.pieces===(big?5:2),'마지막 타격 시각');
        check(steps.length===(v.calmN?1:2)&&D.SKFX[id].motion&&D.WI_VFX.brucelee.cast===D.SKFX[id].cast,'시전 그림');
        function paint(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const d=g.getImageData(0,0,v.W,v.H).data;
          let score=0;
          for(let i=3;i<d.length;i+=4)score+=d[i]*(1+i%2957);
          return score;
        }
        const frame=()=>paint(()=>{for(const p of steps)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
        // 발밑의 물결과 연타, 양쪽으로 갈라진 물살을 따로 본다.
        function wet(layer,x,y,width,height){
          const p=steps.find(o=>o.L===layer);
          paint(()=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v));
          const d=g.getImageData(x,y,width,height).data;
          let n=0;
          for(let i=3;i<d.length;i+=4)if(d[i]>90)n++;
          return n;
        }
        const wear=()=>paint(()=>{
          const r=M.worn(v,w);
          if(r)for(const front of [false,true])M.dress(g,r,w,v,88,72,front,'cle_6','',0,1);
        });
        function tick(dt){
          m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
          const ev=m.drain();
          if(mode==='same'&&ev.some(e=>e.t==='wiMark'&&e.k==='dodge')){
            u._wDg={...u._wDg};ev.push({t:'wiMark',id:foe.id,k:'dodge',ids:[u.id]});
          }
          v.handle(ev);v.skFrame(dt);return ev;
        }
        check(frame()&&!wear(),'잔물결과 첫 회피 전');
        const open=frame();z.y=1;check(open!==frame(),'잔물결이 따라가는 위치');z.y=foe.y;
        const tx=z.x*16+8,ty=z.y*16+6;
        check(wet(+v.calmN,tx-24,ty+1,48,15)>20&&!wet(+v.calmN,tx-24,ty-24,48,24),'발밑에만 이는 첫 물결');
        foe.veil=true;check(!frame(),'숨은 표적');foe.veil=false;
        if(v.calmN){
          v.gclk+=.015;check(open===frame(),'동작 줄이기');v.gclk-=.015;
        }
        const taps=[];
        let marks=0;
        for(let i=1;i<=62;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===7)u.dead=true;
          if(mode==='early'&&i===7)foe.dead=true;
          if(mode==='move'&&i===7){m.moveTo(foe,5,1);z.y=z.ty=1;}
          const ev=tick(mode==='batch'&&i===1?1.8:.05);
          if(!ev.length)continue;
          if(a.cut){
            check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast&&!frame(),'시전 중단');
            check(!!wear()===(mode==='early'),'이미 얻은 회피');
            continue;
          }
          for(const h of ev){
            if(h.qid===q&&(h.t==='beat'||h.t==='ultPulse'))taps.push([h.i,h.t==='beat',v.gclk,0,0]);
            if(h.t==='hit'&&h.by===u.id&&h.type==='phys'&&h.v>0)taps.at(-1)[3]++;
            if(h.t==='shd'&&h.id===foe.id&&h.v>0)taps.at(-1)[4]++;
            if(h.t==='wiMark'&&h.id===u.id&&h.k==='dodge')marks++;
          }
          const seen=a.taps.map(b=>[b.group,b.main,b.at,b.hits.length,b.blocks.length]);
          check(JSON.stringify(taps)===JSON.stringify(seen),'타격과 막힌 때');
          check(!!a.end===(taps.length===n),'마지막 한 타');
          if(mode==='same')check(!wear(),'같은 순간 바뀐 회피');
          else if(!marks)check(!wear()&&!a.guard,'첫 묶음 전');
          else check(a.guard===u._wDg&&a.guard.n===uses&&Math.abs(a.guard.t-a.taps[a.pieces-1].at-(big?10:8))<.001&&wear(),'회피 시작과 길이');
          if(!a.end){
            const b=a.taps.at(-1);
            if(mode==='full'&&b&&b.main&&b.at===v.gclk){
              const x=right?tx+10:tx-22;
              const above=wet(1,x,ty-18,12,18),below=wet(1,x,ty,12,18);
              // 반대쪽에서 오면 물살의 축도 반 바퀴 돌아간다.
              check((b.group%2!==+right)?below>above:above>below,'번갈아 들어오는 물살 '+b.group);
            }
            continue;
          }
          check(a.end===a.taps.at(-1)&&a.end.at===v.gclk&&frame(),'마지막 물결');
          if(wall){
            check(!a.end.push.length,'가로막힌 길');
            v.gclk+=.2;
            const x=right?tx-32:tx+4;
            const above=wet(0,x,ty-34,28,24),below=wet(0,x,ty+10,28,24);
            check(shield?!above&&!below:above>30&&below>30,'막히지 않아야 양쪽으로 터지는 물살');
            v.gclk-=.2;
            const contact=frame(),y=z.y;
            z.y=z.ty=1;check(frame()===contact,'제자리에서 막은 뒤에도 남는 자리');z.y=z.ty=y;
          }
          if(shield&&big){
            const sc=v.scenes[0];
            check(!paint(()=>sc.motion(g,sc,.52,v)),'막힌 물방울');
          }
          if(big&&(mode==='full'||mode==='wall')){
            const sc=v.scenes[0],tail=()=>paint(()=>sc.motion(g,sc,.52,v)),at=tail(),x=z.x,tx=z.tx;
            check(at,'돌아오는 물방울');z.x=z.tx=1;
            check(tail()===at,'다음 걸음에 끌려오지 않는 물방울');z.x=x;z.tx=tx;
            u.veil=true;check(!tail(),'숨은 시전자');u.veil=false;
            foe.veil=true;check(!tail(),'숨은 표적');foe.veil=false;
          }
          if(mode==='full'){
            const p=a.end.push[0];
            check(p.dx===(right?-16:16)*(big?3:2)&&!p.dy,'밀린 칸만큼 물길 내기');
            const tx=z.tx,x=z.x;
            z.x=tx;const landed=frame();
            z.x=z.tx=tx-a.s;check(frame()===landed,'다음 걸음에 끌려오지 않는 물길');
            z.x=x;z.tx=tx;
          }
        }
        const cut=['cancel','cut','early'].includes(mode);
        check(a.cut===cut&&!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(!cut){
          check(a.end&&marks===1&&taps.length===n&&taps.filter(t=>t[1]).length===5,'연타 묶음 넷과 마지막 한 타');
          check(taps.every(t=>shield?!t[3]&&t[4]:t[3]&&!t[4]),'막기와 명중');
        }
        if(!cut&&mode!=='same'){
          const b=u._wDg;
          check(wear()&&a.left===uses&&b.ctr===(big?.8:.6),'회피 횟수와 반격 배율');
          w.t=1;const idle=wear();w.t=.5;const walk=wear();
          w.t=1;u.busy=0;u.gauge=100;m.attack(u,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const thrust=wear();w.lunge=null;
          check(new Set([idle,walk,thrust]).size===(v.calmN?1:3),'걷기와 평타에 붙은 물살');
          m.moveTo(foe,right?6:4,4);z.x=foe.x;z.y=foe.y;m.moveTo(far,1,1);
          if(['full','calm','inherit','lite'].includes(mode)){
            const hp=u.hp;
            v.handle([{t:'miss',id:u.id,by:foe.id},{t:'hit',id:foe.id,by:u.id,v:1}]);
            check(!a.turn&&a.left===uses,'우연히 빗나감');
            m.hurt(u,12,far,{type:'phys'});tick(.04);
            check(!a.turn.back&&a.left===uses-1&&wear()!==idle&&u.hp===hp,'먼 공격은 비키기만');
            for(let j=1;j<uses;j++){
              m.hurt(u,12,foe,{type:'phys'});const ev=tick(.06);
              check(ev.some(h=>h.t==='hit'&&h.by===u.id&&h.id===foe.id)&&a.turn.back&&a.turn.id===foe.id&&u.hp===hp,'맞은 적에게 돌아간 물살');
              check(a.left===uses-j-1&&b.n===a.left,'남은 물방울');
              tick(.1);if(!v.calmN)check(wear(),'되치기');
            }
            tick(.23);check(!wear(),'마지막 물방울 뒤');
          }else if(mode==='pair'){
            m.hurt(u,12,far,{type:'phys'});m.hurt(u,12,foe,{type:'phys'});tick(.02);
            check(a.turn.back&&a.turn.id===foe.id&&a.left===uses-2,'한꺼번에 비키기');
          }else if(mode==='mix'){
            m.emit({t:'miss',id:u.id,by:far.id});m.hurt(u,12,foe,{type:'phys'});tick(.02);
            check(!a.turn&&a.left===uses-1,'다른 회피와 섞인 경우');
          }else if(mode==='blocked'){
            foe.buffs.shd={p:1e6,t:5};m.hurt(u,12,foe,{type:'phys'});tick(.05);
            check(!a.turn.back&&a.left===uses-1,'반격이 막힘');
          }
          if(mode==='reset')v.skReset();
          else if(mode==='replace')u._wDg={...b};
          else if(mode==='expire')m.t=b.t;
          else if(mode==='fallen')u.dead=true;
          else if(mode==='veil')u.veil=true;
          else if(mode==='win')m.result='win';
          else delete u._wDg;
          check(!wear(),'남지 않는 물살');
        }
        count++;
      }
    return [count,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='92,0,0,true','물살과 되치기, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'brucelee',[6,8,11,13,17,20,22,25,29],(mark,labels)=>{
    if(mark===25)L.assert(labels[0].includes('10연타 · 2칸 밀침')&&labels[1].includes('21연타 · 3칸 밀침'),'열 타와 스물한 타');
  });
};
