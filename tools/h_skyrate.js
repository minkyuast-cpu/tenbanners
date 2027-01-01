// node tools/h_skyrate.js [반복 횟수=1]. 한 묶음에 같은 상대 90판, 다른 상대 90판.
// SKY_GUARD=0 이면 양쪽 보호를 끈 비교판, SKY_DETAIL=1 이면 판별 결과도 남긴다.
// SKY_BASE_ONLY=1 이면 1.5배 공격과 100배 체력만 잰다. 방어와 마방은 모든 판에서 1.5배.
// SKY_STEP=1 이면 전용 무공 예고 0.3초 후 비키기 길이 있을 때 전장의 이동 명령을 한 번 내린다.
// SKY_15=1 이면 실제 초대와 +15 후계자를 같은 시드에서 비교한다. SKY_ONLY=first 또는 heir로 분리할 수 있다.
// SKY_MIX=1 이면 매 대진마다 두 사람의 초월 조합도 골고루 바꾼다.
// 시험용 시뮬레이션의 천마만 조정한다. 저장과 전당 문서를 열지 않는다.
'use strict';
var A = require('node:assert/strict'), D = require('./load')(), F = D.skyField;
var z = D.zoneBase('starfall'), saved = F.guard, repeat = Number(process.argv[2] || 1);
var cls = ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha'];
A.ok(!D.skyWorld.ready() && Number.isInteger(repeat) && repeat>0);
var guarded = process.env.SKY_GUARD !== '0', missed = [];
if (guarded) A.equal(typeof saved,'function');
function copy(x) { return JSON.parse(JSON.stringify(x)); }
function make(c,i,e,round) {
  var s = D.newSave('별빛',c), ch = s.chars[s.hero], w = D.wiStartPool(c)[0];
  D.wiStart(s,c,function () { return 0; },w.id);
  var p = ch.ps, team = [c,cls[(i+1)%10],cls[(i+2)%10]];
  if (round) {
    var keys=Object.keys(D.ASC).filter(function(k) { return k.split('+').indexOf(c)>=0; });
    team=keys[(round*13+i*5)%keys.length].split('+');
  }
  p.t = 'keen'; p.g = 5; p.tm = [0,0,0,0,0,0]; p.wa = 1; p.ul='w_'+w.id+'_x';
  ch.L = p.L = 110; ch.tz = p.tz = 1; ch.tk = p.tk = D.ascKey(team);
  ch.asU = p.asU = team.map(function (k) { return 'w_'+D.wiStartPool(k)[0].id+'_x'; });
  D.stdGear(ch,11);
  if (e) { ch.w+='+'+e; ch.a+='+'+e; A.equal(D.gear(ch.w).enh,e); A.equal(D.gear(ch.a).enh,e); }
  var u = D.partySpecs(s)[0], h = D.skySnap(s,{},u);
  A.ok(h && h.tk && h.L===110 && h.wa && h.wi===w.id);
  return {s:s,u:u,h:h};
}
var kits = {};
function lineup(e,r) {
  var key=e+':'+(r||0);
  if (kits[key]) return kits[key];
  return kits[key] = cls.map(function (c,i) { return make(c,i,e,r); });
}
var hud;
if (process.env.SKY_STEP==='1') {
  hud = Object.assign({},D,{G:{zone:z}, ui:{},View:function(){}});
  require('node:vm').runInNewContext(require('node:fs').readFileSync(require.resolve('../src/sidestep.js'),'utf8'),{DS:hud,document:{}});
}
function one(player,defender,seed,atk,hp) {
  var sim = new D.Sim({mode:'zone',map:z.rows,seed:seed,inv:{}});
  var s = player.s, a = copy(player.u), h = defender && defender.h;
  a.x=70; a.y=21; a.auto=true;
  var u = sim.add(a); sim.leader = sim.heroId = u.id; sim.hunt = false;      // 천마를 직접 짚을 때 skyMarch가 사냥을 끈다.
  D.trioArm(sim,s);
  // 봇용 진입으로 일반 들판의 난수도 고정한다. 천마는 로컬 기록으로만 만난다.
  s.skyLocal=h ? {era:2,gen:2,kills:0,hero:h} : null; D.fieldEnter(sim,z,s,{bot:true}); F.enter(sim,s);
  var sky = sim.sky, b = sky.u;
  A.equal(D.fpDist(b,u),7); A.ok(!sky.remote && F.start(sim) && sky.engaged);
  if (h) {
    A.equal(b.mhp,h.hp*100); A.equal(b.hpK,100);
    ['atk','mag','def','res'].forEach(function (k) { A.equal(b[k],Math.round(h[k]*1.5)); });
    if (hp!==100) { b.mhp=b.hp=hp*h.hp; b.hpK=hp; }
    if (atk!==1.5) { b.atk=Math.round(h.atk*atk); b.mag=Math.round(h.mag*atk); }
  } else { A.ok(!b.skyHero); A.equal(b.mhp,310000); }
  var peak=0, before=0, killer='', skill='', emit=sim.emit, hurt=sim.hurt;
  sim.hurt=function (v,d,src,o) {
    var was = skill;
    skill = o && o.skill || o && o.type || '';
    try { return hurt.apply(this,arguments); } finally { skill=was; }
  };
  // hit에는 방어와 보호막 뒤의 값이 실린다. 남은 체력을 넘긴 몫도 포함한다.
  sim.emit=function (e) {
    if (e.t==='hit' && e.id===u.id) {
      peak=Math.max(peak,e.v); before=(u.hp+e.v)/u.mhp; killer=skill;
    }
    return emit.call(this,e);
  };
  if (hud) { hud.G.sim=sim; hud.G.sel=u.id; }
  var warning=false, prev=1, n=0, moved=null, gaps=0, lastGap=0;
  while (n<2400 && sky.engaged && !sim.result && !u.dead && !b.dead) {
    var c=b.casting;
    if (hud && c && c!==moved && D.SKILLS[c.sk].sky && c.dur-c.t>=.3) {
      var p=hud.sidePlan(sim,u);
      if (p) {
        var order={t:'move',x:p.x,y:p.y,path:p.path.slice(),evade:true};
        if (p.focus) order.followHit=p.focus;
        sim.setOrder(u.id,order); moved=c;
      }
    }
    n++; prev=u.hp/u.mhp; sim.tick(.05);
    if (b.skyOpen>lastGap) { lastGap=b.skyOpen; gaps++; }
    if (sky.ask) { warning=true; sky.ask=false; }      // 계속 싸우기를 누른다.
    sim.ev.length=0;
  }
  var out={seed:seed,cls:u.cls,other:h ? h.cls : "first",atk:atk,hp:hp,w:player.h.w,otherW:h ? h.w : "",
    win:b.dead && !b.fled && !u.dead ? 1:0,loss:u.dead ? 1:0,
    withdrawn:b.fled && !u.dead ? 1:0,gaps:gaps,time:n*.05,peak:peak,ratio:peak/u.mhp,warn:warning?1:0,skip:u.dead && !warning && prev>.3 ? 1:0,
    direct:u.dead && !warning && before>.3 ? 1:0,full:u.dead && !warning && prev>=1 ? 1:0,
    still:Math.max(0,b.hp/b.mhp),cause:killer};
  if (guarded) {
    if (!hud) { A.equal(gaps,0); A.equal(out.win,0); }
    if (out.win) A.ok(gaps>0 && b.skyOpen>sim.t-.05);
    if (process.env.SKY_15==='1') A.ok(out.win || out.loss || out.withdrawn,JSON.stringify(out));
    if (u.dead && !warning) missed.push(out);
    A.ok(out.ratio<=.35,JSON.stringify(out));
  }
  if (process.env.SKY_DETAIL==='1') console.log(JSON.stringify(out));
  return out;
}
function stats(list) {
  function total(k) { return list.reduce(function (t,x) { return t+x[k]; },0); }
  function quantile(k,p) {
    var values = list.map(function (x) { return x[k]; }).sort(function (a,b) { return a-b; });
    return values[Math.ceil(values.length*p)-1];
  }
  var n=list.length, w=total('win'), l=total('loss');
  return [n,w,l,n-w-l-total('withdrawn'),(100*w/n).toFixed(1), (total('time')/n).toFixed(2),quantile('time',.5).toFixed(2),
    quantile('time',.9).toFixed(2),Math.round(100*quantile('ratio',.5)),Math.round(100*quantile('ratio',.9)),
    Math.round(100*quantile('ratio',1)),quantile('peak',1),total('warn'),total('skip'),total('direct'),total('full'),
    Math.round(100*quantile('still',.5)),total('gaps'),total('withdrawn')].join(' ');
}
function series(atk,hp,us,them) {
  var first=[], mirror=[], cross=[], mixed=process.env.SKY_MIX==='1', only=process.env.SKY_ONLY;
  for (var i=0; i<10; i++) for (var r=0; r<repeat; r++) for (var j=1; j<10; j++) {
    var seed=100003+r*9721+i*101+j*431, round=mixed ? j+9*r : 0;
    var a=lineup(us,round), b=lineup(them,round);
    if (us===15 && only!=='heir') first.push(one(a[i],null,seed,1,1));
    if (us===15 && only==='first') continue;
    mirror.push(one(a[i],b[i],seed,atk,hp));
    cross.push(one(a[i],b[(i+j)%10],seed,atk,hp));
  }
  if (first.length) console.log(us+'/first',1,310000,'first',stats(first));
  if (mirror.length) [[mirror,'same'],[cross,'other'],[mirror.concat(cross),'all']].forEach(function (q) {
    console.log(us+'/'+them,atk,hp,q[1],stats(q[0]));
  });
}
try {
  if (!guarded) F.guard=function (sim,u,dmg) { return dmg; };
  console.log('guard='+(guarded?'on':'off')+' L110/110');
  console.log('gear atk hp matchup n wins losses unfinished win% mean_s median_s p90_s peak50% peak90% peakMax% peakMaxHP warned noPromptOver30 lastHitOver30 fullToZero bossHPmedian% gaps withdrawn');
  var pairs = [[1.5,100],[1.5,20],[1,20],[1.5,10],[1.5,30],[1,10],[1,30]];
  if (process.env.SKY_BASE_ONLY==='1') pairs = pairs.slice(0,1);
  if (process.env.SKY_15==='1') {
    A.ok([undefined,'','all','heir','first'].includes(process.env.SKY_ONLY));
    series(1.5,100,15,15);
  }
  else pairs.forEach(function (pair) {
    series(pair[0],pair[1],0,0);
    series(pair[0],pair[1],11,11);
    series(pair[0],pair[1],11,0);
  });
  if (guarded) A.equal(missed.length,0,'퇴각을 묻기 전 사망 '+missed.length+'판 '+JSON.stringify(missed[0]));
} finally { F.guard=saved; }
