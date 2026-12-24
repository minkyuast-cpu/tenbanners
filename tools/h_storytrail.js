// node tools/h_storytrail.js
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
const s=D.newSave('주몽','arc');
const ask=new Set(),found=new Set();
for(let id=1;id<=32;id++){
  const unseen=D.storyTrail(s,id);
  A.ok(unseen.ask.endsWith('?') && unseen.before, '전투 전 '+id);
  A.equal(unseen.found,'');
  if(id<32)A.deepEqual(D.storyTrail(s,id+1),{before:'',ask:'',found:''});
  s.cleared[id]=1;
  const page=D.storyTrail(s,id);
  A.ok(page.found.length>=14 && page.found.length<=62 && page.found!==page.before,id);
  A.ok(D.storySoFar(s));
  for(const line of [D.storySoFar(s),page.before,page.ask,page.found]) A.doesNotMatch(line,/undefined|\{|위력|대장|—|–/);
  if(id<=4)A.match(D.storySoFar(s),/맹주.*북쪽 문.*윤슬.*동생.*해준/);
  if(id<4)A.doesNotMatch(D.storySoFar(s),/나루|옥분|목소리를 파는/);
  A.doesNotMatch(D.storySoFar(s),/맞바꾸|새 전민동|부고|6분간|장례 방송/);
  if(id<7)A.doesNotMatch(D.storySoFar(s),/성심당/);
  if(id<27)A.doesNotMatch(D.storySoFar(s),/왕이 보낸 부하/);
  ask.add(page.ask);found.add(page.found);
}
A.equal(ask.size,32);A.equal(found.size,32);
for(const [id,a,b] of [[3,/길 안내/,/짐꾼/],[13,/깃대/,/노래/],[24,/막내/,/번갈아/]]){
  for(const k of ['a','b']){
    s.chs={k:D.cycKey(s),[id]:k};
    const snapshot=JSON.stringify(s),clue=D.storyTrail(s,id+1).before;
    A.match(clue,k==='a'?a:b);A.doesNotMatch(clue,k==='a'?b:a);
    A.equal(JSON.stringify(s),snapshot);
    s.chs.k='old';A.equal(D.storyTrail(s,id+1).before,D.storyTrail(s,id).found);
  }
}
const split={cleared:{4:1,29:1}};
A.equal(D.storySoFar(split),'');A.equal(D.storyTrail(split,4).before,'');
A.ok(D.storyTrail(split,4).found.includes('배표'));
A.equal(D.storyTrail(split,32).found,'');
console.log('PASS 32 questions, 32 discoveries, six choices, skipped chapters and old saves');
