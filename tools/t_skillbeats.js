// 실제 판정을 따라가는 기술 구경. 같은 적을 여럿으로 세지 않고, 빈 길과 줄 밀기를 가려 쓴다.
'use strict';
module.exports=async function(page,shot,L){
  const A=L.assert,ev=(f,a)=>page.evaluate(f,a), wait=L.sleep;
  const tap=async sel=>{ await page.locator(sel).first().tap({timeout:10000});await wait(300); };
  const until=async f=>page.waitForFunction(f,null,{timeout:18000});
  await L.newGame(page,{cls:'arc',hero:'jumong'});await L.closeAll(page);
  const check=await ev(()=>{
    const bad=[], moves=[], lines=[];
    for (const w of DS.WI_LIST) for (const aw of [false,true]) {
      const id=DS.wiUlt(w.id,aw), s=DS.SKILLS[id], text=DS.wiSkillText(s), tags=DS.wiSkillTags(w,aw);
      if (!text || !s.desc.startsWith(text) || text.includes('약점:')) bad.push(id+' 설명');
      let push=0, row=false;
      for(const e of s.eff) {
        if(e.t==='wAloft' && !tags.includes('비행')) bad.push(id+' 비행');
        if(e.t==='knock'){push+=e.n;row=row||e.row;}
        if(e.t==='buff' && e.p<0 && (e.s==='atk'||e.s==='def') && !tags.includes((e.s==='atk'?'공격':'방어')+' 약화')) bad.push(id+' 약화');
      }
      if(s.tg!=='enemy' || !push || s.sk2) continue;      // 새로 설계한 필살기의 밀기는 박자와 덧효과에 나뉘어 있다 (tools/h_sk2.js)
      const r=DS.skillSample(w.cls,w,id,true), enemies=r.sim.units.filter(u=>u.side==='enemy'), x=enemies[0].x;
      const back=enemies.find(u=>u.y===enemies[0].y && u.x===x+1);
      if(!r.cast()) bad.push(id+' 시전');
      for(let i=0;i<100;i++)r.sim.update(.04);
      if(enemies[0].x!==x+push) bad.push(id+' 밀기');
      if(row && (!back || back.x!==x+1+push)) bad.push(id+' 뒤');
      if(row) lines.push([push,back&&back.x-x-1]);
      moves.push(id);
    }
    return {bad,count:moves.length,lines};
  });
  A(!check.bad.length && check.lines.every(([a,b])=>a===b),      // 390명이 모두 sk2 가 되어 옛 밀기 견줌(count)은 0 이 된다
    '두 모습 설명, 약화와 단일 대상 밀기 '+JSON.stringify(check));
  // 창 뒤의 본편도 흐르므로 구경 자체가 저장에 손대지 않는지 검사하는 동안은 본편 시계만 멈춘다.
  await ev(()=>{DS.G.pause=true;DS.wiDexOpen();});await wait(700);await tap('[data-wiid=jumong]');
  const save=()=>ev(()=>JSON.stringify(DS.G.save));
  const start=await save();
  await tap('.widet [data-show-wi]');
  await until(()=>document.querySelector('.sr-quote').textContent.includes('한 발이면'));
  await tap('[data-sr=awake]');
  await until(()=>document.querySelector('.sr-quote').textContent.includes('저 표식'));
  await shot('reply');
  await tap('[data-sr=both]');
  await until(()=>document.querySelectorAll('.sg-result').length===2 && document.querySelector('.sg-fields section+section small').textContent.includes('표식'));
  const pair=()=>ev(()=>[...document.querySelectorAll('.sg-fields small')].map(x=>x.textContent));
  const a=await pair();
  A(a[0].includes('5명') && !a[0].includes('표식') && a[1].includes('5명 표식'),'주몽이 관통한 적과 각성 표식 '+a);
  await tap('.sg-pair [data-hold]');await shot('bow');
  const angle=+process.env.TURN, size=page.viewportSize();
  if(angle){
    await page.setViewportSize({width:size.height,height:size.width});
    await ev(a=>DS.upright.fake(a),angle);await wait(630);
    A(await ev(a=>DS.upright.on()===a,angle) && String(await pair())===String(a),'회전해도 멈춘 비교가 유지된다');
    await shot('turn');
    await page.setViewportSize(size);await ev(()=>DS.upright.fake(0));await wait(650);
  }
  await tap('.sg-pair [data-again]');
  await until(()=>document.querySelector('.sg-fields section+section small').textContent.includes('5명 표식'));
  A(String(await pair())===String(a),'다시 볼 때 맞은 수가 쌓이지 않는다');
  await tap('.sg-pair [data-close]');await tap('[data-sr=close]');
  await tap('[data-wiback]');A(start===await save(),'구경을 끝내도 진행은 그대로');
  await ev(()=>{DS.G.pause=false;});await L.closeAll(page);
  const fit=()=>ev(()=>{
    const r=document.querySelector('.sg-pair');
    return r.scrollWidth<=r.clientWidth+1 && [...r.querySelectorAll('.sg-fields small, .sg-actions button:not([hidden])')].every(x=>{
      const b=x.getBoundingClientRect(); return b.top>=0 && b.bottom<=innerHeight+1 && x.scrollWidth<=x.clientWidth+1;
    });
  });
  for(const id of ['yisunsin','heojun','wusong']){
    await ev(id=>{DS.skillPair(id);},id);
    await until(()=>document.querySelectorAll('.sg-result').length===2);
    await until(()=>parseFloat(document.querySelector('.sg-meter i').style.transform.slice(7))>.42);
    await tap('.sg-pair [data-hold]');
    const text=await pair();
    const sk2=await ev(id=>!!(DS.sk2&&DS.sk2.HERO[id]),id);      // 새로 설계한 필살기는 글귀를 정해 두지 않고, 두 칸이 차고 화면에 맞는지만 본다
    const ok=sk2?text.length===2&&text.every(x=>x&&x.length>3):id==='yisunsin'?text[0].includes('5명 · 2타씩') && text[1].includes('5명 · 12타씩') && text[1].includes('공격 강화'):
      id==='heojun'?text.every(x=>x.includes('회복')) && !text[0].includes('보호막') && text[1].includes('보호막'):
      text[0].includes('3연타') && text[1].includes('5연타') && !text[0].includes('밀침') && text[1].includes('2칸 밀침');
    A(ok && await fit(),id+' 실제 시연 '+text);
    await shot(id);await tap('.sg-pair [data-close]');
  }
  // 멈춘 채 한 박자씩 넘겨 두 전장의 첫 이동을 따로 본다. 기본과 각성의 마지막 타격 시각은 달라도 된다.
  for(const id of ['gwanggaeto','newton']){
    const motion=await ev(id=>{
      const vs=[], proto=DS.View.prototype, set=proto.setScene;
      proto.setScene=function(...args){vs.push(this);return set.apply(this,args);};
      try {DS.skillPair(id);} finally {proto.setScene=set;}
      const root=document.querySelector('.sg-pair');
      root.querySelector('[data-hold]').click();
      const step=()=>root.querySelector('[data-step]').click();
      const seen=new Set(), fields=new Set();
      let check=true, blocked=0;
      for(let i=0;i<50 && fields.size<2;i++){
        step();
        for (const v of vs.slice(-2)) {
          for (const u of Object.values(v.vu)) {
            if (!u.skid || seen.has(u) || u.t<=0 || u.t>=1) continue;
            const d=Math.hypot(u.tx-u.fx,u.ty-u.fy);
            if (!d) { blocked++; continue; }
            const p=Math.hypot(u.x-u.fx,u.y-u.fy)/d;
            check=check && (v.calmN ? Math.abs(p-u.t)<1e-6 :
              id==='newton'?u.skid.pull && p<u.t : !u.skid.pull && p>u.t);
            seen.add(u); fields.add(v);
          }
        }
      }
      return {check,count:seen.size,blocked};
    },id);
    // 고정 대기 시간 안에 글꼴과 확대 동작이 끝나지 않는 느린 환경에서도, 최종 위치에서 잰다.
    await ev(async()=>{
      await document.fonts.ready;
      const anim=document.querySelector('.sg-pair').closest('.sg-layer').getAnimations({subtree:true});
      await Promise.all(anim.filter(o=>isFinite(o.effect.getComputedTiming().endTime)).map(o=>o.finished));
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    });
    const text=await pair();
    A(motion.check && !motion.blocked && motion.count===(id==='newton'?4:8),id+' 밀기와 끌기의 중간 동작 '+JSON.stringify(motion));
    A(await fit() && (id==='newton'?text.every(t=>t.includes('2명 끌어당김')):text[0].includes('4명 1칸 밀침') && text[1].includes('4명 2칸 밀침')),id+' 자리 바뀐 적만 센다 '+text);
    await shot(id);
    await tap('.sg-pair [data-close]');
  }
};
