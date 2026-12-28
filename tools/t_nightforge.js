'use strict';
module.exports=async(page,shot,L)=>{
  await require('./sword-replay')(page,L,'jinwoo');
  await require('./skill-replay')(page,shot,L,'jinwoo',[5,12,16,21,25,29,33,38],(mark,labels)=>{
    if(mark===38)L.assert(labels[0].includes('4타씩')&&labels[1].includes('9타씩'),'타수');
  });
};
