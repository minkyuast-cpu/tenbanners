// 구출 때 바뀐 자리, 밀려난 거리, 실제 보호막 수명을 두 편에서 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'walker'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','mirror','inherit','blocked','shield','strong','miss','boss','lite','auto','calm','early','late','batch','break','replace','reset','expire','win','dead','veil','same','free']){
        const id=D.wiUlt('walker',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('cav',D.WI.walker,key,!['blocked','free'].includes(mode)),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const foes=m.live('enemy'),friend=m.live('ally').find(o=>o!==u);
        if(mode==='miss')foes.forEach((o,i)=>m.moveTo(o,i+2,1));
        if(mode==='strong')u.buffs.shd={p:900,t:7};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='blocked'){
          const o=D.enemySpec('goblin',50,{x:9,y:4});o.hp=o.mhp*=8;m.add(o);
        }
        if(mode==='free')m.moveTo(foes[3],6,1);
        // 구출은 아군 전용. mirror는 위치만 바꾸고 진영은 유지한다.
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{if(mode!=='mirror')o.side=o.side==='ally'?'enemy':'ally';o.x=10-o.x;m.place(o);});
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],f=v.vu[friend.id],coat=w.attire={test:true};
        m.drain();v.skClock();u.busy=0;
        check(m.cast(u,key,{x:u.x+(right?-1:1),y:u.y},true),'첫 시전');
        v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.corner,steps=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.end==null&&steps.length===2&&D.SKFX[id].motion,'방패 들기');
        check(a.angle===(right?Math.PI:0)&&a.times.length===(big?4:1),'방향과 타수');
        function paint(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
          return sum;
        }
        const frame=()=>paint(()=>{for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
        const first=frame();check(first&&!w.vow&&!f.vow,'방패 전 예고');
        const hits=[];
        for(let i=1;i<=58;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?10:4))u.dead=true;
          const dt=i===1&&mode==='batch'?.91:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          if(mode==='same'&&ev.some(h=>h.last))ev.push({...ev.find(h=>h.t==='buff'&&h.s==='shd')});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(v.calmN&&i===1)check(frame()===first,'움직임 줄이기');
          if(a.cut&&ev.length)check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast&&!w.skp&&!w.vow&&!frame(),'중단');
          for(const h of ev){
            if(h.qid===q&&(h.t==='beat'||h.t==='ultPulse'))hits.push([]);
            if(h.t==='hit'&&h.by===u.id&&h.type==='phys'&&h.v>0)hits.at(-1).push(h.id);
          }
          if(!ev.length)continue;
          check(JSON.stringify(hits)===JSON.stringify(a.beats.map(b=>b.hits.map(h=>h.id))),'명중 순서');
          if(!a.end)check(!w.vow&&!f.vow,'마지막 타격 전');
          if(!ev.some(h=>h.qid===q&&h.last))continue;
          const b=a.end,ride=ev.find(h=>h.t==='ride'&&h.kind==='save'),jump=ev.find(h=>h.t==='leap'&&h.dash&&h.id===u.id);
          const push=ev.filter(h=>h.t==='knock'&&(h.x!==v.vu[h.id].x||h.y!==v.vu[h.id].y)).map(h=>h.id);
          check(b.at===v.gclk&&b===a.beats.at(-1)&&frame(),'마무리');
          check(jump?b.land[0]===jump.x*16+8&&b.land[1]===jump.y*16+8:!b.land,'돌파 위치');
          check(b.saved===ride?.aid&&b.push.map(h=>h.id).join()===push.join(),'구출과 밀림');
          check(b.taunt.join()===(ev.find(h=>h.t==='taunt')?.ids||[]).join(),'도발');
          check(w.attire===coat&&!f.vow&&!!w.vow===(mode!=='same')&&!!w.vow===!!b.ward,'착용 대상');
          if(mode==='miss'||mode==='shield')check(!hits.flat().length,'빈 자리와 방패');
          if(mode==='strong')check(w.vow.full===900,'더 큰 보호막');
          if(mode==='boss')check(!push.length,'보스');
          if(mode==='blocked')check(!jump&&!ride,'막힌 길');
          if(mode==='free')check(jump&&!ride,'빈칸 돌파');
          if(mode==='full'||mode==='mirror'){
            check(hits.every(h=>h.length===3)&&b.taunt.length===3&&jump,'세 적과 돌파');
            if(right&&mode==='full')check(!ride&&!b.saved,'적은 구출 없음');
            else check(ride&&b.saved===friend.id&&u.x===5&&friend.x===(right?7:3),'아군은 자리 바꾸기');
            check(push.length===(big?1:0),'한 칸 밀침');
            if(big){
              const p=v.scenes[0];check(paint(()=>p.motion(g,p,.45,v)),'도발과 구출');
              friend.veil=true;foes.forEach(o=>o.hate=null);check(!paint(()=>p.motion(g,p,.45,v)),'도발 해제');
            }
          }
        }
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        if(['early','late'].includes(mode))check(a.cut&&!a.end,'시전 중단');
        else if(mode!=='same'){
          check(hits.length===(big?4:1)&&w.vow.shd===u.buffs.shd&&w.vow.shd.t===(big?12:10),'실제 타수와 보호 시간');
          const wear=()=>paint(()=>M.drawTraces(g,w,v,88,72,'cav_6','',0,1));
          // 각성 돌파로 첫 적 너머까지 가기도 한다. 장비의 자세는 같은 쪽을 볼 때 비교한다.
          const dir=u.face,target=foes.find(o=>(o.x-u.x)*dir>0)||foes[0];
          w.lunge=null;w.t=1;const idle=wear();w.t=.5;const walk=wear();
          w.t=1;u.busy=0;u.gauge=100;m.attack(u,target);v.handle(m.drain());
          check(w.lunge&&(!v.calmN||u.face===dir),'평타');w.lunge.t=.5;const thrust=wear();w.lunge=null;
          check(idle&&walk&&thrust&&new Set([idle,walk,thrust]).size===(v.calmN?1:3),'서기, 걷기, 방패 치기');
          const before=u.hp,r=w.vow;
          m.hurt(u,16,foes[0],{type:'phys'});v.handle(m.drain());
          check(before===u.hp&&r.block===v.gclk&&r.shd.p<r.full&&wear()!==idle,'방패로 막기');
          if(mode==='break'){m.hurt(u,r.full*2,foes[0],{type:'phys'});v.handle(m.drain());}
          else if(mode==='reset')v.skReset();
          else if(mode==='replace')u.buffs.shd={...r.shd};
          else if(mode==='expire')r.shd.t=0;
          else if(mode==='dead')u.dead=true;
          else if(mode==='veil')u.veil=true;
          else if(mode==='win')m.result='win';
          else delete u.buffs.shd;
          check(!M.worn(v,w,'vow')&&w.attire===coat,'방패 해제');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='92,0,true','모난 방패와 구출, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'walker',[5,7,9,11,13,15,18,24],(mark,labels)=>{
    if(mark===24)L.assert(labels[0].includes('3명 명중 · 1명 보호막')&&labels[1].includes('4타씩 · 1칸 밀침'),'구출과 밀림');
  });
};
