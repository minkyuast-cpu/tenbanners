// 얻은 장비와 가방 안의 장비에 같은 문양을 쓴다. 장비 그림과 안내 글은 원래 것을 그대로 둔다.
// 작은 그림 두 장을 한 번만 만들고, 빛이 지날 때에는 별의 크기와 밝기만 바꾼다.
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
  '#app .lootcall .lcic{position:relative;width:100%;height:clamp(84px,16vh,130px);background:var(--seal) center/contain no-repeat;box-shadow:none;animation:none}' +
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
