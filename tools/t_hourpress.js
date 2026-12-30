// 빠른 중간 타격과 마지막 한 방이 다른 시각에 온다. 프레임과 무관하게 초침은 15개, 굴대는 30개와 끝 한 번이다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const save=D.G.save=D.newSave('하늘','sha'),before=JSON.stringify(save);
    const modes=['full','thin','low','calm','preview','off','left','early','middle','late','batch','inherit','duel','live',
      'move','apart','empty','partial','zero','shield','boss','resist','strong','immune','clean','swap','omit','side',
      'reapply','hide','kill','reset','expire','finish'];
    if(['wi_opn_dio','dio_roller','dio_sphere','dio_knives'].some(k=>X.KINDS[k]))throw Error('이전 그림');
    let runs=0,events=0,hits=0;
    for(const big of [false,true])for(const side of [-1,1])for(const mode of modes){
      const base=D.wiUlt('dio',big),inherit=mode==='inherit'||mode==='live',arena=mode==='duel'||mode==='live';
      const id=inherit?D.ascUltSk(base):base,v=views[+arena];
      function check(ok,why){if(!ok)throw Error([id,side,mode,why].join(' '));}
      let m,u,foes,rows;
      if(arena){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'dio',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:71,hall:true,hpk:10,live:inherit});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];rows=D.ARENA.map;
        m.moveTo(u,side<0?7:5,4);m.moveTo(foes[0],6,4);
      }else{
        const sample=D.skillSample('sha',D.WI.dio,id,true);
        m=sample.sim;u=m.byId[m.heroId];foes=m.live('enemy');rows=sample.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      for(const o of foes){
        o.gauge=mode==='zero'?0:mode==='partial'?15:100;o.hp=o.mhp=100000;
        if(mode==='shield')o.buffs.shd={t:5,p:100000,mx:100000};
        if(mode==='strong')o.st.mark={t:15,p:45,by:'other'};
        if(mode==='boss')o.role='boss';
        if(mode==='immune')o.fx={immune:{mark:true}};
        if(mode==='resist')o.fx={stRes:.25};
      }
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      v.W=cv.width=224;v.H=cv.height=156;v.k=v.spd=1;v.cam={x:mode==='left'?-60:0,y:0};
      v.skillPreview=mode==='preview';v.liveDuel=mode==='live';v.calmN=mode==='calm';
      v.lowFx=mode==='low'||v.skillPreview;v.lite=mode==='thin'||v.skillPreview;v.fxK=mode==='thin'?.55:1;
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.face=side;u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.cd={};
      if(inherit)u.skills=[id];
      check(m.cast(u,id,null,!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.hourpress,f=foes[0],w=v.vu[f.id],fx=v.skfx.filter(p=>p.a===a);
      const mark=o=>M.worn(v,v.vu[o.id],'seam'),watch=()=>M.worn(v,c.v);
      check(c.id===base&&a===c.motionState&&c.S.tempo.count===(big?31:15)&&a.count===(big?30:15),'등록');
      check(c.S.beats.join()===(big?'0.619,0.723,0.826,0.929,1.032,1.6':'0.098,0.196,0.294,0.392,0.49'),'박자');
      check(c.S.tempo.pieces.join()===(big?'6,6,6,6,6,1':'3,3,3,3,3'),'묶음');
      check(c.S.eff.map(o=>o.m||o.v||o.p).join()===(big?'0.394,0.394,0.394,0.394,0.394,1.34,-55,20':'0.439,0.439,0.439,0.439,0.878,-40'),'마법 피해와 게이지');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%947+1);
        return sum;
      }
      const paint=layer=>pixels(()=>fx.filter(p=>layer==null||p.L===layer).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=paint(),floor=paint(0),top=paint(1);
      check(fx.length===(mode==='off'?0:2)&&!!floor===(mode!=='off')&&!!top===(big&&mode!=='off'),'첫 그림');
      const taps=[],loss=[],cut=['early','middle','late'].includes(mode);
      const adjust=big?23:9;
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i<4?i+1:8,1));
      for(let j=1;j<=70;j++){
        if(j===1&&mode==='early'||j===6&&mode==='middle'||j===adjust&&mode==='late')u.dead=true;
        if(j===adjust&&mode==='move')m.moveTo(u,u.x,1);
        if(j===adjust&&mode==='apart')m.moveTo(f,1,1);
        if(j===adjust&&mode==='side')f.side=u.side;
        const dt=j===1&&mode==='batch'?1.71:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            const when=a.times[taps.length];
            check(m.t>=when-1e-6&&m.t<when+dt+1e-6,'시각 '+when);
            taps.push({main:e.t==='beat',list:[]});events++;
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0){taps.at(-1).list.push(e.id);hits++;}
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss.push([e.id,-e.v]);
        }
        if(mode==='clean'&&ev.some(e=>e.last))for(const o of foes){
          delete o.st.mark;ev.push({t:'cleanse',id:o.id});
        }
        v.handle(ev);v.skFrame(v.gdt);
        check(a.taps.length===taps.length,'가운데 박자');
        if(!a.end||!big)check(!foes.some(mark)&&!watch(),'마지막 전에는 표식 없음');
        if(j===3&&start&&!a.cut&&mode!=='batch'){
          check((paint()===start)===v.calmN,'움직임 줄이기');
          if(!v.calmN){
            check(paint(0)!==floor,'바닥 눈금');
            check((paint(1)!==top)===(big||taps.some(t=>t.list.length)),'명중한 곳에만 초침');
          }
        }
        if(mode==='full'&&ev.some(e=>e.last)){
          check(paint(0)&&paint(1),'끝 타격');
          u.veil=true;check(!paint(),'시전자 숨기기');u.veil=false;
          if(big){
            const p=v.scenes[0],roll=t=>pixels(()=>p.motion(g,p,t,v));
            check(roll(.25)&&roll(.25)!==roll(.75),'굴러가는 톱니');
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
      check(a.taps.every((b,i)=>b.tick===i+1&&b.main===taps[i].main&&b.hits.map(h=>h.id).join()===taps[i].list.join()),'박자별 명중');
      check(loss.join()===a.loss.map(h=>[h.id,h.n]).join(),'실제 게이지');
      if(cut){
        u.dead=false;
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!paint()&&!loss.length,'중단');
        check(taps.length===(mode==='early'?0:mode==='middle'?big?2:7:big?30:12),'중단한 시각');
        continue;
      }
      check(!a.cut&&a.end&&a.taps.length===c.S.tempo.count,'마지막 한 번');
      if(mode==='full')check(taps.every(t=>t.list.length===5)&&loss.length===5,'다섯 명');
      if(mode==='shield')check(!taps.some(t=>t.list.length)&&a.taps.every(b=>b.blocks.length),'방어');
      if(mode==='partial')check(loss.length===5&&loss.every(o=>o[1]===15),'남은 만큼');
      if(mode==='empty'||mode==='zero')check(!loss.length,'없는 게이지');
      if(mode==='move')check(a.y===22,'바뀐 중심');
      if(mode==='apart'||mode==='side')check(!mark(f)&&!taps.at(-1).list.includes(f.id),'중간에 떠난 사람');
      const active=big&&!['empty','strong','immune','clean','omit'].includes(mode);
      check(!!watch()===active&&foes.some(mark)===active,'표식과 손목 시계');
      if(!active)continue;
      for(const [key] of loss){
        const o=m.byId[key],r=mark(o);
        check(r&&r.a===a&&r.full===o.st.mark.t&&o.st.mark.p===20,'표식의 주인');
        if(!arena)check(r.full===(mode==='boss'?4:mode==='resist'?6:8),'저항');
      }
      if(['full','duel','live','inherit','low','thin','calm','preview'].includes(mode)){
        // 평타로 좌우가 바뀌면 같은 장비도 다르게 보인다. 처음부터 마주 보게 한다.
        if(f.x!==u.x){u.face=f.x>u.x?1:-1;f.face=-u.face;}
        w.lunge=w.hit=c.v.lunge=null;
        const foot=(step=0)=>pixels(()=>M.drawTraces(g,w,v,97,88,'','',step,3));
        const hand=pose=>pixels(()=>M.dress(g,watch(),c.v,v,93,74,true,'',pose,0,3));
        const rest=hand(''),frames=[foot(),foot(1),foot(2)];
        u.busy=0;u.gauge=100;m.attack(u,f);v.handle(m.drain());check(c.v.lunge,'후속 평타');c.v.lunge.t=.5;
        check(rest&&hand('atk')&&(rest===hand('atk'))===v.calmN,'손목 시계');
        m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;frames.push(foot());
        w.hit=null;f.busy=0;f.gauge=100;m.attack(f,u);v.handle(m.drain());check(w.lunge,'표적 반격');w.lunge.t=.5;frames.push(foot());
        check(frames.every(Boolean)&&new Set(frames).size===(v.calmN?1:5),'톱니 회전 '+frames);
      }
      if(mode==='hide'){f.veil=true;check(!mark(f),'은신');f.veil=false;check(mark(f),'다시 등장');}
      if(mode==='reset')v.skReset();
      else if(mode==='finish')m.result='win';
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<170;j++){
          m.tick(.05);m.drain();
          check(!!watch()===!!f.st.mark&&!!mark(f)===!!f.st.mark,'실제 만료 시점 '+j);
        }
      }else for(const o of foes){
        if(mode==='swap')o.st.mark={...o.st.mark};
        else if(mode==='reapply')m.addStatus(o,'mark',12,50,'other');
        else if(mode==='kill')o.dead=true;
        else delete o.st.mark;
        check(!mark(o)&&!!watch()===foes.some(mark),'하나씩 해제');
      }
      check(!foes.some(mark)&&!watch(),'모두 해제');
    }
    return [runs,modes.length*4,X.stat.err,X.stat.over,JSON.stringify(save)===before,events,hits];
  });
  L.assert(report[0]===report[1]&&report.slice(2,5).join()==='0,0,true','초침, 굴대, 표식 '+report);
  await require('./skill-replay')(page,shot,L,'dio',[5,6,8,10,13,15,19,21,24,31],(step,labels)=>{
    if(step===31)L.assert(labels.join()==='5명 · 15타씩,5명 · 31타씩 · 5명 표식','두 기술의 판정 '+labels);
  });
};
