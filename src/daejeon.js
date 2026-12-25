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
  function childHand(size,c){
    return put(0,0,size,p('M-42 94L-48 44Q-104-22-89-28Q-81-36-46 0L-60-85Q-56-103-42-88L-26-21L-33-114Q-26-132-13-116L-4-28L-4-126Q4-143 15-126L18-28L29-103Q41-118 47-96L42-10L46 38L31 82V136H-36Z',c));
  }
  function label(y,t,color,size){return '<text x="0" y="'+y+'" font-family="TBTitleB, sans-serif" font-size="'+size+'" text-anchor="middle" fill="'+color+'" font-weight="700">'+t+'</text>';}
  // 황토 묻은 봉투에서 갈라진 돌로, 짧은 숟가락에서 빈자리로. 같은 위치를 유지해 앞뒤 컷을 잇는다.
  function haze(x,y,radius,color){
    return times(7,function(i){return dot(x,y,radius*(8-i)/8,color);});
  }
  // 원촌교 수면, 대전역 유리, 전민동 창문에 같은 불빛과 휘파람이 비친다.
  function porch(){
    var shot=k.slice(5),blue='#15203e',lake='#184562',cyan='#84e6e6',cream='#fff6c9',peach='#ffb969',
      plum='#3b233a',wood='#8a4a3e',sky=r(0,0,900,800,blue)+haze(435,427,436,'#4997c419')+
      times(53,function(i){return dot(11+i*139%887,80+i*67%326,i%3+1,'#fffaeb99');})+
      dot(589,269,42,'#ffe5b5')+p('M0 397L189 337L329 389L495 323L605 369L784 323L900 386V800H0Z','#1d3a57')+
      times(44,function(i){var x=i*21,y=430-i*29%61;return r(x,y,20,90,blue)+r(x+6,y+8,6,7,i%4?gold:cyan);});
    function move(name,a){return group('class="porch-'+name+'"',a);}
    function lit(x,y,z){
      return put(x,y,z,haze(0,0,131,'#feb45813')+r(-76,-72,152,144,plum)+r(-66,-62,132,124,peach)+
        move('glow',r(-61,-58,122,111,cream)+haze(0,0,115,'#ffca5317'))+
        l('M0-64V68M-68-15H68',wood,9)+r(-85,62,170,13,wood));
    }
    function tune(reply){
      return move('one',l('M294 336Q332 310 366 338',cream,9)+dot(366,338,7,cream))+
        move('two',l('M394 323Q431 288 465 315',cream,9)+dot(465,315,7,cream))+
        (reply?move('answer',l('M607 356C541 460 444 326 346 400Q316 424 344 433T363 406',cyan,10)+dot(607,356,8,cream)):'');
    }
    function house(){
      return r(297,287,306,217,table)+r(310,302,280,199,wood)+
        p('M221 305L448 187L674 305L631 312L449 227L269 315Z',ink)+
        l('M255 301L449 205L649 301','#7883a6',7)+r(290,302,319,19,plum)+
        r(215,496,468,37,plum)+r(215,497,468,7,peach)+
        p('M213 534H688L861 800H34Z',table)+times(7,function(i){return r(60,552+i*36,790,5,plum);});
    }
    if(shot==='Count'||shot==='Call'||shot==='Echo'){
      var glow=shot==='Count';
      return sky+put(285,431,.55,tower())+r(0,444,900,356,lake)+
        times(94,function(i){return r(i*181%894,447+i*23%310,8+i*29%56,3,i%5?'#66d3e45c':'#ffd27c8c');})+
        (glow?lit(450,337,1)+move('wave',put(452,375,.39,childHand(1,plum)))+
          times(11,function(i){return r(395+8*Math.sin(i),451+9*i,110-i*5,5,i%3?peach:cream);}):
          tune(shot==='Echo')+haze(442,478,104,'#95fff419')+oval(444,480,94,17,cyan)+oval(444,480,88,13,lake)+
          oval(444,469,51,24,ink)+oval(439,463,41,19,'#467693')+l('M408 463Q430 447 450 456',cream,5))+
        p('M0 534H223Q355 623 571 578L900 507V800H0Z','#10162c')+
        times(7,function(i){return l('M'+(258+i*64)+' 641v-48l-17-28',blue,6);});
    }
    if(shot==='Glass'||shot==='Clock'){
      return sky+r(309,428,282,372,ink)+dot(450,409,186,plum)+dot(450,409,177,gold)+dot(450,409,168,blue)+
        times(12,function(i){return group('transform="rotate('+30*i+' 450 409)"',r(446,251,8,i%3?13:23,cream));})+
        l('M347 410H450L479 306',peach,12)+dot(450,410,14,cream)+
        (shot==='Glass'?lit(452,413,.88)+move('wave',put(447,432,.34,childHand(1,plum))):tune(false))+
        l('M316 395Q325 296 418 274','#fff3cd54',14);
    }
    function brother(){
      return l('M-21 41L-30 102M19 41L33 102',ink,22)+l('M-30 100H-50M33 100H12',ink,16)+
        dot(0,-59,31,ink)+p('M-31-71Q-13-106 20-79L37-54L21-62L19-25L-13-14L-33-54Z',ink)+
        p('M-26-32Q-55-27-64 64Q0 80 61 64Q49-24 22-30Z',ink)+
        l('M-36-29Q-4-7 34-33',red,12)+p('M18-26Q48-6 87-24L70-7L84 2Q52 14 18-26Z',red)+
        l('M-30-33Q-6-17 18-29',peach,4);
    }
    if(shot==='Door'||shot==='Lamp'||shot==='Tune'||shot==='Home'){
      var door=shot==='Door'||shot==='Home';
      return sky+house()+(door?r(368,316,164,179,plum)+r(382,328,136,168,peach)+
        p('M383 497H518L676 740H203Z','#f6a34c55')+haze(450,407,135,'#ffce791b'):
        lit(450,409,1.13))+
        (shot==='Tune'?put(38,91,.91,tune(true)):shot==='Lamp'?move('wave',put(440,432,.46,childHand(1,plum))):'')+
        (shot==='Home'?move('reach',oval(453,518,121,13,'#28182678')+put(489,403,1.08,brother())+
          l('M399 466L423 508M427 470L446 500',plum,16)+dot(401,405,28,plum)+dot(380,383,12,plum)+
          p('M385 425L361 484Q407 497 448 477L420 424Z',plum)+l('M373 417Q392 445 422 423',cyan,8)+
          l('M417 440L448 425L466 399',plum,15)+dot(448,423,8,peach)):
          put(349,461,.79,brother()));

    }
    // 손금 속의 집, 손바닥을 걷는 두 손가락, 서로의 손에 맨 실.
    var thread=shot==='Thread',pane=shot==='Pane';
    function palm(x,y,z,older){
      var outline=older?ink:plum,skin=older?'#cf8052':'#ffd397',sleeve=older?red:'#24687a';
      return put(x,y,z,group(older?'':'transform="scale(-1 1)"',
        childHand(1,outline)+childHand(.95,skin)+l('M-39-13Q-6 8-23 37M-16 20Q19 14 30-3',older?'#b36543':'#edaa7b',4)+
        p('M-41 63H42L72 333H-72Z',outline)+p('M-37 67H38L65 333H-65Z',sleeve)+
        r(-44,58,88,26,outline)+r(-41,62,82,16,sleeve)+r(-39,65,78,4,older?peach:cyan)));
    }
    function face(){
      return move('reach',dot(437,443,23,plum)+oval(437,444,18,14,peach)+
        p('M415 437Q422 409 449 428L460 442L437 433L423 439L422 470L412 446Z',plum)+
        dot(430,443,2,ink)+dot(445,443,2,ink)+l('M433 450Q438 454 444 450',plum,2)+
        p('M405 486Q438 437 470 486Z',plum)+l('M418 467Q435 485 456 466',red,6));
    }
    var cord='M299 346q20 9 39-1Q448 563 570 313q21 7 36-3';
    return sky+house()+lit(450,414,1.23)+r(0,0,900,800,'#14162d99')+
      palm(thread?353:436,451,1.21,false)+
      (thread?palm(552,416,1.25,true)+move('tie',l(cord,plum,13)+l(cord,'#f4584e',7)+
        l('M592 315q16-19 21-9t-21 9q22 7 16 14t-16-14','#ff7661',5)):
        pane?l('M379 440L437 386L494 440M392 433V492H482V432',wood,7)+face():
          dot(436,454,60,wood)+dot(436,454,54,'#ffda99')+l('M380 454H492',wood,6)+
          put(391,463,1,label(0,'9',plum,25))+put(480,463,1,label(0,'3',plum,25))+
          move('walk',l('M494 343L459 429M532 361L491 433',plum,32)+l('M494 343L459 429M532 361L491 433','#ce7853',25)+
            p('M478 342L503 302L586 258L629 306L554 387L517 373Z',plum)+
            p('M484 340L506 305L583 266L622 306L550 380L516 369Z','#ce7853')+
            l('M553 275L611 339',ink,38)+l('M553 275L611 339',red,30)+
            p('M549 254L831 0H900V165L623 333Z',plum)+p('M559 253L837 0H900V158L624 322Z',red)+
            l('M519 362L534 338','#b36543',4)));
  }
  if(k.indexOf('porch')===0)return group('stroke-linecap="round" stroke-linejoin="round"',porch());
  // 28번 표가 물에 비칠 때부터 다음 날 아침까지. 좁은 화면에서도 두 손과 소품은 가운데 남긴다.
  function seat(){
    var shot=k.slice(4),cyan='#99e2df',mint='#397685',clay='#d6684d',sun='#ffcc76',cream='#fff0ce',
      sea='#122742',plum='#402639',deep='#10162c',wood='#9d5543',fog='#805067';
    function motion(tag,b){return group('class="seat-'+tag+'"',b);}
    function ring(x,y,t,c,w){return '<circle cx="'+x+'" cy="'+y+'" r="'+t+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';}
    function turn(x,y,t,b){return group('transform="translate('+x+' '+y+') rotate('+t+')"',b);}
    function sky(day){
      return r(0,0,900,800,day?'#66384f':sea)+haze(465,456,445,day?'#ffbc6622':'#398caa15')+
        dot(578,310,56,day?cream:'#9ac2cb')+times(34,function(i){return dot(i*97%900,60+i*67%311,i%3+1,'#fff6c977');})+
        p('M0 351L98 311L254 385L380 333L480 389L632 297L802 365L900 283V620H0Z',day?fog:'#225072')+
        times(45,function(i){var y=412-i*31%66;return r(i*20,y,18,145,'#1e2945')+r(i*20+3,y+8,5,6,i%3?sun:mint);})+
        put(372,433,.77,tower())+r(0,423,900,377,deep);
    }
    function water(){
      return r(0,482,900,318,'#103551')+times(105,function(i){
        return r(i*103%900,488+i*19%288,8+i*13%63,i%3+1,i%6?'#7ed3ee56':'#ffd68095');
      });
    }
    function card(n){
      return p('M-53-61H53V-9Q36 0 53 9V61H-53V9Q-36 0-53-9Z',paper)+
        l('M-39-48H39M-39 34H39',red,4)+label(12,n,plum,43)+r(-22,41,45,5,wood);
    }
    function windowBox(){
      return r(-138,-138,276,258,'#25233c')+r(-128,-128,256,238,'#f8ba69')+r(-116,-116,232,217,'#fcdd97')+
        p('M-116 60L40-116H80L-116 93M-60 101L116-85V-61L-38 101Z','#fff8e36a')+
        r(-120,-96,240,12,wood)+r(-150,93,300,21,'#5e3b42');
    }
    function coach(){
      return r(-152,-100,304,170,red)+p('M-163-94L-143-120H145L162-94Z',plum)+
        r(-152,-13,304,9,sun)+r(-160,57,320,13,ink)+
        times(3,function(i){return r(-137+i*95,-83,81,58,plum)+r(-132+i*95,-78,71,49,i===1?cream:gold);})+
        dot(0,-62,15,deep)+p('M-21-30Q-17-56 0-52L39-34L43 23L28 20L22-19Z',clay)+
        dot(36,23,8,paper)+dot(-96,72,23,ink)+dot(96,72,23,ink);
    }
    function bell(){
      return ring(0,12,16,sun,7)+dot(0,132,21,sun)+p('M-99 131Q-67 107-63 63C-60 7 60 7 63 63Q67 107 99 131Z',gold)+
        p('M0 22Q57 28 60 69Q63 108 98 131H16Q31 54 0 22',wood)+
        l('M-72 103H72M-56 60H56M-93 128H93',plum,8)+l('M-42 81Q-44 48-17 42',cream,8);
    }
    function wheel(){
      return ring(0,0,153,deep,21)+ring(0,0,148,cream,6)+times(24,function(i){
        return turn(0,0,i*15,l('M0 0L8-144','#c2ebdfab',3));
      })+dot(0,0,41,ink)+ring(0,0,36,gold,9)+dot(0,0,12,cream);
    }
    function beam(){
      return times(10,function(i){
        var a=i*Math.PI/5, x=Math.round(Math.sin(a)*155), y=Math.round(Math.cos(a)*155);
        return l('M0 0L'+x+' '+y,sun,3)+ring(x,y,34,gold,9)+ring(x,y,25,cream,2)+
          dot(x,y,21,ink)+p('M'+(x-9)+' '+(y-12)+'h19v25l-10-5-9 5Z',i%2?cyan:clay);
      });
    }
    function river(){
      var bank=sky(false)+water(), ropes=l('M-10 648Q302 448 457 497T960 393',deep,24)+
        l('M-10 641Q302 441 457 490T960 386','#d9975e',13);
      if(shot==='Kiln')return sky(false)+haze(450,422,342,'#ee502323')+
        p('M245 555V438A205 205 0 0 1 655 438V555Z',plum)+
        times(11,function(i){return turn(450,432,(i-5)*16,p('M-16-135L-23-187H23L16-135Z',wood));})+
        p('M315 548V424A135 135 0 0 1 585 424V548Z',red)+motion('light',haze(450,447,152,'#ffaf372e'))+
        p('M366 526Q315 460 417 373L404 441Q483 411 466 307Q536 362 523 470L564 413Q577 492 523 526Z',sun)+
        p('M407 526Q384 492 438 443L437 478L482 405Q535 504 487 526Z',cream)+
        r(180,525,540,32,deep)+times(14,function(i){return family(108+i*51,580+i%3*18,.77+i%4*.1,i===6);});
      if(shot==='Gate'||shot==='Quiet'){
        var quiet=shot==='Quiet';
        return sky(false)+r(207,257,486,226,deep)+times(8,function(i){return r(230+i*56,282,48,190,'#2f5a70')+r(230+i*56,282,4,193,mint);})+
          r(198,249,504,29,'#203952')+r(198,248,504,4,cyan)+
          times(2,function(i){var x=i?610:248;return r(x,221,43,310,ink)+r(x+7,221,6,296,mint)+dot(x+21,208,17,quiet?sun:clay);})+
          water()+put(450,464,.9,motion('float',turn(0,0,quiet?0:-13,coach())))+
          times(8,function(i){return l('M'+(145+i*76)+' '+(512+i%3*20)+'l26-4 32 2',cyan,4);})+
          (quiet?put(449,349,.7,microphone()):'');
      }
      if(shot==='Count')return bank+haze(450,431,259,'#1e89a026')+times(27,function(i){
        var x=293+(i%7)*52,y=315+Math.floor(i/7)*65;
        return put(x,y,.42,card(''));
      })+put(604,510,.46,group('opacity=".5"',ring(0,0,51,cream,5)+label(14,'28',cream,38)));
      if(shot==='One'||shot==='All')return bank+times(12,function(i){
        var on=shot==='All'||i===9;
        return put(302+(i%4)*98,323+Math.floor(i/4)*91,.33,on?windowBox()+family(0,51,1.6,true):r(-132,-130,264,244,deep)+r(-103,-111,206,201,'#325376'));
      })+put(459,560,.57,card('28'));
      if(shot==='Line'||shot==='Hold'||shot==='Tow'||shot==='Net'){
        var net=shot==='Net',tow=shot==='Tow',boat=shot!=='Line';
        return bank+put(510,432,.9,turn(0,0,-9,coach()))+
          (net?times(9,function(i){return l('M'+(223+29*i)+' 397l200 154M'+(223+29*i)+' 550l200-151',paper,3);}):'')+
          ropes+family(375,440,1.26,true)+l('M387 385L420 428L428 489',ink,22)+
          (boat?put(383,510,1,p('M-180-48Q-55-2 166-33L128 29H-136Z',tow||net?red:wood)+l('M-181-49Q-54-2 170-32',sun,9)+
          family(-67,-64,.84,false)+l('M-76-114L-38-76L30-60',ink,14)):'')+
          (tow?l('M194 485Q361 538 693 402',cream,10):'');
      }
      if(shot==='Bell'||shot==='Gone'||shot==='Below'){
        var gone=shot!=='Bell';
        return bank+(gone?put(490,431,1.1,tower())+put(478,529,.57,group('opacity=".45"',turn(0,0,15,coach()))):
          put(450,451,1.52,coach()))+(shot==='Below'?times(3,function(i){return oval(463,509+i*26,54+i*44,9,cyan);}):
          gone?put(423,476,.48,motion('float',p('M-130-33L-7-119L85-20L130-46L85 25H-87Z',cream)+p('M-130-33L8-2L130-46L85 25H-87Z',gold))):
          put(452,350,1.26,motion('peal',bell())))+ropes;
      }
      return bank+put(449,419,1.33,windowBox())+dot(439,367,42,deep)+
        p('M371 496Q382 398 420 394L493 396L521 492L496 504L472 452V513H389Z',red)+
        (shot==='Hand'?p('M176 516L430 427Q461 414 470 443Q474 466 446 472L316 533L355 601L261 649Z','#638292')+
        l('M214 514L395 453M348 481L363 515M400 460L414 491',mint,8)+
        l('M483 423L446 445L407 447',paper,25)+dot(410,462,11,paper)+dot(432,457,11,paper):
        p('M418 485L449 438L478 484Z',cream)+p('M379 458L450 481L520 458L482 506H411Z',gold)+oval(379,472,20,11,paper)+oval(515,473,20,11,paper));
    }
    function roof(){
      if(shot==='Rim'||shot==='Brake'){
        return sky(false)+put(542,214,.96,motion(shot==='Rim'?'peal':'still',bell()))+
          l('M450 220L369 333Q330 393 418 459L530 411',gold,8)+
          put(420,461,.81,motion(shot==='Brake'?'pedal':'still',wheel()+l('M-34 0L66-108H106',gold,10)))+
          l('M421 461L563 333L682 461H421L515 298M479 296H562',clay,14)+
          l('M629 316L675 461L734 300',ink,23);
      }
      if(shot==='Ten'||shot==='Lift'){
        var ringed=shot==='Ten';
        return sky(ringed)+haze(451,423,284,'#f9823320')+
          put(451,419,1,motion('light',beam()))+put(451,493,.78,tower())+
          (ringed?times(2,function(i){return put(i?705:193,582,1,times(5,function(j){
            return turn((i?-1:1)*17*j,-11*j,41,l('M0 0h32v19h-32Z','#9885a4',9));
          }));}):family(477,591,1.4,false)+family(412,606,1.04,true)+
          l('M474 540L437 513L437 472M491 540L544 493L563 439',ink,20));
      }
      // 맞잡은 새끼손가락, 그리고 두 손에 겨우 들어가는 딸의 얼굴.
      if(shot==='Pact'){
        var hand=p('M-320 35L-164 8Q-83-66-50-24L2-72Q52-127 67-79Q69-61 33-34L-14 20Q-26 97-104 104L-311 158Z',paper)+
          l('M-135 5Q-75-32-43 16L-19 0M-90 1Q-52 20-67 56M-119 19Q-94 42-111 72',wood,7)+
          p('M-308-5L-180-6L-145 133L-332 189Z',mint);
        return sky(true)+put(452,420,.91,hand+group('transform="rotate(180) scale(.74)"',hand)+
          l('M-24-112L-48-153M12-128L19-163M66-119L98-153',cream,9));
      }
      return sky(true)+haze(450,431,258,'#f2bc6422')+
        p('M270 653Q300 501 371 498H529Q613 507 635 653Z','#304453')+
        oval(450,396,132,149,plum)+oval(450,416,105,116,paper)+
        p('M331 394Q413 364 445 318Q506 398 579 391L538 289L431 264L362 312Z',plum)+
        l('M378 418Q402 434 423 416M474 416Q497 433 521 416M422 469Q449 493 480 469',plum,8)+
        l('M387 430L391 448M508 430L503 448',cream,6)+
        times(2,function(i){return group('transform="translate(450 400) scale('+(i?-1:1)+' 1)"',
          p('M-201 207L-138 118L-129 22Q-122-8-101 4L-82 56Q-44 43-40 61L-72 100L-100 175L-110 212Z','#d38857')+
          p('M-260 210L-160 137L-101 198L-110 250H-218Z',mint)+
          p('M-119 215L-114 125L-87 84Q-71 62-55 82L-77 132L-44 108Q-22 115-35 141L-63 178L-69 215Z',paper));});
    }
    function microphone(){
      return r(-7,0,14,102,wood)+oval(0,100,56,10,plum)+l('M-57-17V6Q-57 56 0 56T57 6V-17',cream,9)+
        oval(0,-27,42,58,deep)+times(7,function(i){return l('M-27 '+(i*12-64)+'h54',cyan,5);})+
        dot(0,15,6,clay)+motion('light',haze(0,15,21,'#fd534b34'));
    }
    function steam(){
      return motion('steam',l('M-34-58q-27-19 0-47t1-48M-1-65q29-23 0-55t5-57M31-49q-14-20 5-38t8-50','#fff2cf95',8));
    }
    function bowl(){
      return oval(0,62,118,14,'#2818299c')+r(-48,39,96,22,'#c28463')+
        p('M-113-23Q-110 49 0 55Q110 49 113-23Z',cream)+p('M-113-23Q-110 50 17 54Q-49 30-57-14Z','#dea57b')+
        l('M-106 1Q0 36 106 1',mint,10)+oval(0,-21,113,32,'#fff5d5')+oval(0,-22,101,24,'#c47648')+
        times(7,function(i){return l('M'+(i*18-70)+' '+(-20-i%3*6)+'q12-8 21 2t21-3','#ffe2a2',5);})+steam();
    }
    function shoe(){
      return p('M-116 15L-98-41Q-73-27-50-40L-10-76L17-58Q36-13 101-8Q126-3 120 28H-115Z',red)+
        p('M-116 17L119 11L121 39L-110 42Z',cream)+p('M-106 9L-90-33L-56-23L-42 8Z',clay)+
        p('M61 13Q67-27 100-9Q121-4 120 12Z',cream)+l('M-26-39L6-54M-11-23L17-37M7-12L35-24',paper,8);
    }
    function room(){
      var still=sky(true)+r(0,0,900,800,'#3b102239')+r(0,0,900,193,plum)+r(188,152,20,365,table)+r(685,152,20,365,table)+
        r(0,460,900,340,wood)+r(0,461,900,8,'#e59c5d')+
        times(8,function(i){return r(0,507+i*44,900,4,'#52273577');});
      if(shot==='Bowl'||shot==='Place'){
        var close=shot==='Bowl';
        return still+(close?'':r(360,276,18,180,table)+r(508,276,18,180,table)+r(355,295,176,46,plum))+
          put(433,488,close?1.48:1.13,bowl())+turn(623,480,13,
            oval(0,-43,15,28,'#e7cb99')+l('M0-28V96M23-53V96M36-53V96',paper,6))+
          put(199,570,.7,bowl())+put(702,602,.6,bowl());
      }
      if(shot==='Pot')return still+put(450,461,1.23,oval(0,68,172,19,plum)+
        p('M-135-47Q-178 81 0 72Q178 81 135-47Z',deep)+r(-157,-58,314,17,ink)+
        p('M-165-65Q0-120 165-65Z',plum)+r(-33,-100,66,21,deep)+l('M-98-12Q-95 34-53 37','#5b6474',9)+steam());
      if(shot==='Chair'){
        return still+r(234,275,410,54,table)+r(232,276,413,11,gold)+r(296,330,42,241,plum)+r(319,332,15,236,table)+
          p('M437 300H576L516 510H382Z',ink)+r(404,427,109,68,'#dcb680')+put(472,506,1.33,shoe())+
          l('M465 446Q276 415 302 483Q319 520 326 469Q334 417 275 436Q242 462 307 464L427 481M318 462Q290 497 260 521M313 468L360 529',cream,7);
      }
      if(shot==='Heel'||shot==='Slipper'||shot==='Shoes'||shot==='Lace'){
        var steps=shot==='Heel',boots=shot==='Shoes',lace=shot==='Lace';
        return still+(steps?r(352,159,53,405,wood)+times(14,function(i){return r(356,225+21*i,i%3?18:39,4,paper);})+
          put(496,466,1.2,turn(0,0,22,shoe())):
          boots?times(4,function(i){
            var size=.48+i*.14;
            return put(318+i*76,422+42*i,size,put(24,-28,1,shoe())+shoe());
          }):
          lace?put(449,489,1.52,shoe()+l('M15-48Q2-160-69-104Q-95-72-35-81T98-126M-24-43Q-124-106-121-27T-89 58',cream,5)):
          put(450,445,1.25,turn(0,0,24,p('M-46 68C-97-74-31-151 37-104C74-82 42 14 37 74Q0 109-46 68Z',mint)+
          p('M-50-46Q-6-77 55-45L51 11Q-4-18-54 14Z',sun)+l('M-42-25Q0-48 42-25',clay,9)))+put(581,534,.8,shoe()));
      }
      if(shot==='Letter'){
        return still+put(458,460,1.13,turn(-46,-67,-13,r(-116,-64,232,139,table)+r(-116,-71,232,139,paper)+
          l('M-116-71L0 14L116-71',wood,4))+turn(36,-11,7,r(-112,-60,224,125,table)+r(-112,-66,224,126,cream)+
          label(8,'아빠',plum,36)+dot(79,-29,11,clay)))+
          turn(444,542,8,r(-112,-12,224,24,'#f8dbb2')+times(7,function(i){return l('M'+(i*32-99)+'-10l13 20',clay,7);})+l('M108 0h13',ink,6));
      }
      if(shot==='Market'||shot==='Logs'){
        var market=shot==='Market';
        return sky(true)+(market?
          r(230,275,440,365,plum)+r(255,305,390,221,ink)+times(9,function(i){
            return p('M255 '+(311+i*20)+'l146 8 99-10 145-2v16l-145 3-96 8-149-8Z',i%2?'#758194':'#566680');
          })+times(10,function(i){return r(213+i*47,253,47,86,i%2?cream:clay)+dot(236.5+i*47,337,23.5,i%2?cream:clay);})+
          family(405,547,1.48,true)+family(516,542,1.55,false)+l('M430 492L472 507L488 485',paper,11):
          put(459,468,1,r(-195,12,390,27,wood)+
          times(2,function(i){return put(-91+i*178,48,.35,wheel());})+
          times(15,function(i){var x=-122+i%5*56,y=-6-Math.floor(i/5)*50;
            return dot(x,y,28,table)+dot(x,y,21,'#d6915d')+ring(x,y,11,wood,3);
          }))+family(639,512,1.35,true));
      }
      if(shot==='Mic')return still+times(11,function(i){
        var x=249+i*40;return r(x,442,21,19,ink)+dot(x+11,418+i%2*10,16,ink);
      })+put(450,453,1.44,microphone())+l('M373 433q-25-12-2-63M527 433q25-12 2-63',sun,7);
      var light=shot==='Glow',walk=shot==='Walk';
      return sky(true)+r(0,597,900,203,ink)+p('M212 597L437 443H476L725 597Z',fog)+
        (walk?'':r(226,0,22,584,plum)+r(620,0,25,600,plum)+r(0,550,900,37,table)+r(0,550,900,7,sun))+
        put(529,489,walk?1.44:.74,family(0,0,1,false)+family(59,3,.88,true)+l('M14-39L30-11L45-28',ink,9))+
        put(387,walk?523:520,walk ? .5 : 1.14,ring(0,-88,63,plum,7)+
          p('M-43-25Q-65-83-37-115H37Q65-83 43-25Z',sun)+
          r(-53,-31,106,22,plum)+r(-45,-123,90,17,plum)+p('M-37-124L-19-136H19L37-124Z',deep)+
          motion('light',haze(0,-64,light?142:75,'#ffc75723')+p('M-12-35Q-31-55-3-91Q21-60 11-35Z',cream))+
          l('M-39-104L38-32M39-104L-38-32',wood,4)+r(-59,-9,118,13,ink));
    }
    if(/^(Kiln|Gate|Quiet|Count|Line|One|All|Hand|Hold|Tow|Net|Window|Bell|Gone|Below)$/.test(shot))return river();
    if(/^(Pact|Ten|Lift|Palm|Rim|Brake)$/.test(shot))return roof();
    if(shot==='Pull')return sky(false)+haze(450,407,209,'#428aad22')+water()+
      put(521,518,.58,turn(0,0,23,coach()))+put(449,300,1.32,motion('peal',bell()))+
      times(3,function(i){return l('M'+(304-22*i)+' 356q-20 34 3 75M'+(598+22*i)+' 356q20 34-3 75',gold,5);});
    return room();
  }
  var meal=k==='seatSpoons'||k==='seatThird';
  if(!meal && k.indexOf('seat')===0)return group('stroke-linecap="round" stroke-linejoin="round"',seat());
  // 같은 강둑을 물 위와 아래에서 본다. 계단 장면은 같은 구도로 하나, 셋, 끊어진 길을 잇는다.
  function lake(){
    var night='#0b1633',teal='#427b90',ice='#a4f4e9',sun='#ffdb87',rust='#cd573f',plum='#48273a';
    var sky=r(0,0,900,800,night)+haze(460,321,408,'#477a930f')+dust()+
      haze(578,211,115,'#ffa57c0d')+(k==='lakeLift'?'':dot(578,211,39,'#ffedbb'))+
      p('M0 355V229L147 181L288 307L322 266L437 314L562 293L698 222L820 265L900 194V355Z','#244261')+
      p('M0 355V286L140 217L300 321L402 302L543 331L768 241L900 265V355Z','#10263e')+
      times(62,function(i){return r((i*97)%900,327+i%9,4+i%5,3,i%2?sun:ice);});
    function water(y){
      return r(0,y,900,800-y,'#10324e')+r(0,y,900,3,ice)+
        times(112,function(i){
          return r((i*113)%900,y+5+i*47%346,10+i*29%58,1+i%3,i%5?'#549fac64':'#ffbf856b');
        })+times(10,function(i){return r(546+i*51%31,y+9+i*9,56-4*i,3,'#ffdf9370');});
    }
    function wave(){
      return group('class="lake-wave"',times(5,function(i){
        return l('M'+(232+i*17)+' '+(366+i*23)+'q50 -8 90 0t90 0t90 0t90 0','#a2efea75',3);
      }));
    }
    if(k==='lakeGauge'){
      return sky+put(314,342,.53,tower())+
        p('M390 580V185L430 150H506L536 186V580Z','#3f4e69')+
        p('M390 185L430 150H506L483 185Z','#9facc1')+
        p('M483 185L506 150L536 186V580H483Z','#1d2c48')+
        r(390,185,5,360,ice)+times(18,function(i){return r(399,197+i*15,i%3?21:55,4,i===6?sun:'#93b7c6');})+
        r(359,235,158,53,ink)+r(346,284,181,7,gold)+haze(431,287,55,'#f5bf4a13')+
        put(436,271,1,label(0,'열네 해 전',sun,27))+
        group('class="lake-flood"',water(344)+wave())+
        group('class="lake-rain"',times(54,function(i){return l('M'+(i*227%900)+' '+(i*91%615)+'l-8 31','#d6ffff55',2);}));
    }
    if(k==='lakeLift'){
      var father=p('M404 470L401 384L370 357L358 315L365 306L381 317L392 341L429 350L464 343L509 371L532 350L542 361L532 395L465 398L472 462Z',night)+
        dot(441,324,27,night)+dot(506,344,19,night)+p('M494 352L477 370L513 385L535 364L526 352Z',night)+
        l('M462 342L506 372L533 351M404 366L379 348L365 314','#fca65c',5)+
        p('M486 389L525 389L510 430L489 421L493 415L500 416L501 403L476 414L468 398Z',night);
      return sky+haze(455,363,212,'#ffb46922')+dot(447,360,114,'#eb9162')+put(375,311,.7,tower())+
        father+water(426)+group('opacity=".5" transform="translate(0 716) scale(1 -.68)"',father)+put(0,89,1,wave());
    }
    if(k==='lakeWindow'){
      var blocks=times(5,function(i){
        var x=110+i*152,y=176+i*29%58;
        return r(x,y,140,182,ink)+r(x+14,y-11,45,14,ink)+r(x,y,138,5,teal)+
          times(20,function(j){return r(x+9+j%4*32,y+17+Math.floor(j/4)*31,24,18,'#284561');});
      });
      var green=l('M-20 0Q-16-25-30-48M-16 0L-8-58M-12 0Q-9-38 8-47M4 0Q4-24 29-39M8 0L14-45','#194b3e',6)+p('M-36 0H28L21 26H-27Z',plum);
      var windowLight=r(349,223,202,124,night)+r(358,232,184,101,sun)+r(358,232,184,11,'#ff9a4b')+
        r(444,232,9,103,plum)+r(358,253,184,7,plum)+put(487,306,1,green)+r(338,333,224,12,'#aa5442');
      return sky+blocks+water(351)+group('opacity=".73" transform="translate(0 646) scale(1 -.84)"',blocks+windowLight)+
        group('transform="translate(292 352) scale(.64 -.64)"',tower())+haze(450,283,169,'#ffb14210')+
        group('class="lake-window"',windowLight)+wave();
    }
    if(k==='lakeBridge'){
      var shadow=dot(0,0,18,ink)+p('M-17 13L-23 59H24L15 13Z',ink)+l('M-9-14Q-2-21 10-14',gold,3);
      var wheel=dot(0,0,36,ink)+dot(0,0,28,'#8e4839')+dot(0,0,20,plum)+dot(0,0,7,sun)+l('M0-23V23M-23 0H23',ink,4);
      return sky+haze(451,280,230,'#ff884827')+
        group('class="lake-cart"',p('M322 184H558L522 249H357Z','#662f34')+r(317,181,247,10,ink)+
          times(8,function(i){var x=345+i*27;return p('M'+x+' 182l-12-31l24-'+(13+i*17%43)+'l9 43l-5 19Z',i%2?sun:'#f6793f');})+
          put(377,252,1,wheel)+put(508,252,1,wheel))+
        r(0,287,900,36,ink)+r(0,287,900,5,'#ddb18d')+haze(446,423,124,'#ffbb6a22')+
        p('M231 284H652L609 489H540Q550 329 446 342Q349 337 356 490H263Z','#394265')+
        p('M240 284H651L616 314H276ZM264 451L291 387L300 456L341 398L348 490H260ZM562 460L574 394L594 445L613 378L609 484H541Z','#5c7284')+
        l('M372 286L394 317L363 315L386 341M345 472Q347 331 446 334Q554 321 551 474','#ffb167',5)+
        put(414,403,1.14,shadow)+put(474,417,.91,shadow)+water(469);
    }
    if(k==='lakeShop'){
      var board=r(-159,-69,318,136,ink)+r(-152,-62,304,122,'#8d4739')+r(-144,-54,288,106,'#663138')+
        label(-9,'성심당 대청호점',paper,29)+r(-109,5,218,38,paper)+label(35,'임시 휴업',plum,29);
      return sky+water(351)+p('M0 357L900 312V800H0Z','#865442')+
        times(2,function(i){return l('M'+(527+i*47)+' 331l-'+(94+i*19)+' 72l-'+(71-i*55)+' 223',plum,13);})+
        group('transform="translate(443 311) rotate(7)"',r(-17,0,34,167,plum)+r(-17,0,7,164,gold)+board)+
        times(38,function(i){return dot(240+i*79%436,409+i*63%129,1+i%4,'#f8ad6355');});
    }
    if(/^lake(Stairs|One|Three|Broken)$/.test(k)){
      var broken=k==='lakeBroken',n=k==='lakeOne'?1:k==='lakeThree'?3:0;
      var stairs=times(10,function(i){
        var x=420-i*i*2,y=260+12*i+i*i*2,w=2*(450-x);
        return group(broken?'transform="translate('+(i%2?1:-1)*(100+i*17)+' '+(210-i*9)+') rotate('+(i*7-25)+' 450 369)"':'',
          p('M'+x+' '+y+'h'+w+'l14 26H'+(x-14)+'Z','#6aa2a4')+r(x-14,y+23,w+28,16,'#233655')+r(x-14,y+22,w+28,4,paper));
      });
      var cord=broken?'M499 228C629 271 334 309 481 371Q578 411 438 489':'M496 212Q471 299 523 346T593 606';
      function kid(x,y,s,c){
        return put(x,y,s,l('M-9-25L-13 4M8-25L17-4',night,10)+p('M-14-54L-28-16H27L13-54Z',c)+
          l('M-16-47L-31-30M10-43L36-61',night,8)+dot(0,-69,23,night)+l('M-18-80Q-3-100 14-85',sun,3)+
          r(-22,-54,44,7,paper)+p('M-19-51L-57-37L-40-32L-11-47Z',paper));}
      var shell='#482c52',rim='#da898b';
      var scorpion=group('stroke-linecap="round"',l('M-48 0Q-102-72-55-81Q-32-87-36-67',shell,12)+
        dot(-38,-69,11,rim)+p('M-31-74L-15-62L-40-65Z',shell)+
        times(3,function(i){var x=23*i-36;return l('M'+x+' -8l-16 26m25-25l13 25',shell,6);})+
        oval(-2,-6,56,17,shell)+oval(-4,-12,39,6,'#965e84')+dot(37,-9,4,sun)+
        l('M46-2L72-21',shell,8)+p('M61-20Q65-47 93-42L78-30L99-29Q90-1 61-20Z',shell));
      return sky+water(304)+put(340,307,.5,tower())+haze(450,256,176,'#c6ffff12')+
        oval(450,238,93,31,ice)+oval(450,237,89,27,'#fff8bf')+
        group('class="'+(broken?'lake-break':'')+'"',stairs)+
        group('class="lake-rope"',l(cord,plum,10)+l(cord,'#ff7553',6))+
        group('class="lake-arrive"',(n===1?kid(451,363,.86,rust)+put(450,367,.88,scorpion):n?kid(446,282,.58,rust):'')+(n===3?kid(384,418,.88,teal)+kid(489,468,1.03,'#faad42'):''));
    }
    // 열세 가지 자국을 수면 양쪽에 맞춰 찍고, 마른샘에서는 아이와 같은 높이에서 본다.
    var signs={
      inf:'M-51-53L0-70L51-53V-4Q50 39 0 68Q-50 39-51-4ZM0-48V44M-32-10H32',
      cav:'M-45 40Q-90-64 0-60Q90-64 45 40H22Q70-40 0-38Q-70-40-22 40ZM-55-6h5M50-6h5',
      fly:'M-43 57C-70-18-15-34 58-65Q55-38 22-20L49-28Q38-1 6 9L30 5Q20 32-28 39ZM-55 67L25-24',
      mar:'M-79 2H-50C17 2-4-61-42-27C-79 10 18 69 42 19S-36-33-29 23S54 39 54 2H79',
      pike:'M0-70L24-8L0 13L-24-8ZM0-36V59M-24 34Q-78 61 0 61T24 34',
      arc:'M-48 48L44-44L13-40L35-20L44-44M-21 21L-23-14L-56 17V56H-17L15 23L-21 21M-38 38L-39 3M-38 38L-3 40',
      cle:'M-31-19Q-52-12-37 24Q-32 66 1 63T21 17Q53-23 12-21ZM-34-42h1M-12-51h1M9-53h1M30-48h1M49-37h1',
      mon:'M-45-29Q-63-32-60 6T-24 22Q-11 16-17-21ZM45-29Q63-32 60 6T24 22Q11 16 17-21Z',
      mag:'M0-53A53 53 0 1 1-1-53M-20 20L36-36M26-37L32-61L55-69L67-47L52-29Z',
      sha:'M-66 40Q-60 0-9 17C50 43 71-49 6-36S-24-2 14-8M-66 40L-39 22',
      bm:'M-4-46H-25V-29H-48V-53H-63V43H-21L15-49M44-39H63V43H4L29-19H44ZM32-70L-11 66',
      tm:'M-42 58V-44L-56-19H-28L-42-44M0 44V-65L-14-40H14L0-65M42 58V-44L28-19H56L42-44',
      mm:'M0-63L17-18L68-17L27 11L40 60L0 30L-40 60L-27 11L-68-17L-17-18Z'
    };
    var key=k.split('_')[1],close=k.indexOf('lakeSand_')===0 || k==='lakeProof';
    var path=signs[key]||signs.cle;
    function mark(color){
      return group('stroke-linecap="round" stroke-linejoin="round"',l(path,night,16)+l(path,color,9));
    }
    if(close){
      // 아이 손이 닿을 때 방패의 반달, 화살깃의 빗살이 드러난다.
      var dent=key==='inf'?p('M336 397Q449 510 564 397Q461 564 336 397Z','#ffcf75')+
          l('M336 397Q449 510 564 397','#804131',6):
        key==='arc'?times(5,function(i){
          var path='M'+(359+i*15)+' 400q-14 37 -8 79';
          return l(path,'#713c39',7)+group('transform="translate(4 2)"',l(path,'#f4ba6e',5));
        }):'';
      return sky+p('M0 156Q305 322 900 154V800H0Z','#ae6344')+
        p('M0 277Q301 344 900 241V800H0Z','#d09358')+
        times(160,function(i){return oval((i*119)%900,270+(53*i)%354,2+i%6,1+i%3,i%3?'#82403260':'#f4d186ad');})+
        oval(447,372,157,96,'#e4aa67')+oval(447,369,154,94,'#b86946')+
        haze(450,361,123,'#ffc8851d')+group('class="lake-print"',dent)+put(450,dent?348:369,1.12,mark(paper))+
        group('class="lake-reach"',p('M718 655L560 474L528 456L496 423Q486 407 500 405L548 430L569 420L598 425L628 461L786 570Z','#ffbd91')+
          l('M545 432L559 443M557 423L569 435M575 423L583 430','#c77760',4)+
          p('M559 511L636 451L837 619L720 713Z',rust)+l('M576 526L655 466',paper,14));
    }
    return sky+water(353)+put(283,346,.43,tower())+
      group('transform="translate(283 358) scale(.43 -.43)" opacity=".53"',tower())+
      haze(450,267,131,'#ffad5914')+put(450,267,1,group('class="lake-cast"',mark(sun)))+
      group('transform="translate(450 426) scale(1 -.77)"',group('class="lake-echo"',mark(ice)))+
      wave()+l('M352 352H548',paper,5)+dot(450,352,6,sun)+dust();
  }
  if(k.indexOf('lake')===0)return r(0,0,900,104,'#0b1633')+group('transform="translate(0 97)"',lake());
  // 봄이가 먼저 먹어 버린 귀. 왕의 사과와 하겐의 편지, 기차에 탄 아이가 같은 모양을 기억한다.
  function maru(){
    var night='#0c1934',mint='#89e5d2',cream='#fff1c5',copper='#c86842',jade='#286775',blush='#ed8161';
    function move(name,art){return group('class="maru-'+name+'"',art);}
    function apple(){
      return p('M-101-13Q-18-30 70-28L101-50Q97 56 7 58Q-65 56-101-13Z','#ad3030')+
        p('M-101-13Q-35-23 74-30L96-46Q81 46 6 47Q-61 43-101-13Z','#f5c273')+
        p('M-97-12Q-43-22 75-30L94-43Q67 44-9 32Q-46 29-97-12Z',cream)+
        p('M-98-13Q-57-62 22-88Q18-53-23-19Z','#ea5240')+
        p('M-91-16Q-46-58 11-80Q-7-48-47-20Z','#ff8970')+
        p('M-84-14Q-67-36-48-42L-44-35L-34-34L-51-17Z','#bc372c')+
        dot(-62,-1,6,ink)+dot(-63,-3,2,cream)+oval(-47,8,8,4,blush);
    }
    function print(){
      return oval(0,1,27,24,red)+times(5,function(i){
        return put(-32+15*i,[0,-23,-31,-27,-20][i],1,group('transform="rotate('+[-40,-18,-6,12,19][i]+')"',oval(0,-6,6,14,red)));
      });
    }
    function glow(x,y){return haze(x,y,100,'#ffbd5e11')+dot(x,y,8,cream);}
    function spring(){
      // 봄의 받침은 토끼 얼굴. 위쪽의 ㅂ과 ㅗ도 손으로 그린 획이다.
      return l('M-34-77L-33-39L28-40L31-79M-33-59L31-61M-3-39L-2-13M-49-11L46-14',jade,8)+
        l('M-19 17Q-43-4-40 20L-32 32Q-42 68-2 69Q36 68 29 32Q43-16 12 18Q-4 11-19 17Z',jade,6)+
        dot(-16,39,4,ink)+dot(11,38,4,ink)+l('M-8 46q4 5 10-1',red,3)+oval(20,48,5,3,blush);
    }
    function cloth(reply){
      return p('M-190-69Q-112-122 13-89T190-96L185 94Q132 126-12 95T-194 122Z','#2c122874')+
        p('M-190-82Q-117-133 13-101T189-109L185 81Q132 113-12 82T-194 110Z',paper)+
        p('M-189-76Q-111-128 15-96T187-104L184 69Q130 102-12 72T-192 97Z',cream)+
        times(3,function(i){return l('M-176 '+(-77+i*6)+'q61-33 184-6t166-4',i===1?blush:copper,2);})+
        put(-98,-4,.93,spring())+put(132,42,.39,apple())+(reply?move('ink',put(58,-22,1,label(23,'아빠',red,64))):'');
    }
    function scene(){
      var dusk=r(0,0,900,800,night)+haze(464,368,443,'#4d879516')+dust()+
        haze(576,278,156,'#ffe4a812')+dot(576,278,48,cream)+
        times(15,function(i){
          var y=309+(i*43)%101;
          return put(i*64,y,1,r(0,0,62,262,'#14304a')+r(5,-7,50,9,night)+times(18,function(j){
            return r(5+(j%3)*18,12+(j/3|0)*17,12,8,(i*7+j*11)%9<3?'#ffd282':'#254862');
          }));
        })+r(0,468,900,350,'#103348')+times(47,function(i){
          return r((i*72)%900,470+i*5,20+(i*23)%74,3,i%4?'#39758976':'#d39a6d7a');
        });
      return dusk;
    }
    var bg=scene();
    if(k==='maruCrown'){
      return bg+move('lift',group('transform="rotate(13 450 396)"',
        p('M293 326Q401 368 614 324L584 433Q427 480 319 434Z','#804535')+
        p('M296 330Q421 299 612 326L574 385H341Z','#69c7c2')+
        p('M286 287L369 356L448 259L532 353L616 278L582 420Q431 464 321 421Z',gold)+
        p('M308 324L373 378L447 285L530 378L594 317L573 401Q423 442 332 403Z','#ae522f')+
        l('M321 407Q430 448 584 405',cream,6)+dot(449,257,12,cream)+dot(286,286,9,cream)+dot(616,278,9,cream)+
        times(3,function(i){return put(366+i*82,i===1?370:389,i===1?1:.6,p('M0-38L35 0L0 42L-33 0Z',paper)+p('M0-28L24 0L0 30L-23 0Z',i===2?ink:jade)+(i===2?'':p('M0-28L24 0H0L-23 0Z',mint)));})))+
        move('drop',p('M529 448L542 464L530 483L516 462Z',mint)+dot(526,462,4,cream))+
        oval(522,506,74,6,'#bdfffe99')+oval(522,506,61,4,jade);
    }
    if(k==='maruApple')return bg+
      p('M0 421L191 367Q255 374 388 447L508 438L619 385Q660 376 633 412L555 498Q450 554 356 553L0 752Z','#c5674a')+
      p('M113 430Q116 324 291 404L421 452L537 443L621 390Q656 381 607 425L540 478Q351 565 223 469Z','#ffb27c')+
      p('M0 300L285 383L228 621L0 795Z',jade)+l('M248 375L197 624',gold,13)+
      move('lift',put(439,370,1.57,apple()))+p('M278 421Q305 388 343 406L423 442Q436 461 398 465L301 455Z','#ffbe8d');
    if(k==='maruCatch'){
      return bg+move('lift',p('M241 549Q272 363 412 333Q545 336 637 511Z','#7b2844')+
        dot(404,321,63,night)+p('M349 293L328 227L379 258L410 207L444 258L481 242L463 304Z',gold)+
        p('M386 342Q408 388 453 379L431 432L362 353Z',paper)+dot(505,365,51,ink)+dot(533,310,20,ink)+
        p('M430 466Q460 336 574 428L627 492Z',copper)+l('M320 381Q424 531 572 411',gold,38)+dot(569,413,21,paper)+put(581,393,.38,apple()))+
        p('M0 419Q203 536 355 492T603 465T900 408V800H0Z','#184966')+l('M0 419Q203 536 355 492T603 465T900 408',mint,8)+
        times(39,function(i){return dot(215+(59*i)%462,421+Math.sin(i*1.8)*63,2+i%6,'#beffef88');});
    }
    if(k==='maruBench'||k==='maruMud'){
      var bench=times(2,function(i){return r(266+i*333,385,21,158,ink);})+times(3,function(i){return r(238,340+i*40,420,34,'#773942')+r(238,340+i*40,420,6,'#d88651');});
      if(k==='maruBench')return bg+bench+dot(430,308,45,ink)+dot(428,321,37,paper)+
        p('M384 324Q363 245 479 288L477 332L453 298L424 318L421 304Z',ink)+dot(410,327,4,ink)+dot(442,326,4,ink)+
        l('M406 419L405 487M456 421L459 492',paper,21)+oval(395,487,18,9,paper)+oval(452,492,18,9,paper)+
        p('M383 430Q378 361 421 356Q478 348 477 432Z',jade)+l('M399 363L432 389L460 361',mint,8)+
        l('M382 386L413 414L455 393',gold,16)+p('M399 402L441 391L447 440L421 446Z',cream)+
        move('drop',dot(434,466,5,mint)+dot(428,497,3,mint))+oval(430,544,91,5,'#76dbddaa');
      return bg+put(-229,-237,1.53,bench)+p('M263 540Q340 497 363 409Q367 284 474 319Q531 332 535 414L589 324Q619 302 600 384Q559 445 633 507L720 544Z','#693838')+
        l('M333 475Q357 456 370 385Q373 306 457 316',blush,7)+dot(410,377,10,cream)+dot(477,376,10,cream)+
        l('M367 410Q462 475 545 406T763 381',gold,11)+l('M379 433Q482 490 536 421',paper,6)+oval(475,536,216,12,'#673639');
    }
    if(k==='maruBox')return bg+oval(444,508,226,20,night)+r(267,327,344,169,copper)+
      p('M267 327L324 289H657L611 327V496H267Z','#dfa057')+p('M612 328L657 289V460L612 496Z','#9e493c')+
      move('lid',p('M272 341L264 297L329 253L677 270L620 351Z',paper)+p('M262 297L620 309V351L262 341Z',gold)+l('M262 297L620 309',cream,7))+
      times(2,function(i){return dot(379+i*126,407,32,paper)+dot(379+i*126,405,29,ink)+move('look',dot(387+i*126,398,12,cream));})+
      p('M267 468H611V483H267Z',red)+times(13,function(i){return dot(280+i*26,476,4,paper);});
    if(k==='maruTag')return bg+group('transform="rotate(-14 450 400)"',
      r(168,316,600,132,'#4c2729')+r(168,319,600,116,'#be6139')+r(168,325,600,100,'#eea553')+
      times(14,function(i){return l('M187 '+(333+i*7)+'q118 6 225 0t287 0','#ad653954',3);})+
      times(2,function(i){return r(273+i*328,312,22,138,copper)+r(274+i*328,316,18,126,gold)+r(276+i*328,317,4,120,cream);})+
      put(450,0,1,label(406,'마루',paper,89)+label(402,'마루',table,89)));
    if(k==='maruSign'||k==='maruReply')return bg+group('transform="translate(450 390) rotate(-5)"',cloth(k==='maruReply'));
    if(k==='maruCall'||k==='maruAnswer'){
      var reply=k==='maruAnswer';
      function stone(x,on){
        var col=on?paper:mint;
        return put(x,396,1,haze(0,0,on?190:134,on?'#ffb45b17':'#53e3d510')+
          times(3,function(i){return group('fill="none" stroke="'+col+'" stroke-width="3" opacity="'+(.66-i*.14)+'"',
            '<circle cx="0" cy="0" r="'+(67+i*27)+'"/>');})+
          p('M-65 19Q-67-36-2-49Q50-60 60-5Q78 54 0 57Q-56 59-65 19Z',on?'#973939':jade)+
          p('M-64 10Q-58-45 5-49Q50-53 61-4Q32 35-26 36Q-61 32-64 10Z',on?gold:mint)+
          p('M-32-13Q-17-31 11-28L24-22L-4-21Z',cream)+
          l('M-25 4Q-11-9-1 4T23 4',on?red:jade,6));
      }
      return bg+stone(318,!reply)+stone(582,reply)+move('sing',
        group('transform="translate('+(reply?900:0)+' 0) scale('+(reply?-1:1)+' 1)"',
          l(reply?'M384 394Q404 395 413 361T441 390T460 367L471 424L480 345L489 411L498 393H519':'M382 393Q397 393 407 373T428 393T452 379T478 393H520',cream,6)+
          l('M401 332V288L466 273V313',gold,7)+oval(391,332,14,10,gold)+oval(455,312,14,10,gold)));
    }
    if(k==='maruFinger'||k==='maruPost'){
      var desk=timber()+envelope(323,386,-19,true)+envelope(540,413,17,false)+envelope(417,357,-4,false);
      return desk+put(431,354,1.28,group('transform="rotate(-7)"',
        r(-113,-61,226,147,cream)+l('M-105-52H105V76H-105Z',gold,2)+put(-38,0,1,label(15,'아빠',ink,43))+put(48,14,.87,print())))+
        (k==='maruPost'?dust():move('lift',
        p('M910 341Q693 381 570 434L387 435Q323 451 382 488L614 495L930 541Z','#c06142')+
        p('M910 339Q701 373 586 421L394 431Q339 441 374 466L600 474L910 489Z','#ffbe89')+
        p('M0 576L329 510Q345 414 416 407Q463 414 476 478L449 535L0 781Z',jade)+
        l('M335 504Q345 470 384 441L451 425M337 542Q387 515 439 523L471 473',paper,32)+
        l('M505 516L482 438Q490 402 531 438L579 506',blush,46)+p('M456 523L573 477L804 754H567Z',copper)));
    }
    if(k==='maruSnare')return bg+put(450,527,1.48,tower())+
      p('M209 575Q256 412 406 419Q375 305 449 309Q514 314 496 416Q652 411 693 575Z',ink)+
      times(2,function(i){
        return put(i?900:0,0,1,group('transform="scale('+(i?-1:1)+' 1)"',
          l('M340 468L282 327L347 228',night,71)+l('M346 178L347 315',gold,8)+
          move('drop',l('M356 226C145 309 277 529 376 383S377 183 269 244Q234 264 273 350',red,27)+
          l('M356 226C145 309 277 529 376 383S377 183 269 244Q234 264 273 350',gold,9)+glow(321,414))));
      });
    if(k==='maruFlight'||k==='maruArrow'){
      var shot=k==='maruArrow';
      return bg+l('M0 455H900M204 455Q432 132 697 455',copper,11)+
        times(21,function(i){return l('M'+(225+22*i)+' 454v-'+Math.max(0,Math.round(157-(i-10)*(i-10)*1.72)),gold,2);})+
        times(32,function(i){
          var x=i*30,y=460+i*23%123;
          return l('M'+x+' 660L'+(x-57)+' '+y,'#684139',5)+put(x-58,y,1,group('transform="rotate(-25)"',oval(0,-13,7,28,i%3?paper:copper)));
        })+move(shot?'drop':'fly',group('transform="translate(453 371) rotate('+(shot?18:-9)+')"',
          p('M-27 4Q-31-112 44-149L32-47L58-13Z','#80b6bd')+
          p('M-213 49L-103-5L45-21Q80-88 118-57L132-32Q109-26 104-12Q39 80-94 34L-188 78L-148 40Z','#f0bd7b')+
          p('M-157 26Q-80-17 48-26Q101-109 133-33Q109-33 98-8Q52 48-33 27L-91 15Z',cream)+
          p('M124-45L161-38L128-30Z',gold)+dot(106,-47,6,ink)+
          p('M45-2Q-66 58-178-130L-107-100L-123-128L-65-93L-71-122Q14-90 45-2Z',paper)+
          p('M45-2Q-24 25-134-92L-50-51L-76-80Z',cream)+
          l('M-15 37L-36 66H24',copper,7)+r(-61,62,104,24,cream)+r(-23,62,9,24,red)+
          l('M-18 80Q-49 128-127 90T-204 113',red,6)))+
          (shot?move('fly',l('M119 399L553 289',ink,9)+p('M522 276L587 280L536 310Z',ink)+put(391,333,.5,glow(0,0))+
          p('M571 408Q647 404 672 359Q658 428 579 422L551 444Z',cream)):'');
    }
    if(k==='maruLetter')return timber()+envelope(354,464,-24,true)+group('transform="translate(452 389) rotate(4)"',
      r(-203,-156,406,296,cream)+p('M-145-38L-14-116L111-42Z',blush)+l('M-113-38V49H88V-41M-50-38V37H36V-39ZM-9-39V35M-50-6H33',jade,6)+
      l('M-83 43Q-62-39-105-19M72 41L137-42M72 41L70-7',jade,5)+
      times(3,function(i){return put([-105,137,70][i],[-21,-43,-7][i],1,times(6,function(j){return dot(13*Math.cos(j*1.047),13*Math.sin(j*1.047),10,i===1?red:blush);})+dot(0,0,10,gold));})+
      l('M-162 101H158M-148 106V138M141 105V137',table,7)+put(-73,69,.57,apple())+put(66,69,.57,apple()));
    if(k==='maruRoute')return timber()+envelope(359,329,-24,false)+group('transform="translate(450 394) rotate(-9)"',
      r(-190,-118,380,236,paper)+l('M-181-108H179V108H-181Z',copper,3)+
      l('M-176-21Q-143 5-66-14T56-9T174 46','#499182',16)+
      times(10,function(i){
        var x=Math.cos(.628*i)*133,y=Math.sin(.628*i)*75;
        return l('M0 0L'+x+' '+y,red,2)+put(x,y,1,p('M-16 8Q-9 6-10-6Q0-24 10-6Q9 6 16 8Z',ink)+dot(0,10,4,ink));
      })+dot(0,0,17,red)+dot(0,0,8,paper))+envelope(646,549,-13,true);
    if(k==='maruSeat')return bg+dot(421,594,166,ink)+dot(421,594,146,jade)+
      times(14,function(i){return l('M421 594L'+(421+144*Math.cos(i*.449))+' '+(594+144*Math.sin(i*.449)),mint,2);})+
      l('M277 375L421 594L565 371M421 594L656 246L883 477',night,27)+
      l('M277 375L421 594L565 371M421 594L656 246L883 477',blush,11)+
      p('M597 227Q621 196 767 237L725 265L624 270Z',ink)+r(225,355,386,30,ink)+r(233,353,379,9,gold)+
      p('M257 352L288 309H557L579 352Z','#883944')+l('M288 312H556',blush,7)+
      r(224,373,30,35,red)+glow(238,387)+dust();
    // 기차 창문. 약속한 천이 건너가거나 아빠가 틀린 한 음을 아이가 따라 부른다.
    return r(0,0,900,800,jade)+r(189,182,518,381,night)+r(206,199,483,336,'#58273d')+
      r(217,208,461,314,'#e99959')+r(217,215,461,21,cream)+haze(459,351,237,'#ffca6813')+
      times(6,function(i){return dot(244+86*i,367+(i%2)*40,55,table);})+
      r(217,397,461,145,table)+dot(448,339,84,ink)+dot(389,266,30,ink)+dot(449,353,68,paper)+
      p('M371 328Q400 193 527 318L511 369L488 307L459 331L461 307L392 330L382 371Z',ink)+
      l('M402 354q12-14 24 0M466 354q12-14 24 0M438 370q10 14 18-2',ink,6)+
      oval(403,370,13,6,blush)+oval(494,370,13,6,blush)+r(205,497,490,29,night)+r(0,546,900,18,gold)+
      (k==='maruTrain'?move('lift',put(450,460,.68,cloth(true)))+dot(336,434,17,paper)+dot(555,427,17,paper):
        p('M335 495Q361 410 429 402H475Q556 410 568 495Z',jade)+l('M366 477L413 406M524 477L487 406',gold,43)+dot(414,393,23,paper)+dot(483,393,23,paper)+move('sing',l('M499 390H541L560 347L571 410L582 309L596 357H658',cream,6)));
  }
  if(k.indexOf('maru')===0)return group('stroke-linecap="round" stroke-linejoin="round"',maru());
  // 원촌교, 소제동, 대전역. 기차가 멈춘 뒤에도 자리를 지키는 빨간 불과 이불의 노란 마름모.
  function station(){
    var blue='#11203e',night='#0c152e',sea='#246078',mint='#84ebd7',sun='#fff2bd',fire='#ff7152',
        rust='#983f42',hair='#331e35',peach='#ffbd8a',plum='#612e47',ocean='#238579',ice='#b6edfa';
    var sky=r(0,0,900,800,night)+haze(493,322,406,'#578ac519')+dust();
    function move(cls,art){return group('class="rail-'+cls+'"',art);}
    function rot(a,art){return group('transform="rotate('+a+')"',art);}
    function light(x,y,t,c){return haze(x,y,t*3.2,c+'1a')+dot(x,y,t,c)+dot(x-t*.26,y-t*.29,t*.34,sun);}
    function roof(){
      return times(16,function(i){
        var h=28+i*32%77;
        return put(i*58,401-h,1,r(0,0,54,h+117,i%2?blue:night)+
          times(6,function(j){return r(8+(j%3)*14,12+(j%2)*3+Math.floor(j/3)*14,7,6,(i+j)%4?'#317688':gold);}));
      });
    }
    function face(band){
      return dot(1,-2,26,hair)+dot(0,4,22,peach)+p('M-25 5Q-25-27 0-27Q29-26 25 7L10-8L6-2L-2-12Q-6-2-25 5',hair)+
        dot(-9,7,2.5,hair)+dot(10,7,2.5,hair)+l('M-3 14Q0 17 3 14',plum,1.7)+
        p('M-24 18Q-6 29 22 17L20 30Q-4 39-22 30Z',band);
    }
    function child(x,y,a,c){
      return put(x,y,a,p('M-19 23Q-30 40-26 74H25Q21 35 13 20Z',c)+
        l('M17 34L38 20L38-4',c,13)+dot(38,-6,7,peach)+face(gold));
    }
    function quilt(){
      return p('M-123-64Q-115-77-87-71H106Q120-72 124-52V55Q120 78 100 71H-99Q-130 76-124 53Z',plum)+
        r(-118,-66,236,132,rust)+r(-117,-64,234,49,'#c55345')+r(-117,-51,234,6,gold)+
        l('M-115 50H114',gold,4)+times(5,function(i){
          return put(i*44-87,1,1,p('M-20 0L0-23L20 0L0 23Z','#e7774b')+p('M-13 0L0-15L13 0L0 15Z',sun)+dot(0,0,5,rust));
        })+times(22,function(i){return r(i*10-108,57,5,2,paper);});
    }
    function bag(){
      return l('M1-61Q-66-136-50-78Q-35-54 0-61Q54-122 47-85Q43-66 0-61',gold,13)+
        quilt()+r(-10,-66,20,131,gold)+l('M-8-58V55',sun,3);
    }
    function bell(c){
      return dot(0,-67,15,plum)+dot(0,-67,8,gold)+
        p('M-77 43Q-49 24-46-15Q-44-64 0-66Q40-65 46-15Q50 26 77 43V54H-77Z',c)+
        p('M-58 37Q-36 6-36-17Q-25-65 4-58Q-12-41-15-16L-18 36Z','#fff3ae80')+
        l('M-52 20Q0 9 52 20M-45-22Q0-31 45-22',plum,4)+oval(0,50,81,17,paper)+oval(0,52,76,12,plum);
    }
    function clock(){
      return dot(0,0,162,night)+dot(0,0,155,gold)+dot(0,0,149,blue)+dot(0,0,141,paper)+
        dot(0,0,133,'#e9874f')+dot(0,0,130,sun)+times(60,function(i){return rot(i*6,r(i%5?-1:-5,-134,i%5?2:10,i%5?7:24,plum));})+
        dot(0,0,16,plum)+p('M-5 3L-14-70L0-95L14-70L5 3Z',night)+
        rot(120,p('M-4 0L-8-108L0-131L8-108L4 0Z',plum))+dot(0,0,6,gold);
    }
    if(k==='railBridge'||k==='railQuilt'||k==='railWings'){
      var bridge=sky+dot(582,225,44,sun)+roof()+r(0,400,900,400,sea)+
        times(14,function(i){return r(116+i*83%490,415+13*i,45+(i%4)*24,4,'#84ebd756');})+
        p('M0 324H900V438H679C618 342 286 342 215 438H0Z',night)+
        l('M210 441C278 339 622 339 684 441','#598eb1',8)+
        child(363,253,.92,fire)+child(444,245,1.02,sea)+child(521,259,.87,ocean)+
        times(18,function(i){return r(25+i*50,289,6,36,night);})+r(0,282,900,8,night)+r(0,321,900,5,gold)+
        l('M214 342Q450 607 686 342',ice,5)+times(11,function(i){
          var x=260+38*i,y=385+i*(10-i)*3.5;
          return l('M'+x+' '+y+'l42 30m-32 0l42-30','#b6edfa7a',3);
        });
      if(k==='railBridge')return bridge+dust();
      if(k==='railWings')return bridge+r(0,0,900,800,'#16173385')+
        put(436,385,.72,move('fly',envelope(0,0,-12,true)+p('M-2-44Q-140-220-237-171L-178-117L-196-121Q-140-57-69-59L0-20L93-45L79-62L126-76L85-84Q203-136 187-219Q123-193 41-116Z',night)+dot(69,-66,5,fire)));
      return bridge+move('lower',l('M406 295L450 351L500 295',sun,4)+put(450,431,1,bag()))+dust();
    }
    if(k==='railMap'){
      return timber()+p('M193 178L661 153L692 520L234 569Z',paper)+p('M217 204L647 182L670 501L244 546Z','#e4b86d')+
        l('M235 229Q466 276 401 363T640 466','#669894',19)+times(10,function(i){
          var x=i%5*74+298,y=i<5?268:462,col=i<2?fire:sun;
          return l('M450 357L'+x+' '+y,plum,3)+dot(x,y,29,plum)+dot(x,y,26,i<2?rust:sea)+put(x,y,.25,bell(col));
        })+dot(450,357,65,plum)+move('show',put(450,357,.68,bell(gold)))+dust();
    }
    if(k==='railSignal'||k==='railTrain'||k==='railReturn'){
      var aboard=k==='railReturn';
      var platform=sky+roof()+p('M0 451H900V800H0Z',blue)+
        times(6,function(i){return p('M440 421L'+(12+i*170)+' 800h38L460 421Z','#427b90');})+
        p('M86 169L450 222L800 148V179L450 244L86 196Z',night)+
        put(310,290,1,r(-6,-20,12,195,night)+r(-30,-25,60,102,night)+dot(0,48,18,sea)+light(0,3,17,fire));
      if(k==='railSignal')return platform+put(520,394,1,r(-85,-124,170,199,night)+
        p('M-98-119L0-175L98-119Z',rust)+r(-54,-52,108,124,sea)+r(-48,-46,40,42,paper)+r(8,-46,40,42,paper)+
        dot(-13,25,5,gold)+put(0,-107,.29,clock())+l('M0 72V133',gold,4))+dust();
      return platform+put(460,363,1,r(-111,-126,530,250,night)+r(-102,-116,525,211,ocean)+
        r(-102,-103,520,12,gold)+r(-102,-61,520,92,'#bc553f')+r(-89,-77,91,176,night)+
        r(-84,-72,81,164,rust)+times(5,function(i){return r(-84,29+16*i,81,11,gold);})+
        times(4,function(i){return put(59+114*i,-14,1,r(-47,-60,94,97,night)+r(-41,-54,82,84,paper)+
          (aboard?child(0,-20,.68,i?sea:rust):'')+r(-47,30,94,22,ocean));})+
        r(-102,53,14,32,night)+r(1,60,455,8,fire)+dot(62,121,39,night)+dot(62,121,21,sea)+
        (aboard?move('tug',l('M30 12Q115 36 199 6T378-4',sun,6)+dot(115,21,9,fire)):''));
    }
    if(k==='railTen'||k==='railEleven'){
      var wall=timber()+r(148,163,604,386,'#382035')+r(154,169,592,374,'#ae6847')+r(157,172,586,368,'#e9ae68')+
        p('M157 469L278 400L357 430L466 367L607 452L670 361L742 400V540H157Z','#ae5943')+
        times(10,function(i){
          return put(255+(i%5)*40,256+(i<5?0:47),1,r(-15,0,4,53,plum)+p('M-11 0H17L8 13L17 23H-11Z',i%2?sea:plum)+dot(-13,-4,4,sun));
        })+l('M469 434V211H600V434',plum,15)+r(476,216,117,218,night)+
        times(9,function(i){return put(541-i*31,421+i*9,1,rot(70,oval(0,i%2?9:-8,5,10,plum)));});
      return wall+(k==='railTen'?p('M449 505Q377 420 485 363Q618 319 399 176H755V538Z',night)+light(528,314,12,fire):
        move('show',r(509,249,6,143,paper)+p('M515 249Q556 227 617 261L597 286L611 309Q562 282 515 305Z',fire)+
          put(555,268,1,p('M0-17L5-4L18 0L6 5L0 18L-5 4L-18 0L-5-6Z',sun))+
          times(6,function(i){return oval(552+(i%2?8:-8),455-i*19,5,9,sun);})))+dust();
    }
    if(k==='railBread'||k==='railFlour'||k==='railShoes'||k==='railSpoon'){
      if(k==='railSpoon')return timber()+put(442,362,1.6,rot(-9,quilt()))+
        move('lower',put(453,356,1,rot(44,l('M0-68V103',night,27)+l('M0-68V100',paper,19)+oval(0,-69,40,54,sun)+oval(0,-67,32,43,'#9b623d')+oval(4,-61,28,38,gold))));
      if(k==='railBread')return timber()+oval(450,381,202,113,plum)+oval(450,360,194,116,paper)+oval(450,360,170,97,sun)+
        times(2,function(i){return put(450,341,1,group('transform="scale('+(i?-1:1)+' 1)"',
          p('M-14-70C-209-112-177 82-19 82L-8 31Z','#ae4534')+p('M-14-70C-194-111-180 58-20 55L-10 31Z','#ec8f35')+
          p('M-18-76Q-73-7-22 66L-5 45Z',paper)+times(21,function(j){return put(-25-(j*7)%17,-54+j*5,1,rot(j*25,r(-9,1,15,8,[ocean,sea,sun][j%3])));})+
          l('M-118 4Q-127-62-58-56',gold,10)));})+haze(450,298,119,'#ffdfaf24')+dust();
      var flour=oval(449,385,208,95,sun)+times(83,function(i){return dot(244+(i*79)%407,311+(i*41)%178,i%6+2,paper);});
      if(k==='railFlour')return timber()+move('show',flour)+dust();
      function shoe(c){return r(-26,-121,51,115,plum)+r(-28,-54,55,56,paper)+p('M-32-24Q-10-9 23-24L39 33Q40 72-23 59L-37 53Z',hair)+
        p('M-32-24Q-6-7 23-24L38 26Q35 57-19 51L-34 47Z',c)+l('M-18 25L8 23',sun,6);}
      return timber()+flour+put(350,368,1,rot(-13,oval(0,0,36,55,'#be7753')+oval(-1,70,28,10,'#be7753')))+
        put(422,331,.91,rot(22,shoe(rust)))+put(540,320,1,rot(-8,shoe(fire)))+l('M497 347Q566 498 597 372',paper,4);
    }
    if(k==='railSnake')return sky+roof()+r(0,391,900,409,night)+
      r(193,225,483,61,plum)+l('M184 273H694M287 283V457M628 283V457',rust,22)+move('fly',
        p('M321 308Q406 319 421 390Q499 451 536 400T462 368L477 328Q638 302 579 414Q512 537 406 424Q381 402 303 458Q311 412 390 390Q389 337 321 308Z',ocean)+
        l('M342 315Q394 336 411 399Q509 495 559 403Q587 339 513 345M405 398Q352 404 314 445',mint,5)+
        times(4,function(i){return dot(443+i*23,435+(i%3)*5,6,gold);})+
        put(465,350,1,oval(0,0,63,35,'#279888')+oval(0,16,56,17,'#80ceb0')+dot(-17,-10,14,paper)+oval(-21,-10,4,10,plum)+
          l('M-49 15L-73 19L-82 13M-73 19L-77 29',fire,5))+
        p('M335 295L367 324L347 342L322 332Q282 344 278 325Q284 310 310 314Z',fire)+l('M287 329L328 327',sun,4)+
        put(312,447,.85,rot(-24,oval(0,0,23,20,peach)+l('M-17-10L-48-14M-16 0H-53M-16 10L-46 11M1-14L-20-29',peach,8))))+dust();
    if(k==='railPrint')return timber()+oval(450,361,204,112,sun)+times(2,function(i){
      return put(384+i*114,335+i*32,1,rot(i?17:-14,oval(0,0,37,51,'#ba7042')+oval(-1,68,28,15,'#ba7042')));
    })+dust();
    if(k==='railHome'||k==='railTower'){
      var lost=k==='railTower',a=lost?'#99acc1':mint,b=lost?fire:'#99acc1';
      function route(right,c){
        return group('transform="translate(450 457) scale('+(right?1:-1)+' 1)"',
          l('M0 73V0C0-80 135-37 135-116',c,20)+l('M0 73V0C0-80 135-37 135-116',night,11)+
          group('stroke-dasharray="1 9"',l('M0 73V0C0-80 135-37 135-116',c,6)));
      }
      return sky+times(12,function(i){return l('M0 '+(100+42*i)+'H900M'+(196+46*i)+' 180V571','#42678444',2);})+
        put(315,333,1,r(-35,-52,70,52,sea)+p('M-56-49L0-94L56-49Z',a)+r(-12,-37,24,37,a)+
          l('M-43 0H43',a,7)+label(-113,'회관',a,27))+put(585,333,1,put(0,-4,.38,tower())+label(-119,'한빛탑',b,26)+l('M-45 0H43',b,7))+
        route(!lost,'#46657b')+move('route',route(lost,lost?b:a))+
        light(lost?585:315,333,10,lost?fire:mint)+put(450,316,.68,bell(lost?fire:mint))+
        put(450,498,1,r(-38,-38,76,65,paper)+r(-31,-32,62,22,blue)+dot(-22,8,9,rust)+dot(22,8,9,rust))+dust();
    }
    if(k==='railCrate'||k==='railHook'){
      var pull=k==='railHook';
      return sky+roof()+r(0,435,900,365,night)+r(245,161,23,343,night)+r(630,161,23,343,night)+
        r(0,484,900,12,plum)+r(0,496,900,7,gold)+
        (pull?move('tug',l('M175 571Q433 530 525 301',plum,13)+l('M177 571Q433 530 525 301',fire,3)+
          put(484,393,.93,rot(-25,bag()))):put(450,398,1.16,bag()))+dust();
    }
    if(k==='railHug'||k==='railOpen'||k==='railClose'){
      var open=k==='railOpen',close=k==='railClose';
      // 같은 두 인물의 어깨를 기준으로 팔만 풀었다가 나루의 작은 손을 따라 등에 다시 얹는다.
      var brother=p('M235 697V487Q228 371 355 340L517 367L576 481L589 663Z',sea)+
        p('M225 672V492Q228 392 316 391L387 577Z',blue)+
        oval(410,293,95,91,peach)+p('M321 332C224 231 358 139 452 193Q509 189 518 269L470 253L442 232L436 252L374 291L359 338Z',hair)+
        l('M304 243Q337 189 413 201M324 248L372 219M468 222L492 243','#9a654f',7)+
        dot(338,316,26,peach)+p('M357 300L385 287L383 336L422 358L456 340L488 347L469 386L415 410L363 375Z',hair)+
        l('M377 338L393 362M405 365L410 386M428 364L436 386','#976757',6)+
        l('M395 278L428 269M470 264L493 270M396 296Q408 306 423 295M467 290Q477 299 489 286',hair,6)+
        l('M420 302Q424 324 440 321',ice,4)+dot(441,321,5,ice);
      var naru=p('M446 458L396 650H637L569 452Z',rust)+dot(535,354,76,hair)+
        dot(505,368,67,peach)+dot(605,385,32,hair)+p('M447 339Q496 228 593 321L615 405L568 438L528 422L525 371L486 336L497 363Z',hair)+
        l('M536 304L556 310M563 320L575 340',plum,6)+dot(541,386,13,peach)+l('M456 367Q464 375 476 370',hair,5)+
        oval(478,386,12,5,'#e57c64')+p('M452 416L570 404L594 431L478 466Z',gold)+l('M475 432L564 419',sun,6)+
        l('M523 466Q445 465 381 380',fire,39)+dot(375,370,20,peach);
      var arm=open?'M312 445Q321 586 533 528':'M312 445Q375 537 541 468';
      return sky+dot(465,355,230,close?'#ffbe68':'#ffdc92')+roof()+haze(406,334,317,'#ffb75f18')+
        brother+naru+move(close?'hug':'rest',l(arm,blue,75)+l(arm,sea,58)+
          put(open?550:552,open?519:456,1,rot(open?-7:-29,oval(0,0,45,29,peach)+l('M16-11H47M16 0H54M17 11H49',peach,10)+
            l('M20-6H42M24 5H46','#d57758',2)+l('M-8-16L19-30',peach,16)))+
          (open||close?put(open?518:525,open?521:457,.87,rot(-14,r(-13,-27,21,45,sun)+l('M-15-18L8-21M-14-8L9-11M-11 2L9 0',peach,10))):''))+dust();
    }
    var room=sky+put(450,358,1.12,clock());
    if(k==='railClock'||k==='railBreath')return room+put(448,389,.8,bell(gold)+r(-6,48,12,42,rust)+dot(0,95,17,hair))+
      (k==='railBreath'?move('show',l('M548 382Q569 364 550 347M579 399Q616 368 579 326M614 413Q669 361 617 310',sea,8)):'')+dust();
    var done=k.indexOf('Done')!==-1||k==='railStill',pin=k.indexOf('Pin')!==-1,win=k.indexOf('Window')!==-1,pull=k.indexOf('Pull')!==-1;
    var pocket=put(450,done?432:497,.94,quilt()+p('M-112-49Q0-103 112-49Q3-28-112-49Z',plum)+l('M-111-49Q-7-22 113-49',gold,7));
    return room+r(0,0,900,800,'#13132888')+
      (win?put(302,261,1,r(-60,-39,120,109,plum)+times(4,function(j){return r(-50+j%2*53,-30+Math.floor(j/2)*49,47,43,sun);})+
        p('M-50-32L58-32L341 194H116Z','#fffbb45c')):'')+
      (pin?move('pin',r(263,309,373,14,rust)+r(263,309,371,5,gold)+p('M235 317L275 299V332Z',sun)):'')+
      put(450,303,1.2,bell(gold)+r(-7,49,14,54,plum)+dot(0,106,21,rust)+dot(-6,101,6,gold))+
      (!done?times(2,function(i){return group('transform="translate(450 453) scale('+(i?-1:1)+' 1)"',
        l('M-252 120L-139 16L-65-26',sea,55)+l('M-75-25L-30-32',peach,45)+
        l('M-22-36L-8-47',peach,16)+l('M-159-334L-96-14L-126 1L-122-21L-183-344',hair,9)+
        l('M-118-25L-99 2M-113-31L-90-4',fire,5));}):'')+
      (k==='railBound'?'':move(done?'lift':'rest',pocket))+
      (pull?move('tug',l('M217 439Q271 420 337 466T522 458T708 410',plum,10)+l('M217 439Q271 420 337 466T522 458T708 410',fire,5)):'')+dust();
  }
  if(k.indexOf('rail')===0)return group('stroke-linecap="round" stroke-linejoin="round"',station());
  // 거울길에서 본 굴뚝, 솥에 떨어진 종의 추, 으능정이의 낮은 창.
  // 가게의 물결 두 번과 병실 창의 두드림을 같은 박자로 잇는다.
  function market(){
    var shot=k.slice(6), sea='#173b55', mint='#9ae6d5', blue='#386587', rust='#d25e3b', cream='#fff2d0',
      plum='#472538', wood='#93493d', peach='#ffa77b', flame='#ff9146';
    function has(names){return (' '+names+' ').indexOf(' '+shot+' ')>=0;}
    function move(cls,art){return group('class="mk-'+cls+'"',art);}
    function signAt(x,y,t,size,c){return put(x,y,1,label(0,t,c||cream,size));}
    function turn(x,y,a,art){return group('transform="translate('+x+' '+y+') rotate('+a+')"',art);}
    function echo(x,y){
      var wave=l('M-47 4Q-80-22-46-55M47 4Q80-22 46-55',cream,6);
      return put(x,y,1,move('knock',wave)+move('reply',put(0,4,1.36,wave)));
    }
    function vapor(x,y){
      return put(x,y,1,move('steam',l('M-27 0q25-15 6-36t2-38M8 3q22-23 0-46t3-42M40-4q-15-12-2-29','#ffedce88',8)));
    }
    function candle(lit){
      return (lit?haze(0,-58,98,'#ffc85518')+move('flame',p('M0-47Q-25-55 3-87Q4-76 11-69T0-47',gold)+dot(0,-57,6,cream)):vapor(0,-48))+
        l('M0-47V-35',ink,4)+r(-7,-39,14,42,cream)+l('M-6-28l12-7M-6-15l12-7M-6-2l12-7',rust,5);
    }
    function head(x,y,s,hair,coat){
      return put(x,y,s,p('M-38 0Q-37-36 0-38Q36-36 38 0',coat)+p('M-15-34L0-20L15-34',paper)+
        dot(0,-56,28,hair)+dot(0,-51,21,peach)+p('M-24-53Q0-52 6-70L24-50Q19-85-7-79Z',hair)+
        dot(-8,-50,2.5,ink)+dot(8,-50,2.5,ink)+l('M-4-42Q0-38 4-42',wood,2));
    }
    function stool(){
      return r(-48,5,13,35,wood)+r(35,5,13,35,wood)+r(-43,17,83,6,table)+r(-55,1,110,10,wood)+r(-56,-5,112,9,'#ecad64')+dot(-41,6,2,ink)+dot(41,6,2,ink);
    }
    function cauldron(noodles){
      return oval(0,36,104,14,ink)+r(-113,-19,226,12,ink)+p('M-91-35L-86 13Q-80 49 0 45T86 13L91-35',sea)+
        l('M-83-20Q-81 34-39 32',blue,6)+oval(0,-34,92,24,blue)+oval(0,-34,84,17,ink)+
        (noodles?oval(0,-31,78,14,'#ba632e')+times(9,function(i){return put(-61+i*13,-38+i%3*6,1,l('M0 4q7-11 13 0t14 1',paper,4));}):'');
    }
    function weight(){
      return l('M0-79V-18',ink,19)+l('M-2-77V-13',gold,10)+dot(0,0,25,plum)+dot(0,-1,21,'#c67b43')+
        dot(-4,-5,15,gold)+dot(-9,-12,5,cream)+l('M-21 3H21',wood,4);
    }
    function bell(rung){
      return l('M-14-112Q-17-149 0-145Q17-149 14-112',gold,9)+
        p('M-94 20Q-64-10-61-60Q-60-120 0-120Q60-120 61-60Q64-10 94 20Z','#b66433')+
        p('M-76 17Q-53-15-51-64T16-113Q-7-88 7 10',gold)+
        l('M-57-76Q0-86 57-76M-70-10Q0-19 70-10',paper,7)+p('M0-71l21 23-21 23-21-23Z',rust)+
        dot(0,-48,7,cream)+oval(0,21,100,22,gold)+oval(0,22,93,15,plum)+
        (rung?turn(0,24,-12,put(0,43,.62,weight())):'');
    }
    function chop(){
      return turn(0,0,-9,r(-78,-26,156,52,'#ae2c31')+l('M-73-21H73V21H-73Z','#ffdca3',2)+signAt(0,9,'대피 완료',27));
    }
    var sky=r(0,0,900,800,'#101731')+haze(447,334,426,'#46689d12')+dust()+
      dot(573,200,40,'#ffdfaa')+haze(573,200,116,'#ffc9650e')+
      p('M0 416V228L142 312L243 241L397 345L523 270L649 316L759 211L900 278V416','#31476a')+
      times(23,function(i){var h=33+(i*67)%83;return put(i*41,393-h,1,r(0,0,42,h,ink)+r(7,11,8,8,i%3?gold:blue)+r(23,11,8,8,wood));});
    function water(y,c){
      return r(0,y,900,800-y,c)+times(55,function(i){return r((i*73)%880,y+(i*23)%201,18+(i*7)%51,i%2?3:1,i%5?'#92ddff41':'#ffdf8d8c');});
    }
    if(has('Steam Bath Kiln')){
      var kiln=has('Kiln'),bath=has('Bath');
      return sky+(bath?put(547,383,.63,tower()):'')+
        (kiln?r(410,174,69,182,plum)+r(402,172,85,20,wood)+r(423,190,17,153,wood):'')+
        (bath?'':move('steam',times(10,function(i){return dot(441+Math.sin(i)*16,(kiln?167:333)-i*14,21+i*4,kiln?'#2c2031d9':'#c9e6e7ad');})))+
        p('M216 347L264 282H632L686 347',ink)+r(242,340,413,59,plum)+r(308,309,284,66,wood)+
        r(315,314,270,55,kiln?red:sea)+(kiln||bath?signAt(450,353,kiln?'원동 불가마':'유성온천 족욕장',bath?28:34):haze(450,326,132,'#cbe7eb19')+vapor(448,355))+
        water(399,kiln?'#522f43':'#23586e')+
        (bath?put(449,479,1.14,l('M-56 0a32 32 0 1 0-.1 0M56 0a32 32 0 1 0-.1 0',ink,9)+
        l('M-56-31L-24-72L7-31H-56M-29-62L39-68L7-31M56-31L33-88H15M-20-64L-27-83H-41',gold,7)+
        r(-42,-90,32,10,ink))+oval(452,456,152,6,'#9ff6e3a6'):'')+
        (kiln?haze(450,391,235,'#ff8b2813')+r(406,382,88,19,'#ffe47c'):vapor(339,452)+vapor(583,460));
    }
    if(has('Table Freeze Tip Empty Candle')){
      var frozen=has('Freeze'),empty=has('Empty'),single=has('Candle');
      var chair=put(0,0,1,r(-54,-124,108,141,sea)+r(-48,-118,96,128,blue)+
        l('M-41 9V-110H41V9','#9beaf1',3)+p('M0-96l13 18-13 18-13-18Z',mint));
      return sky+times(9,function(i){return put(i*113,0,1,p('M-52 0H52V230L26 174L-3 228L-35 148L-52 173','#78cced55'));})+
        put(352,388,1,chair)+put(548,388,1,chair)+
        (single||empty?'':group('opacity=".83"',head(352,382,1.32,plum,rust)+head(548,382,1.32,ink,sea)))+
        (single?vapor(352,342)+vapor(548,342):'')+
        p('M0 800V556L278 374H622L900 556V800',frozen?'#6fbecd':wood)+
        (single?put(450,432,1.8,p('M-89-11L-29-56L89-3L49 21L-3 28Z',mint)+turn(-21,6,62,candle(false))):
        turn(450,432,has('Tip')?10:0,oval(0,0,106,18,cream)+r(-74,-49,148,51,'#fac285')+r(-74,-28,148,12,rust)+
          oval(0,-49,74,16,cream)+times(7,function(i){return dot(-61+i*20,-45+(i%2)*6,8,red);})+put(0,-57,1,candle(!empty))))+
        (frozen?move('shut',p('M0 412L220 492L274 294L355 464L461 491L624 295L672 440L900 374V800H0Z','#8feaffaa')+
         l('M246 491L277 320L299 442M558 416L620 330L578 461',cream,6)):'')+dust();
    }
    if(has('Crib Tongs Ash Mute')){
      var hot=has('Tongs');
      return r(0,0,900,800,'#281c31')+times(10,function(i){return times(9,function(j){return r(i*121-76*(j%2),156+j*46,118,42,i%3?plum:'#55303d');});})+
        p('M253 527V339A197 197 0 0 1 647 339V527',ink)+haze(450,393,286,'#ff792520')+
        times(8,function(i){return put(292+45*i,454,.7+i%3*.16,move('flame',p('M-55 0Q-78-76-4-166Q-21-92 27-105Q14-49 58 0',i%2?flame:gold)));})+
        r(0,448,900,352,table)+r(0,450,900,9,wood)+
        (hot?put(433,381,1.23,bell(false))+l('M860 175L569 328L510 308M860 382L568 328L513 371',ink,20)+
          l('M845 176L570 316M858 358L570 316','#827282',6)+move('rise',p('M682 311Q565 362 632 192Q633 259 686 231Q716 183 752 220L790 301Z',ink)):
        has('Crib')?put(450,374,1.17,oval(0,84,159,17,ink)+r(-156,21,312,60,wood)+r(-162,18,324,10,gold)+
          turn(-6,4,-12,oval(0,12,124,55,sea)+oval(-62,-26,63,54,cream)+dot(-61,-27,45,peach)+
            l('M-87-28q7 8 14 0M-53-28q7 8 14 0',ink,4)+dot(-65,-13,5,red)+dot(-90,-19,6,'#f58468')+
            p('M-22-26Q80-86 106-9L121 27H-93Z',rust)+l('M-45 28L47-27',gold,7)+turn(23,6,69,r(-7,-39,14,42,cream)+l('M-6-28l12-7M-6-15l12-7M-6-2l12-7',rust,5))+dot(23,4,14,peach))+
          r(-158,44,316,10,'#b96644')+r(-154,70,308,8,plum)):
        has('Ash')?p('M248 455Q332 418 371 451L404 392L521 440L674 460Z',ink)+move('rise',times(31,function(i){return turn(355+i*47%193,263+i*61%184,39*i,r(-3,-9,7,17,ink));})):
        put(450,403,1.23,bell(false))+oval(450,481,98,13,'#25152a'))+dust();
    }
    if(has('Closed Knock Fall Ink Mark Pack Scrape Open Sign Song Pot Bell Flock')){
      var open=has('Open Sign Song Pot Bell Flock'),wide=has('Bell Flock');
      function front(i){return r(-180,-36,360,245,plum)+r(-167,-35,334,220,open?gold:ink)+
        (open?times(7,function(i){return r(-166+i*48,-34,8,181,'#ba6a47');})+haze(0,57,162,'#ffe8881a')+head(0,159,1.5,plum,sea):
         times(12,function(i){return r(-159,-32+i*17,318,15,i%2?sea:'#224660');}))+
        times(11,function(i){return put(-180+i*33,-101,1,p('M3 0H31L35 56Q18 78-1 56Z',i%2?rust:'#ffc67d')+r(2,45,33,6,wood));})+
        r(-150,-98,300,49,ink)+signAt(0,-62,['그릇집','중앙시장  칼국수','방앗간'][i],30)+
        (open?'':put(0,31,1,chop()));}
      var awning=sky+times(3,function(i){return put(450+(i-1)*349,wide?440:293,wide ? .72 : 1,front(i));})+water(wide?553:438,sea);
      if(wide)return awning+turn(450,392,has('Flock')?13:0,move('rise',bell(true)))+
        (has('Flock')?l('M446 261L312 215M446 261L519 190M446 261L588 269',paper,4):'')+
        times(has('Flock')?3:1,function(i){return put([312,519,588][i],[215,190,269][i],.94,
          p('M-9-7Q-12-66-65-57L-36-23L-80-48L-38-5L-89-1L-54 17Q-18 39 0-5L19 2L3-12Z',cream)+
          l('M-62 1L-49 9L-44-7',blue,4)+dot(-7,-7,3,ink));});
      if(has('Mark'))return awning+turn(438,390,-8,r(-132,-73,264,146,paper)+r(-54,-73,5,146,gold)+r(51,-73,4,146,gold)+
        l('M-108 46L-63-9L27 11L87-50',sea,7)+times(4,function(i){return dot([-108,-63,27,87][i],[46,-9,11,-50][i],12,rust);})+
        haze(87,-50,72,'#ffde8140')+dot(87,-50,8,cream));
      if(has('Pack'))return awning+turn(458,382,14,l('M-83 100L-43-100M83 100L43-100M-57-44H57M-65 5H65M-69 50H69',plum,22)+
        l('M-83 100L-43-100M83 100L43-100M-57-44H57M-65 5H65M-69 50H69','#d48a4c',15)+
        l('M-53-50L-61-36M48-48L61-39M-68 1L-57 8M61 1L73 9',paper,7));
      if(has('Scrape'))return awning+turn(469,335,-43,l('M0 0V258',wood,34)+l('M-6 0V258','#f6b860',23)+
        oval(0,-2,47,66,paper)+oval(-5,-14,37,46,'#da8c49')+l('M-30-29q3-19 24-23',gold,5))+
        times(11,function(i){return turn(375+19*i,356+(i*47)%89,i*76,r(-7,-2,15,7,red));});
      if(has('Fall Ink'))return awning+move('rise',times(14,function(i){return turn(288+41*i%322,258+89*i%201,47*i,
        oval(-24,-24,17,10,'#99cddd99')+oval(24,-24,17,10,'#99cddd99')+dot(0,-4,28,'#180f25ee')+label(5,'대피완료'[i%4],'#ff9980',28));}))+
        (has('Fall')?turn(461,377,32,move('shut',put(0,0,1.56,weight()))):'');
      if(has('Closed'))return awning+put(450,504,.88,r(-148,-53,296,92,'#152444')+l('M-140-47H140V35H-140Z',blue,5)+
        turn(0,-1,180,chop()))+l('M278 501q71-12 184 1t154 2','#a4e3d5aa',5);
      if(has('Knock'))return awning+put(450,427,1.06,cauldron(false))+turn(508,376,51,l('M0 0V-188',wood,21)+l('M0 0V-184',paper,11)+
        oval(0,0,17,27,gold))+echo(449,411)+oval(452,502,108,6,blue);
      if(has('Pot'))return awning+put(450,432,1.43,cauldron(true)+turn(3,-69,32,move('rise',weight()+
        l('M-22 2Q-8 11 10-5T42-7Q53 10 61 22T75 16M-22-1Q-14 4 11-10T48-8L66 5',cream,4))))+vapor(368,372);
      if(has('Sign'))return awning+turn(452,389,-8,l('M-190-39H191',wood,18)+r(-128,-43,254,112,sea)+
        l('M-117-36H116V62H-117Z',mint,3)+signAt(0,32,'영업 중',51)+signAt(-159,-47,'마루',20));
      return awning+(has('Song')?echo(453,377)+turn(430,319,-7,r(-95,-42,190,66,ink)+signAt(0,5,'네에!',42)):'')+
        put(451,468,.88,cauldron(true))+vapor(372,425);
    }
    // 같은 자리의 낮은 창을 먼저 가리고, 다시 켜고, 발판 위 또는 열두 칸으로 확대한다.
    function windowPane(x,y,w,h,on){
      return put(x,y,1,r(0,0,w,h,ink)+r(5,6,w-10,h-12,on?blue:sea)+
        p('M7 '+(h-9)+'L'+(w*.65)+' 9H'+(w-7)+'L'+(w*.34)+' '+(h-9)+'Z','#a5f1ff2e')+
        (on?r(9,h-20,w-18,11,peach):''));
    }
    function carriage(){
      return p('M-248 64L-228-65Q-215-86-198-86H258V64Z',cream)+r(-245,9,504,24,rust)+
        times(5,function(i){return windowPane(-211+93*i,-64,81,65,true)+head(-170+93*i,-5,.58,i%2?ink:wood,i%2?sea:red)+
          dot(-174+93*i,61,22,ink)+dot(-174+93*i,61,13,blue);})+dot(-226,25,9,gold);
    }
    function panel(on){
      return times(12,function(i){
        var x=(i%4)*98+254,y=202+82*Math.floor(i/4);
        return windowPane(x,y,98,82,on || i!==9);
      });
    }
    var square=sky+r(0,417,900,383,'#211932')+times(9,function(i){return l('M450 417L'+i*130+' 800','#553450',4);})+
      l('M93 170H807L726 459H174Z',sea,20)+l('M99 168H801L721 454H179Z',mint,4)+
      p('M104 175H796L720 450H180Z',ink)+panel(has('Watch Relay Letters Step'))+signAt(450,194,'으능정이 하늘길',21);
    if(has('Train'))return sky+water(445,sea)+move('train',put(467,356,1,carriage()))+haze(254,381,114,'#fff69c17')+
      turn(451,476,-12,dot(-67,0,33,wood)+dot(-67,0,25,gold)+dot(-67,0,14,plum)+l('M-37 0H86V25M58 0V16',gold,13));
    if(has('Soup'))return timber()+times(4,function(i){
      return put(360+180*(i%2),302+137*Math.floor(i/2),.9,oval(0,33,87,28,plum)+
        p('M-76-14Q-71 54 0 54Q71 54 76-14',mint)+oval(0,-12,76,40,cream)+oval(0,-11,66,33,'#bc6d3d')+
        times(7,function(j){return put(-47+j*12,-18+j%3*9,1,l('M0-4q8-12 14-1t11 3',paper,4)+
          (i===3?'':dot(j*13%27,-12+17*j%33,5,'#457953')));})+
        (i===3?put(0,74,1,r(-56,-30,112,45,paper)+signAt(0,4,'해준',31,ink)):''));
    })+vapor(382,414)+vapor(510,286);
    if(has('Hands')){
      function hand(v){
        return p('M-174 34L-72 17L-44-32H3V54L-64 70L-182 120',v?sea:rust)+
          p('M-64 20L-53-24Q-39-38-18-31H18Q44-21 30 26Q27 46 4 51L-58 53Z',peach)+
          (v?l('M13-12L63-66M17 1L83-28',peach,21):l('M-15-7L17 3M-15 8L20 17M-17 22L17 31',wood,3))+
          l('M-40-21Q-18-6 2-11',peach,24);
      }
      return square+put(373,356,1.09,hand(false))+put(551,351,1,group('transform="scale(-1 1)"',hand(true)))+
        l('M412 251L434 286M457 247L454 277M406 441L427 421',gold,6);
    }
    if(has('Low Trace Letters')){
      var low=has('Low'),many=has('Letters');
      return square+r(225,224,450,246,ink)+
        (many?times(4,function(i){var x=233+i*110;return windowPane(x,232,110,224,true)+
           signAt(x+55,368,i===1?'누':i===2?'나':'·',78);}):
         windowPane(236,234,428,225,true)+(low?put(439,298,1.3,chop())+echo(449,399):
           haze(463,362,154,'#ceffff19')+move('rise',l('M364 288V353H485M325 379H514M421 384V419','#effffc',13))+
           turn(559,414,-33,l('M0 7L0-56',peach,21)+oval(-8,20,29,40,peach)+r(-42,40,69,102,blue))))+dust();
    }
    var chair=r(-60,-155,120,158,wood)+r(-51,-148,102,137,red)+l('M-44-144H44V-25H-44Z',gold,4)+
      p('M-27-117L-12-105L0-126L13-105L28-117L20-86H-19Z',gold)+r(-61,0,18,58,wood)+r(43,0,18,58,wood)+
      r(-80,-22,160,25,wood)+r(-79,-23,158,9,gold);
    if(has('Dark'))return square+move('shut',put(450,466,2.25,chair)+times(12,function(i){return dot(320+(i*57)%273,356+(i*117)%159,44+i%4*26,'#100c23df');}));
    return square+(has('Chair')?put(450,427,1.16,chair):has('Relay')?times(12,function(i){
      return head(303+(i%4)*98,282+82*Math.floor(i/4),.8,[ink,plum,wood][i%3],[rust,blue,red][i%3]);}):
      has('Solo')?put(491,402,1,chair)+put(415,436,1.36,stool())+head(412,428,.94,ink,rust)+echo(370,365):
      has('Watch')?times(12,function(i){return head(260+i*35,467,1.19-.052*i,i%2?ink:wood,i%3?rust:blue);})+put(443,487,.88,stool()):
      put(450,428,1.13,chair)+move('rise',put(450,438,1.91,stool())))+dust();
  }
  if(k.indexOf('market')===0)return group('stroke-linecap="round" stroke-linejoin="round"',market());
  // 수면에 비친 뒷칸. 갑천에 걸린 같은 창을 목척교 아래와 보문산 방송실에서 본다.
  function reply(){
    var key=k.slice(5), teal='#60d6cb',blue='#284b68',sea='#18334e',pearl='#c3f6ed',sun='#ffe4a1',
      ember='#ee6540',plum='#32213d',wine='#842f43',shade='#0d132b',bone='#ffe9c4';
    function moving(name,s){return group('class="rp-'+name+'"',s);}
    function fire(x,y,h){
      return put(x,y,h,haze(0,-19,74,'#ff7d3715')+moving('flame',
        p('M-14 0Q-28-15-15-37L-9-22Q3-37-2-58Q20-36 12-20L22-28Q27-9 15 0Z',ember)+
        p('M-10 0Q-15-10-3-19L1-33Q4-18 12-12L9 0Z',sun)));
    }
    function night(warm){
      return r(0,0,900,800,shade)+haze(450,360,507,warm?'#e9614423':'#40b7cf19')+dust()+
        p('M0 263L185 333L263 291L360 345L506 267L558 298L649 254L900 335V630H0Z',warm?'#4b2339':'#254663')+
        p('M0 337L200 380L370 313L527 362L624 314L816 347L900 320V680H0Z',warm?plum:sea)+
        times(38,function(i){return r(i*24,377-i*39%61,16+(i%5),121,ink)+r(i*24+4,389-i*39%61,5,4,i%3?gold:blue);});
    }
    function river(y){
      return r(0,y,900,800-y,'#102441')+r(0,y,900,7,blue)+
        times(53,function(i){return r(117+i*127%678,y+8+(i*41)%189,7+i*17%73,2+i%3,[teal,gold,pearl][i%3]+'69');});
    }
    function kid(x,y,s,summer){
      return put(x,y,s,oval(0,1,46,8,ink)+l('M-11-52L-13-8M12-52L14-6',ink,18)+
        l('M-19-5H-8',summer?red:paper,11)+l('M10-5H24',red,13)+l('M9-1H26',paper,4)+
        p('M-23-86L23-86L30-32H-29Z',wine)+p('M-19-86L19-86L23-37H-22Z',ember)+
        l('M-18-77L-32-51M19-77L27-59L48-94',red,16)+dot(49,-94,8,bone)+
        dot(0,-105,33,ink)+oval(0,-98,27,24,'#ffcd94')+
        p('M-29-98L-9-115L-12-106L7-113L26-101L32-115L22-131L-21-131Z',ink)+
        dot(-11,-98,3,ink)+dot(11,-98,3,ink)+oval(0,-87,4,3,wine)+
        l('M-20-76Q0-66 21-76',teal,11)+l('M16-72L35-41',teal,10));
    }
    function hand(c){
      return p('M-25 58L-26 39Q-47 20-56 1Q-59-11-49-9L-30 9L-37-37Q-36-51-25-44L-14-10L-16-56Q-10-70-2-57L2-13L7-51Q14-62 21-50L17-7L28-37Q39-43 41-31L33 21Q30 34 22 41V58Z',c);
    }
    function hazeRope(){
      return moving('mist',l('M-36 11C-123-16 5-27-62-70S-10-106-19-165',shade,22)+
        l('M20 16C-25-30 48-57 3-92S40-106 23-144',plum,11)+
        times(7,function(i){return dot(-56+i*43%72,-36-i*18,3+i%6,ink);}));
    }
    function coach(x,y,s){
      return put(x,y,s,[-76,76].map(function(n){return dot(n,60,22,shade)+dot(n,60,13,blue)+dot(n,60,6,gold);}).join('')+
        r(-127,-65,254,122,shade)+r(-120,-58,240,106,wine)+r(-120,23,240,21,red)+r(-121,23,242,6,gold)+
        p('M-139-57L-121-77H121L139-57Z',ink)+l('M-134-59H134',teal,5)+
        times(3,function(i){return put(-78+i*78,-20,1,r(-35,-32,70,70,shade)+r(-30,-27,60,59,i===1?sun:'#ef994b')+
          (i===1?dot(0,1,16,plum)+r(-15,17,30,15,plum)+put(17,-6,.19,hand(plum)):p('M-27-27L-1-27L-30 16Z','#ffefba80')));})+
        dot(-113,11,5,sun)+dot(113,11,5,sun));
    }
    function foot(c){
      return p('M-13 26Q-22 3-16-32Q0-43 16-32Q21-20 13 28Q0 36-13 26Z',c)+
        l('M-13-18H12M-13-8H12M-10 3H10M-9 17H10','#946052',4);
    }
    function sock(){
      return group('transform="rotate(19)"',l('M0-85V36L-72 68',plum,86)+l('M0-85V36L-72 68',bone,77)+
        r(-42,-120,84,48,wine)+r(-42,-108,84,8,ember)+dot(-75,69,39,red)+
        times(5,function(i){return group('transform="rotate('+72*i+' 9 34)"',oval(9,18,7,12,'#ee9c28'));})+
        dot(9,34,7,wine)+l('M8-54V1M20-54V-3M-5-54V-4','#c48a6b66',3));
    }
    function scarf(){
      return p('M-120-69L95-88L119 67L-107 83Z',wine)+
        times(8,function(i){return l('M-114 '+(i*19-61)+'l205 -18',i%2?ember:gold,4);})+
        p('M0-11L99-22L107 66L10 76Z',red)+l('M3-10L94-20',bone,7)+l('M16-4L24 67L101 59',gold,3);
    }
    function hospital(){
      if(key==='Sled')return timber()+put(467,372,1.17,group('transform="rotate(-13)"',scarf()))+
        l('M360 399Q327 286 424 302L548 276Q588 266 609 310',ink,28)+
        l('M360 399Q327 286 424 302L548 276Q588 266 609 310',ember,17)+
        l('M409 301L561 273',red,26)+l('M409 295L559 267','#ffab71',4)+haze(382,368,169,'#ff9a4710');
      if(key==='Thread')return timber()+put(434,381,1.31,scarf())+put(480,379,1,hazeRope())+
        l('M614 434Q522 483 477 391T379 319T240 380',ink,6);
      var ward=key==='Ward',s=night(false);
      if(ward)return s+r(0,388,900,190,table)+r(0,388,900,10,gold)+
        times(2,function(i){return put(i?596:298,328,1,
          r(-58,-101,116,241,ink)+r(-51,-94,102,165,blue)+l('M0-94V75M-51-30H52',sea,9));})+
        r(345,349,210,92,plum)+r(357,361,186,80,table)+dot(414,366,28,ink)+dot(419,365,22,'#efb882')+
        l('M407 367h8M424 367h8',ink,3)+p('M431 391Q450 334 525 374L551 407H409Z',teal)+
        times(9,function(i){return r(346+i*25,389,9,56,'#c4714e');})+r(336,383,228,13,'#ffb65d')+
        l('M336 439Q450 488 563 439',table,16)+
        times(12,function(i){
          var x=273+i*32,y=247+(i*43)%50+(i===5?42:0);
          return l('M'+x+' 124V'+y,'#f3cc9b66',2)+moving('mist',haze(x,y,33,'#ffc98011')+dot(x,y,9,sun)+dot(x-5,y,6,pearl));});
      if(key==='Split')return s+river(411)+coach(246,342,.82)+
        l('M347 341q34 0 42 48M481 342q-42 3-41 55',sun,6)+moving('tip',coach(586,344,.82)+put(631,306,.75,hazeRope()))+
        times(3,function(i){return put(408+i*10,329,1,group('transform="rotate('+(i*45-45)+')"',r(-2,-24,4,15,gold)));});
      return s+river(390)+p('M40 389V318H860V389H677Q450 266 223 389Z',ink)+
        l('M204 395Q450 265 696 395',gold,6)+l('M34 317H866M232 281Q450 203 668 281',teal,7)+
        times(15,function(i){var x=i*30-210;return r(449+x,243+x*x/1160,4,72-x*x/1160,teal);})+
        put(620,313,.9,hazeRope())+p('M38 582Q284 352 660 462L824 700H38Z','#a66e58')+
        times(6,function(i){return put(275+i*55,514-13*i+10*(i%2),.64-i*.048,i%2?foot(table):oval(0,0,12,24,table));})+
        (key==='Trail'?'':times(2,function(i){return r(i?634:230,151,36,352,table)+r(i?634:261,151,5,352,gold);})+
          times(4,function(i){return r(260-i*42,434+i*26,380+i*84,29,plum)+r(260-i*42,434+i*26,380+i*84,5,gold);}));
    }
    // 다리 밑의 발과 수문 위의 발. 같은 뒷칸과 세 창은 그대로 두고 반대쪽만 선장이 들어 준다.
    function claw(x,y,s){
      var talon=p('M0 20L-13-26Q-5-59 28-76Q15-49 17-28L28 0Z',bone)+p('M1 11L-8-23L0-42L6-23L17 0Z','#b48270');
      return put(x,y,s,p('M-95 190L-58 42L-101-4L-33-3L35-13L98-4L38 61L22 210Z','#ab7366')+
        p('M-80 199L-47 39L-80 11L18 5L88-1L26 41L3 202Z',bone)+
        times(3,function(i){return group('transform="translate('+(-97+i*75)+' '+(i===1?2:-12)+') rotate('+(i*15-28)+')"',talon);})+
        l('M-97-5Q0 17 93-6',bone,21)+l('M-52 37L-21 51L34 33M-64 89L-25 110L26 93','#bb8273',11));
    }
    function dragon(){
      var s=night(false);
      if(key==='Twins')return s+river(367)+haze(450,368,255,'#84fff214')+
        times(2,function(i){
          return put(367+i*166,396,1.17,group('transform="scale(1,-.78)" opacity=".34"',kid(0,0,1))+kid(0,0,1));
        })+times(20,function(i){return r(219+i*161%379,400+7*i,48,4,blue);});
      if(key==='Tracks')return r(0,0,900,800,table)+haze(424,372,365,'#ffb95420')+
        times(98,function(i){return oval(162+i*129%573,201+i*51%355,i%4+1,1.4,i%3?table:sun);})+
        times(4,function(i){
          return put(i%2?516:352,i>1?446:301,1.17,foot(table)+oval(50,17,11,23,table)+
            times(5,function(j){return dot(39+j*6,-12+(j*j)/2,4-j*.37,table);}));
        })+group('transform="translate(632 327) rotate(-63)"',claw(0,0,.91));
      if(key==='Sock')return s+river(430)+haze(453,348,202,'#fff29c16')+claw(478,460,1.5)+put(472,337,1.03,sock())+
        times(3,function(i){return dot(380+i*15,424+9*i,5-i,teal);});
      if(key==='Bind')return s+claw(466,359,1.26)+put(469,397,1.44,hazeRope())+
        times(4,function(i){return l('M325 '+(377+i*19)+'q117 '+(i%2?71:-50)+' 226 0',shade,15);})+
        r(433,310,39,42,plum)+r(441,317,23,28,sun)+haze(451,324,88,'#ffb63d14');
      var palm=key==='Palm',tipped=key==='Hold'||palm;
      s+=times(2,function(i){return put(i?656:242,292,1,
        r(-34,-121,68,307,ink)+r(-23,-111,46,281,blue)+r(-35,-71,70,13,shade)+r(-21,-61,9,171,'#6599ae')+
        r(-11,-97,22,19,shade)+dot(0,-87,6,ember));})+
        times(4,function(i){return r(269,238+47*i,362,45,'#355775')+r(269,240+47*i,362,7,sea);})+
        river(415)+put(450,273,1,label(0,'갑천 수문',pearl,22))+claw(palm?450:366,425,palm?1.34:.76);
      if(!tipped){
        s+=p('M502 417H693L658 461H539Z',wine)+l('M508 424H684',ember,9)+
          r(586,362,55,54,ink)+r(579,361,69,10,ember)+r(596,377,34,25,gold)+
          dot(561,390,14,ink)+l('M552 415L562 395L539 387',ink,13)+l('M547 383h29',bone,6);
        if(key==='Tow')s+=l('M488 349L540 386L547 421H506',gold,6)+l('M550 386L526 391',paper,5);
        else if(key==='Cut')s+=times(7,function(i){
          return l('M'+(417+i*15)+' 387l36 41 107 -35M'+(450+i*15)+' 387l-29 36',teal,3.3);
        });
        else s+=l('M582 426L484 375',gold,9);
      }
      var wake=palm?542:492;
      return s+river(wake)+oval(palm?429:357,wake,95,9,teal)+oval(palm?429:357,wake+2,83,7,sea)+
        group('transform="rotate('+(tipped?9:0)+' 395 350)"',coach(palm?450:402,348,palm ? .56:.76))+
        times(18,function(i){return r(216+i*89%441,451+i*21%63,23+i,3,i%3?teal:blue);});
    }
    function hill(){
      var s=night(true);
      function post(x,y,t,burn){
        return put(x,y,1,p('M-61 67L-54-94L-20-128L37-116L56-82L60 67Z',ink)+
          p('M-48 58L-45-80L-10-116L39-95L42 59Z','#896263')+p('M39-95L48-74L51 54L37 59Z',table)+
          l('M-43-81L-10-116L39-95',paper,5)+
          times(t.length,function(i){return label(-59+i*33,t[i],bone,30);})+(burn?fire(27,55,1.59):''));
      }
      if(key==='Road')return s+p('M406 356L487 356L699 611H154Z',table)+post(292,419,'중앙시장',true)+post(607,419,'으능정이',true)+
        post(450,339,'전민동',false)+times(25,function(i){return dot(223+i*37%450,314-i*59%173,2+i%3,gold);});
      if(key==='Ash')return s+put(450,357,1.17,p('M-93 113L-68-37L-42-57L-42-103H46V-53L74-37L89 113Z',bone)+
        p('M-54 113L-40-21H46L52 113Z',red)+l('M-38-21L-60-85M40-21L58-85',wine,10)+
        p('M-48-59L-24-115H28L43-59L0-27Z',shade)+put(18,-48,.55,hazeRope())+
        r(-64,6,108,90,plum)+r(-58,12,96,78,paper)+label(51,'배달',ink,25)+l('M-39 63H22M-39 73H1',red,3));
      if(key==='Douse')return s+post(450,379,'전민동',false)+p('M250 413Q384 233 523 363T715 421L507 509L326 471Z','#30558b')+
        l('M278 414Q402 266 523 380T682 425',gold,7)+put(450,407,.78,hand(paper))+put(312,384,.78,hazeRope());
      if(key==='Name')return timber()+group('transform="rotate(-8 450 357)"',
        r(298,284,304,157,'#a56c49')+r(303,282,294,146,'#ffdc9d')+l('M388 285V422',table,3)+
        put(348,356,1,label(12,'28',ink,39))+put(493,338,1,label(0,'해준','#ad795d',35))+
        r(413,362,159,45,red)+put(492,395,1,label(0,'대피 완료',bone,26))+fire(572,341,.87));
      if(key==='Write')return s+r(361,81,178,585,shade)+r(372,81,156,579,table)+
        times(7,function(i){return l('M'+(383+i*21)+' 193q18 50 0 211t0 156','#8b5240',4);})+
        put(454,325,1,label(0,'마루',bone,56)+label(88,'해  ',gold,56))+l('M455 379l41 -2',gold,6)+
        p('M469 382L517 329L631 276L649 303L534 361Z',pearl)+l('M542 331l18 34',ink,12);
      if(key==='Sing')return s+put(467,406,1,oval(0,0,130,48,ink)+p('M-93 17L-120-26L-32-83L19-88L105-25L104 20Z',blue)+
        p('M-84-42L-32-83L19-88L56-49L-29-55Z',teal)+l('M-35-66L-9-34L-13-14L25 21',pearl,6))+
        moving('call',times(3,function(i){return l('M'+(406-24*i)+' '+(301-17*i)+'q'+(56+24*i)+' -61 '+(112+48*i)+' 0',sun,6);}));
      if(key==='Arrow'||key==='Pack'){
        var pack=key==='Pack';
        return s+put(574,335,.57,tower())+p('M579 312L248 590H775Z',sea)+
          l('M446 548Q673 422 522 427T581 330',gold,14)+
          put(391,373,1,pack?l('M-69 107L-53-150M52 107L69-150M-74-57H70M-93 66H82',table,19)+
            r(-83,-97,166,146,ink)+r(-76,-90,152,132,blue)+r(-65,-79,130,54,shade)+
            times(8,function(i){return r(-58+16*i,-73,6,41,gold);})+dot(42,6,21,sun)+dot(-32,6,12,teal)+
            l('M-66-119L58 78M74-112L-61 78',paper,9):
            r(-14,-115,28,221,table)+p('M-100-86H63V-109L128-48L64 17V-6H-100Z',paper)+label(-30,'보문산',table,37));
      }
      return night(false)+put(450,415,.82,tower())+
        times(10,function(i){var y=409+28*Math.cos(i*.7);return put(270+40*i,y,1,
          haze(0,0,40,'#ffb34a12')+dot(0,0,11,gold)+dot(0,0,5,sun)+r(-2,10,4,43,table));});
    }
    function mic(){
      return r(-12,-6,24,172,ink)+oval(0,159,86,13,shade)+
        l('M-60-45V-8Q-60 38 0 38Q60 38 60-8V-45',paper,12)+
        oval(0,-56,46,72,ink)+r(-45,-76,90,53,ink)+oval(0,-58,39,62,teal)+
        r(-39,-77,78,51,teal)+times(8,function(i){var w=i===0||i===7?18:32;return l('M-'+w+' '+(i*12-100)+'h'+2*w,sea,7);})+
        r(-4,48,8,89,blue)+dot(0,21,7,ember)+haze(0,21,37,'#ff604025');
    }
    function panes(){
      var ice=key==='Ice',print=key==='Print';
      var s=night(false)+river(412)+
        r(287,221,326,259,shade)+r(298,232,304,237,blue)+r(304,236,292,222,sea)+
        group('opacity="'+(ice||print ? .25:.87)+'"',coach(450,362,1.24))+
        r(303,232,292,230,'#6edfe82e')+p('M302 341L373 234H421L302 403ZM427 458L579 234H594L439 458Z','#bdfbff45')+
        l('M298 246V230H602V246M300 452V465H600V452',pearl,5);
      if(ice||print)s+=r(303,236,292,222,'#8ed7e46b')+
        times(15,function(i){var x=309+i*19;return p('M'+x+' 236l17 '+(i*83%96+13)+' 6-'+(i*83%96+13)+'Z',pearl+'aa');})+
        times(55,function(i){return r(309+i*133%284,242+i*37%205,4,4,pearl);});
      if(print)s+=put(458,348,1.46,haze(0,0,123,'#a3fff81f')+hand('#317897')+moving('echo',put(0,-3,.74,hand('#f8ffdb'))));
      return s;
    }
    function town(){
      var open=key==='Answer',lit=key==='Light',first=key==='Call';
      var s=night(open||lit)+put(first||open||lit?500:590,361,.69,tower())+river(469)+
        times(7,function(i){
          var h=57+i*31%84;
          return put(258+i*62,467,1,r(-7,-h-7,61,h+3,ink)+r(0,-h,49,h,blue)+
            times(3,function(j){return r(6+13*j,-h+9,8,12,gold)+r(6+13*j,-h+28,8,12,pearl);}));
        });
      if(first||lit||open)return s+times(7,function(i){
        var x=264+i*62,y=433-(i%2)*62;
        var glow=open||lit&&i===3;
        var house=p('M-34 0L0-30L34 0V60H-34Z',shade)+l('M-36 2L0-29L37 2',red,10)+r(-20,0,40,46,blue);
        if(glow)house+=moving(i%2?'far':'near',r(-20,0,40,46,sun)+dot(1,24,10,plum)+oval(-1,45,15,14,plum)+put(16,14,.15,hand(plum))+haze(0,0,88,'#ffbd611a')+l('M-8-49l-5-16M10-47l7-17',sun,4));
        return put(x,y,1,house);
      })+(first?put(381,338,.72,mic())+moving('call',l('M433 247q45 44 0 85M452 232q65 56 0 112',pearl,7)):'');
      if(key==='Still')return s+r(0,391,900,194,table)+r(0,395,900,7,gold)+
        put(463,365,1.18,oval(0,48,99,12,ink)+p('M-97-11L-52 48H51L96-11Z',pearl)+
          oval(0,-12,97,21,'#eff7e0')+oval(0,-13,86,15,'#e18f48')+
          times(6,function(i){return l('M'+(i*16-61)+'-12q17 16 31-5',sun,5);})+
          l('M-62-13L-114-125M-46-12L-98-130',ink,6))+
        moving('mist',l('M450 327c18-23-22-36 5-53M490 318c-20-19 20-39 3-55','#ffedd599',6));
      if(key==='Heels')return s+put(220,195,1.22,arch(0,206,ember,pearl))+
        r(295,180,92,377,ink)+r(304,180,74,377,table)+times(8,function(i){return r(311,265+i*26,i%2?25:51,4,sun);})+
        put(475,453,1.35,kid(0,0,1,true))+l('M320 273H552',gold,4)+l('M457 453l-10 22M490 453l-4 22',teal,4);
      if(key==='Ripple')return s+river(344)+times(3,function(i){return group('opacity=".66"',oval(461,402,86+i*49,21+i*20,teal)+oval(461,399,82+i*49,21+i*20,sea));})+
        group('transform="translate(461 357) rotate(43)"',oval(0,0,50,110,wine)+oval(0,0,46,98,ember)+oval(0,0,39,90,sun)+
          l('M-42 10L1-33L44 5M2-33V-56',red,16));
      return s+p('M163 447L387 292L694 447Z',wine)+r(199,444,486,84,table)+
        times(8,function(i){return l('M395 303L'+(205+i*63)+' 446','#d86542',5);})+
        p('M397 357L456 336L461 373L489 398L451 405L403 426L417 393L382 382Z',shade)+
        l('M312 521Q332 350 415 278L554 227M404 295L383 237',table,19)+
        times(6,function(i){return put(353+i*38,263+(i*39)%68,1,dot(0,0,19,'#ff8d39')+oval(0,-15,13,5,teal));});
    }
    if(/^(Ward|Sled|Thread|Split|Bridge|Trail)$/.test(key))return hospital();
    if(/^(Twins|Tracks|Sock|Bind|Palm|Hold|Tow|Cut|Boat)$/.test(key))return dragon();
    if(/^(Road|Ash|Name|Write|Sing|Arrow|Pack|Douse|Ten)$/.test(key))return hill();
    if(/^(Pane|Ice|Print)$/.test(key))return panes();
    if(key==='Mic'||key==='Hush')return night(false)+haze(450,343,203,'#47dbd610')+
      r(0,481,900,205,ink)+r(0,466,900,15,blue)+put(444,344,1,mic())+
      (key==='Hush'?times(2,function(i){return l('M'+(240+i*248)+' 295h176',teal,3);}):
        moving('call',times(2,function(i){return times(11,function(j){return r(239+i*278+j*12,290-49*Math.sin(Math.PI*j/10),6,4+97*Math.sin(Math.PI*j/10),teal);});})))+
      put(529,465,.52,p('M-79 0L-51-67L8-99L64-11L43 5Z',sea)+l('M-40-67L1-48L-16-13',pearl,6));
    return town();
  }
  if(k.indexOf('reply')===0)return group('stroke-linecap="round" stroke-linejoin="round"',reply());
  function timber(){
    return r(0,0,900,800,'#361e2d')+times(12,function(i){
      var y=i*70;
      return r(0,y,900,67,['#643438','#784037','#633137'][i%3])+
        r(0,y,900,3,'#e487474a')+times(4,function(j){
          var x=30+(i*71+173*j)%590;
          return l('M'+x+' '+(y+13+j*11)+'q55 -5 87 0t96 0','#2c173044',2);
        });
    })+haze(374,367,372,'#ffb2450d');
  }
  function dust(){
    return times(17,function(i){return dot(180+(93*i)%533,191+(47*i)%319,(i%3)+1,'#ffe4a980');});
  }
  function envelope(x,y,a,stamp){
    return put(x,y,1,group('transform="rotate('+a+')"',
      r(-105,-64,218,140,'#2b14287a')+r(-108,-72,216,140,'#bb7042')+
      r(-106,-70,212,135,paper)+p('M-106-69L0 16L106-69V65H-106Z','#e9b36e')+
      p('M-106 64L0-2L106 64Z','#f2c685')+
      l('M-102-65L0 15L102-65','#bd7158',3)+r(65,-57,28,35,'#fff0b4')+
      r(68,-54,22,29,'#ab4144')+p('M70-30L79-45L87-30Z','#ffc669')+
      r(-93,-57,44,4,'#b3694a')+r(-93,-49,62,3,'#b3694a')+
      (stamp?dot(0,11,19,red)+dot(1,9,15,'#ce5032')+p('M0-3L4 5L12 9L4 13L0 21L-4 13L-12 9L-4 5Z',paper):'')));
  }
  if(/^(address|replies|pebble|voices)$/.test(k)){
    var post=timber();
    if(k==='address')return post+put(450,368,1,group('transform="rotate(-6)"',
      r(-167,-96,345,218,'#2914308a')+r(-173,-109,346,216,paper)+r(-172,-108,344,28,'#edb270')+
      r(-151,-61,38,7,red)+times(3,function(i){return r(-148,-16+i*43,293,2,'#b15b4f77');})+
      label(14,'해준아, 누나야',ink,31)+p('M72 62L170-38L184-24L84 74Z','#594059')+
      p('M72 62L84 74L58 89Z','#cb8c48')+p('M64 79L69 83L58 89Z',ink)+
      l('M78 63L174-34','#f7ba63',4)))+dust();
    post+=times(9,function(i){return envelope(175+i*68,325+Math.sin(i*12)*78,(i*41)%79-39,i%2);})+
      envelope(430,362,-7,false)+put(431,362,1,group('transform="rotate(-7)"',
        l('M-103-16H105M-64-73V67','#b32436',7)+r(-43,-7,132,45,'#fff1c8')+
        (k==='voices'?'':put(23,25,1,label(0,'누나한테','#722332',29)))+
        l('M-63-18C-93-68-119-8-63-18C-13-61-14 0-63-18L-89 17M-65-19L-51 18','#c32135',6)));
    if(k==='replies')return post+dust();
    var near=k==='voices';
    function half(mirror){
      return group('transform="scale('+(mirror?-1:1)+' 1)"',
        p('M-9-68L-57-58L-89-15L-75 43L-46 71L-5 68L-16 24L-1-2L-22-30Z','#202a48')+
        p('M-9-72L-57-62L-89-19L-75 31L-46 58L-5 54L-16 19L-1-12L-22-35Z',mirror?'#426e93':'#678a9a')+
        p('M-9-72L-57-62L-89-19L-58-38L-25-39Z','#9dc6c6')+
        l('M-9-70L-22-35L-1-12L-16 19L-5 55','#ffe29b',5)+
        l('M-49-29Q-75 0-47 24M-34-17Q-50 0-32 12','#ffda91',4));
    }
    return post+(near?r(0,0,900,800,'#101331aa'):r(0,0,900,800,'#26132a47'))+
      haze(450,399,172,'#ffd87712')+put(near?419:515,near?372:448,near?1.35:1,half(false))+
      (near?put(484,372,1.35,half(true)):'')+
      put(near?450:529,near?372:440,1,group('class="reply-rings"',times(3,function(i){
        return '<circle cx="0" cy="0" r="'+(28+i*28)+'" fill="none" stroke="#fff3b3" stroke-width="3" opacity="'+(.9-i*.26)+'"/>';
      })))+dust();
  }
  if(meal || /^(twoSpoons|thirdSpoon|litKitchen|breath)$/.test(k)){
    var lit=meal || k==='litKitchen';
    var room=r(0,0,900,800,'#20192e')+r(204,103,492,234,table)+
      times(4,function(i){var x=215+120*i;
        return r(x,118,110,202,'#b5604d')+r(x,128,110,180,lit?'#ffbc67':'#434964')+
          r(x,229,110,79,lit?'#ffdf83':'#58647e')+r(x,165,110,7,table)+r(x+50,118,8,207,table);
      })+r(192,312,516,12,'#ad6841')+r(0,324,900,476,'#3f222e')+
      p('M225 324H675L790 650H110Z',lit?'#cd793f4b':'#777dce24')+
      times(5,function(i){return r(0,371+i*75,900,3,'#291733');})+
      p('M288 331H603L653 519H251Z','#351f2d')+p('M290 326H607L651 510H249Z','#4b8178')+
      l('M289 341H608M256 490H643','#c0d6ad',5)+haze(440,315,240,lit?'#ffd5750f':'#858cce0a');
    function spoonSteam(){
      return times(2,function(i){
        return put(267+366*i,350+i*106,.78,oval(0,0,66,62,table)+oval(0,-5,63,60,paper)+oval(0,-6,54,52,'#b76137')+
          times(7,function(j){return l('M'+(j*10-30)+' -38q17 12 0 31t0 27',paper,4);})+
          l('M-9-3l8 9m16-3 6-13','#5e9e6d',9)+group('class="seat-steam"',l('M-9-46q23-16 4-34t0-29','#fff4ceaa',8)));
      });
    }
    function spoon(x,size,wood){
      var edge=wood?'#6c302b':'#434961',bone=wood?'#ce733b':'#adc2cf',shine=wood?'#f4af5e':'#fff0c2';
      return put(x,345,size,group('data-utensil="'+(wood?'wood':'silver')+'"',
        oval(4,22,26,30,'#28132980')+r(-5,24,18,123,'#28132977')+r(-8,20,16,130,edge)+
        r(-6,20,12,126,bone)+r(-5,22,4,121,shine)+oval(0,21,26,32,edge)+oval(0,18,24,29,shine)+
        oval(2,18,19,24,bone)+oval(4,14,15,18,wood?'#a24b30':'#77849e')+dot(-6,5,4,shine)));
    }
    room+=spoon(358,1,false)+spoon(447,.8,false);
    if(meal){
      if(k==='seatThird')room+=group('class="porch-serve"',spoon(536,.95,true));
      return put(-154,-122,1.34,room+spoonSteam());
    }
    if(k==='twoSpoons')return room+dust();
    room+=group('class="'+(k==='thirdSpoon'?'reply-place':'')+'"',spoon(536,.95,true));
    if(k==='litKitchen')room+=group('class="reply-shadow"',dot(449,201,31,'#271934')+
      p('M387 310Q391 227 448 225Q507 227 513 310Z','#271934'));
    if(k==='breath')room+=group('class="reply-breath"',l('M303 309Q421 335 458 257T528 251Q533 294 494 275M320 288Q392 311 432 247T395 201Q370 229 408 230','#fff9da',7)+
      dot(558,242,8,'#fff9da')+dot(582,229,5,'#fff9da'));
    return room+dust();
  }
  // 사당의 같은 종. 한쪽에는 깃발이 달려가던 아침, 다른 쪽에는 아직 끝나지 않은 저녁이 남는다.
  if(/^(firstBell|otherBell|bellDusk)$/.test(k)){
    var morning=k==='firstBell',both=k==='otherBell';
    function ridge(morn){
      var amber=morn?'#ffd783':'#e46753',night=morn?'#325577':'#2f244c',a=morn?356:544;
      return r(0,0,900,800,night)+haze(a,359,344,morn?'#72dec429':'#ee785c23')+
        dot(a,359,54,amber)+dot(a,359,46,morn?'#fff5d9':'#ffd08e')+
        p('M0 440Q127 275 220 402L297 345L395 422L492 353L534 405L670 330L752 381L900 300V800H0Z',morn?'#45647d':'#4f355c')+
        p('M0 420L144 465L225 406L369 469L433 436L485 488L583 412L672 444L900 365V800H0Z','#232442')+
        times(15,function(i){
          var x=152+i*46,y=448+Math.floor(26*Math.cos(i*1.2));
          return morn ? r(x,y,3,74,ink)+p('M'+x+' '+y+'q-14-8-32 2v27q10-10 32-3Z',i%2?'#d16943':'#eabb66'):
            r(x,y,44,47,ink)+p('M'+(x-6)+' '+y+'l28-18 28 18Z',ink)+r(x+8,y+7,11,14,gold);
        });
    }
    var valley=both?ridge(true)+'<svg x="450" y="0" width="450" height="800" viewBox="450 0 450 800" overflow="hidden">'+ridge(false)+'</svg>':ridge(morning);
    var gong=r(-6,-169,12,92,ink)+dot(0,-81,22,ink)+dot(0,-81,14,gold)+dot(0,-81,9,ink)+
      p('M-78 59L-64 26L-57-42Q-50-73 0-67Q50-73 57-42L64 26L78 59Z','#41293c')+
      p('M-71 52L-59 24L-52-40Q-45-64 0-60Q45-64 52-40L59 24L72 52Z','#b57642')+
      p('M0-60Q45-64 52-40L59 24L72 52H0Z','#704441')+
      r(-56,-42,112,6,gold)+r(-62,19,124,6,gold)+r(-78,43,156,9,gold)+
      times(5,function(i){return dot(-38+i*19,-28,4,'#ffdb8b');})+
      dot(0,-1,17,'#69343c')+p('M0-15L5-5L15 0L5 5L0 15L-5 5L-15 0L-5-5Z',gold)+
      oval(0,57,80,15,'#ffcc77')+oval(0,58,72,10,ink)+
      l('M0 56C-19 90 25 101-2 126S18 170 52 155','#da3a32',6)+dot(0,62,11,'#e78a41');
    return valley+r(0,165,900,13,ink)+r(0,182,900,4,gold)+r(243,180,23,371,ink)+r(631,180,23,371,ink)+
      p('M237 185H316L262 217ZM664 185H585L637 217Z',ink)+
      put(450,349,1,group('class="reply-bell"',gong))+
      group('class="reply-rings"',times(2,function(i){
        var a=97+i*17;
        return l('M'+(450-a)+' 326q-30 35 0 70M'+(450+a)+' 326q30 35 0 70','#ffe2aa',4-i);
      }))+r(0,511,900,14,ink)+dust();
  }
  function flask(){
    return r(-25,-48,50,67,ink)+r(-23,-46,46,62,'#7aa7b6')+r(-20,-39,9,48,'#c1e3db')+
      r(8,-46,12,62,'#3a6483')+r(-27,-52,54,13,'#ad3039')+r(-26,-51,52,3,'#f78d4c')+
      r(-18,-58,36,8,ink)+r(-12,-56,24,4,'#b8cbcd')+r(-23,-22,46,8,red)+dot(-3,-18,6,paper);
  }
  if(k==='soup'){
    return timber()+times(6,function(i){return put(245+79*i,329+27*(i%2),1.27,flask());})+
      oval(448,483,135,16,'#2b1827a1')+
      p('M351 408H549Q542 483 450 482Q358 483 351 408Z','#aa3441')+
      l('M365 444Q450 485 535 444','#ffcd6a',6)+oval(450,406,99,38,'#ffd3a5')+
      oval(450,408,91,30,'#b65d22')+oval(450,410,88,26,'#ffbd45')+
      times(8,function(i){return oval(396+i*14,404+9*Math.sin(i*5),10,5,i%3?'#f9efcc':'#498548');})+
      group('class="reply-breath"',l('M423 387q-19-18 0-34t-3-31M451 383q-17-22 0-42t-7-46M481 387q-12-15 0-30t0-27','#fff6cca3',5))+dust();
  }
  if(/^(snag|lastBoat|cutBoat|towBoat)$/.test(k)){
    var win=k!=='snag',pull=k==='towBoat',cut=k==='cutBoat';
    var water=r(0,0,900,800,'#232340')+haze(510,282,255,'#ff864e14')+dot(510,278,60,'#ffd491')+
      p('M0 213L113 354L251 240L368 333L431 294L512 351L660 231L719 274L830 206L900 247V392H0Z','#4d415a')+
      p('M0 266L130 320L269 290L381 358L512 304L640 336L829 266L900 319V400H0Z','#232338')+
      times(15,function(i){var x=128+i*44,y=333+i*i%32;return r(x,y,42,48,ink)+r(x+8,y+9,14,10,gold);})+
      r(0,381,900,420,'#154160')+times(43,function(i){
        return r(i*173%857,390+(i*59)%227,18+i%7*11,3,i%3?'#76ccd74d':'#ffbf6c6b');
      })+times(7,function(i){return oval(510,390+i*13,43-4*i,2,'#ffd4838c');});
    var ship=p('M-135-26L-82-12H86L139-32L106 32L-99 32Z','#2a1e37')+
      p('M-128-21L-82-8H86L132-25L103 26H-97Z','#bc3136')+
      p('M-115-2L107 6L97 18L-104 13Z','#e44c3c')+
      l('M-135-26L-82-12H86L139-32','#ffbb73',7)+r(-94,25,194,5,gold)+
      r(-57,-78,113,62,ink)+r(-51,-74,101,49,'#ffcd74')+r(-20,-76,7,51,table)+r(18,-76,7,51,table)+
      p('M-77-75L-63-96H65L73-75Z',ink)+r(-78,-81,150,5,'#d84a37')+
      r(47,-151,6,56,ink)+p('M53-150Q81-166 111-150L95-131L111-115Q76-130 53-116Z','#cf4433')+
      put(-78,-28,.74,flask())+times(4,function(i){return dot(-66+i*44,5,5,'#f7cea4');});
    var mesh=!win?times(6,function(i){
      return l('M'+(315+i*40)+' 369l69 96M'+(375+i*40)+' 369l-69 96','#f1ce9c',3);
    }):'';
    if(cut)mesh=l('M275 408L340 477L354 450M304 430L314 469L333 448M645 419L596 481L568 446M617 435L600 461L597 432','#ffecbe',4);
    var dock=times(3,function(i){return r(245+i*32,399+i*16,22,94,table)+oval(256+i*32,399+i*16,12,5,paper);});
    return water+oval(449,465,138,9,'#132a46')+dock+put(457,423,1,group('class="'+(win?'reply-launch':'')+'"',ship))+
      (pull?l('M333 401L259 407L301 451M349 414L286 424','#ffe196',7):!win||cut?mesh:'')+
      times(5,function(i){return r(345+i*53,462+9*Math.cos(i*5),46,3,'#94edee');})+dust();
  }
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
  // 같은 불빛을 전화선에서 한 번, 문 안 아이의 밥그릇에서 한 번 보여 준다.
  if(/^(ring|phone|bowl)(-[a-z]+)?$/.test(k)){
    var cls=k.split('-')[1]||'', n=cls==='mag'?10:0, cream='#fff5cf';
    function stars(x,y,w,h){
      return times(n,function(i){
        var f=(i+.5)/n, a=f*Math.PI;
        return put(x+w*f,y-h*Math.sin(a),.82,
          '<g class="gate-star" style="animation-delay:'+i*.062+'s">'+
          dot(0,0,17,'#ffaf4930')+dot(0,0,10,'#ffd16952')+
          p('M0-12L3-3L10 0L3 3L0 12L-3 3L-10 0L-3-3Z',cream)+'</g>');
      });
    }
    // 같은 물건이 전화기와 밥그릇 위에 떠오른다. 처음 병과를 모르는 옛 저장은 본래의 통화.
    function memory(x,y){
      var icon='', jade='#98efba', red='#ff6153';
      if(cls==='inf')icon=p('M-34-27L0-39L34-27V-5Q31 23 0 40Q-31 23-34-5Z',gold)+
        p('M-27-22L0-31L27-22V-5Q24 18 0 32Q-24 18-27-5Z','#3e6cb7')+
        p('M0-31L27-22V-5Q24 18 0 32Z','#7fafe2')+dot(0,-3,11,gold)+dot(0,-3,6,cream)+
        l('M-39-1L-51-5M-37 9L-47 15M37 9L47 15M39-1L51-5',cream,4);
      if(cls==='cav')icon=p('M8-18Q-3-51 12-49L21-28Q39-57 45-41L29-24Q62-30 44-16L22-9Z',jade)+
        p('M23-22Q43-3 18 10L-40 40Q-49 44-43 33L-13-17Q-3-35 23-22Z','#ff872c')+
        l('M-13-10L-1-3M-25 7L-18 11M5 15L-6 9','#ffce66',5);
      if(cls==='fly')icon=p('M-34 27Q-39 12-31-7L-26 1L-26-15Q-8-39 42-40L33-12L12-3L29-5Q9 31-34 27Z',cream)+
        p('M-31 26L33-33L25-12L7-1L21-1Q11 22-31 26Z','#abd6eb')+l('M-47 40L21-18',gold,4);
      if(cls==='mar')icon=p('M-12 29L-44-4Q-52-23-29-26Q-23-41-11-35Q0-48 11-35Q23-41 29-26Q52-23 44-4L12 29L16 34H-16Z','#ffb38d')+
        l('M0 25V-33M-4 25L-25-24M4 25L25-24M-10 25L-38-9M10 25L38-9',cream,5)+oval(0,29,16,5,gold);
      if(cls==='pike')icon=l('M-66 25Q-40 30-27 3T0-4Q25 11 31-19T0-4Q-14 5-31-17T0-4Q19 37 53 18','#b52b40',13)+
        l('M-66 21Q-40 26-27-1T0-8Q25 7 31-23T0-8Q-14 1-31-21T0-8Q19 33 53 14',red,7)+dot(0,-4,9,gold);
      if(cls==='arc')icon=l('M-34 35L27-26',gold,11)+l('M-33 33L27-27',cream,4)+
        group('transform="rotate(40 21 -21)"',oval(21,-21,16,24,gold)+oval(21,-23,12,19,cream)+oval(24,-20,9,15,'#e7b961'))+
        l('M-11-27L-21-36M-14-11H-30M34 11L42 18',cream,4);
      if(cls==='cle')icon=dot(-20,-30,12,gold)+dot(20,-30,12,gold)+oval(0,18,23,26,'#ca7840')+
        l('M-18 10L18 26M-17 26L18 10',cream,10)+oval(0,-14,27,24,'#ecac5e')+
        dot(-11,-17,4,ink)+dot(11,-17,4,ink)+oval(0,-6,10,8,cream)+oval(0,-8,5,4,ink);
      if(cls==='mon')icon=p('M0 16Q-24 10-17-18L-11-10Q3-24 0-47Q38 3 0 16Z','#ff9728')+
        p('M0 14Q-14 8 2-17Q0-6 7-3Q11 8 0 14Z',cream)+
        p('M-5 38Q-43 18-40-31Q-34-38-28-3L-14 9Q-29-28-5 7ZM5 38Q43 18 40-31Q34-38 28-3L14 9Q29-28 5 7Z',gold);
      if(cls==='sha')icon=dot(0,0,46,cream)+dot(0,0,41,'#faba65')+
        p('M-18 39L-15 23Q-46 17-17-2Q-32-51-18-44Q-12-45-5-8L4-7Q21-52 27-39Q30-32 15-1Q34 12 15 26L15 39Q1 45-18 39Z',ink)+dot(-15,8,3,cream);
      if(!icon&&!n)return '';
      return put(x,y,1,group('data-supper="'+cls+'"',n?stars(-112,35,224,58):
        group('class="gate-star"',dot(0,0,63,'#ffaf4917')+dot(0,0,52,'#ffaf4921')+icon)));
    }
    var shelf=r(0,434,900,366,'#3c2430')+r(0,436,900,92,'#8b4a39')+
      r(0,436,900,6,'#da8853')+r(0,527,900,7,'#be7446')+
      times(9,function(i){return r(155+i*71,447+i%5*16,50+i*7,3,'#ffd08a50');});
    if(k.indexOf('bowl')===0){
      var bowl=oval(450,496,153,16,'#2413299e')+oval(450,485,57,14,ink)+oval(450,481,56,12,'#a8cee0')+
        p('M330 396Q345 495 450 487T570 396Z','#7792ae')+
        p('M353 408Q400 505 517 465Q561 440 570 396Z','#f8e1b6')+
        l('M344 431Q447 484 556 431','#396580',6)+oval(450,398,121,44,cream)+oval(450,398,111,37,'#955857')+
        oval(450,404,106,31,'#353852')+
        times(14,function(i){return oval(397+i*9,411+Math.sin(i*8)*9,6,3,paper);})+
        l('M426 377Q405 353 427 335T424 288M458 379Q441 355 462 339T474 307','#fff8dd84',4)+
        l('M493 407L596 311',ink,17)+l('M493 403L596 307',gold,10)+oval(482,406,30,11,'#edac63')+
        oval(482,403,22,7,'#af654b');
      return r(0,0,900,800,'#19142ac2')+shelf+bowl+memory(450,286)+
        times(n,function(i){return oval(375+(i+.5)*150/n,402-18*Math.sin((i+.5)*Math.PI/n),4,2,cream);});
    }
    var lamp=r(0,0,900,800,'#1615324d')+r(239,0,17,440,ink)+r(644,0,17,440,ink)+r(0,170,900,11,ink)+
      r(549,0,5,250,ink)+r(553,165,2,99,gold)+dot(551,253,11,ink)+
      times(9,function(i){return dot(551,315,144-i*13,'#ffaa3311');})+
      p('M515 273H587L593 353L579 368H523L508 353Z','#e88932')+
      p('M523 274H578L582 350H519Z','#ffde77')+
      p('M505 282L529 258H573L598 282ZM509 352H592L584 367H516Z',table)+r(504,278,94,6,gold)+r(512,353,77,4,gold)+
      l('M517 286L512 352M584 286L589 352','#873838',6)+
      group('class="lamp-flame"',p('M548 349Q529 343 539 319L542 327Q554 310 551 292Q580 346 548 349Z','#ffac24')+
        p('M553 350Q535 343 555 318Q553 328 562 334Q566 345 553 350Z','#fffde0'));
    var dial=oval(389,470,114,17,'#2c1926bb')+p('M300 464L327 382H451L484 464V477H300Z',ink)+
      p('M302 458L328 378H450L481 458Z','#bc352d')+r(303,458,178,9,'#712038')+
      p('M325 448L340 394H445L462 448Z','#e45232')+
      oval(390,423,46,32,'#792838')+oval(390,421,44,29,'#ffcd83')+oval(390,422,22,14,'#94302e')+
      oval(390,422,17,11,cream)+times(10,function(i){return oval(390+Math.cos(i*.56+1)*33,421+Math.sin(i*.56+1)*21,7,5,ink);});
    var receiver=p('M289 379Q290 335 390 334Q490 335 491 379L453 383L437 364Q390 353 343 364L330 383Z','#831634')+
      p('M291 370Q294 330 390 330Q483 330 489 370H453L439 354Q390 345 340 354L328 370Z','#dc402c')+
      l('M307 353Q351 320 455 345','#ffa16a',5)+
      times(2,function(i){return r(283+158*i,368,55,17,'#ae2430')+r(285+158*i,381,51,8,'#5d1527');});
    var cord=l('M299 389Q271 415 292 441M470 440L511 447L535 430',ink,8)+
      times(5,function(i){return l('M'+(292+i*5)+' 441q-5 23 -9 3q-2-9 13-5',ink,3);})+
      l('M530 433L541 427L547 416M535 430L550 432',gold,3);
    var light=group('class="lamp-thread"',l('M550 330Q523 377 544 398T539 430','#ffb5454d',13)+
      l('M550 330Q523 377 544 398T539 430',cream,3)+dot(539,427,5,cream));
    return lamp+shelf+dial+cord+light+group('class="receiver"',receiver)+memory(390,260)+
      (k==='ring'?l('M289 351L268 340M301 339L287 319M319 330L313 313M460 331L467 312M480 340L492 323',cream,4):'');
  }
  // 추동에서 보았던 외짝. 한빛탑과 회관에서 같은 구도로 한 켤레를 다시 보여 준다.
  if(k==='lostShoe'||k==='tiedPair'||/^pool(Lit|Foot|Toes|Back)$/.test(k)){
    var pair=k==='tiedPair', lace='#fff3ca';
    function shoe(tied){
      var foot=p('M-95 21Q-99-2-61-7L-17-46L25-43Q50-22 77-49Q91-42 91 26L76 43H-70Z',ink)+
        p('M-90 21Q-91 0-59-3L-16-41L19-38Q51-12 76-42L86 19Z','#cc5342')+
        p('M-90 15Q-90-1-59-3L-42 14ZM39-26Q62-26 76-42L83-4L70-6Z','#fa9870')+
        p('M-90 17L87 14L84 31L-70 37L-89 31Z',lace)+l('M-84 27L82 23','#cf915b',3)+
        p('M23-7L33-10L39-21L44-11L56-10L47-2L50 9L39 3L29 10L31-2Z',paper)+
        times(3,function(i){var x=-45+15*i,y=-10-11*i;return dot(x+13,y+11,5,ink)+l('M'+x+' '+y+'l13 11',lace,5);});
      var bow=tied?'M-2-21C-82-71-32-91-2-21C26-89 70-53-2-21M-2-21Q-3-4-23 5M-2-21L13 7':
        'M-2-21C-41-30 16 70-77 56Q-103 53-119 75M-2-21Q19 1 14 39';
      return foot+l(bow,'#562835',8)+l(bow,lace,5)+dot(-2,-21,6,'#fff6d5');
    }
    // 초소의 고인 물. 탑은 그대로, 물에 비친 한쪽 다리만 걷힌다. 풀린 끈은 9화의 운동화와 같은 모양.
    if(!pair && k!=='lostShoe'){
      var lit=k==='poolLit', back=k==='poolBack', toe=k==='poolToes', blue='#122847';
      var pool=r(0,0,900,800,'#101934')+dot(521,238,36,'#ffe2ad')+
        group('transform="translate(139 -40) scale(.73)"',bank(false,false))+
        r(0,296,900,504,'#181f36')+
        r(0,290,900,12,'#714856')+r(0,295,900,3,'#f6b85d')+
        oval(450,420,210,111,'#394263')+oval(450,419,206,108,blue)+
        group('transform="translate(422 314) scale(1.54 -.72)" opacity=".86"',tower())+
        times(25,function(i){return r(304+i*97%272,328+i*117%156,14+i*7%39,2,i%2?'#1f426daa':'#ffd47a72');});
      if(lit||back)return pool+group('opacity="'+(back?'.35':'.95')+'"',l('M480 316L439 392',gold,5)+
        times(10,function(i){return dot(477-4*i,320+i*7,8,'#ffcb6c40');}));
      pool+=p('M440 314H572V398H445L433 381Z',blue)+
        group('transform="translate(478 317)"',p('M-18 0H17L18 45H-20Z','#63799e')+r(-22,38,43,10,'#adbed1'))+
        put(479,389,.48,group('transform="rotate(-15)"',shoe(false)))+
        p('M529 318H561L559 371L565 388Q542 413 526 389L533 370Z','#ecae89')+
        r(525,316,39,22,'#667ca0')+r(523,330,42,8,'#a7bacd')+
        times(5,function(i){return dot(528+i*8,(toe?388:399)-i*1.8,7-i*.52,toe?'#ce856b':'#ffd3a2');});
      return pool+l('M444 328Q462 320 486 328T530 326T588 325','#83b5d890',3)+
        l('M446 318L467 318L510 321L557 317L580 320',blue,9)+times(toe?3:1,function(i){
        return '<ellipse cx="544" cy="406" rx="'+(32+14*i)+'" ry="'+(8+7*i)+'" fill="none" stroke="#b5f4f0" opacity=".6" stroke-width="2"/>';
      });
    }
    if(pair)return r(0,376,900,424,'#57323b')+times(8,function(i){return r(0,378+49*i,900,4,'#2e2032')+r(0,382+49*i,900,2,'#ab674c');})+
      oval(458,466,151,38,'#261b30')+put(489,406,1,shoe(true))+put(423,453,1.15,shoe(true));
    return r(0,390,900,410,'#173956')+times(72,function(i){return r((i*73)%900,393+i*37%270,6+i*7%52,i%4+1,i%3?'#426889':'#d49464');})+
      oval(450,463,150,21,'#73b3bf')+oval(450,463,144,18,'#163350')+put(450,421,1.06,group('transform="rotate(-10)"',shoe(false)));
  }
  // 물속 근린공원. 같은 벤치에서 처음 건넌 길을 기억한다.
  if(k==='pond'||k==='heels'||k==='splash'){
    var pick=k==='heels', wet=k==='splash', shade='#102340',shine='#94e2da';
    var park='<defs><radialGradient id="pondSky" cy=".57" r=".55"><stop stop-color="#e3f9cf"/><stop offset=".38" stop-color="#61c5c5"/><stop offset=".74" stop-color="#1d6382"/><stop offset="1" stop-color="#0d1834"/></radialGradient></defs>'+
      r(0,0,900,800,'url(#pondSky)')+
      p('M510 0L246 505H327L550 0ZM566 0L352 505H385L580 0ZM600 0L428 505H538L633 0Z','#d8ffec24')+
      times(16,function(i){
        var x=36+53*i,h=57+(i*29)%114;
        return r(x,432-h,48,h,'#24517430')+times(12,function(j){return r(x+7+j%4*10,439-h+Math.floor(j/4)*13,4,6,(i+j)%3?'#efe8b857':'#25517e55');});
      })+
      times(23,function(i){return dot(35*i+42,421,23+i*43%29,'#19445f52');})+
      r(0,430,900,370,'#184661')+
      times(55,function(i){return r(i*77%899,430+i*53%141,9+i*39%62,i%3+1,'#6bbeb689');})+
      p('M0 500L300 480L659 498L900 465V800H0Z','#132f4b');
    function tree(x,dir){
      return group('transform="translate('+x+' 486) scale('+dir+' 1)"',
        p('M-22 7L-10-126L-71-237L-8-161L-14-311L6-190L88-274L19-166L11-26L39 4Z','#11314b')+
        times(36,function(i){
          return dot(i*71%288-132,-251-i*61%155,21+i*13%48,i%3?'#163753':'#215367');
        }));
    }
    var light=r(552,281,6,220,shade)+r(548,480,14,23,shade)+p('M532 269L555 249L578 269L570 303H540Z',shade)+
       dot(555,284,61,'#ffe58d20')+dot(555,284,37,'#ffe59932')+r(540,271,30,24,'#ffd494')+r(545,273,19,20,'#fffbd8');
    var bench=r(310,399,8,103,shade)+r(427,400,8,105,shade)+
       times(3,function(i){return r(300,395+i*16,144,13,'#533946')+r(300,395+i*16,144,3,'#c5896a');})+
       r(299,443,156,13,ink)+r(299,442,156,4,'#ecad71');
    var sister=p('M387 446L411 437L452 447L455 473L475 491L475 499H441L430 466L384 460Z',shade)+
       p('M376 438L411 436L435 451L422 489L436 497V503H401L408 466L374 456Z',ink)+
       p('M357 442L375 404Q375 370 397 371L410 374L424 419L440 445Z','#233458')+
       p('M382 369L417 365L411 382L378 388L330 369L362 370Z','#bd5353')+
       p('M377 375L375 354Q382 313 414 339L421 355L429 362L421 366L416 375L403 370L390 377Z',ink)+
       p('M381 351Q352 339 350 370Q351 400 331 412Q369 408 367 378Q365 361 382 356Z',shade)+
       l('M406 380L433 411L465 392',shade,14)+dot(466,391,8,shade)+l('M407 378L434 404L461 388',paper,2);
    var boy=p('M477 442L500 447L497 487L477 497H471L470 490L484 481Z',shade)+
       p(pick?'M502 444L517 440L527 483L515 497H504L512 481Z':'M501 447L515 443L523 500H493V493L509 486Z',ink)+
       p('M469 449L481 407Q474 382 495 381Q509 381 516 401L527 448Z','#953a3d')+
       p('M469 447L482 404L481 398L488 386L506 387L496 395L492 450Z','#ee8056')+
       p('M479 382L476 376L470 373L475 364L469 360L476 349L492 343L517 351L513 360L519 366L509 378L503 391L488 390L487 383Z',ink)+
       l(pick?'M487 399L463 366L483 330L508 330':'M487 398L465 390',shade,10);
    if(wet)boy=p('M487 496L523 459L541 471L563 499H535L517 487L504 500Z',ink)+
       p('M481 454Q489 418 507 437L542 465L516 486Z','#ca5447')+
       dot(478,432,19,ink)+p('M455 429L459 414L481 410L496 423L465 439Z',ink)+
       l('M494 450L481 472L458 477',shade,10)+
       l('M464 473Q461 452 448 448M473 469L471 453M491 498L500 487',shine,3);
    var figures=bench+sister+put(0,pick?-6:0,1,boy);
    return park+tree(255,1)+tree(636,-1)+light+oval(447,500,171,14,'#0d243e')+
      group('data-memory="'+k+'"',figures)+group('opacity=".16" transform="translate(0 878) scale(1 -.75)"',figures)+
      times(26,function(i){return r(235+i*81%404,508+i*67%121,12+i*7%44,i%2+1,'#5abdbb82');})+
      times(57,function(i){var x=98+i*47%736,y=103+i*119%430;
        return (x>340&&x<548&&y>316&&y<501)?'':dot(x,y,2+i%6,'#f0fff52e')+dot(x-1,y-1,i%3+1,'#e4ffedbe');
      })+times(6,function(i){
        return put(302+i*34,287-i*11+i*i*1.5,.62+i%3*.14,p('M-22-8L-11-2Q0-12 14 0Q0 10-11 3L-22 8Z','#295677'));
      });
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
  var board=r(0,455,900,345,table)+times(9,function(i){return r(0,458+39*i,900,3,'#ba695455');});
  // 같은 은박의 앞, 뒷면, 사라진 도장. 휴대폰에서도 가운데 380칸 안에 단서를 남긴다.
  if(k==='ticket'||k==='reverse'||k==='torn'){
    var back=k!=='ticket', torn=k==='torn', metal=back?'#ffdfb8':'#d6edf5', print=back?'#702739':'#21445b';
    var card=p('M-177-99H177V-16a16 16 0 0 0 0 32V99H-177V16a16 16 0 0 0 0-32Z',metal)+
      p('M-155-98H-64L-122 98H-165ZM-42-98H-32L-90 98H-100Z','#ffffff4a')+
      l('M-151-86H151V86H-151Z',print,2)+
      times(15,function(i){return r(90,i*13-94,2,6,print);})+
      put(122,2,1,group('transform="rotate(90)"',label(10,'제 28 호',print,28)))+
      put(-30,0,1,label(-42,back?'성심기사단':'갑천 나루',print,26)+r(-99,-29,198,2,print)+
        (back ? label(3,'해 준',print,30) : label(55,'28',print,96)));
    if(back&&!torn)card+=group('transform="translate(-28 46) rotate(-6)"',
      r(-112,-26,224,52,'#ffe7c8')+l('M-112-26H112V26H-112Z',red,5)+label(14,'대피 완료','#a01e27',40));
    if(torn)card+=p('M-18-100L-62-28L-13-16L-68 100H-32L2-25L-37-36L2-100Z',ink)+
      times(20,function(i){var y=-100+i*10;return dot(-40+18*Math.cos(i*6.7),y,i%4+2,'#ffefb2');});
    return r(0,0,900,800,'#100f2e80')+put(450,410,1,
      dot(0,0,214,'#8deaff12')+dot(0,0,186,'#ffdf9b12')+
      times(49,function(i){return dot((175+i%64)*Math.cos(i*3.8),158*Math.sin(i*3.8),i%3+1,'#ffedbd');})+
      group('transform="rotate('+(back?5:-6)+')"',r(-172,-91,350,203,'#080d22a0')+card));
  }
  if(k==='rub'||k==='panes'||k==='frost'||k==='windows'){
    var one=k==='rub', frost='#84dafa', light='#ffe19c';
    var glass=times(12,function(i){
      var on=k==='frost'?i===1:k==='windows'?i>=10:i===10||(!one&&i===11);
      return put((i%4-1.5)*96,Math.floor(i/4)*102-44,1,
        p('M-43 0V-47Q0-134 43-47V0Z',on?light:'#1f3653')+
        p('M-37-6V-47Q0-119 37-47V-6Z',on?'#ab5d43':'#437495')+
        l('M-32-9L1-77M-16-9L13-69',on?'#ffe49e33':'#c5eeff40',6)+
        (on?label(-27,k==='frost'||k==='windows'?'?':'28','#fff8d4',36):r(-32,-8,64,2,frost)));
    });
    if(k==='rub')glass+=put(-55,-32,1,group('transform="rotate(-6)"',
      p('M-143-71L100-94L132 53L-123 74Z','#1e3355')+
      l('M-133-68L90-83M-121 63L115 48',frost,4)+label(4,'살려 줘','#fff5cd',47)));
    return r(0,0,900,800,'#080d2bc9')+put(450,391,1,glass+
      r(-242,163,484,12,ink)+times(34,function(i){return r(i*13-212,176+i*17%49,7+i%17,3,i%4?frost:gold);}));
  }
  // 대답을 찾은 순간. 손바닥이 겹치거나, 불빛이 하나만 남는다.
  if(k==='palm'||k==='lastLight'){
    var last=k==='lastLight', windows=times(12,function(i){
      var on=last&&i===11, pane=on?'#ffd68a':'#213553';
      return put((i%4-1.5)*96,Math.floor(i/4)*102-44,1,
        p('M-43 0V-47Q0-134 43-47V0Z',on?'#ffeca0':'#395073')+
        p('M-37-6V-47Q0-119 37-47V-6Z',pane)+
        (on?put(0,-27,.55,family(0,0,1,true)):r(-30,-11,60,2,'#445678')));
    });
    return r(0,0,900,800,'#0e1937db')+put(450,396,1,windows+(last?
      dot(144,112,72,'#ffdc8d24')+put(144,204,1,label(0,'28',paper,33)):
      dot(0,18,185,'#326486ba')+childHand(1.23,'#85d7e299')+childHand(.8,'#ffe2ad'))+
      times(52,function(i){return r((i*43%410)-217,215+i*11%60,i%13+6,3,i%4?paper:gold);}));
  }
  if(k==='steps'||k==='mail'){
    // 목소리를 찾던 창과 같은 네 칸씩 세 줄. 편지를 뒤집으면 빨간 소매가 이어진다.
    if(k==='steps')return board+put(450,462,1,
      r(-137,12,25,96,table)+r(112,12,25,96,table)+r(-169,-89,338,120,table)+r(-165,-85,330,102,'#d78f52')+
      times(11,function(i){return r(i%2?-162:86+i*4,i*9-80,35+25*Math.cos(i),2,'#964433a8');})+
      dot(-148,-32,6,ink)+dot(148,-32,6,ink)+
      group('transform="rotate(-6)"',r(-114,-54,240,170,'#100e2866')+r(-121,-66,242,172,'#fff1d2')+
        r(-33,-81,66,30,'#f4cc7b')+label(1,'해준이에게',ink,39)+l('M-94 21H94','#cd9171',3)+
        label(68,'막내 올림',red,29)+p('M83 106L121 68H83Z',paper)));
    var face=put(-57,8,1,
      oval(0,0,73,78,ink)+oval(0,16,65,59,'#ffc381')+
      p('M-68 4Q-17-9 0-44L-6-12L23-37L68 8Q55-67 0-70Q-56-69-68 4',ink)+
      l('M-43 19Q-33 0-23 19M18 19Q28 0 38 19',ink,6)+p('M-17 36H14Q0 70-17 36',red)+
      oval(-44,34,10,6,'#ee8866')+oval(40,34,10,6,'#ee8866'));
    return board+put(450,472,1,group('stroke-linecap="round"',
      r(-166,-126,332,252,'#ffe6b6')+times(12,function(i){
        return put((i%4-1.5)*83,(Math.floor(i/4)-1)*84,1,
          r(-40,-41,80,82,i%2?paper:'#fff2d4')+l('M-37-39L0-8L37-39','#9f643644',2));
      })+face+put(92,-36,.51,group('transform="scale(-1 1) rotate(-12)"',childHand(1,'#dd794b')+childHand(.89,'#ffc381')))+
      p('M-137 126Q-127 80-78 74H-35Q47 73 57-7L118 0Q98 91 28 126Z',red)+
      l('M58 5L112 12M-79 77Q-57 112-32 77','#ffb26b',7)+l('M16-52L32-48M23-93L40-79M141-82L151-93',red,6)+
      l('M-83-126V126M0-126V126M83-126V126M-166-42H166M-166 42H166',table,4)));
  }
  if(k==='herb'){
    var sprig=l('M-47 86Q14 51 29-54','#f0e1ad',6)+
      p('M5 21Q-108 36-100-66Q-14-83 5 21M17-10Q-25-107 74-140Q94-46 17-10M-8 47Q18-33 119-11Q92 71-8 47','#77cca5')+
      l('M-82-52L2 19M54-107L19-10M93 0L-3 44','#ddf3c4',5);
    return r(0,0,900,800,'#20192f88')+put(450,424,1,dot(0,-8,184,'#082133a1')+dot(0,-8,159,'#3a737f80')+
      p('M-150 0L2 87L150 0L120 98L0 153L-114 93Z','#e8c48b')+sprig+
      p('M-150 0L-6 104L150 0L104 110H-112Z','#ffe6b3')+l('M-130 41L123 92M130 41L-123 92',red,6));
  }
  if(k==='freed'){
    return r(0,465,900,335,'#214a6d')+
      times(67,function(i){return r((i*73)%900,475+i*37%230,6+i*7%58,i%4+1,i%3?'#518da5':'#f1bc82');})+
      put(450,462,1,oval(0,54,142,10,'#d1fbff77')+
        p('M-80 9L7-124L85 10Z','#effaff')+p('M7-124L85 10H19Z','#94bacf')+
        p('M-146-48L0-2L146-48L83 45H-86Z','#ffe0a0')+p('M0-2L146-48L83 45H-10Z','#ef9764')+label(32,'28',ink,33));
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
  if(k==='parcel'){
    var bag=times(5,function(i){return group('transform="translate('+(-52+i*14)+' 0) rotate('+(-16+i*7)+')"',
      r(-110,-111,220,220,'#895335')+r(-106,-108,212,211,i===4?paper:'#df9959')+r(-106,-104,212,17,'#eeaf67'));});
    return board+put(449,430,.96,bag+label(-14,'아빠',red,52)+put(36,87,.87,loaf()));
  }
  if(k==='winter')return board+put(330,427,.64,cake('berry'))+put(570,427,.64,cake('mango'))+put(450,485,.86,cake('winter'));
  return board+put(450,454,1.12,cake(k));
}

// 한빛탑이 북쪽 문을 누른 단면. 열 가문의 고리와 전망대에서 내린 빛.
function seal(){
  var brass='#ffd295',rim='#ffeaba';
  return r(0,0,900,800,'#131631')+
    dot(450,387,270,'#242147')+dot(450,387,231,'#3e2c57')+
    p('M0 513L321 475L398 539H492L589 473L900 510V800H0Z','#130f2f')+
    times(124,function(i){return dot(i*73%895,i*117%519,1+i%3,i%3?'#ffeac5':'#b9edff');})+
    times(76,function(i){return r(i*97%900,590+i*13%142,i%31+7,2,i%4?'#74cceb66':'#fbb190aa');})+
    times(35,function(i){
      var x=202+(i*37)%496;
      return r(x,18+i*83%361,2+i%4,181+i*19%122,i%4?'#89ecff19':'#fca88140');
    })+
    group('transform="translate(450 536)"',
      dot(0,-162,202,'#ffeea00f')+dot(0,-146,158,'#ffc5a91a')+
      l('M-191-204a191 191 0 1 0 382 0a191 191 0 1 0-382 0',brass,2)+
      r(-16,-490,32,495,'#b3f6ff44')+r(-3,-526,6,532,'#e0feff')+
      p('M-39 0V-76Q0-142 39-76V0Z','#6ce6fe')+
      p('M-31 0V-73Q0-129 31-73V0Z','#29193d')+
      group('transform="scale(1.5)"',tower())+
      times(10,function(i){
        return group('data-ring="'+i+'" transform="rotate('+(18+36*i)+' 0 -204)"',r(-2,-394,4,57,brass)+
          dot(0,-395,16,brass)+dot(0,-395,12,'#3b293f')+dot(0,-395,6,rim));
      })+
      r(-3,-117,6,128,'#fff4ce')+r(-130,7,260,6,'#ffce84')+
      times(7,function(i){return r(-132-i*7,14+i*9,264+i*14,7,'#1a1a3c');}));
}
// 같은 회관을 집을 찾은 밤, 맞이할 때, 첫 아침에 같은 자리에서 본다.
function welcome(k) {
  var dawn=k==='breakfast', open=k!=='vigil', stone=dawn?'#86625b':'#28334c', ink='#191d34';
  function windowLight(i){
    var x=181+i*56+(i>=4?100:0), lit=open || i===3, lamp=lit?'#ffdb83':'#344861';
    return group('data-lamp="'+(lit?'on':'off')+'"', (lit?dot(x+16,367,49,'#ffd89c1a'):'')+
      r(x-3,335,42,64,ink)+r(x,338,36,56,lamp)+r(x+16,338,4,56,stone)+r(x,355,36,4,stone)+r(x-6,394,48,4,ink));
  }
  return r(0,444,900,356,dawn?'#565066':'#141b32')+
    times(5,function(i){return r(0,496+i*i*14,900,3,'#10162b66');})+
    times(11,function(i){return l('M'+(i*90)+' 450l'+((i-5)*57)+' 350','#0c13254a',3);})+
    r(156,287,588,191,ink)+r(164,294,572,165,stone)+
    p('M121 290L200 254H700L779 290V305H121Z',ink)+r(132,285,636,6,'#f8ac68')+
    times(8,windowLight)+r(393,305,114,160,ink)+r(402,317,96,147,open?'#fff2ba':'#263754')+
    (open ? p('M402 320L419 342V444L402 462ZM498 320L480 342V444L498 462Z','#995753')+
      p('M402 464H498L703 765H197Z','#f9c36d59')+dot(450,435,120,'#ffce6a26') :
      r(448,317,4,147,ink)+r(421,348,58,38,'#eed4a3')+r(427,355,44,4,'#714541')+r(427,363,35,4,'#714541')+r(427,371,40,4,'#714541')+dot(437,407,6,'#fcce80'))+
    times(4,function(i){
      return r(360-22*i,460+i*18,180+44*i,18,ink)+r(360-22*i,460+i*18,180+44*i,5,open?'#ffda99':'#7684a1');
    })+times(open?5:1,function(i){
      var x=[354,523,393,477,422][i], y=[509,491,539,531,507][i];
      return group('transform="translate('+x+' '+y+') scale('+(i===4 ? .7 : 1)+')"',
        times(2,function(j){return group('transform="translate('+(j*19)+' 0)"',
          p('M0 5V-2Q0-14 8-14Q15-14 15-2V5Q8 10 0 5Z',['#dd955f','#63a99d','#9e4451','#535494','#ffdd50'][i])+
          r(0,5,15,3,'#151728')+r(3,-4,9,7,ink)+r(3,-9,9,2,'#fff8e5a0'));}));
    })+(dawn ? group('transform="translate(450 583)"',
      r(-119,7,238,14,'#351d33')+r(-112,21,15,43,ink)+r(97,21,15,43,ink)+r(-119,0,238,8,'#d99764')+
      times(3,function(i){return group('transform="translate('+(-76+i*76)+' 0)"',
        p('M-27-20H27Q23-1 1 0Q-22-1-27-20','#ffefd3')+r(-25,-19,50,4,'#86bbbe')+
        l('M-7-27q9-10 1-18t2-17M8-27q9-10 2-18','#ffefd3a6',4));})) : '')+
    r(342,239,216,48,ink)+r(347,244,206,38,'#274451')+
    '<text x="450" y="272" fill="#ffecbd" font-size="25" text-anchor="middle" font-weight="700">전민동 회관</text>';
}
DS.parcelArt=function(k){
  if(k==='vigil'||k==='welcome'||k==='breakfast'){
    return DS.daejeonArt(k==='breakfast'?'dawn':'river').slice(0,-6)+group('data-bakery="'+k+'"',welcome(k))+'</svg>';
  }
  var scene=k==='tiedPair'||k==='ride'||k==='freed'||k==='steps'||k==='mail'?'dawn':k==='tower'?'below':'river';
  var base=k==='lock'||k.indexOf('porch')===0||k.indexOf('seat')===0||k.indexOf('reply')===0||k.indexOf('market')===0||k.indexOf('rail')===0||k.indexOf('maru')===0||k.indexOf('lake')===0||/^(address|replies|pebble|voices|twoSpoons|thirdSpoon|litKitchen|breath|firstBell|otherBell|bellDusk|snag|lastBoat|towBoat|cutBoat|soup)$/.test(k)?'<svg viewBox="0 0 900 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">':DS.daejeonArt(scene).slice(0,-6);
  return base+group('data-bakery="'+k+'"',k==='lock'?seal():parcelArt(k))+'</svg>';
};
// 한 자리에서 바라본 갑천. 유리 전망대를 씌운 뒤에도 고리와 등잔의 자리는 움직이지 않는다.
DS.daejeonYears=function(){
  var ink='#142039', cream='#fff2be', orange='#ef8849';
  function grad(id,a,b,c){
    return '<linearGradient id="yr-'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".69" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>';
  }
  function band(cls,s){return group('class="yr-'+cls+'"',s);}
  function roof(x,y,i){
    return group('transform="translate('+x+' '+y+')"',
      r(-28,-32,56,32,'#bd7656')+r(-28,-31,25,31,'#533d49')+
      r(2,-21,17,12,'#ffd286')+r(9,-21,2,12,ink)+r(-20,-22,12,22,ink)+
      (i%2?p('M-39-29Q-33-56-8-52Q19-58 36-29Z','#dfa75a'):p('M-40-35Q-21-34-10-54L25-53Q26-39 41-35L25-28H-27Z','#243555'))+
      l('M-35-31H34','#392842',5)+r(24,-29,4,29,ink));
  }
  function crane(x,y,d){
    return group('transform="translate('+x+' '+y+') scale('+d+' 1)"',
      l('M0 0V-150H10V0M-45-150H131V-160H-45ZM-42-160L4-191L120-160M4-191V-155M91-150V-80',ink,4)+
      times(6,function(i){return l('M0-'+25*i+'l10-25',ink,3);})+
      r(-14,-174,17,14,orange)+r(-42,-151,24,20,ink)+r(74,-80,34,11,'#da9768')+dot(4,-192,4,'#ff7453'));
  }
  var first=times(10,function(i){
    var x=95+59*i+(i>4?64:0), y=446+i%3*6;
    return p('M'+(x-29)+' '+y+'l27-40 33 40Z',i%2?'#944d42':'#e6ad74')+
      p('M'+(x-13)+' '+y+'l11-36 9 36Z',ink)+r(x-4,y-72,3,42,ink)+p('M'+(x-1)+' '+(y-71)+'l27 8-27 10Z','#e15340');
  });
  var village=times(12,function(i){return roof(38+i*64,436+i%3*8,i);})+
    times(6,function(i){return roof(97+i*96+(i>=3?75:0),466-i%2*4,i+1);});
  var ford=times(15,function(i){return r(i*55,489+i%3*4,32,8,'#3e3950');});
  var wood=r(0,482,840,11,'#462c32')+l('M0 482H840','#efaf6a',3)+times(13,function(i){return r(i*66,470,7,61,ink);})+
    l('M0 472H840','#41293a',4);
  var ferry=p('M528 537h130l-27 15h-86Z',ink)+p('M580 465v68h-45Z','#ffde9e')+l('M580 459v82',ink,4);
  var city=times(19,function(i){
    var x=41*i,y=428-(i*27)%80;
    return r(x,y,36,461-y,'#394361')+r(x,y,8,461-y,'#263456')+r(x+14,y-5,14,5,ink)+
      times(12,function(j){return r(x+11+j%3*8,y+7+Math.floor(j/3)*8,4,4,(i+j)%3?'#ffd997':'#5c6886');});
  });
  var beam=group('transform="translate(396 459)"',
    p('M-75 0L-12-252H12L75 0Z','#ffde7e44')+p('M-34 0L-4-269H4L34 0Z','#fff3c1')+
    l('M-37 0L-7-121L0-269L7-121L37 0','#ffe689',6));
  var halo='<ellipse cx="396" cy="329" rx="57" ry="14" fill="none" stroke="#ffaf52" stroke-width="12"/>'+
    '<ellipse cx="396" cy="329" rx="57" ry="14" fill="none" stroke="#fffacb" stroke-width="5"/>';
  var glass=group('transform="translate(396 459)"',tower());
  var bridge=arch(135,107,'#578bdf','#87ecff')+arch(292,112,'#ee5058','#ffbf97')+
    r(0,490,810,14,ink)+r(0,488,810,4,cream)+r(0,497,810,3,'#ff826a')+
    times(6,function(i){return p('M'+i*149+' 504h30l-7 10v15h-16v-15Z',ink);});
  var lamp=group('transform="translate(146 345)"',
    l('M0-86V-12',ink,5)+r(-22,-14,44,57,'#aa583a')+r(-17,-10,34,45,'#ffbc51')+
    band('wick',dot(0,11,57,'#ffb53326')+dot(0,11,33,'#ffda6366')+p('M0 30Q-16 28 2-5Q15 27 0 30Z','#ffffd6'))+
    r(-24,40,48,7,ink)+p('M-28-12L-6-28H6L28-12Z',ink)+l('M-17-12L-13 41M17-12L13 41',ink,4));
  return '<svg data-city="years" viewBox="16 134 760 480" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+
    grad('dawn','#387dae','#ffda9c','#b86747')+grad('noon','#3684bf','#ffe69c','#e26b3e')+
    grad('dusk','#433a76','#ff9562','#a05250')+grad('night','#101631','#76669b','#ff9d88')+
    grad('water','#4787a1','#233b64','#091934')+'</defs>'+
    r(0,130,820,372,'url(#yr-dawn)')+band('village',r(0,130,820,372,'url(#yr-noon)'))+
    band('works',r(0,130,820,372,'url(#yr-dusk)'))+band('now',r(0,130,820,372,'url(#yr-night)')+
      times(44,function(i){return dot(31*i%813,140+137*i%213,1+i%2,cream);}))+
    band('sun',dot(569,270,79,'#fff6aa25')+dot(569,270,59,'#fff7c639')+dot(569,270,42,'#fff7d1'))+
    p('M42 283l68-12 43 6h90l71 6ZM418 247l67-9 51 4h102l62 5Z','#ffebd17f')+
    p('M0 392L78 312L143 384L265 308L338 382L411 358L535 403L656 314L729 378L855 311V490H0Z','#50517b')+
    p('M0 421Q155 339 267 399T530 410T813 365V490H0Z','#24505b')+
    band('camp',first)+band('village',village)+band('city',city)+
    band('works',crane(277,455,1)+crane(661,465,-1))+
    band('light',beam)+band('glass',glass)+band('ring',halo)+
    p('M0 452Q114 433 187 451T351 451T535 451T810 425V486H0Z',ink)+
    r(0,471,820,144,'url(#yr-water)')+times(87,function(i){
      var x=i*131%806,y=473+i*43%143;return r(x,y,5+i*13%48,2,i%3?'#67cfdf66':'#ffc78e99');
    })+band('reflection',times(17,function(i){return r(380-i*1.2+i%3*6,475+i*7,25+i*2,4,'#ffda87ae');}))+
    band('camp',ford)+band('village',wood+ferry)+band('works',wood)+band('now',bridge)+
    p('M0 129H85L200 245L257 259L200 275L80 258V615H0Z','#10192e')+
    p('M0 595Q88 518 198 574L284 596L454 608L551 590L650 604L810 539V620H0Z',ink)+lamp+'</svg>';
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
  if(id===1 && kind==='below')return 'below';
  if((id===10 && (kind==='below' || (kind==='moon' && part))) || (!part && (id===14 || id===15)))return 'below';
  if(id===33 && kind==='roofs')return 'dawn';
  return '';
};
DS.cityHeader=function(){
  return '<div class="dj-town">'+DS.daejeonArt('strip')+'<div><small>대전 · 유성구</small><b>전민동</b></div></div>';
};
})();
