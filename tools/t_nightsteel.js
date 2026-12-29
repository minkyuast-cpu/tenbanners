// 첫 칼, 사이 타격, 깨지는 하늘, 적에게만 남는 어깨판을 각각 실제 사건과 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    D.G.save=D.newSave('한울','inf');
    const save=JSON.stringify(D.G.save),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','lite','low','calm','off','batch','boss','shield','strong','recast',
      'replace','over','dead','dispel','expire','reset','kill','cancel','interrupt'];
    let n=0;
    const pixels=fn=>{
      g.clearRect(0,0,v.W,v.H);fn();
      if(g.globalAlpha!==1||!g.getTransform().isIdentity)throw Error('그림 복구');
      const pix=g.getImageData(0,0,v.W,v.H).data;
      let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1973+1);
      return sum;
    };
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('junghyuk',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('inf',D.WI.junghyuk,key,true);
      let m=s.sim,u=m.byId[m.heroId],foe=m.live('enemy')[0];
      if(mode==='arena'){
        const d=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=d.sim;u=right?d.B:d.A;foe=right?d.A:d.B;
        m.moveTo(u,right?7:5,4);m.moveTo(foe,6,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      if(mode==='boss')foe.role='boss';
      if(mode==='shield')foe.buffs.shd={p:1e6,t:3};
      if(mode==='strong')foe.buffs.def={p:-69,t:40};
      if(mode==='kill')foe.hp=1;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      check(m.cast(u,key,foe,true),'시전');
      const w=v.vu[u.id],z=v.vu[foe.id],wear=()=>M.worn(v,z,'splinter');
      let a,fx,hits=0;
      const render=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v,p.x*16+8,p.y*16+8)));
      const cancel=mode==='cancel'||mode==='interrupt';
      for(let i=0;i<=52;i++){
        const dt=mode==='batch'&&i===1?.91:.05;
        if(i===(mode==='cancel'?4:14)&&cancel)u.dead=true;
        if(i){m.t+=dt;m.seqTick(dt);}
        const ev=m.drain();
        if(ev.some(e=>e.t==='beat'&&e.last)&&mode==='recast'){
          foe.buffs.def={p:big?-30:-25,t:9};
          ev.push({t:'buff',s:'def',id:foe.id,p:foe.buffs.def.p});
        }
        v.time=m.t;v.skClock();v.handle(ev);if(i)v.skFrame(dt);
        if(!i){
          a=v.skLast[u.id].steel;
          check(v.skfx.some(p=>p.k==='junghyuk_sky'&&p.a===a)===(mode!=='off'),'밤하늘');
        }
        if(i===1){
          fx=v.skfx.filter(p=>p.a===a);
          if(big&&mode==='full')check(v.skfx.findIndex(p=>p.k==='stellar')>=0&&v.skfx.findIndex(p=>p.k==='stellar')<v.skfx.indexOf(fx[1]),'별비 앞에 검날');
          check(a.big===big&&D.SKFX[id].motion&&fx.length===(mode==='off'?0:big?5:2),'칼과 하늘');
        }
        if(i===4&&!cancel&&mode!=='off'&&mode!=='batch'){
          check(render(),'첫 칼');u.veil=true;check(!render(),'은신');u.veil=false;
        }
        hits+=ev.filter(e=>e.t==='hit'&&e.id===foe.id&&e.by===u.id&&e.v>0).length;
        check(hits===a.strikes,'사이 타격 '+hits+' '+a.strikes);
        if(!a.end)check(!wear(),'아직 깨지지 않은 어깨판');
      }
      if(cancel){
        u.dead=false;check(a.cut&&!render()&&!wear()&&!v.ultDim&&!w.skp,'중단');
      }else if(['recast','kill'].includes(mode)){
        check(!wear(),'다른 약화나 사망');
      }else{
        check(wear()&&!M.worn(v,w,'splinter'),'방어가 낮아진 상대');
        if(mode==='strong'||mode==='boss')check(foe.buffs.def.p===(mode==='boss'?Math.round((big?-30:-25)/2):(big?-30:-25))&&foe.buffs.def.t===(big?10:8),'약화 교체와 보스 보정');
        if(mode==='full')check(a.shattered&&hits===(big?13:2),'마지막 타격');
        const paint=step=>pixels(()=>M.dress(g,wear(),z,v,70,60,true,'','',step,2));
        z.t=.45;const still=paint(0);check(still&&((still===paint(1))===v.calmN),'걸음');
        z.lunge={t:.5};check((still===paint(0))===v.calmN,'평타');z.lunge=null;
        z.hit={t:.5};check((still===paint(0))===v.calmN,'피격');z.hit=null;
        foe.veil=true;check(!wear(),'숨은 적');foe.veil=false;check(wear(),'다시 보이는 적');
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=245;j++){
            m.tick(.05);m.drain();
            check(!!wear()===!!foe.buffs.def,'약화가 풀리는 순간 '+j);
          }
        }else if(mode==='dead')foe.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='over')m.result='win';
        else if(mode==='dispel')delete foe.buffs.def;
        else foe.buffs.def={...foe.buffs.def};
        check(!wear(),'해제');
      }
      n++;
    }
    return [n,X.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='84,0,true','검날과 깨지는 하늘, 어깨판과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'junghyuk',[3,6,9,12,16,19,22,25],(mark,labels)=>{
    if(mark===25)L.assert(labels[0].includes('2연타')&&labels[1].includes('13연타'),'두 번과 열세 번');
  });
};
