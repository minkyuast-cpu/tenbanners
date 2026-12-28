// 시전이 끝난 뒤에도 그때 불러낸 병사에게만 칼과 갑옷이 남는다.
'use strict';
module.exports=async(page,L,id)=>{
  const early=id==='tien'||id==='naruto';
  await L.newGame(page,{cls:early?'cle':'pike',hero:id});await L.closeAll(page);
  const result=await page.evaluate(({id,early})=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv);let count=0;
    const spec=D.arenaSpec(D.G.save,'h');
    const stats={
      nightking:{beats:[2,6],units:[2,3],life:[18,22]},
      jinwoo:{beats:[4,9],units:[2,3],life:[18,22]},
      byakuya:{beats:[12,48],units:[2,3],life:[18,22]},
      naruto:{beats:[4,16],units:[4,5],life:[10,12]},
      tien:{beats:[4,8],units:[4,5],life:[10,12]}
    }[id];
    const modes=['full','inherit','auto','lite','calm','batch','cancel','cut','dead','expiry','gone','veil','other','issuer','reset','win','walk','strike','hit','absorb'];
    if(early)modes.push('interrupted');
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of modes){
        const base=D.wiUlt(id,big),key=mode==='inherit'?D.ascUltSk(base):base;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample(D.WI[id].cls,D.WI[id],key,true),m=s.sim,u=m.byId[m.heroId];
        if(enemy){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.mk=D.arenaDuel(spec,spec,{seed:483,hall:true}).sim.mk;
        }
        u.face=enemy?-1:1;
        if(mode==='absorb')m.units.filter(o=>o.side!==u.side).forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.ultDim=null;
        for(const field of ['parts','rings','shapes','floats','lights','lines','projs'])v[field]=[];
        v.W=cv.width=224;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const a=v.skSeq[q].motionState,ledger=id==='jinwoo';
        const contacts=()=>ledger?a.taps.length:a.n;
        const landed=()=>ledger?a.taps.reduce((sum,b)=>sum+b.points.length,0):a.hits;
        check(a&&a.big===big&&!contacts()&&D.SKFX[base].motion,'첫 동작');
        let hits=0,beats=0;
        for(let i=1;i<=76;i++){
          const stop=mode==='cancel'&&i===1||mode==='cut'&&i===(id==='naruto'?4:10)||
            mode==='interrupted'&&!u.dead&&(id==='naruto'?a.issued.length>0:i===21);
          if(stop)u.dead=true;
          const dt=i===1&&mode==='batch'?2:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(stop&&id==='naruto')check(a.cut&&!v.ultDim&&!v.vu[u.id].cast&&!v.vu[u.id].skp,'중단 직후 자세');
          hits+=ev.filter(h=>h.t==='hit'&&h.by===u.id&&h.v>0).length;
          beats+=ev.filter(h=>h.qid===q&&(h.t==='beat'||h.t==='ultPulse')).length;
          check(contacts()===beats&&landed()===hits,'타격');
          for(const event of a.issued)check(!!M.worn(v,v.vu[event.id]),'소환 직후');
        }
        count++;
        if(mode==='cut'||mode==='cancel'){
          check(a.cut&&!a.issued.length&&!m.units.some(o=>o.owner===u.id),'중단');continue;
        }
        const gang=m.units.filter(o=>o.owner===u.id);
        // 먼저 부른 병사는 두 번째 박자 도중 시전자가 쓰러져도 남는다.
        if(mode==='interrupted')check(a.cut&&a.end==null&&beats===stats.beats[+big]/2,'소환 뒤 중단');
        else check(beats===stats.beats[+big],'마지막 타격');
        check(gang.length===stats.units[+big]&&gang.length===a.issued.length,'병사 수 '+gang.length);
        const soldier=gang[0],w=v.vu[soldier.id],r=M.worn(v,w);
        check(!gang.some(o=>o===u)&&!M.worn(v,v.vu[u.id]),'시전자와 소환된 검병 구분');
        check(soldier.life===(enemy?20:stats.life[+big])&&r.a===a,'목숨');
        function picture(pose,step){
          g.clearRect(0,0,v.W,v.H);
          for(const front of [false,true])M.dress(g,r,w,v,80,64,front,D.unitSprite(soldier),pose,step,3);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(c=>c),'장비');
          return cv.toDataURL();
        }
        const idle=picture('',0);
        if(mode==='walk')check(idle!==picture('',1)&&picture('',1)!==picture('',2),'걸음');
        if(mode==='hit')check(idle!==picture('hit',0),'어깨');
        if(mode==='strike'){
          w.lunge={dx:u.face,dy:0,t:.21};const first=picture('atk',0);
          w.lunge.t=.52;check(first!==idle&&picture('atk',0)!==first,'베기');
        }
        if(mode==='other'){
          const o=m.add({ ...soldier,id:'later',x:1,y:1 });check(o,'추가 소환');
          v.handle(m.drain());check(!M.worn(v,v.vu[o.id]),'새 병사');
        }
        if(mode==='issuer')u.dead=true;
        if(mode==='dead')soldier.dead=true;
        if(mode==='expiry')soldier.life=0;
        if(mode==='gone')w.gone=true;
        if(mode==='veil'){soldier.veil=true;check(!M.worn(v,w),'숨음');soldier.veil=false;}
        if(mode==='win')m.result='win';
        if(mode==='reset')v.skReset();
        check(!!M.worn(v,w)===!['dead','expiry','gone','reset','win'].includes(mode),'장비 회수');
        if(!['reset','win'].includes(mode))check(!!M.worn(v,v.vu[gang[1].id]),'옆 병사');
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  },{id,early});
  L.assert(result.join()===(early?'84,0,true':'80,0,true'),'병사의 칼과 걸음, 양쪽과 저장 '+result);
};
