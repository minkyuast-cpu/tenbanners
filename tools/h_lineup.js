// 병과 10종, 한 자리씩 순서를 바꾼 720가지. 미리 본 삼합이 실제 출전과 같은지, 원래 저장이 그대로인지 확인한다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict');
const classes=Object.keys(D.CLASSES).filter(k=>!D.CLASSES[k].master);
let count=0;
const keys=new Set();
for (const k of classes) {
  const s=D.newSave('한가람',k);
  D.houseOpenN(s,9);D.mercTidy(s);D.pSync(s);
  const others=D.sortieCands(s);
  A.equal(others.length,9);
  others.forEach((ch,i)=>{ D.bearer(s,ch).L=1+i*10; });
  D.pSync(s);
  for (const a of others) for (const b of others) {
    if (a===b) continue;
    const before=JSON.stringify(s),ids=D.partyOrder(s,[s.hero,a.id,b.id]);
    const t=D.trioOfParty(s,ids);
    A.equal(JSON.stringify(s),before);
    const copy=JSON.parse(before);
    D.sortieSet(copy,[a.id,b.id]);
    A.deepEqual(t,D.trioOfSave(copy));
    A(t && D.trioInfo(t.key,t.st).pas.length);
    keys.add(t.key);count++;
  }
  const special=others[0], w=D.bearer(s,special), key=Object.keys(D.ASC)[0];
  w.tk=key;w.tz=1;
  const t=D.trioOfParty(s,[s.hero,special.id,others[1].id]);
  A.equal(t.solo,special.id);A.equal(t.st,4);
  A.equal(D.trioOfParty(s,[s.hero,others[1].id]),null);
}
A.equal(count,720);A.equal(keys.size,120);
console.log('PASS',count,'lineups,',keys.size,'trios, 10 solo cases');
