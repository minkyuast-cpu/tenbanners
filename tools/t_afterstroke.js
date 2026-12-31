// 도감을 연 뒤 화면을 눕힌다. IMPACT=1이면 재검수 최신판만 같은 방법으로 검사한다. 두 방향 모두 화면 배치와 멈춘 지점, 실제 터치를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const all=require('../docs/ultimate-progress.json');
  const ids=process.env.IMPACT==='1'&&require('../docs/ultimate-impact.json').releases.at(-1).ids;
  // 390명을 다 보면 20분을 넘는다. regress.sh 는 PROL_PART=a (앞 절반) · b (뒤 절반) 로 나눠 돌린다. 값이 없으면 전부.
  const part=process.env.PROL_PART, cut=Math.ceil(all.length/2);
  const roster=ids?all.filter(w=>ids.includes(w.id)):part==='a'?all.slice(0,cut):part==='b'?all.slice(cut):all;
  const {width,height}=page.viewportSize();
  L.assert(all.length===390&&roster.length>0&&(!ids||roster.length===ids.length),'검사 대상 '+roster.length+'명');
  await L.newGame(page,{cls:'cav',hero:'drogo'});await L.closeAll(page);
  // 창을 여는 동안의 확대와 글꼴 로딩이 끝난 뒤에만 실제 배치를 비교한다.
  const settled=()=>page.evaluate(async()=>{
    await document.fonts.ready;
    const box=document.querySelector('.sg-pair');
    const anim=box.closest('.sg-layer').getAnimations({subtree:true});
    await Promise.all(anim.filter(o=>isFinite(o.effect.getComputedTiming().endTime)).map(o=>o.finished));
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
  });
  const turn=async angle=>{
    await page.evaluate(a=>DS.upright.fake(a),angle);
    await page.setViewportSize(angle?{width:height,height:width}:{width,height});
    await page.waitForFunction(([a,w,h])=>DS.upright.on()===a&&innerWidth===w&&innerHeight===h,[angle,width,height]);
    await L.sleep(250);
  };
  for(const {id} of roster){
    await page.evaluate(id=>{
      DS.G.save.opt.speed=1;DS.G.save.opt.cine='full';DS.G.pause=true;
      DS.skillPair(id).querySelector('[data-hold]').click();
      for(let i=0;i<7;i++)document.querySelector('.sg-pair [data-step]').click();
    },id);
    const state=()=>page.evaluate(()=>{
      const box=document.querySelector('.sg-pair');
      return {time:box.querySelector('.sg-meter i').style.transform,fit:box.scrollWidth<=box.clientWidth+1,
        slots:[...box.querySelectorAll('[data-move]')].map(s=>{
          const c=s.querySelector('canvas'),b=c.getBoundingClientRect();
          return [s.dataset.move,c.width,c.height,Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)];
        })};
    });
    await settled();
    const first=await state();
    L.assert(first.fit&&first.slots.length===2&&first.slots.every(s=>s[1]>200&&s[2]>100),'세로 '+id);
    for(const a of [90,270]){
      const before=await state();
      await turn(a);
      await settled();
      const after=await state();
      if(JSON.stringify(before)!==JSON.stringify(after))console.log({before,after},before.slots,after.slots);
      L.assert(JSON.stringify(before)===JSON.stringify(after),'회전 중 두 기술과 재생 위치 보존 '+id+' '+a);
      const point=await page.evaluate(()=>{
        const b=document.querySelector('.sg-pair [data-step]').getBoundingClientRect();
        return DS.upright.toScreen(b.x+b.width/2,b.y+b.height/2);
      });
      await page.touchscreen.tap(...point);
      await page.waitForFunction(t=>document.querySelector('.sg-pair .sg-meter i').style.transform!==t,after.time);
      if(a===90)await page.evaluate(()=>{for(let j=0;j<6;j++)document.querySelector('.sg-pair [data-step]').click();});
      await shot(id+'-'+a);
    }
    await turn(0);
    await page.evaluate(()=>DS.ui.closeAll());
    await L.sleep(300);
  }
  L.assert(await page.evaluate(()=>!DS.skfx.stat.err),roster.length+'명 회전과 터치');
};
