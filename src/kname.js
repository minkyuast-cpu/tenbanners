// 2.25.0 사람 이름 규칙: 한국식 성 + 이름 (사용자 결정)
//   두 글자(성 하나 + 외자 이름) · 세 글자(성 하나 + 이름 둘) · 네 글자(두 글자 성 + 이름 둘). 한글만.
//   가문 이름(스타크 · 로저스 …)은 깃발의 이름으로 남는다 (사람 기록의 sn). 사람의 이름 칸 n 에는 성까지 붙은 온이름을 적는다.
//   아이는 아버지의 성 (아버지를 모르면 어머니의 성) · 이름은 성별에 맞게. 이름은 아무도 바꿀 수 없다 (위인도).
//   처음 맹주 이름만 손으로 쓴다: 규칙에 맞지 않으면 받지 않는다 (DS.knValid).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
// 지을 때 쓰는 성 (자주 보이는 성일수록 여러 번)
var SUR_W = [['김', 10], ['이', 8], ['박', 5], ['최', 3], ['정', 3], ['강', 2], ['조', 2], ['윤', 2], ['장', 2], ['임', 2], ['한', 1], ['오', 1], ['서', 1], ['신', 1], ['권', 1], ['황', 1], ['안', 1], ['송', 1], ['류', 1], ['전', 1],
  ['홍', 1], ['고', 1], ['문', 1], ['양', 1], ['손', 1], ['배', 1], ['백', 1], ['허', 1], ['유', 1], ['남', 1], ['심', 1], ['노', 1], ['하', 1], ['곽', 1], ['성', 1], ['차', 1], ['주', 1], ['우', 1], ['구', 1], ['민', 1],
  ['진', 1], ['나', 1], ['지', 1], ['엄', 1], ['채', 1], ['원', 1], ['천', 1], ['방', 1], ['공', 1], ['현', 1], ['함', 1], ['변', 1], ['염', 1], ['여', 1], ['도', 1], ['석', 1], ['설', 1], ['마', 1], ['길', 1], ['연', 1]];
var SUR2_GEN = ['남궁', '제갈', '선우', '독고', '황보', '사공', '서문'];
// 받아 주는 성 (짓는 성 + 드문 성)
var SUR1 = SUR_W.map(function (x) { return x[0]; }).concat(['위', '표', '명', '기', '반', '왕', '금', '옥', '육', '인', '맹', '제', '모', '탁', '국', '어', '은', '편', '용', '예', '경', '봉', '사', '부', '가', '간', '감', '갈', '견', '계', '곡', '교', '궁', '근', '단', '당', '대', '돈', '동', '두', '라', '란', '랑', '려', '로', '뢰', '리', '림', '묵', '미', '범', '복', '빈', '빙', '상', '선', '소', '순', '승', '시', '아', '애', '야', '양', '옹', '요', '운', '음', '이', '자', '잠', '저', '점', '종', '좌', '즙', '창', '초', '추', '춘', '태', '판', '팽', '평', '포', '풍', '피', '필', '학', '해', '형', '호', '화', '환', '후', '흥']);
var SUR2 = SUR2_GEN.concat(['동방', '을지', '망절', '어금', '소봉', '장곡']);
var S1 = {}, S2 = {}; SUR1.forEach(function (x) { S1[x] = 1; }); SUR2.forEach(function (x) { S2[x] = 1; });
var GIVEN = {
  m: ['민준', '서준', '도윤', '예준', '시우', '하준', '주원', '지호', '지후', '준우', '준서', '건우', '현우', '도현', '우진', '선우', '유준', '정우', '승우', '승현', '시윤', '준혁', '은우', '지환', '승민', '유찬', '윤우', '민성',
    '준영', '시후', '진우', '지훈', '민재', '현준', '은찬', '수호', '태윤', '재윤', '한결', '이안', '태오', '로운', '성민', '동현', '재민', '영호', '상철', '동수', '철수', '명수', '기현', '태준', '현수', '성훈', '재현', '종민', '상우',
    '경민', '형준', '범수', '광수', '대현', '무진', '강산', '한울', '바다', '태양', '우람', '든솔', '가온', '용수', '덕배', '만석', '두식', '봉구', '칠성'],
  f: ['서연', '서윤', '지우', '서현', '민서', '하은', '하윤', '윤서', '지민', '지유', '채원', '지윤', '은서', '수아', '다은', '예은', '수빈', '소율', '예린', '지아', '하린', '시은', '유나', '예원', '아린', '서아', '연우', '소윤',
    '유진', '채은', '가은', '다인', '하율', '수연', '지현', '은지', '혜진', '미영', '수진', '정희', '영희', '경희', '미숙', '지혜', '보람', '다솜', '나래', '슬기', '아름', '새봄', '하늘', '가을', '초롱', '은솔', '단비', '여름',
    '봄결', '고운', '꽃님', '나리', '다래', '말순', '복순', '옥분', '금례', '점순'],
  m1: ['준', '혁', '훈', '진', '산', '강', '율', '찬', '휘', '건', '원', '석', '호', '범', '결'],
  f1: ['솔', '별', '린', '설', '은', '연', '담', '봄', '아', '단', '샘', '윤', '희']
};
DS.KN = { sur: SUR_W, sur2: SUR2_GEN, given: GIVEN, one: 0.15, two: 0.03 };
function hangul(t) { return /^[가-힣]+$/.test(t); }
// 규칙 검사 → { ok, why, sur, given }
DS.knValid = function (v) {
  var t = String(v == null ? '' : v).trim();
  if (!t) return { ok: false, why: '이름을 써 주세요.' };
  if (!hangul(t)) return { ok: false, why: '이름은 한글로만 써요. 띄어쓰기, 숫자, 영어는 안 돼요.' };
  var a = Array.from(t), n = a.length;
  if (n < 2 || n > 4) return { ok: false, why: '성과 이름을 합쳐 두 글자에서 네 글자로 써요. 예: 김한울, 남궁서연, 이솔' };
  var s2 = a.slice(0, 2).join('');
  if (n === 4) return S2[s2] ? { ok: true, why: '', sur: s2, given: a.slice(2).join('') } : { ok: false, why: '네 글자 이름은 두 글자 성(남궁, 제갈, 선우, 독고, 황보 …)만 돼요.' };
  if (S1[a[0]]) return { ok: true, why: '', sur: a[0], given: a.slice(1).join('') };
  if (n === 3 && S2[s2]) return { ok: true, why: '', sur: s2, given: a[2] };
  return { ok: false, why: '맨 앞 글자가 성이어야 해요 (김, 이, 박, 최 …).' };
};
DS.knOK = function (v) { return DS.knValid(v).ok; };
DS.knSur = function (v) { var r = DS.knValid(v); return r.ok ? r.sur : ''; };
function pickW(rnd) { var sum = 0, i; for (i = 0; i < SUR_W.length; i++) sum += SUR_W[i][1]; var x = rnd() * sum; for (i = 0; i < SUR_W.length; i++) { x -= SUR_W[i][1]; if (x < 0) return SUR_W[i][0]; } return '김'; }
DS.knRandSur = function (rnd) { rnd = rnd || Math.random; return rnd() < DS.KN.two ? SUR2_GEN[Math.floor(rnd() * SUR2_GEN.length) % SUR2_GEN.length] : pickW(rnd); };
// 이름 하나 (성 · 성별). used = 이미 쓰는 온이름 (겹치지 않게 몇 번 다시 굴린다)
DS.knMake = function (sur, sx, rnd, used) {
  rnd = rnd || Math.random; sur = sur && (S1[sur] || S2[sur]) ? sur : DS.knRandSur(rnd); var f = sx === 'f', nm = '';
  for (var k = 0; k < 12; k++) {
    var one = Array.from(sur).length === 1 && rnd() < DS.KN.one, L = one ? (f ? GIVEN.f1 : GIVEN.m1) : (f ? GIVEN.f : GIVEN.m);
    nm = sur + L[Math.floor(rnd() * L.length) % L.length];
    if (!used || !used[nm]) return nm;
  }
  return nm;
};
DS.knUsed = function (s) {
  var u = {}; if (!s) return u;
  (s.mercs || []).forEach(function (m) { if (m && m.n) u[m.n] = 1; });
  var P = s.lin && s.lin.P; if (P) for (var k in P) if (P[k] && P[k].n && P[k].st !== 'gone') u[P[k].n] = 1;
  return u;
};
// 사람의 성: 맹주 줄은 맹주의 이름에서 (예전 이름이라 성이 없으면 집안의 성 하나를 정해 둔다)
DS.knLordSur = function (s) {
  var h = s && s.chars && s.chars[s.hero], nm = h ? String(h.name || s.name || '') : String((s && s.name) || '');
  var r = DS.knSur(nm.replace(/\s*\d+세$/, '')); if (r) return r;
  if (s && s.lin) {      // 정해 둔 집안의 성 — 공용 난수를 쓰지 않는다 (싸움 · 해마다의 결과가 이 한 번에 흔들리지 않게)
    if (!s.lin.ks || !(S1[s.lin.ks] || S2[s.lin.ks])) { var hs = 7; Array.from(String(s.name || '') + ':' + (s.hero || 0)).forEach(function (ch) { hs = (hs * 31 + ch.charCodeAt(0)) % 1000003; }); var i = 0; s.lin.ks = pickW(function () { i++; return ((hs * (i * 7919 + 1)) % 1000003) / 1000003; }); }
    return s.lin.ks;
  }
  return '김';
};
DS.knSurOfP = function (s, p) {
  if (!p) return '';
  var r = DS.knSur(p.n); if (r) return r;
  if (p.c && s && s.chars && +p.c === +s.hero) return DS.knLordSur(s);
  return DS.knSur(String(p.ttl || '').replace(/\s*\d+세$/, ''));
};
// 아이의 이름: 아버지의 성 (아버지가 없거나 성을 모르면 어머니의 성) · 성별에 맞는 이름
DS.knKid = function (s, hp, sp, sx, rnd) {
  var fa = hp && hp.sx === 'm' ? hp : sp && sp.sx === 'm' ? sp : null, mo = fa === hp ? sp : hp;
  var sur = DS.knSurOfP(s, fa) || DS.knSurOfP(s, mo) || DS.knSurOfP(s, hp) || DS.knRandSur(rnd);
  return DS.knMake(sur, sx, rnd, DS.knUsed(s));
};
// 위인 · 이야기 속 아홉 집 사람은 제 이름 그대로 (규칙 밖)
DS.knFixed = function (x) { return !!(x && (x.wi || x.cast)); };
})();
