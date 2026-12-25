// 내 등은 네가. 실제로 맞은 한 수와 그 뒤의 동료를 기억한다.
// 따로 행동시키지 않는다. 이미 쓰기로 한 공격에서 닿는 표적만 바꿀 수 있다.
(function () {
'use strict';
var DS = globalThis.DS;
function actor(u) { return !!(u && !u.dead && u.role === 'cmd' && u.side === 'ally' && !u.arena); }
function foe(v) { return !!(v && v.side === 'enemy' && !v.veil && !v.gone && !v.dead); }
function windowOfHit() { return (DS.BAL.combo && DS.BAL.combo.win) || 3; }
DS.duetStart = function (s, sc) {
  if (!sc || sc.pit || sc.stand || s.mode !== 'scn' || s.expRound) return;
  s.duet = { sc:sc.id, last:{}, next:0 };
};
// 사람이 내린 공격 지시와 직접 겨눈 기술만. 고른 적에게 첫 피해가 들어와야 신호가 열린다.
DS.duetCall = function (s, u, o) {
  var d = s.duet;
  if (!d || !actor(u)) return;
  var id = o && (o.t === 'attack' ? o.tid : o.t === 'skill' && DS.SKILLS[o.id] && !DS.SKILLS[o.id].ult ? o.tid || o.wind : null);
  d.call = d.open = d.link = null;
  if (id && foe(s.byId[id])) d.call = { a:u.id, id:id, order:o };
};
function partner(s,u) {
  var d = s.duet, p = d && d.open;
  if (!p || p.sent || p.end < s.t || p.a === u.id || !actor(u) || !u.auto || u.order || u.rsv || u.rsvU ||
      u.evadeAim || u.holdT > s.t || u.casting || s.result || !actor(s.byId[p.a])) return null;
  var v = s.byId[p.id];
  return foe(v) && v.aggro && !s.dz.ally[u.y*s.w+u.x] ? v : null;
}
DS.duetTarget = function (s,u,old,S) {
  var v = partner(s,u);
  if (!v || !old || old === v) return old;
  var dist = DS.fpDist(u,v);
  if (!S) return dist >= u.rng[0] && dist <= s.reach(u) ? v : old;
  // 돌진과 밀기처럼 자리를 바꾸는 수, 가호, 필살기와 예약은 양보하지 않는다.
  if (S.ult || S.item || S.ride || S.dash || S.leap || S.back || !S.rng || S.side === 'ally' || !S.eff || !S.eff[0] || S.eff[0].t !== 'dmg' ||
      S.eff.some(function (e) { return e.t === 'push' || e.t === 'pull' || e.t === 'blink'; })) return old;
  if (S.tg === 'enemy' && !S.area && foe(old)) return dist >= S.rng[0] && dist <= S.rng[1] ? v : old;
  if (!DS.windSkill(u,S)) return old;
  // 둘 이상을 맞힐 수 있던 기술을 한 명에게 낭비하거나, 잠든 다음 무리를 깨우지 않는다.
  var plan = DS.windPlan(s,u,S,v);
  if (!plan || plan.ids.some(function (id) { return !s.byId[id].aggro; })) return old;
  var near = DS.fpNear(old,u.x,u.y);
  return plan.ids.length >= s.victims(u,S,s.areaTiles(u,S,near.x,near.y)).length ? {x:plan.x,y:plan.y} : old;
};
function record(s,a,b,v,e,kind,rank,start,first) {
  var d = s.duet, best = d.best;
  var m = { a:a.id, b:b.id, id:v.id, k:kind, rank:rank, t:s.t, start:start, first:first, event:e, ax:a.x, ay:a.y, bx:b.x, by:b.y, x:v.x, y:v.y };
  if (!best || s.t - best.start > 54 || rank > best.rank || (rank === best.rank && (kind === 'call' || e.v > best.event.v))) d.best = m;
  if (s.t >= d.next || (kind === 'call' || rank===7) && s.t >= d.next - 4) {
    d.flash = m; d.next = s.t + 7;
  }
}
// 쓰러질 때까지 원수를 쫓지 않는다. 엔진에서 방금 때린 적을 기억하는 동안에만 되갚는다.
DS.duetCover=function (s,u,p,v,e,k) {
  record(s,u,p,v,e,k,7,s.t);
  if (s.duet.best.event===e) s.duet.best.help=true;
};
DS.duetHit = function (s,u,v,e,skill) {
  if (actor(v) && foe(u) && e.v>0 && !/^(poison|burn|reflect)$/.test(e.type)) {
    var hurt=s.duet.hurt || (s.duet.hurt={});
    hurt[v.id]={id:u.id,until:u.prov};
  }
  if (!actor(u) || !foe(v) || e.v <= 0 || /^(poison|burn|reflect)$/.test(e.type)) return;
  var d = s.duet, call = d.call, p = d.open, prev = d.last[v.id], span = windowOfHit();
  var reply = p && p.id === v.id && p.a !== u.id && p.end >= s.t && actor(s.byId[p.a]);
  if (reply) {
    record(s,s.byId[p.a],u,v,e,'call',6,p.t,p.v); d.open = null;
  } else if (prev && prev.a !== u.id && s.t - prev.t <= span && actor(s.byId[prev.a])) {
    var caught = u.hp <= u.mhp * 0.3 || s.byId[prev.a].hp <= s.byId[prev.a].mhp * 0.3;
    record(s,s.byId[prev.a],u,v,e,caught ? 'tight' : v.role === 'boss' ? 'boss' : 'pair',
      caught ? 4 : v.role === 'boss' ? 3 : v.hp <= 0 ? 2 : 1,prev.t,prev.v);
  }
  d.last[v.id] = {a:u.id,t:s.t,v:e.v};
  if (call && call.a === u.id && call.id === v.id && (u.order === call.order || call.until >= s.t)) {
    // 일반 공격, 반사, 다른 기술의 늦은 타격으로 연계 단추를 열지 않는다.
    var c=v.cmb;
    if (skill && call.order.t==='skill' && call.order.id===skill && c && c.by===u.id && c.t===s.t) {
      d.link={id:v.id,c:c};
      if (call.order.link && c.n>call.order.link.n) d.reply={from:c.from,by:c.by,sk:skill,mark:!!v.st.mark};
    }
    d.call = null;
    if (v.hp > 0) d.open = {a:u.id,id:v.id,t:s.t,v:e.v,end:s.t+span};
  }
};
// 회복량이 0인 경우, 자기 회복, 이미 여유가 있는 동료는 구조로 세지 않는다.
DS.duetHeal = function (s,u,v,e) {
  if (actor(u) && actor(v) && u !== v && e.v > 0 && v.hp - e.v <= v.mhp * 0.4) record(s,u,v,v,e,'aid',5,s.t);
};

// 오른쪽 사람이 싸움 끝에 건넨 말. 다음에 둘이 함께 길을 나설 때 왼쪽 사람이 답한다.
// 같은 두 사람의 다음 싸움에서는 그 뒤 이야기를 들려준다.
var lines = {
  prayer:[
    ['허 의원, 등에도 눈이 달렸소?', '난 분명 속으로만 자넬 불렀는데.', '스님, 관세음 다음이 저였어요.'],
    ['오늘은 허 의원 이름 안 불렀소.', '그런데 어찌 알고 왔소?', '염주 소리가 딱 멎더군요.']
  ],
  clinic:[
    ['허 의원, 이 등불은 얼마요?', '돈도 안 받고 내 일까지 한다고?', '스님도 한 번쯤은 늦잠을 주무셔야죠.'],
    ['새벽 종 치는 법은 아시오?', '온 마을이 한밤에 깼다던데.', '세 번이었군요. 전 세 시인 줄…']
  ],
  answer:[
    ['내가 맞은 건 어떻게 봤어?', '등 돌리고도 어떻게 알았어?', '네가 아프면 꼭 내 이름부터 부르잖아.'],
    ['이번엔 안 불렀는데도 오네.', '어떻게 알았어? 입도 안 열었어.', '네가 조용하면 큰일 난 거지.']
  ],
  lamp:[
    ['불빛 안에선 칼 소리가 빗소리 같아.', '어젯밤엔 비가 오길 기다렸어.', '잠이 안 오면 등불을 빌려줄게.'],
    ['불 끄지 마. 아직 여기 있어.', '나 때문에 밤새 켜 뒀어?', '덕분에 밀린 편지 다 썼다.']
  ],
  pulse:[
    ['세 번째엔 나도 숨이 돌아오더라.', '하나, 둘… 어제 그 호흡 맞아?', '셋에 내쉬거라. 얼굴이 벌겋다.'],
    ['내 맥은 왜 네 주먹에서 뛰어?', '오늘은 내가 박자 짚어 줄까?', '좋지. 어제부터 손이 떨려서 말이다.']
  ],
  thread:[
    ['남의 기운이라 그런가. 입맛이 돌아.', '아침에 두 그릇 먹었어. 혹시 그거…', '그건 그냥 네 식탐이야.'],
    ['그 실, 끊어지는 줄 알았어.', '어제 손에 이 자국은 뭐야?', '네가 안 놓는 통에 매듭을 지었지.']
  ],
  bowking:[
    ['흰 깃은 전하 뒤로만 쏘겠습니다.', '전하, 어젠 왜 자꾸 뒤를 보셨습니까?', '흰 깃이 보여서. 내가 너무 앞에 나갔지?'],
    ['전하. 흰 깃을 다 썼습니다.', '오늘은 검은 깃밖에 없습니다.', '…오늘은 네 뒤에서 가마.'],
    ['오늘은 한 발도 안 쐈습니다.', '오늘도 제 뒤에 숨으시렵니까?', '숨다니. 네 등을 지킨 게 누구더라?']
  ],
  sejong:[
    ['내가 손을 들면 한 발. 알겠느냐?', '어젠 왜 안 쏘았느냐?', '전하, 재채기하시는 줄 알았습니다.'],
    ['신호를 한 글자로 정했다. 쏴.', '깃발 글씨가 좀 작으냐?', '쏘라는 건지 쑤시라는 건지…']
  ],
  jumong:[
    ['화살 하나 빌려줘. 마지막 거였어.', '어제 빌린 한 발, 여기 있어.', '내가 쏴 볼래. 활도 좀 빌려줘.'],
    ['내 활, 품에 안고 잤어?', '오늘은 네가 쏴 볼래?', '응. 내 뒤에 좀 서 줘. 많이 떨려.']
  ],
  arc:[
    ['네 소매도 같이 꿰맸어. 미안.', '어제 꿰맨 데 괜찮아?', '오늘은 걷어 왔어. 양쪽 다.'],
    ['화살 깃에 네 이름을 써 놨어.', '이렇게 작게 써도 보여?', '응. 네 이름도 써. 같이 돌아오자.']
  ],
  cav:[
    ['얘가 네 휘파람에만 달려가.', '대체 무슨 수를 쓴 거야?', '당근. 네 주머니에도 넣어 뒀어.'],
    ['당근 먹고 나더니 날 자꾸 물어.', '내 장갑에 이빨 자국 좀 봐.', '내 몫도 줄게. 손은 꼭 펴고 줘.']
  ],
  mag:[
    ['네 눈썹은 원래 그랬나?', '내가 눈썹 한쪽 그려 줄까?', '차라리 이쪽도 태워 줘. 똑같이.'],
    ['눈썹 그릴 먹 구해 왔어.', '어때, 거울 좀 볼래?', '비뚤어졌어. 오른쪽만 부탁해.']
  ],
  mar:[['악! 신호보다 발이 빨랐습니다!', '악! 이번엔 발을 보십시오!', '알았어. 장화에 끈부터 묶자.']],
  leadmar:[['뒤에서 부르니까 좀 듣지?', '나 목이 다 쉬었어.', '악! 오늘은 작은 소리도 듣겠습니다!']],
  medicine:[
    ['허 의원. 이 탕약은 무슨 맛인가?', '꿀을 한 술만 타 주면 안 되겠나?', '전하. 어제 세 술 타 드렸습니다.'],
    ['오늘 약은 달구나. 솜씨가 늘었어.', '그 약 한 그릇 더 주게.', '그건 식혜입니다. 약은 여기 있고요.'],
    ['의원도 가끔은 앓겠지.', '오늘은 내가 맥을 짚어 주마.', '…그럼 잠시 손을 빌리겠습니다.']
  ],
  aid:[
    ['이거… 네 혼례 때 쓰던 비단 아냐?', '나 이거 빨아 왔어.', '붕대로 쓴 걸 또 쓰게? 그냥 가져.'],
    ['이번엔 왜 멀쩡한 손도 감아?', '이 손까지 감으면 칼은 누가 쥐어?', '내가 쥘게. 넌 내 소매나 잡고 걸어.']
  ],
  tight:[
    ['아까 네 숨소리가 뚝 끊겨서.', '한 번만 이름 불러 봐.', '여기 있어. 오늘도 대답할게.'],
    ['오늘은 네가 날 불렀네.', '내 이름, 한 번 더.', '돌아오면 질리도록 불러 줄게.']
  ],
  boss:[
    ['방금 네 뒤에 숨은 거 들켰어?', '이번엔 네가 앞장설 거지?', '응. 대신 어제처럼 내 허리띠는 놓고.'],
    ['내가 끝내면 한턱낸다며.', '내가 먹고 싶은 건 좀 비싼데.', '살아만 와. 가게를 통째로 사 줄게.']
  ],
  pair:[
    ['너도 왼손잡이였어?', '우리 또 팔꿈치 부딪히겠는데.', '이쪽에 서. 빈 쪽은 내가 볼게.'],
    ['몰래 나랑 보폭 맞추지?', '나 걸음 느린 거 어떻게 알았어?', '네 발에 물집 잡힌 것도 알아. 업혀.'],
    ['방금 내 이름 불렀어?', '아무도 그렇게 불러 준 적 없어서.', '내가 처음이야? 한 번 더 불러 줄까?']
  ]
};
var titles = {answer:'내 이름을 부르면',lamp:'우산이 된 등불',pulse:'셋에 내쉬어',thread:'손에 감은 실',call:'내 등은 네가', aid:'놓지 않은 손', tight:'한 발 늦었더라면', boss:'거인의 그늘', pair:'같은 곳을 보다'};
function cast(s,n) {
  var ch = s.chars && s.chars[n];
  if (!ch || ch.down || ch.vac || !s.party || s.party.indexOf(ch.id) < 0) return null;
  var who = DS.bearer(s,ch,1);
  if (!who) return null;
  var wi = DS.wiOf(who), id = n === s.hero ? ch.pid : who.id;
  if (id == null) return null;
  return {key:(n === s.hero ? 'h' : 'm') + id + '/' + wi, name:DS.charName(ch,s), wi:wi, cls:ch.cls};
}
function script(a,b,k) {
  if (b.cls === 'mar') return 'mar';
  if (a.cls === 'mar') return 'leadmar';
  if (a.wi==='heojun' && b.wi==='seosan') {
    if (k==='answer') return 'prayer';
    if (k==='lamp') return 'clinic';
  }
  if (k==='answer' || k==='lamp' || k==='pulse' || k==='thread') return k;
  if (k === 'aid' && a.wi === 'heojun' && b.wi === 'sejong') return 'medicine';
  if (k === 'aid' || k === 'tight') return k;
  if (a.wi === 'sejong' && b.wi === 'jumong') return 'bowking';
  if (b.wi === 'sejong' || b.wi === 'jumong') return b.wi;
  if (k === 'boss') return k;
  return /^(mag|arc|cav)$/.test(b.cls) ? b.cls : 'pair';
}
function valid(m) {
  return m && Number.isSafeInteger(m.a) && Number.isSafeInteger(m.b) && m.a !== m.b &&
    typeof m.ap === 'string' && m.ap.length < 96 && typeof m.bp === 'string' && m.bp.length < 96 &&
    Number.isSafeInteger(m.g) && typeof m.key === 'string' && Object.prototype.hasOwnProperty.call(lines,m.key) &&
    Number.isInteger(m.i) && m.i >= 0 && m.i < lines[m.key].length;
}
DS.duetClean = function (s) {
  var m = s.duetStory;
  if (!valid(m)) delete s.duetStory;
  else s.duetStory = {a:m.a,b:m.b,ap:m.ap,bp:m.bp,g:m.g,key:m.key,i:m.i};
};
DS.duetWin = function (g) {
  var s = g.save, sim = g.sim, d = sim && sim.duet, old = s.duetStory;
  if (!d) return;
  delete s.duetStory;
  if (!d.best || d.best.start < sim.t - 60 || DS.battleLoss(g) || (g.lineageQ || []).some(function (e) { return e && e.t === 'death'; })) return;
  var m = d.best, u = sim.byId[m.a], v = sim.byId[m.b];
  if (!actor(u) || !actor(v)) return;
  var a = cast(s,u.ch), b = cast(s,v.ch);
  if (!a || !b) return;
  var key = script(a,b,m.k), gen = DS.egGen(s);
  var i = valid(old) && old.ap === a.key && old.bp === b.key && old.key === key && old.g === gen ? (old.i + 1) % lines[key].length : 0;
  s.duetStory = {a:u.ch,b:v.ch,ap:a.key,bp:b.key,g:gen,key:key,i:i};
  d.feature = {title:titles[m.k], a:a.name, b:b.name, first:m.first, say:lines[key][i][0]};
  if (m.help) d.feature.help=true;
};
DS.duetGate = function (s, sc) {
  var m = s.duetStory;
  if (!valid(m) || !sc || sc.pit || sc.stand || m.g !== DS.egGen(s) || s.opt && s.opt.bark === false) return '';
  var a = cast(s,m.a), b = cast(s,m.b);
  if (!a || !b || a.key !== m.ap || b.key !== m.bp) return '';
  var q = lines[m.key][m.i], esc = DS.ui.esc;
  return '<div class="duet-walk"><div><b>' + esc(b.name) + '</b>' + q[1] + '</div><div><b>' + esc(a.name) + '</b>' + q[2] + '</div></div>';
};

// 같은 두 궤적을 전장과 필름의 서로 다른 투영에 그린다. 전투의 난수는 읽지 않는다.
DS.duetTrail = function (g,p,a,b,v,heal,size,lite) {
  if (p < 0 || p >= 1) return;
  var gold = '#ffce68', blue = heal ? '#74ffb6' : '#5ef4ff';
  g.save();
  g.translate(v.x,v.y);
  g.scale(size,size);
  g.lineCap = 'round';
  function trace(u,side,col) {
    var x = (u.x-v.x)/size, y = (u.y-v.y)/size, length = Math.hypot(x,y);
    if (length < 1) return;
    var bend = side * Math.min(13,length*0.28);
    g.save(); g.rotate(Math.atan2(y,x));
    var tip = Math.min(1,0.35+p*4), tail = Math.max(0,p*1.45-0.25);
    for (var j=lite ? 1 : 0; j<2; j++) {
      g.globalAlpha = (1-p)*(j ? 0.98 : 0.27);
      g.strokeStyle = col; g.lineWidth = j ? 1.05 : 3.8; g.beginPath();
      for (var k=0; k<=12; k++) {
        var t = tail + (tip-tail)*k/12;
        g.lineTo(length*(1-t),4*bend*t*(1-t));
      }
      g.stroke();
    }
    g.restore();
  }
  trace(a,1,gold); trace(b,-1,blue);
  g.rotate(-0.18);
  for (var i=0; i<8; i++) {
    g.rotate(Math.PI/4);
    var r = 1 + 11*p, l = (i%2 ? 8 : 14)*(1-p);
    g.globalAlpha = (1-p)*0.95;
    g.fillStyle = i%2 ? blue : gold;
    g.beginPath(); g.moveTo(r*0.5,0); g.lineTo(r+2,1.2); g.lineTo(r+l,0); g.lineTo(r+2,-1.2); g.fill();
  }
  g.restore();
};
DS.duetDraw = function (view,g) {
  var d = view.sim.duet, m = d.flash;
  if (DS.cineMode() === 'off') return;
  var s = view.sim, p0 = d.open, target = p0 && view.vu[p0.id];
  // 내가 고른 적이 아직 살아 있을 때만 두 색의 조준쇠가 서로 가까워진다.
  if (target && p0.end >= s.t && !s.result && foe(target.u) && actor(s.byId[p0.a])) {
    var gap = view.calmN ? 10 : 8 + 4 * (p0.end-s.t) / windowOfHit();
    g.save(); g.translate(target.x*16+8,target.y*16+6);
    g.lineWidth=1.25; g.lineJoin='round';
    for (var j=0;j<2;j++) {
      g.strokeStyle=j ? '#74f4ff' : '#ffcf68';
      g.beginPath(); g.moveTo(-gap-3,-3); g.lineTo(-gap,0); g.lineTo(-gap-3,3); g.stroke();
      g.rotate(Math.PI);
    }
    g.restore();
  }
  if (!m || view.calmN) return;
  if (view.duetMoment !== m) {
    view.duetMoment = m; view.duetAt = view.time;
    if ((m.help || m.k === 'call' || m.k === 'aid') && !DS.G.quiet && !s.result) {
      DS.Audio.sfx('star');
      var sv=DS.G.save, mate=s.byId[m.k==='aid' ? m.a : m.b], ch=mate && sv.chars[mate.ch];
      if (ch && !mate.dead && (!sv.opt || sv.opt.bark !== false) && view.bark && !(view.barks && view.barks.length) &&
          !(view.duetSpoke > view.time)) {
        var voice = {mar:'악! 뒤를 맡겠습니다!',arc:'깃을 봐!',mag:'숙여!',cav:'길 좀 터 줘!',pike:'한 걸음만 더!',fly:'머리 위다!'};
        var reply={answer:'어떻게 봤어?',lamp:'불빛이 따뜻해.',pulse:'셋, 후우!',thread:'그 실 놓지 마!'};
        view.bark(mate.id,m.help ? (ch.cls==='mar'?'악! 살았습니다!':reply[m.k]) : m.k==='aid' ? '내 목소리 들려?' : voice[ch.cls] || '뒤는 내게 맡겨!',1.25);
        view.duetSpoke = view.time + 9;
      }
    }
  }
  var p = (view.time-view.duetAt)/0.62;
  if (p >= 1) return;
  function pos(id,x,y) {
    var u = view.vu[id];
    return {x:(u ? u.x : x)*16+8, y:(u ? u.y : y)*16+5};
  }
  DS.duetTrail(g,p,pos(m.a,m.ax,m.ay),pos(m.b,m.bx,m.by),pos(m.id,m.x,m.y),m.k==='aid',1,view.lite);
};
function portrait(btn,u,side) {
  var spr = DS.unitSprite(u), flip = side === 'right', opt = { bust:1, flip:flip };
  var name = DS.unitSpriteName ? DS.unitSpriteName(u) : spr[0];
  var src = DS.ART === 'new' && DS.artCanvas && DS.artCanvas(name,spr[1],opt);
  if (!src) src = DS.spriteCanvas(name,spr[1],{ hd:1, flip:flip });
  if (!src || !src.width) return;
  var cv = document.createElement('canvas');
  cv.width = src.width; cv.height = src.height;
  cv.getContext('2d').drawImage(src,0,0);
  cv.className = 'duet-' + side;
  btn.appendChild(cv);
  return cv;
}
DS.duetPortrait=portrait;
DS.duetCard = function (btn,sim,at,icon) {
  var d = sim.duet, m = d.best, f = d.feature, esc = DS.ui.esc;
  var talk = !(DS.G.save.opt && DS.G.save.opt.bark === false);
  btn.parentNode.classList.add('duet-result');
  btn.classList.add('duet-cut');
  if (!DS.calmFx() && !DS.fxLite() && DS.cineMode() !== 'off') btn.classList.add('duet-rise');
  btn.innerHTML = '<em>' + icon + '전장의 필름　' + at + '</em><strong>' + f.title + '</strong>' +
    '<div class="duet-cast"><div>' + esc(f.a) + '</div> × <div>' + esc(f.b) + '</div></div>' +
    (talk ? '<div class="duet-say">“' + f.say + '”</div>' : '');
  portrait(btn,sim.byId[m.a],'left'); portrait(btn,sim.byId[m.b],'right');
};
})();
