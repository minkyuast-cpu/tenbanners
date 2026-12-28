// 약을 나눈 시각과 실제로 도움을 받은 동료를 대조한다. 남은 약은 받은 이의 보호막을 따라야 한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'seolhwa');
  await require('./skill-replay')(page,shot,L,'seolhwa',[5,7,9,12,15,17,20,22,24,26,29,32],(mark,labels)=>{
    if(mark===5)L.assert(labels[0]==='2명 회복'&&labels[1]==='2명 회복 · 3명 보호막','각성한 첫 박자에만 보호막');
    if(mark===22)L.assert(labels[0]==='2명 회복 · 3회'&&labels[1]==='2명 회복 · 4회 · 3명 보호막','세 번과 네 번');
  });
};
