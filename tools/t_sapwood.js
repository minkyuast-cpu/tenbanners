// 첫 박자의 껍질, 실제 받은 회복과 정화, 이동이나 사망으로 나무가 사라진 뒤 남는 방어.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'grut'});await L.closeAll(page);
  const summary=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','still','batch','move','die','well','stronger','replace','dispel','expire','death','exit','reset']){
        const id=D.wiUlt('grut',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(b,m)=>{if(!b)throw Error([key,right,mode,m].join(' '));};
        const sample=D.skillSample('mon',D.WI.grut,key,true),m=sample.sim,v=new D.View(cv),u=m.byId[m.heroId];
        const allies=m.live('ally'),foes=m.live('enemy'),z=allies[1],f=allies[2];
        if(mode==='stronger')f.buffs.def={p:90,t:20};
        if(mode==='well')allies.forEach(o=>o.hp=o.mhp);
        else z.st.poison={p:1,t:4};
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{
            o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);
          });
        }
        u.face=right?-1:1;
        v.setScene(m,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
        const w=v.vu[z.id],bark=o=>M.worn(v,v.vu[o.id],'bark');
        const cover=w.shelter={epoch:v.wearEpoch,keep:()=>true};
        check(sample.cast(),'시전');
        const first=m.drain();v.handle(first);
        const c=v.skLast[u.id],a=c.sapwood,parts=v.skfx.filter(p=>p.a===a),pulses=[];
        check(parts.length===2&&a.pulses.length===1&&D.SKFX[id].motion,'첫 박자');
        check(a.s===(right?-1:1),'동료가 없는 쪽으로 성장');
        check(!foes.some(bark)&&allies.every(o=>!!bark(o)===(o!==f||mode!=='stronger')),'방어 대상');
        check(a.gifts[z.id]===z.buffs.def&&z.buffs.def.t===(big?12:10)&&z.buffs.def.p===(big?25:20),'방어');
        check(a.pulses[0].clean.join()===(big&&mode!=='well'?z.id:'')&&!!z.st.poison===(!big&&mode!=='well'),'상태 해제');
        function read(events){
          for(const e of events){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))pulses.push({heal:[],sun:[]});
            if(e.t==='heal'&&e.v>0&&!e.drain)pulses.at(-1).heal.push({id:e.id,hp:e.v});
            if(e.t==='gauge'&&e.v>0&&e.by===u.id)pulses.at(-1).sun.push(e.id);
          }
          check(JSON.stringify(pulses)===JSON.stringify(a.pulses.map(b=>({heal:b.heal,sun:b.sun}))),'회복과 게이지');
        }
        function draw(fn,on){
          g.clearRect(0,0,176,144);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,176,144).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function paint(){
          const visible=a.pulses.some(b=>v.gclk-b.at<.6&&(b.heal.length||b.clean.length||(!M.compact(v)&&b.sun.length)));
          return parts.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),
            !a.cut&&(p.k==='wi_guest_grut'||visible))).join();
        }
        read(first);const start=paint();
        for(let i=1;i<=90;i++){
          if(i===4&&mode==='die')u.dead=true;
          if(i===4&&mode==='move')m.moveTo(u,2,1);
          if(i===5&&mode==='full')w.y+=.5;
          m.t=i*.05;m.seqTick(.05);
          if(mode==='batch'&&i<32)continue;
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(v.gdt);
          read(events);
          if(i===1&&v.calmN)check(paint()===start,'움직임 줄이기');
          if(events.some(e=>e.qid===c.qid))paint();
          if(events.some(e=>e.last)){
            check(a.end===v.gclk,'마지막 회복');
            if(big&&mode==='full'){
              const p=v.scenes[0];draw(()=>p.motion(g,p,.42,v),true);
              u.veil=true;draw(()=>p.motion(g,p,.42,v),false);u.veil=false;
            }
          }
          if(a.cut)check(a.end==null&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length&&bark(z),'중단 후 방어');
        }
        const cut=mode==='die'||big&&mode==='move';
        check(a.cut===cut&&pulses.length===(cut?1:big?5:2),'회복 횟수 '+pulses.length);
        check(!v.skSeq[c.qid]&&!v.skfx.some(o=>o.a===a)&&!v.scenes.length,'마무리');
        check(M.worn(v,w,'shelter')===cover&&bark(z).a===a,'다른 가호 유지');
        const gear=t=>draw(()=>{
          w.hit={t};
          for(const front of [false,true])M.dress(g,bark(z),w,v,88,72,front,'','',0,2);
        },true);
        check((gear(0)===gear(.5))===v.calmN,'피격');
        z.veil=true;check(!bark(z),'숨김');z.veil=false;
        if(mode==='replace')z.buffs.def.p=50;
        else if(mode==='dispel')delete z.buffs.def;
        else if(mode==='expire')z.buffs.def.t=0;
        else if(mode==='death')z.dead=true;
        else if(mode==='exit')m.result='win';
        else if(mode==='reset')v.skReset();
        else z.buffs.def={...z.buffs.def};
        check(!bark(z),'방어 해제');n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(summary.join()==='64,0,true','나무껍질, 회복, 해제, 중단, 양쪽과 저장 '+summary);
  await require('./skill-replay')(page,shot,L,'grut',[5,8,12,15,18,21,24,30],(mark,labels)=>{
    if(mark===21)L.assert(labels[0].includes('2명 회복 · 2회')&&labels[1].includes('2명 회복 · 5회')&&labels.every(x=>x.includes('3명 방어 강화')),'열매와 꽃이 핀 횟수, 방어');
  });
};
