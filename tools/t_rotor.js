// 양날창의 타격과 묶인 시간, 실제 착지점, 강화 뒤의 동작을 양쪽에서 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'maul'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv);let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','early','late','batch','strong','shield','boss','reset','dead','end','empty','same','replace','move','recast','mirror','up','left']){
        const id=D.wiUlt('maul',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('pike',D.WI.maul,key,true),m=s.sim,u=m.byId[m.heroId];
        const foes=m.live('enemy');
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='mirror'){m.vs=true;u.face*=-1;}
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='up'){
          foes.forEach((o,i)=>m.moveTo(o,i<3?3:8,i<3?3-i:i));
        }
        if(mode==='left'){
          foes.forEach((o,i)=>m.moveTo(o,i<2?2-i:8,i<2?4:i+2));
          u.face=-1;
        }
        if(mode==='strong')u.buffs.atk={p:97,t:42};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:5});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;
        const aim=mode==='up'?{x:3,y:3}:mode==='left'?{x:2,y:4}:null;
        check(aim?m.cast(u,key,aim,true):s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.rotor,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.times.length===(big?10:4)&&!w.attire&&fx.length===2&&D.SKFX[id].motion,'시전 직후');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          return sum;
        }
        const render=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=render();check(first,'시전 그림');
        u.veil=true;check(!render(),'은신 중인 시전자');u.veil=false;
        let taps=0,expires=false;
        for(let i=1;i<=65;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?12:4))u.dead=true;
          if(mode==='move'&&i===4)m.moveTo(foes[0],4,2);
          const dt=i===1&&mode==='batch'?1.8:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain(),beats=ev.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          if(mode==='same'&&beats.some(h=>h.last))ev.push({...ev.find(h=>h.t==='buff'&&h.id===u.id&&h.s==='atk')});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(v.calmN&&!a.end)check(render()===first,'움직임 줄이기');
          if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length&&!w.attire&&!render(),'중단');
          if(mode==='full'&&a.end&&v.gclk-a.end.at>1.3){
            const bound=foes[0]._wHoldT>m.t;
            check(!!render()===bound,'묶임 기한');
            if(m.t===foes[0]._wHoldT)expires=true;
            if(bound){
              const before=render(),hold=foes[0]._wHoldT;
              foes[0]._wHoldT++;check(render()!==before,'다른 고정쇠');
              foes[0]._wHoldT=hold;foes[0].veil=true;check(render()!==before,'사라진 적');foes[0].veil=false;
            }
          }
          if(!beats.length)continue;
          const actual=a.beats.slice(taps);taps+=beats.length;
          check(taps===a.beats.length&&actual.every(b=>b.at===v.gclk),'박자 수와 시각');
          const hits=ev.filter(h=>h.t==='hit'&&h.type==='phys'&&h.by===u.id&&h.v>0).map(h=>h.id);
          check(actual.flatMap(b=>b.hits).join()===hits.join(),'실제 명중');
          check(render(),'타격 그림');
          if(!beats.some(h=>h.last)){check(!a.end&&!w.attire,'강화 전');continue;}
          const leap=ev.find(h=>h.t==='leap'&&h.id===u.id&&h.dash);
          check(a.end===actual.at(-1)&&!!leap===!!a.end.leap,'착지 판정');
          if(leap)check(a.end.leap.x===leap.x*16+8&&a.end.leap.y===leap.y*16+8,'돌진 착지점');
          const holds=ev.filter(h=>h.t==='wiHold'&&h.by===u.id);
          check(a.pins.length===holds.length&&holds.every((e,j)=>a.pins[j].id===e.id&&a.pins[j].until===m.t+e.dur),'붙잡은 적');
          check(!v.skfx.some(p=>p.k==='wi_bind'),'고정쇠 중복');
          if(mode==='empty'||mode==='shield')check(!hits.length,'빈 자리와 방패');
          if(mode==='empty')check(!a.pins.length,'빈 줄');
          if(mode==='move')check(!a.pins.some(e=>e.id===foes[0].id),'벗어난 적');
          if(mode==='boss'||mode==='full'||mode==='shield'){
            check(holds.length===5&&holds.every(e=>e.dur===(big?2:1.5)*(mode==='boss'?.5:1)),'우두머리 저항과 방패');
          }
          if(mode==='up')check(a.ang===-Math.PI/2&&holds.length===3&&!leap,'앞이 꽉 막힌 위쪽');
          if(mode==='left')check(Math.cos(a.ang)===-1&&holds.length===2,'왼쪽');
          if(mode==='full'){
            check(a.beats.every(b=>b.hits.length===5)&&a.end.leap.x===152,'마지막 빈칸까지');
            if(big){
              const p=v.scenes[0];check(pixels(()=>p.motion(g,p,.42,v)),'쇠구슬');
              u.veil=true;check(!pixels(()=>p.motion(g,p,.42,v)),'숨었을 때');u.veil=false;
            }
          }
          const r=M.worn(v,w);
          check(!!r===(mode!=='strong'&&mode!=='same')&&!m.units.some(o=>o!==u&&v.vu[o.id].attire),'장비 주인');
          if(r)check(r.buff===u.buffs.atk&&r.buff.p===(big?30:20)&&r.buff.t===(big?14:12),'공격 강화');
        }
        check((mode==='early'||mode==='late')===a.cut&&(a.cut?taps<a.times.length:taps===a.times.length),'중단과 타수');
        if(mode==='full')check(expires,'풀리는 순간');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        if(w.attire){
          const paint=(step=0,pose='')=>pixels(()=>M.dress(g,w.attire,w,v,88,72,true,'pike_6',pose,step,1));
          w.t=1;w.lunge=w.hit=null;const idle=paint();check(idle,'손목 장비');
          w.t=.5;check((paint(1)===paint(2))===v.calmN,'걸음');w.t=1;
          const face=u.face;u.face*=-1;check(paint()!==idle,'좌우 뒤집기');u.face=face;
          u.gauge=100;u.busy=0;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          const attack=paint(0,'atk');w.lunge=null;
          check((attack===paint(0,'atk'))===v.calmN,'내지르기');
          m.hurt(u,10,foes[0],{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
          w.hit.t=.5;const hit=paint(0,'hit');w.hit=null;
          check((hit===paint(0,'hit'))===v.calmN,'움츠리기');
          u.veil=true;check(!M.worn(v,w),'숨기');u.veil=false;check(M.worn(v,w),'다시 보이기');
          if(mode==='dead')u.dead=true;
          else if(mode==='reset')v.skReset();
          else if(mode==='end')m.result='win';
          else if(mode==='replace')u.buffs.atk={...u.buffs.atk};
          else if(mode==='full')u.buffs.atk.t=0;
          else if(mode==='recast'){
            u.gauge=u.uc=100;u.cd={};u.busy=0;check(s.cast(),'다시 시전');v.handle(m.drain());
            check(M.worn(v,w).a===a,'새 강화 전');
            m.t+=1.6;m.seqTick(1.6);v.skClock();v.handle(m.drain());
            check(M.worn(v,w).a!==a,'새 강화');count++;continue;
          }else delete u.buffs.atk;
          check(!M.worn(v,w)&&!w.attire,'해제');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='88,0,true','양날창의 타격, 고정쇠, 강화와 저장 '+report);
  await require('./skill-replay')(page,shot,L,'maul',[5,6,7,8,10,11,12,14,16,18,20,24,26,30,34],(mark,labels)=>{
    if(mark===34)L.assert(labels[0].includes('4타씩')&&labels[1].includes('10타씩'),'연타');
  });
};
