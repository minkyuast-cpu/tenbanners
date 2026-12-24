// 전민동에서 바라본 물길. 큰물 뒤 길이 뒤섞인 대전이므로 실제 길 안내로 쓰지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function(){
'use strict';
if(typeof document==='undefined')return;
function times(n,draw){var s='';for(var i=0;i<n;i++)s+=draw(i);return s;}
function r(x,y,w,h,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';}
function p(d,c){return '<path d="'+d+'" fill="'+c+'"/>';}
function l(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';}
function dot(x,y,t,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+t+'" fill="'+c+'"/>';}
function group(a,s){return '<g '+a+'>'+s+'</g>';}
function arch(x,y,col,lit){
  var wires=times(19,function(i){
    var t=(i+1)/20,dx=x+360*t,h=Math.round(y*4*t*(1-t));
    return l('M'+dx+' '+(493-h)+'v'+h,lit,1.6);
  });
  var d='M'+x+' 494q180-'+(2*y)+' 360 0';
  return group('opacity=".72"',wires)+l(d,'#281b39',15)+l(d,col,11)+l('M'+x+' 490q180-'+(2*y)+' 360 0',lit,3);
}
// 한빛탑의 세 다리, 유리 전망대, 가느다란 꼭지.
function tower(){
  return p('M-51 0L-18-103L-7-151H7L18-103L51 0H34L5-103L14 0H-14L-5-103L-34 0Z','#152340')+
    l('M-47 0L-16-100L-6-158M-10 0L0-115M37 0L12-100','#c6dbef',4)+
    p('M-12-123L-8-200L-3-241H3L8-200L12-123Z','#f6ceaa')+r(-1,-270,2,45,'#fef3d7')+dot(0,-269,4,'#ff896a')+
    times(7,function(i){return r(-10+i,-161-i*8,20-i*2,3,'#5e5568');})+
    p('M-58-136L-36-145L-12-150H12L36-145L58-136L45-119L23-114L13-105H-13L-23-114L-45-119Z','#202742')+
    p('M-58-136L-36-145L-12-150H12L36-145L58-136Z','#fce3b9')+r(-53,-133,106,4,'#ff9875')+
    times(16,function(i){return r(-47+i*6,-127,4,5,i%5?'#f3d88e':'#d47d5b');})+
    r(-32,-117,64,3,'#93e1eb')+r(-16,-108,32,2,'#ffc282');
}
function bank(morning,street){
  var gold=morning?'#fff2ce':'#ffd895';
  var blocks=times(34,function(i){
    var h=20+(i*23+i*i*5)%72,x=27*i;
    return r(x,460-h,24,h,i%3?'#374364':'#484d6a')+times(6,function(j){return r(x+4+(j%3)*6,466-h+Math.floor(j/3)*8,3,4,(j+i)%4?'#ffc489':'#273755');});
  });
  return p('M0 392L78 344L143 384L265 330L338 382L411 358L535 403L656 344L729 378L855 311L900 363V490H0Z',morning?'#b7868a':'#5a5682')+
    blocks+(street?group('transform="translate(457 361)"',
      r(0,0,126,97,'#2d3551')+r(0,0,126,6,'#1c273f')+r(112,0,14,96,'#18273c')+
      times(32,function(i){return r(5+13*(i%8),12+18*Math.floor(i/8),10,8,i%3?'#78889c':'#ffcf93');})): '')+
    group('transform="translate(396 459)"',tower())+
    p('M0 451Q54 420 154 449T325 446T526 455T689 446T900 421V488H0Z','#1a2846')+
    times(50,function(i){return dot(i*18,458+i%3,1+i%2,gold);})+
    arch(194,107,'#578bdf','#87ecff')+arch(350,112,'#ee5058','#ffbf97')+
    r(0,490,900,18,'#16182e')+r(0,488,900,4,'#ffe9bf')+r(0,497,900,3,'#ee856a')+
    times(7,function(i){var x=i*149;return p('M'+x+' 507h30l-7 10v17h-16v-17Z','#151c31');})+
    times(24,function(i){return r(i*40,472,2,16,'#273048')+dot(i*40,472,3,'#ffdd97');});
}
// 같은 간판의 이쪽 네 글자와 저쪽 한 글자가 마지막 아침에 비로소 한 줄로 읽힌다.
function sign(scene) {
  var deep=scene==='below', sky=deep?'#163449':'#252443';
  return group('transform="translate(457 '+(deep?458:333)+') scale(.89)" data-expo="'+scene+'"',
    r(0,0,141,34,'#13172d')+r(1,1,139,32,sky)+
    times(5,function(i){
      var on=scene==='dawn'||(deep?i===4:i!==4), x=3+i*27;
      return r(x,3,26,28,on?'#286261':'#202338')+
        '<text x="'+(x+13)+'" y="25" font-size="22" font-weight="700" text-anchor="middle" fill="'+
        (on?'#fff6c5':'#5b5771')+'">'+'엑스포코아'[i]+'</text>';
    })+r(0,34,141,2,deep?'#4d7990':'#ef8053'));
}
// 장면마다 다른 색의 하늘. 수면 아래 같은 도시가 거꾸로 보이고, 밤에는 아래쪽에만 불빛이 남는다.
DS.daejeonArt=function(scene){
  var day=scene==='dawn', deep=scene==='below', strip=scene==='strip', top=day?'#6883aa':deep?'#05132b':'#121633',
    rim=day?'#ffe6b0':deep?'#397791':'#ff9f84', lights=bank(day,!strip), moon=day?'#fff9dd':'#fff1c6';
  var sky=times(50,function(i){return dot(31*i%900,(137*i)%370,1+i%2,'#f1ddba');})+
    dot(578,278,80,'#ffddab19')+dot(578,278,63,'#ffddab29')+dot(578,278,49,moon)+
    p('M451 267l90-6 37 2 19 5h80l73 4H458Zm-343 40 147-9 84 9Z','#ffdcba77');
  var rid='dj-'+scene;
  var svg='<svg xmlns="http://www.w3.org/2000/svg" data-city="'+scene+'" aria-hidden="true" viewBox="'+(strip?'0 156 900 378':'0 0 900 800')+'" preserveAspectRatio="'+(strip?'xMaxYMid meet':'xMidYMid slice')+'">'+
    '<defs><linearGradient id="'+rid+'" x2="0" y2="1"><stop stop-color="'+top+'"/><stop offset=".33" stop-color="'+(day?'#f4ac96':deep?'#125172':'#765881')+'"/><stop offset=".54" stop-color="'+rim+'"/><stop offset="1" stop-color="#081936"/></linearGradient></defs>'+
    r(strip?-3200:0,0,strip?4100:900,800,'url(#'+rid+')');
  if(strip){
    // 가로로 긴 마을 표지에서도 탑 끝과 다리 아래가 보이게, 왼쪽으로만 산등성이를 늘린다.
    return svg+p('M-3200 322H-510L-400 424L-270 283L-138 375L-68 348L0 392V539H-3200Z','#5a5682')+
      sky+lights+group('transform="translate(0 1064) scale(1 -1)"',lights)+'</svg>';
  }
  if(deep){
    // 물속의 도시는 통째로 거꾸로. 달빛이 수면에 부서지는 선에서 반전된다.
    return svg+group('opacity=".58"',sky)+
      group('transform="translate(0 823) scale(1 -1)"',lights)+
      group('transform="translate(0 -245)" opacity=".3"',lights)+
      r(0,284,900,11,'#8df2f0')+r(0,299,900,480,'#04255150')+sign(scene)+
      times(80,function(i){return r((i*87)%899,268+i*29%51,4+i*11%53,i%3+1,i%2?'#fff2cd':'#5482b3');})+
      times(31,function(i){var x=18+i*173%864,y=306+(i*i*3)%359;
        return dot(x,y,4+i%6,'#a7efff39')+dot(x-2,y-2,1.5,'#d8fdff');})+'</svg>';
  }
  svg+=sky+lights+sign(scene)+
    group('transform="translate(0 1064) scale(1 -1)" opacity=".56"',lights)+
    r(0,530,900,5,'#fac989')+times(74,function(i){
      var col=['#ffc987','#68dcec','#293762','#fa9881'][i%4];
      return r((i*189+i*i*17)%880,537+(i*71)%202,7+i*17%57,1+i%3,col);
    });
  var dark='#0e142a', reeds=times(29,function(i){
    var x=67*i%900,y=656+(i*37)%70,sign=x>450?-1:1;
    return l('M'+x+' 770q0-77 '+(sign*18)+' '+(y-770),dark,4)+p('M'+(x+sign*18)+' '+y+'q0-28 '+(sign*24)+'-41q1 27 '+(-sign*24)+' 41',dark);
  });
  // 둔치 자전거와 바구니에 얹은 불빛. 다시 만난 아침에는 나란히 두 대.
  function bike(x){
    var d='M-44 0L-19-39L9-39L-10 0H-44M-10 0L-26-53H-38M-32-53H-18M8-39L34 0M9-39L4-62H-8';
    return group('transform="translate('+x+' 660)"',l(d,dark,5)+
      '<g fill="none" stroke="'+dark+'" stroke-width="5"><circle cx="-44" r="23"/><circle cx="34" r="23"/></g>'+
      p('M13-49H45L40-28H19Z',dark)+dot(30,-55,16,'#f998624d')+dot(30,-55,7,'#ffcb74')+dot(30,-55,4,'#fff6d8'));
  }
  return svg+p('M0 638Q275 695 531 678L900 654V800H0Z',dark)+bike(385)+(day?bike(503):'')+reeds+'</svg>';
};
DS.cityCut=function(id,kind,part){
  if(!part && (id===0 || id===2 || id===4 || id===28))return 'river';
  if((id===10 && (kind==='below' || (kind==='moon' && part))) || (!part && (id===14 || id===15)))return 'below';
  if(id===31 && kind==='roofs')return 'dawn';
  return '';
};
DS.cityHeader=function(){
  return '<div class="dj-town">'+DS.daejeonArt('strip')+'<div><small>대전 · 유성구</small><b>전민동</b></div></div>';
};
})();
