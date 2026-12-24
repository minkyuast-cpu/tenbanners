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
// 빵 봉투와 줄 끝의 팻말은 한빛탑 아래 같은 자리에서 다시 만난다.
// 줄에 붙은 소품 이름만 읽는다. 전환·앞 줄·다시 보기 모두 같은 그림을 쓴다.
function parcelArt(k) {
  var ink='#14162d',paper='#ffdfa5',red='#ae4034',gold='#f6b55d', table='#573237';
  function oval(x,y,w,h,c){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>';}
  function put(x,y,s,a){return group('transform="translate('+x+' '+y+') scale('+s+')"',a);}
  function label(y,t,color,size){return '<text x="0" y="'+y+'" font-family="TBTitleB, sans-serif" font-size="'+size+'" text-anchor="middle" fill="'+color+'" font-weight="700">'+t+'</text>';}
  function sign(){
    return r(-7,0,14,201,table)+r(-5,0,4,198,gold)+
      p('M-103-55L97-55L108-19L100 45L-98 50L-110 24Z','#5e2635')+
      r(-96,-46,191,84,'#862e38')+r(-94,-45,188,4,paper)+r(-93,30,187,3,gold)+
      label(13,'줄 끝','#fff3ca',49)+dot(-82,-7,4,paper)+dot(82,-7,4,paper);
  }
  function loaf(){
    var crust=p('M-121 10Q-118-49-43-75Q26-102 90-52Q152 0 109 43Q77 74-30 64Q-118 58-121 10Z','#833d2c')+
      oval(0,-7,119,64,'#bb5826')+oval(-6,-20,107,59,'#e48333')+oval(-22,-29,76,42,gold);
    return crust+times(81,function(i){
      var x=104*Math.cos(i*2.4)*Math.sqrt(i/81),y=-15+60*Math.sin(i*2.4)*Math.sqrt(i/81),z=4+i*3%8;
      return dot(x,y+3,z,'#ad4e29')+dot(x,y,z,['#ffcf7b','#f39b43','#f9b151'][i%3])+dot(x-2,y-4,z*.45,paper);
    });
  }
  function fruit(t){
    if(t==='mango')return p('M-22-15L9-28L28-10L18 17L-13 24L-26 9Z','#e87f28')+p('M-22-15L8-28L28-10L-5 2Z','#ffe484')+p('M-22-15L-5 2L-13 24L-26 9Z','#ffb523');
    if(t==='winter')return p('M0-29Q44 5 17 21Q0 31-19 19Q-40 1 0-29Z','#743329')+oval(-3,15,18,8,'#e2a764')+oval(-10,-3,7,10,'#b9633c');
    return p('M0 27Q-31 14-22-14Q-16-30 0-25Q23-29 24-7Q23 16 0 27Z','#d73e44')+
      oval(-6,-4,14,18,'#ff6051')+p('M-20-18L-10-27L-6-37L3-28L15-34L18-21L4-23L-4-14L-7-23Z','#4e8841')+
      times(6,function(i){return dot(i%3*11-11,Math.floor(i/3)*12-7,2,'#ffe08a');});
  }
  function cake(t){
    var jam=t==='mango'?'#f7a333':t==='winter'?'#955437':'#bf3342';
    var a=oval(0,104,163,42,'#8d6675')+oval(0,94,164,42,'#fff1cc')+oval(0,92,143,32,'#ce9e7a');
    for(var n=1;n>=0;n--){
      var h=n*71;
      a+=put(0,h,1,oval(0,10,125,29,'#5d2931')+r(-125,-49,250,60,'#f8c77f')+
        oval(0,-4,125,29,'#feecc3')+r(-125,-47,250,44,'#fff0d6')+
        times(7,function(i){var x=33*i-99;return oval(x,-11-x*x/580,14,18,jam)+oval(x,-9-x*x/580,8,13,'#fff2b578');}));
    }
    return a+oval(0,-51,125,35,'#fff7e4')+
      times(16,function(i){return put(95*Math.cos(i*2.4)*Math.sqrt(i/16),-86+i*3,1.15,fruit(t));});
  }
  function family(x,y,size,flag){
    var a=dot(0,-67,17,ink)+p('M-17-53Q0-65 17-53L24-5L12 0L9 28H2L0 3L-5 28H-12L-14 0L-28-5Z',ink);
    if(flag)a+=p('M-6-52Q-54-62-79-44L-34-39L-14-29L10-48Z',red);
    return put(x,y,size,a);
  }
  function post(x,y,size,facing){
    return put(x,y,size,group('transform="scale('+facing+' 1)"',
      r(-6,0,12,244,table)+r(-4,0,3,244,gold)+
      p('M-65-23H30L30-37L74 0L30 37V23H-65Z','#6c3032')+
      p('M-60-18H35V-27L66 0L35 27V18H-60Z',gold)+
      p('M-43-4H22V-13L43 0L22 13V4H-43Z',table)));
  }
  if(k==='line'||k==='arrows'||k==='high'){
    var crowd=r(0,557,900,243,ink)+times(13,function(i){return family(45+68*i,525,1+i%3*.27,false);});
    if(k==='high'){
      // 바르간의 지게에 올라타 한빛탑 쪽으로 외치는 보리.
      return crowd+l('M363 251L440 501M359 341H473',table,17)+l('M359 252L437 501M361 337H466',gold,5)+
        family(421,303,1.24,true)+l('M426 243L462 226L476 207',ink,11)+
        p('M363 557V443Q369 384 449 373L494 373Q558 378 578 437L603 557Z','#302641')+
        dot(475,345,44,'#302641')+l('M391 395L510 522M510 386L390 524','#9f5e42',15)+
        dot(450,459,17,gold)+dot(450,459,10,table)+
        put(541,189,.85,sign())+l('M556 435L568 381L541 342','#302641',26)+dot(541,342,17,'#302641');
    }
    var signs=k==='arrows'?post(277,365,.85,1)+post(622,365,.85,-1)+post(213,453,1.12,1)+post(686,453,1.12,-1):'';
    return crowd+signs+put(442,341,1.1,sign())+family(492,523,1.5,true)+l('M485 466L460 474L442 453',ink,13);
  }
  if(k==='ride')return r(0,541,900,259,ink)+family(489,494,1.8,false)+family(367,494,1.63,false)+family(427,507,1.2,true)+
    l('M485 420Q464 397 426 406M374 432L414 451',ink,12)+
    put(575,517,.91,l('M-47 0H10L-26-54H-50M10 0L48-48H-19L-47 0M60 0L43-72H67',ink,6)+
      '<g fill="none" stroke="'+ink+'" stroke-width="6"><circle cx="-47" r="34"/><circle cx="60" r="34"/></g>');
  if(k==='tower'){
    var s=l('M-223-75H223M-182-75L-242 15H-122L-182-75M182-75L122 15H242L182-75',gold,5);
    [-182,182].forEach(function(x){
      s+=put(x,0,1,p('M-69 13Q0 105 69 13Z',gold)+p('M-35 12V-19L0-40L35-19V12Z',ink)+r(-15,-16,9,13,paper)+r(6,-16,9,13,paper));
    });
    return put(450,446,.87,s+dot(0,-86,18,paper)+p('M0-127L8-95L41-86L8-76L0-45L-8-76L-41-86L-8-95Z','#fff3c6')+
      family(0,68,1.55,false)+l('M-20 17L-63-35L-75-72M20 17L63-35L75-72',ink,16)+p('M-12-9L-69 116L51 98L9-12Z','#23234a')+l('M-28-17L0 16L27-17',gold,4));
  }
  var board=r(0,455,900,345,table)+times(9,function(i){return r(0,458+39*i,900,3,'#ba695455');});
  if(k==='parcel'){
    var bag=times(5,function(i){return group('transform="translate('+(-52+i*14)+' 0) rotate('+(-16+i*7)+')"',
      r(-110,-111,220,220,'#895335')+r(-106,-108,212,211,i===4?paper:'#df9959')+r(-106,-104,212,17,'#eeaf67'));});
    return board+put(449,430,.96,bag+label(-14,'아빠',red,52)+put(36,87,.87,loaf()));
  }
  if(k==='winter')return board+put(330,427,.64,cake('berry'))+put(570,427,.64,cake('mango'))+put(450,485,.86,cake('winter'));
  return board+put(450,454,1.12,cake(k));
}

DS.parcelArt=function(k){
  var scene=k==='ride'?'dawn':k==='tower'?'below':'river';
  var body=DS.daejeonArt(scene);
  return body.slice(0,-6)+group('data-bakery="'+k+'"',parcelArt(k))+'</svg>';
};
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
