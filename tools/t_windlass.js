// 울린 수와 실제로 밀린 거리, 공격이 강해진 동안만 달린 두 포를 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','mar');});
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','arena','batch','boss','shield','strong','same','early','late','move','empty','reset','over','dead','replace','expire','recast','veil']){
        const id=D.wiUlt('chewie',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('mar',D.WI.chewie,key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=enemy?duel.B:duel.A;foes=[enemy?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')u.buffs.atk={p:95,t:40};
        u.face=enemy?-1:1;u.busy=0;u.uc=u.gauge=100;
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.windlass,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
        const gear=()=>M.worn(v,w);
        check(a.big===big&&a.s===u.face&&!gear()&&fx.length===2&&D.SKFX[id].motion,'포 올리기');
        check(a.times.length===(big?3:1)&&a.times.at(-1)===(big?.74:.19),'시전 길이');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
          return sum;
        }
        const render=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=render();check(first,'두 포');u.veil=true;check(!render(),'숨기');u.veil=false;
        const taps=[];
        for(let i=1;i<=53;i++){
          if(mode==='early'&&i===1||mode==='late'&&big&&i===10)u.dead=true;
          if(mode==='move'&&i===3){m.moveTo(u,5,6);w.y=u.y;}
          const dt=i===1&&mode==='batch'?1:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain();
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push({hits:[],shoves:[]});
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='phys')taps.at(-1).hits.push(e.id);
            if(e.t==='knock'&&(e.x!==v.vu[e.id].tx||e.y!==v.vu[e.id].ty))taps.at(-1).shoves.push(e.id);
          }
          if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'buff',id:u.id,s:'atk',p:big?35:25});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(a.cut)check(!a.end&&!gear()&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length&&!render(),'중단');
          if(v.calmN&&!a.end)check(render()===first,'움직임 줄이기');
          check(a.taps.length===taps.length,'연타 수');
          if(!ev.length||a.cut)continue;
          const b=a.taps.at(-1);
          check(b.at===v.gclk&&b.y===w.y*16+7&&m.t>=a.times[taps.length-1]-1e-6,'타격 시각과 위치');
          check(b.last?b.side===0:b.side===(taps.length===1?a.s:-a.s),'포 순서');
          if(!a.end){check(!gear()&&render(),'강화 전');continue;}
          check(a.end===b&&!!render()===!v.calmN,'마지막 울림');
          check(!!gear()===(mode!=='strong'&&mode!=='same'),'포 착용');
          if(gear())check(gear().buff===u.buffs.atk&&gear().buff.t===(big?12:10)&&gear().buff.p===(big?35:25),'공격 강화');
          if(big&&(mode==='full'||mode==='arena')){
            const p=v.scenes[0];check(pixels(()=>p.motion(g,p,.5,v)),'포의 뒷동작');
            u.veil=true;check(!pixels(()=>p.motion(g,p,.5,v)),'숨은 시전자');u.veil=false;
          }
        }
        const cut=mode==='early'||big&&mode==='late';
        check(cut===a.cut&&taps.length===(cut?mode==='early'?0:2:big?3:1),'중단과 타수');
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a),'마무리');
        check(a.taps.every((b,j)=>b.hits.join()===taps[j].hits.join()&&b.shoves.map(z=>z.id).join()===taps[j].shoves.join()),'피해와 밀림');
        if(mode==='full'){
          check(a.taps.every(b=>b.hits.length===5)&&a.end.shoves.length===4,'다섯 명과 막힌 길');
          check(a.end.shoves.every(z=>Math.hypot(z.tx-z.x,z.ty-z.y)===(big?32:16)),'밀린 거리');
        }
        if(mode==='boss')check(!a.end.shoves.length,'밀림 저항');
        if(mode==='shield'||mode==='empty')check(a.taps.every(b=>!b.hits.length),'명중 없음');
        if(gear()){
          const paint=(step=0,pose='',front=true)=>pixels(()=>M.dress(g,gear(),w,v,88,72,front,'mar_6',pose,step,2));
          w.t=1;w.lunge=w.hit=null;const idle=paint();check(idle&&paint(0,'',false),'양팔');
          w.t=.5;check((paint(1)===paint(2))===v.calmN,'두 발');w.t=1;
          const face=u.face;u.face=-face;check(paint()!==idle,'뒤집기');u.face=face;
          if(['full','arena','calm'].includes(mode)){
            u.gauge=100;u.busy=0;m.attack(u,foes[0]);v.handle(m.drain());check(w.lunge,'평타');w.lunge.t=.5;
            const attack=paint(0,'atk');w.lunge=null;check((attack===paint(0,'atk'))===v.calmN,'조준과 반동');
            m.hurt(u,10,foes[0],{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;
            const hit=paint(0,'hit');w.hit=null;check((hit===paint(0,'hit'))===v.calmN,'움츠리기');
          }
          u.veil=true;check(!gear(),'숨기');u.veil=false;check(gear(),'다시 보이기');
          if(mode==='over')m.result='win';
          else if(mode==='reset')v.skReset();
          else if(mode==='dead')u.dead=true;
          else if(mode==='replace')u.buffs.atk={...u.buffs.atk};
          else if(mode==='veil')u.veil=true;
          else if(mode==='expire'){
            m.units.forEach(o=>o.busy=1e6);
            for(let j=1;j<=243;j++){m.tick(.05);m.drain();check(!!gear()===!!u.buffs.atk,'만료 '+j);}
          }else if(mode==='recast'){
            u.gauge=u.uc=100;u.cd={};u.busy=0;check(m.cast(u,key,null,true),'다시 시전');v.handle(m.drain());
            check(gear().a===a,'새 강화 전');m.t+=2;m.seqTick(2);v.skClock();v.handle(m.drain());
            check(gear().a!==a,'새 강화');count++;continue;
          }else delete u.buffs.atk;
          check(!gear(),'회수');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='88,0,true','울림포와 밀림, 공격 강화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'chewie',[5,6,7,8,9,11,12,13,15,17,19,22,25],(mark,labels)=>{
    if(mark===25)L.assert(labels[0].includes('5명 명중 · 4명 1칸 밀침')&&labels[1].includes('5명 · 3타씩 · 4명 2칸 밀침'),'명중과 밀린 거리');
  });
};
