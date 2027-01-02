// 역대 맹주전 · 전투 상태는 하나만 진행하고 위쪽 진영의 화면 좌표만 돌린다.
(function (D) {
'use strict';
var U=D.ui, opposite=function(s){return s==='ally'?'enemy':'ally';};
function mirror(sim) {
  var m=Object.create(sim), X=sim.w-1, Y=sim.h-1;
  m.byId=Object.create(null); m.units=[];
  function point(p) { return [X-p[0],Y-p[1]]; }
  function flip(e) {
    var r=Object.assign({},e);
    if(typeof e.x==='number') r.x=X-e.x;
    if(typeof e.y==='number') r.y=Y-e.y;
    if(typeof e.tx==='number') r.tx=X-e.tx;
    if(typeof e.ty==='number') r.ty=Y-e.ty;
    if(e.side==='ally'||e.side==='enemy') r.side=opposite(e.side);
    if(Array.isArray(e.from)) r.from=point(e.from);
    if(Array.isArray(e.to)) r.to=point(e.to);
    if(e.tiles) r.tiles=e.tiles.map(point);
    return r;
  }
  function update() {
    m.units.length=sim.units.length;
    sim.units.forEach(function(u,i){
      var v=m.byId[u.id];
      if(!v || Object.getPrototypeOf(v)!==u) v=m.byId[u.id]=Object.create(u);
      v.side=opposite(u.side); v.arSide=v.side==='enemy'?1:0;
      v.x=X-u.x; v.y=Y-u.y; m.units[i]=v;
    });
    m.hz=sim.hz.map(flip);
  }
  m.at=function(x,y){var u=sim.at(X-x,Y-y);return u && m.byId[u.id];};
  update();
  return {scene:m,events:function(es){update();return es.map(flip);}};
}
// 같은 다리의 연타는 새 숫자를 먼저 두고, 앞선 숫자를 두 칸 안에서만 비킨다.
// 대상을 옮겨 보이지 않도록 이미 확보한 자리가 비어 있으면 그대로 위로 흐른다.
function placeNumber(i,p,x,mid,left,right,limit){
  var list=this.floats, base=Math.max(left,Math.min(right,x));
  left=Math.max(left,base-32);right=Math.min(right,base+32);
  var cx=Math.max(left,Math.min(right,x+(p.numSlide||0))), cy=Math.max(limit,mid-(p.numLift||0));
  if(left>right){p.numX=(left+right)/2;p.numY=cy;return;}
  var best=Infinity;
  // 직전 자리부터 위로 반 줄씩 살핀다. 막힌 줄은 양옆으로, 자리가 모자라면 겹치는 면적이 작은 곳으로.
  for(var row=0;row<=6;row++){
    var y=Math.max(limit,cy-row*6);
    for(var k=0;k<=20;k++){
      var dx=(k%2?1:-1)*Math.ceil(k/2)*6, xx=cx+dx;
      if(xx<left || xx>right)continue;
      var cost=Math.abs(dx)+cy-y;
      if(cost>=best)break;
      for(var j=list.length-1;j>i;j--){
        var q=list[j];
        if(!q.numW || q.t>=q.life*.7)continue;
        var h=(p.numH+q.numH)/2-Math.abs(y-q.numY);
        if(h<=0)continue;
        var w=(p.numW+q.numW)/2-Math.abs(xx-q.numX);
        if(w>0)cost+=w*h;
        if(cost>=best)break;
      }
      if(cost<best){
        best=cost;p.numX=xx;p.numY=y;
        if(!cost)return;
      }
    }
    if(y===limit || cy-y>=best)break;
  }
}
function squad(a,team,foe) {
  return '<div class="fv-strip'+(foe?' foe':'')+'">'+a.map(function(u){
    var m=team.find(function(x){return x.g===u.generation;});
    return '<span data-fighter="'+u.id+'" aria-label="'+U.esc(m.g+'대 '+m.c.name)+'">'+
      D.hallSpr(D.hallChampRow(u.id,m.c),2)+'<b>'+m.g+'대</b><strong></strong><small></small><i></i><em></em></span>';
  }).join('')+'</div>';
}
function alive(a){return a.reduce(function(n,u){return n+(!u.dead?1:0);},0);}
// 문구가 뜨는 프레임에만, 아직 절반 이상 보이는 피해 숫자와 살아 있는 맹주의 몸통을 비워 둔다.
// 숫자는 먼저 그린 그대로 둔다. 공통 이름표의 [x,y,너비]에 맹주전에서만 반높이를 붙인다.
function labelSpace(v,boxes){
  var k=v.k, i, heights=boxes.heights=[];
  for(i=0;i<v.floats.length;i++){
    var n=v.floats[i];
    if(!n.numW || n.t<=0 || n.t>n.life*.85)continue;
    heights[boxes.length/3]=n.numH*k/2+1.5;
    boxes.push((n.numX-v.cam.x)*k,(n.numY-v.cam.y)*k,n.numW*k);
  }
  for(i=0;i<v.sim.units.length;i++){
    var u=v.sim.units[i], z=v.vu[u.id];
    if(u.role!=='cmd' || u.dead || !z)continue;
    var pt=v.screenOf(z.x,z.y);
    heights[boxes.length/3]=7*k;
    boxes.push(pt.x,pt.y-4*k,11*k);
  }
}
function placeLabel(boxes,p,x,y,half,tall){
  if(!boxes.heights)labelSpace(this,boxes);
  var left=half+1, right=this.W-left, top=this.inset.top+tall+3;
  var a=Math.max(left,Math.min(right,x+(p.seatX||0)));
  var b=Math.max(top,Math.min(this.H-this.inset.bottom-tall-3,y+(p.seatY||0)));
  var bx=a, by=b, best=Infinity;
  // 지난 자리가 비었으면 즉시 확정. 막히면 반 줄씩 올리며 좌우 장애물 가장자리도 비교한다.
  // 가로로 다른 맹주까지 넘어가지 않도록 같은 거리라면 위를 먼저 쓴다.
  for(var dy=0;dy<best && b-dy>=top && y-b+dy<=96;dy+=6){
    for(var side=-1;side<=1;side+=2){
      var at=a;
      for(var i=0;i<6;i++){
        var cost=dy+Math.abs(at-a)*3;
        if(cost>=best)break;
        var next=at;
        for(var j=0;j<boxes.length;j+=3){
          var dx=boxes[j+2]/2+half+2;
          if(Math.abs(boxes[j]-at)>=dx-.01 || Math.abs(boxes[j+1]-b+dy)>=tall+(boxes.heights[j/3]||11)-.01)continue;
          next=side<0?Math.min(next,boxes[j]-dx):Math.max(next,boxes[j]+dx);
        }
        if(next===at){bx=at;by=b-dy;best=cost;break;}
        if(next<left || next>right || Math.abs(next-x)>108)break;
        at=next;
      }
    }
  }
  p.seatX=bx-x;p.seatY=by-y;
  boxes.heights[boxes.length/3]=tall;
  boxes.push(bx,by,half*2);
  return {x:bx,y:by};
}
function vitality(u){return u.dead?0:Math.max(0,Math.ceil(u.hp*100/u.mhp));}
function standing(line){return line.find(function(u){return !u.dead;});}
function amount(n){return Math.round(n).toLocaleString('ko-KR');}
// 한 틱에 같이 쓰러진 경우 대수순으로 한 명을 첫 탈락자로 지목하지 않는다.
function fallen(line,after) {
  var first;
  line.forEach(function(u){
    if(!u.dead)return;
    var tick=Math.round(u.deadT*20);
    if(tick<=after)return;
    if(!first || tick<first.tick)first={tick:tick,g:u.generation};
    else if(tick===first.tick)first.tie=(first.tie||1)+1;
  });
  return first;
}
var outcomes={ally:'승리',enemy:'패배',draw:'무승부'};
var orders=['실패','한 번 방어','패링','돌파','엇박 돌파'];
function effect(turn,short) {
  if(!turn.grade)return '지휘 실패';
  if(turn.waiting)return short?'엇박 발동 전 종료':'엇박 돌파 · 발동 전 종료';
  var type=short && turn.grade===1?'방어':orders[turn.grade];
  return type+(short && turn.grade>=3?' +':' ')+amount(turn.total)+(turn.grade<3?' 막음':short?'':' 추가 피해');
}
// 앞뒤 줄과 가운데 칸은 유지한다. 실제 배치로 판별해 손으로 바꾼 진형도 똑같이 복기한다.
D.fiveFlipSlot=function(p){return p+4-2*(p%5);};
D.fiveFlipLabel=function(moves,team){
  if(!moves || !moves.length || moves.length!==team.filter(function(m){return m.p%5!==2;}).length)return '';
  return moves.every(function(m){return D.fiveFlipSlot(m.from)===m.to;})?'좌우 반전 · '+moves.length+'명 이동':'';
};
// 같은 맹주끼리만 자리를 비교한다. 출전 순서가 달라도 대수로 짝을 맞춘다.
D.fiveMoves=function(last,team) {
  if(!last || last.places.length!==team.length)return null;
  var moves=[];
  for(var i=0;i<team.length;i++){
    var m=team[i], old=last.places.find(function(x){return x.g===m.g;});
    if(!old)return null;
    if(old.p!==m.p)moves.push({g:m.g,from:old.p,to:m.p});
  }
  return moves;
};
// 같은 다섯 명 중 첫 탈락자만 빈칸으로 이동하거나, 패배 뒤 그 맹주와 동료 한 명을 맞바꾼 경우.
// 공동 탈락이거나 첫 지휘 기록이 없으면 패배 복기에 exits가 없다.
D.fiveShift=function(last,moves){
  if(!last || !moves)return null;
  var first=last.shift || (last.exits && last.focus);
  if(moves.length===1 && moves[0].g===first)return [first];
  if(!last.exits || moves.length!==2)return null;
  var a=moves[0], b=moves[1];
  if(a.to!==b.from || b.to!==a.from || (a.g!==last.focus && b.g!==last.focus))return null;
  return [last.focus,a.g===last.focus?b.g:a.g];
};
// 복기에는 전투 객체와 상대 명단을 보관하지 않는다.
function site(b,u,detail) {
  if(u.y!==10)return u.y>10?'우리 진영':'상대 진영';
  var bank=u.x===6?'가운데':u.x<6?'왼쪽':'오른쪽';
  if(b.rows[u.y][u.x]==='=')return bank+' 다리';
  return detail?bank+' 여울':'여울';
}
// 첫 지휘 바로 전 한 번만, 살아 있는 맹주의 칸만 남긴다. 가운데에서
// 상하좌우 한 칸의 적과 그동안 직접 때린 적은 서로 다를 수 있다.
function openingField(b) {
  var field={}, units=b.A.concat(b.B);
  b.A.forEach(function(u){
    if(u.dead)return;
    var near=0, cells=[];
    units.forEach(function(v){
      var x=v.x-u.x, y=v.y-u.y;
      if(v.dead || u===v || Math.abs(x)>2 || Math.abs(y)>2)return;
      var enemy=v.side!==u.side;
      if(enemy && Math.abs(x)+Math.abs(y)===1)near++;
      cells[(y+2)*5+x+2]=enemy?'foe':'ally';
    });
    field[u.generation]={where:site(b,u,true),near:near,cells:cells};
  });
  return field;
}
D.fiveCloseup=function(opening,g){
  var f=opening.field && opening.field[g], dots='';
  if(!f)return '';
  f.cells.forEach(function(side,i){
    dots+='<path transform="translate('+(3.5+i%5*7)+' '+(3.5+Math.floor(i/5)*7)+')" '+
      (side==='foe'?'fill="#ff9374" d="M0 -3L3 2H-3Z"':'fill="#71eddb" d="M-2 -2h4v4h-4z"')+'/>';
  });
  return '<span class="fv-closeup"><svg viewBox="0 0 35 35" role="img" aria-label="4초 위치, 가운데가 우리 '+g+'대, 네모는 아군, 세모는 상대">'+
    '<path fill="#295058" d="M14 7h7v21h-7zM7 14h21v7H7z"/>'+dots+
    '<path fill="#ffdc83" d="M17.5 14L21 17.5 17.5 21 14 17.5Z"/></svg>'+
    '<span>'+f.where+'<br>'+(f.near?'붙은 적 '+f.near+'명':'붙은 적 없음')+'</span></span>';
};
function review(b,mine,foe,turns,peaks,trace,lastLoss,best) {
  var fall=fallen(mine,0), first=fall && !fall.tie && mine.find(function(u){return u.generation===fall.g;});
  var attacker=first && foe.find(function(u){return u.id===b.defeatedBy[first.id];});
  // 시간 판정으로 지면 쓰러진 맹주가 없어도 앞선 지휘를 바꿔 볼 수 있다.
  var lost=b.win==='enemy', focus=lost && first?first.generation:0;
  // 배치에서 도울 한 사람과 패배 복기의 지휘 예고는 따로 둔다.
  var survivors=alive(mine);
  var shift=best && b.win==='ally' && survivors<=best.length && first?first.generation:0;
  var peak=peaks[focus];
  // 사소한 연타를 결정적인 고비처럼 강조하지 않는다.
  if(peak && peak.damage*10<first.mhp)peak=null;
  // 지휘 직후와 쓰러지기 직전이 겹치지 않을 때만 두 구간을 나란히 복기한다.
  // 진형 수정과 재경기 예고는 기존처럼 한 구간만 쓴다.
  var separate=peak && Math.round(first.deadT*20)>=peak.sec*20+2*D.FIVE_BATTLE.rally;
  var recent=focus && (!peak || separate)?trace.loss(first):null;
  var loss=peak?null:recent;
  if(loss)loss.site=site(b,first);
  var tracked=lastLoss && mine.find(function(u){return u.generation===lastLoss.g;});
  // 소환수는 맹주 수에 들지 않는다. 마지막 지휘 때 양쪽이 한 명씩 남았을 때만 시각을 기억한다.
  var left=alive(foe), end=null;
  if(b.win==='enemy' && left===1){
    var rival=standing(foe), turn=turns[turns.length-1];
    end={g:rival.generation,hp:vitality(rival)};
    if(turn && turn.rival===end.g){
      end.ours=turn.ours;
      end.sec=turn.sec;
      end.grade=turn.grade;
    }
  }
  // 맞바꾸기 전 동료의 탈락 시각도 필요하다. 같은 틱의 공동 탈락은 지목하지 않는다.
  var exits=null, opening=trace.opening();
  if(focus && mine.length===5 && foe.length===5 && turns.length && opening){
    exits={};
    mine.forEach(function(u){exits[u.generation]=u.dead?u.deadT:null;});
  }
  return {lost:lost, exits:exits, shift:shift, together:lost && fall && fall.tie, opening:opening, left:left, end:end, focus:focus, peak:peak, loss:loss, closing:peak && recent, compared:tracked && trace.compare(b.tick,tracked),
    attacker:attacker && attacker.generation, time:first?first.deadT:fall && fall.tick/20, casts:first && b.ults[first.id], outcome:outcomes[b.win], survivors:survivors, seconds:b.t,
    places:mine.map(function(u){return {g:u.generation,p:u.slot};}), turns:turns};
}
function firstChange(now,last) {
  var n=Math.min(last.turns.length,now.turns.length);
  for(var i=0;i<n;i++)if(last.turns[i].grade!==now.turns[i].grade)return i;
  return -1;
}
// 한 갈림길의 네 수만 보관한다. 이후 지휘는 양쪽이 같은 수를 뒀는지 확인할 때만 쓴다.
function compareOrders(now,last,challenge) {
  var old=last.trials, i=firstChange(now,last);
  if(i<0 && old)i=old.index;
  if(i<0 || !now.turns[i])return null;
  for(var j=0;j<=i;j++)if(now.turns[j].foe!==last.turns[j].foe)return null;
  // 다음 판정 전에 끝난 같은 두 맹주의 맞대결은 실제 승자와 잔여 체력으로만 비교한다.
  var a=last.turns[i], b=now.turns[i], duel=!!(a.duel && b.duel);
  if((a.duel || b.duel) && (!duel || a.ours!==b.ours || a.rival!==b.rival))return null;
  // 구출 도전에서는 다음 판정 전 끝난 수도 기록한다. 실제 종료와 중간 판정을 섞지 않는다.
  var finals=!!challenge && !duel;
  var scores=old && old.index===i && old.duel===duel && old.finals===finals?old.scores.slice():[null,null,null,null];
  [last,now].forEach(function(match){
    var t=match.turns[i];
    if(duel){scores[t.grade-1]=t.duel;return;}
    if(!t.grade || (!t.score && !finals))return;
    var follow=[];
    for(var k=i+1;k<match.turns.length;k++){
      var next=match.turns[k];
      if(!next.score)break;
      follow.push({grade:next.grade,foe:next.foe,us:next.score.us,them:next.score.them});
      if(!next.grade || !next.foe)break;
    }
    scores[t.grade-1]={us:t.score && t.score.us,them:t.score && t.score.them,follow:follow,
      finish:finals && {outcome:match.outcome,n:match.survivors,seconds:match.seconds}};
  });
  var left=scores.map(function(s,k){return s?'':k===0?'자동 방어':orders[k+1];}).filter(Boolean);
  return {index:i,scores:scores,left:left,duel:duel,finals:finals};
}
// 다음 지휘 직전까지의 생존 수가 모두 같을 때만 더 본다. 중간에 다른 수가 끼면 그 뒤의 차이는 비교하지 않는다.
function trialGap(rows,sec) {
  function differs(s,j){return s.us!==j.us || s.them!==j.them;}
  if(rows.some(function(s){return differs(s,rows[0]);}))return {};
  for(var i=0;i<rows[0].follow.length;i++){
    var group=rows.map(function(s){return s.follow[i];}), at=sec+i*EVERY/20;
    if(!group.every(Boolean))break;
    if(group.some(function(s){return !s.grade || !s.foe;}))return {stop:at+'초 지휘 실패로 이후 비교 제외'};
    if(group.some(function(s){return s.grade!==group[0].grade || s.foe!==group[0].foe;}))
      return {stop:at+'초 지휘가 달라 이후 비교 제외'};
    if(group.some(function(s){return differs(s,group[0]);}))return {gap:i+1};
  }
  return {};
}
function winningTrial(now) {
  if(!now || now.outcome!==outcomes.ally || !now.trials)return null;
  var book=now.trials, t=now.turns[book.index], n=book.left.length;
  return t && t.grade && book.scores[t.grade-1] && n>0 && n<=2?t:null;
}
// 마지막까지 살아남아 이긴 맹주만 기준에 넣는다. 같은 진형으로 결과 화면에서
// 바로 이어 간 동안만 대수 다섯 개 이내를 들고 다닌다. 전투나 복기 전체를 잇지 않는다.
function rescueGoal(now,mine,foe,best) {
  if(!now || mine.length!==5 || foe.length!==5)return null;
  var win=now.outcome===outcomes.ally;
  var current=mine.filter(function(u){return !u.dead;}).map(function(u){return u.generation;});
  var better=win && (!best || current.length>best.length);
  var record=better?current:best;
  // 첫 지휘보다 먼저 쓰러졌으면 이후의 지휘로 그 탈락을 막을 수 없다.
  // 같은 순간에 여럿을 잃었으면 한 사람만 지목하지 않는다. 미기록 수 버튼을 우선한다.
  var turn=win && record.length<5 && !winningTrial(now) && now.turns.find(function(t){
    return t.fall && t.fall.tick===Math.round(now.time*20);
  });
  if(!best && !turn)return null;
  // 정체된 승리에서만 첫 수와 그 갈림길 바로 앞의 두 수를 연다.
  var point=turn || winningTrial(now);
  var earlier=best && !better && point?now.turns.filter(function(t,i){
    return t.sec<point.sec && (!i || point.sec-t.sec<=2*EVERY/20);
  }):[];
  return {best:best,current:current,record:record,better:better,turn:turn,earlier:earlier};
}
function rescueNote(goal,mine,next) {
  if(!goal)return '';
  var t=goal.turn, best=goal.best, n=goal.record.length, text='';
  if(best){
    var title=goal.better?(n===5?'전원 생존 성공':'한 명 더 살리기 성공'):'목표 · '+(n+1)+'명 이상 살려 승리';
    text='<div class="fv-survivors"><b>'+title+'</b><div>종전 최고 '+best.length+'명 → 이번 '+goal.current.length+'명 생존</div>'+
      mine.map(function(u){
        var was=best.indexOf(u.generation)>=0;
        var label=u.dead?'탈락':was?'생존':'구출';
        return '<div'+(!u.dead && !was?' class="fv-saved"':u.dead?' class="fv-fell"':'')+'>'+u.generation+'대<br>'+label+'</div>';
      }).join('')+'</div>';
  }
  // 다음 상대가 없으면 하단의 다시 도전이 곧 첫 수다.
  var keys=goal.earlier.slice(next?0:1);
  if(keys.length)text+='<div class="fv-points"><div><b>앞선 지휘 바꾸기</b>이번 판에 둔 수</div><div>'+
    keys.map(function(turn){
      return '<button type="button" data-return="'+turn.sec+'"><b>'+turn.sec+'초</b><small>'+orders[turn.grade]+'</small></button>';
    }).join('')+'</div></div>';
  if(!t)return text;
  var lost=t.fall.tie?t.fall.tie+'명 동시':t.fall.g+'대';
  return text+'<button type="button" class="fv-rescue" data-rescue><b>한 명 더 살리기</b><strong>'+n+'명 → '+(n+1)+'명 이상</strong>'+
    '<small>첫 탈락 '+lost+' · '+(t.fall.tick/20).toFixed(1)+'초</small><em>'+t.sec+'초 다시 지휘 〉</em></button>';
}
function trialNote(now,next) {
  var book=now.trials;
  if(!book)return '';
  var rows=book.scores.filter(Boolean), t=now.turns[book.index];
  if(rows.length<2 || !t.grade || !book.scores[t.grade-1])return '';
  var timed=!book.duel && rows.every(function(s){return s.us!=null;});
  var sec=t.sec+EVERY/20, view=timed?trialGap(rows,sec):{}, gap=view.gap, trial=winningTrial(now);
  function pair(s){return '<strong>'+s.us+'</strong> : <em>'+s.them+'</em>';}
  function resultCell(s){
    if(!s)return '미기록';
    if(s.finish){
      var f=s.finish, tag=f.outcome===outcomes.ally?'strong':f.outcome===outcomes.enemy?'em':'span';
      var top=timed?pair(gap?s.follow[gap-1]:s):f.seconds.toFixed(1)+'초';
      return top+'<br><'+tag+'>'+f.outcome+' '+f.n+'명</'+tag+'>';
    }
    if(!book.duel)return pair(gap?s.follow[gap-1]:s);
    return s.win?'<strong>우리 '+s.hp+'%</strong>':'<em>상대 '+s.hp+'%</em>';
  }
  var title=book.duel?'<b>'+t.sec+'초 맞대결 · 우리 '+t.ours+'대 : 상대 '+t.rival+'대</b><br>승리한 쪽과 남은 체력':
    '<b>'+t.sec+'초 지휘 → '+sec+'초 생존</b>　'+
    (gap?'모두 '+pair(t.score)+'<br>이후 같은 지휘 · <b>'+(sec+gap*EVERY/20)+'초 생존</b>　':'')+
    '<strong>우리</strong> : <em>상대</em>'+(view.stop?'<br>'+view.stop:'');
  if(book.finals){
    if(!timed)title='<b>'+t.sec+'초 지휘</b> · 각 판 종료 시각';
    title+='<br>각 판 최종 승패 · 우리 생존';
  }
  return '<div class="fv-trials"><div>'+title+'</div>'+
    book.scores.map(function(s,i){
      var current=t.grade===i+1;
      return '<div'+(current?' aria-current="true"':'')+'>'+shortOrder(i+1)+(current?' · 이번':'')+
        '<div>'+resultCell(s)+'</div></div>';
    }).join('')+'</div>'+
    (trial && (next || book.index)?'<button type="button" class="fv-trial" data-trial><b>'+t.sec+'초 다시 지휘</b><span>미기록 · '+book.left.join(' / ')+' 〉</span></button>':'');
}
// 같은 대진에서 실제로 접한 다음 지휘만 되살린다. 양쪽 인원이 함께 늘거나 줄면 우열을 단정하지 않는다.
function earlierPoint(now,last) {
  if(!last || !now.lost)return null;
  var i=firstChange(now,last);
  if(i<0 || !last.turns[i+1])return null;
  var old=last.turns[i], before=old.score, after=now.turns[i+1] && now.turns[i].score;
  if(!before || (after && (before.us<after.us || before.them>after.them ||
    (before.us===after.us && before.them===after.them))))return null;
  return {match:last,order:old,turn:last.turns[i+1],other:after};
}
// 앞뒤 두 판 모두 한 사람에게만 직접 피해를 준 상대를 찾는다.
// 여러 명이 동시에 대상을 바꿨다면 누구 하나를 대표로 꼽지 않는다.
function singleTarget(team,attacker){
  var hit;
  for(var g in team){
    var n=team[g].by[attacker];
    if(!n)continue;
    if(hit)return null;
    hit={g:+g,damage:n};
  }
  return hit;
}
function targetChange(before,after,moved){
  var attackers=Object.assign({},before[moved] && before[moved].by,after[moved] && after[moved].by), change;
  for(var a in attackers){
    var old=singleTarget(before,a), now=singleTarget(after,a);
    if(!old || !now || old.g===now.g)continue;
    if(change)return null;
    change={attacker:a,old:old,now:now};
  }
  return change;
}
// 같은 다섯 자리를 다시 짠 판에서만 첫 지휘 이전을 비교한다. 양 팀에서 변화가 가장 큰 한 명씩.
function openingNote(before,after,moves,pair) {
  if(!before || !after)return '';
  function stat(hit){return hit?Object.keys(hit.by).length+'명 · '+amount(hit.damage):'0명 · 0';}
  // 한 명만 옮겼다면 양쪽 최대 변화와 별도로 그 맹주가 치른 대가도 비교한다.
  var moved=moves.length===1 && moves[0].g;
  var change=moved && targetChange(before.ally,after.ally,moved);
  function line(side,label){
    var a=before[side], b=after[side], gap=0, top;
    Object.keys(Object.assign({},a,b)).forEach(function(g){
      var diff=Math.abs(Math.round(a[g]?a[g].damage:0)-Math.round(b[g]?b[g].damage:0));
      if(diff>gap){gap=diff;top=g;}
    });
    if(!top || (side==='ally' && +top===moved))return '';
    var old=a[top], now=b[top];
    // 교환한 두 맹주의 수치는 위 표에 있다. 새 협공이 붙은 경우에만 풀어 쓴다.
    if(side==='ally' && pair && pair.indexOf(+top)>=0){
      var extra=assist(side,old,now);
      return extra?'<div>우리 '+top+'대'+extra+'</div>':'';
    }
    var summary='<div>'+label+' '+top+'대　'+stat(old)+' → '+stat(now)+'</div>';
    return summary+assist(side,old,now);
  }
  function assist(side,old,now){
    if(!old || !now)return '';
    // 지난 판에 때린 맹주가 모두 그대로고 한 명만 합류한 경우에만 그 몫을 짚는다.
    var joined=Object.keys(now.by).filter(function(g){return !old.by[g];});
    if(joined.length===1 && Object.keys(now.by).length===Object.keys(old.by).length+1){
      var who=side==='ally'?'상대':'우리', g=joined[0];
      if(side==='ally' && change && change.attacker===g)return '';
      return '<small>'+who+' '+g+'대 협공 합류 · '+amount(now.by[g])+' 피해</small>';
    }
    return '';
  }
  var view='', text=line('ally','우리')+line('enemy','상대');
  if(moved){
    var a=D.fiveOpening(before,moved), b=D.fiveOpening(after,moved);
    if(change || a.received!==b.received || a.count!==b.count || a.dealt!==b.dealt)
      text='<div class="fv-moved"><b>옮긴 '+moved+'대</b>　'+stat(before.ally[moved])+' → '+stat(after.ally[moved])+
        '<small>직접 준 피해　'+amount(a.dealt)+' → '+amount(b.dealt)+'</small>'+assist('ally',before.ally[moved],after.ally[moved])+
        (change?'<small class="fv-target">상대 '+change.attacker+'대에게 받은 피해<br>우리 '+change.old.g+'대 '+amount(change.old.damage)+
          ' → '+change.now.g+'대 '+amount(change.now.damage)+'</small>':'')+'</div>'+text;
    // 먼 칸만 달라졌을 때에는 피해 비교를 아래로 밀지 않는다.
    var was=before.field && before.field[moved], now=after.field && after.field[moved];
    if(was && now && (was.where!==now.where || was.near!==now.near))
      view='<div class="fv-positions"><b>'+moved+'대 · '+FIRST/20+'초 위치</b><span>■ 아군　<i>▲ 상대</i></span></div>'+
        '<div class="fv-pair">'+D.fiveCloseup(before,moved)+'→'+D.fiveCloseup(after,moved)+'</div>';
  }
  return view+(text?'<div class="fv-turn fv-opening"><b>첫 '+FIRST/20+'초 · 공격한 맹주 수와 받은 피해</b>'+text+'</div>':'');
}
// 돌아가기 직전의 한 수만 남긴다. 다른 판으로 가거나 같은 지휘를 끝까지 못 본 경우에는 비교하지 않는다.
function branchAt(match,sec) {
  var i=(sec-FIRST/20)/(EVERY/20), t=match.turns[i], prev=match.turns[i-1];
  if(!t || !prev || !prev.score || t.grade<2 || !t.exchange)return null;
  return {sec:sec, grade:t.grade, foe:t.foe, total:t.total, late:t.exchange.late,
    before:prev.grade, us:prev.score.us, them:prev.score.them};
}
function branchNote(last,match){
  var now=last && branchAt(match,last.sec);
  if(!now || now.grade!==last.grade || now.foe!==last.foe || now.before===last.before)return '';
  var sec=now.sec, span=D.FIVE_BATTLE.rally/20;
  function row(t,label){
    return '<div><span>'+label+' '+(sec-EVERY/20)+'초 '+shortOrder(t.before)+'</span><strong>'+t.us+' : '+t.them+'</strong>'+
      '<span>'+amount(t.total)+(t.grade===2?' 막음':' 추가')+'</span></div>';
  }
  return '<div class="fv-branch"><b>같은 '+sec+'초 '+orders[now.grade]+' · 상대 '+orders[now.foe]+'</b>'+
    row(last,'직전')+row(now,'이번')+'<small>'+(sec+span)+'~'+(sec+2*span)+'초 직접 준 피해　'+amount(last.late)+' → '+amount(now.late)+'</small></div>';
}
// 직전 전투와 직전의 다른 진형은 따로 기억한다. 전투나 앞선 복기를 줄줄이 참조하지 않는다.
function otherLineup(last,moves){
  if(!moves.length)return last.lineup;
  var saved={places:last.places,orders:last.outcome===outcomes.ally?last.turns.map(function(t){return t.grade;}):null};
  // 다시 졌다면 이동 전 한 판으로 돌아가 다른 칸도 시험할 수 있다. 과거 복기를 이어 붙이지 않는다.
  if(last.exits && D.fiveShift(last,moves)){
    saved.from=moves.length===1?'이동 전':'교환 전';
    saved.base=Object.assign({},last,{lineup:null,trials:null,reselect:false});
  }
  return saved;
}
function changes(now,last,from) {
  var moves=D.fiveMoves(last,now.places);
  var layout=D.fiveFlipLabel(moves,now.places) ||
    (!moves?'편성 변경':!moves.length?'같은 진형':moves.length===1?moves[0].g+'대 이동':moves.length+'명 이동');
  function title(tail){
    var label='<b>'+(from==='교환 전' || from==='이동 전'?from+' ':'')+last.outcome+' → '+now.outcome+'</b> · '+layout+tail;
    var saved=now.lineup;
    if(!saved)return label;
    var diff=moves.length?moves:D.fiveMoves(saved,now.places), map='';
    for(var i=0;i<15;i++){
      var old=saved.places.find(function(m){return m.p===i;});
      map+='<i'+(old?' class="'+(diff.some(function(m){return m.from===i;})?'moved':'fixed')+'"':'')+'></i>';
    }
    return '<button type="button" class="fv-recall" data-lineup><span>'+label+
      '<strong>'+(saved.base?saved.from+'으로 · '+saved.base.focus+'대 다시 배치':(saved.orders?'이긴':moves.length?'직전':'앞선')+' 배치로 돌아가기')+' 〉</strong></span>'+
      '<span aria-hidden="true">'+map+'</span></button>';
  }
  var opening=moves && moves.length?openingNote(last.opening,now.opening,moves,moves.length===2 && D.fiveShift(last,moves)):'';
  var n=Math.min(last.turns.length,now.turns.length), i=firstChange(now,last);
  if(i>=0){
    var prev=last.turns[i], turn=now.turns[i];
    var before=prev.score, after=turn.score, shift='';
    if(moves && !moves.length && before && after && (before.us!==after.us || before.them!==after.them))
      shift='<br>'+(turn.sec+EVERY/20)+'초 생존　우리 '+before.us+' → '+after.us+'명 · 상대 '+before.them+' → '+after.them+'명';
    var follow=turn.afterFall;
    if(before && after && follow && follow.damage>0){
      var when=(last.focus===follow.g?last.time:follow.tick/20).toFixed(1);
      shift+='<br><b>'+from+' '+when+'초에 쓰러진 '+follow.g+'대</b><br>이번엔 '+when+'~'+(turn.sec+EVERY/20)+'초에 준 피해 '+amount(follow.damage);
    }
    return title('')+opening+'<div class="fv-turn"><b>처음 달라진 지휘 · '+turn.sec+'초</b> · 상대 '+orders[turn.foe]+
      '<br>'+from+'　'+effect(prev)+'<br>이번 판　'+effect(turn)+shift+'</div>';
  }
  if(!n)return title('')+'<br>';
  return title(last.turns.length===now.turns.length?' · 같은 지휘':'<br>'+now.turns[n-1].sec+'초 지휘까지 같음')+(opening||'<br>');
}
function peakNote(hit,direct) {
  var by=hit.by, ids=Object.keys(by), high=0, top, rest=hit.damage;
  ids.forEach(function(g){
    rest-=by[g];
    if(by[g]>high){high=by[g];top=g;}
    else if(by[g]===high)top=null;
  });
  var note=ids.length?'상대 맹주 '+ids.length+'명':'';
  if(direct)note+='에게 직접 받은 피해 '+amount(hit.damage);
  if(top && (!direct || ids.length>1))note+=(direct?'<br>':' · ')+'최다 피해 '+top+'대 '+amount(high);
  if(Math.round(rest)>0)note+=(note?'<br>':'')+'맹주 외 피해 '+amount(rest);
  return note;
}
function finishNote(mine,now,last) {
  var end=now.end, old=last && last.end;
  if(end){
    var same=old && old.g===end.g;
    var hp=same?'체력 '+old.hp+'% → ':'남은 체력 ';
    return '<b>상대 '+end.g+'대 '+hp+end.hp+'%</b>'+
      (end.sec?' <span>· '+end.sec+'초 '+orders[end.grade]+'</span>':'');
  }
  if(old && !now.left){
    var ours=alive(mine)===1 && standing(mine);
    return '<b>상대 '+old.g+'대 '+old.hp+'% → 탈락</b>'+(ours?' · 우리 '+ours.generation+'대 '+vitality(ours)+'%':'');
  }
  return '';
}
// 끝까지 본 두 구간 중, 패링이 풀린 뒤 상대 엇박 때 가장 많이 맞은 한 번만 짚는다.
function counterNote(now) {
  var risk;
  now.turns.forEach(function(t){
    var x=t.exchange;
    if(t.grade===2 && t.foe===4 && x && x.lateReceived &&
      (!risk || x.lateReceived>risk.exchange.lateReceived))risk=t;
  });
  if(!risk)return '';
  var hit=risk.exchange;
  return '<div class="fv-turn fv-counter"><b>'+risk.sec+'초 지휘 · 패링 중 → 상대 엇박 때</b><br>'+
    '맹주에게 받은 피해 · 각 '+D.FIVE_BATTLE.rally/20+'초<br>'+amount(hit.received)+' → '+amount(hit.lateReceived)+'</div>';
}
function reportDiff(b,mine,foe,now,last,from,branch) {
  var text=last?changes(now,last,from):'', prior=last && last.focus && mine.find(function(u){return u.generation===last.focus;});
  if(branch)text+=branchNote(branch,now);
  var finish=finishNote(mine,now,last);
  if(finish)text+='<div>'+finish+'</div>';
  if(prior) {
    // 먼저 표시 단위로 맞춰 두 기록과 차이가 0.1초씩 어긋나지 않게 한다.
    var before=last.time.toFixed(1), after=prior.dead?prior.deadT.toFixed(1):null;
    var delta=prior.dead?+(after-before).toFixed(1):0;
    var result=!prior.dead?'끝까지 생존':!delta?from+'과 같음':Math.abs(delta)+'초 '+(delta>0?'더 버팀':'일찍 탈락');
    text+='<b>'+prior.generation+(prior.dead?'대 생존 시간 · ':'대 생존 · ')+result+'</b><br>'+before+'초 → '+(prior.dead?after+'초':'생존');
    if(prior.ult)text+='　필살기 '+last.casts+'회 → '+b.ults[prior.id]+'회';
    // 지난 결정타를 준 당사자가 이번엔 직접 쓰러진 경우만 짚는다.
    var rival=last.attacker && foe.find(function(u){return u.generation===last.attacker;});
    if(rival && rival.dead && b.defeatedBy[rival.id]===prior.id)
      text+='<br><b>이번엔 우리 '+prior.generation+'대가 상대 '+rival.generation+'대에 결정타</b> · '+rival.deadT.toFixed(1)+'초';
    var turn=last.peak && now.turns.find(function(t){return t.sec===last.peak.sec;});
    if(turn && turn.taken!=null)text+='<br>'+turn.sec+'초 지휘 뒤 '+D.FIVE_BATTLE.rally/20+'초간<br>'+prior.generation+'대 받은 피해 '+
      amount(last.peak.damage)+' → '+amount(turn.taken.damage)+
      '<br>공격한 맹주 '+Object.keys(last.peak.by).length+'명 → '+turn.taken.attackers+'명';
    if(now.compared)text+='<br>'+from+' 탈락 전 '+D.FIVE_BATTLE.rally/20+'초 · 공격한 맹주 '+last.loss.count+'명 → '+now.compared.count+
      '명<br>직접 받은 피해 '+amount(last.loss.damage)+' → '+amount(now.compared.damage);
  }
  var counts=last && (!prior || now.focus) && (!finish || (now.end && last.left!==1));
  if(counts)text+=(prior?'<br>':'')+'상대 생존 · '+last.left+'명 → '+now.left+'명';
  if(now.together)text+=(text?'<br>':'')+now.time.toFixed(1)+'초에 우리 맹주 '+now.together+'명이 함께 쓰러졌어요.';
  var first=now.focus && mine.find(function(u){return u.generation===now.focus;});
  if(first) {
    var line=['앞줄','가운데','뒷줄'][Math.floor(first.slot/5)];
    text+=(prior || counts?'<br>':'')+line+'에서 출발한 '+first.generation+'대가 먼저 쓰러졌어요.'+
      (first.ult && !now.casts?' 필살기를 쓰기 전이에요.':'');
    if(now.attacker)text+='<br>결정타 · 상대 '+now.attacker+'대　'+now.time.toFixed(1)+'초';
    if(now.peak)text+='<div class="fv-turn"><b>'+now.peak.sec+'초 지휘 뒤 '+D.FIVE_BATTLE.rally/20+'초간</b><br>'+
      now.focus+'대 '+now.peak.count+'회 피격 · 받은 피해 '+amount(now.peak.damage)+'<br>'+peakNote(now.peak)+'</div>';
    var closing=now.closing || now.loss;
    if(closing)text+='<div class="fv-turn"><b>'+(now.loss?now.loss.site+' · ':now.time.toFixed(1)+'초 ')+
      '탈락 전 '+D.FIVE_BATTLE.rally/20+'초간</b><br>'+peakNote(closing,true)+'</div>';
  }
  if(now.lost)text+=counterNote(now);
  return text?'<div class="fv-review">'+text+'</div>':'';
}
// 놓친 입력, 마지막 맞대결, 첫 탈락이 있었던 지휘 순으로 한 번만 권한다.
// 4초 지휘는 기존 '다시 도전'과 출발점이 같다.
function retryTurn(now) {
  if(!now || !now.lost)return null;
  return now.turns.find(function(t){return t.miss;}) ||
    now.turns.find(function(t){return t.sec>FIRST/20 && t.ours && now.end && t.sec===now.end.sec;}) ||
    now.turns.find(function(t){return t.sec>FIRST/20 && t.fall && !t.fall.tie;});
}
function offsetText(m) {
  return Math.abs(m.offset)/20+'초 '+(m.offset<0?'빠름':'늦음');
}
function missed(m){return orders[m.order]+' '+offsetText(m);}
// 금빛을 놓쳤을 때도 누른 버튼과 실제 발동한 지휘를 구별한다.
function shortOrder(g){return g===1?'방어':g===4?'엇박':orders[g];}
function orderPair(t) {
  return '<small class="fv-orders"><strong>'+shortOrder(t.grade)+'</strong> : <em>'+shortOrder(t.foe)+'</em></small>';
}
function scorePair(s) {
  return '<small>우리 <strong>'+s.us+'</strong> : 상대 <em>'+s.them+'</em></small>';
}
function retryLine(t,back) {
  if(!t)return '';
  if(t.sec===FIRST/20)return '<div class="fv-slip">4초 지휘 · '+missed(t.miss)+'</div>';
  var why=t.miss?missed(t.miss):t.ours?'마지막 맞대결':t.fall.g+'대 탈락 전';
  var score=back && back.turn.sec===t.sec && back.other;
  return '<button type="button" class="fv-rewind'+(score?' fv-twin':'')+'" data-rewind><b>'+t.sec+'초 다시 지휘</b><span>'+why+'</span>'+
    (score?scorePair(score):'')+orderPair(t)+'</button>';
}
// 지휘 직전 인원은 앞 구간을 끝까지 진행한 기록이다. 4초는 처음부터 다시 도전하면 된다.
// 추천과 나머지 시점을 겹치지 않게 두고, 실제로 입력 기회가 있었던 지휘만 연다.
function returnPoints(now,retry,back) {
  if(!now || !now.lost)return '';
  var keys='';
  now.turns.forEach(function(t,i){
    if(!i || t===retry)return;
    var score=now.turns[i-1].score;
    if(!score)return;
    var twin=back && back.turn.sec===t.sec?' class="fv-twin"':'';
    keys+='<button type="button"'+twin+' data-return="'+t.sec+'" aria-label="'+t.sec+'초 다시 지휘 · 우리 '+score.us+'명 '+orders[t.grade]+', 상대 '+score.them+'명 '+orders[t.foe]+'">'+
      '<b>'+t.sec+'초</b><small><strong>'+score.us+'</strong> : <em>'+score.them+'</em></small>'+orderPair(t)+'</button>';
  });
  return keys?'<div class="fv-points"><div><b>다시 지휘할 때를 고르세요</b><strong>우리</strong> : <em>상대</em></div>'+
    '<div>'+keys+'</div></div>':'';
}
function previousLine(back) {
  if(!back)return '';
  var order=back.order, s=order.score;
  return '<button type="button" data-back class="fv-back"><span>'+back.label+' · '+order.sec+'초 '+orders[order.grade]+
    '</span><b>'+back.turn.sec+'초로 돌아가기</b>'+scorePair(s)+orderPair(back.turn)+'</button>';
}
function finishLine(b,guest) {
  var time=b.t.toFixed(1)+'초';
  if(!b.decision)return '전멸로 종료 · '+time;
  var us=guest?b.decision.enemy:b.decision.ally, them=guest?b.decision.ally:b.decision.enemy;
  var line='시간 종료 · '+time+'<br>생존　우리 '+us.n+'명 : 상대 '+them.n+'명';
  if(us.n!==them.n)return line;
  // 같은 값으로 반올림되는 접전만 판정 단위까지 표시한다.
  var exact=us.hp!==them.hp && Math.round(us.hp/1000)===Math.round(them.hp/1000);
  function pct(hp){return (exact?hp/10000:Math.round(hp/1000)/10)+'%';}
  return line+'<br>체력 비율 합　우리 '+pct(us.hp)+' : 상대 '+pct(them.hp);
}
// 한 사람을 살리고도 팀이 더 많이 쓰러질 수 있다. 이동한 맹주와 팀의 실제 결과를 같이 보여 준다.
function swapNote(last,now,mine,pair,from) {
  function record(opening,g,t){
    var hit=D.fiveOpening(opening,g);
    return '<div>'+hit.count+'명 · '+amount(hit.received)+'<small>'+(t==null?'생존':t.toFixed(1)+'초 탈락')+'</small></div>';
  }
  // 두 판 모두 한 사람만 때린 상대가 교환한 두 사람 사이에서 목표를 바꿨을 때만 표시한다.
  var paths=[[],[]];
  pair.forEach(function(g,i){
    var hit=last.opening.ally[g];
    if(!hit)return;
    Object.keys(hit.by).forEach(function(a){
      var old=singleTarget(last.opening.ally,a), cur=singleTarget(now.opening.ally,a);
      if(old && cur && cur.g===pair[1-i])paths[i].push(a);
    });
  });
  return '<div class="fv-swap"><b>첫 '+FIRST/20+'초 · 공격한 맹주 수와 받은 피해</b>'+
    '<div class="fv-sides"><strong>교환</strong><strong>'+from+'</strong><strong>이번 판</strong>'+
    pair.map(function(g){
      var u=mine.find(function(m){return m.generation===g;});
      return '<b>'+g+'대</b>'+record(last.opening,g,last.exits[g])+record(now.opening,g,u.dead?u.deadT:null);
    }).join('')+'</div>'+paths.map(function(ids,i){
      return ids.length?'<div class="fv-switch">상대 '+ids.join('·')+'대의 공격　우리 '+pair[i]+'대 → '+pair[1-i]+'대</div>':'';
    }).join('')+'</div>';
}
function shiftNote(last,now,mine) {
  var u=mine.find(function(m){return m.generation===last.shift;});
  function when(t){return (Math.round(t*20)/20).toFixed(1)+'초 탈락';}
  return '<div class="fv-shift"><b>'+last.shift+'대　'+when(last.time)+' → '+(u.dead?when(u.deadT):'끝까지 생존')+'</b>'+
    '<div>우리 생존　'+last.survivors+'명 → '+now.survivors+'명'+(now.survivors===5?' · 전원 생존':'')+'</div></div>';
}
function result(b,mine,foe,opt,next,now,retry,back,goal,shifted) {
  var edit=now && (now.focus || now.shift);
  var draw=b.win==='draw', win=b.win===(opt.guest?'enemy':'ally');
  var restart=goal && goal.earlier.length && !next;
  var st=b.stats[opt.guest?'enemy':'ally'];
  function stats(line,title,red) {
    var first=fallen(line,0);
    return '<section'+(red?' class="foe"':'')+'><h4><span>'+U.esc(title)+' · '+alive(line)+'명 생존</span>'+
      (first?'<small>첫 탈락 '+(first.tie?first.tie+'명 동시':first.g+'대')+' · '+(first.tick/20).toFixed(1)+'초</small>':'')+'</h4>'+
      line.map(function(u) {
        return '<div><span>'+u.generation+'대 '+U.esc(u.name)+'</span><b>'+amount(b.dmg[u.id])+'</b>'+
          '<b>'+amount(b.heal[u.id])+'</b><b>'+b.guards[u.id]+'</b></div>';
      }).join('')+'</section>';
  }
  var moved='';
  if(shifted && opt.last.shift)moved=shiftNote(opt.last,now,mine);
  if(shifted && shifted.length===2 && now.opening)moved=swapNote(opt.last,now,mine,shifted,opt.restored||'지난 판');
  U.A(win?'win':'open');
  return '<div class="fv-report"><h2>'+(draw?'무승부':win?'승리':'패배')+'</h2><p>'+
    finishLine(b,opt.guest)+'</p>'+
    '<div class="fv-score"><b>정확한 지휘 '+st.perfect+'회</b><span>막은 피해 '+amount(st.blocked)+'</span><span>추가 피해 '+amount(st.extra)+'</span></div>'+
    moved+rescueNote(goal,mine,next)+(now?trialNote(now,next):'')+retryLine(retry,back)+(opt.guest?'':returnPoints(now,retry,back))+previousLine(back)+(now?reportDiff(b,mine,foe,now,opt.last,opt.restored||'지난 판',opt.branch):'')+
    '<div class="fv-stats"><span>맹주</span><b>피해</b><b>회복</b><b>방어</b></div>'+
    stats(mine,'우리 진형',false)+stats(foe,opt.foe,true)+'</div>'+
    '<footer><button class="btn" data-close>돌아가기</button>'+
    (opt.link?'':'<button class="btn" data-edit>'+(edit?edit+'대 이동':'진형 수정')+'</button><button class="btn gold" data-retry'+(restart?' data-return="'+FIRST/20+'"':'')+'>'+(next?'다음 상대':restart?'4초부터 바꾸기':'다시 도전')+'</button>')+'</footer>';
}
var WINDOW=36, FIRST=80, EVERY=200, PREVIEW=40;
var SAFE=13, END=35, GOLD=8;
// 바늘과 문구, 실제 입력이 같은 틱에 같은 판정을 가리킨다.
function timing(p,zone){
  return p>=zone && p<zone+GOLD?2:p>=SAFE && p<END?1:0;
}
D.fiveField=function(a,b,opt,resume) {
  var guest=opt.guest, link=opt.link, side=guest?'enemy':'ally';
  var team=guest?b:a, moves=!link && D.fiveMoves(opt.last,team), same=moves?opt.last:null;
  var shifted=D.fiveShift(same,moves), repeat=shifted && opt.repeat;
  var sameLayout=same && !moves.length, rematch=sameLayout && same.lost;
  var trial=sameLayout && opt.sameBout && !guest && !!resume && winningTrial(same)===resume;
  var best=sameLayout && opt.sameBout && !guest && opt.best;
  var retryWin=trial || (best && resume && same.outcome===outcomes.ally);
  var replay=rematch || retryWin;
  // 이름이나 배치 순서가 아니라 같은 대진의 모든 맹주와 칸이 맞아야 이긴 판을 짚는다.
  var saved=same && same.lineup;
  var match=saved && saved.orders && D.fiveMoves(saved,team);
  var won=match && !match.length?saved.orders:null;
  // 좌우 반전은 같은 차례의 방어량도 비교한다. 이긴 진형을 복원하면 그 판의 수만 짚는다.
  var sameOrders=sameLayout || (!won && !!D.fiveFlipLabel(moves,team));
  var lastLoss=same && same.loss, trace=D.fiveTrace(side,lastLoss,!!link);
  var seed=opt.seed||1+Math.floor(Math.random()*2147483646), battle=D.fiveBattle(a,b,{seed:seed,trace:trace});
  if(!battle){U.toast('진형을 다시 확인해 주세요.');return null;}
  var mine=guest?battle.B:battle.A, foe=guest?battle.A:battle.B;
  var rev=guest?mirror(battle.sim):null;
  var mode=link?'실시간':opt.practice?'연습전':'등록전';
  var rule=D.FIVE_BATTLE;
  function foeOrder(round){return round%2===0 && opt.plan>1?opt.plan:1;}
  var statusCell='<div><b aria-live="polite"></b><small></small></div>';
  var o=U.overlay('<header class="sr-head"><b><i>'+mode+' </i>'+U.esc(opt.foe)+'</b>'+
    '<small class="fv-heat"><strong></strong><em></em></small><span></span><button data-close aria-label="나가기">×</button></header>'+
    squad(foe,guest?a:b,true)+'<div class="fv-land"><canvas></canvas><strong></strong><small></small></div>'+squad(mine,guest?b:a,false)+
    '<div class="fv-pad"><p aria-live="polite"></p><div class="fv-track"><i><em></em></i></div>'+
    '<div class="fv-clash">'+statusCell+statusCell+'</div>'+
    '<button type="button" data-order="2"><b>패링</b><small>피해 −'+Math.round(100*rule.guard[2])+'%</small></button>'+
    '<button type="button" data-order="3"><b>돌파</b><small>공격 +'+Math.round(100*rule.drive)+'%</small></button>'+
    '<button type="button" data-order="4"><b>엇박 돌파</b><small>2.5초 뒤 돌파</small></button></div>',
    'modal sr-pop fv-fight');
  var cv=o.querySelector('.fv-land canvas'), V=new D.View(cv);
  V.liveDuel=!!link; V.mtag='none'; V.pace=1;
  // 전원이 보여야 하므로 필살기 도중에도 한 사람만 확대하지 않는다.
  V.spotZ=function(){return 1;};
  V.placeNumber=placeNumber;
  V.placeLabel=placeLabel;
  // 한꺼번에 맞는 열 명의 상태 문구가 전장을 덮지 않도록 한다. 기술 외침과 피해·회복 수치는 남긴다.
  var label=V.float;
  V.float=function(x,y,text,color,op){
    if(!op || (!op.num && !op.call && !op.leg && !op.big)){
      var count=0;
      for(var i=this.floats.length-1;i>=0;i--){
        var f=this.floats[i];
        if(f.num || f.call || f.leg || f.big || f.t>=f.life*.8) continue;
        if(++count>5 || (f.text===text && Math.abs(f.x-x*16-8)<36 && Math.abs(f.y-y*16)<46)) return {};
      }
      op=Object.assign({},op,{life:Math.min(.7,op&&op.life||.7)});
    }
    return label.call(this,x,y,text,color,op);
  };
  function size(){
    V.resize();
    V.k=V.k0=V.kb=Math.min(V.W/(V.mw*16),V.H/(V.mh*16));
  }
  var hud=o.querySelector('header span'), banner=o.querySelector('.fv-land strong'), pad=o.querySelector('.fv-pad');
  var heat=o.querySelector('.fv-heat strong'), rise=o.querySelector('.fv-heat em');
  var clockSecond=-1;
  function clock(){
    var sec=Math.floor(battle.tick/20);
    if(clockSecond===sec && !battle.done)return;
    clockSecond=sec;
    var mult=battle.heat(), next=mult*rule.heat, left=next-sec;
    put(heat,'양쪽 피해 '+mult+'배');
    put(rise,!battle.done && next<=battle.max && left<=8?left+'초 뒤 '+(mult+1)+'배':'');
  }
  var note=pad.querySelector('p'), pin=pad.querySelector('em'), keys=pad.querySelectorAll('button');
  var turns=link?null:[], recall='', wonOrder='', hits, peaks={}, from=opt.restored||'지난 판';
  function markedHit(){return hits[marked.u.generation] || {damage:0,by:{}};}
  function settle(){
    // 방어 소진 또는 엇박 발동 후에도 처음 판정된 지휘와 최종 실적을 함께 보관한다.
    if(!turns.length)return;
    var turn=turns[turns.length-1];
    turn.total=previous?previous.total:0;
    // 대기 마지막 틱까지는 추가 피해 0과 아직 발동하지 못한 지휘를 구별한다.
    if(battle.done && previous && battle.tick<=previous.waitUntil)turn.waiting=true;
    turn.exchange=trace.exchange(battle.tick);
    // 다음 지휘 판정까지 진행한 판끼리만 생존 수를 비교한다.
    if(battle.tick===gate)turn.score={us:alive(mine),them:alive(foe)};
    else if(battle.done && !battle.decision && turn.ours && turn.rival && turn.grade && !turn.miss){
      var win=battle.win===side, winner=standing(win?mine:foe);
      if(winner && winner.generation===(win?turn.ours:turn.rival) && !alive(win?foe:mine))
        turn.duel={win:win,hp:vitality(winner)};
    }
    turn.fall=fallen(mine,turn.sec*20);
    // 지난 고비와 같은 구간을 끝까지 본 경우에만 3초간 뜬 수치를 결과에도 남긴다.
    if(peak && turn.sec===peak.sec && D.fiveSawUntil(battle.tick,marked.u,turn.sec*20+rule.rally)){
      var taken=markedHit();
      turn.taken={damage:taken.damage,attackers:Object.keys(taken.by).length};
    }
    // 맹주마다 두 번 이상 맞고 피해가 가장 컸던 지휘 한 번만 추린다.
    Object.keys(hits).forEach(function(gen){
      var hit=hits[gen];
      if(hit.count>=2 && (!peaks[gen] || hit.damage>peaks[gen].damage)){
        hit.sec=turn.sec;
        peaks[gen]=hit;
      }
    });
  }
  var runFrom=0, elapsed=0, gate=FIRST, input=null, at=null, miss=null, zone=22, lastUntil=0, previous=null, reply=null;
  var last, start, raf, wait=false, doneAt=0, finished=false;
  var oursBar=o.querySelector('.fv-strip:not(.foe)'), theirsBar=o.querySelector('.fv-strip.foe');
  var cells=Array.from(o.querySelectorAll('[data-fighter]')).map(function(el){
    return {el:el, life:el.querySelector('strong'), charge:el.querySelector('small'),
      tag:el.querySelector('b'), solo:false, label:el.getAttribute('aria-label'), crowd:0, bar:el.querySelector('i'), power:el.querySelector('em'), u:battle.sim.byId[el.dataset.fighter]};
  });
  // 옮긴 맹주는 협공이 끊겨도 체력을 계속 보여 준다.
  if(shifted)cells.forEach(function(c){
    if(c.u.side!==side || shifted.indexOf(c.u.generation)<0)return;
    c.follow=true;
    c.el.classList.add('fv-follow');
    if(c.u.generation!==shifted[0])c.el.classList.add('fv-partner');
  });
  // 얼굴 테두리 색에 맞춰 발밑에 한 줄과 두 줄을 그린다. 시전 막대 윗줄까지 쓴다.
  if(shifted){
    var unit=V.drawUnit;
    V.drawUnit=function(g,v){
      unit.call(this,g,v);
      if(v.u.side!==side || v.u.role!=='cmd' || v.u.dead || v.gone || v.ds)return;
      var i=shifted.indexOf(v.u.generation);
      if(i<0)return;
      var x=Math.round(v.x*16+8), y=Math.round(v.y*16+12);
      g.save();
      g.fillStyle='#101725';g.fillRect(x-6,y-1,12,4);
      g.fillStyle=i?'#84dfff':'#ffd88a';
      if(i){g.fillRect(x-5,y,4,2);g.fillRect(x+1,y,4,2);}
      else g.fillRect(x-5,y,10,2);
      g.restore();
    };
  }
  var state={battle:battle,view:V,abort:function(){o.close();}};
  o.five=state;
  var peak=same && same.peak, duel=same && same.end;
  var marked=(peak || lastLoss) && cells.find(function(c){return c.u.side===side && c.u.generation===opt.last.focus;});
  var cue=o.querySelector('.fv-land small'), phase=0, outline, risk, past;
  var survivor;
  function pressure(p,ours,theirs){
    var stage=0;
    if(marked && !marked.u.dead && !battle.done){
      var tick=battle.tick-(lastLoss?lastLoss.tick:peak.sec*20);
      stage=lastLoss ? (tick>=0 && tick<60 ? 4 : 0) :
        tick<-(WINDOW+PREVIEW) || tick>=rule.rally+60 ? 0 :
        tick<=0 ? 1 : tick<rule.rally ? 2 : 3;
      // 같은 자리로 돌아왔을 때 직전 판의 집중 공격을 짚되, 지휘 예고가 우선이다.
      if(lastLoss && sameLayout && lastLoss.count>1 && !wait && p<-PREVIEW && tick>-rule.rally && tick<0)stage=8;
    }
    // 진형이나 지휘를 바꿔 다른 맹주가 남은 판에 지난 맞대결을 씌우지 않는다.
    var preview=!stage && !wait && !battle.done && p>=-PREVIEW && p<WINDOW;
    if(preview && duel && duel.sec===gate/20 &&
      ours===1 && theirs===1 && standing(mine).generation===duel.ours && standing(foe).generation===duel.g)stage=5;
    else if(preview && risk && !risk.u.dead)stage=6;
    // 지난 탈락 시각을 실제로 넘긴 맹주만 짚는다. 그 뒤 맹주에게 직접 준 피해만 센다.
    if(!stage && survivor && !battle.done && !wait && !survivor.cell.u.dead && p<-PREVIEW){
      var delta=battle.tick-survivor.hit.tick;
      if(delta>0 && delta<=rule.rally)stage=7;
    }
    if(stage===phase && (stage!==7 || survivor.shown===survivor.hit.damage))return;
    phase=stage;
    var next=stage===7?survivor.cell:stage===6?risk:(stage===8 || stage>0 && stage<5)?marked:null;
    if(outline!==next){
      if(outline)outline.el.classList.remove('fv-mark','fv-safe');
      outline=next;
      if(outline)outline.el.classList.add('fv-mark');
    }
    if(outline)outline.el.classList.toggle('fv-safe',stage===7);
    if(stage===7){
      var hit=survivor.hit;
      survivor.shown=hit.damage;
      put(cue,hit.g+'대가 '+(hit.damage?'더 버티며 '+amount(hit.damage)+' 피해를 줬어요':from+'보다 더 버티고 있어요'));
      return;
    }
    if(!stage)return put(cue,'');
    if(stage===6)return put(cue,from+' 지휘 '+(past.fall.tick-gate)/20+'초 뒤 · 우리 '+past.fall.g+'대 탈락');
    if(stage===5)return put(cue,from+' '+duel.sec+'초 '+orders[duel.grade]+' · 상대 '+duel.g+'대 '+duel.hp+'% 생존');
    var gen=marked.u.generation;
    if(stage===8)return put(cue,from+' '+gen+'대 · '+lastLoss.count+'명에게 '+amount(lastLoss.damage)+' 받음');
    if(stage===4)put(cue,gen+'대 생존 · 공격한 맹주 '+lastLoss.count+'명 → '+trace.compare(battle.tick,marked.u).count+'명');
    else if(stage===1)put(cue,from+' '+peak.sec+'초 지휘 뒤 · '+gen+'대 '+peak.count+'회 피격');
    else if(stage===2)put(cue,gen+'대가 '+from+'에 받은 피해 '+amount(peak.damage));
    else put(cue,gen+'대가 받은 피해 · '+amount(peak.damage)+' → '+amount(markedHit().damage));
  }
  // 같은 대진과 지휘로 돌아온 경우만 세 버튼 위에 지난 판의 두 구간을 맞춘다.
  var ledger, openingTitle='', intro='';
  function rewindTitle(){
    banner.classList.add('fv-resume');
    var i=(gate-FIRST)/EVERY, prev=same.turns[i-1], score=prev && prev.score;
    var book=same.trials;
    intro=(opt.restored?from+' ':'')+resume.sec+'초 지휘 전 · '+battle.tick/20+'초부터';
    if(score){
      openingTitle=score.us+' : '+score.them+' · ';
      intro+='\n'+from+' '+resume.sec+'초 판정 때　우리 '+score.us+' : 상대 '+score.them;
    }
    if(best && !trial)intro+='\n목표 · '+(best.length+1)+'명 이상 살려 승리';
    if(book && book.index===i && !opt.restored){
      var left=book.left;
      if(left.length && left.length<=2)intro+='\n'+(!book.scores[0]?'안 누르면 방어'+(left[1]?' · 금빛에 '+left[1]:''):'미기록 · '+left.join(' / '));
    }
  }
  function showExchange(data) {
    if(!data){
      if(ledger){ledger.remove();ledger=null;size();}
      return;
    }
    if(!ledger){
      ledger=document.createElement('div');
      ledger.className='fv-exchange'+(opt.plan===4?' fv-delayed':'');
      pad.prepend(ledger);
    }
    var span=rule.rally/20;
    var title=from+' '+past.sec+'초 ';
    if(resume===past)title+=openingTitle;
    ledger.innerHTML='<span>'+title+'직후 '+span+'초 피해</span><span>다음 '+span+'초</span>'+
      '<b>받음 '+amount(data.received)+'</b><b>가함 '+amount(data.dealt)+'</b><b>가함 '+amount(data.late)+'</b>'+
      (past.foe===4?'<small>상대 엇박 때 '+amount(data.lateReceived)+' 받음</small>':'');
    size();
  }
  function gaugeZone(){
    var round=(gate-FIRST)/EVERY;
    past=!link && opt.last && opt.last.turns[round];
    // 같은 상대의 기록만 차례대로 사용한다. 지난 판보다 길어지면 자동 방어로 돌아간다.
    if(!past || past.sec!==gate/20)repeat=false;
    wonOrder=won && won[round]?shortOrder(won[round]):'';
    // 같은 배치와 같은 지휘로 돌아온 판만 짚는다. 맞대결과 첫 탈락자 복기를 우선한다.
    // 지휘가 같으면 지금 교전이 끝날 때까지 같은 시각의 지난 판 수치를 옆에 둔다.
    // 다른 수를 둔 순간에는 이전 판의 표를 곧바로 거둔다.
    if(!replay || battle.tick>=lastUntil)showExchange(replay && past && past.exchange);
    var fall=replay && past && past.fall;
    risk=fall && !fall.tie && !(duel && duel.sec===past.sec) &&
      cells.find(function(c){return c.u.side===side && c.u.generation===fall.g;});
    var slip=replay && past && past.miss;
    recall=sameOrders && past && past.sec===gate/20?from+' '+effect(past,true)+' · ':'';
    if(slip)pad.style.setProperty('--prior',slip.at*100/WINDOW+'%');
    pad.classList.toggle('fv-prior',!!slip);
    pad.style.setProperty('--safe',SAFE*100/WINDOW+'%');
    pad.style.setProperty('--late',END*100/WINDOW+'%');
    pad.style.setProperty('--zone',zone*100/WINDOW+'%');
    pad.style.setProperty('--end',(zone+GOLD)*100/WINDOW+'%');
  }
  function gauge(){return battle.tick-gate+WINDOW;}
  // 닫힌 동안에는 왼쪽 1/4을 따라 접근한다. 오른쪽 3/4은 기존 36칸으로,
  // 금빛과 지난 입력은 처음부터 같은 위치에 있다. 통신을 기다릴 땐 바늘을 숨긴다.
  function needle(p,open,final){
    var lead=!open && p<0 && !wait && !battle.done && !final;
    pad.classList.toggle('fv-lead',lead);
    pin.style.width=lead || open?'':'0%';
    if(open)pin.style.left=(at==null?p:at)*100/WINDOW+'%';
    else if(lead){
      pin.style.left=p*100/(3*(gate-WINDOW-runFrom))+'%';
    }
  }
  var tookOver=false;
  function prompt(p,grade,forecast,us,them){
    if(input!=null){
      if(tookOver)return '재생 종료 · '+(input>=2?orders[input]+' 준비':(at<zone?'빠름':'늦음')+' · '+orders[input]);
      if(input>=2)return '정확해요! '+orders[input]+' 준비';
      return (input?'한 번 방어 준비':'타이밍을 놓쳤어요')+' · 금빛보다 '+(at<zone?'빨랐어요':'늦었어요');
    }
    var action=grade===2?'지금 지휘!':grade===1?(p<zone?'지금은 한 번 방어':'금빛 지남 · 한 번 방어'):p<zone?'금빛까지 기다려요':'늦었어요';
    if(repeat)action=grade===2?'지금 바꾸기!':grade===1?'누르면 방어':'누르면 실패';
    var status=repeat?orders[past.grade]+' 재생'+(forecast?' · '+forecast:''):forecast || (us+them?'필살기 임박　우리 '+us+'명 · 상대 '+them+'명':wonOrder?'이긴 판 '+wonOrder:'');
    return action+(status?' · '+status:'');
  }
  // 누른 수와 실제 판정은 다를 수 있다. 내 버튼의 설명만 이번 교전이 끝날 때까지 바꾼다.
  var slipKey=null, detail='';
  function press(e){
    if(e.type==='pointerdown' && !e.isPrimary)return;
    if(e.type==='click' && e.detail)return;
    var p=gauge();
    if(input!=null || wait || battle.done || p<0 || p>=WINDOW)return;
    var grade=timing(p,zone);
    var wanted=+e.currentTarget.dataset.order;
    // 직접 누른 차례부터는 그 뒤의 수까지 플레이어에게 맡긴다.
    tookOver=repeat; repeat=false;
    input=grade===2?wanted:grade;
    // 금빛의 마지막 유효 틱도 성공이다. 자동 방어에는 표시를 남기지 않는다.
    if(grade!==2){
      miss={order:wanted,at:p,offset:p-(p<zone?zone:zone+GOLD-1)};
      slipKey=e.currentTarget;
      detail=slipKey.lastChild.textContent;
      slipKey.lastChild.textContent=offsetText(miss);
      slipKey.classList.add('fv-offset');
    }
    at=p; U.A(input===2?'shieldSlam':input>=3?'slam':input?'tap':'deny'); paint();
  }
  keys.forEach(function(el){
    el.addEventListener('pointerdown',press);
    el.addEventListener('click',press);
  });
  function put(el,text){if(el.textContent!==text)el.textContent=text;}
  // 판정 전에는 상대 입력을 읽지 않는다. 소진된 방어도 그 차례의 실적만 남는다.
  var clash=pad.querySelector('.fv-clash'), shownTick=-1;
  function showOrder(el,who,team,g){
    var queued=battle.queued(team), active=battle.active(team);
    var kind=!g?0:g.waitUntil>=0?4:g.grade;
    var label=queued?'엇박 대기':kind?orders[kind]+(active?'':' 종료'):'지휘 실패';
    var left=queued?queued.waitUntil:active?active.until:0;
    var ticks=left?left-battle.tick+1:0, time=(Math.ceil(ticks/2)/10).toFixed(1)+'초';
    var total=g?amount(g.total)+(kind>=3?' 추가 피해':' 막음'):'방어 없음';
    put(el.firstChild,who+' '+label);
    put(el.lastChild,queued?time+' 뒤 돌파':(active?time+' · ':'')+total);
    el.style.setProperty('--left',ticks/(kind===1?rule.span:rule.rally));
    var state=queued?'wait':active?(kind>=3?'strike':'guard'):'end';
    if(el.dataset.phase!==state)el.dataset.phase=state;
  }
  function showClash(on){
    if(!on && shownTick>=0 && replay)showExchange(past && past.exchange);
    if(on!==(shownTick>=0))pad.classList.toggle('fv-show',on);
    if(!on){shownTick=-1;return;}
    if(shownTick===battle.tick)return;
    shownTick=battle.tick;
    showOrder(clash.firstChild,'우리',side,previous);
    showOrder(clash.lastChild,'상대',opposite(side),reply);
  }
  // 지난 판의 금테와 분리한다. 현재 지휘를 앞두고 실제로 몰아맞은 맹주만 표시한다.
  var lastWatch=-1;
  function labelFighter(c){
    var info=c.solo?' · '+c.life.textContent+(c.u.ult?' · '+c.charge.textContent:''):'';
    if(!c.solo){
      var show=c.crowd || (c.follow && !c.u.dead);
      put(c.life,show?c.hp+'%':'');
      if(show)info+=' · 체력 '+c.hp+'%';
    }
    if(c.crowd)info+=' · 최근 1초간 '+(c.u.side===side?'상대':'우리')+' 맹주 '+c.crowd+'명에게 피격';
    if(c.best)info+=' · '+(c.stance===2?'패링으로 막은 피해 ':'돌파로 추가한 피해 ')+amount(c.best);
    c.el.setAttribute('aria-label',c.label+info);
  }
  // 두 진영에서 한 명씩만 짚는다. 공동 1위나 이미 쓰러진 맹주에게 표식을 옮겨 붙이지 않는다.
  function leader(side){
    var g=battle.active(side), high=0, id;
    if(!g || g.grade<2 || !g.total)return;
    for(var k in g.by){
      var n=g.by[k];
      if(n>high){high=n;id=k;}
      else if(n===high)id=null;
    }
    return id;
  }
  function watch(tick){
    var frame=battle.done || wait?-1:battle.tick;
    if(lastWatch===frame)return;
    lastWatch=frame;
    var crowded=false, ours=frame>=0 && leader(side), theirs=frame>=0 && leader(opposite(side));
    cells.forEach(function(c){
      var own=c.u.side===side, n=tick<0?0:trace.attackers(tick,c.u);
      var best=!c.u.dead && c.u.id===(own?ours:theirs)?battle.active(c.u.side).by[c.u.id]:0;
      if(n<2)n=0;
      if(own && (n || best))crowded=true;
      if(c.crowd===n && c.best===best)return;
      if(best)c.tag.dataset.best=(c.stance===2?'막음 ':'추가 ')+amount(best);
      else if(c.best)delete c.tag.dataset.best;
      c.best=best;
      c.crowd=n;
      var key=own?'crowd':'assist';
      if(n)c.tag.dataset[key]=n;
      else delete c.tag.dataset[key];
      labelFighter(c);
    });
    cue.classList.toggle('fv-lift',crowded);
  }
  function paint(){
    var p=gauge(), open=p>=0 && p<WINDOW && !wait && !battle.done;
    var ours=alive(mine), theirs=alive(foe);
    clock();
    put(hud,ours+' : '+theirs+'　'+Math.ceil(battle.max-battle.t)+'초');
    oursBar.classList.toggle('fv-solo',ours===1);
    theirsBar.classList.toggle('fv-solo',theirs===1);
    var us=0,them=0;
    cells.forEach(function(c){
      var pct=vitality(c.u), power=c.u.dead?0:Math.floor(c.u.uc||0);
      var solo=!c.u.dead && (c.u.side===side?ours:theirs)===1;
      if(solo!==c.solo || (solo && (pct!==c.hp || power!==c.uc))){
        c.solo=solo;
        if(solo){
          put(c.life,'체력 '+pct+'%');
          if(c.u.ult)put(c.charge,'필살 '+power+'%');
        }
        labelFighter(c);
      }
      var soon=power>=85 && p>=-PREVIEW && p<WINDOW && !battle.done;
      if(c.soon!==soon){c.soon=soon;c.el.classList.toggle('fv-soon',soon);}
      if(power>=85){if(c.u.side===side)us++;else them++;}
      // 연타를 맞아도 직전 체력 흔적을 길게 늘이지 않는다. 회복하거나 쓰러지면 즉시 걷는다.
      if(c.trail && (battle.tick>=c.trail || pct>c.hp || !pct || battle.done)){
        c.trail=0; c.el.style.removeProperty('--fv-loss');
      }
      if(pct!==c.hp){
        if(pct && pct<c.hp && !c.trail && !battle.done){
          c.trail=battle.tick+12; c.el.style.setProperty('--fv-loss',c.hp+'%');
        }
        c.hp=pct; c.bar.style.width=pct+'%'; c.el.classList.toggle('down',pct===0);
        // 공격자 수가 그대로여도 추가 피해나 회복을 바로 표시한다.
        if((c.crowd || c.follow) && !solo)labelFighter(c);
      }
      if(power!==c.uc){c.uc=power; c.power.style.width=power+'%';}
      var g=battle.active(c.u.side), stance=g && g.grade>1?g.grade:0;
      if(c.stance!==stance){c.stance=stance; c.el.dataset.stance=stance;}
    });
    watch(!battle.done && !wait && p>=-PREVIEW && p<WINDOW?battle.tick:-1);
    if(marked || duel || risk || survivor || phase)pressure(p,ours,theirs);
    put(banner,wait?'상대와 맞추는 중':last<start?(repeat?'지휘 재생 중 · 누르면 재생 종료':resume?intro:'우리 진영은 아래쪽'):'');
    var grade=open && input==null?timing(p,zone):-1;
    pad.classList.toggle('open',open);
    pad.classList.toggle('fv-miss',grade===0);
    pad.classList.toggle('fv-gold',grade===2);
    keys.forEach(function(key){
      key.disabled=!open || input!=null;
      key.classList.toggle('ready',open);
      key.classList.toggle('hit',grade===2);
      key.classList.toggle('chosen',input===+key.dataset.order);
    });
    // 마지막 입력 기회까지 남은 시간이 아니라 첫 금빛까지 남은 시간이다.
    var left=zone-p, target=open && input==null && left>0?(Math.ceil(left/2)/10).toFixed(1)+'초':'';
    if(target){
      if(pin.parentNode.dataset.until!==target)pin.parentNode.dataset.until=target;
    }else if(pin.parentNode.hasAttribute('data-until'))delete pin.parentNode.dataset.until;
    var final=gate>=battle.max*20;
    var reveal=!battle.done && !wait && battle.tick<lastUntil;
    showClash(reveal);
    if(reveal)return;
    if(slipKey && input==null){
      slipKey.lastChild.textContent=detail;
      slipKey.classList.remove('fv-offset');
      slipKey=null;
    }
    needle(p,open,final);
    var foePlan=link?1:foeOrder((gate-FIRST)/EVERY);
    var forecast=foePlan>1?'상대 '+orders[foePlan]+' 예정':'';
    var hint=repeat?orders[past.grade]+' 재생 · ':wonOrder?'이긴 판 '+gate/20+'초 '+wonOrder+' · ':p>=-PREVIEW?recall:'';
    if(p>=-PREVIEW && forecast)hint+=forecast+' · ';
    put(note,battle.done?'전투 종료':wait?'양쪽 기록을 확인하고 있어요.':battle.tick===gate?'판정 중':open?
      prompt(p,grade,forecast,us,them):
      final?'마지막 지휘 끝 · 생존 수와 남은 체력으로 판정':(hint||'안 누르면 자동 방어 · ')+(p>=-PREVIEW && (recall || wonOrder) && forecast?'금빛 ':'금빛까지 ')+Math.ceil(left/20)+'초');
  }
  function advance(prior){
    if(battle.tick===gate) {
      var recorded=prior || (repeat && past);
      var my=recorded?recorded.grade:input==null?1:input, round=(gate-FIRST)/EVERY, other=link?link.sync(round,my,battle.hash()):foeOrder(round);
      if(other==null)return false;
      if(turns){
        settle();
        var turn={sec:gate/20,grade:my,foe:other};
        if(prior)past=prior;
        var attempted=recorded?recorded.miss:miss;
        if(attempted)turn.miss=attempted;
        // 앞선 지휘와 배치가 같고 우리만 지휘를 바꾼 첫 구간에 한한다.
        survivor=null;
        if(replay && past && past.grade!==my && past.foe===other && past.score && past.fall && !past.fall.tie){
          turn.afterFall={g:past.fall.g,tick:past.fall.tick,damage:0};
          if(risk)survivor={cell:risk,hit:turn.afterFall};
        }
        if(won && won[round]!==my)won=null;
        if(!past || past.grade!==my || past.foe!==other)sameOrders=replay=false;
        if(alive(mine)===1 && alive(foe)===1){
          turn.ours=standing(mine).generation;
          turn.rival=standing(foe).generation;
        }
        hits={}; turns.push(turn); trace.begin(gate,turn.afterFall);
        if(!round)trace.opening().field=openingField(battle);
      }
      battle.guard(side,my,hits); battle.guard(opposite(side),other);
      previous=battle.active(side) || battle.queued(side);
      reply=battle.active(opposite(side)) || battle.queued(opposite(side));
      // 실패·방어 소진도 두 쪽의 지휘가 모두 끝날 때까지 같은 자리에 표시한다.
      lastUntil=Math.max(gate+rule.rally,previous?previous.until:0,reply?reply.until:0)+1;
      // 두 기기에서 같은 구간을 보여 주되 전투의 무작위 순서를 건드리지 않는다.
      zone=[15,24,19][(seed+round)%3];
      gate+=EVERY; input=at=miss=null;
      if(!prior){runFrom=lastUntil;gaugeZone();}
    }
    return true;
  }
  function frame(now){
    if(!o.isConnected)return;
    var dt=Math.min(.1,Math.max(0,(now-last)/1000)), es=[];
    last=now;
    if(V.W!==cv.clientWidth || V.H!==cv.clientHeight) size();
    if(now>=start && !battle.done){
      elapsed+=dt;
      while(elapsed>=.05 && !battle.done){
        if(!advance()){elapsed=0;wait=true;break;}
        wait=false; elapsed-=.05;
        es=es.concat(battle.step());
      }
    }
    if(!o.isConnected)return;
    if(battle.done && !doneAt)doneAt=now;
    if(battle.done && !finished) {
      finished=!link || link.finish(battle.hash()); wait=!finished;
      if(!o.isConnected)return;
    }
    if(finished && now-doneAt>900){
      V.map=null; o.five=null;
      var sheet=o.querySelector('.sheet');
      var next=opt.onWin && battle.win==='ally' && opt.onWin();
      if(turns)settle();
      var nowReview=link?null:review(battle,mine,foe,turns,peaks,trace,lastLoss,best);
      if(nowReview && nowReview.lost && same)nowReview.lineup=otherLineup(same,moves);
      if(opt.sameBout && !guest && (rematch || retryWin) && !opt.restored)nowReview.trials=compareOrders(nowReview,same,best);
      var retry=!guest && retryTurn(nowReview);
      // 바로 전 판에서 더 나은 시점을 찾으면 교체한다. 복기끼리는 연결하지 않는다.
      var back=opt.sameBout && !guest && rematch &&
        (earlierPoint(nowReview,same) || earlierPoint(nowReview,opt.reserve));
      if(back)back.label=back.match===same?'지난 판':'앞선 판';
      var goal=!guest && rescueGoal(nowReview,mine,foe,best);
      sheet.innerHTML=result(battle,mine,foe,opt,next,nowReview,retry,back,goal,shifted);
      if(nowReview && opt.remember)opt.remember(nowReview);
      if(!link){
        var lineup=sheet.querySelector('[data-lineup]');
        if(lineup)lineup.onclick=function(){
          if(!o.isConnected)return;
          o.close();opt.edit(nowReview,seed,nowReview.lineup.places);
        };
        sheet.querySelector('[data-edit]').onclick=function(){o.close();opt.edit(nowReview,seed);};
        function again(turn,restore,challenge){
          if(!o.isConnected)return;
          o.close();
          if(next && !turn)next();
          else {
            // 같은 갈림길 이후를 시험할 때만 한 자리 유지한다. 처음부터, 더 이른 지휘, 복귀 때는 비운다.
            var keep=!restore && turn && back && turn.sec>=back.turn.sec;
            D.fiveField(a,b,Object.assign({},opt,{seed:seed,last:restore?back.match:nowReview,sameBout:true,repeat:false,
              best:goal && (challenge || best) && goal.record.length<5?goal.record:null,
              reserve:keep?back.match:null,restored:restore?back.label:'',branch:restore?branchAt(nowReview,turn.sec):null}),turn);
          }
        }
        var saveKey=sheet.querySelector('[data-rescue]');
        if(saveKey)saveKey.onclick=function(){again(goal.turn,false,true);};
        var pick=winningTrial(nowReview), tryKey=sheet.querySelector('[data-trial]');
        if(tryKey)tryKey.onclick=function(){again(pick);};
        var retryKey=sheet.querySelector('[data-retry]');
        if(!retryKey.hasAttribute('data-return'))retryKey.onclick=function(){again(tryKey?null:pick);};
        if(back)sheet.querySelector('[data-back]').onclick=function(){again(back.turn,true);};
        var rewind=sheet.querySelector('[data-rewind]');
        if(rewind)rewind.onclick=function(){again(retry);};
        sheet.querySelectorAll('[data-return]').forEach(function(key){
          key.onclick=function(){again(nowReview.turns.find(function(t){return t.sec===+key.dataset.return;}));};
        });
      }
      return;
    }
    if(rev)es=rev.events(es);
    es.forEach(function(e){
      if(e.t!=='fiveGuard' && e.t!=='fiveDrive')return;
      var u=V.sim.byId[e.id], c=cells.find(function(x){return x.u.id===e.id;});
      if(!u || !c || c.gate===gate)return;
      c.gate=gate;
      var drive=e.t==='fiveDrive';
      V.float(u.x,u.y,drive?'돌파':e.grade===2?'패링!':'방어',drive?'#ffbd73':'#9cfff0',{dy:-16,life:.7});
    });
    V.frame(wait?0:dt,es); paint();
    raf=requestAnimationFrame(frame);
  }
  o.onclose=function(){cancelAnimationFrame(raf);V.map=null;o.five=null;if(link&&!finished)link.leave();};
  // 직전 판을 그대로 다시 겨룰 때만 앞부분을 재현한다. 피해와 탈락 기록도 같은 경로로 계산한다.
  // 지나간 소리와 타격 그림을 한꺼번에 내보내지 않고, 4초의 준비 시간을 남기고 평속으로 돌아온다.
  function begin(){
    if(!o.isConnected)return;
    if(resume){
      var stop=resume.sec*20-FIRST, until=performance.now()+8;
      while(battle.tick<stop && !battle.done){
        if(battle.tick===gate)advance(same.turns[turns.length]);
        battle.step();
        if(battle.tick%16===0 && performance.now()>=until){
          put(banner,'앞선 지휘 재생 중');
          raf=requestAnimationFrame(begin);return;
        }
      }
    }
    V.setScene(rev?rev.scene:battle.sim,{rows:battle.rows,theme:'highland',seed:39,pois:[],decor:[]});
    if(resume)battle.sim.units.forEach(function(u){if(u.dead)delete V.vu[u.id];});
    if(resume)rewindTitle();
    runFrom=battle.tick;size();gaugeZone();
    last=performance.now();start=last+(U.calm()?500:1600);
    raf=requestAnimationFrame(frame);
  }
  if(!resume || guest || !replay || same.turns.indexOf(resume)<0)resume=null;
  begin();
  return state;
};
})(DS);
