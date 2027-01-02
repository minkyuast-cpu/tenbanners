
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

DS.rng = function (seed) {
  var a = (seed | 0) || 1;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
DS.hash2 = function (x, y, s) {
  var h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177 | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};


DS.BAL = { ehp: 1.5, eatk: 0.75, edef: 1.0, exp: 2.0, gold: 1.0, bench: 0.05, sortieExp: 0.3, sbShare: 0.1, bossCast: true };      // 2.2.0: sbShare = 막사의 사람은 같은 병과 가문의 가주가 얻은 경험치의 이만큼을 함께 얻는다 (나누지 않는다 · 그 병과 가주가 없으면 0) · bench = 가문 밖 사람(없어야 한다)


DS.tierOfL = function (L) { return Math.min(DS.MAX_TIER, Math.floor((L - 1) / DS.LV_PER_TIER) + 1); };
DS.lvOfL = function (L) { return (L - 1) % DS.LV_PER_TIER + 1; };

DS.EXP_TIER = [1.1, 2.09, 2.62, 3.3, 4.2, 5.6, 6.8, 8.4, 9.4, 10.0, 10.8, 102];      // 2.28.0: 11단(초월)은 한 레벨에 10단 전체(L91~100)만큼 (≈ 17.8만 ~ 19.4만)      // r42 (2.0.0): 사람마다 경험치를 받고 합일이 사람 셋이라 5단부터 가파르게 — 봇 3시드 3.7~4.5시간 (1.4.0: 4.3~4.6)
DS.expNeed = function (L) { return Math.round((30 + 17 * L) * DS.EXP_TIER[DS.tierOfL(L)]); };

DS.risen = function (ch) { return !!ch && !DS.CLASSES[ch.cls].master && ch.L > 70; };

DS.ascOk = function (w) { return !!(w && w.tz && w.tk && DS.ASC && Object.prototype.hasOwnProperty.call(DS.ASC, w.tk)); };      // 2.28.0 초월(11단)한 사람 · 가문 줄 (tz · tk = 세 병과 짝 열쇠)
DS.ascCls = function (tk) { var A = tk && DS.ASC && Object.prototype.hasOwnProperty.call(DS.ASC, tk) ? DS.ASC[tk] : null; return A && DS.CLASSES[A.cls] ? A.cls : null; };
DS.riseCls = function (ch) { if (ch && ch.L > 100 && ch.tk) { var zc = DS.ascCls(ch.tk); if (zc) return zc; } var c = DS.CLASSES[ch.cls]; if (c.master || !(ch.L > 70)) return ch.cls; var x = DS.RISE_OF && DS.RISE_OF[ch.cls]; if (x && DS.CLASSES[x]) return x; var F = DS.FAMILY[c.fam]; return F ? F.master : ch.cls; };
DS.lineCls = function (cls, tier, tk) { if (tier >= 11 && tk) { var zc = DS.ascCls(tk); if (zc) return zc; } var c = DS.CLASSES[cls]; if (!c || c.master || !(tier >= 8)) return cls; var x = DS.RISE_OF && DS.RISE_OF[cls]; return x && DS.CLASSES[x] ? x : DS.FAMILY[c.fam] ? DS.FAMILY[c.fam].master : cls; };      // 그 단의 길 (8단부터 윗길)
DS.RISE = { mul: 1 };      // 오른 깃발의 세기 배율 (셋이 동시에 생기므로 21~30번을 다시 재어 맞춘다)
DS.capL = function (ch) { return ch.tk && DS.ascCls(ch.tk) ? 110 : DS.CLASSES[ch.cls].master || ch.L > 70 ? 100 : 70; };
DS.tierName = function (cls, tier, tk) {
  var c = DS.CLASSES[cls];
  if (tier >= 11 && tk && DS.ascCls(tk)) return DS.CLASSES[DS.ascCls(tk)].tiers[0];      // 2.28.0: 11단은 그 짝의 이름
  if (!c.master && tier >= 8) c = DS.CLASSES[DS.lineCls(cls, tier)];      // 8단부터는 윗길의 단 이름 (2.2.9)
  var i = Math.max(0, Math.min(c.tiers.length - 1, tier - c.start));
  return c.tiers[i];
};


DS.charName = function (ch, s) {
  s = s || (DS.G && DS.G.save);
  if (s && s.chars && s.chars[ch.id] === ch && DS.bearer) {
    if (ch.id === s.hero) return ch.name || s.name || DS.tierName(ch.cls, DS.tierOfL(ch.L), ch.tk);
    var b = DS.bearer(s, ch); return b ? (b.ttl || b.n || DS.flagName(ch.cls)) : DS.flagName(ch.cls);
  }
  return ch.name || DS.tierName(ch.cls, DS.tierOfL(ch.L), ch.tk);
};
DS.charTitle = function (ch) { var t = DS.tierOfL(ch.L); return t + '단 ' + DS.tierName(ch.cls, t, ch.tk); };

DS.wAtk = function (t) { return t ? 2 + 3 * t : 0; };
DS.aDef = function (t) { return t ? 1 + 2.5 * t : 0; };







DS.enhAdTxt = function (ad, noHp) { var p = Math.round(ad * 100); return '방어, 마방 +' + p + '%' + (noHp ? '' : ', 방어구 HP +' + p + '%'); };      // 강화한 방어구의 능력치 글
DS.GEAR_TE0 = 2.7;      // 눈금의 바닥: 옛 판에서 드랍이 적의 단보다 한 단쯤 앞서 나오던 것을 그대로 (봇으로 맞춘 값)
DS.gearTe = function (L) { return DS.GEAR_TE0 + (Math.max(1, Math.min(110, +L || 1)) - 1) / 10; };      // 2.28.0: 11단은 110 까지
var refSave = null;      // 저장을 받는 장비 함수가 마지막으로 본 판 (화면 밖 — 봇·시험 — 의 기준 레벨)
DS.gearRefSave = function (s) { if (s && s.chars) refSave = s; return refSave; };
DS.gearRefL = function () { var s = (DS.G && DS.G.save) || refSave; return s && s.party && s.chars && DS.partyL ? DS.partyL(s) : 1; };


DS.gearSellL = function () {
  var s = (DS.G && DS.G.save) || refSave; if (!s || !s.chars || !DS.charList) return DS.gearRefL();
  var N = DS.PARTY_MAX || 3, hero = s.chars[s.hero], ls = [], rest = [];
  if (hero) ls.push(+hero.L || 1);
  DS.charList(s).forEach(function (c) { if (c && c !== hero) rest.push(+c.L || 1); });
  rest.sort(function (a, b) { return b - a; });
  while (ls.length < N && rest.length) ls.push(rest.shift());
  if (!ls.length) return 1;
  var t = 0; ls.forEach(function (L) { t += L; });
  return Math.round(t / ls.length);
};
DS.gearFits = function (cls, g) { var G = DS.CLS_GEAR[cls], X = DS.GEAR_ALSO && DS.GEAR_ALSO[cls]; return !!(g && G && (g.pouch || g.anycls || (G[g.slot] && G[g.slot].indexOf(g.cat) >= 0) || (X && X[g.slot] && X[g.slot].indexOf(g.cat) >= 0))); };      // 2.2.6: GEAR_ALSO (무투가의 옛 성구 · 로브)

DS.gearAt = function (g, L, cls, te) {
  if (!g) return null;
  var t = te || DS.gearTe(L), w = DS.wAtk(t), a = DS.aDef(t), K = g.k || {}, off = !!cls && !DS.gearFits(cls, g), m = off ? DS.GEAR_OFF : 1;
  var f = function (v) { return v > 0 ? v * m : v; };      // 2.6.0: 맞지 않는 병과 — 그 장비가 주는 덤은 모두 m 배(절반), 깎는 값(묵직한의 행동 회복 −4% 같은 대가)은 그대로
  return { pow: Math.round(f(w * (K.pow || 0))), def: Math.round(f(a * (K.def || 0))), res: Math.round(f(a * (K.res || 0))), hp: Math.round(f(a * (K.hp || 0))),
    crit: f(g.crit || 0), spd: f(g.spd || 0), mp: f(g.mp || 0), amp: f(g.amp || 0), ad: f(g.ad || 0), off: off };
};



function powKindCls(cls) { var c = DS.CLASSES[cls]; return !c ? 'atk' : c.martial ? 'both' : (c.dtype === 'magic' || c.kind === 'holy') ? 'mag' : 'atk'; }
DS.gearPowKind = function (g, cls) {
  if (cls && DS.CLASSES[cls]) return powKindCls(cls);
  var ks = {}; for (var c in DS.CLS_GEAR) { var G0 = DS.CLS_GEAR[c]; if (c === 'bm' || c === 'tm' || c === 'mm') continue; if (g && G0 && G0.w && G0.w.indexOf(g.cat) >= 0) ks[powKindCls(c)] = 1; }      // 옛 마스터는 묶음 전체를 품으니 세지 않는다 (권갑이 「마공」으로 읽히지 않게)
  return ks.both && !ks.atk && !ks.mag ? 'both' : ks.mag && !ks.atk ? 'mag' : 'atk';
};
DS.gearPowName = function (g, cls) { return { atk: '공격', mag: '마공', both: '공격, 마공' }[DS.gearPowKind(g, cls)]; };
DS.gearStatTxt = function (g, x, cls) {
  x = x || DS.gearAt(g, DS.gearRefL());
  var st = [], sg = function (v) { return (v > 0 ? '+' : '−') + Math.abs(v); }, pc = function (v) { return Math.round(v * 100); };
  if (x.pow) st.push(DS.gearPowName(g, cls) + ' +' + x.pow);
  if (x.def) st.push('방어 ' + sg(x.def));
  if (x.res) st.push('마방 ' + sg(x.res));
  if (x.hp) st.push('HP ' + sg(x.hp));
  if (x.amp) st.push('공격, 마공 +' + pc(x.amp) + '%');
  if (x.crit) st.push('치명타 +' + pc(x.crit) + '%');
  if (x.spd) st.push('행동 회복 ' + (x.spd > 0 ? '+' : '−') + Math.abs(pc(x.spd)) + '%');
  if (x.mp) st.push('마나 ' + (x.mp > 0 ? '+' : '−') + Math.abs(pc(x.mp)) + '%');

  if (x.ad) st.push(DS.enhAdTxt(x.ad, !!g.pouch));
  return st.join(', ');
};

DS.gearLive = function (g) {
  ['pow', 'def', 'res', 'hp'].forEach(function (k) { Object.defineProperty(g, k, { enumerable: true, configurable: true, get: function () { return DS.gearAt(g, DS.gearRefL())[k]; } }); });
  Object.defineProperty(g, 'stat', { enumerable: true, configurable: true, get: function () { return DS.gearStatTxt(g); } });
  Object.defineProperty(g, 'price', { enumerable: true, configurable: true, get: function () { return Math.round(DS.gearPrice(DS.gearTe(DS.gearRefL())) * (g.pk || 1) * (1 + g.enh * 0.5) / 10) * 10; } });
  g.mat = Math.max(1, Math.min(10, 1 + Math.floor(g.enh / 2) + (g.grade >= 4 ? 1 : 0)));      // 그림의 날 빛깔(옛 단 재료 표 1~10): 강화할수록 빛깔이 오른다
  return g;
};
var gcache = Object.create(null);      // 'constructor'·'__proto__' 같은 저장 속 식별자가 Object 의 것을 장비로 꺼내지 않게
DS.gearId = function (cat, line) { return cat + '.' + line; };
DS.ENH_RE = /^(?:[1-9]|[12][0-9]|30)$/;      // 강화 단계 글자 (+1 ~ +30. +21 부터는 부서지지 않는 장비만 — DS.enhMax)
DS.gear = function (id) {
  if (gcache[id] !== undefined) return gcache[id];

  var q = String(id || '').split('+'), en = q.length === 2 && DS.ENH_RE.test(q[1]) ? +q[1] : 0, p = q[0].split('.'), C = p.length === 2 ? DS.GEAR_CAT[p[0]] : null, V = C && (p[1] === 'A' || p[1] === 'B') ? C[p[1]] : null, g = null;
  if (V && typeof V === 'object' && q.length <= 2 && (q.length === 1 || en) && en <= DS.ENH.max && (en === 0 || C.slot === 'w' || C.slot === 'a')) {
    var wE = C.slot === 'w' ? en : 0, aE = C.slot === 'a' ? en : 0;
    g = { id: id, base: q[0], core: q[0], enh: en, cat: p[0], line: p[1], slot: C.slot, name: V.n + (en ? ' +' + en : ''), kind: C.name, note: V.note || '', pk: p[1] === 'B' ? 1.3 : 1,
          k: { pow: V.pow || 0, def: V.def || 0, res: V.res || 0, hp: C.slot === 'a' ? 2 : 0 },
          amp: DS.ENH.amp * wE, ad: DS.ENH.ad * aE, crit: (V.crit || 0) + DS.ENH.crit * wE, spd: V.spd || 0, mp: V.mp || 0 };
    DS.gearLive(g);
  }
  gcache[id] = g;
  return g;
};

DS.canEquip = function (ch, id) {
  var g = DS.gear(id);
  return !!(g && ch && DS.CLASSES[ch.cls] && (g.slot === 'w' || g.slot === 'a'));
};

DS.equip = function (save, ch, id) {
  var g = DS.gear(id); if (!g || !DS.canEquip(ch, id) || !(save.gear[id] > 0)) return false;
  save.gear[id]--; if (!save.gear[id]) delete save.gear[id];
  var old = ch[g.slot]; if (old) save.gear[old] = (save.gear[old] || 0) + 1;
  ch[g.slot] = id;
  return true;
};
DS.unequip = function (save, ch, slot) { var old = ch[slot]; if (!old) return; save.gear[old] = (save.gear[old] || 0) + 1; ch[slot] = null; };

DS.stdGear = function (ch, tier) {
  var G = DS.CLS_GEAR[ch.cls], t = Math.max(0, Math.min(10, tier));
  ch.w = t ? DS.gearId(G.w[0], 'A') : null; ch.a = t ? DS.gearId(G.a[0], 'A') : null;
  if (t && !ch.id) ch.gt = t; else delete ch.gt;      // 저장 속 깃발 줄(id 가 있는 것)은 입은 사람의 레벨로 — 기준 줄만 단을 기억한다
};

DS.gearScore = function (g, ch) { if (!g) return -1; var x = DS.gearAt(g, ch ? ch.L : DS.gearRefL(), ch && ch.cls); return x.pow + x.def + x.res * 0.6 + x.hp * 0.2 + (g.enh || 0) * 4; };
DS.autoEquip = function (save, ch) {
  var changed = false; DS.gearRefSave(save);
  ['w', 'a'].forEach(function (slot) {
    var best = null, bs = DS.gearScore(DS.gear(ch[slot]), ch);      // 2.1.0: 그 사람의 레벨·병과로 잰다 (맞지 않는 계열의 깎임 — 2.6.0 −50% — 이 점수에 든다)
    for (var id in save.gear) { var g = DS.gear(id); if (g && !g.pouch && g.slot === slot && save.gear[id] > 0 && DS.canEquip(ch, id)) { var sc = DS.gearScore(g, ch); if (sc > bs) { bs = sc; best = id; } } }
    if (best && DS.equip(save, ch, best)) changed = true;
  });
  return changed;
};




DS.enhRate = function (g) { return g && (g.slot === 'w' || g.slot === 'a') ? DS.enhTable(g)[g.enh + 1] || 0 : 0; };
DS.enhance = function (save, ref, rnd) {
  var sl = ref.sl === 'a' ? 'a' : 'w', ch = ref.ch ? save.chars[ref.ch] : null, id = ch ? ch[sl] : ref.id, g = DS.gear(id);
  if (!g || (ch ? g.slot !== sl : !(g.slot === 'w' || g.slot === 'a')) || !DS.enhRate(g)) return null;
  if (!ch && !(save.gear[id] > 0)) return null;

  if (ref.prot && (g.pouch || g.enh >= DS.protMax)) return null;
  var cost = DS.enhCost ? DS.enhCost(g) : 0;
  if (cost && !((save.gold || 0) >= cost)) return null;
  var safe = DS.enhSafe && DS.enhSafe(g), prot = !!ref.prot && !safe && save.items && save.items.prot > 0;
  var rate = DS.enhTable(g)[g.enh + 1];
  save.gold -= cost; if (prot) save.items.prot--;      // 7.0.1 (주인의 말): 바른 부적은 성공해도 사라진다
  var roll = (rnd || Math.random)() * 100, ok = roll < rate, big = !ok && !!DS.enhBig && roll >= 100 - DS.enhBig(g);      // 8.9.86: 한 번 굴려 아래쪽은 성공, 위쪽 끝은 대실패, 사이는 그대로
  if (!ok && !big && (safe || prot)) return { ok: false, kept: true, prot: prot, from: g, to: null, rate: rate, cost: cost };      // 안전 구간·닳지 않는 장비·부적: 골드만 들고 그대로

  var nid = ok ? g.base + '+' + (g.enh + 1) : big ? g.base + '+' + (g.enh - 1) : g.pouch ? g.base : null;
  if (nid !== id) {
    if (ch) ch[sl] = nid;
    else {
      if (!--save.gear[id]) delete save.gear[id];
      if (nid) save.gear[nid] = (save.gear[nid] || 0) + 1;
    }
    if (save.lock && save.lock[id] && !(save.gear[id] > 0)) {
      delete save.lock[id];
      if (nid) save.lock[nid] = 1;
    }
  }
  var res = { ok: ok, from: g, to: nid ? DS.gear(nid) : null, prot: prot, rate: rate, cost: cost };
  if (!ok && nid) res.kept = true;
  if (big) res.big = true;
  return res;
};

DS.charStats = function (ch) {
  var c = DS.CLASSES[DS.riseCls(ch)], k = ch.L - 1, magic = (c.dtype === 'magic' || c.kind === 'holy') && !DS.CLASSES[ch.cls].martial, rise = DS.risen(ch) ? DS.RISE.mul : 1;      // 2.2.5: 무투가(승려)는 무기의 힘을 공격에
  var s = {
    hp: Math.round(c.base.hp + c.grow.hp * k), mp: c.base.mp + c.grow.mp * k,
    atk: c.base.atk + c.grow.atk * k, def: c.base.def + c.grow.def * k,
    mag: c.base.mag + c.grow.mag * k, res: c.base.res + c.grow.res * k
  };
  if (DS.CLASSES[ch.cls].martial && c !== DS.CLASSES[ch.cls] && !c.rise && !c.asc) { s.atk = s.mag; s.mag *= 0.65; }      // 2.2.5: 8단 뒤 무투가가 옛 마스터(매직마스터)의 줄을 쓸 때만 — 마공 줄을 공격으로 (2.2.9 윗길 금강권은 제 줄 그대로)
  if (rise !== 1) { s.hp = Math.round(s.hp * rise); s.atk *= rise; s.def *= rise; s.mag *= rise; s.res *= rise; }
  var c0 = DS.CLASSES[ch.cls]; if (c0 !== c) { magic = (c0.dtype === 'magic' || c0.kind === 'holy') && !c0.martial; c = { rng: c0.rng, spd: c.spd }; }      // 사거리·공격 결은 제 병과 그대로
  var W = DS.gearAt(DS.gear(ch.w), ch.L, ch.cls, ch.gt), A = DS.gearAt(DS.gear(ch.a), ch.L, ch.cls, ch.gt), w = W ? W.pow : 0, crit = 0.06, spd = 1, mp = 1;
  if (magic) { s.mag += w; s.atk += w * 0.6; } else if (c0.martial) { s.atk += w; s.mag += w; } else { s.atk += w; s.mag += w * 0.4; }      // 2.2.5: 무투가는 기공(마공)도 무기를 따른다
  [W, A].forEach(function (g) { if (!g) return; s.def += g.def; s.res += g.res; s.hp += g.hp; crit += g.crit; spd += g.spd; mp += g.mp; });
  var rng = c.rng.slice();
  if (W && W.amp) { s.atk *= 1 + W.amp; s.mag *= 1 + W.amp; }      // 강화된 무기
  if (A && A.ad) { s.def *= 1 + A.ad; s.res *= 1 + A.ad; s.hp += Math.round(A.hp * A.ad); }      // 강화된 방어구: 방어·마방 ×, 방어구가 준 HP ×
  s.atk = Math.round(s.atk); s.def = Math.round(s.def); s.mag = Math.round(s.mag); s.res = Math.round(s.res); s.mp = Math.round(s.mp * mp);
  s.rng = rng; s.drain = 0; s.crit = crit; s.spd = c.spd * spd; s.enh = DS.gear(ch.w) ? DS.gear(ch.w).enh : 0;
  return s;
};
DS.charSkills = function (ch) {
  if (ch.L > 100 && ch.tk && DS.ascCls(ch.tk) && DS.ascSkills) return DS.ascSkills(ch);      // 2.28.0: 11단 (asc.js)
  var c = DS.CLASSES[ch.cls], t = DS.tierOfL(ch.L);
  var out = c.skills.filter(function (s) { return t >= s[1]; }).map(function (s) { return s[0]; });
  if (DS.risen(ch)) {
    var X = DS.CLASSES[DS.riseCls(ch)];
    if (X.rise) {      // 2.2.9 윗길: 8단에 대표 기술이 윗길 기술로 바뀌고(kit), 9 · 10단 고유 기술은 맨 앞에 (자동 전투가 앞쪽부터 살핀다)
      out = out.map(function (k) { return X.kit && X.kit[k] ? X.kit[k] : k; });
      var sig = X.skills.filter(function (s) { return s[1] >= 9 && t >= s[1] && out.indexOf(s[0]) < 0; }).map(function (s) { return s[0]; });
      out = sig.concat(out);
    } else X.skills.forEach(function (s) { if (s[1] >= 9 && t >= s[1] && out.indexOf(s[0]) < 0) out.push(s[0]); });      // ⑮ 옛 마스터의 9·10단 기술
  }
  return out;
};




DS.HVET = [{ at: 0, pct: 0, mul: 1 }, { at: 100, pct: 4, mul: 1.06 }, { at: 350, pct: 8, mul: 1.12 }, { at: 900, pct: 12, mul: 1.18 }, { at: 1700, pct: 16, mul: 1.25 }, { at: 4000, pct: 20, mul: 1.33 },      // 숙련 ≈ 3번 · 고참 ≈ 6번 · 정예 ≈ 12번 · 용사 ≈ 20번 · 불멸 ≈ 8단 준비 뒤 (봇)
  { at: 8000, pct: 23, mul: 1.38, name: '명가' }, { at: 15000, pct: 26, mul: 1.43, name: '명문' }, { at: 25000, pct: 30, mul: 1.5, name: '천하명문' }];      // 2.1.0: 공훈은 대를 넘어 쌓인다 (스무 해에도 그대로) — 위로 셋 (명가 ≈ 1대째 끝 · 명문 ≈ 2대째 · 천하명문 ≈ 3대째, 봇). 계급은 대물림 몫도 올린다 (DS.heirShare)
DS.hRankX = function (x) { var r = 0; for (var i = 0; i < DS.HVET.length; i++) if ((+x || 0) >= DS.HVET[i].at) r = i; return r; };
DS.hRank = function (ch) { return ch ? DS.hRankX(ch.hx) : 0; };
DS.hName = function (r) { var q = DS.HVET[r]; return (q && q.name) || (DS.VET[r] || DS.VET[0]).name; };
DS.hPct = function (ch) { return DS.HVET[DS.hRank(ch)].pct; };
DS.hMul = function (ch) { return DS.HVET[DS.hRank(ch)].mul; };
DS.hNext = function (ch) { var x = +(ch && ch.hx) || 0, r = DS.hRankX(x), nx = DS.HVET[r + 1]; return nx ? { name: DS.hName(r + 1), at: nx.at, from: DS.HVET[r].at, x: x } : null; };
DS.hAdd = function (s, ch, pts) {      // 돌려주는 것: 계급이 올랐으면 { ch, from, to }, 아니면 null
  if (!ch || !(pts > 0)) return null;
  var r0 = DS.hRank(ch); ch.hx = Math.round(((+ch.hx || 0) + pts) * 10) / 10;
  var r1 = DS.hRank(ch); if (r1 > r0) { var o = { ch: ch, from: r0, to: r1 }; (DS.hUps || (DS.hUps = [])).push(o); return o; }
  return null;
};


DS.mercTypes = function (cls) { var c = DS.CLASSES[cls]; return (c.mercs || [c.merc]).concat(DS.BIG_MATCH[cls] || []); };
DS.baseMercTypes = function (cls) { var c = DS.CLASSES[cls]; return c.mercs || [c.merc]; };
DS.mercPop = function (m) { return DS.MERCS[m.type].pop || 1; };
DS.mercMatch = function (ch, m) { return DS.mercTypes(ch.cls).indexOf(m.type) >= 0; };     // 병과가 맞으면 통솔 보너스

DS.mercTitleInfo = function (m) {
  if (!m) return null;
  for (var i = 0; i < DS.MERC_TITLES.length; i++) {
    var T = DS.MERC_TITLES[i], N = T.need, ok = m.nk === T.id;
    if (!ok && N) ok = N.weed ? (m.g === 1 && DS.tierOfL(DS.pL(m)) >= 5) : ((+m[N.k ? 'k' : N.b ? 'b' : N.bk ? 'bk' : 'sv'] || 0) >= (N.k || N.b || N.bk || N.sv));
    if (ok) return T;
  }
  return null;
};
DS.mercTitle = function (m) { var T = DS.mercTitleInfo(m); return T ? T.name : (m && m.nk && typeof m.nk === 'string' && !/^[a-z0-9]+$/.test(m.nk) ? m.nk : ''); };

DS.mercAward = function (m, id) {
  var at = -1, cur = DS.MERC_TITLES.length, i;
  for (i = 0; i < DS.MERC_TITLES.length; i++) { if (DS.MERC_TITLES[i].id === id) at = i; if (DS.MERC_TITLES[i].id === m.nk) cur = i; }
  if (at < 0 || at >= cur) return false;
  var before = DS.mercTitle(m); m.nk = id;
  return DS.mercTitle(m) !== before;
};
DS.mercCall = function (m) { var t = DS.mercTitle(m); return (t ? t + ' ' : '') + (m.n || ''); };      // '거인잡이 가을'
DS.mercName = function (m) { var c = DS.mercCall(m); return (c ? c + ', ' : '') + DS.GRADES[m.g].name + ' ' + DS.MERCS[m.type].name; };

DS.fallenRecord = function (m, at) {
  var f = { n: m.n, type: m.type, g: m.g, L: DS.pL(m), k: m.k || 0, b: m.b || 0, at: at || '' }, t = DS.mercTitle(m);
  if (t) f.nk = t; if (m.t) f.t = m.t; if (m.q) f.q = m.q; if (m.bk) f.bk = m.bk;
  if (m.lw) f.lw = String(m.lw).slice(0, 24); if (m.pid) f.pid = m.pid; if (m.id) f.id = m.id; if (m.pk) f.pk = m.pk;      // r32: 마지막 한마디 · 가계도 고리 · 성격 씨앗
  return f;
};

DS.FALLEN = { keep: 240, rest: 30 };
DS.fallenNote = function (f) { return !!f && ((+f.L || 0) >= 11 || (+f.x || 0) >= DS.VET[1].at || !!f.pid || !!f.f || !!f.cast); };
DS.fallenTrim = function (list) {
  list = (list || []).filter(function (f) { return f && typeof f === 'object'; });
  var F = DS.FALLEN, nk = 0, nr = 0, keep = [];
  for (var i = list.length - 1; i >= 0; i--) { var f = list[i], n = DS.fallenNote(f); if (n ? nk++ < F.keep : nr++ < F.rest) keep.push(f); }
  return keep.reverse();
};

DS.mercPersona = function (m) { return DS.PERSONAS[Math.floor(DS.hash2((m.pk || m.id) || 0, 7, 13) * DS.PERSONAS.length) % DS.PERSONAS.length]; };      // 3.3.0: m.pk = 다시 부름으로 돌아온 이·선대의 씨앗 (옛 용병 번호 또는 사람 번호) — 불러오기를 되풀이해도 같은 성격
DS.mercNature = function (m) { var P = DS.mercPersona(m); return { name: P.name, desc: P.desc }; };      // 용병 정보 창의 성격 한 줄
DS.mercSay = function (m, when, force) {
  if (!m) return null;
  var P = DS.mercPersona(m), L = P && P.say[when]; if (!L || !L.length) return null;
  if (!force && !(Math.random() < (DS.SAY_P[when] == null ? 1 : DS.SAY_P[when]))) return null;
  var SN = DS.SN_SAY && (m.osn || m.sn) && !m.cast && !m.rv && when !== 'mourn' ? DS.SN_SAY[m.osn || m.sn] : null, SL = SN && SN[when];      // 2.15.1: 버릇 말은 제 본디 성(osn)의 것      // r13: 가문명 버릇 말 (가끔)
  if (SL && SL.length && Math.random() < (DS.SN_SAY_P || 0)) return SL[Math.floor(Math.random() * SL.length)];
  return L[Math.floor(Math.random() * L.length)];
};


DS.MSK_AT = [3, 5, 7];
DS.mercSkills = function (m, L) {
  if (!m || !DS.MERCS[m.type]) return [];
  var t = DS.tierOfL(L != null ? L : DS.pL(m)), list = DS.MERC_SK[m.type] || [], out = [], u = DS.mercSkill(m);
  if (u) out.push(u);
  if (m.rv && u) return out;      // 관에서 돌아온 이는 옛 가문의 기술 하나만 (그 사람의 표식)
  list.forEach(function (k, i) { if (DS.SKILLS[k] && t >= (DS.MSK_AT[i] || 99) && out.indexOf(k) < 0) out.push(k); });
  return out;
};

DS.mClsOf = function (m) {
  if (!m) return null; var k = m.nc || m.cast; if (k && DS.CLASSES[k]) return k;
  var hit = null; Object.keys(DS.CLASSES).forEach(function (c) { if (!hit && !DS.CLASSES[c].master && ((DS.RET_KIND && DS.RET_KIND[c] === m.type) || DS.CLASSES[c].merc === m.type)) hit = c; });
  return hit;
};
DS.mercSkill = function (m) {
  if (m && m.s && DS.skOld) { var ns = DS.skOld(m.s, DS.mClsOf(m)); if (ns !== m.s && DS.SKILLS[ns]) m.s = ns; }      // 2.2.6: 옮기기 전의 옛 기술 이름 (관에서 꺼낸 줄 등)
  if (m && m.rv && m.s && DS.SKILLS[m.s]) return m.s;      // 3.3.0: 다시 부름으로 돌아온 이는 옛 깃발의 기술을 등급과 관계없이 지닌다
  if (!m || !(m.g >= 4)) return null;
  if (m.s && DS.SKILLS[m.s]) return m.s;
  var L = DS.MERC_SK[m.type]; return L && L.length ? L[((m.pk || m.id) * 7 + 3) % L.length] : null;
};


DS.vetStars = function (x) { var S = DS.ULT.stars, n = 0; for (var i = 0; i < S.length; i++) if ((+x || 0) >= S[i]) n = i + 1; return n; };      // r42: x 는 개인 레벨 L (별 = 9단 · 10단 · L100)
DS.pStars = function (who) { return DS.vetStars(who ? DS.pL(who) : 0); };
DS.ultPool = function (who) {
  if (!who) return [];
  var cl = [], out = [], k;
  var ck = who.cast || who.nc;      // 2.2.0: nc = 그 사람이 받은 가문 병과 (모집한 영웅 · 가문을 맡은 아이)
  if (ck && DS.CLASSES[ck]) { var C = DS.CLASSES[ck]; cl = C.master ? DS.FAMILY[C.fam].members.slice() : [ck]; }
  else if (who.type && DS.MERCS[who.type]) Object.keys(DS.CLASSES).forEach(function (c) { if (!DS.CLASSES[c].master && DS.mercTypes(c).indexOf(who.type) >= 0) cl.push(c); });
  for (k in DS.ULTS) if (cl.indexOf(DS.ULTS[k].cls) >= 0) out.push(k);
  var pk = DS.mercPersona(who).key;
  for (k in DS.ULTS) if (DS.ULTS[k].pk === pk) out.push(k);
  return out;
};

DS.ultBorn = function (who, key) {
  if (!who || !(DS.BAL && DS.BAL.ult !== false)) return null;
  if (who.ul && DS.SK_ALIAS[who.ul]) who.ul = DS.skAlias(who.ul);      // 2.2.5: 옛 이름 (저장을 고치기 전의 줄)
  if (who.ul && DS.ULTS[who.ul]) return who.ul;      // 맹주로 선 뒤에도 제 것 그대로 (사람 줄에 적혀 있다)
  var L = DS.ultPool(who); if (!L.length) return null;
  var seed = key != null ? key : (who.pk || who.id || 0), h = DS.hash2(seed | 0, 97, (who.type || '').length * 13 + 5);
  return L[Math.floor(h * L.length) % L.length];
};
DS.ultAwake = function (who) { return !!who && DS.pL(who) >= DS.ULT.at; };
DS.ultOf = function (who, key) { return DS.ultAwake(who) ? DS.ultBorn(who, key) : null; };

DS.ultKey = function (s, who) { var h = s && s.chars && s.chars[s.hero]; return h && who && h.ps === who ? (who.pk || 7000 + (+h.pid || +h.id || 0)) : null; };      // 대장의 사람 줄은 번호가 없다 — banner.js 의 cmdSpec 과 같은 씨앗
DS.STAR_NAME = ['', '별 하나', '별 둘', '별 셋'];
DS.vetNext = function (x) { x = +x || 0; var r = DS.vetRank(x), nx = DS.VET[r + 1]; if (nx) return { name: nx.name, at: nx.at, from: DS.VET[r].at }; var st = DS.vetStars(x), S = DS.ULT.stars; return st < S.length ? { name: DS.STAR_NAME[st + 1], at: S[st], from: st ? S[st - 1] : DS.VET[r].at } : null; };
DS.ultPow = function (who) { var U = DS.ULT, x = who ? DS.pL(who) : 0, st = DS.vetStars(x), v = 0; (U.vetP || []).forEach(function (q) { if (x >= q[0]) v += q[1]; }); return 1 + U.starP * st + v + (U.gradeP[Math.max(0, Math.min(5, Math.round(+(who && who.g) || 1)))] || 0); };      // r36: 용사 · 불멸에 오를 때마다 +15%
DS.ultRate = function (who) { return 1 + DS.ULT.starR * DS.pStars(who); };
(DS.UNIT_KEYS = DS.UNIT_KEYS || []).push('ult', 'ultP', 'ultR');



DS.ULT.unlock = 3; DS.ULT.vetP = [[41, 0.15], [71, 0.15]]; DS.ULT.cost = 400;      // r42: 맹주의 개인 5단(L41) · 8단(L71)에 +15%씩
DS.ULT.at = 41; DS.ULT.stars = [81, 91, 100];      // r42: 별은 9단 · 10단 · L100
DS.ULT.autoGap = 3;      // 2.2.7: 자동 전투가 스스로 쓰는 필살기는 우리 편 전체에서 3초에 하나 (engine.js P.ultSelf)
DS.ULT.charge = 40;      // r36: 부대에 필살기가 하나뿐이다 — 맹주의 게이지는 60초 → 40초에 찬다 (봇: 옛 가주·가솔 필살기를 잃은 몫을 일부 메운다)
DS.ultHeroWho = function (s) { var ch = s && s.chars && s.chars[s.hero]; return ch && !ch.vac && ch.ps ? ch.ps : null; };
DS.ultOpen = function (s) { return !!(DS.BAL && DS.BAL.ult !== false && s); };      // 2.1.0: 시나리오가 아니라 사람마다 개인 5단에 깨어난다 (DS.ultAwake)
DS.ultOpts = function (s) {      // 맹주 가문 병과의 필살기 셋 (합일한 큰 가문은 묶인 세 병과에서 하나씩 — 사람 번호로 고정)
  var ch = s && s.chars && s.chars[s.hero]; if (!ch || !DS.CLASSES[ch.cls]) return [];
  var C = DS.CLASSES[ch.cls], own = function (c) { return Object.keys(DS.ULTS).filter(function (k) { return DS.ULTS[k].cls === c; }); };
  if (!C.master) return own(ch.cls).slice(0, 3);
  var F = DS.FAMILY[C.fam], seed = +(ch.pid || ch.id || 1);
  return (F ? F.members : []).map(function (c, i) { var L = own(c); return L.length ? L[Math.floor(DS.hash2(seed, 31 + i, 7) * L.length) % L.length] : null; }).filter(Boolean).slice(0, 3);
};



DS.ultInnatePool = function (s, who) {
  var ch = s && s.chars && s.chars[s.hero]; if (!ch || !DS.CLASSES[ch.cls]) return [];
  var C = DS.CLASSES[ch.cls], cl = C.master && DS.FAMILY[C.fam] ? DS.FAMILY[C.fam].members : [ch.cls], out = [], k;
  for (k in DS.ULTS) if (DS.ULTS[k].cls && cl.indexOf(DS.ULTS[k].cls) >= 0) out.push(k);
  var pk = who && DS.mercPersona ? (DS.mercPersona(who) || {}).key : null;
  for (k in DS.ULTS) if (pk && DS.ULTS[k].pk === pk) out.push(k);
  return out;
};
DS.ultRoll = function (s, who) {
  var L = DS.ultInnatePool(s, who); if (!L.length) return null;
  var ch = s.chars[s.hero], sd = (+s.us || 0) || (s.eg && +s.eg.seed) || (DS.egSeed ? DS.egSeed(s) : 1) || 1, pid = +(ch.pid || who.pk || who.id || ch.id || 1);
  return L[Math.floor(DS.hash2((pid * 2654435761 + sd) | 0, 331, 17) * L.length) % L.length];
};
DS.ultInnate = function (s) {      // 맹주가 타고난 필살기 (깨어나기 전에도 무엇인지는 보인다)
  var p = DS.ultHeroWho(s); if (!p || !(DS.BAL && DS.BAL.ult !== false)) return null;
  if (p.ul && DS.SK_ALIAS[p.ul]) p.ul = DS.skAlias(p.ul);      // 2.2.5
  if (p.ul && DS.ULTS[p.ul]) return p.ul;
  var id = DS.ultRoll(s, p);
  if (id && DS.ultOpen(s) && DS.ultAwake(p)) { p.ul = id; p.ulr = 1; }      // 2.1.0: 맹주도 개인 5단에 깨어난다      // 깨어난 뒤에야 적는다 (ultSpec 은 ps.ul 만 본다 — 깨어나기 전에 싸움에 나가지 않게). 굴림은 결정적이라 그 전에 보여 준 것과 같다. ulr: 굴려서 정해진 것 (1.3.0 에서 고른 것에는 없다)
  return id;
};
DS.heroUlt = function (s) { var p = DS.ultHeroWho(s); return DS.ultOpen(s) && DS.ultAwake(p) ? DS.ultInnate(s) : null; };
DS.ultNeedPick = function () { return false; };
DS.ultFor = function (s, who) { if (!who) return null; var hp = DS.ultHeroWho(s), id; if (hp && who === hp) id = hp.ul && DS.ULTS[hp.ul] ? hp.ul : DS.ultRoll(s, hp); else id = DS.ultBorn(who); return DS.ultUp ? DS.ultUp(id, DS.pL(who)) : id; };      // 2.2.9: 8단부터 윗길 필살기      // 2.1.0: 그 사람이 타고난 필살기 (깨어나기 전에도)      // r38: 고르기는 없다 (봇·옛 호출이 부른다)
DS.ultNeedReveal = function (s) { var p = DS.ultHeroWho(s); return !!(p && DS.heroUlt(s) && !p.ulw && p.ulr); };      // 1.3.0 에서 고른 것(ulr 없음)은 이미 아는 것 — 깨어남 창을 띄우지 않는다
DS.ultRevealed = function (s) { var p = DS.ultHeroWho(s); if (p) p.ulw = 1; };
DS.ultCost = function (s) { var ch = s && s.chars && s.chars[s.hero]; return DS.ULT.cost * Math.max(1, ch ? DS.tierOfL(ch.L) : 1); };
DS.ultPick = function (s, id) { var p = DS.ultHeroWho(s); if (!p || !DS.ultOpen(s) || DS.ultOpts(s).indexOf(id) < 0 && id !== p.ul) return false; p.ul = id; return true; };      // r38: 화면에서는 더 부르지 않는다 (옛 시험 도구용)
DS.ultSpec = function (u, who, hero, cmd) { if (who && who.ul && DS.SK_ALIAS[who.ul]) who.ul = DS.skAlias(who.ul); var id = !(DS.BAL && DS.BAL.ult !== false) || !who || !DS.ultAwake(who) ? null : hero ? (who.ul && DS.ULTS[who.ul] ? who.ul : null) : cmd ? DS.ultOf(who) : null; if (id && DS.ultUp) id = DS.ultUp(id, DS.pL(who)); u.ult = id; u.ultP = id ? DS.ultPow(who) : 1; u.ultR = id ? DS.ultRate(who) : 1; return u; };      // 2.1.0: 가주(지휘하는 사람)는 누구나 제 필살기 — 쓰는 것은 조작하는 사람만 (game.js 단추 · 엔진은 스스로 쓰지 않는다)
DS.mercKind = function (m) { return DS.GRADES[m.g].name + ' ' + DS.MERCS[m.type].name; };






DS.isSb = function (m) { return !!m && !m.h && !m.o; };      // 막사의 사람
DS.isKin = function (m) { return !!m && !m.h && !m.sb && !!m.o; };
DS.barracks = function (save) { return (save.mercs || []).filter(function (m) { return !m.h && !m.o; }); };      // 막사 (모두)

DS.sbOf = function (save, chId) {
  var ch = save && save.chars && save.chars[chId]; if (!ch || ch.id === +save.hero || !DS.sbFits) return [];
  return DS.barracks(save).filter(function (m) { return DS.sbFits(ch, m); }).sort(function (a, b) { return (b.g || 0) - (a.g || 0) || DS.pL(b) - DS.pL(a) || a.id - b.id; });
};
DS.kinOf = function (save) { return (save.mercs || []).filter(function (m) { return m.o && !m.h && !m.sb; }); };
DS.mercsOf = function (save, chId) { return (save.mercs || []).filter(function (m) { return m.o === chId && !m.h && !m.sb; }); };

DS.lineOf = function (save, m) {
  if (!m) return false;
  var P = save && save.lin && save.lin.P, p = m.pid && P ? P[m.pid] : null;
  var h = save.chars && save.chars[save.hero], hp = h && h.pid && P && P[h.pid], sp = !!(p && p.m === m.id && hp && hp.sp && hp.sp === p.id);
  if (sp) return true;      // 2.2.7: 맹주의 배우자는 옛 맹주 가문 사람이어도 맹주 집 사람 (막사에서 혼인해 온 이가 가문원 자리에 있는데 「핏줄 밖」으로 보이던 것)
  if (p && p.m === m.id && p.hx) return false;      // 2.2.1: 옛 맹주 가문 사람 (P.hx = 그 가문 번호) — 맹주 집 사람이 아니다 (막사 · 그 가문의 병과)
  if (m.kn) return true;
  if (!p || p.m !== m.id) return false;
  return !!((p.hb && !p.ad) || p.hand);
};

DS.mercTidy = function (save, raw) {      // raw: 저장 다듬기의 앞쪽(가계도를 고치기 전) — 성 맞추기는 건너뛴다
  var n = 0, hid = +save.hero, bear = {};
  save.mercs.forEach(function (m) {
    if (m.o && !save.chars[m.o]) { m.o = 0; delete m.h; n++; }
    if (m.h && (!m.o || m.o === hid)) { delete m.h; if (m.o === hid && !DS.lineOf(save, m)) { if (DS.sbNc) DS.sbNc(save, m, save.chars[hid]); m.o = 0; m.sb = 1; } n++; }      // 맹주 가문의 깃발은 맹주가 든다
    if (m.h) { m.h = 1; if (bear[m.o]) { if (DS.sbNc) DS.sbNc(save, m, save.chars[m.o]); delete m.h; m.o = 0; m.sb = 1; n++; } else { bear[m.o] = 1; delete m.sb; } }      // 한 깃발에 든 사람은 하나 (앞의 줄이 남는다 — 나머지는 막사로)
  });
  save.mercs.forEach(function (m) {
    if (m.h) return;
    if (!m.sb && m.o === hid) return;      // 가문원
    if (DS.lineOf(save, m) && !m.sb) { m.o = hid; n++; return; }      // 맹주 집 사람은 맹주 가문의 가문원으로
    if (m.sb && !m.o) { m.sb = 1; if (DS.sbNc && !m.nc && !m.cast) DS.sbNc(save, m, null); return; }      // 막사 (2.2.0: 병과는 꼭 하나 — DS.sbNc)
    if (m.o) n++; if (DS.sbNc && !m.nc && !m.cast) DS.sbNc(save, m, m.o ? save.chars[m.o] : null); m.o = 0; m.sb = 1;      // 그 밖의 사람은 막사로
  });
  if (DS.partySync) DS.partySync(save);
  if (!raw && DS.surSync) DS.surSync(save);      // 2.15.1: 자리가 바뀌면 성도 그 가문의 이름을 따른다 (lineage.js)
  return n;
};
DS.popOf = function (save, chId) { return DS.mercsOf(save, chId).length; };
DS.reserve = function (save) { return (save.mercs || []).filter(function (m) { return !m.o; }); };      // 막사 (DS.barracks 와 같다 — 옛 이름)






DS.SORTIE_N = function () { return Math.max(0, (DS.PARTY_MAX || 3) - 1); };
DS.sortieHold = DS.sortieHold || null;
DS.sortieCands = function (save) {      // 출전할 수 있는 가주의 가문 (맹주 가문 밖 · 가주가 서 있다)
  if (!save || !save.chars) return [];
  var hid = +save.hero;
  return DS.charList(save).filter(function (ch) { return ch.id !== hid && !ch.down && !ch.vac && !!(DS.bearer && DS.bearer(save, ch, 1)); });
};
DS.SORTIE_GAP = 5;      // 2.6.1: 뒤를 이은 가주가 쉬는 가주보다 이만큼(레벨) 처지면 출전 자리를 내준다
DS.sortiePow = function (save, ch) { var p = 0; try { p = DS.cardPower ? DS.cardPower(save, ch) : 0; } catch (x) { p = 0; } return p || (ch ? ch.L : 0); };
DS.sortieRank = function (save, list) { return (list || DS.sortieCands(save)).slice().sort(function (a, b) { return DS.sortiePow(save, b) - DS.sortiePow(save, a) || DS.houseOrd(a, b); }); };
function sortieWho(save, ch) { var b = DS.bearer ? DS.bearer(save, ch, 1) : null; return b ? (b.ttl || b.n || DS.flagName(ch.cls)) : DS.flagName(ch.cls); }
DS.sortieFix = function (save) {
  if (!save || !save.chars) return [];
  if (DS.sortieHold && DS.sortieHold()) return (save.sortie || []).map(function (e) { return e.h; });
  if (ascCh(save, save.hero)) { save.sortie = []; delete save.sortieGap; delete save.sortieBack; return []; }      // 7.4.0: 11단 맹주는 혼자
  var fresh = !Array.isArray(save.sortie), cur = fresh ? [] : save.sortie, cands = DS.sortieCands(save), ok = {}, keep = [], gone = [], N = DS.SORTIE_N(), heirs = [];
  cands.forEach(function (ch) { ok[ch.id] = ch; });
  var inCur = {}, benchL = 0; cur.forEach(function (e) { if (e) inCur[e.h] = 1; });
  cands.forEach(function (ch) { if (!inCur[ch.id]) benchL = Math.max(benchL, DS.pL(DS.bearer(save, ch, 1))); });      // 쉬는 가주 가운데 가장 높은 레벨
  cur.forEach(function (e) {
    var ch = e && ok[e.h], b = ch && DS.bearer(save, ch, 1);


    if (ch && b && keep.length < N && keep.every(function (k) { return k.h !== ch.id; })) {
      if (e.m && e.m !== b.id) { if (DS.pL(b) + DS.SORTIE_GAP <= benchL) { gone.push(e); return; } heirs.push({ out: e.n || '', in: sortieWho(save, ch), h: ch.id, why: 'heir' }); }
      keep.push({ h: ch.id, m: b.id }); return;
    }

    var vch = e && save.chars[e.h];
    if (vch && e.h !== +save.hero && !vch.down && DS.vacant && DS.vacant(save, vch) && DS.sbOf && DS.sbOf(save, vch.id).length && keep.length < N && keep.every(function (k) { return k.h !== vch.id; })) { keep.push({ h: vch.id, m: e.m || 0, n: e.n || '', wait: 1 }); return; }
    if (e && save.chars[e.h] && e.h !== +save.hero) gone.push(e);      // 맹주가 된 가문은 소식 없이 빠진다
  });
  var asc1 = keep.filter(function (k) { return !k.wait && ascCh(save, k.h); }).sort(function (a, b) { return DS.sortiePow(save, save.chars[b.h]) - DS.sortiePow(save, save.chars[a.h]); })[0];
  if (asc1) { if (!save.sortieBack && keep.length > 1) save.sortieBack = { h: keep.filter(function (k) { return !ascCh(save, k.h); }).map(function (k) { return k.h; }), g: 0 }; save.sortie = [{ h: asc1.h, m: asc1.m, n: sortieWho(save, save.chars[asc1.h]) }]; return [asc1.h]; }      // 7.4.0: 고른 11단은 혼자
  delete save.sortieBack;
  var news = heirs.filter(function (n) { return n.out && n.out !== n.in; }), left = DS.sortieRank(save, cands.filter(function (ch) { return !ascCh(save, ch.id) && keep.every(function (k) { return k.h !== ch.id; }); }));

  var gap = fresh ? 0 : Math.max(0, Math.min(N - keep.length, Math.round(+save.sortieGap || 0))), want = N - gap;
  if (gap > 0) save.sortieGap = gap; else delete save.sortieGap;
  while (keep.length < want && left.length) {
    var ch = left.shift(), b = DS.bearer(save, ch, 1); keep.push({ h: ch.id, m: b.id });
    if (fresh) continue;
    var g = gone.shift(), gch = g && save.chars[g.h], vac = gch && !(DS.bearer && DS.bearer(save, gch, 1));
    news.push({ out: g ? (g.n || (gch ? DS.flagName(gch.cls) : '')) : '', in: sortieWho(save, ch), h: ch.id, why: !g ? 'new' : vac ? 'vac' : 'down' });
  }
  keep.forEach(function (k) { var ch = save.chars[k.h]; if (k.wait) delete k.wait; else k.n = sortieWho(save, ch); });      // 이름 (빠질 때의 소식에 쓴다 — 맡아 둔 자리는 떠난 가주의 이름 그대로)
  save.sortie = keep;
  if (news.length) save.sortieNews = (save.sortieNews || []).concat(news).slice(-6);
  return keep.map(function (k) { return k.h; });
};
DS.sortieNewsText = function (save) {      // 화면: 저절로 채운 출전 소식 한 줄 (읽으면 비운다)
  var l = save && save.sortieNews; if (!l || !l.length) return '';
  delete save.sortieNews;
  return l.map(function (n) { return n.out ? n.out + ' 대신 ' + n.in + ' 출전' : n.in + ' 출전'; }).join(' · ');
};



function ascCh(save, id) { var ch = save.chars[id], w = !ch || ch.down || ch.vac ? null : +id === +save.hero ? ch.ps : DS.bearer ? DS.bearer(save, ch, 1) : null; return !!(w && DS.ascOk(w)); }
DS.ascHouse = function (save, id) { return !!(save && save.chars) && ascCh(save, id); };
DS.ascSolo = function (save) {      // 혼자 나가는 11단의 가문 번호 (없으면 0)
  if (!save || !save.chars) return 0;
  if (ascCh(save, save.hero)) return +save.hero;
  var l = (Array.isArray(save.sortie) ? save.sortie : []).filter(function (e) { return e && ascCh(save, e.h); });
  return l.length ? +l[0].h : 0;
};
DS.kinFight = function (save, id) { return DS.ascSolo(save) ? [] : DS.mercsOf(save, id).filter(function (m) { return !DS.ascOk(m); }); };      // 함께 싸우는 가문원 (물러난 11단은 곁따르지 않는다)
DS.sortieOn = function (save, id) { return (save.sortie || []).some(function (e) { return e.h === +id; }); };

DS.sortieSet = function (save, ids) {
  var N = DS.SORTIE_N(), cands = DS.sortieCands(save), out = [];
  (ids || []).forEach(function (id) { var ch = cands.filter(function (c) { return c.id === +id; })[0]; if (ch && out.length < N && out.every(function (e) { return e.h !== ch.id; })) out.push({ h: ch.id, m: DS.bearer(save, ch, 1).id }); });
  save.sortie = out;
  var hold = DS.sortieHold; DS.sortieHold = null;
  try { DS.sortieFix(save); } finally { DS.sortieHold = hold; }
  delete save.sortieNews;
  if (DS.partySync) DS.partySync(save);
  return save.sortie.map(function (e) { return e.h; });
};


DS.sortieToggle = function (save, id) {
  id = +id; var on = DS.sortieOn(save, id), cur = (save.sortie || []).map(function (e) { return e.h; }), ch = save.chars[id], N = DS.SORTIE_N();
  if (ascCh(save, save.hero)) return { ok: false, why: '11단은 혼자 나간다. 맹주가 11단이라 다른 가주는 쉰다' };
  var solo = DS.ascSolo(save), back = save.sortieBack;
  if (solo && (id === +save.hero || on)) {      // 11단이 쉬고 맹주와 앞의 출전이 돌아온다
    delete save.sortieBack; if (back && back.g > 0) save.sortieGap = back.g; else delete save.sortieGap;
    DS.sortieSet(save, back && Array.isArray(back.h) ? back.h : []);
    return { ok: true, in: '맹주', out: sortieWho(save, save.chars[solo]) };
  }
  if (!ch || id === +save.hero) return { ok: false, why: '맹주는 늘 출전한다' };
  if (DS.sortieCands(save).indexOf(ch) >= 0 && (solo || ascCh(save, id))) {
    if (ascCh(save, id)) {
      var bk = solo ? back : { h: cur, g: Math.max(0, Math.round(+save.sortieGap || 0)) };
      delete save.sortieGap; if (bk) save.sortieBack = bk;
      DS.sortieSet(save, [id]);
      return { ok: true, in: sortieWho(save, ch), out: '', solo: true };
    }
    delete save.sortieBack; save.sortieGap = Math.max(0, N - 1);      // 11단 대신 다른 가주: 맹주와 그 가주가 나간다
    DS.sortieSet(save, [id]);
    return { ok: true, in: '맹주, ' + sortieWho(save, ch), out: sortieWho(save, save.chars[solo]) };
  }
  if (on) {
    save.sortieGap = Math.min(N, Math.max(0, Math.round(+save.sortieGap || 0)) + 1);
    DS.sortieSet(save, cur.filter(function (h) { return h !== id; }));
    return { ok: true, out: sortieWho(save, ch), in: '', n: save.sortie.length, N: N };
  }
  if (DS.sortieCands(save).indexOf(ch) < 0) return { ok: false, why: '가주가 없는 가문은 나가지 못한다' };
  if (cur.length >= N) return { ok: false, why: '출전 자리가 찼다. 나간 가주를 먼저 쉬게 한다' };
  save.sortieGap = Math.max(0, Math.round(+save.sortieGap || 0) - 1);
  DS.sortieSet(save, cur.concat([id]));
  return { ok: true, in: sortieWho(save, ch), out: '', n: save.sortie.length, N: N };
};


DS.partyIds = function (save) {
  if (!save || !save.chars) return [];
  var hid = +save.hero, so = DS.sortieFix(save);
  var list = DS.charList(save).filter(function (ch) { return !ch.down && !ch.vac && (ch.id === hid ? !!ch.ps : so.indexOf(ch.id) >= 0 && !!(DS.bearer && DS.bearer(save, ch, 1))); });
  var solo = DS.ascSolo(save); if (solo && list.some(function (ch) { return ch.id === solo; })) return [solo];      // 7.4.0: 11단은 혼자
  return list.sort(function (a, b) { return (b.id === hid) - (a.id === hid) || DS.houseOrd(a, b); }).map(function (ch) { return ch.id; });
};
DS.partyOrder = function (save, ids) {      // 2.2.3: 아무 가문 번호 목록이나 같은 차례로 (맹주 → DS.houseOrd). 싸움 중에 쓰러진 가문도 빼지 않는다 (칩 줄 · 결과 창)
  var hid = +save.hero;
  return (ids || []).filter(function (id, i, a) { return save.chars[id] && a.indexOf(id) === i; }).sort(function (a, b) { return (+b === hid) - (+a === hid) || DS.houseOrd(save.chars[a], save.chars[b]); });
};
DS.partySync = function (save) {
  if (!save || !save.chars) return [];
  var ids = DS.partyIds(save); if (!ids.length && save.chars[save.hero]) ids = [+save.hero];      // 맹주 자리가 비었을 때(후계 의식 전)도 목록은 비지 않게
  save.party = ids;
  return ids;
};
DS.sortieNames = function (save) { return (DS.partySync(save) || []).map(function (id) { var ch = save.chars[id]; return !ch ? '' : ch.id === +save.hero ? DS.charName(ch) : sortieWho(save, ch); }).filter(Boolean).join(', '); };
DS.benched = function (save) { var p = save.party || []; return DS.sortieCands(save).filter(function (ch) { return p.indexOf(ch.id) < 0; }); };      // 2.2.8: 쉬는 가주의 가문
DS.vacant = function (save, ch) { return !!ch && ch.id !== +save.hero && !(DS.bearer && DS.bearer(save, ch, 1)); };      // 빈 가문: 가주가 없다 (막사에 같은 병과가 있으면 곧 선다)

DS.pickMercName = function (save, rnd, sx, sur) {
  if (DS.knMake) return DS.knMake(sur || '', sx === 'f' ? 'f' : 'm', rnd || Math.random, DS.knUsed(save));      // 2.25.0: 한국식 성 + 이름 (kname.js)
  var used = {}, r = rnd || Math.random;
  (save.mercs || []).forEach(function (m) { if (m.n) used[m.n] = 1; });
  (save.fallen || []).forEach(function (f) { if (f && f.n) used[f.n] = 1; });
  var free = DS.MERC_NAMES.filter(function (n) { return !used[n]; }), pool = free.length ? free : DS.MERC_NAMES;
  return pool[Math.floor(r() * pool.length)];
};
DS.addMerc = function (save, type, g, owner) {
  var keys = Object.keys(DS.TRAITS), r = Math.random;
  var sx = r() < 0.5 ? 'm' : 'f', m = { id: save.mnid++, type: type, g: g, o: owner || 0, hp: 1, sx: sx, n: DS.pickMercName(save, r, sx), v: Math.floor(r() * 4), t: keys[Math.floor(r() * keys.length)], L: DS.recruitL ? DS.recruitL(save, g) : 1, exp: 0, k: 0, b: 0 };      // r42: 개인 레벨 (부대 평균보다 조금 아래)
  var qk = DS.rollQuirk(type, r); if (qk) m.q = qk;      // 버릇(둘째 특성): 있을 때만 칸이 생긴다
  save.mercs.push(m);
  return m;
};
DS.rollQuirk = function (type, rnd) {
  var r = rnd || Math.random; if (!(r() < DS.QUIRK_P)) return null;
  var list = Object.keys(DS.QUIRKS).filter(function (q) { return DS.quirkFits(type, q); });
  return list.length ? list[Math.floor(r() * list.length)] : null;
};
DS.loseMerc = function (save, id) { for (var i = 0; i < save.mercs.length; i++) if (save.mercs[i].id === id) return save.mercs.splice(i, 1)[0]; return null; };


DS.mercPower = function (ch, m) {
  if (!ch || !m || !DS.MERCS[m.type]) return 0;
  var u = DS.mercSpec(ch, m), L = ch.L;
  var eA = 9 + 0.86 * L, eD = 4 + 0.75 * L, eR = 2 + 0.4 * L;      // 그 레벨 잡몹의 대략적인 공격·방어·마방
  var D = u.def * 0.7 + u.res * 0.3;
  var live = u.hp / Math.max(eA * 0.15, eA - D * 0.5) * (u.trait === 'survivor' ? 1.15 : 1) * (1 + (u.drain || 0));
  var n = u.passive === 'twin' ? 2 : 1, raw = u.atk * (u.basic || 1) * (n > 1 ? 0.65 : 1), blk = (u.dtype === 'phys' ? eD : eR) * 0.5;
  var hit = n * Math.max(raw * 0.15, raw - blk) * (1 + (u.crit || 0.06) * 0.5) * (u.trait === 'brave' ? 1.05 : 1);
  var reach = 1 + 0.07 * Math.min(4, u.rng[1] - 1);                // 멀리 닿는 값
  var sup = u.heal ? u.atk * u.heal * 0.5 : 0;                     // 치유는 주는 피해로 쳐서 조금
  var big = DS.mercPop(m) > 1 ? 1.6 : 1;                           // 한 몸에 모인 능력의 값: 큰 용병 하나 ≈ 같은 등급 보통 용병 둘 (자동 전투로 잰 값)
  return Math.round(Math.sqrt(live * (hit * reach * u.spd / 10 + sup)) * 10 * big);
};


DS.gradeRoll = function (rnd, cut5) {
  var w = [0], sum = 0, i, r, acc = 0;
  for (i = 1; i <= 5; i++) { w[i] = Math.max(0, +DS.GRADES[i].p || 0); if (i === 5 && cut5 > 0) w[i] = Math.max(0, w[i] - cut5); sum += w[i]; }
  if (!(sum > 0)) return 1;
  r = rnd() * sum;
  for (i = 5; i >= 1; i--) { acc += w[i]; if (w[i] > 0 && r < acc) return i; }
  return 1;
};
DS.rollPerson = function (save, rnd, minG, type) {
  rnd = rnd || Math.random;
  var g = DS.gradeRoll(rnd);
  if (minG && g < minG) g = minG;
  if (!type) { var hc = save.chars[save.hero], cls = hc ? hc.cls : 'inf'; type = DS.heroType(cls); }
  return DS.addMerc(save, type, g, 0);
};
DS.pullMerc = function (save, rnd, minG) { var pity = save.pity; var m = DS.rollPerson(save, rnd, minG); save.pity = pity; return m; };      // 옛 이름 (봇·옛 호출)






DS.HOUSE_OPEN = { w: 3, pity: 2 };
DS.heroType = function (cls) { var C = DS.CLASSES[cls], k = C && C.master && DS.FAMILY[C.fam] ? DS.FAMILY[C.fam].members[0] : cls, t = DS.CAST_KIND && DS.CAST_KIND[k]; return t && DS.MERCS[t] ? t : DS.baseMercTypes(k)[0]; };
DS.barFull = function (save) { return DS.barracks(save).length >= (DS.MERC_MAX || 50); };
DS.heroRoom = function (save) {
  var full = DS.barFull(save);
  return DS.charList(save).filter(function (ch) { return !full || DS.vacant(save, ch); });
};
DS.closedCls = function (save) {      // 닫힌 가문의 병과 (병과 차례 그대로)
  return Object.keys(DS.CLASSES).filter(function (k) { var C = DS.CLASSES[k], F = DS.FAMILY[C.fam]; return !C.master && !DS.hasClass(save, k) && !(F && DS.hasClass(save, F.master)) && !(DS.fzShut && DS.fzShut(save, k)); });      // 2.2.9: 합일로 잠든 가문은 이번 세대에는 열리지 않는다
};

DS.openOdds = function (save) {
  var shut = DS.closedCls(save).length; if (!shut) return 0;
  if ((+save.hpity || 0) >= DS.HOUSE_OPEN.pity) return 1;
  var w = shut * DS.HOUSE_OPEN.w; return w / (w + DS.heroRoom(save).length);
};
DS.openSure = function (save) { return DS.closedCls(save).length ? Math.max(1, DS.HOUSE_OPEN.pity + 1 - (+save.hpity || 0)) : 0; };
DS.recruitWhy = function (save) {
  if (!DS.heroRoom(save).length && !DS.closedCls(save).length) return '막사가 가득 찼다 (' + (DS.MERC_MAX || 50) + '명). 방출하면 자리가 난다';
  return '';
};

DS.houseOpen = function (save, cls, m, g, empty) {
  if (!DS.CLASSES[cls] || DS.closedCls(save).indexOf(cls) < 0) return null;
  var woke = DS.fzWoke && DS.fzWoke(save, cls) ? save.fzShut[cls] : null;      // 2.2.9: 지난 세대에 합일로 잠들었던 가문이 다시 열린다
  m = m || DS.addMerc(save, DS.heroType(cls), g || 3, 0);
  var ch = DS.addChar(save, cls, DS.pL(m), '');
  if (empty) ch.w = ch.a = null;      // 장비를 가방으로 옮기지 않는다. 이미 열린 자리와 맹주의 장비는 그대로 둔다.
  m.nc = cls; m.o = ch.id; m.h = 1; delete m.sb; ch.Ls = ch.L; ch.op = 1;      // op: 영웅관에서 연 가문 (보이는 표시만)
  if (woke) { ch.reop = { g: DS.genNow(save), from: woke.g, n: woke.n || '', rep: woke.rep || '', early: woke.early ? 1 : 0 }; delete save.fzShut[cls]; }
  if (DS.nfGive) DS.nfGive(m);
  if (DS.mercTidy) DS.mercTidy(save);
  return ch;
};
DS.recruitHero = function (save, rnd, opt) {
  rnd = rnd || Math.random; opt = opt || {};
  var room = DS.heroRoom(save), shut = opt.ch ? [] : DS.closedCls(save); if (!room.length && !shut.length) return null;
  var g = DS.gradeRoll(rnd, opt.cut5 || 0);
  var PG = DS.PITY_G || 5;
  save.pity = (save.pity || 0) + 1;
  if (save.pity >= DS.PITY && g < PG) g = PG;
  if (opt.minG && g < opt.minG) g = opt.minG;
  if (g >= PG) save.pity = 0;
  var ch = null, nc = null;
  if (opt.ch && room.indexOf(opt.ch) >= 0) ch = opt.ch;
  else if (opt.cls && shut.indexOf(opt.cls) >= 0) nc = opt.cls;
  else {
    var W = DS.HOUSE_OPEN.w, sure = shut.length && (+save.hpity || 0) >= DS.HOUSE_OPEN.pity, nr = sure ? 0 : room.length, x = rnd() * (nr + shut.length * W);
    if (x < nr) ch = room[Math.floor(x) % room.length];
    else nc = shut[Math.floor((x - nr) / W) % shut.length];
  }
  if (shut.length && !opt.ch) save.hpity = nc ? 0 : (+save.hpity || 0) + 1;
  if (nc) {
    var mo = DS.addMerc(save, DS.heroType(nc), g, 0), hc = DS.houseOpen(save, nc, mo, g, true);
    return { m: mo, ch: hc, role: 'open', g: g, reopen: hc && hc.reop ? hc.reop : null };
  }
  var vac = DS.vacant(save, ch);
  var cls = DS.CLASSES[ch.cls].master && DS.FAMILY[DS.CLASSES[ch.cls].fam] ? DS.FAMILY[DS.CLASSES[ch.cls].fam].members[0] : ch.cls;
  var m = DS.addMerc(save, DS.heroType(ch.cls), g, ch.id);
  m.nc = cls;
  if (vac) { m.h = 1; ch.Ls = ch.L; if (DS.nfGive) DS.nfGive(m); } else { m.o = 0; m.sb = 1; }      // 새 가주는 제 레벨 그대로 (가문 줄의 옛 값을 받지 않는다)
  if (DS.mercTidy) DS.mercTidy(save);
  return { m: m, ch: ch, role: vac ? 'bear' : 'sb', g: g };
};

function rhNow(s) { try { return DS.calNow ? DS.calNow(s).t : Math.max(0, +s.time || 0); } catch (e) { return 0; } }
function rhOf(s) { var r = s.rh; if (!r || typeof r !== 'object' || Array.isArray(r)) r = s.rh = { h: 0, t: rhNow(s) }; if (!(r.h >= 0)) r.h = 0; if (!(r.t >= 0)) r.t = rhNow(s); return r; }
DS.recruitHeat = function (s) {
  var r = rhOf(s), t = rhNow(s), q = ((DS.AGE && DS.AGE.year) || 600) / 4;
  if (t > r.t) { r.h = Math.max(0, r.h - (t - r.t) / q * DS.RECRUIT.ease); r.t = t; } else if (t < r.t) r.t = t;      // 달력이 뒤로 가면(옛 저장) 그 자리부터 다시 잰다
  return r.h;
};


DS.recruitOpenN = function (s) { return (DS.closedCls ? DS.closedCls(s).length : 0) + (DS.bnEmpty ? DS.bnEmpty(s).length : 0); };      // 빈 가문 = 영웅관이 열 수 있는 닫힌 가문 + 가주가 없는 가문(영웅이 오면 곧 가주가 된다). 합일로 잠든 가문은 빼고
DS.recruitEmp = function (s, k) { var e = DS.recruitOpenN(s); if (k > 0 && e > 0 && DS.openOdds && DS.openOdds(s) >= 1) e = Math.max(0, e - Math.min(k, 1)); return (DS.RECRUIT.emp || 1) / Math.max(1, e); };
function rcap(v) { var c = DS.RECRUIT.cap; return c > 0 ? Math.min(c, v) : v; }      // 2.17.0: 값의 끝
DS.recruitBase = function (s) { return rcap(Math.round(DS.mercCost(DS.heroTier(s)) * (DS.RECRUIT.k || 1) * DS.recruitEmp(s, 0) / 10) * 10); };      // 기본값 (열기 없이 · 빈 가문 배율은 넣고)
DS.recruitPrice = function (s, k) { var h = DS.recruitHeat(s) + (k || 0); return rcap(Math.round(DS.mercCost(DS.heroTier(s)) * (DS.RECRUIT.k || 1) * DS.recruitEmp(s, k || 0) * (1 + DS.RECRUIT.step * h) / 10) * 10); };      // 2.2.0: 영웅 값 = 기본값 × RECRUIT.k      // k = 지금부터 몇 번째 뒤
DS.recruitTotal = function (s, n) { var t = 0; for (var i = 0; i < n; i++) t += DS.recruitPrice(s, i); return t; };
DS.recruitPaid = function (s, n) { DS.recruitHeat(s); s.rh.h = Math.min(DS.RECRUIT.max, s.rh.h + (n || 1)); };
DS.recruitEase = function (s) { var h = DS.recruitHeat(s), e = DS.RECRUIT.ease; return h > 0 && e > 0 ? Math.ceil(h / e) : 0; };      // 기본값으로 돌아올 때까지 남은 계절
DS.heroTier = function (save) { var t = 1; DS.charList(save).forEach(function (c) { t = Math.max(t, DS.tierOfL(c.L)); }); (save.mercs || []).forEach(function (m) { t = Math.max(t, DS.tierOfL(DS.pL(m))); }); return t; };


(DS.UNIT_KEYS = DS.UNIT_KEYS || []).push('st', 'quirk', 'basic', 'kite', 'taunt', 'mn');      // 레벨이 오르거나 편성·태세가 바뀔 때 game.js 의 refreshUnits 가 함께 베낄 칸
DS.cmdSpec = function (ch, hero, who) {      // who = 든 사람 (banner.js 의 바깥 겹이 얹는다)
  var c = DS.CLASSES[ch.cls], s = DS.charStats(ch), t = DS.tierOfL(ch.L);
  return {
    id: 'c' + ch.id, side: 'ally', role: 'cmd', ch: ch.id, cls: ch.cls, name: DS.charName(ch), L: ch.L, tier: t,
    look: [ch.cls, t], hp: s.hp, mhp: s.hp, mp: s.mp, mmp: s.mp, atk: s.atk, def: s.def, mag: s.mag, res: s.res,
    spd: s.spd, mv: c.mv, mt: c.mt, rng: s.rng, atkKind: c.atk, dtype: c.dtype, kind: c.kind, tags: c.tags || [],
    basic: c.basic || 1, passive: c.passive, skills: DS.charSkills(ch), drain: s.drain, crit: s.crit, enh: s.enh, hero: !!hero,
    st: ch.st === 'side' ? 'side' : ''      // 용병 태세: 'side' = 곁에, '' = 앞장 (엔진이 읽는다)
  };
};

DS.mercSpec = function (ch, m) {
  var M = DS.MERCS[m.type], mL = m.L != null ? DS.pL(m) : ch.L, t = DS.tierOfL(mL), ref = { cls: ch.cls, L: mL };      // r42: 가솔은 제 레벨로 (가문 병과의 능력치 줄 · 그 단의 기본 장비)
  DS.stdGear(ref, t);
  var s = DS.charStats(ref), main = M.useMag ? s.mag : s.atk, vr = DS.hRank(ch), T = DS.TRAITS[m.t] || {};
  var Q = (m.q && DS.QUIRKS[m.q] && DS.quirkFits(m.type, m.q)) ? DS.QUIRKS[m.q] : {};      // 버릇(둘째 특성)
  var k = DS.GRADES[m.g].mul * DS.hMul(ch) * (DS.mercMatch(ch, m) ? 1.1 : 1) * (mL > 70 ? 0.92 : 1) * (DS.BN && DS.BN.kinK || 1);      // 등급 × 가문 공훈 × 병과 일치 × 2.2.0 가문원 배율
  var Ld = {};      // 2.2.0: 통솔(지휘관 병과의 가솔 버프)은 없어졌다
  var hp = Math.round(s.hp * M.hp * k * (Ld.hp || 1) * (T.hp || 1) * (Q.hp || 1));
  var at = Math.round(main * M.at * k * (Ld.at || 1) * (T.at || 1) * (Q.at || 1));
  var sks = DS.mercSkills(m, mL);      // r42: 종류의 기술을 제 단으로 (3단·5단·7단) + 영웅·전설의 고유 기술 (엔진의 aiMerc 가 aiSkill 을 부르면 쓴다)
  var sp = {
    id: 'm' + m.id, mid: m.id, side: 'ally', role: 'merc', owner: 'c' + ch.id, type: m.type, name: m.n || DS.mercKind(m), L: mL, tier: t, grade: m.g, vet: vr, trait: m.t || null, quirk: Q.name ? m.q : null,
    crit: 0.06 + (T.crit || 0) + (Q.crit || 0),
    look: M.big ? null : [m.type, m.g, m.v || 0], sprite: M.sprite || null, pal: M.pal || null, big: !!M.big,
    hp: hp, mhp: hp, mp: 0, mmp: 0, atk: at, mag: at,
    def: Math.round(s.def * M.df * k * (Ld.def || 1) * (T.def || 1) * (Q.def || 1)), res: Math.round(s.res * M.df * k * (Ld.res || 1) * (T.res || 1)),
    spd: M.spd * (Ld.spd || 1) * (T.spd || 1) * (Q.spd || 1), mv: M.mv * (Q.mv || 1), mt: M.mt, rng: [M.rng[0], M.rng[1] + (Q.rng || 0)],
    atkKind: M.atk, dtype: Q.dtype || M.dtype, kind: M.kind, tags: M.tags || [], passive: M.passive || Q.passive, heal: M.heal || Q.heal || 0,
    basic: Q.basic || 1, drain: Q.drain || 0, skills: sks,
    kite: M.kite || 0, taunt: Math.max(M.taunt || 0, Q.taunt || 0), mn: m.n || ''      // 종류별 고유 행동(엔진이 읽는다: 거리 유지·도발), 이름표에 쓸 용병 이름(그래픽)
  };
  return DS.ultSpec(sp, m, false);      // r36: 가솔은 필살기가 없다 (맹주만)
};

DS.mercOrigin = function (m) {
  if (!m || !DS.MERCS[m.type]) return null;
  var L = DS.MERC_FROM[m.type] || ['haemil'], key = L[Math.floor(DS.hash2(m.id || 0, 31, 5) * L.length) % L.length], O = DS.ORIGIN[key] || { name: key, desc: '' };
  var lo = DS.LORE && DS.LORE.origin && DS.LORE.origin[key];
  return { key: key, name: O.name, desc: (typeof lo === 'string' && lo) || O.desc };
};


DS.partySpecs = function (save) {
  var out = [], kin = [];
  (DS.partySync ? DS.partySync(save) : save.party).forEach(function (id) {
    var ch = save.chars[id]; if (!ch || ch.down || ch.vac) return;
    var who = DS.bearer ? DS.bearer(save, ch) : null; if (DS.bearer && !who) return;
    out.push(DS.partyCmdSpec(save, ch, who));
    DS.kinFight(save, id).forEach(function (m) { kin.push(DS.partyMercSpec(save, ch, m)); });
  });
  return out.concat(kin);
};





DS.KGOLD = { knee: 40, slope: 0.4, from: 20, low: 0.075, lowMin: 0.25, zone: { spire: 0.45, ash: 0.45, end: 0.45, beyond: 0.7, starfall: 0.9 } };      // 5.3.0: 지도 밖은 어려운 만큼 더 준다
DS.killGoldL = function (L) { var K = DS.KGOLD; return L <= K.knee ? L : K.knee + (L - K.knee) * K.slope; };
DS.killGoldLow = function (save, L) {
  var K = DS.KGOLD; if (!save || !DS.partyL) return 1;
  var d = L - Math.min(100, DS.partyL(save)); return d >= 0 ? 1 : Math.max(K.lowMin, 1 + d * K.low);
};
DS.enemySpec = function (type, L, o) {
  o = o || {};
  var B = o.boss ? DS.BOSSES[o.boss] : null, e = DS.ENEMIES[B ? B.like : type], k = L - 1, d = o.diff || 1, bal = DS.BAL;
  var m = (B && B.mul) || {};
  function st(n, g) { return (e.base[n] + e.grow[n] * k) * (m[n] || 1) * g; }
  var hp = Math.round(st('hp', bal.ehp * d) * (o.hm || 1)), am = o.am || 1;      // hm·am: 시나리오별 체력·공격 손잡이 (DS.TUNE_E)
  var u = {
    side: 'enemy', role: B ? 'boss' : 'mob', type: B ? o.boss : type, name: B ? B.name : e.name, title: B ? B.title : '', L: L,
    sprite: B ? B.sprite : e.sprite, pal: B ? B.pal : null, big: !!B,
    hp: hp, mhp: hp, mp: 0, mmp: 0, atk: Math.round(st('atk', bal.eatk * d) * am), mag: Math.round(st('mag', bal.eatk * d) * am),
    def: Math.round(st('def', bal.edef * Math.sqrt(d))), res: Math.round(st('res', bal.edef * Math.sqrt(d))),
    spd: e.spd * (m.spd || 1), mv: (B && B.mv) || e.mv, mt: (B && B.mt) || e.mt, rng: ((B && B.rng) || e.rng).slice(),
    atkKind: (B && B.atk) || e.atk, dtype: (B && B.dtype) || e.dtype || 'phys', kind: (B && B.kind) || e.kind,      // 5.1.0: 보스는 종류(kind) · 걸음(mv)도 제 것으로 (갱도의 굴지기)
    tags: ((B && B.tags) || e.tags || []).slice(), passive: (B && B.passive) || e.passive,
    skills: ((B && (B.sets ? B.sets[Math.max(0, Math.min(B.sets.length - 1, Math.floor((L - 43) / 18)))] : B.skills)) || e.skills || []).slice(), info: B ? B.title : e.info,      // sets: 레벨 구간마다 다른 구성 (갱도지기)
    exp: Math.round((6 + 1.6 * L) * (B ? 8 : 1) * (o.expMul == null ? 1 : o.expMul) * (o.xpK || 1)), gold: Math.round((5 + 1.5 * DS.killGoldL(L)) * (B ? 6 : 1) * (o.expMul == null ? 1 : o.expMul)),
    phase2: B && B.phase2
  };
  var SZ = B ? B.sz : e.sz;      // 2.3.0: 큰 몸 (가로 × 세로 칸) · 격노 · 둘레 기운 · 갈라짐 · 먼저 칠 적
  if (SZ && (SZ[0] > 1 || SZ[1] > 1) && !o.small) { u.fw = SZ[0]; u.fh = SZ[1]; if (DS.BIG_HP) { var bk = DS.BIG_HP[SZ[0] * SZ[1]] || 1; u.hp = u.mhp = Math.round(u.hp * bk); } }
  var EN = B ? B.enr : e.enr; if (EN) u.enr = { th: EN.th || 0.4, atk: EN.atk || 0, spd: EN.spd || 0, add: (EN.add || []).slice(), say: EN.say || '' };
  var AU = (B && B.aura) || (!B && e.aura); if (AU) u.aura = { s: AU.s, r: AU.r || 1, p: AU.p || 0, dur: AU.dur || 3 };
  if (!B && e.split) u.split = { type: e.split.type, n: e.split.n || 2, dL: e.split.dL || 1, hp: e.split.hp || 1 };
  if (!B && e.pri) u.pri = e.pri;
  if (!B && o.zone && o.save && o.save.cleared && (o.save.cleared[DS.KGOLD.from] || o.save.crest)) u.gold = Math.round(u.gold * DS.killGoldLow(o.save, L) * (DS.KGOLD.zone[o.zone] || 1));      // 들판 적만 (시나리오 적은 o.save 가 없다)
  if (o.x != null) { u.x = o.x; u.y = o.y; }
  if (o.grp != null) u.grp = o.grp;
  return u;
};


DS.START_TICKETS = 0;
DS.newSave = function (name, heroCls) {
  var s = {
    v: DS.SAVE_V || 11, lock: {}, name: name || '맹주', nid: 1, chars: {}, party: [], hero: 0, gold: 300,
    items: { herb: 5, mana: 2, endo: 1 }, cleared: {}, visited: { haemil: true },
    gear: {}, mercs: [], mnid: 1, sortie: [], tickets: DS.START_TICKETS, pity: 0, fallen: [],

    zone: 'haemil', pos: null, town: 'haemil', crest: false, pit: 1, pitBest: 0, pitCur: 1, pitV: 2, pitG: 2, kills: 0, time: 0,
    opt: { sfx: true, bgm: true, speed: DS.spdOf(), refill: true }, seen: {}, perk: null, news: [], ver: DS.VERSION || ''
  };
  s.hero = DS.addChar(s, heroCls, 1, s.name).id;
  s.supperCls = heroCls;      // 전민동 첫 저녁. 뒤에 맹주나 병과가 바뀌어도 첫 통화는 그대로다.
  s.chars[s.hero].st = 'side';      // 2.2.0: 맹주를 따르는 가문원은 처음부터 「호위」 (아이는 귀하다 — 부대 판에서 「돌격」으로 바꾼다)
  s.us = 1 + Math.floor(Math.random() * 2147483646);      // r38: 타고난 필살기의 씨앗 (새 판마다 다르게 — 옛 저장은 eg.seed)
  s.bn = 1;      // 4.0: 새 구조 (판정의 근거가 아니라 참고 표시 — 근거는 DS.bnFix 의 불변식)
  if (DS.CAST_KIND) s.chars[s.hero].ps = { type: DS.CAST_KIND[heroCls] || 'm_sword', g: DS.CAST_G || 3, t: DS.heroTrait ? DS.heroTrait(heroCls) : DS.CAST_TRAIT[heroCls] || 'guard', v: 0, L: s.chars[s.hero].L, exp: 0, k: 0, b: 0 };      // r42: 맹주의 개인 레벨      // 대장이라는 사람 한 줄 (1세: 희귀 · 병과 고정 특성)
  return s;
};

DS.addChar = function (save, cls, L, name) {
  var c = DS.CLASSES[cls], lv = Math.max(L, (c.start - 1) * 10 + 1), t = DS.tierOfL(lv), first = !save.hero && !Object.keys(save.chars).length;
  var ch = { id: save.nid++, cls: cls, L: lv, exp: 0, w: null, a: null, mp: 1 };   // mp 는 남은 비율 (깃발 것 — 전투가 끝나도 이어진다)
  if (first || name) { ch.name = name || ''; ch.down = false; ch.hp = 1; }      // hp 는 사람 것 (대장 줄)
  DS.stdGear(ch, Math.max(1, t - 1));
  save.chars[ch.id] = ch;
  if (save.party.indexOf(ch.id) < 0) save.party.push(ch.id);      // 2.2.8: 출전 셋은 DS.partySync 가 다시 맞춘다 (새 가문은 자리가 비었을 때만 나간다)
  return ch;
};
DS.charList = function (save) { return Object.keys(save.chars).map(function (k) { return save.chars[k]; }).sort(function (a, b) { return a.id - b.id; }); };
DS.hasClass = function (save, cls) { return DS.charList(save).some(function (c) { return c.cls === cls; }); };
DS.partyTier = function (save) {
  var t = 0; save.party.forEach(function (id) { var c = save.chars[id]; if (c) t = Math.max(t, DS.tierOfL(c.L)); });
  return t;
};
DS.partyL = function (save) {
  var s = 0, n = 0; save.party.forEach(function (id) { var c = save.chars[id]; if (c) { s += c.L; n++; } });
  return n ? Math.round(s / n) : 1;
};

DS.kit = function (save, o) {
  o = o || {};
  DS.charList(save).forEach(function (c) {
    DS.stdGear(c, Math.max(1, DS.tierOfL(c.L) - (o.gearLag || 0)));
    var ty = DS.baseMercTypes(c.cls);      // 2.2.0: 가솔이 없다 — 가주만 세운다
    if (c.id !== save.hero && DS.bearer && !DS.bearer(save, c)) { var kb = DS.addMerc(save, (DS.CAST_KIND && DS.CAST_KIND[c.cls]) || ty[0], 3, c.id); kb.h = 1; kb.t = null; kb.v = 0; delete kb.q; kb.L = c.L; if (c.L > 70) kb.fz = 1; }      // 빈 깃발에는 시험용 든 사람 (r44: 희귀 — 아홉 집 본인과 같은 등급 배율 ×1.05 · 특성 없음 · 공훈 0)
  });
};





DS.PEXP = { catchCap: 1.5, recruit: { k: 0.9, d: 3 }, kid: 0.8, heir: { kid: 0.5, adopt: 0.25 } };      // 2.2.0: kid 0.5 → 0.8 — 어른이 된 아이는 바로 싸움에 나선다
DS.pL = function (who) { return who ? Math.max(1, Math.min(DS.ascOk(who) ? 110 : 100, Math.round(+who.L || 1))) : 1; };      // 2.28.0: 11단은 110 까지
DS.pCap = function (who) { return DS.ascOk(who) ? 110 : who && (who.fz || +who.L > 70 || who.dx) ? 100 : 70; };      // 2.6.4: dx = 大 가문의 가주 (합일 없이 70 을 넘는다 — DS.daeSync)




DS.houseHead = function (s, ch) { if (!s || !ch) return null; return ch.id === +s.hero ? (ch.vac ? null : ch.ps || null) : (DS.bearer ? DS.bearer(s, ch, 1) : null); };
DS.houseDaeGen = function (s, ch) { return !!(s && ch && (+ch.dae || 0) >= DS.genNow(s)); };      // 이번 세대에 합일한 대표 가문인가 (가주가 70 을 넘을 수 있다)
DS.houseDae = function (s, ch) { if (!s || !ch) return false; var b = DS.houseHead(s, ch); return DS.houseDaeGen(s, ch) || !!(b && (b.fz || +b.L > 70)); };      // 화면 이름에 「大」가 붙는가
DS.daeSync = function (s) {
  if (!s || !s.chars) return;
  var heads = [];
  for (var k in s.chars) { var ch = s.chars[k]; if (!ch) continue; var b = DS.houseHead(s, ch); if (!b) continue; heads.push(b); if (DS.houseDaeGen(s, ch)) b.dx = 1; else delete b.dx; }
  (s.mercs || []).forEach(function (m) { if (m.dx && heads.indexOf(m) < 0) delete m.dx; });
};
DS.daeFix = function (s) {      // 저장 다듬기 + 옛 저장: 잠든 가문 기록(fzShut[].by = 대표 가문의 병과) · 살아 있는 합일 가주(fuG)에서 大 를 되살린다
  if (!s || !s.chars) return;
  var k, list = DS.charList(s);
  list.forEach(function (c) { if (c.dae != null) { var d = Math.round(+c.dae); if (d >= 1) c.dae = d; else delete c.dae; } });
  var z = s.fzShut; if (z && typeof z === 'object' && !Array.isArray(z)) for (k in z) { var e = z[k]; if (!e || !e.by || !(+e.g >= 1)) continue; list.forEach(function (c) { if (c.cls === e.by && !((+c.dae || 0) >= +e.g)) c.dae = Math.round(+e.g); }); }
  list.forEach(function (c) { var b = DS.houseHead(s, c); if (b && b.fz && +b.fuG >= 1 && !((+c.dae || 0) >= +b.fuG)) c.dae = Math.round(+b.fuG); });
  DS.daeSync(s);
};
DS.heroPs = function (s) { var h = s && s.chars && s.chars[s.hero]; return h && !h.vac && h.ps ? h.ps : null; };
DS.whoHouse = function (s, who) {      // 그 사람이 선 가문 (맹주 = 대장 가문, 가주·가솔 = m.o). 막사는 null
  if (!s || !s.chars || !who) return null;
  var h = s.chars[s.hero]; if (h && h.ps === who) return h;
  return who.o && s.chars[who.o] ? s.chars[who.o] : null;
};
DS.pSyncRow = function (ch, b, vac) {      // vac: 맹주 가문이 아닌 빈 가문 — 가주와 함께 레벨·단을 잃는다
  if (!ch) return;
  if (!b) { if (vac) { ch.L = 1; ch.exp = 0; } if (ch.L > 100 || vac) delete ch.tk; if (ch.L > 100 && !ch.tk) ch.L = 100; if (!ch.tk) { delete ch.asU; delete ch.asK; } ch.Ls = ch.L; return; }
  if (b.L == null || !(+b.L >= 1)) { b.L = ch.L; b.exp = +ch.exp || 0; if (ch.L > 70) b.fz = 1; }
  else if (ch.L !== b.L && (ch.Ls == null || ch.L !== ch.Ls)) { b.L = ch.L; b.exp = +ch.exp || 0; if (ch.L > 70) b.fz = 1; }      // 바깥이 가문 줄의 레벨을 바꿨다 → 가주에게
  b.L = DS.pL(b); ch.L = b.L; ch.exp = +b.exp || 0; ch.Ls = ch.L;
  if (DS.ascOk(b)) ch.tk = b.tk; else delete ch.tk;      // 2.28.0: 가문 줄은 11단 가주의 짝을 비춘다
  if (ch.tk && Array.isArray(b.asU)) ch.asU = b.asU.slice(); else delete ch.asU;      // 2.28.3: 하나가 되기 전 세 사람의 필살기
  if (ch.tk && Array.isArray(b.asK)) ch.asK = b.asK.slice(); else delete ch.asK;      // 8.9.82: 선대 맹주에게 이어받은 기술
};
DS.pSync = function (s) {
  if (!s || !s.chars) return s;
  for (var k in s.chars) { var ch = s.chars[k]; if (!ch) continue; var b = DS.bearer ? DS.bearer(s, ch, 1) : null; DS.pSyncRow(ch, b, !b && ch.id !== +s.hero); }
  (s.mercs || []).forEach(function (m) { if (m.L == null || !(+m.L >= 1)) m.L = 1; m.L = DS.pL(m); if (!(+m.exp >= 0)) m.exp = 0; if (m.L > 70) m.fz = 1; });
  if (DS.daeSync) DS.daeSync(s);
  return s;
};


DS.persons = function (s) {
  var out = [], seen = {}; if (!s || !s.chars) return out;
  DS.pSync(s);      // 바깥이 가문 줄의 레벨을 바꿨으면 먼저 가주에게
  var hid = s.hero, party = s.party || [], solo = DS.ascSolo(s);
  DS.charList(s).forEach(function (ch) {
    var hero = ch.id === hid, b = hero ? DS.heroPs(s) : (DS.bearer ? DS.bearer(s, ch, 1) : null);
    var dep = party.indexOf(ch.id) >= 0 && !ch.down && !ch.vac && !!b;
    if (b) { out.push({ who: b, ch: ch, role: hero ? 'hero' : 'bear', dep: dep }); if (!hero) seen[b.id] = 1; }
    DS.mercsOf(s, ch.id).forEach(function (m) { if (seen[m.id]) return; seen[m.id] = 1; out.push({ who: m, ch: ch, role: 'kin', dep: dep && !solo && !DS.ascOk(m) }); });
  });
  DS.barracks(s).forEach(function (m) { if (seen[m.id]) return; seen[m.id] = 1; out.push({ who: m, ch: null, role: 'sb', dep: false }); });      // 막사 (가문에 매이지 않는다)
  (s.mercs || []).forEach(function (m) { if (!seen[m.id]) out.push({ who: m, ch: null, role: 'bench', dep: false }); });
  return out;
};
DS.pAvgL = function (s) { var n = 0, t = 0; DS.persons(s).forEach(function (p) { if (p.dep) { n++; t += DS.pL(p.who); } }); return n ? t / n : 1; };

DS.recruitL = function (s, g) { var R = DS.PEXP.recruit, a = DS.pAvgL(s); if (a <= 1.5) return 1; return Math.max(1, Math.min(70, Math.round(a * R.k) - R.d + ((+g || 2) - 3))); };
DS.kidL = function (s) { return Math.max(1, Math.min(70, Math.round(DS.pAvgL(s) * DS.PEXP.kid))); };



DS.gainExp = function (save, amount, eL) {
  if (DS.daeSync) DS.daeSync(save);
  var ups = [], list = DS.persons(save), top = 1, perk = (save.perk && save.perk.exp) || 0;
  list.forEach(function (p) { if (p.dep) top = Math.max(top, DS.pL(p.who)); });
  var got = {};      // 가문 번호 → 그 가문 가주가 이번에 얻은 경험치 (막사의 몫을 잰다)
  list.sort(function (a, b) { return (a.role === 'sb' ? 1 : 0) - (b.role === 'sb' ? 1 : 0); });      // 막사는 가주들 다음에
  list.forEach(function (p) {
    var w = p.who; if (w.L == null) w.L = p.ch ? p.ch.L : 1;
    var cap = DS.pCap(w), gain;
    if (p.role === 'sb') {
      gain = 0; DS.charList(save).forEach(function (ch) { if (got[ch.id] > gain && DS.sbFits && DS.sbFits(ch, w)) gain = got[ch.id]; });
      gain *= DS.BAL.sbShare || 0;
    } else {
      var wl = Math.min(100, w.L), d = (eL || wl) - wl, f = d >= 0 ? Math.min(1.5, 1 + d * 0.08) : Math.max(0.25, 1 + d * 0.075);
      var rest = !p.dep && (p.role === 'bear' || p.role === 'hero') && p.ch && !p.ch.down && !p.ch.vac;      // 2.2.8: 쉬는 가주는 DS.BAL.sortieExp
      f *= (p.dep ? 1 : rest ? DS.BAL.sortieExp : DS.BAL.bench) * DS.BAL.exp * (1 + Math.min(DS.PEXP.catchCap, Math.max(0, top - w.L - 2) * 0.15)) * (1 + perk) * (DS.potMul ? DS.potMul(w) : 1);
      gain = amount * f;
      if ((p.role === 'bear' || p.role === 'hero') && (p.dep || rest) && p.ch && w.L < cap) got[p.ch.id] = gain;      // 막사는 같은 병과 가주가 얻은 몫의 sbShare (그 가주가 쉬면 쉬는 몫의)
    }
    if (w.L >= cap) { w.exp = 0; return; }
    if (!(gain > 0)) return;
    w.exp = (+w.exp || 0) + gain;
    var from = w.L, pg0 = DS.pgSteps ? DS.pgSteps(w) : 0;
    while (w.L < cap && w.exp >= DS.expNeed(w.L)) { w.exp -= DS.expNeed(w.L); w.L++; }
    if (w.L >= cap) w.exp = 0;
    if (w.L > from) {
      var up = { id: p.ch ? p.ch.id : 0, mid: p.role === 'hero' ? 0 : (w.id || 0), hero: p.role === 'hero', bear: p.role === 'hero' || p.role === 'bear', from: from, to: w.L, promo: DS.tierOfL(w.L) > DS.tierOfL(from), who: w, dep: p.dep };
      if (up.promo && DS.pgRecord) up.pg = DS.pgRecord(w, pg0);
      ups.push(up);
    }
  });
  DS.pSync(save);
  return ups;
};





DS.FUSE_MIN = 70;
DS.FUSE_N = 3;
DS.pKey = function (s, who) { return who && who === DS.heroPs(s) ? 'h' : who && who.id ? 'm' + who.id : ''; };
DS.pByKey = function (s, k) {
  if (k === 'h') return DS.heroPs(s);
  if (typeof k === 'number' || /^\d+$/.test(String(k))) { var ch = s.chars[+k]; return ch ? (ch.id === s.hero ? DS.heroPs(s) : DS.bearer(s, ch)) : null; }
  var m = /^m(\d+)$/.exec(String(k || '')); if (!m) return null;
  for (var i = 0; i < (s.mercs || []).length; i++) if (s.mercs[i].id === +m[1]) return s.mercs[i];
  return null;
};
DS.pNative = function (s, who) {      // 그 사람의 태생 병과 (맹주 = 맹주 가문 병과, 아홉 = 제 집, 부대원 = 종류가 맞는 첫 병과)
  if (!who) return 'inf';
  if (who === DS.heroPs(s)) return s.chars[s.hero].cls;
  if (who.cast && DS.CLASSES[who.cast]) return who.cast;
  var hit = null; Object.keys(DS.CLASSES).forEach(function (c) { if (!hit && !DS.CLASSES[c].master && DS.baseMercTypes(c).indexOf(who.type) >= 0) hit = c; });
  if (!hit) Object.keys(DS.CLASSES).forEach(function (c) { if (!hit && !DS.CLASSES[c].master && DS.mercTypes(c).indexOf(who.type) >= 0) hit = c; });
  return hit || 'inf';
};
function fuEnt(s, p) { return { id: DS.pKey(s, p.who), key: DS.pKey(s, p.who), who: p.who, ch: p.ch, L: DS.pL(p.who), exp: +p.who.exp || 0, cls: p.ch ? p.ch.cls : DS.pNative(s, p.who), role: p.role, dep: p.dep }; }






DS.fuseCan = function (p) { return !!p && (p.role === 'hero' || p.role === 'bear') && !!p.ch && !p.ch.vac && !p.ch.down && !p.who.fz && !p.who.dx && DS.pL(p.who) <= 70; };      // 2.6.4: 大 가문의 가주는 합일하지 않는다 (제 힘으로 8단에 오른다)
DS.fusePool = function (save) { return DS.persons(save).filter(DS.fuseCan).map(function (p) { return fuEnt(save, p); }); };
DS.fuseCands = function (save) { return DS.fusePool(save).filter(function (c) { return c.L >= DS.FUSE_MIN; }); };
DS.fuseRepLock = function (save, who) { var hp = DS.heroPs(save); return hp && (who || []).indexOf(hp) >= 0 ? save.chars[save.hero] : null; };      // 맹주가 셋에 들면 대표는 맹주 가문 (바꿀 수 없다)
DS.fuseRep = function (save, who, repId) {
  var hs = []; (who || []).forEach(function (w) { var h = DS.whoHouse(save, w); if (h && hs.indexOf(h) < 0) hs.push(h); });
  var lock = DS.fuseRepLock(save, who); if (lock) return lock;
  var pick = repId != null ? hs.filter(function (h) { return h.id === +repId; })[0] : null;
  return pick || hs.sort(DS.houseCmp)[0] || null;
};
DS.fuseOk = function (save, ids, opt) {
  if (!(ids instanceof Array) || ids.length !== DS.FUSE_N) return { ok: false, why: '가주 ' + DS.FUSE_N + '명을 고른다' };
  var seen = {}, cand = {}, hs = {}; DS.fuseCands(save).forEach(function (c) { cand[c.key] = 1; });
  for (var i = 0; i < ids.length; i++) {
    var w = DS.pByKey(save, ids[i]), k = DS.pKey(save, w); if (!w) return { ok: false, why: '찾을 수 없는 사람이 있다' };
    if (seen[k]) return { ok: false, why: '같은 사람을 두 번 골랐다' }; seen[k] = 1;
    if (!cand[k]) return { ok: false, why: DS.whoHouse(save, w) && (w === DS.heroPs(save) || w.h) ? '7단 Lv10이 아닌 가주가 있다' : '가주만 합일한다' };
    var h = DS.whoHouse(save, w); if (!h || hs[h.id]) return { ok: false, why: '서로 다른 세 가문의 가주를 고른다' }; hs[h.id] = 1;
  }
  if (!save.crest) return { ok: false, why: '맹세의 깃대가 없다' };
  var rep = opt && opt.rep != null ? +opt.rep : null, lock = DS.fuseRepLock(save, ids.map(function (k) { return DS.pByKey(save, k); }));
  if (rep != null && !hs[rep]) return { ok: false, why: '대표 가문은 고른 셋 가운데서 정한다' };
  if (rep != null && lock && rep !== lock.id) return { ok: false, why: '맹주가 들면 맹주 가문이 대표다' };
  return { ok: true, why: '' };
};
DS.fuseProg = function (save) {
  var pool = DS.fusePool(save), ready = pool.filter(function (c) { return c.L >= DS.FUSE_MIN; });
  var need = function (c) { var n = 0; for (var L = c.L; L < DS.FUSE_MIN; L++) n += DS.expNeed(L) - (L === c.L ? Math.min(c.exp || 0, DS.expNeed(L)) : 0); return n; };
  var low = pool.filter(function (c) { return c.L < DS.FUSE_MIN; }).sort(function (a, b) { return (b.dep ? 1 : 0) - (a.dep ? 1 : 0) || need(a) - need(b) || b.L - a.L; });
  var done = DS.persons(save).filter(function (p) { return p.who.fz; }).length;
  return { ready: ready, n: Math.min(DS.FUSE_N, ready.length), of: DS.FUSE_N, low: low, pool: pool, crest: !!save.crest, ok: ready.length >= DS.FUSE_N && !!save.crest, can: pool.length >= DS.FUSE_N, unions: +save.fuN2 || 0, fused: done, shut: DS.fzShutList(save).length };
};

DS.fuseUnions = function (save) { if (save) save.fuU = []; return []; };
DS.unionOf = function () { return null; };
DS.unionName = function () { return ''; };
DS.fuseState = function (save, fam) { return { done: false, have: [], miss: [], low: [], ok: false }; };
DS.FUSE_HX = 1000;
DS.FUSE_LS = 0; DS.FUSE_LS_MAX = 0;      // 2.10.1: 합일해도 수명은 그대로다 (2.2.9 의 「수명 +30년에 두 사람의 남은 해」는 없앴다 · 이미 늘어난 수명은 건드리지 않는다)
DS.houseCmp = function (a, b) { return (+(b && b.hx) || 0) - (+(a && a.hx) || 0) || DS.hRank(b) - DS.hRank(a) || (a ? a.id : 0) - (b ? b.id : 0); };      // 공훈 → 계급 → 합류 차례
DS.houseOrd = function (a, b) { return DS.hRank(b) - DS.hRank(a) || (a ? a.id : 0) - (b ? b.id : 0); };      // 2.2.3: 보이는 차례 (부대 격자 · 칩 줄 · 결과 창) — 공훈 계급 → 합류 차례. 싸울 때마다 바뀌는 공훈 점수로는 줄을 섞지 않는다
DS.houseSort = function (save, list) { return (list || DS.charList(save)).slice().sort(DS.houseOrd); };

DS.genNow = function (save) { return DS.egGen ? DS.egGen(save) : Math.max(1, +(save && save.eg && save.eg.gen) || 1); };
DS.fzShutFix = function (save) {      // 저장 칸 다듬기: { 병과: { g, t, by, rep, n } } — 이미 선 가문의 병과 · 모르는 병과는 지운다
  var z = save && save.fzShut; if (!z || typeof z !== 'object' || Array.isArray(z)) { if (save) delete save.fzShut; return {}; }
  for (var k in z) { var C = DS.CLASSES[k]; if (!Object.prototype.hasOwnProperty.call(DS.CLASSES, k) || !C || C.master || !z[k] || typeof z[k] !== 'object' || DS.hasClass(save, k)) { delete z[k]; continue; } z[k].g = Math.max(1, Math.round(+z[k].g || 1)); }
  return z;
};
DS.fzShut = function (save, cls) { var z = save && save.fzShut, e = z && Object.prototype.hasOwnProperty.call(z, cls) ? z[cls] : null; return !!(e && !e.woke && e.g >= DS.genNow(save) && !DS.hasClass(save, cls)); };      // 지금 잠들어 있는가


DS.fzShutList = function (save) { var z = save && save.fzShut, out = []; if (z) for (var k in z) if (DS.fzShut(save, k)) out.push(k); return out; };
DS.fzWoke = function (save, cls) { var z = save && save.fzShut, e = z && Object.prototype.hasOwnProperty.call(z, cls) ? z[cls] : null; return !!(e && (e.woke || e.g < DS.genNow(save)) && !DS.hasClass(save, cls)); };      // 깨어났지만 아직 다시 열리지 않았다

DS.fzWakeTick = function (save) {
  var z = save && save.fzShut, g = DS.genNow(save), out = []; if (!z) return out;
  for (var k in z) if (z[k] && z[k].g < g && !z[k].woke && !DS.hasClass(save, k)) { z[k].woke = g; out.push(k); }
  if (out.length) save.fzWake = (save.fzWake || []).concat(out).filter(function (k, i, a) { return a.indexOf(k) === i; });
  return out;
};
DS.fuseLsGain = function () { return 0; };      // 2.10.1: 합일로 수명이 늘지 않는다


DS.fuse = function (save, ids, opt) {
  ids = (ids || []).slice(); opt = opt || {};
  if (!DS.fuseOk(save, ids, opt).ok) return null;
  var who = ids.map(function (k) { return DS.pByKey(save, k); }), hp = DS.heroPs(save), H = DS.fuseRep(save, who, opt.rep), keys = who.map(function (w) { return DS.pKey(save, w); });
  var nameOf = function (w) { return w === hp ? (save.chars[save.hero].name || save.name || '맹주') : (w.ttl || w.n || ''); };
  var names = who.map(nameOf), houses = who.map(function (w) { return DS.whoHouse(save, w); }), ri = houses.indexOf(H), rw = who[ri], gen = DS.genNow(save);
  var trio = [names[ri]].concat(names.filter(function (n, i) { return i !== ri; }));
  rw.L = Math.max(DS.pL(rw), 71); rw.exp = 0; rw.fz = 1; rw.fu3 = trio.slice(); rw.fuG = gen;
  if (H) H.dae = gen;      // 2.6.4: 대표 가문은 이번 세대 동안 「大 ○○ 가문」
  if (H) { if (DS.hAdd) DS.hAdd(save, H, DS.FUSE_HX); else H.hx = (+H.hx || 0) + DS.FUSE_HX; }
  var gone = [], z = save.fzShut = save.fzShut && typeof save.fzShut === 'object' && !Array.isArray(save.fzShut) ? save.fzShut : {};
  houses.forEach(function (h, i) {
    if (h === H || !h) return;
    var w = who[i];
    ['w', 'a'].forEach(function (sl) { var id = h[sl]; if (id) { save.gear[id] = (save.gear[id] || 0) + 1; h[sl] = null; } });      // 든 장비는 가방으로
    gone.push({ cls: h.cls, name: names[i], hid: h.id, m: w, hx: +h.hx || 0 });
    DS.loseMerc(save, w.id);
    z[h.cls] = { g: gen, t: Math.round(+save.time || 0), by: H ? H.cls : '', rep: names[ri], n: names[i] };
    delete save.chars[h.id];
    save.party = (save.party || []).filter(function (id) { return id !== h.id; });
    if (Array.isArray(save.sortie)) save.sortie = save.sortie.filter(function (e) { return e && e.h !== h.id; });
  });
  if (DS.mercTidy) DS.mercTidy(save);
  DS.pSync(save);
  if (DS.sortieFix) { var hold = DS.sortieHold; DS.sortieHold = null; try { DS.sortieFix(save); } finally { DS.sortieHold = hold; } }
  if (DS.partySync) DS.partySync(save);
  DS.lastFuse = { ls: 0, ids: keys, who: who, names: names, trio: trio, id: keys[ri], name: '', union: null, mercsBack: 0, over: 0, rep: H ? H.id : 0, repCls: H ? H.cls : '', repWho: rw, repName: H ? DS.flagName(H.cls, save) : '', hx: H ? DS.FUSE_HX : 0, moved: 0, succ: [], gone: gone, gen: gen };
  save.fuN2 = (+save.fuN2 || 0) + 1;
  return rw;
};
DS.fuseJoinable = function () { return null; };
DS.fuseJoin = function () { return null; };

DS.fuseAuto = function (save, max, opt) {
  var n = 0; max = max == null ? 99 : max; opt = opt || {};
  while (n < max) {
    var cs = DS.fuseCands(save); if (cs.length < DS.FUSE_N || !save.crest) break;
    var c = opt.pick ? opt.pick(cs) : cs.sort(function (a, b) { return (b.dep ? 1 : 0) - (a.dep ? 1 : 0) || (b.role === 'hero') - (a.role === 'hero'); }).map(function (x) { return x.key; }).slice(0, DS.FUSE_N);
    if (!c || c.length < DS.FUSE_N) break;
    var rep = opt.rep ? opt.rep(save, c) : null;
    if (!DS.fuse(save, c.slice(0, DS.FUSE_N), rep != null ? { rep: rep } : null)) break; n++;
  }
  return n;
};


DS.unfuse = function (save, ch, rep) {
  var C = DS.CLASSES[ch.cls], F = C && C.master ? DS.FAMILY[C.fam] : null; if (!F) return null;
  var hero = ch.id === save.hero, have = {}; DS.charList(save).forEach(function (c) { have[c.cls] = 1; });
  var hb = save.lin && F.members.indexOf(save.lin.hs) >= 0 && !have[save.lin.hs] ? save.lin.hs : null;      // r44: 대장 병과(맹주 가문 문장의 병과)가 그 묶음에 있으면 그 줄
  if (!rep || F.members.indexOf(rep) < 0 || have[rep]) rep = hero ? (hb || F.members.filter(function (k) { return k === 'inf' || k === 'mag'; })[0] || F.members[0]) : F.members[0];
  var rows = [];
  ch.cls = rep;
  F.members.forEach(function (k) {
    if (k === rep || have[k]) return;
    var n = { id: save.nid++, cls: k, L: ch.L, exp: 0, w: null, a: null, mp: 1 };
    save.chars[n.id] = n; rows.push(n);
  });
  ['w', 'a'].forEach(function (sl) {      // 대표 깃발이 입을 수 없는 마스터 장비는 입을 수 있는 형제 깃발에, 그래도 없으면 가방으로 (잃지 않는다 — 2.1.0 부터는 누구나 입어 그대로 남는다)
    var id = ch[sl]; if (!id || DS.canEquip(ch, id)) return; ch[sl] = null;
    var to = rows.filter(function (n) { return !n[sl] && DS.canEquip(n, id); })[0];
    if (to) to[sl] = id; else save.gear[id] = (save.gear[id] || 0) + 1;
  });
  return { rep: ch, rows: rows };
};




var recPts = null;
function recLine(L, k) {      // 시나리오 표의 (적 레벨 → 권장 · 반반) 점들 사이를 잇는다. k: 0 권장 · 1 반반
  if (!recPts) { recPts = []; (DS.SCENARIOS || []).forEach(function (s) { var r = DS.REC.scn[s.id]; if (r) recPts.push([s.L, r[0], r[1]]); }); recPts.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }); }
  if (!recPts.length) return L;
  var c = k ? 2 : 1;
  if (L <= recPts[0][0]) return Math.max(1, Math.min(L, recPts[0][c]));
  for (var i = 1; i < recPts.length; i++) { var a = recPts[i - 1], b = recPts[i]; if (L <= b[0]) return Math.round(a[c] + (b[c] - a[c]) * (L - a[0]) / Math.max(1, b[0] - a[0])); }
  var z = recPts[recPts.length - 1]; return Math.min(100, Math.round(z[c] + (L - z[0]) * 0.5));
}
DS.recOfL = function (L) { return recLine(L, 0); };
DS.halfOfL = function (L) { return recLine(L, 1); };
DS.pitRec = function (f) {      // 갱도 층: [권장, 반반, 넘침(100 을 넘는 힘 — 「이상」)]
  var P = DS.REC.pit, L = DS.pitL(f), k = DS.pitK(f), kd = DS.pitKind(f), x = L + (kd === 10 ? P.b10 : kd === 5 ? P.b5 : 0);
  var r = P.a + P.b * x + P.over * (k - 1) * 100, h = r - P.half;
  return [Math.max(1, Math.round(r)), Math.max(1, Math.round(h)), r > 100.5];
};
function recPair(s) {
  if (!s) return [1, 1, false];
  if (s.pit) return DS.pitRec(s.pit);
  if (!s.gen && DS.REC.scn[s.id]) { var t = DS.REC.scn[s.id]; return [t[0], t[1], false]; }
  return [DS.recOfL(s.L), DS.halfOfL(s.L), false];
}

DS.recL = function (s) { return Math.min(100, recPair(s)[0]); };
DS.recHalf = function (s) { return Math.min(100, recPair(s)[1]); };
DS.recSafe = function (s) { var t = s && !s.pit && !s.gen && DS.REC.scn[s.id]; return t && t[2] ? t[2] : DS.recL(s); };      // 안전: 열 번 다 이기고 쓰러지는 이가 드문 레벨 (봇 · 조심스러운 사람)
DS.recText = function (s) { var p = recPair(s); return '권장 ' + DS.lvText(Math.min(100, p[0])) + (p[2] ? ' 이상' : ''); };

DS.zoneRec = function (id) { var z = DS.REC.zone[id], Z = DS.ZONES && DS.ZONES[id]; if (z) return [z[0], z[1]]; return Z && Z.L ? [DS.recOfL(Z.L[0]), DS.recOfL(Z.L[1])] : [1, 1]; };
DS.zoneHalf = function (id) { var z = DS.REC.zone[id], Z = DS.ZONES && DS.ZONES[id]; return z ? z[2] : Z && Z.L ? DS.halfOfL(Z.L[1]) : 1; };

DS.recTag = function (save, s) {
  var pl = DS.partyL(save), r = DS.recL(s), h = DS.recHalf(s), ov = recPair(s)[2];
  if (pl < h || (ov && pl >= 100 && DS.pitK(s.pit) > 1.2)) return { k: 'risk', tag: '위험', cls: 'warn', tc: '' };
  if (pl < r) return { k: 'low', tag: '권장 미달', cls: 'warn', tc: 'soft' };
  if (DS.finScn && DS.finScn(s)) return { k: 'ok', tag: '', cls: '', tc: '' };      // 7.3.0 마지막 싸움은 부대의 힘에 맞춰 세진다 (final.js CP.weigh): 아무리 세도 「여유」가 아니다
  if (!ov && pl >= (s && !s.pit && !s.gen && DS.REC.scn[s.id] ? Math.max(r + 1, DS.recSafe(s)) : r + DS.REC.easy)) {

    var nc = 3; try { nc = DS.partySpecs ? DS.partySpecs(save).filter(function (u) { return u.role === 'cmd'; }).length : 3; } catch (e) { nc = 3; }
    if (nc < 3) return { k: 'ok', tag: '', cls: '', tc: '' };
    return { k: 'easy', tag: '여유', cls: '', tc: 'ok' };
  }
  return { k: 'ok', tag: '', cls: '', tc: '' };
};

DS.recLow = function (save, s) { return DS.partyL(save) < DS.recHalf(s); };

DS.pitNext = function (save) { return Math.min(DS.PIT.max, (+(save && save.pitBest) || 0) + 1); };
DS.pitFarm = function (save) { var pl = DS.partyL(save) - DS.REC.farm, nx = DS.pitNext(save), f = 0; for (var i = 1; i <= nx; i++) { if (DS.pitRec(i)[0] <= pl) f = i; else if (i > f + 12) break; } return f; };      // 되풀이해 다질 층: 권장 + REC.farm 레벨이 넘는 층 (열에 둘은 누가 쓰러지는 권장 층을 수백 번 돌면 사람을 잃는다)




function hasOwn(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function btyOn(save) { return !!(save && DS.BTY.mul > 0 && save.cleared && (save.cleared[DS.BTY.from] || save.crest || Object.keys(save.cleared).filter(function (k) { return save.cleared[k]; }).length >= DS.BTY.from)); }      // 2.14.0: 2번부터 (2번을 건너뛰어도 두 판을 끝냈으면 · 깃대가 있으면)      // 2.14.0: 깃대가 있으면 20번을 다시 안 깨도 (대가 끊긴 뒤 순서 없이 걸을 때)
function btxt(k, f) { var L = DS.LORE && DS.LORE.bounty && DS.LORE.bounty[k]; return (L && typeof L[f] === 'string' && L[f]) || ''; }      // 2.4.1: 글은 lore.js 한 곳에만 (가려져 쓰이지 않던 data.js 의 옛 기본 글을 걷었다)
function fill(t, b) { return String(t).replace(/\{zone\}/g, (DS.ZONES && DS.ZONES[b.z] && DS.ZONES[b.z].name) || b.z).replace(/\{mob\}/g, (DS.foeLook ? DS.foeLook(b.t, b.z).n : (DS.ENEMIES[b.t] || {}).name) || '적').replace(/\{n\}/g, b.n).replace(/\{name\}/g, (DS.foeName ? DS.foeName(b.name, b.t, b.z) : b.name) || ''); }

function btyZones(save) {
  var T = DS.partyL(save), out = [];
  Object.keys(DS.ZONES || {}).forEach(function (id) {
    var Z = DS.ZONES[id]; if (Z.town || !Z.L || !Z.mobs || !save.visited[id]) return;
    var d = T < Z.L[0] ? Z.L[0] - T : T > Z.L[1] ? T - Z.L[1] : 0;
    out.push({ id: id, d: d, Z: Z });
  });
  out.sort(function (a, b) { return a.d - b.d; });
  return out.filter(function (o, i) { return i < 2 || o.d <= 10; });
}
var zoneCache = {};
function zoneOf(id) { if (!zoneCache[id] && DS.buildZone) { try { zoneCache[id] = DS.buildZone(id); } catch (x) { zoneCache[id] = null; } } return zoneCache[id]; }

function laggard(save) { var w = null; save.party.forEach(function (id) { var c = save.chars[id]; if (c && (!w || c.L < w.L)) w = c; }); return w || DS.charList(save)[0]; }

function zoneKinds(id) {
  var zz = zoneOf(id), n = {}; if (!zz || !zz.spawns) return [];
  zz.spawns.forEach(function (sp) { sp.list.forEach(function (t) { if (hasOwn(DS.ENEMIES, t)) n[t] = (n[t] || 0) + 1; }); });
  return Object.keys(n).sort(function (a, b) { return n[b] - n[a]; });
}




function btyFit(save, st, b) {
  var zz = zoneOf(b.z);
  if (!zz || !zz.spawns || !zz.spawns.length) { if (b.r && b.r.gold > 0) save.gold = (+save.gold || 0) + b.r.gold; return false; }
  if (b.k === 'hunt') { var ks = zoneKinds(b.z); if (ks.length && ks.indexOf(b.t) < 0) b.t = ks[0]; return true; }
  if (b.k !== 'elite') return true;
  var cur = zz.spawns.filter(function (sp) { return sp.id === b.g; })[0];
  if (cur && !cur.lair && cur.x === b.x && cur.y === b.y && cur.list[0] === b.t) { b.gn = cur.list.length; return true; }
  var used = {}; st.list.forEach(function (o) { if (o !== b && o.k === 'elite' && o.z === b.z) used[o.g] = 1; });
  var pool = zz.spawns.filter(function (sp) { return !sp.lair && !used[sp.id] && sp.list.length && hasOwn(DS.ENEMIES, sp.list[0]); }), L0 = +b.L || 1;
  function near(a, c) { return Math.abs(a.L - L0) - Math.abs(c.L - L0); }
  var same = pool.filter(function (sp) { return sp.list[0] === b.t; }).sort(near), sp = same[0] || pool.slice().sort(near)[0];
  if (!sp) { if (b.r && b.r.gold > 0) save.gold = (+save.gold || 0) + b.r.gold; return false; }
  if (sp.list[0] !== b.t) {
    var old = (DS.ENEMIES[b.t] || {}).name || '', nm = String(b.name || ''), tl = (DS.LORE && DS.LORE.bounty && DS.LORE.bounty.titles) || ['이름난'];
    var pre = old && nm.slice(-old.length) === old ? nm.slice(0, nm.length - old.length).trim() : '';
    b.t = sp.list[0]; b.name = (pre || tl[b.id % tl.length]) + ' ' + DS.ENEMIES[b.t].name;
  }
  b.g = sp.id; b.gn = sp.list.length; b.x = sp.x; b.y = sp.y; b.L = sp.L; b.c = 0; delete b.gm;
  return true;
}
DS.bountyRoll = function (save, kind, rnd) {
  rnd = rnd || Math.random;
  var st = save.bty, Z = btyZones(save); if (!Z.length) return null;
  var have = st.list.map(function (b) { return b.k + ':' + b.z; }), pick = null;
  for (var tries = 0; tries < 8 && !pick; tries++) { var o = Z[Math.floor(rnd() * Math.min(Z.length, 3))]; if (have.indexOf(kind + ':' + o.id) < 0 && !(kind === 'elite' && st.list.some(function (b) { return b.k === 'elite' && b.z === o.id; }))) pick = o; }
  if (!pick) return null;
  var B = DS.BTY, z = pick.Z, mid = Math.round((z.L[0] + z.L[1]) / 2), T = Math.max(z.L[0], Math.min(z.L[1], DS.partyL(save))), b = { id: st.seq++, k: kind, z: pick.id, c: 0, L: T };
  var who = laggard(save), G = who && DS.CLS_GEAR[who.cls], cats = G ? (DS.clsCats ? DS.clsCats(who.cls) : G.w.concat(G.a)) : null;      // 주 계열이 두 배로 잦다
  if (kind === 'hunt' || kind === 'sweep') {
    var P = B[kind]; b.n = P.n[0] + Math.floor(rnd() * (P.n[1] - P.n[0] + 1));
    var here = zoneKinds(pick.id); if (!here.length) here = z.mobs;      // 2.14.0: 그 들판에 정말 서 있는 종류만 (목록에만 있고 무리에 없는 종류를 잡아 오라던 것)
    b.t = here[Math.floor(rnd() * here.length)];
    b.r = { gold: Math.round(DS.killGoldL(T) * P.gold * b.n / 100) * 10 };      // r12: 레벨은 처치 골드 곡선(DS.killGoldL)으로
    if (kind === 'hunt' && cats) { b.r.cat = cats[Math.floor(rnd() * cats.length)]; b.r.grade = P.grade; b.r.who = who.id; }
    if (kind === 'sweep') b.r.item = 1;
  } else {      // 정예: 그 지역 무리 하나(부대 평균에 가까운 레벨)를 골라 우두머리를 세운다
    var zz = zoneOf(pick.id), sp = zz && zz.spawns && zz.spawns.filter(function (a) { return !a.lair; }).sort(function (a, c) { return Math.abs(a.L - T) - Math.abs(c.L - T); })[Math.floor(rnd() * 3)];
    if (!sp || !sp.list || !sp.list.length) return null;
    var tl = (DS.LORE && DS.LORE.bounty && DS.LORE.bounty.titles) || ['이름난'];
    b.g = sp.id; b.gn = sp.list.length; b.t = sp.list[0]; b.L = sp.L; b.n = 1; b.x = sp.x; b.y = sp.y;
    b.name = tl[Math.floor(rnd() * tl.length)] + ' ' + DS.ENEMIES[b.t].name;
    b.r = { gold: Math.round(DS.killGoldL(sp.L) * B.elite.gold / 10) * 10, grade: save.crest ? B.elite.grade : Math.min(3, B.elite.grade), ticket: B.elite.ticket, cat: cats ? cats[Math.floor(rnd() * cats.length)] : null, who: who ? who.id : 0 };
  }
  st.list.push(b);
  return b;
};

DS.bountyState = function (save, rnd) {
  if (!save) return null;
  if (!save.bty || typeof save.bty !== 'object' || !(save.bty.list instanceof Array)) save.bty = { list: [], n: 0, seq: 1 };
  var st = save.bty;
  st.list = st.list.filter(function (b) { return b && (b.k === 'hunt' || b.k === 'elite' || b.k === 'sweep') && b.r && typeof b.r === 'object' && +b.n >= 1 && DS.ZONES && hasOwn(DS.ZONES, b.z) && hasOwn(DS.ENEMIES, b.t); });      // 보상 칸(r)이 없으면 게시판·달성 처리가 넘어진다
  st.n = Math.max(0, Math.round(+st.n || 0)); st.sh = Math.max(0, Math.round(+st.sh || 0)); st.seq = Math.max(1, Math.round(+st.seq || 1));
  st.list.forEach(function (b) { if (b.name && DS.newKindName) b.name = DS.newKindName(b.name, b.t); b.c = Math.max(0, +b.c || 0); if (+b.id >= st.seq) st.seq = +b.id + 1; });
  st.list = st.list.filter(function (b) { return btyFit(save, st, b); });      // 2.14.0: 들판이 바뀌어 어긋난 수배는 맞는 무리 · 종류로 다시 건다
  if (!btyOn(save)) return st;
  var kinds = ['hunt', 'elite', 'sweep'], guard = 0;
  while (st.list.length < DS.BTY.slots && guard++ < 6) {
    var miss = kinds.filter(function (k) { return !st.list.some(function (b) { return b.k === k; }); }), k = miss.length ? miss[0] : kinds[guard % 3];
    if (!DS.bountyRoll(save, k, rnd)) { if (!DS.bountyRoll(save, 'hunt', rnd)) break; }
  }
  return st;
};

DS.bountyList = function (save) {
  var st = DS.bountyState(save); if (!st || !btyOn(save)) return [];
  return st.list.map(function (b) {
    var r = [], who = b.r.who && save.chars[b.r.who];
    if (b.r.gold) r.push(b.r.gold.toLocaleString() + '골드');
    if (b.r.grade) r.push((b.r.grade >= 5 ? '전설' : '유니크') + ' ' + (b.r.cat && DS.GEAR_CAT[b.r.cat] ? DS.GEAR_CAT[b.r.cat].name : '장비') + (who ? ' (' + DS.charName(who) + ')' : ''));
    if (b.r.ticket) r.push('모집권 ' + b.r.ticket);
    if (b.r.item) r.push('소모품');
    return { id: b.id, kind: b.k, type: b.t, title: fill(btxt(b.k, 'title'), b), line: fill(btxt(b.k, 'line'), b), zone: b.z, zoneName: (DS.ZONES[b.z] || {}).name || b.z,
             need: b.n, have: b.c, reward: r.join(', '), who: who ? DS.charName(who) : '', x: b.x, y: b.y };
  });
};

function flagPick(save) { return DS.legNext ? DS.legNext(save, save.zone) : null; }
DS.bountyShard = function (save) {
  var st = save && save.bty, id = save && flagPick(save), g = id && DS.gear(id);
  return { have: (st && st.sh) || 0, need: save && save.crest ? DS.BTY.shard.need : 0, next: g ? g.short : '' };      // 2.14.0: 깃대를 얻기 전에는 조각이 없다 (need 0 — 게시판이 조각 줄을 그리지 않는다)
};

DS.bountyFlag = function (save) {
  var st = save && save.bty; if (!st || (st.sh || 0) < DS.BTY.shard.need) return null;
  st.sh -= DS.BTY.shard.need;
  var id = flagPick(save);
  if (id) return id;
  save.gold += 5000; return null;
};

DS.bountyMul = function (save, zone, kind) {
  if (!btyOn(save) || !save.bty) return 1;
  var on = save.bty.list.some(function (b) { return b.k === 'sweep' && b.z === zone; });
  return on ? DS.BTY.sweep.drop : 1;
};

DS.bountyHit = function (save, e, rnd) {
  var done = [];
  if (!btyOn(save) || !e || e.sum || e.boss || e.mode === 'scn' || (DS.G && DS.G.scn && DS.G.save === save)) return done;
  var st = DS.bountyState(save, rnd), zone = e.zone || save.zone;
  st.list.forEach(function (b) {
    if (b.z !== zone) return;
    if (b.k === 'hunt' && e.type === b.t) b.c++;
    else if (b.k === 'sweep') b.c++;
    else if (b.k === 'elite' && (e.elite === b.id || (e.elite == null && e.type === b.t && b.gm && e.gold === b.gm))) b.c++;
    if (b.c >= b.n) done.push(b);
  });
  done.forEach(function (b) {
    st.list.splice(st.list.indexOf(b), 1); st.n++;
    if (save.crest) st.sh = (st.sh || 0) + (b.k === 'elite' ? DS.BTY.shard.elite : 1);      // 2.14.0: 깃술 조각은 깃대를 얻은 뒤부터 (수배는 2번부터 열린다)      // 깃술 조각 (모이면 DS.bountyFlag 가 전설 장비로 바꾼다)
    save.gold += b.r.gold || 0;
    if (b.r.ticket) save.tickets = (save.tickets || 0) + b.r.ticket;
    var mer = DS.BTY.merit + (b.k === 'elite' ? DS.BTY.elite.merit : 0);      // r42: 싸우는 가문 모두의 공훈 (2.2.0: 가솔이 없어 가문마다 두 몫)
    save.party.forEach(function (id) { var hc = save.chars[id]; if (hc && DS.hAdd) DS.hAdd(save, hc, mer * 2); });
    b.title = fill(btxt(b.k, 'title'), b);
  });
  if (done.length) DS.bountyState(save, rnd);
  return done;
};

var es0 = DS.enemySpec, eliteN = {};
DS.enemySpec = function (type, L, o) {
  var u = es0(type, L, o);
  o = o || {};
  if (o.boss || o.grp == null || o.expMul != null) return u;
  var sv = o.save || (DS.G && DS.G.save), zone = o.zone || (DS.G && DS.G.zone && !DS.G.scn && DS.G.zone.id);      // 자동 플레이(campaign.js)는 o.zone·o.save 로 넘긴다
  if (!sv || !zone || !sv.bty || !btyOn(sv)) return u;
  var b = sv.bty.list.filter(function (x) { return x.k === 'elite' && x.z === zone && x.g === o.grp; })[0];
  if (!b) return u;
  var key = zone + ':' + b.id, i = (eliteN[key] = (eliteN[key] || 0) + 1) - 1, E = DS.BTY.elite, M = (o.gi != null ? o.gi === 0 : i % (b.gn || 1) === 0) ? E.boss : E.crew;      // 2.14.0: 불어난 무리에서도 우두머리는 하나 (예전엔 열세 유닛이면 셋)
  u.hp = u.mhp = Math.round(u.hp * M.hp); u.atk = Math.round(u.atk * M.atk); u.mag = Math.round(u.mag * M.atk);
  if (M.def) { u.def = Math.round(u.def * M.def); u.res = Math.round(u.res * (M.res || M.def)); }
  u.gold = Math.round(u.gold * M.gold);
  if (M === E.boss) { u.name = b.name; u.elite = b.id; u.title = '현상금'; b.gm = u.gold; }
  else { u.name = '정예 ' + u.name; u.eliteCrew = b.id; }
  return u;
};
})();












var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function pct(v) { return Math.round(v * 100); }
function pm(v) { return (Math.round(v * 1000) / 10).toFixed(1).replace(/\.0$/, ''); }







var AFFIX = {
  keen:   [1, '날 선', 'w', [0.10, 0.30], { powp: 1 }, '무기 수치 +{p}%'],
  honed:  [1, '벼린', 'w', [0.02, 0.08], { amp: 1 }, '공격, 마공 +{p}%'],
  sharp:  [1, '매서운', 'w', [0.04, 0.16], { crit: 1 }, '치명타 +{p}%'],
  heavy:  [1, '묵직한', 'w', [0.20, 0.40], { powp: 1, spd: -0.04 }, '무기 수치 +{p}%, 행동 회복 −4%'],
  fierce: [1, '사나운', 'w', [0.25, 0.45], { powp: 1, defp: -0.4 }, '무기 수치 +{p}%, 방어가 깎인다'],
  dusk:   [1, '빛바랜', 'w', [0.06, 0.12], { amp: 1, hpp: -1.5 }, '공격, 마공 +{p}%, 최대 HP가 깎인다'],
  even:   [1, '고른', 'w', [0.05, 0.15], { powp: 1, crit: 0.4 }, '무기 수치 +{p}%, 치명타 조금'],
  oiled:  [1, '기름 먹인', 'w', [0.02, 0.06], { spd: 1, crit: 1 }, '행동 회복, 치명타 +{p}%'],
  guard:  [1, '막아서는', 'w', [0.15, 0.45], { defp: 1 }, '방어 +{n}'],
  star:   [1, '별 스민', ['wand', 'staff', 'fist'], [0.06, 0.20], { mp: 1, powp: 0.5 }, '마나 +{p}%, 무기 수치 조금'],
  wind:   [1, '바람 탄', ['bow', 'lance', 'fist'], [0.02, 0.07], { spd: 1 }, '행동 회복 +{p}%'],
  light:  [1, '가벼운', 'a', [0.02, 0.08], { spd: 1 }, '행동 회복 +{p}%'],
  hard:   [1, '단단한', 'a', [0.12, 0.40], { defp: 1 }, '방어 +{n}'],
  fine:   [1, '결 고운', 'a', [0.15, 0.55], { resp: 1 }, '마방 +{n}'],
  thick:  [1, '두터운', 'a', [0.40, 1.30], { hpp: 1 }, 'HP +{n}'],
  padded: [1, '덧댄', 'a', [0.08, 0.34], { defp: 1, resp: 1 }, '방어, 마방 +{n}'],
  deep:   [1, '속 깊은', 'a', [0.06, 0.25], { mp: 1 }, '마나 +{p}%'],
  nimble: [1, '날랜', 'a', [0.04, 0.10], { spd: 1, defp: -0.3 }, '행동 회복 +{p}%, 방어가 깎인다'],
  steel:  [1, '무쇠 두른', ['heavy'], [0.25, 0.60], { defp: 1, spd: -0.03 }, '방어 +{n}, 행동 회복 −3%'],
  silver: [1, '성수 바른', 'w', [0.10, 0.25], { eng: 'slay' }, '잔상, 짙은 그늘에게 주는 피해 +{p}%'],
  frost:  [1, '서리 맞은', 'w', [0.10, 0.25], { eng: 'slow' }, '기본 공격이 {p}% 확률로 둔화시킨다'],
  venom:  [1, '독 바른', 'w', [0.10, 0.25], { eng: 'poison' }, '기본 공격이 {p}% 확률로 중독시킨다'],
  thorn:  [1, '가시 선', 'a', [0.08, 0.20], { eng: 'reflect' }, '받은 피해의 {p}%를 되돌린다'],

  cruel:  [1, '잔혹한', 'w', [0.15, 0.40], { eng: 'exec' }, 'HP 30% 아래인 적에게 주는 피해 +{p}%'],
  angry:  [1, '성난', 'w', [0.15, 0.35], { eng: 'rage' }, '잃은 HP만큼 주는 피해가 는다 (빈사일 때 +{p}%)'],
  deadly: [1, '치명적인', 'w', [0.15, 0.40], { eng: 'critX' }, '치명타 피해 +{p}% (기본 150%)'],
  greedy: [1, '탐욕스러운', 'w', [0.10, 0.25], { eng: 'goldUp' }, '쓰러뜨린 적의 골드 +{p}%'],
  spear:  [1, '꿰뚫는', ['bow', 'lance'], [0.20, 0.45], { eng: 'pierce' }, '기본 공격이 맞힌 적 뒤(두 칸 안)의 적도 {p}% 피해로 꿰뚫는다'],
  quick:  [1, '재빠른', 'w', [0.05, 0.15], { eng: 'atkTick' }, '기본 공격에 드는 게이지 −{p}%'],
  spark:  [1, '불꽃 튀는', ['staff', 'wand', 'fist'], [0.20, 0.40], { eng: 'splash' }, '기본 공격이 맞힌 적 둘레의 적에게도 {p}% 피해'],
  ready:  [1, '채비한', 'a', [10, 25], { eng: 'fightGauge' }, '싸움이 붙으면 게이지 +{g}'],      // 2.14.0: 방어구 접두에도 엔진 효과

  fang:   [0, '늑대 이빨', 'w', [0.03, 0.08], { drain: 1 }, '준 피해의 {p}%만큼 HP 회복'],
  leech:  [0, '수렁 거머리', 'w', [0.08, 0.12], { drain: 1, hpm: 0.9 }, '준 피해의 {p}%만큼 HP 회복, 최대 HP −10%'],
  dew:    [0, '새벽 이슬', 'a', [0.03, 0.07], { hpm: 1 }, '최대 HP +{p}%'],
  brave:  [0, '투지', 'wa', null, { trait: 'brave' }, 'HP가 절반 아래면 공격 +20%'],
  last:   [0, '구사일생', 'a', null, { trait: 'survivor' }, '쓰러질 피해를 전투마다 한 번 버틴다', 1],
  hawk:   [0, '매의 눈', ['bow', 'staff', 'lance'], null, { rng: 1 }, '사거리 +1', 1],
  twin:   [0, '쌍두', ['sword', 'lance', 'fist'], null, { passive: 'twin' }, '기본 공격을 두 번 한다 (각 65%)'],
  moon:   [0, '물비늘', 'wa', null, { passive: 'marine' }, '물 위에서 공격 +25%, 받는 피해 −25% (지형 효과는 한 가지만 켜진다)'],
  ember:  [0, '불목', 'a', null, { passive: 'fireborn' }, '용암에서 화상을 입지 않는다 (지형 효과는 한 가지만 켜진다)'],
  ford:   [0, '물길', 'a', null, { mt: 'swim' }, '물 위를 걷는다 (나는 사람에게는 효과 없음)', 1],
  gale:   [0, '맞바람', 'a', [0.06, 0.18], { mvm: 1 }, '이동에 드는 게이지 −{p}%'],
  holy:   [0, '축성', ['wand', 'fist'], null, { dtype: 'holy' }, '기본 공격이 신성 속성이 된다 (잔상, 짙은 그늘에게 1.5배). 마공으로 치고 적의 마방에 막힌다'],
  whirl:  [0, '회오리', ['sword', 'lance'], null, { skill: 'whirl' }, '기술 「선풍」을 쓸 수 있다'],
  bolt:   [0, '뇌운', ['lance', 'sword', 'bow'], null, { skill: 'thunder' }, '기술 「번개」를 쓸 수 있다'],
  hex:    [0, '둔화의 끈', 'w', null, { skill: 'slow' }, '기술 「둔화」를 쓸 수 있다'],
  mend:   [0, '돌봄의 끈', ['wand', 'staff'], null, { skill: 'cure' }, '기술 「정화」를 쓸 수 있다'],
  bone:   [0, '초혼', ['staff', 'wand'], null, { skill: 'summon' }, '기술 「망자 부름」을 쓸 수 있다', 1],
  bsteel: [0, '강철 매듭', 'wa', [0.04, 0.12], { lead: 'def' }, '방어 +{p}%'],
  bwind:  [0, '바람 매듭', 'wa', [0.03, 0.08], { lead: 'spd' }, '행동 회복 +{p}%'],
  bstar:  [0, '별 매듭', 'wa', [0.04, 0.12], { lead: 'at' }, '공격 +{p}%'],
  wing:   [0, '별 연 깃', 'a', null, { tags: 'fly', mt: 'fly' }, '산과 물을 넘는다, 대신 화살에 1.5배로 맞는다 (이미 나는 사람에게는 효과 없음)', 1],
  breath: [0, '숨 고르기', 'a', [0.003, 0.010], { eng: 'mpRegen' }, '전투 중 마나가 초마다 최대치의 {m}% 더 찬다'],
  rush:   [0, '처치의 기세', 'w', [10, 30], { eng: 'killGauge' }, '적을 쓰러뜨리면 게이지 +{g}'],
  warden: [0, '파수꾼', 'a', [0.10, 0.25], { eng: 'teleRes' }, '예고된(붉은 칸) 기술로 받는 피해 −{p}%'],
  giant:  [0, '거인 잡이', 'w', [0.05, 0.12], { eng: 'bossDmg' }, '보스에게 주는 피해 +{p}%'],
  pure:   [0, '맑은 피', 'a', [0.30, 0.60], { eng: 'stRes' }, '나쁜 상태에 걸리는 시간 −{p}%'],

  echo:   [0, '메아리', ['staff', 'wand', 'fist'], [0.06, 0.15], { eng: 'echo' }, '기술이 {p}% 확률로 한 번 더 나간다 (필살기 제외)'],
  thirst: [0, '피의 갈증', 'w', [0.010, 0.025], { eng: 'killDrain' }, '적을 쓰러뜨릴 때마다 흡혈 +{m}% (그 싸움 동안, 6번까지)'],
  regen:  [0, '아무는 살', 'a', [0.003, 0.008], { eng: 'hpRegen' }, '싸우는 동안 초마다 최대 HP의 {m}% 회복'],
  alone:  [0, '외톨이', 'a', [0.10, 0.25], { eng: 'lone' }, '2칸 안에 다른 가주가 없으면 받는 피해 −{p}%, 주는 피해 +{p}%'],
  mercy:  [0, '자비', ['wand', 'staff', 'fist'], [0.10, 0.30], { eng: 'healUp' }, '치유 기술의 회복량 +{p}%'],
  blur:   [0, '아지랑이', ['light', 'robe', 'gi'], [0.04, 0.12], { eng: 'eva' }, '적의 기본 공격을 {p}% 확률로 피한다'],
  feast:  [0, '잔치', 'a', [0.02, 0.06], { eng: 'killHp' }, '적을 쓰러뜨리면 HP {p}% 회복'],
  surge:  [0, '기세', 'wa', [0.15, 0.40], { eng: 'ultUp' }, '필살 게이지가 {p}% 빨리 찬다 (필살기가 깨어난 사람)'],

  herbal: [0, '약초꾼', 'a', [0.10, 0.30], { eng: 'itemUp' }, '약초, 마나초의 효과 +{p}%, 쓸 때 드는 게이지 절반'],
  rally:  [0, '함성', 'w', [3, 8], { eng: 'killRally' }, '적을 쓰러뜨리면 3칸 안 다른 우리 편의 게이지 +{g}']
};
DS.AFFIX = AFFIX;
DS.AFFIX_NEW = ['cruel', 'angry', 'deadly', 'greedy', 'spear', 'quick', 'spark', 'echo', 'thirst', 'regen', 'alone', 'mercy', 'blur', 'feast', 'surge'];      // 2.1.0 에 더한 옵션 (시험 t46 이 엔진에서 하나씩 확인한다)
function axPre(A) { return !!A[0]; }
function axFits(A, cat, slot) { return A[2] === 'wa' || A[2] === slot || (A[2] instanceof Array && A[2].indexOf(cat) >= 0); }
function axVal(A, roll) { return A[3] ? A[3][0] + (A[3][1] - A[3][0]) * (roll - 1) / 8 : 0; }
function axDesc(A, v, aD) {
  return A[5].split('{p}').join(pct(v)).replace('{n}', Math.round(aD * v)).replace('{g}', Math.round(v)).replace('{m}', pm(v));
}







var UNIQ = {
  sword: {
    grok:    { n: '만석의 방아공이', pow: 1.25, spd: -0.05, x: { eng: { flour: 0.15 } }, from: 'grok', lore: '방앗간을 붙들던 손에 남아 있던 공이. 떡가루가 아직 묻어 있다. 맞은 놈은 콜록댄다.' },
    mire:    { n: '진흙 종추', pow: 1.05, x: { drain: 0.15, hpm: 0.95 }, from: 'mire', lore: '저쪽 전민동에서 아무도 안 오던 날에도 치던 종의 추. 칠 때마다 기운을 조금 걷어 온다.' },
    kardan:  { n: '풀무쟁이의 대검', pow: 1.3, def: -0.4, x: { eng: { burnHit: 0.3 } }, from: 'kardan', lore: '달려오는 기관차를 녹여 벼린 칼. 쥔 손도 노릇하게 익는다. 베인 쪽은 더 익는다.' },
    ignar:   { n: '아궁이의 송곳니', pow: 1.2, crit: 0.10, x: { eng: { killBlast: 0.5 } }, from: 'ignar', lore: '해를 삼키고도 멀쩡하던 이빨. 재채기에 하나가 빠졌다. 쓰러진 놈은 용암처럼 터진다.' },
    oath:    { n: '맹세의 검', pow: 1.1, crit: 0.05, x: { nobrk: 1 }, from: 'scn:10', lore: '달못 바닥에서 달과 함께 올라온 검. 자루에 「다음 사람에게」라고 새겨 있다. 닳지 않는다.' },
    thirst:  { n: '목마른 칼', pow: 1.0, x: { eng: { killDrain: 0.03 } }, from: 'zone:stone', lore: '쓰러뜨릴 때마다 한 모금씩 마시는 칼. 씻을 필요가 없다.' },
    blood:   { n: '핏빛 대검', pow: 1.55, x: { eng: { curse: 0.006 } }, from: 'zone:spire', lore: '대전역 철길 옆에 꽂혀 있던 대검. 모르고 뽑으면 조금씩 말라 간다.' },
    first:   { n: '대장장이의 첫 칼', pow: 0.9, x: { enx: 2 }, from: 'zone:dawn', lore: '전민동 대장장이가 처음 두드린 칼. 못생겼다. 그래도 두드릴수록 는다.' },
    sun:     { n: '해의 칼', pow: 1.05, crit: 0.05, x: { pair: 'sun', eng: { firstHit: 0.4 } }, from: 'zone:coast', lore: '쌍둥이 대장장이 가운데 언니가 벼린 칼. 해가 뜨듯 첫 칼이 가장 밝다. 달의 창이 곁에 서면 기가 산다.' },
    ashw:    { n: '재날개 큰칼', pow: 1.0, crit: 0.03, x: { eng: { killRally: 12 } }, from: 'fb_end', lore: '날갯짓 한 번에 모두가 고개를 든다.' }
  },
  lance: {
    heron:   { n: '배달부의 삿대 창', pow: 1.0, spd: 0.06, crit: 0.05, x: { eng: { toll: 0.25 } }, from: 'heron', lore: '다음 분을 부르며 짚던 긴 삿대. 곁을 지나가려면 꼭 한 번 걸린다.' },
    twin:    { n: '쌍두 송곳니', pow: 0.95, crit: 0.14, spd: 0.03, x: { eng: { critTwin: 0.5 } }, from: 'twinsnake', lore: '한쪽은 어제, 한쪽은 내일을 본 구렁이의 이빨이다. 한 머리가 물면 다른 머리도 꼭 문다.' },
    volko:   { n: '선장의 갈고리 작살', pow: 1.05, x: { skill: 'harpoon' }, from: 'volko', lore: '물길마다 걸어 당기던 통통배 선장의 작살. 이름표에 「내가 보험이오」라고 적혀 있다.' },
    keeper:  { n: '갱도지기의 곡괭이', pow: 1.35, spd: -0.08, x: { eng: { sunder: 0.06 } }, from: 'keeper', lore: '광부들이 돌 파수꾼에게 혼자 쥐여 준 곡괭이. 찍을수록 갑옷이 바위처럼 깨진다.' },
    dawn:    { n: '김철수의 깃발', pow: 1.2, x: { eng: { banner: 0.08 } }, from: 'duskking', lore: '김철수가 문 안에서 이천 년을 들고 섰던 깃발. 이제는 돌아가며 든다. 그래서 덜 무겁다.' },
    moon:    { n: '달의 창', pow: 1.05, spd: 0.04, x: { pair: 'sun', eng: { moonPhase: 0.15 } }, from: 'zone:isle', lore: '쌍둥이 가운데 아우가 벼린 창. 달처럼 차고 기운다. 해의 칼과 떨어져 있으면 시무룩하다.' },
    finish:  { n: '마무리 창', pow: 1.0, x: { eng: { exec: 0.5 } }, from: 'zone:windy', lore: '다 쓰러져 가는 놈만 골라 깊이 찌르는 사냥꾼의 창. 막타 전문이다.' },
    wyrm:    { n: '용뼈 창', pow: 1.25, x: { rng: 1 }, from: 'scn:26', lore: '뼈용이 이불 날개를 달던 날 내준 창. 「다음에 타는 사람에게」. 한 칸 더 닿는다.' },
    claw:    { n: '붉은 집게 창', pow: 1.25, x: { eng: { seal: 1, atkTick: 0.65 } }, from: 'fb_desert', lore: '앞날의 기계에서 떼어 냈다. 설명서는 없다. 그냥 문다.' }
  },
  bow: {
    shara:   { n: '여왕전갈의 꼬리 활', pow: 0.95, crit: 0.16, x: { eng: { stackHit: 0.05 } }, from: 'shara', lore: '만 명을 나르던 전갈의 꼬리로 시위를 걸었다. 같은 놈에게 쏠수록 더 깊이 박힌다.' },
    hagen:   { n: '보라매의 석궁', pow: 1.2, spd: -0.04, x: { eng: { markHit: 0.12 } }, from: 'hagen', lore: '앞만 보고 다리를 막던 석궁. 맞은 놈은 돌아가라는 말을 듣는다. 등에 표가 붙는다.' },
    harpy:   { n: '별 연 깃 활', pow: 0.9, spd: 0.10, x: { eng: { hitGauge: 0.15 } }, from: 'zone:windy', lore: '별 연의 꼬리로 살깃을 단 활. 바람을 타서 손이 바빠진다. 가끔은 쉴 틈 없이 한 발 더.' },
    pierce:  { n: '꿰뚫는 활', pow: 0.95, x: { eng: { pierce: 0.6 } }, from: 'zone:desert', lore: '모래바람을 뚫으라고 만든 활. 화살이 앞사람에서 멈출 줄을 모른다.' },
    gale:    { n: '바람 매 활', pow: 0.85, x: { eng: { atkTick: 0.8 } }, from: 'zone:coast', lore: '매처럼 연달아 내리꽂는다. 시위가 식을 틈이 없다. 팔도 그렇다.' },
    final:   { n: '마지막 한 발', pow: 0.9, crit: 0.08, x: { eng: { critX: 0.5 } }, from: 'zone:mire', lore: '화살이 하나 남았을 때 쓰던 활. 그 한 발이 유난히 아프다.' },
    scale:   { n: '기차뱀 비늘 활', pow: 0.95, x: { eng: { killBlast: 0.35, pierce: 0.35 } }, from: 'fb_coast', lore: '비늘 하나가 터지면 옆의 비늘도 터진다.' },
    hunt:    { n: '막차 활', pow: 1.0, crit: 0.04, x: { eng: { bossDmg: 0.15, giant: 0.08 } }, from: 'fb_spire', lore: '막차는 늘 마지막 한 놈까지 태우고 간다.' }
  },
  wand: {
    tormak:  { n: '황토뿔 메이스', pow: 1.25, mp: -0.10, x: { eng: { quake: 0.6 } }, from: 'tormak', lore: '산의 발목을 붙들던 거인의 뿔. 네 번 내려치면 땅이 대답한다. 밤에는 삼갈 것.' },
    king:    { n: '잠 못 드는 왕의 홀', pow: 1.05, mp: 0.15, x: { skill: 'curse' }, from: 'king', lore: '왕은 처음으로 잠들었지만 홀은 아직 안 졸리단다. 밤마다 혼자 깨어 있다.' },
    morga:   { n: '장태산 병실 향로', pow: 1.05, mp: 0.25, x: { skill: 'deathCloud' }, from: 'morga', lore: '소리 없는 병실에서 피우던 향로. 이제는 적진 쪽으로만 연기를 보낸다. 콜록.' },
    scale:   { n: '장사꾼의 저울추', pow: 1.0, x: { eng: { goldUp: 0.3 } }, from: 'zone:isle', lore: '가래울 시장에서 무게를 속이던 저울추. 이제는 우리 쪽으로만 속인다.' },
    mercy:   { n: '자비의 홀', pow: 0.9, mp: 0.15, x: { eng: { healUp: 0.35 } }, from: 'zone:stone', lore: '사람들이 계족산을 넘으며 돌려 쥐던 홀. 쥐면 고치는 손이 후해진다.' },
    bell:    { n: '새벽 종 메이스', pow: 1.1, x: { dtype: 'holy', eng: { slay: { undead: 0.25, demon: 0.25 } } }, from: 'zone:end', lore: '어스름이 짙을 때마다 치던 종을 녹였다. 잔상과 짙은 그늘은 이 소리를 못 견딘다.' },
    horn:    { n: '증기 황소의 뿔', pow: 1.05, x: { eng: { gaugeSap: 6, knock: 0.2 } }, from: 'fb_windy', lore: '콧김이 아직 샌다. 들이받으면 멀리 날아간다.' }
  },
  staff: {
    pippin:  { n: '까치의 만능열쇠', pow: 0.9, mp: 0.4, crit: 0.08, x: { eng: { mpRefund: 0.3 } }, from: 'pippin', lore: '무슨 문이든 여는데 제 집만 못 열던 열쇠다. 마나를 쓴 줄 알았는데 그대로다.' },
    orbel:   { n: '별 보는 탑의 자', pow: 1.0, x: { eng: { far: 0.05 } }, from: 'orbel', lore: '밀알이 꺼진 별 사이를 재던 자. 멀리 있는 것일수록 정확히 잰다. 아직 못 잰 별이 많다.' },
    apostle: { n: '잿불 지팡이', pow: 1.25, mp: -0.15, x: { eng: { mpDmg: 0.2 } }, from: 'apostle', lore: '길을 태우던 불씨를 화로에 거둬 담았다. 마나를 태워 키운다. 가득 찼을 때 가장 뜨겁다.' },
    echo:    { n: '메아리 지팡이', pow: 0.95, mp: 0.1, x: { eng: { echo: 0.2 } }, from: 'zone:mire', lore: '두 탑 사이에서 돌아오던 메아리를 담았다. 주문이 가끔 한 번 더 나간다. 가끔 한 번 더.' },
    lamp:    { n: '마른샘 등불', pow: 0.95, x: { eng: { killHp: 0.08, killMp: 0.08 } }, from: 'zone:desert', lore: '미호동 모래톱을 지키던 등불. 꺼질 듯하다가 다시 붙는다. 든 사람도 그렇다.' },
    spark:   { n: '불티 지팡이', pow: 1.05, x: { eng: { splash: 0.6 } }, from: 'zone:ash', lore: '원동의 불씨를 품은 지팡이. 한 놈을 치면 옆 놈도 같이 뜨겁다.' },
    lost:    { n: '검은물 지팡이', pow: 1.0, mp: 0.1, x: { eng: { mpDmg: 0.12, mpRefund: 0.2 } }, from: 'fb_mire', lore: '꺼진 가로등 밑에 고였던 물을 담았다. 한번 스미면 안 나온다. 마나만 빼고.' }
  },
  heavy: {
    bargan:  { n: '불목 흉갑', def: 1.2, res: 0.7, hp: 0.8, x: { eng: { cover: 0.12 } }, from: 'bargan', lore: '억쇠가 발 시릴 때 덮던 쇠판. 거인 것이라 품이 크다. 곁에 선 사람까지 덮는다. 따뜻하다.' },
    warden:  { n: '돌장승의 흉갑', def: 1.35, res: 0.3, spd: -0.06, x: { eng: { capHit: 0.5 } }, from: 'warden', lore: '섬을 받치던 돌장승이 어깨에서 떼어 준 돌. 무겁고, 세게 맞을수록 잘 안 깨진다.' },
    gate:    { n: '소제동 뒷문 빗장', def: 1.25, res: 0.9, x: { eng: { tauntT: 3 } }, from: 'gatekeeper', lore: '도깨비가 샅바처럼 두르던 문의 빗장. 가슴에 대면 둘레의 적이 자꾸 이 문부터 두드린다.' },
    roen:    { n: '맏형의 등불 갑옷', def: 1.1, res: 1.0, x: { lead: { def: 1.10 } }, from: 'roen', lore: '동생들 등불 열둘을 달던 갑옷. 곁에 선 사람까지 환하다. 하나쯤 나눠 달아도 된다.' },
    wyrm:    { n: '뼈용 비늘 갑옷', def: 1.2, res: 1.2, x: { eng: { shieldLow: 0.25 } }, from: 'bonewyrm', lore: '뼈용에게 남아 있던 마지막 비늘들. 위태로울 때 턱 밑 비늘이 한 번 일어선다.' },
    mirror:  { n: '되받는 방패갑', def: 1.15, res: 0.6, x: { eng: { reflect: 0.25 } }, from: 'zone:stone', lore: '계족산 석공들이 바위를 깎아 덧댄 갑옷. 맞은 것의 얼마쯤은 꼭 갚는다.' },
    wall:    { n: '마지막 성벽', def: 1.2, res: 0.8, x: { eng: { lone: 0.3 } }, from: 'zone:ash', lore: '무너진 시장 입구에서 끝까지 서 있던 사람의 갑옷. 혼자일수록 단단하다.' },
    elder:   { n: '맏이의 갑옷', def: 1.15, res: 0.7, hp: 0.4, x: { pair: 'bro', eng: { guardAlly: 0.2 } }, from: 'zone:end', lore: '먼저 떠난 형이 남긴 갑옷. 곁의 동생들이 맞을 매를 나눠 맞는다. 막내가 곁에 서면 괜히 더 단단해진다.' },
    heal:    { n: '아무는 비늘 갑옷', def: 1.1, res: 0.6, x: { eng: { hpRegen: 0.014 } }, from: 'zone:end', lore: '보문산 불마루의 용암 도마뱀 비늘로 엮었다. 긁혀도 금세 아문다. 좀 가렵긴 하다.' },
    watch:   { n: '돌장군의 갑옷', def: 1.2, res: 0.9, x: { eng: { teleRes: 0.4, stRes: 0.5 } }, from: 'fb_stone', lore: '지킬 왕릉이 없어졌다. 그래도 서 있었다.' },
    coal:    { n: '석탄 거인의 갑옷', def: 1.1, res: 0.7, hp: 0.4, x: { eng: { counter: 0.2, hurtGauge: 3 } }, from: 'fb_ash', lore: '맞을수록 불씨가 살아난다.' }
  },
  light: {
    shewolf: { n: '늑대골 털가죽', def: 0.9, res: 0.5, spd: 0.08, x: { eng: { killQuick: 0.15 } }, from: 'shewolf', lore: '늑대골에 깔려 있던 털가죽. 어미 것은 아니다. 한 놈을 잡으면 발이 더 가벼워진다.' },
    tomb:    { n: '돌사자의 갈기', def: 1.25, res: 1.0, spd: -0.03, x: { eng: { stand: 0.2 } }, from: 'tombbeast', lore: '둑의 금을 내내 물고 있던 돌사자의 갈기. 가만히 서 있을수록 돌처럼 단단해진다.' },
    basil:   { n: '살살이의 비늘옷', def: 0.85, res: 0.8, spd: 0.10, x: { eng: { shed: 1 } }, from: 'basil', lore: '막차 역무원이 벗어 둔 허물. 독은 빠지고 날램만 남았다. 가끔 또 허물을 벗는다.' },
    swarm:   { n: '왕파리의 겉날개', def: 0.85, res: 0.7, spd: 0.10, x: { eng: { gaugeSap: 10 } }, from: 'swarm', lore: '거인네 시장의 보통 파리 날개다. 우리한테는 갑옷이다. 맞은 놈은 손을 휘젓느라 바쁘다.' },
    young:   { n: '막내의 가죽옷', def: 0.95, res: 0.6, spd: 0.05, x: { pair: 'bro', eng: { hurtGauge: 4 } }, from: 'zone:ash', lore: '형을 따라나선 막내의 가죽옷. 맞으면서 큰다. 형 갑옷과 같은 문장이다. 물려 입은 건 아니다.' },
    trick:   { n: '요술쟁이 망토', def: 0.85, res: 0.7, x: { eng: { eva: 0.15 } }, from: 'zone:windy', lore: '엑스포공원 장터 요술쟁이의 망토. 맞을 때가 되면 가끔 자리에 없다.' },
    rage:    { n: '광전사의 가죽', def: 0.9, res: 0.4, x: { eng: { rage: 0.5 } }, from: 'zone:coast', lore: '겁주려고 입던 가죽. 다칠수록 눈빛이 바뀐다. 입은 쪽이.' },
    post:    { n: '파발꾼 가죽옷', def: 0.85, res: 0.5, spd: 0.04, x: { mvm: 0.25, eng: { killGauge: 20 } }, from: 'zone:dawn', lore: '갑천 둔치 파발꾼의 옷. 멈춰 서는 법을 잊었다. 「가는 중이다」가 입버릇이었다.' },
    wolf:    { n: '외눈 늑대 가죽옷', def: 0.9, res: 0.5, spd: 0.05, x: { eng: { fightGauge: 40 } }, from: 'fb_dawn', lore: '늑대왕은 늘 먼저 물었다.' },
    road:    { n: '먼 길 가죽옷', def: 0.85, res: 0.5, spd: 0.03, x: { mvm: 0.15, eng: { restGauge: 2 } }, from: 'zone:dawn', lore: '쉴 줄 아는 사람이 멀리 간다.' }
  },
  robe: {
    nuri:    { n: '달못 물빛 로브', def: 0.8, res: 1.35, spd: 0.04, x: { eng: { wash: 0.03 } }, from: 'nuri', lore: '달못 아씨가 열네 해 만에 벗은 옷. 마법이 물결처럼 흩어지고, 몸에 붙은 것은 씻겨 나간다.' },
    belmar:  { n: '종지기의 로브', def: 0.7, res: 1.1, mp: 0.45, hp: -1.5, x: { eng: { manaShield: 0.25 } }, from: 'belmar', lore: '모두를 쉬게 하려던 종지기의 옷. 마나는 넘치고, 목숨은 조금 빌려 간다.' },
    ilva:    { n: '학날개 휘장', def: 0.9, res: 1.4, x: { skill: 'slow', eng: { immune: { slow: 1 } } }, from: 'ilva', lore: '얼어붙은 온천 김으로 지은 날개옷. 스치는 것마다 느려진다. 졸리기도 하다.' },
    glacia:  { n: '고드름의 서리 비늘', def: 1.0, res: 1.5, x: { eng: { chillBack: 0.3 } }, from: 'glacia', lore: '파도를 통째로 얼린 용의 비늘. 마법이 미끄러진다. 붙어서 때린 손이 곱는다. 여름에도 차다.' },
    ghost:   { n: '저쪽 전민동의 외투', def: 0.6, res: 1.3, spd: 0.05, x: { eng: { undying: 3 } }, from: 'zone:mire', lore: '저쪽 전민동 회관에 걸려 있던 외투. 쓰러질 때 한 번 안개가 된다. 가볍고, 조금 춥다.' },
    star:    { n: '별빛 로브', def: 0.75, res: 1.2, x: { eng: { ultUp: 0.5 } }, from: 'zone:spire', lore: '꺼진 별이 마지막으로 보낸 빛을 받아 짠 로브. 이제야 도착했다. 그래서 빠르다.' },
    clear:   { n: '맑은 샘 로브', def: 0.8, res: 1.25, x: { eng: { immune: { poison: 1, slow: 1 } } }, from: 'zone:desert', lore: '샘이 다시 솟던 날 그 물로 빨았다. 중독도 둔화도 안 묻는다.' },
    well:    { n: '샘솟는 로브', def: 0.75, res: 1.1, mp: 0.3, x: { eng: { mpRegen: 0.016 } }, from: 'zone:isle', lore: '가래울 섬 우물지기의 로브. 섬이 가라앉아도 마를 날은 없었다.' },
    moss:    { n: '이끼 두루마기', def: 0.75, res: 1.1, mp: 0.15, x: { eng: { itemUp: 0.5 } }, from: 'fb_isle', lore: '등대가 오래 걸치고 있던 이끼다.' }
  },

  fist: {
    mill:    { n: '돌절구 권갑', pow: 1.05, spd: 0.02, x: { eng: { grind: 0.8 } }, from: 'zone:dawn', lore: '거꾸로 매달렸던 방앗간의 돌절구를 깎았다. 세 번 찧으면 한 번은 꼭 빻인다. 쿵덕.' },
    tide:    { n: '밀물 수투', pow: 0.95, spd: 0.06, x: { eng: { knock: 0.2 } }, from: 'zone:coast', lore: '대청호 잠수부들이 끼던 수투. 밀물처럼 밀고 썰물처럼 빠진다. 손이 늘 짜다.' },
    cloud:   { n: '구름 망루 권갑', pow: 1.0, crit: 0.08, x: { eng: { critChain: 0.5 } }, from: 'zone:mire', lore: '원촌교 망루에서 벼락을 맞고도 멀쩡했던 권갑. 세게 치면 번개가 옆으로 튄다. 머리가 선다.' },
    ember:   { n: '잿불 권갑', pow: 1.15, spd: -0.03, x: { eng: { rampUp: 0.04 } }, from: 'zone:ash', lore: '원동 불가마 바닥에서 주운 권갑. 처음엔 미지근하다가 칠수록 달아오른다.' },
    crack:   { n: '바위 가르는 권갑', pow: 1.0, crit: 0.05, x: { eng: { sunder: 0.04, stackHit: 0.04 } }, from: 'zone:stone', lore: '같은 자리를 자꾸 치면 바위도 갈라진다.' },
    pack:    { n: '몰이꾼 권갑', pow: 1.0, spd: 0.03, x: { eng: { splash: 0.3, killGauge: 15 } }, from: 'zone:spire', lore: '무리는 한꺼번에 몰아야 한다.' }
  },
  gi: {
    wind:    { n: '바람재 띠 도복', def: 0.85, res: 0.7, spd: 0.05, x: { eng: { counter: 0.25 } }, from: 'zone:windy', lore: '바람재 고갯마루 도장의 띠 도복. 바람이 밀면 되밀라고 배웠다. 관장님은 일흔이다.' },
    isle:    { n: '섬 절 도복', def: 0.9, res: 0.9, x: { eng: { healCrit: 0.3 } }, from: 'zone:isle', lore: '가래울 섬 절에서 아침마다 마당을 쓸던 도복. 한 대 세게 칠 때마다 누군가 낫는다. 스님도 까닭은 모른다.' },
    sand:    { n: '모래 수행자 도복', def: 0.95, res: 0.75, hp: 0.3, x: { eng: { ultCleanse: 0.1 } }, from: 'zone:desert', lore: '미호동 모래톱에서 고행하던 수행자가 벗어 둔 도복. 크게 한 번 털면 모래와 함께 나쁜 기운도 떨어진다.' },
    spire:   { n: '파계승의 도복', def: 1.0, res: 0.6, x: { eng: { giant: 0.12 } }, from: 'zone:spire', lore: '시계탑에 큰 놈 잡으러 올라갔다가 내려오지 않은 파계승의 도복. 상대가 클수록 신이 난다.' }
  }
};
DS.UNIQ = UNIQ;

DS.UNIQ_NEW = ['sword.oath', 'sword.thirst', 'sword.blood', 'sword.first', 'sword.sun', 'lance.moon', 'lance.finish', 'lance.wyrm', 'bow.pierce', 'bow.gale', 'bow.final',
  'wand.scale', 'wand.mercy', 'wand.bell', 'staff.echo', 'staff.lamp', 'staff.spark', 'heavy.mirror', 'heavy.wall', 'heavy.elder', 'heavy.heal',
  'light.young', 'light.trick', 'light.rage', 'light.post', 'robe.star', 'robe.clear', 'robe.well', 'fist.mill', 'fist.tide', 'fist.cloud', 'fist.ember', 'gi.wind', 'gi.isle', 'gi.sand', 'gi.spire'];
var PAIR_NAME = { sun: ['해의 칼', '달의 창'], bro: ['맏이의 갑옷', '막내의 가죽옷'] };

var ENG_TXT = {
  killDrain: function (v) { return '적을 쓰러뜨릴 때마다 흡혈 +' + pm(v) + '% (그 싸움 동안, 6번까지)'; },
  pierce: function (v) { return '기본 공격이 맞힌 적 뒤(두 칸 안)의 적도 꿰뚫는다 (' + pct(v) + '% 피해)'; },
  echo: function (v) { return '기술이 ' + pct(v) + '% 확률로 한 번 더 나간다 (필살기 제외)'; },
  lone: function (v) { return '2칸 안에 다른 가주가 없거나 홀로 남으면 받는 피해 −' + pct(v) + '%, 주는 피해 +' + pct(v) + '%'; },
  curse: function (v) { return '저주: 싸우는 동안 초마다 최대 HP의 ' + pm(v) + '%를 잃는다 (30% 아래로는 깎이지 않는다)'; },
  ultUp: function (v) { return '필살 게이지가 ' + pct(v) + '% 빨리 찬다 (필살기가 깨어난 사람)'; },
  exec: function (v) { return 'HP 30% 아래인 적에게 주는 피해 +' + pct(v) + '%'; },
  rage: function (v) { return '잃은 HP만큼 주는 피해가 는다 (빈사일 때 +' + pct(v) + '%)'; },
  hpRegen: function (v) { return '싸우는 동안 초마다 최대 HP의 ' + pm(v) + '% 회복'; },
  splash: function (v) { return '기본 공격이 맞힌 적 둘레의 적에게도 ' + pct(v) + '% 피해'; },
  goldUp: function (v) { return '쓰러뜨린 적의 골드 +' + pct(v) + '%'; },
  healUp: function (v) { return '치유 기술의 회복량 +' + pct(v) + '%'; },
  critX: function (v) { return '치명타 피해 +' + pct(v) + '% (기본 150%)'; },
  killHp: function (v) { return '적을 쓰러뜨리면 HP ' + pct(v) + '% 회복'; },
  killGauge: function (v) { return '적을 쓰러뜨리면 게이지 +' + Math.round(v); },
  reflect: function (v) { return '받은 피해의 ' + pct(v) + '%를 때린 적에게 돌려준다'; },
  eva: function (v) { return '적의 기본 공격을 ' + pct(v) + '% 확률로 피한다'; },
  atkTick: function (v) { return '기본 공격에 드는 게이지 −' + pct(1 - v) + '%'; },
  mpRegen: function (v) { return '싸우는 동안 마나가 초마다 최대치의 ' + pm(v) + '% 더 찬다'; },
  immune: function (v) { return Object.keys(v).map(function (q) { return (DS.STATUS[q] || { name: q }).name; }).join(', ') + '에 걸리지 않는다'; },
  slay: function (v) { var ks = Object.keys(v); return (ks.indexOf('undead') >= 0 && ks.indexOf('demon') >= 0 ? '잔상, 짙은 그늘' : ks.join(', ')) + '에게 주는 피해 +' + pct(v[ks[0]]) + '%'; },
  bossDmg: function (v) { return '보스에게 주는 피해 +' + pct(v) + '%'; },
  teleRes: function (v) { return '예고된(붉은 칸) 기술로 받는 피해 −' + pct(v) + '%'; },
  stRes: function (v) { return '나쁜 상태에 걸리는 시간 −' + pct(v) + '%'; },

  fightGauge: function (v) { return '싸움이 붙으면 게이지 +' + Math.round(v); },
  killRally: function (v) { return '적을 쓰러뜨리면 3칸 안 다른 우리 편의 게이지 +' + Math.round(v); },
  itemUp: function (v) { return '약초, 마나초의 효과 +' + pct(v) + '%, 쓸 때 드는 게이지 절반'; },
  restGauge: function (v) { return '쉬는 동안 게이지가 ' + pct(v) + '% 더 빨리 찬다'; },
  seal: function () { return '기술과 필살기를 쓸 수 없다. 기본 공격과 물건만 쓴다'; },

  flour: function (v) { return '기본 공격에 맞은 적은 3초 동안 주는 피해 −' + pct(v) + '%'; },
  burnHit: function (v) { return '기본 공격이 ' + pct(v) + '% 확률로 화상을 입힌다'; },
  killBlast: function (v) { return '쓰러뜨린 적이 터져 곁의 적에게 ' + pct(v) + '% 피해'; },
  firstHit: function (v) { return '싸움마다 처음 치는 적에게 첫 기본 공격 피해 +' + pct(v) + '%'; },
  toll: function (v) { return '곁에 붙은 적에게 초마다 공격의 ' + pct(v) + '%만큼 피해를 준다 (통행세)'; },
  critTwin: function (v) { return '치명타가 나면 같은 적을 한 번 더 친다 (' + pct(v) + '% 피해)'; },
  sunder: function (v) { return '기본 공격이 맞힌 적의 방어 −' + pct(v) + '% (8초, 5번까지 쌓인다)'; },
  banner: function (v) { return '나와 2칸 안 우리 가주가 주는 피해 +' + pct(v) + '%'; },
  moonPhase: function (v) { return '8초마다 달이 차고 기운다: 찰 때 주는 피해 +' + pct(v) + '%, 기울 때 받는 피해 −' + pct(v) + '%'; },
  stackHit: function (v) { return '같은 적을 이어서 칠 때마다 기본 공격 피해 +' + pct(v) + '% (5번까지)'; },
  markHit: function (v) { return '기본 공격이 맞힌 적에게 표식 (6초, 받는 피해 +' + pct(v) + '%)'; },
  hitGauge: function (v) { return '기본 공격이 맞으면 ' + pct(v) + '% 확률로 게이지 +25'; },
  quake: function (v) { return '기본 공격 네 번째마다 땅이 울려 곁의 적 모두에게 ' + pct(v) + '% 피해, 게이지 −10'; },
  mpRefund: function (v) { return '기술을 쓰면 ' + pct(v) + '% 확률로 든 마나를 돌려받는다'; },
  far: function (v) { return '멀리 있는 적일수록 주는 피해 +' + pct(v) + '% (한 칸마다, ' + pct(v * 5) + '%까지)'; },
  mpDmg: function (v) { return '마나가 찰수록 주는 피해가 는다 (가득일 때 +' + pct(v) + '%)'; },
  killMp: function (v) { return '적을 쓰러뜨리면 마나 ' + pct(v) + '% 회복'; },
  cover: function (v) { return '곁에 선 우리 편이 받는 피해 −' + pct(v) + '%'; },
  capHit: function (v) { return '한 번에 최대 HP의 15%가 넘는 피해는 넘는 몫을 ' + pct(v) + '% 덜 받는다'; },
  tauntT: function (v) { return '싸우는 동안 8초마다 2칸 안의 적을 ' + (Math.round(v * 10) / 10) + '초 동안 도발한다'; },
  shieldLow: function (v) { return 'HP가 40% 아래로 처음 떨어지면 최대 HP ' + pct(v) + '%의 보호막 (싸움마다 한 번)'; },
  guardAlly: function (v) { return '2칸 안의 다른 가주가 받는 피해의 ' + pct(v) + '%를 대신 받는다'; },
  killQuick: function (v) { return '적을 쓰러뜨리면 5초 동안 행동 소모 −' + pct(v) + '%'; },
  stand: function (v) { return '제자리에 서 있을수록 받는 피해가 준다 (2초마다 −' + pm(v / 4) + '%, ' + pct(v) + '%까지)'; },
  shed: function (v) { return '12초마다 허물을 벗어 다음에 받는 공격 ' + (v >= 1 ? '하나를 막는다' : '하나의 ' + pct(v) + '%를 막는다'); },
  gaugeSap: function (v) { return '기본 공격이 맞힌 적의 게이지 −' + Math.round(v); },
  hurtGauge: function (v) { return '맞을 때마다 게이지 +' + (Math.round(v * 10) / 10); },
  wash: function (v) { return '싸우는 동안 8초마다 나쁜 상태를 씻고 HP ' + pm(v) + '% 회복'; },
  manaShield: function (v) { return '받는 피해의 ' + pct(v) + '%를 HP 대신 마나로 받는다'; },
  chillBack: function (v) { return '붙어서 때린 적을 ' + pct(v) + '% 확률로 둔화시킨다'; },
  undying: function (v) { return '쓰러질 피해를 받으면 HP 1로 버티고 ' + (Math.round(v * 10) / 10) + '초 동안 맞지 않는다 (싸움마다 한 번)'; },
  grind: function (v) { return '기본 공격 세 번째마다 한 번 더 친다 (' + pct(v) + '% 피해)'; },
  knock: function (v) { return '기본 공격이 ' + pct(v) + '% 확률로 적을 한 칸 밀어내고 게이지 −10'; },
  critChain: function (v) { return '치명타가 나면 번개가 곁의 적 둘에게 튄다 (' + pct(v) + '% 피해)'; },
  rampUp: function (v) { return '싸움이 길어질수록 달아오른다 (5초마다 주는 피해 +' + pct(v) + '%, ' + pct(v * 6) + '%까지)'; },
  counter: function (v) { return '붙어서 때린 적에게 ' + pct(v) + '% 확률로 되친다 (60% 피해)'; },
  ultCleanse: function (v) { return '필살기를 쓰면 3칸 안 우리 편의 나쁜 상태를 씻고 HP ' + pct(v) + '% 회복'; },
  healCrit: function (v) { return '치명타가 나면 3칸 안 가장 다친 우리 편을 준 피해의 ' + pct(v) + '%만큼 고친다'; },
  giant: function (v) { return '나보다 최대 HP가 많은 적에게 주는 피해 +' + pct(v) + '%'; }
};

DS.GEAR_GRADE = [null, { name: '보통', tag: '', col: '#efe6d0' }, null, null, { name: '유니크', tag: '유니크', col: '#b181e6' }, { name: '전설', tag: '전설', col: '#f0b64a' }];
DS.GEAR_UQ = 4; DS.GEAR_LEG = 5;
DS.gearTag = function (g) { var G = g && DS.GEAR_GRADE[g.grade]; return G ? G.tag : ''; };
DS.gearCol = function (gr) { var G = DS.GEAR_GRADE[gr >= 5 ? 5 : gr >= 2 ? 4 : 1]; return G.col; };

var LEAD_TXT = { at: '공격', def: '방어', spd: '행동 회복', hp: 'HP', res: '마방' };


var gear0 = DS.gear, cache = Object.create(null), cacheN = 0;
function refTe() { return DS.gearTe(DS.gearRefL()); }
function sellTe() { return DS.gearTe(DS.gearSellL ? DS.gearSellL() : DS.gearRefL()); }      // 4.2.0: 팔 때는 출전과 상관없는 기준 레벨 (meta.js DS.gearSellL: 쉬게 해도 그대로)





var grain = {
  sword: ['첫 칼', 'firstHit', 0.08], lance: ['돌파', 'firstHit', 0.08],
  bow: ['두 발', 'critTwin', 0.10], fist: ['연타', 'critTwin', 0.10],
  wand: ['잔불', 'mpRefund', 0.06], staff: ['샘물', 'mpRefund', 0.06],
  heavy: ['마지막 벽', 'shieldLow', 0.04], gi: ['버팀', 'shieldLow', 0.04],
  light: ['선발', 'fightGauge', 6], robe: ['새벽빛', 'fightGauge', 6]
};
var steps = [3, 6, 9, 12, 20];
function temper(g, next, cls) {
  var row = g && grain[g.cat];
  if (!row) return null;
  var tier = steps.filter(function (n) { return g.enh >= n; }).length + (next ? 1 : 0);
  if (!tier || tier > steps.length) return null;
  var off = cls && !DS.gearFits(cls, g), v = row[2] * tier * (off ? DS.GEAR_OFF : 1);
  return { at: steps[tier - 1], name: row[0], key: row[1], v: v, text: ENG_TXT[row[1]](v) };
}
DS.temper = temper;
function tempered(g) {
  var x = temper(g);
  if (x) engAdd(g.fx || (g.fx = {}), x.key, x.v);
  return g;
}
function plain(g) {
  g.grade = 1; g.affix = []; g.special = []; g.lore = ''; g.uniq = false; g.fx = null;
  Object.defineProperty(g, 'sell', { enumerable: true, configurable: true, get: function () { return Math.max(1, Math.round(Math.round(DS.gearPrice(sellTe()) * (g.pk || 1) * (1 + g.enh * 0.5) / 10) * 10 * (DS.DROP && DS.DROP.plain ? DS.DROP.plain.sell : 0.1))); } });
  return tempered(g);
}
function uniqOf(id) {
  var a = id.indexOf('.'); if (a < 1) return null;
  var c = id.slice(0, a), l = id.slice(a + 1).split(/[~+]/)[0];
  return own(UNIQ, c) && own(UNIQ[c], l) ? UNIQ[c][l] : null;
}
function fxAdd(f, k, v) { f[k] = (f[k] || 0) + v; }
function engAdd(f, kind, v) {
  var e = f.eng = f.eng || {};
  if (kind === 'slay') { e.slay = e.slay || {}; fxAdd(e.slay, 'undead', v); fxAdd(e.slay, 'demon', v); }
  else if (kind === 'slow' || kind === 'poison') { e.hitSt = e.hitSt || {}; fxAdd(e.hitSt, kind, v); }
  else if (kind === 'atkTick') e.atkTick = (e.atkTick || 1) * (1 - v);
  else fxAdd(e, kind, v);
}
function engText(e) {
  var out = [];
  for (var k in e) if (own(e, k) && ENG_TXT[k]) out.push(ENG_TXT[k](e[k]));
  return out;
}
function build(id) {
  var q = id.split('+'), en = 0;
  if (q.length > 2) return null;
  if (q.length === 2) { if (!DS.ENH_RE.test(q[1])) return null; en = +q[1]; }
  var ax = q[0].split('~'); if (ax.length > 3) return null;
  var p = ax[0].split('.'); if (p.length !== 2 || !own(DS.GEAR_CAT, p[0])) return null;
  var C = DS.GEAR_CAT[p[0]], U = own(UNIQ, p[0]) && own(UNIQ[p[0]], p[1]) ? UNIQ[p[0]][p[1]] : null, aD = DS.aDef(refTe()), g, k, i;
  if (!C || !C.slot || (en && ((C.slot !== 'w' && C.slot !== 'a') || en > (U && U.x && U.x.nobrk ? DS.ENH.rateN.length - 1 : DS.ENH.max)))) return null;
  var X = (U && U.x) || {}, ex = X.enx || 1;
  if (X.pouch && (ax.length !== 1 || en >= DS.bellNotice.chance.length)) return null;
  if (U) {
    var wE = C.slot === 'w' ? en : 0, aE = C.slot === 'a' ? en : 0;
    g = { cat: p[0], line: p[1], slot: C.slot, kind: C.name, note: '', enh: en, pk: 1,
      k: { pow: U.pow || 0, def: U.def || 0, res: U.res || 0, hp: (C.slot === 'a' ? 2 : 0) + (U.hp || 0) },
      amp: DS.ENH.amp * wE * ex, ad: DS.ENH.ad * aE * ex, crit: (U.crit || 0) + DS.ENH.crit * wE * ex, spd: U.spd || 0, mp: U.mp || 0 };
  } else {
    var b = gear0(ax[0] + (en ? '+' + en : '')); if (!b) return null;
    g = { cat: b.cat, line: b.line, slot: b.slot, kind: b.kind, note: b.note, enh: b.enh, pk: b.pk, k: { pow: b.k.pow, def: b.k.def, res: b.k.res, hp: b.k.hp }, amp: b.amp, ad: b.ad, crit: b.crit, spd: b.spd, mp: b.mp };
  }
  g.id = id; g.base = q[0]; g.core = ax[0]; g.uniq = !!U; g.lore = U ? U.lore : ''; g.affix = []; g.special = []; g.from = U ? U.from : '';
  var f = {}, list = [], hi = false, big = false;
  if (U && U.bound) { g.bound = true; g.special.push('토벌 전용 · 판매 및 제물 불가'); }
  if (U && U.x) {
    for (k in X) {
      if (k === 'lead') { f.lead = {}; for (i in X.lead) { f.lead[i] = X.lead[i]; g.special.push(LEAD_TXT[i] + ' +' + pct(X.lead[i] - 1) + '%'); } }
      else if (k === 'pouch') {
        g.pouch = X.pouch + en;
        engAdd(f, 'huntGold', g.pouch);
        g.special.push('모든 병과 · 사냥 골드 ' + g.pouch + '배 · ' + DS.bellNotice.huntRule);
        g.special.push(DS.bellNotice.enhRule);
      }
      else if (k === 'ult') { f.ult = X.ult; g.special.push('장착 중 필살기 교체 · ' + DS.SKILLS[X.ult].name); }
      else if (k === 'skill') { f.skills = [X.skill]; var skn = DS.SKILLS[X.skill].name, skc = skn.charCodeAt(skn.length - 1); g.special.push('기술 「' + skn + '」' + (skc >= 0xAC00 && skc <= 0xD7A3 && (skc - 0xAC00) % 28 ? '을' : '를') + ' 쓸 수 있다'); }      // 받침에 맞춘 조사
      else if (k === 'drain') { f.drain = X.drain; g.special.push('준 피해의 ' + pct(X.drain) + '%만큼 HP 회복'); }
      else if (k === 'hpm') { f.hpm = X.hpm; g.special.push('최대 HP ' + (X.hpm < 1 ? '−' : '+') + Math.abs(pct(X.hpm - 1)) + '%'); }
      else if (k === 'rng') { f.rng = X.rng; g.special.push('사거리 +' + X.rng); }
      else if (k === 'mvm') { f.mvm = 1 - X.mvm; g.special.push('이동에 드는 게이지 −' + pct(X.mvm) + '%'); }
      else if (k === 'dtype') { f.dtype = X.dtype; g.special.push('기본 공격이 ' + (X.dtype === 'holy' ? '신성' : X.dtype) + ' 속성이 된다 (마공으로 친다)'); }
      else if (k === 'eng') { f.eng = DS.fxMerge(f.eng, X.eng); g.special = g.special.concat(engText(X.eng)); }
      else if (k === 'enx') g.special.push('강화 효과가 ' + X.enx + '배 (단계마다 공격, 마공 +' + pct(DS.ENH.amp * X.enx) + '%, 치명타 +' + pct(DS.ENH.crit * X.enx) + '%)');
      else if (k === 'anycls') { g.anycls = true; g.special.push('어느 병과든 제 힘을 낸다: 병과가 맞지 않아도 수치가 깎이지 않는다'); }      // 8.9.27 (주인의 말): 아수라파천검
      else if (k === 'nobrk') { g.nobrk = true; g.special.push('닳지 않는다: 강화에 실패해도 부서지지 않는다. 대신 +5부터 잘 안 된다 (40%, 30%, 20%, 그 뒤 10%)'); g.special.push('+' + (DS.ENH.rateN.length - 1) + '까지 강화된다. +' + DS.ENH.big.from + '부터는 성공 ' + DS.ENH.big.top + '%, 그대로 ' + (100 - DS.ENH.big.top - DS.ENH.big.p) + '%, 대실패 ' + DS.ENH.big.p + '%. 대실패하면 한 단계 내려간다'); }
      else if (k === 'pair') {
        f.eng = DS.fxMerge(f.eng, { pair: X.pair + '.' + p[0] });
        var pn = PAIR_NAME[X.pair] || [], other = pn.filter(function (n) { return n !== U.n; })[0] || '짝';
        var oc = other.charCodeAt(other.length - 1), ojo = oc >= 0xAC00 && oc <= 0xD7A3 && (oc - 0xAC00) % 28 ? '을' : '를';      // 받침에 맞춘 조사
        g.special.push('짝 장비: 「' + other + '」' + ojo + ' 든 가주와 함께 싸우면 둘 다 주는 피해 +15%, 받는 피해 −10%');
        g.pair = X.pair;
      }
    }
  }
  for (i = 1; i < ax.length; i++) {
    var m = /^([a-z]+)([1-9])?$/.exec(ax[i]), A = m && own(AFFIX, m[1]) ? AFFIX[m[1]] : null;
    if (!A || !!A[3] !== !!m[2]) return null;                                  // 모르는 옵션, 눈금이 어긋난 옵션
    if (list.length && (axPre(A) || !list[0].pre)) return null;                // 접두 → 접미 순서, 각각 하나
    var roll = m[2] ? +m[2] : 0, v = axVal(A, roll), e = A[4];
    list.push({ pre: axPre(A), A: A }); if (A[6]) hi = true; if (roll >= 7) big = true;
    g.affix.push({ key: m[1], name: A[1], desc: axDesc(A, v, aD), pre: axPre(A), roll: roll, v: v });
    var mul = function (key) { return e[key] === 1 ? v : e[key] < 0 ? e[key] : v * e[key]; };
    if (e.powp) g.k.pow = g.k.pow * (1 + mul('powp'));
    if (e.amp) g.amp += mul('amp'); if (e.crit) g.crit += mul('crit'); if (e.spd) g.spd += mul('spd'); if (e.mp) g.mp += mul('mp');
    if (e.defp) g.k.def += mul('defp'); if (e.resp) g.k.res += mul('resp'); if (e.hpp) g.k.hp += mul('hpp');
    if (e.drain) fxAdd(f, 'drain', v);
    if (e.hpm) f.hpm = (f.hpm || 1) * (e.hpm === 1 ? 1 + v : e.hpm);
    if (e.rng) fxAdd(f, 'rng', 1);
    if (e.mvm) f.mvm = (f.mvm || 1) * (1 - v);
    if (e.trait) f.trait = e.trait; if (e.passive) f.passive = e.passive; if (e.mt) f.mt = e.mt; if (e.dtype) f.dtype = e.dtype;
    if (e.tags) f.tags = (f.tags || []).concat([e.tags]);
    if (e.skill) f.skills = (f.skills || []).concat([e.skill]);
    if (e.lead) { f.lead = f.lead || {}; f.lead[e.lead] = (f.lead[e.lead] || 1) * (1 + v); }
    if (e.eng) engAdd(f, e.eng, v);
  }

  g.affix.forEach(function (a) { var A = AFFIX[a.key]; if (A[5].indexOf('{n}') >= 0) Object.defineProperty(a, 'desc', { enumerable: true, configurable: true, get: function () { return axDesc(A, a.v, DS.aDef(refTe())); } }); });
  var any = false; for (k in f) any = true;
  g.fx = any ? f : null;
  g.grade = U ? 5 : list.length ? 4 : 1;
  g.hi = !U && (hi || big);      // 높은 굴림 (옛 영웅) — 등급 이름으로 드러내지 않는다. 한꺼번에 팔 때 남겨 둔다 (keepWhy)
  var pre = g.affix.filter(function (a) { return a.pre; })[0], suf = g.affix.filter(function (a) { return !a.pre; })[0];
  var bare = U ? U.n : gear0(ax[0]).name;
  g.short = (pre ? pre.name + ' ' : '') + bare + (en ? ' +' + en : '');      // 이름 줄에 쓰는 짧은 이름 (접미는 둘째 줄로)
  g.name = g.short + (suf ? ' 〈' + suf.name + '〉' : '');
  DS.gearLive(g);

  if (g.grade >= 4) {
    var gk = U ? 3 : 1.2 + (g.hi ? 0.4 : 0); g.affix.forEach(function (a) { gk += a.roll ? 0.08 * a.roll : 0.5; });
    Object.defineProperty(g, 'sell', { enumerable: true, configurable: true, get: function () { return Math.round(DS.gearPrice(sellTe()) * 0.15 * gk * (1 + en * 0.5)); } });
    Object.defineProperty(g, 'price', { enumerable: true, configurable: true, get: function () { return g.sell * 2; } });
  } else return plain(g);
  return tempered(g);
}
DS.gear = function (id) {
  if (typeof id !== 'string' || (id.indexOf('~') < 0 && !uniqOf(id))) { var g0 = gear0(id); if (g0 && g0.grade === undefined) plain(g0); return g0; }
  if (cache[id] !== undefined) return cache[id];
  if (cacheN > 4000) { cache = Object.create(null); cacheN = 0; }
  cacheN++;
  return (cache[id] = build(id));
};


DS.gearRepair = function (id) {
  if (DS.gear(id)) return id;
  var q = String(id || '').split('+'), ax = q[0].split('~'), en = q.length === 2 && DS.ENH_RE.test(q[1]) ? '+' + q[1] : '', i, c;
  var p0 = ax[0].split('.'); if (p0.length === 3 && /^(?:[1-9]|10)$/.test(p0[2])) ax[0] = p0[0] + '.' + p0[1];
  var keep = [ax[0]];
  for (i = 1; i < ax.length && keep.length < 3; i++) { c = keep.concat([ax[i]]).join('~'); if (DS.gear(c)) keep.push(ax[i]); }
  c = keep.join('~');
  return DS.gear(c + en) ? c + en : DS.gear(c) ? c : null;
};
DS.gearGrade = function (id) { var g = DS.gear(id); return g ? g.grade : 0; };


var LEG_FX = ['flour', 'burnHit', 'killBlast', 'firstHit', 'toll', 'critTwin', 'sunder', 'banner', 'moonPhase', 'stackHit', 'markHit', 'hitGauge', 'quake', 'mpRefund', 'far', 'mpDmg', 'killMp', 'cover', 'capHit', 'tauntT',
  'shieldLow', 'guardAlly', 'killQuick', 'stand', 'shed', 'gaugeSap', 'hurtGauge', 'wash', 'manaShield', 'chillBack', 'undying', 'grind', 'knock', 'critChain', 'rampUp', 'counter', 'ultCleanse', 'healCrit', 'giant',
  'fightGauge', 'killRally', 'itemUp', 'restGauge', 'seal'];      // 2.14.0
DS.LEG_FX = LEG_FX;


DS.gearScore = function (g, ch) {
  if (!g) return -1;
  var x = DS.gearAt(g, ch ? ch.L : DS.gearRefL(), ch && ch.cls, ch && ch.gt), s, f = g.fx, e;
  if (f && x.off) f = fxOff(f, DS.GEAR_OFF);      // 2.6.0: 맞지 않는 병과면 옵션 수치도 절반으로 잰다
  if (g.slot === 'w') s = (x.pow / 3.2) * 10 * (1 + (x.amp || 0) * 3) * (1 + (x.crit || 0) * 1.5) * (1 + (x.spd || 0) * 3) + (x.mp || 0) * 12 + (x.def || 0) * 0.5;
  else s = ((x.def || 0) + (x.res || 0) * 0.6 + (x.hp || 0) * 0.2) / 3.6 * 10 * (1 + (x.ad || 0) * 3) * (1 + (x.spd || 0) * 3) + (x.mp || 0) * 12;      // ad: 방어구 강화 (몸 전체의 방어·마방에 곱해지므로 무기 amp 처럼 무겁게)
  if (f) {
    s += (f.drain || 0) * 60 + (f.rng ? 6 : 0) + (f.trait ? 5 : 0) + (f.passive ? 3 : 0) + (f.skills || f.ult ? 5 : 0) + (f.mt ? 3 : 0) + ((f.hpm || 1) - 1) * 60 + (1 - (f.mvm || 1)) * 20 + (f.lead ? 4 : 0);
    if ((e = f.eng)) s += (e.slay ? e.slay.undead * 16 : 0) + (e.hitSt ? ((e.hitSt.slow || 0) + (e.hitSt.poison || 0)) * 16 : 0) + (e.reflect || 0) * 20 + (e.killGauge || 0) * 0.15 + (e.teleRes || 0) * 20 + (e.bossDmg || 0) * 40 + (e.stRes || 0) * 6 + (e.mpRegen || 0) * 300
      + (e.killDrain || 0) * 250 + (e.pierce || 0) * 10 + (e.splash || 0) * 12 + (e.echo || 0) * 40 + (e.lone || 0) * 12 + (e.exec || 0) * 8 + (e.rage || 0) * 10 + (e.critX || 0) * 8 + (e.goldUp || 0) * 6
      + (e.healUp || 0) * 10 + (e.hpRegen || 0) * 600 + (e.killHp || 0) * 60 + (e.eva || 0) * 30 + (e.ultUp || 0) * 8 + (e.atkTick ? (1 - e.atkTick) * 40 : 0) + (e.immune ? 4 : 0) + (e.pair ? 3 : 0) - (e.curse || 0) * 800;
      if (e) for (var nk = 0; nk < LEG_FX.length; nk++) if (e[LEG_FX[nk]]) s += 4;      // 전설 손질의 대표 효과: 하나에 4점 (특성 · 기술 덤과 비슷하게)
  }
  return Math.round(s * 10) / 10;
};




function fxOff(x, m) {
  var o = {}, k, j, v, e;
  for (k in x) o[k] = x[k];
  if (x.drain > 0) o.drain = x.drain * m;
  if (x.hpm > 1) o.hpm = 1 + (x.hpm - 1) * m;
  if (x.mvm < 1) o.mvm = 1 - (1 - x.mvm) * m;
  if (x.lead) { o.lead = {}; for (k in x.lead) o.lead[k] = x.lead[k] > 1 ? 1 + (x.lead[k] - 1) * m : x.lead[k]; }
  if (x.eng) {
    e = o.eng = {};
    for (k in x.eng) {
      v = x.eng[k];
      if (k === 'curse' || k === 'immune' || k === 'seal' || k === 'pair' || typeof v === 'string' || typeof v === 'boolean') e[k] = v;
      else if (k === 'atkTick') e[k] = 1 - (1 - v) * m;
      else if (v && typeof v === 'object') { e[k] = {}; for (j in v) e[k][j] = typeof v[j] === 'number' ? v[j] * m : v[j]; }
      else e[k] = typeof v === 'number' ? v * m : v;
    }
  }
  return o;
}
DS.gearFxOff = fxOff;

function gearFx(ch) {
  if (!ch) return null;
  var gs = [DS.gear(ch.w), DS.gear(ch.a)], f = null, i, k, x, e;
  for (i = 0; i < 2; i++) {
    x = gs[i] && gs[i].fx; if (!x) continue;
    if (ch.cls && !DS.gearFits(ch.cls, gs[i])) x = fxOff(x, DS.GEAR_OFF);      // 2.6.0: 맞지 않는 병과 — 옵션 수치도 절반
    f = f || { drain: 0, rng: 0, hpm: 1, mvm: 1 };
    f.drain += x.drain || 0; f.rng += x.rng || 0; f.hpm *= x.hpm || 1; f.mvm *= x.mvm || 1;
    if (x.trait && f.trait !== 'survivor') f.trait = x.trait;
    if (x.trait === 'survivor') f.surv = true;
    if (x.passive) { if (!f.passive) f.passive = x.passive; if (x.passive === 'twin') f.twin = true; }
    if (x.mt && f.mt !== 'fly') f.mt = x.mt;
    if (x.dtype) f.dtype = x.dtype;
    if (x.tags) f.tags = (f.tags || []).concat(x.tags);
    if (x.skills) f.skills = (f.skills || []).concat(x.skills);
    if (x.lead) { f.lead = f.lead || {}; for (k in x.lead) f.lead[k] = (f.lead[k] || 1) * x.lead[k]; }
    if ((e = x.eng)) f.eng = DS.fxMerge(f.eng, e);
  }
  return f;
}

var FX_CAP = { teleRes: 0.6, reflect: 0.4, eva: 0.35, stRes: 0.7, echo: 0.4, lone: 0.5, pierce: 1, splash: 0.8, killDrain: 0.05, hpRegen: 0.02, exec: 1, rage: 1, critX: 1.2, ultUp: 1, healUp: 1, goldUp: 1, fightGauge: 60, killRally: 20, itemUp: 1, restGauge: 3 };
DS.fxMerge = function (a, b) {
  var o = {}, k, j;
  [a, b].forEach(function (x) {
    if (!x) return;
    for (k in x) {
      if (k === 'hitSt' || k === 'slay') { o[k] = o[k] || {}; for (j in x[k]) o[k][j] = k === 'hitSt' ? Math.min(0.6, (o[k][j] || 0) + x[k][j]) : (o[k][j] || 0) + x[k][j]; }
      else if (k === 'immune') { o.immune = o.immune || {}; for (j in x.immune) o.immune[j] = 1; }
      else if (k === 'atkTick') o.atkTick = Math.max(0.6, (o.atkTick || 1) * x.atkTick);
      else if (k === 'seal') o.seal = o.seal || !!x.seal;
      else if (typeof x[k] === 'string') { if (!o[k]) o[k] = x[k]; }
      else o[k] = FX_CAP[k] ? Math.min(FX_CAP[k], (o[k] || 0) + x[k]) : (o[k] || 0) + x[k];
    }
  });
  return o;
};
(DS.UNIT_KEYS = DS.UNIT_KEYS || []).push('fx', 'passive', 'tags', 'mt', 'mv', 'dtype', 'twin', 'survX');

var cs0 = DS.charStats;
DS.charStats = function (ch) {
  var s = cs0(ch), f = gearFx(ch);
  if (!f) return s;
  s.drain = (s.drain || 0) + f.drain;
  if (f.rng) s.rng[1] += f.rng;
  if (f.hpm !== 1) s.hp = Math.max(1, Math.round(s.hp * f.hpm));
  s.hp = Math.max(1, s.hp);
  s.gearFx = f;
  return s;
};
var cmd0 = DS.cmdSpec;
DS.cmdSpec = function (ch, hero) {
  var u = cmd0(ch, hero), f = gearFx(ch);
  u.passive = u.passive || null; u.trait = u.trait || null; u.twin = false; u.survX = false; u.fx = u.fx || null;      // 장비를 벗었을 때 낡은 값이 유닛에 남지 않게 늘 채운다
  if (!f) return u;
  if (f.trait) u.trait = f.trait;
  u.survX = !!f.surv; u.twin = !!f.twin;      // survX = 구사일생을 지님 (엔진의 u.surv 는 '이번 전투에 이미 씀')
  if (f.passive && !u.passive) u.passive = f.passive;                         // 병과가 타고난 특성(수전 등)이 먼저
  if (f.mt && DS.MT[f.mt] !== undefined && u.mt !== 'fly') u.mt = f.mt;
  if (f.dtype) u.dtype = f.dtype;
  if (f.tags) f.tags.forEach(function (t) { if (u.tags.indexOf(t) < 0) u.tags = u.tags.concat([t]); });
  if (f.skills) f.skills.forEach(function (k) { if (DS.SKILLS[k] && u.skills.indexOf(k) < 0) u.skills = u.skills.concat([k]); });
  if (f.mvm !== 1) u.mv = u.mv * f.mvm;
  if (f.eng) u.fx = DS.fxMerge(u.fx, f.eng);
  var L = f.lead;      // 2.2.0: 옛 「가솔의 ○○ +%」(매듭·고유 장비)는 입은 깃발 유닛 자신에게 걸린다 (가솔이 없다)
  if (L) { if (L.at) { u.atk = Math.round(u.atk * L.at); u.mag = Math.round(u.mag * L.at); } if (L.def) u.def = Math.round(u.def * L.def); if (L.res) u.res = Math.round(u.res * L.res); if (L.spd) u.spd = u.spd * L.spd; if (L.hp) { u.hp = Math.round(u.hp * L.hp); u.mhp = u.hp; } }
  return u;
};

DS.gearKit = function (u, ch) {
  var f = null; try { f = gearFx(ch); } catch (x) { f = null; } if (!f) return u;
  if (f.trait) u.trait = f.trait; u.survX = !!f.surv; u.twin = !!f.twin;
  if (f.passive && !u.passive) u.passive = f.passive;
  if (f.dtype) u.dtype = f.dtype;
  if (f.tags) f.tags.forEach(function (t) { if (u.tags.indexOf(t) < 0) u.tags = u.tags.concat([t]); });
  if (f.skills) f.skills.forEach(function (k) { if (DS.SKILLS[k] && u.skills.indexOf(k) < 0) u.skills = u.skills.concat([k]); });
  if (f.eng) u.fx = DS.fxMerge(u.fx || null, f.eng);
  return u;
};



var NEW_ITEMS = {
  smoke:   { name: '연막 주머니', price: 120, max: 5, town: 'haemil', zone: 'dawn', desc: '십자 범위의 적을 둔화시키고 게이지를 깎는다.',
             sk: { tick: 25, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'dark', eff: [{ t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -40 }] } },
  salve:   { name: '물비늘 연고', price: 90, max: 5, town: 'haemil', zone: 'coast', desc: '아군 하나의 중독, 둔화, 약화를 푼다.',
             sk: { tick: 25, rng: [0, 2], tg: 'ally', fx: 'heal', eff: [{ t: 'cleanse' }] } },
  horn:    { name: '바람재 뿔피리', price: 200, max: 3, town: 'dodam', zone: 'windy', desc: '모든 아군의 공격 +20% (20초), 게이지 +30.',
             sk: { tick: 25, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 20 }, { t: 'gauge', v: 30 }] } },
  feather: { name: '별 연 부채', price: 250, max: 3, town: 'dodam', zone: 'windy', desc: '아군 하나의 행동 소모 −35% (20초).',
             sk: { tick: 25, rng: [0, 3], tg: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'quick', p: 35, dur: 20 }] } },
  ward:    { name: '계족산 부적', price: 150, max: 5, town: 'dodam', zone: 'stone', desc: '아군 하나의 방어 +30% (25초). 누구나 쓸 수 있다.',
             sk: { tick: 25, rng: [0, 3], tg: 'ally', fx: 'buffBlue', eff: [{ t: 'buff', s: 'def', p: 30, dur: 25 }] } },
  recall:  { name: '귀환 두루마리', price: 300, max: 2, town: 'dodam', zone: 'stone', ctl: 'recall', desc: '마지막으로 맞고 3초가 지나면 쓸 수 있다. 전민동으로 돌아간다.' },
  venom:   { name: '전갈 독 단지', price: 180, max: 5, town: 'gaon', zone: 'desert', desc: '십자 범위에 독. 12초 동안 2초마다 최대 HP의 4%.',
             sk: { tick: 25, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'poison', eff: [{ t: 'status', s: 'poison', dur: 12, p: 4 }] } },
  bell:    { name: '해골 방울', price: 400, max: 2, town: 'gaon', zone: 'desert', desc: '45초 동안 싸워 줄 해골 병사를 부른다.',
             sk: { tick: 30, tg: 'self', fx: 'dark', ai: 'summon', cap: 2, eff: [{ t: 'summon', type: 'm_skeleton', n: 1, dur: 45 }] } },
  holyw:   { name: '사당 성수', price: 220, max: 5, town: 'gaon', zone: 'mire', desc: '십자 범위에 신성 피해. 잔상, 짙은 그늘에게 1.5배.',
             sk: { tick: 25, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'holy', eff: [{ t: 'dmg', m: 1.1, type: 'holy', flat: true }] } },
  camp:    { name: '모닥불 꾸러미', price: 250, max: 2, town: 'gaon', zone: 'coast', ctl: 'camp', desc: '전투 중이 아닐 때, 부대 전체의 HP, 마나를 30% 회복.' },
  drum:    { name: '용병대의 북', price: 350, max: 2, town: 'gaon', zone: 'spire', desc: '모든 아군의 공격, 방어 +15% (20초).',      // 2.2.0: 가솔 전용 → 모든 아군, 세기 절반
             sk: { tick: 30, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'atk', p: 15, dur: 20 }, { t: 'buff', s: 'def', p: 15, dur: 20 }] } },
  frostj:  { name: '서리 단지', price: 300, max: 3, town: 'gaon', zone: 'ash', desc: '2칸 반경에 서리. 약한 피해와 둔화.',
             sk: { tick: 25, rng: [1, 4], tg: 'tile', area: 'r2', fx: 'water', eff: [{ t: 'dmg', m: 0.6, type: 'magic', flat: true }, { t: 'status', s: 'slow', dur: 10 }] } },
  sc_bolt: { name: '번개 두루마리', price: 500, max: 2, zone: 'spire', desc: '한 번 읽으면 사라진다. 적 하나에 큰 뇌격.',
             sk: { tick: 30, rng: [1, 4], tg: 'enemy', fx: 'thunder', eff: [{ t: 'dmg', m: 2.2, type: 'magic', flat: true }] } },
  sc_star: { name: '별똥 두루마리', price: 900, max: 1, zone: 'end', desc: '한 번 읽으면 사라진다. 2칸 반경에 운석.',
             sk: { tick: 40, rng: [2, 5], tg: 'tile', area: 'r2', fx: 'meteor', eff: [{ t: 'dmg', m: 1.8, type: 'magic', flat: true }] } }
};

DS.RETIRED_ITEMS = {
  mg_whet: { name: '숫돌', price: 600 },
  mg_buckler: { name: '덧방패', price: 600 },
  mg_ration: { name: '마른 고기 자루', price: 600 },
  mg_boots: { name: '가벼운 장화', price: 800 },
  mg_charm: { name: '문장 조각 부적', price: 800 },
  mg_plume: { name: '붉은 깃 장식', price: 1200 },
  mg_bell: { name: '바람 방울', price: 900 },
  mg_pouch: { name: '약초 주머니', price: 900 },
  mg_fang: { name: '늑대 이빨 목걸이', price: 1000 },
  mg_moss: { name: '이끼 낀 돌', price: 1000 },
  drum: { name: '싸움 북', price: 200 },
  hush: { name: '살금 가루', price: 250 },
  ward: { name: '돌 부적', price: 150 },
  firepot: { name: '불단지', price: 180 },
};
var FIELD_ITEMS = {
  camp:    { name: '모닥불 꾸러미', price: 300, max: 3, town: true, self: 1,
             desc: '싸움이 없을 때 쓴다. 부대 모두 체력과 마나 +30%, 게이지가 가득 찬다.' },
  smoke:   { name: '연막 주머니', price: 400, max: 2, town: ['dodam', 'gaon'], zone: 'mire', self: 1,
             desc: '싸움에서 달아난다. 쫓아오던 적이 12초 동안 우리를 놓친다. 보스가 있으면 못 쓴다.' },
  flag:    { name: '길잡이 깃발', price: 200, max: 2, town: true, ctl: 'flag',
             desc: '싸움이 없을 때 들판에 꽂는다. 지도에서 이 들판을 누르면 깃발 자리로 온다. 한 번 쓰면 사라진다.' },
  salve:   { name: '해독 연고', price: 90, max: 5, town: true, zone: 'coast',
             desc: '고른 칸과 그 곁 한 칸에 선 아군의 나쁜 상태를 모두 푼다.',
             sk: { tick: 20, rng: [0, 2], tg: 'tile', area: 'r1', side: 'ally', fx: 'heal', eff: [{ t: 'cleanse' }] } },
  horn:    { name: '뿔피리', price: 350, max: 3, town: ['dodam', 'gaon'], zone: 'windy',
             desc: '모든 아군의 게이지 +35. 한 사람이 45초에 한 번 분다.',
             sk: { tick: 10, cd: 45, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'gauge', v: 35 }] } },
};
DS.FIELD_ITEMS = FIELD_ITEMS;
var BASE_ITEMS = ['herb', 'mana', 'endo'];
DS.GONE_ITEMS = { bomb: { name: '폭탄', price: 150 } };
(function () {
  var k;
  for (k in NEW_ITEMS) if (!own(FIELD_ITEMS, k)) DS.GONE_ITEMS[k] = { name: NEW_ITEMS[k].name, price: NEW_ITEMS[k].price };
  for (k in DS.RETIRED_ITEMS) DS.GONE_ITEMS[k] = DS.RETIRED_ITEMS[k];
  for (k in FIELD_ITEMS) {
    var fi = FIELD_ITEMS[k];
    DS.ITEMS[k] = { name: fi.name, price: fi.price, desc: fi.desc, max: fi.max, town: fi.town === undefined ? null : fi.town, field: true };
    if (fi.ctl) DS.ITEMS[k].ctl = fi.ctl; if (fi.self) DS.ITEMS[k].self = 1; if (fi.zone) DS.ITEMS[k].zone = fi.zone;
    if (fi.sk) DS.SKILLS['i_' + k] = Object.assign({ name: fi.name, mp: 0, item: true, desc: fi.desc }, fi.sk);
  }


  DS.ITEMS.prot = { name: '강화 보호 부적', price: 3000, desc: '+15까지 강화할 때 바르면 실패해도 장비가 부서지지 않는다. 바른 부적은 성공해도 사라진다.', max: 20, town: null, forge: true };
})();
DS.protPrice = function (save) { var n = save && save.cleared ? Object.keys(save.cleared).length : 0; return Math.round((3000 + 400 * n) / 100) * 100; };


DS.townOpen = function (save, t) {
  if (t === 'haemil') return true; if (!save) return false; var v = save.visited || {}, c = save.cleared || {};
  if (t === 'dodam') return !!(v.stone || v.dodam || c[5]);
  if (t === 'gaon') return !!(v.gaon || (DS.partyTier && DS.partyTier(save) >= 6));
  return false;
};
DS.itemMax = function (k) { var it = DS.ITEMS[k]; return it && it.max ? it.max : Infinity; };

DS.itemKeys = function (save, where) {
  var out = BASE_ITEMS.slice(), k, it, has;
  for (k in DS.ITEMS) {
    it = DS.ITEMS[k]; if (out.indexOf(k) >= 0 || !own(DS.ITEMS, k)) continue;
    has = save && save.items && save.items[k] > 0;
    if (where && where !== 'bag') { if ([].concat(it.town || []).some(function (t) { return t === where || (where === 'haemil' && DS.townOpen(save, t)); })) out.push(k); }
    else if (where === 'bag') { if (has) out.push(k); }
    else if (has && !it.merc && !it.forge) out.push(k);      // 보호 부적은 대장간에서만
  }
  return out;
};

DS.giveItem = function (save, k, n) {
  var have = save.items[k] || 0, add = Math.max(0, Math.min(n, DS.itemMax(k) - have));
  if (!own(DS.ITEMS, k)) return 0;
  if (add) save.items[k] = have + add;
  return add;
};

DS.useFieldItem = function (key) {
  var G = DS.G, s = G && G.save, it = DS.ITEMS[key];
  if (!s || !it || (!it.ctl && !it.self) || !(s.items[key] > 0)) return (it ? it.name : '물건') + '이(가) 없다';
  if (G.scn) return '싸우는 중에는 쓸 수 없다';
  if (key === 'recall') { var hw = DS.hitWait ? DS.hitWait() : 0; if (hw > 0) return '방금 맞았다. ' + Math.ceil(hw) + '초 뒤에 쓸 수 있다'; }      // 2.18.0: 마을로 가는 길은 싸움 중이어도 맞고 3초 뒤면 열린다
  else if (G.sim && G.sim.combat) return '싸우는 중에는 쓸 수 없다';
  var me = G.sim ? (G.sim.byId[G.sel] && !G.sim.byId[G.sel].dead && G.sim.byId[G.sel].side === 'ally' ? G.sim.byId[G.sel] : G.sim.cmds()[0]) : null;
  if (it.self) {      // 엔진이 처리하는 물건 (모닥불 꾸러미 · 연막 주머니): 가방에서 눌러도 같은 길
    if (!me || (key !== 'camp' && key !== 'hush') || !G.zone || G.zone.town) return '들판에서, 싸움이 없을 때만 쓴다';
    if (!G.sim.useItem(me, key)) return '지금은 쓸 수 없다';
    if (DS.ui && DS.ui.persist) DS.ui.persist();
    return '';
  }
  if (key === 'recall') {
    if (G.zone && G.zone.id === s.town) return '이미 마을이다';
    s.items[key]--; DS.enterZone(s.town, null, null);
  } else if (key === 'flag') {      // 길잡이 깃발: 지금 선 자리를 저장에 적는다 (save.flag — game.js warpTo 가 읽고 지운다)
    if (!me || !G.zone || G.zone.town || !DS.ZONES[G.zone.id]) return '여기에는 꽂을 수 없다';
    var fr = G.zone.rows && G.zone.rows[me.y]; if (!fr || !(DS.COST[DS.TILE_CH[fr[me.x]] || 'plain'][0] > 0)) return '걸어서 설 수 있는 땅에 꽂아야 한다';
    s.items[key]--; s.flag = { z: G.zone.id, x: me.x, y: me.y };
  }
  if (DS.ui && DS.ui.persist) DS.ui.persist();
  return '';
};

DS.DROP = {
  zone: { beyond: 2, starfall: 3 },   // 5.3.0 지도 밖의 들판: 장비 · 소모품 · 그 지역 전설이 떨어질 확률 배율
  gear: 0.1,                   // 6.0.4 (주인 결정): 적이 떨어뜨리는 장비는 예전의 1/10. 들판 · 정예 · 필드 보스 · 다시 깬 보스와 갱도에 곱한다. 약초 같은 물건, 첫 승리의 보상, 수배와 상자와 소굴 첫 처치의 보상, 근린공원은 그대로
  mul: 1,                      // 드랍 전체 배율 — 통합 때 캠페인으로 재서 맞춘다 (0 이면 끔)



  minL: -8,                    // 적 레벨 >= 부대 평균 레벨 - 8 일 때만 떨어진다
  mob: { gear: 0.0018, item: 0.025 },
  big: { gear: 0.003, item: 0.04 },
  boss: [0.1, 0.03],
  leg: { mob: 0.5, boss: 6 },                   // 떨어진 장비가 전설(그 지역 것 먼저 — DS.legPool)일 확률 %
  zl: 0.0003,
  zlOwn: 0.25,                                  //   이미 가진 전설이면 다시 떨어질 확률 배율 (같은 것을 둘째로)
  uq: { mob: { two: 0.34, hi: 0.08 }, boss: { two: 1, hi: 0.36 } },      // 유니크 굴림: two 옵션 둘 · hi 높은 굴림(눈금 7~9 · 높은 굴림 전용 옵션, 옵션 둘)
  own: [0.2, 0.04],            // 보스의 고유 장비: 첫 격파 / 다시 깼을 때 (2.1.1: 늘 주던 것을 20% · 4%로). 2.14.0: 들판 보스의 전설도 같은 값 (아직 못 받았으면 / 받은 뒤)
  fieldItem: [0.25, 1],        // 2.14.0: 떨어지는 소모품 가운데 들판의 소모품 하나의 무게 (약초 3 · 마나초 2 · 기운초 1 에 견주어) — 여느 들판 / 제 들판
  tierUp: [0.25, 0.05],        // 2.1.0: 장비에 단이 없다 — 「한 단 위」 굴림은 등급과 옵션의 질만 올린다 (한 번마다 옵션 둘 +15%p · 높은 굴림 +4%p)
  enh: [0.04, 0.015, 0.005],   // 무기·방어구가 +1, +2, +3 인 채로 나올 확률
  bag: 60,                     // 유니크·전설 소지 한도 (7.4.0 주인의 말로 40 → 60. 가득 차면 새것과 가방의 것 가운데 가장 나쁜 하나를 판다)

  plain: {
    mob: 0.006, big: 0.01,
    boss: 0.15, first: 0.55,
    pit: 0.3, pitRoll: 0.32, repeatItem: 0.55,
    tierUp: [0.3, 0.06],         // 「한 단 위」 굴림 (보스는 tierUp[0] 이 두 배) — 2.1.0: 한 번마다 강화된 채 나올 확률 ×2
    enh: [0.06, 0.02],           // +1, +2 인 채로 나올 확률
    aim: [0.6, 0.25],            // 출전 가문의 계열 · 가문 누구든의 계열 (나머지는 적이 쓰던 계열이나 아무것)
    bag: 60,                     // 가방의 보통 장비 한도 (넘치면 같은 규칙으로 가장 나쁜 하나를 판다)
    sell: 0.1                    // 되팔 값 = 정가의 10%
  },
  fx: null                     // 엔진 새 훅이 필요한 옵션(성수 바른 등)을 굴릴지. null = 엔진이 그 칸을 읽는지 보고 정한다
};
var FAM = { goblin: ['sword', 'heavy'], orc: ['sword', 'heavy'], soldier: ['sword', 'lance', 'heavy'], darkKnight: ['lance', 'heavy'], demon: ['sword', 'lance', 'heavy'], lizard: ['lance', 'light'],
  gobArcher: ['bow', 'light'], skelArcher: ['bow', 'light'], archer: ['bow', 'light'], harpy: ['bow', 'light'], gargoyle: ['light', 'heavy'], skeleton: ['sword', 'lance'], mummy: ['wand', 'robe'],
  darkMage: ['staff', 'robe'], imp: ['staff', 'robe'], ghost: ['staff', 'robe'], darkPriest: ['wand', 'robe'], golem: ['heavy'], iceGolem: ['heavy'],

  gobShaman: ['wand', 'robe'], skelGuard: ['sword', 'heavy'], shade: ['fist', 'gi'], stormcaller: ['staff', 'robe'], frostWisp: ['wand', 'robe'], banshee: ['staff', 'robe'], cultist: ['staff', 'robe'],
  gobRider: ['lance', 'light'], rockOrc: ['bow', 'heavy'], boneCaller: ['staff', 'robe'], crab: ['heavy'], pirate: ['lance', 'light'], spring: ['wand', 'robe'], sandMage: ['staff', 'robe'],
  mistFake: ['wand', 'robe'], spireEye: ['wand', 'robe'], iceThorn: ['heavy'], ashGiant: ['heavy'], emberSeer: ['staff', 'robe'] };
var BIG = { golem: 1, iceGolem: 1, orc: 1, demon: 1, darkKnight: 1, gargoyle: 1, bigSlime: 1, skelGuard: 1, sandworm: 1, crab: 1, iceThorn: 1, ashGiant: 1 };
var ENG_KEY = { slay: 'slay', slow: 'hitSt', poison: 'hitSt', reflect: 'reflect', mpRegen: 'mpRegen', killGauge: 'killGauge', teleRes: 'teleRes', bossDmg: 'bossDmg', stRes: 'stRes',
  exec: 'exec', rage: 'rage', critX: 'critX', goldUp: 'goldUp', pierce: 'pierce', atkTick: 'atkTick', splash: 'splash', echo: 'echo', killDrain: 'killDrain', hpRegen: 'hpRegen', lone: 'lone', healUp: 'healUp', eva: 'eva', killHp: 'killHp', ultUp: 'ultUp', fightGauge: 'fightGauge', itemUp: 'itemUp', killRally: 'killRally' };
var engSrc = null;

function engReady(kind) {
  if (DS.DROP.fx != null) return !!DS.DROP.fx;
  if (engSrc == null) { engSrc = ''; var P = DS.Sim && DS.Sim.prototype; if (P) for (var k in P) if (typeof P[k] === 'function') engSrc += String(P[k]); }
  return engSrc.indexOf(ENG_KEY[kind]) >= 0;
}
function pickW(rnd, w) { var t = 0, i; for (i = 0; i < w.length; i++) t += w[i]; var r = rnd() * t; for (i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return i; } return w.length - 1; }
function rollDigit(rnd, hi) { return hi ? 7 + Math.floor(3 * Math.pow(rnd(), 1.5)) : 1 + Math.floor(6 * Math.pow(rnd(), 1.4)); }      // 보통 굴림 1~6 (낮은 쪽이 흔하다), 높은 굴림 7~9
function rollAffix(rnd, pre, cat, slot, hi) {
  var pool = [], k, A;
  for (k in AFFIX) { A = AFFIX[k]; if (axPre(A) === pre && axFits(A, cat, slot) && (!A[6] || hi) && (!A[4].eng || engReady(A[4].eng))) pool.push(k); }
  k = pool[Math.floor(rnd() * pool.length)]; A = AFFIX[k];
  return k + (A[3] ? rollDigit(rnd, hi) : '');
}

DS.clsCats = function (cls) { var G = DS.CLS_GEAR[cls], o = []; if (!G) return o; ['w', 'a'].forEach(function (sl) { (G[sl] || []).forEach(function (k, i) { o.push(k); if (!i) o.push(k); }); }); return o; };
DS.clsCat = function (cls, sl, rnd) { var G = DS.CLS_GEAR[cls], L = G && G[sl]; if (!L || !L.length) return null; return L.length > 1 && (rnd || Math.random)() >= 2 / (L.length + 1) ? L[1 + Math.floor((rnd || Math.random)() * (L.length - 1))] : L[0]; };

function rosterCats(save) {
  var w = {}, o = [], k;
  DS.charList(save).forEach(function (c) { var n = {}; DS.clsCats(c.cls).forEach(function (q) { n[q] = (n[q] || 0) + 1; }); for (k in n) w[k] = Math.max(w[k] || 0, n[k]); });
  for (k in w) for (var i = 0; i < w[k]; i++) o.push(k);
  return o;
}
DS.rosterCats = rosterCats;


var LEG_IDS = null;
function legIds() { if (!LEG_IDS) { LEG_IDS = []; for (var c in UNIQ) for (var l in UNIQ[c]) LEG_IDS.push(c + '.' + l); } return LEG_IDS; }
function legOf(id) { var p = id.split('.'); return UNIQ[p[0]][p[1]]; }
function legOwned(save, id) {
  if (!save) return false;
  for (var k in save.gear || {}) if (save.gear[k] > 0 && (k === id || k.indexOf(id + '+') === 0 || k.indexOf(id + '~') === 0)) return true;
  return DS.charList(save).some(function (c) { return [c.w, c.a].some(function (x) { return x && (x === id || x.indexOf(id + '+') === 0 || x.indexOf(id + '~') === 0); }); });
}
function fbZone(f) { var B = f && f.indexOf(':') < 0 && DS.BOSSES ? DS.BOSSES[f] : null; return B && B.field ? B.field : ''; }      // 2.14.0: 들판 보스의 것이면 그 들판 키
function bossScn(b) { for (var i = 0; i < DS.SCENARIOS.length; i++) { var s = DS.SCENARIOS[i], B = DS.BOSSES[s.boss]; if (s.boss === b || (B && B.phase2 === b)) return s.id; } return 0; }

function legReach(save, id) {
  if (!save) return true;
  var f = legOf(id).from || '', p = f.split(':');
  if (p[0] === 'zone') return !!(save.visited && save.visited[p[1]]);
  if (p[0] === 'scn') return !!(save.cleared && save.cleared[+p[1]]);
  if (fbZone(f)) return !!(save.visited && save.visited[fbZone(f)]);      // 2.14.0: 들판 보스의 것 — 그 들판에 가 봤으면
  var n = bossScn(f); return !!(n && save.cleared && save.cleared[n]);
}

DS.legFound = function (save, id) {
  if (!save || !id || !UNIQ[id.split('.')[0]] || !legOf(id)) return 0;
  if (legOwned(save, id)) return 2;
  if (Array.isArray(save.offered) && save.offered.indexOf(id) >= 0) return 1;
  var f = legOf(id).from || '';
  if (f.indexOf('zone:') === 0) return 0;
  if (f.indexOf('scn:') === 0) return save.cleared && save.cleared[+f.slice(4)] ? 1 : 0;
  return save.lootGot && save.lootGot[f] ? 1 : 0;
};

DS.legDex = function (save) {

  var ids = legIds();
  if (DS.asura && DS.asura.has(save)) ids = ids.concat(DS.asura.id);
  if (DS.asura && DS.asura.has(save,true)) ids = ids.concat(DS.asura.trueId);
  if (DS.bellGift && DS.bellGift.has(save)) ids = ids.concat(DS.bellGift.id);
  if (DS.bellGift && DS.bellGift.has(save,true)) ids = ids.concat(DS.bellGift.trueId);
  return ids.map(function (id) {
    var L = legOf(id), f = L.from || '', p = f.split(':'), fz = fbZone(f), n = p[0] === 'scn' ? +p[1] : p[0] === 'zone' || fz ? 0 : bossScn(f), sc = n && DS.scn ? DS.scn(n) : null;
    return { id: id, name: L.n, lore: L.lore || '', kind: p[0] === 'raid' ? 'raid' : p[0] === 'zone' ? 'zone' : p[0] === 'scn' ? 'scn' : fz ? 'field' : n ? 'boss' : 'pit', scn: n, zone: p[0] === 'zone' ? p[1] : fz ? fz : sc ? sc.zone : '', boss: p.length === 1 ? bossName(f) || '' : '', found: DS.legFound(save, id) };
  });
};
DS.legPool = function (zone) { return legIds().filter(function (id) { return legOf(id).from === 'zone:' + zone; }); };

DS.legNext = function (save, zone, rnd) {      // rnd 가 없으면 정해진 하나 (게시판에 미리 보이는 이름과 받는 것이 같게)
  var nOwn = legIds().filter(function (id) { return legOwned(save, id); }).length;
  rnd = rnd || function () { return ((nOwn * 7 + 3) % 97) / 97; };
  var free = legIds().filter(function (id) { return !legOwned(save, id) && legOf(id).from.indexOf('scn:') !== 0 && !fbZone(legOf(id).from); });      // 2.14.0: 들판 보스의 것은 그 보스에게서만
  var z = free.filter(function (id) { return legOf(id).from === 'zone:' + zone; }), r = free.filter(function (id) { return legReach(save, id); });
  var list = z.length ? z : r.length ? r : free;
  return list.length ? list[Math.floor(rnd() * list.length)] : null;
};
function legRoll(o, rnd) {      // 떨어진 장비가 전설일 때: 그 지역 것 절반, 나머지는 닿은 것 가운데 (보스 고유 장비 포함 — 들판 보스의 것은 뺀다)
  var z = o.zone ? DS.legPool(o.zone) : [], all = legIds().filter(function (id) { return legOf(id).from.indexOf('scn:') !== 0 && !fbZone(legOf(id).from) && legReach(o.save, id); });
  var list = z.length && rnd() < 0.5 ? z : all.length ? all : z;
  return list.length ? list[Math.floor(rnd() * list.length)] : null;
}



DS.rollGear = function (o, rnd) {
  rnd = rnd || Math.random;
  var T = DS.DROP, up = (rnd() < T.tierUp[0] ? 1 : 0) + (rnd() < T.tierUp[1] ? 1 : 0) + (o.up || 0);
  var all = Object.keys(DS.GEAR_CAT), fam = FAM[o.type], r0 = rnd();
  var cat = o.cat && DS.GEAR_CAT[o.cat] ? o.cat : fam && r0 < 0.5 ? fam[Math.floor(rnd() * fam.length)] : o.cats && o.cats.length && r0 < 0.85 ? o.cats[Math.floor(rnd() * o.cats.length)] : all[Math.floor(rnd() * all.length)];      // cat: 계열 고정 (현상금 보상)
  var slot = DS.GEAR_CAT[cat].slot, Q = T.uq[o.boss ? 'boss' : 'mob'], gr = o.grade || 0;
  if (gr === 5 || (!gr && rnd() * 100 < T.leg[o.boss ? 'boss' : 'mob'])) {      // 전설
    var lid = legRoll(o, rnd); if (lid) return lid;
    gr = 4;
  }
  var hi = gr ? gr >= 4 : rnd() < Q.hi + 0.04 * up, both = hi || gr === 3 || (!gr && rnd() < Q.two + 0.15 * up);
  var id = cat + '.' + (rnd() < 0.6 ? 'A' : 'B'), preFirst = rnd() < 0.5;
  if (both || preFirst) id += '~' + rollAffix(rnd, true, cat, slot, hi);
  if (both || !preFirst) id += '~' + rollAffix(rnd, false, cat, slot, hi);
  if (slot === 'w' || slot === 'a') { var e = rnd(); id += e < T.enh[2] ? '+3' : e < T.enh[2] + T.enh[1] ? '+2' : e < T.enh[2] + T.enh[1] + T.enh[0] ? '+1' : ''; }
  return id;
};

function aimCat(save, need, rnd) {
  var P = DS.DROP.plain, r = rnd(), mem = (save.party || []).map(function (id) { return save.chars[id]; }).filter(Boolean), pick, G, sl;
  if (need && mem.length) {      // 출전 가문 가운데 장비 점수가 가장 낮은 자리
    var lo = null; mem.forEach(function (c) { var C = DS.CLS_GEAR[c.cls]; if (!C) return; ['w', 'a'].forEach(function (s) { var sc = DS.gearScore(DS.gear(c[s]), c) + rnd() * 6; if (!lo || sc < lo.sc) lo = { c: c, s: s, sc: sc }; }); });
    if (lo) return DS.clsCat(lo.c.cls, lo.s, rnd);      // 주 계열 먼저 (2/3)
  }
  if (mem.length && r < P.aim[0]) pick = mem[Math.floor(rnd() * mem.length)];
  else if (r < P.aim[0] + P.aim[1]) { var all = DS.charList(save); if (all.length) pick = all[Math.floor(rnd() * all.length)]; }
  if (!pick || !DS.CLS_GEAR[pick.cls]) return null;
  sl = rnd() < 0.5 ? 'w' : 'a';
  return DS.clsCat(pick.cls, sl, rnd);
}
DS.rollPlain = function (o, rnd) {
  rnd = rnd || Math.random;
  var P = DS.DROP.plain, tu = P.tierUp, up = (rnd() < tu[0] * (o.boss ? 2 : 1) ? 1 : 0) + (rnd() < tu[1] ? 1 : 0), k = Math.pow(2, up);      // 2.1.0: 한 단 위 굴림 → 강화된 채 나올 확률 ×2
  var fam = FAM[o.type], cat = (o.save && aimCat(o.save, o.need, rnd)) || (fam && rnd() < 0.6 ? fam[Math.floor(rnd() * fam.length)] : null), all = Object.keys(DS.GEAR_CAT);
  if (!cat) cat = all[Math.floor(rnd() * all.length)];
  var e = rnd(), id = cat + '.' + (rnd() < 0.62 ? 'A' : 'B');
  return id + (e < P.enh[1] * k ? '+2' : e < (P.enh[1] + P.enh[0]) * k ? '+1' : '');
};
function plainCount(save) { var n = 0, k, g; for (k in save.gear) { g = DS.gear(k); if (g && g.grade < 2) n += save.gear[k]; } return n; }
function lootState(save) { if (!save.lock || typeof save.lock !== 'object') save.lock = {}; if (!save.lootGot || typeof save.lootGot !== 'object') save.lootGot = {}; return save; }
function fancyCount(save) { var n = 0, k, g; for (k in save.gear) { g = DS.gear(k); if (g && g.grade >= 2) n += save.gear[k]; } return n; }


function sellWorst(save, g, d) {
  var lo = null;
  pickIds(save, g.grade).forEach(function (id) { var x = DS.gear(id), v; if (x.hi) return; v = DS.gearScore(x); if (!lo || v < lo.v) lo = { id: id, g: x, v: v }; });
  if (!lo || lo.v >= DS.gearScore(g)) { save.gold += g.sell; d.sold = g.sell; return true; }
  if (!--save.gear[lo.id]) delete save.gear[lo.id];
  save.gold += lo.g.sell; d.out = { id: lo.id, name: lo.g.name, sold: lo.g.sell };
  return false;
}


function putGear(save, id, src) {
  var g = DS.gear(id); if (!g) return null;
  lootState(save); DS.gearRefSave(save);
  var d = { kind: 'gear', id: id, n: 1, grade: g.grade, name: g.name };
  if (g.grade === 4 && !g.hi && fancyCount(save) >= DS.DROP.bag && !better(save, g) && sellWorst(save, g, d)) return d;      // 4.2.0: 지금 것보다 좋으면 한도를 넘어도 남긴다 (보통 장비와 같게)
  if (g.grade < 4 && DS.hlOf && DS.hlOf(save, id) && !better(save, g)) { save.gold += g.sell; d.sold = g.sell; return d; }      // 4.2.0: 보통 유품과 같은 물건은 겹치지 않는다 (겹치면 모두 유품이 된다). 지금 입은 것보다 좋으면 남긴다
  if (g.grade < 2 && plainCount(save) >= DS.DROP.plain.bag && !better(save, g) && sellWorst(save, g, d)) return d;      // r37: 보통 장비가 넘치면 쓸 데 없는 것은 그 자리에서 판다
  save.gear[id] = (save.gear[id] || 0) + 1;
  if (g.grade >= 4) ghNew(save, id, src);
  if (d.out && DS.ghTidy) DS.ghTidy(save);
  return d;
}
DS.lootBetter = function (save, g) { return better(save, g); };      // 4.2.0: 시험 · 다른 화면이 「지금 것보다 좋은가」를 물을 때
DS.lootPut = putGear;      // world.js applyClear 의 정해진 보상 전설
function zoneName(z) { return z && DS.ZONES && DS.ZONES[z] ? DS.ZONES[z].name : ''; }
function bossName(b) { return b && DS.BOSSES && DS.BOSSES[b] ? DS.BOSSES[b].name : ''; }
function rollItem(save, zone, rnd, n) {
  var keys = [], w = [], k, it;
  BASE_ITEMS.forEach(function (b, i) { keys.push(b); w.push([3, 2, 1][i]); });
  for (k in FIELD_ITEMS) { keys.push(k); w.push(FIELD_ITEMS[k].zone && FIELD_ITEMS[k].zone === zone ? DS.DROP.fieldItem[1] : DS.DROP.fieldItem[0]); }      // 2.14.0: 들판의 소모품 — 제 들판에서는 네 배
  for (var tries = 0; tries < 6; tries++) {
    k = keys[pickW(rnd, w)]; it = DS.ITEMS[k];
    var got = DS.giveItem(save, k, n || 1);
    if (got) return { kind: 'item', id: k, n: got, grade: 1, name: it.name };
  }
  return null;      // 다 가득 찼다
}
DS.rollItem = rollItem;      // 2.14.0: 시험(t_item214)이 들판마다의 무게를 잰다

function itemK(zone) {
  var w0 = 7.2, w = 6, k;      // w0: 2.13.0 의 무게 (약초 3 · 마나초 2 · 기운초 1 · 옛 부적 여섯 × 0.2)
  for (k in FIELD_ITEMS) w += FIELD_ITEMS[k].zone && FIELD_ITEMS[k].zone === zone ? DS.DROP.fieldItem[1] : DS.DROP.fieldItem[0];
  return w / w0;
}
DS.itemDropK = itemK;

DS.rollDrop = function (save, e, rnd) {
  rnd = rnd || Math.random;
  var T = DS.DROP, out = [];
  if (!save || !e || e.boss) return out;                                       // 보스는 승리 처리(bossLoot·pitLoot)에서 준다
  if (e.sum || (e.exp != null && e.exp / (e.ek || 1) < (6 + 1.6 * e.L) * 0.5)) return out;      // 소환된 적(경험치 25%)은 떨어뜨리지 않는다
  if (DS.bountyHit) DS.bountyHit(save, e, rnd).forEach(function (b) { out.push.apply(out, DS.bountyReward(save, b, rnd)); });      // 현상 수배: 달성하면 알림·보상이 전리품 목록에 섞여 나온다
  if (!(T.mul > 0) || e.L < Math.min(100, DS.partyL(save)) + T.minL) return out;              // 한참 약한 적
  var R = BIG[e.type] ? T.big : T.mob, zone = e.zone || save.zone, d, bm = DS.bountyMul ? DS.bountyMul(save, zone, 'drop') : 1;
  if (e.elite != null || e.eliteCrew != null) bm *= e.elite != null ? 6 : 2;      // 정예 무리는 더 잘 떨어뜨린다 (우두머리 장비는 현상금 보상으로 따로)
  var dk = e.dk > 0 ? e.dk : 1; bm *= dk;
  if (T.zone && T.zone[zone]) bm *= T.zone[zone];      // 5.3.0: 지도 밖은 어려운 만큼 더 떨어뜨린다      // 2.2.2: 큰 부대에 맞춰 불어난 무리는 하나하나가 덜 떨어뜨린다
  DS.gearRefSave(save);
  if (e.scn) { if (rnd() < R.item * T.mul * bm * itemK(zone)) { d = rollItem(save, zone, rnd, 1); if (d) out.push(d); } return out; }      // 2.1.1: 시나리오 싸움의 처치는 장비를 떨어뜨리지 않는다 — 장비는 승리 보상(bossLoot) 한 번에서만
  if (rnd() < T.zl * T.mul * T.gear * bm * (BIG[e.type] ? 2 : 1)) {      // 2.1.0: 그 지역의 전설 (가진 것이면 zlOwn 배율로 한 번 더 굴린다)
    var zp = DS.legPool(zone), zid = zp.length ? zp[Math.floor(rnd() * zp.length)] : null;
    if (zid && (!legOwned(save, zid) || rnd() < T.zlOwn)) { d = putGear(save, zid, { at: zoneName(zone) }); if (d) { d.zl = 1; out.push(d); } }
  }
  if (rnd() < R.gear * T.mul * T.gear * bm) { d = putGear(save, DS.rollGear({ L: e.L, type: e.type, cats: rosterCats(save), zone: zone, save: save }, rnd), { at: zoneName(zone) }); if (d) out.push(d); }
  else if (rnd() < T.plain[BIG[e.type] ? 'big' : 'mob'] * T.mul * T.gear * Math.min(2, bm)) { d = putGear(save, DS.rollPlain({ L: e.L, type: e.type, save: save }, rnd)); if (d) out.push(d); }      // r37: 보통 장비
  if (rnd() < R.item * T.mul * bm * itemK(zone)) { d = rollItem(save, zone, rnd, 1); if (d) out.push(d); }
  return out;
};

DS.bountyReward = function (save, b, rnd) {
  rnd = rnd || Math.random;
  var out = [], r = b.r || {}, bits = [], d;
  if (r.gold) bits.push('+' + r.gold.toLocaleString() + '골드');
  if (r.ticket) bits.push('모집권 +' + r.ticket);

  out.push({ kind: 'bounty', id: 'bty' + b.id, n: 1, grade: 4, name: '현상금 달성', title: b.title || '', line: String(DS.BTY_TXT.done).replace('{title}', b.title || '') + (bits.length ? ', ' + bits.join(', ') : ''), gold: r.gold || 0, ticket: r.ticket || 0 });
  if (r.grade) { d = putGear(save, DS.rollGear({ L: b.L + 2, cat: r.cat, cats: rosterCats(save), grade: r.grade, boss: true, zone: b.z, save: save }, rnd), { at: zoneName(b.z) || b.title || '' }); if (d) { d.bounty = b.id; out.push(d); } }
  if (r.item) { d = rollItem(save, b.z, rnd, 2); if (d) out.push(d); }
  var fid = DS.bountyFlag && DS.bountyFlag(save, rnd);      // 깃술 조각이 다 모였다 → 아직 없는 전설 장비 하나 + 절반 확률로 강화 보호 부적 2 (2.1.0 — 옛 깃술 유물 자리)
  if (fid) {
    var fg = DS.gear(fid);
    out.push({ kind: 'bounty', id: 'flag' + fid, n: 1, grade: 5, name: '깃술 조각', line: String(DS.BTY_TXT.flag).replace('{name}', fg ? fg.short : fid) });
    d = putGear(save, fid, { at: '깃술 조각' }); if (d) out.push(d);
    var pn = rnd() < DS.protFieldChance && DS.giveItem(save, 'prot', 2); if (pn) out.push({ kind: 'item', id: 'prot', n: pn, grade: 4, name: DS.ITEMS.prot.name });
  }
  return out;
};
DS.loot = { onReward: function (e, save, rnd) { return DS.rollDrop(save, e, rnd); } };      // 옛 약속 이름으로도 부를 수 있게
function uniqFrom(key) {
  for (var c in UNIQ) for (var l in UNIQ[c]) if (UNIQ[c][l].from === key) return c + '.' + l;
  return null;
}
DS.uniqFrom = uniqFrom;      // 2.14.0: field.js 가 들판 보스의 전설을 찾는다
function bossKeys(scn) { var b = scn && scn.boss, B = b && DS.BOSSES[b], o = []; if (b) o.push(b); if (B && B.phase2) o.push(B.phase2); return o; }

DS.bossUniq = function (scn) { return bossKeys(scn).map(uniqFrom).filter(function (x) { return !!x; }); };

DS.bossLoot = function (save, scn, first, rnd) {
  rnd = rnd || Math.random;
  var T = DS.DROP, out = [], d;
  if (!save || !scn || scn.pit || !(T.mul > 0)) return out;
  var fresh = scn.L >= DS.partyL(save) + T.minL;
  lootState(save);
  if (first || fresh) {
    if (rnd() < T.mul * (first ? T.boss[0] : T.boss[1] * T.gear)) { d = putGear(save, DS.rollGear({ L: scn.L + 1, type: scn.boss, boss: true, cats: rosterCats(save), zone: scn.zone, save: save }, rnd), { at: scn.name || zoneName(scn.zone) }); if (d) out.push(d); }
    if (first || rnd() < T.plain.repeatItem) { d = rollItem(save, scn.zone, rnd, 1); if (d) out.push(d); }
    if (rnd() < T.mul * (first ? T.plain.first : T.plain.boss * T.gear)) { d = putGear(save, DS.rollPlain({ L: scn.L, type: scn.boss, boss: true, save: save, need: true }, rnd)); if (d) out.push(d); }      // 2.1.1: 많아야 한 점      // r37: 보스는 보통 장비도 (처진 가문 몫 먼저, 단이 잘 오른다)
  }
  bossKeys(scn).forEach(function (b) {
    var u = uniqFrom(b); if (!u) return;
    var give = first ? rnd() < T.mul * T.own[0] : fresh && rnd() < T.mul * T.own[1] * T.gear;      // 2.1.1: 첫 격파도 확정이 아니다 (20%) — 못 받았으면 다시 깨서 노린다 (4%)
    if (!give) return;
    save.lootGot[b] = 1;
    d = putGear(save, u, { at: bossName(b) || scn.name || '', w: bossName(b) ? 1 : 0 }); if (d) { d.boss = b; out.push(d); }
  });
  return out;
};



DS.pitLoot = function (save, floor, rnd) {
  rnd = rnd || Math.random;
  var T = DS.DROP, out = [], d, L = Math.min(100, (DS.pitL ? DS.pitL(floor) : 42 + (floor - 1) * 6) + 1);
  if (!save || !(floor >= 1) || !(T.mul > 0)) return out;
  lootState(save);
  var first = floor > (save.lootPit || 0), boss = floor % 5 === 0, fresh = L >= DS.partyL(save) + T.minL, u = uniqFrom('keeper');
  if (first) save.lootPit = floor;
  if ((first && boss) || (fresh && rnd() < T.plain.pitRoll * T.mul)) {
    var arms = (first && boss) || rnd() < T.gear;      // 6.0.4: 다시 내려온 층의 장비는 1/10, 물건은 그대로
    d = arms && putGear(save, DS.rollGear({ L: L, type: 'golem', boss: true, cats: rosterCats(save), grade: first && floor % 10 === 0 ? 4 : 0, save: save }, rnd), { at: '갱도 ' + floor + '층' }); if (d) out.push(d);
    d = rollItem(save, 'stone', rnd, 1); if (d) out.push(d);
    if (arms && rnd() < T.plain.pit) { d = putGear(save, DS.rollPlain({ L: L, type: 'golem', boss: true, save: save, need: true }, rnd)); if (d) out.push(d); }      // r37
  }
  if (L >= 97 && u && (!save.lootGot.keeper || (fresh && rnd() < T.own[1] * T.gear))) { save.lootGot.keeper = 1; d = putGear(save, u, { at: bossName('keeper') || '갱도 ' + floor + '층', w: bossName('keeper') ? 1 : 0 }); if (d) { d.boss = 'keeper'; out.push(d); } }
  return out;
};

DS.lootRetro = function (save) {
  var got = [];
  if (!save || !save.cleared) return got;
  lootState(save);
  DS.SCENARIOS.forEach(function (s) {
    if (!save.cleared[s.id]) return;
    bossKeys(s).forEach(function (b) {
      var u = uniqFrom(b); if (!u || save.lootGot[b]) return;
      save.lootGot[b] = 1; save.gear[u] = (save.gear[u] || 0) + 1; got.push(u);
    });
  });
  return got;
};

DS.lootAutoEquip = function (save) {
  var n = 0;
  save.party.forEach(function (id) { var ch = save.chars[id]; if (ch && DS.autoEquip(save, ch)) n++; });
  return n;
};





var GH_MAX = 8;
function ghState(save) { if (!save.gh || typeof save.gh !== 'object' || Array.isArray(save.gh)) save.gh = {}; return save.gh; }
function yrNow(save) { try { return DS.calNow ? DS.calNow(save).yr : null; } catch (e) { return null; } }
function ghNew(save, id, src) {
  var gh = ghState(save); if (own(gh, id)) return gh[id];
  var r = { h: [] }, y = yrNow(save);
  if (y != null) r.y = y;
  if (src && src.at) { r.at = String(src.at).slice(0, 24); if (src.w) r.w = 1; }
  return (gh[id] = r);
}
function held(save, id) {
  if (save.gear && save.gear[id] > 0) return true;
  return DS.charList(save).some(function (c) { return c.w === id || c.a === id; });
}
function holder(save, ch) {      // 4.0: 대장 깃발은 대장, 다른 깃발은 그 깃발을 든 부대원의 사람 번호
  var b = ch.id !== save.hero && DS.bearer ? DS.bearer(save, ch) : null, pid = b ? b.pid : ch.pid;
  var p = pid && DS.linPerson ? DS.linPerson(save, pid) : null;
  return { n: ch.id === save.hero || !p ? DS.charName(ch, save) : DS.linName(save, pid), p: p ? 'p' + pid : 'c' + ch.id };
}

DS.ghTouch = function (save) {
  if (!save || !save.gh) return;
  var gh = save.gh, wear = {};
  DS.charList(save).forEach(function (c) { ['w', 'a'].forEach(function (sl) { if (c[sl] && own(gh, c[sl])) wear[c[sl]] = (wear[c[sl]] || 0) + 1; }); });
  DS.charList(save).forEach(function (c) {
    if (c.vac) return;      // 빈자리(후계를 기다린다)
    if (DS.bearer && c.id !== save.hero && !c.pid && !DS.bearer(save, c)) return;      // 4.0: 든 사람이 없는 깃발 — 새 손이 아니다
    ['w', 'a'].forEach(function (sl) {
      var id = c[sl], r = id && own(gh, id) ? gh[id] : null; if (!r) return;
      var me = holder(save, c), last = r.h[r.h.length - 1];
      if (last && last.p === me.p) { last.n = me.n; return; }
      if (wear[id] > 1 && r.h.some(function (e) { return e.p === me.p; })) return;      // 같은 식별자를 둘이 입었다 — 번갈아 쌓이지 않게
      var y = yrNow(save); r.h.push(y != null ? { n: me.n, p: me.p, y: y } : { n: me.n, p: me.p });
      while (r.h.length > GH_MAX) { r.h.splice(1, 1); r.x = (r.x || 0) + 1; }      // 처음 든 이는 남기고 그다음부터 줄인다
    });
  });
};

DS.ghTidy = function (save) {
  if (!save || !save.gh) return;
  for (var id in save.gh) if (own(save.gh, id) && !held(save, id)) delete save.gh[id];
};

DS.lootFix = function (s) {
  if (s.offered != null) {
    var known = legIds(), seen = Array.isArray(s.offered) ? s.offered.slice(0, known.length) : [];
    s.offered = known.filter(function (key) { return seen.indexOf(key) >= 0; });
    if (!s.offered.length) delete s.offered;
  }
  var gh = ghState(s), id, r;
  for (id in gh) {
    if (!own(gh, id)) continue; r = gh[id];
    var g = DS.gear(id);
    if (!g || !r || typeof r !== 'object' || Array.isArray(r) || (g.grade < 4 && !r.hl)) { delete gh[id]; continue; }      // 2.5.0: 보통 장비도 유품(hl)이면 남긴다 (heirloom.js DS.hlFix 가 칸을 고친다)
    if (!(r.h instanceof Array)) r.h = [];
    r.h = r.h.filter(function (e) { return e && typeof e === 'object' && typeof e.n === 'string' && typeof e.p === 'string'; }).map(function (e) { var o = { n: e.n.slice(0, 24), p: e.p.slice(0, 12) }; if (isFinite(e.y)) o.y = Math.round(+e.y); return o; });
    while (r.h.length > GH_MAX) { r.h.splice(1, 1); r.x = (r.x || 0) + 1; }
    if (r.y != null && !isFinite(r.y)) delete r.y; else if (r.y != null) r.y = Math.round(+r.y);
    if (r.at != null && typeof r.at !== 'string') delete r.at;
    if (r.x != null && !(r.x > 0)) delete r.x;
  }
  DS.ghTidy(s); DS.ghTouch(s);
  return s;
};

DS.ghWorn = function (save, ids) {
  ids.forEach(function (id) {
    var g = DS.gear(id);
    if (g && g.grade >= 4) { var gh = ghState(save); if (!own(gh, id)) gh[id] = { h: [] }; }
  });
  DS.ghTouch(save);
};
var eq0 = DS.equip;
DS.equip = function (save, ch, id) {
  var ok = eq0.apply(this, arguments);
  if (ok) DS.ghWorn(save,[id]);
  return ok;
};

var enh0 = DS.enhance;
DS.enhance = function (save, ref, rnd) {
  var ch = ref && ref.ch ? save.chars[ref.ch] : null, id = ch ? ch[ref.sl === 'a' ? 'a' : 'w'] : ref && ref.id, r = save.gh && id && own(save.gh, id) ? save.gh[id] : null;
  var res = enh0.apply(this, arguments);
  if (res && r) {
    if (res.to && !own(save.gh, res.to.id)) save.gh[res.to.id] = JSON.parse(JSON.stringify(r));
    else if (res.to && r.hl && save.gh[res.to.id] && typeof save.gh[res.to.id] === 'object' && !save.gh[res.to.id].hl) save.gh[res.to.id].hl = JSON.parse(JSON.stringify(r.hl));      // 4.2.0
    if (!held(save, id)) delete save.gh[id];
  }
  return res;
};

DS.ghOf = function (save, id) { return save && save.gh && id && own(save.gh, id) ? save.gh[id] : null; };
DS.ghAge = function (save, r) { var y = yrNow(save); return r && r.y != null && y != null ? Math.max(0, y - r.y) : null; };
DS.ghParts = function (save, id) {      // r45 ui: 줄로 잇지 않고 꼬리표로 그릴 수 있게 조각으로
  var r = DS.ghOf(save, id); if (!r) return [];
  var a = DS.ghAge(save, r), out = [], n = r.h.length + (r.x || 0);
  if (a != null) out.push(a < 1 ? '올해 얻음' : a + '년 전');
  if (r.at) out.push((r.at === '칼무덤' && !r.w ? '근린공원' : r.at) + (r.w ? '에게서' : '에서'));
  if (n) out.push('거쳐 간 손 ' + n);
  return out;
};
DS.ghShort = function (save, id) { return DS.ghParts(save, id).join(', '); };
DS.ghChain = function (save, id) {
  var r = DS.ghOf(save, id); if (!r || !r.h.length) return '';
  var ns = r.h.map(function (e) { return e.n; });
  if (r.x) ns.splice(1, 0, '…');
  return '처음 든 이 ' + ns.join(' → ');
};
DS.GH_WORD = [[100, '전해 내려온'], [50, '대물림된'], [20, '오래된']];
DS.ghWord = function (save, id) {
  var a = DS.ghAge(save, DS.ghOf(save, id)); if (a == null) return '';
  for (var i = 0; i < DS.GH_WORD.length; i++) if (a >= DS.GH_WORD[i][0]) return DS.GH_WORD[i][1];
  return '';
};
function curSave() { return DS.G && DS.G.save; }
function ghLine(id, full) {
  var s = curSave(), t = s ? DS.ghParts(s, id) : [], c = full && s ? DS.ghChain(s, id) : '';
  return (t.length ? '<small class="lher">' + tagsH(t.map(esc), 'gh') + '</small>' : '') + (c ? '<small class="lher lch">' + esc(c) + '</small>' : '');
}
DS.ghHtml = ghLine;      // ui.js(지휘관 창 장비 줄)가 쓴다


function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }


function chipParts(t) {
  var seg = String(t == null ? '' : t).split(/,\s+/), out = [];
  for (var i = 0; i < seg.length; i++) {
    var x = seg[i].trim(); if (!x) continue;
    if (i < seg.length - 1 && !/\d/.test(x) && x.length <= 6 && /\d/.test(seg[i + 1])) { seg[i + 1] = x + '·' + seg[i + 1].trim(); continue; }
    out.push(x);
  }
  return out;
}
DS.chip = function (label, val, dir) { return '<span class="sch' + (dir > 0 ? ' up' : dir < 0 ? ' dn' : '') + '"><i>' + esc(label) + '</i><b>' + esc(val) + '</b></span>'; };
var CHIP_RE = /^(.*?\S)\s*((?:[+\-−×]\s?)?[\d.,]+(?:%|초|칸)?(?:\s*(?:→|~)\s*[\d.,]+%?)?)$/;
function chipOne(x) {
  var m = CHIP_RE.exec(x);
  if (!m) return '<span class="sch tag">' + esc(x) + '</span>';
  var v = m[2], d = /^[\-−]/.test(v) ? -1 : /^[+×]/.test(v) ? 1 : 0;
  if (/받는|붉은 칸|느림/.test(m[1])) d = -d;      // 받는 피해가 줄면 좋은 것
  return DS.chip(m[1], v, d);
}
DS.statChips = function (t, cls, extra) {
  var ps = chipParts(t); if (!ps.length && !extra) return '';
  return '<span class="schips' + (cls ? ' ' + cls : '') + '">' + ps.map(chipOne).join('') + (extra || '') + '</span>';
};

DS.descChips = function (t, cls) { var ps = chipParts(t); return ps.length && ps.every(function (x) { var m = CHIP_RE.exec(x); return m && m[1].length <= 12; }) ? DS.statChips(t, cls) : '<small class="dtx">' + esc(t) + '</small>'; };
function tagsH(list, cls) { list = list.filter(Boolean); return list.length ? '<span class="tagrow' + (cls ? ' ' + cls : '') + '">' + list.map(function (t) { return '<i>' + t + '</i>'; }).join('') + '</span>' : ''; }      // 이미 HTML 인 조각들
DS.tagsH = tagsH;
function hlMark(g) { var s = curSave(); return s && DS.hlOf && DS.hlOf(s, g.id) ? '<i class="lhl">' + esc(DS.HL_TXT.tag) + '</i> ' : ''; }      // 2.5.0 유품 표 (heirloom.js)
function gname(g) {      // r12: 강화 색은 DS.enhClass(그래픽 2차 표). 2.1.0: 등급은 이름 색(보라·금)과 아이콘 테두리로만 — 앞의 눈금(깃발)은 없앴다
  var nm = esc(g.short || g.name), ec = DS.enhClass ? DS.enhClass(g.enh || 0) : 'en en' + DS.enhTier(g.enh || 0);
  if (g.grade < 2) return hlMark(g) + '<span class="lg lg1 ' + ec + '">' + nm + '</span>';
  if (g.enh) nm = nm.replace(' +' + g.enh, ' <span class="' + ec + '">+' + g.enh + '</span>');
  var s = curSave(), w = s ? DS.ghWord(s, g.id) : '';      // 오래 대물림된 물건은 이름 앞에 꾸밈 한 마디
  return hlMark(g) + '<span class="lg lg' + (g.grade >= 5 ? 5 : 4) + '">' + (w ? '<i class="lold">' + w + '</i> ' : '') + nm + '</span>';
}
function pips(g) {      // 옛 등급 눈금 — 2.1.0 부터 장비 화면에는 그리지 않는다 (다른 파일이 부를 수 있어 남겨 둔다)
  var n = g.grade >= 5 ? 5 : g.grade >= 4 ? 4 : 1, h = '<i class="gp" role="img" aria-label="' + esc(DS.gearTag(g) || '보통') + '">'; for (var i = 0; i < n; i++) h += '<b' + (i === 4 ? ' class="g5"' : '') + '></b>'; return h + '</i>'; }
DS.gearPips = pips;



DS.gearValue = function (g,ch) {
  var score=g && DS.gearScore(g,ch);
  return isFinite(score) && g ? Math.round(score*10)/10 : 0;
};


function equalGear(g, level) {
  if (g.enh === level) return g;
  var model = DS.gear(g.base + (level ? '+' + level : ''));
  return model && Object.create(model, { id: { value: g.id } });
}
function gap(a, b) { return Math.round((b - a) * 10) / 10; }
DS.gearEqualValue = function (g, ch) {
  var cur = g && ch && DS.gear(ch[g.slot]);
  if (!cur || cur.slot !== g.slot || (g.slot !== 'w' && g.slot !== 'a')) return null;
  var level = Math.min(cur.enh, DS.enhTable(g).length - 1, DS.enhTable(cur).length - 1);
  var a = equalGear(cur, level), b = equalGear(g, level);
  if (!a || !b) return null;
  var now = DS.gearValue(a, ch), next = DS.gearValue(b, ch);
  return { level: level, now: now, next: next, diff: gap(now, next) };
};
DS.valueChip = function (g,ch,compare) {
  var score=DS.gearValue(g,ch), delta='', equal='', diff;
  if (ch && compare) {
    var cur=DS.gear(ch[g.slot]), pair=DS.gearEqualValue(g,ch);
    diff=gap(DS.gearValue(cur,ch),score);
    delta='<span class="'+(diff>0?'gain':diff<0?'loss':'')+'">'+(diff>0?'+':'')+(diff || '동일')+'</span>';
    if (pair) {
      var d=pair.diff;
      equal='<span class="gequal">둘 다 +'+pair.level+'일 때 <span class="'+(d>0?'gain':d<0?'loss':'')+'">가치 '+
        (d ? Math.abs(d)+(d>0?' 높음':' 낮음') : '같음')+'</span></span>';
    }
  }
  return '<i class="gvalue">가치 '+score+delta+'</i>'+equal;
};
DS.gearTitle = function (g) { return '<b>' + gname(g) + ' <i class="own">' + gtag(g) + g.kind + '</i></b>'; };

function offTxt() { return '병과 안 맞음 −' + pct(1 - DS.GEAR_OFF) + '%'; }
DS.gearOffTxt = offTxt;
DS.gearOffNote = function () { return '병과가 맞지 않아 이 장비의 수치와 옵션 수치가 ' + pct(DS.GEAR_OFF) + '%만 든다. 기술, 특성, 사거리 같은 효과와 깎는 값은 그대로다.'; };      // 규칙을 그대로 적은 한 줄 (장비 줄 · 도움말)

DS.gearOffTag = function (ch, g) { return ch && g && !DS.gearFits(ch.cls, g) ? ' <i class="goff g50">' + esc(offTxt()) + '</i>' : ''; };
function gtag(g) { var t = DS.gearTag(g); return t ? '<span class="gtg">' + esc(t) + '</span>' : ''; }      // r45: 등급 이름은 쉼표 글이 아니라 작은 꼬리표 (색은 이름이 보인다)
function offChip() { return '<span class="sch tag goff g50">' + esc(offTxt()) + '</span>'; }      // r45 칩 줄에 붙는 붉은 칩 하나
DS.gearOffChip = offChip;



DS.temperHtml = function (g, ch, next, detail) {
  var x = temper(g, next, ch && ch.cls);
  if (!x) return '';
  var tag = next ? (g.enh + 1 === x.at ? '성공하면' : '다음 효과') : '강화 효과';
  var names = detail && Object.keys(DS.CAST_NAME).filter(function (k) { return DS.gearFits(k, g); }).map(function (k) { return DS.CLASSES[k].name; });
  return '<div class="gear-grain' + (next ? ' next' : '') + '"><b>' + tag + ' · +' + x.at + ' ' + esc(x.name) + '</b>' +
    '<span>' + esc(x.text) + '</span>' + (names && names.length ? '<small>추천 병과 · ' + esc(names.join(', ')) + '</small>' : '') + '</div>';
};
DS.gearHtml = function (g, full, ch) {
  if (!g) return '';
  var st = ch ? DS.gearStatTxt(g, DS.gearAt(g, ch.L, ch.cls, ch.gt), ch.cls) : g.stat;      // 2.1.0: 그 사람 기준 수치 · r45: 칩 줄로, 맞지 않는 병과는 붉은 칩 하나 더
  var off = !!ch && !DS.gearFits(ch.cls, g);
  var h = '<b>' + gname(g) + ' <i class="own">' + gtag(g) + g.kind + '</i></b>' + DS.valueChip(g,ch) + DS.statChips(st, '', off ? offChip() : '') + (off ? '<small class="goffn">' + esc(DS.gearOffNote()) + '</small>' : '') + (g.grade >= 4 ? ghLine(g.id, full) : '') + (DS.hlHtml ? DS.hlHtml(curSave(), g.id, ch) : '');      // 2.6.0: 깎인 수치(칩) + 규칙 한 줄
  (g.affix || []).forEach(function (a) { h += '<small class="lax"><i>' + (a.pre ? esc(a.name) : '〈' + esc(a.name) + '〉') + '</i> ' + esc(a.desc) + '</small>'; });
  if (g.pouch) h += DS.bellNotice.options(g);
  h += DS.temperHtml(g, ch, false);
  if (!g.pouch) (g.special || []).forEach(function (t) { h += '<small class="lax"><i>고유</i> ' + esc(t) + '</small>'; });
  if (g.lore) h += '<small class="llore">' + esc(g.lore) + '</small>';
  return h;
};

function better(save, g) {
  var best = null;
  save.party.forEach(function (id) {
    var ch = save.chars[id]; if (!ch || !DS.canEquip(ch, g.id)) return;
    var gain = DS.gearScore(g, ch) - DS.gearScore(DS.gear(ch[g.slot]), ch);      // 2.1.0: 그 사람의 레벨·병과로
    if (gain > 0.5 && (!best || gain > best.gain)) best = { ch: ch, gain: gain };
  });
  return best;
}
var SHOW = [['hp', 'HP'], ['atk', '공격'], ['mag', '마공'], ['def', '방어'], ['res', '마방'], ['mp', '마나']];

function wearStats(ch) {
  var sv = curSave(), st = null;
  try { if (sv && sv.chars && sv.chars[ch.id] && DS.cmdSpec) { var hero = ch.id === +sv.hero, who = hero ? ch.ps : DS.bearer(sv, ch), u = who || hero ? DS.cmdSpec(ch, hero, who || null) : null;
    if (u) st = { hp: u.mhp || u.hp, mp: u.mmp != null ? u.mmp : u.mp, atk: u.atk, mag: u.mag, def: u.def, res: u.res, crit: u.crit, spd: u.spd, rng: u.rng, drain: u.drain, pow: DS.power ? DS.power(u) : 0 }; } } catch (e) { st = null; }
  if (!st) { st = DS.charStats(ch); st.pow = 0; }
  return st;
}
function diffHtml(ch, g) {
  var a = wearStats(ch), c2 = {}, k; for (k in ch) c2[k] = ch[k]; c2[g.slot] = g.id;
  var b = wearStats(c2), out = [];
  function add(label, x, y, fmt, cls) { if (x === y) return; out.push(DS.chip(label, fmt(x) + '→' + fmt(y), y < x ? -1 : 1).replace('class="sch', 'class="sch' + (cls || ''))); }
  var num = function (v) { return String(v); }, big = function (v) { return Math.round(v).toLocaleString(); };
  if (a.pow && b.pow) add('전투력', Math.round(a.pow), Math.round(b.pow), big, ' pw');
  SHOW.forEach(function (s) { add(s[1], Math.round(a[s[0]]), Math.round(b[s[0]]), num); });
  add('치명', pct(a.crit), pct(b.crit), function (v) { return v + '%'; });
  add('행동 회복', Math.round(a.spd * 10), Math.round(b.spd * 10), function (v) { return String(v / 10); });
  add('사거리', a.rng[1], b.rng[1], num);
  add('흡혈', pct(a.drain || 0), pct(b.drain || 0), function (v) { return v + '%'; });
  return out.length ? '<span class="schips">' + out.join('') + '</span>' : '능력치 변화 없음';
}
DS.gearDiffHtml = diffHtml;
var sortBy = 'grade', bagFilter = 'all';
var lowOpen = false, bulkOpen = false, LOW_FOLD = 5, TOP_MAX = 12;      // r8 menus: 가방의 「지금 것보다 좋지 않은」 장비가 이보다 많으면 한 줄로 접는다 (이 판 동안 기억)
function bagIds(save) {
  var ids = Object.keys(save.gear).filter(function (id) { return DS.gear(id) && save.gear[id] > 0; });
  ids.sort(function (x, y) {
    var a = DS.gear(x), b = DS.gear(y);
    if (sortBy === 'kind') return (a.slot < b.slot ? 1 : a.slot > b.slot ? -1 : 0) || (a.cat < b.cat ? -1 : a.cat > b.cat ? 1 : 0) || DS.gearScore(b) - DS.gearScore(a);
    if (sortBy === 'score') return DS.gearScore(b) - DS.gearScore(a);
    return b.grade - a.grade || DS.gearScore(b) - DS.gearScore(a);
  });
  return ids;
}




var PICK_GRADES = [1, 4], pickG = 0, pickDone = {};      // pickDone = 이미 한 번 골라 준 등급 (4.2.0: 다시 돌아와도 손으로 뺀 것을 도로 고르지 않는다)      // pickG = 지금 모아 보는 등급 (0 = 모두)
function sellIds(save, grade) {      // 그 등급에서 팔 수 있는 것 모두
  lootState(save);      // 7.4.0: 잠근 적이 없는 저장에는 이 칸이 없다
  return Object.keys(save.gear).filter(function (id) { var g = DS.gear(id); return !!g && !g.bound && save.gear[id] > 0 && !save.lock[id] && g.grade === grade && !(DS.hlOf && DS.hlOf(save, id)); });
}
function keepWhy(save, id) { var g = DS.gear(id); return !!g && ((g.enh || 0) >= 1 || !!g.hi || !!better(save, g)); }      // 쓸 만한 것: 강화했거나 옵션이 아주 좋거나(높은 굴림) 지금 것보다 좋다. 8.1.3: 새 장비를 잠그지 않게 되어, 한꺼번에 팔기와 유니크 30점 뽑기에 휩쓸리지 않게 여기서 지킨다
function pickIds(save, grade) { if (grade === 5) return []; return sellIds(save, grade).filter(function (id) { return !keepWhy(save, id); }); }

DS.lootSpare = function (save, grade) { return pickIds(save, grade).sort(function (a, b) { return DS.gearScore(DS.gear(a)) - DS.gearScore(DS.gear(b)); }); };
function tidyHtml(save) {
  var h = PICK_GRADES.map(function (gr) {
    var si = saleInfo(save, pickIds(save, gr));
    return si.n ? '<button class="btn small ltidy g' + gr + '" data-loot-tidy="' + gr + '"><b>' + DS.GEAR_GRADE[gr].name + ' ' + si.n + '점 팔기</b><small>+' + (+si.gold).toLocaleString() + '골드</small></button>' : '';
  }).join('');
  return h ? '<div class="ltidyrow">' + h + '</div>' : '';
}
function saleInfo(save, ids) { var n = 0, gold = 0; ids.forEach(function (id) { var g = DS.gear(id); n += save.gear[id]; gold += g.sell * save.gear[id]; }); return { ids: ids, n: n, gold: gold }; }
function cnt(save, ids) { var n = 0; ids.forEach(function (id) { n += save.gear[id] || 0; }); return n; }
function pickLine(save, si) {
  var legends = Object.keys(save.gear).filter(function (id) { var g = DS.gear(id); return g && g.grade === 5 && save.gear[id] > 0; });
  var h = '<span class="chips2 bpk">';
  PICK_GRADES.concat(5).forEach(function (gr) {
    var n = cnt(save, gr === 5 ? legends : sellIds(save, gr)), on = pickG === gr, G = DS.GEAR_GRADE[gr];
    h += '<button data-loot-pg="' + gr + '" aria-pressed="' + on + '"' + (on ? ' aria-current="true"' : '') + (n || on ? '' : ' disabled') + (gr > 1 ? ' style="--gc:' + G.col + '"' : '') + '>' + G.name + ' <b class="num">' + n + '</b></button>';
  });
  h += '</span>';
  var none = si.n ? ' <button class="lnk" data-loot-pick="none">해제</button>' : '';
  if (pickG) {
    var all = sellIds(save, pickG), picked = all.filter(function (id) { return BSEL[id]; }), rest = all.filter(function (id) { return !BSEL[id]; }), keep = rest.filter(function (id) { return keepWhy(save, id); }), other = si.n - cnt(save, picked), G2 = DS.GEAR_GRADE[pickG];
    if (pickG === 5) {
      var chosen = cnt(save, legends.filter(function (id) { return BSEL[id] && bselCan(save, id); }));
      var excluded = cnt(save, legends) - chosen - cnt(save, rest);
      var summary = '전설 ' + chosen + '점 선택';
      if (excluded) summary += ' · 잠금·유품 ' + excluded + '점 제외';
      other = si.n - chosen;
      if (other) summary += ' · 그 밖에 ' + other + '점';
      return h + '<span class="bpn">' + summary +
        (rest.length ? ' <button class="lnk" data-loot-pick="rest">전설 모두 선택</button>' : '') + none + '</span>';
    }
    return h + '<span class="bpn">' + G2.name + ' <b class="num">' + cnt(save, all) + '</b>점 가운데 <b class="num">' + cnt(save, picked) + '</b>점 선택.' +
      (keep.length ? ' 남긴 <b class="num">' + cnt(save, keep) + '</b>점은 강화했거나, 옵션이 아주 좋거나, 지금 것보다 좋다.' : '') + (other > 0 ? ' 그 밖에 <b class="num">' + other + '</b>점도 골라 두었다.' : '') +
      (rest.length ? ' <button class="lnk" data-loot-pick="rest">남긴 것도 고르기</button>' : '') + none + '</span>';
  }
  return h + (si.n ? '<span class="bpn"><b class="num">' + si.n + '</b>점 선택' + none + '</span>' : '<span class="bpn dim">전설을 누르면 강화한 전설까지 모두 고른다. 보통·유니크는 쓸 만한 것을 남긴다. 잠근 장비와 유품은 제외한다.</span>');
}
var BSEL = {};      // r12: 가방 여럿 고르기 (장비 id → 1). 이 판 동안만
function bselCan(save, id) { var g = DS.gear(id); return !!g && !g.bound && save.gear[id] > 0 && !save.lock[id]; }
function bselInfo(save) { var ids = Object.keys(BSEL).filter(function (id) { return bselCan(save, id); }), n = 0, gold = 0; ids.forEach(function (id) { var g = DS.gear(id); n += save.gear[id]; gold += g.sell * save.gear[id]; }); return { ids: ids, n: n, gold: gold }; }
function bagCapacity(save) {
  var n = fancyCount(save);
  return '<small class="lcount' + (n >= DS.DROP.bag ? ' full' : '') + '">유니크·전설 <b class="num">' + n + ' / ' + DS.DROP.bag + '</b></small>';
}
DS.lootUI = {
  kits: function (save) {
    lootState(save);
    var dex = DS.legDex(save), dn = dex.filter(function (x) { return x.found; }).length;
    return '<h4 class="kit-title">추천 장착</h4>' + (DS.outfitHtml(save) || DS.gearTurnHtml(save, 0) || '<div class="oft"><p class="hint">지금 바꿀 만한 장비가 없다.</p></div>') +
      '<h4>도감과 제물 ' + bagCapacity(save) + '</h4><button class="pfold dexlk" data-loot-dex="1"><b>전설 도감 <em class="num">' + dn + ' / ' + dex.length + '</em></b><small>전설이 나오는 곳</small><i aria-hidden="true">▸</i></button>' +
      DS.recastEntry(save) + DS.uniqEntry(save) + tidyHtml(save);
  },
  bag: function (save) {
    lootState(save);
    var ids = bagIds(save), si = bselInfo(save), bo = bulkOpen || si.n > 0;
    var h = '<div class="baghead">' + bagCapacity(save) +
      (ids.length ? '<button class="bulkb' + (bo ? ' on' : '') + '" data-loot-bulk="1" aria-expanded="' + bo + '">' + (bo ? '판매 취소' : '골라서 팔기') + '</button>' : '') + '</div>';
    if (!ids.length) return h + '<p class="hint">가방에 남는 장비가 없다.</p>';
    var filters = [['all','전체'],['w','무기'],['a','방어구'],['leg','전설']];
    function matches(id, key) {
      var g = DS.gear(id);
      return key === 'all' || (key === 'leg' ? g.grade === 5 : g.slot === key);
    }
    if (!ids.some(function (id) { return matches(id, bagFilter); })) bagFilter = 'all';
    var chips = bo ? '' : filters.map(function (f) {
      var n = ids.filter(function (id) { return matches(id, f[0]); }).length;
      return '<button data-bag-filter="' + f[0] + '" aria-pressed="' + (f[0] === bagFilter) + '"' + (n ? '' : ' disabled') + '>' + f[1] + ' <b class="num">' + n + '</b></button>';
    }).join('');
    if (!bo || (pickG && !ids.some(function (id) { return DS.gear(id).grade === pickG; }))) pickG = 0;
    h += DS.ui.listTools([['grade', '등급'], ['score', '가치'], ['kind', '종류']].map(function (k) {
      return '<button data-loot-sort="' + k[0] + '" aria-pressed="' + (sortBy === k[0]) + '">' + k[1] + '</button>';
    }).join(''), chips, bo ? pickLine(save, si) : '');
    if (!bo) ids = ids.filter(function (id) { return matches(id, bagFilter); });
    var row = function (id) {
      var g = DS.gear(id), bt = better(save, g), lk = !!g.bound || !!save.lock[id], on = !!BSEL[id] && !lk, ax = (g.affix || []).map(function (a) { return a.pre ? esc(a.name) : '〈' + esc(a.name) + '〉'; }).concat((g.special || []).length ? ['고유'] : []);
      var extra = g.pouch ? DS.chip('사냥 골드', g.pouch + '배', 1) + DS.chip('최대 HP', DS.bellNotice.hpLoss(g), -1) :
        ax.length ? '<span class="sch tag laxn">' + ax.join(' ') + '</span>' : '';
      var lock = g.bound ? '<small>토벌 전용</small>' : '<button class="baglock" data-bag-lock="' + esc(id) + '" aria-label="' + esc(g.name) + ' ' + (lk ? '잠금 해제' : '잠그기') + '" aria-pressed="' + lk + '">' + (lk ? '잠금 해제' : '잠그기') + '</button>';
      var check = '<button class="ck" data-loot-ck="' + esc(id) + '" role="checkbox" aria-checked="' + on + '" aria-label="' + esc(g.name) + ' 판매 선택"' + (lk ? ' disabled' : '') + '></button>';
      return '<div class="row lrow grow baggear lr' + g.grade + (on ? ' on' : '') + '" data-loot-open="' + esc(id) + '">' +
        (DS.iconHtml ? DS.iconHtml('gear', id) : '') + '<div class="tx">' + DS.gearTitle(g) +
        DS.statChips(g.stat, '', extra) +
        '<small class="lmeta">' + DS.valueChip(g) + '<i class="lcnt">×' + save.gear[id] + '</i>' +
        (bo && !g.bound ? '<i class="bagprice">+' + (save.gear[id] * g.sell).toLocaleString() + '골드</i>' : '') +
        (bt ? '<em class="lup">▲ ' + esc(DS.charName(bt.ch)) + '에게 더 좋다</em>' : '') + '</small></div>' +
        '<div class="bagact">' + (bo ? check : '<button class="btn small' + (bt ? ' gold' : '') + '" data-wearpick="' + esc(id) + '">장착</button>') + lock + '</div></div>';
    };
    if (bo || bagFilter !== 'all' || sortBy !== 'grade') {
      ids.forEach(function (id) { if (!pickG || DS.gear(id).grade === pickG) h += row(id); });
      return h;
    }
    var cut = 4, top = [], low = [], open = function (id) { var g = DS.gear(id); return (cut === 4 ? g.grade >= 4 : g.grade >= 5 || !!save.lock[id]) || !!better(save, g); };
    if (ids.filter(open).length > TOP_MAX) cut = 5;
    ids.forEach(function (id) { (open(id) ? top : low).push(id); });
    if (low.length <= LOW_FOLD) { ids.forEach(function (id) { h += row(id); }); return h; }
    top.forEach(function (id) { h += row(id); });
    var lsel = low.filter(function (id) { return BSEL[id]; }).length;
    h += '<button class="pfold' + (lowOpen ? ' on' : '') + '" data-loot-low="1" aria-expanded="' + lowOpen + '"><b>' + (cut === 5 ? '기타 장비' : '보통 장비') + ' ' + low.length + '종' + (lsel ? ' <em>' + lsel + ' 선택</em>' : '') + '</b><small>지금 쓰는 것보다 좋지 않은 장비</small><i aria-hidden="true">' + (lowOpen ? '▾' : '▸') + '</i></button>';
    if (lowOpen) low.forEach(function (id) { h += row(id); });
    return h;
  },

  sellSel: function (redraw) { sellSel(redraw); },
  reset: function () { bagFilter = 'all'; BSEL = {}; pickG = 0; pickDone = {}; bulkOpen = false; },      // 4.2.0: 창을 새로 열 때 (지난번에 고른 것이 남아 몰래 불어나지 않게)
  sellFoot: function (save) { var si = bselInfo(save); return si.n ? '<button class="btn red" data-loot-sellsel="1">' + si.n + '점 판매 +' + (+si.gold).toLocaleString() + '</button>' : ''; },

  bind: function (root, redraw) {
    if (!root || root._lootBound) return; root._lootBound = true;
    root.addEventListener('click', function (e) {
      var U = DS.ui, s = DS.G.save, t = e.target, b;
      if (!t.closest) return;
      if (DS.gearTurnClick && DS.gearTurnClick(e,s,0,redraw)) return;
      if (DS.outfitClick && DS.outfitClick(e,s,redraw)) return;
      if ((b = t.closest('[data-loot-dex]'))) { U.A('tap'); if (DS.openDex) DS.openDex(); return; }
      if ((b = t.closest('[data-bag-filter]'))) { bagFilter = b.dataset.bagFilter; U.A('tap'); redraw(); return; }
      if ((b = t.closest('[data-bag-lock]'))) {
        var lid = b.dataset.bagLock;
        if (s.lock[lid]) delete s.lock[lid]; else { s.lock[lid] = 1; delete BSEL[lid]; }
        U.A('tap'); U.persist(); redraw(); return;
      }
      if ((b = t.closest('[data-loot-sort]'))) { sortBy = b.dataset.lootSort; U.A('tap'); redraw(); return; }
      if ((b = t.closest('[data-loot-low]'))) { lowOpen = !lowOpen; U.A('tap'); redraw(); return; }
      if ((b = t.closest('[data-loot-bulk]'))) { var wasOn = b.getAttribute('aria-expanded') === 'true'; bulkOpen = !wasOn; if (bulkOpen && bagFilter === 'leg') { pickG = 5; pickDone[5] = 1; } if (wasOn) { BSEL = {}; pickG = 0; pickDone = {}; } U.A('tap'); redraw(); return; }      // 3.0.0: 닫으면 고른 것도 푼다
      if ((b = t.closest('[data-loot-ck]'))) { var id = b.dataset.lootCk; if (BSEL[id]) delete BSEL[id]; else if (bselCan(s, id)) BSEL[id] = 1; U.A('tap'); redraw(); return; }
      if ((b = t.closest('[data-loot-pick]'))) {      // 「해제」 = 고른 것을 모두 푼다 · 「남긴 것도 고르기」 = 모아 보는 등급에서 팔 수 있는 것을 모두 고른다
        if (b.dataset.lootPick === 'rest' && pickG) {
          pickDone[pickG] = 1;
          sellIds(s, pickG).forEach(function (i) { BSEL[i] = 1; });
        } else { BSEL = {}; pickDone = {}; }
        U.A('tap'); redraw(); return;
      }
      if ((b = t.closest('[data-loot-pg]'))) {      // 4.1.0: 그 등급만 모아 보고 쓸 만한 것만 남기고 고른다 · 다시 누르면 그 등급을 풀고 모두 보기로
        var gr = +b.dataset.lootPg;
        if (pickG === gr) {
          Object.keys(BSEL).forEach(function (i) { var g = DS.gear(i); if (g && g.grade === gr) delete BSEL[i]; });
          pickG = 0; delete pickDone[gr];
        } else {
          pickG = gr;
          if (!pickDone[gr]) {
            pickDone[gr] = 1;
            (gr === 5 ? sellIds(s, gr) : pickIds(s, gr)).forEach(function (i) { BSEL[i] = 1; });
          }
        }
        U.A('tap'); redraw(); return;
      }
      if ((b = t.closest('[data-loot-tidy]'))) { U.A('tap'); sellSel(redraw, +b.dataset.lootTidy); return; }
      if ((b = t.closest('[data-loot-sellsel]'))) { U.A('tap'); sellSel(redraw); return; }
      if (t.closest('[data-wearpick]')) return;      // 줄 끝 「장착」은 ui.js 가 받는다
      if ((b = t.closest('[data-loot-open]'))) { U.A('tap'); detail(b.dataset.lootOpen, redraw); return; }
    });
  },

  list: function (drops) {
    var h = '', items = {}, order = [];
    (drops || []).forEach(function (d) {
      if (d.kind === 'item') { if (!items[d.id]) { items[d.id] = 0; order.push(d.id); } items[d.id] += d.n; return; }
      if (d.kind === 'bounty') { h += '<li class="ldrop lr' + (d.grade || 4) + ' lbty"><b>' + esc(d.line || d.name) + '</b></li>'; return; }      // 현상금 달성 · 깃술 조각
      var g = DS.gear(d.id); if (!g) return;
      h += '<li class="ldrop lr' + g.grade + '">' + (DS.iconHtml ? DS.iconHtml('gear', d.id, { cls: 'li-ico' }) : '') + '<b>' + gname(g) + '</b> ' + DS.valueChip(g) + tagsH([DS.gearTag(g) || '보통', esc(g.kind), d.boss ? '보스 전리품' : d.zl ? '이 땅의 전설' : '', d.sold ? '가방이 가득해 ' + (+d.sold).toLocaleString() + '골드에 팔았다' : d.out ? '가방이 가득해 대신 ' + esc(d.out.name) + ' 판매 +' + (+d.out.sold).toLocaleString() + '골드' : ''], 'lgr') + DS.statChips(g.stat) + (d.sold ? '' : ghLine(d.id));
      (g.affix || []).forEach(function (a) { h += '<small class="lax"><i>' + (a.pre ? esc(a.name) : '〈' + esc(a.name) + '〉') + '</i> ' + esc(a.desc) + '</small>'; });
      (g.special || []).forEach(function (x) { h += '<small class="lax"><i>고유</i> ' + esc(x) + '</small>'; });
      if (g.lore) h += '<small class="llore">' + esc(g.lore) + '</small>';
      h += '</li>';
    });
    order.forEach(function (k) { h += '<li>' + (DS.iconHtml ? DS.iconHtml('item', k, { cls: 'li-ico sm', size: 24 }) : '') + esc(DS.ITEMS[k].name) + ' ×' + items[k] + '</li>'; });
    return h;
  },

  floatOf: function (d) {
    var col = d.kind === 'gear' ? DS.gearCol(d.grade || 1) : DS.GRADES[d.grade || 1].col;
    if (d.kind === 'item') return { text: d.name + ' +' + d.n, col: '#bfe9a8', sfx: 'coin' };
    return { text: d.name + (d.sold ? ' (판매 +' + d.sold + ')' : ''), col: d.grade <= 1 ? '#efe6d0' : col, sfx: d.grade >= 5 ? 'rare' : d.grade >= 4 ? 'level' : 'star' };
  }
};

function detail(id, redraw) {
  var U = DS.ui, s = DS.G.save;
  function body() {
    var g = DS.gear(id); if (!g || !(s.gear[id] > 0)) return '';
    var rare = DS.asura && g.core === DS.asura.trueId, blade = DS.asura && (rare || g.core === DS.asura.id);
    var art = blade ? DS.asura.panel(rare) : DS.iconHtml ? DS.iconHtml('gear', id, { cls: 'ldico' }) : '';
    var lk = !!g.bound || !!s.lock[id], h = '<div class="result ldet lr' + g.grade + (blade ? ' asura-gear' : '') + '">' + U.navTitle('<h2>' + art + gname(g) + '</h2>') + '<p class="lsub">' + DS.valueChip(g) + tagsH([DS.gearTag(g) ? esc(DS.gearTag(g)) : '', esc(g.kind), '×' + s.gear[id], lk ? '잠김' : '']) + '</p><p class="lstat">' + DS.statChips(g.stat) + '</p>';      // 3.0.0: 긴 풀이는 아래 「누가 입을까」 머리의 작은 글 한 줄로
    h += g.pouch ? DS.bellNotice.options(g) : g.bound ? '<button class="btn gold wide" data-asura-watch>'+DS.SKILLS[g.fx.ult].name+' 보기</button>' : '<div class="bagtrade"><button class="btn" data-loot-lock="1" aria-pressed="' + lk + '">' + (lk ? '잠금 해제' : '잠그기') + '</button>' +
      '<button class="btn red" data-loot-sell="1"' + (lk ? ' disabled' : '') + '>판매 +' + (+g.sell).toLocaleString() + '골드</button></div>';
    h += '<p class="hint sm">가치는 능력치와 옵션을 합친 점수다. 가방은 부대 Lv '+DS.gearRefL()+' 기준이다. 아래는 각자 입었을 때 지금 장비와의 차이다. 같은 강화 비교는 두 장비의 강화 단계만 맞춘 예상치다.</p>';
    var gs = DS.ghParts(s, id), gc = DS.ghChain(s, id);
    if (gs.length || gc) h += '<p class="lher">' + tagsH(gs.map(esc), 'gh') + (gs.length && gc ? '<br>' : '') + esc(gc) + '</p>';
    if (DS.hlHtml && DS.hlOf(s, id)) h += '<p class="lhlp">' + DS.hlHtml(s, id, null) + '</p>';      // 2.5.0 유품: 누구의 것 · 마지막 한마디 · 대를 넘긴 수 · 같은 가문의 덤
    (g.affix || []).forEach(function (a) { h += '<p class="lax"><i>' + (a.pre ? esc(a.name) : '〈' + esc(a.name) + '〉') + '</i> ' + esc(a.desc) + '</p>'; });
    if (!g.pouch) (g.special || []).forEach(function (t) { h += '<p class="lax"><i>고유</i> ' + esc(t) + '</p>'; });
    h += DS.temperHtml(g, null, false, true) + DS.temperHtml(g, null, true, !temper(g));
    var list = DS.charList(s).filter(function (c) { return DS.canEquip(c, id); });
    list.sort(function (a, b) { var ia = s.party.indexOf(a.id), ib = s.party.indexOf(b.id); return (ia < 0 ? 9 : ia) - (ib < 0 ? 9 : ib) || a.id - b.id; });
    h += '<div class="lcmp"><h4 class="lcmph">누가 입을까 <i class="own">입었을 때의 능력치 변화</i></h4>';
    if (list.some(function (ch) { return !DS.gearFits(ch.cls, g); })) h += '<p class="goffn">' + esc(offTxt()) + ': ' + esc(DS.gearOffNote()) + ' 아래 가치와 수치는 깎인 뒤의 값이다.</p>';      // 2.6.0
    list.forEach(function (ch) {
      var cur = DS.gear(ch[g.slot]), gain = DS.gearScore(g, ch) - DS.gearScore(cur, ch), dtx = diffHtml(ch, g), off = !DS.gearFits(ch.cls, g);
      if (dtx === '능력치 변화 없음') { gain = 0; if (cur && cur.id !== g.id && ((g.affix && g.affix.length) || (cur.affix && cur.affix.length))) dtx = '능력치 같음, 옵션만 다름'; }      // r4 forge: 숫자가 그대로인데 ▲ 가 뜨던 것 (audit F7)
      h += '<div class="row">' + (U.gfC ? U.gfC(ch, 2) : U.charSpr(ch, 2)) + '<div class="tx"><b>' + esc(DS.charName(ch)) + (s.party.indexOf(ch.id) < 0 ? ' <i class="own">대기</i>' : '') + '</b>' +
        DS.valueChip(g,ch,true) + '<small>지금 ' + (cur ? esc(cur.name) : '없음') + '</small>' + (off ? '<span class="schips">' + offChip() + '</span>' : '') + (/^</.test(dtx) ? dtx : '<small>' + dtx + '</small>') + '</div><button class="btn small' + (gain > 0.5 ? ' gold' : '') + '" data-loot-wear="' + ch.id + '">장착</button></div>';
    });
    var er = DS.forgeOpen && DS.enhRate ? DS.enhRate(g) : 0;      // r4 forge: 무기·방어구는 여기서 바로 강화 (확률·부서짐을 단추 곁에)
    var ec = er && DS.enhCost ? DS.enhCost(g) : 0;      // r37: 강화 값 (골드)
    h += '</div>' + (g.lore ? '<p class="llore">' + esc(g.lore) + '</p>' : '') + (er ? '<button class="btn wide' + (s.gold < ec ? ' poor' : '') + '" data-loot-enh="1">강화 ' + er + '% <small class="bsub"><i>+' + g.enh + ' → +' + (g.enh + 1) + '</i><i>' + (s.gold < ec ? '골드 부족 ' : '') + ec.toLocaleString() + '골드</i></small></button>' : '') +
      '<button class="btn wide" data-close>닫기</button></div>';
    return h;
  }
  var first = body(); if (!first) return;
  var o = U.overlay(first, 'modal center gear-detail');
  function again() { var b = body(); if (!b) { o.close(); return; } o.querySelector('.sheet').innerHTML = b; if (U.hydrate) U.hydrate(o); }
  if (U.hydrate) U.hydrate(o);
  o.addEventListener('click', function (e) {
    var g = DS.gear(id), b;
    if ((b = e.target.closest('[data-loot-wear]'))) {
      var ch = s.chars[+b.dataset.lootWear];
      if (ch && DS.equip(s, ch, id)) { U.A('ok'); if (DS.refreshUnits) DS.refreshUnits(); U.persist(); U.toast(DS.charName(ch) + ': ' + g.name + ' 장착'); o.close(); }
      return;
    }
    if (e.target.closest('[data-loot-enh]')) {      // r4 forge: 강화 창은 ui.js 의 것. 성공하면 이 창이 강화한 무기를 따라간다
      U.A('tap'); DS.forgeOpen({ id: id }, { done: function (res, ref) { if (ref && ref.id && s.gear[ref.id] > 0) id = ref.id; else if (res.to && s.gear[res.to.id] > 0 && !(s.gear[id] > 0)) id = res.to.id; }, close: again });
      return;
    }
    if (e.target.closest('[data-asura-watch]')) { DS.asura.preview(g.core===DS.asura.trueId); return; }
    if (e.target.closest('[data-loot-lock]')) { if (s.lock[id]) delete s.lock[id]; else { s.lock[id] = 1; delete BSEL[id]; } U.A('tap'); U.persist(); again(); return; }
    if (e.target.closest('[data-loot-sell]')) {
      if (s.lock[id]) return;
      var doSell = function () { if (!bselCan(s, id)) return; delete BSEL[id]; s.gear[id]--; if (!s.gear[id]) delete s.gear[id]; DS.ghTidy(s); s.gold += g.sell; U.A('coin'); U.persist(); again(); };
      var hlw = DS.hlOf && DS.hlOf(s, id);      // 2.5.0: 유품은 잠금을 풀었어도 한 번 더 묻는다
      if (g.grade >= 4 || g.enh >= 1 || hlw) ask('판매할까?', gname(g) + (hlw ? '<br>' + esc(DS.HL_TXT.of.replace('{n}', hlw.n)) + '이다.' : '') + '<br>판매한 물건은 되돌릴 수 없다.', '판매 +' + (+g.sell).toLocaleString() + '골드', doSell); else doSell();
    }
  });
  o.onclose = function () { if (redraw) redraw(); };
}

function ask(title, html, yes, fn) {
  var U = DS.ui, q = U.overlay('<div class="result ldet"><h2>' + title + '</h2><p>' + html + '</p><button class="btn red wide" data-loot-yes="1">' + yes + '</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  q.addEventListener('click', function (e) { if (e.target.closest('[data-loot-yes]') && !q.dataset.done) { q.dataset.done = '1'; q.close(); fn(); } });
}
function sellSel(redraw, grade) {      // 고른 것을 판다: 확인 창 하나, 확인 단추만 「판다 +n골드」. grade = 한 번에 정리 (그 등급의 안 쓰는 것)
  var U = DS.ui, s = DS.G.save, info = function () { return grade ? saleInfo(s, pickIds(s, grade)) : bselInfo(s); }, si = info(), left = grade ? cnt(s, Object.keys(s.gear).filter(function (id) { var g = DS.gear(id); return g && g.grade === grade; })) - si.n : 0;
  if (!si.n) return;

  var counts = si.ids.map(function (id) { return s.gear[id]; });
  var legendary = cnt(s, si.ids.filter(function (id) { return DS.gear(id).grade === 5; }));
  var enhanced = cnt(s, si.ids.filter(function (id) { return DS.gear(id).enh >= 1; }));
  var heirs = cnt(s, si.ids.filter(function (id) { return DS.hlOf && DS.hlOf(s, id); }));
  var warnings = [legendary && '전설 ' + legendary + '점', enhanced && '강화한 장비 ' + enhanced + '점', heirs && '유품 ' + heirs + '점'].filter(Boolean);
  var up = si.ids.filter(function (id) { return !!better(s, DS.gear(id)); });
  var q = U.overlay('<div class="result ldet"><h2>' + si.n + '점을 팔까?</h2><ul class="mlist">' + si.ids.map(function (id) { return '<li>' + DS.gearTitle(DS.gear(id)) + (s.gear[id] > 1 ? ' ×' + s.gear[id] : '') + '</li>'; }).join('') + '</ul>' +
    (warnings.length ? '<p class="mwarn">' + warnings.join(' · ') + ' 포함</p>' : '') + (up.length ? '<p class="mwarn">지금 입은 것보다 좋은 장비 ' + cnt(s, up) + '점이 들어 있다.</p>' : '') + (left > 0 ? '<p>' + DS.GEAR_GRADE[grade].name + ' ' + left + '점은 남긴다. 잠갔거나, 강화했거나, 옵션이 아주 좋거나, 지금 것보다 좋은 것이다.</p>' : '') + (grade === 4 ? '<p>팔지 않고 ' + DS.UNIQ_DRAW + '점을 모으면 전설을 뽑을 수 있다.</p>' : '') + '<p class="dim">판매한 물건은 되돌릴 수 없다.</p>' +
    '<button class="btn red wide" data-loot-yes="1">판매 +' + (+si.gold).toLocaleString() + '골드</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  q.addEventListener('click', function (e) {
    if (!e.target.closest('[data-loot-yes]') || q.dataset.done) return; q.dataset.done = '1';
    var L = info();
    if (L.gold !== si.gold || L.ids.length !== si.ids.length || L.ids.some(function (id, i) { return id !== si.ids[i] || s.gear[id] !== counts[i]; })) {
      q.close(); redraw(); U.toast('장비가 바뀌었어요. 다시 확인해 주세요.'); return;
    }
    L.ids.forEach(function (id) { delete s.gear[id]; });
    BSEL = {}; pickG = 0; pickDone = {}; DS.ghTidy(s); s.gold += L.gold; U.A('coin'); U.persist(); q.close(); U.toast(L.n + '점을 팔아 ' + (+L.gold).toLocaleString() + '골드를 받았다.'); redraw();
  });
}
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function rows(s) {
  var list = [];
  Object.keys(s.gear || {}).forEach(function (id) {
    var g = DS.gear(id), n = s.gear[id];
    if (!g || g.bound || !g.uniq || g.grade !== 5 || !(n > 0 && n === Math.floor(n) && isFinite(n))) return;
    list.push({ id:id, g:g, n:n, lock:!!(s.lock && s.lock[id]), heir:!!(DS.hlOf && DS.hlOf(s,id)) });
  });
  return list.sort(function (a,b) {
    return a.heir - b.heir || (a.g.enh || 0) - (b.g.enh || 0) || a.lock - b.lock || b.n - a.n;
  });
}
function count(a,id) { return a.filter(function (x) { return x === id; }).length; }
function kind(slot) { return slot === 'w' ? '무기' : slot === 'a' ? '방어구' : '장비'; }

DS.recastPlan = function (s, ids, allow) {
  if (!s || !Array.isArray(ids) || ids.length !== 3) return null;
  var list = rows(s), keys = [], slots = [], strong = false;
  for (var i = 0; i < 3; i++) {
    var id = ids[i], r = list.filter(function (x) { return x.id === id; })[0];
    if (!r || r.heir || r.n < count(ids,id) || (r.lock && !(Array.isArray(allow) && allow.indexOf(id) >= 0))) return null;
    keys.push(r.g.core); slots.push(r.g.slot);
    if (r.g.enh) strong = true;
  }
  var slot = slots[0] === slots[1] && slots[0] === slots[2] ? slots[0] : '';
  var pool = [], free = [], rare = false;
  DS.legDex(s).forEach(function (x) {
    if (keys.indexOf(x.id) >= 0) { if (x.kind !== 'zone') rare = true; return; }
    if (x.kind !== 'zone' || (slot && DS.gear(x.id).slot !== slot)) return;
    pool.push(x.id);
    if (x.found !== 2) free.push(x.id);
  });
  return pool.length ? { keys:keys, slot:slot, strong:strong, rare:rare, pool:free.length ? free : pool, fresh:!!free.length } : null;
};

DS.recast = function (s, ids, allow, rnd, write) {
  var plan = DS.recastPlan(s,ids,allow);
  if (!plan) return null;
  var out = plan.pool[Math.floor((rnd || Math.random)() * plan.pool.length)];
  if (!out) return null;
  var old = {}, fields = ['gear','lock','gh','offered'];
  fields.forEach(function (k) { old[k] = s[k]; });
  var ok = false;
  try {
    s.gear = Object.assign({},s.gear); s.lock = Object.assign({},s.lock); s.gh = Object.assign({},s.gh);
    s.offered = Array.isArray(old.offered) ? old.offered.slice() : [];
    ids.forEach(function (id,i) {
      if (!--s.gear[id]) delete s.gear[id];
      if (s.offered.indexOf(plan.keys[i]) < 0) s.offered.push(plan.keys[i]);
    });
    DS.ghTidy(s);
    if (!DS.lootPut(s,out,{ at:'전설 제물' }) || !(s.gear[out] > 0)) return null;
    ok = !write || write() === true;
    return ok ? out : null;
  } finally {
    if (!ok) fields.forEach(function (k) { if (old[k] === undefined) delete s[k]; else s[k] = old[k]; });
  }
};
DS.recastEntry = function (s) {
  var n = 0;
  rows(s).forEach(function (r) { if (!r.heir) n += r.n; });
  return '<button class="rc-entry" data-recast><span aria-hidden="true"><i></i><i></i><i></i></span><span><b>전설 제물</b><small>전설 3점으로 다른 전설 1점 뽑기</small></span><strong>' + (n >= 3 ? '고르기' : n + ' / 3') + ' ›</strong></button>';
};
DS.openRecast = function (s,redraw) {
  var U = DS.ui, esc = U.esc, chosen = [], allow = [], done = false, top = 0;
  if (DS.townBusy()) return U.toast(DS.townWorkWhy());
  var o = U.overlay('<section class="rc"></section>', 'center rc-ov'), panel = o.querySelector('.rc');
  function icon(id,sz) { return DS.iconHtml('gear',id,{size:sz}); }
  function header(t) { return '<header><h2>' + t + '</h2><button data-close>닫기</button></header>'; }
  function render() {
    var plan = DS.recastPlan(s,chosen,allow), n = chosen.length, list = rows(s);
    var h = header('전설 제물') + '<div class="rc-tray">' + [0,1,2].map(function (i) {
      var id = chosen[i];
      return id ? '<button data-remove="' + i + '" aria-label="' + esc(DS.gear(id).short) + ' 빼기">' + icon(id,35) + '<i>×</i></button>' : '<span>' + (i + 1) + '</span>';
    }).join('') + '<b>›</b><strong aria-live="polite">' + (plan ? '전설 ' + kind(plan.slot) : n + ' / 3') + '</strong></div>';
    h += '<div class="rc-list"><p>무기 3점은 무기로, 방어구 3점은 방어구로 바꿔요. 섞으면 둘 중 하나가 나와요.</p>';
    if (!list.length) h += '<p>가방에 남는 전설이 없어요. 착용한 장비는 여기에 보이지 않아요.</p>';
    list.forEach(function (r,i) {
      var k = count(chosen,r.id), locked = r.lock && allow.indexOf(r.id) < 0, g = r.g;
      h += '<button class="rc-item' + (k ? ' picked' : '') + '" data-pick="' + i + '"' + (r.heir || n === 3 || k >= r.n ? ' disabled' : '') + '>' + icon(r.id,34) +
        '<span><b>' + esc(g.short) + '</b><small>' + esc(g.kind) + ' · ' + r.n + '점' + (r.lock && !locked && !r.heir ? ' · 이번만 허용' : '') + '</small></span><strong>' +
        (r.heir ? '유품 보호' : locked ? '잠금 풀기' : k ? k + '점 선택' + (k < r.n && n < 3 ? ' +' : '') : '담기') + '</strong></button>';
    });
    h += '<p>잠금은 여기서만 풀려요. 입은 장비와 유품은 쓸 수 없어요.</p></div><footer><button class="btn wide gold" data-review' + (plan ? '' : ' disabled') + '>' +
      (plan ? '제물 3점 확인' : (3-n) + '점 더 고르세요') + '</button></footer>';
    panel.innerHTML = h; U.hydrate(panel);
    panel.querySelector('.rc-list').scrollTop = top;
    panel.onclick = function (e) {
      if (!o.isConnected || done) return;
      var b = e.target.closest('button'); if (!b || b.disabled || b.hasAttribute('data-close')) return;
      top = panel.querySelector('.rc-list').scrollTop;
      if (b.hasAttribute('data-review')) { if (plan) review(plan); return; }
      if (b.hasAttribute('data-remove')) chosen.splice(+b.dataset.remove,1);
      else if (b.hasAttribute('data-pick')) {
        var r = list[+b.dataset.pick];
        if (r.lock && allow.indexOf(r.id) < 0) allow.push(r.id);
        else chosen.push(r.id);
      }
      render();
    };
  }
  function review(plan) {
    var start = performance.now();
    panel.innerHTML = header('제물을 바칠까요?') + '<div class="rc-list">' + chosen.map(function (id) {
      return '<div class="rc-item">' + icon(id,32) + '<b>' + esc(DS.gear(id).short) + '</b></div>';
    }).join('') + '<p class="rc-loss">세 점은 사라져요.' + (plan.strong ? ' 강화 단계도 사라져요.' : '') + (plan.rare ? ' 보스나 이야기에서 얻는 전설이 들어 있어요.' : '') + '</p>' +
    '<p>제물과 다른 들판 전설 ' + kind(plan.slot) + ' 1점이 나와요. ' + (plan.fresh ? '지금 없는 ' : '모두 갖고 있어요. 후보 ') + plan.pool.length + '종 중 하나를 뽑아요. 강화는 +0부터예요.</p></div>' +
    '<footer><button class="btn" data-edit>다시 고르기</button><button class="btn gold" data-offer>바치고 뽑기</button></footer>';
    U.hydrate(panel);
    panel.onclick = function (e) {
      if (!o.isConnected || done) return;
      if (e.target.closest('[data-edit]')) return render();
      if (!e.target.closest('[data-offer]') || performance.now() - start < 300) return;
      var G = DS.G, live = DS.recastPlan(s,chosen,allow);
      if (s !== G.save || G.saveStale || DS.townBusy() || !live || live.pool.join() !== plan.pool.join()) {
        o.close(); U.toast('가방과 전투 상태를 다시 확인해 주세요.'); return;
      }
      done = true;
      var out = DS.recast(s,chosen,allow,null,U.persist);
      if (!out) { done = false; U.toast('저장하지 못해 제물을 돌려놓았어요.'); return; }
      var g = DS.gear(out), best = DS.lootBetter(s,g);
      panel.onclick = null;
      panel.innerHTML = header('새 전설') + '<div class="rc-list rc-prize"><div>' + icon(out,66) + '</div><article>' + DS.gearHtml(g,true) + '</article><p>' +
        (best ? esc(DS.charName(best.ch,s)) + '에게 더 좋은 장비예요. ' : '') + '가방에 잠가 두었어요.</p></div><footer><button class="btn wide gold" data-close>가방으로</button></footer>';
      U.hydrate(panel);
      if (redraw) redraw();
    };
  }
  render();
};



DS.UNIQ_DRAW = 30;
DS.uniqPlan = function (s) {
  var use = [], n = 0, all = 0;
  DS.lootSpare(s,4).forEach(function (id) {
    var have = s.gear[id], k = Math.min(have,DS.UNIQ_DRAW - n);
    all += have;
    if (k > 0) { use.push({ id:id, n:k }); n += k; }
  });
  return { all:all, use:use, ok:n === DS.UNIQ_DRAW, pool:DS.bladesLegPool(s) };
};
DS.uniqDraw = function (s,rnd,write) {
  var p = DS.uniqPlan(s), out = p.ok && p.pool[Math.floor((rnd || Math.random)() * p.pool.length)];
  if (!out) return null;
  var old = {}, fields = ['gear','lock','gh'], ok = false;
  fields.forEach(function (k) { old[k] = s[k]; });
  try {
    fields.forEach(function (k) { s[k] = Object.assign({},s[k]); });
    p.use.forEach(function (x) { s.gear[x.id] -= x.n; if (!(s.gear[x.id] > 0)) delete s.gear[x.id]; });
    DS.ghTidy(s);
    if (!DS.lootPut(s,out,{ at:'유니크 제물' }) || !(s.gear[out] > 0)) return null;
    ok = !write || write() === true;
    return ok ? out : null;
  } finally {
    if (!ok) fields.forEach(function (k) { if (old[k] === undefined) delete s[k]; else s[k] = old[k]; });
  }
};
DS.uniqEntry = function (s) {
  var p = DS.uniqPlan(s), N = DS.UNIQ_DRAW;
  return '<button class="rc-entry uq' + (p.ok ? ' ready' : '') + '" data-uniq><span aria-hidden="true"><i></i><i></i><i></i></span><span><b>유니크 제물</b><small>유니크 ' + N + '점으로 전설 1점 뽑기</small></span><strong>' + (p.ok ? '뽑기' : p.all + ' / ' + N) + ' ›</strong></button>';
};
DS.openUniqDraw = function (s,redraw) {
  var U = DS.ui, esc = U.esc, N = DS.UNIQ_DRAW, done = false, start = performance.now();
  if (DS.townBusy()) return U.toast(DS.townWorkWhy());
  var o = U.overlay('<section class="rc"></section>', 'center rc-ov'), panel = o.querySelector('.rc'), p = DS.uniqPlan(s);
  function icon(id,sz) { return DS.iconHtml('gear',id,{size:sz}); }
  function header(t) { return '<header><h2>' + t + '</h2><button data-close>닫기</button></header>'; }
  panel.innerHTML = header('유니크 제물') + '<div class="rc-list"><div class="uq-bar"><i style="width:' + Math.min(100,p.all / N * 100) + '%"></i><b>' + Math.min(p.all,N) + ' / ' + N + '</b></div>' +
    '<p>안 쓰는 유니크 ' + N + '점을 바치면 전설 1점이 나와요. ' + (DS.bladesLegPool(s).some(function (id) { return DS.legFound(s,id) !== 2; }) ? '아직 없는 들판 전설부터 나와요.' : '들판 전설을 모두 갖고 있어서 그 가운데 하나가 나와요.') + '</p>' +
    '<p>잠근 것, 유품, 강화한 것, 지금 입은 것보다 좋은 것은 세지 않고 쓰지도 않아요.</p>' +
    (p.ok ? '<p class="rc-loss">아래 ' + N + '점이 사라져요.</p>' : '') +
    p.use.map(function (x) { return '<div class="rc-item">' + icon(x.id,32) + '<span><b>' + esc(DS.gear(x.id).short) + '</b></span><strong>' + x.n + '점</strong></div>'; }).join('') +
    '</div><footer><button class="btn wide gold" data-offer' + (p.ok ? '' : ' disabled') + '>' + (p.ok ? N + '점 바치고 뽑기' : (N - p.all) + '점 더 모으면 뽑을 수 있어요') + '</button></footer>';
  U.hydrate(panel);
  function prize(out) {
    if (!o.isConnected || !panel.querySelector('.uq-melt')) return;
    var best = DS.lootBetter(s,DS.gear(out));
    U.A('rare');
    panel.onclick = null;
    panel.innerHTML = header('새 전설') + '<div class="rc-list rc-prize uq-prize"><div>' + icon(out,66) + '</div><article>' + DS.gearHtml(DS.gear(out),true) + '</article><p>' +
      (best ? esc(DS.charName(best.ch,s)) + '에게 더 좋은 장비예요. ' : '') + '가방에 잠가 두었어요.</p></div><footer><button class="btn wide gold" data-close>가방으로</button></footer>';
    U.hydrate(panel);
  }
  panel.onclick = function (e) {
    if (!o.isConnected || done || !e.target.closest('[data-offer]') || !p.ok || performance.now() - start < 300) return;
    var G = DS.G, live = DS.uniqPlan(s);
    if (s !== G.save || G.saveStale || DS.townBusy() || JSON.stringify(live) !== JSON.stringify(p)) { o.close(); U.toast('가방과 전투 상태를 다시 확인해 주세요.'); return; }
    done = true;
    var out = DS.uniqDraw(s,null,U.persist);
    if (!out) { done = false; U.toast('저장하지 못해 제물을 돌려놓았어요.'); return; }
    if (redraw) redraw();

    var ids = [], k = 0; p.use.forEach(function (x) { for (var i = 0; i < x.n; i++) ids.push(x.id); });
    panel.innerHTML = '<div class="uq-melt" role="status" aria-label="제물을 바치는 중">' + ids.map(function (id) { var a = k * 2.4, r = 70 + k * 2.6; return '<span style="--x:' + Math.round(Math.cos(a) * r) + 'px;--y:' + Math.round(Math.sin(a) * r) + 'px;--d:' + (k++ * 34) + 'ms">' + icon(id,30) + '</span>'; }).join('') + '<i></i></div>';
    U.hydrate(panel); U.A('ok');
    var t = setTimeout(function () { prize(out); }, U.calm && U.calm() ? 60 : 2300);
    panel.onclick = function () { clearTimeout(t); prize(out); };
  };
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

DS.SEX = { m: { name: '남', sym: '♂' }, f: { name: '여', sym: '♀' } };



DS.SURNAME_SRC = [      // [묶음, 성들] — 「가문의 성」 창이 묶음별로 보여 준다
  ['판타지 드라마', ['스타크', '바라테온', '타이렐', '마르텔', '그레이조이']],
  ['슈퍼히어로', ['웨인', '켄트', '파커', '스트레인지', '배너']],
  ['만화, 애니', ['우치하', '조르딕', '휴우가', '우즈마키', '아커만', '야가미', '노하라', '죠스타']],
  ['게임', ['벨몬트', '레드필드', '크로프트', '윈드러너', '마리오', '레이너']],
  ['고전 문학', ['몬터규', '캐퓰렛', '카라마조프', '다아시', '바스커빌', '홈즈']],
  ['판타지, SF 소설', ['말포이', '위즐리', '배긴스', '하코넨']],
  ['영화, TV', ['솔로', '케노비', '코를레오네', '심슨', '맥플라이']]
];

DS.GRAND_HOUSES = [['펜드래곤', '바위에서 검을 뽑은 왕의 핏줄'], ['타르가르옌', '불과 피, 용을 타던 집'], ['아트레이데스', '모래 위의 매, 약속을 지키는 집'], ['벨몬트', '밤을 사냥해 온 집'],
  ['스타크', '겨울이 와도 무릎 꿇지 않는 집'], ['우치하', '눈에 불꽃을 품은 집'], ['브리타니아', '황제의 깃발을 든 집'], ['죠스타', '목덜미에 별을 지닌 집']];


DS.allyName = function (s) {
  try { s = s || (DS.G && DS.G.save); var a = s && typeof s.ally === 'string' ? s.ally.trim() : ''; if (a && a.length <= 8) return a; } catch (x) {}
  return (DS.GRAND_HOUSES && DS.GRAND_HOUSES[0] && DS.GRAND_HOUSES[0][0]) || '펜드래곤';
};
DS.allyFull = function (s) { return DS.allyName(s) + ' 연맹'; };
DS.allyOK = function (n) { n = String(n == null ? '' : n); return !!n && n.indexOf(' ') < 0 && Array.from(n).length <= 8 && (DS.nameOK ? DS.nameOK(n) : true); };      // 5.2.0: 가문(연맹) 이름: 한글이나 영어 1~8자, 붙여서
DS.allySet = function (s, n) { n = String(n == null ? '' : n).trim(); if (!s || !DS.allyOK(n)) return false; s.ally = Array.from(n).slice(0, 8).join(''); return true; };
DS.SURNAMES = DS.SURNAME_SRC.reduce(function (a, g) { return a.concat(g[1]); }, []);

DS.LIN_HOUSE = { inf: '로저스', cav: '라니스터', fly: '스카이워커', mar: '앗쎄이', pike: '프레이', arc: '퀸', cle: '센주', mon: '카마도', mag: '그레인저', sha: '아담스', bm: '타르가르옌', tm: '아트레이데스', mm: '죠스타' };

DS.LIN_HOUSE_OLD = { inf: '한', cav: '백', fly: '하', mar: '해', pike: '도', arc: '류', cle: '서', mon: '진', mag: '윤', sha: '모', bm: '강', tm: '여', mm: '설' };

var bannerLabel = Object.create(null);
Object.keys(DS.LIN_HOUSE).forEach(function (k) {
  var c = DS.CLASSES[k];
  if (c) bannerLabel[DS.LIN_HOUSE[k]] = c.name;
});
DS.classForHouse = function (sn) { return typeof sn === 'string' && bannerLabel[sn] || ''; };
DS.snName = function (sn, n) { if (DS.classForHouse(sn)) return n || DS.classForHouse(sn); sn = sn == null ? '' : String(sn); n = n == null ? '' : String(n); if (n && DS.knOK && DS.knOK(n)) return n; return sn && n ? n + ' ' + sn : (n || sn); };      // 2.25.0: 한국식 온이름(성 + 이름)은 그대로 — 가문 이름은 붙이지 않는다 (깃발의 이름)
DS.houseOf = function (sn) { return DS.classForHouse(sn) || (sn ? sn + ' 가문' : ''); };      // 「스타크 가문」 (「○○가」는 토씨와 헷갈려 쓰지 않는다)
DS.castHouse = function (key) { return DS.houseOf((DS.LIN_HOUSE && DS.LIN_HOUSE[key]) || ''); };
DS.LIN_LOSS = {};      // 4.0: 후계 레벨 손실·먼 친척·되찾기 2배는 없어졌다 (깃발의 레벨은 깎이지 않는다). 옛 화면이 읽어도 0 이 되게 빈 표로 남긴다
DS.LIN_BOND = 3;        // 함께 이긴 시나리오 몇 판마다 아이가 태어나나
DS.LIN_KIDS = 3;        // 한 집(지휘관)의 살아 있는 혈육 아이 최대
DS.LIN_MOOD = {
  grief: { name: '비탄', v: 0.9, n: 2, desc: '가족을 잃은 슬픔. 공격, 마공 −10%' },
  will:  { name: '유지(遺志)', v: 1.1, n: 2, desc: '떠난 이의 뜻을 잇는다. 공격, 마공 +10%' }
};

DS.RET_KIND = { inf: 'm_sword', cav: 'm_lancer', fly: 'm_lancer', mar: 'm_pike', pike: 'm_pike', arc: 'm_archer', cle: 'm_sister', mon: 'm_templar', mag: 'm_sister', sha: 'm_templar', bm: 'm_sword', tm: 'm_pike', mm: 'm_templar' };
DS.RET_L = function (s, L, g) { return Math.max(DS.recruitL ? DS.recruitL(s, g) : 1, Math.min(70, Math.round((+L || 1) * 0.6))); };      // r42: 돌아온 이의 개인 레벨 — 옛 레벨의 6할 (부대에 새로 오는 이보다 낮지 않게)
DS.RET_VET = function (tier) { return tier <= 3 ? 25 : tier <= 6 ? 70 : tier <= 8 ? 150 : 280; };      // 깃발 들던 이가 돌아올 때의 공훈 (숙련·고참·정예·용사)
DS.RET_RG = function (tier) { return tier <= 3 ? 2 : tier <= 6 ? 3 : tier <= 8 ? 4 : 5; };      // 숨질 때의 단 → 돌아올 등급 (고급·희귀·영웅·전설)


DS.LIN_TXT = {
  heirSb: ['{a}{이가} 막사에서 나와 {b}의 뒤를 이어 맹주가 되었다.'],      // 2.2.0: 어른 핏줄이 없어 막사의 같은 병과가 이었다
  succ: ['{house}의 가주를 {a}{이가} 이었다.'],
  lead: ['{house}의 {a}{이가} 연맹의 맹주가 되었다.'],      // 2.1.0: 다른 가문의 가주가 맹주로 (가문은 그대로)
  fuseH: ['{a}{이가} 합일하여 {house}에 섰다.'],
  recall: ['{a}{이가} 이름을 듣고 열다섯 살로 돌아왔다.'],
  bury: ['{a}{을를} 전민동 뒷산에 묻었다. 이름은 깃대에 남는다.'],
  hand: ['{a}{이가} {b}에게 집안을 넘겨주었다.'],
  house: ['이 대에 「{house}」 문패를 새로 걸었다.'],      // 4.0 ⑬·⑯
  castHeir: ['{house}의 가주를 {a}{이가} 이었다.']      // 4.0 ⑫-2
};

function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function scnN(s) { return Object.keys(s.cleared || {}).length; }
function hsh(a, b, c) { return DS.hash2(a | 0, b | 0, c | 0); }
function pickOf(list, r) { return list[Math.floor(r * list.length) % list.length]; }
function merc(s, id) { for (var i = 0; i < s.mercs.length; i++) if (s.mercs[i].id === id) return s.mercs[i]; return null; }
function L0(s) {
  if (!s.lin || typeof s.lin !== 'object') s.lin = { v: 1, sur: heroSur(s) || surOf(s.name), seq: 1, P: {}, log: [], bd: {} };
  return s.lin;
}
function surOf(name) { var t = String(name || '대장'), h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return DS.SURNAMES[Math.abs(h) % DS.SURNAMES.length]; }
function tierStart(L) { return (DS.tierOfL(L) - 1) * DS.LV_PER_TIER + 1; }

function callBase(s, ch) { return ch.id === s.hero ? (s.name || '맹주') : DS.tierName(ch.cls, DS.tierOfL(ch.L)); }

function heroName(s, gen) { var gb = s.lin && s.lin.gb; if (gb && typeof gb.b === 'string' && gb.b) return gb.b + ' ' + Math.max(1, gen - (+gb.o || 0)) + '세'; return (s.name || '맹주') + (gen > 1 ? ' ' + gen + '세' : ''); }
DS.heroName = heroName;
function houseSn(s, ch) { return heroSur(s) || L0(s).sur; }      // 4.0: 혼인·출산·후계는 대장 한 집뿐이다 · 2.15.1: 아이의 성 = 맹주 가문의 성




DS.houseSur = function (s, ch) {
  if (!ch) return '';
  var hn = ''; try { hn = DS.flagHouseRaw ? DS.flagHouseRaw(s, ch.cls) : ''; } catch (x) { hn = ''; }
  hn = String(hn || '').replace(/ ?(대가문|가문)$/, '').trim();
  return hn || (DS.LIN_HOUSE && own(DS.LIN_HOUSE, ch.cls) ? DS.LIN_HOUSE[ch.cls] : '') || '';
};
function heroSur(s) { var h = s && s.chars && own(s.chars, s.hero) ? s.chars[s.hero] : null; return h && DS.CLASSES && DS.CLASSES[h.cls] ? DS.houseSur(s, h) : ''; }

DS.surOf = function (s, who) {
  if (!s || !s.chars || !who || typeof who !== 'object') return '';
  var h = own(s.chars, s.hero) ? s.chars[s.hero] : null;
  if (h && h.ps === who) return heroSur(s);
  if (who.sb || !who.o || !own(s.chars, who.o) || !s.chars[who.o]) return '';
  if (who.h) return DS.houseSur(s, s.chars[who.o]);      // 가주
  return +who.o === +s.hero ? heroSur(s) : '';      // 가문원
};

function surSet(o, p, want) {
  var str = function (v) { return typeof v === 'string' ? v : ''; }, cur = str(o.sn), org = str(o.osn) || (p ? str(p.osn) : '') || cur;      // org = 가문 밖에서 쓰는 제 성
  var sn = want || org, osn = want && org && org !== want ? org : '', n = 0; if (!sn) return 0;      // 성을 모르는 줄은 그대로 둔다 (DS.linFix 의 mercFix 가 채운다)
  [o, p].forEach(function (x) { if (!x) return; if (x.sn !== sn) { x.sn = sn; n = 1; } if (osn) { if (x.osn !== osn) { x.osn = osn; n = 1; } } else if (x.osn != null) { delete x.osn; n = 1; } });
  return n;
}
DS.surSync = function (s) {
  var n = 0;
  try {
    var Lr = s && s.lin, P = Lr && Lr.P; if (!s || !s.chars || !Lr || typeof Lr !== 'object' || !P || typeof P !== 'object') return 0;
    var h = own(s.chars, s.hero) ? s.chars[s.hero] : null, hs = heroSur(s);
    if (hs && Lr.sur !== hs) { if (typeof Lr.sur === 'string' && Lr.sur && !Lr.osur) Lr.osur = Lr.sur; Lr.sur = hs; n++; }      // 맹주의 핏줄 성 = 맹주가 선 가문의 성
    var hp = h && h.pid && P[h.pid]; if (hs && hp && typeof hp === 'object' && hp.c === h.id && hp.st === 'live') n += surSet(hp, null, hs);
    (Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) {
      if (!m || typeof m !== 'object') return;
      var p = m.pid && P[m.pid] && typeof P[m.pid] === 'object' && P[m.pid].m === m.id && P[m.pid].st === 'live' ? P[m.pid] : null;
      n += surSet(m, p, DS.surOf(s, m));
    });
    if (hs) for (var k in P) { var q = P[k]; if (q && typeof q === 'object' && q.st === 'young' && q.hb && !q.hx) n += surSet(q, null, hs); }      // 맹주 집의 아이 (옛 맹주 가문의 아이 P.hx 는 태어날 때의 성 그대로)
  } catch (x) {}
  return n;
};

function mkP(s, o) {
  var Lr = L0(s), id = Lr.seq++;
  var p = { id: id, k: o.k, sn: o.sn || '', n: o.n || '', sx: o.sx === 'f' ? 'f' : 'm', gen: o.gen || 1, pa: (o.pa || []).slice(), sp: 0, st: 'live', c: o.c || 0, m: o.m || 0, born: scnN(s) };
  ['ttl', 'cls', 'type', 'g', 'L', 'gv', 'fu', 'ad', 'kin', 'hb'].forEach(function (k) { if (o[k] != null) p[k] = o[k]; });
  Lr.P[id] = p;
  return p;
}
DS.linMkP = mkP;

function charP(s, ch) {
  if (!ch) return null;
  if (ch.id !== s.hero) { var b = DS.bearer ? DS.bearer(s, ch) : null; return b ? mercP(s, b, true) : null; }
  var P = L0(s).P, p = ch.pid && P[ch.pid];
  if (p && p.c === ch.id && p.st === 'live') return p;
  if (!ch.sx) ch.sx = hsh(ch.id, 211, 7) < 0.5 ? 'm' : 'f';
  p = mkP(s, { k: 'c', sn: ch.id === s.hero ? L0(s).sur : DS.LIN_HOUSE[ch.cls] || '한', n: callBase(s, ch), sx: ch.sx, cls: ch.cls, L: ch.L, c: ch.id });
  ch.pid = p.id;
  return p;
}
function mercFix(m, sv) {
  if (m.sx !== 'm' && m.sx !== 'f') m.sx = hsh(m.id, 17, 3) < 0.5 ? 'm' : 'f';
  if (typeof m.sn !== 'string' || !m.sn) {
    var N = DS.SURNAMES.length, i = Math.floor(hsh(m.id, 41, 9) * N) % N, own = sv && sv.lin && sv.lin.sur;
    if (own && DS.SURNAMES[i] === own) i = (i + 1 + Math.floor(hsh(m.id, 43, 5) * (N - 1))) % N;      // 1.0.1: 새로 온 사람이 맹주 가문의 성을 받지 않는다 (핏줄로 보이던 것)
    m.sn = DS.SURNAMES[i];
  }
}
function mercP(s, m, make) {
  var P = L0(s).P, p = m.pid && P[m.pid];
  if (p && p.m === m.id && p.st === 'live') return p;
  if (!make) return null;
  mercFix(m);
  p = mkP(s, { k: 'm', sn: m.sn, n: m.n, sx: m.sx, type: m.type, g: m.g, m: m.id, gv: 1, ttl: m.ttl });
  m.pid = p.id; if (m.osn) p.osn = m.osn;      // 2.15.1: 본디 성 (가계도의 「옛 성」)
  return p;
}

function refOf(s, r) {
  if (!r) return null;
  if (r.c != null) { var ch = s.chars[r.c]; if (!ch) return null; if (ch.id !== s.hero) { var bm = DS.bearer ? DS.bearer(s, ch) : null; return bm ? { ent: bm, p: mercP(s, bm, true), k: 'm' } : null; } return { ent: ch, p: charP(s, ch), k: 'c' }; }
  if (r.m != null) { var m = merc(s, +r.m); return m ? { ent: m, p: mercP(s, m, true), k: 'm' } : null; }
  if (r.p != null) { var p = L0(s).P[r.p]; if (!p) return null; return { ent: entOf(s, p), p: p, k: p.k }; }
  return null;
}
function entOf(s, p) {
  if (!p || p.st !== 'live') return null;
  if (p.c) { var ch = s.chars[p.c]; return ch && ch.pid === p.id ? ch : null; }
  if (p.m) { var m = merc(s, p.m); return m && m.pid === p.id ? m : null; }
  return null;
}
function sync(s, p) {
  var e = entOf(s, p); if (!e) return p;
  if (p.c) { p.cls = e.cls; p.L = e.L; if (!p.gv) p.n = callBase(s, e); }
  else { p.type = e.type; p.g = e.g; p.n = e.n; p.sn = e.sn || p.sn; p.L = DS.pL(e); }
  return p;
}
DS.linOf = function (s, ent) { if (!ent) return null; return ent.cls ? charP(s, ent) : mercP(s, ent, false); };
DS.linLogE = function (s, t, a, b, x) { return logE(s, t, a, b, x); };
DS.linPerson = function (s, pid) { return L0(s).P[pid] || null; };

DS.linName = function (s, pid) { var p = L0(s).P[pid]; if (!p) return '누군가'; sync(s, p); return p.ttl || (p.gv ? DS.snName(p.sn, p.n) : p.n); };
DS.fullName = function (x, s) {
  if (!x) return '';
  if (x.cls && s) { var p = charP(s, x); return !p ? '' : p.gv ? DS.snName(p.sn, p.n) : p.n; }
  if (x.sn != null && x.n != null) return DS.snName(x.sn, x.n);
  return x.n || '';
};
DS.linCall = function (s, ch) { return callBase(s, ch); };


function logE(s, t, a, b, x) {
  var e = { t: t, s: scnN(s), tm: Math.round(s.time || 0), a: a || 0 };
  if (b) e.b = b; if (x) e.x = x;
  var lg = L0(s).log; lg.push(e); if (lg.length > 300) lg.splice(0, lg.length - 300);
  return e;
}
function jo(w, pair) {      // 받침에 맞는 조사 (pair = '이가' '은는' '을를' '과와' — 앞이 받침 있을 때)
  var c = String(w).charCodeAt(String(w).length - 1), has = c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 > 0;
  return has ? pair[0] : pair[1];
}
function fillT(t, map) {
  return String(t).replace(/\{(a|b|kid|house|at|full|union)\}(\{(이가|은는|을를|과와)\})?/g, function (all, k, j, pair) { var v = map[k] == null ? '' : String(map[k]); return v + (pair ? jo(v, pair) : ''); });
}
function txt(k) { var L = DS.LORE && ((DS.LORE.lineage && DS.LORE.lineage[k]) || (DS.LORE.age && DS.LORE.age[k])); var arr = (L && L.length ? L : DS.LIN_TXT[k] || (DS.AGE_TXT && DS.AGE_TXT[k])) || ['']; return typeof arr === 'string' ? arr : arr[0]; }
DS.linEvText = function (s, e) {
  if (!e) return '';
  var x = e.x || {}, nm = function (id) { return id ? DS.linName(s, id) : ''; }, k = e.t;
  if (k === 'part' && x.why === '사별') k = 'widow';
  if (k === 'part' && x.why === '떠남') k = 'gone';
  if (k === 'death' && x.why === '천수를 누림') k = 'deathNat';      // 나이(age.js): 자연사
  if (k === 'part' && x.why === '합일') k = 'fusepart';
  if (k === 'heir' && x.sb) k = 'heirSb';
  if (k === 'adult' && x.sb) k = 'adultSb';      // 2.2.1: 옛 맹주 가문의 아이는 막사로
  var map = { a: nm(e.a), b: nm(e.b), kid: nm(e.a), house: x.house || nm((x.pa || [])[0]) + '의 집', at: x.at || '전장', full: x.full && x.full !== nm(e.a) ? x.full : '' };
  if (e.t === 'adult' && map.full) { map.a = map.a + ' ' + map.full; map.full = ''; }      // 나이(age.js): 성년 글은 호에 성이름을 붙여 형제를 가른다
  if (e.t === 'birth') map.house = nm((x.pa || [])[0]) + '의 집';
  if (e.t === 'kin' || e.t === 'heir' || e.t === 'adopt') map.b = nm(e.b);
  if (e.t === 'house') map.house = x.name || DS.castHouse(x.to);
  if (e.t === 'lead' || e.t === 'succ') map.house = x.name || x.house || DS.castHouse(x.to) || '가문';
  if (e.t === 'lapse') map.house = x.old || x.house || '가문';      // r35
  if (e.t === 'castHeir') { map.house = DS.castHouse(x.house); var cp = L0(s).P[e.a]; if (cp && x.hd) map.a = x.hd + '대 ' + (cp.n || ''); }      // ⑱ 「센주 가문의 깃발을 2대 황대웅이 이어 들었습니다」 (집 이름은 앞에 한 번만)
  if (e.t === 'fuse' && x.name && x.clss instanceof Array && x.clss.length) {      // 1.0.1: 고른 세 가문과 묶음 이름
    k = 'fuseU'; map.house = x.clss.map(function (c) { return String((DS.flagHouse ? DS.flagHouse(s, c) : '') || '').replace(/ 가문$/, '') || (DS.CLASSES[c] || {}).name || ''; }).join(', ') + ' 가문'; map.union = x.name + ' 대가문';
  }
  return fillT(txt(k), map);
};
DS.linLog = function (s, n) { var lg = L0(s).log; return (n ? lg.slice(-n) : lg.slice()).reverse(); };


function isKidOf(kid, par) { if (!kid || !par) return false; var pa = kid.pa || []; return pa.indexOf(par.id) >= 0 || !!(par.fu && pa.some(function (x) { return par.fu.indexOf(x) >= 0; })); }

function ancOf(s, p) {
  var P = L0(s).P, out = {}, seen = {}, q = [];
  function push(x) { if (x && !seen[x.id]) { seen[x.id] = 1; q.push(x); } }
  push(p); (p && p.fu instanceof Array ? p.fu : []).forEach(function (f) { push(P[f]); });
  while (q.length) {
    var x = q.shift();
    (x.pa || []).forEach(function (id) {
      var y = P[id]; if (!y || out[y.id]) return;
      out[y.id] = 1; push(y);
      (y.fu instanceof Array ? y.fu : []).forEach(function (f) { if (P[f] && !out[f]) { out[f] = 1; push(P[f]); } });
      if (y.into && P[y.into] && !out[y.into]) { out[y.into] = 1; push(P[y.into]); }
    });
  }
  if (p) { delete out[p.id]; (p.fu instanceof Array ? p.fu : []).forEach(function (f) { delete out[f]; }); }
  return out;
}
DS.linAncestors = function (s, pid) { var p = L0(s).P[pid]; return p ? ancOf(s, p) : {}; };
function related(s, a, b) {
  if (a.id === b.id || isKidOf(a, b) || isKidOf(b, a)) return true;
  if (ancOf(s, a)[b.id] || ancOf(s, b)[a.id]) return true;      // 직계 (조부모·손주까지)
  return (a.pa || []).some(function (x) { return (b.pa || []).indexOf(x) >= 0; });      // 형제자매
}
function kidsOf(s, p, alive) { var P = L0(s).P, out = []; for (var k in P) { var q = P[k]; if (isKidOf(q, p) && (!alive || q.st === 'live' || q.st === 'young')) out.push(q); /* 미성년(age.js)도 산 아이로 센다 — entOf 는 null 이라 슬픔·후계에는 들지 않는다 */ } return out.sort(function (a, b) { return a.id - b.id; }); }
DS.linKids = function (s, pid) { var p = L0(s).P[pid]; return p ? kidsOf(s, p, false) : []; };
DS.linParents = function (s, pid) { var p = L0(s).P[pid], P = L0(s).P; return p ? (p.pa || []).map(function (x) { return P[x]; }).filter(Boolean) : []; };
DS.linSpouse = function (s, pid) { var p = L0(s).P[pid]; return p && p.sp ? L0(s).P[p.sp] || null : null; };


DS.linSetSex = function (s, chId, sx) { var ch = s.chars[chId]; if (!ch || ch.id !== s.hero || (sx !== 'm' && sx !== 'f')) return false; var p = charP(s, ch); if (!p || p.sp) return false; ch.sx = p.sx = sx; return true; };
DS.linSetSurname = function (s, sn) { if (s && s.lin) DS.surSync(s); return false; };      // 2.15.1: 성은 손으로 바꾸지 못한다 — 늘 가문의 이름을 따른다 (DS.surSync). 옛 호출이 넘어지지 않게 이름만 남긴다


function bkey(a, b) { return Math.min(a, b) + ':' + Math.max(a, b); }
DS.linCanWed = function (s, a, b, opt) {
  var A = refOf(s, a), B = refOf(s, b);
  if (!A || !B || !A.ent || !B.ent) return { ok: false, why: '찾을 수 없다' };
  if (A.k !== 'c' && B.k !== 'c') return { ok: false, why: '혼인은 맹주만 한다' };
  if (A.p.id === B.p.id) return { ok: false, why: '같은 사람입니다' };
  var sa = A.k === 'c' ? A.ent.sx : (mercFix(A.ent), A.ent.sx), sb = B.k === 'c' ? B.ent.sx : (mercFix(B.ent), B.ent.sx);
  if (sa === sb) return { ok: false, why: '성별이 같으면 혼인하지 못한다' };
  if (A.p.sp || B.p.sp) return { ok: false, why: '이미 배우자가 있다' };
  if ((A.k === 'c' && (A.ent.vac || A.ent.down)) || (B.k === 'c' && (B.ent.vac || B.ent.down))) return { ok: false, why: '쓰러진 맹주입니다' };
  if (related(s, A.p, B.p)) return { ok: false, why: '가까운 혈육입니다' };
  if (A.p.rv || B.p.rv) return { ok: false, why: '한 번 돌아온 이는 새로 혼인하지 않는다' };      // 3.3.0 규칙 16
  if (!(opt && opt.anywhere) && DS.G && DS.G.save === s && (DS.G.scn || (DS.G.sim && DS.G.sim.combat))) return { ok: false, why: '싸우는 동안에는 혼인하지 못한다' };      // 2.1.0: 마을 일은 어디서나 (시나리오·전투 중만 막는다)
  return { ok: true, why: '' };
};
DS.linWed = function (s, a, b, opt) {
  var ok = DS.linCanWed(s, a, b, opt); if (!ok.ok) return null;
  var A = refOf(s, a), B = refOf(s, b);
  if (A.k !== 'c') { var t = A; A = B; B = t; }      // 집의 주인은 지휘관 (지휘관끼리면 a)
  A.p.sp = B.p.id; B.p.sp = A.p.id;
  L0(s).bd[bkey(A.p.id, B.p.id)] = { b: 0, h: A.p.id, w: Math.round((s.cal && s.cal.t) || 0), y: 0 };      // ⑲ w = 혼인한 때(달력), y = 굴린 해
  if (B.k === 'm' && B.ent) { B.ent.lk = 1; if (B.ent.sb) { delete B.ent.sb; B.ent.o = s.hero; B.ent.kn = 1; if (DS.mercTidy) DS.mercTidy(s); } else if (!B.ent.h) B.ent.kn = 1; }      // 4.0: 대장의 배우자는 잠겨 온다 · 2.2.0: 막사의 사람이었으면 맹주 가문의 가문원이 되어 함께 싸운다 (가주는 제 가문에 남는다)
  DS.surSync(s);      // 2.15.1: 맹주 가문의 가문원이 된 배우자는 그 가문의 성을 받는다 (본디 성은 osn)
  return logE(s, 'wed', A.p.id, B.p.id);
};
function part(s, p, why) {
  var P = L0(s).P, q = p && p.sp && P[p.sp]; if (!q) { if (p) p.sp = 0; return null; }
  p.sp = 0; q.sp = 0; p.lsp = q.id; q.lsp = p.id;
  delete L0(s).bd[bkey(p.id, q.id)];
  return logE(s, 'part', q.id, p.id, { why: why || '이별' });      // a = 남은 이, b = 떠난 이 (사별 글이 「b 를 먼저 보낸 a」)
}
DS.linPart = function (s, r, why) { var R = typeof r === 'object' ? refOf(s, r) : { p: L0(s).P[r] }; return R && R.p ? part(s, R.p, why || '이별') : null; };
DS.linBond = function (s, pid) { var p = L0(s).P[pid], e = p && p.sp && L0(s).bd[bkey(p.id, p.sp)]; return e ? { b: e.b, need: DS.LIN_BOND, h: e.h, block: DS.linBirthBlock(s, e.h) } : null; };


function mood(e, k) { if (e) e.gr = { k: k, n: DS.LIN_MOOD[k].n }; }
DS.linMood = function (e) { var g = e && e.gr, M = g && DS.LIN_MOOD[g.k]; return M ? { k: g.k, name: M.name, desc: M.desc, n: g.n, v: M.v } : null; };
function griefFam(s, p, evs) {      // p 가 죽었다: 배우자·부모·자식에게 비탄
  var P = L0(s).P, who = [];
  if (p.sp && P[p.sp]) who.push(P[p.sp]);      // 부르는 쪽이 혼인을 끝내기 전에 부른다
  (p.pa || []).forEach(function (x) { if (P[x]) who.push(P[x]); });
  kidsOf(s, p, true).forEach(function (q) { who.push(q); });
  who.forEach(function (q) { var e = entOf(s, q); if (!e || q.st !== 'live') return; mood(e, 'grief'); evs.push({ t: 'grief', a: q.id, b: p.id, rel: q.id === p.sp ? 'spouse' : isKidOf(q, p) ? 'child' : 'parent' }); });
}


DS.linBirthBlock = function (s, hpid) {
  var hp = L0(s).P[hpid]; if (hp && kidsOf(s, hp, true).filter(function (q) { return !q.ad; }).length >= DS.LIN_KIDS) return '이 집에는 이미 아이가 셋입니다';
  return '';
};




function spG(s, q) { if (!q) return 2; var e = entOf(s, q), sn = q.snap || {}; return Math.max(1, Math.min(5, Math.round(+((e && e.g) || q.g || sn.g || 2)))); }
DS.potOf = function (s, sp, r, hi) { var a = hi ? 0.25 : 1 / 3, b = hi ? 0.55 : 2 / 3, luck = r < a ? -1 : r < b ? 0 : 1; return Math.max(1, Math.min(5, spG(s, sp) + luck)); };
DS.potHi = function (s) { var h = s.chars[s.hero]; return !!h && DS.tierOfL(h.L) >= 7; };
DS.potOf2 = function (m) { var p = m && (m.pot >= 1 && m.pot <= 5 ? m.pot : m.g); return p >= 1 && p <= 5 ? Math.round(p) : 0; };      // r44: 잠재력 = 적힌 ★, 없으면 등급 (모집한 이·아홉·맹주 — 아이는 늘 ★ = 등급으로 태어난다)
DS.potMul = function (m) { var p = DS.potOf2(m), k = m && DS.KIND_GROW && DS.KIND_GROW[m.type] || 1; return (p >= 1 && p <= 5 ? 1 + 0.15 * (p - 3) : 1) * k; };      // r42: 경험치가 쌓이는 속도 (★1 −30% … ★5 +30%) × ⑳ 장수 종족의 더딘 성장
DS.meritAdd = function (m, pts, sv) { if (!m) return 0; var S = sv || (DS.G && DS.G.save), h = S && DS.whoHouse ? DS.whoHouse(S, m) : null; if (h && DS.hAdd) DS.hAdd(S, h, pts); return h ? pts : 0; };      // r42: 공은 그 사람이 선 가문의 공훈으로 (막사 사람은 쌓지 않는다)

DS.potFix = function (s) {
  var P = L0(s).P, n = 0;
  for (var k in P) { var q = P[k]; if (!q.hb || q.pot != null || q.st === 'dead' || q.st === 'coffin') continue; var pa = (q.pa || []).map(function (x) { return P[x]; }).filter(Boolean), sp = pa.filter(function (x) { return !(x.k === 'c' || x.hand || (x.seat && x.seat === s.hero)); })[0] || pa[1]; q.pot = DS.potOf(s, sp, hsh(q.id, 451, 3), false); n++; }      // 배우자 = 대장 자리를 거치지 않은 쪽 부모
  (s.mercs || []).forEach(function (m) { var q = m.pid && P[m.pid]; if (q && q.m === m.id && q.pot != null) m.pot = q.pot; else if (m.pot != null && !(m.pot >= 1 && m.pot <= 5)) delete m.pot; });
  return n;
};
function birth(s, hp, sp, rnd) {
  var r = rnd || Math.random, ch = entOf(s, hp), se = entOf(s, sp); if (!ch || !se || !ch.cls || ch.id !== s.hero || hp.rv || sp.rv) return null;      // 3.3.0: 돌아온 이는 아이를 두지 않는다 · 4.0: 아이를 낳는 사람은 대장뿐
  var pot = DS.potOf(s, sp, r(), DS.potHi(s)), g = pot;      // ⑰-2: 아이의 잠재력(별 1~5) = 배우자 등급 + 운 — 아이 등급 = 잠재력
  var ps = ch.ps && DS.MERCS[ch.ps.type] && !DS.MERCS[ch.ps.type].pop ? ch.ps.type : DS.baseMercTypes(ch.cls)[0], alt = sp.k === 'm' ? (DS.MERCS[se.type].pop ? null : se.type) : DS.baseMercTypes(se.cls)[0];
  var type = alt && r() < 0.5 ? alt : ps;      // 4.0: 종류 = 배우자의 종류 또는 대장의 사람 종류
  if (DS.ageYoung) {      // 나이(age.js): 갓난아기로 가계도에만 태어나, 15살 성년에 맹주 가문의 가문원으로 (DS.ageCheck)
    var y = DS.ageYoung(s, hp, sp, type, g, r), ttl = '';      // 2.25.0: 아이는 「한울 2세」 같은 호 없이 제 이름
    var yp = mkP(s, { k: 'm', sn: houseSn(s, ch), n: y.ya.n, sx: y.ya.sx, gen: hp.gen + 1, pa: [hp.id, sp.id], ttl: ttl, type: type, g: g, m: 0, gv: 1, hb: 1 });
    yp.pot = pot; yp.st = 'young'; yp.ya = y.ya; yp.by = y.by; yp.ls = y.ls;      // 2.25.0: 이름은 바꿀 수 없다 (4.0.6 의 첫 한 번 무료 개명은 없어졌다)
    if (DS.tmBirth) DS.tmBirth(s, yp, hp, sp);      // r41 temper: 부모의 기질을 닮는다 (성년에 DS.tmSync 가 부대원에게 옮긴다)
    DS.kinInherit(s, yp, entOf);
    return { t: 'birth', a: yp.id, young: 1, pa: [hp.id, sp.id], ev: logE(s, 'birth', yp.id, 0, { pa: [hp.id, sp.id], young: 1 }) };
  }
  var m = DS.addMerc(s, type, g, s.hero);
  m.kn = 1; m.sx = r() < 0.5 ? 'm' : 'f'; m.sn = houseSn(s, ch); m.lk = 1; delete m.ttl; if (DS.knKid) m.n = DS.knKid(s, hp, sp, m.sx, r);
  var p = mkP(s, { k: 'm', sn: m.sn, n: m.n, sx: m.sx, gen: hp.gen + 1, pa: [hp.id, sp.id], ttl: m.ttl, type: type, g: g, m: m.id, gv: 1, hb: 1 });
  m.pid = p.id; m.pot = p.pot = pot;
  if (DS.tmBirth) m.tm = DS.tmBirth(s, p, hp, sp).slice();      // r41 temper
  DS.kinInherit(s, p, entOf);
  var e = logE(s, 'birth', p.id, 0, { pa: [hp.id, sp.id] });
  return { t: 'birth', a: p.id, mid: m.id, pa: [hp.id, sp.id], ev: e };
}


DS.LIN_BIRTH = { p0: 0.5, d: 0.92, half: 0.75 };      // 2.2.0: 아이가 빈 가문을 채우는 길이라 더 자주 (혼인 한 번에 35해 동안 평균 1.7 → 3.6명). 옛 { p0: 0.4, d: 0.85, half: 0.5 }
DS.linBirthP = function (yr, kids) { var B = DS.LIN_BIRTH; return B.p0 * Math.pow(B.d, Math.max(0, yr - 1)) * Math.pow(B.half, kids); };
DS.linBirthYear = function (s, rnd) {
  var Lr = L0(s), evs = [], ch = s.chars[s.hero], hp = ch && !ch.vac && !ch.down && ch.pid ? Lr.P[ch.pid] : null; if (!hp || !hp.sp) return evs;
  var sp = Lr.P[hp.sp], b = Lr.bd[bkey(hp.id, hp.sp)]; if (!sp || sp.st !== 'live' || !b || hp.rv || sp.rv) return evs;
  var Y = (DS.AGE && DS.AGE.year) || 600, now = (s.cal && s.cal.t) || 0;
  if (b.w == null || !isFinite(+b.w)) { b.w = Math.round(now); b.y = 0; }
  var yrs = Math.floor((now - b.w) / Y), seed = (s.eg && s.eg.seed) || 1, guard = 0;
  while ((b.y || 0) < yrs && guard++ < 60) {
    b.y = (b.y || 0) + 1;
    var kids = kidsOf(s, hp, false).filter(function (q) { return !q.ad && (q.pa || [])[0] === hp.id; }).length;
    if (hsh(seed + hp.id, b.y, 7411) < DS.linBirthP(b.y, kids)) { var ev = birth(s, hp, sp, rnd || DS.rng((seed + hp.id * 131 + b.y * 7) | 0)); if (ev) { ev.yr = b.y; evs.push(ev); } }
  }
  return evs;
};

DS.linPresent = function (sim) {
  var o = { cmds: [], mercs: [] }; if (!sim) return o;
  sim.units.forEach(function (u) { if (u.side !== 'ally' || u.dead) return; if (u.role === 'cmd' && u.ch) o.cmds.push(u.ch); else if (u.role === 'merc' && u.mid) o.mercs.push(u.mid); });
  return o;
};


DS.LIN_STREAK = 2;
DS.linScnKey = function (sc) { return sc ? (sc.pit ? 'p' + sc.pit : String(sc.id)) : ''; };
DS.linStreak = function (s) { return { k: '', n: 0, exempt: false }; };
DS.linAfterScn = function (s, o, rnd) {
  o = o || {}; var evs = [], Lr = L0(s);
  DS.charList(s).concat(s.mercs).forEach(function (e) { if (e.gr) { e.gr.n--; if (!(e.gr.n > 0)) delete e.gr; } });
  var hch = s.chars[s.hero]; if (hch && hch.ps && hch.ps.gr) delete hch.ps.gr;
  if (!o.win) return evs;
  var here = function (p) { if (p.c) return (o.cmds || []).indexOf(p.c) >= 0; if (!p.m) return false; if ((o.mercs || []).indexOf(p.m) >= 0) return true; var e = merc(s, p.m); return !!(e && e.h && e.o && (o.cmds || []).indexOf(e.o) >= 0); };      // 4.0: 깃발을 든 배우자는 그 깃발 유닛으로 싸운다
  var hpid = hch && hch.pid;
  Object.keys(Lr.bd).forEach(function (key) {
    var b = Lr.bd[key], ids = key.split(':').map(Number), a = Lr.P[ids[0]], c = Lr.P[ids[1]];
    if (!a || !c || a.st !== 'live' || c.st !== 'live' || a.sp !== c.id) { delete Lr.bd[key]; return; }
    if (b.h !== hpid) return;      // 4.0: 집 주인이 대장인 쌍만 정이 쌓인다 (옛 아홉 집의 부부는 기록대로 둔다)
    if (!here(a) || !here(c)) return;
    b.b = Math.min(DS.LIN_BOND, (b.b || 0) + 1);      // ⑲: 정 셈은 기록으로만 — 출생은 해마다 확률로 (DS.linBirthYear)
  });
  return evs;
};



DS.FALLX_TK = 10;
function fallTk(s, p) { var sn = p && p.snap || {}; if (!p || p.tk10 || !(+sn.L > 70 || sn.fz)) return; p.tk10 = DS.FALLX_TK; s.tickets = (s.tickets || 0) + DS.FALLX_TK; }
function snapMerc(m) { var o = { id: m.id, type: m.type, g: m.g, t: m.t, v: m.v || 0, L: DS.pL(m), k: m.k || 0, b: m.b || 0 }; if (m.fz) o.fz = 1; ['q', 'bk', 'sv', 'it', 's', 'nk', 'ttl', 'pk', 'rv', 'lw'].forEach(function (k) { if (m[k] != null) o[k] = m[k]; }); var tt = DS.mercTitle ? DS.mercTitle(m) : ''; if (tt) o.title = tt; return o; }
DS.linMercDied = function (s, m, at, why) {
  var evs = []; if (!m) return evs;
  var fl = s.fallen, fr = fl && fl.length ? fl[fl.length - 1] : null; if (fr && m.id && fr.id === m.id && fr.tm == null) fr.tm = Math.round(s.time || 0);      // 2.6.1: 추모 기록에 쓰러진 때 — 가계 기록이 없는 사람도 「싸우다 잃은 사람」 셈에 든다 (legacy.js lostSince)
  var P = L0(s).P, p = m.pid && P[m.pid] && P[m.pid].m === m.id ? P[m.pid] : null, fb = m.h && m.o && s.chars[m.o] ? m.o : 0;      // ⑭-3: 쓰러질 때 깃발을 들고 있었는가
  if (!p && !fb && !(s.eg && s.eg.pass)) return evs;      // 가계도 밖의 부대원은 영웅관 추모 목록에 남는다.
  if (!p) { mercFix(m); p = mkP(s, { k: 'm', sn: m.sn, n: m.n, sx: m.sx, type: m.type, g: m.g, m: 0, gv: 1, ttl: m.ttl }); if (fr && m.id && fr.id === m.id && !fr.pid) fr.pid = p.id; }      // 8.1.0: 새로 만든 가계 기록과 추모 기록을 잇는다 (한 사람을 두 번 세지 않게)
  p.type = m.type; p.g = m.g; p.n = m.n; p.st = 'dead'; p.m = 0; p.snap = snapMerc(m); if (m.lw) p.lw = String(m.lw).slice(0, 24);      // r32: 마지막 한마디
  fallTk(s, p);
  p.d = { at: at || '', why: why || '전사', s: scnN(s), tm: Math.round(s.time || 0), fr: 1 };
  if (fb) p.d.fb = fb;
  griefFam(s, p, evs);
  if (p.sp) part(s, p, '사별');
  evs.unshift({ t: 'death', a: p.id, k: 'm', fb: fb, ev: logE(s, 'death', p.id, 0, { at: at || '', why: why || '전사', k: 'm' }) });
  return evs;
};

DS.linSettle = function (s, at) {
  var evs = [];
  DS.charList(s).forEach(function (ch) {
    if (!ch.down || ch.vac || ch.id !== s.hero) return;      // 4.0: 미뤄진 죽음은 대장 줄에만 (든 사람·따르는 이는 그 자리에서 확정된다)
    var p = charP(s, ch); sync(s, p);
    var sp = p.sp ? L0(s).P[p.sp] : null;
    p.snap = { cls: ch.cls, L: ch.L, w: ch.w || null, a: ch.a || null };
    if (ch.id === s.hero) p.ttl = DS.charName(ch);      // 3.3.0: 가주였던 이의 호 (「한울 2세」) — 태어날 때 받은 호 대신
    p.st = 'dead'; p.c = 0; p.seat = ch.id;
    fallTk(s, p);
    p.d = { at: at || '', why: '전사', s: scnN(s), tm: Math.round(s.time || 0), fr: 1 };
    var e1 = logE(s, 'death', p.id, 0, { at: at || '', why: '전사', k: 'c', cls: ch.cls });
    ch.vac = { pid: p.id, at: at || '' }; ch.pid = 0; ch.down = true; delete ch.gr;
    evs.push({ t: 'death', a: p.id, k: 'c', ch: ch.id, ev: e1 });
    griefFam(s, p, evs);
    if (sp) part(s, p, '사별');
    evs.push({ t: 'rite', ch: ch.id, a: p.id });      // 후계 의식이 필요하다 (DS.linHeirs → DS.linSucceed)
  });
  DS.linTidy(s);
  return evs;
};
DS.linVacant = function (s) { return DS.charList(s).filter(function (c) { return !!c.vac && c.id === s.hero; }); };      // 4.0: 빈자리(후계 의식)는 대장 자리뿐

DS.linBattleStart = function (s) { var P = L0(s).P; for (var k in P) if (P[k].d && P[k].d.fr) delete P[k].d.fr; DS.linPrune(s); };

DS.linPrune = function (s) {
  var Lr = L0(s), P = Lr.P, keep = {}, cut = {}, n = 0, k, mark = function (id) { if (id) keep[id] = 1; };
  for (k in P) { var q = P[k]; (q.pa || []).forEach(mark); (q.fu instanceof Array ? q.fu : []).forEach(mark); mark(q.sp); mark(q.lsp); }
  for (k in P) if (P[k].memorial) mark(P[k].id);
  DS.charList(s).forEach(function (ch) { mark(ch.pid); if (ch.vac) mark(ch.vac.pid); });
  (s.mercs || []).forEach(function (m) { mark(m.pid); });
  for (k in P) {
    var p = P[k];
    if (p.k !== 'm' || p.st !== 'dead' || (p.d && p.d.fr) || keep[p.id] || (p.pa && p.pa.length) || p.sp || p.lsp || p.ad || p.kin || p.fu || p.c || p.m || p.seat || (p.snap && p.snap.cls) || p.rv || p.d0 || p.hand || p.cast || p.hb || p.gv && p.cls) continue;
    cut[p.id] = 1; delete P[k]; n++;
  }
  if (n) Lr.log = Lr.log.filter(function (e) { return !(cut[e.a] || cut[e.b]); });
  return n;
};
function evKindBad(k) { return k in Object.prototype; }      // 깨진 저장의 사건 종류 「constructor」·「toString」 따위 — 글 표(DS.LIN_TXT[k])가 물려받은 함수를 집어 「undefined」 글로 새던 것. 그 밖의 모르는 종류는 지우지 않는다(새 판의 사건일 수 있다 — 글은 빈 줄)








DS.houseName = function (s) { var h = s && s.chars && s.chars[s.hero]; if (h && DS.flagHouse) { var n = DS.flagHouse(s, h.cls); if (n) return n; } var Lr = L0(s); return DS.houseOf(Lr.sur || '') || '맹주 가문'; };      // 2.1.0: 맹주가 선 가문 줄의 이름 (다른 가문과 같은 규칙 — 문패가 옮겨 가지 않는다)
DS.houseDefault = function (s, p, bf) { return (p && (p.osn || p.sn) ? DS.houseOf(p.osn || p.sn) : bf ? DS.castHouse(bf.cls) : '새 가문'); };      // 「스타크 가문」 — 가장 긴 가문명(6자)도 문패 규칙(띄어쓰기 빼고 8자)에 든다

DS.NAME_BAN = ['운영', '관리자', 'GM', 'gm', 'admin', '개발자', '시발', '씨발', '병신', '좆', '존나', '새끼', 'fuck', 'shit'];
DS.nameOK = function (t) { t = String(t || '').trim(); var bare = t.replace(/ /g, ''); if (bare.length < 1 || bare.length > 8 || !/^[가-힣A-Za-z ]+$/.test(t)) return false; var low = bare.toLowerCase(); return !DS.NAME_BAN.some(function (w) { return low.indexOf(w.toLowerCase()) >= 0; }); };      // 5.2.0: 띄어 써서 금칙어를 피하지 못한다
DS.linHouseOK = function (t) { return DS.nameOK(t); };

DS.LIN_WHY = { kid: '핏줄. 선대와의 레벨 차이 일부를 잇는다', adopt: '양자. 선대와의 레벨 차이 일부를 잇는다', sb: '막사의 같은 병과. 제 레벨 그대로 잇는다', pull: '이을 사람이 없다. 영웅관이 한 사람을 보낸다.', move: '다른 가문의 가주. 맹주만 바뀌고 가문은 그대로다' };


DS.HEIR = { house: [0.35, 0.55], kid: [0.5, 0.7], adopt: [0.25, 0.4] };
DS.heirShare = function (kind, ch) { var H = DS.HEIR[kind] || DS.HEIR.adopt, top = Math.max(1, ((DS.HVET && DS.HVET.length) || 6) - 1), r = ch && DS.hRank ? DS.hRank(ch) : 0; return H[0] + (H[1] - H[0]) * Math.max(0, Math.min(1, r / top)); };
DS.heirLOf = function (own, pre, k, cap) { own = Math.max(1, Math.round(+own || 1)); var gap = Math.max(0, Math.round(+pre || 0) - own); return Math.min(cap || 70, own + Math.ceil(gap * k)); };

function heirHouse(s, m, seat) {      // 2.1.0: 다른 가문의 「가주」만 (그 가문의 가솔은 맹주의 집에 양자로 든다 — 그 가문의 가주를 밀어내지 않는다)
  var o = m && m.h && m.o && s.chars[m.o]; if (!o || o.id === seat.id || o.cls === seat.cls) return null;
  return o;
}

function heirL(s, m, seat, kind) {
  var own = DS.pL(m), pre = seat && seat.ps && seat.ps.L != null ? DS.pL(seat.ps) : seat ? seat.L : own;
  var hf = kind !== 'kid' ? heirHouse(s, m, seat) : null;      // 2.1.0: 다른 가문의 가주를 맹주로 세우면 그 사람 가문의 계급으로
  var k = kind === 'pull' ? 0 : DS.heirShare(kind === 'kid' ? 'kid' : 'adopt', hf || seat);
  return DS.heirLOf(own, pre, k, DS.pCap ? DS.pCap(m) : 70);
}
DS.linHeirL = heirL;

function sbHeirOk(s, m, seat) { return !!(m && seat && !m.cast && DS.isSb && DS.isSb(m) && DS.sbFits && DS.sbFits(seat, m)); }

DS.linChoices = function (s, chId) { return DS.linHeirs(s, chId).filter(function (h) { return h.opt && !h.young; }); };

DS.linSbHeir = function (s, chId) {
  var l = DS.linHeirs(s, chId); if (l.some(function (h) { return !h.young && h.blood; })) return null;
  return l.filter(function (h) { return h.sb && !h.young; })[0] || null;
};
DS.linHeirs = function (s, chId) {
  var ch = s.chars[chId]; if (!ch || +chId !== +s.hero) return [];
  var P = L0(s).P, dp = ch.vac ? P[ch.vac.pid] : charP(s, ch), L = ch.L, out = [], blood = [], cast = [], hid = s.hero;
  var spouse = dp ? dp.sp || dp.lsp || 0 : 0, anc = dp ? ancOf(s, dp) : {};
  s.mercs.forEach(function (m) {
    var p = m.pid && P[m.pid] && P[m.pid].m === m.id ? P[m.pid] : null;
    if (p && (p.id === spouse || p.hand || p.rv || p.ret || anc[p.id])) return;
    if (m.cast) { var cr = castRow(s, m, p, ch, L); if (cr) cast.push(cr); return; }      // r22: 아홉(과 그 집 2대)은 성을 바꾸지 않는다 — 대신 그 집이 맹주 가문이 된다
    var bf = DS.bearsFlag ? DS.bearsFlag(s, m) : null, isB = !!(p && p.hb && !p.ad && !p.hx), sbH = !isB && sbHeirOk(s, m, ch);      // 2.2.0: 막사의 같은 병과 = 핏줄 다음 차례 (제 레벨 그대로)
    var row = { kind: isB ? 'kid' : 'adopt', blood: isB, kin: isB ? 0 : sbH ? 1.5 : bf ? 4 : m.o || m.sb ? 3 : 2, mid: m.id, pid: p ? p.id : 0, name: DS.mercCall(m) || m.n, full: DS.fullName(m), sx: m.sx || (mercFix(m), m.sx), g: m.g, type: m.type, x: DS.pL(m), pL: DS.pL(m), o: m.o || 0, h: bf ? bf.id : 0, L: L, loss: 0 };
    var hf = !isB ? heirHouse(s, m, ch) : null;      // r42: 다른 가문의 가주·가솔이면 맹주 가문이 그 가문으로 옮겨 간다
    row.move = !!hf; if (hf) row.hf = hf.id; row.nL = heirL(s, m, ch, isB ? 'kid' : 'adopt'); if (m.pot) row.pot = m.pot;
    row.house = row.move ? hf.cls : '';
    if (sbH) { row.sb = 1; row.nL = DS.pL(m); }
    row.opt = isB ? 1 : sbH ? 2 : row.move && bf ? 3 : 0;      // 2.2.0 고를 수 있는 후계: ① 어른 핏줄 ② 막사의 같은 병과 ③ 다른 가문의 가주 (맹주 자리가 그 가문으로 간다). 그 밖의 줄은 옛 호출용
    row.why = DS.LIN_WHY[row.move ? 'move' : sbH ? 'sb' : row.kind];
    (isB ? blood : out).push(row);
  });
  var by = function (a, b) { return a.kin - b.kin || (a.sb && b.sb ? b.g - a.g || (b.pL || 0) - (a.pL || 0) : (b.pL || 0) - (a.pL || 0) || b.g - a.g) || a.mid - b.mid; };      // r42: 개인 레벨 순 · 2.2.0: 막사의 같은 병과는 등급 → 레벨 (가주를 잇는 차례와 같다)
  var list = blood.sort(by).concat(out.sort(by));      // ⑭-1: 대장이 쓰러질 때마다 핏줄과 양자 후보를 함께 띄운다 (자동은 핏줄 우선 — 줄 차례)
  Object.keys(P).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) {      // 미성년 핏줄: 흐린 줄
    var q = P[k]; if (q.st !== 'young' || q.ad || !q.hb || q.hx || anc[q.id]) return;      // 2.2.1: 옛 맹주 가문의 아이(P.hx)는 자라면 막사로 — 맹주를 잇지 않는다
    var age = DS.ageOf ? DS.ageOf(s, q) : null;
    list.push({ kind: 'kid', young: true, blood: true, kin: 9, inY: age == null ? null : Math.max(1, ((DS.AGE && DS.AGE.adult) || 15) - age), pid: q.id, name: DS.linName(s, q.id), sx: q.sx, L: L, loss: 0 });
  });
  list = list.concat(cast.sort(by));      // r22: 아홉은 맨 뒤 (자동 후계는 고르지 않는다)
  if (!list.some(function (h) { return h.opt && !h.young; })) list.push({ kind: 'pull', blood: false, kin: 5, mid: null, pid: 0, name: '영웅관이 보낼 사람', L: L, loss: 0, why: DS.LIN_WHY.pull });      // 2.2.0: 고를 이가 없을 때만 (스무 해 창의 마지막 길 — 그 밖에서는 대가 끊긴다)
  return list;      // r22: 아홉은 맨 뒤 (자동 후계는 고르지 않는다 — kin 6, 값없는 모집 다음)
};


DS.LIN_WHY.cast = '성은 그대로';
function castRow(s, m, p, ch, L) {
  var key = m.cast, flag = DS.castFlag ? DS.castFlag(s, key) : null;
  if (!DS.CAST_NAME || !DS.CAST_NAME[key] || !flag || flag.id === ch.id) return null;
  var bf = DS.bearsFlag ? DS.bearsFlag(s, m) : null;
  var row = { opt: bf && bf.id === flag.id ? 3 : 0, kind: 'adopt', blood: false, kin: 6, cast: key, mid: m.id, pid: p ? p.id : 0, name: DS.mercCall(m) || m.n, full: DS.fullName(m), sx: m.sx || (mercFix(m), m.sx), g: m.g, type: m.type, x: DS.pL(m), pL: DS.pL(m), nL: heirL(s, m, ch, 'adopt'), o: m.o || 0, h: bf ? bf.id : 0, hf: flag.id, L: L, loss: 0, move: true, house: key, hn: DS.castHouse(key), why: DS.LIN_WHY.cast };
  if (m.pot) row.pot = m.pot;
  return row;
}

DS.linAutoPick = function (s, chId, opt) { var skip = opt && opt.skip; return DS.linHeirs(s, chId).filter(function (h) { return !h.young && (h.opt === 1 || h.opt === 2 || h.kind === 'pull') && !(skip && skip(h)); }).sort(function (a, b) { return a.kin - b.kin; })[0] || null; };      // 2.2.0: 저절로는 어른 핏줄 → 막사의 같은 병과 (→ 없으면 값없는 한 사람 — 스무 해 창 · 끊긴 뒤)

DS.linHoOK = function (t) { var m = /^(.+?)( ?[0-9]{1,3}세)?$/.exec(String(t || '').trim()); return !!m && DS.nameOK(m[1]); };
DS.linSucceed = function (s, chId, pick, opt) {
  var ch = s.chars[chId]; if (!ch || !ch.vac || +chId !== +s.hero) return null;
  if (pick && pick.young) return null;
  opt = opt || {};
  var Lr = L0(s), dp = Lr.P[ch.vac.pid], dgen = dp ? dp.gen : 1, evs = [], L = ch.L;
  if (!pick) pick = DS.linAutoPick(s, chId, opt);
  var m = null, fresh = false;
  if (!pick || pick.kind === 'pull' || pick.mid == null) {      // 이을 사람이 없다: 모집 한 번이 값없이 돈다
    m = DS.rollPerson(s, opt.rnd || Math.random, opt.minG || 0); fresh = true;      // 2.2.0: 천장(pity)은 건드리지 않는다
    evs.push({ t: 'pull', mid: m.id, text: DS.LIN_WHY.pull });
  } else m = merc(s, +pick.mid);
  if (!m) return null;
  var p = mercP(s, m, true);
  if (dp && p.id === (dp.sp || dp.lsp)) return null;
  var ck = m.cast && DS.CAST_NAME && DS.CAST_NAME[m.cast] ? m.cast : '', cf = ck && DS.castFlag ? DS.castFlag(s, ck) : null;      // r22: 아홉의 후계 — 그 집 깃발(합일 뒤에는 마스터 깃발)로 문패가 옮겨 간다
  if (ck && (!cf || cf.id === ch.id)) return null;
  if (p.hand || p.rv || p.ret) { if (!fresh) return null; }
  if (dp && ancOf(s, dp)[p.id]) return null;      // 조상 가드 (부모 고리)
  var isB = !!(p.hb && !p.ad && !p.hx) && !ck, bf = ck ? cf : !isB ? heirHouse(s, m, ch) : null, move = !isB && !!bf && bf.id !== ch.id && bf.cls !== ch.cls, oldHs = Lr.hs || ch.cls, kind = isB ? 'kid' : 'adopt';      // r42: 다른 가문의 가주·가솔이던 양자, 아홉 → 맹주 가문이 그 가문으로 옮겨 간다
  var sbH = !isB && !ck && sbHeirOk(s, m, ch);      // 2.2.0: 막사의 같은 병과 — 따라잡기 없이 제 레벨 그대로
  var dps = ch.ps || {}, x0 = m.x || 0, nL = fresh || sbH ? DS.pL(m) : heirL(s, m, ch, kind);
  if (!isB) {
    if (dp && (p.pa || []).indexOf(dp.id) < 0) p.pa = (p.pa || []).concat([dp.id]); p.ad = 1; p.osn = m.osn || p.osn || m.sn || p.sn; p.gen = dgen + 1;      // 2.15.1: 옛 성 = 가문에 들기 전의 제 성
    if (move) { Lr.osur = Lr.sur; Lr.sur = DS.houseSur(s, bf) || p.sn || Lr.sur; }      // 2.1.0: 다른 가문의 가주가 맹주가 되면 맹주의 핏줄 성이 그 가문의 성이 된다 (가문 이름·연맹 이름은 그대로) · 2.15.1: 성 = 그 가문의 이름
    p.sn = m.sn = Lr.sur; if (p.osn === p.sn) delete p.osn; if (p.osn) m.osn = p.osn; else delete m.osn;
    evs.push({ t: 'adopt', a: p.id, b: dp ? dp.id : 0, ev: logE(s, 'adopt', p.id, dp ? dp.id : 0, { osn: p.osn }) });
  }
  var ps = { type: m.type, g: m.g, t: m.t, v: m.v || 0, L: nL, exp: nL > DS.pL(m) ? 0 : +m.exp || 0, k: m.k || 0, b: m.b || 0 };      // r42: 제 레벨 + 계승 몫
  if (m.fz) ps.fz = 1; if (m.pot) ps.pot = m.pot;
  if (DS.ascOk && DS.ascOk(m)) { ps.tz = 1; ps.tk = m.tk; if (Array.isArray(m.asU)) ps.asU = m.asU.slice(); if (Array.isArray(m.asK)) ps.asK = m.asK.slice(); }      // 2.28.0: 11단은 맹주가 되어도 11단
  var ub = DS.ultBorn ? DS.ultBorn(m) : null; if (ub) { ps.ul = ub; ps.ulr = 1; }      // 2.1.0: 타고난 필살기는 맹주가 되어도 제 것 (5단에 깨어난다)
  ['q', 'bk', 'sv', 's', 'nk', 'pk'].forEach(function (k) { if (m[k] != null) ps[k] = m[k]; });
  if (DS.tmCarry) { DS.tmCarry(m, ps); p.tm = ps.tm.slice(); if (dp && !dp.tm && dps.tm) dp.tm = dps.tm.slice(); }      // r41 temper: 기질·받은 성장은 사람을 따라간다
  p.snap = snapMerc(m);
  var hpR = m.hp == null ? 1 : m.hp, mgr = m.gr;
  var seat = ch;
  if (move) {      // 2.1.0: 바뀌는 것은 맹주가 누구인가뿐 — 맹주 자리(s.hero)가 그 사람의 가문 줄로 간다 (맹주의 병과 = 그 사람의 병과). 가문 이름·공훈·연맹 이름은 그대로, 옛 맹주의 가문은 자동 후계를 맞는다
    var gen1 = dgen + 1, own = p.n || m.n || '맹주', ho = opt.ho || { k: 'new' };      // 호: 「{이름} 1세」부터 (고르면 대수를 잇거나 직접)
    if (ho.k === 'free' && DS.linHoOK(ho.t)) { var mt = /^(.+?) ?([0-9]{1,3})세$/.exec(String(ho.t).trim()); if (mt) Lr.gb = { b: mt[1], o: gen1 - +mt[2] }; else Lr.gb = { b: String(ho.t).trim(), o: gen1 - 1, one: 1 }; }
    else if (ho.k === 'cont') Lr.gb = { b: own, o: 0 };
    else Lr.gb = { b: own, o: gen1 - 1 };
    var hx = { from: ch.cls, to: bf.cls, osn: Lr.osur || '', name: DS.flagHouse ? DS.flagHouse(s, bf.cls) : '', old: DS.flagHouse ? DS.flagHouse(s, ch.cls) : '' }; if (ck) hx.cast = ck;
    evs.push({ t: 'house', a: p.id, from: ch.cls, to: bf.cls, name: hx.name, cast: ck || undefined, ev: logE(s, 'lead', p.id, dp ? dp.id : 0, hx) });
    if (ck) { p.cast = ck; if (!Lr.ca || typeof Lr.ca !== 'object') Lr.ca = {}; Lr.ca[ck] = scnN(s) + 1; }      // r22: 이 집 사람이 맹주가 된 때 (이야기 열쇠는 대장에게 — story.js DS.castHero)
    seat = bf;
  }
  DS.loseMerc(s, m.id); p.m = 0;
  var oldK = null, oldFam = null;
  if (move) {
    var cb = DS.bearer ? DS.bearer(s, bf, 1) : null;
    if (cb && cb !== m) { if (DS.sbNc) DS.sbNc(s, cb, bf); delete cb.h; cb.o = 0; cb.sb = 1; }      // 2.2.0: 그 가문의 가주였던 이는 막사로


    oldK = (s.mercs || []).filter(function (k) { return k.o === ch.id && !k.h && !k.sb && !k.cast && DS.kidOf && DS.kidOf(s, k); }).sort(function (a, b) { return DS.pL(b) - DS.pL(a) || (b.g || 0) - (a.g || 0) || a.id - b.id; })[0] || null;
    oldFam = oldHouse(s, ch, oldK);      // 2.2.1: 옛 맹주 집 사람은 모두 그 가문 사람(P.hx)이 된다 — 새 맹주를 따르지 않는다
    seatMove(s, ch, bf);
    ch.Ls = ch.L;      // 옛 줄의 레벨을 새 가주에게 넘기지 않는다 (DS.pSyncRow — 빈 가문이면 레벨·단을 잃는다)
    if (oldK) { delete oldK.sb; delete oldK.kn; oldK.o = ch.id; oldK.h = 1; oldK.nc = DS.houseCls ? DS.houseCls(ch) : ch.cls; if (DS.nfGive) DS.nfGive(oldK); }
    oldFam.left = oldToSb(s, ch, oldFam.sb);
  }
  delete seat.vac; delete seat.cu;
  if (m.by != null) { seat.by = m.by; seat.ls = m.ls; }
  seat.hp = hpR; seat.down = false; if (seat.mp == null) seat.mp = 1;
  seat.sx = p.sx; seat.pid = p.id; seat.ps = ps; p.k = 'c'; p.c = seat.id; p.cls = seat.cls; p.L = seat.L; p.st = 'live'; p.hs = Lr.hs || seat.cls;
  if (p.gen <= dgen) p.gen = dgen + 1;
  seat.name = heroName(s, p.gen);
  if (Lr.gb && Lr.gb.one && p.gen - (+Lr.gb.o || 0) === 1) seat.name = Lr.gb.b;      // 직접 입력한 호에 대수가 없으면 그대로
  delete seat.gr; if (mgr) seat.gr = mgr;
  mood(seat, 'will');
  seat.L = ps.L; seat.exp = ps.exp; seat.Ls = seat.L;      // r42: 맹주 가문 줄은 새 맹주의 개인 레벨을 비춘다
  var hx0 = { kind: kind, L: ps.L, from: DS.pL(m), cls: seat.cls }; if (sbH) hx0.sb = 1;
  var e = logE(s, 'heir', p.id, dp ? dp.id : 0, hx0);
  evs.push({ t: 'heir', a: p.id, b: dp ? dp.id : 0, ch: seat.id, kind: kind, sb: sbH ? 1 : 0, L: ps.L, from: DS.pL(m), pre: dps.L != null ? DS.pL(dps) : ps.L, move: move, ev: e });
  if (DS.ghTouch) DS.ghTouch(s);      // 장비 내력: 대장 깃발을 새 손이 든다
  if (oldK) { var okp = mercP(s, oldK, true); if (okp) evs.push({ t: 'succ', ch: ch.id, mid: oldK.id, ev: logE(s, 'succ', okp.id, 0, { ch: ch.id, house: DS.flagName(ch.cls, s), kin: 1 }) }); }      // 옛 맹주 가문의 새 가주

  if (oldFam && oldFam.left.length) s.news = (Array.isArray(s.news) ? s.news : []).concat([oldNews(s, ch, oldFam.left.length)]);
  if (DS.mercTidy) DS.mercTidy(s);
  if (DS.pSync) DS.pSync(s);
  return evs;
};





function oldHouse(s, ch, oldK) {
  var P = L0(s).P, sb = [], young = 0;
  (s.mercs || []).forEach(function (k) {
    if (!DS.lineOf || !DS.lineOf(s, k)) return;
    var kp = mercP(s, k, true); if (kp) kp.hx = ch.id;
    if (k !== oldK && k.o === ch.id && !k.h && !k.sb) sb.push(k);
  });
  for (var id in P) { var q = P[id]; if (q && q.st === 'young' && q.hb && !q.ad && !q.hx) { q.hx = ch.id; young++; } }
  return { sb: sb, young: young };
}

function oldToSb(s, ch, list) {
  var room = Math.max(0, (DS.MERC_MAX || 50) - (DS.barracks ? DS.barracks(s).length : 0)), left = [];
  list.slice().sort(function (a, b) { return (b.g || 0) - (a.g || 0) || DS.pL(b) - DS.pL(a) || a.id - b.id; }).forEach(function (k) {
    if (room > 0) { room--; delete k.h; delete k.kn; k.o = 0; k.sb = 1; if (!k.cast) k.nc = DS.houseCls ? DS.houseCls(ch) : ch.cls; return; }
    left.push(k); oldLeave(s, k);
  });
  return left;
}
function oldLeave(s, k) {      // 막사에 자리가 없다: 명부에서 빼고 가계도에는 「떠남」으로 남긴다
  var p = mercP(s, k, false);
  DS.loseMerc(s, k.id);
  if (p) { p.st = 'gone'; p.m = 0; logE(s, 'gone', p.id); }
}
function oldNews(s, ch, n) { return '막사가 가득 차(' + (DS.MERC_MAX || 50) + '명) ' + DS.flagName(ch.cls, s) + ' 사람 ' + n + '명이 막사에 들지 못하고 떠났다. 가계도에는 남는다.'; }

var SEATK = ['name', 'pid', 'sx', 'by', 'ls', 'gr', 'eld', 'hp', 'down', 'vac', 'nat', 'cu', 'lsc', 'ps', 'st'];      // 2.2.0: st(가문원 태세)도 맹주 자리를 따라간다
function seatMove(s, from, to) {
  if (!from || !to || from === to) return;
  SEATK.forEach(function (k) { if (from[k] !== undefined) to[k] = from[k]; else delete to[k]; delete from[k]; });
  delete from.Ls; delete to.Ls;
  s.hero = to.id;
  if (s.party.indexOf(to.id) < 0) s.party.push(to.id);      // 2.2.0: 출전 목록은 DS.partySync 가 다시 맞춘다
  if (DS.partyOrder) s.party = DS.partyOrder(s, s.party);      // 2.2.3: 새 맹주가 곧바로 맨 앞 (칩 줄이 낡은 차례를 보이지 않게)
  if (to.manual) delete to.manual;
}
DS.linSeatMove = seatMove;




DS.LAPSE = { years: 20, gold: 0.5, minG: 3, tickets: 2 };      // tickets: 옛 이름을 듣고 찾아올 이들 (빈 깃발을 다시 세울 실마리 — 갇히지 않게)
DS.linEnded = function (s, chId) {
  var ch = s && s.chars && s.chars[chId]; if (!ch || !ch.vac || +chId !== +s.hero) return false;
  if (DS.egPassOn && DS.egPassOn(s)) return false;      // 스무 해 창(다음 세대의 장) 안에서는 그 창이 다룬다
  return !DS.linHeirs(s, chId).some(function (h) { return !h.young && (h.blood || h.sb); });      // 2.2.0: 어른 핏줄도 막사의 같은 병과도 없으면 끊긴다
};

DS.linHeirRisk = function (s) {
  var ch = s && s.chars && s.chars[s.hero]; if (!ch || ch.vac || (DS.egPassOn && DS.egPassOn(s))) return false;
  return !DS.linHeirs(s, s.hero).some(function (h) { return !h.young && (h.blood || h.sb); });
};

DS.linLapse = function (s, chId, opt) {
  if (!DS.linEnded(s, chId)) return null;
  opt = opt || {};
  var Lr = L0(s), ch = s.chars[chId], dp = Lr.P[ch.vac.pid], at = opt.at || ch.vac.at || '', Y = (DS.AGE && DS.AGE.year) || 600, X = DS.LAPSE;
  var y0 = DS.calNow ? DS.calNow(s).yr : 0, oldHn = DS.houseName(s), evs = [], gone = 0, lost = Math.floor((s.gold || 0) * X.gold / 10) * 10;
  s.gold = Math.max(0, (s.gold || 0) - lost);
  for (var i = 0; i < X.years; i++) {
    if (DS.ageAdvance) DS.ageAdvance(s, Y);
    if (DS.ageCheck) DS.ageCheck(s, at).forEach(function (e) { if (e.t === 'mnat') gone++; evs.push(e); });
  }
  s.mercs.forEach(function (m) { m.hp = 1; });
  if (s.rh) s.rh.h = 0;      // 모집 열기도 식었다
  s.tickets = (s.tickets || 0) + X.tickets;
  var kid = DS.linHeirs(s, chId).filter(function (h) { return !h.young && h.kind === 'kid' && h.blood; })[0] || null;
  var r = DS.linSucceed(s, chId, kid || { kind: 'pull' }, { nat: 1, minG: X.minG, rnd: opt.rnd });
  if (!r) return null;
  evs = evs.concat(r);
  var hc = s.chars[s.hero], p = hc && hc.pid ? Lr.P[hc.pid] : null; if (!p) return null;
  var nm = DS.rnClean ? DS.rnClean(opt.name) : String(opt.name || '').trim().slice(0, 8);
  if (nm && DS.nameOK && !DS.nameOK(nm)) nm = '';
  if (nm && DS.knOK && !DS.knOK(nm)) nm = '';      // 2.25.0: 한국식 성 + 이름만
  if (kid && p.n && DS.knOK && DS.knOK(p.n)) nm = p.n;      // 자란 아이는 제 이름 그대로 (이름은 바꿀 수 없다)
  if (!nm && DS.knOK && !DS.knOK(p.n || '') && DS.knMake) p.n = DS.knMake('', p.sx, Math.random, DS.knUsed(s));
  if (DS.CAST_NAME && nm && Object.keys(DS.CAST_NAME).some(function (k) { return DS.CAST_NAME[k] === nm; })) nm = '';
  if (!nm) nm = p.n || hc.name || '맹주';
  s.name = nm; p.n = nm; p.gv = 1; delete p.nf; delete p.ttl;
  Lr.gb = { b: nm, o: (p.gen || 1) - 1, one: 1 }; hc.name = nm;
  var pick = String(opt.house || 'keep'), grand = (DS.GRAND_HOUSES || []).map(function (g) { return g[0]; }), sur0 = Lr.sur;
  if (false && pick !== 'keep' && grand.indexOf(pick) >= 0 && pick !== Lr.sur) {      // 2.1.0: 대가 끊겨도 연맹 이름·가문 이름은 그대로 (고르기 없음)
    if (!Array.isArray(Lr.hns)) Lr.hns = [];
    Lr.hns.push({ n: oldHn, hs: Lr.hs || hc.cls, g: dp ? dp.gen : 1, s: scnN(s) });
    Lr.osur = Lr.sur; Lr.sur = pick; Lr.hn = DS.houseOf(pick);
  }
  p.sn = Lr.sur; var hm = null; if (p.m) hm = merc(s, p.m); if (hm) hm.sn = Lr.sur;
  var y1 = DS.calNow ? DS.calNow(s).yr : y0 + X.years;
  var lx = { y0: y0, y1: y1, n: X.years, gold: lost, kid: kid ? 1 : 0, house: DS.houseName(s), old: oldHn, osn: sur0 !== Lr.sur ? sur0 : '' };
  if (DS.lapseRestart) { lx.scn = scnN(s); lx.run = ((s.runs && s.runs.n) || 0) + 2; }
  var ev = logE(s, 'lapse', p.id, dp ? dp.id : 0, lx);      // 사건의 때(s)는 깬 시나리오를 지우기 전 — 「시나리오 12 뒤」
  var rs = DS.lapseRestart ? DS.lapseRestart(s) : null;      // 2.3.2: 이야기는 처음으로 — 깬 시나리오가 모두 사라진다
  evs.push({ t: 'lapse', a: p.id, b: dp ? dp.id : 0, ev: ev, scn: rs ? rs.c : 0 });
  s.lapse = (s.lapse || 0) + 1;
  return { evs: evs, y0: y0, y1: y1, lost: lost, tickets: X.tickets, kid: !!kid, name: nm, house: DS.houseName(s), old: oldHn, gone: gone, dead: dp ? DS.linName(s, dp.id) : '', scn: rs ? rs.c : 0, top: rs ? rs.top : 0, run: rs ? rs.run : 1, eg: rs ? rs.eg : 0 };
};

DS.LAPSE_TXT = {
  fall: ['{b}{이가} 쓰러졌다. 이을 사람이 없다.', '{house}의 깃발이 접혀 성당 벽에 걸렸다.', '회관에 불을 켤 사람이 남지 않았다.'],
  pass: ['봄이 스무 번 오고 갔다.', '전민동 뒷산의 무덤에 풀이 자랐다.'],
  kid: ['그 사이 남겨진 아이가 자라 어른이 되었다.', '아이는 접힌 깃발 앞에 오래 서 있었다.'],
  stranger: ['어느 가을, 낯선 이가 성당 문을 두드렸다.', '벽에 걸린 깃발의 이름을 소리 내어 읽었다.'],
  rise: ['{a}{이가} 먼지 앉은 깃발을 내려 손에 쥐었다.', '가문력 {y1}년. 깃발이 다시 오른다. 회관 부엌이 다시 시끄럽다.'],
  keep: '옛 이름 {house}{을를} 그대로 잇는다.',
  renew: '옛 깃발에 새 이름 {new}{을를} 건다.',
  cost: '금고의 절반이 흩어졌다.',
  call: '옛 이름을 듣고 찾아올 이들이 있다. 모집권 {t}장.',
  gone: '그 사이 {n}명이 천수를 누리고 떠났다.',

  back: '스무 해가 흘렀다. 이야기는 처음으로 돌아간다. 요즘 말로 「2회차」.',
  backT: '이야기는 처음으로',
  backN: '깃발, 레벨, 장비는 남았다. 빚도.',
  backG: '처음 깬 보상은 다시 받는다',
  forget: '사람들은 그 깃발이 걸어온 길을 잊었다.',
  lost: '깬 시나리오 {c}개가 잊혔다.',
  again: '1번 시나리오부터 다시 걷는다. 처음 깬 보상은 다시 받는다.',
  egEnd: '{g}대째의 장도 닫혔다. 32번을 다시 깨면 다음 장이 열린다.'
};
DS.LIN_TXT.ascHeir = ['{a}{이가} {b}의 길을 이어 혼자 11단에 올랐다.'];      // 8.9.56
DS.LIN_TXT.lapse = ['{house}의 대가 끊기고 스무 해가 흘렀다. {a}{이가} 옛 깃발을 다시 들었다. 이야기는 처음으로 돌아갔다.'];
DS.linAutoHeir = function (s, chId, opt) { if (DS.linEnded(s, chId)) { var lp = DS.linLapse(s, chId, opt); if (lp) return lp.evs; } return DS.linSucceed(s, chId, DS.linAutoPick(s, chId, opt), opt); };      // r35: 가문이 끊겼으면 스무 해가 흐른다 (화면 없이도 갇히지 않게)
DS.linAutoAll = function (s) { var evs = []; DS.linVacant(s).forEach(function (ch) { evs = evs.concat(DS.linAutoHeir(s, ch.id) || []); }); return evs; };

DS.linAdopt = function () { return null; };

DS.linTidy = function (s) {
  var P = L0(s).P;
  for (var k in P) {
    var p = P[k]; if (p.st !== 'live') continue;
    if (p.m && !entOf(s, p)) { p.st = 'gone'; p.m = 0; if (p.sp) part(s, p, '떠남'); logE(s, 'gone', p.id); }
    else if (p.c && !entOf(s, p)) { p.st = 'gone'; p.c = 0; if (p.sp) part(s, p, '떠남'); }
  }
  var h = s.chars[s.hero]; if (h && !h.vac) charP(s, h);      // 4.0: 대장 줄만 (깃발 줄은 사람을 만들지 않는다)
};


var fuse0 = DS.fuse;

DS.fuse = function (s, ids, opt) {      // 2.2.9: 대표 가주 한 줄(fuse) + 흡수된 두 가주(fuseIn — 죽음이 아니다: 명부의 st 'fused', 배우자와는 「합일」로 헤어진다)
  var m = fuse0(s, ids, opt); if (!m) return m;
  var LF = DS.lastFuse || {}, hp = DS.heroPs ? DS.heroPs(s) : null, rw = LF.repWho;
  var rp = rw ? (rw === hp ? charP(s, s.chars[s.hero]) : mercP(s, rw, true)) : null;
  var ins = [];
  (LF.gone || []).forEach(function (g) {
    var q = g.m ? mercP(s, g.m, true) : null; if (!q) return;
    q.snap = snapMerc(g.m); q.st = 'fused'; q.m = 0; q.into = rp ? rp.id : 0; q.fuAt = { s: scnN(s), tm: Math.round(s.time || 0), cls: g.cls, rep: LF.repCls || '' };
    if (q.sp) part(s, q, '합일');
    logE(s, 'fuseIn', q.id, rp ? rp.id : 0, { cls: g.cls, names: (LF.trio || []).slice() });
    ins.push(q.id);
  });
  if (rp) { rp.fu3 = (LF.trio || []).slice(); rp.fuIn = ins; logE(s, 'fuse', rp.id, 0, { ids: (LF.ids || []).slice(), names: (LF.trio || []).slice(), rep: LF.repCls || '', shut: (LF.gone || []).map(function (g) { return g.cls; }) }); }
  return m;
};


DS.linAscRec = function (s, LA) {
  if (!s || !LA) return;
  var hp = DS.heroPs ? DS.heroPs(s) : null, rw = LA.repWho;
  var rp = rw ? (rw === hp ? charP(s, s.chars[s.hero]) : mercP(s, rw, true)) : null, ins = [];
  (LA.gone || []).forEach(function (g) {
    var q = g.m ? mercP(s, g.m, true) : null; if (!q) return;
    q.snap = snapMerc(g.m); q.st = 'fused'; q.m = 0; q.into = rp ? rp.id : 0; q.fuAt = { s: scnN(s), tm: Math.round(s.time || 0), cls: g.cls, rep: LA.repCls || '', asc: LA.tk };
    if (q.sp) part(s, q, '초월');
    logE(s, 'fuseIn', q.id, rp ? rp.id : 0, { cls: g.cls, names: (LA.trio || []).slice(), asc: LA.tk });
    ins.push(q.id);
  });
  if (rp) { rp.asT = LA.tk; if (Array.isArray(LA.repWho.asU)) rp.asU = LA.repWho.asU.slice(); if (Array.isArray(LA.repWho.asK)) rp.asK = LA.repWho.asK.slice(); if (LA.heirPid) rp.asH = LA.heirPid; }      // 8.9.56: 죽은 뒤 후계가 이을 길 (DS.ascLegacy)
  if (rp && LA.heir) { rp.as3 = (LA.trio || []).slice(); logE(s, 'ascHeir', rp.id, LA.heirPid || 0, { asc: LA.tk }); return; }
  if (rp) { rp.as3 = (LA.trio || []).slice(); rp.asIn = ins; logE(s, 'fuse', rp.id, 0, { ids: (LA.ids || []).slice(), names: (LA.trio || []).slice(), rep: LA.repCls || '', shut: (LA.gone || []).map(function (g) { return g.cls; }), asc: LA.tk }); }
};


var cs0 = DS.cmdSpec;
DS.cmdSpec = function (ch, hero, who) {
  var u = cs0(ch, hero, who), M = DS.linMood(hero || !who ? ch : who);      // 4.0: 비탄·유지는 사람의 것 — 대장은 대장 줄, 든 사람은 그 부대원
  if (M) { u.atk = Math.round(u.atk * M.v); u.mag = Math.round(u.mag * M.v); }
  return u;
};
var ms0 = DS.mercSpec;
DS.mercSpec = function (ch, m) {
  var u = ms0(ch, m), M = DS.linMood(m);
  if (M) { u.atk = Math.round(u.atk * M.v); u.mag = Math.round(u.mag * M.v); }
  if (m && m.ttl) { u.name = m.ttl; u.mn = m.ttl; }
  return u;
};
var call0 = DS.mercCall;
DS.mercCall = function (m) { if (m && m.ttl) { var t = DS.mercTitle(m); return (t ? t + ' ' : '') + m.ttl; } return call0(m); };
var ns0 = DS.newSave;
DS.newSave = function (name, cls) {
  var s = ns0(name, cls); DS.linFix(s);
  var h = s.chars[s.hero], sn = h && DS.LIN_HOUSE && DS.LIN_HOUSE[h.cls];      // 2.1.0: 맹주의 집도 다른 집처럼 병과의 가문명 (보병 = 로저스 가문). 연맹 이름(save.ally)은 따로
  if (sn) { var Lr = L0(s), old = Lr.sur; Lr.sur = sn; for (var k in Lr.P) if (Lr.P[k].sn === old && Lr.P[k].c === s.hero) Lr.P[k].sn = sn; }
  return s;
};
var am0 = DS.addMerc;
DS.addMerc = function (s, type, g, owner) { var m = am0(s, type, g, owner); if (m) mercFix(m, s); return m; };      // 성별·성은 번호에서 (모집의 난수 흐름을 바꾸지 않는다)
var ac0 = DS.addChar;
DS.addChar = function (s, cls, L, name) { var ch = ac0(s, cls, L, name); if (ch && !ch.sx && (ch.id === s.hero || (!s.hero && Object.keys(s.chars).length === 1))) ch.sx = hsh(ch.id, 211, 7) < 0.5 ? 'm' : 'f'; return ch; };      // 4.0: 사람 칸은 대장 줄에만


DS.linTree = function (s, pid) {
  var P = L0(s).P, seen = {};
  function node(p) { if (seen[p.id]) return null; seen[p.id] = 1; sync(s, p);
    var kids = []; for (var k in P) { var q = P[k]; if ((q.pa || [])[0] === p.id) { var n = node(q); if (n) kids.push(n); } }
    kids.sort(function (a, b) { return a.p.id - b.p.id; });
    return { p: p, name: DS.linName(s, p.id), sp: p.sp ? P[p.sp] : null, kids: kids }; }
  if (pid) return P[pid] ? node(P[pid]) : null;
  var roots = []; for (var k in P) { var p = P[k]; if (!(p.pa || []).length || !P[p.pa[0]]) { var n = node(p); if (n) roots.push(n); } }
  return roots.sort(function (a, b) { return a.p.id - b.p.id; });
};
DS.linPeople = function (s) { var P = L0(s).P; return Object.keys(P).map(function (k) { return sync(s, P[k]); }); };


DS.heroCall = function (s) {
  var ch = s && s.chars && s.chars[s.hero]; if (!ch) return (s && s.name) || '맹주';
  var p = ch.pid && L0(s).P[ch.pid], call = DS.charName(ch);
  var own = p && p.gv && p.n ? p.n : '';
  return own && own !== call && call.indexOf(own) < 0 ? own + ' (' + call + ')' : call;
};

DS.linHandOver = function (s, mid) {
  var Lr = L0(s), P = Lr.P, ch = s.chars[s.hero]; if (!ch || ch.vac || ch.down) return null;
  var km = merc(s, +mid), kp = km && km.pid && P[km.pid]; if (!kp || kp.m !== km.id) return null;
  var A = charP(s, ch), ttl = DS.heroCall(s), call = DS.charName(ch, s), ps = ch.ps || {}, by = ch.by, ls = ch.ls, keys = Object.keys(DS.TRAITS);
  var type = DS.MERCS[ps.type] && !DS.MERCS[ps.type].pop ? ps.type : (DS.RET_KIND[ch.cls] || DS.baseMercTypes(ch.cls)[0]);

  var m = { id: s.mnid++, type: type, g: Math.max(4, +ps.g || 1), o: s.hero, kn: 1, hp: ch.hp == null ? 1 : ch.hp, n: A.n, v: +ps.v || 0, t: own(DS.TRAITS, ps.t) ? ps.t : keys[Math.floor(hsh(A.id, 61, 3) * keys.length) % keys.length],
    L: DS.pL(ps), exp: +ps.exp || 0, k: +ps.k || 0, b: +ps.b || 0, sn: A.sn, sx: A.sx, ttl: call, pk: ps.pk || 100000 + A.id };
  if (DS.ascOk && DS.ascOk(ps)) { m.tz = 1; m.tk = ps.tk; if (Array.isArray(ps.asU)) m.asU = ps.asU.slice(); if (Array.isArray(ps.asK)) m.asK = ps.asK.slice(); }      // 2.28.0: 물러난 11단도 11단
  if (ps.fz) m.fz = 1; if (ps.tm) m.tm = ps.tm.slice(); if (ps.pgn) m.pgn = ps.pgn; if (A.osn) m.osn = A.osn;
  ['q', 'bk', 'sv', 's', 'nk'].forEach(function (k) { if (ps[k] != null) m[k] = ps[k]; });
  if (by != null) { m.by = by; m.ls = ls; }
  s.mercs.unshift(m);
  if (A.sp) delete Lr.bd[bkey(A.id, A.sp)];      // 혼인은 깨지지 않는다 (아이는 더 없다)
  ch.vac = { pid: A.id, at: '' }; ch.pid = 0;
  var evs = DS.linSucceed(s, s.hero, { mid: km.id, kind: 'kid' }, { nat: 1 });
  if (!evs) { DS.loseMerc(s, m.id); s.mnid--; delete ch.vac; ch.pid = A.id; return null; }
  A.k = 'm'; A.c = 0; A.m = m.id; A.st = 'live'; A.seat = ch.id; A.hand = 1; A.ttl = call; A.type = type; A.g = m.g; A.htl = ttl; m.pid = A.id;
  if (m.by != null) { A.by = m.by; A.ls = m.ls; }
  logE(s, 'hand', A.id, kp.id);
  return { a: A.id, b: kp.id, ttl: DS.heroCall(s), mid: m.id };
};


DS.linAutoWed = function (s) {
  var n = 0;
  [s.hero].forEach(function (id) {      // 4.0: 혼인은 대장만
    var ch = s.chars[id]; if (!ch || ch.vac || ch.down) return; var cp = charP(s, ch); if (cp.sp) return;
    var best = null;
    s.mercs.forEach(function (m) { mercFix(m); if (m.sx === ch.sx) return; var p = mercP(s, m, false); if (p && p.sp) return; if (!DS.linCanWed(s, { c: id }, { m: m.id }, { anywhere: true }).ok) return;
      var sc = m.g * 100 + (m.o || m.sb ? 50 : 0) + Math.min(49, DS.pL(m) / 2); if (!best || sc > best.sc) best = { m: m, sc: sc }; });
    if (best && DS.linWed(s, { c: id }, { m: best.m.id }, { anywhere: true })) n++;
  });
  return n;
};



function isHouseSn(sn) { var N = DS.LIN_HOUSE || {}; for (var k in N) if (N[k] === sn) return true; return false; }
function oldSur(sn) { return typeof sn === 'string' && sn.length === 1 && /[가-힣]/.test(sn) && DS.SURNAMES.indexOf(sn) < 0 && !isHouseSn(sn); }      // r22: 한 글자 집 성 「퀸」은 옛 성이 아니다 (이앙기의 성이 저장할 때마다 다른 성으로 바뀌던 것)
function surMap(sn) { var c = sn.charCodeAt(0); return DS.SURNAMES[(c * 7 + 3) % DS.SURNAMES.length]; }
function linSurMove(s, Lr) {
  if (!DS.SURNAMES || !DS.SURNAMES.length) return;
  if (oldSur(Lr.sur)) { Lr.osur = Lr.osur || Lr.sur; Lr.sur = surMap(Lr.sur); }
  for (var k in Lr.P) { var p = Lr.P[k]; if (p && typeof p === 'object') { if (oldSur(p.sn)) p.sn = surMap(p.sn); if (oldSur(p.osn)) p.osn = surMap(p.osn); } }
  (s.mercs || []).forEach(function (m) { if (m && oldSur(m.sn)) m.sn = surMap(m.sn); if (m && oldSur(m.osn)) m.osn = surMap(m.osn); });      // 2.15.1: 본디 성 칸(osn)도 함께
}
function linHouseMove(s, Lr) {
  var O = DS.LIN_HOUSE_OLD, N = DS.LIN_HOUSE; if (!O || !N) return;
  var V = { bm: '엘릭', tm: '템페스트', mm: '우치하', mar: '스패로우' };      // 1.0.0: 합일 가문 옛 이름 → 새 이름 · r29: 해병 집 「스패로우」 → 「앗쎄이」
  function mv(sn, key) { return key && N[key] && ((O[key] && sn === O[key]) || (V[key] && sn === V[key]) || (N[key].length === 1 && sn === surMap(N[key]))) ? N[key] : sn; }      // r22: 「퀸」이 잘못 옮겨 간 성도 되돌린다
  for (var k in Lr.P) { var p = Lr.P[k]; if (!p || typeof p !== 'object') continue;
    if ((p.cast || p.hof) && !p.hb) { p.sn = mv(p.sn, p.cast || p.hof); continue; }      // 대장 집 핏줄 아이가 맡아 든 경우(hb)는 대장 성이라 둔다
    var key = (p.k === 'c' && p.c !== s.hero && p.cls) || (p.fu && p.cls) || null;
    if (key && p.sn !== Lr.sur) p.sn = mv(p.sn, key); }
  (s.mercs || []).forEach(function (m) { if (m && m.cast && typeof m.sn === 'string' && !(m.pid && Lr.P[m.pid] && Lr.P[m.pid].hb)) m.sn = mv(m.sn, m.cast); });
  linMarMove(s, Lr, V.mar, N.mar);
}


function linMarMove(s, Lr, o, n) {
  if (!o || !n || o === n || (DS.SURNAMES || []).indexOf(o) >= 0) return;
  var oh = DS.houseOf(o), nh = DS.houseOf(n);
  function f(v) { return v === o ? n : v === oh ? nh : v; }
  if (Lr.sur === o) Lr.sur = n; if (Lr.osur === o) Lr.osur = n; if (Lr.hn === oh) Lr.hn = nh;
  (Array.isArray(Lr.hns) ? Lr.hns : []).forEach(function (h) { if (h && typeof h === 'object') h.n = f(h.n); });
  for (var k in Lr.P) { var p = Lr.P[k]; if (!p || typeof p !== 'object') continue; if (p.sn === o) p.sn = n; if (p.osn === o) p.osn = n; }
  (s.mercs || []).forEach(function (m) { if (m && m.sn === o) m.sn = n; if (m && m.osn === o) m.osn = n; });
  (Array.isArray(Lr.log) ? Lr.log : []).forEach(function (e) { var x = e && e.x; if (x && typeof x === 'object') ['osn', 'name', 'old'].forEach(function (q) { if (typeof x[q] === 'string') x[q] = f(x[q]); }); });
  var c = s.coffins; (c && Array.isArray(c.list) ? c.list : []).forEach(function (r) { if (r && typeof r === 'object' && r.sn === o) r.sn = n; });
}

DS.linFix = function (s) {
  if (!s || !s.chars) return s;
  var old = !s.lin || typeof s.lin !== 'object' || Array.isArray(s.lin);      // 2.8.0 까지의 저장 (가계도가 없던 때)
  if (old) s.lin = null;
  var Lr = L0(s);
  if (!Lr.P || typeof Lr.P !== 'object' || Array.isArray(Lr.P)) Lr.P = {};
  if (!Array.isArray(Lr.log)) Lr.log = []; Lr.log = Lr.log.filter(function (e) { return e && typeof e === 'object' && typeof e.t === 'string'; }).slice(-300);
  if (!Lr.bd || typeof Lr.bd !== 'object' || Array.isArray(Lr.bd)) Lr.bd = {};
  if (typeof Lr.sur !== 'string' || !Lr.sur) Lr.sur = heroSur(s) || surOf(s.name);
  linHouseMove(s, Lr);      // r13: 아홉 집의 옛 한 글자 성 → 새 가문명 (대장 가문·부대원의 성은 그대로)
  linSurMove(s, Lr);      // 4.0.2: 남은 옛 한 글자 성(대장 가문·부대원·옛 시대에서 온 대장)도 모두 새 가문명으로 — 사용자 「다 개명」
  Lr.log = Lr.log.filter(function (e) { return !evKindBad(e.t); });      // r8 (tech 8)
  var mx = 0;
  for (var k in Lr.P) { var p = Lr.P[k]; if (!p || typeof p !== 'object' || !(+k >= 1)) { delete Lr.P[k]; continue; } p.id = +k; mx = Math.max(mx, p.id); if (!Array.isArray(p.pa)) p.pa = []; if (p.sx !== 'f') p.sx = 'm'; p.gen = Math.max(1, Math.round(+p.gen || 1)); if (['live', 'dead', 'fused', 'gone', 'coffin', 'young'].indexOf(p.st) < 0) p.st = 'dead'; if (p.sp && !Lr.P[p.sp]) p.sp = 0; if (p.osn != null && !(typeof p.osn === 'string' && p.osn)) delete p.osn; }
  Lr.seq = Math.max(+Lr.seq || 1, mx + 1);
  Lr.log.forEach(function (e) { var q = e.t === 'revive' && Lr.P[e.a]; if (q && !q.rv) q.ret = 1; });      // 3.3.0: 3.2.x 의 골드 부활로 돌아온 이 (연대기가 300줄에서 잘려 못 찾는 이는 표시가 없다)
  DS.charList(s).forEach(function (ch) {
    if (ch.id !== s.hero && ch.pid == null && ch.sx == null && ch.hp == null) return;      // 4.0: 새 모양 깃발 줄 (사람 칸 없음 — DS.bnFix 가 지킨다)
    if (ch.sx !== 'm' && ch.sx !== 'f') ch.sx = hsh(ch.id, 211, 7) < 0.5 ? 'm' : 'f';
    if (ch.pid && !(Lr.P[ch.pid] && Lr.P[ch.pid].c === ch.id)) ch.pid = 0;
    if (ch.gr && !(DS.LIN_MOOD[ch.gr.k] && ch.gr.n > 0)) delete ch.gr;
    if (ch.cu != null && !(+ch.cu > ch.L && +ch.cu <= 100)) delete ch.cu;
    if (ch.vac && !(typeof ch.vac === 'object' && Lr.P[ch.vac.pid])) { if (ch.vac) { ch.vac = null; delete ch.vac; ch.down = true; } }
  });
  (s.mercs || []).forEach(function (m) {
    mercFix(m);
    if (m.pid && !(Lr.P[m.pid] && Lr.P[m.pid].m === m.id)) delete m.pid;
    if (m.gr && !(DS.LIN_MOOD[m.gr.k] && m.gr.n > 0)) delete m.gr;
    if (m.ttl != null && typeof m.ttl !== 'string') delete m.ttl;
    if (m.osn != null && !(typeof m.osn === 'string' && m.osn)) delete m.osn;
  });
  Object.keys(Lr.bd).forEach(function (key) { var b = Lr.bd[key]; if (!b || typeof b !== 'object' || !Lr.P[b.h]) delete Lr.bd[key]; else b.b = Math.max(0, Math.min(DS.LIN_BOND, Math.round(+b.b || 0))); });

  var archived = s.coffins && s.coffins.list;
  if (Array.isArray(archived)) archived.forEach(function (r) {
    if (!r || (r.k !== 'c' && r.k !== 'm')) return;
    var q = Lr.P[+r.pid];
    if (!q) {
      q = mkP(s, { k:r.k, n:r.n || r.name, sn:r.sn, sx:r.sx, gen:r.gen, cls:r.cls, L:r.L, ttl:r.ttl, type:r.snap && r.snap.type });
      q.st = 'dead';
    }
    if (q.st !== 'coffin' && q.st !== 'dead') return;
    if (!q.snap && r.snap) q.snap = r.snap;
    if (!q.lw && r.lw) q.lw = r.lw;
    if (q.age == null && r.age != null) q.age = r.age;
    if (!q.d) q.d = { at:r.at || '', why:r.why || '전사', s:r.s, tm:r.tm };
    q.memorial = 1;
  });
  for (k in Lr.P) {
    var departed = Lr.P[k];
    if (departed.st === 'coffin') { departed.st = 'dead'; departed.memorial = 1; }
    if (departed.memorial && departed.d) delete departed.d.fr;
  }
  delete s.coffins;
  if (old) DS.charList(s).forEach(function (ch) { if (ch.down && !ch.vac) { ch.down = false; ch.hp = Math.max(0.3, ch.hp || 0.3); } });      // 옛 저장의 유령: 영구 사망 전의 일이라 그대로 일으킨다
  DS.linTidy(s);
  if (!old) { var zz = DS.ZONES && DS.ZONES[s.zone]; DS.linSettle(s, zz && !zz.town ? zz.name : ''); }      // 싸움 중에 꺼진 판: 쓰러진 지휘관은 그대로 죽음이 확정된다 (자리: 사냥터면 그 지역, 시나리오였으면 비워 둔다 → 글은 「전장」)
  DS.linPrune(s);      // r8 (tech 3): 가계도 밖 용병의 임시 사람 가지치기 (옛 저장에 쌓인 것도 여기서 준다)
  var hc = s.chars[s.hero]; if ((hc && hc.ps) || (s.mercs || []).some(function (m) { return m && m.h; })) DS.surSync(s);      // 2.15.1: 옛 저장의 어긋난 성을 가문 이름에 맞춘다 (본디 성은 osn · 3.x 모양은 DS.bnFix 가 옮긴 뒤 DS.mercTidy 에서)
  for (k in Lr.P) DS.kinInherit(s, Lr.P[k], entOf);

  return s;
};
})();


(function () { var DS = globalThis.DS; DS.linRewed = function (s, pa, pb) { var P = s.lin.P, a = P[pa], b = P[pb]; if (!a || !b || a.sp || b.sp || a.st !== 'live' || b.st !== 'live') return false; a.sp = b.id; b.sp = a.id; return true; }; })();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

DS.AGE = { year: 600, adult: 15, elder: 10, elderMul: 0.95, warn: [1, 3, 5, 10] };      // 2.10.1 warn: 남은 해가 이 아래로 내려갈 때마다 알린다 (노년 10 → 5 → 3 → 1)      // year: 게임 초 · adult: 성년 · elder: 수명까지 남은 해가 이 이하면 노년 (3.3.0: 덤의 해 bonus 는 없앴다 — 다시 부름은 열다섯 살로 온다)
DS.SEASONS = ['봄', '여름', '가을', '겨울'];

DS.AGE_KIND = {
  human:      { life: [50, 72], start: [16, 28] },      // ⑳ 사람(대장·부대원·아이 공통) 수명 50~72, 합류 16~28 (등급 덤은 없앴다)
  m_merman:   { life: [90, 130], start: [20, 45] },
  m_griffin:  { life: [35, 55], start: [5, 14] },
  m2_ogre:    { life: [40, 60], start: [12, 22] },
  m2_wyvern:  { life: [70, 110], start: [8, 25] },
  m_spirit:   { life: [250, 400], start: [40, 150], word: '돌로 돌아감', say: '돌로 돌아갔다' },
  m_skeleton: { life: [150, 250], start: [30, 100], word: '흙으로 돌아감', say: '흙으로 돌아갔다' }
};
DS.AGE_CMD = { life: [50, 72], start: [16, 28], hero: 18 };      // ⑳

DS.KIND_GROW = { m_spirit: 0.19, m_skeleton: 0.31, m_merman: 0.55, m2_wyvern: 0.68 };
DS.HEAD_LS = 0;      // ㉒ 대장이 되는 순간의 수명 상한은 없다 (⑳ 의 72 · 3.3.0 의 90 삭제)

DS.AGE_BONUS = { p: 0.12, mean: 9 };
DS.ageLsHuman = function (id, salt) {
  var C = DS.AGE_CMD.life, ls = C[0] + Math.floor(hsh(id, salt, 7) * (C[1] - C[0] + 1)), B = DS.AGE_BONUS;
  if (hsh(id, salt, 29) < B.p) ls += Math.round(-B.mean * Math.log(1 - Math.min(0.999999, hsh(id, salt, 31))));
  return ls;
};
DS.ageLong = function (e, s) { s = s || (DS.G && DS.G.save); var a = e && s ? DS.ageOf(s, e) : null; return a != null && a > DS.AGE_CMD.life[1]; };      // ㉒ 「장수」: 72 를 실제로 넘긴 이 (정해진 수명을 미리 내비치지 않는다)
DS.AGE_TXT = {      // 2.4.1: 천수 · 성년 · 노년의 글은 lore.js(DS.LORE.age)에 있다 — 가려져 쓰이지 않던 옛 기본 글은 걷었다
  adultSb: ['{a}{이가} 성년이 되어 막사에 들었다.']      // 2.2.1: 옛 맹주 가문의 아이 ({a} = 호 + 성이름)
};
var NAT = '천수를 누림';
DS.AGE_NAT = NAT;

function hsh(a, b, c) { return DS.hash2(a | 0, b | 0, c | 0); }
function rngIn(r, a) { return Math.floor(a[0] + r * (a[1] - a[0] + 1)); }
function Y() { return DS.AGE.year; }
function cal(s) { if (!s.cal || typeof s.cal !== 'object' || Array.isArray(s.cal)) s.cal = { t: Math.max(0, +s.time || 0) }; if (!(s.cal.t >= 0) && !(s.cal.t < 0)) s.cal.t = 0; return s.cal; }
function kindOf(type) { return DS.AGE_KIND[type] || DS.AGE_KIND.human; }
function scnN(s) { return Object.keys(s.cleared || {}).length; }
function merc(s, id) { for (var i = 0; i < s.mercs.length; i++) if (s.mercs[i].id === id) return s.mercs[i]; return null; }


DS.ageAdvance = function (s, dt) { if (s && dt > 0) cal(s).t += dt; };
DS.calNow = function (s) {
  var t = cal(s).t, yr = Math.floor(t / Y()) + 1, se = Math.min(3, Math.floor((t % Y()) / (Y() / 4)));
  return { t: t, yr: yr, season: se, sname: DS.SEASONS[se], text: yr + '년 ' + DS.SEASONS[se] };
};



DS.ageNew = function (s, e, kind, now) {
  var t = now == null ? cal(s).t : now, id = e.id || 0, age, ls;
  if (kind === 'hero' || kind === 'cmd' || kind === 'kin') {
    var C = DS.AGE_CMD;
    age = kind === 'hero' ? C.hero : rngIn(hsh(id, kind === 'kin' ? 913 : 311, 5), C.start);
    ls = DS.ageLsHuman(id, kind === 'kin' ? 917 : 313);      // ㉒
  } else {
    var K = kindOf(e.type), g = Math.max(1, Math.min(5, e.g || 1));
    age = rngIn(hsh(id, 331, 11), K.start);      // ⑳ 등급 덤 없음
    ls = DS.AGE_KIND[e.type] ? rngIn(hsh(id, 337, 13), K.life) : DS.ageLsHuman(id, 337);      // ㉒ 사람 종류는 덤의 해가 있는 식, 장수 종족은 제 범위
    age = Math.min(age, ls - 15);
  }
  e.by = t - age * Y(); e.ls = ls;
  return e;
};
DS.ageOf = function (s, e) {
  if (!e) return null;
  if (e.st && e.st !== 'live' && e.st !== 'young' && e.age != null) return e.age;      // 죽은 이·관 속 사람: 멈춘 나이
  if (e.by == null || !isFinite(+e.by)) return null;
  return Math.max(0, Math.floor((cal(s).t - e.by) / Y()));
};
DS.ageStage = function (s, e) {
  var a = DS.ageOf(s, e); if (a == null) return 'adult';
  if (e.st === 'young') return 'young';      // 미성년은 가계도의 아이만 (그리폰·와이번은 어린 나이에도 다 자란 짐승이다)
  return e.ls && e.ls - a <= DS.AGE.elder ? 'elder' : 'adult';
};
DS.ageLife = function (s, e) {
  var a = DS.ageOf(s, e), ls = e && e.ls || null;
  return { age: a, ls: ls, left: a != null && ls ? Math.max(0, ls - a) : null, stage: DS.ageStage(s, e), word: e && e.type && DS.AGE_KIND[e.type] && DS.AGE_KIND[e.type].word || '' };
};

function warnAt(left) { var W = DS.AGE.warn || [DS.AGE.elder]; for (var i = 0; i < W.length; i++) if (left <= W[i]) return W[i]; return 0; }
DS.ageWarnAt = warnAt;

function warnEv(s, e, a) { if (!e.ls || a == null) return 0; var left = e.ls - a, w = left > 0 ? warnAt(left) : 0; if (!w || (e.eldW && w >= e.eldW)) return 0; var again = !!e.eldW; e.eldW = w; return { left: left, w: w, again: again }; }
DS.ageMood = function (s, e) { return e && DS.ageStage(s, e) === 'elder' ? { k: 'elder', name: '노년', desc: '수명이 얼마 남지 않았다. 공격, 마공 −' + Math.round((1 - DS.AGE.elderMul) * 100) + '%' } : null; };



DS.ageYoung = function (s, hp, sp, type, g, r) {
  var Lr = s.lin, ch = s.chars[hp.c], keys = Object.keys(DS.TRAITS);
  var ya = { type: type, g: g, t: keys[Math.floor(r() * keys.length) % keys.length], v: Math.floor(r() * 4), sx: r() < 0.5 ? 'm' : 'f' };
  ya.n = DS.knKid ? DS.knKid(s, hp, sp, ya.sx, r) : DS.pickMercName(s, r);      // 2.25.0: 아버지의 성 · 성별에 맞는 이름
  var qk = DS.rollQuirk ? DS.rollQuirk(type, r) : null; if (qk) ya.q = qk;
  var C = DS.AGE_CMD.life, ls = C[0] + Math.floor(r() * (C[1] - C[0] + 1)); if (r() < DS.AGE_BONUS.p) ls += Math.round(-DS.AGE_BONUS.mean * Math.log(1 - Math.min(0.999999, r())));      // ㉒
  return { ya: ya, by: cal(s).t, ls: ls };      // 4.0: 대장의 아이는 종류와 무관하게 사람 수명으로 태어난다 (돌 정령·해골 병사 가주가 세대교체를 멎게 하지 않게)
};
function grow(s, at, evs) {
  var P = s.lin && s.lin.P; if (!P) return;
  Object.keys(P).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) {
    var p = P[k]; if (!p || p.st !== 'young' || !p.ya) return;
    if (DS.ageOf(s, p) < DS.AGE.adult) return;
    var hc = p.hx && s.chars[p.hx] && DS.CLASSES[s.chars[p.hx].cls] ? s.chars[p.hx] : null, sb = !!p.hx;      // 2.2.1: 옛 맹주 가문의 아이(P.hx)는 새 맹주를 따르지 않고 막사로 (그 가문의 병과)
    if (sb && DS.barFull && DS.barFull(s)) { var y0 = p.ya; p.m = 0; p.type = y0.type; p.g = y0.g; p.n = y0.n; delete p.ya; delete p.wait; p.st = 'gone'; logE(s, 'gone', p.id); var fn = DS.snName ? DS.snName(p.sn, p.n) : p.n || ''; s.news = (Array.isArray(s.news) ? s.news : []).concat(['막사가 가득 차(' + DS.MERC_MAX + '명) ' + fn + DS.josa1(fn, '이가') + ' 성년이 되었지만 막사에 들지 못하고 떠났다. 가계도에는 남는다.']); return; }      // 막사가 가득: 가계도에만 남는다
    var y = p.ya, m = DS.addMerc(s, y.type, y.g, sb ? 0 : s.hero);
    if (sb) { m.sb = 1; m.nc = hc && DS.houseCls ? DS.houseCls(hc) : ''; if (!m.nc) { delete m.nc; if (DS.sbNc) DS.sbNc(s, m, null); } }
    else m.kn = 1;
    m.L = DS.kidL ? DS.kidL(s) : 1; m.exp = 0;      // 2.2.0: 아이는 낮은 레벨로 맹주 가문의 가문원이 되어 함께 싸운다 (빈 가문의 가주로 보낼 수 있다)
    m.n = y.n; m.sx = y.sx; m.sn = p.sn; if (p.ttl) m.ttl = p.ttl; m.t = y.t; m.v = y.v; if (y.q) m.q = y.q; else delete m.q;
    m.by = p.by; m.ls = p.ls; m.pid = p.id; if (p.pot != null) m.pot = p.pot;      // ⑭-4 잠재력
    p.st = 'live'; p.m = m.id; p.type = y.type; p.g = y.g; p.n = y.n; delete p.ya; delete p.wait;
    var ax = { full: DS.snName ? DS.snName(p.sn, p.n) : (p.sn || '') + (p.n || '') }; if (sb) ax.sb = 1;
    var ev = logE(s, 'adult', p.id, 0, ax);      // 호(「민규 2세」)만으로는 형제가 구분되지 않아 성이름을 함께
    evs.push({ t: 'adult', a: p.id, mid: m.id, sb: sb ? 1 : 0, ev: ev });
  });
  if (DS.surSync) DS.surSync(s);      // 2.15.1: 어른이 되어 가문원(또는 막사)이 된 아이의 성
}
function logE(s, t, a, b, x) {
  var e = { t: t, s: scnN(s), tm: Math.round(s.time || 0), a: a || 0 }; if (b) e.b = b; if (x) e.x = x;
  var lg = s.lin.log; lg.push(e); if (lg.length > 300) lg.splice(0, lg.length - 300);
  return e;
}



DS.ageCheck = function (s, at) {
  var evs = []; if (!s || !s.chars) return evs;
  cal(s);
  if (s.lin && DS.linBirthYear) evs = evs.concat(DS.linBirthYear(s));      // ⑲ 해마다 출생 굴림 (싸움이 없는 때만 — ageCheck 를 부르는 자리)
  if (s.lin) grow(s, at, evs);
  DS.charList(s).forEach(function (ch) {
    if (ch.vac || ch.down || ch.by == null) return;
    var a = DS.ageOf(s, ch), st = DS.ageStage(s, ch);
    var p = DS.linOf ? DS.linOf(s, ch) : null, wv = ch.ls && a < ch.ls ? warnEv(s, ch, a) : 0;
    if (st === 'elder' && !ch.eld) { ch.eld = 1; evs.push({ t: 'elder', ch: ch.id, a: p ? p.id : 0, left: wv ? wv.left : ch.ls - a, w: wv ? wv.w : DS.AGE.elder, ev: p ? logE(s, 'elder', p.id) : null }); }
    else if (wv && wv.again) evs.push({ t: 'elder', ch: ch.id, a: p ? p.id : 0, left: wv.left, w: wv.w, again: 1 });      // 2.10.1: 남은 해 5 · 3 · 1
    if (ch.ls && a >= ch.ls) { ch.down = true; ch.nat = 1; }
  });
  s.mercs.slice().forEach(function (m) {
    if (m.by == null) return;
    var a = DS.ageOf(s, m), st = DS.ageStage(s, m), p = m.pid && s.lin && s.lin.P[m.pid];
    var wm = m.ls && a < m.ls ? warnEv(s, m, a) : 0, inLin = !!(p && p.m === m.id), mine = inLin || !!(m.h || m.o);      // 2.10.1: 가계도에 없어도 가주 · 가문원이면 알린다 (막사의 사람은 꼬리표만)
    if (st === 'elder' && !m.eld) { m.eld = 1; if (mine) evs.push({ t: 'elder', mid: m.id, a: inLin ? p.id : 0, left: wm ? wm.left : m.ls - a, w: wm ? wm.w : DS.AGE.elder, ev: inLin ? logE(s, 'elder', p.id) : null }); }
    else if (wm && wm.again && mine) evs.push({ t: 'elder', mid: m.id, a: inLin ? p.id : 0, left: wm.left, w: wm.w, again: 1 });      // 2.10.1: 남은 해 5 · 3 · 1
    if (!(m.ls && a >= m.ls)) return;
    var name = (DS.mercCall ? DS.mercCall(m) : '') || m.n || '', kind = DS.mercKind(m), word = (DS.AGE_KIND[m.type] || {}).word || NAT;
    var lost = DS.loseMerc(s, m.id); if (!lost) return;
    var f = DS.fallenRecord ? DS.fallenRecord(lost, at || '') : { n: lost.n, type: lost.type, g: lost.g, at: at || '' };
    f.why = word; f.age = a;
    s.fallen = DS.fallenTrim ? DS.fallenTrim((s.fallen || []).concat([f])) : (s.fallen || []).concat([f]).slice(-30);
    var le = DS.linMercDied ? DS.linMercDied(s, lost, at, NAT) : [];
    if (le.length) { le.forEach(function (e) { if (e.t === 'death') e.nat = 1; }); evs = evs.concat(le); }
    else evs.push({ t: 'mnat', mid: lost.id, name: name, kind: kind, age: a, text: name + '(' + kind + ')' + '이(가) ' + a + '살에 ' + ((DS.AGE_KIND[lost.type] || {}).say || '천수를 누리고 눈을 감았다') });
  });
  return evs;
};

DS.ageSettle = function (s, at) {
  if (!DS.linSettle) return [];
  var hold = DS.charList(s).filter(function (c) { return c.down && !c.vac && !c.nat; });
  if (!DS.charList(s).some(function (c) { return c.nat && c.down && !c.vac; })) return [];
  hold.forEach(function (c) { c.down = false; });
  try { return DS.linSettle(s, at); } finally { hold.forEach(function (c) { c.down = true; }); }
};
DS.ageGrow = function (s) { var evs = []; if (s && s.lin) grow(s, '', evs); return evs; };


var settle0 = DS.linSettle;
if (settle0) DS.linSettle = function (s, at) {
  var keep = {};
  DS.charList(s).forEach(function (ch) { if (ch.down && !ch.vac) keep[ch.id] = { by: ch.by, ls: ch.ls, age: DS.ageOf(s, ch), nat: !!ch.nat }; });
  var evs = settle0(s, at), P = s.lin.P;
  DS.charList(s).forEach(function (ch) {
    var k = keep[ch.id]; if (!k || !ch.vac) return;
    var p = P[ch.vac.pid]; if (p) { p.by = k.by; p.ls = k.ls; p.age = k.age; if (k.nat && p.d) { p.d.why = NAT; } }
    if (k.nat) { evs.forEach(function (e) { if (e.t === 'death' && e.ch === ch.id) { e.nat = 1; if (e.ev && e.ev.x) e.ev.x.why = NAT; } }); var lg = s.lin.log; for (var i = lg.length - 1; i >= 0; i--) if (lg[i].t === 'death' && lg[i].a === ch.vac.pid) { lg[i].x = lg[i].x || {}; lg[i].x.why = NAT; break; } }
    delete ch.nat; delete ch.eld;
  });
  return evs;
};
var md0 = DS.linMercDied;
if (md0) DS.linMercDied = function (s, m, at, why) {
  var a = DS.ageOf(s, m), evs = md0(s, m, at, why), P = s.lin.P;
  evs.forEach(function (e) { if (e.t === 'death' && P[e.a]) { P[e.a].by = m.by; P[e.a].ls = m.ls; P[e.a].age = a; } });
  return evs;
};


DS.ageHeadLs = function (s, e, pid, cap) {      // ⑳ 상한 72 (cap 을 주면 그 값 — 옛 저장의 이미 앉은 가주는 3.3.0 의 90 으로 한 번만)
  cap = cap || DS.HEAD_LS;
  if (!e || !cap || !(+e.ls > cap)) return e ? e.ls : null;      // ㉒ 상한 없음 (cap 을 줄 때만 — 옛 3.3.0 규칙)
  var lo = cap === 90 ? 64 : DS.AGE_CMD.life[0], id = pid || e.pid || e.id || 0, a = DS.ageOf(s, e), ls = lo + Math.floor(hsh(id, 921, 31) * (cap - lo + 1));
  if (a != null && a >= ls) ls = a + 10 + Math.floor(hsh(id, 923, 37) * 11);
  return ls;
};
var succ0 = DS.linSucceed;
if (succ0) DS.linSucceed = function (s, chId, pick, opt) {
  var evs = succ0(s, chId, pick, opt); if (!evs) return evs;
  var ch = s.chars[s.hero]; if (!ch) return evs;      // 4.0: 이은 이의 나이·수명은 linSucceed 가 그 부대원에게서 옮겨 놓았다 (⑬ 이면 대장 깃발이 바뀌었다)
  if (ch.by == null || !(+ch.ls > 0)) DS.ageNew(s, ch, 'cmd');
  ch.ls = DS.ageHeadLs(s, ch, ch.pid); ch.lsc = 1;      // 가주 수명 상한 (사람 범위)
  if (DS.ageStage(s, ch) === 'elder') { ch.eld = 1; var a0 = DS.ageOf(s, ch); ch.eldW = a0 != null && ch.ls > a0 ? warnAt(ch.ls - a0) || DS.AGE.elder : DS.AGE.elder; } else { delete ch.eld; delete ch.eldW; }      // 2.10.1: 이은 이가 이미 노년이면 지금 단계는 알린 것으로 (다음 문턱부터)
  var p = ch.pid && s.lin.P[ch.pid]; if (p) { p.by = ch.by; p.ls = ch.ls; }
  return evs;
};

var heirs0 = DS.linHeirs;
if (heirs0) DS.linHeirs = function (s, chId) {
  return (heirs0(s, chId) || []).map(function (h) {
    var m = h.mid != null ? merc(s, h.mid) : null;
    if (m) { var L = DS.ageLife(s, m); h.age = L.age; h.ls = L.ls; h.left = L.left; h.stage = L.stage; h.word = L.word;
      if (chId === s.hero && DS.HEAD_LS && m.ls > DS.HEAD_LS) { h.ls = DS.ageHeadLs(s, m, m.pid); h.left = L.age != null ? Math.max(0, h.ls - L.age) : null; h.lsc = 1; } }      // 3.3.0: 가주 자리 후보는 상한을 적용한 값으로 (꼬리표와 이은 뒤가 같은 값을 본다)
    else if (h.young && h.pid && s.lin && s.lin.P[h.pid]) { var yp = s.lin.P[h.pid]; h.age = DS.ageOf(s, yp); h.ls = yp.ls || null; h.left = h.age != null && yp.ls ? Math.max(0, yp.ls - h.age) : null; h.stage = 'young'; }
    else if (h.kind === 'kin' || h.kind === 'pull') { h.age = null; h.ageRange = [DS.AGE_CMD.start[0], DS.AGE_CMD.start[1]]; h.ls = null; h.left = null; h.stage = 'adult'; }
    return h;
  });
};


var ac0 = DS.addChar;
DS.addChar = function (s, cls, L, name) { var ch = ac0(s, cls, L, name); if (ch && ch.by == null && (ch.id === s.hero || (!s.hero && !Object.keys(s.chars).some(function (k) { return +k !== ch.id; })))) DS.ageNew(s, ch, 'hero'); return ch; };      // 4.0: 나이는 사람의 것 — 깃발 줄은 대장 줄만
var am0 = DS.addMerc;
DS.addMerc = function (s, type, g, owner) { var m = am0(s, type, g, owner); if (m && m.by == null) DS.ageNew(s, m, 'merc'); return m; };

var cs0 = DS.cmdSpec;
DS.cmdSpec = function (ch, hero, who) { var u = cs0(ch, hero, who), e = hero || !who ? ch : who; if (e && e.eld) { u.atk = Math.round(u.atk * DS.AGE.elderMul); u.mag = Math.round(u.mag * DS.AGE.elderMul); } return u; };      // 4.0: 노년은 사람의 것 (든 사람에게서 읽는다)
var ms0 = DS.mercSpec;
DS.mercSpec = function (ch, m) { var u = ms0(ch, m); if (m && m.eld) { u.atk = Math.round(u.atk * DS.AGE.elderMul); u.mag = Math.round(u.mag * DS.AGE.elderMul); } return u; };


DS.ageFix = function (s) {
  if (!s || !s.chars) return s;
  var c = cal(s); c.t = isFinite(+c.t) ? Math.max(0, Math.min(6e8, +c.t)) : Math.max(0, +s.time || 0);      // r8 (tech 8): 깨진 달력(±1e308·음수)이 「-1.67e+305년 undefined」로 새던 것
  var fix = function (e, kind) {
    if (e.by != null && isFinite(+e.by) && +e.ls > 0) { e.by = +e.by; e.ls = Math.round(+e.ls); return; }
    DS.ageNew(s, e, kind, c.t);
    if (kind === 'merc' && e.ttl) { e.by = c.t - (15 + Math.floor(hsh(e.id, 51, 7) * 6)) * Y(); }      // 3.0.0 의 자식(이미 막사에서 싸우던 이)은 성년으로
  };
  DS.charList(s).forEach(function (ch) { if (ch.id !== s.hero && ch.pid == null && ch.by == null && ch.hp == null && ch.name == null) return;      // 4.0: 새 모양 깃발 줄에는 나이가 없다 (옛 줄은 DS.bnFix 가 사람 줄로 옮기기 전에 채운다)
    fix(ch, ch.id === s.hero ? 'hero' : 'cmd'); if (ch.eld && DS.ageStage(s, ch) !== 'elder') delete ch.eld; if (ch.eldW && DS.ageStage(s, ch) !== 'elder') delete ch.eldW; if (ch.nat && !ch.down) delete ch.nat;
    if (ch.id === s.hero && !ch.lsc && !ch.vac) { ch.ls = DS.ageHeadLs(s, ch, ch.pid, 90); ch.lsc = 1; } });      // ⑳ 이미 앉은 가주의 정해진 수명은 3.3.0 규칙(90) 그대로 — 72 는 대장이 되는 순간부터      // 3.3.0: 가주 수명 상한을 한 번 (깃발 자리 아홉은 손대지 않는다 — 4.0 으로)
  (s.mercs || []).forEach(function (m) { fix(m, 'merc'); if (m.eld && DS.ageStage(s, m) !== 'elder') delete m.eld; if (m.eldW && DS.ageStage(s, m) !== 'elder') delete m.eldW; });
  var P = s.lin && s.lin.P;
  if (P) for (var k in P) {
    var p = P[k], e = p.st === 'live' ? (p.c ? s.chars[p.c] : p.m ? merc(s, p.m) : null) : null;
    if (e) { p.by = e.by; p.ls = e.ls; }
    if (p.st === 'young' && (!p.ya || typeof p.ya !== 'object' || !DS.MERCS[p.ya.type] || !isFinite(+p.by))) { p.st = 'gone'; delete p.ya; }      // 깨진 미성년 기록
    if (p.age != null && !(p.age >= 0)) delete p.age;
  }
  return s;
};
var ns0 = DS.newSave;
DS.newSave = function (name, cls) { var s = ns0(name, cls); cal(s).t = 0; DS.ageFix(s); var h = s.chars[s.hero]; if (h) DS.ageNew(s, h, 'hero', 0); s.mercs.forEach(function (m) { DS.ageNew(s, m, 'merc', 0); }); return s; };
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';





DS.BN = { slope: 1, cap: 20, grade: [0, 0, 1, 2, 4, 6], gmul: [1, 0.85, 0.95, 1.05, 1.2, 1.42], bench: 2, retro: 10, retroCap: 300, cmdK: 1, kinK: 1, meritK: 2 };      // 2.2.0: cmdK = 깃발 유닛(가주·맹주)의 본디 힘 배율 · kinK = 가문원 배율 (2.2.0 「소수 정예」는 없앴다 — 싸우는 가문 수와 힘은 상관없다)다 (가솔이 맡던 몫 — 한 가문이면 +solo, soloN 이상이면 0) · nK = 지금 싸우는 가문 수 (DS.partySync 가 적는다) · meritK = 시나리오 승리 공훈에서 가주 몫 (가솔이 나눠 받던 몫까지 — 들판 기습·현상금도 가문마다 두 몫)

DS.CAST_KIND = { inf: 'm_sword', cav: 'm_lancer', fly: 'm_lancer', mar: 'm_pike', pike: 'm_pike', arc: 'm_archer', cle: 'm_sister', mon: 'm_templar', mag: 'm_sister', sha: 'm_templar', bm: 'm_sword', tm: 'm_pike', mm: 'm_templar' };

DS.CAST_TRAIT = { inf: 'guard', cav: 'brave', fly: 'swift', mar: 'tough', pike: 'guard', arc: 'deadeye', cle: 'ward', mon: 'tough', mag: 'keen', sha: 'survivor', bm: 'guard', tm: 'deadeye', mm: 'keen' };

DS.HERO_TRAIT = { fly: 'survivor' };
DS.heroTrait = function (cls) { return (DS.HERO_TRAIT && DS.HERO_TRAIT[cls]) || DS.CAST_TRAIT[cls] || 'guard'; };
DS.CAST_SX = { cav: 'm' };      // 성별이 이야기에 걸리는 이 (16번 「형님」). 나머지는 번호 해시 — 글팀이 확정하면 이 표만 채운다
DS.CAST_G = 3;      // 아홉·1세 대장의 등급: 희귀

function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function hsh(a, b, c) { return DS.hash2(a | 0, b | 0, c | 0); }
function mercOf(s, id) { var ms = s.mercs || []; for (var i = 0; i < ms.length; i++) if (ms[i].id === id) return ms[i]; return null; }
function scnN(s) { return Object.keys(s.cleared || {}).length; }
function heroId(s) { return s && s.chars && own(s.chars, s.hero) ? +s.hero : 0; }



DS.bearer = function (s, ch, noSync) {      // r42: 찾을 때마다 가문 줄의 레벨을 가주의 개인 레벨에 맞춘다 (noSync = 맞추지 않는다 — DS.pSync 안에서)
  if (!s || !ch || !s.chars) return null;
  var b = null;
  if (ch.id === heroId(s)) { if (!ch.vac && ch.ps && !ch.ps.ul && DS.heroUlt) DS.heroUlt(s); b = ch.vac ? null : (ch.ps || null); }      // r38: 깨어난 맹주의 타고난 필살기를 사람 줄에 적어 둔다 (싸움 사양이 ps.ul 을 읽는다)
  else { var ms = s.mercs || []; for (var i = 0; i < ms.length; i++) if (ms[i].h && ms[i].o === ch.id) { b = ms[i]; break; } }
  if (!noSync && s.chars[ch.id] === ch && DS.pSyncRow) DS.pSyncRow(ch, b, !b && ch.id !== heroId(s));      // 2.2.0: 빈 가문은 레벨·단을 잃는다
  return b;
};
DS.bearerOf = function (s, chId) { return DS.bearer(s, s.chars[chId]); };
DS.bearsFlag = function (s, m) { return m && m.h && m.o && s.chars[m.o] && m.o !== heroId(s) ? s.chars[m.o] : null; };      // 이 부대원이 든 깃발 (없으면 null)
DS.flagName = function (cls) { var C = DS.CLASSES[cls]; if (!C) return '깃발'; return C.master ? ((DS.FAMILY[C.fam] || {}).name || C.name + ' 깃발') : C.name + ' 깃발'; };

DS.bearerName = function (s, ch) {
  if (!ch) return '';
  if (ch.id === heroId(s)) return ch.vac ? '' : (ch.name || s.name || '');
  var b = DS.bearer(s, ch); return b ? (b.ttl || b.n || '') : '';
};


function houseFor(who, ch) { if (ch) return ch; var s = DS.G && DS.G.save; return s && DS.whoHouse ? DS.whoHouse(s, who) : null; }
DS.bnMerit = function (who, ch) { var h = houseFor(who, ch); return who && h && DS.hPct ? DS.hPct(h) : 0; };
DS.bnGMul = function (who) { if (!who || who.g === 0) return 1; return DS.BN.gmul[Math.max(1, Math.min(5, Math.round(+who.g || 3)))] || 1; };      // r44: 등급 배율 (등급 칸이 없으면 희귀 · g 0 = 배율 1 — 내역 표가 공훈 줄을 떼어 볼 때)
DS.bnGrade = function (who) { return who ? Math.round((DS.bnGMul(who) - 1) * 100) : 0; };      // 등급 몫 (%, 화면 글) — 일반 −15 · 고급 −5 · 희귀 +5 · 영웅 +20 · 전설 +42
DS.bnHeroGMul = function (who) { return Math.max(DS.bnGMul(who), DS.BN.gmul[DS.CAST_G || 3] || 1); };      // r44: 맹주 자리는 희귀(1세 맹주의 고정 등급)보다 낮게 치지 않는다 — 낮은 등급의 후계가 앉아도 맹주 가문이 무너지지 않게. 더 높으면 그대로
DS.bnK = function (who, ch, hero) { return who ? (1 + DS.bnMerit(who, ch) / 100) * (hero ? DS.bnHeroGMul(who) : DS.bnGMul(who)) : 1; };      // 얹힘 배율 = (1 + 공훈 %) × 등급 배율
DS.bnPct = function (who, ch) { return who ? Math.round((DS.bnK(who, ch) - 1) * 100) : 0; };
DS.pctTxt = function (n) { n = Math.round(+n || 0); return (n < 0 ? '−' : '+') + Math.abs(n) + '%'; };



var cs0 = DS.cmdSpec;
function withL(ch, L) { var c = {}; for (var k in ch) if (own(ch, k)) c[k] = ch[k]; c.L = L; return c; }
DS.cmdSpec = function (ch, hero, who) {
  var u = cs0(who && who.L != null && DS.pL(who) !== ch.L ? withL(ch, DS.pL(who)) : ch, hero, who);      // r42: 깃발 유닛은 든 사람의 개인 레벨로
  if (!who) return u;
  var k = DS.bnK(who, ch, hero), T = (who.t && DS.TRAITS[who.t]) || {}, k0 = k;
  k *= DS.BN.cmdK || 1;      // 2.2.0: 가주 본디 힘 (화면의 얹힘 % 는 k0 — 공훈·등급 몫만)
  var hp = Math.max(1, Math.round(u.mhp * k * (T.hp || 1)));
  u.hp = u.mhp = hp;
  u.atk = Math.round(u.atk * k * (T.at || 1)); u.mag = Math.round(u.mag * k * (T.at || 1));
  u.def = Math.round(u.def * k * (T.def || 1)); u.res = Math.round(u.res * k * (T.res || 1));
  if (T.spd) u.spd = u.spd * T.spd;
  if (T.crit) u.crit = (u.crit || 0.06) + T.crit;
  if (who.t === 'survivor') u.survX = true;      // 구사일생: 깃발 유닛에 이미 걸리는 길(장비 효과 survX)을 켠다
  else if ((who.t === 'brave' || who.t === 'medic') && !u.trait) u.trait = who.t;      // 엔진이 읽는 특성 (응급 처치는 물러난 유닛에게만 — 깃발 유닛에서는 저절로 일어나지 않는다)
  if (!hero && who.type && DS.MERCS[who.type] && !DS.bnNative(ch.cls, who)) bnShape(u, ch.cls, who);      // r27: 태생이 다른 가주 — 제 몸의 능력치로 가문의 기술을 쓴다
  if (!hero) {
    var nm = who.ttl || who.n; if (nm) u.name = nm; u.bear = who.id || 0; u.nat = who.type && DS.MERCS[who.type] ? (DS.bnNative(ch.cls, who) ? 1 : 0) : 1;
    var bl = DS.bearerLook(who);      // r27: 가주는 제 모습 그대로 — 생김새는 든 사람(부대원)의 것, 능력·기술은 가문(병과)의 것
    if (bl && DS.pL(who) > 70 && DS.RISE_OF && DS.RISE_OF[ch.cls]) { bl = null; u.sx = u.sx || who.sx || ''; }      // 2.2.9: 8단부터는 가문 윗길의 모습 (look = [병과, 단] — DS.lookName 이 윗길로)
    if (bl) { u.look = bl.look; u.sprite = bl.sprite; u.pal = bl.pal; u.big = bl.big; u.plook = 1; }
  }
  u.bpct = Math.round((k0 - 1) * 100);
  if (DS.ultSpec) DS.ultSpec(u, who, hero, true);      // r32 필살기 · r36: 맹주만 · r38: 맹주가 타고난 것(ch.ps.ul — 깨어난 뒤에 적힌다)
  return u;
};
(DS.UNIT_KEYS = DS.UNIT_KEYS || []).push('bpct', 'sprite', 'pal', 'big', 'plook', 'nat', 'mv', 'mt', 'rng', 'atkKind', 'dtype', 'kind', 'tags');






DS.BN.miss = 0.9; DS.BN.clamp = [0.75, 1.25];
DS.bnNative = function (cls, who) {
  if (!who || !who.type || !DS.CLASSES[cls]) return true;
  var wc = who.cast || who.nc;      // 2.2.0: nc = 받은 가문 병과 (모집한 영웅 · 가문을 맡은 아이) — 아홉 집처럼 제 집으로 친다
  if (wc) { var C = DS.CLASSES[cls], F = C.fam && DS.FAMILY[C.fam]; if (wc === cls || (C.master && F && F.members.indexOf(wc) >= 0)) return true; }
  return DS.mercTypes(cls).indexOf(who.type) >= 0;
};

DS.nativeName = function (who) {
  if (!who) return '';
  var wc = who.cast || who.nc; if (wc && DS.CLASSES[wc]) return DS.CLASSES[wc].name;
  var out = []; Object.keys(DS.CLASSES).forEach(function (k) { var C = DS.CLASSES[k]; if (!C.master && DS.mercTypes(k).indexOf(who.type) >= 0) out.push(C.name); });
  return out.join('·') || (DS.MERCS[who.type] ? DS.MERCS[who.type].name : '');
};
function bnShape(u, cls, who) {
  var M = DS.MERCS[who.type], R = DS.MERCS[DS.baseMercTypes(cls)[0]] || M, B = DS.BN, k = B.miss;
  function r(a, b) { return Math.max(B.clamp[0], Math.min(B.clamp[1], (a || 1) / (b || 1))); }
  var am = (M.hp + M.at + M.df) / 3, ar = (R.hp + R.at + R.df) / 3;      // 결만 옮긴다: 세 칸의 평균으로 나눠 「몸집」(큰 용병·센 종류)은 빼고 비율만
  var rh = r(M.hp / am, R.hp / ar) * k, ra = r(M.at / am, R.at / ar) * k, rd = r(M.df / am, R.df / ar) * k;
  u.hp = u.mhp = Math.max(1, Math.round(u.mhp * rh));
  u.atk = Math.round(u.atk * ra); u.mag = Math.round(u.mag * ra); u.def = Math.round(u.def * rd); u.res = Math.round(u.res * rd);
  u.spd = u.spd * r(M.spd, R.spd);
  u.mv = M.mv; u.mt = M.mt; u.rng = M.rng.slice(); u.atkKind = M.atk; u.dtype = M.dtype; u.kind = M.kind;
  u.tags = (u.tags || []).filter(function (t) { return t !== 'fly'; }).concat(M.tags || []);
}

DS.bearerLook = function (who) {
  var M = who && who.type && DS.MERCS && DS.MERCS[who.type]; if (!M) return null;
  return M.big ? { look: null, sprite: M.sprite || null, pal: M.pal || null, big: true } : { look: [who.type, who.g || 1, who.v || 0], sprite: null, pal: null, big: false };
};


DS.kidOf = function (s, m) { var P = s && s.lin && s.lin.P, q = m && m.pid && P ? P[m.pid] : null; return q && q.m === m.id && q.hb && !q.ad && !q.hx ? q : null; };      // 2.2.1: 옛 맹주 가문 사람(P.hx)은 지금 맹주의 핏줄이 아니다








DS.nfGive = function (m) { if (!m || m.cast || m.nfd || DS.RN_OFF !== false) return false;      // 2.25.0: 무료 개명도 없다
   m.nfd = 1; m.nf = 1; return true; };
DS.handWhy = function (s, chId, m, opt) {
  var ch = s && s.chars && s.chars[chId], where = (opt && opt.where) || 'town';
  if (!ch) return '가문이 없다';
  if (where === 'battle') return '싸우는 중에는 못 바꾼다';
  if (+chId === heroId(s)) return '맹주 가문의 가주는 맹주다';
  if (!m) return '찾을 수 없다';
  if (m.h) return m.o === ch.id ? '이미 가주다' : '다른 가문의 가주다';
  if (DS.isSb(m)) return DS.sbFits(ch, m) ? '' : '병과가 다르다';
  if (m.o === heroId(s)) return DS.bearer(s, ch, 1) ? '가주가 있는 가문에는 보내지 않는다' : '';
  return '보낼 수 없는 사람이다';
};
DS.hand = function (s, chId, mid, opt) {
  opt = opt || {};
  var where = opt.where || 'town', ch = s && s.chars && s.chars[chId], no = function (w) { return { ok: false, why: w, out: 0, to: '' }; };
  if (!ch) return no('가문이 없다');
  if (!mid) return no('가주를 내리는 길은 없다. 막사의 사람과 자리를 바꾼다');
  var m = mercOf(s, +mid), why = DS.handWhy(s, chId, m, opt); if (why) return no(why);
  var cur = DS.bearer(s, ch, 1), field = where !== 'town', to = '';
  var hpM = m.hp == null ? 1 : m.hp, hpC = cur ? (cur.hp == null ? 1 : cur.hp) : 1;
  if (field && cur && hpM > hpC) m.hp = hpC;
  var kin = !DS.isSb(m);
  delete m.sb; m.o = ch.id; m.h = 1; ch.Ls = ch.L;      // 새 가주는 제 레벨 그대로 (따라잡기 없음)
  if (kin) { m.kn = 1; m.nc = DS.houseCls(ch); }      // 맹주 집 아이가 가문을 맡는다: 그 가문의 병과를 받는다
  if (cur) {
    delete cur.h;
    if (DS.lineOf && DS.lineOf(s, cur)) { cur.o = heroId(s); delete cur.sb; to = 'kin'; } else { DS.sbNc(s, cur, ch); cur.o = 0; cur.sb = 1; to = 'sb'; }      // 물러난 가주는 그 가문의 병과로 막사에
    if (field && hpC > hpM) cur.hp = hpM;
  }
  if (DS.mercTidy) DS.mercTidy(s);
  if (DS.pSync) DS.pSync(s);
  var nf = DS.nfGive(m);
  if (kin && s.lin && DS.linLogE) { var p = DS.linOf ? DS.linOf(s, m) : null; if (p) DS.linLogE(s, 'succ', p.id, 0, { ch: ch.id, house: DS.flagName(ch.cls, s), kin: 1 }); }
  return { ok: true, why: '', out: cur ? cur.id : 0, to: to, nf: nf };
};


DS.houseCls = function (ch) { var C = DS.CLASSES[ch.cls], F = C && C.master && DS.FAMILY[C.fam]; return F ? F.members[0] : ch.cls; };

DS.sbFits = function (ch, m) {
  if (!ch || !m || !DS.CLASSES[ch.cls]) return false;
  var wc = m.cast || m.nc, C = DS.CLASSES[ch.cls], F = C.fam && DS.FAMILY[C.fam];
  if (wc) return wc === ch.cls || !!(C.master && F && F.members.indexOf(wc) >= 0);
  return DS.bnNative(ch.cls, m);
};


DS.sbNc = function (s, m, ch) {
  if (!m || m.cast) return m && m.cast || '';
  if (m.nc && DS.CLASSES[m.nc] && !DS.CLASSES[m.nc].master) return m.nc;
  var C = ch && DS.CLASSES[ch.cls], F = C && C.master && DS.FAMILY[C.fam], list = ch ? (F ? F.members : [ch.cls]) : [], nc = '';
  list.forEach(function (k) { if (!nc && (DS.mercTypes(k).indexOf(m.type) >= 0 || DS.heroType(k) === m.type)) nc = k; });      // 그 병과의 영웅 종류(비병 → 랜서 …)도 맞는 것으로
  if (!nc) nc = DS.pNative(s, m);
  if (!DS.CLASSES[nc] || DS.CLASSES[nc].master) nc = (DS.FAMILY[(DS.CLASSES[nc] || {}).fam] || { members: ['inf'] }).members[0];
  m.nc = nc;
  return nc;
};

DS.sbHome = function (s, m) {
  if (!s || !s.chars || !m) return null; var hid = heroId(s), best = null;
  DS.charList(s).forEach(function (ch) { if (ch.id === hid || !DS.sbFits(ch, m)) return; if (!best || (DS.vacant(s, ch) && !DS.vacant(s, best))) best = ch; });
  return best;
};



DS.sbBest = function (s, chId) { return DS.sbOf(s, chId)[0] || null; };
DS.sbTick = function (s) {
  var out = []; if (!s || !s.chars) return out;
  DS.charList(s).forEach(function (ch) {
    if (!DS.vacant(s, ch)) return;
    var m = DS.sbBest(s, ch.id); if (!m) return;
    delete m.sb; m.o = ch.id; m.h = 1; ch.Ls = ch.L; DS.nfGive(m);
    var nm = m.ttl || m.n || '', house = DS.flagName(ch.cls, s);
    if (s.lin && DS.linOf && DS.linLogE) { var p = DS.linOf(s, m) || (DS.linMkP ? (function () { var q = DS.linMkP(s, { k: 'm', sn: m.sn, n: m.n, sx: m.sx, type: m.type, g: m.g, m: m.id, gv: 1 }); if (m.by != null) { q.by = m.by; q.ls = m.ls; } m.pid = q.id; return q; })() : null); if (p) DS.linLogE(s, 'succ', p.id, 0, { ch: ch.id, house: house, sb: 1 }); }
    out.push({ t: 'sbSeat', ch: ch.id, mid: m.id, text: nm + DS.josa1(nm, '이가') + ' 막사에서 나와 ' + house + '을 맡았다.' });
  });
  if (out.length) { if (DS.mercTidy) DS.mercTidy(s); if (DS.pSync) DS.pSync(s); }
  return out;
};

DS.bnEmpty = function (s) { return DS.charList(s).filter(function (ch) { return DS.vacant(s, ch) && !DS.sbOf(s, ch.id).length; }).map(function (ch) { return ch.id; }); };


var fr0 = DS.fallenRecord;
if (fr0) DS.fallenRecord = function (m, at) { var f = fr0(m, at); if (m && m.h && m.o) f.f = m.o; if (m && m.cast) f.cast = m.cast; return f; };



DS.castFlag = function (s, key) {
  var C = DS.CLASSES[key], F = C && DS.FAMILY[C.fam], hit = null, mst = null;
  DS.charList(s).forEach(function (c) { if (c.cls === key) hit = c; else if (F && c.cls === F.master) mst = c; });
  return hit || mst || null;
};
DS.castTag = function (m) { return m && m.cast && m.hd ? DS.castHouse(m.cast) + ' ' + m.hd + '대' : ''; };      // 「센주 가문 2대」 (옛 저장의 아홉 집 2대)
DS.josa1 = function (w, pair) { var c = String(w).charCodeAt(String(w).length - 1), has = c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 > 0; return has ? pair[0] : pair[1]; };
function houseSn(s, ch) { var C = DS.CLASSES[ch.cls]; return (DS.LIN_HOUSE && DS.LIN_HOUSE[ch.cls]) || (C && C.fam && DS.FAMILY[C.fam] && DS.LIN_HOUSE && DS.LIN_HOUSE[DS.FAMILY[C.fam].members[0]]) || '로저스'; }

DS.migSucc = function (s) {
  var Lr = s && s.lin; if (!Lr) return 0;
  var n = 0, hw = Lr.hw && typeof Lr.hw === 'object' && !Array.isArray(Lr.hw) ? Lr.hw : {}, c2 = Lr.c2 && typeof Lr.c2 === 'object' && !Array.isArray(Lr.c2) ? Lr.c2 : {};
  Object.keys(c2).forEach(function (key) { var w = c2[key], f = DS.castFlag(s, key); if (f && w && typeof w === 'object' && !hw[f.id]) hw[f.id] = { pre: w.pre || f.L, type: w.type, g: w.g, gen: w.gen, pid: w.pid }; });
  Object.keys(hw).forEach(function (k) {
    var w = hw[k], ch = s.chars[+k];
    if (!ch || ch.id === heroId(s) || DS.bearer(s, ch, 1) || !w || typeof w !== 'object') return;
    var id = s.mnid++, Y = (DS.AGE && DS.AGE.year) || 600, t = (s.cal && s.cal.t) || 0, keys = Object.keys(DS.TRAITS), g = Math.max(1, Math.min(5, Math.round(+w.g || 2))), type = DS.MERCS[w.type] ? w.type : DS.heroType(ch.cls);
    var hsx = hsh(id, 417, 7) < 0.5 ? 'm' : 'f', hn = 0, b0 = DS.recruitL ? DS.recruitL(s, g) : 1, nm = DS.pickMercName ? DS.pickMercName(s, function () { return hsh(id, 411 + 2 * hn++, 3); }, hsx) : '이음';
    var m = { id: id, type: type, g: g, o: ch.id, h: 1, hp: 1, n: nm, v: Math.floor(hsh(id, 413, 3) * 4) % 4, t: keys[Math.floor(hsh(id, 415, 5) * keys.length) % keys.length], L: DS.heirLOf ? DS.heirLOf(b0, w.pre, DS.heirShare('house', ch)) : b0, exp: 0, k: 0, b: 0,
      sn: houseSn(s, ch), sx: hsh(id, 417, 7) < 0.5 ? 'm' : 'f', lk: 1, hk: ch.id, hd: Math.max(2, +w.gen || 2), nc: DS.CLASSES[ch.cls].master ? DS.FAMILY[DS.CLASSES[ch.cls].fam].members[0] : ch.cls };
    if (DS.AGE) { m.by = t - (17 + Math.floor(hsh(id, 419, 9) * 6)) * Y; m.ls = DS.ageLsHuman(id, 421); }
    s.mercs.unshift(m); DS.nfGive(m);
    if (DS.linMkP) { var p = DS.linMkP(s, { k: 'm', sn: m.sn, n: nm, sx: m.sx, gen: m.hd, pa: [], type: m.type, g: m.g, m: m.id, gv: 1 }); p.hh = 1; if (m.by != null) { p.by = m.by; p.ls = m.ls; } m.pid = p.id; DS.linLogE(s, 'succ', p.id, +w.pid || 0, { ch: ch.id, hd: m.hd, house: DS.flagName(ch.cls, s) }); }
    n++;
  });
  delete Lr.hw; delete Lr.c2;
  return n;
};



DS.castJoin = function (s, key, ch) {
  if (!DS.CAST_NAME || !DS.CAST_NAME[key] || (s.mercs || []).some(function (x) { return x.cast === key; })) return null;
  if (DS.castHero && DS.castHero(s) === key) return null;      // r22: 그 사람은 이미 대장이다 — 두 번 오지 않는다
  var id = s.mnid++, m = { id: id, type: DS.CAST_KIND[key] || 'm_sword', g: DS.CAST_G, o: ch.id, h: 1, hp: 1, n: DS.CAST_NAME[key], v: Math.floor(hsh(ch.id, 441, 3) * 4) % 4, t: DS.CAST_TRAIT[key], L: ch.L, exp: 0, k: 0, b: 0,
    sn: (DS.LIN_HOUSE && DS.LIN_HOUSE[key]) || '로저스', sx: DS.CAST_SX[key] || (hsh(ch.id, 211, 7) < 0.5 ? 'm' : 'f'), lk: 1, cast: key };
  if (DS.ageNew && s.cal) DS.ageNew(s, m, 'cmd');
  s.mercs.unshift(m);
  if (s.lin && DS.linMkP) { var p = DS.linMkP(s, { k: 'm', sn: m.sn, n: m.n, sx: m.sx, type: m.type, g: m.g, m: m.id, gv: 1, cls: key }); p.cast = key; if (m.by != null) { p.by = m.by; p.ls = m.ls; } m.pid = p.id; }
  return m;
};




DS.oldPeople = function (raw) {
  var s = null; try { s = typeof raw === 'string' ? JSON.parse(raw) : JSON.parse(JSON.stringify(raw)); } catch (e) { s = null; }
  if (!s || typeof s !== 'object' || !s.chars || typeof s.chars !== 'object') return [];
  var P = (s.lin && s.lin.P) || {}, out = [], seen = {}, TR = DS.TRAITS, QK = DS.QUIRKS || {};
  function pidOf(x) { return x && x.pid && P[x.pid] ? +x.pid : 0; }
  function add(o, pid) { if (pid && seen[pid]) return; if (pid) seen[pid] = 1; o.key = o.src + ':' + (pid || o.id || out.length); if (!own(TR, o.t)) delete o.t; if (o.q && !own(QK, o.q)) delete o.q; o.g = o.g ? Math.max(1, Math.min(5, Math.round(+o.g))) : 0; o.sx = o.sx === 'f' ? 'f' : 'm'; o.n = String(o.n || '').slice(0, 8) || '이름 없는 이'; o.name = (o.ttl || DS.snName(o.sn, o.n)); out.push(o); }
  var hero = s.chars[s.hero];
  Object.keys(s.chars).forEach(function (id) {
    var c = s.chars[id]; if (!c || !DS.CLASSES[c.cls] || c.vac) return;
    var pid = pidOf(c), p = pid ? P[pid] : null, isH = c === hero;
    var n = isH ? (s.name || (p && p.n) || '맹주') : p && p.gv ? p.n : (DS.CAST_NAME && DS.CAST_NAME[c.cls]) || (p && p.n) || DS.tierName(c.cls, DS.tierOfL(+c.L || 1));
    var sn = isH ? ((s.lin && s.lin.sur) || '') : p && p.gv ? p.sn : (DS.LIN_HOUSE && DS.LIN_HOUSE[c.cls]) || (p && p.sn) || '';
    add({ src: isH ? 'hero' : 'cmd', id: +id, n: n, sn: sn, sx: c.sx || (p && p.sx), cls: c.cls, ttl: isH ? c.name || '' : '', g: 0, note: DS.CLASSES[c.cls].name + ' ' + (DS.tierOfL(+c.L || 1)) + '단' }, pid);
  });
  (Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) {
    if (!m || !DS.MERCS[m.type]) return; var pid = pidOf(m);
    add({ src: 'merc', id: m.id, n: m.n, sn: m.sn || '', sx: m.sx, type: m.type, g: m.g, t: m.t, q: m.q, v: m.v || 0, nk: m.nk, ttl: m.ttl || '', note: ((DS.GRADES[m.g] || {}).name || '') + ' ' + DS.MERCS[m.type].name }, pid);
  });
  Object.keys(P).forEach(function (k) {
    var p = P[k]; if (!p || p.st !== 'young' || !p.ya || !DS.MERCS[p.ya.type]) return;
    add({ src: 'young', n: p.ya.n || p.n, sn: p.sn || '', sx: p.ya.sx || p.sx, type: p.ya.type, g: p.ya.g, t: p.ya.t, q: p.ya.q, v: p.ya.v || 0, ttl: p.ttl || '', note: '아이' }, +k);
  });
  var RK = { hero: 0, cmd: 1, merc: 2, young: 3 };
  return out.map(function (o, i) { o._i = i; return o; }).sort(function (a, b) { return RK[a.src] - RK[b.src] || a._i - b._i; }).map(function (o) { delete o._i; return o; });
};

DS.oldCls = function (o) { if (!o || !o.cls || !DS.CLASSES[o.cls]) return null; var C = DS.CLASSES[o.cls]; return C.master ? DS.FAMILY[C.fam].members[0] : o.cls; };

DS.newFromOld = function (o, cls, from) {
  cls = cls || DS.oldCls(o) || 'inf';
  var s = DS.newSave(o.n || '맹주', cls), h = s.chars[s.hero], ps = h.ps;
  if (o.type && DS.MERCS[o.type]) ps.type = o.type;
  ps.g = o.g >= 1 && o.g <= 5 ? o.g : DS.CAST_G;
  if (o.t && DS.TRAITS[o.t]) ps.t = o.t;
  if (o.q && DS.QUIRKS && DS.QUIRKS[o.q] && DS.quirkFits(ps.type, o.q)) ps.q = o.q;
  ps.v = Math.max(0, Math.min(3, +o.v || 0)); if (o.nk) ps.nk = o.nk;
  h.sx = o.sx === 'f' ? 'f' : 'm';
  var p = h.pid && s.lin.P[h.pid]; if (p) p.sx = h.sx;
  if (o.sn && p) { var osn = Array.from(String(o.sn)).slice(0, 6).join(''); if (osn && osn !== p.sn) p.osn = osn; }      // 2.15.1: 성은 새 가문의 이름을 따른다 — 옛 시대의 성은 「옛 성」으로 남는다
  s.lin.from = { n: o.name || o.n, src: o.src, note: o.note || '', ver: from || '' };      // 가계도 머리: 「옛 시대에서 온 이름」
  return s;
};









var ROWK = ['name', 'pid', 'sx', 'by', 'ls', 'gr', 'eld', 'hp', 'down', 'vac', 'nat', 'cu', 'lsc', 'ps'];
function rowHasPerson(ch) { for (var i = 0; i < ROWK.length; i++) if (ch[ROWK[i]] !== undefined) return true; return false; }
function strip(ch) { if (ch.cu != null && +ch.cu > ch.L) ch.L = Math.min(DS.capL ? DS.capL(ch) : 100, Math.round(+ch.cu)); ROWK.forEach(function (k) { delete ch[k]; }); }
function headSet(s) {      // 대장 자리를 거친 사람 (연대기의 heir·kin 사슬 · into · 앉았던 자리 · 대장 집의 성으로 죽은 지휘관)
  var Lr = s.lin, P = Lr.P, out = {}, h = s.chars[s.hero], cur = h && h.pid && P[h.pid] ? h.pid : (h && h.vac ? h.vac.pid : 0), guard = 0, lg = Lr.log || [];
  function mark(id) { if (!id || out[id] || !P[id]) return false; out[id] = 1; var q = P[id]; (q.fu instanceof Array ? q.fu : []).forEach(function (f) { var y = P[f]; if (y && (y.cls === 'inf' || y.cls === 'mag' || y.sn === Lr.sur)) out[f] = 1; }); return true; }
  while (cur && guard++ < 400) {
    if (!mark(cur)) break;
    var prev = 0; for (var i = lg.length - 1; i >= 0; i--) { var e = lg[i]; if (e && (e.t === 'heir' || e.t === 'kin') && e.a === cur && e.b) { prev = e.b; break; } }
    cur = prev;
  }
  for (var k in P) { var q = P[k]; if (q.seat && q.seat === s.hero) mark(q.id); if (q.htl || q.hand) mark(q.id); if (q.k === 'c' && q.st !== 'live' && q.sn === Lr.sur && q.sn !== (DS.LIN_HOUSE[q.cls] || '')) mark(q.id); }
  return out;
}
function startS(s, p) { var lg = s.lin.log || []; for (var i = 0; i < lg.length; i++) { var e = lg[i]; if (e && e.a === p.id && (e.t === 'heir' || e.t === 'kin' || e.t === 'revive' || e.t === 'fuse')) return +e.s || 0; } return +p.born || 0; }
function retro(s, p) { var B = DS.BN; return Math.max(0, Math.min(B.retroCap, B.retro * (scnN(s) - startS(s, p)))); }
function hashName(id) { return DS.MERC_NAMES[Math.floor(hsh(id, 431, 3) * DS.MERC_NAMES.length) % DS.MERC_NAMES.length]; }
function hashTrait(id) { var keys = Object.keys(DS.TRAITS); return keys[Math.floor(hsh(id, 433, 5) * keys.length) % keys.length]; }
function isCast1(s, p, cls) { return !!p && (p.gen || 1) === 1 && !p.gv && !p.kin && !p.fu && !!(DS.CAST_NAME && DS.CAST_NAME[cls]) && !p.snap; }

function branchOf(s, p, cls, ch) {
  var P = s.lin.P, o = null;
  if (p.fu instanceof Array && p.fu.length) {      // 합일체: 수명을 준 이 = 묶인 P 가운데 by/ls 가 같은 이 → 없으면 fu 의 첫 번호
    var donor = null; p.fu.forEach(function (f) { var q = P[f]; if (!donor && q && q.by != null && q.by === p.by && q.ls === p.ls) donor = q; });
    donor = donor || P[p.fu[0]];
    if (donor && donor !== p) { o = branchOf(s, donor, donor.cls || cls, null); o.donor = donor.id; return o; }
  }
  if (p.snap && p.snap.type && DS.MERCS[p.snap.type]) {      // 용병이었다가 이은 후계
    var sn = p.snap; o = { n: p.n || hashName(p.id), sn: p.sn || '', type: sn.type, g: Math.max(1, Math.min(5, +sn.g || 2)), t: own(DS.TRAITS, sn.t) ? sn.t : hashTrait(p.id), v: +sn.v || 0, x: +sn.x || 0, k: +sn.k || 0, b: +sn.b || 0 };
    ['q', 'bk', 'sv', 's', 'nk', 'ttl', 'pk'].forEach(function (k) { if (sn[k] != null) o[k] = sn[k]; });
    if (o.q != null && !(DS.QUIRKS && own(DS.QUIRKS, o.q))) delete o.q;
    if (o.s != null && !own(DS.SKILLS, o.s)) delete o.s;
    return o;
  }
  if (isCast1(s, p, cls)) return { n: DS.CAST_NAME[cls], sn: DS.LIN_HOUSE[cls] || p.sn || '', type: DS.CAST_KIND[cls], g: DS.CAST_G, t: DS.CAST_TRAIT[cls], v: Math.floor(hsh(p.id, 437, 7) * 4) % 4, x: 0, k: 0, b: 0, cast: cls };

  return { n: p.gv && p.n ? p.n : hashName(p.id), sn: p.sn || DS.LIN_HOUSE[cls] || '', type: DS.CAST_KIND[cls] || (DS.CLASSES[cls] ? DS.baseMercTypes(cls)[0] : 'm_sword'), g: 2, t: hashTrait(p.id), v: Math.floor(hsh(p.id, 439, 9) * 4) % 4, x: 0, k: 0, b: 0 };
}
function personMerc(s, p, br, ch) {      // 사람 한 줄 → 부대원 (번호는 mnid 로 새로)
  var m = { id: s.mnid++, type: br.type, g: br.g, o: 0, hp: 1, n: br.n, v: br.v, t: br.t, x: br.x, k: br.k, b: br.b, sn: br.sn || p.sn || '', sx: p.sx === 'f' ? 'f' : 'm', pid: p.id };
  ['q', 'bk', 'sv', 's', 'nk', 'ttl', 'pk'].forEach(function (k) { if (br[k] != null) m[k] = br[k]; });
  if (br.cast) { m.cast = br.cast; m.lk = 1; }
  if (ch) { m.hp = ch.hp == null ? 1 : Math.max(0.01, Math.min(1, +ch.hp || 1)); if (ch.gr) m.gr = ch.gr; if (ch.eld) m.eld = 1; if (ch.eldW) m.eldW = ch.eldW; if (ch.by != null) { m.by = ch.by; m.ls = ch.ls; } }
  if (m.by == null && p.by != null && isFinite(+p.by)) { m.by = +p.by; m.ls = +p.ls || 70; }
  if (m.by == null && DS.ageNew && s.cal) DS.ageNew(s, m, 'cmd', s.cal.t);      // 나이를 모르는 이: 번호 해시 (결정적)
  p.k = 'm'; p.c = 0; p.m = m.id; p.st = 'live'; p.type = m.type; p.g = m.g; p.n = m.n; p.sn = m.sn; p.gv = 1;
  if (br.cast) p.cast = br.cast;
  if (m.by != null) { p.by = m.by; p.ls = m.ls; }
  return m;
}
function ghostP(s, p) {      // 옛 판이 새 저장을 읽으며 만든 빈 사람 (이름·내력·짝·자식 없음)
  if (!p || p.gv || p.snap || p.sp || p.lsp || p.fu || p.kin || (p.gen || 1) > 1) return false;
  var P = s.lin.P; for (var k in P) if ((P[k].pa || []).indexOf(p.id) >= 0) return false;
  return true;
}

DS.bnHeroPs = function (s, ch, p) {
  var cls = ch.cls, ps;
  if (p && p.snap && p.snap.type && DS.MERCS[p.snap.type]) { var b = branchOf(s, p, cls, ch); ps = { type: b.type, g: b.g, t: b.t, v: b.v, x: b.x, k: b.k, b: b.b }; ['q', 'bk', 'sv', 's', 'nk', 'pk'].forEach(function (k) { if (b[k] != null) ps[k] = b[k]; }); }
  else if (p && (p.kin || (p.gen || 1) > 1)) ps = { type: DS.CAST_KIND[cls] || 'm_sword', g: 2, t: hashTrait(p.id), v: Math.floor(hsh(p.id, 439, 9) * 4) % 4, x: 0, k: 0, b: 0 };
  else ps = { type: DS.CAST_KIND[cls] || 'm_sword', g: DS.CAST_G, t: DS.heroTrait(cls), v: 0, x: 0, k: 0, b: 0 };
  if (p) ps.x += retro(s, p);
  return ps;
};
function fixPs(ps) {
  if (!ps || typeof ps !== 'object' || Array.isArray(ps)) return null;
  if (!own(DS.MERCS, ps.type)) ps.type = 'm_sword';
  ps.g = Math.max(1, Math.min(5, Math.round(+ps.g || 1)));
  if (!own(DS.TRAITS, ps.t)) delete ps.t;
  ps.x = Math.max(0, +ps.x || 0); if (ps.tz != null || ps.tk != null) { if (DS.ascOk && DS.ascOk(ps)) { ps.tz = 1; ps.fz = 1; } else { delete ps.tz; delete ps.tk; } } if (ps.as3 != null && !(Array.isArray(ps.as3) && ps.tz)) delete ps.as3; if (ps.asU != null) { var pu = ps.tz && DS.ascUFix ? DS.ascUFix(ps.asU) : null; if (pu) ps.asU = pu; else delete ps.asU; } if (ps.asK != null) { if (ps.tz && DS.ascKFix && Array.isArray(ps.asK)) ps.asK = DS.ascKFix(ps.asK) || []; else delete ps.asK; } if (ps.L != null) { ps.L = DS.pL(ps); ps.exp = Math.max(0, +ps.exp || 0); } ps.k = Math.max(0, Math.round(+ps.k || 0)); ps.b = Math.max(0, Math.round(+ps.b || 0)); ps.v = Math.max(0, Math.min(3, Math.round(+ps.v || 0)));
  if (ps.q != null && !(DS.QUIRKS && own(DS.QUIRKS, ps.q))) delete ps.q;
  if (ps.s != null && !own(DS.SKILLS, ps.s)) delete ps.s;
  return ps;
}
function v10Of(s) { var h = s.chars[heroId(s)]; return !!(h && h.ps) || (s.mercs || []).some(function (m) { return m.h; }); }
DS.bnFix = function (s, wasBn) {
  var R = { rows: 0, made: 0, back: 0, dead: 0, ghosts: 0, bearers: 0, kc: 0, sp: 0, rewed: 0, hb: 0 };
  DS.lastBnFix = R;
  if (!s || !s.chars || !s.lin || !s.lin.P) return s;
  if (!Array.isArray(s.mercs)) s.mercs = [];
  var Lr = s.lin, P = Lr.P, hid = heroId(s), hero = s.chars[hid], front = [], at = '', z = DS.ZONES && DS.ZONES[s.zone];
  if (z && !z.town) at = z.name;

  var unf = [];
  DS.charList(s).forEach(function (ch) {
    if (!DS.CLASSES[ch.cls].master || !DS.unfuse) return;
    var p = ch.pid && P[ch.pid] && P[ch.pid].c === ch.id ? P[ch.pid] : null, rep = null;
    if (p && ch.id !== hid && p.fu instanceof Array && p.fu.length) { var dn = null; p.fu.forEach(function (f) { var q = P[f]; if (!dn && q && q.by != null && q.by === p.by && q.ls === p.ls) dn = q; }); dn = dn || P[p.fu[0]]; if (dn) rep = dn.cls; }
    var r = DS.unfuse(s, ch, rep); if (r) { unf.push(r); R.unfused = (R.unfused || 0) + 1; }
  });
  var firstTime = !v10Of(s), v10 = !!(hero && hero.ps) || s.mercs.some(function (m) { return m.h; });      // 새 모양의 흔적 (옛 저장에는 ps·h 가 없다) — 표시(bn)가 틀려도 이것으로 가른다

  DS.charList(s).forEach(function (ch) {
    if (ch.id === hid || !rowHasPerson(ch)) return;
    R.rows++;
    var p = ch.pid && P[ch.pid] && P[ch.pid].c === ch.id && P[ch.pid].st === 'live' ? P[ch.pid] : null, cur = DS.bearer(s, ch);
    if (ch.vac) { if (p) { p.c = 0; } strip(ch); return; }      // 깃발마다의 후계 의식은 없어졌다: 비어 있던 자리는 빈 깃발로 (고인은 이미 기록에 있다)
    if (ch.down) {      // 싸움 중에 꺼진 판: 든 사람의 죽음은 그 자리에서 확정 (따르는 이와 같은 길)
      if (p) {
        var nat = !!ch.nat, why = nat ? (DS.AGE_NAT || '천수를 누림') : '전사';
        p.snap = { cls: ch.cls, L: ch.L, w: ch.w || null, a: ch.a || null };
        p.st = 'dead'; p.c = 0; p.seat = ch.id; if (ch.by != null) { p.by = ch.by; p.ls = ch.ls; p.age = DS.ageOf ? DS.ageOf(s, ch) : null; }
        p.d = { at: at, why: why, s: scnN(s), tm: Math.round(s.time || 0), fr: 1 };
        DS.linLogE(s, 'death', p.id, 0, { at: at, why: why, k: 'c', cls: ch.cls });
        if (p.sp && P[p.sp]) { var q = P[p.sp]; p.lsp = q.id; q.lsp = p.id; q.sp = 0; p.sp = 0; DS.linLogE(s, 'part', q.id, p.id, { why: '사별' }); }
        R.dead++;
      }
      strip(ch); return;
    }
    if (cur) { if (p && v10 && ghostP(s, p)) { p.st = 'gone'; p.c = 0; R.ghosts++; } else if (p) { p.c = 0; var gm = personMerc(s, p, branchOf(s, p, ch.cls, ch), ch); front.push(gm); R.made++; } strip(ch); return; }      // 이미 든 사람이 있다(왕복): 옛 판이 만든 유령은 걷는다
    if (!p) {
      if (v10) { strip(ch); return; }      // 새 모양 저장에서 사람 없이 비어 있던 깃발
      if (!ch.pid && DS.linMkP) { p = DS.linMkP(s, { k: 'c', sn: DS.LIN_HOUSE[ch.cls] || '로저스', n: DS.tierName(ch.cls, DS.tierOfL(ch.L)), sx: ch.sx === 'f' ? 'f' : 'm', cls: ch.cls, L: ch.L, c: ch.id }); }      // 가계도 전의 저장(2.x): 깃발마다 사람이 있었다
      if (!p) { strip(ch); return; }
    }
    if (v10 && ghostP(s, p)) { p.st = 'gone'; p.c = 0; R.ghosts++; strip(ch); return; }      // 옛 판이 새 저장을 읽으며 빈 깃발에 만든 유령
    var br = branchOf(s, p, (p.fu && p.fu.length ? (P[p.fu[0]] || {}).cls : null) || ch.cls, ch), donor = br.donor ? P[br.donor] : null;
    br.x = (br.x || 0) + retro(s, p);
    if (br.cast && (s.mercs.some(function (x) { return x.cast === br.cast; }) || front.some(function (x) { return x.cast === br.cast; }))) delete br.cast;      // 열쇠는 한 사람만
    var m = personMerc(s, p, br, ch); m.o = ch.id; m.h = 1; front.push(m); R.made++;
    if (p.fu instanceof Array && p.fu.length) {      // 합일체가 살아서 든 마스터 깃발: 수명을 준 이 말고는 fused → live 로 제 이름으로 돌아와 그 깃발 밑 빈 칸에 (못 서면 막사 — 따르던 이의 자리는 그대로)
      p.fu.forEach(function (f) {
        var q = P[f]; if (!q || q === donor || q.st !== 'fused') return;
        var b2 = branchOf(s, q, q.cls || ch.cls, null); b2.x = (b2.x || 0) + retro(s, q);
        if (b2.cast && (s.mercs.some(function (x) { return x.cast === b2.cast; }) || front.some(function (x) { return x.cast === b2.cast; }))) delete b2.cast;
        var r = personMerc(s, q, b2, null), pp = DS.MERCS[r.type] && DS.MERCS[r.type].pop || 1, home = flagFree(q.cls);
        if (home) { r.o = home.id; r.h = 1; }      // ⑮ 각자 원래 깃발의 든 사람으로
        else { r.o = 0; r.sb = 1; }      // 2.2.0: 막사로 (DS.mercTidy 가 자리를 맞춘다)
        front.push(r); R.back++;
      });
    }
    strip(ch);
  });

  var hp0 = hero && hero.pid && P[hero.pid];
  if (firstTime && hp0 && hp0.fu instanceof Array) hp0.fu.forEach(function (f) {
    var q = P[f]; if (!q || q.st !== 'fused' || q.cls === hero.cls) return;
    var home = flagFree(q.cls); if (!home) return;
    var b3 = branchOf(s, q, q.cls, null); b3.x = (b3.x || 0) + retro(s, q);
    if (b3.cast && (s.mercs.some(function (x) { return x.cast === b3.cast; }) || front.some(function (x) { return x.cast === b3.cast; }))) delete b3.cast;
    var r3 = personMerc(s, q, b3, null); r3.o = home.id; r3.h = 1; front.push(r3); R.back++;
  });
  function flagFree(cls) { var c = DS.charList(s).filter(function (x) { return x.cls === cls && x.id !== hid; })[0]; if (!c || DS.bearer(s, c) || front.some(function (x) { return x.h && x.o === c.id; })) return null; return c; }
  if (front.length) s.mercs = front.concat(s.mercs);

  var seen = {};
  s.mercs.slice().sort(function (a, b) { return (b.x || 0) - (a.x || 0) || a.id - b.id; }).forEach(function (m) {
    if (!m.h) return;
    if (!m.o || !s.chars[m.o] || m.o === hid || seen[m.o]) { delete m.h; R.bearers++; return; }
    seen[m.o] = 1; m.h = 1;
  });

  var hp = hero && hero.pid && P[hero.pid] ? P[hero.pid] : null;
  for (var k in P) {
    var q = P[k]; if (q.st !== 'live' || q.k !== 'c' || q === hp) continue;
    R.kc++;
    var e = q.m ? mercOf(s, q.m) : null;
    if (e && e.pid === q.id) { q.k = 'm'; q.c = 0; }
    else if (q.c && s.chars[q.c] && s.chars[q.c].id === hid && hero && !hero.pid && !hero.vac) { hero.pid = q.id; hp = q; }
    else { q.st = 'gone'; q.c = 0; }
  }

  var live = function (x) { return !!x && (x.st === 'live' || x.st === 'young'); };
  for (k in P) { var a = P[k]; if (!a.sp) continue; var b = P[a.sp]; if (!live(a) || !live(b) || b.sp !== a.id) { if (b && a.sp) a.lsp = a.sp; a.sp = 0; R.sp++; } }

  if (hero && !hero.vac) {
    if (!hero.ps || !fixPs(hero.ps)) { hero.ps = DS.bnHeroPs(s, hero, hp); }
  } else if (hero && hero.ps) fixPs(hero.ps);
  if (hero && hero.ps && hero.ps.t === undefined) hero.ps.t = DS.heroTrait(hero.cls);

  if (firstTime && hp && hp.fu instanceof Array && !hp.sp) {
    var lg = Lr.log || [], mem = {}; hp.fu.forEach(function (f) { var y = P[f]; if (y && (y.cls === 'inf' || y.cls === 'mag' || y.sn === Lr.sur)) mem[f] = 1; });
    for (var i = lg.length - 1; i >= 0; i--) {
      var ev = lg[i]; if (!ev || ev.t !== 'part' || !ev.x || ev.x.why !== '합일' || !mem[ev.b]) continue;
      var sp = P[ev.a]; if (!sp || sp.st !== 'live' || sp.sp || !(sp.m && mercOf(s, sp.m))) break;
      hp.sp = sp.id; sp.sp = hp.id; Lr.bd[Math.min(hp.id, sp.id) + ':' + Math.max(hp.id, sp.id)] = { b: 0, h: hp.id };
      DS.linLogE(s, 'wed', hp.id, sp.id, { re: 1 }); R.rewed++; break;
    }
  }

  if (firstTime) {
    for (k in P) {
      var c1 = P[k], cls = c1.cls;
      if (!isCast1(s, c1, cls) || c1.sn !== (DS.LIN_HOUSE[cls] || c1.sn) || (c1.seat && c1.seat === hid) || c1.n === s.name || c1 === hp) continue;
      c1.n = DS.CAST_NAME[cls]; c1.gv = 1; c1.cast = cls;
      var me = c1.st === 'live' && c1.m ? mercOf(s, c1.m) : null;
      if (me && !s.mercs.some(function (x) { return x.cast === cls; })) { me.n = c1.n; me.sn = c1.sn; me.cast = cls; me.lk = 1; }
    }
  }

  if (firstTime) {
    var H = headSet(s);
    for (k in P) { var y = P[k]; if (y.ad || y.hb) continue; if ((y.pa || []).some(function (x) { return H[x]; })) { y.hb = 1; R.hb++; } }
    if (hp) hp.hs = hp.hs || (Lr.hs || hero.cls);
  }
  if (!Lr.hs || !DS.CLASSES[Lr.hs]) Lr.hs = hero ? hero.cls : 'inf';
  if (Lr.gb && (typeof Lr.gb !== 'object' || typeof Lr.gb.b !== 'string' || !isFinite(+Lr.gb.o))) delete Lr.gb;
  if (Lr.bd) Object.keys(Lr.bd).forEach(function (k) { var b = Lr.bd[k]; if (b && (b.w == null || !isFinite(+b.w))) { b.w = Math.round((s.cal && s.cal.t) || 0); b.y = 0; } else if (b) b.y = Math.max(0, Math.round(+b.y || 0)); });      // ⑲ 옛 부부: 혼인한 때를 모르면 지금부터 센다
  if (Lr.c2 != null && (typeof Lr.c2 !== 'object' || Array.isArray(Lr.c2))) delete Lr.c2;      // ⑱ 아홉 집의 다음 사람 기다림
  if (Lr.hw != null && (typeof Lr.hw !== 'object' || Array.isArray(Lr.hw))) delete Lr.hw;      // 2.1.0: 맹주 밖 가문의 자동 후계 기다림
  if (Lr.hw) Object.keys(Lr.hw).forEach(function (k) { var w = Lr.hw[k]; if (!w || typeof w !== 'object' || !s.chars[+k] || +k === +s.hero) delete Lr.hw[k]; else { w.pre = Math.max(1, Math.min(100, Math.round(+w.pre || 1))); w.g = Math.max(1, Math.min(5, Math.round(+w.g || 2))); } });
  if (Lr.c2) Object.keys(Lr.c2).forEach(function (k) { if (!DS.CAST_NAME || !DS.CAST_NAME[k] || !Lr.c2[k] || typeof Lr.c2[k] !== 'object') delete Lr.c2[k]; });
  if (Lr.hn != null && !(typeof Lr.hn === 'string' && Lr.hn)) delete Lr.hn;      // ⑯ 문패
  if (Lr.ca != null && (typeof Lr.ca !== 'object' || Array.isArray(Lr.ca))) delete Lr.ca;      // r22: 맹주가 된 아홉 집 { 병과: 판 }
  if (Lr.ca) Object.keys(Lr.ca).forEach(function (k) { if (!DS.CAST_NAME || !DS.CAST_NAME[k]) delete Lr.ca[k]; });
  if (Lr.hns != null) { if (!Array.isArray(Lr.hns)) delete Lr.hns; else Lr.hns = Lr.hns.filter(function (h) { return h && typeof h.n === 'string'; }).slice(-30); }
  delete Lr.stk;      // 연패 면제 세기: 쓸 데 없어졌다
  if (DS.potFix) DS.potFix(s);      // ⑭-4: 옛 아이의 잠재력 (부모 기록으로 한 번)
  DS.castRename(s);      // 5.69.0: 열 가주의 옛 이름

  var ck = {}, chk = DS.castHero ? DS.castHero(s) : ''; if (chk) ck[chk] = 1;      // r22: 대장이 쥔 열쇠가 먼저
  s.mercs.forEach(function (m) { if (!m.cast) return; if (!DS.CAST_NAME || !DS.CAST_NAME[m.cast] || ck[m.cast]) delete m.cast; else ck[m.cast] = 1; });
  if (DS.mercTidy) DS.mercTidy(s);
  DS.bnCap(s);
  if ((R.rows || R.made) && DS.ghTouch) DS.ghTouch(s);      // 장비 내력의 손 이름: 깃발 줄의 사람이 이름을 찾은 뒤로 (두 번 읽어 같게)
  s.bn = 1;
  return s;
};


DS.bnCap = function (s, max) {
  max = max || 300; if (!s.mercs) return 0;
  var nb = s.mercs.filter(function (m) { return !m.h; }).length; if (nb <= max) return 0;
  var key = function (m) { return !!(m.h || m.cast || m.pid || m.lk || m.o); }, pri = s.mercs.filter(key), gen = s.mercs.filter(function (m) { return !key(m); }), n0 = s.mercs.length, bear = pri.filter(function (m) { return m.h; }).length;
  s.mercs = pri.concat(gen).slice(0, Math.max(max + bear, pri.length));
  return n0 - s.mercs.length;
};





DS.POW = { k: 30, dRef: 80, rng: 0.06, sk: 0.04 };
DS.power = function (u) {
  if (!u) return 0;
  var P = DS.POW, hp = +u.mhp || +u.hp || 0, D = (+u.def || 0) * 0.6 + (+u.res || 0) * 0.4;
  var ehp = hp * (1 + D / P.dRef) * (u.survX || u.trait === 'survivor' ? 1.1 : 1);
  var main = Math.max(+u.atk || 0, +u.mag || 0), r = u.rng ? +u.rng[1] || 1 : 1, sk = (u.skills || []).length;
  var off = main * (u.basic || 1) * (1 + (u.crit == null ? 0.06 : u.crit) * 0.5) * (u.spd || 10) / 10 * (1 + P.rng * Math.min(4, Math.max(0, r - 1))) * (1 + P.sk * Math.min(6, sk)) * (1 + (u.drain || 0) * 0.5) * (u.twin || u.passive === 'twin' ? 1.3 : 1);
  if (u.heal) off += main * u.heal * 0.5;
  if (u.trait === 'brave') off *= 1.05;
  if (u.dtype === 'magic') off *= 1.15;      // 마공은 적의 마방(방어보다 낮다)으로 받는다
  else if (u.kind === 'holy' && !u.heal) off *= 1.1;      // 치유 기술을 지닌 깃발
  return Math.max(0, Math.round(Math.sqrt(ehp * off) * P.k));
};

DS.statTotal = function (u) { return u ? Math.round((+u.mhp || +u.hp || 0) + Math.max(+u.atk || 0, +u.mag || 0) + (+u.def || 0) + (+u.res || 0)) : 0; };

DS.flagPower = function (s, ch, who) { if (!ch) return 0; var hero = ch.id === heroId(s); if (who === undefined) who = DS.bearer(s, ch); return who || hero ? DS.power(DS.cmdSpec(ch, hero, who || null)) : 0; };
DS.mercPow = function (s, m) { var ch = m && m.o && s.chars[m.o]; if (!ch || m.h) return 0; return DS.power(DS.mercSpec(ch, m)); };

DS.cardPower = function (s, ch) { if (!ch || ch.down || ch.vac) return 0; var b = ch.id === heroId(s) ? ch.ps : DS.bearer(s, ch); if (!b) return 0; var n = DS.flagPower(s, ch, b); DS.mercsOf(s, ch.id).forEach(function (m) { n += DS.power(DS.mercSpec(ch, m)); }); return n; };      // 2.2.0: 맹주 가문은 어른 가문원까지
DS.partyPower = function (s) { var n = 0; (s.party || []).forEach(function (id) { n += DS.cardPower(s, s.chars[id]); }); return n; };

function plain(o, drop) { var c = {}, k; for (k in o) if (own(o, k) && drop.indexOf(k) < 0) c[k] = o[k]; return c; }
DS.powerParts = function (s, ch, who) {
  if (!ch) return null;
  var hero = ch.id === heroId(s), t = DS.tierOfL(ch.L), ref = plain(ch, ['eld', 'gr']); DS.stdGear(ref, t);
  var bare = plain(ch, ['eld', 'gr']), rows = [], last = 0;
  function step(k, n, tail) { rows.push({ k: k, n: n - last, t: tail || '' }); last = n; }
  step('base', DS.power(DS.cmdSpec(ref, false, null)), t + '단 Lv' + DS.lvOfL(ch.L));
  step('gear', DS.power(DS.cmdSpec(bare, false, null)), '');
  if (who) {
    var w0 = { id: who.id, n: who.n, ttl: who.ttl, g: 0 };      // r44: 공훈 줄을 먼저 떼어 본다 (g 0 = 배율 표의 0번 칸 = 1)
    step('merit', DS.power(DS.cmdSpec(bare, false, w0)), '가문 공훈 ' + DS.hName(DS.hRank(ch)) + ' +' + DS.hPct(ch) + '%');
    var lowLord = hero && DS.bnGMul(who) < DS.bnHeroGMul(who); w0.g = lowLord ? (DS.CAST_G || 3) : who.g; step('grade', DS.power(DS.cmdSpec(bare, false, w0)), ((DS.GRADES[who.g] || {}).name || '') + ' ×' + (hero ? DS.bnHeroGMul(who) : DS.bnGMul(who)).toFixed(2) + (lowLord ? ' (맹주 자리)' : ''));      // r44: 맹주 자리는 희귀 밑으로 치지 않는다
    w0.t = who.t; step('trait', DS.power(DS.cmdSpec(bare, false, w0)), who.t && DS.TRAITS[who.t] ? DS.TRAITS[who.t].name : '');
    if (!hero && who.type && DS.MERCS[who.type]) { w0.type = who.type; w0.cast = who.cast; step('native', DS.power(DS.cmdSpec(bare, false, w0)), DS.bnNative(ch.cls, who) ? '태생 맞음' : '태생 다름 (' + DS.nativeName(who) + ')'); }      // r27
  }
  step('age', DS.flagPower(s, ch, who || (hero ? ch.ps : null)) || last, '');
  return { rows: rows, total: last };
};
DS.mercParts = function (s, ch, m) {
  if (!ch || !m) return null;
  var ch0 = {}; for (var kk in ch) if (own(ch, kk)) ch0[kk] = ch[kk]; ch0.hx = 0;      // 가문 공훈을 뺀 가문
  var rows = [], last = 0, b = { id: m.id, type: m.type, n: m.n, g: 1, L: m.L, fz: m.fz };
  function step(k, n, tail) { rows.push({ k: k, n: n - last, t: tail || '' }); last = n; }
  step('base', DS.power(DS.mercSpec(ch0, b)), DS.MERCS[m.type].name + ' ' + DS.tierOfL(DS.pL(m)) + '단 Lv' + DS.lvOfL(DS.pL(m)) + (DS.mercMatch(ch, m) ? ', 병과 일치' : ''));
  b.g = m.g; step('grade', DS.power(DS.mercSpec(ch0, b)), (DS.GRADES[m.g] || {}).name || '');
  step('merit', DS.power(DS.mercSpec(ch, b)), '가문 공훈 ' + DS.hName(DS.hRank(ch)) + ' ×' + DS.hMul(ch));
  b.t = m.t; b.q = m.q; step('trait', DS.power(DS.mercSpec(ch, b)), [m.t && DS.TRAITS[m.t] ? DS.TRAITS[m.t].name : '', m.q && DS.QUIRKS && DS.QUIRKS[m.q] ? DS.QUIRKS[m.q].name : ''].filter(Boolean).join(', '));

  step('age', DS.power(DS.mercSpec(ch, m)), '');
  return { rows: rows, total: last };
};
})();




(function () {
var DS = globalThis.DS, fn0 = DS.flagName;
function hid(s) { return s && s.hero; }


function meritOf(s, ch) { if (!ch) return -1; return +(ch.hx || 0); }      // r42: 가문 공훈
DS.houseMerit = function (s, ch) { s = s || (DS.G && DS.G.save); return Math.max(0, meritOf(s, ch)); };
DS.idsTop = function (s, ids) {
  if (!s || !s.chars) return '';
  var best = null, bx = -2;
  (ids || []).forEach(function (id) { var ch = s.chars[id]; if (!ch) return; var x = meritOf(s, ch); if (x > bx) { bx = x; best = ch; } });
  return best ? String(houseOfCls(s, best.cls) || '').replace(/ 가문$/, '') : '';
};
function famTop(s, fam) {      // 옛 꼴: 정해진 묶음의 1등 (옛 저장을 옮길 때만)
  var F = DS.FAMILY[fam]; if (!F || !s || !s.chars) return '';
  return DS.idsTop(s, DS.charList(s).filter(function (c) { return F.members.indexOf(c.cls) >= 0; }).map(function (c) { return c.id; }));
}
DS.famTop = famTop;

DS.fuseHouse = function (s, key) {
  s = s || (DS.G && DS.G.save); if (!s || !DS.fuseUnions) return '';
  var U = DS.fuseUnions(s), u = null;
  if (typeof key === 'string' && DS.FAMILY[key]) { u = U.filter(function (x) { return x.fam === key; })[0]; if (!u) { var n = s.fuN && s.fuN[key] ? s.fuN[key] : famTop(s, key); return n ? (DS.classForHouse(n) || n) + ' 대가문' : ''; } }
  else u = DS.unionOf(s, key && key.id != null ? key.id : key);
  return u ? DS.unionName(s, u) : '';
};
function houseOfCls(s, cls, raw) {      // 2.1.0: 가문 이름은 줄(병과)마다 하나 — 맹주가 선 가문도 같은 규칙 (연맹 이름은 DS.allyName)
  var CC = DS.CLASSES[cls]; if (CC && CC.master && CC.fam && s && s.chars) { var fh = DS.fuseHouse(s, CC.fam); if (fh) return fh; }
  var sn = DS.LIN_HOUSE && DS.LIN_HOUSE[cls];
  if (!sn && CC && CC.master && CC.fam && DS.FAMILY[CC.fam]) sn = DS.LIN_HOUSE[DS.FAMILY[CC.fam].members[0]];
  var hn = sn && DS.houseOf ? (raw ? sn + ' 가문' : DS.houseOf(sn)) : '';
  if (hn && !raw && s && s.chars && DS.houseDae) { for (var k in s.chars) { var c = s.chars[k]; if (c && c.cls === cls) { if (DS.houseDae(s, c)) hn = DS.DAE + ' ' + hn; break; } } }      // 2.6.4: 합일의 대표 가문 = 「大 ○○ 가문」
  return hn;
}
DS.DAE = '大';
DS.flagHouseRaw = function (s, cls) { s = s || (DS.G && DS.G.save); return houseOfCls(s, cls, true); };      // 「大」 없이 (이름을 견주는 곳)
DS.flagHouse = function (s, cls) { s = s || (DS.G && DS.G.save); return houseOfCls(s, cls); };
DS.houseTitle = function (s, ch) {
  s = s || (DS.G && DS.G.save);
  if (!ch) return { name: '가문', sub: '', cls: '' };
  var C = DS.CLASSES[ch.cls] || {}, hero = !!(s && s.chars && ch.id === hid(s));
  var hn = houseOfCls(s, ch.cls);
  return { name: hn || (C.name ? C.name + ' 가문' : '가문'), sub: (hn === C.name ? '' : (C.name || '')) + (ch.L ? (hn === C.name ? '' : ' ') + DS.tierOfL(ch.L) + '단 ' + (C.tiers ? DS.tierName(ch.cls, DS.tierOfL(ch.L), ch.tk) + ' ' : '') + 'Lv' + DS.lvOfL(ch.L) : ''), cls: C.name || '' };
};
DS.flagTitle = DS.houseTitle;      // 앞서 쓰던 이름
DS.flagName = function (cls, s) { s = s || (DS.G && DS.G.save); var hn = houseOfCls(s, cls), C = DS.CLASSES[cls]; return hn || (C && !C.master ? C.name + ' 가문' : C ? fn0(cls) : '가문'); };      // r16 words: 판이 없을 때도 「보병 가문」 꼴 (옛 「보병 깃발」은 flagNameOld)
DS.flagNameOld = fn0;      // 병과로 부르던 옛 이름 (「보병 깃발」) — 이야기 대사 같은 곳이 쓸 일이 있으면
})();










(function () {
var DS = globalThis.DS;
var TK = DS.TM_KEYS = ['hp', 'atk', 'def', 'mag', 'res', 'spd'];
DS.TEMPER = { span: 10, spdK: 0.5, inh: 0.6, steps: [3, 3, 3, 4, 4, 4, 3, 2, 2], cap: 20, capO: 12, w: [6, 3, 1.6, 0.8, 0.4], l1: 4, l2: 6, neg: -9 };
DS.TM_NAME = { hp: '질긴 숨', atk: '힘센 체질', def: '통뼈', mag: '맑은 머리', res: '차분한 기운', spd: '날랜 몸' };
DS.TM_NEG = { hp: '약한 숨', atk: '여린 손', def: '얇은 뼈', mag: '흐린 머리', res: '들뜬 기운', spd: '굼뜬 몸' };
DS.TM_STAT = { hp: '체력', atk: '공격', def: '방어', mag: '마공', res: '마방', spd: '속도' };
DS.TM_LIKE = { hp: '몸이 질기다', atk: '힘이 세다', def: '뼈가 굵다', mag: '머리가 맑다', res: '기운이 차분하다', spd: '몸이 날래다' };
DS.TM_OFF = 0;      // 0 = 모두 · 1 = 끔 (내역·레이더의 바탕) · 2 = 기질만 (성장 뺌)
function h3(a, b, c) { return DS.hash2(a | 0, b | 0, c | 0); }
function ok6(a) { return Array.isArray(a) && a.length === 6 && a.every(function (v) { return typeof v === 'number' && isFinite(v); }); }
function strH(t) { t = String(t || ''); var h = 7; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h); }

function center(v) {
  var T = DS.TEMPER, mu = v.reduce(function (a, b) { return a + b; }, 0) / v.length;
  return v.map(function (x, i) { var y = Math.max(-T.span, Math.min(T.span, x - mu)); return Math.round(i === 5 ? y * T.spdK : y); });
}
DS.tmGen = function (seed, salt) {
  var T = DS.TEMPER; seed = Math.abs(+seed || 0) % 999983;      // hash2 는 큰 수에서 고르지 않다
  return center(TK.map(function (k, i) { return (h3(seed, 9001 + (salt || 0), 31 + i * 17) + h3(seed, 9103 + (salt || 0), 57 + i * 13) - 1) * T.span * 1.3; }));
};

DS.tmOf = function (who) {
  if (!who || typeof who !== 'object') return [0, 0, 0, 0, 0, 0];
  if (ok6(who.tm)) return who.tm;
  if (who.id === 0) return [0, 0, 0, 0, 0, 0];      // 견줌용 가짜 사람 (레이더의 기준 무리)
  if (who.id) return DS.tmGen(+who.id || strH(who.id), 0);
  return [0, 0, 0, 0, 0, 0];      // 번호도 기질 칸도 없는 것 (시험용 가짜 사람). 대장 줄은 만들 때와 읽을 때 적는다 (DS.tmSync · bnHeroPs 겹)
};

DS.tmMain = function (who) { var M = who && who.type && DS.MERCS[who.type]; return M && M.useMag ? 'mag' : 'atk'; };
function idx(k) { return TK.indexOf(k); }
function nv(tm, k) { return tm[idx(k)] * (k === 'spd' ? 1 / DS.TEMPER.spdK : 1); }      // 속도는 절반 폭이라 견줄 때 되돌린다
function seedOf(tm) { var s = 17; tm.forEach(function (v, i) { s = (s * 37 + (v + 50) * (i + 3)) | 0; }); return Math.abs(s); }

DS.pgSteps = function (who) { if (!who) return 0; var n = Math.min(DS.TEMPER.steps.length, DS.tierOfL(DS.pL(who)) - 1); return Math.max(n, Math.min(DS.TEMPER.steps.length, +who.pgn || 0)); };      // r42: 개인 단이 오를 때마다 한 단계 (2단 … 10단)

DS.pgList = function (who, n) {
  var T = DS.TEMPER, tm = DS.tmOf(who), main = DS.tmMain(who), off = main === 'atk' ? 'mag' : 'atk';
  if (n == null) n = DS.pgSteps(who);
  if (!who || (!who.id && !ok6(who.tm))) return [];      // 사람이 아닌 것(시험용 가짜)은 자라지 않는다
  var keys = TK.filter(function (k) { return k !== off; }).sort(function (a, b) { var d = nv(tm, b) - nv(tm, a); return d || idx(a) - idx(b); });
  var best = keys[0], acc = {}, out = [], sd = seedOf(tm);
  for (var i = 0; i < Math.min(n, T.steps.length); i++) {
    var base = T.steps[i], room = keys.filter(function (k) { var v = k === 'spd' ? Math.max(1, Math.round(base * T.spdK)) : base; return (acc[k] || 0) + v <= (k === best ? T.cap : T.capO); });
    if (!room.length) room = keys.slice(-1);
    var ws = room.map(function (k) { return T.w[keys.indexOf(k)] || 0.3; }), tot = ws.reduce(function (a, b) { return a + b; }, 0), r = h3(sd, 7700 + i, 41) * tot, j = 0;
    while (j < room.length - 1 && r >= ws[j]) { r -= ws[j]; j++; }
    var k = room[j], v = k === 'spd' ? Math.max(1, Math.round(base * T.spdK)) : base;
    acc[k] = (acc[k] || 0) + v; out.push({ k: k, v: v, at: i + 1 });
  }
  return out;
};
DS.pgOf = function (who) { var o = [0, 0, 0, 0, 0, 0]; DS.pgList(who).forEach(function (g) { o[idx(g.k)] += g.v; }); return o; };

DS.pgRecord = function (who, from) {      // from = 오르기 전의 단계 수 (DS.pgSteps). 없으면 적어 둔 단계 수
  if (!who) return [];
  if (!ok6(who.tm) && who.id) who.tm = DS.tmOf(who).slice();
  var n0 = Math.min(DS.TEMPER.steps.length, from != null ? +from : +who.pgn || 0), all = DS.pgList(who), n1 = all.length;
  var fresh = all.slice(n0);
  if (n1 > (+who.pgn || 0)) { who.pgn = n1; who.pg = DS.pgOf(who); }
  return fresh;
};

DS.tmMul = function (who, mode) {
  var o = {}; if (mode == null) mode = DS.TM_OFF;
  var tm = mode === 1 ? [0, 0, 0, 0, 0, 0] : DS.tmOf(who), pg = mode === 0 ? DS.pgOf(who) : [0, 0, 0, 0, 0, 0];
  TK.forEach(function (k, i) { o[k] = 1 + (tm[i] + pg[i]) / 100; });
  return o;
};
function apply(u, who, merc) {
  if (!u || !who || DS.TM_OFF === 1) return u;
  var k = DS.tmMul(who), pm = DS.tmMain(who);
  var hp = Math.max(1, Math.round((+u.mhp || +u.hp || 1) * k.hp)); u.hp = u.mhp = hp;
  if (merc) { var a = k[pm]; u.atk = Math.round(u.atk * a); u.mag = Math.round(u.mag * a); }
  else {      // 유닛의 주 공격 칸에 사람의 주 공격 배율을 (마공 가문을 드는 검사도 제 힘으로 친다)
    var um = (+u.mag || 0) > (+u.atk || 0) ? 'mag' : 'atk', uo = um === 'atk' ? 'mag' : 'atk', po = pm === 'atk' ? 'mag' : 'atk', q = {};
    q[um] = k[pm]; q[uo] = k[po];
    u.atk = Math.round(u.atk * q.atk); u.mag = Math.round(u.mag * q.mag);
  }
  u.def = Math.round(u.def * k.def); u.res = Math.round(u.res * k.res);
  if (u.spd) u.spd = u.spd * k.spd;
  return u;
}
var ms0 = DS.mercSpec;
DS.mercSpec = function (ch, m) { var u = ms0(ch, m); return m && DS.MERCS[m.type] ? apply(u, m, true) : u; };
var cs0 = DS.cmdSpec;
DS.cmdSpec = function (ch, hero, who) { var u = cs0(ch, hero, who); return who ? apply(u, who, false) : u; };
function withOff(mode, f) { var o = DS.TM_OFF; DS.TM_OFF = mode; try { return f(); } finally { DS.TM_OFF = o; } }
DS.tmWith = withOff;


DS.tmLabel = function (who) {
  var T = DS.TEMPER, tm = DS.tmOf(who), off = DS.tmMain(who) === 'atk' ? 'mag' : 'atk';
  var keys = TK.filter(function (k) { return k !== off; }).sort(function (a, b) { return nv(tm, b) - nv(tm, a) || idx(a) - idx(b); });
  var names = [], top = keys[0], sec = keys[1], low = keys[keys.length - 1];
  if (tm[idx(top)] >= (top === 'spd' ? T.l1 / 2 : T.l1)) names.push(DS.TM_NAME[top]);
  if (names.length && tm[idx(sec)] >= (sec === 'spd' ? T.l2 / 2 : T.l2)) names.push(DS.TM_NAME[sec]);
  var neg = tm[idx(low)] <= (low === 'spd' ? T.neg / 2 : T.neg) ? DS.TM_NEG[low] : '';
  return { names: names, neg: neg, text: names.length ? names.join(' · ') : '고른 체질', top: top, low: low,
    nums: keys.filter(function (k) { return tm[idx(k)]; }).map(function (k) { var v = tm[idx(k)]; return DS.TM_STAT[k] + ' ' + (v > 0 ? '+' : '−') + Math.abs(v) + '%'; }) };
};
DS.pgText = function (g) { return DS.TM_STAT[g.k] + ' +' + g.v + '%'; };


function entP(s, p) {
  if (!p) return null;
  if (p.c && s.chars[p.c] && s.chars[p.c].pid === p.id) return s.chars[p.c].id === s.hero ? s.chars[p.c].ps : (DS.bearer ? DS.bearer(s, s.chars[p.c]) : null);
  if (p.m) { var ms = s.mercs || []; for (var i = 0; i < ms.length; i++) if (ms[i].id === p.m && ms[i].pid === p.id) return ms[i]; }
  return null;
}
DS.tmOfP = function (s, p) {
  if (!p) return [0, 0, 0, 0, 0, 0];
  if (ok6(p.tm)) return p.tm;
  var e = entP(s, p); if (e && (ok6(e.tm) || e.id)) return DS.tmOf(e);
  for (var k in s.chars) { var c = s.chars[k]; if (c && c.vac && c.vac.pid === p.id && c.ps && ok6(c.ps.tm)) return c.ps.tm; }      // 막 숨진 대장 (줄이 아직 남아 있다)
  if (p.snap && p.snap.id) return DS.tmGen(+p.snap.id, 0);
  return DS.tmGen(100000 + (+p.id || 0), 5);
};
DS.tmBirth = function (s, kid, hp, sp) {
  if (!kid) return null;
  var T = DS.TEMPER, a = DS.tmOfP(s, hp), b = DS.tmOfP(s, sp), own = DS.tmGen(200000 + (+kid.id || 0), 7), from = '';
  var raw = TK.map(function (k, i) { var w = h3(kid.id, 8301, i) < 0.5 ? 0 : 1; from += w; var pv = w ? b[i] : a[i], ov = i === 5 ? own[i] * 2 : own[i]; return (i === 5 ? pv * 2 : pv) * T.inh + ov * (1 - T.inh); });
  kid.tm = center(raw.map(function (v) { return v / 0.75; }));      // 섞으면 고르게 줄어드는 폭을 조금 되돌린다
  kid.tmf = from; kid.tmpa = [hp ? hp.id : 0, sp ? sp.id : 0];
  return kid.tm;
};

DS.tmLikeLine = function (s, kid) {
  if (!kid) return '';
  var P = (s.lin && s.lin.P) || {}, tm = DS.tmOfP(s, kid), who = { type: kid.type || (kid.ya && kid.ya.type), tm: tm };
  var L = DS.tmLabel(who), k = L.top;
  if (!L.names.length) return '부모를 고루 닮아 체질이 고르다';
  var pa = kid.tmpa || kid.pa || [], w = typeof kid.tmf === 'string' ? +kid.tmf.charAt(idx(k)) : -1, par = w >= 0 ? P[pa[w]] : null;
  if (par && nv(DS.tmOfP(s, par), k) >= 3) return (par.sx === 'f' ? '어머니' : '아버지') + '를 닮아 ' + DS.TM_LIKE[k];
  return '타고나기를 ' + DS.TM_LIKE[k];
};


DS.tmSync = function (s) {
  if (!s || !s.chars) return 0;
  var P = (s.lin && s.lin.P) || {}, n = 0;
  (s.mercs || []).forEach(function (m) { var q = m.pid && P[m.pid]; if (q && q.m === m.id && ok6(q.tm) && !ok6(m.tm)) { m.tm = q.tm.slice(); n++; } if (m.tm != null && !ok6(m.tm)) delete m.tm; if (m.pg != null && !ok6(m.pg)) delete m.pg; });
  var h = s.chars[s.hero];
  if (h && h.ps && typeof h.ps === 'object') {
    var ps = h.ps, q = h.pid && P[h.pid];
    if (!ok6(ps.tm)) { ps.tm = q && ok6(q.tm) ? q.tm.slice() : q && q.snap && q.snap.id ? DS.tmGen(+q.snap.id, 0) : DS.tmGen(strH((s.name || '') + '|' + h.cls + '|' + (+h.pid || +h.id || 1)), 1); n++; }      // 1세 대장: 이름·병과로 (판마다 다르다)
    if (q && !ok6(q.tm)) q.tm = ps.tm.slice();
  }
  return n;
};
var lf0 = DS.linFix;
if (lf0) DS.linFix = function (s) { var r = lf0(s); try { DS.tmSync(s); } catch (e) { if (DS.DEBUG) throw e; } return r; };
var ac0 = DS.ageCheck;
if (ac0) DS.ageCheck = function (s, at) { var r = ac0(s, at); DS.tmSync(s); return r; };

var md0 = DS.linMercDied;
if (md0) DS.linMercDied = function (s, m, at, why) {
  var r = md0(s, m, at, why);
  try { var P = (s.lin && s.lin.P) || {}; if (m && m.pid && P[m.pid] && !ok6(P[m.pid].tm)) { P[m.pid].tm = DS.tmOf(m).slice(); if (ok6(m.pg)) P[m.pid].pg = m.pg.slice(); if (m.pgn) P[m.pid].pgn = m.pgn; } } catch (e) { if (DS.DEBUG) throw e; }
  return r;
};

var hp0 = DS.bnHeroPs;
if (hp0) DS.bnHeroPs = function (s, ch, p) { var ps = hp0(s, ch, p); if (ps && p && !ok6(ps.tm)) { var t = ok6(p.tm) ? p.tm : p.snap && p.snap.id ? DS.tmGen(+p.snap.id, 0) : null; if (t) ps.tm = t.slice(); } return ps; };
var bf0 = DS.bnFix;
if (bf0) DS.bnFix = function (s) { var r = bf0.apply(this, arguments); try { DS.tmSync(s); } catch (e) { if (DS.DEBUG) throw e; } return r; };

DS.tmCarry = function (m, ps) {
  if (!m || !ps) return ps;
  ps.tm = DS.tmOf(m).slice();
  var n = DS.pgSteps(m); if (n) ps.pgn = n;
  return ps;
};


function addRows(pp, full, tmOnly) {
  if (!pp || !pp.rows) return pp;
  var i = pp.rows.length; while (i > 0 && pp.rows[i - 1].k === 'age') i--;
  var base = pp.total, a = { k: 'tm', n: tmOnly - base, t: '' }, b = { k: 'pg', n: full - tmOnly, t: '' };
  pp.rows.splice(i, 0, a, b); pp.total = full;
  return { pp: pp, a: a, b: b };
}
var pp0 = DS.powerParts;
if (pp0) DS.powerParts = function (s, ch, who) {
  var pp = withOff(1, function () { return pp0(s, ch, who); }); if (!pp) return pp;
  var w = who || (ch && ch.id === s.hero ? ch.ps : null); if (!w) return pp;
  var tmOnly = withOff(2, function () { return DS.flagPower(s, ch, w); }), full = DS.flagPower(s, ch, w);
  var r = addRows(pp, full, tmOnly);
  r.a.t = DS.tmLabel(w).text; var g = DS.pgList(w); r.b.t = g.length ? g.length + '단계' : '';
  return pp;
};
var mp0 = DS.mercParts;
if (mp0) DS.mercParts = function (s, ch, m) {
  var pp = withOff(1, function () { return mp0(s, ch, m); }); if (!pp) return pp;
  var tmOnly = withOff(2, function () { return DS.power(DS.mercSpec(ch, m)); }), full = DS.power(DS.mercSpec(ch, m));
  var r = addRows(pp, full, tmOnly);
  r.a.t = DS.tmLabel(m).text; var g = DS.pgList(m); r.b.t = g.length ? g.length + '단계' : '';
  return pp;
};



function fmt(n) { n = Math.round(n || 0); return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
DS.tmRankMsg = function (o) {
  var who = o.who, name = o.name || (who && (who.ttl || who.n)) || '', parts = [];
  var rk = o.t1 ? o.t1 + '단' : o.r1 > o.r0 ? DS.VET[o.r1].name + ' 승급' : o.s1 > o.s0 ? DS.STAR_NAME[o.s1] : '';
  if (o.t1) {      // 2.6: 단이 오른 알림은 짧게 — 「새벽 3단 승급. 공격 +3%」 (배율 풀이는 뺐다)
    var sm = {}, od = []; (o.gains || []).forEach(function (g) { if (!sm[g.k]) { sm[g.k] = 0; od.push(g.k); } sm[g.k] += g.v; });
    return (name ? name + ' ' : '') + rk + ' 승급.' + (od.length ? ' ' + od.map(function (k) { return DS.TM_STAT[k] + ' +' + sm[k] + '%'; }).join(', ') : '');
  }
  parts.push((name ? name + ', ' : '') + rk);
  var sum = {}, ord = []; (o.gains || []).forEach(function (g) { if (!sum[g.k]) { sum[g.k] = 0; ord.push(g.k); } sum[g.k] += g.v; });
  var m1 = who ? DS.tmMul(who, 0) : null;
  ord.forEach(function (k) { var a = m1 ? m1[k] : 1; parts.push(DS.TM_STAT[k] + ' +' + sum[k] + '% (배율 ×' + (a - sum[k] / 100).toFixed(2) + ' → ×' + a.toFixed(2) + ')'); });
  if (!o.t1 && o.r1 > o.r0 && !o.flag) parts.push('공훈 ×' + DS.VET[o.r0].mul.toFixed(2) + ' → ×' + DS.VET[o.r1].mul.toFixed(2));
  if (o.s1 > o.s0 && o.lord && DS.ULT) parts.push('필살기 세기 +' + Math.round(DS.ULT.starP * 100) + '%');
  if (o.p0 > 0 && o.p1 > 0) parts.push('전투력 ' + fmt(o.p0) + ' → ' + fmt(o.p1));
  return parts.join(' · ');
};
})();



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



D.kinHits = function(L) { return D.tierOfL(L)>=5?3:4; };
D.kinCD = function(L) { return D.tierOfL(L)>=8?9:D.SECOND_CD; };
})(globalThis.DS);







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

var COL = {
  inf:  ['#1f3a66', '#e4e9f1', '#5b8fd6'],
  cav:  ['#5e1b1b', '#e8bb45', '#e8bb45'],
  fly:  ['#174566', '#f2f6fa', '#62b0ee'],
  mar:  ['#0d3647', '#e9dfc4', '#2f86a6'],
  pike: ['#173f38', '#dfe7e2', '#4c9a8a'],
  arc:  ['#1f421e', '#e8d9a0', '#5fae5a'],
  cle:  ['#e9e2cf', '#a8791f', '#c9a96a'],
  mon:  ['#5c2410', '#f6a456', '#f09a4a'],
  mag:  ['#2b1e5c', '#ece2ff', '#8d6be0'],
  sha:  ['#1b1230', '#c8b3f0', '#9a6ad0'],
  bm:   ['#4f1217', '#ece6da', '#e0525e'],
  tm:   ['#0f3a31', '#f2df7a', '#3fa88a'],
  mm:   ['#271b4a', '#f6cf57', '#f6cf57']
};
var GOLD = '#d9b66a', EDGE = '#0b0907';
var SHIELD = 'M5 5H27V15.5C27 22.5 22 27.5 16 30.5C10 27.5 5 22.5 5 15.5Z';
var ROUND = 'M16 3.5C21 3.5 27 5 27 5V15.5C27 22.5 22 27.5 16 30.5C10 27.5 5 22.5 5 15.5V5S11 3.5 16 3.5Z';

var ART = {

  inf: function (c, f) { return '<rect x="10.5" y="8" width="11" height="17" rx="2" fill="' + c + '"/><rect x="15" y="8" width="2" height="17" fill="' + f + '"/><circle cx="16" cy="16.5" r="3" fill="' + c + '" stroke="' + f + '" stroke-width="1.4"/>'; },

  cav: function (c, f) { return '<path d="M11 26V21.5C11 18.5 12.3 16.5 13.6 14.8L10.6 16L9.2 13.6L14.6 8.6L15.6 6.2L17.6 8.2C21.4 9.2 23.2 12.6 23.2 17V26Z" fill="' + c + '"/><circle cx="16.6" cy="11.6" r="1.1" fill="' + f + '"/>'; },

  fly: function (c, f) { return '<path d="M7.5 21C9 13 15 8.2 24.5 7C23 9 22.4 10.6 22.2 12C20.6 12.4 19.2 13.2 18 14.2C19.4 14.2 20.6 14.4 21.4 15C19.8 16.4 18 17.2 16 17.6C17 18.2 18 18.4 18.8 18.6C15.6 21.4 11.6 22.2 7.5 21Z" fill="' + c + '"/><path d="M9.5 24.5L13.5 20.5" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/>'; },

  mar: function (c, f) { return '<circle cx="16" cy="8.6" r="2.3" fill="none" stroke="' + c + '" stroke-width="1.9"/><rect x="15" y="10.6" width="2" height="15" fill="' + c + '"/><rect x="11" y="12.6" width="10" height="2.2" rx="1" fill="' + c + '"/><path d="M9.4 18.6C9.6 23 12.6 25.6 16 25.6C19.4 25.6 22.4 23 22.6 18.6" fill="none" stroke="' + c + '" stroke-width="2.3"/><path d="M7.4 19.6L9.4 16.4L11.4 19.6ZM20.6 19.6L22.6 16.4L24.6 19.6Z" fill="' + c + '"/>'; },

  pike: function (c, f) { var sp = '<rect x="15" y="9" width="2" height="16.5" fill="' + c + '"/><path d="M16 3.6L19 9.4L16 11.6L13 9.4Z" fill="' + c + '"/>'; return '<g transform="rotate(38 16 16.5)">' + sp + '</g><g transform="rotate(-38 16 16.5)">' + sp + '</g>'; },

  arc: function (c, f) { return '<path d="M11.2 7C20.8 9.6 20.8 22.6 11.2 25.2" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/><path d="M11.2 7.4V24.8" stroke="' + c + '" stroke-width="1"/><path d="M8 16.1H21.5" stroke="' + c + '" stroke-width="1.8"/><path d="M25 16.1L20.6 13.4V18.8Z" fill="' + c + '"/><path d="M7.4 13.8L10.2 16.1L7.4 18.4Z" fill="' + c + '"/>'; },

  cle: function (c, f) { var r = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, x1 = 16 + Math.cos(a) * 6.8, y1 = 16.5 + Math.sin(a) * 6.8, x2 = 16 + Math.cos(a) * 9.6, y2 = 16.5 + Math.sin(a) * 9.6; r += 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1); } return '<path d="' + r + '" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16.5" r="4.6" fill="' + c + '"/>'; },

  mon: function (c, f) { return '<path d="M16 5.6C17.2 10 22.6 12.2 22.6 18.6C22.6 22.8 19.6 26 16 26C12.4 26 9.4 22.8 9.4 18.6C9.4 15.4 11.4 13.2 12.8 11C13 14 13.8 15.4 15 15.6C14.8 12.4 15 9 16 5.6Z" fill="' + c + '"/><path d="M16 16.4C17.2 18.4 19.2 19.4 19.2 21.6C19.2 23.4 17.8 24.6 16 24.6C14.2 24.6 12.8 23.4 12.8 21.6C12.8 19.4 14.8 18.4 16 16.4Z" fill="' + f + '"/>'; },

  mag: function (c, f) { return '<path d="M16 6L18 14.5L25.5 16.5L18 18.5L16 27L14 18.5L6.5 16.5L14 14.5Z" fill="' + c + '"/><path d="M11 11.5L14.6 15.1M21 11.5L17.4 15.1M11 21.5L14.6 17.9M21 21.5L17.4 17.9" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round"/><circle cx="16" cy="16.5" r="1.4" fill="' + f + '"/>'; },

  sha: function (c, f) { return '<path d="M18.6 6.6A10 10 0 1 0 18.6 26.4A8 8 0 1 1 18.6 6.6Z" fill="' + c + '"/><path d="M15.4 16.5Q19.6 12.4 23.8 16.5Q19.6 20.6 15.4 16.5Z" fill="' + c + '"/><circle cx="19.6" cy="16.5" r="1.5" fill="' + f + '"/>'; },

  bm: function (c, f) { return '<path d="M16 5L18 8.4V20H14V8.4Z" fill="' + c + '"/><rect x="10" y="20" width="12" height="2.4" rx="1" fill="' + c + '"/><rect x="15" y="22.4" width="2" height="3.6" fill="' + c + '"/><circle cx="16" cy="27" r="1.6" fill="' + c + '"/><path d="M13.4 12.6C11 12 8.6 10.2 7.6 7.6C9.6 8.6 11.6 9 13.4 9ZM18.6 12.6C21 12 23.4 10.2 24.4 7.6C22.4 8.6 20.4 9 18.6 9Z" fill="' + c + '"/>'; },

  tm: function (c, f) { return '<path d="M19 5L10.4 17.6H15.4L12.8 27.6L22.2 13.6H17.2L20.6 5Z" fill="' + c + '"/>'; },

  mm: function (c, f) { var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 4.2 : 10; p.push((16 + Math.cos(a) * r).toFixed(1) + ' ' + (17 + Math.sin(a) * r).toFixed(1)); } return '<path d="M' + p.join('L') + 'Z" fill="' + c + '"/>'; }
};
var CROWN = '<path d="M9.5 6.6L8.6 0.8L12.4 3.6L16 0L19.6 3.6L23.4 0.8L22.5 6.6Z" fill="' + GOLD + '" stroke="' + EDGE + '" stroke-width="1" stroke-linejoin="round"/>';
var cache = {};
DS.HOUSE_CREST_COL = COL;
DS.houseCrest = function (cls, size, opt) {
  opt = opt || {};
  var C = COL[cls] ? cls : 'inf', k = C + (opt.lord ? 'L' : '') + '|' + (size || 24) + '|' + (opt.title || '') + '|' + (opt.cls || '');
  if (cache[k]) return cache[k];
  var col = COL[C], f = col[0], c = col[1], rim = col[2], fused = !!(DS.CLASSES && DS.CLASSES[C] && DS.CLASSES[C].master), sz = size || 24;
  var sh = fused ? ROUND : SHIELD, g = '';
  g += '<path d="' + sh + '" fill="' + f + '" stroke="' + EDGE + '" stroke-width="3" stroke-linejoin="round"/>';
  g += '<path d="' + sh + '" fill="none" stroke="' + (fused ? GOLD : rim) + '" stroke-width="1.5" stroke-linejoin="round"/>';
  if (fused) g += '<path d="' + sh + '" fill="none" stroke="' + rim + '" stroke-width="1" stroke-linejoin="round" transform="translate(16 16.6) scale(.82) translate(-16 -16.6)"/>';
  g += '<path d="M16 6.4V29C10.6 26.2 6.4 21.8 6.4 15.5V6.4Z" fill="#fff" opacity=".07"/>';      // 왼쪽 반에 옅은 빛 (64px 에서 입체감)
  g += ART[C](c, f);
  if (opt.lord) g += CROWN;
  var t = opt.title ? '<title>' + String(opt.title).replace(/[&<>]/g, '') + '</title>' : '';
  var out = '<svg class="crest' + (opt.lord ? ' lord' : '') + (opt.cls ? ' ' + opt.cls : '') + '" viewBox="' + (opt.lord ? '-0.25 -0.5 32.5 32.5' : '0.75 1.5 30.5 30.5') + '" width="' + sz + '" height="' + sz + '"' + (t ? ' role="img"' : ' aria-hidden="true"') + ' focusable="false">' + t + g + '</svg>';
  cache[k] = out; return out;
};
DS.houseCrestOf = function (s, ch, size, opt) {
  if (!ch) return '';
  s = s || (DS.G && DS.G.save);
  var o = {}; for (var k in (opt || {})) o[k] = opt[k];
  var cls = ch.cls;
  if (s && ch.id === s.hero) { o.lord = 1; var L = s.lin; if (L && L.hns && L.hns.length && COL[L.hs]) cls = L.hs; }      // r22: 문패가 옮겨 갔으면 맹주 가문의 문장도 그 집 것 (lin.hs) — 금관은 그대로
  return DS.houseCrest(cls, size, o);
};
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = ' class="a"';                       // 강조 면 (채움)
var AS = ' class="as"';                     // 강조 획
var F = ' fill="currentColor" stroke="none"';
var SHIELD = 'M12 2.8l7.5 2.7v6c0 5-3.3 8.4-7.5 9.7-4.2-1.3-7.5-4.7-7.5-9.7v-6z';
var BOTTLE = 'M10 3.5h4M10.6 3.5v4.2L6.4 13a5.6 5.6 0 0 0 4.6 8h2a5.6 5.6 0 0 0 4.6-8l-4.2-5.3V3.5';
var LIQ = '<path' + A + ' stroke="none" d="M7.1 14.2h9.8a4.9 4.9 0 0 1-4.4 5.6h-1A4.9 4.9 0 0 1 7.1 14.2z"/>';
var ARROWS = '<path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1"/><path d="M18 3.6v3.6h-3.6M6 20.4v-3.6h3.6"/>';
var P = {

  menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/><path' + A + ' stroke="none" d="M2 6.5l1.5-1.5L5 6.5 3.5 8zM2 12l1.5-1.5L5 12l-1.5 1.5zM2 17.5L3.5 16 5 17.5 3.5 19z"/>',
  map: '<path d="M3 6.2l6-2.2 6 2.2 6-2.2v13.8l-6 2.2-6-2.2-6 2.2z"/><path d="M9 4v13.8M15 6.2V20"/><path' + AS + ' d="M16.6 9.4l2.4 2.4M19 9.4l-2.4 2.4"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M4.5 12.5l4.5 4.5L19.5 6.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.7 2.7 0 1 1 3.8 2.5c-.7.3-1.2 1-1.2 1.8v.5"/><circle cx="12" cy="17.3" r="1.2"' + F + '/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="6.3"/>',
  online: '<circle' + A + ' cx="12" cy="12" r="2.6" stroke="none"/><path d="M8.1 8.1a5.5 5.5 0 0 0 0 7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8M5.2 5.2a9.6 9.6 0 0 0 0 13.6M18.8 5.2a9.6 9.6 0 0 1 0 13.6"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path' + A + ' stroke="none" d="M12 13.4a1.6 1.6 0 0 1 .8 3v1.8h-1.6v-1.8a1.6 1.6 0 0 1 .8-3z"/>',
  star: '<path' + A + ' d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2-4.6-4.4 6.3-.9z"/>',
  heart: '<path' + A + ' d="M12 20.2s-8-4.6-8-10.4A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8 2.4c0 5.8-8 10.4-8 10.4z"/>',
  drop: '<path' + A + ' d="M12 3s6.3 6.6 6.3 11.2a6.3 6.3 0 0 1-12.6 0C5.7 9.6 12 3 12 3z"/>',
  tick: '<path d="M6.5 3h11M6.5 21h11"/><path d="M8 3v2.4c0 1.3.6 2.4 1.6 3.2L12 12l2.4-3.4c1-.8 1.6-1.9 1.6-3.2V3M8 21v-2.4c0-1.3.6-2.4 1.6-3.2L12 12l2.4 3.4c1 .8 1.6 1.9 1.6 3.2V21"/><path' + A + ' stroke="none" d="M9.4 19.6c.4-1.7 1.4-2.7 2.6-3.6 1.2.9 2.2 1.9 2.6 3.6z"/>',
  crown: '<path' + A + ' d="M3.5 8.5l4.3 3.8L12 5l4.2 7.3 4.3-3.8-1.8 10H5.3z"/><path d="M5.6 21h12.8"/>',
  skull: '<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.3 4.4 3 5.5V19.5h9V16c1.7-1.1 3-2.9 3-5.5A7.5 7.5 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.7"' + F + '/><circle cx="15" cy="11" r="1.7"' + F + '/><path d="M10.5 19.5v-2M13.5 19.5v-2"/>',

  coin: '<circle' + A + ' cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6.2" stroke-width="1.4"/><rect x="9.8" y="9.8" width="4.4" height="4.4" rx=".4" stroke-width="1.8"/>',
  ticket: '<path' + A + ' d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M15 7.5v1.6M15 11.2v1.6M15 14.9v1.6" stroke-width="1.6"/><path d="M7 10.5h4.5M7 13.5h3" stroke-width="1.6"/>',

  herb: '<path' + A + ' d="M5 19.5C5 10.8 10.6 5 20 4c0 9.4-5.6 15.5-15 15.5z"/><path d="M5 19.5l9.5-9.5M9.6 15v-3.4M12.4 12.2h3.2"/>',
  mana: '<path d="' + BOTTLE + '"/>' + LIQ + '<path d="M9.8 16.8l1.2-1.2" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/>',
  stamina: '<path d="' + BOTTLE + '"/>' + LIQ + '<path d="M12.8 9.8l-2.4 4h2.6l-1.6 3.8" stroke-width="1.6"/>',
  potion: '<path d="' + BOTTLE + '"/>' + LIQ,

  it_camp: '<path' + A + ' d="M12 3.5c3 3.2 4.6 5.6 4.6 8.2a4.6 4.6 0 0 1-9.2 0c0-1.6.8-3 2-4.2.2 1.4.8 2.2 1.6 2.6-.2-2.4.2-4.6 1-6.6z"/><path d="M4.5 20.5l15-4.5M4.5 16l15 4.5"/>',
  it_smoke: '<path' + A + ' d="M7 17.5a3.6 3.6 0 0 1-.6-7.1 4.4 4.4 0 0 1 8.4-1.6 3.6 3.6 0 0 1 3.4 5.2 2.6 2.6 0 0 1-1.6 3.5z"/><path d="M6 20.5h9M17.5 20.5h1.5"/>',
  it_drum: '<ellipse' + A + ' cx="12" cy="9" rx="7.5" ry="3"/><path d="M4.5 9v7c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V9M8 11.6l2 6.9M16 11.6l-2 6.9M12 12v7" stroke-width="1.5"/><path d="M5 3.5l4 3.5M19 3.5l-4 3.5"/>',
  it_hush: '<path' + A + ' d="M8 9.5h8l2.5 6.2a3.6 3.6 0 0 1-3.3 4.8H8.8a3.6 3.6 0 0 1-3.3-4.8z"/><path d="M8 9.5l1.6-3M16 9.5l-1.6-3M9 6.5h6"/><path d="M10 15h4" stroke-width="1.6"/>',
  it_flag: '<path d="M6 21V3.5"/><path' + A + ' d="M6 4.5h11.5l-3 4 3 4H6z"/><path d="M3.5 21h5"/>',
  it_salve: '<path' + A + ' d="M6 10.5h12v7a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/><path d="M5 7h14v3.5H5z"/><path d="M12 13v4.5M9.8 15.2h4.4" stroke-width="1.6"/>',
  it_horn: '<path' + A + ' d="M3.5 8.5c5 .4 9.8 2.4 13 6.2l2.6-2.4c1.4 2.6 1.6 5 .6 7.2-2.2.8-4.6.4-7-1.2l2.2-2.4C12 13.200 8 11.6 3.5 11.5z"/><path d="M19.5 4.500v2M21.5 8.5h-2" stroke-width="1.5"/>',
  it_ward: '<path' + A + ' d="M7 3.5h10v15l-5 2.500-5-2.500z"/><path d="M10 8h4M12 8v7M10 15h4" stroke-width="1.6"/>',
  it_firepot: '<path' + A + ' d="M7.200 11h9.600a6 6 0 0 1-2.800 9.500h-4A6 6 0 0 1 7.200 11z"/><path d="M9 11V8.500h6V11"/><path d="M12 8.500c0-2 1.600-2.400 1.200-5-1.800 1-3 2.600-2.400 5" stroke-width="1.5"/>',

  auto: ARROWS + '<path' + A + ' stroke="none" d="M10 8.8l5.4 3.2-5.4 3.2z"/>',
  auto_off: ARROWS + '<path d="M10.2 9.2v5.6"/><path d="M3.5 3.5l17 17" stroke-width="2.4"/>',
  manual: '<path d="M9 12V5.5a1.5 1.5 0 0 1 3 0V11M12 10.5V4.5a1.5 1.5 0 0 1 3 0v6M15 10.8V6.5a1.5 1.5 0 0 1 3 0v7.3a7 7 0 0 1-7 7h-.4a6 6 0 0 1-4.8-2.4L3.6 15.5a1.6 1.6 0 0 1 2.3-2.1L9 15.5"/>',
  atk: '<path d="M4 4l11 11M20 4L9 15"/><path d="M12.5 17.5l5-5M6.5 12.5l5 5"/><path' + AS + ' d="M16.6 16.6l3 3M7.4 16.6l-3 3"/>',
  def: '<path d="' + SHIELD + '"/><path' + A + ' stroke="none" d="M12 5.4l5 1.8v4.3c0 3.5-2.2 6-5 7.1z"/>',
  hunt: '<path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1"/><path d="M18 3.6v3.6h-3.6M6 20.4v-3.6h3.6"/><path' + AS + ' d="M14.6 8.6l-5 5M9 12.3l2.7 2.7M10.4 14.4l-1.6 1.6"/>',
  spd1: '<path' + A + ' stroke="none" d="M8 5.5l9 6.5-9 6.5z"/>',
  spd2: '<path' + A + ' stroke="none" d="M3.5 6l8 6-8 6zM12.5 6l8 6-8 6z"/>',
  spd3: '<path' + A + ' stroke="none" d="M1.5 7l6.5 5-6.5 5zM8.75 7l6.5 5-6.5 5zM16 7l6.5 5L16 17z"/>',
  pause: '<rect' + A + ' x="6" y="5" width="4" height="14" rx="1" stroke="none"/><rect' + A + ' x="14" y="5" width="4" height="14" rx="1" stroke="none"/>',
  play: '<path' + A + ' d="M7.5 4.8l11.5 7.2-11.5 7.2z"/>',
  retreat: '<path d="M9.5 14.5L4.5 9.5l5-5"/><path d="M4.5 9.5H15a5.5 5.5 0 0 1 0 11h-3.5"/>',

  party: '<path d="M6 21.5V2.5"/><path' + A + ' d="M6 3.5h12.5l-3.2 4.2 3.2 4.3H6"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.8 14.3A5 5 0 0 1 21.5 19"/>',
  bag: '<path d="M9 4.5h6l-1.6 3.2c4 1 6.6 4.6 6.6 8.2 0 3-2 5.1-5 5.1H9c-3 0-5-2.1-5-5.1 0-3.6 2.6-7.2 6.6-8.2z"/><path' + AS + ' d="M9.6 7.7h4.8"/><path' + A + ' stroke="none" d="M12 12.2l1.6 1.6-1.6 1.6-1.6-1.6z"/>',
  scroll: '<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7"/><path d="M6 4a2 2 0 0 0-2 2v1.5h4V6a2 2 0 0 0-2-2zM7 20a2 2 0 0 1-2-2v-1.5h4V18a2 2 0 0 1-2 2z"/><path d="M11 9h5M11 12.5h5M11 16h3"/>',
  house: '<path d="' + SHIELD + '"/><path d="M8 9.5l4 3 4-3"/><path' + A + ' stroke="none" d="M12 13.8l1.1 2.1 2.2.3-1.6 1.5.4 2.2-2.1-1.1-2.1 1.1.4-2.2-1.6-1.5 2.2-.3z"/>',
  church: '<path d="M12 2v5M9.8 4h4.4"/><path d="M4.5 21V11l7.5-4 7.5 4v10z"/><path' + A + ' d="M10 21v-3.8a2 2 0 0 1 4 0V21"/><path d="M3 21h18"/>',

  shop_weapon: '<path d="M20 4l-9.8 9.8"/><path' + A + ' d="M20 4h-3.4L8.4 12.2l3.4 3.4L20 7.4z" stroke-width="1.4"/><path d="M6.8 11.6l5.6 5.6M9.4 14.6L5 19"/><circle cx="4.4" cy="19.6" r="1.3"' + F + '/>',
  shop_armor: '<path' + A + ' d="M8 3L4 5v6l2 1v8.5h12V12l2-1V5l-4-2c-.5 1.8-2 3-4 3s-3.5-1.2-4-3z"/><path d="M12 9v11.5M8.5 14h7"/>',
  shop_item: '<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 9.5A3.5 3.5 0 0 1 7 5.5h10a3.5 3.5 0 0 1 3.5 4"/><path d="M3.5 13h17"/><rect' + A + ' x="10.3" y="11.3" width="3.4" height="4.4" rx=".8" stroke-width="1.4"/>',
  shop_merc: '<path d="M5 19v-6.5a7 7 0 0 1 14 0V19h-5v-4.5h-4V19z"/><path d="M5 12.5h14"/><path' + A + ' d="M12 5.5V3c2.5 0 4.5 1 5.5 2.5" stroke-width="1.8"/>',

  sk_asura: '<path stroke="#ffbe5c" d="M12 2v4M7 5l5 3 5-3M3 7l4 9M21 7l-4 9"/><path fill="#fe4852" d="M10 8h4v8l-2 6-2-6z"/><path stroke="#64ffda" d="M12 9v4"/>',
  sk_attack: '<path d="M4 20l11-11"/><path d="M13.5 7.5l3-3 3 3-3 3"/><path d="M5 15.5L8.5 19M3 19.5l1.5 1.5"/><path' + AS + ' d="M10.5 3.5c4.5-.5 9 2.6 10 7.5M14.5 2.5c2.6.6 4.6 2.2 5.6 4"/>',
  sk_heal: '<path' + A + ' d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/>',
  sk_fist: '<rect' + A + ' x="6.6" y="7" width="3.3" height="6" rx="1.6"/><rect' + A + ' x="10" y="6.5" width="3.3" height="6.5" rx="1.6"/><rect' + A + ' x="13.4" y="7" width="3.3" height="6" rx="1.6"/><rect' + A + ' x="16.8" y="8" width="3" height="5" rx="1.5"/><path d="M6.6 13h13.2v2.4a5.6 5.6 0 0 1-5.6 5.6h-2.8a4.8 4.8 0 0 1-4.8-4.8z"/><path d="M6.8 15.5h5.6"/><path' + AS + ' d="M2.5 10h2.2M2 13.5h2.8M2.5 17h2.2"/>',      // 2.2.5 무투가: 쥔 주먹(손가락 넷 · 엄지) · 기세 선

  sk_shieldbash: '<path' + A + ' d="M10 3l6 2.2v5c0 4-2.7 6.8-6 7.8-3.3-1-6-3.8-6-7.8v-5z"/><path d="M10 6.5v8"/><path' + AS + ' d="M18.5 7.5l3-1.5M19 11.5h3M18.5 15.5l3 1.5"/>',
  sk_bulwark: '<path' + A + ' d="' + SHIELD + '"/><path d="M12 5.5v13M7.5 10h9"/>',
  sk_cover: '<circle cx="6.5" cy="7" r="2.6"/><path d="M2.5 20a4.5 4.5 0 0 1 8.5-2"/><path' + A + ' d="M16.5 6.5l5 1.8v4c0 3.4-2.2 5.8-5 6.7-2.8-.9-5-3.3-5-6.7v-4z"/>',
  sk_charge: '<path d="M2.5 12h14"/><path' + A + ' d="M16 8.5l6 3.5-6 3.5z"/><path' + AS + ' d="M3 7h5M3 17h6M6 4.5h3"/>',
  sk_hoof: '<path d="M6.5 4v6.5a5.5 5.5 0 0 0 11 0V4"/><path' + A + ' d="M4 3.5h5v2.5H4zM15 3.5h5v2.5h-5z" stroke-width="1.4"/><path' + AS + ' d="M3 21h18M6 18.5l-1.5 2.5M18 18.5l1.5 2.5"/>',
  sk_hunt: '<path d="M3.5 20.5l12-12"/><path' + A + ' d="M13.5 4.5h6v6z"/><path' + AS + ' d="M3 11l3 3M7 6.5l3 3"/>',
  sk_dive: '<path' + A + ' d="M2.5 5.5c4.5 0 7.5 2 9.5 5.5-3.2-1.2-6.4-1.2-9.5.8z"/><path d="M16 2.5v15"/><path' + AS + ' d="M12 14l4 5 4-5"/>',
  sk_gust: '<path d="M3 8.5h11a3 3 0 1 0-3-3"/><path' + AS + ' d="M3 13h15a3 3 0 1 1-3 3"/><path d="M3 17.5h6"/>',
  sk_hook: '<path d="M4.5 19.5l11-11"/><path' + A + ' d="M13 5l6-1-1 6z"/><path d="M14 9l-2.6-.4M10.6 12.4l-.4-2.6"/><path' + AS + ' d="M4.5 19.5c-2.2-2.6.4-5.2 3-4.2"/>',
  sk_wave: '<path d="M2 15.5c3 0 3-4 6.5-4s3.5 4 6.5 4 3-4 6.5-4"/><path' + AS + ' d="M2 20c3 0 3-3 6.5-3s3.5 3 6.5 3 3-3 6.5-3"/><path' + A + ' d="M5.5 10.5c.6-4.5 6.5-6.5 9.5-3.5-2.5-.3-4.5 1-5.5 3.5z" stroke-width="1.4"/>',
  sk_pin: '<path d="M12 2.5v14"/><path' + A + ' d="M9 6.5l3-4 3 4z"/><path d="M4 20.5h16"/><path' + AS + ' d="M7.5 17.5a4.5 2.4 0 0 0 9 0"/>',
  sk_skewer: '<path d="M2 12h17"/><path' + A + ' d="M17 8.5l5 3.5-5 3.5z"/><circle' + AS + ' cx="6.5" cy="12" r="2.6"/><circle' + AS + ' cx="12.5" cy="12" r="2.6"/>',
  sk_brace: '<path d="M4.5 20.5L17 8M19.5 20.5L7 8"/><path' + A + ' d="M15.5 6.5l5-3.5-2 5.5zM8.5 6.5l-5-3.5 2 5.5z"/><path' + AS + ' d="M3 21.5h18"/>',
  sk_mark: '<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle' + A + ' cx="12" cy="12" r="2.4" stroke="none"/>',
  sk_retreat: '<path d="M9 12h12.5M18.5 9l3 3-3 3"/><path' + AS + ' d="M6.5 7l-4 5 4 5M10.5 8.5l-3 3.5 3 3.5"/>',
  sk_lamp: '<path d="M4 15h13l-2 4H7.5z"/><path d="M17 15c2.5 0 3.5-1.4 3.5-3"/><path' + A + ' d="M10.5 3.5c2.2 2.6 3.2 4.6 1.6 7.2-1 1.5-3 1.5-4-.2-1-2 1-3.6 2.4-7z" stroke-width="1.4"/>',
  sk_ward: '<path d="' + SHIELD + '"/><path' + A + ' d="M12 7c2 2.4 3 4 1.8 6.2-.8 1.4-2.8 1.4-3.6 0C9 11 10.2 9.6 12 7z" stroke-width="1.3"/>',
  sk_haste: '<path' + A + ' d="M8.5 4.5v9l-3.5 4h11c2 0 3-1 3-2.8l-5-1.2V4.5z" stroke-width="1.6"/><path' + AS + ' d="M8.5 8C5.5 7 3 7.5 2 9M8.5 11c-3 0-4.8.6-6 2"/>',
  sk_sanct: '<path d="M3 19.5h18"/><path' + A + ' d="M5 19.5a7 7 0 0 1 14 0z"/><path' + AS + ' d="M12 5.5V2.5M6.5 7.5L4.8 5.8M17.5 7.5l1.7-1.7"/>',
  sk_flame: '<path' + A + ' d="M12 2.5c3 4 6.5 6.2 6.5 10.5a6.5 6.5 0 0 1-13 0c0-2.6 1.5-4.4 3.2-5.4 0 2 1 3.2 2.1 3.2 0-3.2-1-5.4 1.2-8.3z"/><path' + AS + ' d="M12 14c1.4 1.2 1.8 2.6.2 4.2"/>',
  sk_frost: '<path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6"/><path' + AS + ' d="M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2"/>',
  sk_bolt: '<path' + A + ' d="M13.5 2L5 13.5h6l-2 8.5 9.5-12.5h-6l2-7.5z"/><path' + AS + ' d="M19 15.5l2.5 1.5M2.5 6l2.5 1"/>',
  sk_meteor: '<circle' + A + ' cx="15.5" cy="15.5" r="5"/><path' + AS + ' d="M3 3l8 8M8 2.5l5.5 5.5M2.5 8l5.5 5.5"/>',
  sk_drain: '<path' + A + ' d="M12 3c3 4.5 6.5 7.5 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.5 9 7.5 12 3z"/><path' + AS + ' d="M9 14.5a3 3 0 1 0 3-3M12 9.5l.5 2-2 .5"/>',
  sk_skull: '<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.3 4.4 3 5.5V19.5h9V16c1.7-1.1 3-2.9 3-5.5A7.5 7.5 0 0 0 12 3z"/><circle' + A + ' cx="9" cy="11" r="1.8" stroke="none"/><circle' + A + ' cx="15" cy="11" r="1.8" stroke="none"/><path d="M10.5 19.5v-2M13.5 19.5v-2"/>',
  sk_hex: '<path d="M2 12c3-5 6.5-7 10-7s7 2 10 7c-3 5-6.5 7-10 7s-7-2-10-7z"/><circle' + A + ' cx="12" cy="12" r="3"/><path' + AS + ' d="M12 1.5v2M12 20.5v2M4 4.5l1.5 1.5M20 4.5L18.5 6"/>',
  sk_plague: '<path' + A + ' d="M6.5 15.5a4 4 0 0 1 .4-8 5.2 5.2 0 0 1 10 .8 3.6 3.6 0 0 1 .6 7.2z"/><circle' + AS + ' cx="8" cy="19.5" r="1.4"/><circle' + AS + ' cx="13" cy="20.5" r="1"/><circle' + AS + ' cx="17" cy="19" r="1.2"/>',
  sk_volley: '<path d="M6 3v12M12 3v14M18 3v12"/><path' + AS + ' d="M4 12.5l2 3 2-3M10 14.5l2 3 2-3M16 12.5l2 3 2-3"/><path d="M3 21h18" stroke-width="1.4"/>',
  sk_star: '<path' + A + ' d="M12 2.5l2.8 6 6.5.6-4.9 4.3 1.5 6.4L12 16.5l-5.9 3.3 1.5-6.4-4.9-4.3 6.5-.6z"/>',
  sk_sun: '<circle' + A + ' cx="12" cy="12" r="4.2"/><path' + AS + ' d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  sk_horn: '<path' + A + ' d="M3 9.5l4-.5 9-5v16l-9-5-4-.5z"/><path' + AS + ' d="M19 8.5c1.4 1 2 2.2 2 3.5s-.6 2.5-2 3.5"/>',
  sk_buff: '<path d="M6 12.5l6-6 6 6"/><path' + AS + ' d="M6 18.5l6-6 6 6"/>',
  sk_guard: '<path d="' + SHIELD + '"/><path' + AS + ' d="M8.5 11.8l2.5 2.5 4.6-4.6"/>',
  sk_magic: '<path' + A + ' d="M11 3l1.9 6.6L19.5 11.5l-6.6 1.9L11 20l-1.9-6.6-6.6-1.9 6.6-1.9z"/><path' + A + ' d="M18.5 2.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" stroke-width="1.2"/>',
  sk_ranged: '<path d="M7 3a14 14 0 0 1 0 18"/><path d="M7 3v18" stroke-width="1.2"/><path' + AS + ' d="M3 12h17M17 9l3 3-3 3"/>',

  st_atk: '<path d="M18 3.5h2.5V6L10 16.5 7.5 14z"/><path d="M6 12.5l5.5 5.5M8 16l-4 4"/>',
  st_def: '<path d="' + SHIELD + '"/>',

  tw_anvil: '<path' + A + ' d="M3.5 7.5H16v3.4c-2 .4-3.2 1.6-3.6 3.6H9.2c-.5-2.6-2.5-4-5.7-4.2z"/><path d="M16 7.5h5c-.4 2-2.2 3.2-5 3.4"/><path d="M9.4 14.5v2.6M12.2 14.5v2.6"/><path d="M6.5 20.5h9l-1.4-3.4H7.9z"/><path' + AS + ' d="M19.5 2.2v3M18 3.7h3" stroke-width="1.5"/>',
  tw_grave: '<path' + A + ' d="M2.5 20.5c1.2-3.6 4.6-5.7 9.5-5.7s8.3 2.1 9.5 5.7z"/><path d="M12 7.8v8.2" stroke-width="2.6"/><path d="M12 4.6v3M8.6 7.8h6.8"/><circle cx="12" cy="3.4" r="1.1"' + F + '/><path' + AS + ' d="M5.6 10.8v3.8M4.3 12.1h2.6M18.4 10.8v3.8M17.1 12.1h2.6" stroke-width="1.5"/>',
  tw_museum: '<path' + A + ' d="M3 9.2l9-5.6 9 5.6z"/><path d="M6 12v5.5M10 12v5.5M14 12v5.5M18 12v5.5"/><path d="M3.5 20.5h17"/>',
  tw_book: '<path d="M12 6.8C10 5.4 7.4 4.9 4 5.2v13c3.4-.3 6 .2 8 1.6 2-1.4 4.6-1.9 8-1.6v-13c-3.4-.3-6 .2-8 1.6z"/><path d="M12 6.8v13"/><path' + AS + ' d="M6.6 9.4c1.1 0 2.1.2 2.9.5M6.6 12.6c1.1 0 2.1.2 2.9.5" stroke-width="1.5"/><path' + A + ' stroke="none" d="M16 8.6l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>',
  tw_trophy: '<path' + A + ' d="M7.5 3.8h9v5.4a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 5.6h-3c.1 2.8 1.2 4.3 3.3 4.7M16.5 5.6h3c-.1 2.8-1.2 4.3-3.3 4.7"/><path d="M12 13.7v3.3"/><path d="M8.6 20.5h6.8l-.9-3.5H9.5z"/>',
  tw_rings: '<circle cx="8.8" cy="14.6" r="5"/><circle cx="15.2" cy="14.6" r="5"/><path' + A + ' d="M8.8 3.2l2.2 2.4-2.2 2.9-2.2-2.9z" stroke-width="1.4"/>',
  tw_medal: '<path d="M8 2.8h8l-2.2 6M8 2.8l2.2 6"/><circle cx="12" cy="14.8" r="5.6"/><path' + A + ' stroke="none" d="M12 11.6l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z"/>'
};
var cache = {};
DS.ICONS = Object.keys(P);
DS.icon = function (name, size, opt) {
  opt = opt || {};
  var n = P[name] ? name : 'house', sz = size || 24, k = n + '|' + sz + '|' + (opt.cls || '') + '|' + (opt.title || '');
  if (cache[k]) return cache[k];
  var t = opt.title ? '<title>' + String(opt.title).replace(/[&<>]/g, '') + '</title>' : '';
  return (cache[k] = '<svg class="ic ic-' + n + (sz <= 14 ? ' icsm' : '') + (opt.cls ? ' ' + opt.cls : '') + '" viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (t ? ' role="img"' : ' aria-hidden="true"') + '>' + t + P[n] + '</svg>');
};

DS.ICON_CSS = '.ic{flex:none;display:block}.ic .a{fill:var(--ic-a,currentColor)}.ic .as{stroke:var(--ic-a,currentColor)}';
if (typeof module !== 'undefined') module.exports = DS;
})();





(function () {
'use strict';
var X = 4, N = 14;
function hex(h) { var s = String(h).replace('#', ''); if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2]; var v = parseInt(s, 16) || 0; return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }
function mixc(a, b, f) { a = hex(a); b = hex(b); return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; }
function ink(c) { var v = hex(c); return v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11 < 46 ? mixc(c, '#9a8fc0', 0.42) : mixc(c, '#18111c', 0.78); }      // 아주 어두운 몸(그림자 주머니)은 선을 밝게: 어두운 칸 바탕에 묻히지 않게
var LW = 0.62;

function part(g, f, c, d, l, o) {
  o = o || {}; var sd = o.sd == null ? 1.15 : o.sd, hl = o.hl == null ? 0.5 : o.hl;
  g.save(); g.beginPath(); f(g);
  if (o.flat) { g.fillStyle = c; g.fill(); }
  else {
    g.fillStyle = d || c; g.fill(); g.clip();
    g.translate(-sd * 0.55, -sd * 0.8); g.beginPath(); f(g); g.fillStyle = l || c; g.fill(); g.clip();
    g.translate(hl * 0.6, hl * 0.85); g.beginPath(); f(g); g.fillStyle = c; g.fill();
  }
  g.restore();
  if (o.lw !== 0) { g.beginPath(); f(g); g.lineWidth = o.lw || LW; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = o.ln || ink(d || c); g.stroke(); }
}

function rod(g, pts, c, w, ln) {
  var i, k;
  for (k = 0; k < 2; k++) {
    g.beginPath(); g.moveTo(pts[0], pts[1]);
    if (pts.length === 6) g.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else if (pts.length === 8) g.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); else for (i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = k ? w : w + LW * 1.7; g.strokeStyle = k ? c : (ln || ink(c)); g.stroke();
  }
}
function line(g, pts, c, w) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w || 0.5; g.strokeStyle = c; g.stroke(); }
function dot(g, x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fillStyle = c; g.fill(); }

function svg(g, d) {
  var t = d.match(/[MLCQZHV]|-?\d*\.?\d+/g), i = 0, c = '', x = 0, y = 0, n = function () { return parseFloat(t[i++]); };
  while (i < t.length) {
    if (/[MLCQZHV]/.test(t[i])) c = t[i++];
    if (c === 'M') { x = n(); y = n(); g.moveTo(x, y); c = 'L'; }
    else if (c === 'L') { x = n(); y = n(); g.lineTo(x, y); }
    else if (c === 'H') { x = n(); g.lineTo(x, y); }
    else if (c === 'V') { y = n(); g.lineTo(x, y); }
    else if (c === 'C') { var a = n(), b = n(), e = n(), f = n(); x = n(); y = n(); g.bezierCurveTo(a, b, e, f, x, y); }
    else if (c === 'Q') { var q = n(), r = n(); x = n(); y = n(); g.quadraticCurveTo(q, r, x, y); }
    else if (c === 'Z') { g.closePath(); }
    else i++;
  }
}
function S(d) { return function (g) { svg(g, d); }; }
function circ(x, y, r) { return function (g) { g.arc(x, y, r, 0, 6.2832); }; }
function ell(x, y, rx, ry, rot) { return function (g) { g.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); }; }
function rr(x, y, w, h, r) { return function (g) { r = Math.min(r, w / 2, h / 2); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }; }
function poly(p) { return function (g) { g.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); }; }
function star(x, y, r1, r2, n, rot) { return function (g) { for (var i = 0; i < n * 2; i++) { var a = (rot || 0) + i * Math.PI / n, r = i & 1 ? r2 : r1; if (i) g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); }; }
var SACK = 'M4.6 3.6C2.4 5.2 1.1 7.4 1.2 9.3C1.3 11 2.9 11.5 6 11.5C9.1 11.5 10.7 11 10.8 9.3C10.9 7.4 9.6 5.2 7.4 3.6Z';
var JAR = 'M3.4 3.6C1.4 4.8 0.9 7.2 1.5 9C2.1 10.8 3.6 11.4 6 11.4C8.4 11.4 9.9 10.8 10.5 9C11.1 7.2 10.6 4.8 8.6 3.6Z';
var TORSO = 'M2.1 1.3L4.5 1.3C5 2.6 7 2.6 7.5 1.3L9.9 1.3L11.3 4.3L9.6 5.3L9.7 10.9L2.3 10.9L2.4 5.3L0.7 4.3Z';
var HEATER = 'M6 0.7C7.8 1.5 9.6 1.9 11 1.9C11 6.4 9.5 9.6 6 11.5C2.5 9.6 1 6.4 1 1.9C2.4 1.9 4.2 1.5 6 0.7Z';
var V = {
  leaf: function (g, p) {
    rod(g, [0.9, 11.2, 3.6, 8.6], p.o, 0.9);
    part(g, S('M11.3 0.7C6.6 0.5 2.5 3.6 2.3 8.3C2.3 9.2 2.7 9.7 3.4 9.8C8.2 9.7 11.4 5.8 11.3 0.7Z'), p[1], p[2], p[3], { sd: 1.6 });
    line(g, [3.6, 9, 9.7, 2.5], p[2], 0.5); line(g, [5.6, 6.9, 5.4, 4.6], p[2], 0.4); line(g, [7.5, 4.9, 7.4, 3], p[2], 0.4); line(g, [5.2, 7.3, 7.6, 7.4], p[2], 0.4); line(g, [7.1, 5.3, 9.2, 5.3], p[2], 0.4);
  },
  bomb: function (g, p) {
    rod(g, [6.6, 3.4, 7.2, 1.6, 9, 1.5], p.o, 0.6);
    part(g, star(9.6, 1.4, 1.5, 0.6, 4, 0.3), p.y, p.t, p.w, { sd: 0.6, hl: 0.2, ln: ink(p.t), lw: 0.4 });
    part(g, circ(5.8, 7.6, 3.9), p[1], p[2], p[3], { sd: 1.7, hl: 0.7 });
    part(g, rr(4.6, 2.9, 2.6, 1.5, 0.4), p.m, p.M, p.w, { sd: 0.6, hl: 0.2 });
    dot(g, 4.3, 6.1, 0.6, p[3]);
  },
  pouch: function (g, p) {
    part(g, S('M3.6 0.8L6 2.5L8.4 0.8L7.6 3.9L4.4 3.9Z'), p[1], p[2], p[3], { sd: 0.8 });
    part(g, S(SACK), p[1], p[2], p[3], { sd: 1.6 });
    rod(g, [4.3, 3.8, 7.7, 3.8], p.h, 0.7);
    line(g, [3.2, 6.6, 2.7, 8.6], p[3], 0.5);
  },
  jar: function (g, p) {
    part(g, rr(3.9, 0.5, 4.2, 2.2, 0.9), p.o, p.O, mixc(p.o, '#ffffff', 0.3), { sd: 0.7, hl: 0.3 });
    part(g, S(JAR), p[1], p[2], p[3], { sd: 1.7, hl: 0.6 });
    part(g, rr(3.1, 2.5, 5.8, 1.5, 0.6), p[2], mixc(p[2], '#18111c', 0.3), p[1], { sd: 0.6, hl: 0.3 });
    g.beginPath(); g.ellipse(4, 6.4, 0.7, 1.5, 0.5, 0, 6.2832); g.fillStyle = p[3]; g.fill();
  },
  flask: function (g, p) {
    part(g, rr(4.9, 0.3, 2.2, 1.7, 0.5), p.o, p.O, mixc(p.o, '#ffffff', 0.3), { sd: 0.5, hl: 0.2 });
    part(g, S('M5.1 2L5.1 4.5C3 5.5 2.1 7.3 2.3 8.8C2.6 10.7 4.2 11.5 6 11.5C7.8 11.5 9.4 10.7 9.7 8.8C9.9 7.3 9 5.5 6.9 4.5L6.9 2Z'), p[1], p[2], p[3], { sd: 1.5, hl: 0.6 });
    part(g, rr(4.5, 1.8, 3, 1, 0.3), p.m, p.M, p.w, { sd: 0.4, hl: 0.2 });
    g.beginPath(); g.ellipse(4.3, 7.6, 0.6, 1.3, 0.5, 0, 6.2832); g.fillStyle = p.w; g.fill();
  },
  horn: function (g, p) {
    part(g, S('M0.9 3.4C2.6 8.6 6.6 10.6 10.9 6.4L9.3 2.2C7.4 5.2 4.2 5.2 2 2.6Z'), p[1], p[2], p[3], { sd: 1.3 });
    part(g, ell(10.1, 4.3, 1.2, 2.4, -0.35), mixc(p[2], '#18111c', 0.45), mixc(p[2], '#18111c', 0.6), p[2], { sd: 0.7, hl: 0.3 });
    rod(g, [6.6, 4.9, 7.9, 8.2], p.g, 0.8, ink(p.G));
    rod(g, [1, 3.2, 1.8, 2.6], p.g, 0.7, ink(p.G));
  },
  feather: function (g, p) {
    part(g, S('M11.2 0.7C7.2 0.8 3.6 4 2.6 9.4C3 9.5 3.4 9.5 3.8 9.4L4.2 8.2L5.2 8.8C6 8.4 6.8 7.9 7.5 7.3L7.4 6.1L8.6 6.2C10.2 4.6 11.2 2.6 11.2 0.7Z'), p[1], p[2], p[3], { sd: 1.4 });
    line(g, [0.7, 11.4, 3.2, 8.8], ink(p[2]), 1.1); line(g, [0.7, 11.4, 9.6, 2.4], p.w, 0.5);
  },
  talisman: function (g, p) {
    rod(g, [4.2, 2.6, 6, 0.7, 7.8, 2.6], p.o, 0.5);
    part(g, S('M3.2 2.3L8.8 2.3L8.8 10.2L7.6 9.4L6 10.9L4.4 9.4L3.2 10.2Z'), p.l, p.L, p.w, { sd: 1.1, hl: 0.4 });
    line(g, [6, 3.6, 6, 8.4], p[1], 0.8); line(g, [4.6, 4.5, 7.4, 4.5], p[1], 0.7); line(g, [4.7, 6.4, 7.3, 6.4], p[1], 0.7); line(g, [5.2, 8.2, 6.8, 8.2], p[1], 0.6);
  },
  scroll: function (g, p) {
    part(g, rr(2, 2.2, 8, 7.6, 0.4), p.l, p.L, p.w, { sd: 1.2, hl: 0.4 });
    line(g, [3.4, 4.9, 8.4, 4.9], p.L, 0.5); line(g, [3.4, 6.4, 6.4, 6.4], p.L, 0.5); line(g, [3.4, 7.9, 5.8, 7.9], p.L, 0.5);
    part(g, circ(8, 7.4, 1.25), p[1], p[2], p[3], { sd: 0.6, hl: 0.25, lw: 0.4 });
    part(g, rr(0.7, 0.9, 10.6, 2.1, 1), p.o, p.O, mixc(p.o, '#ffffff', 0.3), { sd: 0.7, hl: 0.3 });
    part(g, rr(0.7, 9, 10.6, 2.1, 1), p.o, p.O, mixc(p.o, '#ffffff', 0.3), { sd: 0.7, hl: 0.3 });
  },
  bell: function (g, p) {
    g.beginPath(); g.arc(6, 1.5, 0.9, 0, 6.2832); g.lineWidth = 1.5; g.strokeStyle = ink(p[2]); g.stroke(); g.lineWidth = 0.6; g.strokeStyle = p[2]; g.stroke();
    part(g, circ(6, 10.4, 1.05), p[2], mixc(p[2], '#18111c', 0.3), p[1], { sd: 0.5, hl: 0.2 });
    part(g, S('M6 2C3.7 2 3.5 5 3.1 7C2.9 8.2 2.1 8.8 1.3 9.5C1.2 9.9 1.4 10.1 1.8 10.1L10.2 10.1C10.6 10.1 10.8 9.9 10.7 9.5C9.9 8.8 9.1 8.2 8.9 7C8.5 5 8.3 2 6 2Z'), p[1], p[2], p[3], { sd: 1.4 });
    line(g, [2.7, 8.5, 9.3, 8.5], p[2], 0.5);
  },
  campfire: function (g, p) {
    part(g, S('M6 0.5C7.5 2.5 9.7 4.2 9.5 6.7C9.3 8.6 7.8 9.6 6 9.6C4.2 9.6 2.7 8.6 2.5 6.7C2.4 5.3 3.2 4.3 4.1 3.5C4.2 4.5 4.6 5 5.1 5.2C4.8 3.4 5.1 1.9 6 0.5Z'), p.t, p.r, p.y, { sd: 1.3, hl: 0.5, ln: ink(p.R) });
    part(g, S('M6.2 4.6C7 5.6 7.9 6.4 7.8 7.5C7.7 8.4 7 8.9 6.1 8.9C5.2 8.9 4.5 8.4 4.5 7.5C4.5 6.8 5 6.3 5.5 5.9C5.6 6.3 5.8 6.5 6 6.6C5.9 5.9 6 5.2 6.2 4.6Z'), p.y, p.y, p.w, { lw: 0, sd: 0.4, hl: 0.3 });
    rod(g, [1.4, 11.2, 10.6, 9], p.o, 1.2, ink(p.O)); rod(g, [1.4, 9, 10.6, 11.2], p.o, 1.2, ink(p.O));
  },
  drum: function (g, p) {
    rod(g, [0.8, 0.8, 3.9, 3.3], p.o, 0.7); rod(g, [11.2, 0.8, 8.1, 3.3], p.o, 0.7);
    part(g, S('M1.2 4.4L1.2 8.6C1.2 10.1 3.3 11.3 6 11.3C8.7 11.3 10.8 10.1 10.8 8.6L10.8 4.4Z'), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [2.4, 6.4, 3.8, 9.9, 5.2, 6.8, 6.6, 10.2, 8, 6.8, 9.4, 9.6], p.l, 0.45);
    part(g, ell(6, 4.4, 4.8, 1.8), p.l, p.L, p.w, { sd: 0.7, hl: 0.3 });
  },
  whet: function (g, p) {
    part(g, poly([1, 6.4, 7, 2.2, 11, 3.6, 11, 5.8, 5, 10, 1, 8.6]), p[2], mixc(p[2], '#18111c', 0.25), p[2], { flat: true });
    part(g, poly([1, 6.4, 7, 2.2, 11, 3.6, 5, 7.8]), p[1], p[1], p[3], { sd: 0.2, hl: 0.9 });
    line(g, [5, 7.8, 5, 10], ink(p[2]), 0.45); line(g, [3.2, 6.6, 7.4, 3.8], p[3], 0.4);
  },
  shield: function (g, p) {
    part(g, S(HEATER), p[1], p[2], p[3], { sd: 1.6 });
    g.save(); g.beginPath(); svg(g, HEATER); g.clip(); g.translate(6, 6); g.scale(0.76, 0.78); g.translate(-6, -6); g.beginPath(); svg(g, HEATER); g.lineWidth = 0.5; g.strokeStyle = p[2]; g.stroke(); g.restore();
    part(g, circ(6, 5.4, 1.5), p.g, p.G, p.y, { sd: 0.7, hl: 0.3 });
  },
  sack: function (g, p) {
    part(g, S('M4 0.7L5.9 2.3L7.9 0.6L7.5 3.5L4.5 3.5Z'), p[1], p[2], p[3], { sd: 0.8 });
    part(g, S('M4.6 3.4C2.3 4.8 1 7 1 9.4C1 10.8 2 11.5 3.4 11.5L8.6 11.5C10 11.5 11 10.8 11 9.4C11 7 9.7 4.8 7.4 3.4Z'), p[1], p[2], p[3], { sd: 1.7 });
    rod(g, [4.4, 3.5, 7.6, 3.5], p.H, 0.7);
    line(g, [6.6, 7, 8.6, 7], p[2], 0.45); line(g, [6.8, 6.4, 6.8, 7.6], p[2], 0.4); line(g, [7.6, 6.4, 7.6, 7.6], p[2], 0.4); line(g, [8.4, 6.4, 8.4, 7.6], p[2], 0.4);
  },
  coinbag: function (g, p) {
    part(g, S('M4 0.7L5.9 2.3L7.9 0.6L7.5 3.5L4.5 3.5Z'), p[1], p[2], p[3], { sd: 0.8 });
    part(g, S('M4.6 3.4C2.3 4.8 1.4 7 1.4 9.2C1.4 10.6 2.4 11.3 3.8 11.3L8.6 11.3C10 11.3 11 10.6 11 9.2C11 7 9.7 4.8 7.4 3.4Z'), p[1], p[2], p[3], { sd: 1.7 });
    rod(g, [4.4, 3.5, 7.6, 3.5], p.H, 0.7);
    part(g, circ(6.6, 7.4, 1.7), p.g, p.G, p.y, { sd: 0.7, hl: 0.3 }); line(g, [6.6, 6.6, 6.6, 8.2], p.G, 0.5);
    part(g, ell(2.4, 10.6, 1.9, 1.1), p.g, p.G, p.y, { sd: 0.6, hl: 0.3 }); part(g, ell(4.6, 11, 1.7, 0.9), p.g, p.G, p.y, { sd: 0.6, hl: 0.3 });
  },
  boot: function (g, p) {
    part(g, rr(1.9, 9.8, 9.9, 1.6, 0.6), p.h, p.H, p.o, { sd: 0.5, hl: 0.2 });
    part(g, S('M2.5 1.2L7 1.2L7 5.9C8.7 6.5 10.6 7.3 11.3 8.7L11.3 10.1L2.5 10.1Z'), p[1], p[2], p[3], { sd: 1.4 });
    part(g, rr(2.1, 0.6, 5.3, 1.9, 0.5), p.g, p.G, p.y, { sd: 0.6, hl: 0.3 });
    line(g, [7, 6.4, 5.4, 7.4], p[2], 0.45);
  },
  ticket: function (g, p) {
    part(g, S('M1 2.6L11 2.6L11 4.9C10 5 10 7.4 11 7.5L11 9.8L1 9.8L1 7.5C2 7.4 2 5 1 4.9Z'), p[1], p[2], p[3], { sd: 1.3 });
    line(g, [8, 3.5, 8, 4.3], p[2], 0.5); line(g, [8, 5.4, 8, 7], p[2], 0.5); line(g, [8, 8.1, 8, 8.9], p[2], 0.5);
    part(g, star(4.8, 6.2, 1.9, 0.85, 5, -Math.PI / 2), p[3], p[3], p.w, { sd: 0.3, hl: 0.3, lw: 0.4, ln: p[2] });
  },
  banner: function (g, p) {
    part(g, S('M2 1.5C4.8 0.9 7.6 2.1 10.9 1.5L8.9 4.9L10.9 8.3C7.6 8.9 4.8 7.7 2 8.3Z'), p[1], p[2], p[3], { sd: 1.4 });
    part(g, circ(5.6, 4.9, 1.35), p.w, p.l, p.w, { sd: 0.5, hl: 0.1, lw: 0.4, ln: p[2] });
    rod(g, [1.5, 1.4, 1.5, 11.5], p.o, 0.9, ink(p.O));
    part(g, circ(1.5, 0.9, 0.85), p.g, p.G, p.y, { sd: 0.4, hl: 0.2, lw: 0.45 });
  },
  fang: function (g, p) {
    part(g, S('M3 0.8C7 1.5 9.4 5 8.6 11.3C6 9.6 3.4 6.4 3 0.8Z'), p.l, p.L, p.w, { sd: 1.3, hl: 0.4 });
    part(g, S('M2.4 0.6C4.4 0.4 6.2 1.2 7.2 2.6C6 3.4 4.4 3.5 3 3Z'), p[2] || p.L, mixc(p.L, '#18111c', 0.35), p.l, { sd: 0.5, hl: 0.2 });
  },
  gem: function (g, p) {
    part(g, poly([3, 1.8, 9, 1.8, 11.2, 4.6, 6, 10.9, 0.8, 4.6]), p[1], p[2], p[3], { sd: 1.6, hl: 0.5 });
    g.save(); g.beginPath(); poly([3, 1.8, 9, 1.8, 7.6, 4.6, 4.4, 4.6])(g); g.fillStyle = p[3]; g.globalAlpha = 0.75; g.fill(); g.restore();
    line(g, [0.8, 4.6, 11.2, 4.6], p[2], 0.4); line(g, [4.4, 4.6, 6, 10.9, 7.6, 4.6], p[2], 0.4); line(g, [3, 1.8, 4.4, 4.6], p[2], 0.4); line(g, [9, 1.8, 7.6, 4.6], p[2], 0.4);
  },

  memorial: function (g, p) {
    part(g, poly([4, 0.6, 8, 0.6, 10, 2.6, 10, 9, 11, 9, 11, 11, 1, 11, 1, 9, 2, 9, 2, 2.6]), p[1], p[2], p[3], { sd: 1.5 });
    rod(g, [6, 2.6, 6, 8.6], p.g, 0.7, ink(p.G)); rod(g, [4.4, 4.4, 7.6, 4.4], p.g, 0.7, ink(p.G));
  },
  rings: function (g, p) {
    var ring = function (x, c, d) { g.beginPath(); g.arc(x, 6.6, 2.9, 0, 6.2832); g.lineWidth = 1.9; g.strokeStyle = ink(d); g.stroke(); g.lineWidth = 0.95; g.strokeStyle = c; g.stroke(); };
    ring(4, p[1], p[2]); ring(8, p[3], p[2]);
    g.save(); g.beginPath(); g.rect(0, 0, 12, 6.6); g.clip(); ring(4, p[1], p[2]); g.restore();
    part(g, poly([4, 1.6, 5.2, 2.9, 4, 4.2, 2.8, 2.9]), p.c, mixc(p.c, '#3572b8', 0.5), p.w, { sd: 0.6, hl: 0.3, lw: 0.45 });
  },
  cradle: function (g, p) {
    rod(g, [1.2, 10.8, 6, 12.6, 10.8, 10.8], p.O, 0.7);
    part(g, S('M1 6.2C1 3.2 2.8 1.2 5.4 1.2L5.4 6.2Z'), p[1], p[2], p[3], { sd: 1.1 });
    part(g, S('M1 6L11 6C11 9.2 9 10.4 6 10.4C3 10.4 1 9.2 1 6Z'), p[1], p[2], p[3], { sd: 1.4 });
    part(g, S('M5.4 5.2C7.4 4.4 9.4 4.6 10.9 6L5.4 6Z'), p.w, p.l, p.w, { sd: 0.5, hl: 0.1, lw: 0.45, ln: ink(p.L) });
  },
  fcrest: function (g, p) {
    var d = 'M1.2 0.8L10.8 0.8L10.8 5.6C10.8 8.6 8.6 10.6 6 11.6C3.4 10.6 1.2 8.6 1.2 5.6Z';
    part(g, S(d), p[1], p[2], p[3], { sd: 1.6 });
    g.save(); g.beginPath(); svg(g, d); g.clip(); g.beginPath(); g.rect(1.2, 0.8, 2.3, 11); g.fillStyle = p.g; g.fill(); g.beginPath(); g.rect(2.9, 0.8, 0.6, 11); g.fillStyle = p.G; g.fill(); g.restore();
    g.beginPath(); svg(g, d); g.lineWidth = LW; g.lineJoin = 'round'; g.strokeStyle = ink(p[2]); g.stroke();
    part(g, circ(7, 5, 1.8), p.w, p.l, p.w, { sd: 0.6, hl: 0.1, lw: 0.45, ln: ink(p[2]) });
  },
  cane: function (g, p) {
    rod(g, [2, 11.4, 8.3, 3.7], p[1], 1, ink(p[2])); rod(g, [8.3, 3.7, 10.4, 0.6, 6.4, 0.2, 5, 3], p[1], 1, ink(p[2]));
    rod(g, [7.5, 4.7, 8.1, 3.95], p.g, 1.05, ink(p.G));
  },

  sword: function (g, p) {
    part(g, poly([11.7, 0.3, 9.1, 1.1, 3.5, 6.7, 5.3, 8.5, 10.9, 2.9]), p[1], p[2], p[3], { sd: 0.9, hl: 0.5 });
    line(g, [10.2, 1.8, 5, 7], p[2], 0.35);
    rod(g, [3.3, 8.7, 1.5, 10.5], p.o, 0.9, ink(p.O));
    rod(g, [2.1, 5.7, 6.3, 9.9], p.g, 0.95, ink(p.G));
    part(g, circ(1.1, 10.9, 0.9), p.g, p.G, p.y, { sd: 0.4, hl: 0.2, lw: 0.45 });
  },
  spear: function (g, p) {
    rod(g, [0.7, 11.3, 8.3, 3.7], p.o, 0.9, ink(p.O));
    part(g, S('M11.5 0.5L10.6 4.9L8.6 3.4L7.1 1.4Z'), p[1], p[2], p[3], { sd: 0.8, hl: 0.4 });
    rod(g, [7.4, 3.7, 8.3, 4.6], p[2], 0.8);
    line(g, [10.9, 1.1, 8.9, 3.1], p[2], 0.3);
  },
  bow: function (g, p) {
    line(g, [8.4, 0.9, 8.4, 11.1], ink(p[2]), 0.75); line(g, [8.4, 0.9, 8.4, 11.1], p.y, 0.3);
    rod(g, [8.4, 0.9, 1.4, 2.6, 1.4, 9.4, 8.4, 11.1], p[1], 1.2, ink(p[2]));
    g.beginPath(); g.moveTo(8, 1.1); g.bezierCurveTo(1.9, 2.8, 1.9, 9.2, 8, 10.9); g.lineWidth = 0.35; g.strokeStyle = p[3]; g.stroke();
    rod(g, [3.1, 4.9, 2.9, 6, 3.1, 7.1], p[2], 1.5, ink(p[2]));
    rod(g, [8.4, 0.9, 8.9, 0.7], p.g, 0.7, ink(p.G)); rod(g, [8.4, 11.1, 8.9, 11.3], p.g, 0.7, ink(p.G));
  },
  mace: function (g, p) {
    rod(g, [1.1, 10.9, 7.3, 4.7], p.o, 0.9, ink(p.O));
    part(g, circ(0.9, 11.1, 0.8), p.g, p.G, p.y, { sd: 0.4, hl: 0.2, lw: 0.45 });
    part(g, star(8.7, 3.3, 3.2, 2.2, 6, 0.26), p.m, p[2], p.w, { sd: 1, hl: 0.4 });
    part(g, circ(8.7, 3.3, 1.5), p.m, p[2], p.w, { sd: 0.6, hl: 0.3, lw: 0.4 });
  },
  staff: function (g, p) {
    rod(g, [0.7, 11.3, 7, 5], p.o, 0.9, ink(p.O));
    rod(g, [5.6, 3.6, 5.2, 6.4, 8.4, 6.8], p.c, 0.8, ink('#3572b8'));
    part(g, circ(8.6, 3.2, 2.3), p[1], p[2], p[3], { sd: 1, hl: 0.45 });
    dot(g, 7.8, 2.4, 0.5, p.w);
  },
  plate: function (g, p) {
    part(g, S(TORSO), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [6, 2.5, 6, 8.2], p[2], 0.4); line(g, [2.5, 5.3, 4.6, 4.6], p[2], 0.4); line(g, [9.5, 5.3, 7.4, 4.6], p[2], 0.4);
    part(g, rr(2.3, 8.4, 7.4, 1.3, 0.2), p[2], mixc(p[2], '#18111c', 0.3), p[1], { sd: 0.4, hl: 0.2, lw: 0.4 });
    dot(g, 4.1, 6.6, 0.5, p.g); dot(g, 7.9, 6.6, 0.5, p.g);
  },
  vest: function (g, p) {
    part(g, S('M3 1.2L4.8 1.2C5.2 2.9 6.8 2.9 7.2 1.2L9 1.2L10.7 3.7L9.4 5.1L9.7 10.9L2.3 10.9L2.6 5.1L1.3 3.7Z'), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [6, 3, 6, 8], p[2], 0.45); line(g, [5.2, 4.2, 6.8, 5], p.o, 0.4); line(g, [6.8, 4.2, 5.2, 5], p.o, 0.4); line(g, [5.2, 6.2, 6.8, 7], p.o, 0.4); line(g, [6.8, 6.2, 5.2, 7], p.o, 0.4);
    part(g, rr(2.3, 8.2, 7.4, 1.2, 0.2), p.h, mixc(p.h, '#18111c', 0.3), p.o, { sd: 0.4, hl: 0.2, lw: 0.4 });
  },
  robe: function (g, p) {
    part(g, S('M4.3 0.9L7.7 0.9L9.1 2.9L11.5 7.7L9.6 8.6L9.2 7L9.9 11.3L2.1 11.3L2.8 7L2.4 8.6L0.5 7.7L2.9 2.9Z'), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [4.6, 1.1, 6, 3.6, 7.4, 1.1], p[3], 0.5); line(g, [6, 3.6, 6, 6], p[2], 0.4);
    part(g, rr(3, 6, 6, 1.1, 0.2), p.g, p.G, p.y, { sd: 0.4, hl: 0.2, lw: 0.4 });
    line(g, [4.2, 8.2, 3.9, 10.8], p[2], 0.4); line(g, [7.8, 8.2, 8.1, 10.8], p[2], 0.4);
  },
  knuckle: function (g, p) {
    part(g, rr(4.3, 8, 5.2, 3.2, 0.6), p[2], mixc(p[2], '#18111c', 0.3), p[1], { sd: 0.6, hl: 0.3 });
    line(g, [4.6, 9.6, 9.2, 9.6], p.g, 0.6);
    part(g, S('M2.2 4.6C2.2 3.4 3 2.8 4.2 2.8L8.6 2.8C10 2.8 10.9 3.8 10.9 5.2L10.9 7C10.9 8 10.2 8.6 9.2 8.6L4.6 8.6C3.2 8.6 2.2 7.6 2.2 6.2Z'), p[1], p[2], p[3], { sd: 1.3 });
    line(g, [4.5, 3.2, 4.5, 5.6], p[2], 0.4); line(g, [6.6, 3.2, 6.6, 5.6], p[2], 0.4); line(g, [8.7, 3.2, 8.7, 5.6], p[2], 0.4);
    [3.4, 5.55, 7.65, 9.7].forEach(function (x) { part(g, circ(x, 2.9, 0.8), p.g, mixc(p.g, '#18111c', 0.4), p.w, { sd: 0.4, hl: 0.2, lw: 0.4 }); });
  },
  gi: function (g, p) {
    part(g, S('M2.8 1.2L5 1.2L6 2.8L7 1.2L9.2 1.2L11.1 4L9.4 5.2L9.5 10.9L2.5 10.9L2.6 5.2L0.9 4Z'), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [5, 1.3, 7.6, 6.6], p[2], 0.5); line(g, [7, 1.3, 4.4, 6.6], p[2], 0.5);
    part(g, rr(5.2, 7.6, 1.4, 2.6, 0.3), p.g, mixc(p.g, '#18111c', 0.35), p.g, { sd: 0.4, hl: 0.1, lw: 0.4 });
    part(g, rr(2.4, 6.5, 7.2, 1.4, 0.3), p.g, mixc(p.g, '#18111c', 0.35), mixc(p.g, '#ffffff', 0.4), { sd: 0.4, hl: 0.2, lw: 0.4 });
  }
};
DS.ICON_VEC = {
  size: N * X, list: Object.keys(V),
  has: function (t) { return !!V[t]; },
  draw: function (t, p) {
    var f = V[t]; if (!f || typeof document === 'undefined') return null;
    var cv = document.createElement('canvas'); cv.width = cv.height = N * X; var g = cv.getContext('2d');
    g.scale(X, X); g.translate(1, 1); f(g, p); cv._vec = 1;      // 표: 벡터로 그린 것 (시험이 본다)
    return cv;
  }
};
})();


var DS = globalThis.DS = globalThis.DS || {};
DS.TUNE = {"1":1,"2":0.88,"3":1.01,"4":1.34,"5":1.34,"6":0.93,"7":1.09,"8":1.09,"9":1.12,"10":1.12,"11":1.06,"12":0.92,"13":0.98,"14":0.85,"15":1.06,"16":0.87,"17":0.96,"18":0.91,"19":1.28,"20":1.03,"21":1.3,"22":1.06,"23":1.3,"24":1.24,"25":1.56,"26":1.41,"27":1.16,"28":1.42,"29":1.16,"30":1.16,"31":1.22,"32":1.58,"101":1.09,"102":1.14,"103":1.15,"104":1,"105":1.01,"106":1.04,"107":0.95,"108":0.87,"109":0.88,"110":0.77};

DS.TUNE_M = {"1":0.76,"2":0.68,"3":0.92,"4":1.25,"5":1.33,"6":1.01,"7":1.14,"8":0.98,"9":0.95};

DS.TUNE_E = {"1":[2,0.5],"2":[2,0.5],"3":[2,0.5],"4":[2,0.55],"5":[2,0.55],"6":[2,0.6],"7":[2,0.65],"8":[2,0.65],"9":[2,0.65],"10":[2,0.65]};      // 1~10: 체력 ×2 · 공격 ×0.65 (덜 아프게, 시간은 그대로) — 2.2.0: 「소수 정예」를 없애며 가문이 적은 1~6 의 공격을 더 낮췄다 (1~3 ×0.5 · 4~5 ×0.55 · 6 ×0.6) — 18~20 은 DS.TUNE ×1.12, 21~30 은 ×1.06 을 위에 구웠다 (봇 10시드 측정, 보고서 r11/core.md)

DS.TUNE_C = { mag: DS.TUNE_M };



DS.HARD = { k: 0.15, a: 6, b: 14, late: -0.1 };
DS.scnHard = function (id) { var H = DS.HARD, x = Math.max(0, Math.min(1, (id - H.a) / Math.max(1, H.b - H.a))), s = x * x * (3 - 2 * x); return 1 + H.k * s + (H.late || 0) * Math.max(0, Math.min(1, (id - 20) / 10)); };








DS.HARD7 = { pts: [[3, 1], [6, 1.03], [10, 1.08], [15, 1.14], [20, 1.2], [27, 1.26], [30, 1.1]], more: 8, last: 29, add: 2, post: 0.5 };
DS.BOSS7 = { from: 6, base: [1.25, 1.12], key: { 10: [1.4, 1.15], 13: [1.4, 1.15], 15: [1.3, 1.1], 20: [1.5, 1.18], 25: [1.5, 1.18], 29: [1.5, 1.18], 30: [1.5, 1.18], 31: [1.5, 1.18], 32: [1.1, 1] } };      // 32번은 다섯 막의 마지막 싸움(final.js DS.FINAL)이 따로 세기를 정한다 — 여기는 조금만
DS.scnHard7 = function (id) {
  var P = DS.HARD7.pts, i; if (id <= P[0][0]) return P[0][1];
  for (i = 1; i < P.length; i++) if (id <= P[i][0]) { var a = P[i - 1], b = P[i]; return a[1] + (b[1] - a[1]) * (id - a[0]) / (b[0] - a[0]); }
  return P[P.length - 1][1];
};
DS.bossK7 = function (id) { var B = DS.BOSS7; return id < B.from ? null : B.key[id] || B.base; };



DS.FIELD_EN = { diff: 0.72, hm: 1.08, am: 1.35, zk: { dawn: 0, windy: 0.5 },
  zx: { beyond: { hm: 5, am: 4.5 }, starfall: { hm: 6, am: 5 } } };      // 지도 밖: 그 위에 한 번 더 곱한다.






DS.OUTER_HUNT = {
  beyond:   { hp: 1.50, exp: 1.19, gold: 1.17, drop: 1.19 },
  starfall: { hp: 1.55, moonHp: 1.40, exp: 1.14, gold: 1.12, drop: 1.14 }
};
DS.outerHunt = function (save, zone) {
  var k = DS.OUTER_HUNT[zone];
  return k && DS.ascSolo(save) ? k : null;
};
DS.fieldSpec = function (type, L, o) {
  var F = DS.FIELD_EN; o = o || {}; var k = F.zk && o.zone in F.zk ? F.zk[o.zone] : 1;
  o.diff = F.diff; o.hm = (o.hm || 1) * (1 + (F.hm - 1) * k); o.am = (o.am || 1) * (1 + (F.am - 1) * k);
  var X = F.zx && F.zx[o.zone]; if (X) { o.hm *= X.hm; o.am *= X.am; }
  var u = DS.enemySpec(type, L, o);

  var hunt = X && o.gi != null && !o.boss && u.elite == null && u.eliteCrew == null && DS.outerHunt(o.save, o.zone);
  if (hunt) {
    u.hp = u.mhp = Math.round(u.hp * (hunt.moonHp && DS.isBlood && DS.isBlood(o.save) ? hunt.moonHp : hunt.hp));
    u.ek = hunt.exp; u.gk = hunt.gold; u.dk = hunt.drop;
  }
  return u;
};

;document.getElementById('firstLight').parts++;
