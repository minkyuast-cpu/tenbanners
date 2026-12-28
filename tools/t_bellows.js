// 꽃가루 한 발과 세 발, 옮겨 간 칸, 실제로 잃은 게이지, 약해진 손목이 풀리는 순간을 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas');
    D.G.save=D.newSave('한울','sha');
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','arena','lite','low','calm','batch','early','late','lost','move','boss','shield','dead','caster','replace','over','reset','veil','expire','omit','same','cleanse','partial','empty','up','down','close','finish','change']){
        const id=D.wiUlt('joker',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('sha',D.WI.joker,key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,3,4);m.moveTo(duel.B,6,4);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        const foe=foes[0],x=u.x,y=u.y;
        if(mode==='boss')foe.role='boss';
        if(mode==='finish')foe.hp=big?340:1;
        if(mode==='shield')foe.buffs.shd={p:1e6,t:10};
        if(mode==='partial')foe.gauge=13;
        if(mode==='empty')foe.gauge=0;
        if(mode==='up'||mode==='down')m.moveTo(foe,x,y+(mode==='up'?-3:3));
        if(mode==='close')m.moveTo(foe,x+(right?-1:1),y);
        u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,foe,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.bellows,w=v.vu[u.id],z=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
        const weak=(o=foe)=>M.worn(v,v.vu[o.id],'smudge');
        check(a.big===big&&fx.length===2&&D.SKFX[id].motion&&!weak()&&a.target===foe.id,'시전의 표적');
        const times=big?[.1529333333,.3058666667,.74]:[.19];
        check(a.times.length===times.length&&times.every((t,i)=>Math.abs(a.times[i]-t)<1e-6),'예정 시각');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
          return sum;
        }
        const render=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=render(),taps=[];
        let debuff=false,drain=0,jump;
        check(first,'꽃봉오리');u.veil=true;check(!render(),'숨은 시전자');u.veil=false;
        foe.veil=true;check(!render(),'숨은 표적');foe.veil=false;
        for(let i=1;i<=49;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?9:3))u.dead=true;
          if(mode==='lost'&&i===(big?6:2))foe.dead=true;
          if(mode==='move'&&i===3){
            m.moveTo(foe,5,1);z.x=z.tx=foe.x;z.y=z.ty=foe.y;
          }
          const dt=i===1&&mode==='batch'?1.1:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain().filter(e=>mode!=='omit'||!['blink','gauge','buff'].includes(e.t));
          if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'buff',id:foe.id,s:'atk',p:foe.buffs.atk.p});
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push({at:m.t});
            if(e.t==='hit'&&e.by===u.id&&e.type==='magic'&&e.v>0)taps.at(-1).hit=e.id;
            if(e.t==='blink'&&e.id===u.id)jump=e;
            if(e.t==='gauge'&&e.id===foe.id&&e.v<0)drain=-e.v;
            if(e.t==='buff'&&e.id===foe.id&&e.s==='atk'&&e.p<0)debuff=mode!=='same';
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===2&&mode!=='batch'&&!a.cut&&mode!=='lost')check((render()===first)===v.calmN,'움직임 줄이기');
          if(a.cut&&ev.length)check(!a.end&&!weak()&&!v.ultDim&&!w.cast&&!v.scenes.length&&!render(),'중단');
          if(!ev.length||a.cut)continue;
          check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'연타 '+i);
          if(!a.end){
            check(!weak()&&!a.jump&&!a.drain&&render(),'타격 중');
            if(v.calmN)check(render()===first,'타격 중 정지');
            continue;
          }
          check(a.end===a.taps.at(-1)&&!!render()===!v.calmN,'마지막 타격');
          if(mode==='full'||mode==='arena'){
            check(weak()&&a.weak===foe.id,'꽃줄기 부착');
            const frame=render();z.x+=.65;check(render()!==frame,'움직이는 목표');z.x-=.65;
            if(big){
              const p=v.scenes[0];
              check(pixels(()=>p.motion(g,p,.42,v)),'두 꽃잎');
              foe.veil=true;check(!pixels(()=>p.motion(g,p,.42,v)),'숨기');foe.veil=false;
            }
          }
        }
        const cut=mode==='early'||mode==='late'||mode==='lost';
        check(a.cut===cut&&taps.length===(cut?big&&mode==='late'?2:big&&mode==='lost'?1:0:big?3:1),'중단과 타수');
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a)&&!render(),'마무리');
        check(a.taps.every((b,j)=>b.hit===taps[j].hit&&b.at===taps[j].at),'타격 대상과 시각');
        check(!!a.jump===!!jump&&a.drain===drain,'실제 이동과 게이지');
        if(jump)check(a.jump.x===x*16+8&&a.jump.y===y*16+8&&a.jump.tx===jump.x*16+8&&a.jump.ty===jump.y*16+8,'출발지와 도착지');
        check(!!weak()===debuff&&!weak(u)&&!foes.slice(1).some(weak),'약해진 사람만');
        if(debuff)check(foe.buffs.atk.p===Math.round((big?-35:-30)/(mode==='boss'?2:1))&&foe.buffs.atk.t===(big?12:10),'약화 수치와 시간');
        if(mode==='finish')check(foe.dead&&!weak()&&a.end.hit===foe.id,'마지막에 쓰러진 적');
        if(mode==='full')check(taps.every(b=>b.hit===foe.id)&&jump&&drain===(big?40:0),'실제 명중');
        if(mode==='partial'||mode==='empty')check(drain===(big&&mode==='partial'?13:0),'남은 게이지');
        if(mode==='shield')check(!taps.some(b=>b.hit)&&weak(),'보호막과 약화');
        if(['full','arena','calm','lite','low'].includes(mode)){
          foe.gauge=100;foe.busy=0;m.attack(foe,u);v.handle(m.drain());
          const l=z.lunge;check(l,'평타');
          const paint=(step=0,pose='')=>pixels(()=>M.drawTraces(g,z,v,88,72,'sha_6',pose,step,2));
          z.t=1;z.lunge=z.hit=null;const idle=paint();check(idle,'손목');
          z.t=.5;check((paint(1)===paint(2))===v.calmN,'두 발');z.t=1;
          z.hit={t:.5};check((paint()===idle)===v.calmN,'피격');z.hit=null;
          z.lunge=l;l.t=.5;check((paint()===idle)===v.calmN&&paint(0,'atk'),'평타 동작');
        }
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')foe.dead=true;
        else if(mode==='veil')foe.veil=true;
        else if(mode==='replace')foe.buffs.atk={...foe.buffs.atk};
        else if(mode==='change')foe.buffs.atk.p=10;
        else if(mode==='caster'){u.dead=true;check(weak(),'시전자가 쓰러져도 이미 약해진 적');delete foe.buffs.atk;}
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=245;j++){
            m.tick(.05);m.drain();check(!!weak()===!!foe.buffs.atk,'만료 '+j);
          }
        }else delete foe.buffs.atk;
        check(!weak(),'약화 해제');
        count++;
      }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='120,0,0,true','풀무, 꽃줄기, 이동과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'joker',[5,6,7,8,9,10,11,12,13,14,15,16,18,21,25],(mark,labels)=>{
    if(mark===8)L.assert(labels[0].includes('1명 명중 · 1명 공격 약화')&&labels[1]==='2연타','한 번과 두 번');
    if(mark===13)L.assert(labels[1].includes('3연타 · 1명 공격 약화'),'셋째에 공격 약화');
  });
};
