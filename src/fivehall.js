// 전설의 전당 · 역대 맹주전. 편성은 내 저장에, 공개한 진형은 전당에 따로 남는다.
(function (D) {
'use strict';
var U=D.ui, N=D.fiveNet, ranks=['앞줄','가운데','뒷줄'];
var layouts={auto:[2,0,7,11,13], left:[0,1,5,10,11], wide:[2,4,0,10,14]};
function priority(m){
  var c=m.c;
  if(c.cls==='inf'||c.cls==='pike')return 0;
  if(c.cls==='cav'||c.cls==='fly')return 1;
  if(c.cls==='mon')return 4;
  return c.r1<=2?2:3;
}
function label(m) { return m.g+'대 '+m.c.name; }
function face(m,n) { return D.hallSpr(D.hallChampRow('fv',m.c),n); }
function button(k,t,gold,off) {
  return '<button class="btn small'+(gold?' gold':'')+'" data-fv="'+k+'"'+(off?' disabled':'')+'>'+t+'</button>';
}
function entry(s) {
  var size=s.five && Array.isArray(s.five.team)?s.five.team.length:0;
  return '<button data-hl="five" class="fv-entry"><i aria-hidden="true"></i><b>역대 맹주전</b><span>'+
    (size?'내 진형 '+size+'/5':'5 대 5 · 진형 짜기')+'  〉</span></button>';
}
// 체험 진형은 실제 명단과 따로 만든다. 기록, 공개, 초대에는 쓰지 않는다.
var drills=[
  {name:'돌격대',plan:3,hint:'양쪽 끝에서 빠르게 파고들어요. 뒷줄을 지켜 보세요.',jobs:['cav','fly','mar','inf','arc'],slots:[0,4,7,6,13],pick:.25,seed:812},
  {name:'수비대',plan:2,hint:'가운데 길을 지켜요. 한쪽에 힘을 모아 보세요.',jobs:['pike','cle','inf','mon','sha'],slots:[2,12,1,3,11],pick:.44,seed:917},
  {name:'포격대',plan:4,hint:'멀리서 여러 명을 노려요. 간격을 벌려 보세요.',jobs:['mag','inf','arc','pike','sha'],slots:[12,0,14,4,10],pick:.62,seed:1016}
];
function sample(d) {
  return d.jobs.map(function (k,i) {
    var s=D.newSave('연습',k);
    D.wiStart(s,k,function(){return d.pick;});
    var h=s.chars[s.hero]; h.L=h.ps.L=80; D.stdGear(h,8);
    return {g:i+1,p:d.slots[i],c:D.hallSnap(s,'h')};
  });
}
// 상대도 자기 쪽 아래에서 출발하므로 앞뒤와 좌우를 함께 돌린다.
function enemyCell(p){return (3-Math.floor(p/5))+' / '+(5-p%5);}
function mini(team) {
  return team.map(function(m){
    return '<span title="'+U.esc(label(m))+'" style="grid-area:'+enemyCell(m.p)+'">'+
      face(m,2)+'<small>'+m.g+'대</small></span>';
  }).join('');
}
function open() {
  var s=D.G.save, book=D.fiveBook(s), trial=!book.length, team=trial?sample({jobs:['inf','cav','arc','mag','cle'],slots:[1,3,5,12,9],pick:.13}):D.fiveTeam(s);
  if (trial) book=team.slice();
  var openingLabel='첫 4초 위치와 피해 보기';
  var choice=0, plans=['','자동 방어','패링','돌파','엇박 돌파'];
  var drill=0, tactical=false, wins=[[],[]], cleared=wins[0], opponentsByDrill=[], rematch=null, lastDrill=null;
  var selected=0, tab='place', progress=false, writing=false, message='', list=N.rows(), loaded=false, show=12;
  var box=U.overlay('<header class="sr-head"><b>역대 맹주전</b><span></span><button data-close aria-label="닫기">×</button></header>'+
    '<nav><button data-fv="place">내 진형</button><button data-fv="find">상대 찾기</button></nav>'+
    '<div class="sr-scroll"></div><footer></footer>', 'modal sr-pop fv-home');
  var body=box.querySelector('.sr-scroll'), foot=box.querySelector('footer');
  function current(g) { return team.find(function(m){return m.g===g;}); }
  function at(p) { return team.find(function(m){return m.p===p;}); }
  function record(g) { return book.find(function(m){return m.g===g;}); }
  function mine() { return list.find(function(r){return r.id===D.hallMe();}); }
  function plan(){var row=mine();return choice || (row && row.plan) || 1;}
  function same(row) {
    return !trial && row && row.plan===plan() && row.team.length===team.length && row.team.every(function(m) {
      var x=current(m.g); return x && x.p===m.p && JSON.stringify(x.c)===JSON.stringify(m.c);
    });
  }
  function keep(next,top,focus) {
    if (!trial) {
      if (!D.fiveSet(s,next.map(function(m){return {g:m.g,p:m.p};}))) { U.toast('다른 대의 맹주를 골라 주세요.'); return; }
      U.persist();
    }
    if(team.length!==next.length)lastDrill=null;
    team=next; selected=focus || 0; message=''; U.A('tap'); draw(top);
  }
  function place(p) {
    var a=record(selected), b=at(p), old=current(selected);
    if (!a) {
      if (b) selected=b.g;
      else { U.toast('먼저 아래에서 맹주를 골라 주세요.'); return; }
      draw(); return;
    }
    if (b && b.g===selected) { selected=0; draw(); return; }
    if (!b && !old && team.length===5) { U.toast('교체할 맹주를 눌러 주세요.'); return; }
    var next=team.filter(function(m){return m!==old && m!==b;});
    if (old && b) next.push({g:b.g,p:old.p,c:b.c});
    next.push({g:a.g,p:p,c:a.c});
    keep(next.sort(function(a,b){return a.p-b.p;}));
  }
  // 미리 볼 때는 이미 그려 둔 얼굴만 옮긴다. 손을 놓을 때만 누르기와 같은 place를 거친다.
  var drag=null, skipClick=false;
  function swapFaces(a,b) {
    var nodes=Array.from(a.childNodes), occupied=b.classList.contains('fv-taken');
    a.replaceChildren.apply(a,Array.from(b.childNodes));
    b.replaceChildren.apply(b,nodes);
    b.classList.toggle('fv-taken',a.classList.contains('fv-taken'));
    a.classList.toggle('fv-taken',occupied);
  }
  function undoPreview(d){
    if(!d.to)return;
    swapFaces(d.from,d.to);
    d.to.classList.remove('fv-drop');
  }
  function cancelDrag(){
    if(!drag)return;
    var d=drag;
    drag=null;
    undoPreview(d);
    if(d.active){
      d.from.classList.remove('fv-origin');
      d.from.parentNode.classList.remove('fv-drag');
      d.note.textContent=d.original;
      if(d.map)d.map.innerHTML=d.scout;
    }
    d.pick.removeAttribute('data-drag');
    window.removeEventListener('resize',cancelDrag);
    window.removeEventListener('blur',cancelDrag);
  }
  box.addEventListener('pointerdown',function(e){
    if(!e.isPrimary || e.button!==0 || drag)return;
    skipClick=false;
    var from=e.target.closest('button[data-slot].fv-taken');
    if(!from || !from.setPointerCapture || writing || s!==D.G.save)return;
    from.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:from,who:at(+from.dataset.slot),pick:body.querySelector('.fv-pick')};
    window.addEventListener('resize',cancelDrag);
    window.addEventListener('blur',cancelDrag);
  });
  function hover(e){
    var d=drag;
    if(!d || d.id!==e.pointerId)return;
    if(!d.active){
      if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)return;
      d.active=skipClick=true;
      d.from.classList.add('fv-origin');
      d.from.parentNode.classList.add('fv-drag');
      d.note=foot.querySelector('small');
      d.original=d.note.textContent;
      d.note.textContent='놓으면 배치 · 판 밖에 놓으면 취소';
      // 빈칸을 지나갈 때마다 판을 그리면 손가락 아래의 칸도 움직인다. 처음에 한 번만 바꾼다.
      d.map=body.querySelector('.fv-history');
      if(d.map){
        d.scout=d.map.innerHTML;
        d.map.innerHTML=scout(lastMatch(),d.who.g);
      }
    }
    var el=document.elementFromPoint(e.clientX,e.clientY);
    var to=el && el.closest('button[data-slot]');
    if(to===d.from || !body.contains(to))to=null;
    if(d.to===to)return;
    undoPreview(d);
    d.to=to;
    var hint='원래 자리 · 이동 취소';
    if(to){
      var p=+to.dataset.slot, other=at(p);
      swapFaces(d.from,to);
      to.classList.add('fv-drop');
      hint=d.who.g+'대 '+D.CLASSES[d.who.c.cls].name+'  →  '+spot(p)+(other?' · '+other.g+'대와 교환':'');
    }
    d.pick.setAttribute('data-drag',hint);
  }
  body.addEventListener('pointermove',hover);
  body.addEventListener('pointerup',function(e){
    if(!drag || drag.id!==e.pointerId)return;
    hover(e);
    var d=drag;
    cancelDrag();
    if(d.to && !writing && s===D.G.save){
      selected=d.who.g;
      place(+d.to.dataset.slot);
    }
  });
  body.addEventListener('lostpointercapture',function(e){
    if(drag && drag.id===e.pointerId)cancelDrag();
  });
  body.addEventListener('pointercancel',cancelDrag);
  function rules() {
    return '<details class="fv-rule"><summary>대전 규칙과 지휘</summary>'+
      '<p>세 다리를 사이에 두고 양쪽이 마주 봐요. 이동과 기술은 자동이에요. 낮은 레벨은 기본 능력을 보정하고 11단의 피해는 조정해요. 배운 기술과 장비는 그대로예요.</p>'+
      '<p>추천은 앞뒤로 나눠 서고, 집중은 왼쪽 길을 함께 밀어요. 분산은 양옆으로 간격을 벌려요. 이 세 배치는 빈자리도 채워요. 좌우 반전은 지금 선 맹주만 같은 줄에서 왼쪽과 오른쪽을 바꿔요. 한 번 더 누르면 돌아와요.</p>'+
      '<p>첫 지휘는 4초, 그 뒤로는 10초마다 적용해요. 바늘이 왼쪽에서 금빛 칸에 들어올 때 지휘를 고르세요. 2.5초 동안 패링은 우리 맹주가 직접 맞는 피해를 70% 줄여요. 돌파는 우리 맹주가 상대 맹주를 직접 때릴 때 피해를 80% 늘려요. 엇박 돌파는 처음 2.5초를 막지 않고 기다린 뒤 돌파해요. 상대의 패링이 끝날 때를 노려 보세요.</p>'+
      '<p>진 판과 같은 배치로 다시 도전하면 지휘 버튼 위에 지난 판 맹주끼리 주고받은 피해가 떠요. 직후에 많이 맞았다면 패링, 많이 때렸다면 돌파, 그 다음에 많이 때렸다면 엇박 돌파를 노려 보세요. 지휘를 바꾸면 그 뒤의 수치는 숨겨요.</p>'+
      '<p>지휘 직전 내 맹주 위에 ‘3명 집중’이 뜨면 최근 1초 동안 상대 맹주 세 명에게 맞았다는 뜻이에요. 상대 아래에 ‘3명 협공’이 뜨면 우리 맹주 세 명이 그 상대를 때린 거예요. 얇은 노란 줄은 필살기 준비 정도예요. 지휘 직전에 85% 이상 찬 맹주에게 금빛 별이 떠요. 패링과 돌파가 이어지는 동안 가장 많이 막거나 추가 피해를 가장 많이 준 맹주에게 그 수치가 떠요. 한쪽에 맹주가 한 명만 남으면 얼굴 옆에 체력과 필살기 준비 정도가 숫자로 나와요.</p>'+
      '<p>푸른 칸이나 자동 방어는 3.5초 안에 맞는 첫 한 방을 35% 줄여요. 너무 일찍 누르거나 늦으면 실패해요.</p>'+
      '<p>연습전과 등록전에서 지면 먼저 쓰러진 맹주가 지휘 직후 2.5초 동안 가장 크게 다친 때를 짚어 줘요. 두 번 이상 맞아 최대 체력의 10% 이상을 잃었을 때만 나와요. 상대의 출발 칸에는 그때 각 맹주가 직접 준 피해가 나와요. 맹주를 누르거나 끌면 지난 판 첫 4초 동안 누구에게 얼마나 맞았는지 보여요. 작은 지도는 4초에 그 맹주를 중심으로 본 모습이에요. 십자 안의 세모는 바로 붙은 적이고 네모는 아군이에요. 한 명만 옮겨 다시 싸우면 위치와 포위가 어떻게 바뀌었는지, 처음에 주고받은 피해가 얼마인지 비교할 수 있어요. 같은 맹주들의 자리를 바꾸고 지면 결과에서 직전 배치를 다시 불러올 수 있어요. 먼저 쓰러진 맹주의 이름을 누르면 첫 4초와 고비를 번갈아 볼 수 있어요. 먼저 쓰러진 맹주가 크게 다친 시각이 다가오면 얼굴에 금빛 테가 생겨요. 지난 판 마지막 지휘 때 한 명씩 남았다면 같은 시각에 같은 둘이 남았을 때 지난 지휘와 상대가 끝까지 남긴 체력을 보여 줘요.</p>'+
      '<p>양쪽의 공격 피해는 '+D.FIVE_BATTLE.heat+'초마다 2배, 3배로 커져요. 다음 배율과 남은 시간은 화면 위에서 확인하세요. 상대를 모두 쓰러뜨리면 승리해요. 90초가 지나면 살아남은 맹주 수, 남은 체력 비율의 합 순으로 겨뤄요. 개인전 점수와 본편은 그대로예요.</p></details>';
  }
  // 결과에서 이전 배치를 고른 경우만 기준을 바꾼다. 일반 출전은 직전 판과 비교한다.
  function latest(){return rematch?rematch.last:lastDrill;}
  function lastMatch(){
    var last=latest();
    return last && last.reselect?last.lineup.base:last;
  }
  function restored(){
    var last=latest();
    return last && last.reselect?last.lineup.from:'';
  }
  function moves(){return D.fiveMoves(lastMatch(),team) || [];}
  function mirrored(){
    return team.map(function(m){return {g:m.g,c:m.c,p:D.fiveFlipSlot(m.p)};});
  }
  function drillPlan(d){return tactical?d.plan:1;}
  function activeDrill(i){return drill===i && (!rematch || !!rematch.practice);}
  // 320폭에서 두 자리 대수와 병과를 한 칸에 넣는다. 세 자리부터는 대수만 보인다.
  function tight(g,job){return g>=10000 || (job && g>=10 && g<100)?' data-tight':'';}
  function preview(){
    if(!team.length)return '<div>▲ 상대 진영</div>';
    var d=drills[drill], foe=rematch?rematch.team:!d && mirrored();
    var title=rematch?(rematch.practice?'이전 진형':'등록 상대'):d?d.name:'맞은편 진형';
    var order=rematch?rematch.plan:d?drillPlan(d):plan();
    // 연습 상대는 첫 출전 전까지 모의 저장 없이 표시한다.
    function cell(p,g,job){
      var text=g+'대 '+D.CLASSES[job].name;
      return '<span style="grid-area:'+enemyCell(p)+'" aria-label="'+text+'"'+tight(g,true)+'>'+(g<100?text:g+'대')+'</span>';
    }
    var cells=foe?foe.map(function(m){return cell(m.p,m.g,m.c.cls);}):
      d.slots.slice(0,team.length).map(function(p,i){return cell(p,i+1,d.jobs[i]);});
    return '<div class="fv-preview">'+title+' · 4초 '+plans[order]+'</div>'+
      '<small>상대</small><div class="fv-scout">'+cells.join('')+'</div>';
  }
  function compact(hit){
    return hit>=100000?(hit/10000).toFixed(hit>=1000000?0:1)+'만':Math.round(hit).toLocaleString('ko-KR');
  }
  function scout(last,g){
    var foe=rematch?rematch.team:opponentsByDrill[drill].slice(0,team.length);
    var striker=foe.find(function(m){return m.g===last.attacker;}), loss=last.loss, peak=last.peak;
    var title=striker?'우리 '+last.focus+'대에 결정타 · 상대 '+striker.g+'대 '+U.esc(D.CLASSES[striker.c.cls].name):'우리 '+last.focus+'대 탈락';
    if(loss)title+='<br>'+loss.site+' · 탈락 전 '+D.FIVE_BATTLE.rally/20+'초간 준 피해';
    if(peak)title+='<br>'+peak.sec+'초 지휘 뒤 '+D.FIVE_BATTLE.rally/20+'초간 맹주별 피해';
    var detail=peak || loss;
    if(!last.focus)title='지난 판 첫 4초<br>맹주를 고르면 받은 피해가 보여요.';
    if(g){
      detail=D.fiveOpening(last.opening,g);
      striker=null;
      title=(last===latest()?'지난 판':'교환 전')+' 첫 4초 · 우리 '+g+'대<br>'+(detail.count?detail.count+'명에게 '+compact(detail.received)+' 받음':'받은 피해 없음')+' · '+(detail.dealt?compact(detail.dealt)+' 줌':'준 피해 없음');
    }
    var head='<div class="fv-strike">'+title+'</div>';
    var spot=g && D.fiveCloseup(last.opening,g);
    return (spot?'<div class="fv-glance">'+spot+head+'</div>':head)+
      '<small>상대</small><div class="fv-scout fv-hits'+(g?' fv-start':'')+'">'+foe.map(function(m){
        var hit=detail && detail.by[m.g], label='';
        if(hit){
          var amount=Math.round(hit).toLocaleString('ko-KR');
          label=' data-hit="'+compact(hit)+'" aria-label="'+m.g+'대 피해 '+amount+'"';
        }
        return '<span style="grid-area:'+enemyCell(m.p)+'"'+(m===striker?' class="fv-finisher"':'')+tight(m.g)+label+'>'+m.g+'대</span>';
      }).join('')+'</div>';
  }
  function opponentView(last){
    if(!last)return preview();
    var g=selected!==last.focus && current(selected)?selected:last.shift || 0;
    return '<section class="fv-history">'+scout(last,g)+'</section>';
  }
  function spot(p){return ranks[Math.floor(p/5)]+' '+(p%5+1)+'칸';}
  function grid() {
    var last=lastMatch(), diff=D.fiveMoves(last,team), moved=diff || [], flip=D.fiveFlipLabel(moved,team);
    var history=diff && (last.lost || last.shift) && last.opening && last;
    var canFlip=team.some(function(m){return m.p%5!==2;});
    var h='<div class="fv-line fv-arrange"><b>'+(trial?'체험 진형':'출전 맹주')+' <em>'+team.length+' / 5</em></b>'+
      '<div class="fv-layout">'+button('auto','추천')+button('left','집중')+button('wide','분산')+
      button('mirror','좌우 반전',false,writing || !canFlip)+'</div></div><div class="fv-board">'+opponentView(history);
    for(var i=0;i<15;i++){
      if(i%5===0) h+='<small>'+ranks[i/5]+'</small>';
      var m=at(i), old=moved.find(function(x){return x.from===i;});
      var desc=spot(i)+' '+(m?label(m):'빈 자리')+(old?', 지난 판 '+old.g+'대 자리':'');
      h+='<button data-slot="'+i+'" aria-label="'+U.esc(desc)+'"'+(old?' data-was="'+old.g+'"':'')+
        (m?' class="fv-taken" aria-pressed="'+(selected===m.g)+'"':'')+'>'+
        (m?face(m,2)+'<small'+tight(m.g)+'>'+m.g+'대</small>':old?'<span'+tight(old.g)+'>이전<br>'+old.g+'대</span>':'+')+'</button>';
    }
    var pick=record(selected), move=moved[0];
    var change=flip || move && (moved.length===1?move.g+'대 · '+spot(move.from)+' → '+spot(move.to):moved.length+'명의 자리를 바꿨어요.');
    var repeat=D.fiveShift(last,diff), back=diff && restored();
    if(repeat)change=repeat.length===2?repeat[0]+'대 ↔ '+repeat[1]+'대':move.g+'대 · '+spot(move.to);
    var who=pick?'<b>'+U.esc(label(pick))+' · '+D.CLASSES[pick.c.cls].name+'</b>':'';
    if(history && history.focus===selected && pick && (history.loss || history.peak))
      who='<button type="button" data-fv="period">'+who+'<span>'+openingLabel+'</span></button>';
    h+='</div><div class="fv-line fv-pick'+(move || pick?'':' fv-tip')+'">'+(pick?who+
      (current(selected)?button('out','편성에서 빼기'):'<span>'+(team.length===5?'교체할 자리 선택':'자리를 골라 주세요')+'</span>'):
      move?(repeat?'<button type="button" data-fv="repeat"><b>'+change+'</b><span>'+(back || '지난')+' 지휘로 재대결 〉</span></button>':
        '<span>'+change+'</span>')+button('restore','이전 배치',false,writing):
      back?'<span>'+back+' · '+last.focus+'대를 눌러 옮기세요.</span>'+button('restore','직전 배치',false,writing):
      '<span>맹주를 끌거나, 맹주와 옮길 칸을 차례로 누르세요.</span>')+'</div>';
    var d=drills[drill], pinned=rematch && rematch.practice;
    h+='<div class="fv-drills"><b>연습 상대</b><small>5 대 5 승리 '+cleared.filter(Boolean).length+' / 3</small><div>'+
      drills.map(function(r,i){
        return '<button data-drill="'+i+'" aria-pressed="'+activeDrill(i)+'">'+r.name+(cleared[i]?' ✓':'')+'</button>';
      }).join('')+(trial?'':'<button data-drill="-1" aria-pressed="'+activeDrill(-1)+'">내 진형</button>');
    if(d)h+='<button class="fv-tactical" data-fv="tactics" aria-pressed="'+tactical+'">'+
      '<b>지휘 '+(tactical?'켬':'끔')+'</b><span>'+plans[d.plan]+'</span></button>';
    var tip=d?d.hint+'<br>상대 지휘를 켜면 4초부터 20초마다 '+plans[d.plan]+'해요.':
      pinned?'같은 상대는 첫 판의 배치와 작전을 유지해요. 새 연습은 지금 배치로 시작해요.':
      '내 진형과 마주 보고 겨뤄요. 결과에서 진형을 고치면 같은 상대와 다시 겨룰 수 있어요.';
    h+='</div><p>'+tip+'</p></div>';
    if(!trial){
      h+='<div class="fv-drills"><b>등록전 작전</b><small>상대가 내 진형에 도전할 때</small><div>'+
        [1,2,3,4].map(function(i){return '<button data-plan="'+i+'" aria-pressed="'+(plan()===i)+'">'+plans[i]+'</button>';}).join('')+
        '</div><p>'+(plan()===1?'첫 한 방을 줄여요. 10초마다 다시 준비해요.':'4초부터 20초마다 '+plans[plan()]+'해요. 그사이에는 자동으로 막아요.')+'</p></div>';
    }
    h+='<div class="fv-rule">'+(trial?'마지막 물결을 마치고 다음 대로 넘어가면 최종 맹주가 남아요.':'한 대에 한 명씩, 최대 다섯 명까지 출전해요. 편성은 바로 저장돼요.')+'</div>';
    h+=rules()+'<div class="fv-list">';
    book.slice(0,show).forEach(function(m){
      var row=D.hallChampRow('fv',m.c), pos=current(m.g);
      h+='<button data-gen="'+m.g+'" aria-pressed="'+(selected===m.g)+'">'+face(m,2)+
        '<span><b>'+U.esc(label(m))+'</b><small>'+U.esc(D.CLASSES[row.cls].name)+' · '+D.lvText(row.L)+(m.old?' · 옛 기록':'')+'</small></span>'+
        '<em>'+(pos?ranks[Math.floor(pos.p/5)]:'대기')+'</em></button>';
    });
    return h+'</div>'+(show<book.length?button('more','이전 맹주 더 보기'):'')+
      (book.some(function(m){return m.old;})?'<p class="fv-rule">옛 기록은 당시 신원이 확인된 맹주를 병과 기본 능력으로 복원했어요.</p>':'');
  }
  var rivals=[];
  function opponents() {
    var h='<div class="fv-line"><b>전당에 등록한 진형</b>'+button('refresh',progress?'확인 중':'새로고침',false,progress)+'</div>';
    h+='<p class="fv-rule">등록전에서는 상대가 정한 작전을 보고 맞서세요. 실시간은 상대가 수락하면 서로의 현재 편성으로 싸워요. 접속 중인 상대에게 신청해 보세요.</p>';
    rivals=list.filter(function(r){return r.id!==D.hallMe();}).sort(function(a,b){
      return Math.abs(team.length-a.team.length)-Math.abs(team.length-b.team.length);
    });
    if(!rivals.length) h+='<div class="fv-blank">'+(progress?'진형을 찾고 있어요.':!N.ready()?'온라인 연결 뒤에 상대를 찾을 수 있어요.':'아직 다른 진형이 보이지 않아요.')+'</div>';
    rivals.slice(0,show).forEach(function(r,i){
      var here=D.liveOnline(r.id)||(D.Online&&D.Online.onlineSet&&D.Online.onlineSet().ids[r.id]);
      h+='<article><div class="fv-line"><b>'+U.esc(r.name)+'</b><strong>'+(here?'접속 중 · ':'')+r.team.length+'명</strong></div><div class="fv-plan">등록전 · '+plans[r.plan]+(r.plan>1?' (4초부터 20초마다)':'')+'</div><div class="fv-mini">'+mini(r.team)+'</div>'+
        '<div>'+button('live-'+i,'실시간 신청',false,trial||!team.length||!D.liveReady())+
        button('vs-'+i,team.length+' 대 '+r.team.length+' 도전',true,trial||!team.length)+'</div></article>';
    });
    if (show<rivals.length) h+=button('more','더 보기');
    return h;
  }
  function draw(top) {
    cancelDrag();
    if (!box.isConnected) return;
    var scroll=body.scrollTop, placing=tab==='place', row=mine(), registered=same(row);
    box.querySelector('.sr-head span').textContent=trial?'연습용':registered?'등록됨':row?'공개 진형과 다름':'미등록';
    box.querySelectorAll('nav button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.fv===tab);});
    body.innerHTML=placing?grid():opponents(); U.hydrate(body);
    var nothing=trial||!team.length, retry=placing && rematch;
    var hint=message || (!placing && (trial||!team.length)?'내 진형에 실제 맹주를 배치한 뒤 도전해 주세요.':trial?'체험 진형은 공개할 수 없어요.':!N.ready()?'기기에 저장돼요. 온라인에서 등록할 수 있어요.':
      !team.length?'출전할 맹주를 골라 주세요.':registered?'다른 사람도 이 진형에 도전할 수 있어요.':'등록하면 맹주의 모습과 장비, 능력, 배치와 작전을 공개해요.');
    if(lastDrill && placing)hint=drills[drill].name+' · 연습전에서 지난 판과 비교해 보세요.';
    if(retry)hint=retry.practice?'같은 상대 · 첫 배치와 '+plans[retry.plan]+' 유지':retry.foe+' · '+plans[retry.plan]+' 상대 재도전';
    if(placing && !selected && D.fiveShift(lastMatch(),moves()))
      hint='재대결을 누르면 '+(restored() || '지난')+' 지휘를 써요.';
    var last=placing && selected && lastMatch();
    if(last && current(selected)){
      hint=selected+'대 선택 · 칸을 누르거나 다른 맹주를 끌어 보세요.';
      if(selected===last.shift)hint='첫 탈락 '+selected+'대 · 빈칸으로 옮겨 지난 지휘로 겨뤄 보세요.';
      var diff=last.exits && selected===last.focus && D.fiveMoves(last,team);
      if(diff && !diff.length)
        hint=(restored() || '첫 탈락')+' '+selected+'대 · 빈칸으로 옮기거나 동료와 맞바꿔 보세요.';
    }
    foot.innerHTML='<small role="status">'+U.esc(hint)+'</small><div>'+
      button('test',trial?team.length+' 대 '+team.length+' 체험전':retry && retry.practice?'새 연습':'연습전',trial,!team.length)+
      (retry?button('retry',retry.practice?'같은 상대':'다시 도전',true,!team.length):'')+
      (row?button('remove','등록 해제',false,progress):'')+
      (!trial?button('publish',registered?'등록됨':row?'다시 등록':'전당 등록',!retry,progress||registered||nothing||!N.ready()):'')+'</div>';
    body.scrollTop=top?0:scroll;
  }
  function online(action) {
    if (progress || !N.ready()) return;
    progress=true; message=''; draw();
    var read=action==='refresh'; writing=!read;
    (read?N.refresh():N.publish(action==='remove'?[]:team,plan())).then(function() {
      if (s!==D.G.save) return;
      loaded=true; list=N.rows();
      if (!read) {
        message=action==='remove'?'전당에서 내 진형을 내렸어요.':'전당에 진형을 등록했어요.';
        if(action==='publish'){tab='find';show=12;}
      }
    },function(){
      message=read?'등록 명단을 새로 읽지 못했어요.':'등록 변경을 확인하지 못했어요. 새로고침해 주세요.';
    }).then(function(){progress=writing=false;draw(!read);});
  }
  function applyPlaces(places,top,focus){
    keep(places.map(function(m){return {g:m.g,p:m.p,c:current(m.g).c};}).sort(function(a,b){return a.p-b.p;}),top,focus);
  }
  function edit(match,last,places){
    if(s!==D.G.save || !box.isConnected)return;
    rematch=match; tab='place'; message='';
    if(match)lastDrill=null;
    // 이번 패배의 복기를 남겨, 배치를 되돌린 뒤에도 방금 진 자리로 다시 갈 수 있다.
    if(places && !writing && D.fiveMoves({places:places},team)){
      last.reselect=!!last.lineup.base;
      return applyPlaces(places,true,last.reselect?last.lineup.base.focus:0);
    }
    var target=last && (last.focus || last.shift);
    selected=current(target)?target:0;
    draw(true);
  }
  function fight(foe,opt){
    if(opt.repeat && opt.last && opt.last.reselect){
      opt.restored=opt.last.lineup.from;
      opt.last=opt.last.lineup.base;
    }
    D.fiveField(team,foe,opt);
  }
  function practice(repeat){
    var i=drill, d=drills[i], n=team.length;
    // 내 진형의 복사본도 등록전처럼 유지해, 편성이나 작전을 고쳐도 상대는 그대로 둔다.
    if(!d)return challenge({team:mirrored(),foe:'맞은편 진형',plan:plan(),practice:true});
    if(!opponentsByDrill[i])opponentsByDrill[i]=sample(d);
    fight(opponentsByDrill[i].slice(0,n),{foe:d.name,practice:true,plan:drillPlan(d),seed:d.seed,last:lastDrill,repeat:repeat,
      remember:function(last){lastDrill=last;draw();},edit:function(last,seed,places){edit(null,last,places);},
      onWin:function(){
        if(n!==5)return;
        cleared[i]=true;
        var next=drills.findIndex(function(_,j){return !cleared[j];});
        if(next>=0)return function(){lastDrill=null;drill=next;draw();practice();};
      }});
  }
  function challenge(match,repeat){
    fight(match.team,{foe:match.foe,practice:!!match.practice,seed:match.seed,plan:match.plan,last:match.last,repeat:repeat,
      remember:function(last){match.last=last;if(rematch===match)draw();},edit:function(last,seed,places){match.seed=seed;edit(match,last,places);}});
  }
  box.addEventListener('click',function(e) {
    if(drag || (skipClick && e.detail && e.target.closest('[data-slot]')))return;
    var b=e.target.closest('button'); if (!b || b.disabled || s!==D.G.save) return;
    if (writing && (b.dataset.slot!=null || b.dataset.fv==='out'||layouts[b.dataset.fv])) return;
    if (b.dataset.slot!=null) return place(+b.dataset.slot);
    if (b.dataset.gen!=null) { selected=selected===+b.dataset.gen?0:+b.dataset.gen; draw(); body.scrollTop=0; return; }
    if(b.dataset.plan!=null && !trial && !writing){choice=+b.dataset.plan;message='';draw();return;}
    if(b.dataset.drill!=null){
      if(activeDrill(+b.dataset.drill))return;
      drill=+b.dataset.drill;lastDrill=null;rematch=null;selected=0;draw();return;
    }
    var k=b.dataset.fv; if (!k) return;
    if(k==='period'){
      var last=lastMatch(), map=body.querySelector('.fv-history');
      if(!map || !last || selected!==last.focus)return;
      var start=!map.querySelector('.fv-start');
      map.innerHTML=scout(last,start?selected:0);
      b.querySelector('span').textContent=!start?openingLabel:last.peak?last.peak.sec+'초 지휘 뒤 보기':'탈락 직전 보기';
      return;
    }
    if(k===tab)return;
    if(k==='place'||k==='find'){tab=k;lastDrill=null;rematch=null;show=12;selected=0;draw(true);if(k==='find'&&!loaded)online('refresh');return;}
    if(k==='tactics'){
      tactical=!tactical;cleared=wins[+tactical];lastDrill=null;rematch=null;selected=0;draw();return;
    }
    // 추천 배치와 달리 대기자를 채우거나 맹주 순서를 바꾸지 않는다.
    if(k==='mirror' && !writing){
      return keep(team.map(function(m){return {g:m.g,p:D.fiveFlipSlot(m.p),c:m.c};}));
    }
    if(k==='restore' && !writing){
      var prev=latest();
      if(moves().length)return applyPlaces(lastMatch().places);
      if(prev && prev.reselect && D.fiveMoves(prev,team)){prev.reselect=false;return applyPlaces(prev.places);}
    }
    if(k==='more'){show+=12;draw();return;}
    if(layouts[k]){
      var members=team.map(function(m){return record(m.g);});
      book.forEach(function(m){if(members.length<5&&!current(m.g))members.push(m);});
      members.sort(function(a,b){return priority(a)-priority(b)||b.c.r1-a.c.r1||a.g-b.g;});
      keep(members.map(function(m,i){return {g:m.g,c:m.c,p:layouts[k][i]};}));return;
    }
    if(k==='out')return keep(team.filter(function(m){return m.g!==selected;}));
    if(k==='refresh'||k==='publish'||k==='remove')return online(k);
    if(!team.length || D.liveNet.busy())return;
    var why=D.arenaCan();if(why){U.toast(why);return;}
    if(k==='repeat' && !writing && D.fiveShift(lastMatch(),moves()))return rematch?challenge(rematch,true):practice(true);
    if(k==='test'){rematch=null;selected=0;draw();practice();return;}
    if(k==='retry' && rematch)return challenge(rematch);
    var r=rivals[+k.split('-')[1]];
    if(!r||trial)return;
    if(k.startsWith('live-')) D.fiveLive.ask(r,team);
    if(k.startsWith('vs-')) challenge({team:r.team,foe:r.name,plan:r.plan});
  });
  box.onclose=function(){cancelDrag();D.hallRedraw();};
  draw(); if(N.ready()) { D.liveListen(); online('refresh'); }
  return box;
}
D.fiveHall={open:open,entry:entry};
})(DS);
