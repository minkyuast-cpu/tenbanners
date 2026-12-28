// 날개가 내리치는 칸은 고정된다. 이동으로 끊기는 여덟 타와 끝까지 이어지는 네 타, 동료에게 접어 준 방패를 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'buzz'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv);let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','cancel','cut','move','empty','batch','shield','outside','larger','block','reset','replace','same','expire','veil','fallen','win','shift','hurt','bare']){
        const id=D.wiUlt('buzz',big),key=mode==='inherit'?D.ascUltSk(id):id;
        function check(ok,msg){if(!ok)throw Error([key,right,mode,msg].join(' '));}
        const s=D.skillSample('fly',D.WI.buzz,key,true),m=s.sim,u=m.byId[m.heroId];
        const friends=m.live('ally'),foes=m.live('enemy'),ally=friends[1],foe=foes[0];
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);u.face=-1;m.moveTo(ally,9,3);m.moveTo(friends[2],9,5);
        }
        if(mode==='bare')friends.slice(1).forEach((o,i)=>m.moveTo(o,1,1+i));
        if(mode==='shield')foe.buffs.shd={p:1e6,t:6};
        if(mode==='larger')ally.buffs.shd={p:1e6,t:3};
        if(mode==='outside')m.moveTo(ally,1,1);
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,7));
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],friend=v.vu[ally.id];
        m.drain();v.skClock();check(s.cast(),'첫 시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.slip,steps=v.skfx.filter(o=>o.a===a);
        check(D.SKFX[id].motion&&a.big===big&&!a.end&&a.s===(right?-1:1)&&steps.length===2,'준비');
        check(Math.abs(a.first-(big?.627:.473))<.001&&Math.abs(a.span-(big?2.216:.692))<.001,'예고와 마지막');
        check(a.x===104&&a.y===74&&v.tele['q'+q],'예고 위치');
        function paint(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
          return sum;
        }
        const frame=()=>paint(()=>{for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
        const wear=o=>paint(()=>{const r=M.worn(v,o,'vow');if(r)M.dress(g,r,o,v,88,72,true,'fly_6','',0,1);});
        const old={};
        const tick=dt=>{
          for(const o of foes)old[o.id]=[o.x,o.y];
          m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
          const ev=m.drain();
          if(mode==='same'&&ev.some(e=>e.t==='buff'&&e.s==='shd'&&e.id===ally.id)){
            ally.buffs.shd={...ally.buffs.shd};
            ev.push({t:'buff',id:ally.id,s:'shd',p:Math.round(ally.buffs.shd.mx)});
          }
          v.handle(ev);v.skFrame(dt);return ev;
        };
        check(frame()&&!wear(w)&&!wear(friend),'보호막 미리 걸지 않기');
        const taps=[],gifts=[],pushed=[];
        for(let i=1;i<=90;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===(big?28:12))u.dead=true;
          if(mode==='shift'&&i===11)m.moveTo(u,u.x,5);
          if(mode==='move'&&i===(big?20:11)){m.moveTo(foe,1,1);v.vu[foe.id].x=v.vu[foe.id].y=1;}
          const ev=tick(mode==='batch'&&i===1?2.45:.05);
          if(i===5&&!a.cut)check(frame(),'날개 펴기');
          if(a.cut&&ev.length)check(!a.end&&!v.ultDim&&!v.scenes.length&&!w.cast&&!w.skp&&!frame(),'시전 중단');
          if(!ev.length||a.cut)continue;
          for(const e of ev){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0)taps.at(-1).push(e.id);
            if(e.t==='buff'&&e.s==='shd'&&!(mode==='same'&&e.id===ally.id))gifts.push(e.id);
            if(e.t==='knock'&&(old[e.id][0]!==e.x||old[e.id][1]!==e.y))pushed.push(e.id);
          }
          check(JSON.stringify(taps)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'타격 대상');
          check(a.x===104&&a.y===74&&frame(),'내리친 칸');
          if(!a.end){check(!wear(w)&&!wear(friend),'마지막 타격 전에는 방패 없음');continue;}
          check(a.end.at===v.gclk&&a.end===a.taps.at(-1),'마무리');
          if(mode==='full'&&big){
            const p=v.scenes[0],finish=()=>p.motion(g,p,.52,v);
            const back=paint(finish);check(back,'동료에게 날개 보내기');
            ally.veil=true;check(back!==paint(finish),'숨은 동료 제외');ally.veil=false;
          }
        }
        const cut=['cancel','cut'].includes(mode)||mode==='shift'&&big;
        check(a.cut===cut&&!v.skSeq[q]&&!v.tele['q'+q]&&!v.scenes.length&&!v.skfx.some(o=>o.a===a),'여운 종료');
        check(JSON.stringify(gifts)===JSON.stringify(a.allies)&&a.push.length===pushed.length,'실제로 막고 밀린 수');
        if(cut){
          check(a.taps.length===(mode==='cut'?(big?4:2):0),'중단 시점');
          check(!wear(w)&&!wear(friend),'시전 취소');
        }
        else{
          check(taps.length===(big?8:4)&&a.end,'네 번과 여덟 번');
          check(taps.at(-1).length===(mode==='empty'?0:['shield','move'].includes(mode)?4:5),'적 명중과 빗나감');
          if(mode!=='shift')check(gifts.length===(mode==='bare'?1:['same','outside'].includes(mode)?2:3)&&wear(w),'보호막 수');
          check(!!wear(friend)===gifts.includes(ally.id),'근처 동료');
          if(mode==='larger')check(friend.vow.full===1e6,'이미 더 두꺼운 보호막');
          const r=w.vow,b=r.shd;
          check(b===u.buffs.shd&&b.t===(big?12:10)&&b.p===r.full,'실제 보호막과 시간');
          w.t=1;const idle=wear(w);w.t=.5;const walk=wear(w);
          w.t=1;u.busy=0;u.gauge=100;m.attack(u,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const swing=wear(w);w.lunge=null;
          check(idle&&walk&&swing&&new Set([idle,walk,swing]).size===(v.calmN?1:3),'서기와 걷기, 치기');
          if(mode==='hurt'){
            w.hit={t:.5};check(wear(w)!==idle,'피격 자세');w.hit=null;
          }
          if(mode==='block'){
            const hp=u.hp;m.hurt(u,Math.round(b.p*.67),foe,{type:'phys'});tick(.05);
            check(r.block===v.gclk&&u.hp===hp&&b.p<r.full*.42&&wear(w)!==idle,'보호막으로 막기');
            const block=wear(w);tick(.45);check(wear(w)!==block,'남은 날개판');
            m.hurt(u,Math.ceil(b.p)+1,foe,{type:'phys'});tick(.05);
          }else if(mode==='reset')v.skReset();
          else if(mode==='replace')u.buffs.shd={...b};
          else if(mode==='expire')b.t=0;
          else if(mode==='fallen')u.dead=true;
          else if(mode==='veil')u.veil=true;
          else if(mode==='win')m.result='win';
          else delete u.buffs.shd;
          check(!wear(w),'보호막 해제');
        }
        count++;
      }
    // 전당 양쪽에서 실제 타격으로 생긴 방패를 본다. 적이 쓰러져 마지막 박자가 잘리지 않게 한다.
    for(const big of [false,true])for(const right of [false,true]){
      const key=D.wiUlt('buzz',big),spec={...D.arenaSpec(D.G.save,'h'),cls:'fly',ult:key,wiShow:'buzz',wiShowA:big};
      const duel=D.arenaDuel(spec,spec,{seed:483,hall:true,live:right});
      const m=duel.sim,u=right?duel.B:duel.A,target=right?duel.A:duel.B;
      target.hp=target.mhp=200000;u.busy=0;u.gauge=u.uc=100;
      m.moveTo(target,u.x+(right?-3:3),u.y);
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      v.liveDuel=right;v.calmN=v.lite=v.lowFx=false;v.fxK=1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();
      if(!m.cast(u,key,{x:target.x,y:target.y},true))throw Error(key+' 전당 시전');
      let hits=0;
      for(let i=0;i<=37;i++){
        if(i){m.t+=.1;m.seqTick(.1);}
        const ev=m.drain();
        hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0&&e.id===target.id).length;
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(.1);
      }
      const a=v.skLast[u.id].slip,r=M.worn(v,v.vu[u.id],'vow');
      if(!a.end||a.cut||a.taps.length!==(big?8:4)||a.taps.flatMap(z=>z.hits).length!==hits||
        !hits||!r||r.shd!==u.buffs.shd||r.a!==a||v.vu[target.id].vow)throw Error(key+' 전당 타격과 방패 '+right);
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='100,0,true','이륙과 연속 강하, 중단과 동료 방패, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'buzz',[5,7,9,11,13,17,21,26,28,31,34,38],(mark,labels)=>{
    if(mark===34)L.assert(labels[0].includes('5명 · 4타씩 · 4명 1칸 밀침')&&labels[1].includes('5명 · 8타씩 · 최대 2칸 밀침'),'네 번 내리치기와 여덟 번 쏘기');
  });
};
