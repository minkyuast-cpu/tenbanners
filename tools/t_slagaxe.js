// 한꺼번에 전달된 열 타, 움직이지 못한 적, 도발과 방어가 각자 끝나는 때를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','inf');});
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','arena','lite','low','calm','early','late','batch','strong','shield','boss','reset','dead','end','empty','same','replace','move','expire','veil','up','down','free']){
        const id=D.wiUlt('gimli',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('inf',D.WI.gimli,key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=10-o.x;m.place(o);});
        }
        const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:right?-1:1;
        if(dy)foes.forEach((o,i)=>m.moveTo(o,i<3?u.x:8,i<3?u.y+(i+1)*dy:1));
        if(mode==='strong')u.buffs.def={p:80,t:20};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:8});
        if(mode==='empty'||mode==='free')foes.forEach((o,i)=>{if(i||mode==='empty')m.moveTo(o,i+1,1);});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
        check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.slag,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a),wear=()=>M.worn(v,w);
        check(a.big===big&&!a.end&&fx.length===2&&!wear()&&D.SKFX[id].motion,'들기');
        check(a.dx===dx&&a.dy===dy&&a.times.length===(big?10:4)&&a.times.at(-1)===(big?1.62:.684),'방향과 박자');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          return sum;
        }
        const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=draw();check(first,'첫 그림');u.veil=true;check(!draw(),'은신');u.veil=false;
        const taps=[];
        for(let i=1;i<=70;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?23:10))u.dead=true;
          if(mode==='move'&&i===8)m.moveTo(foes[0],2,2);
          const dt=i===1&&mode==='batch'?1.8:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain();
          if(mode==='same'&&big&&ev.some(h=>h.last))ev.push({t:'buff',id:u.id,s:'def',p:30});
          const pushed=[];
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
            if(e.t==='hit'&&e.type==='phys'&&e.v>0&&e.by===u.id)taps.at(-1).push(e.id);
            if(e.t==='knock'&&(v.vu[e.id].x!==e.x||v.vu[e.id].y!==e.y))pushed.push(e.id);
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(!ev.length)continue;
          if(a.cut)check(!a.end&&!wear()&&!draw()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');
          check(a.taps.length===taps.length&&a.taps.every((b,j)=>b.hits.map(h=>h.id).join()===taps[j].join()),'타격 '+i);
          if(a.cut)continue;
          check(a.taps.at(-1).at===v.gclk&&m.t>=a.times[taps.length-1]-1e-6,'타격 시각');
          if(!a.end){check(!wear()&&draw()&&(!v.calmN||first===draw()),'찍기 전');continue;}
          check(a.end===a.taps.at(-1)&&a.end.push.map(h=>h.id).join()===pushed.join(),'실제 밀림');
          check(!!wear()===(big?mode!=='strong'&&mode!=='same':mode!=='empty'),'방어와 도발');
          if(mode==='boss')check(!pushed.length&&a.calls.length>0&&a.calls.every(h=>h.until===m.t+(big?3.5:3)),'보스 도발');
          if(mode==='free')check(pushed.length===1&&Math.abs(a.end.push[0].dx)===(big?32:16),'한 명 밀림');
          if(mode==='full'||mode==='arena'){
            check(taps.every(h=>h.length===(mode==='arena'?1:4))&&draw(),'내려찍기');
            if(big){
              const p=v.scenes[0];check(pixels(()=>p.motion(g,p,.5,v)),'두 날 회수');
              u.veil=true;check(!pixels(()=>p.motion(g,p,.5,v)),'숨은 시전자');u.veil=false;
            }
          }
          if(big&&wear())check(wear().buff===u.buffs.def&&wear().buff.p===30&&wear().buff.t===10,'방어 강화');
        }
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a),'여운 종료');
        check(a.cut===(mode==='early'||mode==='late')&&taps.length===(mode==='early'?0:mode==='late'?(big?9:2):big?10:4),'전체 타수');
        if(mode==='empty'||mode==='shield')check(!taps.flat().length,'빗나감 또는 방패');
        if(mode==='move')check(taps[0].length===4&&taps.at(-1).length===3,'범위 이탈');
        if(wear()){
          const dress=(step=0,pose='')=>pixels(()=>M.dress(g,wear(),w,v,88,72,true,'inf_6',pose,step,2));
          w.t=1;w.hit=w.lunge=null;const idle=dress();check(idle,'손목');
          w.t=.5;check((dress(1)===dress(2))===v.calmN,'걸음');w.t=1;
          w.hit={t:.5};check((dress()===idle)===v.calmN,'피격');w.hit=null;
          if(['full','calm','arena'].includes(mode)){
            u.gauge=100;u.busy=0;m.attack(u,foes[0]);v.handle(m.drain());
            check(w.lunge,'평타');w.lunge.t=.5;
            check((dress()===idle)===v.calmN&&dress(0,'atk'),'손도끼');w.lunge=null;
          }
          u.veil=true;check(!wear(),'숨기');u.veil=false;check(wear(),'다시 보이기');
          if(mode==='end')m.result='win';
          else if(mode==='reset')v.skReset();
          else if(mode==='dead')u.dead=true;
          else if(mode==='replace'){u.buffs.def={...u.buffs.def};foes.forEach(o=>o.hateT++);}
          else if(mode==='veil')u.veil=true;
          else if(mode==='expire'){
            m.units.forEach(o=>o.busy=1e6);
            for(let j=0;j<205;j++){
              m.tick(.05);m.drain();
              check(!!wear()===(big?!!u.buffs.def:foes.some(o=>o.hate===u.id&&o.hateT>m.t)),'만료 '+j);
            }
          }else{delete u.buffs.def;foes.forEach(o=>o.hate=null);}
          check(!wear(),'장비 걷기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='96,0,0,true','양날 도끼, 도발과 방어, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'gimli',[5,7,9,11,12,14,16,18,20,22,24,27,31],(mark,labels)=>{
    if(mark===31)L.assert(labels[0].includes('4명 · 4타씩')&&labels[1].includes('4명 · 10타씩 · 1명 방어 강화'),'네 명과 열 타, 방어 강화');
  });
};
