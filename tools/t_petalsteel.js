'use strict';
module.exports=async(page,shot,L)=>{
  await require('./sword-replay')(page,L,'byakuya');
  await require('./skill-replay')(page,shot,L,'byakuya',[5,9,14,18,21,26,31,38],(mark,labels)=>{
    if(mark===38)L.assert(labels[0].includes('12타씩')&&labels[1].includes('48타씩'),'타수');
  });
};
