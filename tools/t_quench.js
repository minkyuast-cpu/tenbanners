// 물가의 덧베기, 추격하는 칼끝과 실제 화상에만 남는 불씨.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('여울','inf'),before=JSON.stringify(save),v=new D.View(cv);
    const modes=['full','inherit','duel','calm','auto','lite','off','batch','early','late','veil','dead','clear',
      'recast','replace','expire','over','reset','immune','shield','boss','strong','wet','near','chase','turn','vertical'];
    let n=0;
    for(const big of [false,true])for(const face of [-1,1])for(const mode of modes){
      const base=D.wiUlt('tanjiro',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,face,mode,msg].join(' '));};
      const sample=D.skillSample('inf',D.WI.tanjiro,key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
      if(mode==='duel'){
        const d=D.arenaDuel(u,u,{live:1,seed:173});m=d.sim;
        u=face>0?d.A:d.B;f=face>0?d.B:d.A;m.moveTo(f,u.x+face,u.y);
      }else if(face<0){
        m.units.forEach(z=>m.unplace(z));
        m.units.forEach(z=>{z.x=m.w-1-z.x;z.side=z.side==='ally'?'enemy':'ally';m.place(z);});
      }
      if(mode==='vertical')m.moveTo(f,u.x,u.y-1);
      if(mode==='boss')f.role='boss';
      if(mode==='shield')f.buffs.shd={p:1e6,t:12};
      if(mode==='immune')f.fx={immune:{burn:1}};
      if(mode==='strong')m.addStatus(f,'burn',12,8,'prior');
      if(mode==='wet'||mode==='shield')m.kind[u.y*m.w+u.x]='water';
      if(mode==='near')m.kind[u.y*m.w+u.x-face]='ford';
      f.face=-face;f.hp=f.mhp=1e6;
      if(mode==='chase'){f.hp=1;foes[1].hp=foes[1].mhp=1e6;m.moveTo(foes[1],u.x,u.y-1);}
      u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.face=face;u.cd={};
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:72,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.time=v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=192;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.lowFx=mode==='auto';v.lite=mode==='lite';v.fxK=v.lite?.55:1;
      v.calmN=mode==='calm';m.units.forEach(q=>v.vu[q.id]=v.mkVu(q,true));
      const w=v.vu[u.id],wear=()=>M.worn(v,w);
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4093+1);
        return sum;
      }
      m.drain();v.skClock();check(m.cast(u,key,f,true),'첫 시전');
      let a,c,fx,opening,beats=0,drain=0,extra=0,hits=[];
      const draw=k=>pixels(()=>fx.forEach(p=>{if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      const cancel=mode==='early'||mode==='late'||mode==='chase'&&!big;
      for(let i=0;i<=80;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?18:6))u.dead=true;
        const dt=mode==='batch'&&i===1?1.7:.05;
        if(i){m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();}
        const ev=m.drain();
        for(const h of ev){
          if(h.t==='beat'||h.t==='ultPulse')beats++;
          if(h.t==='hit'&&h.by===u.id&&h.v>0){
            if(h.series)hits.push([h.id,h.v]);else extra+=h.v;
          }
          if(h.t==='gauge'&&h.by===u.id&&h.v<0)drain-=h.v;
        }
        if(mode==='recast'){
          const h=ev.find(h=>h.t==='status'&&h.s==='burn');if(h)ev.push({...h});
        }
        v.handle(ev);if(i)v.skFrame(dt);
        if(!i){
          c=v.skLast[u.id];a=c.motionState;fx=v.skfx.filter(p=>p.a===a);
          check(c.id===base&&D.SKFX[base].motion&&a.big===big,'등록');
          check(fx.length===(mode==='off'?0:v.calmN?1:2),'그림 수');
          opening=draw(1);check(!!opening===(mode!=='off'),'첫 그림');
          u.veil=true;check(!draw(1),'은신');u.veil=false;
        }
        check(a.taps.length===beats&&hits.join()===a.taps.filter(b=>b.hit).map(b=>[b.id,b.hit]).join(),'타격 순서');
        if(i===1&&!cancel&&opening&&mode!=='batch')check((opening===draw(1))===v.calmN,'준비 동작');
        if(!a.end)check(!wear()&&!m.units.some(q=>v.vu[q.id].cinder),'화상 전');
        if(a.cut)check(!draw(0)&&!draw(1)&&!a.end&&!v.scenes.length&&!w.cast&&!v.ultDim,'중단');
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end.at===v.gclk&&(mode==='batch'||m.t>=a.times.at(-1)&&m.t<a.times.at(-1)+.051),'마지막 박자');
        if(v.calmN)check(!draw(0)&&!draw(1)&&!v.shake,'움직임 줄이기');
        if(mode==='full'||mode==='near'){
          check(draw(1)&&draw(0),'칼날과 물살');
          f.veil=true;check(!draw(0),'숨은 적');f.veil=false;
          if(mode==='near'){
            const b=a.end,wet=draw(1),more=b.more;b.more=0;check(wet!==draw(1),'물가의 칼자국');b.more=more;
          }
          if(big){
            const p=v.scenes[0],old=p.t;
            const tail=t=>pixels(()=>{p.t=p.before+p.span*t;M.draw(v,g,1);p.t=old;});
            check(tail(.24)&&tail(.24)!==tail(.62),'흩어지는 불씨');
            for(const k of ['lowFx','lite','calmN']){v[k]=true;check(!tail(.4),'불씨 절약');v[k]=false;}
          }
        }
      }
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
      n++;if(cancel)continue;
      check(beats===(big?12:6)&&hits.length===(mode==='shield'?0:beats),'실제 타수');
      check(drain===(big?25:35),'게이지');
      check(a.end.more===extra&&!!extra===(mode==='wet'||mode==='near'),'물가 추가 피해');
      if(mode==='shield')check(a.taps.every(b=>b.guard)&&!draw(0),'방패');
      if(mode==='chase'){
        check(a.taps[0].id===f.id&&a.taps.slice(1).every(b=>b.id===foes[1].id)&&!v.vu[f.id].cinder,'다음 적');
        f=foes[1];
      }
      const z=v.vu[f.id],burn=()=>M.worn(v,z,'cinder');
      if(!big||['immune','strong','recast'].includes(mode)){check(!wear()&&!burn(),'화상 없음');continue;}
      const sign=f.st.burn;
      check(wear()&&burn()&&a.life===sign.t&&sign.t===(mode==='boss'?3:6)&&sign.p===3,'화상 수치');
      for(const t of [w,z]){
        const art=(pose='',step=0)=>pixels(()=>{const r=t===w?wear():burn();if(r)M.dress(g,r,t,v,88,72,true,'',pose,step,3);});
        t.hit=t.lunge=null;t.t=.5;const idle=art(),left=art('',1),right=art('',2);
        t.u.busy=0;t.u.gauge=100;m.attack(t.u,t===w?f:u);v.handle(m.drain());check(t.lunge,'평타');
        t.lunge.t=.5;const attack=art('atk');t.lunge=null;
        delete t.u.buffs.shd;m.hurt(t.u,3,t===w?f:u,{type:'phys'});v.handle(m.drain());check(t.hit,'피격');
        t.hit.t=.5;const hit=art('hit');t.hit=null;
        check(idle&&new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'걸음과 평타, 피격');
        t.u.veil=true;check(!art(),'은신');t.u.veil=false;check(art()===idle,'재등장');
      }
      if(mode==='expire'){
        m.units.forEach(q=>q.busy=1e5);
        for(let j=0;j<135;j++){
          m.tick(.05);m.drain();check(!!wear()===!!f.st.burn&&!!burn()===!!f.st.burn,'화상이 나을 때');
        }
        check(!f.st.burn,'만료');
      }else if(mode==='clear'){
        f.busy=0;check(m.cast(f,'cure',f,true)&&m.drain().some(h=>h.t==='cleanse'&&h.id===f.id),'정화');
      }else if(mode==='over')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='dead')f.dead=true;
      else if(mode==='veil'){f.veil=true;delete f.st.burn;}
      else if(mode==='turn'){u.dead=true;check(!wear()&&burn(),'시전자가 먼저 쓰러짐');delete f.st.burn;}
      else if(mode==='replace')f.st.burn={...sign};
      else delete f.st.burn;
      check(!wear()&&!burn(),'화상 해제');
    }
    return [n,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='108,0,true','물살과 화상, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'tanjiro',[5,6,8,10,13,16,18,24],(n,labels)=>{
    if(n===24)L.assert(labels[0]==='6연타'&&labels[1]==='12연타 · 1명 화상','도감 타수와 화상 '+labels);
  });
};
