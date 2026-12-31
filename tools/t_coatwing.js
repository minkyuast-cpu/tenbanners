// 실제 치료와 도약이 일어나야 옷이 바뀐다. 타인의 깃과 자기 강화가 동시에 끝나는 것으로 취급하지 않는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mon',hero:'chopper'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,M=D.ultMotion,before=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true});
    let casts=0;
    for(const id of ['marco'])      // 쵸파는 sk2 에서 옷 대신 변신으로 바뀌었다 (h_sk2 · sk2film 이 본다)
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['first','inherit','batch','cancel','auto','lite','calm','dispel','replace','reset','result','death']){
        const base=D.wiUlt(id,big),key=mode==='inherit'?D.ascUltSk(base):base,coat=id==='chopper';
        const check=(ok,why)=>{if(!ok)throw Error([key,mode,right,why].join(' '));};
        const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),m=sample.sim,u=m.byId[m.heroId],v=new D.View(cv);
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:sample.rows,theme:'grass',seed:45,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
        const w=v.vu[u.id],ally=v.vu.test1;
        check(sample.cast(),'시전');casts++;
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const c=v.skSeq[q],a=c.motionState;
        check(a&&a.big===big&&D.SKFX[base].motion,'첫 자세');
        // 병사와 숫자 없이 날개만 잰다. 몸통에서 두 칸 떨어진 곳에 양쪽 깃이 보여야 한다.
        const flame=v.skfx.find(z=>z.k==='bluePinion'),wings=[];
        function wingFrame(){
          g.clearRect(0,0,176,144);
          g.translate(80-16*w.x,74-16*w.y);
          D.skfx.KINDS.bluePinion.draw(g,flame,flame.t/flame.dur,v.time,v);
          g.translate(16*w.x-80,16*w.y-74);
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'불새를 그린 붓');
          const px=g.getImageData(0,0,176,144).data;
          let left=0,right=0,sy=0;
          for(let i=3;i<px.length;i+=4){
            const x=(i>>2)%176;
            if(px[i]<160||Math.abs(x-88)<32)continue;
            if(x<88)left++;else right++;
            sy+=Math.floor(i/704);
          }
          return {area:Math.min(left,right),height:sy/(left+right)};
        }
        // 응급처치의 첫 회복과 강화는 시전과 같은 묶음으로 바로 온다.
        check(!!M.worn(v,w)===coat&&start.some(e=>e.t==='ultPulse')===coat,'첫 박자');
        // 동료가 이미 입고 있는 장비
        const other={u:ally.u,V:v,motionState:{}};
        ally.u.buffs.quick={p:15,t:15};
        M.wear(other,'quick',()=>{});
        const original=M.worn(v,ally);
        let doses=[],hits=[],mend,group;
        if(mode==='cancel')u.dead=true;
        for(let i=0;i<=45;i++){
          const dt=mode==='batch'&&i===1?1.5:.045;
          let ev=start;
          if(i){
            m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
            ev=m.drain();v.handle(ev);v.skFrame(dt);
          }
          for(const e of ev){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse')){doses.push([]);hits.push([]);}
            if(e.t==='mend')mend=e.tid;
            if(e.t==='heal'&&doses.length&&!doses.at(-1).includes(e.id))doses.at(-1).push(e.id);
            if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
            if(e.t==='wiMark'&&e.k==='aloft')group=e.ids;
          }
          if(!coat&&!group)check(!M.worn(v,w)&&!M.worn(v,ally,'borrowed'),'떠오르기 전');
          if(!coat&&mode!=='batch'&&a.sweeps.length){
            const age=v.gclk-a.sweeps.at(-1).at;
            if(age===0||Math.abs(age-.225)<.001){
              check(v.skfx.includes(flame),'날갯짓이 끝나기 전에 사라짐');
              const pic=wingFrame();
              check(pic.area>(M.compactCast(v)?50:400),'양쪽 날개 넓이 '+pic.area);
              wings.push(pic.height);
            }
          }
        }
        if(mode==='cancel'){
          if(!coat)check(!wingFrame().area,'중단된 날개');
          check(a.cut&&!M.worn(v,w)&&!ally.borrowed,'취소');continue;
        }
        check(!v.skSeq[q]&&a.end!=null,'시전 마침');
        const r=M.worn(v,w);
        if(coat){
          check(a.doses.length===(big?4:2)&&a.patient===mend&&mend,'치료 횟수와 응급처치');
          check(JSON.stringify(a.doses.map(x=>x.ids))===JSON.stringify(doses),'치료 대상');
          check(r&&r.size(a,w,v)>1&&a.atk.t===(big?12:10)&&a.def.t===a.atk.t,'몸집과 옷');
        }else{
          check(a.sweeps.length===(big?3:1)&&JSON.stringify(a.sweeps.map(x=>x.hits.map(o=>o.id)))===JSON.stringify(hits),'날갯짓');
          if(mode!=='batch'){
            check(wings.length===2*a.sweeps.length,'날갯짓 전후');
            for(let i=0;i<wings.length;i+=2){
              const dy=(wings[i+1]-wings[i])*(i===2?-1:1);
              check(v.calmN?dy===0:dy>12,'날개 방향 '+wings);
            }
          }
          check(JSON.stringify(a.sweeps.map(x=>x.heal))===JSON.stringify(doses),'불꽃을 받은 동료');
          if(!big){check(!r&&!group&&!ally.borrowed,'기본기');continue;}
          check(group.length===3&&a.aloft===group&&a.until===u._wAir&&r,'비행');
          check(M.worn(v,ally)===original&&M.worn(v,ally,'borrowed')&&
                !v.skfx.some(x=>x.k==='wi_wing'),'내 옷과 빌린 깃');
          m.t=a.until-.01;check(M.worn(v,ally,'borrowed'),'만료 직전');
          ally.u._wAir+=1;
          check(!M.worn(v,ally,'borrowed')&&M.worn(v,ally)===original,'동료만 교체');
        }
        const frames=[];
        for(const pose of ['','atk','hit']){
          g.clearRect(0,0,176,144);
          for(const front of [false,true])M.dress(g,r,w,v,88,74,front,'',pose,0,2);
          const px=g.getImageData(0,0,176,144).data;
          check(px.some(x=>x)&&g.getTransform().isIdentity&&g.globalAlpha===1,'옷과 붓');
          frames.push(cv.toDataURL());
        }
        if(!v.calmN)check(new Set(frames).size===3,'공격과 피격');
        u.veil=true;check(!M.worn(v,w),'숨기');u.veil=false;check(M.worn(v,w)===r,'드러내기');
        if(mode==='reset')v.skReset();
        else if(mode==='death')u.dead=true;
        else if(mode==='result')m.result='win';
        else if(coat){
          if(mode==='replace')u.buffs.atk={...a.atk};else delete u.buffs.atk;
          check(M.worn(v,w)&&r.size(a,w,v)===1,'방어만 남음');
          if(mode==='dispel')delete u.buffs.def;else a.def.t=0;
        }else if(mode==='dispel')u._wAir=0;
        else if(mode==='replace')u._wAir+=2;
        else m.t=a.until;
        check(!M.worn(v,w)&&!w.attire,'해제');
      }
    return [casts,D.skfx.stat.err,before===JSON.stringify(D.G.save)];
  });
  L.assert(report[0]===48&&!report[1]&&report[2],'진료복과 날개 '+report);
};
