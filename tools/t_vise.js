// 쇠손은 한 명을 죄고, 힘을 빼는 고리는 둘레에도 남는다. 중단 뒤에도 두 시계를 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'darthvader'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv);let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','early','late','batch','strong','shield','boss','reset','dead','end','gap','same','replace','move','recast','mirror','up','left','march','release','cleanse']){
        const id=D.wiUlt('darthvader',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('sha',D.WI.darthvader,key,true),m=s.sim,u=m.byId[m.heroId];
        const foes=m.live('enemy');
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='mirror'){m.vs=true;u.face*=-1;}
        const o=foes[0];
        if(mode==='left'){m.moveTo(o,1,4);u.face=-1;}
        if(mode==='up')m.moveTo(o,3,1);
        if(mode==='strong')foes[2].buffs.atk={p:-97,t:42};
        if(mode==='shield')o.buffs.shd={p:1e6,t:5};
        if(mode==='boss')o.role='boss';
        if(mode==='gap')m.moveTo(foes[4],8,1);
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;
        check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.vise,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.target===o.id&&a.times.length===(big?9:6)&&!w.attire&&fx.length===2&&D.SKFX[id].motion,'시전 직후');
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
        let taps=0,hold=false;
        const z=v.vu[o.id],weak=f=>M.worn(v,v.vu[f.id],'smudge');
        for(let i=1;i<=87;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===27)u.dead=true;
          if(mode==='move'&&i===17)m.moveTo(u,3,2);
          if(mode==='release'&&i===29)m.cutChannel(u);
          if(mode==='march'&&i===15){m.moveTo(o,5,2);z.x=z.tx=5;z.y=z.ty=2;}
          const dt=i===1&&mode==='batch'?2.2:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain(),beats=ev.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          const pulse=ev.find(e=>e.t==='wiHold');
          if(mode==='same'&&pulse)ev.push({t:'atk',id:u.id,tid:o.id,tx:o.x,ty:o.y},{...ev.find(h=>h.t==='buff'&&h.id===foes[2].id&&h.s==='atk')});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(v.calmN&&!hold&&!pulse)check(render()===first,'움직임 줄이기');
          if(a.cut){
            check(!a.end&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length&&!w.lunge,'중단');
            if(i<34)check(!!render()===!!(hold&&o._wHoldT>m.t),'이미 묶인 적만 유지');
          }
          if(!beats.length)continue;
          const actual=a.beats.slice(taps);taps+=beats.length;
          check(taps===a.beats.length&&actual.every(b=>b.at===v.gclk),'박자 수와 시각');
          const hits=ev.filter(h=>h.t==='hit'&&h.type==='magic'&&h.by===u.id&&h.v>0).map(h=>h.id);
          check(actual.flatMap(b=>b.hits).join()===hits.join(),'실제 명중');
          check(render(),'타격 그림');
          if(pulse){
            hold=true;
            check(a.pins.length===1&&a.pins[0].id===o.id&&a.pins[0].until===o._wHoldT&&
              pulse.dur===(big?2:1.6)*(mode==='boss'?.5:1),'묶인 시간');
            check(c.viseArt&&!v.skfx.some(p=>p.k==='wi_bind'),'겹친 고리 없음');
            for(const f of foes){
              const got=ev.filter(h=>h.t==='buff'&&h.id===f.id&&h.s==='atk'&&h.p<0).length===1;
              check(!!weak(f)===got&&a.weak.includes(f.id)===got,'약해진 적 '+f.id);
              if(got)check(f.buffs.atk.p===Math.round((big?-35:-25)/(f.role==='boss'?2:1))&&f.buffs.atk.t===(big?12:10),'약해진 공격과 시간 '+JSON.stringify(f.buffs.atk));
            }
            if(mode==='full')check(foes.every(weak)&&!weak(u),'전원 약화');
            if(mode==='gap')check(!weak(foes[4]),'범위 밖');
            if(mode==='left')check(a.s===-1,'왼쪽');
            if(mode==='up')check(c.dy<0,'위쪽');
            if(mode==='full'||mode==='boss'){
              // 시전자 쪽만 가리고 쇠손이 풀리는 정확한 시각과 대상을 검사한다.
              u.veil=true;const before=render(),clock=m.t,end=o._wHoldT;
              check(before,'쇠손');z.x--;check(render()!==before,'따라가기');z.x++;
              o.veil=true;check(!render(),'숨은 적');o.veil=false;
              o._wHoldT++;check(!render(),'다른 쇠손');o._wHoldT=end;
              m.t=end-.02;check(render(),'풀리기 직전');
              m.t=end;check(!render(),'묶임 종료');m.t=clock;u.veil=false;
            }
          }
          if(!hold)check(!a.pins.length&&!foes.some(weak),'묶기 전');
          if(!beats.some(h=>h.last)){check(!a.end,'마지막 전');continue;}
          check(a.end===actual.at(-1),'마지막');
          if(mode==='shield')check(a.beats.every(b=>!b.hits.length)&&weak(o),'방패와 약화');
          if(mode==='full'&&big){
            const p=v.scenes[0];check(pixels(()=>p.motion(g,p,.42,v)),'고리 거두기');
            foes.forEach(f=>f.veil=true);check(!pixels(()=>p.motion(g,p,.42,v)),'숨은 고리');
            foes.forEach(f=>f.veil=false);
          }
        }
        const stop=['early','late','move','release'].includes(mode);
        check(a.cut===stop&&(stop?taps<a.times.length:taps===a.times.length),'중단과 타수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!render(),'마무리');
        check(!!weak(o)===(mode!=='early'),'중단 후 약화');
        if(weak(o)){
          const paint=(step=0,pose='')=>pixels(()=>M.drawTraces(g,z,v,88,72,'sha_6',pose,step,1));
          z.t=1;z.lunge=z.hit=null;const idle=paint();check(idle,'쇠테');
          z.t=.5;check((paint(1)===paint(2))===v.calmN,'걸음');z.t=1;
          const face=o.face;o.face*=-1;check(paint()!==idle,'좌우 뒤집기');o.face=face;
          const other=u.dead?m.byId.test1:u;
          o.gauge=100;o.busy=0;m.attack(o,other);v.handle(m.drain());
          check(z.lunge,'평타');z.lunge.t=.5;
          const attack=paint(0,'atk');z.lunge=null;
          check((attack===paint(0,'atk'))===v.calmN,'당기기');
          m.hurt(o,10,other,{type:'phys'});v.handle(m.drain());
          if(mode!=='shield'){
            check(z.hit,'피격');z.hit.t=.5;const hit=paint(0,'hit');z.hit=null;
            check((hit===paint(0,'hit'))===v.calmN,'움츠리기');
          }
          o.veil=true;check(!weak(o),'숨기');o.veil=false;check(weak(o),'다시 보이기');
          if(mode==='dead')o.dead=true;
          else if(mode==='reset')v.skReset();
          else if(mode==='end')m.result='win';
          else if(mode==='replace')o.buffs.atk={...o.buffs.atk};
          else if(mode==='cleanse')o.buffs.atk.p=20;
          else if(mode==='full')o.buffs.atk.t=0;
          else if(mode==='recast'){
            u.gauge=u.uc=100;u.cd={};u.busy=0;check(s.cast(),'다시 시전');v.handle(m.drain());
            check(weak(o).a===a,'새 약화 전');
            m.t+=1;m.seqTick(1);v.skClock();v.handle(m.drain());
            check(weak(o).a!==a,'새 약화');count++;continue;
          }else delete o.buffs.atk;
          check(!weak(o)&&!z.smudge,'약화 해제');
          if(mode==='dead'||mode==='full')check(weak(foes[1]),'둘레는 유지');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='100,0,true','쇠손과 공격 약화, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'darthvader',[6,9,12,15,17,19,21,23,25,27,29,31,34],(mark,labels)=>{
    if(mark===34)L.assert(labels[0].includes('6연타')&&labels[1].includes('9연타')&&labels.every(s=>s.includes('5명 공격 약화')),'연타와 공격 약화');
  });
};
