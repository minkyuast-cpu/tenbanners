// 속공 한 장과 여진 네 장의 접촉과 약화 시점.
'use strict';
module.exports=async(page,shot,L)=>{
  const times=[0,1,2,3].map(j=>1.29*(.04+.96*j/3));
  await require('./blink-loss')(page,L,'chrollo','folio','folioSew',[[.08],times]);
  await require('./skill-replay')(page,shot,L,'chrollo',[4,5,6,7,9,10,13,14,17,18,22,25],(mark,labels)=>{
    labels.forEach((t,i)=>{
      const n=(i?[6,10,14,18]:[6]).filter(k=>mark>=k).length;
      L.assert((!n||t.includes(n===1?'1명 명중':n+'연타'))&&t.includes('1명 공격 약화')===(mark>=(i?18:6)),'판정 '+mark);
    });
  });
};
