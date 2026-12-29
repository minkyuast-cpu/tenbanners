'use strict';
module.exports=async(page,shot,L)=>{
  await require('./surf-test')(page,L,'namor');
  await require('./skill-replay')(page,shot,L,'namor',[4,6,8,10,12,14,16,18,19,20,21,23,25,28,31],(mark,labels)=>{
    if(mark===21)L.assert(labels[0].includes('2타씩 · 4명 1칸 밀침')&&labels[1].includes('6타씩 · 4명 2칸 밀침'),'두 타와 여섯 타');
  });
};
