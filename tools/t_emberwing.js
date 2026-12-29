// 한 사람에게 떨어지는 세 번과 일곱 번. 연쇄와 게이지는 실제 사건이 있어야만 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','mag');
    const save=JSON.stringify(D.G.save),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const flip of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','batch','alone','lost','interrupt','walk','shift','omit']){
        const id=D.wiUlt('jeangrey',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,mode,flip,msg].join(' '));};
        const s=D.skillSample('mag',D.WI.jeangrey,key,true),m=s.sim,u=m.byId[m.heroId],enemies=m.live('enemy'),target=enemies[0];
        if(mode==='alone')enemies.slice(1).forEach(o=>{m.unplace(o);o.dead=true;});
        if(flip)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:34,pois:[],decor:[]});
        v.sim=m;v.skReset();v.vu={};v.tele={};v.time=0;v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=204;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.calmN=mode==='calm';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.6:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.ember,p=v.skfx.find(r=>r.a===a);
        check(p&&a.target===target.id&&!a.taps.length&&D.SKFX[id].motion,'예고');
        function print(){
          g.clearRect(0,0,v.W,v.H);D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'좌표계');
          const data=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%211);
          return sum;
        }
        const start=print();check(start,'첫 그림');
        u.veil=true;check(!print(),'은신');u.veil=false;
        let strikes=0,drain=0;
        const chain=[];
        for(let i=1;i<=86;i++){
          if(i===9){
            if(mode==='lost')target.dead=true;
            if(mode==='interrupt')u.dead=true;
            if(mode==='walk')m.moveTo(u,1,3);
            if(mode==='shift'){m.moveTo(target,9,1);Object.assign(v.vu[target.id],{x:9,y:1});}
          }
          const dt=mode==='batch'&&i===1?2.5:.05;m.t+=dt;m.seqTick(dt);
          const ev=m.drain().filter(e=>mode!=='omit'||!['gauge','chain'].includes(e.t));
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))strikes++;
            if(e.t==='chain'&&e.id===u.id)chain.push([e.a,e.b]);
            if(e.t==='gauge'&&e.by===u.id&&e.v<0)drain-=e.v;
          }
          check(strikes===a.taps.length,'판정 시각');
          check(JSON.stringify(chain)===JSON.stringify(a.links.map(h=>[h.from.id,h.to.id])),'연쇄 경로');
          if(!a.end)check(!a.links.length,'마지막 타 전');
          if(i===7&&mode!=='batch')check((start===print())===v.calmN,'동작 줄이기');
          if(a.cut)check(!print()&&!v.ultDim&&!v.scenes.length&&!a.end&&!v.vu[u.id].cast&&!v.vu[u.id].skp,'중단과 해제');
          if(ev.some(e=>e.qid===c.qid&&e.last)){
            check(a.end.at===v.gclk&&a.end.drain===drain,'마지막 타와 게이지');
            check(!!print()===!v.calmN,'결정타');
            if(mode==='shift')check(a.x===152&&a.y===25,'이동한 표적');
          }
        }
        const cut=['lost','interrupt'].includes(mode)||!big&&mode==='walk';
        check(a.cut===cut&&strikes===(cut?0:big?7:3),'타수 '+strikes);
        check(chain.length===(big&&!cut&&!['shift','alone','omit'].includes(mode)?2:0),'옮겨 간 불길 '+chain.length);
        if(!cut&&mode!=='omit')check(drain===(big?50:40),'게이지 '+drain);
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.includes(p)&&!print(),'끝동작');
        count++;
      }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='48,0,0,true','손과 불새, 연쇄와 중단, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'jeangrey',[4,8,12,14,17,18,22,23,27,29,32]);
};
