// 여기서 받자. 두 번째 길에 예고와 실제로 나타난 후발대를 나눈다. 대형과 대화는 이번 전투에만 남긴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function pursuer(u) {
  return u && u.side==='enemy' && (u.grp==='r2r' || u.grp==='r2h') && !u.dead && !u.veil && u.aggro;
}
function loose(s,u) {
  return u && u.role==='cmd' && u.side==='ally' && !u.dead && u.auto && !u.order && !u.rsv && !u.rsvU &&
    !u.casting && !u.evadeAim && !u.leash && !(u.holdT>s.t);
}
function safe(s,u,x,y) {
  var i=y*s.w+x;
  return !s.dz.ally[i] && !(s.kind[i]==='lava' && s.burns(u)) &&
    !s.hz.some(function (h) { return h.t>0 && h.side!==u.side && h.y===y && h.x===x; });
}
function active(s) {
  return s.rear && !s.result && s.rear.until>s.t && s.units.some(pursuer);
}
DS.rearStart=function (s) {
  if (s.r2 && s.mode==='scn' && !s.expRound && s.waves.some(function (w) { return w.r2==='rear'; }))
    s.rear={until:0,line:{},leg:s.r2.p};
};
DS.rearRead=function (s) {
  if (!s.rear || s.result) return null;
  var foes=s.units.filter(pursuer), team=s.cmds(), range=Infinity, r=s.rear;
  var wave=s.waves[0], soon=!foes.length && wave && wave.r2==='rear' && wave.t-s.t<=6;
  if ((!foes.length && !soon) || !team.length) return null;
  foes.forEach(function (v) {
    team.forEach(function (u) { range=Math.min(range,DS.fpDist(u,v)); });
  });
  return {n:soon ? wave.units.length : foes.length,range:range,soon:soon ? Math.max(1,Math.ceil(wave.t-s.t)) : 0,hero:foes.some(function (u) { return u.grp==='r2h'; }),
    left:team.some(function (u) { return r.line[u.id]; }) ? (soon && r.queued ? 1 : active(s) ? Math.ceil(r.until-s.t) : 0) : 0,
    free:team.some(function (u) { return loose(s,u); })};
};
DS.rearCall=function (s,stop) {
  var p=DS.rearRead(s);
  if (!p || !!stop!==!!p.left || (!stop && !p.free)) return false;
  var r=s.rear;
  r.line={}; r.until=0; r.queued=false;
  if (!stop) {
    s.cmds().forEach(function (u) {
      if (loose(s,u)) r.line[u.id]={x:u.x,y:u.y,steps:0,bow:u.rng[1]>1};
    });
    if (p.soon) r.queued=true; else r.until=s.t+20;
  }
  return true;
};
// 미리 눌러도 발길을 멈추지 않는다. 적이 올 때 서 있는 곳이 기준이고, 그사이 직접 움직인 사람은 뺀다.
DS.rearArrive=function (s,wave) {
  var r=s.rear;
  if (wave.r2!=='rear' && wave.r2!=='hero') return;
  r.sign=s.t+3; r.warning=wave.text;
  if (!r.queued || wave.r2!=='rear') return;
  r.queued=false; r.until=s.t+20;
  Object.keys(r.line).forEach(function (id) {
    var u=s.byId[id];
    if (!loose(s,u)) delete r.line[id];
    else { r.line[id].x=u.x; r.line[id].y=u.y; }
  });
};
// 자동 행동의 마지막, 평타를 치러 걸어 나가려 할 때만. 빨간 칸 피하기·회복·기술·예약을 먼저 처리한다.
// 앞을 막는 적이 이미 닿으면 원래대로 싸운다. 뒤의 적을 쫓느라 전원이 왔던 길로 내려가지 않는다.
DS.rearStep=function (s,u,v,foes) {
  var p=s.rear.line[u.id];
  if (!p || !loose(s,u) || !active(s) || (s.tri && s.tri.run) || !safe(s,u,u.x,u.y) ||
      DS.fpDist(u,v)<=s.reach(u)) return false;
  var near=null, d=Infinity;
  for (var i=0;i<foes.length;i++) {
    var f=foes[i], k=DS.fpDist(u,f);
    if (k<=s.reach(u)) return f;
    if (pursuer(f) && k<d) { near=f; d=k; }
  }
  if (!near) return false;
  // 방패는 가장 가까운 동료와 적 사이로 두 걸음까지. 활은 닿을 만한 옆 언덕 한 걸음만.
  var best=-1, score=0, current=u.y*s.w+u.x;
  if (Math.abs(p.x-u.x)+Math.abs(p.y-u.y)<2 && p.steps<(p.bow?1:2) && (p.bow ? u.atkKind==='arrow' && s.kind[current]!=='hill' : u.hp*3>u.mhp)) {
    var friends=s.cmds().filter(function (a) { return a!==u; });
    [[0,1],[-1,0],[1,0],[0,-1]].forEach(function (xy) {
      var x=u.x+xy[0], y=u.y+xy[1], j=y*s.w+x, dist=DS.fpTile(x,y,near);
      if (!s.fits(u,x,y) || !safe(s,u,x,y) || s.stepCost(u,j)>u.gauge) return;
      if (p.bow ? s.kind[j]!=='hill' || dist>s.reachAt(u,x,y) : dist>=d) return;
      // 움직임으로 아직 싸우지 않는 무리를 깨우지 않는다.
      if (s.units.some(function (e) { return e.side==='enemy' && !e.dead && !e.aggro && DS.fpTile(x,y,e)<=s.noticeRange(e); })) return;
      var rank=1;
      friends.forEach(function (a) {
        var gap=Math.abs(a.x-x)+Math.abs(a.y-y);
        if (gap+dist===DS.fpDist(a,near)) rank+=a.rng[1]>1?4:2;
        if (gap===1) rank++;
      });
      if (rank>score) { score=rank; best=j; }
    });
  }
  if (best>=0 && s.step(u,best)) p.steps++;
  else s.wait(u,0.15);
  return true;
};
DS.rearHit=function (s,u,v,e) {
  var r=s.rear, p=u && r.line[u.id];
  if (!p || !pursuer(v) || !active(s) || !loose(s,u) || !(e.v>0) || e.type==='reflect') return;
  if (!r.first) r.first={id:u.id,cls:u.cls,bow:p.bow,name:u.mn || u.name,hero:v.grp==='r2h',hill:u.atkKind==='arrow' && s.kind[u.y*s.w+u.x]==='hill'};
  else if (u.id!==r.first.id && !r.second) r.second={id:u.id,cls:u.cls,name:u.mn || u.name};
};
DS.rearResult=function (r) {
  if (!r || !r.first) return '';
  var a=r.first, b=r.second, esc=DS.ui.esc;
  var words=a.cls==='mar'?'악! 뒤로 달리면 지각입니다!':a.cls==='cav'?'내가 멈춘 줄 알았지? 말이 고삐를 물었어.':
    a.cls==='arc'?'셋까지 세고 쏜댔잖아. 왜 하나에 숙여?':a.bow?'주문을 외우는데 누가 자꾸 내 등 뒤에 붙더라.':
    '이제 다 왔어. 내 옷자락 놔도 돼.';
  var reply=!b ? '' : b.cls==='mar'?'악! 들켰습니다!':a.cls==='mar'?'그럼 제시간에 온 건 저쪽이네.':
    a.cls==='cav'?'말한테도 작전 회의 자리 하나 내줘.':a.cls==='arc'?'네가 하나, 둘, 셋을 화살로 세니까!':
    a.bow?'미안. 네 등 뒤가 제일 안 무서웠어.':'알아. 조금만 더 이러고 있자.';
  if (a.cls!=='mar' && b && b.cls!=='mar') {
    if (a.hero) { words='그 영웅, 마지막에 우리한테 경례한 거 봤어?'; reply='나도 했어. 이름을 모르니까, 그렇게라도.'; }
    else if (a.hill) { words='한 뼘만 더 높았으면 했는데, 거기 언덕이 딱 있더라.'; reply='난 네가 까치발로 쏜 줄 알았지.'; }
    else if (r.leg>20) { words='집에 가면 뭘 제일 먼저 할 거야?'; reply='너부터 내려 줘야지. 다리 다 풀렸잖아.'; }
    else if (r.leg<=10) { words='숨 한번 고르고 오라고 할걸 그랬나.'; reply='쟤들 말이야, 우리 말이야?'; }
    else if (a.cls==='cle') { words='내가 등 뒤를 맡긴 건 맞는데.'; reply='알아. 네 등에 땀으로 내 손자국 났어.'; }
  }
  if (!b && a.cls!=='mar' && a.cls!=='cav') words=a.cls==='arc'?'어디서 오는지 보였어. 나무 위 참새가 차례로 날아갔거든.':'기다리는 게 더 힘들더라. 발이 자꾸 먼저 나가서.';
  return '<div class="rear-talk"><b>여기서 받자</b><p><strong>'+esc(a.name)+'</strong> '+esc(words)+'</p>'+
    (b?'<p><strong>'+esc(b.name)+'</strong> '+esc(reply)+'</p>':'')+'</div>';
};
// 두 번째 길 표지 한 자리에서만 나타난다. 화면을 가로막는 별도 창은 없다.
DS.rearHud=function (el,s) {
  if (!s || !s.rear) return;
  var p=DS.rearRead(s), b=el.querySelector('.rear-call'), tag=el.querySelector('span');
  var alert=p && s.rear.sign>s.t && s.rear.warning, title=DS.r2Twist(s.r2.tw).n;
  if (tag.textContent!==(alert || title)) tag.textContent=alert || title;
  el.classList.toggle('rear-alert',!!alert);
  if (!p) { if (b) b.remove(); el.classList.remove('with-rear'); return; }
  if (!b) {
    b=document.createElement('button'); b.className='rear-call'; b.type='button';
    b.innerHTML='<strong></strong><i></i>'; el.appendChild(b); el.classList.add('with-rear');
    b.addEventListener('click',function () {
      var g=DS.G;
      if (g.sim!==s || g.ending || g.aim || g.hold || (s.tri && s.tri.run)) return;
      if (DS.rearCall(s,b.classList.contains('on'))) DS.rearHud(el,s);
    });
  }
  b.classList.toggle('on',!!p.left);
  b.disabled=!p.free && !p.left;
  b.title=title;
  b.setAttribute('aria-pressed',p.left?'true':'false');
  b.firstChild.textContent=(p.hero?'영웅':'후방 '+p.n)+' · '+(p.soon?p.soon+'초 뒤':p.range+'칸');
  b.lastChild.textContent=p.left?(p.soon?'예약 취소':'풀기 '+p.left+'초'):p.free?'여기서 받기':'자동 동료 없음';
};
DS.rearDraw=function (v,g) {
  var s=v.sim,r=s.rear;
  if (r.sign>s.t) {
    g.save();g.lineWidth=1;g.strokeStyle='#461925';g.fillStyle='#ffad79';
    s.units.forEach(function (u) {
      var a=v.vu[u.id];
      if (!a || !pursuer(u)) return;
      var x=a.x*16+8,y=a.y*16-7;
      g.beginPath();g.moveTo(x-4,y-4);g.lineTo(x,y-2);g.lineTo(x+4,y-4);
      g.lineTo(x,y+1);g.closePath();g.fill();g.stroke();
    });
    g.restore();
  }
  if (!active(s)) return;
  g.save();g.lineJoin='round';g.lineCap='round';
  s.cmds().forEach(function (u) {
    var p=r.line[u.id], a=v.vu[u.id];
    if (!a || !p || !loose(s,u)) return;
    var x=a.x*16+8,y=a.y*16+15;
    g.beginPath();g.moveTo(x-6,y-2);g.lineTo(x,y+1);g.lineTo(x+6,y-2);
    g.strokeStyle='#142136';g.lineWidth=2.8;g.stroke();
    g.strokeStyle=p.bow?'#8ffaf2':'#ffce6c';g.lineWidth=1.5;g.stroke();
  });
  g.restore();
};
})();
