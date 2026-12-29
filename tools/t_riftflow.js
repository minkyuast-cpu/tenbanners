// 마지막 주먹과 적 안에서 물살이 터지는 순간을 따로 잰다. 같은 지연 피해를 쓰는 이타도리도 함께 본다.
'use strict';
module.exports=async(page,shot,L,options)=>{
  const snap=options&&options.snap===true;
  const result=await page.evaluate(snap=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('한울','cle');
    const save=JSON.stringify(D.G.save);
    function pixels(parts){
      g.clearRect(0,0,176,144);
      for(const p of parts)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
      if(g.globalAlpha!==1||!g.getTransform().isIdentity)throw Error('화면 복구');
      const data=g.getImageData(0,0,176,144).data;
      let h=0;for(let j=3;j<data.length;j+=4)h+=data[j]*(j%2027+1);
      return h;
    }
    let n=0;
    for(const big of [false,true])for(const right of [false,true]){
      for(const mode of ['full','low','lite','calm','inherit','arena','batch','cancel','early','late','shield','dead','clear','end','move','hide','next',snap?'released':'kenshiro']){
        const name=snap||mode==='kenshiro'?'kenshiro':'garou',sid=D.wiUlt(name,big),sk=mode==='inherit'?D.ascUltSk(sid):sid;
        const check=(ok,why)=>{if(!ok)throw Error([sk,right,mode,why].join(' '));};
        const s=D.skillSample('cle',D.WI[name],sk,true);
        let m=s.sim,u=m.byId[m.heroId],foe=m.live('enemy')[0];
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:18,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foe=right?duel.A:duel.B;
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
          m.units.forEach(o=>o.busy=1e5);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.vu={};v.tele={};v.ultDim=null;v.time=0;v.stop=0;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.focus=null;v.trans=null;
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.5:1;
        v.onScreen=()=>true;v.sfx=()=>{};
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        if(mode==='shield')foe.buffs.shd={t:15,mx:1e6,p:1e6};
        m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
        check(m.cast(u,sk,foe,true),'시전');u.busy=1e5;v.handle(m.drain());
        const c=v.skLast[u.id],a=snap?c.snap:c.rift,actor=v.vu[u.id],w=v.vu[foe.id],other=!snap&&name==='kenshiro';
        const fx=v.skfx.filter(p=>p.a&&p.a===a),taps=[];
        let first,lock,seed,burst;
        if(other)check(!a&&D.SKFX[sid].guest===name,'이타도리의 주먹');
        else{
          first=pixels(fx);
          check(a.big===big&&first&&a.target===foe.id&&fx.length===(snap?1:2)&&D.SKFX[sid].motion,'주먹 준비');
          foe.veil=true;check(!pixels(fx),'숨은 적');foe.veil=false;
          u.veil=true;check(!pixels(fx),'숨은 시전자');u.veil=false;
        }
        for(let j=1;j<=121;j++){
          if(j===1&&mode==='early'||j===(snap?4:12)&&mode==='cancel')u.dead=true;
          if(j===(snap?5:8)&&mode==='late'||j===35&&mode==='dead')foe.dead=true;
          if(j===35&&mode==='released')u.dead=true;
          if(j===35&&mode==='clear')m.seqClear();
          if(j===35&&mode==='end')m.result='win';
          if(j===35&&mode==='next')v.skLast[u.id]={id:'other',t0:m.t};
          if(j===35&&mode==='hide')foe.veil=true;
          if(j===35&&mode==='move'){m.moveTo(foe,2,2);w.x=w.y=w.tx=w.ty=2;}
          const dt=mode==='batch'&&j===1?1.2:.05;
          m.tick(dt);
          const ev=m.drain(),start=ev.find(e=>e.t==='wiDoom'),stop=ev.find(e=>e.t==='wiDoomEnd');
          for(const e of ev){
            if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid)taps.push({at:m.t,i:e.i,id:e.ids&&e.ids[0]});
            if(e.t==='hit'&&e.series===c.qid)taps.at(-1).hit=e.v;
          }
          if((other||mode==='full'||mode==='next')&&(start||stop))v.frame(.05,ev);
          else{
            v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
            if(start)check(D.riftFlow(v,start),'표식');
            if(stop)check(D.riftFlow(v,stop),'뒤늦은 충격');
          }
          if(start)seed=start;
          if(stop)burst=stop;
          if(other){
            check(!v.skfx.some(p=>p.k==='riftLock'),'다른 기술의 지연 피해');
            if(stop)check(v.skfx.some(p=>p.k==='shock'),'이타도리의 충격');
            continue;
          }
          if(a.cut){
            if(ev.length)check(!pixels(fx)&&!a.seed&&!actor.cast&&!actor.skp&&!v.ultDim&&!v.scenes.length,'중단');
            continue;
          }
          if(!a.end&&ev.some(e=>e.qid===c.qid)){
            const pic=pixels(fx);
            check(pic&&(pic===first)===v.calmN,'타격 그림 '+j);
          }
          if(start){
            lock=v.skfx.find(p=>p.k===(snap?'snapKnot':'riftLock'));
            check(a.seed===start&&start.id===foe.id&&start.by===u.id&&start.dur===(big?2.5:3),'피해 예약');
            check(lock&&lock.mark===m._wDmL[0]&&a.end===a.taps.at(-1)&&pixels([lock]),'힘이 남은 적');
            check(!v.skfx.some(p=>/^wi3_late/.test(p.k)),'공용 그림 중복');
            check(!D.riftFlow(v,{t:'wiDoomEnd',by:u.id,id:foe.id})&&!D.riftFlow(v,{t:'wiDoomEnd',id:u.id,by:foe.id}),'남아 있는 힘과 다른 기술 구별');
            const pos=pixels([lock]);w.x+=1;check(pos!==pixels([lock]),'표적 이동');w.x-=1;
            if(mode==='full'&&big){
              const p=v.scenes[0];
              check(p.motion&&(snap?p.snap:p.rift)===a,'모으는 동작');
              g.clearRect(0,0,176,144);p.motion(g,p,.52,v);
              check(g.getImageData(0,0,176,144).data.some(x=>x),'두 조각');
            }
          }
          if(j===36&&['end','clear','hide','dead'].includes(mode))check(!pixels([lock]),'사라진 표식');
          if(!stop)check((a.breakAt!=null)===(!!burst&&mode!=='hide'),'사건 전에 터지지 않음');
          if(stop&&mode!=='hide'){
            check(a.breakAt===v.gclk&&m.t>=lock.mark.t&&m.t-lock.mark.t<.051,'실제 터진 때');
            check(a.x===w.x*16+8&&a.y===w.y*16+8&&pixels([lock]),'실제 터진 자리');
            if(mode==='move')check(a.x===40&&a.y===40,'옮겨 간 칸');
            check(!v.skfx.some(p=>/^wi3_late/.test(p.k)),'터짐 중복');
          }
        }
        if(!other){
          const cut=['early','cancel','late'].includes(mode),blocked=['dead','clear','end'].includes(mode);
          check(a.cut===cut&&!!seed===!cut&&!!burst===!(cut||blocked),'중단과 지연 피해');
          check(a.taps.length===taps.length&&a.taps.every((b,i)=>b.at===taps[i].at&&b.id===foe.id&&b.i===taps[i].i&&b.hit===taps[i].hit),'타격 대조');
          if(!cut)check(a.taps.length===(big?16:snap?12:8),'타수 '+a.taps.length);
          if(mode==='shield')check(!taps.some(t=>t.hit),'보호막 흡수');
          if(mode==='full')check(taps.every(t=>t.hit>0),'실제 명중');
          // 승패가 갈리면 전투 시계가 멎는다. 다음 장면에서 남은 연출을 비운다.
          if(mode==='end'){check(!pixels([lock,...fx]),'멈춘 전투');v.skReset();}
          check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!v.skq.length,'끝');
        }else check(seed&&burst,'다른 기술 동작');
        n++;
      }
    }
    return [n,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  },snap);
  L.assert(result.join()==='72,0,0,true',(snap?'붕대와 검은 번개':'물살과 뒤늦은 주먹')+', 저장 '+result);
  if(snap)return require('./skill-replay')(page,shot,L,'kenshiro',[5,7,10,14,17,19,23,37,41,46,49]);
  await require('./skill-replay')(page,shot,L,'garou',[7,10,13,15,17,22,30,40,42,45,47]);
};
