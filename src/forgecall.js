// 말도 한 표. 가방에서 막 벼린 한 점과 출전자의 손, 그 전투의 실제 강화 효과만 잇는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var last = null;
function plan(c, k) {
  if (c.cls === 'mar') return {firstHit:'악! 새 적부터!',critTwin:'악! 한 발 더!',mpRefund:'악! 마나 회수!',shieldLow:'악! 앞은 제게!',fightGauge:'악! 선두로!'}[k];
  if (k === 'firstHit') return {arc:'멀리서 한 명씩',cav:'말 타고 다음 적까지',fly:'날아서 뒷줄부터',pike:'앞에서 길목 지키기',inf:'선두에서 첫 칼'}[c.cls] || '새 적부터 한 번씩';
  if (k === 'critTwin') return c.cls === 'cle' ? '치명타에 주먹 한 번 더' : '치명타에 한 발 더';
  if (k === 'shieldLow') return c.cls === 'cle' ? '붙어서 끝까지 버티기' : '위기에 방패로 버티기';
  if (k === 'mpRefund') return c.cls === 'mon' ? '회복할 마나 아끼기' : '기술 쓸 마나 아끼기';
  return c.cls === 'arc' ? '첫 화살을 더 빨리' : '첫 행동을 더 빨리';
}
DS.forgeHands = function (s,g) {
  var grain = DS.temper(g,false);
  if (!grain || !s || !s.party) return [];
  return DS.gbWithout(s,function () {
    if (!(s.gear[g.id] > 0)) return [];
    var h = DS.hlOf(s,g.id), hands = [];
    s.party.forEach(function (id,i) {
      var c = s.chars[id];
      if (!c || c.vac || c.down || s.party.indexOf(id) !== i || !DS.gearFits(c.cls,g) || !DS.canEquip(c,g.id) || (h && h.hc !== id)) return;
      var old = c[g.slot], prev = DS.gear(old), who = DS.bearer(s,c,true);
      if (!who && id !== s.hero) return;
      // 점수만으로 짝 효과나 이미 벼린 다른 결, 잠금, 유품을 벗기지 않는다.
      if (old && (!prev || (s.lock && s.lock[old]) || DS.hlOf(s,old) || prev.grade >= 4 || prev.uniq ||
          (prev.fx && prev.fx.eng && prev.fx.eng.pair) || (prev.enh >= 3 && prev.cat !== g.cat))) return;
      var gain = DS.gearScore(g,c) - DS.gearScore(prev,c);
      if (gain > 0) hands.push({c:c,who:who,cls:c.cls,old:old,id:g.id,gain:gain,plan:plan(c,grain.key)});
    });
    return hands.sort(function (a,b) { return b.gain - a.gain || a.c.id - b.c.id; }).slice(0,2);
  });
};
DS.forgeGive = function (s,offer) {
  if (!offer) return false;
  var live = DS.forgeHands(s,DS.gear(offer.id)).some(function (x) {
    return x.c === offer.c && x.cls === offer.cls && x.who === offer.who && x.old === offer.old;
  });
  if (!live || !DS.equip(s,offer.c,offer.id)) return false;
  last = {c:offer.c,id:offer.id};
  return true;
};
DS.forgeCards = function (hands,compare) {
  var U = DS.ui, esc = U.esc;
  return '<div class="fc-hands">' + hands.map(function (x,i) {
    var c = x.c, old = DS.gear(x.old);
    return '<button type="button" data-fc="' + i + '" disabled>' + U.charSpr(c,2) +
      '<span><strong>' + esc(DS.charName(c)) + '</strong><small>' + esc(DS.CLASSES[c.cls].name) + '</small></span>' +
      '<span class="fc-plan">' + x.plan + '</span><span class="fc-stat">' + compare(c) + '</span>' +
      '<span class="fc-give">' + (old ? '<small>' + esc(old.name) + ' 대신</small> ' : '') + '바로 장착</span></button>';
  }).join('') + '</div>';
};
// 전투가 끝나고 가주가 바뀌어도 그때 싸운 사람의 이름과 장비를 쓴다. 저장에는 넣지 않는다.
DS.forgeStart = function (sim,s,sc) {
  if (!sc || sc.pit || !sc.id) return;
  var book = Object.create(null);
  sim.cmds().forEach(function (u) {
    var c = s.chars[u.ch]; if (!c || !u.fx) return;
    ['w','a'].forEach(function (sl) {
      var g = DS.gear(c[sl]), t = DS.temper(g,false,c.cls);
      if (!t || !u.fx[t.key]) return;
      var page = book[u.id] || (book[u.id] = Object.create(null));
      page[t.key] = {name:DS.charName(c),cls:c.cls,g:g,grain:t,n:0,fresh:!!(last && last.c === c && last.id === g.id)};
    });
  });
  if (Object.keys(book).length) sim.forgeBook = book;
  last = null;
};
DS.forgeEvent = function (sim,e) {
  var page = sim.forgeBook && sim.forgeBook[e.id], x = page && page[e.k];
  if (!x || e.t !== 'gearfx' || !x.grain) return;
  x.n++;
  if (e.k === 'firstHit' && e.tid != null) {
    var hit = sim.forgeHits || (sim.forgeHits = Object.create(null)), first = hit[e.tid];
    if (!first) hit[e.tid] = x;
    else if (first !== x) { first.after = x.name; x.before = first.name; }
    if (sim.byId[e.tid] && sim.byId[e.tid].role === 'boss') x.boss = true;
  }
  if (e.k === 'mpRefund' && e.sk && DS.SKILLS[e.sk]) x.skill = DS.SKILLS[e.sk].name;
  var best = sim.forgeBest;
  if (!best || (x.fresh && !best.fresh) || (x.fresh === best.fresh && x.n > best.n)) sim.forgeBest = x;
};
// 첫 기본 공격이 닿는 거리. 언덕, 큰 몸, 이탈 뒤 초기화는 전투와 같은 값을 읽는다.
DS.forgeTip = function (sim,id,v) {
  var page = sim && sim.forgeBook && sim.forgeBook[id];
  if (!page || !page.firstHit || !v || v.side !== 'enemy' || v.dead || (v.treasure && !v.aggro) || sim.result) return false;
  var u = sim.byId[id];
  return !!(u && !u.dead && u.fx && u.fx.firstHit && !(u._fh && u._fh[v.id]) && DS.fpDist(u,v) <= sim.reach(u));
};
DS.forgeDraw = function (ctx,x,y) {
  ctx.fillStyle = '#081f26'; ctx.fillRect(x-2,y-2,5,5);
  ctx.fillStyle = '#75ffe3'; ctx.fillRect(x-1,y-1,3,3); ctx.fillRect(x,y-3,1,7); ctx.fillRect(x-3,y,7,1);
  ctx.fillStyle = '#edfff5'; ctx.fillRect(x,y-1,1,3); ctx.fillRect(x-1,y,3,1);
};
function line(x) {
  var k = x.grain.key, many = x.n > 1;
  if (x.cls === 'mar') return k === 'shieldLow' ? '악! 방패 뒤에서 잠깐만 울겠습니다!' : '악! 제 몫은 했습니다. 이 녀석도요!';
  if (k === 'firstHit') {
    if (x.before) return x.before + ', 우리 다음엔 왼쪽 오른쪽 좀 나눌까? 또 같은 녀석이야.';
    if (x.after) return x.after + ', 나랑 같은 녀석 찍었지? 다음엔 네가 먼저 골라.';
    if (!x.fresh && x.boss) return x.cls === 'cav' ? '우두머리한테 달려드는데 말이 잠깐 멈칫했어. 사실 나도.' :
      x.cls === 'arc' ? '우두머리도 첫발엔 움찔해. 멀리서 보면 더 잘 보이거든.' : '우두머리랑 눈이 딱 마주쳤어. 손이 먼저 나가서 다행이지.';
    if (x.cls === 'cav') return many ? '다음은 누구냐고? 말한테 물어. 난 고삐도 못 잡았어.' : '이거 내가 들게. 말도 좋대.';
    if (x.cls === 'arc') return many ? '한 놈씩 찍어 줬더니 다들 내 쪽을 보더라. 좀 무섭던데.' : '여기서도 닿네. 저쪽도 그게 뜻밖이었나 봐.';
    if (x.cls === 'fly') return '위에서 보니까 다들 앞만 보고 있던데?';
    return many ? '첫 녀석이 길을 비키니까 뒤에 줄이 쫙 섰더라고.' : '저쪽도 나도 먼저 칠 생각이었어. 내가 빨랐지.';
  }
  if (k === 'critTwin' && many) return x.g.cat === 'fist' ? '하나, 둘. 하나, 둘. 아까부터 나도 모르게 박자를 타고 있어.' : '한 발에 두 발씩이니까… 다음엔 네가 좀 세 줄래?';
  if (k === 'critTwin') return x.g.cat === 'fist' ? '한 대만 치려고 했어. 왼손이 못 들었나 봐.' : '화살값은 한 발만 쳐 줘. 뒤에 건 얘가 쐈어.';
  if (k === 'mpRefund' && x.skill) return '방금 쓴 ' + x.skill + ', 마나를 돌려주던데? 우리한테도 외상이 되나 봐.';
  if (k === 'mpRefund') return x.cls === 'mon' ? '마나가 남았네. 자, 아픈 데 숨긴 사람 손.' : '다 쓴 줄 알고 멋지게 돌아섰는데, 마나가 도로 찼어.';
  if (k === 'shieldLow' && many) return '오늘만 벌써 ' + x.n + '번이야. 갑옷한테 밥이라도 사 줘야겠어.';
  if (k === 'shieldLow') return '안쪽에 손자국 났지? 무서워서 꽉 쥐고 있었거든.';
  if (many) return '다음엔 좀 천천히 입어 볼까 봐. 싸움만 붙으면 몸이 먼저 나가.';
  return x.cls === 'arc' ? '첫 화살이 구령보다 빨랐어. 못 들은 걸로 해 줘.' : '뒤에서 다들 출발하라길래 돌아봤지. 나 벌써 와 있는데.';
}
DS.forgeResult = function (x) {
  if (!x || !x.n) return '';
  var esc = DS.ui.esc;
  return '<div class="fc-recap">' + DS.iconHtml('gear',x.g.id,{size:32}) +
    '<div><div class="fc-meta"><b>' + esc(x.name) + ' · ' + esc(x.g.name) + '</b><strong>' + esc(x.grain.name) + ' ' + x.n + '회</strong></div>' +
    '<div class="fc-line">“' + esc(line(x)) + '”</div></div></div>';
};
})();
