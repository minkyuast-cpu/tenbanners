// 두 팔과 북판을 실제 타격과 밀림에 맞추고, 마지막에 받은 강화로만 북을 찬다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'panda'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','low','still','early','late','batch','strong','boss','shield','cleanse','reset','dead','end','empty','same','replace']){
        const id=D.wiUlt('panda',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('mar',D.WI.panda,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')u.buffs.atk={p:95,t:13};
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:5});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.drum,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
        const worn=()=>M.worn(v,w);
        check(a.big===big&&!worn()&&fx.length===2&&D.SKFX[id].motion,'시전 전');
        function pixels(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){return pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)),on);}
        let taps=0,buff=0,first=render(true);
        for(let i=1;i<=65;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?11:5))u.dead=true;
          const dt=i===1&&mode==='batch'?1.8:.05;
          m.t+=dt;m.seqTick(dt);
          const ev=m.drain(),beats=ev.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          if(mode==='same'&&beats.some(h=>h.last))ev.push({...ev.find(h=>h.t==='buff'&&h.id===u.id&&h.s==='atk')});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&big&&v.calmN)check(render(true)===first,'움직임 줄이기');
          if(a.cut){
            check(!a.end&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length&&!worn(),'중단');
            if(ev.length)render(false);
          }
          if(!beats.length)continue;
          const actual=a.taps.slice(taps);taps+=beats.length;
          check(taps===a.taps.length&&actual.every(b=>b.at===v.gclk),'박자 수와 시각');
          const hits=ev.filter(h=>h.t==='hit'&&h.type==='phys'&&h.by===u.id&&h.v>0).map(h=>h.id);
          check(actual.flatMap(b=>b.hits.map(z=>z.id)).join()===hits.join(),'실제 타격');
          render(true);
          if(!beats.some(h=>h.last)){check(!a.end&&!worn(),'강화 전');continue;}
          const push=ev.filter(h=>h.t==='knock'&&!h.pull&&(h.x!==v.vu[h.id].x||h.y!==v.vu[h.id].y)).map(h=>h.id);
          check(a.end===actual[actual.length-1]&&a.end.push.map(b=>b.id).join()===push.join(),'실제 밀림');
          if(mode==='empty'||mode==='shield')check(!hits.length,'빈 자리와 방패');
          if(mode==='boss')check(!push.length,'보스');
          if(mode==='full'){
            check(a.end.hits.length===5&&push.length===4,'마지막 타격');
            for(const b of a.end.push)check(Math.hypot(b.tx-b.x,b.ty-b.y)===(big?32:16),'밀림 거리');
          }
          buff=mode!=='same'&&ev.some(h=>h.t==='buff'&&h.s==='atk'&&h.id===u.id);
          check(!!worn()===buff,'실제 강화');
          if(mode==='full'&&big){
            const p=v.scenes[0];pixels(()=>p.motion(g,p,.42,v),true);
            u.veil=true;pixels(()=>p.motion(g,p,.42,v),false);u.veil=false;
          }
        }
        check((mode==='early'||mode==='late')===a.cut&&(a.cut?taps<(big?15:8):taps===(big?15:8)),'중단과 타수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');render(false);
        if(worn()){
          const b=u.buffs.atk;
          check(worn().buff===b&&b.p===(big?35:25)&&b.t===(big?12:10)&&worn().size(a,w,v)>1,'공격 강화');
          const paint=(front,step)=>pixels(()=>M.dress(g,worn(),w,v,88,72,front,'','',step,1),true);
          const idle=paint(true,0);
          for(const front of [false,true])check((paint(front,1)===paint(front,2))===v.calmN,'발과 팔');
          u.busy=0;u.gauge=100;
          const f=foes[0];m.moveTo(f,u.x+u.face,u.y);m.attack(u,f);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          check((idle===paint(true,0))===v.calmN,'북 뻗기');
          u.veil=true;check(!worn(),'숨기');u.veil=false;check(worn(),'다시 보이기');
          if(mode==='cleanse')delete u.buffs.atk;
          else if(mode==='replace')u.buffs.atk={...b};
          else if(mode==='reset')v.skReset();
          else if(mode==='dead')u.dead=true;
          else if(mode==='end')m.result='win';
          else if(mode==='full'){
            u.busy=1e6;
            for(let i=0;i<=(big?240:200);i++)m.tick(.05);
            check(m.drain().some(e=>e.t==='buffEnd'&&e.s==='atk'&&e.id===u.id),'강화 만료 사건');
          }else b.t=0;
          check(!worn(),'북 벗기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='72,0,true','두 팔의 북과 강화, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'panda',[5,7,9,12,15,19,21,25,31],(mark,labels)=>{
    if(mark===25)L.assert(labels[0].includes('8타씩 · 4명 1칸 밀침')&&labels[1].includes('15타씩 · 4명 2칸 밀침'),'타격과 밀림');
  });
};
