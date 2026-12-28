// 금실을 감은 북. 다섯 타는 격자를 죄고, 열 타는 색실을 한 가닥씩 걸었다가 자른다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#24132e',wine='#7a214c',berry='#be286c',pink='#ff569b',blush='#ffd1e0';
var brass='#a24c27',gold='#ffb53f',cream='#fff1ad',white='#fffef6',steel='#6e5382';
var colors=[pink,'#ffb943','#68ffd4','#65caff','#d898ff'];
function read(c,events,i){
  var a=c.loom,v=c.V,e=events[i],b={at:v.gclk,x:e.from[0]*16+8,y:e.from[1]*16+8,hits:[],loss:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    var x=w.x*16+8,y=w.y*16+8;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss.push({id:h.id,x:x,y:y,n:-h.v});
    if(w.u.dead)continue;
    if(h.t==='status'&&h.s==='slow'&&w.u.st.slow&&(!c.ally||w.u.st.slow.by===a.id)){
      M.clasp(c,w,'st','slow',bind);a.slow.push(h.id);
    }
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p){
      M.clasp(c,w,'buffs','def',fray);a.torn.push(h.id);
    }
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom('yoruCut').shake(a.big?.32:.2).stop(a.big?.07:.043);
    if(!c.calm)c.light(e.from[0],e.from[1],36,pink,.63,.32);
  }else if(e.t==='beat')c.sfx('dof_str');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('doflamingo',big),{guest:'doflamingo',tier:big?5:4,own:1,
    motion:big?'다섯 북에서 색실을 내려 베고 되감기':'분홍 실을 엮어 새장을 조이기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(blush).dim(c.e.dur+.21).sfx('dof_str');
      var a=M.bindCast(c,'loom',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1,span:c.e.dur,
        plan:M.beatTimes(c.S),taps:[],slow:[],torn:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('loomFloor',{a:a,dur:a.span+.8});
        c.fx('h1_sha_doflamingo',{a:a,dur:a.span+.74});
      }
    },cancel:M.cancelCast
  });
});
// 발의 실은 발걸음을 따라가고, 끊어진 갑옷의 실밥은 맞을 때만 벌어진다.
function bind(g,a,w,v,front,spn,pose,step){
  var q=v.calmN?0:sin((step||0)*pi*.5);
  place(g,0,-1,0,1);
  poly(g,ink,[-7,-2,-1,-1,6,-3,7,0,2,1,-6,0]);
  poly(g,a.big?colors[2]:blush,[-6,-1.7,0,-.6,6,-2,6,-1,0,.6]);
  poly(g,berry,[-4,-1,-2,-3,0,-1,-2,1]);
  poly(g,pink,[-3,-1,-5,2+q,-8,2,-5,1]);
  g.restore();
}
function fray(g,a,w,v){
  var q=v.calmN||!w.hit||w.hit.t<=0?0:sin(w.hit.t*pi);
  place(g,4,-7,0,1);
  poly(g,ink,[-4,-2,0,-3,-1,0,3,-2,4,1,1,4,-2,2]);
  poly(g,gold,[-3,-2,-1,-2,-2,1,2,-1,0,2,-2,2]);
  for(var j=0;j<2;j++)stroke(g,-2,j,6+j*2+q*2,1+j*2-q,j?3:-4,1.6,berry,j?white:pink);
  g.restore();
}
// 가는 실도 초원에서 끊겨 보이지 않도록 어두운 밑실과 빛을 받은 가닥을 같은 곡선으로 뽑는다.
function silk(g,x,y,tx,ty,h,k,col,w,small){
  g.beginPath();g.moveTo(x,y);
  g.bezierCurveTo(x+(tx-x)*.27+h,y+(ty-y)*.24+k,x+(tx-x)*.71+h,y+(ty-y)*.66+k,tx,ty);
  g.lineWidth=w+1.05;g.strokeStyle=wine;g.stroke();
  g.lineWidth=w;g.strokeStyle=col;g.stroke();
  if(!small&&w>=1.4){g.lineWidth=.55;g.strokeStyle=white;g.stroke();}
}
// 금속 끝장식, 나무 테, 비단 실패의 빗금. 풀릴 때와 감길 때 빗금이 반대로 흐른다.
function shuttle(g,x,y,r,z,col,q,small){
  place(g,x,y,r,z);
  poly(g,ink,[-15,0,-10,-5,-6,-6,6,-6,10,-5,15,0,10,5,6,6,-6,6,-10,5]);
  poly(g,brass,[-13,0,-9,-4,9,-4,13,0,9,4,-9,4]);
  poly(g,gold,[-13,0,-9,-4,9,-4,13,0,9,-1,-9,-1]);
  poly(g,cream,[-12,0,-9,-4,-7,-4,-8,-2]);
  for(var i=-1;i<=1;i+=2){
    g.fillStyle=gold;g.fillRect(i*7-1,-5,2,10);
    poly(g,cream,[i*8,-4,i*6,-5,i*6,0,i*8,-1]);
    oval(g,10*i,0,1.1,1.35,ink);
  }
  poly(g,wine,[-6,-5,6,-5,6,5,-6,5]);
  poly(g,col,[-5,-4,5,-4,5,2,0,4,-5,3]);
  if(!small){
    for(i=0;i<3;i++){
      var d=-5+(i+q%1)*2.7;
      poly(g,blush,[d,3,d+1,-4,d+2,-4,d+.6,3]);
    }
  }
  poly(g,white,[-5,-3,4,-3,2,-1,-5,-2]);
  g.restore();
}
function pin(g,x,y,z,r,col){
  place(g,x,y,r,z);
  poly(g,ink,[0,2,-4,-10,-2,-20,2,-20,4,-10]);
  poly(g,steel,[0,0,-3,-11,-1,-19,1,-19,3,-11]);
  poly(g,white,[0,0,-3,-11,-1,-19,0,-19]);
  poly(g,col,[0,-3,0,-19,2,-12]);
  oval(g,0,-15,1,2.8,ink);g.restore();
}
function frame(a,v){
  var w=v.vu[a.id],b=a.end||a.taps[a.taps.length-1]||a;
  var x=!a.end&&w?w.x*16+8:b.x,y=!a.end&&w?w.y*16+8:b.y,still=v.calmN;
  var age=a.end?v.gclk-a.end.at:0,t=still?0:v.gclk-a.at;
  var top=Math.max(19,Math.min(40,y-v.cam.y-9));
  return {x:x,y:y,top:top,small:M.compact(v),still:still,t:t,d:age,
    open:still?1:out((t+.015)/(a.big?.23:.155)),reel:still?0:ramp((age-.093)/.46),
    pull:still?0:ramp((t-a.plan[a.big?4:2])/(a.span-a.plan[a.big?4:2]))};
}
// 한 쌍의 북이 둘레를 반씩 돌며 꼬아 올린다. 새장 뒤의 실과 앞의 실 사이에 적이 선다.
function trap(g,a,f,front){
  var r=(49-14*f.pull)*(1-f.reel)*f.open,y=-f.top*f.open*(1-f.reel);
  var n=f.small?3:5,bias=(f.pull-.5)*.48;
  for(var i=0;i<n;i++){
    var u=(i+.5)/n*pi+(front?0:pi),x=cos(u+bias)*r,h=sin(u+bias)*r*.66;
    var side=i%2?1:-1,col=front?i%2?pink:blush:berry;
    var spread=x*.42+side*13*(1-f.pull);
    if(f.d>.075&&!f.still){
      var end=1-f.reel,xx=x+side*9,endY=y+(h-y)*end,tip=x*end+side*12*sin(f.reel*pi);
      silk(g,side*3,y,tip,endY,spread*end,-8*end,col,1.35,f.small);
      stroke(g,xx,h,xx+side*9*end,h+12*end,5,1.7*end,pink,white);
    }else{
      silk(g,side*3,y,x,h,spread,-8*f.open,col,1.5,f.small);
      if(!f.small&&i%2===0)silk(g,side*3,y,x,h,-spread*.34,6,pink,.7,true);
      if(front)pin(g,x,h,.55,-x*.009,pink);
    }
    if(i<n-1&&!f.reel){
      var z=u+pi/n;
      silk(g,x,h,r*cos(z+bias),r*.66*sin(z+bias),0,front?2:-2,col,1.4,f.small);
    }
  }
  if(front){
    var distance=11+24*(1-f.open)+3*sin(12*f.t);
    for(var s=-1;s<=1;s+=2){
      var q=f.open+f.pull-f.reel*2;
      shuttle(g,s*distance,y+4,-s*(.36+(1-f.open)*1.1),.79,s>0?pink:blush,q*2,f.small);
    }
    poly(g,ink,[-6,y,0,y-8,6,y,0,y+10]);
    poly(g,gold,[-4,y,0,y-6,4,y,0,y+8]);
    poly(g,white,[-2,y,0,y-4,2,y,0,y+4]);
  }
}
// 다섯 북은 첫 다섯 타에 잇달아 실을 건다. 다음 다섯 타에는 각각의 바늘이 바닥을 찍는다.
function loom(g,a,f,front){
  var span=(1-f.reel)*f.open,count=a.taps.length,t=f.t,i;
  var lift=-15*f.reel;
  // 나무 가로대의 금테를 따라 북이 벌어지고, 바늘이 돌아오면 가로대도 함께 접힌다.
  if(front&&span>0){
    place(g,0,lift,0,span);
    poly(g,ink,[-52,-f.top+9,-34,-f.top+1,-21,-f.top-6,0,-f.top-9,21,-f.top-6,34,-f.top+1,52,-f.top+9,0,-f.top+2]);
    poly(g,brass,[-44,-f.top+6,-21,-f.top-5,0,-f.top-8,21,-f.top-5,44,-f.top+6,0,-f.top]);
    poly(g,gold,[-31,-f.top,-20,-f.top-5,0,-f.top-8,20,-f.top-5,31,-f.top,0,-f.top-6]);
    g.restore();
  }
  for(i=0;i<5;i++){
    var j=i-2,col=colors[i],p=j*21*span,k=lift-(f.top-2*j*j)*span;
    var cast=a.taps[i],cut=a.taps[i+5];
    var start=f.still?1:cast?out((t-(cast.at-a.at)+.03)/.17):.08;
    var u=f.still?0:cut?1:ramp((t-a.plan[i+5]+.126)/.126);
    var needleX=(j*12+10*sin(5*t+i)*(1-u))*span;
    var needleY=k+14+(20-k+lift)*start*(.45+.55*u)-32*f.reel;
    var wind=sin(7*t+j)*9*(1-u);
    if(!front){
      silk(g,p,k,needleX,needleY,wind,3,col,2.1,f.small);
      if(!f.small&&count>i){
        var across=(j*17+20*sin(t*3+i))*(1-f.reel);
        silk(g,needleX,needleY,across,27-2*j*j,wind,4,col,1.1,true);
      }
      if(!cut&&cast&&u===0&&!f.still)pin(g,needleX,needleY,.68,.15*j,col);
      if(cut&&cut.hits.length){
        var w=1-ramp((t-(cut.at-a.at)-.09)/.3);
        if(w>0)stroke(g,p,k+8,needleX,needleY,0,w*9,ink,col);
      }
      continue;
    }
    var age=cut?t-(cut.at-a.at):0;
    if(cut&&cut.hits.length&&age<.27&&!f.still){
      var z=1-ramp(age/.27);
      stroke(g,p,k,needleX,needleY+5,3,8*z,col,white);
    }
    if(u>0||f.still){
      silk(g,p,k,needleX,needleY,wind,3,col,1.45,f.small);
      pin(g,needleX,needleY,.91-.28*f.reel,.072*j,col);
    }
    shuttle(g,p,k,.08*j+sin(t*6+j)*.12,.69*(.57+.43*span),col,(start+u-2*f.reel)*2,f.small);
  }
}
// 마지막에 남은 실을 실제로 맞은 자리에서 뽑는다. 앞선 매듭의 흔적이 새 표적을 쫓아가지 않는다.
function contact(g,a,f,v){
  for(var k=a.taps.length-1;k>=0;k--){
    var b=a.taps[k],age=v.gclk-b.at,final=b===a.end;
    if(age>(final?.52:.142)||k<a.taps.length-(f.small?1:2))break;
    var fade=1-ramp((age-(final?.13:.037))/(final?.39:.105));
    var tight=f.still?1:out((age+.02)/.11),col=a.big?colors[k%5]:pink;
    g.save();g.globalAlpha*=fade;
    for(var j=0;j<b.hits.length&&j<12;j++){
      var p=b.hits[j],s=(j+k)%2?1:-1;
      place(g,p.x,p.y,0,1);g.scale(a.s*s,1);
      var x=final?12:8,h=final?8:4;
      stroke(g,-x,h,x*tight,-h*tight,-2,final?3.4:2,col,white);
      if(final){
        stroke(g,-x,-h,x*tight,h*tight,1.6,1.8,col,white);
        if(!f.small){
          var d=out(age/.46);
          for(var i=-1;i<=1;i+=2){
            place(g,i*(6+11*d),5-10*d,2*d*i,1-d*.83);
            poly(g,col,[-2,0,-1,-4,2,-8,1,-3,3,-3,0,2]);
            poly(g,white,[-2,0,0,-2,1,-5]);g.restore();
          }
        }
      }
      g.restore();
    }
    g.restore();
  }
}
X.kind('loomFloor',{L:0,draw:function(g,p,z,time,v){
  var a=p.a;if(a.cut)return;
  var f=frame(a,v);if(f.d>.78)return;
  place(g,f.x,f.y,0,1);g.scale(a.s,1);g.globalAlpha*=1-ramp((f.d-.25)/.53);
  if(a.big)loom(g,a,f,false);else trap(g,a,f,false);
  if(!f.small){
    for(var i=0;i<5;i++){
      var col=a.big?colors[i]:berry,h=f.open*2*pi/5*i+f.t*.4;
      var x=cos(h)*42,y=sin(h)*31;
      stroke(g,x,y,x-12*sin(h),y+9*cos(h),1,2,col,white);
    }
  }
  g.restore();
  if(!f.small)for(i=0;i<a.taps.length;i++){
    var b=a.taps[i],age=v.gclk-b.at;if(age>.36)continue;
    for(var k=0;k<b.loss.length&&k<9;k++){
      var loss=b.loss[k],u=out(age/.36);
      stroke(g,loss.x,loss.y+4,loss.x-14*a.s*u,loss.y+17*u,8,3*(1-u),gold,cream);
    }
  }
}});
X.kind('h1_sha_doflamingo',{L:1,draw:function(g,p,z,time,v,x,y){
  var a=p.a;
  if(!a){shuttle(g,x,y,p.still?0:z*2,.9,p.up?colors[2]:pink,z,p.lean);return;}
  if(a.cut)return;
  var f=frame(a,v);if(f.d>.7)return;
  contact(g,a,f,v);
  place(g,f.x,f.y,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-ramp((f.d-.24)/.36);
  if(a.big)loom(g,a,f,true);else trap(g,a,f,true);
  g.restore();
}});
M.solo.doflamingo={floor:1,delay:.04,span:.71,
  scene:function(g,p){
    var a=p.loom;if(!a||a.cut||a.end)return;
    var b=a.taps[a.taps.length-1];if(!b)return;
    var k=1-ramp((p.t-b.at+a.at)/.19);
    for(var j=0;j<b.hits.length&&j<7;j++){
      var h=b.hits[j];
      stroke(g,p.x,p.y+3,h.x,h.y,5*k,1.8*k,a.big?colors[j%5]:pink,white);
    }
  },
  draw:function(g,p,t,v){
    var a=p.loom;if(!a||a.cut||!a.end)return;
    for(var j=0;j<a.end.hits.length&&j<9;j++){
      var h=a.end.hits[j],w=v.vu[h.id];
      if(!w||!w.splinter||w.splinter.a!==a||!M.worn(v,w,'splinter'))continue;
      var x=w.x*16+8,y=w.y*16+12,u=out(t);
      var tx=x+(a.end.x-x)*u,ty=y+(a.end.y-y)*u;
      silk(g,x,y,tx,ty,13*a.s*sin(t*pi*2+j),14*(1-u),colors[j%5],1.3,false);
    }
  }
};
})(DS);
