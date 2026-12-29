// 실제 타격 순서와 갈라진 촉의 연결, 첫 적이 쓰러졌을 때의 재조준, 게이지가 오른 사람을 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','batch','cancel','cut','blocked','chase','solo','hidden','cap'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('greenarrow',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'greenarrow',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('arc',D.WI.greenarrow,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally');
      if(mode==='chase')foes[0].hp=1;
      if(mode==='solo')foes.slice(1).forEach(o=>o.dead=true);
      if(mode==='cap')m.units.forEach(o=>o.gauge=100);
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1000000,t:10});
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=side;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';v.fxK=mode==='small'?.55:1;v.calmN=mode==='still';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,foes[0],mode!=='live'),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.splitflight,parts=v.skfx.filter(p=>p.a===a);
      check(a.big===big&&c.id===id&&D.SKFX[id].motion,'두 동작');
      const count=big?20:5,seen=[],links=[],gifts=[];
      check(a.plan.length===count,'박자 수');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const q=g.getImageData(0,0,v.W,v.H).data;
        let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
        return s;
      }
      const layer=k=>paint(()=>{for(const p of parts)if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=layer(1);
      check(!!first===(mode!=='off')&&!!layer(0)===!!first,'첫 시위와 발밑');
      if(mode==='hidden')foes[0].veil=true;
      for(let i=1;i<=57;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===6)u.dead=true;
        const dt=mode==='batch'&&i===1?2.7:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[seen.length])<.051,'시각');
            seen.push(h.ids[0]);
          }
          if(h.t==='chain')links.push(h.a+'>'+h.b);
          if(h.t==='gauge'&&h.v>0)gifts.push(h.id+'+'+h.v);
        }
        v.handle(ev);v.skFrame(dt);
        check(a.taps.map(b=>b.id).join()===seen.join(),'매 타 표적');
        if(a.cut)check(!layer(0)&&!layer(1)&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp&&!a.end,'중단');
        if(i===1&&first&&!a.cut&&!['batch','hidden'].includes(mode))check((layer(1)===first)===v.calmN,'당기는 시위');
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        const b=a.end;
        check(b===a.taps.at(-1),'마지막 타격');
        if(mode==='hidden'){check(!b.target,'은신');continue;}
        check(b.links.map(z=>z.from.id+'>'+z.id).join()===links.join(),'두 표적 사이');
        check(b.gifts.map(z=>z.id+'+'+z.amount).join()===gifts.join(),'실제로 오른 게이지');
        if(mode==='blocked')check(a.taps.concat(b.links).every(z=>z.guard&&!z.hit),'막힌 촉');
        if(mode==='cap')check(!gifts.length,'가득 찬 게이지');
        if(mode==='full'){
          check(links.length===(big?2:1)&&gifts.length===2,'갈라진 횟수');
          check(!v.shapes.some(z=>z.k==='bolt')&&a.taps.concat(b.links).every(z=>z.hit&&!z.guard),'명중한 촉');
          check(layer(0)&&layer(1),'연사와 발밑');
          if(big){
            const p=v.scenes[0],old=p.t,burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const x=burst(.2);check(x&&burst(.52)!==x,'떨어지는 축');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.35),'간소화');v[flag]=false;}
          }
        }
        if(mode==='solo'||duel)check(!b.links.length,'곁에 다른 적이 없음');
      }
      if(mode==='chase')check(big?seen.length===20&&seen[0]!==seen[1]:seen.length===1&&a.cut,'다음 적 추격');
      else if(mode==='cancel'||mode==='cut')check(a.cut&&seen.length===(mode==='cancel'?0:big?2:1),'도중 중단');
      else check(a.end&&seen.length===count,'끝 타격');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      cases++;
    }
    return [cases,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='64,0,true','다섯 발과 스무 발, 갈라진 촉과 추격, 전당과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'greenarrow',[5,6,7,8,9,10,11,12,14,16,18,20,21,22,23,24,26]);
};
