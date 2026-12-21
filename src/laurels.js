// 승리 창에 방금 싸운 땅을 새긴다. 별과 보상은 원래 창이 적은 그대로 두고 그림만 한 번 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.showResult) return;
function landscape(s) {
  var cv = document.createElement('canvas'), g = cv.getContext('2d');
  if (!g || typeof Path2D === 'undefined') return;
  cv.width = 640; cv.height = 288; cv.className = 'victory-art'; cv.setAttribute('aria-hidden','true');
  g.scale(2,2);
  function path(d, col, edge, w) {
    var p = new Path2D(d);
    if (col) { g.fillStyle = col; g.fill(p); }
    if (edge) { g.lineWidth = w || 1; g.strokeStyle = edge; g.stroke(p); }
  }
  function grad(l, colors) {
    colors.forEach(function (c,i) { l.addColorStop(i/(colors.length-1), c); });
    return l;
  }
  function rect(col,x,y,w,h) { g.fillStyle=col; g.fillRect(x,y,w,h); }
  function disc(col,x,y,r) { g.fillStyle=col; g.beginPath(); g.arc(x,y,r,0,2*Math.PI); g.fill(); }
  var sea = s.zone === 'coast' || s.zone === 'isle', cold = s.theme === 'snow',
      dark = s.theme === 'nether' || s.zone === 'mire' || s.zone === 'spire',
      fire = s.layout === 'volcano' || s.zone === 'desert' || s.theme === 'desert';
  var sky = cold ? ['#12284b','#73b2d6','#f6fcff'] : dark ? ['#101730','#62457e','#f9bbac'] :
    sea ? ['#0f304b','#359ca6','#fff2bd'] : fire ? ['#431c3a','#d2503c','#ffca6a'] : ['#27345a','#bf6671','#ffdb91'];
  var ink = '#15182a', gold = grad(g.createLinearGradient(0,0,0,140),['#fff3c1','#ce9743','#fff8b8','#925031','#ffd694']);
  rect(grad(g.createLinearGradient(0,0,0,74),sky),0,0,320,144);
  disc(grad(g.createRadialGradient(56,55,9,56,55,60),['#ffedaeae','#ffc3864a','#ffa34700']),56,55,60);
  disc(cold || dark ? '#fdffff' : '#fff1b5',56,55,14);
  path('M0 29l26 4 19 1-10 2H0M36 50l21-1 10-3 26-1 3 6M12 56l18-3 18 2 27 1M233 37l25-6 28 2-20 3M272 22l34-3 14-5v10', '#ffdfba65');
  path('M13 27q4-1 6 2 1-4 6-5-4 2-5 7m9-12q3 0 4 2 1-3 4-4-3 2-4 6m-4 10q3 0 4 1 1-2 4-3-3 2-4 5', ink);
  path('M0 45l10 7 9-1 39 19 22-9 40 16H226l19-32 9 7 16-17 10 13 10-4 12 10 18-20V139H0Z', '#5a39587d');
  if (cold) path('M256 49l14-14 10 13-8-4-2 5-3-7ZM305 53l15-19v15l-4-3-3 4-1-3Z','#fbf9eea1');
  if (s.layout === 'volcano') {
    path('M0 74L14 63 25 37H39L60 66 74 88Z','#422138');
    path('M24 37H39L49 53 38 44 32 53 27 40 16 59M18 26l4 3-3-1M34 31l4-8-2 9M26 22l-2-4 3 2','#ffae55');
  }
  if (dark || cold) {
    for (var k=1;k<38;k++) disc('#fffae8b5',(k*89)%320,(k*k*23)%53,k%3*.28+.32);
    path('M31 13l13 8-4-4Z M254 21l9 6-4-4Z','#fff4bc');
  }
  path('M0 75l20-13 27 11 11 1 17 5 17-13 164 11 31-7 21-10 12 4V144H0Z', '#2b2843af');
  // 바닷가에는 배, 들판에는 방앗간이 보인다.
  if (sea) {
    rect('#28617a',0,79,320,45);
    path('M22 81H73L58 83H34M44 85H84L61 87M19 90H70L41 91M264 83H295L269 85','#ffedbcaa');
    path('M8 85l29 1-5 5H13ZM22 85V48h1v37M22 49l11 2-11 3',ink);
    path('M20 55L7 80l13 2ZM25 56v26l12-4Z','#ffe9ba');
  } else {
    path('M0 82l57-5 38 18 145-3 50-13 30-1v66H0Z','#342640b8');
    if (s.zone === 'windy' || s.id === 1) {
      path('M13 88l4-29-4 1 10-10 10 10-4-1 4 29M23 55L5 44l4-5 14 15 10-17 5 4-14 14 17 10-4 5-14-14-10 17-5-3Z',ink);
      rect('#ffcb71',21,67,3,5);
    } else if (s.layout !== 'volcano') path('M0 61L14 39l7 17 9-4 15 13 8-4 30 29H0Z','#322c45');
  }
  function tower(x,y,k) {
    g.save(); g.translate(x,y); g.scale(k,k);
    path('M-7 54V19l-2-2v-3h2L0-5l7 19h2v3l-2 2v35ZM-1-5v-9h1v9',ink);
    path('M0-13q6-3 16 1l-5 1 3 3Q5-10 0-8','#961f2f');
    path('M-7 14L0-5l-3 19M-7 19h4v24l-4 2','#b85a59');
    for (var i=-1;i<2;i++) rect('#ffd785',i*4-1,22,1.8,5);
    g.restore();
  }
  tower(269,58,.75); tower(302,50,.8); tower(285,37,1.1);
  for (var i=0;i<10;i++) rect(ink,261+i*5,76,3,6);
  rect(ink,261,80,48,13);
  path('M0 77l14 5 24 2 19 9 14-2 32 16 126-11 28-8 9-5 36 2 18-13v72H0Z',ink);
  for (i=0;i<15;i++) {
    var x=i*6, y=88+x*.27, h=(12+(i*17)%18)*(sea ? .39 : .9);
    g.save(); g.translate(x,y); g.scale(h/24,h/24);
    path('M0-24L-4-14l2-1-4 7 3-1-5 8h16L3-9l3 1-4-7 2 1Z',ink);
    g.restore();
  }
  rect(grad(g.createLinearGradient(0,86,0,144),['#0c111d00','#0c111d','#160d15']),0,83,320,61);
  // 가운데 큰 깃발을 별 아래에 걸고 금실 무늬를 좌우에 맞춘다.
  path('M78 0H242L226 102 160 137 94 102Z','#1108169c');
  path('M82 0H238L222 100 160 132 98 100Z',grad(g.createLinearGradient(82,0,238,0),
    ['#542035','#a6383c','#50112a','#3a1122','#651532','#9c2939','#4e1225']),gold,2);
  path('M87 0H233L218 97 160 127 102 97Z',null,'#edb36d',.8);
  path('M89 0L102 97 113 103 110 0M231 0L218 97 207 103 210 0','#2a0b1a60');
  for (i=0;i<2;i++) {
    g.save();
    if (i) { g.translate(320,0); g.scale(-1,1); }
    path('M79 46Q77 83 119 101',null,gold,1.5);
    for (var j=0;j<6;j++) {
      g.save();
      var t = .1+j*.155;
      g.translate(79-4*t+44*t*t,46+74*t-19*t*t); g.rotate(-1.18+t*.8);
      path('M0 0Q3-8 14-14Q13-4 0 0M0 0Q-4-9-17-13Q-15-3 0 0','#a46931');
      path('M0 0Q3-8 14-14M0 0Q-4-9-17-13','#ffdd8e');
      g.restore();
    }
    path('M79 50l-4-8 4-12 4 12Z',gold);
    g.restore();
  }
  // 금실 위에 빛이 비치는 자리
  for (i=0;i<2;i++) {
    x= i ? 224 : 96; y=i ? 21 : 83;
    path('M'+x+' '+(y-7)+'l1 6 4 1-4 1-1 6-1-6-4-1 4-1Z','#fff2b3');
  }
  return cv;
}

var css = [
  '.rhead{position:relative;isolation:isolate;justify-self:stretch;min-width:0;margin:0 -7px;gap:0;padding:6px 4px 8px;background:#191328;border-radius:7px;border:1px solid #b08754;box-shadow:0 2px 7px #0009}',
  '.rhead>.laurel{display:none}',
  '.rhead>.victory-art{position:absolute;z-index:0;inset:0;width:100%;height:100%;border-radius:inherit;pointer-events:none}',
  '.rhead .rn{position:relative;z-index:1;min-width:0;margin:3px 0 0}',
  '.rhead .rn>span{background:linear-gradient(90deg,#33182500,#130f1cde 15%,#130f1cde 85%,#33182500);box-shadow:none;color:#ffe4b1;word-break:keep-all;padding:4px 19px;font-size:13px}',
  '.rhead h2{font-size:min(39px,11vw);margin-top:0;filter:drop-shadow(0 2px 2px #160511)}',
  '.strl{margin:0;gap:4px 8px}',
  '.strl .strt{padding:2px 8px;background:#100d16b8;border:1px solid #ad834756;border-radius:12px;color:#e7d5b4}',
  '.rbody>.sec-h{margin:3px 0 0}',
  '.rbody>.rw{display:flex;flex-wrap:wrap;justify-content:center;align-items:start;gap:8px 4px;margin:0 0 4px}',
  '.rw .slot{min-width:0;flex:0 0 calc(25% - 3px);max-width:88px}',
  '.rw .slot .q{font-size:12px;white-space:nowrap;min-width:28px;text-align:center;padding:2px 4px}',
  '.rw .slot small{line-height:1.3;font-size:12px;overflow-wrap:anywhere}',
  '.rw .slot:not(.gr4):not(.gr5) small{color:#eadfcd}',
  '.rw .slot:has(.q) small{margin-top:7px}',
  '.rw .slot:first-child .q{color:#ffdb87}',
  '.rw .slot:first-child .box{--gc:#ecc360;--gd:#915c24}',
  '.rw .slot:first-child .q.long{font-size:10px;padding-inline:2px}'
];
// 수가 다 찰 때 테두리만 한 번 빛난다. 이 빛은 입력을 받지 않는다.
var glint = '@keyframes laurelsGlint{0%,100%{opacity:0;transform:scale(.2) rotate(-30deg)}40%{opacity:1;transform:scale(1) rotate(0)}}' +
  '@media(prefers-reduced-motion:no-preference){html:not(.calm) .result.laurels.sparkle .rw .slot::after{content:"";position:absolute;pointer-events:none;top:-4px;left:calc(50% + 13px);width:17px;height:19px;' +
  'background:linear-gradient(#ffdb7d,#fff,#ffe1a0);clip-path:polygon(50% 0,61% 37%,100% 50%,61% 63%,50% 100%,39% 63%,0 50%,39% 37%);opacity:0;animation:laurelsGlint .48s ease-out calc(.7s + var(--i,0)*.09s)}}';
// 보너스 알림이 초상 아래에서 별을 가린다. 이 창에서만 위 여백을 쓴다.
var toast = 'html body #app#app:has(.ov.res26:not(.ghost) .result.laurels) #s-game > #toast.over{top:max(4px,env(safe-area-inset-top,0px))!important;padding:5px 16px}';
var styled;
function decorate(box,s) {
  var head = box.querySelector('.rhead'), art = landscape(s);
  if (!head || !art) return;
  if (!styled) {
    var sheet = document.createElement('style');
    sheet.textContent = css.map(function (rule) { return 'html body #app#app#app .result.r26.laurels ' + rule; }).join('') + glint + toast;
    document.head.appendChild(sheet);
    styled = true;
  }
  box.classList.add('laurels');
  head.insertBefore(art,head.firstChild);
  if (!DS.fxFreeze && !DS.fxLite() && !DS.calmFx() && !(DS.G.view && DS.G.view.lowFx)) box.classList.add('sparkle');
  var q = box.querySelector('.rw .slot:first-child .q');
  if (q && q.textContent.length > 7) q.classList.add('long');
}
var show = DS.showResult;
DS.showResult = function (s,out,cb) {
  var r = show.apply(this,arguments);
  if (!s || s.pit || s.stand || DS.ART === 'pixel') return r;
  try {
    var boxes = document.querySelectorAll('.ov.res26:not(.ghost) .result.rsplit'), box = boxes[boxes.length - 1];
    if (box && box.classList.contains('r3s') && !box.classList.contains('laurels')) decorate(box,s);
  } catch (e) { if (DS.DEBUG) throw e; }
  return r;
};
})();
