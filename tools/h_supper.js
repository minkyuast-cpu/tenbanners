// 첫 주문을 저장한 부대로 실제 세대교체를 거쳐 두 길의 식당까지 걷는다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict');
const ids=['seongdol','dalma','narae','haesol','baram','nol','bitna','onyu','byeol','muyeong'];
const seen=new Set();
for (const wi of ids) {
  const hero=D.WI[wi], s=D.newSave('한가람',wi==='nol'?'inf':'arc');
  D.recruitHero(s,null,{wi});
  const before=JSON.stringify(s);
  const p=D.mealOrder(s,D.scn(1),''), pair=D.mealOrder(s,D.scn(2),'');
  A.equal(p.name,hero.n); A.equal(p.w,wi); A.equal(p.c,hero.cls); A.equal(p.k,p.c);
  A.equal(pair.mate,'c'+s.hero); A.equal(pair.to,'한가람'); A.notEqual(pair.ask,p.ask);
  A.equal(JSON.stringify(s),before);
  seen.add(p.k);
  s.firstMeal={g:p.g,k:p.k,c:p.c,wi:p.w};
  for (let n=1;n<=30;n++)s.cleared[n]=1;
  for (const reverse of [false,true]) {
    const t=D.Save.read(JSON.stringify(s));
    A.equal(D.egStart(t).g,2);
    D.egRunAuto(t);
    A(!D.egPassOn(t)); A(D.r2Pick(t,reverse));
    const label=D.mealMemory(t);
    A(label.startsWith(hero.n+'의 '));
    A.equal(D.springChapter(t,1),null);
    for (let i=1;i<=30;i++) {
      const x=D.nextScn(t), out=D.applyClear(t,x);
      D.journeyWin(t,x,{mode:'scn',result:'win',t:21},out);
      A.equal(out.eg.n,i);
      if ([1,20,30].includes(i)) A(JSON.stringify(D.springChapter(t,i)).includes(label));
    }
    const saved=D.Save.read(JSON.stringify(t));
    A.deepEqual(saved.firstMeal,s.firstMeal);
    A.equal(D.mealMemory(saved),label);
  }
}
A.equal(seen.size,10);
console.log('PASS 10 classes, 20 successions, 600 clears');
