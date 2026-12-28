// 실제 공격 사건과 칼끝을 대조하고, 약해진 갑옷 조각이 피격에 벌어졌다가 해제되면 걷히는지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cav',hero:'drogo'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','still','batch','cancel','cut','move','replace','dispel','expiry','exit','death']){
        const base=D.wiUlt('drogo',big),key=mode==='inherit'?D.ascUltSk(base):base;
        const check=(b,m)=>{if(!b)throw Error([key,right,mode,m].join(' '));};
        const s=D.skillSample('cav',D.WI.drogo,key,true),m=s.sim,v=new D.View(cv),u=m.byId[m.heroId];
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
        check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.dune,parts=v.skfx.filter(o=>o.a===a),victim=v.vu[M.castTarget(c)];
        const scar=()=>M.worn(v,victim,'splinter');
        check(parts.length===2&&victim&&!a.cuts.length&&!scar(),'준비');
        let hits=0;
        for(let i=1;i<=39;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===5)u.dead=true;
          if(mode==='move'&&i===1)victim.x+=.5;
          m.t=i*.05;m.seqTick(.05);
          if(mode==='batch'&&i<21)continue;
          const events=m.drain();
          hits+=events.filter(o=>o.t==='hit'&&o.by===u.id&&o.v>0).length;
          v.skClock();v.handle(events);v.skFrame(v.gdt);
          check(hits===a.cuts.length,'실제 타격 수 '+hits+' / '+a.cuts.length);
          if(!a.end)check(!scar(),'마지막 일격 전');
          if(events.length){
            for(const p of parts){
              g.clearRect(0,0,176,144);
              D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
              check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 상태');
              if(a.cut)check(!g.getImageData(0,0,176,144).data.some(x=>x),'중단');
            }
          }
        }
        const cut=mode==='cancel'||big&&mode==='cut';
        // 한꺼번에 받은 첫 1.05초는 화면 시계에서 .25초만 흘렀다.
        // 게임 시계상 칼이 먼저 사라져야 하며 화면 시계가 따라오면 목록도 비어야 한다.
        if(mode==='batch'){
          for(const p of parts){
            g.clearRect(0,0,176,144);
            D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
            check(!g.getImageData(0,0,176,144).data.some(x=>x),'묶음 재생 뒤 그림 정리');
          }
          for(let j=0;j<16;j++){m.t+=.05;v.skClock();v.skFrame(v.gdt);}
        }
        check(a.cut===cut&&!v.skSeq[c.qid]&&!v.skfx.some(o=>o.a===a),'잔상 정리');
        if(!cut){
          check(hits===(big?6:1)&&a.end.x===victim.x*16+8,'칼끝');
          const foe=victim.u,sign=foe.buffs.def;
          check(scar()&&sign.p===(big?-40:-30)&&!M.worn(v,victim),'방어만 약해진 상대');
          const paint=t=>{
            g.clearRect(0,0,176,144);victim.hit={t};
            M.dress(g,scar(),victim,v,88,72,true,'','',0,1);
            return cv.toDataURL();
          };
          check((paint(0)===paint(.5))===v.calmN,'피격 반응');
          if(mode==='replace')sign.p=-50;
          else if(mode==='dispel')delete foe.buffs.def;
          else if(mode==='expiry')sign.t=0;
          else if(mode==='death')foe.dead=true;
          else if(mode==='exit')m.result='win';
          else foe.buffs.def={...sign};
          check(!scar(),'약화 해제');
        }
        n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='56,0,true','한 칼과 여섯 칼, 갑옷, 양쪽과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'drogo',[5,7,10,14,16,22,31],(t,labels)=>{
    if(t===22)L.assert(labels.every(x=>x.includes('방어 약화'))&&labels[1].includes('6연타'),'여섯 칼과 방어 약화');
  });
};
