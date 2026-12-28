// 갈라진 꽃잎의 흰 면이 돌아오면 날이 된다. 검병이 일어나는 자리는 순간 이동 전의 발밑이다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#27132e',back='#592148',red='#b82c5c',rose='#f85e8e',shell='#ffb1c9',
    light='#fff6f1',steel='#88a5c7',deep='#2f4966',pale='#c3ffff';
// 칼등의 작은 홈과 그 아래 이어진 날. 멀리서도 앞뒤가 다른 두 면만 읽히게 한다.
function petal(g,silver){
  poly(g,back,[-6,0,-3,-2,1,-3,2,-2,7,-2,5,1,2,2,-2,2]);
  poly(g,silver?steel:rose,[-5,0,1,-2,2,-1,6,-2,2,1,-1,1]);
  poly(g,silver?pale:light,[-5,0,1,0,6,-2,3,1,0,1.6]);
}
function saber(g,b){
  poly(g,ink,[-3,-1,3,-1,6,-2,10,-2,16,-5,14,-1,8,1,3,1,1,2,-3,1]);
  poly(g,b?steel:red,[2,0,6,-1,11,-1.6,15,-4,10,0,4,1]);
  poly(g,light,[3,0,10,-.6,16,-5,13,-1,9,.5,4,1]);
  g.fillStyle=back;g.fillRect(.5,-2,2,5);g.fillStyle=shell;g.fillRect(1,-2,1,4);
  if(b)poly(g,rose,[1,1,5,2,9,1,6,3,3,3]);
}
function worn(g,a,w,v,front,name,pose,step){
  var b=a.big,l=w.lunge,hit=pose==='hit',walk=step&&!v.calmN;
  var t=l&&!v.calmN?ramp(l.t/.58):0,k=sin(pi*t);
  if(!front){
    // 벤 뒤에 등판의 칼집이 다시 접힌다. 달릴 때만 두 장이 걸음에 맞춰 엇갈린다.
    var s=walk?(step===1?1:-1):0;
    place(g,-1,-7,hit?1.08:.46+.22*s-.6*k,1);
    g.scale(-1,1);
    poly(g,ink,[0,0,4,-2,8,-2,13,-4,11,0,7,2,2,2]);
    poly(g,rose,[1,0,8,-1,12,-3,9,0,6,1,2,1]);
    if(b){
      g.rotate(-.82-.33*s+.42*k);
      poly(g,deep,[0,0,6,-2,12,-1,10,2,5,2]);
      poly(g,shell,[1,0,11,-1,7,1,5,1]);
    }
    g.restore();return;
  }
  var h=M.wrist(a,name,pose),angle=hit?-1.62:walk?-.28:-.87;
  if(l&&!v.calmN)angle=-1.84+2.53*t+Math.atan2(l.dy,Math.abs(l.dx));
  place(g,h.x,h.y-.6,angle,b?.97:.83);
  if(l&&k>.04){
    g.save();g.globalAlpha*=k;
    stroke(g,-4,-14,16,-3,-10,4,red,light);
    if(b)stroke(g,-7,-11,13,-4,-6,2,deep,pale);
    g.restore();
  }
  saber(g,b);g.restore();
}
// 궤적에 남길 자리는 가장 최근에 맞은 사람들뿐이다. 마흔여덟 타를 병사의 수명 내내 들고 있지 않는다.
function read(c,ev,i){
  var a=c.bloom,e=ev[i],v=c.V,ids=e.ids||[],lim=M.compact(v)?3:7;
  a.n++;a.touch=v.gclk;a.sites.length=0;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='spawn')M.issueSword(c,h,worn);
    if(h.t!=='hit'||h.by!==a.id||ids.indexOf(h.id)<0||!(h.v>0)||h.series&&h.series!==c.qid)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    a.hits++;
    if(a.sites.length>=lim*2)continue;
    a.sites.push(w.x*16+8,w.y*16+9);
    if(e.t==='beat')c.burst(w.x,w.y-.3,[rose,shell,light],c.lite?3:6,{spd:60,up:30,life:.5});
  }
  if(e.t!=='beat')return;
  c.sfx(e.last?'swoosh':'slash').shake(e.last?(a.big?.34:.22):.10);
  if(!e.last)return;
  a.end=v.gclk;
  c.stop(.04).light(c.ux,c.uy,44,shell,.7,.4);
  if(a.big)c.wash(red,.07,.8);
}
[false,true].forEach(function(b){
  X.reg(D.wiUlt('byakuya',b),{guest:'byakuya',own:1,tier:b?5:4,
    motion:b?'칼기둥이 쪼개져 세 검병의 손으로 날아가기':'꽃잎이 감긴 칼을 두 검병이 펼치기',
    cast:function(c){
      D.WI_FXH.con(c);
      var a=M.bindCast(c,'bloom',read,{big:b,n:0,hits:0,x:c.ux*16+8,y:c.uy*16+9,sites:[],issued:[]});
      c.dim(c.e.dur+.8).castPose(shell).sfx('swoosh').light(c.ux,c.uy,30,shell,.5,.6);
      if(!c.V.calmN)c.pose('back',.18,2);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('petalUp',{a:a,L:0,dur:c.e.dur+1.5});
        c.fx('petalFold',{a:a,dur:c.e.dur+1.5});
      }
    },cancel:M.cancelCast
  });
});
// 앞줄과 뒷줄을 다른 층에 둔다. 두 줄이 조여들어도 빈 중심으로 몸과 체력 막대가 보인다.
function sweep(g,a,v,front){
  if(a.cut||v.sim.result||!M.visibleCaster(v,a))return;
  var b=a.big,t=v.gclk-a.at,still=v.calmN,small=M.compact(v);
  var d=a.end==null?-1:v.gclk-a.end;
  if(d<0&&t<.24&&front){
    var open=still?1:ramp(t/.24);
    place(g,a.x+3,a.y-2,-1.56+open*.9,1.08+open*.35);saber(g,b);g.restore();
  }
  if(d<1){
    var n=small?10:b?30:22;
    var r=still?36:d<0?10+(b?37:30)*out(t/.34): (b?47:40)-18*ramp(d/.19)+49*out((d-.19)/.68);
    var u=still?.24:t*(b?4.3:3.3)+(d>=0?out(d/.67)*1.2:0),alpha=g.globalAlpha;
    for(var i=0;i<n;i++){
      var j=i%2,ang=i*2*pi/n+(j&&b?-u:u),z=sin(ang);
      if((z>=0)!==front)continue;
      var R=r+(j?4:-3)+3*cos(ang*3+i),x=cos(ang)*R,y=z*R*.54;
      var tilt=b?(j?-.31:.31):-.13,turn=Math.atan2(.54*cos(ang),-sin(ang));
      g.globalAlpha=alpha*(front?.97:.78)*(d<0?sat(t*9):sat((1-d)/.47));
      g.save();g.translate(a.x,a.y-6);g.rotate(tilt);g.translate(x,y);g.rotate(turn+(j&&b?pi:0));
      if(!small&&i%3===0){
        // 바람을 가르는 긴 날은 안쪽에만 둔다. 흩어질 때 끝이 조금 늦게 떨어진다.
        var tip=j&&b?-1:1;
        stroke(g,-31,8*tip,3,0,-4*tip,4.8,red,shell);
        if(!j)stroke(g,-20,6,5,0,-3,1.7,rose,light);
      }
      g.scale(.78+.24*z,.96+.26*cos(i+u));petal(g,b&&j);g.restore();
    }
    g.globalAlpha=alpha;
  }
  if(front&&a.n){
    var fade=1-sat((v.gclk-a.touch)/.17);
    if(fade>0){
      g.save();g.globalAlpha*=fade;
      for(var k=0;k<a.sites.length;k+=2){
        place(g,a.sites[k],a.sites[k+1],still?-.54:((a.n+k)%4-1.5)*.83,1);
        stroke(g,-13,2,13,-2,-4,3,red,light);g.restore();
      }
      g.restore();
    }
  }
  if(!b||d<0||d>=1.4)return;
  // 먼저 솟은 칼등이 안으로 휘어지고 날만 떨어져 나온다. 화면 앞 두 자루는 양옆으로 벌린다.
  var count=small?4:8;
  for(var h=0;h<count;h++){
    var side=h%2?-1:1,rank=h>>1,lead=rank>=count/4;
    if(lead!==front)continue;
    var rise=still?.79:out((d-rank*.038)/.23),fold=still?0:ramp((d-.28-rank*.04)/.74);
    if(rise<.01)continue;
    var x0=side*(lead?42+9*(rank%2):15+18*rank),y0=lead?14-rank:rank*6-7;
    place(g,a.x+x0,a.y+y0,side*(.17+.35*fold),1);g.scale(side,1);
    g.globalAlpha*=sat((1.4-d)/.43);
    var H=rise*(lead?49:61)*(1-.76*fold);
    poly(g,ink,[-5,1,-4,-H*.68,2,-H,5,-H*.44,4,1]);
    poly(g,red,[-4,0,-3,-H*.65,2,-H,2,-H*.45,0,0]);
    poly(g,steel,[0,0,2,-H,4,-H*.41,3,0]);
    poly(g,light,[-2,-2,2,-H,1,-H*.34,0,-2]);
    poly(g,back,[-10,0,-9,-9,-3,-4,0,-2,10,-13,6,1,0,4]);
    poly(g,red,[-9,0,-8,-7,-1,-2,3,0,0,3]);
    poly(g,shell,[-8,-7,1,1,-1,2,-5,-2]);
    poly(g,rose,[-1,3,9,-11,5,0]);
    poly(g,light,[2,-1,9,-11,5,-3]);
    if(!small&&fold>0){place(g,-6*fold,-H-19*fold,-1+fold*2,.86);petal(g,true);g.restore();}
    g.restore();
  }
}
X.kind('petalUp',{L:0,draw:function(g,p,f,time,v){sweep(g,p.a,v,false);}});
X.kind('petalFold',{L:1,draw:function(g,p,f,time,v){sweep(g,p.a,v,true);}});
M.solo.byakuya={floor:0,delay:.03,span:.88,draw:function(g,p,t,v){
  var a=p.bloom;if(!a||a.cut||a.end==null)return;
  for(var i=0;i<a.issued.length;i++){
    var w=v.vu[a.issued[i].id],r=w&&M.worn(v,w);
    if(!r||r.a!==a)continue;
    var side=i%2?-1:1,f=ramp((t-i*.055)/.79),z=sin(f*pi);
    var x=a.x+side*(i<2?47:15),y=a.y-(i<2?31:53);
    var dx=w.x*16+8-x,dy=w.y*16+7-y;
    place(g,x+dx*f-side*z*8,y+dy*f-z*14,-1.5+side*f*5,1.48-f*.7);
    stroke(g,-13,-6,8,0,5,4,rose,light);saber(g,true);g.restore();
  }
}};
})(DS);
