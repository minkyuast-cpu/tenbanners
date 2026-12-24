// node tools/h_tower.js
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
const s=D.newSave('안개','arc');
D.G=D.G||{};D.G.save=s;
const props=lines=>lines.filter(l=>l.parcel).map(l=>l.parcel);
const after=id=>D.scn(id).outro;
for(const a of ['a','b','']) for(const b of ['a','b','']) for(const k of ['a','b','']){
  s.chs={k:D.cycKey(s),3:a,13:b,24:k};
  const before=JSON.stringify(s);
  A.ok(props(after(1)).includes('ticket'));
  const text=ls=>ls.map(l=>l.t||l).join(' ');
  A.match(text(after(1)),/전투민족.*전민동.*당기시오/);
  A.match(text(D.LORE.ending),/칼국수.*그록.*당기시오.*누나의 운동화/);
  A.deepEqual(props(D.scn(9).intro),['lostShoe']);
  A.ok(props(D.LORE.ending).includes('tiedPair'));
  A.match(text(D.scn(24).intro),/대전역에서 세 번째 종/);
  A.match(text(after(30)),/가짜 종.*뒷칸이 사라졌다/);
  A.equal(props(D.scn(15).intro)[0],'lock');
  A.deepEqual(props(D.scn(22).intro).slice(0,3),['ticket','reverse','reverse']);
  const solo=k==='a';
  A.equal(text(after(25)).includes('누나, 뒷칸 끈 풀게.'),!!k);
  A.deepEqual(props(after(25)),k?(solo?['frost','frost']:['windows','windows']):['reverse']);
  A.deepEqual(props(after(29)),k?[solo?'rub':'panes','torn','torn']:['reverse','torn','torn']);
  A.equal(props(D.scn(32).intro)[0],'lock');
  A.deepEqual(props(after(18)),['vigil','vigil','vigil']);
  A.deepEqual(props(D.scn(24).intro),['welcome','welcome','welcome']);
  A.ok(props(D.LORE.ending).includes('breakfast'));
  A.deepEqual(props(after(32)),['welcome',k?(solo?'palm':'lastLight'):'ticket','tiedPair','freed']);
  A.equal(after(32).filter(l=>l.rollCall).length,1);
  A.deepEqual(props(D.LORE.ending).filter(x=>x==='steps'||x==='mail'),k?[solo?'steps':'mail']:[]);
  A.equal(JSON.stringify(s),before);
}
s.chs={k:'지난 세대',24:'a'};
A.deepEqual(props(after(32)),['welcome','ticket','tiedPair','freed']);
const lines=after(32), before=JSON.stringify(lines);
const pair={from:1,to:2}, donor={name:'가람'}, saved={ch:'z',name:'새벽',hp:1};
const sim={fin:{gen:1},result:'win',byId:{1:donor,2:saved}};
const sv={chars:{z:{}}};
const roll=(a=pair,loss=false)=>D.airRoll(sv,sim,a,lines,loss);
const reply=loss=>roll(pair,loss).find(l=>l.parcel==='herb');
const set=new Set();
for(const cls of ['arc','mag','inf','pike','mar','mon','cav','sha','cle','fly']){
  sv.chars.z.cls=cls;const l=reply();
  A.equal(l.w,saved.name);A.ok(l.t.includes(donor.name));set.add(l.t);
  A.equal(roll().length,lines.length);A.match(reply(true).t,/먼저 간/);
}
A.equal(set.size,10);A.equal(roll(null),lines);A.equal(roll({from:2,to:2}),lines);
donor.dead=true;A.match(reply(true).t,/네 이름/);
saved.dead=true;A.equal(roll(),lines);saved.dead=false;
sim.result='lose';A.equal(roll(),lines);sim.result='win';
sim.fin.gen=2;A.equal(roll(),lines);A.equal(JSON.stringify(lines),before);
console.log('PASS 27 routes, old save, 10 replies, losses, next generation and replay');
