// 마지막 생방송. 첫 여정에서 실제로 이은 회선만 연다. 방송·구조 기록은 이번 싸움이 끝나면 사라진다.
(function () {
'use strict';
var DS = globalThis.DS;
DS.airAct = function (sv, sim, n, base) {
  return base;
  if (!sim || !sim.fin || sim.fin.gen >= 2 || !DS.chPick) return base;
  var pass = DS.chPick(sv, 3), hill = DS.chPick(sv, 13), gap = DS.chPick(sv, 24);
  if (!pass && !hill && !gap) return base;
  function take(scene, sub, a, b) {
    return { t: base.t, sub: sub, air: scene, l: [a,b].concat((base.l || []).slice(2)) };
  }
  function mic(name, text) { return ['radio', text, name]; }
  if (n === 1) return take('wire', '한빛탑 밑에서 28번의 숨소리가 샌다',
    ['herald', '여보세요. 거기 누구 있나?'], mic('윤슬', '끊지 마세요. 돌려 드릴게요.'));
  if (n === 2 && pass === 'a') return take('lamp', '문이 갈라진다. 고갯집에 불이 하나 남았다',
    ['herald', '저 집은 왜 안 내려가?'], mic('바르간', '내 부엌이야. 너 내려오면 끌게.'));
  if (n === 2 && pass === 'b') return take('whistle', '문이 갈라진다. 그 틈으로 휘파람 두 번',
    mic('바르간', '뭐가 무거워? 내가 질게.'), ['herald', '문짝도 되나? 경첩째로.']);
  if (n === 3 && hill === 'a') return take('flag', '왕이 깃대를 뽑았다. 맨 아래 삐뚤삐뚤 두 글자',
    ['king', '마루. 이런 분은 명부에 없는데.'], mic('옛 왕', '기울여 봐. ‘마’가 좀 누웠다.'));
  if (n === 3 && hill === 'b') return take('song', '문 너머의 노래에 낮은 화음이 붙는다',
    ['king', '그 이름, 누가 불러 준다고요?'], mic('옛 왕', '마루, 마루… 자넨 박자나 맞춰.'));
  if (n === 4 && gap === 'a') return take('step', '28번의 글씨가 지워진다. 의자 끄는 소리',
    ['king', '꼬마 손님. 의자 좀 낮춰 드려요?'], mic('막내 대공', '됐어요. 제 발판 가져왔어요.'));
  if (n === 4 && gap === 'b') return take('brothers', '28번이 운다. 열두 창에 한꺼번에 불이 든다',
    mic('이번 달 당번', '야! 오늘은 나 혼자잖아!'), mic('형들', '애가 우는데 달력이 보여?'));
  if (n === 5) return take('sun', '사슬이 풀린다. 김철수가 나팔을 두 손으로 쥔다',
    ['dawn', '윤슬아. 나, 집에 가고 싶다.'], mic('윤슬', '그 말, 온 동네에 다 나갔어요.'));
  return base;
};

// 왕이 쓰러지는 순간의 원래 승리 자막 안에서 2막의 부름에 답한다.
DS.airDawn = function (sv,sim,fallback) {
  return fallback;
  if (sim.fin.gen >= 2 || !sim.fin.dawn(sim)) return fallback;
  var pass=DS.chPick(sv,3);
  if (pass==='a') return '바르간 「내려와라. 둘이서 불 끄자.」';
  if (pass==='b') return '바르간 「문짝은 놔둬. 너부터 업자.」';
  return fallback;
};

// 폭발을 넘긴 당사자가 답한다. 약초를 건넨 동료가 보이지 않아도 부를 수 있게 이름을 넣는다.
DS.airThanks = function (sv,v,donor) {
  var ch=sv.chars[v.ch], cls=ch && ch.cls, nm=donor.name;
  if (cls==='mar') return '악! '+nm+'! 약초 잘 먹었습니다!';
  var words={
    inf:'다음엔 내 방패 뒤로 와!', cav:'돌아갈 땐 내 말 타!', fly:'위에서 네 손만 보였어.',
    pike:'한 손으로도 받았다!', arc:'내가 쏜 것보다 빨랐어!', cle:'오늘은 내가 신세 졌네.',
    mon:'이 쓴맛, 아직 살아 있군.', mag:'잠깐, 이거 뿌리째야?', sha:'쉿. 나 죽은 줄 알아.'
  };
  return nm+'! '+(words[cls] || '약초 고마워. 진짜 쓰다!');
};

// 전장의 마지막 점호. 폭발 전에 실제로 건네받은 약초만 기억한다.
// 이번 승리의 연출에만 한 줄을 갈아 끼운다. 원문과 다시 보기, 저장은 그대로 둔다.
DS.airRoll = function (sv, sim, pair, lines, loss) {
  if (!pair || !sim || !sim.fin || sim.fin.gen>=2 || sim.result!=='win') return lines;
  var u=sim.byId[pair.from], v=sim.byId[pair.to];
  if (!u || !v || u===v || v.dead || v.hp<=0 || !v.name || !u.name) return lines;
  var ch=sv.chars[v.ch], cls=ch && ch.cls;
  var answer={
    inf:'둘 다 여기 있어. 이번엔 내가 앞에 설게.',
    cav:'뒤에 타. 오늘은 걸어갈 사람 없어.',
    fly:'아래만 찾지 마! 우리 둘 지붕 위야.',
    pike:'내 창 끝 보여? 이쪽에 두 사람 더!',
    arc:'깃대에 화살 두 발. 우리 둘 몫이야.',
    cle:'늘 내가 먹였는데. 받는 쪽은 이렇게 쓰구나.',
    mon:'한 잎 받아먹고 두 발로 걷네. 나도 갈게.',
    mag:'방금 내 목소리 맞아. 떨리는 것까지 다.',
    sha:'우리 둘 그림자도 세면 넷이야. 둘만 적어.',
    mar:'악! 두 명 생존! 약초 맛은 보고하지 않겠습니다!'
  };
  var line=u.dead ? '네가 준 약초, 아직 입안에 남아 있어. 네 이름은 내가 부를게.' :
    loss ? '네 약초 덕에 왔어. 먼저 간 사람들 이름도 다 부르자.' :
    (answer[cls] || '약초 잘 받았어. 우리 둘 다 여기 있어.');
  return lines.map(function(l){return l && l.rollCall ? {w:v.name,t:u.name+', '+line,parcel:'herb'} : l;});
};

// 작은 판화. 같은 마을, 문이 열릴 때마다 달라지는 하늘과 물에 비친 불빛.
DS.airSky = function (n, scene) {
  var pal = [null,['#171637','#925278','#ffd7ae'],['#252045','#dd7245','#ffe093'],
    ['#092941','#388e94','#c5f9df'],['#0c0e24','#372c66','#c1baff'],['#843f66','#ffac5a','#fff5be']][n];
  var ink = '#100f21', glow = pal[2], sun = n === 5, x, y, i, a = [];
  function rect(x,y,w,h,c) { a.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'); }
  function path(d,c) { a.push('<path fill="'+c+'" d="'+d+'"/>'); }
  function disk(x,y,r,c) { a.push('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'); }
  function light(x,y,w,h) {
    a.push('<g fill="'+glow+'" opacity=".15"><circle cx="'+x+'" cy="'+y+'" r="5"/></g>');
    rect(x,y,w,h,glow);
  }
  for (i=0;i<41;i++) rect((i*71)%240,(i*i*11+7)%31,1,1,i%5?'#ffffff75':glow);
  x = sun ? 137 : 161;
  a.push('<g opacity=".12">'); disk(x, sun?34:19, sun?32:20,glow); a.push('</g>');
  disk(x,sun?34:19,sun?21:13,glow);
  if (n===4) disk(157,16,13,'#201c42');
  for (i=0;i<10;i++) rect(106+i*43%130,9+i*11%24,6+i*13%24,1,i%2?'#ffffff38':'#30163744');
  path('M0 22L34 14 64 33 86 15 123 35 139 27 160 36 208 13 240 31V52H0Z','#2c203c86');
  path('M0 27L40 34 77 22 103 34 112 29 142 43 164 36 172 39 194 28 199 31 240 15V54H0Z','#221833bf');
  for (i=0;i<31;i++) {
    x=i*8;y=36+(i*17)%8-Math.floor(Math.abs(15-i)*.55);
    path('M'+x+' '+y+'l5 -4 5 4v14h-10z','#201831');
    if(i%3 && n!==4) rect(x+2,y+2,2,2,glow);
  }
  rect(0,46,240,20,ink);
  for(i=0;i<49;i++) rect((i*73)%240,46+i*7%14,2+i*11%14,1,'#ffffff1a');
  for(i=0;i<13;i++) rect(118+(i*37)%38,46+i*5%13,2+i*7%11,1,pal[1]);
  path('M0 34L35 32 66 40 90 33 114 47 126 48 115 54 82 61H0ZM158 59L161 53 181 46 192 35 216 30 240 27V64H123Z',ink);
  // 강 위의 다리와 양쪽 언덕
  for(i=0;i<6;i++) rect(104+14*i,42,3,7,ink);
  rect(103,42,86,2,ink);
  for(i=0;i<12;i++) {
    x=105+7*i;rect(x,39,1,3,ink);
    if(scene==='brothers'||(scene==='step'&&i===6)) { light(x,38,2,2); rect(x,46+i%3,1,3,glow); }
  }
  // 갑천의 둥근 전망대. 막 하나마다 두 집이 다시 불을 밝힌다.
  a.push('<g data-hanbit="'+n+'">');
  path('M176 41L187 21H193L204 41H200L192 25V41H188V25L180 41Z',ink);
  path('M188 17L189 5H191L192 17Z',glow);
  rect(190,1,1,8,glow);
  path('M174 18L183 15H197L206 18L201 23H179Z',ink);
  rect(176,17,28,1,glow);
  for(i=0;i<10;i++)rect(180+2*i,19,1,2,i<2*n?glow:'#5c5772');
  rect(181,22,18,1,glow);
  if(sun)rect(189,23,2,18,glow);
  a.push('</g>');
  // 처마 두 채와 지붕 위 송신탑
  path('M157 37l11 -3 10 -8 12 8 12 3 -5 2h-35zM165 38h28v10h-28zM186 31l12 -4 10 -11 10 11 15 4 -5 2h-37zM194 32h30v11h-30z',ink);
  rect(207,12,2,8,ink);rect(204,14,8,1,ink);
  if(scene==='lamp') light(176,39,5,5);
  else if(n!==4) for(i=0;i<5;i++) light(198+4*i,34,2,4);
  path('M70 39L79 9H81L90 39H87L80 15L73 39ZM56 20L79 9V10L56 21ZM80 9L109 24V25L80 10Z',ink);
  for(i=0;i<5;i++) rect(77-i,17+i*4,7+2*i,1,ink);
  rect(79,4,2,9,ink);light(79,3,2,2);
  if(scene==='flag') path('M81 5l8 -2 10 2 10 -1 -6 5 4 5 -9 1 -9 -3 -8 2z',glow);
  if(scene==='whistle'||scene==='wire') {
    for(i=1;i<=(scene==='wire'?1:2);i++) a.push('<path fill="none" stroke="'+glow+'" d="M'+(84+i*5)+' 2q'+(4+2*i)+' 6 0 12"/>');
  }
  if(scene==='song') for(i=0;i<3;i++) path('M'+(96+i*12)+' '+(11+5*(i%2))+'h3v-6l4 1v2l-3 -1v7h-4z',glow);
  if(sun) for(i=0;i<4;i++) path('M'+(109+i*7)+' '+(10+i*5%8)+'l3 1 4 -2 -4 4z',ink);
  return '<div aria-hidden="true" class="airSky" style="background:linear-gradient('+pal[0]+','+pal[1]+' 66%)"><svg viewBox="0 0 240 60" preserveAspectRatio="none" shape-rendering="crispEdges">'+a.join('')+'</svg></div>';
};

// 피해를 직접 굴리지 않는다. 장비가 가로채거나 버티기 전의 위험을 살핀다.
function risk(s,v) {
  var c=s.fin.cnt, f=DS.FINAL.p5, sh=v.buffs && v.buffs.shd;
  if (v.dead || v.veil || v._invT>c.end || v.hp>=v.mhp) return -1;
  var p=sh && sh.t>c.end-s.t ? sh.p : 0;
  if (!c.ward && s.fin.dawn(s)) p=Math.max(p,Math.round(v.mhp*f.ward));
  var hit=Math.max(1,Math.round(v.mhp*f.blast));
  if (s.heroId===v.id && s.tac && s.tac.a && s.tac.a.heroTake) hit=Math.round(hit*s.tac.a.heroTake);
  return (hit-v.hp-p)/v.mhp;
}
function ready(s,u,v) {
  return !u.dead && !u.veil && !u.casting && !u.rsv && !u.rsvU && !u.evadeAim &&
    u.gauge>=s.itemCost(u) && u.busy<s.fin.cnt.end-s.t && DS.fpDist(u,v)<=2;
}
DS.airValid = function (s,u,v,tid) {
  var c=s.fin && s.fin.cnt;
  return !!(c && c.tid===tid && c.end>s.t && !s.result && v && risk(s,v)>=0 && ready(s,u,v));
};
DS.airAid = function (s) {
  var c=s.fin && s.fin.cnt;
  if (!c || s.result || c.end<=s.t || !(s.inv.herb>0)) return null;
  var team=s.cmds(), best=null, danger=-1;
  if (team.some(function (u) { return u.order && u.order.t==='item' && u.order.key==='herb'; })) return null;
  team.forEach(function (v) {
    var d=risk(s,v), score=-1;
    if (d<0 || d<=danger) return;
    team.forEach(function (u) {
      if (u.order || !ready(s,u,v)) return;
      var rank=(u.fx && u.fx.itemUp || 0)*100+(u===v?1:0);
      if (rank<=score) return;
      score=rank; danger=d; best={from:u,to:v,tid:c.tid};
    });
  });
  return best;
};

function option(g) {
  if (g.hold || g.ending || g.aim || g.itemsOpen || !g.sim) return null;
  return DS.airAid(g.sim);
}
function sign(a) { return a && [a.tid,a.from.id,a.to.id].join('/'); }
function wire(g,el,give) {
  var b=el.querySelector('button'), pressed=null;
  b.addEventListener('pointerdown',function () { pressed=b.dataset.aid; });
  b.addEventListener('pointercancel',function () { pressed=null; });
  b.addEventListener('click',function (ev) {
    ev.stopPropagation();
    var mark=pressed || b.dataset.aid, a=option(g);
    pressed=null;
    if (!a || !el.isConnected || b.hidden || sign(a)!==mark || el._airSim!==g.sim) return;
    give(a.from,'herb',a.to,a.tid);
    b.hidden=true; el._airKey=null;
  });
  el._airSim=g.sim;
}
// 한 번 연 단추는 숫자가 바뀌어도 바꾸지 않는다. 손을 뗄 때 대상과 사용자를 다시 확인한다.
DS.airHud = function (g,give) {
  var s=g.sim, el=document.getElementById('fincount');
  if (!el || !el.classList.contains('on')) return;
  if (!el._airSim) wire(g,el,give);
  var c=s.fin.cnt, b=el.querySelector('button'), a=option(g), key=sign(a);
  var msg=c.ward ? (el._airWard ? '전원 방패 발동' : '방패 없음') : s.fin.dawn(s) ? '전원 방패 대기' : '방패 없음';
  if (el._airLine!==msg) { el.querySelector('.airWard').textContent=msg; el._airLine=msg; }
  if (key===el._airKey) return;
  el._airKey=key;
  b.hidden=!a;
  if (!a) return;
  b.dataset.aid=key;
  var label=(a.from===a.to?'':a.from.name+' → ')+a.to.name;
  b.querySelector('strong').textContent=label;
  b.setAttribute('aria-label',label+' 약초 1개 사용');
};
})();
