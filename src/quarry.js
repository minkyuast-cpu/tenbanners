// 쐐기를 벌려 바위를 밀어낸다. 바닥이 내려앉는 순간은 마지막 타격에서 읽고, 먼저 나온 분신의 장비는 별개로 남긴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#111632',slate='#303d57',jade='#167879',pad='#1db598',edge='#83f6c0',lit='#f3ffde',
    copper='#954331',sun='#ffac49',cream='#ffed93';
// 홈 파인 옥과 어긋난 두 쇳조각. 끝에서 힘이 풀리면 걸쇠가 뒤로 미끄러진다.
function wedge(g,b,recoil){
  var k=2*recoil;
  poly(g,ink,[-10,-5,-3,-8,6,-7,13,-2,13,2,6,7,-3,8,-10,5,-7,0]);
  poly(g,slate,[-8,-4,-2,-7,6,-5,11,-1,10,3,3,6,-7,4,-4,0]);
  poly(g,jade,[-2,-5,5,-5,11,-1,8,3,2,5,-3,2]);
  poly(g,pad,[-3,-4,3,-6,10,-2,6,0,-4,1]);
  poly(g,edge,[-3,-4,3,-6,10,-2,2,-4]);
  poly(g,lit,[2,1,11,-2,11,1,6,3]);
  poly(g,b?sun:edge,[-8-k,-4,-3-k,-7,-5-k,-2,-1-k,1,-3-k,3,-9-k,0]);
  poly(g,b?cream:lit,[-8-k,-4,-3-k,-7,-6-k,-3]);
  poly(g,b?copper:jade,[-10-k,5,-7-k,0,-2-k,3,0,6,-4-k,6]);
  if(b){
    poly(g,copper,[1,-5,0,-8,-6,-13,6,-10,10,-3]);
    poly(g,cream,[-6,-13,6,-10,8,-7,5,-9]);
    poly(g,sun,[7,-3,2,-6,-1,-10,4,-8]);
  }
}
function bracer(g,a,w,v,front,name,pose,step){
  var hit=pose==='hit',l=w.lunge,b=a.big,f=step&&!v.calmN?(step===1?1:-1):0;
  var t=l&&!v.calmN?sat(l.t/.62):0,k=sin(pi*t);
  if(!front){
    var drop=hit?5:1+f-k*3;
    stroke(g,-1,-8,-11-3*k,-7+drop,-5+f,4,ink,jade);
    stroke(g,-2,-8,-12-3*k,-8+drop,-4+f,2.5,pad,edge);
    if(b)stroke(g,-1,-7,-10-3*k,-9-drop,-6,2.7,copper,cream);
    return;
  }
  var h=M.wrist(a,name,pose),r=hit?-1.29:l?Math.atan2(l.dy,Math.abs(l.dx))-.6+k*.7:-.37+f*.27;
  place(g,h.x+.6,h.y-.25,r,b?.48:.43);
  if(k>.03){
    stroke(g,-19,-8,12,0,3,7,jade,lit);
    if(b)stroke(g,-14,10,10,2,-3,4,copper,cream);
    g.translate(4*k,0);
  }
  wedge(g,b,k);g.restore();
}
function read(c,ev,i){
  var v=c.V,a=c.rift,e=ev[i],points=a.points;
  a.n++;a.touch=v.gclk;points.length=0;
  if(a.n===c.S.tempo.count-1)a.fall=a.touch;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='spawn')M.issueSword(c,h,bracer);
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||h.series&&h.series!==c.qid||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    a.hits++;
    if(points.length<(M.compact(v)?6:12))points.push(w.x*16+8,w.y*16+9);
  }
  if(e.t!=='beat')return;
  if(!e.last){
    a.open=v.gclk;c.sfx('punch').light(c.ux,c.uy,28,edge,.43,.22).shake(.15);return;
  }
  a.end=v.gclk;
  c.boom('boom').sfx('quakeHit').shake(a.big?.49:.32).stop(a.big?.092:.061)
    .flash(edge,a.big?.082:.05).light(c.ux,c.uy,46,edge,.82,.43);
}
[false,true].forEach(function(b){
  X.reg(D.wiUlt('tien',b),{guest:'tien',tier:b?5:4,own:1,
    motion:b?'다섯 쐐기가 겹쳐 바위판을 두 겹으로 쪼개기':'네 갈래로 갈라져 바닥을 내리찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.73).castPose(edge).sfx('flip');
      var a=M.bindCast(c,'rift',read,{big:b,n:0,hits:0,points:[],issued:[],x:c.ux*16+8,y:c.uy*16+9});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('riftBed',{a:a,L:0,dur:c.e.dur+1.45});c.fx('riftPress',{a:a,dur:c.e.dur+1});
      }
    },cancel:M.cancelCast
  });
});
// 지표와 안쪽 층의 높이가 다르다. 가장자리부터 내려앉아 갈라진 틈이 눈에 남는다.
function bed(g,p,f,time,v){
  var a=p.a;if(!a||a.end==null||!M.visibleCaster(v,a))return;
  var d=v.gclk-a.end,k=v.calmN?1:out(d/.17),b=a.big;
  place(g,a.x,a.y+2,0,(b?1:.82)*(.48+.52*k));
  g.globalAlpha*=1-ramp((d-.72)/.6);
  poly(g,ink,[-42,-19,-31,-26,21,-26,25,-23,37,-23,44,-15,44,17,30,26,-35,26,-42,20,-40,9,-46,7]);
  poly(g,slate,[-40,-17,-30,-24,18,-24,27,-21,40,-19,31,-10,-32,-10]);
  poly(g,jade,[-40,-17,-33,-11,-31,19,-40,16,-39,6,-44,4]);
  poly(g,'#4d6375',[40,-18,42,15,31,23,29,7,34,4,32,-9]);
  poly(g,'#14273c',[-29,-9,30,-9,29,5,26,11,29,22,-29,23]);
  poly(g,edge,[-41,-18,-31,-26,18,-26,-30,-23,-36,-13,-33,11]);
  poly(g,lit,[-38,21,-13,23,-9,22,8,24,34,22,25,25,-31,26]);
  if(!M.compact(v)){
    for(var i=-2;i<=2;i++){
      var x=13*i;
      poly(g,i%2?'#65788c':'#486075',[x-7,-22,x+5,-22,x+3,-14,x-4,-12]);
      poly(g,ink,[x-5,-12,x-4,-20,x-2,-14]);
    }
  }
  g.globalAlpha*=1-ramp(d/.42);
  poly(g,pad,[-37,-19,35,-19,30,17,-28,20]);
  poly(g,lit,[-22,-10,21,-10,24,12,-21,11]);
  g.restore();
}
function press(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,t=v.gclk-a.at,still=v.calmN,small=M.compact(v),n=b?5:4;
  var d=a.end==null?-1:v.gclk-a.end,s=a.open==null?0:v.gclk-a.open;
  var angle=(still?0:out(t/.64)*1.23+(a.open!=null?out(s/.57)*.82:0));
  if(d<.14){
    var reach=still?1:out(t/.34),seal=a.open==null?0:ramp(s/(b?.52:.41));
    // 분신이 자리를 잡는 동안에는 양옆에서 받친다. 끝에서 둘째 타부터 조이고, 마지막에만 지면에 닿는다.
    var plunge=a.fall==null||still?0:sat((v.gclk-a.fall)/(b?.23:.37));
    var drop=d>=0&&!still?1:plunge*plunge*.72;
    var radius=still?33:(12+reach*(b?43:34)-seal*(b?23:19))*(1-drop*.45);
    var apex=a.y-(still?9:7+seal*(b?31:27)*(1-drop));
    var hot=a.n?sat(1-(v.gclk-a.touch)/.17):0;
    for(var i=0;i<n;i++){
      var r=i*pi*2/n+angle,dx=cos(r),dy=sin(r),x=a.x+dx*radius,y=apex+dy*radius*(.48-.17*seal);
      if(!small&&d<0){
        stroke(g,x-23*dy,y+10*dx-7,x,y,-4,6,jade,edge);
        if(a.fall!=null){
          var outer=dx<0?-1:1;
          stroke(g,x,y+1,a.x+outer*(24+15*drop),a.y+dy*17,-outer*4,4+drop*4,jade,edge);
        }
      }
      place(g,x,y,r+pi+seal*(pi*.5-r-pi+.37*dx),(.56+reach*.44)*(small?.68:1)*(1+hot*.09));
      if(d>=0)g.globalAlpha*=1-ramp(d/.14);
      wedge(g,b,hot);g.restore();
    }
  }
  if(a.touch!=null){
    var j=1-sat((v.gclk-a.touch)/.19);
    if(j>0)for(var m=0;m<a.points.length;m+=2){
      place(g,a.points[m],a.points[m+1],(m+a.n)*2.49,j);
      stroke(g,-12,-5,8,1,-1,4,jade,lit);
      if(!small)stroke(g,-3,7,0,-7,1,2,copper,cream);
      g.restore();
    }
  }
  if(d<0||d>.73||still)return;
  var z=sat(d/.73),up=4*z*(1-z),count=small?5:b?11:8;
  for(var h=0;h<count;h++){
    var r0=h*2*pi/count+.13*sin(h*3.4),far=(b?44:36)+out(z)*(h%2?26:12),cx=cos(r0)*far,cy=sin(r0)*far*.54;
    place(g,a.x+cx,a.y+cy-up*(h%3?8:23),r0+z*(h%2?-3:4),(.87+.35*cos(h*4))*(1-ramp((z-.32)/.68)));
    g.scale(h%3?.91:1.32,h%2?1:.77);
    poly(g,ink,[-6,-5,3,-7,7,-3,5,5,-3,6,-7,2]);
    poly(g,slate,[-5,-4,2,-6,6,-2,4,3,-3,5]);
    poly(g,h%2?'#91b096':'#a9a484',[-5,-4,2,-6,6,-2,-2,1]);
    poly(g,edge,[-4,3,4,1,3,3,-3,5]);
    g.restore();
  }
}
X.kind('riftBed',{L:0,draw:bed});
X.kind('riftPress',{L:1,draw:press});
M.solo.tien={floor:0,delay:.06,span:.78,
  scene:function(g,p){
    var a=p.rift;if(!a||a.cut||a.end!=null)return;
    var k=sin(pi*sat(p.h)),r=(a.big?43:34)*(1-.18*k);
    for(var i=-1;i<=1;i+=2){
      stroke(g,a.x-r,a.y+i*r*.46,a.x+r,a.y+i*r*.46,7*i,3*k,slate,edge);
    }
  },
  draw:function(g,p,t,v){
    var a=p.rift;if(!a||a.cut||a.end==null)return;
    // 두 번째 층에서 튄 파편의 옥빛이 분신의 손목으로 돌아간다.
    for(var i=0;i<a.issued.length;i++){
      var w=v.vu[a.issued[i].id],r=w&&M.worn(v,w);
      if(!r||r.a!==a)continue;
      var a0=i*2*pi/5-.8,q=ramp((t-.03*i)/.77);
      var x=a.x+cos(a0)*51,y=a.y+sin(a0)*31;
      var ex=w.x*16+8,ey=w.y*16+7;
      var z=sin(pi*q),cx=x+(ex-x)*q,cy=y+(ey-y)*q-10*z;
      stroke(g,x,y,cx,cy,8*z,5*z,jade,edge);
      place(g,cx,cy,a0+q*4,.75-.42*q);wedge(g,true,q);g.restore();
    }
  }
};
})(DS);
