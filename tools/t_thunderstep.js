// 앞칸으로 도약한 시각과 실제 등 뒤로 넘은 순간, 강철 덫과 공격 강화의 서로 다른 수명을 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'kakashi'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','still','cancel','lost','blocked','walk','batch','boss','shield','strong','replace','reset','clear']){
        const id=D.wiUlt('kakashi',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('cav',D.WI.kakashi,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='strong')u.buffs.atk={p:55,t:16};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:5});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const origin=[u.x,u.y],w=v.vu[u.id],charge=()=>M.worn(v,w);
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),leap=start.find(e=>e.t==='leap'&&e.id===u.id);v.handle(start);
        const c=v.skLast[u.id],q=c.qid,a=c.arc,fx=v.skfx.filter(o=>o.a===a),target=v.vu[a.tid],foe=target.u;
        check(a.big===big&&!a.end&&fx.length===2&&D.SKFX[id].motion&&a.s===(right?-1:1),'검과 강철 덫');
        check(a.span===(big?.25:.06)&&a.origin.x===origin[0]*16+8&&a.origin.y===origin[1]*16+8,'출발 시각과 위치');
        check(a.near.x===leap.x*16+8&&a.near.y===leap.y*16+8&&!charge(),'첫 도약');
        if(mode==='blocked'){
          const other=foes.find(o=>o!==foe);
          m.moveTo(other,foe.x+(foe.x-u.x),foe.y+(foe.y-u.y));
        }
        if(mode==='walk'){m.moveTo(foe,foe.x,foe.y+1);target.y=foe.y;}
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function pair(on){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),on)).join();
        }
        const first=pair(true),dt=mode==='batch'?.41:.05;
        const trap=on=>draw(()=>D.skfx.KINDS[c.fangArt.k].draw(g,c.fangArt,0,v.time,v),on);
        let checked=false;
        for(let i=1;i<=Math.ceil(4.8/Math.min(dt,.25));i++){
          if(mode==='cancel'&&i===1)u.dead=true;
          if(mode==='lost'&&i===1)foe.dead=true;
          m.t=i*dt;m.seqTick(dt);
          const events=m.drain();v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(i===1&&v.calmN)check(pair(true)===first,'움직임 줄이기');
          if(events.some(e=>e.t==='beat'&&e.qid===q)){
            const hop=events.find(e=>e.t==='leap'&&e.id===u.id),held=events.find(e=>e.t==='wiHold'&&e.by===u.id);
            const hit=events.find(e=>e.t==='hit'&&e.by===u.id&&e.id===foe.id&&e.v>0);
            check(a.end===v.gclk&&!!a.behind===!!hop&&!!hit===!!a.hit,'명중과 도약');
            if(hop)check(a.behind.x===hop.x*16+8&&a.behind.y===hop.y*16+8,'넘어간 칸');
            if(mode==='blocked')check(!hop,'막힌 뒤');
            if(mode==='full')check(hop,'빈 뒷칸');
            check(a.target.x===target.x*16+8&&a.target.y===target.y*16+8,'실제 위치');
            check(held&&held.dur===(big?3.5:2.5)*(mode==='boss'?.5:1)&&a.hold.until===foe._wHoldT,'붙잡은 시간');
            check(!!charge()===(big&&mode!=='strong'),'공격 강화');
            if(big&&mode==='full'){
              const p=v.scenes[0];draw(()=>p.motion(g,p,.3,v),true);
            }
            pair(true);
          }
          if(a.hold&&!checked&&m.t>1.1){
            checked=true;
            const start=trap(true);target.y-=.5;check(trap(true)!==start,'붙잡힌 발');
            foe.veil=true;trap(false);foe.veil=false;
            const until=foe._wHoldT;foe._wHoldT+=1;trap(false);foe._wHoldT=until;
          }
          if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!v.scenes.length&&!a.hold&&!charge(),'중단');
        }
        check(a.cut===(mode==='cancel'||mode==='lost')&&(a.cut||checked),'잡기와 중단');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');pair(false);
        if(charge()){
          check(charge().a===a&&a.buff===u.buffs.atk&&a.buff.p===20&&a.buff.t===12,'공격 강화 시간');
          function weapon(t,pose){
            w.lunge={t};
            return draw(()=>{for(const front of [true,false])M.dress(g,charge(),w,v,88,72,front,'',pose,0,1);},true);
          }
          const still=weapon(0,'');check((still===weapon(.5,''))===v.calmN&&still!==weapon(0,'atk'),'칼끝의 전기');
          if(mode==='replace')u.buffs.atk={...u.buffs.atk};
          else if(mode==='clear')delete u.buffs.atk;
          else if(mode==='reset')v.skReset();
          else u.buffs.atk.t=0;
          check(!charge(),'전기 해제');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='64,0,true','두 도약, 덫, 칼끝, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'kakashi',[5,6,8,10,12,16,22,34],(mark,labels)=>{
    if(mark===16)L.assert(labels.every(t=>t.includes('1명 명중'))&&!labels[0].includes('강화')&&labels[1].includes('1명 공격 강화'),'한 명 명중과 공격 강화');
  });
};
