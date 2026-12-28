// 직선과 포위에 실제로 닿은 칸, 큰 적에게 들어간 추가 타격과 공격 강화의 수명을 양쪽에서 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'donquixote'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','mirror','inherit','calm','auto','lite','batch','cut','boss','fallen','shield','empty',
      'long','up','down','larger','same','replace','expire','veil','reset','win','dead','gone','duel','live'];
    const views=[new D.View(cv),new D.View(cv)];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('donquixote',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel],dir=right?-1:1;
      const dx=['up','down'].includes(mode)?0:dir,dy=mode==='up'?-1:mode==='down'?1:0;
      let s,m,u,foe;
      if(duel){
        const spec=D.arenaSpec(D.G.save,'h');
        Object.assign(spec,{cls:'cav',ult:id,wiShow:'donquixote',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:inherit});
        m=d.sim;u=right?d.B:d.A;foe=right?d.A:d.B;
        foe.hp=foe.mhp=200000;m.moveTo(foe,u.x+2*dir,u.y);
      }else{
        s=D.skillSample('cav',D.WI.donquixote,key,true);m=s.sim;u=m.byId[m.heroId];
        const foes=m.live('enemy');foe=foes[0];
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,2+i,1));
        if(mode==='long')foes.forEach((o,i)=>{m.unplace(o);o.x=5+i; o.y=4;});
        if(mode==='long')foes.forEach(o=>m.place(o));
        if(dy)m.moveTo(foe,u.x,u.y+2*dy);
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e5,t:8});
        if(mode==='boss')foes[3].role='boss';
        if(mode==='fallen')foe.hp=1;
        if(mode==='larger')u.buffs.atk={p:300,t:15};
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{if(mode!=='mirror')o.side=o.side==='ally'?'enemy':'ally';o.x=10-o.x;m.place(o);});
        }
      }
      u.face=dir;u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
      if(inherit)u.skills=[key];
      // 지형만 재사용하고 시전과 전투는 매번 새로 만든다.
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:21,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>true;v.sfx=()=>{};v.liveDuel=mode==='live';
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.lite=['auto','lite'].includes(mode);v.lowFx=mode==='auto';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const w=v.vu[u.id],wear=()=>M.worn(v,w);
      m.drain();v.skClock();check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},!inherit),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],q=c.qid,a=c.cleft,steps=v.skfx.filter(o=>o.a===a);
      check(a.big===big&&a.dx===dx&&a.dy===dy&&a.end==null&&!wear()&&steps.length===2&&D.SKFX[id].motion,'방향과 준비');
      check(a.dur===(big?.48:.11),'첫 타 시점');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
        return sum;
      }
      const frame=()=>paint(()=>{for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const gear=(step=0,pose='')=>paint(()=>{if(wear())for(const front of [false,true])
        M.dress(g,w.attire,w,v,88,78,front,'cav_6',pose,step,2);});
      const initial=frame();check(initial,'코등이');
      let beats=0;
      for(let i=1;i<57;i++){
        if(mode==='cut'&&i===1)u.dead=true;
        const dt=mode==='batch'&&i===1?.71:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain(),last=ev.find(e=>e.qid===q&&e.last);
        if(mode==='same'&&last&&big){
          u.buffs.atk={...u.buffs.atk};ev.push({t:'buff',id:u.id,s:'atk',p:20});
        }
        v.handle(ev);v.skFrame(dt);
        if(i===1&&mode==='calm')check(frame()===initial,'동작 줄이기');
        if(i===1&&mode==='full')check(frame()!==initial,'칼을 올리기');
        if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!v.scenes.length&&!wear()&&!frame(),'중단');
        if(!last)continue;
        beats++;check(a.end===v.gclk&&frame(),'베는 순간');
        const hits=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect').map(e=>e.id);
        const top=ev.find(e=>e.t==='wiMore'&&e.k==='top'&&e.id===u.id);
        const jump=ev.find(e=>e.t==='leap'&&e.id===u.id&&e.dash);
        check(hits.join()===a.hits.concat(a.top||[]).map(e=>e.id).join(),'실제 명중');
        check(a.top?.id===(hits.length?top?.tid:undefined),'추가 타격');
        check(!!a.net===ev.some(e=>e.t==='ride'&&e.kind==='net'),'포위');
        check(jump?a.land.join()===[jump.x*16+8,jump.y*16+8].join():!a.land,'실제 착지');
        if(mode==='mirror')check(a.net&&!a.land&&a.hits.length===4,'옆줄');
        if(mode==='boss')check(m.byId[a.top.id].role==='boss','가장 큰 적');
        if(mode==='fallen')check(!top&&!a.top,'첫 타에 쓰러짐');
        if(['shield','empty'].includes(mode))check(!hits.length&&!a.top,'보호막과 빈 줄');
        if(mode==='long')check(!a.net&&a.hits.length===4&&a.len>=7*16,'직선');
        if(mode==='full'&&big){
          const p=v.scenes[0],old=p.t;
          const finish=f=>paint(()=>{p.t=p.before+p.span*f;M.draw(v,g,0);M.draw(v,g,1);p.t=old;});
          const peak=finish(.41);check(peak&&peak!==finish(.74),'돌아오는 칼날');
          u.veil=true;check(!finish(.41),'은신');u.veil=false;
          for(const flag of ['lowFx','lite','calmN']){
            v[flag]=true;check(!finish(.41),'여운 줄이기');v[flag]=false;
          }
        }
      }
      check(a.cut===(mode==='cut')&&beats===(a.cut?0:1),'본타 수');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      if(big&&!a.cut&&!['larger','same'].includes(mode)){
        const r=wear(),b=u.buffs.atk;check(r&&r.a===a&&r.buff===b&&b.p===20&&b.t===12,'공격 강화 유지');
        w.t=1;w.lunge=null;const idle=gear(),walk=gear(1),hit=gear(0,'hit');
        if(['full','mirror','calm','auto','lite','duel','live'].includes(mode)){
          u.busy=0;u.gauge=100;m.attack(u,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const swing=gear();w.lunge=null;
          // 돌진 뒤에는 등 뒤의 적을 돌아보므로 평타 전후는 같은 방향으로 비교한다.
          check(idle&&walk&&swing&&hit&&idle!==hit&&(idle===walk)===v.calmN&&(swing===gear())===v.calmN,'걷기와 피격, 평타');
        }
        if(mode==='reset')v.skReset();
        else if(mode==='replace')u.buffs.atk={...b};
        else if(mode==='expire')b.t=0;
        else if(mode==='dead')u.dead=true;
        else if(mode==='gone')w.gone=true;
        else if(mode==='veil')u.veil=true;
        else if(mode==='win')m.result='win';
        else delete u.buffs.atk;
        check(!gear(),'해제');
        if(mode==='veil'){u.veil=false;check(gear(),'다시 나타나기');}
      }else check(!wear(),'강화가 없을 때 칼을 거둠');
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='104,0,true','직선과 포위, 추가 타격, 강화, 전당, 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('donquixote');});
  await page.waitForFunction(()=>[...document.querySelectorAll('.sg-pair small')].filter(o=>o.innerText.includes('최대 2타')).length===2);
  await shot('running');await L.closeAll(page);
  await require('./skill-replay')(page,shot,L,'donquixote',[5,6,7,8,9,10,12,14,16,19,24,32],(mark,labels)=>{
    if(mark===6)L.assert(labels[0].includes('최대 2타')&&!labels[1].includes('최대 2타'),'먼저 속공');
    if(mark===10)L.assert(labels.every(s=>s.includes('4명 · 최대 2타 · 3명 1칸 밀침')),'각성까지 포위');
  });
};
