// 첫 천마와 뒤를 이은 사람의 그림. 칸과 타격은 엔진이 정하고 여기서는 그 때와 자리만 읽는다.
(function () {
'use strict';
var DS = globalThis.DS, X = DS.skfx, G = DS.sk2 && DS.sk2.G;
if (!X || !G) return;
var A = DS.skyArt = {}, PI = Math.PI, TAU = PI*2, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max;
var ink = '#110c22', violet = '#9553ff', rose = '#ff345e', gold = '#ffba56', cream = '#fff3bf';
var smoke = ['#4c344c','#8f6867','#e6af83'], wisps = [], sigil, fault;
function cv(w, h) { var b = document.createElement('canvas'); b.width = w; b.height = h; return b; }
function arc(g, x, y, r, a, b, color, w) {
  g.beginPath(); g.arc(x, y, r, a, b); g.lineWidth = w; g.strokeStyle = color; g.stroke();
}
function gem(g, x, y, w, h, c) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x-w,y); g.lineTo(x,y-h); g.lineTo(x+w,y); g.lineTo(x,y+h); g.fill();
}
function boss(V) { var u = V.sim.sky.u; return u && V.vu[u.id]; }
A.move = function (id) { return id === 'sky_step' || id === 'sky_cut' || id === 'sky_grip'; };

// 저장 속 우리 편 동명이인의 옷이나 이름이 섞이지 않게 공개된 값만 쓴다.
function dress(h) {
  if (h.type && !h.tk && (h.merc || DS.keepsBody(h))) {
    return DS.personLook({type:h.type, g:h.grade, v:(h.v || 0)%4, wi:h.wi, wa:h.wa});
  }
  var base = DS.lookName(h.cls || 'cle', DS.tierOfL(h.L || 1), h.tk);
  return [DS.dressName(base,{ w:h.w, a:h.a, x:h.sx, v:h.v, wi:h.wi, wa:h.wa }),null];
}
function sprite(u, v, pose, step, flip) {
  var h = u.skyHero;
  if (v.skyWho !== h || !v.dn) {
    var d = dress(h);
    v.skyWho = h; v.dn = d[0]; v.skyPal = d[1];
  }
  return DS.spriteCanvas(v.dn,v.skyPal,{ hd:1, flip:flip, pose:pose, step:step });
}
// 후대 천마는 원래 차림에 밝은 가장자리만 한 번 얹는다.
var bodies = new WeakMap();
function mantle(src) {
  if (bodies.has(src)) return bodies.get(src);
  var b = cv(160,160), g = b.getContext('2d'), a = cv(160,160), q = a.getContext('2d');
  q.imageSmoothingEnabled = g.imageSmoothingEnabled = DS.ART !== 'pixel';
  q.drawImage(src,0,0,160,160);
  q.globalCompositeOperation = 'source-in';
  var col = q.createLinearGradient(0,0,32,160);
  col.addColorStop(0,cream); col.addColorStop(.48,'#ff9569'); col.addColorStop(.85,'#bc62ff');
  q.fillStyle = col; q.fillRect(0,0,160,160);
  g.drawImage(a,-3,0); g.drawImage(a,3,0); g.drawImage(a,0,-3); g.drawImage(a,0,2);
  g.drawImage(src,0,0,160,160);
  bodies.set(src,b);
  return b;
}
// 검은 해의 양쪽에서 피어오르는 불꽃. 열여섯 장만 돌려 쓰고 앞쪽 별은 따로 움직인다.
function corona(k) {
  if (wisps[k]) return wisps[k];
  var b = cv(144,120), g = b.getContext('2d'), t = k/16*TAU, i, j, s;
  g.scale(2,2); g.translate(36,45);
  G.soft(g,0,-8,36,ink,.93); G.soft(g,0,-3,32,'#100424',.98);
  G.glow(g,0,-14,36,violet,.58);
  for (i = 0; i < 16; i++) {
    s = i%2 ? 1 : -1;
    var x = s*(8 + 12*G.hs(i,9)), tip = s*(16 + 16*G.hs(i,5) + 2*sin(i+t)), y = -10 - 24*G.hs(i,8) - 4*sin(i+2*t);
    for (j = 0; j < 3; j++) {
      var w = s*(6-j*1.8), tx = tip-j*s*1.4, ty = y+j*2.8, curl = s*4*sin(t+i*3.1);
      g.fillStyle = j === 0 ? '#6d1dca' : j === 1 ? '#17082e' : i%4 < 2 ? '#b23786' : '#542198';
      g.beginPath(); g.moveTo(x-w, 10); g.bezierCurveTo(x-2*w,-6,tx+curl,ty+13,tx,ty);
      g.bezierCurveTo(tx-s,ty+9,x+2*w+curl,-5,x+w,8); g.quadraticCurveTo(x,11,x-w,10); g.fill();
    }
  }
  // 일식의 가는 금빛 가장자리를 어두운 땅에서도 남긴다.
  var m = g.createRadialGradient(0,-11,4,0,-11,21);
  m.addColorStop(0,'#080419'); m.addColorStop(.78,'#140528'); m.addColorStop(.96,'#6c1d68'); m.addColorStop(1,'#ff495d');
  g.fillStyle = m; g.beginPath(); g.arc(0,-11,21,0,TAU); g.fill();
  arc(g,0,-11,21,.15,TAU-.18,'#f66e80',.8);
  arc(g,0,-11,20.8,PI*1.02,PI*1.8,cream,1);
  arc(g,0,-11,23,PI*1.12,PI*1.47,gold,.7);
  arc(g,0,-11,23,PI*1.53,PI*1.88,gold,.7);
  G.flare(g,-12,-28,6+sin(t)*2,gold,.95,.22);
  G.pool(g,0,4,28,rose,.7);
  return (wisps[k] = b);
}
// 이천상은 등을 보인 채 두 손가락으로 하늘을 가른다. 비단, 팔, 머리채를 따로 그려
// 발을 디딜 때와 손을 들어 올릴 때 서로 다른 박자로 움직인다. 원화는 한 번만 굽는다.
var silk, founder, light, glint;
function weave() {
  var layers = {}, g, edge = '#e5faff', deep = '#050513', thread = '#ffdd83';
  function layer(name) {
    var b = layers[name] = cv(320,320);
    g = b.getContext('2d'); g.scale(2,2); g.lineJoin = g.lineCap = 'round';
  }
  function tone(x,y,x2,y2,colors) {
    var c = g.createLinearGradient(x,y,x2,y2);
    colors.forEach(function (v,i) { c.addColorStop(i/(colors.length-1),v); });
    return c;
  }
  function paint(d,fill,line,w) {
    var p = new Path2D(d);
    if (line) { g.strokeStyle=line; g.lineWidth=w || 1; g.stroke(p); }
    if (fill) { g.fillStyle=fill; g.fill(p); }
  }
  var cloth = ['#61709b','#20233e','#08091a','#171830','#050510'];
  var metal = ['#fffcc6','#ffcf63','#ba7023','#693213','#d99531','#fff598'];
  var skin = ['#f6fcff','#c6d2ec','#7b82a3','#49496a','#27233f'];
  layer('skirt');
  paint('M55 87 L99 86 Q105 126 124 146 L111 143 L114 150 L93 148 L91 156 L80 157 L77 148 L69 155 L54 154 L54 149 L27 151 Q34 146 37 140 L13 144 Q44 129 55 87Z',
    tone(26,120,112,145,cloth),'#96cafa',1.6);
  paint('M23 141 Q48 123 56 99 Q50 125 36 138 L44 133 L37 140Z M38 147 Q54 132 62 105 L52 138 L65 119 L54 143Z M70 150 L76 109 L79 130Z M81 148 L85 116 L88 149Z M89 108 Q94 132 109 144 L101 143Z','#343753');
  paint('M26 139 Q44 128 51 111 M39 147 Q51 143 55 137 M46 145 L52 145 M117 142 L105 133 M92 148 L90 152 L82 153 M108 138 L115 142',null,'#be832d',1.4);
  paint('M48 131 Q65 110 64 94 Q71 120 53 138 L58 125Z M82 111 L80 152 L86 149Z M53 146 L69 121 L62 147Z M39 147 L44 134 L40 138Z','#0b0a17');
  paint('M98 100 L103 125 L98 121 L99 129 L95 116Z M89 109 L93 131 L93 119Z','#484765');
  layer('back');
  paint('M69 42 L89 39 L98 45 L110 45 L120 62 L107 72 L98 99 L56 102 L46 80 L37 69 Q41 59 50 56 L63 52Z',tone(82,47,96,96,['#392446','#0a0b19','#201723','#080713']),edge,2.4);
  // 어깨에 두른 운룡문. 뿔과 수염 끝에는 역광이 닿고 등허리 쪽 비늘은 먹에 잠긴다.
  paint('M40 67 Q79 57 95 43 L108 45 L112 61 Q94 88 66 91 L45 82Z',tone(102,46,84,95,['#feed96','#a66d26','#51331e','#161224']));
  paint('M92 51 Q102 52 102 63 Q109 60 106 48 L111 56 Q116 72 92 76 L83 86 L86 78 L75 82 Q89 74 86 70 L79 74 L84 60Z M95 48 L99 58 L88 55 L95 60 L90 65 L78 65Z','#201527');
  paint('M47 75 Q50 90 76 85 C107 80 89 67 99 61 Q111 54 100 45 Q117 48 108 63 C98 71 109 78 91 85 Q66 96 47 75Z',tone(54,81,114,58,metal));
  g.save(); g.translate(0,6);
  paint('M94 66 L86 63 L91 67 L84 66 L89 71 L82 73 L84 76 L75 80 L76 74 L80 72 L76 69 L82 69 L83 63 L79 59 L86 61 L86 54 L90 58 L89 49 L95 58 L101 52 L97 60 L101 58Z',tone(79,58,97,71,metal),deep,1.4);
  paint('M85 64 L92 63 L88 67Z M76 76 L84 71 L80 76Z M99 67 L106 61 L103 68 L100 71 L105 69 L101 74 L96 77 L99 73 L95 74Z M95 81 L95 78 L90 82 L89 80 L84 85 L89 84Z','#311a1b');
  paint('M87 65 L90 64 L88 66Z M103 48 L109 53 L109 48Z M98 66 L104 59 L100 65Z','#fffac4');
  paint('M80 73 C94 76 95 80 107 72 M78 76 C81 86 74 84 67 81 M94 60 Q103 46 93 45 ',null,thread,1);
  g.restore();
  paint('M45 80 Q78 105 106 75 M75 87 Q87 92 101 77 M87 83 Q96 87 99 74',null,thread,.96);
  paint('M78 77 L86 72 L83 76 L89 75 L84 79 L89 78 L82 82 L81 79 L74 81Z','#ffca56',deep,1);
  paint('M84 74 L87 73 L85 75Z M75 79 L80 77 L79 79Z','#fff28c');
  paint('M52 90 Q75 100 100 87 L99 95 Q85 101 48 100Z','#100e1c');
  paint('M55 94 Q76 101 99 91 M87 97 L91 96 L94 105 L91 102 L89 109Z',null,'#ce8429',1.4);
  // 왼팔은 허리 뒤에 접고 손가락 마디가 소매 위로 걸친다.
  paint('M46 59 Q29 68 34 83 L29 95 Q26 107 47 112 L63 124 L78 95 Q65 89 56 91 L49 82Z',tone(32,75,59,112,cloth),'#9cbbf2',1.7);
  paint('M35 71 L46 60 Q48 79 62 91 L53 89 L59 94 L43 90 L39 85 L45 88Z',tone(38,67,54,95,metal));
  paint('M34 78 L46 82 L40 74 L52 83 L46 81 L49 86 L44 85 L53 90 L39 85 L40 88 L34 87Z M35 96 Q49 87 72 95 Q48 97 47 110 L39 102 L47 100Z','#08091a');
  paint('M63 93 Q54 104 54 116 L68 131 Q64 110 80 96 Q70 91 63 93Z',tone(54,97,73,103,cloth),deep,2);
  paint('M58 113 Q58 100 66 95 M32 93 Q29 99 36 102',null,'#7584a5');
  paint('M71 98 L78 95 Q82 93 87 98 L90 102 L88 105 L89 108 L86 110 Q84 115 78 112 L73 109 L74 103 L71 102Z',tone(75,95,84,114,skin),deep,2);
  paint('M73 98 L80 98 L84 102 L80 102 L76 99 M75 103 L80 102 L87 105 M74 106 Q79 105 86 109 M75 109 L82 112',null,'#28223c',1.1);
  paint('M75 97 L80 96 L83 98 M76 104 L79 104 M76 107 L78 107',null,'#fff6e6');
  layer('arm');
  // 손목이 먼저 일어서고 넓은 소매는 팔꿈치 아래로 흘러내린다.
  paint('M103 42 L110 26 L111 16 L109 11 L110 8 L112 9 L114 12 L114 3 L116 1 L117 10 L119 2 L121 3 L120 12 L122 11 L123 13 L119 20 L118 26 L120 34 L115 43Z',tone(109,20,119,22,skin),'#c9e9ff',1.4);
  paint('M117 11 L117 3 L118 3 L119 7Z M111 13 L115 16 L116 24 L113 19Z M117 12 L120 11 L118 14 L119 15 L116 18 L117 15 L115 13Z M116 24 L117 33 L111 35Z','#444362');
  paint('M111 12 L115 15 M112 20 L109 29 M116 4 L116 9',null,'#fff');
  paint('M96 49 Q103 42 104 31 Q114 24 121 31 C124 51 140 56 151 70 L140 69 L145 78 Q137 84 138 102 L130 97 L132 115 Q110 112 103 92 L98 80 L104 74 L106 62Z',tone(101,46,143,35,cloth),edge,2);
  paint('M106 34 Q112 27 119 32 Q123 49 134 58 Q116 46 106 34Z',tone(109,32,125,47,skin));
  paint('M105 38 C126 43 128 58 145 67 L135 64 L140 75 L125 61 Q135 82 130 100 L119 82 L122 106 Q111 99 109 82 L113 86 Q116 64 105 38Z',deep);
  paint('M112 46 Q127 55 130 65 L120 56 L126 77Z M133 64 L141 72 L136 73 L137 86Z M110 89 L119 101 L117 94 L130 111Z','#242440');
  paint('M97 47 L103 40 L108 43 L117 72 L111 65 L112 73 L105 77 L102 62Z',tone(97,56,116,49,metal),deep,1.9);
  paint('M102 47 L108 49 L108 54 L104 50 L106 56 L111 56 L113 63 L108 60 L111 66 L107 72Z M101 43 L105 42 L105 45Z','#533419');
  paint('M104 33 L110 30 L119 31 M121 34 Q127 53 143 61 M99 46 L103 43 M108 46 L111 51',null,'#fff8dc',1.2);
  paint('M112 67 L118 71 L116 65 L122 74 L121 79 L116 75 L117 82 L115 86 L114 76Z M124 88 L126 82 L129 100 L122 94 L126 94Z','#89602f');
  paint('M118 70 L120 73 L119 75Z M115 84 L117 79 L116 88Z M109 93 Q115 107 129 110 L124 105 L128 106 L130 112 Q117 110 109 93Z',thread);
  paint('M114 55 L117 61 L115 60 L118 64 M129 60 Q134 69 134 80 L136 79 M117 92 Q117 102 124 105',null,'#6c7191',.8);
  layer('locks');
  // 고정된 정수리에서 서로 다른 굵기로 갈라져 바람을 타는 머리카락.
  paint('M75 44 C45 53 46 20 19 43 C37 23 46 41 55 41 Q31 28 22 59 C30 43 39 39 50 46 Q63 54 75 44Z M85 38 Q87 49 109 56 L101 56 Q109 61 112 78 C102 61 91 71 79 51Z',deep,'#c0e3ff',1.2);
  paint('M68 42 C47 63 29 57 3 47 Q10 57 32 61 L15 62 Q22 65 42 64 C31 70 14 71 3 69 Q7 74 23 76 L11 82 Q27 80 36 78 C15 88 27 99 4 100 Q14 106 33 95 C57 80 64 96 81 68 L76 84 Q92 76 92 51Z',tone(24,55,41,94,['#6578a4','#151835','#050513','#1a1c33','#050512']),edge,1.8);
  paint('M6 50 Q29 63 57 50 Q31 67 6 50 M7 71 Q33 75 51 63 Q32 78 7 71 M11 101 C23 101 29 83 47 81 Q37 82 28 94Z M43 89 Q69 81 78 64 Q70 83 43 89Z','#9fb8e5');
  paint('M61 61 C43 73 33 66 21 84 Q34 71 55 72 C41 78 33 87 36 104 C34 87 58 84 68 79 L57 91 Q75 80 85 58Z',deep);
  paint('M73 28 Q79 30 86 45 C76 56 84 69 71 84 L74 74 C61 95 27 89 22 116 C26 90 49 87 52 78 L35 83 Q61 65 73 28Z',deep,'#373f69',1.1);
  paint('M76 35 Q69 68 43 78 C56 73 68 70 76 55Z M76 56 C67 85 38 84 28 101 Q37 91 55 86 L45 94 Q71 83 76 56Z','#272d52');
  paint('M70 45 C56 75 40 66 21 78 M42 83 Q74 75 74 49 M55 91 Q79 81 80 64 M21 94 Q23 82 38 78 M93 50 Q108 56 108 63',null,'#7f94c8',.8);
  layer('crown');
  paint('M60 56 Q65 49 60 43 Q57 40 65 32 Q76 15 88 26 Q100 36 96 46 L95 51 Q96 53 102 55 Q97 57 94 55 Q98 60 97 64 Q85 58 85 53 L75 61 L77 57 Q65 67 53 69 Q67 66 68 51Z',tone(65,27,88,60,['#7d94bb','#191934','#050514','#04040c','#191932']), '#ddf7ff',1.7);
  paint('M79 23 Q65 29 63 43 L63 37 L59 44 Q58 37 68 30Z M84 24 Q95 34 94 45 L92 41 Q92 53 101 59 Q94 58 92 51Z M81 25 Q76 31 78 44 L80 36 L81 39 L84 26Z','#f5fcff');
  paint('M80 24 Q70 29 68 48 L70 42 L68 53 L73 45 L71 50 Q74 31 80 24 M84 26 L89 41 L89 34 L92 44 L91 33Z M87 48 Q89 56 95 60 Q87 57 85 54Z','#8395c3');
  paint('M76 29 Q57 43 67 58 L63 55 Q55 45 65 35 L63 42Z M85 27 Q93 49 77 66 L78 59 Q72 71 52 76 L59 70 L61 61 L71 44 L70 59 L77 48 L73 56 Q85 43 85 27Z',deep);
  paint('M89 33 Q94 45 83 55 M65 45 Q64 52 70 55 M60 59 Q51 40 68 29 M82 51 Q69 69 50 72',null,'#92aada',.85);
  return layers;
}
// 160칸 좌표계. 어깨는 제자리에 두고 손끝에서만 하늘빛이 맺힌다.
function sovereign(g,t,lift) {
  var p = silk || (silk=weave()), a = .48*(1-lift), wind = sin(t*3.1);
  g.save(); g.imageSmoothingEnabled=true;
  function sway(b,x,y,r) {
    g.save(); g.translate(x,y); g.rotate(r); g.drawImage(b,-x,-y,160,160); g.restore();
  }
  sway(p.skirt,78,91,.043*sin(t*3.1-.9));
  g.drawImage(p.back,0,0,160,160);
  g.save(); g.translate(102,51); g.rotate(a);

  if (lift>.5) {
    g.save(); g.globalAlpha *= (lift-.5)*1.85;
    g.drawImage(azure(),1,-65,30,33);
    g.restore();
    gem(g,15,-51,.9,7,'#ffffff');
    gem(g,15,-51,8,.65,'#f8ffff');
  }
  g.drawImage(p.arm,-102,-51,160,160);
  g.restore();
  sway(p.locks,78,44,.152+.091*wind+.038*sin(t*5));
  g.drawImage(p.crown,0,0,160,160);
  g.restore();
}
function azure() {
  if (light) return light;
  light=cv(256,256);
  var g=light.getContext('2d'), a=g.createRadialGradient(128,128,0,128,128,128);
  a.addColorStop(0,'#fff'); a.addColorStop(.27,'#c5faff'); a.addColorStop(.54,'#579efdde');
  a.addColorStop(.77,'#2947bf80'); a.addColorStop(1,'#10155300');
  g.fillStyle=a; g.fillRect(0,0,256,256);
  return light;
}
// 자비를 베푸는 순간, 검은 해를 등지고 한 번 들어 올린 손을 함성이 끝날 때까지 유지한다.
A.audience = function (g,t) {
  var q = G.io(min(1,t/.72));
  g.save(); g.imageSmoothingEnabled=true;
  g.drawImage(azure(),-187,-258,374,298);
  g.globalAlpha=.35+.65*q;
  g.drawImage(azure(),-69,-231,230,159);
  for (var i=0; i<22; i++) {
    var f=(i*.73+t*.21)%1;
    g.globalAlpha=sin(f*PI)*.78;
    gem(g,cos(i*29)*(80+f*71)+sin(f*5)*11,-12-214*f,i%4 ? .75 : 1.4,2+i%4,'#cafaff');
  }
  g.globalAlpha=1; g.translate(-105,-202); g.scale(1.31,1.31);
  sovereign(g,t,q); g.restore();
};
A.effigy = function (u) {
  if (u.skyHero) return mantle(sprite(u,{},'',0,true));
  if (!founder) {
    founder=cv(160,160); sovereign(founder.getContext('2d'),0,1);
  }
  return founder;
};
A.portrait = function (u) {
  var c = cv(200,200), g = c.getContext('2d');
  if (u.skyHero) {
    g.drawImage(corona(6),-28,0,256,213);
    g.drawImage(A.effigy(u),18,21,164,164);
  } else {
    g.drawImage(azure(),-24,-35,256,260);
    g.translate(-33,13); g.scale(1.59,1.59); sovereign(g,.38,1);
    var fade = g.createLinearGradient(0,97,0,117);
    fade.addColorStop(0,'#0000'); fade.addColorStop(1,'#000');
    g.globalCompositeOperation='destination-out'; g.fillStyle=fade; g.fillRect(0,97,160,63);
  }
  return c;
};

function footSeal() {
  if (sigil) return sigil;
  sigil = cv(208,208);
  var g = sigil.getContext('2d'), i;
  g.translate(104,104);
  g.fillStyle = '#0e0417b8'; g.beginPath(); g.arc(0,0,93,0,TAU); g.fill();
  arc(g,0,0,92,0,TAU,'#43082f',10); arc(g,0,0,92,0,TAU,rose,5); arc(g,0,0,88,0,TAU,cream,2);
  arc(g,0,0,71,0,TAU,'#c757bd',3);
  for (i=0; i<12; i++) {
    g.rotate(PI/6);
    gem(g,0,-86,i%3 ? 4 : 9,i%3 ? 8 : 17,ink);
    gem(g,0,-86,i%3 ? 2 : 6,i%3 ? 6 : 13,i%3 ? '#ed9bef' : gold);
    if (!(i%3)) gem(g,0,-86,2,8,cream);
    arc(g,0,0,79,.1,.42,'#ffc277',2);
  }
  return sigil;
}
function stamp(V, v) {
  var p = v.skyStep;
  v.skyStep = null;
  if (!p || v.u.dead || !V.onScreen(p.x,p.y)) return;
  var a = v.skyDust || (v.skyDust=[]);
  p.start = V.gclk; p.x = p.x*16+8; p.y = p.y*16+22;
  a.push(p); if (a.length > 4) a.shift();
  var s = V.screenOf(v.x,v.y);
  if (s.x < 0 || s.x > V.W || s.y < V.inset.top || s.y > V.H - V.inset.bottom) return;
  if (!V.calmN) V.shake = max(V.shake,p.dash ? .25 : .115);
  if (!p.dash) V.sfx('step');
}
A.walk = function (V, v, e) {
  // 배속이 빨라 먼저 온 걸음이 채 끝나지 않았어도 그 칸의 자국은 남긴다.
  if (v.skyStep) stamp(V,v);
  v.skyStep = { x:e.x+.5, y:e.y+.5, dash:!!e.dash, seed:e.x*31+e.y };
};
function tracks(V, g, v) {
  var a = v.skyDust;
  for (var i = a ? a.length-1 : -1; i >= 0; i--) {
    var p = a[i], f = (V.gclk-p.start)/.84, k = G.out(f), r = p.dash ? 50 : 37;
    if (f >= 1) { a.splice(i,1); continue; }
    var x = p.x, y = p.y, fade = 1-f;
    G.crack(g,x,y-3,r*.8, p.seed,fade,rose);
    G.ring(g,x,y,17+k*r,rose,fade*.96,{w:2*fade+.6});
    if (!V.lite) G.ring(g,x,y,13+G.out(f*.84)*r*.86,violet,fade*.8,{w:1});
    if (!V.calmN) {
      for (var s = -1; s <= 1; s+=2) {
        g.save(); g.translate(x+s*(20+16*k),y+2); g.scale(.67,.56);
        G.dust(g,0,0,f,p.seed+s,.8*fade,false,smoke); g.restore();
      }
      if (!V.lite) G.debris(g,x,y,f,p.seed,'#cf956a',{n:6,r:r,h:10,s:1.6,dark:'#321731'});
    }
  }
}
A.ground = function (V, g) {
  var v = boss(V);
  if (!v) return;
  if (v.skyStep && v.t >= .88) stamp(V,v);
  tracks(V,g,v);
  if (v.dying >= 0 || !V.onScreen(v.x,v.y)) return;
  var x = v.x*16+8, y = v.y*16+20, t = G.t(V,V.time);
  g.save(); g.globalAlpha = v.alpha;
  G.soft(g,x,y,48,'#150325',.96,.62);
  G.pool(g,x,y-4,33,rose,.65);
  g.translate(x,y); g.scale(1,.45); g.rotate(t*.57);
  g.imageSmoothingEnabled = true; g.drawImage(footSeal(),-25,-25,50,50);
  g.restore();
};
A.body = function (V, g, v, x, foot, dx, dy, death) {
  var u = v.u, still = V.calmN, t = G.t(V,V.time), face = u.face < 0, cast = u.casting;
  var move = !still && v.t < 1 && !v.skid && death < 0, lean = 0, rise = 0;
  var pose = death >= 0 ? '' : v.lunge ? 'atk' : cast || v.cast ? 'cast' : v.hit ? 'hit' : '';
  var step = move && !pose ? 1+(((v.tx+v.ty)|0)&1) : 0;
  if (!still && death < 0) {
    rise = move ? 3*sin(v.t*PI) : .45*sin(t*3);
    if (cast && A.move(cast.sk)) {
      var f = 1-cast.t/cast.dur;
      if (cast.sk === 'sky_step') rise += 7*G.io(f*1.6)*(1-G.io((f-.92)/.08));
      else lean = (face ? 1 : -1)*.12*G.io(f*2);
    }
    if (v.skp) { rise -= v.skp.oy; dx += v.skp.ox; }
  }
  var first = !u.skyHero, size = first ? 46 : 38, h = size*(death > .36 ? 1-(death-.36)*.9 : 1);
  g.save(); g.globalAlpha = v.alpha; g.translate(x,foot-12);
  g.imageSmoothingEnabled = false;
  var gap = u.skyOpen > V.sim.t;
  if (gap) g.globalAlpha *= .28;
  if (first) g.drawImage(azure(),-35,-51,70,68);
  else g.drawImage(corona(V.lite ? 0 : (t*12|0)%16),-36,-45,72,60);
  if (!V.lite) G.embers(g,0,9,62,46,t,9,first ? '#ccf7ff' : '#ffc77d',11,.98);
  if (gap) g.globalAlpha = v.alpha;
  g.save(); g.translate(dx,12+dy-rise); g.rotate(lean);
  g.imageSmoothingEnabled = DS.ART !== 'pixel';
  var flash = !still && (v.flash>0 || death>0);
  if (first) {
    var idle = .24+.08*sin(t*2);
    var power = cast ? G.io(1-cast.t/cast.dur) : v.cast ? 1-G.io(v.cast.t) : 0;
    var lift = still ? 1 : death>=0 ? 0 : idle+(1-idle)*power;
    g.translate(-size/2,-h); g.scale(size/160,h/160);
    var wind = V.lite ? 0 : t;
    if (flash) {
      // 피격 색은 그 순간의 소매와 머리카락 안에만 남긴다.
      if (!glint) glint=cv(160,160).getContext('2d');
      glint.clearRect(0,0,160,160);
      sovereign(glint,wind,lift);
      glint.globalCompositeOperation='source-atop'; glint.fillStyle='#fff3bf77';
      glint.fillRect(0,0,160,160); glint.globalCompositeOperation='source-over';
      g.drawImage(glint.canvas,0,0);
    } else sovereign(g,wind,lift);
  } else {
    var src = sprite(u,v,DS.ART === 'new' ? pose : '',step,face);
    g.drawImage(mantle(src),-size/2,-h,size,h);
    if (flash) {
      g.globalAlpha *= death>0 ? .45 : .48;
      g.drawImage(DS.spriteCanvas(v.dn,v.skyPal,{ hd:1, flip:face, pose:pose, step:step, tint:cream }),-size/2,-h,size,h);
    }
  }
  g.restore();
  // 두 가닥 앞자락은 발만 감아 얼굴과 양옆 칸을 가리지 않는다.
  g.scale(1,.37);
  arc(g,0,14,19,.18,PI-.1,ink,4);
  arc(g,0,14,19,.18,PI-.1,'#dc3b8a',2.2);
  arc(g,0,14,19,.42,PI-.46,cream,.9);
  var b = 1.57+1.22*sin(t*2);
  G.flare(g,cos(b)*19,14+sin(b)*19,6,rose,.95,.1);
  g.restore();
};

// 화면 배율과 관계없이 읽을 수 있는 이름판. 지도 표지, 작은 지도, 다른 가주의 말과 자리를 나눈다.
function plate(V,v,gen,wins) {
  var h = v.u.skyHero, p = v.skyPlate, dp = V.dpr || 1;
  if (p && p.who === h && p.gen === gen && p.wins === wins && p.dp === dp && p.lux === DS.LUX) return p;
  var name = h ? h.name + (h.own ? ' ('+h.own+')' : '') : '이천상';
  var title = gen+'대 천마', count = wins+'승', font = DS.cvFont(12), small = DS.cvFont(10);
  var b = cv(1,1), g = b.getContext('2d');
  g.font = font;
  var titleW = g.measureText(title).width, nameW = g.measureText(name).width;
  g.font = small;
  var countW = g.measureText(count).width, row = titleW+12+countW;
  var r = Math.ceil(min(202,max(row+24,nameW+20))/2), w = r*2, H = 42;
  b.width = Math.ceil((w+24)*dp); b.height = Math.ceil(H*dp);
  g.scale(dp,dp); g.translate(r+12,0);
  var fade = g.createLinearGradient(0,0,0,36);
  fade.addColorStop(0,'#591538'); fade.addColorStop(.46,'#330f28'); fade.addColorStop(.52,'#190f26'); fade.addColorStop(1,'#100a1a');
  g.beginPath(); g.moveTo(-r-7,1); g.lineTo(r+7,1); g.lineTo(r-2,10); g.lineTo(r-2,31);
  g.lineTo(r-8,37); g.lineTo(8,37); g.lineTo(0,41); g.lineTo(-8,37); g.lineTo(8-r,37);
  g.lineTo(2-r,31); g.lineTo(2-r,10); g.closePath();
  g.lineWidth = 2; g.strokeStyle = ink; g.stroke(); g.fillStyle = fade; g.fill();
  g.lineWidth = .8; g.strokeStyle = '#e48356'; g.stroke();
  g.fillStyle = '#ffde91'; g.fillRect(3-r,1,w-6,1);
  for (var s=-1; s<=1; s+=2) {
    gem(g,s*(r-2),11,4,7,'#71243f');
    gem(g,s*(r-2),11,2.5,5,gold); gem(g,s*(r-2),11,1,3,cream);
  }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.save(); g.scale(min(1,(w-24)/row),1);
  g.font = font; g.fillStyle = cream; g.fillText(title,(titleW-row)/2,11);
  gem(g,titleW-row/2+6,11,1.7,2.5,'#ff704c');
  g.font = small; g.fillStyle = '#ffb68f'; g.fillText(count,(row-countW)/2,11);
  g.restore();
  g.font = font; g.fillStyle = '#fff6ef'; g.fillText(name,0,25,w-18);
  return (v.skyPlate={ who:h, gen:gen, wins:wins, dp:dp, lux:DS.LUX, img:b, w:w, h:H, name:name });
}
A.tag = function (V,g,boxes,R) {
  var v = boss(V); if (!v || v.dying >= 0 || v.u.dead) return;
  var pos = V.screenOf(v.x,v.y), k = V.k, u = v.u, S = V.sim.sky, state = S.state;
  var top = V.inset.top+2, bot = V.H-V.inset.bottom-2;
  if (pos.x < -10*k || pos.x > V.W+10*k || pos.y < top-11*k || pos.y > bot+19*k) return;
  var p = plate(V,v,state.gen,state.wins || 0);
  var ward = u.aggro, left = u.skyOpen - V.sim.t;
  var secs = max(0,Math.ceil(S.until - V.sim.t)), locked = u.hp <= DS.skyField.floor(u);
  var cast = u.casting, danger = cast && A.move(cast.sk), w = p.w, r = w/2, h = p.h + (danger || ward ? 15 : 0);
  // 위로 쏘는 기술과 군림보의 피해 칸을 가리지 않게 이름판을 옮긴다.
  var sq = V.sim.sq, step = danger && cast.sk === 'sky_step';
  for (var j=0; sq && !step && j<sq.length; j++) step = sq[j].u === u && sq[j].sk === 'sky_step';
  var up = danger && !step && cast.c && cast.c[1] < u.y;
  var x = max(r+10,min(V.W-r-10, pos.x)), y = pos.y - k*(step ? 65 : 30) - h - 1;
  if (pos.y - k*30 - h < top || up && pos.y + k*24 + h + 4 <= bot) y = pos.y + k*(step ? 65 : 24) + 4;
  y = max(top,min(bot-h,y));
  for (var i=0; i<R.length; i+=4) {
    if (x+r < R[i] || x-r > R[i+2] || y+h < R[i+1] || y > R[i+3]) continue;
    if (R[i] > w+13) x = R[i]-r-4;
    else if (R[i+2]+w+13 < V.W) x = R[i+2]+r+4;
    else y = max(top,min(bot-h,R[i+1]-h-4));
  }
  x = Math.round(x); y = Math.round(y);
  g.save(); g.translate(x,y); g.globalAlpha = v.alpha;
  g.drawImage(p.img,-r-12,0,w+24,p.h);
  var hp = G.u01(u.hp/max(1,u.mhp)), bw = w-22, bx = -bw/2;
  if (v.hpL == null || hp >= v.hpL) { v.hpL = hp; v.hpHit = V.time; }
  else if (V.time - v.hpHit > .3) v.hpL = max(hp,v.hpL-(V.time-v.hpLt)*.8);
  v.hpLt = V.time;
  g.fillStyle = '#371627'; g.fillRect(bx,32,bw,4);
  g.fillStyle = cream; g.fillRect(bx,32,bw*v.hpL,3);
  g.fillStyle = rose; g.fillRect(bx,32,bw*hp,3); g.fillStyle = '#ff9b71'; g.fillRect(bx,32,bw*hp,1);
  if (u.aggro) { g.fillStyle = gold; g.fillRect(bx,36,bw*G.u01(u.gauge/100),1); }
  if (u.buffs && u.buffs.shd) { g.fillStyle = '#c4eaff'; g.fillRect(bx,31,bw*G.u01(u.buffs.shd.p/u.mhp),1); }
  if (ward && !(left > 0)) {
    var mark = Math.round(bx + bw * DS.skyField.floor(u) / u.mhp);
    g.fillStyle = '#dbb0ff'; g.fillRect(mark-1,31,2,5);
  }
  if (V.fbPips) V.fbPips(g,u,v,bx,0,bw,V.time);
  if (danger) {
    g.fillStyle = '#210a1c'; g.fillRect(bx,39,bw,16);
    g.fillStyle = '#902839'; g.fillRect(bx,39,bw*G.u01(1-cast.t/cast.dur),16);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = DS.cvFont(10); g.fillStyle = cream;
    g.fillText(DS.SKILLS[cast.sk].name+'  '+(Math.ceil(cast.t*10)/10).toFixed(1)+'초',0,47,bw-3);
    boxes.push(x,y+47,w);
  } else if (ward) {
    g.fillStyle = '#181126'; g.fillRect(bx,39,bw,16);
    if (left > 0) { g.fillStyle = '#186457'; g.fillRect(bx,39,bw*G.u01(left/DS.skyField.GAP),16); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = DS.cvFont(10);
    g.fillStyle = left > 0 ? '#defff5' : '#edccff';
    var label = left > 0 ? '빈틈 '+(Math.ceil(left*10)/10).toFixed(1)+'초' : locked ? '비켜서 반격' : '호신강기';
    g.fillText(label, -15,47,bw-33);
    g.fillStyle = secs <= 10 ? '#ffb296' : cream;
    g.fillText(secs+'초',bw/2-15,47,27);
    boxes.push(x,y+47,w);
  }
  g.restore();
  boxes.push(x,y+9,w+12,x,y+25,w,x,y+34,bw);
};

// 맞는 칸을 그대로 찍고 가장자리만 잇는다. 시전이 끊기면 엔진에서 예고를 거둘 때 함께 걷힌다.
function boundary(tiles) {
  var m = {}, i, x, y, a = new Path2D(), b = new Path2D();
  for (i=0; i<tiles.length; i++) m[tiles[i]] = 1;
  for (i=0; i<tiles.length; i++) {
    var l = tiles[i][0], t = tiles[i][1];
    x = l*16; y = t*16; a.rect(x+.4,y+.4,15.2,15.2);
    if (!m[l+','+(t-1)]) { b.moveTo(x,y); b.lineTo(x+16,y); }
    if (!m[l+','+(t+1)]) { b.moveTo(x,y+16); b.lineTo(x+16,y+16); }
    if (!m[(l-1)+','+t]) { b.moveTo(x,y); b.lineTo(x,y+16); }
    if (!m[(l+1)+','+t]) { b.moveTo(x+16,y); b.lineTo(x+16,y+16); }
  }
  return { fill:a, edge:b };
}
function shade(g, area, f) {
  g.save();
  g.fillStyle = '#70052b'; g.globalAlpha = .32+.33*f; g.fill(area.fill);
  g.fillStyle = '#fa264e'; g.globalAlpha = .22+.17*f; g.fill(area.fill);
  g.lineCap = 'square'; g.lineWidth = 2.3; g.strokeStyle = '#440d32'; g.globalAlpha = 1; g.stroke(area.edge);
  g.lineWidth = 1; g.strokeStyle = f>.76 ? cream : '#ff9658'; g.stroke(area.edge);
  g.restore();
}
function lane(tiles,x,y) {
  var t = tiles[0], ax = t[0]*16+8-x, ay = t[1]*16+8-y;
  return { angle:Math.abs(ax)>Math.abs(ay) ? (ax<0 ? PI : 0) : (ay<0 ? -PI/2 : PI/2), len:tiles.length*8 };
}
A.warn = function (V,g,T) {
  var v = boss(V), c = v && v.u.casting;
  if (!c || T.uid !== v.u.id || !A.move(c.sk) || !T.tiles.length || typeof Path2D==='undefined') return false;
  var f = G.u01(1-c.t/c.dur), x = v.x*16+8, y = v.y*16+8, i, a, s;
  var field = T.sky || (T.sky = boundary(T.tiles));
  T.t = f*T.dur;
  shade(g,field,f);
  var t = G.t(V,f);
  g.save(); g.clip(field.fill);
  if (c.sk === 'sky_cut') {
    var way = lane(T.tiles,x,y);
    g.translate(x,y); g.rotate(way.angle);
    g.fillStyle = '#ffb168';
    for (i=0; i<way.len; i+=16) {
      var z = 16+i+(t*48)%16;
      g.beginPath(); g.moveTo(z-5,-9); g.lineTo(z+2,0); g.lineTo(z-5,9); g.lineTo(z-2,9);
      g.lineTo(z+5,0); g.lineTo(z-2,-9); g.fill();
    }
    G.streak(g,16,0,16+f*way.len,0,2.1,rose,.95);
  } else {
    var grip = c.sk === 'sky_grip', r = grip ? 32 : 56;
    if (grip) {
      x = c.c[0]*16+8; y = c.c[1]*16+8;
      v.skyAim = { x:c.c[0], y:c.c[1], tiles:T.tiles };
    }
    G.soft(g,x,y,r,ink,.92);
    G.ring(g,x,y,r*(1-f)+3,grip ? violet : rose,.85,{w:1.5,sq:1});
    for (i=0; i<8; i++) {
      a = i*PI/4+t*2; s = r*(.74+.18*sin(t*6));
      var b = a+.82, d = grip ? 4 : 14;
      G.streak(g,x+cos(a)*s,y+sin(a)*s,x+cos(b)*d,y+sin(b)*d,1.5,grip ? violet : gold,.88);
    }
    if (grip) { G.flare(g,x,y,7+4*f,violet,1,PI/4); G.ring(g,x,y,9,gold,.9,{w:1,sq:1}); }
  }
  g.restore(); return true;
};

// 천마군림보. 두 발로 금을 벌리고 마지막 한 발에 하늘에서 정수리로 번개가 꽂힌다.
// 갈라진 자국은 모든 박자가 같은 그림을 공유한다. 세 번째 박자가 끝나면 빛과 흙만 남는다.
function fissures() {
  if (fault) return fault;
  fault = cv(288,288);
  var g = fault.getContext('2d');
  g.scale(2,2); g.translate(72,72);
  G.soft(g,0,0,72,'#140719',1);
  for (var i=0; i<18; i++) {
    g.rotate(TAU/18);
    g.beginPath(); g.moveTo(0,0);
    for (var j=1; j<=8; j++) {
      var x = 7*j, y = (G.hs(i,j)-.5)*j*1.6;
      g.lineTo(x,y);
      if (j===3 || j===6) { g.lineTo(x+6,y+5); g.lineTo(x+9,y+5); g.moveTo(x,y); }
    }
    g.lineJoin = 'bevel'; g.strokeStyle = '#200c23'; g.lineWidth = 4.3; g.stroke();
    g.strokeStyle = '#ff3651'; g.lineWidth = 1.9; g.stroke();
    g.strokeStyle = '#fff592'; g.lineWidth = .78; g.stroke();
  }
  return fault;
}
X.kind('skyFloor',{ L:0, ink:true, draw:function (g,p,f,t,V,x,y) {
  var hit = p.i, k = G.out(p.t/.35), r = 20+hit*6 + k*(19+hit*7), a = 1-f*f;
  g.save();
  if (!p.area && typeof Path2D !== 'undefined') p.area = boundary(p.tiles);
  if (p.area && !hit && p.t < .9 && V.skSeq[p.qid]) shade(g,p.area,1);
  if (p.area) g.clip(p.area.fill);
  g.globalAlpha = .88*a;
  g.drawImage(fissures(),x-r,y-r,2*r,2*r);
  G.pool(g,x,y,r,hit===2 ? gold : rose,.62*a);
  g.restore();
  if (!V.calmN) {
    for (var i=0; i<(hit===2 ? 2 : 1); i++) {
      var q = G.u01((p.t-i*.14)/.53);
      if (q>0 && q<1) G.ring(g,x,y,10+G.out(q)*(52-i*10),i ? gold : rose,1-q,{sq:1,w:4.6*(1-q)+1});
    }
  }
} });
function thunder(g,V,x,y,f,t) {
  var h = max(110,y-V.cam.y+18), a = 1-G.io(f), k = G.out(f*6);
  if (a<=0) return;
  g.save();
  g.translate(x,y);
  g.globalAlpha = a;
  G.pillar(g,0,0,52,h,rose,.95);
  var w = (7+15*k)*(1-f*.9);
  g.fillStyle = '#200826'; g.beginPath();
  g.moveTo(-w*.4,0); g.lineTo(-w*1.8,-h); g.lineTo(w*1.7,-h); g.lineTo(w*.48,0); g.fill();
  for (var s=-1; s<=1; s+=2) {
    var z = s*w;
    G.streak(g,z*1.6,-h,z*.35,0,w*.45,violet,.9);
    G.bolt(g,z*2.2,-h,0,-3,rose,.9,7+s+(t*12|0),{jit:12,segs:14,w:2,fork:V.lite ? 0 : 2});
  }
  G.beam(g,0,-h,0,0,4*a,gold,.96,t);
  for (var i=0; i<G.n(V,5); i++) {
    var yy = -((f*3+i*.21)%1)*h;
    g.save(); g.translate(0,yy); g.rotate(sin(i*3.5)*.24);
    G.slash(g,0,0,i*2,18+i*3,(f*2+i*.22)%1,i%2 ? rose : gold,{sq:.3,w:.2,arc:5.5,tail:.6});
    g.restore();
  }
  g.restore();
}
X.kind('skyImpact',{ L:1, ink:true, draw:function (g,p,f,t,V,x,y) {
  var last = p.i===2, side = p.i ? 1 : -1, q = G.u01(p.t/(last ? .86 : .52)), a = 1-q, r = last ? 72 : 48;
  if (V.calmN) { G.ring(g,x,y+5,r*G.out(f*2),gold,1-f,{w:2}); return; }
  if (last) thunder(g,V,x,y+9,q,p.t);
  else if (q<1) {
    G.slash(g,x,y+4,-PI*.5,50,q,p.i ? violet : rose,{arc:4.4,w:.24,sq:.72,dir:side,tail:.7});
    G.bolt(g,x+side*38,y-56,x-side*6,y+7,p.i ? violet : rose,a,p.i+13,{w:2.1,jit:7,fork:1});
  }
  if (a>0) {
    G.hit(g,x-side*(last ? 0 : 7),y+9,r*.75,q,last ? gold : rose,p.i);
    G.sparks(g,x,y+8,q,p.i+4,gold,{r:r,n:G.n(V,last ? 34 : 17),grav:24,len:11});
    G.debris(g,x,y+9,q,p.i,'#ea9873',{n:G.n(V,last ? 22 : 8),r:r,h:r*.6,s:last ? 3.8 : 2.5,dark:ink});
  }
  var n = G.n(V,last ? 8 : 4);
  for (var i=0; i<n; i++) {
    var an = TAU*(i+.25)/n, d = r*(.32+.44*G.out(f*2));
    g.save(); g.translate(x+cos(an)*d,y+sin(an)*d*.68+9); g.scale(.76,.73);
    G.dust(g,0,0,f,i+5,.69*(1-f)*(1-f),false,smoke); g.restore();
  }
} });
X.reg('sky_step',{tier:6, own:1, beat:function(c,i,last) {
  if (!c.on && !c.V.fbHear(c.tiles)) return;
  c.fx('skyFloor',{x:c.ux,y:c.uy,i:i,tiles:c.tiles,qid:c.qid,dur:last ? 1.85 : i ? .65 : 1});
  c.fx('skyImpact',{x:c.ux,y:c.uy,i:i,dur:last ? 1.65 : .74});
  c.shake(last ? .54 : .26).flash(last ? cream : rose,last ? .1 : .045).sfx(last ? 'meteorHit' : 'quakeHit');
  if (last) {
    c.wash(rose,.08,.55,true);
    if (c.on && !c.calm) c.V.hitStop(.08);
  } else if (!c.calm) c.pose('hop',i ? .5 : .4,i ? 10 : 6,0,0);
} });

// 월식참. 날의 양쪽 끝이 두 칸 폭으로 펼쳐지고 지나간 길에는 어두운 칼금이 남는다.
X.kind('skyMoon',{ L:1, ink:true, draw:function (g,p,f,t,V,x,y) {
  var d = p.way.len, q = G.out(f*3.8), tip = 16+q*d, a = 1-f;
  g.save(); g.translate(x,y); g.rotate(p.way.angle);
  g.globalAlpha = a;
  G.soft(g,16+d*.5,0,d*.8,ink,.85,.36);
  gem(g,(tip+9)/2,0,(tip-9)/2,7,'#190a2a');
  G.streak(g,5,0,tip,0,2.4,rose,.92);
  G.streak(g,tip,-2,10,2,.98,gold,.9);
  G.sparks(g,tip,0,f,52,gold,{n:G.n(V,16),r:26,up:0});
  if (!V.calmN) {
    for (var i=0; i<G.n(V,12); i++) {
      var off = (G.hs(i,5)-.5)*25, b = 16+d*G.hs(i,6)*q;
      G.streak(g,b-8,off*.9,b,off,.87,i%3 ? rose : cream,a);
    }
    g.translate(tip-17,0);
    g.fillStyle = ink; g.beginPath(); g.arc(0,0,18,-1.36,1.36);
    g.quadraticCurveTo(19,0,3.8,-17.6); g.fill();
    arc(g,0,0,18,-1.31,1.31,rose,2);
    arc(g,0,0,18.5,-1.1,1.1,cream,.9);
    G.flare(g,18,0,16,gold,a,.3);
  }
  g.restore();
} });
X.reg('sky_cut',{tier:5, own:1, cast:function(c) {
  if (!c.tiles.length) return;
  var w = lane(c.tiles,c.ux*16+8,c.uy*16+8);
  c.fx('skyMoon',{x:c.ux,y:c.uy,way:w,dur:.76});
  c.shake(.22).sfx('slash').sfx('whirl');
} });

// 흑풍장. 땅에 뚫린 검은 눈에서 천마 쪽으로 바람 세 줄기가 감기며 되돌아온다.
X.kind('skyWind',{ L:1, ink:true, draw:function (g,p,f,t,V,x,y) {
  var a = 1-f, q = G.out(f*1.8), r = 34-27*q, dx = p.bx-x, dy = p.by-y;
  g.save(); g.globalAlpha = 1-f*f;
  G.soft(g,x,y,49,'#08031d',.93); G.glow(g,x,y,r+14,violet,.68);
  g.fillStyle = '#0b0522'; g.beginPath(); g.arc(x,y,r*.7,0,TAU); g.fill();
  G.ring(g,x,y,r*.7,violet,.9,{w:1.5,sq:1});
  if (!V.calmN) {
    for (var i=0; i<3; i++) {
      G.slash(g,x,y,i*TAU/3+2*f,r+8,f,i ? violet : rose,{ arc:3.1,w:.3,tail:.35,stay:.1 });
      var z = -sin(PI*q)*(i-1)*.34;
      G.streak(g,x,y,x+dx*q-dy*z,y+dy*q+dx*z,2.6,i ? violet : rose,a);
    }
    G.sparks(g,x,y,q,42,'#c385ff',{n:G.n(V,18),r:27,grav:2});
  }
  G.flare(g,x,y,16*a,cream,.98,.3);
  g.restore();
} });
X.reg('sky_grip',{tier:5, own:1, cast:function(c) {
  var aim = c.v && c.v.skyAim;
  if (!aim || aim.tiles !== c.tiles) aim = {x:c.cx,y:c.cy};
  c.fx('skyWind',{x:aim.x,y:aim.y,bx:c.ux*16+8,by:c.uy*16+8,dur:.84});
  c.sfx('whirl').shake(.18).flash(violet,.04);
} });
})();
