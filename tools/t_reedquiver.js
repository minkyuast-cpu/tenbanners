// 화살통이 비는 때와 실제 명중, 각기 다른 상태의 수명을 본다. 표적이 바뀌어도 처음 겨눈 칸은 같다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','arc');});
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=D.G.save,before=JSON.stringify(save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','low','lite','calm','off','batch','early','late',
      'move','leave','swap','empty','shield','immune','proof','strong','resist','boss','same',
      'separate','replace','expire','dead','over','reset','clean','hide'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const key=D.wiUlt('sasha',big),id=mode==='inherit'||mode==='live'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,right,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',off=mode==='off',v=views[+duel];
      let m,u,rows,cast;
      if(duel){
        const spec=D.arenaSpec(save,'h');Object.assign(spec,{ult:key,wiShow:'sasha',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
        u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;if(mode==='live')u.skills=[id];
        cast=()=>m.cast(u,id,null,mode!=='live');
      }else{
        const s=D.skillSample('arc',D.WI.sasha,id,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(right?'ally':'enemy');u.face=right?-1:1;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.sfxT={};v.tele={};v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.onScreen=()=>!off;v.sfx=()=>{};
      v.lowFx=mode==='low';v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();check(cast(),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.quiver,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const cell=a.tiles[0],target=m.occ[cell[1]*m.w+cell[0]],z=v.vu[target.id],tiles=JSON.stringify(a.tiles);
      const tag=o=>M.worn(v,v.vu[o.id],'seam'),ankle=o=>M.worn(v,v.vu[o.id],'snare');
      check(a.big===big&&a.s===(right?-1:1)&&D.SKFX[key].motion&&fx.length===(off?0:2),'방향과 연출');
      const n=duel?1:big?5:4;
      check(a.tiles.length===n&&a.plan.length===4&&!a.taps.length&&!tag(target)&&!ankle(target),'겨눈 칸과 타수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i+=4)sum+=(px[i]+px[i+1]+px[i+3])*(i%1009);
        return sum;
      }
      const render=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=render();check(!!start!==off,'활과 화살통');
      u.veil=true;check(!render(),'숨은 사수');u.veil=false;
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:40});
      if(mode==='boss')target.role='boss';
      if(mode==='immune')target.fx={immune:{slow:true}};
      if(mode==='proof')target.fx={immune:{mark:true}};
      if(mode==='resist')target.fx={stRes:.35};
      if(mode==='strong')target.st.mark={t:24,p:40,by:'other'};
      const hits=[],marks=[],slow=[];
      let arrived;
      for(let i=1;i<=55;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===9)u.dead=true;
        if((mode==='leave'||mode==='swap')&&i===8){
          m.moveTo(target,1,1);z.x=z.tx=1;z.y=z.ty=1;
          if(mode==='swap'){
            const spec=D.enemySpec('goblin',50,{x:cell[0],y:cell[1]});
            spec.side=target.side;spec.hp=spec.mhp*=8;arrived=m.add(spec);
            foes.push(arrived);v.vu[arrived.id]=v.mkVu(arrived,true);
          }
        }
        if(mode==='move'&&i===8){
          const prev=render();m.moveTo(u,2,2);w.x=w.tx=2;w.y=w.ty=2;
          check(prev!==render(),'손을 떠난 뒤 걷기');
        }
        const dt=i===1&&mode==='batch'?1.43:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'status',id:target.id,s:'slow'});
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.plan[hits.length])<.05001,'시각');
            hits.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='phys')hits.at(-1).push(h.id);
          if(h.t==='status'&&h.s==='mark'&&!(mode==='strong'&&h.id===target.id))marks.push(h.id);
          if(h.t==='status'&&h.s==='slow'&&!(mode==='same'&&h.id===target.id))slow.push(h.id);
        }
        v.handle(ev);v.skFrame(dt);
        if(mode==='calm'&&i===3){
          const still=render();v.gclk+=.034;check(still===render(),'동작 줄이기');v.gclk-=.034;
        }
        if(!ev.length)continue;
        check(JSON.stringify(hits)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'타격과 명중 '+i);
        check(JSON.stringify(a.tiles)===tiles,'처음 겨눈 칸 유지');
        check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx&&v.skq.length<=X.CAP.q,'예산');
        if(a.cut)check(!a.end&&!render()&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length,'중단');
        else if(!off)check(render(),'타격 그림');
        for(const o of foes)check(!!tag(o)===marks.includes(o.id)&&!!ankle(o)===slow.includes(o.id),'표식과 둔화 '+o.id);
        if(a.end&&big&&mode==='full'){
          const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
          check(finish(.23)&&finish(.23)!==finish(.68),'깃 접기');
          const st=foes.map(o=>o.st.mark);
          foes.forEach(o=>delete o.st.mark);check(!finish(.4)&&ankle(target),'표식 없는 마무리');
          foes.forEach((o,j)=>o.st.mark=st[j]);
        }
      }
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&hits.length===(mode==='early'?0:mode==='late'?big?1:2:4),'총 타수');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'연출 종료');
      if(mode==='full')check(hits.every(h=>h.length===n)&&slow.length===n&&marks.length===(big?n:0),'네 번과 표적 수');
      if(mode==='empty'||mode==='shield')check(hits.every(h=>!h.length),'빗나감과 흡수');
      if(mode==='leave'||mode==='swap')check(!ankle(target)&&!tag(target)&&!hits.at(-1).includes(target.id),'벗어난 적');
      if(arrived)check(ankle(arrived)&&!!tag(arrived)===big&&hits.at(-1).includes(arrived.id),'그 칸에 들어선 적');
      const span=(big?8:6)*(mode==='boss'?.5:1)*(mode==='resist'?.65:1);
      if(ankle(target))check(Math.abs(target.st.slow.t-span)<1e-5,'둔화 시간');
      if(tag(target))check(target.st.mark.p===20&&Math.abs(target.st.mark.t-span)<1e-5,'표식 시간과 세기');
      for(const piece of [tag(target),ankle(target)]){
        if(!piece)continue;
        const paint=(step=0)=>pixels(()=>M.dress(g,piece,z,v,88,72,true,'arc_6','',step,2));
        z.t=1;z.lunge=z.hit=null;const idle=paint();z.t=.5;const one=paint(1),two=paint(2);z.t=1;
        z.lunge={t:.5};const atk=paint();z.lunge=null;z.hit={t:.5};const hit=paint();z.hit=null;
        check(idle&&new Set([idle,one,two,atk,hit]).size===(v.calmN?1:5),'발걸음과 공격과 피격');
      }
      if(mode==='separate'){delete target.st.slow;check(!ankle(target)&&!!tag(target)===big,'따로 풀기');delete target.st.mark;}
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let i=1;i<165;i++){
          m.tick(.05);m.drain();
          check(!!tag(target)===!!target.st.mark&&!!ankle(target)===!!target.st.slow,'만료 '+i);
        }
      }else if(mode==='hide'){
        target.veil=true;check(!tag(target)&&!ankle(target),'숨기');target.veil=false;
        check(ankle(target)&&!!tag(target)===big,'다시 나타나기');target.st={};
      }else if(mode==='dead')target.dead=true;
      else if(mode==='reset')v.skReset();
      else if(mode==='over')m.result='win';
      else if(mode==='replace')target.st=JSON.parse(JSON.stringify(target.st));
      else target.st={};
      check(!tag(target)&&!ankle(target),'해제');
      count++;
    }
    return [count,X.stat.err,X.stat.over,JSON.stringify(save)===before,['wind','arrow','slam','slash'].every(k=>D.Audio.has(k))];
  });
  L.assert(report.join()==='120,0,0,true,true','갈대 화살통과 사격, 표식과 둔화, 전당과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'sasha',[6,7,8,10,11,14,16,19,22,24,25,27],(mark,labels)=>{
    if(mark===10)L.assert(labels[0].includes('4타씩')&&labels[0].includes('4명 둔화')&&!labels[1].includes('표식'),'기본 네 명');
    if(mark===19)L.assert(labels[1].includes('4타씩')&&labels[1].includes('5명 표식'),'각성 다섯 명');
  });
};
