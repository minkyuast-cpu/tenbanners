// 들판과 전당의 양쪽 자리에서 기본기와 각성기를 실제로 쓴다. 시험 안에서만 상대와 거리를 고정한다.
'use strict';
module.exports=async (page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'gambit'});await L.closeAll(page);
  const roster=require('../docs/ultimate-progress.json').filter(x=>x.version==='8.7.25'||x.version==='8.7.27');
  const result=await page.evaluate(roster=>{
    const D=DS,G=D.G,cv=document.createElement('canvas'),duelView=new D.View(cv);
    G.quiet=true;G.save.opt.cine='full';G.save.opt.speed=1;
    let fields=0,duels=0;
    const counts=[];
    for(const {id,cls} of roster)for(const big of [false,true]){
      const key=D.wiUlt(id,big),S=D.SKILLS[key],w=D.WI[id];
      const spec=D.arenaSpec(G.save,'h');
      Object.assign(spec,{cls,ult:key,wiShow:id,wiShowA:big,name:w.n});
      for(const lane of ['field','A','B']){
        const field=lane==='field',right=lane==='B';
        let m,u,v,target;
        if(field){
          D.enterZone('windy');G.pause=true;
          m=G.sim;v=G.view;u=m.units.find(o=>o.hero);target=m.live('enemy')[0];
          Object.assign(u,{cls,ult:key,wiShow:id,wiShowA:big,name:w.n});
          m.rand=D.rng(483);m.hunt=false;m.combat=true;v.trans=null;v.resize();
        }else{
          const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:right});
          m=d.sim;u=d[lane];target=d[right?'A':'B'];v=duelView;
          v.setScene(m,{rows:D.ARENA.map,theme:'highland',seed:39,pois:[],decor:[]});
          v.W=cv.width=256;v.H=cv.height=192;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.liveDuel=right;
        }
        const check=(ok,why)=>{if(!ok)throw Error([key,lane,why].join(' '));};
        target.hp=target.mhp=200000;u.hp=Math.ceil(u.mhp*.4);u.busy=0;
        u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        const gap=S.rng?Math.max(S.rng[0],Math.min(S.rng[1],2)):1;
        m.moveTo(target,u.x+(right?-gap:gap),u.y);
        v.sfx=()=>{};v.lowFx=false;v.ema=.016;v.time=0;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();
        const aim=S.tg==='enemy'?target:S.tg==='tile'?{x:target.x,y:target.y}:S.tg==='dir'?{x:u.x+(right?-1:1),y:u.y}:null;
        check(m.cast(u,key,aim,true),'시전');
        let seen=0,hits=0;
        for(let i=0;i<=38;i++){
          if(i){m.t=i*.1;m.seqTick(.1);}
          const ev=m.drain();
          hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
          if(field&&(!i||ev.length||i%4===0))v.frame(.016,ev);
          else {v.time=m.t;v.skClock();v.handle(ev);v.skFrame(v.gdt);}
          if(!i){
            const c=v.skLast[u.id];
            check(c&&c.e.sk===key,'첫 시전');
            check(c.motionState&&D.SKFX[key].motion&&v.skfx.some(f=>f.a===c.motionState),'전용 그림');
          }
          if(ev.some(e=>e.t==='skill'&&e.sk===key))seen++;
        }
        check(seen===1&&!Object.keys(v.skSeq).length,'마무리');
        if(S.eff.some(e=>e.t==='dmg'))check(hits>0,'명중');
        counts.push(hits);
        if(field)fields++;else duels++;
      }
    }
    return {fields,duels,errors:D.skfx.stat.err,counts};
  },roster);
  console.log('hits',result.counts.join(','));
  L.assert(result.fields===32&&result.duels===64&&!result.errors,'들판 32회와 전당 양쪽 64회');
};
