'use strict';
module.exports=async(page,shot,L)=>{
  await require('./marked-volley')(page,L,'kate');
  await require('./skill-replay')(page,shot,L,'kate',[5,6,7,8,9,10,11,12,14,16,17,19,21,25],(m,labels)=>{
    if(m===7)L.assert(labels[0]==='4명 명중'&&labels[1]==='4명 · 2타씩','첫 묶음');
    if(m===10)L.assert(labels[0]==='4명 · 4타씩 · 4명 1칸 밀침'&&labels[1]==='4명 · 4타씩','기본 네 타');
    if(m===16)L.assert(labels[1]==='4명 · 9타씩 · 4명 1칸 밀침','각성 아홉 타');
  });
};
