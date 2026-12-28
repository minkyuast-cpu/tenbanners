// 시위가 먼저 풀리거나 표식이 두 번째 공격이 되지 않는다. 아군이 다친 곳과 보호막으로 막은 곳도 구분한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('봄','arc'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','vertical','arena','live','calm','auto','lite','off','batch','cancel','shield','ally','held','one','empty','leave','turn','mixed',
      'immune','strong','boss','later','reset','dead','gone','clean','win','replace','expire'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      if(!big&&modes.indexOf(mode)>=modes.indexOf('immune'))continue;
      const id=D.wiUlt('kamo',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['arena','live'].includes(mode),v=views[+duel],s=D.skillSample('arc',D.WI.kamo,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),pal=m.live('ally')[1];
      if(duel){
        const d=D.arenaDuel(u,u,{seed:41,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];pal=null;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);foes[0].hp=foes[0].mhp=1e6;
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=10-o.x;m.place(o);});
      }
      const target=foes[0];
      if(mode==='vertical'){
        m.moveTo(u,5,side>0?1:7);foes.forEach((o,j)=>m.moveTo(o,5,u.y+side*(j+1)));
      }
      if(['ally','held','one'].includes(mode)){
        m.moveTo(foes[2],1,1);m.moveTo(pal,u.x+3*side,u.y);
        if(mode==='held')pal.buffs.shd={p:1e6,t:10};
        if(mode==='one')pal.hp=1;
      }
      if(mode==='empty')foes.forEach((o,j)=>m.moveTo(o,j+1,1));
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
      if(mode==='strong')target.st.mark={p:80,t:20,by:'other'};
      if(mode==='boss')target.role='boss';
      if(mode==='immune')target.fx={immune:{mark:true}};
      u.face=side;u.busy=0;u.uc=u.gauge=100;u.mp=u.mmp=999;u.cd={};
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:21,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const vertical=mode==='vertical',goal=vertical?{x:u.x,y:u.y+side}:{x:u.x+side,y:u.y};
      m.drain();v.skClock();check(m.cast(u,key,goal,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.capillary,w=v.vu[u.id],z=v.vu[target.id],mark=h=>M.worn(v,v.vu[h.id],'seam');
      const stages=v.skfx.filter(p=>p.a===a),seen=[],brands=[];
      check(c.id===id&&a.big===big&&a.wait===(big?.44:.16)&&D.SKFX[id].motion,'한 발');
      check(a.len===a.tiles.length*16&&(vertical?Math.sin(a.angle):Math.cos(a.angle))===side,'방향과 지도 가장자리');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pixels=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<pixels.length;i++)sum+=pixels[i]*(i%2459+1);
        return sum;
      }
      const frame=(layer=-1)=>paint(()=>stages.filter(p=>layer<0||p.L===layer).forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=frame();
      check(!!first===(mode!=='off')&&!frame(1)&&!a.shot&&!foes.some(mark),'쏘기 전');
      u.veil=true;check(!frame(),'숨은 시전자');u.veil=false;
      let beats=0;
      for(let i=1;i<=44;i++){
        if(mode==='cancel'&&i===2)u.dead=true;
        if(mode==='turn'&&i===2)m.moveTo(u,u.x,u.y+2);
        if(mode==='leave'&&i===2)m.moveTo(target,1,1);
        const dt=mode==='batch'&&i===1?.6:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        for(const e of ev){
          if(e.qid===c.qid&&['beat','ultPulse'].includes(e.t)){
            beats++;check(e.last&&a.wait<=m.t+1e-6&&m.t-a.wait<dt+1e-6,'놓는 시각');
          }
          if(e.t==='hit'&&e.type==='phys'&&e.v>0&&(e.by===u.id||e.id===pal?.id))seen.push(e.id);
          if(e.t==='status'&&e.s==='mark'&&m.byId[e.id].st.mark?.p===20&&!(mode==='later'&&e.id===target.id))brands.push(e.id);
        }
        if(ev.some(e=>e.last)){
          if(mode==='later'){
            target.st.mark={...target.st.mark};ev.push({t:'status',s:'mark',id:target.id});
          }
          if(mode==='mixed')ev.splice(-1,0,{t:'hit',type:'phys',id:pal.id,v:10},{t:'hit',type:'reflect',by:target.id,id:u.id,v:5});
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(!beats&&!a.cut&&i===1&&first)check((frame()===first)===v.calmN&&!frame(1),'장전과 동작 줄이기');
        if(!beats)check(!a.shot&&!foes.some(mark),'판정 전');
        if(a.cut)check(!v.ultDim&&!w.cast&&!v.scenes.length&&!frame(),'중단');
        if(!ev.some(e=>e.last))continue;
        const b=a.shot;
        check(b.at===v.gclk&&b.hits.map(h=>h.id).join()===seen.join(),'한 번의 관통');
        check(b.pins.map(h=>h.id).join()===brands.join()&&foes.every(o=>!!mark(o)===brands.includes(o.id)),'남은 표식');
        check(b.hits.filter(h=>h.ally).map(h=>h.id).join()===(mode==='ally'?pal.id:''),'아군 피해');
        check(!!frame(1)===(mode!=='off'),'놓은 직후 화살');
        if(mode==='full'){
          check(seen.length===5&&brands.length===(big?5:0),'다섯 적');
          if(big){
            const p=v.scenes[0],finish=t=>paint(()=>{p.motion(g,p,t,v);});
            const open=finish(.18);check(open&&open!==finish(.71),'조여드는 실');
            target.veil=true;check(finish(.18)!==open,'숨은 적 제외');target.veil=false;
          }
        }
        if(mode==='empty'||mode==='shield')check(!seen.length,'빗나가거나 모두 막음');
        if(mode==='leave')check(!seen.includes(target.id)&&seen.length===4,'자리를 비운 적');
        if(mode==='turn')check(a.y!==u.y*16+5&&seen.length===5,'처음 잡은 줄');
      }
      check(beats===(mode==='cancel'?0:1)&&a.cut===(mode==='cancel'),'한 번만 쏘기');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝');
      const thorn=(step=0)=>paint(()=>M.drawTraces(g,z,v,88,72,'','',step,2));
      const idle=thorn();check(!!idle===brands.includes(target.id),'맞은 자리에만 남기기');
      if(idle){
        const b=target.st.mark;
        check(b.p===20&&b.t===(mode==='boss'?5:10),'표식 세기와 시간');
        z.t=.5;const left=thorn(1),right=thorn(2);z.t=1;
        check(new Set([idle,left,right]).size===(v.calmN?1:3),'걸을 때 풀리는 실');
        delete target.buffs.shd;m.hurt(target,3,u,{type:'phys'});v.handle(m.drain());
        check(z.hit,'다음 피격');z.hit.t=.5;check((thorn()===idle)===v.calmN,'다시 맞을 때');z.hit=null;
        target.veil=true;check(!thorn(),'숨었다가');target.veil=false;check(thorn(),'돌아오기');
        if(mode==='expire')b.t=0;
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')target.dead=true;
        else if(mode==='gone')z.gone=true;
        else if(mode==='win')m.result='win';
        else if(mode==='replace')target.st.mark={...b};
        else delete target.st.mark;
        check(!thorn(),'표식 사라짐');
      }
      count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='98,0,true','한 발과 표식, 아군 피해, 전당, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'kamo',[5,6,7,8,9,10,12,14,16,19],(mark,labels)=>{
    if(mark===8)L.assert(labels[0]==='5명 명중'&&!labels[1].includes('명중'),'기본만 먼저 관통');
    if(mark===12)L.assert(labels[0]==='5명 명중'&&labels[1]==='5명 명중 · 5명 표식','각성 때만 다섯 표식');
  });
};
