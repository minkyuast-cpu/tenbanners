// 왕진의 두 박자가 서로 다르고, 보호막은 각성의 첫 박자에 이미 전해진다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'leorio');
  await require('./skill-replay')(page,shot,L,'leorio',[5,6,8,10,11,13,14,15,17,19,21,23,26,29],(mark,labels)=>{
    if(mark===6)L.assert(labels[0]==='2명 회복'&&labels[1]==='2명 회복 · 3명 보호막','두 환자와 보호막 세 개');
    if(mark===11)L.assert(labels[0].includes('2회')&&!labels[1].includes('2회'),'기본이 먼저 붕대를 묶는다');
    if(mark===15)L.assert(labels[1]==='2명 회복 · 2회 · 3명 보호막','두 번째에 주먹이 닿는다');
  });
};
