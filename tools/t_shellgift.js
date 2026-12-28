// 회복을 받지 않은 아군도 방어 강화 동안만 팔 보호대를 찬다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'anya');
  await require('./skill-replay')(page,shot,L,'anya',[5,8,12,17,22,26,33],(t,labels)=>{
    if(t===26)L.assert(labels[0].includes('2회')&&labels[1].includes('3회'),'두 번과 세 번의 회복');
  });
};
