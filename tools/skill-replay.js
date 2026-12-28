// 도감의 0.1초 버튼으로 같은 순간의 기본과 각성을 찍는다. 호출한 시험은 그때 보이는 판정도 읽을 수 있다.
'use strict';
module.exports=async function replay(page,shot,L,id,marks,inspect){
  await page.evaluate(id=>{
    const dialog=DS.skillPair(id);
    dialog.querySelector('.sg-pair [data-hold]').click();
  },id);
  let last=0;
  for(const mark of marks){
    L.assert(mark>last,'재생 순서 '+id);
    const frame=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;
    L.assert(frame.fit,'화면 너비 '+id+' '+mark);
    if(inspect)inspect(mark,frame.labels);
    await shot(id+'-'+mark);
  }
};
