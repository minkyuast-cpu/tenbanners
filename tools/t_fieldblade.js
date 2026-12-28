// 꽃잎의 박자를 전투 사건과 대조한다. 칼과 꽃방패가 서로 다른 때 사라지는지도 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,canvas=document.createElement('canvas');
    const g=canvas.getContext('2d',{willReadFrequently:true}),v=new D.View(canvas);
    D.G.save=D.newSave('한울','inf');
    const before=JSON.stringify(D.G.save);
    function pixels(fn){
      g.clearRect(0,0,v.W,v.H);fn();
      if(g.globalAlpha!==1||!g.getTransform().isIdentity)throw Error('그리기 복구');
      const p=g.getImageData(0,0,v.W,v.H).data;
      let sum=0;for(let i=3;i<p.length;i+=4)sum+=p[i]*(i%1721+1);
      return sum;
    }
    let n=0;
    for(const big of [false,true])for(const right of [false,true]){
      for(const mode of ['full','asx','low','lite','calm','early','late','batch','boss','empty','ward','swap','steal','veil','reset','dead','expire','gear','duel','shift']){
        const sid=D.wiUlt('himmel',big),sk=mode==='asx'?D.ascUltSk(sid):sid;
        function check(ok,why){if(!ok)throw Error([sk,right,mode,why].join(' '));}
        const s=D.skillSample('inf',D.WI.himmel,sk,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='duel'){
          const duel=D.arenaDuel(u,u,{seed:27,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
        if(mode==='full')m.units.filter(o=>u.side===o.side&&o!==u).forEach(o=>{o.role='cmd';o.gauge=82;});
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,1+i,1));
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='ward')foes.forEach(o=>o.buffs.shd={p:99999,mx:99999,t:18});
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.vu={};v.tele={};v.ultDim=null;v.time=0;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=canvas.width=176;v.H=canvas.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.5:1;
        v.onScreen=()=>true;v.sfx=()=>{};
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
        check(m.cast(u,sk,null,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.fieldblade,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
        const sword=()=>M.worn(v,w),guard=()=>M.worn(v,w,'vow');
        const scene=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=scene(),beats=[],calls=[],push=[],gifts=[];
        check(a.big===big&&first&&fx.length===2&&!sword()&&!guard()&&D.SKFX[sid].motion,'준비');
        for(let j=1;j<=70;j++){
          if(mode==='early'&&j===1||mode==='late'&&j===(big?24:10))u.dead=true;
          if(mode==='shift'&&j===7){m.moveTo(foes[0],2,2);m.moveTo(u,3,3);}
          const dt=mode==='batch'&&j===1?1.8:.05;
          m.t=mode==='batch'?m.t+dt:j/20;m.seqTick(dt);
          const events=m.drain();
          if(mode==='swap'&&events.some(e=>e.last))events.push({t:'buff',id:u.id,s:'shd',p:u.buffs.shd.p});
          for(const e of events){
            if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid)beats.push({at:m.t,i:e.i,hits:[]});
            if(e.t==='hit'&&e.by===u.id&&e.v>0)beats.at(-1).hits.push(e.id);
            if(e.t==='taunt'&&e.id===u.id){if(mode==='gear')e.g=1;else calls.push(...e.ids);}
            if(e.t==='gauge'&&e.by===u.id&&e.v>0)gifts.push(e.id);
            if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
          }
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(!events.length)continue;
          if(a.cut){
            check(!a.end&&!scene()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length&&!sword()&&!guard(),'중단');
            continue;
          }
          check(a.taps.length===beats.length&&a.taps.at(-1).at===v.gclk,'타격 시간');
          if(!a.end){check(!sword()&&!guard()&&scene()&&((first===scene())===v.calmN),'검을 들 때');continue;}
          check(scene()&&a.x===u.x*16+8&&a.y===u.y*16+8,'칼끝이 닿은 칸');
          check(a.end===a.taps.at(-1)&&a.gifts.join()===gifts.join(),'마지막 박자');
          check(a.push.map(h=>h.id).join()===push.join(),'밀림');
          check(a.calls.map(h=>h.id).join()===calls.join()&&!!sword()===!!calls.length,'도발한 적');
          check(!!guard()===(mode!=='swap'),'새 보호막');
          if(guard())check(guard().shd===u.buffs.shd&&guard().shd.t===(big?12:10),'보호막 시간');
          if(mode==='boss')check(!push.length&&calls.length===5&&a.calls.every(z=>z.until===m.t+(big?3.5:3)),'보스');
          if(mode==='full'){
            check(push.length===(right?5:4)&&a.push.every(z=>Math.hypot(z.dx,z.dy)===32),'두 칸 밀림');
            check(beats.every(b=>b.hits.length===5),'모두 맞음');
            if(big){
              const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.51,v)),pic=tail();
              check(gifts.length&&pic,'꽃씨 전달');
              w.x++;check(pic!==tail(),'방패 회수');w.x--;
              u.veil=true;check(!scene()&&!tail(),'숨기');u.veil=false;
            }
          }
        }
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!scene()&&!v.skfx.some(p=>p.a===a),'장면 끝');
        check(a.cut===(mode==='early'||mode==='late'),'중단 여부');
        check(a.taps.every((b,i)=>b.at===beats[i].at&&b.i===beats[i].i&&b.hits.join()===beats[i].hits.join()),'피해 대상');
        if(mode==='full')check(beats.map(z=>Math.round(z.at*20)).join()===(big?'5,10,12,14,16,18,19,21,34':'4,6,9,10,12,12'),'여섯 타와 아홉 타');
        if(mode==='empty'||mode==='ward')check(!beats.some(b=>b.hits.length),'피해 없음');
        if(!a.cut){
          check(a.taps.length===(big?9:6),'타수');
          const paint=(gear,step=0)=>pixels(()=>M.dress(g,gear(),w,v,88,72,true,'inf_6','',step,2));
          w.t=1;w.lunge=w.hit=null;
          for(const gear of [sword,guard])if(gear()){
            const idle=paint(gear);check(idle,'착용');w.t=.5;
            check((paint(gear,1)===paint(gear,2))===v.calmN,'걸음');w.t=1;
            u.veil=true;check(!gear(),'은신');u.veil=false;check(gear(),'은신 끝');
            if(gear===sword){w.hit={t:.48};check((paint(gear)===idle)===v.calmN,'피격');w.hit=null;}
          }
          if(['full','calm','duel'].includes(mode)){
            u.busy=0;m.attack(u,foes[0]);v.handle(m.drain());check(w.lunge,'공격');
            w.lunge.t=.5;const stab=paint(sword);w.lunge=null;
            check((paint(sword)===stab)===v.calmN,'검 찌르기');
            const start=paint(guard),hp=u.hp;
            m.hurt(u,Math.floor(u.buffs.shd.p*.6),foes[0]);v.handle(m.drain());
            const block=paint(guard);
            check(hp===u.hp&&guard().block===v.gclk&&start!==block,'방패로 막기');
            m.t+=.4;v.skClock();check((block===paint(guard))===v.calmN&&start!==paint(guard),'남은 보호막');
            m.hurt(u,u.buffs.shd.p+1,foes[0]);v.handle(m.drain());
            check(!guard()&&sword(),'도발만 남음');
          }
          if(mode==='dead')u.dead=true;
          else if(mode==='reset')v.skReset();
          else if(mode==='steal'){
            foes.forEach(o=>o.hate='other');check(!sword()&&guard(),'보호막만 남음');
            u.buffs.shd={...u.buffs.shd};
          }else if(mode==='expire'){
            m.units.forEach(o=>o.busy=1e5);
            for(let j=0;j<245;j++){
              m.tick(.05);m.drain();
              check(!!guard()===!!u.buffs.shd&&!!sword()===foes.some(o=>o.hate===u.id&&o.hateT>m.t),'만료');
            }
          }else m.result='win';
          check(!sword()&&!guard(),'장비 해제');
        }
        n++;
      }
    }
    return [n,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='80,0,0,true','꽃밭의 검과 방패, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'himmel',[7,9,11,14,16,19,21,23,25,27,31],(t,labels)=>{
    if(t===31)L.assert(labels[0].includes('5명 · 6타씩 · 4명 2칸 밀침')&&labels[1].includes('5명 · 9타씩 · 4명 2칸 밀침'),'여섯 타와 아홉 타');
  });
};
