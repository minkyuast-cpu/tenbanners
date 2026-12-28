





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, $ = U.$, $$ = U.$$;
function A(n) { try { U.A(n); } catch (x) {} }
function quick() { return !!G.quiet || !!(U.calm && U.calm()); }
function sg() { return document.getElementById('s-game'); }
function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }


function heroName() { var s = G.save, h = s && s.chars && s.chars[s.hero]; try { return h ? DS.charName(h, s) : ''; } catch (x) { return ''; } }
function kindOf(l) {
  if (!l || typeof l !== 'object') return 'nar';
  var w = l.w || '';
  if (w === '전장 메모') return 'memo';
  if (l.anc || w === '선대 단톡방' || /^(선대|단톡방 ·) /.test(w)) return 'chat';
  if (w === '{hero}' || (w && (w === heroName() || (G.save && w === G.save.name)))) return 'hero';
  return w || l.c ? 'talk' : 'nar';
}
DS.stageKind = kindOf;


var skyCache = {};
function skyCv(key, W, H, cols) {
  if (skyCache[key]) return skyCache[key];
  var cv = document.createElement('canvas'); cv.width = W; cv.height = H; DS.sceneKit.sky(cv.getContext('2d'), W, 0, H, cols); return (skyCache[key] = cv);
}
function endingArt(cv, ms) {
  var KIT = DS.sceneKit; if (!KIT || !cv.getContext) return { stop: function () {}, p: function () { return 1; } };
  var W = 120, H = 76, HZ = 52, g, t0 = performance.now(), off = false, r = KIT.sr(9), stars = [], i, p = 0, TEN = KIT.TEN;
  cv.width = W * 2; cv.height = H * 2; g = cv.getContext('2d');
  for (i = 0; i < 26; i++) stars.push([Math.floor(r() * W), Math.floor(r() * (HZ - 12)), r() * 6]);
  var night = skyCv('n', W, HZ, ['#0e0c1c', '#131024', '#1a1630', '#221c3a', '#2a2248', '#33285a']);
  var dawn = skyCv('d', W, HZ, ['#241e48', '#3a2c5c', '#6a4068', '#b05a68', '#e88a66', '#ffc880', '#ffe6a8']);
  function mix(a, b, k) { var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), c = function (s) { return Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * k); }; return 'rgb(' + c(16) + ',' + c(8) + ',' + c(0) + ')'; }
  function draw(now) {
    if (off || !cv.isConnected) return;
    p = quick() ? 1 : Math.max(0, Math.min(1, (now - t0) / (ms || 8000)));
    var e = p * p * (3 - 2 * p), t = now / 1000, sy = Math.round(HZ + 8 - e * 24);
    g.imageSmoothingEnabled = false; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H);
    g.drawImage(night, 0, 0); g.globalAlpha = e; g.drawImage(dawn, 0, 0); g.globalAlpha = 1;
    for (i = 0; i < stars.length; i++) { var s = stars[i]; g.globalAlpha = Math.max(0, (0.3 + 0.4 * Math.sin(t * 1.4 + s[2] * 7)) * (1 - e * 1.4)); g.fillStyle = '#ffffff'; g.fillRect(s[0], s[1], 1, 1); }
    if (e > 0.45) { var ra = (e - 0.45) / 0.55; for (i = 0; i < 16; i++) { var an = Math.PI + i / 15 * Math.PI, rl = 20 + (i % 2) * 9 + Math.sin(t * 1.3 + i) * 1.5; g.globalAlpha = 0.2 * ra; g.fillStyle = '#fff3c4'; for (var rr = 12; rr < rl; rr += 2) g.fillRect(60 + Math.round(Math.cos(an) * rr), sy + Math.round(Math.sin(an) * rr * 0.7), 1, 1); } }      // 햇살
    g.globalAlpha = 0.14 + 0.2 * e; KIT.disc(g, 60, sy, 12, '#fff3c4'); g.globalAlpha = 1; KIT.disc(g, 60, sy, 8, '#fff6d8', '#ffe6a0');
    KIT.ridge(g, W, HZ + 2, HZ - 2, 2, 0.11, 0.04, 0.8, mix('#231c38', '#5a3e5e', e));
    g.fillStyle = mix('#1c3024', '#3f6a3a', e); g.fillRect(0, HZ, W, H - HZ); g.fillStyle = mix('#284a32', '#7ab86a', e); g.fillRect(0, HZ, W, 1);
    g.fillStyle = '#ffe6a0'; g.globalAlpha = 0.35 * e; g.fillRect(40, HZ, 40, 1); g.globalAlpha = 1;
    TEN.forEach(function (c, n) { var x = n < 5 ? 5 + n * 8 : 80 + (n - 5) * 8, y = HZ + 5 + (n % 2) * 2; KIT.flagOn(g, x, y, mix('#4a4860', (DS.FLAG && DS.FLAG[c]) || '#f6cf57', Math.max(0, Math.min(1, e * 1.5 - n * 0.04))), false); });      // 다섯씩 해를 비켜 선다 — 빛이 들며 제 빛깔을 찾는다
    KIT.fadeEdges(g, W, H, 8, 10);
    if (p < 1 || !quick()) requestAnimationFrame(draw);
  }
  draw(t0);
  return (cv._art = { stop: function () { off = true; }, p: function () { return p; } });
}
DS.stageArt = { ending: endingArt };


function logOf(o) { var lg = $('.stg-log', o); if (!lg) { lg = el('<div class="stg-log" aria-hidden="true"></div>'); var sh = $('.sheet', o), bx = $('.story-box', o); sh.insertBefore(lg, bx); } return lg; }
function bubble(k, who, text) { return '<div class="sbub k-' + k + '">' + (who ? '<b class="mh">' + esc(who) + '</b>' : '') + '<span class="mt">' + esc(text) + '</span></div>'; }
function chatty(k) { return k === 'chat' || k === 'hero' || k === 'talk'; }
function fillLog(o, lines, i, max) {
  var out = [], j = i - 1; while (j >= 0 && chatty(kindOf(lines[j])) && out.length < (max || 3)) { var rl = DS.storyText(lines[j]); out.unshift(bubble(kindOf(lines[j]), rl ? rl.w : '', rl ? rl.t : '')); j--; }
  logOf(o).innerHTML = chatty(kindOf(lines[i])) ? out.join('') : '';
}



DS.stagePrologue = function (lines, cb, who) {
  var all = [].concat(lines || []), memo = [], rest = [];
  all.forEach(function (l) { if (kindOf(l) === 'memo') memo.push(l); else rest.push(l); });
  var tips = memo.length ? DS.storyResolve(memo).map(function (x) { return x.t; }) : [];
  var after = function () { if (cb) cb(); if (tips.length) proTip(tips.join(' ')); };
  if (!rest.length) { after(); return null; }
  var bg = el('<div class="stg-bg">' + (DS.storyPic('land_home') || DS.daejeonArt('dawn')) + '</div>'), LS = [], picture = '';
  var phone = el('<div class="stg-phone" aria-hidden="true"></div>');
  bg.appendChild(phone);
  var ST = {
    cls: 'stg-pro', bg: bg, kind: kindOf,
    init: function (ls) { LS = ls; },      // story() 가 지금 판에 맞춘 줄 목록
    fade: function (i, l, k) { return k !== 'nar' ? 0 : i ? 700 : 1200; },
    onLine: function (i, l, k, o, re) {
      o.dataset.beat = k === 'nar' ? 'a' : 'c';
      DS.lineFx(bg, l, re || quick());
      if (!re && i === 0 && !quick()) A('airCall');
      var call = l && l.pic && DS.storyPic(l.pic, l.layer) ? 'pic/' + l.pic + JSON.stringify(l.layer || '') : '';
      if (picture !== call) {
        picture = call;
        o.classList.toggle('calling', !!call);
        phone.innerHTML = call ? DS.storyPic(l.pic, l.layer) : '';
        phone.classList.toggle('still', quick() || re);
      }
      fillLog(o, LS, i, call ? 1 : 3);
      if (chatty(k) && !quick()) { var bx = $('.story-box', o); bx.style.animation = 'none'; void bx.offsetWidth; bx.style.animation = ''; A(k === 'hero' ? 'press' : 'ready'); }      // 말풍선이 줄마다 다시 미끄러져 들어온다
    },
    out: function (fin, o) { o.classList.add('out'); setTimeout(fin, 720); }
  };
  return U.story(rest, after, who || '', { stage: ST });
};

function proTip(text, n) {
  n = n || 0; if (G.quiet || !DS.coach || !text) return;
  if (n > 40 || !G.save || G.scn || !G.zone || !G.zone.town) return;
  if (G.hold > 0 || document.querySelector('.coach') || document.querySelector('#app .ov:not(.ghost)') || (n < 7 && DS.Joy && DS.Joy.on && DS.Joy.on() && G.save.seen && !G.save.seen.joy)) { setTimeout(function () { proTip(text, n + 1); }, 700); return; }
  var ex = (G.zone.pois || []).filter(function (p) { return p.t === 'exit' && p.side === 'N'; })[0] || (G.zone.pois || []).filter(function (p) { return p.t === 'exit'; })[0];
  var short = String(text).split(/[.!?]\s/)[0].replace(/[.!?]$/, '');
  G.coachAt = -1e9;      // 조이스틱 코치 바로 뒤라도 글 상자로 물러서지 않게 (도입의 한 묶음이다)
  DS.coach(ex ? { x: ex.x, y: ex.y + (ex.side === 'N' ? 1 : 0) } : null, short, { long: text, ms: 5600 });
}
DS.proTip = proTip;



function keepEl(cls, html) {
  var host = sg(); if (!host) return null;
  var k = document.getElementById('stgkeep'); if (k) k.remove();
  k = el('<div id="stgkeep" class="stgkeep ' + cls + '">' + (html || '') + '</div>'); host.appendChild(k); host.classList.add('hud-off');
  return k;
}
DS.stageClear = function (now) {
  var host = sg(), k = document.getElementById('stgkeep');
  if (host) host.classList.remove('hud-off', 'rite-on');
  if (!k) return;
  if (now || quick()) { k.remove(); return; }
  k.id = ''; k.classList.add('out'); setTimeout(function () { k.remove(); }, 520);      // 새 장면 위에서 스르르 걷힌다
};
DS.stageOn = function () { return !!document.getElementById('stgkeep'); };



function oneOf(l, text) {
  var tag = !!(l && typeof l === 'object' && l.chat); if (!tag && !(/「1」/.test(text) && /」\s*$/.test(text))) return null;
  var m = /^([\s\S]*?)\s*「([^「」]*)」\s*$/.exec(text); if (!m || !m[2] || /^1$/.test(m[2])) return tag ? { nar: '', re: text } : null;
  return { nar: m[1], re: m[2], cut: m[1].length };
}

function backdrop(ls, i) {
  var l = ls[i], j; if (l && l.pic) return l;
  if (i && i === ls.length - 1 && ls[i - 1] && ls[i - 1].pic) return ls[i - 1];
  for (j = i; j >= 0; j--) { if (ls[j] && ls[j].pic) return null; if (ls[j] && ls[j].fx === 'dark') return DS.landPic(33) ? {} : null; }
  return null;
}
DS.stageEnding = function (lines, cb) {
  var ls = [].concat(lines || []), sv = G.save, dead = [];
  try { dead = (DS.storyDead(sv) || []).slice(0, 5).map(function (d) { return d.n; }); } catch (x) { dead = []; }
  var joined = dead.join('. ');
  ls = ls.map(function (l) { return typeof l === 'string' && dead.length && l.indexOf(joined) >= 0 ? { t: l, roll: dead } : l; });      // 먼저 간 이름: 한 사람씩 떠오른다 (story() 의 이름 낭독)
  var keep = keepEl('end', '<canvas class="px stg-cv" width="120" height="76" aria-hidden="true"></canvas>'), art = null, soul = null;
  var go = function () {
    if (keep) { keep.classList.add('lit'); art = endingArt($('.stg-cv', keep), 8000); }
    var n = 0, all = [], ST = {
      cls: 'stg-end',
      init: function (l2) { n = l2.length; all = l2; },
      kind: function (l) { var k = kindOf(l), t = DS.storyText(l); return k === 'nar' && t && oneOf(l, t.t) ? 'one' : k; },
      fade: function (i, l, k) { return k === 'nar' || k === 'one' ? 700 : 450; },
      hold: function (i) { return i === n - 1 ? 2000 : 0; },      // 마지막 줄은 잠깐 머문다
      onLine: function (i, l, k, o, re) {
        var lg = logOf(o), line = $('.line', o), t = DS.storyText(l), one = k === 'one' && t ? oneOf(l, t.t) : null;
        if (!re && !quick()) {
          if (i === 0 || i === n - 1) A('airReply');
        }
        lg.innerHTML = '';
        if (keep) DS.lineFx(keep, l, re || quick());
        if (keep) {      // 첫 승리와 다시 보기가 같은 그림을 쓴다. 그림이 없는 줄에는 엔딩의 풍경(land_last)을, 그것도 없으면 해돋이를 둔다
          if (!soul) { soul = el('<div class="dr-soul"></div>'); keep.appendChild(soul); }
          DS.soulPut(soul, l, re, quick(), true, true);
          var closeup = $('.stg-laces', keep), at = backdrop(all, i), pl = at && at.pic ? at : null, own = pl && DS.storyPic(pl.pic, pl.layer), prop = own ? 'pic/' + pl.pic + JSON.stringify(pl.layer || '') : at ? 'dark' : DS.landPic(33) ? 'land' : '';
          o.classList.toggle('has-supper', !!prop);
          if (prop) {
            if (!closeup) {
              closeup = el('<div class="stg-laces" aria-hidden="true"></div>');
              keep.appendChild(closeup);
            }
            if (closeup.dataset.prop !== prop) {
              closeup.dataset.prop = prop;
              closeup.innerHTML = own || (prop === 'dark' ? '' : DS.landPic(33));
            }
            closeup.classList.toggle('seat-moving', !quick() && !re);
          } else if (closeup) closeup.remove();
        }
        if (one) {      // 단톡방의 「1」이 사라지고 답장이 온다 (훈수 말풍선과 같은 결)
          if (one.cut != null) line.innerHTML = '<span>' + esc(t.t.slice(0, one.cut)) + '</span><span class="re-src">' + esc(t.t.slice(one.cut)) + '</span>';
          lg.innerHTML = '<div class="sbub k-one' + (re || quick() ? ' now' : '') + '"><b class="mh">선대 단톡방</b><span class="mt">읽지 않음 <i class="unread">1</i></span></div>' +
            '<div class="sbub k-re' + (re || quick() ? ' now' : '') + '"><b class="mh">' + esc(mundong()) + '</b><span class="mt">' + esc(one.re) + '</span></div>';
          if (!re && !quick()) { setTimeout(function () { if (lg.isConnected) A('close'); }, 800); setTimeout(function () { if (lg.isConnected) A('ready'); }, 1500); }
        }
      }
    };
    U.story(ls, function () {
      var still = keep && $('.stg-laces', keep);
      if (still) still.remove();
      if (soul) soul.remove();
      if (cb) cb();
    }, '', { stage: ST });
  };
  if (quick() || !keep) { if (keep) keep.classList.add('on'); go(); return; }
  requestAnimationFrame(function () { keep.classList.add('on'); });      // 600ms 에 걸쳐 검게 가라앉는다
  setTimeout(go, 640);
};
function mundong() { var n = '김철수'; try { var l = DS.say('dawn', ''); n = String(l.w || n).replace(/^(옛 맹주|최초의 용사) /, ''); } catch (x) {} return DS.founderText ? DS.founderText(n, G.save) : n; }



DS.riteVeil = function (on, o) {
  if (!on) { DS.stageClear(); return null; }
  var fl = ''; for (var i = 0; i < 9; i++) fl += '<i class="cdl" style="--i:' + i + ';--x:' + [8, 19, 31, 43, 50, 57, 69, 81, 92][i] + '%;--h:' + [18, 30, 14, 26, 36, 22, 16, 32, 20][i] + 'px"><u></u></i>';
  for (i = 0; i < 8; i++) fl += '<i class="emb" style="--i:' + i + ';--x:' + [12, 24, 37, 46, 55, 66, 78, 90][i] + '%"></i>';
  var k = keepEl('rite' + (o && o.solid ? ' solid' : ''), '<div class="rv-fx" aria-hidden="true">' + fl + '</div>' + (o && o.label ? '<p class="rv-at">' + esc(o.label) + '</p>' : ''));
  var host = sg(); if (host) host.classList.add('rite-on');
  if (k) { if (quick()) k.classList.add('on', 'now'); else requestAnimationFrame(function () { k.classList.add('on'); }); }
  return k;
};

DS.stageFade = function (mid, ms) {
  var host = sg(); if (quick() || !host) { mid(); return; }
  var c = el('<div class="stg-cut"></div>'); host.appendChild(c);
  requestAnimationFrame(function () { c.classList.add('on'); });
  setTimeout(function () { try { mid(); } finally { requestAnimationFrame(function () { c.classList.remove('on'); }); setTimeout(function () { c.remove(); }, (ms || 420) + 80); } }, (ms || 420) + 30);
};



DS.poleInfo = function (s) {
  var named = !!(s && (s.crest || (s.cleared && s.cleared[20])));
  return named ? { key: 'pole', name: '맹세의 깃대', sub: '맨 끝 줄은 늘 비어 있다. 다음 사람 자리다', where: '깃대에 새긴 이름' } : { key: 'old', name: '마을 깃대', sub: '함께 싸운 사람의 이름을 새긴다', where: '깃대에 새긴 이름' };
};
function PP(s) { return (s && s.lin && s.lin.P) || {}; }
function pName(s, p) { return p ? p.ttl || (p.gv && DS.snName ? DS.snName(p.sn, p.n) : p.n) || '' : ''; }      // 읽기만 (DS.linName 은 사람 줄을 맞춰 고친다)

DS.poleData = function (s) {
  var P = PP(s), lg = (s && s.lin && s.lin.log) || [], fl = (s && s.fallen) || [], heads = [], seen = {}, gens = [];
  lg.forEach(function (e) { if (e && (e.t === 'heir' || e.t === 'lapse') && e.b && P[e.b] && !seen[e.b]) { seen[e.b] = 1; heads.push({ pid: e.b, tm: (P[e.b].d && P[e.b].d.tm) != null ? P[e.b].d.tm : e.tm || 0 }); } });
  var hc = s && s.chars && s.chars[s.hero];
  if (hc && hc.vac && hc.vac.pid && P[hc.vac.pid] && !seen[hc.vac.pid]) { seen[hc.vac.pid] = 1; heads.push({ pid: hc.vac.pid, tm: (P[hc.vac.pid].d && P[hc.vac.pid].d.tm) || 1e12, wait: 1 }); }      // 방금 떠나 아직 뒤를 정하지 않았다
  heads.forEach(function (h, i) {
    var p = P[h.pid], sn = p.snap || {}, d = p.d || {};
    gens.push({ g: i + 1, head: pName(s, p), names: [], tm: h.tm, hd: { wi: p.wi ? 1 : 0, n: pName(s, p), nk: '맹주', role: '맹주' + (sn.cls && DS.CLASSES[sn.cls] ? ', ' + DS.CLASSES[sn.cls].name : ''), at: d.at || '', why: d.why || '', lw: p.lw || '', L: sn.L || 0, cls: sn.cls || '', pid: p.id, head: 1, gr: 5 } });
  });
  var curName = ''; try { curName = hc && !hc.vac ? DS.charName(hc, s) : ''; } catch (x) { curName = ''; }
  gens.push({ g: gens.length + 1, head: curName, names: [], tm: Infinity, cur: 1 });
  var gi = 0;
  fl.forEach(function (f) {
    if (!f || !f.n) return;
    var p = f.pid && P[f.pid], tm = p && p.d && p.d.tm != null ? p.d.tm : null;
    if (tm != null) { var k = 0; while (k < gens.length - 1 && tm > gens[k].tm) k++; gi = Math.max(gi, k); }
    var ch = f.f && s.chars && s.chars[f.f], cls = ch ? ch.cls : (f.cast && DS.CLASSES[f.cast] ? f.cast : '');
    gens[gi].names.push({ wi: f.wi ? 1 : 0, n: f.n, nk: f.nk || '', role: [ch ? DS.flagName(ch.cls, s) + ' 가주' : '', DS.MERCS[f.type] ? DS.MERCS[f.type].name : ''].filter(Boolean).join(', '), at: f.at || '', why: (p && p.d && p.d.why) || '', lw: f.lw || (p && p.lw) || '', k: f.k || 0, b: f.b || 0, L: f.L || 0, gr: f.g || 1, cls: cls, type: f.type || '', pid: f.pid || 0, mid: f.id || 0, lord: !!ch });
  });

  Object.keys(P).forEach(function (id) {
    var p=P[id];
    if (!p.memorial || p.st !== 'dead' || seen[id]) return;
    var d=p.d || {}, sn=p.snap || {}, name=pName(s,p), k=0;
    if (fl.some(function (f) {
      return f && (f.pid ? +f.pid === +id : (f.n === p.n || f.n === name) && f.at === d.at && (f.tm == null || f.tm === d.tm));
    })) return;
    while (k<gens.length-1 && (d.tm || 0)>gens[k].tm) k++;
    gens[k].names.push({n:name, pid:p.id, wi:p.wi || sn.wi ? 1 : 0, nk:sn.nk || '', role:'추모', at:d.at || '', why:d.why || '',
      lw:p.lw || '', type:sn.type || p.type || '', cls:sn.cls || p.cls || '', L:sn.L || p.L || 0, gr:sn.g || p.g || 1, k:sn.k || 0, b:sn.b || 0});
  });
  gens.forEach(function (g) { if (g.hd) g.names.push(g.hd); });
  return gens.filter(function (g) { return g.names.length || g.cur; });
};
DS.poleCount = function (s) { var n = 0; try { DS.poleData(s).forEach(function (g) { n += g.names.length; }); } catch (x) { n = (s && s.fallen || []).length; } return n; };
function gcol(g) { return (DS.GRADES && DS.GRADES[g] && DS.GRADES[g].col) || '#d9cfb8'; }
function faceOf(e) {
  var spr = ''; try { spr = e.cls && DS.lookName ? DS.lookName(e.cls, Math.max(1, DS.tierOfL(e.L || 1))) : e.type && DS.MERCS[e.type] ? (DS.MERCS[e.type].big ? DS.MERCS[e.type].sprite : e.type + '_' + (e.gr || 1) + '_0') : ''; } catch (x) { spr = ''; }
  return spr ? U.sprTag(spr, '', 3) : '';
}
function heirloomOf(s, e) {      // 그 사람이 남긴 유품 (heirloom.js — 저장은 읽기만)
  if (!s || !s.gh || !DS.hlOf) return null;
  for (var id in s.gh) { var h = DS.hlOf(s, id); if (!h || !(e.pid && h.p === e.pid) && h.n !== e.n) continue; var g = DS.gear(id); if (!g) continue;
    var who = ''; DS.charList(s).forEach(function (c) { if (c.w === id || c.a === id) who = DS.flagName(c.cls, s); });
    return { id: id, name: g.short || g.name, who: who };
  }
  return null;
}
DS.poleOpen = function () {
  var s = G.save; if (!s) return null;
  var I = DS.poleInfo(s), data = DS.poleData(s), total = 0, flat = [];
  data.forEach(function (g) { g.names.forEach(function (e) { e.i = flat.length; e.g = g.g; flat.push(e); total++; }); });
  var html = '<div class="polew k-' + I.key + '"><header class="pl-h"><h2>' + esc(I.name) + '</h2><p class="pl-sub">' + esc(I.sub) + '</p><button class="pl-x" data-close aria-label="닫기">' + (U.svg ? U.svg('close', 20) : '×') + '</button></header>' +
    '<div class="pl-b"><div class="pl-pole" aria-hidden="true"><i class="pl-top"></i><i class="pl-flag"></i><i class="pl-rod"></i></div><div class="pl-list">' +
    (total ? '<p class="pl-cnt">' + esc(I.where) + ' <b class="num">' + total + '</b>명</p>' : '<p class="pl-none">아직 새긴 이름이 없다.<br>한 사람도 잃지 않았다.</p>') +
    data.map(function (g) {
      if (!g.names.length) return '';
      return '<section class="pl-g"><h5><b>' + g.g + '대</b>' + (g.head ? '<span>맹주 ' + esc(g.head) + (g.cur ? '의 때' : '') + '</span>' : '') + '</h5><div class="pl-ns">' +
        g.names.map(function (e) { return '<button class="pl-n' + (e.head ? ' hd' : e.lord ? ' ld' : '') + '" data-pn="' + e.i + '" style="--gc:' + (e.wi && DS.WI_COL ? DS.WI_COL : gcol(e.gr)) + '"><span>' + esc(e.n) + '</span></button>'; }).join('') + '</div></section>';
    }).join('') +
    '<p class="pl-next">' + (I.key === 'pole' ? '맨 끝 줄, 다음 사람 자리' : '맨 아래에는 아직 빈 데가 많다') + '</p></div></div>' +
    '<div class="pl-card" hidden></div></div>';
  var o = U.overlay(html, 'modal poleov'), card = $('.pl-card', o), cur = null, callT = 0;
  function show(e) {
    cur = e; var hl = heirloomOf(s, e), f = faceOf(e); if (f && DS.gfr) f = DS.gfr(e.gr, f, { who: e.mid ? 'm' + e.mid : e.pid ? 'p' + e.pid : '', wi: e.wi || 0, dead: 1, cls: 'l' });      // 등급 테는 떠난 뒤에도 그 색 그대로 (초상만 잿빛)
    card.innerHTML = '<div class="pc-in"><span class="pc-f">' + f + '</span><div class="pc-t"><p class="pc-nk">' + esc([e.nk, e.g + '대'].filter(Boolean).join(' · ')) + '</p><h3 style="color:' + gcol(e.gr) + '">' + esc(e.n) + '</h3>' +
      (e.role ? '<p class="pc-r">' + esc(e.role) + (e.L ? ', ' + esc(DS.lvText ? DS.lvText(e.L) : 'Lv' + e.L) : '') + '</p>' : '') + '</div></div>' +
      '<dl class="pc-d">' + (e.at ? '<dt>쓰러진 곳</dt><dd>' + esc(e.at) + (e.why && e.why !== '전사' ? ', ' + esc(e.why) : '') + '</dd>' : '') +
      (e.lw ? '<dt>마지막 말</dt><dd class="lw">「' + esc(e.lw) + '」</dd>' : '') +
      (DS.funeralPole ? DS.funeralPole(s, e) : '') +      // 2.16.0: 장례에 온 이 (funeral.js)
      (e.head ? '' : '<dt>싸움</dt><dd>전투 <b class="num">' + (e.b || 0) + '</b>, 처치 <b class="num">' + (e.k || 0) + '</b></dd>') +
      (hl ? '<dt>유품</dt><dd>' + esc(hl.name) + '<small>' + esc(hl.who ? hl.who + '이 들고 있다' : '가방에 있다') + '</small></dd>' : '') + '</dl>' +
      '<p class="pc-say" aria-live="polite"></p><div class="pc-b"><button class="btn gold" data-pcall="1">추모한다</button><button class="btn" data-pback="1">돌아간다</button></div>';
    U.hydrate(card); card.hidden = false; o.classList.add('carded');
    $$('.pl-n', o).forEach(function (b) { b.classList.toggle('sel', +b.dataset.pn === e.i); });
  }
  o.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pn]'); if (b) { A('tap'); show(flat[+b.dataset.pn]); return; }
    if (ev.target.closest('[data-pback]')) { A('close'); card.hidden = true; o.classList.remove('carded'); $$('.pl-n.sel', o).forEach(function (x) { x.classList.remove('sel'); }); return; }
    if (ev.target.closest('[data-pcall]') && cur) {      // 추모 — 함께 지낸 시간을 떠올린다.
      var nb = $('.pl-n[data-pn="' + cur.i + '"]', o), say = $('.pc-say', o);
      A('holy'); clearTimeout(callT);
      [nb, $('.pc-in h3', o)].forEach(function (x) { if (x) { x.classList.remove('call'); void x.offsetWidth; x.classList.add('call'); } });
      if (say) { say.textContent = cur.head ? '그날 함께 든 깃발을 기억합니다.' : cur.b ? '함께 싸운 ' + cur.b + '번의 전투를 기억합니다.' : '함께한 날들을 기억합니다.'; say.classList.remove('on'); void say.offsetWidth; say.classList.add('on'); }
      callT = setTimeout(function () { [nb, $('.pc-in h3', o)].forEach(function (x) { if (x) x.classList.remove('call'); }); }, 2200);
    }
  });
  return o;
};

var V = DS.View && DS.View.prototype;

var RIB = ['#efe6d0', '#d8ab58', '#b9c8e6', '#e08f92'];
function pole3d(g, s, old, cx, by, t, n, calm) {
  if (!DS.w3Sprite) return false;
  var col = old ? null : (DS.FLAG && s && s.chars[s.hero] && DS.FLAG[s.chars[s.hero].cls]) || '#c9a96a', mast = DS.w3Sprite(old ? 'poleold' : 'pole'), cl = mast && DS.w3Cloth(old ? 'polerag' : 'polecloth', col, false, 0.52, 0.87, 0.012, 12);
  if (!cl) return false;
  var W = 51, x = cx - W / 2, y = by - W * 0.9, sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = true;
  g.drawImage(mast, x, y, W, W); g.drawImage(cl[calm ? 0 : Math.floor(t * 9) % 12], x, y, W, W); g.imageSmoothingEnabled = sm;
  g.lineCap = 'round'; g.lineWidth = 1.1;
  for (var i = 0; i < n; i++) {
    var ry = by - 20 + i * 1.25, sd = i % 2 ? -1 : 1, wv = calm ? 0 : Math.sin(t * 3 + i * 1.7) * 0.8;
    g.beginPath(); g.moveTo(cx, ry); g.quadraticCurveTo(cx + sd * 2.4, ry - 0.4 + wv * 0.5, cx + sd * (4 + wv * 0.4), ry + 2 + wv); g.strokeStyle = RIB[i % RIB.length]; g.stroke();
  }
  return true;
}
if (V) V.drawPole = function (g, d) {
  var s = G.save, I = DS.poleInfo(s), old = I.key === 'old', x = d.x * 16, y = d.y * 16, t = this.time || 0, n = 0, i;
  if (this._plS !== s || (this._plT || 0) < t - 3 || this._plT > t) { this._plS = s; this._plT = t; try { this._plN = DS.poleCount(s); } catch (e) { this._plN = 0; } }
  n = Math.min(12, this._plN || 0);
  if (pole3d(g, s, old, x + 8, y + 12.5, t, n, this.calmN)) return;
  g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + 4, y + 13, 9, 2); g.fillRect(x + 5, y + 15, 7, 0.5);
  g.fillStyle = '#3b3340'; g.fillRect(x + 5, y + 11, 6, 3); g.fillStyle = '#6a6272'; g.fillRect(x + 5, y + 11, 6, 1);      // 돌 받침
  g.fillStyle = '#1b1626'; g.fillRect(x + 7, y - 20, 2, 32); g.fillStyle = old ? '#6f5a40' : '#a8875a'; g.fillRect(x + 7.5, y - 19.5, 1, 31);
  g.fillStyle = old ? '#9a8a5a' : '#f6cf57'; g.fillRect(x + 6.5, y - 21.5, 3, 2);
  var wv = Math.sin(t * 2.4) > 0 ? 1 : 0, col = old ? '#7a6a58' : ((DS.FLAG && s && s.chars[s.hero] && DS.FLAG[s.chars[s.hero].cls]) || '#c9a96a');
  g.fillStyle = '#1b1626'; g.fillRect(x + 9, y - 19.5, 10 + wv, 8);
  g.fillStyle = col; g.fillRect(x + 9, y - 18.5, 9 + wv, 6); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + 9, y - 13.5, 9 + wv, 1);
  if (old) { g.fillStyle = '#1b1626'; g.fillRect(x + 15, y - 15.5, 2, 2); g.fillRect(x + 12, y - 18.5, 1, 2); }      // 해진 자리
  else { g.fillStyle = '#fff3c4'; g.fillRect(x + 11, y - 16.5, 4, 1); g.fillRect(x + 12.5, y - 17.5, 1, 3); }
  var RC = ['#e8e0cc', '#c9a96a', '#b9c4d8', '#d98a8a'];
  for (i = 0; i < n; i++) {      // 리본: 이름 하나에 하나, 바람에 한 칸씩 나부낀다
    var ry = y - 9 + i * 1.5, sd = i % 2 ? -1 : 1, fw = Math.sin(t * 3 + i * 1.7) > 0.2 ? 1 : 0;
    g.fillStyle = RC[i % RC.length]; g.fillRect(sd > 0 ? x + 9 : x + 4 - fw, ry, 3 + fw, 1); g.fillRect(sd > 0 ? x + 11 + fw : x + 4 - fw, ry + 1, 1, 1);
  }
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined') return;
var U=DS.ui, G=DS.G;
DS.watchControls = function (o, on) {
  var button=U.h('<button type="button" class="dr-read"></button>');
  o.querySelector('.sheet').appendChild(button);
  function paint(value) {
    button.setAttribute('aria-pressed',String(value));
    button.textContent=value ? 'Ⅱ 멈춤' : '▷ 자동 읽기';
  }
  paint(on);
  return paint;
};

DS.runDrama = function (s,book) {
  var chain={auto:true}, queue=[{id:0,lines:DS.LORE.prologue.filter(function(l){return l.w!=='전장 메모';})}];
  DS.SCENARIOS.forEach(function(sc){
    if(!s.cleared[sc.id]) return;
    var pick=DS.chPick(s,sc.id);
    queue.push({id:sc.id,lines:sc.intro},{id:sc.id,after:true,lines:sc.outro.concat(pick?DS.CHOICE_TXT[sc.id][pick].after:[])});
  });
  if(s.cleared[32]) queue.push({id:33,lines:DS.LORE.ending});
  function next() {
    if(chain.stopped || !book.isConnected || G.save!==s || !queue.length) return;
    var shot=queue.shift(), sc=shot.id>0 && shot.id<=32 && DS.scn(shot.id);
    shot.more=queue.length>0;
    U.story(shot.lines,next,sc?sc.name:'전민동 회관',{chain:chain,shot:shot});
  }
  next();
};

var colors=[
  ['#080c20','#344465','#f19862','#372c47','#191e39','#0a0e21','#ffdf9b'],
  ['#271337','#a34153','#ffac58','#833741','#481f37','#170f26','#ffedaf'],
  ['#220e1d','#9c2933','#ff9141','#722131','#42172a','#150c1b','#fff3b4'],
  ['#041322','#144658','#63d7c0','#17505c','#103345','#051825','#c3ffdf'],
  ['#14213e','#486795','#e3cdd4','#516b89','#293d60','#0e1930','#ffdfb8'],
  ['#433156','#ed8260','#ffe5a2','#a65e58','#653643','#28192a','#fffad9']
];
var hues=[5,5,0,2,0,3,1,0,3,4,4,1,3,5,3,0,1,0,4,3,0,4,2,5,1,3,1,2,4,5,3,0,0,5];
var shots='roofs mill wolf fire bridge snow gate bell boat boat moon fire gate arch roofs sky birds bridge gate clock clock snow mill roofs bridge birds bones fire snow fire sluice belfry sky roofs'.split(' ');      // 화마다의 바탕 (0 여는 장면 · 33 엔딩). 땅 그림(land_…)이 있으면 그것이 먼저
function repeat(n,f){var x='';for(var i=0;i<n;i++) x+=f(i);return x;}
function path(d,c,a){return '<path d="'+d+'" fill="'+c+'" '+(a||'')+'/>';}
function circle(x,y,r,c,a){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+(a||'')+'/>';}
function group(t,x,a){return '<g transform="'+t+'" '+(a||'')+'>'+x+'</g>';}
function stroke(d,c,w){return path(d,'none','stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"');}
function rect(x,y,w,h,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';}


var morningSerial=0;
DS.PIC=DS.PIC||{};
DS.PIC.morning=function(L){
  var id='wake'+(++morningSerial), n=L.n, step=L.step, end=step===2, k=L.k, ink='#13172f', gold='#ffd287';
  var lit=Math.min(n+2,10), order=[4,5,3,6,2,7,1,8,0,9];
  var url=function(key){return 'url(#'+id+key+')';};
  function wash(key,cols){return '<linearGradient id="'+id+key+'" x2="0" y2="1">'+cols.map(function(c,i){return '<stop offset="'+i/(cols.length-1)+'" stop-color="'+c+'"/>';}).join('')+'</linearGradient>';}
  function shine(x,y,r){return circle(x,y,r,url('glow'));}
  function beam(x,y,s){return group('translate('+x+' '+y+') scale('+s+')',shine(0,0,29)+path('M0 -14L2 -2L10 0L2 2L0 14L-2 2L-10 0L-2 -2Z','#fff8d4')+circle(0,0,3,'white'));}
  var sky=end?['#121939','#444575','#c4757d','#ffbf77','#ffe1a4']:['#080f29','#1b2855','#454577','#a96077','#ffb675'];
  var a='<svg class="eg-morning' + (step?' eg-next':'') + (L.r?' eg-reverse':'') + '" viewBox="0 0 360 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>'+
    wash('sky',sky)+wash('water',[sky[3],'#42416b','#131936'])+wash('glass',['#fff2b5','#f7a668','#bb5f52'])+
    '<radialGradient id="'+id+'glow"><stop stop-color="#fff2ac"/><stop offset=".35" stop-color="#ffb859" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a56" stop-opacity="0"/></radialGradient></defs>';
  a+=rect(0,0,360,700,'#0e1020')+rect(0,0,360,335,url('sky'));
  a+=repeat(83,function(i){return circle((i*233)%360,(17*i*i+31*i)%239,i%7?.6:1.1,'#fff3ec','opacity=".55"');});
  a+=path('M0 259L83 253L114 256L48 257L84 260ZM198 227L351 216L360 223L284 225L300 228Z','#ffcbb438');
  for(var i=0;i<10;i++){
    var x=63+i*26, y=151+Math.round((i-4.5)*(i-4.5)*2.6);
    a+=order.indexOf(i)<lit?'<g class="eg-lit">'+beam(x,y,n<9&&i===order[lit-1]?1.28:.78)+'</g>':circle(x,y,3.8,'none','stroke="#c9c9ef" opacity=".52"');
  }
  a+=shine(229,301,97)+circle(229,312-step*6,29,'#ffecb2')+
    path('M0 274L25 270L45 279L77 273L122 289L163 292L203 302L248 291L265 293L323 261L360 273V330H0Z','#685074')+
    path('M0 286L25 294L48 284L77 295L110 289L212 314L259 306L317 278L360 292V330H0Z','#39345a');
  a+=repeat(27,function(i){
    var x=i*14, y=309-(i*31%24);
    return rect(x,y,13,331-y,'#242441')+rect(x+2,y-3,7,4,'#242441')+repeat(6,function(j){
      return rect(x+3+j%2*5,y+3+Math.floor(j/2)*5,2.5,2,(i*17+j*3)%7<step+1?'#ffdb8b':'#565278');
    });
  });
  a+=rect(0,326,360,143,url('water'))+repeat(59,function(i){
    return rect((53*i)%344,331+(i*17)%76,7+i%22,1,i%4?'#ffddb362':'#44345780');
  });
  a+=path('M112 316L124 257H132L145 316H137L128 278L120 316ZM121 249L128 213L135 249Z',ink)+
    rect(127,202,1.7,22,gold)+path('M104 253Q128 239 152 253L143 263H113Z',ink)+
    rect(108,253,40,3,gold)+rect(115,260,26,2,'#b96e53')+beam(128,202,.64);
  for(i=0;i<2;i++){
    var c=i?'#56b4db':'#ed7560';
    a+=group('translate('+(i*23)+' 0)',stroke('M24 334Q154 235 279 334',c,3.6)+repeat(19,function(j){
      var f=(j+1)/20,x=24+255*f;return rect(x,332-196*f*(1-f),1,196*f*(1-f),c+'99');
    }));
  }
  a+=rect(0,330,360,6,ink)+rect(0,329,360,2,'#ffe1a7')+repeat(6,function(j){return rect(j*66,335,7,15,ink);});

  a+=path('M0 416L360 403V700H0Z',ink)+stroke('M0 416L360 403','#e8a064',3);
  function lamp(x,y){
    return group('translate('+x+' '+y+')',rect(-2,0,4,100,ink)+rect(-10,-17,20,23,'#ec984b')+rect(-7,-15,14,18,'#fff5ad')+path('M-16-17L0-26L16-17ZM-11 4H11V8H-11Z',ink)+shine(0,-6,43));
  }
  if(n===1){
    var car=rect(-160,343,680,87,'#343756')+rect(-160,349,680,64,'#e0b882')+rect(-160,395,680,8,'#b0423e');
    car+=repeat(8,function(j){var x=-156+j*87;return rect(x,353,80,40,ink)+rect(x+3,356,74,33,url('glass'))+
      circle(x+16,380,6,ink)+path('M'+(x+5)+' 389q10-16 22 0Z',ink)+rect(x+65,355,2,36,ink);});
    car+=circle(148,373,11,'none','stroke="#fff4ca" stroke-width="2.4"');
    if(!k&&end)car+=stroke('M141 364q-5-19 5-3M151 362q9-15 4 3','#fff4ca',2);
    a+=group('translate('+(L.r?-1:1)*step*12+' 0)',car,'class="eg-train"')+rect(0,429,360,5,'#986051')+lamp(65,342);
    if(k==='a')a+=shine(66+step*25,365,65);
    if(k==='b')a+=stroke('M218 460l-23-118M263 460l16-118M197 362h78M201 388h70M207 417h58','#6e3c2b',8)+
      (end?stroke('M230 405q8-18 16 0',ink,3)+rect(223,403,30,28,'#ffcd47')+rect(226,417,24,11,'#ed9135')+rect(235,413,5,6,ink):'');
  }else if(n===2||n===5){
    a+=lamp(68,337)+rect(88,387,185,9,'#693f3c')+rect(88,399,185,8,'#b36b4e')+rect(79,415,201,9,'#e1955d')+rect(98,423,6,30,'#523548')+rect(256,423,6,30,'#523548');
    if(n===2)a+=repeat(6,function(i){return stroke('M'+(94+i*33)+' 435q-19-19 0-32t0-29','#ffedcb65',4);});
    else a+=repeat(26,function(i){return circle(54+(i*43)%266,281+(i*7)%59,1+i%3,i%2?gold:'#cf6954');});
    if(k==='a')a+=stroke('M195 415l57-59',gold,5)+circle(193,412,11,'#e1ac72');
    if(k==='b')a+=path('M109 394L165 386L179 417H114Z','#f3c597')+stroke('M115 413L173 407','#dc6a52',3);
  }else if(n===3||n===6){
    a+=rect(0,354,360,67,'#31233c')+repeat(9,function(i){return rect(i*44+5,373,35,44,url('glass'))+rect(i*44+21,373,3,44,ink);})+
      repeat(18,function(i){var c=i%2?'#ffe0a3':'#bd4345';return rect(i*20,350,20,19,c)+circle(i*20+10,368,10,c);})+rect(66,404,228,45,'#7e453b')+rect(62,402,236,6,gold);
    if(n===3)a+=path('M154 383H206L201 422H159Z','#87aca7')+repeat(end?7:3,function(i){return circle(180+10*Math.cos(i*.9),403+10*Math.sin(i*.9),5,'#fff0bd');});
    else a+=repeat(end?2:1,function(i){return circle(168+i*26,394,14,'#cd6538')+circle(166+i*26,391,11,'#ffbe5b');});
  }else if(n===4){
    a+=repeat(6,function(i){return path('M'+(i*64-25)+' 395l8-12h39l8 12Z',ink);});
    a+=path('M162 364H182V376H195V385H162Z','#ff5742');
    a+=repeat(!k?1:end?6:2,function(i){return circle(96+i*28,405-i,6,gold)+circle(102+i*28,400-i,4,'#ffebae');});
  }else if(n===7){
    a+=lamp(61,331)+group('translate('+step*14+' 0)',circle(120,400,24,'none','stroke="#f7d090" stroke-width="4"')+
      circle(198,400,24,'none','stroke="#f7d090" stroke-width="4"')+stroke('M120 400L144 371H186L159 400H120M159 400L134 359H122M198 400L180 354H195','#e65744',5));
  }else{
    a+=lamp(76,330)+lamp(284,330)+repeat(10,function(i){
      var x=90+i*20,y=411-28*Math.sin(i*.35);
      return circle(x,y,7,ink)+rect(x-6,y+5,12,22,ink)+stroke('M'+(x-11)+' '+(y+9)+'h22',ink,4)+beam(x,y+10,.42);
    });
  }
  return a+'</svg>';
};
function hand(x,y,z,c){

  var body=path('M-11-55Q-14-67-7-73Q4-81 12-69L15-57L10-58L6-48L7-44Q15-43 17-32L24-14L17-8L15-12Q14 5 31 23L14 20L11 38L17 42L5 42L0 18L-7 40L-20 40L-13 33L-13 20L-35 24Q-18 4-16-20L-25-12L-40-29L-42-36L-38-33L-37-36L-34-27L-26-22L-16-40L-8-45L-8-49L-16-46L-13-53L-18-51L-13-64Z',c);
  return group('translate('+x+' '+y+') scale('+z+')',body);
}
function station(kind,p,id,part) {
  var ink=p[5],warm=p[6],dark=p[4],edge=p[3],out='',light=part?warm:p[2];
  var spokes=repeat(8,function(i){return group('rotate('+(i*45)+')',rect(-4,-100,8,100,ink)+rect(-13,-104,26,30,ink));});
  if(kind==='sluice'){

    var h=part?73:282;
    out+=rect(0,548,900,114,dark)+rect(0,549,900,6,p[2]);
    out+=group('',repeat(45,function(i){
      return rect((i*181)%870,558+(i*i*13)%98,12+i%47,2,i%7?p[2]:warm);
    }),'opacity=".68"');
    out+=rect(210,283,480,h,ink)+repeat(7,function(i){return rect(232+68*i,291,25,h-16,dark);});
    out+=rect(209,277+h,482,11,light);
    out+=repeat(2,function(i){
      var x=137+533*i;
      return rect(x,261,94,369,ink)+rect(x+9,291,48,307,dark)+rect(x-14,588,122,42,ink)+
        rect(x+19,172,56,89,ink)+path('M'+(x+7)+' 172l40-29 40 29Z',dark)+rect(x+31,189,31,18,warm);
    });
    out+=rect(0,255,900,40,ink)+rect(0,256,900,4,warm)+rect(0,223,900,6,ink)+
      repeat(21,function(i){return rect(12+44*i,228,5,28,ink);});
  } else if(kind==='belfry'){

    out+=path('M-30 89Q450 271 930 89V0H-30Z',ink)+rect(0,558,900,44,ink);
    out+=repeat(10,function(i){
      var x=54+i*88, y=222+Math.round(79*Math.sin(Math.PI*i/9));
      return rect(x-3,90,6,y-90,ink)+circle(x,y,32,ink)+circle(x,y,24,part?warm:p[3])+circle(x,y,18,dark);
    });
    out+=stroke('M105 119V558M795 119V558M0 475H900M0 485H900',ink,8);
    out+=stroke('M450 130V231',ink,17)+circle(450,501,32,ink)+path('M315 487Q363 471 362 331Q362 236 450 236Q538 236 538 331Q537 471 585 487V502H315Z',ink)+stroke('M345 475H555M390 347H510',light,6);
  } else if(kind==='clock'){
    out+=path('M90 850L90 628L177 595H723L810 628V850Z',ink)+
      group('translate(450 461)',circle(0,0,193,ink)+circle(0,0,181,light)+circle(0,0,177,dark)+circle(0,0,161,ink)+
        repeat(60,function(i){return group('rotate('+i*6+')',rect(-2,-152,i%5?2:6,i%5?8:20,warm));})+
        stroke('M-9 -104L0 0L-26 -140',warm,9)+circle(0,0,12,light))+rect(318,609,264,56,ink)+rect(340,619,220,10,warm);
  } else if(kind==='gate'||kind==='arch'){
    out+=path('M0 499L246 354V700H0ZM900 499L654 354V700H900Z',dark);
    out+=path('M206 677L244 264H656L694 677H547V452A98 98 0 0 0 353 452V677Z',ink);
    out+=path('M138 228Q253 277 393 178L437 162L450 130L463 162L507 178Q647 277 762 228L696 293H204Z',ink);
    out+=stroke('M173 253Q281 275 450 195Q619 275 727 253 M238 315H662',edge,8);
    out+=rect(337,641,226,16,edge)+rect(276,664,350,14,edge);
    [295,605].forEach(function(x){out+=stroke('M'+x+' 297v93',warm,2)+rect(x-14,388,28,49,warm)+circle(x,410,87,'url(#dr-glow)');});
    if(id===32&&!part)out+=stroke('M224 333L450 544L676 333 M243 559L450 544L650 558',ink,9);
  } else if(kind==='boat'){
    out+=path('M121 566Q376 625 761 535L673 620L242 641Z',ink);
    out+=stroke('M411 599V155M281 290L597 199',ink,11)+path('M408 181Q235 334 202 515L404 449Z',dark)+path('M421 213L598 458L421 505Z',ink);
    out+=stroke('M133 574Q470 610 752 545',warm,3);
  } else if(kind==='bridge'){
    out+=path('M0 436Q450 543 900 436V684H620Q450 399 280 684H0Z',ink);
    out+=stroke('M0 400Q450 495 900 400',ink,6)+repeat(19,function(i){return rect(i*50,401+46*Math.sin(i*Math.PI/18),7,78,ink);});
  } else if(kind==='bell'){
    out+=path('M190 700L240 200H660L710 700H645L609 258H291L255 700Z',ink);
    out+=rect(174,198,552,40,ink)+stroke('M450 228V334',ink,15);
    out+=group('translate(450 255)',path('M-143 249Q-84 232-90 113Q-80 45 0 52Q80 45 90 113Q84 232 143 249Z',ink)+stroke('M-121 237H121 M-87 177H87',edge,10)+circle(0,247,22,ink),'class="dr-swing"');
  } else if(kind==='mill'||kind==='tower'||kind==='horn'){
    out+=path('M267 634L289 421L392 355L561 415L605 628L704 673H216Z',ink)+path('M224 437L329 306L469 320L610 444L472 422L329 342Z',ink);
    out+=rect(316,446,35,56,warm)+rect(330,444,5,60,ink)+rect(482,487,56,116,edge);
    out+=stroke('M427 376L460 119L497 387 M459 146V66 M436 219H483L439 275L489 331H427L483 221',ink,9);
    out+=circle(460,73,8,warm)+circle(460,73,49,'url(#dr-glow)');
    if(kind==='mill')out+=group('translate(279 553)',circle(0,0,95,'none','stroke="'+ink+'" stroke-width="12"')+group('',spokes,'class="dr-spin"'));
    out+=stroke('M0 123Q230 339 457 162Q674 322 900 121M0 182Q176 372 440 211',ink,4);
    out+=group('translate(461 153) rotate(-18)',path('M-35-20L27-20L124-72V72L27 20H-35Z',ink)+rect(109,-65,7,130,edge));
  } else if(kind==='wolf'){
    out+=path('M105 670L219 595L265 473L329 448L392 368L473 306L495 226L520 281L577 232L623 208L603 259L548 297L596 318L556 323L511 350L530 422L514 475L549 606L584 627L486 622L437 507L397 609L425 636L329 638L341 567L300 615L221 660Z',ink);
    out+=path('M529 286L544 279L535 292Z',warm)+circle(575,255,75,'url(#dr-glow)');
    out+=path('M0 681L384 604L635 627L900 581V790H0Z',dark);
  } else if(kind==='birds'||kind==='sky'){
    out+=repeat(15,function(i){var x=160+(i*113)%560,y=227+(i*i*33)%260;return group('translate('+x+' '+y+') scale('+(i%4+1)*.34+')',path('M-30-15Q-7-13 0-1Q7-17 29-19Q8-9 0 7Z',ink));});
  } else {
    out+=path('M0 442L116 380L194 468L338 307L430 407L519 335L765 535L900 420V729H0Z',dark);
    if(kind==='fire'||kind==='bones') out+=stroke('M338 312L370 380L309 437L371 492L287 621 M519 346L551 417L493 520',light,7);
    else out+=circle(428,421,132,'none','stroke="'+light+'" stroke-opacity=".4" stroke-width="4"');
  }
  return out;
}
function picture(kind, hue, id, part, land) {
  if(land==null)land=DS.landPic(id);
  if(land)return land;
  var city=DS.cityCut(id,kind,part);
  if(city)return DS.daejeonArt(city);
  var p=colors[hue],warm=p[6],ink=p[5],x=part?312:583,y=part?284:245;
  var art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 800" preserveAspectRatio="xMidYMid slice">'+
    '<defs><linearGradient id="dr-air" x2="0" y2="1"><stop stop-color="'+p[0]+'"/><stop offset=".52" stop-color="'+p[1]+'"/><stop offset=".83" stop-color="'+p[2]+'"/><stop offset="1" stop-color="'+ink+'"/></linearGradient>'+
    '<radialGradient id="dr-glow"><stop stop-color="'+warm+'" stop-opacity=".78"/><stop offset="1" stop-color="'+warm+'" stop-opacity="0"/></radialGradient></defs>'+
    rect(0,0,900,800,'url(#dr-air)')+circle(x,y,236,'url(#dr-glow)')+circle(x,y,hue===5?98:68,warm);
  if(hue!==5) art+=group('',repeat(63,function(i){return circle(i*277%900,i*i*37%400,i%8===1?2.3:1,warm);}), 'opacity=".62"');
  art+=group('',path('M-130 279Q86 246 233 264L383 285H-130ZM361 334Q527 306 630 316L1000 338ZM220 186L382 173Q425 163 591 185Z',warm),'opacity=".18" class="dr-mist"');
  art+=path('M0 325L132 432L206 385L337 534L422 436L526 502L606 414L673 440L863 302L900 280V710H0Z',p[3]);
  art+=path('M0 412L62 446L222 515L338 593L444 542L526 596L706 450L747 464L900 397V740H0Z',p[4]);
  art+=repeat(25,function(i){
    var h=612-(i*37%75),w=18+i%13;
    return group('translate('+i*37+' '+h+')',rect(-w,0,2*w,120,p[4])+path('M-34 4L0-23L34 4Z',p[4])+
      (i%3?rect(-9,9,4,9,warm)+rect(-2,9,6,9,warm):''));
  });
  art+=rect(0,635,900,165,p[3])+path('M0 643H900V665L260 686L842 701L900 784V800H0Z',p[4]);
  art+=station(kind,p,id,part);
  if(kind==='roofs'||kind==='snow'||kind==='moon'||kind==='fire'){
    art+=repeat(12,function(i){
      var z=39+i*i*19%119;
      return group('translate('+(i*81)+' '+(661-z)+')',rect(-37,0,74,z,ink)+path('M-47 4L-20-29L19-37L49 4Z',ink)+rect(12,-51,11,36,ink)+rect(-13,9,9,18,warm)+rect(-2,9,11,18,warm));
    });
  }
  art+=group('',repeat(42,function(i){return rect(i*181%900,659+(i*41)%122,10+i*7%56,i%3+1,i%3?p[2]:warm);}), 'class="dr-river" opacity=".55"');
  if(kind!=='clock') {
    art+=path('M0 749L263 720L341 731L542 712L580 723L716 705L900 733V800H0Z',ink);
    var rim=circle(367,646,116,'url(#dr-glow)');
    art+=rim+group('',hand(368,682,1.24,ink)+path('M381 622Q347 607 315 627Q267 646 231 624Q252 649 299 648L262 663Q313 662 347 636L380 636Z',p[2]),'stroke="'+p[2]+'" stroke-width=".9"');
    if(part) art+=hand(458,677,id===32&&hue!==5?.73:1.09,ink);
    if(kind==='sky'&&id===32) art+=hand(555,677,1.2,ink)+stroke('M384 659L411 671L435 651M467 655L480 671L512 655',ink,8);
  }
  art+=group('',repeat(29,function(i){
    var a=163*i%899,b=i*i*197%825;
    return hue===3?stroke('M'+a+' '+b+'l-8 29',p[2],2):circle(a,b,(i%4+1)*.91,hue===4?'white':warm);
  }),'class="dr-dust" opacity=".76"');
  return art+'</svg>';
}

function cuts(lines,id,after){
  return lines.map(function(ln,i){
    var t=DS.storyText(ln).t, effect=i===0?(id===33?'airReply':after?'':'airCall'):'';
    if(/똑똑|톡톡|두드렸|(^|[^가-힣])똑\./.test(t))effect='airTap';
    if(/쿵덕/.test(t))effect='quakeHit';
    if(/짤랑/.test(t))effect='airLamp';
    return {kind:shots[id],hue:id===32&&after&&i>lines.length*.8?5:hues[id],part:i<lines.length*.39?0:1,
      fx:ln && ln.fx==='hush' ? '' : ln && (ln.snd || DS.PIC_SND[ln.fx]) || effect};
  });
}


var ROLE = {
  hero:[[0,'지붕을 뚫고 온 사람'],[1,'오늘의 맹주'],[29,'저쪽 전민동에서 온 맹주']],
  '선대 킹기태':[[0,'한 팔의 방패']], '선대 썽기원':[[0,'말에서 내린 기병']], '선대 김썬규':[[0,'날개 꺾인 비병']], '선대 쥬신형':[[0,'외다리 해병']], '선대 앗민':[[0,'늘 늦는 창']],
  '선대 이앙기':[[0,'한쪽 눈의 활']], '선대 황대웅':[[0,'손을 덴 의원']], '선대 짱규창':[[0,'귀 먹은 신관']], '선대 이밍규':[[0,'뭐든 적는 사람']], '선대 킹태곤':[[0,'뒤에서 나타나는 이']],
  '윤슬':[[0,'전민동 마을 방송']], '회관 할머니':[[0,'전민동 회관']], '의자의 할아버지':[[0,'꺼진 별에서 온 이웃']],
  '보리':[[1,'성심기사단 막내'],[12.5,'금실의 딸'],[24,'돌아온 막내 기사']],
  '꿈돌이':[[4,'먼 별에서 온 별지기'],[28.5,'다 보고 있던 별지기'],[31,'눈을 감아 본 별지기']],
  '꿈순이':[[4,'규칙을 외우는 별지기']], '꿈빛이':[[4,'꿈돌이의 동생']], '꿈결이':[[4,'꿈돌이의 동생']],
  '금실':[[12,'성심당 주인'],[12.5,'보리의 어머니']], '밀알':[[15,'보리 아빠와 똑같은 저쪽 사람']],
  '어제 머리':[[7,'지난 일만 보는 머리']], '내일 머리':[[7,'올 일만 보는 머리']],
  '화분 아저씨':[[9,'가래울 섬 사람']], '섬 아이':[[9,'가래울 섬 사람']], '섬 할머니':[[9,'가래울 섬 사람']],
  '억쇠 어머니':[[23,'거인 시장의 어머니']], '막내':[[24,'열두 형제의 막내']], '만석의 아내':[[1,'방앗간 집']], '까치네 식구':[[6,'까치의 식구']], '공원 아이':[[4,'엑스포공원에서 놀던 아이']], '매점 아저씨':[[3,'엑스포공원 매점']], '하얀 말기사':[[19,'성심기사단']],
  grok:[[1,'방앗간 집 남편'],[18,'거꾸로 대전의 방아꾼']], bargan:[[3,'산을 진 거인'],[4,'거인의 대전에서 온 이웃']],
  heron:[[4,'하늘길의 배달부']], tormak:[[5,'산을 붙든 이웃']], pippin:[[6,'문 만 개의 산비탈']], twinsnake:[[7,'계족산 사당']],
  volko:[[8,'물길이면 어디든 가는 배']], warden:[[9,'섬을 받치는 맏이']], nuri:[[10,'달 위의 사람'],[10.5,'다른 세계의 윤슬']],
  shara:[[11,'사람을 업어 나르는 이']], tombbeast:[[12,'둑을 지키는 사자']], king:[[13,'오래 못 잔 임금'],[29,'푹 자고 온 임금']],
  mire:[[14,'자리를 맡은 이']], orbel:[[15,'문 앞을 막은 별지기']], hagen:[[16,'다리를 지킨 사냥꾼'],[32,'저쪽 전민동에서 온 이']],
  gatekeeper:[[18,'뒷문을 지키는 씨름꾼']], basil:[[19,'막차 역무원']], belmar:[[20,'어스름이 앉은 종지기']],
  ilva:[[21,'천 명의 꿈을 꾸는 이']], kardan:[[22,'기관차를 만든 이']], roen:[[24,'열두 형제의 맏이']], morga:[[25,'소리를 담은 의원']],
  bonewyrm:[[26,'도시를 품은 용']], apostle:[[27,'잿불을 든 기사'],[27.5,'금실의 아들']], glacia:[[28,'바다를 얼린 용']], ignar:[[29,'해를 삼킨 용']],
  sluice:[[30,'강을 막은 문지기']], chime:[[31,'탑 꼭대기의 종']],
  '김철수':[[7,'한빛탑 안에 선 사람'],[32.5,'최초의 용사']], duskking:[[20,'이천 년 전 문에서 나온 왕'],[24,'저쪽 탑의 김철수']]
};
function role(w,id,after) {
  var key=ROLE[w] ? w : null, out='';
  if(!key)Object.keys(ROLE).some(function(k){return DS.say(k,'').w===w && k!==w && (key=k);});
  (ROLE[key] || []).forEach(function(r){if(id+(after?.5:0)>=r[0])out=r[1];});
  return out;
}


var souls={};
DS.soulArt=function(cls,whole,warm){
  var key=cls+(whole?'+':'')+(warm?'w':''),c=souls[key]; if(c)return c;
  var n=!whole&&DS.prologueWoundName&&DS.prologueWoundName(cls)||DS.lookName(cls,10),s=DS.spriteCanvas(n,null,{hd:1}),g;
  if(!s||!s.width)return null;
  c=document.createElement('canvas');c.width=s.width;c.height=s.height;g=c.getContext('2d');g.drawImage(s,0,0);
  if(warm)return souls[key]=c;
  g.globalAlpha=.72;g.globalCompositeOperation='color';g.fillStyle='#4fb4ff';g.fillRect(0,0,c.width,c.height);
  g.globalAlpha=.6;g.globalCompositeOperation='screen';g.fillStyle='#1c4f86';g.fillRect(0,0,c.width,c.height);
  g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(s,0,0);
  return souls[key]=c;
};
function soulsOf(l){
  if(!l||typeof l!=='object')return [];
  if(l.souls)return l.souls.filter(function(k){return DS.CAST_NAME[k];});
  return l.anc&&DS.CAST_NAME[l.c]?[l.c]:[];
}


var clearEye=0, helmet=0;
function figure(n,c){      // 큰 몸은 온몸을, 한 칸은 싸움터의 그림을 세운다
  var B=DS.BOSSES[c], M=DS.mon6, old, a;
  var big=/_free$/.test(n)?c+'_free':c;
  if(!B||!B.sz||!M||!M.BIG6||!M.BIG6[big])return DS.spriteCanvas(n,null,{hd:1});
  old=M.kingOpen;if(c==='duskking')M.kingOpen=!!helmet;
  try{a=DS.bigPortrait(big,B.sz[0],B.sz[1],3);}catch(x){}
  M.kingOpen=old;return a||DS.spriteCanvas(n,null,{hd:1});
}
function castOf(l,after,id){
  if(!l||typeof l!=='object'||l.pic||!DS.SPR)return '';
  var k=l.c||'', ep=DS.bossEp(k), free=id===undefined||!ep||id>ep||id===ep&&after,      // 이긴 화의 맺음부터는 늘 걷힌 모습
    list=/^kkum/.test(k)?[k+(clearEye?'_clear':''),k]:l.c==='orbel'?[after?'kkumdori':'kkumdori_rage']:
    l.c==='duskking'?[helmet?'duskking_open':DS.SPR.duskking_open?'b_dusk':'']:l.c==='dawn'||/^elder_/.test(l.c||'')?[DS.lordSpr()]:DS.BOSSES[k]?[free?'b6_'+k+'_free':'','b6_'+k]:[];
  return list.filter(function(n){return n&&(DS.SPR[n]||n==='b_dusk');})[0]||'';
}

DS.soulPut=function(el,l,back,still,after,warm,id){
  if(id===undefined)clearEye=!!warm;      // 엔딩의 무대
  var ks=soulsOf(l), who=!ks.length&&castOf(l,after,id), sk=who||ks.join()+(l&&l.whole?'+':'')+(warm?'w':'');
  if(who)ks=[who];
  if(ks.length&&sk!==el.dataset.who){
    el.innerHTML='';el.dataset.who=sk;el.classList.toggle('cast',!!who);el.classList.toggle('warm',!!warm&&!who);
    ks.forEach(function(k,j){var a=who?figure(k,l.c):DS.soulArt(k,l.whole,warm),c;if(!a||!a.width)return;c=document.createElement('canvas');c.width=a.width;c.height=a.height;c.getContext('2d').drawImage(a,0,0);c.dataset.soul=k;c.style.animationDelay=(j*70)+'ms';el.appendChild(c);});
    if(!back&&!still&&!who)U.A(ks.length>3?'airChorus':'airLamp');
  }
  el.classList.toggle('many',ks.length>3);el.classList.toggle('on',!!ks.length);
};
DS.dramaStage = function(lines,who,opt) {
  var shot=opt&&opt.shot, original=!(shot && shot.gen);
  if(!shot&&lines.some(function(l){return l && l.night && l.night.n===29;}))shot={id:29};
  if(!shot&&who==='엔딩')shot={id:33};
  if(!shot&&who){
    var sc=DS.SCENARIOS.find(function(s){return s.name===who;});
    if(sc&&sc.intro&&sc.outro){
      var start=DS.storyResolve(sc.intro)[0];
      shot={id:sc.id,after:!start||DS.storyText(lines[0]).t!==start.t};


      if(shot.after) {
        var end=DS.storyResolve(sc.outro)[0];
        original=end && lines.some(function(line){return DS.storyText(line).t===end.t;});
      }
    }
  }
  if(!shot) return null;
  var id=shot.id, plan=cuts(lines,id,shot.after), last='', name=id===0?'늦었다!':id===33?'안 늦었네요':DS.DRAMA_TITLES[id-1];
  var thread=original && id>0 && id<=32 && !(opt && opt.night) && DS.storyTrail(G.save,id);
  var sub=!id?'전민동 회관':id===33?'후일담':('0'+id).slice(-2)+'화　'+(shot.after?'전투 후':'전투 전');
  if(shot.gen) {

    sub=shot.gen+'대째　·　'+(shot.dawn?'한빛탑':'전투 전');
    name=who;
  }
  var bg=U.h('<div class="dr-frame" aria-hidden="true"><div class="dr-view"></div><div class="dr-soul"></div><div class="dr-edge"></div>'+
    '<div class="dr-caption"><small><i></i>'+sub+'</small><strong>'+U.esc(name)+'</strong>'+
    (thread && thread.ask ? '<div class="trail-ask">'+U.esc(thread.ask)+'</div>' : '')+'</div><div class="dr-meter"><b></b></div></div>');
  var view=bg.querySelector('.dr-view'), soul=bg.querySelector('.dr-soul'), bar=bg.querySelector('.dr-meter b');
  return {cls:'drama',bg:bg,kind:DS.stageKind,

    hold:function(i){return shot.after && original && !(opt && opt.chain) && !(opt && opt.night) && id>0 && id<=32 && i===plan.length-1 && !G.quiet && !U.calm() ? 900 : 0;},
    onLine:function(i,l,k,o,back){
      var cut=plan[i], key=[cut.kind,cut.hue,cut.part].join('/'), still=G.quiet||U.calm();
      if(opt && opt.chain) {
        var stop=o.querySelector('.skip');
        if(stop) stop.textContent='그만 보기';
        if(i===plan.length-1 && shot.more) o.querySelector('.next').textContent=(i+1)+' / '+plan.length+'  ▼ 다음 장면';
      }
      o.classList.toggle('dr-still',!!still || !!(shot.dawn && back));
      var shotArt=l && l.pic && DS.storyPic(l.pic,l.layer);
      var land=shotArt ? '' : DS.landPic(id,shot.after,lines.slice(0,i+1));      // 이야기를 따라 바탕이 바뀐다 (불이 꺼지고, 해가 뜨고)
      if(land)key+=land;
      if(shotArt)key='pic/'+l.pic+JSON.stringify(l.layer||'');
      var night=l && l.night || opt && opt.night;
      var question=bg.querySelector('.trail-ask');
      if(question)question.hidden=!!night;

      var speaker=o.querySelector('.who'), said=k==='hero' ? '{hero}' : l && typeof l==='object' && l.w ? DS.storyText(l).w0 : speaker.textContent;
      var bio=original && !night && (k==='talk' || k==='hero' || k==='chat') && role(said,id,shot.after);
      if(bio)speaker.dataset.role=DS.founderText ? DS.founderText(bio,G.save) : bio;else delete speaker.dataset.role;
      if(night) key='desk/'+night.n+'/'+night.pick+'/'+(night.step || 0);
      o.classList.toggle('dr-wide',!!shotArt && !night);      // 그림을 넣기 전에 자리부터 넓힌다 (scene6 은 그 자리의 크기로 그린다)
      if(last!==key){
        var morning=shot.dawn && l && l.pic==='morning';
        if(shot.dawn) {
          var dawn=shot.dawn, at=morning?dawn.count:l && l.layer && l.layer.up || dawn.prev;
          bg.querySelector('.dr-caption small').textContent=dawn.g+'대째 · 저쪽 별 '+at+' / 10';
        }
        bg.querySelector('.dr-caption strong').textContent=morning ? dawn.title : night ? night.title : name;
        view.innerHTML=night ? DS.nightArt(night.n,night.pick,night.step) : shotArt || picture(cut.kind,cut.hue,id,cut.part,land);
        view.dataset.cut=key; last=key;
        view.classList.toggle('same',!!shotArt && view.dataset.pic===l.pic);view.dataset.pic=shotArt ? l.pic : '';      // 같은 그림에서 층만 바뀌면 다시 들어오지 않는다 (별 하나만 꺼진다)
      }
      bar.style.width=(100*(i+1)/plan.length)+'%';

      DS.lineFx(bg,l,back||still,1);
      var card=bg.querySelector('.dr-name');
      if(card)card.remove();
      if(l && l.card){card=U.h('<div class="dr-name"><b></b><small></small></div>');[card.firstChild,card.lastChild].forEach(function(e,j){e.textContent=DS.storyText({t:l.card[j]||''}).t;});bg.appendChild(card);}
      var upto=lines.slice(0,i+1), shown=function(k,y){return upto.some(function(x){return x&&x.pic===k&&x.layer&&x.layer[y];});};
      clearEye=id>31||id===31&&(shot.after||shown('redEyes','clear'));      // 꿈돌이가 눈을 감았다 뜬 뒤
      helmet=id===32&&!!shot.after||id===20&&shown('helmetOpen','open');      // 왕의 투구는 20화에 처음 열리고, 32화 싸움 끝에 깨진다
      DS.soulPut(soul,night?null:l,back,still,shot.after,id===33||id===32&&!!shot.after&&upto.some(function(x){return x&&x.souls&&x.souls.length===10;}),id);      // 열 사람이 김철수 앞에 선 줄에서 핏기가 돌아온다
      if(!back&&!still){
        var fx=night ? (night.step===2?'airTap':!i?'airLamp':'') : cut.fx;
        if(fx) U.A(fx);
      }
    }};
};
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.BLADES = {
  price: 10000,                                   // 한 자루 값 (골드)
  many: 10,                                       // 「열 자루 뽑기」 수 (값은 그대로 열 배 · 덜어 주지 않는다)
  rate: { plain: 41, uq: 30, leg: 25, prot: 4 },  // 나올 몫 (%)
  pity: 10,                                       // 전설이 이만큼째에는 반드시 (아홉 번 없으면 열 번째)
  uq: [[2, 50], [3, 35], [4, 15]],                // 유니크의 굴림: 옵션 하나 · 옵션 둘 · 높은 굴림 (DS.rollGear 의 grade)
  protN: 2,                                       // 부적이 나오면 몇 장
  protRefund: 3000,      // 바닥값 — 실제로는 지금 대장간 값(DS.protPrice)과 견줘 큰 쪽 (2.7.2)                               // 부적이 가득 차 못 든 한 장마다 돌려주는 골드
  at: '근린공원'                                    // 장비 내력에 남는 얻은 곳
};
function refundOf(save) { return Math.max(T().protRefund, DS.protPrice ? DS.protPrice(save) : 0); }      // 2.7.2: 늦게 가면 대장간 값이 더 비싸다

var KINDS = ['plain', 'uq', 'leg', 'prot'];
DS.BLADES_NAME = { plain: '일반 장비', uq: '유니크', leg: '전설', prot: '강화 보호 부적' };
DS.BLADES_UQ = { 2: '옵션 하나', 3: '옵션 둘', 4: '높은 굴림' };
function T() { return DS.BLADES; }
function rec(save) { var b = save.blades; if (!b || typeof b !== 'object' || Array.isArray(b)) b = save.blades = { n: 0, p: 0 }; b.n = Math.max(0, Math.round(+b.n || 0)); b.p = Math.max(0, Math.min(T().pity - 1, Math.round(+b.p || 0))); return b; }

DS.bladesLeft = function (save) { var b = save && save.blades, p = b && b.p > 0 ? Math.min(T().pity - 1, b.p | 0) : 0; return Math.max(1, T().pity - p); };

DS.bladesKind = function (rnd, p) {
  if (p >= T().pity - 1) return 'leg';
  var R = T().rate, tot = 0, i, r;
  for (i = 0; i < KINDS.length; i++) tot += Math.max(0, +R[KINDS[i]] || 0);
  r = rnd() * tot;
  for (i = 0; i < KINDS.length; i++) { r -= Math.max(0, +R[KINDS[i]] || 0); if (r < 0) return KINDS[i]; }
  return KINDS[KINDS.length - 1];
};
function pickW(rnd, list) { var t = 0, i, r; for (i = 0; i < list.length; i++) t += list[i][1]; r = rnd() * t; for (i = 0; i < list.length; i++) { r -= list[i][1]; if (r < 0) return list[i][0]; } return list[list.length - 1][0]; }
function rosterCats(save) { if (DS.rosterCats) return DS.rosterCats(save); var o = []; DS.charList(save).forEach(function (c) { var G = DS.CLS_GEAR[c.cls]; if (G) G.w.concat(G.a).forEach(function (k) { if (o.indexOf(k) < 0) o.push(k); }); }); return o; }

DS.bladesLegPool = function (save) {
  var dex = DS.legDex ? DS.legDex(save).filter(function (x) { return x.kind === 'zone'; }) : [], free = dex.filter(function (x) { return x.found !== 2; });
  return (free.length ? free : dex).map(function (x) { return x.id; });
};


DS.bladesRoll = function (save, rnd, o) {
  rnd = rnd || Math.random; o = o || {};
  var b = rec(save), k = DS.bladesKind(rnd, o.flat ? 0 : b.p), r = { k: k }, id = null, L = DS.partyL ? DS.partyL(save) : 1;
  if (k === 'leg') {
    var pool = DS.bladesLegPool(save);
    id = pool.length ? pool[Math.floor(rnd() * pool.length)] : null;
    if (id) r.fresh = !(DS.legFound && DS.legFound(save, id) === 2);
    else { k = r.k = 'uq'; r.gr = 4; }      // 전설이 하나도 없는 판(그럴 일은 없다) — 높은 굴림 유니크로
  }
  if (k === 'plain') id = DS.rollPlain({ L: L, save: save, need: true, boss: true }, rnd);
  else if (k === 'uq') { r.gr = r.gr || pickW(rnd, T().uq); id = DS.rollGear({ L: L, cats: rosterCats(save), grade: r.gr, boss: true, save: save }, rnd); }
  if (k === 'prot') {
    var n = DS.giveItem(save, 'prot', T().protN);
    r.n = n; r.miss = T().protN - n; r.refund = r.miss * refundOf(save); if (r.refund) save.gold += r.refund;
  } else {
    var d = DS.lootPut(save, id, { at: T().at });
    r.id = id; r.d = d; r.g = DS.gear(id); r.sold = d && d.sold ? d.sold : 0;
  }
  b.n++; b.p = r.k === 'leg' ? 0 : Math.min(T().pity - 1, b.p + 1);
  return r;
};

DS.bladesWhy = function (save, count) {
  if (DS.townBusy && DS.townBusy()) return DS.townWorkWhy ? DS.townWorkWhy() : '지금은 뽑을 수 없다';
  if (!save || !(save.gold >= T().price * (count || 1))) return '골드가 모자라다';
  return '';
};

DS.bladesPull = function (save, count, rnd) {
  count = count === T().many ? T().many : 1;
  var cost = T().price * count, list = [], i;
  if (!save || !(save.gold >= cost)) return null;
  save.gold -= cost;
  for (i = 0; i < count; i++) list.push(DS.bladesRoll(save, rnd));
  return { cost: cost, list: list };
};

DS.bladesBoard = function () {
  var R = T().rate, P = T().pity;
  return '일반 장비 ' + R.plain + '%, 유니크 ' + R.uq + '%, 전설 ' + R.leg + '%, 강화 보호 부적 ' + R.prot + '%. ' +
    '전설이 ' + (P === 10 ? '아홉 번' : (P - 1) + '번') + ' 나오지 않으면 ' + (P === 10 ? '열 번째는' : P + '번째는') + ' 전설.';
};


var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, A = U.A, toast = U.toast;
function fmtN(n) { return U.fmtN ? U.fmtN(n) : String(n); }
function calm() { return !!(U.calm && U.calm()); }
function coin(n) { return '<span class="cur">' + (U.svg ? U.svg('coin', 16, 'coin') : '') + '<b class="num">' + fmtN(n) + '</b></span>'; }
function snd(n) { try { A(n); } catch (x) {} }
function duck(a, ms) { try { if (DS.Audio && DS.Audio.duck) DS.Audio.duck(a, ms); } catch (x) {} }
var LIT = { w: '#f1ecdf', v: '#9d86ff', g: '#ffc94a' };      // 새는 빛: 흰빛(일반) · 푸른 보랏빛(유니크) · 금빛(전설)
function litOf(k) { return k === 'leg' ? 'g' : k === 'uq' ? 'v' : 'w'; }

var imgC = {}, smC = {};
function moundSrc(sil) {
  var z = G.zone && G.zone.town ? G.zone : null, th = (z && (z.def || DS.ZONES[z.id] || {}).theme) || ((DS.ZONES[(G.save && G.save.town) || 'haemil'] || {}).theme) || 'grass', se = DS.seasonNow ? DS.seasonNow() : 0;
  var key = th + ':' + se + ':' + (sil ? 1 : 0) + (fine() && DS.w3Sprite('shop-parkx', DS.w3Leaf(se)) && DS.w3Sprite('shop-park', DS.w3Leaf(se)) ? ':3' : '');
  if (!imgC[key] && DS.bladeMoundCanvas) { try { imgC[key] = DS.bladeMoundCanvas(th, se || 0, 1, { sil: sil }).toDataURL(); } catch (x) { imgC[key] = ''; } }
  return imgC[key] || '';
}
var KC = '#1b1626';

function fine() { return !!(DS.blOn && DS.blOn() && DS.w3Sprite); }
function smooth(w, h, draw) {
  var cv = document.createElement('canvas'); cv.width = w * 8; cv.height = h * 8; var g = cv.getContext('2d'); g.scale(8, 8); g.lineJoin = g.lineCap = 'round';
  function ramp(x0, x1, cols) { var a = g.createLinearGradient(x0, 0, x1, 0); cols.forEach(function (c, i) { a.addColorStop(i / (cols.length - 1), c); }); return a; }
  function poly(p, fill, line) { g.beginPath(); p.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = fill; g.fill(); if (line) { g.lineWidth = line; g.strokeStyle = KC; g.stroke(); } }
  function pill(x, y, ww, hh, r, fill, line) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, ww, hh, r); else g.rect(x, y, ww, hh); g.fillStyle = fill; g.fill(); if (line) { g.lineWidth = line; g.strokeStyle = KC; g.stroke(); } }
  draw(g, ramp, poly, pill); return cv.toDataURL();
}
var BPAL = { plain: ['#c9cdd8', '#6f7486', '#5a5466', '#8a6a3a'], uq: ['#ddd4fa', '#7a64c0', '#7a5ac8', '#b181e6'], leg: ['#fff4d0', '#e0b85a', '#f6cf57', '#ffe27a'], prot: ['#c9cdd8', '#6f7486', '#5a5466', '#8a6a3a'] };
function sprite(w, h, draw) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var g = cv.getContext('2d'); draw(function (x, y, ww, hh, c) { g.fillStyle = c; g.fillRect(x, y, ww, hh); }); return cv.toDataURL(); }
function bladeSrc(k) {      // 12 × 42: 0 둘레 · 1 머리 · 2~5 자루 · 6 코 · 7~39 날 · 40 끝
  var key = 'b:' + k; if (imgC[key]) return imgC[key];
  var P = BPAL[k] || BPAL.plain;
  if (fine()) return smC[key] || (smC[key] = smooth(12, 42, function (g, ramp, poly, pill) {
    poly([[3.6, 8], [8.4, 8], [8.2, 38.4], [6, 41.6], [3.8, 38.4]], ramp(3.6, 8.4, [P[0], '#ffffff', P[0], P[1], P[1]]), 0.45);
    poly([[5.7, 8], [6.3, 8], [6.2, 36], [5.8, 36]], 'rgba(40,34,60,.28)');
    pill(4.6, 1.8, 2.8, 5, 0.8, ramp(4.6, 7.4, ['#5a3626', '#a06a44', '#7a4a30', '#3a2018']), 0.4);
    g.strokeStyle = 'rgba(30,16,14,.5)'; g.lineWidth = 0.35; [3, 4, 5].forEach(function (y) { g.beginPath(); g.moveTo(4.7, y + 0.3); g.lineTo(7.3, y - 0.3); g.stroke(); });
    pill(0.5, 6, 11, 2, 0.9, ramp(0.5, 11.5, [P[2], P[3], '#fffbe8', P[3], P[2]]), 0.4); pill(5, 5.9, 2, 2.2, 1, '#2fd0b0', 0.35);
    pill(4.2, 0.3, 3.6, 2.3, 1.1, ramp(4.2, 7.8, [P[2], '#fffbe8', P[3], P[2]]), 0.4);
  }));
  return (imgC[key] = sprite(12, 42, function (R) {
    R(4, 0, 4, 1, KC); R(3, 1, 6, 5, KC); R(0, 5, 12, 3, KC); R(3, 8, 6, 32, KC); R(4, 40, 4, 1, KC); R(5, 41, 2, 1, KC);
    R(4, 1, 4, 1, P[3]); R(5, 1, 1, 1, '#ffffff');
    for (var y = 2; y <= 5; y++) { R(4, y, 2, 1, y % 2 ? '#8a5a36' : '#6f4a2c'); R(6, y, 2, 1, y % 2 ? '#6f4a2c' : '#4a301c'); }
    R(1, 6, 10, 1, P[2]); R(1, 6, 4, 1, P[3]);
    R(4, 7, 2, 33, P[0]); R(6, 7, 2, 33, P[1]); R(5, 8, 1, 30, '#ffffff'); R(5, 40, 2, 1, P[0]);
  }));
}
function handSrc() {      // 16 × 22: 주먹(위) · 손목 · 소매가 오른쪽 아래로
  if (fine()) return smC.hand || (smC.hand = smooth(16, 22, function (g, ramp, poly, pill) {
    poly([[3.4, 6.4], [9.6, 6.4], [15.4, 22], [8.4, 22]], ramp(4, 15, ['#6a58a0', '#54448a', '#33284f']), 0.6);
    poly([[3, 5.8], [10, 5.8], [10.8, 8.8], [4, 9.2]], ramp(3, 11, ['#ffe3a0', '#dfae58', '#8f6426']), 0.5);
    pill(0.8, 0.8, 10, 6, 2.2, ramp(1, 11, ['#ffdcba', '#f0be96', '#c98d66']), 0.6);
    g.strokeStyle = 'rgba(120,66,44,.7)'; g.lineWidth = 0.4; [3.4, 5.8, 8.2].forEach(function (x) { g.beginPath(); g.moveTo(x, 1.6); g.quadraticCurveTo(x + 0.4, 3.6, x, 5.6); g.stroke(); });
    pill(0.5, 3.4, 6.2, 2.1, 1, ramp(0.5, 6.7, ['#ffe2c4', '#eab68e']), 0.4);
  }));
  if (imgC.hand) return imgC.hand;
  return (imgC.hand = sprite(16, 22, function (R) {
    var y, x0;
    for (y = 6; y < 22; y++) { x0 = 4 + Math.round((y - 6) * 0.55); R(x0 - 1, y, 8, 1, KC); R(x0, y, 6, 1, y < 9 ? '#c9a56a' : '#4a3a6a'); R(x0 + 4, y, 2, 1, y < 9 ? '#a8843a' : '#352a50'); }
    R(1, 0, 10, 7, KC); R(2, 1, 8, 5, '#e8b890'); R(2, 1, 8, 1, '#f4cca8'); R(4, 2, 1, 3, '#c08a64'); R(6, 2, 1, 3, '#c08a64'); R(8, 2, 1, 3, '#c08a64'); R(2, 5, 8, 1, '#c08a64'); R(1, 3, 2, 3, '#e8b890'); R(0, 3, 1, 3, KC);
  }));
}
function charmSrc() {      // 10 × 16: 누런 종이에 붉은 글씨
  if (fine()) return smC.charm || (smC.charm = smooth(10, 16, function (g, ramp, poly, pill) {
    pill(0.5, 0.5, 9, 15, 0.7, ramp(0.5, 9.5, ['#fff3c4', '#f6dd8c', '#d9ba62']), 0.5);
    g.strokeStyle = '#c0303a'; g.lineWidth = 0.75;
    [[[5, 1.8], [5, 7.6]], [[3, 3], [7, 3]], [[2.8, 5.2], [7.2, 5.2]], [[2.4, 9.2], [7.6, 9.2], [7, 13.6]], [[3.4, 9.4], [3, 13.6]], [[4.4, 12], [5.8, 12]]].forEach(function (p) { g.beginPath(); p.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke(); });
  }));
  if (imgC.charm) return imgC.charm;
  return (imgC.charm = sprite(10, 16, function (R) {
    R(0, 0, 10, 16, KC); R(1, 1, 8, 14, '#f3dc8a'); R(1, 1, 8, 1, '#fff1c0'); R(8, 2, 1, 13, '#d8bc68');
    R(4, 2, 2, 1, '#c0303a'); R(3, 4, 4, 1, '#c0303a'); R(4, 5, 2, 3, '#c0303a'); R(2, 9, 6, 1, '#c0303a'); R(3, 11, 1, 3, '#c0303a'); R(6, 11, 1, 3, '#c0303a'); R(4, 12, 2, 1, '#c0303a');
  }));
}

function poolInfo(s) { var dex = DS.legDex ? DS.legDex(s) : [], zn = dex.filter(function (x) { return x.kind === 'zone'; }); return { have: zn.filter(function (x) { return x.found === 2; }).length, all: zn.length, found: dex.filter(function (x) { return x.found; }).length, dex: dex.length }; }
function pullBtn(s, n) {
  var cost = T().price * n, poor = s.gold < cost, busy = DS.townBusy && DS.townBusy();
  return '<button class="btn bldgo' + (poor || busy ? ' poor' : ' gold') + '" data-bpull="' + n + '"' + (poor || busy ? ' disabled aria-disabled="true"' : '') + '><b>' + (n === 1 ? '한 자루 뽑기' : '열 자루 뽑기') + '</b><small>' + fmtN(cost) + '골드</small>' +
    (poor ? '<i class="bldwhy">골드가 모자라다. ' + fmtN(s.gold) + ' / ' + fmtN(cost) + '</i>' : busy ? '<i class="bldwhy">' + esc(DS.townWorkWhy ? DS.townWorkWhy() : '') + '</i>' : '') + '</button>';
}
function render() {
  var s = G.save, R = T().rate, left = DS.bladesLeft(s), b = s.blades || { n: 0, p: 0 }, pi = poolInfo(s), p = Math.min(T().pity - 1, b.p | 0), pips = '', i;
  for (i = 0; i < T().pity; i++) pips += '<i class="' + (i < p ? 'on' : i === T().pity - 1 ? 'end' : '') + '"></i>';
  var h = '<div class="bldhead"><img class="bldimg" alt="" aria-hidden="true" src="' + moundSrc(false) + '"><p class="bldfl">하늘로 솟던 갑천이 떨어뜨린 칼을 동네 사람들이 이 나무 밑에 모아 뒀다.</p></div>';

  var F = (U.FOLD || {}), on = !!F.bldodds;
  h += '<div class="bldpity"><p><b>전설까지 ' + left + '번</b>' + (left === 1 ? '<small>다음 한 자루는 반드시 전설</small>' : '<small>지금까지 ' + fmtN(b.n || 0) + '자루</small>') + '</p><span class="bldpips" aria-hidden="true">' + pips + '</span></div>';
  h += '<div class="bldbtns">' + pullBtn(s, 1) + pullBtn(s, T().many) + '</div>';
  h += '<button class="bldodds' + (on ? ' on' : '') + '" data-pfold="bldodds" aria-expanded="' + on + '"><span><i>일반</i><b class="num">' + R.plain + '%</b></span><span class="k-uq"><i>유니크</i><b class="num">' + R.uq + '%</b></span><span class="k-leg"><i>전설</i><b class="num">' + R.leg + '%</b></span><span><i>부적</i><b class="num">' + R.prot + '%</b></span><em aria-hidden="true">' + (on ? '▾' : '▸') + '</em></button>';
  if (on) h += '<div class="bldboard" role="note"><p class="bldbt">알림판</p><p class="bldline">' + esc(DS.bladesBoard()) + '</p><ul>' +
    '<li><b>일반 장비</b><i class="num">' + R.plain + '%</i><small>부대의 누군가에게 쓸모 있는 것</small></li>' +
    '<li><b class="lg lg4">유니크</b><i class="num">' + R.uq + '%</i><small>' + T().uq.map(function (u) { return DS.BLADES_UQ[u[0]] + ' ' + u[1] + '%'; }).join(', ') + '</small></li>' +
    '<li><b class="lg lg5">전설</b><i class="num">' + R.leg + '%</i><small>들판의 전설 가운데 아직 없는 것부터 (' + pi.have + ' / ' + pi.all + ' 가짐)</small></li>' +
    '<li><b>강화 보호 부적</b><i class="num">' + R.prot + '%</i><small>' + T().protN + '장. 못 들면 한 장에 ' + fmtN(refundOf(DS.G && DS.G.save)) + '골드로 돌려준다</small></li></ul></div>';
  h += '<button class="row bldlink" data-bdex="1"><span class="tx"><b>전설 도감</b><small>' + pi.found + ' / ' + pi.dex + ' 찾음</small></span><i class="go" aria-hidden="true">›</i></button>';
  return h;
}
DS.openBlades = function () {
  if (DS.townBusy && DS.townBusy()) { snd('cancel'); toast(DS.townWorkWhy(), 2600); return null; }
  var o = U.sheet('근린공원', render, 'bldsh');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-bpull]');
    if (b) { if (b.disabled) return; snd('tap'); pull(+b.dataset.bpull, o); return; }
    if (e.target.closest('[data-bdex]') && DS.openDex) { snd('tap'); DS.openDex(); }
  });
  return o;
};
function bagDot(res) {
  if (!res.list.some(function (r) { return r.d && !r.sold; })) return;
  G.bagNew = true; var bm = document.getElementById('bMenu'); if (bm) bm.classList.add('newdot');
}
function pull(n, o, ov) {
  var s = G.save, why = DS.bladesWhy(s, n);
  if (why) { snd('deny'); toast(why === '골드가 모자라다' ? why + '. ' + fmtN(s.gold) + ' / ' + fmtN(T().price * n) : why, 2600); return; }
  var res = DS.bladesPull(s, n); if (!res) return;
  snd('coin'); bagDot(res); U.persist();
  if (o && o.isConnected && o.draw) o.draw();
  show(res, o, ov);
}

function score(r) { return r.k === 'leg' ? 100 + (r.fresh ? 5 : 0) : r.k === 'uq' ? 50 + (r.gr || 2) * 5 : r.k === 'prot' ? 30 : 10 + ((r.g && r.g.enh) || 0); }
function bestOf(list) { var bi = 0; list.forEach(function (r, i) { if (score(r) > score(list[bi])) bi = i; }); return bi; }
function tagOf(r) { return r.k === 'uq' ? '유니크, ' + (DS.BLADES_UQ[r.gr] || '') : r.k === 'leg' ? (r.fresh ? '전설, 처음 찾았다' : '전설, 이미 가진 것') : r.k === 'prot' ? '강화 보호 부적' : '일반 장비'; }
function icoOf(r, sz) { try { return r.k === 'prot' ? DS.iconHtml('item', 'prot', { size: sz }) : DS.iconHtml('gear', r.id, { size: sz }); } catch (x) { return ''; } }
function nameOf(r) { return r.k === 'prot' ? DS.ITEMS.prot.name : r.g ? (r.g.short || r.g.name) : ''; }
function noteOf(r) {
  if (r.k === 'prot') return r.n ? (r.miss ? '부적 ' + r.n + '장을 받고, 가득 차 못 든 ' + r.miss + '장은 ' + fmtN(r.refund) + '골드로 돌려받았다' : '부적 ' + r.n + '장을 받았다') : '부적이 가득 차 ' + r.miss + '장 모두 ' + fmtN(r.refund) + '골드로 돌려받았다';
  if (r.sold) return '가방이 가득 차 그 자리에서 팔았다 (+' + fmtN(r.sold) + '골드)';
  if (r.d && r.d.out) return '가방이 가득 차 대신 ' + r.d.out.name + ' 하나를 팔았다 (+' + fmtN(r.d.out.sold) + '골드)';
  return '가방에 넣었다';
}
function detail(r) {
  var body = r.k === 'prot' ? '<b>' + esc(DS.ITEMS.prot.name) + ' <i class="own">×' + T().protN + '</i></b><small>' + esc(DS.ITEMS.prot.desc) + '</small>' : (DS.gearHtml ? DS.gearHtml(r.g) : esc(nameOf(r)));
  return '<div class="bcard k-' + r.k + '"><span class="bcico">' + icoOf(r, 56) + '</span><div class="tx"><p class="bctag">' + esc(tagOf(r)) + '</p>' + body + '<p class="bcnote' + (r.sold || r.refund ? ' warn' : '') + '">' + esc(noteOf(r)) + '</p></div></div>';
}
function titleOf(res) {
  if (res.list.length > 1) return '열 자루를 뽑았다';
  var k = res.list[0].k; return k === 'leg' ? '전설이 뽑혔다' : k === 'uq' ? '이름 있는 칼이다' : k === 'prot' ? '칼 대신 부적이 나왔다' : '한 자루를 뽑았다';
}
function sumLine(res) { var c = { leg: 0, uq: 0, plain: 0, prot: 0 }; res.list.forEach(function (r) { c[r.k]++; }); return KINDS.slice().reverse().filter(function (k) { return c[k]; }).map(function (k) { return '<span class="bcs k-' + k + '">' + DS.BLADES_NAME[k] + ' <b class="num">' + c[k] + '</b></span>'; }).join(''); }
function resHtml(res, sel) {
  var s = G.save, n = res.list.length, cost = T().price * n, poor = s.gold < cost, h = '<p class="bctitle">' + esc(titleOf(res)) + '</p>';
  if (n > 1) {
    var bi = bestOf(res.list);
    h += '<p class="bcsum">' + sumLine(res) + '</p><div class="bcgrid">' + res.list.map(function (r, i) {
      return '<button class="bcc k-' + r.k + (i === bi ? ' best' : '') + (i === sel ? ' on' : '') + (r.sold || r.refund ? ' sold' : '') + '" data-bci="' + i + '" style="--i:' + i + '" aria-label="' + esc(nameOf(r) + ', ' + tagOf(r)) + '">' + icoOf(r, 40) + '<b>' + esc(nameOf(r)) + '</b>' + (i === bi ? '<i class="bcbest">가장 좋은 것</i>' : '') + (r.sold || r.refund ? '<i class="bcsold">' + (r.sold ? '팔림' : '골드') + '</i>' : '') + '</button>';
    }).join('') + '</div><div class="bcdet" aria-live="polite">' + detail(res.list[sel]) + '</div>';
  } else h += detail(res.list[0]);
  h += '<p class="bcleft">전설까지 ' + DS.bladesLeft(s) + '번<i class="esep"></i>남은 골드 ' + fmtN(s.gold) + '</p>';
  h += '<div class="bcbtns"><button class="btn" data-bcclose>닫기</button><button class="btn gold' + (poor ? ' poor' : '') + '" data-bcagain="' + n + '"' + (poor ? ' disabled aria-disabled="true"' : '') + '><b>다시 뽑기</b><small>' + (poor ? '골드가 모자라다, ' : '') + fmtN(cost) + '골드</small></button></div>';
  return h;
}




function plan(k) {      // 빛이 오르는 길 (결과보다 높은 빛은 절대 보이지 않는다)
  var r = Math.random();
  if (k === 'leg') return r < 0.4 ? ['w', 'v', 'g'] : r < 0.8 ? ['v', 'g'] : ['g'];
  if (k === 'uq') return r < 0.5 ? ['w', 'v'] : ['v'];
  return ['w'];
}
DS.bladesPlan = plan;      // 시험용
function kOf() { var app = document.getElementById('app') || document.body, r = app.getBoundingClientRect(), land = r.width > r.height; return Math.max(3, Math.min(8, Math.floor(Math.min(r.width - 32, r.height * (land ? 0.62 : 0.44)) / 48))); }
function show(res, parent, ov) {
  var many = res.list.length > 1, cm = calm(), k1 = res.list[0].k, timers = [], done = false, born = performance.now(), sel = many ? bestOf(res.list) : 0;
  var stg = many ? null : plan(k1), kk = kOf();
  var html = '<div class="bldc ' + (many ? 'n10' : 'n1 r-' + k1) + (cm ? ' calm' : '') + '" style="--k:' + kk + '"><div class="bcsky" aria-hidden="true"></div><div class="bcview"><div class="bcstage" aria-hidden="true">' +
    '<img class="bcmound" alt="" src="' + moundSrc(true) + '"><i class="bccrack"></i><i class="bcpillar"></i>' +
    (many ? '<div class="bcfly"></div>' : '<div class="bcslot"><img class="bcblade" alt="" src="' + bladeSrc(k1) + '"></div><img class="bchand" alt="" src="' + handSrc() + '">' + (k1 === 'prot' ? '<img class="bccharm" alt="" src="' + charmSrc() + '">' : '')) +
    '</div>' + (many ? '<div class="bcrow" aria-hidden="true">' + res.list.map(function (r, i) { return '<i class="k-' + r.k + '" data-bri="' + i + '"></i>'; }).join('') + '</div>' : '') + '</div>' +
    '<i class="bcflash" aria-hidden="true"></i><p class="bctap">누르면 넘긴다</p><div class="bcres" hidden></div></div>';
  if (!ov || !ov.isConnected) { ov = U.overlay(html, 'bldov modal'); }
  else { ov.querySelector('.sheet').innerHTML = html; }
  var root = ov.querySelector('.bldc'), stage = ov.querySelector('.bcstage'), resEl = ov.querySelector('.bcres');
  ov._bld = { res: res };
  function later(f, ms) { timers.push(setTimeout(function () { if (ov.isConnected && !done) f(); }, ms)); }
  function ph(c) { root.classList.add(c); }
  function lit(c) { root.style.setProperty('--bc', LIT[c]); root.classList.remove('lw', 'lv', 'lg'); root.classList.add('l' + c); }
  function flash(strong) { if (cm) return; var f = ov.querySelector('.bcflash'); f.classList.remove('on', 'big'); void f.offsetWidth; f.classList.add('on'); if (strong) f.classList.add('big'); }
  function reveal() {
    if (done) return; done = true; timers.forEach(clearTimeout); timers = [];
    root.classList.add('done', 'reach', 'grip', 'glow', 'pull', 'free'); root.classList.remove('shake');
    var best = many ? res.list[bestOf(res.list)].k : k1;
    lit(litOf(best)); if (best === 'leg') root.classList.add('pil');
    ov.querySelectorAll('.bcrow i').forEach(function (e) { e.classList.add('on'); });
    root.insertAdjacentHTML('beforeend', '<button class="nav-exit" data-close aria-label="닫기"></button>');
    resEl.innerHTML = resHtml(res, sel); resEl.hidden = false; if (U.hydrate) U.hydrate(resEl);
    var rr = root.getBoundingClientRect(); root.style.setProperty('--k', Math.max(2, Math.floor(kOf() * (rr.width > rr.height ? 1 : many ? 0.42 : 0.62))));
    snd(best === 'leg' ? 'legend' : best === 'uq' ? 'rare' : best === 'prot' ? 'ward' : 'star');
    if (best === 'leg') { duck(8, 2200); if (!cm && U.haptic) try { U.haptic([40, 60, 90]); } catch (x) {} }
    var ag = ov.querySelector('[data-bcagain]'); if (ag && !ag.disabled) { ag.disabled = true; setTimeout(function () { if (ag.isConnected && G.save.gold >= T().price * res.list.length) ag.disabled = false; }, cm ? 0 : 450); }
  }
  ov._bld.reveal = reveal;
  if (cm) { reveal(); }
  else if (!many) {
    ph('in'); snd('swoosh');
    later(function () { ph('reach'); }, 250);
    later(function () { ph('grip'); ph('shake'); snd('heart'); }, 760);
    var t = 900;
    stg.forEach(function (c, i) {
      later(function () { ph('glow'); lit(c); snd(i === 0 ? (c === 'g' ? 'swell' : 'ready') : c === 'g' ? 'swell' : 'magic'); if (i) flash(false); if (c === 'g') ph('pil'); }, t + i * 450);
    });
    t += stg.length * 450 + 150;
    if (k1 === 'prot') {
      later(function () { ph('tug'); snd('quakeHit'); }, t);
      later(function () { root.classList.remove('shake'); ph('charm'); snd('flip'); setTimeout(function () { snd('wind'); }, 120); }, t + 350);
      later(reveal, t + 1250);
    } else {
      later(function () { ph('pull'); snd(k1 === 'leg' ? 'sword' : 'slash'); }, t);
      later(function () { root.classList.remove('shake'); ph('free'); flash(k1 === 'leg'); if (k1 === 'leg') duck(6, 1400); }, t + 380);
      later(reveal, t + 900);
    }
  } else {
    ph('in'); ph('many'); snd('swoosh');
    var fly = ov.querySelector('.bcfly'), spots = [[13, 22], [19, 10], [34, 20], [42, 26], [9, 33], [25, 24], [30, 30], [16, 28], [38, 24], [22, 30]];
    res.list.forEach(function (r, i) {
      later(function () {
        var sp = spots[i % spots.length], e = document.createElement('img'); e.className = 'bcfb k-' + r.k; e.alt = ''; e.src = bladeSrc(r.k);
        e.style.left = 'calc(' + (sp[0] - 3) + 'px * var(--k))'; e.style.top = 'calc(' + sp[1] + 'px * var(--k))'; e.style.setProperty('--c', LIT[litOf(r.k)]);
        fly.appendChild(e); setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 900);
        var ch = ov.querySelector('.bcrow [data-bri="' + i + '"]'); if (ch) ch.classList.add('on');
        lit(litOf(r.k)); ph('glow');
        snd(r.k === 'leg' ? 'pullHi' : r.k === 'uq' ? 'star' : r.k === 'prot' ? 'flip' : 'slash');
        if (r.k === 'leg') { flash(true); root.classList.remove('jolt'); void root.offsetWidth; root.classList.add('jolt'); }
      }, 600 + i * 250);
    });
    later(reveal, 600 + res.list.length * 250 + 450);
  }
  ov.onclose = function () { done = true; timers.forEach(clearTimeout); if (parent && parent.isConnected && parent.draw) parent.draw(); };
  if (!ov._bldWired) {
    ov._bldWired = true;
    ov.addEventListener('click', function (e) {
      var B0 = ov._bld; if (!B0) return;
      if (e.target.closest('[data-bcclose]')) { snd('close'); ov.close(); return; }
      var ag = e.target.closest('[data-bcagain]'); if (ag) { if (ag.disabled) return; snd('tap'); pull(+ag.dataset.bcagain, parent, ov); return; }
      var c = e.target.closest('[data-bci]');
      if (c) { var i = +c.dataset.bci, det = ov.querySelector('.bcdet'); snd('tap'); ov.querySelectorAll('.bcc.on').forEach(function (x) { x.classList.remove('on'); }); c.classList.add('on'); if (det) { det.innerHTML = detail(B0.res.list[i]); if (U.hydrate) U.hydrate(det); } return; }
      if (!ov.querySelector('.bldc.done') && performance.now() - (ov._bldBorn || 0) > 300 && B0.reveal) { snd('tap'); B0.reveal(); }
    });
  }
  ov._bldBorn = born;
  return ov;
}
DS.bladesShow = show;      // 시험용: DS.bladesShow({ list: [...] })
DS.bladesSkip = function () { var ov = document.querySelector('.ov.bldov'); if (ov && ov._bld && ov._bld.reveal) ov._bld.reveal(); };      // 시험용 · 누른 것과 같다
})();












var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


DS.SAGA_TXT = {
  title: '가문사', eyebrow: '가문의 기록', cineEye: '{g}대째를 닫으며',
  gen: '{g}대째', now: '지금', yr: '가문력 {y}년', yrs: '가문력 {a}~{b}년', yrFrom: '가문력 {a}년부터',
  sub: '{g}대째, 가문력 {y}년',
  lord: '맹주', lordNow: '지금의 맹주', reignY: '{n}년 다스림', reignNew: '올해 자리에 올랐다', ageAt: '{a}살에 올라',
  end: { battle: '{at}에서 쓰러졌다, {age}살', battleNoAge: '{at}에서 쓰러졌다', nat: '천수를 누렸다, {age}살', natNoAge: '천수를 누렸다', hand: '깃대를 {b}에게 넘겼다', handAge: '{age}살에 깃대를 {b}에게 넘겼다',
    fused: '합일로 다른 이와 하나가 되었다', gone: '자리를 내려놓았다', live: '지금도 이끈다, {age}살', liveNoAge: '지금도 이끈다', wait: '뒤를 정하는 중이다', back: '한 번 떠났다가 다시 불려 왔다', lapse: '이을 사람이 없어 대가 끊겼다' },
  spouse: '짝', kids: '아이', carry: '{a}{이가} 앞 대에 이어 이끌었다.', carryNow: '{a}{이가} 앞 대에 이어 이끈다.',
  peace: '평화 {yw}로 시작했다.', peaceStand: '마지막 물결 {ww}을 막아 평화 {yw}로 시작했다.',
  peaceLeft: '그 사이 {n}명이 천수를 누리고 떠났다.', callOk: '새벽에 {a}{을를} 다시 불렀다.', callNo: '새벽에 {a}{을를} 불렀지만 답이 없었다.',
  k: { scn: '깬 장', boss: '가장 센 적', wave: '마지막 물결', lost: '잃은 사람', nat: '천수', born: '태어난 아이', wed: '혼인', fuse: '합일', legend: '전설', heir: '유품', lapse: '끊김', move: '문패', back: '돌아온 이' },
  scnAll: '서른두 판을 모두 마쳤다', scnN: '서른두 판 가운데 {n}판', scnNone: '아직 깬 판이 없다', scnRe: '처음부터 다시 걸어 서른두 판을 마쳤다',
  king: '어스름의 왕', kingBack: '돌아온 어스름의 왕', kingTw: '돌아온 어스름의 왕, 비틀기 {n}',
  wave: '{ww}을 막았다, 평화 {yw}', waveNot: '아직 치르지 않았다',
  lostMore: '그 밖에 {n}명', natN: '{n}명이 천수를 누렸다', natOld: '{n}명이 천수를 누렸다. 가장 오래 산 이는 {a}, {age}살',
  lapse: '이을 사람이 없어 스무 해가 흘렀다 (가문력 {a}~{b}년)', lapseNoY: '이을 사람이 없어 스무 해가 흘렀다',
  fuse: '{a}{이가} {b}{과와} 합일했다', fuseOne: '{a}{이가} 합일했다',
  move: '맹주가 {h}{으로} 옮겨 갔다', legendAt: '{at}에서', heirOf: '{a}의 {g}', back: '{a}{이가} 다시 불려 돌아왔다',
  wedL: '{a}{과와} {b}', moreN: '외 {n}',
  lineH: '그 대의 한 줄',
  line: {
    fresh: ['첫 장을 막 열었다. 적을 것이 없어 종이가 아직 깨끗하다.', '이야기는 이제 시작이다. 먹도 아직 마르지 않았다.'],
    cur: ['아직 쓰는 중이다. 끝은 지금의 맹주에게 달렸다.', '이 대는 아직 붓을 놓지 않았다.'],
    lapse: ['이을 사람이 없어 스무 해가 비었다. 그래도 깃발은 다시 올랐다.', '대가 한 번 끊겼다. 길은 처음부터 다시 걸었다.'],
    headFell: ['맹주가 {at}에서 쓰러졌다. 뒤는 {b}{이가} 이었다.', '{a}{이가} {at}에서 돌아오지 못했다. 깃발은 {b}에게 갔다.'],
    manyLost: ['{n}명을 잃었다. 깃대에 새길 자리가 모자랐다.', '이름 {n}개를 깃대에 새겼다. 새기는 사람의 손이 바빴다.'],
    hand: ['{a}{이가} 깃대를 {b}에게 넘겼다. 잔소리는 넘기지 않았다.', '{a}{은는} 살아서 자리를 물려주었다. 드문 복이다.'],
    long: ['{a}{은는} {age}살까지 살았다. 잔소리도 그만큼 길었다.', '{a}{은는} {age}살에 눈을 감았다. 오래 보고 오래 걱정했다.'],
    fuse: ['세 가문이 하나가 되었다. 문패 값은 아꼈다.', '합일이 있었다. 단톡방 인원이 줄었다.'],
    kids: ['아이가 {n}명 태어났다. 집이 좁아졌다.', '아이 울음이 끊이지 않았다. {n}명이다.'],
    wave: ['문 앞에서 물결 {ww}을 막았다. 다음 대가 그 덕에 {yw} 쉬었다.'],
    legend: ['전설 장비 {n}점을 찾았다. 곳간이 번쩍인다.'],
    noLoss: ['한 사람도 잃지 않았다. 드문 일이라 적어 둔다.'],
    plain: ['큰일 없이 지나갔다. 적는 사람은 조금 심심했다.']
  },
  sumH: '모두 합쳐', sumWin: '이긴 판', sumKill: '쓰러뜨린 적', sumLost: '잃은 사람', sumBorn: '태어난 아이', sumLeg: '전설 장비', sumFuse: '합일', sumPit: '갱도', sumWave: '물결 최고', sumCof: '관에서 기다림',
  unitP: '명', unitN: '점', unitF: '층', unitW: '번', unitT: '판', unitY: '년', unitG: '대',
  oldest: '가장 오래 산 사람', oldestV: '{a}, {age}살', oldestLive: '{a}, {age}살 (살아 있다)',
  legendsH: '지금 지닌 전설', legendWho: '{w}{이가} 들었다', legendBag: '가방에 있다',
  nowH: '지금의 맹주', nowAge: '{age}살', nowSince: '가문력 {y}년부터', nowSp: '짝 {a}', nowKids: '아이 {n}명', nowNone: '아직 뒤를 정하지 못했다',
  start: '이야기는 이제 시작이다.', rank: '{r}',
  compact: '한 장으로 보기', full: '펼쳐 보기', close: '닫기', go: '다음 세대의 장으로', all: '가문사 전체', more: '앞의 {n}대는 펼쳐 보기에',
  link: '가문사', linkSub: '{g}대째', confirm: '가문사 보기', genS: '{g}대',
  tag: { scn: '{n}판', wave: '물결 {n}', lost: '잃은 이 {n}', born: '아이 {n}', leg: '전설 {n}' }
};
var T = DS.SAGA_TXT;


function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function num(v, d) { v = +v; return isFinite(v) ? v : d; }
function str(v, n) { return typeof v === 'string' ? Array.from(v).slice(0, n || 40).join('') : ''; }
function YR() { return (DS.AGE && +DS.AGE.year) || 600; }
function yrOf(t) { return Math.max(1, Math.floor(num(t, 0) / YR()) + 1); }
function bat(w) { w = String(w == null ? '' : w).replace(/[」』"'\)\]\s.]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(w) ? 1 : 0); }
function jo(w, pair) { if (pair === '으로') { var b = bat(w); return b && b !== 8 ? '으로' : '로'; } return bat(w) > 0 ? pair[0] : pair[1]; }
function fill(t, v) {
  return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와|으로)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? jo(w, pair) : ''); });
}
function pick(a, seed) { if (!(a instanceof Array)) return a || ''; return a.length ? a[Math.abs(Math.floor(num(seed, 0))) % a.length] : ''; }
function h2(a, b, c) { return DS.hash2 ? DS.hash2(a | 0, b | 0, c | 0) : 0; }
function YW(n) { return DS.standYW ? DS.standYW(n) : n + '년'; }
function WW(n) { return DS.standWW ? DS.standWW(n) : n + '번'; }
function tryF(f, d) { try { var v = f(); return v == null ? d : v; } catch (x) { return d; } }
function isNat(why) { return /천수|돌아감/.test(String(why || '')); }
function clone(s) { try { return JSON.parse(JSON.stringify(s)); } catch (x) { return null; } }


function P_(s) { return (s.lin && s.lin.P && typeof s.lin.P === 'object') ? s.lin.P : {}; }
function mercOf(s, id) { var a = Array.isArray(s.mercs) ? s.mercs : []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
function heroCh(s) { var h = s.chars && s.chars[s.hero]; return h && typeof h === 'object' ? h : null; }
function liveHeroPid(s) { var h = heroCh(s); return h && !h.vac && h.pid ? h.pid : 0; }

function who(s, pid) {
  var P = P_(s), p = P[pid]; if (!p) return { n: '', sub: '' };
  if (pid === liveHeroPid(s)) { var h = heroCh(s), call = tryF(function () { return DS.charName(h, s); }, '') || s.name || ''; var me = p.gv && p.n ? String(p.n) : ''; return { n: call, sub: me && call.indexOf(me) < 0 ? me : '' }; }
  var ttl = str(p.ttl || p.htl || '', 24), nm = p.gv ? (DS.snName ? DS.snName(p.sn, p.n) : String(p.n || '')) : String(p.n || '');
  if (!ttl) return { n: nm, sub: '' };
  return { n: ttl, sub: nm && ttl.indexOf(String(p.n || '')) < 0 ? nm : '' };
}
function nm(s, pid) { return who(s, pid).n || ''; }
function given(s, pid) { var p = P_(s)[pid]; if (!p) return ''; return String((p.gv || p.hb) && p.n ? p.n : nm(s, pid)); }      // 아이 · 짝 목록: 제 이름 (형제가 같은 호를 받는다)

function face(s, pid) {
  var P = P_(s), p = P[pid] || {}, sn = p.snap || p.ya || {}, h = heroCh(s), out = { pid: pid, lord: p.k === 'c' || !!p.seat, dead: !(p.st === 'live' || p.st === 'young') };
  if (h && pid && pid === liveHeroPid(s)) { out.live = 'c'; out.ref = h.id; out.g = tryF(function () { return DS.gradeOfCh(s, h); }, 3); out.lord = true; return out; }
  var m = p.st === 'live' && p.m ? mercOf(s, p.m) : null;
  if (m && m.pid === p.id) { out.live = 'm'; out.ref = m.id; out.g = DS.gradeNum ? DS.gradeNum(m.g) : m.g; return out; }
  out.cls = sn.cls || (p.k === 'c' ? p.cls : '') || ''; out.L = num(sn.L || p.L, 1); out.sx = p.sx || ''; out.v = num(sn.v || p.v, 0) | 0; out.type = sn.type || p.type || ''; out.g = DS.gradeNum ? DS.gradeNum(p.g || sn.g || (p.k === 'c' ? DS.CAST_G || 3 : 0)) : 0;
  if (!out.cls && p.d && p.d.fb && s.chars && s.chars[p.d.fb]) out.fb = s.chars[p.d.fb].cls;
  return out;
}
function ageNow(s, e) { return tryF(function () { return DS.ageOf(s, e); }, null); }


function calMap(s, lg) {
  var P = P_(s), Y = YR(), A = (DS.AGE && DS.AGE.adult) || 15, pts = [];
  var nowT = num(s.cal && s.cal.t, num(s.time, 0));
  lg.forEach(function (e, i) {
    var p = P[e.a], by = p && isFinite(+p.by) ? +p.by : null, lo = null, hi = null;
    if (e.t === 'birth' && by != null) lo = hi = by;
    else if (e.t === 'adult' && by != null) { lo = by + A * Y; hi = lo + Y; }
    else if (e.t === 'death' && by != null && p.age != null && isFinite(+p.age)) { lo = by + +p.age * Y; hi = lo + Y; }
    else if (e.t === 'lapse' && e.x && +e.x.y1 >= 1) { lo = (+e.x.y1 - 1) * Y; hi = lo + Y; }
    if (lo != null && isFinite(lo)) pts.push({ i: i, lo: Math.max(0, lo), hi: Math.max(0, hi) });
    if (e.t === 'lapse' && lo != null) for (var j = i - 1; j >= 0 && j >= i - 6 && num(lg[j].tm, 0) === num(e.tm, 0) && /^(heir|adopt|lead|succ|castHeir)$/.test(lg[j].t); j--) pts.push({ i: j, lo: Math.max(0, lo), hi: Math.max(0, hi) });      // 스무 해가 흐른 뒤에 이었다
  });
  pts.sort(function (x, y) { return x.i - y.i; });
  var a = [{ i: -1, lo: 0, hi: 0 }].concat(pts).concat([{ i: lg.length, lo: nowT, hi: nowT }]), k;
  for (k = 1; k < a.length; k++) a[k].lo = Math.max(a[k].lo, a[k - 1].lo);      // 앞에서 뒤로: 달력은 거꾸로 가지 않는다
  for (k = a.length - 2; k >= 0; k--) a[k].hi = Math.min(a[k].hi, a[k + 1].hi);
  a.forEach(function (x) { x.t = x.hi >= x.lo ? (x.lo + x.hi) / 2 : x.lo; });
  for (k = 1; k < a.length; k++) a[k].t = Math.max(a[k].t, a[k - 1].t);
  function tmOf(i) { var e = lg[Math.max(0, Math.min(lg.length - 1, i))]; return e ? num(e.tm, 0) : 0; }
  return function (i) {
    if (!(i >= -1)) i = -1; if (i > lg.length) i = lg.length;
    var L = a[0], R = a[a.length - 1];
    for (var j = 0; j < a.length; j++) { if (a[j].i <= i) L = a[j]; if (a[j].i >= i) { R = a[j]; break; } }
    if (L.i === R.i) return L.t;
    var ta = L.i < 0 ? 0 : tmOf(L.i), tb = R.i >= lg.length ? num(s.time, ta) : tmOf(R.i), ti = tmOf(i), f = tb > ta ? (ti - ta) / (tb - ta) : (i - L.i) / (R.i - L.i);
    return L.t + (R.t - L.t) * Math.max(0, Math.min(1, f));
  };
}


function genBounds(s, lg, G) {
  var e = s.eg || {}, hist = Array.isArray(e.hist) ? e.hist : [], B = [0, 0], Tm = [0, 0], st = {}, startTm = [];
  lg.forEach(function (ev, i) { if (ev.t === 'stand' && ev.x && +ev.x.g >= 1) st[Math.round(+ev.x.g)] = i; });
  startTm[G] = G > 1 ? num(e.t0, 0) : 0;
  for (var g = G - 1; g >= 2; g--) { var h = hist.filter(function (x) { return x && +x.g === g; })[0]; startTm[g] = Math.max(0, startTm[g + 1] - (h ? num(h.t, 0) : 0)); }
  for (g = 2; g <= G; g++) {
    var b;
    if (st[g - 1] != null) { b = st[g - 1] + 1; Tm[g] = num(lg[st[g - 1]].tm, startTm[g]); }
    else { b = lg.length; for (var i = B[g - 1]; i < lg.length; i++) if (num(lg[i].tm, 0) >= startTm[g]) { b = i; break; } Tm[g] = startTm[g]; }
    B[g] = Math.max(b, B[g - 1]); Tm[g] = Math.max(num(Tm[g], 0), Tm[g - 1]);
  }
  B[G + 1] = lg.length; Tm[G + 1] = Infinity;
  return { B: B, Tm: Tm, stand: st, genOfIdx: function (i) { var r = 1; for (var q = 2; q <= G; q++) if (B[q] <= i) r = q; return r; }, genOfTm: function (t) { var r = 1; t = num(t, 0); for (var q = 2; q <= G; q++) if (Tm[q] <= t) r = q; return r; } };
}


function reigns(s, lg, cal) {
  var P = P_(s), out = [], h = heroCh(s), first = 0, i;
  for (i = 0; i < lg.length; i++) if (lg[i].t === 'heir' && lg[i].b) { first = lg[i].b; break; }
  if (!first) first = h ? (h.pid || (h.vac && h.vac.pid) || 0) : 0;
  if (first && P[first]) out.push({ pid: first, i0: -1 });
  lg.forEach(function (e, i) {
    if (e.t !== 'heir' || !e.a || !P[e.a]) return;
    var last = out[out.length - 1]; if (last && last.pid === e.a) return;
    if (last) last.i1 = i;
    out.push({ pid: e.a, i0: i, from: e.b || 0, kind: (e.x && e.x.kind) || '' });
  });
  out.forEach(function (r, k) {
    var p = P[r.pid], nx = out[k + 1];
    r.t0 = cal(r.i0); r.y0 = yrOf(r.t0);
    if (r.i1 != null) for (var j = r.i1; j < Math.min(lg.length, r.i1 + 4); j++) if (lg[j].t === 'lapse' && lg[j].b === r.pid) r.lapse = lg[j].x || {};
    var d = p.d || p.d0 || null, endT = r.i1 != null ? cal(r.i1) : null, by = isFinite(+p.by) ? +p.by : null;
    if (r.i1 == null) {
      r.cur = 1; var hv = h && h.vac && h.vac.pid === r.pid;
      r.end = hv ? { k: 'wait' } : { k: 'live', age: h && !h.vac ? ageNow(s, h) : null };
      if (hv && d && !isNat(d.why)) r.end = { k: 'battle', at: d.at || '', age: p.age != null ? +p.age : null, wait: 1 };
      endT = num(s.cal && s.cal.t, 0);
    } else if (p.hand) r.end = { k: 'hand', b: nx ? nm(s, nx.pid) : '', age: by != null && endT != null ? Math.floor((endT - by) / YR()) : null };
    else if (d && isNat(d.why)) r.end = { k: 'nat', age: (p.d ? p.age : d.age) != null ? +(p.d ? p.age : d.age) : null };
    else if (d) r.end = { k: 'battle', at: d.at || '', age: (p.d ? p.age : d.age) != null ? +(p.d ? p.age : d.age) : null };
    else if (p.st === 'fused') r.end = { k: 'fused' };
    else r.end = { k: 'gone' };
    if (r.end.age != null && !(r.end.age >= 0 && r.end.age < 1000)) r.end.age = null;
    if (p.rv && p.d0 && r.i1 == null) r.back = 1;
    if (r.end.k === 'battle' || r.end.k === 'nat') { if (by != null && r.end.age != null) endT = by + (r.end.age + 0.5) * YR(); }
    r.t1 = endT != null ? Math.max(r.t0, endT) : r.t0; r.y1 = yrOf(r.t1);
    r.age0 = by != null ? Math.max(0, Math.floor((r.t0 - by) / YR())) : null;
    r.years = r.age0 != null && r.end.age != null && r.end.age >= r.age0 ? r.end.age - r.age0 : Math.max(0, Math.floor((r.t1 - r.t0) / YR()));
    var nmw = who(s, r.pid); r.n = nmw.n; r.sub = nmw.sub; r.face = face(s, r.pid);

    var sps = []; function addSp(id) { if (id && P[id] && sps.indexOf(id) < 0) sps.push(id); }
    lg.forEach(function (e) { if (e.t === 'wed' && (e.a === r.pid || e.b === r.pid)) addSp(e.a === r.pid ? e.b : e.a); });
    addSp(p.sp); addSp(p.lsp);
    r.spouse = sps.map(function (id) { return given(s, id); }).filter(Boolean);
    var kids = []; for (var q in P) { var c = P[q]; if (c && c.pa instanceof Array && c.pa.indexOf(r.pid) >= 0 && !c.ad && c.id !== r.pid) kids.push(c); }
    kids.sort(function (a, b) { return a.id - b.id; });
    r.kids = kids.map(function (c) { return given(s, c.id); }).filter(Boolean);
  });
  return out;
}


function bossName(id) {
  var sc = tryF(function () { return DS.scn(id); }, null), B = DS.BOSSES || {}, b = sc && B[sc.boss];
  if (id === ((DS.EG && DS.EG.last) || 32)) return T.king;
  return b && b.name ? b.name : '';
}
function topCleared(s) { var t = 0; for (var k in (s.cleared || {})) if (+k > t && s.cleared[k]) t = +k; return t; }


DS.sagaData = function (s0) {
  var s = clone(s0); if (!s || typeof s !== 'object' || !s.chars) return null;
  try { return build(s); } catch (x) { if (DS.DEBUG) throw x; return fallback(s); }
};
function head(s) {
  var e = s.eg || {}, G = Math.max(1, Math.round(num(e.gen, 1))), y = tryF(function () { return DS.calNow(s).yr; }, 1);
  return { ally: tryF(function () { return DS.allyFull(s); }, ''), house: tryF(function () { return DS.houseName(s); }, ''), gen: G, year: Math.max(1, Math.round(num(y, 1))),
    rank: s.lg && typeof s.lg === 'object' && DS.lgRankName ? tryF(function () { return DS.lgRankName(num(s.lg.pts, 0)); }, '') : '', ttl: DS.lgTitle ? tryF(function () { return DS.lgTitle(s); }, '') : '' };
}
function fallback(s) { var H = head(s); return { head: H, gens: [{ g: H.gen, cur: 1, y0: 1, y1: H.year, reigns: [], rows: [], line: pick(T.line.fresh, 0) }], sum: { cells: [], legends: [] }, now: null }; }
function build(s) {
  var H = head(s), G = H.gen, P = P_(s), e = s.eg || {}, seed = num(e.seed, 1) | 0;
  var lg = (s.lin && Array.isArray(s.lin.log) ? s.lin.log : []).filter(function (x) { return x && typeof x === 'object' && typeof x.t === 'string'; });
  var cal = calMap(s, lg), GB = genBounds(s, lg, G), RS = reigns(s, lg, cal), Y = YR();
  var gy = []; for (var g = 1; g <= G + 1; g++) gy[g] = g === 1 ? 1 : g > G ? H.year : yrOf(cal(GB.stand[g - 1] != null ? GB.stand[g - 1] : GB.B[g]));
  for (g = 2; g <= G; g++) gy[g] = Math.max(gy[g], gy[g - 1]);
  var genOfYear = function (y) { var r = 1; for (var q = 2; q <= G; q++) if (gy[q] <= y) r = q; return r; };
  var hist = Array.isArray(e.hist) ? e.hist : [], roll = Array.isArray(e.roll) ? e.roll : [], runs = s.runs && Array.isArray(s.runs.hist) ? s.runs.hist : [];
  var gens = [];
  for (g = 1; g <= G; g++) gens.push({ g: g, cur: g === G, y0: gy[g], y1: g === G ? H.year : gy[g + 1], reigns: [], lost: [], nat: [], born: [], wed: [], fuse: [], legend: [], heir: [], lapse: [], move: [], back: [] });
  var GN = function (g) { return gens[Math.max(1, Math.min(G, g)) - 1]; };
  RS.forEach(function (r) { GN(GB.genOfIdx(r.i0 < 0 ? 0 : r.i0)).reigns.push(r); });

  var died = {};
  lg.forEach(function (ev, i) {
    var x = ev.x || {}, gg = GN(GB.genOfIdx(i));
    if (ev.t === 'birth' && P[ev.a]) gg.born.push(given(s, ev.a));
    else if (ev.t === 'wed' && P[ev.a] && P[ev.b] && !x.re) gg.wed.push([given(s, ev.a), given(s, ev.b)]);
    else if (ev.t === 'death' && P[ev.a]) {
      died[ev.a] = 1;
      if (isNat(x.why)) gg.nat.push({ n: given(s, ev.a), age: P[ev.a].age != null ? +P[ev.a].age : null });
      else gg.lost.push({ n: nm(s, ev.a), at: str(x.at, 16), lord: x.k === 'c' });
    } else if (ev.t === 'lapse') gg.lapse.push({ y0: +x.y0 || 0, y1: +x.y1 || 0 });
    else if (ev.t === 'fuse') { var ns = (x.names instanceof Array ? x.names : []).map(function (t) { return str(t, 16); }).filter(Boolean); if (ns.length) gg.fuse.push(ns); }
    else if (ev.t === 'lead' && (x.name || x.to)) gg.move.push(str(x.name, 16) || tryF(function () { return DS.castHouse(x.to); }, ''));
    else if (ev.t === 'recall' && P[ev.a]) gg.back.push(given(s, ev.a));
  });

  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) {
    if (!f || typeof f !== 'object' || !f.n) return;
    if (f.pid && died[f.pid]) return;
    var p = f.pid && P[f.pid], tm = f.tm != null && isFinite(+f.tm) ? +f.tm : p && p.d && p.d.tm != null ? +p.d.tm : null, gg = GN(tm != null ? GB.genOfTm(tm) : 1);
    if (isNat(f.why)) gg.nat.push({ n: str(f.n, 16), age: f.age != null && isFinite(+f.age) ? +f.age : null });
    else gg.lost.push({ n: str(f.n, 16), at: str(f.at, 16), lord: !!f.f });
  });

  var fz = s.fzShut && typeof s.fzShut === 'object' ? s.fzShut : {}, fzg = {};
  for (var k in fz) { var z = fz[k]; if (!z || typeof z !== 'object' || !z.rep) continue; var key = (Math.round(+z.g) || 1) + '|' + z.rep; (fzg[key] = fzg[key] || { g: Math.round(+z.g) || 1, rep: str(z.rep, 16), ns: [] }).ns.push(str(z.n, 16)); }
  for (k in fzg) { var fg = GN(fzg[k].g); if (!fg.fuse.some(function (ns) { return ns[0] === fzg[k].rep; })) fg.fuse.push([fzg[k].rep].concat(fzg[k].ns.filter(Boolean))); }

  var gh = s.gh && typeof s.gh === 'object' ? s.gh : {};
  for (k in gh) {
    var r = gh[k], gd = tryF(function () { return DS.gear(k); }, null); if (!r || typeof r !== 'object' || !gd) continue;
    if (gd.grade >= 5 && r.y != null && isFinite(+r.y)) GN(genOfYear(+r.y)).legend.push({ n: gd.short || gd.name, at: str(r.at, 16) });
    var hl = r.hl; if (hl && typeof hl === 'object' && hl.n) GN(Math.round(+hl.g) || genOfYear(+hl.y || 1)).heir.push({ a: str(hl.n, 12), g: gd.short || gd.name });
  }

  gens.forEach(function (G1) {
    var g = G1.g, hs = hist.filter(function (x) { return x && +x.g === g; })[0], rl = roll.filter(function (x) { return x && +x.g === g; })[0];
    var relapse = G1.lapse.length || runs.some(function (x) { return x && +x.g === g; });
    if (g >= 2 && hs && hs.n > 0 && hs.n < DS.SCENARIOS.length) G1.scn = { n: hs.n, king: 1 };
    else if (!G1.cur || (DS.egOn && DS.egOn(s) && !(DS.egActive && DS.egActive(s)))) G1.scn = { n: DS.SCENARIOS.length, all: 1, re: !!relapse };
    else if (g > 1 && DS.egActive && DS.egActive(s)) G1.scn = { n: tryF(function () { return DS.egDone(s); }, 0) };
    else G1.scn = { n: topCleared(s) };
    var top = G1.scn.all || G1.scn.king ? ((DS.EG && DS.EG.last) || 32) : G1.scn.n;
    G1.boss = top ? (top === ((DS.EG && DS.EG.last) || 32) ? (g >= 2 ? (DS.lgTwists && DS.lgTwists(g).length ? fill(T.kingTw, { n: DS.lgTwists(g).length }) : T.kingBack) : T.king) : bossName(top)) : '';
    if (hs && hs.w != null) G1.wave = { w: Math.max(0, Math.round(num(hs.w, 0))), p: Math.round(num(hs.p, 0)) };
    if (rl) G1.peace = { y: Math.round(num(rl.y, 0)), sw: rl.sw != null ? Math.round(num(rl.sw, 0)) : null, left: Math.round(num(rl.left, 0)), call: rl.call && P[rl.call] ? given(s, rl.call) : '', ok: !!rl.ok };
  });

  gens.forEach(function (G1) { G1.rows = rowsOf(s, G1); G1.carryR = !G1.reigns.length ? carryOf(gens, G1) : null; G1.carry = G1.carryR ? G1.carryR.n : ''; G1.line = lineOf(G1, seed); });
  return { head: H, gens: gens, sum: sumOf(s, gens, lg, P), now: nowOf(s, RS) };
}
function carryOf(gens, G1) { for (var i = G1.g - 2; i >= 0; i--) { var rs = gens[i].reigns; if (rs.length) return rs[rs.length - 1]; } return null; }
function done(G1) { return !G1.cur || !!(G1.scn && (G1.scn.all || G1.scn.king)); }
function listN(arr, n) { var a = arr.filter(Boolean), more = a.length - n; return a.slice(0, n).join(', ') + (more > 0 ? ' ' + fill(T.moreN, { n: more }) : ''); }

function rowsOf(s, G1) {
  var R = [], K = T.k;
  if (G1.scn) R.push([K.scn, G1.scn.all ? (G1.scn.re ? T.scnRe : T.scnAll) : G1.scn.king ? G1.scn.n + '판을 이기고 32화에서 장을 마쳤다' : G1.scn.n ? fill(T.scnN, { n: G1.scn.n }) : '']);
  if (G1.boss) R.push([K.boss, G1.boss]);
  if (G1.wave) R.push([K.wave, fill(T.wave, { ww: WW(G1.wave.w), yw: YW(G1.wave.p) })]);
  G1.lapse.forEach(function (l) { R.push([K.lapse, l.y0 && l.y1 ? fill(T.lapse, { a: l.y0, b: l.y1 }) : T.lapseNoY]); });
  if (G1.lost.length) R.push([K.lost, listN(G1.lost.map(function (x) { return x.n + (x.at ? ' (' + x.at + ')' : ''); }), 6), 'lost']);
  if (G1.nat.length) { var old = G1.nat.filter(function (x) { return x.age != null; }).sort(function (a, b) { return b.age - a.age; })[0]; R.push([K.nat, old ? fill(T.natOld, { n: G1.nat.length, a: old.n, age: old.age }) : fill(T.natN, { n: G1.nat.length })]); }
  if (G1.wed.length) R.push([K.wed, listN(G1.wed.map(function (w) { return fill(T.wedL, { a: w[0], b: w[1] }); }), 3)]);
  if (G1.born.length) R.push([K.born, listN(G1.born, 6), 'born']);
  G1.fuse.forEach(function (ns) { R.push([K.fuse, ns.length > 1 ? fill(T.fuse, { a: ns[0], b: ns.slice(1).join(', ') }) : fill(T.fuseOne, { a: ns[0] })]); });
  G1.move.forEach(function (h) { if (h) R.push([K.move, fill(T.move, { h: h })]); });
  if (G1.back.length) R.push([K.back, fill(T.back, { a: G1.back.join(', ') })]);
  if (G1.legend.length) R.push([K.legend, listN(G1.legend.map(function (l) { return l.n + (l.at ? ' (' + l.at + ')' : ''); }), 4), 'leg']);
  if (G1.heir.length) R.push([K.heir, listN(G1.heir.map(function (h) { return fill(T.heirOf, { a: h.a, g: h.g }); }), 3)]);
  return R.filter(function (r) { return r[1]; });
}
function lineOf(G1, seed) {
  var L = T.line, sd = h2(seed, G1.g, 77) * 1000, rs = G1.reigns, fell = rs.filter(function (r) { return r.end && r.end.k === 'battle'; })[0], nx = fell ? rs[rs.indexOf(fell) + 1] : null;
  var hand = rs.filter(function (r) { return r.end && r.end.k === 'hand'; })[0], old = rs.filter(function (r) { return r.end && r.end.k === 'nat' && r.end.age >= 68; })[0];
  var lost = G1.lost.length, born = G1.born.length, quiet = !lost && !born && !G1.wed.length && !G1.fuse.length && !G1.legend.length && !(G1.scn && G1.scn.n);
  if (!done(G1) && quiet && !G1.peace) return pick(L.fresh, sd);
  if (G1.lapse.length) return pick(L.lapse, sd);
  if (fell && nx) return fill(pick(L.headFell, sd), { a: fell.n, at: fell.end.at || '싸움터', b: nx.n });
  if (lost >= 4) return fill(pick(L.manyLost, sd), { n: lost });
  if (hand) return fill(pick(L.hand, sd), { a: hand.n, b: hand.end.b || '' });
  if (old) return fill(pick(L.long, sd), { a: old.n, age: old.end.age });
  if (G1.fuse.length) return pick(L.fuse, sd);
  if (born >= 2) return fill(pick(L.kids, sd), { n: born });
  if (G1.wave && G1.wave.w >= 10) return fill(pick(L.wave, sd), { ww: WW(G1.wave.w), yw: YW(G1.wave.p) });
  if (G1.legend.length) return fill(pick(L.legend, sd), { n: G1.legend.length });
  if (!done(G1)) return pick(L.cur, sd);
  if (!lost && G1.scn && G1.scn.all) return pick(L.noLoss, sd);
  return pick(L.plain, sd);
}
function sumOf(s, gens, lg, P) {
  var lost = 0, born = 0, win = 0, hb = 0, k;
  gens.forEach(function (g) { lost += g.lost.length; born += g.born.length; win += g.scn ? g.scn.n : 0; });
  for (k in P) if (P[k] && P[k].hb) hb++;
  born = Math.max(born, hb);
  (s.runs && Array.isArray(s.runs.hist) ? s.runs.hist : []).forEach(function (h) { if (h && +h.c > 0) win += Math.round(+h.c); });

  var legs = {}, see = function (id, w) { var g = tryF(function () { return DS.gear(id); }, null); if (!g || !(g.grade >= 5)) return; var key = g.core || g.base || id; if (!legs[key]) legs[key] = { n: g.short || g.name, w: '' }; if (w) legs[key].w = w; };
  for (k in (s.gear || {})) if (s.gear[k] > 0) see(k, '');
  tryF(function () { DS.charList(s).forEach(function (c) { var w = tryF(function () { return DS.flagName(c.cls, s); }, ''); if (c.w) see(c.w, w); if (c.a) see(c.a, w); }); return 1; }, 0);
  var legList = Object.keys(legs).map(function (q) { return legs[q]; });

  var best = null, cand = function (n, a, live) { a = +a; if (!n || !(a >= 0 && a < 2000)) return; if (!best || a > best.age) best = { n: n, age: Math.floor(a), live: !!live }; };
  for (k in P) { var p = P[k]; if (!p) continue; if (p.st === 'live' || p.st === 'young') cand(given(s, p.id), ageNow(s, p), true); else cand(given(s, p.id), p.age != null ? p.age : p.d0 && p.d0.age, false); }
  (s.fallen || []).forEach(function (f) { if (f && f.age != null) cand(str(f.n, 16), f.age, false); });
  (s.mercs || []).forEach(function (m) { if (m && !(m.pid && P[m.pid])) cand(str(m.ttl || m.n, 16), ageNow(s, m), true); });
  var sb = DS.standBest ? tryF(function () { return DS.standBest(s); }, null) : null;
  var cells = [[T.sumWin, win, T.unitT], [T.sumKill, Math.round(num(s.kills, 0)), ''],
    [T.sumLost, lost, T.unitP], [T.sumBorn, born, T.unitP], [T.sumLeg, legList.length, T.unitN], [T.sumFuse, Math.round(num(s.fuN2, 0)), T.unitW],
    [T.sumPit, Math.round(num(s.pitBest, 0)), T.unitF], [T.sumWave, sb ? Math.round(num(sb.w, 0)) : 0, T.unitW]].filter(function (c) { return c[1] > 0; });
  var anyDead = gens.some(function (g) { return g.lost.length || g.nat.length; });
  return { cells: cells, oldest: best && (anyDead || best.age >= 40) ? best : null, legends: legList };
}
function nowOf(s, RS) {
  var h = heroCh(s); if (!h) return null;
  var r = RS[RS.length - 1];
  if (h.vac || !h.pid) return { wait: 1, n: r ? r.n : '' };
  var p = P_(s)[h.pid] || {}, sp = p.sp && P_(s)[p.sp] ? given(s, p.sp) : '';
  var kids = 0, Pp = P_(s); for (var k in Pp) { var c = Pp[k]; if (c && c.pa instanceof Array && c.pa.indexOf(h.pid) >= 0 && (c.st === 'live' || c.st === 'young')) kids++; }
  return { n: tryF(function () { return DS.heroCall(s); }, '') || (r && r.n) || '', age: ageNow(s, h), since: r && r.pid === h.pid ? r.y0 : null, sp: sp, kids: kids, house: tryF(function () { return DS.houseName(s); }, ''), face: face(s, h.pid) };
}


var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
var SEEN = {};      // 이 대의 짧은 연출을 보았다 (이 판 동안만)
setTimeout(function () { try { css(); } catch (x) {} }, 0);      // 부대 탭 단추의 폭도 이 모양을 쓴다      // 이 판 동안만 (저장하지 않는다)
function sv() { return G.save; }
function calm() { return !!(U.calm && U.calm()); }
function cineOff() { return !!(DS.cineMode && DS.cineMode() === 'off'); }
function fmt(n) { return U.fmtN ? U.fmtN(n) : String(n); }
function portrait(f, sz) {
  if (!f) return '';
  var s = sv(), spr = '', px = sz === 'l' ? 3 : 2;
  try {
    if (f.live === 'c' && s.chars[f.ref]) spr = U.charSpr(s.chars[f.ref], px);
    else if (f.live === 'm') { var m = mercOf(s, f.ref); if (m && U.mercSpr) spr = U.mercSpr(m, px); }
    if (!spr && f.cls && DS.lookName && DS.dressName) spr = U.sprTag(DS.dressName(DS.lookName(f.cls, DS.tierOfL(f.L || 1)), { x: f.sx || '', v: f.v || 0 }), '', px);
    if (!spr && U.goneSpr) spr = U.goneSpr({ type: f.type, g: f.g || 1, v: f.v || 0, L: f.L || 1, cls: f.fb || '' }, px);
  } catch (x) { spr = ''; }
  return DS.gfr ? DS.gfr(f.g || 0, spr, { lord: !!f.lord, dead: !!f.dead, cls: sz || 'm', who: f.live === 'c' ? 'c' + f.ref : f.live === 'm' ? 'm' + f.ref : f.pid ? 'p' + f.pid : f.mid ? 'm' + f.mid : '', wi: f.wi ? (f.wa ? 2 : 1) : 0 }) : spr;
}
function crest(s, size) { return tryF(function () { return DS.lgCrest ? DS.lgCrest(s, size) : ''; }, '') || tryF(function () { var h = heroCh(s); return h && DS.houseCrestOf ? DS.houseCrestOf(s, h, size) : ''; }, ''); }
function endText(r) {
  var E = T.end, e = r.end || {}, a = e.age;
  switch (e.k) {
    case 'battle': return fill(a != null ? E.battle : E.battleNoAge, { at: e.at || '싸움터', age: a }) + (r.lapse ? '. ' + E.lapse : '');
    case 'nat': return fill(a != null ? E.nat : E.natNoAge, { age: a });
    case 'hand': return fill(a != null ? E.handAge : E.hand, { b: e.b || '', age: a });
    case 'fused': return E.fused;
    case 'live': return fill(a != null ? E.live : E.liveNoAge, { age: a }) + (r.back ? '. ' + E.back : '');
    case 'wait': return E.wait;
  }
  return E.gone;
}
function spanText(r) { return r.cur && r.y0 === r.y1 ? fill(T.yrFrom, { a: r.y0 }) : r.y0 === r.y1 ? fill(T.yr, { y: r.y0 }) : fill(T.yrs, { a: r.y0, b: r.y1 }); }
function reignHtml(r, big) {
  var bits = [spanText(r)];
  if (r.years >= 1) bits.push(fill(T.reignY, { n: r.years })); else if (r.cur) bits.push(T.reignNew);
  if (r.age0 != null && r.i0 >= 0) bits.unshift(fill(T.ageAt, { a: r.age0 }));
  var fam = [];
  if (r.spouse.length) fam.push('<span><i>' + esc(T.spouse) + '</i>' + esc(r.spouse.join(', ')) + '</span>');
  if (r.kids.length) fam.push('<span><i>' + esc(T.kids) + '</i>' + esc(listN(r.kids, 5)) + '</span>');
  return '<div class="sg-lord' + (big ? ' big' : '') + (r.cur ? ' cur' : '') + '"><span class="sg-pf">' + portrait(r.face, big ? 'l' : 'm') + '</span><div class="sg-lt">' +
    '<b class="sg-ln">' + esc(r.n || '') + (r.sub ? ' <small>' + esc(r.sub) + '</small>' : '') + '</b>' +
    '<span class="sg-ly">' + esc(bits.join(', ')) + '</span><span class="sg-le e-' + esc((r.end || {}).k || '') + '">' + esc(endText(r)) + '</span>' +
    (fam.length ? '<span class="sg-lf">' + fam.join('') + '</span>' : '') + '</div></div>';
}
function genHead(G1) { return '<header class="sg-gh"><b>' + esc(fill(T.gen, { g: G1.g })) + '</b>' + (G1.cur ? '<i class="sg-now">' + esc(T.now) + '</i>' : '') + '<span>' + esc(G1.y0 === G1.y1 ? fill(T.yr, { y: G1.y0 }) : fill(T.yrs, { a: G1.y0, b: G1.y1 })) + '</span>' + (DS.filmBtn ? DS.filmBtn(G1.g) : '') + '</header>'; }      // 2.16.0: 끝난 대의 연대기 영상 단추 (film.js)
function peaceText(G1) {
  var p = G1.peace; if (!p || !(p.y > 0)) return '';
  var t = p.sw != null && p.sw > 0 ? fill(T.peaceStand, { ww: WW(p.sw), yw: YW(p.y) }) : fill(T.peace, { yw: YW(p.y) });
  if (p.left > 0) t += ' ' + fill(T.peaceLeft, { n: p.left });
  if (p.call) t += ' ' + fill(p.ok ? T.callOk : T.callNo, { a: p.call });
  return t;
}
function genHtml(G1, i) {
  var h = '<section class="sg-gen' + (G1.cur ? ' cur' : '') + '" data-sgg="' + G1.g + '" style="--i:' + (i || 0) + '">' + genHead(G1);
  var pt = peaceText(G1); if (pt) h += '<p class="sg-peace">' + esc(pt) + '</p>';
  if (G1.reigns.length) h += G1.reigns.map(function (r, k) { return reignHtml(r, k === 0); }).join('');
  else if (G1.carryR) h += '<div class="sg-carry"><span class="sg-pf">' + portrait(G1.carryR.face, 's') + '</span><p>' + esc(fill(G1.cur && !done(G1) ? T.carryNow : T.carry, { a: G1.carry })) + '</p></div>';
  if (G1.rows.length) h += '<dl class="sg-rows">' + G1.rows.map(function (r) { return '<div class="' + (r[2] ? 'r-' + r[2] : '') + '"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  h += '<p class="sg-line"><i>' + esc(T.lineH) + '</i><q>' + esc(G1.line) + '</q></p>';
  return h + '</section>';
}
function headHtml(D, s, eye) {
  var H = D.head;
  return '<header class="sg-head"><p class="sg-eye">' + esc(eye || T.eyebrow) + '</p><div class="sg-seal">' + crest(s, 56) + '</div><h2>' + esc(T.title) + '</h2>' +
    '<p class="sg-house">' + esc(H.house) + '</p>' + (H.ally ? '<p class="sg-ally">' + esc(H.ally) + (H.rank ? ', ' + esc(H.rank) : '') + '</p>' : '') +
    '<p class="sg-when"><b class="num">' + H.gen + '</b>' + esc(fill(T.gen, { g: '' }).trim()) + '<i></i>' + esc(fill(T.yr, { y: fmt(H.year) })) + '</p></header>';
}
function nowHtml(D, tight) {
  var n = D.now; if (!n) return '';
  if (n.wait) return '<div class="sg-nowc"><h5>' + esc(T.nowH) + '</h5><p class="sg-dim">' + esc(T.nowNone) + '</p></div>';
  var bits = [n.age != null ? fill(T.nowAge, { age: n.age }) : '', n.since ? fill(T.nowSince, { y: n.since }) : '', n.sp ? fill(T.nowSp, { a: n.sp }) : '', n.kids ? fill(T.nowKids, { n: n.kids }) : ''].filter(Boolean);
  return '<div class="sg-nowc' + (tight ? ' tight' : '') + '"><h5>' + esc(T.nowH) + '</h5><div class="sg-lord' + (tight ? '' : ' big') + ' cur"><span class="sg-pf">' + portrait(n.face, tight ? 'm' : 'l') + '</span><div class="sg-lt"><b class="sg-ln">' + esc(n.n) + '</b>' +
    (n.house ? '<span class="sg-ly">' + esc(n.house) + '</span>' : '') + (bits.length ? '<span class="sg-le e-live">' + esc(bits.join(', ')) + '</span>' : '') + '</div></div></div>';
}
function sumHtml(D, tight) {
  var S = D.sum, h = '';
  if (S.cells.length) h += '<div class="sg-cells">' + S.cells.map(function (c) { return '<span><b class="num">' + fmt(c[1]) + '<small>' + esc(c[2]) + '</small></b><i>' + esc(c[0]) + '</i></span>'; }).join('') + '</div>';
  if (S.oldest) h += '<p class="sg-old"><i>' + esc(T.oldest) + '</i>' + esc(fill(S.oldest.live ? T.oldestLive : T.oldestV, { a: S.oldest.n, age: S.oldest.age })) + '</p>';
  if (S.legends.length && !tight) h += '<p class="sg-old"><i>' + esc(T.legendsH) + '</i>' + esc(listN(S.legends.map(function (l) { return l.n + (l.w ? ' (' + fill(T.legendWho, { w: l.w }) + ')' : ''); }), 4)) + '</p>';
  if (!h) h = '<p class="sg-dim">' + esc(T.start) + '</p>';
  return '<div class="sg-sum"><h4>' + esc(T.sumH) + '</h4>' + h + '</div>';
}
function compactHtml(D, s) {
  var H = D.head, list = D.gens.slice(-6), cut = D.gens.length - list.length;
  var h = '<header class="sg-head tight"><div class="sg-seal">' + crest(s, 40) + '</div><div><h2>' + esc(T.title) + '</h2><p class="sg-house">' + esc(H.house) + '</p><p class="sg-ally">' + esc(H.ally) + '</p><p class="sg-when"><b class="num">' + H.gen + '</b>' + esc(fill(T.gen, { g: '' }).trim()) + '<i></i>' + esc(fill(T.yr, { y: fmt(H.year) })) + '</p></div></header>';
  if (cut > 0) h += '<p class="sg-dim sg-cut">' + esc(fill(T.more, { n: cut })) + '</p>';
  h += '<ol class="sg-tl">' + list.map(function (G1) {
    var r = G1.reigns[0] || G1.carryR, nmx = r ? r.n : '', tags = [];
    var TG = T.tag;
    if (G1.scn && G1.scn.n) tags.push(fill(TG.scn, { n: G1.scn.n }));
    if (G1.wave) tags.push(fill(TG.wave, { n: G1.wave.w }));
    if (G1.lost.length) tags.push(fill(TG.lost, { n: G1.lost.length }));
    if (G1.born.length) tags.push(fill(TG.born, { n: G1.born.length }));
    if (G1.legend.length) tags.push(fill(TG.leg, { n: G1.legend.length }));
    return '<li class="' + (G1.cur ? 'cur' : '') + '"><span class="sg-pf">' + (r ? portrait(r.face, 's') : '') + '</span><div><b><i class="num">' + esc(fill(T.genS, { g: G1.g })) + '</i> ' + esc(nmx || '') + (G1.reigns.length > 1 ? ' <small>' + esc(fill(T.moreN, { n: G1.reigns.length - 1 })) + '</small>' : '') + '</b>' +
      '<small>' + esc(G1.y0 === G1.y1 ? fill(T.yr, { y: G1.y0 }) : fill(T.yrs, { a: G1.y0, b: G1.y1 })) + (r ? ', ' + esc(endText(r)) : '') + '</small>' +
      (tags.length ? '<em>' + tags.map(esc).join('<s></s>') + '</em>' : '') + '<q>' + esc(G1.line) + '</q></div></li>';
  }).join('') + '</ol>';
  return h + sumHtml(D, true) + (D.gens.length <= 4 && D.gens.length > 1 ? nowHtml(D, true) : '');
}
function pageHtml(D, s, mode, g) {
  if (mode === 'compact') return compactHtml(D, s);
  if (mode === 'cine') { var G1 = D.gens.filter(function (x) { return x.g === g; })[0] || D.gens[D.gens.length - 1]; return headHtml(D, s, fill(T.cineEye, { g: G1.g })) + genHtml(G1, 0) + nowHtml(D); }
  return headHtml(D, s) + D.gens.map(function (G1, i) { return genHtml(G1, i); }).join('') + sumHtml(D) + (D.gens.length > 1 ? nowHtml(D) : '');
}
DS.sagaHtml = function (s, mode, g) { var D = DS.sagaData(s); return D ? pageHtml(D, s, mode || 'full', g) : ''; };      // 시험용: 그 판의 글 (모드 'full' · 'compact' · 'cine')

DS.sagaOpen = function (opt) {
  opt = opt || {}; var s = sv(); if (!s) { if (opt.done) opt.done(); return null; }
  css();
  var D = DS.sagaData(s); if (!D) { if (opt.done) opt.done(); return null; }
  var mode = opt.cine ? 'cine' : opt.mode === 'compact' ? 'compact' : 'full';
  var o = U.overlay('<div class="saga' + (calm() ? ' calm' : '') + '"><i class="sg-rod t" aria-hidden="true"></i><div class="sg-paper"></div><i class="sg-rod b" aria-hidden="true"></i><div class="sg-foot"></div></div>', 'modal sagaov');
  o.classList.add('nodismiss');
  var paper = o.querySelector('.sg-paper'), foot = o.querySelector('.sg-foot');
  function draw() {
    o.classList.toggle('sg-compact', mode === 'compact'); o.classList.toggle('sg-cine', mode === 'cine');
    paper.innerHTML = '<div class="sg-in">' + pageHtml(D, s, mode, opt.cine) + '</div>'; U.hydrate(paper); paper.scrollTop = 0;
    foot.innerHTML = mode === 'cine' ? '<button class="btn" data-sgm="full">' + esc(T.all) + '</button><button class="btn gold" data-close>' + esc(T.go) + '</button>'
      : '<button class="btn" data-sgm="' + (mode === 'compact' ? 'full' : 'compact') + '">' + esc(mode === 'compact' ? T.full : T.compact) + '</button><button class="btn gold" data-close>' + esc(opt.done && opt.cine ? T.go : T.close) + '</button>';
  }
  draw();
  o.addEventListener('click', function (e) { var b = e.target.closest('[data-sgm]'); if (!b) return; U.A('tap'); mode = b.dataset.sgm; draw(); });
  o.onclose = function () { if (opt.done) { var f = opt.done; opt.done = null; f(); } };
  return o;
};

DS.sagaLink = function (s) { s = s || sv(); if (!s || !s.lin) return ''; return '<button class="plk sagalk" data-saga="open"><b>' + esc(T.link) + '</b><small>' + esc(fill(T.linkSub, { g: (s.eg && s.eg.gen) || 1 })) + '</small></button>'; };
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-saga]'); if (!b) return;
  if (b.dataset.saga === 'open') { U.A('tap'); DS.sagaOpen(); }
});

var os0 = DS.egOpenStart;
if (os0) DS.egOpenStart = function (parent) {
  var S = sv(), args = arguments, self = this;
  function go() { var o = os0.apply(self, args); try { addBtn(o); } catch (x) {} return o; }
  var can = S && DS.egCanStart ? DS.egCanStart(S) : { ok: false }, g = S && S.eg ? S.eg.gen || 1 : 1, key = (S && S.eg ? S.eg.seed : 0) + ':' + g;
  if (!can.ok || cineOff() || SEEN[key]) return go();
  SEEN[key] = 1;
  return DS.sagaOpen({ cine: g, done: function () { go(); } }) || go();
};
function addBtn(o) {
  if (!o || !o.querySelector) return;
  var no = o.querySelector('.egconf [data-close]'); if (!no || o.querySelector('[data-saga]')) return;
  no.insertAdjacentHTML('beforebegin', '<button class="btn wide sgconf" data-saga="open">' + esc(T.confirm) + '</button>');
}

function css() {
  if (document.getElementById('sagaCss')) return;
  var st = document.createElement('style'); st.id = 'sagaCss'; st.textContent = CSS; document.head.appendChild(st);
}
var X = 'html body #app#app .ov.sagaov';
var CSS = [
  X + ' { align-items: center; justify-content: center; padding: 10px var(--gut-r) 10px var(--gut-l); background: rgba(6, 4, 12, .82); }',
  X + ' > .sheet { background: none; border: 0; box-shadow: none; border-radius: 0; max-width: 440px; width: 100%; max-height: 100%; height: 100%; overflow: visible; }',
  X + ' .saga { --pp: #efe3c2; --pp2: #e2d0a4; --ink-s: #2b2116; --ink-m: #5a4630; --ink-d: #85704f; --seal: #a8322b; --gild: #9a7428; height: 100%; display: flex; flex-direction: column; min-height: 0; }',
  X + ' .sg-rod { display: block; height: 14px; margin: 0 -6px; flex: none; border-radius: 7px; background: linear-gradient(180deg, #7a4b25 0%, #b5773d 35%, #6a3d1c 70%, #3d220f 100%); box-shadow: 0 3px 6px rgba(0, 0, 0, .5); position: relative; z-index: 2; }',
  X + ' .sg-rod::before, ' + X + ' .sg-rod::after { content: ""; position: absolute; top: -3px; width: 12px; height: 20px; border-radius: 4px; background: linear-gradient(180deg, #e0b552, #8a6420); }',
  X + ' .sg-rod::before { left: -4px; } ' + X + ' .sg-rod::after { right: -4px; }',
  X + ' .sg-paper { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; background: radial-gradient(120% 70% at 50% 0%, #f6ecd2 0%, var(--pp) 55%, var(--pp2) 100%); color: var(--ink-s); box-shadow: inset 0 0 0 1px #c9b483, inset 0 0 24px rgba(120, 84, 30, .25); -webkit-user-select: text; user-select: text; }',
  X + ' .sg-in { padding: 14px 16px 18px; display: grid; gap: 12px; }',
  X + ' .sg-foot { flex: none; display: grid; grid-template-columns: 1fr 1.4fr; gap: 8px; padding-top: 10px; }',
  X + ' .sg-head { text-align: center; display: grid; justify-items: center; gap: 2px; padding-bottom: 10px; border-bottom: 2px double var(--ink-d); }',
  X + ' .sg-eye { font-size: var(--fs-s); color: var(--seal); letter-spacing: 2px; }',
  X + ' .sg-seal { margin: 4px 0 2px; padding: 6px; border-radius: 50%; background: radial-gradient(circle, rgba(168, 50, 43, .14) 0 60%, transparent 62%); filter: drop-shadow(0 1px 0 rgba(255, 255, 255, .4)); }',
  X + ' .sg-head h2 { font-family: var(--f-14); font-size: var(--fs-x); line-height: 28px; color: var(--ink-s); letter-spacing: 6px; text-indent: 6px; }',
  X + ' .sg-house { font-size: var(--fs-l); color: var(--seal); } ' + X + ' .sg-ally { font-size: var(--fs-m); color: var(--ink-m); }',
  X + ' .sg-when { display: flex; align-items: center; gap: 6px; font-size: var(--fs-m); color: var(--ink-m); margin-top: 2px; } ' + X + ' .sg-when b { font-size: var(--fs-l); color: var(--ink-s); margin-right: -4px; } ' + X + ' .sg-when i { width: 4px; height: 4px; background: var(--ink-d); transform: rotate(45deg); }',
  X + ' .sg-gen { display: grid; gap: 8px; padding-bottom: 12px; border-bottom: 1px dashed var(--ink-d); animation: sgIn .5s ease-out both; animation-delay: calc(var(--i) * 70ms); }',
  X + ' .sg-gh { display: flex; align-items: baseline; gap: 8px; } ' + X + ' .sg-gh b { font-family: var(--f-14); font-size: var(--fs-l); color: #fff6dd; background: var(--seal); padding: 2px 8px 1px; border-radius: 2px; box-shadow: 1px 1px 0 #5e1612; }',
  X + ' .sg-gh span { margin-left: auto; font-size: var(--fs-s); color: var(--ink-m); } ' + X + ' .sg-now { font-style: normal; font-size: var(--fs-s); color: var(--seal); border: 1px solid var(--seal); padding: 0 4px; border-radius: 2px; }',
  X + ' .sg-peace, ' + X + ' .sg-carry p { font-size: var(--fs-m); color: var(--ink-m); line-height: 18px; } ' + X + ' .sg-carry { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 10px; align-items: center; }',
  X + ' .sg-lord { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 10px; align-items: center; } ' + X + ' .sg-lord.big { grid-template-columns: 76px minmax(0, 1fr); }',
  X + ' .sg-pf { display: grid; place-items: center; } ' + X + ' .sg-lt { display: grid; gap: 2px; min-width: 0; }',
  X + ' .sg-ln { font-size: var(--fs-l); line-height: 19px; color: var(--ink-s); } ' + X + ' .sg-ln small { font-size: var(--fs-m); color: var(--ink-m); }',
  X + ' .sg-ly { font-size: var(--fs-s); color: var(--ink-m); line-height: 14px; } ' + X + ' .sg-le { font-size: var(--fs-m); line-height: 17px; color: var(--ink-s); } ' + X + ' .sg-le.e-battle { color: var(--seal); } ' + X + ' .sg-le.e-live { color: #3f6b2a; }',
  X + ' .sg-lf { display: flex; flex-wrap: wrap; gap: 2px 10px; font-size: var(--fs-s); color: var(--ink-m); line-height: 14px; } ' + X + ' .sg-lf i { font-style: normal; color: var(--gild); margin-right: 4px; }',
  X + ' .sg-rows { display: grid; gap: 3px; margin: 0; } ' + X + ' .sg-rows > div { display: grid; grid-template-columns: 62px minmax(0, 1fr); gap: 8px; align-items: baseline; }',
  X + ' .sg-rows dt { font-size: var(--fs-s); color: var(--gild); text-align: right; } ' + X + ' .sg-rows dd { margin: 0; font-size: var(--fs-m); line-height: 17px; color: var(--ink-s); overflow-wrap: anywhere; }',
  X + ' .sg-rows .r-lost dd { color: #7c2a22; } ' + X + ' .sg-rows .r-leg dd { color: #8a5a00; }',
  X + ' .sg-line { margin-top: 2px; padding: 8px 10px; background: rgba(154, 116, 40, .12); border-left: 3px solid var(--seal); display: grid; gap: 2px; } ' + X + ' .sg-line i { font-style: normal; font-size: var(--fs-s); color: var(--seal); } ' + X + ' .sg-line q { font-size: var(--fs-m); line-height: 18px; color: var(--ink-s); quotes: none; }',
  X + ' .sg-sum { display: grid; gap: 8px; } ' + X + ' .sg-sum h4, ' + X + ' .sg-nowc h5 { font-size: var(--fs-m); color: var(--seal); text-align: center; letter-spacing: 2px; }',
  X + ' .sg-cells { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; } ' + X + ' .sg-cells span { display: grid; justify-items: center; gap: 1px; padding: 6px 2px; border: 1px solid rgba(133, 112, 79, .55); border-radius: 3px; background: rgba(255, 255, 255, .25); }',
  X + ' .sg-cells b { font-size: var(--fs-l); color: var(--ink-s); } ' + X + ' .sg-cells b small { font-size: var(--fs-s); color: var(--ink-m); margin-left: 1px; } ' + X + ' .sg-cells i { font-style: normal; font-size: var(--fs-s); color: var(--ink-m); }',
  X + ' .sg-old { font-size: var(--fs-m); color: var(--ink-s); line-height: 17px; } ' + X + ' .sg-old i { font-style: normal; font-size: var(--fs-s); color: var(--gild); margin-right: 6px; }',
  X + ' .sg-nowc.tight { gap: 4px; padding-top: 6px; } ' + X + ' .sg-nowc.tight .sg-ln { font-size: var(--fs-m); } ' + X + ' .sg-nowc { display: grid; gap: 6px; padding-top: 10px; border-top: 2px double var(--ink-d); } ' + X + ' .sg-dim { font-size: var(--fs-m); color: var(--ink-m); text-align: center; }',
  X + '.sg-cine .sg-gen { border-bottom: 0; } ' + X + '.sg-cine .sg-head { animation: sgIn .6s ease-out both; } ' + X + '.sg-cine .sg-gen > * { animation: sgIn .55s ease-out both; } ',
  [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return X + '.sg-cine .sg-gen > *:nth-child(' + n + ') { animation-delay: ' + (300 + n * 260) + 'ms; }'; }).join(' '),
  X + '.sg-compact .sg-in { padding: 10px 12px 12px; gap: 8px; } ' + X + ' .sg-head.tight { display: grid; grid-template-columns: auto minmax(0, 1fr); text-align: left; justify-items: start; gap: 10px; align-items: center; padding-bottom: 6px; }',
  X + ' .sg-head.tight h2 { font-size: var(--fs-l); line-height: 18px; letter-spacing: 3px; text-indent: 0; } ' + X + ' .sg-head.tight .sg-house { font-size: var(--fs-m); } ' + X + ' .sg-head.tight .sg-seal { margin: 0; padding: 2px; }',
  X + ' .sg-tl { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; } ' + X + ' .sg-tl li { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 8px; padding: 6px 0; border-bottom: 1px dashed rgba(133, 112, 79, .7); }',
  X + ' .sg-tl li > div { display: grid; gap: 1px; min-width: 0; } ' + X + ' .sg-tl b { font-size: var(--fs-m); color: var(--ink-s); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } ' + X + ' .sg-tl b i { font-style: normal; color: var(--seal); } ' + X + ' .sg-tl b small { color: var(--ink-m); font-size: var(--fs-s); }',
  X + ' .sg-tl small { font-size: var(--fs-s); color: var(--ink-m); line-height: 13px; } ' + X + ' .sg-tl em { font-style: normal; font-size: var(--fs-s); color: var(--gild); line-height: 13px; } ' + X + ' .sg-tl em s { display: inline-block; width: 3px; height: 3px; margin: 0 5px 2px; background: var(--ink-d); text-decoration: none; }',
  X + ' .sg-tl q { quotes: none; font-size: var(--fs-s); color: var(--ink-s); line-height: 13px; } ' + X + ' .sg-tl li.cur b i { background: var(--seal); color: #fff6dd; padding: 0 3px; }',
  X + '.sg-compact .sg-cells { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; } ' + X + '.sg-compact .sg-cells span { padding: 3px 1px; } ' + X + '.sg-compact .sg-cells b { font-size: var(--fs-m); } ' + X + '.sg-compact .sg-sum { gap: 5px; } ' + X + ' .sg-cut { text-align: left; font-size: var(--fs-s); }',
  X + ' .saga.calm *, ' + X + ' .saga.calm { animation: none !important; }',
  '@keyframes sgIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }',
  'html body #app#app .plinks:has(> .sagalk) { display: flex; } html body #app#app .plinks:has(> .sagalk) > .plk { flex: 1 1 0; min-width: 0; } html body #app#app .plinks > .plk.sagalk { flex: 0 0 56px; } html body #app#app .plk.sagalk b { color: #f3d58a; }',
  'html body #app#app .egconf .sgconf { margin-top: 6px; }'
].join('\n');
})();

;document.getElementById('firstLight').parts++;
