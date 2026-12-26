// 전민 戰民, 열 가문의 시대 — 2.6.0 연출 (무대)
//   ① 여는 장면의 무대 (DS.stagePrologue): 한낮의 전민동 → 말풍선 → 마을로 스민다. 조작 안내(전장 메모)는 이야기에서 빼 코치 표시로.
//   ② 엔딩의 무대 (DS.stageEnding): 검게 가라앉고(싸움 화면 · HUD 가 걷힌다) 해가 8초 남짓 떠오른다. 줄은 가운데 하나씩. 「1」 줄은 말풍선, 먼저 간 이름은 한 사람씩, 마지막 줄은 잠깐 머문다.
//   ③ 깃대 (DS.poleOpen): 마을 한가운데의 깃대. 대마다 새긴 이름, 이름을 누르면 그 사람의 카드, 「추모한다」 (보기만 — 규칙은 없다). 20번 전에는 「마을 깃대」.
//   ④ 성당의 의식 (DS.riteVeil): 전멸 뒤의 추도 · 후계는 싸움터가 아니라 성당에서 — 어둑한 바탕과 촛불.
//   줄을 넘기는 창은 game.js 의 story() 그대로다 (opt.stage). 조용한 시험(G.quiet) · 움직임 줄이기는 모두 바로.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, $ = U.$, $$ = U.$$;
function A(n) { try { U.A(n); } catch (x) {} }
function quick() { return !!G.quiet || !!(U.calm && U.calm()); }
function sg() { return document.getElementById('s-game'); }
function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

// ───────── 줄의 갈래 (글이 아니라 꼴로 가른다): nar 지문 · hero 맹주 · chat 단톡방(선대) · memo 전장 메모 · talk 그 밖의 사람 ─────────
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

// ───────── 그림: 엔딩의 해돋이 — p(0~1)가 8초 남짓 오른다. 밤하늘이 걷히고 해가 능선 뒤에서 뜨고 열 깃발에 빛이 든다 ─────────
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

// ───────── 말풍선 기록: 무대의 단톡방 줄은 앞의 말이 위에 남는다 ─────────
function logOf(o) { var lg = $('.stg-log', o); if (!lg) { lg = el('<div class="stg-log" aria-hidden="true"></div>'); var sh = $('.sheet', o), bx = $('.story-box', o); sh.insertBefore(lg, bx); } return lg; }
function bubble(k, who, text) { return '<div class="sbub k-' + k + '">' + (who ? '<b class="mh">' + esc(who) + '</b>' : '') + '<span class="mt">' + esc(text) + '</span></div>'; }
function chatty(k) { return k === 'chat' || k === 'hero' || k === 'talk'; }
function fillLog(o, lines, i, max) {
  var out = [], j = i - 1; while (j >= 0 && chatty(kindOf(lines[j])) && out.length < (max || 3)) { var rl = DS.storyText(lines[j]); out.unshift(bubble(kindOf(lines[j]), rl ? rl.w : '', rl ? rl.t : '')); j--; }
  logOf(o).innerHTML = chatty(kindOf(lines[i])) ? out.join('') : '';
}

// ───────── ① 여는 장면 ─────────
// lines: 여는 글 그대로 (ui.js 가 넘긴다). 전장 메모 줄은 여기서 빼 코치 표시로 띄운다. 한낮의 전민동 위로 지문과 말풍선이 뜨고, 그림이 걸린 줄에서는 위쪽에 그 그림이 걸린다.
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
// 조작 안내: 조이스틱 코치(joystick.js)가 먼저 「여기를 누른 채 끌면 이동」을 밝히고, 그다음 마을 위쪽 출구를 밝힌다. 코치가 뜰 수 없으면(창이 열려 있다 등) 예전처럼 글 상자로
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

// ───────── HUD 걷기 · 장막 (엔딩 · 성당) ─────────
// #stgkeep: 싸움 화면과 HUD 를 덮는 장막. 엔딩에서는 해돋이 그림을 지닌 채 기록 · 다음 세대 · 위업 창 뒤에 남고, 들판으로 돌아갈 때(DS.stageClear — game.js enterZone · startScenario) 걷힌다.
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

// ───────── ② 엔딩 ─────────
// 「1」 줄: 글 끝의 「…」(답장)를 말풍선으로 떼어 낸다. 줄에 chat: 1 을 달았거나 글에 「1」이 있고 따옴표로 끝날 때
function oneOf(l, text) {
  var tag = !!(l && typeof l === 'object' && l.chat); if (!tag && !(/「1」/.test(text) && /」\s*$/.test(text))) return null;
  var m = /^([\s\S]*?)\s*「([^「」]*)」\s*$/.exec(text); if (!m || !m[2] || /^1$/.test(m[2])) return tag ? { nar: '', re: text } : null;
  return { nar: m[1], re: m[2], cut: m[1].length };
}
// 엔딩의 i 번째 줄 뒤에 걸 것: 그 줄의 그림 · 장면을 끊은 어둠(fx dark 부터 다음 그림까지) · 마지막 줄은 바로 앞의 그림을 그대로 · 없으면 null (엔딩의 풍경)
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

// ───────── ④ 성당의 의식: 어둑한 바탕 + 촛불 (전멸 뒤 — game.js onLose) ─────────
// DS.riteVeil(true, { solid }) 로 켜고 DS.stageClear() 로 끈다. 마을에 들어선 뒤에 켜면 성당 앞마당이 어둑하게 비친다.
DS.riteVeil = function (on, o) {
  if (!on) { DS.stageClear(); return null; }
  var fl = ''; for (var i = 0; i < 9; i++) fl += '<i class="cdl" style="--i:' + i + ';--x:' + [8, 19, 31, 43, 50, 57, 69, 81, 92][i] + '%;--h:' + [18, 30, 14, 26, 36, 22, 16, 32, 20][i] + 'px"><u></u></i>';
  for (i = 0; i < 8; i++) fl += '<i class="emb" style="--i:' + i + ';--x:' + [12, 24, 37, 46, 55, 66, 78, 90][i] + '%"></i>';
  var k = keepEl('rite' + (o && o.solid ? ' solid' : ''), '<div class="rv-fx" aria-hidden="true">' + fl + '</div>' + (o && o.label ? '<p class="rv-at">' + esc(o.label) + '</p>' : ''));
  var host = sg(); if (host) host.classList.add('rite-on');
  if (k) { if (quick()) k.classList.add('on', 'now'); else requestAnimationFrame(function () { k.classList.add('on'); }); }
  return k;
};
// 검은 장막 한 번: 가라앉고(ms) → mid() → 걷힌다. 조용한 시험이면 곧바로
DS.stageFade = function (mid, ms) {
  var host = sg(); if (quick() || !host) { mid(); return; }
  var c = el('<div class="stg-cut"></div>'); host.appendChild(c);
  requestAnimationFrame(function () { c.classList.add('on'); });
  setTimeout(function () { try { mid(); } finally { requestAnimationFrame(function () { c.classList.remove('on'); }); setTimeout(function () { c.remove(); }, (ms || 420) + 80); } }, (ms || 420) + 30);
};

// ───────── ③ 깃대 ─────────
// 전민동 한가운데의 깃대. 20번 전에는 「마을 깃대」, 그 뒤로는 「맹세의 깃대」 (합일할 수 있다). 맹주가 들고 떨어진 「무늬 없는 깃발」과는 다른 것이다.
DS.poleInfo = function (s) {
  var named = !!(s && (s.crest || (s.cleared && s.cleared[20])));
  return named ? { key: 'pole', name: '맹세의 깃대', sub: '맨 끝 줄은 늘 비어 있다. 다음 사람 자리다', where: '깃대에 새긴 이름' } : { key: 'old', name: '마을 깃대', sub: '함께 싸운 사람의 이름을 새긴다', where: '깃대에 새긴 이름' };
};
function PP(s) { return (s && s.lin && s.lin.P) || {}; }
function pName(s, p) { return p ? p.ttl || (p.gv && DS.snName ? DS.snName(p.sn, p.n) : p.n) || '' : ''; }      // 읽기만 (DS.linName 은 사람 줄을 맞춰 고친다)
// 대마다 새긴 이름: [{ g, head(그 대의 맹주 이름 · 떠났으면 그 사람도 names 에), cur(지금 대), names: [{ n, nk, role, at, why, lw, k, b, L, gr, cls, type, pid, head }] }]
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
  // 옛 명단에서 이미 밀려난 사람도 추모한다. 같은 대장이나 전사 기록을 두 번 세지 않는다.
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
// 깃대 그림 (마을 지도 위): 두 칸 높이의 깃대와 깃발, 이름마다 리본 하나 (열둘까지). 20번 전에는 해진 깃발
var V = DS.View && DS.View.prototype;
// 고급 차림: 3D 로 렌더한 깃대와 천 (tools/blender/world_b4.py). 그림의 틀은 가로세로 3칸, 발밑이 위에서 90%. 이름 하나에 리본 하나인 것은 같다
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
