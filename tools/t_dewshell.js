// 첫 이슬에 정화와 게이지가 오고 각성 때 받은 보호막은 치료를 멈춰도 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'tsunade');
  await require('./skill-replay')(page,shot,L,'tsunade',[5,7,10,13,16,19,21,23,26,29,32,36],(mark,labels)=>{
    if(mark===5)L.assert(labels[0]==='2명 회복'&&labels[1]==='2명 회복 · 3명 보호막','각성한 첫 박자에만 보호막');
    if(mark===23)L.assert(labels[0].includes('4회')&&labels[1].includes('7회'),'각성한 일곱 번째에 완쾌해 마지막에는 회복이 없음');
  });
};
