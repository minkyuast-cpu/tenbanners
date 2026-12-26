// node tools/h_storytrail.js — 지도의 물음과 답 (원고의 ask · ans 그대로) · 갈림길 바로 다음 화의 한마디 · 지금까지의 이야기
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
const s=D.newSave('주몽','arc');
const gone=new Set(),ask=new Set(),found=new Set(),far=new Set();
for(let id=1;id<=32;id++){
  const e=D.EP[id],unseen=D.storyTrail(s,id);
  A.ok(e.title&&e.ask.endsWith('?')&&e.ans,'원고 '+id);
  A.ok(unseen.ask===D.founderText(e.ask,s)&&unseen.before,'전투 전 '+id);
  A.equal(unseen.found,'','아직 모르는 답 '+id);
  // 입구의 지난 이야기는 방금 있었던 일이다. 물음과 답은 되풀이하지 않고, 화마다 다르다
  if(id>1){A.ok(!unseen.before.includes(D.EP[id-1].ask),'물음을 되풀이한다 '+id);A.ok(!gone.has(unseen.before),'같은 글 '+id);gone.add(unseen.before);}
  A.equal(unseen.label,id===1?'전민동 회관':({8:'2막 두 개의 탑',21:'3막 꺼진 세계',29:'4막 돌아가는 길'})[id]||'지난 이야기','막을 여는 화 '+id);
  if(id<=7)A.doesNotMatch(unseen.before,/이천 년째/);if(id<=20)A.doesNotMatch(unseen.before,/왕이 되/);if(id<=28)A.doesNotMatch(unseen.before,/기다린 사람은 맹주/);
  if(id<32){const next=D.storyTrail(s,id+1);A.deepEqual([next.before,next.ask,next.found],['','','']);}
  s.cleared[id]=1;
  A.equal(D.storyTrail(s,id).found,D.founderText(e.ans,s));
  const now=D.storySoFar(s);A.ok(now);far.add(now);
  for(const line of [now,unseen.before,e.ask,e.ans]){A.doesNotMatch(line,/undefined|\{|위력|대장|—|–/);A.ok(line.length<=130,line);}
  // 뒤집히는 화보다 앞서 말하지 않는다
  if(id<7)A.doesNotMatch(now,/이천 년째/);
  if(id<12)A.doesNotMatch(now,/금실의 딸/);
  if(id<15)A.doesNotMatch(now,/하나 더 있었다/);
  if(id<20)A.doesNotMatch(now,/같은 얼굴|왕이었다/);
  if(id<28)A.doesNotMatch(now,/맹주였다/);
  ask.add(e.ask);found.add(e.ans);
}
A.equal(ask.size,32);
// 막 넷이 서른두 화를 빈틈없이 나눈다
A.deepEqual(D.ACTS.map(x=>[x.a,x.z]),[[1,7],[8,20],[21,28],[29,32]]);D.ACTS.forEach(x=>A.ok(x.n&&x.q.endsWith('?')&&x.r));A.equal(found.size,32);A.ok(far.size>=15);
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
// 「여기까지의 이야기」: 화마다 글이 있고, 갈림길과 옛 저장에서도 한 번만, 뒤집히는 일을 먼저 말하지 않는다
{
  const t=D.newSave('주몽','arc');t.founder='다온';const all=new Set();
  A.ok(!D.taleDue(t,1));A.ok(!D.taleDue(t,2),'앞 화를 안 깼다');
  for(let id=2;id<=32;id++){
    t.cleared[id-1]=1;A.ok(D.taleDue(t,id),'옛 저장 '+id);A.ok(!D.taleDue(t,id-1),'이미 깬 화 '+id);
    for(const c of ['','a','b']){
      t.chs=c?{k:D.cycKey(t),3:c,13:c,24:c}:undefined;const snap=JSON.stringify(t),line=D.taleText(t,id);A.equal(JSON.stringify(t),snap,'읽기만 한다');
      A.doesNotMatch(line,/undefined|\{|김철수|위력|대장|—|–/);A.ok(line.length>=120&&line.length<=330,id+' '+line.length+' '+line);
      if(id<=7)A.doesNotMatch(line,/혼자 서 있다/);if(id<=12)A.doesNotMatch(line,/금실/);if(id<=20)A.doesNotMatch(line,/얼굴이 같은/);if(id<=28)A.doesNotMatch(line,/기다린 사람이 맹주/);
      all.add(line);
    }
  }
  A.equal(all.size,31+29*2,'화마다 · 갈림마다 다르다 '+all.size);
  // 방금 깬 갈림길 화에서는 고른 답이 그 화의 이야기 뒤에 온다
  for(const c of [3,13,24]){const v=D.newSave('주몽','arc');for(let i=1;i<=c;i++)v.cleared[i]=1;v.chs={k:D.cycKey(v),[c]:'a'};const line=D.taleText(v,c+1);A.ok(line.indexOf(D.TALE.ep[c])>=0&&line.indexOf(D.TALE.ep[c])<line.indexOf(D.TALE.pick[c][1]),'갈림길 '+c);}
  D.taleSeen(t);A.ok(!D.taleDue(t,32));A.equal(t.seen.tale,D.TALE.rev);D.TALE.rev++;A.ok(D.taleDue(t,32),'이야기를 또 고치면 다시 한 번');D.TALE.rev--;
}
// 막간의 자리: at 은 그 화와 다음 화 사이. 19 · 20화 뒤는 비운다. 게임 말은 안내 줄(전장 메모)에만
D.LORE.campAll.forEach(c=>{const w=c.when||{};if(w.at!=null){A.equal(w.at,w.cleared,c.id);A.ok(w.at!==19&&w.at!==20,c.id);}
  if(Object.getOwnPropertyDescriptor(c,'lines').get)return;const memo=(D.say('memo','')||{}).w;
  c.lines.forEach(l=>{const t=typeof l==='string'?l:l.t||'';if(!l.w||l.w!==memo)A.doesNotMatch(t,/Lv|\d단|합일|모집권/,c.id+' '+t);});});
[3,18,19,20,24,27,28].forEach(n=>A.ok(D.LORE.campHush[n],'쉬는 이야기를 안 꺼내는 자리 '+n));
console.log('PASS 물음 32, 답 32, 갈림 여섯, 건너뛴 화');
