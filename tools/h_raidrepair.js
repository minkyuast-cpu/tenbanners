// 사설 저장을 읽지 않고, 가상 전당과 가방으로 첫날 정산과 재접속을 확인한다.
'use strict';
const A=require('assert').strict,D=require('./load')(),R=D.sunRaid,P=D.asura;
const fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');
const start=R.first+R.intro, now=R.first+3600000;
const champ=JSON.stringify(D.hallSnap(D.newSave('해','inf'),'h')),key='sun261227_2230';
const docs={};
for(const id of ['first','next','late']){
  const sun={key,c:champ,d:0,x:1,y:6,tick:45,hp:77,kind:0,act:start+1500000,at:now,
    joined:start-60000,dmg:350000,stop:start+1600000,win:1,prize:'slot_'+id};
  docs[id]={id,data:()=>({v:1,lv:{sun}}),sun};
}
// 시험용으로 고른 좌석을 사용한다. 실제 토벌의 식별자와 저장 표는 쓰지 않는다.
const tag=crypto.createHash('sha256').update(key+'|0|first|'+docs.first.sun.joined).digest('hex');
const code=fs.readFileSync(__dirname+'/../src/sunnet.js','utf8').replace(/tag === '[a-f0-9]{64}'\) firstSeat/,"tag === '"+tag+"') firstSeat");
const db={doc:p=>p.split('/')[1],collection:()=>({where:()=>({get:()=>({docs:Object.values(docs)})})}),
  runTransaction:f=>f({get:id=>docs[id],update:(id,data)=>Object.assign(docs[id].sun,data.lv.sun)})};
const DS={sunRaid:R,hallRow:D.hallRow,hallFam:D.hallFam,Online:{db,uid:'first',st:'ready'}};
class Clock extends Date {static now(){return now;}}
vm.runInNewContext(code,{DS,Date:Clock,crypto:crypto.webcrypto,TextEncoder,setTimeout,clearTimeout});
async function main(){
  const N=DS.sunNet;
  A.equal(R.cleared(await N.read()).winner.id,'first');
  docs.late.sun.dmg=401001;
  A.equal(R.cleared((await N.read()).reverse()).winner.id,'first');
  const a=docs.first;delete docs.first;
  A(R.cleared(await N.read()).unconfirmed);docs.first=a;
  A(!await N.claim(0,'slot_other',true));A(!await N.claim(0,'slot_first',false));
  docs.next.sun.claim=docs.next.sun.prize;
  A(!await N.claim(0,'slot_first',true));delete docs.next.sun.claim;
  A(await N.claim(0,'slot_first',true));A(await N.claim(0,'slot_first',true));
  A.equal(a.sun.claim,a.sun.prize);
  DS.Online.uid='next';A(!await N.claim(0,'slot_next',true));A(await N.claim(0,'slot_next',false));
  for(const state of ['bag','equipped','missing']){
    let s=D.newSave('바람','inf');const h=s.chars[s.hero];s.gold=1e8;
    A(P.grant(s));A(D.equip(s,h,P.id));s.sunClaimKey='slot_first';
    for(let i=0;i<15;i++)A(D.enhance(s,{ch:h.id,sl:'w'},()=>0).ok);
    if(state!=='equipped')D.unequip(s,h,'w');
    if(state==='missing')delete s.gear[P.id+'+15'];
    s=D.Save.read(JSON.stringify(s));A.equal(s.sunClaimKey,'slot_first');A(P.restore(s));
    const w=P.trueId+(state==='missing'?'':'+15');
    if(state==='equipped')A.equal(s.chars[s.hero].w,w);else A.equal(s.gear[w],1);
    A(s.lock[w]&&s.gh[w]);A(!P.has(s));A(P.owns(s,true));
    const stored=JSON.stringify(s);A(P.restore(s));A.equal(JSON.stringify(s),stored);
    A(P.owns(D.Save.read(stored),true));
  }
  console.log('PASS 당첨 좌석, 늦은 기록, 계정과 저장 대조, 중복 방지, 가방과 장착 +15, 실물 누락');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
