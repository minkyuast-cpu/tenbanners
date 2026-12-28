// 집중 치료가 끝난 뒤 아군의 발걸음과 실제 행동 소모를 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'recoverygirl');
  await require('./skill-replay')(page,shot,L,'recoverygirl',[5,9,14,18,22,26,30,36],(mark,labels)=>{
    if(mark===22)L.assert(labels[0]==='2명 회복 · 3회'&&labels[1]==='2명 회복 · 4회','각성의 마지막 치료 직전');
    if(mark===26)L.assert(labels[0]==='2명 회복 · 3회'&&labels[1]==='2명 회복 · 5회','세 번과 다섯 번');
  });
};
