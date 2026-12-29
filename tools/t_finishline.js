'use strict';
module.exports=async(page,shot,L)=>{
  await require('./sprint-check')(page,L,'hani');
  await require('./skill-replay')(page,shot,L,'hani',[5,7,9,10,12,14,15,16,18,20,22,24,26],(mark,labels)=>{
    if(mark===10)L.assert(labels[0].includes('4명 · 3타씩 · 4명 2칸 밀침'),'세 타와 밀기');
    if(mark===14)L.assert(labels[1].includes('4명 · 7타씩')&&!labels[1].includes('밀침'),'마지막 한 발 전');
    if(mark===15)L.assert(labels[1].includes('4명 · 8타씩 · 4명 2칸 밀침'),'여덟 타와 밀기');
  });
};
