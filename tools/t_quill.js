// 펜 두 자루와 타는 원고지. 각 타격과 마지막 약화, 게이지와 순간 이동을 같은 사건에서 읽는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'sooyoung'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','still','batch','cancel','cut','move','replace','dispel','expiry','exit','death','spent','reset']){
        const id=D.wiUlt('sooyoung',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(b,m)=>{if(!b)throw Error([key,right,mode,m].join(' '));};
        const s=D.skillSample('sha',D.WI.sooyoung,key,true),m=s.sim,v=new D.View(cv),u=m.byId[m.heroId];
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);u.face=-1;
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
        check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.quill,parts=v.skfx.filter(o=>o.a===a),w=v.vu[M.castTarget(c)];
        const stain=()=>M.worn(v,w,'smudge');
        check(parts.length===2&&w&&!a.taps.length&&!stain()&&D.SKFX[id].motion&&a.s===(right?-1:1),'준비');
        if(mode==='spent')w.u.gauge=0;
        function draw(fn,on){
          g.clearRect(0,0,176,144);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,176,144).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function paint(on){
          return parts.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),on)).join();
        }
        let hits=0,loss=0,blink,frame;
        for(let i=1;i<=52;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===9)u.dead=true;
          if(mode==='move'&&i===3){w.x+=.5;w.y-=1;}
          m.t=i*.05;m.seqTick(.05);
          if(mode==='batch'&&i<28)continue;
          const events=m.drain();
          for(const e of events){
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')hits++;
            if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
            if(e.t==='blink'&&e.id===u.id)blink=e;
          }
          v.skClock();v.handle(events);v.skFrame(v.gdt);
          check(hits===a.taps.filter(b=>b.hit).length,'타격 수 '+hits+' / '+a.taps.length);
          check((a.loss||0)===loss&&!!blink===!!a.jump,'게이지와 순간 이동');
          if(!a.end)check(!stain(),'약화 시점');
          if(i<3||events.length){
            const photo=paint(!a.cut);
            if(i===1)frame=photo;
            if(i===2&&v.calmN)check(frame===photo,'움직임 줄이기');
          }
          if(events.some(e=>e.last)){
            check(a.end.at===v.gclk&&a.end.x===w.x*16+8&&a.end.y===w.y*16+7,'마지막 펜촉');
            check(a.jump.x===blink.x*16+8&&a.jump.y===blink.y*16+13,'순간 이동 자리');
          }
        }
        paint(false);
        if(mode==='batch')for(let j=0;j<24;j++){m.t+=.05;v.skClock();v.skFrame(v.gdt);}
        const cut=mode==='cancel'||mode==='cut';
        check(a.cut===cut&&!v.skSeq[c.qid]&&!v.skfx.some(o=>o.a===a)&&!v.scenes.length,'잔상 정리');
        if(cut)check(!stain()&&!a.end&&!v.ultDim&&!v.vu[u.id].cast,'시전 중단');
        else{
          check(hits===(big?10:8)&&hits===a.plan.length&&loss===(big&&mode!=='spent'?40:0),'연타와 게이지 '+hits+' / '+loss);
          const foe=w.u,sign=foe.buffs.atk;
          check(stain()&&sign.p===(big?-35:-30)&&sign.t===(big?12:10)&&!M.worn(v,w,'seam'),'공격 약화');
          const ink=t=>draw(()=>{w.hit={t};M.dress(g,stain(),w,v,88,72,true,'','',0,1);},true);
          check((ink(0)===ink(.5))===v.calmN,'피격 반응');
          if(mode==='replace')sign.p=-50;
          else if(mode==='dispel')delete foe.buffs.atk;
          else if(mode==='expiry')sign.t=0;
          else if(mode==='death')foe.dead=true;
          else if(mode==='exit')m.result='win';
          else if(mode==='reset')v.skReset();
          else foe.buffs.atk={...sign};
          check(!stain(),'약화 해제');
        }
        n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='64,0,true','금촉과 은촉, 원고지, 양쪽과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'sooyoung',[5,8,12,15,18,20,25,32],(t,labels)=>{
    if(t===20)L.assert(labels.every(x=>x.includes('공격 약화'))&&labels[0].includes('8연타')&&labels[1].includes('10연타'),'여덟 타와 열 타, 공격 약화');
  });
};
