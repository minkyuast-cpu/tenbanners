// 따끄쎄이버 — 만화책에서 온 서른 명 둘째 묶음 검사 (src/wi_jjk.js · wi_jjk_art.js · wi_jjk_fx.js)
//   서른 명, 병과마다 세 명, 온 명부에서 이름이 겹치지 않는다. 글의 규칙과 해병 말투. 기술의 숫자는 본뜬 틀과 똑같다.
//   그림은 보통과 각성이 다르다. 필살기는 기본과 각성 모두 실제 싸움에서 걸리고 제 연출을 쓴다. 저장은 건드리지 않는다.
'use strict';
// 사람 → 숫자를 그대로 가져온 틀 (같은 병과의 손님 영웅)
var TPL = { ichigo: 'stibu', giyu: 'wolvie', rengoku: 'gandal', zenitsu: 'cassie', yoruichi: 'dpool', denji: 'walker', mikasa: 'joaquin', hitsugaya: 'sera', mustang: 'johnny', alphonse: 'thing', todo: 'hunk', panda: 'ppopa',
  byakuya: 'rokki', edward: 'mbaku', erwin: 'shuri', nobara: 'gonan', aki: 'yelena', inumaki: 'kate', akaza: 'pito', nezuko: 'shangchi', yor: 'beast', unohana: 'sue', anya: 'grut', leorio: 'doraeng',
  megumi: 'toru', jogo: 'magneto', rukia: 'elssa', makima: 'mystique', mahito: 'ghost', hisoka: 'tanosu' };
module.exports = async function (page, shot, L) {
  var A = L.assert, ev = function (f, a) { return page.evaluate(f, a); };
  await page.waitForSelector('#btnNew');
  var before = await ev(function () { return JSON.stringify([DS.G.save, localStorage]); });
  var ids = await ev(function () { return DS.WI_JJK_IDS.slice(); });
  // ① 명부: 서른 명, 병과마다 세 명, 이름과 열쇠가 온 명부에서 하나뿐, 손님 영웅 목록에도 들어 있다
  var c = await ev(function () {
    var ids = DS.WI_JJK_IDS, cls = {}, names = {}, keys = {}, dup = [];
    DS.WI_LIST.forEach(function (w) { if (names[w.n]) dup.push(w.n); names[w.n] = 1; if (keys[w.id]) dup.push(w.id); keys[w.id] = 1; });
    ids.forEach(function (id) { var w = DS.WI[id]; cls[w.cls] = (cls[w.cls] || 0) + 1; if (!/^[a-z]+$/.test(id) || DS.WI_PARODY_IDS.indexOf(id) < 0) dup.push('id:' + id); });
    return { n: ids.length, cls: cls, dup: dup };
  });
  A(c.n === 30 && Object.keys(c.cls).length === 10 && Object.keys(c.cls).every(function (k) { return c.cls[k] === 3; }) && !c.dup.length, 'thirty new heroes, three in every class, no name or id used twice in the whole roster ' + c.dup.join(','));
  // ② 글: 길이, 금지어, 긴 줄표, 해병 말투
  c = await ev(function () {
    var bad = [];
    DS.WI_JJK_IDS.forEach(function (id) {
      var w = DS.WI[id], txt = [w.n, w.t, w.at, w.q, w.lw, w.ep, w.sk.name, w.sk.desc, w.sk.aw.name, w.sk.aw.desc, w.con.d].concat(w.an).join(' ');
      if (/[—–]|위력|대장(?!간|장이)|undefined|NaN/.test(txt)) bad.push(id + ':word');
      if (Array.from(w.n).length > 8 || Array.from(w.q).length > 34 || Array.from(w.lw).length > 24 || Array.from(w.ep).length > 40 || w.an.length !== 3) bad.push(id + ':len');
      if (w.cls === 'mar' && (!/^악!/.test(w.q) || !/것(이다|입니다)[.!]$/.test(w.q) || !/것(이다|입니다)[.!]$/.test(w.lw) || w.sk.fl !== w.q)) bad.push(id + ':marine');
      if (!DS.SKILLS['w_' + id] || !DS.SKILLS['w_' + id + '_x'] || (!(DS.sk2 && DS.sk2.HERO[id]) && (DS.SKILLS['w_' + id].name !== w.sk.name || DS.SKILLS['w_' + id + '_x'].name !== w.sk.aw.name))) bad.push(id + ':ult');      // sk2 로 다시 지은 영웅은 기술 이름이 새것이다
      if (typeof DS.WI_CON[w.con.k] !== 'function' || !/^pJjk[A-Z]/.test(w.con.k)) bad.push(id + ':con');
    });
    return bad;
  });
  A(!c.length, 'text rules hold: names up to 8, quote up to 34, last words up to 24, epitaph up to 40, three anecdotes, no dashes or banned words, marines speak like marines, two ultimates and a weakness rule each ' + c.join(' '));
  // ③ 세기: 기술의 글이 아닌 칸은 본뜬 틀과 글자 하나 다르지 않다 (각성도). 약점은 있던 셈을 그대로 쓴다
  c = await ev(function (TPL) {
    var bad = [], sim = DS.G.sim;
    function bare(sk) { var o = JSON.parse(JSON.stringify(sk)), a = o.aw || {}; ['name', 'desc', 'fl'].forEach(function (k) { delete o[k]; delete a[k]; }); return JSON.stringify(o); }
    Object.keys(TPL).forEach(function (id) {
      var w = DS.WI[id], t = DS.WI[TPL[id]];
      if (!w || !t || w.cls !== t.cls || bare(w.sk) !== bare(t.sk)) bad.push(id + ':numbers');
    });
    return [bad, Object.keys(TPL).length, new Set(Object.keys(TPL).map(function (k) { return TPL[k]; })).size];
  }, TPL);
  A(!c[0].length && c[1] === 30 && c[2] === 30, 'every skill keeps the exact numbers of its template, thirty different templates ' + c[0].join(' '));
  // ④ 그림: 머리, 등, 손, 앞이 걸려 있고 보통과 각성 그림이 비지 않고 서로 다르다
  c = await ev(function (ids) {
    var AR = DS.WI_ART, bad = [], h = '';
    ids.forEach(function (id) { var k = 'par' + id; if (!AR.HAT[k] || !AR.BACK[k] || !AR.PROP[k] || !AR.FRONT[k]) bad.push(id + ':art'); });
    ids.forEach(function (id) { var w = DS.WI[id], nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look.sx === 'f' ? 'f' : 'm' });
      h += '<div data-rf="' + id + '" style="width:60px;text-align:center;background:#5a6050;padding:1px 0;font:8px sans-serif;color:#fff;white-space:nowrap;overflow:hidden">' + DS.ui.sprTag(DS.wiDressAdd(nm, id, 0), '', 2) + DS.ui.sprTag(DS.wiDressAdd(nm, id, 1), '', 2) + '<br>' + DS.ui.esc(w.n) + '</div>'; });
    var e = DS.ui.h('<div id="jjkwall">' + h + '</div>'); e.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#8a8f7a;display:flex;flex-wrap:wrap;gap:3px;align-content:flex-start;padding:3px;overflow:hidden';
    document.body.appendChild(e);
    function inkOf(cv) { var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, n = 0; for (var i = 3; i < d.length; i += 4) if (d[i] > 40) n++; return n; }
    function sig(cv) { var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, s = 0; for (var i = 0; i < d.length; i += 4) s = (s * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3]) >>> 0; return s; }
    var sigs = {};
    e.querySelectorAll('[data-rf]').forEach(function (d) { var cv = d.querySelectorAll('canvas');
      if (cv.length !== 2 || inkOf(cv[0]) < 300 || inkOf(cv[1]) < 300) { bad.push(d.dataset.rf + ':blank'); return; }
      var s = sig(cv[0]); if (sigs[s]) bad.push(d.dataset.rf + ':same as ' + sigs[s]); sigs[s] = d.dataset.rf; if (sig(cv[1]) === s) bad.push(d.dataset.rf + ':awakened looks the same'); });
    return bad;
  }, ids);
  await L.sleep(300); await shot('portraits');
  A(!c.length, 'all thirty have their own head, back, hand and front art; normal and awakened portraits are drawn and differ ' + c.join(' '));
  for (var part = 0; part < 2; part++) {
    await ev(function (part) { var e = document.getElementById('jjkwall'); e.querySelectorAll('[data-rf]').forEach(function (d, i) { d.style.display = Math.floor(i / 15) === part ? '' : 'none'; d.style.width = '120px'; d.style.font = '11px sans-serif'; d.querySelectorAll('canvas').forEach(function (cv) { cv.style.width = '120px'; cv.style.height = '120px'; }); }); }, part);
    await L.sleep(200); await shot('portraits_big' + (part + 1));
  }
  await ev(function () { var e = document.getElementById('jjkwall'); if (e) e.remove(); });
  var pick = (process.env.SHOW ? process.env.SHOW.split(',') : ['ichigo', 'rengoku', 'aki', 'rukia', 'akaza', 'hisoka']);
  await require('./guest-check')(page,shot,L,ids,pick,before,'wi_jjk_');
  console.log('PASS t_jjk');
};
