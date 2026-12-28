// 찍은 땅과 동료를 정하는 기준점이 다르다. 양편에서 똑같이 시전하고 받은 보호막을 하나씩 걷는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','fly');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['full','inherit','low','lite','calm','batch','early','late','empty','edge','leave','boss',
      'shield','strong','reach','same','expire','dead','reset','replace','caster','over'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('kara',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('fly',D.WI.kara,key,true),m=s.sim,u=m.byId[m.heroId];
      const foes=m.live('enemy'),friend=m.live('ally').find(o=>o!==u),mirror=x=>right?m.w-1-x:x;
      const target={x:mirror(mode==='edge'?0:6),y:4};
      if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=mirror(o.x);m.place(o);});
      }
      if(mode==='strong')friend.buffs.shd={p:900,t:16};
      if(mode==='reach')m.moveTo(friend,mirror(1),3);
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:9});
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:21,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const w=v.vu[u.id],f=v.vu[friend.id],coat=f.attire={test:true},ward=()=>M.worn(v,f,'vow');
      m.drain();v.skClock();u.busy=0;u.face=right?-1:1;
      check(m.cast(u,key,target,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.draft,fx=v.skfx.filter(p=>p.a===a);
      check(a.big===big&&!a.land&&!a.end&&fx.length===2&&D.SKFX[id].motion,'시작');
      check(a.x===target.x*16+8&&a.y===72,'착지점 '+a.x+' '+a.y);
      check(Math.abs(a.first-(big?.50416:.49))<1e-6&&Math.abs(c.e.dur-(big?1.24:.49))<1e-6,'박자 '+a.first);
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
        return sum;
      }
      const draw=part=>pixels(()=>fx.forEach(p=>{
        if(!part||part===p.k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
      }));
      const first=draw(),hits=[],push=[],gifts=[];
      check(first&&!draw('draftShelf')&&!ward(),'착지 전');u.veil=true;check(!draw(),'숨기');u.veil=false;
      for(let i=1;i<=65;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?20:9))u.dead=true;
        if(mode==='leave'&&i===(big?16:8))m.moveTo(foes[0],4,1);
        const dt=i===1&&mode==='batch'?1.6:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain();
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
          if(e.t==='buff'&&e.s==='shd'&&e.p>0&&(mode!=='same'||e.id!==friend.id))gifts.push(e.id);
        }
        if(mode==='same'&&ev.some(h=>h.last))ev.push({t:'buff',id:friend.id,s:'shd',p:friend.buffs.shd.p});
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===6&&!a.cut&&!a.land)check(!draw('draftShelf')&&((draw()===first)===v.calmN),'접은 천');
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!w.vow&&!ward()&&!draw()&&!w.cast&&!v.ultDim&&!v.scenes.length,'도중 중단');continue;
        }
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk&&a.land===a.taps[0],'착지 시각');
        check(draw('draftShelf')&&draw('draftSail'),'땅과 천');
        if(!a.end){check(!ward()&&!w.vow&&!a.push.length&&!gifts.length,'마지막 박자 전');continue;}
        check(a.end===a.taps.at(-1)&&a.push.map(z=>z.id).join()===push.join(),'실제 밀림');
        check(a.allies.join()===gifts.join()&&f.attire===coat,'보호막과 원래 장비');
        for(const id of gifts){
          const actor=v.vu[id],r=M.worn(v,actor,'vow');
          check(r&&actor.traces&&r.a===a&&r.shd===actor.u.buffs.shd&&r.shd.t===(big?12:10),'보호막 주인과 시간');
        }
        if(mode==='strong')check(ward().full===900,'두꺼운 보호막');
        if(mode==='reach')check(!!ward()===big&&gifts.length===(big?3:2),'세 칸 거리');
        if(mode==='same')check(!ward(),'같은 크기로 바뀐 보호막');
        if(mode==='boss')check(!push.length,'보스');
        if(mode==='full'){
          check(hits.every(h=>h.length===5)&&gifts.length===3&&push.length>0,'다섯 명과 세 명');
          check(Math.max(...a.push.map(z=>Math.hypot(z.dx,z.dy)))===(big?32:16),'밀린 거리');
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.52,v));
            const l=tail();f.x+=.7;check(l&&tail()!==l,'이동 중인 아군');f.x-=.7;
            u.veil=true;check(!tail(),'숨은 시전자');u.veil=false;
          }
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'장면 끝');
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&a.taps.length===(cut?big&&mode==='late'?4:0:big?5:1),'전체 타수 '+a.taps.length);
      check(a.taps.every((b,j)=>b.hits.map(h=>h.id).join()===hits[j].join()),'매 타격 대상');
      if(mode==='full')check(a.taps.map(z=>Math.round(z.at*20)).join()===(big?'11,13,15,17,25':'10'),'박자');
      if(['empty','edge','shield'].includes(mode))check(!hits.flat().length,'빈 땅과 흡수');
      if(mode==='leave')check(hits[0].length===(big?5:4)&&hits.at(-1).length===4,'범위 이탈');
      if(ward()){
        const paint=(step=0)=>pixels(()=>M.drawTraces(g,f,v,88,72,'pike_6','',step,2));
        f.t=1;f.hit=f.lunge=null;
        const idle=paint();check(idle,'착용');
        f.t=.5;check((paint(1)===paint(2))===v.calmN,'걸음');f.t=1;
        f.hit={t:.5};check((paint()===idle)===v.calmN,'피격');f.hit=null;
        friend.veil=true;check(!ward()&&!paint(),'은신');friend.veil=false;check(ward(),'다시 보이기');
        if(mode==='full'||mode==='calm'){
          friend.gauge=100;m.attack(friend,foes[0]);v.handle(m.drain());
          check(f.lunge,'평타');f.lunge.t=.5;
          const strike=paint();f.lunge=null;
          check((paint()===strike)===v.calmN,'공격');
          const before=paint(),hp=friend.hp;
          m.hurt(friend,Math.floor(ward().full*.6),foes[0],{type:'phys'});v.handle(m.drain());
          const block=paint();
          check(ward().block===v.gclk&&hp===friend.hp&&before!==block,'흡수');
          m.t+=.4;v.skClock();check((block===paint())===v.calmN&&before!==paint(),'얇아진 보호막');
          m.hurt(friend,ward().shd.p+1,foes[0]);v.handle(m.drain());
        }else if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')friend.dead=true;
        else if(mode==='replace')friend.buffs.shd={...friend.buffs.shd};
        else if(mode==='caster'){
          u.dead=true;check(ward()&&!M.worn(v,w,'vow'),'받은 동료는 유지');delete friend.buffs.shd;
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<245;j++){
            m.tick(.05);m.drain();check(!!ward()===!!friend.buffs.shd,'만료 '+j);
          }
        }else delete friend.buffs.shd;
        check(!ward()&&!paint()&&f.attire===coat,'해제');
        if(!['over','reset','expire','caster'].includes(mode))check(M.worn(v,w,'vow'),'본인 보호막 유지');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='88,0,0,true','내리꽂기와 날개 보호막, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'kara',[6,8,9,10,12,14,16,17,19,22,26,32],(mark,labels)=>{
    if(mark===10)L.assert(labels[0].includes('5명 명중 · 4명 1칸 밀침')&&labels[1].includes('5명 명중'),'첫 착지');
    if(mark===32)L.assert(labels[1].includes('5명 · 5타씩 · 최대 2칸 밀침'),'다섯째 타격');
  });
};
