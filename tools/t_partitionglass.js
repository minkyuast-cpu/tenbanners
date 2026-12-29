// 가장자리에서 막이 잘려도 중심은 고른 칸에 남는다. 전당에서는 양쪽의 손과 발을 따로 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),v=new D.View(cv);
    const save=D.newSave('물결','mag'),before=JSON.stringify(save);
    let n=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of ['edge','empty','duel','live']){
      const id=D.wiUlt('law',big),inherit=mode==='live',key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'law',wiShowA:big});
      const d=D.arenaDuel(spec,spec,{seed:87,hall:true,hpk:6,live:inherit}),m=d.sim,u=side<0?d.B:d.A,f=side<0?d.A:d.B;
      u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;f.gauge=100;
      if(inherit)u.skills=[key];
      const x=mode==='edge'?(side>0?0:m.w-1):u.x+side*3,y=u.y;
      if(mode==='edge')m.moveTo(u,x+side*3,y);
      if(mode!=='empty')m.moveTo(f,x,y);
      else m.moveTo(f,u.x,u.y-3);
      if(!v.map)v.setScene(m,{rows:D.ARENA.map,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      v.W=cv.width=256;v.H=cv.height=192;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>true;v.sfx=()=>{};v.liveDuel=inherit;
      v.lite=v.lowFx=mode==='empty';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(m.cast(u,key,{x,y},!inherit),'시전');
      v.handle(m.drain());
      const c=v.skLast[u.id],a=c.glass,w=v.vu[f.id];
      check(c.id===id&&a.x===16*x+8&&a.y===16*y+8&&a.s===(mode==='edge'?-side:side),'지점과 방향');
      for(let i=0;i<42;i++){
        v.time=m.t+=.05;m.seqTick(.05);v.skClock();v.handle(m.drain());v.skFrame(.05);
        if(i===7)check(!a.end&&!w.seam&&!w.snare,'겨누는 동안');
        if(i===12)check(!!a.end&&a.taps.length===1,'한 번만 판정');
        v.skDraw(v.g,0);v.skDraw(v.g,1);
      }
      const hit=mode!=='empty';
      check(a.end.hits.includes(f.id)===hit&&!!M.worn(v,w,'snare')===hit&&!!M.worn(v,w,'seam')===(hit&&big),'실제 상대만');
      check(!v.scenes.length&&!v.skfx.some(p=>p.a===a),'막 걷힘');
      n++;
    }
    return [n,D.skfx.stat.err,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='16,0,true','전당 양방향, 계승, 빈터와 가장자리 '+report);
  await require('./marked-fall')(page,shot,L,'law','glass',1,[5,7,9,11,13,16,19,24]);
};
