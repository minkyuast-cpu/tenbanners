// 호박빛 꽃잎을 접으면 손목 보호대가 된다. 회복과 해제, 방어가 오른 이들은 서로 다를 수 있다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#482340',shade='#933a29',amber='#f58127',honey='#ffce56',pale='#fff5cd',
    teal='#176077',blue='#64c4ea',sky='#c7fdff';
function petal(g,x,y,r,k,cool){
  place(g,x,y,r,k);
  poly(g,ink,[0,0,3,-4,9,-6,13,-4,16,-5,15,0,10,4,5,4]);
  poly(g,cool?teal:shade,[1,0,4,-3,10,-5,14,-3,13,1,9,3,5,3]);
  poly(g,cool?blue:amber,[1,0,4,-3,10,-5,12,-3,15,-4,14,-1,9,2,6,2]);
  poly(g,cool?sky:pale,[1,0,5,-3,10,-5,12,-3,8,-3]);
  poly(g,cool?pale:honey,[2,0,9,-1,13,-3,8,0]);
  g.restore();
}
// 꽃판이 달리는 팔 뒤로 눕고 칼을 휘두를 때 벌어진다. 얻어맞으면 모서리가 앞으로 모인다.
function brace(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),move=!v.calmN,walk=move&&step?(step===1?1:-1)*sin(pi*w.t):0;
  var strike=move&&w.lunge?sin(pi*w.lunge.t):0,block=move&&w.hit?sin(pi*w.hit.t):0;
  var fold=move?ramp((v.gclk-a.at)/.34):1,fan=1.18+.52*strike-.6*block+.14*walk;
  g.translate(h.x+1.4+block,h.y+.46*walk);g.rotate(h.angle-.24*walk+.4*strike);g.scale(h.z,h.z);
  if(move)g.globalAlpha*=ramp(w.u.buffs.def.t/.38);
  for(var s=-1;s<2;s+=2){
    petal(g,0,s*(.4+1.7*(1-fold)),s*(pi-fan),.29+.08*strike,true);
    petal(g,.4,0,s*fan,.29+.12*block,false);
  }
  oval(g,0,0,1.7,1.7,ink);oval(g,0,-.5,1,1,pale);
  if(!M.compact(v)&&strike>.12)P.stroke(g,-.3,3,-3-7*strike,5-2*strike,3,1.6,amber,honey);
}
var protection={key:'def',draw:brace};
function read(c,ev,i){
  var a=c.amber,v=c.V;
  M.careBeat(c,ev,i,null,a.big&&protection);
  var b=a.beats[a.beats.length-1];
  if(!M.visibleCaster(v,a))return;
  if(!a.end){c.sfx(b.clean.length?'ward':'runeTick');return;}
  c.boom('heal').light(c.ux,c.uy,44,honey,.6,.4);
  if(a.big)c.sfx('shield').ring(c.ux,c.uy,62,amber,{dur:.6,w:2});
  // 큰 꽃과 주황빛 막은 마지막 회복에 펼친다. 시곗바늘은 실제로 회복하거나 정화한 동료에게 한 번씩만 붙인다.
  if(c.on)c.fx('orihime_dome',{a:a,x:c.ux,y:c.uy,big:a.big,lean:M.compactCast(v),dur:a.big?1.85:1.6});
  if(v.calmN)return;
  var seen=Object.create(null),n=0,lim=M.compactCast(v)?2:6;
  for(var j=0;j<a.beats.length;j++){
    var beat=a.beats[j];
    for(var k=0;k<beat.clean.length+beat.heal.length&&n<lim;k++){
      var id=k<beat.clean.length?beat.clean[k]:beat.heal[k-beat.clean.length].id,w=v.vu[id];
      if(seen[id]||!w||w.gone||w.u.dead||w.u.veil||!c.vis(w.x,w.y))continue;
      seen[id]=true;
      c.fx('orihime_back',{a:a,x:w.x,y:w.y,d:n++*.075,dur:.85});
    }
  }
}
M.amberPin=function(c,big){
  var span=c.S.beats[0];
  c.dim(span+.8).castPose(amber).sfx('chant').light(c.ux,c.uy,44,honey,.5,.6);
  var a=M.bindCast(c,'amber',read,{big:big,beats:[],party:[],span:span});
  M.windup(c,'rise',.4,3);
  if(c.on)c.fx('amberFlight',{a:a,dur:a.span+.38});
};
// 기본은 두 조각이 어긋난 채 교차한다. 각성은 세 쌍이 회복하는 박자에 맞춰 차례로 꽃받침에 끼워진다.
X.kind('amberFlight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,x=w.x*16+8,y=w.y*16+4,b=a.beats[a.beats.length-1],still=v.calmN;
  var q=still?.58:ramp(t/a.span),tail=a.end?out((v.gclk-a.end.at)/.37):0;
  var pulse=b&&!still?1-out((v.gclk-b.at)/.31):0;
  if(tail>=1)return;
  g.save();g.globalAlpha*=1-tail;
  for(var i=0;i<(a.big?6:2);i++){
    var s=i%2?1:-1,j=i>>1,lock=a.big?ramp((a.beats.length-j-1)*.95+(.95-pulse)):q;
    var rot=a.big?i*pi/3-1.72*(1-q):pi*i+q*3.7,dist=a.big?9+29*(1-lock):34-28*q;
    var px=x+cos(rot)*dist,py=y+sin(rot)*dist*.66-13*q;
    if(!still&&!M.compactCast(v))P.stroke(g,px,py,x+cos(rot-.67)*dist,y+sin(rot-.67)*dist*.66-13*q,-3,2,s>0?blue:amber,pale);
    petal(g,px,py,rot+1.43*(1-lock),.72+.29*lock+.13*pulse,s>0);
  }
  g.restore();
}});
M.solo.hippocrates={floor:0,delay:.28,span:1.38,draw:function(g,p,t,v){
  var a=p.amber;if(!a||!a.end||!M.visibleCaster(v,a))return;
  var seen=0;
  for(var i=0;i<a.party.length&&seen<6;i++){
    var w=v.vu[a.party[i]],b=w&&M.worn(v,w,'plate');if(!b||b.a!==a)continue;
    var k=ramp((t-.04*seen)/.77),z=seen*pi/3-1.1;
    var x=p.x+cos(z)*26,y=p.y-40+sin(z)*22,h=sin(k*pi);
    var dx=w.x*16+8-x,dy=w.y*16+5-y;
    petal(g,x+dx*k+10*h*cos(z),y+dy*k-15*h,z+k*2.8,.82-.59*k,seen%2);
    seen++;
  }
}};
})(DS);
