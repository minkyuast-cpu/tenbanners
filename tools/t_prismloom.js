'use strict';
module.exports=async(page,shot,L)=>{
  await require('./marked-volley')(page,L,'fern');
  await require('./skill-replay')(page,shot,L,'fern',[5,6,7,8,9,11,13,15,17,18,20,22,25],(m,t)=>{
    if(m===9)L.assert(t[0]==='4명 · 9타씩 · 4명 1칸 밀침','일반 아홉 타');
    if(m===18)L.assert(t[1]==='4명 · 24타씩 · 4명 1칸 밀침','각성 스물네 타');
  });
};
