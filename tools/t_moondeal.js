// 한 칸씩 날아가는 패, 피해가 막힌 패, 갑옷에 남는 패를 같은 시전의 사건과 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','vertical','batch','cancel','cut',
      'blocked','boss','leave','empty','later','replaced','gone','expire','reset','clean','end','dead','veil'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('goni',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),vertical=mode==='vertical',v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'goni',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('arc',D.WI.goni,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally'),pal=foes[0],dx=vertical?0:side,dy=vertical?side:0;
      if(vertical){
        foes.forEach(o=>m.unplace(o));m.moveTo(u,5,side>0?1:7);
        foes.forEach((o,i)=>{o.x=5;o.y=u.y+side*(i+1);m.place(o);});
      }
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1000000,t:10});
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=side;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';v.fxK=mode==='small'?.55:1;v.calmN=mode==='still';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},mode!=='live'),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.moondeal,w=v.vu[pal.id],parts=v.skfx.filter(p=>p.a===a);
      const taps=[],marked=[],skids=[];
      check(c.id===id&&a.big===big&&a.s===side&&D.SKFX[id].motion,'두 동작');
      const range=duel&&side>0?5:6;
      check(a.tiles.length===range&&a.len===range*16&&Math.abs(a.angle-Math.atan2(dy,dx))<.001,'방향과 거리');
      check(a.plan.map(t=>Math.round(t*1000)).join()===(big?'120,240,360,413,467,520,573,627,680,1420':'143,285,428,571,714,856'),'여섯 타와 열 타');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const q=g.getImageData(0,0,v.W,v.H).data;
        let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
        return s;
      }
      const layer=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3));
      const first=layer(1);
      check(!!first===(mode!=='off')&&!trace()&&!layer(0),'손에 든 패와 빈 바닥');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      let back,edge;
      for(let i=1;i<=58;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===5)u.dead=true;
        if(mode==='leave'&&i===5)m.moveTo(pal,1,1);
        const dt=mode==='batch'&&i===1?1.65:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='later'&&ev.some(h=>h.t==='buff'&&h.id===pal.id&&h.s==='def')){
          pal.buffs.def={...pal.buffs.def};ev.push({t:'buff',id:pal.id,s:'def',p:pal.buffs.def.p});
        }
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[taps.length])<.051,'한 타 시각');
            taps.push({hits:[],guards:[]});
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).hits.push(h.id);
          if(h.t==='shd'&&h.v>0)taps.at(-1).guards.push(h.id);
          if(h.t==='buff'&&h.s==='def'&&h.p<0&&!(mode==='later'&&h.id===pal.id))marked.push(h.id);
          if(h.t==='knock'){
            const z=v.vu[h.id];
            if(z.tx!==h.x||z.ty!==h.y)skids.push([h.id,16*(h.x-z.tx),16*(h.y-z.ty)]);
          }
        }
        v.handle(ev);v.skFrame(dt);
        check(taps.length===a.beats.length&&taps.every((b,j)=>['hits','guards'].every(k=>b[k].join()===a.beats[j][k].map(o=>o.id).join())),'명중과 보호막');
        check(marked.join()===a.marked.join()&&skids.join()===a.skids.map(h=>[h.id,h.dx,h.dy]).join(),'방어와 밀린 거리');
        if(a.cut)check(!layer(0)&&!layer(1)&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&!a.end,'중단');
        if(i===1&&first&&!a.cut&&mode!=='batch')check((layer(1)===first)===v.calmN&&(!v.calmN||!v.shake),'패 펼치기');
        if(big&&['full','still','vertical'].includes(mode)){
          if(i===18)back=layer(1);
          if(i===20)edge=layer(1);
          if(i===24)check(new Set([back,edge,layer(1)]).size===(v.calmN?1:3),'패 뒤집기');
        }
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end===a.beats.at(-1),'마지막 장');
        for(const o of foes)check(!!M.worn(v,v.vu[o.id],'splinter')===marked.includes(o.id),'방어 약화 대상');
        check(!M.worn(v,v.vu[u.id],'splinter'),'시전자 제외');
        if(mode==='empty')check(!layer(0)&&!layer(1),'빈 길에 명중 없음');
        if(mode==='full'){
          check(layer(0)&&layer(1)&&a.skids.length===1,'막힌 네 명과 실제로 밀린 한 명');
          if(big){
            const p=v.scenes[0],old=p.t,burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const x=burst(.35);check(x&&burst(.57)!==x,'패가 박힌 자리');
            pal.veil=true;check(burst(.35)!==x,'숨은 표적');pal.veil=false;
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.35),'간소화');v[flag]=false;}
          }
        }
      }
      const cut=['cut','cancel'].includes(mode),n=duel?1:mode==='empty'?0:mode==='leave'?4:5;
      check(a.cut===cut&&a.beats.length===(cut?mode==='cut'?1:0:big?10:6),'전체 박자');
      if(!cut)check(a.end.hits.length===(mode==='blocked'?0:n),'끝 타격');
      check(marked.length===(big&&!cut?n-(mode==='later'?1:0):0),'약화 수');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      if(!marked.includes(pal.id))check(!trace(),'패 없는 갑옷');
      else{
        const b=pal.buffs.def;check(b.t===10&&b.p===(mode==='boss'?-12:-25),'방어 약화');
        pal.face=-side;w.hit=null;w.t=1;const idle=trace();w.t=.5;const left=trace('',1),right=trace('',2);w.t=1;
        pal.busy=0;pal.gauge=100;m.attack(pal,u);v.handle(m.drain());check(w.lunge,'평타');
        w.lunge.t=.5;const atk=trace('atk');w.lunge=null;
        delete pal.buffs.shd;m.hurt(pal,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
        w.hit.t=.5;const hit=trace('hit');
        check(idle&&new Set([idle,left,right,atk,hit]).size===(v.calmN?1:5),'걷고 공격하고 맞을 때의 패');
        if(mode==='replaced')pal.buffs.def={...b};
        else if(mode==='expire')b.t=0;
        else if(mode==='gone')w.gone=true;
        else if(mode==='clean')pal.buffs={};
        else if(mode==='veil')pal.veil=true;
        else if(mode==='dead')pal.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else delete pal.buffs.def;
        check(!trace(),'방어 약화 끝');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='100,0,true','그림패, 달과 방어, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'goni',[5,7,9,11,13,14,16,18,19,21,24,28],(mark,labels)=>{
    if(mark===19)L.assert(labels[0].includes('6타씩')&&labels[1].includes('10타씩')&&labels.every(l=>l.includes('1칸 밀침')),'다섯 명 중 한 명만 한 칸');
  });
};
