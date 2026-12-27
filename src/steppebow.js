// 초원의 바람. 짧게 세 번 놓는 활시위와 첫 화살로 겨눈 이들을 따라가는 일곱 갈래 돌개바람.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat;
var ink='#19152f',wine='#882642',red='#ff4529',wood='#8e4620',gold='#ffb433',sun='#fff598';
var sea='#18398f',blue='#078df0',ice='#75faff',white='#fffffc',pi=Math.PI;
function visible(w){return w&&!w.gone&&!w.u.veil&&!w.u.dead;}
function read(c,es,i){
  var a=c.steppe,b=a.waves[a.waves.length-1],ids=es[i].ids||[];
  if(a.big&&a.waves.length===1)a.lock=ids.slice();
  while(++i<es.length){
    var e=es[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(a.fin&&e.t==='buff'&&e.id===a.id&&e.s==='quick'&&e.p>0)a.quick=w.u.buffs.quick;
    if(ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      b.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+8});
    if(a.fin&&e.t==='status'&&e.s==='slow'&&w.u.st.slow)a.slow.push({id:e.id,b:w.u.st.slow});
  }
  if(!b.hits.length)return;
  if(a.fin)c.boom('arrow').shake(a.big?.22:.12).stop(a.big?.046:.023);
  else if(!a.big||a.waves.length%2)c.sfx('arrow');
}
function volley(c,last){
  var a=c.steppe;
  a.fin=last;a.waves.push({at:c.V.gclk,hits:[]});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('genghis',big),{guest:'genghis',tier:big?5:4,own:1,
    motion:big?'첫 화살을 따라 일곱 번 휘몰아치기':'활시위를 세 번 당겨 흩어 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.71:.58).castPose(big?ice:gold).sfx('wind');
      var b=c.S.beats,t=c.S.tempo,plan=[];
      for(var j=0;j<t.pieces[0];j++)plan.push(D.ultPart({tempo:t,at:b,bi:0,sub:j}).at);
      var a=M.bindCast(c,'steppe',read,{big:big,plan:plan,waves:[],slow:[],tiles:c.tiles,
        sign:c.dx<0?-1:1,x:c.ux*16+8,y:c.uy*16+8,fin:false});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        c.fx('steppeWind',{a:a,dur:c.e.dur+.97});
        c.fx('steppeBow',{a:a,dur:c.e.dur+.91});
      }
    },
    beat:function(c,i,last){volley(c,last);},pulse:function(c){volley(c,false);},cancel:M.cancelCast
  });
});
// 활의 양 끝이 뒤로 휘면 시위의 가운데도 함께 따라온다.
function bow(g,big,q,small){
  var h=big?ice:sun,col=big?blue:wood,k=5*q;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    B.line(g,-9-14*q,0,-8-k,24,2,ink,1);B.line(g,-9-14*q,0,-8-k,24,.85,h,1);
    poly(g,ink,[0,-2,6,5,5,11,-5-k,20,-2-k,29,-10-k,24,-11-k,18,-2,9,-4,1]);
    poly(g,col,[0,0,4,5,3,11,-7-k,20,-5-k,26,-9-k,23,-9-k,19,0,10,-2,3]);
    poly(g,gold,[0,0,4,5,3,11,-7-k,20,1,9]);poly(g,h,[-8-k,19,1,9,-1,7]);
    poly(g,sun,[-7-k,20,-5-k,26,-9-k,23]);
    if(!small&&big){
      poly(g,ink,[3,4,11,7,9,16,-2,21,5,13]);
      poly(g,ice,[5,6,10,8,8,15,1,19,7,13]);
      poly(g,white,[6,7,10,8,7,13]);
    }
    g.restore();
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,3.8,3.8,gold);oval(g,0,0,2.9,2.9,big?sea:wine);
  B.spark(g,0,0,3,h,1);
}
function arrow(g,x,y,r,z,big,small){
  place(g,x,y,r,z);
  var c=big?blue:red,h=big?ice:sun;
  if(!small)stroke(g,-35,0,-4,0,1,4,c,h);
  poly(g,ink,[-22,-4,-14,-1.5,-6,-1.5,-8,-4,1,0,-8,4,-6,1.5,-14,1.5,-22,4,-20,0]);
  poly(g,c,[-21,-3,-14,-1,-14,1,-21,3,-19,0]);
  poly(g,h,[-19,-.8,-4,-.8,-4,.8,-19,.8]);
  poly(g,h,[-7,-3,0,0,-7,3,-5,0]);poly(g,white,[-7,-3,0,0,-5,0]);
  g.restore();
}
// 기본은 겨눈 칸으로 퍼지고, 각성은 첫 판정 명단에 든 적이 움직이면 날아가는 화살도 꺾인다.
function target(v,a,i){
  if(!a.lock)return [a.tiles[i][0]*16+8,a.tiles[i][1]*16+5];
  var w=v.vu[a.lock[i]];if(visible(w))return [w.x*16+8,w.y*16+5];
}
function shoot(g,v,a,n,t,x,y,small){
  var dive=a.big&&n>0,num=a.lock?a.lock.length:a.tiles.length;
  var u=sat(1-(a.plan[n]-t)/(dive?.104:.138));
  if(!u||v.calmN)return;
  for(var i=0;i<num;i++){
    var q=target(v,a,i);if(!q)continue;
    var sx=dive?q[0]+(n%2?-24:24)*a.sign:x,sy=dive?q[1]-39:y;
    var dx=q[0]-sx,dy=q[1]-sy,h=dive?0:6+(i%3)*4;
    var tx=sx+dx*u,ty=sy+dy*u-4*h*u*(1-u);
    arrow(g,tx,ty,Math.atan2(dy-4*h*(1-2*u),dx),dive?.8:.88,a.big,small);
  }
}
// 늦게 쏠 일곱 화살을 반원 위에 하나씩 모았다가 판정 순으로 비운다.
function fan(g,a,n,t,small,calm){
  var f=calm?.76:ramp((t-a.plan[0])/(a.plan[1]-a.plan[0]-.16));
  for(var i=1;i<a.plan.length;i++){
    if(i<n)continue;
    var u=calm?1:out((f-(i-1)*.108)*3);
    if(!u)continue;
    var r=(i-4)*.44,reach=11+30*u;
    place(g,0,0,r,1);
    arrow(g,reach,0,0,.82*u,true,small);
    g.restore();
  }
}
X.kind('steppeBow',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.waves.length,b=a.waves[n-1],t=v.gclk-a.at,d=b?v.gclk-b.at:0;
  var small=M.compact(v),calm=v.calmN,big=a.big,s=a.sign;
  var left=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;
  var x=Math.max(left+24,Math.min(left+(v.W/v.k||176)-24,a.x-(big?37:27)*s));
  var y=Math.max(top+32,Math.min(top+(v.H/v.k||124)-32,a.y-(big?26:14)));
  var q=calm?.62:a.fin?0:sat((a.plan[n]-t)/(big&&n?.28:.14));
  place(g,x,y,0,big?1:.88);g.scale(s,1);
  g.globalAlpha*=1-(a.fin?ramp((d-.08)/.46):0);
  if(!small){
    var wave=calm?0:Math.sin(t*14)*4;
    stroke(g,0,5,-35,9+wave,14,8,wine,red);stroke(g,0,5,-27,13-wave,8,3,gold,sun);
  }
  bow(g,big,q,small);
  if(big&&n)fan(g,a,n,t,small,calm);
  else if(q>.92)arrow(g,0,0,0,1,big,true);
  g.restore();
  if(!a.fin)shoot(g,v,a,n,t,x,y,small);
  if(b&&d<.19){
    var k=calm?.4:out(d/.19);
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];
      place(g,h.x,h.y-3,big&&n>1?(n%2?2.1:1.05):0,1);g.scale(s,1);
      g.globalAlpha*=1-ramp(d/.19);
      stroke(g,-11+k*8,0,5+k*10,0,0,4,big?blue:red,white);
      B.spark(g,0,0,7-3*k,big?ice:sun,1);g.restore();
    }
  }
}});
// 바람은 첫 타격을 따라 돌지만 발목의 매듭은 둔화를 받은 동안만 남는다.
X.kind('steppeWind',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=a.waves[a.waves.length-1],t=v.calmN?.31:v.gclk-a.at,small=M.compact(v);
  var h=a.big?ice:sun,c=a.big?blue:wood,s=a.sign;
  g.save();
  if(a.fin)g.globalAlpha*=1-ramp((v.gclk-b.at-.46)/.44);
  if(!a.fin){
    if(!small){
      place(g,a.x,a.y+6,0,1);g.scale(s,1);
      for(var i=0;i<3;i++){
        var u=(t*2+i/3)%1,y=i*12-17;
        stroke(g,-62+35*u,y,3+39*u,y-5,-6+i*4,3,c,h);
      }
      g.restore();
    }
    if(a.lock)for(var j=0;j<a.lock.length;j++){
      var z=target(v,a,j);if(!z)continue;
      place(g,z[0],z[1]+7,0,1);g.scale(1,.64);g.rotate(t*6);
      for(var l=0;l<3;l++){
        g.rotate(pi*2/3);
        stroke(g,0,-11,10,4,-9,3,blue,ice);
      }
      g.restore();
    }
  }else{
    for(var k=0;k<a.slow.length;k++){
      var m=a.slow[k],w=v.vu[m.id];
      if(!visible(w)||w.u.st.slow!==m.b||m.b.t<=0)continue;
      place(g,w.x*16+8,w.y*16+6,0,1);
      for(var side=-1;side<=1;side+=2){
        g.scale(-1,1);
        poly(g,ink,[-12,-6,-5,-1,-9,0,-6,5,-14,0,-10,-1]);
        poly(g,ice,[-11,-4,-7,-2,-10,0,-8,3,-12,0,-9,-1]);
      }
      g.restore();
    }
    var o=v.vu[a.id];
    if(visible(o)&&a.quick&&a.quick===o.u.buffs.quick&&a.quick.t>0){
      place(g,o.x*16+8,o.y*16+7,0,1);g.scale(s,1);
      for(var r=0;r<3;r++){
        var x=(r-1)*7+5*Math.sin(12*t);
        poly(g,ink,[x-5,-4,x,-4,x+5,0,x,4,x-5,4,x,0]);
        poly(g,gold,[x-3,-3,x,-3,x+4,0,x,3,x-3,3,x+1,0]);
      }
      g.restore();
    }
  }
  g.restore();
}});
M.solo.genghis={floor:1,delay:.05,span:.78,
  scene:function(g,p){
    var a=p.steppe;if(!a||a.cut||p.landed)return;
    place(g,p.x,p.y-5,0,1);g.scale(a.sign,1);
    var y=p.aw?ice:sun;
    stroke(g,-51,-19,1,0,17,4,p.aw?sea:wood,y);
    stroke(g,-40,3,2,-3,-9-9*p.pulse,3,p.aw?blue:red,y);
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.steppe;if(!a||a.cut)return;
    var b=a.waves[a.waves.length-1];if(!b)return;
    // 마지막 화살이 닿은 자리에서만 깃이 풀려 바람에 흩어진다.
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],k=ramp(t),s=a.sign;
      place(g,h.x+s*k*(19+i*3),h.y+4-Math.sin(pi*t)*(19+5*(i%3)),s*(.7+2*t),1);
      poly(g,sea,[-15,0,-7,-5,-2,-6,6,0,-2,4,-5,2,-6,4]);
      poly(g,blue,[-13,0,-6,-4,-3,-5,5,0,-3,3,-5,1,-6,3]);
      poly(g,ice,[-11,0,-6,-4,-3,-5,4,0,-5,-2]);
      stroke(g,-16,0,6,0,0,2,gold,white);g.restore();
    }
  }
};
})(DS);
