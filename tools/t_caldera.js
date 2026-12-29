'use strict';
module.exports=async(page,shot,L)=>{
  await require('./plate-test')(page,L,'jogo','mag');
  await require('./skill-replay')(page,shot,L,'jogo',[3,6,9,13,16,19,22,26],(mark,labels)=>{
    if(mark===26)L.assert(labels[0].includes('8타씩')&&labels[1].includes('12타씩'),'용암과 별똥');
  });
};
