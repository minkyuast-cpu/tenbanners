// 순식간에 닫히는 한 자루와 칠연타의 타격 시각, 갑옷에 남은 틈과 교체를 실제 전투 사건에 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    D.G.save=D.newSave('한울','inf');
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const mode of ['full','inherit','calm','lite','low','interrupt',
      'shield','batch','stronger','empty','off','hidden','death','replace','expiry','finish']){
      const base=D.wiUlt('gamora',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,msg].join(' '));};
      const sample=D.skillSample('inf',D.WI.gamora,key,true),m=sample.sim,u=m.byId[m.heroId],z=m.live('enemy')[0];
      if(mode==='shield')z.buffs.shd={p:1e6,t:3};
      if(mode==='stronger')z.buffs.def={p:-55,t:17};
      z.gauge=mode==='empty'?0:60;
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.spd=1;v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;v.vu={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=196;v.H=cv.height=160;v.k=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(sample.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.folding,w=v.vu[z.id],visible=mode!=='off';
      function show(){
        g.clearRect(0,0,v.W,v.H);
        for(const f of v.skfx)if(f.a===a)X.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'좌표');
        return g.getImageData(0,0,v.W,v.H).data.some((n,i)=>i%4===3&&n);
      }
      check(a.big===big&&show()===visible&&!a.tap&&!w.splinter,'첫 그림');
      let hits=0,n=0,loss=0;
      for(let j=1;j<=66;j++){
        if(mode==='interrupt'&&j===1)u.dead=true;
        const dt=mode==='batch'&&j===1?.7:.04;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
        n+=ev.filter(e=>e.t==='beat'||e.t==='ultPulse').length;
        for(const e of ev)if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
        v.handle(ev);v.skFrame(dt);
        check(a.count===n,'박자');
        if(ev.some(e=>e.t==='beat'))check(a.end&&!!a.end.hit===!!hits&&(a.end.loss||0)===loss,'막타');
        if(a.cut)check(!show()&&!w.splinter&&!v.ultDim,'중단');
      }
      check(!show()&&a.cut===(mode==='interrupt'),'잔상');
      if(!a.cut){
        check(n===(big?7:1)&&hits===(mode==='shield'?0:n),'명중');
        const active=z.buffs.def&&z.buffs.def.p===(big?-30:-25);
        check(!!M.worn(v,w,'splinter')===!!active,'어깨받이');
        if(mode==='death')z.dead=true;
        else if(mode==='replace')z.buffs.def={...z.buffs.def};
        else if(mode==='expiry')z.buffs.def.t=0;
        else if(mode==='finish')m.result='win';
        else if(mode==='hidden')z.veil=true;
        else v.skReset();
        check(!M.worn(v,w,'splinter'),'해제');
      }
      count++;
    }
    return [count,X.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='32,0,true','접은 칼의 타격과 약화, 종료, 저장 '+report);
};
