// 두 번과 네 번의 실제 회복에 맞춰 종이가 펼쳐지고, 보호막은 첫 순간부터 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'dukchun');
  await require('./skill-replay')(page,shot,L,'dukchun',[5,8,10,12,15,16,19,21,24,27,31],(t,labels)=>{
    if(t===5)L.assert(labels.every(s=>s==='2명 회복 · 3명 보호막'),'첫 회복과 보호');
    if(t===10)L.assert(!labels[0].includes('2회')&&labels[1].includes('2회'),'각성의 두 번째 회복');
    if(t===16)L.assert(labels[0].includes('2회')&&labels[1].includes('3회'),'마주 붙인 손과 세 번째 등불');
    if(t===21)L.assert(labels[1]==='2명 회복 · 4회 · 3명 보호막','각성의 네 번째 회복');
  });
};
