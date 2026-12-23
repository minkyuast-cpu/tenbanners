// 두 사람 몫. 새 맹주의 빈 칸만 입혀 본다. 미리 본 두 벌은 입구가 열려 있는 동안만 기억한다.
(function () {
'use strict';
var DS = globalThis.DS, slots = ['w','a'];
function first(s,sc) {
  return sc && !sc.pit && !sc.stand && sc.gen >= 2 && DS.egActive(s) && !DS.egPassOn(s) &&
    s.eg.gen === sc.gen && !DS.egDone(s);
}
function own(s,h,id) {
  var old = DS.hlOf(s,id);
  return old && old.hc === h.id ? old : null;
}
function fits(h,id) {
  var g = DS.gear(id);
  return g && DS.gearFits(h.cls,g) && DS.canEquip(h,id);
}
// 같은 싸움터에서 곧장 입구를 열면 막 돌아온 장비가 아직 이 사람 앞으로 맡겨져 있기도 하다.
function reserved(s,h) {
  var held = DS.gbHeld(s);
  DS.gbHeldFor(s,h.id).forEach(function (id) { if (held[id]) held[id]--; });
  return held;
}
function spec(h,kit) { return DS.cmdSpec(Object.assign({},h,kit),true,h.ps); }
DS.homeKits = function (s,sc) {
  if (!first(s,sc)) return null;
  var h = s.chars[s.hero];
  if (!h || h.vac || h.down || (h.w && h.a)) return null;
  var held = reserved(s,h), base = spec(h,{}), old = {}, best = {}, trick = {};
  function take(group,g) {
    var k = g.slot;
    if (!group[k] || DS.gearScore(g,h) > DS.gearScore(DS.gear(group[k]),h)) group[k] = g.id;
  }
  Object.keys(s.gear).forEach(function (id) {
    if (!(s.gear[id] > (held[id] || 0)) || !fits(h,id)) return;
    var g = DS.gear(id);
    if (h[g.slot]) return;
    if (DS.hlOf(s,id)) {
      if (own(s,h,id)) take(old,g);
      return;
    }
    take(best,g);
    if (g.fx && g.fx.skills && g.fx.skills.some(function (k) {
      return DS.SKILLS[k] && base.skills.indexOf(k) < 0;
    })) take(trick,g);
  });
  var inherited = !!(old.w || old.a), a = Object.assign({},best,inherited ? old : trick);
  if (!a.w && !a.a) return null;
  // 같은 칸을 채울 수 있을 때만 두 벌을 낸다. 다른 쪽도 입어 보는 동안 맨몸이 되지 않는다.
  var kits = [a];
  if ((a.w !== best.w || a.a !== best.a) && (!a.w || best.w) && (!a.a || best.a)) kits.push(best);
  return { h:h, pid:h.pid, cls:h.cls, kits:kits, on:-1, base:base };
};
DS.homeWear = function (s,sc,p,i) {
  var h = s.chars[s.hero], kit = p && p.kits[i];
  if (!kit || !first(s,sc) || h !== p.h || h.pid !== p.pid || h.cls !== p.cls || h.vac || h.down || p.on === i) return false;
  var worn = p.kits[p.on] || {}, held = reserved(s,h);
  if (!slots.every(function (sl) {
    var id = kit[sl];
    if (!id) return true;
    if ((h[sl] || null) !== (worn[sl] || null) || !fits(h,id) || DS.gear(id).slot !== sl) return false;
    if (DS.hlOf(s,id) && !own(s,h,id)) return false;
    return h[sl] === id || s.gear[id] > (held[id] || 0);
  })) return false;
  slots.forEach(function (sl) { if (kit[sl] && kit[sl] !== h[sl]) DS.equip(s,h,kit[sl]); });
  DS.gbRelease(s,h.id);
  p.on = i;
  return true;
};
function gear(id,size) {
  return DS.iconHtml('gear',id,{size:size})+'<span>'+DS.ui.esc(DS.gear(id).name)+'</span>';
}
function effect(g,u,base,cls) {
  var sk = g.fx && g.fx.skills && g.fx.skills.filter(function (k) { return u.skills.indexOf(k) >= 0 && base.skills.indexOf(k) < 0; });
  if (sk && sk.length === 1 && sk[0] === 'slow') return '둔화 · 15초 동안 적의 게이지 회복을 늦춘다';
  if (sk && sk.length) return '기술 · '+sk.map(function (k) { return DS.SKILLS[k].name; }).join(', ');
  var t = DS.temper(g,false,cls);
  return t ? t.text : g.affix && g.affix.length ? g.affix[0].desc : '';
}
DS.homeHtml = function (s,p) {
  if (!p) return '';
  var h = p.h, esc = DS.ui.esc, a = p.kits[0], b = p.kits[1], common = '', name = '';
  slots.forEach(function (sl) {
    var hl = own(s,h,a[sl]);
    if (hl && !name) name = hl.n;
    if (b && a[sl] && a[sl] === b[sl]) common = '<div class="hw-same">두 차림 모두 '+gear(a[sl],22)+'</div>';
  });
  var cards = p.kits.map(function (k,i) {
    var active = p.on === i, u = spec(h,k), fx = '', pieces = '', bonus = [];
    slots.forEach(function (sl) {
      var id = k[sl], hl = own(s,h,id);
      if (!id || (b && a[sl] === b[sl])) return;
      pieces += '<span class="hw-gear">'+gear(id,30)+'</span>';
      if (hl) bonus.push(DS.hlStat(h.cls,sl)[1]+' +'+Math.round(100*DS.HL.step*DS.hlStep(hl))+'%');
      fx = fx || effect(DS.gear(id),u,p.base,h.cls);
    });
    var power = DS.hlStat(h.cls,'w'), guard = DS.hlStat(h.cls,'a');
    var edge = DS.temper(DS.gear(k.w && (!b || b.w !== a.w) ? k.w : k.a),false,h.cls);
    var title = bonus.length ? '유품 · '+bonus.join(' / ') : !i && b ? '기술 중심' : edge ? edge.name : b ? '내 차림' : '추천 차림';
    return '<button data-homekit="'+i+'" aria-pressed="'+active+'"><span class="hw-label">'+title+'</span>'+pieces+
      '<strong>'+power[1]+' '+u[power[0]]+' · '+guard[1]+' '+u[guard[0]]+'</strong>'+
      (fx ? '<span class="hw-fx">'+esc(fx)+'</span>' : '')+
      '<span class="hw-act">'+(active ? '✓ 착용 중' : '착용')+'</span></button>';
  }).join('');
  var line = '';
  if (p.on >= 0 && name) {
    var mar = h.cls === 'mar';
    line = p.on === 0 ? (mar ? '악! 빨간 끈은 풀지 않겠습니다!' : '끈만 새로 갈까 했는데… 이 매듭은 못 풀겠다.') :
      (mar ? '악! 가방 맨 위에 모셨습니다!' : '오늘은 제 걸로 갈게요. 가방에서 슬쩍 보세요.');
  }
  return '<section class="home-kit"><div class="hw-title">'+(name ? esc(name)+'의 유품' : '첫 출전 준비')+
    '<small>맹주의 빈칸만 착용</small></div><div class="hw-pair">'+cards+'</div>'+common+
    (line ? '<div class="hw-line"><b>'+esc(DS.heroCall(s))+'</b> '+line+'</div>' : '')+'</section>';
};
// 첫 승리 때 실제로 입은 것과 가방에 둔 것으로 갈린다. 다시 볼 때의 장비나 다음 맹주로 바뀌지 않는다.
DS.homeWin = function (s,out) {
  if (!out.eg || !out.eg.fresh || out.eg.n !== 1 || out.eg.g !== s.eg.gen) return;
  var h = s.chars[s.hero], worn = own(s,h,h.w) || own(s,h,h.a);
  var stored = Object.keys(s.gear).some(function (id) { return s.gear[id] > 0 && own(s,h,id); });
  if (worn || stored) s.eg.table = worn ? 'knot' : 'bag';
};
})();

// 문 앞 식당. 창밖의 시간과 상 위의 물건은 읽는 줄로만 고른다. 되감아도 같은 장면이다.
(function () {
'use strict';
var DS = globalThis.DS;
if (typeof document === 'undefined') return;
function lantern(x,y,r) {
  return '<g transform="translate('+x+' '+y+') scale('+r+')"><path stroke="#1b121d" stroke-width="3" d="M0 -180V0"/>'+
    '<circle r="93" fill="url(#hwLit)"/><path d="M0 20V44" stroke="#da5a3b" stroke-width="5"/>'+
    '<rect x="-18" y="-26" width="36" height="52" rx="13" fill="#e75c32"/><rect x="-12" y="-24" width="24" height="48" rx="10" fill="#ffa544"/>'+
    '<rect x="-6" y="-24" width="12" height="48" rx="7" fill="#ffdb7a"/><path d="M-17 -12H17M-18 0H18M-17 12H17" stroke="#bf452e" opacity=".6"/>'+
    '<path d="M-10 -25H10M-10 25H10" stroke="#542226" stroke-width="7"/></g>';
}
function bowl(x,y,r) {
  var steam = '';
  for (var j=0;j<3;j++) steam+='<path class="hw-steam" style="animation-delay:-'+j+'s" transform="translate('+(j*24-30)+' 0)" d="M0 -14 C-14 -42 24 -42 5 -77 C38 -45 -1 -35 0 -14" fill="#ffedd0" opacity=".42"/>';
  return '<g transform="translate('+x+' '+y+') scale('+r+')"><ellipse cx="6" cy="37" rx="63" ry="12" fill="#411c24" opacity=".7"/>'+
    '<rect x="-23" y="29" width="46" height="11" rx="3" fill="#77525b"/><path d="M-57 0Q-54 36 0 38Q54 35 57 0Z" fill="url(#hwBowl)"/>'+
    '<path d="M-52 11Q0 34 52 11M-48 17Q0 39 48 17" fill="none" stroke="#38546b" stroke-width="2"/>'+
    '<ellipse rx="57" ry="16" fill="#ffe7b1"/><ellipse rx="52" ry="13" fill="#794031"/><ellipse cy="3" rx="48" ry="10" fill="#dd7b33"/>'+
    '<path d="M-32 -3l19 -5 8 7-19 4ZM6 2l17 -7 9 4-14 8Z" fill="#ffdc87"/>'+
    '<path d="M-24 3l8 -4M-3 -6l3 6M7 8l7 -4M27 2l7 2" stroke="#72803c" stroke-width="4"/>'+
    '<path d="M-32 8l21 2M29 -5l12 3" stroke="#fff3af" stroke-width="2"/>'+steam+'</g>';
}
function plate(n) {
  var dusk = n===5 || n===10 || n===25, town='', wood='';
  for (var i=0;i<16;i++) {
    var y = 226+(i*29%41);
    town += '<path transform="translate('+(i*27)+' '+y+')" fill="#182339" d="M-7 39V0L8 -11L26 0V35Z"/>'+
      '<path stroke="#ffb165" stroke-width="4" d="M'+(i*27)+' '+(y+6)+'h4m5 0h3"/>';
  }
  for (i=0;i<16;i++) wood+='<path stroke="#ffe59d" stroke-width="1.2" opacity=".26" d="M'+(i*73%395-50)+' '+(304+i*8)+'l'+(20+i*21%94)+' -2"/>';
  return '<svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+
    '<defs><linearGradient id="hwSky" x2="0" y2="1"><stop stop-color="#0a142b"/><stop offset=".37" stop-color="'+(dusk?'#bd685b':'#375b79')+'"/><stop offset=".55" stop-color="'+(dusk?'#ffd17e':'#f2ae70')+'"/></linearGradient>'+
    '<radialGradient id="hwLit"><stop stop-color="#ffbd5a" stop-opacity=".78"/><stop offset="1" stop-color="#ff822d" stop-opacity="0"/></radialGradient>'+
    '<linearGradient id="hwBowl"><stop stop-color="#6c5462"/><stop offset=".3" stop-color="#c49579"/><stop offset=".72" stop-color="#ffe4a8"/><stop offset="1" stop-color="#b8745d"/></linearGradient>'+
    '<linearGradient id="hwWood" x2=".15" y2="1"><stop stop-color="#a65033"/><stop offset=".49" stop-color="#6b312c"/><stop offset="1" stop-color="#261a28"/></linearGradient></defs>'+
    '<rect width="400" height="480" fill="url(#hwSky)"/><circle cx="242" cy="155" r="60" fill="url(#hwLit)"/><circle cx="242" cy="155" r="22" fill="#fff0b7"/>'+
    '<path d="M0 206L80 157 130 208 176 182 246 227 310 163 400 220V300H0Z" fill="#37405a"/>'+
    '<path d="M0 232L66 194 158 239 231 212 289 229 400 180V280H0Z" fill="#232f4a"/>'+
    '<g fill="#17253a"><path d="M115 222V174H159V222ZM104 183L137 161 170 183Q137 191 104 183M123 165V146H151V165ZM111 154L137 138 163 154Q137 159 111 154M136 146V123L139 146Z"/>'+
    '<path d="M68 261V214H204V260H163V228H111V261ZM56 216L91 201H180L217 216Z"/></g>'+
    '<path stroke="#ffb35b" stroke-width="6" stroke-dasharray="4 3" d="M125 192H150M130 161H146"/>'+town+
    '<path d="M0 0H400V65Q192 97 0 60ZM0 253H400V266H0ZM0 280H400V300H0ZM0 28H47V314H0ZM353 31H400V310H353Z" fill="#1c1524"/>'+
    '<path stroke="#995034" stroke-width="4" d="M46 56V292M355 54V298M0 255H400"/>'+lantern(65,139,1.1)+lantern(331,118,.9)+
    '<path d="M0 294H400V480H0Z" fill="url(#hwWood)"/><path d="M0 327H400M0 374H400M0 436H400" stroke="#301b28" stroke-width="3"/>'+wood+
    '<ellipse cx="207" cy="313" rx="180" ry="100" fill="url(#hwLit)"/>'+bowl(123,308,.94)+
    '<g class="hw-second">'+bowl(270,310,1.04)+'</g><path stroke="#dfa163" stroke-linecap="round" stroke-width="4" d="M52 383l109 -14M54 392l110 -18"/>'+
    '<path d="M184 379l117 -8q47 -17 45 -1t-45 7l-117 7Z" fill="#f6c275"/>'+
    (n===5 || n===10 ? '<g transform="rotate(-8 193 343)"><path d="M90 276H300L324 393H70Z" fill="#e7bc77"/><path d="M109 305L142 323 158 319 253 365 267 344 288 343" fill="none" stroke="#8a5840" stroke-dasharray="5 4" stroke-width="4"/><path d="M130 356l20 -25 15 21 15 -13 7 15ZM179 314l28 -22 19 20Z" fill="#88523a"/><circle cx="288" cy="343" r="8" fill="#c44227"/></g>' :
      n===20 ? '<path d="M118 280H282L300 395H98Z" fill="#f3cb87"/><path stroke="#9c5730" stroke-width="2" d="M120 307H282M115 335H287M110 363H291"/><g fill="none" stroke="#bd4428" stroke-width="3"><circle cx="147" cy="321" r="9"/><circle cx="171" cy="321" r="9"/><circle cx="195" cy="321" r="9"/></g>' :
      n===25 ? '<path d="M89 371l132 -35M159 368l75 -24M142 371l74 -4" stroke="#fff6bb" stroke-width="9"/><path d="M182 346l96 -25M200 356l91 -24M211 367l91 -6" stroke="#739046" stroke-width="10"/>' : '')+'</svg>';
}
DS.homeStage = function (s,c,n) {
  var U=DS.ui, key=s.eg.table, pack=key==='bag';
  var bg=U.h('<div class="dr-frame" aria-hidden="true"><div class="dr-view hw-view">'+plate(n)+
    '<div class="hw-tag"><b></b><span></span></div></div><div class="dr-edge"></div>'+
    '<div class="dr-caption"><small><i></i>문 앞 식당　'+([1,5,10,15,20,25,30].indexOf(n)+1)+'화</small><strong>'+U.esc(c.name)+'</strong></div><div class="dr-meter"><b></b></div></div>');
  var card=bg.querySelector('.hw-tag'), bar=bg.querySelector('.dr-meter b');
  return { cls:'drama hw-story', bg:bg, kind:DS.stageKind, onLine:function (i,l,k,o,back) {
    var show=!!key && (n===1 && i===0 || n===20 && i>=4 || n===30 && (i===2 || i===3));
    var flip=show && n===30 && i===3;
    card.hidden=!show;
    card.querySelector('b').textContent=flip ? (pack ? '부엌으로' : '솔이에게') : '두 사람 몫';
    card.querySelector('span').textContent=flip ? (pack ? '꼭 앉혀서 먹일 것' : '네가 같이 먹어') : pack ? '싸 갈 것' : '두 분 자리';
    card.classList.toggle('turned',flip);
    o.classList.toggle('dr-still',!!(DS.G.quiet || U.calm() || back));
    bg.classList.toggle('hw-alone', n===1 && i>0 || n===15 && i<6 || n===30 && i<3);
    bg.classList.toggle('hw-near',show || i===c.lines.length-1);
    bar.style.width=(100*(i+1)/c.lines.length)+'%';
    if (flip && !back && !DS.G.quiet && !U.calm()) U.A('tap');
  }};
};
})();
