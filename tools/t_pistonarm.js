// 실제 회복·강화와 밀림을 읽고, 시전이 끝난 뒤에도 쇠장갑이 따라가는지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'popeye'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','still','early','late','target','batch','strong','boss','shield','cleanse','reset','dead','end']){
        const id=D.wiUlt('popeye',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mar',D.WI.popeye,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foe=m.live('enemy')[0];
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=right?-1:1;
        if(mode!=='boss')u.hp=Math.floor(u.mhp*.4);
        if(mode==='strong')u.buffs.atk={p:95,t:11};
        if(mode==='boss')foe.role='boss';
        if(mode==='shield')foe.buffs.shd={p:1e6,t:5};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.piston,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
        const worn=()=>M.worn(v,w);
        check(a.big===big&&!worn()&&a.tid===foe.id&&fx.length===2&&D.SKFX[id].motion,'시전 전');
        function pixels(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          if(on!=null)check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){return pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)),on);}
        let heal=0,hit=0,buff=0,slide=0;
        const delay=mode==='batch'?1:0,first=render(true);
        for(let i=1;i<=48;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===4)u.dead=true;
          if(mode==='target'&&i===4)foe.dead=true;
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const ev=m.drain();v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          for(const e of ev){
            if(e.t==='heal'&&e.id===u.id)heal+=e.v;
            if(e.t==='buff'&&e.s==='atk'&&e.id===u.id)buff=e.p;
            if(e.t==='hit'&&e.id===foe.id&&e.by===u.id&&e.v>0)hit++;
            if(e.t==='knock'&&e.id===foe.id)slide=1;
          }
          if(i===1&&v.calmN)check(render(true)===first,'움직임 줄이기');
          if(i===(delay?1:2)&&mode!=='early')check(a.load===v.gclk&&(a.healed||0)===heal&&!!worn()===!!buff,'첫 박자');
          if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!v.scenes.length,'중단');
          if(ev.some(e=>e.qid===q&&e.last)){
            check(a.end===v.gclk&&a.end===Math.max(a.span,.05+delay),'마지막 박자');
            check(+!!a.hit===hit&&+!!a.slide===slide,'피해와 밀림');
            if(a.slide)check(a.slide.tx===foe.x*16+8&&Math.abs(a.slide.x-a.slide.tx)===16*(big?4:3),'실제 밀림 거리');
            if(mode==='full'&&big){
              const p=v.scenes[0];pixels(()=>p.motion(g,p,.42,v),true);
            }
          }
          if(ev.length||i%5===0)render(a.cut?false:i<=7?true:null);
        }
        const cut=['early','late','target'].includes(mode);
        check(cut===a.cut&&hit===+(mode!=='shield'&&!cut)&&slide===+(mode!=='boss'&&!cut),'취소와 방패');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');render(false);
        check(!!worn()===(!u.dead&&!!buff),'살아 있는 강화');
        if(worn()){
          const b=u.buffs.atk;
          check(worn().buff===b&&b.p===(big?70:50)&&b.t===(big?14:12),'실제 공격 강화');
          const paint=(front,step)=>pixels(()=>M.dress(g,worn(),w,v,88,72,front,'','',step,1),true);
          w.lunge=null;
          const idle=paint(true,0);
          for(const front of [false,true])check((paint(front,1)===paint(front,2))===v.calmN,'걸음');
          u.busy=0;u.gauge=100;
          const f=m.live(foe.side)[0];m.moveTo(f,u.x+u.face,u.y);m.attack(u,f);v.handle(m.drain());
          check(w.lunge&&w.lunge.dx===u.face,'평타');w.lunge.t=.5;
          check((idle===paint(true,0))===v.calmN,'쇠장갑 뻗기');
          u.veil=true;check(!worn(),'숨기');u.veil=false;check(worn(),'다시 보이기');
          if(mode==='cleanse')delete u.buffs.atk;
          else if(mode==='inherit')u.buffs.atk={...b};
          else if(mode==='reset')v.skReset();
          else if(mode==='dead')u.dead=true;
          else if(mode==='end')m.result='win';
          else if(mode==='full'){
            u.busy=1e6;
            for(let i=0;i<=(big?280:240);i++)m.tick(.05);
            check(m.drain().some(e=>e.t==='buffEnd'&&e.s==='atk'&&e.id===u.id),'강화 만료 사건');
          }else b.t=0;
          check(!worn(),'장갑 벗기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='64,0,true','압력통과 쇠장갑, 강화와 만료, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'popeye',[5,6,7,9,10,12,15,23],(mark,labels)=>{
    if(mark===23)L.assert(labels[0].includes('3칸 밀침')&&labels[1].includes('4칸 밀침'),'밀어낸 칸 수');
  });
};
