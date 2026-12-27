// 손이 먼저, 옷자락은 한 박자 뒤에. 전투의 위인에게만 유한한 자세 이름을 붙인다.
// 시간과 상대의 좌표는 그림 이름에 넣지 않는다. 초상, 도감, 탈것은 원래의 붓을 쓴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.artTools, H = DS.artHumanTools, W = DS.WI;
if (!T || !H || !W) return;
var part = T.part, dot = T.dot, curve = T.curve, line = T.line, ink = '#241c2d', gold = '#f2c563';
var profiles = Object.create(null);
function profile(id) {
  if (profiles[id]) return profiles[id];
  if (!Object.prototype.hasOwnProperty.call(W,id)) return null;
  // 같은 병과도 도구와 복식, 체구에 따라 잡는 높이와 호흡이 다르다.
  var w=W[id], L=w.look || {}, hash=31, i;
  for (i=0;i<id.length;i++) hash=(hash*33+id.charCodeAt(i))>>>0;
  var size=DS.wiBodyOf ? DS.wiBodyOf('x#wi='+id) : 1;
  return (profiles[id]={ id:id, cls:w.cls, bit:hash%3, reach:(hash%13-6)*.22,
    lift:(hash%19-9)*.16, tilt:(hash%23-11)*.008, span:3.1*size+(hash%17)*.089,
    offset:(hash%41)*.071, locks:L.sx==='f' && L.hair && !L.beard,
    style: w.cls==='inf'||w.cls==='pike'||w.cls==='cav' ? 'scale' :
      w.cls==='arc'||w.cls==='fly' ? 'feather' : w.cls==='mag'||w.cls==='mon'||w.cls==='sha' ? 'silk' : 'sash' });
}
// 적이 가까워진 순간만 손을 들어 올린다. 실제 대상 선택이나 난수, 전투 시계에는 쓰지 않는다.
function ready(v,t,view) {
  var sim=view.sim, u=v.u;
  if (!u || !sim || !sim.units || !u.rng || u.dead || u.busy>0 || sim.result) return false;
  var cost=sim.atkCost ? sim.atkCost(u) : 40;
  if (u.gauge<cost-5) return false;
  if (v.actCheck<=t && t-v.actCheck<.16) return v.actNear;
  v.actCheck=t;
  for (var i=0;i<sim.units.length;i++) {
    var f=sim.units[i];
    if (!f || f.dead || f.side===u.side || f.side==='neutral') continue;
    var d=Math.abs(f.x-u.x)+Math.abs(f.y-u.y);
    if (d>=u.rng[0] && d<=u.rng[1]+1) return (v.actNear=true);
  }
  return (v.actNear=false);
}
DS.heroActName = function(name,v,t,pose,step,view) {
  if (DS.ART!=='new' || typeof name!=='string' || name.indexOf('wi=')<0 || !v || !view) return name;
  if (v.actBase!==name) {
    var m=/(?:#|,)wi=([^,]+)/.exec(name);
    v.actBase=name; v.actHero=m && profile(m[1]);
  }
  var p=v.actHero, a='still', r=v.react;
  if (!p) return name;
  if (view.calmN || view.lite || view.lowFx) return name.indexOf('wa=1')>=0 ? name+',act=still' : name;
  if (r && r.at<=t && t-r.at<.23 && (r.kind==='block'||r.kind==='break'||r.kind==='crit')) a=r.kind;
  else if (pose==='hit') a='hurt';
  else if (DS.ultMotion && view.scenes && view.scenes.length && (a=DS.ultMotion.hand(view,v))) return name+',act='+a;
  else if (v.lunge) a=v.lunge.t<.24?'draw':v.lunge.t<.7?'strike':'trail';
  else if (pose==='cast' && v.cast) a=v.cast.t<.33?'chant':'spell';
  else if (step) a=step===1?'stride':'pass';
  else if (ready(v,t,view)) a='aim';
  else {
    // 한 차례의 동작은 손을 들고, 멈추고, 놓는 세 장. 사람마다 시작과 길이가 다르다.
    var q=((t+p.offset)%p.span)/p.span;
    a=q<.045?'blink':q<.12?'lift':q<.23?'hold':q<.31?'lower':q<.56?'rest':q<.8?'wind':'rest';
  }
  return name+',act='+a;
};
// 손 위치 x,y와 손목 각도의 차이. 고유 소품을 든 손과 무기 빛의 기준도 함께 옮긴다.
var grips={
  inf:[[47,38,-.24],[46,44,.29],[43,39,-.15]],
  pike:[[46,44,.23],[48,46,-.02],[43,45,.29]],
  cav:[[46,45,.21],[49,44,.11],[45,42,-.08]],
  fly:[[46,40,.22],[48,43,-.05],[44,46,.3]],
  mar:[[47,46,.26],[47,43,.12],[44,45,-.03]],
  arc:[[48,41,-.2],[45,44,.28],[47,44,.18]],
  cle:[[40,37,-.28],[45,40,.28],[42,36,.14]],
  mon:[[46,39,.21],[44,41,-.07],[45,37,.07]],
  mag:[[46,39,-.1],[48,44,.19],[45,42,.24]],
  sha:[[43,42,.29],[46,40,-.12],[48,41,.18]]
};
var draw={inf:[46,34,-.91],pike:[41,43,-.66],cav:[45,39,-.86],fly:[46,37,-.79],
  mar:[45,38,-.81],arc:[48,38,-.10],cle:[39,41,-.4],mon:[44,37,-.79],mag:[44,37,-.88],sha:[43,40,-.77]};
DS.heroActSpec=function(S,a) {
  var p=profile(S.wi);
  if (!p || S.age==='child') return null;
  var A={code:a, p:p, turn:0, lean:0, nod:0, eye:1, look:0, wind:0, hair:0};
  if (a==='still') return A;
  var g=(grips[p.cls] || grips.inf)[p.bit], q=a==='hold'?1:a==='lift'? .52:a==='lower'? .42:0;
  var guard=p.cls==='pike'||p.cls==='cav'||p.cls==='fly', caster=p.style==='silk';
  var pose, move=a==='stride'||a==='pass';
  if (q) {
    pose=[44.5+(g[0]-44.5+p.reach)*q,47.5+(g[1]-47.5+p.lift)*q,(g[2]+p.tilt)*q];
    A.lean=(caster?-.053:.046)*q; A.nod=(p.bit===0?-.15:.105)*q+p.tilt*q;
    A.look=(p.bit===2?-.9:.45)*q; A.eye=1-q*(caster? .29:.16);
    A.wind=a==='lower'?1:a==='hold'? .48:-.38; A.hair=a==='lift'? .8:-.55;
  } else if (a==='wind'||a==='rest'||a==='blink') {
    var up=a==='wind';
    pose=[44.5+p.reach,46.5+p.lift+(up?-.85:.6),p.tilt+(up? .048:-.028)];
    A.nod=(up?-.042:.032)+p.tilt*.5;
    A.wind=up? .69:.04; A.hair=up? .37:-.07;
    if (a==='blink') A.mood='cast';
  } else if (move) {
    var front=a==='stride';
    pose=[front?47:42,front?44:47,front? .16:-.07]; A.lean=.068; A.nod=front?-.083:-.036;
    A.wind=front?1.24:.7; A.hair=front? .65:1.2;
  } else if (a==='draw'||a==='aim') {
    pose=(draw[p.cls]||draw.inf).slice();
    if (a==='aim') pose[2]=guard? .24:p.cls==='inf'?-.19:.08;
    A.lean=a==='draw'?-.18:-.042; A.nod=.085; A.wind=-.45; A.hair=-.48; A.eye=.69; A.look=.6;
    A.mood='focus';
  } else if (a==='strike'||a==='trail') {
    var peak=a==='strike';
    pose=peak?[p.cls==='cle'?53:49,guard?41:40,guard?-.13:.06]:[47,46,guard? .49:.72];
    A.lean=peak? .036:.054; A.nod=peak?-.075:.02; A.eye=peak? .77:.87;
    A.wind=peak? .65:1.48; A.hair=peak?1.35:.42;
  } else if (a==='chant'||a==='spell') {
    var release=a==='spell';
    pose=release?[46,34,.23]:[42,42,-.06];
    A.lean=release? .05:-.054; A.nod=release?-.086:.14;
    A.wind=release?1.12:-.26; A.hair=release? .8:-.35;
    if (release) { A.mood='focus'; A.look=.45; A.eye=.81; }
  } else if (a==='block') {
    pose=[46,35,.7]; A.lean=.085; A.nod=.12; A.mood='focus'; A.eye=.66; A.wind=.9; A.hair=-.7;
  } else if (a==='break') {
    pose=[42,51,1.34]; A.nod=.19; A.wind=-.68; A.hair=-.85;
  } else if (a==='crit'||a==='hurt') {
    pose=a==='crit'?[38,36,-.22]:[43,45,.08]; A.nod=-.08; A.wind=-.76; A.hair=-1;
  } else return null;
  A.hand=[pose[0],pose[1]]; A.turn=pose[2];
  if (q) {
    // 손에 든 물건의 쓰임이 보이는 사이 동작. 전용 그림은 그 사람의 붓을 그대로 쓴다.
    if (p.id==='sejong') {
      A.hand=[44-q*2,47-6*q]; A.turn=-.27*q; A.nod=.18*q; A.look=-.55*q;
      A.page=S.wa ? a : '';
    } else if (p.id==='zhugeliang') {
      A.hand=[46,44-q*4]; A.turn=a==='lift'?-.24:a==='hold'? .32:-.14;
      A.nod=-q*.1; A.wind=1.1*q;
    } else if (p.id==='kimyusin') {
      A.hand=[45+q*1.6,47-6*q]; A.turn=-.23*q; A.look=.7*q; A.nod=-.11*q;
    } else if (p.id==='jeanne') {
      A.hand=[46,47-9*q]; A.turn=-.3*q; A.nod=.12*q; if(a==='hold') A.mood='cast';
    } else if (p.id==='musashi') {
      A.hand=[45,46-5*q]; A.turn=.57*q; A.eye=.72; A.lean=.06*q;
    } else if (p.id==='gwanggaeto') {
      A.hand=[46,46-q*2]; A.turn=.13*q; A.lean=-.055*q; A.nod=.15*q; A.wind=.97*q;
    } else if (p.id==='yisunsin') {
      A.hand=[45+q*4,46-q*4]; A.turn=.19*q; A.lean=.055*q; A.nod=-.18*q;
    } else if (p.id==='davinci') {
      A.hand=[46,47-4*q]; A.turn=.23*q; A.nod=-.19*q; A.look=-.72*q;
    }
  }
  if (p.id==='guanyu') {
    // 수염을 쓸어내리는 손이 턱 아래로 내려올 때까지 언월도 끝은 땅에 붙인다.
    A.own=true; A.beard=true;
    if (q || a==='blink' || a==='wind' || a==='rest') {
      A.hand=[46.5,45.7]; A.turn=-.06; A.lean=0; A.nod=q*.095;
      if (q) A.free=a==='lift'?[32,37]:a==='hold'?[35,44]:[32,50];
    }
    // 언월도를 화면 쪽으로 내리친다. 칼날이 칸을 벗어나기 전에 자루의 깊이를 줄인다.
    if (a==='aim') { A.turn=.22; A.hand=[43,44]; A.pole=[.07,.85]; }
    if (a==='strike') { A.turn=-.65; A.hand=[41,45]; A.pole=[1.25,.46]; }
    if (a==='trail') { A.turn=.23; A.hand=[43,46]; A.pole=[.07,.71]; }
    if (a==='draw') { A.turn=-1.07; A.hand=[46,44]; }
  }
  if (p.id==='jumong') {
    A.own=true; A.bow=true;
    var pull=a==='draw'||a==='aim'||a==='chant', loose=a==='strike'||a==='spell';
    A.hand=pull?[50,34]:loose?[51,35]:[43+q*3,44-q*5];
    A.angle=pull||loose?0:a==='trail'? .24:.96-.68*q;
    A.tension=pull?16:loose?2.2:4+q*3;
    A.release=loose||a==='trail';
    if (pull || loose) {
      A.free=pull?[A.hand[0]-A.tension,34]:[24.6,34.2];
      A.lean=pull?(a==='draw'?-.12:0):a==='strike'?-.12:.05;
      A.mood='focus'; A.eye=.72; A.look=.5;
    }
  }
  return A;
};
function plate(g,p,c) {
  part(g,function(ctx){ T.poly(ctx,p); },c,{sd:.94,hl:.52,ln:.67});
}
function pivot(g,x,y,a) { g.translate(x,y); g.rotate(a); g.translate(-x,-y); }
// 허리에 묶은 천. 어깨에서 가장 먼 두 갈래의 끝은 다른 위상으로 따라간다.
// 기수의 옷은 안장 윗선에서 끝낸다.
DS.heroDrape=function(g,S) {
  var A=S.act, f=A.wind, p=A.p, c=S.C('a'), trim=S.wa?gold:T.lt(S.C('b'),.23);
  var tail=S.ride?0:p.style==='silk'?8:4;
  var x=11-f*5.2, y=48+tail-f*6, hue=S.C('q');
  if (S.wa || p.style==='sash' || p.style==='silk') {
    part(g,function(ctx){
      ctx.moveTo(30,38); ctx.quadraticCurveTo(21,39,x-3,y+3);
      ctx.lineTo(x+4,y+2); ctx.quadraticCurveTo(20,47,31,44); ctx.closePath();
    },T.sh1(hue),{sd:1.3,hl:.4,ln:.7});
    curve(g,26,40,19,42,x+.4,y+1,trim,1);
  }
  if (S.wa) {
    var h=39-f*4+A.hair*2;
    // 갑옷은 겹판, 궁수와 날개는 깃, 법복은 금실로 감싼 넓은 소매.
    if (p.style==='scale') {
      plate(g,[31,36,18,33,9-f*3,35,14,40,12,42,23,44,30,41],T.sh1(c));
      line(g,[11-f*3,35.5,19,35,25,38],trim,1.6);
    } else if (p.style==='feather') {
      for(var i=0;i<3;i++) {
        var tipX=6+i*2.2-f*2, tipY=h-8+i*5;
        plate(g,[25,39,tipX+4,tipY,tipX,tipY-.5,tipX+4,tipY+4.4,23,43],i===1?trim:T.lt(hue,.42));
        line(g,[20,39,tipX+4,tipY+2],T.sh1(hue),.72);
      }
    } else {
      plate(g,[27,37,14,h-4,x-2,h+4,x-2,y,21,49,28,44],p.style==='sash'?hue:c);
      line(g,[15,h-2,x,h+4,x,y-2,19,48],trim,1.35);
    }
  }
  pivot(g,25,38,f*.19);
};
DS.heroLocks=function(g,S) {
  var A=S.act, f=A.hair;
  if (A.p.locks && S.head!=='helm' && S.head!=='plume' && S.head!=='mask') {
    var c=S.age==='elder'?T.mute('#e6e2da'):S.C('h');
    var tx=14-f*5, ty=41-f*4;
    part(g,function(ctx) {
      ctx.moveTo(23,14); ctx.bezierCurveTo(12,20,19-f*4,34,tx-1,ty);
      ctx.quadraticCurveTo(tx+6,ty-1,23,31); ctx.lineTo(27,19); ctx.closePath();
    },T.sh1(c),{sd:1.5,hl:.63,ln:.7});
    curve(g,19,22,18-f*2,34,tx+1,ty-2,T.lt(c,.23),.67);
  }
  // 머리 앞판에 가려지는 뒷머리와 띠도 목 뒤를 축으로 흔든다.
  pivot(g,22,19,f*.14);
};
DS.heroCollar=function(g,S) {
  var A=S.act, c=S.C('a'), hi=T.lt(c,.4), f=A.wind;
  if (!S.wa) {
    curve(g,19,37.7-f,23,38,27,40,hi,1.1);
    return;
  }
  var silk=A.p.style==='silk', scale=A.p.style==='scale';
  var y=33-f*1.8, x=scale?12:14;
  plate(g,[30,38,19,35,x,y,16,41,14.5,43,23,45,28,42],silk?T.lt(c,.49):T.sh1(c));
  line(g,[x+.8,y+1,19,39,26,41.5],gold,1.4);
  line(g,[16.6,42,22,43.3,25,42.6],silk?T.sh2(c):hi,.91);
  if (scale) plate(g,[17,44,24,45,23,48,16,46],S.C('b'));
  dot(g,22.7,40.3,1.8,ink);dot(g,22.7,40.3,1.34,gold);dot(g,22.5,39.9,.6,'#fffbe2');
};
// 관우의 귀밑은 고정한다. 턱을 떠나는 세 가닥과 콧수염은 같은 원화의 선을 따른다.
DS.heroBeard=function(g,S,face,hc) {
  var A=S.act, c=A.code, sweep=c==='strike'?-.57:c==='trail'?-.39:c==='aim'?-.2:
    c==='lower'?-.24:c==='hold'?-.09:c==='draw'? .19:-.13*A.hair;
  g.save(); g.translate(35,30); g.transform(1,0,sweep,1-Math.abs(sweep)*.35,0,0); g.translate(-35,-30);
  if (face) face(g,S,hc);
  curve(g,31.5,36,32,44,36,S.wa?54:52,T.lt(T.mute(hc),.23),.85);
  g.restore();
};
// 64칸 원화 위의 뿔활. 한쪽 끝에서 깍지 손까지, 다시 반대 끝까지 시위를 한 줄로 잇는다.
// 활이 당겨지는 만큼 양쪽 고자가 뒤로 오고 화살촉도 물러간다.
function hornBow(g,S,A) {
  var d=A.tension, x=-3.4-Math.max(0,d-4)*.38, y=19-(d-4)*.16;
  var c=S.wa?gold:'#a76537';
  line(g,[x,-y,-d,0,x,y],ink,1.38);
  line(g,[x,-y,-d,0,x,y],'#fff5d0',.66);
  for (var i=-1;i<=1;i+=2) {
    curve(g,0,i,7,i*8,x-2,i*(y-3),ink,3.4);
    curve(g,0,i,7,i*8,x-2,i*(y-3),c,1.86);
    line(g,[x-2,i*(y-3),x,i*y],ink,2.95);
    line(g,[x-2,i*(y-3),x,i*y],'#f4daad',1.56);
    line(g,[1,i*4,2.3,i*6],gold,1.5);
  }
  line(g,[0,-2.6,0,2.6],'#432d23',2.8);
  if (!A.release) {
    var end=16-d*.53;
    for (var n=S.wa?-1:0;n<=(S.wa?1:0);n++) {
      g.save(); g.translate(-d,0); g.rotate(n*.18);
      line(g,[0,0,end+d-2,0],ink,1.8); line(g,[0,0,end+d-2,0],S.wa?'#ffda63':'#ebbb79',1);
      plate(g,[end+d-3.8,-1.5,end+d,.1,end+d-3.8,1.6],S.wa?'#fff4b9':'#dae8ee');
      line(g,[.7,0,-1,-1.7,.7,0,-1,1.6],S.wa?gold:'#ab3b35',1.2);
      g.restore();
    }
  }
  if (!S.maskOnly) part(g,H.circ(0,0,2.2),S.C('s'),{sd:.7,ln:.78});
}
DS.heroProp=function(g,S,prop,hand) {
  var A=S.act;
  if (A.bow) { g.translate(hand[0],hand[1]); g.rotate(A.angle); hornBow(g,S,A); return; }
  pivot(g,hand[0],hand[1],A.turn);
  if (A.pole) {
    g.translate(hand[0],hand[1]); g.rotate(A.pole[0]);
    g.scale(1,A.pole[1]); g.rotate(-A.pole[0]); g.translate(-hand[0],-hand[1]);
  }
  if (prop) prop(g,S,hand);
  if (A.pole && !S.maskOnly) part(g,H.circ(hand[0],hand[1],2.45),'#705140',{sd:.72,ln:.7});
  if (A.page) {
    // 책에서 오른쪽 장이 들렸다가 접힌 등에 서고, 왼쪽으로 넘어간다.
    g.translate(hand[0],hand[1]);
    var x=A.page==='lift'?5:A.page==='hold'?1:-5;
    plate(g,[0,2.7,x,0,x,-6.7,0,-3.8],x>2?'#fffae0':'#edd9ae');
    line(g,[.3,2.2,.3,-3.6],'#825c3a',.54);
  }
};
DS.heroFreeArm=function(g,S) {
  var A=S.act, to=A.free, x=to[0], y=to[1], c=S.C('a'), skin=S.C('s');
  var elbow=A.beard?[23,45.5]:[19.8,39.4];
  part(g,H.cap(24,39,elbow[0],elbow[1],2.6),c,{sd:.9});
  part(g,H.cap(elbow[0],elbow[1],x,y,2.25),T.sh1(c),{sd:.86});
  line(g,[elbow[0],elbow[1]-.8,x,y-.8],T.lt(c,.26),.7);
  part(g,H.circ(x,y,2.5),skin,{sd:.9,ln:.8});
  if (A.beard) {
    curve(g,x-1,y-.3,x+1.4,y-1.3,x+3.1,y-1.2,skin,1.4);
    curve(g,x-.2,y+.3,x+1.1,y-.2,x+2.1,y+.25,T.sh1(skin),.7);
  } else dot(g,x+.28,y,.92,S.wa?gold:'#8a5230');
};
})();
