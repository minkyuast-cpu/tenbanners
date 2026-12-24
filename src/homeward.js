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
// 밤 학교가 만든 종이 인형. 얼굴과 소품은 장면 좌표로 고정해 뒤로 넘겨도 같은 자리에 선다.
function group(x,y,z,body) {
  return '<g transform="translate('+x+' '+y+') scale('+z+')">'+body+'</g>';
}
function doll(who,x,y,z,flip,tear) {
  var hat=who==='guard'||who==='watcher', guard=hat||who==='guest', small=who==='sol', gray=who==='gran', hair=gray?'#a39cb0':'#47243a',
      coat=guard?'#365272':small?'#e44c39':gray?'#775275':'#207873';
  var head=hat ?
    '<path d="M-32 -6Q-32 -44 0 -44T32 -6Z" fill="#354267"/><path d="M-13 -39Q-25 -34 -25 -19" fill="none" stroke="#7987ab"/>'+
    '<path d="M-5 -43Q-10 -70 -29 -55Q-10 -58 -19 -39Q-12 -39 0 -46" fill="#ff6850"/><circle cy="-46" r="5" fill="#fbd38a"/>'+
    '<path fill="#e59950" d="M-34 -18H32L39 -10L-34 -7Z"/><path fill="#ffdf8b" d="M0 -13L9 -28L17 -13L9 -5Z"/>'+
    '<path fill="#354267" d="M-33 -7H-14L-17 14L-34 19Z"/><path d="M-31 0L-17 -2M-31 7L-18 5" stroke="#8293af" stroke-width="2"/>' :
    (guard?'':'<circle cx="-22" cy="-25" r="14" fill="'+hair+'"/>')+'<path fill="'+hair+'" d="M-27 9Q-42 -28 -14 -35Q22 -44 31 -11Q13 -12 7 -22Q1 -10 -16 -5L-19 6Z"/>'+
    (small?'<path fill="#4ed5ad" d="M-19 -29L-34 -17L-33 -37L-18 -32L-9 -45L-5 -28Z"/><circle cx="-19" cy="-30" r="4" fill="#ffec99"/>':'');
  var mask=gray?'<path d="M-10 1L27 0" stroke-width="2"/><g stroke-width="2" fill="#ffe4ae"><circle cx="3" r="8"/><circle cx="21" r="8"/></g>':'';
  return group(x,y,z,'<g transform="scale('+(flip?-1:1)+' 1)">'+
    '<path d="M-9 -28V-365M34 28V-365" stroke="#ffe6b5" stroke-width="1" opacity=".54"/>'+
    '<g class="hw-doll hw-'+who+'" stroke="#301b30" stroke-width="3" stroke-linejoin="round">'+
    '<path d="M-16 41L-23 71H-2L0 53L5 71H24L17 42" fill="#482a43"/>'+
    '<path d="M-19 22Q0 13 18 22L30 56H-28Z" fill="'+coat+'"/>'+
    '<path d="M-14 22L9 40L17 22M-4 32L-16 54H21L11 35" fill="'+(guard?'#92a3ad':'#ffe2a0')+'"/>'+
    '<path d="M-19 25L-26 45L-13 50L-7 32M16 26L29 20L36 34L20 43" fill="'+coat+'"/>'+
    '<circle cx="35" cy="25" r="7" fill="#ffcd93"/>'+
    '<path fill="#ffcf98" d="M-28 -10C-27 -43 27 -40 28 -8L29 4C36 27 -28 32 -28 6Z"/>'+
    mask+'<path d="M4 -2v5M22 -3v5" stroke-linecap="round" stroke-width="4"/><path d="M11 11Q15 15 18 10" fill="none" stroke-width="2"/>'+
    (tear?'<path d="M4 6Q-6 19 4 19Q11 18 4 6" stroke="#6ec4db" fill="#dbfafd" stroke-width="1.5"/>':'')+
    '<ellipse cx="-7" cy="8" rx="6" ry="3" fill="#ef826a" stroke="none"/>'+head+'</g></g>');
}
function windowView() {
  var lights='';
  for(var i=0;i<26;i++) lights+='<circle cx="'+(68+i*47%267)+'" cy="'+(87+i*31%100)+'" r="'+(i%3===0?1.5:.8)+'" fill="#ffe7a9"/>';
  return lights+
    '<g fill="#15213c"><path d="M172 235Q198 220 197 166H205Q207 218 232 235ZM198 164V121L201 94L204 121V164Z"/>'+
    '<ellipse cx="201" cy="163" rx="31" ry="9" fill="#feb663"/><path d="M172 163L180 151H222L230 163Z"/>'+
    '<path d="M170 159H232M179 153H223M197 124H205" stroke="#ffdb88" stroke-width="3" stroke-dasharray="4 1"/>'+
    '<path d="M177 217H225L233 233H169Z"/><path stroke="#ffe6a0" stroke-width="4" d="M187 219H215M202 184L205 209"/></g>'+
    '<circle cx="201" cy="98" r="39" fill="url(#hwLit)"/><circle cx="201" cy="98" r="3" fill="#fff4c5"/>'+
    '<path d="M40 261H360V296H40Z" fill="#25435d"/><path d="M190 272H207M180 280H216M193 288H203" stroke="#ec9875" stroke-width="3"/>'+
    '<path d="M52 258Q105 189 179 258M186 258Q247 189 311 258" stroke="#e87655" stroke-width="5" fill="none"/>'+
    '<path d="M56 257Q127 199 213 257M146 257Q242 198 328 257" stroke="#72c2d3" stroke-width="4" fill="none"/>'+
    '<path d="M38 259H361" stroke="#ffcf86" stroke-width="3" stroke-dasharray="4 3"/>';
}
function sign(x,y,label) {
  return group(x,y,1,'<rect x="-51" y="-17" width="102" height="36" rx="5" fill="#743022" stroke="#341a29" stroke-width="3"/>'+
    '<rect x="-48" y="-14" width="96" height="29" rx="3" fill="#ffda91"/>'+
    '<text y="6" text-anchor="middle" fill="#59271e" font-size="16" font-family="var(--f-14)" font-weight="700">'+label+'</text>');
}
function cart() {
  var wheel='<circle r="18" fill="#995632" stroke="#321825" stroke-width="4"/><circle r="11" fill="#ffcc76"/>'+
    '<path d="M-12 0H12M0 -12V12" stroke="#884123" stroke-width="4"/><circle r="5" fill="#3a2030"/>';
  return '<g class="hw-cart" stroke="#482033" stroke-width="3">'+
    '<path d="M153 284V337H247V284" stroke="#63342b" stroke-width="7"/><rect x="141" y="306" width="119" height="31" rx="4" fill="#c05c37"/>'+
    '<path fill="#4d4859" d="M175 286H225Q231 306 219 308H181Q170 305 175 286Z"/><path d="M171 286Q200 271 229 286Z" fill="#8f8689"/>'+
    '<path d="M134 268L151 247H249L266 268Q254 285 244 271Q232 284 222 271Q211 284 200 271Q189 284 178 271Q167 284 156 271Q145 285 134 268" fill="#db4434"/>'+
    '<path d="M154 271L166 250H179L178 271Q166 282 154 271M201 271V250H214L222 271Q213 283 201 271M244 271L231 250H248L263 268Q254 282 244 271" fill="#ffdc90" stroke="none"/>'+
    group(163,341,1,wheel)+group(237,341,1,wheel)+'</g>';
}
function prop(p) {
  if(p==='lift')return '<path d="M180 239L167 294M220 239L233 294M178 254H221M174 272H226" stroke="#5b3029" stroke-width="10"/>'+
    '<rect x="177" y="249" width="46" height="32" rx="6" fill="#e79752"/><path d="M180 253L220 279M220 253L180 279" stroke="#ffe0a1" stroke-width="4"/>';
  if(p==='guide')return '<path d="M200 221V299" stroke="#5d3125" stroke-width="9"/><path d="M172 233H213L230 244L213 255H172Z" fill="#ffdb85" stroke="#733922" stroke-width="3"/>'+lantern(200,218,.41);
  if(p==='pole')return sign(200,244,'마루');
  if(p==='tune')return '<path d="M181 253V228L217 218V243M181 235L217 225" fill="none" stroke="#ffec8d" stroke-width="5"/><g fill="#ffec8d"><ellipse cx="174" cy="254" rx="10" ry="7"/><ellipse cx="210" cy="244" rx="10" ry="7"/></g>';
  return '';
}
function standIn(p) {
  var hands='';
  if(p==='many')for(var i=0;i<12;i++) hands+='<g transform="rotate('+(i*23-127)+' 201 246)"><path d="M201 238V204" stroke="'+(i%2?'#53bbb2':'#f16c46')+'" stroke-width="8"/><circle cx="201" cy="202" r="7" fill="#ffde9f" stroke="#4e2535" stroke-width="2"/></g>';
  return hands+(p==='stool'?'<path d="M179 302V275H220V302M172 273H228" fill="#b8733b" stroke="#6c362d" stroke-width="7"/>':'')+
    group(200,p==='stool'?239:253,.63,doll('guard',0,0,1,false));
}
function tabletop(n,i,c) {
  var last=n===32, rest=n===25, turn=last&&i>=5, cold=n===1 || last&&i>=8&&i<11;
  // 첫 장의 찬밥, 마지막에 식은 국, 불을 다시 땐 두 그릇.
  // 모자를 빌려준 뒤엔 맨머리로 앉는다. 북쪽 문을 향하던 시선은 의자를 당긴 뒤에야 돌아온다.
  var gran=n===5||n===10||n===20||n===1&&i===4||rest&&i<3;
  var right=gran?'gran':rest||last&&i>=4?'guest':'watcher';
  var cast=doll('sol',119,256,.75,false)+doll(right,278,239,.9,n!==15&&!last||turn,n===15&&i===7);
  var art='',key=c.prop;
  if(n===1)art=group(202,318,.86,
    '<ellipse cy="29" rx="57" ry="10" fill="#552531"/><path d="M-49 0Q-34 -33 0 -23Q35 -29 49 0" fill="#fff6d1"/>'+
    '<path d="M-50 0Q-42 62 38 32L52 0Z" fill="url(#hwBowl)"/><path d="M-45 8Q0 27 47 8M-42 16Q0 36 43 16" stroke="#58496d" stroke-width="3" fill="none"/>'+
    '<path d="M-9 -5L-75 -44M15 -5L73 -42" stroke="#dfaa69" stroke-width="6" stroke-linecap="round"/><ellipse cx="-9" cy="-5" rx="13" ry="7" fill="#f8cd85"/>'+
    '<ellipse cx="13" cy="-5" rx="11" ry="6" fill="#facf86"/>');
  else if(n===5)art=prop(key)+'<g transform="rotate('+(i>=5?-9:4)+' 200 338)"><path d="M115 298H287L304 374H97Z" fill="#edc882" stroke="#592a27" stroke-width="3"/>'+
    '<path d="M201 301L186 323L222 339L215 374" fill="none" stroke="#43879d" stroke-width="15"/>'+
    '<path d="M138 351Q155 314 193 337L253 315" fill="none" stroke="#8f4526" stroke-dasharray="5 4" stroke-width="4"/>'+
    '<circle cx="138" cy="351" r="6" fill="#c53625"/><circle cx="253" cy="315" r="6" fill="#c53625"/></g>'+
    group(i>=5?278:193,304,.56,'<g transform="rotate('+(i>=5?55:0)+')">'+bowl(0,0,1)+'</g>');
  else if(n===10&&i>=2)art=(i===3?'<g transform="translate(0 -60)">'+prop(key)+'</g>':'')+cart()+(i>=5?sign(200,322,'당기시오'):'');
  else if(n===20){
    art='<path d="M117 300H283L294 372H106Z" fill="#804027" stroke="#512528" stroke-width="4"/>';
    for(var j=0;j<10;j++)art+='<circle cx="'+(143+j%5*29)+'" cy="'+(322+Math.floor(j/5)*28)+'" r="10" stroke="#ffd48c" stroke-width="3" fill="none"/>';
    if(i>=3) art+=prop(key);
  }else if(rest&&i>=3){
    art='<path d="M120 371L159 306H246L275 371Z" fill="#eab571" stroke="#743c27" stroke-width="3"/>';
    for(var f=0;f<8;f++)art+='<g transform="rotate('+(f*17-60)+' 200 317)"><path d="M200 311V359" stroke="#ffffff" stroke-width="6"/><path d="M200 330V370" stroke="#82a641" stroke-width="6"/></g>';
    art+='<path d="M200 298V319" stroke="#fff4cb" stroke-width="12"/>';
  }else{
    if(last&&i===4)art=standIn(key);
    if(last&&i===5)art+=sign(200,258,'당기시오');
    if(n===15){
      // 처음엔 솔이 쪽에 있던 국그릇을 문지기 쪽으로 민다.
      art+=group(i<3?149:277,322,.75,bowl(0,0,1)+(i>=6?'<path d="M-27 -3Q-33 -25 -14 -24L7 -16Q10 -2 -1 0Z" fill="#ad4530" stroke="#ffb983" stroke-width="3"/>':''));
    }else art+=bowl(135,322,.71)+bowl(262,322,.71);
  }
  return '<g data-hw-prop="'+key+'" class="'+(cold?'hw-cold':'hw-warm')+'">'+cast+art+'</g>';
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
    town+windowView()+
    '<path d="M0 0H400V65Q192 97 0 60ZM0 253H400V266H0ZM0 280H400V300H0ZM0 28H47V314H0ZM353 31H400V310H353Z" fill="#1c1524"/>'+
    '<path stroke="#995034" stroke-width="4" d="M46 56V292M355 54V298M0 255H400"/>'+lantern(65,139,1.1)+lantern(331,118,.9)+
    '<path d="M0 294H400V480H0Z" fill="url(#hwWood)"/><path d="M0 327H400M0 374H400M0 436H400" stroke="#301b28" stroke-width="3"/>'+wood+
    '<ellipse cx="207" cy="313" rx="180" ry="100" fill="url(#hwLit)"/><g class="hw-play"></g></svg>';
}
DS.homeStage = function (s,c,n) {
  var U=DS.ui, key=s.eg.table, pack=key==='bag';
  var bg=U.h('<div class="dr-frame" aria-hidden="true"><div class="dr-view hw-view">'+plate(n)+
    '<div class="hw-tag"><b></b><span></span></div></div><div class="dr-edge"></div>'+
    '<div class="dr-caption"><small><i></i>문 앞 식당　'+([1,5,10,15,20,25,32].indexOf(n)+1)+'화</small><strong>'+U.esc(c.name)+'</strong></div><div class="dr-meter"><b></b></div></div>');
  var card=bg.querySelector('.hw-tag'), bar=bg.querySelector('.dr-meter b');
  var play=bg.querySelector('.hw-play'), scene='', caption=bg.querySelector('.dr-caption small');
  var roll=s.eg.roll && s.eg.roll[s.eg.roll.length-1];
  var age=roll && roll.g===s.eg.gen && roll.y>0 && roll.y<=60 ? DS.standYW(+roll.y)+'의 평화 뒤' : s.eg.gen+'대째';
  var place=U.h('<span class="hw-place"></span>');
  caption.parentNode.appendChild(place);
  card.classList.toggle('packed',pack);
  return { cls:'drama hw-story', bg:bg, kind:DS.stageKind, onLine:function (i,l,k,o,back) {
    var show=!!key && (n===1 && i===0 || n===20 && i>=4 || n===32 && (i===2 || i===3));
    var flip=show && n===32 && i===3;
    card.hidden=!show;
    card.querySelector('b').textContent=flip ? (pack ? '부엌으로' : '솔이에게') : '두 사람 몫';
    card.querySelector('span').textContent=flip ? (pack ? '꼭 앉혀서 먹일 것' : '네가 같이 먹어') : pack ? '싸 갈 것' : '두 분 자리';
    card.classList.toggle('turned',flip);
    o.classList.toggle('dr-still',!!(DS.G.quiet || U.calm() || back));
    var next=tabletop(n,i,c);
    if (next!==scene) { play.innerHTML=next; scene=next; }
    play.dataset.beat=n+'-'+i;
    place.textContent=n===1&&i===0 ? age+' · 전민동 회관' : n===32&&(i<2||i>=9) ? '전민동 회관 · 밤 학교' :
      '인형극 · '+(n===1||n===5?'전민동 회관':n===10?'갑천 가는 길':'한빛탑 북쪽 문');
    bg.classList.toggle('hw-near',show || i===c.lines.length-1);
    bar.style.width=(100*(i+1)/c.lines.length)+'%';
    if (flip && !back && !DS.G.quiet && !U.calm()) U.A('tap');
  }};
};
})();
