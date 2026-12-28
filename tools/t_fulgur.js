// 맞은 타수와 표식, 되치기 빛이 전투 판정과 함께 켜지고 꺼지는지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','inf');});
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','arena','batch','boss','absorb','immune','strong','same','early','late','lost','move','follow','up','down','reset','over','dead','replace','expire']){
        const id=D.wiUlt('sasuke',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('inf',D.WI.sasuke,key,true),v=new D.View(cv);
        let m=s.sim,u=m.byId[m.heroId],foe=m.live('enemy')[0],rows=s.rows;
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foe=right?duel.A:duel.B;rows=D.ARENA.map;
          m.moveTo(duel.A,3,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(m.live('ally')[3],9,2);m.moveTo(u,7,4);
        }
        const vertical=mode==='up'||mode==='down';
        if(vertical)m.moveTo(u,5,mode==='up'?6:2);
        if(mode==='boss')foe.role='boss';
        if(mode==='absorb')foe.buffs.shd={p:1e6,t:10};
        if(mode==='immune')foe.fx={immune:{mark:true}};
        if(mode==='strong'){
          foe.st.mark={p:70,t:40,by:'other'};u.buffs.ctr={p:170,t:40};
        }
        u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
        v.setScene(m,{rows,theme:'grass',seed:17,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,foe,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.fulgur,w=v.vu[u.id],h=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
        const sword=()=>M.worn(v,w),seam=()=>M.worn(v,h,'seam');
        check(a.big===big&&a.tid===foe.id&&(vertical||a.s===u.face)&&!sword()&&!seam()&&fx.length===2,'겨눔');
        check(a.times.length===(big?6:2)&&a.times.at(-1)===(big?1.642:1.01)&&D.SKFX[id].motion,'타수와 길이');
        function pixels(fn,on=true){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        const render=on=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)),on);
        const first=render();let taps=0,hits=0;
        for(let i=1;i<=74;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?19:13))u.dead=true;
          if(mode==='lost'&&i===(big?19:13))foe.dead=true;
          if(mode==='move'&&i===13){m.moveTo(u,u.x,3);w.y=u.y;}
          if(mode==='follow'&&i===13){m.moveTo(foe,4,5);h.x=foe.x;h.y=foe.y;}
          const dt=i===1&&mode==='batch'?1.9:.05;
          m.t+=dt;m.seqTick(dt);
          const ev=m.drain(),beats=ev.filter(e=>e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'));
          if(mode==='same'&&big&&beats.some(e=>e.last))ev.push({t:'buff',id:u.id,s:'ctr',p:100});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&v.calmN)check(render()===first,'움직임 줄이기');
          if(a.cut&&ev.length){
            check(!a.end&&!sword()&&!seam()&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length,'중단');
            render(false);
          }
          if(!beats.length)continue;
          taps+=beats.length;hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.id===foe.id&&e.v>0).length;
          check(a.beats.length===taps&&a.beats.at(-1).at===v.gclk&&a.beats.filter(b=>b.hit===foe.id).length===hits,'연타 '+i);
          if(mode!=='batch')check(m.t>=a.times[taps-1]&&m.t<a.times[taps-1]+.05,'판정 시각');
          if(!beats.some(e=>e.last)){check(!sword()&&!seam(),'마지막 타격 전');render();continue;}
          check(a.end===a.beats.at(-1)&&hits===(mode==='absorb'?0:taps),'마지막 타격');
          if(hits||!big)render();
          check(!!seam()===!['immune','strong'].includes(mode),'표식');
          if(seam()){
            check(seam().a===a&&foe.st.mark.p===(big?30:25)&&foe.st.mark.t===(big?12:10)*(mode==='boss'?.5:1),'표식 세기와 시간');
            pixels(()=>M.drawTraces(g,h,v,88,72,'','',0,1));
          }
          check(!!sword()===(big&&mode!=='strong'&&mode!=='same'),'실제 되치기 강화');
          if(sword())check(sword().buff===u.buffs.ctr&&sword().buff.t===10&&sword().buff.p===100,'강화 시간');
          if(big&&mode==='full'){
            const p=v.scenes[0];pixels(()=>p.motion(g,p,.35,v));u.veil=true;
            pixels(()=>p.motion(g,p,.35,v),false);u.veil=false;
          }
        }
        const cut=['early','late','lost'].includes(mode)||mode==='move'&&big;
        check(cut===a.cut&&taps===(cut?mode==='early'?0:mode==='move'?2:big?3:1:big?6:2),'도중 중단');
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a),'마무리');
        if(sword()){
          const paint=(step=0,pose='')=>pixels(()=>M.dress(g,sword(),w,v,88,72,true,'inf_6',pose,step,2));
          w.t=1;w.lunge=w.hit=null;const idle=paint();w.t=.5;
          check((paint(1)===paint(2))===v.calmN,'두 발');w.t=1;
          if(mode==='full'||mode==='calm'||mode==='arena'){
            m.hurt(u,1,foe,{type:'phys'});v.handle(m.drain());
            check(!sword().riposte,'먼 적');
            w.hit={t:.5};check((paint()===idle)===v.calmN,'피격');w.hit=null;
            m.moveTo(foe,u.x+u.face,u.y);h.x=foe.x;h.y=foe.y;
            u.gauge=100;u.busy=0;m.attack(u,foe);v.handle(m.drain());
            check(w.lunge&&!sword().riposte,'평타');w.lunge.t=.5;
            check((paint()===idle)===v.calmN,'평타에 맞춘 칼');w.lunge=null;
            m.hurt(u,1,foe,{type:'phys'});v.handle(m.drain());
            check(sword()&&sword().riposte&&sword().riposte.at===v.gclk&&sword().riposte.dx===u.face,'실제 되치기');
            check((paint()===idle)===v.calmN,'되치기 동작');
          }
          u.veil=true;check(!sword(),'숨기');u.veil=false;check(sword(),'다시 보이기');
        }
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')u.dead=foe.dead=true;
        else if(mode==='replace'){u.buffs.ctr={...u.buffs.ctr};foe.st.mark={...foe.st.mark};}
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=242;j++){
            m.tick(.05);m.drain();
            check(!!sword()===!!u.buffs.ctr&&!!seam()===!!foe.st.mark,'각각 만료 '+j);
          }
        }else{delete u.buffs.ctr;delete foe.st.mark;}
        check(!sword()&&!seam(),'표식과 칼 걷기');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,true','두 방향과 표식, 되치기, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'sasuke',[5,7,8,10,13,15,16,19,21,23,26,31],(mark,labels)=>{
    if(mark===31)L.assert(labels[0].includes('2연타')&&labels[1].includes('6연타')&&labels.every(x=>x.includes('1명 표식')),'두 전장의 타수와 표식');
  });
};
