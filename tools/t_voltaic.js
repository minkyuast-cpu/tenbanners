// 적 넷에게 16타와 80타. 화면에 모여 들어온 타격도 수와 흡혈량을 확인하고 마지막 이동과 표식을 나눠 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const save=D.newSave('봄','cav'),before=JSON.stringify(save);
    const modes=['full','inherit','duel','live','batch','lite','auto','calm','off','first','cut','empty',
      'blocked','heal','wall','boss','resist','immune','strong','later','veil','dead','replace','win','expire','reset'];
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('flash',big),key=['inherit','live'].includes(mode)?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'flash',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:12,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);u.cd={};
        if(mode==='live')u.skills=[key];
      }else{
        const sample=D.skillSample('cav',D.WI.flash,key,true);
        m=sample.sim;u=m.byId[m.heroId];rows=sample.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(side>0?'enemy':'ally');
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
      if(mode==='strong')foes.forEach(o=>o.st.mark={p:42,t:24,by:'other'});
      if(mode==='resist')foes.forEach(o=>o.fx={stRes:.35});
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1e6,t:45});
      if(mode==='heal'||mode==='blocked')u.hp=1;
      u.face=side;u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.voltaic,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const wear=o=>M.worn(v,v.vu[o.id],'seam');
      const total=big?80:16,plan=M.beatTimes(c.S);
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&fx.length===(mode==='off'?0:2),'시작');
      check(plan.length===total&&Math.abs(plan.at(-1)-(big?1.14:.968))<1e-8,'박자 길이');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=0;j<px.length;j+=4)sum+=(px[j]+px[j+1]+px[j+3])*(j%4093+1);
        return sum;
      }
      const draw=()=>paint(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw();
      check(!!first===(mode!=='off')&&!a.jump&&!foes.some(wear),'처음엔 바퀴만');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='wall')m.pass=()=>false;
      let count=0,hits=0,blocked=0,heal=0,marks=[];
      for(let i=1;i<=53;i++){
        if(mode==='first'&&i===1||mode==='cut'&&i===7)u.dead=true;
        const dt=mode==='batch'&&i===1?1.72:.05,ox=w.x,oy=w.y;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain(),jump=ev.find(h=>h.t==='blink'&&h.id===u.id);
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='ultPulse'||h.t==='beat')){
            check(Array.isArray(h.ids)&&m.t>=plan[count]-.001&&m.t<plan[count]+dt+.001,'실제 타격 시각');count++;
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits++;
          if(h.t==='shd'&&h.v>0)blocked++;
          if(h.t==='heal'&&h.id===u.id&&h.v>0&&!h.drain)heal+=h.v;
          if(h.t==='status'&&h.s==='mark'&&!['strong','later'].includes(mode))marks.push(h.id);
        }
        if(mode==='later'&&ev.some(h=>h.last))foes.forEach(o=>ev.push({t:'status',s:'mark',id:o.id}));
        v.handle(ev);v.skFrame(dt);
        check(a.n===count&&a.hits===hits&&a.blocked===blocked&&a.heal===heal,'누적 타격, 보호막, 흡혈');
        check(a.sips.length<=3&&v.skfx.filter(p=>p.a===a).length<=2,'겹쳐 그리기 제한');
        if(!a.end)check(!a.jump&&!foes.some(wear),'이동과 표식 시점');
        if(a.cut)check(!draw()&&!a.end&&!v.scenes.length&&!v.ultDim&&!w.skp&&!w.cast,'중단');
        if(mode==='calm'&&i===5)check(draw()===first&&!v.shake,'동작 줄이기');
        if(i===6&&mode==='full')check(draw()!==first,'바퀴 가속');
        if(!ev.some(h=>h.qid===c.qid&&h.last))continue;
        check(!!jump===!!a.jump&&a.end.at===v.gclk,'이동 여부');
        if(jump)check([a.jump.x,a.jump.y,a.jump.tx,a.jump.ty].join()===[ox*16+8,oy*16+8,jump.x*16+8,jump.y*16+8].join(),'이동한 자리');
        check(marks.join()===a.mark.join()&&foes.every(o=>!!wear(o)===marks.includes(o.id)),'효과가 남은 표식');
        if(mode==='full'){
          check(jump&&marks.length===4&&hits===total*4&&!a.heal,'적 넷에 실제 명중');
          // 바퀴가 돌아온 뒤에도 나선 윗부분은 남는다. 전경을 비우고 적 뒤에서만 그린다.
          const clock=v.gclk;v.gclk+=.74;
          const trail=draw();v.gclk+=.09;check(trail&&draw()!==trail,'번개 나선이 위로 풀림');
          for(const flag of ['calmN','lowFx','lite']){
            v[flag]=true;check(!draw(),'간소화 시 나선 생략');v[flag]=false;
          }
          v.gclk=clock;
          if(big){
            const p=v.scenes[0],old=p.t;
            const burst=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
            const b=burst(.28);check(b&&b!==burst(.65),'표식 자리로 갈라지는 끝동작');
            for(const flag of ['calmN','lowFx','lite']){v[flag]=true;check(!burst(.4),'간소화');v[flag]=false;}
            foes.forEach(o=>o.veil=true);check(!burst(.38),'숨은 적');foes.forEach(o=>o.veil=false);
          }
        }
      }
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
      if(mode==='first'||mode==='cut')check(a.cut&&count<total&&!marks.length&&!a.jump,'중단한 타격');
      else check(!a.cut&&count===total,'박자 수');
      if(mode==='wall')check(!a.jump,'빈자리가 없을 때');
      if(mode==='empty')check(!hits&&!marks.length,'벗어난 표적');
      if(mode==='blocked')check(!hits&&blocked>0&&!a.touch.hit.length&&!a.end.hit,'모두 막음');
      if(mode==='blocked'||mode==='heal')check(!!a.sips.length===big&&!!a.heal===big,'실제로 받은 회복');
      if(marks.length){
        const o=m.byId[marks[0]],z=v.vu[o.id],sign=o.st.mark;
        const span=(big?10:8)*(mode==='boss'?.5:mode==='resist'?.65:1);
        if(!duel)check(sign.p===(big?25:20)&&Math.abs(sign.t-span)<.001,'시간과 세기');
        const trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,z,v,88,72,'',pose,step,2));
        o.face=u.x<o.x?-1:1;z.hit=z.lunge=null;z.t=1;const idle=trace();
        z.t=.5;const left=trace('',1),right=trace('',2);z.t=1;
        o.busy=0;o.gauge=100;m.attack(o,u);v.handle(m.drain());check(z.lunge,'평타');
        z.lunge.t=.5;const attack=trace('atk');z.lunge=null;
        delete o.buffs.shd;m.hurt(o,3,u,{type:'phys'});v.handle(m.drain());check(z.hit,'피격');
        z.hit.t=.5;const hit=trace('hit');
        check(idle&&new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'걷기와 평타, 피격에 반응');
        if(mode==='replace')o.st.mark={...sign};
        else if(mode==='dead')o.dead=true;
        else if(mode==='veil')o.veil=true;
        else if(mode==='win')m.result='win';
        else if(mode==='expire'){m.units.forEach(t=>t.busy=1e6);m.tick(span+.1);check(!o.st.mark,'만료');}
        else if(mode==='reset')v.skReset();
        else o.st={};
        check(!trace(),'표식 해제');
      }
      runs++;
    }
    return [runs,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='104,0,0,true','번개 바퀴와 전극, 순간 이동, 전당과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'flash',[6,9,13,17,20,26],(t,labels)=>{
    if(t===20)L.assert(labels[0].includes('16타씩')&&labels[1].includes('80타씩')&&labels.every(s=>s.includes('4명 표식')),'네 명, 16타와 80타');
  });
};
