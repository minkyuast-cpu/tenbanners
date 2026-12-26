// 각성 필살기의 끝동작. 기술이 골라 둔 칸과 사람만 읽는다. 전투 난수, 명령, 피해 횟수는 그대로 둔다.
(function () {
'use strict';
var D=globalThis.DS, X=D.skfx;
var kinds={
  slash:'cut', charge:'turn', thrust:'lance', quake:'stone', meteor:'star', dive:'wing',
  arrow:'arrow', mark:'arrow', arrowRain:'volley', water:'wave', fist:'palm', chi:'bell',
  heal:'flower', ward:'shield', holy:'sword', thunder:'bolt', fire:'fire', dark:'moon',
  poison:'fang', frost:'ice', brace:'shield', buffGold:'shield'
};
var names={
  cut:'두 칼을 포개 크게 가르기', turn:'지나온 길을 거꾸로 베기', lance:'창끝을 모아 꿰뚫기',
  stone:'발밑에서 솟아나는 바위', star:'별을 잇고 큰 별 떨어뜨리기', wing:'날개를 접어 내리찍기',
  arrow:'화살을 가르는 빛살', volley:'하늘을 덮는 화살비', wave:'물결을 말아 덮치기',
  palm:'주먹을 펴서 장풍 날리기', bell:'겹겹이 퍼지는 종소리', flower:'빛의 꽃 피우기',
  shield:'방패를 맞물려 감싸기', sword:'빛의 검 내려꽂기', bolt:'갈라져 떨어지는 번개',
  fire:'불붙은 운석 떨어뜨리기', moon:'두 초승달로 가두기', fang:'위아래로 맞물리는 독니',
  ice:'얼음 기둥 깨뜨리기', type:'흩어진 글자를 모아 도장 찍기', apple:'큰 사과를 떨어뜨려 쪼개기'
};
function key(s) {
  if (!s || !s.wa || !s.wi || !s.ult) return '';
  if (D.awakeScore && D.awakeScore[s.wi]) return 'move_'+D.awakeScore[s.wi].path;
  if (s.wi==='sejong') return 'type';
  if (s.wi==='newton') return 'apple';
  if (s.wi==='seongdol') return 'shield';
  if (s.ride) return 'turn';
  if (s.fx==='dive' && s.eff.some(function(e){return e.s==='burn';})) return 'fire';
  if (s.fx==='holy' && s.eff.some(function(e){return e.t==='heal';})) return 'flower';
  return kinds[s.fx] || 'star';
}
var tactics={save:'동료를 감싸는 날개',turn:'꺾인 길을 되짚는 빛',net:'네 방향에서 날을 모으기',split:'양옆으로 가르는 칼날',bait:'물러선 길에 불길 남기기'};
D.awakeMotion=function (s) {
  var k=key(s);
  if (!k) return '';
  // 전용 연출에서 끝동작을 새로 짰으면 그 설명을 먼저 쓴다.
  var fx=D.SKFX && D.SKFX[D.wiUlt(s.wi,true)];
  if (fx && fx.own) {
    if (typeof fx.motion==='string' && fx.motion) return fx.motion;
    if (s.wi==='jumong') return '큰 활로 한 줄을 꿰뚫기';
    if (s.wi==='yisunsin') return '거북선 포격에 밀려오는 파도';
    if (s.eff.some(function(e){return e.t==='knock' && e.row;})) return '뒤에 선 적까지 줄줄이 밀기';
  }
  var move=D.awakeScore && D.awakeScore[s.wi];
  if (move) return move.text+(s.ride && tactics[s.ride] ? ' · '+D.rideBook[s.ride].name : '');
  if (s.ride && tactics[s.ride]) return D.rideBook[s.ride].name+' 때 '+tactics[s.ride];
  if (k==='cut' && s.wi!=='musashi') return '엇갈린 빛을 모아 크게 가르기';
  return names[k];
};
if (!X || !X.Ctx) return;

// 예고된 운석은 예고가 끝날 때, 별과 사과는 마지막 박자에 착지한다. 중간에 끊기면 낙하도 취소한다.
function falling(k) { return k==='fire' || k==='star' || k==='apple'; }
function piece(c,k,wind) {
  var move=D.awakeScore && D.awakeScore[c.S.wi];
  var x=c.cx, y=c.cy, a=c.ang, s=c.S, home=k==='shield' || k==='flower' || k==='bell';
  if (home || s.tg==='self') { x=c.ux; y=c.uy; }
  // 직선의 끝은 실제로 닿은 가장 먼 적, 한 사람을 겨눴으면 그 사람의 화면 자리.
  var line=s.tg==='dir', many=s.tg==='multi', far=-1, hits=[];
  if (!home && (line || many || s.tg==='enemy')) {
    c.hits(function (tx,ty) {
      var d=(tx-c.ux)*(tx-c.ux)+(ty-c.uy)*(ty-c.uy);
      if (d>far) { far=d; x=tx; y=ty; }
      hits.push([tx,ty]);
    });
    if (far>0) a=Math.atan2(y-c.uy,x-c.ux);
  }
  if (!c.vis(x,y)) return null;
  var ox=(c.ux-x)*16, oy=(c.uy-y)*16;
  var p=c.fx('aw_motion',{x:x,y:y,form:k,wind:wind,dur:wind+(falling(k) ? .43 : .65),
    ax:ox,ay:oy,angle:a,sign:Math.cos(a)<-.01 ? -1 : 1,still:c.calm,light:c.lite,
    links:many && hits.length>1 ? hits.slice(0,3) : null});
  if (s.ride || (move && move.path==='lamp')) c.awPiece=p;
  if (p && move) X.cadenceSetup(c,p,move);
  if (!p || c.calm || !c.v) return p;
  // 다른 기술을 쓰거나 자리를 떠난 뒤에는 몸짓을 덧씌우지 않는다.
  function ready() {
    return c.V.skLast[c.u.id]===c && c.V.vu[c.u.id]===c.v && !c.u.dead && c.v.dying<0 && !c.V.calmN;
  }
  var swing=k==='cut'||k==='lance'||k==='turn'||k==='palm'||k==='wing'||k==='arrow';
  if (move) {
    X.cadencePose(c,p,ready);
  } else if (!wind) {
    c.at(.13,function () {
      if (ready() && p.form===k) c.pose(swing ? (k==='wing'?'hop':'back') : 'rise',.29,swing?4:2,Math.cos(a),Math.sin(a));
    });
    if (swing) c.at(.31,function () {
      if (ready() && p.form===k) c.lunge(Math.cos(a),Math.sin(a));
    });
  }
  return p;
}
X.awakeStart=function (c) {
  var k=key(c.S), t=c.e.dur;
  if (falling(k) && c.qid && t>=.32) {
    var wind=Math.min(.56,t);
    c.awDrop=piece(c,k,wind);
    if (c.awDrop) c.awDrop.t=wind-t;
  }
};
X.awakeEnd=function (c,cancel) {
  var p=c.awDrop, k=key(c.S);
  if (!k || c.awDone) return;
  c.awDone=true;
  if (cancel) { if (p) p.t=p.dur=0; return; }
  if (p) { p.t=p.wind; return; }
  piece(c,k,falling(k) ? .35 : 0);
};

// 아래는 한 번에 그림 조각 하나. 점과 가로줄만 써서 작은 화면에서도 윤곽이 또렷하다.
var W='#fffbea', N='#271733', Y='#ffce58', R='#fc6039', B='#68eaff', P='#c595ff',
  PI=Math.PI, sin=Math.sin, cos=Math.cos, round=Math.round, max=Math.max, min=Math.min;
function sat(x) {return max(0,min(1,x));}
function box(g,x,y,w,h,c) {g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h));}
function dot(g,x,y,w,c) {box(g,x-w/2,y-w/2,w,w,c);}
function glint(g,x,y,r,c) {
  box(g,x-r,y,2*r+1,1,c);box(g,x,y-r,1,2*r+1,c);dot(g,x,y,2,W);
}
function ray(g,x,y,a,b,w,c,n) {
  for(var i=0;i<=n;i++)dot(g,x+a*i/n,y+b*i/n,w,c);
}
function fan(g,x,y,r,h,start,end,w,c,n) {
  for(var i=0;i<=n;i++){
    var f=i/n,t=start+(end-start)*f;
    dot(g,x+cos(t)*r,y+sin(t)*h,max(1,w*sin(PI*f)),c);
  }
}
function debris(g,p,x,y,t,c) {
  for(var i=0;i<(p.light?4:9);i++){
    var d=12+i*9%17;
    dot(g,x+((i%2)?1:-1)*(2+d*t),y-4*(8+i*7%13)*t*(1-t),max(1,4-4*t),i%3===1?W:c);
  }
}
function drop(g,p,x,y,t,f) {
  var fire=p.form==='fire', apple=p.form==='apple', color=fire?R:apple?'#ef3d47':B,
      edge=fire?'#922343':apple?'#921f46':'#5045ad',i,j,q,a,b;
  if(t<0){
    q=sat(1+t/p.wind);
    var h=(1-q*q)*55, dx=fire ? -p.sign*h*.45 : 0, xx=x+dx, yy=y-h-6;
    box(g,x-4-q*9,y+4,8+q*18,2,N);box(g,x-3-q*8,y+3,6+q*16,1,color);
    if (fire){
      for(i=0;i<3;i++){
        for(j=8;j>0;j--){
          a=j*4+(i===1?7:i*2);
          dot(g,xx-p.sign*(a*.45+(i-1)*5)+sin(j*5+q*10),yy-a,10-j+(i===1?2:0),i===1?Y:j<4?R:edge);
        }
      }
    } else if (!apple) {
      for(i=-2;i<=2;i++)glint(g,x+i*10,y-16-(i%2?8:0)-10*q,3,i%2?P:B);
    }
    for(i=-8;i<=8;i++){
      var d=round(Math.sqrt(80-i*i));
      box(g,xx-d-1,yy+i,d*2+3,1,N);
      box(g,xx-d,yy+i,d*2+1,1,i>4?edge:color);
    }
    if (apple) {
      box(g,xx,yy-12,2,6,N);box(g,xx+2,yy-12,6,3,'#67e47b');box(g,xx-6,yy-5,3,4,W);
    } else if (fire) {
      // 불바람에 깎인 검은 돌. 갈라진 틈만 밝게 남긴다.
      box(g,xx-6,yy-5,10,10,Y);box(g,xx-4,yy-7,7,14,Y);
      box(g,xx-5,yy-4,9,9,'#681e30');box(g,xx-2,yy-6,6,9,N);
      box(g,xx-6,yy-1,5,4,N);box(g,xx-2,yy+1,7,3,N);
      box(g,xx-4,yy-5,2,4,R);box(g,xx-3,yy-2,5,1,Y);box(g,xx+1,yy-2,1,5,R);
      box(g,xx-7,yy+2,2,3,W);dot(g,xx+3,yy+6,3,W);
    } else glint(g,xx,yy,12,W);
    return;
  }
  q=Math.sqrt(f);
  for(i=-1;i<=1;i+=2){
    a=x+i*(6+q*17); b=y-3-sin(f*PI)*(apple?10:5);
    if(apple){
      box(g,a-4,b-7,9,14,edge);box(g,a-5,b-5,11,10,color);box(g,a-(i>0?5:-1),b-6,5,12,'#fff1b3');dot(g,a-i*3,b,2,N);
    } else {
      fan(g,x,y,8+q*25,6+q*7,-PI/2,-PI/2+i*PI,5,color,17);
      for(j=0;j<3;j++){
        var ht=(1-f)*(26-j*6);
        box(g,x+i*(4+j*7)*q-2,y-ht,5,ht,j===0?W:fire?Y:P);
      }
    }
  }
  debris(g,p,x,y,f,color);
}
function stroke(g,p,x,y,f,k) {
  var i,j,sg=p.sign,q=sat((f-.25)*4),b=sat((f-.58)*2.4),a=p.angle,dx=cos(a),dy=sin(a);
  if(k==='cut' || k==='wing'){
    // 두 자루가 모였다가 하나의 긴 칼날이 돼 맞은 자리를 지난다.
    for(i=-1;i<=1;i+=2) {
      var spread=1-sat(f*3.1);
      ray(g,x+sg*(q*46-23),y+4,sg*(6+spread*i*9),-14,3,i===1?Y:B,9);
    }
    if(q>0) {
      var width=k==='wing'?23:35;
      for(j=0;j<3;j++){
        var n=p.light?10:18;
        for(i=0;i<=n;i++){
          var u=b+(q-b)*i/n, z=u*2-1;
          dot(g,x+sg*width*z,y+z*(k==='wing'?18:-14)+z*z*7+j*2-8,
            max(1,(j===0?8:j===1?6:3)*sin(PI*i/n)),j===0?N:j===1?(k==='wing'?B:Y):W);
        }
      }
      if(q>.35)glint(g,x+sg*6,y-7,round(11*(1-b)),W);
    }
  } else if(k==='arrow' || k==='turn' || k==='lance') {
    var l=max(18,min(136,Math.sqrt(p.ax*p.ax+p.ay*p.ay))),r=k==='turn'?1-q:q;
    if(k==='turn' && f<.24)glint(g,x,y,4,Y);
    for(i=-1;i<=1;i++){
      var side=i*12*(k==='arrow' ? (q<.7?0:(q-.7)*4) : (1-q)), tx=x-dx*(1-r)*l+dy*side,ty=y-dy*(1-r)*l-dx*side;
      var dir=k==='turn'?1:-1;
      if (k==='arrow' && i && q<.7) continue;
      ray(g,tx,ty,dx*dir*18,dy*dir*18,4,i?B:N,10);
      ray(g,tx,ty,dx*dir*18,dy*dir*18,2,i?W:Y,10);
      if(!i)glint(g,tx,ty,6,W);
      if(k==='lance')dot(g,tx-dx*5,ty-dy*5,5,Y);
    }
    if(q>=1)debris(g,p,k==='turn'?x+p.ax:x,k==='turn'?y+p.ay:y,b,k==='turn'?Y:B);
  } else {
    for(i=0;i<3;i++){
      var d=sat(f*1.8-i*.18);
      fan(g,x+dx*(d-.45)*24,y+dy*(d-.45)*24,10+13*d,12+8*d,a-1.45,a+1.45,6-i,i?Y:W,15);
    }
    if(q>.3)debris(g,p,x,y,q,Y);
  }
}
function field(g,p,x,y,f,k) {
  var i,j,a,b,h,r,q=sat(f*2),v=sat(f*2-1),z=sin(PI*f),ice=k==='ice';
  if(k==='stone'||ice||k==='fang') {
    for(i=-2;i<=2;i++){
      var s=k==='fang' && i%2 ? -1 : 1;
      h=max(0,1-Math.abs(q-.65)*.65)*sat((f-Math.abs(i)*.08)*6)*(1-v)*(32-Math.abs(i)*8);
      if(h<2)continue;
      a=x+i*9; b=y+6*s;
      for(j=0;j<4;j++){
        var w=8-j*2,t=h*(1-j*.19);
        box(g,a-w/2+i*j*.36,b-(s>0?t:h-t),w,t*(j===3?1:.3),k==='stone'?['#783e36','#bd6b45','#e5964a',Y][j]:ice?[N,'#4586d6',B,W][j]:[N,'#734ead',P,W][j]);
      }
    }
    debris(g,p,x,y,v,ice?B:k==='stone'?Y:P);
  } else if(k==='wave'){
    for(i=0;i<3;i++){
      a=x+(q*38-23-i*7)*p.sign;
      fan(g,a,y-6,14,16,PI*.5,PI*(.6+1.65*q),8-i,i?B:'#426de0',15);
      glint(g,a+cos(PI*(.6+1.65*q))*14,y-6+sin(PI*(.6+1.65*q))*16,3,W);
    }
    if(v)debris(g,p,x,y,v,B);
  } else if(k==='moon'||k==='bell') {
    for(i=-1;i<=1;i+=2){
      a=k==='moon'?x+i*23*(1-q):x; b=k==='moon'?PI*f:0;
      r=k==='moon'?16+5*v:11+16*f+i*5;
      fan(g,a,y,r,k==='moon'?18:r*.62,b-PI/2,b-PI/2+i*PI,6,i<0?P:Y,22);
      fan(g,a,y,r-2,k==='moon'?16:r*.62-2,b-PI/2,b-PI/2+i*PI,2,W,14);
    }
    if(k==='moon' && v)glint(g,x,y,round((1-v)*13),W);
  } else if(k==='flower'||k==='shield'){
    for(i=0;i<6;i++){
      a=PI*i/3-PI*.5+(k==='flower'?q*.65:0);
      if(k==='flower'){
        for(j=1;j<=8;j++){
          r=(j+1)*2.7*q;
          dot(g,x+r*cos(a),y+r*sin(a)*.8,2+sin(PI*j/9)*6,j<5?'#4ad7a8':j<8?'#a9ffcd':W);
        }
      } else {
        r=31-15*q;b=y+sin(a)*r*.7;h=x+cos(a)*r;
        box(g,h-6,b-8,13,13,N);box(g,h-5,b-7,11,11,Y);box(g,h-4,b-6,9,9,'#325daf');
        box(g,h-3,b+4,7,2,Y);box(g,h-1,b,3,8,Y);glint(g,h,b-2,3,W);
      }
    }
    glint(g,x,y,round(z*7),Y);
  } else if(k==='type'){
    // 세종의 ㅎ, ㅏ, ㄴ 활자가 한 글자로 모여 인장에 찍힌다.
    var off=round((1-q)*14);
    if(q===1){box(g,x-12,y-12,25,25,N);box(g,x-11,y-11,23,23,W);box(g,x-10,y-10,21,21,'#c63231');}
    a=x-7-off; b=y-6-off;
    box(g,a+3,b-1,4,2,W);box(g,a,b+2,9,1,W);box(g,a+1,b+4,7,4,W);box(g,a+3,b+5,3,2,'#b3243a');
    box(g,x+4+off,b-1,2,10,W);box(g,x+5+off,b+3,4,2,W);
    box(g,x-4,y+4+off,2,4,W);box(g,x-4,y+7+off,11,2,W);
    if(v)debris(g,p,x,y,v,Y);
  } else if(k==='volley'||k==='sword') {
    for(i=-1;i<=1;i++) {
      var d=sat(f*3-Math.abs(i)*.35);
      a=x+13*i; b=y+5-46*(1-d*d);
      h=k==='volley'?1:3;
      box(g,a-h-1,b-26,h*2+3,26,N);box(g,a-h,b-26,h*2+1,26,i?B:Y);box(g,a,b-26,1,26,W);
      for(j=0;j<4;j++)box(g,a-j,b-j,2*j+1,1,W);
      if(k==='sword'){box(g,a-7,b-24,15,3,Y);box(g,a-1,b-30,3,6,Y);}
      else for(j=-1;j<=1;j+=2)ray(g,a,b-19,j*4,-5,2,Y,4);
      if(d===1)glint(g,a,b,4,Y);
    }
  } else {
    for(i=-1;i<=1;i++){
      for(j=0;j<7;j++){
        a=x+i*(7-j)*(3-f)+(j%2?3:-2);b=y-(7-j)*7*(1-v);
        if(q*7>j)ray(g,a,b,i*(f-3)+(j%2?-5:5),7*(1-v),i?2:4,i?P:W,3);
      }
    }
    if(v)glint(g,x,y,9,B);
  }
}
// 같은 기병도 줄만 치면 원래의 끝동작, 전법을 썼을 때는 실제로 밟은 길과 구한 사람의 자리로 바꾼다.
X.awakeRide=function (view,e) {
  var c=view.skLast && view.skLast[e.id], p=c && c.awPiece;
  if (!p || p.t!==0 || c.S.ride!==e.kind || !e.tiles.length) return;
  var t=e.kind==='net'?e.tiles[0]:e.kind==='split'?e.tiles[1]:e.from;
  p.x=t[0]; p.y=t[1]; p.form='ride_'+e.kind;
  p.dx=e.tiles[0][0]-e.from[0]; p.dy=e.tiles[0][1]-e.from[1];
  p.route=[e.from].concat(e.kind==='turn'?e.tiles:[e.to]);
};
function ride(g,p,x,y,f,k) {
  var i,j,a,b,dx=p.dx,dy=p.dy,q=sat((f-.10)*1.6),r,t;
  if(k==='ride_save'){
    // 말에서 내린 동료 앞으로 양쪽 날개가 닫힌다.
    for(i=-1;i<=1;i+=2){
      for(j=0;j<5;j++){
        a=x+i*(4+4*j+10*(1-q)); b=y-8-j*2+8*(1-q);
        box(g,a-3,b-4,6,19-j*2,N);box(g,a-2,b-3,4,17-j*2,B);box(g,a-2,b-3,4,7,W);
      }
    }
    box(g,x-6,y-10,13,19,Y);box(g,x-5,y-9,11,17,'#215b80');glint(g,x,y-1,6,W);
  } else if(k==='ride_turn'||k==='ride_bait'){
    // 꺾인 줄을 대각선으로 자르지 않는다. 유인할 때는 말이 물러난 만큼만 남긴다.
    var path=p.route,n=path.length-1;
    for(i=0;i<19;i++){
      t=(k==='ride_turn'?1-q:q)*n+(k==='ride_turn'?1:-1)*i*.10;
      if(t<0 || t>n)continue;
      j=min(n-1,Math.floor(t)); r=t-j;
      a=8+16*(path[j][0]*(1-r)+path[j+1][0]*r);
      b=5+16*(path[j][1]*(1-r)+path[j+1][1]*r);
      if(i===0)glint(g,a,b,7,W);
      else {dot(g,a,b,8-i*.35,k==='ride_turn'?Y:R);dot(g,a,b,4-i*.15,W);}
    }
  } else {
    // 포위는 네 방향에서 모이고, 전열 쪼개기는 양옆으로 갈라진다.
    var net=k==='ride_net';
    for(i=0;i<(net?4:2);i++){
      a=Math.atan2(dy,dx)+PI/2+i*(net?PI/2:PI);
      r=net?26-22*q:2+24*q;
      var xx=x+cos(a)*r, yy=y+sin(a)*r;
      fan(g,xx,yy,9,9,a-1.4,a+1.4,5,Y,10);
      ray(g,xx,yy,cos(a)*8,sin(a)*8,2,W,6);
    }
    if(q===1)glint(g,x,y,9,Y);
  }
}
X.kind('aw_motion',{ L:1, draw:function(g,p,f,time,V,x,y){
  var k=p.form, t=p.t-p.wind;
  y-=3;
  if (p.still) { t=.12; f=.51; }
  g.globalAlpha=min(1,(1-f)*4,p.still?1:f*14);
  if (p.route) {
    ride(g,p,x,y,f,k);
    if (p.move) X.cadenceRoute(g,p,x,y,f);
  } else if (p.move) X.cadenceDraw(g,p,x,y,f);
  else if (falling(k)) drop(g,p,x,y,t,sat(t/.43));
  else if (k==='cut'||k==='wing'||k==='palm'||k==='arrow'||k==='turn'||k==='lance') stroke(g,p,x,y,f,k);
  else field(g,p,x,y,f,k);
  if(!p.move && p.links && !p.light && f>.34) {
    for(var i=0;i<p.links.length;i++){
      var pt=p.links[i];glint(g,pt[0]*16+8,pt[1]*16+4,round((1-f)*7),Y);
    }
  }
  g.globalAlpha=1;
}});
})();
