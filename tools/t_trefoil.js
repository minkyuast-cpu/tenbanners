// 기본과 각성에서 타수가 다른 세 칼. 다섯째 칸까지 막혀 있으면 밀림은 없다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./breach-replay')(page,L,{who:'soro',kind:'trefoil',range:4,countByTier:[9,27],pushByTier:[0,1]});
  await require('./skill-replay')(page,shot,L,'soro',[5,7,9,11,13,15,18,21],(n,t)=>{
    if(n===18)L.assert(t[0]==='4명 · 9타씩 · 4명 방어 약화'&&t[1]==='4명 · 27타씩 · 4명 방어 약화','실제 타수와 방어 약화 '+t);
  });
};
