// 공책에서 뜯어낸 한 장이 먹깃이나 사과로 접힌다. 떨어질 땅은 예고 때, 맞은 사람은 마지막 박자에 정한다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#110d22',indigo='#443566',iris='#9887d9',lilac='#dad2ff',white='#fffcef';
var bites=[.62,.99,1.33];
var leaf='#83db4c',pine='#145f50',red='#f8133d',wine='#8c0838',rose='#ff8170';
var paper='#fff1c6',ochre='#c98f60',gold='#ffbe40',light='#ffef87';
// 벽에 잘린 마름모도 원래 고른 칸을 찾는다. 가장 긴 가로줄과 세로줄이 만나는 곳이다.
function center(c,tiles){
  var xs={},ys={},x=c.cx,y=c.cy,n=0,m=0;
  for(var i=0;i<tiles.length;i++){
    var u=tiles[i][0],v=tiles[i][1];
    xs[u]=(xs[u]||0)+1;ys[v]=(ys[v]||0)+1;
    if(xs[u]>n){n=xs[u];x=u;}
    if(ys[v]>m){m=ys[v];y=v;}
  }
  return {x:x*16+8,y:y*16+8};
}
function reduced(v){return M.compact(v)&&!D.direction.finishPreview(v);}
function read(c,events,i){
  var a=c.folio,v=c.V,e=events[i],seen=Object.create(null);
  if(!e.last||a.end!=null)return;
  a.end=v.gclk;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0&&!w.u.veil)
      a.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(w.u.dead)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain[h.id]=-h.v;
    if(h.t==='status'&&h.s==='mark'){
      var mark=w.u.st.mark;
      if(mark&&mark.t>0&&mark.p===a.power&&(!c.ally||mark.by===a.id))
        M.clasp(c,w,'st','mark',pin);
    }
    if(a.big&&h.t==='buff'&&h.s==='def'&&h.p<0&&!seen[h.id]){
      seen[h.id]=true;
      var b=w.u.buffs.def;
      if(b&&b.p===h.p&&b.t>0&&M.lastBuff(events,i))M.clasp(c,w,'buffs','def',split);
    }
  }
  if(!a.hits.length){c.sfx('wind');return;}
  c.boom(a.big?'meteorHit':'dark').sfx('slam').shake(a.big?.46:.34).stop(a.big?.1:.08);
  if(a.big&&!reduced(v))bites.forEach(function(t){
    c.at(t,function(){if(M.visibleCaster(v,a)&&!reduced(v))c.sfx('iceBreak');});
  });
  if(!v.calmN)c.flash(a.big?rose:lilac,.07).light(a.x/16-.5,a.y/16-.5,46,a.big?red:iris,.72,.4);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ryuk',big),{guest:'ryuk',tier:big?5:4,own:1,
    motion:big?'종이를 사과로 접어 떨어뜨리기':'종이를 깃으로 접어 먹물 찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(iris).sfx('curse');
      var q=center(c,c.tiles);
      var origin=c.e.from||[c.ux,c.uy];
      M.bindCast(c,'folio',read,{big:big,source:c.v,s:c.u.face<0?-1:1,x:q.x,y:q.y,
        ox:origin[0]*16+8,oy:origin[1]*16-30,span:c.e.dur,power:c.S.eff.find(function(h){return h.s==='mark';}).p,
        hits:[],drain:Object.create(null)});
    },
    mark:function(c,e){
      var a=c.folio;
      a.span=e.dur;a.tiles=e.tiles;
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      function cue(t,name){
        c.at(t,function(){if(a.end==null&&M.visibleCaster(c.V,a))c.sfx(name);});
      }
      c.at(.42*a.span,function(){
        var w=M.visibleCaster(c.V,a);if(!w||a.end!=null)return;
        a.ox=w.x*16+8;a.oy=w.y*16-30;
      });
      cue(.23*a.span,'runeTick');cue(.36*a.span,'runeTick');cue(.5*a.span,'flip');
      cue(.78*a.span,big?'fallWhistle':'wind');
      c.fx('folioInk',{a:a,dur:a.span+1.52});
      c.fx('folioPage',{a:a,dur:a.span+(big?2.04:1.12)});
    },cancel:M.cancelCast
  });
});
function feather(g,x,y,r,k,edge,small){
  place(g,x,y,r,k);
  poly(g,ink,[0,0,9,-7,18,-8,16,-5,21,-8,32,-5,24,1,17,2,21,-1,13,3,7,3]);
  poly(g,edge,[2,-1,9,-7,18,-8,16,-6,10,-5,6,-2,27,-5]);
  poly(g,indigo,[3,1,28,-4,17,1,21,-1,12,2]);
  if(!small)poly(g,edge,[14,-4,21,-8,32,-5,22,-6]);
  poly(g,small?white:gold,[-4,1,1,-1,23,-4,2,.4]);g.restore();
}
function action(w,v,pose,step){
  var still=v.calmN;
  return {walk:still?0:step===1?1:step===2?-1:0,
    hit:still?0:pose==='hit'?1:w.hit?sin(pi*sat(w.hit.t)):0,
    lunge:!still&&w.lunge?sin(pi*w.lunge.t):0};
}
// 표식은 어깨에 꽂힌 먹깃이다. 방어가 깎인 동안만 반대편에 깨진 사과 껍질이 남는다.
function pin(g,a,w,v,front,name,pose,step){
  var p=action(w,v,pose,step);
  place(g,-4-p.lunge,-5+p.walk*.76,-2.2+.21*p.walk-.62*p.lunge+.46*p.hit,.94);
  feather(g,0,0,0,.42,a.big?gold:lilac,true);
  poly(g,ink,[-2,0,1,-3,5,0,1,3]);poly(g,a.big?red:iris,[-1,0,1,-2,4,0,1,2]);
  oval(g,1,0,.9,.9,white);g.restore();
}
function split(g,a,w,v,front,name,pose,step){
  var p=action(w,v,pose,step);
  place(g,4.5+p.lunge,-3.1-.75*p.walk,.19*p.walk+.35*p.lunge,.85);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.3+p.hit*1.5),0,s*.34*p.hit,1);g.scale(s,1);
    poly(g,ink,[0,-3,5,-5,6,0,3,4,0,5,1,1]);
    poly(g,red,[.5,-2,4,-4,5,0,2,3,.7,4,2,1]);
    poly(g,light,[.5,-2,4,-4,2,0,3,1,.7,4,2,1]);g.restore();
  }
  g.restore();
}
// 13칸에 먹물이 스민다. 실제 예고에 없는 칸을 바깥에 보태지 않는다.
X.kind('folioInk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!a.tiles)return;
  var still=v.calmN,done=a.end!=null,d=done?v.gclk-a.end:0;
  var q=still?.75:sat((v.gclk-a.at)/a.span),spread=still?1:out(d/.27);
  var c=a.big?red:iris;
  g.save();g.globalAlpha*=1-ramp((d-.55)/.84);
  for(var i=0;i<a.tiles.length;i++){
    var b=a.tiles[i],x=b[0]*16+8,y=b[1]*16+8;
    var n=(Math.abs(x-a.x)+Math.abs(y-a.y))/16,z=done?1:.17+.72*ramp((q-.17*n)/.55);
    place(g,x,y,0,z);
    g.globalAlpha*=done?.77:.67;
    poly(g,ink,[-8,0,-7,-6,1,-8,7,-6,8,3,6,7,-2,8,-8,6]);
    if(done)poly(g,c,[-8,1,-1,-2,0,-6,2,-1,8,-2,1,1,-2,5,-1,0]);
    else poly(g,c,[-6,-1,0,-6,6,-1,0,-4]);
    g.restore();
  }
  if(done&&!M.compact(v)){
    for(i=0;i<10;i++){
      var t=i*2*pi/10,r=(33+i%3*6)*spread;
      place(g,a.x,a.y+4,0,1);g.scale(1,.65);g.rotate(t);
      stroke(g,0,0,r,0,(i%2?1:-1)*14,6*(1-.7*spread),ink,c);
      oval(g,r,0,2,1.2,c);g.restore();
    }
  }
  g.restore();
}});
function sheet(g,s,u,small){
  g.save();g.scale(s,1);
  poly(g,ink,[-1,-9,13,-14,22,-13,27,12,12,12,0,16]);
  poly(g,indigo,[0,-7,19,-11,26,11,13,10,0,14]);
  poly(g,ochre,[0,-8,20,-12,24,9,12,9,0,13]);
  poly(g,paper,[0,-8,10,-12,20,-12,23,7,11,8,0,11]);
  poly(g,white,[0,-8,10,-12,20,-12,13,-10,0,3]);
  poly(g,ochre,[0,-9,4,-10,.7,10]);
  if(!small)for(var j=0;j<4;j++)stroke(g,3,j*4-6,19,j*4-8,-2,1.2,ochre,ochre);
  if(s<0){
    oval(g,12,-2,5,5,wine);oval(g,12,-2,4,4,red);
    poly(g,gold,[9,-2,12,-5,15,-2,12,1]);oval(g,12,-2,1,1,wine);
  }else for(var i=0;i<3;i++){
    var q=sat(u*3-i);if(!q)break;
    stroke(g,4,i*4-5,4+q*(15-3*i),i*4-8,(i%2?-4:2),2,ink,ink);
  }
  g.restore();
}
// 1쪽은 펼쳐지고, 쓰고 있는 종이만 책등 경첩에 붙어 넘어간다.
function book(g,a,w,q,small,still){
  var rise=still?1:out(q/.18),turn=ramp((q-.38)/.25),inked=ramp((q-.08)/.33);
  var open=(.18+.82*rise)*(1-.82*turn),x=q<.42?w.x*16+8:a.ox,y=q<.42?w.y*16-26-4*rise:a.oy;
  place(g,x,y,0,small?.79:.97);
  g.globalAlpha*=1-ramp((q-.55)/.18);
  g.scale(a.s*open,1);
  poly(g,wine,[-3,9,3,9,4,24,0,21,-3,25]);poly(g,red,[-1,9,3,9,3,22,0,20]);
  sheet(g,-1,inked,small);sheet(g,1,inked,small);
  if(turn>0&&turn<1&&!small){
    g.save();g.transform(cos(pi*turn),-.58*sin(pi*turn),0,1,0,0);sheet(g,1,inked,true);g.restore();
  }
  g.restore();
  if(q<.57){
    var u=inked*3,b=Math.min(2,Math.floor(u));
    place(g,x,y,0,1);g.scale(a.s,1);g.globalAlpha*=1-turn;
    feather(g,4+(u-b)*(15-3*b),-6+4*b,-.65+.16*sin(inked*14),.68,a.big?rose:lilac,small);
    g.restore();
  }
}
// 사과 양쪽을 한 조각씩 베어 물면 종이 접힌 자리에 씨가 보인다.
function apple(g,bite,small){
  if(bite===3){
    poly(g,ink,[-13,-15,0,-12,13,-15,6,-4,5,7,13,15,-13,15,-5,7,-6,-4]);
    poly(g,paper,[-11,-14,0,-10,11,-14,4,-4,4,8,10,14,-10,14,-4,8,-4,-4]);
    poly(g,red,[-11,-14,0,-11,11,-14,7,-9,0,-8,-7,-9]);
    poly(g,red,[-10,14,-6,11,6,11,10,14]);oval(g,-2,-1,1.3,2.8,ink);oval(g,2,2,1,2.5,ink);
  }else{
    g.beginPath();g.moveTo(0,-13);
    g.bezierCurveTo(-15,-24,-25,-10,-19,3);g.bezierCurveTo(-14,18,-8,20,0,16);
    g.bezierCurveTo(10,20,13,17,19,4);g.bezierCurveTo(25,-12,14,-23,0,-13);
    g.fillStyle=red;g.fill();g.strokeStyle=ink;g.lineWidth=2.6;g.stroke();
    poly(g,wine,[-13,12,-7,10,4,12,12,7,19,-5,18,4,12,15,8,17,0,15,-7,17]);
    poly(g,rose,[-17,-9,-11,-16,0,-12,10,-16,3,-11,-8,-12]);
    if(!small){
      poly(g,'#dc063e',[-9,2,5,4,15,-8,9,6,1,11]);
      oval(g,-12,-7,4.3,5.3,rose);oval(g,-13,-8,2.2,3.6,white);
      oval(g,-8,-11,1.5,1.2,white);
    }
    for(var i=0;i<bite;i++){
      g.save();g.scale(i?-1:1,1);
      g.beginPath();g.moveTo(15,-13);g.quadraticCurveTo(5,-13,8,-5);
      g.quadraticCurveTo(3,1,9,4);g.quadraticCurveTo(6,11,13,13);
      g.bezierCurveTo(20,6,24,-6,15,-13);g.fillStyle=paper;g.fill();g.stroke();
      poly(g,ochre,[14,-11,18,-5,16,5,12,11,14,5,15,1]);g.restore();
    }
  }
  poly(g,ink,[-1,-12,-3,-22,2,-25,4,-23,1,-20,2,-12]);
  poly(g,ochre,[0,-12,-2,-22,2,-24,0,-20]);
  if(!bite){
    poly(g,pine,[0,-19,7,-27,18,-26,10,-18]);poly(g,leaf,[1,-20,8,-26,16,-25,10,-21]);
    poly(g,light,[1,-20,8,-26,16,-25,8,-24]);
  }
}
// 1장의 양 끝이 모여 마름모가 된다. 양옆 먹깃은 마지막 순간 접혀 안쪽으로 내리친다.
function fold(g,t,big){
  var x=19-11*t,y=13+3*t,c=big?red:indigo;
  poly(g,ink,[0,-y-3,x+2,-y,13,9,0,17,-13,9,-x-2,-y]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,s>0?paper:white,[0,-y-1,x,-y+1,11,8,0,15]);
    poly(g,s>0?c:ochre,[0,15,x,-y+1,11,8]);poly(g,c,[0,15,0,-9,2+t*6,-y+2]);
    poly(g,s>0?gold:lilac,[0,15,0,-9,2,-10]);g.restore();
  }
}
function wings(g,t,d,big,small){
  var open=out(t),drop=ramp(d/.24),k=(.13+.87*open)*(1-.58*drop);
  var n=small?4:8;
  for(var s=-1;s<=1;s+=2){
    place(g,s*6,-3,0,1);g.scale(s*k*.96,k);
    g.rotate(-.51*(1-open)+drop*.95);
    for(var i=n-1;i>=0;i--){
      var m=i/(n-1),x=6+25*m,y=-10*sin(m*pi*.69);
      feather(g,x,y,1.12-1.27*m,1.08-.32*sin(pi*m),big?rose:lilac,small);
    }
    poly(g,ink,[-3,-3,23,-17,50,-19,29,-7,18,-6,11,4,-1,8]);
    poly(g,big?red:iris,[-3,-3,23,-17,50,-19,21,-13]);
    poly(g,big?gold:white,[4,-4,22,-16,34,-16,22,-14]);g.restore();
  }
}
function fruit(g,r,t,small,still){
  var d=still?.24:t,u=out(d/.58),bite=0;
  while(bite<bites.length&&d>=bites[bite])bite++;
  var elapsed=d-(bites[bite-1]||0),kick=bite?sin(pi*sat(elapsed/.2)):0;
  var sq=.25*(1-out(d/.17)),k=(.77+.17*u)*(1-.06*bite)*(small?.72:1);
  place(g,r.x,r.y-11-22*u-9*sin(u*pi)-kick*3,
    -.38*sin(pi*u)+(bite%2?.16:-.16)*kick,k);
  g.scale(1+sq,1-sq);apple(g,bite,small);g.restore();
}
// 접힌 장은 책을 떠난 순간부터 쓴 사람의 움직임과 따로 날아간다.
function flight(g,a,q,d,small){
  var u=ramp((q-.42)/.31),open=ramp((q-.54)/.26),fall=sat((q-.76)/.24);
  var x=a.ox+(a.x-a.ox)*u,y=a.oy+(a.y-33-a.oy)*u-3*sin(pi*u);
  var drop=fall*fall,fin=a.end!=null,big=a.big;
  if(q<.42||d>.39)return;
  y+=drop*22;
  place(g,x,y,0,small?.78:1);
  g.globalAlpha*=1-ramp((d-.06)/.33);
  if(open>0)wings(g,open,d,big,small);
  if(!fin&&drop&&!small){
    for(var i=-1;i<=1;i++)stroke(g,i*9,-35*drop,i*5,1,-5*i,6*drop,big?wine:indigo,big?rose:lilac);
  }
  if(q<.79){
    var k=out((q-.42)/.15)*(1-ramp((q-.69)/.1));
    place(g,0,0,a.s*sin(pi*u)*.6,k);fold(g,open,big);g.restore();
  }
  if(open>0&&!(big&&fin)){
    var grow=ramp((q-.65)/.14);
    place(g,0,0,big?.18*(drop-1):0,grow);
    if(big)apple(g,0,small);
    else{
      poly(g,ink,[0,12,-8,-4,0,-18,8,-4]);
      poly(g,gold,[0,10,-6,-4,0,-16,6,-4]);poly(g,white,[0,9,-5,-4,0,-14]);
      oval(g,0,-3,2.3,2.3,ink);poly(g,ink,[-.9,-4,0,10,1,-4]);
    }
    g.restore();
  }
  g.restore();
}
function impacts(g,a,v,d,small){
  var bright=1-ramp(d/.32);
  if(bright<=0||v.calmN)return;
  for(var i=0;i<Math.min(a.hits.length,small?3:7);i++){
    var h=a.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var s=i%2?-1:1,k=bright*(a.drain[h.id]?1:.65);
    place(g,h.x,h.y-4,s*.36,1);
    stroke(g,0,-23*k,0,17*k,0,7*k,a.big?red:iris,white);
    poly(g,white,[-8*k,0,0,-1,9*k,0,0,2]);g.restore();
  }
}
X.kind('folioPage',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=reduced(v),done=a.end!=null;
  var q=done?1:still?.31:sat((v.gclk-a.at)/a.span),d=done?v.gclk-a.end:0;
  if(!done&&q<.73)book(g,a,w,q,small,still);
  if(!still)flight(g,a,q,d,small);
  if(!done)return;
  if(a.big&&a.hits.length&&d<(small?.53:1.89)){
    var t=small?sat((d-.24)/.29):sat((d-1.54)/.35);
    var k=still?1:out(d/.58);
    g.save();g.globalAlpha*=1-t;
    fruit(g,{x:a.x-44*a.s*k,y:a.y},d,small,still);g.restore();
  }
  impacts(g,a,v,d,small);
}});
// 실제로 꽂힌 뒤에만 깃과 사과 조각이 흩어진다. 속대가 남는 동안 다시 내리치지는 않는다.
M.solo.ryuk={floor:0,delay:.015,span:1.87,
  scene:function(g,p){
    var a=p.folio,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end!=null)return;
    for(var s=-1;s<=1;s+=2){
      var k=out(p.h),x=a.x+s*(34-26*p.h),y=a.y+6;
      feather(g,x,y,s>0?-.45:-2.5,.21+.51*k,a.big?rose:iris,false);
    }
  },
  draw:function(g,p,t,v){
    var a=p.folio,w=a&&a.end!=null&&M.visibleCaster(v,a);
    if(!w||!a.hits.length||reduced(v))return;
    var x=a.x-44*a.s,y=a.y-32,d=v.gclk-a.end;
    for(var i=0;i<9;i++){
      var s=i%2?-1:1,q=sat(t*1.49-.044*i);
      if(q<=0||q>=1)continue;
      var h=sin(pi*q),z=a.x+s*((12+i*5)*out(q)+5*sin(q*11+i));
      feather(g,z,a.y+19*q-(32+i%4*7)*h,i+q*4,.52*h,i%3?iris:rose,true);
    }
    for(i=0;i<3;i++){
      var u=sat((d-bites[i])/.37);
      if(!u||u>=1)continue;
      for(var j=0;j<6;j++){
        s=i===0?1:i===1?-1:(j%2?-1:1);
        place(g,x+s*(12+(11+3*j)*u),y+(j-3)*4+23*u*u-11*sin(pi*u),j+u*4,1-u);
        poly(g,j%2?rose:paper,[0,-3,5,0,0,4,-2,0]);g.restore();
      }
    }
  }
};
})(DS);
