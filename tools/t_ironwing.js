// 몸을 따라 도는 창과 자리에 남는 창. 밀린 거리와 주고받은 양은 실제 사건으로 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','pike');
    const save=JSON.stringify(D.G.save);
    const modes=['full','inherit','duel','live','off','lite','low','manual','calm','batch','early','late','shield',
      'edge','boss','empty','move','dodge','dry','cap','room','omit','other','distant','hidden'];
    let n=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('mando',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const sample=D.skillSample('pike',D.WI.mando,key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='duel'||mode==='live'){
        const duel=D.arenaDuel(u,u,{seed:14,hall:1,hpk:6,live:mode==='live'});
        m=duel.sim;u=side>0?duel.A:duel.B;foes=[side>0?duel.B:duel.A];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const f=foes[0],team=m.live(u.side);
      if(mode==='empty'||mode==='edge')foes.forEach((o,j)=>m.moveTo(o,j+1,1));
      if(mode==='edge'){m.moveTo(u,side>0?m.w-2:1,4);m.moveTo(f,u.x+side,4);}
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={t:8,p:1e6});
      if(mode==='dry')foes.forEach(o=>o.gauge=0);
      if(mode==='cap')team.forEach(o=>o.gauge=100);
      if(mode==='room'){team[1].gauge=98;team[2].gauge=93;}
      if(mode==='distant')m.moveTo(team[1],1,1);
      const x=u.x,y=u.y;
      u.busy=0;u.gauge=u.uc=100;u.face=side;u.mmp=u.mp=999;
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:18,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.tele={};v.ultDim=null;v.time=v.shake=0;v.sfxT={};v.liveDuel=mode==='live';
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=216;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='manual'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.wing,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      check(c.id===id&&a.big===big&&a.s===side&&D.SKFX[id].motion,'창과 방향');
      check(a.times.map(t=>Math.round(t*1000)).join()===(big?'57,400,744,1087,1430':'199,399,598'),'타격 시각');
      check(c.S.eff[0].m===(big?2.9:2.2)&&c.S.eff[1].n===2,'피해와 밀기');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓 복구');
        const p=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<p.length;j+=4)sum+=(p[j]+p[j-1])*(j%2431+1);
        return sum;
      }
      const paint=(layer=-1)=>pixels(()=>fx.forEach(q=>{
        if(layer===-1||q.L===layer)X.KINDS[q.k].draw(g,q,q.t/q.dur,v.time,v);
      }));
      const first=paint(),taps=[],push=[],loss=[],gifts=[],frames=[];
      check(!!first===(mode!=='off')&&!a.end&&!a.taps.length,'첫 그림');
      u.veil=true;check(!paint(),'숨은 시전자');u.veil=false;
      for(let j=1;j<=60;j++){
        if(j===1&&mode==='early'||j===6&&mode==='late')u.dead=true;
        if(j===6&&mode==='move'){m.moveTo(u,1,1);w.x=w.tx=1;w.y=w.ty=1;}
        if(j===6&&mode==='dodge')m.moveTo(f,1,1);
        if(j===6&&mode==='hidden')f.veil=true;
        const dt=j===1&&mode==='batch'?1.6:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||!['knock','gauge'].includes(e.t));
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='ultPulse'||e.t==='beat')){
            if(mode!=='batch')check(Math.abs(a.times[taps.length]-m.t)<.05001,'박자 '+j);
            taps.push({hits:[],blocks:[]});
          }
          if(mode==='hidden'&&e.id===f.id&&f.veil)continue;
          if(e.t==='hit'&&e.v>0&&e.by===u.id&&e.type==='phys')taps.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)taps.at(-1).blocks.push(e.id);
          if(e.t==='knock'){
            const o=v.vu[e.id],dx=16*(e.x-o.tx),dy=16*(e.y-o.ty);
            if(dx||dy)push.push([e.id,dx,dy]);
          }
          if(e.t==='gauge'&&e.by===u.id)(e.v>0?gifts:loss).push([e.id,Math.abs(e.v)]);
        }
        const last=ev.findIndex(e=>e.t==='beat'&&e.last);
        if(last>=0&&mode==='other'){
          ev.splice(last+1,0,{t:'gauge',id:f.id,by:u.id,v:33},{t:'gauge',id:team[1].id,by:f.id,v:7});
          ev.push({t:'gauge',id:f.id,by:u.id,v:-23});
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut){
          check(!paint()&&!a.end&&!v.scenes.length&&!w.cast&&!w.skp&&!v.ultDim,'중단');
          continue;
        }
        if(j===1&&first&&mode!=='batch')check((first===paint())===v.calmN,'동작 줄이기');
        if(!a.end)check(!a.loss.length&&!a.gifts.length,'마지막 전');
        if(!ev.length)continue;
        check(taps.length===a.taps.length&&a.taps.at(-1).at===v.gclk,'실제 박자');
        if(mode==='full')frames.push(paint());
        if(!a.end)continue;
        check(a.x===(big?x:u.x)*16+8&&a.y===(big?y:u.y)*16+6,'막타 중심');
        if(v.calmN)check(!v.shake&&!v.scenes.length&&!paint(0)&&paint()===first,'고정한 창');
        if(mode==='full'){
          const hold=v.gclk;v.gclk+=.32;
          for(const o of big?[f,team[1]]:[f]){
            const z=v.vu[o.id],start=paint(1);
            z.x+=1;check(start&&start!==paint(1),'게이지가 바뀐 사람 따라가기');
            z.x-=1;o.veil=true;check(start!==paint(1),'숨은 사람');o.veil=false;
          }
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.27)&&tail(.27)!==tail(.65),'쇠깃 회수');
            u.dead=true;check(!paint()&&!tail(.27),'사망');u.dead=false;
            m.result='win';check(!paint()&&!tail(.27),'종료');m.result=null;
          }
          v.gclk=hold;
        }
      }
      n++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(q=>q.a===a)&&!paint(),'그림 종료');
      check(a.taps.length===taps.length&&a.taps.every((b,j)=>['hits','blocks'].every(k=>b[k].map(h=>h.id).join()===taps[j][k].join())),'명중과 막힘');
      if(mode==='early'||mode==='late'){check(a.cut&&!a.end&&!!a.taps.length===(mode==='late'),'중단 시각');continue;}
      check(a.end===a.taps.at(-1)&&a.taps.length===(big?5:3),'끝 박자');
      check(a.end.push.map(d=>[d.id,d.dx,d.dy]).join()===push.join(),'밀린 거리');
      check(a.gifts.map(h=>[h.id,h.n]).join()===gifts.join()&&a.loss.map(h=>[h.id,h.n]).join()===loss.join(),'실제 게이지');
      if(mode==='full'){
        check(frames.every(Boolean)&&new Set(frames).size===a.times.length,'박자마다 다른 그림');
        check(taps.every(h=>h.hits.length===5)&&push.length===(side>0?4:5)&&push.every(([,dx,dy])=>Math.abs(dx)+Math.abs(dy)===32),'다섯 명과 두 칸');
        check(loss.length===5&&loss.every(h=>h[1]===(big?45:30))&&gifts.length===(big?2:0),'양쪽 게이지');
      }
      if(['edge','boss','empty','omit'].includes(mode))check(!push.length,'밀리지 않음');
      if(mode==='shield')check(taps.every(h=>!h.hits.length&&h.blocks.length===5)&&push.length&&loss.length===5,'보호막과 밀기');
      if(mode==='move')check(!!a.end.hits.length===big,'남은 여진');
      if(mode==='dodge'||mode==='hidden')check(taps[0].hits.includes(f.id)&&!taps.at(-1).hits.includes(f.id),'피한 적');
      if(mode==='dry'||mode==='omit')check(!a.loss.length,'깎이지 않음');
      if(mode==='cap'||mode==='omit')check(!a.gifts.length,'차지 않음');
      if(big&&mode==='room')check(gifts.map(h=>h[1]).join()==='2,7','빈 만큼만');
      if(big&&mode==='distant')check(gifts.length===1,'멀리 있는 아군');
    }
    return [n,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='100,0,0,true','쇠 창과 쇠날개, 게이지와 밀기, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'mando',[5,7,9,11,13,16,19,21,24,29],(mark,labels)=>{
    if(mark===29)L.assert(labels[0].includes('5명 · 3타씩 · 4명 2칸 밀침')&&labels[1].includes('5명 · 5타씩 · 4명 2칸 밀침'),'세 번과 다섯 번');
  });
};
