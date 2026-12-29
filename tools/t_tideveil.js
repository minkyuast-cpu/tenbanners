// 첫 파도에 얻은 보호막은 채널링 도중 움직여도 남아 있다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'unohana');
  await require('./skill-replay')(page,shot,L,'unohana',[5,8,11,14,17,20,23,26,30,34],(mark,labels)=>{
    if(mark===5)L.assert(labels.every(t=>t.includes('3명 보호막')),'첫 박자부터 아군 모두 보호');
    if(mark===23)L.assert(labels[0].includes('3회')&&labels[1].includes('6회'),'세 번 응급처치와 여섯 번 채널링');
  });
};
