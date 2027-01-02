

(function (D) {
'use strict';
var SK = D.SKILLS, arts = ['sky_step','sky_cut','sky_grip'];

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

    if (h.tk && n < 3 && id.slice(0,3) === 'xu_' && D.ascUltSk(id.slice(3)) === id) n++;
    else if (allow.indexOf(id) < 0) return;
    if (known(SK,id) && !SK[id].ult && !SK[id].item && !SK[id].trio) out.push(id);
  });
  return out;
}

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


(function (D) {
'use strict';
var N = D.skyWorld = {}, trials = new WeakMap(), LIMIT = 1000000000, KEEP = 16;
function err(code) { return { code: code || 'offline' }; }
function whole(n, lo, hi) { return typeof n === 'number' && n >= lo && n <= hi && n % 1 === 0; }
function uid(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..'; }
function token(k) { return typeof k === 'string' && /^[a-f0-9]{32}$/.test(k); }
function ticket() {
  var a = new Uint32Array(4), s = '', i;
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(a);
  else for (i = 0; i < 4; i++) a[i] = Math.random() * 4294967296;
  for (i = 0; i < 4; i++) s += ('00000000' + a[i].toString(16)).slice(-8);
  return s;
}
function db() {
  var o = D.Online;
  return o && o.st === 'ready' && !o.user && !o.room && o.db && o.db.runTransaction ? o.db : null;
}
N.canRead = function () { return !!db(); };
N.ready = function () { return !!(db() && D.Online.canW !== false && uid(D.Online.uid)); };
function run(write, work) {
  var store = db(), me = store && write && D.Online.uid, until = Date.now() + 12000;
  if (!store || (write && !N.ready())) return Promise.reject(err());
  function check() {
    if (db() !== store || (write && (!N.ready() || D.Online.uid !== me))) throw err('account');
    if (Date.now() >= until) throw err('timeout');
  }
  return new Promise(function (resolve, reject) {
    var t = setTimeout(function () { reject(err('timeout')); }, 12000);
    Promise.resolve().then(function () { check(); return work(store, me, check); }).then(function (v) {
      check(); clearTimeout(t); resolve(v);
    }).catch(function (e) { clearTimeout(t); reject(err(e && e.code)); });
  });
}
function pending(d) { return d && d.metadata && (d.metadata.hasPendingWrites || d.metadata.fromCache); }
function doc(d) {
  if (pending(d)) throw err();
  return d && (typeof d.exists === 'function' ? d.exists() : d.exists !== false) ? d.data() : null;
}

function record(h) { return h && h.v === 1 && h.lv && h.lv.sky2 && h.lv.sky2.v === 1 ? h.lv.sky2 : null; }

function victory(s) {
  var w = s.win;
  if (!w || !whole(w.gen, 2, LIMIT) || !whole(w.rank, 1, LIMIT) || !token(w.key) || !seq(s) ||
      !whole(s.join, w.gen - 1, LIMIT) || !whole(s.round, w.gen - 1, LIMIT) ||
      typeof w.hero !== 'string' || w.hero.length > 4096) return null;
  try {
    var hero = D.skyClean(JSON.parse(w.hero));
    if (hero) return { gen: w.gen, rank: w.rank, key: w.key, hero: hero };
  } catch (e) {}
  return null;
}
function ahead(w, top) {
  return w.gen > top.gen || (w.gen === top.gen &&
    (w.rank > top.rank || (w.rank === top.rank && w.key < top.key)));
}


function world(snap, me) {
  if (!snap || pending(snap) || !Array.isArray(snap.docs)) throw err();
  var top = { gen: 1, key: 'first', hero: null }, mine = {}, rows = [], wins = 0;
  snap.docs.forEach(function (d) {
    var s = record(doc(d));
    if (!uid(d.id) || !s) return;
    rows.push({ id: d.id, s: s });
    if (d.id === me) mine = s;
    if (!s.win || !whole(s.win.gen, top.gen, LIMIT)) return;
    var w = victory(s);
    if (w && ahead(w, top)) top = w;
  });
  rows.forEach(function (r) {
    var s = r.s;
    if (s.round === top.gen && s.boss === top.key && whole(s.n, 1, Math.min(LIMIT, seq(s) * 100))) wins += s.n;
  });
  return { state: { gen: top.gen, key: top.key, hero: top.hero, wins: wins }, key: top.key, mine: mine, rows: rows };
}
function query(store) { return store.collection('hall').where('lv.sky2.v', '==', 1); }
function read(store, me) { return query(store).get({ source: 'server' }).then(function (s) { return world(s, me); }); }
N.read = function () {
  return run(false, function (store) { return read(store).then(function (w) { return w.state; }); });
};
N.watch = function (next, failed) {
  var store = db(), off, last = '', stopped = false, timer;
  function stop() { stopped = true; clearTimeout(timer); if (off) { off(); off = null; } }
  function wait() { if (!timer) timer = setTimeout(function () { fail(err('timeout')); }, 12000); }
  function fail(e) { if (!stopped) { stop(); if (failed) failed(err(e && e.code)); } }
  function receive(s) {
    if (stopped) return;
    if (pending(s)) { wait(); return; }
    clearTimeout(timer); timer = null;
    if (db() !== store) { fail(); return; }
    var w;
    try { w = world(s); } catch (e) { fail(e); return; }
    var stamp = w.key + ':' + w.state.wins;
    if (last !== stamp) { last = stamp; next(w.state); }
  }
  try {
    var q = query(store);
    wait();
    off = q.onSnapshot({ includeMetadataChanges: true }, receive, fail);
    if (stopped) stop();
  } catch (e) { fail(e); }
  return stop;
};

N.begin = function () {
  return run(true, function (store, me) {
    return read(store, me).then(function (w) {
      var t = { store: store, me: me, gen: w.state.gen, key: w.key, id: ticket(), before: seq(w.mine) };
      trials.set(w.state, t);
      return w.state;
    });
  });
};
function ref(t, id) { return t.store.doc('hall/' + id); }
function put(tx, t, h, s) {

  var lv = Object.assign({}, h.lv || {}, { sky2: s });
  tx.update(ref(t, t.me), { lv: lv, lvTo: h.lvTo || null });
}

function seq(s) { return whole(s.seq, 0, LIMIT) ? s.seq : 0; }
function seen(s) { return Array.isArray(s.seen) ? s.seen.slice(-KEEP).filter(token) : []; }
function allowed(t, s) {
  var delta = seq(s) - t.before;
  return delta >= 0 && delta < KEEP && seen(s).indexOf(t.id) < 0 &&
    !whole(s.join, t.gen + 1, LIMIT) && !whole(s.round, t.gen + 1, LIMIT);
}
function count(t, s) {
  var old = s.boss === t.key && whole(s.n, 0, LIMIT) ? s.n : 0;
  return Object.assign({}, s, { v: 1, boss: t.key, n: Math.min(LIMIT, old + t.n), round: t.gen,
    seq: seq(s) + 1, seen: seen(s).concat([t.id]).slice(-KEEP) });
}

function submit(t, check) {
  function save() {
    check();
    return t.store.runTransaction(function (tx) {
      return tx.get(ref(t, t.me)).then(function (d) {
        check();
        var h = doc(d), s = record(h) || {};
        if (!h) {
          var b = D.hallFiveStore(), seed = b && b.me === t.me && b.db === t.store && b.seed();
          if (!seed) throw err();
          tx.set(ref(t, t.me), seed);
          return 'seed';
        }
        if (h.v !== 1 || (h.lv && h.lv.sky2 && !record(h))) throw err('version');
        if (!allowed(t, s)) return false;
        if (t.hero) {
          if (s.join !== t.gen) put(tx, t, h, Object.assign({}, s, { v: 1, join: t.gen }));
        } else put(tx, t, h, count(t, s));
        return true;
      });
    });
  }
  return save().then(function (r) { return r === 'seed' ? save() : r; });
}



function succeed(t, check) {
  return read(t.store, t.me).then(function (w) {
    check();
    if (w.key !== t.key || w.mine.join !== t.gen || !allowed(t, w.mine)) return;
    var group = w.rows.filter(function (r) { return r.s.join === t.gen; });
    return t.store.runTransaction(function (tx) {
      return Promise.all(group.map(function (r) { return tx.get(ref(t, r.id)); })).then(function (docs) {
        check();
        var h, s, i, d, r, win;
        for (i = 0; i < docs.length; i++) {
          d = doc(docs[i]); r = record(d);
          if (!r || r.join !== t.gen) return;
          win = victory(r);
          if (win && win.gen > t.gen) return;
          if (group[i].id === t.me) { h = d; s = r; }
        }
        if (!s || !allowed(t, s)) return;
        var next = count(t, s);
        next.win = { gen: t.gen + 1, rank: group.length, key: t.id, hero: t.hero };
        put(tx, t, h, next);
      });
    });
  });
}
N.finish = function (trial, n, hero) {
  var t = trials.get(trial);
  if (!t || !whole(n, 0, 1) || (n && hero)) return Promise.reject(err('invalid'));
  if (t.job) return t.job;
  if (t.n == null) {
    var c = null;
    try { if (hero) c = JSON.stringify(D.skyClean(hero)); } catch (e) {}
    if (hero && (!c || c === 'null' || c.length > 4096)) return Promise.reject(err('hero'));
    t.hero = c; t.n = n;
  }
  t.job = run(true, function (store, me, check) {
    if (store !== t.store || me !== t.me) throw err('account');
    var empty = !t.n && !t.hero;
    return (empty ? Promise.resolve() : submit(t, check)).then(function (ok) {
      if (ok && t.hero) return succeed(t, check);
    }).then(function () {
      check();
      return read(store, me);
    }).then(function (w) {

      var mine = t.hero && victory(w.mine);
      if (mine && mine.key === t.id && mine.gen === t.gen + 1 && w.state.gen > mine.gen) {

        var beaten = w.rows.some(function (r) {
          var s = r.s, rival = s.win && s.win.gen === mine.gen && victory(s);
          return (rival && ahead(rival, mine)) ||
            (s.round === mine.gen && token(s.boss) && s.boss !== mine.key && seq(s) > 0);
        });
        if (!beaten) return { state: w.state, status: 'won', crowned: { gen: mine.gen, hero: mine.hero } };
      }
      var won = t.hero && w.key === t.id;
      var lost = !t.hero && w.key === t.key && (empty || seen(w.mine).indexOf(t.id) >= 0);
      return { state: w.state, status: won ? 'won' : lost ? 'lost' : 'stale' };
    });
  }).catch(function (e) { t.job = null; throw e; });
  return t.job;
};
})(DS);



var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var F = D.skyField = {}, api = D.skyWorld;
var VISIT = 7, LOW = 0.3, AGAIN = 60;
var ERA = 2;
F.limit = function (b) { return b.skyHero ? 75 : 33; };
F.floor = function (b) { return Math.ceil(b.mhp * .2); };
var paths = D.tenPeaks.road;
F.localState = function (s) {
  var v = s.skyLocal, hero = v && D.skyClean(v.hero);

  var wins = v && (v.wins == null ? v.kills : v.wins);
  if (v && v.era === ERA && Number.isSafeInteger(wins) && wins >= 0 && wins <= 1e9 && Number.isSafeInteger(v.gen) && v.gen <= 1e9 &&
      (v.gen === 1 && v.hero == null || v.gen > 1 && hero))
    return { era:ERA, gen:v.gen, wins:wins, hero:hero };
  return { era:ERA, gen:1, wins:0, hero:null };
};
function here(sim) { return !!(D.G && D.G.sim === sim && D.G.save === sim.fld.save && !D.G.ending && !sim.result); }
function say(sim, text) { if (D.ui && here(sim)) D.ui.toast(text, 3800); }
function desc(s) {
  var h = s.hero;
  return h ? h.name + (h.own ? ' (' + h.own + ')' : '') : '이천상';
}
function lead(sim) {
  var u = sim.byId[sim.leader];
  return u && !u.dead && u.side === 'ally' && u.role === 'cmd' ? u : sim.cmds()[0];
}
function spawn(sim) {
  var a = sim.sky, p = paths[0], spec = D.skySpec(a.state.hero, p[0], p[1]);

  var u = a.u = sim.add(spec);
  if (!u) { a.due = sim.t + 3; return; }
  a.due = 0; a.way = 1; a.last = null; a.stuck = 0;
  u.skipT = u.calmT = u._invT = Infinity;
  u.busy = .45;
}
F.patrol = function (sim, u) {
  var a = sim.sky, goal = paths[a.way];

  var x=u.x, y=u.y;
  u.gauge=100;
  if (a.approach) sim.goNear(u,a.approach.x,a.approach.y,1,32);
  else {
    if ((x===goal[0] && y===goal[1]) || a.stuck>16) {
      a.way=(a.way+1)%paths.length; goal=paths[a.way]; a.stuck=0;
    }
    var nx=x+Math.sign(goal[0]-x), ny=y+(nx===x ? Math.sign(goal[1]-y) : 0);
    if ((x===goal[0] || y===goal[1]) && sim.fits(u,nx,ny)) sim.step(u,ny*sim.w+nx);
    else sim.go(u,function (cx,cy,cost) {
      return 100*(Math.abs(cx-goal[0])+Math.abs(cy-goal[1]))+cost;
    },40);
    a.stuck=x===u.x && y===u.y ? a.stuck+1 : 0;
  }
  u.busy=.64;
};
function clearOrder(sim) {
  var a = sim.sky, me = a.approach;
  if (me && a.u && me.order && me.order.tid === a.u.id) me.order = null;
  a.approach = null;
}
function remove(sim) {
  var a = sim.sky, b = a.u;
  clearOrder(sim);
  if (b) {
    if (!b.dead) sim.flee(b);
    if (sim._wDmL) sim._wDmL = sim._wDmL.filter(function (d) { return d.by !== b; });
    sim.hz = sim.hz.filter(function (h) {
      var src = sim.byId[h.by];
      return src !== b && !(src && src.owner === b.id);
    });
    sim.units.forEach(function (u) {
      if (u.side === 'ally' && u.sk2S) Object.keys(u.sk2S).forEach(function (k) {
        if (u.sk2S[k].by === b.id) D.sk2.off(sim,u,k,'dead');
      });
      if (u._wSt && u._wSt.by === b.id) delete u._wSt;
      if (u.side === 'ally' && !u.dead && u.st) Object.keys(u.st).forEach(function (k) {
        if (u.st[k].by === b.id) {
          delete u.st[k]; sim.emit({t:'statusEnd',id:u.id,s:k});
        }
      });
      if (!u.dead && u.owner === b.id) sim.flee(u);
      if (u.order && u.order.tid === b.id) u.order = null;
    });
    sim.tele = sim.tele.filter(function (t) {
      if (t.u !== b && t.u.owner !== b.id) return true;
      t.u.casting = null; sim.emit({t:'castEnd',tid:t.id,cancel:true}); return false;
    });
    sim.reDanger();
  }
  a.u = null; a.ask = a.engaged = false; a.ticket = null;
  if (a.panel && a.panel.isConnected) a.panel.close();
}
function title(r) { return r.gen + '대 · ' + r.wins + '승'; }

function meter(sim) {
  var a = sim.sky;
  if (!here(sim) || D.G.bossId !== a.u.id) return;
  var box = document.getElementById('boss');
  D.G.bossTitle = a.u.title;
  box.querySelector('em').textContent = a.u.title;
  box.querySelector('b').textContent = a.state.wins + '승 · ' + a.u.name;
}
function sync(sim, state) {
  var a = sim.sky, old = a.state;
  if (a.closed || sim.result) return;
  if (a.pending) { a.pending.latest = state; return; }
  if (old && state.gen < old.gen) return;
  if (old && old.key === state.key) {
    if (old.wins === state.wins) return;
    old.wins = state.wins;
    if (a.panel) a.panel.querySelector('[data-sky-record]').textContent = old.wins + '승';
    if (a.engaged && a.u) {
      a.u.title = title(old);
      meter(sim);
    }
    a.nextFrame = 0;
    return;
  }
  var engaged = a.engaged;
  remove(sim);
  a.state = state;
  if (old) say(sim, state.gen + '대 천마 ' + desc(state) + (engaged ? ' · 주인이 바뀌어 결투가 끝났습니다.' : ' · 하늘의 주인이 바뀌었습니다.'));
  spawn(sim);
}
F.enter = function (sim, save) {
  var write = api.ready(), remote = write || api.canRead();
  var a = sim.sky = { state:null, u:null, approach:null, engaged:false, ask:false, remote:remote, readOnly:remote && !write };
  if (!a.remote) sync(sim, F.localState(save));
  else a.account = D.Online.uid;
};
function watch(sim) {
  var a = sim.sky;
  if (a.unwatch) a.unwatch();
  a.error = false;
  a.unwatch = api.watch(function (v) {
    if (!here(sim) || a.closed || sim.sky !== a) return;
    a.error = false; sync(sim, v);
  }, function () {
    a.error = true; a.check = Date.now() + 15000;
  });
}


function succeed(sim,old,crown,account) {
  if (!D.skyRite || !crown || !crown.hero || crown.gen !== old.gen+1) return;
  var s=sim.fld.save;
  if (s.skyEnding || sim.sky.house!==D.egGen(s) || (account && (!D.Online || D.Online.uid!==account))) return;
  s.skyEnding={ g:D.egGen(s), gen:crown.gen, hero:crown.hero, past:old.hero || null };
  if (D.G && D.G.save===s && D.ui) D.ui.persist();
}


function validEnding(s,r) {
  return r && r.g===D.egGen(s) && Number.isSafeInteger(r.gen) && r.gen>=2 && D.skyClean(r.hero);
}
F.century = function (s) {
  var r=s.skyEnding;
  if (!validEnding(s,r) || D.egPassOn(s) || D.standOn(s)) return null;
  var next=JSON.parse(JSON.stringify(s)), opened=D.egOn(s), year=D.calNow(s).yr;
  var begin=D.egStart(next,next.skyEnding);
  if (!begin) return null;
  var passed=D.egRunAuto(next);
  if (D.egPassOn(next) || passed.years!==100 || D.calNow(next).yr!==year+100 || D.egGen(next)!==r.g+1) return null;
  if (!opened) next.eg.on=0;
  next.eg.throne={g:r.g, gen:r.gen, name:r.hero.name, year:year};
  delete next.skyEnding;
  delete next.gk; delete next.pos;
  next.zone=next.town;
  D.partySync(next);
  return next;
};
var deferred = new WeakSet();
F.celebrate = function (G) {
  var s=G.save,r=s && s.skyEnding;
  if (!r || G.hold || G.ending || G.scn || G.saveStale || document.hidden || D.cineBusy()) return;
  var sim=G.sim;
  if (!sim || (!sim.fld && sim.mode!=='town') || sim.result || sim.sky && (sim.sky.engaged || sim.sky.panel)) return;
  if (!validEnding(s,r)) { delete s.skyEnding; return; }
  if (D.egPassOn(s) || D.standOn(s) || deferred.has(r)) return;
  D.skyRite.show({past:D.skyClean(r.past),hero:D.skyClean(r.hero),gen:r.gen,ending:true,house:r.g+1},function () {
    if (G.save!==s || G.saveStale || s.skyEnding!==r) return;
    var next=F.century(s);
    if (!next) {
      deferred.add(r);
      D.ui.toast('승계를 보관했습니다. 저장을 다시 열어 주세요.');
      return;
    }
    if (sim.sky && F.active===sim) detach(sim);
    G.sim=null; G.gk=null; G.pause=false;
    G.save=next;
    D.enterZone(next.town);
    D.ui.persist();
    G.pendBan=['제'+D.egGen(next)+'대 맹주 '+D.heroCall(next),'100년 후 · '+G.zone.name,3800];
  });
};
function publish(sim, ticket, wins, hero) {
  var a = sim.sky, job = {tries:0};
  a.pending = job;
  function send() {
    api.finish(ticket, wins, hero).then(function (result) {
      a.pending = null;
      var old = a.state;
      if (result.status === 'won') succeed(sim,old,result.crowned || result.state,a.account);
      if (a.closed || sim.result) return;
      a.state = result.state; a.due = sim.t + 2;
      var fresh = job.latest;
      if (fresh && (fresh.gen > a.state.gen || fresh.key === a.state.key && fresh.wins > a.state.wins)) a.state = fresh;
      if (result.status === 'stale' || result.status !== 'won' && fresh && fresh.key !== old.key)
        say(sim, '먼저 끝난 결투가 있습니다. 천마를 다시 확인합니다.');
    }, function (e) {

      if (api.ready() && D.Online.uid === a.account && job.tries < 2 &&
          !(e && /^(permission-denied|invalid|hero|version|account)$/.test(e.code))) {
        setTimeout(send, ++job.tries * 1800); return;
      }
      if (a.closed || sim.result || e && e.code === 'account') { a.pending = null; return; }
      job.retry = send;
      say(sim, '결과 전송을 마치지 못했습니다. 천마 표식을 눌러 다시 보낼 수 있어요.');
    });
  }
  send();
}

function end(sim, hero, loss) {
  var a = sim.sky, r = a.state, ticket = a.ticket, wins = loss ? 1 : 0;
  remove(sim);
  if (a.remote && ticket && (hero || wins)) {
    publish(sim, ticket, wins, hero);
    return;
  }
  if (!a.remote && (hero || wins)) {
    a.state = sim.fld.save.skyLocal = {era:ERA, gen:hero ? r.gen+1 : r.gen, wins:hero ? 0 : Math.min(1e9, r.wins+wins), hero:hero || r.hero};
    if (hero) succeed(sim,r,a.state);
    else if (here(sim) && D.ui) D.ui.persist();
  }
  a.due = sim.t + (hero ? 3 : 8);
}
F.down = function (sim, v, by) {
  var a = sim.sky;
  if (!a.engaged) return;
  if (v === a.u) {
    var hero = D.skySnap(sim.fld.save, sim, by && by.side === 'ally' ? by : a.last);
    if (!hero) say(sim, '마지막 일격을 가한 이가 없어 천마가 돌아옵니다.');
    end(sim, hero);
  } else if (v.side === 'ally') {
    if (sim.result) end(sim, null, sim.result === 'lose');
    else if (v.role === 'cmd') checkLow(sim);
  }
};
function engage(sim) {
  var a = sim.sky, b = a.u;
  clearOrder(sim);
  a.until = sim.t + F.limit(b);
  a.engaged = true; a.warned = false; a.low = false; a.next = 0; a.hits = Object.create(null);
  b.gcd = 0; b.gauge = 100; b.uc = 0; b.busy = .3;
  b.skipT = b.calmT = b._invT = 0; b.home = {x:b.x,y:b.y};
  sim.rouse(b); sim.lastHit = sim.t;
  b.title = title(a.state);
  if (here(sim) && D.showBoss) { D.showBoss(b); meter(sim); }
  checkLow(sim);
}
F.start = function (sim, ticket) {
  var a = sim.sky, me = lead(sim);
  if (!a || !a.u || a.u.dead || a.engaged || !me || sim.result || a.closed || a.pending ||
      (a.remote && !a.readOnly && (!ticket || ticket.key !== a.state.key))) return false;
  if (here(sim) && sim.fld.save.skyEnding) return false;
  a.house=D.egGen(sim.fld.save);
  a.ticket = ticket; a.approach = me;
  if (D.skyMarch && here(sim)) D.skyMarch(me, a.u);
  else sim.setOrder(me.id, {t:'attack', tid:a.u.id});
  if (D.fpDist(me,a.u) <= VISIT) engage(sim);
  return true;
};
F.tick = function (sim) {
  var a = sim.sky, b = a.u;
  if (!b) {
    if (a.due && sim.t >= a.due && !a.pending) spawn(sim);
    return;
  }
  if (a.approach) {
    var m = a.approach;
    if (m.dead || !m.order || m.order.tid !== b.id) clearOrder(sim);
    else if (D.fpDist(m,b) <= VISIT) engage(sim);
  }
  if (!a.engaged) return;
  if (!b.aggro) { end(sim, null); return; }
  if (sim.t >= a.until - 1e-8) {
    end(sim, null);
    say(sim,'결투 시간이 끝났습니다. 천마가 물러납니다.');
    return;
  }
  checkLow(sim);
};
function checkLow(sim) {
  var a = sim.sky, me = lead(sim);
  if (!me || a.ask) return;
  if (a.lowId !== me.id) { a.lowId = me.id; a.low = a.warned = false; }

  var low = me.hp > 0 && me.hp <= me.mhp * LOW;
  if (low && (!a.low || sim.t >= a.next)) warn(sim);
  a.low = low;
}
function warn(sim) {
  var a = sim.sky;
  a.lowId = lead(sim).id;
  a.ask = a.warned = a.low = true;
  a.next = sim.t + AGAIN;
}


F.evade = function (sim,u,x,y) {
  if (u !== lead(sim)) return;
  var b = sim.sky.u, c = b.casting || sim.sq.find(function (q) { return q.u === b && q.sk === 'sky_step' && !q.end; });
  if (!c || !D.SKILLS[c.sk].sky) return;
  var from = false;
  for (var i=0;i<c.tiles.length;i++) {
    var t = c.tiles[i];
    if (t[0] === u.x && t[1] === u.y) return;
    if (t[0] === x && t[1] === y) from = true;
  }
  if (from) u.skyEvade = c.c;
};
F.GAP = 3;
F.opening = function (sim,b,vs) {
  if (!sim.sky || !sim.sky.engaged || b !== sim.sky.u || b.dead) return;
  var me = lead(sim);
  if (me && sim._at && me.skyEvade === sim._at && vs.indexOf(me) < 0) b.skyOpen = sim.t + F.GAP;
};

F.guard = function (sim, v, dmg, src) {
  var a = sim.sky, b = a.u;
  if (v === b) {
    if (v.skyOpen > sim.t) {

      var near = src && src.side === 'ally' && D.fpDist(src,v) <= 2;
      return dmg * (v.skyHero ? 3 : 1) * (near ? 2 : 1);
    }
    return Math.min(Math.max(0,v.hp-F.floor(v)), Math.max(1,Math.round(dmg*.2)));
  }
  if (a.ask) return 0;
  if (!src || !b || (src !== b && src.owner !== b.id)) return dmg;
  var hits = a.hits || (a.hits = Object.create(null));
  var cap = v.mhp * .48, h = hits[v.id] || (hits[v.id] = {left:cap,t:sim.t});
  h.left = Math.min(cap, h.left + Math.max(0,sim.t-h.t)*v.mhp*(b.skyHero ? .05 : .17));
  h.t = sim.t;
  var soft = b.skyHero ? dmg/(1+dmg/(v.mhp*.64)) : dmg;
  var n = Math.min(Math.floor(h.left), Math.floor(v.mhp*.35), Math.round(soft));
  if (!n) return 0;
  h.left -= n;
  if (sim.fld && v.hp > v.mhp*LOW && v.hp-n <= v.mhp*LOW && v === lead(sim)) {

    n = Math.min(n,v.hp-(a.warned ? 1 : Math.max(1,Math.floor(v.mhp*.15))));
    warn(sim);
  }
  return n;
};
F.beg = function (sim) {
  var a = sim.sky, spot = D.fieldSafeSpot(sim);
  if (!a || a.closed || !a.engaged || !a.ask || !spot || sim.result) return false;

  var r = a.state;
  end(sim, null, true);
  D.fieldCalm(sim, 15); sim.seqClear(); sim.rsvClear(); sim.hunt = false;
  D.fieldTeleport(sim, spot.x, spot.y);
  if (here(sim)) {
    D.G.goal = D.G.pendPoi = D.G.guideExit = null;
    if (D.G.view) { D.G.view.pan = {x:0,y:0}; D.G.view.tgt = null; }
    if (D.ui) {
      D.ui.persist();
      D.skyRite.show({mercy:true, gen:r.gen, hero:r.hero}, function () {
        say(sim, a.pending && a.pending.retry ? '천마 표식을 눌러 결과를 다시 보내세요.' : '천마가 목숨을 살려 주었습니다. 들머리로 돌아왔습니다.');
      });
    }
  }
  return true;
};


function card(sim, danger) {
  var a = sim.sky, r = a.state, u = a.u, me = lead(sim), U = D.ui;
  if (!u || !me || a.panel || !here(sim)) return;
  var next = u.skyHero, pct = Math.max(1, Math.floor(100 * me.hp / me.mhp)), skill = next && D.SKILLS[next.ult];
  var intro = '<div class="sky-head"><span></span><div><small>' +
    (a.remote ? '모두의 천마' : '이 저장의 천마') + ' · ' + r.gen + '대</small><h2>' +
    U.esc(desc(r)) + '</h2><b data-sky-record>' + r.wins + '승</b>' +
    (danger ? '' : '<br><small>체력 ' + u.mhp.toLocaleString('ko-KR') + '</small>') + '</div></div>';
  var body = danger ?
    '<h3>천마에게 자비를 빌겠습니까?</h3><p>' + U.esc(me.name) + '의 체력 <b>' + pct + '%</b> · 천마 ' +
    Math.ceil(100*u.hp/u.mhp) + '%</p><p>목숨을 빌면 남은 체력 그대로 들머리로 돌아갑니다. ' +
    (a.readOnly ? '연습 결투는 기록에 남지 않습니다.' : '<b>천마의 1승</b>으로 기록됩니다.') + '</p>' :
    '<p>마지막 일격을 가한 이가 천마가 됩니다. 공방 1.5배, 체력 100배.</p>' +
    '<div class="sky-arts"><b>천마군림보</b> 세 번째 발길에 밀려납니다.<br><b>월식참</b> 두 칸 너비로 달려듭니다.<br><b>흑풍장</b> 멀리 있는 적을 끌어옵니다.' +
    (skill ? '<br><b>이어받은 필살기</b> ' + U.esc(skill.name) : '') + '</div>' +
    '<p><b>결투 '+F.limit(u)+'초</b> · 호신강기가 피해를 80% 줄이고 마지막 체력 20%를 지킵니다. 마지막 타격 전에 <b>비키기</b>나 직접 이동으로 붉은 칸을 벗어나세요.</p>' +
    '<p><b>빈틈 '+F.GAP+'초</b> · '+(next ? '피해 3배, 두 칸 안에서 6배' : '호신강기 해제, 두 칸 안에서 피해 2배')+'</p>';
  var tip = danger ? '' : '<p class="sky-tip">결투 중 이탈 불가 · 체력 30% 이하에서 빌기<br>' +
    (a.readOnly ? '연습 결투 · 세대와 기록은 바뀌지 않습니다.' :
      '<b>승리 시 100년 후 · 후계 자동 선택 · 전원 1레벨</b><br>'+(a.remote ? '캐릭터와 지휘관 이름이 공개됩니다.' : '이 저장에만 기록됩니다.')) + '</p>';
  var buttons = danger ? '<button class="btn" data-sky-stay>계속 싸운다</button><button class="btn gold" data-sky-beg>살려달라고 빌기</button>' :
    '<button class="btn" data-close>돌아가기</button><button class="btn gold" data-sky-start>맞선다</button>';
  var o = a.panel = U.overlay('<div class="sky-info">' + intro + body + '</div>' + tip + '<div class="sky-keys">' + buttons + '</div>', 'modal center sky-card' + (danger ? ' sky-low' : ''));
  if (D.skyArt) {
    var portrait = o.querySelector('.sky-head span');
    portrait.appendChild(D.skyArt.portrait(u));
    if (!danger && next && D.skyRite) {
      var replay = document.createElement('button');
      replay.type = 'button'; replay.className = 'sky-replay'; replay.textContent = '즉위식 보기';
      replay.onclick = function () {
        if (!here(sim) || a.panel !== o || a.state !== r) return;
        o.close();
        D.skyRite.show({hero:next, gen:r.gen, replay:true},function () {});
      };
      portrait.appendChild(replay);
    }
  }
  o.onclose = function () { a.panel = null; };
  if (danger) {
    o.querySelector('[data-sky-stay]').onclick = function () { a.ask = false; o.close(); };
    o.querySelector('[data-sky-beg]').onclick = function () { if (a.panel === o && here(sim)) F.beg(sim); };
    return;
  }
  var start = o.querySelector('[data-sky-start]');
  start.onclick = function () {
    function go(ticket) {
      if (!here(sim) || a.panel !== o || u !== a.u) return;
      o.close();
      if (ticket && (ticket.key !== r.key || ticket.wins > r.wins)) {
        sync(sim, ticket);
        if (ticket.key !== r.key) return;
      }
      if (F.start(sim, ticket)) U.A('ok');
    }
    if (!a.remote || a.readOnly) { go(null); return; }
    start.disabled = true; start.textContent = '확인 중';
    api.begin().then(go, function () {
      if (a.panel !== o) return;
      start.disabled = false; start.textContent = '다시 확인';
      o.querySelector('.sky-tip').textContent = '현재 천마를 확인할 수 없습니다. 연결을 확인해 주세요.';
    });
  };
}
F.open = function (sim) {
  var a = sim.sky, f = sim.fld;
  if (!here(sim) || !a || a.panel || a.engaged || D.G.hold) return;
  if (a.pending) {
    var retry = a.pending.retry;
    if (retry) { a.pending.retry = null; retry(); }
    return;
  }
  if (a.approach) { clearOrder(sim); return; }
  if (f.amb || f.boss && !f.boss.far) { say(sim, '지금 맞선 무리부터 상대하세요.'); return; }
  if (!a.u) {
    if (a.error) a.check = 0;
    else say(sim, '천마가 돌아오고 있습니다.');
    return;
  }
  card(sim, false);
};
function detach(sim) {
  var a = sim.sky;
  a.closed = true;
  if (a.panel && a.panel.isConnected) a.panel.close();
  if (a.unwatch) a.unwatch();
  if (a.badge) a.badge.remove();
  F.active = null;
}
F.frame = function (sim, now) {
  if (F.active && F.active !== sim) detach(F.active);
  var a = sim && sim.sky, G = D.G;
  if (!a || a.closed) return;
  if (!here(sim)) { detach(sim); return; }
  var write = api.ready(), remote = write || api.canRead();
  if (remote !== a.remote || remote && (a.account !== D.Online.uid || a.readOnly !== (remote && !write))) {
    remove(sim); detach(sim);
    F.enter(sim,sim.fld.save); a = sim.sky;
  }
  if (!a.badge) {
    F.active = sim;
    var b = a.badge = document.createElement('button');
    b.id = 'skyTrail'; b.type = 'button';
    b.innerHTML = '<span></span><b></b><small></small>';
    b.onclick = function () { F.open(sim); };
    document.getElementById('s-game').appendChild(b);
  }
  if (a.remote && (!a.unwatch || a.error && Date.now() >= a.check)) watch(sim);
  if (a.ask && !a.panel) card(sim, true);
  if (a.nextFrame > now && a.badge.hidden === a.engaged) return;
  a.nextFrame = now + 250;
  a.badge.hidden = a.engaged;
  if (a.engaged) return;
  var me = lead(sim), who = a.u, label = who ? who.name : '천마';
  var sub = a.pending ? a.pending.retry ? '결과 다시 전송' : '결과 전송 중' :
    a.approach ? '추적 취소' : who && me ? D.fpDist(who, me) + '칸 · ' + a.state.wins + '승' :
    a.error ? '연결 재시도' : a.state ? '다시 오는 중' : '확인 중';
  if (label !== a.label) { a.label = label; a.badge.querySelector('b').textContent = label; }
  if (sub !== a.sub) { a.sub = sub; a.badge.querySelector('small').textContent = sub; }
};
})(DS);


(function () {
'use strict';
var DS = globalThis.DS, X = DS.skfx, G = DS.sk2 && DS.sk2.G;
if (!X || !G) return;
var A = DS.skyArt = {}, PI = Math.PI, TAU = PI*2, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max;
var ink = '#110c22', violet = '#9553ff', rose = '#ff345e', gold = '#ffba56', cream = '#fff3bf';
var smoke = ['#4c344c','#8f6867','#e6af83'], wisps = [], sigil, fault;
function cv(w, h) { var b = document.createElement('canvas'); b.width = w; b.height = h; return b; }
function arc(g, x, y, r, a, b, color, w) {
  g.beginPath(); g.arc(x, y, r, a, b); g.lineWidth = w; g.strokeStyle = color; g.stroke();
}
function gem(g, x, y, w, h, c) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x-w,y); g.lineTo(x,y-h); g.lineTo(x+w,y); g.lineTo(x,y+h); g.fill();
}
function boss(V) { var u = V.sim.sky.u; return u && V.vu[u.id]; }
A.move = function (id) { return id === 'sky_step' || id === 'sky_cut' || id === 'sky_grip'; };


function dress(h) {
  if (h.type && !h.tk && (h.merc || DS.keepsBody(h))) {
    return DS.personLook({type:h.type, g:h.grade, v:(h.v || 0)%4, wi:h.wi, wa:h.wa});
  }
  var base = DS.lookName(h.cls || 'cle', DS.tierOfL(h.L || 1), h.tk);
  return [DS.dressName(base,{ w:h.w, a:h.a, x:h.sx, v:h.v, wi:h.wi, wa:h.wa }),null];
}
function sprite(u, v, pose, step, flip) {
  var h = u.skyHero;
  if (v.skyWho !== h || !v.dn) {
    var d = dress(h);
    v.skyWho = h; v.dn = d[0]; v.skyPal = d[1];
  }
  return DS.spriteCanvas(v.dn,v.skyPal,{ hd:1, flip:flip, pose:pose, step:step });
}

var bodies = new WeakMap();
function mantle(src) {
  if (bodies.has(src)) return bodies.get(src);
  var b = cv(160,160), g = b.getContext('2d'), a = cv(160,160), q = a.getContext('2d');
  q.imageSmoothingEnabled = g.imageSmoothingEnabled = DS.ART !== 'pixel';
  q.drawImage(src,0,0,160,160);
  q.globalCompositeOperation = 'source-in';
  var col = q.createLinearGradient(0,0,32,160);
  col.addColorStop(0,cream); col.addColorStop(.48,'#ff9569'); col.addColorStop(.85,'#bc62ff');
  q.fillStyle = col; q.fillRect(0,0,160,160);
  g.drawImage(a,-3,0); g.drawImage(a,3,0); g.drawImage(a,0,-3); g.drawImage(a,0,2);
  g.drawImage(src,0,0,160,160);
  bodies.set(src,b);
  return b;
}

function corona(k) {
  if (wisps[k]) return wisps[k];
  var b = cv(144,120), g = b.getContext('2d'), t = k/16*TAU, i, j, s;
  g.scale(2,2); g.translate(36,45);
  G.soft(g,0,-8,36,ink,.93); G.soft(g,0,-3,32,'#100424',.98);
  G.glow(g,0,-14,36,violet,.58);
  for (i = 0; i < 16; i++) {
    s = i%2 ? 1 : -1;
    var x = s*(8 + 12*G.hs(i,9)), tip = s*(16 + 16*G.hs(i,5) + 2*sin(i+t)), y = -10 - 24*G.hs(i,8) - 4*sin(i+2*t);
    for (j = 0; j < 3; j++) {
      var w = s*(6-j*1.8), tx = tip-j*s*1.4, ty = y+j*2.8, curl = s*4*sin(t+i*3.1);
      g.fillStyle = j === 0 ? '#6d1dca' : j === 1 ? '#17082e' : i%4 < 2 ? '#b23786' : '#542198';
      g.beginPath(); g.moveTo(x-w, 10); g.bezierCurveTo(x-2*w,-6,tx+curl,ty+13,tx,ty);
      g.bezierCurveTo(tx-s,ty+9,x+2*w+curl,-5,x+w,8); g.quadraticCurveTo(x,11,x-w,10); g.fill();
    }
  }

  var m = g.createRadialGradient(0,-11,4,0,-11,21);
  m.addColorStop(0,'#080419'); m.addColorStop(.78,'#140528'); m.addColorStop(.96,'#6c1d68'); m.addColorStop(1,'#ff495d');
  g.fillStyle = m; g.beginPath(); g.arc(0,-11,21,0,TAU); g.fill();
  arc(g,0,-11,21,.15,TAU-.18,'#f66e80',.8);
  arc(g,0,-11,20.8,PI*1.02,PI*1.8,cream,1);
  arc(g,0,-11,23,PI*1.12,PI*1.47,gold,.7);
  arc(g,0,-11,23,PI*1.53,PI*1.88,gold,.7);
  G.flare(g,-12,-28,6+sin(t)*2,gold,.95,.22);
  G.pool(g,0,4,28,rose,.7);
  return (wisps[k] = b);
}


var silk, founder, light, glint;
function weave() {
  var layers = {}, g, edge = '#e5faff', deep = '#050513', thread = '#ffdd83';
  function layer(name) {
    var b = layers[name] = cv(320,320);
    g = b.getContext('2d'); g.scale(2,2); g.lineJoin = g.lineCap = 'round';
  }
  function tone(x,y,x2,y2,colors) {
    var c = g.createLinearGradient(x,y,x2,y2);
    colors.forEach(function (v,i) { c.addColorStop(i/(colors.length-1),v); });
    return c;
  }
  function paint(d,fill,line,w) {
    var p = new Path2D(d);
    if (line) { g.strokeStyle=line; g.lineWidth=w || 1; g.stroke(p); }
    if (fill) { g.fillStyle=fill; g.fill(p); }
  }
  var cloth = ['#61709b','#20233e','#08091a','#171830','#050510'];
  var metal = ['#fffcc6','#ffcf63','#ba7023','#693213','#d99531','#fff598'];
  var skin = ['#f6fcff','#c6d2ec','#7b82a3','#49496a','#27233f'];
  layer('skirt');
  paint('M55 87 L99 86 Q105 126 124 146 L111 143 L114 150 L93 148 L91 156 L80 157 L77 148 L69 155 L54 154 L54 149 L27 151 Q34 146 37 140 L13 144 Q44 129 55 87Z',
    tone(26,120,112,145,cloth),'#96cafa',1.6);
  paint('M23 141 Q48 123 56 99 Q50 125 36 138 L44 133 L37 140Z M38 147 Q54 132 62 105 L52 138 L65 119 L54 143Z M70 150 L76 109 L79 130Z M81 148 L85 116 L88 149Z M89 108 Q94 132 109 144 L101 143Z','#343753');
  paint('M26 139 Q44 128 51 111 M39 147 Q51 143 55 137 M46 145 L52 145 M117 142 L105 133 M92 148 L90 152 L82 153 M108 138 L115 142',null,'#be832d',1.4);
  paint('M48 131 Q65 110 64 94 Q71 120 53 138 L58 125Z M82 111 L80 152 L86 149Z M53 146 L69 121 L62 147Z M39 147 L44 134 L40 138Z','#0b0a17');
  paint('M98 100 L103 125 L98 121 L99 129 L95 116Z M89 109 L93 131 L93 119Z','#484765');
  layer('back');
  paint('M69 42 L89 39 L98 45 L110 45 L120 62 L107 72 L98 99 L56 102 L46 80 L37 69 Q41 59 50 56 L63 52Z',tone(82,47,96,96,['#392446','#0a0b19','#201723','#080713']),edge,2.4);

  paint('M40 67 Q79 57 95 43 L108 45 L112 61 Q94 88 66 91 L45 82Z',tone(102,46,84,95,['#feed96','#a66d26','#51331e','#161224']));
  paint('M92 51 Q102 52 102 63 Q109 60 106 48 L111 56 Q116 72 92 76 L83 86 L86 78 L75 82 Q89 74 86 70 L79 74 L84 60Z M95 48 L99 58 L88 55 L95 60 L90 65 L78 65Z','#201527');
  paint('M47 75 Q50 90 76 85 C107 80 89 67 99 61 Q111 54 100 45 Q117 48 108 63 C98 71 109 78 91 85 Q66 96 47 75Z',tone(54,81,114,58,metal));
  g.save(); g.translate(0,6);
  paint('M94 66 L86 63 L91 67 L84 66 L89 71 L82 73 L84 76 L75 80 L76 74 L80 72 L76 69 L82 69 L83 63 L79 59 L86 61 L86 54 L90 58 L89 49 L95 58 L101 52 L97 60 L101 58Z',tone(79,58,97,71,metal),deep,1.4);
  paint('M85 64 L92 63 L88 67Z M76 76 L84 71 L80 76Z M99 67 L106 61 L103 68 L100 71 L105 69 L101 74 L96 77 L99 73 L95 74Z M95 81 L95 78 L90 82 L89 80 L84 85 L89 84Z','#311a1b');
  paint('M87 65 L90 64 L88 66Z M103 48 L109 53 L109 48Z M98 66 L104 59 L100 65Z','#fffac4');
  paint('M80 73 C94 76 95 80 107 72 M78 76 C81 86 74 84 67 81 M94 60 Q103 46 93 45 ',null,thread,1);
  g.restore();
  paint('M45 80 Q78 105 106 75 M75 87 Q87 92 101 77 M87 83 Q96 87 99 74',null,thread,.96);
  paint('M78 77 L86 72 L83 76 L89 75 L84 79 L89 78 L82 82 L81 79 L74 81Z','#ffca56',deep,1);
  paint('M84 74 L87 73 L85 75Z M75 79 L80 77 L79 79Z','#fff28c');
  paint('M52 90 Q75 100 100 87 L99 95 Q85 101 48 100Z','#100e1c');
  paint('M55 94 Q76 101 99 91 M87 97 L91 96 L94 105 L91 102 L89 109Z',null,'#ce8429',1.4);

  paint('M46 59 Q29 68 34 83 L29 95 Q26 107 47 112 L63 124 L78 95 Q65 89 56 91 L49 82Z',tone(32,75,59,112,cloth),'#9cbbf2',1.7);
  paint('M35 71 L46 60 Q48 79 62 91 L53 89 L59 94 L43 90 L39 85 L45 88Z',tone(38,67,54,95,metal));
  paint('M34 78 L46 82 L40 74 L52 83 L46 81 L49 86 L44 85 L53 90 L39 85 L40 88 L34 87Z M35 96 Q49 87 72 95 Q48 97 47 110 L39 102 L47 100Z','#08091a');
  paint('M63 93 Q54 104 54 116 L68 131 Q64 110 80 96 Q70 91 63 93Z',tone(54,97,73,103,cloth),deep,2);
  paint('M58 113 Q58 100 66 95 M32 93 Q29 99 36 102',null,'#7584a5');
  paint('M71 98 L78 95 Q82 93 87 98 L90 102 L88 105 L89 108 L86 110 Q84 115 78 112 L73 109 L74 103 L71 102Z',tone(75,95,84,114,skin),deep,2);
  paint('M73 98 L80 98 L84 102 L80 102 L76 99 M75 103 L80 102 L87 105 M74 106 Q79 105 86 109 M75 109 L82 112',null,'#28223c',1.1);
  paint('M75 97 L80 96 L83 98 M76 104 L79 104 M76 107 L78 107',null,'#fff6e6');
  layer('arm');

  paint('M103 42 L110 26 L111 16 L109 11 L110 8 L112 9 L114 12 L114 3 L116 1 L117 10 L119 2 L121 3 L120 12 L122 11 L123 13 L119 20 L118 26 L120 34 L115 43Z',tone(109,20,119,22,skin),'#c9e9ff',1.4);
  paint('M117 11 L117 3 L118 3 L119 7Z M111 13 L115 16 L116 24 L113 19Z M117 12 L120 11 L118 14 L119 15 L116 18 L117 15 L115 13Z M116 24 L117 33 L111 35Z','#444362');
  paint('M111 12 L115 15 M112 20 L109 29 M116 4 L116 9',null,'#fff');
  paint('M96 49 Q103 42 104 31 Q114 24 121 31 C124 51 140 56 151 70 L140 69 L145 78 Q137 84 138 102 L130 97 L132 115 Q110 112 103 92 L98 80 L104 74 L106 62Z',tone(101,46,143,35,cloth),edge,2);
  paint('M106 34 Q112 27 119 32 Q123 49 134 58 Q116 46 106 34Z',tone(109,32,125,47,skin));
  paint('M105 38 C126 43 128 58 145 67 L135 64 L140 75 L125 61 Q135 82 130 100 L119 82 L122 106 Q111 99 109 82 L113 86 Q116 64 105 38Z',deep);
  paint('M112 46 Q127 55 130 65 L120 56 L126 77Z M133 64 L141 72 L136 73 L137 86Z M110 89 L119 101 L117 94 L130 111Z','#242440');
  paint('M97 47 L103 40 L108 43 L117 72 L111 65 L112 73 L105 77 L102 62Z',tone(97,56,116,49,metal),deep,1.9);
  paint('M102 47 L108 49 L108 54 L104 50 L106 56 L111 56 L113 63 L108 60 L111 66 L107 72Z M101 43 L105 42 L105 45Z','#533419');
  paint('M104 33 L110 30 L119 31 M121 34 Q127 53 143 61 M99 46 L103 43 M108 46 L111 51',null,'#fff8dc',1.2);
  paint('M112 67 L118 71 L116 65 L122 74 L121 79 L116 75 L117 82 L115 86 L114 76Z M124 88 L126 82 L129 100 L122 94 L126 94Z','#89602f');
  paint('M118 70 L120 73 L119 75Z M115 84 L117 79 L116 88Z M109 93 Q115 107 129 110 L124 105 L128 106 L130 112 Q117 110 109 93Z',thread);
  paint('M114 55 L117 61 L115 60 L118 64 M129 60 Q134 69 134 80 L136 79 M117 92 Q117 102 124 105',null,'#6c7191',.8);
  layer('locks');

  paint('M75 44 C45 53 46 20 19 43 C37 23 46 41 55 41 Q31 28 22 59 C30 43 39 39 50 46 Q63 54 75 44Z M85 38 Q87 49 109 56 L101 56 Q109 61 112 78 C102 61 91 71 79 51Z',deep,'#c0e3ff',1.2);
  paint('M68 42 C47 63 29 57 3 47 Q10 57 32 61 L15 62 Q22 65 42 64 C31 70 14 71 3 69 Q7 74 23 76 L11 82 Q27 80 36 78 C15 88 27 99 4 100 Q14 106 33 95 C57 80 64 96 81 68 L76 84 Q92 76 92 51Z',tone(24,55,41,94,['#6578a4','#151835','#050513','#1a1c33','#050512']),edge,1.8);
  paint('M6 50 Q29 63 57 50 Q31 67 6 50 M7 71 Q33 75 51 63 Q32 78 7 71 M11 101 C23 101 29 83 47 81 Q37 82 28 94Z M43 89 Q69 81 78 64 Q70 83 43 89Z','#9fb8e5');
  paint('M61 61 C43 73 33 66 21 84 Q34 71 55 72 C41 78 33 87 36 104 C34 87 58 84 68 79 L57 91 Q75 80 85 58Z',deep);
  paint('M73 28 Q79 30 86 45 C76 56 84 69 71 84 L74 74 C61 95 27 89 22 116 C26 90 49 87 52 78 L35 83 Q61 65 73 28Z',deep,'#373f69',1.1);
  paint('M76 35 Q69 68 43 78 C56 73 68 70 76 55Z M76 56 C67 85 38 84 28 101 Q37 91 55 86 L45 94 Q71 83 76 56Z','#272d52');
  paint('M70 45 C56 75 40 66 21 78 M42 83 Q74 75 74 49 M55 91 Q79 81 80 64 M21 94 Q23 82 38 78 M93 50 Q108 56 108 63',null,'#7f94c8',.8);
  layer('crown');
  paint('M60 56 Q65 49 60 43 Q57 40 65 32 Q76 15 88 26 Q100 36 96 46 L95 51 Q96 53 102 55 Q97 57 94 55 Q98 60 97 64 Q85 58 85 53 L75 61 L77 57 Q65 67 53 69 Q67 66 68 51Z',tone(65,27,88,60,['#7d94bb','#191934','#050514','#04040c','#191932']), '#ddf7ff',1.7);
  paint('M79 23 Q65 29 63 43 L63 37 L59 44 Q58 37 68 30Z M84 24 Q95 34 94 45 L92 41 Q92 53 101 59 Q94 58 92 51Z M81 25 Q76 31 78 44 L80 36 L81 39 L84 26Z','#f5fcff');
  paint('M80 24 Q70 29 68 48 L70 42 L68 53 L73 45 L71 50 Q74 31 80 24 M84 26 L89 41 L89 34 L92 44 L91 33Z M87 48 Q89 56 95 60 Q87 57 85 54Z','#8395c3');
  paint('M76 29 Q57 43 67 58 L63 55 Q55 45 65 35 L63 42Z M85 27 Q93 49 77 66 L78 59 Q72 71 52 76 L59 70 L61 61 L71 44 L70 59 L77 48 L73 56 Q85 43 85 27Z',deep);
  paint('M89 33 Q94 45 83 55 M65 45 Q64 52 70 55 M60 59 Q51 40 68 29 M82 51 Q69 69 50 72',null,'#92aada',.85);
  return layers;
}

function sovereign(g,t,lift) {
  var p = silk || (silk=weave()), a = .48*(1-lift), wind = sin(t*3.1);
  g.save(); g.imageSmoothingEnabled=true;
  function sway(b,x,y,r) {
    g.save(); g.translate(x,y); g.rotate(r); g.drawImage(b,-x,-y,160,160); g.restore();
  }
  sway(p.skirt,78,91,.043*sin(t*3.1-.9));
  g.drawImage(p.back,0,0,160,160);
  g.save(); g.translate(102,51); g.rotate(a);

  if (lift>.5) {
    g.save(); g.globalAlpha *= (lift-.5)*1.85;
    g.drawImage(azure(),1,-65,30,33);
    g.restore();
    gem(g,15,-51,.9,7,'#ffffff');
    gem(g,15,-51,8,.65,'#f8ffff');
  }
  g.drawImage(p.arm,-102,-51,160,160);
  g.restore();
  sway(p.locks,78,44,.152+.091*wind+.038*sin(t*5));
  g.drawImage(p.crown,0,0,160,160);
  g.restore();
}
function azure() {
  if (light) return light;
  light=cv(256,256);
  var g=light.getContext('2d'), a=g.createRadialGradient(128,128,0,128,128,128);
  a.addColorStop(0,'#fff'); a.addColorStop(.27,'#c5faff'); a.addColorStop(.54,'#579efdde');
  a.addColorStop(.77,'#2947bf80'); a.addColorStop(1,'#10155300');
  g.fillStyle=a; g.fillRect(0,0,256,256);
  return light;
}

A.audience = function (g,t) {
  var q = G.io(min(1,t/.72));
  g.save(); g.imageSmoothingEnabled=true;
  g.drawImage(azure(),-187,-258,374,298);
  g.globalAlpha=.35+.65*q;
  g.drawImage(azure(),-69,-231,230,159);
  for (var i=0; i<22; i++) {
    var f=(i*.73+t*.21)%1;
    g.globalAlpha=sin(f*PI)*.78;
    gem(g,cos(i*29)*(80+f*71)+sin(f*5)*11,-12-214*f,i%4 ? .75 : 1.4,2+i%4,'#cafaff');
  }
  g.globalAlpha=1; g.translate(-105,-202); g.scale(1.31,1.31);
  sovereign(g,t,q); g.restore();
};
A.effigy = function (u) {
  if (u.skyHero) return mantle(sprite(u,{},'',0,true));
  if (!founder) {
    founder=cv(160,160); sovereign(founder.getContext('2d'),0,1);
  }
  return founder;
};
A.portrait = function (u) {
  var c = cv(200,200), g = c.getContext('2d');
  if (u.skyHero) {
    g.drawImage(corona(6),-28,0,256,213);
    g.drawImage(A.effigy(u),18,21,164,164);
  } else {
    g.drawImage(azure(),-24,-35,256,260);
    g.translate(-33,13); g.scale(1.59,1.59); sovereign(g,.38,1);
    var fade = g.createLinearGradient(0,97,0,117);
    fade.addColorStop(0,'#0000'); fade.addColorStop(1,'#000');
    g.globalCompositeOperation='destination-out'; g.fillStyle=fade; g.fillRect(0,97,160,63);
  }
  return c;
};

function footSeal() {
  if (sigil) return sigil;
  sigil = cv(208,208);
  var g = sigil.getContext('2d'), i;
  g.translate(104,104);
  g.fillStyle = '#0e0417b8'; g.beginPath(); g.arc(0,0,93,0,TAU); g.fill();
  arc(g,0,0,92,0,TAU,'#43082f',10); arc(g,0,0,92,0,TAU,rose,5); arc(g,0,0,88,0,TAU,cream,2);
  arc(g,0,0,71,0,TAU,'#c757bd',3);
  for (i=0; i<12; i++) {
    g.rotate(PI/6);
    gem(g,0,-86,i%3 ? 4 : 9,i%3 ? 8 : 17,ink);
    gem(g,0,-86,i%3 ? 2 : 6,i%3 ? 6 : 13,i%3 ? '#ed9bef' : gold);
    if (!(i%3)) gem(g,0,-86,2,8,cream);
    arc(g,0,0,79,.1,.42,'#ffc277',2);
  }
  return sigil;
}
function stamp(V, v) {
  var p = v.skyStep;
  v.skyStep = null;
  if (!p || v.u.dead || !V.onScreen(p.x,p.y)) return;
  var a = v.skyDust || (v.skyDust=[]);
  p.start = V.gclk; p.x = p.x*16+8; p.y = p.y*16+22;
  a.push(p); if (a.length > 4) a.shift();
  var s = V.screenOf(v.x,v.y);
  if (s.x < 0 || s.x > V.W || s.y < V.inset.top || s.y > V.H - V.inset.bottom) return;
  if (!V.calmN) V.shake = max(V.shake,p.dash ? .25 : .115);
  if (!p.dash) V.sfx('step');
}
A.walk = function (V, v, e) {

  if (v.skyStep) stamp(V,v);
  v.skyStep = { x:e.x+.5, y:e.y+.5, dash:!!e.dash, seed:e.x*31+e.y };
};
function tracks(V, g, v) {
  var a = v.skyDust;
  for (var i = a ? a.length-1 : -1; i >= 0; i--) {
    var p = a[i], f = (V.gclk-p.start)/.84, k = G.out(f), r = p.dash ? 50 : 37;
    if (f >= 1) { a.splice(i,1); continue; }
    var x = p.x, y = p.y, fade = 1-f;
    G.crack(g,x,y-3,r*.8, p.seed,fade,rose);
    G.ring(g,x,y,17+k*r,rose,fade*.96,{w:2*fade+.6});
    if (!V.lite) G.ring(g,x,y,13+G.out(f*.84)*r*.86,violet,fade*.8,{w:1});
    if (!V.calmN) {
      for (var s = -1; s <= 1; s+=2) {
        g.save(); g.translate(x+s*(20+16*k),y+2); g.scale(.67,.56);
        G.dust(g,0,0,f,p.seed+s,.8*fade,false,smoke); g.restore();
      }
      if (!V.lite) G.debris(g,x,y,f,p.seed,'#cf956a',{n:6,r:r,h:10,s:1.6,dark:'#321731'});
    }
  }
}
A.ground = function (V, g) {
  var v = boss(V);
  if (!v) return;
  if (v.skyStep && v.t >= .88) stamp(V,v);
  tracks(V,g,v);
  if (v.dying >= 0 || !V.onScreen(v.x,v.y)) return;
  var x = v.x*16+8, y = v.y*16+20, t = G.t(V,V.time);
  g.save(); g.globalAlpha = v.alpha;
  G.soft(g,x,y,48,'#150325',.96,.62);
  G.pool(g,x,y-4,33,rose,.65);
  g.translate(x,y); g.scale(1,.45); g.rotate(t*.57);
  g.imageSmoothingEnabled = true; g.drawImage(footSeal(),-25,-25,50,50);
  g.restore();
};
A.body = function (V, g, v, x, foot, dx, dy, death) {
  var u = v.u, still = V.calmN, t = G.t(V,V.time), face = u.face < 0, cast = u.casting;
  var move = !still && v.t < 1 && !v.skid && death < 0, lean = 0, rise = 0;
  var pose = death >= 0 ? '' : v.lunge ? 'atk' : cast || v.cast ? 'cast' : v.hit ? 'hit' : '';
  var step = move && !pose ? 1+(((v.tx+v.ty)|0)&1) : 0;
  if (!still && death < 0) {
    rise = move ? 3*sin(v.t*PI) : .45*sin(t*3);
    if (cast && A.move(cast.sk)) {
      var f = 1-cast.t/cast.dur;
      if (cast.sk === 'sky_step') rise += 7*G.io(f*1.6)*(1-G.io((f-.92)/.08));
      else lean = (face ? 1 : -1)*.12*G.io(f*2);
    }
    if (v.skp) { rise -= v.skp.oy; dx += v.skp.ox; }
  }
  var first = !u.skyHero, size = first ? 46 : 38, h = size*(death > .36 ? 1-(death-.36)*.9 : 1);
  g.save(); g.globalAlpha = v.alpha; g.translate(x,foot-12);
  g.imageSmoothingEnabled = false;
  var gap = u.skyOpen > V.sim.t;
  if (gap) g.globalAlpha *= .28;
  if (first) g.drawImage(azure(),-35,-51,70,68);
  else g.drawImage(corona(V.lite ? 0 : (t*12|0)%16),-36,-45,72,60);
  if (!V.lite) G.embers(g,0,9,62,46,t,9,first ? '#ccf7ff' : '#ffc77d',11,.98);
  if (gap) g.globalAlpha = v.alpha;
  g.save(); g.translate(dx,12+dy-rise); g.rotate(lean);
  g.imageSmoothingEnabled = DS.ART !== 'pixel';
  var flash = !still && (v.flash>0 || death>0);
  if (first) {
    var idle = .24+.08*sin(t*2);
    var power = cast ? G.io(1-cast.t/cast.dur) : v.cast ? 1-G.io(v.cast.t) : 0;
    var lift = still ? 1 : death>=0 ? 0 : idle+(1-idle)*power;
    g.translate(-size/2,-h); g.scale(size/160,h/160);
    var wind = V.lite ? 0 : t;
    if (flash) {

      if (!glint) glint=cv(160,160).getContext('2d');
      glint.clearRect(0,0,160,160);
      sovereign(glint,wind,lift);
      glint.globalCompositeOperation='source-atop'; glint.fillStyle='#fff3bf77';
      glint.fillRect(0,0,160,160); glint.globalCompositeOperation='source-over';
      g.drawImage(glint.canvas,0,0);
    } else sovereign(g,wind,lift);
  } else {
    var src = sprite(u,v,DS.ART === 'new' ? pose : '',step,face);
    g.drawImage(mantle(src),-size/2,-h,size,h);
    if (flash) {
      g.globalAlpha *= death>0 ? .45 : .48;
      g.drawImage(DS.spriteCanvas(v.dn,v.skyPal,{ hd:1, flip:face, pose:pose, step:step, tint:cream }),-size/2,-h,size,h);
    }
  }
  g.restore();

  g.scale(1,.37);
  arc(g,0,14,19,.18,PI-.1,ink,4);
  arc(g,0,14,19,.18,PI-.1,'#dc3b8a',2.2);
  arc(g,0,14,19,.42,PI-.46,cream,.9);
  var b = 1.57+1.22*sin(t*2);
  G.flare(g,cos(b)*19,14+sin(b)*19,6,rose,.95,.1);
  g.restore();
};


function plate(V,v,gen,wins) {
  var h = v.u.skyHero, p = v.skyPlate, dp = V.dpr || 1;
  if (p && p.who === h && p.gen === gen && p.wins === wins && p.dp === dp && p.lux === DS.LUX) return p;
  var name = h ? h.name + (h.own ? ' ('+h.own+')' : '') : '이천상';
  var title = gen+'대 천마', count = wins+'승', font = DS.cvFont(12), small = DS.cvFont(10);
  var b = cv(1,1), g = b.getContext('2d');
  g.font = font;
  var titleW = g.measureText(title).width, nameW = g.measureText(name).width;
  g.font = small;
  var countW = g.measureText(count).width, row = titleW+12+countW;
  var r = Math.ceil(min(202,max(row+24,nameW+20))/2), w = r*2, H = 42;
  b.width = Math.ceil((w+24)*dp); b.height = Math.ceil(H*dp);
  g.scale(dp,dp); g.translate(r+12,0);
  var fade = g.createLinearGradient(0,0,0,36);
  fade.addColorStop(0,'#591538'); fade.addColorStop(.46,'#330f28'); fade.addColorStop(.52,'#190f26'); fade.addColorStop(1,'#100a1a');
  g.beginPath(); g.moveTo(-r-7,1); g.lineTo(r+7,1); g.lineTo(r-2,10); g.lineTo(r-2,31);
  g.lineTo(r-8,37); g.lineTo(8,37); g.lineTo(0,41); g.lineTo(-8,37); g.lineTo(8-r,37);
  g.lineTo(2-r,31); g.lineTo(2-r,10); g.closePath();
  g.lineWidth = 2; g.strokeStyle = ink; g.stroke(); g.fillStyle = fade; g.fill();
  g.lineWidth = .8; g.strokeStyle = '#e48356'; g.stroke();
  g.fillStyle = '#ffde91'; g.fillRect(3-r,1,w-6,1);
  for (var s=-1; s<=1; s+=2) {
    gem(g,s*(r-2),11,4,7,'#71243f');
    gem(g,s*(r-2),11,2.5,5,gold); gem(g,s*(r-2),11,1,3,cream);
  }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.save(); g.scale(min(1,(w-24)/row),1);
  g.font = font; g.fillStyle = cream; g.fillText(title,(titleW-row)/2,11);
  gem(g,titleW-row/2+6,11,1.7,2.5,'#ff704c');
  g.font = small; g.fillStyle = '#ffb68f'; g.fillText(count,(row-countW)/2,11);
  g.restore();
  g.font = font; g.fillStyle = '#fff6ef'; g.fillText(name,0,25,w-18);
  return (v.skyPlate={ who:h, gen:gen, wins:wins, dp:dp, lux:DS.LUX, img:b, w:w, h:H, name:name });
}
A.tag = function (V,g,boxes,R) {
  var v = boss(V); if (!v || v.dying >= 0 || v.u.dead) return;
  var pos = V.screenOf(v.x,v.y), k = V.k, u = v.u, S = V.sim.sky, state = S.state;
  var top = V.inset.top+2, bot = V.H-V.inset.bottom-2;
  if (pos.x < -10*k || pos.x > V.W+10*k || pos.y < top-11*k || pos.y > bot+19*k) return;
  var p = plate(V,v,state.gen,state.wins || 0);
  var ward = u.aggro, left = u.skyOpen - V.sim.t;
  var secs = max(0,Math.ceil(S.until - V.sim.t)), locked = u.hp <= DS.skyField.floor(u);
  var cast = u.casting, danger = cast && A.move(cast.sk), w = p.w, r = w/2, h = p.h + (danger || ward ? 15 : 0);

  var sq = V.sim.sq, step = danger && cast.sk === 'sky_step';
  for (var j=0; sq && !step && j<sq.length; j++) step = sq[j].u === u && sq[j].sk === 'sky_step';
  var up = danger && !step && cast.c && cast.c[1] < u.y;
  var x = max(r+10,min(V.W-r-10, pos.x)), y = pos.y - k*(step ? 65 : 30) - h - 1;
  if (pos.y - k*30 - h < top || up && pos.y + k*24 + h + 4 <= bot) y = pos.y + k*(step ? 65 : 24) + 4;
  y = max(top,min(bot-h,y));
  for (var i=0; i<R.length; i+=4) {
    if (x+r < R[i] || x-r > R[i+2] || y+h < R[i+1] || y > R[i+3]) continue;
    if (R[i] > w+13) x = R[i]-r-4;
    else if (R[i+2]+w+13 < V.W) x = R[i+2]+r+4;
    else y = max(top,min(bot-h,R[i+1]-h-4));
  }
  x = Math.round(x); y = Math.round(y);
  g.save(); g.translate(x,y); g.globalAlpha = v.alpha;
  g.drawImage(p.img,-r-12,0,w+24,p.h);
  var hp = G.u01(u.hp/max(1,u.mhp)), bw = w-22, bx = -bw/2;
  if (v.hpL == null || hp >= v.hpL) { v.hpL = hp; v.hpHit = V.time; }
  else if (V.time - v.hpHit > .3) v.hpL = max(hp,v.hpL-(V.time-v.hpLt)*.8);
  v.hpLt = V.time;
  g.fillStyle = '#371627'; g.fillRect(bx,32,bw,4);
  g.fillStyle = cream; g.fillRect(bx,32,bw*v.hpL,3);
  g.fillStyle = rose; g.fillRect(bx,32,bw*hp,3); g.fillStyle = '#ff9b71'; g.fillRect(bx,32,bw*hp,1);
  if (u.aggro) { g.fillStyle = gold; g.fillRect(bx,36,bw*G.u01(u.gauge/100),1); }
  if (u.buffs && u.buffs.shd) { g.fillStyle = '#c4eaff'; g.fillRect(bx,31,bw*G.u01(u.buffs.shd.p/u.mhp),1); }
  if (ward && !(left > 0)) {
    var mark = Math.round(bx + bw * DS.skyField.floor(u) / u.mhp);
    g.fillStyle = '#dbb0ff'; g.fillRect(mark-1,31,2,5);
  }
  if (V.fbPips) V.fbPips(g,u,v,bx,0,bw,V.time);
  if (danger) {
    g.fillStyle = '#210a1c'; g.fillRect(bx,39,bw,16);
    g.fillStyle = '#902839'; g.fillRect(bx,39,bw*G.u01(1-cast.t/cast.dur),16);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = DS.cvFont(10); g.fillStyle = cream;
    g.fillText(DS.SKILLS[cast.sk].name+'  '+(Math.ceil(cast.t*10)/10).toFixed(1)+'초',0,47,bw-3);
    boxes.push(x,y+47,w);
  } else if (ward) {
    g.fillStyle = '#181126'; g.fillRect(bx,39,bw,16);
    if (left > 0) { g.fillStyle = '#186457'; g.fillRect(bx,39,bw*G.u01(left/DS.skyField.GAP),16); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = DS.cvFont(10);
    g.fillStyle = left > 0 ? '#defff5' : '#edccff';
    var label = left > 0 ? '빈틈 '+(Math.ceil(left*10)/10).toFixed(1)+'초' : locked ? '비켜서 반격' : '호신강기';
    g.fillText(label, -15,47,bw-33);
    g.fillStyle = secs <= 10 ? '#ffb296' : cream;
    g.fillText(secs+'초',bw/2-15,47,27);
    boxes.push(x,y+47,w);
  }
  g.restore();
  boxes.push(x,y+9,w+12,x,y+25,w,x,y+34,bw);
};


function boundary(tiles) {
  var m = {}, i, x, y, a = new Path2D(), b = new Path2D();
  for (i=0; i<tiles.length; i++) m[tiles[i]] = 1;
  for (i=0; i<tiles.length; i++) {
    var l = tiles[i][0], t = tiles[i][1];
    x = l*16; y = t*16; a.rect(x+.4,y+.4,15.2,15.2);
    if (!m[l+','+(t-1)]) { b.moveTo(x,y); b.lineTo(x+16,y); }
    if (!m[l+','+(t+1)]) { b.moveTo(x,y+16); b.lineTo(x+16,y+16); }
    if (!m[(l-1)+','+t]) { b.moveTo(x,y); b.lineTo(x,y+16); }
    if (!m[(l+1)+','+t]) { b.moveTo(x+16,y); b.lineTo(x+16,y+16); }
  }
  return { fill:a, edge:b };
}
function shade(g, area, f) {
  g.save();
  g.fillStyle = '#70052b'; g.globalAlpha = .32+.33*f; g.fill(area.fill);
  g.fillStyle = '#fa264e'; g.globalAlpha = .22+.17*f; g.fill(area.fill);
  g.lineCap = 'square'; g.lineWidth = 2.3; g.strokeStyle = '#440d32'; g.globalAlpha = 1; g.stroke(area.edge);
  g.lineWidth = 1; g.strokeStyle = f>.76 ? cream : '#ff9658'; g.stroke(area.edge);
  g.restore();
}
function lane(tiles,x,y) {
  var t = tiles[0], ax = t[0]*16+8-x, ay = t[1]*16+8-y;
  return { angle:Math.abs(ax)>Math.abs(ay) ? (ax<0 ? PI : 0) : (ay<0 ? -PI/2 : PI/2), len:tiles.length*8 };
}
A.warn = function (V,g,T) {
  var v = boss(V), c = v && v.u.casting;
  if (!c || T.uid !== v.u.id || !A.move(c.sk) || !T.tiles.length || typeof Path2D==='undefined') return false;
  var f = G.u01(1-c.t/c.dur), x = v.x*16+8, y = v.y*16+8, i, a, s;
  var field = T.sky || (T.sky = boundary(T.tiles));
  T.t = f*T.dur;
  shade(g,field,f);
  var t = G.t(V,f);
  g.save(); g.clip(field.fill);
  if (c.sk === 'sky_cut') {
    var way = lane(T.tiles,x,y);
    g.translate(x,y); g.rotate(way.angle);
    g.fillStyle = '#ffb168';
    for (i=0; i<way.len; i+=16) {
      var z = 16+i+(t*48)%16;
      g.beginPath(); g.moveTo(z-5,-9); g.lineTo(z+2,0); g.lineTo(z-5,9); g.lineTo(z-2,9);
      g.lineTo(z+5,0); g.lineTo(z-2,-9); g.fill();
    }
    G.streak(g,16,0,16+f*way.len,0,2.1,rose,.95);
  } else {
    var grip = c.sk === 'sky_grip', r = grip ? 32 : 56;
    if (grip) {
      x = c.c[0]*16+8; y = c.c[1]*16+8;
      v.skyAim = { x:c.c[0], y:c.c[1], tiles:T.tiles };
    }
    G.soft(g,x,y,r,ink,.92);
    G.ring(g,x,y,r*(1-f)+3,grip ? violet : rose,.85,{w:1.5,sq:1});
    for (i=0; i<8; i++) {
      a = i*PI/4+t*2; s = r*(.74+.18*sin(t*6));
      var b = a+.82, d = grip ? 4 : 14;
      G.streak(g,x+cos(a)*s,y+sin(a)*s,x+cos(b)*d,y+sin(b)*d,1.5,grip ? violet : gold,.88);
    }
    if (grip) { G.flare(g,x,y,7+4*f,violet,1,PI/4); G.ring(g,x,y,9,gold,.9,{w:1,sq:1}); }
  }
  g.restore(); return true;
};



function fissures() {
  if (fault) return fault;
  fault = cv(288,288);
  var g = fault.getContext('2d');
  g.scale(2,2); g.translate(72,72);
  G.soft(g,0,0,72,'#140719',1);
  for (var i=0; i<18; i++) {
    g.rotate(TAU/18);
    g.beginPath(); g.moveTo(0,0);
    for (var j=1; j<=8; j++) {
      var x = 7*j, y = (G.hs(i,j)-.5)*j*1.6;
      g.lineTo(x,y);
      if (j===3 || j===6) { g.lineTo(x+6,y+5); g.lineTo(x+9,y+5); g.moveTo(x,y); }
    }
    g.lineJoin = 'bevel'; g.strokeStyle = '#200c23'; g.lineWidth = 4.3; g.stroke();
    g.strokeStyle = '#ff3651'; g.lineWidth = 1.9; g.stroke();
    g.strokeStyle = '#fff592'; g.lineWidth = .78; g.stroke();
  }
  return fault;
}
X.kind('skyFloor',{ L:0, ink:true, draw:function (g,p,f,t,V,x,y) {
  var hit = p.i, k = G.out(p.t/.35), r = 20+hit*6 + k*(19+hit*7), a = 1-f*f;
  g.save();
  if (!p.area && typeof Path2D !== 'undefined') p.area = boundary(p.tiles);
  if (p.area && !hit && p.t < .9 && V.skSeq[p.qid]) shade(g,p.area,1);
  if (p.area) g.clip(p.area.fill);
  g.globalAlpha = .88*a;
  g.drawImage(fissures(),x-r,y-r,2*r,2*r);
  G.pool(g,x,y,r,hit===2 ? gold : rose,.62*a);
  g.restore();
  if (!V.calmN) {
    for (var i=0; i<(hit===2 ? 2 : 1); i++) {
      var q = G.u01((p.t-i*.14)/.53);
      if (q>0 && q<1) G.ring(g,x,y,10+G.out(q)*(52-i*10),i ? gold : rose,1-q,{sq:1,w:4.6*(1-q)+1});
    }
  }
} });
function thunder(g,V,x,y,f,t) {
  var h = max(110,y-V.cam.y+18), a = 1-G.io(f), k = G.out(f*6);
  if (a<=0) return;
  g.save();
  g.translate(x,y);
  g.globalAlpha = a;
  G.pillar(g,0,0,52,h,rose,.95);
  var w = (7+15*k)*(1-f*.9);
  g.fillStyle = '#200826'; g.beginPath();
  g.moveTo(-w*.4,0); g.lineTo(-w*1.8,-h); g.lineTo(w*1.7,-h); g.lineTo(w*.48,0); g.fill();
  for (var s=-1; s<=1; s+=2) {
    var z = s*w;
    G.streak(g,z*1.6,-h,z*.35,0,w*.45,violet,.9);
    G.bolt(g,z*2.2,-h,0,-3,rose,.9,7+s+(t*12|0),{jit:12,segs:14,w:2,fork:V.lite ? 0 : 2});
  }
  G.beam(g,0,-h,0,0,4*a,gold,.96,t);
  for (var i=0; i<G.n(V,5); i++) {
    var yy = -((f*3+i*.21)%1)*h;
    g.save(); g.translate(0,yy); g.rotate(sin(i*3.5)*.24);
    G.slash(g,0,0,i*2,18+i*3,(f*2+i*.22)%1,i%2 ? rose : gold,{sq:.3,w:.2,arc:5.5,tail:.6});
    g.restore();
  }
  g.restore();
}
X.kind('skyImpact',{ L:1, ink:true, draw:function (g,p,f,t,V,x,y) {
  var last = p.i===2, side = p.i ? 1 : -1, q = G.u01(p.t/(last ? .86 : .52)), a = 1-q, r = last ? 72 : 48;
  if (V.calmN) { G.ring(g,x,y+5,r*G.out(f*2),gold,1-f,{w:2}); return; }
  if (last) thunder(g,V,x,y+9,q,p.t);
  else if (q<1) {
    G.slash(g,x,y+4,-PI*.5,50,q,p.i ? violet : rose,{arc:4.4,w:.24,sq:.72,dir:side,tail:.7});
    G.bolt(g,x+side*38,y-56,x-side*6,y+7,p.i ? violet : rose,a,p.i+13,{w:2.1,jit:7,fork:1});
  }
  if (a>0) {
    G.hit(g,x-side*(last ? 0 : 7),y+9,r*.75,q,last ? gold : rose,p.i);
    G.sparks(g,x,y+8,q,p.i+4,gold,{r:r,n:G.n(V,last ? 34 : 17),grav:24,len:11});
    G.debris(g,x,y+9,q,p.i,'#ea9873',{n:G.n(V,last ? 22 : 8),r:r,h:r*.6,s:last ? 3.8 : 2.5,dark:ink});
  }
  var n = G.n(V,last ? 8 : 4);
  for (var i=0; i<n; i++) {
    var an = TAU*(i+.25)/n, d = r*(.32+.44*G.out(f*2));
    g.save(); g.translate(x+cos(an)*d,y+sin(an)*d*.68+9); g.scale(.76,.73);
    G.dust(g,0,0,f,i+5,.69*(1-f)*(1-f),false,smoke); g.restore();
  }
} });
X.reg('sky_step',{tier:6, own:1, beat:function(c,i,last) {
  if (!c.on && !c.V.fbHear(c.tiles)) return;
  c.fx('skyFloor',{x:c.ux,y:c.uy,i:i,tiles:c.tiles,qid:c.qid,dur:last ? 1.85 : i ? .65 : 1});
  c.fx('skyImpact',{x:c.ux,y:c.uy,i:i,dur:last ? 1.65 : .74});
  c.shake(last ? .54 : .26).flash(last ? cream : rose,last ? .1 : .045).sfx(last ? 'meteorHit' : 'quakeHit');
  if (last) {
    c.wash(rose,.08,.55,true);
    if (c.on && !c.calm) c.V.hitStop(.08);
  } else if (!c.calm) c.pose('hop',i ? .5 : .4,i ? 10 : 6,0,0);
} });


X.kind('skyMoon',{ L:1, ink:true, draw:function (g,p,f,t,V,x,y) {
  var d = p.way.len, q = G.out(f*3.8), tip = 16+q*d, a = 1-f;
  g.save(); g.translate(x,y); g.rotate(p.way.angle);
  g.globalAlpha = a;
  G.soft(g,16+d*.5,0,d*.8,ink,.85,.36);
  gem(g,(tip+9)/2,0,(tip-9)/2,7,'#190a2a');
  G.streak(g,5,0,tip,0,2.4,rose,.92);
  G.streak(g,tip,-2,10,2,.98,gold,.9);
  G.sparks(g,tip,0,f,52,gold,{n:G.n(V,16),r:26,up:0});
  if (!V.calmN) {
    for (var i=0; i<G.n(V,12); i++) {
      var off = (G.hs(i,5)-.5)*25, b = 16+d*G.hs(i,6)*q;
      G.streak(g,b-8,off*.9,b,off,.87,i%3 ? rose : cream,a);
    }
    g.translate(tip-17,0);
    g.fillStyle = ink; g.beginPath(); g.arc(0,0,18,-1.36,1.36);
    g.quadraticCurveTo(19,0,3.8,-17.6); g.fill();
    arc(g,0,0,18,-1.31,1.31,rose,2);
    arc(g,0,0,18.5,-1.1,1.1,cream,.9);
    G.flare(g,18,0,16,gold,a,.3);
  }
  g.restore();
} });
X.reg('sky_cut',{tier:5, own:1, cast:function(c) {
  if (!c.tiles.length) return;
  var w = lane(c.tiles,c.ux*16+8,c.uy*16+8);
  c.fx('skyMoon',{x:c.ux,y:c.uy,way:w,dur:.76});
  c.shake(.22).sfx('slash').sfx('whirl');
} });


X.kind('skyWind',{ L:1, ink:true, draw:function (g,p,f,t,V,x,y) {
  var a = 1-f, q = G.out(f*1.8), r = 34-27*q, dx = p.bx-x, dy = p.by-y;
  g.save(); g.globalAlpha = 1-f*f;
  G.soft(g,x,y,49,'#08031d',.93); G.glow(g,x,y,r+14,violet,.68);
  g.fillStyle = '#0b0522'; g.beginPath(); g.arc(x,y,r*.7,0,TAU); g.fill();
  G.ring(g,x,y,r*.7,violet,.9,{w:1.5,sq:1});
  if (!V.calmN) {
    for (var i=0; i<3; i++) {
      G.slash(g,x,y,i*TAU/3+2*f,r+8,f,i ? violet : rose,{ arc:3.1,w:.3,tail:.35,stay:.1 });
      var z = -sin(PI*q)*(i-1)*.34;
      G.streak(g,x,y,x+dx*q-dy*z,y+dy*q+dx*z,2.6,i ? violet : rose,a);
    }
    G.sparks(g,x,y,q,42,'#c385ff',{n:G.n(V,18),r:27,grav:2});
  }
  G.flare(g,x,y,16*a,cream,.98,.3);
  g.restore();
} });
X.reg('sky_grip',{tier:5, own:1, cast:function(c) {
  var aim = c.v && c.v.skyAim;
  if (!aim || aim.tiles !== c.tiles) aim = {x:c.cx,y:c.cy};
  c.fx('skyWind',{x:aim.x,y:aim.y,bx:c.ux*16+8,by:c.uy*16+8,dur:.84});
  c.sfx('whirl').shake(.18).flash(violet,.04);
} });
})();


(function (D) {
'use strict';
var sky, silk, sheet, ranks, frame, formations = [], tick = -1;
var sin = Math.sin, cos = Math.cos, pi = Math.PI, round = Math.round;
function canvas(w,h) {
  var c = document.createElement('canvas'); c.width = w; c.height = h;
  return c;
}
function rand(i) { var n = sin(i*37.53+19)*17331.9; return n-Math.floor(n); }
function sat(q) { return q < 0 ? 0 : q > 1 ? 1 : q; }
function smooth(q) { q = sat(q); return q*q*(3-2*q); }
function box(g,c,x,y,w,h) {
  g.fillStyle = c; g.fillRect(round(x),round(y),round(w),round(h));
}
function shape(g,c,a) {
  g.fillStyle = c; g.beginPath(); g.moveTo(a[0],a[1]);
  for (var i=2; i<a.length; i+=2) g.lineTo(a[i],a[i+1]);
  g.closePath(); g.fill();
}
function glow(g,x,y,r,c) {
  var a = g.createRadialGradient(x,y,0,x,y,r);
  a.addColorStop(0,c); a.addColorStop(1,c.slice(0,7)+'00');
  box(g,a,x-r,y-r,2*r,2*r);
}
function fade(g,y,h,C) {
  var a = g.createLinearGradient(0,y,0,y+h);
  for (var i=0; i<C.length; i++) a.addColorStop(i/(C.length-1),C[i]);
  box(g,a,0,y,390,h);
}
function dot(g,c,x,y,r) {
  g.fillStyle = c;
  for (var i=-r; i<r; i++) {
    var w = round(Math.sqrt(r*r-(i+.5)*(i+.5)));
    g.fillRect(x-w,y+i,2*w,1);
  }
}
function eclipse(g) {
  var x = 195, y = 248;
  fade(g,0,365,['#0a0614','#17081b','#340e24','#d12a29','#ff9961']);
  for (var i=0; i<172; i++) {
    var u = rand(i+23)*390, v = rand(i+65)*229;
    box(g,i%3 ? '#fb778935' : '#ffcd9866',u,v,1,1);
  }
  glow(g,x,y,150,'#ff3500c9');

  g.save(); g.translate(x,y);
  for (i=0; i<280; i++) {
    g.rotate(2*pi/280);
    var z = rand(i*3), h = 69+z*z*z*(i%7 ? 30 : 86);
    shape(g,i%4 ? '#ffbc4318' : '#ff995932',[-1,59,0,h,1+z,63]);
  }
  g.restore();
  dot(g,'#ff681e95',x,y,71); dot(g,'#ff5a2a',x,y,67);
  dot(g,'#ffba53',x,y,65); dot(g,'#ffe7a5',x,y,63);
  dot(g,'#ff6537',x,y,61); dot(g,'#8e1a2e',x,y,60);
  var dark = g.createRadialGradient(x,y-3,27,x,y-3,62);
  dark.addColorStop(0,'#12091b'); dark.addColorStop(.84,'#240a1c'); dark.addColorStop(1,'#600e25');
  dot(g,dark,x,y-1,59);
  for (i=0; i<200; i++) {
    var r = 63+rand(i)*rand(i)*14, a = rand(i+129)*2*pi;
    box(g,i%5 ? '#ffe68b7d' : '#ff703f',x+r*cos(a),y+r*sin(a),1,1+rand(i+1)*2);
  }
  glow(g,149,205,26,'#ff8524a2'); glow(g,149,205,7,'#fffdf5');

  for (i=0; i<64; i++) {
    var side = i%2, dx = rand(i+10)*142, dy = 130+rand(i)*139;
    var n = round(4+rand(i+37)*8), col = dy<177 ? '#1b092044' : '#65132e71';
    for (var j=0; j<n; j++) {
      var w = 4+rand(j+42*i)*42, l = dx+sin(j*.6)*14;
      box(g,col,side ? 390-l-w : l,dy+j*2,w,2);
      if (j===n-1) box(g,'#ff774830',side ? 383-l-w : l,dy+j*2+2,w+7,1);
    }
  }
  fade(g,0,186,['#090718a1','#0a0419af','#12071bce','#10061900']);
}

function ridge(g,points,d,c,e) {
  var j = 0, v = 0;
  for (var x=0; x<390; x++) {
    if (x>=points[j+2]) j+=2;
    var f = (x-points[j])/(points[j+2]-points[j]), y = points[j+1]*(1-f)+points[j+3]*f;
    v = v*.74+(rand(x+d)-.5)*d;
    y = round(y+v+sin(x*.22)*3+sin(x*.6)*2);
    box(g,c,x,y,1,365-y);
    if ((x<195) === (points[j+3]>points[j+1])) {
      box(g,e,x,y,1,1+rand(x)*3);
      if (x%4) box(g,e,x,y+6+rand(x+2)*6,1,2);
    }
  }
}
function hall(g,x,y,n,w,h,near) {
  var c = near ? '#110c1c' : '#381020', rim = near ? '#ca4433' : '#fb6846';
  box(g,c,x-1,y-10,2,13);
  box(g,rim,x,y-9,1,1); box(g,c,x-2,y-5,5,2);
  for (var j=0; j<n; j++) {
    var r = round(w*(.72+.28*j/n));
    box(g,c,x-r*.64,y+h*.41,r*1.28,h*1.1);
    for (var i=-r; i<=r; i++) {
      var f = Math.abs(i/r), t = y+round(h*(.41-.6*(f-.61)*(f-.61)-Math.pow(f,8)*.24));
      box(g,c,x+i,t,1,2+Math.ceil((1-f)*h*.53));
      if (f>.45 || i%3) box(g,rim,x+i,t,1,1);
    }
    if (h>11) box(g,'#652437',x-r*.72,y+h*.65,r*1.45,1);
    for (i=-r*.48; i<r*.56; i+=h>14 ? 5 : 3) {
      var tone = rand(x+j*15+i);
      box(g,tone<.21 ? '#ffbb53' : tone<.5 ? '#d74728' : '#771f27',x+i,y+h*.85,h>14 ? 3 : 1,h*.23);
      if (tone<.21) glow(g,x+i,y+h*.85,5,'#ff590a75');
    }
    y+=h;
  }
}

function palace(g) {
  ridge(g,[0,249,38,178,51,224,68,215,97,264,112,236,165,296,223,287,268,260,291,214,314,236,353,179,390,227],5,'#a62833','#ff7c52');
  ridge(g,[0,179,18,202,52,242,69,224,88,263,118,273,133,260,191,321,255,297,273,248,291,272,322,207,348,233,390,163],7,'#62152a','#c63637');
  fade(g,242,96,['#f2372100','#fa42295c','#fc7b45b9']);
  hall(g,117,270,4,16,10,false); hall(g,268,277,4,15,9,false);
  ridge(g,[0,211,30,244,69,269,100,295,130,302,158,340,207,351,290,293,335,247,362,254,390,229],4,'#2e0e21','#9f2831');
  for (var s=-1; s<=1; s+=2) {
    hall(g,195+104*s,310,2,53,17,true);
    hall(g,195+151*s,272,4,27,17,true);
    hall(g,195+112*s,244,6,30,18,true);
    hall(g,195+87*s,313,2,32,17,true);
    hall(g,195+173*s,309,2,36,17,true);
  }
  box(g,'#160e21',0,341,390,26);
  box(g,'#932a27',0,348,390,2);
  for (var i=0; i<390; i+=8) {
    box(g,'#0d0918',i,337,4,16);
    box(g,'#ed6e40',i,337,4,1);
    box(g,'#0a0712',i,351,6,4);
  }
  fade(g,319,48,['#ff270700','#ff5a162e','#ec2a136b']);
}

function banner() {
  var b = canvas(40,247), g = b.getContext('2d');
  var a = g.createLinearGradient(0,0,40,0);
  ['#3d1126','#81142a','#4a0c1e','#931428','#681022','#8c162d','#371126'].forEach(function(c,i) { a.addColorStop(i/6,c); });
  shape(g,a,[0,0,40,0,40,225,34,242,34,211,20,235,6,211,6,242,0,225]);
  for (var s=-1; s<=1; s+=2) {
    box(g,'#d55d34',19+s*17,0,1,225);
    box(g,'#310e20',19+s*14,0,2,211);
    box(g,'#af402b',19+s*12,1,1,194);
    for (var i=0; i<9; i++) box(g,'#ff8b44',19+s*16,164+4*i,2,2);
  }
  shape(g,'#d65932',[5,184,20,208,35,184,20,218]);
  shape(g,'#ff9d4e',[14,186,20,192,26,186,20,203]);
  box(g,'#de623e',19,21,2,67);
  box(g,'#ffd578',19,41,2,8);

  shape(g,'#190b1b',[4,86,13,94,20,59,27,94,36,86,30,137,20,179,10,137]);
  shape(g,'#e36431',[7,102,16,116,20,80,24,116,33,102,28,134,20,168,12,134]);
  dot(g,'#f3994d',20,123,13); dot(g,'#33091b',20,121,10);
  dot(g,'#ffcf65',20,121,4); dot(g,'#51091d',20,119,3);
  box(g,'#ffd271',19,136,2,14);
  return b;
}

function knots(g) {
  for (var i=0; i<76; i++) {
    var d = round(24-.021*(i-34)*(i-34));
    box(g,'#431124',i,d,1,3);
    box(g,i%4 ? '#872a28' : '#ce693a',i,d,1,1);
  }
  for (i=0; i<2; i++) {
    var x = 12+i*29;
    box(g,'#963023',x,0,1,36);
    box(g,'#370b21',x+1,0,1,36);
    dot(g,'#a3402a',x,34,3); box(g,'#ea9552',x-1,32,2,2);
  }
  shape(g,'#160c1d',[0,17,0,0,100,0,46,5]);
  shape(g,'#3c1626',[0,13,0,16,51,4,32,5]);
  box(g,'#9c3e34',0,13,10,1);
}
function pave(g) {
  fade(g,365,395,['#611626','#2d1020','#190d1d','#100b18','#070815']);
  for (var i=0; i<24; i++) {
    var y = 366+i*4+i*i*.55;
    box(g,'#130814',0,y,390,1+i*.07);
    box(g,'#ae40293d',0,y+2,390,1);
    for (var x=0; x<390; x+=round(8+i*4)) box(g,'#19091b',x+(i%2)*7,y,1,4+i);
  }
  for (i=0; i<410; i++) box(g,'#e86b4124',rand(i)*390,365+rand(i+2)*385,1+rand(i+5)*13,1);
  shape(g,'#300d1b',[181,366,209,366,271,760,119,760]);
  shape(g,'#510f1e',[184,366,206,366,260,760,130,760]);
  for (var s=-1; s<=1; s+=2) {
    shape(g,'#ae4a29',[195+s*14,366,195+s*15,366,195+s*76,760,195+s*73,760]);
    shape(g,'#873023',[195+s*11,366,195+s*12,366,195+s*67,760,195+s*65,760]);
    for (i=0; i<29; i++) {
      y = 372+i*5+i*i*.32; var z = 14+(y-365)*.15;
      box(g,'#d374376c',195+s*(z-2)-1,y,2,1+i*.1);
    }
  }
  for (i=0; i<15; i++) {
    y = 385+i*10+i*i;
    var w = 4+i*1.5;
    shape(g,'#29081744',[195,y,195+w,y+w*.39,195,y+w*.78,195-w,y+w*.39]);
  }
  fade(g,385,375,['#0b041500','#11091a32','#11091a7f','#060317a1']);
}

function disciple(g,k,v) {
  var a = sat(k/5), b = sat((k-5)/8);
  var ink = '#080815', red = v ? '#912139' : '#bc2937', fire = v===2 ? '#df6452' : '#ff8045';
  var coat = ['#2a1e34','#26162a','#1b1427'][v], lit = ['#8d4250','#703646','#542b46'][v];
  var x = 14+round(b*6), y = 14+round(a*2+b*7), h = y-5+round(b*2);
  var hip = 24+round(a+b*5), hx = x+1+round(a+b*5);

  box(g,ink,6,36,7,3); box(g,ink,17,36,6,3);
  shape(g,ink,[9,hip-5,19,hip-5,23+4*b,38,5,38]);
  shape(g,coat,[9,hip-5,18,hip-4,22,36,7,37]);
  box(g,lit,8,35,10,1); box(g,red,19,hip,2,36-hip);
  if (b>.5) {
    box(g,ink,18,32,10,6); box(g,lit,23,32,4,1); box(g,'#31162a',21,33,6,2);
    box(g,ink,3,36,11,2);
  }

  var fx = 22+round(7*a+3*b), fy = 26-round(20*a)+round(27*b);
  shape(g,ink,[x+4,y-1,x+8,y+2,fx+3,fy+3,fx+3,fy+7,x+5,y+10]);
  box(g,'#6d2430',fx-2,fy,5,5);
  box(g,'#e38a51',fx-1,fy,3,3);
  if (a>.6) {
    box(g,'#eea064',fx-1,fy-1,2,4);
    box(g,'#ffce7b',fx,fy-1,2,1);
  }
  shape(g,ink,[x-6,y-2,x+4,y-2,x+8,y+1,x+10,y+6,19,hip,8,hip,x-9,y+8,x-8,y]);
  shape(g,coat,[x-6,y,x+5,y,x+7,y+4,18,hip,9,hip,x-8,y+5]);
  box(g,red,8,hip-2,11,2); box(g,fire,16,hip-2,3,1);
  shape(g,ink,[x+3,y+1,x+8,y,fx-2,fy+1,fx+1,fy+5,x+7,y+9,x+4,y+7]);
  shape(g,coat,[x+6,y,x+8,y+2,fx-2,fy+2,fx,fy+4,x+7,y+7]);
  shape(g,lit,[x+7,y+5,fx,fy+3,fx+2,fy+5,x+8,y+8]);
  box(g,red,fx-3,fy+2,3,3); box(g,fire,fx-2,fy+2,2,1);
  box(g,'#a14238',fx+1,fy+4,1,4);

  box(g,lit,x-8,y,5,4); box(g,fire,x-7,y,5,1);
  box(g,red,x+3,y,4,4); box(g,fire,x+4,y,4,1);
  box(g,'#eeaa6d',x+7,y+1,1,2); box(g,ink,x-8,y+2,5,1);
  shape(g,red,[x-5,y-1,x+6,y-1,x+3,y+3,x-3,y+7,x-1,y+3]);
  box(g,lit,x-5,y+4,2,3); box(g,fire,x+2,y+1,3,1);

  box(g,ink,hx-4,h-4,8,9); box(g,ink,hx-5,h-3,10,6);
  box(g,'#34172a',hx-3,h-4,6,1);
  box(g,fire,hx+1,h-4,3,1); box(g,red,hx+4,h-3,1,3);
  box(g,'#cb704e',hx+3,h,2,3);
  box(g,'#772736',hx+1,h+2,2,2);
  box(g,'#f1b866',hx+4,h,1,2);
  box(g,ink,hx-5,h-1,6,6);
  shape(g,ink,[hx-5,h-1,hx,h+1,x-3,y+6,x-3,y+3,x-7,y+6]);
  box(g,lit,hx-5,h-2,1,3);
  box(g,'#4c2333',hx-3,h+2,1,4);
  box(g,red,hx-5,h-2,9,1); box(g,fire,hx+2,h-2,2,1);
  if (v!==1) {
    box(g,ink,hx-3,h-7,4,4); box(g,lit,hx-2,h-7,3,1);
    box(g,v===2 ? red : '#f59343',hx-3,h-5,5,1);
  } else {
    box(g,ink,hx-6,h-6,7,3); box(g,lit,hx-6,h-5,4,1);
    box(g,red,hx-4,h-4,4,1);
  }
}
function prepare() {
  sky = canvas(390,760);
  var g = sky.getContext('2d');
  eclipse(g); palace(g); pave(g);
  knots(g); g.save(); g.translate(390,0); g.scale(-1,1); knots(g); g.restore();
  silk = banner();
  sheet = canvas(14*38,3*40); g = sheet.getContext('2d');
  for (var k=0; k<14; k++) for (var v=0; v<3; v++) {
    g.save(); g.translate(k*38,v*40); disciple(g,k,v); g.restore();
  }

  ranks = [];
  for (var i=0; i<=20; i++) {
    var q = i/19, y = round(384+82*q+283*q*q*q), sz = .33+.46*q+1.78*q*q*q;
    var front = Math.min(162,86+(y-382)*1.06)-Math.max(0,y-452)*.188;
    var row = { people:[], d:q };
    for (var j=0, x=front; x>=-16; j++,x-=sz*26) {
      var seed = i*41+j, f = sz*(.96+rand(seed)*.09);
      row.people.push({
        x:round(x+(rand(seed+4)-.5)*sz*3), y:round(y+(rand(seed+31)-.5)*sz*3),
        h:round(f*40), w:round(f*38), v:rand(seed+60)*3|0,
        wait:q*.21+.062*rand(seed+98)+j*.003
      });
    }
    ranks.push(row);
  }
  frame = canvas(390,760);
}
function tail(g,t) {
  for (var j=0; j<247; j+=4) {
    var f = j/247;
    var dx = f*(5*sin(f*5-2.4*t)+2*sin(f*9-3*t));
    g.drawImage(silk,0,j,40,4,7+round(dx),38+j,40,4);
  }
  box(g,'#1c0b1c',0,35,58,6); box(g,'#a94c38',0,36,58,1);
  box(g,'#eba755',51,34,3,7); box(g,'#84292d',56,34,4,7);
  box(g,'#e38145',55,35,4,1); box(g,'#b15239',57,42,1,27);
  box(g,'#cf5235',56,68,4,16); box(g,'#edac53',56,65,4,4);
}
function stance(a,lead,bow) {
  return round(5*smooth((lead-a.wait)/.34)+8*smooth((bow-a.wait)/.44));
}
function line(g,lead,bow) {
  for (var i=0; i<ranks.length; i++) {
    var row = ranks[i], p = row.people;
    var wave = lead-.21*row.d;
    var light = sat(1-Math.abs(wave-.24)*3);
    var kneel = bow-.21*row.d;
    light = Math.max(light,sat(1-Math.abs(kneel-.21)*3));
    if (light>0) {
      g.globalAlpha = light*.17;
      box(g,'#ff4a24',0,p[0].y-p[0].h*.7,p[0].x+p[0].w*.44,p[0].h*.64);
    }
    g.globalAlpha = .68+.30*row.d;
    for (var j=p.length-1; j>=0; j--) {
      var a = p[j], pose = stance(a,lead,bow);
      g.drawImage(sheet,pose*38,a.v*40,38,40,a.x-round(a.w*.38),a.y-a.h,a.w,a.h);
      if (light>.24 && j%2===i%2) box(g,'#ffe69a',a.x+a.w*.23,a.y-a.h*.58,1,2);
    }
  }
  g.globalAlpha = 1;
}

function assembly(g,t,side) {
  var lead = t-(side ? 2.55 : 1.35), bow = t-3.85;
  var pose = lead<0 ? 0 : lead>.7 && bow<0 ? 1 : bow>.8 ? 2 : -1;
  if (pose<0) { line(g,lead,bow); return; }
  if (!formations[pose]) {
    var c = formations[pose] = canvas(195,395), q = c.getContext('2d');
    q.imageSmoothingEnabled = false; q.translate(0,-365);
    line(q,pose ? 1 : -1,pose===2 ? 1 : -1);
  }
  g.drawImage(formations[pose],0,365);
}

function brazier(g,x,y,k,t) {
  g.save(); g.translate(x,y); g.scale(k,k);
  box(g,'#0c0816',-3,1,6,28); box(g,'#95352b',-3,3,1,24);
  box(g,'#0c0816',-6,26,12,4); box(g,'#b24a31',-6,26,12,1);
  shape(g,'#14091b',[-10,0,10,0,4,8,-4,8]);
  box(g,'#cf5335',-10,0,20,2); box(g,'#ff9f47',-9,0,18,1);
  box(g,'#a33830',-5,6,10,2);
  glow(g,0,-7,31,'#ff370489');
  for (var i=-4; i<=4; i++) {
    var h = 4+round((5-Math.abs(i))*(2+1.1*sin(t*9+i*.8)+rand(i)));
    box(g,'#ff5723',i*1.5,-h,2,h);
    box(g,'#ffb439',i*1.5,-h*.69,2,h*.69);
    box(g,'#fff397',i*1.5,-h*.31,2,h*.31);
    if (i%2) box(g,'#ff9e3d',i*2,-10-((t*20+rand(i)*19)%19),1,2);
  }
  g.restore();
}
function paint(g,t) {
  g.imageSmoothingEnabled = false;
  g.drawImage(sky,0,0);
  for (var s=0; s<2; s++) {
    g.save();
    if (s) { g.translate(390,0); g.scale(-1,1); }
    tail(g,t+s*.43);
    assembly(g,t,s);
    brazier(g,85,341,1,t+s*3);
    brazier(g,152,455,.55,t+s*2);
    brazier(g,113,622,1.13,t+s*.7);
    g.restore();
  }
  fade(g,354,116,['#dc282100','#be30162b','#48091314','#34071300']);
  fade(g,645,115,['#08031700','#09031728','#0301128c']);
}

D.skyCrowd = { head:function(i,j,right) {
  var a=ranks[i].people[j], t=tick/24, k=stance(a,t-(right ? 2.55 : 1.35),t-3.85);
  var x=a.x+round(a.w*(1+sat(k/5)+11*sat((k-5)/8))/38);
  return {x:right ? 390-x : x, y:a.y-a.h+round(a.h*(2+2*sat(k/5)+9*sat((k-5)/8))/40)};
}, draw:function(g,t,still) {
  if (!frame) prepare();
  var k = still ? 144 : Math.max(0,round(t*24));
  if (k !== tick) { paint(frame.getContext('2d'),k/24); tick = k; }
  g.save(); g.imageSmoothingEnabled = false; g.drawImage(frame,0,0); g.restore();
} };
})(globalThis.DS);


(function (D) {
'use strict';
var sin = Math.sin, pi = Math.PI, round = Math.round;
var beats = [0,1.35,2.55,3.85,5.12];
var active = false, busy = D.cineBusy;
D.cineBusy = function () { return active || !!(busy && busy()); };
var gold = '#ffd28d', white = '#fff4d8';
function sat(x) { return Math.min(1,Math.max(0,x)); }
function polygon(g,c,p) {
  g.beginPath(); g.moveTo(p[0],p[1]);
  for (var i=2; i<p.length; i+=2) g.lineTo(p[i],p[i+1]);
  g.fillStyle = c; g.closePath(); g.fill();
}
function glow(g,x,y,r,col) {
  var a = g.createRadialGradient(x,y,0,x,y,r);
  a.addColorStop(0,col); a.addColorStop(1,col.slice(0,7)+'00');
  g.fillStyle = a; g.fillRect(x-r,y-r,2*r,2*r);
}
function shade(g,y,h) {
  var a = g.createLinearGradient(0,y,0,y+h);
  a.addColorStop(0,'#0c031000'); a.addColorStop(.36,'#0c0310dd');
  a.addColorStop(.64,'#0c0310ed'); a.addColorStop(1,'#0c031000');
  g.fillStyle = a; g.fillRect(0,y,390,h);
}
function dais(g,t) {
  var z = sat((t-3.83)*4), i, w, y;
  g.save(); g.translate(195,364);
  for (i=5; i>=0; i--) {
    w = 66 + i*5; y = i*7;
    polygon(g,'#1c0d21',[-w,y,w,y,w-14,y+9,0,y+14,14-w,y+9]);
    polygon(g,i ? '#612439' : '#aa4150',[-w,y,0,y+6,w,y,w,y+2,0,y+8,-w,y+2]);
    polygon(g,z && !i ? '#ffe291' : '#f07f58',[-w,y,0,y+6,w,y,0,y+7]);
  }
  polygon(g,'#5c2033',[-66,0,-48,-7,48,-7,66,0,0,6]);
  g.fillStyle = '#170c1b'; g.beginPath(); g.ellipse(0,-2,42,5,0,0,2*pi); g.fill();

  for (i=-1; i<=1; i+=2) {
    g.save(); g.scale(i,1);
    polygon(g,'#290e21',[58,0,66,-3,100,33,92,42,52,6]);
    polygon(g,'#e88b5b',[58,0,66,-3,100,33,91,36]);
    polygon(g,'#9e3341',[61,1,66,-2,98,33,92,35]);
    for (var j=0; j<3; j++) {
      var p = 1-((t*.9+j/3)%1);
      glow(g,62+32*p,33*p,12,'#ff701977');
      g.fillStyle = '#ffeb9a'; g.fillRect(round(62+32*p),round(33*p)-1,2,2);
    }
    g.restore();
  }
  g.restore();
}

function ashes(g,t,past) {
  var q = sat((t-.18)/.97);
  g.save(); g.translate(195,367);
  g.imageSmoothingEnabled = D.ART !== 'pixel';
  for (var i=0; i<40; i++) {
    var z = sat(2.5*q-(39-i)*.035), a = i*13.6, x = sin(a)*z*(1-z)*32;
    if (z>=1) continue;
    g.globalAlpha = 1-z;
    g.drawImage(past,0,i*4,160,4,round(x-58*(1-z)),round(-116+i*2.9-z*(i*2.9+12)),116*(1-z),3);
    if (!z) continue;
    g.fillStyle = i%2 ? '#ffcd81' : '#fc5b30';
    g.fillRect(round(x+Math.cos(a)*40*(1-z)),round(-116+i*2.9-z*(i*2.9+18)),2,5);
  }
  g.restore();
}
function rise(g,t,body,mask,force) {
  var q = sat((t-3.85)*3.5), surge = 1-sat((t-3.85)/.78), i;
  var h = round(102+18*sat(t/3.85)+q*(12+surge*15));
  if (force != null) h += round(13+force*7);
  g.save(); g.translate(195,364);
  g.globalCompositeOperation = 'lighter';

  for (i=0; i<10; i++) {
    var d = (i%2)*2-1, p = (i*.37+t*.68)%1, x = d*(38+30*p+q*8);
    var y = -p*(80+70*q), v = sin(i+t*3)*12;
    g.globalAlpha = sin(pi*p)*(.44+q*.45);
    polygon(g,i%3 ? '#cc363c' : '#fb943f',[d*25,0,x+v,y*.67,x+d*5,y,x+v-d*7,y*.67]);
  }
  if (q) {
    g.globalAlpha = q;
    glow(g,0,-52,112,'#fa451275'); glow(g,0,-34,65,'#ffc65e9c');
    for (i=0; i<17; i++) {
      g.save(); g.rotate(i*2.4+.14*t);
      polygon(g,'#ffcc7745',[-2,-28,0,-(82+i*3+surge*80),3,-28]);
      g.restore();
    }
  }
  g.globalCompositeOperation = 'source-over';
  g.globalAlpha = sat((t-1.14)*3.5);
  g.imageSmoothingEnabled = D.ART !== 'pixel';
  g.drawImage(body,-round(h/2),4-h,h,h);
  if (q<1) { g.globalAlpha *= (1-q)*.91; g.drawImage(mask,-round(h/2),4-h,h,h); }
  g.restore();
  for (i=0; i<62; i++) {
    var f = (i*.318+t*(.23+i%9*.013))%1;
    g.fillStyle = i%4 ? '#ff914c' : white;
    g.globalAlpha = sin(pi*f)*(.42+.56*q);
    g.fillRect(round(195+sin(i*21.8)* (80+110*f)+sin(f*6)*13),round(395-f*278),i%3 ? 1 : 2,2+i%3);
  }
  g.globalAlpha = 1;
}

var strokes = [
  [[9,4,16,2,27,6,19,10],[0,14,31,9,34,14,20,17,17,22,33,32,26,36,14,27,7,34,-3,37,6,27,10,18,3,20],
   [27,19,38,17,39,2,47,4,44,40,37,42,38,24,30,26],[6,40,15,41,15,52,43,49,49,56,12,59,7,55]],
  [[9,6,18,9,15,23,25,37,20,43,12,30,4,42,-4,46,5,29],[19,20,27,18,28,5,35,7,33,51,26,54,27,25,21,27],[40,2,48,4,45,57,39,60,38,48]],
  [[3,3,16,0,6,42,1,44],[-1,50,6,48,9,54,4,59,-3,57]]
];
function cry(g,stage,dt) {
  var ids = stage===3 ? [0,0,1,2] : [0,1,2];
  var size = stage===3 ? 1.35 : 1.13, i;
  g.save(); g.translate(195,117);
  var s = size * (1+.18*(1-sat(dt*7)));
  g.scale(s,s); g.transform(1,-.065,-.1,1,0,0);
  g.translate(1-((ids.length-1)*55+13)/2,-30);
  var a = g.createLinearGradient(0,0,0,60);
  a.addColorStop(0,'#fffcec'); a.addColorStop(.51,'#ffeda5'); a.addColorStop(1,'#ff8c36');
  g.shadowBlur = 12; g.shadowColor = '#da1c09';
  for (i=0; i<ids.length; i++) {
    g.save(); g.translate(i*55,0);
    var v = strokes[ids[i]];
    for (var j=0; j<v.length; j++) polygon(g,a,v[j]);
    g.restore();
  }
  g.restore();
}
function line(g,text,y,size,col,max) {
  g.font = '700 '+size+'px "TB Title B","TB Body B",sans-serif';
  g.fillStyle = col; g.shadowColor = '#0b0210'; g.shadowBlur = 6;
  g.fillText(text,195,y,max||334); g.shadowBlur = 0;
}
function paint(g,t,stage,r,body,mask,still) {
  var dt = t-beats[stage], tt = still ? 6 : t;
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  D.skyCrowd.draw(g,t,still);
  dais(g,tt);
  if (tt<1.16 && r.previous) ashes(g,tt,r.previous);
  rise(g,tt,body,mask);
  if (!stage) {
    g.fillStyle = 'rgba(6,2,11,'+(.52*(1-sat(t/1.3)))+')'; g.fillRect(0,0,390,760);
    line(g,r.replay ? '제'+r.gen+'대 천마' : r.past ? r.past.name : '이천상',100,27,gold,258);
    line(g,r.replay ? r.hero.name : '전대 천마가 쓰러졌다',138,19,white);
  } else if (stage<4) {
    cry(g,stage,still ? 1 : dt);
  } else {
    line(g,'제'+r.gen+'대  천마',70,18,gold);
    line(g,r.hero.name,116,39,white,260);
    if (r.hero.own) line(g,'('+r.hero.own+')',155,18,gold,252);
  }
  shade(g,428,152);
  var call = ['대호법','왼쪽 진영','오른쪽 진영','마교 일동','마교 일동'];
  var oath = ['전 교도는 새 주인을 맞으라!','산이 무너져도!','하늘이 갈라져도!','오직 천마의 명을 받들리라!','목숨을 바쳐 주군을 따르겠나이다.'];
  line(g,call[stage],481,15,gold);
  line(g,oath[stage],517,20,white,346);
  if (stage===3 && !still) {
    g.globalAlpha = .26*(1-sat(dt*4)); g.fillStyle = '#ffcb83'; g.fillRect(0,0,390,760);
  }
  g.restore();
}

function petitioner(g,t,leave) {
  var retreat = sat((leave-.3)/1.56), stand = sat(leave*3), bow = sat((t-.33)*2.7)*(1-stand);
  var stride = sin(retreat*7*pi), y = 559+round(238*retreat*retreat);
  g.save(); g.translate(195,y); g.scale(1+retreat*.53,1+retreat*.53);
  g.fillStyle='#0b0614c9'; g.beginPath(); g.ellipse(0,0,28,6,0,0,2*pi); g.fill();
  var ink='#0a0716', leg=round(stand*14);
  for (var i=-1;i<=1;i+=2) {
    g.save(); g.scale(i,1);
    var lift=round(Math.max(0,stride*i)*6);
    polygon(g,ink,[2,-11-leg,10,-12-leg,12,-lift-3,15,-lift,4,-lift]);
    polygon(g,'#775260',[8,-9-leg,10,-8-leg,12,-lift-3,9,-lift-4]);
    g.restore();
  }
  g.translate(0,-leg+round(2*Math.abs(stride)));

  var h=round(-32+bow*13), a=round(bow*8);
  polygon(g,ink,[-7,h-4,7,h-4,18,h+3,21,-7,13,-3,-13,-3,-21,-7,-18,h+3]);
  polygon(g,'#677390',[-17,h+4,-9,h,-10,h+9,-17,-8,-19,-9]);
  polygon(g,'#464766',[17,h+4,9,h,10,h+9,17,-8,19,-9]);
  polygon(g,'#ffbf74',[-18,h+4,-8,h,-6,h+2,-16,h+6]);
  polygon(g,'#ec945c',[18,h+4,8,h,6,h+2,16,h+6]);
  polygon(g,ink,[-9,h+3,9,h+3,14,-10,18,1,4,-2,-6,1,-18,0,-13,-11]);
  polygon(g,'#344167',[-8,h+4,8,h+3,11,-10,15,-2,4,-5,-7,-1,-15,-2]);
  polygon(g,'#889abb',[-8,h+4,-5,h+6,-11,-4,-15,-2]);
  polygon(g,'#16203c',[0,h+4,5,h+6,12,-4,4,-6,1,-10,-4,-5]);
  polygon(g,'#a04c36',[-9,h+4,8,h+4,5,h+8,0,h+11,-10,h+7]);
  polygon(g,gold,[-8,h+4,8,h+4,3,h+6,-8,h+5]);
  g.save(); g.translate(0,h);
  polygon(g,ink,[-9,-2,-8,-12,-4,-16,4,-16,9,-12,8,0,4,4,-6,3]);
  polygon(g,'#583443',[-9,-7,-8,-12,-4,-15,4,-15,7,-12,-2,-12]);
  polygon(g,'#f18b50',[-7,-13,-4,-16,4,-16,6,-14,-3,-14]);
  g.fillStyle='#87353c'; g.fillRect(-8,-8,16,3); g.fillStyle=gold; g.fillRect(-7,-8,5,1);
  g.restore();
  g.translate(15,-13+a); g.rotate(-.95*(1-bow)+.19);
  g.fillStyle=ink; g.fillRect(-7,-2,34,5); g.fillRect(1,-5,4,11);
  g.fillStyle=gold; g.fillRect(2,-4,2,9); g.fillStyle='#8f9cb0'; g.fillRect(5,-1,20,2);
  g.fillStyle=white; g.fillRect(5,-1,19,1);
  g.restore();
}

function command(g,t) {
  for (var i=0;i<2;i++) {
    var p=sat((t-i*.14)/.79);
    if (!p || p>=1) continue;
    g.save(); g.translate(195,366+152*p); g.globalAlpha=sin(pi*p);
    var w=33+205*p;
    for (var d=-1;d<=1;d+=2) {
      g.save(); g.scale(d,1);
      polygon(g,'#fe522c99',[0,8,w*.7,-10,w,-44,w*.71,0,0,17]);
      polygon(g,white,[0,10,w*.66,-7,w,-44,w*.69,-5,0,13]);
      for (var j=0;j<8;j++) {
        var x=16+j*10+p*j*16, y=-x*.19-sin(p*pi)*(12+j%3*10);
        polygon(g,j%2 ? gold : '#d84d2b',[x,y,x+3,y-4,x+12,y-9,x+6,y-2]);
      }
      g.restore();
    }
    g.restore();
  }
}
function bubble(g,text,row,n,right,beat) {
  var head=D.skyCrowd.head(row,n,right), y=head.y-33, h=18;
  g.save(); g.font='700 17px "TB Body B",sans-serif';
  var w=Math.min(79,Math.ceil(g.measureText(text).width/2)+12);
  var x=Math.max(w+9,Math.min(177-w,right ? 390-head.x : head.x));
  if (right) x=390-x;
  var point=Math.max(x-w+13,Math.min(x+w-13,head.x));
  var l=x-w,r=x+w,b=y+h,u=y-h;
  g.shadowBlur=6; g.shadowColor='#0d0414';
  polygon(g,beat ? '#6c1727' : '#fff0cf',[l+6,u,r-6,u,r,u+6,r,b-6,r-6,b,point+8,b,head.x,head.y-2,point-6,b,l+6,b,l,b-6,l,u+6]);
  g.shadowBlur=0; g.strokeStyle=beat ? gold : '#451629'; g.lineWidth=1.6; g.stroke();
  g.fillStyle=beat ? white : '#341321'; g.fillText(text,x,y+1,2*w-16); g.restore();
}

function part(g,t) {
  var reach=sat(t*1.4);
  g.save(); g.translate(195,406); g.globalCompositeOperation='lighter';
  for (var d=-1;d<=1;d+=2) {
    g.save(); g.scale(d,1);
    for (var j=0;j<30;j++) {
      var y=round(352*j*j/900), x=round(20+y*.157), f=sat((reach-y/352)*6);
      if (!f) break;
      var h=round(f*(12+y*.14)*(1+.34*sin(8*t-j)));
      g.globalAlpha=.54*f;
      polygon(g,'#c93e18',[x,y+6,x+4,y-h*.54,x+12,y-h,x+8,y+5]);
      polygon(g,'#ffb034',[x,y+7,x+3,y-h*.36,x+4,y+6]);
      g.globalAlpha=.8*f; g.fillStyle=gold; g.fillRect(x+round(6*sin(j)),y-h-9,2,3);
    }
    g.restore();
  }
  g.restore();
}
var mercyDelay=.95, pardon='하하, 살려는 드릴게.';
function mercy(g,t,k,r,body,mask,still) {
  var now=still ? 6 : 4.7+t, call=Math.max(0,t-mercyDelay);
  var leave=k===4 ? (still ? .3 : call-beats[4]) : 0;
  g.save(); g.textAlign='center'; g.textBaseline='middle';
  D.skyCrowd.draw(g,call,still); dais(g,now);
  if (r.hero) rise(g,now,body,mask,still ? 1 : .5+.5*Math.cos(3*t));
  else {
    g.save(); g.translate(195,364);
    D.skyArt.audience(g,still ? 1 : t);
    g.restore();
  }
  if (k===4) part(g,still ? 1 : leave);
  if (!still) command(g,k===4 ? leave : t-.2);
  petitioner(g,still ? 1 : t,leave);
  if (!k || k===4) {
    line(g,'제'+r.gen+'대 천마  '+(r.hero ? r.hero.name : '이천상'),71,19,gold,250);
    line(g,k ? '길을 열어라!' : pardon,123,k ? 36 : 28,white,278);
    if (!k) {
      shade(g,397,95); line(g,'“제발… 살려 주십시오.”',446,18,white);
    } else {
      shade(g,406,82); line(g,'그 목숨, 귀히 쓰거라.',447,20,white);
    }
  } else {
    cry(g,k,still ? 1 : call-beats[k]);
    if (k===1) {
      bubble(g,'천세!',13,1,false,true);
      bubble(g,'저 나약한 녀석!',16,1,true);
    } else if (k===2) {
      bubble(g,'천세!',13,2,true,true);
      bubble(g,'칼은 장식이냐?',16,2,false);
    } else {
      bubble(g,'천천세!',13,2,false,true);
      bubble(g,'천천세!',14,1,true,true);
      bubble(g,'다리가 떨리는군!',17,1,false);
      bubble(g,'목숨은 건졌구나!',18,1,true);
    }
  }
  g.restore();
}

function stained(body) {
  var c=document.createElement('canvas'); c.width=c.height=body.width;
  var g=c.getContext('2d');
  g.drawImage(body,0,0);

  var image=g.getImageData(0,0,c.width,c.height), pixels=image.data;
  for(var i=0;i<pixels.length;i+=4) {
    if(!pixels[i+3]) continue;
    var v=(pixels[i]*.32+pixels[i+1]*.53+pixels[i+2]*.15)/255;
    var y=Math.floor(i/4/c.width)/c.height, heat=sat((v-.35)*2);
    pixels[i]=9+v*49+heat*191;
    pixels[i+1]=5+v*22+heat*heat*(91-63*y);
    pixels[i+2]=20+v*94+heat*16-heat*y*46;
  }
  g.putImageData(image,0,0);
  return c;
}

function blaze(g,t,rise) {
  for(var side=-1;side<=1;side+=2) {
    g.save();g.translate(195,426);g.scale(side,1);
    for(var i=0;i<9;i++) {
      var a=i*1.75+t*3+side,u=sin(a),x=81+10*i,y=-rise*(38+39*i+13*u);
      var tip=x-39+u*22,back=x+28+sin(a+1)*14;
      for(var j=0;j<3;j++) {
        g.beginPath();g.moveTo(10,7);
        g.bezierCurveTo(132,0,back+29-j*11,y*.63,x+4-j*4,y*.82);
        g.quadraticCurveTo(tip+5,y+28,tip,y);
        g.bezierCurveTo(tip-7,y+46,x+32,y*.55,101,y*.44);
        g.quadraticCurveTo(124,y*.26,10,7);
        g.fillStyle=['#9c104e','#ff553e','#170924'][j]; g.fill();
      }
    }
    g.restore();
  }
}
function sun(g,x,y,s,c) {
  g.beginPath(); g.arc(x,y,s,0,pi*2); g.fillStyle=c; g.fill();
}

function dawn(g,t,r) {
  var a=g.createLinearGradient(0,0,0,540);
  a.addColorStop(0,'#17122b'); a.addColorStop(.36,'#884158'); a.addColorStop(.68,'#ffb576'); a.addColorStop(1,'#1c172e');
  g.fillStyle=a; g.fillRect(0,0,390,760);
  var y=304-32*t, i,j,x;
  glow(g,195,y,170,'#ff885ae0'); sun(g,195,y,51,'#fff0b4');
  for(i=0;i<22;i++) {
    x=(83*i+22*t)%490-96;
    g.fillStyle='#fff4c441';g.fillRect(x,205+i*71%147,25+i*29%87,1+i%3);
  }
  for(i=0;i<6;i++) {
    var p=[0,760];
    for(j=0;j<=195;j++) {
      x=2*j;
      y=257+46*i-Math.abs(195-x)*.44+46*Math.abs(sin(i*2+x*.037))+31*Math.abs(sin(i+x*.082))+4*sin(x*38+i);
      if (i>=3 && j%4===1 && Math.abs(195-x)>53) {
        var f=6+round(i*2*(1+sin(x*81)));
        p.push(x-6,y-1,x-2,y-f*.4,x-5,y-f*.36,x,y-f,x+4,y-f*.4,x+2,y-f*.44,x+6,y);
      }
      p.push(x,round(y));
    }
    polygon(g,['#b7615c88','#a05561a0','#7a4658cd','#4a2f4e','#281e38','#130f22'][i],p.concat([390,760]));
  }
  polygon(g,'#130f22',[132,503,154,459,189,443,213,446,241,485,260,530]);
  g.fillStyle='#180f23'; g.fillRect(190,350,3,96);
  polygon(g,'#180f23',[187,353,191,343,196,353]);
  var d=sin(t*4)*4;
  polygon(g,'#9e1731',[193,356,215,352+d,247,359,269,354-d,253,366,265,370,227,384,218,380+d,193,385]);
  polygon(g,'#ffc883',[193,356,215,352+d,247,359,215,354+d,193,359]);
  line(g,'100년 후',122,39,white);
  line(g,'제'+r.house+'대 맹주',524,19,gold);
  line(g,'산 아래, 새 깃발이 올랐다.',561,21,white);
}
function eclipse(g,t,k,r,body,ink,still) {
  var a=still ? (k===5 ? 1.35 : k===6 ? 3.2 : 5.65) : t-7.35;
  var q=sat((a-.15)/2.12), b=sat((a-2.16)*2), i,x,y;
  g.save();g.textAlign='center';g.textBaseline='middle';
  if(k===7) {
    dawn(g,sat((a-4.3)/2),r);
  } else {
    D.skyCrowd.draw(g,7,true);
    g.fillStyle='rgba(9,4,22,'+(.56+.19*q)+')';g.fillRect(0,0,390,760);
    var radius=97+q*33;
    glow(g,195,261,240,'#b60041');sun(g,195,261,radius+2,'#ff384a');
    sun(g,195,261,radius,'#ff915f');sun(g,195,249+11*q,radius-1,'#12081c');
    blaze(g,a,q);
    glow(g,195,391,152,'#ff203994');
    for (i=0;i<20;i++) {
      var angle=i*.31+a*.31;
      g.strokeStyle=i%3 ? '#f54061' : '#ffda95';g.lineWidth=i%2 ? .8 : 1.5;
      g.beginPath();g.arc(195,261,radius+4+4*sin(i+a),angle,angle+.03+.16*sat(sin(i*9)));
      g.stroke();
    }
    var h=round(163+84*q+8*sin(b*pi)), left=round(195-h/2), top=424-h;
    g.shadowColor='#f52461'; g.shadowBlur=18+25*q;
    g.drawImage(q===1 ? ink : body,left,top,h,h); g.shadowBlur=0;
    if(q<1) {

      g.save();g.beginPath();g.moveTo(left,430);
      for (i=0;i<=h+4;i+=4) g.lineTo(left+i,440-(h+50)*q+8*sin(i*.18+a*7)+5*sin(i*.54));
      g.lineTo(left+h,430);g.clip();g.drawImage(ink,left,top,h,h);g.restore();
    }

    var pulse=sat((a-2.2)*1.6);
    g.fillStyle='rgba(255,197,126,'+(.19*sin(pulse*pi))+')';g.fillRect(0,0,390,760);
    for(i=0;i<3;i++) {
      g.strokeStyle=i ? '#eb284e' : '#ffb966';g.lineWidth=.8;
      g.beginPath();g.ellipse(195,423,77+17*i+9*sin(a*5+i),5+i*3,0,0,pi*2);g.stroke();
    }
    for(i=0;i<68;i++) {
      var f=(i*.618+a*.28)%1;
      x=195+(i%2 ? -1 : 1)*(24+97*f+51*sin(i+f*6));
      y=440-f*(226+175*q);
      g.fillStyle=i%3 ? '#f75242' : '#ffd881';g.fillRect(round(x),round(y),2,2+i%5);
    }
    if(k===5) {
      line(g,'십만대산',84,18,gold);
      line(g,'발밑의 그림자가',509,21,white);
      line(g,'내 심장까지 파고들었다.',545,21,white);
    } else {
      line(g,'제'+r.gen+'대 천마',68,18,gold);line(g,r.hero.name,108,35,white,290);
      line(g,'“이제, 내가 하늘이다.”',525,26,white);
    }
  }
  g.fillStyle='#0a0512';
  g.globalAlpha=Math.max(sat(1-a*3),sat(1-Math.abs(a-4.3)*3),sat((a-6.18)*3));
  g.fillRect(0,0,390,760);
  g.restore();
}
D.skyRite = { show:function (r,done) {
  var U = D.ui, still = U.calm(), body = (r.hero || !r.mercy) && D.skyArt.effigy({skyHero:r.hero});
  var draw = r.mercy ? mercy : paint, delay = r.mercy ? mercyDelay : 0;
  if (!still && !r.replay && !r.mercy) r.previous = D.skyArt.effigy({skyHero:r.past});
  var end=r.ending && !r.replay && !r.mercy, ink=end && stained(body);
  var stages=end ? beats.concat([7.35,9.55,11.65]) : beats;
  var mask;
  if (!r.mercy && !still) {
    mask = document.createElement('canvas'); mask.width = mask.height = body.width;
    var m = mask.getContext('2d'); m.drawImage(body,0,0); m.globalCompositeOperation = 'source-in';
    m.fillStyle = '#120719'; m.fillRect(0,0,mask.width,mask.height);
  }
  var o = U.overlay('<canvas role="img"></canvas><button data-close type="button">건너뛰기</button>','modal center sky-rite');
  var c = o.querySelector('canvas'), g = c.getContext('2d'), btn = o.querySelector('button');
  c.width = 780; c.height = 1520; g.scale(2,2);
  c.setAttribute('aria-label',r.mercy ? '천마의 자비. '+pardon+' 천세! 천세! 천천세! 길을 열어라!' : '천세! 천세! 천천세! 마교의 새 주인, 제'+r.gen+'대 천마 '+r.hero.name);

  btn.disabled = true;
  try { draw(g,0,0,r,body,mask,still); }
  catch (e) { o.close(); throw e; }
  active = true;
  var frame, last, elapsed = 0, stage = -1, prev = -1;
  function render(now) {
    if (!o.isConnected) return;
    if (last && !document.hidden) elapsed += Math.min(100,now-last);
    last = now;
    if (btn.disabled && elapsed>=800) btn.disabled = false;
    if (elapsed>=(end ? 13850 : 7350+delay*1000)) { o.close(); return; }
    var t = elapsed/1000, k = 0;
    while (k+1<stages.length && stages[k+1]+delay<=t) k++;
    var changed = k!==stage;
    if (changed) {
      stage = k; o.dataset[r.mercy ? 'mercy' : 'rite'] = k;
      if (k===4 && !end) btn.textContent = '들판으로';
      if (k===7) btn.textContent = '다음 세대로';
      if (k>=5) c.setAttribute('aria-label',['마기에 물드는 '+r.hero.name,'제'+r.gen+'대 천마 '+r.hero.name,'100년 후, 제'+r.house+'대 맹주'][k-5]);
      U.A(k===4 && r.mercy ? 'boom' : ['bossIn','boom','slam','thunderBig','rare','bossIn','thunderBig','rare'][k]);
      if (k>=1 && k<=3) {
        U.A(k===3 ? 'skyBow' : 'skyHail');
        if (!still) U.haptic(k===3 ? 48 : 16);
      }
    }
    var tick = Math.floor(t*30);
    if (changed || (!still && tick!==prev)) {
      if (k>=5) eclipse(g,t,k,r,body,ink,still);
      else draw(g,t,k,r,body,mask,still);
      prev = tick;
    }
    frame = requestAnimationFrame(render);
  }
  o.onclose = function () { active = false; cancelAnimationFrame(frame); done(); };
  frame = requestAnimationFrame(render);
  return o;
} };
})(globalThis.DS);








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = 5, REF = { L: 100 }, KEEP = 10 * 60000, REGET = 60000, WAIT = 10000, LIM = 200;
var S = { st: 'idle', rows: [], at: 0, raw: null, err: 0 }, MOCK = null;
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function strip(id) { return String(id).replace(/~[^+]*/, ''); }
function gearOf(id, slot) { var g = null; try { g = typeof id === 'string' && id.length <= 60 ? DS.gear(id) : null; } catch (x) { g = null; } return g && g.slot === slot && !g.pouch ? g : null; }
function value(g) { var v = 0; try { v = DS.gearScore(g, REF); } catch (x) { v = 0; } return isFinite(v) && v > 0 ? Math.round(v) : 0; }
function ms(t) { t = t && typeof t.toMillis === 'function' ? t.toMillis() : t && t.seconds ? t.seconds * 1000 : +t; return t > 1.6e12 && t < Date.now() + 864e5 ? t : 0; }
function nameOf(n) { n = Array.from(String(n == null ? '' : n).replace(/[<>&"'\u0000-\u001f]/g, '').trim()).slice(0, 12).join(''); return n && DS.shownOK && DS.shownOK(n) ? n : '이름 없는 맹주'; }
function put(out, uid, me, owner, who, g, at) { if (g) out.push({ uid: uid, me: !!me, owner: owner, who: who, id: g.id, g: g, v: value(g), at: at }); }

DS.sanctumRank = function (players, champs, mine) {
  var out = [], ch = {}, done = {};
  (champs || []).forEach(function (e) { if (e && e.id && e.d && typeof e.d === 'object') ch[e.id] = e.d; });
  if (mine && mine.uid && mine.save) {
    done[mine.uid] = 1;
    if (!DS.watchAllow || DS.watchAllow(mine.save)) {
      var s = mine.save, ids = [s.hero].concat(s.party || []), seen = {}, nm = nameOf(DS.playerName ? DS.playerName(s) : s.name), sq = DS.squadRead && DS.squadPack ? DS.squadRead(DS.squadPack(s, 1)) : null;
      ids.forEach(function (id) {
        var c = s.chars && s.chars[id]; if (!c || seen[id] || c.vac) return; seen[id] = 1;
        var who = (sq || []).filter(function (p) { return p.cls === c.cls; })[0] || { cls: c.cls, n: '' };
        put(out, mine.uid, 1, nm, who, gearOf(c.w, 'w'), Date.now()); put(out, mine.uid, 1, nm, who, gearOf(c.a, 'a'), Date.now());
      });
    }
  }
  (players || []).forEach(function (e) {
    var d = e && e.d, id = e && e.id; if (!id || done[id] || !d || typeof d !== 'object') return;
    var x = d.x && typeof d.x === 'object' ? d.x : {}; if (x.nw) { done[id] = 1; return; }
    var sq = typeof x.sq === 'string' && DS.squadRead ? DS.squadRead(x.sq) : null, nm = nameOf(d.name), at = ms(d.at), c = ch[id];
    if (!sq) { if (c) { done[id] = 1; champ(id, c, nm); } return; }
    done[id] = 1;
    sq.forEach(function (p) {
      ['w', 'a'].forEach(function (k) {
        var g = p[k]; if (!g || g.slot !== k) return;
        if (p.lord && c) { var full = gearOf(c[k], k); if (full && strip(full.id) === strip(g.id)) g = full; }
        put(out, id, 0, nm, p, gearOf(g.id, k), at);
      });
    });
  });
  function champ(id, c, nm) {
    if (!own(DS.CLASSES, c.cls)) return; var L = Math.max(1, Math.min(200, c.L | 0)), who = { cls: c.cls, n: nameOf(c.name), L: L, tier: DS.tierOfL(L), lv: DS.lvOfL(L), lord: true };
    put(out, id, 0, nm || who.n, who, gearOf(c.w, 'w'), ms(c.at)); put(out, id, 0, nm || who.n, who, gearOf(c.a, 'a'), ms(c.at));
  }
  Object.keys(ch).forEach(function (id) { if (!done[id]) { done[id] = 1; champ(id, ch[id], ''); } });
  return out.filter(function (r) { return r.v > 0; }).sort(function (a, b) { return b.v - a.v || b.g.enh - a.g.enh || a.at - b.at || (a.uid < b.uid ? -1 : 1); });
};
function myself() { var O = DS.Online, s = DS.G && DS.G.save, uid = MOCK ? MOCK.me : O && O.uid; return uid && s ? { uid: uid, save: s } : null; }
function rank() { if (S.raw) S.rows = DS.sanctumRank(S.raw.p, S.raw.c, myself()); return S.rows; }
function docs(snap) { return ((snap && snap.docs) || []).filter(function (d) { return d.exists !== false; }).map(function (d) { var x = null; try { x = d.data(); } catch (e) {} return { id: String(d.id), d: x }; }); }
function read(name) { var O = DS.Online; return Promise.resolve(O.db.collection(name).orderBy('at', 'desc').limit(LIM).get()).then(docs); }
DS.sanctumLoad = function (force) {
  var O = DS.Online, now = Date.now();
  if (S.st === 'loading') return S.job;
  if (S.raw && now - S.at < (force ? REGET : KEEP)) { rank(); return Promise.resolve(S.rows); }
  if (!MOCK && (!O || O.st !== 'ready' || !O.db)) return Promise.resolve(null);
  S.st = 'loading'; S.tryAt = now; changed();
  var get = MOCK ? (MOCK.fail ? Promise.reject({ code: 'x' }) : Promise.resolve([MOCK.p, MOCK.c])) :
    Promise.all([read('players').catch(function () { return null; }), read('champs').catch(function () { return null; })]);
  S.job = Promise.race([get, new Promise(function (_, no) { setTimeout(function () { no({ code: 'timeout' }); }, WAIT); })]).then(function (r) {
    if (!r[0] && !r[1]) throw { code: 'offline' };
    S.raw = { p: r[0] || [], c: r[1] || [] }; S.at = Date.now(); S.st = 'ok'; rank(); cheer(); changed(); return S.rows;
  }).catch(function () { S.st = S.raw ? 'ok' : 'err'; S.err = Date.now(); changed(); return null; });
  return S.job;
};
DS.sanctumMock = function (m) { MOCK = m || null; S = { st: 'idle', rows: [], at: 0, raw: null, err: 0 }; };      // 시험: { me, p: [{id,d}], c: [{id,d}], fail }
DS.sanctumState = function () { return S; };
DS.sanctumValue = value;
var changed = function () {}, cheer = function () {};
if (typeof document === 'undefined' || !DS.ui || !DS.View) return;


var U = DS.ui, esc = U.esc, sheetOv = null, T = { title: '전설의 성소', sub: '가장 값진 장비 다섯 점 구경' };
function num(n) { return Math.round(n).toLocaleString('ko-KR'); }
function ago(t) { if (!t) return ''; var d = Math.max(0, Date.now() - t) / 1000; return d < 120 ? '방금' : d < 3600 ? Math.floor(d / 60) + '분 전' : d < 86400 ? Math.floor(d / 3600) + '시간 전' : Math.floor(d / 86400) + '일 전'; }
function gname(g) { var n = esc(g.short || g.name), e = g.enh ? ' +' + g.enh : ''; if (e) n = n.replace(e, ''); return '<span class="lg lg' + (g.grade >= 5 ? 5 : g.grade >= 4 ? 4 : 1) + '">' + n + '</span>' + (e ? ' <span class="' + DS.enhClass(g.enh) + '">' + e.trim() + '</span>' : ''); }
function whoTxt(p) { var C = DS.CLASSES[p.cls]; return esc((p.n && p.n !== C.name ? p.n + ', ' : '') + C.name + (p.tier ? ' ' + p.tier + '단' : '')); }
function face(p, px) { try { var nm = DS.dressName(DS.lookName(p.cls, p.tier || 1), { x: p.sx === 'f' ? 'f' : 'm' }); if (p.wi && DS.wiDressAdd) nm = DS.wiDressAdd(nm, p.wi, p.aw); return U.sprTag(nm, '', px); } catch (x) { return ''; } }
function row(r, i) {
  return '<button class="snr' + (r.me ? ' me' : '') + (i === 0 ? ' top' : '') + '" data-sn="' + i + '" style="--ec:' + DS.enhColor(r.g.enh) + '"><b class="snn num">' + (i + 1) + '</b><i class="sni lr' + Math.max(1, Math.min(5, r.g.grade | 0)) + '">' + DS.iconHtml('gear', r.id, { size: i === 0 ? 56 : 44 }) + '</i>' +
    '<span class="snt"><b>' + gname(r.g) + '</b><span class="sno">주인 <b>' + esc(r.owner) + '</b>' + (r.me ? ' <em>나</em>' : '') + '</span><small>' + whoTxt(r.who) + '</small></span><span class="snv"><small>가치</small><b class="num">' + num(r.v) + '</b></span></button>';
}
function mineHtml(rows) {
  var me = myself(), i, best = -1; if (!me) return '<p class="snm">로그인하면 내 장비도 함께 겨룬다.</p>';
  for (i = 0; i < rows.length; i++) if (rows[i].me) { best = i; break; }
  if (best < 0) return '<p class="snm">' + (DS.watchAllow && !DS.watchAllow(me.save) ? '구경 허락을 꺼 두어서 내 장비는 꽂히지 않는다.' : '아직 겨룰 장비가 없다.') + '</p>';
  if (best < N) return '<p class="snm on">내 장비가 <b class="num">' + (best + 1) + '</b>위에 꽂혀 있다!</p>';
  return '<p class="snm">내 가장 값진 장비: ' + gname(rows[best].g) + ' <b class="num">' + (best + 1) + '</b>위. 5위까지 가치 <b class="num">' + num(Math.max(1, rows[N - 1].v - rows[best].v)) + '</b> 남았다.</p>';
}
function html() {
  var rows = S.rows, h = '<p class="lead snl">전 서버에서 가장 값진 장비 다섯 점이 여기 꽂힌다.</p>';
  if (rows.length) h += '<div class="snlist">' + rows.slice(0, N).map(row).join('') + '</div>' + mineHtml(rows);
  else if (S.st === 'loading') h += '<p class="snm" role="status">장비를 불러오는 중이다.</p>';
  else if (S.st === 'ok') h += '<p class="snm">아직 꽂힌 장비가 없다.</p>';
  else h += '<p class="snm warn" role="status">지금은 서버에 닿지 않는다. 잠시 뒤 다시 열어 본다.</p>';
  return h + '<p class="hint sm">맹주와 출전한 사람이 입은 장비로 겨룬다. 가치는 모두 10단 10레벨에 맞춰 잰다.' + (S.at ? ' ' + (Date.now() - S.at < 120000 ? '방금' : ago(S.at) + '에') + ' 살펴봤다.' : '') + '</p>';
}
function detail(i) {
  var r = S.rows[i], g = r && r.g; if (!g) return;
  var blade = DS.asura && (g.core === DS.asura.trueId || g.core === DS.asura.id), h = '<div class="sndt" style="--ec:' + DS.enhColor(g.enh) + '"><div class="snart">' + (blade && DS.asura.panel ? DS.asura.panel(g.core === DS.asura.trueId) : DS.iconHtml('gear', r.id, { size: 112 })) + '</div>' +
    '<h2>' + gname(g) + '</h2><p class="lsub"><span class="snchip"><b class="num">' + (i + 1) + '</b>위</span><span class="snchip">가치 <b class="num">' + num(r.v) + '</b></span><span class="snchip">' + esc(g.kind) + '</span></p><p class="lstat">' + DS.statChips(g.stat) + '</p>';
  (g.affix || []).forEach(function (a) { h += '<p class="lax"><i>' + esc(a.name) + '</i> ' + esc(a.desc) + '</p>'; });
  (g.special || []).forEach(function (t) { h += '<p class="lax"><i>고유</i> ' + esc(t) + '</p>'; });
  h += '<div class="snown"><span>' + face(r.who, 3) + '</span><div><small>주인</small><b>' + esc(r.owner) + (r.me ? ' <em>나</em>' : '') + '</b><small>입은 사람: ' + whoTxt(r.who) + '</small>' + (r.at && !r.me ? '<small>' + ago(r.at) + '의 기록</small>' : '') + '</div></div>';
  if (g.lore) h += '<p class="llore">' + esc(g.lore) + '</p>';
  var o = U.overlay('<header class="sh"><h3>' + (i + 1) + '위의 장비</h3></header><div class="sb">' + h + '</div></div><div class="sfoot"><button class="btn wide" data-close>성소로 돌아가기</button></div>', 'snd'); U.hydrate(o);
}
DS.sanctumOpen = function () {
  DS.sanctumLoad(false); rank();
  var o = sheetOv = U.sheet(T.title, html, 'sanct');
  o.addEventListener('click', function (e) { var b = e.target.closest('[data-sn]'); if (b) { U.A('tap'); detail(+b.dataset.sn); } });
  return o;
};
changed = function () { if (sheetOv && sheetOv.isConnected && !sheetOv.classList.contains('ghost')) { var b = sheetOv.querySelector('.sb'); if (b) { b.innerHTML = html(); U.hydrate(b); } } };

cheer = function () {
  var mine = S.rows.slice(0, N).filter(function (r) { return r.me; }), i = mine.length ? S.rows.indexOf(mine[0]) : -1, key = 'ds_sanct', sig = mine.map(function (r) { return strip(r.id).replace(/\+.*/, ''); }).sort().join(), old = '';
  if (MOCK && !MOCK.cheer) return; try { old = localStorage.getItem(key) || ''; localStorage.setItem(key, sig); } catch (x) { return; }
  if (sig && sig.split(',').some(function (k) { return old.split(',').indexOf(k) < 0; })) { U.toast('전설의 성소에 내 장비가 꽂혔다! 지금 ' + (i + 1) + '위', 4200); U.A('win'); }
};
var rows0 = DS.ltTownRows, click0 = DS.ltTownClick;
DS.ltTownRows = function (r, s) { return (rows0 ? rows0.apply(this, arguments) : '') + r('shrine', 'tw_medal', T.title, T.sub); };
DS.ltTownClick = function (k, o) { if (k === 'shrine') { DS.sanctumOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };



var V = DS.View.prototype, ambient = V.drawAmbient, Q = 6, stone = null, stuck = {};
var SPOT = [[24, 23, 30, 0], [11.5, 26.5, 23, -0.1], [36.5, 26, 23, 0.1], [5, 33.5, 18, -0.16], [43, 34, 18, 0.16]];
var DRAW = [0, 1, 2, 3, 4];
function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function base() {
  if (stone) return stone;
  var c = mk(48 * Q, 48 * Q), g = c.getContext('2d'), i, a; g.scale(Q, Q); g.lineJoin = 'round';
  function el(x, y, rx, ry, f, st) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.2832); g.fillStyle = f; g.fill(); if (st) { g.strokeStyle = st; g.lineWidth = 0.8; g.stroke(); } }
  function lin(y0, y1, a0, b0) { var q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a0); q.addColorStop(1, b0); return q; }
  el(24, 33, 23.5, 11.5, 'rgba(20,24,20,.28)');

  [[5, 22, 13], [43, 22, 15], [14, 17, 9], [34, 17, 7]].forEach(function (p, j) {
    var w = j < 2 ? 5 : 4.2, x = p[0], y = p[1], h = p[2];
    g.fillStyle = '#4a4453'; g.fillRect(x - w / 2 - 0.9, y - h - 0.6, w + 1.8, h + 2);
    var q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); q.addColorStop(0, '#efe6d2'); q.addColorStop(0.55, '#cfc4b4'); q.addColorStop(1, '#94889a'); g.fillStyle = q; g.fillRect(x - w / 2, y - h, w, h);
    g.fillStyle = '#4a4453'; g.beginPath(); g.moveTo(x - w / 2 - 1, y - h - 0.7); g.lineTo(x - w / 6, y - h + 2.1); g.lineTo(x + w / 5, y - h + 0.5); g.lineTo(x + w / 2 + 1, y - h + 2.6); g.lineTo(x + w / 2 + 1, y - h - 1); g.lineTo(x - w / 2 - 1, y - h - 1); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(x - w / 2 - 1.2, y - h - 1); g.lineTo(x - w / 6, y - h + 1.2); g.lineTo(x + w / 5, y - h - 0.3); g.lineTo(x + w / 2 + 1.2, y - h + 1.7); g.lineTo(x + w / 2 + 1.2, y - h - 2); g.lineTo(x - w / 2 - 1.2, y - h - 2); g.fill(); g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(90,80,100,.35)'; for (i = 1; i < 3; i++) g.fillRect(x - w / 2 + i * w / 3, y - h + 3, 0.5, h - 3);
    g.fillStyle = '#4a4453'; g.fillRect(x - w / 2 - 1.4, y - 1.6, w + 2.8, 3.2); g.fillStyle = '#d9cfbd'; g.fillRect(x - w / 2 - 0.8, y - 1, w + 1.6, 2);
    g.fillStyle = '#6f9a4e'; g.beginPath(); g.ellipse(x - w / 4, y + 0.6, 2, 1, 0, 0, 6.3); g.fill();
  });

  el(24, 33.2, 23, 10.4, '#575063', '#3d3748'); el(24, 31.6, 23, 10.4, lin(21, 42, '#e6dcc9', '#a99fa9'), '#3d3748');
  for (i = 0; i < 18; i++) { a = i / 18 * 6.2832; g.strokeStyle = 'rgba(84,74,94,.45)'; g.lineWidth = 0.45; g.beginPath(); g.moveTo(24 + Math.cos(a) * 17, 31.6 + Math.sin(a) * 7.6); g.lineTo(24 + Math.cos(a) * 22.4, 31.6 + Math.sin(a) * 10.1); g.stroke(); }
  el(24, 31.4, 17, 7.6, '#8d8395'); el(24, 30.9, 16.6, 7.3, lin(23, 38, '#f0e8d8', '#bdb2b8'));

  el(24, 26.4, 9, 4.3, '#575063', '#3d3748'); el(24, 24.4, 9, 4.3, lin(20, 29, '#fbf3e2', '#c7bcbf'), '#3d3748');

  g.strokeStyle = 'rgba(196,142,60,.8)'; g.lineWidth = 0.6; g.beginPath(); g.ellipse(24, 31, 13.6, 5.9, 0, 0, 6.2832); g.stroke();
  g.fillStyle = '#c48e3c'; for (i = 0; i < 12; i++) { a = i / 12 * 6.2832 + 0.2; g.save(); g.translate(24 + Math.cos(a) * 15.1, 31 + Math.sin(a) * 6.5); g.scale(1, 0.55); g.rotate(a); g.fillRect(-0.9, -0.3, 1.8, 0.6); g.fillRect(-0.3, -1, 0.6, 2); g.restore(); }

  g.strokeStyle = 'rgba(70,62,80,.6)'; g.lineWidth = 0.4; [[30, 35, 34, 37.6, 37, 37], [12, 30, 9.5, 33, 6.5, 33.4]].forEach(function (p) { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.lineTo(p[4], p[5]); g.stroke(); });
  g.fillStyle = '#77a552'; [[3, 36, 2.6], [45, 36.4, 2.2], [20, 41.2, 2.4], [33, 40.6, 1.6]].forEach(function (p) { g.beginPath(); g.ellipse(p[0], p[1], p[2], p[2] * 0.42, 0, 0, 6.3); g.fill(); });
  return (stone = c);
}

var TURN = { sword: 2.356, lance: 2.356, staff: -0.785, wand: -0.785, bow: 0 };
function art(r, len) {
  var key = r.id + '|' + len; if (stuck[key] !== undefined) return stuck[key];
  var im = DS.iconCanvas('gear', r.id); if (!im) return (stuck[key] = null);
  var k = r.g.cat, on = own(TURN, k), W = Math.ceil(len * 1.5) * Q, c = mk(W, W), g = c.getContext('2d'), side = on && TURN[k] ? len * 1.14 / 1.3 : len * (k === 'bow' ? 0.86 : 0.7); g.scale(Q, Q); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  var mid = W / Q / 2; g.translate(mid, mid); if (on) g.rotate(TURN[k]); g.drawImage(im, -side / 2, -side / 2, side, side); g.setTransform(1, 0, 0, 1, 0, 0);

  var d = g.getImageData(0, 0, W, W).data, x, y, y0 = W, y1 = 0; for (y = 0; y < W; y += 2) for (x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 150) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
  var bury = on ? (y1 - y0) * 0.17 : 0, cut = Math.round(y1 - bury); if (bury) g.clearRect(0, cut, W, W - cut);
  c._cut = cut / Q; c._mid = mid; c._w = W / Q; c._on = on; var tint = mk(W, W), tg = tint.getContext('2d'); tg.drawImage(c, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = DS.enhColor(r.g.enh); tg.fillRect(0, 0, W, W); c._tint = tint;
  return (stuck[key] = c);
}
var glow = {};
function halo(col) { if (glow[col]) return glow[col]; var c = mk(64, 64), g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, col); q.addColorStop(0.35, col); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = 0.8; g.fillStyle = q; g.fillRect(0, 0, 64, 64); return (glow[col] = c); }
function drawShrine(g, ox, oy, t, still) {
  var rows = S.rows, j, i, p, r, im, x, y, col, w, pu;
  g.drawImage(base(), ox, oy - 8, 48, 48);
  for (j = 0; j < DRAW.length; j++) {
    i = DRAW[j]; p = SPOT[i]; r = rows[i]; x = ox + p[0]; y = oy - 8 + p[1]; pu = still ? 0.7 : 0.65 + 0.35 * Math.sin(t * 1.7 + i * 1.9);
    g.fillStyle = 'rgba(40,32,52,.75)'; g.beginPath(); g.ellipse(x, y, r ? 2.6 : 1.8, r ? 1 : 0.7, 0, 0, 6.3); g.fill();
    im = r && art(r, p[2]);
    if (!im) { g.globalAlpha = 0.3 + 0.2 * pu; g.fillStyle = '#ffe9a8'; g.fillRect(x - 0.3, y - 4, 0.6, 4); g.globalAlpha = 1; continue; }
    col = DS.enhColor(r.g.enh); w = p[2];
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.34 * pu; g.drawImage(halo(col), x - w * 0.55, y - w * 1.05, w * 1.1, w * 1.25);
    if (i === 0) { var q = g.createLinearGradient(0, y - 46, 0, y); q.addColorStop(0, 'rgba(255,240,190,0)'); q.addColorStop(1, 'rgba(255,236,170,' + (0.34 * pu).toFixed(3) + ')'); g.globalAlpha = 1; g.fillStyle = q; g.beginPath(); g.moveTo(x - 5, y); g.lineTo(x - 9, y - 46); g.lineTo(x + 9, y - 46); g.lineTo(x + 5, y); g.fill(); }
    g.restore();
    g.save(); g.translate(x, y); g.rotate(p[3]); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    var lift = im._on ? 0 : 1.2, dx = -im._mid, dy = -im._cut - lift;
    if (!im._on) { g.fillStyle = '#4a3a34'; g.fillRect(-0.9, -4, 1.8, 4.4); g.fillStyle = '#8a6a4a'; g.fillRect(-0.5, -4, 1, 4); }
    if (r.g.enh >= 3) { g.globalAlpha = 0.5 * pu; g.globalCompositeOperation = 'lighter'; g.drawImage(im._tint, dx - 0.6, dy, im._w, im._w); g.drawImage(im._tint, dx + 0.6, dy, im._w, im._w); if (r.g.enh >= 21 && !still) { var sw = Math.sin(t * 2.2 + i); g.globalAlpha = 0.28; g.drawImage(im._tint, dx + sw * 2.2, dy, im._w, im._w); g.drawImage(im._tint, dx - sw * 2.2, dy, im._w, im._w); } g.globalCompositeOperation = 'source-over'; }
    g.globalAlpha = 1; g.drawImage(im, dx, dy, im._w, im._w); g.restore();
    if (im._on) { g.fillStyle = '#5a5064'; g.beginPath(); g.moveTo(x - 2.8, y + 0.7); g.lineTo(x - 1.5, y - 0.9); g.lineTo(x - 0.3, y + 0.1); g.lineTo(x + 1.2, y - 1); g.lineTo(x + 2.9, y + 0.7); g.fill(); g.fillStyle = '#d8cdc0'; g.beginPath(); g.moveTo(x - 2.3, y + 0.5); g.lineTo(x - 1.5, y - 0.4); g.lineTo(x - 0.3, y + 0.5); g.fill(); g.beginPath(); g.moveTo(x + 0.4, y + 0.5); g.lineTo(x + 1.2, y - 0.5); g.lineTo(x + 2.3, y + 0.5); g.fill(); }
    if (!still) { g.fillStyle = col; for (var k = 0; k < (i ? 2 : 5); k++) { var ph = (t * 0.35 + k * 0.37 + i * 0.21) % 1; g.globalAlpha = Math.sin(ph * Math.PI) * 0.85; g.fillRect(x + Math.sin(k * 2.4 + i + t * 0.6) * w * 0.28, y - 2 - ph * w * 1.05, 0.8, 0.8); } g.globalAlpha = 1; }
  }
}
DS.sanctumDraw = drawShrine;      // 시험용
V.drawAmbient = function (g, dt) {
  var out = ambient.apply(this, arguments), G = DS.G, z = G && G.zone;
  if (!G || this !== G.view || !this.sim || this.sim.mode !== 'town' || this.sim.combat || G.scn || !z || !z.pois) return out;
  var p = z.pois.filter(function (q) { return q.t === 'shop' && q.kind === 'shrine'; })[0]; if (!p) return out;
  var now = Date.now(); if (S.st !== 'loading' && (!S.raw || now - S.at > KEEP) && now - (S.tryAt || 0) > 30000 && !document.hidden) DS.sanctumLoad(false);
  g.save(); try { drawShrine(g, p.bx * 16, p.by * 16, this.time || 0, !!(this.calmN || this.lowFx || (DS.fxLite && DS.fxLite()))); } finally { g.restore(); }
  return out;
};
var css = document.createElement('style'); css.id = 'snCss';
css.textContent = '.snlist{display:grid;gap:7px}.snl{margin:0 0 8px}' +
  '.snr{display:grid;grid-template-columns:22px auto minmax(0,1fr) auto;gap:9px;align-items:center;width:100%;min-height:60px;padding:7px 10px 7px 8px;text-align:left;color:var(--bone);border-radius:12px;border:1px solid color-mix(in srgb,var(--ec) 42%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--ec) 17%,#151526),#141322 62%)}' +
  '.snr.top{border-width:2px;border-color:#f0b64a;box-shadow:0 0 16px -4px #f0b64a}.snr.me{outline:2px solid #66cde8;outline-offset:-3px}.snn{font-size:20px;text-align:center;color:#f0c874}.sni{display:grid;place-items:center;filter:drop-shadow(0 0 5px var(--ec))}' +
  '.snt{display:grid;gap:2px;min-width:0}.snt>b{font-size:16px;overflow-wrap:anywhere}.sno{font-size:14px}.snt small{font-size:12.5px;color:#b9b2c6;overflow-wrap:anywhere}.snr em,.snown em{font-style:normal;font-size:12px;color:#10202a;background:#66cde8;border-radius:5px;padding:0 5px}' +
  '.snv{display:grid;justify-items:end}.snv small{font-size:12px;color:#b9b2c6}.snv b{font-size:17px;color:#ffe2a0}.snm{margin:10px 0 2px;text-align:center}.snm.on{color:#ffe2a0;font-weight:700}' +
  '.sndt{text-align:center}.snart{display:grid;place-items:center;min-height:124px;filter:drop-shadow(0 0 14px var(--ec))}.snchip{display:inline-block;margin:0 3px;padding:3px 9px;border-radius:99px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.25);font-size:13.5px}.sndt .lax,.sndt .llore{text-align:left}' +
  '.snown{display:flex;gap:12px;align-items:center;text-align:left;margin:12px 0;padding:10px 12px;border-radius:12px;border:1px solid rgba(240,182,74,.45);background:rgba(240,182,74,.08)}.snown>div{display:grid;gap:2px;min-width:0}.snown b{font-size:17px}.snown small{font-size:13px;color:#c9c2d4}';
document.head.appendChild(css);
})();

;document.getElementById('firstLight').parts++;
