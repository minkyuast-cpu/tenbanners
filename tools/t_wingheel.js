// 공중에서 몸을 돌린 뒤 두 번째로 닿는 발. 구경에서는 울타리가 막아 두 번째 칸까지 밀리지 않는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./breach-replay')(page,L,{who:'endorsi',kind:'wingheel',range:5,countByTier:[1,2],pushByTier:[1,2]});
  await require('./skill-replay')(page,shot,L,'endorsi',[5,7,10,13,15,17,20,23],(n,t)=>{
    if(n===10)L.assert(t[0]==='5명 명중 · 1칸 밀침'&&t[1]==='5명 명중','다시 차기 전 '+t);
    if(n===20)L.assert(t[0]==='5명 명중 · 1칸 밀침'&&t[1]==='5명 · 2타씩 · 1칸 밀침','뒤축과 밀린 칸 '+t);
  });
};
