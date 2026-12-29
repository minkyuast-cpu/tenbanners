'use strict';
module.exports=async(page,shot,L)=>{
  await require('./sprint-check')(page,L,'zenitsu');
  await require('./skill-replay')(page,shot,L,'zenitsu',[4,5,6,7,8,10,12,14,16,18,22],(mark,labels)=>{
    if(mark===6)L.assert(labels[0].includes('4명 2칸 밀침'),'첫 발도');
    if(mark===10)L.assert(labels[1].includes('4명 · 6타씩 · 4명 2칸 밀침'),'여섯 번 베고 밀기');
  });
};
