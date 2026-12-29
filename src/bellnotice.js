// 새해 첫 종 · 공지와 장비가 같은 목표 단계별 확률, 비용과 배율을 쓴다.
(function(D){
'use strict';
var P=D.bellNotice={chance:[0,80,70,60,50,40,30,20,10]};
P.cost=function(n){return P.chance[n]?(n+1)*10000:0;};
P.gold=function(rare,n){return (rare?3:2)+n;};
P.name=function(rare){return (rare?'真':'')+'신년복주머니';};
P.huntRule='첫 타격부터 처치까지 착용자가 살아 있어야 해요.';
P.enhRule='최대 +'+(P.chance.length-1)+' · 첫 강화부터 보호 부적 불가 · 실패하면 강화 단계만 +0';
P.hpLoss=function(g){return '−'+Math.round((1-g.fx.hpm)*100)+'%';};
P.art=function(g,x,y,size,rare){
  g.save();g.translate(x,y);g.scale(size/32,size/32);
  var ink='#180f27',deep=rare?'#203467':'#711d3b',red=rare?'#21679a':'#c43746',silk=rare?'#53b7cd':'#fc6950',light='#ffdb87';
  function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
  function steps(c,y,edges){
    edges.forEach(function(k,i){rect(c,k,y+i,32-k*2,1);});
  }
  steps(ink,2,[9,8,8,9,10,11,10,9,8,7,6,5,4,4,3,3,3,3,3,3,4,4,5,6,8,11]);
  steps(deep,3,[10,9,10,11,12,11,10,9,8,7,6,5,5,4,4,4,4,4,4,5,5,6,7,9]);
  steps(red,10,[11,9,8,7,6,6,5,5,5,5,5,6,7,9,12]);
  rect(silk,10,4,12,1);rect(red,11,5,9,2);rect(deep,14,4,2,3);
  rect(silk,8,14,2,2);rect(silk,6,16,2,5);rect(silk,10,12,2,2);
  rect(deep,18,11,2,3);rect(deep,20,13,2,3);rect(deep,22,16,1,5);
  rect(ink,9,7,14,4);rect('#b77239',10,8,12,2);rect(light,10,8,12,1);
  for(var i=0;i<2;i++){
    g.save();if(i){g.translate(32,0);g.scale(-1,1);}
    rect(ink,5,7,6,5);rect(light,6,8,4,3);rect(deep,7,9,2,1);
    rect('#dc934b',5,11,2,2);rect(light,3,13,2,4);rect('#ffbe5a',2,16,4,4);
    rect(ink,2,17,4,1);rect('#fff5c8',3,18,1,2);g.restore();
  }
  rect('#ffb44e',14,9,4,7);rect('#fff3c2',15,10,1,5);
  for(i=0;i<4;i++){rect(light,15-i,14+i,2+i*2,1);rect(light,15-i,20-i,2+i*2,1);}
  rect(deep,15,16,2,3);rect('#fff6cf',12,17,2,1);rect(silk,11,23,8,1);
  g.restore();
};
if(typeof document==='undefined')return;
P.entry=function(){
  return '<button class="sr-entry ny-entry" data-bellnotice><b>양의 해 · 새해 첫 종</b><span>1월 1일 · 레이드 안내 〉</span></button>';
};
P.title=function(prev){
  var b=document.createElement('button');
  b.type='button';b.className='ny-banner';b.setAttribute('data-bellnotice','');
  b.innerHTML='<canvas width="64" height="64"></canvas><span><b>양의 해 · 새해 첫 종</b><small>1월 1일 밤 10시 · 신년복주머니</small></span><i>레이드 안내 〉</i>';
  prev.before(b);P.art(b.firstChild.getContext('2d'),0,0,64,false);
};
// 공지와 가방에서 같은 갑옷의 실제 옵션을 읽는다. 강화한 장비는 현재 배율로 표시한다.
P.options=function(g,preview){
  return '<div class="pouch-opts"><div class="pouch-label">착용 옵션</div>'+
    '<div class="pouch-gain">부대 사냥 골드 <strong>'+g.pouch+'배</strong></div>'+
    '<div class="pouch-loss">착용자 최대 HP <strong>'+P.hpLoss(g)+' <span>('+Math.round(g.fx.hpm*100)+'%만 남음)</span></strong></div>'+
    (preview?'':'<div class="pouch-rule">'+P.huntRule+'<br>모든 병과 착용 · 토벌 전용 · 판매 및 제물 불가<br>'+P.enhRule+'</div>')+'</div>';
};
function armor(rare){
  var g=D.gear(rare?D.bellGift.trueId:D.bellGift.id);
  return '<article class="ny-armor"><div class="ny-item"><canvas width="64" height="64" aria-hidden="true"></canvas>'+
    '<div><b>'+g.name+' +0</b><small>전설 갑옷 · 모든 병과</small></div>'+
    '<span>'+(rare?'돌림판 1등':'1등 외 참가자')+'</span></div>'+P.options(g,true)+'</article>';
}
function notice(){
  if(document.querySelector('.sr-pop:not(.ghost)'))return;
  var rows=P.chance.map(function(rate,n){
    return '<tr><th scope="row">+'+n+'</th><td>'+(n?rate+'%':'수령')+'</td><td>'+(n?P.cost(n)/10000+'만':'무료')+'</td><td>'+P.gold(false,n)+'배</td><td>'+P.gold(true,n)+'배</td></tr>';
  }).join('');
  var o=D.ui.overlay('<header class="sr-head"><b>새해 레이드</b><button data-close aria-label="닫기">×</button></header>'+
    '<section class="sr-scroll"><div class="ny-dawn"><small>2027년 1월 1일 금요일 · 붉은 양의 해</small><strong>새해 첫 종</strong><b>해마다 한빛탑에 새해 소원을 매단다.<br>올해는 양이 그 소원을 실어 갈 차례다.<br>첫 종이 울리자 붉은 소원 끈이 풀려<br>눈길 끝에 선 양의 두 뿔로 날아갔다.<br>방울이 한 번 울리자 눈밭에 금이 갔다.</b></div>'+
    '<div class="sr-details"><div class="ny-times"><span>대기실<b>21:30</b></span><span>개전<b>22:00</b></span><span>종료<b>22:30</b></span></div>'+
    '<p>한국 시각 기준이에요. 단수 제한 없이 전당에 등록한 챔프로 참가하세요. 쓰러져도 <strong>5분 뒤</strong> 다시 들어올 수 있고, 기여도는 이어져요. 토벌에 실패하면 다음 날 같은 시간에 다시 열려요.</p>'+
    '<h3>눈길을 건너는 법</h3><p>돌진은 옆으로 피하고, 종이 울리면 바닥의 예고를 살피세요. 푸른 등불 안에서 눈보라를 견딘 뒤 운석이 떨어지기 전에 빠져나오세요. 붉은 매듭은 공격으로 풀 수 있어요.</p>'+
    '<h3>토벌 보상 · 신년복주머니</h3><p>전투에 한 번이라도 참가하면 피해를 주지 못해도 갑옷 한 벌을 받아요. 대기실에만 있으면 받을 수 없어요.</p>'+
    '<p>토벌에 성공하면 전당이나 모험가 현황에서 이 공지를 다시 열어 받으세요. 기여도에 따라 돌림판 당첨 확률이 달라져요. 1등은 <strong>真 한 벌만</strong> 받아요.</p>'+
    '<div class="ny-gifts"><h3>신년복주머니 장비 설명</h3>'+armor(false)+armor(true)+
    '<p><b>사냥 골드 적용 조건</b><br>'+P.huntRule+' 사냥으로 얻는 골드만 늘고 판매금, 우편, 임무와 세대 보상은 그대로예요.</p>'+
    '<p class="ny-risk"><b>복주머니 강화</b><br>성공할 때마다 사냥 골드 배율이 한 단계 올라요. 최대 HP 감소는 그대로예요. 실패해도 복주머니는 남고 <strong>강화 단계만 +0</strong>이 돼요. 첫 강화부터 보호 부적을 쓸 수 없고 가호로 성공률이 오르지 않아요.</p></div>'+
    '<table><caption>한 번에 드는 골드와 사냥 골드 배율</caption><thead><tr><th>단계</th><th>성공률</th><th>비용</th><th>일반</th><th>真</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>','modal sr-pop ny-info');
  o.querySelectorAll('.ny-gifts canvas').forEach(function(cv,i){P.art(cv.getContext('2d'),0,0,64,i===1);});
  if(P.actions)P.actions(o);
}
document.addEventListener('click',function(e){if(e.target.closest('[data-bellnotice]'))notice();});
})(globalThis.DS);
