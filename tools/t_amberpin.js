'use strict';
module.exports=async(page,shot,L)=>{
  await require('./plate-test')(page,L,'hippocrates','mon');
  await require('./skill-replay')(page,shot,L,'hippocrates',[2,5,9,13,17,21,25,31],(mark,labels)=>{
    if(mark===31)L.assert(labels[0].includes('2명 회복')&&!labels[0].includes('방어')&&
      labels[1].includes('3명 방어 강화'),'회복과 꽃 방패');
  });
};
