// 낙하 예고와 네 번의 물살, 게이지·밀림, 남은 물기의 실제 수명을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','mar');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    const modes=['full','inherit','arena','batch','lite','low','calm','early','late','boss','shield',
      'empty','lost','leave','move','dry','replace','omit','over','cleanse','noGauge','corner','renew'];
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('sindbad',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('mar',D.WI.sindbad,key,true);
      let m=s.sim,u=m.byId[m.heroId],enemies=m.live('enemy'),target={x:right?4:6,y:4};
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;enemies=[right?duel.A:duel.B];
        m.moveTo(duel.A,3,4);m.moveTo(duel.B,6,4);target.x=right?3:6;
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      if(mode==='boss')enemies.forEach(o=>o.role='boss');
      if(mode==='shield')enemies.forEach(o=>o.buffs.shd={p:1e6,t:30});
      if(mode==='noGauge')enemies.forEach(o=>o.gauge=0);
      if(mode==='dry')enemies.forEach(o=>o.fx={immune:{wet:true}});
      if(mode==='corner')target={x:right?1:9,y:4};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      check(m.cast(u,key,target,true),'시전');
      const start=m.drain();v.handle(start);
      const c=v.skLast[u.id],a=c.icekeel,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const taps=[],wet=[],loss=[],tracks=[],foe=enemies[0];
      check(fx.length===2&&a.big===big&&a.s===u.face&&D.SKFX[id].motion,'시작');
      check(a.head===start.find(e=>e.t==='mark').dur&&a.x===target.x*16+8&&a.y===target.y*16+10,'낙하 위치와 예고');
      if(mode==='empty')enemies.forEach((o,i)=>m.moveTo(o,i+1,1));
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw();check(first,'빙하와 얼어붙은 바닥');
      u.veil=true;check(!draw(),'숨은 시전자');u.veil=false;
      for(let i=1;i<=70;i++){
        if(i===2&&mode==='early'||i===(big?31:15)&&mode==='late')u.dead=true;
        if(i===14&&mode==='lost')foe.dead=true;
        if(i===14&&mode==='leave')m.moveTo(foe,1,1);
        if(i===9&&mode==='move'){m.moveTo(u,1,1);w.x=w.tx=u.x;w.y=w.ty=u.y;}
        const dt=i===1&&mode==='batch'?2.25:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain().filter(h=>mode!=='omit'||!['gauge','knock','status'].includes(h.t));
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse'))taps.push([]);
          if(h.t==='hit'&&h.by===u.id&&h.type==='magic'&&h.v>0)taps.at(-1).push(h.id);
          if(h.t==='gauge'&&h.by===u.id&&h.v<0)loss.push(-h.v);
          if(h.t==='status'&&h.s==='wet')wet.push(h.id);
          if(h.t==='knock'&&(v.vu[h.id].tx!==h.x||v.vu[h.id].ty!==h.y))tracks.push(h.id);
        }
        if(mode==='renew'&&ev.some(h=>h.t==='status'))ev.push({t:'cleanse',id:foe.id});
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&mode!=='batch')check((draw()===first)===v.calmN,'움직임 줄이기');
        if(!ev.length)continue;
        if(a.cut){check(!a.end&&!v.ultDim&&!w.cast&&!v.scenes.length&&!draw(),'중단');continue;}
        check(a.beats.length===taps.length&&a.beats.at(-1).at===v.gclk&&draw(),'박자');
        if(!a.end){
          check(!wet.length&&!tracks.length&&!loss.length,'마지막 박자 전');continue;
        }
        if(big&&mode==='full'){
          const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
          check(tail(.3)&&tail(.3)!==tail(.64),'흩어진 빙판');
          u.veil=true;check(!tail(.52),'숨기');u.veil=false;
        }
        if(mode==='over'){m.result='win';check(!draw(),'전투 종료');}
      }
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&taps.length===(cut?mode==='late'&&big?2:0:big?4:1),'중단과 타수 '+taps.length);
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'마무리');
      check(a.beats.every((b,i)=>b.hits.map(o=>o.id).join()===taps[i].join()),'실제 맞은 적');
      if(!cut){
        check(a.end.loss.map(h=>h.n).join()===loss.join(),'게이지 감소');
        check(a.end.tracks.map(o=>o.id).join()===tracks.join(),'밀려난 길');
      }
      if(mode==='full'){
        check(taps.every(h=>h.length===5)&&tracks.length===(big?(right?5:4):0)&&wet.length===(big?5:0),'다섯 명');
        check(a.end.tracks.every(h=>Math.abs(h.dx+h.dy)===16),'한 칸');
        check(loss.length===5&&loss.every(h=>h===(big?40:30)),'게이지');
        check(a.beats.map(b=>Math.round(b.at*20)).join()===(big?'20,28,36,44':'19'),'판정 시각');
      }
      if(mode==='boss'||mode==='empty'||mode==='omit')check(!tracks.length,'밀침 없음');
      if(mode==='noGauge'||mode==='omit')check(!loss.length,'차감 없음');
      if(mode==='shield'||mode==='empty')check(!taps.flat().length,'보호막과 빈 땅');
      if(mode==='move')check(taps.at(-1).length===5&&a.x===target.x*16+8,'시전자가 이동해도 같은 자리');
      if(mode==='leave'||mode==='lost')check(!taps.at(-1).includes(foe.id),'표적 이탈');
      if(mode==='dry')check(!wet.length,'젖음 면역');
      for(const [j,f] of enemies.entries()){
        const z=v.vu[f.id],r=M.worn(v,z,'spray');
        check(!!r===(wet.includes(f.id)&&!(mode==='renew'&&f===foe)&&mode!=='over'),'남은 물기');
        if(!r)continue;
        if(mode==='full'||mode==='boss')check(f.st.wet.t===(mode==='boss'?6:12)&&r.a===a,'물기의 수명');
        const paint=(step=0,pose='')=>pixels(()=>M.drawTraces(g,z,v,88,72,'',pose,step,1));
        check(paint()>0,'물방울');
        if(mode==='full')check(new Set([paint(),paint(1),paint(0,'atk'),paint(0,'hit')]).size===4,'이동·공격·피격');
        f.veil=true;check(!paint()&&z.traces,'숨은 적');f.veil=false;
        if(mode==='cleanse')delete f.st.wet;
        else if(mode==='replace')f.st.wet={...f.st.wet};
        else if(j%2)f.dead=true;
        else f.st.wet.t=0;
        check(!paint()&&!z.traces,'끝난 흔적 제거');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='92,0,0,true','빙하·여진·젖음과 밀침 '+report);
  await require('./skill-replay')(page,shot,L,'sindbad',[5,8,10,12,13,14,15,16,18,19,20,23,24,26,27,28,30,33,41],(mark,labels)=>{
    if(mark===33)L.assert(labels[0].includes('5명 명중')&&labels[1].includes('5명 · 4타씩 · 4명 1칸 밀침'),'네 번째 파도');
  });
};
