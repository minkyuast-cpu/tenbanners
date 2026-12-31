// 겹쳐 들어오는 가속 타격과 빛살이 피해를 낸 바로 그 자리에서만 터져야 한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const specs={
    quicksilver:{slot:'skate',taps:[12,36],targets:4},
    frieren:{slot:'rack',taps:[10,21],targets:1},
    jongin:{slot:'kiln',taps:[4,8],targets:1}
    // sk2: 사우론은 눈의 탑(소환수)으로 다시 지어 뺐다 (src/sk2_5c.js)
  };
  const result=await page.evaluate(specs=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','live','auto','small','calm','batch','shield','interrupt','off','expire','replace','clear','reset','end','dead','owner','boss','resist','swap'];
    let count=0;
    for(const [id,spec] of Object.entries(specs)){
      const skate=id==='quicksilver',rack=id==='frieren',eye=id==='sauron',cls=D.WI[id].cls,save=D.newSave('봄',cls),before=JSON.stringify(save);
      const views=[new D.View(cv),new D.View(cv)];
      for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
        const base=D.wiUlt(id,big),key=['live','inherit'].includes(mode)?D.ascUltSk(base):base;
        const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
        const duel=mode==='arena'||mode==='live',v=views[+duel];
        let m,u,rows;
        if(duel){
          const spec=Object.assign(D.arenaSpec(save,'h'),{cls,ult:base,wiShow:id,wiShowA:big});
          const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
          m=d.sim;u=side>0?d.A:d.B;rows=D.ARENA.map;
          m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};u.skills=[key];
        }else{
          const sample=D.skillSample(cls,D.WI[id],key,true);m=sample.sim;u=m.byId[m.heroId];rows=sample.rows;
          if(side<0){
            m.units.forEach(o=>m.unplace(o));
            m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
          }
        }
        if(mode==='swap'&&rack){
          const extra=D.enemySpec('goblin',50,{x:u.x+side,y:u.y+1});
          extra.side=side>0?'enemy':'ally';extra.hp=extra.mhp*=8;m.add(extra);
        }
        const foes=m.live(side>0?'enemy':'ally');
        for(const o of foes){
          if(mode==='boss')o.role='boss';
          if(mode==='resist')o.fx={stRes:.35};
          if(mode==='shield')o.buffs.shd={p:1000000,t:10};
          o.gauge=95;
        }
        u.face=side;u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
        v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=256;v.H=cv.height=192;v.k=v.spd=1;v.cam={x:0,y:0};
        v.onScreen=()=>mode!=='off';v.liveDuel=mode==='live';v.sfx=()=>{};
        v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';v.fxK=mode==='small'?.55:1;v.calmN=mode==='calm';
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,skate?null:eye?{x:foes[0].x,y:foes[0].y}:foes[0],mode!=='live'),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.motionState,actor=v.vu[u.id],parts=v.skfx.filter(p=>p.a===a);
        check(a.big===big&&a===c[spec.slot]&&parts.length===(mode==='off'?0:2),'두 층');
        function paint(fn){
          g.clearRect(0,0,v.W,v.H);fn();check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
          const q=g.getImageData(0,0,v.W,v.H).data;
          let s=0;for(let i=0;i<q.length;i+=4)s+=(q[i]+q[i+1]+q[i+3])*(i%4093+1);
          return s;
        }
        const scene=()=>paint(()=>{for(const p of parts)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
        const first=scene(),taps=[],marks=[];
        check(!!first===(mode!=='off'),'준비');
        for(let i=1;i<=(eye?68:60);i++){
          if(i===1&&mode==='interrupt')u.dead=true;
          if(i===5&&mode==='swap'&&rack&&a.taps.length){
            const hit=a.taps[0].hits[0];if(hit)m.byId[hit.id].dead=true;
          }
          const dt=i===1&&mode==='batch'?(eye?2.35:1.85):.05;
          m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
          const ev=m.drain();
          for(const h of ev){
            if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
              if(mode!=='batch')check(Math.abs(m.t-a.times[taps.length])<.051,'박자');
              taps.push({hits:[],blocks:[]});
            }
            if(h.t==='hit'&&h.by===u.id&&h.v>0)taps.at(-1).hits.push(h.id);
            if(h.t==='shd'&&h.v>0)taps.at(-1).blocks.push(h.id);
            if(h.t==='status'&&h.s==='mark')marks.push(h.id);
          }
          v.handle(ev);v.skFrame(dt);
          check(a.taps.length===taps.length,'타수');
          if(!a.end)check(!a.landing&&!a.marks.length,'마지막 이동과 표식');
          if(a.cut)check(!scene()&&!v.scenes.length&&!v.ultDim&&!actor.cast&&!actor.skp&&!a.end,'중단');
          if(!ev.some(e=>e.qid===c.qid&&e.last))continue;
          const jump=ev.find(h=>h.t==='blink'&&h.id===u.id);
          check(!!jump===!!a.landing&&a.end===a.taps.at(-1),'착지');
          if(jump)check(a.landing.x===jump.x*16+8&&a.landing.y===jump.y*16+10,'착지 칸');
          if(mode==='full'){
            check(scene()&&scene()!==first&&a.end.hits.length===spec.targets,'결정타');
            if(rack)check(a.taps.reduce((n,b)=>n+b.push.length,0)===(big?3:2),'밀리는 횟수');
          }
        }
        check(a.cut===(mode==='interrupt'||mode==='swap'&&rack&&!big),'중단 여부');
        if(mode==='swap'&&rack&&big)check(a.end.hits[0].id!==a.taps[0].hits[0].id,'각성 추격 대상');
        check(taps.every((b,j)=>['hits','blocks'].every(k=>b[k].join()===a.taps[j][k].map(o=>o.id).join())),'실제 적중');
        if(!a.cut)check(taps.length===spec.taps[+big],'끝 박자');
        if(mode==='shield')check(!a.end.hits.length&&a.end.blocks.length,'보호막');
        check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 종료');
        const wear=()=>M.worn(v,actor);
        check(marks.join()===a.marks.map(h=>h.id).join()&&!!wear()===!!marks.length,'표식이 남은 동안만');
        if(marks.length){
          const o=m.byId[marks[0]],w=v.vu[o.id],z=o.st.mark;
          for(const other of marks.slice(1))delete m.byId[other].st.mark;
          const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,100,84,'',pose,step,3));
          const dress=(pose='',step=0)=>paint(()=>{
            const r=wear();if(r)for(const f of [false,true])M.dress(g,r,actor,v,100,84,f,'',pose,step,3);
          });
          const scale=mode==='boss'?.5:mode==='resist'?.65:1;
          if(!duel)check(Math.abs(z.t-(big?10:8)*scale)<.001&&z.p===(big?25:20),'표식의 시간과 힘');
          u.face=side;actor.hit=w.hit=null;actor.lunge=null;
          const looks=[dress(),dress('',1),dress('',2)],pin=trace();
          m.attack(u,o);v.handle(m.drain());check(actor.lunge,'평타');u.face=side;actor.lunge.t=.5;
          looks.push(dress('atk'));actor.lunge=null;
          m.hurt(u,3,o,{type:'phys'});v.handle(m.drain());check(actor.hit,'피격');u.face=side;actor.hit.t=.5;
          looks.push(dress('hit'));
          check(pin&&looks[0]&&new Set(looks).size===(v.calmN?1:5),'발걸음과 타격');
          if(eye&&big){
            check(M.worn(v,w,'snare')&&o.st.slow.t>0,'발목의 둔화');
            delete o.st.slow;
            check(!M.worn(v,w,'snare')&&trace()&&dress(),'둔화만 먼저 해제');
          }
          if(mode==='expire')z.t=0;
          else if(mode==='replace')o.st.mark={...z};
          else if(mode==='owner')z.by='other';
          else if(mode==='dead')o.dead=true;
          else if(mode==='end')m.result='win';
          else if(mode==='reset')v.skReset();
          else delete o.st.mark;
          check(!trace()&&!dress(),'마지막 표식 해제');
        }
        count++;
      }
      if(JSON.stringify(save)!==before)throw Error('저장 변경');
    }
    return [count,D.skfx.stat.err];
  },specs);
  L.assert(result[0]===252&&!result[1],'은날, 빛살, 불꽃 창과 낙인의 타격과 해제 '+result);
  const replay=require('./skill-replay'),marks=[5,6,8,10,12,15,18,20,22,25,29];
  for(const id of Object.keys(specs)){
    // 이전 도감이 남으면 그쪽 버튼으로 시간을 넘기고 새 도감은 준비 화면만 찍힌다.
    await page.evaluate(()=>DS.ui.closeAll());
    await page.waitForSelector('.sg-pair',{state:'detached'});
    await replay(page,shot,L,id,marks);
    const time=await page.evaluate(()=>{
      const bars=document.querySelectorAll('.sg-pair .sg-meter i');
      return bars.length===1?5.5*parseFloat(bars[0].style.transform.slice(7)):-1;
    });
    L.assert(Math.abs(time-marks.at(-1)/10)<.001,'도감 재생 위치 '+id);
  }
};
