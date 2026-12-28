// 모자가 열리면 무대 양옆에서 끈을 당긴다. 매듭과 깃에 꽂은 패는 각자 풀릴 때를 따른다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#190f2d',damson='#6c1946',wine='#ab144d',red='#ff2750',rose='#ff99ac',gold='#ffba29',lemon='#fff686';
var plum='#56238d',iris='#ac54ff',lilac='#edafff',mint='#34ebdd',ice='#c8f7ff',white='#fffef1',shadow='#777bbd';
function read(c,ev,i){
  var v=c.V,e=ev[i],a=c.hat,b={at:v.gclk,hits:[],n:a.taps.length};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='status'&&(h.s==='slow'||a.big&&h.s==='mark')){
      var slow=h.s==='slow',st=M.activeStatus(c,w,ev,i,slow?0:a.power);
      if(st){
        M.clasp(c,w,'st',h.s,slow?bow:tag);
        w[slow?'snare':'seam'].full=st.t;
        (slow?a.knots:a.tags).push(h.id);
      }
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss.push({id:h.id,n:-h.v,x:w.x*16+8,y:w.y*16+7});
  }
  if(!b.hits.length||!M.visibleCaster(v,a))return;
  if(e.last)c.boom('magic').shake(a.big?.36:.22).stop(a.big?.065:.04);
  else c.sfx('flip').shake(.09);
  if(!v.calmN)c.light(a.x,a.y,e.last?52:28,a.big?lemon:lilac,e.last?.73:.42,.26);
}
// 바깥으로 잘린 범위에서도 챙은 찍은 칸 바로 위에 둔다.
function mark(c,e){
  var a=c.hat,sq=c.V.sim.sq;
  a.tiles=e.tiles;a.warn=e.dur;
  for(var i=0;i<sq.length;i++)if(sq[i].id===c.qid&&sq[i].c){
    a.x=sq[i].c[0];a.y=sq[i].c[1];break;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('zatanna',big),{guest:'zatanna',tier:big?5:4,own:1,
    motion:big?'비둘기를 날리고 끈을 세 번 당겨 패 꽂기':'모자에서 패를 쏟고 끈을 두 번 당겨 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(lilac).dim(c.e.dur+.38).sfx('whirl');
      var st=c.S.eff.find(function(h){return h.s==='mark';});
      var a=M.bindCast(c,'hat',read,{big:big,power:st&&st.p,x:Math.round(c.cx),y:Math.round(c.cy),
        owner:c.v,s:c.dx<0?-1:1,ox:c.ux*16+8,oy:c.uy*16+4,tiles:c.tiles,warn:c.e.fall||.4,
        taps:[],knots:[],tags:[],loss:[]});
      M.windup(c,'rise',.38,3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('hatStage',{a:a,dur:c.e.dur+1.1});
        c.fx('hatShow',{a:a,dur:c.e.dur+1.1});
      }
    },mark:mark,cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function spark(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-7,0,-2,-2,0,-10,2,-2,7,0,2,2,0,10,-2,2]);
  poly(g,white,[-4,0,-1,-1,0,-6,1,-1,4,0,1,1,0,6,-1,1]);g.restore();
}
function card(g,x,y,r,z,j){
  place(g,x,y,r,z);
  var c=[red,plum,wine,ink][j%4];
  box(g,ink,-7,-9,14,19);box(g,gold,-6,-8,12,17);box(g,white,-5,-7,10,15);
  box(g,c,-5,-7,2,2);box(g,c,3,6,2,2);
  if(j%4===0)poly(g,c,[-4,0,0,-5,4,0,0,5]);
  else if(j%4===1){
    oval(g,0,-2,2.4,2.4,c);oval(g,-2,1,2.2,2.2,c);oval(g,2,1,2.2,2.2,c);box(g,c,-1,1,2,4);
  }else{
    if(j%4===3){box(g,c,-1,1,2,4);g.scale(1,-1);}
    poly(g,c,[0,-2,2,-4,4,-3,4,0,0,5,-4,0,-4,-3,-2,-4]);
  }
  g.restore();
}
// 한 번 그린 비단결은 뒤집어도 테두리와 금박이 뭉개지지 않게 원래 도트로 찍는다.
var hatImage,rows=[
'........kkkkkkkkkkkkkk........',
'......kkppppppllllllllkk......',
'.....kpmllvvvvvvvpppppppk.....',
'.....kpvvmmmmmmpppppppddk.....',
'.....kdvlvvmmpppppppppddk.....',
'.....kdvlvvmmpppppppppddk.....',
'......kvlvvmpppppppppddk......',
'......kvlvvmpppppppppddk......',
'......kmvvmmppppppppdddk......',
'......kggggggggggggggggk......',
'......krrssrrrbbbbbbbbbk......',
'......kbrrsrrrrrrrrrbbbk......',
'...kkkkrbrrrrrrrrrrbbbbkkkk...',
'.kkppmkggooooooooooooogkppmkk.',
'kvlvvvpkddddddddddddddkpvllvpk',
'klmmmmmmmmpppppppppppppmmmmmdk',
'.kppvvvvmmmmmmmmmmmmmmvvvppdk.',
'..kkdddppppppppppppppppdddkk..',
'....kkkkkkkkkkkkkkkkkkkkkk....'
];
function silk(g,big){
  if(!hatImage){
    hatImage=document.createElement('canvas');hatImage.width=30;hatImage.height=19;
    var ctx=hatImage.getContext('2d'),pal={k:ink,d:'#211839',p:'#332651',m:'#554483',v:'#897aba',
      l:'#cfbdff',g:gold,o:'#c0672a',r:red,s:rose,b:wine};
    for(var i=0;i<rows.length;i++)for(var j=0;j<30;j++){
      var col=pal[rows[i][j]];if(col)box(ctx,col,j,i,1,1);
    }
  }
  g.imageSmoothingEnabled=false;g.drawImage(hatImage,-30,-29,60,38);
  poly(g,ink,[9,-5,12,-19,23,-25,21,-16,18,-15,19,-13,13,-7]);
  poly(g,big?ice:lilac,[10,-6,13,-18,22,-23,20,-17,16,-15,18,-14]);
  poly(g,white,[10,-6,15,-18,22,-23,16,-16]);
  poly(g,ink,[3,-7,10,-14,17,-7,10,0]);poly(g,gold,[4,-7,10,-13,16,-7,10,-1]);
  poly(g,big?mint:red,[6,-7,10,-11,14,-7,10,-3]);box(g,white,8,-10,3,3);
}
function dove(g,x,y,r,z,s,f){
  place(g,x,y,r,z);g.scale(s,1);
  // 두 날개가 등을 축으로 엇갈려 열리며 접힌 면이 잠깐 보인다.
  place(g,0,-1,-.22+.29*f,1);
  poly(g,ink,[-4,2,-6,-15,5,-8,9,1]);poly(g,shadow,[-3,2,-5,-13,4,-7,8,1]);
  poly(g,ice,[0,1,-5,-13,4,-7]);g.restore();
  poly(g,ink,[-16,-3,-7,-1,3,-2,6,-7,10,-7,15,-3,10,-2,5,5,-3,6,-7,4,-16,8,-13,2]);
  poly(g,white,[-14,-2,-6,0,4,-1,7,-6,10,-6,11,-3,4,4,-3,5,-7,3,-14,6,-11,2]);
  poly(g,ice,[-14,6,-11,2,4,-1,10,-4,4,4,-3,5,-7,3]);box(g,ink,8,-5,2,2);
  poly(g,gold,[10,-5,15,-3,10,-2]);poly(g,shadow,[-11,2,3,2,-3,5]);
  place(g,-3,1,-.7+.75*f,1);
  poly(g,ink,[-10,-16,3,-9,8,1,0,3,-9,-4,-7,-5,-11,-10,-8,-10]);
  poly(g,white,[-9,-14,2,-8,7,0,0,2,-8,-4,-5,-5,-9,-9,-6,-9]);
  poly(g,lilac,[-9,-14,2,-8,6,0]);poly(g,ice,[-8,-4,-5,-5,6,0,0,2]);g.restore();g.restore();
}
function walk(w,v,step){return !v.calmN&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;}
function pull(w,v){return !v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;}
function bow(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.st.slow.t/w.snare.full),x=walk(w,v,step),k=pull(w,v);
  place(g,-1+x-k,-.5-.57*x,-.18*x-.25*k,.66+.21*f);
  box(g,damson,-4,-1,10,3);box(g,rose,-4,-1,10,1);
  g.translate(-3,0);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    if(!M.compact(v))poly(g,red,[0,0,3,-1,5+3*f,3-2*x,5,3,5,5]);
    poly(g,wine,[0,0,4,-4,6,-3,6,2,4,3]);poly(g,red,[0,0,4,-3,5,-2,5,2]);
    box(g,rose,3,-2,2,1);g.restore();
  }
  box(g,gold,-1.5,-1.5,3,3);g.restore();
}
function tag(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.st.mark.t/w.seam.full),k=pull(w,v),x=walk(w,v,step);
  var h=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  card(g,-4-x,-6+k-h,.32+.3*x-.77*k+.54*h,.39+.18*f,0);
}
// 무대 바닥의 금테는 예고 칸을 벗어나지 않는다. 끈은 실제로 맞는 순간마다 새로 팽팽해진다.
X.kind('hatStage',{L:0,draw:function(g,p,r,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0;if(d>=.46)return;
  var t=v.calmN?1:out((v.gclk-a.at)/.39),x=a.x*16+8,y=a.y*16+8;
  var b=a.taps[a.taps.length-1],k=b&&!v.calmN?1-ramp((v.gclk-b.at)/.27):0;
  g.save();g.globalAlpha*=1-ramp(d/.46);
  for(var i=0;i<a.tiles.length;i++){
    var q=a.tiles[i],u=q[0]*16+8,w=q[1]*16+8,z=5+2*t;
    place(g,u,w,0,z);g.globalAlpha*=.42+.21*k;
    box(g,a.big?damson:plum,-1,-1,2,2);
    poly(g,k>.5?white:a.big?gold:lilac,[0,-1,1,0,0,1,-1,0]);
    poly(g,plum,[0,-.8,.8,0,0,.8,-.8,0]);g.restore();
  }
  for(i=-1;i<=1;i+=2)for(var j=-1;j<=1;j+=2){
    stroke(g,x+i*38*t,y,x,y+j*38*t,i*j*(18-31*k),5+3*k,i===j?red:iris,i===j?rose:ice);
    spark(g,x+i*38*t,y,0,.7,gold);
  }
  g.restore();
}});
function hits(g,a,v,small){
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],t=(v.gclk-b.at)/.28;if(t>=1)break;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      var s=(j+i)%2?1:-1,k=v.calmN?.5:out(t);
      var x=w.u.dead?h.x:w.x*16+8,y=w.u.dead?h.y:w.y*16+7;
      place(g,x,y,0,1);g.globalAlpha*=1-t*t;
      if(!small){
        stroke(g,0,6,s*(12-7*k),-16,22-8*k,6,red,rose);
        stroke(g,0,6,-s*(12-7*k),-16,-22+8*k,6,iris,lilac);
      }
      spark(g,0,0,s*(.6-.4*k),(b===a.end?1.58:1.14)*(1-.62*k),s===1?gold:mint);g.restore();
    }
  }
}
// 깎인 양만큼 금빛 조각이 낮게 떨어진다. 게이지가 비어 있으면 나오지 않는다.
function coins(g,a,v,d){
  if(d>.62)return;
  var f=v.calmN?.5:ramp(d/.62);
  for(var j=0;j<a.loss.length;j++){
    var h=a.loss[j],w=v.vu[h.id],n=Math.ceil(h.n/15);if(!w||w.gone||w.u.veil)continue;
    place(g,h.x,h.y,0,1);g.globalAlpha*=1-ramp((d-.37)/.25);
    for(var i=0;i<n;i++){
      var x=(i-(n-1)/2)*(4+6*f),y=15*f-(8+i*2)*sin(pi*f);
      box(g,damson,x-2,y-3,4,6);box(g,gold,x-2,y-2,4,4);box(g,white,x-2,y-2,2,2);
    }
    g.restore();
  }
}
X.kind('hatShow',{L:1,draw:function(g,p,r,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;if(d>=.96)return;
  var still=v.calmN,small=M.compactCast(v),q=still?1:out(t/a.warn),b=a.taps[a.taps.length-1];
  var k=b&&!still?1-ramp((v.gclk-b.at)/.28):0,x=a.x*16+8,y=a.y*16+8;
  var u=x+(a.ox-x)*(1-q),w=y-30+(a.oy-y+30)*(1-q)-15*sin(q*pi);
  if(d<.52){
    var f=still?0:ramp(d/.52),size=(a.big?1.13:1)*(.28+.72*q)*(1-.86*f);
    place(g,u,w+8*k-13*f,a.s*(1-q)*2.5+(still?0:.11*sin(t*9)+.55*f),size);
    g.globalAlpha*=1-ramp((d-.23)/.29);g.scale(1+.2*k,1-.3*k);
    silk(g,a.big);
    if(!small){
      for(var j=0;j<6;j++)spark(g,cos(j*1.1+t)*34,-10+sin(j*1.1+t)*15,.18,.35+.25*sin(10*t+j),lemon);
    }
    g.restore();
  }
  // 모자에서 흘러나온 패는 바깥쪽으로 떨어져 마지막에 묶인 발목을 가리지 않는다.
  if(!small&&t>.16&&d<.57){
    var n=a.big?8:6;
    for(var i=0;i<n;i++){
      var h=(t*1.17+i/n)%1,s=i%2?-1:1,m=sin(pi*h);
      var l=u+s*(8+34*sin(pi*h*.83)+8*cos(i*2.2)+22*out(d/.56)),y1=w+(76+8*sin(i))*h;
      place(g,l,y1,0,1);g.globalAlpha*=sat(m*3)*out((t-.16)/.17)*(1-ramp(d/.57));
      if(a.big&&i%5===0)dove(g,0,0,.13,.66,s,sin(24*t+i));
      else card(g,0,0,s*(h*4+i),.76,i);
      g.restore();
    }
  }
  hits(g,a,v,small);
  if(a.end)coins(g,a,v,d);
}});
M.solo.zatanna={floor:0,delay:.08,span:.98,
  scene:function(g,p){
    var a=p.hat,w=a&&a.owner;if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    for(var i=0;i<4;i++)spark(g,p.x+sin(i*2+p.t*5)*16,p.y-15-7*i,p.t,.42,lilac);
  },
  draw:function(g,p,t,v){
    var a=p.hat;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var x=a.x*16+8,y=a.y*16+8,f=out(t*.96);
    // 양쪽으로 빠져나온 비둘기가 한 번 엇갈리고 나서 표식을 단 적에게 패를 내려놓는다.
    for(var i=-1;i<=1;i+=2){
      var u=x+i*(66*f-9),w=y-22+50*sin(t*pi)-18*t;
      stroke(g,x,y-24,u,w,34*i,7*(1-t),iris,ice);
      dove(g,u,w,.42-.91*t,1.06+.28*sin(t*pi),i,sin(24*t+i));
    }
    for(i=0;i<a.tags.length;i++){
      var o=v.vu[a.tags[i]],r=o&&M.worn(v,o,'seam');if(!r||r.a!==a)continue;
      var k=ramp((t-.15)*1.85),s=i%2?1:-1;
      if(k>=1)continue;
      g.save();g.globalAlpha*=1-ramp((k-.58)/.42);
      card(g,x+(o.x*16+8-4*(o.u.face<0?-1:1)-x)*k+s*22*sin(pi*k),y-24+(o.y*16-y+22)*k,s*(1-k)*2,.74-.28*k,0);
      g.restore();
    }
  }
};
})(DS);
