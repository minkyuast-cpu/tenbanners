'use strict';
module.exports=async(page,shot,L)=>{
  await require('./surf-test')(page,L,'attuma');
  await require('./skill-replay')(page,shot,L,'attuma',[5,7,9,10,11,12,13,14,15,16,18,21,24],(mark,labels)=>{
    if(mark===15)L.assert(labels[0].includes('2타씩 · 4명 1칸 밀침')&&labels[1].includes('6타씩 · 4명 2칸 밀침'),'두 타와 여섯 타');
  });
};
