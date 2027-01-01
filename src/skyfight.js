// 천마. 싸움에서 쓰는 사양과 전해 줄 사람의 기록은 따로 둔다.
// 다음 천마를 만들 때만 배율을 건다. 쓰러뜨린 이의 체력이 얼마 남았는지는 보지 않는다.
(function (D) {
'use strict';
var SK = D.SKILLS, arts = ['sky_step','sky_cut','sky_grip'];
// 기존 큰 몸의 겨눔과 예고를 쓴다. 군림보는 매 박자에 그 자리에 남아 있는 사람만 맞는다.
SK.sky_step = {
  name:'천마군림보', sky:1, tick:40, cd:12, tg:'self', area:'r3', cast:2, beats:[0,.4,.9], bult:1, fx:'quake',
  desc:'둘레 세 칸을 세 번 밟는다. 마지막 발에 두 칸 밀린다.',
  eff:[{t:'dmg',m:.78,b:0},{t:'dmg',m:.94,b:1},{t:'dmg',m:1.62,b:2},{t:'knock',n:2,b:2}]
};
SK.sky_cut = {
  name:'월식참', sky:1, tick:35, cd:10, tg:'dir', len:7, cast:1.3, dash:true, fx:'slash',
  desc:'두 칸 너비로 일곱 칸을 벤다. 길에 선 적을 옆으로 밀고 달려든다.',
  eff:[{t:'dmg',m:1.65},{t:'knock',n:1,dir:'side'}]
};
SK.sky_grip = {
  name:'흑풍장', sky:1, tick:35, cd:10, tg:'tile', area:'r2', rng:[2,8], cast:1.5, fx:'dark',
  desc:'검은 바람으로 겨눈 곳 둘레 두 칸을 쳐서 세 칸 끌어온다.',
  eff:[{t:'dmg',m:1.08,type:'magic',stat:'mix'},{t:'pull',n:3}]
};

function known(o,k) { return typeof k === 'string' && k.length <= 40 && Object.prototype.hasOwnProperty.call(o,k); }
function number(n,lo,hi) { return typeof n === 'number' && n >= lo && n <= hi; }
function whole(n,lo,hi) { return number(n,lo,hi) && Math.floor(n) === n; }
function label(s,n) {
  if (typeof s !== 'string' || s.length > 32) return '';
  return Array.from(s.replace(/[\x00-\x1f\x7f<>\x22'&\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,n).join('');
}
function gear(id,slot) {
  if (!id) return '';
  var g = typeof id === 'string' && id.length <= 48 && /^[a-zA-Z0-9_.~+]+$/.test(id) && D.gear(id);
  return g && g.slot === slot ? id : null;
}
function kin(pair) {
  // 핏줄은 부모의 특성 둘만 꺼낸다. 이름과 발동 조건은 이 판의 표에서 다시 읽는다.
  return D.kinArtOf({lin:{P:{1:{id:1,hb:1,kinArt:pair}}}},1);
}
function skills(c,h) {
  var allow = h.merc ? (D.MERC_SK[h.type] || []).slice() : D.charSkills({cls:h.cls,L:Math.min(h.L,100)});
  if (h.tk) allow.push(D.ASC[h.tk].sk);
  var kit = {tags:[],skills:[]};
  D.gearKit(kit,h);
  allow = allow.concat(kit.skills);
  var out = [], n = 0;
  c.skills.forEach(function (id) {
    if (typeof id !== 'string' || id.length > 40 || out.indexOf(id) >= 0) return;
    // 받은 기기에서 처음 보는 조합도 원래 필살기에서 전승 기술을 만들어 둔다.
    if (h.tk && n < 3 && id.slice(0,3) === 'xu_' && D.ascUltSk(id.slice(3)) === id) n++;
    else if (allow.indexOf(id) < 0) return;
    if (known(SK,id) && !SK[id].ult && !SK[id].item && !SK[id].trio) out.push(id);
  });
  return out;
}
// 남이 보낸 사양을 유닛에 바로 얹지 않는다. 숫자는 범위를 보고 기술·장비는 실제 표와 맞춘다.
function clean(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c) || !known(D.RISE_OF,c.cls) || !whole(c.L,1,110) ||
      typeof c.name !== 'string' || c.name.length > 32 || !Array.isArray(c.skills) || c.skills.length > 18 ||
      !Array.isArray(c.rng) || c.rng.length !== 2 || !whole(c.rng[1],1,8) || !whole(c.rng[0],0,c.rng[1]) ||
      !number(c.spd,1,80) || !number(c.mv,.1,4) || !known(D.MT,c.mt) || !number(c.basic,.2,3) ||
      !number(c.crit,0,2) || !number(c.drain,0,1) || !number(c.ultP,.5,3) || !number(c.ultR,.5,3)) return null;
  var name = label(c.name,16);
  var h = {name:name,own:label(c.own,8),cls:c.cls,L:c.L,w:gear(c.w,'w'),a:gear(c.a,'a'),spd:c.spd,mv:c.mv,mt:c.mt,rng:c.rng.slice(),
    basic:c.basic,crit:c.crit,drain:c.drain,ultP:c.ultP,ultR:c.ultR,ult:''};
  if (!name || h.w === null || h.a === null) return null;
  if (c.L > 100) {
    if (!known(D.ASC,c.tk) || D.ASC[c.tk].cs.indexOf(c.cls) < 0) return null;
    h.tk = c.tk;
  } else if (c.tk) return null;
  if (c.wi) {
    if (!known(D.WI,c.wi)) return null;
    h.wi = c.wi; if (c.wa === 1) h.wa = 1;
  } else if (Array.isArray(c.kin) && kin(c.kin)) h.kin = c.kin.slice();
  if (c.sx === 'm' || c.sx === 'f') h.sx = c.sx;
  if (whole(c.v,0,99)) h.v = c.v;
  if (whole(c.grade,1,5)) h.grade = c.grade;
  if (c.type) {
    if (!known(D.MERCS,c.type)) return null;
    h.type = c.type;
  }
  if (c.merc === 1) {
    if (!h.type || h.w || h.a || h.tk) return null;
    h.merc = 1;
    if (known(D.QUIRKS,c.quirk) && D.quirkFits(h.type,c.quirk)) h.quirk = c.quirk;
  }
  if (known(D.TRAITS,c.trait)) h.trait = c.trait;
  if (c.survX === 1) h.survX = 1;
  var ref = D.charStats(h), atk = Math.max(ref.atk,ref.mag), wall = Math.max(ref.def,ref.res);
  if (!whole(c.hp,1,ref.hp*7+100) || !whole(c.mp,0,ref.mp*4+50) || !whole(c.atk,0,atk*6+50) ||
      !whole(c.mag,0,atk*6+50) || !whole(c.def,0,wall*6+50) || !whole(c.res,0,wall*6+50)) return null;
  h.hp = c.hp; h.mp = c.mp; h.atk = c.atk; h.mag = c.mag; h.def = c.def; h.res = c.res;
  h.skills = skills(c,h);
  if (c.ult) {
    var blade = D.asura.weaponUlt(h.w);
    if (!known(SK,c.ult) || !SK[c.ult].ult || h.merc) return null;
    if (blade || h.tk) {
      if (c.ult !== (blade || D.ASC[h.tk].ul)) return null;
    } else {
      // 8단부터 일반 가주가 쓰는 윗길 필살기는 본디 필살기와 다른 표에 있다.
      if (!known(D.ULTS,c.ult) && !(h.L > 70 && known(D.ULTX,c.ult))) return null;
      if (SK[c.ult].wi && SK[c.ult].wi !== h.wi) return null;
    }
    h.ult = c.ult;
  }
  return h;
}
D.skyClean = function (c) { try { return clean(c); } catch (e) { return null; } };

D.skySnap = function (s,sim,by) {
  s = s || {};
  var u = typeof by === 'string' ? sim.byId[by] : by;
  // 소환수의 막타는 부른 사람에게. 가솔이 직접 쳤을 때는 그 가솔에게 돌아간다.
  for (var i=0; u && u.side === 'ally' && u.role === 'summon' && i<4; i++) u = sim.byId[u.owner];
  if (!u || u.sky || u.side !== 'ally' || (u.role !== 'cmd' && u.role !== 'merc')) return null;
  var merc = u.role === 'merc', owner = merc ? sim.byId[u.owner] : u;
  var ch = owner && s && s.chars && s.chars[owner.ch], who = null;
  if (merc) who = (s.mercs || []).filter(function (m) { return m.id === u.mid; })[0];
  else if (ch) who = ch.id === s.hero ? ch.ps : D.bearer(s,ch,true);
  who = who || {};
  var alias = D.playerName ? D.playerName(s) : D.founderOf(s) || s.ally || s.name;
  var h = {name:u.name,own:alias,cls:u.cls || (ch && ch.cls) || D.mClsOf(who),L:u.L,tk:u.tk,wi:u.wiSt || who.wi,
    wa:who.wa ? 1 : 0,sx:who.sx || who.x || u.sx,v:who.v,grade:u.grade || who.g,w:!merc && ch && ch.w,a:!merc && ch && ch.a,
    hp:u.mhp,mp:u.mmp || 0,atk:u.atk,mag:u.mag,def:u.def,res:u.res,spd:u.spd,mv:u.mv,mt:u.mt,rng:u.rng,
    basic:u.basic || 1,crit:u.crit || 0,drain:u.drain || 0,trait:u.trait,survX:u.survX ? 1 : 0,
    skills:u.skills,ult:u.ult,ultP:u.ultP || 1,ultR:u.ultR || 1};
  if (merc) { h.merc = 1; h.type = u.type; h.quirk = u.quirk; }
  else if (u.nat === 0) h.type = who.type;
  var pid = ch && ch.id === s.hero && !merc ? ch.pid : who.pid;
  if (u.kinArt && pid && s.lin && s.lin.P && s.lin.P[pid]) h.kin = s.lin.P[pid].kinArt;
  return D.skyClean(h);
};

function successor(h) {
  var u = D.arenaChampSpec(h), M = h.type && D.MERCS[h.type], Q = D.QUIRKS[h.quirk] || {};
  delete u.hero; delete u.arKey;
  u.tier = D.tierOfL(h.L); u.look[1] = u.tier;
  u.hpK = 100; u.hp = u.mhp = h.hp * u.hpK;
  ['atk','mag','def','res'].forEach(function (k) { u[k] = Math.round(h[k] * 1.5); });
  u.mv = h.mv; u.mt = h.mt; u.trait = h.trait;
  if (h.wi) u.wiSt = h.wi;
  if (h.kin) u.kinArt = kin(h.kin);
  // 장비 수치는 이미 승자의 능력에 들어 있다. 다시 가져올 것은 고유 효과뿐이다.
  D.gearKit(u,h);
  if (h.survX) u.survX = true;
  if (M) {
    u.atkKind = M.atk; u.kind = M.kind; u.dtype = Q.dtype || M.dtype;
    u.tags = (M.tags || []).slice();
    if (h.merc) u.passive = M.passive || Q.passive;
  }
  return u;
}
D.skySpec = function (hero,x,y) {
  var h = D.skyClean(hero);
  // 첫 주인의 사양은 뒤의 천마에게 물려주지 않는다. 다음 싸움마다 바로 전 승자를 본뜬다.
  var u = h ? successor(h) : {
    name:'이천상', L:110, tier:11, cls:'inf', hp:310000, mhp:310000, mp:0, mmp:0,
    atk:2050, mag:1845, def:480, res:370, spd:18, mv:1, mt:'foot', rng:[1,2],
    atkKind:'melee', dtype:'phys', kind:'inf', basic:1, crit:.06, tags:[], skills:[]
  };
  u.name = '천마 ' + u.name; u.sky = true; u.skyHero = h;
  u.side = 'enemy'; u.role = 'boss'; u.big = true; u.fw = u.fh = 2;
  u.x = x; u.y = y; u.skills = arts.concat(u.skills);
  if (h) u.skyArt = 2;      // 새 주인은 먼 적을 먼저 당겨서 제 기술로 잇는다.
  return u;
};

// 큰 몸에서 오른쪽·아래쪽을 겨눌 때 둘째 칸 너머를 찍는다. 한 사람만 남아도 범위기를 쓴다.
function aim(sim,u,S,foes) {
  if (S.tg === 'dir') {
    var best = null, n = 0;
    [[u.fw,0],[-1,0],[0,u.fh],[0,-1]].forEach(function (d) {
      var x = u.x+d[0], y = u.y+d[1], hits = sim.victims(u,S,sim.areaTiles(u,S,x,y)).length;
      if (hits > n) { best = {t:{x:x,y:y}}; n = hits; }
    });
    return best;
  }
  if (S.tg === 'ally' && S.rng[0] === 0 && S.eff[0].t === 'buff' && !u.buffs[S.eff[0].s]) return {t:u};
  if (S.tg === 'tile' && S.area === 'ring') {
    // 빈 가운데를 적에게 맞추면 혼자 도전한 상대에게는 평생 쓸 수 없다.
    for (var i=0; i<foes.length; i++) {
      var v = foes[i], tiles = sim.areaTiles(u,S,v.x,v.y);
      for (var j=0; j<tiles.length; j++) {
        var p = tiles[j], r = D.fpTile(p[0],p[1],u);
        if (r >= S.rng[0] && r <= S.rng[1]) return {t:{x:p[0],y:p[1]}};
      }
    }
    return null;
  }
  return sim.rsvTarget(u,S,foes);
}
// 본래 기술과 천마 기술을 한 수씩 번갈아 쓴다. 둘 중 한쪽만 닿는다면 그쪽으로 잇는다.
D.skySkill = function (sim,u,foes) {
  var sealed = u.fx && u.fx.seal, h = u.skyHero, own = h && h.skills, next;
  u.wantSk = 0;
  function tryOne(id) {
    var S = SK[id];
    if (!S || u.cd[id] > 0 || (sealed && !S.sky) || u.mp < D.skMpU(u,S)) return false;
    var plan = aim(sim,u,S,foes);
    if (!plan) return false;
    var cost = sim.skCost(u,S);
    if (u.gauge < cost) { u.wantSk = cost; return false; }
    return sim.cast(u,id,plan.t);
  }
  if (u.ult && u.uc >= 100 && tryOne(u.ult)) return true;
  for (var i=0; i<2 && !u.wantSk; i++) {
    var native = i ? !u.skyTurn : !!u.skyTurn, list = native ? own : arts, key = native ? 'skyOwn' : 'skyArt';
    if (!list) continue;
    for (var j=0; j<list.length && !u.wantSk; j++) {
      next = ((u[key] || 0) + j) % list.length;
      if (tryOne(list[next])) { u[key] = next+1; u.skyTurn = !native; return true; }
    }
  }
  return false;
};
})(globalThis.DS);
