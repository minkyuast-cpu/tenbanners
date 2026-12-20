// 첫 화면의 별빛. 성과 열 가문을 그리는 기존 캔버스는 그대로 두고, 하늘과 문장만 겹친다.
(function () {
  'use strict';
  if (typeof document === 'undefined' || !document.head || document.getElementById('dawn-title')) return;
  function image(w, h, body) {
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' + body + '</svg>') + '")';
  }
  // 작은 화면에서도 날개 깃과 보석의 계단 모양을 알아볼 수 있게 좌우를 같은 칸에 맞춘다.
  var wing = '<path fill="#f8d693" d="M0 5H15V7H24V9H31V12H25V11H16V9H8V7H0ZM10 11H18V13H30V15H20V14H14V13H10ZM21 16H31V18H25V17H21Z"/>';
  var crest = image(84, 24, wing + '<g transform="translate(84 0) scale(-1 1)">' + wing + '</g>' +
    '<path fill="#ffefba" d="M30 4h3v3h3v2h3V5h2V1h2v4h2v4h3V7h3V4h3v5h-2v5h-2v3H34v-3h-2V9h-2Z"/>' +
    '<path fill="#cc894e" d="M33 11h3v2h12v-2h3v4h-2v2H35v-2h-2ZM34 19h16v2H34Z"/>' +
    '<path fill="#633449" d="M41 7h2v2h2v5h-2v2h-2v-2h-2V9h2Z"/><path fill="#5ffbe2" d="M41 9h2v4h-2Z"/>');
  // 빛줄기는 처음 한 번만 만들어 둔다. 매 프레임 그리거나 게임의 난수를 쓰지 않는다.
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
  var style = document.createElement('style');
  style.id = 'dawn-title';
  style.textContent =
    '#s-title .title-top{position:relative}' +
    '#s-title.tsc .tsc-cv{filter:saturate(1.32) brightness(1.28)}' +
    '#s-title.tsc .tsc-bg:before{content:"";position:absolute;z-index:1;inset:0 0 auto;height:100vh;height:100dvh;pointer-events:none;mix-blend-mode:screen;background:' +
      skyImage + ' center top/100% 54% no-repeat,radial-gradient(ellipse 63% 24% at 25% 42%,#1e659477,transparent),radial-gradient(ellipse 54% 28% at 84% 37%,#613aba65,transparent),linear-gradient(#11173377,transparent 56%,#05071544)}' +
    '#s-title.tsc .tsc-bg:after{z-index:2}' +
    '#s-title .title-top:before{content:"";position:absolute;bottom:calc(100% - 9vh);left:50%;width:84px;height:24px;transform:translateX(-50%);background:' + crest + ' center/contain no-repeat;filter:drop-shadow(0 0 8px #ffc65d55);pointer-events:none}' +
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
  document.head.appendChild(style);
})();
