// 작은 세로 화면에서 문장이 제목을 덮던 경우. 실제 저장과 모의 계정 줄을 함께 놓고 회전한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert, wait=L.sleep, ev=f=>p.evaluate(f);
  async function check(label,w,h,capture){
    await p.setViewportSize({width:w,height:h});
    await wait(350);
    const a=await ev(()=>{
      const root=document.querySelector('#s-title'), q=s=>root.querySelector(s), box=s=>q(s).getBoundingClientRect();
      const head=box('.title-top'), logo=box('.logo > .lg-ko'), sub=box('.logo-sub');
      const top=q('.title-top'), crest=getComputedStyle(top,'::before'), style=getComputedStyle(top);
      const inset=parseFloat(style.paddingTop), y=logo.top-head.top;
      const crown=crest.display!=='none', vertical=innerHeight>=innerWidth;
      const buttons=[...root.querySelectorAll('#btnCont,#btnNew,.phone-tools button')];
      return {
        y, center:Math.abs(logo.left+logo.width/2-head.left-head.width/2),
        gap:y-inset-(crown?parseFloat(crest.height):0), crown,
        fits:logo.left>=head.left+10 && logo.right<=head.right-10 && sub.top>=logo.bottom+4 &&
          sub.left>=head.left && sub.right<=head.right+1 && root.scrollWidth<=root.clientWidth+1,
        room:!vertical || (inset>=18 && (!crown || crest.position==='static')),
        visible:buttons.every(b=>{const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1&&r.left>=0&&r.right<=innerWidth+1;}),
        foot:box('.title-note').bottom, phone:!!q('.phone-tools')
      };
    });
    if(capture)await shot(label);
    A(a.gap>=4&&a.room&&a.fits&&a.center<1&&a.visible,label+' '+JSON.stringify(a));
    if(a.phone&&h>=w)A(a.foot<=h-13,'저장 안내가 아래 테두리 안에 있다');
    if(w===360&&h===697)A(a.crown&&a.y>=48,'금빛 문장 아래에 제목이 온다');
    return a.y;
  }
  await p.waitForSelector('#btnNew');await wait(2450);
  const start=await check('new',360,697,true);
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await p.reload();await p.waitForSelector('#btnCont');await wait(2400);
  const hasSize=await p.locator('#s-title [data-phone=size]').count();
  if(hasSize){
    // 계정 접근 없이 로그인한 화면의 높이와 단추 구성을 재현한다.
    await ev(()=>{
      let bar=document.getElementById('fbAcct');
      if(!bar){bar=document.createElement('div');bar.id='fbAcct';document.querySelector('#s-title .tver').before(bar);}
      bar.className='fb-acct';
      bar.innerHTML='<span class="fb-who"><span><b>모험가 님</b><small>Google 계정으로 클라우드에 저장합니다</small></span></span><button class="btn small fb-mail">우편함</button><button class="btn small">로그아웃</button>';
      dispatchEvent(new Event('appinstalled'));
    });
    await p.locator('#s-title [data-phone=size]').tap();await wait(3000);
    A(await ev(()=>!!document.fullscreenElement),'전체화면 진입');
  }
  const cont=await check('continue',360,697,true);
  A(Math.abs(start-cont)<1,'이어하기와 전체화면 전환 뒤에도 제목 위치 유지');
  const before=await check('short',390,735), after=await check('tall',390,736);
  A(Math.abs(before-after)<2,'높이 735와 736 사이에서 제목이 튀지 않는다');
  const low=await check('compact',360,610), high=await check('crest',360,611);
  A(Math.abs(low-high)<2,'금빛 문장이 처음 보일 때도 제목 위치 유지');
  for(const [w,h] of [[320,568],[360,640],[390,844],[844,390],[568,320],[412,915]]){
    await check(w+'x'+h,w,h,true);
  }
  if(hasSize){await ev(()=>document.exitFullscreen());await wait(350);}
  await check('return',360,697);
  await p.locator('#btnCont').tap();
  await p.waitForSelector('#s-game:not([hidden])');
  A(await ev(()=>!!DS.G.save),'이어하기로 게임 복귀');
};
