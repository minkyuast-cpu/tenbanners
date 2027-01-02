
var DS = globalThis.DS = globalThis.DS || {};
DS.landmark = (function () {
'use strict';
var drawings = {
  haemil:['#443678','#ffd999','M0 22V14H5V9H11V20H13V8H19V19L26 13L33 18V11H38V16H41V5H47V22H50V26H0','M7 12H9V16H7ZM15 10H17V13H15ZM24 18H29V23H24ZM35 13H37V15H35ZM43 8H45V11H43Z'],
  dawn:['#395c9a','#ffd998','M0 18H5Q16 -9 27 18H23Q16 -1 8 18H25Q36 -10 47 18H43Q36 -2 28 18H50V21H40V25H36V21H14V25H10V21H0Z','M0 17H50V18H0ZM19 22H31V23H19Z'],
  windy:['#544580','#ffcb8f','M0 26V22H16L21 13L15 10L24 7V1H26V7L35 10L29 13L34 22H50V26Z','M18 10H32V11H18ZM24 14L22 22H19ZM26 14L28 22H31Z'],
  stone:['#53637e','#ffeccf','M0 24L13 9L18 13L28 2L38 15L42 12L50 24Z','M19 12L28 2L35 11L29 8L26 12L25 8ZM7 16L13 9L18 13L13 12Z'],
  coast:['#246781','#ffeaca','M5 25L21 20H34L42 25M22 21L24 7H28L30 21M21 8L26 3L31 8Z','M24 8H28V11H24ZM23 14H29V17H23ZM29 9L48 5V13Z'],
  isle:['#246595','#fff4be','M6 18H45L38 24H13Z M24 2H26V19H24','M22 4L8 16H22ZM28 6V16H41ZM10 20H42L40 21H12Z'],
  desert:['#61374d','#ffe397','M0 26V21Q10 14 21 21L24 9H45L49 23H50V26Z','M22 8H47V10H22ZM26 12H29V20H26ZM33 12H36V22H33ZM40 12H43V20H40ZM3 21Q10 15 20 21Q10 18 3 23Z'],
  mire:['#0a3646','#95f6e1','M0 20H9V9H41V20H50V22H38V25H12V22H0ZM6 9L25 3L44 9Z','M13 11H18V15H13ZM32 11H37V15H32ZM22 12H28V20H22ZM2 20H47V21H2ZM15 23H25V24H15ZM29 23H35V24H29Z'],
  spire:['#483351','#ffdea3','M0 24V17L17 12V6L25 1L33 6V12L50 17V24ZM17 24H33V26H17Z','M25 5A5 5 0 1 1 24.99 5M24 6V11H29V9H26V6ZM5 17H13V19H5ZM37 17H45V19H37ZM23 18H27V24H23Z'],
  ash:['#713553','#ffe59e','M0 21H50V26H0ZM4 13H46V18H4ZM8 6H10V22H8ZM40 6H42V22H40Z','M4 15Q25 -7 46 15Q25 -2 4 17ZM2 14H48V16H2ZM8 21H30V22H8ZM24 24H43V25H24Z'],
  end:['#752e48','#ffe9b1','M0 24L13 15L22 20L29 13L24 9L33 7L34 0L35 7L44 9L39 13L46 23L50 25V26H0Z','M24 9H44L39 12H29ZM34 13L40 23H35ZM34 13L33 22H29ZM13 12H15V16H13Z'],
  beyond:['#16345e','#cbffff','M0 24L10 15L14 17L28 9L41 19L44 17L50 22V26H0Z','M5 20L10 15L14 17L28 9L35 14L28 12L24 15L23 14L14 19L10 17ZM25 10L27 1H29L31 10H29L28 5L27 10ZM24 4H32V5H24ZM23 7H33V8H23Z'],
  starfall:['#182235','#ffc378','M0 25L7 11L11 15L17 5L22 20L38 12L42 17L47 7L50 15V26H0Z','M26 0L28 5L37 9L33 10V13L41 16L36 17V21H40V24H13V21H17V17L12 16L20 13V10L16 9L25 5ZM22 10V13H31V10ZM21 17V21H24V17ZM28 17V21H31V17ZM5 2H10V7H5Z']
};
return function (id) {
  var a = drawings[id];
  if (!a) return '';
  return '<svg aria-hidden="true" class="mz-sky" viewBox="0 0 50 26" preserveAspectRatio="none" style="background:linear-gradient(' + a[0] + ', ' + a[1] + 'aa 82%,transparent)"><path fill="#101524" d="' + a[2] + '"/><path fill="' + a[1] + '" d="' + a[3] + '"/></svg>';
};
})();


(function () {
  'use strict';
  if (typeof document === 'undefined' || !document.head || document.getElementById('dawn-title')) return;
  function image(w, h, body) {
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' + body + '</svg>') + '")';
  }

  var wing = '<path fill="#f8d693" d="M0 5H15V7H24V9H31V12H25V11H16V9H8V7H0ZM10 11H18V13H30V15H20V14H14V13H10ZM21 16H31V18H25V17H21Z"/>';
  var crest = image(84, 24, wing + '<g transform="translate(84 0) scale(-1 1)">' + wing + '</g>' +
    '<path fill="#ffefba" d="M30 4h3v3h3v2h3V5h2V1h2v4h2v4h3V7h3V4h3v5h-2v5h-2v3H34v-3h-2V9h-2Z"/>' +
    '<path fill="#cc894e" d="M33 11h3v2h12v-2h3v4h-2v2H35v-2h-2ZM34 19h16v2H34Z"/>' +
    '<path fill="#633449" d="M41 7h2v2h2v5h-2v2h-2v-2h-2V9h2Z"/><path fill="#5ffbe2" d="M41 9h2v4h-2Z"/>');

  var sky = '<defs><linearGradient id="veil" x2="0" y2="1"><stop stop-color="#448cff" stop-opacity="0"/><stop offset=".64" stop-color="#3aa4ff" stop-opacity=".3"/><stop offset=".94" stop-color="#39ffda" stop-opacity=".74"/><stop offset="1" stop-color="#3eb9cb" stop-opacity="0"/></linearGradient></defs>';
  var i, j, x, y, a, h, s = 232;
  function r() { s = (s * 25173 + 13849) % 65536; return s / 65536; }
  for (j = 0; j < 2; j++) {
    sky += '<g fill="url(#veil)" transform="skewX(-9)" opacity="' + (j ? '.73' : '.34') + '">';
    for (i = 0; i < 240; i++) {
      x = i * 2;
      y = Math.round(193 + 29*Math.sin(x*.016 + j) + 18*Math.sin(x*.024 + j*2) - 34*j);
      h = Math.round(78 + r()*45 + 25*Math.sin(x*.044));
      a = (.45 + .55*r()) * (.65 + .33*Math.cos(x*.042));
      sky += '<rect x="' + x + '" y="' + (y-h) + '" width="2.2" height="' + h + '" opacity="' + a.toFixed(2) + '"/>';
    }
    sky += '</g>';
  }
  var stars = '';
  for (i = 0; i < 138; i++) {
    x = Math.round(r()*390); y = Math.round(r()*232);
    stars += 'M' + x + ' ' + y + (i%13 ? 'h1v1h-1Z' : 'h1v2h2v1h-2v2h-1v-2h-2v-1h2Z');
  }
  sky += '<path fill="#dcfcff" opacity=".76" d="' + stars + '"/>';
  var skyImage = image(390, 250, sky);

  var lamp = image(32,32,
    '<defs><radialGradient id="fire"><stop stop-color="#ffca45"/><stop offset=".34" stop-color="#ff973a" stop-opacity=".55"/><stop offset="1" stop-color="#ff8430" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="16" cy="16" r="16" fill="url(#fire)"/>' +
    '<path fill="#fa6625" d="M12 9h8v1h2v7h-1v4H11v-4h-1v-7h2Z"/>' +
    '<path fill="#ffbc43" d="M13 9h6v2h2v4h-1v5h-8v-5h-1v-4h2Z"/>' +
    '<path fill="#fff5a1" d="M12 10h8v1h-8Zm1 3h6v7h-6Z"/>' +
    '<path fill="#fffdf3" d="M15 14h2v2h1v4h-4v-4h1Z"/>' +
    '<path fill="#b44126" d="M12 20h8v2h-8Z"/><path fill="#ffd766" d="M14 20h4v1h-4Zm1 3h2v2h-2Z"/>');
  var style = document.createElement('style');
  style.id = 'dawn-title';
  style.textContent =
    '#s-title .title-top{position:relative}' +
    '#s-title.tsc .tsc-cv{filter:saturate(1.32) brightness(1.28)}' +
    '#s-title.tsc .tsc-bg:before{content:"";position:absolute;z-index:1;inset:0 0 auto;height:calc(var(--vh,1vh)*100);height:calc(var(--vh,var(--dvh))*100);pointer-events:none;mix-blend-mode:screen;background:' +
      skyImage + ' center top/100% 54% no-repeat,radial-gradient(ellipse 63% 24% at 25% 42%,#1e659477,transparent),radial-gradient(ellipse 54% 28% at 84% 37%,#613aba65,transparent),linear-gradient(#11173377,transparent 56%,#05071544)}' +
    '#s-title.tsc .tsc-bg:after{z-index:2}' +
    '#s-title .title-top:before{content:"";width:84px;height:24px;height:clamp(0px,calc(var(--vh,var(--dvh))*50) - 305px,24px);background:' + crest + ' center/contain no-repeat;filter:drop-shadow(0 0 8px #ffc65d55);pointer-events:none}' +
    '#s-title .logo-sub:before,#s-title .logo-sub:after{height:7px;background:linear-gradient(90deg,transparent,#edc373);clip-path:polygon(0 42%,82% 42%,91% 0,100% 50%,91% 100%,82% 58%,0 58%)}' +
    '#s-title.tsc .logo-sub{color:#ffdfa0}#s-title.tsc .logo-gloss{color:#e4e7ff;letter-spacing:.09em}' +
    'html body #app#app #s-title #btnNew.gold{color:#2c180d;text-shadow:0 1px #fff6;letter-spacing:.14em;border:1px solid #ffedbc;border-radius:7px;background:var(--x-weave,none),linear-gradient(180deg,#fff0bc,#ecc078 60%,#d79d50);box-shadow:inset 0 0 0 2px #926237,inset 0 0 0 3px #ffebae,0 3px 0 #68402b,0 0 24px #ffc25e26}' +
    'html body #app#app #s-title #btnNew.gold:active{transform:translateY(2px);filter:brightness(.93)}' +
    '#s-title.tsc .title-art{position:relative;pointer-events:none}' +
    '@media (prefers-reduced-motion:no-preference){html:not(.calm) #s-title.tsc .title-art:before{content:"";position:absolute;left:47%;top:18%;width:96px;height:2px;background:linear-gradient(90deg,#fffcee,#83f4ff88 15%,transparent);box-shadow:-1px 0 8px #9ce8ff66;animation:dawn-comet 9s linear infinite;opacity:0;pointer-events:none}' +
      'html:not(.calm) #s-title.tsc .tsc-bg:before{animation:dawn-veil 8s ease-in-out alternate infinite}}' +
    '@keyframes dawn-comet{0%,32%{opacity:0;transform:translate(63px,-32px) rotate(-27deg)}34%{opacity:1}40%,100%{opacity:0;transform:translate(-135px,69px) rotate(-27deg)}}' +
    '@keyframes dawn-veil{from{opacity:.62}to{opacity:1}}' +
    '@media(max-height:610px){#s-title.tsc .tsc-bg:before{background-size:100% 42%,100% 100%,100% 100%,100% 100%}#s-title .title-top:before{display:none}}' +
    '@media(orientation:landscape) and (max-height:560px){#s-title.tsc .tsc-bg:before{background-size:100% 49%,100% 100%,100% 100%,100% 100%;background-position:left top}html body #app#app #s-title.tsc .title-bottom{background:radial-gradient(ellipse at center,#050b1de6 24%,#050b1d99 58%,transparent 75%)}}';

  style.textContent +=
    '#s-title.tsc .hm-sky{position:absolute;inset:1% 0 41%;overflow:hidden;pointer-events:none}' +
    '#s-title.tsc .hm-sky i{position:absolute;top:0;height:100%;width:var(--size);background:' + lamp + ' center bottom/100% var(--size) no-repeat;transform:translate(-50%,var(--rise))}' +
    '@media(prefers-reduced-motion:no-preference){html:not(.calm) #s-title.tsc .hm-sky i{animation:hm-rise var(--flight) linear var(--start) infinite}}' +
    '@media(max-height:610px){#s-title.tsc .hm-sky{bottom:48%}#s-title.tsc .hm-sky i{width:calc(var(--size)*.8);background-size:100% calc(var(--size)*.8)}}' +
    '@keyframes hm-rise{0%{transform:translate(-50%,8%);opacity:0}15%,76%{opacity:1}48%{transform:translate(-24%,-35%)}100%{transform:translate(-63%,-86%);opacity:0}}';
  document.head.appendChild(style);
  var titleArt = DS.titleArt;
  if (!titleArt) return;
  DS.titleArt = function (cv) {
    var result = titleArt.apply(this,arguments), box = cv.parentNode;
    if (!box) return result;
    var old = box.querySelector('.hm-sky');
    if (old) old.remove();
    if (!box.closest || !box.closest('#s-title.tsc')) return result;
    var lights = document.createElement('span');
    lights.className = 'hm-sky'; lights.setAttribute('aria-hidden','true');
    [[11,21,34],[23,36,47],[33,16,17],[41,22,62],[49,29,20],[58,17,40],[68,20,13],[92,26,49]].forEach(function (p) {
      var el = document.createElement('i'), duration = 35-p[1]/2;
      el.style.cssText = 'left:'+p[0]+'%;--size:'+p[1]+'px;--flight:'+duration+'s;--start:'+(-duration*p[2]/100)+'s;--rise:'+(8-p[2]*.9)+'%';
      lights.appendChild(el);
    });
    box.appendChild(lights);
    return result;
  };
})();


(function () {
'use strict';
if (typeof document === 'undefined' || document.getElementById('town-paint')) return;
var c = document.createElement('canvas'), g = c.getContext('2d');
var ink='#151526', ice='#f2fffb', light='#fff4b0', gold='#edab47', red='#ed4e51';
function rect(x,y,w,h,a) { g.fillStyle=a; g.fillRect(x,y,w,h); }
function dot(x,y,r,a) { g.fillStyle=a; g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.fill(); }
function poly(a,p) {
  g.fillStyle=a; g.beginPath();
  for(var j=0;j<p.length;j+=2) g.lineTo(p[j],p[j+1]);
  g.closePath(); g.fill();
}
function grad(y,h,colors) {
  var a=g.createLinearGradient(0,y,0,y+h);
  colors.forEach(function(col,i){a.addColorStop(i/(colors.length-1),col);}); return a;
}
function spark(x,y) { rect(x-1,y-3,2,6,light); rect(x-3,y-1,6,2,light); rect(x-1,y-1,2,2,ice); }
function goldBar(x,y,w,h) { rect(x,y,w,h,grad(y,h,[light,gold,'#97412b'])); }
function gem(x,y,a) {
  poly(ice,[x-4,y-1,x-2,y-4,x+2,y-4,x+4,y-1,x,y+4]);
  poly(a,[x-3,y-1,x+3,y-1,x,y+4]); rect(x,y-3,2,2,a);
}
function crest(x,y) {
  poly(light,[x,y-6,x+2,y-2,x+6,y-2,x+3,y+1,x+4,y+5,x,y+3,x-4,y+5,x-3,y+1,x-6,y-2,x-2,y-2]);
  poly(gold,[x,y,x+6,y-2,x+3,y+1,x+4,y+5]);
}
function house(church) {
  rect(5,17,26,14,ink); rect(6,18,24,12,'#c79262');
  rect(8,19,20,10,'#ffe2a9'); rect(15,22,6,9,'#663639');
  [9,23].forEach(function(x){rect(x,22,4,5,ink);rect(x+1,23,2,3,light);});
  rect(13,30,10,2,light);
  if (!church) rect(24,6,4,9,'#dc975a');
  poly(ink,[1,20,18,4,35,20]);
  poly(grad(6,13,church?['#e0b2ff','#946adb','#413b87']:['#ffe394','#f56540','#9e3241']),[2,18,18,5,34,18]);
  for(var j=0;j<3;j++) rect(13-j*4,10+3*j,10+8*j,1,'#43183966');
  if (church) {
    rect(12,11,12,19,'#fbedcb');rect(21,11,3,19,'#d5a879');
    poly('#8e69d6',[9,13,18,4,27,13]); rect(17,0,2,8,light);rect(14,2,8,2,light);
    dot(18,17,3,ink);dot(18,17,2,'#66f0ed');dot(18,25,3,ink);rect(15,25,6,5,ink);
  } else { dot(18,14,4,ink);dot(18,14,3,light); rect(17,10,1,8,'#92503a'); rect(14,14,8,1,'#92503a'); }
}
function draw(k) {
  if((k==='blades'||k==='forge'||k==='item') && DS.streetArt) return 'url('+DS.streetArt(k,0).toDataURL()+')';
  c.width=c.height=36;
  var steel=grad(10,19,[ice,'#aac7df','#55739c','#273650','#d2e5f9']);
  if(k==='forge') {
    poly(grad(6,19,['#ef3733','#ff9a2d',light]),[6,24,3,13,9,17,11,7,15,14,21,2,23,16,30,11,28,25]);
    poly(steel,[2,17,32,17,30,23,25,24,24,27,29,29,29,32,9,32,9,29,14,27,13,24,7,22]);
    rect(2,17,30,2,ice);rect(10,30,18,1,'#94adcb');
    g.save();g.translate(17,8);g.rotate(.49);rect(0,-2,15,3,gold);rect(-6,-4,9,10,ink);rect(-5,-3,7,8,'#859bbd');rect(-5,-3,3,8,ice);g.restore();spark(9,14);
  } else if(k==='merc') {
    poly(red,[17,10,13,5,7,6,2,12,3,5,10,1,20,3,25,11]);
    rect(7,3,8,2,'#ffac7c');dot(18,19,13,steel);
    rect(6,17,24,12,steel);rect(13,17,18,10,ink);rect(13,15,18,2,light);
    poly(steel,[17,22,32,19,29,30,21,33,16,30]);
    [19,23,27].forEach(function(x){rect(x,23,2,6,ink);});
    goldBar(8,12,4,18);dot(10,19,4,gold);dot(10,19,2,red);rect(13,9,5,2,ice);
  } else if(k==='item') {
    dot(18,22,12,'#98f0e8');rect(12,6,12,12,'#b7faff');dot(18,22,10,'#426397');
    poly(grad(16,16,['#ffb6b2','#ff406d','#931546']),[8,21,12,18,19,19,26,16,28,24,24,30,18,32,11,29]);
    rect(14,2,8,7,'#b76031');goldBar(11,6,14,4);goldBar(14,2,8,2);
    rect(11,16,3,8,ice);rect(13,15,3,2,ice);dot(21,26,2,'#ff93ae');spark(27,12);
  } else if(k==='church'||k==='more') house(k==='church');
  else if(k==='blades') {
    poly(steel,[2,30,10,24,25,24,34,31,30,33,5,33]);rect(16,5,4,23,'#9776ff');
    rect(15,12,3,16,ice);rect(18,12,3,15,'#8ca1cf'); goldBar(8,10,20,4);dot(18,4,3,gold);gem(18,12,'#7655ed');spark(22,20);
  } else if(k==='skills') {

    for(var j=0;j<2;j++){
      g.save(); if(j){g.translate(36,0);g.scale(-1,1);}
      poly(ink,[2,2,11,5,27,22,22,27,5,11]);
      poly(j?steel:'#57c9eb',[4,4,10,6,26,23,23,26,6,10]);
      poly(ice,[4,4,10,6,26,23,24,24]);poly('#db8545',[23,26,26,23,33,30,30,33]);
      poly(light,[18,28,28,18,30,20,20,30]);gem(25,25,j?red:'#00bcd4');g.restore();
    }
    spark(18,9);
  } else if(k==='wed') {
    [12,24].forEach(function(x){dot(x,21,10,grad(11,20,[light,gold,'#ae5122',light]));dot(x,21,7,'#422436');});
    poly(red,[18,17,9,9,10,5,15,4,18,7,21,4,26,5,27,9]);rect(12,6,3,2,'#ffd9bc');spark(27,14);
  } else if(k==='wk') {
    poly(red,[3,3,13,3,24,18,15,21]);poly('#599cf8',[22,3,33,3,21,20,12,20]);
    dot(18,22,12,grad(10,24,[light,gold,'#be5420']));dot(18,22,9,'#843a2d');dot(18,22,8,'#cc6329');crest(18,22);spark(10,14);
  } else if(k==='mus') {
    rect(5,12,26,18,'#312c46');
    [6,13,20,27].forEach(function(x){rect(x,13,4,16,'#b79069');rect(x,13,2,16,ice);goldBar(x-1,13,6,3);});
    poly(light,[1,12,18,2,35,12]);poly('#b1583f',[6,11,18,5,30,11]);goldBar(3,28,30,4);rect(2,12,32,2,ice);
  } else if(k==='dxh') {
    rect(2,9,32,21,'#3b87ce');rect(17,10,3,24,red);
    for(var i=0;i<2;i++){g.save();if(i){g.translate(36,0);g.scale(-1,1);}
      poly(grad(6,22,[ice,'#fbe8ae','#be8c58']),[4,6,13,6,18,9,18,29,12,26,4,26]);rect(6,10,8,2,'#aa6049');rect(6,15,9,1,'#935645');rect(6,19,6,1,'#935645');g.restore();}
    rect(17,9,2,20,'#ad6b44');spark(25,8);
  } else if(k==='hall') {
    [9,27].forEach(function(x){dot(x,13,7,gold);dot(x,13,5,'#4f3143');});
    goldBar(15,20,6,10);goldBar(8,28,20,4);
    poly(grad(6,18,[light,gold,'#ac4f22',gold]),[7,6,29,6,26,18,18,25,10,18]);
    goldBar(6,4,24,3);gem(18,14,'#05a996');spark(10,10);
  } else if(k==='shrine') {

    rect(3,28,30,5,'#575063');rect(4,27,28,4,'#e6dcc9');rect(9,24,18,4,'#575063');rect(10,23,16,4,'#fbf3e2');
    [[6,13,15,'#b25cff'],[27,13,15,'#6ff0ff']].forEach(function(q){rect(q[0],q[1],3,q[2],ice);rect(q[0]+2,q[1],1,q[2],'#8fa3c8');rect(q[0]-2,q[1]-2,7,2,gold);rect(q[0],q[1]-6,3,4,'#7a4a32');rect(q[0],q[1]-7,3,2,q[3]);});
    rect(16,9,4,16,light);rect(18,9,2,16,gold);rect(12,7,12,2,gold);rect(16,2,4,5,'#7a4a32');gem(18,8,red);spark(23,4);
  } else if(k==='exp') {
    poly('#698bae',[1,31,11,17,16,22,23,12,34,31]);poly(ice,[13,25,23,12,29,23,23,20,20,23,18,21]);
    rect(9,3,2,27,gold);dot(10,4,2,light);
    poly(grad(5,13,['#ff9259',red,'#9e224d']),[11,5,19,4,30,7,25,11,29,17,17,15,11,16]);rect(12,6,6,1,light);
    gem(17,10,gold);
  }
  return 'url('+c.toDataURL()+')';
}

function sunset(){
  c.width=240;c.height=40;
  rect(0,0,240,40,grad(0,37,['#2c385e','#b3677a','#ffa472','#412d47']));
  dot(139,19,9,'#ffdaa0');dot(139,19,7,light);
  var i;
  for(i=0;i<70;i++) rect(i*29%240,i*13%18,1,1,'#fff4e288');
  for(i=0;i<14;i++) rect(i*39%240,9+i*7%13,10+i%6,1,'#ffc28d99');
  for(i=0;i<240;i++)rect(i,Math.round(21+3*Math.sin(i/12)+2*Math.sin(i/4)),1,25,'#694764');
  for(i=0;i<25;i++){
    var x=i*11-3,y=26-i*17%8;
    rect(x,y,10,20,'#393454');poly('#482f4c',[x-2,y,x+5,y-7,x+12,y]);
    rect(x+2,y+2,2,3,'#ffbb76');rect(x+6,y+2,2,3,'#ffcd79');
  }
  for(i=0;i<14;i++){
    var a=i*20-10,b=36-i*5%9;
    rect(a,b,18,17,'#1d2238');poly('#24223d',[a-3,b,a+8,b-11,a+21,b]);
    poly('#c6745c',[a-3,b,a+8,b-11,a,b]);rect(a+12,b-8,3,7,'#27213b');
    rect(a+6,b-4,4,4,'#ed985f');rect(a+7,b-3,2,3,light);
  }
  return 'url('+c.toDataURL()+')';
}
var base='html body #app#app#app ', town=base+'.ov.twork ', dock=base+'#s-game #bot.dock .twt';
var css='', colors={forge:'#f47847',merc:'#70a3df',item:'#6dc39e',church:'#ac86ed',more:'#e5b25b',blades:'#54cea1',skills:'#66cde8',wed:'#ed7c94',wk:'#eea255',mus:'#d3ab72',dxh:'#70c6c8',hall:'#e4ac51',shrine:'#f2c86b',exp:'#ef7553'};
Object.keys(colors).forEach(function(k){
  css+=town+'.twrow[data-tw="'+k+'"],'+dock+'[data-twd="'+k+'"]{--town-art:'+draw(k)+';--tint:'+colors[k]+';--wash:'+colors[k]+'38}';
});
css+=town+'.sh{background:linear-gradient(90deg,#10131bd1,transparent 54%,#10142181),'+sunset()+' center/100% 100% no-repeat!important;image-rendering:pixelated}'+
  town+'.sheet{background:linear-gradient(155deg,#242638,#131721 57%,#191a29)!important}'+
  town+'.twgrid .twrow,'+dock+'{background:radial-gradient(ellipse at 0 50%,var(--wash),transparent 75%),linear-gradient(#303442,#1a1e29)!important;border-color:#575263!important}'+
  town+'.twgrid .twrow.hot,'+dock+'.hot{border-color:#e3bd7f!important}'+
  town+'.twrow .twic{background:radial-gradient(circle,var(--wash),#0c111c 78%)!important}'+
  town+'.twrow .twic:after{background:var(--tint)!important}'+
  town+'.twrow .twic svg,'+dock+' .sock svg{visibility:hidden}'+
  town+'.twrow .twic:before,'+dock+' .sock:before{content:"";position:absolute;inset:2px;background:var(--town-art) center/contain no-repeat;image-rendering:pixelated;filter:drop-shadow(0 1px 1px #080611);pointer-events:none}'+
  dock+' .sock{position:relative}'+dock+' .sock:before{inset:-1px}'+dock+'.hot .sock:before{inset:4px 0 -1px}'+
  town+'.twgrid .twrow .tx small{color:#c5cddd}'+
  '@media(max-width:359px){'+town+'.twgrid .twrow{padding-inline:6px;gap:5px}'+town+'.twgrid .twrow .tx b{font-size:13px}}';
css+=base+'.f26keep .to-park i{background:'+draw('blades')+' center/contain no-repeat}';
var style=document.createElement('style');style.id='town-paint';style.textContent=css;document.head.appendChild(style);

var CUT={forge:['shop-forge',30,64,320],item:['shop-item',24,72,336],blades:['shop-park',26,86,332]};
function fresh() {
  if(document.getElementById('town-paint-3d')||!DS.w3Sprite) return;
  var out='', ok=Object.keys(CUT).every(function(k){
    var q=CUT[k], sp=DS.w3Sprite(q[0],k==='blades'?DS.w3Leaf(0):null); if(!sp) return false;
    var o=document.createElement('canvas'), z=o.getContext('2d'); o.width=o.height=144; z.imageSmoothingQuality='high'; z.drawImage(sp,q[1],q[2],q[3],q[3],0,0,144,144);
    var url='url('+o.toDataURL('image/webp',.9)+')', L='html.lux'+base.slice(4);
    out+=L+'.ov.twork .twrow[data-tw="'+k+'"],'+L+'#s-game #bot.dock .twt[data-twd="'+k+'"]{--town-art:'+url+'}'+
      L+'.ov.twork .twrow[data-tw="'+k+'"] .twic:before,'+L+'#s-game #bot.dock .twt[data-twd="'+k+'"] .sock:before{image-rendering:auto}';
    if(k==='blades') out+=L+'.f26keep .to-park i{background:'+url+' center/contain no-repeat;image-rendering:auto}';
    return true;
  });
  if(!ok) return;
  var e=document.createElement('style'); e.id='town-paint-3d'; e.textContent=out; document.head.appendChild(e);
}
DS.townPaint3d=fresh;
setTimeout(function(){
  if(!DS.blOn||!DS.blOn()) return;
  if(DS.blWhen(['sp-shop-forge-b','sp-shop-item-b','sp-shop-park-b','sp-shop-park-t'],fresh)) fresh();
},600);
})();


(function () {
'use strict';
if (typeof document==='undefined'||!DS.View) return;
var V=DS.View.prototype, ambient=V.drawAmbient, Q=6;
var cloth=[
  ['#872849','#dc4861','#ff9185','#ffc5ce'],
  ['#174957','#218878','#59d59d','#ffdb56'],
  ['#7f332b','#c95628','#ffa03c','#ffcc52'],
  ['#313f75','#4a75ae','#8fcfec','#f4ffff']
];
var CLOTH3=['#d8405c','#2a9a80','#dd6a2c','#4f7fc4'];

function courtyard(season) {
  var sheet=document.createElement('canvas'), p=cloth[season]||cloth[0], ink='#472c37', gold='#ffcc68', sun='#fff1ae';
  sheet.width=120*Q; sheet.height=64*Q;
  var g=sheet.getContext('2d');
  g.scale(Q,Q);
  function box(x,y,w,h,c) {g.fillStyle=c;g.fillRect(x,y,w,h);}
  function shape(c,v) {
    g.fillStyle=c; g.beginPath(); g.moveTo(v[0],v[1]);
    for (var j=2;j<v.length;j+=2) g.lineTo(v[j],v[j+1]);
    g.closePath(); g.fill();
  }
  function circle(r,c) {g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.fill();}

  g.save(); g.translate(16,16);
  circle(14,'#967443'); circle(13.4,'#ffe6a1'); circle(12.6,'#bea069'); circle(9,'#927047'); circle(8.3,'#ffe8a0'); circle(7.3,'#627462');
  for (var n=0;n<10;n++) {
    shape(n%2?'#ebcf8b':'#ffecb6',[-3,-12,3,-12,2,-9.5,-2,-9.5]);
    shape(n%2?'#ad7750':p[0],[-1,-11,0,-12,1,-11,0,-10]);
    g.rotate(Math.PI/5);
  }
  for (n=0;n<4;n++) {
    shape('#e3ac59',[0,-9,2,-2,0,0]); shape('#fff1b5',[0,-9,-2,-2,0,0]);
    shape('#ffdc85',[2,-2,5,-5,2.5,-1]); g.rotate(Math.PI/2);
  }
  circle(2.4,'#785337'); circle(1.7,p[1]); circle(.8,sun); g.restore();


  function flag(frame) {
    var d=[0,1,0,-1][frame], f=[-1,0,1,0][frame];
    box(3,26,20,2,'#29213644'); box(6,27,11,2,'#21263555');
    box(9,4,3,21,ink); box(10,4,1,20,'#b4703e');
    box(8,3,5,2,ink); box(9,2,3,2,gold); box(10,1,1,2,sun);
    box(5,6,14,2,ink); box(6,6,12,1,gold); box(4,6,2,2,'#d18e40'); box(18,6,2,2,'#d18e40');
    shape(ink,[6,8,18,8,18+d,15,17+f,21,12+f,18,7+f,21,6+d,15]);
    shape(gold,[7,8,17,8,17+d,15,16+f,19,12+f,17,8+f,19,7+d,15]);
    shape(p[1],[8,8,16,8,16+d,15,15+f,17,12+f,16,9+f,17,8+d,15]);
    box(8,8,2,6,p[2]); box(15,8,1,6,p[0]);
    shape(sun,[12,9,13,11,15,12,13,13,12,15,11,13,9,12,11,11]);
    box(11.5,11.5,1,1,p[0]);
    box(7,23,8,4,'#5a3d40'); box(8,23,6,3,'#a46947'); box(7,23,8,1,gold);
    for(var j=0;j<6;j++){
      var x=6+(j*7)%12, y=25+(j*3)%4;
      box(x-2,y-1,4,2,'#22543b'); box(x-1,y-2,3,1,'#7fa74e');
      box(x-1,y-2,2,2,p[3]); box(x,y-2,1,1,sun);
    }
    if (season===3) { box(6,5,12,1,'#def5ff'); box(7,4,6,1,'white'); }
  }

  function cat(frame) {
    var line='#372030', a='#f0903f', b='#c8662c', c='#fff3d6', tip=[-1.6,0,1.6,0][frame];
    g.save(); g.translate(1,0); g.lineJoin=g.lineCap='round';      // 옆 칸으로 꼬리 끝이 새지 않게 한 칸 들여 그린다
    function fill(col,w) { g.fillStyle=col; g.fill(); if(w){g.strokeStyle=line;g.lineWidth=w;g.stroke();} }
    function oval(x,y,rx,ry,col,w) { g.beginPath(); g.ellipse(x,y,rx,ry,0,0,2*Math.PI); fill(col,w); }
    function curve(col,w,v) { g.beginPath(); g.moveTo(v[0],v[1]); g.quadraticCurveTo(v[2],v[3],v[4],v[5]); g.strokeStyle=col; g.lineWidth=w; g.stroke(); }
    oval(9.5,13.2,8.4,1.4,'#30203550');
    var tail=[4,11.6,.4,12,1.6,8+tip*.5]; curve(line,2.9,tail); curve(a,1.7,tail); oval(1.6,8+tip*.5,.8,.8,c);
    oval(8,9.6,5.6,3.7,a,.9);
    curve(b,.8,[5,6.8,5.5,8,5.1,9.2]); curve(b,.8,[7.2,6.3,7.7,7.6,7.3,8.8]); curve(b,.8,[3.4,8,4,8.8,3.8,9.8]);
    oval(10.4,12.4,1.7,1,c,.7); oval(14.6,12.4,1.7,1,c,.7);
    g.beginPath(); g.moveTo(9,6.6); g.lineTo(9.3,2.2); g.lineTo(11.9,4); g.lineTo(14.2,4); g.lineTo(16.7,2.2); g.lineTo(17.1,6.6);
    g.quadraticCurveTo(17.4,11.4,13,11.4); g.quadraticCurveTo(8.7,11.4,9,6.6); g.closePath(); fill(a,.9);
    g.beginPath(); g.moveTo(9.9,4.9); g.lineTo(10,3.4); g.lineTo(11,4.2); g.closePath(); fill('#f7b0a0');
    g.beginPath(); g.moveTo(16.2,4.9); g.lineTo(16.1,3.4); g.lineTo(15,4.2); g.closePath(); fill('#f7b0a0');
    curve(b,.7,[13,4.3,13.1,5,13,5.7]); curve(b,.6,[11.8,4.6,12,5,12,5.5]); curve(b,.6,[14.3,4.6,14.1,5,14.1,5.5]);
    oval(13,9.5,2.5,1.5,c);
    if (frame===3) { curve(line,.6,[10.4,7.6,11.1,8.2,11.8,7.6]); curve(line,.6,[14.3,7.6,15,8.2,15.7,7.6]); }
    else { oval(11.1,7.5,.62,.9,line); oval(15,7.5,.62,.9,line); oval(10.95,7.15,.2,.25,'#fff'); oval(14.85,7.15,.2,.25,'#fff'); }
    oval(13,8.8,.5,.35,'#b8504a'); curve(line,.4,[12,9.6,12.6,10.1,13,9.3]); curve(line,.4,[13,9.3,13.4,10.1,14,9.6]);
    g.restore();
  }
  for (n=0;n<4;n++) {
    g.save(); g.translate(24*n,32); flag(n); g.restore();
    g.save(); g.translate(32+n*20,0); cat(n); g.restore();
  }
  return {season:season,sheet:sheet};
}
V.drawAmbient=function (g,dt) {
  var result=ambient.apply(this,arguments);
  if (!DS.G||this!==DS.G.view||!this.map||!this.sim||this.sim.mode!=='town'||this.sim.combat||DS.G.scn||!DS.G.zone||DS.G.zone.id!=='haemil') return result;
  var art=this._homeLight;
  if (!art||art.season!==this.map.season) art=this._homeLight=courtyard(this.map.season);
  var still=this.lite||this.calmN||this.lowFx||DS.fxFreeze||DS.fxLite()||DS.ART==='pixel', t=still?0:this.time;
  var flag=Math.floor(t*3)%4, cat=t%6>5.64?3:Math.round(1+Math.sin(t*2.8));
  g.save();
  try {
    g.imageSmoothingEnabled=true;
    g.globalAlpha=.68; g.drawImage(art.sheet,0,0,32*Q,32*Q,136,88,32,32);
    g.globalAlpha=.5; g.drawImage(art.sheet,0,0,32*Q,32*Q,140,188,24,24);
    g.globalAlpha=1;
    var post=DS.w3Sprite&&DS.w3Sprite('flagpole'), silk=post&&DS.w3Cloth('flagcloth',CLOTH3[this.map.season|0],true,.29,.62,.014,12);
    if (silk&&!document.getElementById('town-paint-3d')) DS.townPaint3d();
    if (silk) for (var k=0;k<2;k++) {      // 고급 차림: 3D 로 렌더한 깃대에 철마다 다른 빛깔의 천
      var x=k?220.5:68, y=62.5, w=37;
      g.drawImage(post,x,y,w,w); g.drawImage(silk[(Math.floor(t*8)+k*5)%12],x,y,w,w);
    } else {
      g.drawImage(art.sheet,24*Q*flag,32*Q,24*Q,32*Q,78,69,20,27);
      g.drawImage(art.sheet,24*Q*((flag+1)%4),32*Q,24*Q,32*Q,191,69,20,27);
    }
    g.drawImage(art.sheet,(32+20*cat)*Q,0,20*Q,16*Q,96,79,18,14.4);
  } finally {g.restore();}
  return result;
};
})();



(function () {
'use strict';
if (typeof document === 'undefined' || document.getElementById('tbLootArt')) return;
function emblem(kind) {
  var gold = kind === 5, ivory = gold ? '#fff6bd' : '#fff2ff', pale = gold ? '#ffd074' : '#dcbaff';
  var edge = gold ? '#ae6631' : '#7751b1', deep = gold ? '#482720' : '#292244';
  var wing = gold ?
    '<path d="M96 55Q64 44 10 17Q15 31 31 39L22 38Q28 48 45 53L36 53Q47 64 61 64L54 68Q73 78 94 73Z" fill="url(#g)"/>' +
    '<path d="M14 21L87 56L31 36ZM29 40L88 60L48 51ZM45 54L90 64L63 63ZM61 67L91 67L76 72Z" fill="' + deep + '"/>' +
    '<path d="M82 73Q73 93 43 91Q60 86 63 77Q68 73 82 73Z" fill="url(#g)"/><path d="M57 87L80 75L67 85Z" fill="' + deep + '"/>' :
    '<path d="M98 57L53 22L66 45L19 31L52 61L36 64L77 76L60 91L99 72Z" fill="url(#g)"/>' +
    '<path d="M89 56L27 35L58 62L46 64L82 75L68 85L93 72ZM59 29L69 46L86 52Z" fill="' + deep + '"/>' +
    '<path d="M36 41L72 56L62 59ZM51 47L82 57L79 63ZM61 64L71 62L78 69Z" fill="' + pale + '"/>';
  var star = '<path d="M0-6L1.3-1.5L5 0L1.3 1.5L0 6L-1.3 1.5L-5 0L-1.3-1.5Z"/>';
  var side = wing + '<path d="M6 61H29M13 64H23M12 61L18 58L24 61L18 64Z" fill="none" stroke="' + pale + '" stroke-width=".8"/>' +
    '<g fill="' + ivory + '"><g transform="translate(47 28)">' + star + '</g><g transform="translate(29 78) scale(.55)">' + star + '</g><g transform="translate(73 26) scale(.5)">' + star + '</g></g>';
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120"><defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop stop-color="' + ivory + '"/><stop offset=".34" stop-color="' + pale + '"/><stop offset=".69" stop-color="' + edge + '"/><stop offset="1" stop-color="' + pale + '"/></linearGradient></defs>' +
    side + '<g transform="translate(240) scale(-1 1)">' + side + '</g><g transform="translate(120 60)" fill="none" stroke="url(#g)">' +
    '<circle r="48" stroke-width=".8"/><circle r="44" stroke-width="4" stroke-dasharray="1 4.76"/><circle r="40" stroke-width="2" fill="#110f1b"/><circle r="36.5" stroke-width=".6"/>';
  for (var i = 0; i < 8; i++) svg += '<g transform="rotate(' + (i*45) + ')"><path d="M0-57L6-48L0-40L-6-48Z" fill="' + deep + '"/><path d="M0-53L3-48L0-44L-3-48Z" fill="' + ivory + '" stroke="none"/></g>';
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg + '</g></svg>') + '")';
}
var st = document.createElement('style');
st.id = 'tbLootArt';
st.textContent =
  '#app .lootcall.lg,#app .ldet.lr5{--seal:' + emblem(5) + ';--gleam:#ffdda0;--mist:#c7833226}' +
  '#app .lootcall.uq,#app .ldet.lr4{--seal:' + emblem(4) + ';--gleam:#dfbfff;--mist:#aa67f82b}' +
  '#app .lootcall .lccard{background:radial-gradient(ellipse at 50% 37%,var(--mist),transparent 66%),linear-gradient(#1a1b2a,#100f19);border-width:1px;border-radius:7px;padding:20px 15px 16px;gap:7px}' +
  '#app .lootcall .lccard:before{content:"";position:absolute;inset:4px;border:1px solid color-mix(in srgb,var(--lc) 42%,transparent);pointer-events:none;border-radius:4px}' +
  '#app .lootcall .lctag{background:linear-gradient(90deg,transparent,var(--mist),transparent);color:var(--gleam);font-size:13px;padding:2px 16px;border-radius:0;line-height:1.5}' +
  '#app .lootcall .lctag:before,#app .lootcall .lctag:after{content:"";display:inline-block;width:5px;height:5px;border:1px solid var(--lc);transform:rotate(45deg);vertical-align:2px;margin:0 8px}' +
  '#app .lootcall .lcic{position:relative;width:100%;height:clamp(84px,calc(var(--vh,1vh)*16),130px);background:var(--seal) center/contain no-repeat;box-shadow:none;animation:none}' +
  '#app .lootcall .lcic .gi,#app#app .ldet:is(.lr4,.lr5) h2 .gi.ldico{border:none;background-color:transparent;box-shadow:none;animation:none}' +
  '#app .lootcall .lcic .gi{image-rendering:pixelated}' +
  '#app .lootcall .lcic:before,#app .lootcall .lcic:after{content:"";position:absolute;width:14px;height:18px;left:26%;top:14%;background:#fff8d6;clip-path:polygon(50% 0,60% 39%,100% 50%,60% 61%,50% 100%,40% 61%,0 50%,40% 39%);opacity:.82}' +
  '#app .lootcall .lcic:after{left:69%;top:66%}' +
  '#app .lootcall .lcok{color:#b7acbe;font-size:12px}' +
  '#app .lootcall .lcst{color:var(--gleam);font-weight:600}' +
  '#app .lootcall .lclore{font-size:13px;line-height:1.55;color:#ded5c6;padding:6px 6px 0;word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}' +
  '#app .ldet:is(.lr4,.lr5) h2{position:relative;flex-direction:column;gap:4px;background:radial-gradient(ellipse at center,var(--mist),transparent 73%);font-size:16px}' +
  '#app .ldet:is(.lr4,.lr5) h2 .ldico{position:relative;margin:22px 0;z-index:1}' +
  '#app .ldet:is(.lr4,.lr5) h2:before{content:"";position:absolute;top:0;left:0;right:0;height:76px;background:var(--seal) center/contain no-repeat;pointer-events:none}' +
  '#app .ldet:is(.lr4,.lr5) .llore{border-left:2px solid var(--gleam);background:linear-gradient(90deg,var(--mist),transparent);padding:7px 8px;line-height:1.55;text-wrap:balance}' +
  '#app#app .result.ldet .lstat,#app#app .result.ldet .lsub{justify-content:center}' +
  '#app .lootbag .lrow:not(.on):has(>.gi.g5){background-image:linear-gradient(110deg,#d491312b,transparent 70%)}' +
  '#app .lootbag .lrow:not(.on):has(>.gi.g4){background-image:linear-gradient(110deg,#9b66f327,transparent 70%)}' +
  '@media(max-height:510px){#app .lootcall .lccard{gap:3px;padding:10px 12px}#app .lootcall .lcic .gi{transform:scale(.68)}#app .lootcall .lclore{font-size:12px;padding-top:0}}' +
  '@media(prefers-reduced-motion:no-preference){html:not(.calm) #app .lootcall .lcic:before,html:not(.calm) #app .lootcall .lcic:after{animation:tbLootSpark 1.3s ease-in-out 3 both}html:not(.calm) #app .lootcall .lcic:after{animation-delay:.55s}}' +
  '@keyframes tbLootSpark{0%,100%{transform:scale(.3);opacity:.2}50%{transform:scale(1.2);opacity:1}}';
document.head.appendChild(st);
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var V = DS.View.prototype, handle = V.handle1, ground = V.drawGround, fx = V.drawFx;
var tau = Math.PI * 2;
function rich(v) { return !v.lite && !v.calmN && !v.lowFx; }

function split(v, f) {
  if (!f || f.cutPlaced) return;
  f.cutPlaced = true;
  var list = v.floats, y = f.y;
  for (var pass = 0; pass < 2; pass++) {
    var next = y;
    for (var i = list.length - 1; i >= 0 && i >= list.length - 16; i--) {
      var q = list[i];
      if (!q.num || q === f || q.t > 0.24) continue;
      var width = 1.85 * (q.text.length * q.s + f.text.length * f.s) + 2;
      var height = Math.ceil(4.5 * Math.max(f.s,q.s)) + 2;
      if (Math.abs(q.x - f.x) < width && Math.abs(q.y - y) < height) next = Math.min(next, q.y - height);
    }
    if (next === y || next < f.y - 21) break;
    y = next;
  }
  f.y = y;
}
V.handle1 = function (e, sim) {
  var result = handle.apply(this, arguments);
  if (e.t !== 'hit') return result;
  if (this.vu[e.id]) split(this, this.vu[e.id].lastNum);
  if (!e.by || !e.v || !rich(this) || e.type === 'burn' || e.type === 'poison') return result;
  var a = this.vu[e.by], b = this.vu[e.id];
  if (!a || !b || a === b || !this.onScreen(b.x,b.y)) return result;
  var strong = e.crit || e.over, marks = this.cutMarks || (this.cutMarks = []);

  if (marks.length >= 4 || (b.cutAt != null && this.time - b.cutAt < 0.11)) return result;
  b.cutAt = this.time;
  marks.push({ owner: b, x: b.x * 16 + 8, y: b.y * 16 + 8, t: this.time, heavy: strong,
    angle: Math.atan2(b.y - a.y, b.x - a.x), color: b.u.side === 'ally' ? '#ff7256' : strong ? '#ffbd46' : '#77e5ff' });
  return result;
};
function sparks(g, p, f) {
  var reach = 1 - (1 - f) * (1 - f);
  g.save(); g.translate(p.x, p.y); g.rotate(p.angle);
  if (p.heavy) g.scale(1.32,1.32);
  for (var i = -2; i <= 2; i++) {
    var d = (i === 0 ? 17 : i === -1 || i === 2 ? 10 : 13) * reach + 3;
    g.save(); g.rotate(i * 0.49); g.translate(d, 0);
    g.globalAlpha = (1 - f) * 0.85; g.fillStyle = p.color;
    g.beginPath(); g.moveTo(-8 * (1 - f), 0); g.lineTo(0, -1.1); g.lineTo(2, 0); g.lineTo(0, 1.1); g.fill();
    g.fillStyle = '#fff8d7'; g.fillRect(-1, -0.45, 2, 0.9);
    g.restore();
  }
  g.restore();
}

function covers(tiles, u) {
  for (var i = 0; i < tiles.length; i++) if (tiles[i][0] === u.x && tiles[i][1] === u.y) return true;
  return false;
}
function dangerClocks(view, g) {
  var sim = view.sim, game = DS.G;
  if (!sim || !game || game.view !== view || game.sim !== sim || sim.result || sim.expRound ||
      (sim.mode !== 'scn' && sim.mode !== 'zone') || (!sim.tele.length && !sim.sq.length)) return;
  for (var i = 0; i < sim.units.length; i++) {
    var u = sim.units[i], v = view.vu[u.id];
    if (u.side !== 'ally' || u.role !== 'cmd' || u.dead || !v || !sim.dz.ally[u.y * sim.w + u.x] || !view.onScreen(v.x,v.y)) continue;

    var left = Infinity, dur = 0, j, p;
    for (j = 0; j < sim.tele.length; j++) {
      p = sim.tele[j];
      if (p.u.side === 'enemy' && !p.u.dead && p.t < left && covers(p.tiles,u)) { left = p.t; dur = p.dur; }
    }
    for (j = 0; j < sim.sq.length; j++) {
      p = sim.sq[j];
      if (p.dz && !p.end && !p.u.dead && p.side === 'enemy' && p.d0 + p.at[0] - p.t < left && covers(p.tiles,u)) {
        dur = p.d0 + p.at[0]; left = dur - p.t;
      }
    }
    if (left > 0 && dur > 0) view.dangerDial(g,v,Math.min(1,left/dur),left <= 0.5);
  }
}

V.dangerDial = function (g, v, part, soon) {
  var s = Math.min(1.25,Math.max(0.85,1.95 / this.k)), a = -tau/4, b = a + tau*part;
  var x = v.x*16 + 15.2;
  if ((x + 5*s - this.cam.x)*this.k > this.W) x -= 14.4;
  g.save(); g.translate(x, v.y*16 + 5.6); g.scale(s,s);
  g.fillStyle = '#211526'; g.beginPath(); g.arc(0,0,4.95,0,tau); g.fill();
  g.fillStyle = soon ? '#ea2f36' : '#952436'; g.beginPath(); g.arc(0,0,3.4,0,tau); g.fill();
  g.strokeStyle = soon ? '#fffceb' : '#ffd865'; g.lineWidth = 1.05;
  g.beginPath(); g.arc(0,0,3.9,a,b); g.stroke();
  g.fillStyle = '#fffbe3'; g.fillRect(-0.65,-2.5,1.3,3.1); g.fillRect(-0.65,1.3,1.3,1.2);
  g.restore();
};
V.drawFx = function (g, dt) {
  dangerClocks(this,g);
  var marks = this.cutMarks;
  if (marks && marks.length) {
    if (!rich(this)) marks.length = 0;
    for (var i = marks.length - 1; i >= 0; i--) {
      var p = marks[i], f = (this.time - p.t) / (p.heavy ? 0.32 : 0.23);
      if (f >= 1 || this.vu[p.owner.u.id] !== p.owner) marks.splice(i, 1);
      else sparks(g, p, f);
    }
  }
  return fx.apply(this, arguments);
};

var dyes = [['#b04824','#ffd198'],['#155d54','#beffe2'],['#314886','#c5eaff'],['#553a77','#fbdcff'],['#852431','#ffd77a']];
function crest(g, n) {
  g.beginPath(); g.arc(0,0,5,0,tau); g.stroke();
  g.beginPath();
  if (n === 1) {
    for (var i = -1; i <= 1; i++) { g.moveTo(-3, i * 1.7); g.bezierCurveTo(-1,-3+i*1.7,1,3+i*1.7,3,i*1.7); }
  } else if (n === 2) {
    g.moveTo(0,3.5); g.lineTo(0,-3.5);
    for (i = 0; i < 3; i++) { g.moveTo(-1-i,i*1.5); g.lineTo(0,i*1.5-2.5); g.lineTo(1+i,i*1.5); }
  } else if (n === 3) {
    g.arc(0,0,3.4,-1.5,1.63,true); g.quadraticCurveTo(-3,-0.75,0,-3.4); g.fill();
  } else if (n === 4) {
    for (i = 0; i < 8; i++) { var r = i % 2 ? 1.2 : 3.8; g.lineTo(r*Math.cos(i*tau/8), r*Math.sin(i*tau/8)); }
    g.closePath(); g.fill();
  } else {
    g.moveTo(-3,2); g.lineTo(0,-2.8); g.lineTo(3,2); g.closePath(); g.fill();
  }
  g.stroke();
}
function field(n) {
  var cv = document.createElement('canvas'), g = cv.getContext('2d'), colors = dyes[n-1];
  cv.width = 480; cv.height = 624; g.scale(3,3);
  var light = g.createLinearGradient(0,25,100,189);
  light.addColorStop(0,colors[1]+'57'); light.addColorStop(0.5,colors[0]+'0a'); light.addColorStop(1,'#12152f60');
  g.fillStyle = light; g.fillRect(0,0,160,208);
  g.save(); g.translate(80,104); g.scale(5.8,4.2);
  g.globalAlpha = 0.18; g.fillStyle = g.strokeStyle = '#3c2631'; g.lineWidth = 0.32; crest(g,n);
  g.beginPath(); g.arc(0,0,5.6,0,tau); g.lineWidth = 0.11; g.stroke(); g.restore();
  for (var j = 0; j < 4; j++) {
    g.save(); g.translate(j % 2 ? 149 : 11, j < 2 ? 64 : 167);
    g.fillStyle = '#0b142966'; g.beginPath(); g.ellipse(0,0,6,2,0,0,tau); g.fill();
    g.fillStyle = '#492e24'; g.fillRect(-1,-31,2,31); g.fillRect(-8,-28,16,1.5);
    g.fillStyle = '#ffe9a2'; g.fillRect(-0.6,-31,0.55,30); g.fillRect(-8,-28,16,0.65);
    g.translate(0,-19); g.beginPath(); g.moveTo(-6.5,-7.5); g.lineTo(6.5,-7.5); g.lineTo(6.5,7); g.lineTo(0,11); g.lineTo(-6.5,7); g.closePath();
    g.fillStyle = colors[0]; g.fill(); g.lineWidth=0.55; g.strokeStyle = g.fillStyle = colors[1]; g.stroke();
    crest(g,n); g.restore();
  }
  return cv;
}
V.drawGround = function (g) {
  var n = this.sim && this.sim.expRound;
  if (n && dyes[n-1]) {

    this.trans = null;
    if (this.passNo !== n) { this.passNo = n; this.passArt = field(n); }
    g.save(); g.imageSmoothingEnabled = true; g.drawImage(this.passArt,0,0,160,208); g.restore();
  }
  return ground.apply(this, arguments);
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, prev = V.drawAmbient, pi = Math.PI, sin = Math.sin, cos = Math.cos;
var glow = {};
function light(g, x, y, r, color, a, star) {
  var key = star ? color + 1 : color, c = glow[key];
  if (!c) {
    c = glow[key] = document.createElement('canvas'); c.width = c.height = 48;
    var b = c.getContext('2d'), grad = b.createRadialGradient(24,24,0,24,24,24);
    grad.addColorStop(0, color); grad.addColorStop(0.3, color + '99'); grad.addColorStop(1, color + '00');
    b.fillStyle = grad; b.fillRect(0,0,48,48);

    if (star) { b.fillStyle='#fffde5'; b.fillRect(22,16,4,16); b.fillRect(16,22,16,4); }
  }
  g.globalAlpha = a; g.drawImage(c,x-r,y-r,2*r,2*r); g.globalAlpha = 1;
}

function lamps() {
  var c = document.createElement('canvas'), S = 8; c.width = 96*S; c.height = 36*S;
  var g = c.getContext('2d'); g.scale(S,S);
  function side(x,w,cols) {      // 왼쪽 위에서 빛을 받은 둥근 기둥
    var a = g.createLinearGradient(x,0,x+w,0); cols.forEach(function (q,i) { a.addColorStop(i/(cols.length-1),q); }); return a;
  }
  function round(x,y,w,h,r,fill) { g.beginPath(); if (g.roundRect) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h); g.fillStyle = fill; g.fill(); }
  function oval(x,y,rx,ry,fill) { g.beginPath(); g.ellipse(x,y,rx,ry,0,0,pi*2); g.fillStyle = fill; g.fill(); }
  function line(y,w,col) { g.beginPath(); g.moveTo(5,y); g.quadraticCurveTo(48,y+13,91,y); g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
  var gold = ['#8a5a1c','#ffe08a','#e2a83c','#80501a'];
  [5,91].forEach(function (x) {
    oval(x+2.6,25.6,4.6,1.3,'rgba(24,16,32,.26)');
    round(x-2.6,23.4,5.2,2.8,1,side(x-2.6,5.2,['#8e887f','#cbc4b6','#a39b8e','#6d665f'])); round(x-1.9,21.8,3.8,2.2,.8,side(x-1.9,3.8,['#9c958a','#ddd6c8','#aea698','#756e66']));
    round(x-.95,2.2,1.9,20.2,.5,side(x-.95,1.9,['#7a4a2c','#c08150','#92592f','#54301c']));
    [4.4,20.6].forEach(function (y) { round(x-1.25,y,2.5,.8,.35,side(x-1.25,2.5,gold)); });
    var b = g.createRadialGradient(x-.5,.9,.1,x,1.4,1.5); b.addColorStop(0,'#fff3bd'); b.addColorStop(.45,'#edb544'); b.addColorStop(1,'#8a5518'); oval(x,1.5,1.35,1.35,b);
  });
  line(4.3,.75,'rgba(46,28,30,.75)'); line(4,.5,'#c79a62');
  for (var i=0; i<5; i++) {
    var x=12+i*18, f=(x-5)/86, y=4+26*f*(1-f), red=!(i%2);
    g.fillStyle='#6b4a3a'; g.fillRect(x-.2,y,.4,2.2);

    var p=g.createRadialGradient(x-.5,y+6.1,.4,x,y+6.2,4.6);
    (red?['#fff0b4','#ff9a4a','#e2492c','#93221c']:['#fffbd8','#ffdc78','#f0a838','#a8641c']).forEach(function (q,j) { p.addColorStop([0,.35,.72,1][j],q); });
    oval(x,y+6.2,3.8,3.5,p);
    g.lineWidth=.22; g.strokeStyle=red?'rgba(110,24,20,.42)':'rgba(140,80,20,.42)';
    [.36,.74].forEach(function (k) { g.beginPath(); g.ellipse(x,y+6.2,3.8*k,3.5,0,0,pi*2); g.stroke(); });
    g.beginPath(); g.moveTo(x-3.7,y+6.2); g.quadraticCurveTo(x,y+7,x+3.7,y+6.2); g.stroke();
    round(x-1.7,y+2.1,3.4,1.1,.4,side(x-1.7,3.4,gold)); round(x-1.5,y+9.2,3,1,.4,side(x-1.5,3,gold));
    g.beginPath(); g.moveTo(x-.55,y+10.2); g.lineTo(x+.55,y+10.2); g.lineTo(x+.8,y+13); g.lineTo(x-.8,y+13); g.closePath(); g.fillStyle=red?'#c43a30':'#d9912c'; g.fill();
  }
  return c;
}
function town(v,g,t) {
  var c = v._festival || (v._festival = lamps());
  for (var row=0; row<2; row++) {
    var x = 130, y = 61+96*row;
    g.drawImage(c,x,y,66,32);
    for (var j=0;j<5;j++) {
      var u = 12+j*18, f = (u-5)/86;
      light(g,x+u*66/96,y+(10+26*f*(1-f))*32/36,8,'#ffb333',0.32+0.11*sin(t*2+j*4));
    }
  }
  if (v.maps && v.maps[0] && v.maps[0]._w3) {

    for (var i=0;i<6;i++) {
      var p=(t*0.22+i/6)%1;
      light(g,36.5+9*p+2*sin(t*.8+p*6),35-p*25,2.6+p*7.5,'#d9d3d0',0.62*(1-p));
    }
  }
}
function wing(g,x,y,t,c) {
  g.save(); g.translate(x,y);
  var flap=sin(t*6)*2.3;
  g.lineWidth=0.8; g.strokeStyle='#292635'; g.fillStyle=c;
  g.beginPath(); g.moveTo(-5,-1); g.lineTo(-1,0); g.quadraticCurveTo(-2,-2,-5,-3-flap);
  g.quadraticCurveTo(0,-4-flap,1,-1); g.lineTo(4,-1); g.lineTo(5,0);
  g.lineTo(2,0); g.quadraticCurveTo(-1,2,-5,-1); g.fill(); g.stroke();
  g.restore();
}
function wildlife(v,g,t) {
  var th=v.theme, w=v.W/v.k, h=v.H/v.k, cx=v.cam.x, cy=v.cam.y;
  var i, x, y, p, q;
  if (th==='grass'||th==='meadow') {

    var gx=Math.floor(cx/83), gy=Math.floor(cy/85), n=0;
    for (var j=gy;j<=gy+4;j++) for (i=gx;i<=gx+3;i++) {
      x=i*83+36+11*sin(i+j*4+t*0.8); y=j*85+43+6*cos(i*3+j+t);
      if (x<0||y<0||x>=v.mw*16||y>=v.mh*16||x<cx||x>cx+w||y<cy||y>cy+h) continue;
      if (!v.map.rows[y>>4] || v.map.rows[y>>4][x>>4]!=='.') continue;
      g.fillStyle='#25322655'; g.fillRect(x-1.5,y+4,3,1);
      q=0.7+1.8*Math.abs(sin(t*8+i+j));
      g.fillStyle=(i+j)%2?'#ffac26':'#91e5ff';
      g.fillRect(x-q,y-1,q*2,1.8); g.fillRect(x-q*0.7,y+0.8,q*1.4,0.8);
      g.fillStyle='#453344'; g.fillRect(x-0.4,y-0.5,0.8,2.5);
      if (++n===4) return;
    }
  } else if (th==='coast'||th==='isle'||th==='highland'||th==='desert') {
    p=(t+2)%13/9;
    if (p>1) return;
    for (i=0;i<3;i++) {
      x=cx-12+(w+52)*p-i*12; y=cy+h*0.39+sin(t*0.82)*6+(i===1?-8:i*5);
      wing(g,x,y,t+i*2,th==='coast'||th==='isle'?'#fffdf1':'#805739');
    }
  } else {
    var col=th==='lava'||th==='blood'?'#ff9229':th==='styx'?'#91ff9b':th==='nether'?'#da92ff':'#b5edff';
    for (i=0;i<3;i++) {
      p=(t*0.12+i*0.377)%1; q=sin(pi*p);
      x=cx+w*((i*0.618+0.14)%1)+4*sin(i+t); y=cy+h*(0.23+0.47*((i*0.41)%1))-13*p;
      light(g,x,y,5*q,col,0.40*q,true);
    }
  }
}
V.drawAmbient = function (g,dt) {
  var result=prev.apply(this,arguments);
  if (!DS.G||this!==DS.G.view||!this.sim||this.sim.combat||DS.G.scn||!this.map) return result;
  var village=this.sim.mode==='town';
  if (!village&&this.sim.mode!=='zone') return result;
  var move=!this.lite&&!this.calmN&&!DS.fxFreeze&&!DS.fxLite()&&DS.ART!=='pixel';
  g.save();
  try {
    if (village) town(this,g,move?this.time:0);
    if (move) wildlife(this,g,this.time);
  } finally { g.restore(); }
  return result;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, ambient = V.drawAmbient;
var day = ['#102948','#fff4ac','#fffdd2'], autumn = ['#4b203b','#ffbf58','#ffedaa'];
var frost = ['#212960','#acecff','#f8ffff'], night = ['#160e39','#b197ff','#f6e8ff'];
var ember = ['#280e37','#ff7835','#ffe179'], bog = ['#14243f','#83ecbe','#d3ffdb'];
var moods = { desert:autumn, canyon:autumn, war:autumn, tomb:night, nether:night, moon:night,
  blood:ember, lava:ember, volcano:ember, snow:frost, sky:frost, styx:bog, swamp:bog, plague:bog };
function surface(w,h) {
  var c = document.createElement('canvas');
  c.width=w; c.height=h; return c;
}

function sky(p) {
  var c=surface(320,320), g=c.getContext('2d'), seed=843, tau=Math.PI*2;
  function r() { seed=(seed*25173+13849)%65536; return seed/65536; }
  function spot(x,y,a,b,color,alpha) {
    g.save(); g.translate(x,y); g.scale(a,b);
    var grad=g.createRadialGradient(0,0,0,0,0,1);
    grad.addColorStop(0,color); grad.addColorStop(.45,color+'b0'); grad.addColorStop(1,color+'00');
    g.fillStyle=grad; g.globalAlpha=alpha; g.fillRect(-1,-1,2,2); g.restore();
  }

  var hot=p===ember || p===night || p===bog;
  for (var i=0;i<7;i++) {
    var x=47+107*(i%3)+(i>2?24:0), y=39+113*(i/3|0)+23*Math.cos(i*6.7);
    var j, u, v, a;
    spot(x,y,52,35,p[0],.25);
    for (j=0;j<13;j++) {
      a=r()*tau; u=Math.cos(a)*31; v=Math.sin(a)*20;
      spot(x+u,y+v,7+r()*20,5+r()*11,p[0],.10);
    }
    spot(x-21,y+37,46,24,p[1],.21);
    for (j=0;j<35;j++) {
      a=r()*tau; u=Math.cos(a)*r()*37; v=Math.sin(a)*r()*20;
      spot(x-22+u,y+29+v,1+r()*5,1+r()*2.2,p[2],.12+r()*.19);
    }
  }
  if (!hot) {
    g.save(); g.transform(1,0,-.52,1,0,0);
    [42,55,78,174,194,200,269,298,335,357,365,428].forEach(function(x,i){
      var w=[3,12,32,5,18,2][i%6], beam=g.createLinearGradient(x-w,0,x+w,0);
      beam.addColorStop(0,p[1]+'00'); beam.addColorStop(.38,p[1]+'27');
      beam.addColorStop(.48,p[2]+'2b'); beam.addColorStop(1,p[1]+'00');
      g.fillStyle=beam; g.fillRect(x-w,0,w*2,320);
    });
    g.restore();
  }
  g.globalCompositeOperation='destination-in';
  for (var k=0;k<2;k++) {
    var fade=g.createLinearGradient(0,0,k?320:0,k?0:320);
    fade.addColorStop(0,'transparent'); fade.addColorStop(.11,'#fff');
    fade.addColorStop(.89,'#fff'); fade.addColorStop(1,'transparent');
    g.fillStyle=fade; g.fillRect(0,0,320,320);
  }
  var shade=surface(64,48); g=shade.getContext('2d');
  spot(31,24,28,20,p[0],.45);
  for (i=0;i<16;i++) {
    a=r()*tau; spot(31+17*Math.cos(a),24+10*Math.sin(a),9,6,p[0],.20);
  }
  return {color:p,light:c,shade:shade};
}

function paint(v,g) {
  var m=v.map, rows=m.rows, p=moods[v.theme] || (m.season===3?frost:m.season===2?autumn:day);
  var z=v._landLight;
  if (!z || z.color!==p) z=v._landLight=sky(p);
  var x0=v.cam.x, y0=v.cam.y, x1=x0+v.W/v.k, y1=y0+v.H/v.k, x,y;
  var t=v.calmN||DS.fxFreeze ? 0 : v.time;
  var dx=Math.sin(.16*t)*5, dy=Math.sin(.09*t)*3;
  var wet=v.rain && v.rain.length;
  g.imageSmoothingEnabled=true;
  g.beginPath(); g.rect(0,0,v.mw*16,v.mh*16); g.clip();
  g.globalAlpha=wet ? .42 : v.sim.mode==='scn' ? .72 : 1;
  for (y=Math.floor((y0-dy)/320)*320+dy;y<y1;y+=320)
    for (x=Math.floor((x0-dx)/320)*320+dx;x<x1;x+=320)
      g.drawImage(z.light,x,y);
  var sway=1.2*Math.sin(t*.73), top=Math.max(0,Math.floor(y0/16)-2), left=Math.max(0,Math.floor(x0/16)-2);
  var bottom=Math.min(v.mh,Math.ceil(y1/16)+1), right=Math.min(v.mw,Math.ceil(x1/16)+1);
  g.globalAlpha=wet ? .35 : .74;
  for (y=top;y<bottom;y++) for (x=left;x<right;x++) {
    var ch=rows[y][x];
    if (ch==='f') g.drawImage(z.shade,x*16+2+sway,y*16+9,29,18);
    else if (ch==='M' && rows[y+1] && rows[y+1][x]!=='M') g.drawImage(z.shade,x*16-2,y*16+12,27,12);
  }
}

function steps(v,g) {
  var u=v.vu && v.vu[v.sel];
  if (!u || u.dying>=0 || !u.u || u.u.dead || v.calmN || DS.fxFreeze) { v._trail=null; return; }
  var x=u.x*16+8,y=u.y*16+13,r=v._trail,t=v.time;
  if (!r || r.owner!==u || t<r.time || Math.abs(x-r.x)+Math.abs(y-r.y)>22) {
    v._trail={owner:u,x:x,y:y,time:t,foot:1,list:[]}; return;
  }
  var dx=x-r.x,dy=y-r.y,d=Math.sqrt(dx*dx+dy*dy);
  if (d>=6) {
    var cell=v.wet && v.wet[(u.y|0)*v.mw+(u.x|0)];
    r.foot=-r.foot;
    if (!cell || cell===1) r.list.push({x:x-3*dx/d+dy/d*r.foot*2,y:y-3*dy/d-dx/d*r.foot*1.4,angle:Math.atan2(dy,dx),time:t,wet:cell===1});
    if (r.list.length>10) r.list.shift();
    r.x=x;r.y=y;r.time=t;
  }
  var snow=v.theme==='snow'||v.map.season===3;
  for (var i=r.list.length-1;i>=0;i--) {
    var p=r.list[i],a=(t-p.time)/(p.wet ? .58 : snow ? 1.6 : .86);
    if(a>=1){r.list.splice(i,1);continue;}
    g.save();g.translate(p.x,p.y);
    if(p.wet){
      g.strokeStyle='#cbfaff';g.lineWidth=.7;g.globalAlpha=.87*(1-a);
      g.beginPath();g.ellipse(0,0,2+6*a,1+3*a,0,0,Math.PI*2);g.stroke();
    }else{
      g.rotate(p.angle);g.globalAlpha=.47*(1-a);g.fillStyle=snow?'#324864':'#3c251e';
      g.fillRect(-2,-.75,1,1.5);g.fillRect(-.6,-1,2,2);
      g.fillStyle=snow?'#fff':v.theme==='grass'?'#e6f09b':'#ffdb9a';
      g.globalAlpha=.65*Math.max(0,1-2*a);
      g.fillRect(-2-6*a,-1-6*a,1.4,.75);g.fillRect(-1-8*a,1+5*a,1,1);
    }
    g.restore();
  }
}
V.drawAmbient = function (g,dt) {
  if (DS.G && this===DS.G.view && this.sim && this.map && this.map.rows &&
      (this.sim.mode==='town'||this.sim.mode==='zone'||(this.sim.mode==='scn'&&DS.G.scn&&!DS.G.scn.pit)) &&
      !this.lite && !this.lowFx && !DS.fxLite() && DS.ART!=='pixel' && (!DS.gfxOpt || DS.gfxOpt.cloud!==0)) {
    g.save();
    try { paint(this,g); } finally { g.restore(); }
    steps(this,g);
  }
  return ambient.apply(this,arguments);
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, draw = V.drawWater;
var marsh = {grass:1,lake:1,jungle:1,swamp:1,ruins:1,highland:1};
var dusk = {tomb:1,styx:1,nether:1,plague:1,rot:1,blood:1,palace:1};
var tint = {moon:'#def2ff',snow:'#cafeff',sky:'#ffe4ff',desert:'#fff0b0',canyon:'#ffdea4',coast:'#fffdeb',swamp:'#dcffa3'};
function ripple(g,x,y,r,a) {
  g.globalAlpha = a;
  g.beginPath();
  g.ellipse(x,y,r,r*.42,0,.15,2.57);
  g.moveTo(x-r*.9991,y+r*.0175); g.ellipse(x,y,r,r*.42,0,3.1,5.7);
  g.stroke();
}
function reeds(g,x,y,w) {
  g.save(); g.translate(x,y);
  g.globalAlpha=.42; g.fillStyle='#0b3141';
  g.beginPath(); g.ellipse(0,0,3.3,1,0,0,6.29); g.fill();
  g.globalAlpha=.60; g.fillStyle='#194c48'; g.beginPath();
  g.moveTo(-1.7,0);g.lineTo(-3+w,-5);g.lineTo(-.4,-1.9);g.lineTo(.3+w,-7.3);
  g.lineTo(1,-2);g.lineTo(3.5+w,-4);g.lineTo(1.3,0);g.fill();
  g.strokeStyle='#a9da72'; g.lineWidth=.55;
  g.beginPath();g.moveTo(-1,0);g.lineTo(-2+w,-3.9);g.moveTo(.1,0);g.lineTo(.25+w,-6);g.moveTo(1,0);g.lineTo(3+w,-3.7);g.stroke();
  g.fillStyle='#ffd585';g.beginPath();g.ellipse(w+.25,-6.5,.63,1.15,0,0,6.29);g.fill();g.restore();
}

function fish(g,x,y,t,h,vertical,ink) {
  var a = t*(.48+(h%7)*.047)+h%17, u=Math.sin(a), v=Math.cos(a), tail=Math.sin(t*7+h)*1.25;
  g.save();g.translate(x,y);
  if(vertical)g.rotate(1.5708);
  g.translate(8+8*u,2.1*v);g.rotate(Math.atan2(-2.1*u,8*v));
  g.fillStyle=ink;g.globalAlpha=.42+.09*u;g.beginPath();
  g.moveTo(3,0);g.quadraticCurveTo(2,-2.8,-2.6,0);
  g.lineTo(-4.6,tail-1.6);g.lineTo(-4.1,tail);g.lineTo(-4.6,tail+1.6);
  g.lineTo(-2.6,.15);g.quadraticCurveTo(2,2.7,3,0);g.fill();
  g.globalAlpha=.58;g.fillStyle='#b4e7cd';g.beginPath();g.ellipse(1.1,-.5,.76,.3,0,0,6.29);g.fill();
  g.restore();
}
V.drawWater = function(g) {
  draw.call(this,g);
  if (!DS.G || DS.G.view!==this || !this.wet || this.wetN<=this.lavaN || this.lowFx || this.lite || DS.ART==='pixel' || DS.gfxOpt && DS.gfxOpt.water===0) return;
  var wet=this.wet, w=this.mw, m=this.theme, dark=dusk[m], grass=marsh[m], t=this.calmN || DS.fxFreeze ? 0 : this.time;
  var left=Math.max(0,Math.floor(this.cam.x/16)-1), top=Math.max(0,Math.floor(this.cam.y/16)-1);
  var right=Math.min(w,Math.ceil((this.cam.x+this.W/this.k)/16)), bottom=Math.min(this.mh,Math.ceil((this.cam.y+this.H/this.k)/16));
  var i,x,y,h,X,Y,p,s,n=0,f=0;
  g.save();g.strokeStyle=g.fillStyle=tint[m] || (dark?'#bdabe2':'#b7ffef');g.lineWidth=.43;

  for(y=top;y<bottom && n<48;y++)for(x=left;x<right && n<48;x++){
    i=y*w+x;if(wet[i]!==1)continue;
    h=(Math.imul(x+27,73856093)^Math.imul(y+21,19349663))>>>0;
    X=x*16+8;Y=y*16+8;
    if(y>0 && !wet[i-w] && (h&3)!==1){
      s=Math.sin(t*1.25+(h>>8&31));
      if(grass && (h&4))reeds(g,X+(h>>6&3)-2,Y-1,.5*s);
      else {
        g.globalAlpha=(dark ? .21:.47)+.12*s;
        g.beginPath();g.moveTo(X-5,Y-5+s);g.quadraticCurveTo(X-2,Y-4+s,X+1,Y-5+s);
        g.moveTo(X+2,Y-5.5+s);g.lineTo(X+4,Y-6+s);g.stroke();
      }
      n++;
    }
    if(h%17===1 && f<5 && !dark){
      if(x+1<w && wet[i+1]===1){fish(g,X,Y,t,h,false,'#072943');f++;}
      else if(wet[i+w]===1){fish(g,X,Y,t,h,true,'#072943');f++;}
    }
    if(h%5!==2)continue;
    p=(t*.18+(h>>>8)%100*.01)%1;
    if(p<.43){
      s=p/.43;ripple(g,X,Y,1+s*6,(dark ? .38:.60)*(1-s));
      if(s>.28)ripple(g,X,Y,s*5-1,(dark ? .23:.42)*(1-s));
      n++;
    }
  }
  g.restore();
};
})();

;document.getElementById('firstLight').parts++;
