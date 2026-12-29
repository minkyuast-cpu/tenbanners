'use strict';
module.exports=async(page,shot,L)=>{
  await require('./pierce-test')(page,L,'shuri');
  await require('./skill-replay')(page,shot,L,'shuri',[5,7,9,11,13,16,18,20,22,24,26,28,31,35],(mark,labels)=>{
    if(mark===20)L.assert(labels[0]==='5명 · 4타씩 · 5명 방어 약화'&&labels[1]==='5명 · 7타씩','기본만 약화');
    if(mark===26)L.assert(labels[0]==='5명 · 4타씩 · 5명 방어 약화'&&labels[1]==='5명 · 9타씩 · 5명 방어 약화','각성의 마지막 한 발');
  });
};
