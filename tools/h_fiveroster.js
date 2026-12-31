// 마지막 맹주 한 명, 평화 뒤에도 남는 모습, 옛 기록 복원과 남의 편성 검사.
'use strict';
const A = require('node:assert/strict'), D = require('./load')();
const copy = o => JSON.parse(JSON.stringify(o)), read = s => D.Save.read(JSON.stringify(s));
function fresh() {
  const s = D.newSave('봄', 'arc');
  D.wiStart(s, 'arc', null, 'jumong');
  return s;
}
function level(s, L) {
  const h = s.chars[s.hero]; h.L = h.ps.L = L; D.stdGear(h, D.tierOfL(L));
  return h;
}
function ready(s) { D.SCENARIOS.forEach(x => { s.cleared[x.id] = 1; }); s.eg.on = 0; }
function open(s) {
  ready(s); D.standClose(s, {w:5}); const c = D.hallSnap(s, 'h');
  A.ok(D.egStart(s)); A.equal(D.egStart(s), null); A.deepEqual(D.fiveBook(s)[0], {g:s.eg.gen-1,c});
  return c;
}
function close(s) { s.eg.pass.f = 'call'; D.egClose(s); A.equal(s.chars[s.hero].L, 1); }
function unit(c) { return D.hallSpec(D.hallRow('test', {v:1,c}).champ, 'unit'); }

const s = fresh();
A.equal(D.egStart(s), null); A.deepEqual(D.fiveBook(s), []); A.deepEqual(D.fiveTeam(s), []);
level(s, 65);
D.recruitHero(s, () => 0.03, {wi:'kimyusin'});
A.ok(D.nkDo(s, D.nkList(s).def, {})); A.deepEqual(D.fiveBook(s), []);
const h = level(s, 98);
A.equal(h.ps.wi, 'kimyusin');
h.ps.wa = 1; h.ps.ul = 'w_kimyusin_x'; s.lin.P[h.pid].wa = 1;
const c = open(s), during = copy(s);
A.equal(c.wi, 'kimyusin'); A.equal(unit(c).ult, 'w_kimyusin_x');
A.deepEqual(D.fiveBook(read(s)), [{g:1,c}]);
close(s);
A.deepEqual(D.fiveBook(read(s)), [{g:1,c}]);
A.equal(D.fiveSet(s,[{g:1,p:0}]), true);
const second = level(s, 105);
second.tz = second.ps.tz = 1; second.tk = second.ps.tk = 'arc+cav+inf';
second.asU = second.ps.asU = ['w_jumong_x','w_guanyu','w_kimyusin_x'];
const c2 = open(s);
A.equal(unit(c2).ult, D.ASC[c2.tk].ul); A.ok(unit(c2).skills.includes('xu_w_kimyusin_x'));
close(s);
A.deepEqual(D.fiveTeam(read(s)), [{g:1,p:0,c}]);
const past = copy(s);
for (let i = 3; i <= 6; i++) {
  const hero = level(s, 85+i);
  if (i === 4) hero.w = D.asura.trueId;
  const one = open(s);
  if (i === 4) A.equal(unit(one).ult,D.asura.trueSid);
  close(s);
}
A.deepEqual(D.fiveBook(s).map(x=>x.g), [6,5,4,3,2,1]);
const set = [0,4,7,10,14].map((p,i)=>({g:i+1,p}));
A.equal(D.fiveSet(s,set), true);
const team = D.fiveTeam(s);
A.deepEqual(team.map(({g,p})=>({g,p})),set);
A.deepEqual(D.fiveTeam(read(s)),team); A.deepEqual(D.fiveRead(copy(team)),team);
const prior = JSON.stringify(s);
for (const a of [null,{}, [...set,{g:6,p:8}], [{g:1,p:0},{g:1,p:1}], [{g:1,p:1},{g:2,p:1}],
    [{g:7,p:1}],[{g:1,p:15}],[{g:2,p:-1}],[{g:0,p:1}],[{g:1.1,p:0}],[{g:'2',p:8}]]) {
  A.equal(D.fiveSet(s,a),false); A.equal(JSON.stringify(s),prior);
}
const shown = D.fiveTeam(s); shown[0].c.lk[0] = '다른 옷'; shown[0].c.pc[0] = -1;
A.deepEqual(D.fiveTeam(s),team);
const swap = [{g:6,p:4},{g:2,p:0},...set.slice(2)];
A.ok(D.fiveSet(s,swap)); A.deepEqual(D.fiveTeam(read(s)).map(({g,p})=>({g,p})),swap);
A.ok(D.fiveSet(s,[])); A.deepEqual(D.fiveTeam(s),[]); A.equal(D.fiveBook(s).length,6);

// 물려받은 뒤의 사람과 그 사람의 레벨은 지난 대의 것이 아니다.
delete during.five;
A.deepEqual(D.fiveBook(read(during)), [{g:1,c,old:1}]);
const mismatch = copy(during);
delete mismatch.eg.stand; delete mismatch.film;
mismatch.eg.hist[0].lp = 98765;
A.deepEqual(D.fiveBook(mismatch), []);
delete past.five;
const old = D.fiveBook(read(past));
A.equal(old.length,2); A.ok(old.every(q=>q.old===1));
A.equal(old[1].c.L,98); A.equal(old[1].c.wi,'kimyusin'); A.equal(unit(old[1].c).ult,'w_kimyusin_x');
A.equal(old[0].c.L,105); A.equal(old[0].c.tk,c2.tk);
A.ok(D.fiveSet(past,[{g:1,p:3},{g:2,p:11}])); A.equal(D.fiveTeam(read(past)).length,2);
const left = fresh(); level(left,79); const oldPid = left.chars[left.hero].pid; open(left); close(left);
delete left.five; delete left.film;
left.eg.roll[0].how='nat'; left.eg.roll[0].peace[0].L0=100; left.eg.roll[0].peace[0].name='후계자';
left.lin.P[oldPid].snap={cls:'arc',L:79};
A.equal(D.fiveBook(left)[0].c.L,79); A.equal(D.fiveBook(left)[0].c.name,'주몽');
left.eg.hist=[]; left.lin.log=[]; left.hall={ag:2, c, ck:'h'};
A.equal(D.fiveBook(left)[0].c.name,'주몽');
delete left.eg.stand;
A.deepEqual(D.fiveBook(left),[]);
const broken=copy(s); broken.five.book=[{g:1,c},{g:1,c},{g:7,c},null,{g:2,c:{k:'cmd'}}];
broken.eg.roll=[]; broken.eg.hist=[]; delete broken.eg.stand; broken.lin.log=[]; broken.five.team=[{g:1,p:3},{g:1,p:4}];
const fixed=read(broken); A.deepEqual(D.fiveBook(fixed),[{g:1,c}]); A.deepEqual(D.fiveTeam(fixed),[]);

// 공개 기록의 자리는 모두 유효해야 한다. 이름과 수치, 능력에 없는 칸을 그대로 다시 내보내지 않는다.
const entry = (x={})=>({g:1,p:0,c:{...c,...x}});
for(const a of [null,{},[],Array(1),[null],[{}], [...team,{...team[0],p:5,g:6}], [entry(),{...entry(),g:2}],
    [entry(),{...entry(),p:2}], [{...entry(),p:15}], [{...entry(),g:-1}], [{...entry(),g:'1'}]]) A.equal(D.fiveRead(a),null);
for(const x of [{k:'cmd'},{g:6},{hp:NaN},{atk:Infinity},{L:101},{cls:'__proto__'},{cls:'bogus'},{spd:[]},
    {name:'가'.repeat(50)},{wi:'constructor'},{ul:'w_jumong_x'},{pc:[[],0,0,'','']},{lk:['x','',[]]},{sk:'x'.repeat(201)}])
  A.equal(D.fiveRead([entry(x)]),null);
const dirty=entry({name:'<img>', pow:99999999, extra:[[]], sk:'__proto__,cmd_arc,mag_meteor'});
const clean=D.fiveRead([dirty])[0].c;
A.ok(!/[<>]/.test(clean.name)); A.ok(clean.pow<99999999); A.equal(clean.extra,undefined); A.equal(clean.sk,'');
function check(o) {
  A.notEqual(o,undefined);
  if (Array.isArray(o)) A.ok(!o.some(Array.isArray));
  if (o && typeof o==='object') Object.values(o).forEach(check);
}
check(D.fiveRead(team)); check(s.five);
// 본편의 모든 각성과 초월 조합에서 전당이 이미 보존하는 기술은 하나도 사라지지 않는다.
function verify(w,tk) {
  const L=tk?110:100, ps={L,g:5,wi:w.id,wa:1,ul:'w_'+w.id+'_x'}, ch={id:1,name:w.n,L,cls:w.cls,ps};
  if(tk) {
    ch.tz=ps.tz=1; ch.tk=ps.tk=tk;
    ch.asU=ps.asU=tk.split('+').map(cls=>'w_'+D.wiStartPool(cls)[0].id+'_x');
  }
  D.stdGear(ch,D.tierOfL(L));
  const c=D.hallSnap({hero:1,chars:{1:ch},mercs:[],name:w.n},'h');
  A.deepEqual(D.fiveRead([{g:1,p:0,c}]),[{g:1,p:0,c}]);
}
Object.values(D.WI).forEach(w=>verify(w));
Object.keys(D.ASC).forEach(tk=>tk.split('+').forEach(cls=>verify(D.wiStartPool(cls)[0],tk)));
console.log('PASS 마지막 맹주, 6대 계승, 각성',Object.keys(D.WI).length,'초월',Object.keys(D.ASC).length*3,'무기, 옛 저장, 5인 편성, 공개 기록');
