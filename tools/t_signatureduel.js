// 전당의 좌우 자리에서 필살기와 11단 계승기를 시전한다.
// 실제 명중 시각·대상·수치가 표시 설정에 끌려다니지 않는지 비교한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const latest=require('../docs/ultimate-impact.json').releases.at(-1);
  await L.newGame(page,{cls:'pike',hero:'gambit'});await L.closeAll(page);
  const result=await page.evaluate(ids=>{
    const D=DS,G=D.G,cv=document.createElement('canvas'),v=new D.View(cv);
    G.quiet=true;G.pause=true;v.sfx=()=>{};
    const before=JSON.stringify(G.save),errors=D.skfx.stat.err;
    let runs=0;
    for(const id of ids)for(const big of [false,true])for(const inherit of [false,true])for(const right of [false,true]){
      const w=D.WI[id],base=D.wiUlt(id,big),key=inherit?D.ascUltSk(base):base,S=D.SKILLS[key];
      const spec=Object.assign(D.arenaSpec(G.save,'h'),{cls:w.cls,ult:base,wiShow:id,wiShowA:big,name:w.n});
      let baseline;
      for(const mode of ['full','auto','lite','calm']){
        const check=(ok,what)=>{if(!ok)throw Error([key,right?'B':'A',mode,what].join(' '));};
        const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:right}),m=d.sim,u=right?d.B:d.A,t=right?d.A:d.B;
        v.setScene(m,{rows:D.ARENA.map,theme:'highland',seed:39,pois:[],decor:[]});
        v.W=cv.width=320;v.H=cv.height=212;v.k=v.spd=1;
        v.onScreen=()=>true;v.liveDuel=right;v.lowFx=mode==='auto';v.lite=mode==='lite';
        v.fxK=v.lite?.55:1;v.calmN=mode==='calm';v.time=0;
        t.hp=t.mhp=200000;u.hp=Math.ceil(u.mhp*.4);u.busy=0;
        u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        const gap=S.rng?Math.max(S.rng[0],Math.min(S.rng[1],2)):1,dir=right?-1:1;
        m.moveTo(t,u.x+dir*gap,u.y);
        v.cam={x:u.x*16-152,y:u.y*16-98};
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();
        const aim=S.tg==='enemy'?t:S.tg==='tile'?{x:t.x,y:t.y}:S.tg==='dir'?{x:u.x+dir,y:u.y}:null;
        if(inherit)u.skills=[key];
        const cost=D.skMpU(u,S);
        check(m.cast(u,key,aim,!inherit),'시전');
        if(inherit)check(S.asx===base&&cost>0&&u.mp===999-cost&&u.cd[key]>0,'계승 비용');
        const log=[];
        for(let i=0;i<=80;i++){
          if(i){m.t=i*.05;m.seqTick(.05);}
          const ev=m.drain();
          for(const e of ev)if(['skill','beat','hit','heal','shd','gauge','knock','dodge'].includes(e.t))
            log.push([i,e.t,e.id,e.v,e.by,e.last]);
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(v.gdt);
          if(!i)check(v.skLast[u.id]?.id===base,'첫 시전');
        }
        check(log.filter(e=>e[1]==='skill').length===1&&!Object.keys(v.skSeq).length,'마무리');
        if(S.eff.some(e=>e.t==='dmg'))check(log.some(e=>e[1]==='hit'&&e[2]===t.id&&e[3]>0&&e[4]===u.id),'상대 명중');
        if(mode==='full')baseline=JSON.stringify(log);
        else check(JSON.stringify(log)===baseline,'타격 기록');
        m.result='win';
        for(const o of [u,t])check(!D.ultMotion.worn(v,v.vu[o.id]),'종료');
        runs++;
      }
    }
    return {runs,save:before===JSON.stringify(G.save),errors:D.skfx.stat.err-errors};
  },latest.ids);
  L.assert(result.runs===32*latest.ids.length&&result.save&&!result.errors,'전당 양쪽과 계승, 표시 설정과 저장 '+JSON.stringify(result));
};
