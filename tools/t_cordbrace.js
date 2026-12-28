// 금줄이 놓인 칸, 쇠판 여덟 박자, 도발과 보호막의 서로 다른 끝을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','inf');
    const before=JSON.stringify(D.G.save),v=new D.View(cv);
    function pixels(fn){
      g.clearRect(0,0,v.W,v.H);fn();
      if(g.globalAlpha!==1||!g.getTransform().isIdentity)throw Error('캔버스 복구');
      const p=g.getImageData(0,0,v.W,v.H).data;
      let sum=0;for(let i=3;i<p.length;i+=4)sum+=p[i]*(1+i%1559);
      return sum;
    }
    let count=0;
    for(const big of [false,true])for(const right of [false,true]){
      for(const mode of ['full','inherit','lite','low','calm','batch','empty','ward','boss','swap','gear','expire','steal','veil','reset','dead','early','late','step','range','up','down','wall','duel']){
        const id=D.wiUlt('wonder',big),sk=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,what)=>{if(!ok)throw Error([sk,right,mode,what].join(' '));};
        const sample=D.skillSample('inf',D.WI.wonder,sk,true);
        let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='duel'){
          const duel=D.arenaDuel(u,u,{seed:27,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
        const friends=m.units.filter(o=>o.side===u.side&&o!==u);
        const sign=right?-1:1;
        let dx=sign,dy=0;
        if(mode==='inherit')u.dtype='magic';
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,1+i,1));
        if(mode==='ward')foes.forEach(o=>o.buffs.shd={p:1e6,mx:1e6,t:30});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='range')m.moveTo(friends[0],u.x-2*sign,u.y-1);
        if(mode==='wall')m.moveTo(u,sign===1?m.w-2:1,2);
        if(mode==='up'||mode==='down'){
          dy=mode==='down'?1:-1;dx=0;m.moveTo(foes[0],u.x,u.y+dy);
        }
        if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.vu={};v.tele={};v.ultDim=null;v.time=0;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.5:1;
        v.onScreen=()=>true;v.sfx=()=>{};
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.face=sign;u.busy=0;u.gauge=u.uc=100;
        const x=u.x,y=u.y;
        check(m.cast(u,sk,{x:x+dx,y:y+dy},true),'시전');
        v.handle(m.drain());
        const c=v.skLast[u.id],a=c.cordbrace,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
        const arm=()=>M.worn(v,w),ward=o=>M.worn(v,v.vu[o.id],'vow');
        const scene=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=scene(),beats=[],calls=[];let pulses=0;
        const len=c.e.tiles.length*16;
        check(a.big===big&&first&&fx.length===2&&fx.some(p=>p.k==='braceSurge')&&!arm()&&!ward(u)&&D.SKFX[id].motion,'준비');
        check(Math.abs(a.dx-dx)<.01&&Math.abs(a.dy-dy)<.01&&len===a.len,'겨눈 방향');
        if(mode==='wall'||dy)check(len===(dy?64:16),'지도 끝');
        for(let i=1;i<=78;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?19:18))u.dead=true;
          if(mode==='step'&&i===10){m.moveTo(u,x,2);m.moveTo(foes[1],x+2*sign,2);w.y=2;}
          const dt=mode==='batch'&&i===1?1.8:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain();
          if(mode==='swap'&&ev.some(e=>e.last))ev.push({t:'buff',id:u.id,s:'shd',p:u.buffs.shd.p});
          for(const e of ev){
            if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid)beats.push({at:m.t,hits:[],blocks:[]});
            if(e.t==='ultPulse'&&e.qid===c.qid){check(Array.isArray(e.ids),'사이 타격의 대상');pulses++;}
            if(e.t==='hit'&&e.by===u.id&&e.v>0)beats.at(-1).hits.push(e.id);
            if(e.t==='shd'&&e.v>0)beats.at(-1).blocks.push(e.id);
            if(e.t==='taunt'&&e.id===u.id){if(mode==='gear')e.g=1;else calls.push(...e.ids);}
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(mode==='calm'&&!a.end)check(scene()===first,'정지 동작');
          if(!ev.length)continue;
          if(a.cut){
            check(!a.end&&!scene()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length&&!arm()&&!ward(u),'중단');
            continue;
          }
          check(a.beats.length===beats.length&&a.beats.at(-1).at===v.gclk,'타격 시간');
          check(scene()&&a.x===x*16+8&&a.y===y*16+8&&a.len===len,'처음 겨눈 길');
          if(!a.end){check(!arm()&&!ward(u),'도발 전');continue;}
          check(a.end===a.beats.at(-1)&&a.calls.map(z=>z.id).join()===calls.join()&&!!arm()===!!calls.length,'도발');
          check(a.calls.every(z=>z.until===m.t+(big?6:5)/(mode==='boss'?2:1)),'남은 도발');
          for(const o of [u,...friends]){
            const has=ev.filter(e=>e.t==='buff'&&e.id===o.id&&e.s==='shd').length===1;
            check(has===!!ward(o)&&has===a.allies.includes(o.id),'보호막 대상');
            if(has)check(ward(o).shd===o.buffs.shd&&ward(o).shd.t===(big?12:10),'보호막 시간');
          }
          if(mode==='range')check(!!ward(friends[0])===big,'세 칸 거리');
          if(mode==='step')check(!a.end.hits.includes(foes[1].id)&&a.beats[0].hits.includes(foes[1].id),'비킨 적');
          if(mode==='veil'){
            const f=friends[0];u.veil=f.veil=true;
            check(!scene()&&!ward(f)&&!ward(u)&&!arm(),'은신한 시전자와 동료');
            u.veil=f.veil=false;
            check(scene()&&ward(f)&&ward(u)&&arm(),'은신이 끝나면 남은 장비');
          }
          if(mode==='full'&&big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.48,v)),pic=tail();
            check(pic&&p.cordbrace===a,'방패 조각');
            const f=v.vu[friends[0].id];f.x++;check(pic!==tail(),'이동 중인 동료');f.x--;
            u.veil=true;check(!scene()&&!tail(),'은신');u.veil=false;
          }
        }
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!scene()&&!v.skfx.some(p=>p.a===a),'장면 끝');
        check(a.cut===(mode==='early'||mode==='late'),'시전 중단 여부');
        check(JSON.stringify(a.beats)===JSON.stringify(beats),'맞은 적과 막은 적');
        if(a.cut){count++;continue;}
        check(a.beats.length===(big?8:3)&&pulses===(big?4:0),'본타와 사이 타격');
        if(mode==='full'){
          check(a.beats.every(b=>b.hits.length===5)&&a.allies.length===3,'다섯 명을 치고 세 명을 보호');
          check(beats.map(z=>Math.round(z.at*20)).join()===(big?'3,6,8,11,13,16,18,21':'8,16,23'),'세 타와 여덟 타');
        }
        if(mode==='empty'||mode==='ward')check(beats.every(b=>!b.hits.length)&&!!arm()===(mode==='ward'),'도발과 피해');
        const paint=(o,step=0)=>pixels(()=>M.dress(g,o===u?arm():ward(o),v.vu[o.id],v,88,72,true,'inf_6','',step,2));
        if(arm()){
          w.t=1;w.lunge=w.hit=null;
          const idle=paint(u);check(idle,'손목의 장비');w.t=.5;
          check((paint(u,1)===paint(u,2))===v.calmN,'걸음');w.t=1;
          w.hit={t:.48};check((paint(u)===idle)===v.calmN,'피격');w.hit=null;
          u.veil=true;check(!arm(),'은신');u.veil=false;check(arm(),'은신 끝');
          if(['full','calm','duel'].includes(mode)){
            u.busy=0;m.attack(u,foes[0]);v.handle(m.drain());check(w.lunge,'공격');
            w.lunge.t=.5;check((paint(u)===idle)===v.calmN,'손목 내밀기');w.lunge=null;
          }
        }
        if(mode==='full'||mode==='calm'){
          const f=friends[0],hp=f.hp,start=paint(f);
          const fw=v.vu[f.id];fw.t=.5;
          check((paint(f,1)===paint(f,2))===v.calmN,'동료의 걸음');fw.t=1;
          fw.lunge={dx:sign,dy:0,t:.5};check((paint(f)===start)===v.calmN,'동료의 공격');fw.lunge=null;
          m.hurt(f,Math.floor(f.buffs.shd.p*.65),foes[0]);v.handle(m.drain());
          const block=paint(f);check(hp===f.hp&&ward(f).block===v.gclk&&block!==start,'동료가 맞을 때');
          m.t+=.4;v.skClock();check((block===paint(f))===v.calmN&&start!==paint(f),'남은 보호막');
          m.hurt(f,f.buffs.shd.p+1,foes[0]);v.handle(m.drain());
          check(!ward(f)&&ward(u)&&arm(),'한 사람만 소진');
        }
        if(mode==='dead'){
          u.dead=true;check(ward(friends[0]),'동료에게는 남음');
        }else if(mode==='reset')v.skReset();
        else if(mode==='steal'){
          foes.forEach(o=>o.hate='other');check(!arm()&&ward(u),'도발만 풀림');
          u.buffs.shd={...u.buffs.shd};
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e5);
          for(let j=0;j<245;j++){
            m.tick(.05);m.drain();
            check(!!ward(u)===!!u.buffs.shd&&!!arm()===foes.some(o=>o.hate===u.id&&o.hateT>m.t),'자연 만료');
          }
        }else m.result='win';
        check(!arm()&&!ward(u),'장비 해제');
        count++;
      }
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='96,0,0,true','금줄과 팔찌, 도발, 아군 보호막, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'wonder',[5,7,9,11,13,15,16,17,19,21,23,26,32],(mark,labels)=>{
    if(mark===32)L.assert(labels[0].includes('5명 · 3타씩 · 3명 보호막')&&labels[1].includes('5명 · 8타씩 · 3명 보호막'),'타격과 보호');
  });
};
