// 한꺼번에 꽂는 다섯 타와 박자마다 옮겨 꽂는 여섯 타를 실제 피해·칼끝과 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    D.G.save=D.newSave('한울','pike');
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','batch','switch','switch2','last','shield','partial','reflect','vertical',
      'moving','calm','low','lite','off','hidden','gone','abort','early','other'];
    let count=0;
    for(const big of [false,true])for(const face of [1,-1])for(const mode of modes){
      const base=D.wiUlt('polnareff',big),key=mode==='inherit'||mode==='switch2'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,face,mode,msg].join(' '));};
      const s=D.skillSample('pike',D.WI.polnareff,key,true),m=s.sim,u=m.byId[m.heroId];
      const foes=m.live('enemy'),foe=foes[0];
      if(face===-1){
        m.units.forEach(w=>m.unplace(w));
        m.units.forEach(w=>{w.x=m.w-1-w.x;w.side=w.side==='ally'?'enemy':'ally';m.place(w);});
      }
      if(['switch','switch2','last'].includes(mode))foe.hp=1;
      if(mode==='switch'||mode==='switch2')m.moveTo(foes[1],u.x,u.y-1);
      if(mode==='switch2'){foes[1].hp=1;m.moveTo(foes[2],u.x,u.y+1);}
      if(mode==='vertical')m.moveTo(foe,u.x,u.y+2);
      if(mode==='shield'||mode==='partial')foe.buffs.shd={p:mode==='partial'?100:1e6,t:5};
      if(mode==='reflect')foe.fx={reflect:.15};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=196;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      const sounds=[];v.sfx=k=>sounds.push(k);
      m.units.forEach(w=>v.vu[w.id]=v.mkVu(w,true));
      u.face=face;m.drain();v.skClock();check(s.cast(),'시전');
      const w=v.vu[u.id],z=v.vu[foe.id],hits=[],stabs=[],seen=[];
      let c,a,fx,cut=false;
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1993+1);
        return sum;
      }
      const render=()=>pixels(()=>fx.filter(p=>v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      let first;
      for(let i=0;i<40;i++){
        if(i){
          if(big&&(mode==='early'&&i===1||mode==='abort'&&i===4))u.dead=true;
          if(big&&mode==='moving'&&i===4){m.moveTo(foe,foe.x,foe.y-2);z.ty=z.y=foe.y;}
          const dt=mode==='batch'&&i===1?.4:.05;
          m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        }
        const ev=m.drain();
        for(const h of ev){
          if(h.t==='hit'&&h.by===u.id)hits.push([h.id,h.v]);
          if(h.t==='wiStab'&&h.id===u.id)stabs.push(h.tid);
          if(h.t==='ultPulse'||h.t==='beat'){
            const at=.32*(seen.length+1)/6;
            check(h.ids.length===1&&Math.abs((h.at||.32)-at)<1e-6,'박자');
            if(mode!=='batch')check(m.t>=at-1e-6&&m.t<at+.05001,'시각');
            seen.push([h.ids[0],v.vu[h.ids[0]].y*16+6,v.gclk]);
          }
          if(h.t==='seqEnd')cut=h.cancel;
        }
        if(mode==='other'&&ev.some(h=>h.t==='hit'))ev.push({t:'atk',id:u.id,tx:0,ty:0,kind:'sword'},
          {t:'hit',id:foe.id,by:u.id,type:'phys',v:54});
        const copy=JSON.stringify(ev);
        v.handle(ev);v.skFrame(v.gdt);
        check(copy===JSON.stringify(ev),'사건 원본');
        if(i===0){
          c=v.skLast[u.id];a=c.foil;fx=v.skfx.filter(p=>p.a===a);
          check(a.big===big&&c.motionState===a&&D.SKFX[base].motion&&fx.length===(mode==='off'?0:2),'은칼');
          first=render();check(!!first===(mode!=='off'),'첫 그림');
        }
        if(i===1&&first&&!a.cut&&mode!=='batch')check((first===render())===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.cut===cut,'중단 여부');
        check(JSON.stringify(hits)===JSON.stringify(a.taps.filter(b=>b.hit).map(b=>[b.id,b.hit])),'피해 '+JSON.stringify(a.taps));
        check(a.taps.slice(1).map(b=>b.id).join()===stabs.join(),'추격');
        if(big)check(JSON.stringify(seen)===JSON.stringify(a.taps.map(b=>[b.id,b.y,b.at])),'칼끝과 시간');
        if(cut)check(!a.end&&!render()&&!v.scenes.length&&!v.ultDim&&!w.cast&&!w.skp,'중단');
        if(!a.end)continue;
        if(mode==='hidden'||mode==='gone'){
          if(mode==='hidden')foe.veil=true;else z.gone=true;
          check(!render(),'사라진 대상');
        }
        if(mode==='full'){
          check(a.tip===a.end&&a.end.hit>0&&render()&&sounds.includes('swoosh'),'마무리');
          u.veil=true;check(!render(),'쓰는 이 숨김');u.veil=false;
          if(big){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v)),light=finish(.34);
            check(light&&light!==finish(.68),'여섯 조각');
            foe.veil=true;check(!finish(.34),'숨은 적');foe.veil=false;
          }
        }
      }
      check(cut===(big&&['last','early','abort'].includes(mode)),'중단');
      check(a.taps.length===(mode==='last'?1:big?mode==='early'?0:mode==='abort'?2:6:5),'타수');
      if(mode==='switch'||mode==='switch2')check(stabs[0]===foes[1].id,'둘째 적');
      if(mode==='switch2')check(stabs[1]===foes[2].id,'셋째 적');
      if(mode==='shield')check(a.taps.every(b=>!b.hit),'보호막');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!render(),'끝');
      check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx,'예산');
      count++;
    }
    return [count,X.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','은장갑과 칼끝, 추격과 중단, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'polnareff',[5,6,7,8,10,13,16],(t,labels)=>{
    if(t===10)L.assert(labels[0]==='5연타'&&labels[1]==='6연타','은칼의 타수');
  });
};
