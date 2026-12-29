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
  await shot('armor');
  await p.evaluate(()=>{const s=document.querySelector('.ny-info .sr-scroll');s.scrollTop=s.scrollHeight;});
  await shot('chance');await tap('.ny-info [data-close]');await tap('.sr-banner');
  A(await p.locator('[data-preview]').count()===1,'앞선 레이드 보상 보기 유지');
};
