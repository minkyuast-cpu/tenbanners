// 명단에서 빠진 사람도 잡도록 게임 쪽에서 출발해 기록과 기본·각성 두 기술을 대조한다.
'use strict';
const A=require('node:assert/strict'),D=require('./load')({checkKinds:true});
const progress=require('../docs/ultimate-progress.json'),solo=D.ultMotion.solo;
const ids=Object.keys(D.WI).sort();
A.ok(ids.length>=390,'위인 수');
A.deepEqual(D.WI_LIST.map(w=>w.id).sort(),ids,'위인 명단');
A.deepEqual(progress.map(p=>p.id).sort(),ids,'개별 작업 기록');
A.deepEqual(Object.keys(solo).sort(),ids,'각성 뒷동작');
A.equal(D.NOTES[0].ver,D.VERSION,'최신 공지');
for(const {id,cls,version} of progress){
  const w=D.WI[id],m=solo[id],notes=D.NOTES.filter(n=>n.ver===version);
  A.equal(w.cls,cls,id+' 병과');
  A.equal(notes.length,1,id+' 공지 '+version);
  // 예전 공지에는 성을 빼고 이름만 적은 줄도 있다. 한 글자 이름은 다른 말 속에서 찾지 않는다.
  const names=[w.n,...w.n.split(' ').filter(s=>s.length>=2)];
  A.ok(notes[0].items.some(([,line])=>names.some(n=>line.startsWith(n)||n.length>1&&line.includes(' '+n))),id+' 공지 내용 '+version);
  A.ok(typeof m.draw==='function'&&Number.isFinite(m.delay)&&m.delay>=0&&Number.isFinite(m.span)&&m.span>0,id+' 뒷동작');
  for(const aw of [false,true]){
    const key=D.wiUlt(id,aw),s=D.SKILLS[key],f=D.SKFX[key];
    A.ok(s&&s.ult&&s.wi===id&&!!s.wa===aw,key+' 기술 주인');
    A.ok(f&&f.own===1&&f.guest===id&&f.tier===(aw?5:4),key+' 전용 연출');
    A.ok(typeof f.cast==='function'&&typeof f.cancel==='function',key+' 시전과 중단');
    if(aw)A.ok(f.motion&&f.motion===D.awakeMotion(s),key+' 도감 동작');
  }
}
console.log('PASS 위인 '+ids.length+'명과 공지, 기본·각성 '+ids.length*2+'개');

// 첫 개별 연출과 재검수 기록을 분리한다. 선별만 한 사람은 배포 인원으로 세지 않는다.
const review=require('../docs/ultimate-impact.json'),todo=new Set(),checked=new Set();
A.equal(review.reviewed,ids.length,'전수 비교 인원');
for(const {id,focus} of review.findings){
  A.ok(D.WI[id]&&!todo.has(id)&&focus.trim(),id+' 재검수 근거');
  todo.add(id);
}
function mark(id){
  A.ok(todo.has(id)&&!checked.has(id),id+' 중복 또는 미등록');
  checked.add(id);
}
for(const item of review.releases){
  const note=D.NOTES.find(n=>n.ver===item.version);
  A.ok(note&&item.ids.length,item.version+' 재검수 공지');
  for(const id of item.ids){
    mark(id);
    A.ok(note.items.some(row=>row[1].includes(D.WI[id].n)),id+' 재검수 공지 내용');
  }
}
for(const {id,reason} of review.kept){
  mark(id);
  A.ok(reason.trim(),id+' 유지 사유');
}
console.log('PASS 재검수 배포 '+(checked.size-review.kept.length)+'명, 유지 '+review.kept.length+'명, 대기 '+(todo.size-checked.size)+'명');
