// 두 번과 네 번의 실제 타격, 마지막에 옮겨 간 칸, 공격을 낮춘 걸쇠를 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./blink-loss')(page,L,'mystique','mirrorscale','mirrorFan',[[.505,1.01],[.171,.342,.513,.684]]);
  await require('./skill-replay')(page,shot,L,'mystique',[5,7,8,10,12,15,17,19,22,25],(mark,labels)=>{
    labels.forEach((t,i)=>{
      const n=(i?[7,8,10,12]:[10,15]).filter(k=>mark>=k).length;
      L.assert((!n||t.includes(n===1?'1명 명중':n+'연타'))&&t.includes('1명 공격 약화')===(mark>=(i?12:15)),'판정 '+mark);
    });
  });
};
