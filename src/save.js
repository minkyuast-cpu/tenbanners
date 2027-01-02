// 열 개의 깃발 — 저장: 판 올림(이어받기), 손상 복구, 회귀자 기록
var DS = globalThis.DS = globalThis.DS || {};
// 새로 시작할 때와 옛 저장을 읽을 때 같은 빠르기로 맞춘다. 큰 기술처럼 따로 정한 연출 시간은 살린다.
DS.spdOf = function (v) { return v === 1.5 || v === 2 ? v : 1; };
(function () {
'use strict';
// 4.0 (㉑): 4.0 은 모두 새로 시작한다 — 새 키 tenbanners_v2 에 새 저장(v10)만 쓰고 읽는다. 옛 저장(tenbanners_v1 과 그 _bak · 클라우드 v9 문서 · 이사 코드)은
//   지우지도 바꾸지도 않고 읽기 전용으로 보관한다. 옛 저장에서는 사람 목록만 뽑아(DS.oldPeople) 그중 한 사람을 새 판의 대장(1세)으로 데려올 수 있다(DS.newFromOld).
//   v9 이하를 v10 으로 옮기는 판 올림은 하지 않는다 (MIGRATE 2~8 은 남아 있지만 read/peek 이 v10 미만을 받지 않는다).
// r42 (2.0.0 「새 시대」): 사람마다 단·레벨, 가문 공훈 — 다시 모두 새로 시작한다. 새 키 tenbanners_v3 에 v11 만 쓰고 읽는다.
//   옛 저장(tenbanners_v2 · tenbanners_v1 과 그 _bak, 클라우드 saves2 · saves 문서)은 지우지도 바꾸지도 않는다 — 처음 한 번 「새 시대가 열렸다」 안내만.
// 2.7.1 (「스무 해의 평화」): 세대를 넘을 때 모두 1레벨로 돌아가는 규칙과 함께 다시 모두 새로 시작한다. 새 키 tenbanners_v5 · 저장 v14.
//   옛 저장(tenbanners_v4 · tenbanners_v3)은 지우지 않고 보관만 한다. 클라우드 문서(saves4)의 v13 저장은 「옛 판」으로 안내만 하고(DS.SAVE_ERA), 새로 시작한 저장을 올리면 그 문서를 덮는다.
//   read() 는 v12 · v13 을 여전히 옮길 수 있다 (시험의 옛 저장 · 판 올림 길) — 이어 하지 않게 막는 것은 키(load) · isOld(클라우드 · 이사 코드)다.
var KEY = 'tenbanners_v5', OLD = 'tenbanners_v4', OLD1 = 'tenbanners_v3', META = 'tenbanners_meta', LEGACY = 'darksaver_muta_v1';
DS.SAVE_V = 16;      // 8.1.2: 갖고 있던 장비의 잠금을 한 번만 푼다.
DS.SAVE_ERA = 14;    // 2.7.1: 이어 할 수 있는 가장 옛 「시대」 — 이보다 옛 저장은 클라우드 · 이사 코드에서 옛 판으로 안내만 한다
//      // 2.2.0 「한 사람 한 사람」: v12 → v13 판 올림 (가솔·막사가 없어졌다 — MIGRATE[12]). 키·클라우드 문서(tenbanners_v4 · saves4)는 그대로
// 2.2.3 끝없는 갱도: s.pitBest = 깬 가장 깊은 층(0 = 아직) · s.pitCur = 마지막으로 들어간 층 · s.pit = 열린 다음 층(옛 칸, pitBest + 1) · s.pitV = 2 (새 셈).
//   옛 저장(10층까지, 층마다 적 레벨 +6)은 깬 가장 깊은 층의 적 레벨로 옮긴다: 옛 9층(적 Lv90)을 깼으면 새 24층(적 Lv89)까지 깬 것으로. 처음 돌파 보상(lootPit)도 같은 층까지 받은 것으로 친다
function pitFix(s) {
  var M = DS.PIT ? DS.PIT.max : 99999, cl = function (v, lo, hi) { v = Math.round(+v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo; };
  if (s.pitV !== 2) {
    var c = Math.max(cl(s.pit || 1, 1, 10) - 1, cl(s.lootPit || 0, 0, 10)), oL = 42 + (c - 1) * 6;
    var nb = c ? Math.max(c, DS.PIT ? Math.floor((oL - DS.PIT.L0) / DS.PIT.dL) : c) : 0;
    s.pitBest = nb; s.pitCur = Math.max(1, nb); s.lootPit = nb; s.pitV = 2;
  }
  s.pitBest = cl(s.pitBest || 0, 0, M); s.lootPit = cl(s.lootPit || 0, 0, M);
  if (s.pitG !== 2) {      // 5.3.0: 층마다 세지는 폭이 커졌다. 예전 식으로 깬 기록은 같은 세기의 새 층으로 옮기고, 옛 숫자는 따로 남긴다 (처음 돌파 보상은 받은 데까지 그대로)
    if (s.pitBest > 0 && DS.pitOldToNew) { var nb2 = DS.pitOldToNew(s.pitBest); if (nb2 < s.pitBest) { s.pitOld = s.pitBest; s.pitBest = nb2; } }
    s.pitG = 2;
  }
  if (s.pitOld != null) s.pitOld = cl(s.pitOld, 0, M);
  s.pitCur = cl(s.pitCur || 1, 1, Math.min(M, s.pitBest + 1)); s.pit = Math.min(M, s.pitBest + 1);
  delete s.pitFrom; if (s.pitSd != null) s.pitSd = cl(s.pitSd, 0, 1e9);      // 5.2.0: 이어하기 층은 pitBest 에서 나온다 · pitSd = 이어하기 씨앗
}
DS.pitFix = pitFix;
DS.SAVE_MIN = 12;    // 이어 할 수 있는 가장 옛 판 (2.1: 다시 새로 시작한 v12)
//      // 저장 구조 번호. 2 = 2.0.0, 3 = 2.1.0, 4 = 2.2.0, 5 = 2.3.0, 6 = 2.4.0, 7 = 2.5.0, 8 = 2.6.0, 9 = 2.7.0, 10 = 4.0.0 (부대원 + 깃발)
function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
function parse(t) { try { return t ? JSON.parse(t) : null; } catch (e) { return null; } }
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }      // 표에 정말 있는 이름인가 ('constructor' 같은 이름에 속지 않는다)
function int(v) { return typeof v === 'number' && isFinite(v) && v === Math.floor(v); }
// 새 판 저장 방호 (4.0 대비): 지금 SAVE_V 보다 큰 v 의 저장은 읽지도 덮어쓰지도 않는다 — 옛 판이 모르는 칸을 fixSave 가 지워 버리기 때문
DS.NEWER_MSG = '더 최신 버전의 저장입니다. 새로 고침 하세요';
function newerOf(x) {      // x = 저장 글 또는 저장 객체 → 그 판 번호(더 새 판일 때만), 아니면 0
  var s = typeof x === 'string' ? parse(x) : x, v = s && typeof s === 'object' ? +s.v : 0;
  if (s && typeof s === 'object' && needNewer(s.need)) return Math.max(int(v) ? v : 0, DS.SAVE_V) + 1;      // 3.3.0: s.need = 이 저장을 읽을 최소 판 — 지금 판보다 새면 「더 새 판의 것」으로 멈춘다 (SAVE_V 는 그대로)
  return int(v) && v > DS.SAVE_V ? v : 0;
}
function vnum(t) { var m = /^(\d+)\.(\d+)\.(\d+)/.exec(String(t || '')); return m ? (+m[1]) * 1e6 + (+m[2]) * 1e3 + (+m[3]) : 0; }
function needNewer(need) { return !!need && vnum(need) > vnum(DS.BUILD || DS.VERSION || '0.0.0'); }      // 1.0.0 부터: 공개 버전과 따로 내부 빌드 번호로 견준다
DS.saveNeedNewer = needNewer;
// 저장 구조 번호. 번호가 빠졌거나 엉뚱하면 모양을 보고 짐작한다 — 지금 판의 저장을 2.0 저장으로 잘못 보면 용병과 장비를 새로 만들어 버린다.
function verOf(s) {
  var v = +s.v, id, c;
  if (int(v) && v >= DS.SAVE_MIN && oldShape(s)) return 9;      // r15 bug: 꼬리표(v)만 10 인 옛 진행은 옛 판으로 본다 — 4.0 은 합일 마스터 줄을 만들지 않고, 대장 줄에는 늘 사람 한 줄(ps)이 있다
  if (int(v) && v >= 2) return v;
  var cur = s.bn === 1 ? DS.SAVE_MIN : 9;      // 4.0: 새 구조 표시가 없으면 3.x 모양(9)으로 본다 — 사람 옮기기는 어느 쪽이든 DS.bnFix 의 불변식이 한다
  if (Array.isArray(s.mercs) || (s.gear && typeof s.gear === 'object')) return cur;
  for (id in s.chars) { c = s.chars[id]; if (c && (typeof c.w === 'string' || typeof c.a === 'string')) return cur; }
  return 2;
}
// 옛 판(3.x) 모양의 흔적: 합일 마스터 줄(4.0 의 합일은 병과를 그대로 두고 L71 로 올린다) · 사람 한 줄(ps) 없는 대장(비어 있는 대장 자리는 빼고)
function oldShape(s) {
  if (!s.chars || typeof s.chars !== 'object') return false;
  for (var id in s.chars) { var c = s.chars[id]; if (c && DS.CLASSES && own(DS.CLASSES, c.cls) && DS.CLASSES[c.cls].master) return true; }
  var h = s.chars[s.hero]; return !!(h && typeof h === 'object' && !h.vac && !h.ps);
}
// 판 올림 단계가 넘어지지 않게, 모양이 어긋난 칸만 미리 걷어 낸다 (값 하나하나는 fixSave 가 바로잡는다)
function scrub(s) {
  var id, c;
  for (id in s.chars) { c = s.chars[id]; if (!c || typeof c !== 'object' || !own(DS.CLASSES, c.cls) || !(+id >= 1)) delete s.chars[id]; }
  ['items', 'opt', 'cleared', 'visited', 'gear'].forEach(function (k) { if (s[k] != null && (typeof s[k] !== 'object' || Array.isArray(s[k]))) s[k] = {}; });
  if (s.v >= 4) { if (!s.gear) s.gear = {}; if (!Array.isArray(s.mercs)) s.mercs = []; }
  if (Array.isArray(s.mercs)) s.mercs = s.mercs.filter(function (m) { return m && typeof m === 'object'; });
  if (!Array.isArray(s.party)) s.party = [];
  if (s.news != null && !Array.isArray(s.news)) s.news = [];
  if (!s.cleared) s.cleared = {};
  if (!own(s.chars, s.hero)) s.hero = +Object.keys(s.chars)[0];
}

// 판 올림: 낡은 저장을 한 단계씩 지금 구조로 옮긴다. 저장 구조를 바꾸는 판마다 여기에 한 단계를 더한다.
var MIGRATE = {
  2: function (s) {   // 2.0.0 → 2.1.0: 특전 칸과 소식함이 생겼다. 이어받는 분께 업데이트 선물.
    s.perk = s.perk || null;
    s.items = s.items || {}; s.items.endo = (s.items.endo || 0) + 2; s.gold = (s.gold || 0) + 300;
    s.news = (s.news || []).concat(['2.1.0 선물: 기운초 2개와 300골드.', '병과 호칭이 클래식 명칭으로 바뀌었습니다. 키우던 지휘관은 그대로입니다.']);
    s.v = 3;
  },
  3: function (s) {   // 2.1.0 → 2.2.0: 장비가 단 숫자에서 아이템으로, 용병이 인원수에서 한 명 한 명으로 바뀌었다
    var id, c, G, i;
    s.gear = s.gear || {}; s.mercs = []; s.mnid = 1; s.pity = 0; s.tickets = (s.tickets || 0) + 3;
    s.opt = s.opt || {}; s.opt.refill = true;
    for (id in s.chars) {
      c = s.chars[id]; G = DS.CLS_GEAR[c.cls]; if (!G) continue;
      var wt = Math.max(0, Math.min(10, Math.round(+c.w || 0))), at = Math.max(0, Math.min(10, Math.round(+c.a || 0)));
      c.w = wt ? DS.gearId(G.w[0], 'A', wt) : null; c.a = at ? DS.gearId(G.a[0], 'A', at) : null;      // 쓰던 단의 기본형으로 그대로
      var ty = DS.baseMercTypes(c.cls), n = Math.max(0, Math.min(2, Math.round(+c.mc || 0))), g = Math.max(1, Math.min(4, Math.round(+c.mg || 1)));
      for (i = 0; i < n; i++) s.mercs.push({ id: s.mnid++, type: ty[i % ty.length], g: g, o: +id });        // 견습·정규·정예·근위 → 일반·고급·희귀·영웅
      delete c.mc; delete c.mg;
    }
    s.news = (s.news || []).concat(['2.2.0: 장비는 사서 장착하고, 용병은 모집으로 뽑습니다. 쓰던 장비와 용병은 그대로입니다.', '용병 모집권 3장을 드렸습니다. 용병은 쓰러지면 돌아오지 않습니다.']);
    s.v = 4;
  },
  4: function (s) {   // 2.2.0 → 2.3.0: 체력·마나가 이어지고, 성장이 느려졌다. 앞서 나간 저장에는 되감기의 저주.
    var top = 0, id;
    for (id in s.chars) { var c = s.chars[id]; top = Math.max(top, DS.tierOfL(+c.L || 1)); if (c.hp == null) c.hp = 1; if (c.mp == null) c.mp = 1; }
    (s.mercs || []).forEach(function (m) { if (m.hp == null) m.hp = 1; });
    if (top >= 3) DS.curse(s, top);
    s.v = 5;
  },
  5: function (s) {   // 2.3.0 → 2.4.0: 용병에게 이름·특성·공훈이 생겼다 (아래 fixSave 가 빠진 칸을 채운다)
    s.fallen = s.fallen || [];
    s.news = (s.news || []).concat(['2.4.0: 용병마다 이름, 특성, 공훈이 생겼습니다. 살아남을수록 강해집니다.']);
    s.v = 6;
  },
  6: function (s) {   // 2.4.0 → 2.5.0: 무기 강화
    s.news = (s.news || []).concat(['2.5.0: 무기점에 「무기 강화」가 생겼습니다. 실패하면 무기가 부서집니다.']);
    s.v = 7;
  },
  7: function (s) {   // 2.5.0 → 2.6.0: 강화석이 사라졌다. 가진 만큼 골드로 돌려준다.
    var n = Math.max(0, Math.round((s.items && +s.items.stone) || 0));
    if (s.items) delete s.items.stone;
    if (n > 0) s.gold = (+s.gold || 0) + n * 500;
    s.news = (s.news || []).concat(['2.6.0: 강화에 강화석이 필요 없어졌습니다.' + (n > 0 ? ' 가지고 계시던 강화석 ' + n + '개는 ' + (n * 500) + ' 골드로 바꿔 드렸습니다.' : '') + ' 막사는 대기 용병 30명까지 넓어졌고, 지휘관이 이끄는 용병은 막사 자리를 차지하지 않습니다.']);
    s.v = 8;
  },
  8: function (s) {   // 2.6.x → 2.7.0: 떨어지는 장비·보스 전리품. 이미 쓰러뜨린 보스의 고유 장비를 가방에 넣어 드린다.
    var got = DS.lootRetro ? DS.lootRetro(s) : [];
    s.news = (s.news || []).concat(['2.7.0: 몬스터와 보스가 장비와 소모품을 떨어뜨립니다.' + (got && got.length ? ' 이미 쓰러뜨린 보스의 고유 장비 ' + got.length + '점을 가방에 넣어 드렸습니다 (잠금 상태).' : '')]);
    s.v = 9;
  },
  9: function (s) {   // (㉑ 로 쓰이지 않는다 — read/peek 이 v9 이하를 받지 않는다. 시험·도구가 fixSave 를 직접 부를 때만 번호를 올린다)
    s.news = (s.news || []).concat(['4.0.0: 지휘관이던 이들은 부대원이 되었습니다. 레벨과 장비는 가문에 남았습니다. 가주의 공훈만큼 가문이 세집니다.']);
    s.v = 10;
  },
  12: function (s) {   // 2.1.x → 2.2.0 「한 사람 한 사람」: 가솔·막사가 없어졌다
    DS.mig13(s);
    s.v = 13;
  },
  13: function (s) {   // 2.7.1: 구조는 같다 — 판 번호만 (이어 하지 않게 막는 것은 키와 DS.SAVE_ERA)
    s.v = 14;
  },
  14: function (s) {
    // 5.56.1. 옛 30번이 어스름의 문이었다. 실제로 이긴 적 없는 두 판에 별이나 승리를 주지 않는다.
    // 5.3.0 이후 새 게임의 첫 저장에는 층 환산 표시가 빠졌다. 첫 불러오기에서 이미 새 규칙으로 깬 층을 깎지 않는다.
    if (s.pitV === 2 && s.pitG == null && vnum(s.ver) >= vnum('5.3.0')) s.pitG = 2;
    var e = s.eg, m = s.msn, r = s.runs;
    function move(book) {
      if (book && typeof book === 'object' && own(book, 30)) {
        book[32] = book[30]; delete book[30];
      }
    }
    if (s.cleared && s.cleared[30]) {
      var i = 1;
      while (i <= 30 && s.cleared[i]) i++;
      if (i > 30 || (e && (e.on || e.pass || e.gen > 1))) s.openedAt30 = 1;
    }
    [s.cleared, s.stars, s.bestTenths, m && m.ok, m && m.a, s.tac && s.tac.n,
      e && e.c, e && e.bestTenths, s.r2 && s.r2.c].forEach(move);
    if (s.seen && typeof s.seen === 'object') Object.keys(s.seen).forEach(function (k) {
      if (/^gen[0-9]+_30$/.test(k)) { s.seen[k.slice(0, -2) + '32'] = s.seen[k]; delete s.seen[k]; }
    });
    function filmBoss(rec) { if (rec && +rec.sid === 30) rec.sid = 32; }
    if (s.film) {
      if (Array.isArray(s.film.bk)) s.film.bk.forEach(filmBoss);
      var scripts = s.film.g;
      if (scripts && typeof scripts === 'object') Object.keys(scripts).forEach(function (g) {
        var scenes = scripts[g] && scripts[g].sc;
        if (Array.isArray(scenes)) scenes.forEach(function (c) { if (c && c.k === 'boss') filmBoss(c.x); });
      });
    }
    if (s.pin && +s.pin.id === 30) s.pin.id = 32;
    if (r && +r.best === 30) r.best = 32;
    if (r && Array.isArray(r.hist)) r.hist.forEach(function (h) { if (h && +h.top === 30) h.top = 32; });
    s.v = 15;
  },
  15: function (s) {   // 장비의 잠금만 초기화한다. 다음에 직접 잠근 것은 그대로 둔다.
    s.lock = {};
    s.v = 16;
  }
};
// 2.2.0 판 올림: 가주는 그대로 · 맹주 집 사람(핏줄 아이·배우자·물러난 선대)은 맹주 가문의 가문원 · 옛 가솔과 막사의 사람은 모두 막사로 (떠나는 이도 돌려받는 골드도 없다)
//   · 2.1 에서 「곧 온다」던 다음 가주는 빈 가문이면 그대로 선다 (DS.migSucc) · 그 뒤 빈 가문은 막사의 같은 병과가 잇는다 (DS.sbTick). 결과는 DS.lastMig13
DS.mig13 = function (s) {
  var R = { sb: 0, kin: 0, left: 0, gold: 0, succ: 0, seat: 0 }; DS.lastMig13 = R;
  if (!s || !s.chars) return R;
  if (!Array.isArray(s.mercs)) s.mercs = [];
  s.mercs = s.mercs.filter(function (m) { return m && typeof m === 'object'; });
  var hid = +s.hero, P = (s.lin && s.lin.P) || {}, hc = s.chars[hid], hp = hc && hc.pid ? P[hc.pid] : null;
  var line = function (m) { var p = m.pid && P[m.pid]; if (!p || p.m !== m.id) return false; return !!((p.hb && !p.ad) || p.hand || (hp && hp.sp && hp.sp === p.id)); };
  var valid = function (o) { return !!(o && own(s.chars, o)); };
  s.mercs.forEach(function (m) { if (m.h && (!valid(+m.o) || +m.o === hid)) delete m.h; });
  var seen = {}; s.mercs.forEach(function (m) { if (!m.h) return; if (seen[m.o]) delete m.h; else seen[m.o] = 1; });
  try { R.succ = DS.migSucc ? DS.migSucc(s) : 0; } catch (e) { R.succ = 0; }
  s.mercs.forEach(function (m) {
    delete m.sb;
    if (m.h) return;
    if (line(m)) { m.kn = 1; m.o = hid; R.kin++; return; }
    if (DS.sbNc) DS.sbNc(s, m, valid(+m.o) ? s.chars[+m.o] : null);      // 병과는 하나: 옛 가솔은 섬기던 가문의 병과(종류가 맞으면), 그 밖은 종류의 태생 병과
    m.o = 0; m.sb = 1; R.sb++;      // 옛 가솔 · 옛 막사 → 막사
  });
  if (s.opt && typeof s.opt === 'object') delete s.opt.refill;
  for (var id in s.chars) if (s.chars[id] && typeof s.chars[id] === 'object') { delete s.chars[id].gm; delete s.chars[id].manual0; }
  if (s.chars[hid] && s.chars[hid].st == null) s.chars[hid].st = 'side';      // 맹주를 따르는 가문원은 「호위」로 (예전 가솔의 「앞장」 기본값 대신)
  try { if (DS.sbTick) R.seat = DS.sbTick(s).length; } catch (e) { R.seat = 0; }
  var news = '2.2.0 「한 사람 한 사람」: 가솔이 없어졌다. 가주가 선 가문은 모두 싸운다.';
  if (R.sb) news += ' 가솔과 막사의 사람 ' + R.sb + '명은 모두 막사에서 기다린다. 빈 가문이 생기면 같은 병과가 가주가 된다.';
  if (R.kin) news += ' 맹주 집 사람 ' + R.kin + '명은 가문원으로 함께 싸운다.';
  if (R.succ) news += ' 오기로 한 가주 ' + R.succ + '명이 자리에 섰다.';
  if (R.seat) news += ' 막사에서 ' + R.seat + '명이 빈 가문의 가주가 되었다.';
  s.news = (Array.isArray(s.news) ? s.news : []).concat([news, '영웅 모집은 이제 비싸고 병과는 무작위다. 빈 가문은 모집이나 맹주의 아이로 채운다.']);
  return R;
};
// 되감기의 저주: 성장이 너무 빨랐던 판에서 앞서 나간 부대를 2단으로 되돌린다. 대신 전설 용병 하나.
DS.CURSE_L = 20;       // 2단 10레벨
DS.curse = function (s, top) {
  var id, c, k;
  // 합일한 마스터는 다시 갈라진다
  DS.charList(s).forEach(function (m) {
    var C = DS.CLASSES[m.cls]; if (!C.master) return;
    var F = DS.FAMILY[C.fam], wasHero = s.hero === m.id, pi = s.party.indexOf(m.id), first = null, hb = s.lin && F.members.indexOf(s.lin.hs) >= 0 ? s.lin.hs : null;
    ['w', 'a'].forEach(function (sl) { if (m[sl]) { s.gear[m[sl]] = (s.gear[m[sl]] || 0) + 1; m[sl] = null; } });
    F.members.forEach(function (cls) {
      if (DS.charList(s).some(function (x) { return x.cls === cls; })) return;
      var n = DS.addChar(s, cls, DS.CURSE_L, ''); if (!first) first = n;
      var at = s.party.indexOf(n.id); if (at >= 0) s.party.splice(at, 1);      // 자리는 아래에서 다시 정한다
      if (wasHero && (hb ? cls === hb : (cls === 'inf' || cls === 'mag'))) { s.hero = n.id; n.name = s.name; first = n; }      // r44: 대장 병과가 그 묶음에 있으면 그 줄 (옛 판은 보병·법사)
    });
    if (first) { (s.mercs || []).forEach(function (x) { if (x.o === m.id) x.o = first.id; }); if (pi >= 0) s.party[pi] = first.id; }
    else if (pi >= 0) s.party.splice(pi, 1);
    delete s.chars[m.id];
  });
  for (id in s.chars) {
    c = s.chars[id];
    if (c.L > DS.CURSE_L) { c.L = DS.CURSE_L; c.exp = 0; }
    c.hp = 1; c.mp = 1; c.down = false;
    if (!c.w || !c.a) { var keepW = c.w, keepA = c.a; DS.stdGear(c, 2); if (keepW) c.w = keepW; if (keepA) c.a = keepA; }
  }
  // 이야기도 그 무렵으로 되감긴다
  for (k in s.cleared) { var sc = DS.SCENARIOS[+k - 1]; if (sc && sc.L > DS.CURSE_L + 2) delete s.cleared[k]; }
  if (!s.cleared[20]) s.crest = false;
  s.pit = 1; s.pitBest = 0; s.pitCur = 1; s.pitV = 2; s.pitG = 2;      // 2.2.3 끝없는 갱도
  s.town = 'haemil'; s.zone = s.town; s.pos = null;
  // 미안한 마음으로: 전설 용병 하나
  var hero = s.chars[s.hero] || DS.charList(s)[0];
  var mine = (s.mercs || []).filter(function (x) { return x.o === hero.id; }).sort(function (a, b) { return a.g - b.g; });
  if (mine.length >= DS.MERC_SLOTS) mine[0].o = 0;
  s.mercs.push({ id: s.mnid++, type: DS.baseMercTypes(hero.cls)[0], g: 5, o: hero.id, hp: 1 });
  s.cursed = { from: top, ver: '2.3.0' };
  s.news = (s.news || []).concat([
    '되감기의 저주: 미안합니다. 지난 판은 성장이 너무 빨랐습니다. 균형을 바로잡느라, ' + top + '단까지 올랐던 부대를 2단으로 되돌렸습니다.',
    '동료와 골드, 가방의 장비는 그대로입니다. 이야기는 그 무렵의 시나리오부터 다시 이어집니다.',
    '사과의 뜻으로 전설 용병 한 명을 맹주 곁에 보냈습니다. 쓰러지면 돌아오지 않습니다.']);
};
// 빠진 칸을 채우고 어긋난 값을 바로잡는다. 살릴 수 없으면 null.
DS.fixSave = function (s) {
  if (!s || typeof s !== 'object' || !s.chars || typeof s.chars !== 'object') return null;
  var was26 = s.r26 === 1;      // 2.6.0: 「병과에 맞지 않는 장비 −50%」를 이미 아는 저장인가 (채움보다 먼저 — handover.js DS.r26Fix)
  var wasBn = s.bn === 1;      // 4.0: 「표시가 있었나」는 채움보다 먼저 (bn 은 기본값 채움에 걸리지 않는다 — 표시가 틀려도 DS.bnFix 의 불변식이 바로잡는다)
  var def = DS.newSave('맹주', 'inf'), k, id, hid0 = own(s.chars, s.hero) ? +s.hero : 0;
  for (k in def) if (s[k] === undefined && k !== 'chars' && k !== 'party' && k !== 'hero' && k !== 'nid' && k !== 'lin' && k !== 'coffins' && k !== 'cal' && k !== 'bn' && k !== 'pitG' && k !== 'us' && k !== 'sortie' && k !== 'wtk' && k !== 'supperCls') s[k] = def[k];      // r42: us(필살기 씨앗)는 새 판에서만 — 없는 저장은 eg.seed 로 (결정적)      // 가계도·관은 DS.linFix 가 채운다 (새 판의 사람 명부를 옮겨 오지 않게)
  ['items', 'opt', 'seen', 'visited', 'cleared'].forEach(function (g) {
    if (!s[g] || typeof s[g] !== 'object' || Array.isArray(s[g])) s[g] = def[g];
    for (var q in def[g]) if (s[g][q] === undefined) s[g][q] = def[g][q];
  });
  if (s.skyLocal !== undefined && DS.skyField) s.skyLocal = DS.skyField.localState(s);
  if (s.founder !== undefined && (typeof s.founder !== 'string' || !s.founder || Array.from(s.founder).length > 8)) delete s.founder;      // 서막에서 적은, 문을 닫은 맹주의 이름 (prologue.js): 없어도 되고, 글이 아니면 버린다
  for (k in s.items) s.items[k] = Math.max(0, Math.min(9999, Math.round(+s.items[k] || 0)));      // 소모품 수는 0 이상의 정수 (글자가 섞이면 더할 때 이어 붙는다)
  var gone = 0;      // r15: 없어진 소모품(폭탄·부적·두루마리 …)은 상점값만큼 골드로. 한 번 알린다 (game.js startGame 의 토스트)
  for (k in DS.GONE_ITEMS || {}) if (own(s.items, k)) { gone += (s.items[k] || 0) * DS.GONE_ITEMS[k].price; delete s.items[k]; }
  if (s.flag != null && !(typeof s.flag === 'object' && own(DS.ZONES, s.flag.z) && !DS.ZONES[s.flag.z].town && Number.isInteger(s.flag.x) && Number.isInteger(s.flag.y) && s.flag.x >= 0 && s.flag.y >= 0)) delete s.flag;      // 2.14.0 길잡이 깃발 { z, x, y } (없어도 된다)
  delete s.relics; if (s.seen && typeof s.seen === 'object') { delete s.seen.rdry; delete s.seen.rsalt; for (k in s.seen) if (/^rpit\d+$/.test(k)) delete s.seen[k]; }      // 2.1.0: 유물은 없어졌다 — 옛 저장의 유물 칸·굴림 기록은 조용히 지운다
  s.name = typeof s.name === 'string' && s.name ? s.name : '맹주';
  if (s.pin !== undefined && !(s.pin && typeof s.pin === 'object' && s.pin.id > 0 && typeof s.pin.k === 'string')) delete s.pin;      // 2.14.0: 지도에서 고른 목표 (없어도 된다 · 꼴이 틀리면 지운다)
  if (s.perk && typeof s.perk === 'object') s.perk.exp = Math.max(0, Math.min(0.2, +s.perk.exp || 0)); else s.perk = null;
  if (!Array.isArray(s.news)) s.news = [];
  if (s.pitVit != null) {      // 4.2.0: 갱도 안에서 창을 닫았거나 새로 고쳤다. 들어갈 때의 체력 · 마나로 되돌린다 (갱도는 공짜 치료도, 잃는 것도 아니다). 값 다듬기보다 앞에 둔다: 되돌린 값도 아래에서 0~1 로 다듬어진다
    try { var pv = s.pitVit, pvPut = function (x, k, v) { if (v == null) delete x[k]; else if (isFinite(+v)) x[k] = +v; }, pvOwn = function (o, k) { return !!o && typeof o === "object" && Object.prototype.hasOwnProperty.call(o, k); };
      if (pv && typeof pv === 'object') {
        Object.keys(s.chars || {}).forEach(function (id) { var c = s.chars[id], v = pvOwn(pv.c, id) ? pv.c[id] : null; if (c && typeof c === "object" && Array.isArray(v)) { if (v[0] == null || c.hp != null) pvPut(c, "hp", v[0]); pvPut(c, "mp", v[1]); } });
        (s.mercs || []).forEach(function (m) { if (m && pvOwn(pv.m, m.id)) pvPut(m, "hp", pv.m[m.id]); });
        var hh = s.chars && s.chars[s.hero]; if (hh && hh.ps && pv.ps != null && isFinite(+pv.ps)) hh.ps.hp = Math.max(0, Math.min(1, +pv.ps));
      }
    } catch (x) {}
    delete s.pitVit;
  }
  var maxId = 0, n = 0;
  for (id in s.chars) {
    var c = s.chars[id], C = c && typeof c === 'object' && own(DS.CLASSES, c.cls) && DS.CLASSES[c.cls];
    if (!C || !(+id >= 1)) { delete s.chars[id]; continue; }
    c.id = +id; maxId = Math.max(maxId, c.id); n++;
    c.L = Math.max(1, Math.min(110, Math.round(+c.L || 1))); if (c.tk != null && !(DS.ascCls && DS.ascCls(c.tk))) delete c.tk; if (c.asU != null) { var cu = c.tk && DS.ascUFix ? DS.ascUFix(c.asU) : null; if (cu) c.asU = cu; else delete c.asU; } if (c.asK != null) { if (c.tk && DS.ascKFix && Array.isArray(c.asK)) c.asK = DS.ascKFix(c.asK) || []; else delete c.asK; } c.exp = Math.max(0, +c.exp || 0);      // r42: 가문 줄의 레벨은 가주의 개인 레벨을 비춘다 (맞춤은 끝의 DS.pSync)
    c.hx = Math.max(0, +c.hx || 0); if (!c.hx) delete c.hx;      // r42: 가문 공훈
    ['w', 'a'].forEach(function (sl) { if (c[sl] && DS.gearRepair) c[sl] = DS.gearRepair(c[sl]); var gd = DS.gear(c[sl]); if (!gd || gd.slot !== sl) c[sl] = null; });      // 2.1.0: 누구나 무엇이든 입는다 (칸만 맞으면)
    delete c.mc; delete c.mg; delete c.relic; delete c.gt;      // 2.1.0: 유물 칸은 없어졌다
    if (c.ps && typeof c.ps === 'object' && c.ps.ul != null && DS.skAlias) { c.ps.ul = DS.skAlias(c.ps.ul); if (!own(DS.ULTS, c.ps.ul)) { delete c.ps.ul; delete c.ps.ulr; } }      // 2.2.5: 승려의 옛 필살기 이름 → 무투가의 것 (모르는 이름은 지운다 — 다시 굴린다)
    var person = +id === hid0 || c.pid != null || c.hp != null || c.name != null;      // 4.0: 사람 칸은 대장 줄(과 아직 옮기지 않은 옛 줄)에만 채운다 — 새 모양 깃발 줄에 새로 만들지 않는다
    if (person) { c.down = !!c.down; c.name = typeof c.name === 'string' ? c.name : ''; c.hp = c.hp == null ? 1 : Math.max(0.01, Math.min(1, +c.hp || 1)); }
    c.mp = c.mp == null ? 1 : Math.max(0, Math.min(1, +c.mp || 0));
  }
  if (!n) return null;
  // 가방의 장비, 용병 명부
  if (!s.gear || typeof s.gear !== 'object' || Array.isArray(s.gear)) s.gear = {};
  for (k in s.gear) { var gn = Math.round(+s.gear[k] || 0), gk = DS.gearRepair ? DS.gearRepair(k) : (DS.gear(k) ? k : null); delete s.gear[k]; if (gk && gn > 0) s.gear[gk] = (s.gear[gk] || 0) + gn; }      // 모르는 옵션은 벗겨서 기본형으로 살린다
  var mid = 0;
  s.mercs = (Array.isArray(s.mercs) ? s.mercs : []).filter(function (m) {
    if (!m || typeof m !== 'object' || !own(DS.MERCS, m.type)) return false;
    m.g = Math.max(1, Math.min(5, Math.round(+m.g || 1))); m.id = Math.round(+m.id || 0); m.o = own(s.chars, m.o) ? +m.o : 0; m.hp = m.hp == null ? 1 : Math.max(0.01, Math.min(1, +m.hp || 1));
    // 이름·생김새·특성·공훈: 없던 용병에게는 아이디에서 정해 준다 (다시 읽어도 같게)
    if (!m.n || typeof m.n !== 'string') m.n = DS.MERC_NAMES[(Math.abs(m.id) * 7 + 3) % DS.MERC_NAMES.length];
    m.v = Math.max(0, Math.min(3, Math.round(m.v == null ? m.id % 4 : +m.v || 0)));
    if (!own(DS.TRAITS, m.t)) { var tk = Object.keys(DS.TRAITS); m.t = tk[(Math.abs(m.id) * 5 + 1) % tk.length]; }
    delete m.x; m.k = Math.max(0, Math.round(+m.k || 0)); m.b = Math.max(0, Math.round(+m.b || 0));
    if (m.L == null && m.o && own(s.chars, m.o)) { m.L = +s.chars[m.o].L || 1; if (m.L > 70) m.fz = 1; }      // 레벨 칸이 없는 줄(시험용 옛 저장): 선 가문의 레벨에서 (이어 하기는 Save.read 가 이미 막는다)
    if (m.fz != null) { if (m.fz) m.fz = 1; else delete m.fz; } if (m.tz != null || m.tk != null) { if (m.fz && DS.ascOk && DS.ascOk(m)) m.tz = 1; else { delete m.tz; delete m.tk; } } m.L = Math.max(1, Math.min(m.fz ? (m.tz ? 110 : 100) : 70, Math.round(+m.L || 1))); m.exp = Math.max(0, +m.exp || 0);      // r42: 개인 단·레벨
    if (m.q != null && !(DS.QUIRKS && own(DS.QUIRKS, m.q))) delete m.q;
    if (m.s != null && !own(DS.SKILLS, DS.skOld ? (m.s = DS.skOld(m.s, DS.mClsOf ? DS.mClsOf(m) : null)) : DS.skAlias ? (m.s = DS.skAlias(m.s)) : m.s)) delete m.s;      // 2.2.6: 옛 깃발의 기술 → 그 병과의 새 기술 (DS.SK_OLD)
    if (m.ul != null) { m.ul = DS.skAlias ? DS.skAlias(m.ul) : m.ul; if (!own(DS.ULTS, m.ul)) delete m.ul; }      // 2.2.5: 옛 필살기 이름
    if (m.bk != null) m.bk = Math.max(0, Math.round(+m.bk || 0)); if (m.sv != null) m.sv = Math.max(0, Math.round(+m.sv || 0));
    if (m.h != null) { if (m.h && m.o) m.h = 1; else delete m.h; }      // 4.0: 깃발을 든다 (인구를 차지하지 않는다)
    if (m.cast != null && !(DS.CAST_NAME && own(DS.CAST_NAME, m.cast))) delete m.cast;
    if (m.sb != null) { if (m.sb && !m.h) { m.sb = 1; m.o = 0; } else delete m.sb; }      // 2.2.0: 막사 (가문에 매이지 않는다)
    if (m.kn != null) { if (m.kn) m.kn = 1; else delete m.kn; }      // 2.2.0: 맹주 집 사람 (가문원)
    if (m.nc != null && !(own(DS.CLASSES, m.nc) && !DS.CLASSES[m.nc].master)) delete m.nc;      // 2.2.0: 받은 가문 병과
    delete m.gm;
    if (m.asU != null) { var mu = m.tz && DS.ascUFix ? DS.ascUFix(m.asU) : null; if (mu) m.asU = mu; else delete m.asU; }
    if (m.asK != null) { if (m.tz && DS.ascKFix && Array.isArray(m.asK)) m.asK = DS.ascKFix(m.asK) || []; else delete m.asK; }      // 8.9.82: 선대에게 이어받은 기술      // 2.28.3: 하나가 되기 전 세 사람의 필살기
    if (m.as3 != null) { if (Array.isArray(m.as3) && m.tz) m.as3 = m.as3.slice(0, 3).map(function (x) { return String(x == null ? '' : x).slice(0, 16); }); else delete m.as3; }      // 2.28.0: 초월한 셋의 이름
    if (m.fu3 != null) { if (Array.isArray(m.fu3) && m.fz) m.fu3 = m.fu3.slice(0, 3).map(function (x) { return String(x == null ? '' : x).slice(0, 16); }); else delete m.fu3; }      // 2.2.9: 합일한 셋의 이름 (대표 가주에게만)
    mid = Math.max(mid, m.id);
    return m.id > 0;
  });
  // 깨진 저장의 거대한 배열만 막는다 (300). 4.0 (②-2-4): 가계·깃발에 걸린 줄(든 사람 h · 열쇠 cast · 가계도 pid · 잠금 lk · 깃발 밑 o)은 앞으로 모으고, 자를 때는 막사 일반 줄만 자른다
  if (DS.bnCap) DS.bnCap(s, 300); else s.mercs = s.mercs.slice(0, 300);
  s.mercs.forEach(function (m) {
    if (typeof m.it === 'string' && m.it.indexOf('mg_') === 0 && own(DS.RETIRED_ITEMS, m.it)) gone += DS.RETIRED_ITEMS[m.it].price;
    delete m.it;
  });
  if (gone > 0) { s.gold = (+s.gold || 0) + gone; Object.defineProperty(s, '_goneGold', { value: gone, configurable: true }); }
  if (!s.lock || typeof s.lock !== 'object' || Array.isArray(s.lock)) s.lock = {};      // 장비 잠금: 배열이면 JSON 에 남지 않아 잠금이 사라진다
  var soNew = !Array.isArray(s.sortie);      // 2.2.8: 출전 칸이 없던 옛 저장 — 맨 끝(모든 정리 뒤)에 가장 센 둘로
  if (s.sortieBack != null) { var sbk = s.sortieBack; if (!sbk || typeof sbk !== 'object' || !Array.isArray(sbk.h)) delete s.sortieBack; else s.sortieBack = { h: sbk.h.map(Number).filter(function (h) { return own(s.chars, h); }).slice(0, 2), g: Math.max(0, Math.min(2, Math.round(+sbk.g || 0))) }; }      // 7.4.0
  if (s.sortie != null) {      // 2.2.8 출전 (맹주 밖 가주 둘): [{ h: 가문 번호, m: 가주 번호, n: 이름 }] — 깨진 칸은 걷고, 없으면 DS.sortieFix 가 가장 센 둘로 (옛 저장)
    s.sortie = Array.isArray(s.sortie) ? s.sortie.filter(function (e) { return e && typeof e === 'object' && int(e.h) && own(s.chars, e.h); }).slice(0, 2).map(function (e) { var o = { h: +e.h, m: int(e.m) ? +e.m : 0 }; if (typeof e.n === 'string') o.n = e.n.slice(0, 24); return o; }) : [];
  }
  if (s.sortieGap != null) { var sg = Math.round(+s.sortieGap); if (sg > 0 && sg <= 2) s.sortieGap = sg; else delete s.sortieGap; }      // 2.6.3: 일부러 비워 둔 출전 자리 수
  if (s.sortieNews != null) { if (!Array.isArray(s.sortieNews)) delete s.sortieNews; else s.sortieNews = s.sortieNews.filter(function (n) { return n && typeof n === 'object' && typeof n.in === 'string'; }).slice(-6).map(function (n) { return { out: typeof n.out === 'string' ? n.out.slice(0, 24) : '', in: n.in.slice(0, 24), why: String(n.why || '').slice(0, 6) }; }); }
  if (DS.mercTidy) DS.mercTidy(s, 1);      // 2.2.0: 자리 불변식 (가주 하나 · 가문원은 맹주 가문 · 그 밖은 막사) · 2.15.1: 성 맞추기는 가계도를 고친 뒤 (DS.linFix)
  if (!Array.isArray(s.fallen)) s.fallen = [];
  s.fallen = DS.fallenTrim(s.fallen.filter(function (f) { return f && typeof f === 'object'; }));
  s.fallen.forEach(function (f) { f.g = Math.max(1, Math.min(5, Math.round(+f.g || 1))); if (typeof f.n !== 'string') f.n = ''; if (f.nk != null && typeof f.nk !== 'string') delete f.nk; if (f.lw != null) { if (typeof f.lw !== 'string') delete f.lw; else f.lw = Array.from(f.lw).slice(0, 24).join(''); } });      // r32: 마지막 한마디 (24자)      // 막사의 추모 목록이 GRADES[f.g] 를 읽는다
  s.mnid = Math.max(+s.mnid || 1, mid + 1);
  if (s.ltk != null) { s.ltk = Math.max(0, Math.min(999, Math.round(+s.ltk || 0))); if (!s.ltk) delete s.ltk; }
  if (s.wtk != null) { s.wtk = Math.max(0, Math.min(99, Math.round(+s.wtk || 0))); if (!s.wtk) delete s.wtk; }      // 2.21.0 위인 모집권 (없어도 된다)      // 2.14.0 전설 영웅 모집권 (없어도 된다)
  // 5.32.0 모집권은 한 가지다 (영웅관에는 위인만 오므로 영웅 · 위인 · 전설 영웅 모집권이 같은 일을 한다). 옛 저장의 두 표는 영웅 모집권으로 합친다
  if (s.ltk > 0 || s.wtk > 0) { s.tickets = Math.max(0, Math.round(+s.tickets || 0)) + (s.ltk || 0) + (s.wtk || 0); }
  delete s.ltk; delete s.wtk;
  if (s.gotMail != null) { if (Array.isArray(s.gotMail)) s.gotMail = s.gotMail.filter(function (x) { return typeof x === 'string' && x.length <= 40; }).slice(-50); else delete s.gotMail; }      // 2.7.3 운영진 선물 우편
  if (s.pmail != null) { s.pmail = DS.giftInbox(s); if (!s.pmail.length) delete s.pmail; }
  s.tickets = Math.max(0, Math.round(+s.tickets || 0)); s.pity = Math.max(0, Math.round(+s.pity || 0)); s.hpity = Math.max(0, Math.round(+s.hpity || 0));      // 2.2.4: hpity = 닫힌 가문을 연달아 못 연 모집 수 (옛 저장은 0)
  if (s.blades !== undefined) {      // 칼무덤 (blades.js): { n 뽑은 수, p 마지막 전설 뒤로 뽑은 수 } — 정수만, p 는 0 ~ 천장 − 1. 모양이 틀리면 버린다
    var bl = s.blades, bn = bl && typeof bl === 'object' && !Array.isArray(bl) ? Math.round(+bl.n) : NaN, bp = bl && typeof bl === 'object' ? Math.round(+bl.p || 0) : 0, bmax = ((DS.BLADES && DS.BLADES.pity) || 10) - 1;
    if (!(bn >= 0 && bn < 1e9)) delete s.blades; else s.blades = { n: bn, p: Math.max(0, Math.min(bmax, bn, isFinite(bp) ? bp : 0)) };
  }
  if (s.rh != null) { if (!s.rh || typeof s.rh !== 'object' || Array.isArray(s.rh)) delete s.rh; else { s.rh = { h: Math.max(0, Math.min((DS.RECRUIT && DS.RECRUIT.max) || 40, +s.rh.h || 0)), t: Math.max(0, +s.rh.t || 0) }; } }      // r35 모집 열기
  s.nid = Math.max(+s.nid || 1, maxId + 1);
  if (!own(s.chars, s.hero)) s.hero = +Object.keys(s.chars)[0];
  s.hero = +s.hero;
  s.party = (Array.isArray(s.party) ? s.party : []).map(function (p) { return +p; }).filter(function (p, i, a) { return own(s.chars, p) && a.indexOf(p) === i; });
  if (!s.party.length) s.party = [s.hero];      // 2.2.0: 끝의 DS.pSync → DS.partySync 가 가주가 선 가문 모두로 맞춘다
  for (k in s.cleared) if (!(+k >= 1 && +k <= DS.SCENARIOS.length)) delete s.cleared[k];
  if (s.runs != null) { var rr = DS.runsFix ? DS.runsFix(s.runs) : null; if (rr) s.runs = rr; else delete s.runs; }      // 2.3.2: 대가 끊겨 처음부터 다시 걸은 기록 (옛 저장에는 없다)
  if (s.fin32 != null) { var f32 = DS.fin32Fix ? DS.fin32Fix(s.fin32) : null; if (f32) s.fin32 = f32; else delete s.fin32; }      // 7.3.0 마지막 싸움의 도전 기록 { g, n, best } (final.js · 옛 저장에는 없다)
  delete s.erLast; delete s.erPrev; delete s.erN; if (s.seen && typeof s.seen === 'object') delete s.seen.erase;      // 2.9 마지막 싸움: 30번의 「이름 지우기」를 걷었다 — 옛 저장의 그 기록(지워진 이름 · 지킨 수 · 시도 수)은 더 읽지 않는다 (지워진 이는 그때 이미 쓰러짐으로 적혔다)
  if (!own(DS.ZONES, s.town) || !DS.ZONES[s.town].town) s.town = 'haemil';
  if (!own(DS.ZONES, s.zone)) { s.zone = s.town; s.pos = null; }
  if (!s.pos || typeof s.pos !== 'object' || !int(s.pos.x) || !int(s.pos.y) || s.pos.x < 0 || s.pos.y < 0) s.pos = null;      // 자리가 숫자 칸이 아니면 지역 입구에서 다시 선다 (그대로 두면 이어하기에서 넘어진다)
  else s.pos = { x: s.pos.x, y: s.pos.y };
  s.visited[s.town] = true; s.visited[s.zone] = true;
  s.gold = Math.max(0, Math.round(+s.gold || 0)); pitFix(s);
  s.kills = Math.max(0, Math.round(+s.kills || 0)); s.time = Math.max(0, +s.time || 0); s.crest = !!s.crest;
  s.opt.speed = DS.spdOf();
  s.v = Math.max(+s.v || 2, 2);
  if (DS.linFix) DS.linFix(s);
  if (DS.lootFix) DS.lootFix(s);      // 장비 내력(save.gh): 깨진 칸·지니지 않는 기록을 걷는다. 옛 저장은 빈 칸 (SAVE_V 그대로)
  if (DS.hlFix) DS.hlFix(s);      // 2.5.0 유품(save.gh[식별자].hl): 깨진 칸은 걷는다. 옛 저장은 없음 (heirloom.js)
  if (DS.winsFix) DS.winsFix(s);      // 4.3.0 연승 (wins.js)
  if (DS.starsFix && (s.stars != null || s.starPaid != null)) DS.starsFix(s);      // 4.2.0 별 모으기 (stars.js): 깨진 칸은 걷는다. 옛 저장은 칸이 없다 (깬 판은 읽을 때 별 하나로 센다)
  if (DS.r26Fix) DS.r26Fix(s, was26);      // 2.6.0: 떠난 이의 장비 수(P.d.gb) · 넘기고 떠난 표시(P.d.nk) · 맹주 자리에 앉은 때(P.sat). 옛 저장은 없음 — 소급하지 않는다 (handover.js)
  if (DS.journeyFix) DS.journeyFix(s);      // 5.16.0 본편에서 이긴 가장 짧은 시간
  if (DS.dexSlipFix) DS.dexSlipFix(s);      // 5.17.0 도감 쪽지(save.dxn): 새로 적힌 몬스터 종류 (dexslip.js)
  if (DS.moonFix) DS.moonFix(s);      // 5.8.0 붉은 달(save.moon): 그 달의 번호 · 잡은 수 · 받은 상 · 최고 기록 (nighthunt.js)
  if (typeof s.supperCls !== 'string' || !DS.CLASSES[s.supperCls]) delete s.supperCls;      // 이 판의 첫 병과
  if (DS.gapFix) DS.gapFix(s);      // 5.x 의 이야기가 남긴 칸을 다듬는다
  if (DS.watchFix) DS.watchFix(s);      // 5.x 의 이야기가 남긴 칸을 다듬는다
  if (DS.expFix) DS.expFix(s);      // 5.4.0 다섯 고개(save.exp5): 날짜 · 그날 최고 깃발 · 얻은 문양 (expedition.js)
  if (DS.msnFix) DS.msnFix(s);      // 2.5.0 선대의 훈수(save.msn): 이번 대의 열쇠 · 보상 받은 판 · 들어간 수 (mission.js)
  if (DS.chFix) DS.chFix(s);      // 2.5.0 판의 선택지(save.chs): 이번 대에 고른 것 (choice.js)
  if (DS.ageFix) DS.ageFix(s);      // 나이: 세계 달력·나이·수명 (옛 저장은 결정적으로, SAVE_V 그대로)      // 가계도(2.9): 성별·성·사람 명부·관. 옛 저장은 결정적으로 배정 (SAVE_V 를 올리지 않아도 된다)
  if (DS.bnFix) DS.bnFix(s, wasBn);      // 4.0: 부대원 + 깃발 — 불변식 넷을 검사하고 어긴 줄만 변환한다 (두 번 돌려도 같다)
  if (DS.fuseUnions) DS.fuseUnions(s);      // r42: 옛 묶음 기록은 없어졌다 (비운다)
  if (DS.pSync) DS.pSync(s);      // r42: 가문 줄 ← 가주의 개인 레벨
  if (DS.daeFix) DS.daeFix(s);      // 2.6.4: 大 가문 (fzShutFix 가 선 병과의 기록을 지우기 전에 읽는다)
  if (DS.fzShutFix) { DS.fzShutFix(s); if (DS.fzWakeTick) DS.fzWakeTick(s); }      // 2.2.9: 합일로 잠든 가문 (세대가 이미 바뀌었으면 깨운다)
  if (s.fzWake != null && !(Array.isArray(s.fzWake) && s.fzWake.every(function (k) { return typeof k === 'string' && own(DS.CLASSES, k) && !DS.CLASSES[k].master; }))) delete s.fzWake;
  if (DS.nemFix) DS.nemFix(s);      // 2.16.0: 숙적 (없어도 되는 칸, nemesis.js)
  if (DS.cnFix) DS.cnFix(s);      // 2.16.0: 연대기 영상(save.film) · 장례 기록(가계 기록 줄과 추모 기록의 fn) — 모두 없어도 되는 칸 (film.js · funeral.js)
  if (DS.playFix) DS.playFix(s);      // 2.14.0: 들판의 놀거리 칸 (원정 · 볼거리 · 소탕 · 도감 · 게이지 — 모두 없어도 되는 칸, play.js)
  if (soNew) s._soNew = 1;      // 2.2.8: 읽기(Save.read · peek)가 모든 정리(겉의 fixSave 들까지) 뒤에 출전을 새로 고른다 (soFresh)
  return s;
};
// 2.2.8: 출전 칸이 없던 옛 저장 → 맹주 + 가장 센 가주 둘 (소식 없이). 정리하는 동안 잠깐 채운 것은 버린다
function soFresh(s) {
  if (s && DS.duetClean) DS.duetClean(s);
  if (!s || !s._soNew) return s;
  delete s._soNew; delete s.sortie; delete s.sortieNews;
  var hold = DS.sortieHold; DS.sortieHold = null;
  try { if (DS.partySync) DS.partySync(s); } finally { DS.sortieHold = hold; }
  return s;
}
DS.Save = {
  // 저장을 읽는다. 낡은 판이면 옮기고, 옮기기 전 원본은 따로 남긴다.
  KEY: KEY, OLD_KEY: OLD,
  load: function () {
    var raw = get(KEY), s = null;
    if (raw && newerOf(raw)) return null;      // 더 새 판의 저장: 깨진 것으로 떠 두지도 않는다 (타이틀이 newerLocal 로 안내한다)
    try { s = this.read(raw); } catch (e) { s = null; }
    if (!s && raw) set(KEY + '_broken', raw);      // 살리지 못한 저장은 버리지 않고 따로 남긴다 (새로 시작해도 이 칸은 덮어쓰지 않는다)
    return s;
  },
  oldRaw: function () { return get(OLD) || get(OLD + '_bak') || get(OLD1) || get(OLD1 + '_bak'); },      // 옛 판의 저장 (읽기 전용 — r42: 안내만 한다)
  archived: function () { return !!this.oldRaw(); },      // r42: 이 기기에 보관된 옛 기록이 있는가
  archNote: function () { var m = this.meta(); if (m.arch5 || !this.archived()) return false; return true; },      // 2.7.1: 다시 새 판 — 한 번 더 (arch5)      // 2.1.0: 새 판 — 2.0.0 의 안내를 본 이도 한 번 더 (arch4)      // 처음 한 번 「새 시대가 열렸다」
  archSeen: function () { this.setMeta({ arch3: 1, arch4: 1, arch5: 1 }); },
  isOld: function (raw) { var s = typeof raw === 'string' ? parse(raw) : raw; return !!(s && typeof s === 'object' && s.chars && !newerOf(s) && verOf(s) < (DS.SAVE_ERA || DS.SAVE_MIN)); },      // 2.7.1: SAVE_ERA
  // 저장 글을 읽어 지금 구조로 만든다. 살릴 수 없으면 null (넘어질 수도 있다 — load 가 받는다).
  read: function (raw) {
    var s = parse(raw);
    if (!s || typeof s !== 'object' || !s.chars || typeof s.chars !== 'object') return null;
    if (newerOf(s)) return null;      // 더 새 판의 저장은 읽지 않는다 (판 내림은 없다)
    if (verOf(s) < DS.SAVE_MIN) return null;      // ㉑ 옛 판(v11 이하)의 저장은 이어 하지 않는다 — v12 는 판 올림
    s.v = verOf(s);
    var from = s.v, moved = false;
    if (from < DS.SAVE_V) {
      set(KEY + '_bak', raw);
      scrub(s);
      while (s.v < DS.SAVE_V) { var m = MIGRATE[s.v]; if (!m) break; m(s); moved = true; }
      s.hist = (Array.isArray(s.hist) ? s.hist : []).concat([{ from: from, to: s.v, ver: DS.VERSION }]);
    }
    s = soFresh(DS.fixSave(s)); if (!s) return null;
    if (DS.noRare && DS.noRare(s)) moved = true;      // 2.22.0: 희귀 등급은 없다 (옛 희귀는 영웅으로 · norare.js)
    if (DS.giftMail && DS.giftMail(s)) moved = true;      // 2.7.3: 그때 플레이하던 저장에 운영진 선물 우편
    // 회귀자인데 아직 특전을 받지 못한 저장이면 지금 드린다
    var r = this.legacy();
    if (r && !s.perk) { DS.grantReturnee(s, r, true); moved = true; }
    if (moved) this.store(s);
    return s;
  },
  // 미리 보기용: read 와 같은 판 올림·바로잡기를 하되 이 기기 저장(localStorage)은 건드리지 않는다 (이사 가져오기 비교 창 — migrate.js)
  peek: function (raw) {
    try {
      var s = parse(raw);
      if (!s || typeof s !== 'object' || !s.chars || typeof s.chars !== 'object') return null;
      if (newerOf(s)) return null;      // 더 새 판 — 부르는 쪽은 DS.Save.newer(raw) 로 먼저 가려 안내한다
      if (verOf(s) < DS.SAVE_MIN) return null;      // ㉑ 옛 판 저장 — 부르는 쪽은 DS.Save.isOld(raw) 로 가려 「새 시대를 연다」로
      s.v = verOf(s);
      var from = s.v;
      if (from < DS.SAVE_V) { scrub(s); while (s.v < DS.SAVE_V) { var m = MIGRATE[s.v]; if (!m) break; m(s); } }
      s = soFresh(DS.fixSave(s)); if (s) s._from = from;
      return s;
    } catch (e) { return null; }
  },
  store: function (s) {
    DS.Save.why = '';
    if (!s || newerOf(s)) { DS.Save.why = 'newer'; return false; }
    var cur = get(KEY), m = cur && /^\{"v":(\d+)[,}]/.exec(cur);      // 이 칸에 더 새 판의 저장이 있으면 덮어쓰지 않는다 (옛 판 탭이 새 판 저장을 지우지 않게. 맨 앞 "v" 만 싸게 본다)
    if (m && +m[1] > DS.SAVE_V) { DS.Save.why = 'newer'; return false; }
    var nre = /"need":"(\d+\.\d+\.\d+)"/g, nd, hit = false;      // 4.2.0: 저장 번호는 같아도 더 새 판이 쓴 저장(need)이면 덮지 않는다 (싸게 먼저 보고, 걸리면 제대로 읽어 확인). 4.3.0: 글 안의 모든 need 를 본다
    while (cur && !hit && (nd = nre.exec(cur))) if (needNewer(nd[1])) hit = true;
    if (hit && newerOf(cur)) { DS.Save.why = 'newer'; return false; }
    s.ver = DS.VERSION; var ok = set(KEY, JSON.stringify(s)); if (!ok) DS.Save.why = 'full'; return ok;
  },
  newer: function (raw) { return newerOf(raw); },      // 저장 글·객체가 더 새 판이면 그 판 번호, 아니면 0
  newerLocal: function () { return newerOf(get(KEY)); },      // 이 기기 저장이 더 새 판인가
  raw: function () { return get(KEY); },      // 이어할 저장 글 (4.0 은 새 키만)
  has: function () { return !!get(KEY); },
  wipe: function () { try { localStorage.removeItem(KEY); } catch (e) {} },      // 새로 시작: 새 키만 지운다 — 옛 키는 옛 판의 저장이라 그대로
  meta: function () { return parse(get(META)) || {}; },
  setMeta: function (patch) { var m = this.meta(); for (var k in patch) m[k] = patch[k]; set(META, JSON.stringify(m)); return m; },
  // 1.0 판의 기록 (한 번 읽으면 따로 적어 두어, 예전 저장이 지워져도 회귀자임을 기억한다)
  legacy: function () {
    var m = this.meta(); if (m.returnee) return m.returnee;
    var o = parse(get(LEGACY)); if (!o || typeof o !== 'object' || !Array.isArray(o.units)) return null;
    var cleared = 0, top = 1, k;
    for (k in (o.cleared || {})) cleared++;
    o.units.forEach(function (u) { top = Math.max(top, +u.lv || 1); });
    var r = { from: '1.0', name: String(o.name || '').slice(0, 8), cleared: Math.min(32, cleared), top: top };
    this.setMeta({ returnee: r });
    return r;
  }
};
// 회귀자 특전: 예전 기록에 따라 조금씩 다르다
DS.returneePerk = function (r, late) {
  var c = r ? r.cleared || 0 : 0;
  var p = { rank: c >= 32 ? '끝을 본 회귀자' : c >= 16 ? '노련한 회귀자' : c >= 5 ? '돌아온 회귀자' : '회귀자',
            exp: c >= 32 ? 0.2 : c >= 16 ? 0.15 : 0.1, gold: 500 + 100 * c, items: { herb: 5 + (c >= 8 ? 3 : 0), mana: 3, endo: 2 }, cleared: c };
  p.tickets = late ? (c >= 32 ? 4 : c >= 16 ? 3 : 2) : 0;      // 이미 진행한 판에 밀린 특전만 보존한다.
  p.lines = ['칭호 「' + p.rank + '」', '시작 골드 +' + p.gold, '약초 ' + p.items.herb + ', 마나초 3, 기운초 2'].concat(p.tickets ? ['영웅 모집권 ' + p.tickets + '장'] : [], '경험치 +' + Math.round(p.exp * 100) + '% (계속 유지)');
  return p;
};
// 저장에 특전을 적용한다. late = 이미 진행 중인 저장에 뒤늦게 드리는 경우
// 2.7.3 운영진 선물 우편: 이 판이 나올 때 이미 플레이하던 저장(마지막으로 저장한 판이 그보다 옛것)에 한 번 — 새로 시작한 판에는 오지 않는다.
//   s.pmail = 받기 전의 우편 [{ id, t, b, tk }] · s.gotMail = 받은 우편 id. 화면은 이어하기 뒤 DS.showGiftMail 로 연다 (받기를 눌러야 들어간다)
// 5.18.0까지의 운영 우편은 모두 종료. 받은 수량과 사용한 표는 저장에 그대로 둔다.
// 5.70.0 (주인 요청 「최근 접속 유저에게 뽑기권 10장 선물」): 이 판 전부터 하던 판이 있고 until 까지 들어온 사람에게 한 번. 온 편지는 그 뒤에도 받을 수 있다.
DS.GIFT_MAIL = [{ id: 'xmas26', t: '성탄 선물이 왔어요', b: '함께해 주셔서 고맙습니다. 영웅 모집권 10장을 드려요. 메리 크리스마스!', from: '전민동 회관', tk: 10, before: '5.70.0', until: Date.parse('2027-01-01T00:00:00+09:00') },
  // 6.8.2 (주인 요청): 한 사람에게만 가는 편지. to = 처음에 적은 이름(DS.playerName)을 바꾼 값 (저장소가 공개라 이름은 적지 않는다). 새로 시작한 판에는 가지 않는다
  { id: 'to1226a', to: '1ggeg22', t: '이세계에서 온 편지', b: '열겜에 감사드립니다...', from: '이세계의 관장자 찡규민', gold: 1000000, before: '6.8.2' },
  // 7.4.2 (주인 요청): 한 사람에게만 가는 편지
  { id: 'to1226b', to: '1ywx18j', t: '선물이 도착했어요', b: '100만 골드와 영웅 모집권 30장을 드려요. 즐겁게 놀다 가세요!', from: '전민동 회관', gold: 1000000, tk: 30, before: '7.4.2' },
  { id: 'to1226c', to: '1ywx18j', t: '선물이 도착했어요', b: '강화 보호 부적 20장과 100만 골드를 드려요. 즐겁게 놀다 가세요!', from: '전민동 회관', gold: 1000000, prot: 20, before: '7.4.4' },
  { id: 'to1226d', to: '1ggeg22', t: '선물이 도착했어요', b: '강화 보호 부적 5장을 드려요. 즐겁게 놀다 가세요!', from: '전민동 회관', prot: 5, before: '7.4.4' },
  // 8.7.1 (주인 요청): 한 사람에게만 가는 편지
  { id: 'to1227a', to: 'xgntff', t: '개척자에게 온 유산', b: '누구보다 먼저 이 길을 걸어 준 개척자에게. 그대가 앞장서 걸은 길이 모두의 지도가 되었다! 이천 년 전 열 영웅의 하나, 나 쥬신형이 남긴 유산 100만 골드를 전한다. 악!', from: '고대의 열 영웅, 해병 쥬신형', gold: 1000000, before: '8.7.1' },
  // 8.7.1 (주인 요청): 모두에게 가는 긴급 우편. due 가 붙은 편지는 그 시각(until)이 지나면 받지 않은 것도 사라진다
  { id: 'war1227', all: 1, due: 1, t: '긴급! 전쟁 준비 지원금', b: '오늘 밤 한빛탑 위에 검은 해가 뜬다! 장비를 다지고 전당에 챔프를 올려 두자. 전쟁 준비 지원금 100만 골드를 보낸다. 오늘 저녁 8시 30분까지만 받을 수 있다. 늦으면 사라진다!', from: '전민동 회관', gold: 1000000, until: Date.parse('2026-12-27T20:30:00+09:00') },
  // 8.9.15 (주인 요청): 모두에게 가는 새해 선물. 1월 7일까지 들어온 사람에게 한 번 (하던 판 · 새 판 모두). 도착한 편지는 그 뒤에도 받을 수 있다
  { id: 'ny2027', all: 1, t: '새해 복 많이 받으세요', b: '2027년 새해가 밝았어요. 지난 한 해 함께 걸어 주셔서 고맙습니다. 새해 선물로 100만 골드를 드려요. 올해도 건강하고, 좋은 일만 가득하길 바라요!', from: '전민동 회관', gold: 1000000, until: Date.parse('2027-01-08T00:00:00+09:00') },
  // 8.9.22 (주인 요청): 한 사람에게만 가는 편지
  { id: 'to0101a', to: '1ggeg22', t: '잃어버린 무기를 대신해', b: '강화하다가 아끼던 전설 무기를 잃었다는 이야기를 들었어요. 마음이 쓰여 100만 골드와 강화 보호 부적 10장을 보내요. 다음에는 부적을 바르고 두드려 보세요!', from: '전민동 회관', gold: 1000000, prot: 10, before: '8.9.22' },
  // 8.9.28 (주인 요청): 한 사람에게만 가는 편지. 사라진 장비를 같은 것으로 돌려준다
  { id: 'to0101b', to: '1ggeg22', t: '맹세의 검을 돌려드려요', b: '아끼던 맹세의 검 +8이 사라졌다는 이야기를 듣고 살펴봤어요. 까닭을 끝내 찾지 못했지만, 저희 쪽 잘못일 수 있어 같은 검을 다시 보내요. 불편을 드려 미안해요.', from: '전민동 회관', gear: 'sword.oath+8', before: '8.9.28' },
  { id: 'sun1227sorry', t: '첫 레이드에 불편을 드려 죄송합니다', b: '첫 레이드에서 전투가 불안정했고, 끝난 뒤에도 당첨자 표시가 바뀌어 혼란을 드렸습니다. 죄송합니다. 기다려 주신 모든 분께 50만 골드를 드립니다.', from: '전민동 회관', gold: 500000, before: '8.7.15' }];
DS.giftTo = function (n) { n = String(n == null ? '' : n).replace(/[\[\]\s]/g, '').toLowerCase(); var a = 2166136261; for (var i = 0; i < n.length; i++) { a ^= n.charCodeAt(i); a = Math.imul(a, 16777619) >>> 0; } return a.toString(36); };
function giftMine(g, s) { return !g.to || g.to === DS.giftTo(DS.playerName ? DS.playerName(s) : ''); }
function giftLetter(g, fresh) {
  var m = { id: g.id, t: g.t, b: g.b, from: g.from };
  ['tk', 'gold', 'ltk', 'wtk', 'prot', 'gear'].forEach(function (key) { if (g[key]) m[key] = g[key]; });      // 8.9.28: gear = 장비 한 점의 식별자
  if (fresh) m.nw = 1;
  return m;
}
function giftOver(g) { return !!(g.due && g.until && Date.now() >= g.until); }      // 기한이 지나 사라진 편지
// 켜 둔 사이에 기한이 지난 편지를 걷는다 (ui.js 의 우편 단추가 부른다)
DS.giftPrune = function (s) {
  if (!s || !Array.isArray(s.pmail) || !s.pmail.some(function (m) { return DS.GIFT_MAIL.some(function (g) { return m && g.id === m.id && giftOver(g); }); })) return false;
  s.pmail = DS.giftInbox(s); if (!s.pmail.length) delete s.pmail; return true;
};
DS.giftMail = function (s) {
  if (!s || !s.chars) return false;
  if (!DS.GIFT_MAIL.length && !s.pmail) return false;
  var got = Array.isArray(s.gotMail) ? s.gotMail : (s.gotMail = []), pm = DS.giftInbox(s), add = false, v = vnum(s.ver);
  DS.GIFT_MAIL.forEach(function (g) {
    if (g.until && Date.now() >= g.until || !giftMine(g, s)) return;
    if (g.fresh || (!g.all && (!v || v >= vnum(g.before))) || got.indexOf(g.id) >= 0 || pm.some(function (m) { return m && m.id === g.id; })) return;
    pm.push(giftLetter(g)); add = true;
  });
  if (pm.length) s.pmail = pm; else delete s.pmail;
  return add;
};
DS.giftFresh = function (s) {      // 2.7.4: 새로 시작한 판 (화면의 「새로 시작」만 부른다 — 봇 · 시험의 DS.newSave 는 받지 않는다)
  if (!s) return false; var pm = DS.giftInbox(s), got = Array.isArray(s.gotMail) ? s.gotMail : [], add = false;
  DS.GIFT_MAIL.forEach(function (g) { if ((g.fresh || g.all) && !(g.until && Date.now() >= g.until) && giftMine(g, s) && got.indexOf(g.id) < 0 && !pm.some(function (m) { return m && m.id === g.id; })) { pm.push(giftLetter(g, true)); add = true; } });
  if (pm.length) s.pmail = pm; else delete s.pmail; return add;
};
// 목록에서 내린 편지는 예전 저장에 남았어도 받을 수 없다.
// 받은 것과 겹친 것은 빼고, 내용과 수량은 늘 우편 목록에서 읽는다.
DS.giftInbox = function (s) {
  var list = [], seen = Array.isArray(s && s.gotMail) ? s.gotMail.slice() : [];
  if (s && Array.isArray(s.pmail)) s.pmail.forEach(function (m) {
    if (!m || seen.indexOf(m.id) >= 0) return;
    var g = DS.GIFT_MAIL.filter(function (x) { return x.id === m.id; })[0];
    if (!g || giftOver(g)) return;
    list.push(giftLetter(g, m.nw === 1)); seen.push(g.id);
  });
  return list;
};
// 한 통과 모두 받기는 같은 길로 처리한다. 누른 뒤에도 아직 남은 편지만 준다.
DS.giftClaim = function (s, ids) {
  var taken = [];
  if (!s || !Array.isArray(s.pmail)) return taken;
  s.pmail = DS.giftInbox(s).filter(function (m) {
    if (ids.indexOf(m.id) < 0) return true;
    var g = DS.GIFT_MAIL.filter(function (x) { return x.id === m.id; })[0];
    if (g.tk) s.tickets = (+s.tickets || 0) + g.tk;
    if (g.gold) s.gold = (+s.gold || 0) + g.gold;
    if (g.ltk) s.tickets = (+s.tickets || 0) + g.ltk;      // 5.32.0: 모집권은 한 가지
    if (g.wtk) s.tickets = (+s.tickets || 0) + g.wtk;
    if (g.prot) { s.items = s.items || {}; s.items.prot = Math.max(0, Math.round(+s.items.prot || 0)) + g.prot; }      // 강화 보호 부적: 가진 수에 그대로 더한다
    if (g.pwi) s.pwi = Math.min(10, Math.max(0, Math.round(+s.pwi || 0)) + g.pwi);
    if (g.gear && DS.gear && DS.gear(g.gear)) {      // 8.9.28: 장비 한 점. 가방에 넣고 잠근다 (줍는 길로 넣어 내력이 남는다. 전설은 가방이 차도 팔리지 않는다)
      var put = DS.lootPut ? DS.lootPut(s, g.gear, { at: '우편' }) : null;
      if (!put || put.sold || !(s.gear[g.gear] > 0)) { s.gear = s.gear || {}; s.gear[g.gear] = (s.gear[g.gear] || 0) + 1; }
      (s.lock = s.lock && typeof s.lock === 'object' ? s.lock : {})[g.gear] = 1;
    }
    (s.gotMail = Array.isArray(s.gotMail) ? s.gotMail : []).push(m.id);
    taken.push(m);
    return false;
  });
  if (!s.pmail.length) delete s.pmail;
  return taken;
};
DS.giftTake = function (s, id) {
  var m = DS.giftClaim(s, [id])[0] || {};
  DS.giftGold = m.gold || 0; DS.giftLtk = m.ltk || 0; DS.giftWtk = m.wtk || 0;
  return m.tk || 0;
};
DS.grantReturnee = function (s, r, late) {
  var p = DS.returneePerk(r, late), k;
  s.perk = { rank: p.rank, exp: p.exp, from: r.from, cleared: p.cleared };
  s.gold = (s.gold || 0) + p.gold;
  for (k in p.items) s.items[k] = (s.items[k] || 0) + p.items[k];
  s.tickets = (s.tickets || 0) + p.tickets;
  if (late) s.news = (s.news || []).concat(['회귀자 특전: 1.0 판을 해 주셔서 고맙습니다. 골드 ' + p.gold + ', 소모품, 영웅 모집권 ' + p.tickets + '장, 경험치 +' + Math.round(p.exp * 100) + '%를 드렸습니다.']);
  return p;
};
})();
