// 네 발과 여덟 발의 실제 명중과 걸음, 평타, 교체 뒤의 모습까지 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'arc',hero:'quill'});await L.closeAll(p);
  const result=await p.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let trials=0;
    for(const big of [false,true])for(const reverse of [false,true])
      for(const mode of ['normal','inherit','lite','auto','calm','batch','cancel','cut','replace','same','strong','cleanse','expire','over','reset','death']){
        const base=D.wiUlt('quill',big),key=mode==='inherit'?D.ascUltSk(base):base;
        const check=(ok,msg)=>{if(!ok)throw Error([key,reverse,mode,msg].join(' '));};
        const s=D.skillSample('arc',D.WI.quill,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        if(reverse){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=reverse?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        if(mode==='strong')u.buffs.quick={p:60,t:8};
        m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
        const w=v.vu[u.id],c=v.skLast[u.id],a=c.reels,fx=v.skfx.find(o=>o.a===a);
        check(a.big===big&&!a.beats.length&&fx&&D.SKFX[base].motion&&!M.worn(v,w),'첫 장면');
        const hits=[];let received=false;
        for(let i=1;i<=50;i++){
          if((i===1&&mode==='cancel')||(i===7&&mode==='cut'))u.dead=true;
          const dt=i===1&&mode==='batch'?2.1:.05;
          m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
          const ev=m.drain();
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')hits.at(-1).push(e.id);
            if(e.t==='buff'&&e.s==='quick'&&e.id===u.id)received=true;
          }
          if(mode==='same'&&ev.some(e=>e.s==='quick')){
            u.buffs.quick={...u.buffs.quick};
            ev.push({t:'buff',s:'quick',id:u.id,p:u.buffs.quick.p});
          }
          v.handle(ev);v.skFrame(dt);
          check(!!M.worn(v,w)===(received&&!u.dead&&mode!=='same'),'부츠 시작 '+i);
          check(JSON.stringify(hits)===JSON.stringify(a.beats.map(b=>b.hits.map(h=>h.id))),'실제 박자 '+i);
          if(a.cut||a.end)break;
        }
        if(mode==='cut'||mode==='cancel')check(a.cut&&!a.end&&!M.worn(v,w),'중단');
        else {
          check(a.end&&hits.length===(big?8:4)&&hits.every(h=>h.length),'마지막 타격');
          check(received===(mode!=='strong'),'강한 가호 보존');
        }
        const r=M.worn(v,w);
        if(r){
          const gear=()=>{
            g.clearRect(0,0,v.W,v.H);
            for(const front of [false,true])M.dress(g,r,w,v,74,72,front,'','',0,1);
            check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
            const bytes=g.getImageData(0,0,v.W,v.H).data;
            let sum=0;for(let j=3;j<bytes.length;j+=4)sum+=(j+1)*bytes[j];
            return sum;
          };
          w.t=1;w.lunge=null;const idle=gear();
          w.t=.52;w.fx=2;w.fy=w.ty=4;w.tx=3;const walking=gear();
          w.t=1;w.lunge={dx:u.face,dy:0,t:.5};const firing=gear();
          check(idle&&walking&&firing&&new Set([idle,walking,firing]).size===(mode==='calm'?1:3),'평타와 걸음');
          u.veil=true;check(!M.worn(v,w),'숨기');u.veil=false;check(M.worn(v,w)===r,'복귀');
          if(mode==='over')m.result='win';
          else if(mode==='expire')u.buffs.quick.t=0;
          else if(mode==='death')u.dead=true;
          else if(mode==='reset')v.skReset();
          else if(mode==='cleanse')delete u.buffs.quick;
          else u.buffs.quick={...u.buffs.quick};
          check(!M.worn(v,w),'회수');
        }
        trials++;
      }
    return [trials,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='64,0,true','릴과 부츠, 해제와 교체, 양쪽과 저장 '+result);
  await require('./skill-replay')(p,shot,L,'quill',[6,10,14,20,22,26,34],(t,l)=>{
    if(t===34)L.assert(l[0].includes('4타씩')&&l[1].includes('8타씩')&&l.every(z=>z.includes('둔화')),'점사와 채널링');
  });
};
