// 실제로 맞은 적, 손목의 화상, 방어가 깎인 팔과 불붙은 칸은 서로 다른 판정을 따른다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const views=[new D.View(cv),new D.View(cv)],save=JSON.stringify(D.G.save);
    const modes=['full','inherit','arena','live','auto','lite','low','manual','calm','off','batch','early','break','move',
      'empty','dodge','shield','immune','strong','later','boss','vertical','edge','omit','veil','dead','over','reset',
      'replace','expire','drop','switch','owner','clean'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('gohan',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='arena'||mode==='live',v=views[+duel];
      const s=D.skillSample('fly',D.WI.gohan,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:47,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];
        m.moveTo(d.A,4,4);m.moveTo(d.B,5,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      if(mode==='edge')m.moveTo(u,side<0?3:m.w-4,1);
      if(mode==='vertical')m.moveTo(foes[0],u.x,u.y+side);
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:18});
      if(mode==='immune')foes.forEach(o=>o.fx={...o.fx,immune:{burn:1}});
      if(mode==='strong')foes.forEach(o=>o.st.burn={p:9,t:22,by:'other',acc:0});
      if(mode==='auto')u.auto=true;
      foes.forEach(o=>o.face=-side);u.face=side;u.busy=0;u.uc=u.gauge=100;
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.shake=0;v.tele={};v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:208;v.H=cv.height=duel?192:160;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='low';v.lite=mode==='lite';v.fxK=mode==='manual'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();
      const goal=mode==='vertical'?{x:u.x,y:u.y+side}:{x:u.x+side,y:u.y};
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,goal,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.pipe,actor=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a),hits=[],burns=[];
      const loss=()=>M.worn(v,actor,'splinter'),cuff=o=>M.worn(v,v.vu[o.id],'cinder');
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&!loss()&&!a.taps.length,'첫 그림');
      check(a.plan.map(t=>Math.round(1000*t)).join()===(big?'199,398,597,796,995,1194,1393,1592,1791,1990':'274,547,821,1095,1368,1642'),'시각 '+a.plan);
      check((mode==='vertical'?Math.sin(a.angle):Math.cos(a.angle))*side>.99,'방향');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%4021+1);
        return sum;
      }
      const draw=parts=>pixels(()=>parts.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(fx);check(!!first===(mode!=='off'),'발동');
      if(mode==='full'){
        const scene=()=>pixels(()=>M.solo.gohan.scene(g,{...v.scenes[0],pulse:.52}));
        check(scene(),'열 모으기');u.veil=true;check(!draw(fx)&&!scene(),'은신');u.veil=false;
      }
      for(let i=1;i<=65;i++){
        if(i===2&&mode==='early'||i===23&&mode==='break')u.dead=true;
        if(i===3&&mode==='move')m.moveTo(u,u.x-side,u.y);
        if(i===23&&mode==='dodge')m.moveTo(foes[0],1,1);
        const dt=mode==='batch'&&i===1?2.1:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        let ev=m.drain();
        if(mode==='omit')ev=ev.filter(e=>!['status','buff','hazard'].includes(e.t));
        if(mode==='later')ev=ev.concat(ev.filter(e=>e.t==='status'||e.t==='buff'));
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[hits.length])<.051,'발사 시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.type==='magic'&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='status'&&e.s==='burn')burns.push(e.id);
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut){
          check(!a.end&&!draw(fx)&&!v.ultDim&&!v.scenes.length&&!actor.cast&&!loss(),'중단');
          continue;
        }
        check(a.taps.length===hits.length,'박자');
        if(i===1&&first&&mode!=='batch')check((draw(fx)===first)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.at(-1).at===v.gclk&&!!draw(fx)===(mode!=='off'),'타격');
        if(!a.end)check(!a.row.length&&!loss(),'마지막 전');
        if(mode==='full'){
          check(!!cuff(foes[0])===(hits.length>=(big?5:3)),'화상 시점');
          if(a.end&&big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.46,v));
            check(tail(),'마지막 불똥');u.veil=true;check(!tail()&&!draw(fx),'은신');u.veil=false;
          }
        }
      }
      count++;
      check(a.taps.every((b,i)=>b.hits.join()===hits[i].join()&&b.sparks.length===hits[i].length),'맞은 사람');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(fx),'끝');
      const floor=v.skfx.filter(p=>p.k==='heatSeam');
      if(['early','move','break'].includes(mode)){
        check(a.cut&&!floor.length&&!loss(),'발사 중단');
        if(mode==='break')check(burns.length&&cuff(foes[0]),'중단 전의 화상');
        continue;
      }
      check(a.end===a.taps.at(-1)&&hits.length===(big?10:6),'전체 박자');
      if(mode==='full')check(hits.every(h=>h.length===5),'다섯 명');
      if(mode==='dodge')check(hits[0].length===5&&hits.at(-1).length===4&&cuff(foes[0]),'이탈');
      if(['empty','shield'].includes(mode))check(!hits.flat().length,'피해 없음');
      if(mode==='omit'){check(!floor.length&&!loss()&&!foes.some(cuff),'판정 누락');continue;}
      if(mode==='later'){check(!loss()&&!foes.some(cuff),'뒤의 판정');continue;}
      check(floor.length===1&&a.row.length===m.hz.length&&a.row.every(z=>m.hz.includes(z.h)),'불탄 칸');
      if(mode==='off'){check(!draw(floor),'화면 밖');continue;}
      check(draw(floor)&&loss()&&u.buffs.def.p===(big?-25:-35)&&u.buffs.def.t===10,'불과 방어 약화');
      if(mode==='immune'||mode==='strong'){check(!foes.some(cuff),'면역과 더 센 화상');continue;}
      if(mode==='full'){
        check(a.row.length===(big?6:5)&&a.row.every(z=>z.h.p===3&&z.h.t===(big?6:5)),'불길 세기와 시간');
        check(burns.length===5&&foes.every(o=>o.st.burn.p===(big?4:3)&&o.st.burn.t===(big?10:8)),'화상 세기와 시간');
      }
      for(const o of foes)check(!!cuff(o)===burns.includes(o.id),'화상 대상');
      if(!burns.length)continue;
      const foe=m.byId[burns[0]];
      if(['full','calm','lite','manual','low','arena','live','inherit','auto'].includes(mode)){
        for(const o of [u,foe]){
          const w=v.vu[o.id],other=o===u?foe:u;
          const gear=(step=0,pose='')=>pixels(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
          w.cast=w.hit=w.lunge=null;
          const idle=gear();check(idle,'손목');
          w.t=.5;check((gear(1)===gear(2))===v.calmN,'걸음');w.t=1;
          o.gauge=100;o.busy=0;m.attack(o,other);v.handle(m.drain());check(w.lunge,'평타');
          w.lunge.t=.5;check((gear(0,'atk')===idle)===v.calmN,'휘두르기');w.lunge=null;
          m.hurt(o,3,other,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
          w.hit.t=.5;check((gear(0,'hit')===idle)===v.calmN,'젖히기');
        }
      }
      if(mode==='veil'){u.veil=foe.veil=true;check(!loss()&&!cuff(foe),'숨기');u.veil=foe.veil=false;check(loss()&&cuff(foe),'복귀');}
      if(mode==='switch')for(const h of m.hz)m.hazAt(h.x,h.y,'fire',7,3,'burn',u);
      if(mode==='drop')m.hz.length=0;
      if(mode==='owner')for(const h of m.hz)h.by='other';
      if(mode==='over')m.result='win';
      if(mode==='dead'){u.dead=true;check(draw(floor)&&cuff(foe),'주인 없이 남은 불');foe.dead=true;}
      if(mode==='reset')v.skReset();
      if(mode==='replace'){u.buffs.def={...u.buffs.def};foe.st.burn={...foe.st.burn};}
      if(mode==='clean'){delete foe.st.burn;check(!cuff(foe)&&loss(),'화상 해제');delete u.buffs.def;}
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let i=0;i<215;i++){
          m.tick(.05);m.drain();
          check(!!loss()===!!u.buffs.def&&!!cuff(foe)===!!foe.st.burn,'시간 만료');
        }
      }
      if(['switch','drop','owner','over','expire'].includes(mode))check(!draw(floor),'지워진 불길');
      if(['dead','over','reset','replace','expire','clean'].includes(mode))check(!cuff(foe)&&!loss(),'손목 해제');
    }
    return [count,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='136,0,0,true','열관과 화상, 방어 약화, 중단, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'gohan',[4,5,6,7,8,9,10,11,12,13,15,17,19,22,25,27,29,32,37],(mark,labels)=>{
    if(mark===25)L.assert(labels[0]==='5명 · 6타씩 · 5명 화상'&&labels[1]==='5명 · 10타씩 · 5명 화상','마지막과 화상');
  });
};
