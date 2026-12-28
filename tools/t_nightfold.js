// 아군의 보호막이 막아 낸 경우와 시전자의 되치기가 실제로 나간 경우를 구별한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'saturn'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let total=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','batch','cancel','absorb','far','stronger','clear','swap','lost','over']){
        const id=D.wiUlt('saturn',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('pike',D.WI.saturn,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy'),friends=m.live('ally');
        if(mode==='absorb')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='far')m.moveTo(friends[1],1,1);
        if(mode==='stronger')u.buffs.ctr={p:110,t:25};
        if(right)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';});
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].nightfold,w=v.vu[u.id];
        check(a.big===big&&a.wind===(big?1.14:.55)&&!M.worn(v,w)&&!w.vow,'시전 직후');
        const dt=mode==='batch'?.24:.05;
        let beats=0;
        for(let i=1;i*dt<2.9;i++){
          if(i===3&&mode==='cancel')u.dead=true;
          m.t=i*dt;m.seqTick(dt);
          if(mode==='batch'&&u.buffs.shd&&!beats)m.hurt(u,u.buffs.shd.p*.3,foes[0],{type:'phys'});
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(events.some(e=>e.qid===q&&e.t==='beat')){
            beats++;check(a.end===v.gclk&&m.t>=a.wind&&m.t<a.wind+dt,'판정 시각');
            check(a.hits.length===(mode==='absorb'?0:5),'유리 조각');
            check(friends.filter(o=>M.worn(v,v.vu[o.id],'vow')).length===(mode==='far'?2:3),'받은 동료');
            check(w.vow.shd.t===(big?14:12)&&w.vow.full===u.buffs.shd.mx,'보호막');
            if(mode==='batch')check(w.vow.shd.p<w.vow.full&&w.vow.block===v.gclk,'한 프레임 안에 막음');
            check(!!M.worn(v,w)===(mode!=='stronger'),'되치기 교체');
          }
          if(!beats||v.gclk-a.end<.39){
            g.clearRect(0,0,v.W,v.H);
            for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
            check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
            check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===!a.cut,'벽과 낫 '+m.t);
          }
        }
        check(beats===(a.cut?0:1)&&a.cut===(mode==='cancel'),'중단과 타격');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        if(a.cut)check(!v.ultDim&&!w.cast&&!w.attire&&!w.vow,'중단 뒤 자세');
        else if(mode!=='stronger'){
          function gear(slot){
            const r=M.worn(v,w,slot);check(r&&r.a===a,'남은 '+slot);
            g.clearRect(0,0,v.W,v.H);
            for(const front of [false,true])M.dress(g,r,w,v,88,80,front,null,'',0,2);
            check(g.globalAlpha===1&&g.getTransform().isIdentity&&g.getImageData(0,0,v.W,v.H).data.some(x=>x),'장비');
            return cv.toDataURL();
          }
          const shield=gear('vow'),r=gear('attire');
          u.veil=true;check(!M.worn(v,w)&&!M.worn(v,w,'vow'),'은신');u.veil=false;
          const enemy=foes.find(o=>Math.abs(o.x-u.x)+Math.abs(o.y-u.y)===1);
          m.hurt(u,u.buffs.shd.p*.72,enemy,{type:'phys'});v.handle(m.drain());
          check(w.vow.block===v.gclk&&gear('vow')!==shield&&!w.attire.riposte,'보호막만 소모');
          if(mode==='full'||mode==='calm'||mode==='inherit'){
            m.hurt(u,u.buffs.shd.p+1,enemy,{type:'phys'});v.handle(m.drain());
            check(!M.worn(v,w,'vow')&&w.attire.riposte.at===v.gclk&&(gear('attire')===r)===v.calmN,'막이 깨진 뒤 되치기');
          }
          if(mode==='full'){
            // 되치기를 절반만 거둔 때의 낫은 양쪽 모두 어깨 위에 있어야 한다.
            w.attire.riposte={at:v.gclk-.17,dx:-u.face,dy:0};
            let angle;const rotate=g.rotate;
            g.rotate=function(t){if(angle==null)angle=t;rotate.call(this,t);};
            gear('attire');g.rotate=rotate;
            check(angle< -Math.PI/2&&angle> -Math.PI,'등 뒤 되치기');
          }
          if(mode==='swap'){u.buffs.ctr={...u.buffs.ctr};u.buffs.shd={...u.buffs.shd};}
          else if(mode==='lost')u.dead=true;
          else if(mode==='over')m.result='win';
          else if(mode==='clear'){delete u.buffs.ctr;delete u.buffs.shd;}
          else{u.buffs.ctr.t=0;if(u.buffs.shd)u.buffs.shd.t=0;}
          check(!M.worn(v,w)&&!M.worn(v,w,'vow'),'두 효과 거두기');
        }
        total++;
      }
    return [total,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='56,0,true','유리벽, 보호막과 되치기 '+result);
  await require('./skill-replay')(page,shot,L,'saturn',[6,8,10,12,14,16,19,23,28],(mark,labels)=>{
    if(mark===19)L.assert(labels.every(x=>x.includes('5명 명중')&&x.includes('3명 보호막')),'주변 공격과 아군 보호막');
  });
};
