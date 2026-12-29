// 기본 네 타와 각성 열 타. 각성도 구경의 울타리 앞에서는 한 칸만 밀린다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./breach-replay')(page,L,{who:'tanjiru',kind:'sawtooth',range:5,countByTier:[4,10],pushByTier:[1,2]});
  await require('./skill-replay')(page,shot,L,'tanjiru',[5,7,8,9,10,12,14,21],(n,t)=>{
    if(n===8)L.assert(t[0]==='5명 · 2타씩'&&t[1]==='5명 · 8타씩','두 톱날이 엇갈리는 중 '+t);
    if(n===9)L.assert(t[0]==='5명 · 3타씩'&&t[1]==='5명 · 10타씩 · 1칸 밀침','각성 돌진만 끝남 '+t);
    if(n===10)L.assert(t[0]==='5명 · 4타씩 · 1칸 밀침'&&t[1]==='5명 · 10타씩 · 1칸 밀침','두 돌진이 끝남 '+t);
  });
};
