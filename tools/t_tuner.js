// 공격 강화가 끊기는 시각은 채널링의 끝과 다르다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'profx');
  await require('./skill-replay')(page,shot,L,'profx',[5,8,12,17,22,26,33],(t,labels)=>{
    if(t===26)L.assert(labels[0].includes('3회')&&labels[1].includes('5회'),'세 번과 다섯 번의 회복');
  });
};
