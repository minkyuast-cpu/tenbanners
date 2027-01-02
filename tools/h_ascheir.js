// 8.9.56 혼자 초월: 11단이던 맹주가 죽으면 뒤를 이은 맹주는 10단 Lv10 에서 혼자 다시 11단이 된다
//   새로 죽은 경우 · 표시(asT · asU)가 없는 옛 저장 · 연대기가 잘린 저장 · 거듭 죽는 경우 · 살아서 넘긴 경우 · 셋이 하는 초월은 그대로
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
const B=(s,c)=>c.id===s.hero?c.ps:D.bearer(s,c),hero=s=>s.chars[s.hero],rt=s=>D.fixSave(JSON.parse(JSON.stringify(s)));
function mk(cls){const s=D.newSave('첫걸음',cls||'inf');D.houseOpenN(s,10);D.charList(s).forEach(c=>{const b=B(s,c);b.L=100;b.fz=1;c.L=100;});D.pSync(s);return s;}
function trio(s){const c=D.ascCands(s),h=c.find(x=>x.role==='hero'),o=c.filter(x=>x.cls!==h.cls);return [h.key,o[0].key,o[1].key];}
function die(s){hero(s).down=true;D.linSettle(s,'시험터');A.ok(hero(s).vac);const r=D.linSucceed(s,s.hero,null,{rnd:()=>0.3});A.ok(r&&!hero(s).vac);return s;}
const up=(s,L)=>{const w=D.heroPs(s);w.fz=1;w.L=L;hero(s).L=L;D.pSync(s);return s;};
// 초월한 적이 없으면 이을 것도 없다
let s=mk();A.equal(D.ascHeir(s),null);die(s);up(s,100);A.equal(D.ascHeir(s),null);A.equal(D.ascendHeir(s),null);
// 셋이 초월 → 죽음 → 후계
s=mk();A.ok(D.ascend(s,trio(s)));const tk=D.heroPs(s).tk,old=hero(s).pid,oldCls=hero(s).cls;A.equal(D.ascHeir(s),null);      // 11단 자신은 해당 없음
die(s);A.ok(!D.ascOk(D.heroPs(s)));A.notEqual(hero(s).pid,old);
up(s,99);let H=D.ascHeir(s);A.ok(H&&!H.ok&&H.why);A.equal(D.ascendHeir(s),null);A.equal(D.ascProg(s).heir.ok,false);
up(s,100);H=D.ascHeir(s);A.ok(H.ok);if(hero(s).cls===oldCls)A.equal(H.tk,tk);A.ok(H.tk.split('+').includes(hero(s).cls));
const before=rt(s),n=D.charList(s).length,shut=D.fzShutList(s).length,live=s.mercs.length;
let w=D.ascendHeir(s);A.ok(w&&D.ascOk(w));A.equal(w.L,101);A.equal(hero(s).L,101);A.equal(hero(s).tk,H.tk);
A.equal(D.charList(s).length,n);A.equal(D.fzShutList(s).length,shut);A.equal(s.mercs.length,live);      // 아무도 사라지지 않고 가문도 잠들지 않는다
A.equal(D.ascHeir(s),null);A.equal(D.ascendHeir(s),null);      // 한 번 오르면 다시는 안 눌린다
A.ok(D.charStats(hero(s)).hp>D.charStats(hero(before)).hp);A.equal(D.ascUlts(w).length,3);A.ok(D.charSkills(hero(s)).filter(k=>/^xu_/.test(k)).length===3);
const e=s.lin.log[s.lin.log.length-1];A.equal(e.t,'ascHeir');const txt=D.linEvText(s,e);A.ok(/혼자 11단/.test(txt)&&!/undefined|\{/.test(txt),txt);
let r=rt(s);A.ok(D.ascOk(D.heroPs(r)));A.equal(D.heroPs(r).tk,H.tk);A.equal(D.pL(D.heroPs(r)),101);      // 저장하고 불러와도
// 또 죽어도 그다음 후계가 잇는다
die(r);up(r,100);A.ok(D.ascHeir(r).ok);A.ok(D.ascendHeir(r));
// 옛 저장: 가계도에 새 표시가 없다 (연대기 · 흡수된 사람 · 도감에서 찾는다)
for(const cut of [0,1,2]){const q=rt(before);for(const k in q.lin.P){delete q.lin.P[k].asT;delete q.lin.P[k].asU;if(cut>1)delete q.lin.P[k].asIn;}if(cut>0)q.lin.log=[];const g=rt(q);A.equal(D.ascHeir(g).tk,H.tk,'옛 저장 '+cut);const v=D.ascendHeir(g);A.ok(v);A.equal(D.ascUlts(v).length,3);}
// 살아서 넘긴 11단이 곁에 있으면 아직 아니다
s=mk();D.ascend(s,trio(s));const P=s.lin.P[hero(s).pid];P.hand=1;P.seat=s.hero;const lw=D.heroPs(s);delete lw.tz;delete lw.tk;lw.L=100;hero(s).pid=0;D.pSync(s);A.equal(D.ascHeir(s),null);P.st='dead';A.ok(D.ascHeir(s).ok);
// 병과마다: 짝에 없는 병과의 후계도 제 병과가 든 짝으로
for(const cls of ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha']){const q=mk();D.ascend(q,trio(q));die(q);hero(q).cls=cls;up(q,100);const h=D.ascHeir(q);A.ok(h&&h.ok&&h.tk.split('+').includes(cls)&&D.ASC[h.tk],cls);A.ok(D.ascendHeir(q));}
// 셋이 하는 초월은 그대로
s=mk();const c0=D.charList(s).length;A.ok(D.ascend(s,trio(s)));A.equal(D.charList(s).length,c0-2);A.equal(D.lastAsc.gone.length,2);
console.log('PASS 혼자 초월: 후계 · 옛 저장 · 거듭 · 병과 열');
