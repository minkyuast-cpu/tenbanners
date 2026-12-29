// 왼 주먹, 오른 주먹, 앞발에 묶인 타수가 달라도 철나무는 마지막 명중에서만 부러진다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const before=JSON.stringify(D.G.save),v=new D.View(cv);
    if(['h1_cle_tigress','tg_paw','tg_tree','tg_slam'].some(k=>X.KINDS[k]))throw Error('예전 그림');
    const modes=['full','auto','inherit','up','down','sealed','short','early','late','lost','move',
      'shield','boss','double','zero','half','omit','batch','calm','lite','low','off','arena','live',
      'top','other','dead','kill','hidden','quick'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const check=(ok,msg)=>{if(!ok)throw Error([big,side,mode,msg].join(' '));};
      const id=D.wiUlt('tigress',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('cle',D.WI.tigress,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const duel=D.arenaDuel(u,u,{seed:117,hall:true,live:mode==='live'});
        m=duel.sim;u=side<0?duel.B:duel.A;foes=[side<0?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const f=foes[0],dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:side;
      if(dy||mode==='move')foes.forEach((o,i)=>m.moveTo(o,1+i,1));
      m.moveTo(f,u.x+dx,u.y+dy);
      f.hp=f.mhp=1e6;f.gauge=mode==='zero'?0:mode==='half'?17:100;
      if(mode==='shield')f.buffs.shd={p:1e6,t:12};
      if(mode==='boss')f.role='boss';
      if(mode==='kill')f.hp=1;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:22,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=v.shake=0;v.vu={};v.ultDim=null;v.sfxT={};v.tele={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:mode==='top'?f.y*16-30:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.liveDuel=mode==='live';
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      Object.assign(u,{busy:0,uc:100,gauge:100,face:side,mp:999,mmp:999,cd:{}});
      m.drain();v.skClock();
      if(mode==='auto')u.auto=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,f,true),'시전');
      if(mode==='sealed')m.pass=()=>false;
      if(mode==='short'){
        const pass=m.pass.bind(m);
        m.pass=(mt,x,y)=>x!==u.x+side*3&&pass(mt,x,y);
      }
      const plan=big?[.0544,.1088,.1632,.2176,.272,.363,.454,.545,.636,1.09]:[.1425,.285,.428,.571,.7135,.856];
      let c,a,w,fx,start,loss=0,push,seen=0;
      const hits=[],frames=[];
      const tag=()=>M.worn(v,v.vu[f.id])||M.worn(v,w);
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let n=0;for(let i=0;i<data.length;i++)n+=data[i]*(i%1993+1);
        return n;
      }
      const draw=layer=>pixels(()=>fx.forEach(p=>{if(layer==null||p.L===layer)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));
      function open(){
        c=v.skLast[u.id];a=c.iron;w=v.vu[u.id];fx=v.skfx.filter(p=>p.a===a);
        check(c.id===id&&a===c.motionState&&a.big===big&&D.SKFX[id].motion&&M.solo.tigress,'동작 등록');
        check(a.times.length===plan.length&&a.times.every((t,i)=>Math.abs(t-plan[i])<.00001),'타격 간격 '+a.times);
        start=draw();
        check(!!start===(mode!=='off'),'첫 장면');
        u.veil=true;check(!draw(),'시전자가 숨음');u.veil=false;
        f.veil=true;check(!draw(),'적이 숨음');f.veil=false;
      }
      if(mode!=='batch'){v.handle(m.drain());open();}
      const until=mode==='quick'?155:52;
      for(let i=1;i<=until;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===Math.ceil(plan.at(-1)*20))u.dead=true;
        if(mode==='lost'&&i===6)f.dead=true;
        if(mode==='hidden'&&i===1)f.veil=true;
        if(mode==='move'&&i===5){
          m.moveTo(f,u.x,u.y+1);m.emit({t:'move',id:f.id,x:f.x,y:f.y,dur:.2});
        }
        const dt=mode==='batch'&&i===1?1.2:mode==='quick'?1/60:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||(e.t!=='gauge'&&e.t!=='knock'));
        const z=v.vu[f.id],pos=[z.x*16+8,z.y*16+5];
        for(const e of ev){
          if(e.t==='beat'||e.t==='ultPulse'){
            check(e.ids&&e.ids.length===1&&e.ids[0]===f.id,'한 사람');
            if(mode!=='batch')check(Math.abs(plan[seen]-m.t)<dt+.0001,'박자');
            seen++;
          }
          if(e.id!==f.id)continue;
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push(e.v);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
          if(e.t==='knock'&&!e.pull&&(e.x!==z.tx||e.y!==z.ty))push=[(e.x-z.tx)*16,(e.y-z.ty)*16];
        }
        const end=ev.some(e=>e.t==='beat'&&e.last);
        if(end&&mode==='other')ev.splice(ev.findIndex(e=>e.t==='seqEnd'),0,{t:'gauge',by:'other',id:f.id,v:-33});
        if(end&&mode==='double')ev.push({t:'atk',id:u.id},{t:'gauge',by:u.id,id:f.id,v:-21});
        v.handle(ev);v.skFrame(v.gdt);if(!c)open();
        check(a.taps.length===seen&&!tag(),'타수와 장비');
        if(a.cut){check(!draw()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');continue;}
        if(!a.end)check(!a.taps.some(h=>h.push||h.loss),'막타 전 밀침 없음');
        if(mode==='hidden'){check(!draw(),'숨은 적 제외');continue;}
        if(i===1&&start&&mode!=='batch'&&!f.dead)check((start===draw())===v.calmN,'첫 동작');
        if(ev.some(e=>e.t==='beat'||e.t==='ultPulse')){
          const b=a.taps.at(-1);
          check(b.at===v.gclk&&b.x===pos[0]&&b.y===pos[1],'움직이는 적');
          if(mode==='full'||mode==='calm')frames.push(draw(1));
        }
        if(!end)continue;
        const b=a.end;
        check(b.loss===loss&&!!push===!!b.push&&(!push||push.join()===[b.push.dx,b.push.dy].join()),'실제 깎인 양과 거리');
        if(mode==='full'){
          check(loss===(big?50:40)&&(big?push&&push[0]===side*32:!push),'승려 앞 두 칸');
          const full=draw();v.lowFx=v.lite=true;check(draw()!==full,'절약');
          v.skillPreview=true;check(draw()===full,'구경');v.lowFx=v.lite=v.skillPreview=false;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
            check(tail(.3)&&tail(.3)!==tail(.7),'날리는 잎');
            f.veil=true;check(!tail(.4),'끝동작 숨기기');f.veil=false;
          }
        }
        if(mode==='short'&&big)check(push&&push[0]===side*16,'한 칸에서 멈춤');
        if(mode==='sealed'||mode==='boss'||!big)check(!push,'실제 밀림 없음');
        if(mode==='boss')check(loss===(big?25:20),'우두머리 절반');
        if(mode==='zero'||mode==='half')check(loss===(mode==='zero'?0:17),'남은 게이지');
        if(mode==='shield')check(!a.hits&&a.taps.every(h=>h.block),'방패');
        if(v.calmN)check(!draw(0)&&!v.shake,'정지 장면');
      }
      count++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'여운 정리');
      if(mode==='hidden'){check(!a.hits,'은신 중 명중 그림 없음');continue;}
      check(a.hits===hits.length&&a.taps.filter(h=>h.hit).map(h=>h.hit).join()===hits.join(),'피해 일치');
      if(['early','late','lost','kill'].includes(mode)){
        check(a.cut&&!a.end,'미완료');if(mode==='kill')check(a.hits===1,'첫 타에 쓰러짐');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length&&a.taps.filter(h=>h.main).length===3,'삼연권');
      if(mode==='full')check(new Set(frames).size===plan.length,'다른 타격 모습');
      if(mode==='calm')check(new Set(frames).size===1,'한 장으로');
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='120,0,0,true','삼연권, 철나무, 깎인 게이지와 밀린 칸 '+report);
  await require('./skill-replay')(page,shot,L,'tigress',[5,6,8,10,11,12,13,14,15,16,18,21,23],(mark,labels)=>{
    if(mark===23)L.assert(labels[0].includes('6연타')&&labels[1].includes('10연타')&&labels[1].includes('2칸 밀침'),'주먹과 앞발');
  });
};
