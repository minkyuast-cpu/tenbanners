// 어제의 배. 종이에 그린 두 길을 같은 박자로 읽는다. 본편의 시간과 전투는 멈춘 채다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var maps = {
  first: { n:'봉투 속의 강', max:6, rocks:[12,16,18], lamps:[[10,14]], best:4,
    letter:'아저씨, 종이배 하나 접어 주세요. 하나면 돼요. 어제 띄운 배도 오늘 또 오거든요.',
    note:'창문에 불을 켜 둘까, 휘파람을 불까? 어제의 배를 왼쪽으로 보내면 불빛, 오른쪽이면 휘파람으로 답해요.',
    hint:'어제는 왼쪽이나 오른쪽으로 두 칸, 위로 두 칸. 오늘은 반대쪽으로 가 보세요.' },
  l2: { n:'잠 안 오는 집', max:10, rocks:[17,11,8], lamps:[[15,14],[1,4]], best:8,
    letter:'창문 봤어요! 근데 이제 불 좀 꺼 주세요. 애들이 아직 낮인 줄 알고 안 자요.',
    note:'편지를 뒤집으니 조그맣게 한 줄이 더 있다. “부엌 창문만 빼고요.”',
    hint:'왼쪽 1이 한 칸 더 가까워요. 거기서 한 번 쉬고 2로 가 보세요.' },
  r2: { n:'한 음이 모자라', max:10, rocks:[16,12,9], lamps:[[20,8],[0,2]], best:8,
    letter:'휘파람이 중간에 끊겼어요. 거기까지가 노래예요? 아니면 숨이 짧아요?',
    note:'끝까지 불었다고 쓰려다 그만뒀다. 편지 귀퉁이에 숨 쉬는 자리를 동그라미로 쳐 줬다.',
    hint:'왼쪽 1에서 두 번 기다렸다가 물가를 따라 올라가요. 다른 배는 오른쪽부터.' },
  l3: { n:'열한 번째 그릇', max:14, rocks:[17,11,13,2], lamps:[[20,14],[5,4],[1,12]], best:11,
    letter:'부엌에 누가 왔다 갔다 하던데요. 주무시라니까요. 저 기다리지 말고.',
    note:'“나 물 마시러 일어난 거야.” 답장이 금방 왔다. “열한 번이나요?”',
    hint:'1에서 두 배를 맞추고, 양쪽 물가를 따라 2로 올라가요. 왼쪽 배가 2에서 두 번 쉬면 3에서 만나요.' },
  r3: { n:'열한 번째 소리', max:14, rocks:[7,11,18,9], lamps:[[21,14],[0,13],[1,24]], best:12,
    letter:'우리 열 명은 이제 잘 불어요. 한 명은 아무리 불어도 바람만 나요. 누구냐고 묻지 마세요.',
    note:'“그 친구는 둘째 손가락으로 볼을 살짝 눌러 봐.” 종이 양쪽에 조그만 기름 자국이 났다.',
    hint:'1, 3, 2 순서로 켜 보세요. 왼쪽 1에서 오른쪽 아래 3까지 세 칸. 다른 배는 위쪽 3으로 가요.' }
};
var names = {l:'불빛',r:'휘파람'}, moves = {U:-5,L:-1,R:1,D:5,S:0};
function step(pos, key, m) {
  if (!Object.prototype.hasOwnProperty.call(moves,key)) return -1;
  var n = pos + moves[key];
  return n < 0 || n > 24 || Math.abs(pos % 5 - n % 5) > 1 || m.rocks.indexOf(n) >= 0 ? -1 : n;
}
function path(m, str) {
  if (typeof str !== 'string' || str.length > m.max || /[^ULRDS]/.test(str)) return null;
  var p = [22];
  for (var i=0; i<str.length; i++) {
    var n = step(p[i], str.charAt(i), m);
    if (n < 0) return null;
    p.push(n);
  }
  return p;
}
// 어제의 길을 짧게 적어도 배가 사라지지 않는다. 마지막 칸에서 남은 박자를 기다린다.
function at(p,t) { return p[Math.min(t,p.length-1)]; }
function run(m, a, b) {
  var old = path(m,a), now = path(m,b);
  if (!old || !now) return null;
  var lit = [], count = 0, route = '', win = 0;
  for (var t=1; t<now.length; t++) {
    var x = at(old,t), y = now[t];
    m.lamps.forEach(function (pair,i) {
      if (!lit[i] && ((pair[0] === x && pair[1] === y) || (pair[1] === x && pair[0] === y))) {
        lit[i] = t; count++;
        if (!i) route = x === pair[0] ? 'l' : 'r';
      }
    });
    if (count === m.lamps.length && !win) win = t;
  }
  return {old:old, now:now, lit:lit, count:count, win:win, route:route};
}
function key(route,n) { return n === 1 ? 'first' : route + n; }
// 최고 기록은 두 줄의 노 젓기만 남긴다. 저장에서 읽을 때 실제로 불이 켜지는 길인지 다시 본다.
function clean(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  var f = {};
  ['l','r'].forEach(function (k) {
    for (var n=1; n<=3; n++) {
      var line = v[k+n], m = maps[key(k,n)];
      if (typeof line !== 'string' || line.length > m.max*2+1) break;
      var p = line.split('.');
      if (p.length !== 2) break;
      var z = run(m,p[0],p[1]);
      if (!z || !z.win || z.win !== p[1].length || (n===1 && z.route !== k)) break;
      f[k+n] = line;
    }
  });
  if (!f.l1 && !f.r1) return null;
  f.route = v.route === 'r' && f.r1 || !f.l1 ? 'r' : 'l';
  if (f.l3 || f.r3) f.end = v.end === 'r' && f.r3 || !f.l3 ? 'r' : 'l';
  return f;
}
DS.ferryFix = function (s) {
  var f = clean(s.ferry);
  if (f) s.ferry = f; else delete s.ferry;
};
function record(s, route, n, a, b) {
  if (!s || (route !== 'l' && route !== 'r') || [1,2,3].indexOf(n)<0) return false;
  var f = clean(s.ferry) || {}, z = run(maps[key(route,n)],a,b);
  if (!z || !z.win || z.win !== b.length || (n>1 && !f[route+(n-1)])) return false;
  if (n===1) route = z.route;
  var prev = f[route+n];
  if (!prev || prev.split('.')[1].length > b.length) f[route+n] = a+'.'+b;
  f.route = route;
  if (n===3) f.end = route;
  s.ferry = f; return true;
}
DS.Ferry = { maps:maps, run:run, record:record, step:step };
var U=DS.ui, G=DS.G;
if (!U || typeof document === 'undefined') return;
var active;
// 봉투에 그린 강. 그림은 같은 도형을 작게 써서 지도에서도 배를 알아볼 수 있게 한다.
function boat(ghost) {
  return '<svg aria-hidden="true" viewBox="0 0 48 36" class="fr-boat' + (ghost?' echo':'') + '"><ellipse cx="24" cy="30" rx="18" ry="3" fill="#05192f" opacity=".65"/>' +
    '<path fill="currentColor" d="M9 19 25 3l15 16Z"/><path fill="#597b99" d="M25 3v16l15 1Z"/>' +
    '<path d="M2 13 23 20 46 12 36 29H12Z" fill="' + (ghost?'#38bbca':'#ea823f') + '"/><path d="m2 13 21 7 13 9H12Z" fill="currentColor"/>' +
    '<path d="M4 31h14m3 2h18" stroke="currentColor" stroke-width="2"/></svg>';
}
function night() {
  return '<svg aria-hidden="true" class="fr-night" viewBox="0 0 360 108" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="fr-sky" x2="0" y2="1"><stop stop-color="#17253f"/><stop offset=".67" stop-color="#805867"/><stop offset="1" stop-color="#efa67a"/></linearGradient></defs>' +
    '<path fill="url(#fr-sky)" d="M0 0h360v108H0z"/><circle fill="#ffce91" opacity=".13" cx="268" cy="38" r="34"/><circle fill="#ffdfa3" cx="268" cy="38" r="21"/>' +
    '<path fill="#38415b" d="M0 39h32v-7h15v7h20v9h14v5h24v8h22v-7h18v-6h9v-6h12v-5h10v8h12v5h9v8h9v6h89v-8h12v-9h14v-9h23v-7h16v49H0Z"/>' +
    '<path fill="#112a40" d="M0 51h15v4h22v7h19v5h26v5h58v-5h36v-7h19v4h12v6h22v5h69v-7h13v-5h20v-8h29v53H0Z"/>' +
    '<path fill="#20445a" d="M0 78h360v30H0Z"/><path stroke="#f6bd87" opacity=".87" stroke-width="2" d="M243 79h49m-38 4h26m-30 4h39m-24 5h16m-29 6h17"/>' +
    '<path fill="#091929" d="M0 68h28V43h-8l16-8 18-14 18 14 16 8h-9v24h13v7h17v4h32v4H91v8H42v6H0Z"/>' +
    '<path fill="#ffbe6c" d="M36 48h9v14h-9zm12 0h9v14h-9zm17 0h6v6h-6zM98 64h4v8h-4zM115 71h4v6h-4z"/>' +
    '<path stroke="#6db7c4" stroke-width="2" opacity=".56" d="M72 97h50m-27 6h17m35-18h53m-43 9h28m121-9h39m-26 9h18"/>' +
    '<path fill="#ffdfa3" d="M100 13h2v2h-2zm52 15h2v2h-2zm48-15h3v3h-3zm128 7h2v2h-2zM140 89h4v4h-4zm63-7h4v4h-4z"/></svg>';
}
function pageNo(f,k) { return f[k+3] ? 3 : f[k+2] ? 2 : f[k+1] ? 1 : 0; }
function link(s) {
  var f=s.ferry || {}, n=pageNo(f,f.route);
  return '<button class="fr-link" data-ferry>' + boat(false) + '<b>어제의 배</b><span>' +
    (n ? names[f.route]+' · '+n+'/3' : '나루에게 답장하기') + ' ›</span></button>';
}
DS.ferryLink = link;
var rows = DS.ltTownRows, click = DS.ltTownClick;
DS.ltTownRows = function (row) { return rows.apply(this,arguments) + row('ferry','scroll','어제의 배','두 배로 푸는 퍼즐'); };
DS.ltTownClick = function (k) {
  if (k!=='ferry') return click.apply(this,arguments);
  DS.ferryOpen(); return true;
};
document.addEventListener('click',function(e) {
  var b=e.target.closest && e.target.closest('[data-ferry]');
  if (b) DS.ferryOpen(b);
});
function button(k,txt,style,off) {
  return '<button type="button" data-fr="'+k+'" class="'+(style||'')+'"'+(off?' disabled':'')+'>'+txt+'</button>';
}
function header(title) {
  return '<div class="fr-head"><b>'+title+'</b><button type="button" data-close>닫기</button></div>';
}
function story(k,n) {
  if (n===1) return k==='l' ? '“불 켜진 집이 보이면 거기서 기다려. 밥 한 술 더 얹어 둘게.”' : '“길 잃으면 이 소리를 따라와. 내가 먼저 불 테니까.”';
  if (n===2) return k==='l' ? '주전자에 물을 채웠다. 열한 명이 한 모금씩 마시고도 남을 만큼.' : '휘파람 악보가 돌아왔다. 맨 끝에 동그라미가 하나 더 생겼다. 그 안에 “같이”라고 적혀 있었다.';
  return k==='l' ? '“근데요. 그릇 열한 개 놓으시면 아저씨는 어디 앉아요?”\n나는 찬장 위에서 내 밥그릇을 하나 더 꺼냈다.' : '종이 틈에서 가느다란 바람 소리가 났다.\n“방금 거 못 들은 걸로 해요. 제가 직접 만나서 해 드릴 거예요.”';
}
DS.ferryOpen = function (opener) {
  if (active && active.isConnected) return active;
  var s=G.save;
  if (!s) return;
  if (DS.townBusy()) { U.toast(DS.townWorkWhy()); return; }
  var o=active=U.overlay('<div class="fr"></div>', 'ferry'), root=o.querySelector('.fr');
  var f=clean(s.ferry)||{}, k=f.route || 'l', n=1, m, a='', b='', today=false, watching=false, tick=0, saved, newBest;
  function paint(h,cls) { root.className='fr '+cls; root.innerHTML=h; root.scrollTop=0; }
  function home() {
    var count=pageNo(f,k), h=header('어제의 배')+'<div class="fr-cover">'+night()+boat(false)+'</div><div class="fr-book">';
    h+='<small>열한 번째 수레에서 온 편지</small><h3>'+(count===3?'다시 펼친 강':count?'그날 밤, 또 한 통':'종이배가 두 척인 이유')+'</h3>';
    h+='<p>'+(count ? '첫 강에서 어제의 배를 '+(k==='l'?'오른쪽':'왼쪽')+'으로 보내면 또 다른 답장이 닿아요.' : '나루가 편지 뒷면에 강을 그렸다. 어제의 나와 오늘의 내가 등불 한 쌍을 함께 켜면, 삼백 년 전으로 답장이 건너간단다.')+'</p>';
    if (f.l1 && f.r1) h+='<div class="fr-opts">'+button('l','불빛 편지',k==='l'?'fr-primary':'')+button('r','휘파람 편지',k==='r'?'fr-primary':'')+'</div>';
    for (var i=1;i<=3;i++) {
      var line=f[k+i], waiting=i>count+1, num=line && line.split('.')[1].length;
      h+='<div class="fr-chapter">'+button('go'+i,'<b>'+i+' · '+(waiting?'봉인된 편지':maps[key(k,i)].n)+'</b><span>'+(waiting?'앞 편지부터':line?num+'수':'시작 ›')+'</span>',!line&&!waiting?'fr-primary':'',waiting)+(line?button('view'+i,'다시 보기'):'')+'</div>';
    }
    h+='<small>'+(f.end?'본편 30번에 남긴 답장 · '+names[f.end]:'한 통씩 저장해요. 실패해도 본편의 시간과 부대는 그대로예요.')+'</small></div>';
    paint(h,'fr-home');
  }
  function intro(i) {
    n=i; m=maps[key(k,n)];
    paint(header(n+'번째 편지 · '+m.n)+'<div class="fr-cover">'+night()+boat(true)+'</div><div class="fr-book"><small>나루의 글씨</small><blockquote>“'+m.letter+'”</blockquote><p>'+m.note+'</p>'+
      '<div class="fr-rule"><b>어제</b> 각 번호의 등불 한 곳씩 들러요.<br><b>오늘</b> 어제의 배가 도착할 때 반대편 짝을 밟아요.'+(n>1?'<br>같은 숫자끼리 짝이에요. 순서는 자유예요.':'')+'</div>'+
      '<div class="fr-opts">'+button('home','목록')+button('start','노 젓기 · '+m.max+'수','fr-primary')+'</div></div>','fr-home');
  }
  function start() { a=b=''; watching=today=false; play(); }
  function take(i) {
    var line=f[k+i]; if (!line) return;
    n=i; m=maps[key(k,n)]; a=line.split('.')[0]; b=line.split('.')[1]; today=watching=true; tick=0; play();
  }
  function finish(z) {
    if (n===1) k=z.route;
    var before=f[k+n];
    newBest=!before || before.split('.')[1].length>b.length;
    saved=s===G.save && !G.saveStale && record(s,k,n,a,b);
    if (saved) { U.persist(); f=s.ferry; saved=!G.saveFailAt; }
    if (!saved) { U.toast('기록을 저장하지 못했어요.'); }
    U.A('win');
    paint(header(n+'번째 답장 · '+names[k])+'<div class="fr-cover">'+night()+boat(true)+boat(false)+'</div><div class="fr-book">'+
      '<small>등불 '+z.count+'쌍 · '+b.length+'수'+(b.length===m.best?' · 가장 짧은 길':newBest?' · 새 기록':'')+'</small><blockquote>'+story(k,n)+'</blockquote>'+
      '<p>'+(saved ? n===3?'이 답장은 30번 이야기에도 남아요. 다른 답장은 첫 강의 반대편에서 시작해요.':'답장이 건너갔다. 못 보던 강이 종이 한쪽에 번져 나왔다.' : '기록을 저장하지 못했어요. 저장 상태를 확인해 주세요.')+'</p>'+
      '<div class="fr-opts">'+button('home','편지 목록')+(n<3 && saved ? button('go'+(n+1),'다음 편지 ›','fr-primary'):button('again','다시 젓기','fr-primary'))+'</div></div>','fr-home fr-sent');
  }
  function play() {
    var cells='';
    for (var i=0;i<25;i++) cells+='<button data-fr-cell="'+i+'"></button>';
    paint('<div class="fr-board">'+cells+'<svg viewBox="0 0 100 100" class="fr-track" aria-hidden="true"></svg>'+
      '<div class="fr-piece fr-old">'+boat(true)+'</div><div class="fr-piece fr-now">'+boat(false)+'</div></div>'+
      '<div class="fr-panel">'+header(n+' · '+m.n)+'<div class="fr-stat"></div><div class="fr-clock"></div>'+
      '<div class="fr-msg" role="status"></div><div class="fr-act"></div><div class="fr-opts fr-bottom">'+button('home','목록')+button('hint','길 힌트')+button('again','처음부터')+'</div></div>', 'fr-play');
    draw();
  }
  function track(p,last,cls) {
    var h='';
    p.slice(0,last+1).forEach(function (pos) { h+=(pos%5*20+10)+','+(Math.floor(pos/5)*20+10)+' '; });
    return '<polyline class="'+cls+'" points="'+h+'"/>';
  }
  function draw() {
    var t=watching?tick:today?b.length:a.length, z=run(m,a,watching?b.slice(0,t):b), max=watching?b.length:m.max;
    var pos=at(today?z.now:z.old,t), echo=at(z.old,t), next=at(z.old,t+1), stop=t===max, missing=[], dest=[], cells=root.querySelectorAll('[data-fr-cell]');
    var panel=root.querySelector('.fr-panel'), phase=watching?'기록':today?'오늘':'어제';
    var labels=['','1','2','3'];
    m.lamps.forEach(function(pair,j) {
      if (!z.lit[j] && (today || !pair.some(function(v){ return z.old.indexOf(v)>=0; }))) missing.push(j+1);
      if (today && !z.lit[j] && pair.indexOf(next)>=0) dest.push(pair[0]===next?pair[1]:pair[0]);
    });
    var ready=!missing.length;
    root.querySelector('.fr-track').innerHTML=track(z.old,z.old.length,'ghost')+(today?track(z.now,t,'current'):'');
    cells.forEach(function (el,i) {
      var rock=m.rocks.indexOf(i)>=0, html='', mark='', cls=rock?'rock':'water';
      var can=!watching && !stop && !rock && Math.abs(pos%5-i%5)+Math.abs(Math.floor(pos/5)-Math.floor(i/5))===1;
      m.lamps.forEach(function(pair,j) {
        if (pair.indexOf(i)<0) return;
        mark=(j+1)+'번 등불';
        var on=today?z.lit[j]:z.old.indexOf(i)>=0;
        cls+=' lamp p'+j+(on?' on':'')+(dest.indexOf(i)>=0?' goal':'');
        html='<i>'+labels[j+1]+'</i>';
        if (!today && n===1) html+='<small>'+(i===10?'불빛':'휘파람')+'</small>';
      });
      if (can) cls+=' near';
      if (i===pos || (today && i===echo)) cls+=' occupied';
      if (i===next && today && !stop) cls+=' next';
      el.className=cls;
      el.innerHTML=html;
      el.disabled=!can;
      el.setAttribute('aria-label',(i===pos?'내 배':rock?'바위':mark||'물길')+' '+(Math.floor(i/5)+1)+'행 '+(i%5+1)+'열');
    });
    function place(sel,x,show) {
      var el=root.querySelector(sel);
      el.hidden=!show;
      el.style.left=x%5*20+'%'; el.style.top=Math.floor(x/5)*20+'%';
    }
    place('.fr-old',echo,today && echo!==pos); place('.fr-now',pos,true);
    panel.querySelector('.fr-stat').innerHTML='<b>'+phase+' · '+t+'/'+max+'수</b><span>'+(today?'불 켠':'들른')+' 등불 '+(m.lamps.length-missing.length)+'/'+m.lamps.length+'</span>';
    var clock='', order={L:'←',U:'↑',D:'↓',R:'→',S:'·'};
    // 지나가는 등불 번호를 미리 보인다. 기록이 끝난 뒤에도 마지막 등불에서 기다릴 수 있다.
    var due=0, num=0, lost=0, future=[];
    for (var j=1;j<=max;j++) {
      var lamp=0, atJ=at(z.old,j);
      if (today || j<=t) m.lamps.forEach(function(pair,i) {
        if (pair.indexOf(atJ)<0) return;
        lamp=i+1;
        if (today && j>t && !z.lit[i]) {
          future[lamp]=true;
          if (!due) { due=j; num=lamp; }
        }
      });
      clock+='<i class="'+(j<=t?'past':today&&j===t+1?'next':'')+(lamp?' mark p'+(lamp-1):'')+'">'+(lamp || order[a.charAt(j-1)] || (today?'·':''))+'</i>';
    }
    if (today) missing.forEach(function(i) { if (!future[i]) lost=i; });
    panel.querySelector('.fr-clock').innerHTML=clock;
    var msg, act;
    if (watching) {
      msg=stop?story(k,n):'두 배가 동시에 같은 번호에 닿는 순간을 찾아보세요.';
      act=button('back','이전','',!t)+button('forward',stop?'다시 보기':'다음 수','fr-primary')+button('go'+n,'직접 젓기');
    } else {
      if (!today) {
        msg=ready?'이제 오늘로 건너가요. 어제의 배는 마지막 칸에서 기다려요.':stop?'해가 졌어요. 되돌려서 '+missing.join('·')+'번을 들러 보세요.':
          n===1?'배 옆의 밝은 칸을 눌러 불빛이나 휘파람으로 가세요.':'밝은 칸을 눌러 '+missing.join('·')+'번을 하나씩 밟아요. 기다릴 때는 쉬기.';
      } else {
        msg=stop?'한 박자 어긋났어요. 오늘만 다시 젓거나 어제의 길을 고쳐 보세요.':
          lost?'파란 배가 '+lost+'번을 지났어요. 무르거나 어제의 길을 고쳐 보세요.':
          dest.length?(dest[0]===pos?'지금 쉬면 '+num+'번이 켜져요.':cells[dest[0]].disabled?'파란 배가 '+num+'번에 닿아요. 멀면 어제의 길에 쉬기를 넣어 보세요.':'다음 수에 반짝이는 '+num+'번으로 가세요!'):
          '파란 배가 '+(due-t)+'수 뒤 '+num+'번에 닿아요. 반대편 '+num+'번에서 만나요.';
      }
      act=button('undo','무르기','',!t)+button('wait','쉬기','',stop)+
        (today ? button('edit','어제 수정') : button('today','오늘로 ›','fr-primary',!ready));
      if (stop && today) act=button('undo','무르기')+button('edit','어제 수정')+button('retry','오늘 다시','fr-primary');
    }
    var msgEl=panel.querySelector('.fr-msg');
    msgEl.textContent=msg;
    msgEl.classList.toggle('fail',!watching && (lost || (stop && !ready)));
    panel.querySelector('.fr-act').innerHTML=act;
  }
  function move(d) {
    if (watching || !m) return;
    var str=today?b:a, p=path(m,str);
    if (str.length>=m.max || step(p[str.length],d,m)<0) return;
    if (today) b+=d; else a+=d;
    var res=run(m,a,b);
    if (res.win) { finish(res); return; }
    U.A(res.lit.indexOf(b.length)>=0?'coin':'tap');
    draw();
  }
  o.addEventListener('click',function(e) {
    var btn=e.target.closest('button');
    if (!btn || btn.disabled || !o.contains(btn) || !o.isConnected) return;
    if (btn.hasAttribute('data-fr-cell')) {
      var p=path(m,today?b:a), dx=+btn.dataset.frCell-p[p.length-1];
      Object.keys(moves).forEach(function(d){ if (moves[d]===dx) move(d); }); return;
    }
    var cmd=btn.dataset.fr; if (!cmd) return;
    if (cmd==='wait') { move('S'); return; }
    U.A('tap');
    if (cmd==='home') home();
    else if (cmd==='l'||cmd==='r') { k=cmd; home(); }
    else if (cmd.indexOf('go')===0) intro(+cmd.slice(2));
    else if (cmd.indexOf('view')===0) take(+cmd.slice(4));
    else if (cmd==='start'||cmd==='again') start();
    else if (cmd==='hint') { root.querySelector('.fr-msg').textContent=m.hint; }
    else {
      if (cmd==='today'||cmd==='retry') { today=true; b=''; }
      if (cmd==='edit') { today=false; b=''; }
      if (cmd==='undo') { if (today) b=b.slice(0,-1); else a=a.slice(0,-1); }
      if (cmd==='back') tick=Math.max(0,tick-1);
      if (cmd==='forward') tick=tick>=b.length?0:tick+1;
      draw();
    }
  });
  o.onclose=function () {
    active=null;
    if (s===G.save) document.querySelectorAll('.menu:not(.ghost) [data-ferry]').forEach(function(el){ el.outerHTML=link(s); });
    var back=opener && opener.isConnected ? opener : document.querySelector('.menu:not(.ghost) [data-ferry]');
    if (back) back.focus({preventScroll:true});
  };
  home();
  return o;
};
})();
