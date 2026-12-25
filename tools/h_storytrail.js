// node tools/h_storytrail.js — 지도의 물음과 답 (원고의 ask · ans 그대로) · 갈림길 바로 다음 화의 한마디 · 지금까지의 이야기
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
const s=D.newSave('주몽','arc');
const ask=new Set(),found=new Set(),far=new Set();
for(let id=1;id<=32;id++){
  const e=D.EP[id],unseen=D.storyTrail(s,id);
  A.ok(e.title&&e.ask.endsWith('?')&&e.ans,'원고 '+id);
  A.ok(unseen.ask===D.founderText(e.ask,s)&&unseen.before,'전투 전 '+id);
  A.equal(unseen.found,'','아직 모르는 답 '+id);
  if(id>1)A.ok(unseen.before.includes(D.founderText(D.EP[id-1].ans,s)),'앞 화의 답 '+id);
  if(id<32)A.deepEqual(D.storyTrail(s,id+1),{before:'',ask:'',found:''});
  s.cleared[id]=1;
  A.equal(D.storyTrail(s,id).found,D.founderText(e.ans,s));
  const now=D.storySoFar(s);A.ok(now);far.add(now);
  for(const line of [now,unseen.before,e.ask,e.ans]){A.doesNotMatch(line,/undefined|\{|위력|대장|—|–/);A.ok(line.length<=130,line);}
  // 뒤집히는 화보다 앞서 말하지 않는다
  if(id<7)A.doesNotMatch(now,/이천 년째/);
  if(id<12)A.doesNotMatch(now,/금실의 딸/);
  if(id<15)A.doesNotMatch(now,/하나 더 있었다/);
  if(id<20)A.doesNotMatch(now,/같은 얼굴/);
  if(id<28)A.doesNotMatch(now,/맹주였다/);
  ask.add(e.ask);found.add(e.ans);
}
A.equal(ask.size,32);A.equal(found.size,32);A.ok(far.size>=15);
A.equal(new Set(D.DRAMA_TITLES).size,32);
for(const id of [3,13,24]){
  const plain=D.storyTrail(s,id+1).before,seen=new Set([plain]);
  for(const k of ['a','b']){
    s.chs={k:D.cycKey(s),[id]:k};
    const snapshot=JSON.stringify(s);seen.add(D.storyTrail(s,id+1).before);
    A.equal(JSON.stringify(s),snapshot);
    s.chs.k='old';A.equal(D.storyTrail(s,id+1).before,plain);
  }
  A.equal(seen.size,3);
}
const split={cleared:{4:1,29:1}};
A.equal(D.storySoFar(split),'');A.equal(D.storyTrail(split,4).before,'');
A.equal(D.storyTrail(split,4).found,D.EP[4].ans);
A.equal(D.storyTrail(split,32).found,'');
console.log('PASS 물음 32, 답 32, 갈림 여섯, 건너뛴 화');
