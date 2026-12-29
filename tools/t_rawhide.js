// 전열 양옆에 선 적과 직선 위의 적, 이동과 평타, 별과 뱀이 떨어지는 순간을 실제 전투 사건과 견준다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('한울','cav'),before=JSON.stringify(save);
    const views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','arena','live','batch','calm','lite','low','off','cancel','cut','up','down',
      'auto','line','boss','empty','lost','escape','shield','immune','resist','strong','long','same','dispel',
      'omit','replace','expiry','reset','end','gone','dead','caster','refresh','power'];
    let count=0;
    for(const big of [false,true])for(const face of [1,-1])for(const mode of modes){
      const id=D.wiUlt('woody',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,face,mode,msg].join(' '));};
      const duel=mode==='arena'||mode==='live',v=views[+duel],off=mode==='off';
      const status=big?'slow':'mark',slot=big?'snare':'seam',power=big?0:20,seconds=big?6:8;
      let m,u,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'woody',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:19,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=face>0?d.A:d.B;rows=D.ARENA.map;
        m.moveTo(d.A,4,4);m.moveTo(d.B,6,4);
        u.cd={};u.mmp=u.mp=999;if(mode==='live')u.skills=[key];
      }else{
        const s=D.skillSample('cav',D.WI.woody,key,mode!=='line');
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;
        if(face<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const foes=m.live(face>0?'enemy':'ally'),foe=foes[0];
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:face;
      if(dy||mode==='empty'){
        foes.forEach((o,i)=>m.moveTo(o,1+i,1));if(dy)m.moveTo(foe,u.x,u.y+dy);
      }
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:15});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{[status]:true}});
      if(mode==='resist')foe.fx={stRes:.35};
      if(mode==='strong')foe.st[status]={p:40,t:14,by:'other'};
      if(mode==='long')foe.st[status]={p:power,t:17};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;v.tele={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.liveDuel=mode==='live';v.onScreen=()=>!off;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=face;
      if(mode==='auto')u.auto=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,{x:u.x+dx,y:u.y+dy},mode!=='live'),'시전');
      const opening=m.drain(),tiles=opening.find(e=>e.t==='skill').tiles;v.handle(opening);
      const c=v.skLast[u.id],a=c.rawhide,w=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
      const worn=o=>M.worn(v,v.vu[o.id],slot);
      check(a.big===big&&a.slot===slot&&fx.length===(off?0:2)&&!worn(foe)&&D.SKFX[id].motion,'출발');
      check(a.x===u.x*16+8&&a.y===u.y*16+8&&a.dx===tiles[0][0]-u.x&&a.dy===tiles[0][1]-u.y,'방향');
      check(a.times.length===(big?3:1)&&Math.abs(a.times[0]-(big?.046:.1))<1e-6,'첫 타격');
      check(c.S.eff[0].m===(big?3.2:2.5)&&c.S.eff[1].n===(big?2:1),'피해와 밀침 수치');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity&&g.getLineDash().length===0,'화면 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i+=4)sum+=(px[i]+px[i+1]+px[i+3])*(i%1009);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const trace=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'inf_6','',step,2));
      const first=draw(),taps=[],bound=[],push=[];
      check(!!first!==off&&!trace(),'시전 직후');u.veil=true;check(!draw(),'시전자 은신');u.veil=false;
      let land;
      for(let i=1;i<=65;i++){
        if(mode==='cancel'&&i===1||mode==='cut'&&i===(big?16:2))u.dead=true;
        if(mode==='lost'&&i===2)foe.dead=true;
        if(mode==='escape'&&i===2)m.moveTo(foe,1,1);
        const dt=i===1&&mode==='batch'?1.65:.05;
        m.t+=dt;m.seqTick(dt);
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        if(ev.some(e=>e.last)){
          if(mode==='same')ev.push({t:'status',id:foe.id,s:status,re:1});
          if(mode==='dispel')ev.push({t:'cleanse',id:foe.id});
        }
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.times[taps.length])<.05001,'박자');
            taps.push([]);
          }
          if(e.t==='hit'&&e.type==='phys'&&e.v>0&&e.by===u.id)taps.at(-1).push(e.id);
          if(e.t==='status'&&e.s===status&&!(e.id===foe.id&&['strong','same','dispel'].includes(mode)))bound.push(e.id);
          if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
          if(e.t==='leap'&&e.id===u.id&&e.dash)land=[e.x,e.y];
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===1&&!a.cut&&mode!=='batch'&&!off)check((draw()===first)===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        if(a.cut){
          check(!v.vu[u.id].cast&&!v.vu[u.id].skp&&!v.ultDim&&!v.scenes.length&&!draw()&&!a.end,'중단');continue;
        }
        check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'판정 시각');
        check(!!draw()!==off,'타격 화면');
        if(!a.end){check(!foes.some(worn),'상태가 걸리기 전');continue;}
        check(a.end===a.taps.at(-1)&&a.push.map(h=>h.id).join()===push.join(),'밀린 적');
        check(String(land)===String(a.land),'착지');
        if(mode==='full'){
          check(a.len===(face>0?48:96)&&taps.every(h=>h.length===(face>0?4:2)),'전열과 직선');
          if(face>0)check(push.length===4&&a.push.every(z=>!z.dx&&Math.abs(z.dy)===(big?32:16)),'양옆으로 갈라짐');
          if(big){
            const scene=v.scenes[0],tail=()=>pixels(()=>scene.motion(g,scene,.49,v)),prev=tail();
            w.x+=1;check(prev&&prev!==tail(),'이동한 발목');w.x-=1;
            u.veil=true;check(!tail(),'끝동작 은신');u.veil=false;
          }
        }
      }
      const cut=mode==='cancel'||mode==='cut';
      check(a.cut===cut&&a.taps.length===(cut?mode==='cut'&&big?2:0:big?3:1),'타수');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'끝동작 종료');
      check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===taps[j].join()),'실제 타격');
      check(a.bound.join()===bound.join(),'표식과 둔화');
      if(mode==='line')check(a.len===96&&taps.at(-1).length===5,'직선 여섯 칸');
      if(mode==='empty'||mode==='shield')check(!taps.flat().length,'빈 땅과 보호막');
      if(mode==='boss')check(!push.length,'보스 밀침 저항');
      if(mode==='immune')check(!bound.length,'면역');
      if(mode==='lost'||mode==='escape')check(!taps.at(-1).includes(foe.id)&&!worn(foe),'이탈');
      for(const o of foes){
        const r=worn(o);
        check(!!r===bound.includes(o.id)&&!M.worn(v,v.vu[o.id],big?'seam':'snare'),'별과 뱀');
        if(!r)continue;
        const full=mode==='long'&&o===foe?17:seconds*(o.role==='boss'?.5:1)*(mode==='resist'&&o===foe?.65:1);
        check(Math.abs(r.full-full)<.00001&&o.st[status].p===power,'상태 시간과 세기');
      }
      if(worn(foe)){
        w.t=1;w.lunge=w.hit=null;
        const idle=trace();check(idle,'전투복');foe.face*=-1;check(trace()!==idle,'반전');foe.face*=-1;
        w.t=.5;check((trace(1)===trace(2))===v.calmN,'걸음');w.t=1;
        w.hit={t:.5};check((trace()===idle)===v.calmN,'피격');w.hit=null;
        if(['full','calm','arena','live'].includes(mode)){
          foe.busy=0;foe.gauge=100;m.attack(foe,u);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const punch=trace();w.lunge=null;
          check((punch===trace())===v.calmN,'평타에 끌리는 장식');
        }
        foe.veil=true;check(!trace(),'은신');foe.veil=false;check(trace(),'은신 해제');
        if(mode==='refresh')foe.st[status].by='other';
        else if(mode==='power')foe.st[status].p++;
        else if(mode==='replace')foe.st[status]={...foe.st[status]};
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='dead')foe.dead=true;
        else if(mode==='gone')w.gone=true;
        else if(mode==='expiry'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<166;j++){
            m.tick(.05);m.drain();check(!!worn(foe)===!!foe.st[status],'만료 '+j);
          }
        }else{
          if(mode==='caster'){u.dead=true;check(trace(),'시전자가 쓰러진 뒤');}
          foe.st[status].t*=.24;check(trace()!==idle,'남은 시간');delete foe.st[status];
        }
        check(!trace(),'장식 해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='144,0,0,true','올가미와 장화, 전당과 계승, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'woody',[4,5,6,7,8,9,10,12,14,15,16,18,21,24,27,30],(n,l)=>{
    if(n===9)L.assert(l[0].includes('4명 1칸 밀침')&&!l[1].includes('밀침'),'한 칸 밀침');
    if(n===18)L.assert(l[1].includes('4명 · 3타씩 · 4명 2칸 밀침'),'세 타 뒤 두 칸 밀침');
  });
};
