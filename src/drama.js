// 본편의 이야기 무대. 표지·배경·음향은 지금 읽는 줄에서만 결정한다. 전투 난수, 게임 시계, 저장과 분리.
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
    U.story(shot.lines,next,sc?sc.name:'전민동 회관',{chain:chain,shot:shot});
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
var hues=[5,5,0,2,0,3,1,0,3,4,4,1,3,5,3,0,1,0,4,3,0,4,2,5,1,3,1,2,4,5,3,0,0,5];
var shots='roofs mill wolf fire bridge snow gate bell boat boat moon fire gate arch roofs sky birds bridge gate clock clock snow mill roofs bridge birds bones fire snow fire sluice belfry sky roofs'.split(' ');      // 화마다의 바탕 (0 여는 장면 · 33 엔딩). 땅 그림(land_…)이 있으면 그것이 먼저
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
  } else if(kind==='belfry'){
    // 유리창에 걸려 있는 열 고리. 자전거의 낮은 받침과 뒷자리.
    out+=path('M-30 89Q450 271 930 89V0H-30Z',ink)+rect(0,558,900,44,ink);
    out+=repeat(10,function(i){
      var x=54+i*88, y=222+Math.round(79*Math.sin(Math.PI*i/9));
      return rect(x-3,90,6,y-90,ink)+circle(x,y,32,ink)+circle(x,y,24,part?warm:p[3])+circle(x,y,18,dark);
    });
    out+=stroke('M105 119V558M795 119V558M0 475H900M0 485H900',ink,8);
    out+=stroke('M450 130V231',ink,17)+circle(450,501,32,ink)+path('M315 487Q363 471 362 331Q362 236 450 236Q538 236 538 331Q537 471 585 487V502H315Z',ink)+stroke('M345 475H555M390 347H510',light,6);
  } else if(kind==='clock'){
    out+=path('M90 850L90 628L177 595H723L810 628V850Z',ink)+
      group('translate(450 461)',circle(0,0,193,ink)+circle(0,0,181,light)+circle(0,0,177,dark)+circle(0,0,161,ink)+
        repeat(60,function(i){return group('rotate('+i*6+')',rect(-2,-152,i%5?2:6,i%5?8:20,warm));})+
        stroke('M-9 -104L0 0L-26 -140',warm,9)+circle(0,0,12,light))+rect(318,609,264,56,ink)+rect(340,619,220,10,warm);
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
function picture(kind, hue, id, part, land) {
  if(land==null)land=DS.landPic(id);
  if(land)return land;
  var city=DS.cityCut(id,kind,part);
  if(city)return DS.daejeonArt(city);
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
  art+=station(kind,p,id,part);
  if(kind==='roofs'||kind==='snow'||kind==='moon'||kind==='fire'){
    art+=repeat(12,function(i){
      var z=39+i*i*19%119;
      return group('translate('+(i*81)+' '+(661-z)+')',rect(-37,0,74,z,ink)+path('M-47 4L-20-29L19-37L49 4Z',ink)+rect(12,-51,11,36,ink)+rect(-13,9,9,18,warm)+rect(-2,9,11,18,warm));
    });
  }
  art+=group('',repeat(42,function(i){return rect(i*181%900,659+(i*41)%122,10+i*7%56,i%3+1,i%3?p[2]:warm);}), 'class="dr-river" opacity=".55"');
  if(kind!=='clock') {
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
// 바탕은 화마다 하나다. 앞쪽 몇 줄은 멀리서, 그 뒤는 한 걸음 다가가서 본다. 갈림길에 따라 줄 수가 달라도 같은 곳이다.
function cuts(lines,id,after){
  return lines.map(function(ln,i){
    var t=DS.storyText(ln).t, effect=i===0?(id===33?'airReply':after?'':'airCall'):'';
    if(/똑똑|톡톡|두드렸|(^|[^가-힣])똑\./.test(t))effect='airTap';
    if(/쿵덕/.test(t))effect='quakeHit';
    if(/짤랑/.test(t))effect='airLamp';
    return {kind:shots[id],hue:id===32&&after&&i>lines.length*.8?5:hues[id],part:i<lines.length*.39?0:1,
      fx:ln && ln.fx==='hush' ? '' : ln && (ln.snd || DS.PIC_SND[ln.fx]) || effect};
  });
}
// 이름 옆에 붙는 한마디: 어디에서 온 누구인가. 정체가 드러나기 전에는 밝히지 않는다.
//   [이 화부터, 말] 가운데 가장 뒤엣것. 화 번호에 .5 를 더하면 그 화의 맺음부터다. 보스는 열쇠로, 그 밖의 사람은 이름으로 찾는다.
var ROLE = {
  hero:[[0,'지붕을 뚫고 온 사람'],[1,'오늘의 맹주'],[29,'저쪽 전민동에서 온 맹주']],
  '선대 킹기태':[[0,'한 팔의 방패']], '선대 썽기원':[[0,'말에서 내린 기병']], '선대 김썬규':[[0,'날개 꺾인 비병']], '선대 쥬신형':[[0,'외다리 해병']], '선대 앗민':[[0,'늘 늦는 창']],
  '선대 이앙기':[[0,'한쪽 눈의 활']], '선대 황대웅':[[0,'손을 덴 의원']], '선대 짱규창':[[0,'귀 먹은 신관']], '선대 이밍규':[[0,'뭐든 적는 사람']], '선대 킹태곤':[[0,'뒤에서 나타나는 이']],
  '윤슬':[[0,'전민동 마을 방송']], '회관 할머니':[[0,'전민동 회관']], '의자의 할아버지':[[0,'꺼진 별에서 온 이웃']],
  '보리':[[1,'성심기사단 막내'],[12.5,'금실의 딸'],[24,'돌아온 막내 기사']],
  '꿈돌이':[[4,'먼 별에서 온 별지기'],[28.5,'다 보고 있던 별지기'],[31,'눈을 감아 본 별지기']],
  '꿈순이':[[4,'규칙을 외우는 별지기']], '꿈빛이':[[4,'꿈돌이의 동생']], '꿈결이':[[4,'꿈돌이의 동생']],
  '금실':[[12,'성심당 주인'],[12.5,'보리의 어머니']], '밀알':[[15,'보리 아빠와 똑같은 저쪽 사람']],
  '어제 머리':[[7,'지난 일만 보는 머리']], '내일 머리':[[7,'올 일만 보는 머리']],
  '화분 아저씨':[[9,'가래울 섬 사람']], '섬 아이':[[9,'가래울 섬 사람']], '섬 할머니':[[9,'가래울 섬 사람']],
  '억쇠 어머니':[[23,'거인 시장의 어머니']], '막내':[[24,'열두 형제의 막내']], '만석의 아내':[[1,'방앗간 집']], '까치네 식구':[[6,'까치의 식구']], '공원 아이':[[4,'엑스포공원에서 놀던 아이']], '매점 아저씨':[[3,'엑스포공원 매점']], '하얀 말기사':[[19,'성심기사단']],
  grok:[[1,'방앗간 집 남편'],[18,'거꾸로 대전의 방아꾼']], bargan:[[3,'산을 진 거인'],[4,'거인의 대전에서 온 이웃']],
  heron:[[4,'하늘길의 배달부']], tormak:[[5,'산을 붙든 이웃']], pippin:[[6,'문 만 개의 산비탈']], twinsnake:[[7,'계족산 사당']],
  volko:[[8,'물길이면 어디든 가는 배']], warden:[[9,'섬을 받치는 맏이']], nuri:[[10,'달 위의 사람'],[10.5,'다른 세계의 윤슬']],
  shara:[[11,'사람을 업어 나르는 이']], tombbeast:[[12,'둑을 지키는 사자']], king:[[13,'천 년을 못 잔 임금'],[29,'푹 자고 온 임금']],
  mire:[[14,'자리를 맡은 이']], orbel:[[15,'문 앞을 막은 별지기']], hagen:[[16,'서른 해 다리를 지킨 이'],[32,'저쪽 전민동에서 온 이']],
  gatekeeper:[[18,'뒷문을 지키는 씨름꾼']], basil:[[19,'막차 역무원']], belmar:[[20,'어스름이 앉은 종지기']],
  ilva:[[21,'천 명의 꿈을 꾸는 이']], kardan:[[22,'기관차를 만든 이']], roen:[[24,'열두 형제의 맏이']], morga:[[25,'소리를 담은 의원']],
  bonewyrm:[[26,'도시를 품은 용']], apostle:[[27,'잿불을 든 기사'],[27.5,'금실의 아들']], glacia:[[28,'바다를 얼린 용']], ignar:[[29,'해를 삼킨 용']],
  sluice:[[30,'강을 막은 문지기']], chime:[[31,'탑 꼭대기의 종']],
  far:[[7,'한빛탑 안의 김철수']], dawn:[[32,'우리 김철수']], duskking:[[20,'이천 년 전 문에서 나온 왕'],[24,'저쪽 탑의 김철수']]
};
function role(w,id,after) {
  var key=ROLE[w] ? w : null, out='';
  if(!key)Object.keys(ROLE).some(function(k){return DS.say(k,'').w===w && k!==w && (key=k);});
  (ROLE[key] || []).forEach(function(r){if(id+(after?.5:0)>=r[0])out=r[1];});
  return out;
}
// 5.70.0 시조의 영혼 (주인 결정: 「선대들의 영혼이 스토리에 등장해서」). 서막에서 다친 모습 그대로를 푸르게 구워 이야기 무대에 세운다.
//   줄의 anc(말하는 시조 한 사람) 또는 souls: ['inf','cav', …] (지문 위에 여럿) · warm: 다친 몸 그대로 푸른빛만 걷힌 모습 (32화 맺음에 핏기가 돌아온 뒤부터) · whole: 다치기 전의 모습
var souls={};
DS.soulArt=function(cls,whole,warm){
  var key=cls+(whole?'+':'')+(warm?'w':''),c=souls[key]; if(c)return c;
  var n=!whole&&DS.prologueWoundName&&DS.prologueWoundName(cls)||DS.lookName(cls,10),s=DS.spriteCanvas(n,null,{hd:1}),g;
  if(!s||!s.width)return null;
  c=document.createElement('canvas');c.width=s.width;c.height=s.height;g=c.getContext('2d');g.drawImage(s,0,0);
  if(warm)return souls[key]=c;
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
// 말하는 이의 새 그림이 있으면(몬스터 화가의 b6_○○ · kkum○○) 그 사람도 무대에 선다. 없으면 이름만 뜬다. 큰 그림(pic)이 걸린 줄에는 세우지 않는다.
//   맺음에서는 어깨의 어스름이 걷힌 모습(_free), 별지기는 31화에 눈을 감았다 뜬 뒤부터 맑은 눈(_clear)이다
var clearEye=0, helmet=0;
function figure(n,c){      // 큰 몸은 온몸을, 한 칸은 싸움터의 그림을 세운다
  var B=DS.BOSSES[c], M=DS.mon6, old, a;
  var big=/_free$/.test(n)?c+'_free':c;
  if(!B||!B.sz||!M||!M.BIG6||!M.BIG6[big])return DS.spriteCanvas(n,null,{hd:1});
  old=M.kingOpen;if(c==='duskking')M.kingOpen=!!helmet;
  try{a=DS.bigPortrait(big,B.sz[0],B.sz[1],3);}catch(x){}
  M.kingOpen=old;return a||DS.spriteCanvas(n,null,{hd:1});
}
function castOf(l,after,id){
  if(!l||typeof l!=='object'||l.pic||!DS.SPR)return '';
  var k=l.c||'', ep=DS.bossEp(k), free=id===undefined||!ep||id>ep||id===ep&&after,      // 이긴 화의 맺음부터는 늘 걷힌 모습
    list=/^kkum/.test(k)?[k+(clearEye?'_clear':''),k]:l.c==='orbel'?[after?'kkumdori':'kkumdori_rage']:
    l.c==='duskking'?[helmet?'duskking_open':DS.SPR.duskking_open?'b_dusk':'']:l.c==='dawn'||/^elder_/.test(l.c||'')?[DS.lordSpr()]:DS.BOSSES[k]?[free?'b6_'+k+'_free':'','b6_'+k]:[];
  return list.filter(function(n){return n&&(DS.SPR[n]||n==='b_dusk');})[0]||'';
}
// 그 줄의 시조들을 el(.dr-soul)에 세운다. 같은 사람들이 이어지면 다시 그리지 않는다 (엔딩의 무대도 쓴다)
DS.soulPut=function(el,l,back,still,after,warm,id){
  if(id===undefined)clearEye=!!warm;      // 엔딩의 무대
  var ks=soulsOf(l), who=!ks.length&&castOf(l,after,id), sk=who||ks.join()+(l&&l.whole?'+':'')+(warm?'w':'');
  if(who)ks=[who];
  if(ks.length&&sk!==el.dataset.who){
    el.innerHTML='';el.dataset.who=sk;el.classList.toggle('cast',!!who);el.classList.toggle('warm',!!warm&&!who);
    ks.forEach(function(k,j){var a=who?figure(k,l.c):DS.soulArt(k,l.whole,warm),c;if(!a||!a.width)return;c=document.createElement('canvas');c.width=a.width;c.height=a.height;c.getContext('2d').drawImage(a,0,0);c.dataset.soul=k;c.style.animationDelay=(j*70)+'ms';el.appendChild(c);});
    if(!back&&!still&&!who)U.A(ks.length>3?'airChorus':'airLamp');
  }
  el.classList.toggle('many',ks.length>3);el.classList.toggle('on',!!ks.length);
};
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
  var id=shot.id, plan=cuts(lines,id,shot.after), last='', name=id===0?'늦었다!':id===33?'안 늦었네요':DS.DRAMA_TITLES[id-1];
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
  var view=bg.querySelector('.dr-view'), soul=bg.querySelector('.dr-soul'), bar=bg.querySelector('.dr-meter b');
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
      var shotArt=l && l.pic && DS.storyPic(l.pic,l.layer);
      var land=shotArt ? '' : DS.landPic(id,shot.after,lines.slice(0,i+1));      // 이야기를 따라 바탕이 바뀐다 (불이 꺼지고, 해가 뜨고)
      if(land)key+=land;
      if(shotArt)key='pic/'+l.pic+JSON.stringify(l.layer||'');
      var night=l && l.night || opt && opt.night;
      var question=bg.querySelector('.trail-ask');
      if(question)question.hidden=!!night;
      // 누구인지는 줄의 원래 화자 이름으로 가린다. 화면에 뜨는 이름은 founder.js 가 바꿨을 수 있다.
      var speaker=o.querySelector('.who'), said=k==='hero' ? '{hero}' : l && typeof l==='object' && l.w ? DS.storyText(l).w0 : speaker.textContent;
      var bio=original && !night && (k==='talk' || k==='hero' || k==='chat') && role(said,id,shot.after);
      if(bio)speaker.dataset.role=DS.founderText ? DS.founderText(bio,G.save) : bio;else delete speaker.dataset.role;
      if(night) key='desk/'+night.n+'/'+night.pick+'/'+(night.step || 0);
      o.classList.toggle('dr-wide',!!shotArt && !night);      // 그림을 넣기 전에 자리부터 넓힌다 (scene6 은 그 자리의 크기로 그린다)
      if(last!==key){
        bg.querySelector('.dr-caption strong').textContent=night ? night.title : name;
        view.innerHTML=night ? DS.nightArt(night.n,night.pick,night.step) : shotArt || picture(cut.kind,cut.hue,id,cut.part,land);
        view.dataset.cut=key; last=key;
        view.classList.toggle('same',!!shotArt && view.dataset.pic===l.pic);view.dataset.pic=shotArt ? l.pic : '';      // 같은 그림에서 층만 바뀌면 다시 들어오지 않는다 (별 하나만 꺼진다)
      }
      bar.style.width=(100*(i+1)/plan.length)+'%';
      // 한 장을 화면 가득 · 흔들림과 번쩍임 · 이름 카드. 한 줄 뒤로 갔을 때와 움직임 줄이기에서는 움직이지 않는다
      DS.lineFx(bg,l,back||still,1);
      var card=bg.querySelector('.dr-name');
      if(card)card.remove();
      if(l && l.card){card=U.h('<div class="dr-name"><b></b><small></small></div>');[card.firstChild,card.lastChild].forEach(function(e,j){e.textContent=DS.storyText({t:l.card[j]||''}).t;});bg.appendChild(card);}
      var upto=lines.slice(0,i+1), shown=function(k,y){return upto.some(function(x){return x&&x.pic===k&&x.layer&&x.layer[y];});};
      clearEye=id>31||id===31&&(shot.after||shown('redEyes','clear'));      // 꿈돌이가 눈을 감았다 뜬 뒤
      helmet=id===32&&!!shot.after||id===20&&shown('helmetOpen','open');      // 왕의 투구는 20화에 처음 열리고, 32화 싸움 끝에 깨진다
      DS.soulPut(soul,night?null:l,back,still,shot.after,id===33||id===32&&!!shot.after&&upto.some(function(x){return x&&x.souls&&x.souls.length===10;}),id);      // 열 사람이 김철수 앞에 선 줄에서 핏기가 돌아온다
      if(!back&&!still){
        var fx=night ? (night.step===2?'airTap':!i?'airLamp':'') : cut.fx;
        if(fx) U.A(fx);
      }
    }};
};
})();
