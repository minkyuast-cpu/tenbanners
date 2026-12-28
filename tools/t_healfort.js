// 첫 회복에서 받은 보호막이 마지막 치료 전에 이미 보이는지 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'byunggu');
  await require('./skill-replay')(page,shot,L,'byunggu',[5,7,9,12,15,17,20,22,24,26,29,32],(mark,labels)=>{
    if(mark===5)L.assert(labels.every(t=>t==='2명 회복 · 3명 보호막'),'두 기술 모두 첫 박자에 보호막');
    if(mark===22)L.assert(labels[0]==='2명 회복 · 2회 · 3명 보호막'&&labels[1]==='2명 회복 · 5회 · 3명 보호막','두 번과 다섯 번');
  });
};
