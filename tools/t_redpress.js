// 붉은 물이 딱 한 번 터지고 실제로 방어가 깎인 적만 무릎받이를 차는지 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','mag'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','cancel','late','edge','flee','empty','shield','later',
      'auto','lite','calm','off','boss','move','zero','expire','replace','gone','end','reset','dead','shift'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('rai',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows;
      if(duel){
        const spec=D.arenaSpec(save,'h');
        Object.assign(spec,{ult:id,wiShow:'rai',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:87,hall:true,live:inherit});
        m=d.sim;rows=D.ARENA.map;u=side<0?d.B:d.A;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        m.moveTo(side<0?d.A:d.B,u.x+side*3,u.y);
      }else{
        const s=D.skillSample('mag',D.WI.rai,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const targets=m.live(side>0?'enemy':'ally'),f=targets[0];
      if(mode==='edge')m.moveTo(u,side>0?0:m.w-1,0);
      const x=u.x,y=u.y;
      u.face=side;f.face=-side;u.busy=0;
      f.hp=f.mhp*=5;f.gauge=85;
      if(mode==='shield')f.buffs.shd={p:1e6,t:7};
      if(mode==='boss')f.role='boss';
      if(mode==='dead')f.hp=1;
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,{x,y},!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],q=c.qid,a=c.redpress,w=v.vu[f.id],actor=v.vu[u.id],span=big?.63:.09;
      const wear=()=>M.worn(v,w,'splinter');
      check(c.id===id&&a.big===big&&D.SKFX[id].motion,'기술');
      check(a.x===x*16+8&&a.y===y*16+13&&a.span===span,'처음 자리와 시간');
      if(mode==='flee')m.moveTo(f,x+side*4,y);
      if(mode==='shift')m.moveTo(u,x-side,y);
      if(mode==='empty')targets.forEach(o=>o.veil=true);
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%4049+1);
        return sum;
      }
      const art=kind=>paint(()=>{for(const p of v.skfx)if(p.a===a&&(!kind||p.k===kind))D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=art();check(!!first===(mode!=='off'),'첫 물방울');
      let beats=0;
      for(let i=1;i<=60;i++){
        const dt=mode==='batch'&&i===1?.8:.05;
        if(mode==='cancel'&&i===1||mode==='late'&&i===Math.ceil(span/.05))u.dead=true;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='later'&&ev.some(e=>e.t==='buff'&&e.s==='def'&&e.id===f.id)){
          f.buffs.def={...f.buffs.def};ev.push({t:'buff',id:f.id,s:'def',p:f.buffs.def.p});
        }
        v.handle(ev);v.skFrame(dt);
        if(v.calmN&&i===1)check(art()===first&&!v.shake,'동작 줄이기');
        if(a.cut&&ev.length)check(!art()&&!v.ultDim&&!actor.cast&&!v.scenes.length&&a.end==null,'중단');
        if(m.t<span)check(a.end==null&&!wear(),'누르기 전');
        if(!ev.some(e=>e.qid===q&&e.last))continue;
        beats++;check(a.end===v.gclk&&m.t>=span&&m.t<span+dt,'물결');
        check(a.x===u.x*16+8&&a.y===u.y*16+13,'실제 중심');
        const hits=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).map(e=>e.id);
        check(hits.join()===a.hits.map(h=>h.id).join(),'명중 '+hits);
        const moved=ev.filter(e=>e.t==='knock'&&a.skids.some(z=>z.id===e.id));
        for(const z of a.skids){
          const e=moved.find(e=>e.id===z.id);
          check(e&&e.x*16+8===z.x+z.dx&&e.y*16+13===z.y+z.dy,'밀린 곳');
        }
        if(mode==='empty'||mode==='edge')check(!hits.length&&!a.skids.length,'빈 땅');
        if(mode==='shield'||mode==='flee')check(!hits.includes(f.id),'보호막과 회피');
        if(mode==='full'||mode==='boss'){
          const k=mode==='boss'?.5:1,b=f.buffs.def;
          check(b.p===Math.round((big?-30:-25)*k)&&b.t===(big?10:8),'방어와 시간');
          check((a.loss.find(h=>h.id===f.id)?.n||0)===(big?30*k:0),'게이지');
          check(a.skids.some(z=>z.id===f.id)===(mode==='full'&&side<0),'왼쪽은 앞에 선 적이 먼저 밀림');
        }
        if(mode==='full'){
          check(hits.length===5&&a.skids.length===(side>0?4:5)&&a.skids.every(z=>Math.abs(z.dx)+Math.abs(z.dy)===32),'두 칸');
          const at=v.gclk,base=art('pressCrest');v.gclk+=.29;
          const crest=art('pressCrest');check(base&&crest&&base!==crest,'물결이 솟는다');
          v.lowFx=v.lite=v.skillPreview=true;check(art('pressCrest')===crest,'구경 중 자동 절약');
          v.lowFx=v.lite=v.skillPreview=false;v.gclk=at;
          if(big){
            const p=v.scenes[0],old=p.t;
            const beads=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,1);p.t=old;});
            const first=beads(.4);check(first&&beads(.65)!==first,'황금 물방울');
            for(const flag of ['calmN','lowFx','lite']){
              v[flag]=true;check(!beads(.4),'절약');v[flag]=false;
            }
          }
          u.dead=true;check(!art()&&wear(),'시전자 사망 뒤 남은 갑옷');u.dead=false;
        }
      }
      check(a.cut===['cancel','late'].includes(mode)&&beats===+!a.cut,'한 번');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      const broken=!a.cut&&!['dead','edge','empty','flee','later'].includes(mode);
      check(!!wear()===broken,'무릎받이 '+JSON.stringify(f.buffs));
      if(broken){
        const gear=(step=0,pose='')=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        w.hit=null;const idle=gear();check(idle,'무릎받이');
        if(['full','move','calm','auto','lite'].includes(mode)){
          if(mode==='move'){
            f.gauge=100;f.busy=0;check(m.step(f,(f.y+1)*m.w+f.x),'실제 이동');
            v.handle(m.drain());check(!w.t&&wear(),'이동 중 유지');
          }
          w.t=.5;const walk=gear(1),back=gear(2);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());
          check(w.lunge,'평타 시작');w.lunge.t=.5;const atk=gear();w.lunge=null;
          m.hurt(f,2,u,{type:'phys'});v.handle(m.drain());
          check(w.hit,'다시 맞음');w.hit.t=.5;
          check(new Set([idle,walk,back,atk,gear()]).size===(v.calmN?1:5),'양발과 공격과 피격');
        }
        f.veil=true;check(!gear(),'숨기');f.veil=false;check(gear(),'다시 나타나기');
        if(mode==='gone')w.gone=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='zero')f.buffs.def.p=0;
        else if(mode==='expire')f.buffs.def.t=0;
        else if(mode==='replace')f.buffs.def={...f.buffs.def};
        else delete f.buffs.def;
        check(!gear(),'풀린 방어 약화');
      }
      count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='104,0,true','두 모습과 전당, 중단, 방어 약화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'rai',[5,6,8,10,11,14,17,21,29],(mark,labels)=>{
    labels.forEach((t,i)=>L.assert(t.includes('5명 명중 · 4명 2칸 밀침')===(mark>=(i?11:6)),'판정 '+mark));
  });
};
