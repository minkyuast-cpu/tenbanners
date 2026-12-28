'use strict';
module.exports=async(page,shot,L)=>{
  await require('./sword-replay')(page,L,'nightking');
  await require('./skill-replay')(page,shot,L,'nightking',[6,9,13,15,18,21,24,27,31,36],(mark,labels)=>{
    if(mark===36)L.assert(labels[0].includes('2타씩')&&labels[1].includes('6타씩'),'두 번 휘두르기와 여섯 번 깨기');
  });
};
