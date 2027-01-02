// 열 개의 깃발 — 화면: 타이틀, 가게, 입구, 메뉴, 결과
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui, josa = U.josa, $ = U.$, $$ = U.$$, h = U.h, esc = U.esc, sprTag = U.sprTag, charSpr = U.charSpr, toast = U.toast, overlay = U.overlay, A = U.A, G = DS.G;
function story(lines, cb, who) { return U.story(lines, cb, who); }      // 이야기 창은 game.js 의 것 (줄 객체·건너뛰기는 그쪽이 처리한다)
function lv(L) { return DS.lvText(L); }
function lvS(L) { return DS.tierOfL(L) + '단 Lv' + DS.lvOfL(L); }
function busy() { return !!(G.scn || (G.sim && G.sim.combat)); }
function coin(n) { return '<span class="cur">' + (U.svg ? U.svg('coin', 16, 'coin') : '<i class="coin"></i>') + '<b class="num">' + (typeof n === 'number' ? U.fmtN(n) : n) + '</b></span>'; }      // r26 art: 동전 아이콘 + 픽셀 숫자
// 공통 창: 제목 + 골드 + 닫기, 내용은 render() 가 다시 그린다. cls 'sub' = 다른 창 위에 뜨는 고르기 창
// r8 menus: 접어 두는 구역 — 이 판(페이지) 동안만 기억한다 (저장 칸 없음). data-pfold 단추는 sheet() 가 받는다.
var FOLD = {};      // 1.0.1: 부대 탭의 「출전 가문 편성」 긴 카드는 없앴다 (가주·가솔은 가문 칸 안에)
function pills(list) { list = (list || []).filter(Boolean); return list.length ? '<span class="pills">' + list.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '</span>' : ''; }      // r45 ui: 쉼표로 잇던 낱말 묶음 → 작은 알약
function foldBtn(key, label, sub) { var on = !!FOLD[key]; return '<button class="pfold' + (on ? ' on' : '') + '" data-pfold="' + key + '" aria-expanded="' + on + '"><b>' + label + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '<i aria-hidden="true">' + (on ? '▾' : '▸') + '</i></button>'; }
// r8 menus (ux 3): 같은 종류(제목+틀)의 창이 이미 열려 있으면 그 창과 그 위에 쌓인 창들을 닫고 그 자리에 다시 연다 — 지휘관 → 가계도 → 사람 → 지휘관 … 으로 겹이 끝없이 쌓이지 않게.
// 사이에 확인 창(modal)이나 sheet 가 아닌 창이 끼어 있으면 건드리지 않고 예전처럼 위에 쌓는다.
var SHEET_STEP = { '가문 사람|sub lgs': ['가문|', '인물|sub', '맹주|sub'] };
function sheetReuse(kind) {
  var st = Array.prototype.slice.call(document.querySelectorAll('.ov:not(.ghost)')), at = -1, i;
  for (i = 0; i < st.length; i++) if (st[i].shKind === kind) { at = i; break; }
  if (at < 0) {      // 가계도의 사람 카드는 디딤돌이다 — 거기서 지휘관·용병 창을 열면 카드 자리를 그 창이 차지한다
    var top = st[st.length - 1], step = top && SHEET_STEP[top.shKind];
    if (step && step.indexOf(kind) >= 0 && top.close) { top.close(); return st.length > 1 ? st[st.length - 2] : document.body; }
    return null;
  }
  var up = st.slice(at);
  if (!up.every(function (x) { return x.shKind && x.close && !x.classList.contains('modal'); })) return null;
  up.forEach(function (x) { x.close(); });      // 아래 것부터 닫는다 (위 창의 onclose 는 닫힌 부모를 다시 그리지 않는다)
  return at > 0 ? st[at - 1] : document.body;
}
// 2.6 가게 주인의 한 줄: 얼굴 + 지금 형편에 맞는 한마디 (규칙에 맞는 말만 한다 — 강화는 실패하면 부서진다 · 모집 값은 계절이 지나면 내린다 · 모집권은 값을 올리지 않는다 · 체력은 저절로 차지 않는다)
var KEEPER = {
  '대장간': { n: '대장장이', spr: 'npc_1', say: function (s) { return DS.ENH && !DS.ENH.safe ? '부서지면 제 탓 아닙니다. 확률 탓입니다.' : '두드리는 건 제가, 운은 손님이 맡습니다.'; } },
  '잡화점': { n: '잡화점 주인', spr: 'npc_2', say: function (s) { return !((s.items || {}).herb > 0) ? '약초가 하나도 없으시네요. 용감하십니다.' : '오늘 약초는 갑천에서 왔어요. 봉투 밑에 돌멩이는 빼고 달았고요.'; } },
  '성당': { n: '성당지기', spr: 'npc_3', say: function (s) { var hp = 1; try { hp = partyHp(); } catch (x) {} return (s.fallen || []).length || (DS.linCoffins && DS.linCoffins(s).length) ? '이름은 적어 두었습니다. 가끔 읽어 주세요.' : hp < 0.6 ? '많이 다치셨네요. 치료부터 하시지요.' : DS.streetTalk('church') || '체력은 쉬어도 아주 천천히 돌아옵니다. 들렀다 가세요.'; } },
  '근린공원': { n: '공원지기 순임', spr: 'npc_0', say: function (s) { var B = DS.BLADES, left = DS.bladesLeft ? DS.bladesLeft(s) : 10; return !B ? '' : left <= 1 ? '벤치 밑에 따로 뒀지. 이번엔 꼭 전설이 나와.' : s.gold < B.price ? '산책은 공짜야. 칼은 뽑을 때만 돈을 내면 돼.' : '나무 그늘이 좋지? 칼은 자루를 꼭 쥐고 뽑아 봐.'; } },
  '영웅관': { n: '영웅관 접수원', spr: 'npc_0', say: function (s) { var c = DS.recruitPrice(s, 0), heat = DS.recruitHeat(s); return (s.tickets || 0) > 0 ? '모집권 가져오셨네요. 그건 값이 안 오릅니다.' : s.gold < c ? (heat > 0 ? '이름값이 올랐어요. 계절이 바뀌면 내립니다.' : '외상은 안 됩니다. 골드를 모아 오세요.') : '한 번에 한 분씩 모십니다. 병과는 그날 운이에요.'; } }
};
var STREETS = { '대장간':'forge', '잡화점':'item', '근린공원':'blades', '성당':'church', '영웅관':'merc' };
function keeperPut(body, title) {
  var K = KEEPER[title], s = G.save; if (!K || !s || !body) return;
  var line = K.say(s), spr = DS.SPR && DS.SPR[K.spr] ? U.sprTag(K.spr, '', 2) : '';
  var k = STREETS[title], shop = k === 'forge' || k === 'item', park = k === 'blades';
  var place = shop ? DS.SHOP_NAME[k] : park ? '전민동' : k === 'merc' ? '전민시장 앞' : '근린공원 옆';
  if (park) spr = DS.parkKeeper();
  if (shop || park) line = DS.streetTalk(k) || line;
  var path = shop ? '<button class="to-park" data-park aria-label="근린공원으로 가기"><i></i>근린공원 ›</button>' : '';
  body.insertAdjacentHTML('afterbegin', '<div class="f26keep street-' + k + '"><span class="kf" aria-hidden="true">' + spr + '</span><p><b><strong>' + esc(place) + '</strong> · ' + esc(K.n) + '</b><q>' + esc(line) + '</q></p>' + path + '</div>');
  U.hydrate(body.firstElementChild);
}
function sheet(title, render, cls, after) {
  var kind = title || cls ? title + '|' + (cls || '') : '', under = kind ? sheetReuse(kind) : null;
  // 오른쪽 위 닫기는 overlay에서 붙인다. 아래 닫기 옆에는 으뜸 행동(o.foot)을 둔다.
  var o = overlay('<header class="sh"><h3>' + esc(title) + '</h3><span class="gold"></span></header><div class="sb"></div><div class="sfoot"></div>', cls || '');
  if (G.save && STREETS[title] && cls !== 'sub') {
    var street = STREETS[title];
    DS.streetVisit(street);
    o.setAttribute('data-street', street);
    if (DS.SHOP_USE[street]) {
      var words = street === 'blades' ? '전민동' : DS.SHOP_NAME[street];
      var letters = words.split('').map(function (ch, i) {
        var off = street === 'item' && i === 4 && !(G.save.cleared && G.save.cleared[DS.SCENARIOS.length]);
        return '<i' + (off ? ' class="unlit"' : '') + '>' + ch + '</i>';
      }).join('');
      $('.sh h3', o).insertAdjacentHTML('beforebegin', '<span class="street-board">' + letters + '</span>');
    }
    // 동네에서 바로 공원에 갔다 돌아와도 직전에 보던 가게와 스크롤은 남는다.
    if (street === 'forge' || street === 'item') o.addEventListener('click', function (e) {
      if (!e.target.closest('[data-park]') || !o.isConnected) return;
      A('tap');
      var child = DS.openBlades();
      if (child) child.onclose = function () { if (o.isConnected) o.draw(); };
    });
  }
  var footHtml = null;
  o.draw = function () {
    $('.gold', o).innerHTML = G.save ? (o.headX ? o.headX() : '') + coin(G.save.gold) : '';      // 2.7.2: headX = 골드 옆에 붙는 것 (영웅관: 모집권)
    var body = $('.sb', o), top = body.scrollTop;
    body.innerHTML = render(); U.hydrate(body); if (KEEPER[title] && cls !== 'sub') { try { keeperPut(body, title); } catch (x) {} } body.scrollTop = top;      // 2.6: 가게 주인의 한 줄 (가게 넷)
    var pr = o.foot ? o.foot() || '' : '', f = $('.sfoot', o), fh = '<button class="btn" data-close>닫기</button>' + pr;
    if (f && fh !== footHtml) { footHtml = fh; f.className = 'sfoot' + (pr ? ' two' : ''); f.innerHTML = fh; }
    if (after) after(body, o);      // 그린 뒤에 할 일 (남의 조각에 손잡이를 다는 등)
  };
  o.shKind = kind || '-';
  o.addEventListener('click', function (e) { var b = e.target.closest('[data-pfold]'); if (!b || !o.contains(b)) return; FOLD[b.dataset.pfold] = !FOLD[b.dataset.pfold]; A('tap'); o.draw(); });
  if (under && under.draw) { var close0 = o.close; o.close = function () { var was = o.isConnected; close0(); if (was && under.isConnected) under.draw(); }; }      // 다시 쓴 창을 닫으면 바로 아래 창을 새로 그린다 (원래 부모는 닫혔다)
  o.draw();
  return o;
}
U.sheet = sheet; U.FOLD = FOLD;      // 다른 파일(아이템 등)이 자기 창을 만들 때 쓴다
// r12 screen: 등급은 색 글씨가 아니라 깃발 눈금 개수로 (다섯째만 금). 부대원 1~5, 장비 보통 1 · 유니크 4 · 전설 5
// r45 ui: 사람의 등급은 눈금이 아니라 색 이름표 하나 (「희귀」). 등급 이름을 따로 또 쓰지 않는다. 눈금은 장비(보통·유니크·전설)에만 — label 을 주면 예전 눈금
function gpips(g, label) { if (label == null) return gbadge(g); return gpipsRaw(g, label); }
function gbadge(g, w) { if (w && w.wi && DS.WI_COL) return '<i class="gbdg g5 wi" style="--gc:' + DS.WI_COL + '" role="img" aria-label="등급 위인">위인</i>'; g = Math.max(0, Math.min(5, g | 0)); var G0 = DS.GRADES[g]; return G0 ? '<i class="gbdg g' + g + '" style="--gc:' + G0.col + '" role="img" aria-label="등급 ' + esc(G0.name) + '">' + esc(G0.name) + '</i>' : ''; }
function gpipsRaw(g, label) { g = Math.max(0, Math.min(5, g | 0)); var h = '<i class="gp" role="img" aria-label="' + esc(label || (DS.GRADES[g] ? DS.GRADES[g].name : '')) + '">'; for (var i = 0; i < g; i++) h += '<b' + (i === 4 ? ' class="g5"' : '') + '></b>'; return h + '</i>'; }
function gearPips(g) { return gpips(g.grade >= 5 ? 5 : g.grade >= 4 ? 4 : 1, (DS.gearTag && DS.gearTag(g)) || '보통'); }
function enhCls(n) { return DS.enhClass ? DS.enhClass(n || 0) : 'en en' + DS.enhTier(n || 0); }
U.gpips = gpips; U.gbadge = gbadge; U.gearPips = gearPips; U.enhCls = enhCls;
// 2.6.0 등급 테 초상 (DS.gfr · data.js): 사람이 보이는 모든 줄 · 칸 · 창 · 연출이 이 둘을 쓴다. sz: 's' 30 · 'm' 44(기본) · 'l' 72 · 'x' 96 · '' (감싼 칸이 크기를 정한다)
//   gfM(사람, px, sz, { dead }) · gfC(가문, px, sz, { tier, who(쓰러져 내려진 가주), dead }) — 가문의 테 = 가주의 등급, 맹주는 왕관 표
function gfM(m, px, sz, o) { o = o || {}; return DS.gfr(m.g, mercSpr(m, px), { who: m.id != null ? 'm' + m.id : '', cls: sz == null ? 'm' : sz, dead: o.dead }); }
function gfC(ch, px, sz, o) {
  o = o || {}; var s = G.save, hero = ch.id === s.hero, b = o.who || (hero ? null : DS.bearer(s, ch));
  return DS.gfr(o.who ? o.who.g : DS.gradeOfCh(s, ch), charSpr(ch, px, o.tier, o.who), { who: hero ? 'c' + ch.id : b && b.id != null ? 'm' + b.id : '', lord: hero, cls: sz == null ? 'm' : sz, dead: o.dead });
}
U.gfM = gfM; U.gfC = gfC;
// ── 다른 팀이 만드는 것들: 없으면 지금처럼 동작한다 ──
function LORE() { return DS.LORE || {}; }
function lt(x) { var t = x && typeof x === 'object' ? x.t : x; return String(t == null ? '' : t).replace(/\{hero\}/g, (G.save && G.save.name) || '맹주'); }      // LORE 의 한 줄 → 글
function A2(name, old) { var Au = DS.Audio; A(Au && Au.has && !Au.has(name) ? old : name); }      // 새 효과음. 없다고 알려 주면 예전 소리로
function partyFirst() {
  var s = G.save, list = DS.charList(s);
  return list.sort(function (a, b) { var ia = s.party.indexOf(a.id), ib = s.party.indexOf(b.id); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || (DS.houseOrd ? DS.houseOrd(a, b) : a.id - b.id); });      // 2.1.0: 출전 차례 → 공훈 계급 순 (가문 수를 열로 셈하지 않는다)
}
function benchTag(ch) { return G.save.party.indexOf(ch.id) < 0 ? ' <i class="own bench">대기</i>' : ''; }
function spend(n) { if (G.save.gold < n) { no('골드', '골드가 모자라다. ' + U.fmtN(G.save.gold) + ' / ' + U.fmtN(n)); goldShake(); return false; } G.save.gold -= n; A('coin'); if (DS.saveTick) DS.saveTick(); return true; }
// r26: 거절은 누른 단추가 흔들리고 짧은 꼬리표 (다시 누르면 글로). 누른 단추를 모르면 예전처럼 글 상자
function no(tag, msg) { var b = G.lastBtn && G.lastBtn.isConnected && performance.now() - (G.lastBtnAt || 0) < 4000 ? G.lastBtn : null; if (b) U.deny(b, tag, msg); else { A('deny'); toast(msg); } }
function goldShake() { $$('.ov .sh .cur').forEach(function (c) { c.classList.remove('deny'); void c.offsetWidth; c.classList.add('deny'); }); }

// ── 능력치가 어떻게 달라지나 (장비를 바꾸기 전에 보여 준다) ──
var SNAME = { hp: 'HP', mp: '마나', atk: '공격', def: '방어', mag: '마공', res: '마방' };
function mainKey(ch) { var c = DS.CLASSES[ch.cls]; return c.dtype === 'magic' || c.kind === 'holy' ? 'mag' : 'atk'; }
function withChange(ch, o) { var c = {}, k; for (k in ch) c[k] = ch[k]; for (k in o) c[k] = o[k]; return DS.charStats(c); }
function statDiff(a, b) {
  var out = [];
  function add(name, x, y, unit) { var d = Math.round((y - x) * 10) / 10; if (d) out.push({ n: name, d: d, t: name + ' ' + (d > 0 ? '+' : '−') + Math.abs(d) + (unit || '') }); }
  add('공격', a.atk, b.atk); add('마공', a.mag, b.mag); add('HP', a.hp, b.hp); add('방어', a.def, b.def); add('마방', a.res, b.res); add('마나', a.mp, b.mp);
  add('치명타', Math.round(a.crit * 100), Math.round(b.crit * 100), '%'); add('흡혈', Math.round((a.drain || 0) * 100), Math.round((b.drain || 0) * 100), '%');
  if (a.spd) add('행동 회복', 0, Math.round((b.spd / a.spd - 1) * 100), '%'); else add('행동 회복', a.spd, b.spd);      // 장비 설명(「행동 회복 +4%」)과 같은 단위로 (QA)
  if (a.rng[1] !== b.rng[1] || a.rng[0] !== b.rng[0]) out.push({ n: '사거리', d: b.rng[1] - a.rng[1] || 1, t: '사거리 ' + a.rng[0] + '~' + a.rng[1] + ' → ' + b.rng[0] + '~' + b.rng[1] });
  return out;
}
function diffHtml(list, max) {
  if (!list.length) return '<i class="eq">능력치 변화 없음</i>';
  return '<span class="schips">' + list.slice(0, max || 9).map(function (x) { var v = x.t.slice(x.n.length).trim(); return DS.chip ? DS.chip(x.n, v, x.d < 0 ? -1 : 1) : '<em class="' + (x.d < 0 ? 'neg' : '') + '">' + x.t + '</em>'; }).join('') + (list.length > (max || 9) ? '<span class="sch tag">…</span>' : '') + '</span>';      // r45 ui: 쉼표 줄 → 칩
}

// ───────── 장비 줄 (r37: 무기점·방어구점은 없어졌다 — 장비는 드랍으로 얻고, 마을 대장간에서는 강화만) ─────────
function gearRowName(g) { return DS.gearTitle ? DS.gearTitle(g) : '<b><span class="' + enhCls(g.enh) + '">' + esc(g.name) + '</span> <i class="own">' + g.kind + '</i></b>'; }      // r12: 가방·가게·대장간이 같은 줄 머리
function gearLine(g, ch) { if (DS.gearHtml) return DS.gearHtml(g, false, ch); return '<b><span class="' + enhCls(g.enh) + '">' + esc(g.name) + '</span> <i class="own">' + g.kind + '</i></b><small>' + g.stat + '</small>'; }      // 2.1.0: ch 를 주면 그 사람 기준 수치
function offTag(ch, g) { return DS.gearOffTag ? DS.gearOffTag(ch, g) : ''; }      // 2.1.0: 병과에 맞지 않는 장비 표시 · 2.6.0: 붉은 「병과 안 맞음 −50%」 (loot.js)
function wearers(sl, cat) { return partyFirst(); }      // 2.1.0: 누구나 입는다
function gearDiff(ch, id) { var g = DS.gear(id), o = {}; o[g.slot] = id; return statDiff(DS.charStats(ch), withChange(ch, o)); }
// 한 숫자로: 무기는 주 공격 능력, 방어구는 방어
function gearGain(ch, id) {
  var g = DS.gear(id), o = {}; o[g.slot] = id;
  var a = DS.charStats(ch), b = withChange(ch, o), k = g.slot === 'w' ? mainKey(ch) : 'def';
  return { k: SNAME[k], d: b[k] - a[k] };
}
// 방금 산(또는 가방의) 장비를 누구에게 입힐지
function pickWearer(id, parent) {
  var g = DS.gear(id), list = DS.charList(G.save).filter(function (c) { return DS.canEquip(c, id); });
  if (!list.length) { toast(josa(g.name, '을를') + ' 가방에 넣었다.', 3600); return; }
  var o = sheet('어느 가문에 장착할까', function () {
    var html = '<div class="row"><div class="tx">' + gearLine(g) + '</div></div>';
    partyFirst().filter(function (c) { return DS.canEquip(c, id); }).forEach(function (ch) {
      var cur = DS.gear(ch[g.slot]);
      html += '<div class="row">' + gfC(ch, 2) + '<div class="tx"><b>' + esc(DS.charName(ch)) + benchTag(ch) + offTag(ch, g) + '</b>' + DS.valueChip(g, ch, true) + '<small>지금: ' + (cur ? esc(cur.name) : '없음') + '</small><small class="df">' + (DS.gearDiffHtml ? DS.gearDiffHtml(ch, g) : diffHtml(gearDiff(ch, id), 4)) + '</small></div>' +
        '<button class="btn small gold" data-wear="' + ch.id + '">장착</button></div>';
    });
    return html;
  }, 'sub');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wear]'); if (!b) return;
    var ch = G.save.chars[+b.dataset.wear];
    if (DS.equip(G.save, ch, id)) { A('ok'); DS.refreshUnits(); U.persist(); toast(DS.charName(ch) + ': ' + g.name + ' 장착'); }
    o.close();
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
}
function shopZ() { var s = G.save, z = G.zone; if (z && z.town) return { id: z.id, def: z.def || DS.ZONES[z.id] || {} }; var t = (s && s.town) || 'haemil'; return { id: t, def: DS.ZONES[t] || {} }; }      // 2.1.0: 마을 밖에서 연 가게(「마을 일」)는 마지막에 들른 마을의 진열
// 7.8.0 (주인의 말: 「강화보호권은 돈으로는 살 수 없게」): 파는 자리를 걷고, 가진 수와 얻는 길만 알린다
function protShelf(s, any) {
  var Z = shopZ().def; if (!DS.ITEMS.prot || !(any || (Z && Z.special && DS.townOpen && DS.townOpen(s, 'gaon')))) return '';
  return '<h4>팔지 않는 물건</h4><div class="row prot">' + icon('item', 'prot') + '<div class="tx"><b>' + esc(DS.ITEMS.prot.name) + ' <i class="own">' + (s.items.prot || 0) + '장</i></b><small>골드로 살 수 없다. 붉은 달 사냥, 깃술 조각 모으기, 권장보다 ' + ((DS.PLAY && DS.PLAY.dare && DS.PLAY.dare.prot) || 8) + '레벨 낮게 이기기, 근린공원에서 얻는다.</small></div></div>';
}
// ───────── 강화 (대장간: 무기·방어구) ─────────
function rateTable(cur) {
  var h = '<div class="rtab">', rates = DS.ENH.rate;
  for (var n = 1, end; n <= DS.ENH.max; n = end + 1) {
    end = n;
    while (end < DS.ENH.max && rates[end + 1] === rates[n]) end++;
    h += '<span class="' + (cur >= n && cur <= end ? 'now' : '') + ' ' + enhCls(n) + '"><i>+' + n + (end > n ? '~' + end : '') + '</i><b>' + rates[n] + '%</b></span>';
  }
  return h + '</div>';
}
// ── r4 forge: 강화 창 하나로 — 확인(확률·전후 능력치) → 망치질 → 결과(「한 번 더」), 창을 닫지 않는다. 대장간·지휘관 창·가방 자세히가 함께 쓴다 ──
// ref = { ch, sl } 의 sl: 'w' 무기(없으면) · 'a' 방어구
function enhSl(ref) { return ref && ref.sl === 'a' ? 'a' : 'w'; }
function enhGear(ref) { var s = G.save, own = ref.ch ? s.chars[ref.ch] : null, g = DS.gear(own ? own[enhSl(ref)] : ref.id); if (!g || (!own && !(s.gear[ref.id] > 0))) return null; return { g: g, own: own }; }
function enhWord(g) { return g && g.slot === 'a' ? '방어구' : '무기'; }
function enhBare(g) { return g && g.slot === 'a' ? '맨몸' : '맨손'; }
// r37: 강화 값 (골드). 단추마다 값을 보이고, 모자라면 흐리게 + 까닭
function enhCostOf(g) { return DS.enhCost ? DS.enhCost(g) : 0; }
function enhBtn(g, attr) {      // 목록 줄 끝의 작은 단추: 「강화 45%」 + 값
  var r = DS.enhRate(g); if (!r) return '<span class="why">최고 단계</span>';
  var c = enhCostOf(g), poor = G.save.gold < c;
  return '<button class="btn small enhb ' + (poor ? 'poor' : 'gold') + '" ' + attr + '>강화 ' + r + '%<small>' + (poor ? '골드 부족, ' : '') + fmtN(c) + '골드</small></button>';
}
function enhBigP(g) { return DS.enhBig ? DS.enhBig(g) : 0; }      // 8.9.86: 대실패(한 단계 내려감) 확률
function enhFailTxt(g, prot) { return g.pouch ? '강화 단계만 +0' : DS.enhSafe && DS.enhSafe(g) ? '그대로 남는다' : prot ? '그대로 남는다 (부적 1개)' : enhWord(g) + '가 부서진다'; }
// 한 번 더 묻는 장비: 잠금·유니크·전설·+4 이상 (r37: 실패해도 부서지지 않는 +3 까지는 묻지 않는다)
function enhRisk(g, ref) {
  var s = G.save, out = [];
  if ((DS.enhSafe && DS.enhSafe(g)) || (ref && ref.prot)) return out;      // 2.1.0: 보호 부적을 쓰면 부서지지 않는다
  if (DS.hlOf && DS.hlOf(s, g.id)) out.push(DS.HL_TXT.tag);      // 2.5.0 유품
  if (s.lock && s.lock[g.id]) out.push('잠근 ' + enhWord(g));
  if ((g.grade || 1) >= 4 || g.uniq) out.push((DS.gearTag ? DS.gearTag(g) : '') || '유니크');
  if (g.enh >= 4) out.push('+' + g.enh + ' 고단계');
  return out;
}
// 강화 전후: 누가 들었을 때 기준인지 + 단계·주 능력·치명타
function enhWho(g, own) {
  if (own) return own;
  var list = partyFirst().filter(function (c) { return DS.canEquip(c,g.id); });
  return list.filter(function (c) { return DS.gearFits(c.cls,g); })[0] || list[0] || null;
}
function enhPv(g, own, done) {
  var nx = DS.gear(g.base + '+' + (g.enh + 1)); if (!nx) return '';
  var ch = enhWho(g, own), h = '<div class="enhpv">', row = function (n, a, b, unit) { var d = Math.round((b - a) * 10) / 10; return '<span class="pk">' + n + '</span><b>' + a + (unit || '') + '</b><i>→</i><b class="up">' + b + (unit || '') + '</b><em>' + (d ? '+' + d + (unit || '') : '') + '</em>'; };
  var arm = g.slot === 'a', o1 = {}, o2 = {};
  h += '<p class="pw">' + (ch ? (own ? esc(DS.charName(ch)) : esc(josa(DS.charName(ch), '이가')) + ' 들면') + (done ? ', 오른 능력치' : ', 성공하면') : enhWord(g) + ' 능력치' + (done ? ', 오른 능력치' : ', 성공하면')) + '</p>';
  h += '<span class="pk">단계</span><b>+' + g.enh + '</b><i>→</i><b class="up ' + enhCls(g.enh + 1) + '">+' + (g.enh + 1) + '</b><em></em>';
  if (ch) {
    o1[g.slot] = g.id; o2[g.slot] = nx.id;
    var a = withChange(ch, o1), b = withChange(ch, o2), k = mainKey(ch);
    if (arm) h += row('방어', a.def, b.def) + row('마방', a.res, b.res) + row('HP', a.hp, b.hp);
    else { h += row(SNAME[k], a[k], b[k]); h += row('치명타', Math.round(a.crit * 100), Math.round(b.crit * 100), '%'); }
  } else if (arm) {
    var prev = Math.round((g.ad || 0) * 100), next = Math.round((nx.ad || 0) * 100);
    h += row('방어, 마방', prev, next, '%');
    if (!g.pouch) h += row('방어구 HP', prev, next, '%');
  } else h += row('공격, 마공', Math.round(g.amp * 100), Math.round(nx.amp * 100), '%') + row('치명타', Math.round(g.crit * 100), Math.round(nx.crit * 100), '%');
  return h + '</div>' + DS.temperHtml(done ? nx : g, ch, false) + (done ? '' : DS.temperHtml(g, ch, true));
}
function enhNextGain(g, own) {      // 「다음 +2 (공격 75→81)」
  var nx = DS.gear(g.base + '+' + (g.enh + 1)), ch = enhWho(g, own); if (!nx || !ch) return '';
  var k = g.slot === 'a' ? 'def' : mainKey(ch), o1 = {}, o2 = {}; o1[g.slot] = g.id; o2[g.slot] = nx.id;
  var a = withChange(ch, o1)[k], b = withChange(ch, o2)[k];
  return ' ' + (DS.chip ? DS.chip(SNAME[k], a + '→' + b, b > a ? 1 : b < a ? -1 : 0) : '<small>(' + SNAME[k] + ' ' + a + '→' + b + ')</small>');
}
var enhOpen = null;
// ref = { ch: 지휘관 id, sl: 'w'|'a' } 또는 { id: 가방 장비 }. opt.done(res, 다음 ref) 는 굴릴 때마다, opt.close() 는 창이 닫힐 때.
function forgeOpen(ref, opt) {
  opt = opt || {};
  if (enhOpen && enhOpen.isConnected) return enhOpen;      // 연타로 창이 둘 뜨지 않게
  if (busy()) { no('전투 중', '싸우는 중에는 강화할 수 없다'); return null; }
  var s = G.save, first = enhGear(ref); if (!first || !DS.enhRate(first.g)) { A('cancel'); toast(first ? '최고 단계다' : '강화할 장비가 없다'); return null; }
  var o = overlay('', 'modal center enhov'), sh = $('.sheet', o), rolling = false, readyAt = 0;
  var offers = [], stopFx;
  enhOpen = o;
  // 7.0.1 (주인의 말): 강화할 때마다 「부적 바르고」와 「그냥」을 고른다. 바른 부적은 성공해도 사라진다
  function canProt(g) { return !g.pouch && g.enh < DS.protMax && s.items.prot > 0 && !(DS.enhSafe && DS.enhSafe(g)); }
  function twoBtns(g, w, ids, r) {      // [부적 바르고, 그냥] 두 단추 (부적이 없거나 부서지지 않는 장비면 하나)
    var c = enhCostOf(g), poor = s.gold < c, off = poor ? ' disabled' : '', pay = '<i>' + (poor ? '골드 부족 ' : '') + fmtN(c) + '골드</i>', step = '<i>+' + g.enh + ' → +' + (g.enh + 1) + '</i>';
    if (!canProt(g)) return '<button class="btn gold wide" id="' + ids[1] + '"' + off + '>' + w + ' <small class="bsub">' + step + '<i>' + r + '%</i>' + pay + '</small></button>';
    return '<button class="btn gold wide enhp" id="' + ids[0] + '"' + off + '>' + icon('item', 'prot') + '<span><b>부적 바르고 ' + w + '</b><small class="bsub"><i>' + r + '%</i>' + pay + '<i>부적 ' + s.items.prot + '장 있음</i></small></span></button>' +
      '<button class="btn wide enhj" id="' + ids[1] + '"' + off + '><b>그냥 ' + w + '</b><small class="bsub"><i>' + r + '%</i>' + pay + '<i>실패하면 부서진다</i></small></button>';
  }
  function ask() {
    var x = enhGear(ref); if (!x) { o.close(); return; }
    var g = x.g, own = x.own, r = DS.enhRate(g), nx = DS.gear(g.base + '+' + (g.enh + 1)), cp = canProt(g); ref.prot = false; var risk = cp ? [] : enhRisk(g, ref);
    sh.innerHTML = '<div class="result enhq"><h2><span class="' + ((g.grade || 1) >= 2 ? 'lg lg' + g.grade : enhCls(g.enh)) + '">' + esc(g.name) + '</span></h2>' +
      (risk.length ? '<p class="risk">' + risk.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '<span>한 번 더 확인</span></p>' : '') +
      enhPv(g, own) +
      (enhBigP(g) ? '<div class="odds o3"><div class="win"><b>' + r + '%</b><span>성공</span><small>+' + (g.enh + 1) + '</small></div><div class="keep"><b>' + (100 - r - enhBigP(g)) + '%</b><span>실패</span><small>+' + g.enh + ' 그대로</small></div><div class="lose"><b>' + enhBigP(g) + '%</b><span>대실패</span><small>+' + (g.enh - 1) + '가 돼요</small></div></div>' :
      '<div class="odds"><div class="win"><b>' + r + '%</b><span>성공</span><small>' + esc(nx.name) + '</small></div><div class="lose"><b>' + (100 - r) + '%</b><span>실패</span><small>' + (cp ? '부적을 바르면 그대로 남는다' : enhFailTxt(g, false)) + '</small></div></div>') +
      (own && !g.pouch && !cp && !(DS.enhSafe && DS.enhSafe(g)) ? '<p class="lock">' + esc(DS.charName(own)) + '의 ' + enhWord(g) + '다. 부서지면 ' + enhBare(g) + '이다.</p>' : '') +
      enhPay(g) + '<button class="btn wide" data-close>취소</button></div>';
  }
  // 값 줄 + 강화 단추 (골드가 모자라면 단추를 끄고 까닭을 적는다)
  function enhPay(g) {
    var c = enhCostOf(g), r = DS.enhRate(g), poor = s.gold < c;
    return (g.pouch ? '<p class="lock">사냥 골드 ' + g.pouch + '배 → ' + (g.pouch + 1) + '배 · 보호 부적 불가. 실패하면 복주머니는 남고 강화 단계만 +0이 돼요.</p>' : g.enh >= DS.protMax && !DS.enhSafe(g) ? '<p class="lock">+16부터는 보호 부적을 쓸 수 없어요. 실패하면 장비가 부서져요.</p>' : '') +
      '<p class="enhcost">값 ' + coin(c) + ' <small>가진 골드 ' + fmtN(s.gold) + '</small></p>' +
      (poor ? '<p class="lock">골드가 모자라다</p>' : '') + twoBtns(g, '강화', ['protEnh', 'yesEnh'], r) + (canProt(g) ? '<p class="hint sm">바른 부적은 성공해도 사라진다.</p>' : '');
  }
  // 잠금·유니크·전설·고단계: 굴리기 전에 붉은 단추로 한 번 더 (2.8.0 에는 없던 확인 — audit F4)
  function sure() {
    var x = enhGear(ref); if (!x) { o.close(); return; }
    var g = x.g, r = DS.enhRate(g), risk = enhRisk(g, ref);
    sh.innerHTML = '<div class="result enhq sure"><h2>' + (g.pouch ? '복주머니를 강화할까요?' : '부서져도 강화할까?') + '</h2><p class="risk">' + risk.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '</p>' +
      '<p><span class="' + ((g.grade || 1) >= 2 ? 'lg lg' + g.grade : enhCls(g.enh)) + '">' + esc(g.name) + '</span></p>' +
      '<p class="enhwarn">' + (100 - r) + (g.pouch ? '% 확률로 강화 단계만 +0이 돼요. 사냥 골드는 ' + DS.gear(g.base).pouch + '배가 돼요' : '% 확률로 부서진다' + ((g.affix && g.affix.length) || g.uniq ? '. 옵션도 함께' : '')) + '.</p>' +
      (x.own && !g.pouch ? '<p class="lock">' + esc(DS.charName(x.own)) + '의 ' + enhWord(g) + '다. 부서지면 ' + enhBare(g) + '이다.</p>' : '') +
      '<button class="btn red wide" id="yesRisk"' + (s.gold < enhCostOf(g) ? ' disabled' : '') + '>' + (g.pouch ? '강화하기' : '부서져도 강화한다') + ' <small class="bsub"><i>' + r + '%</i><i>' + fmtN(enhCostOf(g)) + '골드</i></small></button><button class="btn wide" data-close>취소</button></div>';
  }
  function go(p) { var x = enhGear(ref); if (x) ref.prot = !!p && canProt(x.g); if (x && enhRisk(x.g, ref).length) sure(); else roll(); }
  function roll() {
    if (rolling) return; var x = enhGear(ref); if (!x || !DS.enhRate(x.g)) return;
    if (s.gold < enhCostOf(x.g)) { no('골드', '골드가 모자라다. ' + fmtN(s.gold) + ' / ' + fmtN(enhCostOf(x.g))); goldShake(); return; }
    rolling = true; offers = [];
    var lk = !ref.ch && s.lock && s.lock[ref.id], had = !ref.ch ? (s.gear[ref.id] || 0) : 0;
    var res = DS.enhance(s, ref); if (!res) { rolling = false; toast('강화할 수 없다'); return; }
    if (res.cost) A('coin');
    if (lk) { if (res.to) s.lock[res.to.id] = 1; if (had <= 1 && !(s.gear[ref.id] > 0)) delete s.lock[ref.id]; }      // 잠금이 새 식별자(+1)를 따라간다 (QA)
    var own = x.own;
    if (!own && res.to) ref = { id: res.to.id };
    ref = Object.assign({}, ref, { prot: false });      // 다음 굴림 앞에 go() 가 다시 정한다
    DS.refreshUnits(); U.persist(); if (opt.done) opt.done(res, ref);
    var to = res.to, t = res.ok ? DS.enhTier(to.enh) : 0;
    sh.innerHTML = '<div class="result forge"><p class="eyebrow">강화 <i class="esep"></i>성공률 ' + res.rate + '%' + (res.cost ? '<i class="esep"></i>' + fmtN(res.cost) + '골드' : '') + '</p><div class="anvil"><span class="blade ' + enhCls(res.from.enh) + '">' + esc(res.from.name) + '</span><i class="spark s1"></i><i class="spark s2"></i><i class="spark s3"></i></div><h2 class="fr">…</h2><p class="rn fr2"></p><div class="fdone" hidden></div>' +
      '<div class="enhag" hidden></div>' + (own && !res.ok ? '<button class="btn wide" id="swapEnh" hidden>교체</button>' : '') + '<button class="btn wide" data-close hidden>닫기</button></div>';
    if (stopFx) stopFx();
    var box = $('.forge', o);
    if (!res.prot && res.rate <= 50) {
      stopFx = DS.forgeFire(box, res, reveal);
    } else {
      A('punch');
      var a = setTimeout(function () { A('punch'); }, 380), b = setTimeout(function () { A('punch'); }, 760);
      var end = setTimeout(reveal, 1250);
      stopFx = function () { clearTimeout(a); clearTimeout(b); clearTimeout(end); };
    }
    function reveal() {
      if (!o.isConnected) return;
      var blade = $('.blade', o), dn = $('.fdone', o);
      if (res.ok) {
        box.classList.add('ok', 'ok' + t); blade.className = 'blade ' + enhCls(to.enh); blade.textContent = to.name;
        $('.fr', o).textContent = '+' + to.enh + ' 성공'; $('.fr2', o).innerHTML = DS.statChips ? DS.statChips(to.stat) : esc(to.stat);
        A(t >= 3 ? 'sword' : t >= 2 ? 'level' : 'star'); if (t >= 2) setTimeout(function () { if (box.isConnected) A('holy'); }, 250);
        dn.innerHTML = enhPv(res.from, own, true); dn.hidden = false;
        if (!own && to.enh >= 3) offers = DS.forgeHands(s,to);
        if (offers.length) {
          box.classList.add('fc-ready');
          dn.insertAdjacentHTML('beforeend',DS.forgeCards(offers,function (c) {
            var k = to.slot === 'a' ? 'def' : mainKey(c), change = {};
            change[to.slot] = to.id;
            return SNAME[k] + ' ' + DS.charStats(c)[k] + ' → ' + withChange(c,change)[k];
          }));
          U.hydrate(dn);
          var cards = $$('[data-fc]',dn);
          setTimeout(function () { cards.forEach(function (b) { b.disabled = false; }); },600);
        }
        var r2 = DS.enhRate(to);
        if (r2) {
          var risk = canProt(to) ? [] : enhRisk(to, ref);
          dn.insertAdjacentHTML('beforeend', '<p class="enhnext">다음 <b class="' + enhCls(to.enh + 1) + '">+' + (to.enh + 1) + '</b>' + enhNextGain(to, own) + ' <span class="sch"><i>성공</i><b>' + r2 + '%</b></span>' + (risk.length ? '<small class="enrk">' + risk.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '한 번 더 확인</small>' : '') + (enhBigP(to) ? '<small class="enrk"><i>대실패 ' + enhBigP(to) + '%</i></small>' : '') + '</p>');
          again('한 번 더', to, r2);
        } else dn.insertAdjacentHTML('beforeend', '<p class="enhnext">최고 단계다.</p>');
        if (res.prot) dn.insertAdjacentHTML('afterbegin', '<p class="hint sm enhpu">바른 부적이 사라졌다. ' + (s.items.prot || 0) + '장 남았다.</p>');
      } else if (res.kept) {      // r37: 장비가 남은 실패. 복주머니는 되돌아간 단계에서 다시 시도한다
        box.classList.add('fail', 'kept');
        var left = to || res.from;
        if (res.big) {
          box.classList.add('bigfail'); blade.className = 'blade ' + enhCls(left.enh); blade.textContent = left.name;
          $('.fr', o).textContent = '대실패, 한 단계 내려갔다'; $('.fr2', o).textContent = '+' + res.from.enh + ' → +' + left.enh + '. 장비는 부서지지 않았다.';
        } else if (left.pouch) {
          blade.className = 'blade ' + enhCls(0); blade.textContent = left.name;
          $('.fr', o).textContent = '강화 실패 · +0';
          $('.fr2', o).textContent = left.name + '는 그대로 남아요. 사냥 골드 ' + left.pouch + '배가 적용돼요.';
        } else {
          $('.fr', o).textContent = '실패, 그대로다'; $('.fr2', o).textContent = res.from.name + '. 부서지지 않았다. ' + (res.prot ? DS.ITEMS.prot.name + '이 지켰다. ' + (s.items.prot || 0) + '장 남았다.' : res.from.nobrk ? '닳지 않는 장비다.' : '+' + DS.ENH.safe + '까지는 실패해도 남는다.');
        }
        A(res.big ? 'crit' : 'cancel');
        var rk2 = DS.enhRate(left);
        dn.innerHTML = '<p class="enhnext">다시 <b class="' + enhCls(left.enh + 1) + '">+' + (left.enh + 1) + '</b> <span class="sch"><i>성공</i><b>' + rk2 + '%</b></span>' + (enhBigP(left) ? '<small class="enrk"><i>대실패 ' + enhBigP(left) + '%</i></small>' : '') + '</p>'; dn.hidden = false;
        again('다시', left, rk2);
      } else {
        box.classList.add('fail'); blade.classList.add('broken');
        $('.fr', o).textContent = '부서졌다'; $('.fr2', o).textContent = res.from.name + '. 산산조각 났다.' + (own ? ' ' + josa(DS.charName(own), '은는') + ' 지금 ' + enhBare(res.from) + '이다.' : '') +
          (!res.from.pouch && res.from.enh < DS.protMax ? ' ' + DS.ITEMS.prot.name + '을 바르면 +' + DS.protMax + '까지는 실패해도 남는다.' : '');      // 8.9.22: 부서진 자리에서 막는 법을 알려 준다
        A('crit'); setTimeout(function () { if (box.isConnected) A('lose'); }, 200);
        var sw = $('#swapEnh', o); if (sw) sw.hidden = false;
        if (!own && s.gear[ref.id] > 0) {      // 가방에 같은 장비가 더 있으면 그것으로 다시
          var rf = DS.enhRate(res.from);
          dn.innerHTML = '<p class="enhnext">같은 ' + enhWord(res.from) + ' ×' + s.gear[ref.id] + ' <span class="sch"><i>성공</i><b>' + rf + '%</b></span></p>'; dn.hidden = false;
          again('남은 것으로 다시', res.from, rf);
        }
      }
      $('[data-close]', o).hidden = false;
      rolling = false; readyAt = performance.now() + 600;      // 결과가 뜨자마자 들어온 연타는 「한 번 더」로 받지 않는다 (잠깐 흐리게 보였다가 켜진다)
      $$('.enhag button', o).forEach(function (ag) { if (ag.disabled) return; ag.disabled = true; setTimeout(function () { ag.disabled = false; }, 600); });
    }
  }
  function again(w, g, r) { var b = $('.enhag', o); b.innerHTML = twoBtns(g, w, ['againProt', 'againEnh'], r); b.hidden = false; }
  ask();
  o.addEventListener('click', function (e) {
    if (rolling) { e.stopPropagation(); return; }
    var hand = e.target.closest('[data-fc]');
    if (hand) {
      e.stopPropagation();
      if (hand.disabled || performance.now() < readyAt || G.save !== s || busy() || !o.isConnected) return;
      var choice = offers[+hand.dataset.fc];
      if (!choice || choice.id !== ref.id || !DS.forgeGive(s,choice)) { toast('장비나 출전 부대가 바뀌었어요.'); return; }
      offers = [];
      DS.refreshUnits(); U.persist(); A('ok'); o.close();
      toast(DS.charName(choice.c) + ' · ' + DS.gear(choice.id).name + ' 장착');
      return;
    }
    if (e.target.closest('#yesEnh')) { A('tap'); go(); return; }
    if (e.target.closest('#protEnh')) { A('tap'); go(1); return; }
    if (e.target.closest('#yesRisk')) { A('tap'); roll(); return; }
    var ab = e.target.closest('#againEnh, #againProt');
    if (ab) { if (performance.now() < readyAt) return; A('tap'); go(ab.id === 'againProt'); return; }
    if (e.target.closest('#swapEnh')) { var cid = ref.ch; A('tap'); o.close(); if (cid) pickGear(cid, enhSl(ref), opt.parent || null); return; }
  }, true);
  o.onclose = function () { if (stopFx) stopFx(); if (enhOpen === o) enhOpen = null; if (opt.close) opt.close(); };
  return o;
}
DS.forgeOpen = forgeOpen;      // 가방 자세히 창(loot.js)이 쓴다
// 대장간 목록 한 줄의 강화 정보: 다음 단계·확률
function enhTag(g) { var r = DS.enhRate(g); return r ? '<small class="enht">다음 <b class="' + enhCls(g.enh + 1) + '">+' + (g.enh + 1) + '</b> 성공 <b>' + r + '%</b></small>' : '<small class="enht">최고 단계 +' + g.enh + '</small>'; }
// 2.30.0: 한 줄에 「지금 → 다음」과 실패하면 어떻게 되는지를 바로 보인다
function fgStep(g, pn) {
  if (g.pouch || g.enh >= DS.protMax) pn = 0;
  var r = DS.enhRate(g); if (!r) return '<small class="fgst"><b class="' + enhCls(g.enh) + '">+' + g.enh + '</b><i class="fgk">끝까지 올렸어요</i></small>';
  var safe = DS.enhSafe && DS.enhSafe(g);
  return '<small class="fgst"><b class="' + enhCls(g.enh) + '">+' + g.enh + '</b><em aria-hidden="true">→</em><b class="' + enhCls(g.enh + 1) + '">+' + (g.enh + 1) + '</b><i class="fgk ' + (enhBigP(g) ? 'amb' : safe ? 'ok' : pn ? 'amb' : 'warn') + '">' + (g.pouch ? '실패하면 +0' : enhBigP(g) ? '대실패하면 +' + (g.enh - 1) : safe ? '실패해도 남아요' : pn ? '부적 쓰면 남아요' : '실패하면 부서져요') + '</i></small>';
}
var FORGE_SL = 'w', FORGE_HELP = false;      // 대장간의 탭: 'w' 무기 · 'a' 방어구 (DS.openShop('armor') 로 열면 방어구부터)
function forge(parent, sl0) {
  if (sl0 === 'a' || sl0 === 'w') FORGE_SL = sl0;
  FORGE_HELP = false;
  var o = sheet('대장간', function () {
    var s = G.save, html = '', sl = FORGE_SL, W = sl === 'a' ? '방어구' : '무기';
    // 2.30.0: 할 일(장비 줄)이 먼저. 규칙 표와 풀이는 「?」 뒤로
    var per = Math.round((sl === 'a' ? DS.ENH.ad : DS.ENH.amp) * 100), pn = (DS.ITEMS.prot && s.items.prot) || 0;
    html += '<div class="fgtop"><nav class="chips2 lt2 fsl"><button data-fsl="w"' + (sl === 'w' ? ' aria-current="true"' : '') + '>무기</button><button data-fsl="a"' + (sl === 'a' ? ' aria-current="true"' : '') + '>방어구</button></nav>' +
      (pn ? '<span class="fgprot">' + icon('item', 'prot') + '보호 부적 <b class="num">' + pn + '</b></span>' : '') +
      '<button class="mgq' + (FORGE_HELP ? ' on' : '') + '" data-fghelp="1" aria-expanded="' + FORGE_HELP + '" aria-label="강화 풀이">?</button></div>';
    html += '<p class="mggist fggist"><i>' + W + '</i>한 단계마다 ' + (sl === 'a' ? '방어·마방' : '공격·마공') + ' <b>+' + per + '%</b>. ' + (DS.ENH.safe ? '+' + DS.ENH.safe + '까지는 실패해도 남아요.' : '실패하면 부서져요.') + '</p>';
    if (FORGE_HELP) html += '<div class="kvbox fgrule"><h5>강화 규칙 <small>한 번에 한 단계, +' + DS.ENH.max + '까지</small></h5><dl class="kvr"><dt>무기</dt><dd>' + DS.chip('공격·마공', '+' + Math.round(DS.ENH.amp * 100) + '%', 1) + '<small>단계마다</small></dd><dt>방어구</dt><dd>' + DS.chip('방어·마방', '+' + Math.round(DS.ENH.ad * 100) + '%', 1) + '<small>단계마다</small></dd>' +
      '<dt>값</dt><dd>단계가 오를수록 비싸다</dd><dt class="warn">일반 실패</dt><dd><b class="warn">' + (DS.ENH.safe ? '+' + (DS.ENH.safe + 1) + '부터 부서진다' : '부서진다') + '</b>' + (DS.ENH.safe ? '<small>+' + DS.ENH.safe + '까지는 남는다</small>' : '') + '</dd>' +
      (pn ? '<dt>보호 부적</dt><dd>' + DS.chip('가진 것', pn + '개', 0) + '<small>+15까지 사용 가능. 성공해도 사라진다</small></dd>' : '') + '</dl><h5 class="sub">단계별 기본 성공 확률</h5>' + rateTable(0) +
      '<p class="hint sm">신년복주머니는 첫 강화부터 보호 부적을 쓸 수 없고 실패하면 강화 단계만 +0이 돼요.</p><p class="hint sm">부서지지 않는 장비(맹세의 검, 아수라파천검)는 +5 40%, +6 30%, +7 20%, +8부터 10%다. +' + (DS.ENH.rateN.length - 1) + '까지 올릴 수 있다.</p><p class="hint sm">+' + DS.ENH.big.from + '부터는 성공 ' + DS.ENH.big.top + '%, 그대로 ' + (100 - DS.ENH.big.top - DS.ENH.big.p) + '%, 대실패 ' + DS.ENH.big.p + '%다. 대실패하면 한 단계 내려간다. 성공률은 ' + DS.ENH.big.top + '%를 넘지 않는다.</p>' +
      '<p class="hint sm">장비는 싸움에서 얻거나 근린공원에서 뽑는다. 장비의 힘은 입은 사람의 레벨을 따르니, 아끼는 장비를 강화해 오래 쓴다.</p></div>';
    html += '<h4>쓰고 있는 ' + W + ' <i class="own">병과 순서</i></h4>';
    var any = false;
    partyFirst().forEach(function (ch) {
      var g = DS.gear(ch[sl]);
      if (!g) { html += '<div class="row grow dim">' + charSpr(ch, 2) + '<div class="tx"><b>' + esc(unitLabel(ch)) + benchTag(ch) + '</b><small>' + (sl === 'a' ? '맨몸' : '맨손') + '</small></div><button class="btn small" data-enh-pick="' + ch.id + '">장착</button></div>'; return; }
      any = true;
      var r = DS.enhRate(g), lk = s.lock && s.lock[g.id];
      html += '<div class="row grow">' + (DS.iconHtml ? DS.iconHtml('gear', g.id) : charSpr(ch, 2)) + '<div class="tx">' + gearRowName(g) + DS.valueChip(g,ch) + '<small>' + esc(unitLabel(ch)) + benchTag(ch) + offTag(ch, g) + (lk ? ' <i class="llock">잠김</i>' : '') + '</small>' + fgStep(g, pn) + '</div>' +
        enhBtn(g, 'data-enh-ch="' + ch.id + '"') + '</div>';
    });
    if (!any) html += '<p class="hint">' + W + ' 장착한 가문 없음</p>';
    html += protShelf(s);
    var users = function (g) { return partyFirst().filter(function (c) { return DS.canEquip(c, g.id); }); };
    var bag = Object.keys(s.gear).filter(function (id) { var g = DS.gear(id); return g && g.slot === sl && s.gear[id] > 0; }).sort(function (a, b) {
      var ga = DS.gear(a), gb = DS.gear(b), fit = function (g) { return users(g).some(function (c) { return DS.gearFits(c.cls, g); }) ? 1 : 0; }; return fit(gb) - fit(ga) || DS.gearScore(gb) - DS.gearScore(ga);
    });
    var fk = 'forgebag' + sl;      // r12: 가방 속은 접어 둔다 (입고 있는 것만 펴고)
    if (bag.length) html += foldBtn(fk, '가방 속 ' + W + ' ' + bag.length + '종', '병과에 맞는 것 먼저');
    else html += '<p class="hint dimh">가방에 ' + W + ' 없음</p>';
    if (FOLD[fk]) bag.forEach(function (id) {
      var g = DS.gear(id), r = DS.enhRate(g), us = users(g), lk = s.lock && s.lock[id];
      var fits = us.filter(function (c) { return DS.gearFits(c.cls, g); });      // 2.1.0: 누구나 입는다 — 장비와 맞는 병과만 알약으로 (계열은 줄 머리에)
      html += '<div class="row grow">' + (DS.iconHtml ? DS.iconHtml('gear', id) : '') + '<div class="tx">' + gearRowName(g) + '<small class="lmeta">' + DS.valueChip(g) + '<i class="lcnt">×' + s.gear[id] + '</i>' + (lk ? '<i class="llock">잠김</i>' : '') + (fits.length ? fits.slice(0, 3).map(function (c) { return '<i class="who" title="맞는 병과">' + esc(unitLabel(c)) + '</i>'; }).join('') : '<i class="warn goff">맞는 병과 없음</i>') + '</small>' + fgStep(g, pn) + '</div>' +
        enhBtn(g, 'data-enh-id="' + id + '"') + '</div>';
    });
    return html;
  }, 'forge');
  o.addEventListener('click', function (e) {
    var bc = e.target.closest('[data-enh-ch]'), bi = e.target.closest('[data-enh-id]'), bp = e.target.closest('[data-enh-pick]'), bt = e.target.closest('[data-fsl]');
    if (e.target.closest('[data-fghelp]')) { FORGE_HELP = !FORGE_HELP; A('tap'); o.draw(); return; }
    if (bt) { if (FORGE_SL !== bt.dataset.fsl) { FORGE_SL = bt.dataset.fsl; A('tap'); o.draw(); } return; }
    if (bp) { A('tap'); pickGear(+bp.dataset.enhPick, FORGE_SL, o); return; }
    if (!bc && !bi) return;
    A('tap'); forgeOpen(bc ? { ch: +bc.dataset.enhCh, sl: FORGE_SL } : { id: bi.dataset.enhId }, { parent: o, close: function () { if (o.isConnected) o.draw(); } });
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
}
// ── r4 forge: 지휘관 창의 장비 줄 — 무기는 바로 「강화」, 가방에 더 좋은 것이 있으면 한 번에 「입기」 ──
function bestInBag(ch, sl) {
  var s = G.save, cur = DS.gearScore(DS.gear(ch[sl]), ch), best = null, bs = cur;      // 2.1.0: 그 사람의 레벨·병과로 잰다
  for (var id in s.gear) { var g = DS.gear(id); if (g && g.slot === sl && s.gear[id] > 0 && DS.canEquip(ch, id) && DS.gearScore(g, ch) > bs + 0.5) { bs = DS.gearScore(g, ch); best = id; } }
  return best;
}
// charSheet 의 클릭에서 부른다: 처리했으면 true
function cmdGearClick(e, chId, o) {
  var s = G.save, ch = s.chars[chId], b;
  if ((b = e.target.closest('[data-enh-w], [data-enh-a]'))) { A('tap'); forgeOpen({ ch: chId, sl: b.hasAttribute('data-enh-a') ? 'a' : 'w' }, { parent: o, close: function () { if (o.isConnected) o.draw(); } }); return true; }
  if ((b = e.target.closest('[data-qwear]'))) {
    var id = b.dataset.qwear, g = DS.gear(id);
    if (ch && g && DS.equip(s, ch, id)) { A('ok'); DS.refreshUnits(); U.persist(); toast(DS.charName(ch) + ': ' + g.name + ' 착용'); o.draw(); }
    return true;
  }
  return false;
}
// 가주와 맹주의 무기와 방어구 두 칸.
function gTile(sl, lab, g, bb, off) {
  if (!g) return '<button class="gt2 empty sl-' + sl + '" data-gslot="' + sl + '" aria-label="' + lab + ' 비어 있음"><span class="gph" aria-hidden="true">' + lab + '</span><span class="gtx"><b>' + lab + '</b><small>비어 있다</small></span>' + (bb ? '<i class="gup" title="가방에 맞는 것이 있다">▲</i>' : '') + '</button>';
  var gr = Math.max(1, Math.min(5, +g.grade || 1));
  return '<button class="gt2 sl-' + sl + ' lr' + gr + '" data-gslot="' + sl + '" aria-label="' + lab + ': ' + esc(g.name) + (g.enh ? ' +' + g.enh : '') + '" style="--gc:' + gcolOf(gr) + '">' + (DS.iconHtml ? DS.iconHtml('gear', g.id, { size: 36 }) : '') + (g.enh ? '<i class="gen ' + enhCls(g.enh) + '">+' + g.enh + '</i>' : '') +
    '<span class="gtx"><b>' + esc(g.name) + '</b><small>' + lab + (off ? ' <i class="goff g50">' + esc(DS.gearOffTxt()) + '</i>' : '') + '</small></span>' + (bb ? '<i class="gup" title="가방에 더 좋은 것이 있다">▲</i>' : '') + '</button>';      // 2.6.0 off: 병과에 맞지 않는 장비
}
function gearSlots(ch) {
  var h = '';
  if (ch) [['w', '무기'], ['a', '방어구']].forEach(function (sl) { var g0 = DS.gear(ch[sl[0]]); h += gTile(sl[0], sl[1], g0, bestInBag(ch, sl[0]), !!g0 && !DS.gearFits(ch.cls, g0)); });
  return h ? '<div class="gsl2 n2">' + h + '</div>' + (ch && DS.autoEqBtn ? DS.autoEqBtn(ch) : '') : '';      // 2.6.0: 빈 칸이 있고 가방에 입힐 것이 있으면 「장비 자동 착용」 (handover.js)
}
// 장비 칸을 눌렀다: 처리했으면 true. chId = 장비의 주인 가문
function gearSlotClick(e, chId, o) {
  if (DS.autoEqClick && DS.autoEqClick(e, chId, o)) return true;      // 2.6.0 「장비 자동 착용」
  var b = e.target.closest('[data-gslot]'); if (!b) return false;
  var sl = b.dataset.gslot; A('tap');
  if (chId) pickGear(chId, sl, o);
  return true;
}
// 장비 고르기 (머리의 칸을 누르면): 지금 것(강화 · 해제) · 「가장 좋은 것」 · 가방의 맞는 것 — 줄을 한 번 누르면 바로 입는다
function pickGear(chId, slot, parent) {
  var W = slot === 'w' ? '무기' : '방어구';
  var o = sheet(W, function () {
    var s = G.save, ch = s.chars[chId], cur = DS.gear(ch[slot]), html = '', bb = bestInBag(ch, slot);
    html += '<div class="gpk-cur">' + (cur ? (DS.iconHtml ? DS.iconHtml('gear', cur.id, { size: 40 }) : '') + '<div class="tx"><small class="gpk-now">지금 입은 것, 이 장비가 주는 수치</small>' + gearLine(cur, ch) + '</div><div class="gpk-b">' + (DS.enhRate(cur) ? enhBtn(cur, 'data-enh-' + slot + '="' + ch.id + '"') : '<span class="why">최고 단계</span>') + '<button class="btn small" data-off="1">해제</button></div>'
      : '<span class="gph" aria-hidden="true">' + W + '</span><div class="tx"><b>' + (slot === 'a' ? '맨몸' : '맨손') + '</b><small>' + esc(unitLabel(ch)) + '</small></div>') + '</div>';
    var turns = DS.gearTurnHtml(s,chId,slot);
    if (bb || !turns) html += '<button class="btn wide' + (bb ? ' gold' : '') + '" data-gbest="1"' + (bb ? '' : ' disabled') + '>' + (bb ? '가장 좋은 것 <small>' + esc(DS.gear(bb).name) + '</small>' : '지금 것이 가장 좋다') + '</button>';
    html += turns;
    var list = Object.keys(s.gear).filter(function (id) { var g = DS.gear(id); return g && g.slot === slot && s.gear[id] > 0; }).sort(function (a, b) { return DS.gearScore(DS.gear(b), ch) - DS.gearScore(DS.gear(a), ch); });      // 2.1.0: 누구나 입는다 (맞지 않는 병과는 수치가 깎인다 — 2.6.0 −50%, 점수에 들어 있다)
    if (list.length || !turns) html += '<h4>가방 <i class="own">' + list.length + '종</i></h4>';
    if (!list.length && !turns) html += '<p class="hint">가방에 ' + W + '가 없다. 적에게서 얻는다</p>';
    list.forEach(function (id) {
      var g = DS.gear(id), ok = DS.canEquip(ch, id), gr = Math.max(1, Math.min(5, +g.grade || 1));
      html += '<button class="gpk-r' + (ok ? '' : ' dim') + (id === bb ? ' best' : '') + '"' + (ok ? ' data-on="' + esc(id) + '"' : ' disabled') + ' style="--gc:' + gcolOf(gr) + '">' + (DS.iconHtml ? DS.iconHtml('gear', id) : '') +
        '<span class="tx">' + gearRowName(g) + '<small class="gpk-m">' + DS.valueChip(g,ch,ok) + '<i class="lcnt">×' + s.gear[id] + '</i>' + offTag(ch, g) + (id === bb ? '<i class="gbest">가장 좋음</i>' : '') + '</small>' + (ok ? '<span class="df">' + (DS.gearDiffHtml ? DS.gearDiffHtml(ch, g) : diffHtml(gearDiff(ch, id), 4)) + '</span>' : '<small class="why">입을 수 없다</small>') + '</span></button>';
    });
    if (list.length || !turns) html += '<p class="hint sm">가치는 이 사람의 레벨과 병과로 매긴 점수다. 옆의 수는 지금 장비와의 차이다. 같은 강화 비교는 둘의 강화 단계만 맞춘 예상치다. 능력치는 지금→입은 뒤 순서로 보인다. 줄을 누르면 바로 입는다. 벗은 것은 가방으로 간다.</p>';
    return html;
  }, 'sub');
  o.addEventListener('click', function (e) {
    var s = G.save, ch = s.chars[chId], on = e.target.closest('[data-on]'), off = e.target.closest('[data-off]'), best = e.target.closest('[data-gbest]');
    if (DS.gearTurnClick(e,s,chId,function () { o.close(); })) return;
    if (cmdGearClick(e, chId, o)) return;      // 강화 (대장간 창)
    var done = function (txt) { A('ok'); DS.refreshUnits(); U.persist(); if (txt) toast(txt, 1800); o.close(); };
    if (best) { var bid = bestInBag(ch, slot); if (bid && DS.equip(s, ch, bid)) done(DS.gear(bid).name + ' 장착'); return; }
    if (on) { if (DS.equip(s, ch, on.dataset.on)) done(DS.gear(on.dataset.on).name + ' 장착'); return; }
    if (off) { DS.unequip(s, ch, slot); A('cancel'); DS.refreshUnits(); U.persist(); o.close(); }
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
  return o;
}
DS.gearPickOpen = pickGear;
DS.charSheetOpen = function (id) { return charSheet(id); };      // 2.2.0: 위 초상을 한 번 더 누르면 (game.js)

// ───────── 사람 한 줄 · 사람 창 · 영웅관(모집) ─────────
function gcol(g) { return DS.GRADES[g].col; }
function wcol(g, w) { return w && w.wi && DS.WI_COL ? DS.WI_COL : gcol(g); }      // 2.24.0: 위인의 이름은 빨강 (전설의 금빛이 아니다)
function mercSpr(m, px) { var pl = null; if (DS.personLook) { try { pl = DS.personLook(m, G.save); } catch (x) { pl = null; } } if (pl) return sprTag(pl[0], pl[1], (px || 2) * pl[2]); var M = DS.MERCS[m.type]; return M.big ? sprTag(M.sprite, M.pal, (px || 2) * 0.75) : sprTag(m.type + '_' + m.g + '_' + (m.v || 0), '', px || 2); }      // 2.6.0: 사람의 모습은 병과와 단을 따른다 (DS.personLook — 가주 = 가문 병과 · 막사 = 받은 병과 · 가문원 = 따르는 종류)
U.mercSpr = mercSpr;      // 2.7.1: 스무 해의 평화 연출 (endgame.js)
function mercById(id) { return G.save.mercs.filter(function (x) { return x.id === id; })[0] || null; }
// 특성의 효과 한 마디 (좁은 칸용)
var TR_SHORT = { brave: '위기에 공격 +20%', medic: '물러나면 회복', survivor: '쓰러질 때 한 번 버팀' };
function trShort(id) { var T = DS.TRAITS[id]; if (!T) return ''; return T.short || TR_SHORT[id] || (T.desc && T.desc.length <= 12 ? T.desc : ''); }
function traitTxt(m) { var T = DS.TRAITS[m.t]; if (!T) return ''; var s = trShort(m.t); return T.name + (s ? '<i class="fx">' + esc(s) + '</i>' : ''); }
function quirkOf(m) { return m.q && DS.QUIRKS && DS.QUIRKS[m.q] ? DS.QUIRKS[m.q] : null; }      // 버릇(둘째 특성)
function mercTtl(m) { var t = DS.mercTitle ? DS.mercTitle(m) : ''; return t ? '<i class="ttl">' + esc(t) + '</i> ' : ''; }      // 전공 별명
// r8 menus (trim 6): 줄에는 [별명] 이름 · 종류 · 공훈 · 특성 이름까지만. 특성 효과·버릇·든 물건·나이는 「살펴보기」에서 (노년·인구 2만 줄에 남긴다)
function mercSub(m) {      // r45 ui: 「6단 Lv6, 투지, 16살」 → 단 · 특성 · 나이 꼬리표
  var out = '<i class="mlv">' + lv(DS.pL(m)) + '</i>';      // r42: 개인 단·레벨
  if (DS.TRAITS[m.t]) out += '<i class="mtr">' + esc(DS.TRAITS[m.t].name) + '</i>';
  return '<span class="msub">' + out + agTag(m).trim() + '</span>';      // r16 person: 나이는 늘 (노년, 장수 꼬리표)
}
// 2.2.0: 사람의 자리 이름 — 가주 · 막사 · 가문원 (맹주는 따로)
function roleOf(m) { var s = G.save; return !m ? '' : m.h && m.o && m.o !== s.hero ? '가주' : DS.isSb(m) ? '막사' : m.o ? '가문원' : ''; }
function mercChip(m, ch) {
  var pl = roleOf(m);
  return gfM(m, 2) + '<span class="mn">' + mercTtl(m) + '<b>' + esc(m.n || '') + '</b> ' + gpips(m.g) + ' <span class="mk">' + DS.MERCS[m.type].name + (ch && DS.mercMatch(ch, m) ? ' <i class="match mdot" role="img" aria-label="병과 일치"></i>' : '') + '</span>' + (m.lk ? ' <i class="mlk">잠김</i>' : '') + (m.nf ? ' <i class="mlk nf">✎ 이름</i>' : '') + (m.cast ? ' <i class="mlk">본가</i>' : '') + (pl ? ' <i class="mlk">' + pl + '</i>' : '') + '<small>' + mercSub(m) + '</small></span>';
}
// 따르는 자리(가문원)에서의 실제 능력 (병과 일치·등급·공훈·특성이 다 들어간 숫자)
function mercNum(ch, m) { var sp = DS.mercSpec(ch, m); return { hp: sp.mhp, atk: sp.atk, def: sp.def, res: sp.res, spd: Math.round(sp.spd * 10) / 10 }; }
function mercPow(ch, m) { if (DS.mercPower) return DS.mercPower(ch, m); var n = mercNum(ch, m); return n.hp * 0.25 + n.atk * 3 + n.def * 1.2 + n.res * 0.6; }
function mercStatLine(n, base) {
  return [['hp', 'HP'], ['atk', '공격'], ['def', '방어'], ['res', '마방']].map(function (k) {
    var d = base ? n[k[0]] - base[k[0]] : 0;
    return '<i>' + k[1] + ' <b class="num">' + n[k[0]] + '</b>' + (d ? '<em class="' + (d > 0 ? 'up' : 'dn') + '">' + (d > 0 ? '▲' : '▼') + Math.abs(d) + '</em>' : '') + '</i>';
  }).join('');
}
// ── r12 screen: 부대원 한 줄 · 사람 창 · 고르기 시트 · 막사(여럿 고르기) ──
// 단추 위치 문법: 줄을 누르면 살펴본다(「살펴보기」 단추 없음) · 명부의 사람 줄 끝에는 단추가 없다 · 맡기는 일은 깃발 카드의 칸에서 · 되돌릴 수 없는 것은 창 맨 아래 붉은 단추 하나
function mercLine(m) { return '<b>' + esc(DS.mercCall(m) || '') + '</b> ' + gbadge(m.g, m) + ' <i class="own">' + DS.MERCS[m.type].name + ', ' + lv(DS.pL(m)) + '</i>'; }
function fireMercs(s, list, reward) {
  list.forEach(function (m) { DS.loseMerc(s, m.id); });
  // 교환할 때는 사람이 떠나고 모집권이 아직 없는 중간 상태를 저장하지 않는다.
  if (reward && reward.tk) s.tickets = (+s.tickets || 0) + reward.tk;
  DS.rebuildParty(); DS.updateQuest(); U.persist();
}
// 3.0 가계도: 가족(배우자·자식·부모)인 부대원을 내보내면 혼인이 끝나고 가문을 떠난다
function famWarn(s, m) {
  try {
    if (!DS.linOf || !DS.linSpouse) return '';
    var p = DS.linOf(s, m); if (!p) return '';
    var sp = DS.linSpouse(s, p.id), kids = DS.linKids ? DS.linKids(s, p.id).filter(function (q) { return q.st === 'live'; }) : [], pa = DS.linParents ? DS.linParents(s, p.id).filter(function (q) { return q.st === 'live'; }) : [];
    var bits = [];
    if (sp && sp.st === 'live') bits.push(esc(DS.linName(s, sp.id)) + '의 배우자');
    if (pa.length) bits.push(pa.map(function (q) { return esc(DS.linName(s, q.id)); }).join(', ') + '의 자식');
    if (kids.length) bits.push('자식 ' + kids.length + '명의 부모');
    return bits.length ? '<p class="mwarn">' + bits.join(', ') + '<br>방출하면 혼인이 끝나고 가문을 떠난다</p>' : '';
  } catch (e) { return ''; }
}
// 2.10.1 일괄 방출: 가족이 딸린 사람 수
function famN(s, list) { var n = list.filter(function (m) { return !!famWarn(s, m); }).length; return n ? '<p class="mwarn">가족이 있는 사람 ' + n + '명<br>방출하면 혼인이 끝나고 가문을 떠난다</p>' : ''; }
function fireWhy(m) { return m.cast ? '방출 불가: 자기 가문의 사람' : m.h ? '방출 불가: 가주' : !DS.isSb(m) ? '방출 불가: 맹주 집 사람' : m.lk ? '방출 불가: 잠김' : ''; }      // 2.2.0: 내보낼 수 있는 이는 막사의 사람뿐
// 보내려는 사람을 모두 뺀 뒤의 명단으로 센다. 네 명 중 한 명만 나갈 때는 인연이 유지된다.
function workLoss(s, list) {
  if (!list.some(function (m) { return m.wi; })) return '';
  var left = { hero: s.hero, chars: s.chars, mercs: s.mercs.filter(function (m) { return list.indexOf(m) < 0; }) };
  var lost = DS.WI_WORK.concat(DS.WI_DUO || []).filter(function (B) { return DS.wbOn(s, B) && !DS.wbOn(left, B); });      // 5.44.0: 단짝도
  return lost.length ? '<div class="wkloss" role="alert"><b>보내면 인연이 풀려요</b>' + lost.map(function (B) {
    return '<span>' + esc(B.work) + ' · ' + DS.wbMine(s, B).length + '명 → ' + DS.wbMine(left, B).length + '명</span>';
  }).join('') + '</div>' : '';
}
// 내보내기 확인 (하나든 여럿이든 같은 창). 확인 단추만 「내보낸다」
function askFire(ids, done, changed) {
  var s = G.save; ids = [].concat(ids);
  if (busy()) { no('전투 중', '전투 중에는 방출할 수 없다'); return; }
  var list = ids.map(mercById).filter(Boolean);
  var bad = list.filter(function (m) { return fireWhy(m); });
  if (list.length === 1 && bad.length) { A('cancel'); toast(fireWhy(bad[0])); return; }
  list = list.filter(function (m) { return !fireWhy(m); }); if (!list.length) return;
  var one = list.length === 1 ? list[0] : null, loss = workLoss(s, list);
  var q = overlay('<div class="result mfirebox"><h2>' + (one ? esc(josa(DS.mercCall(one), '을를')) + ' 방출할까?' : list.length + '명을 방출할까?') + '</h2>' +
    (one ? '<div class="mwho">' + gfM(one, 3, 'l') + '<span>' + mercLine(one) + '<small>함께한 전투 ' + (one.b || 0) + ', 처치 ' + (one.k || 0) + '</small></span></div>' : '<ul class="mlist">' + list.map(function (m) { return '<li>' + mercLine(m) + '</li>'; }).join('') + '</ul>') +
    (one ? famWarn(s, one) : famN(s, list)) + loss +
    '<p class="mwarn">되돌릴 수 없음</p><button class="btn red wide" id="yesFire">방출</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  var ids2 = list.map(function (m) { return m.id; }), beforeWi = list.map(function (m) { return m.wi; });
  $('#yesFire', q).addEventListener('click', function () {
    if (q.dataset.done) return; q.dataset.done = '1'; q.close(); if (busy()) return;
    var now = ids2.map(mercById).filter(function (m) { return m && !fireWhy(m); });
    if (s !== G.save || G.saveStale || now.length !== ids2.length || now.some(function (m, i) { return m.wi !== beforeWi[i]; }) || workLoss(s, now) !== loss) { A('cancel'); if (changed && G.save === s) changed(); toast('명단이 바뀌어 보내지 않았어요. 다시 확인하세요.'); return; }
    var nm = now.length === 1 ? DS.mercCall(now[0]) : ''; fireMercs(s, now); A('cancel');
    toast((nm ? josa(nm, '을를') : now.length + '명을') + ' 방출했다.');
    if (done) done(now);
  });
}
// 5.20.0 보내고 뽑기: 막사의 사람 다섯을 보내면 모집권 한 장 (DS.SWAP.n 명에 한 장 · 5.32.0 부터 모집권은 한 가지)
DS.SWAP = { n: 5 };
DS.swapReward = function (list) {
  var n = DS.SWAP.n, all = (list || []).length, wi = (list || []).filter(function (m) { return m && m.wi; }).length;
  if (!all || all % n) return null;
  return { wtk: 0, tk: all / n };      // 5.32.0: 모집권은 한 가지 (누구를 보내든 다섯에 한 장 · wtk 칸은 옛 모양을 읽는 곳을 위해 0 으로 둔다)
};
function swapText(r) { return '영웅 모집권 ' + r.tk + '장'; }
// 보내는 사람 가운데 위인이 있으면 보내기 전에 알린다 (5.32.0: 모집권이 한 가지라 받는 것은 같다)
function swapWarn(list, r) {
  if (!r) return '';
  var n = list.filter(function (m) { return m.wi; }).length;
  return n ? '위인 ' + n + '명이 포함돼요.' : '';
}
function askSwap(ids, done, changed) {
  var s = G.save; ids = [].concat(ids);
  if (busy()) { no('전투 중', '전투 중에는 보낼 수 없다'); return; }
  var list = ids.map(mercById).filter(function (m) { return m && !fireWhy(m); }), r = DS.swapReward(list);
  if (!r) { A('cancel'); toast(DS.SWAP.n + '명씩 골라야 바꿀 수 있다'); return; }
  var warn = swapWarn(list, r), loss = workLoss(s, list);
  var q = overlay('<div class="result mfirebox mswapbox"><h2>' + list.length + '명을 보내고 새로 뽑을까?</h2>' +
    '<ul class="mlist">' + list.map(function (m) { return '<li>' + mercLine(m) + '</li>'; }).join('') + '</ul>' +
    '<p class="mgain">받는 것: ' + esc(swapText(r)) + '</p>' +
    (warn ? '<p class="mwarn" role="alert">' + esc(warn) + '</p>' : '') + famN(s, list) + loss +
    '<p class="mwarn">보낸 사람은 돌아오지 않는다</p><div class="bswact"><button class="btn" data-close>취소</button><button class="btn gold" id="yesSwap">보내고 받는다</button></div></div>', 'modal center');
  var ids2 = list.map(function (m) { return m.id; }), wi = list.map(function (m) { return m.wi; });
  $('#yesSwap', q).addEventListener('click', function () {
    if (q.dataset.done) return; q.dataset.done = '1'; q.close(); if (busy()) return;
    var now = ids2.map(mercById).filter(function (m) { return m && !fireWhy(m); }), r2 = DS.swapReward(now);
    if (s !== G.save || G.saveStale || !r2 || now.length !== ids2.length || now.some(function (m, i) { return m.wi !== wi[i]; }) || r2.tk !== r.tk || r2.wtk !== r.wtk || workLoss(s, now) !== loss) {
      A('cancel'); if (changed && G.save === s) changed(); toast('명단이 바뀌어 보내지 않았어요. 다시 확인하세요.'); return;
    }
    fireMercs(s, now, r2); A('rare');
    toast(now.length + '명을 보냈다. ' + swapText(r2) + '을 받았다. 영웅관에서 쓴다.', 3600);
    if (done) done(now, r2);
  });
}
// 7.8.0 영웅 교환(herodraw.js)이 막사와 같은 규칙을 쓴다
U.fireMercs = fireMercs; U.fireWhy = fireWhy; U.famWarn = famWarn; U.workLoss = workLoss; U.gfM = gfM;
document.addEventListener('click', function (e) {
  var f = e.target && e.target.closest ? e.target.closest('.ov [data-wisk]') : null; if (!f) return;
  A('tap'); DS.skillHall(f.dataset.wisk, f.dataset.aw === '1');
});
// 어느 창이든 [data-fire] 단추 하나로. 끝나면 그 창을 다시 그리거나(data-fclose 면) 닫는다
document.addEventListener('click', function (e) {
  var f = e.target && e.target.closest ? e.target.closest('.ov [data-fire]') : null; if (!f) return;
  var o = f.closest('.ov'); A('tap');
  askFire(+f.dataset.fire, function () { if (!o || !o.isConnected) return; if (f.dataset.fclose) o.close(); else if (o.draw) o.draw(); });
});
// r45 ui · 2.1: 잠재력 = 등급 → 별 대신 등급 이름표 gbadge (별 ★ 은 가문 공훈에만)
function placeOf(m) {      // 지금 자리 한 줄과 그 가문 번호 (2.2.0: 가주 · 막사 · 가문원). 막사면 ch = 가주로 설 수 있는 같은 병과 가문 (없으면 0)
  var s = G.save, own = m && m.o && s.chars[m.o] ? s.chars[m.o] : null;
  if (m && DS.isSb(m)) { var hm = DS.sbHome ? DS.sbHome(s, m) : null; return { t: '막사', ch: hm ? hm.id : 0, k: 'sb' }; }
  if (!own) return { t: '자리 없음', ch: 0, k: '' };
  if (m.h && own.id !== s.hero) return { t: unitLabel(own) + ' 가주', ch: own.id, k: 'bear' };
  return { t: unitLabel(own) + ' 가문원', ch: own.id, k: 'fol' };
}
// ───────── r46 sheet: 사람 창 · 가문 창의 같은 틀 ─────────
// 머리(초상 · 이름 · 자리 · 등급 · 단 · 큰 전투력) → 막대(HP · 마나 · 경험치) → 할 일(자리 · 교체 · 보내기) → 능력치 막대 → 특성 칩 → 접힌 「자세히」
function gcolOf(g) { var G0 = DS.GRADES[Math.max(1, Math.min(5, g | 0))] || {}; return G0.col || '#8a867d'; }
function vb(k, lab, frac, txt) { var w = Math.max(0, Math.min(100, (+frac || 0) * 100)); return '<div class="vb2 ' + k + '"><i>' + lab + '</i><span class="vt"><u style="width:' + w.toFixed(1) + '%"></u></span><b class="num">' + txt + '</b></div>'; }
function expBar(who) {
  var L = DS.pL(who), cap = DS.pCap(who), e = +(who && who.exp) || 0, need = DS.expNeed(L), top = L >= cap;
  return vb('xp', '경험치', top ? 1 : e / need, top ? (cap < 100 ? '합일 대기' : '최고') : Math.floor(e / need * 100) + '%');
}
function meritBar(ch) { var nx = DS.hNext(ch), x = +(ch.hx || 0); return vb('mr', '공훈', nx ? (x - nx.from) / (nx.at - nx.from) : 1, '가주 +' + DS.hPct(ch) + '%'); }
// u = 그 자리의 유닛 사양 · hpF/mpF = 지금 남은 몫(0~1, 없으면 가득) · who = 경험치 막대의 사람
function vitBars(u, hpF, mpF, who, more) {
  var h = '';
  if (u) {
    var hf = hpF == null ? 1 : Math.max(0, Math.min(1, +hpF)); h += vb('hp', 'HP', hf, fmtN(Math.ceil(u.mhp * hf)) + '/' + fmtN(u.mhp));
    if (u.mmp > 0) { var mf = mpF == null ? 1 : Math.max(0, Math.min(1, +mpF)); h += vb('mp', '마나', mf, fmtN(Math.round(u.mmp * mf)) + '/' + fmtN(u.mmp)); }
  }
  if (who) h += expBar(who);
  return h || more ? '<div class="vbs">' + h + (more || '') + '</div>' : '';
}
// 머리: o = { spr, g(테 색 — 사람 등급 · 가문은 깃발 색 fc), name(HTML), sn, tags(HTML), lv(사람 — 단·Lv 알약), pow, powLab, cls }
// 7.8.2 (주인의 말): 위인의 얼굴을 누르면 바로 기술 구경. o.wm = 그 사람 { wi, wa }
function sheetHead(o) {
  var wi = o.wm && o.wm.wi && DS.skillHall && DS.wiOk && DS.wiOk(o.wm.wi) ? o.wm.wi : '', T = wi ? 'button' : 'div';
  return '<div class="ph2' + (o.cls ? ' ' + o.cls : '') + '" style="--gc:' + (o.fc || gcolOf(o.g)) + '"><' + T + ' class="ppor ' + DS.gfrCls(o.g, { lord: o.lord, dead: o.dead }) + (wi ? ' pwis' : '') + '"' + (wi ? ' type="button" data-wisk="' + esc(wi) + '" data-aw="' + (o.wm.wa ? 1 : 0) + '" aria-label="' + esc(DS.WI[wi].n) + ' 기술 구경"' : '') + (o.who ? ' data-gp="' + o.who + '"' : '') + '>' + o.spr + (wi ? '<span class="pwk" aria-hidden="true">기술 ▸</span>' : '') + '</' + T + '><div class="pid"><h2>' + o.name + (o.sn && !DS.classForHouse(o.sn) ? ' <small>' + esc(o.sn) + '</small>' : '') + '</h2>' + (o.sub ? '<p class="ptn">' + esc(o.sub) + '</p>' : '') +
    '<p class="ptg">' + o.tags + '</p>' + (o.lv ? '<p class="plv">' + pTier(o.lv) + '</p>' : '') + '</div>' + (o.pow != null ? '<div class="ppw"><small>' + (o.powLab || '전투력') + '</small>' + pwNum(o.pow) + '</div>' : '') + '</div>';
}
// 능력치 막대: 같은 레벨의 다른 가문(가문원이면 같은 가문의 다른 종류)과 견준 자리(레이더와 같은 0~100) + 작은 실제 숫자
var SB2 = [['hp', '체력'], ['off', '공격'], ['def', '방어'], ['res', '마방'], ['spd', '속도'], ['crit', '치명']];
function statBars(seat, who) {
  var ref = rdRef(seat), u = null; try { u = seatSpec(seat, who); } catch (x) { u = null; } if (!ref || !u) return '';
  var sc = rdScore(rdRaw(u), ref), mag = (u.mag || 0) > (u.atk || 0);
  var val = { hp: fmtN(u.mhp), off: fmtN(mag ? u.mag : u.atk), def: fmtN(u.def), res: fmtN(u.res), spd: String(Math.round(u.spd * 10) / 10), crit: Math.round((u.crit == null ? 0.06 : u.crit) * 100) + '%' };
  var ex = ['사거리 ' + u.rng[0] + '~' + u.rng[1], '기술 ' + (u.skills || []).length].concat(u.drain ? ['흡혈 ' + Math.round(u.drain * 100) + '%'] : []);
  return '<div class="sbars">' + SB2.map(function (a) { var v = sc[a[0]]; return '<div class="sbr' + (v >= RD_TOP ? ' hi' : v < 30 ? ' lo' : '') + '"><i>' + (a[0] === 'off' && mag ? '마공' : a[1]) + '</i><span class="st"><u style="width:' + v + '%"></u></span><b class="num">' + val[a[0]] + '</b></div>'; }).join('') + '</div>' +
    '<p class="sbx">' + ex.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '<small>' + esc(pst('barNote', '막대: 같은 레벨 기준')) + '</small></p>';
}
// 견주기 (사람 창): 고른 사람이 있을 때만 레이더를 겹쳐 그린다
function cmpBlock(key, seat, who) {
  var c = CMP[key], other = c ? (c === 'h' ? (heroCh() || {}).ps : mercById(+String(c).slice(1))) : null;
  if (c && !other) { delete CMP[key]; other = null; }
  if (!other) return '';
  var oname = c === 'h' ? DS.charName(heroCh()) : other.n || '', nm = key === 'h' ? DS.charName(heroCh()) : (who && who.n) || '';
  return '<div class="cmp2"><div class="rdg">' + radarSvg(seat, who, other) + rdLegend(nm, oname) + '</div><p class="pwd2">' + pwDelta(seatPow(seat, who), seatPow(seat, other)) + '</p><button class="btn small" data-cmpx="1">비교 끄기</button></div>';
}
function statHead(key) { return '<h4 class="hbtn">능력치' + (key && !CMP[key] ? '<button class="btn small" data-cmp="' + key + '">비교</button>' : '') + '</h4>'; }
// 특성 칩: 태생 · 특성 · 버릇 · 성격 (효과는 짧게)
function trChips(who, bfl) {
  var T = DS.TRAITS[who.t], q = quirkOf(who), N = DS.mercNature ? DS.mercNature(who) : null, out = [];
  out.push(['태생', esc(DS.nativeName ? DS.nativeName(who) : ''), bfl && DS.bnNative ? (DS.bnNative(bfl.cls, who) ? '<em class="ok">가문과 맞음</em>' : '<em class="no">가문과 다름</em>') : '']);
  if (T) out.push(['특성', esc(T.name), esc(trShort(who.t))]);
  if (q) out.push(['버릇', esc(q.name), esc(q.short || '')]);
  if (N) out.push(['성격', esc(N.name), '']);
  if (DS.KIND_GROW && who.type && DS.KIND_GROW[who.type]) out.push(['성장', '장수 종족', '더디게 큼']);
  return '<div class="trs2">' + out.map(function (x) { return '<span class="tr2c"><i>' + x[0] + '</i><b>' + x[1] + '</b>' + (x[2] ? '<small>' + x[2] + '</small>' : '') + '</span>'; }).join('') + '</div>';
}
// 필살기: 이름 한 줄 (누르면 자세히)
function ultChip(who, key) {
  var s = G.save; if (!who || !DS.ULT || !DS.ultFor) return '';
  var ch = DS.asura && DS.charList(s).find(function(c){ return c.w && DS.asura.weaponUlt(c.w) && DS.bearer(s,c) === who; });
  var blade = ch && DS.asura.weaponUlt(ch.w);
  if (blade) return foldBtn('ult'+key,'<span class="ulc">✦ '+esc(DS.SKILLS[blade].name)+'</span>', '무기 필살기') +
    (FOLD['ult'+key] ? '<div class="fold-in"><p>'+esc(DS.SKILLS[blade].desc)+' 검을 벗으면 원래 필살기로 돌아와요.</p>'+ultBlock(who)+'</div>' : '');
  var id = DS.ultFor(s, who), S = id && DS.SKILLS[id]; if (!S) return '';
  var on = !!(DS.ultAwake && DS.ultAwake(who)), fk = 'ult' + key;
  return foldBtn(fk, '<span class="ulc' + (on ? '' : ' lk') + '">✦ ' + esc(S.name) + '</span>', on ? '타고난 필살기' : '타고난 필살기. 개인 5단에 깨어난다') + (FOLD[fk] ? '<div class="fold-in">' + ultBlock(who) + '</div>' : '');
}
// 접힌 「자세히」: 등급·단 사다리 · 전투력 내역 · 기질 · 능력치 합 · 성장 · 기록
function personMore(key, seat, who, parts, rec) {
  var h = foldBtn('pmore', '자세히', '등급과 단, 전투력 내역, 기질, 기록');
  if (!FOLD.pmore) return h;
  return h + '<div class="fold-in pmore">' + rankBlock(who, key !== 'h', seat.k === 'fol') + (parts ? '<h4>전투력 내역</h4>' + pwTable(parts) : '') +
    '<div class="pmx">' + sumLine(seat, who) + potLine(key, who) + tmLine(who) + '</div>' + (rec || '') + '</div>';
}
// 사람 창 (부대원 한 사람): 가주 · 막사 · 가문원
U.takeSnap = takeSnap;
U.mercInfo = function (id, parent) { return mercInfo(id, parent); };      // r13: 화면 시험(사람 창)이 부른다
function mercInfo(id, parent) {
  var o = sheet('인물', function () {
    var s = G.save, m = mercById(id); if (!m) return '<p class="hint">떠난 사람</p>';
    var ttl = DS.mercTitle ? DS.mercTitle(m) : '', pl = placeOf(m), ph = pl.ch && s.chars[pl.ch] ? s.chars[pl.ch] : null, seat = pplSeat(m), u = null, key = 'm' + m.id;
    try { u = seatSpec(seat, m); } catch (x) { u = null; }
    var og = null; if (DS.mercOrigin) { try { og = DS.mercOrigin(m); } catch (x) { og = null; } }
    var tag = DS.castTag ? DS.castTag(m) : '', pct = Math.round((DS.BAL.sbShare || 0) * 100);
    var pow = pl.k === 'bear' && ph ? DS.flagPower(s, ph, m) : pl.k === 'fol' && ph ? DS.power(DS.mercSpec(ph, m)) : seatPow(seat, m);
    var tags = '<i class="rtag r-' + (pl.k || 'bar') + '">' + esc(roleOf(m) || '자리 없음') + '</i>' + gbadge(m.g, m) + '<i class="ctag">' + esc(DS.MERCS[m.type].name) + '</i>' + (m.sx ? '<i class="ctag sx-' + esc(m.sx) + '">' + esc(lgSexTxt(m.sx)) + '</i>' : '') + agTag(m) + (tag ? '<i class="ctag">' + esc(tag) + '</i>' : '') + (ttl ? '<i class="ttl">' + esc(ttl) + '</i>' : '');
    var html = sheetHead({ wm: m, spr: mercSpr(m, 4), g: m.g, who: 'm' + m.id, name: esc(m.n || ''), sn: m.sn, tags: tags, lv: m, pow: pow, powLab: pl.k === 'sb' ? (ph ? '가주가 되면' : '전투력') : '전투력' });
    html += gearSlots(pl.k === 'bear' && ph ? ph : null);
    html += vitBars(u, m.hp, pl.k === 'bear' && ph ? ph.mp : 1, m);
    if (pl.k === 'sb') html += '<button class="row place pl2" data-goflag="' + pl.ch + '"' + (pl.ch ? '' : ' disabled') + '>' + (ph ? crestH(ph, 20) : '') + '<span class="tx"><b>막사에서 기다린다</b><small>' + esc((ph ? unitLabel(ph) + ' 자리가 비면 저절로 가주가 된다' : heroFits(s, m) ? '맹주와 같은 병과. 맹주가 쓰러지면 뒤를 이을 수 있다' : '같은 병과 가문이 없다') + '. 같은 병과 가주가 얻는 경험치의 ' + pct + '%를 함께 얻는다') + '</small></span>' + (pl.ch ? '<i class="go" aria-hidden="true">›</i>' : '') + '</button>';
    else if (ph) html += '<button class="row place pl2" data-goflag="' + ph.id + '">' + crestH(ph, 20) + '<span class="tx"><b>' + esc(pl.t) + '</b><small class="fx2">' + hFx(ph, pl.k === 'fol') + '</small></span><i class="go" aria-hidden="true">›</i></button>';
    html += statHead(key) + statBars(seat, m) + cmpBlock(key, seat, m);
    var bfl = DS.bearsFlag ? DS.bearsFlag(s, m) : null; if (!bfl && pl.k === 'sb' && ph) bfl = ph;      // r27: 태생 병과 (가주·막사면 그 가문과 맞는지)
    html += trChips(m, bfl) + DS.secondCard(m.wi,m) + DS.kinCard(DS.kinArtOf(s,m.pid),DS.pL(m)) + ultChip(m, key);
    html += lgSpouseRow('merc', m.id);      // r4 가문
    var rec = '<dl class="kv tr2"><dt>함께한 전투</dt><dd class="num">' + (m.b || 0) + '</dd><dt>처치</dt><dd class="num">' + (m.k || 0) + '</dd>' + natureRow(m) + (m.osn && !DS.classForHouse(m.osn) ? '<dt>옛 성</dt><dd>' + esc(m.osn) + '</dd>' : '') + (og && og.name ? '<dt>출신</dt><dd><b>' + esc(og.name) + '</b>' + (og.desc ? ' <small class="dim">' + esc(og.desc) + '</small>' : '') + '</dd>' : '') + '</dl>' + agRow(m);
    var parts = pl.k === 'bear' && ph ? DS.powerParts(s, ph, m) : pl.k === 'fol' && ph ? DS.mercParts(s, ph, m) : null;
    html += personMore(key, seat, m, parts, rec);
    if (DS.rnBtn) html += DS.rnBtn('m', m.id);      // r10 social: 개명권
    var why = m.cast ? '자기 가문의 사람' : m.h ? '가주' : !DS.isSb(m) ? '맹주 집 사람' : '';
    html += '<div class="dangerz"><button class="btn' + (m.lk ? ' gold' : '') + '" data-act="lock" aria-pressed="' + (m.lk ? 'true' : 'false') + '">' + (m.lk ? '잠김' : '잠금') + '</button>' +
      '<button class="btn red mfire" data-act="fire"' + (m.lk || why ? ' disabled' : '') + '>방출</button></div>' + (why ? '<p class="dz">방출 불가: ' + why + '</p>' : m.lk ? '<p class="dz">잠김: 방출 대상에서 제외</p>' : '');
    return '<div class="cs2">' + html + '</div>';
  }, 'sub');
  o.addEventListener('click', function (e) {
    if (lgRowClick(e, o)) return;      // r4 가문
    var mm0 = mercById(id); if (mm0 && cmpClick(e, o, 'm' + id, pplSeat(mm0))) return;      // r16 person: 비교
    var gf = e.target.closest('[data-goflag]'); if (gf && +gf.dataset.goflag) { A('tap'); charSheet(+gf.dataset.goflag, o); return; }
    var gm0 = mercById(id), gch = gm0 && gm0.h && gm0.o && G.save.chars[gm0.o] ? gm0.o : 0; if (gearSlotClick(e, gch, o)) return;      // 2.2.0: 머리의 장비 칸
    if (e.target.closest('[data-act="lock"]')) { var ml = mercById(id); if (!ml) return; if (ml.lk) delete ml.lk; else ml.lk = 1; A('tap'); U.persist(); o.draw(); return; }
    if (!e.target.closest('[data-act="fire"]')) return;
    A('tap'); askFire(id, function () { o.close(); });
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
}
// 사람 창 (맹주). 같은 틀 — 내보내기 대신 혼인과 개명
function heroInfo(parent) {
  var o = sheet('맹주', function () {
    var s = G.save, ch = s.chars[s.hero]; if (!ch) return '';
    var p = ch.ps || {}, seat = { k: 'hero', ch: ch }, u = null; try { u = seatSpec(seat, p); } catch (x) { u = null; }
    var tags = '<i class="rtag r-hero">맹주</i>' + gbadge(p.g || 3, p) + '<i class="ctag">' + (p.type && DS.MERCS[p.type] ? DS.MERCS[p.type].name : '사람') + '</i>' + (ch.sx ? '<i class="ctag sx-' + esc(ch.sx) + '">' + esc(lgSexTxt(ch.sx)) + '</i>' : '') + agTag(ch);
    var html = sheetHead({ wm: p, spr: charSpr(ch, 4), g: p.g || 3, lord: 1, who: 'c' + ch.id, name: esc(DS.heroCall ? DS.heroCall(s) : DS.charName(ch)), tags: tags, lv: p, pow: DS.flagPower(s, ch, p) });
    html += gearSlots(ch);      // 2.2.0: 맹주 가문의 장비
    html += vitBars(u, ch.hp, ch.mp, p);
    html += '<button class="row place pl2" data-goflag="' + ch.id + '">' + crestH(ch, 20) + '<span class="tx"><b>' + esc(unitLabel(ch)) + ' 가주</b><small class="fx2">' + hFx(ch, false) + '</small></span><i class="go" aria-hidden="true">›</i></button>';
    html += statHead('h') + statBars(seat, p) + cmpBlock('h', seat, p);
    html += trChips(p, ch) + DS.secondCard(p.wi,p) + DS.kinCard(DS.kinArtOf(s,ch.pid),DS.pL(p)) + ultChip(p, 'h');
    html += (heroSpouse() ? wedBox() : '') + lgSpouseRow('ch', ch.id);      // r16 person: 혼인 칸 · 2.6.0: 혼인 전에는 집안 줄 하나만 (「배우자 고르기」 단추가 둘이던 것)
    html += personMore('h', seat, p, DS.powerParts(s, ch, p), '<dl class="kv tr2">' + natureRow(p) + '</dl>' + agRow(ch));
    if (DS.rnBtn) html += DS.rnBtn('c', ch.id);
    if (DS.nkBtn) html += DS.nkBtn(s);      // 2.6.0 「맹주 넘기기」 (handover.js)
    return '<div class="cs2">' + html + '</div>';
  }, 'sub');
  o.addEventListener('click', function (e) {
    if (DS.nkClick && DS.nkClick(e, o)) return;      // 2.6.0
    if (lgRowClick(e, o)) return;
    var hc = G.save.chars[G.save.hero]; if (hc && cmpClick(e, o, 'h', { k: 'hero', ch: hc })) return;      // r16 person: 비교
    if (hc && gearSlotClick(e, hc.id, o)) return;      // 2.2.0: 머리의 장비 칸
    if (e.target.closest('[data-gowed]')) { A('tap'); wedSheet(o); return; }
    var gf = e.target.closest('[data-goflag]'); if (gf) { A('tap'); charSheet(+gf.dataset.goflag, o); }
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
  return o;
}
DS.heroInfo = heroInfo;
// r26 juice: 뒤집힌 카드가 깔리고 → 가장 좋은 카드 뒷면만 등급 빛으로 떨며 기대를 모으고 → 낮은 등급부터 한 장씩 뒤집혀 가장 좋은 것이 마지막.
//   카드를 누르면 그 카드가 바로, 「모두 열기」는 한꺼번에. 결과를 먼저 알려 주는 소리는 없다 (뒤집힐 때 등급 소리)
// r44: 모집 카드의 능력치 합 (2.2.0: 그 사람이 선 가문의 가주라면) + 성장 % (잠재력 = 등급)
function pullSum(m) { var s = G.save, h = m && m.o && s.chars[m.o] ? s.chars[m.o] : heroCh(), n = 0; try { n = h && DS.statTotal ? DS.statTotal(DS.cmdSpec(h, false, m)) : 0; } catch (x) { n = 0; } var pc = DS.potMul && DS.potOf2 && DS.potOf2(m) ? Math.round((DS.potMul({ pot: DS.potOf2(m) }) - 1) * 100) : null; return n || pc != null ? '<span class="tr schips">' + (n ? DS.chip('능력치 합', fmtN(n)) : '') + (pc != null ? DS.chip('성장', (pc > 0 ? '+' : pc < 0 ? '−' : '±') + Math.abs(pc) + '%', pc > 0 ? 1 : pc < 0 ? -1 : 0) : '') + '</span>' : ''; }      // r44 능력치 합 + r45 칩 (잠재력은 등급 = 성장 %, 별 없음)
// 2.4.1 뽑기 한탄: 등급마다 두 줄 (5 전설 … 1 일반). 확률은 DS.GRADES[].p 그대로 — 전설은 열에 하나
DS.PULL_SAY = {
  5: ['회관 지붕이 들썩였다.', '열에 하나라더니, 그 하나다.'],
  4: ['소문이 맞았다. 이번에는.', '선대가 수군댄다. 「쟤 누구냐.」'],
  3: ['소문이 맞았다. 이번에는.', '선대가 수군댄다. 「쟤 누구냐.」'],      // 2.22.0: 3 은 없는 등급 (남은 3 은 영웅으로 읽힌다 · 표 모양만 지킨다)
  2: ['고급이다. 사람이 온 게 어딘가.', '이름은 고급인데 흔하다. 그래도 귀하다.'],
  1: ['일반이다. 잡초가 될 상이다.', '일반이다. 사람은 다 귀하다. 정말이다.']
};
// 새로 온 위인이 이미 자신의 얼굴을 보여 줬다면 닫힌 카드를 한 번 더 뒤집지 않는다.
U.arrivalStats = function (m) {
  var h = [DS.TRAITS[m.t],quirkOf(m)].map(function (x) {
    return x ? '<p><b>' + esc(x.name) + '</b> ' + esc(x.desc || '') + '</p>' : '';
  }).join('');
  return h + '<div class="ink-sum">' + DS.chip('가주일 때','×' + DS.bnGMul(m).toFixed(2)) + pullSum(m) + '</div>' + (DS.rnBtn ? DS.rnBtn('m',m.id) : '');
};
function showPull(list, cb, notes) {      // 2.2.0: notes[i] = 카드 밑 한 줄 (「센주 가문 가주」 · 「막사」)
  var top = 0, many = list.length > 1, calm = U.calm && U.calm(); list.forEach(function (m) { top = Math.max(top, m.g); });
  var best = -1; list.forEach(function (m, i) { if (best < 0 || m.g > list[best].g) best = i; });
  var titleOf = function () { return top >= 5 ? '전설이 왔다' : top >= 4 ? '이름난 이가 왔다' : list.length > 1 ? list.length + '명이 찾아왔다' : '한 사람이 찾아왔다'; };
  var sayOf = function () { var a = !many && DS.PULL_SAY[top]; return a ? a[Math.abs((list[best].id | 0) + (list[best].L | 0)) % a.length] : ''; };      // 2.4.1: 등급을 보고 하는 한마디 (한 사람을 부를 때만 · 카드가 다 뒤집힌 뒤에)
  var o = overlay('<div class="result pull r26"><h2>' + (calm ? titleOf() : '누가 올까') + '</h2><p class="dim pullsay" style="min-height:1.5em;margin:2px 0 6px">' + (calm ? esc(sayOf()) : '') + '</p><div class="cards n' + (many ? 'm' : '1') + '">' +
    list.map(function (m, i) {
      var T = DS.TRAITS[m.t], q = quirkOf(m);
      return '<div class="pcard2 g' + m.g + (calm ? '' : ' back' + (i === best && m.g >= 3 ? ' hint' + m.g : '')) + '" data-pi="' + i + '" style="--i:' + i + '">' + gfM(m, many ? 2 : 4, many ? 'm' : 'x') + '<b>' + esc(m.n || '') + '</b>' + gpips(m.g) + '<span class="pkind">' + esc(DS.nativeName ? DS.nativeName(m) : DS.MERCS[m.type].name) + '<i class="plv">' + lv(DS.pL(m)) + '</i></span>' + (notes && notes[i] ? '<span class="pnote">' + notes[i] + '</span>' : '') +      // r45 ui: 특성은 이름 + 효과 칩, 한 줄씩 · r44: 능력치 합 · 성장 · 가주 배율 (×)
        (T || q ? '<span class="ptrs">' + [T ? ['특성', T] : null, q ? ['버릇', q] : null].filter(Boolean).map(function (x) { return '<span class="ptr"><small>' + x[0] + '</small><b>' + esc(x[1].name) + '</b>' + (DS.descChips ? DS.descChips(x[1].desc || '') : '<small>' + esc(x[1].desc || '') + '</small>') + '</span>'; }).join('') + '</span>' : '') +
        '<span class="tr hi">' + DS.chip('가주일 때', '×' + DS.bnGMul(m).toFixed(2), DS.bnGMul(m) > 1 ? 1 : DS.bnGMul(m) < 1 ? -1 : 0) + '</span>' + pullSum(m) + (DS.rnBtn ? DS.rnBtn('m', m.id) : '') + '</div>';
    }).join('') +
    '</div><div class="pbtns">' + (calm ? '' : '<button class="btn" data-flipall>모두 열기</button>') + '<button class="btn gold wide" data-close>확인</button></div></div>', 'modal center pullov');
  var timers = [], left = calm ? 0 : list.length, order = list.map(function (m, i) { return i; }).sort(function (a, b) { return list[a].g - list[b].g || a - b; });
  var later = function (f, ms) { timers.push(setTimeout(f, ms)); };
  function done() { var h2 = $('h2', o), ps = $('.pullsay', o); if (h2) { h2.textContent = titleOf(); h2.classList.add('gfx-in'); } if (ps) ps.textContent = sayOf(); var fa = $('[data-flipall]', o); if (fa) fa.remove(); o.classList.add('opened'); }
  function flip(i, quick) {
    var c = $('.pcard2[data-pi="' + i + '"]', o); if (!c || !c.classList.contains('back') || c._fl) return;
    c._fl = true; var g = list[i].g; c.classList.add('flip1');
    later(function () {
      c.classList.remove('back', 'flip1', 'hint3', 'hint4', 'hint5'); c.classList.add('flip2');
      if (many && c.scrollIntoView) { try { c.scrollIntoView({ block: 'nearest', behavior: quick ? 'auto' : 'smooth' }); } catch (x) {} }
      A('flip'); if (!quick || g >= 4) A(g >= 4 ? 'pullHi' : g >= 3 ? 'star' : 'coin'); if (g >= 5) later(function () { A('rare'); }, 120);
      if (g >= 4) { o.classList.remove('flash'); void o.offsetWidth; o.classList.add('flash'); if (DS.Audio.duck) DS.Audio.duck(6, 1500); }
      if (--left <= 0) later(done, 260);
    }, quick ? 60 : 120);
  }
  if (!calm) {
    A('flip');
    if (top >= 4) later(function () { A('swell'); }, 150);
    var t0 = 700 + list.length * 70;
    order.forEach(function (i, k) { later(function () { flip(i); }, t0 + k * (list[i].g >= 4 && k === order.length - 1 ? 420 : 200)); });
    o.addEventListener('click', function (e) {
      if (e.target.closest('[data-flipall]')) { order.forEach(function (i, k) { later(function () { flip(i, true); }, k * 40); }); return; }
      var c = e.target.closest('.pcard2.back'); if (c) flip(+c.dataset.pi);
    });
  } else done();
  o.onclose = function () { timers.forEach(clearTimeout); if (cb) cb(); };
}
U.showPull = showPull;      // 2.17.0 위인 (wi_ui.js)
// 목록 위 한 줄 문법 (막사·가방 같은 자리): 정렬 seg · 거르기 chip · 고르기 줄
function listTools(sortBtns, chips, selLine, extra) {      // 3.0.0: extra = 정렬 줄 오른쪽 끝의 단추 (가방의 「한꺼번에 팔기」)
  return '<div class="ltools"><div class="lt1"><span>정렬</span><div class="seg" role="group" aria-label="정렬">' + sortBtns + '</div>' + (extra || '') + '</div>' + (chips ? '<nav class="chips2 lt2" aria-label="필터">' + chips + '</nav>' : '') + (selLine ? '<p class="lt3">' + selLine + '</p>' : '') + '</div>';
}
U.listTools = listTools;
// 2.2.0: 막사는 없어졌다. 메뉴 단추(☰ 부대)의 작은 배지 = 빈 가문이 있고 보낼 수 있는 어른 가문원이 있다
DS.barFill = function (s) { if (!s || !s.chars) return { slots: 0, can: 0 }; var e = DS.bnEmpty ? DS.bnEmpty(s).length : 0; return { slots: e, can: e ? DS.mercsOf(s, s.hero).length : 0 }; };
DS.barNew = function () { return 0; };
DS.openBarracks = function () { return DS.openMenu('party'); };      // 옛 이름 (막사 → 부대 탭)
DS.barBadge = function () {
  var bm = document.getElementById('bMenu'), s = G.save; if (!bm || !s) return;
  var f = DS.barFill(s), on = !!(f.slots && f.can); bm.classList.toggle('bardot', on);
};
// r32 추모 한 줄: [별명] 이름 · 종류 · 공훈 / 쓰러진 곳 · 전투 · 처치 / 마지막 말
function fallenRow(f) {      // 2.6.0: 등급 테 초상 — 떠난 이도 테 색은 그 등급 그대로, 초상만 잿빛
  var p = f.pid && lgOn() ? lgTry(function () { return lgAll()[f.pid]; }) : null, fc = f.f && G.save.chars[f.f] ? G.save.chars[f.f].cls : '';
  var por = p && p.spr && !p.alive ? lgFr(p) : DS.gfr(f.g, goneSpr({ type: f.type, g: f.g, L: f.L, cls: fc }, 2), { who: f.id ? 'm' + f.id : '', dead: 1, cls: 'm' });
  return '<div class="row fallen">' + por + '<div class="tx"><b>' + (f.nk ? '<i class="ttl">' + esc(f.nk) + '</i> ' : '') + esc(f.n || '') + ' ' + gpips(f.g) + ' <i class="own">' + (DS.MERCS[f.type] ? DS.MERCS[f.type].name : '') + ', ' + (f.L ? lv(f.L) : '') + (f.f && G.save.chars[f.f] ? ', ' + esc(DS.flagName(G.save.chars[f.f].cls)) + ' 가주' : '') + '</i></b><small>' + esc(f.at || '') + '에서 쓰러짐, 전투 ' + (f.b || 0) + ', 처치 ' + (f.k || 0) + '</small>' +
    (f.lw ? '<small class="lw">마지막 말 「' + esc(f.lw) + '」</small>' : '') + '</div></div>';
}
// ───────── 2.2.0 영웅관: 영웅 모집 (한 번에 한 사람 · 비싸다 · 병과는 무작위) ─────────
// 등급은 확률표 + 천장. 병과는 합류한 가문 가운데 고르게 하나 (DS.recruitHero). 그 가문이 비었으면 곧바로 가주, 아니면 막사로.
//   막사가 가득(DS.MERC_MAX)하면 빈 가문 가운데서만 오고, 빈 가문도 없으면 단추가 잠기고 까닭을 보인다.
function heroRoomLine(s) {
  var room = DS.heroRoom(s), vac = room.filter(function (ch) { return DS.vacant(s, ch); }), nb = DS.barracks(s).length, shut = DS.closedCls ? DS.closedCls(s) : [];
  var zz = DS.fzShutList ? DS.fzShutList(s) : [];
  if (!room.length && !shut.length) return '<p class="gap">' + esc(DS.recruitWhy(s)) + '</p>' + fzHallLine(zz);
  var h = fzHallLine(zz);
  if (shut.length) {      // 2.2.4: 닫힌 가문 — 그 병과의 영웅이 오면 그이가 가주가 되어 열린다
    var od = Math.round(DS.openOdds(s) * 100), sure = DS.openSure(s);
    h += '<div class="hshut"><p class="hsh"><b>닫힌 가문 ' + shut.length + '곳</b><small>' + (od >= 100 ? '이번 모집은 반드시 연다' : '다음에 열 확률 ' + od + '%, ' + sure + '번 안에 반드시') + '</small></p><p class="hsl">' +
      shut.map(function (k) { return '<i class="hrm shut" style="--fc:' + (DS.FLAG[k] || '#c9a96a') + '">' + DS.houseCrest(k, 14) + esc(unitLabel(null, k)) + '</i>'; }).join('') + '</p>' +
      '<p class="hint sm">이 병과가 나오면 그 영웅이 가주가 되어 가문이 열린다. 닫힌 가문의 병과가 더 잘 나온다</p></div>';
  }
  h += '<p class="hroom"><small>막사 ' + nb + '/' + DS.MERC_MAX + '명</small>' + (vac.length ? vac.map(function (ch) { return '<i class="hrm vac">' + crestH(ch, 14) + esc(unitLabel(ch)) + '<small>빈 가문</small></i>'; }).join('') : '') + '</p>';
  if (room.length) h += '<p class="hint sm">' + (vac.length ? '빈 가문의 병과가 나오면 바로 가주가 된다. 선 가문의 병과면 막사로 간다' : '선 가문의 병과가 나오면 막사에서 기다린다') + '</p>';
  return h;
}
function fzHallLine(zz) {      // 2.2.9: 합일로 잠든 가문 — 이번 세대에는 영웅관에서 열리지 않는다
  if (!zz || !zz.length) return '';
  return '<div class="hshut fzh"><p class="hsh"><b>합일로 잠듦 ' + zz.length + '곳</b><small>다음 세대에 다시</small></p><p class="hsl">' + zz.map(function (k) { return '<i class="hrm shut fz" style="--fc:' + (DS.FLAG[k] || '#c9a96a') + '">' + DS.houseCrest(k, 14) + esc(unitLabel(null, k)) + '<small>잠듦</small></i>'; }).join('') + '</p><p class="hint sm">이 병과가 나와도 가문이 열리지 않는다. 막사에서 기다린다</p></div>';
}
// 2.2.4 가문이 열리는 순간: 펼쳐지는 깃발 + 새 가주 + 그 가문의 가훈 한마디 (DS.cine 이 있으면 그 연출로)
function houseOpenShow(r, cb) {
  var ch = r.ch, m = r.m, cast = LORE().cast && LORE().cast[ch.cls], say = cast && cast.join ? '"' + lt(cast.join) + '"' : '', left = DS.closedCls(G.save).length;
  if (DS.cine && r.reopen) { DS.cine({ k: 'reopen', por: [mercSpr(m, 4)], pg: [m.g], crest: DS.houseCrest(ch.cls, 52), fc: DS.FLAG[ch.cls] || '', title: unitLabel(ch) + ' 복귀', sub: (r.reopen.early ? '일찍 깨어나' : '잠든 지 ' + Math.max(1, (r.reopen.g || 2) - (r.reopen.from || 1)) + '세대 만에') + ', 가주 ' + (m.n || ''), say: say, note: r.reopen.n ? '옛 가주 ' + josa(r.reopen.n, '은는') + ' ' + (r.reopen.rep || '대표') + '에게 스몄다' : '' }, cb); return; }      // 2.2.9: 합일로 잠들었던 가문
  if (DS.cine) { DS.cine({ k: 'open', por: [mercSpr(m, 4)], pg: [m.g], crest: DS.houseCrest(ch.cls, 52), fc: DS.FLAG[ch.cls] || '', title: unitLabel(ch) + ' 합류', sub: '가주 ' + (m.n || '') + ', ' + (DS.GRADES[m.g] || {}).name, say: say, note: left ? '닫힌 가문 ' + left + '곳' : '열 가문이 모두 모였다. 회관에 빈 의자가 없다' }, cb); return; }
  if (cb) cb();
}
DS.houseOpenShow = houseOpenShow;
// 2.7.2: 다음 모집권을 주는 시나리오 (처음 깰 때) — 없으면 0
function tkNext(s) { for (var i = 1; i <= DS.SCENARIOS.length; i++) { var sc = DS.scn(i); if (sc && !(s.cleared && s.cleared[i]) && DS.scnTickets && DS.scnTickets(sc) > 0) return i; } return 0; }
function wiTkPool(s) { return DS.wiPool ? DS.wiPool(s).filter(function (r) { return !(r.L && r.L.who && r.L.who.wa); }) : []; }      // 2.21.0 위인 모집권: 새로 오거나 각성할 위인만 (이미 각성한 위인은 빼서 헛장이 없게)
// 5.31.0 열 번 모집: 모집권 → 골드 차례로 열 번 (5.32.0 부터 모집권은 한 가지). 값과 규칙은 한 번씩 열 번 부를 때와 똑같다 (덤도 에누리도 없다).
DS.TEN = { n: 10 };
//   골드 값은 부를 때마다 다시 매긴다. 빈 가문이 찰수록 값이 오르므로(DS.recruitEmp) 미리 정확히 알 수 없다 (어느 병과가 올지는 뽑아 봐야 안다).
//   그래서 단추에는 가장 많이 들 때의 값을 적는다 (gold: 부를 때마다 빈 가문이 하나씩 찬다고 친 값 · 실제로는 그보다 같거나 적게 든다). min = 빈 가문이 그대로일 때.
// 한 번 부른다. 5.11.0 「패러디 영웅이 오는 장」(save.pwi)이 남아 있으면 그 수만큼은 패러디 위인 가운데서 온다 (예전에는 위인 모집권의 몫이었다)
function recruit1(s, rnd) {
  if (+s.pwi > 0 && DS.WI_PARODY_IDS) {
    var wl = wiTkPool(s).filter(function (x) { return DS.WI_PARODY_IDS.indexOf(x.w.id) >= 0; }), pk = wl[Math.floor(Math.random() * wl.length)];
    var r = pk ? DS.recruitHero(s, null, { wi: pk.w.id }) : null;
    if (r) { s.pwi = Math.round(+s.pwi) - 1; if (!(s.pwi > 0)) delete s.pwi; return r; }
  }
  return DS.recruitHero(s, rnd);
}
DS.recruitOne = recruit1;
function tenPlan(s) {
  var n = DS.TEN.n, w = 0, t = Math.min(n, Math.max(0, Math.floor(+s.tickets || 0))), g = n - t, gold = 0, min = 0;
  if (g) {
    var R = DS.RECRUIT, base = DS.mercCost(DS.heroTier(s)) * (R.k || 1), h0 = DS.recruitHeat(s), e0 = DS.recruitOpenN(s), cap = R.cap > 0 ? R.cap : Infinity;
    for (var k = 0; k < g; k++) {
      var h = Math.min(R.max, h0 + k), p = function (e) { return Math.min(cap, Math.round(base * (R.emp || 1) / Math.max(1, e) * (1 + R.step * h) / 10) * 10); };
      gold += p(e0 - (w + t + k)); min += p(e0);
    }
  }
  return { w: w, t: t, g: g, gold: gold, min: min, ok: (s.gold || 0) >= gold };
}
DS.tenPlan = tenPlan;
function tenBtn(s, why) {
  var P = tenPlan(s), parts = [];
  if (P.t) parts.push('모집권 ' + P.t + '장'); if (P.g) parts.push((P.gold > P.min ? '최대 ' : '') + coin(P.gold));
  return '<button class="btn ten' + (P.ok && !why ? ' gold' : ' poor') + '" data-pull10="1"' + (why ? ' disabled aria-disabled="true"' : '') + '><span>열 번 모집</span><small>' + (why ? '막사 가득' : parts.join(' + ')) + '</small></button>';
}
// 5.15.0 첫 출전까지는 모집권 잔액 옆에 실제로 나가는 가주들을 보여 준다.
function firstTeam(s, direct, reserve) {
  if (s.cleared[1] || s.lapse || (DS.genNow && DS.genNow(s) > 1)) return '';
  var team = s.party.map(function (id) { return s.chars[id]; }).filter(Boolean), n = DS.PARTY_MAX || 3;
  var goal = DS.pinScn(s) || DS.nextScn(s), seats = '';
  for (var i = 0; i < n; i++) {
    var ch = team[i];
    seats += ch ? '<span>' + charSpr(ch, 1.5) + esc(DS.CLASSES[ch.cls].name) + '</span>' : '<span class="vacant">빈자리</span>';
  }
  var hint = team.length >= n ? '출전 준비 끝! 입구에서 부대를 확인하세요.' :
    reserve ? '같은 병과(' + reserve + ')의 동료는 막사에서 기다려요. 다른 병과를 모아 보세요.' :
    '다른 병과는 빈자리에 합류해요. 지금 바로 출전해도 돼요.';
  return '<section class="first-team"><div><b>출전 ' + team.length + '/' + n + '</b>' + seats + '</div><p>' +
    esc(hint) + '</p>' +
    (direct && goal ? '<button data-firstgate="' + goal.id + '">' + goal.id + '. ' + esc(goal.name) + '<strong>입구로 ›</strong></button>' : '') + '</section>';
}
function mercShop() {
  var reserve = '', direct = !document.querySelector('#app .ov:not(.ghost)');
  var o = sheet('영웅관', function () {
    var s = G.save, cost = DS.recruitPrice(s, 0), next = DS.recruitPrice(s, 1), base = DS.recruitBase(s), eN = DS.recruitOpenN(s), html = '', why = DS.recruitWhy(s);
    var pityLeft = Math.max(1, DS.PITY - (s.pity || 0)), ease = DS.recruitEase(s), pg = (DS.GRADES[DS.PITY_G || 5] || {}).name || '', can = !why && (s.tickets > 0 || s.gold >= cost);
    var tk = s.tickets || 0, nx = tk ? 0 : tkNext(s);      // 2.7.2: 모집권이 구석의 작은 글씨라 몇 장인지 몰랐다 — 카드 맨 위의 큰 칸으로
    // 2.30.0: 모집 단추가 맨 위. 값 풀이 · 가문 자리 · 확률은 아래에 접어 둔다
    var hr = DS.heroRoom(s), shut = DS.closedCls ? DS.closedCls(s) : [], vacN = hr.filter(function (ch) { return DS.vacant(s, ch); }).length, od = Math.round(DS.openOdds(s) * 100);
    var zzN = DS.fzShutList ? DS.fzShutList(s).length : 0, WO = !!(DS.WI_P && DS.WI_P.only);      // 5.29.0 WO: 영웅관에는 위인만 온다
    html += firstTeam(s, direct, reserve);
    html += '<div class="gacha"><div class="gh"><b>영웅 모집</b><small class="ghs">' + (WO ? '한 번에 위인 한 사람, 병과는 무작위' : '한 번에 한 사람, 병과는 무작위') + '</small></div>' +
      (DS.wiWishBar ? DS.wiWishBar(s) : '') +
      '<div class="gmain' + (tk ? ' tk' : '') + '">' +
      '<div class="gtk' + (tk ? ' on' : '') + '">' + DS.iconHtml('misc', 'ticket', { size: 40 }) + '<span class="gtn"><b class="num">' + tk + '</b><small>장</small></span><span class="gtx"><b>영웅 모집권</b><small>' + (tk ? '골드보다 먼저 쓴다. 값이 오르지 않는다' : nx ? '다음 모집권: ' + nx + '번 시나리오를 처음 깨면' : '시나리오 ' + (DS.TICKET_EVERY || 10) + '번째마다, 빈 가문이 생기면 새벽에 온다') + '</small></span></div>' +
      (tk ? '' : '<div class="gprice"><span>지금 ' + coin(cost) + '</span><i aria-hidden="true">→</i><span>다음 ' + coin(next) + '</span></div>') +
      '<div class="gbtn' + (WO ? ' two' : ' one') + '"><button class="btn' + (can ? ' gold' : ' poor') + (tk ? ' bytk' : '') + '" data-pull="1"' + (why ? ' disabled aria-disabled="true"' : '') + '><span>' + (tk ? '한 번 모집' : '골드로 모집') + '</span><small>' + (why ? '막사 가득' : tk ? '모집권 ' + tk + '장 → ' + (tk - 1) + '장' : coin(cost)) + '</small></button>' + (WO ? tenBtn(s, why) : '') + '</div>' +
      '<p class="hint sm gwarn"><b class="warn">모집한 사람은 쓰러지면 돌아오지 못한다</b></p></div>' +
      (DS.heroSwapEntry ? DS.heroSwapEntry(s) : '') +      // 7.8.0 영웅 교환
      (DS.wiPityHtml ? DS.wiPityHtml(s) : '') +      // 2.17.0 위인까지 n번
      (!hr.length && !shut.length ? heroRoomLine(s) :
        foldBtn('ghouse', '가문 자리', (shut.length ? '닫힌 가문 ' + shut.length + '곳, ' + (od >= 100 ? '이번에 꼭 연다' : '열 확률 ' + od + '%') : vacN ? '빈 가문 ' + vacN + '곳' : '모두 찼다') + (zzN ? ' · 잠든 가문 ' + zzN + '곳' : '') + ' · 막사 ' + DS.barracks(s).length + '/' + DS.MERC_MAX) + (FOLD.ghouse ? heroRoomLine(s) : '')) +
      '<p class="pity f26why">' + (tk ? '골드로는 ' + coin(cost) + ' · ' : '') + '빈 가문 <b>' + eN + '곳</b>' + (ease > 0 ? ' · 기본값 ' + coin(base) + '까지 ' + ease + '계절' : '') + ' <button class="lnk" data-pfold="gwhy" aria-expanded="' + !!FOLD.gwhy + '">값은 어떻게 정해지나 ' + (FOLD.gwhy ? '▾' : '▸') + '</button></p>' +      // 2.6: 값 풀이는 접어 둔다
      (FOLD.gwhy ? '<p class="gwhy">빈 가문이 많을수록 싸다. 지금 빈 가문 <b>' + eN + '곳</b>. 부를 때마다 오르고 계절마다 내려간다. 아무리 올라도 ' + coin(DS.RECRUIT.cap || 10000) + '을 넘지 않는다.' + (ease > 0 ? ' <b>기본값 ' + coin(base) + '까지 ' + ease + '계절</b>' : '') + ' 모집권은 시나리오 ' + (DS.TICKET_EVERY || 10) + '개마다, 그리고 2, 3, 4, 5, 6, 7, 9, 11, 13번을 처음 깰 때 한 장.</p>' : '') +
      (WO ? '<p class="pity wionly">영웅관에는 위인만 온다. 같은 위인이 또 오면 각성한다.</p>' :
      '<p class="pity">' + (pityLeft <= 5 || FOLD.rates ? pg + '까지 ' + pityLeft + '회, ' : '') + '<button class="lnk" data-pfold="rates" aria-expanded="' + !!FOLD.rates + '">등급 확률 ' + (FOLD.rates ? '▾' : '▸') + '</button></p>' +
      (FOLD.rates ? '<p class="rates">' + [1, 2, 3, 4, 5].filter(function (g) { return DS.GRADES[g].p > 0; }).map(function (g) { return '<i>' + gbadge(g) + ' <b class="num">' + DS.GRADES[g].p + '%</b></i>'; }).join('') + '</p>' + (DS.WI_P ? '<p class="hint sm rwi">위인은 ' + DS.WI_P.rate + '%다. 전설 ' + DS.GRADES[5].p + '% 안에 든다.</p>' : '') : '')) + '</div>';      // 2.21.0
    var fl = (s.fallen || []).slice().reverse();
    var count = DS.poleCount ? DS.poleCount(s) : fl.length;
    if (count) {
      if (DS.poleOpen && DS.poleInfo) html += '<button class="pfold polelk" data-polego="1"><b>추모 ' + count + '명</b><small>마을 한가운데 ' + esc(DS.poleInfo(s).name) + '에 새겼다. 가서 읽어 주자</small><i aria-hidden="true">▸</i></button>';      // 2.6.0: 추모는 깃대에서 (stage.js)
      else { html += foldBtn('mfl', '추모 ' + fl.length + '명', '쓰러진 이들의 이름. 가끔 읽어 주자');
        if (FOLD.mfl) html += '<div class="flist">' + fl.map(fallenRow).join('') + '</div>'; }      // r32: 모두 (스크롤) · 마지막 한마디
    }
    return html;
  }, 'mercs');
  o.addEventListener('click', function (e) { if (e.target.closest('[data-polego]')) { A('tap'); o.close(); DS.poleOpen(); } });
  o.headX = function () {
    var label = DS.ticketLabel(G.save);
    return label ? '<span class="tkpill">' + DS.iconHtml('misc', 'ticket', { size: 18 }) + '<b class="num">' + label + '</b></span>' : '';
  };
  o.foot = function () { return '<button class="btn" data-goparty="1">부대</button>'; };  o.draw();
  function pull() {      // 5.32.0: 모집권은 한 가지 (위인 모집권 · 전설 영웅 모집권의 갈래는 걷었다)
    var s = G.save, cost = DS.recruitPrice(s, 0), byT = false;
    if (busy()) { no('전투 중', DS.townWorkWhy ? DS.townWorkWhy() : '싸우는 중에는 할 수 없다'); return; }
    var why = DS.recruitWhy(s); if (why) { A('cancel'); toast(why); return; }
    var r;
    if (s.tickets > 0) { s.tickets--; byT = true; A('coin'); } else if (!spend(cost)) return;
    if (!byT) DS.recruitPaid(s, 1);      // r35: 골드로 부르면 다음 값이 오른다 (모집권은 그대로)
    r = recruit1(s); if (!r) { if (byT) s.tickets++; else s.gold += cost; toast(DS.recruitWhy(s) || '모집할 수 없다'); return; }
    var special = r.wi && DS.wiPullShow;
    if (!special) r.m.nf = 1;      // 4.0.6: 찾아온 사람은 이름을 한 번 무료로 정한다
    reserve = r.role === 'sb' ? DS.CLASSES[r.ch.cls].name : '';
    var note = r.role === 'open' ? '<b class="ok">새 가문</b> ' + crestH(r.ch, 14) + esc(unitLabel(r.ch)) + ' <b>가주</b>' : r.role === 'bear' ? crestH(r.ch, 14) + esc(unitLabel(r.ch)) + ' <b>가주</b>' : '<b>막사</b> <small>' + esc(DS.CLASSES[r.ch.cls].name) + ', 같은 병과 가주가 떠나면 잇는다</small>';
    DS.rebuildParty(); DS.updateQuest(); U.persist(); o.draw();
    if ($('.first-team', o)) $('.sb', o).scrollTop = 0;
    if (special) { DS.wiPullShow(r, function () { if (o.isConnected) o.draw(); }); return; }
    showPull([r.m], function () {
      o.draw();
      var msg = josa(r.m.n || '', '이가') + ' ' + (r.role === 'open' ? unitLabel(r.ch) + '의 첫 가주가 되었다' : r.role === 'bear' ? unitLabel(r.ch) + '의 가주가 되었다' : '막사에 들었다. ' + DS.CLASSES[r.ch.cls].name);
      var hi = ''; try { hi = DS.mercSay ? DS.mercSay(r.m, 'join', true) || '' : ''; } catch (x) { hi = ''; } if (hi) msg += ' 「' + hi + '」';      // 2.4.1: 처음 온 사람의 첫마디 (성격)
      if (r.role === 'open') houseOpenShow(r, function () { if (o.isConnected) o.draw(); toast(msg, 3200); }); else toast(msg, 3200);
    }, [note]);
  }
  // 5.31.0 열 번 모집. 한 번 부르기: 모집권이 있으면 그것부터, 다음은 골드 (하나씩 부를 때와 같은 값 · 같은 규칙)
  function draw1(s) {
    var r;
    if (s.tickets > 0) { r = recruit1(s); if (!r) return null; s.tickets--; return r; }
    var cost = DS.recruitPrice(s, 0); if (!(s.gold >= cost)) return null;
    r = recruit1(s); if (!r) return null;
    s.gold -= cost; DS.recruitPaid(s, 1);
    return r;
  }
  function pull10() {
    var s = G.save;
    if (busy()) { no('전투 중', DS.townWorkWhy ? DS.townWorkWhy() : '싸우는 중에는 할 수 없다'); return; }
    var why = DS.recruitWhy(s); if (why) { A('cancel'); toast(why); return; }
    var P = tenPlan(s); if (!P.ok) { no('골드', '골드가 모자라다. 열 번에 ' + (P.gold > P.min ? '많으면 ' : '') + U.fmtN(P.gold) + ' 골드가 든다 (지금 ' + U.fmtN(s.gold) + ')'); goldShake(); return; }
    var rs = [], r;
    while (rs.length < DS.TEN.n) { r = draw1(s); if (!r) break; rs.push(r); }
    if (!rs.length) { A('cancel'); toast(DS.recruitWhy(s) || '모집할 수 없다'); return; }
    A('coin'); if (DS.saveTick) DS.saveTick();
    reserve = ''; DS.rebuildParty(); DS.updateQuest(); U.persist(); o.draw();
    var after = function () { if (o.isConnected) o.draw(); if (rs.length < DS.TEN.n) toast(rs.length + '명까지 왔다. ' + (DS.recruitWhy(s) || '더 부를 수 없다'), 3600); };
    if (DS.wiTenShow) DS.wiTenShow(rs, after); else after();
  }
  DS.pull10 = pull10;
  o.addEventListener('click', function (e) {
    var gate = e.target.closest('[data-firstgate]');
    if (gate && o.isConnected) { mapTap(gate, o); return; }
    var p10 = e.target.closest('[data-pull10]');
    if (p10) { if (p10.disabled) { A('cancel'); toast(DS.recruitWhy(G.save) || '모집할 수 없다'); return; } pull10(); return; }
    var p = e.target.closest('[data-pull]');
    if (e.target.closest('[data-goparty]')) { A('tap'); o.close(); DS.openMenu('party'); return; }
    if (p) { if (p.disabled) { A('cancel'); toast(DS.recruitWhy(G.save) || '모집할 수 없다'); return; } pull(); return; }
  });
  return o;
}
DS.heroHall = mercShop;
// 소모품: 아이템팀이 늘리면 DS.itemKeys 가 보일 것을 알려 준다 (없으면 지금의 네 가지)
var ITEM4 = ['herb', 'mana', 'endo'];
function itemKeys() { var k = DS.itemKeys ? DS.itemKeys(G.save) : null; return (k && k.length ? k : ITEM4).filter(function (x) { return DS.ITEMS[x]; }); }
// 아이콘 자리: 그래픽팀의 DS.iconHtml(kind, id, opt) 이 있으면 그 HTML, 없으면 CSS 그림(.ico.i-<id>). kind: 'item' | 'gear' | 'misc'(ticket·crest·stone·pray)
// 늘 붙는 클래스: ico i-<id> k-<kind> (+ lr<등급> 테두리) — CSS 만으로도 칠할 수 있게
function icon(kind, id, grade, txt) {
  if (DS.iconHtml && id && (kind !== 'misc' || id === 'ticket' || id === 'crest')) { try { var x = DS.iconHtml(kind, id, grade ? { grade: grade } : undefined); if (x) return x; } catch (e) {} }      // 그래픽팀 약속: kind 'misc' 는 id 'ticket'·'crest'
  return '<span class="ico i-' + esc(id || '') + ' k-' + kind + (grade ? ' lr' + grade : '') + '">' + (txt ? esc(txt) : '') + '</span>';
}
U.icon = icon;
function scene(k) { if (!DS.sceneArt) return ''; try { return DS.sceneArt(k) || ''; } catch (e) { return ''; } }      // 그래픽팀: 승리·전멸·맺음 그림 (없으면 빈칸)
U.scene = scene;
function itemIco(k) { return icon('item', k, 0, ITEM4.indexOf(k) >= 0 ? '' : (DS.ITEMS[k].name || '').charAt(0)); }
function itemHave(k) { var it = DS.ITEMS[k], n = G.save.items[k] || 0; return it.max ? n + ' / ' + it.max : '× ' + n; }
function soldHere(k) {      // town: 없으면 드랍 전용(옛 네 가지는 어디서나), true·'all' 이면 어디서나, 그 밖에는 마을 키(들)
  var t = DS.ITEMS[k].town, z = shopZ().id;
  if (t === undefined) return ITEM4.indexOf(k) >= 0;
  if (!t) return false;
  if (t === true || t === 'all') return true;
  return [].concat(t).some(function (x) { return x === z || (DS.townOpen && DS.townOpen(G.save, x)); });      // 5.3.0: 도담 · 가온의 물건도 때가 되면 전민동에 들어온다
}
function itemShop(tw) {      // tw = 「마을 일」에서 열었다 (보호 부적 칸이 함께)
  var o = sheet('잡화점', function () {
    var s = G.save, html = '', keys = itemKeys();
    Object.keys(DS.ITEMS).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); });
    keys = keys.filter(soldHere);
    if (!keys.length) html += '<p class="hint empty">파는 물건 없음</p>';
    keys.forEach(function (k) {
      if (k === 'prot' && tw) return;      // 2.1.0: 「마을 일」의 상점은 아래 보호 부적 칸이 판다
      var it = DS.ITEMS[k], n = s.items[k] || 0, full = it.max && n >= it.max, poor = s.gold < it.price;
      html += '<div class="row">' + itemIco(k) + '<div class="tx"><b>' + it.name + ' <i class="own">보유 ' + (it.max ? n + ' / ' + it.max : n) + '</i></b><small>' + it.desc + '</small></div><div class="btns">' +
        '<button class="btn small' + (full || poor ? ' poor' : ' gold') + '" data-it="' + k + '" data-n="1">' + coin(it.price) + '</button><button class="btn small' + (full || s.gold < it.price * 5 ? ' poor' : '') + '" data-it="' + k + '" data-n="5">×5</button></div></div>';
    });
    if (DS.townOpen && !(DS.townOpen(s, 'dodam') && DS.townOpen(s, 'gaon'))) html += '<p class="hint sm">' + (DS.townOpen(s, 'dodam') ? '부대가 6단이 되면 물건이 더 들어온다.' : '계족산에 다녀오면 물건이 더 들어온다. 6단이 되면 또 들어온다.') + '</p>';
    if (tw) html += protShelf(s, true);      // 2.1.0: 「마을 일」의 상점 — 강화 보호 부적 칸
    return html;
  });
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-it]'); if (!b) return;
    var k = b.dataset.it, it = DS.ITEMS[k], n = +b.dataset.n, have = G.save.items[k] || 0;
    if (it.max) { if (have >= it.max) { A('cancel'); toast(it.name + ': 더 들 수 없다 (최대 ' + it.max + '개)'); return; } n = Math.min(n, it.max - have); }
    if (!spend(it.price * n)) return;
    G.save.items[k] = have + n; U.persist(); o.draw();
  });
}
// 1.0.1 합일: 묶음이 정해져 있지 않다 — 성당에서 7단 Lv10 가문 셋을 골라 함께 8단으로. 이름은 고른 셋 중 가주 공훈 1등 가문 + 「대가문」
function fuRow(s, u) {      // 이미 맺은 묶음 한 줄: 문장 셋 + 이름 + 가문
  var cs = u.ids.map(function (id) { return s.chars[id]; }).filter(Boolean);
  return '<div class="row fuu-row"><span class="fucr">' + cs.map(function (c) { return crestH(c, 22); }).join('') + '</span><div class="tx"><b>' + esc(DS.unionName(s, u)) + '</b><small>' + esc(cs.map(function (c) { return hsShort(c.cls); }).join(', ') + ' 가문') + '' + '</small></div></div>';
}
// r42: 합일은 사람 셋 — 후보 한 줄 = 선 가문의 문장 · 이름 · 자리 · 태생 · 단 Lv
function fuWho(s, c) { return c.role === 'hero' ? DS.charName(s.chars[s.hero]) : (c.who.ttl || c.who.n || ''); }
function fuRole(c) { return c.role === 'hero' ? '맹주' : c.role === 'bear' ? '가주' : c.role === 'kin' ? '가문원' : c.role === 'sb' ? '막사' : '가문 밖'; }
function fuSpr(s, c) { return c.role === 'hero' ? charSpr(s.chars[s.hero], 1.2) : mercSpr(c.who, 1.2); }
function fuAge(s, c) {      // 2.2.9: 합일할 가주의 나이 (늙은 이를 대표로 올리면 곧 천수를 다한다 — 다음 가주는 8단을 잇지 않는다)
  var e = c.role === 'hero' ? s.chars[s.hero] : c.who, L = DS.ageLife ? DS.ageLife(s, e) : null;
  if (!L || L.age == null) return '';
  return L.age + '살' + (L.stage === 'elder' ? ', 노년' : L.left != null && L.left <= 20 ? ', 남은 해 ' + L.left : '');
}
// 2.2.9: 대표 가문 고르기 — 고른 셋의 문장 단추. 기본 = 공훈이 가장 큰 곳, 맹주가 들면 맹주 가문으로 잠긴다
var FUREP = { key: '', id: 0 };
function fuRepNow(s, pick) {
  if (!pick || pick.length !== DS.FUSE_N) return null;
  var who = pick.map(function (k) { return DS.pByKey(s, k); }), lock = DS.fuseRepLock(s, who); if (lock) return lock.id;
  var key = pick.slice().sort().join(), hs = who.map(function (w) { return DS.whoHouse(s, w); });
  if (FUREP.key === key && hs.some(function (h) { return h && h.id === FUREP.id; })) return FUREP.id;
  var d = DS.fuseRep(s, who); return d ? d.id : null;
}
DS.fuRepNow = fuRepNow;
// 합일 확인 → 연출(세 얼굴이 빛으로 · 깃발 둘이 내려가고 하나가 오른다 · 8단 모습) → 승급 창
function fuAsk(s, pick, rep, closeFn) {
  var who = pick.map(function (k) { return DS.pByKey(s, k); }), hs = who.map(function (w) { return DS.whoHouse(s, w); }), R = hs.filter(function (h) { return h && h.id === rep; })[0]; if (!R) return;
  var gone = hs.filter(function (h) { return h !== R; }), x = DS.CLASSES[DS.lineCls(R.cls, 8)] || {};
  var q = overlay('<div class="result fuask"><h2>합일할까?</h2><div class="fuaskr">' + hs.map(function (c, i) { return '<span class="' + (c === R ? 'up' : 'dn') + '">' + crestH(c, 26) + '<b>' + esc(unitLabel(c)) + '</b><small>' + esc(c.id === s.hero ? '맹주' : (who[i].ttl || who[i].n || '')) + '</small></span>'; }).join('') + '</div>' +
    '<p class="mnote">' + esc(unitLabel(R)) + ' 가주가 8단 ' + esc(x.name || '') + '에 오른다</p><p class="mnote">' + esc(gone.map(function (c) { return unitLabel(c); }).join(', ')) + ' 가문은 다음 세대까지 잠든다</p>' +
    '<p class="mwarn">되돌릴 수 없음</p><button class="btn gold wide" id="yesFuse">합일</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  $('#yesFuse', q).addEventListener('click', function () {
    if (q.dataset.done) return; q.dataset.done = '1'; q.close(); if (busy()) return;
    if (!DS.fuseOk(s, pick, { rep: rep }).ok) return;
    var pgs = who.map(function (w) { return DS.gradeNum(w.g || 3); }), hlord = who.map(function (w) { return w === DS.heroPs(s); });
    var por = who.map(function (w, i) { return w === DS.heroPs(s) ? charSpr(s.chars[s.hero], 4) : mercSpr(w, 4); }), crests = hs.map(function (c) { return DS.houseCrest(c.cls, 40); }), fcs = hs.map(function (c) { return DS.FLAG[c.cls] || '#c9a96a'; }), ri = hs.indexOf(R);
    var m = DS.fuse(s, pick.slice(), { rep: rep }); if (!m) return;
    if (closeFn) closeFn();
    DS.rebuildParty(); DS.updateQuest(); U.persist();
    var LF = DS.lastFuse || {}, H = s.chars[LF.rep], trio = LF.trio || [];
    var note = trio.join(', ') + ', 셋이 하나가 되어 8단에 올랐다. 이제 레벨 70을 넘어 자란다. 대표 가문 ' + (LF.repName || '') + ', 공훈 +' + fmtN(LF.hx || 0) + '.';
    var reveal = function () { if (H) DS.showPromo({ id: H.id, from: 7, to: 8, cls: H.cls, fused: '세 가주', note: note }, null); else toast(note, 4200); };
    var V0 = G.view; if (V0 && V0.cere && H) { var fu = G.sim && G.sim.byId['c' + H.id]; if (fu) V0.cere(fu.id, 'fuse', { to: 8 }); }
    var ord = [ri].concat([0, 1, 2].filter(function (i) { return i !== ri; }));
    if (DS.cine && DS.cineMode() !== 'off') DS.cine({ k: 'fuse', por: ord.map(function (i) { return por[i]; }), pg: ord.map(function (i) { return pgs[i]; }), pl: ord.map(function (i) { return hlord[i]; }).indexOf(true), crests: ord.map(function (i) { return crests[i]; }), fcs: ord.map(function (i) { return fcs[i]; }), neo: H ? charSpr(H, 5) : '', fc: H ? DS.FLAG[H.cls] || '' : '', title: '8단 ' + (x.name || ''), sub: trio.join(', '), note: (LF.gone || []).map(function (g) { return unitLabel(null, g.cls); }).join(', ') + ' 가문은 다음 세대까지 잠든다. 합체는 무사히 끝났다' }, reveal);
    else reveal();
  });
}
// ───────── 2.28.0 초월(11단): 서로 다른 세 병과의 10단 Lv10 가주 셋 → 한 사람이 11단 ─────────
var ASCREP = { key: '', rep: '' };
function ascCls3(s, pick) { return pick.map(function (k) { var w = DS.pByKey(s, k), h = w && DS.whoHouse(s, w); return h ? h.cls : ''; }); }
function ascRepNow(s, pick) { var key = pick.slice().sort().join(); return DS.ascRepKey(s, pick, ASCREP.key === key ? ASCREP.rep : null); }
function ascWho(s, w) { return w === DS.heroPs(s) ? DS.charName(s.chars[s.hero]) : (w.ttl || w.n || ''); }
function ascRole(r) { return (r || []).map(function (c) { return DS.CLASSES[c] ? DS.CLASSES[c].name : c; }).join(' · '); }
DS.ascSprOf = function (tk, px) { var A = DS.ASC[tk]; return A ? sprTag(A.cls + '_11', '', px || 3) : ''; };
function ascCard(A, big, brief) {      // brief: 성당 미리 보기 — 기술 풀이는 접어 둔다 (이름만 먼저)
  var sk = DS.SKILLS[A.sk], ul = DS.SKILLS[A.ul], D = function (t) { return brief ? '<details class="ascmore"><summary>풀이</summary><small>' + esc(t) + '</small></details>' : '<small>' + esc(t) + '</small>'; };
  return '<div class="ascard' + (big ? ' big' : '') + (brief ? ' brief' : '') + '"><span class="ascf">' + DS.ascSprOf(A.key, big ? 4 : 3) + '</span><div class="asct"><p class="ascn"><i>11단</i><b>' + esc(A.t) + '</b></p><p class="ascl">' + esc(A.fl) + '</p><p class="ascr">' + esc(ascRole(A.role)) + '</p></div>' +
    '<ul class="ascs"><li><i>11단 기술</i><b>' + esc(sk.name) + '</b>' + D(sk.desc) + '</li><li class="u"><i>필살기</i><b>' + esc(ul.name) + '</b>' + D(ul.desc) + (A.ulfl ? '<q>' + esc(A.ulfl) + '</q>' : '') + '</li></ul></div>';
}
function ascDex() {
  var s = G.save, seen = s.ascSeen || {};
  var o = sheet('11단 도감', function () {
    var n = Object.keys(seen).length;
    return '<p class="hint">세 병과의 짝마다 11단이 하나씩, 모두 ' + DS.ASC_ORD.length + '가지. 오른 적이 있는 11단만 모습이 보인다 (' + n + '/' + DS.ASC_ORD.length + ')</p><div class="ascdex">' +
      DS.ASC_ORD.map(function (k) { var A = DS.ASC[k], on = !!seen[k]; return '<button class="ascx' + (on ? ' on' : '') + '" data-ascx="' + k + '">' + (on ? '<span class="ascxf">' + DS.ascSprOf(k, 2) + '</span><b>' + esc(A.t) + '</b>' : '<span class="ascxf q">?</span><b>???</b>') + '<small>' + esc(A.cs.map(function (c) { return DS.CLASSES[c].name; }).join(' ')) + '</small></button>'; }).join('') + '</div>';
  }, 'ascdexs');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ascx]'); if (!b) return;
    var A0 = DS.ASC[b.dataset.ascx]; if (!A0) return; A('tap');
    if (!seen[A0.key]) { toast(ascRole(A0.cs) + '. 아직 아무도 이 길에 오르지 않았다', 2600); return; }
    overlay('<div class="result ascpop"><button class="nav-exit" data-close aria-label="닫기"></button>' + ascCard(A0, true) + '<q class="say">' + esc(A0.say) + '</q><button class="btn wide" data-close>닫기</button></div>', 'modal center');
  });
}
DS.ascDex = ascDex;
function ascAsk(s, pick, rk, closeFn) {
  var cls = ascCls3(s, pick), tk = DS.ascKey(cls), A0 = DS.ASC[tk], who = pick.map(function (k) { return DS.pByKey(s, k); }), rw = DS.pByKey(s, rk); if (!A0 || !rw) return;
  var q = overlay('<div class="result fuask ascask"><h2>초월할까?</h2><div class="fuaskr">' + who.map(function (w) { var hs = DS.whoHouse(s, w); return '<span class="' + (w === rw ? 'up' : 'dn') + '">' + crestH(hs, 26) + '<b>' + esc(unitLabel(hs)) + '</b><small>' + esc(ascWho(s, w)) + '</small></span>'; }).join('') + '</div>' +
    '<div class="asc-crown"><div class="ascaskf">' + DS.ascSprOf(tk, 4) + '</div><div><small>11단 · ' + esc(ascWho(s,rw)) + '</small><b>' + esc(A0.t) + '</b><span>' + esc(A0.fl) + '</span></div></div>' +
    '<p class="mnote">' + esc(ascWho(s,rw)) + esc(josa(ascWho(s,rw),'은는').slice(-1)) + ' 이제 혼자 출전한다</p>' +
    '<p class="mnote loss">' + esc(who.filter(function (w) { return w !== rw; }).map(function (w) { return ascWho(s,w); }).join(', ')) + '. 둘은 사라진다</p>' +
    '<p class="mwarn">되돌릴 수 없음</p><div class="asc-choice"><button class="btn wide" data-close>취소</button><button class="btn gold wide" id="yesAsc">초월</button></div></div>', 'modal center');
  $('#yesAsc', q).addEventListener('click', function () {
    if (q.dataset.done) return; q.dataset.done = '1'; q.close(); if (busy()) return;
    if (!DS.ascOk3(s, pick, { rep: rk }).ok) return;
    var hp = DS.heroPs(s), pgs = who.map(function (w) { return w === hp ? DS.gradeOfCh(s, s.chars[s.hero]) : DS.gradeNum(w.g || 3); }), hlord = who.map(function (w) { return w === hp; });
    var por = who.map(function (w) { return w === hp ? charSpr(s.chars[s.hero], 4) : mercSpr(w, 4); }), fcs = who.map(function (w) { var hs = DS.whoHouse(s, w); return DS.TRIO_PAL && DS.TRIO_PAL[hs.cls] ? DS.TRIO_PAL[hs.cls][0] : DS.FLAG[hs.cls] || '#ffffff'; }), ri = who.indexOf(rw);
    var m = DS.ascend(s, pick.slice(), { rep: rk }); if (!m) return;
    if (closeFn) closeFn();
    DS.rebuildParty(); DS.updateQuest(); U.persist();
    var LA = DS.lastAsc || {}, H = s.chars[LA.rep], A = LA.A || A0, trio = LA.trio || [];
    var ord = [ri].concat([0, 1, 2].filter(function (i) { return i !== ri; }));
    var gone = (LA.gone || []).map(function (g) { return g.name; }).join(', ');
    var reveal = function () { if (H) DS.showAsc(H.id, LA, null); else toast('11단 ' + A.t, 4200); };
    var V0 = G.view; if (V0 && V0.cere && H) { var fu = G.sim && G.sim.byId['c' + H.id]; if (fu) V0.cere(fu.id, 'fuse', { to: 11 }); }
    if (DS.cine && DS.cineMode() !== 'off') DS.cine({ k: 'trans', names: trio.slice(0, 3), por: ord.map(function (i) { return por[i]; }), pg: ord.map(function (i) { return pgs[i]; }), pl: ord.map(function (i) { return hlord[i]; }).indexOf(true), fcs: ord.map(function (i) { return fcs[i]; }), neo: H ? charSpr(H, 5) : DS.ascSprOf(A.key, 5), fc: DS.TRIO_PAL && DS.TRIO_PAL[A.role[2]] ? DS.TRIO_PAL[A.role[2]][1] : '', title: '11단 ' + A.t, sub: trio.join(', ') + ', 셋이 하나가 되었다', say: A.say, skill: A.sn, ult: A.un, note: gone + '. 둘은 사라졌다. 이름은 박물관에 남는다' }, reveal);
    else reveal();
  });
}
// 8.9.56 혼자 초월: 11단이던 선대 맹주가 죽었을 때, 뒤를 이은 맹주 한 사람
// 8.9.82 선대에게 이어받는 기술 이름들 (제 것과 겹치는 것은 뺀다). 많으면 앞의 여덟과 「외 N개」
function kitNames(ids, own) { return (ids || []).filter(function (k) { return DS.SKILLS[k] && (own || []).indexOf(k) < 0; }).map(function (k) { return DS.SKILLS[k].name; }).filter(function (n, i, a) { return a.indexOf(n) === i; }); }
function kitLine(ns) { return ns.length > 8 ? ns.slice(0, 8).join(', ') + ' 외 ' + (ns.length - 8) + '개' : ns.join(', '); }
function heirKit(s, H) { var ch = s.chars[s.hero]; return kitNames(H.kit, DS.charSkills({ cls: ch.cls, L: 100 }).concat([DS.ASC[H.tk].sk])); }
function ascHeirBox(s, H) {
  var A0 = DS.ASC[H.tk], me = DS.charName(s.chars[s.hero]), p = Math.max(0.04, Math.min(1, (H.L - 90) / (DS.ASC_MIN - 90)));
  return '<div class="furep2 mgbox aheir"><p class="fuhd"><b>혼자 초월</b> <b class="num">' + (H.ok ? '가능' : lv(H.L)) + '</b><small>11단이던 ' + esc(H.from) + esc(josa(H.from, '이가').slice(-1)) + ' 세상을 떠났다. 뒤를 이은 ' + esc(me) + esc(josa(me, '은는').slice(-1)) + ' 10단 Lv10이면 혼자서 11단에 오른다</small></p>' +
    (heirKit(s, H).length ? '<p class="mgtip ahkit"><b>' + esc(H.from) + '의 기술 ' + heirKit(s, H).length + '개를 이어받는다</b><small>' + esc(kitLine(heirKit(s, H))) + '</small></p>' : '') +
    (H.ok ? '<p class="mgtip">사라지는 사람도, 잠드는 가문도 없다</p><button class="btn gold wide" data-ascheir="1">혼자 초월</button>' + ascCard(A0, true, true) :
      '<div class="mgnr"><span class="tx"><b>' + esc(me) + '</b><small>' + lv(H.L) + ', ' + (DS.ASC_MIN - H.L) + '레벨 남음</small></span><i class="mgbar"><u style="width:' + Math.round(p * 100) + '%"></u></i></div>') + '</div>';
}
function ascHeirAsk(s, closeFn) {
  var H = DS.ascHeir(s); if (!H || !H.ok) return; var A0 = DS.ASC[H.tk], ch = s.chars[s.hero], me = DS.charName(ch);
  var q = overlay('<div class="result fuask ascask"><h2>혼자 초월할까?</h2><div class="asc-crown"><div class="ascaskf">' + DS.ascSprOf(H.tk, 4) + '</div><div><small>11단 · ' + esc(me) + '</small><b>' + esc(A0.t) + '</b><span>' + esc(A0.fl) + '</span></div></div>' +
    '<p class="mnote">' + esc(H.from) + '의 길을 잇는다. 사라지는 사람은 없다</p>' + (heirKit(s, H).length ? '<p class="mnote ahkit"><b>이어받는 기술 ' + heirKit(s, H).length + '개</b><small>' + esc(kitLine(heirKit(s, H))) + '</small></p>' : '') + '<p class="mnote">' + esc(me) + esc(josa(me, '은는').slice(-1)) + ' 이제 혼자 출전한다</p>' +
    '<p class="mwarn">되돌릴 수 없음</p><div class="asc-choice"><button class="btn wide" data-close>취소</button><button class="btn gold wide" id="yesAscH">초월</button></div></div>', 'modal center');
  $('#yesAscH', q).addEventListener('click', function () {
    if (q.dataset.done) return; q.dataset.done = '1'; q.close(); if (busy()) return;
    var old = charSpr(ch, 5), og = DS.gradeOfCh(s, ch); if (!DS.ascendHeir(s)) return;
    if (closeFn) closeFn();
    DS.rebuildParty(); DS.updateQuest(); U.persist();
    var LA = DS.lastAsc, A = LA.A, h2 = s.chars[s.hero], reveal = function () { DS.showAsc(h2.id, LA, null); }, V0 = G.view;
    if (V0 && V0.cere) { var fu = G.sim && G.sim.byId['c' + h2.id]; if (fu) V0.cere(fu.id, 'fuse', { to: 11 }); }
    if (DS.cine && DS.cineMode() !== 'off') DS.cine({ k: 'ascend', old: old, og: og, ol: true, por: [charSpr(h2, 5)], pg: [og], pl: 0, fc: DS.FLAG[h2.cls] || '', title: '11단 ' + A.t, sub: LA.heir + '의 길을 ' + me + esc(josa(me, '이가').slice(-1)) + ' 잇는다', say: A.say, skill: A.sn }, reveal);
    else reveal();
  });
}
// 초월 뒤 창: 11단의 모습 · 능력(10단 Lv10 과 견줘) · 11단 기술 · 필살기 · 기술이 된 세 필살기
DS.showAsc = function (hid, LA, cb) {
  var s = G.save, ch = s.chars[hid]; if (!ch || !LA || !LA.A) { if (cb) cb(); return; }
  var A = LA.A, now = DS.charStats(ch), was = withChange(ch, { L: 100, tk: null }), mk = mainKey(ch);
  var cells = [['hp', 'HP'], [mk, SNAME[mk]], ['def', '방어'], ['res', '마방']].map(function (k) { var d = now[k[0]] - was[k[0]]; return d > 0 ? '<span class="f26up"><i>' + k[1] + '</i><b class="num">+' + fmtN(d) + '</b><small class="num">' + fmtN(was[k[0]]) + ' → ' + fmtN(now[k[0]]) + '</small></span>' : '<span><i>' + k[1] + '</i><b class="num">' + fmtN(now[k[0]]) + '</b></span>'; }).join('');
  var sig = (LA.ults || []).filter(function (k) { return DS.SKILLS[k]; }).map(function (k) { return DS.SKILLS[k].name; });      // 2.28.3: 하나가 되기 전 세 사람의 필살기
  A2('fuse', 'phase');
  var o = overlay('<div class="result promo res2 ascres"><p class="eyebrow">' + (LA.heir ? '혼자 초월' : '세 가주 초월') + '</p><h2>11단 ' + esc(A.t) + '</h2><div class="evo">' + DS.gfr(DS.gradeOfCh(s, ch), charSpr(ch, 5), { lord: ch.id === s.hero, cls: 'x' }) + '</div>' +
    '<p class="rn">' + esc(DS.charName(ch)) + (LA.heir ? '. ' + esc(LA.heir) + '의 길을 이었다' : '. 두 가주를 받아들여 하나가 되었다') + '</p><p class="say">' + esc(A.fl) + '</p>' +
    '<div class="stats grow">' + cells + '</div><p class="dim">10단 Lv10과 견준 능력</p>' +
    '<ul class="loot"><li class="hl"><b>' + esc(A.sn) + '</b> 습득. ' + esc(DS.SKILLS[A.sk].desc) + '</li><li class="hl"><b>' + esc(A.un) + '</b> (필살기). ' + esc(DS.SKILLS[A.ul].desc) + '</li>' + (sig.length ? '<li><b>' + esc((LA.heir ? sig.slice(0, 1) : sig).join(', ')) + '</b> 습득. ' + (LA.heir ? '제 필살기를' : '세 사람의 필살기를') + ' 이제 기술로 쓴다</li>' : '') + (kitNames(LA.kit).length ? '<li class="hl ahkit"><b>' + esc(LA.kitOf) + '의 기술 ' + kitNames(LA.kit).length + '개</b>를 이어받았다. ' + esc(kitLine(kitNames(LA.kit))) + '</li>' : '') + '</ul>' +
    '<p class="nextl"><i>앞으로</i>11단은 언제나 혼자 출전한다. 레벨 하나에 10단 전체만큼 경험치가 든다. 11단 Lv10까지</p>' +
    '<button class="btn gold wide stick" data-close>확인</button></div>', 'modal center');
  o.onclose = function () { if (cb) cb(); };
};
// ───────── 2.29.0 합체 판: 성당에서는 한 번에 한 단계만 본다 (합일 = 7단 Lv10 셋 → 8단 · 초월 = 10단 Lv10 셋 → 11단) ─────────
//   위: 세 칸 + 화살 + 결과(무엇이 되는지). 세 칸이 차면 칸이 곧 「남는 사람」 단추. 아래: 후보 카드 격자(누르면 들고, 다시 누르면 빠진다). 긴 풀이는 「?」 뒤에.
var MG = { mode: '', help: false };
function mgFace(s, c) { return DS.gfr(c.role === 'hero' ? DS.gradeOfCh(s, s.chars[s.hero]) : c.who.g, fuSpr(s, c), { cls: 's', lord: c.role === 'hero', who: c.role === 'hero' ? 'c' + s.hero : c.who.id != null ? 'm' + c.who.id : '' }); }
function mgChip(s, c, on, attr, sub, dup, path) {
  return '<button class="mgc' + (on ? ' on' : '') + (dup ? ' dup' : '') + '" data-' + attr + '="' + c.key + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (dup ? ' data-dup="1"' : '') + '><span class="mgcf">' + mgFace(s, c) + (c.ch ? '<i class="mgcc">' + crestH(c.ch, 16) + '</i>' : '') + '</span>' +
    '<b>' + esc(fuWho(s, c)) + '</b><small>' + esc(dup ? '같은 병과' : sub) + '</small>' +
    (path && path.old ? '<span class="third-path"><strong>'+esc(path.old)+'</strong><span>물려줄 기술</span></span>' :
      path ? '<span class="third-path" data-path="'+path.id+'"><strong>'+esc(path.t)+'</strong><span>'+esc(DS.thirdShape(DS.SKILLS[path.sk]))+'</span></span>' : '') +
    '<i class="mgck" aria-hidden="true">' + (on ? '✓' : '') + '</i></button>';
}
// 세 칸: L = [{ face, name, key, rep: 단추 속성, on, dis, fc } | null] · R = { spr, tag, name } | null (아직 모른다)
function mgStage(L, R, tagOn, full) {
  var h = '<div class="mgst' + (R ? ' ok' : '') + '">';
  for (var i = 0; i < 3; i++) {
    var x = L[i];
    if (!x) h += '<span class="mgs empty"><i class="mgsf" aria-hidden="true">+</i><b>빈 칸</b></span>';
    else if (full && x.rep) h += '<button class="mgs furbb' + (x.on ? ' on' : '') + '" ' + x.rep + (x.dis ? ' disabled aria-disabled="true"' : '') + ' aria-pressed="' + (x.on ? 'true' : 'false') + '" style="--fc:' + x.fc + '"><i class="mgsf">' + x.face + '</i><b>' + esc(x.name) + '</b>' + (x.on ? '<i class="furk">' + esc(tagOn) + '</i>' : '') + '</button>';
    else h += '<span class="mgs" style="--fc:' + x.fc + '"><i class="mgsf">' + x.face + '</i><b>' + esc(x.name) + '</b><button class="mgx" data-mgdrop="' + x.key + '" aria-label="' + esc(x.name) + ' 빼기">×</button></span>';
  }
  h += '<i class="mgar" aria-hidden="true"></i><span class="mgr' + (R ? ' on' : '') + '">' + (R ? '<i class="mgrf">' + R.spr + '</i><b><small>' + esc(R.tag) + '</small>' + esc(R.name) + '</b>' : '<i class="mgrf q">?</i><b><small>결과</small>셋을 고른다</b>') + '</span></div>';
  return h;
}
function mgHead(title, badge, sub, extra, both) {
  return (both ? '<div class="mgtab" role="tablist"><button role="tab" class="' + (MG.mode === 'fuse' ? 'on' : '') + '" data-mgtab="fuse" aria-selected="' + (MG.mode === 'fuse') + '">합일 <small>8단</small></button><button role="tab" class="' + (MG.mode === 'asc' ? 'on' : '') + '" data-mgtab="asc" aria-selected="' + (MG.mode === 'asc') + '">초월 <small>11단</small></button></div>' : '') +
    '<div class="mghd"><h4 class="mgh4' + (title === '초월' ? ' asch' : '') + '">' + esc(title) + ' <i class="own' + (sub.ok ? ' ok' : '') + '">' + esc(sub.t) + '</i></h4><span class="mgbt">' + (extra || '') + '<button class="mgq' + (MG.help ? ' on' : '') + '" data-mghelp="1" aria-expanded="' + (MG.help ? 'true' : 'false') + '" aria-label="풀이">?</button></span></div>' +
    '<p class="mggist"><i>' + esc(badge) + '</i>' + esc(sub.gist) + '</p>';
}
function mgHelp(lines) { return MG.help ? '<div class="mghelp">' + lines.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' : ''; }
// 초월 (11단)
function ascPanel(s, st, both) {
  var P = DS.ascProg(s), cands = P.ready, done = P.done, seen = s.ascSeen ? Object.keys(s.ascSeen).length : 0, hp = DS.heroPs(s);
  st.pick = st.pick.filter(function (k) { return cands.some(function (c) { return c.key === k; }); });
  var pk = st.pick, full = pk.length === DS.ASC_N, picked = pk.map(function (k) { return cands.filter(function (c) { return c.key === k; })[0]; });
  var cls = picked.map(function (c) { return c.cls; }), uniq = cls.filter(function (c, i) { return cls.indexOf(c) === i; }).length === cls.length;
  var A0 = full && uniq ? DS.ASC[DS.ascKey(cls)] : null, rk = A0 ? ascRepNow(s, pk) : null, rw = rk ? DS.pByKey(s, rk) : null, lock = picked.some(function (c) { return c.who === hp; });
  var html = mgHead('초월', '11단', { t: '가주 ' + cands.length + '명', ok: P.ok, gist: '서로 다른 세 병과의 10단 Lv10 가주 셋이 하나가 된다' }, '<button class="btn small ascdexb" data-ascdex="1">도감 <b class="num">' + seen + ' / ' + DS.ASC_ORD.length + '</b></button>', both);
  html += mgHelp(['어떤 세 병과를 고르느냐에 따라 120가지 11단 가운데 하나가 된다.', '한 사람만 남고, 나머지 둘은 사라진다. 두 가문은 다음 세대까지 잠든다.', '세 사람의 필살기는 11단의 기술이 된다.', '11단은 레벨 하나에 10단 전체만큼 경험치가 든다. 11단 Lv10까지.', '맹주가 들면 맹주가 11단이 된다. 되돌릴 수 없다.']);
  if (done.length) html += '<div class="mgdone">' + done.map(function (d) { return '<span class="mgdn"><i>' + DS.ascSprOf(d.A.key, 1.2) + '</i><b>' + esc(ascWho(s, d.who)) + '</b><small>11단 ' + esc(d.A.t) + ' ' + lv(DS.pL(d.who)).replace(/^.*단 /, '') + '</small></span>'; }).join('') + '</div>';
  if (P.heir) html += ascHeirBox(s, P.heir);      // 8.9.56
  var awake = Object.keys(DS.RISE_OF || {}).filter(function (c) { return DS.CLASSES[c] && !DS.CLASSES[c].master && !(DS.fzShut && DS.fzShut(s, c)); }).length;      // 8.9.56: 잠든 가문을 빼고 이번 세대에 쓸 수 있는 병과
  if (awake < DS.ASC_N && !(P.heir && P.heir.ok)) html += '<p class="hint sm warn">가문 ' + P.shut + '곳이 잠들어 이번 세대에는 가주 셋이 모이지 않는다. 다음 세대의 장을 열면 깨어난다</p>';
  if (!cands.length) {
    var near = P.pool.filter(function (c) { return c.L < DS.ASC_MIN; }).sort(function (a, b) { return b.L - a.L; }).slice(0, 3);
    html += '<div class="mgneed"><p>10단 Lv10 가주가 셋 모이면 할 수 있다 <b class="num">0 / ' + DS.ASC_N + '</b></p>' + near.map(function (c) { return mgNear(s, c, DS.ASC_MIN, 90); }).join('') + '</div>';
    return html;
  }
  var L = picked.map(function (c) { var hs = c.ch || DS.whoHouse(s, c.who); return { face: mgFace(s, c), name: fuWho(s, c), key: c.key, rep: 'data-ascrep="' + c.key + '"', on: c.who === rw, dis: lock && c.who !== hp, fc: DS.FLAG[hs.cls] || '#c9a96a' }; });
  html += '<div class="furep2 ascrep mgbox">' + mgStage(L, A0 ? { spr: DS.ascSprOf(A0.key, 3), tag: '11단', name: A0.t } : null, '11단', !!A0);
  if (full && !A0) html += '<p class="hint sm warn">서로 다른 세 병과의 가주를 고른다</p>';
  if (A0) {
    var who = picked.map(function (c) { return c.who; }), gone = who.filter(function (w) { return w !== rw; });
    var ux = [rw].concat(gone).map(function (w) { var id = null; try { id = DS.ultFor(s, w); } catch (x) { id = null; } return DS.ascUltOk && DS.ascUltOk(id) ? DS.SKILLS[id].name : ''; }).filter(Boolean);
    html += '<p class="mgtip">' + (lock ? '맹주가 들어 맹주가 11단이 된다' : '칸을 누르면 남는 사람이 바뀐다') + '</p><ul class="fuout mgout">' +
      '<li class="up"><span><b>' + esc(ascWho(s, rw)) + '</b>' + esc(josa(ascWho(s, rw), '이가').slice(-1)) + ' 11단 <b>' + esc(A0.t) + '</b>' + esc(josa(A0.t, '이가').slice(-1)) + ' 된다. 공훈 +' + fmtN(DS.ASC_HX) + '</span></li>' +
      '<li class="dn"><span><b>' + esc(gone.map(function (w) { return ascWho(s, w); }).join(', ')) + '</b>. 둘은 사라지고, ' + esc(gone.map(function (w) { return unitLabel(DS.whoHouse(s, w)); }).join(', ')) + ' 가문은 다음 세대까지 잠든다</span></li>' +
      (ux.length ? '<li class="sk"><span class="ascux">세 사람의 필살기 <b>' + esc(ux.join(', ')) + '</b>' + esc(josa(ux[ux.length - 1], '은는').slice(-1)) + ' 11단의 기술이 된다</span></li>' : '') + '</ul>' + ascCard(A0, true, true);
  }
  var pair=cls.slice(0,2), compare=pair.length===2;
  html += '</div><div class="third-roster"><p class="fuhd mgph">'+(full?'다른 사람을 누르면 셋째만 교체':compare?'마지막 한 명과 11단 기술':'가주 고르기')+' <b class="num">'+pk.length+' / '+DS.ASC_N+'</b></p>';
  if (A0) html += '<div class="third-now">'+DS.ascSprOf(A0.key,2)+'<div><b>'+esc(A0.t)+' <em>11단 · '+esc(ascWho(s,rw))+'</em></b><span>'+esc(A0.sn)+' / '+esc(A0.un)+'</span></div></div>';
  html += '<div class="mggrid'+(compare?' third-grid':'')+'">'+cands.map(function(c) {
    var pos=pk.indexOf(c.key), on=pos>=0, dup=!on && pair.indexOf(c.cls)>=0;
    var path=compare && !dup && (pos===2 || !on) ? DS.thirdPath(pair,c.cls) : null;
    if (compare && pos>=0 && pos<2) {
      var id=DS.ultFor(s,c.who);
      if (DS.ascUltOk(id)) path={old:DS.SKILLS[id].name};
    }
    return mgChip(s,c,on,'ascpick',unitLabel(c.ch),dup,path);
  }).join('')+'</div></div>';
  return html;
}
function mgNear(s, c, min, floor) {
  var p = Math.max(0.04, Math.min(1, (c.L - floor) / (min - floor)));
  return '<div class="mgnr">' + (c.ch ? crestH(c.ch, 18) : '') + '<span class="tx"><b>' + esc(fuWho(s, c)) + '</b><small>' + lv(c.L) + ', ' + (min - c.L) + '레벨 남음</small></span><i class="mgbar"><u style="width:' + Math.round(p * 100) + '%"></u></i></div>';
}
// 합일 (8단)
function fusePanel(s, st, both) {
  var P = DS.fuseProg(s), cands = P.ready;
  if (st.pick == null) st.pick = cands.length === DS.FUSE_N ? cands.map(function (c) { return c.key; }) : [];
  st.pick = st.pick.filter(function (k) { return cands.some(function (c) { return c.key === k; }); });
  var pk = st.pick, full = pk.length === DS.FUSE_N, picked = pk.map(function (k) { return cands.filter(function (c) { return c.key === k; })[0]; });
  var html = mgHead('합일', '8단', { t: '가주 ' + cands.length + '명', ok: P.ok, gist: '서로 다른 세 가문의 7단 Lv10 가주 셋이 하나가 된다' }, '<span class="mgpill' + (s.crest ? ' ok' : '') + '">맹세의 깃대 ' + (s.crest ? '보유' : '없음') + '</span>', both);
  html += mgHelp(['대표 가문의 가주가 그 가문의 8단에 오르고, 나머지 두 가주는 대표에게 흡수된다.', '두 가문은 이번 세대가 끝날 때까지 잠든다. 흡수된 가주의 장비는 가방으로 간다.', '합일해도 대표의 수명은 늘지 않는다. 늙은 가주를 대표로 올리면 곧 떠난다.', '맹세의 깃대가 있어야 한다. 맹주가 들면 맹주 가문이 대표다. 되돌릴 수 없다.']);
  if (P.fused) html += '<p class="hint sm">합일한 사람 ' + P.fused + '명</p>';
  if (cands.length) {
    var who = picked.map(function (c) { return c.who; }), hs = who.map(function (w) { return DS.whoHouse(s, w); }), lock = full ? DS.fuseRepLock(s, who) : null, rid = full ? fuRepNow(s, pk) : null, dft = full ? DS.fuseRep(s, who) : null;
    var R = full ? hs.filter(function (h) { return h && h.id === rid; })[0] : null, x = R ? DS.CLASSES[DS.lineCls(R.cls, 8)] || {} : {};
    var L = picked.map(function (c, i) { var h = hs[i] || c.ch; return { face: mgFace(s, c), name: fuWho(s, c), key: c.key, rep: h ? 'data-furep="' + h.id + '"' : '', on: !!R && h === R, dis: !!lock && h !== lock, fc: DS.FLAG[h ? h.cls : c.cls] || '#c9a96a' }; });
    html += '<div class="furep2 mgbox">' + mgStage(L, R ? { spr: sprTag(DS.lookName(R.cls, 8), '', 3), tag: '8단', name: x.name || '' } : null, '대표', !!R);
    if (R) {
      var gone = hs.filter(function (h) { return h && h !== R; });
      html += '<p class="mgtip">' + (lock ? '맹주가 들어 맹주 가문이 대표다' : '칸을 누르면 대표가 바뀐다. 처음은 공훈이 가장 큰 곳' + (dft ? ' (' + esc(unitLabel(dft)) + ')' : '')) + '</p><ul class="fuout mgout">' +
        '<li class="up">' + crestH(R, 16) + '<span><b>' + esc(unitLabel(R)) + '</b> 가주가 8단 <b>' + esc(x.name || '') + '</b>에 오른다. 공훈 +' + fmtN(DS.FUSE_HX || 0) + '. 수명은 그대로다</span></li>' +
        '<li class="dn"><span><b>' + esc(gone.map(function (c) { return unitLabel(c); }).join(', ')) + '</b> 가주는 흡수된다. 두 가문은 다음 세대까지 잠든다</span></li></ul>';
    }
    html += '</div><p class="fuhd mgph">가주 고르기 <b class="num">' + pk.length + ' / ' + DS.FUSE_N + '</b></p><div class="mggrid">' +
      cands.map(function (c) { return mgChip(s, c, pk.indexOf(c.key) >= 0, 'fupick', [c.ch ? unitLabel(c.ch) : '', fuAge(s, c).replace(/살.*$/, '살')].filter(Boolean).join(' · ')); }).join('') + '</div>';
  }
  if (cands.length < DS.FUSE_N) {
    var near = P.low.slice(0, DS.FUSE_N - cands.length + 1);
    html += '<div class="mgneed"><p>' + (P.can ? '7단 Lv10 가주가 셋 모이면 할 수 있다 <b class="num">' + P.n + ' / ' + P.of + '</b>' : '합일할 가주가 셋 남지 않았다') + '</p>' + near.map(function (c) { return mgNear(s, c, DS.FUSE_MIN, 60); }).join('') + '</div>';
  }
  return html;
}
// 성당의 합체 칸: 지금 볼 단계 하나만 (둘 다 할 수 있을 때만 위에 갈래 단추)
function mgPanel(s, fst, ast) {
  var FP = DS.fuseProg(s), AP = DS.ascProg(s);
  var fuRel = !!(FP.ready.length || FP.fused || DS.charList(s).some(function (c) { return DS.tierOfL(c.L) >= 7; }));
  var asRel = !!(AP.heir || AP.ready.length || AP.done.length || DS.persons(s).some(function (p) { return DS.pL(p.who) > 90; }));
  if (!fuRel && !asRel) return '<div class="row f26lock"><span class="lk" aria-hidden="true">' + (U.svg ? U.svg('lock', 18) : '') + '</span><div class="tx"><b>합일</b><small>7단 Lv10 가주 셋이 모이면 열린다 (' + FP.ready.length + '/' + DS.FUSE_N + ')</small></div></div>';
  var fuLive = fuRel && FP.pool.length > 0, both = fuLive && asRel;
  if (!both) MG.mode = asRel && !fuLive ? 'asc' : asRel && !fuRel ? 'asc' : fuRel && !asRel ? 'fuse' : asRel ? 'asc' : 'fuse';
  else if (MG.mode !== 'asc' && MG.mode !== 'fuse') MG.mode = AP.ok || AP.heir && AP.heir.ok ? 'asc' : FP.ready.length ? 'fuse' : AP.ready.length ? 'asc' : 'fuse';
  var zz = DS.fzShutList ? DS.fzShutList(s) : [];
  return '<section class="mg mg-' + MG.mode + '">' + (MG.mode === 'asc' ? ascPanel(s, ast, both) : fusePanel(s, fst, both)) +
    (zz.length ? '<p class="hint sm fzz">잠든 가문: ' + zz.map(function (k) { return esc(unitLabel(null, k)); }).join(', ') + '. 다음 세대에 다시 열 수 있다</p>' : '') + '</section>';
}
DS.mgMode = function () { return MG.mode; };
function church() {
  MG.mode = ''; MG.help = false;      // 열 때마다: 지금 할 수 있는 단계부터, 풀이는 접어서
  var fst = { pick: null }, ast = { pick: [] };      // fst: 합일에서 고른 사람들 · ast: 초월에서 고른 사람들 (창이 열려 있는 동안)
  var o = sheet('성당', function () {
    var s = G.save, html = '';      // 3.3.0: 「부활」 줄은 없앴다 (지휘관은 쓰러지면 돌아오지 않는다 — 관과 다시 부름은 아래 「관」)
    var hurt = partyHp(), fee = 20 * DS.heroTier(s);
    html += '<div class="row"><span class="ico i-herb"></span><div class="tx"><b>치료 <i class="own">부대 체력 ' + Math.round(hurt * 100) + '%</i></b><small>부대 모두의 체력과 마나를 채운다. 쉬면 아주 천천히 차지만 여기가 빠르다.</small></div>' +
      (hurt < 0.995 ? '<button class="btn small gold" data-act="heal">' + coin(fee) + '</button>' : '<span class="why">치료 불필요</span>') + '</div>';
    // r38: 「맹주의 필살기」 바꾸기 줄은 없앴다 — 필살기는 고르는 것이 아니라 타고난다 (사람 창의 「타고난 필살기」)
    html += mgPanel(s, fst, ast);      // 2.29.0: 합체 판 (합일 · 초월 가운데 지금 단계 하나)
    return html;
  });
  o.foot = function () {      // 으뜸 단추는 지금 보는 단계의 것 하나
    var s = G.save, pick = fst.pick;
    if (MG.mode === 'asc' && !ast.pick.length) { var HR = DS.ascHeir(s); if (HR && HR.ok) return '<button class="btn gold" data-ascheir="1">혼자 초월</button>'; }      // 8.9.56
    if (MG.mode === 'asc') { var aok = ast.pick.length === DS.ASC_N && DS.ascOk3(s, ast.pick, { rep: ascRepNow(s, ast.pick) }).ok; return DS.ascCands(s).length ? '<button class="btn gold' + (aok ? '' : ' poor') + '" data-ascgo="1">초월</button>' : ''; }
    var ok = pick && DS.fuseOk(s, pick, { rep: fuRepNow(s, pick) }).ok; return MG.mode === 'fuse' && pick && DS.fuseCands(s).length ? '<button class="btn gold' + (ok ? '' : ' poor') + '" data-fugo="1">합일</button>' : '';
  };
  o.draw();
  o.addEventListener('click', function (e) {
    var s = G.save;
    if (e.target.closest('[data-act="heal"]')) {
      if (!spend(20 * DS.heroTier(s))) return;
      DS.charList(s).forEach(function (c) { if (!c.down) { c.hp = 1; c.mp = 1; } }); s.mercs.forEach(function (m) { m.hp = 1; });
      G.sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) { u.hp = u.mhp; u.mp = u.mmp; } });
      A('heal'); U.persist(); o.draw(); return;
    }
    var pick = fst.pick || (fst.pick = []);
    var mt = e.target.closest('[data-mgtab]'); if (mt) { if (MG.mode !== mt.dataset.mgtab) { MG.mode = mt.dataset.mgtab; A('tap'); o.draw(); } return; }
    if (e.target.closest('[data-mghelp]')) { MG.help = !MG.help; A('tap'); o.draw(); return; }
    var md = e.target.closest('[data-mgdrop]'); if (md) { [ast.pick, pick].forEach(function (a) { var i = a.indexOf(md.dataset.mgdrop); if (i >= 0) a.splice(i, 1); }); A('tap'); o.draw(); return; }
    if (e.target.closest('[data-ascdex]')) { A('tap'); ascDex(); return; }
    var ap = e.target.closest('[data-ascpick]');
    if (ap) { var aid = ap.dataset.ascpick, ai = ast.pick.indexOf(aid); if (ai < 0 && ap.dataset.dup) { A('cancel'); toast('서로 다른 병과의 가주를 고른다'); return; } if (ai >= 0) ast.pick.splice(ai, 1); else if (ast.pick.length < DS.ASC_N) ast.pick.push(aid);
      else {
        var next=ast.pick.slice(0,2).concat([aid]);
        if (!DS.ascOk3(s,next,{rep:ascRepNow(s,next)}).ok) return;
        // 바꾸지 않은 두 칸에 직접 고른 대표가 있으면 그 사람도 지킨다. 맹주 고정 규칙이 먼저다.
        var keep=ascRepNow(s,ast.pick);
        if (next.indexOf(keep)>=0 && next.indexOf('h')<0 && ASCREP.key===ast.pick.slice().sort().join()) {
          ASCREP.key=next.slice().sort().join(); ASCREP.rep=keep;
        }
        ast.pick=next;
      }
      A('tap'); o.draw();
      var pane=$('.sb',o), anchor=ast.pick.length>=2 ? $('.third-roster',o) : null;
      if (anchor) pane.scrollTop+=anchor.getBoundingClientRect().top-pane.getBoundingClientRect().top-8;
      return;
    }
    var ar = e.target.closest('[data-ascrep]');
    if (ar) { if (ar.disabled) { A('cancel'); toast('맹주가 들면 맹주가 11단이 된다'); return; } ASCREP.rep = ar.dataset.ascrep; ASCREP.key = ast.pick.slice().sort().join(); A('tap'); o.draw(); return; }
    if (e.target.closest('[data-ascheir]')) {
      if (busy()) { no('전투 중', '싸우는 중에는 할 수 없다'); return; }
      ascHeirAsk(s, function () { o.close(); }); return;
    }
    if (e.target.closest('[data-ascgo]')) {
      if (busy()) { no('전투 중', '싸우는 중에는 할 수 없다'); return; }
      if (ast.pick.length < DS.ASC_N) { A('cancel'); toast('가주 셋을 고른다 (' + ast.pick.length + ' / ' + DS.ASC_N + ')'); return; }
      var ark = ascRepNow(s, ast.pick), achk = DS.ascOk3(s, ast.pick, { rep: ark }); if (!achk.ok) { A('cancel'); toast(achk.why); return; }
      ascAsk(s, ast.pick.slice(), ark, function () { o.close(); }); return;
    }
    var pk = e.target.closest('[data-fupick]');
    if (pk) {
      var id = pk.dataset.fupick, i = pick.indexOf(id);
      if (i >= 0) pick.splice(i, 1); else if (pick.length < DS.FUSE_N) pick.push(id); else { A('cancel'); toast('가주는 ' + DS.FUSE_N + '명까지 고른다'); return; }
      A('tap'); o.draw(); return;
    }
    var rb = e.target.closest('[data-furep]');
    if (rb) { if (rb.disabled) { A('cancel'); toast('맹주가 들면 맹주 가문이 대표다'); return; } FUREP.id = +rb.dataset.furep; FUREP.key = pick.slice().sort().join(); A('tap'); o.draw(); return; }
    if (!e.target.closest('[data-fugo]')) return;
    if (busy()) { no('전투 중', '싸우는 중에는 할 수 없다'); return; }
    var rep = fuRepNow(s, pick), chk = DS.fuseOk(s, pick, { rep: rep }); if (!chk.ok) { A('cancel'); toast(chk.why); return; }
    fuAsk(s, pick.slice(), rep, function () { o.close(); });
  });
}
// ── 2.1.0 「마을 일」: 대장간 · 영웅관 · 상점(보호 부적) · 성당(치료 · 관 · 합일) · 혼인/이별 · 관 — 시나리오와 전투 밖이면 어디서나 ──
DS.townBusy = function () { return !!(G.scn || G.ending || (G.sim && G.sim.combat)); };
DS.townWorkWhy = function () { return G.scn ? '시나리오 중에는 마을 일을 볼 수 없다' : '싸우는 중에는 마을 일을 볼 수 없다'; };
DS.openTownWork = function (parent) {
  if (DS.townBusy()) { A('cancel'); toast(DS.townWorkWhy(), 2600); return null; }
  var o = sheet('마을 일', function () {
    var s = G.save, z = shopZ();
    // 2.30.0: 긴 줄 목록 대신 두 줄 타일. 지금 할 일이 있는 곳에는 알림 딱지
    var row = function (k, ic, nm, sub, bd) { return '<button class="row twrow' + (bd ? ' hot' : '') + '" data-tw="' + k + '">' + (U.svg ? '<i class="twic" aria-hidden="true">' + U.svg(ic, 22) + '</i>' : '') + '<span class="tx"><b>' + esc(nm) + '</b><small>' + esc(sub) + '</small></span>' + (bd ? '<em class="twbd">' + esc(bd) + '</em>' : '') + '<i class="twgo" aria-hidden="true">›</i></button>'; };
    // 아래 줄과 같은 알림을 보여 줘서, 창을 열어도 필요한 가게를 놓치지 않게 한다.
    var bd = DS.townBadges(s);
    var html = (z.id === 'haemil' ? DS.cityHeader() : '<h4 class="twh">' + esc((z.def.name || '마을') + ' 가게') + '</h4>') + '<div class="twgrid">';
    html += row('forge', 'tw_anvil', DS.SHOP_NAME.forge, '대장간 · 강화');
    html += row('merc', 'shop_merc', '영웅관', '영웅 모집', bd.merc);
    html += row('item', 'shop_item', DS.SHOP_NAME.item, '잡화점 · 약초', bd.item);
    html += row('church', 'church', '성당', '치료, 합일, 초월', bd.church);
    if (DS.openBlades) html += row('blades', 'tw_grave', DS.SHOP_NAME.blades, '칼 뽑기', DS.bladesLeft && DS.bladesLeft(s) === 1 ? '다음은 전설' : '');      // blades.js
    if (DS.skillHall) html += row('skills', 'sk_attack', '기술 구경', '연습 결투');
    html += '</div><h4 class="twh">가문과 기록 · 도전</h4><div class="twgrid">';
    if (lgOn && lgOn()) html += row('wed', 'tw_rings', '혼인과 이별', '맹주의 혼인');
    if (DS.ltTownRows) html += DS.ltTownRows(row, s);      // 2.16.0 lt: 주간 도전 · 가문 박물관 (weekly.js · museum.js)
    html += '</div>';
    return html;
  }, 'twork');
  DS.menuFindButton(o);
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tw]'); if (!b) return;
    DS.townVisit(b.dataset.tw, o);
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
  return o;
};
// 메뉴 찾기에서도 마을 일과 같은 문을 쓴다. 전투 중에는 들어갈 수 없다.
DS.townVisit = function (k, o) {
  if (DS.townBusy()) { A('cancel'); toast(DS.townWorkWhy(), 2600); return; }
  A('tap');
  if (k === 'skills') { DS.skillHall(); return; }
  if (k === 'wed') { wedSheet(o); return; }
  if (DS.ltTownClick && DS.ltTownClick(k, o)) return;
  DS.openShop(k, { tw: 1 });
};
DS.openShop = function (kind, opt) {
  if (kind === 'house') { var hs = LORE().npc ? LORE().npc(G.zone.id, 'house', G.save) : ''; story([hs || '밤마다 북쪽 하늘이 어스름해요. 조심해서 다니세요.'], null, '집주인'); return; }
  if (kind === 'forge' || kind === 'weapon' || kind === 'armor') return forge(null, kind === 'armor' ? 'a' : 'w');      // r37: 무기점·방어구점은 없어졌다 — 옛 이름으로 불러도 대장간
  if (kind === 'merc') return mercShop();
  if (kind === 'item') return itemShop(!!(opt && opt.tw));
  if (kind === 'church') return church();
  if (kind === 'blades') return DS.openBlades ? DS.openBlades() : null;      // 근린공원 (blades.js)
  if (kind === 'arena') return DS.arenaOpen ? DS.arenaOpen() : null;
  if (kind === 'hall') return DS.hallOpen ? DS.hallOpen() : null;      // 5.3.0 전설의 전당 (hall.js)
  if (kind === 'shrine') return DS.sanctumOpen ? DS.sanctumOpen() : null;      // 전설의 성소 (sanctum.js)
  if (kind === 'town') return DS.openTownWork();
};


// 싸우는 부대의 남은 체력 (가주 + 가문원 평균)
function partyHp() {
  DS.syncVitals();
  var s = G.save, sum = 0, n = 0;
  s.party.forEach(function (id) { var c = s.chars[id]; if (!c || c.down) return; sum += c.hp == null ? 1 : c.hp; n++; DS.mercsOf(s, id).forEach(function (m) { sum += m.hp == null ? 1 : m.hp; n++; }); });
  return n ? sum / n : 1;
}
// ───────── 2.2.8 출전 셋 · 2.6.0 고르기 창 없이 ─────────
// 2.6.0: 「바꾸기 → 고르기 창 → 확인」을 없앴다. 모두가 한 줄에 보이고, 누르면 그 자리에서 출전 ↔ 쉼 (2.6.3: 저절로 바꾸지 않는다 — 나간 가주를 누르면 쉬고 그 자리는 빈다, 쉬는 가주는 빈 자리가 있을 때 나간다. DS.sortieToggle).
//   where 'gate' (입구 창 · 갱도 창): 맹주 + 모든 가주의 얼굴 줄 (등급 테 · 이름 · 단 · 출전/쉼). where 'party' (부대 탭): 한 줄 요약만 — 고르는 단추는 아래 가주 카드에 있다 (같은 얼굴을 두 번 그리지 않는다).
function sortieMsg(r) { if (r.solo) return r.in + ' 혼자 출전. 11단이 싸우는 동안 맹주도 쉰다'; var t = r.in && r.out ? r.in + ' 출전, ' + r.out + ' 쉼' : r.in ? r.in + ' 출전' : r.out + ' 쉼'; return r.N != null && !(r.in && r.out) ? t + ' (가주 ' + r.n + ' / ' + r.N + ')' : t; }
function sortieTap(id) {      // 출전 ↔ 쉼 한 번. 돌려주는 것: 바뀌었으면 true
  if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return false; }
  var s = G.save, rt = DS.sortieToggle(s, +id); if (!rt.ok) { A('cancel'); toast(rt.why); return false; }
  A('ok'); toast(sortieMsg(rt), 2200); DS.rebuildParty(); DS.updateQuest(); U.persist(); return true;
}
function sortieBar(s, where) {
  DS.partySync(s);
  var solo = DS.ascSolo(s), N = solo ? 1 : DS.PARTY_MAX || 3, n = s.party.filter(function (id) { return s.chars[id]; }).length, kin = DS.mercsOf ? DS.mercsOf(s, s.hero).length : 0, cands = DS.sortieRank(s), rest = cands.length - Math.max(0, n - 1);
  var head = '<div class="soh"><b>출전 <i class="num">' + n + ' / ' + N + '</i></b><small>' + (solo ? (solo === +s.hero ? '11단은 혼자 나가요' : '11단은 혼자 나가요. 맹주를 누르면 바뀌어요') : n < N && rest > 0 ? '<em class="sogap">자리 ' + (N - n) + '개가 비었다</em>, ' + (where === 'party' ? '「쉼」을 누르면 나가요' : '쉬는 얼굴을 눌러 채운다') : where === 'party' ? (cands.length > N - 1 ? '「쉼」을 누르면 누구와 바꿀지 골라요' : cands.length ? '모두 출전 중' : '영웅관에서 동료를 모집하세요') : (rest > 0 ? '나간 얼굴을 누르면 쉰다. 빈 자리에 다른 얼굴을 넣는다' : '')) + (kin ? (where === 'party' || rest > 0 ? ', ' : '') + '가문원 ' + kin + '명도 함께' : '') + '</small></div>';
  var tri = DS.trioChipHtml ? DS.trioChipHtml(s) : '';      // 삼합 (trio.js): 출전 셋의 짝 · 단계 — 누르면 자세히
  if (where === 'party') return '<div class="sobar party">' + head + tri + '</div>';
  var h = s.chars[s.hero], faces = '', one = function (ch, hero) {
    var b = hero ? ch.ps : DS.bearer(s, ch), on = s.party.indexOf(ch.id) >= 0 || (hero && !solo), nm = hero ? DS.charName(ch) : b ? (b.ttl || b.n || '') : '', L = b ? DS.pL(b) : ch.L;
    return '<button class="sof' + (hero ? ' lord' : '') + (on ? ' in' : ' rest') + '"' + (hero ? (solo && !on ? ' data-sotg="' + ch.id + '"' : ' data-solord="1"') : ' data-sotg="' + ch.id + '"') + ' aria-pressed="' + on + '" aria-label="' + esc(DS.CLASSES[ch.cls].name + ' ' + nm + ', ' + (on ? '출전' : '쉼')) + '">' + gfC(ch, 2) + '<small class="so-cls">' + esc(DS.CLASSES[ch.cls].name) + '</small><b>' + esc(nm) + '</b><small class="num">' + DS.tierOfL(L) + '단 ' + DS.lvOfL(L) + '</small><i class="sot">' + (on ? '출전' : '쉼') + '</i></button>';
  };
  if (h && h.ps && !h.vac && !h.down) faces += one(h, true);
  cands.forEach(function (ch) { faces += one(ch, false); });
  if (rest <= 0 && !solo) for (var i = n; i < N; i++) faces += '<button class="sof none" data-sohall="1" aria-label="빈 자리, 누르면 영웅관"><span class="gfr g0 m" aria-hidden="true">+</span><b>빈 자리</b><small>영웅관</small></button>';      // 2.6.3: 쉬는 가주가 있으면 빈 칸을 따로 그리지 않는다 (쉬는 얼굴을 누르면 찬다)
  return '<div class="sobar ' + where + '">' + head + '<div class="sol">' + faces + '</div>' + tri + '</div>';
}
function hallFromSlot() {      // 출전 줄의 빈 자리 → 영웅관 (영웅관 단추와 같은 문지기)
  if (DS.townBusy && DS.townBusy()) { A('cancel'); toast(DS.townWorkWhy(), 2600); return null; }
  A('tap'); return mercShop();
}
DS.sortiePick = function () { return DS.openMenu('party'); };      // 옛 이름: 고르기 창은 없어졌다 — 부대 탭의 가주 카드에서 고른다
// ───────── 시나리오 입구 ─────────
// 2.6.1: 입구 창의 「보스 전리품」 — 그 보스만 떨어뜨리는 전설. 찾은 적이 있으면 그림과 이름, 아니면 ???
function gateLoot(s) {
  var sv = G.save, uq = !s.pit && DS.bossUniq ? DS.bossUniq(s) : []; if (!uq.length || !DS.legFound) return '';
  return '<dt>보스 전리품</dt><dd class="gloot">' + uq.map(function (id) {
    var fd = DS.legFound(sv, id), g = DS.gear(id);
    return fd && g ? '<span class="gl on">' + (DS.iconHtml ? DS.iconHtml('gear', id, { size: 24 }) : '') + '<b>' + esc(g.short || g.name) + '</b>' + (fd === 2 ? '' : '<small>받은 적 있음</small>') + '</span>'
      : '<span class="gl"><i class="glq" aria-hidden="true">?</i><b>???</b><small>아직 못 찾았다</small></span>';
  }).join('') + '</dd>';
}
// 2.6.1: 전설 도감 — 가방 탭의 「전설 도감」 단추가 연다. 찾은 것은 그림과 나온 곳, 못 찾은 것은 그림자와 나오는 곳
function dexWhere(x) {
  if (x.kind === 'raid') return '고대신 김썬규 토벌';
  var zn = x.zone && DS.ZONES[x.zone] ? DS.ZONES[x.zone].name : '', sc = x.scn ? DS.scn(x.scn) : null;
  if (x.kind === 'pit') return x.found ? '바닥 없는 갱도' : '바닥 없는 갱도 깊은 곳';
  if (x.kind === 'zone') return x.found ? zn + '의 적' : zn + '의 적이 드물게';
  if (x.kind === 'scn') return x.found ? x.scn + '번 ' + (sc ? sc.name : '') + '의 보상' : zn + '의 시나리오 보상';
  if (x.kind === 'field') return x.found ? zn + '의 들판 보스 ' + (x.boss || '') : zn + '의 들판 보스';      // 2.14.0
  return x.found ? x.scn + '번 ' + (x.boss || (sc ? sc.name : '')) : zn + '의 보스';
}
DS.openDex = function () {
  var rows, detail;
  var o = U.sheet('전설 도감', function () {      // 2.26.0: U.sheet 로 (도감소가 이 창의 속을 제 창 안에 그린다)
    var s = G.save, dex = rows = DS.legDex(s), n = dex.filter(function (x) { return x.found; }).length;
    var html = '<p class="dexhd"><b class="num">' + n + '</b> / ' + dex.length + ' <small>그림자는 아직 못 찾은 전설이다. 누르면 나오는 곳이 보인다.</small></p>';
    detail = function (sel) {
      return '<div class="dexsel' + (sel.found ? ' on' : ' no') + '" role="status">' + '<b>' + esc(sel.found ? sel.name : '???') + '</b><small>' + esc(dexWhere(sel)) + (sel.found === 1 ? ' · 지금은 없다' : '') + '</small><p>' + esc(sel.found ? sel.lore : '아직 찾지 못했다.') + '</p></div>';
    };
    html += '<div class="dexg">';
    dex.forEach(function (x) {
      html += '<button class="dexc' + (x.found ? ' on' : ' no') + (x.found === 1 ? ' had' : '') + '" data-dex="' + esc(x.id) + '" aria-label="' + esc(x.found ? x.name : '아직 못 찾은 전설, ' + dexWhere(x)) + '"><span class="dexi">' + (DS.iconHtml ? DS.iconHtml('gear', x.id, { size: 36 }) : '') + '</span><b>' + esc(x.found ? x.name : '???') + '</b><small>' + esc(dexWhere(x)) + '</small></button>';
    });
    return html + '</div>';
  }, 'sub dex');
  DS.dexBrowse(o, 'leg', rows, detail);
  return o;
};
function rewardText(s) {
  var r = s.reward || {}, out = [], sv = G.save;
  if (s.pit) return fmtN(DS.clearGold(sv,s)) + '골드' + (s.pit > (+sv.pitBest || 0) ? ' + 첫 돌파 보너스' : ' (다시 도전)');
  if (sv.cleared[s.id]) return fmtN(DS.clearGold(sv,s)) + (s.gen && !sv.eg.c[s.id] ? '골드 (이번 대 첫 도전)' : '골드 (다시 도전)');
  out.push(fmtN(DS.scnGold(s)) + '골드');
  if (r.gear && DS.gear(r.gear)) out.push('전설 「' + DS.gear(r.gear).short + '」');      // 2.1.0: 정해진 보상 전설 장비
  if (r.crest && !sv.crest) out.push('맹세의 깃대');      // 2.3.2: 이미 가진 깃대는 보상으로 적지 않는다
  if (r.items) for (var k in r.items) out.push(DS.ITEMS[k].name + ' ×' + r.items[k]);
  var tk = DS.scnTickets ? DS.scnTickets(s) : s.id % (DS.TICKET_EVERY || 10) === 0 ? 1 : 0; if (tk) out.push('영웅 모집권 ×' + tk);      // r35 · 2.2.0: 열 번째마다 · 2.2.4: 가문이 오던 시나리오는 한 장 더
  return out.join(', ');
}
// 들어가기 직전의 모습을 적어 둔다 — 결과 창이 "전 → 후"를 보여 주려고
var snap = null;
function takeSnap(s) {
  var sv = G.save; snap = { key: s.pit ? 'p' + s.pit : 's' + s.id, L: {}, mx: {}, mt: {} };
  DS.charList(sv).forEach(function (c) { snap.L[c.id] = c.L; });
  snap.pw = DS.partyPower ? DS.partyPower(sv) : 0; snap.cp = {}; sv.party.forEach(function (id) { snap.cp[id] = DS.cardPower(sv, sv.chars[id]); });      // r15: 결과 창의 「이번 판 전투력 변화」
  sv.mercs.forEach(function (m) { snap.mx[m.id] = DS.pL(m); snap.mt[m.id] = DS.mercTitle ? DS.mercTitle(m) || '' : ''; });      // 판 전의 별명 (결과 창이 새로 붙은 별명을 알린다)
  snap.P = {}; DS.persons(sv).forEach(function (p) { var k = DS.pKey(sv, p.who); if (k) snap.P[k] = { L: DS.pL(p.who), e: +p.who.exp || 0 }; });      // 2.2.2: 사람마다 레벨·경험치 — 결과 창의 경험치 막대가 정확히 그 자리에서 차오른다
}
// 2.3.0: 큰 몸 보스는 입구 창에 몸 크기와 격노를 한 줄로 (2단계 보스는 둘째 몸)
function bigLine(B) {
  var P2 = B && B.phase2 && DS.BOSSES[B.phase2], Z = B && (B.sz || (P2 && P2.sz)), E = B && (B.enr || (P2 && P2.enr));
  if (!Z || (Z[0] < 2 && Z[1] < 2)) return '';
  return '<p class="bigl"><i>큰 몸 ' + Z[0] + '×' + Z[1] + '</i>' + (E ? '<i>체력 ' + Math.round(E.th * 100) + '% 아래 격노</i>' : '') + (P2 ? '<i>두 번째 몸</i>' : '') + '</p>';
}
DS.openGate = function (s, lock) {
  var sv = G.save, B = s.boss ? DS.BOSSES[s.boss] : null, pl = DS.partyL(sv), rec = DS.recLOf ? DS.recLOf(s) : s.L, low = DS.recLow ? !!DS.recLow(sv, s) : pl < rec - 2, rtg = DS.recTag ? DS.recTag(sv, s) : { tag: '', cls: '', tc: '' };      // 2.2.3: 잰 값으로 — 반반 아래 「위험」 · 권장 아래 「권장 미달」 · 넉넉하면 「여유」
  var foes = s.mobs.map(function (m) { return sprTag(DS.foeLook(m, s).s, '', 2); }).join('') + (DS.stemWho(s, sv) ? '<small class="foewho">' + esc(DS.stemWho(s, sv)) + '</small>' : ''),
    goal = DS.stemGo(s, sv);      // 무엇을 하려는 싸움이고 누가 왜 막나 (stem.js)
  var lb = B && LORE().boss && LORE().boss[s.boss], title = B ? (lb && lb.title ? lt(lb.title) : B.title) : '';
  var empt = DS.bnEmpty ? DS.bnEmpty(sv).length : 0, hp = partyHp();      // 2.2.0: 빈 가문 (가주도 막사의 같은 병과도 없다)
  // r12 screen: 흐름 창 — 닫기 | 입장(금) 아래 한 줄. 경고는 한 줄씩, 권유는 그 자리의 단추로
  var home = !lock && DS.homeKits(sv,s);
  var gateBody = function () {      // 2.6.0: 출전을 그 자리에서 바꾸면 몸판만 다시 그린다 (우리 부대 평균 · 꼬리표가 따라온다)
    pl = DS.partyL(sv); low = DS.recLow ? !!DS.recLow(sv, s) : pl < rec - 2; rtg = DS.recTag ? DS.recTag(sv, s) : { tag: '', cls: '', tc: '' }; hp = partyHp();
    var pb = DS.journeyTime(sv, s);
    var trail = !lock && !s.gen && !s.pit && DS.storyTrail(sv, s.id);
    var tale = trail && DS.taleDue(sv, s.id);      // 앞 화를 옛 이야기로 깬 사람에게 한 번: 여기까지의 이야기 (storytrail.js DS.TALE)
    var clue = tale ? '<div class="trail-before tale"><b>여기까지의 이야기</b> ' + esc(DS.taleText(sv, s.id)) + '</div>' : trail && trail.before && !sv.cleared[s.id] ? '<div class="trail-before"><b>' + esc(trail.label) + '</b> ' + esc(trail.before) + '</div>' : '';
    if (!lock && !s.gen && !s.pit && (s.id===4 || s.id===8))
      clue += '<div class="dj-way"><b>건너기</b> 전투에서 ↑를 누르세요. 금빛은 다리, 물빛은 여울.</div>';
    if (s.gen >= 2 && !s.pit && s.id === DS.EG.last) {
      var left = DS.SCENARIOS.length - DS.egDone(sv) - (sv.eg.c[s.id] ? 0 : 1);
      clue += '<div class="trail-before"><b>이번 장의 끝</b> ' +
        (s.r2 && left ? '여기서 이기면 장이 끝나요. 완주 공훈과 기념패를 원하면 앞의 ' + left + '판을 먼저 깨세요.' :
         '여기서 이기면 앞선 판이 남아 있어도 다음 세대로 갈 수 있어요.') + '</div>';
    }
    return '<div class="gate-head gbland ' + DS.gateShade(s) + '">' + (B ? sprTag(B.sprite, B.pal, 3) : '<span class="noboss">방어전</span>') + '<div><h2>' + esc(s.name) + '</h2><p>' + (B ? '<b class="boss">' + esc(B.name) + '</b>' + (title ? ', ' + esc(title) : '') : '세 차례 습격을 모두 막아라') + '</p>' + (DS.finScn && DS.finScn(s) ? '' : bigLine(B)) + '</div>' + clue + '</div>' +
    DS.homeHtml(sv,home) +
    '<dl class="facts">' + (goal ? '<dt>목표</dt><dd class="gogo">' + esc(goal) + '</dd>' : '') + '<dt>권장</dt><dd>' + lv(rec) + '' + (rec !== s.L ? ' <small class="dim">적 ' + lv(s.L) + '</small>' : '') + '</dd><dt>우리 부대</dt><dd class="' + rtg.cls + '">' + (DS.partySpecs ? DS.partySpecs(sv).length + '명, ' : '') + '평균 ' + lv(pl) + (rtg.tag ? ' <i class="tagw ' + rtg.tc + '">' + rtg.tag + '</i>' : '') + '</dd>' +
    '<dt>적</dt><dd class="foes">' + foes + '</dd>' + DS.gateBrief(B, s) + '<dt>보상</dt><dd>' + esc(rewardText(s)) + '</dd>' + gateLoot(s) + (pb ? '<dt>' + (s.gen ? '이번 대 최고' : '내 최고') + '</dt><dd class="pace-value">' + esc(pb) + '</dd>' : '') + (DS.starsGate ? DS.starsGate(sv, s) : '') + (DS.winsGate ? DS.winsGate(sv, s) : '') + '</dl>' +
    sortieBar(sv, 'gate') +      // 2.2.8: 출전 셋 · 바꾸기
    DS.duetGate(sv, s) +
    (DS.tacGate ? DS.tacGate(sv, s) : '') +      // 3.3.0 작전 카드 (tactic.js): 세 장 가운데 하나
    (empt ? '<p class="soft">빈 가문 ' + empt + '곳은 싸우지 않는다. <button class="lnk2" data-go="party">부대</button></p>' : '') +
    (hp < 0.6 ? '<p class="lock">부대 체력 ' + Math.round(hp * 100) + '% (쉬어도 아주 천천히 찬다)</p>' : '') +
    (low ? '<p class="lock">자동 전투는 스스로 물러나지 않는다. 위태로우면 직접 퇴각하자</p>' : '') +      // r8 hud (fun 6 · newbie 1d)
    (!low && pl < rec && !sv.cleared[s.id] && s.id <= 3 ? '<p class="soft">권장: 들판에서 ' + lv(rec) + '까지</p>' : '') +      // 첫 판들: 안내대로 곧장 들어가 지는 일이 많았다 (QA K9)
    (DS.finGate ? DS.finGate(s, sv).map(function (t) { return '<p class="soft fingate">' + esc(t) + '</p>'; }).join('') : '') +      // 7.3.0 마지막 싸움: 쓰러지면 누가 받아 주는가 (final.js)
    (lock ? '<p class="lock">' + esc(lock) + '</p>' : '') +
    (!s.pit && DS.linHeirRisk && Object.keys(sv.cleared || {}).length >= 5 && DS.linHeirRisk(sv) ? '<p class="soft">맹주의 뒤를 이을 어른 자식도, 막사의 같은 병과도 없다. 다 쓰러지면 대가 끊기고 1번 시나리오부터 다시 걷는다</p>' : '');      // 2.3.2
  };
  var o = overlay('<header class="sh"><h3>' + (s.pit ? esc(s.name) : '시나리오 ' + s.id) + '</h3></header><div class="sb gate">' + gateBody() +
    '</div><div class="sfoot two"><button class="btn" data-close>닫기</button><button class="btn gold" id="goScn"' + (lock ? ' disabled' : '') + '>입장</button></div>', 'gate-window');
  if (!lock && !s.pit && DS.mapWarm) setTimeout(function warm() {      // 8.3.1: 읽는 동안 싸움터의 땅을 미리 굽는다 (view.js)
    if (!o.isConnected) { if (DS.mapWarmHas() && ($('.ov.story') || (DS.cineBusy && DS.cineBusy()))) setTimeout(warm, 2500); else DS.mapWarmOff(); return; }      // 처음 하는 화는 입장 뒤에 이야기가 먼저 나온다: 그동안은 쥐고 있는다
    var go = function () { if (o.isConnected && G.save === sv) DS.mapWarm(s, sv); };
    if (!DS.mapWarmHas()) { if (typeof requestIdleCallback === 'function') requestIdleCallback(go, { timeout: 1200 }); else go(); }
    setTimeout(warm, 2500);
  }, 420);
  var redraw = function () { var gb = $('.sb.gate', o); if (!gb || !o.isConnected) return; var top = gb.scrollTop; gb.innerHTML = gateBody(); U.hydrate(gb); gb.scrollTop = top; goTxt(); };
  function showTactics() {
    var row = $('.tacg', o), body = $('.sb', o);
    if (!row || !o.isConnected) return;
    // 출전 줄을 떠나 작전을 보는 순간에는 방금 바꾼 자리 알림이 쪽지를 가리지 않게 한다.
    var msg = $('#toast.on'), meal = $('.supper', row), cards = $('.tacrow', row), box = body.getBoundingClientRect();
    if (meal && msg && /출전|쉼/.test(msg.textContent)) msg.classList.remove('on');
    var top = row.getBoundingClientRect().top - box.top - 6;
    // 가로로 눕히면 제목 한 줄을 올려서 카드와 답장을 한 화면에 넣는다.
    if (meal && cards) top = Math.max(top, Math.min(cards.getBoundingClientRect().top - box.top - 4, meal.getBoundingClientRect().bottom - box.bottom + 4));
    body.scrollTop += top;
  }
  o.addEventListener('click', function (e) {
    var kit = e.target.closest('[data-homekit]');
    if (kit) {
      if (!o.isConnected || !home || home.on === +kit.dataset.homekit) return;
      if (G.save !== sv || G.saveStale) return;
      if (G.scn || (G.sim && G.sim.combat)) { toast('싸움이 끝나면 갈아입자'); return; }
      if (DS.homeWear(sv,s,home,+kit.dataset.homekit)) { A('ok'); DS.refreshUnits(); U.persist(); }
      else { home = DS.homeKits(sv,s); toast('장비가 바뀌어 다시 살폈다'); }
      redraw(); return;
    }
    if (e.target.closest('[data-tactics]')) { A('tap'); showTactics(); return; }
    var move = e.target.closest('[data-gbm]'); if (move) { A('tap'); DS.gateRead(move, B, s); return; }
    if (e.target.closest('[data-go="party"]')) { A('tap'); o.close(); DS.openMenu('party'); return; }
    if (e.target.closest('[data-trio]')) { A('tap'); if (DS.trioOpen) DS.trioOpen(); return; }      // 삼합 칩
    var tcb = e.target.closest('[data-tac]'); if (tcb) { if (DS.tacTap && DS.tacTap(s, tcb.dataset.tac)) { A(DS.tacPicked(s) ? 'ok' : 'tap'); redraw(); requestAnimationFrame(showTactics); } return; }      // 3.3.0 작전 카드
    if (e.target.closest('[data-sohall]')) { var mo = hallFromSlot(); if (mo) mo.onclose = redraw; return; }      // 빈 자리를 누르면 영웅관 (닫으면 출전 줄을 다시 그린다)
    if (e.target.closest('[data-solord]')) { A('cancel'); toast(DS.ascSolo(G.save) ? '11단은 혼자 나간다' : '맹주는 늘 출전한다'); return; }
    var sg = e.target.closest('[data-sotg]'); if (sg && sortieTap(sg.dataset.sotg)) redraw();      // 2.6.0: 얼굴을 누르면 그 자리에서 출전 ↔ 쉼
  });
  if ($('.tacg', o)) $('.sh', o).insertAdjacentHTML('beforeend', '<button data-tactics></button>');
  var goTxt = function () {
    var tc = $('[data-tactics]', o), k = DS.tacPicked && DS.tacPicked(s);
    if (tc) { tc.classList.toggle('on', !!k); tc.textContent = (k ? '✓ ' + DS.TAC[k].n : '작전 카드') + ' ↓'; }
    var gb = $('#goScn', o); if (gb) gb.textContent = rtg && rtg.k === 'risk' ? '위험, 그래도 입장' : '입장'; };      // 「위험」 꼬리표가 붙으면 단추도 그렇게 말한다 (하는 일은 같다)
  goTxt();
  $('#goScn', o).addEventListener('click', function () {
    if (!s.gen && !s.pit && !lock) DS.taleSeen(sv);      // 「여기까지의 이야기」는 읽고 들어가면 다시 안 나온다
    A('ok'); o.close();
    var seenK = s.pit ? 'pit' + s.pit : null, skipIntro = s.pit ? !!sv.seen[seenK] : !!sv.cleared[s.id];      // 갱도 층 도입 글은 층마다 한 번만 (QA)
    if (seenK) sv.seen[seenK] = 1;
    story(skipIntro ? null : s.intro, function () { takeSnap(s); DS.startScenario(s); }, s.name);
  });
};

// ───────── 2.18.1 바닥 없는 갱도: 입장 창 · 한 판의 결과 창 ─────────
// 이미 깬 굴의 주인 층(5, 10, …)과 이어하기만 고른다. 1층은 늘 따로 열어 둔다.
function pitGo(from) {
  var sv = G.save, f = from || 1;
  if (!sv || G.scn) return;
  var retry = Number.isInteger(f) && f >= 5 && f % 5 === 0 && f <= sv.pitBest && f <= DS.PIT.max;
  if (!retry && f !== 1 && f !== DS.pitFrom(sv)) return;
  var sc = DS.pit(f), skip = f > 1 || !sc.intro || !!sv.seen.pit1;
  sv.pitN = (sv.pitN || 0) + 1; if (f === 1 && sc.intro) sv.seen.pit1 = 1;
  story(skip ? null : sc.intro, function () { takeSnap(sc); DS.pitRunStart(f); }, sc.name);
}
// 이어서 내려갈 수 있는 층 (없으면 0): 가장 깊이 깬 층의 다음 층. 「1층부터」를 골라도 이 자리는 남는다
DS.pitFrom = function (sv) { var b = Math.round(+(sv && sv.pitBest) || 0); return b >= 1 ? DS.pitFloor(b + 1) : 0; };
DS.pitGo = pitGo;
DS.PIT_RULES = ['1층부터 시작하거나 최고 기록 다음 층부터 이어간다. 이미 깬 5층, 10층, 15층처럼 다섯 층마다 다시 시작할 수도 있다.', '다섯 층마다 굴이 바뀐다. 굴마다 몬스터와 굴지기가 다르고, 다섯째 층에는 굴의 주인이 있다. 9층부터는 굴의 넷째 층마다 위인이 길을 막는다.', '굴의 둘째, 셋째, 넷째 층에는 층의 성질이 하나씩 붙는다. 이미 깬 층은 판마다 달라진다.', '쓰러진 이는 이번 판에서만 빠진다. 죽지 않는다.', '모두 쓰러지거나 그만두면 끝난다. 깬 층마다 보상이 쌓인다. 21층부터 이미 깬 층은 돌파 골드가 줄어든다.'];
DS.openPit = function (lock) {
  var sv = G.save, best = sv.pitBest || 0, resume = DS.pitFrom(sv), floor = resume || 1;
  // 끝 칸은 언제나 이어하기다. 기록이 깊어져도 층 수만큼 단추를 만들지 않는다.
  var last = Math.floor(best / 5), disabled = lock ? ' disabled' : '';
  var pick = last ? '<div class="pitpick" role="group" aria-label="시작 층 고르기">' +
    '<div class="pit-at"><b></b><span></span></div>' +
    '<div class="pit-scale"><button type="button" data-pstep="-1"></button>' +
    '<input type="range" min="0" max="' + last + '" value="' + last + '" step="1" aria-label="시작 층"' + disabled + '>' +
    '<button type="button" data-pstep="1"></button></div></div>' : '';
  var o = overlay('<header class="sh"><h3>바닥 없는 갱도</h3></header><div class="sb gate pitw">' +
    '<div class="gate-head">' + sprTag(DS.BOSSES.keeper.sprite, DS.BOSSES.keeper.pal, 3) + '<div><h2>' + (best ? '최고 <b class="num">' + best + '</b>층' : '아직 깬 층이 없다') + '</h2><p>' + (last ? '이미 깬 층은 5층 단위로 다시 도전할 수 있다.' : '한빛탑의 뿌리를 따라 내려간다. 어스름은 이 밑에서도 올라온다') + '</p></div><button class="mgq" data-pithelp="1" aria-expanded="false" aria-label="갱도 규칙">?</button></div>' +
    '<ul class="pitrule" hidden>' + DS.PIT_RULES.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
    (DS.caveStrip ? DS.caveStrip(best) : '') + pick + '<div class="pitso"></div><dl class="facts pitf"></dl>' + (lock ? '<p class="lock">' + esc(lock) + '</p>' : '') +
    '</div><div class="sfoot two' + (resume ? ' pit3' : '') + '"><button class="btn" data-close>닫기</button>' +
    (resume ? '<button class="btn" id="goPit1"' + disabled + '>1층부터</button>' : '') +
    '<button class="btn gold" id="goPit"' + disabled + '></button></div>');
  var go = o.querySelector('#goPit'), scale = o.querySelector('.pit-scale input');
  function floorAt(i) { return i === last ? resume : (i + 1) * 5; }
  function preview() {
    // 손잡이를 옮길 때는 굴 이름과 난이도만 읽고, 실제 전장은 입장할 때 만든다.
    var sc = { pit: floor }, cave = DS.caveAt(floor).name, pl = DS.partyL(sv), tg = DS.recTag(sv, sc), hp = partyHp();
    go.textContent = resume ? floor + '층부터' : '입장';
    go.dataset.from = floor;
    if (scale) {
      var index = +scale.value;
      o.querySelector('.pit-at b').textContent = (floor === resume ? '이어하기 ' : '다시 도전 ') + floor + '층';
      o.querySelector('.pit-at span').textContent = cave + ' · ' + DS.recText(sc);
      scale.setAttribute('aria-valuetext', floor + '층 ' + cave);
      scale.style.setProperty('--depth', 100 * index / last + '%');
      o.querySelectorAll('[data-pstep]').forEach(function (btn) {
        var d = +btn.dataset.pstep, i = index + d, edge = i < 0 || i > last;
        btn.disabled = !!lock || edge;
        btn.textContent = edge ? (d < 0 ? '이전' : '다음') : floorAt(i) + '층';
        btn.setAttribute('aria-label', edge ? btn.textContent : floorAt(i) + '층 선택');
      });
    }
    o.querySelector('.pitf').innerHTML = (scale ? '' : resume ? '<dt>이어하기</dt><dd>' + resume + '층, ' + esc(cave) + ', ' + esc(DS.recText(sc)) + '</dd><dt>처음부터</dt><dd>1층, ' + esc(DS.recText({ pit: 1 })) + '</dd>' : '<dt>시작</dt><dd>1층, ' + esc(DS.recText(sc)) + '</dd>') +
      (sv.pitOld > best ? '<dt>예전 기록</dt><dd>' + sv.pitOld + '층. 층마다 세지는 폭이 커져, 같은 세기의 ' + best + '층으로 옮겼다</dd>' : '') +
      '<dt>우리 부대</dt><dd class="' + tg.cls + '">' + DS.partySpecs(sv).length + '명, 평균 ' + lv(pl) + (tg.tag ? ' <i class="tagw ' + tg.tc + '">' + esc(tg.tag) + '</i>' : '') + '</dd>' +
      '<dt>보상</dt><dd>처음 깨면 층 골드 두 배. 다시 깨면 21층부터 층 골드 감소' + (DS.PIT.ticketEvery ? ', ' + DS.PIT.ticketEvery + '층마다 처음 깨면 모집권' : '') + '</dd>' +
      (hp < 0.6 ? '<dt></dt><dd class="warn">부대 체력 ' + Math.round(hp * 100) + '% (쉬어도 아주 천천히 찬다)</dd>' : '');
  }
  function draw() {
    o.querySelector('.pitso').innerHTML = sortieBar(sv, 'gate');
    preview();
  }
  function selectFloor(i) {
    if (lock || i < 0 || i > last || floor === floorAt(i)) return;
    scale.value = i; floor = floorAt(i); preview();
  }
  draw(); U.hydrate(o);
  if (scale) scale.addEventListener('input', function () { selectFloor(+scale.value); });
  o.addEventListener('click', function (e) {
    var step = e.target.closest('[data-pstep]');
    if (step && !step.disabled) { A('tap'); selectFloor(+scale.value + +step.dataset.pstep); return; }
    var ph = e.target.closest('[data-pithelp]'); if (ph) { var ru = o.querySelector('.pitrule'); ru.hidden = !ru.hidden; ph.classList.toggle('on', !ru.hidden); ph.setAttribute('aria-expanded', String(!ru.hidden)); A('tap'); return; }      // 3.0.0: 규칙은 「?」 뒤에
    if (e.target.closest('[data-solord]')) { A('cancel'); toast(DS.ascSolo(G.save) ? '11단은 혼자 나간다' : '맹주는 늘 출전한다'); return; }
    var sg = e.target.closest('[data-sotg]'); if (sg) { if (sortieTap(sg.dataset.sotg)) { draw(); U.hydrate(o); } return; }      // 2.6.0: 얼굴을 누르면 그 자리에서 출전 ↔ 쉼
    if (e.target.closest('[data-trio]')) { A('tap'); if (DS.trioOpen) DS.trioOpen(); return; }      // 삼합 칩
    if (e.target.closest('[data-sohall]')) { var mo = hallFromSlot(); if (mo) mo.onclose = function () { if (o.isConnected) { draw(); U.hydrate(o); } }; return; }
  });
  function enter(f) {
    if (lock || !o.isConnected || G.save !== sv || G.scn) return;
    A('ok'); o.close(); pitGo(f);
  }
  go.addEventListener('click', function () { enter(floor); });
  if (resume) o.querySelector('#goPit1').addEventListener('click', function () { enter(1); });
  return o;
};
// 한 판의 결과 창: 깬 층 · 최고 기록(새 기록) · 얻은 것(골드 · 모집권 · 전리품) · 경험치 판 (입장 때부터) · 쓰러졌다 돌아온 이. 닫으면 cb (들어간 자리로)
DS.pitRunResult = function (run, cb) {
  var sv = G.save, ic = U.svg || function () { return ''; }, gi = 0, n = run.cleared, top = run.top || 0;
  var mm = Math.floor((run.t || 0) / 60), ss = Math.floor((run.t || 0) % 60);
  var head = n ? top + '층까지' : (run.f0 || 1) + '층에서 멈췄다';
  var why = run.fin === 'wipe' ? '모두 쓰러졌다. 그래도 모두 살아서 돌아왔다.' : '그만 내려왔다.';
  var html = '<div class="result res2 r26 rsplit pitres"><div class="rbody"><p class="eyebrow">바닥 없는 갱도</p>' + scene('win') +
    '<div class="rhead"><h2><span class="gtext">' + esc(head) + '</span></h2><p class="rn"><span>' + esc(why) + '</span></p></div>' +
    '<div class="recn pitn"><span><b><b class="num">' + n + '</b><small>층</small></b><i>깬 층</i></span><span><b><b class="num">' + (run.best || 0) + '</b><small>층</small></b><i>최고 기록</i></span>' +
    '<span><b><b class="num">' + (run.kills || 0) + '</b></b><i>쓰러뜨린 적</i></span><span><b><b class="num">' + mm + '</b><small>분 </small><b class="num">' + ss + '</b><small>초</small></b><i>걸린 시간</i></span></div>' +
    (run.rec ? '<p class="pitrec"><i class="tg ok">새 기록</i> 지난 기록은 ' + (run.best0 ? run.best0 + '층' : '없었다') + '</p>' : '<p class="pitrec dim">최고 기록은 그대로 ' + (run.best || 0) + '층</p>') +
    (run.caves && run.caves.length ? '<p class="pitcaves">지나온 굴: ' + esc(run.caves.join(', ')) + '</p>' : '') +
    (run.falls ? '<p class="pitback">이번 판에 쓰러진 이 ' + run.falls + '명. 모두 돌아왔다.</p>' : '') +
    '<h5 class="sec-h gfx-in" style="--i:' + (gi++) + '">얻은 것</h5><div class="rw">';
  var slot = function (icn, acc, q, label, cls) { return '<div class="slot gfx-in' + (cls ? ' ' + cls : '') + '" style="--i:' + (gi++) + '"><span class="box" style="--ic-a:' + acc + '">' + icn + '</span>' + (q ? '<span class="q num">' + q + '</span>' : '') + '<small>' + label + '</small></div>'; };
  html += slot(ic('coin', 30), '#f0c860', '<b data-cu="' + (run.gold || 0) + '" data-pre="+">+' + fmtN(run.gold || 0) + '</b>', '골드');
  if (run.tickets) html += slot(DS.iconHtml ? DS.iconHtml('misc', 'ticket', { size: 36 }) : ic('ticket', 30), '#e0c088', '×' + run.tickets, '모집권');
  var drops = (run.drops || []).filter(function (d, i, a) { return d && typeof d === 'object' && d.kind !== 'bounty' && a.indexOf(d) === i; });
  drops.slice().sort(function (a, b) { return (b.grade || 0) - (a.grade || 0); }).slice(0, run.tickets ? 2 : 3).forEach(function (d) {
    var gr = Math.max(1, Math.min(5, d.grade || 1)), kind = d.kind === 'item' ? 'item' : 'gear';
    html += slot(DS.iconHtml ? DS.iconHtml(kind, d.id, { size: 36 }) : ic('shop_item', 30), '#dcb46a', d.n > 1 ? '×' + d.n : '', esc(String(d.name || '')), 'gr' + gr);
  });
  html += '</div><div class="kv a-recess">' + (run.exp ? '<span>전투 경험치</span><b class="num" data-cu="' + Math.round(run.exp) + '">' + fmtN(run.exp) + '</b>' : '') + (run.first.length ? '<span>첫 돌파</span><b class="num">' + run.first.length + '층</b>' : '') + '</div><!--xb-->';
  if (drops.length) {
    html += '<h5>전리품 <em>' + drops.length + '점</em></h5>';
    if (DS.lootUI && DS.lootUI.list) html += '<div class="drops"><ul class="loot">' + DS.lootUI.list(drops) + '</ul></div>';
    else html += '<ul class="loot drops">' + drops.map(function (d) { var t = (d && (d.name || d.id)) || ''; return t ? '<li><b>' + esc(t) + '</b>' + (d.n > 1 ? ' ×' + d.n : '') + '</li>' : ''; }).join('') + '</ul>';
    html += DS.outfitHtml(sv);
  }
  var sn = snap && /^p/.test(snap.key) ? snap : null, xb = xpBoard(sv, sn, { joins: [] }, {});
  html = html.replace('<!--xb-->', xb.html ? '<h5 class="xbh">경험치 <small>누르면 바로 끝</small></h5>' + xb.html : '');
  html += '</div><div class="rfoot"><p class="nextl"><i>다음</i>' + esc(run.best ? DS.pitFloor(run.best + 1) + '층부터 이어갈 수 있다. 최고 ' + run.best + '층' : '다시 들어가면 1층부터') + '</p><button class="btn gold wide" data-close>계속' + (U.svg ? U.svg('chev', 16) : '') + '</button></div></div>';
  var o = overlay(html, 'modal center res26 pitro');
  var xr = xbRun(o), rareD = drops.filter(function (d) { return d && d.kind === 'gear' && (d.grade || 0) >= 4; });
  if (rareD.length && DS.lootCall) DS.lootCall(rareD, { delay: Math.max(900, xr.ms + 250) });
  snap = null;
  setTimeout(function () { $$('[data-cu]', o).forEach(function (el, i) { setTimeout(function () { U.countUp(el, +el.dataset.cu, 650, el.dataset.pre || ''); }, i * 120); }); }, U.calm && U.calm() ? 0 : 420);
  if (run.rec && !(U.calm && U.calm())) A2('rare', 'star');
  o.addEventListener('click', function (e) {
    DS.outfitClick(e, sv);
  });
  o.onclose = function () { if (cb) cb(); };
  return o;
};
// ───────── 결과·승급 ─────────
function nextLine() {      // 결과 창 맨 아래 한 줄: 이제 무엇을 하면 되나
  var sv = G.save, n = DS.journeyGoal(sv);
  if (!n) return LORE().after ? lt(LORE().after) : '모든 시나리오 완료 (남은 곳: 바닥 없는 갱도)';
  if (n.tier > DS.partyTier(sv)) {
    if (n.tier === 8 && !DS.pinScn(sv)) {
      var P = DS.fuseProg(sv);
      if (P.can) return P.ok ? '합일할 수 있다. 성당에서 가주 셋을 고른다' : '합일: 7단 Lv10 가주 ' + P.n + '/' + P.of + (sv.crest ? '' : ', 맹세의 깃대 필요');
      return '8단 합일: 서로 다른 가문의 7단 Lv10 가주 셋 (성당)';
    }
    return n.id + '. ' + n.name + ' (' + DS.ZONES[n.zone].name + ')';
  }
  return n.id + '. ' + n.name + ' (' + DS.ZONES[n.zone].name + ')';      // 2.6: 「2. 늑대골 초소 (갑천 둔치)」
}
function vetBar(m) { var L = DS.pL(m); return L >= DS.pCap(m) ? 100 : Math.max(0, Math.min(100, (+m.exp || 0) / DS.expNeed(L) * 100)); }      // r42: 개인 경험치
// ───────── 2.2.2 결과 창의 경험치 판 ─────────
// 칸 하나 = 사람 하나: v0·v1 = 판 전·후의 「레벨 + 경험치 몫」(4.25 = Lv4 의 25%), g = 얻은 경험치. 막대는 v0 → v1 로 차오르며 정수를 넘을 때마다 레벨업 (단이 오르면 승급)
function xpVal(L, e, cap) { return L >= cap ? L : L + Math.max(0, Math.min(0.999, e / DS.expNeed(L))); }
function xpGain(L0, e0, L1, e1) { var g = e1 - e0; for (var l = L0; l < L1; l++) g += DS.expNeed(l); return Math.max(0, g); }
function xpCell(sv, sn, who, o) {      // o: { spr, name, house, crest, cls, fc, small }
  var k = DS.pKey(sv, who), b0 = sn && sn.P && sn.P[k], cap = DS.pCap(who), L1 = DS.pL(who), e1 = +who.exp || 0;
  var L0 = b0 ? b0.L : L1, e0 = b0 ? b0.e : e1; if (L0 > L1 || (L0 === L1 && e0 > e1)) { L0 = L1; e0 = e1; }
  var v0 = xpVal(L0, e0, cap), v1 = xpVal(L1, e1, cap), g = xpGain(L0, e0, L1, e1), mx = L1 >= cap ? 1 : 0, f0 = mx && L0 === L1 ? 1 : v0 - Math.floor(v0);
  var attr = ' data-v0="' + v0.toFixed(4) + '" data-v1="' + v1.toFixed(4) + '" data-g="' + Math.round(g) + '" data-mx="' + mx + '" data-l0="' + L0 + '" data-l1="' + L1 + '"';
  if (o.small) return { up: L1 > L0, g: g, html: '<div class="xk' + (L1 > L0 ? ' up' : '') + '"' + attr + '>' + DS.gfr(who.g || 3, o.spr, { cls: 's', who: who.id != null ? 'm' + who.id : '' }) + '<span class="xkt"><b>' + esc(o.name) + '</b><i class="xl num">' + lvS(L0) + '</i></span>' + xpBar(f0) + '<small class="xg num">+0</small></div>' };
  var lord = (o.cls || '').indexOf('lord') >= 0;
  return { up: L1 > L0, g: g, html: '<div class="hk xc' + (o.cls || '') + (L1 > L0 ? ' up' : '') + '"' + attr + ' style="--fc:' + o.fc + '"><span class="hkh">' + o.crest + '<small>' + esc(o.house) + '</small>' + (lord ? '<i class="hkt">맹주</i>' : '') + '</span>' +
    '<span class="hkf ' + DS.gfrCls(who.g || 3, { lord: lord }) + '" data-gp="' + (o.who || '') + '">' + o.spr + '</span>' + lvPill(L0, 'xl') + '<b class="hkn">' + esc(o.name) + '</b>' + xpBar(f0) + '<small class="xg num">+0 exp</small><i class="xpop" aria-hidden="true"></i><i class="xup num"></i></div>' };
}
function xpBoard(sv, sn, out, deadCh) {
  var lord = '', cells = [], kin = [], up = false, sbN = 0, sbG = 0;
  sv.party.forEach(function (id) {
    var ch = sv.chars[id]; if (!ch || (out.joins || []).indexOf(ch) >= 0) return;
    var hero = id === sv.hero, w = hero ? (ch.vac ? null : ch.ps) : DS.bearer(sv, ch), cls = hero ? ' lord' : '', crest = DS.houseCrestOf ? DS.houseCrestOf(sv, ch, hero ? 16 : 14) : '', fc = DS.FLAG[ch.cls] || '#c9a96a';
    var c;
    var fr = !hero && (deadCh[id] || !w) ? (sv.fallen || []).filter(function (f) { return f && +f.f === id; }).pop() : null;      // 2.6.0: 쓰러진 가주의 칸도 그 사람의 등급 테 그대로 (초상만 잿빛)
    if (deadCh[id] || !w) c = '<div class="hk xc down' + cls + '" style="--fc:' + fc + '"><span class="hkh">' + crest + '<small>' + esc(unitLabel(ch)) + '</small></span><span class="hkf ' + DS.gfrCls(fr ? fr.g : hero ? DS.gradeNum((ch.ps && ch.ps.g) || DS.CAST_G || 3) : 0, { lord: hero, dead: 1 }) + '"' + (fr && fr.id ? ' data-gp="m' + fr.id + '"' : hero ? ' data-gp="c' + ch.id + '"' : '') + '>' + (fr ? goneSpr({ type: fr.type, g: fr.g, L: fr.L, cls: ch.cls }, 3) : hero ? charSpr(ch, 4) : '') + '<i class="hkx">' + (deadCh[id] === 2 ? '천수' : '쓰러짐') + '</i></span><b class="hkn">' + esc(w ? DS.charName(ch) : '빈 가문') + '</b></div>';
    else { var r = xpCell(sv, sn, w, { spr: charSpr(ch, hero ? 4 : 3), who: hero ? 'c' + ch.id : 'm' + w.id, name: hero ? DS.charName(ch) : (w.ttl || w.n || ''), house: unitLabel(ch), crest: crest, cls: cls, fc: fc }); up = up || r.up; c = r.html; }
    if (hero) lord = c; else cells.push(c);
    DS.mercsOf(sv, id).forEach(function (m) { if (m === w) return; var r = xpCell(sv, sn, m, { spr: mercSpr(m, 1.5), name: m.ttl || m.n || '', small: 1 }); up = up || r.up; kin.push(r.html); });
  });
  var rest = [];      // 2.2.8: 쉰 가주 — 출전한 이가 얻은 경험치의 BAL.sortieExp
  (DS.benched ? DS.benched(sv) : []).forEach(function (ch) { var w = DS.bearer(sv, ch); if (!w || !(sn && sn.P && sn.P[DS.pKey(sv, w)])) return; var r = xpCell(sv, sn, w, { spr: mercSpr(w, 1.5), name: w.ttl || w.n || '', small: 1 }); up = up || r.up; rest.push(r.html); });
  (DS.barracks ? DS.barracks(sv) : []).forEach(function (m) { var k = DS.pKey(sv, m), b0 = sn && sn.P && sn.P[k]; if (!b0) return; var g = xpGain(b0.L, b0.e, DS.pL(m), +m.exp || 0); if (g >= 1) { sbN++; sbG += g; } });
  if (!lord && !cells.length) return { html: '', up: false };
  return { up: up, html: '<div class="xb" data-xb="1">' + (lord ? '<div class="hkl">' + lord + '</div>' : '') + (cells.length ? '<div class="xb9">' + cells.join('') + '</div>' : '') +
    (kin.length ? '<div class="xbk"><small>가문원</small><div class="xbkl">' + kin.join('') + '</div></div>' : '') +
    (rest.length ? '<div class="xbk xbr"><small>쉰 가주 <i class="num">' + Math.round((DS.BAL.sortieExp || 0) * 100) + '%</i></small><div class="xbkl">' + rest.join('') + '</div></div>' : '') + (sbN ? '<p class="xbs">막사 ' + sbN + '명 <b class="num">+' + fmtN(sbG) + '</b> exp <small>같은 병과 가주 몫의 ' + Math.round((DS.BAL.sbShare || 0) * 100) + '%</small></p>' : '') + '</div>' };
}
// 막대를 움직인다: 칸마다 조금씩 늦게(최대 0.7초) · 1.3초 동안 · 끝까지 2.4초 남짓. 누르면 바로 끝. 움직임 줄이기면 처음부터 끝값
function xbRun(o) {
  var box = o.querySelector('[data-xb]'), res = { ms: 0, skip: function () {} };
  if (!box) return res;
  var cells = $$('[data-v0]', box).map(function (el, i) {
    return { el: el, v0: +el.dataset.v0, v1: +el.dataset.v1, g: +el.dataset.g, mx: el.dataset.mx === '1', L: +el.dataset.l0, d: Math.min(700, i * 70), L0: +el.dataset.l0, u: el.querySelector('.hkb > u'), lv: el.querySelector('.xl'), xg: el.querySelector('.xg'), pop: el.querySelector('.xpop'), small: el.classList.contains('xk') };
  });
  var cm = U.calm && U.calm(), t0 = performance.now() + (cm ? 0 : 380), DUR = 1300, sndT = 0, done = false, raf = 0;
  res.ms = cm ? 0 : 380 + 700 + DUR;
  function lvTxt(c, L) { if (c.lv) c.lv.innerHTML = c.small ? lvS(L) : DS.tierOfL(L) + '단 <b>Lv' + DS.lvOfL(L) + '</b>'; }
  function pop(c, L, quiet) {
    var pro = DS.tierOfL(L) > DS.tierOfL(c.L); c.L = L; lvTxt(c, L);
    c.el.classList.add('lvd'); if (pro) c.el.classList.add('pro');
    if (c.pop) c.pop.textContent = c.el.classList.contains('pro') ? '승급 ' + DS.tierOfL(L) + '단' : 'LEVEL UP';
    var ue = c.el.querySelector('.xup'); if (ue) ue.textContent = c.el.classList.contains('pro') ? '승급' : 'Lv+' + (L - c.L0);
    if (!cm && !quiet) {
      c.el.classList.toggle('lvf', false); void c.el.offsetWidth; c.el.classList.toggle('lvf', true);
      var nw = performance.now(); if (nw - sndT > 140) { sndT = nw; A2(pro ? 'promo' : 'level', 'star'); }
    }
  }
  function draw(c, e, quiet) {
    var v = c.v0 + (c.v1 - c.v0) * e, L = Math.floor(v + 1e-6), f = v - L;
    if (e >= 1) { v = c.v1; L = Math.floor(v + 1e-6); f = c.mx ? 1 : v - L; }
    while (c.L < L) pop(c, c.L + 1, quiet);
    if (c.u) c.u.style.width = (Math.max(0, Math.min(1, f)) * 100).toFixed(1) + '%';
    if (c.xg) c.xg.textContent = '+' + fmtN(c.g * e) + (c.small ? '' : ' exp');
  }
  function fin() { if (done) return; done = true; if (raf) cancelAnimationFrame(raf); box.classList.add('xdone'); cells.forEach(function (c) { draw(c, 1, true); }); }
  res.skip = fin;
  if (cm || !cells.length) { fin(); return res; }
  cells.forEach(function (c) { draw(c, 0, true); });
  (function step() {
    var now = performance.now(), all = true;
    cells.forEach(function (c) { var p = Math.max(0, Math.min(1, (now - t0 - c.d) / DUR)); if (p < 1) all = false; draw(c, 1 - Math.pow(1 - p, 3)); });
    if (all) { done = true; box.classList.add('xdone'); return; }
    raf = requestAnimationFrame(step);
  })();
  o.addEventListener('click', function (e) { if (done || e.target.closest('button, a, [data-close]')) return; fin(); });      // 아무 데나 누르면 끝값 (단추는 그대로 일한다)
  return res;
}
DS.xbSkip = function () { var o = document.querySelector('.ov.res26 .xb'); if (o) o.click(); };      // 시험용
// 4.2.0: 결과 창의 별과 같은 셈 (떠난 지휘관이 있으면 하나, 쓰러진 가문원이 있으면 둘, 아니면 셋). 이긴 자리(onWin, linEnd 뒤)에서 stars.js 가 부른다
// 4.3.2: 이 싸움에 들어오기 전에 이미 쓰러져 있던 지휘관 (들판에서 쓰러진 채 들어왔다). 그 죽음은 이 판의 별과 연승에 세지 않는다 (wins.js 가 싸움 첫머리에 적어 둔다)
function deathPre(e) { var b = G.wsBase; return !!(e && b && b.sim === G.sim && b.pre && b.pre[e.ch]); }
function deathNat(e) { return !!(e && (e.nat || (e.ev && e.ev.x && /천수/.test(e.ev.x.why || '')))); }      // 싸움 뒤의 천수
DS.resultStars = function () {
  var dead = 0, seen = {};
  var nat = 0;
  if (lgOn()) (G.lineageQ || []).forEach(function (e) { if (!e || e.t !== 'death' || e.k !== 'c' || e.ch == null || seen[e.ch]) return; seen[e.ch] = 1; if (deathNat(e)) nat++; else if (!deathPre(e)) dead++; });      // 4.3.1: 싸움 뒤 천수로 떠난 이는 세지 않는다 (싸움에서 잃은 것이 아니다. 예전: 별 하나가 되고 연승이 끊겼다)
  DS.resultNat = nat;
  return dead ? 1 : (G.lost && G.lost.length) ? 2 : 3;
};
DS.showResult = function (s, out, cb) {
  var sv = G.save, sn = snap && snap.key === (s.pit ? 'p' + s.pit : 's' + s.id) ? snap : null, st = G.stats || null, kills = st && st.kills ? st.kills : null;
  // r8 menus (newbie 1): 지휘관을 잃었으면 제목 바로 아래에 — 금색 「승리」 밑 스크롤 끝에 묻히지 않게
  // 죽음 사건이 싣고 온 지휘관 자리(e.ch)로 잡는다 — 결과 창이 뜰 때는 linSettle 이 이미 그 사람을 떠난 이로 바꿔 놓아 lgP(..).ref 가 0 이다. e.nat = 싸움 뒤의 천수
  var deadCh = {}, deadNames = [], natNames = [], warDead = 0;
  if (lgOn()) (G.lineageQ || []).forEach(function (e) {
    if (!e || e.t !== 'death' || e.k !== 'c' || e.ch == null || deadCh[e.ch]) return;
    var p = lgP(e.a), nm = (p && p.name) || (sv.chars[e.ch] ? DS.charName(sv.chars[e.ch]) : ''), nat = deathNat(e);
    deadCh[e.ch] = nat ? 2 : 1; (nat ? natNames : deadNames).push(nm); if (!nat && !deathPre(e)) warDead++;
  });
  var anyDead = deadNames.length + natNames.length;
  // r26 art: 월계 + 별 셋(아무도 잃지 않으면 셋) + 금빛 「승리」 + 붉은 리본, 그 아래 전리품 칸·수치 홈. 줄은 차례로 떠오르고 숫자는 차오른다
  var lostM = G.lost ? G.lost.length : 0, stars = warDead ? 1 : lostM ? 2 : 3, ic = U.svg || function () { return ''; }, gi = 0;      // 같은 셈: DS.resultStars (stars.js 가 이긴 자리에서 먼저 적는다)
  var killsN = 0; if (kills) for (var kk in kills) killsN += kills[kk] || 0;
  var html = '<div class="result res2 r26 rsplit' + (anyDead ? ' rdead' : '') + (stars === 3 && !anyDead ? ' r3s' : '') + '"><div class="rbody"><p class="eyebrow">' + (s.pit ? '갱도' : '시나리오 ' + s.id) + '</p>' + scene('win') +
    '<div class="rhead"><svg class="laurel" width="250" height="64" viewBox="0 0 250 64" aria-hidden="true"><g fill="none" stroke="#dcb46a" stroke-width="2" stroke-linecap="round"><path d="M70 50C40 48 18 34 8 12M180 50c30-2 52-16 62-38"/></g><g fill="#b38a45"><path d="M14 22l-8 2 4-7zM24 32l-9 1 5-7zM36 40l-9-1 6-6zM50 46l-8-2 7-5z"/><path d="M236 22l8 2-4-7zM226 32l9 1-5-7zM214 40l9-1-6-6zM200 46l8-2-7-5z"/></g></svg>' +
    '<span class="rstars" role="img" aria-label="별 ' + stars + '개">' + [0, 1, 2].map(function (i) { return '<i class="st' + (i < stars ? '' : ' off') + '" style="--i:' + i + '">' + ic('star', i === 1 ? 40 : 30) + '</i>'; }).join('') + '</span>' +
    '<h2><span class="gtext">승리</span></h2><p class="rn"><span>' + (s.pit ? '갱도 ' + s.pit + '층' : '시나리오 ' + s.id) + ' · ' + esc(s.name) + '</span></p></div>' +
    (anyDead ? '<p class="rlost">' + (deadNames.length ? '<b>' + deadNames.map(esc).join(', ') + '</b>, 돌아오지 못했다.' : '') + (deadNames.length && natNames.length ? '<br>' : '') + (natNames.length ? '<b>' + natNames.map(esc).join(', ') + '</b>, 천수를 누리고 눈을 감았다.' : '') + '<small>창을 닫으면 떠난 이를 기리고 후계를 정합니다.</small></p>' : '') +
    (anyDead || lostM ? '' : DS.rearResult(out.rear) + DS.relayResult(out.relayKit) + DS.forgeResult(out.forgeBest) + DS.thirdResult(out.thirdLast)) +
    '<h5 class="sec-h gfx-in" style="--i:' + (gi++) + '">보상</h5><div class="rw">';
  var slot = function (icn, acc, q, label, cls) { return '<div class="slot gfx-in' + (cls ? ' ' + cls : '') + '" style="--i:' + (gi++) + '"><span class="box" style="--ic-a:' + acc + '">' + icn + '</span>' + (q ? '<span class="q num">' + q + '</span>' : '') + '<small>' + label + '</small></div>'; };
  html += slot(ic('coin', 30), '#f0c860', '<b data-cu="' + (out.gold || 0) + '" data-pre="+">+' + fmtN(out.gold || 0) + '</b>', '골드');
  var dropN = {};      // 4.3.1: 보상 칸의 물건을 싸우다 또 주웠으면 한 칸에 더해서 보여 준다 (예전: 약초 칸이 둘)
  (out.drops || []).concat(G.gain && G.gain.loot && G.gain.loot !== out.drops ? G.gain.loot : []).filter(function (d, i, a) { return d && typeof d === 'object' && d.kind === 'item' && a.indexOf(d) === i; }).forEach(function (d) { dropN[d.id] = (dropN[d.id] || 0) + (d.n || 1); });
  for (var k in out.items) html += slot(DS.iconHtml ? DS.iconHtml('item', k, { size: 36 }) : ic('potion', 30), '#86d46a', '×' + (out.items[k] + (dropN[k] || 0)), esc(DS.ITEMS[k].name));
  if (out.tickets) html += slot(DS.iconHtml ? DS.iconHtml('misc', 'ticket', { size: 36 }) : ic('ticket', 30), '#e0c088', '×' + out.tickets, '모집권');      // 우편 · 영웅관과 같은 금빛 모집권 그림
  if (out.crest) html += slot(ic('crown', 30), '#f6c65a', '', '맹세의 깃대', 'gr5');
  // 전리품 중 앞의 몇 점은 등급 테를 두른 칸으로 (자세한 줄은 아래 「전리품」에 그대로)
  var dr0 = (out.drops || []).concat(G.gain && G.gain.loot && G.gain.loot !== out.drops ? G.gain.loot : []).filter(function (d, i, a) { return d && typeof d === 'object' && d.kind !== 'bounty' && a.indexOf(d) === i && !(d.kind === 'item' && out.items && out.items[d.id]); }).sort(function (a, b) { return (b.grade || 0) - (a.grade || 0); });      // 4.3.1: 보상 칸에 이미 있는 물건(약초 등)은 주운 것을 또 한 칸으로 세우지 않는다 (아래 전리품 줄에는 그대로 있다)
  (function () { var seenI = {}, m = []; dr0.forEach(function (d) { if (d.kind !== 'item') { m.push(d); return; } var q = seenI[d.id]; if (q) q.n += (d.n || 1); else { q = seenI[d.id] = { kind: 'item', id: d.id, n: d.n || 1, grade: d.grade, name: d.name }; m.push(q); } }); dr0 = m; })();      // 4.3.2: 같은 물건을 여러 번 주웠으면 한 칸에 모아 수를 적는다 (예전: 약초 칸이 셋)
  dr0.slice(0, Math.max(0, 4 - (1 + Object.keys(out.items || {}).length + (out.tickets ? 1 : 0) + (out.crest ? 1 : 0)))).forEach(function (d) {
    var gr = Math.max(1, Math.min(5, d.grade || 1)), kind = d.kind === 'item' ? 'item' : 'gear';
    html += slot(DS.iconHtml ? DS.iconHtml(kind, d.id, { size: 36 }) : ic('shop_item', 30), '#dcb46a', d.n > 1 ? '×' + d.n : '', esc(String(d.name || '')), 'gr' + gr);
  });
  html += '</div><div class="kv a-recess gfx-in" style="--i:' + (gi++) + '">' + DS.journeyMark(out.race) + (G.gain.exp ? '<span>전투 경험치</span><b class="num" data-cu="' + G.gain.exp + '">' + fmtN(G.gain.exp) + '</b>' : '') +
    (sn && sn.pw && DS.partyPower && Math.round(DS.partyPower(sv)) !== Math.round(sn.pw) ? '<span>부대 전투력</span><b class="num rpw">' + (DS.partyPower(sv) > sn.pw ? '<i class="f26tri" aria-hidden="true">▲</i>' : '') + pwDelta(sn.pw, DS.partyPower(sv)) + '</b>' : '') +      // 2.6: 그대로면(±0) 줄을 접고, 올랐으면 ▲
    (killsN ? '<span>쓰러뜨린 적</span><b class="num">' + killsN + '</b>' : '') + (!out.race && G.sim && G.sim.t ? '<span>걸린 시간</span><b class="num">' + Math.floor(G.sim.t / 60) + '분 ' + Math.floor(G.sim.t % 60) + '초</b>' : '') + '</div><!--xb--><ul class="loot">';
  var gotR = out.gear && DS.gear(out.gear) ? [DS.gear(out.gear)] : [];      // 2.1.0: 정해진 보상 전설 장비 (옛 유물 자리 — 자세한 줄은 아래 전리품 목록에)
  gotR.forEach(function (g) { html += '<li class="hl lg5"><b><i class="tg">정해진 보상</i> 전설 「' + esc(g.short) + '」</b><br><small>가방에 넣었다</small></li>'; });
  if (out.crest) html += '<li class="hl">맹세의 깃대 <small>합일 조건: 서로 다른 가문의 7단 Lv10 가주 셋</small></li>';
  if (out.tickets) html += '<li>모집권 ×' + out.tickets + '</li>';
  html += '</ul>';
  // 전리품: 보스가 남긴 것(out.drops)과 싸우는 동안 주운 것(G.gain.loot)
  var drops = (out.drops || []).slice();
  if (G.gain && G.gain.loot && G.gain.loot.length && G.gain.loot !== out.drops) G.gain.loot.forEach(function (d) { if (drops.indexOf(d) < 0) drops.push(d); });
  if (drops.length) {
    html += '<h5>전리품 <em>' + drops.length + '점</em></h5>';
    if (DS.lootUI && DS.lootUI.list) html += '<div class="drops"><ul class="loot">' + DS.lootUI.list(drops) + '</ul></div>';
    else html += '<ul class="loot drops">' + drops.map(function (d) {
      var t = typeof d === 'string' ? d : (d && (d.name || d.id)) || '', col = d && d.grade && DS.GRADES[d.grade] ? DS.GRADES[d.grade].col : '';
      return t ? '<li' + (d && d.grade >= 4 ? ' class="hl"' : '') + '><b' + (col ? ' style="color:' + col + '"' : '') + '>' + esc(t) + '</b>' + (d && d.n > 1 ? ' ×' + d.n : '') + '</li>' : '';
    }).join('') + '</ul>';
    html += DS.outfitHtml(sv);
  }
  // 2.2.2 경험치 판: 맹주 가문의 가주는 위 가운데, 싸운 다른 가주는 아래 3×3, 어른 가문원은 작은 줄 — 막대가 판 전 자리에서 차오르고, 가득 차면 돌아 레벨업 (xbRun)
  var xb = xpBoard(sv, sn, out, deadCh), anyUp = xb.up, lvHint = '';
  if (anyUp && sv.seen && !sv.seen.lvx) { sv.seen.lvx = 1; lvHint = '<p class="dim lvx">10레벨마다 단 +1 (새 기술)</p>'; }      // 「단」 첫 설명 (한 번)
  var hup = (G.vetUps || []).filter(function (x) { return x && x.ch; });
  if (hup.length) lvHint += '<ul class="rnote hup">' + hup.map(function (x) { return '<li><span>' + esc(unitLabel(x.ch)) + '</span><small>가문 공훈</small><b>' + esc(DS.hName(x.to)) + '</b></li>'; }).join('') + '</ul>';      // r45 ui: 한 줄 → 가문마다 줄      // r42: 가문 공훈 계급이 올랐다
  html = html.replace('<!--xb-->', xb.html ? '<h5 class="xbh">경험치 <small>누르면 바로 끝</small></h5>' + xb.html + lvHint : lvHint);
  // 가문원: 이번 싸움의 처치 수, 최다 처치 한 명, 경험치 막대
  var ms = [], topId = null, topK = 0;
  sv.party.forEach(function (id) { if (sv.chars[id]) DS.mercsOf(sv, id).forEach(function (m) { ms.push(m); }); });
  if (kills) ms.forEach(function (m) { var n = kills['m' + m.id] || 0; if (n > topK) { topK = n; topId = m.id; } });
  var ups = {}; ms.forEach(function (m) { var b0 = sn && sn.mx ? sn.mx[m.id] : null; if (b0 != null && DS.pL(m) > b0) ups[m.id] = { from: b0, to: DS.pL(m) }; });      // r42: 가문원의 개인 레벨 전 → 후
  var lostN = G.lost ? G.lost.length : 0;
  if (ms.length || lostN) {
    // r8 menus (trim 7): 공훈이 오른 용병·새 별명·최다 처치만 줄로, 나머지는 한 줄로 모은다
    var mNote = function (m) { var ttl = DS.mercTitle ? DS.mercTitle(m) || '' : ''; return !!(ups[m.id] || m.id === topId || (ttl && sn && sn.mt && sn.mt[m.id] !== undefined && sn.mt[m.id] !== ttl)); };
    var msShow = ms.filter(mNote), msRest = ms.length - msShow.length;
    html += '<h5>가문원' + (ms.length && !lostN ? ' <em class="safe">모두 돌아옴 ' + ms.length + '명</em>' : '') + '</h5>';
    if (msShow.length) html += '<ul class="rm">' + msShow.map(function (m) {
      var up = ups[m.id], kn = kills ? kills['m' + m.id] || 0 : null, ttl = DS.mercTitle ? DS.mercTitle(m) || '' : '', newT = ttl && sn && sn.mt && sn.mt[m.id] !== undefined && sn.mt[m.id] !== ttl;
      return '<li' + (up || newT ? ' class="up"' : '') + '><b>' + (ttl ? '<i class="ttl">' + esc(ttl) + '</i> ' : '') + esc(m.n || DS.MERCS[m.type].name) + '</b>' + (newT ? '<em class="top nt">새 별명</em>' : '') + (m.id === topId ? '<em class="top">최다 처치</em>' : '') +
        '<span>' + (kn != null ? '<i class="rk">처치 ' + kn + '</i> ' : '') + (up ? (DS.tierOfL(up.from) === DS.tierOfL(up.to) ? DS.tierOfL(up.to) + '단 Lv' + DS.lvOfL(up.from) + '→<b>' + DS.lvOfL(up.to) + '</b>' : lvS(up.from) + '→<b>' + lvS(up.to) + '</b>') : lvS(DS.pL(m))) + '</span><i class="bar"><u style="width:' + vetBar(m) + '%"></u></i></li>';
    }).join('') + (msRest && msShow.length ? '<li class="rest">그 외 ' + msRest + '명 귀환</li>' : '') + '</ul>';
    if (lostN) html += '<ul class="loot"><li class="lost">쓰러진 이 ' + lostN + '명' + pills(G.lost.map(function (m) { return DS.mercCall(m); })) + '</li></ul>';
  }
  if (out.joins.length) {
    html += '<ul class="loot">';
    out.joins.forEach(function (ch) {
      var cast = LORE().cast && LORE().cast[ch.cls], heard = cast && cast.join && s && s.outro && JSON.stringify(s.outro).indexOf(cast.join) >= 0;      // 맺음 이야기에서 방금 한 말이면 되풀이하지 않는다
      var say = cast && cast.join && !heard ? (cast.w ? lt(cast.w) + ': ' : '') + '"' + lt(cast.join) + '"' : '';
      html += '<li class="join">' + gfC(ch, 3, 'l') + '<span><b><i class="tg ok">새 가문</i> ' + esc(unitLabel(ch)) + '</b>' + DS.charTitle(ch) + ' Lv' + DS.lvOfL(ch.L) + (say ? '<q>' + esc(say) + '</q>' : '') + '<small>' + DS.CLASSES[ch.cls].blurb + '</small></span></li>';
    });
    html += '</ul>';
  }
  // r8 menus (trim 7): 결과 창의 「가문」 줄(lgResultRows)은 뺐다 — 지휘관의 죽음은 제목 아래에, 출생·성년은 창을 닫은 뒤의 소식 창 한 곳에서만 (같은 소식을 두 번 듣지 않게)
  if (s.pit) html += '<p class="dim pitnote">' + (out.pitFirst ? '갱도 ' + s.pit + '층 첫 돌파' + (out.bonus ? ', 보너스 ' + fmtN(out.bonus) + '골드' : '') + '. ' : '') + '최고 ' + (sv.pitBest || s.pit) + '층</p>';
  html += '</div>';      // 2.2.4: 위는 따로 스크롤(.rbody), 아래 「다음」 줄과 단추는 그 밖에 — 경험치 판을 덮지 않는다
  var dest = !s.pit && (s.gen ? out.eg && !out.eg.done : !DS.egActive(sv) && s.id !== DS.SCENARIOS.length) && DS.journeyGoal(sv);
  var shortcut = dest && DS.journeyAvailable(sv), chosen = DS.pinScn(sv);
  html += '<div class="rfoot' + (shortcut ? ' jr-foot' : '') + '"><p class="nextl"><i>' + (chosen ? '목표' : '다음') + '</i>' + esc(nextLine()) + '</p>' +
    '<button class="btn gold wide" data-close>계속' + (shortcut ? '' : U.svg ? U.svg('chev', 16) : '') + '</button>' +
    (shortcut ? '<button class="btn" data-journey>' + (s.gen ? '길잡이' : '도전 찾기') + '</button><button class="btn" data-nextgate>' + (chosen ? '목표' : dest.id + '번') + ' 입구 ›</button>' : '') + '</div></div>';      // 「다음」과 「계속」은 늘 보이게 아래에 붙여 둔다
  var rareD = (out.drops || []).filter(function (d) { return d && d.kind === 'gear' && (d.grade || 0) >= 4; });      // 2.1.1: 승리 보상의 귀한 장비는 결과 창 위에 크게 (소리도 거기서)
  if (gotR.length && !(rareD.length && DS.lootCall)) A2('rare', 'star');
  var o = overlay(html, 'modal center res26');
  if (shortcut) {
    var route = function (choice) {
      if (!o.isConnected || G.save !== sv || !choice) return;
      out.travel = choice; A('tap'); o.close();
    };
    $('[data-nextgate]', o).addEventListener('click', function () { route({ id: dest.id }); });
    $('[data-journey]', o).addEventListener('click', function () { DS.journeyOpen(route); });
  }
  if (DS.fieldReport) DS.fieldReport(o, s, false);
  if (DS.cine) {      // 2.2.4: 창을 닫은 뒤의 연출 (한가할 때 — 의식 · 소식 창이 모두 닫힌 뒤): 가문 공훈 계급 · 모집권 · 갱도 10층마다 첫 돌파
    hup.forEach(function (x) { DS.cine({ k: 'rank', por: [charSpr(x.ch, 4)], pg: [DS.gradeOfCh(sv, x.ch)], pl: x.ch.id === sv.hero ? 0 : -1, fc: DS.FLAG[x.ch.cls] || '', title: unitLabel(x.ch) + ', ' + DS.hName(x.to), sub: '가문 공훈 계급이 올랐다. 가주가 더 강해진다' }); });
    if (out.tickets) { var shut = DS.closedCls ? DS.closedCls(sv).length : 0; DS.cine({ k: 'ticket', title: '영웅 모집권 ' + out.tickets + '장', sub: shut ? '영웅관에서 부르면 닫힌 가문 ' + shut + '곳을 열 수 있다' : '영웅관에서 한 사람을 부른다. 전설은 열에 하나다' }); }
    if (s.pit && out.pitFirst && s.pit % 10 === 0) DS.cine({ k: 'pit', title: '갱도 ' + s.pit + '층 돌파', sub: '바닥 없는 갱도의 최고 기록. 바닥은 여전히 없다' });
  }
  var xr = xbRun(o);      // 2.2.2: 경험치 막대 (누르면 바로 끝) — 귀한 장비 창은 막대가 다 찬 뒤에
  if (rareD.length && DS.lootCall) DS.lootCall(rareD, { delay: Math.max(900, xr.ms + 250) });
  snap = null;
  // r26: 별이 하나씩 튀고 · 골드·경험치가 0 부터 차오른다 (움직임 줄이기면 바로 끝값)
  setTimeout(function () { $$('[data-cu]', o).forEach(function (el, i) { setTimeout(function () { U.countUp(el, +el.dataset.cu, 650, el.dataset.pre || ''); }, i * 120); }); }, U.calm && U.calm() ? 0 : 420);
  if (!(U.calm && U.calm())) $$('.rstars .st:not(.off)', o).forEach(function (el, i) { setTimeout(function () { A('star'); }, 160 + i * 140); });
  o.addEventListener('click', function (e) {
    DS.outfitClick(e, sv);
  });
  o.onclose = function () {
    var done = function () { if (cb) cb(); };
    var after = function () { done(); };
    if (s.id === DS.SCENARIOS.length && out.first) {
      DS.Audio.bgm('ending');
      var end = LORE().ending && LORE().ending.length ? LORE().ending : ['문이 닫혔다. 북쪽 하늘이 걷혔다.', '여기까지 함께해 주셔서 고맙습니다. 다음 대에서 또 뵙겠습니다.'];      // 글은 story2.js
      if (DS.stageEnding) DS.stageEnding(end, function () { DS.showRecord(after, true); });      // 2.6.0: 검게 가라앉고 해가 뜨는 무대 (stage.js) — HUD 는 들판으로 돌아갈 때까지 걷혀 있다
      else story(end, function () { DS.showRecord(after, true); }, '엔딩');
      return;
    }
    after();
  };
};
// 맺음 기록: 여기까지의 발자취 (엔딩 직후, 그리고 설정 탭에서 언제든)
function bestEnh(sv) {
  var best = null;
  function see(id) { var g = DS.gear(id); if (g && g.enh && (!best || g.enh > best.enh)) best = g; }
  DS.charList(sv).forEach(function (c) { see(c.w); }); Object.keys(sv.gear || {}).forEach(see);
  return best;
}
// 2.6.1 기록 = 가문 포스터: 맹주 한 대에 한 줄(테 두른 초상 · 가문력 해 · 어떻게 떠났는가) → 숫자(차오른다) → 걸음마다 가장 멀리 간 판 → 깃대로 가는 단추.
//   저장 칸은 더하지 않는다 (가계 기록 · save.runs · save.fallen 을 읽기만). 엔딩 무대(stage.js)의 약속은 그대로: h2 「○○의 가문」 · [data-cu] 숫자 · .names i · 「계속」.
function recGens(sv) {
  var out = [], data = [], P = (sv.lin && sv.lin.P) || {}, hc = sv.chars[sv.hero], y0 = 1;
  try { data = DS.poleData ? DS.poleData(sv) : []; } catch (x) { data = []; }
  if (!data.length) data = [{ g: 1, cur: 1, names: [] }];
  data.forEach(function (g) {
    var pid = g.hd ? g.hd.pid : hc && hc.pid, r = pid && P[pid], p = pid ? lgP(pid) : null, d = r && r.d, end = g.hd && d && d.tm != null ? lgCalAt(d.tm).yr : 0;
    var why = !g.hd ? (hc && hc.vac ? '뒤를 정하는 중' : '지금의 맹주') : d && d.nk ? '자리를 넘기고 눈을 감음' : d && /천수/.test(d.why || '') ? '천수를 누림' : d && d.why && d.why !== '전사' ? d.why : (d && d.at ? d.at + '에서 쓰러짐' : '싸우다 쓰러짐');
    var sw = DS.standHist ? DS.standHist(sv).filter(function (h) { return pid && h.lp === pid; }).map(function (h) { return h.w; }) : [];      // 2.8: 그 맹주가 문 앞에서 막은 물결
    out.push({ g: g.g, name: g.hd ? g.hd.n : (hc && !hc.vac ? DS.charName(hc) : g.head || ''), p: p, cur: !g.hd, y0: y0, y1: end, why: why, lost: g.names.length - (g.hd ? 1 : 0), sw: sw });
    if (end) y0 = end;
  });
  return out;
}
DS.showRecord = function (cb, ending) {
  var sv = G.save, t = Math.floor(+sv.time || 0), fl = sv.fallen || [], be = bestEnh(sv), cleared = Object.keys(sv.cleared || {}).length;
  var fz = DS.fuseProg ? DS.fuseProg(sv).fused : 0;      // r42: 합일한 사람 수
  var sbest = DS.standBest ? DS.standBest(sv) : null;      // 2.8: 마지막 물결 가문 최고
  var cu = function (n) { return '<b class="num" data-cu="' + n + '">' + fmtN(n) + '</b>'; }, gens = [];
  try { gens = lgOn() ? recGens(sv) : []; } catch (x) { gens = []; if (DS.DEBUG) throw x; }
  var html = '<div class="result record poster">' + (ending ? '<p class="eyebrow">엔딩</p>' : U.navTitle('<p class="eyebrow">기록</p>')) + (ending ? scene('ending') : '') + '<h2>' + esc(sv.name) + '의 가문</h2>' +
    (DS.allyFull ? '<p class="recally">' + esc(DS.allyFull(sv)) + (DS.calNow ? ' · 가문력 ' + fmtN(DS.calNow(sv).yr) + '년' : '') + '</p>' : '');
  if (gens.length) html += '<ol class="recg">' + gens.map(function (g) {
    return '<li' + (g.cur ? ' class="cur"' : '') + '><span class="rgp">' + (g.p ? lgFr(g.p, 'm') : '') + '</span><span class="rgt"><b><i class="num">' + g.g + '대</i> ' + esc(g.name) + '</b><small>' + (g.y1 ? '가문력 ' + fmtN(g.y0) + '~' + fmtN(g.y1) + '년' : '가문력 ' + fmtN(g.y0) + '년~') + ' · ' + esc(g.why) + '</small></span>' +
      (g.sw && g.sw.length ? '<span class="rgs" title="마지막 물결"><b class="num">' + g.sw.map(function (w) { return fmtN(w); }).join(' · ') + '</b>물결</span>' : '') +
      (g.lost > 0 ? '<span class="rgl" title="이 대에 깃대에 새긴 이름"><b class="num">' + fmtN(g.lost) + '</b>이름</span>' : '') + '</li>';
  }).join('') + '</ol>';
  html += '<div class="recn">' +
    '<span><b>' + cu(cleared) + '<small> / ' + DS.SCENARIOS.length + '</small></b><i>끝낸 시나리오</i></span>' +
    '<span><b>' + cu(sv.kills || 0) + '</b><i>쓰러뜨린 적</i></span>' +
    '<span><b>' + (fz ? cu(fz) + '<small>명</small>' : '<small>아직 없음</small>') + '</b><i>합일한 사람</i></span>' +
    (t >= 60 ? '<span><b>' + (t >= 3600 ? '<b class="num">' + fmtN(Math.floor(t / 3600)) + '</b><small>시간 </small>' : '') + '<b class="num">' + Math.floor(t % 3600 / 60) + '</b><small>분</small></b><i>플레이 시간</i></span>' : '') +
    (sv.pitBest > 0 ? '<span><b><b class="num">' + fmtN(sv.pitBest) + '</b><small>층</small></b><i>갱도 최고</i></span>' : '') +
    (sbest ? '<span><b>' + cu(sbest.w) + '<small>번</small></b><i>마지막 물결 최고</i></span>' : '') +
    '<span class="wide"><b class="ren">' + (be ? '<span class="' + enhCls(be.enh) + '">' + esc(be.name) + '</span>' : '<small>아직 없음</small>') + '</b><i>최고 강화</i></span></div>';
  if (sv.runs && sv.runs.n) {      // 2.3.2 · 2.6.1: 걸음마다 가장 멀리 간 판
    var hs = sv.runs.hist || [], w0 = sv.runs.n - hs.length;      // 2.14.0: 걸음마다 끝낸 판 수로 (가장 뒤 번호가 아니다 — 순서 없이 걸으면 둘이 다르다)
    html += '<h5>다시 걸은 길</h5><p class="recw-s">대가 끊겨 <b class="num">' + fmtN(sv.runs.n) + '</b>번 처음부터, 가장 많이 <b class="num">' + (sv.runs.bc || sv.runs.best) + '</b>판</p><ol class="recw">' +
      hs.map(function (h, i) { return '<li><i>' + (w0 + i + 1) + '번째 걸음</i><u><s style="width:' + Math.round(Math.min(h.c, DS.SCENARIOS.length) / DS.SCENARIOS.length * 100) + '%"></s></u><b class="num">' + h.c + '판</b></li>'; }).join('') +
      '<li class="cur"><i>' + (sv.runs.n + 1) + '번째 걸음</i><u><s style="width:' + Math.round(Math.min(cleared, DS.SCENARIOS.length) / DS.SCENARIOS.length * 100) + '%"></s></u><b class="num">' + (cleared ? cleared + '판' : '첫 판') + '</b></li></ol>';
  }
  var PI = DS.poleInfo ? DS.poleInfo(sv) : { name: '깃대', where: '깃대에 새긴 이름' };
  html += '<h5>' + esc(PI.where) + (fl.length ? ' ' + fmtN(fl.length) + '명' : '') + '</h5>' +
    (fl.length ? '<p class="names' + (ending ? ' rise' : '') + '">' + fl.map(function (f, i) { return '<i style="color:' + wcol(f.g, f) + (ending ? ';--i:' + Math.min(i, 40) : '') + '">' + esc(f.n || (DS.MERCS[f.type] ? DS.MERCS[f.type].name : '')) + '</i>'; }).join('') + '</p>' : DS.tableLoss(sv) ? '<p class="dim">먼저 간 이들의 발자취는 가계도에 남았다.</p>' : '<p class="dim">새길 이름이 없다. 한 사람도 잃지 않았다.</p>');
  if (!ending && DS.poleOpen && !busy()) html += '<button class="btn wide recpole" data-recpole="1">' + esc(PI.name) + ' 보러 가기</button>';
  html += '<button class="btn gold wide stick" data-close>' + (ending ? '계속' : '닫기') + '</button></div>';
  var o = overlay(html, 'modal center');
  U.hydrate(o);
  var calm = U.calm && U.calm();
  setTimeout(function () { $$('[data-cu]', o).forEach(function (el, i) { setTimeout(function () { U.countUp(el, +el.dataset.cu, ending ? 900 : 600); }, ending ? i * 260 : i * 90); }); }, calm ? 0 : ending ? 380 : 120);      // 2.6.0: 엔딩의 기록은 숫자가 차오른다 · 2.6.1: 메뉴에서 열어도 (움직임 줄이기면 바로 끝값)
  o.addEventListener('click', function (e) { if (e.target.closest('[data-recpole]')) { A('tap'); cb = null; o.close(); DS.poleOpen(); } });
  o.onclose = function () { if (cb) cb(); };
};
DS.showPromo = function (p, cb) {
  var ch = G.save.chars[p.id]; if (!ch) { if (cb) cb(); return; }
  var c = DS.CLASSES[ch.cls], X = DS.CLASSES[DS.lineCls ? DS.lineCls(ch.cls, p.to) : ch.cls] || c, sl = X.rise ? c.skills.concat(X.skills) : c.skills;      // 2.2.9: 8단부터는 윗길의 기술도
  var learned = sl.filter(function (s) { return s[1] > p.from && s[1] <= p.to; }).map(function (s) { return DS.SKILLS[s[0]]; });
  var nextSk = sl.filter(function (s) { return s[1] > p.to; }).sort(function (a, b) { return a[1] - b[1]; })[0];
  if (X.rise && p.to >= 9 && !p.cined && DS.cine && DS.cineMode() !== 'off') {      // 2.2.9: 9 · 10단 — 새 모습과 새 고유 기술을 먼저 연출로
    var sig = X.skills.filter(function (s) { return s[1] === p.to; })[0], sgS = sig && DS.SKILLS[sig[0]];
    p.cined = 1; DS.cine({ k: 'ascend', old: charSpr(ch, 4, p.from), por: [charSpr(ch, 5, p.to)], og: DS.gradeOfCh(G.save, ch), ol: ch.id === G.save.hero, pg: [DS.gradeOfCh(G.save, ch)], pl: ch.id === G.save.hero ? 0 : -1, fc: DS.FLAG[ch.cls] || '', title: p.to + '단 ' + DS.tierName(ch.cls, p.to), sub: DS.charName(ch) + ', ' + unitLabel(ch), skill: sgS ? sgS.name : '', note: sgS ? sgS.desc.slice(0, 58) : '' }, function () { DS.showPromo(p, cb); }); return;
  }
  A2(p.fused ? 'fuse' : 'promo', p.fused ? 'phase' : 'level');
  // 지난 단을 지나며 오른 능력 (같은 장비 기준). 합일은 새 몸이라 지금 능력만 보여 준다
  var now = DS.charStats(ch), was = p.fused ? null : withChange(ch, { L: Math.max(1, (p.to - 2) * DS.LV_PER_TIER + 1) }), mk = mainKey(ch);
  var bw = ch.id !== G.save.hero && DS.bearer ? DS.bearer(G.save, ch) : null;      // r27: 가주가 부대원이면 그 사람의 능력치(실제 유닛 사양)로
  if (bw) { var sp2 = function (c) { var u = DS.cmdSpec(c, false, bw); return { hp: u.mhp, atk: u.atk, mag: u.mag, def: u.def, res: u.res }; }, cw = {}, kq; for (kq in ch) cw[kq] = ch[kq]; cw.L = Math.max(1, (p.to - 2) * DS.LV_PER_TIER + 1); now = sp2(ch); if (was) was = sp2(cw); }
  var cells = [['hp', 'HP'], [mk, SNAME[mk]], ['def', '방어'], ['res', '마방']].map(function (k) {
    var d = was ? now[k[0]] - was[k[0]] : 0;
    return d > 0 ? '<span class="f26up"><i>' + k[1] + '</i><b class="num">+' + fmtN(d) + '</b><small class="num">' + fmtN(was[k[0]]) + ' → ' + fmtN(now[k[0]]) + '</small></span>'      // 2.6: 오른 만큼을 초록 「+78」로 크게, 그 밑에 전 → 후
      : '<span><i>' + k[1] + '</i><b class="num">' + fmtN(now[k[0]]) + '</b></span>';
  }).join('');
  var cast = LORE().cast && LORE().cast[ch.cls], t7 = !p.fused && p.to === 7 && cast && cast.t7 && ch.id !== G.save.hero ? (cast.w ? lt(cast.w) + ': ' : '') + '"' + lt(cast.t7) + '"' : '';
  var tail = '';
  if (nextSk && DS.SKILLS[nextSk[0]]) tail = '다음 기술: ' + nextSk[1] + '단에 「' + DS.SKILLS[nextSk[0]].name + '」';
  else if (!c.master && p.to === 7) tail = '서로 다른 세 가문의 7단 Lv10 가주가 모이면 성당에서 합일한다';
  var pl = bw && DS.keepsBody && DS.keepsBody(bw) && p.to < 8 ? 1 : null;      // 2.6.0: 승급하면 옷이 바뀐다 (가문 병과의 그 단 모습). 제 몸을 지닌 종족 · 큰 용병만 제 모습 그대로 — 테두리 빛만 오른다
  var pgq = DS.gradeOfCh(G.save, ch), pfr = function (spr) { return DS.gfr(pgq, spr, { lord: ch.id === G.save.hero, who: ch.id === G.save.hero ? 'c' + ch.id : bw ? 'm' + bw.id : '', cls: 'x' }); };
  var student = ch.id === G.save.hero ? ch.ps : bw;
  var second = !p.fused && p.from < 2 && p.to >= 2 && student ? DS.secondCard(student.wi,student,true) : '';
  var art = student && !p.fused && DS.kinArtOf(G.save,ch.id===G.save.hero?ch.pid:student.pid);
  if (art && (p.from < 5 && p.to >= 5 || p.from < 8 && p.to >= 8)) {
    var step = p.to >= 8 ? '다시 쓰기까지 12초 → 9초' : '기본 공격 4회 → 3회 적중';
    second += '<p class="tmb">핏줄 고유기 · <b>'+esc(art.name)+'</b><br>'+step+'</p>';
  }
  var o = overlay('<div class="result promo res2"><p class="eyebrow">' + (p.fused ? p.fused + ' 합일' : '승급') + '</p><h2>' + p.to + '단 ' + esc(DS.tierName(ch.cls, p.to, ch.tk)) + '</h2>' +
    '<div class="evo' + (pl ? ' keep' : '') + '">' + (p.fused ? '' : pfr(charSpr(ch, 4, p.from)) + '<span class="arr">▶</span>') + pfr(charSpr(ch, 5, p.to)) + '</div>' +
    '<p class="rn">' + esc(DS.charName(ch)) + (p.fused ? '. 두 가주를 받아들여 하나가 되었다' : pl && p.to < 8 ? '. 단이 올랐다' : '. 모습이 바뀌었다') + '</p>' +
    (t7 ? '<p class="say">' + esc(t7) + '</p>' : '') +
    '<div class="stats grow">' + cells + '</div>' + (was ? '<p class="dim">' + (p.to - 1) + '단 동안 오른 능력</p>' : '') +
    second + (learned.length ? '<ul class="loot">' + learned.map(function (S) { return '<li class="hl"><b>' + S.name + '</b> 습득. ' + S.desc + '</li>'; }).join('') + '</ul>' : '') +
    (p.note ? '<p class="dim">' + esc(p.note) + '</p>' : '') +
    (tail ? '<p class="nextl"><i>앞으로</i>' + esc(tail) + '</p>' : '') +
    '<button class="btn gold wide stick" data-close>확인</button></div>', 'modal center');
  o.onclose = function () { if (cb) cb(); };
};

// ───────── 공지사항 ─────────
var KIND = { '새로': 'new', '변경': 'chg', '고침': 'fix', '선물': 'gift', '안내': 'info', '확인': 'fix' };
DS.openNotes = function (after) {
  var seen = DS.Save.meta().seenVer, sv = G.save || null;
  var o = sheet('공지사항', function () {
    var html = '', W = DS.WELCOME;
    if (W && W.lines) html += '<div class="note-hi" data-founder-keep><p class="eyebrow">' + esc(W.tag) + '</p><h3>' + esc(W.title) + '</h3>' + W.lines.map(function (l) { return '<p>' + esc(String(l).replace('{S}', (DS.SCENARIOS || []).length)) + '</p>'; }).join('') + '</div>';      // 5.59.0: 첫 번째 정식 배포의 환영 인사
    html += '<p class="hint">현재 버전 <b class="num">v' + DS.VERSION + '</b></p>';
    DS.NOTES.forEach(function (n, i) {
      html += '<details class="note"' + (i === 0 ? ' open' : '') + '><summary><span class="ntag' + (i === 0 ? ' now' : '') + '">' + esc(n.tag) + '</span><b>' + esc(n.title) + '</b>' +
        '<small>v' + n.ver + (n.date ? ', ' + n.date : '') + (n.ver === DS.VERSION && seen !== DS.VERSION ? ', <em>NEW</em>' : '') + '</small></summary>' +
        '<p class="lead">' + esc(n.lead) + '</p><ul>' + n.items.map(function (it) { return '<li><i class="k k-' + KIND[it[0]] + '">' + it[0] + '</i><span>' + esc(it[1]) + '</span></li>'; }).join('') + '</ul></details>';
    });
    html += '<h4>저장 안내</h4><p class="hint">저장은 이 브라우저에 남습니다. 로그인하면 설정의 클라우드 저장으로 계정에도 올립니다. 버전이 올라가면 저장을 새 구조로 바꾸고, 바꾸기 전 원본을 백업해 둡니다.' +
      (sv ? ' 지금 저장: 구조 ' + sv.v + '번, 마지막으로 저장한 버전 v' + esc(sv.ver || DS.VERSION) + (sv.perk ? ', ' + esc(sv.perk.rank) + ' 특전 적용 중' : '') + '.' : '') + '</p>';
    return html;
  }, 'notes');
  DS.Save.setMeta({ seenVer: DS.VERSION });
  o.onclose = function () { var d = $('#btnNotes .dot'); if (d) d.hidden = true; if (after) after(); };
};
// 회귀자 특전 안내
function showPerk(p, cb) {
  A('level');
  var o = overlay('<div class="result promo"><p class="eyebrow">회귀자 특전</p><h2>다시 오셨습니다</h2>' +
    '<p class="rn">이전 버전을 플레이해 주신 분께 드립니다. 많이 바뀌어 처음부터 시작합니다.</p>' +
    '<ul class="loot">' + p.lines.map(function (l) { return '<li class="hl">' + esc(l) + '</li>'; }).join('') + '</ul>' +
    '<button class="btn gold wide" data-close>받기</button></div>', 'modal center');
  o.onclose = function () { if (cb) cb(); };
}
// 이어받은 저장에 쌓인 소식 (업데이트 선물 등)
// 5.15.0 선물 우편. 봉투를 열어도 받기를 누르기 전에는 저장을 건드리지 않는다.
function giftSummary(letters, mode) {
  var names = { tk: '영웅 모집권', ltk: '전설 모집권', wtk: '위인 모집권', prot: '강화 보호 부적', gold: '골드' }, parts = [];
  Object.keys(names).forEach(function (k) {
    var n = letters.reduce(function (a, m) { return a + (m[k] || 0); }, 0);
    if (!n) return;
    var label = names[k], qty = k === 'gold' ? fmtN(n) : '×' + n;
    if (mode === 'total') parts.push('<span class="gift-sum ' + k + '">' + DS.iconHtml(k === 'prot' ? 'item' : 'misc', k === 'gold' ? 'gold' : k === 'prot' ? 'prot' : 'ticket', { size: 30 }) + '<b>' + (k === 'ltk' ? '전설 영웅 모집권' : label) + '</b><strong>' + qty + '</strong></span>');
    else if (mode === 'receipt') parts.push(k === 'gold' ? qty + '골드' : label + ' ' + n + '장');
    else parts.push('<i class="' + k + '">' + (k === 'gold' ? '골드' : k === 'prot' ? '보호 부적' : label.split(' ')[0]) + ' ' + qty + '</i>');
  });
  letters.forEach(function (m) {      // 8.9.28: 장비 한 점
    var gr = m.gear && DS.gear(m.gear); if (!gr) return;
    if (mode === 'total') parts.push('<span class="gift-sum gear">' + DS.iconHtml('gear', m.gear, { size: 30 }) + '<b>' + esc(gr.name) + '</b><strong>×1</strong></span>');
    else if (mode === 'receipt') parts.push(gr.name);
    else parts.push('<i class="gear">' + esc(gr.name) + '</i>');
  });
  return parts.join(mode === 'receipt' ? ', ' : '');
}
DS.showGiftMail = function (done) {
  var s = G.save, letters = DS.giftInbox(s), pending = false;
  if (!letters.length) { if (done) done(); return null; }
  giftAutoN = 1;
  var o = overlay('<header class="sh"><h3>선물 우편</h3><b class="gift-count"></b></header><div class="sb giftmail"></div><div class="sfoot two"></div>', 'modal gmov');
  function draw() {
    var many = letters.length > 1, body = $('.sb', o);
    $('.gift-count', o).textContent = '받을 편지 ' + letters.length + '통';
    body.innerHTML = '<div class="gift-sums">' + giftSummary(letters, 'total') + '</div>' +
      letters.map(function (m, i) {
        return '<details class="letter"' + (i === 0 ? ' open' : '') + '><summary><span class="gm-env" aria-hidden="true"><i class="gm-flap"></i><i class="gm-seal"></i></span>' +
          '<span><b>' + esc(m.t) + '</b><small>' + giftSummary([m]) + '</small></span></summary><p>' + esc(m.b) + '</p>' +
          '<div><small>' + esc(m.from || '운영진') + ' 드림</small>' + (many ? '<button data-gmtake="' + m.id + '">이 편지만 받기</button>' : '') + '</div></details>';
      }).join('');
    $('.sfoot', o).innerHTML = '<button class="btn" data-close>나중에</button><button class="btn gold" aria-live="polite" ' + (many ? 'data-gmall>모두 받기 · ' + letters.length + '통' : 'data-gmtake="' + letters[0].id + '">선물 받기') + '</button>';
    body.scrollTop = 0; U.hydrate(body);
    $('.sh .nav-exit', o).disabled = false;
    pending = false;
  }
  draw(); A('open');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gmtake],[data-gmall]');
    if (!b || pending || !o.isConnected || G.save !== s) return;
    pending = true;
    var all = b.hasAttribute('data-gmall'), taken = DS.giftClaim(s, all ? letters.map(function (m) { return m.id; }) : [b.dataset.gmtake]);
    if (!taken.length) { o.close(); return; }
    U.persist(); A('coin'); DS.updateQuest();
    var receipt = giftSummary(taken, 'receipt');
    $$('.sh .nav-exit,.letter button,.sfoot button', o).forEach(function (btn) { btn.disabled = true; });
    b.classList.add('delivered');
    b.textContent = all ? taken.length + '통 모두 받았다' : receipt + (taken[0].gold ? '를' : '을') + ' 받았다';
    if (all && !U.calm()) $('.giftmail', o).classList.add('taken');
    setTimeout(function () {
      if (!o.isConnected) return;
      letters = DS.giftInbox(s);
      if (letters.length && G.save === s) draw();
      else { o.close(); if (all && G.save === s) toast(receipt, 2200); }
    }, 820);
  });
  o.onclose = function () { if (done) done(); };
  return o;
};
// 2.7.4 선물 우편: 봉투 단추(왼쪽 위, 받을 우편이 있을 때만) · 한 번은 저절로 열린다 — 다른 창 · 이야기 · 시나리오 · 싸움이 없을 때만
function giftQuiet() { var s = G.save; return !!(s && Array.isArray(s.pmail) && s.pmail.length && !G.quiet && !G.scn && !G.ending && !(G.sim && G.sim.combat) && !document.querySelector('#app .ov:not(.ghost)') && !(DS.cineBusy && DS.cineBusy()) && !!(G.zone && G.zone.town) && !coachOn()); }      // 마을에서만, 조작 안내(코치)가 떠 있지 않을 때
function coachOn() { var k = document.querySelector('.coach'); return !!(k && !k.hidden && k.offsetParent !== null && (k.textContent || '').trim()); }
var giftAutoN = 0;
function giftEarly() { var s = G.save; return !!(s && s.pmail && s.pmail.every(function (m) { var g = (DS.GIFT_MAIL || []).filter(function (x) { return x.id === m.id; })[0]; return g && (g.fresh || (g.all && m.nw === 1)); }) && !(s.cleared && s.cleared[1])); }      // 2.17.0: 모든 판에 가는 선물(all)도 새 판에서는 1번을 깬 뒤에 (2.16.1 에서 도입 바로 뒤에 우편이 떠 조작 안내를 가리던 것)      // 새로 시작한 판의 첫 우편은 1번을 깨고 마을에 돌아왔을 때 (도입 · 조작 안내 · 첫 걸음을 가리지 않게) — 그동안은 봉투 단추
DS.giftAuto = function () { if (giftAutoN > 0) return; if (giftEarly()) { setTimeout(DS.giftAuto, 4000); return; } if (!giftQuiet()) { if (G.save && G.save.pmail) setTimeout(DS.giftAuto, 2500); return; } giftAutoN = 1; DS.showGiftMail(null); };
setInterval(function () {
  var app = document.getElementById('app'); if (!app) return;
  if (DS.giftPrune) DS.giftPrune(G.save);      // 기한이 있는 편지
  var s = G.save, show = !!(s && Array.isArray(s.pmail) && s.pmail.length && G.running && !G.scn && !G.ending), b = document.getElementById('giftBtn');
  if (!show) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('button'); b.id = 'giftBtn'; b.className = 'giftbtn'; b.setAttribute('aria-label', '우편 받기'); b.innerHTML = '<i class="gb-env" aria-hidden="true"></i><span>우편</span><b class="num"></b>'; b.addEventListener('click', function () { A('tap'); if (!document.querySelector('.ov.gmov')) DS.showGiftMail(null); }); app.appendChild(b); }
  var n = String(s.pmail.length); if (b.querySelector('b').textContent !== n) b.querySelector('b').textContent = n;
  var tp = document.getElementById('top'), tb = tp && tp.offsetParent !== null ? Math.round(tp.getBoundingClientRect().bottom - app.getBoundingClientRect().top) + 6 : 0, tv = tb > 118 ? tb + 'px' : '';      // 보스 막대가 떠 위 띠가 길어지면 그 아래로 (목표 줄을 덮던 것)
  if (b.style.top !== tv) b.style.top = tv;
}, 700);
DS.showNews = function () {
  var s = G.save; if (DS.giftAuto) setTimeout(DS.giftAuto, 1500);      // 2.7.4: 선물 우편은 소식이 걷히고 다른 창이 없을 때 (다른 창을 가리지 않는다)
  if (!s || !s.news || !s.news.length) return;
  var list = s.news.slice(); s.news = []; U.persist(); A('coin');
  overlay('<div class="result"><p class="eyebrow">v' + DS.VERSION + '</p><h2>소식</h2><ul class="loot">' + list.map(function (l) { return '<li class="hl">' + esc(l) + '</li>'; }).join('') + '</ul>' +
    '<p class="dim">자세한 것은 메뉴 → 설정 → 공지사항에.</p><button class="btn gold wide" data-close>확인</button></div>', 'modal center');
};

// ───────── 메뉴 ─────────
var STAT = [['hp', 'HP'], ['mp', '마나'], ['atk', '공격'], ['def', '방어'], ['mag', '마공'], ['res', '마방']];
function famOf(cls) { var f = DS.CLASSES[cls].fam; return f && DS.FAMILY[f] ? f : null; }
// r16 person: 묶음과 합일 가문도 가문 이름으로 — 「로저스, 라니스터, 스카이워커 가문」, 「타르가르옌 가문」
function hsShort(cls) { var h = DS.flagHouse ? DS.flagHouse(G.save, cls) : ''; return String(h || '').replace(/ 가문$/, '') || DS.CLASSES[cls].name; }
function famHouses(f) { var F = DS.FAMILY[f]; return F ? F.members.map(hsShort).join(' · ') : ''; }
// 1.0.1: 그 가문이 든 합일 묶음의 이름 꼬리표 (「라니스터 대가문」). 없으면 빈칸
function fuTag(s, ch, cls) { var u = ch && DS.unionOf ? DS.unionOf(s, ch.id) : null; return u ? '<i class="fuu' + (cls ? ' ' + cls : '') + '">' + esc(DS.unionName(s, u)) + '</i>' : ''; }
// ── r12 screen: 깃발 창 · 「이 깃발을 들 사람」 시트 (규칙은 DS.hand · DS.bnPct · DS.cmdSpec) ──
function bnWhere() { return G.scn || (G.sim && G.sim.combat) ? 'battle' : G.zone && G.zone.town ? 'town' : 'field'; }
function flagPow(ch, who) { return DS.power(DS.cmdSpec(ch, ch.id === G.save.hero, who || null)); }      // r15: 전투력 = DS.power(유닛 사양)
// ── r15 power: 전투력 숫자 · 공훈 효과 꼬리표 · 전투력 내역 표 ──
function fmtN(n) { n = Math.round(n || 0); return (n < 0 ? '−' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function pwNum(n, cls) { return '<b class="pw num' + (cls ? ' ' + cls : '') + '">' + (n > 0 ? fmtN(n) : '—') + '</b>'; }
function pwBox(n, lab, cls) { return '<span class="pwb' + (cls ? ' ' + cls : '') + '"><small>' + (lab || '전투력') + '</small>' + pwNum(n) + '</span>'; }
function pwDelta(a, b) { var d = b - a; return '<span class="pwd"><i class="num">' + fmtN(a) + '</i> → <b class="num">' + fmtN(b) + '</b> <em class="num ' + (d > 0 ? 'up' : d < 0 ? 'dn' : '') + '">' + (d > 0 ? '+' : d < 0 ? '−' : '±') + fmtN(Math.abs(d)) + '</em></span>'; }
// 공훈 효과: 계급 이름은 그대로 두고, 옆에 실제 효과를 숫자로. follow = 따르는 자리(배율), 아니면 깃발 얹힘(%)
// 4.0.6: 등급과 공훈 단계표 — 지금 단계에 불이 들어오고, 효과를 숫자로
// r42: 사람의 사다리 — 등급 · 개인 단(단마다 받은 성장, 맹주는 필살기 표식). 공훈은 이제 가문의 것 (가문 창)
function rankBlock(who, merc, follow) {
  if (!who) return '';
  var g = Math.max(1, Math.min(5, Math.round(+who.g || (merc ? 1 : 3)))), G0 = DS.GRADES[g] || {}, L = DS.pL(who), t = DS.tierOfL(L);
  var gm = DS.bnGMul(who), gEff = (merc && G0.mul ? DS.chip('능력', '×' + G0.mul.toFixed(2), G0.mul > 1 ? 1 : G0.mul < 1 ? -1 : 0) : '') + DS.chip('가주일 때', '×' + gm.toFixed(2), gm > 1 ? 1 : gm < 1 ? -1 : 0);      // r45 ui 칩 · r44 등급 배율
  var h = '<div class="rkbox">';
  h += '<div class="rkhd"><span class="rkk">등급</span><b style="color:' + (G0.col || '#efe6d0') + '">' + esc(G0.name || '') + '</b><small class="schips">' + gEff + '</small></div>';
  h += '<ol class="rkl">' + DS.GRADES.slice(1).map(function (q, i) { var k = i + 1; return '<li class="' + (k === g ? 'on' : k < g ? 'past' : '') + '" style="--rc:' + q.col + '">' + esc(q.name) + '</li>'; }).join('') + '</ol>';
  h += '<div class="rkhd"><span class="rkk">단</span><b>' + t + '단 Lv' + DS.lvOfL(L) + '</b><small>' + esc((DS.ascOk(who) ? '11단 ' + DS.ASC[who.tk].t + '. 레벨 110까지. 한 레벨에 10단 전체만큼 경험치가 든다' : who.fz ? (L >= 100 ? '10단 Lv10. 가주면 성당에서 초월해 11단에 오른다' : who.fu3 ? '합일함. 레벨 100까지' : '8단 위. 레벨 100까지') : who.dx ? '大 가문의 가주. 합일 없이 7단 Lv10을 넘어 자란다' : L >= 70 ? '7단 Lv10. 가주면 성당에서 합일해 70을 넘는다' : '단이 오를 때마다 기질에 맞는 능력치가 오른다')) + '</small></div>';
  var lord = !!(DS.ultFor && DS.ultFor(G.save, who)), uv = {}; if (lord && DS.ULT && DS.ULT.vetP) DS.ULT.vetP.forEach(function (q) { uv[DS.tierOfL(q[0])] = q[1]; });      // 맹주: 5단 · 8단 = 필살기 +15%
  var pgl = DS.pgList ? DS.pgList(who) : [], st = DS.vetStars(L);
  h += '<ol class="rkl v t10' + (t >= 11 ? ' t11' : '') + '">' + (t >= 11 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).map(function (k) { var uu = uv[k], gg = k > 1 ? pgl[k - 2] : null, sk = lord && DS.ULT && DS.ULT.stars.indexOf((k - 1) * 10 + 1) >= 0; return '<li class="' + (k === t ? 'on' : k < t ? 'past' : '') + (uu || sk ? ' ult' : '') + '">' + k + '단' + (uu ? '<i class="rku">필살 +' + Math.round(uu * 100) + '%</i>' : '') + (sk ? '<i class="rku ust">✦</i>' : '') + (gg ? '<i class="rkg">' + esc(DS.pgText(gg)) + '</i>' : '') + '</li>'; }).join('') + '</ol>';
  if (DS.ULT && lord && st) h += '<p class="rkgs">' + esc('필살기 강화 ✦' + st + '. ✦마다 필살기 세기 +' + Math.round(DS.ULT.starP * 100) + '%, 충전 +' + Math.round(DS.ULT.starR * 100) + '%') + '</p>';
  return h + '</div>';
}
// r32: 필살기 칸 (사람 창). r36: 맹주만 · r38: 「타고난 필살기」 — 깨어나기 전에도 무엇인지 보인다 (흐리게, 「3번 시나리오를 깨면 깨어난다」). 고르기·바꾸기는 없다
function ultBlock(who) {      // 2.1.0: 누구나 하나씩 타고난다. 개인 5단에 깨어난다 (잠긴 칸은 흐리게). 쓰는 것은 조작하는 사람만
  var s = G.save; if (!who || !DS.ULT || !DS.ultFor) return '';
  var id = DS.ultFor(s, who), S = id && DS.SKILLS[id], on = !!(S && DS.ultAwake && DS.ultAwake(who)), lord = DS.ultHeroWho && DS.ultHeroWho(s) === who;
  if (!S) return '';
  var tag = S.cls && DS.CLASSES[S.cls] ? DS.CLASSES[S.cls].name + ' 몫' : '성격 몫';
  if (!on) return '<div class="ultbox inn lock"><span class="ulab">✦ 타고난 필살기</span><b>' + esc(S.name) + ' <i class="tg">' + esc(tag) + '</i></b><small class="ud">' + esc(S.desc) + '</small>' + (S.fl ? '<small class="uf">「' + esc(S.fl) + '」</small>' : '') +
    '<small class="uw lk">' + (U.svg ? U.svg('lock', 14) : '') + esc('개인 5단에 깨어난다. 지금 ' + DS.tierOfL(DS.pL(who)) + '단') + '</small></div>';
  var pw = DS.ultPow(who), rt = DS.ultRate(who), st = DS.pStars(who);
  return '<div class="ultbox inn"><span class="ulab">✦ 타고난 필살기</span><b>' + esc(S.name) + ' <i class="tg">' + esc(tag) + '</i></b><small class="ud">' + esc(S.desc) + '</small>' + (S.fl ? '<small class="uf">「' + esc(S.fl) + '」</small>' : '') +
    '<small class="uw">' + esc((lord ? '맹주의 것. ' : '가주로 서서 조작할 때 쓴다. ') + '싸우는 동안 게이지가 찬다. 직접 눌러야 쓴다. 8단에 오르면 세지고 9단, 10단, 레벨 100에 ✦ 강화가 붙는다' + (pw > 1.001 ? '. 세기 ×' + pw.toFixed(2) : '') + (rt > 1.001 ? ', 충전 ×' + rt.toFixed(2) : '') + (st ? ' (✦' + st + ')' : '')) + '</small></div>';
}
// r38: 깨어남 — 시나리오 3을 깬 뒤(또는 대를 이은 새 맹주가 처음) 한 번. 「타고난 필살기가 깨어났다」 + 이름·효과·내력
function ultRevealOpen() {
  var s = G.save, id = DS.heroUlt(s), S = id && DS.SKILLS[id], who = DS.ultHeroWho(s); if (!S || !who) return null;
  DS.ultRevealed(s); U.persist();
  var hc = s.chars[s.hero], nm = (hc && (hc.name || s.name)) || '맹주', tag = S.cls && DS.CLASSES[S.cls] ? DS.CLASSES[S.cls].name + ' 몫' : '성격 몫';
  var o = overlay('<div class="result ultrv"><p class="urk">' + esc(nm) + '</p><h2>타고난 필살기가 깨어났다</h2><div class="ultbox inn wake"><span class="ulab">타고난 필살기</span><b>' + esc(S.name) + ' <i class="tg">' + esc(tag) + '</i></b><small class="ud">' + esc(S.desc) + '</small>' + (S.fl ? '<small class="uf">「' + esc(S.fl) + '」</small>' : '') + '</div>' +
    '<p class="dim">' + esc('태어날 때부터 지니고 있던 것이다. 개인 5단에 깨어났다. 싸우는 동안 게이지가 차면 기술 줄 왼쪽 끝 ✦ 칸을 눌러 쓴다') + '</p><button class="btn wide gold" data-close>알았다</button></div>', 'modal center');
  A('star'); DS.refreshUnits();
  return o;
}
DS.ultRevealOpen = ultRevealOpen;
function vnBar(who) {      // r42: 사람의 경험치 막대 — 다음 레벨까지
  var L = DS.pL(who), cap = DS.pCap(who), e = +(who && who.exp) || 0, need = DS.expNeed(L);
  return '<div class="bar exp"><u style="width:' + (L >= cap ? 100 : Math.max(0, Math.min(100, e / need * 100))) + '%"></u></div><small class="fx2"><i class="nx">' + (L >= cap ? (cap < 100 ? '7단 Lv10. 합일을 기다린다' : '최고 레벨') : '다음 레벨까지 <b class="num">' + fmtN(Math.ceil(need - e)) + '</b>') + '</i></small>';
}
function pTier(who) { var L = DS.pL(who); return '<span class="ptier num">' + DS.tierOfL(L) + '단 <i>Lv' + DS.lvOfL(L) + '</i></span>'; }      // r42: 사람의 단 (사람 창 이름 옆)
function hFx(ch, follow) { if (!ch) return ''; var r = DS.hRank(ch); return '<i class="vtag">가문 공훈 ' + DS.hName(r) + '</i>' + (follow ? '<i class="fxt">가문원 ×' + DS.hMul(ch).toFixed(2) + '</i>' : '<i class="fxt">가주 +' + DS.hPct(ch) + '%</i>'); }
function natureRow(who) {
  var N = DS.mercNature ? DS.mercNature(who) : null; if (!N) return '';
  return '<dt>성격</dt><dd><b>' + esc(N.name) + '</b> <small class="dim">' + esc(N.desc) + '</small></dd>';
}
function vetFx(who, follow) { if (!who) return ''; return pTier(who).replace('ptier', 'ptier vtag'); }      // r42: 사람의 단
function gradeFx(who) { var g = DS.bnGrade(who); return g ? '<i class="fxt">등급 ' + DS.pctTxt(g) + '</i>' : ''; }
var PW_ROW = { base: '기본', gear: '장비와 강화', merit: '가문 공훈', grade: '등급', trait: '특성', native: '태생', tm: '기질', pg: '개인 성장', age: '노년과 비탄' };
function pwTable(pp) {
  if (!pp || !pp.rows) return '';
  var top = 1, h = '<table class="pwt"><tbody>';
  pp.rows.forEach(function (r) { if (r.k !== 'base') top = Math.max(top, Math.abs(r.n)); });
  pp.rows.forEach(function (r) {
    if (r.k === 'age' && !r.n) return;
    var w = r.k === 'base' ? 0 : Math.min(100, Math.abs(r.n) / top * 100);
    h += '<tr class="' + (r.k === 'base' ? 'base' : r.n < 0 ? 'neg' : !r.n ? 'zero' : '') + '"><th>' + (PW_ROW[r.k] || esc(r.lb || r.k)) + (r.t ? '<small>' + esc(r.t) + '</small>' : '') + '</th><td class="pb">' + (w ? '<i style="width:' + w.toFixed(1) + '%"></i>' : '') + '</td><td class="num">' + (r.k === 'base' ? '' : r.n > 0 ? '+' : r.n < 0 ? '−' : '') + fmtN(Math.abs(r.n)) + '</td></tr>';
  });
  return h + '<tr class="sum"><th>합계</th><td></td><td class="num">' + fmtN(pp.total) + '</td></tr></tbody></table>';
}

function kinFree(s) { return DS.mercsOf(s, s.hero).filter(function (m) { return !m.cast; }); }      // 빈 가문의 가주로 보낼 수 있는 어른 가문원
// 맹주 가문의 가문원 한 사람을 빈 가문의 가주로 보낸다: 빈 가문 고르기
function kinSend(mid, parent) {
  var s = G.save, m = mercById(mid); if (!m) return;
  var hs = DS.charList(s).filter(function (ch) { return DS.vacant(s, ch); });
  if (!hs.length) { A('cancel'); toast('빈 가문이 없다'); return; }
  var q = overlay('<div class="result bsendbox"><h2>' + esc(josa(m.ttl || m.n || '', '을를')) + ' 어느 가문의 가주로?</h2><p class="dim">그 가문의 병과를 받아 가주가 된다. 맹주 곁을 떠난다.</p><div class="bto">' +
    hs.map(function (ch) { var pw = DS.flagPower(s, ch, m); return '<button class="row bto1" data-bto="' + ch.id + '">' + crestH(ch, 22) + '<span class="tx"><b>' + esc(unitLabel(ch)) + '</b><small>가주로 세우면 전투력 ' + U.fmtN(pw) + '</small></span></button>'; }).join('') +
    '</div><button class="btn wide" data-close>그만둔다</button></div>', 'modal center');
  q.addEventListener('click', function (e) {
    var b = e.target.closest('[data-bto]'); if (!b) return;
    var chId = +b.dataset.bto, r = DS.hand(s, chId, mid, { where: bnWhere() });
    if (!r.ok) { A('cancel'); toast(r.why); return; }
    A('ok'); DS.rebuildParty(); DS.updateQuest(); U.persist(); q.close();
    toast(josa(m.ttl || m.n || '', '이가') + ' ' + unitLabel(s.chars[chId]) + '의 가주가 되었다', 2600);
    if (r.nf && DS.nfAsk) setTimeout(function () { DS.nfAsk({ k: 'm', id: mid }, null, '새 가주, 처음 이름 정하기 (무료)'); }, 250);
    if (parent && parent.isConnected && parent.draw) parent.draw();
  });
  return q;
}
DS.kinSendOpen = kinSend;
// 2.6.0 가주 세우기 한 번: 가문 chId 의 가주를 mid 로 (규칙 DS.hand). 막사 줄 · 가문 창 · 고르기 창이 함께 쓴다. 돌려주는 것: 바로 바뀌었으면 true (태생이 달라 물어보는 중이면 false — 답하면 after 를 부른다)
function seatNow(chId, mid, after) {
  if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return false; }
  var pm = mercById(mid), pch = G.save.chars[chId]; if (!pm || !pch) return false;
  var go = function () {
    var r = DS.hand(G.save, chId, mid, { where: bnWhere() });
    if (!r.ok) { A('cancel'); toast(r.why); return false; }
    A('ok'); if (DS.rebuildParty && !busy()) DS.rebuildParty(); DS.updateQuest(); U.persist();
    var nm = pm.ttl || pm.n || ''; if (nm) toast(josa(nm, '이가') + ' ' + unitLabel(pch) + '의 가주가 되었다', 2600);
    if (r.nf && DS.nfAsk) setTimeout(function () { DS.nfAsk({ k: 'm', id: mid }, null, '새 가주, 처음 이름 정하기 (무료)'); }, 250);      // r32: 처음 가주가 된 이
    return true;
  };
  if (pm.sb && DS.bnNative && !DS.bnNative(pch.cls, pm)) { natAsk(pch, pm, function () { if (go() && after) after(); }); return false; }      // r27: 태생이 다르면 한 번 묻는다
  return go();
}
// 이 가문의 가주: 막사의 같은 병과와 맞바꾸기 · 빈 가문이면 맹주 가문의 어른 가문원(아이)을 보낸다 (규칙 DS.hand)
function bnPick(chId, parent) {
  var cmpId = 0;      // r16 person: 겹쳐 볼 후보
  var o = sheet('이 가문의 가주', function () {
    var s = G.save, ch = s.chars[chId], cur = DS.bearer(s, ch), html = '', w = bnWhere();
    if (!ch) return '';
    var base = cur ? flagPow(ch, cur) : 0, pool = DS.sbOf(s, chId).concat(cur ? [] : kinFree(s));
    var list = pool.map(function (m) { var p = flagPow(ch, m); return { m: m, p: p, d: p - base, kin: !m.sb }; }).sort(function (a, b) { return (a.kin ? 1 : 0) - (b.kin ? 1 : 0) || b.d - a.d || DS.pL(b.m) - DS.pL(a.m); });
    html += '<div class="pkhd"><span><b>' + crestH(ch, 18) + esc(unitLabel(ch)) + '</b><small>' + esc(DS.houseTitle(s, ch).sub.trim()) + '</small></span>' + pwBox(base, '지금 전투력') + '</div>';
    html += '<p class="hint sm">' + (cur ? '막사의 같은 병과와 자리를 바꾼다. 물러난 가주는 막사로 간다.' : '빈 가문이다. 맹주의 어른 아이를 보내면 이 가문의 병과를 받아 가주가 된다.') + '</p>';
    var cand = cmpId ? mercById(cmpId) : null; if (cand === cur) cand = null;
    html += pickRadar({ k: 'bear', ch: ch }, cur, cand);
    if (cur) html += '<div class="row merc now pk" data-info="' + cur.id + '">' + mercChip(cur, null) + '<span class="pkv">' + natTag(ch, cur) + '<em class="bp' + (DS.bnPct(cur, ch) < 0 ? ' neg' : '') + '">' + DS.pctTxt(DS.bnPct(cur, ch)) + '</em><small>지금 가주, ' + lv(DS.pL(cur)) + '</small></span></div>';
    list.forEach(function (x) {
      var m = x.m, at = x.kin ? '맹주 가문원' : '막사';
      html += '<div class="row merc pk" data-info="' + m.id + '">' + mercChip(m, null) + '<span class="pkv">' + (x.kin ? '<i class="nat ok">가문 병과를 받는다</i>' : natTag(ch, m)) + '<em class="bp' + (DS.bnPct(m, ch) < 0 ? ' neg' : '') + '">' + DS.pctTxt(DS.bnPct(m, ch)) + '</em><small>' + esc(at) + ', ' + lv(DS.pL(m)) + '</small></span><button class="btn small gold" data-bnto="' + m.id + '"' + (w === 'battle' ? ' disabled' : '') + '>' + (cur ? '교체' : x.kin ? '보내기' : '가주로') + '</button><p class="ms pwl">' + (cur ? pwDelta(base, x.p) : '<span class="pwd"><b class="num">' + fmtN(x.p) + '</b></span>') + cmpBtn(m.id, cmpId) + '</p></div>';
    });
    if (!list.length) html += '<p class="hint">' + (cur ? '막사에 같은 병과가 없다. 영웅관에서 모집하면 올 수 있다' : '보낼 사람이 없다. 영웅관에서 모집하거나 맹주의 아이가 자라길 기다린다') + '</p>';
    return html;
  }, 'sub');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-bnto]'), inf = e.target.closest('[data-info]'), cb = e.target.closest('[data-cmp2]');
    if (cb) { cmpId = +cb.dataset.cmp2 === cmpId ? 0 : +cb.dataset.cmp2; A('tap'); o.draw(); return; }
    if (!b) { if (inf) { A('tap'); mercInfo(+inf.dataset.info, o); } return; }
    if (seatNow(chId, +b.dataset.bnto, function () { o.close(); })) o.close();
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
  return o;
}
DS.bnPickOpen = bnPick;
// r27 태생 병과: 후보 줄의 작은 꼬리표 · 태생이 다른 가주를 세우기 전의 확인 창
function natTag(ch, m) { if (!DS.bnNative || !m || !m.type) return ''; var ok = DS.bnNative(ch.cls, m); return '<i class="nat ' + (ok ? 'ok' : 'no') + '">' + (ok ? '태생 맞음' : '태생 다름') + '</i>'; }
function natAsk(ch, m, yes) {
  var nm = m.ttl || m.n || DS.MERCS[m.type].name, nat = DS.nativeName(m), cn = unitLabel(ch);
  var q = overlay('<div class="result natask"><h2>태생 병과가 다르다</h2><p>' + gfM(m, 3, 'l') + '</p><p><b>' + esc(nm) + '(' + esc(nat) + ')</b>' + esc(josa(nm, '은는').slice(nm.length)) + ' ' + esc(cn) + '의 기술을 제 능력치로 쓴다. 몸이 맞지 않아 능력치가 조금 줄어든다.</p><p class="dim">그래도 가주로 세울까?</p>' +
    '<button class="btn gold wide" id="yesNat">세운다</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  $('#yesNat', q).addEventListener('click', function () { q.close(); yes(); });
  return q;
}
DS.natAsk = natAsk;
// 이 깃발을 들었던 이: 깃발을 든 채 잠든 사람(가계도의 d.fb) + 추모 기록(f.f)
function flagPast(ch) {
  var s = G.save, out = [], seen = {}, P = s.lin && s.lin.P || {};
  for (var k in P) { var p = P[k]; if (p && p.d && +p.d.fb === ch.id) { seen[p.n] = 1; out.push({ n: DS.linName ? lgTry(function () { return DS.linName(s, p.id); }) || p.n : p.n, at: p.d.at || '', why: '잠듦' }); } }
  (s.fallen || []).forEach(function (f) { if (f && +f.f === ch.id && f.h !== 0 && !seen[f.n] && DS.bearsFlag) { seen[f.n] = 1; out.push({ n: f.n, at: f.at || '', why: '쓰러짐' }); } });
  return out.slice(-12).reverse();
}
// 합일 조건 진행: ■■□ (7단 Lv10 가문 수 / 셋). 묶음에 들었으면 그 이름
function fuseLine(s, ch) {      // r42: 그 가문 가주의 합일 (사람 셋)
  var C = DS.CLASSES[ch.cls], b = ch.id === s.hero ? DS.heroPs(s) : DS.bearer(s, ch); if (C.master || !DS.fuseProg || !b) return '';
  if (DS.ascOk(b)) return '<p class="fzl asz"><i>11단</i><small>' + esc(DS.ASC[b.tk].t) + '. 셋이 하나가 되었다. 레벨 110까지</small></p>';      // 2.28.0
  if (b.fz) return b.fu3 ? '<p class="fzl"><i>합일</i><small>가주가 합일했다. 레벨 100까지</small></p>' : '<p class="fzl"><i>大 가문</i><small>합일 없이 8단에 올랐다. 레벨 100까지</small></p>';
  if (b.dx) return '<p class="fzl"><i>大 가문</i><small>이번 세대에 합일한 가문. 가주는 합일 없이 7단 Lv10을 넘어 8단으로 자란다</small></p>';      // 2.6.4
  var L = DS.pL(b), P = DS.fuseProg(s), ok = P.n, n = P.of, near = L >= DS.FUSE_MIN || DS.FUSE_MIN - L <= FUSE_NEAR; if (!P.can || (!near && !ok)) return '';
  var box = ''; for (var i = 0; i < n; i++) box += i < ok ? '■' : '□';
  return '<p class="fzl"><i>합일 조건</i><b class="fzb" aria-label="' + ok + ' / ' + n + '">' + box + '</b><small>7단 Lv10 가주 ' + ok + '/' + n + '</small></p>';
}
// r42: 가문 공훈 칸 — 표식 · 계급 · 효과 · 다음 계급까지 막대
function hMeritBox(ch) {
  var r = DS.hRank(ch), nx = DS.hNext(ch), x = +(ch.hx || 0);
  return '<div class="hmbox">' + (DS.vetBadge ? DS.vetBadge(r) : '') + '<b>가문 공훈 ' + esc(DS.hName(r)) + '</b><small class="schips">' + DS.chip('가주', '+' + DS.hPct(ch) + '%', DS.hPct(ch) > 0 ? 1 : 0) + (ch.id === G.save.hero ? DS.chip('가문원', '×' + DS.hMul(ch).toFixed(2), DS.hMul(ch) > 1 ? 1 : 0) : '') + '</small>' +
    '<div class="bar exp hm"><u style="width:' + (nx ? Math.max(0, Math.min(100, (x - nx.from) / (nx.at - nx.from) * 100)) : 100) + '%"></u></div><small class="fx2"><i class="nx">' + (nx ? '다음 ' + esc(nx.name) + ' <b class="num">' + fmtN(Math.ceil(nx.at - x)) + '</b>' : '가장 높은 계급') + '</i></small></div>';
}
// 가문 창 (r46 sheet): 머리(초상 · 가문 · 처지 · 공훈 · 가주의 단 · 가문 전투력) → 막대(HP · 마나 · 경험치 · 공훈) → 가주(빈 가문이면 채우는 길) → 가문원 또는 막사의 같은 병과 → 능력치 막대 → 장비 → 기술 → 접힌 「자세히」
function pRow(attr, spr, name, g, sub, right, cls) { return '<div class="row pr2' + (cls ? ' ' + cls : '') + '" ' + attr + '>' + spr + '<div class="tx"><b>' + name + ' ' + gbadge(g) + '</b><small class="msub">' + sub + '</small></div>' + (right ? '<span class="pra">' + right + '</span>' : '') + '</div>'; }
function charSheet(id, parent) {
  var o = sheet('가문', function () {
    var s = G.save, ch = s.chars[id]; if (!ch) return '';
    var c = DS.CLASSES[ch.cls], hero = id === s.hero, bw = hero ? (ch.vac ? null : ch.ps) : DS.bearer(s, ch), inP = s.party.indexOf(ch.id) >= 0, vacH = !hero && !bw, w = bnWhere();
    var seat = hero ? { k: 'hero', ch: ch } : { k: 'bear', ch: ch }, u = null; if (bw) { try { u = seatSpec(seat, bw); } catch (x) { u = null; } }
    var r = DS.hRank(ch), st = ch.down ? ['dn', '쓰러짐'] : vacH ? ['dn', '빈 가문'] : inP ? ['ok', '싸운다'] : ['', '쉰다'];
    var tags = '<i class="rtag s-' + st[0] + '">' + st[1] + '</i><i class="ctag">' + esc(c.name) + '</i><i class="ctag mr">' + (DS.vetBadge ? DS.vetBadge(r) : '') + esc(DS.hName(r)) + '</i>' + (hero ? '<i class="tg">맹주</i>' : '') + fuTag(s, ch);
    var bt = bw && c.tiers ? DS.tierOfL(DS.pL(bw)) : 0, sub = bt ? bt + '단 ' + DS.tierName(ch.cls, bt, bw.tk) : '';      // 큰 이름 바로 밑에 작게 「1단 파이터」 (꼬리표로 한 번 더 적던 것은 뺐다)
    var html = sheetHead({ wm: hero ? ch.ps : bw, sub: sub, spr: bw && !hero ? mercSpr(bw, 4) : charSpr(ch, 4), g: DS.gradeOfCh(s, ch), lord: hero, who: hero ? 'c' + ch.id : bw ? 'm' + bw.id : '', fc: DS.FLAG[ch.cls] || '#f6cf57', name: crestH(ch, 22) + esc(bw ? (hero ? DS.charName(ch) : bw.ttl || bw.n) : c.name + ' 빈자리'), tags: tags, lv: bw, pow: bw ? DS.cardPower(s, ch) : null, powLab: '가문 전투력', cls: 'hs2' + (vacH ? ' vac' : '') });
    html += gearSlots(ch);      // 2.2.0: 장비는 머리에 (누르면 고르기)
    if (bw) html += hero && inP ? '<div class="duty in so"><span><b>출전</b><small>' + (DS.ascSolo(s) ? '11단은 혼자 나간다' : '맹주는 늘 나간다') + '</small></span></div>' : inP ? '<div class="duty in so"><span><b>출전</b><small>' + (DS.ascSolo(s) ? '11단은 혼자 싸운다' : '맹주와 함께 싸운다') + '</small></span><button class="btn small" data-sotg="1"' + (w === 'battle' ? ' disabled' : '') + '>쉬기</button></div>' :
      '<div class="duty so"><span><b>쉰다</b><small>싸우지 않는다. 경험치 ' + Math.round((DS.BAL.sortieExp || 0) * 100) + '%</small></span><button class="btn small gold" data-sotg="1"' + (w === 'battle' ? ' disabled' : '') + '>출전</button></div>';      // 2.2.8: 출전 · 쉬기
    html += vitBars(u, hero ? ch.hp : bw && bw.hp, ch.mp, bw, meritBar(ch)) + fuseLine(s, ch);
    // 가주
    var sbs = hero ? [] : DS.sbOf(s, ch.id), nk = kinFree(s).length;
    if (hero) html += '<h4>가주</h4>' + (bw ? pRow('data-hinfo="1"', gfC(ch, 2), esc(DS.charName(ch)), bw.g || 3, '<i class="mlv">' + lv(DS.pL(bw)) + '</i><i class="tg">맹주</i>' + agTag(ch), '<i class="go" aria-hidden="true">›</i>') : '<p class="hint">맹주의 자리가 비었다. 누가 이을지 고른다</p>');
    else if (bw) {
      var own = bw.cast && DS.castFlag(s, bw.cast) === ch;
      html += '<h4>가주</h4>' + pRow('data-info="' + bw.id + '"', gfM(bw, 2), esc(bw.ttl || bw.n || '') + (bw.cast && !own ? ' <i class="own">' + esc(DS.castHouse(bw.cast)) + '</i>' : ''), bw.g, '<i class="mlv">' + lv(DS.pL(bw)) + '</i>' + (bw.t && DS.TRAITS[bw.t] ? '<i class="mtr">' + esc(DS.TRAITS[bw.t].name) + '</i>' : '') + agTag(bw), '<i class="go" aria-hidden="true">›</i>');      // 2.6.0: 「교체」는 아래 막사 줄에서 바로 (같은 목록을 다른 창에 또 띄우지 않는다)
    } else {
      html += '<div class="vf2"><p><b>가주가 없다.</b> 레벨과 단도 사라졌다. 이 가문은 싸우지 않는다.</p><p class="hint sm">' + (sbs.length ? '막사의 ' + esc(c.name) + ' ' + sbs.length + '명 가운데 한 사람이 싸움이 끝나면 잇는다.' : '막사에 ' + esc(josa(c.name, '이가')) + ' 오면 저절로 가주가 된다.' + (nk ? ' 맹주의 어른 아이를 보낼 수도 있다.' : '')) + '</p><div class="btns">' +
        '<button class="btn small gold" data-gohall="1"' + (w === 'battle' ? ' disabled' : '') + '>영웅관</button>' + (nk ? '<button class="btn small gold" data-bn="pick"' + (w === 'battle' ? ' disabled' : '') + '>아이 보내기 <b class="num">' + nk + '</b></button>' : '') + '</div></div>';
    }
    // 가문원 (맹주 가문) · 막사의 같은 병과 (다른 가문)
    if (hero) {
      var kin = DS.mercsOf(s, ch.id), nEmp = DS.bnEmpty(s).length;
      html += '<h4>가문원 <i class="own">' + kin.length + '명, 함께 싸운다</i></h4>';
      kin.forEach(function (m) { html += pRow('data-info="' + m.id + '"', gfM(m, 2), esc(m.n || ''), m.g, '<i class="mlv">' + lv(DS.pL(m)) + '</i>' + agTag(m), pwNum(DS.power(DS.mercSpec(ch, m)), 'sm') + (nEmp && !m.cast ? '<button class="btn small gold" data-kinsend="' + m.id + '">보내기</button>' : '')); });
      if (!kin.length) html += '<p class="hint dimh">아직 없다. 맹주의 아이가 열다섯이 되면 함께 싸운다</p>';
      else if (nEmp) html += '<p class="hint sm">빈 가문의 가주로 보낼 수 있다. 그 가문의 병과를 받는다</p>';
    } else if (bw) {
      html += '<h4>막사 <i class="own">같은 병과 ' + sbs.length + '명</i></h4>';
      var bwP = DS.flagPower(s, ch, bw);
      sbs.forEach(function (m) { var mp = DS.flagPower(s, ch, m), md = mp - bwP; html += pRow('data-info="' + m.id + '"', gfM(m, 2), esc(m.n || ''), m.g, '<i class="mlv">' + lv(DS.pL(m)) + '</i>' + agTag(m), pwNum(mp, 'sm') + (md ? '<em class="pwdd ' + (md > 0 ? 'up' : 'dn') + ' num">' + (md > 0 ? '+' : '−') + fmtN(Math.abs(md)) + '</em>' : '') + '<button class="btn small' + (md > 0 ? ' gold' : '') + '" data-sbup="' + m.id + '"' + (w === 'battle' ? ' disabled' : '') + '>가주로</button>', 'sb2'); });
      html += sbs.length ? '<p class="hint sm">가주가 떠나면 가장 나은 이가 저절로 잇는다</p>' : '<p class="hint dimh">없다. 가주가 떠나면 빈 가문이 된다 <button class="lnk" data-gohall="1">영웅관</button></p>';
    }
    if (bw) html += '<h4>능력치</h4>' + statBars(seat, bw);
    var t = DS.tierOfL(ch.L), skl = bw && DS.ascOk(bw) ? DS.charSkills(ch).map(function (k) { return [k, 1]; }) : c.skills, nHas = skl.filter(function (sk) { return t >= sk[1]; }).length;      // 7.4.0: 11단은 실제로 쓰는 기술을 모두 보인다
    var weapon = DS.gear(ch.w), asura = DS.asura && weapon && (weapon.core === DS.asura.id || weapon.core === DS.asura.trueId);
    var unique = bw && DS.secondInfo(bw.wi);
    var auto = unique ? ['2단 고유기 · ' + unique.name + (DS.tierOfL(DS.pL(bw)) >= 2 ? ' (자동)' : ' (잠김)')] : [];
    var kinArt = bw && DS.kinArtOf(s, ch.id===s.hero?ch.pid:bw.pid);
    if (kinArt) auto.push('핏줄 고유기 · '+kinArt.name+' (자동)');
    if (asura) auto.unshift('무기 필살기 · '+DS.SKILLS[weapon.fx.ult].name);
    html += foldBtn('csk', '기술 ' + nHas + (skl.length > nHas ? ' <i class="own">/ ' + skl.length + '</i>' : ''), pills(auto.concat(skl.filter(function (sk) { return t >= sk[1]; }).map(function (sk) { return DS.SKILLS[sk[0]].name; }))) || '없음');
    if (FOLD.csk) {
      if (unique) html += DS.secondCard(bw.wi, bw);
      if (kinArt) html += DS.kinCard(kinArt,DS.pL(bw));
      if (asura) html += '<button class="btn small" data-asura-watch>'+esc(DS.SKILLS[weapon.fx.ult].name)+' · 필살기 보기</button>';
      skl.forEach(function (sk) {
        var S = DS.SKILLS[sk[0]], has = t >= sk[1];
        html += '<div class="row sk' + (has ? '' : ' dim') + '"><div class="tx"><b>' + S.name + ' <span class="skc"><i>마나 ' + DS.skMp(S) + '</i>' + (S.tick || S.cd ? '<i>재사용 ' + (Math.round(Math.max(S.cd || 0, S.tick / DS.TICK.regen) * 10) / 10) + '초</i>' : '') + '</span>' + (has ? '' : ' <i class="tg">' + sk[1] + '단</i>') + ((ch.asK || []).indexOf(sk[0]) >= 0 ? ' <i class="tg">선대의 기술</i>' : '') + '</b><small>' + S.desc + '</small></div></div>';
      });
      if (c.passive) html += '<div class="row sk"><div class="tx"><b>' + DS.PASSIVES[c.passive].name + ' <i class="own">특성</i></b><small>' + DS.PASSIVES[c.passive].desc + '</small></div></div>';
    }
    var past = hero ? [] : flagPast(ch);
    html += foldBtn('cmore', '자세히', '공훈, 전투력 내역' + (hero ? '' : ', 옛 가주 ' + past.length + '명'));
    if (FOLD.cmore) {
      html += '<div class="fold-in pmore">' + hMeritBox(ch) + (bw ? '<h4>전투력 내역</h4>' + pwTable(DS.powerParts(s, ch, bw)) : '');
      if (!hero) { html += '<h4>옛 가주 <i class="own">' + past.length + '명</i></h4>'; past.forEach(function (x) { html += '<div class="row past"><div class="tx"><b>' + esc(x.n) + '</b><small>' + pills([x.why, x.at]) + '</small></div></div>'; }); if (!past.length) html += '<p class="hint dimh">없다</p>'; }
      html += '</div>';
    }
    return '<div class="cs2">' + html + '</div>';
  });
  o.addEventListener('click', function (e) {
    var s = G.save, ch = s.chars[id];
    if (e.target.closest('[data-asura-watch]')) { DS.asura.preview(DS.gear(ch.w).core===DS.asura.trueId); return; }
    var bnb = e.target.closest('[data-bn]');
    if (bnb) { if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return; } A('tap'); bnPick(id, o); return; }
    var hb = e.target.closest('[data-gohall]'); if (hb) { if (DS.townBusy && DS.townBusy()) { A('cancel'); toast(DS.townWorkWhy(), 2600); return; } A('tap'); mercShop(); return; }
    var sbu = e.target.closest('[data-sbup]'); if (sbu) { if (seatNow(id, +sbu.dataset.sbup, function () { if (o.isConnected) o.draw(); })) o.draw(); return; }
    if (e.target.closest('[data-sotg]')) { if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return; } var rt = DS.sortieToggle(s, id); if (!rt.ok) { A('cancel'); toast(rt.why); return; } A('ok'); toast(sortieMsg(rt), 2600); DS.rebuildParty(); DS.updateQuest(); U.persist(); o.draw(); return; }      // 2.2.8
    var ks = e.target.closest('[data-kinsend]'); if (ks) { if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return; } A('tap'); kinSend(+ks.dataset.kinsend, o); return; }
    if (e.target.closest('[data-hinfo]')) { A('tap'); heroInfo(o); return; }
    if (gearSlotClick(e, id, o)) return;      // 2.2.0: 머리의 장비 칸
    if (cmdGearClick(e, id, o)) return;      // r4 forge (강화·바로 장착) — data-info 보다 먼저
    var inf = e.target.closest('[data-info]'); if (inf) { A('tap'); mercInfo(+inf.dataset.info, o); return; }
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
}
// 부대: 깃발별로 묶어, 합일(전원 7단 Lv10)까지 얼마나 남았는지 보여 준다
var FUSE_NEAR = 20;      // r8 menus (newbie 3): 「합일까지 N레벨」은 이만큼 가까워졌을 때만 보인다
// 현상 수배 게시판 (기획팀 DS.bountyList — 20번 뒤 합일 준비 구간). 없으면 아무것도 그리지 않는다.
function bounties() { var l = null; if (DS.bountyList) { try { l = DS.bountyList(G.save); } catch (x) { l = null; } } return l instanceof Array ? l : []; }
var BKIND = { hunt: '사냥', elite: '정예', sweep: '출몰' };
function bountyBoard() {
  var l = bounties(); if (!l.length) return '';
  var cur = G.hunt && G.hunt.id;
  var sh = null; if (DS.bountyShard) { try { sh = DS.bountyShard(G.save); } catch (x) { sh = null; } }
  return '<h4 class="fam">현상 수배 <i class="own">' + (sh && sh.need ? '깃술 조각 ' + (sh.have || 0) + ' / ' + sh.need + (sh.next ? ' → ' + esc(sh.next) : '') : '경험치는 그대로, 골드, 모집권, 장비') + '</i></h4><div class="bty">' + l.map(function (b) {
    var p = b.need ? Math.min(100, (b.have || 0) / b.need * 100) : 0;
    var mob = b.kind !== 'sweep' && DS.ENEMIES[b.type], story = mob ? DS.warrantNote(b.kind, b.type, b.need)[0] : b.line;
    var art = mob ? '<i class="btArt" aria-hidden="true">' + sprTag(DS.foeLook(b.type, b.zone).s, '', 2) + '</i>' : '';
    return '<div class="row bt' + (b.done ? ' done' : '') + (cur === b.id ? ' on' : '') + '"><div class="tx">' + art + '<b><i class="bk k-' + esc(b.kind || '') + '">' + (BKIND[b.kind] || '수배') + '</i>' + esc(b.title || '') + '</b>' +
      (story && !b.done ? '<small class="llore">' + esc(story) + '</small>' : '') +
      '<small>' + esc(b.zoneName || (DS.ZONES[b.zone] ? DS.ZONES[b.zone].name : '')) + (b.need ? ' · <b class="num">' + (b.kind === 'elite' ? '우두머리 ' : '') + (b.have || 0) + ' / ' + b.need + '</b>' : '') + (b.reward ? ', ' + esc(b.reward) : '') + '</small>' +
      (b.need && !b.done ? '<i class="bar exp"><u style="width:' + p + '%"></u></i>' : '') + '</div>' +
      (b.done ? '<span class="why">달성</span>' : '<button class="btn small' + (cur === b.id ? '' : ' gold') + '" data-bty="' + esc(b.id) + '">' + (cur === b.id ? '안내 중' : '길 안내') + '</button>') + '</div>';
  }).join('') + '</div>';
}
// r8 menus (ux 1·7, trim 2): 달력 · 가문 · N대째 줄을 한 줄로. 초반(시나리오 셋을 깨기 전·첫 해·가문에 적힌 일이 없을 때)에는 열리지 않는다.
function clearedN(s) { var n = 0, k; for (k in s.cleared || {}) if (s.cleared[k]) n++; return n; }
function partyMeta(s, top) {
  var c = agCal(), eg = !!(DS.egOn && DS.egPartyRow && DS.egOn(s)), lin = lgOn();
  if (!(clearedN(s) >= 3 || (c && c.yr >= 2) || eg || (lin && lgEvents().length > 0))) return '';
  var egT = '', egRow = '';
  if (eg) {      // 장이 도는 동안에는 「2대째의 장 3 / 30」 한 마디로, 「다음 세대의 장」 단추가 있을 때(맺음 직후)는 그 줄 그대로
    var er = DS.egPartyRow(s) || '', m = DS.egActive && DS.egActive(s) ? /<b>([\s\S]*?)<\/b>/.exec(er) : null;
    egT = m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
    if (!egT) egRow = er;
  }
  if (top) return egRow;      // 맺음 직후의 「다음 세대의 장」 단추 줄만은 명단 위에 (그때만 보인다)
  var head = [egT, c ? agCalText(c) : ''].filter(Boolean).map(esc).join(', '), row = lin ? lgPartyRow() : '', hook = '<div class="tx"><b>';
  if (row && head && row.indexOf(hook) >= 0) row = row.replace(hook, hook + '<i class="pcal">' + head + '</i> ').replace('class="row lgentry', 'class="row lgentry pmeta');
  else row = (egT ? DS.egPartyRow(s) : '') + agCalRow() + row;      // 가문 줄의 모양이 바뀌었으면 합치지 않고 예전처럼
  return row;
}
// 현상 수배: 접힌 한 줄 (펼치면 게시판)
function bountyFold() {
  var l = bounties(); if (!l.length) return '';
  var cur = G.hunt && G.hunt.id, done = l.filter(function (b) { return b.done; }).length;
  var sub = l.map(function (b) { return (BKIND[b.kind] || '수배') + (b.done ? ' 달성' : b.need ? ' ' + (b.have || 0) + '/' + b.need : ''); }).join(', ');
  return foldBtn('bty', '현상 수배 ' + l.length + (done ? ' <em class="ok">달성 ' + done + '</em>' : '') + (cur && l.some(function (b) { return b.id === cur; }) ? ' <em>안내 중</em>' : ''), esc(sub)) + (FOLD.bty ? bountyBoard() : '');
}
// ── r20 house: 가문 한눈에 — 맹주 가문 한 칸(가로 꽉) + 나머지 아홉 가문 3×3. 칸을 누르면 가문 창(charSheet) ──
function crestH(ch, sz) { return DS.houseCrestOf && ch ? DS.houseCrestOf(G.save, ch, sz || 18) : ''; }      // r20 house: 그 가문의 문장 (대장 가문은 왕관)
// 병과는 어디서나 같은 이름으로 찾는다. 가문 이름은 가계도와 서사에 남긴다.
function unitLabel(ch, cls) { var c = DS.CLASSES[cls || (ch && ch.cls)]; return c ? c.name : '병과 미정'; }
function hgMeta(s, ch) {
  var hero = ch.id === s.hero, b = hero ? (ch.vac ? null : ch.ps) : DS.bearer(s, ch), pi = s.party.indexOf(ch.id), n = (b ? 1 : 0) + DS.mercsOf(s, ch.id).length;
  return { hero: hero, b: b, pi: pi, n: n, pw: DS.cardPower(s, ch), bn: hero ? DS.charName(ch) : b ? (b.ttl || b.n || '') : '', sb: DS.sbOf(s, ch.id).length };
}
// 2.2.2 가주 카드: 가문은 곧 그 가주 — 큰 초상(등급 테) · 이름 · 가문(작게) · 단/Lv 알약 · 경험치 막대 · 전투력. 공훈 계급은 오른쪽 위 작은 표식만
function pFrac(w) { var L = DS.pL(w), cap = DS.pCap(w); return L >= cap ? 1 : Math.max(0, Math.min(1, (+w.exp || 0) / DS.expNeed(L))); }
function lvPill(L, cls) { return '<i class="hkp num' + (cls ? ' ' + cls : '') + '">' + DS.tierOfL(L) + '단 <b>Lv' + DS.lvOfL(L) + '</b></i>'; }
function xpBar(f, cls) { return '<i class="hkb' + (cls ? ' ' + cls : '') + '"><u style="width:' + Math.round(Math.max(0, Math.min(1, f)) * 1000) / 10 + '%"></u></i>'; }
function hgCell(s, ch, cls) {
  if (!ch && DS.fzShut && DS.fzShut(s, cls)) {      // 2.2.9: 합일로 잠든 가문 (다음 세대에 다시)
    var zf = s.fzShut[cls] || {};
    return '<button class="hk none fzs" data-hgnone="' + cls + '" style="--fc:' + (DS.FLAG[cls] || '#c9a96a') + '"><span class="hkh">' + DS.houseCrest(cls, 14) + '<small>' + esc(unitLabel(null, cls)) + '</small></span><span class="hkf"><i class="hkz" aria-hidden="true"></i></span><b class="hkn">합일로 잠듦</b><small class="hkv">다음 세대에 다시</small></button>';
  }
  if (!ch) {      // 아직 없는 가문
    if (DS.fzWoke && DS.fzWoke(s, cls)) return '<button class="hk none fzw" data-hgnone="' + cls + '" style="--fc:' + (DS.FLAG[cls] || '#c9a96a') + '"><span class="hkh">' + DS.houseCrest(cls, 14) + '<small>' + esc(unitLabel(null, cls)) + '</small></span><span class="hkf"><i class="hkq">?</i></span><b class="hkn">깨어난 가문</b><small class="hkv">영웅관에서 다시 연다</small></button>';      // 2.2.9: 세대가 바뀌어 깨어났다
    return '<button class="hk none" data-hgnone="' + cls + '" style="--fc:' + (DS.FLAG[cls] || '#c9a96a') + '"><span class="hkh">' + DS.houseCrest(cls, 14) + '<small>' + esc(unitLabel(null, cls)) + '</small></span><small class="hkv">미모집</small></button>';      // 2.2.4: 가문은 영웅관에서만 연다
  }
  var m = hgMeta(s, ch), b = m.b, L = b ? DS.pL(b) : ch.L, rk = DS.hRank(ch), dn = !!ch.down;
  var st = (m.hero ? ' lord' : '') + (dn ? ' down' : '') + (b ? '' : ' vac') + (m.pi >= 0 ? ' in' : b && !dn ? ' rest' : '');
  var ae = dn ? null : m.hero ? ch : b, ai = ae ? agInfo(ae) : null, ag = ai && ai.old && !ai.dead && ai.left != null ? '<i class="hkag' + (ai.left <= 3 ? ' hot' : '') + '" title="' + esc('남은 해 ' + ai.left + '년') + '">' + ai.left + '년</i>' : '';      // 2.10.1: 노년이면 초상에 남은 해
  var por = '<span class="hkf ' + DS.gfrCls(DS.gradeOfCh(s, ch), { lord: m.hero }) + '" data-gp="' + (m.hero ? 'c' + ch.id : b ? 'm' + b.id : '') + '">' + charSpr(ch, m.hero ? 4 : 3) + ag + (dn ? '<i class="hkx">쓰러짐</i>' : '') + '</span>';
  var solo = DS.ascSolo(s), full = m.pi < 0 && !solo && !DS.ascHouse(s, ch.id) && s.sortie.length >= DS.SORTIE_N();      // 7.4.0: 11단은 자리를 바꾸는 것이 아니라 혼자 나간다
  var sot = dn || !b ? '' : m.hero ? '<span class="hkduo">' + (solo && solo !== ch.id ? '<span class="hkso rs" role="button" tabindex="0" data-sotg="' + ch.id + '" aria-pressed="false" aria-label="맹주 출전">쉼</span>' : '<span class="hkso lk" data-solord="1">출전</span>') + (DS.nkCan ? '<span class="hkpass' + (DS.nkCan(s).ok ? '' : ' dim') + '" role="button" tabindex="0" data-nk="1" aria-label="맹주 자리 물려주기">물려주기</span>' : '') + '</span>' : '<span class="hkso' + (m.pi >= 0 ? '' : ' rs') + '" role="button" tabindex="0" data-sotg="' + ch.id + '" ' + (full ? 'aria-expanded="false"' : 'aria-pressed="' + (m.pi >= 0) + '"') + ' aria-label="' + esc(m.bn + (m.pi >= 0 ? ' 쉬기' : full ? ' 교체 미리 보기' : ' 출전')) + '">' + (m.pi >= 0 ? '✓ 출전' : '쉼') + '</span>';      // 2.2.8 출전 셋 · 2.6.0: 꼬리표가 곧 단추 (누르면 출전 ↔ 쉼) · 5.71.0: 지금 상태를 적는다
  // 5.71.0 (주인 요청): 칸에서 바로 그 병과의 대표 영웅을 고른다. 막사에 같은 병과가 있을 때만
  var pick = m.hero || dn || !(m.sb || !b) ? '' : '<span class="hkrep" role="button" tabindex="0" data-rep="' + ch.id + '" aria-label="' + esc(unitLabel(ch) + ' 대표 영웅 고르기, 막사에 ' + m.sb + '명') + '">바꾸기' + (m.sb ? ' <i class="num">' + m.sb + '</i>' : '') + '</span>';
  var foot = b ? xpBar(dn ? 0 : pFrac(b)) + '<span class="hkw">' + pwNum(m.pw, 'sm') + '</span>' : '<small class="hkv">' + (m.sb ? '막사의 같은 병과 ' + m.sb + '명' : '영웅관에서 모집') + '</small>';
  var gq = hgGear(s, ch, m.hero ? null : b, m.hero);
  return '<button class="hk hgh' + st + '" data-ch="' + ch.id + '" style="--fc:' + (DS.FLAG[ch.cls] || '#c9a96a') + '" aria-label="' + esc(unitLabel(ch) + ', ' + (b ? m.bn + ' ' + lv(L) : '빈 가문') + (m.pi >= 0 ? ', 출전' : b ? ', 쉼' : '') + (dn ? ', 쓰러짐' : '') + (gq.names.length ? ', ' + gq.names.join(', ') : '')) + '">' + gq.html +
    '<span class="hkh">' + DS.houseCrestOf(s, ch, m.hero ? 16 : 14) + '<small>' + esc(unitLabel(ch)) + '</small>' + (m.hero ? '<i class="hkt">맹주</i>' : m.pi >= 0 && b && !dn ? '<i class="is-out">출전 중</i>' : '') + '</span>' +
    (rk >= 1 ? '<span class="hkr" title="' + esc(DS.hName(rk)) + '">' + DS.vetBadge(rk) + '</span>' : '') + por + (b ? lvPill(L) : '') +
    '<b class="hkn' + (b ? '' : ' dim') + '">' + esc(b ? m.bn : '빈 가문') + '</b>' + (b && DS.CLASSES[ch.cls] ? '<small class="hkc">' + esc(DS.tierName(ch.cls, DS.tierOfL(L), ch.tk)) + '</small>' : '') + foot + pick + sot + '</button>';
}
// 2.2.4: 칸 안의 장비 — 초상 오른쪽에 무기 · 방어구 작은 그림 (가문 창의 장비 칸과 같은 그림 · 등급 테). 빈 칸은 흐리게
function hgGear(s, ch, b, big) {
  var sz = big ? 22 : 18, h = '', nm = [];
  [['w', '무기'], ['a', '방어구']].forEach(function (sl) {
    var g = DS.gear(ch[sl[0]]);
    if (!g) { h += '<i class="hgs e" title="' + sl[1] + ' 없음"></i>'; return; }
    var gr = Math.max(1, Math.min(5, +g.grade || 1)); nm.push(g.name + (g.enh ? ' +' + g.enh : ''));
    h += '<i class="hgs lr' + gr + '" style="--gc:' + gcolOf(gr) + '">' + (DS.iconHtml ? DS.iconHtml('gear', g.id, { size: sz }) : '') + (g.enh ? '<b class="hge">+' + g.enh + '</b>' : '') + '</i>';
  });
  return { html: '<span class="hkg" aria-hidden="true">' + h + '</span>', names: nm };
}
function hgKin(s, ch) {      // 맹주 가문의 어른 가문원: 작은 얼굴 줄 (누르면 사람 창)
  var kin = DS.mercsOf(s, ch.id); if (!kin.length) return '';
  return '<div class="hkk"><small>가문원 ' + kin.length + '</small><div class="hkkl">' + kin.map(function (k) { return '<button class="hkm" data-info="' + k.id + '">' + gfM(k, 1.5, 's') + '<small>' + esc(k.ttl || k.n || '') + '</small><i class="num">' + DS.tierOfL(DS.pL(k)) + '단 ' + DS.lvOfL(DS.pL(k)) + '</i></button>'; }).join('') + '</div></div>';
}
// 맹주와 동료는 한 줄씩, 미모집 병과는 아래에 모은다.
// 5.71.0 (주인 요청 「예전 화면이 낫다」): 맹주 한 칸 아래에 아홉 병과를 늘 같은 차례로 세 칸씩. 칸마다 대표 영웅과 출전을 고른다
var CLS_ORD = null;
function ordOf(k) {
  if (!CLS_ORD) CLS_ORD = Object.keys(DS.CLASSES).filter(function (x) { return !DS.CLASSES[x].master; });
  var C = DS.CLASSES[k], i = CLS_ORD.indexOf(k);
  return i >= 0 ? i : C && C.master && DS.FAMILY[C.fam] ? CLS_ORD.indexOf(DS.FAMILY[C.fam].members[0]) : 99;
}
// 병과의 대표 영웅 고르기: 지금 대표와 막사의 같은 병과가 한 창에. 누르면 바로 바뀐다 (규칙과 되돌리기는 seatNow 그대로)
function repPick(chId, parent) {
  var s = G.save, ch = s.chars[chId]; if (!ch) return null;
  var cur = DS.bearer(s, ch), base = cur ? flagPow(ch, cur) : 0;
  var list = DS.sbOf(s, chId).concat(cur ? [] : kinFree(s)).map(function (m) { return { m: m, p: flagPow(ch, m) }; }).sort(function (a, b) { return b.p - a.p; });
  function card(m, p, on) {
    var d = p - base;
    return '<button type="button" class="repc' + (on ? ' on' : '') + '" ' + (on ? 'aria-current="true" data-repnow="1"' : 'data-repset="' + m.id + '"') + '>' + gfM(m, 3) +
      '<b>' + esc(m.ttl || m.n || '') + '</b><small>' + DS.tierOfL(DS.pL(m)) + '단 Lv' + DS.lvOfL(DS.pL(m)) + '</small>' + (m.wi && DS.WI && DS.WI[m.wi] ? '<small class="repsk">' + esc(DS.WI[m.wi].sk.name) + '</small>' : '') + pwNum(p, 'sm') +
      (on ? '<em class="repon">지금 대표</em>' : cur && d ? '<em class="' + (d > 0 ? 'up' : 'dn') + ' num">' + (d > 0 ? '▲' : '▼') + fmtN(Math.abs(d)) + '</em>' : '<em>고르기</em>') + '</button>';
  }
  var o = sheet(unitLabel(ch) + ' 대표 영웅', function () {
    return '<p class="hint sm">누르면 바로 바뀌어요. 물러난 영웅은 막사에서 쉬어요.</p><div class="repg">' + (cur ? card(cur, base, true) : '') + list.map(function (x) { return card(x.m, x.p); }).join('') + '</div>' +
      (list.length ? '' : '<p class="hint">막사에 같은 병과가 없어요. 영웅관에서 모집하면 여기에 나와요.</p>') +
      '<button class="btn wide repmore" data-repmore="1">능력을 견주어 보기</button>';
  }, 'repov');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var done = function () { if (o.close) o.close(); if (parent && parent.isConnected) parent.draw(); };
    if (b.dataset.repset) { if (seatNow(chId, +b.dataset.repset, done)) done(); }
    else if (b.hasAttribute('data-repnow')) { A('tap'); if (o.close) o.close(); }
    else if (b.hasAttribute('data-repmore')) { A('tap'); if (o.close) o.close(); bnPick(chId, parent); }
  });
  return o;
}
function houseGrid(s) {
  var all = DS.houseSort ? DS.houseSort(s, DS.charList(s)) : DS.charList(s), cells = [], have = {}, lord = null;
  all.forEach(function (c) { have[c.cls] = 1; var C = DS.CLASSES[c.cls]; if (C && C.master && DS.FAMILY[C.fam]) DS.FAMILY[C.fam].members.forEach(function (k) { have[k] = 1; }); if (c.id === s.hero) lord = c; else cells.push([ordOf(c.cls), hgCell(s, c)]); });
  Object.keys(DS.CLASSES).forEach(function (k) { var C = DS.CLASSES[k]; if (!C.master && !have[k]) cells.push([ordOf(k), hgCell(s, null, k)]); });
  cells.sort(function (a, b) { return a[0] - b[0]; });
  return '<div class="hgrid hk2"><p class="hgsort"><b>출전 부대 편성</b><span>칸을 누르면 자세히</span></p>' + (lord ? '<div class="hkl">' + hgCell(s, lord) + hgKin(s, lord) + '</div>' : '') + '<div class="hk9">' + cells.map(function (c) { return c[1]; }).join('') + '</div></div>';
}
// 부대 탭 한 줄: 합일까지 (7단 Lv10 가문 수). 5단 넘은 가문이 없으면 빈칸
function fuNear(s) {
  var P = DS.fuseProg(s); if (!P.can) return '';
  if (P.ok) return '합일할 수 있다. 성당에서 가주 셋을 고른다';
  var topT = 0; P.pool.forEach(function (c) { topT = Math.max(topT, DS.tierOfL(c.L)); });
  return topT >= 5 ? '합일: 7단 Lv10 가주 ' + P.n + '/' + P.of + (s.crest || topT < 6 ? '' : ', 맹세의 깃대 없음') : '';
}
function heroFits(s, m) { var h = s.chars[s.hero]; return !!(h && DS.sbFits && DS.sbFits(h, m)); }      // 맹주 가문과 같은 병과 (가주로 설 가문은 없고, 맹주의 후계 후보)
// 막사 목록 (부대 탭): 등급 → 레벨 순. 줄을 누르면 사람 창, 「교체」 = 같은 병과 가문의 가주 고르기, 「방출」
// 2.10.1 일괄 방출: 막사에서 여럿을 골라 한 번에 내보낸다. BSEL = { 사람 번호: 1 } (고르는 중일 때만)
var BSEL = null;
// 위인도 등급 값이 5다. 줄의 이름표와 묶음 단추는 같은 기준으로 나눈다.
function barrackGroup(m) { return m.wi ? 'wi' : 'g' + (m.g || 0); }
function barrackMatch(s, m, key) {
  return key === 'lone' ? !(DS.sbHome && DS.sbHome(s, m)) && !heroFits(s, m) : barrackGroup(m) === key;
}
function barPick(s, list, w) {
  var ok = list.filter(function (m) { return !fireWhy(m); });
  for (var k in BSEL) if (!ok.some(function (m) { return m.id === +k; })) delete BSEL[k];
  var pick = ok.filter(function (m) { return BSEL[m.id]; }), n = pick.length, sw = DS.SWAP.n, rw = DS.swapReward(pick), warn = swapWarn(pick, rw);
  var nw = pick.filter(function (m) { return m.wi; }).length;
  function group(key, label) {
    var members = ok.filter(function (m) { return barrackMatch(s, m, key); });
    if (!members.length) return '';
    var checked = members.filter(function (m) { return BSEL[m.id]; }).length;
    return '<button class="btn small bq" data-bq="' + key + '" aria-pressed="' + (!checked ? 'false' : checked === members.length ? 'true' : 'mixed') + '">' + esc(label) + ' ' + members.length + '</button>';
  }
  var buttons = group('wi', '위인') + DS.GRADES.map(function (g, i) { return g ? group('g' + i, g.name) : ''; }).join('') + group('lone', '가문 없는 이');
  var hint = !n ? sw + '명을 보내면 영웅 모집권 한 장을 받아요.' :
    rw ? swapText(rw) : (sw - n % sw) + '명 더 고르면 교환할 수 있어요.';
  return '<div class="bselbar"><div class="bqrow">' + buttons + '</div></div>' +
    '<div class="bar2 bpick">' + list.map(function (m) {
      var why = fireWhy(m), on = !why && BSEL[m.id], hm = DS.sbHome ? DS.sbHome(s, m) : null;
      var text = why || (hm ? unitLabel(hm) : heroFits(s, m) ? '맹주의 후계 후보' : '같은 병과 가문 없음');
      return '<button type="button" class="brow' + (on ? ' on' : '') + (why ? ' no' : '') + '"' +
        (why ? ' disabled aria-disabled="true"' : ' data-bpick="' + m.id + '" role="checkbox" aria-checked="' + !!on + '"') + '>' +
        gfM(m, 2) + '<span class="btext"><b>' + esc(m.n || '') + ' ' + gbadge(m.g, m) + '</b>' +
        '<small>' + lv(DS.pL(m)) + ' · ' + esc(DS.nativeName ? DS.nativeName(m) : '') + ' · ' + esc(text) + '</small>' +
        (m.wi && DS.wiTrait ? '<small class="btrait">' + esc(DS.wiTrait(m.wi)) + '</small>' : '') +
        '</span><i class="bck" aria-hidden="true">' + (on ? '✓' : '') + '</i></button>';
    }).join('') + '</div>' +
    '<div class="bselgo"><div class="bpreview"><div class="bcounts"><b>선택 ' + n + '명' + (nw ? ' · 위인 ' + nw + '명' : '') + '</b>' +
    (nw && nw < n ? '<button data-bq="keepwi">위인 빼기</button>' : '') +
    '<button data-bq="none"' + (n ? '' : ' disabled') + '>모두 풀기</button></div>' +
    '<div class="bswh" aria-live="polite"><b>' + esc(hint) + '</b>' + (warn ? '<em>' + esc(warn) + '</em>' : '') + '</div></div>' +
    '<button class="btn gold bswapb" data-bswap="1"' + (rw && w !== 'battle' ? '' : ' disabled') + '>' + (rw ? n + '명 보내고 ' + (rw.tk + rw.wtk) + '번 뽑기' : '보내고 뽑기 <small class="num">' + (n % sw) + ' / ' + sw + '명</small>') + '</button>' +
    '<button class="btn" data-bgo="1"' + (n && w !== 'battle' ? '' : ' disabled') + '>' + (n ? n + '명 방출' : '방출') + '</button><button class="btn" data-bend="1">그만</button></div>';
}
// 명단만 밀어 본 자리를 지킨다. 닫을 때는 부대 탭에서 막사를 보던 자리로 돌아간다.
function redrawPick(o, end) {
  if (!o.isConnected) return;
  var list = $('.bpick', o), row = $('.bqrow', o), top = list && list.scrollTop, left = row && row.scrollLeft;
  if (end) BSEL = null;
  o.draw();
  if (end) { $('.sb', o).scrollTop = o.barTop || 0; return; }
  if (list && $('.bpick', o)) $('.bpick', o).scrollTop = top;
  if (row && $('.bqrow', o)) $('.bqrow', o).scrollLeft = left;
}
var BSORT = 'g', BSORTS = [['g', '등급순'], ['p', '전투력순'], ['x', '레벨순']];      // 2.20 탭 손질: 막사 정렬 (이 판 동안 기억)
function barPow(s, m) { var hm = DS.sbHome ? DS.sbHome(s, m) : null; return hm ? DS.flagPower(s, hm, m) : 0; }
function barSort(s, list) {
  var pw = {}; if (BSORT === 'p') list.forEach(function (m) { pw[m.id] = barPow(s, m); });
  return list.sort(function (a, b) { return (BSORT === 'p' ? pw[b.id] - pw[a.id] : BSORT === 'x' ? DS.pL(b) - DS.pL(a) : 0) || (b.g || 0) - (a.g || 0) || DS.pL(b) - DS.pL(a) || a.id - b.id; });
}
function barList(s) {
  var list = barSort(s, DS.barracks(s).slice()), w = bnWhere();
  var h = '<h4 class="fam" id="hjbar">막사 <i class="own">' + list.length + ' / ' + DS.MERC_MAX + '명</i></h4><p class="hint sm">' + esc('싸우지 않는다. 같은 병과 가주가 얻는 경험치의 ' + Math.round((DS.BAL.sbShare || 0) * 100) + '%를 함께 얻는다. 같은 병과 가문이 비면 저절로 가주가 된다.') + '</p>';
  if (!list.length) { BSEL = null; return h + '<p class="hint dimh">비어 있다. 영웅관에서 모집한 사람이 여기서 기다린다</p>'; }
  if (list.filter(function (m) { return !fireWhy(m); }).length > 1) h = h.replace('</h4>', '<button class="btn small bselb" data-bsel="1">여러 명 고르기</button></h4>');      // 2.10.1 일괄 방출
  if (list.length > 2) h += '<nav class="chips2 bsort" aria-label="막사 정렬">' + BSORTS.map(function (k) { return '<button data-bsort="' + k[0] + '"' + (BSORT === k[0] ? ' aria-current="true"' : '') + '>' + k[1] + '</button>'; }).join('') + '</nav>';
  return h + '<div class="bar2">' + list.map(function (m) {
    var hm = DS.sbHome ? DS.sbHome(s, m) : null, pw = hm ? DS.flagPower(s, hm, m) : 0, cant = !hm || w === 'battle', curB = hm ? DS.bearer(s, hm) : null, d = hm && curB ? pw - DS.flagPower(s, hm, curB) : 0;      // 2.6.0: 가주가 되면의 전투력과 지금 가주와의 차이를 줄에서 바로 — 「가주로」 한 번에 바꾼다
    return '<div class="row pr2 brow" data-info="' + m.id + '">' + gfM(m, 2) + '<div class="tx"><b>' + esc(m.n || '') + ' ' + gbadge(m.g, m) + '</b><small class="msub"><i class="mlv">' + lv(DS.pL(m)) + '</i><i class="mtr">' + esc(DS.nativeName ? DS.nativeName(m) : '') + '</i>' + (hm ? '' : heroFits(s, m) ? '<i class="tg">맹주의 후계 후보</i>' : '<i class="tg dn">같은 병과 가문 없음</i>') + '</small></div>' +
      '<span class="pra">' + (hm ? '<small class="bhm">' + crestH(hm, 14) + esc(unitLabel(hm)) + '</small>' : '') + pwNum(pw, 'sm') + (curB && d ? '<em class="pwdd ' + (d > 0 ? 'up' : 'dn') + ' num">' + (d > 0 ? '+' : '−') + fmtN(Math.abs(d)) + '</em>' : '') + '</span><span class="bbt"><button class="btn small' + (hm && d > 0 ? ' gold' : '') + '" data-sbset="' + m.id + ':' + (hm ? hm.id : 0) + '"' + (cant ? ' disabled' : '') + '>가주로</button><button class="btn small" data-fire="' + m.id + '"' + (m.lk || m.cast ? ' disabled' : '') + '>방출</button></span></div>';
  }).join('') + '</div>';
}
// 부대 탭 = 출전 줄(2.2.8 — 맹주 + 가주 둘 · 바꾸기) → 가문 격자 (가주 · 가문원이 칸 안에, 출전 띠) → 막사 목록 → 한 줄 요약 → 아래 단추 줄(가계도 · 마을 일 · 수배)
function tabParty() {
  var s = G.save, html = DS.menuShortcuts(), emp = DS.bnEmpty ? DS.bnEmpty(s) : [];
  html += partyMeta(s, 1);      // 맺음 직후: 「다음 세대의 장」 단추
  if (emp.length) html += '<p class="lock vacl">빈 가문 ' + emp.length + '곳은 싸우지 않는다. 가문을 눌러 채운다 (영웅관 · 맹주의 아이)</p>';
  html += sortieBar(s, 'party');      // 2.2.8: 출전 셋 · 바꾸기
  html += houseGrid(s);
  var near = fuNear(s), c = agCal(), eg = '';
  if (DS.egOn && DS.egPartyRow && DS.egOn(s) && DS.egActive && DS.egActive(s)) { var mm = /<b>([\s\S]*?)<\/b>/.exec(DS.egPartyRow(s) || ''); eg = mm ? mm[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : ''; }
  var prize = eg && DS.genWheel.last(s);
  var sub = [eg, prize && DS.genWheel.caption(prize), c ? agCalText(c) : '', near, s.perk ? s.perk.rank + ' 특전: 경험치 +' + Math.round(s.perk.exp * 100) + '%' : ''].filter(Boolean);
  html += '<div class="pstat"><span><small>부대 전투력</small>' + pwNum(DS.partyPower(s)) + '</span><span><small>싸우는 이</small><b class="num">' + (DS.partySpecs ? DS.partySpecs(s).length : s.party.length) + '</b></span>' +
    (sub.length ? '<dl class="kvr psub">' + sub.map(function (t) { var m = /^(합일|가문력|\S+ 특전)[:\s]\s*(.*)$/.exec(t) || /^(\d+대째의 장)\s*(.*)$/.exec(t); return m ? '<dt>' + esc(m[1]) + '</dt><dd>' + esc(m[2]) + '</dd>' : '<dt></dt><dd>' + esc(t) + '</dd>'; }).join('') + '</dl>' : '') + '</div>';      // r45 ui: 「·」 한 줄 → 이름/값 줄
  var bl = bounties(), bd = bl.filter(function (b) { return b.done; }).length, lin = lgOn();
  var lk = function (key, label, cnt) { return '<button class="plk' + (FOLD[key] ? ' on' : '') + '" data-pfold="' + key + '" aria-expanded="' + !!FOLD[key] + '"><b>' + label + '</b><small>' + cnt + '</small></button>'; };
  html += '<div class="plinks">' + (lin ? '<button class="plk" data-lgmenu="1"><b>가계도</b><small>' + (function () { var al = lgAll(), n = 0; for (var k in al) if (al[k].alive) n++; return n + '명'; })() + '</small></button>' : '') +
    '<button class="plk tw" data-twopen="1"><b>마을 일</b><small>어디서나</small></button>' + (bl.length ? lk('bty', '수배', bl.length + (bd ? ', 달성 ' + bd : '')) : '') + (DS.lgLink ? DS.lgLink(s) : '') + (DS.sagaLink ? DS.sagaLink(s) : '') + (DS.ltLinks ? DS.ltLinks(s) : '') + '</div>';      // 2.1.0 「마을 일」      // r33 legacy: 「가문의 유산」 단추
  if (FOLD.bty && bl.length) html += bountyBoard();
  html += barList(s);      // 2.20 탭 손질: 막사는 맨 아래 (길어질 수 있다) — 전투력 요약과 가계도 · 마을 일 단추는 그 위로 올라왔다
  return html;
}
// 빈자리가 없을 때 대기 중인 동료부터 눌러도 두 번으로 교체한다.
// 명단을 임시로 바꾸지 않고, 카드 바로 밑에서 어느 자리를 맡길지와 그때의 삼합을 같이 본다.
function swapLine(s, id, btn, o) {
  if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return; }
  var old = $('.swap-line',o), ch = s.chars[id];
  if (old) {
    var prev = old.forBtn;
    old.remove();
    if (prev) { prev.textContent = '쉼'; prev.setAttribute('aria-expanded','false'); }
    if (prev === btn) { A('cancel'); return; }
  }
  if (DS.sortieCands(s).indexOf(ch) < 0 || DS.sortieOn(s,id)) return;
  var name = hgMeta(s,ch).bn;
  var plans = s.sortie.map(function (e) { return DS.relayPlan(s,id,e.h); });
  var line = h('<div class="swap-line" role="group" aria-label="교체할 동료"><b>' + esc(josa(name,'이가')) + ' 누구 대신 나갈까요?</b>' +
    s.sortie.map(function (e,i) {
      var out = s.chars[e.h], team = DS.partyOrder(s,s.party.map(function (x) { return x === e.h ? id : x; }));
      var tr = DS.trioOfParty(s,team), info = tr && DS.trioInfo(tr.key,tr.st);
      var hint=info && info.pas.length ? esc(info.pas[0]) : '', link=plans[i] && plans[i].plain;
      if (link) hint+='<span class="kit-pair'+(link.indexOf('풀림')>=0?' off':'')+'">'+esc(link)+'</span>';
      return '<button data-in="' + id + '" data-rest="' + e.h + '">' +
        '<b>' + crestH(out,16) + esc(unitLabel(out) + ' ' + hgMeta(s,out).bn) + '</b>' +
        '<strong>' + (info ? esc(info.title) + ' · ' + tr.st + '단계' : '삼합 없음') + '</strong>' +
        (hint ? '<small>'+hint+'</small>' : '') + '</button>';
    }).join('') + plans.map(function (plan,i) { return DS.relayButton(plan && plan.offer,i); }).join('') + '</div>');
  line.kitPlans = plans;
  A('tap'); btn.textContent = '취소'; btn.setAttribute('aria-expanded','true');
  // 세 칸짜리 줄이 끊기지 않게 그 줄의 끝에 편다
  var cell = btn.closest('[data-ch]'), row = [].slice.call(cell.parentNode.children), cols = getComputedStyle(cell.parentNode).gridTemplateColumns.split(' ').length || 1;
  line.forBtn = btn;
  row[Math.min(row.length - 1, (Math.floor(row.indexOf(cell) / cols) + 1) * cols - 1)].insertAdjacentElement('afterend', line);
  line.scrollIntoView({block:'nearest'});
}
function swapIn(s, id, out, o, kit) {
  if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return; }
  var ready = DS.sortieCands(s);
  if (s.sortie.length !== DS.SORTIE_N() || !DS.sortieOn(s,out) || DS.sortieOn(s,id) ||
      ready.indexOf(s.chars[id]) < 0 || s.sortie.some(function (e) { return ready.indexOf(s.chars[e.h]) < 0; })) {
    o.draw(); return;
  }
  var a = hgMeta(s,s.chars[id]).bn, b = hgMeta(s,s.chars[out]).bn;
  if (kit && !DS.relayWear(s,kit)) { o.draw(); toast('편성이나 장비가 바뀌었어요. 다시 골라 주세요.'); return; }
  DS.sortieSet(s, s.sortie.map(function (e) { return e.h === out ? id : e.h; }));
  A('ok'); DS.rebuildParty(); DS.updateQuest(); U.persist(); o.draw();
  toast(a + ' 출전 · ' + b + ' 쉬기' + (kit ? ' · ' + DS.gear(kit.take).name + ' 장착' : ''),2200);
}
// 부대 탭의 손잡이 (openMenu 가 부른다): 처리했으면 true
function partyClick(e, o) {
  var t = e.target, b, s = G.save;
  if (t.closest('[data-gohall]')) { if (DS.townBusy && DS.townBusy()) { A('cancel'); toast(DS.townWorkWhy(), 2600); return true; } A('tap'); mercShop(); return true; }
  if (t.closest('[data-fire]')) return true;      // 방출: 문서 손잡이(askFire)가 받는다
  if (t.closest('[data-bsel]')) { A('tap'); o.barTop = $('.sb', o).scrollTop; BSEL = {}; redrawPick(o); return true; }
  if (BSEL && t.closest('[data-bend]')) { A('cancel'); redrawPick(o, true); return true; }
  if (BSEL && (b = t.closest('[data-bpick]'))) { A('tap'); var pk = +b.dataset.bpick; if (BSEL[pk]) delete BSEL[pk]; else BSEL[pk] = 1; redrawPick(o); return true; }
  if (BSEL && (b = t.closest('[data-bq]'))) {
    var qv = b.dataset.bq, pool = DS.barracks(s).filter(function (m) { return !fireWhy(m); });
    if (qv === 'none') BSEL = {};
    else if (qv === 'keepwi') pool.forEach(function (m) { if (m.wi) delete BSEL[m.id]; });
    else {
      var grp = pool.filter(function (m) { return barrackMatch(s, m, qv); });
      var all1 = grp.every(function (m) { return BSEL[m.id]; });
      grp.forEach(function (m) { if (all1) delete BSEL[m.id]; else BSEL[m.id] = 1; });
    }
    A('tap'); redrawPick(o); return true;
  }
  if (BSEL && (t.closest('[data-bswap]') || t.closest('[data-bgo]'))) {
    var ids = Object.keys(BSEL).map(Number); if (!ids.length) return true;
    var ask = t.closest('[data-bswap]') ? askSwap : askFire;
    A('tap'); ask(ids, function () { redrawPick(o, true); }, function () { BSEL = {}; redrawPick(o); }); return true;
  }
  if ((b = t.closest('[data-bsort]'))) { if (BSORT !== b.dataset.bsort) { BSORT = b.dataset.bsort; A('tap'); o.draw(); } return true; }      // 2.20: 막사 정렬
  if ((b = t.closest('[data-sbset]'))) { var sk = b.dataset.sbset.split(':'); if (+sk[1] && seatNow(+sk[1], +sk[0]) && o.isConnected) o.draw(); return true; }      // 2.6.0: 막사 줄의 「가주로」 — 고르기 창을 거치지 않고 바로 (다시 누르면 되돌릴 수 있어 묻지 않는다 · 태생이 다르면 한 번만 묻는다)
  if ((b = t.closest('.hgm [data-info], .hkk [data-info], .bar2 [data-info]'))) { A('tap'); mercInfo(+b.dataset.info, o); return true; }
  if (t.closest('[data-hinfo]')) { A('tap'); heroInfo(o); return true; }
  if (t.closest('[data-nk]')) { DS.nkClick(e, o); return true; }      // 6.9.0 물려주기 (handover.js · passing.js)
  if (t.closest('[data-solord]')) { A('cancel'); toast(DS.ascSolo(G.save) ? '11단은 혼자 나간다' : '맹주는 늘 출전한다'); return true; }
  if ((b = t.closest('.swap-line [data-pass]'))) {
    var plan = b.closest('.swap-line').kitPlans[+b.dataset.pass], kit = plan && plan.offer;
    if (kit) swapIn(s,kit.a.id,kit.b.id,o,kit);
    return true;
  }
  if ((b = t.closest('.swap-line [data-rest]'))) { swapIn(s,+b.dataset.in,+b.dataset.rest,o); return true; }
  if ((b = t.closest('[data-rep]'))) { if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return true; } A('tap'); repPick(+b.dataset.rep, o); return true; }
  if ((b = t.closest('[data-sotg]'))) {
    if (b.hasAttribute('aria-expanded') && s.sortie.length === DS.SORTIE_N()) swapLine(s,+b.dataset.sotg,b,o);
    else if (sortieTap(b.dataset.sotg) && o.isConnected) o.draw();
    return true;
  }
  if ((b = t.closest('[data-hgnone]')) && DS.fzShut && DS.fzShut(s, b.dataset.hgnone)) { A('tap'); toast(josa(unitLabel(null,b.dataset.hgnone), '은는') + ' 합일로 잠들었다. 다음 세대가 오면 영웅관에서 다시 열 수 있다.', 3600); return true; }
  if ((b = t.closest('[data-hgnone]'))) { var nc = b.dataset.hgnone; A('tap'); toast('영웅관에서 ' + josa(unitLabel(null,nc), '을를') + ' 모집하면 부대에 합류합니다.', 3600); return true; }
  if ((b = t.closest('[data-bnslot]'))) { if (busy()) { no('전투 중', '싸우는 중에는 바꿀 수 없다'); return true; } A('tap'); bnPick(+b.dataset.bnslot, o); return true; }
  return false;
}
var bagPage = 'gear';
function tabBag() {
  var s = G.save, gn = Object.keys(s.gear).filter(function (id) { return s.gear[id] > 0; }).length;
  var html = '<nav class="hjump stk bagpages" aria-label="가방 구역">' +
    [['gear', '장비 <b class="num">' + gn + '</b>'], ['items', '소지품'], ['kits', '장비 관리']].map(function (a) {
      return '<button class="chipbtn" data-bag-page="' + a[0] + '" aria-pressed="' + (bagPage === a[0]) + '">' + a[1] + '</button>';
    }).join('') + '</nav>';
  if (bagPage !== 'items') return html + '<div class="lootbag">' + (bagPage === 'kits' ? DS.lootUI.kits(s) : DS.lootUI.bag(s)) + '</div>';
  var grp = { heal: '', field: '', etc: '' };
  (DS.itemKeys ? DS.itemKeys(s, 'bag').filter(function (x) { return DS.ITEMS[x]; }) : itemKeys()).forEach(function (k) {      // 2.14.0: 가방은 가진 것을 모두 보인다 (사람에게 들리는 물건 · 강화 보호 부적도)
    var it = DS.ITEMS[k], use = (it.ctl || k === 'camp') && (s.items[k] || 0) > 0;
    var price = !it.forge && it.price > 0 && (it.town || ITEM4.indexOf(k) >= 0) ? '개당 ' + it.price.toLocaleString() + '골드' : '비매품';
    grp[it.forge ? 'etc' : it.field ? 'field' : 'heal'] += '<div class="row irow' + ((s.items[k] || 0) > 0 ? '' : ' none') + '">' + itemIco(k) + '<div class="tx"><b>' + it.name + ' <i class="own">' + itemHave(k) + '</i> <i class="bagprice">' + price + '</i></b><small>' + it.desc + '</small></div>' + (use ? '<button class="btn small gold" data-use="' + k + '">사용</button>' : '') + '</div>';
  });
  [['heal', '회복'], ['field', '들판 물건']].forEach(function (g) { if (grp[g[0]]) html += '<h4 class="bgh">' + g[1] + '</h4>' + grp[g[0]]; });      // 2.20 탭 손질: 소모품을 쓰임새로 나눈다
  html += '<h4 class="bgh">모집권과 기타</h4>' + grp.etc;
  html += '<div class="row">' + icon('misc', 'ticket') + '<div class="tx"><b>영웅 모집권 <i class="own">×' + (s.tickets || 0) + '</i></b><small>영웅 모집 1회 (영웅관)</small></div></div>';
  if (s.crest) html += '<div class="row">' + icon('misc', 'crest') + '<div class="tx"><b>맹세의 깃대</b><small>서로 다른 가문의 7단 Lv10 가주 셋을 골라 성당에서 합일한다.</small></div></div>';
  return html;
}
// r4 map: 지도 탭 — 가 본 지역·시나리오 입구를 누르면 바로 이동 (game.js DS.warpTo). 칸: 이름·권장 단·여기·현상 수배·다음 시나리오
function mapThumb(id) {      // 2.6.1: 지역 칸 위쪽의 땅 빛깔 띠 (그 지역 타일 테마의 바닥 · 언덕 · 나무 색)
  var Z = DS.ZONES[id], T = Z && DS.THEMES && DS.THEMES[Z.theme]; if (!T) return '';
  return '<i class="mzth" aria-hidden="true" style="--tb:' + T.b + ';--td:' + T.d + ';--tl:' + T.l + ';--th:' + (T.hill || T.l) + ';--tt:' + (Z.town ? (T.wall || '#8a6a48') : (T.tree || T.d)) + '"></i><i class="mzimg" aria-hidden="true"></i>' + (Z.town ? '<i class="mzpin" aria-hidden="true"></i>' : '');      // 2.15.0: 띠 위에 그 땅의 작은 풍경(.mzimg, 구워지면 뜬다) · 마을은 황동 핀
}
// 2.15.0 그린 세계 지도: 지역 칸마다 그 땅의 작은 풍경. 구운 지도(tiles.js DS.paintMap)의 한 조각(가로세로 10칸: 그 지역의 입구 그림이나 마을 한복판)을 줄여 쓴다.
//   지역 · 계절 · 그림 모드마다 한 번만 굽는다. 지금 선 지역만 바로 굽고, 나머지는 쉬는 틈에 하나씩 (그동안은 땅 빛깔 띠 .mzth 가 보인다).
//   그림은 CSS 규칙(<style id="mapThumbs">)으로 꽂는다: 지도 탭을 다시 그려도 그대로 남고, 늦게 구워진 그림도 열려 있는 칸에 바로 뜬다.
var MT = { c: {}, q: [], pre: {}, run: 0, sheet: null, idx: {}, n: 0, ms: 0, max: 0, here: null };
function mtKey(id) { var Z = DS.ZONES[id], se = Z && DS.seasonLand && DS.seasonNow && DS.seasonLand(Z.theme) === 2 ? DS.seasonNow() : null; return (se == null ? 'x' : se) + '|' + (DS.ART || '') + '|' + (DS.TOON === false ? 0 : 1) + (DS.LUX ? '|P' : ''); }
function mtRow(r, x, w) { return typeof r === 'string' ? r.substr(x, w) : r.slice(x, x + w); }
function mtWin(z, W, H) {      // 어느 조각을 보일까: 마을은 가게들의 한복판, 들판은 입구 그림 가운데 땅 모양이 가장 여러 가지인 곳
  var zw = z.rows[0].length, zh = z.rows.length, cl = function (v, m) { return Math.max(0, Math.min(m, Math.round(v))); }, best = null, cand = [], i, x, y;
  var shops = z.pois.filter(function (p) { return p.t === 'shop' && p.bx != null; });
  if (shops.length) { var sx = 0, sy = 0; shops.forEach(function (p) { sx += p.bx + 1.5; sy += p.by + 1; }); cand.push([sx / shops.length, sy / shops.length]); }
  else z.pois.forEach(function (p) { if (p.t === 'gate' || p.t === 'dungeon') cand.push([p.x + 0.5, p.y - 0.5]); });
  cand.push([zw / 2, zh / 2]);
  for (i = 0; i < cand.length; i++) {
    var x0 = cl(cand[i][0] - W / 2, zw - W), y0 = cl(cand[i][1] - H / 2, zh - H), seen = {}, n = 0, ch;
    for (y = y0; y < y0 + H; y++) for (x = x0; x < x0 + W; x++) { ch = z.rows[y][x]; if (!seen[ch]) { seen[ch] = 1; n += ch === 'M' ? 0.5 : 1; } else if (ch === 'w' || ch === 'L' || ch === 'f') n += 0.02; }
    if (!best || n > best.n + 0.001) best = { x: x0, y: y0, n: n };
  }
  return best;
}
function mtBake(id) {
  var t0 = performance.now(), z = DS.buildZone(id), W = Math.min(10, z.rows[0].length), H = Math.min(10, z.rows.length), o = mtWin(z, W, H), rows = [], y, Z = DS.ZONES[id];
  for (y = 0; y < H; y++) rows.push(mtRow(z.rows[o.y + y], o.x, W));
  var pois = [];
  z.pois.forEach(function (p) {
    if ((p.t === 'gate' || p.t === 'dungeon') && p.x - 1 >= o.x && p.x + 1 < o.x + W && p.y - 2 >= o.y && p.y < o.y + H) pois.push({ t: p.t, icon: p.icon, x: p.x - o.x, y: p.y - o.y });
    else if (p.t === 'shop' && p.bx >= o.x && p.bx + 3 <= o.x + W && p.by >= o.y && p.by + 2 <= o.y + H) pois.push({ t: 'shop', kind: p.kind, x: p.x - o.x, y: p.y - o.y, bx: p.bx - o.x, by: p.by - o.y });
  });
  var m = { rows: rows, theme: z.theme, seed: z.seed || (Z && Z.seed) || 1, pois: pois, w: W, h: H };
  if (DS.seasonLand && DS.seasonNow && DS.seasonLand(z.theme)) { var se = DS.seasonNow(); if (se != null) m.season = se; }
  var big = DS.paintMap(m, 0), c = document.createElement('canvas'), g; c.width = 160; c.height = Math.round(160 * H / W); g = c.getContext('2d');
  g.imageSmoothingEnabled = DS.TOON !== false; g.imageSmoothingQuality = 'high'; g.drawImage(big, 0, 0, c.width, c.height);
  big._src = null; big._lit = null; big.width = big.height = 1;      // 큰 장은 바로 놓는다
  var url = c.toDataURL('image/jpeg', 0.86), ms = performance.now() - t0;
  MT.n++; MT.ms += ms; if (ms > MT.max) MT.max = ms;
  return url;
}
function mtSheet() { if (!MT.sheet) { var st = document.createElement('style'); st.id = 'mapThumbs'; document.head.appendChild(st); MT.sheet = st.sheet; } return MT.sheet; }
function mtRule(name, css) { var sh = mtSheet(), i = MT.idx[name]; if (i == null) { i = MT.idx[name] = sh.cssRules.length; sh.insertRule(css, i); } else { sh.deleteRule(i); sh.insertRule(css, i); } }
function mtMake(id) {
  var k = mtKey(id);
  try { mtRule(id, '.mapgrid .mz[data-z="' + id + '"] .mzimg { background-image: url(' + mtBake(id) + '); }'); MT.c[id] = k; } catch (x) { MT.c[id] = k; if (DS.DEBUG) throw x; }      // 실패해도 다시 굽지 않는다 (띠가 그대로 남는다)
}
function mtPump() {
  if (MT.run) return; if (!MT.q.length) return; MT.run = 1;
  var go = function () {
    MT.run = 0;
    if (!document.querySelector('.mapgrid')) return;      // 지도 탭이 닫혔으면 멈춘다 (싸우는 동안 굽지 않는다). 다시 열면 이어서
    var id = MT.q[0];
    if (id && MT.c[id] !== mtKey(id)) {
      if (!MT.pre[id]) { MT.pre[id] = 1; try { DS.buildZone(id); } catch (x) {} mtPump(); return; }      // 한 틈에는 지역 짜기만 (넓은 들판은 이것만 20~30ms), 그림은 다음 틈에
      mtMake(id);
    }
    MT.q.shift(); mtPump();
  };
  if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 220 }); else setTimeout(go, 90);      // 쉬는 틈마다 한 지역씩
}
// 지도 탭이 그려질 때 부른다: here = 지금 선 지역 (그것만 바로 굽는다). 안 가 본 곳은 굽지 않는다 (안개 낀 땅 빛깔 그대로)
function mtNeed(here) {
  if (typeof document === 'undefined' || !DS.paintMap || !DS.buildZone || DS.mapThumbs === false) return;
  var s = G.save, id;
  for (id in DS.ZONE_POS) {
    if (MT.c[id] === mtKey(id) || !(s.visited[id] || id === here)) continue;
    if (id === here) mtMake(id); else if (MT.q.indexOf(id) < 0) MT.q.push(id);
  }
  mtPump();
}
// 「지금 있는 곳」 카드의 큰 그림: 지금 화면의 지도에서 부대 둘레를 오려 쓴다 (새로 굽지 않는다)
function mtHere() {
  if (typeof document === 'undefined' || DS.mapThumbs === false) return;
  var v = G.view, mp = v && v.maps && v.maps[0], sim = G.sim, me = sim && (sim.byId[G.sel] || (sim.cmds && sim.cmds()[0])); if (!mp || !me || !v.map || !v.map.rows) return;
  var tw = v.map.rows[0].length, th = v.map.rows.length, px = mp.width / tw, W = Math.min(13, tw), H = Math.min(9.5, th);
  var x0 = Math.max(0, Math.min(tw - W, me.x + 0.5 - W * 0.62)), y0 = Math.max(0, Math.min(th - H, me.y + 0.5 - H / 2));
  var key = (G.scn ? 's' + G.scn.id : G.zone ? G.zone.id : '') + '|' + Math.round(x0) + ',' + Math.round(y0) + '|' + (v.map.season == null ? 'x' : v.map.season) + '|' + (DS.ART || '') + (DS.LUX ? '|P' : '');
  if (MT.here === key) return; MT.here = key;
  var c = document.createElement('canvas'), g; c.width = 416; c.height = Math.round(416 * H / W); g = c.getContext('2d'); g.imageSmoothingEnabled = DS.TOON !== false; g.imageSmoothingQuality = 'high';
  g.drawImage(mp, x0 * px, y0 * px, W * px, H * px, 0, 0, c.width, c.height);
  var k = c.width / W, cx = (me.x + 0.5 - x0) * k, cy = (me.y + 0.6 - y0) * k;      // 부대가 선 자리에 작은 깃발 핀
  g.fillStyle = 'rgba(10,8,6,.45)'; g.beginPath(); g.ellipse(cx, cy, 9, 4, 0, 0, 6.2832); g.fill();
  g.fillStyle = '#2a1c0c'; g.fillRect(cx - 2, cy - 30, 4, 31); g.fillStyle = '#d8b46a'; g.fillRect(cx - 1, cy - 29, 2, 29);
  g.beginPath(); g.moveTo(cx + 1, cy - 30); g.lineTo(cx + 19, cy - 25); g.lineTo(cx + 13, cy - 20.5); g.lineTo(cx + 19, cy - 16); g.lineTo(cx + 1, cy - 14); g.closePath(); g.fillStyle = '#5fc4d6'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#12262c'; g.stroke();
  g.beginPath(); g.arc(cx, cy - 31, 3, 0, 6.2832); g.fillStyle = '#f6cf57'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#2a1c0c'; g.stroke();
  try { mtRule('@here', '.mapgrid .mapnow.infit { background-image: linear-gradient(98deg, rgba(20, 14, 9, .95) 0%, rgba(20, 14, 9, .86) 44%, rgba(20, 14, 9, .28) 78%, rgba(20, 14, 9, .12) 100%), url(' + c.toDataURL('image/jpeg', 0.84) + '); background-size: cover; background-position: right center; }'); } catch (x) {}
}
DS.mapThumbStat = function () { var have = 0, id; for (id in MT.c) have++; return { baked: MT.n, have: have, queue: MT.q.length, ms: Math.round(MT.ms), max: Math.round(MT.max), here: MT.here }; };      // 시험 · 시간 재기
function mapPitZone() { for (var id in DS.ZONES) if ((DS.ZONES[id].gates || []).some(function (g) { return g.dungeon; })) return id; return null; }
function mapRecT(L) { var v = DS.recOfL ? DS.recOfL(L) : L; return DS.tierOfL(v > 0 ? Math.round(v) : L); }
function mapZoneT(id) { var r = DS.zoneRec ? DS.zoneRec(id) : [1, 1]; return [DS.tierOfL(r[0]), DS.tierOfL(r[1])]; }      // 2.2.3: 들판의 권장 단 (잰 표)
function mapNear(id) {      // 안 가 본 곳: 이웃한 가 본 지역 (어디서 걸어 들어가는지)
  var s = G.save, n = null;
  (DS.ZONES[id].exits || []).forEach(function (e) { if (!n && s.visited[e.to]) n = e.to; });
  return n;
}
function mapZoneWhy(id) {
  var s = G.save, Z = DS.ZONES[id];
  return DS.warpWhy ? DS.warpWhy(id) : (busy() ? '싸우는 중에는 갈 수 없다' : '');
}
function mapScnWhy(sc) {
  return DS.warpWhy ? DS.warpWhy(sc.zone) : '';
}
function tabMap() {
  var s = G.save, id, next = DS.nextScn(s), here = G.zone && !G.scn ? G.zone.id : null, tier = DS.partyTier(s), bty = {}, cells = '', minR = 99, used = {};
  var egZ = !!(DS.egActive && DS.egActive(s)), pin = DS.pinScn ? DS.pinScn(s) : null;      // 2.14.0: 고른 목표
  var ask = !!(DS.bossAsk && DS.bossAsk()), held = ask || !!(DS.travelHeld && DS.travelHeld());      // 방금 맞음(3초) · 필드 보스가 맞설지 묻는 중: 지도로 옮기지 못한다
  var duel = DS.skyDuelWhy && DS.skyDuelWhy();
  var hw0 = !duel && !ask && DS.hitWait ? DS.hitWait() : 0;
  if (hw0 > 0) setTimeout(function () { var j = document.querySelector('.ov .mapj'), ov = j && j.closest('.ov'); if (ov && ov.isConnected && ov.draw) ov.draw(); }, Math.ceil(hw0 * 1000) + 60);      // 2.18.0: 3초가 지나면 흐린 지도를 다시 밝힌다
  bounties().forEach(function (b) { if (!b.done && b.zone) bty[b.zone] = (bty[b.zone] || 0) + 1; });
  try { mtNeed(here); mtHere(); } catch (mx) { if (DS.DEBUG) throw mx; }      // 2.15.0: 지역 칸의 풍경 그림 (지금 지역만 바로, 나머지는 쉬는 틈에)
  for (id in DS.ZONE_POS) { var q = DS.ZONE_POS[id]; used[q[0] + ',' + q[1]] = 1; if (q[1] < minR) minR = q[1]; }
  for (id in DS.ZONE_POS) {
    var p = DS.ZONE_POS[id], Z = DS.ZONES[id], seen = !!s.visited[id], cls = 'mz' + (Z.town ? ' town' : ' field'), sub = '', link = '';
    (Z.exits || []).forEach(function (e) { var o = DS.ZONE_POS[e.to], d = !o ? '' : o[0] === p[0] + 1 && o[1] === p[1] ? 'E' : o[1] === p[1] + 1 && o[0] === p[0] ? 'S' : ''; if (d) link += ' l' + d + (seen && s.visited[e.to] ? '' : ' ld' + d); });      // 이웃 지역으로 이어진 길 (둘 다 가 봤으면 밝게)
    if (!seen) cls += ' unseen';      // 4.0.6: 안 가 본 곳도 이름과 단을 보이고 바로 갈 수 있다
    if (Z.town) sub = '마을';
    else { var zt = mapZoneT(id), a = zt[0], b = zt[1]; sub = (a === b ? '' : a + '~') + b + '단'; if (tier < a) cls += ' hard'; else if (tier > b) cls += ' easy'; }
    if (id === here) cls += ' here';
    if (pin ? pin.zone === id : next && next.zone === id) cls += ' goal';
    var zs = DS.SCENARIOS.filter(function (sc) { return sc.zone === id; });
    var zleft = zs.filter(function (sc) { return !(egZ ? s.eg.c[sc.id] : s.cleared[sc.id]); }).length;      // 2.14.0: 그 지역에 남은 판 수
    var zall = zs.length > 0 && !zleft;      // 깃발과 남은 수는 같은 장에서 센다
    if (zall) cls += ' zdone';
    cells += '<button class="' + cls + link + '" style="grid-column:' + (p[0] + 1) + ';grid-row:' + (p[1] + 1) + '" data-z="' + id + '"' + (id === here ? ' aria-current="location"' : '') + ' aria-label="' + esc(Z.name) + '">' +
      mapThumb(id) + DS.landmark(id) + (zall ? '<i class="mzflag" title="이 지역의 시나리오를 모두 끝냈다" aria-label="모두 끝냄"></i>' : '') + (id === here ? '<i class="mzhere">여기</i>' : '') + (bty[id] ? '<i class="mzbty" title="현상 수배">수배' + (bty[id] > 1 ? ' ' + bty[id] : '') + '</i>' : '') + (zleft && !zall ? '<i class="mzleft num" title="남은 시나리오 ' + zleft + '" aria-label="남은 시나리오 ' + zleft + '">' + zleft + '</i>' : '') +
      '<b>' + esc(Z.name).replace(/^(대전시민|엑스포)/, '$1<wbr>') + '</b><small>' + (DS.zoneDanger && DS.zoneDanger(id) ? '⚠ ' : '') + sub + '</small></button>';
  }
  // 빈 왼쪽 위(지역이 없는 칸들)에 지금 위치·다음 목표 카드 — 칸 배치가 바뀌어 자리가 없으면 지도 위에 따로 둔다
  var fit = true, fitR = '1/4', x, y; for (y = 0; y < 3; y++) for (x = 0; x < 4; x++) if (used[x + ',' + y]) fit = false;
  if (!fit) { fit = true; fitR = '2/4'; for (y = 1; y < 3; y++) for (x = 0; x < 4; x++) if (used[x + ',' + y]) fit = false; }      // 5.3.0: 맨 윗줄에 지도 밖의 땅이 들어섰다: 카드는 둘째 · 셋째 줄에
  var nowT = G.scn ? (G.scn.pit ? esc(G.scn.name) : '시나리오 ' + G.scn.id + ' 진행 중') : G.zone ? esc(G.zone.name) : '',
    nowS = G.scn ? '끝내거나 물러나면 지도로 간다' : G.zone ? (G.zone.town ? '마을' : '들판, 권장 ' + (mapZoneT(G.zone.id)[0] === mapZoneT(G.zone.id)[1] ? mapZoneT(G.zone.id)[0] : mapZoneT(G.zone.id)[0] + '~' + mapZoneT(G.zone.id)[1]) + '단') + ', 지금 부대 ' + tier + '단' : '',
    nb = Object.keys(bty).reduce(function (n, k) { return n + bty[k]; }, 0);
  var card = '<div class="mapnow' + (fit ? ' infit' : '') + '"><small class="mnowk">금 간 하늘 아래 대전 · 지금 있는 곳</small><b>' + nowT + '</b><small>' + nowS + '</small>' +
    (pin ? '<small class="mnext">목표 <b>' + pin.id + '. ' + esc(pin.name) + '</b>, ' + esc(DS.ZONES[pin.zone].name) + '</small>' : next ? '<small class="mnext">다음 <b>' + next.id + '. ' + esc(next.name) + '</b>, ' + esc(DS.ZONES[next.zone].name) + '</small>' : '') +
    (nb ? '<small class="mbty">현상 수배 ' + nb + '건. 「수배」 칸</small>' : '') + (G.scn || G.ending ? '' : '<small class="mtip' + (duel ? ' warn">' + duel : ask ? ' warn">필드 보스 앞. 맞설지 먼저 고른다' : held ? ' warn">방금 맞았다. 3초 동안 안 맞으면 간다' : '">어느 곳이든 누르면 바로 간다') + '</small>') + '</div>';
  var html = (fit ? '' : card) + '<div class="mapgrid' + (G.scn || G.ending || held ? ' off' : '') + '">' + (fit ? card.replace('class="mapnow infit"', 'class="mapnow infit" style="grid-column:1/5;grid-row:' + fitR + '"') : '') + cells + '</div>' +
    '<p class="maplg"><span><i class="k here"></i>여기</span><span><i class="k goal"></i>' + (pin ? '목표' : '다음 시나리오') + '</span><span><i class="k hard"></i>권장보다 낮음</span><span><i class="k town"></i>마을</span><button class="mgq sm' + (FOLD.maphelp ? ' on' : '') + '" data-pfold="maphelp" aria-expanded="' + !!FOLD.maphelp + '" aria-label="지도 읽는 법">?</button></p>' +
    (FOLD.maphelp ? '<p class="hint maphelp">맞고 3초 동안은 갈 수 없다. 칸 아래 숫자는 권장 단. ⚠ 표시는 지금 부대에 위험한 곳이다. 칸 구석의 금빛 숫자는 그 지역에 남은 시나리오 수다.</p>' : '') +      // 3.0.0: 읽는 법은 「?」 뒤로
    (DS.miniHtml ? DS.miniHtml() : '');      // 2.14.0: 지금 선 들판의 큰 지도 (minimap.js)
  // 시나리오: 다음 것 먼저 크게, 끝낸 것은 누르면 그 입구 앞으로, 잠긴 것은 한 줄로 줄인다
  var rows = '', done = [], rest = [];      // 2.13.0: 잠긴 시나리오가 없다 — 끝내지 않은 것은 모두 「남은 시나리오」로 바로 간다
  var egA = !!(DS.egActive && DS.egActive(s)), isDone = function (sc) { return egA ? !!s.eg.c[sc.id] : !!s.cleared[sc.id]; };      // 다음 세대의 장이 열려 있으면 그 장에서 깬 것으로 가른다
  DS.SCENARIOS.forEach(function (sc) { if (isDone(sc)) done.push(sc); else if (!(next && next.id === sc.id)) rest.push(sc); });
  if (DS.r2Sort) { rest = DS.r2Sort(s, rest); done = DS.r2Sort(s, done); }      // 2.17.0 r2: 두 번째 길은 걸음 차례로
  // 2.6.1: 줄마다 보스 얼굴 · 이번 대의 훈수 · 3 · 13 · 24번에서 고른 길 · 보스 전리품(찾았으면 그림, 아니면 ?). 읽기만 한다 (저장 칸 없음)
  function scRow(sc, isNext, open) {
    if (egA && !sc.gen) sc = DS.egScn(sc.id, s.eg.gen, s);      // 2.17.0 r2: 두 번째 길의 판 (레벨 · 권장이 그 길의 것)
    var why = mapScnWhy(sc), z = DS.ZONES[sc.zone], hereG = G.zone && !G.scn && G.zone.id === sc.zone, B = sc.boss && DS.BOSSES[sc.boss], tg = '';
    var isPin = !!(pin && pin.id === sc.id), rt = (isNext || open) && DS.recTag ? DS.recTag(s, sc) : null;      // 2.14.0: 고른 목표 · 지금 부대에게 어떤가 (입구 창과 같은 꼬리표)
    if (isPin) tg += '<i class="mt goal">목표</i>';
    if (sc.r2 && DS.r2MapTag) tg += DS.r2MapTag(sc);      // 2.17.0 r2: 그 판의 비틀기
    if (rt && rt.tag) tg += '<i class="mt rk ' + rt.k + '">' + rt.tag + '</i>';
    if (DS.starsTag && ((!isNext && !open) || (DS.starsOf && DS.starsOf(s, sc.id)))) tg += DS.starsTag(s, sc.id);      // 4.2.0 별 모으기 (stars.js)
    if (!isNext) tg += DS.msnDone && DS.msnDone(s, sc.id) ? '<i class="mt ok">훈수 ✓</i>' : open ? '' : '<i class="mt">훈수</i>';
    var ck = DS.chPick ? DS.chPick(s, sc.id) : '', CT = DS.CHOICE_TXT && DS.CHOICE_TXT[sc.id];
    if (ck && CT && CT[ck] && CT[ck].tag) tg += '<i class="mt ch">' + esc(CT[ck].tag) + '</i>';
    var uq = DS.bossUniq ? DS.bossUniq(sc) : [], got = uq.filter(function (u) { return DS.legFound && DS.legFound(s, u); });
    if (uq.length) tg += got.length ? '<i class="mt lt ok">' + (DS.iconHtml ? DS.iconHtml('gear', got[0], { size: 18 }) : '') + '전리품 ✓</i>' : '<i class="mt lt">전리품 ?</i>';
    return '<button class="msl' + (isNext ? ' next' : ' done') + (isPin ? ' pin' : '') + (why ? ' off' : '') + '" data-scn="' + sc.id + '"><i class="num">' + sc.id + '</i><span class="mface">' + (B ? sprTag(B.sprite, B.pal, 1.5) : '<i>방어</i>') + '</span><span class="tx"><b>' + esc(sc.name) + '</b><small>' + esc(z.name) + (isNext || open ? ', 권장 ' + lv(DS.recLOf ? DS.recLOf(sc) : sc.L) : '') + (why && isNext ? '<em>' + esc(why.replace(z.name + ' — ', '')) + '</em>' : '') + '</small>' + (tg ? '<span class="mtags">' + tg + '</span>' : '') + '</span>' +
      '<span class="go">' + (why ? (held && !ask && !G.scn ? '잠시 뒤' : '못 감') : hereG ? '입구로' : '바로 가기') + '</span></button>';
  }
  var scT = DS.SCENARIOS.length, walk = s.runs && s.runs.n ? s.runs.n + 1 : 0;
  var listHead = '<h4 id="hjscn">시나리오</h4><p class="msl-run"><span class="mrh"><b class="num">' + scT + '</b>판 가운데 <b class="num">' + done.length + '</b>판' + (walk ? ' · ' + walk + '번째 걸음' : '') + '</span><i class="mbar" aria-hidden="true"><u style="width:' + Math.round(done.length / scT * 100) + '%"></u></i>' + (DS.starsLine ? DS.starsLine(s) : '') +
    (walk ? '<small>대가 끊겨 처음부터 다시 걷는다. 지난 길은 ' + (s.runs.hist && s.runs.hist.length ? s.runs.hist[s.runs.hist.length - 1].c : s.runs.bc || s.runs.best) + '판을 끝냈다</small>' : '') + '</p><div class="mslist">';      // 2.3.2 · 2.6.1: 걸음 수 앞에 「30판 가운데 n판」
  if (next) rows += scRow(next, true);
  else rows += '<p class="hint">모든 시나리오를 마쳤다.</p>';
  if (rest.length) { rows += '<p class="mshd" id="hjrest">다음 판 외에 남은 시나리오 ' + rest.length + ', 순서 없이 아무 것이나. 누르면 그 판이 목표가 된다</p>'; rest.forEach(function (sc) { rows += scRow(sc, false, true); }); }
  var pz = mapPitZone();
  if (pz) { var pf = s.pitBest || 0, pw = DS.warpWhy ? DS.warpWhy(pz) : ''; rows += '<button class="msl pit' + (pw ? ' off' : '') + '" data-wpit="1"><i class="num">' + (pf || 1) + '층</i><span class="mface"><i>갱도</i></span><span class="tx"><b>바닥 없는 갱도</b><small>' + esc(DS.ZONES[pz].name) + ', ' + (pf ? '최고 ' + pf + '층, 시작 층 선택' : '1층부터 내려간다') + '</small></span><span class="go">' + (pw ? (held && !ask && !G.scn ? '잠시 뒤' : '못 감') : '바로 들어가기') + '</span></button>'; }
  if (done.length) { rows += '<p class="mshd" id="hjdone">끝낸 시나리오 ' + done.length + (done.length > 1 ? ', 최근 것부터' : '') + '</p>'; done.slice().reverse().forEach(function (sc) { rows += scRow(sc, false); }); }
  var jump = '<nav class="hjump mapj">' + (DS.miniHtml && G.zone && !G.zone.town && !G.scn ? '<button class="chipbtn" data-hj="field">이 들판</button>' : '') + '<button class="chipbtn" data-hj="scn">전체 ' + scT + '</button>' + (rest.length ? '<button class="chipbtn" data-hj="rest">남은 ' + (scT - done.length) + '</button>' : '') + (done.length ? '<button class="chipbtn" data-hj="done">끝낸 ' + done.length + '</button>' : '') + (pz ? '<button class="chipbtn" data-wpit="1">갱도</button>' : '') + '</nav>';      // 2.18.0: 갱도는 맨 위 칩 하나로 바로      // 2.14.0: 긴 목록으로 건너뛰는 단추
  // 5.15.0: 다음 입구는 맨 위에, 갱도 단추는 지도 위와 아래에 하나씩 둔다.
  var pitCard = '';
  if (pz) {
    var pf2 = s.pitBest || 0, pw2 = DS.warpWhy ? DS.warpWhy(pz) : '', kp = DS.BOSSES && DS.BOSSES.keeper;
    pitCard = '<button class="mpit' + (pw2 ? ' off' : '') + '" data-wpit="1" aria-label="바닥 없는 갱도로 간다">' + (kp ? '<span class="mpit-f" aria-hidden="true">' + sprTag(kp.sprite, kp.pal, 2) + '</span>' : '') +
      '<span class="mpit-t"><b>바닥 없는 갱도</b><small>' + (pf2 ? '최고 ' + pf2 + '층. ' : '') + (pf2 >= 5 ? '5층 단위로 다시 도전하거나 다음 층부터 이어간다' : '끝없이 내려간다. 깬 층 다음부터 이어갈 수 있다') + '</small></span><span class="mpit-go">' + (pw2 ? '지금은 못 감' : '들어가기') + '</span></button>';
  }
  var focus = pin || next, target = '';
  if (focus) {
    if (DS.r2Row) focus = DS.r2Row(s, focus);
    var boss = focus.boss && DS.BOSSES[focus.boss], tag = DS.recTag(s, focus), block = mapScnWhy(focus);
    target = '<button class="map-target' + (block ? ' off' : '') + '" data-maptarget="' + focus.id + '">' +
      '<span class="target-face" aria-hidden="true">' + (boss ? sprTag(boss.sprite, boss.pal, 2) : U.svg('shield', 26)) + '</span>' +
      '<span class="target-main"><small>' + (egA ? s.eg.gen + '대째 · ' + (pin ? '목표' : focus.r2 ? '두 번째 길' : '아는 길') : pin ? '고른 목표' : '다음 시나리오') + ' · ' + esc(DS.ZONES[focus.zone].name) + '</small>' +
      '<b>' + focus.id + '. ' + esc(focus.name) + '</b><small>권장 ' + lv(DS.recLOf ? DS.recLOf(focus) : focus.L) +
      '<em class="' + tag.k + '">' + esc(tag.tag || '권장 충족') + '</em></small></span>' +
      '<strong>' + (block ? '못 가는 이유' : '입구로 ›') + '</strong></button>';
  }
  if (egA && !DS.egPassOn(s) && !DS.r2Offer(s) && (!focus || focus.id !== DS.EG.last || DS.egCanFinish(s))) {
    var won = DS.egCanFinish(s), finalId = DS.EG.last;
    var way = won ? 'data-eg="finish" data-gen="' + s.eg.gen + '"' : 'data-scn="' + finalId + '"';
    var hint = won ? (DS.r2On(s) ? '지금 마치면 완주 공훈과 기념패는 없어요.' : '다시 싸우지 않아도 돼요.') : '앞선 판이 남아도 이기면 장이 끝나요.';
    target += '<button class="eg-final" ' + way + '><span><b>' + finalId + '화 · ' + esc(DS.scn(finalId).name) + (won ? ' 승리' : '') +
      '</b><small>' + hint + '</small></span><strong>' + (won ? '장 마치기' : '입구로') + ' ›</strong></button>';
  }
  return target + jump + DS.journeyLink(s) + (DS.reelLink ? DS.reelLink(s) : '') + html + pitCard + listHead + rows + '</div>';
}
// 지도에서 누른 것: 지역 칸(data-z)·시나리오 줄(data-scn)·갱도(data-wpit). 확인 없이 한 번에 옮기고, 못 가면 까닭을 토스트로. 지금 있는 지역은 눌러도 아무 일 없다.
DS.journeyGate = function (id) { mapTap({ dataset: { scn: id } }, null); };
function mapTap(el, o) {
  var scenario = el.dataset.scn || el.dataset.maptarget || el.dataset.firstgate;
  var s = G.save, id = null, pick = null, open = false, why = '';
  if (el.dataset.z) {
    id = el.dataset.z;
    if (G.zone && G.zone.id === id && !G.scn) return;      // 실수 방지: 지금 있는 곳은 그대로
    why = mapZoneWhy(id);
  } else if (scenario) {
    var sc = DS.scn(+scenario); if (!sc) return;
    id = sc.zone; open = true; why = mapScnWhy(sc);
    pick = function (p) { return p.t === 'gate' && p.ids.indexOf(sc.id) >= 0; };
  } else if (el.dataset.wpit) {      // 2.18.0: 갱도는 걸어가지 않고 그 자리에서 입장 창을 연다 (끝나면 들어간 자리로 돌아온다)
    id = mapPitZone(); if (!id) return;
    why = DS.warpWhy ? DS.warpWhy(id) : '';
    if (why || !DS.openPit) { A('cancel'); toast(why || '지금은 갈 수 없다', 2800); return; }
    A('ok'); o.close(); DS.openPit(null); return;
  }
  if (!id) return;
  if (!why && !DS.warpTo) why = '지금은 갈 수 없다';
  if (why) { A('cancel'); toast(why, 2800); return; }
  if (!scenario && DS.dangerGate && DS.dangerGate(id)) return;      // 4.0.6: 위험한 곳은 한 번 경고, 다시 누르면 간다
  if (o) o.close();
  G.gateWant = scenario ? +scenario : null;      // 2.13.0: 한 입구에 여럿이면 이 시나리오로 연다 (못 가면 남기지 않는다)
  if (scenario && DS.pinSet && !(DS.egActive && DS.egActive(s) ? s.eg.c[+scenario] : s.cleared[+scenario])) DS.pinSet(s, +scenario);      // 2.14.0: 남은 판을 고르면 그 판이 목표 (「다음」을 고르면 풀린다 · 끝낸 판은 그대로)
  var r = DS.warpTo(id, pick, open, scenario ? true : undefined);      // 곧 입구가 열리니 같은 제목을 알림으로 덮지 않는다
  if (r) toast(r, 2600);
}
function tabOpt() {
  var o = G.save.opt;
  return '<nav class="hjump stk ojump">' + [['o1', '소리'], ['o2', '조작'], ['o3', '화면'], ['o4', '들판'], ['o5', '기록']].filter(function (x) { return x[0] !== 'o4' || DS.fieldOptRow; }).map(function (x) { return '<button class="chipbtn" data-hj="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</nav>' +      // 2.20 탭 손질: 설정을 묶고 묶음으로 건너뛴다
    '<h4 class="ogh" id="hjo1">소리</h4><div class="row"><div class="tx"><b>효과음</b></div><button class="btn small' + (o.sfx ? ' gold' : '') + '" data-opt="sfx">' + (o.sfx ? '켬' : '끔') + '</button></div>' +
    '<div class="row"><div class="tx"><b>배경음</b></div><button class="btn small' + (o.bgm ? ' gold' : '') + '" data-opt="bgm">' + (o.bgm ? '켬' : '끔') + '</button></div>' +
    '<div class="row"><div class="tx"><b>진동</b><small>거절, 기술, 큰 피해에 짧게 떨린다 (안드로이드)</small></div><button class="btn small' + (o.hap !== false ? ' gold' : '') + '" data-opt="hap">' + (o.hap !== false ? '켬' : '끔') + '</button></div>' +
    '<h4 class="ogh" id="hjo2">조작</h4>' +
    (DS.Joy ? DS.Joy.opt() : '') +      // r40: 이동 방식 조이스틱/터치 · 조이스틱 자리 (joystick.js)
    '<div class="row"><div class="tx"><b>화면 켜 두기</b><small>보고만 있어도 화면이 꺼지지 않는다' + (DS.wakeOk && !DS.wakeOk() ? ' (이 브라우저는 지원하지 않는다)' : '') + '</small></div><button class="btn small' + (o.wake !== false ? ' gold' : '') + '" data-opt="wake">' + (o.wake !== false ? '켬' : '끔') + '</button></div>' +
    '<h4 class="ogh" id="hjo3">화면과 연출</h4>' +
    (DS.phoneControls ? DS.phoneControls() : '') +
    '<div class="row"><div class="tx"><b>움직임 줄이기</b><small>흔들림, 튀는 움직임, 번쩍임을 줄인다. 비워 두면 기기 설정을 따른다</small></div><button class="btn small' + (DS.calmFx && DS.calmFx() ? ' gold' : '') + '" data-opt="calm">' + (o.calm == null ? (DS.calmFx && DS.calmFx() ? '켬 (기기)' : '끔') : o.calm ? '켬' : '끔') + '</button></div>' +
    '<div class="row"><div class="tx"><b>그림 느낌</b><small>고급은 검정과 아이보리, 가는 금빛 선, 누빔 무늬로 그린다. 예전 그림으로 돌릴 수 있다</small></div><div class="seg" role="group" aria-label="그림 느낌">' +
      [['1', '고급'], ['0', '예전']].map(function (x) { return '<button data-lux="' + x[0] + '"' + ((DS.LUX ? '1' : '0') === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>' +
    '<div class="row"><div class="tx"><b>사건 연출</b><small>혼인, 출생, 죽음, 가문이 열릴 때 같은 큰 일을 보여 준다. 보통은 누르면 닫히고, 짧게는 저절로 닫힌다</small></div><div class="seg" role="group" aria-label="사건 연출">' +
      [['full', '보통'], ['short', '짧게'], ['off', '끔']].map(function (x) { return '<button data-cine="' + x[0] + '"' + ((o.cine || 'full') === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>' +
    '<div class="row"><div class="tx"><b>효과</b><small>기술과 필살기의 빛, 불티. 느린 기기라면 가볍게</small></div><div class="seg" role="group" aria-label="효과">' +
      [['full', '보통'], ['lite', '가볍게']].map(function (x) { return '<button data-fxq="' + x[0] + '"' + ((o.fxq === 'lite' ? 'lite' : 'full') === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>' +
    '<div class="row"><div class="tx"><b>죽음 연출</b><small>아군이 영영 쓰러질 때 화면을 확대해 마지막 모습을 보여 준다</small></div><button class="btn small' + (o.dfx !== false ? ' gold' : '') + '" data-opt="dfx">' + (o.dfx !== false ? '켬' : '끔') + '</button></div>' +
    '<div class="row"><div class="tx"><b>전투 대사</b><small>싸우는 동안 가끔 가문마다 제 말버릇을 말풍선으로 한다</small></div><button class="btn small' + (o.bark !== false ? ' gold' : '') + '" data-opt="bark">' + (o.bark !== false ? '켬' : '끔') + '</button></div>' +
    '<div class="row"><div class="tx"><b>지도 보기</b><small>한 화면에 보이는 땅. 멀리 볼수록 그림이 작아진다</small></div><div class="seg" role="group" aria-label="지도 보기">' +
      DS.ZOOM_KEYS.map(function (x) { return '<button data-zoom="' + x[0] + '"' + ((o.zoom || 'mid') === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>' +
    '<div class="row"><div class="tx"><b>작은 지도</b><small>들판 화면 오른쪽 위에 작은 지도를 띄운다. 누르면 지도가 열린다</small></div><button class="btn small' + (o.mini !== false ? ' gold' : '') + '" data-opt="mini">' + (o.mini !== false ? '켬' : '끔') + '</button></div>' +
    '<div class="row"><div class="tx"><b>가문원 이름표</b><small>필드에서 가문원 발밑에 이름 표시</small></div><div class="seg" role="group" aria-label="가문원 이름표">' +
      [['sel', '선택 가문'], ['all', '모두'], ['off', '끔']].map(function (x) { return '<button data-mtag="' + x[0] + '"' + ((o.mtag || 'sel') === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>' +
    (DS.fieldOptRow ? '<h4 class="ogh" id="hjo4">들판</h4>' + DS.fieldOptRow(o) : '') +      // r47: 들판 습격 (field.js) · 사냥 수칙 · 몬스터 도감 · 숙적
    '<h4 class="ogh" id="hjo5">소식과 기록</h4><div class="row"><div class="tx"><b>공지사항 <i class="own">v' + DS.VERSION + '</i></b><small>버전별 변경 사항과 저장 안내</small></div><button class="btn small" data-opt="notes">보기</button></div>' +
    '<div class="row"><div class="tx"><b>기록</b><small>끝낸 시나리오, 쓰러뜨린 적, 깃대에 새긴 이름들</small></div><button class="btn small" data-opt="record">보기</button></div>' +
    (DS.Move ? DS.Move.opt() : '') +      // r7 migrate: 새 집으로 이사 (claude 판) / 이사해 온 저장 (Firebase 판)
    (DS.Online ? DS.Online.opt() : '') +      // r4 online: 공개 기록·클라우드 저장 칸 (online.js)
    '<h4>게임 정보</h4><p class="hint">고전 실시간 전술 RPG에서 영감을 받아 새로 만든 게임입니다. 저장은 이 브라우저에 남고, 로그인하면 계정에도 올라갑니다.</p>' +
    '<p class="credit">글꼴 Pretendard © Kil Hyung-jin, Galmuri © Lee Minseo, 모두 SIL Open Font License 1.1 (이름을 바꾼 부분 집합)</p>' +
    '<div class="dangerz one"><button class="btn red wide" data-opt="reset">처음부터 다시 시작</button></div>';
}
// 도움말: 시나리오팀 글(DS.LORE.help = [{ h, short?, items }])을 그린다. 묶음 제목 칩을 누르면 그 묶음으로 건너뛴다.
function tabHelp() {
  // r12 screen: 4.0 도움말. 게임 안 글이라 반말, 한 줄에 한 가지. 규칙과 숫자는 코드에서 읽어 그대로 쓴다.
  // 2.4.1: 묶음마다 끝에 가벼운 한마디 하나(규칙이 아닌 줄은 규칙처럼 읽히지 않게), 맨 끝에 「세계」 묶음 — 이야기의 말 (2.4.0 에 쓴 글. 화면이 읽지 않던 lore.js 의 옛 도움말 표에 들어가 보이지 않던 것)
  var S = [
    ['사람과 가문', '가문', [
      '연맹에는 <b>맹주</b> 한 명과 가문들이 있다. 가문들이 모여 <b>' + esc(DS.allyFull ? DS.allyFull(G.save) : '연맹') + '</b>을 이룬다. 맹주는 자기가 선 가문의 가주다. 연맹의 이름은 대가 바뀌어도 그대로다.',
      '<b>싸움에는 셋이 나간다.</b> 맹주와 고른 가주 둘이다. 맹주의 어른 가문원은 늘 함께 싸운다. 나머지 가주는 쉰다. <b>11단은 언제나 혼자 나간다.</b> 맹주가 아닌 11단이 나가면 맹주도 쉰다. 쉬는 가주는 싸우지 않아 쓰러지지 않고, 나이는 그대로 먹는다.',
      '출전은 부대 탭의 병과 칸에서 <b>출전, 쉼</b>을 눌러 바꾼다. 「바꾸기」를 누르면 그 병과의 대표 영웅을 고른다. 시나리오와 갱도 입구에서는 얼굴을 눌러 바꾼다. 나간 가주를 누르면 쉬고 그 자리는 <b>빈 채로</b> 남는다. 쉬는 가주를 누르면 빈 자리에 들어간다. 자리가 찼으면 먼저 한 사람을 쉬게 한다. 셋을 다 채우지 않고 나가도 된다. 처음에는 가장 센 둘이 나간다. 나간 가주가 쓰러져도 뒤를 이은 사람이 있으면 그 가문이 그대로 나간다. 뒤를 이은 사람이 쉬는 가주보다 5레벨 넘게 낮거나 가문이 비면, 쉬는 가주 가운데 가장 센 이가 저절로 나선다.',
      '가문은 가주의 레벨로 싸우고, 가문 공훈과 가주의 등급만큼 강해진다.',
      '사람의 자리는 셋이다. <b>가주</b>는 가문을 이끌고 싸운다. <b>막사</b>는 모집한 영웅이 기다리는 곳 하나로, 가문에 매이지 않고 싸우지 않는다. <b>가문원</b>은 맹주 집 사람(아이, 배우자)으로, 어른이면 모두 맹주를 따라 싸운다.',
      '가주가 쓰러지거나 천수를 누리거나 맹주가 되어 떠나면 그 가문은 <b>레벨과 단을 잃는다</b>. 싸움 밖에서 막사의 <b>같은 병과</b> 가운데 등급, 레벨이 가장 나은 이가 저절로 가주가 된다. 새 가주는 제 레벨 그대로 싸운다. 같은 병과가 없으면 그 가문은 <b>빈 가문</b>으로 남아 싸우지 않는다. 공훈은 가문에 남는다. <b>떠난 가주나 맹주가 입던 장비는 모두 가방으로 돌아온다.</b> 뒤를 이은 사람은 장비 없이 시작하니 가문 창에서 다시 입힌다.',
      '빈 가문을 채우는 길은 둘이다. <b>영웅관</b>에서 모집하거나, 맹주의 <b>어른 아이</b>를 그 가문의 가주로 보낸다. 보낸 아이는 그 가문의 병과를 받는다. 맹주의 자리는 늘 이어지니 싸울 이가 아무도 없어지는 일은 없다.',
      '<b>가문은 영웅관에서 열린다.</b> 처음에는 맹주의 가문 하나뿐이다. 닫힌 가문의 병과가 나오면 그 영웅이 가주가 되어 가문이 열린다. 시나리오를 깨도 가문은 오지 않는다.',
      '<b>영웅 모집</b>은 비싸다. 한 번에 한 사람이다. 빈 가문(영웅관이 열 수 있는 닫힌 가문과 가주가 없는 가문)이 많을수록 싸고, 하나뿐이거나 없으면 넷일 때의 네 배다. 부를 때마다 값이 오르고 계절이 지나면 조금씩 내려간다. 모집권은 시나리오 ' + (DS.TICKET_EVERY || 10) + '개마다 한 장, 예전에 가문이 합류하던 시나리오(2, 3, 4, 5, 6, 7, 9, 11, 13번)는 처음 깨면 한 장 더 준다.',
      '병과는 무작위다. 닫힌 가문의 병과가 선 가문보다 ' + DS.HOUSE_OPEN.w + '배 잘 나오고, ' + DS.HOUSE_OPEN.pity + '번 연달아 못 열면 다음 모집은 반드시 닫힌 가문을 연다. 선 가문의 병과가 나오면 그 가문이 비어 있을 때 곧바로 가주, 아니면 막사로 간다. 맹주와 같은 병과면 막사에서 맹주의 뒤를 받친다. 막사는 ' + DS.MERC_MAX + '명까지다.',
      '막사의 사람은 같은 병과 가주가 얻는 경험치의 ' + Math.round(DS.BAL.sbShare * 100) + '%를 함께 얻는다. 같은 병과 가주와 자리를 바꿀 수 있고, 물러난 가주는 막사로 간다. 막사의 사람은 방출할 수 있다. 가주를 그냥 내리는 길은 없다.',
      '혼인, 아이, 입양, 가계도는 <b>맹주의 계보</b>에만 있다. <b>맹주가 쓰러지면 누가 이을지 고른다.</b> 어른 자식, 막사의 같은 병과, 다른 가문의 가주 가운데 하나다. 고를 이가 없으면 대가 끊기고 스무 해가 흐른다. <b>깬 시나리오는 사라져 1번부터 다시 걷는다</b>(처음 깬 보상은 다시 받는다).',
      '<b>쓰러진 사람은 돌아오지 않는다.</b> 가주도, 가문원도 그렇다. 많이 다치면 스스로 물러난다. 한 사람 한 사람이 귀하다.',
      '싸울 때 훈수는 한 사람이 맡는다. 금빛 테는 한 명을 더 잡을 차례, 초록빛 테는 체력을 채울 사람이다.']],
    ['등급, 단, 가문 공훈', 0, [
      '<b>등급</b>은 타고난 그릇이다. 모집하거나 태어날 때 정해지고 바뀌지 않는다. 등급이 높은 사람이 가주가 되면 가문이 더 강해진다. 맹주 자리는 영웅 밑으로 치지 않는다. 등급이 높을수록 경험치도 빨리 쌓인다.' +      // r45 표 · r44 숫자
        '<table class="htab"><thead><tr><th>등급</th><th>가문원</th><th>가주일 때</th><th>성장</th></tr></thead><tbody>' + DS.GRADES.slice(1).map(function (q, i) { var pc = DS.potMul ? Math.round((DS.potMul({ pot: i + 1 }) - 1) * 100) : 0; return '<tr><th style="color:' + q.col + '">' + q.name + '</th><td class="num">×' + q.mul.toFixed(2) + '</td><td class="num">×' + DS.BN.gmul[i + 1].toFixed(2) + '</td><td class="num">' + (pc > 0 ? '+' : pc < 0 ? '−' : '±') + Math.abs(pc) + '%</td></tr>'; }).join('') + '</tbody></table>',
      '<b>단과 레벨</b>은 사람마다 따로다. 싸우면 경험치를 얻어 오르고, 10레벨마다 단이 오른다. 단이 오를 때마다 기질에 맞는 능력치가 하나씩 더 오른다. 합일하지 않은 사람은 7단 Lv10에서 멈춘다.',
      '<b>가문 공훈</b>은 가문의 레벨이다. 그 가문의 가주가 싸우고 이길수록 가문에 쌓이고, 계급이 오르면 가주(맹주 가문은 가문원도)가 강해진다. 공훈은 대를 넘어 쌓이고 스무 해가 흘러도 그대로다. 사람의 레벨은 스무 해의 평화 동안 모두 1단 Lv1로 돌아간다. 가문 목록과 위쪽 초상은 맹주 다음에 공훈 계급, 합류 차례로 선다.' +
        '<table class="htab"><thead><tr><th>계급</th><th>공훈</th><th>가주</th><th>가문원</th></tr></thead><tbody>' + DS.HVET.map(function (q, i) { return '<tr><th>' + DS.hName(i) + '</th><td class="num">' + q.at + '</td><td class="num">+' + q.pct + '%</td><td class="num">×' + q.mul.toFixed(2) + '</td></tr>'; }).join('') + '</tbody></table>',
      '가문에서 태어난 아이는 등급이 높을수록 경험치가 빨리 쌓인다. 고급과 영웅의 가운데가 보통이고, 일반은 30% 느리고 전설은 30% 빠르다.',
      '<b>대물림</b>: 맹주가 바뀌면 다음 맹주는 선대와의 레벨 차이 가운데 일부를 잇는다. 공훈 계급이 높을수록 많이 잇는다.' + '<table class="htab"><thead><tr><th>누가</th><th>신참</th><th>' + esc(DS.hName(DS.HVET.length - 1)) + '</th></tr></thead><tbody>' + [['맹주의 핏줄', 'kid'], ['맹주의 양자', 'adopt']].map(function (r) { var H = DS.HEIR[r[1]]; return '<tr><th>' + r[0] + '</th><td class="num">' + Math.round(H[0] * 100) + '%</td><td class="num">' + Math.round(H[1] * 100) + '%</td></tr>'; }).join('') + '</tbody></table>' + '<small>다른 가문의 가주를 맹주로 세우면 그 사람 가문의 계급으로 양자 몫을 잇는다. 막사에서 저절로 이은 이는 제 레벨 그대로다.</small>',
      '위쪽 초상: 아래 알약은 그 가문 가주의 「단과 레벨」, 오른쪽 위 표식은 <b>가문 공훈</b>이다. 갈매기 하나 숙련, 둘 고참, 셋 정예, 별 용사, 빛나는 별 불멸, 그 위로 명가, 명문, 천하명문.',
      '사람의 등급과 단은 인물 정보의 단계표에서, 가문 공훈은 가문 창 맨 위에서 본다.',
      (DS.WI_P && DS.WI_P.only ? '영웅관에는 위인만 온다. 같은 위인이 또 오면 각성한다. 각성한 위인이 또 오면 ' + DS.WI_YOUNG.years + '살 젊어진다. 위인 도감에서 ' + DS.WI_WISH.max + '명까지 찜해 두면 한 번에 ' + DS.WI_WISH.p + '%로 그 가운데 한 사람이 오고, ' + DS.WI_WISH.pity + '번 안에는 반드시 온다. 누가 와도 사람은 다 귀하다.' :
      '모집 확률은 일반 ' + DS.GRADES[1].p + '%, 고급 ' + DS.GRADES[2].p + '%, 영웅 ' + DS.GRADES[4].p + '%, 전설 ' + DS.GRADES[5].p + '%다. 위인은 ' + (DS.WI_P ? DS.WI_P.rate : 5) + '%이고 전설 안에 든다. 안 나와도 사람은 다 귀하다.')]],
    ['조작', 0, [
      '<b>화면 왼쪽 아래를 누른 채 끌면 조이스틱으로 이동</b>, <b>적을 누르면 공격</b>. 선택한 가문이 앞장서고 나머지가 따라온다. 손을 떼면 그 자리에 선다.',
      '전민동에서 간판을 누르면 가게로 간다. 엑스포코아는 잡화점, 대화공단은 대장간이다. 마을 사람과 입구, 출구도 눌러서 간다. PC에서는 WASD나 방향키로도 걷는다.',
      '설정의 <b>이동 방식</b>에서 예전처럼 땅을 눌러 이동하는 <b>터치</b>로 바꿀 수 있다. 조이스틱을 늘 같은 자리에 두는 고정도 있다.',
      '위쪽 초상화를 눌러 가문을 고른다. 고른 가문은 아래 정보 줄 왼쪽에 문장과 이름으로 보이고, 맨 아래 줄 <b>조작·태세</b> 칸은 그 가문 하나만 바꾼다.',
      '<b>조작 자동/수동</b>: 자동이면 알아서 싸우고 기술과 필살기도 쓴다. 수동이면 내가 누른 대로 움직인다.',
      '<b>기술 예약</b>: 자동 전투 중 쓸 수 없는 기술을 누르면 예약된다. 쓸 수 있게 되면 가장 먼저 쓴다. 다시 누르면 취소. 예약한 기술은 단추에 「예약」, 위쪽 초상에 「예」가 붙는다. 필살기도 덜 찼으면 예약된다.',
      '<b>위인 고유기</b>는 각자 2단에 익힌다. 들판과 본편에서 조건이 맞으면 저절로 쓰며, 다시 쓰려면 12초가 걸린다. 사람 창과 위인 도감에서 볼 수 있다.',
      '<b>필살기</b>는 누구나 하나씩 타고나고 개인 5단에 깨어난다. 기술 줄 왼쪽 끝 ✦ 칸은 지금 조작하는 가문의 가주 것이다. 누르면 겨누지 않고 바로 쓴다. 조작이 자동인 가문은 게이지가 차면 쓸 때를 골라 스스로 쓴다. 보스가 있으면 보스에게, 아니면 여럿을 맞힐 때. 아끼고 싶으면 그 가문을 수동으로 두면 된다. 조작하던 사람이 쓰러지면 맹주의 것으로 바뀐다.',
      '<b>추모등</b>은 시나리오와 갱도에서 한 싸움에 한 번 켠다. 아이템 줄 넷째 칸에서 먼저 간 동료의 이름을 고르면 등불이 ' + DS.SHADE.dur + '초 동안 그 동료의 기술로 부대를 돕는다. 등불은 고칠 수 없다. 맹주가 자동이면 가주가 위태로울 때 스스로 켠다. 들판과 연무장에서는 쓸 수 없다.',
      '<b>태세 돌격/호위</b>: 맹주를 따르는 가문원에게만 있다. 돌격은 먼저 달려들고, 호위는 맹주 곁의 적만 상대한다.',
      '<b>전체 자동</b>을 켜면 모든 가문이 자동이 되어 적을 찾아 싸운다. 멈춤을 누르면 잠시 쉬며 명령을 내릴 수 있다.',
      '전투 중에 조이스틱으로 걸으면 자동이든 수동이든 그 걸음이 먼저다. 손을 떼면 잠시 그 자리를 지킨다.',
      '목표 줄을 누르면 <b>길 안내</b>가 시작된다. 지도에서 어느 지역이든 눌러 바로 이동한다. 위험한 곳은 ⚠ 표시가 붙고, 한 번 경고한 뒤 다시 누르면 들어간다.',
      '위, 위, 아래, 아래, 왼쪽, 오른쪽… 같은 비밀 명령은 없다. 가문은 데리고 나가야 큰다.']],
    ['전투', 0, [
      '<b>행동 게이지</b>가 차야 움직이고 공격한다. 한 칸 이동에 약 12, 공격에 40이 든다. 아래 정보 줄 오른쪽 모래시계가 지금 고른 가문의 게이지다.',
      '<b>기술은 게이지를 쓰지 않는다.</b> 마나만 들고, 한 번 쓰면 몇 초 뒤에 다시 쓸 수 있다. 남은 초는 단추 그림 위에 뜬다. 마나초는 한 번 쓰면 부대 모두 ' + ((DS.MANA_POT || {}).cd || 30) + '초 동안 못 쓴다.',
      '<b>어스름의 거래</b>: 갱도에서 세 층을 깰 때마다 카드 석 장 가운데 한 장을 받는다. 그 갱도가 끝날 때까지 힘이 쌓인다. 받을 때마다 적도 조금 세지고 층 골드가 10% 는다.',
      '<b>연계</b>: 한 가주의 기술이 맞은 적에게 3초 안에 다른 가주의 기술이 맞으면 20% 더 아프다. 셋째 가주까지 이으면 40%. 기술 단추가 빛나며 「연계 기회」가 뜰 때 쓰면 된다. 본편에서 적을 직접 겨눠 기술을 맞히면 동료가 이을 수 있는 기술이 뜬다. 하나를 누르면 그 동료가 같은 적을 노린다. 마나와 재사용 시간은 그대로다.',
      '<b>작전 카드</b>: 시나리오 입장 창에서 세 장 가운데 하나를 고를 수 있다. 「작전」은 얻는 것과 잃는 것이 함께 있고, 「내기」는 적이 세지는 대신 이기면 골드를 더 받는다. 안 골라도 된다.',
      '<b>행동 게이지는 싸울 때나 걸을 때나 같은 빠르기로 찬다.</b> 싸움이 끝나도 비워지지 않고, 마을에 들어가면 가득 찬다. 시나리오와 갱도는 가득 찬 채로 시작한다. 급하면 기운초를 쓴다.',
      '<b>체력과 마나도 싸움이 끝나면 그대로다.</b> 쉬면 아주 천천히 돌아온다. 급하면 약초, 치유 기술, 성당의 치료로 채운다. 기합으로는 안 찬다.',
      '<b>붉게 깜빡이는 칸</b>은 곧 공격이 떨어질 자리다. 게이지가 남아 있으면 부대가 알아서 피한다.',
      '들판의 적은 <b>들어온 길에서 멀수록 세다</b>. 쉬고 있는 무리의 발밑에 단과 레벨이 뜬다. 글자가 노란색이면 권장에 못 미치고, 붉은색이면 지금 부대에 위험하다.',
      '상성은 보병 ▶ 창병 ▶ 기병 ▶ 보병. 화살은 나는 적에게, 신성 공격은 잔상과 짙은 그늘에게 1.5배.',
      '들판에서는 가끔 <b>기습</b>이 온다. 무리가 사방에서 한꺼번에 몰려온다. 모두 물리치면 골드와 경험치를 더 준다.',
      '<b>맹주가 쓰러지면</b> 전투가 끝난 뒤에 누가 이을지 고른다. 시나리오 중이면 시나리오가 끝난 뒤에. 고르기 전에 게임을 꺼도 다시 켜면 그 창이 돌아온다.']],
    ['장비', 0, [
      '맹주와 가주는 <b>무기와 방어구</b>를 하나씩 장착한다. 누구나 어떤 장비든 장착한다. <b>병과에 맞지 않는 장비는 그 장비의 수치와 옵션 수치가 ' + Math.round((1 - DS.GEAR_OFF) * 100) + '% 깎인다.</b> 붉은 「' + esc(DS.gearOffTxt ? DS.gearOffTxt() : '병과 안 맞음') + '」 표시가 붙고, 비교 화살표와 자동 장착은 깎인 값으로 잰다. 기술, 특성, 사거리 같은 효과와 깎는 값은 그대로다.',
      '가문 창과 인물 창 맨 위의 <b>장비 칸</b>을 누르면 가방의 장비가 뜬다. 줄을 한 번 누르면 입고, 「가장 좋은 것」은 가장 나은 것을 입힌다. 강화도 거기서 한다. 위쪽 초상을 한 번 더 누르면 가문 창이 열린다.',
      '<b>강화 효과</b>는 +3에 생기고 +6, +9, +12, +20에 더 강해진다. 활은 치명타가 터지면 한 발 더 쏘고, 중갑은 체력이 40% 아래로 떨어지면 보호막을 준다. 가방에서 장비를 누르면 다음 효과가 보인다.',
      '장비에는 단이 없다. 공격, 방어 같은 수치는 <b>입은 사람의 레벨</b>을 따라 오르니, 마음에 드는 장비는 끝까지 쓸 수 있다.',
      '무기에 적힌 수치는 입은 사람의 <b>공격</b>에 그대로 더해진다. 마법 병과는 <b>마공</b>에, 무투가는 둘 다에 더해진다. 장비 칸을 누르면 뜨는 창에서 줄마다 <b>지금→입은 뒤</b> 수치와 전투력을 미리 볼 수 있다.',
      '등급은 셋이다. <b class="lg lg1">보통</b>, <b class="lg lg4">유니크</b>(옵션 하나나 둘), <b class="lg lg5">전설</b>(이름과 대표 효과가 정해진 물건). 이름과 그림 테두리의 색으로 등급을 표시한다. 사람의 등급도 색 이름표로 보인다. 전설은 지역마다 다르니 여러 곳을 사냥해 본다.',
      '<b>강화</b>는 대화공단 대장간(「마을 일」에서는 어디서나)에서 골드를 내고 한 단계씩, +' + DS.ENH.max + '까지. +1 성공 ' + DS.ENH.rate[1] + '%, 단계마다 낮아져 +5부터는 ' + DS.ENH.rate[DS.ENH.max] + '%. 실패하면 부서진다. 값은 단계가 오를수록 비싸다. 터져도 대장장이는 「이븐하게 안 익었네요」 할 뿐이다.',
      '+15까지는 <b>강화 보호 부적</b>을 쓰면 강화에 실패해도 장비가 부서지지 않는다. 골드로는 살 수 없다. 붉은 달 사냥, 깃술 조각 모으기, 낮은 레벨로 이기기, 근린공원에서 얻는다.',
      '<b>근린공원</b>은 전민동 성당 오른쪽에 있다. ' + (DS.BLADES ? fmtN(DS.BLADES.price) : '10,000') + '골드를 바치고 칼 한 자루를 뽑는다. ' + (DS.bladesBoard ? esc(DS.bladesBoard()) : '') + ' 가방이 가득 차도 전설은 남는다. 더 약한 장비는 그 자리에서 팔릴 수 있다. 「마을 일」에서는 어디서나 뽑는다.',
      '가방의 <b>보통 팔기</b>와 <b>유니크 팔기</b>는 안 쓰는 장비를 한 번에 판다. 안 쓰는 유니크 30점은 <b>유니크 제물</b>로 전설 1점과 바꾼다. <b>골라서 팔기</b>에서 <b>전설</b>을 누르면 강화한 전설까지 모두 고른다. <b>보통</b>과 <b>유니크</b>는 강화했거나, 옵션이 아주 좋거나, 지금 입은 것보다 좋은 장비를 남긴다. <b>남긴 것도 고르기</b>를 누르면 함께 고른다. 등급으로 고를 때는 잠근 장비와 유품이 빠진다. 남길 장비는 체크를 풀고 아래 붉은 단추로 목록과 금액을 확인한다.']],
    ['성장과 합일', 0, [
      '경험치는 <b>사람마다</b> 받는다. 싸우는 맹주, 가주, 가문원은 모두 받는다. 쉬는 가주는 ' + Math.round((DS.BAL.sortieExp || 0) * 100) + '%를 받는다. 막사의 사람은 같은 병과 가주가 얻는 경험치의 ' + Math.round(DS.BAL.sbShare * 100) + '%를 함께 얻는다. 뒤처진 사람은 더 빨리 따라잡는다.',
      '레벨 10마다 <b>단</b>이 오른다. 맹주는 모습이 바뀌고, 가주와 가문원은 테두리 빛이 바뀐다. 가주의 단만큼 가문의 기술이 열리고, 가문원은 3단, 5단, 7단에 제 기술을 익힌다.',
      '<b>가주는 제 모습과 능력치로 싸우고, 기술만 가문의 것을 쓴다.</b> 태생 병과가 가문과 맞으면 기술을 제대로 살린다.',
      '<b>합일</b>: 맹세의 깃대가 있으면 성당에서 <b>서로 다른 세 가문의 가주</b>(맹주 포함, 7단 Lv10) 셋을 고른다. 가문원과 막사의 사람은 합일하지 않는다. 「합체!」는 안 외쳐도 된다.',
      '셋 가운데 <b>대표 가문</b>을 고른다. 처음은 공훈이 가장 큰 곳이고, 맹주가 들면 맹주 가문으로 정해진다. 대표의 가주가 그 가문의 8단에 올라 레벨 70을 넘어 자라고, 공훈 +' + DS.FUSE_HX + '을 받는다. 사람, 장비, 나이, 배우자는 그대로다.',
      '나머지 두 가주는 대표에게 <b>흡수</b>된다. 가계도에는 합일로 남고, 든 장비는 가방으로 간다. 합일해도 대표의 수명은 늘지 않는다.',
      '흡수된 두 가문은 <b>이번 세대가 끝날 때까지 잠든다</b>. 영웅관에서 그 병과가 나와도 열리지 않고, 막사의 그 병과 사람은 기다린다. 다음 세대의 장을 열면 깨어나 영웅관에서 다시 열 수 있다. 가문이 몇 곳 남지 않아도 그 전에는 깨어나지 않는다.',
      '8단부터는 가문마다 제 윗길(8, 9, 10단)이다. 대표 기술 하나가 바뀌고, 9단과 10단에 고유 기술을 하나씩 익히며, 필살기도 윗길의 것으로 쓴다.',
      '8단 위의 가주가 쓰러지면 그대로 떠난다. 영웅 모집권 10장을 남긴다. 다음 가주는 제 단으로 서고 8단을 잇지 않는다.',
      '합일의 대표 가문은 그 세대 동안 이름 앞에 <b>大</b>가 붙는다. 大 가문의 가주는 합일하지 않아도 7단 Lv10 뒤에 8단으로 자란다. 8단 가주를 잃어도 다음 가주가 다시 8단에 오를 수 있다.',
      '<b>합일의 힘은 한 세대만</b> 간다. 다음 세대의 장에서 평화가 지나면 8단 위의 가주도 1단 Lv1로 돌아가고 大도 걷힌다.',
      '<b>바닥 없는 갱도</b>는 계족산 동남쪽에 있고 언제든 들어간다. 지도 탭의 갱도 줄을 누르면 걸어가지 않고 그 자리에서 바로 들어간다. 끝나면 들어간 자리로 돌아온다.',
      '갱도는 <b>1층부터</b> 시작하거나 <b>가장 깊이 깬 층의 다음 층부터</b> 이어간다. 이미 깬 5층, 10층, 15층처럼 <b>5층 단위로</b> 다시 도전할 수도 있다. 층을 깨면 결과 창 없이 잠깐 숨을 고르고, 체력과 마나가 조금 찬 뒤 다음 층이 저절로 열린다. 모두 쓰러지거나 목표 줄의 「그만두기」를 누르면 끝나고, 그때 한 판의 결과 창이 하나 뜬다.',
      '<b>갱도에서는 아무도 죽지 않는다.</b> 쓰러진 이는 그 판에서만 빠지고, 가주가 빠지면 그 가문원도 함께 물러난다. 판이 끝나면 쓰러진 이도 살아남은 이도 모두 들어갈 때의 체력과 마나로 돌아온다. 모두 쓰러져도 성당으로 가지 않는다.',
      '갱도는 층이 깊을수록 적이 세지고 골드와 경험치가 오른다. 5층마다 수문장 층, 10층마다 밑바닥 층이다. 처음 깬 층은 골드를 한 번 더 주고, ' + DS.PIT.ticketEvery + '층마다 처음 깨면 영웅 모집권 한 장. 깬 층마다 그 층의 보상을 받으니 깊이 갈수록 많이 얻는다. 가장 깊이 깬 층이 최고 기록이다.',
      '<b>권장</b> 레벨은 열에 여덟 넘게 이기고 쓰러지는 이가 하나 이하인 부대 평균이다. 평균이 권장보다 낮으면 「권장 미달」, 이길 확률이 반도 안 되면 「위험」, 넉넉하면 「여유」로 보인다.',
      '맹주가 쓰러지면 어른 자식, 막사의 같은 병과, 다른 가문의 가주 가운데 뒤를 고른다. 막사에서 이은 이는 제 레벨 그대로다. 다른 가문의 가주를 고르면 맹주 자리가 그 가문으로 간다. 그 가문의 장비와 공훈은 그대로다.', '옛 맹주 가문은 보통 가문이 된다. 어른 자식 가운데 레벨이 가장 높은 이가 가주가 되고, 없으면 막사의 같은 병과가, 그도 없으면 빈 가문이 된다. 남은 가족은 그 가문의 병과로 막사에 가고, 아이는 자라면 막사로 간다. 새 맹주를 따르지 않는다. 고를 이가 아무도 없으면 대가 끊기고 스무 해가 흐른다. 깬 시나리오는 모두 사라지고 1번부터 다시다. 가문과 사람, 레벨, 장비는 남고, 다시 깨면 처음 깬 보상을 또 받는다.']],
    ['혼인과 아이', '혼인', [
      '혼인은 <b>맹주만</b> 할 수 있다. 성별이 다른 가주나 막사의 사람을 배우자로 맞는다. 막사에 있던 배우자는 맹주 가문의 가문원이 되어 함께 싸운다. 시나리오와 전투 밖이면 어디서나 「마을 일」에서 한다.',
      '<b>인물 탭</b> 맨 위의 「혼인」에서 혼인할 수 있는 사람과 아이의 예상 등급을 보고, 줄의 「혼인」으로 바로 맺는다.',
      '혼인하면 <b>해마다 확률로</b> 아이가 태어난다. 첫해가 가장 높고, 해가 갈수록, 아이가 늘수록 드물어진다.',
      '아이의 등급은 <b>배우자의 등급</b>을 닮는다. 운에 따라 한 단계 오르거나 내린다.',
      '맹주 인물 정보의 <b>혼인 칸</b>에서 함께한 햇수, 아이 수, 다음 해 출산 확률을 볼 수 있다.',
      '아이는 가계도에서 자라 15살에 <b>가문원</b>이 되어 맹주를 따라 싸운다. 빈 가문이 있으면 그 가문의 가주로 보낼 수 있다.', '<b>아이는 귀하다.</b> 영웅 모집은 비싸고, 가문원은 쓰러지면 돌아오지 않는다.',
      '아이가 태어나면 가계도에서 부모와 아이를 함께 볼 수 있다.']],
    ['나이', 0, [
      '모두 함께 나이를 먹는다. 게임 속 10분이 한 해다.',
      '나이는 인물 정보 위쪽에 크게, 목록과 가문 카드에 작게 표시된다.',
      '남은 해가 10년 아래로 내려가면 <b>노년</b>이 된다. 남은 해가 표시되고, 공격과 마공이 조금 줄어든다. 15살이 안 된 아이는 <b>어린</b>, 72살을 넘기면 <b>장수</b> 표시가 붙는다.',
      '수명은 노년이 되기 전까지 아무도 모른다. 노년이 되면, 그리고 남은 해가 5년, 3년, 1년이 되면 알려 준다. 그 사이에 후계를 정해 두자. 인수인계는 살아 있을 때 한다.',
      '<b>맹주 물려주기</b>: 부대 탭 맹주 칸의 「물려주기」를 누르면, 살아 있는 맹주가 자리를 물려줄 수 있다. 받을 수 있는 사람은 맹주가 쓰러졌을 때와 같다(어른 자식, 막사의 같은 병과, 다른 가문의 가주). <b>넘긴 맹주는 기운을 모두 쏟고 눈을 감는다. 되돌릴 수 없다.</b> 입던 장비는 가방으로 돌아오고 무기는 유품이 된다. 스무 해는 흐르지 않는다. 싸우는 동안에는 넘길 수 없다.']],
    ['세계', 0, [
      '<b>해 뜨면 바꿔 주러 온다</b>. 하늘에 금이 가고 다른 세계들이 조각나 대전으로 떨어진다. 한빛탑이 떡꼬치처럼 꿰고 있던 열 세계다. 맹주는 빠진 고리를 하나씩 되찾는다.',
      '<b>지난 이야기</b>는 첫 전투를 이긴 뒤 지도에서 「이야기 다시 보기」를 누르면 읽을 수 있다. 처음부터 이어 보거나 원하는 화의 전투 전후를 골라 볼 수 있다.',
      '이천 년 전 열 가문의 <b>연맹</b>이 어스름을 문 너머로 밀어냈다. 그때 <b>김철수</b>가 혼자 문 안에 남아 안에서 문을 잡았다.',
      '<b>선대 단톡방</b>은 이천 년 전에 문을 막은 열 사람과, 먼저 떠난 옛 가주들의 방이다. 고리가 울리면 그 안에서 깨어난 사람의 말이 전화에 글로 뜬다. 이야기에 따라 방이 비는 때도 있다. 그동안의 훈수는 윤슬이 방송으로 전한다. 가문이 아직 닫혀 있으면 그 집의 목소리는 선대가 대신 낸다. 가문이 열리면 지금 가주가 같은 말버릇으로 말한다.',
      '<b>마을 깃대</b>는 전민동 한가운데에 있다. 함께 싸운 맹주와 가주의 이름을 새긴다. 20화를 이기면 <b>맹세의 깃대</b>가 되고, 그때부터 합일할 수 있다. 맨 끝 줄은 늘 비어 있다. 다음 사람 자리다.',
      '<b>추모</b>에서 함께 싸우다 떠난 사람을 기억한다. 한 번 전사한 사람은 돌아오지 않는다. 가족의 이야기는 가계도와 연대기에 남는다.',
      '<b>마지막 물결</b>: 다음 세대의 장을 열면 넘겨주기 전에 맹주와 모든 가주, 맹주의 어른 가문원이 어스름의 문 앞에서 끝없는 물결을 막는다. 물결마다 보스와 무리가 늘고, 그 물결의 보스를 모두 쓰러뜨리면 막은 것이다. 쓰러진 이는 그 싸움에서만 빠진다. 한 대에 한 번뿐이다. 물결 하나를 막을 때마다 평화가 다섯 해씩 는다. 여섯 물결로 서른 해가 되면 그 뒤로는 물결 하나에 한 해씩 는다(' + (DS.STAND ? DS.STAND.minY + '년에서 ' + DS.STAND.maxY + '년' : '다섯 해에서 예순 해') + '). 언제 다시 문 앞에 설지는 마지막 물결이 정한다.',
      '이 이야기에 나오는 사람, 단체, 사건은 모두 지어낸 것이다. 실제와는 관계가 없다.']]
  ];
  if (DS.trioHelp) { var wi = S.map(function (x) { return x[0]; }).indexOf('세계'); S.splice(wi >= 0 ? wi : S.length, 0, DS.trioHelp()); }      // 삼합 (trio.js): 「세계」 앞에
  var LH = LORE().help40;
  if (LH instanceof Array && LH.length) S = LH.filter(function (x) { return x && x.h && x.items; }).map(function (x) { return [esc(x.h), x.short ? esc(x.short) : 0, x.items]; });
  var jump = '<nav class="hjump">' + S.map(function (x, i) { return '<button class="chipbtn" data-hj="' + i + '">' + (x[1] || x[0]) + '</button>'; }).join('') + '</nav>';
  return jump + S.map(function (x, i) { return '<h4 id="hj' + i + '">' + x[0] + '</h4><ul class="help">' + x[2].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>'; }).join('');
}
// ───────── r16 person: 인물 탭 · 육각형 능력치 · 나이 · 혼인 안내 ─────────
// 화면 글은 LORE.person(lore.js)에서, 없으면 아래 기본 글. 규칙은 건드리지 않고 읽기만 한다 (DS.cmdSpec · DS.mercSpec · DS.linBirthP · DS.potOf).
function PSL() { return LORE().person || {}; }
function pst(k, d) { var v = PSL()[k]; return v == null ? d : v; }
var PV = { sort: 'p', f: '', h: 0, cmp: false, sel: [] };      // r45 ui: h = 가문 거르기(지휘관 id) · cmp = 비교 모드 · sel = 고른 두 사람
var PSORT = [['p', '전투력'], ['x', '단·Lv'], ['g', '등급'], ['a', '나이'], ['h', '병과']];
var PFILT = [['', '모두'], ['out', '싸운다'], ['sb', '막사'], ['fam', '가족']];      // 2.2.0: 싸우는 이와 막사 · 2.6.0: 「배우자 후보」 거르기는 혼인 창(wedSheet)으로 옮겼다 — 같은 목록이 두 군데였다
function heroCh() { var s = G.save; return s && s.chars[s.hero] || null; }
// 한 사람의 자리: hero(맹주) · bear(가주) · sb(막사 — 같은 병과 가문의 가주라고 치고 잰다) · fol(가문원 — 맹주를 따른다) · bar(자리 없음 — 맹주를 따른다고 치고 잰다)
function pplSeat(m) {
  var s = G.save, pl = placeOf(m), ch = pl.ch ? s.chars[pl.ch] : null;
  if (pl.k === 'bear' && ch) return { k: 'bear', ch: ch, t: pl.t };
  if (pl.k === 'sb' && ch) return { k: 'bear', ch: ch, t: pl.t, sb: 1 };
  if (pl.k === 'fol' && ch) return { k: 'fol', ch: ch, t: pl.t };
  return { k: 'bar', ch: heroCh(), t: '자리 없음' };
}
// 그 자리에서 실제로 쓰는 유닛 사양
function seatSpec(seat, who) {
  var s = G.save, ch = seat.ch; if (!ch) return null;
  if (seat.k === 'hero') return who && who !== ch.ps ? DS.cmdSpec(ch, false, who) : DS.cmdSpec(ch, true, ch.ps);
  if (seat.k === 'bear') return DS.cmdSpec(ch, false, who);
  return DS.mercSpec(ch, who);
}
function seatPow(seat, who) { var u = seatSpec(seat, who); return u ? DS.power(u) : 0; }
function pplOne(m) {
  var s = G.save, hero = heroCh();
  if (m === 'h') {
    var p = hero.ps || {}, cn = unitLabel(hero);
    return { key: 'h', kind: 'ch', ref: hero.id, ent: hero, who: p, name: DS.charName(hero), house: DS.houseName ? String(DS.houseName(s)).replace(/ 가문$/, '') : '', g: p.g || 3, xp: DS.pL(p), sx: hero.sx || '', ag: agInfo(hero),
      seat: { k: 'hero', ch: hero, t: cn + ' 가주' }, place: cn + ' 가주', spr: charSpr(hero, 2), out: true, wait: false, bar: false };
  }
  var st = pplSeat(m), inP = st.k !== 'bar' && !st.sb && s.party.indexOf(st.ch.id) >= 0;
  return { key: 'm' + m.id, kind: 'merc', ref: m.id, ent: m, who: m, name: m.n || '', house: DS.classForHouse(m.sn) || m.sn || '', g: m.g, xp: DS.pL(m), sx: m.sx || '', ag: agInfo(m),
    seat: st, place: st.k === 'bar' ? '자리 없음' : (st.sb ? '막사' : unitLabel(st.ch) + (st.k === 'bear' ? ' 가주' : ' 가문원')), spr: mercSpr(m, 2), out: inP, sb: !!st.sb, wait: false, bar: st.k === 'bar' };
}
// 배우자감: 맹주와 성별이 다른 어른 가운데 지금 맺을 수 있는 사람 (마을 밖이라는 까닭은 빼고 본다) — 2.2.0: 막사의 사람는 혼인하면 가문원이 되어 함께 싸운다
function wedWhy(m) {
  var s = G.save, hero = heroCh(); if (!hero || !lgOn() || !DS.linWed) return '혼인 없음';
  var a = agInfo(m); if (a && a.young) return '아직 어리다';
  var w = lgWhyNot('ch', hero.id, 'merc', m.id); if (w) return w;
  var p = lgLivePid('merc', m.id); if (p && p.rv) return '돌아온 이는 혼인하지 않는다';
  var hp = lgLivePid('ch', hero.id); if (hp && hp.rv) return '맹주가 돌아온 이다';
  return '';
}
function heroSpouse() { var s = G.save, hero = heroCh(), P = LS() && LS().P, hp = hero && hero.pid && P ? P[hero.pid] : null; return hp && hp.sp && P[hp.sp] ? { hp: hp, sp: P[hp.sp] } : null; }
function heroCanWed() { var hero = heroCh(); if (!hero || !lgOn() || !DS.linWed || heroSpouse()) return false; var a = agInfo(hero); if (a && a.young) return false; if (hero.vac || hero.down) return false; var hp = lgLivePid('ch', hero.id); return !(hp && hp.rv); }
function wedCands() { if (!heroCanWed()) return []; return G.save.mercs.filter(function (m) { return !wedWhy(m); }); }
// 아이 잠재력 예상: 배우자 등급 ±1 (대장 깃발 7단 이상이면 위로 조금 기운다)
function kidPot(g) { g = Math.max(1, Math.min(5, g | 0 || 2)); return '<span class="kpot"><small>' + esc(pst('kidPot', '아이')) + ' 등급</small>' + gbadge(g) + '<small>' + (g > 1 && g < 5 ? '±1단계' : g >= 5 ? '−1단계' : '+1단계') + '</small></span>'; }
function pplFam(e) { var p = lgPOf(e.kind, e.ref); if (!p) return false; return e.key === 'h' ? !!(p.spouses.length || p.kids.length) : !!(p.spouses.length || p.kids.length || (p.pa.length && !p.ad)); }
function pplPow(e) { return e.key === 'h' ? DS.flagPower(G.save, e.ent, e.who) : seatPow(e.seat, e.ent); }
// 나이 꼬리표: 「42살」 + 노년 · 어린 · 장수. 정해진 수명은 보이지 않는다
function agBadges(ent, big) {
  var a = agInfo(ent); if (!a) return '';
  var lg = !a.dead && DS.ageLong && lgTry(function () { return DS.ageLong(ent, G.save); });
  return '<span class="agb' + (big ? ' big' : '') + (a.old ? ' old' : '') + (a.young ? ' yg' : '') + '"><b class="num">' + a.y + '</b><small>살</small>' +
    (a.old ? agOld(a) : '') + (a.young ? '<i class="agk yg">' + esc(pst('young', '어린')) + '</i>' : '') + (lg ? '<i class="agk lg">' + esc(pst('long', '장수')) + '</i>' : '') + '</span>';
}
function tabPeople() {
  var s = G.save, hero = heroCh(); if (!hero) return '';
  if (!PV.ld) { PV.ld = 1; var po = s.opt || {}; if (po.pplSort && PSORT.some(function (k) { return k[0] === po.pplSort; })) PV.sort = po.pplSort; if (po.pplH && s.chars[po.pplH]) PV.h = po.pplH; if (!PV.f && po.pplF) PV.f = po.pplF; }      // r45 ui: 고른 정렬·거르기를 기억한다 (s.opt)
  if (PV.h && !s.chars[PV.h]) PV.h = 0;
  var all = ['h'].concat(s.mercs).map(pplOne), n = {}, canWed = heroCanWed();
  all.forEach(function (e) { e.pow = pplPow(e); e.fam = pplFam(e); e.wed = canWed && e.key !== 'h' && !wedWhy(e.ent); });
  PFILT.forEach(function (f) { n[f[0]] = all.filter(function (e) { return pplPass(e, f[0]); }).length; });
  if (PV.f === 'wed') PV.f = '';
  if (PV.f && !PFILT.some(function (f) { return f[0] === PV.f; })) PV.f = '';      // 옛 거르기(막사·대기)
  var list = all.filter(function (e) { return pplPass(e, PV.f) && (!PV.h || (e.seat && e.seat.k !== 'bar' && e.seat.ch && e.seat.ch.id === PV.h)); });
  var hkey = function (e) { return e.seat && e.seat.k !== 'bar' && e.seat.ch ? (e.key === 'h' ? 0 : 1 + s.party.concat(Object.keys(s.chars).map(Number)).indexOf(e.seat.ch.id)) * 4 + (e.seat.sb ? 3 : e.seat.k === 'fol' ? 2 : 1) : 999; };
  var by = { h: function (a, b) { return hkey(a) - hkey(b) || b.pow - a.pow; }, p: function (a, b) { return b.pow - a.pow; }, a: function (a, b) { return ((b.ag && b.ag.y) || 0) - ((a.ag && a.ag.y) || 0) || b.pow - a.pow; }, g: function (a, b) { return b.g - a.g || b.pow - a.pow; }, x: function (a, b) { return b.xp - a.xp || b.pow - a.pow; } }[PV.sort] || null;
  if (by) list.sort(function (a, b) { return (a.key === 'h' ? -1 : 0) - (b.key === 'h' ? -1 : 0) || by(a, b); });      // 대장은 늘 맨 위
  // 2.6.2: 맨 위를 줄였다 — 혼인 · 가계도 · 비교는 한 줄 단추, 거르기 한 줄, 정렬은 목록 머리줄에 (예전: 안내 글 + 혼인 카드 + 정렬 줄 + 거르기 줄 + 인원 줄 + 가문 띠 → 목록이 화면 아래 절반에서 시작했다)
  var html = '<div class="pphd">' + pplTop(canWed);
  html += '<div class="ppfr"><nav class="chips2 ppf" aria-label="필터">' + PFILT.map(function (f) { return '<button data-pf="' + f[0] + '"' + (PV.f === f[0] ? ' aria-current="true"' : '') + '>' + f[1] + ' <b class="num">' + n[f[0]] + '</b></button>'; }).join('') + '</nav>' +
    '<button class="ppq" data-pkey="1" aria-expanded="' + !!FOLD.pkey + '" aria-label="표시 안내" title="표시 안내">?</button></div></div>';
  html += pplHouses(s) + pplCmpBar(all);
  if (!list.length) html += '<p class="hint empty">' + (PV.f === 'fam' ? '아직 가족이 없다. 맹주가 혼인하면 여기에 모인다' : PV.f === 'sb' ? '막사가 비었다. 영웅관에서 모집한다' : '없음') + '</p>';
  var top = 1; list.forEach(function (e) { top = Math.max(top, e.pow || 0); });
  if (list.length) html += '<div class="pph" role="group" aria-label="정렬"><span class="pph1"><em><b class="num">' + list.length + '</b>명</em>' + [['g', '등급'], ['h', '병과']].map(function (k) { return '<button data-psort="' + k[0] + '" aria-pressed="' + (PV.sort === k[0]) + '">' + k[1] + '순</button>'; }).join('') + '</span>' +
    [['x', '단·Lv'], ['a', '나이'], ['p', '전투력']].map(function (k) { return '<button data-psort="' + k[0] + '" aria-pressed="' + (PV.sort === k[0]) + '"' + (PV.sort === k[0] ? ' class="on"' : '') + '>' + k[1] + (PV.sort === k[0] ? ' ▾' : '') + '</button>'; }).join('') + '</div>';
  list.forEach(function (e) { html += pplRow(e, false, top); });
  return '<div class="pplv' + (PV.cmp ? ' cmpon' : '') + '">' + html + '</div>';
}
function pplPass(e, f) { return !f || (f === 'out' ? e.out : f === 'sb' ? e.sb : f === 'fam' ? e.fam : f === 'wed' ? e.wed : true); }
// r45 ui: 한눈에 견줄 수 있게 고정 칸 — [등급 테 초상] [이름·등급 / 자리·가문] [단·Lv] [나이] [전투력 + 막대(목록의 가장 센 사람 기준)]
function pplRole(e) { var k = e.key === 'h' ? 'hero' : e.seat ? (e.seat.sb ? 'sb' : e.seat.k) : 'bar'; return '<i class="prole r-' + k + '">' + (k === 'hero' ? '맹주' : k === 'bear' ? '가주' : k === 'sb' ? '막사' : k === 'fol' ? '가문원' : '자리 없음') + '</i>'; }
// 2.6.4: 단 이름 (맹주 · 가주 = 병과의 그 단 이름 「그레이트 엠퍼러」 · 그 밖 = 그 사람의 병종) — 예전에는 맹주 인물 정보 한 곳에만 보였다
function pplKind(e) {
  var t = '', k = e.key === 'h' ? 'hero' : e.seat ? e.seat.k : '';
  try { if ((k === 'hero' || k === 'bear') && e.seat && e.seat.ch && DS.CLASSES[e.seat.ch.cls]) t = DS.tierName(e.seat.ch.cls, DS.tierOfL(e.xp || 1)); else if (e.kind === 'merc' && DS.mercKind) t = DS.mercKind(e.ent) || ''; } catch (x) { t = ''; }
  return t ? '<i class="ptn">' + esc(t) + '</i>' : '';
}
function pplRow(e, wedMode, top) {
  var G0 = DS.GRADES[e.g] || {}, L = e.xp || 1, a = e.ag, sel = PV.cmp && PV.sel.indexOf(e.key) >= 0, hs = e.seat && e.seat.k !== 'bar' && e.seat.ch ? e.seat.ch : null;
  return '<button class="row ppl pgrid' + (e.key === 'h' ? ' hero' : '') + (sel ? ' psel' : '') + '" data-pp="' + e.key + '"' + (PV.cmp ? ' aria-pressed="' + sel + '"' : '') + '>' +
    '<span class="pfr ' + DS.gfrCls(e.g, { lord: e.key === 'h' }) + '" data-gp="' + (e.key === 'h' ? 'c' + e.ref : e.key) + '">' + e.spr + (sel ? '<i class="pck">' + (PV.sel.indexOf(e.key) + 1) + '</i>' : '') + '</span>' +
    '<span class="pn"><span class="p1"><b>' + esc(e.name) + '</b>' + gbadge(e.g) + (e.sx ? '<i class="psx sx-' + esc(e.sx) + '">' + esc(lgSexTxt(e.sx)) + '</i>' : '') + '</span>' +
    '<small class="pl">' + pplRole(e) + pplKind(e) + (hs ? crestH(hs, 14) + '<span class="phn">' + esc(unitLabel(hs)) + '</span>' : '') + '</small>' + (wedMode || (e.wed && PV.f === 'fam') ? kidPot(e.g) : '') + '</span>' +
    '<span class="pc plv"><b class="num">' + DS.tierOfL(L) + '단</b><small class="num">Lv' + DS.lvOfL(L) + '</small></span>' +
    '<span class="pc pag' + (a && a.old ? ' old' : a && a.young ? ' yg' : '') + '">' + (a ? '<b class="num">' + a.y + '</b><small>' + (a.old ? esc(AGL().elderWord || '노년') : '살') + '</small>' : '<b>—</b>') + '</span>' +
    '<span class="pc ppw' + (e.bar || e.sb ? ' dim' : '') + '"><b class="num">' + (e.pow > 0 ? fmtN(e.pow) : '—') + '</b><i class="pbar"><u style="width:' + Math.max(2, Math.min(100, (e.pow || 0) / (top || 1) * 100)).toFixed(1) + '%"></u></i></span></button>';
}
// 가문 거르기: 문장 띠 (가로로 밀어 본다)
function pplHouses(s) {
  var chs = DS.charList(s).filter(function (c) { return c && DS.CLASSES[c.cls]; }); if (DS.houseSort) chs = DS.houseSort(s, chs);      // 2.1.0: 공훈 순 (2.2.3: 계급 → 합류)
  if (chs.length < 2) return '';
  return '<nav class="phs" aria-label="병과로 거르기"><button data-ph="0"' + (!PV.h ? ' aria-current="true"' : '') + '>모든 병과</button>' + chs.map(function (c) { return '<button data-ph="' + c.id + '"' + (PV.h === c.id ? ' aria-current="true"' : '') + '>' + crestH(c, 16) + '<span>' + esc(unitLabel(c)) + '</span></button>'; }).join('') + '</nav>';
}
// 비교 모드: 두 사람을 골라 나란히 (같은 자리 기준 육각형 겹침 + 지금 자리의 실제 능력치)
var PCMP_ROWS = [['mhp', 'HP'], ['atk', '공격'], ['mag', '마공'], ['def', '방어'], ['res', '마방'], ['crit', '치명타', 100, '%'], ['spd', '행동 회복', 1]];
function pplCmpBar(all) {
  var bar = PV.cmp ? '<p class="pcmph0">' + (PV.sel.length < 2 ? '비교할 두 사람을 누른다 <b class="num">' + PV.sel.length + '/2</b>' : '다른 사람을 누르면 바뀐다') + '</p>' : '';
  if (FOLD.pkey) bar += pplKey();
  if (!PV.cmp || PV.sel.length < 2) return bar;
  var es = PV.sel.map(function (k) { return all.filter(function (e) { return e.key === k; })[0]; }).filter(Boolean); if (es.length < 2) return bar;
  var A0 = es[0], B0 = es[1], ua = lgTry(function () { return seatSpec(A0.seat, A0.who); }) || {}, ub = lgTry(function () { return seatSpec(B0.seat, B0.who); }) || {};
  var rows = [['전투력', A0.pow || 0, B0.pow || 0, fmtN], ['단·Lv', A0.xp || 0, B0.xp || 0, lvS], ['등급', A0.g || 0, B0.g || 0, function (g) { return gbadge(g); }], ['나이', A0.ag ? A0.ag.y : 0, B0.ag ? B0.ag.y : 0, null]].concat(PCMP_ROWS.map(function (r) {
    var f = r[2] || 1, ua2 = r[0] === 'crit' ? (ua.crit || 0) * f : r[2] === 1 ? Math.round((ua[r[0]] || 0) * 10) / 10 : ua[r[0]] || 0, ub2 = r[0] === 'crit' ? (ub.crit || 0) * f : r[2] === 1 ? Math.round((ub[r[0]] || 0) * 10) / 10 : ub[r[0]] || 0;
    return [r[1], Math.round(ua2 * 10) / 10, Math.round(ub2 * 10) / 10, r[3] ? function (v) { return v + r[3]; } : null];
  }));
  var h = '<div class="pcmp"><div class="pcmph"><span class="ka">' + esc(A0.name) + '</span><span class="kb">' + esc(B0.name) + '</span></div>' +
    '<div class="pcmpr">' + lgTry(function () { return radarSvg(A0.seat, A0.who, B0.who); }) + '<small class="rdn">' + esc(A0.name) + '의 자리에 둘을 세운 기준 (0~100)</small></div>' +
    '<table class="pcmpt"><thead><tr><th></th><th class="ka">' + esc(A0.name) + '</th><th class="kb">' + esc(B0.name) + '</th></tr></thead><tbody>' +
    rows.map(function (r) {      // 나이는 좋고 나쁨이 없으니 색을 칠하지 않는다
      var fa = r[3] ? r[3](r[1]) : r[1], fb = r[3] ? r[3](r[2]) : r[2], na = r[0] === '나이' ? 0 : r[1], nb = r[0] === '나이' ? 0 : r[2];
      return '<tr><th>' + r[0] + '</th><td class="num' + (na > nb ? ' up' : na < nb ? ' dn' : '') + '">' + fa + '</td><td class="num' + (nb > na ? ' up' : nb < na ? ' dn' : '') + '">' + fb + '</td></tr>'; }).join('') +
    '</tbody></table><small class="rdn">능력치는 각자 지금 자리에서의 실제 수치. 더 높은 쪽이 초록</small></div>';
  return bar + h;
}
// 표시 안내: 등급 이름표 · 가문 공훈 별 · 필살기 ✦ · 단·Lv
function pplKey() {
  return '<div class="pkeyb"><dl class="kvr"><dt>등급</dt><dd>' + [1, 2, 3, 4, 5].map(function (g) { return gbadge(g); }).join('') + '<small>색 이름표와 초상의 테 색이 곧 등급이다. 가문에서 태어난 아이도 같은 다섯 등급이다</small></dd>' +
    '<dt>테</dt><dd><span class="pkfr">' + [1, 2, 3, 4, 5].map(function (g) { return DS.gfr(g, '', { cls: 's' }); }).join('') + DS.gfr(3, '', { cls: 's', lord: 1 }) + '</span><small>어느 화면에서나 같은 색. 테 안의 눈금 수도 등급이다. 왕관 표는 맹주. 떠난 이는 테 색은 그대로, 초상만 잿빛</small></dd>' +
    '<dt>단·Lv</dt><dd><b class="num">5단 Lv7</b><small>사람마다 따로. 10레벨마다 단이 오른다</small></dd>' +
    '<dt>자리</dt><dd>' + ['hero', 'bear', 'sb', 'fol'].map(function (k) { return '<i class="prole r-' + k + '">' + { hero: '맹주', bear: '가주', sb: '막사', fol: '가문원' }[k] + '</i>'; }).join('') + '<small>막사는 싸우지 않는다. 전투력은 같은 병과 가주가 되었을 때</small></dd>' +
    '<dt>별</dt><dd>' + (DS.vetBadge ? DS.vetBadge(4) : '★') + '<small>가문 공훈 계급에만 쓴다</small></dd>' +
    '<dt>✦</dt><dd><small>필살기 강화 (9단 · 10단 · 레벨 100)</small></dd>' +
    '<dt>전투력</dt><dd><i class="pbar demo"><u style="width:60%"></u></i><small>막대는 지금 목록에서 가장 센 사람 기준</small></dd></dl></div>';
}
// 2.6.2: 인물 탭 맨 위의 단추 줄 — 혼인(후보 수 · 배우자 이름 · 못 하는 까닭) · 가계도(한 번에 연다) · 비교
var PPI = { tree: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 7v4M6 15v-2h12v2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="9" y="2.5" width="6" height="5" rx="1.2" fill="currentColor"/><rect x="3" y="15" width="6" height="5" rx="1.2" fill="currentColor"/><rect x="15" y="15" width="6" height="5" rx="1.2" fill="currentColor"/></svg>',
  cmp: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="5" width="7" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="14" y="5" width="7" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.5 15h2M16.5 11h2M16.5 15h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' };
function pplTop(canWed) {
  var h = '', hero = heroCh();
  if (lgOn() && DS.linWed && hero) {
    var sp = heroSpouse(), all = lgAll(), ag = agInfo(hero), sub, gold = false;
    if (sp) { var q = all[sp.sp.id]; sub = (q && q.name) || '배우자'; }
    else if (canWed) { var c = wedCands().length; sub = '후보 ' + c + '명'; gold = c > 0; }
    else sub = hero.vac || hero.down ? '자리가 비었다' : ag && ag.young ? '아직 어리다' : '지금은 못 한다';
    h += '<button class="ppa' + (sp ? ' on' : '') + (gold ? ' gold' : '') + '" data-wedopen="1"><i class="lgring" aria-hidden="true"></i><span><b>혼인</b><small>' + esc(sub) + '</small></span></button>';
    var en = lgTry(function () { return lgEvents().length; }) || 0;
    h += '<button class="ppa" data-pplin="1">' + PPI.tree + '<span><b>가계도</b><small>' + (en ? '연대기 ' + en : '가문의 기록') + '</small></span></button>';
  }
  h += '<button class="ppa' + (PV.cmp ? ' gold' : '') + '" data-pcmp="1" aria-pressed="' + PV.cmp + '">' + PPI.cmp + '<span><b>' + (PV.cmp ? '비교 끝' : '비교') + '</b><small>둘을 나란히</small></span></button>';
  return '<div class="pptop">' + h + '</div>';
}
function peopleClick(e, o) {
  var b;
  if (e.target.closest('[data-pplin]')) { A('tap'); DS.openLineage('tree', null, o); return true; }      // 2.6.2: 가계도를 한 번에
  var popt = function () { var so = G.save.opt || (G.save.opt = {}); so.pplSort = PV.sort; so.pplF = PV.f === 'wed' ? '' : PV.f; so.pplH = PV.h || 0; U.persist(); };      // r45 ui: 고른 것을 기억
  if (e.target.closest('[data-wedopen]')) { A('tap'); wedSheet(o); return true; }      // 2.6.0
  if ((b = e.target.closest('[data-psort]'))) { PV.sort = b.dataset.psort; popt(); A('tap'); o.draw(); return true; }
  if ((b = e.target.closest('[data-ph]'))) { PV.h = +b.dataset.ph || 0; popt(); A('tap'); o.draw(); return true; }
  if ((b = e.target.closest('[data-pcmp]'))) { PV.cmp = !PV.cmp; PV.sel = []; A('tap'); o.draw(); return true; }
  if ((b = e.target.closest('[data-pkey]'))) { FOLD.pkey = !FOLD.pkey; A('tap'); o.draw(); return true; }
  if ((b = e.target.closest('[data-pf]'))) { PV.f = b.dataset.pf; popt(); A('tap'); o.draw(); return true; }
  if (PV.cmp && (b = e.target.closest('[data-pp]')) && !b.closest('.pptop')) { var pk = b.dataset.pp, pi = PV.sel.indexOf(pk); if (pi >= 0) PV.sel.splice(pi, 1); else { PV.sel.push(pk); if (PV.sel.length > 2) PV.sel.shift(); } A('tap'); o.draw(); var sb2 = $('.sb', o); if (PV.sel.length === 2 && sb2) { var pc = $('.pcmp', o); if (pc) sb2.scrollTop += pc.getBoundingClientRect().top - sb2.getBoundingClientRect().top - 70; } return true; }
  if ((b = e.target.closest('[data-pp]'))) { A('tap'); var k = b.dataset.pp; if (k === 'h') heroInfo(o); else mercInfo(+k.slice(1), o); return true; }
  return false;
}
DS.openPeople = function (f) { if (f === 'wed') return wedSheet(null); if (f != null) PV.f = f; return DS.openMenu('people'); };      // 2.6.0: 'wed' (옛 「배우자 후보」 거르기) → 혼인 창

// ── 능력치 다각형 (레이더). 축 아홉: 체력 · 공격(또는 마공) · 치명 · 기술 · 사거리 · 속도(행동 회복) · 이동 · 마방 · 방어 — 모두 유닛 사양에 실제로 있는 값
//   오른쪽은 치고, 아래는 움직이고, 왼쪽은 버틴다. 눈금 0~100 = 같은 레벨의 다른 가문(가솔이면 같은 가문의 다른 종류)과 견준 자리. 견줌 무리에서 가장 높은 값이 72(r44, 예전 85), 가장 낮은 값의 절반이 0.
var RD_AX = [['hp', '체력'], ['off', '공격'], ['crit', '치명'], ['sk', '기술'], ['rng', '사거리'], ['spd', '속도'], ['mov', '이동'], ['res', '마방'], ['def', '방어']];
function rdRaw(u) { return u ? { hp: +u.mhp || +u.hp || 0, off: Math.max(+u.atk || 0, +u.mag || 0), crit: (u.crit == null ? 0.06 : +u.crit) * 100, sk: (u.skills || []).length, rng: u.rng ? +u.rng[1] || 1 : 1, spd: +u.spd || 10, mov: 10 / (+u.mv || 1), res: +u.res || 0, def: +u.def || 0 } : null; }
var rdRefC = {};
function rdRef(seat) {
  var ch = seat.ch; if (!ch) return null;
  var flag = seat.k === 'hero' || seat.k === 'bear', key = (flag ? 'f' : 'm:' + ch.cls) + ':' + ch.L;
  if (rdRefC[key]) return rdRefC[key];
  var rows = [];
  if (flag) Object.keys(DS.CLASSES).forEach(function (k) { if (DS.CLASSES[k].master) return; var r = {}, q; for (q in ch) r[q] = ch[q]; r.cls = k; delete r.eld; delete r.gr; lgTry(function () { DS.stdGear(r, DS.tierOfL(ch.L)); rows.push(rdRaw(DS.cmdSpec(r, false, null))); }); });
  else Object.keys(DS.MERCS).forEach(function (k) { if (DS.MERCS[k].pop > 1 || DS.MERCS[k].big) return; lgTry(function () { rows.push(rdRaw(DS.mercSpec(ch, { id: 0, type: k, g: 3, x: 0, n: '' }))); }); });
  rows = rows.filter(Boolean); if (!rows.length) return null;
  var ref = {}; RD_AX.forEach(function (a) { var v = rows.map(function (r) { return r[a[0]]; }); ref[a[0]] = { lo: Math.min.apply(null, v), hi: Math.max.apply(null, v) }; });
  return (rdRefC[key] = ref);
}
var RD_TOP = 72;      // r44: 견줌 무리(희귀 기준)의 가장 높은 값이 놓이는 자리 (예전 85) — 영웅·전설이 100 에 막혀 등급 차가 지워지지 않게 위를 비운다
// 견줌 무리가 모두 0 인 축(기술 없는 용병 무리)은 있으면 꼭대기, 없으면 바닥
function rdScore(raw, ref) {
  var o = {}; RD_AX.forEach(function (a) { var r = ref[a[0]], v = raw[a[0]], z = r.lo / 2, sc = r.hi > z ? RD_TOP * (v - z) / (r.hi - z) : v > r.hi ? 100 : 4; o[a[0]] = Math.max(4, Math.min(100, Math.round(sc))); }); return o;
}
// seat 한 자리에 a(지금 사람)와 b(견줄 사람)를 세워 본다. 돌려주는 값: svg 글
function radarSvg(seat, a, b, opt) {
  opt = opt || {};
  var ref = rdRef(seat), ua = seatSpec(seat, a); if (!ref || !ua) return '';
  var ra = rdRaw(ua), sa = rdScore(ra, ref), ub = b ? seatSpec(seat, b) : null, sb = ub ? rdScore(rdRaw(ub), ref) : null;
  var s0 = !sb && DS.tmWith ? rdScore(rdRaw(DS.tmWith(1, function () { return seatSpec(seat, a); })), ref) : null;      // r41 temper: 기질·성장을 뺀 바탕 (겹쳐 그린다)
  var W = 280, H = 252, cx = 140, cy = 124, R = 78, n = RD_AX.length;
  var pt = function (i, v) { var t = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(t) * R * v / 100, cy + Math.sin(t) * R * v / 100]; };
  var poly = function (sc) { return RD_AX.map(function (ax, i) { var p = pt(i, sc[ax[0]]); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); };
  var offName = (ua.mag || 0) > (ua.atk || 0) ? '마공' : '공격';
  var g = '<svg class="radar" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc('능력치 ' + RD_AX.map(function (ax) { return (ax[0] === 'off' ? offName : ax[1]) + ' ' + sa[ax[0]]; }).join(', ')) + '">';
  [25, 50, 75, 100].forEach(function (v) { g += '<polygon class="rg' + (v === 100 ? ' o' : '') + '" points="' + RD_AX.map(function (ax, i) { var p = pt(i, v); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/>'; });
  RD_AX.forEach(function (ax, i) { var p = pt(i, 100); g += '<line class="rg" x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '"/>'; });
  if (sb) g += '<polygon class="rb" points="' + poly(sb) + '"/>';
  g += '<polygon class="ra" points="' + poly(sa) + '"/>';
  if (s0) { g += '<polygon class="rtm0" points="' + poly(s0) + '"/>'; RD_AX.forEach(function (ax, i) { var d = sa[ax[0]] - s0[ax[0]]; if (!d) return; var p0 = pt(i, s0[ax[0]]), p1 = pt(i, sa[ax[0]]); g += '<line class="rtm ' + (d > 0 ? 'up' : 'dn') + '" x1="' + p0[0].toFixed(1) + '" y1="' + p0[1].toFixed(1) + '" x2="' + p1[0].toFixed(1) + '" y2="' + p1[1].toFixed(1) + '"/>'; }); }
  RD_AX.forEach(function (ax, i) { var p = pt(i, sa[ax[0]]); g += '<circle class="rd" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.6"/>'; });
  RD_AX.forEach(function (ax, i) {
    var p = pt(i, 122), dx = p[0] - cx, anc = Math.abs(dx) < 12 ? 'middle' : dx > 0 ? 'start' : 'end', dy = p[1] < cy - R * 0.6 ? -4 : p[1] > cy + R * 0.6 ? 8 : 2;
    var nm = ax[0] === 'off' ? offName : ax[1], v = sa[ax[0]], d = sb ? sb[ax[0]] - v : 0;
    g += '<text class="rl" x="' + p[0].toFixed(1) + '" y="' + (p[1] + dy - 6).toFixed(1) + '" text-anchor="' + anc + '">' + nm + '</text>' +
      '<text class="rv" x="' + p[0].toFixed(1) + '" y="' + (p[1] + dy + 7).toFixed(1) + '" text-anchor="' + anc + '">' + v + (sb ? '<tspan class="' + (d > 0 ? 'up' : d < 0 ? 'dn' : 'eq') + '"> ' + (d > 0 ? '+' : d < 0 ? '−' : '±') + Math.abs(d) + '</tspan>' : '') + '</text>';
  });
  return g + '</svg>';
}
function cmpBtn(id, on) { return '<button class="cmpb" data-cmp2="' + id + '" aria-pressed="' + (on === id) + '">' + (on === id ? '비교 중' : '비교') + '</button>'; }
function rdLegend(a, b) { return '<p class="rleg"><i class="ka"></i>' + esc(a) + (b ? '<i class="kb"></i>' + esc(b) : '<i class="ktm"></i>기질·성장 <i class="ktu">+</i><i class="ktd">−</i>') + '</p>'; }
function seatNote(seat) { return seat.k === 'bar' ? pst('seatBar', '맹주를 따른다면') : seat.k === 'fol' ? pst('seatFol', '가문원 자리에서') : seat.sb ? pst('seatSb', '같은 병과 가주가 되면') : pst('seatFlag', '가주 자리에서'); }
// 사람 창 머리 아래: 레이더 + 전투력 + 비교
var CMP = {};      // 사람 창마다 견줄 사람 (열쇠: 'h' | 'm<id>')
function radarBlock(key, seat, who, powHtml) {
  var c = CMP[key], other = c ? (c === 'h' ? (heroCh() || {}).ps : mercById(+String(c).slice(1))) : null, oname = c ? (c === 'h' ? DS.charName(heroCh()) : (other && other.n) || '') : '';
  if (c && !other) { delete CMP[key]; other = null; }
  var nm = key === 'h' ? DS.charName(heroCh()) : (who && who.n) || '';
  var h = '<div class="rdrow"><div class="rdg">' + radarSvg(seat, who, other) + rdLegend(nm, other ? oname : '') + '</div><div class="rdside">' + powHtml + sumLine(seat, who) + potLine(key, who) + tmLine(who) +
    '<small class="rdn">' + esc(seatNote(seat)) + '<br>' + esc(pst('scaleNote', '같은 레벨 기준 0~100')) + '</small>' +
    (other ? '<p class="pwd2">' + pwDelta(seatPow(seat, who), seatPow(seat, other)) + '</p><button class="btn small" data-cmpx="1">비교 끄기</button>' : '<button class="btn small" data-cmp="' + key + '">비교</button>') + '</div></div>';
  return h;
}
// r44: 능력치 합 한 줄 (그 자리의 유닛 사양 — 등급 배율이 그대로 담긴다). 가주·맹주·막사 자리면 가주 등급 배율, 가문원이면 따르는 이 등급 배율
function sumLine(seat, who) {
  if (!who || !DS.statTotal) return '';
  var u = null; try { u = seatSpec(seat, who); } catch (x) { u = null; } if (!u) return '';
  var flag = seat.k === 'hero' || seat.k === 'bear', g = Math.max(1, Math.min(5, Math.round(+who.g || 3))), lord = seat.k === 'hero' && seat.ch && who === seat.ch.ps, k = lord ? DS.bnHeroGMul(who) : flag ? DS.bnGMul(who) : (DS.GRADES[g] || {}).mul || 1;      // 맹주 자리는 희귀 밑으로 치지 않는다
  return '<p class="rdsum"><small>능력치 합</small><b class="num">' + fmtN(DS.statTotal(u)) + '</b><i class="fxt">' + esc((DS.GRADES[g] || {}).name || '') + ' ×' + k.toFixed(2) + '</i></p>';
}
// 잠재력 한 줄 (등급 1~5 → 성장 %). 공훈 속도는 공훈을 받는 기록에 잠재력이 있을 때만 (DS.potMul). 대장은 가계의 사람 기록에서 읽는다
// r41 temper: 「기질」 한 줄 — 이름 + 숫자 (주 공격이 아닌 칸은 뺀다) + 받은 개인 성장 합
function tmLine(who) {
  if (!who || !DS.tmLabel) return '';
  var L = DS.tmLabel(who), pg = DS.pgOf(who), pgs = DS.TM_KEYS.map(function (k, i) { return pg[i] ? DS.TM_STAT[k] + ' +' + pg[i] + '%' : ''; }).filter(Boolean);
  return '<p class="tmrow"><small>기질</small><b>' + esc(L.text) + '</b>' + (L.neg ? '<i class="tmn">' + esc(L.neg) + '</i>' : '') + '<span class="tmv">' + (L.nums.length && DS.statChips ? DS.statChips(L.nums.join(', ')) : esc(L.nums.join(', ') || '치우침 없음')) + '</span>' + (pgs.length ? '<span class="tmg"><i>개인 성장</i>' + (DS.statChips ? DS.statChips(pgs.join(', ')) : esc(pgs.join(', '))) + '</span>' : '') + '</p>';      // r45 ui: 칩
}
function potOf(key, who) {
  var v = who && who.pot, L = LS(), hero = key === 'h' ? heroCh() : null;
  if (!(v >= 1 && v <= 5) && hero && L && hero.pid && L.P[hero.pid]) v = L.P[hero.pid].pot;
  if (!(v >= 1 && v <= 5) && DS.potOf2) v = DS.potOf2(who);      // r44: 적힌 잠재력이 없으면 등급이 곧 잠재력
  return v >= 1 && v <= 5 ? v | 0 : 0;
}
function potLine(key, who) {
  var v = potOf(key, who); if (!v) return '';
  var pc = DS.potMul ? Math.round((DS.potMul({ pot: v }) - 1) * 100) : null; if (pc == null) return '';      // r44: 모든 사람이 등급만큼 빨리 자란다 · r45: 별 없이 칩 하나
  return '<p class="rdpot"><small>경험치 쌓이는 속도</small><i class="fxt">성장 ' + (pc > 0 ? '+' : pc < 0 ? '−' : '±') + Math.abs(pc) + '%</i></p>';
}
function cmpPick(key, seat, parent) {
  var o = sheet(pst('cmpTitle', '비교할 사람'), function () {
    var s = G.save, html = '<p class="hint sm">' + esc(pst('cmpHint', '고른 사람을 이 자리에 놓고 겹쳐 비교')) + '</p>';
    var all = ['h'].concat(s.mercs).map(pplOne).filter(function (e) { return e.key !== key; });
    all.forEach(function (e) { e.pow = seatPow(seat, e.key === 'h' ? e.who : e.ent); });
    all.sort(function (a, b) { return b.pow - a.pow; }).slice(0, 80).forEach(function (e) {
      html += '<button class="row ppl" data-cmpto="' + e.key + '">' + DS.gfr(e.g, e.spr, { cls: 'm', lord: e.key === 'h', who: e.key === 'h' ? 'c' + e.ref : e.key }) + '<span class="pn"><span class="p1"><b>' + esc(e.name) + '</b> ' + gpips(e.g) + '</span><small class="pl">' + esc(e.place) + '</small></span><span class="pr">' + agBadges(e.ent) + '<span class="pp">' + pwNum(e.pow, 'sm') + '</span></span></button>';
    });
    return html;
  }, 'sub');
  o.addEventListener('click', function (e) { var b = e.target.closest('[data-cmpto]'); if (!b) return; CMP[key] = b.dataset.cmpto; A('tap'); o.close(); });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
}
// 사람 창의 비교 손잡이: 처리했으면 true
function cmpClick(e, o, key, seat) {
  if (e.target.closest('[data-cmpx]')) { delete CMP[key]; A('tap'); o.draw(); return true; }
  if (e.target.closest('[data-cmp]')) { A('tap'); cmpPick(key, seat, o); return true; }
  return false;
}
// 고르기 시트(이 깃발을 들 사람 · 이 자리에 설 사람)의 겹쳐 보기: 「지금 든 사람」 위에 「후보」
var PKC = {};
function pickRadar(seat, cur, cand, curName) {
  if (!cur && !cand) return '';
  var a = cur || cand, b = cur && cand ? cand : null;
  return '<div class="rdpick">' + radarSvg(seat, a, b) + rdLegend(cur ? (curName || pst('curWho', '지금 가주')) : (cand.n || ''), b ? (cand.n || '') + ' (' + pst('candWho', '후보') + ')' : '') + (b ? '' : '<p class="hint sm">' + esc(pst('pickCmpHint', '후보 줄의 「비교」로 겹쳐 본다')) + '</p>') + '</div>';
}
// 대장 사람 창의 「혼인」 칸
function birthWord() {
  var s = G.save, x = heroSpouse(); if (!x) return { t: '', p: 0 };
  var b = LS().bd && LS().bd[Math.min(x.hp.id, x.sp.id) + ':' + Math.max(x.hp.id, x.sp.id)], kids = DS.linKids ? DS.linKids(s, x.hp.id).filter(function (q) { return !q.ad && (q.pa || [])[0] === x.hp.id; }).length : 0;
  var yr = ((b && b.y) || 0) + 1, p = DS.linBirthP ? DS.linBirthP(yr, kids) : 0;
  if (x.sp.st !== 'live' || x.hp.rv || x.sp.rv) return { t: pst('birthNone', '출산 가능성 없음'), p: 0, kids: kids, b: b };
  var w = p >= 0.25 ? pst('hi', '높음') : p >= 0.1 ? pst('mid', '보통') : pst('lo', '낮음');
  return { t: pst('birthNext', '다음 해 아이') + ' ' + w, w: w, p: p, kids: kids, b: b, k: p >= 0.25 ? 'hi' : p >= 0.1 ? 'mid' : 'lo' };
}
function wedBox() {
  var s = G.save, hero = heroCh(); if (!hero || !lgOn() || !DS.linWed) return '';
  var x = heroSpouse(), all = lgAll(), Y = (DS.AGE && DS.AGE.year) || 600;
  var h = '<h4>' + esc(pst('wedHead', '혼인')) + '</h4>';
  if (!x) {
    if (!heroCanWed()) return h + '<div class="wedbox none"><p class="hint sm">' + esc(pst('cantWed', '지금은 혼인할 수 없다')) + '</p></div>';
    var c = wedCands().length;
    return h + '<div class="wedbox none"><p><b>' + esc(pst('notYet', '아직 혼인하지 않았다')) + '</b></p><ul class="wrule">' + wedRules() + '</ul>' +
      '<div class="btns"><button class="btn small gold" data-gowed="1">배우자 고르기 <b class="num">' + c + '</b></button></div></div>';
  }
  var q = all[x.sp.id], bw = birthWord(), b = bw.b, cal = agCal(), wy = b && b.w != null ? Math.floor(b.w / Y) + 1 : null, togo = b && b.w != null && cal ? Math.max(0, Math.floor((cal.t - b.w) / Y)) : null;
  return h + '<div class="wedbox"><div class="wsp">' + (q ? lgFr(q) : '') + '<span><b>' + esc(q ? q.name : '') + (q && q.m ? ' ' + gbadge(q.m.g) : '') + '</b><small>' + esc(q ? lgSexTxt(q.sx) + (q.ag ? ', ' + agWord(q.ag) : '') : '') + '</small></span>' + (q && q.m ? kidPot(q.m.g) : '') + '</div>' +
    '<dl class="kv wkv">' + (wy ? '<dt>' + esc(pst('wedYear', '혼인한 해')) + '</dt><dd>' + esc((AGL().calName || '가문력') + ' ' + wy + '년') + '</dd>' : '') + (togo != null ? '<dt>' + esc(pst('together', '함께한 해')) + '</dt><dd class="num">' + togo + '년</dd>' : '') +
    '<dt>' + esc(pst('kids', '아이')) + '</dt><dd class="num">' + (bw.kids || 0) + '명</dd><dt>' + esc(pst('nextBirth', '다음 해 아이')) + '</dt><dd><b class="bw ' + (bw.k || 'lo') + '">' + esc(bw.w || bw.t) + '</b>' + (bw.p ? ' <small class="dim">약 ' + Math.round(bw.p * 100) + '%</small>' : '') + '</dd></dl>' +
    '<p class="hint sm">' + esc(pst('wedFade', '해가 갈수록, 아이가 늘수록 드물어진다')) + '</p></div>';
}
function wedRules() { return (PSL().rules || ['아이는 해마다 확률로 태어난다', '아이의 등급은 배우자 등급을 닮는다', '해가 갈수록, 아이가 늘수록 드물어진다']).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join(''); }
// 마을 안내 띠: 대장이 혼인할 수 있고 배우자감이 있으면 한 번만 (끄기 가능, 다시 뜨지 않는다 — opt.wedTip)
function wedTipTick() {
  var s = G.save; if (!s || !s.opt || s.opt.wedTip || $('#wedtip')) return;
  if (!(G.zone && G.zone.town && !G.scn && !(G.sim && G.sim.combat)) || $('.ov')) return;
  if (!heroCanWed() || !wedCands().length) return;
  var top = $('#top'), q = $('#quest'); if (!top) return;
  s.opt.wedTip = 1; U.persist();
  var el = document.createElement('div'); el.id = 'wedtip'; el.setAttribute('role', 'status');
  el.innerHTML = '<i class="lgring" aria-hidden="true"></i><span><b>' + esc(pst('tipTitle', '맹주가 혼인할 수 있다')) + '</b><small>' + esc(pst('tipSub', '인물 탭에서 배우자 후보 확인')) + '</small></span><button class="btn small gold" data-wt="go">보기</button><button class="btn small wtx" data-wt="x" aria-label="끄기">끄기</button>';
  if (q && q.nextSibling) top.insertBefore(el, q.nextSibling); else top.appendChild(el);
  el.addEventListener('click', function (e) { var b = e.target.closest('[data-wt]'); if (!b) return; A('tap'); el.remove(); if (b.dataset.wt === 'go') wedSheet(null); });
  setTimeout(function () { if (el.isConnected) el.remove(); }, 20000);
}
var TABS = [['party', '부대', tabParty], ['people', '인물', tabPeople], ['bag', '가방', tabBag], ['map', '지도', tabMap], ['online', '현황', function () { return DS.Online ? DS.Online.tab() : '<p class="hint">여기서는 현황이 안 보입니다.</p>'; }], ['help', '도움말', tabHelp], ['opt', '설정', tabOpt]];      // r4 online: 모험가 현황 (online.js)
var TAB_IC = { party: 'party', people: 'people', bag: 'bag', map: 'map', online: 'online', help: 'help', opt: 'settings' };
function tabCounts(s) { var o = {}; if (!s) return o; o.people = 1 + (s.mercs || []).length; o.bag = Object.keys(s.gear || {}).filter(function (id) { return s.gear[id] > 0 && DS.gear(id); }).length || ''; return o; }
DS.openMenu = function (tab) {
  BSEL = null;      // 2.10.1: 창을 새로 열면 일괄 방출 고르기는 풀린다
  bagPage = 'gear';
  if (DS.lootUI && DS.lootUI.reset) DS.lootUI.reset();      // 4.2.0: 가방의 한꺼번에 팔기 고르기도 풀린다
  var cur = tab || 'party', tpos = {};      // tpos: 탭마다 내려 본 자리 (이 창이 열려 있는 동안) — 다른 탭을 보고 돌아와도 그 자리
  if (cur === 'bag') { var bmn0 = document.getElementById('bMenu'); if (bmn0) bmn0.classList.remove('newdot'); G.bagNew = false; }
  var o = sheet('', function () {
    var T = TABS.filter(function (t) { return t[0] === cur; })[0] || TABS[0];
    if (cur === 'party' && BSEL) return barPick(G.save, barSort(G.save, DS.barracks(G.save).slice()), bnWhere());
    // r26 art: 아이콘 탭 (그림 + 짧은 이름). 고른 탭은 솟아 몸판과 이어진다. 혼인할 수 있는 사람이 있으면 「인물」에 붉은 점
    var dot = { people: lgTry(function () { return wedCands().length > 0; }), party: lgTry(function () { var f = DS.barFill(G.save); return !!(f.slots && f.can); }), bag: !!G.bagNew };      // 인물 = 혼인 후보 · 2.2.0 부대 = 빈 가문에 보낼 어른 가문원
    var cnt = tabCounts(G.save);      // 2.20 탭 손질: 탭 위의 작은 수 (인물 = 사람 수 · 가방 = 장비 종류)
    return '<nav class="mtabs gtabs">' + TABS.map(function (t) { var cn = cnt[t[0]]; return '<button data-tab="' + t[0] + '"' + (t[0] === T[0] ? ' aria-current="true"' : '') + ' aria-label="' + t[1] + (cn ? ' ' + cn : '') + '">' + (U.svg ? '<i class="ic2" aria-hidden="true">' + U.svg(TAB_IC[t[0]] || 'scroll', 20) + '</i>' : '') + '<small>' + t[1] + (cn ? '<b class="tcnt num" aria-hidden="true">' + cn + '</b>' : '') + '</small>' + (dot[t[0]] ? '<i class="dot" aria-hidden="true"></i>' : '') + '</button>'; }).join('') + '</nav>' + T[2]();
  }, 'menu', function (body, ov) {
    var T0 = TABS.filter(function (t) { return t[0] === cur; })[0] || TABS[0], h3 = $('.sh h3', ov); if (h3 && h3.textContent !== T0[1]) h3.textContent = T0[1];      // r26: 창 머리 붉은 리본에 지금 탭 이름
    var picking = cur === 'party' && !!BSEL;
    ov.classList.toggle('bar-select', picking);
    if (picking && h3) h3.textContent = '막사 · 여러 명 고르기';
    var tnv = $('.mtabs', body); if (tnv) { var tt = parseFloat(getComputedStyle(tnv).top) || 0; body.style.setProperty('--tabh', Math.max(0, Math.round(tnv.offsetHeight + tt)) + 'px'); }      // 2.20 탭 손질: 탭 막대 바로 아래에 붙는 머리줄(가방 · 설정 건너뛰기 칩 · 인물 정렬 줄)의 자리
    var box = cur === 'bag' && DS.lootUI && DS.lootUI.bind ? $('.lootbag', body) : null;      // 아이템팀의 가방 구역: 그릴 때마다 새 상자에 손잡이를 단다
    if (box) DS.lootUI.bind(box, function () { if (ov.isConnected) ov.draw(); });
    if (cur === 'map' && DS.miniPaint) DS.miniPaint(body);      // 2.14.0: 「이 들판」 큰 지도 (minimap.js)
  });
  DS.menuFindButton(o);
  o.addEventListener('keydown',function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.hkso[data-sotg]')) {
      e.preventDefault(); if (!e.repeat) e.target.click();
    }
  });
  // r12: 창 아래 줄 — 막사에서 고른 사람이 있으면 붉은 「n명 내보내기」, 가방에서 고른 장비가 있으면 붉은 「n점 판매」
  o.foot = function () {
    if (cur === 'party') { var em = DS.bnEmpty ? DS.bnEmpty(G.save).length : 0, why = DS.recruitWhy ? DS.recruitWhy(G.save) : ''; return '<button class="btn' + (em && !why ? ' gold' : '') + '" data-gohall="1">영웅관' + (em ? ' <small>빈 가문 ' + em + '</small>' : '') + '</button>'; }      // 2.2.0: 막사 입구 자리에 영웅관
    if (cur === 'bag' && DS.lootUI && DS.lootUI.sellFoot) return DS.lootUI.sellFoot(G.save);
    return '';
  };
  o.draw();
  o.addEventListener('click', function (e) {
    var s = G.save, t = e.target.closest('[data-tab]'), c = e.target.closest('[data-ch]'), z = e.target.closest('[data-z]'), op = e.target.closest('[data-opt]');
    if (t && t.dataset.tab === 'bag') { var bmn = $('#bMenu'); if (bmn) bmn.classList.remove('newdot'); G.bagNew = false; }      // r26: 가방을 보면 붉은 점을 걷는다
    if (t) { var ti0 = TABS.map(function (x) { return x[0]; }).indexOf(cur), ti1 = TABS.map(function (x) { return x[0]; }).indexOf(t.dataset.tab); if (ti0 === ti1) return; var sbp = $('.sb', o); if (sbp) tpos[cur] = sbp.scrollTop; cur = t.dataset.tab; A('tab'); o.draw(); var sb0 = $('.sb', o); sb0.scrollTop = tpos[cur] || 0; if (!(U.calm && U.calm())) { sb0.style.setProperty('--dir', ti1 > ti0 ? '1' : '-1'); sb0.classList.remove('tsl'); void sb0.offsetWidth; sb0.classList.add('tsl'); } return; }      // r26: 탭 소리 + 가는 쪽으로 미끄러진다
    if (cur === 'party' && e.target.closest('[data-trio]')) { A('tap'); if (DS.trioOpen) DS.trioOpen(); return; }      // 삼합 칩 (trio.js)
    if (cur === 'party' && partyClick(e, o)) return;      // r12: 깃발 카드 칸 · 막사 여럿 고르기
    if (cur === 'people' && peopleClick(e, o)) return;      // r16 person: 인물 탭
    if (e.target.closest('.sfoot [data-loot-sellsel]') && DS.lootUI && DS.lootUI.sellSel) { A('tap'); DS.lootUI.sellSel(function () { if (o.isConnected) o.draw(); }); return; }
    var bp = e.target.closest('[data-bag-page]');
    if (cur === 'bag' && bp) {
      if (bagPage !== bp.dataset.bagPage) {
        bagPage = bp.dataset.bagPage; DS.lootUI.reset(); A('tab'); o.draw();
      }
      $('.sb', o).scrollTop = 0; return;
    }
    if (cur === 'bag' && e.target.closest('[data-uniq]')) { DS.openUniqDraw(s, function () { if (o.isConnected) o.draw(); }); return; }
    if (cur === 'bag' && e.target.closest('[data-recast]')) { DS.openRecast(s, function () { if (o.isConnected) o.draw(); }); return; }
    var hj = e.target.closest('[data-hj]'); if (hj) { var hd = $('#hj' + hj.dataset.hj, o), sb = $('.sb', o); if (hd && sb) { var nv = $('.mtabs', o), jn = hj.closest('.hjump.stk'); if (jn && getComputedStyle(jn).position !== 'sticky') jn = null; sb.scrollTop += hd.getBoundingClientRect().top - sb.getBoundingClientRect().top - (nv ? nv.offsetHeight : 0) - (jn ? jn.offsetHeight : 0) - 6; } A('tap'); return; }
    var zb = e.target.closest('[data-zoom]');
    if (zb) { G.save.opt.zoom = zb.dataset.zoom; if (G.view && G.view.resize) G.view.resize(); A('tap'); U.persist(); o.draw(); return; }      // 2.2.2 지도 보기
    var pp = e.target.closest('[data-lux]');
    if (pp) { if (DS.setLux) DS.setLux(pp.dataset.lux === '1'); A('tap'); o.draw(); return; }      // 4.1.0 그림 느낌 (고급 · 예전)
    var cn = e.target.closest('[data-cine]');
    if (cn) { G.save.opt.cine = cn.dataset.cine; A('tap'); U.persist(); o.draw(); return; }      // 2.2.4 사건 연출
    var fq = e.target.closest('[data-fxq]');
    if (fq) { if (fq.dataset.fxq === 'lite') G.save.opt.fxq = 'lite'; else delete G.save.opt.fxq; A('tap'); U.persist(); o.draw(); return; }      // 2.2.5 효과: 보통 · 가볍게
    var mt = e.target.closest('[data-mtag]');
    if (mt) { G.save.opt.mtag = mt.dataset.mtag; if (G.view) G.view.mtag = mt.dataset.mtag; A('tap'); U.persist(); o.draw(); return; }
    var us = e.target.closest('[data-use]');
    if (us) { var uk = us.dataset.use, zid = G.zone && G.zone.id; if (DS.useCtl && DS.useCtl(uk)) { if (G.zone && G.zone.id !== zid) o.close(); else o.draw(); } return; }
    var bt = e.target.closest('[data-bty]');
    if (bt) { var bb = bounties().filter(function (x) { return String(x.id) === bt.dataset.bty; })[0]; if (bb && DS.huntGo) { A('ok'); o.close(); DS.huntGo(bb); } return; }
    if (e.target.closest('[data-lgmenu]')) { A('tap'); DS.openLineage('tree', null, o); return; }      // r4 가문
    if (e.target.closest('[data-twopen]')) { A('tap'); DS.openTownWork(o); return; }      // 2.1.0 마을 일
    var wp = e.target.closest('[data-wearpick]'); if (wp) { A('tap'); pickWearer(wp.dataset.wearpick, o); return; }
    if (c) { A('tap'); charSheet(+c.dataset.ch, o); return; }
    if (e.target.closest('[data-reel]')) { DS.reelOpen(); return; }
    if (e.target.closest('[data-storybook]')) { DS.storybook(); return; }
    if (e.target.closest('[data-journey]')) {
      var sv = G.save;
      DS.journeyOpen(function (choice) { DS.journeyRun(sv, choice, o); }); return;
    }
    var mz = z || e.target.closest('[data-scn],[data-wpit],[data-maptarget]'); if (mz) { mapTap(mz, o); return; }      // r4 map: 지도에서 바로 이동
    if (op) {
      var k = op.dataset.opt;
      if (k === 'dfx') { s.opt.dfx = s.opt.dfx === false; A('tap'); U.persist(); o.draw(); return; }
      if (k === 'fev') { s.opt.fev = s.opt.fev === false; A('tap'); U.persist(); o.draw(); return; }      // r47: 들판 습격 (기본 켬)
      if (k === 'bark') { s.opt.bark = s.opt.bark === false; if (s.opt.bark === false && G.view) G.view.barks = []; A('tap'); U.persist(); o.draw(); return; }      // r32 전투 대사: 기본 켬      // r16 fx: 기본 켬
      if (k === 'calm') { s.opt.calm = !(DS.calmFx && DS.calmFx()); if (DS.applyCalm) DS.applyCalm(); A('tap'); U.persist(); o.draw(); return; }      // r26: 움직임 줄이기 (DS.calmFx · html.calm)
      if (k === 'mini') { s.opt.mini = s.opt.mini === false; if (DS.miniTick) DS.miniTick(); A('tap'); U.persist(); o.draw(); return; }      // 2.14.0: 작은 지도 (기본 켬)
      if (k === 'wake') { s.opt.wake = s.opt.wake === false; if (DS.wakeSync) DS.wakeSync(); A('tap'); U.persist(); o.draw(); return; }      // 2.1.2: 화면 켜 두기 (기본 켬)
      if (k === 'hap') { s.opt.hap = s.opt.hap === false; if (s.opt.hap && U.haptic) U.haptic(20); A('tap'); U.persist(); o.draw(); return; }
      if (k === 'notes') { A('tap'); DS.openNotes(); return; }
      if (k === 'record') { A('tap'); DS.showRecord(null, false); return; }
      if (k === 'help') { cur = 'help'; A('tap'); o.draw(); $('.sb', o).scrollTop = 0; return; }
      if (k === 'reset') {
        var q = overlay('<div class="result"><h2>처음부터 다시 시작할까?</h2><p>지금까지의 진행이 모두 지워진다.</p><button class="btn red wide" id="yes">삭제</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
        $('#yes', q).addEventListener('click', function () { G.save = null; U.wipeSave(); location.reload(); });
        return;
      }
      s.opt[k] = !s.opt[k]; var a = {}; a[k] = s.opt[k]; DS.Audio.set(a); A('tap'); U.persist(); o.draw();
    }
  });
  return o;
};

// ───────── r4 가문 (lineage_ui): 가계도·연대기·혼인·출생·후계 의식·슬픔·관 ─────────
// 규칙과 저장은 lineage 팀(src/lineage.js, 설계서 r4/lineage_spec.md)의 save.lin 와 DS.lin* 함수가 맡는다.
// 여기서는 읽어서 보여 주고, 고른 것을 그 함수에 넘기기만 한다. 그 함수·칸이 없으면 단추도 창도 나타나지 않는다 (지금 게임 그대로).
function LGL() { return (LORE().lineage) || {}; }
function LGU() { return LGL().ui || {}; }      // 화면 전용 글 (설계서 키와 겹치지 않게 ui 아래에)
function lgPick(a, seed) { if (!(a instanceof Array) || !a.length) return ''; var i = seed == null ? Math.floor(Math.random() * a.length) : Math.abs(seed | 0) % a.length; return a[i]; }
// 글 채우기: {x} 그대로, {x:이가} 받침에 맞는 조사 (이가·을를·은는·와과·으로)
function lgFill(t, v) {
  t = t && typeof t === 'object' ? t.t : t;
  var J = '(이가|을를|은는|와과|과와|으로)';
  return lt(String(t == null ? '' : t).replace(new RegExp('\\{(\\w+)(?::' + J + ')?\\}(?:\\{' + J + '\\})?', 'g'), function (all, k, j1, j2) { var w = v && v[k] != null ? String(v[k]) : '', j = j1 || j2; if (j === '과와') j = '와과'; return j ? josa(w, j) : w; }));
}
function lgTry(f) { try { return f(); } catch (x) { return null; } }
// ── 어댑터: save.lin.P 의 사람 → 화면이 쓰는 한 사람
//   { id, kind 'ch'|'merc', ref, ch, m, name, full, sur, sx, gen, role, grade, L, alive, st, pa, ad, spouses, kids, died, fused, fu, mood, spr }
function LS() { return G.save && G.save.lin && G.save.lin.P ? G.save.lin : null; }
function lgOn() { return !!LS(); }
var lgCache = null;
function lgAll() {
  var L = LS(); if (!L) return {};
  var key = L.P, n = 0; for (var q in L.P) n++;
  if (lgCache && lgCache.P === key && lgCache.n === n && lgCache.lg === (L.log || []).length && lgCache.t > performance.now() - 300) return lgCache.all;
  var s = G.save, all = {}, id, ex = {};
  for (id in L.P) all[id] = lgNorm(L.P[id], s);
  // 혼인: 지금 배우자(sp) + 연대기의 혼인 사건(사별·이별한 옛 배우자도 나무에 남긴다)
  (L.log || []).forEach(function (e) { if (e && e.t === 'wed' && all[e.a] && all[e.b]) { ex[e.a + ':' + e.b] = 1; } });
  for (id in all) { var p = all[id], r = L.P[id]; if (r.sp && all[r.sp]) ex[id + ':' + r.sp] = 1; }
  Object.keys(ex).forEach(function (k) { var ab = k.split(':'); [[ab[0], ab[1]], [ab[1], ab[0]]].forEach(function (x) { var p = all[x[0]]; if (p && p.spouses.indexOf(x[1]) < 0) p.spouses.push(x[1]); }); });
  // 자식: pa 를 거꾸로. 합일로 하나가 된 사람의 자식은 마스터의 자식으로 (fu)
  var into = {};
  for (id in all) (all[id].fu || []).forEach(function (f) { into[f] = id; if (all[f]) all[f].fusedInto = id; });
  for (id in all) if (all[id].into && all[all[id].into]) { into[id] = all[id].into; all[id].fusedInto = all[id].into; }
  for (id in all) (all[id].pa || []).forEach(function (pid) { var to = into[pid] && all[into[pid]] ? into[pid] : pid; if (all[to] && all[to].kids.indexOf(id) < 0) all[to].kids.push(id); if (to !== pid && all[pid]) all[pid].kidsGone = (all[pid].kidsGone || 0) + 1; });
  lgCache = { P: key, n: n, lg: (L.log || []).length, t: performance.now(), all: all };
  return all;
}
function lgNorm(r, s) {
  var ch = (r.st || 'live') === 'live' && r.c && s.chars[r.c] && (s.chars[r.c].pid == null || s.chars[r.c].pid === r.id) ? s.chars[r.c] : null, m = r.m ? mercById(r.m) : null;
  var young = r.st === 'young', alive = (r.st || 'live') === 'live' || young, sn = r.snap || (young && r.ya) || {}, cls = ch ? ch.cls : m ? null : r.cls || sn.cls, L = ch ? ch.L : m ? null : r.L || 0;      // 3.3.0: 부대원으로 돌아온 이·깃대를 넘긴 선대는 지금의 용병 모습으로
  var full = r.gv || r.k === 'm' || r.kin ? DS.snName(r.sn, r.n) : (r.sn && !DS.classForHouse(r.sn) ? r.sn + ' 가문 ' : '') + (r.n || '');
  var ln = DS.linName ? lgTry(function () { return DS.linName(s, r.id); }) : '';
  var name = ch && alive ? DS.charName(ch) : ln || r.ttl || (r.k === 'c' && cls && DS.CLASSES[cls] ? (r.n && r.n !== DS.CLASSES[cls].name ? r.n : DS.tierName(cls, DS.tierOfL(L || 1))) : '') || full || (m ? m.n : '') || '이름 없음';
  var type = m ? m.type : r.type || sn.type, g = m ? m.g : r.g || sn.g;
  var role = cls && DS.CLASSES[cls] ? DS.CLASSES[cls].name + (L ? ', ' + DS.tierName(cls, DS.tierOfL(L)) : '') : type && DS.MERCS[type] ? (g && DS.GRADES[g] ? DS.GRADES[g].name + ' ' : '') + DS.MERCS[type].name : '';
  var mood = DS.linMood ? lgTry(function () { return DS.linMood(ch || m || r); }) : null;
  if (young && role) role = (AGL().youngRole || '자라면') + ' ' + role;      // r6 나이: 아직 아이 — 성년이 되면 될 용병
  return { id: r.id, kind: r.k === 'c' ? 'ch' : 'merc', ref: ch ? ch.id : m ? m.id : 0, ch: ch, m: m, name: name, full: full !== name ? full : '', sur: r.sn || '', sx: r.sx || (ch && ch.sx) || (m && m.sx) || '',
    gen: r.gen || 0, role: role, grade: cls ? 0 : g || 0, L: L || 0, alive: alive, st: r.st || 'live', pa: (r.pa || []).slice(), ad: !!r.ad, osn: r.osn || '', spouses: [], kids: [], died: r.d || null, fu: r.fu || null,
    fused: r.st === 'fused', into: r.into || 0, born: r.born || 0, mood: mood, spr: lgSpr(r, ch, m, cls, type, g, L), young: young, ag: agInfo(ch || m || r),
    gf: ch ? DS.gradeOfCh(s, ch) : DS.gradeNum(g || (r.k === 'c' ? DS.CAST_G || 3 : 0)), lord: r.k === 'c', gp: ch ? 'c' + ch.id : m ? 'm' + m.id : lgGoneKey(s, r), wi: (m && m.wi) || (ch && ch.id === s.hero && ch.ps && ch.ps.wi) || r.wi || '' };      // 2.6.0 등급 테: gf = 테의 등급 (맹주 = ch.ps.g · 떠난 이는 기록의 등급 그대로) · lord = 맹주(였던 이) · gp = 사람 열쇠
}
function lgGoneKey(s, r) { var fl = s.fallen || [], i; for (i = fl.length - 1; i >= 0; i--) if (fl[i] && fl[i].pid === r.id && fl[i].id) return 'm' + fl[i].id; return 'p' + r.id; }      // 떠난 이의 사람 열쇠: 추모 기록의 옛 번호 (살아 있을 때와 같은 열쇠)
function lgSpr(r, ch, m, cls, type, g, L) {
  if (ch) return charSpr(ch, 2);
  if (m) return mercSpr(m, 2);
  var v = (r.snap && r.snap.v) || (r.ya && r.ya.v) || r.v || 0;
  if (cls && DS.lookName) return lgTry(function () { return sprTag(DS.dressName(DS.lookName(cls, DS.tierOfL(L || 1)), { x: r.sx || '', v: v }), '', 2); }) || '';
  var fb = r.d && r.d.fb && G.save.chars[r.d.fb] ? G.save.chars[r.d.fb].cls : '';      // 2.6.0: 깃발을 든 채 잠든 가주는 그 가문 병과의 옷 그대로 (살아서의 모습과 같게)
  return goneSpr({ type: type, g: g, v: v, L: (r.snap && r.snap.L) || r.L || 1, cls: fb }, 2);
}
// 2.6.0 떠난 이의 초상 (가계도 · 추모 · 관 · 이름 부르기): 가주였으면 그 가문 병과의 옷, 아니면 종류의 모습. o = { type, g, v, L, cls(들던 깃발의 병과) }
function goneSpr(o, px) {
  var M = o.type && DS.MERCS[o.type];
  if (o.cls && DS.CLASSES[o.cls] && !(M && DS.keepsBody && DS.keepsBody(o))) return lgTry(function () { return sprTag(DS.dressName(DS.lookName(o.cls, DS.tierOfL(o.L || 1)), { v: o.v }), '', px || 2); }) || '';
  if (!M) return '';
  return M.big ? sprTag(M.sprite, M.pal, (px || 2) * 0.75) : sprTag(o.type + '_' + (o.g || 1) + '_' + (o.v || 0), '', px || 2);
}
U.goneSpr = goneSpr;
function lgFr(p, sz, big) { return p && p.spr ? DS.gfr(p.gf, big ? lgBig(p.spr) : p.spr, { who: p.gp, lord: p.lord, dead: !p.alive, cls: sz == null ? 'm' : sz }) : ''; }      // 가계도 사람의 테 두른 초상
function lgP(id) { return lgAll()[id] || null; }
function lgPOf(kind, ref) { var x = kind === 'ch' ? G.save.chars[ref] : mercById(ref), pid = x && x.pid, all = lgAll(); if (pid && all[pid]) return all[pid]; for (var k in all) if (all[k].kind === kind && all[k].ref === ref && all[k].alive) return all[k]; return null; }
function lgSexTxt(s) { var S = DS.SEX && DS.SEX[s]; return S ? S.name : s === 'f' ? '여' : s === 'm' ? '남' : ''; }
function lgSexOf(kind, ref) { var x = kind === 'ch' ? G.save.chars[ref] : mercById(ref), p = x && x.pid ? lgP(x.pid) : null; return (x && x.sx) || (p && p.sx) || ''; }
function lgWhen(o) { return o && o.s != null ? (+o.s > 0 ? o.s + '장을 깬 뒤' : '첫 장을 깨기 전') : ''; }      // 사건의 s = 그때까지 깬 시나리오 수 (「시나리오 4 뒤」는 5번에서 잃은 사람을 4번에서 잃은 듯 읽혔다)
DS.lgWhen = lgWhen;
function lgDiedTxt(p) { var d = p && p.died; if (!d) return ''; return [lgWhen(d), d.at, d.why].filter(Boolean).join(', '); }
function lgEvents() {
  var L = LS(); if (!L) return [];
  var all = lgAll();
  return (L.log || []).filter(Boolean).map(function (e) {
    var t = DS.linEvText ? lgTry(function () { return DS.linEvText(G.save, e); }) : null;
    if (typeof t !== 'string' || !t) { var C = LGU().chronicle || {}, a = all[e.a], b = all[e.b], x = e.x || {}; t = lgFill(C[e.t] || '{a}, {t}.', { a: a ? a.name : '누군가', b: b ? b.name : '', at: x.at || '', why: x.why || '', t: LG_KIND[e.t] || e.t }); }
    var k = e.t === 'part' && e.x && e.x.why === '합일' ? 'fuse' : e.t === 'gone' ? 'part' : e.t === 'death' && e.x && /천수/.test(e.x.why || '') ? 'nat' : e.t;
    return { k: k, s: e.s, at: (e.x && e.x.at) || '', text: t, who: [e.a, e.b].concat((e.x && e.x.pa) || []).filter(Boolean).map(String), raw: e };
  });
}
// ── 가계도 한 칸
function lgTag(p) {
  if (p.fused) return '<small class="fzt">' + esc(LGU().fuseTag || '함께 오름') + '</small>';
  if (!p.alive) return '<small class="dd">' + esc(p.ag ? agWord(p.ag) + (p.died && /천수/.test(p.died.why || '') ? ', 천수' : '') : p.died && p.died.s != null ? lgWhen(p.died) + ' 잠듦' : '잠듦') + '</small>';
  if (p.young) return '<small class="gn yg">' + esc(agWord(p.ag) + ', ' + (AGL().youngTag || '15살에 성년')) + '</small>';      // r6 나이: 아직 막사에 들지 않은 아이
  return p.gen ? '<small class="gn"><i>' + p.gen + '대</i>' + (p.ad ? '<i>양' + (p.sx === 'f' ? '녀' : '자') + '</i>' : '') + (p.ag ? '<i class="agt' + (p.ag.old ? ' old' : '') + '">' + p.ag.y + '살</i>' : p.kind === 'ch' ? '<i>맹주</i>' : '') + '</small>' : '';      // r45 ui: 쉼표 → 칸
}
function lgNowPid() { var s = G.save, h = s && s.chars[s.hero]; return h && !h.vac && h.pid ? h.pid : 0; }      // 2.6.1: 지금의 맹주 (가계도에서 금빛 테 · 열 때 여기에 맞춘다)
// 가계도 왼쪽의 「1대 / 2대」: 그린 뒤에 줄(깊이)마다 높이를 재어 붙인다. 옆으로 밀어도 왼쪽에 남는다 (li.lggens — sticky)
function lgGenLabels(body) {
  U.$$('.lgt', body).forEach(function (tree) {
    var old = tree.querySelector(':scope > li.lggens'); if (old) old.remove();
    var rows = {}, base = tree.getBoundingClientRect().top;
    U.$$('.cp', tree).forEach(function (cp) { var d = 0, el = cp.parentNode; while (el && el !== tree) { if (el.tagName === 'UL') d++; el = el.parentNode; } var n0 = cp.querySelector('.lgn'), r = n0 ? n0.getBoundingClientRect() : null, g = n0 ? +n0.dataset.gen || 0 : 0; if (!r) return; if (!rows[d]) rows[d] = { top: r.top - base + r.height / 2, g: 0 }; if (g && (!rows[d].g || g < rows[d].g)) rows[d].g = g; });
    var ks = Object.keys(rows).map(Number).sort(function (a, b) { return a - b; }); if (ks.length < 2) return;
    var g0 = rows[ks[0]].g || 1, li = document.createElement('li'); li.className = 'lggens'; li.setAttribute('aria-hidden', 'true');
    li.innerHTML = ks.map(function (d, i) { return '<i style="top:' + Math.round(rows[d].top) + 'px">' + (g0 + i) + '대</i>'; }).join('');
    tree.insertBefore(li, tree.firstChild);
  });
}
function lgNode(p, cur) {
  if (!p) return '';
  return '<button class="lgn s-' + (p.sx || 'x') + (p.alive ? '' : ' dead') + (p.young ? ' yg' : '') + (p.ag && p.ag.old && p.alive ? ' old' : '') + (p.fused ? ' fz' : '') + (p.fu ? ' ms' : '') + (p.ad ? ' ad' : '') + (p.kind === 'ch' && p.alive ? ' cmd' : '') + (cur === p.id ? ' cur' : '') + (lgNowPid() === p.id ? ' now' : '') + '" data-lgp="' + esc(p.id) + '" data-gen="' + (p.gen || 0) + '">' +
    '<span class="ps">' + lgFr(p, 's') + '</span><b' + (p.grade && p.alive ? ' style="color:' + wcol(p.grade, p) + '"' : '') + '>' + esc(p.name) + '</b>' +
    '<small class="lgr">' + (p.sx ? '<i class="sx sx-' + esc(p.sx) + '">' + esc(lgSexTxt(p.sx)) + '</i>' : '') + esc(String((p.kind === 'ch' ? p.role : p.full || p.role) || '').replace(/,\s*/g, ' ')) + '</small>' + lgTag(p) + '</button>';
}
// 한 집(그 사람 + 배우자들) 아래로 자식들. 양자·양녀는 점선. 마스터는 하나가 된 이들을 위에 단다.
function lgBranch(p, all, seen, cur, adopt) {
  if (!p || seen[p.id]) return '';
  seen[p.id] = 1;
  var sp = p.spouses.map(function (id) { return all[id]; }).filter(function (x) { return x && !seen[x.id]; });
  sp.forEach(function (x) { seen[x.id] = 1; });
  var kids = [], kseen = {};
  [p].concat(sp).forEach(function (x) { x.kids.forEach(function (k) { if (!kseen[k] && all[k] && !seen[k]) { kseen[k] = 1; kids.push(all[k]); } }); });
  kids.sort(function (a, b) { return (a.born || 0) - (b.born || 0) || (a.id < b.id ? -1 : 1); });
  var fu = p.fu ? '<div class="fug"><span>' + p.fu.map(function (f) { var q = all[f]; return q ? '<button class="lgl" data-lgp="' + esc(q.id) + '">' + esc(q.name) + '</button>' : ''; }).join('') + '</span><i>' + esc(LGU().fuseTag || '함께 오름') + '</i></div>' : '';
  var html = '<li' + (adopt ? ' class="ad"' : '') + '>' + fu + '<div class="cp">' + lgNode(p, cur) + sp.map(function (x) { var on = x.alive && p.alive && (LS().P[p.id] || {}).sp === x.id; return '<i class="wl' + (on ? '' : ' gone') + '" aria-hidden="true"></i>' + lgNode(x, cur); }).join('') + '</div>';
  if (p.fusedInto && all[p.fusedInto]) html += '<small class="fzto">→ ' + esc(all[p.fusedInto].name) + '</small>';
  var sub = kids.map(function (k) { return lgBranch(k, all, seen, cur, k.ad); }).join('');
  if (sub) html += '<ul>' + sub + '</ul>';
  return html + '</li>';
}
function lgHasUp(p, all) { return p.pa.some(function (x) { return all[x]; }); }
function lgRoots(all) {
  var roots = [];
  for (var id in all) { var p = all[id]; if (!lgHasUp(p, all) && !p.spouses.some(function (s) { var q = all[s]; return q && lgHasUp(q, all); })) roots.push(p); }
  // 혼인한 둘이 모두 뿌리면 지휘관 쪽을 뿌리로 (용병 배우자는 그 곁에 그려진다)
  var hero = G.save.chars[G.save.hero], hp = hero && hero.pid;
  roots.sort(function (a, b) { return (a.fu ? 1 : 0) - (b.fu ? 1 : 0) || (b.id === hp || (b.sur && b.sur === LS().sur)) - (a.id === hp || (a.sur && a.sur === LS().sur)) || (b.kind === 'ch') - (a.kind === 'ch') || (a.born || 0) - (b.born || 0) || (a.id < b.id ? -1 : 1); });
  return roots;
}
function lgTree(cur) {
  var all = lgAll(), roots = lgRoots(all), seen = {}, html = '', alone = [];
  if (!Object.keys(all).length) return '<p class="hint lgempty">아직 가문의 기록이 없다.</p>';
  roots.forEach(function (r) {
    if (seen[r.id]) return;
    if (!r.spouses.length && !r.kids.length && !r.fu) { seen[r.id] = 1; if (r.kind === 'ch' && r.alive) alone.push(r); return; }      // 가계도 밖의 부대원은 깃대에 남긴다      // 혼인도 자식도 없는 이는 아래에 한 줄로 모은다
    var b = lgBranch(r, all, seen, cur); if (!b) return;
    html += '<h5 class="lghd">' + esc(r.sur ? DS.houseOf(r.sur) : '가문') + (r.fu ? ' <i>합일</i>' : '') + '</h5><div class="lgwrap" data-lgwrap><ul class="lgt">' + b + '</ul></div>';
  });
  if (alone.length) html += '<h5 class="lghd">아직 혼인하지 않은 이 <i>' + alone.length + '</i></h5><div class="lgwrap" data-lgwrap><div class="lgrow2">' + alone.map(function (p) { return lgNode(p, cur); }).join('') + '</div></div>';
  return html + '<p class="hint lglegend"><span><i class="k s-m"></i>남</span><span><i class="k s-f"></i>여</span><span><i class="k wl"></i>혼인</span><span><i class="k ad"></i>양자, 양녀</span><span><i class="k dead"></i>잠든 이</span><span>옆으로 밀어서 보기</span></p>';
}
// ── 한 사람 카드 (가계도에서 누르면)
function lgNames(ids) { var all = lgAll(); return (ids || []).map(function (i) { var q = all[i]; return q ? '<button class="lgl' + (q.alive ? '' : ' dead') + '" data-lgp="' + esc(q.id) + '">' + esc(q.name) + '</button>' : ''; }).join('') || '<i class="none">없음</i>'; }
function lgMoodTxt(md) { return md && md.name ? '<em class="lgmood k-' + esc(md.k || '') + '">' + esc(md.name) + (md.n ? ' ' + md.n + '판' : '') + '</em>' : ''; }
DS.lgCard = function (id, parent) { return lgCard(id, parent); };      // 2.16.0: 숙적 목록에서 사람 창을 연다
function lgCard(id, parent) {
  var o = sheet('가문 사람', function () {
    var p = lgP(id); if (!p) return '<p class="hint">기록이 없다.</p>';
    var all = lgAll(), kidW = p.sx === 'f' ? '녀' : '자', R = LS().P[p.id] || {}, CD = GN().card || {}, badge = '';
    if (R.hand) badge = CD.hand || '집안을 맡긴 이, 한때 가주';
    else if (R.rv && !p.alive) badge = CD.twice || '두 번 떠난 이';
    else if (R.rv || R.ret) { badge = R.cls && R.d0 ? lgFill(CD.back || '돌아온 자, 한때 {f} {t}단', { f: DS.egFlagName ? DS.egFlagName(R.cls) : '', t: DS.tierOfL(R.L || 1) }) : CD.backM || '돌아온 자'; }
    var title = p.ch && p.ch.id === G.save.hero && DS.heroCall ? DS.heroCall(G.save) : p.name;
    var html = '<div class="chead lgch' + (p.alive ? '' : ' dead') + '">' + (lgFr(p, 'm') || '<span class="noboss">' + esc(lgSexTxt(p.sx)) + '</span>') + '<div><h2' + (p.grade && p.alive ? ' style="color:' + gcol(p.grade) + '"' : '') + '>' + esc(title) + '</h2>' + (badge ? '<small class="egbadge">' + esc(badge) + '</small>' : '') +
      '<p class="chsub">' + (p.sx ? '<i class="csx sx-' + esc(p.sx) + '">' + esc(lgSexTxt(p.sx)) + '</i>' : '') + (p.role ? '<i class="ccls">' + esc(String(p.role).replace(/,\s*/g, ' ')) + '</i>' : '') + (p.L ? '<i class="ccls">' + lvS(p.L) + '</i>' : '') + (p.gen ? '<i class="ccls">' + p.gen + '대</i>' : '') + agTag(p.ch || p.m || LS().P[p.id]) + ' ' + lgMoodTxt(p.mood) + '</p>' +
      (p.alive ? '' : '<small class="dd">' + esc(p.fused ? (LGU().fuseTag || '함께 오름') + (p.fusedInto && all[p.fusedInto] ? ' → ' + all[p.fusedInto].name : '') : lgDiedTxt(p)) + '</small>') + '</div></div>';
    html += '<dl class="facts lgf"><dt>이름, 성</dt><dd>' + esc(p.full || p.name) + (p.osn && !DS.classForHouse(p.osn) ? ' <i class="own">옛 성 ' + esc(p.osn) + '</i>' : '') + '</dd>' +
      (p.ag ? '<dt>나이</dt><dd>' + esc(agWord(p.ag) + (p.ag.old && p.alive ? ', ' + (AGL().elderWord || '노년') : '') + (p.young ? ', ' + (AGL().youngHint || '15살에 가문원이 되어 함께 싸운다.') : '')) + '</dd>' : '') +
      '<dt>부모</dt><dd>' + lgNames(p.pa) + (p.ad ? ' <i class="own">양' + kidW + '</i>' : '') + '</dd>' +
      '<dt>배우자</dt><dd>' + lgNames(p.spouses) + '</dd><dt>자식</dt><dd>' + lgNames(p.kids) + '</dd>' +
      (p.fu ? '<dt>하나가 된 이</dt><dd>' + lgNames(p.fu) + '</dd>' : '') +
      (p.died && !p.fused ? '<dt>사인</dt><dd>' + esc(p.died.why || '전사') + (p.died.at ? ', ' + esc(p.died.at) : '') + (p.died.nb ? ' <i class="own nmby">' + esc(p.died.nb) + '에게 쓰러졌다</i>' : '') + '</dd>' : '') +
      (!p.alive && R.lw ? '<dt>마지막 말</dt><dd class="lw">「' + esc(R.lw) + '」</dd>' : '') +
      (!p.alive && DS.funeralDl ? DS.funeralDl(G.save, p.id) : '') +      // 2.16.0: 장례에 온 이 (funeral.js)
      (p.m ? '<dt>전공</dt><dd><span class="schips">' + DS.chip('함께한 전투', String(p.m.b || 0)) + DS.chip('쓰러뜨린 적', String(p.m.k || 0)) + (DS.mercTitle && DS.mercTitle(p.m) ? '<span class="sch tag">「' + esc(DS.mercTitle(p.m)) + '」</span>' : '') + '</span></dd>' : '') + '</dl>';
    if (p.alive) html += DS.kinCard(DS.kinArtOf(G.save,p.id),p.young?0:DS.pL(p.m || p.ch));
    var ev = lgEvents().filter(function (e) { return e.who.indexOf(String(p.id)) >= 0; });
    if (ev.length) html += '<h4>기록</h4>' + lgChronHtml(ev, true);
    if (DS.rnBtn) html += DS.rnBtn('p', p.id);      // r10 social: 개명권 (대장·용병·아이 — 그 밖의 사람은 빈 글)
    var btn = p.alive && p.ref ? '<button class="btn wide" data-lgopen="1">' + (p.kind === 'ch' ? '가문 정보' : '인물 정보') + '</button>' : '';
    return html + (btn ? '<div class="foot">' + btn + '</div>' : '');
  }, 'sub lgs');
  o.addEventListener('click', function (e) {
    var pb = e.target.closest('[data-lgp]'); if (pb && pb.dataset.lgp !== String(id)) { A('tap'); lgCard(pb.dataset.lgp, o); return; }
    if (e.target.closest('[data-lgopen]')) { var p = lgP(id); if (!p) return; A('tap'); if (p.kind === 'ch') charSheet(p.ref, o); else mercInfo(p.ref, o); }
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
  return o;
}
// ── 연대기: 시간순, 「시나리오 n 뒤」가 바뀔 때마다 머리줄
var LG_KIND = { stand: '물결', wed: '혼인', part: '이별', birth: '출생', adopt: '입양', death: '잠듦', heir: '계승', kin: '먼 친척', grief: '슬픔', fuse: '합일', coffin: '추모', bury: '묻음', revive: '돌아옴', recall: '돌아옴', hand: '맡김', nat: '천수', adult: '성년', elder: '노년', rename: '개명', succ: '계승', lead: '계승', castHeir: '계승', lapse: '끊김', house: '문패' };
function lwLine(t) { return t ? '<small class="lw">마지막 말 「' + esc(t) + '」</small>' : ''; }
// 2.6.1 연대기: 머리는 가문력 해와 계절 · 같은 일이 셋 넘게 이어지면 한 줄로 접는다(「합일 8건」) · 줄마다 테 두른 작은 초상 · 거르기 단추 · 죽음 줄은 어두운 띠.
//   사건은 종류와 사람 번호로 저장되어 있고(save.lin.log) 글은 읽을 때 만든다 — 옛 저장도 새 글로 읽힌다.
var LGCF = 'all';      // 거르기 (이 판 동안만 기억)
var LGC_GRP = { wed: 'fam', part: 'fam', birth: 'fam', adopt: 'fam', adult: 'fam', elder: 'fam', rename: 'fam', death: 'end', nat: 'end', heir: 'end', kin: 'end', succ: 'end', lead: 'end', castHeir: 'end', hand: 'end', coffin: 'end', bury: 'end', revive: 'end', recall: 'end', lapse: 'end', grief: 'end', fuse: 'fuse' };
// 사건의 때(플레이 초 tm) → 가문력. 달력은 스무 해 건너뛰기로 플레이 시간보다 앞서 갈 수 있다 — 태어난 때(달력으로 적힌다)를 닻으로 삼아 가장 가까운 닻의 차이를 쓴다
function lgCalAt(tm) {
  var s = G.save, Yr = (DS.AGE && DS.AGE.year) || 600, L = LS(), anc = [[+s.time || 0, ((s.cal && +s.cal.t) || +s.time || 0) - (+s.time || 0)]], off = anc[0][1], best = Infinity;
  if (L) (L.log || []).forEach(function (e) { var p = e && e.t === 'birth' && L.P[e.a]; if (p && p.by != null && e.tm != null) anc.push([e.tm, p.by - e.tm]); });
  anc.forEach(function (a) { var d = Math.abs(a[0] - tm); if (d < best) { best = d; off = a[1]; } });
  var c = Math.max(0, (+tm || 0) + off), se = Math.min(3, Math.floor((c % Yr) / (Yr / 4)));
  return { yr: Math.floor(c / Yr) + 1, season: se, text: '가문력 ' + fmtN(Math.floor(c / Yr) + 1) + '년 ' + ((DS.SEASONS && DS.SEASONS[se]) || '') };
}
function lgcRow(e, all) {
  var r = e.raw || {}, p = all[r.a], dk = e.k === 'death' || e.k === 'nat' || e.k === 'bury' || e.k === 'lapse';
  var lw0 = e.k === 'death' && r.a && LS() && LS().P[r.a] ? LS().P[r.a].lw : '';      // r32: 잠든 이의 마지막 말
  return '<li class="k-' + esc(e.k) + (dk ? ' dk' : '') + '"><i>' + (LG_KIND[e.k] || '기록') + '</i><span class="lgcp">' + (p && p.spr ? lgFr(p, 's') : '') + '</span><span>' + esc(e.text || '') + (e.at && (e.text || '').indexOf(e.at) < 0 ? ' <small>' + esc(e.at) + '</small>' : '') + (lw0 ? ' <small class="lw">「' + esc(lw0) + '」</small>' : '') + '</span></li>';
}
function lgChronHtml(list, plain) {
  var all = lgAll(), n = { all: list.length, fam: 0, end: 0, fuse: 0 }, html = '';
  list.forEach(function (e) { var g = LGC_GRP[e.k]; if (g) n[g]++; });
  if (!plain) html += '<nav class="lgcf" role="group" aria-label="연대기 거르기">' + [['all', '모두'], ['fam', '혼인·출생'], ['end', '죽음·계승'], ['fuse', '합일']].map(function (f) { return '<button class="chipbtn" data-lgcf="' + f[0] + '"' + (LGCF === f[0] ? ' aria-pressed="true"' : '') + '>' + f[1] + ' <i class="num">' + n[f[0]] + '</i></button>'; }).join('') + '</nav>';
  var rows = plain || LGCF === 'all' ? list : list.filter(function (e) { return LGC_GRP[e.k] === LGCF; });
  if (!rows.length) return html + '<p class="hint">이 갈래에는 아직 적힌 일이 없다.</p>';
  var heads = rows.map(function (e) { return e.raw && e.raw.tm != null ? lgCalAt(e.raw.tm).text : lgWhen(e) || '처음'; }), last = null, i = 0;
  html += '<ol class="lgc v2">';
  while (i < rows.length) {
    var e = rows[i], j = i;
    if (heads[i] !== last) { html += '<li class="hd">' + esc(heads[i]) + '</li>'; last = heads[i]; }
    while (j < rows.length && rows[j].k === e.k && heads[j] === heads[i]) j++;
    if (!plain && j - i >= 3) {      // 같은 일이 셋 넘게: 한 줄로 접는다 (누르면 편다)
      var key = 'lgc:' + LGCF + ':' + e.k + ':' + ((e.raw && e.raw.tm) || 0) + ':' + i, on = !!FOLD[key];
      html += '<li class="run k-' + esc(e.k) + (on ? ' on' : '') + '"><button class="lgrun" data-pfold="' + esc(key) + '" aria-expanded="' + on + '"><i>' + (LG_KIND[e.k] || '기록') + '</i><span>' + (j - i) + '건</span><em aria-hidden="true">' + (on ? '▾' : '▸') + '</em></button></li>';
      if (on) for (var q = i; q < j; q++) html += lgcRow(rows[q], all);
      i = j; continue;
    }
    html += lgcRow(e, all); i++;
  }
  return html + '</ol>';
}
// ── 「가문」 창: 가계도 / 연대기 / 관
DS.openLineage = function (tab, focus, parent) {
  if (!lgOn()) { toast('가문 기록이 아직 없다'); return null; }
  var cur = tab === 'log' ? 'log' : 'tree', logSeen = false, treeSeen = false, o = null;
  o = sheet('가문', function () {
    var ev = lgEvents();
    var html = '<nav class="lgtab">' + [['tree', '가계도'], ['log', '연대기 ' + ev.length]]
      .map(function (t) { return '<button data-lgtab="' + t[0] + '"' + (t[0] === cur ? ' aria-current="true"' : '') + '>' + t[1] + '</button>'; }).join('') + '</nav>';
    if (cur === 'tree') html += lgHead() + (DS.lgPartyRow ? DS.lgPartyRow(G.save) : '') + lgTree(focus);      // r33 legacy: 가문의 유산 줄      // r6 나이: 달력
    else if (cur === 'log') html += ev.length ? lgChronHtml(ev) : '<p class="hint">아직 적힌 일이 없다.</p>';
    return html;
  }, 'lgs', function (body, ov) {
    var L0 = LS(), hh = ov.querySelector('.sh h3'); if (hh && DS.crestHtml && L0 && !hh.dataset.crest) { hh.dataset.crest = '1'; hh.innerHTML = (DS.houseCrestOf && G.save.chars[G.save.hero] ? DS.houseCrestOf(G.save, G.save.chars[G.save.hero], 24) : DS.crestHtml(L0.sur || L0.hn || '', 24)) + ' 가문 기록'; }      // r12: 그래픽 2차, 제목 앞 문패 문장
    if (cur === 'tree') { try { lgGenLabels(body); } catch (x) { if (DS.DEBUG) throw x; } }
    U.$$('[data-lgwrap]', body).forEach(function (w) { var c = $('.lgn.cur', w) || $('.lgn.now', w); if (c) { var cr = c.getBoundingClientRect(), wr = w.getBoundingClientRect(); w.scrollLeft = Math.max(0, w.scrollLeft + (cr.left + cr.width / 2) - (wr.left + wr.width / 2)); } });      // 2.6.1: 고른 사람이 없으면 지금 맹주를 가운데에
    if (cur === 'tree' && !treeSeen) { treeSeen = true; var nn = $('.lgn.cur', body) || $('.lgn.now', body); if (nn) { var nr = nn.getBoundingClientRect(), br = body.getBoundingClientRect(); if (nr.bottom > br.bottom - 8 || nr.top < br.top + 8) body.scrollTop += (nr.top + nr.height / 2) - (br.top + br.height / 2); } }      // 처음 열 때 한 번: 맹주가 보이는 데까지 내린다
    if (cur === 'log' && !logSeen) { body.scrollTop = body.scrollHeight; logSeen = true; }      // 연대기는 맨 아래(가장 최근)부터
  });
  o.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lgtab]'); if (t) { cur = t.dataset.lgtab; logSeen = false; treeSeen = false; A('tap'); $('.sb', o).scrollTop = 0; o.draw(); return; }
    var cf = e.target.closest('[data-lgcf]'); if (cf) { LGCF = cf.dataset.lgcf; logSeen = false; A('tap'); o.draw(); return; }      // 2.6.1: 연대기 거르기
    var pb = e.target.closest('[data-lgp]'); if (pb) { A('tap'); focus = pb.dataset.lgp; lgCard(pb.dataset.lgp, o); return; }
    if (lgHouseClick(e, o)) return;
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
  return o;
};
// 2.6.2: 가계도 맨 위를 한 줄로 — 달력(가문력 · 계절) + 연맹 이름 + 「연맹 이름」 단추 + 맹주 성별(혼인 전에만 바꾼다). 예전에는 달력 카드와 연맹 카드 두 장이 가계도를 화면 아래로 밀었다
function lgHead() {
  var s = G.save, hero = s.chars[s.hero], L = LS(), c = agCal(); if (!hero || !L) return agCalRow();
  var canSur = !!DS.allySet, canSex = !!DS.linSetSex && !heroSpouse(), sx = lgSexOf('ch', hero.id);      // 2.15.1: 이 단추는 연맹 이름만 바꾼다 (성은 가문 이름을 따른다 — 손으로 바꾸는 길은 없다)
  var old = DS.charList(s).filter(function (ch) { var a = agInfo(ch); return a && a.old; });
  var hn = DS.allyFull ? DS.allyFull(s) : '연맹';
  return '<div class="lghead' + (c ? ' agcal s' + (c.season | 0) : '') + '">' + (c ? '<i class="sea" aria-hidden="true"></i>' : '') +
    '<span class="tx"><b>' + esc(c ? agCalText(c) : hn) + '</b><small>' + esc(c ? hn : DS.houseName(s)) + '</small></span><span class="btns">' +
    (canSur ? '<button class="btn small" data-lgsur="1">연맹 이름</button>' : '') +
    (canSex ? '<span class="seg" role="group" aria-label="맹주 성별"><button data-lgsex="m"' + (sx === 'm' ? ' aria-pressed="true"' : '') + '>남</button><button data-lgsex="f"' + (sx === 'f' ? ' aria-pressed="true"' : '') + '>여</button></span>' : '') + '</span></div>' +
    (old.length ? '<p class="hint sm lgold">' + esc((AGL().elderCount || '노년에 든 이') + ' ' + old.map(function (ch) { return DS.charName(ch); }).join(', ')) + '</p>' : '');
}
// 가계도 맨 위: 연맹 이름과 주인공의 성별 (설계서 linSetSex · 2.15.1: 성은 가문 이름을 따른다)
function lgHouseBar() {
  var s = G.save, hero = s.chars[s.hero], L = LS(); if (!hero || !L) return '';
  var canSur = !!DS.allySet, canSex = !!DS.linSetSex, sx = lgSexOf('ch', hero.id);
  if (!canSur && !canSex) return '';
  var hn = DS.allyFull ? DS.allyFull(s) : '연맹';      // 2.1.0: 이 창의 머리는 연맹 이름 (맹주의 가문 이름은 줄마다 그대로)
  return '<div class="row lgbar"><div class="tx"><b>' + esc(hn) + ' <i class="own">' + esc(DS.charName(hero)) + ', ' + esc(DS.houseName(s)) + '</i></b><small>' + '연맹의 이름은 대가 바뀌어도 그대로다. 「연맹 이름」에서 바꾼다.</small></div><div class="btns">' +
    (canSur ? '<button class="btn small" data-lgsur="1">연맹 이름</button>' : '') +
    (canSex ? '<div class="seg" role="group" aria-label="주인공 성별"><button data-lgsex="m"' + (sx === 'm' ? ' aria-pressed="true"' : '') + '>남</button><button data-lgsex="f"' + (sx === 'f' ? ' aria-pressed="true"' : '') + '>여</button></div>' : '') + '</div></div>';
}
function lgHouseClick(e, o) {
  var sx = e.target.closest('[data-lgsex]'), su = e.target.closest('[data-lgsur]'), s = G.save;
  if (sx) { var ok = lgTry(function () { return DS.linSetSex(s, s.hero, sx.dataset.lgsex); }); if (ok === false) { A('cancel'); toast('혼인 중에는 성별을 바꿀 수 없다'); } else { A('tap'); lgCache = null; U.persist(); o.draw(); } return true; }
  if (!su) return false;
  A('tap');
  var q = sheet('연맹의 이름', function () {      // 2.1.0: 「가문의 성」 창 → 연맹 이름 고르기 (큰 이름 여덟 + 장을 마치며 연 이름). 가문 이름·사람의 성은 바뀌지 않는다
    var cur = DS.allyName(G.save), btn = function (n) { return '<button class="lgl' + (cur === n ? ' on' : '') + '" data-lgsn="' + esc(n) + '">' + esc(n) + '</button>'; };
    return '<p class="hint">지금은 「' + esc(DS.allyFull(G.save)) + '」. 직접 적거나 아래에서 고른다. 전당에서는 「' + esc(cur) + ' 가문」으로 보인다. 맹주가 바뀌어도 그대로다. 병과의 가문 이름과 사람의 성은 바뀌지 않는다.</p>' +
      '<div class="hladd lgally"><input id="lgAllyIn" class="hlin" maxlength="10" autocomplete="off" value="' + esc(cur) + '" aria-label="가문의 이름"><button class="btn small gold" data-lgsnok="1">이 이름으로</button></div>' +
      '<div class="lgsurs">' + (DS.GRAND_HOUSES || []).map(function (g) { return btn(g[0]); }).join('') + '</div>';
  }, 'sub lgs');
  q.addEventListener('click', function (ev) { var b = ev.target.closest('[data-lgsn]'), okb = ev.target.closest('[data-lgsnok]'); if (!b && !okb) return;
    var nm = b ? b.dataset.lgsn : String(($('#lgAllyIn', q) || {}).value || '').trim();
    if (!(DS.allyOK && DS.allyOK(nm))) { A('cancel'); toast('가문 이름은 한글이나 영어 1~8자로 붙여 써요. 숫자, 기호, 쓸 수 없는 말은 안 돼요.', 3600); return; }
    lgTry(function () { return DS.allySet(s, nm); }); if (DS.hallPublish) lgTry(function () { DS.hallPublish(true); }); lgCache = null; A('ok'); U.persist(); q.close(); toast(DS.allyFull(s) + '이 되었다'); });
  q.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && !ev.isComposing && ev.target && ev.target.id === 'lgAllyIn') { ev.preventDefault(); var ob = $('[data-lgsnok]', q); if (ob) ob.click(); } });
  q.onclose = function () { if (o.isConnected) o.draw(); };
  return true;
}
// ── 배우자: 지휘관 창·용병 정보 창의 「가문」 줄 (kind 'ch' | 'merc', ref = 지휘관 id | 용병 id)
function lgInTown() { return !(G.scn || G.ending || (G.sim && G.sim.combat)); }      // 2.1.0: 「마을 일」은 어디서나 — 시나리오와 전투 중만 막는다
function lgSpouseRow(kind, ref) {
  if (!lgOn() || !DS.linWed) return '';
  var p = lgPOf(kind, ref), sx = lgSexOf(kind, ref), all = lgAll(), r = p && LS().P[p.id];
  var sp = r && r.sp && all[r.sp] ? all[r.sp] : null, kids = p ? p.kids.map(function (k) { return all[k]; }).filter(Boolean) : [];
  var mood = p && p.mood ? ' ' + lgMoodTxt(p.mood) : '';
  var bd = sp && DS.linBond ? lgTry(function () { return DS.linBond(G.save, p.id); }) : null;
  var sub = sp ? (kids.length ? '자식 ' + kids.length + '명: ' + kids.map(function (k) { return (k.full || k.name) + (k.alive ? (k.young && k.ag ? '(' + k.ag.y + '살)' : '') : '(잠듦)'); }).join(', ') : '아직 자식이 없다') + ''      /* r16 person: 4.0 은 해마다 굴린다 — 옛 「정 n/3」 줄은 뺐다 (혼인 칸이 다음 해 가망을 보인다) */
    : p && p.pa.length && !kids.length ? (p.ad ? '양' + (p.sx === 'f' ? '녀' : '자') + ', ' : '') + '부모 ' + p.pa.map(function (x) { return all[x] ? all[x].name + (all[x].alive ? '' : '(잠듦)') : ''; }).filter(Boolean).join(', ') + '. ' + (kind === 'merc' ? '맹주와 혼인할 수 있다.' : '혼인할 수 있다.')
    : kids.length ? '자식 ' + kids.length + '명: ' + kids.map(function (k) { return (k.full || k.name) + (k.alive ? (k.young && k.ag ? '(' + k.ag.y + '살)' : '') : '(잠듦)'); }).join(', ')
    : (kind === 'merc' ? '맹주와 혼인할 수 있다. ' : '가주나 막사의 사람과 혼인할 수 있다. ') + '성별이 달라야 한다.';
  var html = '<h4>집안 <i class="own">' + esc(p && p.sur ? DS.houseOf(p.sur) : '') + (p && p.gen ? ' ' + p.gen + '세' : '') + '</i></h4><div class="row lgrow"><div class="tx"><b>' + (sp ? '배우자 ' + esc(sp.name) : '배우자 없음') + ' <i class="own">' + esc(lgSexTxt(sp ? sp.sx : sx)) + '</i>' + mood + '</b>' +
    '<small>' + esc(sub) + '</small></div><div class="btns">' + (sp ? '<button class="btn small" data-lgpart="' + kind + ':' + ref + '">이별</button>' : kind === 'ch' ? (ref === G.save.hero && heroCanWed() ? '<button class="btn small' + (wedCands().length ? ' gold' : '') + '" data-lgwed="' + kind + ':' + ref + '">배우자 고르기 <b class="num">' + wedCands().length + '</b></button>' : '') : (wedWhy(mercById(ref) || {}) ? '' : '<button class="btn small gold" data-lgwed="' + kind + ':' + ref + '">맹주와 혼인</button>')) +
    (p ? '<button class="btn small" data-lgtree="' + esc(p.id) + '">가계도</button>' : '') + '</div></div>';
  return html;
}
// 지휘관 창·용병 정보 창의 click 에서 부른다. 처리했으면 true
function lgRowClick(e, o) {
  var w = e.target.closest('[data-lgwed]'), t = e.target.closest('[data-lgtree]'), pt = e.target.closest('[data-lgpart]');
  if (t) { A('tap'); DS.openLineage('tree', t.dataset.lgtree, o); return true; }
  if (!w && !pt) return false;
  if (!lgInTown()) { A('cancel'); toast(DS.townWorkWhy()); return true; }
  var k = (w || pt).dataset[w ? 'lgwed' : 'lgpart'].split(':');
  if (w) { A('tap'); if (k[0] === 'ch') wedSheet(o); else wedAsk({ c: G.save.hero }, { m: +k[1] }, function () { if (o.isConnected && o.draw) o.draw(); }); return true; }      // 2.6.0: 맹주 쪽 = 혼인 창 하나 · 사람 쪽 = 상대가 맹주뿐이니 곧바로 확인 (한 줄짜리 고르기 창을 거치지 않는다)
  var me = lgPOf(k[0], +k[1]), sp = me && LS().P[me.id] && lgP(LS().P[me.id].sp); if (!me || !sp) return true;
  var q = overlay('<div class="result lgq"><p class="eyebrow">이별</p><h2>' + esc(me.name) + ', ' + esc(sp.name) + '</h2><p>두 사람이 이별할까? 쌓인 정은 사라지고, 자식은 그대로 두 사람의 자식으로 남는다.</p><button class="btn red wide" id="yesPart">이별한다</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  $('#yesPart', q).addEventListener('click', function () { q.close(); lgTry(function () { return DS.linPart(G.save, me.id, '이별'); }); lgCache = null; A('cancel'); U.persist(); if (o.isConnected) o.draw(); toast(me.name + ', ' + sp.name + ', 헤어졌다'); });
  return true;
}
function lgLivePid(kind, ref) { var x = kind === 'ch' ? G.save.chars[ref] : mercById(ref), P = LS().P, p = x && x.pid && P[x.pid]; return p && p.st === 'live' ? p : null; }
function lgWhyNot(k1, r1, k2, r2) {
  var s = G.save, x1 = k1 === 'ch' ? s.chars[r1] : mercById(r1), x2 = k2 === 'ch' ? s.chars[r2] : mercById(r2);
  if (!x1 || !x2) return '찾을 수 없다';
  if (k1 !== 'ch' && k2 !== 'ch') return '한쪽은 맹주여야 한다';
  if (x1.sx && x2.sx && x1.sx === x2.sx) return '성별이 같으면 맺을 수 없다';
  var p1 = lgLivePid(k1, r1), p2 = lgLivePid(k2, r2);
  if ((p1 && p1.sp) || (p2 && p2.sp)) return '이미 배우자가 있다';
  if ((k1 === 'ch' && (x1.vac || x1.down)) || (k2 === 'ch' && (x2.vac || x2.down))) return '쓰러진 가문이다';
  if (p1 && p2) { var pa1 = p1.pa || [], pa2 = p2.pa || []; if (pa1.indexOf(p2.id) >= 0 || pa2.indexOf(p1.id) >= 0 || pa1.some(function (q) { return pa2.indexOf(q) >= 0; })) return '가까운 혈육입니다'; }
  return '';
}
function lgRef(kind, ref) { return kind === 'ch' ? { c: ref } : { m: ref }; }
function lgCanWed(a, b) { var r = DS.linCanWed ? lgTry(function () { return DS.linCanWed(G.save, a, b); }) : null; return r && typeof r === 'object' ? r : { ok: !!r, why: r ? '' : '혼인할 수 없다' }; }
// ───────── 2.6.0 혼인 창 (한 곳에서): 후보 목록이 곧 고르는 곳 — 줄의 「혼인」 → 확인 한 번 ─────────
//   예전: 인물 탭 「배우자 후보」 거르기 → 사람 창 → 집안 「배우자로 맞기」 → 「배우자 선택」 창(한 줄) → 「선택」 → 확인. 같은 후보 목록이 두 곳에, 고르는 단추가 세 곳에 있었다.
//   지금: 어디서 열어도 이 창 하나 (인물 탭 띠 · 맹주의 사람 창 · 마을 일 · 마을 안내 띠). 결정에 쓸 것(등급 · 자리 · 나이 · 아이 등급 예상 · 첫해 아이 가망)은 줄에, 고른 정렬은 기억한다 (opt.wedSort).
var WV = { sort: '' }, WSORT = [['g', '등급'], ['p', '전투력'], ['a', '나이']];
function wedName(x) { var s = G.save; return x.c ? DS.charName(s.chars[x.c]) : ((DS.fullName ? lgTry(function () { return DS.fullName(mercById(x.m)); }) : '') || (mercById(x.m) || {}).n || ''); }
function wedP1() { var hero = heroCh(), hp = hero && lgLivePid('ch', hero.id), kids = hp && DS.linKids ? DS.linKids(G.save, hp.id).filter(function (q) { return !q.ad && (q.pa || [])[0] === hp.id; }).length : 0; return DS.linBirthP ? DS.linBirthP(1, kids) : 0; }      // 혼인 첫해 아이 가망 (누구와 맺어도 같다 — 해와 아이 수만 본다)
function wedAsk(a, bb, after) {      // 확인 한 번 (이별하면 함께한 해가 사라지니 묻는다). a = { c: 맹주 } · bb = { m: 사람 }
  if (!lgInTown()) { A('cancel'); toast(DS.townWorkWhy()); return null; }
  var s = G.save, chk = lgCanWed(a, bb); if (!chk.ok) { A('cancel'); toast(chk.why || '혼인할 수 없다'); return null; }
  var an = wedName(a), bn = wedName(bb), m = bb.m ? mercById(bb.m) : null, p1 = wedP1();
  var por = function (x, px, sz) { return x.c ? gfC(s.chars[x.c], px, sz) : mercById(x.m) ? gfM(mercById(x.m), px, sz) : ''; };
  var fx = !m ? '' : m.sb ? '막사를 떠나 맹주의 가문원이 되어 함께 싸운다' : m.h && m.o && s.chars[m.o] ? DS.flagName(s.chars[m.o].cls) + '의 가주로 남는다' : '';
  var q = overlay('<div class="result lgq wedq"><p class="eyebrow">혼인</p><div class="wedpair">' + por(a, 3, 'l') + '<span class="lgrings" aria-hidden="true"><i></i><i></i></span>' + por(bb, 3, 'l') + '</div><h2>' + esc(an) + ', ' + esc(bn) + '</h2>' +
    (m ? '<p class="wedk">' + kidPot(m.g) + '</p>' : '') + '<ul class="wrule">' + (fx ? '<li>' + esc(josa(m.n || bn, '은는') + ' ' + fx) + '</li>' : '') + '<li>' + (p1 ? '첫해 아이 가망 약 ' + Math.round(p1 * 100) + '%. ' : '') + esc(pst('wedFade', '해가 갈수록, 아이가 늘수록 드물어진다')) + '</li><li>이별은 마을에서 한다. 함께한 해는 사라진다</li></ul>' +
    '<button class="btn gold wide" id="yesWed">혼인한다</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  $('#yesWed', q).addEventListener('click', function () {
    q.close();
    var r = lgTry(function () { return DS.linWed(s, a, bb); });
    if (!r) { A('cancel'); toast('혼인할 수 없다'); return; }
    lgCache = null; if (DS.rebuildParty && !busy()) DS.rebuildParty(); U.persist();
    var gs = [a, bb].map(function (x) { return x.c ? DS.gradeOfCh(s, s.chars[x.c]) : (mercById(x.m) || {}).g || 0; });
    lgWedShow(an, bn, function () { if (after) after(); }, [a, bb].map(function (x) { return x.c ? charSpr(s.chars[x.c], 4) : mercById(x.m) ? mercSpr(mercById(x.m), 4) : ''; }), gs, a.c ? 0 : -1, [a, bb].map(function (x) { return x.c ? 'c' + x.c : 'm' + x.m; }));
  });
  return q;
}
function wedRow(c, right, dim) {      // 후보 한 줄: 등급 테 초상 · 이름 · 등급 · 성별 / 자리 · 나이 · 단 / 아이 등급 예상
  var m = c.m, pl = placeOf(m), ph = pl.ch && G.save.chars[pl.ch] ? G.save.chars[pl.ch] : null, a = c.ag;
  return '<div class="row wedr' + (dim ? ' dim' : '') + '" data-info="' + m.id + '">' + gfM(m, 2) + '<span class="wn"><span class="p1"><b>' + esc(m.n || '') + '</b>' + gbadge(m.g, m) + (m.sx ? '<i class="psx sx-' + esc(m.sx) + '">' + esc(lgSexTxt(m.sx)) + '</i>' : '') + '</span>' +
    '<small class="pl"><i class="prole r-' + (pl.k || 'bar') + '">' + esc(roleOf(m) || '자리 없음') + '</i>' + (ph && pl.k !== 'fol' ? crestH(ph, 14) + '<span>' + esc(unitLabel(ph)) + '</span>' : '') + '<span class="num">' + (a ? a.y + '살, ' : '') + lvS(DS.pL(m)) + '</span></small>' + (dim ? '' : kidPot(m.g)) + '</span>' + right + '</div>';
}
function wedSheet(parent) {
  if (!lgOn() || !DS.linWed) { toast('가문 기록이 아직 없다'); return null; }
  var showNo = false;
  if (!WV.sort) { var po = (G.save && G.save.opt) || {}; WV.sort = WSORT.some(function (k) { return k[0] === po.wedSort; }) ? po.wedSort : 'g'; }
  var o = sheet('혼인', function () {
    var s = G.save, hero = heroCh(); if (!hero) return '<p class="hint empty">맹주가 없다</p>';
    if (heroSpouse()) return '<div class="cs2 wedv">' + wedBox() + lgSpouseRow('ch', hero.id) + '</div>';      // 혼인했으면: 배우자 · 함께한 해 · 다음 해 가망 + 집안 (이별 · 가계도)
    var hn = DS.charName(hero), sx = lgSexOf('ch', hero.id), p1 = wedP1(), ha = agInfo(hero), hp = lgLivePid('ch', hero.id);
    var head = '<div class="wedhd">' + gfC(hero, 3, 'l') + '<span><b>' + esc(hn) + ' <i class="psx sx-' + esc(sx || 'x') + '">' + esc(lgSexTxt(sx)) + '</i></b><small>' + esc(pst('notYet', '아직 혼인하지 않았다')) + (p1 ? '. 첫해 아이 가망 약 ' + Math.round(p1 * 100) + '%' : '') + '</small><small>' + esc(pst('wedListHint', '아이의 등급은 배우자 등급을 닮는다')) + '. 막사의 사람은 가문원이 되어 함께 싸운다</small></span></div>';
    if (!heroCanWed()) return '<div class="wedv">' + head + '<p class="lock">' + (hero.vac || hero.down ? '맹주의 자리가 비어 있다. 뒤를 이은 뒤에 혼인할 수 있다' : ha && ha.young ? '맹주가 아직 어리다. 어른이 되면 혼인할 수 있다' : hp && hp.rv ? '돌아온 이는 혼인하지 않는다' : esc(pst('cantWed', '지금은 혼인할 수 없다'))) + '</p></div>';
    var list = s.mercs.map(function (m) { return { m: m, why: wedWhy(m), ag: agInfo(m), pow: lgTry(function () { return seatPow(pplSeat(m), m); }) || 0 }; });
    var ok = list.filter(function (c) { return !c.why; }), no = list.filter(function (c) { return c.why; }), same = no.filter(function (c) { return sx && c.m.sx === sx; }).length;
    var by = { g: function (a, b) { return b.m.g - a.m.g || b.pow - a.pow; }, p: function (a, b) { return b.pow - a.pow; }, a: function (a, b) { return ((a.ag && a.ag.y) || 0) - ((b.ag && b.ag.y) || 0) || b.m.g - a.m.g; } }[WV.sort];
    ok.sort(function (a, b) { return by(a, b) || a.m.id - b.m.id; });
    var html = head;
    if (ok.length > 1) html += '<div class="ltools"><div class="lt1"><span>정렬</span><div class="seg" role="group" aria-label="정렬">' + WSORT.map(function (k) { return '<button data-wsort="' + k[0] + '"' + (WV.sort === k[0] ? ' aria-pressed="true"' : '') + '>' + k[1] + '</button>'; }).join('') + '</div></div><p class="lt3"><span>후보 ' + ok.length + '명</span></p></div>';
    ok.forEach(function (c) { html += wedRow(c, '<button class="btn small gold" data-wedto="' + c.m.id + '">혼인</button>'); });
    if (!ok.length) html += '<div class="wedempty"><p><b>' + esc(pst('noCand', '지금 맞을 수 있는 사람이 없다')) + '</b></p><p class="hint sm">' + (same ? '같은 성별(' + esc(lgSexTxt(sx)) + ') ' + same + '명은 맞을 수 없다. ' : '') + '영웅관에서 모집한 어른이 후보가 된다. 성별이 달라야 한다</p><div class="btns"><button class="btn small gold" data-gohall="1">영웅관</button></div></div>';
    else if (same) html += '<p class="lgsame">같은 성별(' + esc(lgSexTxt(sx)) + ') ' + same + '명은 선택할 수 없다.</p>';
    if (no.length) html += '<button class="btn wide lgmore" data-lgno="1">' + (showNo ? '맞을 수 없는 사람 접기' : '맞을 수 없는 사람 ' + no.length + '명과 까닭') + '</button>' + (showNo ? no.map(function (c) { return wedRow(c, '<span class="why">' + esc(c.why) + '</span>', true); }).join('') : '');
    return '<div class="wedv">' + html + '</div>';
  }, 'sub lgs');
  o.addEventListener('click', function (e) {
    var b;
    if (lgRowClick(e, o)) return;      // 혼인한 뒤의 집안 줄 (이별 · 가계도)
    if (e.target.closest('[data-lgno]')) { showNo = !showNo; A('tap'); o.draw(); return; }
    if ((b = e.target.closest('[data-wsort]'))) { WV.sort = b.dataset.wsort; (G.save.opt || (G.save.opt = {})).wedSort = WV.sort; U.persist(); A('tap'); o.draw(); return; }
    if (e.target.closest('[data-gohall]')) { if (DS.townBusy && DS.townBusy()) { A('cancel'); toast(DS.townWorkWhy(), 2600); return; } A('tap'); mercShop(); return; }
    if ((b = e.target.closest('[data-wedto]'))) { A('tap'); wedAsk({ c: G.save.hero }, { m: +b.dataset.wedto }, function () { if (o.isConnected) o.draw(); }); return; }
    if ((b = e.target.closest('[data-info]'))) { A('tap'); mercInfo(+b.dataset.info, o); return; }
  });
  o.onclose = function () { if (parent && parent.isConnected && parent.draw) parent.draw(); };
  return o;
}
DS.openWed = function (parent) { return wedSheet(parent || null); };
function lgPickSpouse(kind, ref, parent) { if (kind === 'ch') return wedSheet(parent); return wedAsk({ c: G.save.hero }, { m: ref }, function () { if (parent && parent.isConnected && parent.draw) parent.draw(); }); }      // 옛 이름
// 혼인 짧은 연출: 두 고리 + 한 줄
function lgWedShow(a, b, cb, por, gs, lord, pws) {
  var line = lgFill(lgPick(LGL().wed) || '{a}, {b}. 두 사람이 혼인했다.', { a: a, b: b });
  if (DS.cine && DS.cineMode() !== 'off') { DS.cine({ k: 'wed', por: por || [], pg: gs || [], pl: lord == null ? -1 : lord, pw: pws || [], title: a + ', ' + b, sub: line }, cb || function () {}); return null; }      // 2.2.4: 혼인은 연출로 (두 얼굴이 가운데로 · 고리)
  A2('wed', 'star');
  var o = overlay('<div class="result lgev wed"><p class="eyebrow">혼인</p><div class="lgrings" aria-hidden="true"><i></i><i></i></div><h2>' + esc(a) + ' <em>, </em> ' + esc(b) + '</h2><p>' + esc(line) + '</p><button class="btn gold wide" data-close>확인</button></div>', 'modal center');
  o.onclose = function () { if (cb) cb(); };
  return o;
}
// ── 출생 연출: 「<이름> 2세가 태어났습니다」 (사건 birth 여럿이면 한 장에)
function lgBirthShow(evs, cb, seen) {
  var all = lgAll(), kids = evs.map(function (e) { return all[e.a]; }).filter(Boolean);
  if (!kids.length) { if (cb) cb(); return; }
  if (DS.cine && !seen) {      // 2.2.4: 먼저 연출 — 부모 둘 사이에 아이 (아이가 여럿이면 첫 아이 · 제목에 수)
    var k0 = kids[0], pa = (k0.pa || []).map(function (x) { return all[x]; }).filter(Boolean);
    DS.cine({ k: 'birth', por: [k0.spr || '', pa[0] ? pa[0].spr || '' : '', pa[1] ? pa[1].spr || '' : ''], pg: [k0.gf, pa[0] ? pa[0].gf : -1, pa[1] ? pa[1].gf : -1], pl: pa[0] && pa[0].lord ? 1 : pa[1] && pa[1].lord ? 2 : -1, title: kids.length > 1 ? '아이 ' + kids.length + '명이 태어났다' : josa(k0.name, '이가') + ' 태어났다', sub: pa.length ? pa.map(function (p) { return p.name; }).join(', ') + '의 아이. 작은 손이 손가락을 꼭 쥐었다' : '작은 손이 손가락을 꼭 쥐었다' }, function () { lgBirthShow(evs, cb, true); });
    return;
  }
  A2('birth', 'level');
  var html = '<div class="result lgev birth' + (kids.length > 1 ? ' many' : '') + '"><p class="eyebrow">출생</p>' + (kids.length > 1 ? '<h2>아이 ' + kids.length + '명이 태어났다</h2><p>' + esc(lgFill(lgPick((LGL().birth || []).slice(1)) || '', {})) + '</p>' : '');
  if (kids.length > 1) kids.forEach(function (k) {
    var pa = k.pa.map(function (x) { return all[x] ? all[x].name : ''; }).filter(Boolean).join(', ');
    html += '<div class="lgod">' + lgFr(k) + '<span><b>' + esc(k.name) + (k.full && k.full !== k.name ? ' <i class="own">' + esc(k.full) + '</i>' : '') + '</b><small>' + esc([lgSexTxt(k.sx), k.role, pa ? '부모 ' + pa : ''].filter(Boolean).join(', ')) + '</small>' + tmBirthLine(k.id, true) + '</span>' + (DS.rnBtn ? DS.rnBtn('p', k.id) : '') + '</div>';
  });
  else kids.forEach(function (k, i) {
    var pa = k.pa.map(function (x) { return all[x] ? all[x].name : ''; }).filter(Boolean).join(', '), house = k.sur ? DS.houseOf(k.sur) : '';
    html += (i ? '<hr class="lgsep">' : '') + (k.spr ? '<div class="lgbaby">' + lgFr(k) + '</div>' : '') + '<h2>' + esc(josa(k.name, '이가')) + ' 태어났다</h2>' +
      '<p>' + esc(lgFill(lgPick(LGL().birth) || '{a}. 집에 아기 울음소리가 울렸다.', { a: k.name, b: pa, house: house, kid: k.full && k.full !== k.name ? k.name + ' ' + k.full : k.name })) + '</p>' +      // 3.2.1: {kid} 가 비어 「— .」 로 끝나던 것
      '<p class="dim">' + esc([k.full && k.full !== k.name ? k.full : '', lgSexTxt(k.sx), k.role, pa ? '부모 ' + pa : ''].filter(Boolean).join(', ')) + '</p>' + tmBirthLine(k.id) + (DS.rnBtn ? DS.rnBtn('p', k.id) : '');
  });
  var anyYoung = kids.some(function (k) { return k.young; });      // r6 나이: 갓난아기는 가계도에서 자라 15살에 막사로
  html += '<p class="dim">' + esc(anyYoung ? (AGL().birthYoung || '갓난아기다. 가계도에서 자라 15살에 가문원이 된다.') : (LGU().birthNote || '가문원으로 함께 싸운다.')) + '</p><button class="btn gold wide" data-close>확인</button></div>';
  var o = overlay(html, 'modal center');
  o.onclose = function () { if (cb) cb(); };
}
// r41 temper: 출생 창의 닮은 한 줄 (「아버지를 닮아 힘이 세다」 + 기질 이름)
function tmBirthLine(pid, sm) {
  var L = LS(), p = L && L.P[pid]; if (!p || !DS.tmLikeLine) return '';
  var t = lgTry(function () { return DS.tmLikeLine(G.save, p); }) || '', lb = lgTry(function () { return DS.tmLabel({ type: p.type || (p.ya && p.ya.type), tm: DS.tmOfP(G.save, p) }); });
  var art = DS.kinArtOf(G.save,pid);
  var note = !art ? '' : sm ? '<small>핏줄 고유기 · '+esc(art.name)+'</small>' : DS.kinCard(art,0);
  return note + (t ? (sm ? '<small class="tmb">' : '<p class="tmb">') + '<i class="tmk">기질</i>' + esc(t) + (lb && lb.names.length ? ' <b>「' + esc(lb.text) + '」</b>' : '') + (sm ? '</small>' : '</p>') : '');
}
DS.showBirth = function (pidOrEv, cb) { lgBirthShow([typeof pidOrEv === 'object' ? pidOrEv : { a: pidOrEv }], cb); };
// ── 슬픔: 남은 가족의 짧은 말. rel(설계서) = 슬퍼하는 이가 고인의 무엇인가 — 'spouse' | 'child'(부모를 잃은 자식) | 'parent'(자식을 잃은 부모)
function lgGriefSay(rel, deadSx) { var g = LGU().griefSay || {}, k = rel === 'child' ? (deadSx === 'f' ? 'mother' : 'father') : rel; return lgPick(g[k] || g[rel]) || ''; }
DS.lgGriefSay = lgGriefSay;      // lineage 팀: 전장 머리 위 글에 쓸 수 있다 (rel, 고인의 성별)
function lgMourners(d, griefs) {      // 고인을 슬퍼할 산 가족: [{ p, rel }]
  var all = lgAll(), out = [], seen = {};
  function add(id, rel) { var q = all[id]; if (q && q.alive && !seen[id]) { seen[id] = 1; out.push({ p: q, rel: rel }); } }
  (griefs || []).forEach(function (g) { if (String(g.b) === String(d.id)) add(g.a, g.rel); });
  if (!griefs || !griefs.length) {
    var r = LS().P[d.id] || {}; if (r.sp) add(r.sp, 'spouse'); if (r.lsp && all[r.lsp] && (LS().P[r.lsp] || {}).lsp === d.id && !(LS().P[r.lsp] || {}).sp) add(r.lsp, 'spouse');
    d.kids.forEach(function (k) { add(k, 'child'); });
    d.pa.forEach(function (x) { add(x, 'parent'); });
  }
  return out;
}
function lgMournHtml(d, griefs) {
  var ms = lgMourners(d, griefs); if (!ms.length) return '';
  return '<ul class="lgmourn">' + ms.slice(0, 4).map(function (x) { var t = lgGriefSay(x.rel, d.sx); return '<li><b>' + esc(x.p.name) + '</b><small>' + esc(x.rel === 'spouse' ? '배우자' : x.rel === 'child' ? (x.p.sx === 'f' ? '딸' : '아들') : (x.p.sx === 'f' ? '어머니' : '아버지')) + '</small>' + (t ? '<q>' + esc(t) + '</q>' : '') + '</li>'; }).join('') + '</ul>';
}
// ── 사망과 후계 지정 의식 (지휘관): 추도 → 후계 고르기 → 되돌릴 수 없음 확인 → 이어받는 글
//   창 바깥을 눌러도 닫히지 않는다(modal). 끝까지 가야 닫힌다 — 빈자리는 저장을 넘어가지 않는다(설계서 §6).
function lgHeirKind(c) {      // 설계서 linHeirs: kind 'kid' | 'adopt' | 'kin', kin 0 혈육 · 1 들인 자식 · 2 들일 용병 · 3.3.0 'back' 제 옛 자리를 되찾는 돌아온 이 · 4.0 'pull' 값없는 모집 한 번
  if (!c || c.kind === 'kin') return 'kin';
  if (c.kind === 'pull') return 'merc';
  if (c.kind === 'back') return 'adkid';
  if (c.kind === 'kid' || c.kin === 0) return 'kid';
  if (c.kin === 1 || (c.blood && c.kind === 'adopt')) return 'adkid';      // (kin 2 막사 용병 · 3 출전 중인 용병 · 4 먼 친척)
  return 'merc';
}
// 2.3.2 깬 시나리오 띠: 1~30 칸, 깬 것(1~top)은 금빛. anim: 연출(cine 'lapse')에서 끝에서부터 하나씩 꺼지고 1번 칸만 다시 빛난다 (총 길이 약 2.4초)
U.lpStrip = function (top, anim) {
  var n = DS.SCENARIOS.length, st = top > 0 ? Math.min(0.16, 2.2 / top) : 0, out = '';
  for (var i = 1; i <= n; i++) out += '<i class="' + (i <= top ? 'on' : '') + (i === 1 ? ' one' : '') + '"' + (anim && i <= top ? ' style="--d:' + ((top - i) * st).toFixed(2) + '"' : '') + '>' + i + '</i>';
  return '<span class="clp' + (anim ? ' anim' : '') + '" style="--e:' + (top * st).toFixed(2) + '" aria-hidden="true">' + out + '</span>';
};
// 2.2.9: 8단 위(합일한 넋)의 죽음 — 셋의 이름과 함께. 그 가문의 다음 가주는 제 단으로 선다 (8단은 잇지 않는다)
function lgBig(spr) { return String(spr || '').replace(/data-px="[\d.]+"/, 'data-px="4"'); }      // 연출 얼굴은 크게
function lgFallX(d) {
  var r = d && LS() && LS().P[d.id], sn = r && r.snap || {}; if (!r || !(+sn.L > 70 || sn.fz)) return null;
  var nm = (r.fu3 || []).filter(Boolean); if (!nm.length) nm = [d.name];
  return { sub: ((r.fu3 || []).filter(Boolean).length ? '합일한 넋이 졌다. ' : '8단 위의 가주가 졌다. ') + (+sn.L > 70 ? DS.tierOfL(sn.L) + '단' : '8단') + '은 잇지 않는다', names: nm.slice(0, 3), note: nm.length > 1 ? '세 이름을 한 몸에 묶었던 이' : '', gift: r.tk10 ? '남긴 뜻: 다음 사람을 불러라. 모집권 ' + r.tk10 + '장' : '' };      // 2.3.1: 모집권 10장
}
function lgRite(ev, cb, griefs, seen) {
  var s = G.save, d = lgP(ev.a), chId = ev.ch;
  if (!d || !chId || !s.chars[chId]) { if (cb) cb(); return; }
  if (DS.cine && !seen) { var fx0 = lgFallX(d), hl0 = DS.hlCineTxt ? DS.hlCineTxt(s, d.id) : '', gb0 = DS.gbCineTxt ? DS.gbCineTxt(s, [d.id]) : ''; DS.cine(fx0 ? { k: 'fallx', por: [lgBig(d.spr)], pg: [d.gf], pl: d.lord ? 0 : -1, pw: [d.gp], title: d.name, sub: fx0.sub, names: fx0.names, note: fx0.note, gift: fx0.gift, hl: hl0, gb: gb0 } : { k: 'death', por: [d.spr || ''], pg: [d.gf], pl: d.lord ? 0 : -1, pw: [d.gp], title: d.name, sub: [chId === s.hero ? '맹주' : d.role, lgDiedTxt(d)].filter(Boolean).join(', '), hl: hl0, gb: gb0 }, function () { lgRite(ev, cb, griefs, true); }); return; }      // 2.5.0 hl: 「유품: ○○의 검」      // 2.2.4: 의식 앞에 조용한 연출 · 2.2.9: 합일한 넋(8단 위)은 무거운 연출
  var step = 'mourn', pick = null, more = false, lock = 0, HO = { k: 'new', t: '' };      // 4.0 ⑬: 가문이 옮겨 갈 때의 호 (확인 걸음)
  var nat = agNatural(d, ev);      // r6 나이: 천수를 누린 이는 이야기 창부터 조용히
  if (nat && !ev.natSaid) { ev.natSaid = 1; agNaturalStory(d, function () { lgRite(ev, cb, griefs); }); return; }
  A2('mourn', 'lose');
  var o = overlay('<div class="result lgrite' + (nat ? ' nat' : '') + '"></div>', 'modal center rite');
  function cands() { var l = DS.linChoices ? lgTry(function () { return DS.linChoices(s, chId); }) : null; return l instanceof Array ? l : []; }      // 2.2.0: 고를 수 있는 이 — ① 자식 ② 막사의 같은 병과 ③ 다른 가문의 가주 (미성년은 고를 수 없다)
  function cKey(c, i) { return String(c.mid || c.pid || c.kind || '') + ':' + i; }
  // r35 가문이 끊겼을 때: 스무 해 안에 자랄 핏줄 아이 · 글 자리표 · 이름 고르기 상태
  function lpYoung() { var l = DS.linHeirs ? lgTry(function () { return DS.linHeirs(s, chId); }) || [] : []; return l.filter(function (c) { return c.young && c.blood && (c.inY == null || c.inY <= DS.LAPSE.years); })[0] || null; }
  function lpV(x) { var o = { b: d.name, house: (DS.houseName && lgTry(function () { return DS.houseName(s); })) || DS.houseOf(LS().sur || '') || '가문', y1: ((agCal() || {}).yr || 0) + DS.LAPSE.years }; for (var k in x || {}) o[k] = x[k]; return o; }
  var LPH = { n: '' };
  function lpCleared() { var n = 0; for (var k in s.cleared || {}) if (s.cleared[k]) n++; return n; }      // 2.3.2: 대가 끊기면 사라질 깬 시나리오 수
  function lapsePass() {
    var LT = DS.LAPSE_TXT, yk = lpYoung(), v = lpV();
    if (!LPH.n) { var yp = yk && LS().P[yk.pid]; LPH.n = (yp && yp.n) || lgTry(function () { return DS.pickMercName(s, Math.random); }) || ''; }
    A2('mourn', 'lose');
    story(LT.fall.concat(LT.pass, lpCleared() ? [LT.forget] : [], yk ? LT.kid : LT.stranger).map(function (l) { return lgFill(l, v); }), function () { step = 'lname'; draw(); }, '스무 해');      // 2.3.2: 깃발이 걸은 길도 잊힌다
  }
  function lapseGo() {
    var inp = $('#lpName', o), nm = inp ? DS.rnClean(inp.value) : LPH.n;
    if (!nm || (DS.nameOK && !DS.nameOK(nm))) { A('cancel'); toast('이름은 한글 1~8자입니다'); return; }
    var kv = DS.knValid ? DS.knValid(nm) : { ok: true }; if (!kv.ok) { A('cancel'); toast(kv.why, 3200); return; }      // 2.25.0: 성 + 이름 규칙
    if (DS.CAST_NAME && Object.keys(DS.CAST_NAME).some(function (k) { return DS.CAST_NAME[k] === nm; })) { A('cancel'); toast('이야기 인물의 이름이다. 다른 이름을 고른다'); return; }
    var res = lgTry(function () { return DS.linLapse(s, chId, { name: nm }); });
    if (!res) { var still = DS.linVacant ? DS.linVacant(s).some(function (x) { return x.id === chId; }) : false; if (still && DS.linAutoHeir) lgTry(function () { return DS.linAutoHeir(s, chId); }); }      // 갇히지 않게: 어떤 까닭으로 못 하면 자동 후계
    lgCache = null; if (DS.rebuildParty) lgTry(function () { DS.rebuildParty(); }); U.persist(); o.close();
    if (!res) { if (cb) cb(); return; }
    var LT = DS.LAPSE_TXT, v = lpV({ a: res.name, house: res.old, 'new': res.house, y1: res.y1, n: res.gone }), lines = LT.rise.map(function (l) { return lgFill(l, v); });
    lines.push(lgFill(res.house === res.old ? LT.keep : LT.renew, v));
    if (res.lost) lines.push(LT.cost + ' ' + U.fmtN(res.lost) + '골드.');
    if (res.gone) lines.push(lgFill(LT.gone, v));
    if (res.tickets) lines.push(lgFill(LT.call, { t: res.tickets }));
    if (res.scn) lines.push(LT.again);      // 2.3.2: 이야기는 처음으로 (연출을 꺼도 글로 남는다)
    if (res.eg) lines.push(lgFill(LT.egEnd, { g: res.eg }));
    if (DS.markPois) lgTry(function () { DS.markPois(); });      // 입구 표시 · 다음 목표를 1번으로
    var rise = function () { A('level'); story(lines, function () { if (cb) cb(); }, '스무 해 뒤'); };
    if (res.scn && DS.cine) DS.cine({ k: 'lapse', n: res.scn, title: LT.backT || '이야기는 처음으로', sub: LT.back, note: lgFill(LT.lost, { c: res.scn }) + ' ' + (LT.backN || ''), gift: LT.backG || '' }, rise);      // 2.3.2: 깬 시나리오가 끝에서부터 하나씩 꺼지고 1번만 남는다
    else rise();
  }
  function draw() {
    var box = $('.lgrite', o), H = LGU().heir || {}, html = '', at = (d.died && d.died.at) || (ev.x && ev.x.at) || '';
    if (step === 'pick' && !cands().length) step = 'lapse';      // r35 · 2.2.0: 고를 이가 아무도 없으면 대가 끊긴다
    if (step === 'mourn') {
      html = '<p class="eyebrow">' + (nat ? esc(AGL().natTitle || '천수') : '추도') + '</p>' + (d.spr ? '<div class="lgdead gk">' + lgFr(d, 'l', true) + '</div>' : '') + '<h2>' + esc(d.name) + '</h2><p class="rn">' + esc([d.full && d.full.indexOf(d.name) < 0 ? d.full : '', d.role, d.gen ? d.gen + '대' : '', d.ag ? agWord(d.ag) : ''].filter(Boolean).join(', ')) + '</p>' +
        '<p class="ep">' + esc(lgFill(nat ? (LGL().deathNat && LGL().deathNat[0]) || '{a}{이가} 천수를 누리고 잠들었다.' : ev._ep || (ev._ep = lgPick(LGL().death) || '{a}, {at}에서 잠들다.'), { a: d.name, at: at || '싸움터', house: d.sur })) + '</p>' +      // 2.6.0: 비문은 그 죽음에 한 번만 고른다 (추도 ↔ 후계를 오가도 바뀌지 않게 — 대기열의 그 사건에 적어 둔다)
        (d.died && (d.died.why || at) ? '<p class="dim">' + esc([lgWhen(d.died), at, d.died.why].filter(Boolean).join(', ')) + '</p>' : '') + (DS.gbHtml ? DS.gbHtml(s, d.id) : '') + (ev._mh != null ? ev._mh : (ev._mh = lgMournHtml(d, griefs)));      // 2.6.0: 「장비 N점이 가방으로 돌아왔다」 · 남은 가족의 말도 한 번만
      html += '<button class="btn gold wide" data-lgstep="pick">후계를 정한다</button>';
    } else if (step === 'lapse') {      // r35 가문이 끊겼다: 스무 해가 흐르고 새 대장이 옛 깃발을 든다
      var LT = DS.LAPSE_TXT, lost = Math.floor((s.gold || 0) * DS.LAPSE.gold / 10) * 10, yk = lpYoung();
      html = '<p class="eyebrow">가문이 끊겼다</p><h2>이을 사람이 없다</h2><p class="rn">' + esc(d.name) + '의 자리, ' + esc(d.role) + '</p>' +
        '<p class="ep">' + LT.fall.map(function (l) { return esc(lgFill(l, lpV())); }).join('<br>') + '</p>' +
        (lpCleared() ? '<div class="lpscn"><p><b>깬 시나리오 ' + lpCleared() + '개</b>가 사라진다. 1번부터 다시</p>' + U.lpStrip(lpCleared()) + '</div>' : '') +      // 2.3.2
        '<ul class="lgafter"><li>스무 해가 흐른다. 모두 스무 살을 더 먹는다</li>' + (lpCleared() ? '<li class="lploss">깬 시나리오는 사라진다. 1번 시나리오부터 다시 걷는다</li>' + (DS.egActive && DS.egActive(s) ? '<li class="lploss">' + DS.egGen(s) + '대째의 장도 닫힌다. 32번을 다시 깨면 다음 장이 열린다</li>' : '') + '<li>다시 깨면 처음 깬 보상(골드, 장비, 모집권)을 또 받는다</li>' : '') + '<li>가문과 사람, 레벨, 장비, 가방, 깃대, 추모 기록은 남는다</li><li>금고의 절반을 잃는다' + (lost ? ' (' + U.fmtN(lost) + '골드)' : '') + '</li><li>빈 깃발은 다시 세워야 한다. 모집권 ' + DS.LAPSE.tickets + '장을 받는다</li>' +
        '<li>' + (yk ? esc(josa(yk.name, '이가')) + ' 자라 뒤를 잇는다' : '새 맹주가 옛 깃발을 든다. 이름과 가문 이름을 고른다') + '</li></ul>' +
        '<button class="btn gold wide" data-lgstep="lpass">스무 해를 보낸다</button><button class="btn wide" data-lgstep="mourn">← 추도로</button>';
    } else if (step === 'lname') {
      var oldN = lpV().house, oldS = DS.houseSur ? lgTry(function () { return DS.houseSur(s, s.chars[chId]); }) || '' : '';      // 2.15.1: 가문 이름은 고르지 않는다 (2.1.0 부터 대가 끊겨도 그대로였는데 고르는 칸만 남아 있었다). 새 맹주의 성도 이 이름을 따른다
      html = '<p class="eyebrow">새 맹주</p><h2>누가 깃발을 드나</h2>' +
        (lpYoung() ? '<p class="lpkid"><b>' + esc(LPH.n) + '</b>, 자란 아이가 제 이름으로 깃발을 든다</p>' : '<label class="fld lpfld"><span>새 맹주의 이름 (성과 이름, 2~4자)</span><input id="lpName" maxlength="8" value="' + esc(LPH.n) + '" autocomplete="off" enterkeyhint="done"></label><p class="hint">예: 김한울, 남궁서연, 이솔</p>') +
        '<p class="hint lpkeep">가문은 「' + esc(oldN) + '」 그대로다.' + (oldS ? ' 새 맹주의 성도 「' + esc(oldS) + '」.' : '') + '</p>' +
        '<p class="lgwarn">정하면 되돌릴 수 없다.</p><button class="btn gold wide" id="lpYes">깃발을 든다</button>';
    } else if (step === 'pick') {      // 2.2.0: 셋 가운데 고른다 — 자식 · 막사(같은 병과) · 다른 가문(맹주 자리가 그 가문으로)
      var list = cands(), g3 = { 1: [], 2: [], 3: [] };
      list.forEach(function (c, i) { c._k = cKey(c, i); (g3[c.opt] || g3[3]).push(c); });
      html = '<p class="eyebrow">후계</p><h2>맹주가 쓰러졌다. 누가 잇는가</h2><p class="rn">' + esc(d.name) + '의 자리, ' + esc(d.role) + '</p>';
      [[1, '자식'], [2, '막사'], [3, '다른 가문']].forEach(function (x) { var l = g3[x[0]]; if (l.length) html += '<h5 class="lghd">' + x[1] + ' <i>' + l.length + '</i></h5>' + l.map(heirRow).join(''); });
      html += '<button class="btn wide" data-lgstep="mourn">← 추도로</button>';
    } else if (step === 'confirm') {
      var c = pick, kk = lgHeirKind(c), adopt = kk === 'merc', kin = kk === 'kin', ch = s.chars[chId], mvf = c.move && (c.h || c.hf) ? s.chars[c.h || c.hf] : null, own0 = c.cast && DS.CAST_NAME[c.cast] ? DS.CAST_NAME[c.cast] : c.name || '', cst = !!c.cast;
      html = '<p class="eyebrow">' + (c.opt === 3 ? '다른 가문' : c.opt === 2 ? '막사' : adopt ? '입양' : kin ? '먼 친척' : '계승') + '</p>' + (c._spr ? '<div class="lgdead heir">' + c._spr + '</div>' : '') + '<h2>' + esc(c.name || (kin ? '먼 친척' : '')) + '</h2>' +
        '<p class="ep">' + esc(adopt ? (H.adoptAsk || '이 이름을 잇겠는가.') : lgFill(kin ? (H.kinAsk || '{house}의 먼 친척이 {a}의 자리를 잇는다.') : (H.childAsk || '{b:이가} {a}의 자리를 잇는다.'), { a: d.name, b: c.name, house: d.sur ? DS.houseOf(d.sur) : '가문' })) + '</p>' +
        '<ul class="lgafter"><li>' + esc(mvf ? '맹주 자리가 ' + DS.flagName(mvf.cls) + '으로 간다. 그 가문의 장비와 공훈은 그대로다' : (ch ? DS.flagName(ch.cls) : '맹주의 가문') + '을 그대로 잇는다. 공훈은 가문에 남는다. 선대의 장비는 가방으로 돌아왔다. 새 맹주는 장비 없이 시작한다') + '</li>' + (mvf ? '<li>' + esc((ch ? DS.flagName(ch.cls) : '옛 맹주의 가문') + '은 보통 가문이 된다. ' + oldFate()) + '</li>' + (oldFam() ? '<li>' + esc(oldFam()) + '</li>' : '') : '') +      // 2.1.0: 문패는 옮겨 가지 않는다
          (c.why && !cst ? '<li>' + esc(c.why) + '</li>' : '') +
          (adopt && !mvf ? '<li>' + esc((ch && DS.flagHouse ? DS.flagHouse(s, ch.cls) : DS.houseOf(d.sur) || '가문') + '의 깃발을 잇는다') + '</li>' : '') + '</ul>' +
          (false && mvf ? '<h5>호를 고릅니다</h5><div class="seg2 lgho" role="group">' + [['new', own0 + ' 1세'], ['cont', own0 + ' ' + ((d.gen || 1) + 1) + '세']].map(function (x) { return '<button data-lgho="' + x[0] + '"' + (HO.k === x[0] ? ' aria-pressed="true"' : '') + '><b>' + esc(x[1]) + '</b></button>'; }).join('') +
            '<button data-lgho="free"' + (HO.k === 'free' ? ' aria-pressed="true"' : '') + '><b>직접 입력</b></button></div>' + (HO.k === 'free' ? '<input id="lgHoIn" maxlength="10" placeholder="한글 1~6자 (+ N세)" value="' + esc(HO.t || '') + '">' : '') : '') +
        '<p class="lgwarn">' + esc(adopt ? (H.adoptWarn || '되돌릴 수 없다.') : (H.childWarn || '정하면 되돌릴 수 없다.')) + '</p>' +
        '<button class="btn ' + (adopt ? 'red' : 'gold') + ' wide" id="yesHeir" disabled>' + esc(adopt ? (H.adoptYes || '이 이름을 잇는다') : (H.childYes || '잇게 한다')) + '</button><button class="btn wide" data-lgstep="pick">다시 고른다</button>';
    }
    box.innerHTML = html; U.hydrate(box); box.scrollTop = 0;
    var yes = $('#yesHeir', box); if (yes) { lock = performance.now(); setTimeout(function () { if (yes.isConnected) yes.disabled = false; }, 900); }      // 연타가 확인으로 넘어가지 않게 잠깐 잠근다
  }
  // 2.2.0 후계 한 줄: 얼굴 · 이름 · 등급 · 병과 · 레벨 · 전투력 · 무슨 일이 일어나는지 한 문장
  function heirRow(c) {
    var m = c.mid ? mercById(c.mid) : null, ch = s.chars[chId], hf = c.opt === 3 && (c.hf || c.h) ? s.chars[c.hf || c.h] : null;
    if (!m || !ch) return '';
    c._spr = gfM(m, 2);
    var cls = hf ? hf.cls : ch.cls, pw = lgTry(function () { return hf ? flagPow(hf, m) : flagPow(ch, m); }) || 0;
    var say = c.opt === 1 ? '맹주가 된다. 선대와의 레벨 차이 일부를 받는다' : c.opt === 2 ? '막사에서 나와 맹주가 된다. 제 레벨 그대로' : '맹주 자리가 이 가문으로 간다. 옛 맹주 가문의 가족은 막사로 간다';      // 2.2.1
    var sub = [c.opt === 1 ? (c.sx === 'f' ? '딸' : '아들') : '', DS.CLASSES[cls] ? (hf ? DS.flagName(hf.cls) + ' 가주' : DS.CLASSES[cls].name) : '', lv(DS.pL(m))].filter(Boolean);
    return '<button class="lgcb lgh k-o' + c.opt + '" data-lgheir="' + esc(c._k) + '">' + c._spr + '<span><span class="lgnm"><b' + (m.g ? ' style="color:' + wcol(m.g, m) + '"' : '') + '>' + esc(c.name || '') + '</b>' + gbadge(m.g, m) + '</span><small>' + esc(sub.join(', ')) + '</small><small class="lgsay">' + esc(say) + '</small></span><em class="lgpw">' + pwNum(pw, 'sm') + '<small>전투력</small></em></button>';
  }
  // 옛 맹주 가문은 어떻게 되나 (다른 가문의 가주를 고를 때): 어른 핏줄 → 막사의 같은 병과 → 빈 가문
  function oldKid() { var ch = s.chars[chId]; return ch ? (s.mercs || []).filter(function (x) { return x.o === ch.id && !x.h && !x.sb && !x.cast && DS.kidOf && DS.kidOf(s, x); }).sort(function (a, b) { return DS.pL(b) - DS.pL(a) || (b.g || 0) - (a.g || 0) || a.id - b.id; })[0] || null : null; }
  // 2.2.1: 옛 맹주 가문의 남은 가족(새 가주 말고)은 그 가문의 병과로 막사에 간다 · 미성년 아이는 자라면 막사로 · 막사가 가득하면 남는 이는 떠난다
  function oldFam() {
    var ch = s.chars[chId]; if (!ch) return '';
    var k = oldKid(), n = (s.mercs || []).filter(function (x) { return x !== k && x.o === ch.id && !x.h && !x.sb && DS.lineOf && DS.lineOf(s, x); }).length, P = (LS() || {}).P || {}, y = 0;
    for (var id in P) { var q = P[id]; if (q && q.st === 'young' && q.hb && !q.ad && !q.hx) y++; }
    var room = Math.max(0, (DS.MERC_MAX || 50) - DS.barracks(s).length), out = [];
    if (n) out.push(DS.flagName(ch.cls) + '의 남은 가족 ' + n + '명은 그 가문의 병과로 막사에 간다' + (n > room ? '. 막사가 가득해 ' + (n - room) + '명은 떠난다' : ''));
    if (y) out.push('아이 ' + y + '명은 자라면 막사로 간다');
    return out.join('. ');
  }
  function oldFate() {
    var ch = s.chars[chId]; if (!ch) return '';
    var k = oldKid();
    if (k) return josa(k.ttl || k.n || '', '이가') + ' 그 가문의 가주가 된다';
    var b = DS.barracks(s).filter(function (x) { return DS.sbFits(ch, x); }).concat((s.mercs || []).filter(function (x) { return x.o === ch.id && !x.h && !x.sb && !x.cast && DS.lineOf && DS.lineOf(s, x); })).sort(function (a, b) { return (b.g || 0) - (a.g || 0) || DS.pL(b) - DS.pL(a) || a.id - b.id; })[0];
    if (b) return (b.sb ? '막사의 ' : '막사로 가는 ') + josa(b.n || '', '이가') + ' 그 가문의 가주가 된다';      // 2.2.1: 막사로 갈 가족(배우자 · 선대)도 그 가문을 잇는다
    return '빈 가문이 되어 레벨과 단을 잃는다';
  }
  function lgCandBtn(c) {
    var kk = lgHeirKind(c), m = c.mid ? mercById(c.mid) : null, all = lgAll(), p = c.pid && all[c.pid];
    c._spr = m ? gfM(m, 2) : p ? lgFr(p) : '';
    var sub = [kk === 'kid' || kk === 'adkid' ? (c.sx === 'f' ? '딸' : '아들') + (kk === 'adkid' ? '(입양)' : '') : lgSexTxt(c.sx), m ? DS.mercKind(m) : c.type && DS.MERCS[c.type] ? DS.MERCS[c.type].name : '', kk === 'merc' && c.h && G.save.chars[c.h] ? DS.flagName(G.save.chars[c.h].cls) + ' 가주' : kk === 'merc' && c.o && G.save.chars[c.o] ? DS.flagName(G.save.chars[c.o].cls) + ' 가솔' : '', m ? '공훈 ' + DS.VET[DS.vetRank(m.x || 0)].name : '', c.why || ''].filter(Boolean), hg = m && DS.GRADES[m.g] ? m.g : c.pot || 0;      // r45 ui: 등급은 이름표 하나 (잠재력 별은 등급과 같은 것이라 뺐다)      // 4.0: 후보 줄의 까닭 한 마디 · ⑭ 잠재력
    return '<button class="lgcb k-' + kk + '" data-lgheir="' + esc(c._k) + '">' + (c._spr || '<span class="lgnoq">' + (kk === 'kin' ? '친' : '?') + '</span>') + '<span><b' + (c.g ? ' style="color:' + gcol(c.g) + '"' : '') + '>' + esc(c.name || (kk === 'kin' ? '먼 친척' : '')) + '</b>' + (hg ? ' ' + gbadge(hg) : '') + '<small>' + pills(sub) + '</small></span><i>›</i></button>';
  }
  o.addEventListener('click', function (e) {
    if (e.target.closest('#lpYes')) { lapseGo(); return; }
    var hob = e.target.closest('[data-lgho]'); if (hob) { var hi = $('#lgHoIn', o), hn0 = $('#lgHnIn', o); if (hi) HO.t = hi.value; if (hn0) HO.hn = hn0.value; HO.k = hob.dataset.lgho; A('tap'); draw(); return; }
    if (e.target.closest('[data-lgmore]')) { more = true; A('tap'); draw(); return; }
    var st = e.target.closest('[data-lgstep]');
    if (st) { var to = st.dataset.lgstep; A('tap'); if (to === 'auto') { finish(null); return; } if (to === 'lpass') { lapsePass(); return; } step = to; draw(); return; }
    var hb = e.target.closest('[data-lgheir]');
    if (hb) { var l = cands(); l.forEach(function (c, i) { c._k = cKey(c, i); }); pick = l.filter(function (c) { return c._k === hb.dataset.lgheir; })[0]; if (pick) { lgCandBtn(pick); A('tap'); step = 'confirm'; draw(); } return; }
    if (e.target.closest('#yesHeir')) { if (performance.now() - lock < 900) return; var hin = $('#lgHoIn', o), hnn = $('#lgHnIn', o); if (hin) HO.t = hin.value; if (hnn) HO.hn = hnn.value; if (pick && pick.move && HO.hn != null && !(DS.linHouseOK && DS.linHouseOK(HO.hn))) { A('cancel'); toast('가문 이름은 한글 1~12자입니다'); return; } if (pick && pick.move && HO.k === 'free' && !(DS.linHoOK && DS.linHoOK(HO.t))) { A('cancel'); toast('호는 한글 1~6자, 끝에 「N세」를 붙일 수 있다'); return; } finish(pick); }
  });
  function finish(c) {
    var res = c ? lgTry(function () { return DS.linSucceed(s, chId, c, { ho: HO, house: HO.hn }); }) : (DS.linAutoHeir ? lgTry(function () { return DS.linAutoHeir(s, chId); }) : null);
    if (c && !res) {      // 이미 자리가 찼거나(안전망·다른 탭) 후보가 사라졌으면 갇히지 않게 닫고 넘어간다 (3.2.2)
      var still = DS.linVacant ? DS.linVacant(s).some(function (x) { return x.id === chId; }) : true;
      A('cancel'); if (still) { toast('정할 수 없다. 다른 후보를 고른다'); step = 'pick'; pick = null; draw(); return; }
      toast('이 자리는 이미 이어졌다'); lgCache = null; o.close(); if (cb) cb(); return;
    }
    lgCache = null; if (DS.rebuildParty) lgTry(function () { DS.rebuildParty(); }); U.persist(); o.close();
    var H = LGL(), kk = c ? lgHeirKind(c) : 'kin', ch = s.chars[s.hero] || s.chars[chId], heir = ch ? DS.charName(ch) : (c && c.name) || '';      // 4.0 ⑬: 가문이 옮겨 가면 대장의 깃발이 바뀐다
    // 글 자리표: {a} = 자리를 잇는 이, {b} = 떠난 이 (lore.js heir·adopt·kin). 관·무덤 글은 {a} = 떠난 이 — 3.2.1: 둘이 뒤바뀌어 「고인이 후계의 깃발을 이었다」로 나오던 것
    var hn = c && c.kind !== 'kin' && c.name ? c.name : ((ch && DS.fullName ? lgTry(function () { return DS.fullName(ch, s); }) : '') || heir);
    var v = { a: hn, b: d.name, heir: heir, house: d.sur ? DS.houseOf(d.sur) : '가문', at: (d.died && d.died.at) || '' }, vd = { a: d.name, house: v.house, at: v.at };
    var lines = [];
    var sbE = c && c.sb && res instanceof Array ? res.filter(function (e) { return e.t === 'heir' && e.sb && e.ev; })[0] : null;
    lines.push(sbE ? DS.linEvText(s, sbE.ev) : lgFill(lgPick(kk === 'merc' ? H.adopt : kk === 'kin' ? H.kin : H.heir) || '{a}, {b}의 뒤를 잇다.', v));      // 2.2.0: 막사의 같은 병과가 이었다
    if (heir && c && c.name && heir !== c.name) lines.push(lgFill(LGU().heirName || '이제 {b:은는} {heir:으로} 불린다.', { b: c.name, heir: heir }));
    lines.push(lgFill(lgPick(H.will) || '', v));
    A(kk === 'merc' ? 'holy' : 'level');
    story(lines.filter(Boolean), function () { if (cb) cb(); nfLater({ k: 'c', id: s.hero }, '새 맹주, 처음 이름 정하기 (무료)'); }, kk === 'merc' ? '입양' : kk === 'kin' ? '먼 친척' : '계승');      // r32: 새 대장의 이름을 값없이 (의식이 다 끝나고 창이 걷힌 뒤)
  }
  draw();
  return o;
}
// ── 지휘관이 아닌 이(용병·아이)가 잠들었을 때: 한 장에 모아 추도, 관이 있으면 하나씩 모실 수 있다
// r32: 다른 창이 모두 닫히고 싸움이 아닐 때 이름 짓기 창을 띄운다 (1초마다 살피고 20초가 지나면 그만 — 사람 창의 ★ 단추는 남는다)
function nfLater(ref, head, n) {
  n = n || 0; if (n > 20 || !DS.nfAsk) return;
  setTimeout(function () { if (document.querySelector('#app .ov') || busy() || G.riteBusy) { nfLater(ref, head, n + 1); return; } DS.nfAsk(ref, null, head); }, n ? 1000 : 500);
}
function lgMournOthers(evs, cb, griefs, seen) {
  var all = lgAll(), ds = evs.map(function (e) { return all[e.a]; }).filter(Boolean); if (!ds.length) { if (cb) cb(); return; }
  var fxs = ds.map(lgFallX), fxi = fxs.findIndex ? fxs.findIndex(Boolean) : -1;
  if (DS.cine && !seen && fxi >= 0 && !lgMournOthers.fx) { var dx = ds[fxi], fq = fxs[fxi]; lgMournOthers.fx = 1; DS.cine({ k: 'fallx', por: [lgBig(dx.spr)], pg: [dx.gf], pl: dx.lord ? 0 : -1, pw: [dx.gp], title: dx.name, sub: fq.sub, names: fq.names, note: fq.note, gift: fq.gift, hl: DS.hlCineTxt ? DS.hlCineTxt(G.save, dx.id) : '', gb: DS.gbCineTxt ? DS.gbCineTxt(G.save, [dx.id]) : '' }, function () { try { lgMournOthers(evs, cb, griefs, ds.length === 1); } finally { lgMournOthers.fx = 0; } }); return; }      // 2.2.9: 합일한 넋이 졌다 (먼저 무거운 연출)
  if (DS.cine && !seen) { DS.cine({ k: 'death', por: ds.slice(0, 3).map(function (d) { return d.spr || ''; }), pg: ds.slice(0, 3).map(function (d) { return d.gf; }), pl: ds.slice(0, 3).map(function (d) { return !!d.lord; }).indexOf(true), pw: ds.slice(0, 3).map(function (d) { return d.gp; }), title: ds.length > 1 ? ds.length + '명이 잠들었다' : ds[0].name, sub: ds.length > 1 ? ds.slice(0, 3).map(function (d) { return d.name; }).join(', ') + (ds.length > 3 ? ' 외' : '') : [ds[0].role, lgDiedTxt(ds[0])].filter(Boolean).join(', '), hl: DS.hlCineTxt ? ds.map(function (d) { return DS.hlCineTxt(G.save, d.id); }).filter(Boolean)[0] || '' : '', gb: DS.gbCineTxt ? DS.gbCineTxt(G.save, ds.map(function (d) { return d.id; })) : '' }, function () { lgMournOthers(evs, cb, griefs, true); }); return; }      // 2.2.4: 먼저 조용한 연출
  A2('mourn', 'lose');
  var o = overlay('<div class="result lgrite lgothers"></div>', 'modal center rite');
  function draw() {
    var natAll = ds.every(function (d) { return agNatural(d); });
    var html = '<p class="eyebrow">' + (natAll ? esc(AGL().natTitle || '천수') : '추도') + '</p><h2>' + (ds.length > 1 ? '잠든 이 ' + ds.length + '명' : esc(ds[0].name)) + '</h2>' + (natAll && ds.length === 1 ? '<p class="ep">' + esc(lgFill((LGL().deathNat && LGL().deathNat[0]) || '{a}{이가} 천수를 누리고 잠들었다.', { a: ds[0].name })) + '</p>' : '');
    ds.forEach(function (d) {
      html += '<div class="lgod">' + (d.spr ? '<div class="lgdead gk">' + lgFr(d) + '</div>' : '') + '<span><b>' + esc(d.name) + '</b><small>' + esc([d.full, d.role, d.ag ? agWord(d.ag) : '', lgDiedTxt(d)].filter(Boolean).join(', ')) + '</small></span>' +
        '</div>' +
        (DS.gbHtml ? DS.gbHtml(G.save, d.id) : '') + lgMournHtml(d, griefs);      // 2.6.0: 가주의 장비가 가방으로
    });
    html += '<button class="btn gold wide" data-close>' + esc(LGU().farewell || '보낸다') + '</button>';
    var box = $('.lgrite', o); box.innerHTML = html; U.hydrate(box);
  }
  o.onclose = function () { if (cb) cb(); };
  draw();
}
// ── 대기열: game.js 가 쌓은 G.lineageQ 를 DS.lineageFlush 가 넘긴다. 잠든 지휘관 → 다른 잠든 이 → 출생 순서로, 하나씩 닫힐 때마다 다음
DS.openLineageRite = function (queue, done) {
  var q = (queue || []).filter(Boolean), s = G.save, steps = [], rites = [], other = [], births = [], griefs = [], adults = [], elders = [], mnats = [], seenR = {};
  lgCache = null;
  q.forEach(function (e) {
    if (e.t === 'rite' && e.ch && s.chars[e.ch] && s.chars[e.ch].vac && !seenR[e.ch]) { seenR[e.ch] = 1; rites.push(e); }
    else if (e.t === 'death' && e.k !== 'c') other.push(e);
    else if (e.t === 'birth') births.push(e);
    else if (e.t === 'grief') griefs.push(e);
    else if (e.t === 'adult') adults.push(e);      // r6 나이: 성년
    else if (e.t === 'elder') elders.push(e);      // r6 나이: 노년
    else if (e.t === 'mnat') mnats.push(e);      // r6 나이: 가계도 밖 용병의 천수
  });
  (DS.linVacant ? lgTry(function () { return DS.linVacant(s); }) || [] : []).forEach(function (ch) { if (!seenR[ch.id] && ch.vac) { seenR[ch.id] = 1; rites.push({ t: 'rite', ch: ch.id, a: ch.vac.pid }); } });      // 대기열에 없던 빈자리도 (저장을 불러온 뒤 등)
  rites.forEach(function (e) { steps.push(function (next) { lgRite(e, next, griefs); }); });
  if (other.length) steps.push(function (next) { lgMournOthers(other, next, griefs); });
  if (births.length) steps.push(function (next) { lgBirthShow(births, next); });
  if (adults.length || elders.length || mnats.length) steps.push(function (next) { agComingShow(adults, elders, next, mnats); });
  (function run() { var f = steps.shift(); if (!f) { lgCache = null; if (done) done(); return; } f(run); })();
};
// r8 menus (newbie 하): 가주의 자리가 이어지면 선택도 가주에게. 의식(lgRite) 안은 건드리지 않고, 의식 사슬이 모두 닫힌 뒤에 한 번 — 부른 쪽(game.js)의 rebuildParty·enterZone 이 G.sel 을 그대로 잇는다
(function () {
  var open = DS.openLineageRite; if (!open) return;
  DS.openLineageRite = function (queue, done) {
    var s = G.save, h0 = s && s.chars[s.hero], gone = !!(h0 && (h0.vac || h0.down));
    return open(queue, function () {
      var h = s.chars[s.hero], id = 'c' + s.hero;
      if (gone && h && !h.vac && !h.down && s.party.indexOf(s.hero) >= 0 && G.sel !== id) {
        if (G.scn) G.sel = id;      // 시나리오 뒤: 곧 필드로 돌아가며 부대를 다시 놓는다
        else if (G.sim && !G.sim.combat && G.sim.byId[id] && DS.rebuildParty) { G.sel = id; DS.rebuildParty(); }
      }
      if (gone && h && !h.vac && !h.down && DS.cine) { DS.cine({ k: 'succ', por: [charSpr(h, 4)], pg: [DS.gradeOfCh(G.save, h)], pl: 0, fc: DS.FLAG[h.cls] || '', title: '새 맹주, ' + DS.charName(h), sub: DS.flagName(h.cls) + '이 맹주 자리를 넘겨받았다. 빚도 같이 왔다' }, function () { if (done) done(); }); return; }      // 2.2.4: 맹주를 잇는 순간
      if (done) done();
    });
  };
})();
function GN() { return (LORE().gen) || {}; }
// ── 들머리들
function lgPartyRow() {      // 부대 탭 맨 위
  var all = lgAll(), ids = Object.keys(all), live = ids.filter(function (k) { return all[k].alive; }).length, ev = lgEvents(), last = ev.length ? ev[ev.length - 1] : null;
  return '<div class="row lgentry"><div class="tx"><b>가계도 <i class="own">' + live + '명' + (ids.length > live ? ', 잠든 이 ' + (ids.length - live) : '') + '</i></b><small>' + esc(last ? last.text || '' : '혼인, 출생, 후계가 가계도에 남는다') + '</small></div><button class="btn small gold" data-lgmenu="1">보기</button></div>';
}
// 결과 창: 이번 판의 가문 소식 (G.lineageQ — 창이 닫힌 뒤 의식이 이어진다)
function lgResultRows() {
  var q = (G.lineageQ || []).filter(Boolean); if (!q.length || !lgOn()) return '';
  var all = lgAll(), html = '', dead = [], born = [];
  var griefs = q.filter(function (e) { return e.t === 'grief'; });
  q.forEach(function (e) { var p = all[e.a]; if (!p) return; if (e.t === 'death') dead.push(p); else if (e.t === 'birth') born.push(p); });
  if (!dead.length && !born.length) return '';
  html += '<h5>가문</h5><ul class="loot lgres">';
  dead.forEach(function (p) {
    var ms = lgMourners(p, griefs), m0 = ms[0], g = (LGU().griefLine || {})[m0 ? m0.rel : ''] || '';
    html += '<li class="lost"><b>' + esc(p.name) + '</b>, 잠들었다.' + (p.kind === 'ch' ? ' 창을 닫으면 후계를 정합니다.' : '') + (g ? '<br><small>' + esc(lgFill(g, { a: m0.p.name, b: p.name })) + '</small>' : '') + '</li>';
  });
  born.forEach(function (p) { html += '<li class="hl born"><b>' + esc(p.name) + '</b>, 태어났다.</li>'; });
  return html + '</ul>';
}

// ── 전장 머리 위 슬픔: 가족이 쓰러지면 곁의 가족이 한마디 (설계서의 grief 사건 {a 슬퍼하는 이, b 고인, rel})
//   game.js 를 고치지 않으려고 DS.linMercDied·DS.linSettle 이 돌려주는 사건을 받아 띄운다 (돌려주는 값은 그대로).
DS.lgGriefFloat = function (evs) {
  var sim = G.sim, v = G.view, s = G.save; if (!sim || !v || !v.float || !LS()) return;
  var P = LS().P, n = 0;
  (evs || []).forEach(function (e) {
    if (!e || e.t !== 'grief' || n >= 2) return;
    var q = P[e.a], d = P[e.b]; if (!q || !d) return;
    var u = sim.units.filter(function (x) { return !x.dead && x.side === 'ally' && ((q.c && x.role === 'cmd' && x.ch === q.c) || (q.m && x.mid === q.m)); })[0]; if (!u) return;
    var t = lgGriefSay(e.rel, d.sx); if (!t) return;
    v.float(u.x, u.y, t, '#cfc6e6', { dy: -22, life: 2.6, delay: 1.1 + n * 0.8 }); n++;
  });
};
(function () {
  ['linMercDied', 'linSettle'].forEach(function (k) {
    var f = DS[k]; if (typeof f !== 'function' || f.lgWrap) return;
    var w = function () { var r = f.apply(this, arguments); try { if (r instanceof Array) DS.lgGriefFloat(r); } catch (x) {} return r; };
    w.lgWrap = 1; DS[k] = w;
  });
})();

// ───────── r6 나이 (age_ui): 나이·노년 표식·세계 달력·자연사·성년·생일 알림 ─────────
// 규칙과 저장은 age 팀(teams6/age, 설계서 r6/age_spec.md)의 save.cal·DS.calNow·DS.ageLife·DS.ageOf·DS.ageMood 가 맡는다.
// 여기서는 읽어서 보여 주기만 한다. 함수가 없으면 나이 글자도 달력도 나오지 않는다 (3.0.0 그대로).
function AGL() { return LGU().age || {}; }      // DS.LORE.lineage.ui.age — 화면 전용 글
function agOn() { return !!(G.save && DS.ageLife && DS.calNow); }
// 한 사람(지휘관·용병·가계도 사람 P·관 기록)의 나이: { y, ls, left, stage: 'young'|'adult'|'elder', old, young, dead }
function agInfo(ent) {
  if (!ent || !agOn()) return null;
  if (ent.st && ent.st !== 'live' && ent.st !== 'young' && ent.age != null) return { y: ent.age, dead: true };      // 숨진 이: 그 나이로 멈춘다
  var r = lgTry(function () { return DS.ageLife(G.save, ent); });
  if (!r || r.age == null || isNaN(r.age)) return null;
  var st = r.stage || (DS.ageStage ? lgTry(function () { return DS.ageStage(G.save, ent); }) : '') || 'adult';
  return { y: Math.max(0, Math.floor(r.age)), ls: r.ls, left: r.left, stage: st, old: st === 'elder', young: st === 'young' };
}
// 짧은 표기: 「34세」(노년이면 은빛), 미성년은 「7살」, 숨진 이는 「향년 71」
function agWord(a) { return !a ? '' : a.dead ? '향년 ' + a.y : a.y + '살'; }
function agTag(ent) {      // r16 person: 「31살」 + 노년 · 어린 · 장수 꼬리표 (정해진 수명은 보이지 않는다)
  var a = agInfo(ent); if (!a) return '';
  var lg = !a.dead && DS.ageLong && lgTry(function () { return DS.ageLong(ent, G.save); });
  return ' <i class="agt' + (a.old ? ' old' : '') + (a.young ? ' yg' : '') + '"' + (a.old ? ' title="' + esc(AGL().elderTitle || '노년') + '"' : '') + '>' + agWord(a) + '</i>' +
    (a.old && !a.dead ? agOld(a) : '') + (a.young ? '<i class="agk yg">' + esc(pst('young', '어린')) + '</i>' : '') + (lg ? '<i class="agk lg">' + esc(pst('long', '장수')) + '</i>' : '');
}
function agTxt(ent) { var a = agInfo(ent); return a ? agWord(a) + (a.old ? ', ' + (AGL().elderWord || '노년') + (a.left != null && !a.dead ? ', 남은 해 ' + a.left + '년' : '') : '') : ''; }
// 2.10.1: 노년 꼬리표에 남은 해 (3년 이하면 붉게)
function agOld(a) { var hot = a.left != null && a.left <= 3; return '<i class="agk old' + (hot ? ' hot' : '') + '" title="' + esc(AGL().elderTitle || '노년') + '">' + (a.left != null && !a.dead ? '남은 해 ' + a.left + '년' : esc(AGL().elderWord || '노년')) + '</i>'; }
// 지휘관 창·용병 정보의 한 줄: 나이 · 단계 (남은 해는 숫자로 보이지 않는다 — 사람마다 다르고, 노년이 신호다)
function agRow(ent) {
  var a = agInfo(ent); if (!a) return '';
  var M = DS.ageMood ? lgTry(function () { return DS.ageMood(G.save, ent); }) : null, W = AGL();
  return '<div class="row agrow' + (a.old ? ' old' : '') + '"><div class="tx"><b>나이 <span class="num">' + a.y + '</span>' + (a.old ? ' <i class="agt old">' + esc(W.elderWord || '노년') + '</i>' : '') + '</b>' +
    (a.old ? '<small class="fx2"><i class="fxt dn">공격, 마공 ×' + (DS.AGE && DS.AGE.elderMul || 1) + '</i>' + (M && M.name ? '<i class="tg">' + esc(M.name) + '</i>' : '') + '<i class="tg">후계 준비</i></small>' : a.young ? '<small class="fx2"><i class="tg">15살에 가문원으로</i></small>' : '') + '</div></div>';
}
// 세계 달력 한 줄 (부대 탭 맨 위·가문 창): 「3년 가을」
var AG_SEASON = ['봄', '여름', '가을', '겨울'];
function agCal() { if (!agOn()) return null; var c = lgTry(function () { return DS.calNow(G.save); }); return c && c.yr != null ? c : null; }
function agCalText(c) { c = c || agCal(); if (!c) return ''; return (AGL().calName || '가문력') + ' ' + (c.text || c.yr + '년 ' + (c.sname || AG_SEASON[c.season] || '')); }
function agCalRow() {
  var c = agCal(); if (!c) return '';
  var s = G.save, party = s.party.map(function (id) { return s.chars[id]; }).filter(Boolean), old = DS.charList(s).filter(function (ch) { var a = agInfo(ch); return a && a.old; });
  return '<div class="agcal s' + (c.season | 0) + '"><i class="sea" aria-hidden="true"></i><span><b>' + esc(agCalText(c)) + '</b><small>' + esc(old.length ? (AGL().elderCount || '노년에 든 이') + ' ' + old.map(function (ch) { return DS.charName(ch); }).join(', ') : (AGL().calHint || '모두 함께 한 해씩 나이를 먹는다.')) + '</small></span></div>';
}
// 지휘관 칩(전장 위쪽 초상): game.js 를 고치지 않고, 칩이 다시 그려질 때마다 나이 글자를 붙인다
function agChips() {
  var box = $('#chips'); if (!box || !agOn()) return;
  U.$$('.chip[data-u]', box).forEach(function (el) {
    var id = +String(el.dataset.u).slice(1), ch = G.save.chars[id], bm = ch && id !== G.save.hero && DS.bearer ? lgTry(function () { return DS.bearer(G.save, ch); }) : null, a = ch ? agInfo(bm || ch) : null, t = $('.agc', el);
    if (!a) { if (t) t.remove(); return; }      // 4.0.6: 모든 칩에 가주의 나이 (사용자 「다른 친구들도 나이는 적어줘」)
    if (!t) { t = document.createElement('i'); t.className = 'agc'; el.appendChild(t); }
    var w = a.y + '살'; if (t.textContent !== w) t.textContent = w;
    t.classList.toggle('old', !!a.old);
  });
}
// 생일·새해: 실시간으로 나이가 오르면 짧게 (저장 칸 없음 — 처음 본 나이를 기억해 두고 견준다)
var agSeen = null, agYear = null;
function agTick() {
  if (!agOn() || !G.save || !G.save.chars) return;
  var s = G.save, c = agCal(), now = {}, ups = [], W = AGL();
  DS.charList(s).forEach(function (ch) { var a = agInfo(ch); if (a) now[ch.id] = a.y; });
  if (!agSeen || agSeen.save !== s) { agSeen = { save: s, ages: now }; agYear = c ? c.yr : null; return; }
  if ($('.ov') || (G.sim && G.sim.combat)) return;      // 창이 열려 있거나 싸우는 중이면 다음에 알린다 (기억은 그대로)
  for (var id in now) if (agSeen.ages[id] != null && now[id] > agSeen.ages[id] && s.party.indexOf(+id) >= 0) ups.push(DS.charName(s.chars[id]) + ' ' + now[id] + '세');
  var newYear = c && agYear != null && c.yr > agYear;
  var inTown = !!(G.zone && G.zone.town && !G.scn);      // r8 hud: 새해 띠는 마을에 들어섰을 때 한 번(들판·자동 사냥 중에는 미룬다), 생일 토스트는 뺐다(쓰러진 주인공에게도 뜨던 것)
  agSeen.ages = now; if (c && inTown) agYear = c.yr;
  if (newYear && inTown && U.banner) U.banner(agCalText(c), lgPick(W.newYear) || '한 해가 지났다', 2600);
}
// 2.15.0: 훈수 창(#msn.pop, mission.js)이 맵 맨 위의 보스를 덮으면 보스 발밑으로 내린다 (CSS 변수 --msn-dy). 창이 뜬 직후와 1초 뒤, 두 번만 잰다
var msnDg = 0;
function msnDodge() {
  var e = document.getElementById('msn'), host = document.getElementById('s-game'); if (!e || !host) return;
  if (e.hidden || !e.classList.contains('lux')) { if (msnDg) { msnDg = 0; host.style.removeProperty('--msn-dy'); } return; }
  msnDg++; if (msnDg !== 1 && msnDg !== 4) return;
  var V = G.view, sim = G.sim, cv = document.getElementById('cv'); if (!V || !sim || !cv || !V.screenOf) return;
  var cur = parseFloat(host.style.getPropertyValue('--msn-dy')) || 0, r = e.getBoundingClientRect(), c = cv.getBoundingClientRect(), top0 = r.top - cur, dy = 0, i, u, v, s, k = V.k || 2;
  for (i = 0; i < sim.units.length; i++) {
    u = sim.units[i]; if (u.role !== 'boss' || u.dead || u.side !== 'enemy') continue;
    v = V.vu && V.vu[u.id]; if (!v) continue;
    s = V.screenOf(v.x, v.y);
    var bx = c.left + s.x, hw = (u.big ? 14 : 9) * k, bt = c.top + s.y - (u.big ? 22 : 15) * k, bb = c.top + s.y + 9 * k;
    if (bx + hw < r.left || bx - hw > r.right || bb < top0 || bt > top0 + r.height) continue;
    dy = Math.max(dy, bb + 6 - top0);
  }
  if (dy > c.height * 0.3) dy = 0;      // 너무 멀리 내려야 하면 그대로 둔다
  if (Math.abs(dy - cur) > 1) { if (dy) host.style.setProperty('--msn-dy', Math.round(dy) + 'px'); else host.style.removeProperty('--msn-dy'); }
}
if (typeof document !== 'undefined') setInterval(function () { try { msnDodge(); } catch (x) {} }, 300);
// r35 위 띠의 달력: 지역 이름 옆에 「23년 가을」과 계절 그림 (「가문력」은 소리 읽기·풀이 글에). 계절·해가 바뀌면 그 자리에서 짧게 알린다
//   알림은 60초에 한 번까지, 창이 열려 있으면 미룬다. 움직임 줄이기면 움직이지 않고 나타났다 사라진다. 마을의 새해 띠(agTick)와 겹치면 띠에 맡긴다
var hcSeen = null, hcLast = 0, hcWait = null;
function hudCal() {
  var el = document.getElementById('zCal'); if (!el) return;
  var c = G.save && G.zone ? agCal() : null;
  if (!c) { if (!el.hidden) el.hidden = true; return; }
  var key = c.yr + ':' + c.season, nm = AGL().calName || '가문력';
  if (el.hidden) el.hidden = false;
  if (el.dataset.k !== key) {
    el.dataset.k = key; el.className = 'zcal s' + (c.season | 0);
    $('.zct', el).innerHTML = '<span class="zcy">' + esc(nm) + ' </span><span class="zyr">' + c.yr + '년 </span>' + esc(c.sname || AG_SEASON[c.season] || '');      // 2.15.0: 해(.zyr)만 따로 접을 수 있게
    el.setAttribute('aria-label', nm + ' ' + c.yr + '년 ' + (c.sname || '')); el.title = nm + ' ' + c.yr + '년 ' + (c.sname || '');
  }
  var nmEl = document.getElementById('zName'), zl = el.parentNode;      // 지역 이름이 잘리면 글은 접고 계절 그림만 (이름이 먼저다)
  if (nmEl && zl && zl.clientWidth) {      // 2.15.0: 좁으면 먼저 해를 접고(「봄」만), 그래도 모자라면 글을 다 접는다 (전에는 바로 점만 남았다)
    var yrEl = $('.zyr', el);
    if (!el.classList.contains('tight')) { el._w = el.offsetWidth; el._wy = yrEl ? yrEl.offsetWidth : 0; }
    var room = zl.clientWidth + 0.5 - nmEl.scrollWidth - 6, tight = (el._w || 0) > room, tight2 = tight && (el._w || 0) - (el._wy || 0) > room;
    if (tight !== el.classList.contains('tight')) el.classList.toggle('tight', tight);
    if (tight2 !== el.classList.contains('tight2')) el.classList.toggle('tight2', tight2);
  }
  if (!hcSeen || hcSeen.save !== G.save) { hcSeen = { save: G.save, yr: c.yr, se: c.season }; hcWait = null; return; }
  if (hcSeen.yr !== c.yr || hcSeen.se !== c.season) {
    var jump = (c.yr - hcSeen.yr) * 4 + (c.season - hcSeen.se), ny = c.yr > hcSeen.yr;
    hcSeen.yr = c.yr; hcSeen.se = c.season;
    if (jump <= 0 || jump > 4) { hcWait = null; return; }      // 달력이 뒤로 갔거나(저장을 바꿔 끼움) 한꺼번에 흘렀다(스무 해 — 이야기가 이미 말했다): 알리지 않는다
    hcWait = { yr: c.yr, ny: ny || !!(hcWait && hcWait.ny), sname: c.sname || AG_SEASON[c.season] || '', season: c.season };
  }
  if (!hcWait) return;
  var now = Date.now(), inTown = !!(G.zone && G.zone.town && !G.scn);
  if ($('.ov') || now - hcLast < 60000) return;
  var w = hcWait; hcWait = null;
  if (w.ny && inTown) return;      // 마을의 새해는 agTick 의 띠가 알린다
  hcLast = now; hudCalToast(w.ny ? '새해, ' + nm + ' ' + w.yr + '년' : josaW(w.sname) + ' 왔다', w.season);
}
function josaW(w) { return josa(w, '이가'); }
function hudCalToast(t, season) {
  var el = document.getElementById('zCal'), top = document.getElementById('top'); if (!el || !top) return;
  var old = document.getElementById('calToast'); if (old) old.remove();
  var b = document.createElement('div'); b.id = 'calToast'; b.className = 'caltoast s' + (season | 0) + (DS.calmFx && DS.calmFx() ? ' calm' : ''); b.setAttribute('role', 'status');
  b.innerHTML = '<i class="sea" aria-hidden="true"></i><span>' + esc(t) + '</span>';
  top.appendChild(b); el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip');
  setTimeout(function () { if (b.parentNode) b.remove(); el.classList.remove('flip'); }, 3200);
}
DS.hudCal = hudCal; DS.hudCalToast = hudCalToast;
setInterval(function () { try { hudCal(); } catch (x) {} }, 1000);
(function () {
  if (typeof MutationObserver === 'function') {
    var on = function () { var box = document.getElementById('chips'); if (!box) return false; new MutationObserver(function () { try { agChips(); } catch (x) {} }).observe(box, { childList: true }); return true; };
    if (!on()) document.addEventListener('DOMContentLoaded', on);
  }
  setInterval(function () { try { agChips(); agTick(); wedTipTick(); } catch (x) {} }, 5000);      // r16 person: 혼인 안내 띠
})();
// ── 자연사·성년·노년 연출 (DS.openLineageRite 가 대기열에서 부른다)
// game.js 의 lineageFlush 가 나이 소식(adult·elder·mnat·adultWait)을 따로 넘긴다 — 후계 의식 등 다른 창이 모두 닫힌 뒤 한 장으로 띄운다
var agNewsQ = [], agNewsT = 0;
DS.openAgeNews = function (list) {
  agNewsQ = agNewsQ.concat((list || []).filter(Boolean));
  if (agNewsT) return;
  agNewsT = setInterval(function () {
    if (!agNewsQ.length) { clearInterval(agNewsT); agNewsT = 0; return; }
    if ($('.ov') || (G.sim && G.sim.combat)) return;
    var q = agNewsQ; agNewsQ = []; clearInterval(agNewsT); agNewsT = 0; lgCache = null;
    agComingShow(q.filter(function (e) { return e.t === 'adult'; }), q.filter(function (e) { return e.t === 'elder'; }), null, q.filter(function (e) { return e.t === 'mnat' || e.t === 'adultWait'; }));
  }, 500);
};
function agNatural(d, ev) { var r = LS() && LS().P[d.id]; return !!((ev && ev.nat) || (d.died && /천수/.test(d.died.why || '')) || (r && r.d && /천수/.test(r.d.why || ''))); }
function agNaturalStory(d, cb) {      // 「○○이 천수를 누리고 잠들었다」 — 후계 의식 앞에, 조용히
  var a = agInfo(LS().P[d.id] || {}) || {}, L = LORE().lineage || {}, W = AGL();
  var NL = L.deathNat || [], lines = [lgFill(lgPick(NL.slice(1)) || NL[0] || '{a}{이가} 천수를 누리고 잠들었다.', { a: d.name, at: (d.died && d.died.at) || '' })];
  if (a.y) lines.push(lgFill(W.natAge || '향년 {n}. 오래 걸었다.', { n: a.y }));
  A2('mourn', 'lose');
  story(lines, cb, W.natTitle || '천수');
}
// 2.10.1: 가계도에 없는 사람(가계도를 쓰기 전의 가주 등)도 알림 창에 — 사람 기록에서 얼굴과 이름을 만든다
function agEldP(e) { var s = G.save, ch = e.ch && s.chars[e.ch], m = !ch && e.mid ? mercById(e.mid) : null; if (ch && !ch.vac && !ch.down) return { name: DS.charName(ch), spr: charSpr(ch, 3), gf: DS.gradeOfCh(s, ch), gp: 'c' + ch.id, lord: ch.id === s.hero, alive: true, ch: ch }; if (m) return { name: DS.mercCall(m) || m.n || '', spr: mercSpr(m, 3), gf: m.g, gp: 'm' + m.id, alive: true, m: m }; return null; }
// 2.10.1: 남은 해에 따른 한 줄 (10 · 5 · 3 · 1)
function agEldSub(n) { return n <= 1 ? '올해를 넘기기 어렵다. 지금 정하지 않으면 늦는다' : n <= 3 ? '남은 날을 세기 시작했다. 인수인계는 살아 있을 때 한다' : n <= 5 ? '기력이 눈에 띄게 줄었다. 넘겨줄 것을 챙겨 둔다' : '머리에 서리가 내렸다. 후계를 정해 둘 때다'; }
function agComingShow(adults, elders, cb, mnats) {
  mnats = mnats || [];
  var all = lgAll(), W = AGL(), L = LORE().lineage || {};
  var ad = adults.map(function (e) { return all[e.a]; }).filter(Boolean), elv = [], el;
  elders.forEach(function (e) { var p = all[e.a] || agEldP(e); if (p && p.alive && !elv.some(function (x) { return x.p === p; })) elv.push({ p: p, left: e.left != null ? Math.max(1, Math.round(e.left)) : null, again: !!e.again }); });      // 2.10.1: 남은 해와 몇 번째 알림인가
  elv.sort(function (a, b) { return (a.left || 99) - (b.left || 99); }); el = elv.map(function (x) { return x.p; });      // 같은 때에 숨진 이는 노년 줄에서 뺀다
  if (!ad.length && !el.length && !mnats.length) { if (cb) cb(); return; }      // (mnats 에는 adultWait 도 섞여 온다)
  if (ad.length && DS.cine && !agComingShow.seen) { DS.cine({ k: 'adult', por: ad.slice(0, 3).map(function (p) { return p.spr || ''; }), pg: ad.slice(0, 3).map(function (p) { return p.gf; }), title: ad.length > 1 ? '아이 ' + ad.length + '명이 성년이 되었다' : josa(ad[0].name, '이가') + ' 성년이 되었다', sub: '이제 한 사람 몫을 한다. 밥은 두 사람 몫을 먹는다' }, function () { agComingShow.seen = 1; try { agComingShow(adults, elders, cb, mnats); } finally { agComingShow.seen = 0; } }); return; }      // 2.2.4: 먼저 연출
  if (elv.length && DS.cine && !agComingShow.seenE) { var u = elv[0], lf = u.left || DS.AGE.elder; DS.cine({ k: 'elder', por: [u.p.spr || ''], pg: [u.p.gf], n: lf, title: u.p.name + '의 남은 해 ' + lf + '년', sub: agEldSub(lf) + (elv.length > 1 ? ' (그 밖에 ' + (elv.length - 1) + '명)' : '') }, function () { agComingShow.seen = 1; agComingShow.seenE = 1; try { agComingShow(adults, elders, cb, mnats); } finally { agComingShow.seen = 0; agComingShow.seenE = 0; } }); return; }      // 2.10.1: 노년 · 남은 해 5 · 3 · 1 은 연출로 먼저
  A2('birth', 'level');
  var html = '<div class="result lgev agev"><p class="eyebrow">' + esc(W.timeTitle || '세월') + '</p>' + (!ad.length && !el.length ? '<h2>' + esc(W.mnatTitle || '오래 함께한 이들이 잠들었다') + '</h2>' : '');
  if (ad.length) {
    html += '<h2>' + esc(ad.length > 1 ? '아이 ' + ad.length + '명이 성년이 되었다' : josa(ad[0].name, '이가') + ' 성년이 되었다') + '</h2><p>' + esc(lgFill(lgPick((L.adult || []).slice(1)) || '', { a: ad[0].name })) + '</p>';
    ad.forEach(function (k) { html += '<div class="lgod">' + lgFr(k) + '<span><b>' + esc(k.name) + (k.full && k.full !== k.name ? ' <i class="own">' + esc(k.full) + '</i>' : '') + '</b><small>' + esc([lgSexTxt(k.sx), k.role, agTxt(k.ref ? k.m || k : LS().P[k.id])].filter(Boolean).join(', ')) + '</small></span></div>'; });
    var nSb = adults.filter(function (e) { return e.sb; }).length, nKn = adults.length - nSb, sbNote = W.adultSbNote || '옛 맹주 가문의 아이는 그 가문의 병과로 막사에서 기다린다.';      // 2.2.1
    html += '<p class="dim">' + esc(nSb && !nKn ? sbNote : nSb ? (W.adultNote || '가문원이 되어 맹주를 따라 싸운다.') + ' ' + sbNote : (W.adultNote || '가문원이 되어 맹주를 따라 싸운다.')) + '</p>';
  }
  if (el.length) {
    html += (ad.length ? '<hr class="lgsep">' : '') + (!ad.length ? '<h2>' + esc(elv.length > 1 ? '남은 해가 얼마 남지 않은 이 ' + elv.length + '명' : el[0].name + '의 남은 해 ' + (elv[0].left || DS.AGE.elder) + '년') + '</h2>' : '') + '<h5>' + esc(elv.every(function (x) { return x.again; }) ? '남은 해가 줄었다' : (W.elderHead || '머리에 서리가 내린 이')) + '</h5>';
    elv.forEach(function (x) { var p = x.p, hot = x.left != null && x.left <= 3; html += '<div class="lgod">' + lgFr(p) + '<span><b>' + esc(p.name) + ' <i class="agt old">' + esc(agWord(agInfo(p.ch || p.m || LS().P[p.id]))) + '</i>' + (x.left != null ? '<i class="agleft' + (hot ? ' hot' : '') + '">남은 해 ' + x.left + '년</i>' : '') + '</b><small>' + esc(x.again ? agEldSub(x.left || 1) : lgFill(lgPick((L.elder || []).slice(1)) || L.elder && L.elder[0] || '', { a: p.name })) + '</small></span></div>'; });
    html += '<p class="dim">' + esc(W.elderNote || '노년에는 공격, 마공이 조금 줄어든다. 후계자를 정해 둔다.') + '</p>';
  }
  var waits = mnats.filter(function (e) { return e.t === 'adultWait'; }); mnats = mnats.filter(function (e) { return e.t !== 'adultWait'; });
  if (waits.length) html += '<p class="lgwarn">' + esc(waits.map(function (e) { return e.text || ''; }).join(', ')) + '</p>';      // 성년이 되었지만 막사가 가득
  if (mnats.length) {      // 가계도에 오르지 않은 용병의 천수 (age.js 사건 mnat)
    html += (ad.length || el.length ? '<hr class="lgsep">' : '') + '<h5>' + esc(W.mnatHead || '천수를 누리고 떠난 이') + '</h5><ul class="agnat">' + mnats.map(function (e) { return '<li><b>' + esc(e.name || '') + '</b><small>' + esc([e.kind, e.age != null ? '향년 ' + e.age : ''].filter(Boolean).join(', ')) + '</small></li>'; }).join('') + '</ul>' +
      '<p class="dim">' + esc(W.mnatNote || '이름은 추모 목록에 남았다.') + '</p>';
  }
  var o = overlay(html + '<button class="btn gold wide" data-close>확인</button></div>', 'modal center');
  o.onclose = function () { if (cb) cb(); };
}

// ───────── 타이틀 ─────────
function drawTitleArt(cv) {
  var g = cv.getContext('2d'), W = cv.width, H = cv.height, t = 0;
  var who = ['inf_2', 'cav_3', 'fly_3', 'mar_2', 'pike_3', 'arc_2', 'cle_2', 'mon_3', 'mag_2', 'sha_2'];
  var cols = ['#5b8fd6', '#cdd5e3', '#62b0ee', '#2f86a6', '#3f8fa8', '#5fae5a', '#f4efe2', '#3fa88a', '#8d6be0', '#6a4f9e'];
  function draw() {
    if (!cv.isConnected) return;
    t += 1 / 30;
    g.fillStyle = '#1c1736'; g.fillRect(0, 0, W, H);
    for (var i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.25 + 0.3 * Math.sin(t * 2 + i)) + ')'; g.fillRect((i * 53) % W, (i * 29) % 34, 1, 1); }
    g.fillStyle = '#3a2f5a'; for (var x = 0; x < W; x += 2) { var hh = 8 + Math.sin(x * 0.11) * 4 + Math.sin(x * 0.037) * 6; g.fillRect(x, 44 - hh, 2, hh + 30); }
    g.fillStyle = '#2f6b3a'; g.fillRect(0, 62, W, H - 62); g.fillStyle = '#4c9a52'; g.fillRect(0, 62, W, 2);
    g.imageSmoothingEnabled = false;
    who.forEach(function (name, n) {
      var px = 6 + n * 17 + (n % 2) * 1, py = 46 + (n % 2) * 6 + Math.round(Math.sin(t * 3 + n) * 0.6);
      g.fillStyle = '#1b1626'; g.fillRect(px + 13, py - 12, 1, 14);
      g.fillStyle = cols[n]; var wv = Math.round(Math.sin(t * 5 + n) * 1); g.fillRect(px + 14, py - 12, 6 + wv, 4); g.fillRect(px + 14, py - 8, 4 + wv, 1);
      g.drawImage(DS.spriteCanvas(name, null, {}), px, py);
    });
    requestAnimationFrame(draw);
  }
  draw();
}
// 저장 칸에 글이 있는데 읽지 못했다 (save.js 가 _broken 으로 따로 떠 둔다) — 아무 말 없이 「새로 시작」만 보이던 것 (QA)
function brokenSave() { try { var K = (DS.Save && DS.Save.KEY) || 'tenbanners_v1'; return !!(localStorage.getItem(K) && localStorage.getItem(K + '_broken')); } catch (e) { return false; } }
function storeOk() { try { localStorage.setItem('tb_probe', '1'); localStorage.removeItem('tb_probe'); return true; } catch (e) { return false; } }
function renderTitle() {
  var stOk = storeOk();
  var s = U.load(), el = $('#s-title'), r = DS.Save.legacy(), meta = DS.Save.meta();
  if (!s && !r && !meta.seenVer) meta = DS.Save.setMeta({ seenVer: DS.VERSION });     // 처음 온 분께는 NEW 표시를 띄우지 않는다
  var fresh = meta.seenVer !== DS.VERSION, nv = !s && DS.Save.newerLocal ? DS.Save.newerLocal() : 0;      // 더 새 판의 저장: 읽지 않고, 덮어쓸 「새로 시작」도 내지 않는다
  // 제목 「전민 戰民」, 부제 「열 개의 깃발」. 맺음(30번)을 본 저장이면 한자가 「傳民」(전할 전)으로 바뀐다 — 싸우던 백성이 다음 대에 전하는 백성이 된다.
  var passed = DS.passedEver ? DS.passedEver(s) : !!(s && s.cleared && s.cleared[DS.SCENARIOS.length]);      // 2.3.2: 대가 끊겨 처음부터 다시 걸어도 한 번 본 맺음은 남는다
  var w3 = !!s && !meta.w3 && (!!meta.w3p || !meta.seenVer || vnum3(meta.seenVer) < 3001000);
  if (w3 && !meta.w3p) meta = DS.Save.setMeta({ w3p: 1 });      // 첫 화면에서 공지를 먼저 읽어도(seenVer 가 올라가도) 맞이는 남는다      // 3.1.0: 3판을 처음 맞는 기기 (하던 판이 있을 때만) → 이어하기를 누르면 「3판 맞이」 한 번
  var w4 = !!s && !meta.w4 && (!!meta.w4p || !meta.seenVer || vnum3(meta.seenVer) < 4000000);      // 4.0.0: 4판을 처음 맞는 기기 → 「4판 맞이」 한 번 (welcome4.js). 3판 맞이가 남아 있어도 이것 하나만
  if (w4 && !meta.w4p) meta = DS.Save.setMeta({ w4p: 1 });
  var arch = !s && DS.Save.archNote && DS.Save.archNote();      // r42: 처음 한 번 「새 시대가 열렸다」 (옛 저장은 보관만 한다)
  el.innerHTML = '<div class="title-top pad">' +
    '<h1 class="logo lg5" aria-label="따끄쎄이버"><span class="lg-ko" data-t="따끄쎄이버">따끄쎄이버</span></h1>' +      // 2.22.0: 제목 「따끄쎄이버」 (사용자 결정)
    '<p class="logo-sub">열 가문의 시대</p>' + (passed ? '<p class="logo-gloss">싸우던 사람들이 이제 전하는 사람이 되었다</p>' : '<p class="logo-gloss">삶은 후계로 계승된다</p>') + '</div>' +
    '<div class="title-art"><canvas class="px" width="180" height="80"></canvas></div>' +
    '<div class="title-bottom pad">' +
    (nv ? '<p class="welcome warnbox"><b>' + esc(DS.NEWER_MSG) + '.</b> 이 기기의 저장은 더 최신 버전(' + nv + ')이라 읽지 않고 그대로 둡니다.</p><button class="btn gold wide" id="btnReload">새로 고침</button>' : '') +
    (!s && !nv && brokenSave() ? '<p class="welcome warnbox"><b>저장을 읽지 못했습니다.</b> 깨진 저장은 지우지 않고 따로 두었습니다. 새로 시작하면 새로 저장합니다.</p>' : '') +
    (r && !s ? '<p class="welcome"><b>회귀자로 맞이합니다.</b> 예전 기록에 따라 특전을 드립니다. 진행은 처음부터입니다.</p>' : '') +
    (s ? '<button class="btn gold wide tcont" id="btnCont">' + tcFace(s) + '<span class="tc-t"><b>이어하기</b><small>' + esc(tcName(s)) + ', ' + DS.ZONES[s.zone].name + '</small></span>' + tcMeta(s, w4 ? 4 : w3 ? 3 : 0) + '</button>' : '') +      // 3.1.0: 이어하기 카드 (맹주 얼굴 · 단과 레벨)
    (!nv && arch ? '<p class="welcome arch"><b>새 판이 열렸다. 이전 기록은 보관되었다.</b> ' + esc(DS.VERSION) + ' 은 처음부터 시작합니다. 세대를 넘을 때의 규칙이 바뀌어 모두 새로 출발합니다. 옛 저장은 지우지 않고 이 기기에 그대로 두지만, 이어 하지는 않습니다.</p>' : '') +
    (nv ? '' : '<button class="btn wide' + (s || oldEra() ? '' : ' gold') + '" id="btnNew">' + (r && !s ? '회귀자로 새로 시작' : oldEra() ? '새 맹주로 시작' : '새로 시작') + '</button>') +
    (DS.phoneControls ? DS.phoneControls() : '') +
    '<div class="tver"><button id="btnNotes" class="lnk">공지사항<i class="dot"' + (fresh ? '' : ' hidden') + '></i></button><span class="num">v' + DS.VERSION + '</span><em class="t3">4판</em></div>' +
    (stOk ? '<p class="title-note">저장은 이 브라우저에 남습니다.</p>' : '<p class="title-note warn">이 창에서는 저장할 수 없습니다. 창을 닫으면 진행이 사라집니다.</p>') + '</div>';      // 4.2.0: 저장이 막힌 창(사생활 보호 창 등)에서는 그렇다고 말한다
  if (s && DS.lgTitleRow) { try { DS.lgTitleRow(el, s); } catch (x) {} }      // r33 legacy: 가문 이름과 등급
  if (DS.titleArt) { try { DS.titleArt($('canvas', el)); } catch (x) { drawTitleArt($('canvas', el)); } } else drawTitleArt($('canvas', el)); if (DS.Audio && DS.Audio.bgm) DS.Audio.bgm('title');
  if (DS.sunRaid && DS.sunRaid.title) DS.sunRaid.title(el);
  if (s) { U.hydrate($('#btnCont')); $('#btnCont').addEventListener('click', function () {
    if (G.titleStale) { G.titleStale = false; renderTitle(); toast('다른 창에서 저장이 바뀌어 다시 읽었습니다', 3200); return; }      // 4.2.0 (guard.js): 이 화면이 그려진 뒤 다른 창이 저장을 바꿨다. 옛 저장으로 이어 하지 않는다
    DS.Audio.unlock(); A('ok'); DS.Audio.set({ sfx: s.opt.sfx, bgm: s.opt.bgm });
    function go(notes) { if (G.titleStale) { G.titleStale = false; var s2 = U.load(); if (s2) s = s2; } G.save = s; DS.startGame(); DS.showNews(); setTimeout(askGrand, 2500); if (notes) setTimeout(function () { if (!$('.ov')) DS.openNotes(); }, 500); }
    if (w4 && DS.welcome4) { w4 = false; w3 = false; DS.welcome4(s, go); } else if (w3 && DS.welcome3) { w3 = false; DS.welcome3(s, go); } else go();
  }); }
  var be = $('#btnEra'); if (be) be.addEventListener('click', function () { DS.Audio.unlock(); A('tap'); DS.openNewEra(DS.Save.oldRaw(), !!s); });
  if (!nv) $('#btnNew').addEventListener('click', function () {
    if (G.titleStale) { G.titleStale = false; renderTitle(); toast('다른 창에서 저장이 바뀌어 다시 읽었습니다', 3200); return; }      // 4.3.0: 다른 창이 그 사이에 게임을 시작했다. 옛 화면 그대로 새로 시작해 그 저장을 덮지 않는다
    DS.Audio.unlock(); A('tap'); newGame(!!s, r); });
  else { $('#btnReload').addEventListener('click', function () { try { location.reload(); } catch (e) {} }); setTimeout(function () { toast(DS.NEWER_MSG, 4200); }, 300); }
  $('#btnNotes').addEventListener('click', function () { DS.Audio.unlock(); A('tap'); DS.openNotes(); });
  if (arch) DS.Save.archSeen();
  var tin = titleIntro(el);      // 3.1.0: 첫 화면 연출 (한 번 · 움직임 줄이기면 없다) → 걸리는 시간(ms)
  if (fresh && !w3 && !w4 && (s || r || arch)) setTimeout(function () { if (!$('.ov') && !$('#s-title').hidden) DS.openNotes(); }, 500 + tin);   // 판이 바뀐 뒤 처음이면 공지를 먼저 보여 준다 (3판 맞이가 기다리면 그쪽에서 안내한다)
}
DS.titleRedraw = function () { var t = $('#s-title'); if (t && !t.hidden) renderTitle(); };
// ───────── 3.1.0 첫 화면 연출 · 이어하기 카드 · 3판 맞이 ─────────
function vnum3(t) { var m = /^(\d+)\.(\d+)\.(\d+)/.exec(String(t || '')); return m ? (+m[1]) * 1e6 + (+m[2]) * 1e3 + (+m[3]) : 0; }
function tcHero(s) { var hh = s && s.chars && s.chars[s.hero]; return hh && !hh.vac && DS.CLASSES[hh.cls] ? hh : null; }
function tcName(s) { var hh = tcHero(s), h0 = s && s.chars && s.chars[s.hero], n = ''; try { n = hh ? DS.charName(hh, s) : (h0 && typeof h0.name === 'string' && h0.name) || ''; } catch (x) { n = ''; } return n || s.name || ''; }      // 4.3.2: 지금 맹주의 이름 (예전: 대를 이은 뒤에도 첫 맹주의 이름)
function tcFace(s) {
  var hh = tcHero(s), g0 = G.save, f = ''; if (!hh) return '';
  try { G.save = s; f = charSpr(hh, 3); } catch (x) { f = ''; } G.save = g0;      // 초상은 그 저장의 장비 · 나이로 그린다 (잠깐 빌려 쓰고 되돌린다)
  return f ? '<span class="tc-face" aria-hidden="true">' + f + '</span>' : '';
}
function tcMeta(s, w3) {
  var hh = tcHero(s), L = hh ? (DS.pL ? DS.pL(hh) : Math.max(1, Math.round(+hh.L || 1))) : 0;
  return '<span class="tc-m">' + (w3 ? '<em class="tc-new">' + (w3 === 4 ? 4 : 3) + '판 맞이</em>' : '') + (hh ? '<i class="num">' + DS.tierOfL(L) + '단 Lv ' + (DS.lvOfL ? DS.lvOfL(L) : L) + '</i>' : '') + tcBrag(s) + '</span>';
}
// 4.3.1: 이어하기 카드에 모은 별과 지금 연승 (첫 화면에서 자랑거리가 보인다). 별이 없으면 안 보인다
function tcBrag(s) {
  try {
    var st = DS.starsTotal ? DS.starsTotal(s) : 0, ws = DS.winsOf ? DS.winsOf(s) : 0; if (!(st > 0)) return '';
    return '<i class="num tc-st">별 ' + st + (ws >= 2 ? ', 연승 ' + ws : '') + '</i>';
  } catch (x) { return ''; }
}
// 제목 다섯 글자가 하나씩 내려앉고 → 빛이 한 번 훑고 → 부제 · 깃발 · 단추가 차례로 올라온다. 한 번만, 아무 데나 누르면 바로 끝난다.
//   글자 낱개는 제목을 다섯 벌 겹쳐 한 글자씩만 보이게 오려 낸 것이다 (꾸밈 규칙을 그대로 물려받는다) — 끝나면 지운다
var titleIntroSeen = false;
function titleIntro(el) {
  var lg = $('.logo .lg-ko', el); if (!lg) return 0;
  var calm = U.calm && U.calm(), h1 = lg.parentNode, n = 5, i, c, done = false, T = 2300;
  var sh = lg.cloneNode(true); sh.className += ' lgs'; sh.setAttribute('aria-hidden', 'true'); if (!calm) h1.appendChild(sh);      // 제목 위를 가끔 훑는 빛 (첫 화면에 머무는 동안 내내)
  if (titleIntroSeen || calm) return 0;
  titleIntroSeen = true;
  var box = document.createElement('span'); box.className = 'lg-drop'; box.setAttribute('aria-hidden', 'true');
  for (i = 0; i < n; i++) {
    c = lg.cloneNode(true); c.className += ' lgc'; c.style.setProperty('--i', i);
    c.style.clipPath = 'inset(-45% ' + (i === n - 1 ? -25 : (n - 1 - i) * 20) + '% -45% ' + (i === 0 ? -25 : i * 20) + '%)';
    c.style.transformOrigin = (i * 20 + 10) + '% 60%'; box.appendChild(c);
  }
  h1.appendChild(box); el.classList.add('tin');
  function finish() { if (done) return; done = true; clearTimeout(tm); el.classList.remove('tin'); el.classList.add('tin-end'); if (box.parentNode) box.parentNode.removeChild(box); el.removeEventListener('pointerdown', skip, true); setTimeout(function () { el.classList.remove('tin-end'); }, 600); }
  function skip() { finish(); }
  var tm = setTimeout(finish, T);
  el.addEventListener('pointerdown', skip, true);
  return T;
}
DS.titleIntroReset = function () { titleIntroSeen = false; };      // 시험용
DS.titleShow = function () { renderTitle(); U.show('s-title'); };      // 시험용: 첫 화면을 다시 그린다
// 3판 맞이: 3판을 처음 맞는 기기에서 이어하기를 누르면 한 번. 큰 「3」 → 열 깃발 → 바뀐 것 셋 → 선물 → 「깃발을 든다」. 누르면 남은 대목이 바로 나온다.
DS.welcome3 = function (s, done) {
  DS.Save.setMeta({ w3: 1, seenVer: DS.VERSION });
  var calm = U.calm && U.calm(), ks = startClasses().slice(0, 10), gift = (DS.GIFT_MAIL || []).filter(function (g) { return g.id === 'v3open'; })[0];
  var got = gift && s && Array.isArray(s.pmail) && s.pmail.some(function (m) { return m && m.id === 'v3open'; });
  var o = overlay('<div class="result w3' + (calm ? ' w3-all' : '') + '"><i class="w3-rays" aria-hidden="true"></i>' +
    '<p class="eyebrow w3-eye">따끄쎄이버</p>' +
    '<div class="w3-num" aria-hidden="true"><b>3</b><span>판</span></div>' +
    '<h2 class="w3-h">세 번째 판이 열렸다</h2>' +
    '<p class="w3-sub">' + esc(s && s.name || '') + ' 맹주님, 하던 판은 그대로 이어집니다.</p>' +
    '<div class="w3-flags" aria-hidden="true">' + ks.map(function (k, i) { return '<i class="w3f" style="--c:' + (DS.FLAG[k] || '#c9a96a') + ';--i:' + i + '">' + (DS.houseCrest ? DS.houseCrest(k, 26) : '') + '</i>'; }).join('') + '</div>' +
    '<ul class="w3-new"><li><b>마을</b><span>아래 줄에서 가게로 바로 갑니다</span></li><li><b>전투</b><span>남은 적 수와 위험을 바로 봅니다</span></li><li><b>첫 화면</b><span>열 가문의 깃발이 맞이합니다</span></li></ul>' +
    (got ? '<p class="w3-gift">' + (DS.iconHtml ? DS.iconHtml('misc', 'ticket', { size: 28 }) : '') + '<span><b>맞이 선물이 우편으로 왔습니다</b><small>영웅 모집권 ' + (gift.tk || 0) + '장, 전설 영웅 모집권 ' + (gift.ltk || 0) + '장</small></span></p>' : '') +
    '<div class="w3-btns"><button class="btn gold wide" data-w3go="1">깃발을 든다</button><button class="lnk" data-w3go="2">바뀐 것 모두 보기</button></div></div>', 'modal center w3ov');
  o.classList.add('nodismiss'); U.hydrate(o);
  var box = $('.w3', o), notes = false, t0 = performance.now(), tm = [];
  if (!calm) { A('swell'); tm.push(setTimeout(function () { if (o.isConnected) A('level'); }, 420)); tm.push(setTimeout(function () { if (o.isConnected && !box.classList.contains('w3-all')) A('coin'); }, 3300)); tm.push(setTimeout(function () { box.classList.add('w3-all'); }, 4600)); }
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-w3go]');
    if (!box.classList.contains('w3-all')) { if (performance.now() - t0 > 350) box.classList.add('w3-all'); return; }      // 연출 중에 누르면 남은 것이 바로 나온다 (단추는 그다음에)
    if (!b) return; notes = b.dataset.w3go === '2'; A('ok'); o.close();
  });
  o.onclose = function () { tm.forEach(clearTimeout); if (done) done(notes); };
  return o;
};
// ㉑ 새 시대를 연다: 옛 저장(읽기 전용)의 사람 목록에서 한 사람 → 새 판의 대장(1세, 레벨 1). 옛 지휘관이면 그 병과, 용병이면 병과를 고른다
function oldEra() { return false; }      // r42 (2.0.0): 옛 저장에서 사람을 데려오는 길은 닫았다 — 보관만 한다 (DS.Save.archNote)
// r12 screen: 옛 사람 목록(초상 · 이름 · 옛 자리 · 등급 눈금)을 갈래별로 → 한 사람을 고르면 아래 줄에 「이 사람으로 시작」 또는 병과 둘 → 시작. 맨 아래 「처음 사람으로」
//   QA 17 · t9 가 쓰는 선택자: #btnEra · [data-era] · [data-ec] (고르면 [data-ec] 가 늘 나온다)
DS.openNewEraOld = function (raw, hasSave) { return newEra0(raw, hasSave); };      // 옛 길 (2.0.0 에서는 부르지 않는다 — 시험용)
DS.openNewEra = function () {      // r42 (2.0.0): 옛 판 저장(1.x)은 이어 하지도, 사람을 데려오지도 않는다 — 안내만
  overlay('<div class="result"><h2>새 판이 열렸다</h2><p>이전 기록은 보관되었다. ' + esc(DS.VERSION) + ' 은 판의 뼈대가 달라 옛 저장을 이어 하거나 사람을 데려올 수 없습니다. 옛 저장은 지우지 않고 그대로 둡니다. 새로 시작해 주세요.</p><button class="btn gold wide" data-close>확인</button></div>', 'modal center');
};
var newEra0 = function (raw, hasSave) {
  var L = DS.oldPeople(raw), ver = '', pick = -1; try { ver = JSON.parse(raw).ver || ''; } catch (e) {}
  var SRC = { hero: '옛 맹주', cmd: '가주였던 이', merc: '사람', young: '아이' };
  function face(p) {
    try {
      if (p.cls && DS.CLASSES[p.cls]) return sprTag(DS.lookName(p.cls, DS.CLASSES[p.cls].start || 1), '', 2);
      if (p.type && DS.MERCS[p.type]) return mercSpr({ type: p.type, g: p.g || 1, v: p.v || 0 }, 2);
    } catch (x) {}
    return '<span class="q">？</span>';
  }
  function body() {
    var h = '<p class="hint">고른 사람이 첫 맹주가 됩니다. 이름, 외모, 특성은 그대로 가져오고 레벨과 장비는 처음부터 시작합니다.</p>' + (hasSave ? '<p class="lock">4.0 진행이 있습니다. 새로 시작하면 덮어씁니다.</p>' : ''), last = '';
    L.forEach(function (p, i) {
      if (p.src !== last) { last = p.src; h += '<h4>' + SRC[p.src] + '</h4>'; }
      h += '<button class="row merc erow' + (i === pick ? ' on' : '') + '" data-era="' + i + '">' + face(p) + '<span class="mn"><b>' + esc(p.name) + '</b>' + (p.g ? ' ' + gpips(p.g) : '') + '<small>' + esc(String(p.note || '').replace(/\s*—\s*/g, ', ')) + (p.t && DS.TRAITS[p.t] ? ', ' + DS.TRAITS[p.t].name : '') + '</small></span></button>';
    });
    h += '<div class="dangerz one"><button class="btn wide" data-era-new="1">새 맹주로 시작</button></div>';
    return h;
  }
  function foot() {
    var p = L[pick], cls = p ? DS.oldCls(p) : null;
    if (!p) return '<button class="btn" data-close>닫기</button>';
    if (cls) return '<button class="btn" data-close>닫기</button><button class="btn gold" data-ec="' + cls + '">' + esc(josa(p.name, '으로')) + ' 시작</button>';
    return '<button class="btn" data-close>닫기</button><span class="ecs ten">' + startClasses().map(function (k) { return '<button class="btn gold" data-ec="' + k + '">' + DS.CLASSES[k].name + '</button>'; }).join('') + '</span>';      // r44: 열 병과 가운데 아무것이나
  }
  var o = overlay('<header class="sh"><h3>새 시대를 연다</h3><small class="dim">옛 진행' + (ver ? ' v' + esc(ver) : '') + ', 보관</small></header><div class="sb"></div><div class="sfoot"></div>');
  function draw() { var sb = $('.sb', o), t = sb.scrollTop; sb.innerHTML = body(); U.hydrate(sb); sb.scrollTop = t; var f = $('.sfoot', o); f.className = 'sfoot' + (pick >= 0 ? ' two' : ''); f.innerHTML = foot(); }
  draw();
  o.addEventListener('click', function (e) {
    var c = e.target.closest('[data-ec]'); if (c && pick >= 0) { A('ok'); var p0 = L[pick]; o.close(); eraStart(p0, c.dataset.ec, ver); return; }
    if (e.target.closest('[data-era-new]')) { A('tap'); o.close(); newGame(hasSave, null); return; }
    var b = e.target.closest('[data-era]'); if (!b) return;
    pick = +b.dataset.era; A('tap'); draw();
  });
  return o;
};
function eraStart(p, cls, ver) {
  G.save = DS.newFromOld(p, cls, ver);
  DS.taleSeen(G.save);
  DS.Save.setMeta({ seenVer: DS.VERSION, eraFrom: { n: p.name, ver: ver } });
  U.persist(); DS.startGame();
  var pro = (LORE().prologue && LORE().prologue.length) ? LORE().prologue : ['대전 전민동. 점심상 한가운데로 사람이 하나 떨어졌다.'];
  if (DS.stagePrologue) DS.stagePrologue(['옛 시대에서 온 이름, ' + p.name + '.'].concat(pro), null, '따끄쎄이버 새 시대');
  else story(['옛 시대에서 온 이름, ' + p.name + '.'].concat(pro), null, '따끄쎄이버 새 시대');
}
// 1.0.9: 맹주 가문 이름이 여덟 이름 밖(옛 판의 홈즈·캐퓰렛 등)이면 반드시 고르게 한다 — 닫을 수 없고, 고를 때까지 접속마다 다시 묻는다 (사용자 「지금 이대로는 없어 반드시 바꿔야해」)
function askGrand(tries) {
  var s = G.save; tries = tries || 0;
  if (!s || !s.lin || !s.opt || !DS.GRAND_HOUSES || !DS.allySet || document.querySelector('.result.ghask')) return;
  var cur = typeof s.ally === 'string' ? s.ally : '';      // 2.1.0: 연맹 이름이 없는 저장만 묻는다 (새 판은 시작할 때 고른다)
  if (cur || s.opt.ghAsked) { s.opt.ghAsked = 1; return; }
  if (G.scn || (G.sim && G.sim.combat) || G.ending || document.querySelector('.ov')) { if (tries < 40) setTimeout(function () { askGrand(tries + 1); }, 3000); return; }
  var pick = 0;
  var o = overlay('<div class="result ghask"><p class="eyebrow">연맹</p><h2>연맹의 이름을 정하세요</h2>' +
    '<p class="dim">가문들이 모인 연맹의 이름입니다. 직접 적거나 아래에서 고릅니다. 전당에서는 「○○ 가문」으로 보입니다.</p>' +
    '<label class="fld"><span>이름 (한글이나 영어 1~8자)</span><input id="ghAskIn" maxlength="10" autocomplete="off" value="' + esc(DS.GRAND_HOUSES[pick][0]) + '"></label>' +
    '<div class="gh-pick">' + DS.GRAND_HOUSES.map(function (g, i) { return '<button class="gh' + (i === pick ? ' on' : '') + '" data-gh="' + i + '"><b>' + esc(g[0]) + '</b><small>' + esc(g[1]) + '</small></button>'; }).join('') + '</div>' +
    '<button class="btn gold wide" data-ghok="1">이 이름으로 정한다</button></div>', 'modal center');
  o.classList.add('nodismiss'); o.onclose = function () { if (G.save && !G.save.ally && !G.save.opt.ghAsked) setTimeout(askGrand, 600); };
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gh]');
    if (b) { pick = +b.dataset.gh; A('tap'); o.querySelectorAll('.gh').forEach(function (x) { x.classList.toggle('on', x === b); }); var gi = $('#ghAskIn', o); if (gi) { gi.value = DS.GRAND_HOUSES[pick][0]; gi.classList.remove('bad'); } return; }
    if (e.target.closest('[data-ghok]')) {
      var gin = $('#ghAskIn', o), nm = gin ? String(gin.value || '').trim() : DS.GRAND_HOUSES[pick][0];
      if (!(DS.allyOK && DS.allyOK(nm))) { A('cancel'); toast('이름은 한글이나 영어 1~8자로 붙여 써요. 숫자, 기호, 쓸 수 없는 말은 안 돼요.', 3600); if (gin) gin.classList.add('bad'); return; }
      try { DS.allySet(s, nm); } catch (x) {}
      s.opt.ghAsked = 1; lgCache = null; U.persist(); A('ok'); o.close();
      toast(nm + ' 연맹이 되었다', 3200); return;
    }
  });
}
DS.askGrand = askGrand;
// r44: 첫 가문은 열 병과 가운데 아무것이나 (사용자 「보병 말고 다른 원하는 병과를 선택할 수 있게」). 카드 열 장(세로 2×5, 가로 5×2) + 고른 병과의 자세한 칸.
//   그 병과를 데려오던 시나리오에서는 어느 시나리오도 주지 않던 집(보병 킹기태)이 대신 온다 — DS.joinOf / DS.startSwap. 열 집은 늘 한 번씩 모인다
var START_LINE = { inf: '방패 전열. 적을 끌어 지킨다', cav: '꿰뚫고 달려 나가는 돌격대', fly: '치고 빠진다. 화살에 약하다', mar: '작살로 끌고 물보라로 민다',
  pike: '두 칸 창으로 묶고 되찌른다', arc: '표식을 남기고 물러서며 쏜다', cle: '맨손 무투가. 기공으로 곁을 돌본다', mon: '보호막과 신속으로 지킨다', mag: '불, 얼음, 번개를 맞물린다', sha: '저주와 역병, 생기를 나눈다' };      // 2.2.6: 병과마다 새 기술의 결
DS.START_LINE = START_LINE;
// 첫 출전의 목소리. 아래 설명에 조작법과 상성을 남긴다.
var FIRST_WORD = {
  inf: '내가 버틸게. 뒤는 부탁해.', cav: '잠깐, 저기 길이 하나 보여.', fly: '길이 왜 필요해?',
  mar: '어이, 거기. 수영 좀 하나?', pike: '한 걸음만 더 와 봐.', arc: '내 화살이 꽂힌 녀석부터!',
  cle: '다친 사람은 내 옆에서 싸워.', mon: '오늘은 다 같이 돌아가요.', mag: '비 온다고? 잘됐네.',
  sha: '저쪽은 아직 숨이 많군.'
};
var START_HARD = { fly: '어려움' };      // r44: 봇 8판에서 대장이 가장 자주 쓰러진 병과 (화살에 약하고 보병이 11번에야 온다) — 카드에 꼬리표
function startClasses() { return Object.keys(DS.CLASSES).filter(function (k) { return !DS.CLASSES[k].master; }); }
function startCard(k, on) {
  var c = DS.CLASSES[k];
  return '<button class="pcard ncard' + (on ? ' on' : '') + '" data-c="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(c.name + (START_HARD[k] ? ', ' + START_HARD[k] : '') + ', ' + START_LINE[k]) + '" style="--fc:' + DS.FLAG[k] + '">' +
    '<span class="ncs">' + sprTag(DS.lookName ? DS.lookName(k, c.start || 1) : k + '_1', '', 2) + '</span><span class="nct"><b>' + esc(c.name) + '</b></span></button>';
}
function startDetail(k) {
  var c = DS.CLASSES[k], trait = ((DS.TRAITS || {})[DS.heroTrait ? DS.heroTrait(k) : ''] || {}).name;
  return '<div class="ndh"><span class="camp-sky" aria-hidden="true">' + sprTag(DS.lookName ? DS.lookName(k, c.start || 1) : k + '_1', '', 4) + '</span>' +
    '<span><b>' + DS.houseCrest(k, 22) + esc(c.name) + (START_HARD[k] ? '<i class="nhard">' + START_HARD[k] + '</i>' : '') + '</b>' +
    '<small>“' + esc(FIRST_WORD[k]) + '”</small></span></div>' +
    '<p class="ndb">' + esc(String(c.blurb).replace(/\s*가장 마지막에 합류한다\.?/, '')) + '</p>' +
    '<p class="ndskill">' + (c.start || 1) + '단 ' + esc(c.tiers[0]) + (trait ? ' · 특성 ' + esc(trait) : '') + '</p>' +
    '<p class="ndj ndlord">' + (DS.wiStartPool ? '<b>' + esc(c.name) + '</b>의 위인 <b>' + DS.wiStartPool(k).length + '명</b> 가운데 한 사람이 맹주가 돼요.' + (DS.START_REDRAW ? ' 마음에 안 들면 ' + DS.START_REDRAW + '번까지 다시 뽑을 수 있어요.' : '') : '') + '</p>' +      // 5.37.0: 맹주의 이름은 쓰지 않는다 (뽑힌 위인이 맹주다)
    '<p class="ndj">2번 이야기를 깨면 모집권을 받아요. <b>영웅관</b>에서 동료를 불러 보세요.</p>';
}
DS.startDetail = startDetail;
// 서막 (prologue.js): 새 판은 언제나 서막부터다 (주인 결정). 병과를 고르기 전에 옛이야기를 먼저 본다. 무슨 일이 있어도 창은 뜬다
//   서막의 길: 하던 판이 있으면 「새로 시작할까?」를 맨 앞에서 묻는다 → 이름 한 칸 → 서막 → 이 창 → 영웅 뽑기. 앞에서 물었으니 「출발」에서는 다시 묻지 않는다. 하던 판은 「출발」을 누를 때까지 지워지지 않는다
//   거기 적은 이름이 서막에서 문을 닫은 맹주의 이름이 되고, 이 창의 연맹 이름 칸에 그대로 들어오고, 새 저장의 founder 에 남는다
//   서막을 틀지 않는 길(사건 연출 끔 · 시험의 DS.prologueOff · 자동으로 도는 창)은 예전 그대로다: 창이 먼저 뜨고 「출발」에서 묻는다
var ALLY_NAMES = DS.ALLY_NAMES = ['새벽별', '달마루', '푸른들', '별바다', '높은하늘', '솔바람'];
var ALLY_MSG = DS.ALLY_MSG = '연맹 이름은 한글이나 영어 1~8자로 붙여 써요. 숫자, 기호, 쓸 수 없는 말은 안 돼요.';
// 하던 판을 지우고 새로 시작할지 묻는다 (4.3.1의 그 물음 · 서막의 길에서는 맨 앞에서, 아니면 「출발」에서)
function askNew(yes) {
  if (document.querySelector('.ngask')) return;      // 이미 묻고 있다 (엔터를 두 번 눌러도 창은 하나)
  A('tap');
  var q = overlay('<div class="result ngask"><h2>새로 시작할까?</h2><p>지금 하던 판이 지워진다. 되돌릴 수 없다.</p><button class="btn red wide" id="ngYes">지우고 새로 시작</button><button class="btn wide" data-close>그만두기</button></div>', 'modal center');
  var yb = $('#ngYes', q); if (yb) yb.addEventListener('click', function () { q.close(); yes(); });
  try { var nb0 = $('[data-close]', q); if (nb0) nb0.focus(); } catch (x) {}
}
// 첫걸음 안내 (firstrun.js): 처음 온 사람에게는 전체화면과 홈 화면 아이콘을 한 번 권한다. 서막을 큰 화면으로 볼 수 있게 이름 칸보다 앞이다
//   안내가 뜨지 않거나 안에서 오류가 나면 예전 그대로 바로 넘어간다. 어떤 일이 있어도 새 판은 한 번만 열린다
function newGame(hasSave, r) {
  var went = false, next = function () { if (went) return; went = true; newGameGo(hasSave, r); };
  var first = function () {
    try { if (DS.firstRun && DS.firstRun(hasSave, r, next)) return; } catch (x) { if (DS.DEBUG) try { console.warn('firstrun', x); } catch (y) {} }
    next();
  };
  // 5.68.0 (주인 결정): 웹판에서는 구글로 로그인해야 새로 시작할 수 있다 (online_fb.js). 하던 판을 이어 하는 데에는 로그인이 필요 없다
  try { if (DS.loginGate && DS.loginGate(hasSave, first)) return; } catch (x) { if (DS.DEBUG) try { console.warn('logingate', x); } catch (y) {} }
  first();
}
function newGameGo(hasSave, r) {
  var opened = false, form = function (name, asked) { if (opened) return; opened = true; newForm(hasSave, r, typeof name === 'string' && DS.allyOK && DS.allyOK(name) ? name : '', asked); };
  var play = false;
  try { play = !!(DS.prologue && DS.prologueWanted && DS.prologueWanted()); } catch (x) { if (DS.DEBUG) throw x; }
  if (!play) { form('', false); return; }
  var go = function () { try { DS.prologue(function (name) { form(name, true); }, { ask: true }); } catch (x) { if (DS.DEBUG) throw x; form('', true); } };
  if (hasSave) askNew(go); else go();      // 그만두면 아무 일도 없다 (첫 화면 그대로)
}
function newForm(hasSave, r, founder, asked) {
  var pick = 'inf', perk = r ? DS.returneePerk(r) : null;
  // 연맹 이름은 병과와 무관하다. 기존 판에서 직접 지은 이름은 건드리지 않는다.
  var names = ALLY_NAMES;
  var gh0 = founder || names[Math.floor(Math.random() * names.length)];
  var ghName = function () { var el = o && $('#ghName', o), v = el ? String(el.value || '').trim() : gh0; return DS.allyOK && DS.allyOK(v) ? v : ''; };
  var o = overlay('<header class="sh"><h3>새로 시작</h3></header><div class="sb ngsb"><div class="ngl">' +
    '<label class="fld"><span>연맹 이름 <small>한글·영어 1~8자</small></span><input id="ghName" maxlength="10" value="' + esc(gh0) + '" autocomplete="off"></label><p class="hint ngnm">가계도에서 변경 가능</p>' +
    (perk ? '<div class="perkbox"><b>' + esc(perk.rank) + ' 특전</b><ul>' + perk.lines.slice(1).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' : '') +
    (hasSave ? '<p class="lock">하던 판이 있습니다. 새로 시작하면 그 판은 지워집니다.</p>' : '') + '</div><div class="ngr">' +
    '<p class="hint"><b>시작 병과</b> <span>하나를 선택하세요</span></p><div class="pick ten">' +
    startClasses().map(function (k) { return startCard(k, k === pick); }).join('') +
    '</div><div class="ndet" aria-live="polite">' + startDetail(pick) + '</div></div></div><div class="sfoot two"><button class="btn" data-close>닫기</button><button class="btn gold" id="goNew">' + esc(DS.CLASSES[pick].name) + ' · 출발</button></div>', 'ngov');
  function det() {
    var d = $('.ndet', o);
    if (d) { d.innerHTML = startDetail(pick); U.hydrate(d); }
    $('#goNew',o).textContent = DS.CLASSES[pick].name + ' · 출발';
  }
  o.addEventListener('click', function (e) {
    var c = e.target.closest('[data-c]'); if (!c) return;
    pick = c.dataset.c; A('tap'); $$('.pcard', o).forEach(function (b) { b.classList.toggle('on', b === c); b.setAttribute('aria-pressed', b === c ? 'true' : 'false'); }); det();
    var d = $('.ndet', o); if (d && e.isTrusted && d.getBoundingClientRect().top >= $('.ngsb',o).getBoundingClientRect().bottom) d.scrollIntoView({block:'nearest'});
  });
  if (asked && hasSave) o._ngOk = true;      // 서막에 들어가기 전에 이미 물었다: 「출발」에서 다시 묻지 않는다
  var ghIn = $('#ghName', o); if (ghIn) { ghIn.addEventListener('input', function () { ghIn.classList.remove('bad'); }); ghIn.addEventListener('focus', function () { try { ghIn.select(); } catch (x) {} }); ghIn.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); $('#goNew', o).click(); } }); }
  $('#goNew', o).addEventListener('click', function () {
    if (G.titleStale || (!hasSave && U.load())) { G.titleStale = false; o.close(); renderTitle(); toast('다른 창에서 저장이 바뀌어 다시 읽었습니다', 3200); return; }      // 4.3.0: 이 창이 떠 있는 동안 다른 창이 게임을 시작했다 (경고 없이 덮지 않는다)
    var gname = ghName(); if (!gname) { A('cancel'); toast(ALLY_MSG, 3600); if (ghIn) { ghIn.classList.add('bad'); try { ghIn.focus(); } catch (x) {} } return; }
    if (hasSave && !o._ngOk) {      // 4.3.1: 하던 판이 있으면 한 번 더 묻는다 (한 번 눌러 통째로 지워지지 않게)
      askNew(function () { o._ngOk = true; $('#goNew', o).click(); });
      return;
    }
    A('ok'); o.close();
    // 5.67.0 (주인 요청): 첫 영웅이 마음에 안 들면 열 번까지 다시 뽑는다. 다시 뽑을 때마다 새 판을 처음부터 다시 만든다 (앞사람의 흔적이 도감과 가계도에 남지 않는다)
    var lordId = '', met = [], left = DS.START_REDRAW || 0;
    var make = function (id) {
    G.save = DS.newSave('맹주', pick);
    lordId = DS.wiStart ? DS.wiStart(G.save, pick, null, id) : ''; met.push(lordId);      // 5.37.0 (주인 결정): 맹주의 이름을 쓰지 않는다. 고른 병과의 위인 가운데 한 사람이 맹주다
    DS.taleSeen(G.save);      // 새 이야기로 처음부터 시작한 판: 「여기까지의 이야기」가 필요 없다 (storytrail.js)
    if (founder) G.save.founder = founder;      // 서막에서 적은, 문을 닫은 맹주의 이름 (prologue.js · 이름 칸을 거친 판에만 있다 · 아직 읽는 곳은 없다)
    if (DS.allySet) { try { DS.allySet(G.save, gname); } catch (x) {} }      // 2.1.0: 이 이름은 연맹의 이름 (맹주의 집은 병과의 가문명) · 5.2.0: 직접 적는다. 전당에서는 「○○ 가문」
    if (G.save.opt) G.save.opt.ghAsked = 1;
    if (r) DS.grantReturnee(G.save, r, false);
    DS.Save.setMeta({ seenVer: DS.VERSION });
    U.persist();
    DS.startGame();
    };
    make('');
    // 도입: 시나리오팀의 글(LORE.prologue, 회귀자는 prologueR)이 있으면 그것으로 — 마지막 줄이 조작 안내다. 없으면 예전 문장
    var L0 = LORE(), lore = r && L0.prologueR && L0.prologueR.length ? L0.prologueR : L0.prologue;
    var pro = lore && lore.length ? lore : ['준비되면 마을 위쪽 출구로 나가세요. 왼쪽 아래를 누른 채 끌면 이동, 적을 누르면 공격.'];      // 글은 lore.js prologue
    var after = function () { if (perk) showPerk(perk, null); if (DS.giftAuto) setTimeout(DS.giftAuto, 4500); };      // 2.7.4: 선물 우편은 도입과 조작 안내가 지나간 뒤, 다른 창이 없을 때 (DS.giftAuto) · 늘 왼쪽 위 봉투 단추로도 연다
    var zoneBgm = function () { try { if (DS.Audio && DS.Audio.now && DS.Audio.now() === 'firstday' && !G.scn && !G.ending) DS.Audio.bgm(G.zone && DS.Audio.zoneTrack ? DS.Audio.zoneTrack(G.zone) : 'town'); } catch (x) {} };      // 첫걸음의 곡은 도입이 끝나면 마을의 곡에 자리를 내준다
    var after2 = function () { zoneBgm(); after(); };
    var intro = function () {
      if (DS.stagePrologue) DS.stagePrologue(pro, after2, '따끄쎄이버 열 가문의 시대');      // 2.6.0: 도입의 무대 (stage.js) — 검은 화면 · 밤 언덕의 열 깃발 · 단톡방 말풍선. 조작 안내(전장 메모)는 코치 표시로
      else story(pro, after2, '따끄쎄이버 열 가문의 시대');
    };
    var redo = function () {      // 이미 만난 사람은 다시 나오지 않는다
      var rest = DS.wiStartPool(pick).filter(function (w) { return met.indexOf(w.id) < 0; }); if (left < 1 || !rest.length) return false;
      left--; make(rest[Math.floor(Math.random() * rest.length)].id); draw(); return true;
    };
    var draw = function () { DS.startDraw(G.save, lordId, intro, { left: left, redo: redo, again: met.length > 1 }); };
    if (lordId && DS.startDraw) draw();      // 5.37.0: 맹주가 뽑히는 장면 (startdraw.js) → 도입
    else intro();
  });
}
function boot() {
  var light = document.getElementById('firstLight');
  if (light && light.step) {
    // 파일이 중간에 끊겨도 DOMContentLoaded가 온다. 파일을 다 받기 전에 저장을 읽거나 쓰지 않는다.
    if (!light.loaded) return;
    light.step(98, '저장 기록을 확인하는 중');
  }
  var hot = window.claude && window.claude.hot;
  function start(data) {
    // 첫 장면에서 이미 기다린 사람은 제목 연출이 끝나기까지 한 번 더 기다리지 않는다.
    if (light && performance.now() - light.began >= 1500) titleIntroSeen = true;
    if (light && light.step) light.step(99, '첫 화면을 여는 중');
    renderTitle(); U.show('s-title');
    var s = data && data.resume ? U.load() : null;     // 페이지가 새로 올라오면 하던 자리에서 잇는다
    if (s) { G.save = s; DS.Audio.set({ sfx: s.opt.sfx, bgm: s.opt.bgm }); DS.startGame(); DS.showNews(); setTimeout(askGrand, 2500); }
    if (light && light.step) { light.step(0); light = null; }
  }
  if (hot && hot.snapshot) { try { hot.snapshot(function () { U.persist(); return { resume: !!(G.sim && G.save) }; }); } catch (e) {} }
  if (hot && hot.ready) { try { hot.ready(start); } catch (e) { start({}); } } else start((hot && hot.data) || {});
}
DS.boot = boot;
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot(); }
})();
