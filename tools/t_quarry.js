'use strict';
module.exports=async(page,shot,L)=>{
  await require('./sword-replay')(page,L,'tien');
  await require('./skill-replay')(page,shot,L,'tien',[6,10,13,16,19,22,24,29,34],(mark,labels)=>{
    if(mark===34)L.assert(labels[0].includes('4타씩')&&labels[1].includes('8타씩'),'기공포와 밀침');
  });
};
