// 첫 박자의 회복과 거인 갑옷, 한 번 닿은 손바닥, 실제로 날아간 칸을 따로 센다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'sengoku'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','still','early','late','lost','batch','strong','boss','shield','cleanse','reset','dead','end','healthy','same','replace','walk']){
        const id=D.wiUlt('sengoku',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mar',D.WI.sengoku,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foe=m.live('enemy')[0];
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=right?-1:1;u.hp=mode==='healthy'?u.mhp:Math.floor(u.mhp*.38);
        if(mode==='strong')u.buffs.atk={p:95,t:13};
        if(mode==='boss')foe.role='boss';
        if(mode==='shield')foe.buffs.shd={p:1e6,t:5};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.bell,w=v.vu[u.id],f=v.vu[foe.id],fx=v.skfx.filter(o=>o.a===a);
        const foeStart=foe.x,worn=()=>M.worn(v,w);
        check(a.big===big&&a.tid===foe.id&&!worn()&&fx.length===2&&D.SKFX[id].motion,'시전 전');
        check(c.S.beats.join()===(big?'0.1,0.89':'0.1,0.33'),'모으는 시간');
        function pixels(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){return pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)),on);}
        let taps=0,granted=false,healed=0,first=render(true);
        for(let i=1;i<=65;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===4)u.dead=true;
          if(mode==='lost'&&i===4)foe.dead=true;
          if(mode==='walk'&&i===4){m.moveTo(foe,u.x,6);f.x=f.tx=foe.x;f.y=f.ty=foe.y;}
          const dt=i===1&&mode==='batch'?1.25:.05;
          m.t+=dt;m.seqTick(dt);
          const ev=m.drain(),beats=ev.filter(e=>e.qid===q&&e.t==='beat');
          const gift=ev.find(h=>h.t==='buff'&&h.id===u.id&&h.s==='atk');
          if(gift&&mode==='same'){
            u.buffs.atk={...u.buffs.atk};
            ev.push({t:'atk',id:u.id,tx:foe.x,ty:foe.y},{...gift});
          }else if(gift)granted=true;
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&v.calmN)check(render(true)===first,'움직임 줄이기');
          for(const h of ev)if(h.t==='heal'&&h.id===u.id)healed+=h.v;
          check(!!worn()===(granted&&!u.dead),'실제 강화');
          if(a.cut){
            check(!a.end&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length,'중단');
            if(ev.length)render(false);
          }
          if(!beats.length)continue;
          taps+=beats.length;
          check(a.open!=null&&a.healed===healed,'회복');
          render(true);
          if(!beats.some(h=>h.last)){check(!a.end&&a.open===v.gclk,'첫 박자');continue;}
          const hit=ev.find(h=>h.t==='hit'&&h.type==='phys'&&h.by===u.id&&h.v>0);
          const push=ev.find(h=>h.t==='knock'&&!h.pull&&(h.x!==f.x||h.y!==f.y));
          const b=a.end;check(b.at===v.gclk&&b.id===foe.id,'마지막 박자');
          check(b.hit===(hit?hit.v:0)&&(!hit||hit.heavy),'실제 한 방');
          check(!!b.push===!!push&&(!push||b.push.x===push.x&&b.push.y===push.y),'실제 밀림');
          if(mode==='shield')check(!b.hit,'방패');
          if(mode==='boss')check(!b.push,'보스');
          if(mode==='healthy')check(!healed,'회복 없음');
          if(mode==='walk')check(b.x===u.x*16+8&&b.y===104,'옮겨 간 표적');
          if(mode==='full'){
            check(b.hit>0&&healed>0&&Math.abs(b.push.x-foeStart)===(big?4:3),'한 방과 밀림 거리');
            if(big){
              const p=v.scenes[0];pixels(()=>p.motion(g,p,.42,v),true);
              u.veil=true;pixels(()=>p.motion(g,p,.42,v),false);u.veil=false;
            }
          }
        }
        const cut=['early','late','lost'].includes(mode);
        check(cut===a.cut&&taps===(cut?(mode==='early'?0:1):2),'중단과 타수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');render(false);
        if(worn()){
          const b=u.buffs.atk;
          check(worn().buff===b&&b.p===(big?70:50)&&b.t===(big?14:12)&&worn().size(a,w,v)>1,'공격 강화');
          const paint=(front,step)=>pixels(()=>M.dress(g,worn(),w,v,88,72,front,'mar_6#wi=sengoku,act=rest','',step,2),true);
          w.lunge=null;
          const idle=paint(true,0);
          for(const front of [false,true])check((paint(front,1)===paint(front,2))===v.calmN,'걸음과 갑옷');
          if(!foe.dead){
            u.busy=0;u.gauge=100;m.moveTo(foe,u.x+u.face,u.y);m.attack(u,foe);v.handle(m.drain());
            check(w.lunge,'평타');w.lunge.t=.5;
            check((idle===paint(true,0))===v.calmN,'평타와 손바닥');
          }
          u.veil=true;check(!worn(),'숨기');u.veil=false;check(worn(),'다시 보이기');
          if(mode==='cleanse')delete u.buffs.atk;
          else if(mode==='replace')u.buffs.atk={...b};
          else if(mode==='reset')v.skReset();
          else if(mode==='dead')u.dead=true;
          else if(mode==='end')m.result='win';
          else if(mode==='full'){
            u.busy=1e6;
            for(let i=0;i<=(big?280:240);i++)m.tick(.05);
            check(m.drain().some(e=>e.t==='buffEnd'&&e.s==='atk'&&e.id===u.id),'강화 만료 사건');
          }else b.t=0;
          check(!worn(),'갑옷 벗기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','손바닥과 갑옷, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'sengoku',[5,6,7,8,10,12,13,15,18,22,27,33],(mark,labels)=>{
    if(mark===27)L.assert(labels[0].includes('3칸')&&labels[1].includes('4칸'),'밀림 거리');
  });
};
