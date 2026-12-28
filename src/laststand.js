// 계백. 칼집을 젖히고 고리자루칼을 뽑는다. 둘레 두 칸에 아군이 없을 때에만 거꾸로 한 번 더 돈다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var oval=P.oval,poly=P.poly,place=P.place,out=P.out,ramp=P.ramp,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#21152b',steel='#77a5c5',ice='#c6f5ff',white='#ffffef';
var wine='#74142c',red='#d62e25',fire='#ff7636',gold='#ffc24a',pale='#fff2ad',clay='#95462a';
// 두 번 벨 때도 엔진의 박자는 하나다. 되베기의 조건은 범위를 다시 재지 않고 wiMore 사건으로 읽는다.
function read(c,events,i){
  var a=c.stand,ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.id===c.u.id){
      if(e.t==='wiMore'&&e.k==='alone')a.back=e.n;
      if(e.t==='buff'&&e.s==='atk'&&e.p>0)a.atk=c.u.buffs.atk;
      continue;
    }
    var w=c.V.vu[e.id];
    if(!w||w.u.veil||ids.indexOf(e.id)<0||!(e.v>0))continue;
    if(e.t!=='shd'&&(e.t!=='hit'||e.by!==c.u.id||e.type==='reflect'))continue;
    var b=a.marks[e.id]||(a.marks[e.id]={x:w.x*16+8,y:w.y*16+6,n:0,blocked:0});
    if(e.t==='shd')b.blocked+=e.v;
    else b.n++;
  }
  if(a.back)c.sfx('soroCut');
  if(Object.keys(a.marks).length)c.shake(a.big?.24:.12).stop(a.big?.047:.024);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gyebaek',big),{tier:big?5:4,guest:'gyebaek',own:1,
    motion:big?'억새를 가른 고리자루칼이 황산벌에 꽂힌다':'칼집에서 뽑아 한 바퀴 베고 혼자면 되벤다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      c.dim(big?.47:.19).castPose(big?gold:red).sfx(big?'charge':'ready');
      var v=c.V,wind=c.S.beats[0],a=c.stand={big:big,id:c.u.id,wind:wind,at:v.gclk,mark:v.gclk,
        x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1,cast:c.v&&c.v.cast,back:0,
        marks:Object.create(null),fin:false,cancel:false};
      if(big&&v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
        var p=v.scenes[i];
        if(p.qid===c.qid&&p.caster===c.u.id){p.stand=a;break;}
      }
      c.fx('oathField',{a:a,dur:wind+1.02});
      c.fx('lastStandEdge',{a:a,dur:wind+.92});
    },
    beat:function(c,i,last){
      var a=c.stand;
      a.fin=last;a.mark=c.V.gclk;a.x=c.ux*16+8;a.y=c.uy*16+8;
      c.sfx(big?'yoruCut':'slash');
    },
    cancel:function(c){c.stand.cancel=true;M.cancelPose(c,c.stand);}
  });
});
// 고리 안쪽을 비워 두고 매듭의 두 끝만 바람에 흩날린다.
function sword(g,big,tail,small){
  var l=big?48:40;
  poly(g,ink,[-16,-2.7,0,-3,1,-5,l,-4,l-7,3,0,4,-16,2.7]);
  poly(g,steel,[0,-3,l-3,-2.8,l-8,2,0,3]);
  poly(g,white,[1,.4,l-8,-.5,l-3,-2.8,l-8,2,1,3]);
  B.line(g,4,-1.8,l-10,-1.8,1,ice,1);
  poly(g,wine,[-15,-1.8,1,-2,0,2,-15,1.8]);
  for(var j=0;j<4;j++)B.line(g,-14+j*3,1.6,-12+j*3,-1.7,1.5,gold,1);
  oval(g,0,0,3.4,7.4,ink);oval(g,0,0,2.4,6,gold);oval(g,0,-2,1.4,3,pale);
  B.ring(g,-19,0,5,4.6,ink,1);B.ring(g,-19,0,5,2.6,gold,1);
  if(big){
    stroke(g,-20,4,-36+tail,15-tail,7,6,wine,red);
    stroke(g,-20,4,-25-tail,19+tail,-5,5,red,fire);
    oval(g,-20,4,2.6,2.6,gold);
    if(!small)B.spark(g,-21,-4,3,white,1);
  }
}
function drawOut(g,a,k,small){
  place(g,4+11*k,27,-.14,.79);
  place(g,-8-22*k,0,0,1);sword(g,a.big,k*4,small);g.restore();
  g.translate(-5+22*k,0);
  poly(g,ink,[0,-5,48,-5,44,5,0,5]);
  poly(g,wine,[1,-3,46,-3,43,3,1,3]);B.line(g,3,-2,42,-2,2,red,1);
  for(var j=0;j<3;j++)B.line(g,2+j*19,-4,2+j*19,4,3,gold,1);
  if(!small)B.spark(g,1,-3,3+4*k,pale,1);
  g.restore();
}
// 억새는 바깥에서 안으로 숙이고, 돌아온 칼에 잘린 꽃술은 반대로 난다.
function reeds(g,wind,scatter,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    for(var j=0;j<(small?3:5);j++){
      var x=40+j*5,y=26+(j%2)*4,h=16+3*((j*3)%5);
      var m=x-9*wind+4*scatter;
      stroke(g,x,y,m,y-h,-6,2.6,clay,gold);
      stroke(g,x,y,x+8,y-15,-5,4,clay,gold);
      var d=scatter*(8+3*j);
      place(g,m+d,y-h-d*.95,-wind*.4+scatter,1);
      stroke(g,0,1,-4,-15,-3,5,gold,pale);
      if(!small)stroke(g,1,-1,1,-12,3,3,fire,pale);
      g.restore();
    }
    g.restore();
  }
}
// 칼끝은 타원 위를 지나가고, 칼등의 자취는 자루 쪽으로 가늘어진다.
function turn(g,a,u,back,small){
  var h=(back?1:-1)*(2.62-5.86*u),r=back?45:a.big?60:53;
  var n=small?11:24;
  for(var j=0;j<3;j++){
    var w=(10-j*3)*(a.big?1:.82);
    g.beginPath();
    for(var i=0;i<=n;i++){
      var q=i/n,z=h+(back?1:-1)*q*(4.85+u),k=r-w*q*.46;
      g.lineTo(k*cos(z),k*.55*sin(z));
    }
    for(i=n;i>=0;i--){
      q=i/n;z=h+(back?1:-1)*q*(4.85+u);k=r-w*q*.46-w*sin(pi*q);
      g.lineTo(k*cos(z),k*.55*sin(z));
    }
    g.closePath();g.fillStyle=j===0?ink:j===1?(back?red:fire):(back?gold:white);g.fill();
  }
  if(!small)B.spark(g,r*cos(h),r*.55*sin(h),5,pale,1);
  return h;
}
X.kind('oathField',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var d=v.gclk-a.mark,small=M.compact(v),calm=v.calmN;
  var k=calm?.68:ramp((v.gclk-a.at)/a.wind);
  place(g,a.x,a.y+3,0,1);
  try{
    g.scale(a.s,1);
    if(a.fin)g.globalAlpha*=1-ramp((d-.37)/.48);
    if(a.big)reeds(g,a.fin?.81:k,a.fin?(calm?.5:ramp(d/.72)):0,small);
    if(!a.fin){drawOut(g,a,k,small);return;}
    var u=calm?.5:out(d/.48),b=calm?.48:out(d/.58);
    var h=turn(g,a,u,false,small);
    if(a.back)h=turn(g,a,b,true,small);
    if(a.big&&!small)g.globalAlpha*=1-ramp((d-.29)/.13);
    var ox=cos(h),oy=sin(h),r=a.back?45:a.big?60:53,len=a.big?48:40;
    var angle=Math.atan2(.55*oy,ox),scale=.81-.15*Math.abs(oy);
    place(g,r*ox-len*scale*cos(angle),r*.55*oy-len*scale*sin(angle),angle,scale);
    sword(g,a.big,calm?0:sin(12*d)*4,small);g.restore();
  }finally{g.restore();}
}});
// 피해를 받은 횟수만큼만 흠집을 낸다. 보호막이 전부 막으면 푸른 조각만 튄다.
X.kind('lastStandEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.fin)return;
  var d=v.gclk-a.mark,k=v.calmN?.7:out(d/.24),small=M.compact(v),s=a.s;
  if(d<.46)for(var id in a.marks){
    var m=a.marks[id];
    place(g,m.x,m.y,0,1);g.scale(s,1);g.globalAlpha*=1-ramp((d-.18)/.28);
    if(m.blocked)for(var j=-1;j<=1;j+=2)stroke(g,0,2,j*(6+5*k),-9,5*j,4,steel,ice);
    if(m.n){
      stroke(g,-9,8,5+6*k,-7-k*4,3,5,red,white);
      if(a.back&&m.n>1)stroke(g,9,8,-5-6*k,-7-k*4,-3,5,fire,pale);
      if(!small)B.spark(g,0,0,6-3*k,pale,1);
    }
    g.restore();
  }
  var w=v.vu[a.id];
  if(!a.atk||!w||w.u.dead||w.u.veil||w.gone||w.u.buffs.atk!==a.atk||a.atk.t<=0||a.atk.p<=0)return;
  place(g,w.x*16+8,w.y*16+14,0,1);g.globalAlpha*=1-ramp((d-.56)/.32);
  for(j=-1;j<=1;j+=2)stroke(g,0,0,j*10,-5,j*5,4,wine,gold);
  g.restore();
}});
M.solo.gyebaek={floor:1,delay:.4,span:1.21,
  scene:function(g,p){if(!p.landed)stroke(g,p.x-7,p.y+6,p.x+7,p.y+6,4,3,wine,gold);},
  draw:function(g,p,t,v){
    var a=p.stand,s=a?a.s:cos(p.a)<0?-1:1,x=a?a.x:p.x,y=a?a.y:p.y;
    var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
    if((s>0?l+w-x:x-l)<76)s=-s;
    var cx=Math.max(l+23,Math.min(l+w-23,x+s*55)),cy=Math.max(top+48,Math.min(top+h-33,y-3));
    var u=ramp(t/.33),q=sin(pi*t);
    place(g,cx,cy,0,1);g.scale(s,1);
    oval(g,0,25,21,4,ink);
    poly(g,clay,[-20,24,-10,20,0,21,7,18,19,25,4,28]);
    stroke(g,-18,23,13,21,-3,4,fire,gold);
    place(g,4,-20+13*u,pi*.54,.8);sword(g,true,sin(7*t)*3,false);g.restore();
    for(var j=0;j<7;j++){
      var r=(j%2?1:-1)*(3+j*2.2);
      stroke(g,r*.7,25,r+7*q,16-j*3,-5,2,clay,gold);
      stroke(g,r+7*q,16-j*3,r+10*q,8-j*3,3,4,gold,pale);
    }
    B.spark(g,5,-14,5*q,white,1);g.restore();
  }
};
})(DS);
