// 유타의 실제 채널 박자, 도발과 보호막이 끝나는 순서, 양쪽 시점과 중단을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','inf');
    const before=JSON.stringify(D.G.save),cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','arena','calm','lite','low','batch','early','late','empty','shield','boss','drain',
      'same','steal','move','away','walk','gear','replace','dead','reset','over','expire','kill'];
    let n=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const key=D.wiUlt('yuta',big),id=mode==='inherit'?D.ascUltSk(key):key;
      const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
      const s=D.skillSample('inf',D.WI.yuta,id,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:31,hall:1,hpk:6});
        m=duel.sim;u=enemy?duel.B:duel.A;foes=[enemy?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(enemy){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='kill')foes.slice(1).forEach(o=>o.hp=1);
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:3});
      if(mode==='boss')foes.forEach(o=>o.role='boss');

      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=190;v.H=cv.height=150;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;
      v.sfx=()=>{};v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=enemy?-1:1;
      check(m.cast(u,id,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],w=v.vu[u.id],a=c.opal,weapon=()=>M.worn(v,w),ward=()=>M.worn(v,w,'vow');
      const fx=v.skfx.filter(z=>z.a===a),beats=D.SKILLS[id].beats;
      check(D.SKFX[key].motion&&a.big===big&&fx.length===(big?3:2)&&!weapon()&&!ward(),'준비');
      check(fx[0].hit===beats.at(-1)&&(!big||fx[1].hit===fx[0].hit),'마지막 박자');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=(pix[j]+pix[j-1])*(j%1993+1);
        return sum;
      }
      const scene=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,.4,v.time,v,94,99)));
      check(scene(),'첫 시전');u.veil=true;check(!scene(),'은신');u.veil=false;
      const hits=[],calls=[];
      for(let i=1;i<=64;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===12)u.dead=true;
        if(mode==='move'&&i===8)m.moveTo(u,1,2);
        if(mode==='away'&&i===8)m.moveTo(foes[0],2,2);
        if(mode==='walk'&&i===8)foes.forEach(o=>v.vu[o.id].x+=.27);
        const dt=i===1&&mode==='batch'?2.3:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const ev=m.drain();
        if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'buff',s:'shd',p:30,id:u.id});
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))hits.push([]);
          if(e.t==='hit'&&e.v>0&&e.by===u.id)hits.at(-1).push(e.id);
          if(e.t==='taunt'&&e.id===u.id){if(mode==='gear')e.g=1;else calls.push(...e.ids);}
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!weapon()&&!ward()&&!scene()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length,'중단');
          continue;
        }
        if(!hits.length)continue;
        for(const e of ev)if(e.t==='beat')check(c.palms.t>=beats[e.i]&&(!big||c.flower.t>=beats[e.i]),'타격 정지 후 동기화');
        check(a.n===hits.length&&a.tap.at===v.gclk,'타격 시각');
        check(a.tap.hits.map(z=>z.id).join()===hits.at(-1).join(),'명중 대상');
        if(!a.end){check(!weapon()&&!ward()&&scene(),'채널');continue;}
        check(a.calls.map(z=>z.id).join()===calls.join()&&!!weapon()===!!calls.length,'실제 도발');
        check(!!ward()===(mode!=='same'),'보호막 교체');
        if(ward())check(ward().shd===u.buffs.shd&&ward().shd.t===(big?12:10),'보호막 시간');
        if(mode==='full'||mode==='boss'){
          const dur=(big?7:6)/(mode==='boss'?2:1);
          check(a.calls.length===5&&a.calls.every(z=>z.until===m.t+dur),'도발 시간');
        }
        if(big&&(mode==='full'||mode==='arena')){
          const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.46,v));
          const lock=tail();w.x+=.6;check(lock&&tail()!==lock,'갑주 회수');w.x-=.6;
          u.veil=true;check(!tail(),'숨은 시전자');u.veil=false;
        }
      }
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'효과 종료');
      const cut=['early','late','move'].includes(mode);
      check(a.cut===cut&&(cut?a.n<(big?12:6):a.n===(big?12:6)),'전체 타수 '+a.n);
      if(mode==='full'||mode==='arena'||mode==='inherit')check(hits.every(l=>l.length===(mode==='arena'?1:5)),'명중 인원');
      if(mode==='shield'||mode==='empty')check(!hits.flat().length,'막힌 타격');
      if(mode==='away')check(hits[0].length===5&&hits.at(-1).length===4,'범위 이탈');
      if(mode==='kill')check(a.calls.length===1&&a.calls[0].id===foes[0].id,'쓰러진 상대');
      if(ward()&&weapon()){
        const paint=(r,step=0,pose='')=>pixels(()=>M.dress(g,r,w,v,94,72,true,'inf_6',pose,step,3));
        w.hit=w.lunge=null;
        const metal=paint(ward()),edge=paint(weapon());check(metal&&edge,'장착');
        for(const part of [ward(),weapon()])check((paint(part,1)===paint(part,2))===v.calmN,'걷기');
        w.hit={t:.5};check((paint(ward())===metal)===v.calmN,'피격');w.hit=null;
        if(['full','calm','arena'].includes(mode)){
          u.busy=0;u.gauge=100;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          check((paint(weapon())===edge)===v.calmN&&paint(weapon(),0,'atk'),'칼날');w.lunge=null;
        }
        u.veil=true;check(!weapon()&&!ward(),'은신');u.veil=false;check(weapon()&&ward(),'은신 해제');
        if(mode==='reset')v.skReset();
        else if(mode==='dead')u.dead=true;
        else if(mode==='over')m.result='win';
        else if(mode==='steal'){
          foes.forEach(o=>o.hate='other');check(!weapon()&&ward(),'보호막만 유지');delete u.buffs.shd;
        }else if(mode==='replace'){
          u.buffs.shd={...u.buffs.shd};foes.forEach(o=>o.hateT++);
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let i=0;i<250;i++){
            m.tick(.05);m.drain();
            check(!!weapon()===foes.some(o=>o.hate===u.id&&o.hateT>m.t)&&!!ward()===!!u.buffs.shd,'만료 '+i);
          }
        }else{
          if(mode==='drain'){
            u.buffs.shd.p*=.29;check(paint(ward())!==metal,'보호구 소진');u.buffs.shd.p=0;
          }else delete u.buffs.shd;
          check(weapon()&&!ward(),'도발만 유지');foes.forEach(o=>o.dead=true);
        }
        check(!weapon()&&!ward(),'해제');
      }
      n++;
    }
    return [n,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='100,0,0,true','유타 시전과 장착, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'yuta',[6,9,13,18,21,23,27,31,36],(mark,labels)=>{
    if(mark===27)L.assert(labels[0].includes('6타씩 · 4명 2칸 밀침')&&labels[1].includes('12타씩 · 4명 2칸 밀침'),'두 판의 타격과 밀림');
  });
};
