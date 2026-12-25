// 저녁 먹고 가세요. 표지·배경·음향은 지금 읽는 줄에서만 결정한다. 전투 난수, 게임 시계, 저장과 분리.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined') return;
var U=DS.ui, G=DS.G;
DS.watchControls = function (o, on) {
  var button=U.h('<button type="button" class="dr-read"></button>');
  o.querySelector('.sheet').appendChild(button);
  function paint(value) {
    button.setAttribute('aria-pressed',String(value));
    button.textContent=value ? 'Ⅱ 멈춤' : '▷ 자동 읽기';
  }
  paint(on);
  return paint;
};
// 다시 보기에는 닫힌 장면을 끼워 넣지 않는다. 맺음에 이미 고른 답만 붙이고 전투 뒤의 처리에는 들어가지 않는다.
DS.runDrama = function (s,book) {
  var chain={auto:true}, queue=[{id:0,lines:DS.LORE.prologue.filter(function(l){return l.w!=='전장 메모';})}];
  DS.SCENARIOS.forEach(function(sc){
    if(!s.cleared[sc.id]) return;
    var pick=DS.chPick(s,sc.id);
    queue.push({id:sc.id,lines:sc.intro},{id:sc.id,after:true,lines:sc.outro.concat(pick?DS.CHOICE_TXT[sc.id][pick].after:[])});
  });
  if(s.cleared[32]) queue.push({id:33,lines:DS.LORE.ending});
  function next() {
    if(chain.stopped || !book.isConnected || G.save!==s || !queue.length) return;
    var shot=queue.shift(), sc=shot.id>0 && shot.id<=32 && DS.scn(shot.id);
    shot.more=queue.length>0;
    U.story(shot.lines,next,sc?sc.name:'전민동 방송실',{chain:chain,shot:shot});
  }
  next();
};
// 밤, 저녁, 불, 물, 눈, 아침. 먼 하늘에서 가까운 곳 순.
var colors=[
  ['#080c20','#344465','#f19862','#372c47','#191e39','#0a0e21','#ffdf9b'],
  ['#271337','#a34153','#ffac58','#833741','#481f37','#170f26','#ffedaf'],
  ['#220e1d','#9c2933','#ff9141','#722131','#42172a','#150c1b','#fff3b4'],
  ['#041322','#144658','#63d7c0','#17505c','#103345','#051825','#c3ffdf'],
  ['#14213e','#486795','#e3cdd4','#516b89','#293d60','#0e1930','#ffdfb8'],
  ['#433156','#ed8260','#ffe5a2','#a65e58','#653643','#28192a','#fffad9']
];
var hues=[0,0,4,2,1,3,0,3,1,4,3,1,3,0,3,0,1,4,0,3,2,4,2,1,1,3,1,2,4,2,3,1,0,5];
var shots='horn mill wolf fire bridge bell roofs tower boat bridge moon tower gate arch boat sky birds tower gate house reel snow bell birds gate house bones fire snow fire sluice belfry gate roofs'.split(' ');
function repeat(n,f){var x='';for(var i=0;i<n;i++) x+=f(i);return x;}
function path(d,c,a){return '<path d="'+d+'" fill="'+c+'" '+(a||'')+'/>';}
function circle(x,y,r,c,a){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+(a||'')+'/>';}
function group(t,x,a){return '<g transform="'+t+'" '+(a||'')+'>'+x+'</g>';}
function stroke(d,c,w){return path(d,'none','stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"');}
function rect(x,y,w,h,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';}
function hand(x,y,z,c){
  //  앞을 보는 인물. 머리카락, 옷자락, 내민 손을 한 덩어리로 자른다.
  var body=path('M-11-55Q-14-67-7-73Q4-81 12-69L15-57L10-58L6-48L7-44Q15-43 17-32L24-14L17-8L15-12Q14 5 31 23L14 20L11 38L17 42L5 42L0 18L-7 40L-20 40L-13 33L-13 20L-35 24Q-18 4-16-20L-25-12L-40-29L-42-36L-38-33L-37-36L-34-27L-26-22L-16-40L-8-45L-8-49L-16-46L-13-53L-18-51L-13-64Z',c);
  return group('translate('+x+' '+y+') scale('+z+')',body);
}
function station(kind,p,id,part) {
  var ink=p[5],warm=p[6],dark=p[4],edge=p[3],out='',light=part?warm:p[2];
  var spokes=repeat(8,function(i){return group('rotate('+(i*45)+')',rect(-4,-100,8,100,ink)+rect(-13,-104,26,30,ink));});
  if(kind==='sluice'){
    // 갑천 위의 상판은 남고, 물을 가로막던 철판만 올라간다.
    var h=part?73:282;
    out+=rect(0,548,900,114,dark)+rect(0,549,900,6,p[2]);
    out+=group('',repeat(45,function(i){
      return rect((i*181)%870,558+(i*i*13)%98,12+i%47,2,i%7?p[2]:warm);
    }),'opacity=".68"');
    out+=rect(210,283,480,h,ink)+repeat(7,function(i){return rect(232+68*i,291,25,h-16,dark);});
    out+=rect(209,277+h,482,11,light);
    out+=repeat(2,function(i){
      var x=137+533*i;
      return rect(x,261,94,369,ink)+rect(x+9,291,48,307,dark)+rect(x-14,588,122,42,ink)+
        rect(x+19,172,56,89,ink)+path('M'+(x+7)+' 172l40-29 40 29Z',dark)+rect(x+31,189,31,18,warm);
    });
    out+=rect(0,255,900,40,ink)+rect(0,256,900,4,warm)+rect(0,223,900,6,ink)+
      repeat(21,function(i){return rect(12+44*i,228,5,28,ink);});
    if(part)out+=circle(497,503,128,'url(#dr-glow)')+hand(497,526,.85,ink)+
      path('M478 539h12v16h-20v-8h8Z M501 539h12v8h7v8h-19Z','#ffcf46');
  } else if(kind==='belfry'){
    // 유리창에 걸려 있는 열 고리. 자전거의 낮은 받침과 뒷자리.
    out+=path('M-30 89Q450 271 930 89V0H-30Z',ink)+rect(0,558,900,44,ink);
    out+=repeat(10,function(i){
      var x=54+i*88, y=222+Math.round(79*Math.sin(Math.PI*i/9));
      return rect(x-3,90,6,y-90,ink)+circle(x,y,32,ink)+circle(x,y,24,part?warm:p[3])+circle(x,y,18,dark);
    });
    out+=stroke('M105 119V558M795 119V558M0 475H900M0 485H900',ink,8);
    if(part){
      var wheel=function(x){return group('translate('+x+' 500)',repeat(10,function(i){
        return group('rotate('+i*36+')',rect(-1,-74,2,74,dark));
      })+circle(0,0,76,'none','stroke="'+ink+'" stroke-width="12"')+circle(0,0,7,warm));};
      out+=wheel(307)+wheel(580)+stroke('M307 500L397 412L437 500H307M437 500L540 411L580 500M540 411L519 360H548M397 412L389 388M395 429L530 423M307 497L254 405H355',ink,12)+
        rect(238,389,123,22,ink)+rect(240,389,117,6,warm)+rect(366,374,56,16,ink)+rect(263,502,46,9,warm)+circle(437,500,17,ink);
    } else out+=stroke('M450 130V231',ink,17)+circle(450,501,32,ink)+path('M315 487Q363 471 362 331Q362 236 450 236Q538 236 538 331Q537 471 585 487V502H315Z',ink)+stroke('M345 475H555M390 347H510',light,6);
  } else if(kind==='flower'){
    var bunch=stroke('M-41 325Q8 180 6 3 M-26 309Q-11 223-83 77M-18 271Q17 169 102 104',ink,7);
    bunch+=path('M-14 244Q0 172 103 179Q45 234-14 244M-18 257Q-120 230-132 154Q-30 181-18 257Z',ink);
    [[6,5,1],[-89,74,.73],[107,89,.64]].forEach(function(b){
      bunch+=group('translate('+b[0]+' '+b[1]+') scale('+b[2]+')',repeat(13,function(i){
        return group('rotate('+i*360/13+')',path('M-8-11Q-27-46-7-79Q20-74 6-12Z',i%3===0?p[2]:warm));
      })+circle(0,0,19,dark)+circle(1,0,14,p[3]));
    });
    bunch+=path('M-23 248Q-59 216-101 243L-93 277L-32 255L-125 349L-83 338L-66 363L-19 254L17 392L39 349L70 366L-9 254L39 284L72 258Q27 225-23 248Z',ink);
    out+=group('translate(442 310) rotate(-8)',bunch);
  } else if(kind==='window'||kind==='candle'){
    out+=path('M0 640L220 455H277L356 384L484 271L690 427H789L900 523V700H0Z',ink);
    out+=stroke('M203 468L471 261L728 444 M577 333V238H607V342',dark,11);
    var lit=kind==='window';
    out+=rect(387,388,166,176,dark)+rect(397,398,146,156,lit?warm:ink)+rect(466,398,9,156,ink)+rect(397,456,146,8,ink);
    if(lit)out+=circle(470,461,162,'url(#dr-glow)')+hand(426,534,.8,ink);
    else out+=circle(377,638,114,'url(#dr-glow)')+path('M369 647Q357 632 373 615Q371 625 380 632Q385 640 376 647Z',warm);
  } else if(kind==='clock'||kind==='reel'){
    var d=kind==='clock',r=d?173:128;
    out+=path('M90 850L90 628L177 595H723L810 628V850Z',ink);
    if(!d) out+=rect(154,363,592,288,dark)+rect(168,378,564,262,ink)+rect(180,388,540,227,edge)+stroke('M201 576L320 651H580L699 576',warm,4);
    function dial(x){
      return group('translate('+x+' 461)',circle(0,0,r+20,ink)+circle(0,0,r+8,light)+circle(0,0,r+4,dark)+
        (d ? circle(0,0,161,ink)+repeat(60,function(i){return group('rotate('+i*6+')',rect(-2,-152,i%5?2:6,i%5?8:20,warm));})+
          stroke('M-104 '+(part?-6:0)+'L0 0L'+(id===33?89:part?78:0)+' '+(id===33?-99:part?-107:-132),warm,9)+circle(0,0,12,light) :
          group('',repeat(5,function(i){return group('rotate('+i*72+')',circle(0,-75,37,ink)+circle(0,-76,32,edge));})+circle(0,0,26,ink)+circle(0,0,12,warm),'class="dr-spin"')));
    }
    out+=d?dial(450):dial(301)+dial(599)+rect(318,609,264,56,ink)+rect(340,619,220,10,warm);
  } else if(kind==='gate'||kind==='arch'){
    out+=path('M0 499L246 354V700H0ZM900 499L654 354V700H900Z',dark);
    out+=path('M206 677L244 264H656L694 677H547V452A98 98 0 0 0 353 452V677Z',ink);
    out+=path('M138 228Q253 277 393 178L437 162L450 130L463 162L507 178Q647 277 762 228L696 293H204Z',ink);
    out+=stroke('M173 253Q281 275 450 195Q619 275 727 253 M238 315H662',edge,8);
    out+=rect(337,641,226,16,edge)+rect(276,664,350,14,edge);
    [295,605].forEach(function(x){out+=stroke('M'+x+' 297v93',warm,2)+rect(x-14,388,28,49,warm)+circle(x,410,87,'url(#dr-glow)');});
    if(id===32&&!part)out+=stroke('M224 333L450 544L676 333 M243 559L450 544L650 558',ink,9);
  } else if(kind==='boat'){
    out+=path('M121 566Q376 625 761 535L673 620L242 641Z',ink);
    out+=stroke('M411 599V155M281 290L597 199',ink,11)+path('M408 181Q235 334 202 515L404 449Z',dark)+path('M421 213L598 458L421 505Z',ink);
    out+=stroke('M133 574Q470 610 752 545',warm,3);
  } else if(kind==='bridge'){
    out+=path('M0 436Q450 543 900 436V684H620Q450 399 280 684H0Z',ink);
    out+=stroke('M0 400Q450 495 900 400',ink,6)+repeat(19,function(i){return rect(i*50,401+46*Math.sin(i*Math.PI/18),7,78,ink);});
  } else if(kind==='bell'){
    out+=path('M190 700L240 200H660L710 700H645L609 258H291L255 700Z',ink);
    out+=rect(174,198,552,40,ink)+stroke('M450 228V334',ink,15);
    out+=group('translate(450 255)',path('M-143 249Q-84 232-90 113Q-80 45 0 52Q80 45 90 113Q84 232 143 249Z',ink)+stroke('M-121 237H121 M-87 177H87',edge,10)+circle(0,247,22,ink),'class="dr-swing"');
  } else if(kind==='mill'||kind==='tower'||kind==='horn'){
    out+=path('M267 634L289 421L392 355L561 415L605 628L704 673H216Z',ink)+path('M224 437L329 306L469 320L610 444L472 422L329 342Z',ink);
    out+=rect(316,446,35,56,warm)+rect(330,444,5,60,ink)+rect(482,487,56,116,edge);
    out+=stroke('M427 376L460 119L497 387 M459 146V66 M436 219H483L439 275L489 331H427L483 221',ink,9);
    out+=circle(460,73,8,warm)+circle(460,73,49,'url(#dr-glow)');
    if(kind==='mill')out+=group('translate(279 553)',circle(0,0,95,'none','stroke="'+ink+'" stroke-width="12"')+group('',spokes,'class="dr-spin"'));
    out+=stroke('M0 123Q230 339 457 162Q674 322 900 121M0 182Q176 372 440 211',ink,4);
    out+=group('translate(461 153) rotate(-18)',path('M-35-20L27-20L124-72V72L27 20H-35Z',ink)+rect(109,-65,7,130,edge));
  } else if(kind==='house'){
    out+=rect(170,183,560,514,ink)+rect(203,221,494,396,light)+path('M120 205L450 75L780 205Z',ink);
    out+=path('M201 221H376Q326 334 227 369Q282 451 278 623H201ZM707 221H589Q590 313 682 388Q643 477 658 619H706Z',dark);
    out+=rect(438,212,17,414,dark)+rect(184,286,533,9,dark)+rect(200,571,465,46,dark);
    out+=stroke('M503 571V526H610V571M607 524L626 404M616 463L639 571',ink,9)+rect(494,516,127,14,ink);
    out+=stroke('M400 223V367 M353 223V354',ink,2)+circle(400,368,7,warm)+circle(353,355,7,warm);
    out+=hand(350,490,2.15,dark);
    if(id===26)out+=hand(539,490,2.15,part?ink:dark);
  } else if(kind==='wolf'){
    out+=path('M105 670L219 595L265 473L329 448L392 368L473 306L495 226L520 281L577 232L623 208L603 259L548 297L596 318L556 323L511 350L530 422L514 475L549 606L584 627L486 622L437 507L397 609L425 636L329 638L341 567L300 615L221 660Z',ink);
    out+=path('M529 286L544 279L535 292Z',warm)+circle(575,255,75,'url(#dr-glow)');
    out+=path('M0 681L384 604L635 627L900 581V790H0Z',dark);
  } else if(kind==='birds'||kind==='sky'){
    out+=repeat(15,function(i){var x=160+(i*113)%560,y=227+(i*i*33)%260;return group('translate('+x+' '+y+') scale('+(i%4+1)*.34+')',path('M-30-15Q-7-13 0-1Q7-17 29-19Q8-9 0 7Z',ink));});
  } else {
    out+=path('M0 442L116 380L194 468L338 307L430 407L519 335L765 535L900 420V729H0Z',dark);
    if(kind==='fire'||kind==='bones') out+=stroke('M338 312L370 380L309 437L371 492L287 621 M519 346L551 417L493 520',light,7);
    else out+=circle(428,421,132,'none','stroke="'+light+'" stroke-opacity=".4" stroke-width="4"');
  }
  return out;
}
// 손가락에 남은 약속. 같은 손을 밤과 아침에 다시 비춘다.
function palm(side,dawn) {
  var ink='#342038', gold='#ffde92', red='#ff5e52', shade='#95545b', skin=dawn?'#feb580':'#de8871';
  var body='M338 662Q334 544 311 465L263 366C238 315 278 300 309 342L352 395L320 196C314 159 361 148 371 187L404 319L403 148C403 111 451 110 452 151L466 315L488 172C494 132 540 140 535 183L522 341L565 247C582 213 622 232 609 271Q571 378 563 454Q552 504 520 550L539 694Z';
  var a=path(body,shade,'stroke="'+ink+'" stroke-width="13"')+path(body,skin,'transform="translate(17 20) scale(.95 .94)"');
  a+=stroke('M278 336Q274 340 281 354L311 414M340 184L350 244M423 143L426 213M507 172L503 224M587 247L563 300',gold,7);
  a+=stroke('M354 393Q411 431 390 499M394 362Q461 380 529 361M497 487L527 456M335 250L357 245M424 224L441 224M504 245L520 248M571 304L582 313',shade,5);
  a+=path('M311 578Q419 564 550 587L604 860H300Z',ink)+path('M315 589L545 601L560 688L315 673Z','#35657c')+stroke('M328 611L531 621',gold,7);
  if (side===0) {
    a+=stroke('M390 420L446 373L507 419M401 414L398 493L493 490L490 410M476 389V373H488V401',ink,8)+rect(422,423,46,42,gold);
    a+=stroke('M445 422V464M422 442H468',ink,5)+circle(445,444,75,'url(#dr-glow)');
    if(dawn)a+=stroke('M421 478H472M446 491V514M435 503H456',ink,5);
    a=group('translate(900 0) scale(-1 1)',a);
  } else if (side===1) {
    a+=circle(449,433,59,'none','stroke="'+ink+'" stroke-width="7"');
    a+=group('translate(449 433)',repeat(12,function(j){return group('rotate('+j*30+')',rect(-2,-51,4,10,ink));}));
    if(dawn)a+=stroke('M390 436Q420 407 447 435Q478 402 509 434M407 455L491 453',ink,6);
  } else {
    a+=stroke('M556 298L588 311M555 304L585 316',red,6);
    a+=stroke(dawn?'M586 308Q591 356 632 348M395 457Q404 401 427 444T461 434T489 457Q473 468 431 468':'M582 308C660 346 645 509 744 505S800 399 913 402',red,7);
    a+=circle(586,310,8,red);
  }
  return group('translate(46 51) scale(.90)',a,'data-palm="'+side+'"');
}
function picture(kind, hue, id, part, imprint) {
  var land=imprint==null && DS.landPic(id);
  if(land)return land;
  var city=DS.cityCut(id,kind,part);
  if(city && imprint==null)return DS.daejeonArt(city);
  var p=colors[hue],warm=p[6],ink=p[5],x=part?312:583,y=part?284:245;
  var art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 800" preserveAspectRatio="xMidYMid slice">'+
    '<defs><linearGradient id="dr-air" x2="0" y2="1"><stop stop-color="'+p[0]+'"/><stop offset=".52" stop-color="'+p[1]+'"/><stop offset=".83" stop-color="'+p[2]+'"/><stop offset="1" stop-color="'+ink+'"/></linearGradient>'+
    '<radialGradient id="dr-glow"><stop stop-color="'+warm+'" stop-opacity=".78"/><stop offset="1" stop-color="'+warm+'" stop-opacity="0"/></radialGradient></defs>'+
    rect(0,0,900,800,'url(#dr-air)')+circle(x,y,236,'url(#dr-glow)')+circle(x,y,hue===5?98:68,warm);
  if(hue!==5) art+=group('',repeat(63,function(i){return circle(i*277%900,i*i*37%400,i%8===1?2.3:1,warm);}), 'opacity=".62"');
  art+=group('',path('M-130 279Q86 246 233 264L383 285H-130ZM361 334Q527 306 630 316L1000 338ZM220 186L382 173Q425 163 591 185Z',warm),'opacity=".18" class="dr-mist"');
  art+=path('M0 325L132 432L206 385L337 534L422 436L526 502L606 414L673 440L863 302L900 280V710H0Z',p[3]);
  art+=path('M0 412L62 446L222 515L338 593L444 542L526 596L706 450L747 464L900 397V740H0Z',p[4]);
  art+=repeat(25,function(i){
    var h=612-(i*37%75),w=18+i%13;
    return group('translate('+i*37+' '+h+')',rect(-w,0,2*w,120,p[4])+path('M-34 4L0-23L34 4Z',p[4])+
      (i%3?rect(-9,9,4,9,warm)+rect(-2,9,6,9,warm):''));
  });
  art+=rect(0,635,900,165,p[3])+path('M0 643H900V665L260 686L842 701L900 784V800H0Z',p[4]);
  if (imprint!=null) return art+palm(imprint,id===18)+'</svg>';
  art+=station(kind,p,id,part);
  if(kind==='roofs'||kind==='snow'||kind==='moon'||kind==='fire'){
    art+=repeat(12,function(i){
      var z=39+i*i*19%119;
      return group('translate('+(i*81)+' '+(661-z)+')',rect(-37,0,74,z,ink)+path('M-47 4L-20-29L19-37L49 4Z',ink)+rect(12,-51,11,36,ink)+rect(-13,9,9,18,warm)+rect(-2,9,11,18,warm));
    });
  }
  art+=group('',repeat(42,function(i){return rect(i*181%900,659+(i*41)%122,10+i*7%56,i%3+1,i%3?p[2]:warm);}), 'class="dr-river" opacity=".55"');
  if(!/^(reel|clock|house|flower)$/.test(kind)) {
    art+=path('M0 749L263 720L341 731L542 712L580 723L716 705L900 733V800H0Z',ink);
    var rim=circle(367,646,116,'url(#dr-glow)');
    art+=rim+group('',hand(368,682,1.24,ink)+path('M381 622Q347 607 315 627Q267 646 231 624Q252 649 299 648L262 663Q313 662 347 636L380 636Z',p[2]),'stroke="'+p[2]+'" stroke-width=".9"');
    if(part) art+=hand(458,677,id===32&&hue!==5?.73:1.09,ink);
    if(kind==='sky'&&id===32) art+=hand(555,677,1.2,ink)+stroke('M384 659L411 671L435 651M467 655L480 671L512 655',ink,8);
  }
  art+=group('',repeat(29,function(i){
    var a=163*i%899,b=i*i*197%825;
    return hue===3?stroke('M'+a+' '+b+'l-8 29',p[2],2):circle(a,b,(i%4+1)*.91,hue===4?'white':warm);
  }),'class="dr-dust" opacity=".76"');
  return art+'</svg>';
}
// 첫 풍경에서 물건이나 인물로 다가간다. 갈림길에 따라 줄 수가 달라도 결정적인 장면은 그 말에서 바뀐다.
var inserts='clock clock house house boat house reel reel house reel birds reel boat clock house clock tower clock house house reel house house clock house reel house reel house reel horn bell clock clock'.split(' ');
function cuts(lines,id,after){
  var out=[], kind=shots[id], hue=hues[id], part=0;
  for(var i=0;i<lines.length;i++){
    var t=DS.storyText(lines[i]).t, effect='';
    if(i===0) effect=id===33?'airReply':(after?'':'airCall');
    if(i===Math.floor(lines.length*.39)) {
      kind=inserts[id]; part=1;
      if(kind==='clock'||kind==='reel') effect='airTap';
    }
    if(i===Math.floor(lines.length*.77)) {kind=shots[id];part=1;}
    if(id===1 && !after && i>=2 && i<5)kind='mill';
    if(id===1 && !after && i>=5 && i<11)kind='below';
    if(id===2 && after && t.indexOf('녹음해 둔 소리')!==-1){kind='reel';effect='airSplice';}
    if(id===7 && after && !i){kind='reel';effect='airSplice';}
    if(id===10 && !after && t.indexOf('한빛탑이 물속에')!==-1){kind='below';part=1;}
    if(id===17&&after&&t.indexOf('대전역에서 종이 두 번')!==-1) {kind='clock';part=0;effect='airTap';}
    if(id===26&&after&&t.indexOf('둘로 보여')!==-1){kind='house';part=1;}
    if(id===30 && after && /여기 한 명 더요/.test(t)){kind='sluice';part=1;}
    if(id===31 && after && /자전거|밀가루/.test(t)){kind='belfry';part=1;}
    if(id===32&&after){
      if(t.indexOf('이불을 뒤집어')!==-1) {kind='moon';hue=3;part=1;effect='airTap';}
      if(t==='하나.') {kind='clock';hue=0;part=1;}
      if(t==='셋.') {kind='sky';hue=5;part=1;effect='airReply';}
    }
    if(after&&[6,17,32].indexOf(id)!==-1) {
      if(/부엌 창/.test(t)) {kind='window';hue=0;part=1;effect='airLamp';}
      if(/부엌 불이 꺼지자/.test(t)) {kind='candle';effect='airLamp';}
      if(/휘파람/.test(t)) {kind='birds';part=1;effect=id===6?'airWhistle':'';}
      if(/누르|눌러 봐/.test(t)&&kind==='birds')effect='airWhistle';
      if(t.indexOf('두 번 불었다')!==-1) {kind='birds';effect='airChorus';}
    }
    if(id===33&&i===1){kind='house';part=1;}
    if(id===33&&i===4)kind='house';
    if(id===33&&i>=lines.length-7)kind='window';
    if(/똑똑|톡톡|두드렸|뚝 끊겼|톡. 톡./.test(t))effect='airTap';
    var ln=lines[i];
    out.push({kind:kind,hue:hue,part:part,fx:ln && ln.fx==='hush' ? '' : ln && (ln.snd || DS.PIC_SND[ln.fx]) || effect});
  }
  return out;
}
// 이름만으로는 누구의 목소리인지 구별하기 어려운 장면. 정체가 드러나기 전에는 관계를 밝히지 않는다.
function role(w,id,after) {
  if(w==='방앗간 주인')return '그록의 아내';
  if(w==='화덕지기')return '성심당에서 온 사람';
  if(w==='낯선 남자')return '북쪽 문 안에서 걸려 온 전화';
  if(w===DS.BOSSES.grok.name)return '전민동 이웃';
  if(w===DS.BOSSES.heron.name)return '큰물 때 배를 몬 사람';
  if(w===DS.BOSSES.king.name)return '물밑 왕릉의 임금';
  if(w===DS.BOSSES.basil.name)return '대전역 안내 방송';
  if(w===DS.BOSSES.kardan.name)return '요람 옆에서 빵을 굽는 사람';
  if(w===DS.BOSSES.chime.name)return '성심당이 탑으로 보낸 종';
  if(id===25 && w.indexOf('모르가')!==-1)return '장태산 병실의 의원';
  if(id===26 && w.indexOf('볼코')!==-1)return '대청호에서 만난 선장';
  if(id===27 && w==='잿불의 사도')return '성심당 화덕지기';
  if(id===27 && w===DS.ancName('mon'))return '처음 탑을 세운 열 사람 중 하나';
  if(id===28 && w==='해준')return '갑천 수문에 걸린 뒷칸';
  if(w==='그릇집 주인')return '대전역 종의 추를 맡은 상인';
  if(w==='주방장')return '중앙시장 칼국숫집';
  if(w==='막내 대공')return '으능정이 열두 형제의 막내';
  if(w==='이번 달 당번')return '으능정이 하늘길';
  if(w==='보리')return '성심기사단 기수';
  if(w==='금실')return '성심기사단장 · 보리 엄마';
  if(w.indexOf('오르벨')!==-1)return '탑을 받친 보리 아빠';
  if(w==='윤슬')return id<2?'전민동 방송실':'해준의 누나';
  if(w==='봄이')return id>=16&&after?'하겐의 딸':'왕에게 사과를 준 아이';
  if(w.indexOf('하겐')!==-1)return after?'봄이 아빠':'갑천의 사냥꾼';
  if(w==='해준')return '윤슬의 동생';
  if(w==='옥분')return '윤슬과 해준의 엄마';
  if(w==='나루')return id>=20?'벨마르의 동생':'문 안에서 온 아이';
  if(w.indexOf('벨마르')!==-1 && id>=20)return '나루의 오빠';
  if(w==='김철수' && id>=19)return '회관 주인';
  if(w==='꿈순이')return '원촌교를 지키는 꿈씨 가족';
  if(w==='꿈돌이')return '한빛탑의 군주';
  if(w==='문 안의 목소리' && id>1)return id>=24?'회관 주인 김철수':'옛 맹주 김철수';
  if(w==='어스름의 왕' && id>=25)return '문 너머의 왕';
  return '';
}
// 5.70.0 시조의 영혼 (주인 결정: 「선대들의 영혼이 스토리에 등장해서」). 서막에서 다친 모습 그대로를 푸르게 구워 이야기 무대에 세운다.
//   줄의 anc(말하는 시조 한 사람) 또는 souls: ['inf','cav', …] (지문 위에 여럿) · whole: 다치기 전의 모습 (마지막 화에서만)
var souls={};
DS.soulArt=function(cls,whole){
  var key=cls+(whole?'+':''),c=souls[key]; if(c)return c;
  var n=!whole&&DS.prologueWoundName&&DS.prologueWoundName(cls)||DS.lookName(cls,10),s=DS.spriteCanvas(n,null,{hd:1}),g;
  if(!s||!s.width)return null;
  c=document.createElement('canvas');c.width=s.width;c.height=s.height;g=c.getContext('2d');g.drawImage(s,0,0);
  g.globalAlpha=.72;g.globalCompositeOperation='color';g.fillStyle='#4fb4ff';g.fillRect(0,0,c.width,c.height);
  g.globalAlpha=.6;g.globalCompositeOperation='screen';g.fillStyle='#1c4f86';g.fillRect(0,0,c.width,c.height);
  g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(s,0,0);
  return souls[key]=c;
};
function soulsOf(l){
  if(!l||typeof l!=='object')return [];
  if(l.souls)return l.souls.filter(function(k){return DS.CAST_NAME[k];});
  return l.anc&&DS.CAST_NAME[l.c]?[l.c]:[];
}
DS.dramaStage = function(lines,who,opt) {
  var shot=opt&&opt.shot, original=!(shot && shot.gen);
  if(!shot&&lines.some(function(l){return l && l.night && l.night.n===29;}))shot={id:29};
  if(!shot&&who==='엔딩')shot={id:33};
  if(!shot&&who){
    var sc=DS.SCENARIOS.find(function(s){return s.name===who;});
    if(sc&&sc.intro&&sc.outro){
      var start=DS.storyResolve(sc.intro)[0];
      shot={id:sc.id,after:!start||DS.storyText(lines[0]).t!==start.t};
      // 같은 지명을 쓰는 다음 세대나 막간에는 본편의 질문을 붙이지 않는다.
      // 사망 장면이 먼저 오는 경우도 있으므로 맺음의 첫 줄을 찾아본다.
      if(shot.after) {
        var end=DS.storyResolve(sc.outro)[0];
        original=end && lines.some(function(line){return DS.storyText(line).t===end.t;});
      }
    }
  }
  if(!shot) return null;
  var id=shot.id, plan=cuts(lines,id,shot.after), last='', name=id===0?'저녁 당번':id===33?'저녁 먹고 가세요':DS.DRAMA_TITLES[id-1];
  var thread=original && id>0 && id<=32 && !(opt && opt.night) && DS.storyTrail(G.save,id);
  var sub=!id?'전민동 회관':id===33?'후일담':('0'+id).slice(-2)+'화　'+(shot.after?'전투 후':'전투 전');
  if(shot.gen) {
    // 다음 대의 도입은 본편과 대사가 다르다. 첫 줄을 대조하면 전투 전에 이미 '전투 후'로 뜬다.
    sub=shot.gen+'대째　·　전투 전';
    name=who;
  }
  var bg=U.h('<div class="dr-frame" aria-hidden="true"><div class="dr-view"></div><div class="dr-soul"></div><div class="dr-edge"></div>'+
    '<div class="dr-caption"><small><i></i>'+sub+'</small><strong>'+U.esc(name)+'</strong>'+
    (thread && thread.ask ? '<div class="trail-ask">'+U.esc(thread.ask)+'</div>' : '')+'</div><div class="dr-meter"><b></b></div></div>');
  var view=bg.querySelector('.dr-view'), soul=bg.querySelector('.dr-soul'), lastSoul='', bar=bg.querySelector('.dr-meter b');
  return {cls:'drama',bg:bg,kind:DS.stageKind,
    // 5.53.0: 맺음의 마지막 줄(다음 화로 넘기는 갈고리)은 한 박자 머문다. 이어 보기와 움직임 줄이기에서는 머물지 않는다.
    hold:function(i){return shot.after && original && !(opt && opt.chain) && !(opt && opt.night) && id>0 && id<=32 && i===plan.length-1 && !G.quiet && !U.calm() ? 900 : 0;},
    onLine:function(i,l,k,o,back){
      var cut=plan[i], key=[cut.kind,cut.hue,cut.part].join('/'), still=G.quiet||U.calm();
      if(opt && opt.chain) {
        var stop=o.querySelector('.skip');
        if(stop) stop.textContent='그만 보기';
        if(i===plan.length-1 && shot.more) o.querySelector('.next').textContent=(i+1)+' / '+plan.length+'  ▼ 다음 장면';
      }
      o.classList.toggle('dr-still',!!still);
      var imprint=(id===17 || id===18) && DS.watchPicture ? DS.watchPicture(id,DS.storyText(l).t) : null;
      if (imprint!=null) key='palm/'+id+'/'+imprint;
      var bread=l && l.parcel;
      if(bread)key='bakery/'+bread;
      var shotArt=l && l.pic && DS.storyPic(l.pic,l.layer);
      if(shotArt)key='pic/'+l.pic+JSON.stringify(l.layer||'');
      var night=l && l.night || opt && opt.night;
      var question=bg.querySelector('.trail-ask');
      if(question)question.hidden=!!night;
      // 누구인지는 줄의 원래 화자 이름으로 가린다. 화면에 뜨는 이름은 founder.js 가 바꿨을 수 있다.
      var speaker=o.querySelector('.who'), said=l && typeof l==='object' && l.w ? DS.storyText(l).w0 : speaker.textContent;
      var bio=original && !night && k==='talk' && role(said,id,shot.after);
      if(bio)speaker.dataset.role=DS.founderText ? DS.founderText(bio,G.save) : bio;else delete speaker.dataset.role;
      if(night) key='desk/'+night.n+'/'+night.pick+'/'+(night.step || 0);
      if(last!==key){
        bg.querySelector('.dr-caption strong').textContent=night ? night.title : name;
        view.innerHTML=night ? DS.nightArt(night.n,night.pick,night.step) : shotArt || (bread ? DS.parcelArt(bread) :
          picture(cut.kind,imprint==null?cut.hue:id===18?5:0,id,cut.part,imprint));
        view.dataset.cut=key; last=key;
        view.classList.toggle('same',!!shotArt && view.dataset.pic===l.pic);view.dataset.pic=shotArt ? l.pic : '';      // 같은 그림에서 층만 바뀌면 다시 들어오지 않는다 (별 하나만 꺼진다)
      }
      bar.style.width=(100*(i+1)/plan.length)+'%';
      // 한 장을 화면 가득 · 흔들림과 번쩍임 · 이름 카드. 한 줄 뒤로 갔을 때와 움직임 줄이기에서는 움직이지 않는다
      o.classList.toggle('dr-wide',!!shotArt && !night);
      DS.lineFx(bg,l,back||still,1);
      var card=bg.querySelector('.dr-name');
      if(card)card.remove();
      if(l && l.card){card=U.h('<div class="dr-name"><b></b><small></small></div>');[card.firstChild,card.lastChild].forEach(function(e,j){e.textContent=DS.storyText({t:l.card[j]||''}).t;});bg.appendChild(card);}
      var ks=night?[]:soulsOf(l), sk=ks.join()+(l&&l.whole?'+':'');
      if(ks.length&&sk!==lastSoul){
        soul.innerHTML='';
        ks.forEach(function(k,j){var a=DS.soulArt(k,l.whole),c;if(!a)return;c=document.createElement('canvas');c.width=a.width;c.height=a.height;c.getContext('2d').drawImage(a,0,0);c.dataset.soul=k;c.style.animationDelay=(j*70)+'ms';soul.appendChild(c);});
        if(!back&&!still)U.A(ks.length>3?'airChorus':'airLamp');
      }
      soul.classList.toggle('many',ks.length>3);soul.classList.toggle('on',!!ks.length);if(ks.length)lastSoul=sk;
      if(!back&&!still){
        var fx=night ? (night.step===2?'airTap':!i?'airLamp':'') : cut.fx;
        if(fx) U.A(fx);
      }
    }};
};
})();
