// 한 번 쏘고 자리를 옮기는 기술. 게이지 소진과 손목의 약화는 각각의 사건을 따라간다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./blink-loss')(page,L,'makima','press','pressReturn',[[.16],[.54]]);
  await require('./skill-replay')(page,shot,L,'makima',[4,5,6,7,8,9,10,11,13,16,19,22],(mark,labels)=>{
    labels.forEach((t,i)=>{
      const hit=mark>=(i?10:7);
      L.assert(t.includes('1명 명중')===hit&&t.includes('1명 공격 약화')===hit,'첫 한 발 '+mark+' '+t);
    });
  });
};
