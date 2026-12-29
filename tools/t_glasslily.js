'use strict';
module.exports=async(page,shot,L)=>{
  await require('./pierce-test')(page,L,'bam');
  await require('./skill-replay')(page,shot,L,'bam',[4,5,6,7,8,9,10,11,12,14,16,18,20,22,25,28],(mark,labels)=>{
    if(mark===10)L.assert(labels[0]==='5명 명중 · 5명 방어 약화'&&labels[1]==='5명 · 5타씩 · 5명 방어 약화','한 번과 다섯 번 찌르기');
  });
};
