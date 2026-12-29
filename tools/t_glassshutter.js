'use strict';
module.exports=async(page,shot,L)=>{
  await require('./marked-volley')(page,L,'khun');
  await require('./skill-replay')(page,shot,L,'khun',[5,6,7,8,9,10,11,12,13,14,15,17,20,23],(m,t)=>{
    if(m===8)L.assert(t[0]==='4명 명중'&&t[1]==='4명 · 3타씩','각성 세 발');
    if(m===13)L.assert(t[0]==='4명 명중'&&t[1]==='4명 · 5타씩 · 4명 1칸 밀침','각성 마지막 두 발');
    if(m===15)L.assert(t[0]==='4명 · 2타씩 · 4명 1칸 밀침','기본 두 번째');
  });
};
