// 책장의 은빛 금은 겨눈 칸에만, 깃털과 잠금쇠는 실제로 느려지거나 표식이 남은 사람에게만 붙는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('한울','mag');
    const before=JSON.stringify(D.G.save);
    const modes=['full','inherit','calm','lite','low','batch','pause','off','cancel','move','away','empty','boss',
      'immune','strong','clean','replaced','veil','dead','win','reset','expire','duel','live','edge'];
    let n=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const base=D.wiUlt('hermione',big),inherit=mode==='inherit'||mode==='live',key=inherit?D.ascUltSk(base):base;
      const check=(ok,s)=>{if(!ok)throw Error([key,right,mode,s].join(' '));};
      const duel=['duel','live','edge'].includes(mode);
      let m,u,foes,x=6,y=4,cast;
      if(duel){
        const spec=Object.assign(D.arenaSpec(D.G.save,'h'),{ult:base,wiShow:'hermione',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:92,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=right?d.B:d.A;foes=[right?d.A:d.B];
        Object.assign(u,{busy:0,cd:{},gauge:100,uc:100,mmp:999,mp:999});
        x=mode==='edge'?(right?m.w-1:0):u.x+(right?-3:3);y=u.y;
        if(mode==='edge')m.moveTo(u,x+(right?-3:3),y);
        m.moveTo(foes[0],x,y);foes[0].gauge=100;
        if(inherit)u.skills=[key];
        cast=()=>m.cast(u,key,{x,y},!inherit);
      }else{
        const r=D.skillSample('mag',D.WI.hermione,key,true);
        m=r.sim;u=m.byId[m.heroId];foes=m.live('enemy');cast=r.cast;
        if(!v.map)v.setScene(m,{rows:r.rows,theme:'grass',seed:61,pois:[],decor:[]});
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      }
      const foe=foes[0];
      foe.hp=foe.mhp=100000;
      if(mode==='immune')foe.fx={immune:{slow:true}};
      if(mode==='boss')foe.role='boss';
      if(mode==='strong')foe.st.mark={t:16,p:34,by:'other'};
      v.skReset();v.sim=m;v.vu={};v.tele={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      v.W=cv.width=256;v.H=cv.height=192;v.k=v.spd=1;v.cam={x:0,y:0};
      v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.calmN=mode==='calm';v.lowFx=mode==='low';
      v.lite=mode==='lite';v.fxK=v.lite?.55:1;v.liveDuel=mode==='live';
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.plume,w=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
      check(c.id===base&&a.big===big&&D.SKFX[base].motion&&M.solo.hermione,'전용 연출');
      check(a.x===16*x+8&&a.y===16*y+8&&a.span===(big?.56:.44),'고른 칸과 낙하 시각');
      check(fx.length===(mode==='off'?0:2)&&!X.KINDS.hm_slab&&!X.KINDS.wi_scr_hermione,'이전 그림과 겹침');
      if(duel&&inherit)check(c.e.sk===key&&u.cd[key]>0&&u.mp<999,'계승 비용');
      function pixels(fn){
        g.clearRect(0,0,256,192);fn();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'붓 복구');
        const rgba=g.getImageData(0,0,256,192).data;
        let sum=0;for(let i=3;i<rgba.length;i+=4)sum+=(rgba[i]+rgba[i-1])*(i%1361+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.filter(p=>v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw();check(!!first===(mode!=='off'),'첫 장면');
      if(mode==='away'||mode==='empty')foes.slice(0,mode==='away'?1:foes.length).forEach((o,i)=>m.moveTo(o,1,1+i));
      let landed=0;
      for(let i=1;i<=46;i++){
        if(i===5&&mode==='cancel')u.dead=true;
        if(i===4&&mode==='move')m.moveTo(u,1,1);
        const dt=i===1&&mode==='batch'?.86:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain(),beat=ev.find(h=>h.last&&h.qid===c.qid);
        if(mode==='clean'&&beat){foe.st={};ev.push({t:'cleanse',id:foe.id});}
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===3&&first&&mode!=='batch')check((draw()===first)===v.calmN,'동작 줄이기');
        if(i===3&&mode==='pause'){const prev=draw();v.skClock();v.skFrame(0);check(draw()===prev,'일시 정지');}
        if(!a.end)check(!w.snare&&!w.seam,'예고 중');
        if(i===5&&mode==='cancel')check(a.cut&&!a.end&&!draw()&&!v.ultDim&&!v.scenes.length&&!c.v.cast&&!c.v.skp,'도중에 중단');
        if(!beat)continue;
        landed++;
        if(mode!=='batch')check(m.t>=a.span&&m.t<a.span+.05,'낙하 시각');
        const hits=ev.filter(h=>h.t==='hit'&&h.by===u.id&&h.v>0).map(h=>h.id);
        check(a.end&&a.end.at===v.gclk&&a.end.hits.join()===hits.join(),'실제 명중');
        if(!duel)check(a.end.drain===hits.length*(big?45:30)-(mode==='boss'?(big?23:15):0),'기운 감소 '+a.end.drain);
        if(mode==='full'&&big){
          const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
          const moving=tail(.65);check(moving&&tail(.24)!==moving,'풀리는 책갈피');
          w.x+=1;check(moving!==tail(.65),'표식을 따라가는 잠금쇠');w.x-=1;
        }
      }
      n++;
      check(!draw()&&!v.scenes.length&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a),'마무리');
      check(landed===a.taps.length&&landed===(mode==='cancel'?0:1),'한 번만 명중');
      if(mode==='cancel')continue;
      for(const o of foes){
        const r=v.vu[o.id],slow=M.worn(v,r,'snare'),mark=M.worn(v,r,'seam');
        const applied=mode!=='empty'&&(o!==foe||!['away','clean'].includes(mode));
        check(!!slow===(applied&&(mode!=='immune'||o!==foe))&&!!slow===a.slow.includes(o.id),'발목');
        check(!!mark===(applied&&big&&(mode!=='strong'||o!==foe))&&!!mark===a.mark.includes(o.id),'손목');
        if(slow)check(slow.full===(big?12:9)*(o.role==='boss'?.5:1),'둔화 시간');
        if(mark)check(mark.full===(o.role==='boss'?4:8),'표식 시간');
      }
      if(!w.snare&&!w.seam)continue;
      w.lunge=w.hit=null;
      const trace=(step=0)=>pixels(()=>M.drawTraces(g,w,v,96,76,'','',step,3));
      check(trace(),'남은 장비');
      if(['full','immune','strong','calm','lite','low'].includes(mode)){
        const states=[trace(),trace(1),trace(2)];
        foe.gauge=100;foe.busy=0;m.attack(foe,u);v.handle(m.drain());w.lunge.t=.5;states.push(trace());
        w.lunge=null;m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());w.hit.t=.5;states.push(trace());
        check(new Set(states).size===(v.calmN?1:5),'걸음과 공격, 피격');
      }
      if(mode==='replaced')for(const k in foe.st)foe.st[k]={...foe.st[k]};
      else if(mode==='veil'){foe.veil=true;check(!trace(),'숨기');foe.veil=false;check(trace(),'다시 보이기');foe.veil=true;}
      else if(mode==='dead')foe.dead=true;
      else if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let i=0;i<249;i++){
          m.tick(.05);m.drain();
          check(!!M.worn(v,w,'snare')===!!foe.st.slow&&!!M.worn(v,w,'seam')===!!foe.st.mark,'따로 만료');
        }
      }else{
        delete foe.st.slow;check(!!trace()===a.mark.includes(foe.id),'표식만 유지');delete foe.st.mark;
      }
      check(!trace(),'해제');
    }
    return [n,X.stat.err,X.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='100,0,0,true','깃털과 돌책, 전당 양쪽과 계승, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'hermione',[5,7,9,10,13,16,19,24],(n,labels)=>{
    if(n===24)L.assert(labels.join()==='5명 명중 · 5명 둔화,5명 명중 · 5명 표식','구경에서 확인한 둔화와 표식');
  });
};
