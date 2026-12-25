// 전민동의 대화공단, 엑스포코아, 중앙광장과 근린공원. 예전 그림(도트)에서 지도와 칼 뽑기에 쓴다. 고급 차림은 3D 렌더(world3d.js · tools/blender/world_b4.py)를 쓴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
// 꽃수레는 한 번 나갔다 돌아올 때까지 같은 길을 간다. 가게를 다시 그릴 때는 이야기를 넘기지 않는다.
// 전투나 저장에는 관여하지 않는다. 들판에서 마을 일을 볼 때도 그곳을 떠날 때까지 같은 장면이다.
// buildZone은 같은 지도를 돌려준다. 지도 객체가 아니라 입장할 때마다 새로 만든 전투판에 매단다.
var walk = new WeakMap();
function today() {
  var board = DS.G.sim || DS.G.save || DS.G;
  if (!walk.has(board)) walk.set(board, {from:'',arrived:false});
  return walk.get(board);
}
DS.streetVisit = function (k) {
  var v = today();
  if (k === 'blades' && v.from) v.arrived = true;
  if (!v.from && (k === 'item' || k === 'forge')) v.from = k;
};
DS.cartAtPark = function () { return today().arrived; };
DS.streetTalk = function (k) {
  var v = today(), a = v.arrived, herbs = v.from === 'item';
  if (v.from && k === 'blades') return herbs ?
    '깻잎 꽃다발은 난생처음이네. 손주 녀석, 내가 쌈 좋아하는 건 또 어떻게 알았대?' :
    '끼익, 끼익. 저 소리 들리지? 눈 감고도 우리 손주 오는 줄 안다니까.';
  if (k === v.from) {
    if (herbs) return a ? '할머니가 좋아하셨죠? 내일은 상추도 한 단 껴 달래요.' :
      '꽃수레 꼬마가 꽃 사이에 깻잎을 꽂아 갔어요. 근린공원 할머니 드린대요.';
    return a ? '아, 할머니 들으시라고? 하마터면 양쪽 다 고칠 뻔했네.' :
      '꽃수레 꼬마가 바퀴 한쪽만 기름칠해 달래. 꼭 한쪽은 삐걱대야 한대.';
  }
  if (a && k === 'church') return herbs ? '공원에서 쌈 잔치가 났어요. 전 밥만 챙겨 갔는데 설거지는 제 몫이래요.' :
    '종을 치려고 줄을 잡았더니 공원에서 끼익. 오늘은 그 애가 한발 빨랐어요.';
  return '';
};
if (typeof document === 'undefined') return;
// 문은 가운데, 발밑은 46번째 줄. 공원의 빈 받침은 뽑기 연출에서 움직이는 칼끝과 맞춘다.
// 순임의 은비녀와 동그란 안경. 작은 초상이라도 영웅관 접수원과 구별한다.
DS.parkKeeper = function () {
  return '<svg aria-hidden="true" viewBox="0 0 36 36" width="36" height="36" shape-rendering="crispEdges">'+
    '<path fill="#291e32" d="M13 2H23V5H26V8H29V12H31V21H28V24H24V26H29V30H32V36H4V30H7V26H12V24H8V21H5V12H7V8H10V5H13Z"/>'+
    '<path fill="#afacc3" d="M14 4H22V9H25V11H28V13H29V20H7V12H9V9H14Z"/>'+
    '<path fill="#fff8f0" d="M14 4H20V6H14ZM11 9H23V11H15V13H11V17H8V12H11Z"/>'+
    '<path fill="#ffbb7f" d="M11 15H15V13H25V17H28V21H25V24H21V27H15V24H11V21H8V17H11Z"/>'+
    '<path fill="#d95b60" d="M10 27H26V31H22V36H13V31H10ZM23 3H27V7H23Z"/>'+
    '<path fill="#578e80" d="M5 36V31H8V28H11V31H15V36ZM21 36V31H25V28H28V31H31V36Z"/>'+
    '<path fill="none" stroke="#4f3643" stroke-width="1.5" d="M10 16H17V21H11V20H10ZM19 16H26V20H25V21H19ZM17 17H19M16 23H20M13 18H15M21 18H23"/>'+
    '<path stroke="#ffdb72" stroke-width="2" d="M9 7H25M17 31H20"/></svg>';
};
var cache = {};
DS.streetArt = function (k, se, empty) {
  if (k !== 'item' && k !== 'forge' && k !== 'blades' && k !== 'arena') return null;
  se = (se | 0) & 3;
  var key = k + se + (empty ? 'e' : '');
  if (cache[key]) return cache[key];
  var c = document.createElement('canvas'); c.width=96; c.height=92;
  var g=c.getContext('2d'), ink='#292236', stone='#75738a', cream='#fff1c6', gold='#ffc459', sun='#fff19f',
      roof='#c55538', leaf='#367356', pine='#214c48', snow=se===3;
  g.scale(2,2);
  function r(x,y,w,h,col) { g.fillStyle=col; g.fillRect(x,y,w,h); }
  function d(x,y,col) { r(x,y,1,1,col); }
  function box(x,y,w,h,col) { r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,col); }
  function flower(x,y,col) { r(x-1,y,3,1,col);r(x,y-1,1,3,col);d(x,y,gold); }
  function bush(x,y,n,col,lit) {
    r(x-n+1,y-n+2,n*2-2,n*2-3,col);r(x-n+2,y-n+1,n*2-4,n*2-2,col);r(x-n,y-n+3,n*2,n*2-5,col);
    r(x-n+2,y-n+2,n,2,lit);r(x-n+3,y-n+1,n,1,lit);r(x-n+1,y-n+3,2,2,lit);
    if(snow) r(x-n+2,y-n+1,n+1,2,'#eef8ff');
  }
  function tree(x,y) {
    var dark=['#9e4960','#20614d','#a04227','#34526a'][se], mid=['#e87986','#429151','#e47c24','#a2bed0'][se], hi=['#ffcfb9','#a1c849','#ffca49','#fff6ff'][se];
    box(x-2,y-1,5,15,'#884734');r(x-1,y+5,1,6,'#bc6c3c');
    bush(x,y-1,10,ink,dark);bush(x-4,y-2,7,dark,mid);bush(x+5,y-1,6,dark,mid);bush(x+1,y-6,8,mid,hi);
    bush(x-5,y-4,5,mid,hi);bush(x+5,y-3,5,mid,hi);
    for(var i=0;i<15;i++) d(x-7+i*7%14,y-8+(i*5%10)+Math.floor(i/3),i%2?cream:hi);
  }
  function park() {
    r(3,29,42,14,pine);r(1,32,46,9,leaf);r(4,34,40,7,snow?'#d2e3ef':'#94b654');
    for(var i=0;i<4;i++) r(20-i*2,35+i*3,9+i*4,2,'#f1c48b');
    tree(10,22);tree(38,20);
    for(i=0;i<6;i++) bush(4+i*8,31,4,pine,leaf);
    // 등을 기댈 나무 벤치와 노란 가로등
    r(3,35,14,2,ink);[4,14].forEach(function(x){r(x,29,1,10,ink);});
    [29,31,34].forEach(function(y){r(3,y,14,2,'#973c26');r(3,y,14,1,'#f7af59');});
    r(38,22,2,17,ink);r(37,37,4,2,stone);box(36,18,6,7,gold);r(37,19,3,4,sun);
    r(35,18,8,1,ink);r(37,16,4,2,ink);d(39,15,gold);
    for(i=0;i<2;i++){
      var x=i?34:2; bush(x+5,40,5,pine,leaf);
      for(var j=0;j<4;j++)flower(x+2+j*2,39+j%2*2,j%2?'#ff7673':cream);
    }
    box(16,33,18,6,stone);box(18,26,14,10,'#ada7a1');r(19,27,12,2,cream);
    r(22,26,6,1,ink);r(24,30,2,4,'#996539');r(23,31,4,2,gold);d(24,31,sun);
    if(!empty) {
      box(23,9,4,18,'#9ed7ed');r(24,12,1,14,'#ffffff');r(24,5,2,9,ink);
      box(23,4,4,4,gold);r(18,13,14,3,ink);r(19,13,12,2,gold);box(23,12,4,4,'#28d6ae');
      r(27,18,1,5,sun);r(25,20,5,1,sun);
    }
  }
  // 전민동 중앙광장. 반원으로 이어진 벽돌 관람석, 가운데 겨루는 모래판과 양쪽 응원 깃발.
  function plaza() {
    var tile=snow?'#e5f7ff':'#ffcf91', brick='#a64a35', clay='#db7551', shade='#733848', sand='#e7a05e';
    function oval(cx,cy,w,h,col) {
      for(var y=-h;y<=h;y++){
        var dx=Math.round(w*Math.sqrt(1-y*y/((h+.35)*(h+.35))));
        r(cx-dx,cy+y,2*dx,1,col);
      }
    }
    // 아케이드의 양쪽 끝에서 쳐다보는 두 응원석
    [0,1].forEach(function(i){
      var x=i?41:6, col=i?'#4288db':'#ef4b42', top=i?'#90e1ff':'#ff9c55';
      box(x-1,5,3,19,'#e0ab55');box(x-1,3,3,3,gold);
      for(var n=0;n<7;n++){
        var len=8-Math.floor(n/2), left=i?x-len:x+1;
        r(left,7+n,len,1,ink);r(left+1,7+n,len-2,1,n<2?top:col);
      }
      d(i?x-3:x+3,10,cream);
    });
    oval(24,32,24,11,ink);
    // 탑과 아파트 사이로 열린 적벽돌 아치
    for(var j=0;j<7;j++){
      var x=3+6*j,y=8+Math.round(Math.pow(j-3,2)*.85);
      box(x-1,y,8,17,brick);r(x,y+1,6,3,tile);r(x,y+4,6,1,shade);
      r(x+1,y+6,4,9,ink);r(x+2,y+5,2,1,ink);
      r(x+1,y+10,4,3,'#eda445');r(x,y+6,1,7,clay);d(x+2,y+8,cream);
      r(x-1,y-1,8,2,ink);r(x,y,6,1,snow?'#ffffff':cream);
    }
    oval(24,29,24,11,ink);
    for(var i=0;i<3;i++) {
      oval(24,29+i,23-i*3,10-i,shade);
      oval(24,28+i,23-i*3,10-i,tile);
      oval(24,29+i,22-i*3,9-i,i%2?brick:clay);
    }
    // 관중과 골드 테두리. 가운데 통로는 항상 비워 둔다.
    for(i=0;i<13;i++) {
      var a=(i+1)*Math.PI/14, px=24+Math.round(Math.cos(a)*19), py=26-Math.round(Math.sin(a)*7)+(i%2);
      if(i===6)continue;
      r(px-1,py,3,3,ink);r(px,py+1,1,1,cream);r(px-1,py+2,3,1,i<6?'#5cc8fa':'#ff6654');
    }
    oval(24,32,15,7,ink);oval(24,32,14,6,'#ffe1a1');oval(24,32,12,5,sand);
    oval(24,32,6,3,cream);oval(24,32,4,2,'#c9793e');
    r(23,31,2,3,gold);r(22,32,4,1,sun);
    for(i=0;i<3;i++){r(19-i*2,38+i*2,10+i*4,3,ink);r(20-i*2,38+i*2,8+i*4,2,i===1?stone:'#a2a0ae');r(20-i*2,38+i*2,8+i*4,1,cream);}
    [5,42].forEach(function(x){bush(x,38,4,pine,leaf);flower(x,36,se===0?'#ff9ead':gold);});
  }
  function mall(expo) {
    var trim=expo?'#217786':'#913d3d', light=expo?'#55d1bf':'#fe8a44', wall=expo?'#e8d2aa':'#c0754e';
    if(expo) {
      box(6,7,36,9,stone);r(8,8,30,3,'#a0b3b9');box(30,3,6,6,'#c9ae89');
      r(33,0,1,5,ink);r(32,0,3,1,cream);
    } else {
      box(33,4,7,14,'#8a4846');box(32,3,9,4,roof);r(34,8,2,5,'#ff9655');
      box(9,9,10,6,stone);
    }
    box(3,12,42,30,wall);r(5,13,2,27,cream);r(41,13,3,27,trim);
    box(2,10,44,5,trim);r(3,11,41,1,light);
    if(snow){ r(2,9,44,3,'#f4faff');r(5,11,6,2,'#ddebf8');r(36,11,7,2,'#ddebf8'); }
    for(var i=0;i<7;i++) {
      var x=7+i*5;box(x,16,5,7,i%3?'#4b6680':gold);r(x+1,17,1,4,i%3?'#87bfcd':sun);
    }
    box(2,23,44,5,trim);r(4,24,40,1,light);
    box(7,29,34,13,'#453142');box(19,29,10,13,'#233047');r(21,32,6,3,'#4c657b');r(24,30,1,11,ink);d(23,36,gold);
    for(i=0;i<3;i++) {
      r(3-i,26+i*2,42+2*i,3,ink);
      for(var j=0;j<9;j++)r(4-i+j*5,26+i*2,4,2,j%2?(i===2?wall:cream):i===2?trim:light);
    }
    box(16,39,16,5,stone);r(17,40,14,1,'#ded7be');r(15,43,18,1,cream);
    if(expo) {
      for(i=0;i<2;i++) {
        x=i?32:5;box(x,36,11,6,'#a46645');r(x+1,37,9,1,gold);
        for(j=0;j<3;j++){r(x+1+j*3,34,3,3,['#d75136','#f9b534','#60af53'][j]);d(x+1+j*3,34,cream);}
      }
      box(18,14,12,10,trim);r(23,15,2,8,cream);r(20,18,8,2,cream);
    } else {
      box(7,32,10,10,stone);r(8,34,8,6,'#9e2e2b');r(9,36,6,4,'#fc761e');r(11,35,2,4,sun);r(10,38,4,2,cream);
      box(31,38,12,4,'#673d31');r(32,33,10,2,'#bccad6');r(35,34,4,4,stone);r(33,37,8,1,'#b4ada5');
      box(17,14,14,10,trim);r(19,16,10,2,cream);r(23,18,3,4,cream);r(21,21,7,1,cream);
    }
    bush(4,40,4,pine,leaf);bush(44,40,4,pine,leaf);flower(3,39,cream);flower(45,40,gold);
  }
  r(3,39,42,6,'#12132855');
  if(k==='arena') plaza(); else if(k==='blades') park(); else mall(k==='item');
  cache[key]=c;return c;
};
})();
