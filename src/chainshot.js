// 쇠갈고리의 위협과 화약 연기는 첫 박자에만. 실제 피해가 난 칸으로만 불꽃을 보낸다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,cos=Math.cos,sin=Math.sin;
var ink='#100f24',plank='#512432',oak='#a9512c',red='#c72437',gold='#ffbb37',cream='#fff1bb';
var blue='#245382',steel='#8ccfe3',sky='#eaffff',sea='#088f9a',foam='#64fff6',fire='#ff551b';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function ring(g,x,y,r,col,w){
  g.beginPath();g.arc(x,y,r,0,pi*2);g.strokeStyle=col;g.lineWidth=w;g.stroke();
}
function read(c,evs,i){
  var a=c.port,shot=a.shots[a.shots.length-1],ids=evs[i].ids||[];
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var b=c.V.vu[e.id];if(!b||b.u.veil)continue;
    if(!shot&&e.t==='buff'&&e.s==='atk'&&e.p<0){
      (b.u.side===c.u.side?a.smoke:a.fear).push(e.id);
    }
    if(shot&&e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
      shot.hits.push([b.x*16+8,b.y*16+12]);
  }
}
function fireGun(c,last){
  var a=c.port;
  a.shots.push({at:c.V.gclk,hits:[]});
  c.sfx(last&&a.big?'boom':'hf_gun');
  if(last){a.done=true;c.shake(a.big?.32:.17).stop(a.big?.055:.03);}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('captainhook',big),{tier:big?5:4,guest:'captainhook',own:1,
    motion:big?'포문 네 곳이 차례로 열리고 닻이 내린다':'쇠갈고리를 걷고 권총 두 발 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      var a=c.port={big:big,at:c.V.gclk,side:c.u.side==='enemy'?-1:1,smoke:[],fear:[],shots:[],done:false,cut:false};
      c.readBeat=read;
      c.dim(.32).castPose(gold).sfx('sword');a.cast=c.v&&c.v.cast;
      var dur=c.e.dur+.83;
      c.fx('gunport',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('saltflash',{x:c.ux,y:c.uy,a:a,dur:dur});
    },
    pulse:function(c){fireGun(c,false);},
    beat:function(c,i,last){
      if(i===0){c.port.warn=c.V.gclk;c.sfx('tellTick');}
      else fireGun(c,last);
    },
    cancel:function(c){c.port.cut=true;M.cancelPose(c,c.port);}
  });
});
// 갑판에 내려앉은 갈고리가 빗장을 걷어 올리며 아래쪽에 총구가 열린다.
function hook(g,x,y,angle,k){
  place(g,x,y,angle,k);
  g.lineCap='round';
  for(var i=0;i<3;i++){
    g.strokeStyle=i===0?ink:i===1?blue:sky;g.lineWidth=i===0?7:i===1?4.6:2;
    g.beginPath();g.moveTo(0,-12);g.lineTo(0,2);g.bezierCurveTo(0,14,16,10,13,-1);g.stroke();
  }
  poly(g,ink,[6,1,15,3,12,-10]);poly(g,steel,[8,0,14,2,12,-7]);
  box(g,-4,-13,8,5,ink);box(g,-3,-12,6,3,gold);ring(g,0,-16,3,ink,4);ring(g,0,-16,3,gold,2);
  g.restore();
}
function flint(g,n,t,still){
  var kick=n&&!still?1-out(t/.25):0;
  place(g,-6*kick,0,-.23-.4*kick,1);
  poly(g,ink,[-22,10,-14,0,-16,-7,20,-7,20,2,-4,3,-7,10,-17,14]);
  poly(g,oak,[-20,10,-13,-1,9,-1,7,2,-6,2,-10,9,-17,12]);
  poly(g,gold,[-20,8,-16,13,-19,14,-22,10]);
  box(g,-14,-6,34,5,blue);box(g,-11,-6,29,1,sky);box(g,16,-7,4,7,gold);
  for(var j=0;j<2;j++)box(g,1+7*j,-6,2,5,j<n?steel:gold);
  ring(g,-4,4,3,ink,2.5);ring(g,-4,4,3,gold,1);
  box(g,-17,-10,4,8,ink);box(g,-19,-11,7,4,gold);
  box(g,-7,-5,5,5,gold);box(g,-6,-4,3,3,cream);
  g.restore();
}
function port(g,x,fired,open,recoil,wide,small){
  place(g,x,0,0,1);
  box(g,-9,-10,18,18,ink);box(g,-8,-9,16,16,plank);
  var k=1-.33*recoil,r=(wide?7:6)*k;
  oval(g,0,1,r+1,r+1,ink);ring(g,0,-open,r,fired?steel:gold,2);
  oval(g,0,-open,r-1,r-1,recoil>.58?cream:ink);
  if(!small)box(g,-2,-3,3,2,open>.98?blue:ink);
  var h=17*(1-open);
  box(g,-8,-10,16,h,red);box(g,-7,-10,2,h,fire);
  box(g,-8,-10+h,16,1,gold);box(g,-10,-10,1,18,gold);
  g.restore();
}
function hull(g,a,v,t,small){
  poly(g,ink,[-47,-14,47,-14,41,10,32,15,-31,15,-42,10]);
  poly(g,oak,[-44,-11,44,-11,39,8,30,13,-30,13,-39,8]);
  box(g,-46,-13,92,3,gold);box(g,-42,-13,84,1,cream);
  poly(g,gold,[-40,8,39,8,36,11,-38,11]);
  for(var j=0;j<4;j++){
    var f=a.shots[j],dt=f?v.gclk-f.at:0;
    port(g,j*20-30,!!f,v.calmN||f?1:ramp((t-.04-j*.13)/.17),f&&!v.calmN?1-out(dt/.24):0,j===3,small);
  }
  if(!small){
    for(j=-1;j<=1;j+=2){
      var y=v.calmN?11:11+2*sin(t*9+j);
      stroke(g,j*45,y,0,12,6,5,sea,foam);stroke(g,j*33,14,j*12,15,3,3,blue,sky);
    }
  }
}
// 작은 화면에서는 포대를 줄여서 내리고, 아래쪽이 좁을 때는 위 난간을 쓴다.
function dock(v,x,y,big){
  var left=v.cam.x,top=v.cam.y,w=v.W/v.k,h=v.H/v.k;
  var k=Math.min(1,w/111,h/106),edge=(big?48:33)*k;
  var py=y+47*k;
  if(py>top+h-20*k)py=y-47*k;
  return [Math.max(left+edge,Math.min(left+w-edge,x)),Math.max(top+23*k,Math.min(top+h-20*k,py)),k];
}
function flash(g,x,y,t,size){
  var k=(1-ramp(t/.2))*size;if(k<.05)return;
  place(g,x,y,0,k);
  poly(g,fire,[-9,0,-5,-2,-7,-9,-2,-6,0,-15,3,-5,9,-9,6,-2,11,0,3,2,0,6,-3,1]);
  poly(g,cream,[-6,0,-2,-2,0,-9,2,-2,6,0,0,3]);g.restore();
}
function muzzle(a,i){return a.big?i*20-30:13;}
X.kind('gunport',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var loc=dock(v,x,y,a.big),t=v.gclk-a.at,shots=a.shots,n=shots.length,small=M.compact(v);
  var d=n?v.gclk-shots[n-1].at:0,fade=a.done?ramp((d-.26)/.44):0;
  place(g,loc[0],loc[1],0,loc[2]);g.scale(a.side,1);
  g.globalAlpha*=(1-fade);
  if(a.big)hull(g,a,v,t,small);
  else if(t>.18||v.calmN){
    g.save();g.globalAlpha*=v.calmN?1:ramp((t-.18)/.23);
    flint(g,n,d,v.calmN);g.restore();
  }
  if(!n){
    var k=a.big?.28:.5,q=v.calmN?.6:ramp(t/k);
    g.save();g.globalAlpha*=1-ramp((q-.62)/.38);
    hook(g,-21+28*q,2-5*sin(pi*q),-.8+1.5*q,a.big?.72:1.08);g.restore();
  }
  if(n&&!v.calmN){
    var i=n-1,px=muzzle(a,i),py=a.big?-2:-8;
    flash(g,px,py,d,a.done?1.15:.76);
    if(!small)for(var j=-1;j<=1;j+=2){
      var lift=out(d/.43);
      g.save();g.globalAlpha*=1-lift;
      ring(g,px+j*lift*11,py-14*lift,2+4*lift,steel,1.6);g.restore();
    }
  }
  g.restore();
}});
X.kind('saltflash',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var loc=dock(v,x,y,a.big),small=M.compact(v),t=a.warn==null?-1:v.gclk-a.warn,i,j,b,dx,dy;
  g.save();
  if(t>=0&&t<.64){
    g.save();g.globalAlpha*=1-ramp((t-.32)/.32);
    for(i=0;i<a.fear.length;i++){
      b=v.vu[a.fear[i]];if(!b||b.u.veil||b.gone)continue;
      dx=b.x*16+8;dy=b.y*16+13;
      poly(g,red,[dx-6,dy-2,dx,dy,dx+6,dy-2,dx,dy+5]);
      stroke(g,dx-5,dy-1,dx,dy+3,0,2,gold,cream);
    }
    for(i=0;i<a.smoke.length;i++){
      b=v.vu[a.smoke[i]];if(!b||b.u.veil||b.gone)continue;
      dx=b.x*16+8;dy=b.y*16+14;
      oval(g,dx,dy,8,3,ink);oval(g,dx,dy,6,2,steel);
    }
    g.restore();
  }
  for(i=a.shots.length-1;i>=0;i--){
    var shot=a.shots[i],d=v.gclk-shot.at;if(d>.26)break;
    var k=v.calmN?.6:out(d/.26);
    g.save();g.globalAlpha*=1-k*.94;
    for(j=0;j<shot.hits.length;j++){
      var hit=shot.hits[j];dx=hit[0];dy=hit[1];
      if(!v.calmN&&(!small||j===0))
        stroke(g,loc[0]+a.side*muzzle(a,i)*loc[2],loc[1]-3,dx,dy,(i%2?1:-1)*6,3,fire,gold);
      flash(g,dx,dy,v.calmN?.045:d,small?.55:.78);
    }
    g.restore();
  }
  g.restore();
}});
// 마지막 포성이 가라앉으며 닻이 바다에 잠긴다.
M.solo.captainhook={floor:0,delay:.32,span:.91,
  scene:function(g,p){
    if(p.landed)return;
    stroke(g,p.x-10,p.y+9,p.x+10,p.y+9,5,3,ink,gold);
  },
  draw:function(g,p,t,v){
    var loc=dock(v,p.x,p.y,true),k=out(t/.68);
    place(g,loc[0],loc[1]-12+10*k,-.45*(1-k),loc[2]);
    stroke(g,0,-22,0,5,0,4,ink,gold);
    ring(g,0,-15,3,ink,4);ring(g,0,-15,3,cream,1.6);
    box(g,-11,-11,22,4,ink);box(g,-10,-10,20,2,gold);
    stroke(g,-15,-4,15,-4,19,6,ink,steel);
    for(var j=-1;j<=1;j+=2)poly(g,blue,[j*15,-6,j*17,0,j*11,-2]);
    g.restore();
    for(j=-1;j<=1;j+=2)stroke(g,loc[0],loc[1]+7,loc[0]+j*(14+23*k),loc[1]+4,5,4,sea,foam);
  }
};
})(DS);
