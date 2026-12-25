// 이야기 그림 한 장. 줄에 pic:'열쇠' (와 layer:{층:1}) 를 달면 그 줄에서 화면 가득 그 그림이 걸린다. 손은 story2.js 의 pic() · fx() · card()
//   그림은 둘 가운데 하나: DS.PIC[열쇠] = function (층) { return '<svg …>' } · assets/bl/st_열쇠.webp 와 그 위에 겹치는 st_열쇠_층.webp (빌드가 저절로 끼운다)
//   땅의 바탕 풍경은 이름이 정해져 있다: land_<땅 열쇠> (land_dawn … land_end) · 여는 장면 land_home · 엔딩 land_last · 갈림길 창 choice_3 · choice_13 · choice_24. 없으면 옛 풍경이 나온다
var DS = globalThis.DS = globalThis.DS || {};
DS.PIC = DS.PIC || {};
DS.storyPic = function (k, layer) {
  var f = k && DS.PIC[k], L = layer || {}, base = 'st-' + String(k || '').replace(/_/g, '-');
  if (f) return typeof f === 'function' ? f(L) : f;
  if (k && DS.SCENE6 && DS.SCENE6[k]) return '<div class="dr-pic dr-scene" data-scene="' + k + '" data-layer="' + Object.keys(L).map(function (n) { return n + ':' + (+L[n] || 0); }).join() + '"></div>';      // 장면 화가의 그림(scene6.js). 자리만 놓고 DS.picMount 가 크기에 맞춰 그린다
  if (!k || !DS.blHas(base)) return '';
  return [base].concat(Object.keys(L).filter(function (n) { return L[n]; }).map(function (n) { return base + '-' + n; })).filter(DS.blHas)
    .map(function (u) { return '<div class="dr-pic" style="background-image:var(--bl-' + u + ')"></div>'; }).join('');
};
// 자리만 놓인 장면 그림(.dr-scene)을 그 자리의 크기로 그려 넣는다
DS.picMount = function (host) {
  [].forEach.call(host.querySelectorAll('.dr-scene:empty'), function (e) {
    var L = {}; (e.dataset.layer || '').split(',').forEach(function (p) { p = p.split(':'); if (p[0]) L[p[0]] = +p[1]; });
    var c = DS.scenePic && DS.scenePic(e.dataset.scene, L, { w: e.clientWidth || 390, h: e.clientHeight || 625, still: !!(DS.ui.calm && DS.ui.calm()) });
    if (c) e.appendChild(c);
  });
};
DS.landPic = function (id) { var sc = DS.scn(id); return DS.storyPic('land_' + (id === 0 ? 'home' : id === 33 ? 'last' : sc ? sc.zone : '')); };
DS.PIC_SND = { shake: 'quakeHit', flash: 'holy' };      // fx 마다 딸려 나는 소리. 줄에 snd:'이름' 이 있으면 그것이 먼저
// 줄의 fx 를 그림이 걸린 자리(el)에 건다. still = 되돌려 볼 때 · 움직임 줄이기. mute = 소리는 부르는 쪽이 낸다 (drama.js)
DS.lineFx = function (el, l, still, mute) {
  var k = l && typeof l === 'object' && l.fx, n = k && (l.snd || DS.PIC_SND[k]);
  el.className = el.className.replace(/ ?dr-fx-\w+/g, '');
  if (k && (k === 'dark' || !still)) { void el.offsetWidth; el.classList.add('dr-fx-' + k); }
  if (still) return;
  if (k === 'hush' && DS.Audio.duck) DS.Audio.duck(36, 3200);
  if (n && !mute) DS.ui.A(n);
};
