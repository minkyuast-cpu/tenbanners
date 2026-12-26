// 예고가 흐르는 동안 보스의 몸만 움직인다. 발밑과 체력 막대는 view.js의 원래 자리.
// 기술이 나간 뒤에는 이미 받은 skill 사건으로 짧게 자세를 푼다. 시전이 끊기면 이 동작도 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var moves = Object.create(null);
function use(kind, list) {
  list.split(' ').forEach(function (id) { moves[id] = kind; });
}
use('run', 'bb_rush b_charge bu_horn e_gore fin_dash');
use('breath', 'bb_firebreath bb_frostbreath bb_venombreath bb_bonebreath fin_breath b_venom b_frost b_breath');
use('raise', 'b_meteor bb_meteor e_emberfall bb_rocks b_cavein fin_rain');
use('toss', 'b_boulder e_lob b_fire');
use('stomp', 'b_quake bb_slam bu_cataclysm e_smash');
use('dive', 'bb_burrow e_burrow b_pounce e_shadow b_blink');
use('wing', 'bb_wing');
use('turn', 'bb_tail b_scythe e_shove fin_cut fin_arc fin_sweep');
use('draw', 'b_spikes b_volley');
use('pull', 'b_sluice e_drain');
use('wave', 'b_tide b_cloud bb_pool bu_plague b_plague');
use('bell', 'b_chime');
use('flare', 'b_erupt bu_inferno bu_glacier bu_dusk fin_end');
use('call', 'b_howl bu_moon e_wail b_sumGhost b_sumImp b_sumSkel b_sumGob b_sumScorp');
use('cross', 'b_cross b_judge fin_judge bu_tomb b_curse b_charm');
use('brace', 'b_harden b_gloom b_dark');
function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t*t*(3-2*t); }

// 화면 안쪽으로 나가는 기술은 좌우로 몸을 던지지 않는다. 경고의 방향은 그대로 읽는다.
function heading(u, c) {
  var f = u.face < 0 ? -1 : 1;
  if (!c || !c.c || (DS.SKILLS[c.sk] || {}).tg !== 'dir') return f;
  return c.c[0] < u.x ? -1 : c.c[0] >= u.x + (u.fw || 1) ? 1 : 0;
}
// 발을 축으로 고개를 숙이고 힘을 싣는다. 좁은 보스도 두 발을 옆 칸으로 옮기지 않는다.
function body(g, x, y) {
  g.translate(x, y + this.dy);
  g.rotate(this.roll);
  g.transform(this.sx, 0, -this.lean, this.sy, 0, 0);
  g.translate(-x, -y);
}
// 마지막 싸움의 칸 없는 기술은 남은 초를 왕의 판에서 읽는다. 다른 예고의 시간은 엔진이 직접 줄인다.
function left(view, c) {
  if (c.fin && view.sim && view.sim.fin && view.sim.fin.next) {
    var next = view.sim.fin.next(view.sim);
    if (next && next.sk === c.sk && next.cast) return next.t;
  }
  return c.t;
}
DS.bossAction = function (view, v, pose) {
  var u = v.u;
  if (DS.ART !== 'new' || view.calmN || view.lite || view.lowFx || u.dead || u.fake ||
      u.role !== 'boss' || u.side !== 'enemy' || v.dying >= 0 || u.pro) return null;
  var c = u.casting, last = view.lastSk && view.lastSk[u.id], dt = last && (view.time - last.t);
  var release = !c && last && last.sk && dt >= 0 && dt < 0.30;
  var oven = u.type === 'ignar' && u.fw === 4 && u.fh === 2 && DS.oven;
  var hot = oven && u.mhp > 0 && u.hp <= u.mhp * (u.enr && u.enr.th || 0.35);
  if (!hot && !release && !c) return null;
  var act = v.bossPose || (v.bossPose = { body: body });
  act.sx = act.sy = 1; act.dy = act.roll = act.lean = 0; act.pose = pose;
  act.sun = hot ? oven.sun : null;
  act.heat = hot ? 0.76 + 0.18 * Math.sin((view.sim ? view.sim.t : view.time) * 5) : 0;
  if ((!release && !c) || (c && !(c.dur > 0))) return hot ? act : null;

  var sk = c ? c.sk : last.sk, kind = moves[sk] || 'call';
  var face = u.face < 0 ? -1 : 1, d = heading(u, c), rem = c ? left(view, c) : 0;
  var p = c ? Math.max(0, Math.min(1, 1 - rem / c.dur)) : 1;
  var load = ease(p / 0.64), snap = ease((p - 0.78) / 0.22);
  // 0.30초 안에 마무리. 연속으로 새 기술을 쓰면 앞 기술이 동작을 덮지 않는다.
  var k = release ? 1 - ease(dt / 0.30) : 1;
  var big = u.fw > 1 || u.fh > 1, reach = big ? 1 : 1.4;
  var lean = 0, tall = 0, wide = 0, lift = 0, roll = 0, hand = 'cast';
  switch (kind) {
  case 'run': // 뿔을 낮춘 채 뒤로 앉았다가 마지막에 앞으로
    lean = -0.08*load + 0.22*snap; tall = -0.18*load + 0.10*snap; wide = 0.05*load; hand = 'atk'; break;
  case 'breath':
    lean = -0.08*load + 0.19*snap; tall = 0.055*load - 0.10*snap; wide = 0.045*(load-snap);
    if (oven && sk === 'bb_firebreath' && c) {
      // 1.8초 중 마지막 0.3초는 목을 펴고 턱을 내민다.
      hand = rem <= 0.30 ? 'ovenJaw' : p >= 0.45 ? 'ovenFull' : 'ovenDraw';
      lean *= 0.35; tall *= 0.45;
    }
    break;
  case 'raise': // 낙하 기술은 위를 보고, 한 번에 내린다.
    lean = -0.11*load + 0.15*snap; tall = 0.08*load - 0.12*snap; lift = 2.6*(load-snap);
    if (oven && sk === 'bb_meteor' && (c || k > 0.6)) {
      hand = p < 0.37 ? 'ovenWing' : 'ovenSky';
      lean *= 0.35; lift = 0; tall *= 0.5;
    }
    break;
  case 'toss':
    roll = -0.14*load + 0.24*snap; tall = -0.07*load + 0.11*snap; hand = p > 0.88 ? 'atk' : 'cast'; break;
  case 'stomp':
    tall = 0.075*load - 0.23*snap; wide = 0.08*snap; lift = 3.6*(load-snap);
    hand = p > 0.86 ? 'atk' : 'cast'; break;
  case 'dive':
    tall = -0.26*load + 0.12*snap; lean = 0.08*load; wide = 0.11*load; hand = 'atk'; break;
  case 'wing':
    lift = (load-snap)*(3.3 + 1.7*Math.cos(p*12.57)); wide = 0.11*load - 0.17*snap;
    hand = p < 0.32 || (p > 0.52 && p < 0.83) ? 'cast' : 'atk'; break;
  case 'turn':
    lean = -0.15*load + 0.28*snap; wide = -0.14*Math.sin(p*Math.PI); hand = 'atk'; break;
  case 'draw':
    lean = -0.12*(load-snap); wide = 0.09*load - 0.14*snap; hand = 'atk'; break;
  case 'pull':
    lean = 0.14*load - 0.27*snap; tall = -0.11*load + 0.19*snap; hand = p < 0.84 ? 'atk' : 'cast'; break;
  case 'wave':
    roll = -0.10*Math.sin(p*6.28); tall = 0.07*load; lift = 2.2*(load-snap); break;
  case 'bell': // 31화. 네 갈래 반향을 울리기 전 세 번 흔들린다.
    roll = 0.20*Math.sin(p*9.42)*ease(p*5); break;
  case 'flare':
    tall = -0.13*load + 0.22*snap; wide = -0.07*load + 0.16*snap; lift = 2*snap; break;
  case 'cross':
    wide = 0.12*load - 0.15*snap; tall = 0.035*load; hand = p > 0.75 ? 'atk' : 'cast'; break;
  case 'brace':
    wide = 0.13*load; tall = -0.12*load; break;
  default: // 소환과 울음
    lean = -0.09*load; tall = 0.085*load; lift = 1.5*load;
  }
  // 땅울림은 한쪽에 힘을 싣고 친다. 제자리에서 뛰는 대지 분쇄와 구분한다.
  if (sk === 'bb_slam') { roll -= 0.13*(load-snap); lift *= 0.25; }
  if (sk === 'b_cavein') { lean = 0; wide = -0.10*(load-snap); lift = 0; }
  // 격노 비기는 먼저 웅크리고 한 차례 몸을 편다. 같은 보스의 평상시 예고와 다른 첫 박자.
  if (sk.indexOf('bu_') === 0 && c) {
    var crouch = ease(p/0.22) - ease((p-0.22)/0.30);
    tall -= 0.15*crouch; wide += 0.09*crouch; lean -= 0.07*crouch;
    if (p < 0.38) hand = 'atk';
    if (oven && sk === 'bu_inferno') {
      hand = p < 0.38 ? 'ovenFull' : p < 0.77 ? 'ovenSky' : 'ovenJaw';
    }
  }
  act.pose = (p < 0.08 && !oven) || k < 0.14 ? pose : hand;
  act.lean = lean * d * reach * k;
  act.roll = roll * face * k;
  act.dy = -lift * k;
  act.sy += tall * k;
  act.sx += wide * k;
  return act;
};
})();
