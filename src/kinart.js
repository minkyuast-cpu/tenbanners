// 핏줄 고유기. 가계도의 출생 기록에 두 부모의 특성만 묶어 둔다.
// 아이가 가장 잘하는 것을 물려준 쪽이 발동 계기, 다른 쪽이 기술의 쓰임을 정한다.
(function (D) {
'use strict';
var parts = {
  tough:    ['태산','hurt', 'front','wall','수호'],
  keen:     ['칼바람','high', 'mark','cut','쐐기'],
  guard:    ['철벽','guard','front','brace','되치기'],
  swift:    ['바람','run', 'both','order','진군'],
  ward:     ['달빛','arrow','weak','cure','정화'],
  deadeye:  ['매','low', 'mark','pierce','일침'],
  brave:    ['사자','big', 'mark','smash','일격'],
  medic:    ['봄비','aid', 'weak','warm','손길'],
  survivor: ['불씨','risk', 'weak','escape','구원']
};
var fallback = {hp:'tough',atk:'keen',def:'guard',mag:'medic',res:'ward',spd:'swift'};
function best(s,p) {
  return D.tmLabel({type:p.type || (p.ya && p.ya.type),tm:D.tmOfP(s,p)}).top;
}
function has(o,k) { return typeof k==='string' && Object.prototype.hasOwnProperty.call(o,k); }
function valid(a) {
  return Array.isArray(a) && a.length===2 && has(a,'0') && has(a,'1') &&
    a.every(function(k){ return has(parts,k) || has(fallback,k); });
}
D.kinInherit = function (s,p,ent) {
  if (!p.hb) { delete p.kinArt; return; }
  if (valid(p.kinArt)) return;
  delete p.kinArt;
  if (p.st!=='young' && p.st!=='live') return;
  var ids=Array.isArray(p.tmpa) && p.tmpa.length===2?p.tmpa:p.pa, P=s.lin.P;
  if (!Array.isArray(ids) || ids.length<2) return;
  var a=P[ids[0]], b=P[ids[1]];
  if (!a || !b || a===b || p===a || p===b || !a.id || !b.id) return;
  function from(parent) {
    var e=ent(s,parent);
    if (parent.c && e) e=e.id===s.hero?e.ps:D.bearer(s,e,true);
    var t=(e && e.t) || (parent.snap && parent.snap.t);
    // 예전 맹주의 사망 기록은 특성이 없다. 실제로 남은 기질 이름을 보여 준다.
    return has(parts,t) ? t : best(s,parent);
  }
  var swap=typeof p.tmf==='string' && p.tmf.charAt(D.TM_KEYS.indexOf(best(s,p)))==='1';
  p.kinArt=swap ? [from(b),from(a)] : [from(a),from(b)];
};
D.kinArtOf = function (s,id) {
  var p=id && s.lin && s.lin.P && s.lin.P[id], pair=p && p.hb && p.kinArt;
  if (!valid(pair)) return null;
  function part(k) { return parts[has(fallback,k)?fallback[k]:k]; }
  function label(k) { return has(fallback,k)?D.TM_NAME[k]:D.TRAITS[k].name; }
  var a=part(pair[0]), b=part(pair[1]);
  return {id:'kin'+p.id, name:a[0]+'의 '+b[4], when:a[1], aim:b[2], act:b[3],
    trigger:label(pair[0]), gift:label(pair[1])};
};
// 첫 출전, 전투 중 갱신과 들판 재합류에서 같은 사람을 찾는다. 대전용 사양은 건드리지 않는다.
function bind(s,u,pid) {
  var g=!u.wiSt && D.kinArtOf(s,pid);
  if (g) u.kinArt=g;
  return u;
}
D.partyCmdSpec = function(s,ch,who) {
  var hero=ch.id===s.hero;
  return bind(s,D.cmdSpec(ch,hero,who),hero?ch.pid:who && who.pid);
};
D.partyMercSpec = function(s,ch,m) {
  return bind(s,D.mercSpec(ch,m),m.pid);
};
// 3·7·13화에 자녀 한 명을 넣은 세 조합 각 8판에서 자녀 한 명당 평균 1.25~6.75회 발동.
// 위인 고유기와 같은 12초 간격. 조건이 드문 후열도 4회 적중으로 발동한다.
// 5단부터 3회, 8단부터 9초 간격(36초 동안 첫 발동 포함 최대 3회 → 4회, 끝 시각 제외).
D.kinHits = function(L) { return D.tierOfL(L)>=5?3:4; };
D.kinCD = function(L) { return D.tierOfL(L)>=8?9:D.SECOND_CD; };
})(globalThis.DS);
