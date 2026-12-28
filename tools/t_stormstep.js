// 발을 디딘 칸과 붙잡은 적을 각각 확인한다. 각성 공격 강화와 적의 묶임은 사라지는 시각이 다르다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'hannibal'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','lost','block','move','boss','shield','strong','same','reset','result','clear','expiry','swap']){
        const id=D.wiUlt('hannibal',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([id,mode,enemy,msg].join(' '));};
        const s=D.skillSample('cav',D.WI.hannibal,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(enemy){
          m.units.forEach(z=>m.unplace(z));
          m.units.forEach(z=>{z.side=z.side==='ally'?'enemy':'ally';z.x=m.w-1-z.x;m.place(z);});
        }
        if(mode==='boss')foes.forEach(z=>z.role='boss');
        if(mode==='strong')u.buffs.atk={p:80,t:25};
        if(mode==='shield')foes.forEach(z=>z.buffs.shd={p:1e6,t:6});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const x=u.x,y=u.y,w=v.vu[u.id],wear=()=>M.worn(v,w);
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),first=start.find(e=>e.t==='leap'&&e.id===u.id);v.handle(start);
        const c=v.skLast[u.id],a=c.arc,foe=m.byId[a.tid],target=v.vu[a.tid],fx=v.skfx.filter(p=>p.a===a);
        check(a.big===big&&a.span===(big?.07:.04)&&a.s===(enemy?-1:1)&&fx.length===2&&!wear(),'속공과 방향');
        check(a.origin.x===x*16+8&&a.origin.y===y*16+8&&a.near.x===first.x*16+8&&a.near.y===first.y*16+8,'출발과 착지');
        if(mode==='block')m.moveTo(foes.find(z=>z!==foe),2*foe.x-u.x,2*foe.y-u.y);
        if(mode==='move'){m.moveTo(foe,foe.x,foe.y+1);target.y=foe.y;}
        function image(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          let pixels=g.getImageData(0,0,v.W,v.H).data,sum=0;
          for(let i=3;i<pixels.length;i+=4)sum+=pixels[i]*i;
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        const cable=on=>image(()=>D.skfx.KINDS.stormCable.draw(g,c.fangArt,0,v.time,v),on);
        const draw=on=>image(()=>{
          for(const p of fx)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },on);
        draw(true);
        if(mode==='cancel')u.dead=true;
        if(mode==='lost')foe.dead=true;
        let hits=0;
        for(let i=1;i<=45;i++){
          m.t=i*.1;m.seqTick(.1);const events=m.drain();
          if(mode==='same'&&events.some(e=>e.t==='buff'&&e.s==='atk')){
            u.buffs.atk={p:20,t:9};events.push({t:'buff',s:'atk',id:u.id,p:20});
          }
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(.1);
          if(events.some(e=>e.qid===c.qid&&e.t==='beat')){
            const leap=events.find(e=>e.t==='leap'&&e.id===u.id),hold=events.find(e=>e.t==='wiHold'&&e.id===foe.id);
            hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.id===foe.id&&e.v>0).length;
            check(a.end===v.gclk&&!!leap===!!a.behind&&!!hits===!!a.hit,'단 한 번의 판정');
            if(leap)check(a.behind.x===leap.x*16+8&&a.behind.y===leap.y*16+8,'뒤로 돌아간 칸');
            if(mode==='block'||mode==='full')check(!!leap===(mode==='full'),'막힌 뒷칸');
            check(a.target.x===target.x*16+8&&a.target.y===target.y*16+8,'실제 명중 자리');
            check(hold&&hold.dur===(big?3.5:2.5)*(mode==='boss'?.5:1)&&a.hold.until===foe._wHoldT,'묶인 시간');
            check(!!wear()===(big&&mode!=='strong'&&mode!=='same'),'공격 강화');
            draw(true);
            if(big&&mode==='full'){
              const p=v.scenes[0];image(()=>p.motion(g,p,.32,v),true);
            }
          }
          if(i===11&&a.hold){
            const before=cable(true);target.y-=.6;check(cable(true)!==before,'붙잡힌 적 이동');
            foe.veil=true;cable(false);foe.veil=false;
            const until=foe._wHoldT;foe._wHoldT+=.5;cable(false);foe._wHoldT=until;
          }
        }
        check(a.cut===(mode==='cancel'||mode==='lost'),'중단');
        if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!a.hold&&!wear(),'취소한 뒤');
        else check(hits===(mode==='shield'?0:1),'방패와 명중');
        check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');draw(false);
        if(wear()){
          const r=wear();check(r.a===a&&r.buff===u.buffs.atk&&r.buff.p===20&&r.buff.t===12,'손목과 발목');
          function dressed(step){
            return image(()=>{for(const front of [false,true])M.dress(g,r,w,v,88,80,front,'','',step,3);},true);
          }
          w.t=1;const rest=dressed(0),run=dressed(1);
          v.handle([{t:'atk',id:u.id,tx:u.x,ty:u.y-1}]);w.lunge.t=.48;
          const up=dressed(0);w.lunge.dx=u.face;w.lunge.dy=0;
          check((rest===run)===v.calmN&&(rest===up)===v.calmN&&(up===dressed(0))===v.calmN,'걸음과 평타 방향');
          u.veil=true;check(!wear(),'숨음');u.veil=false;check(wear(),'돌아옴');
          if(mode==='clear')delete u.buffs.atk;
          else if(mode==='result')m.result='win';
          else if(mode==='swap')u.buffs.atk={...u.buffs.atk};
          else if(mode==='reset')v.skReset();
          else u.buffs.atk.t=0;
          check(!wear(),'장비 해제');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='72,0,true','도약, 묶임, 가호와 평타 '+result);
  await require('./skill-replay')(page,shot,L,'hannibal',[5,6,8,10,13,16,23,33],(mark,labels)=>{
    if(mark===16)L.assert(labels.every(t=>t.includes('1명 명중'))&&!labels[0].includes('강화')&&labels[1].includes('1명 공격 강화'),'각성만 공격 강화');
  });
};
