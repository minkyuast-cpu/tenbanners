// 새해 공지 바로 밑에서 지난 토벌의 결과도 계속 열 수 있다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert,tap=async q=>{await p.locator(q).last().tap({timeout:8500});await L.sleep(440);};
  await L.sleep(1450);await p.evaluate(()=>document.fonts.ready);
  await shot('title');
  A(await p.evaluate(()=>{
    const b=document.querySelector('.ny-banner'),s=document.querySelector('.sr-banner');
    if(!b||!b.textContent.includes('양의 해')||b.nextElementSibling!==s)return false;
    return [b,s].every(o=>{
      const r=o.getBoundingClientRect();
      return r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight&&o.scrollWidth<=o.clientWidth+1&&o.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
    })&&b.getBoundingClientRect().bottom<=s.getBoundingClientRect().top+1;
  }),'공지 순서와 두 안내의 터치 영역');
  await tap('.ny-banner');await shot('notice');
  A(await p.evaluate(()=>{
    const o=document.querySelector('.ny-info'),s=o.querySelector('.sr-scroll'),rows=[...s.querySelectorAll('tbody tr')],t=s.textContent;
    return !/늑대|발톱|탈을|파괴|탐욕의 대가/.test(t)&&s.querySelectorAll('.ny-gifts canvas').length===2&&['2027년 1월 1일','붉은 양의 해','한빛탑','소원 끈','두 뿔','21:30','22:00','22:30','기여도','5분','10%만','신년복주머니 장비 설명','갑옷','강화 단계만 +0','성공률비용일반真','보호 부적','사냥으로','真신년복주머니'].every(k=>t.includes(k))&&
      rows.length===9&&rows.every((r,i)=>[...r.cells].map(c=>c.textContent).join('/')===['+'+i,i?90-10*i+'%':'수령',i?(i+1)+'만':'무료',i+2+'배',i+3+'배'].join('/'))&&
      s.scrollWidth<=s.clientWidth+1&&DS.sunRaid.entry().indexOf('data-bellnotice')>=0&&DS.sunRaid.entry().indexOf('data-bellnotice')<DS.sunRaid.entry().indexOf('data-sunentry');
  }),'일정, 수령과 단계별 강화 비용, 두 종류 아홉 단계 배율, 전당의 순서');
  await p.evaluate(()=>document.querySelector('.ny-gifts').scrollIntoView({block:'start'}));
  A(await p.evaluate(()=>{
    const items=[...document.querySelectorAll('.ny-gifts .ny-armor')];
    return items.length===2&&items.every((item,i)=>{
      const opts=item.querySelector('.pouch-opts');
      return item.querySelector('canvas')&&item.querySelector('.ny-item b').textContent===(i?'真':'')+'신년복주머니 +0'&&
        item.querySelector('.ny-item>span').textContent===(i?'돌림판 1등':'1등 외 참가자')&&
        opts.querySelector('.pouch-label').textContent==='착용 옵션'&&opts.querySelector('.pouch-gain').textContent==='부대 사냥 골드 '+(2+i)+'배'&&
        opts.querySelector('.pouch-loss').textContent==='착용자 최대 HP −90% (10%만 남음)'&&
        [item,...item.querySelectorAll('div')].every(el=>el.scrollWidth<=el.clientWidth+1);
    });
  }),'각 갑옷의 이름, 대상, 부대 이득과 착용자 손실을 같은 장비 안에 표시');
  await shot('armor');
  if(process.env.TURN){
    await p.evaluate(()=>DS.upright.fake(90));await p.setViewportSize({width:844,height:390});await L.sleep(600);
    A(await p.evaluate(()=>DS.upright.on()===90&&innerWidth===390&&[...document.querySelectorAll('.ny-armor')].every(el=>el.scrollWidth<=el.clientWidth+1)),'가로 회전 때도 세로 구도 유지');
    await shot('turn');
    await p.evaluate(()=>DS.upright.fake(0));await p.setViewportSize({width:390,height:844});await L.sleep(550);
  }
  await p.evaluate(()=>{const s=document.querySelector('.ny-info .sr-scroll');s.scrollTop=s.scrollHeight;});
  await shot('chance');await tap('.ny-info [data-close]');await tap('.sr-banner');
  A(await p.locator('[data-preview]').count()===1,'앞선 레이드 보상 보기 유지');
};
