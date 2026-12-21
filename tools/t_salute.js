// 실제로 같은 순간에 적을 쓰러뜨린 뒤 시간을 멈추고 깃발과 글자 수를 본다.
'use strict';
module.exports=async function(page,shot,L) {
  await L.newGame(page,{cls:'inf',name:'가람'});
  await L.edit(page,function () {
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function(k) {s.seen[k]=1;});
    s.opt.hunt=false;
  });
  await page.evaluate(()=>{
    DS.ui.closeAll(); DS.startScenario(DS.scn(1)); DS.G.pause=true;
  });
  await L.sleep(900); await L.closeAll(page);
  const sample=await page.evaluate(()=>{
    const g=DS.G,v=g.view,s=g.sim,a=s.byId[g.sel];
    const foes=s.live('enemy').filter(e=>e.role!=='boss').slice(0,3);
    g.save.opt.cine='full'; v.lowFx=false; v.lite=false; v.ema=.01;
    v.still=v.frame; v.frame=function () {};
    const x=Math.floor(s.w/2),y=Math.floor(s.h/2);
    function move(u,tx,ty){s.moveTo(u,tx,ty); v.vu[u.id]=v.mkVu(u,true);}
    move(a,x,y); foes.forEach((e,i)=>move(e,x+i-1,y-1));
    v.still(0,[]); s.ev.length=0;
    foes.forEach(e=>s.kill(e,a));
    const evs=s.ev.splice(0); g.quiet=false;
    const state=()=>JSON.stringify([s.t,s.units.map(u=>[u.id,u.hp,u.dead,u.gauge]),s.ev]);
    const snap=state();
    v.handle(evs);
    v.time+=.18;
    const old=v.g.fillText;
    let n=0;
    v.g.fillText=function(word){if(word==='한 번에') n++; return old.apply(this,arguments);};
    v.still(0,[]); v.g.fillText=old;
    return {k:v.salute&&v.salute.n,n,same:state()===snap,foes:foes.length,loc:v.screenOf(a.x,a.y),w:v.W,h:v.H,top:v.inset.top,bottom:v.inset.bottom};
  });
  await shot('salute');
  L.assert(sample.k>=2 && sample.k===sample.foes && sample.n===1 && sample.same,JSON.stringify(sample));
  const checks=await page.evaluate(()=>{
    const g=DS.G,v=g.view,s=g.sim,a=s.byId[g.sel],rows=[];
    const dies=s.units.filter(u=>u.dead && u.side==='enemy').slice(0,2).map(e=>({t:'die',id:e.id,by:a.id}));
    function check(msg,test){rows.push([msg,!!test]);}
    const first=v.salute;
    const ctx=v.g, old=ctx.fillText, idx=(a.y+1)*s.w+a.x;
    let hidden=true;
    ctx.fillText=function(word){if(word==='한 번에') hidden=false; return old.apply(this,arguments);};
    const was=s.dz.enemy[idx];
    try {s.dz.enemy[idx]=1;v.drawText(ctx,0);} finally {ctx.fillText=old;s.dz.enemy[idx]=was;}
    check('예고',hidden);
    v.handle(dies); check('한 번',v.salute===first);
    v.time+=2.1; v.drawText(v.g,0); check('끝',!v.salute);
    v.handle([dies[0]]); check('하나',!v.salute);
    v.handle([dies[0],dies[0]]); check('같은 적',!v.salute);
    v.handle([dies[0],{...dies[1],flee:true}]); check('도망',!v.salute);
    const b=s.byId[dies[1].id],t=b.deadT;
    b.deadT=t+.04; v.handle(dies); b.deadT=t; check('다른 순간',!v.salute);
    for (const key of ['lite','lowFx','calmN']) {
      v[key]=true; v.handle(dies); check(key,!v.salute); v[key]=false;
    }
    g.save.opt.cine='off'; v.handle(dies); check('끔',!v.salute);
    g.quiet=true; v.frame=v.still; delete v.still;
    return rows;
  });
  L.assert(checks.every(r=>r[1]),JSON.stringify(checks));
};
