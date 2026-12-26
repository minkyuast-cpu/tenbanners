// 이야기 그림 한 장. 줄에 pic:'열쇠' (와 layer:{층:1}) 를 달면 그 줄에서 화면 가득 그 그림이 걸린다. 손은 story2.js 의 pic() · fx() · card()
//   큰 그림 열일곱과 땅의 바탕은 장면 화가의 scene6.js 가 DS.PIC 에 스스로 건다. 그 밖의 그림은 둘 가운데 하나: DS.PIC[열쇠] = function (층) { return '<svg …>' } · assets/bl/st_열쇠.webp 와 그 위에 겹치는 st_열쇠_층.webp (빌드가 저절로 끼운다)
//   땅의 바탕 풍경은 이름이 정해져 있다: land_<땅 열쇠> (land_dawn … land_end) · 여는 장면 land_home · 엔딩 land_last · 갈림길 창 choice_3 · choice_13 · choice_24. 없으면 옛 풍경이 나온다
var DS = globalThis.DS = globalThis.DS || {};
DS.PIC = DS.PIC || {};
DS.storyPic = function (k, layer) {
  var f = k && DS.PIC[k], L = layer || {}, base = 'st-' + String(k || '').replace(/_/g, '-');
  if (f) return typeof f === 'function' ? f(L) : f;
  if (!k || !DS.blHas(base)) return '';
  return [base].concat(Object.keys(L).filter(function (n) { return L[n]; }).map(function (n) { return base + '-' + n; })).filter(DS.blHas)
    .map(function (u) { return '<div class="dr-pic" style="background-image:var(--bl-' + u + ')"></div>'; }).join('');
};
// 화마다 이야기가 선 곳: [그 줄부터 (줄에 든 글. 빈 글은 처음부터), 바탕, 층]. 적지 않은 화는 땅의 바탕을 쓴다. a 도입 · b 맺음. 글을 고치면 여기도 고친다 (h_story6 이 본다)
DS.LAND_CUE = {
  1: { a: [['', 'noon', { hole: 1 }]], b: [['', 'noon', { hole: 1 }]] },
  21: { a: [['', 'noon'], ['늑대네 밤의 나라였다', 'icewood']], b: [['', 'icewood'], ['얼음 숲은 따뜻한 비가 되었다', 'icewood', { rain: 1 }]] },
  22: { a: [['', 'hatrail']], b: [['', 'hatrail'], ['하늘에 걸렸던 모자들이', 'hatrail', { gone: 1 }]] },
  23: { a: [['', 'bigmarket']], b: [['', 'bigmarket'], ['온 시장이 한꺼번에 왁자해졌다', 'bigmarket', { lit: 1 }]] },
  24: { a: [['', 'end', { dark: 1 }], ['구름을 뚫고, 하늘을 뚫고', 'skyroad']], b: [['', 'skyroad'], ['백 층의 길이 한꺼번에 흘렀다', 'skyroad', { lit: 1 }]] },
  25: { a: [['', 'doorwood']], b: [['', 'doorwood'], ['마지막 소리까지 제 방을 찾았다', 'doorwood', { lit: 1 }]] },
  26: { a: [['', 'ribtown']], b: [['', 'ribtown'], ['불티 만 개가 온 사막에', 'ribtown', { bloom: 1 }]] },
  27: { a: [['', 'burn']], b: [['', 'burn'], ['재 밑에서 풀이 올라왔다', 'burn', { green: 1 }]] },
  28: { a: [['', 'icesea']], b: [['', 'icesea'], ['그리고 정말로 갈라져서', 'icesea', { melt: 1 }], ['온 하늘이 다른 밤으로 바뀌었다', 'end', { dark: 1 }], ['밤이 걷혔다', 'icesea', { melt: 1 }]] },
  29: { a: [['', 'sunland']], b: [['', 'sunland'], ['처음으로 밤이 왔다', 'sunland', { night: 1 }], ['해가 둥실 떠올랐다', 'noon']] },
  30: { a: [['', 'flood']], b: [['', 'flood'], ['마을의 창이 하나씩 켜졌다', 'flood', { lit: 1 }]] },
  31: { a: [['', 'end', { bare: 1 }]], b: [['', 'end', { bare: 1 }], ['아래층의 불이 꺼졌다', 'end', { dark: 1 }]] },
  32: { a: [['', 'end', { dark: 1 }], ['별 열 개가 한꺼번에 켜졌다', 'end', { bare: 1 }]], b: [['', 'end', { dark: 1 }], ['온 하늘이 붉어지고', 'end', { sun: 1 }]] }
};
// id 화의 바탕. upto: 여기까지 나온 줄들 (없으면 그 화의 처음)
DS.landPic = function (id, after, upto) {
  var sc = DS.scn(id), q = DS.LAND_CUE[id], at = null;
  if (q) q[after ? 'b' : 'a'].forEach(function (c) { if (!c[0] || (upto || []).some(function (l) { return String(l && l.t || l || '').indexOf(c[0]) >= 0; })) at = c; });
  return at ? DS.storyPic('land_' + at[1], at[2]) : DS.storyPic('land_' + (id === 0 ? 'home' : id === 33 ? 'last' : sc ? sc.zone : ''));
};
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
