// 접힌 약가방에서 진료복이 풀린다. 몸집과 두 팔은 공격 강화, 가방과 옷깃은 방어 강화가 남은 동안만 보인다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,ink='#321f28',hide='#945139',copper='#dc8847',honey='#ffcb75';
var linen='#ffefd0',seam='#ac8264',pine='#16434d',glass='#65d5ba';
function active(w,k,b){return b&&w.u.buffs[k]===b&&b.t>0&&b.p>0;}
function keep(a,w){return active(w,'atk',a.atk)||active(w,'def',a.def);}
function grow(a,w,v){
  if(!active(w,'atk',a.atk))return 1;
  var t=v.gclk-a.first;
  return 1+(a.big?.41:.18)*(v.calmN?1:.56*out(t*4)+.44*ramp((t-.24)*3));
}
function bracer(g,big,open){
  poly(g,ink,[-3,-2,-1,-3,2,-3,4,-1,4,1,2,3,-2,3,-3,1]);
  poly(g,hide,[-2,-1,0,-2,2,-2,3,0,2,2,-2,2]);
  poly(g,copper,[-2,-1,0,-2,2,-2,3,0,-2,1]);
  poly(g,linen,[-2,-1,-1,-2,0,2,-1,2]);
  if(!big)return;
  // 2단으로 접어 넣은 금속 손목 받침. 주먹을 내지를 때만 앞판이 벌어진다.
  for(var i=0;i<2;i++){
    place(g,.7+1.6*i+open*i,0,-.2+open*.27,1);
    poly(g,ink,[-1,-2.6,1,-2.6,2,0,1,2.4,-1,2.4,0,0]);
    poly(g,i?honey:copper,[-.6,-2,.6,-2,1.4,0,.5,1.6,0,1.6,.5,0]);
    g.restore();
  }
}
function suit(g,a,w,v,front,spn,pose,step){
  var atk=active(w,'atk',a.atk),def=active(w,'def',a.def);
  var lift=v.calmN?1:out((v.gclk-a.first)*4),stride=step===2?1:-step;
  if(!front){
    if(!def)return;
    place(g,-4+stride*.45,-5,(-.2+stride*.09)*lift,lift);
    poly(g,ink,[-4,-4,2,-4,5,4,-2,5,-4,2]);
    poly(g,hide,[-3,-3,1,-3,4,3,-2,4]);
    poly(g,copper,[-3,-3,1,-3,3,0,-2,1]);
    g.fillStyle=honey;g.fillRect(-2,-.5,1.3,1.3);
    if(a.big){
      g.fillStyle=pine;g.fillRect(-3.5,-5,2,4);g.fillStyle=glass;g.fillRect(-3,-4,1,2);
      stroke(g,-1,2,-6,6+stride,3,2,pine,glass);
    }
    g.restore();return;
  }
  if(def){
    poly(g,pine,[-4,-6,1,-4,4,-6,5,-1,0,-3,-4,-1]);
    poly(g,linen,[-4,-6,-2,-6,2,-3,4,-6,5,-6,2,-2]);
    g.fillStyle=honey;g.fillRect(0,-4,1.2,1.2);
  }
  if(!atk)return;
  var push=!v.calmN&&pose==='atk'?1:0,brace=pose==='hit'?1:0;
  for(var s=-1;s<=1;s+=2){
    var reach=s>0?push*4:-push;
    place(g,s*(5.15+reach+.5*stride)-brace,-5.55-push*1.4-brace*1.5+stride*s*.55,
      s*(.46-push*.6-brace*1.1),lift*(a.big?1.18:.81));
    g.scale(s,1);bracer(g,a.big,push);g.restore();
  }
}
function read(c,ev,i){
  var a=c.coat,v=c.V,b={at:v.gclk,ids:[]},e;
  if(ev[i].last)a.end=b.at;
  if(!a.doses.length)a.first=b.at;
  a.doses.push(b);
  while(++i<ev.length){
    e=ev[i];if(M.beatBoundary(e.t))break;
    if(e.t==='mend'&&e.id===a.id)a.patient=e.tid;
    if(e.t==='heal'&&b.ids.indexOf(e.id)<0)b.ids.push(e.id);
    if(e.t==='buff'&&e.id===a.id&&e.p>0&&(e.s==='atk'||e.s==='def')){
      a[e.s]=c.u.buffs[e.s];
    }
  }
  if(a.doses.length===1){
    if(a.atk||a.def)M.wearWhile(c,keep,suit,grow,a.atk||a.def);
    if(b.ids.length)c.sfx('heal');
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('chopper',big),{guest:'chopper',tier:big?5:4,own:1,
    motion:big?'몸을 두 번 키워 진료복을 펼치고 양팔에 철판 잠그기':'약가방을 메고 다친 동료에게 붕대 감기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.27:.2).castPose(glass);
      var a=M.bindCast(c,'coat',read,{big:big,doses:[]});
      c.fx('foldCoat',{a:a,x:c.ux,y:c.uy,dur:c.e.dur+.58});
    },cancel:M.cancelCast
  });
});
// 붕대의 양 끝이 교대로 돌아온다. 응급처치를 받은 동료에게만 둘째 매듭이 남는다.
X.kind('foldCoat',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w)return;
  var small=M.compact(v),x=w.x*16+8,y=w.y*16+8;
  for(var i=a.doses.length-1;i>=0;i--){
    var b=a.doses[i],t=(v.gclk-b.at)/.47;
    if(t>=1)break;
    var d=i%2?-1:1,u=v.calmN?.83:out(t*1.45);
    for(var j=0;j<b.ids.length;j++){
      var id=b.ids[j],o=v.vu[id];if(!o||o.gone||o.u.dead||o.u.veil)continue;
      var xx=o.x*16+8,yy=o.y*16+11,h=id===a.patient;
      g.save();g.globalAlpha*=1-ramp((t-.5)*2);
      if(!small&&h&&i===0&&id!==a.id)
        stroke(g,x,y,x+(xx-x)*u,y+(yy-y)*u,d*12*(1-t),2.3,pine,glass);
      place(g,xx,yy+(1-u)*4,-d*.23,h?1:.74);g.scale(d,1);
      stroke(g,-9,0,-9+18*u,0,6,3,h?seam:pine,h?linen:glass);
      if(h)stroke(g,8,1,8-14*u,-4,5,2,linen,honey);
      g.restore();g.restore();
    }
  }
}});
M.solo.chopper={floor:1,delay:.02,span:.61,
  scene:function(g,p){var a=p.coat;if(!a||a.cut||p.landed)return;
    stroke(g,p.x-10,p.y+5,p.x+10,p.y+5,6,2,pine,glass);
  },
  draw:function(g,p,t,v){
    var a=p.coat;if(!a||a.cut||a.end==null)return;
    var w=v.vu[a.patient]||v.vu[a.id];if(!w||w.gone||w.u.veil)return;
    place(g,w.x*16+8,w.y*16+13,0,1);
    var h=out(t),r=12-8*h;
    for(var d=-1;d<=1;d+=2)
      stroke(g,d*r,-4+5*h,-d*3,1,d*(9-6*h),2.8,seam,linen);
    oval(g,0,1,2*h,1.3*h,glass);g.restore();
  }
};
})(DS);
