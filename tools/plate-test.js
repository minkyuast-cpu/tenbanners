// 방어 변화가 남는 동안 옷이 움직이는지, 같은 효과로 바뀌어도 이전 그림은 내려가는지 확인한다.
'use strict';
module.exports=async function(page,L,id,cls){
  const result=await page.evaluate(({id,cls})=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    D.G.save=D.newSave('한울',cls);
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true});
    const gift=id==='hippocrates',slot=gift?'plate':'splinter';
    const modes=['full','inherit','arena','live','lite','auto','calm','batch','off','replace','dispel','expire',
      'veil','over','reset','dead','cancel','late','recast','shield'];
    let n=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const base=D.wiUlt(id,big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const sample=D.skillSample(cls,D.WI[id],key,true);
      let m=sample.sim,u=m.byId[m.heroId],f=m.live('enemy')[0];
      if(mode==='arena'||mode==='live'){
        const duel=D.arenaDuel(u,u,{seed:51,hall:true,hpk:6,live:mode==='live'});
        m=duel.sim;u=right?duel.B:duel.A;f=right?duel.A:duel.B;
        m.moveTo(u,right?7:5,4);m.moveTo(f,6,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      f.hp=f.mhp=100000;u.hp=1;u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      u.cd={};u.mp=u.mmp=999;
      if(gift)u.st.burn={p:2,t:5};
      if(mode==='shield')for(const o of m.live(f.side))o.buffs.shd={p:1e6,t:9};
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:42,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=224;v.H=cv.height=192;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const target=gift?u:f,w=v.vu[target.id],wear=()=>M.worn(v,w,slot),actor=v.vu[u.id];
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;let count=0;
        for(let j=3;j<px.length;j+=4)count+=(j%8179)*(px[j]+px[j-2]);
        return count;
      }
      m.drain();v.skClock();check(m.cast(u,key,null,true),'첫 시전');
      let a,fx,hits=0,heals=0,buffs=0,beats=0;
      const art=()=>paint(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v,p.x*16+8,p.y*16+8)));
      const cancel=mode==='cancel'||mode==='late';
      for(let i=0;i<=44;i++){
        if(i===(mode==='cancel'?1:8)&&cancel)u.dead=true;
        const dt=mode==='batch'&&i===1?1.78:.05;
        if(i){m.t+=dt;m.seqTick(dt);}
        const ev=m.drain();
        for(const h of ev){
          if(h.t==='beat'||h.t==='ultPulse')beats++;
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits++;
          if(h.t==='heal'&&h.v>0&&!h.drain)heals++;
          if(h.t==='buff'&&h.id===target.id&&h.s==='def')buffs++;
        }
        if(mode==='recast'&&ev.some(h=>h.t==='buff'&&h.id===target.id&&h.s==='def')){
          target.buffs.def={...target.buffs.def};
          ev.push({t:'buff',id:target.id,s:'def',p:target.buffs.def.p});
        }
        v.time=m.t;v.skClock();v.handle(ev);if(i)v.skFrame(dt);
        if(!i){
          const c=v.skLast[u.id];a=c.motionState;fx=v.skfx.filter(p=>p.a===a);
          check(c.id===base&&a.big===big&&D.SKFX[base].motion,'기술과 동작');
          check(fx.length===(mode==='off'?0:gift?1:2),'첫 그림');
          if(gift)check(!u.st.burn&&a.beats[0].clean.includes(u.id),'첫 박자 정화');
        }
        const taps=gift?a.beats:a.taps;
        check(taps.length===beats,'한 프레임에 들어온 박자');
        check(gift?taps.reduce((s,b)=>s+b.heal.length,0)===heals:taps.reduce((s,b)=>s+b.hits.length,0)===hits,'실제 적용');
        if(i===3&&!cancel&&mode!=='off'&&mode!=='batch'){
          check(art(),'준비');u.veil=true;check(!art(),'은신');u.veil=false;
        }
        if(!buffs)check(!wear(),'방어가 바뀌기 전');
      }
      if(cancel){
        u.dead=false;check(a.cut&&!a.end&&!art()&&!v.ultDim&&!actor.skp&&!v.scenes.length,'중단');
      }else{
        check(a.end&&beats===(gift?(big?4:2):(big?12:8)),'완료');
        if(!gift&&mode==='shield')check(!hits,'보호막');
        if(gift&&big)check(a.party.length>0||mode==='recast','방어를 받은 동료');
        const active=(!gift||big)&&mode!=='recast';
        check(!!wear()===active&&!M.worn(v,v.vu[(gift?f:u).id],slot),'남은 방어 변화');
        if(active){
          check(target.buffs.def.p===(gift?20:big?-30:-25),'방어 수치');
          const draw=k=>paint(()=>M.dress(g,wear(),w,v,80,80,true,'','',k,2));
          w.t=.44;w.hit=w.lunge=null;const initial=draw(0);
          check(initial&&((initial===draw(1))===v.calmN),'걸음');
          w.lunge={t:.45};check((initial===draw(0))===v.calmN,'평타');w.lunge=null;
          w.hit={t:.45};check((initial===draw(0))===v.calmN,'피격');w.hit=null;
          target.veil=true;check(!wear(),'은신');target.veil=false;check(wear(),'다시 보임');
          if(mode==='expire')target.buffs.def.t=0;
          else if(mode==='reset')v.skReset();
          else if(mode==='veil'){target.veil=true;target.buffs.def.t=0;check(!wear(),'은신 중 만료');target.veil=false;}
          else if(mode==='dead')target.dead=true;
          else if(mode==='over')m.result='win';
          else if(mode==='dispel')delete target.buffs.def;
          else target.buffs.def={...target.buffs.def};
          check(!wear(),'끝난 효과');
        }
      }
      n++;
    }
    return [n,X.stat.err,save===JSON.stringify(D.G.save)];
  },{id,cls});
  L.assert(result.join()==='80,0,true',id+' 방어와 움직임, 저장 '+result);
};
