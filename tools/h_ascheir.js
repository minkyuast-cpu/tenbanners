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
A.ok(D.charStats(hero(s)).hp>D.charStats(hero(before)).hp);A.equal(D.ascUlts(w).length,3);A.ok(D.charSkills(hero(s)).filter(k=>/^xu_/.test(k)).length>=3);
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
// ── 8.9.82 선대가 죽기 전에 쓰던 기술을 모두 이어받는다 ──
const sks=q=>D.charSkills(hero(q)),has=(q,L,m)=>L.forEach(k=>A.ok(sks(q).includes(k),(m||'')+' 빠진 기술 '+k)),ten=c=>D.charSkills({cls:c,L:100});
for(const cls of ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha']){      // 같은 병과 · 짝 안의 병과 · 짝 밖의 병과
  const q=mk();A.ok(D.ascend(q,trio(q)));const was=sks(q).slice();A.ok(was.length>=8);die(q);hero(q).cls=cls;up(q,100);const own=ten(cls),h=D.ascHeir(q);A.ok(h.kit.length>=was.length-1,cls);
  A.ok(!sks(q).some(k=>/^(xu|zs)_/.test(k)));      // 오르기 전에는 아직 없다
  A.ok(D.ascendHeir(q));has(q,was,cls);has(q,own,cls+' 제 기술');A.equal(new Set(sks(q)).size,sks(q).length);A.equal(sks(q)[0],D.ASC[hero(q).tk].sk);sks(q).forEach(k=>A.ok(D.SKILLS[k]&&!D.SKILLS[k].ult,k));
  const z=rt(q);A.deepEqual(sks(z),sks(q),'저장하고 불러와도 그대로');A.deepEqual(sks(rt(z)),sks(q));D.heroPs(q).asK.forEach(k=>A.ok(D.lastAsc.kit.includes(k)));
}
// 대를 이어 쌓인다: 셋째 대까지
s=mk();D.ascend(s,trio(s));let all=sks(s).slice();for(const c of ['mag','sha','pike']){die(s);hero(s).cls=c;up(s,100);A.ok(D.ascendHeir(s));has(s,all,'대물림 '+c);all=sks(s).slice();s=rt(s);has(s,all);}A.ok(all.length>25&&(D.heroPs(s).asK||[]).length<=D.ASC_KMAX,'셋째 대 기술 '+all.length);
// 이 규칙이 생기기 전에 벌써 다시 오른 저장도 돌려받는다 (표시가 없다 · 연대기가 잘렸다)
for(const cut of [0,1]){const q=mk();D.ascend(q,trio(q));const was=sks(q).slice();die(q);hero(q).cls='mag';up(q,100);D.ascendHeir(q);const strip=o=>{delete D.heroPs(o).asK;delete hero(o).asK;for(const k in o.lin.P){delete o.lin.P[k].asK;delete o.lin.P[k].asH;}if(cut)o.lin.log=[];return o;};const g=rt(strip(JSON.parse(JSON.stringify(q))));has(g,was,'예전 저장 '+cut);
  die(g);up(g,100);A.ok(D.ascendHeir(g));has(g,was,'예전 저장의 다음 대 '+cut);}
// 셋이 모여 다시 오를 때도 선대의 기술을 잇는다 · 처음 오르는 사람은 이을 것이 없다
s=mk();A.ok(D.ascend(s,trio(s)));A.ok(!(D.heroPs(s).asK||[]).length);const w0=sks(s).slice();die(s);D.charList(s).forEach(c=>{const b=B(s,c);if(b){b.L=100;b.fz=1;c.L=100;}});D.pSync(s);{const c=D.ascCands(s);if(c.length>=3&&new Set(c.map(x=>x.cls)).size>=3){const t=trio(s);if(D.ascOk3(s,t,{}).ok){A.ok(D.ascend(s,t));has(s,w0,'셋이 다시');}}}
// 지어낸 이름 · 필살기 그대로 · 너무 긴 목록은 거른다
A.equal(D.ascKFix(['없는것','__proto__','uz_arccavcle','xu_없는것',5,null]),null);A.equal(D.ascKFix('x'),null);{const q=rt(s);D.heroPs(q).asK=['없는것','cmd_mag','cmd_mag'];const g=rt(q);A.deepEqual(D.heroPs(g).asK,['cmd_mag']);}
// 11단이 아니면 이어받은 기술이 남지 않는다
{const q=rt(s),x=D.heroPs(q);delete x.tz;delete x.tk;x.L=100;const g=rt(q);A.ok(!D.heroPs(g).asK&&!hero(g).asK);}
// 전투 사양과 전당 · 연무장 기록이 늘어난 기술을 견딘다
{const u=D.cmdSpec(hero(s),true,D.heroPs(s));A.ok(u.skills.length===sks(s).length);if(D.arenaChampSnap){const r=D.arenaChampSnap(s);A.ok(r&&r.sk.length<=200&&r.sk.split(',').length<=12);}}
console.log('PASS 혼자 초월: 후계 · 옛 저장 · 거듭 · 병과 열 · 선대의 기술 · 예전 저장');
