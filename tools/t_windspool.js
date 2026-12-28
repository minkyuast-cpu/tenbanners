'use strict';
module.exports=async(page,shot,L)=>{
  await require('./sword-replay')(page,L,'naruto');
  await require('./skill-replay')(page,shot,L,'naruto',[6,9,13,15,18,21,24,27,31,36],(mark,labels)=>{
    if(mark===36)L.assert(labels[0].includes('4타씩')&&labels[1].includes('16타씩'),'네 번과 열여섯 번의 손목 풀기');
  });
};
