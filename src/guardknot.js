// 세 번과 일곱 번의 발차기. 발목을 감았던 띠가 실제로 지키게 된 아군에게 이어진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval;
var out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin;
var ink='#191d32',indigo='#314166',denim='#566a90',hem='#acb6c7',cloth='#ffefd4',linen='#fffdf2';
var brick='#9b3344',stitch='#e96348';
// 이미 맺은 보호를 따라간다. 중간에 더 다친 동료가 생겨도 새로 고르지 않는다.
function guarding(a,w,v){
  var f=v.sim.byId[a.ally];
  return f&&!f.dead&&f._wCv===a.cover&&a.cover&&a.cover.by===a.id&&a.cover.t>v.sim.t;
}
function read(c,events,i){
  var a=c.knot,v=c.V,e=events[i],ids=e.ids||[];
  var b={at:v.gclk,x:c.v?c.v.x*16+8:a.x,y:c.v?c.v.y*16+13:a.y,hits:[]};
  a.kicks.push(b);
  if(e.last)a.end=b.at;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='wiMark'&&h.k==='cover'&&h.ids){
        var ally=v.sim.byId[h.ids[0]];
        if(ally&&ally.side===c.u.side&&ally._wCv&&ally._wCv.by===a.id){
          a.ally=ally.id;a.cover=ally._wCv;a.tied=v.gclk;
          M.wearWhile(c,guarding,belt);
        }
      }
      if(h.t==='buff'&&h.s==='def'&&h.p>0)a.def=c.u.buffs.def;
      continue;
    }
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||!(h.v>0)||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
  }
  if(!a.cover&&a.def&&a.tied==null){a.tied=v.gclk;M.wear(c,'def',belt);}
  if(!b.hits.length)return;
  if(e.last)c.boom('kick').shake(a.big?.23:.13).stop(a.big?.055:.04);
  else c.sfx(a.kicks.length%2?'punch':'swoosh');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ran',big),{guest:'ran',own:1,tier:big?5:4,
    motion:big?'일곱 발차기와 두 겹의 보호띠':'세 발차기와 보호 매듭',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(cloth).dim(big?.34:.23).sfx('ready');
      var a=M.bindCast(c,'knot',read,{big:big,x:c.ux*16+8,y:c.uy*16+13,s:c.u.face<0?-1:1,
        first:c.S.beats[0]/c.S.tempo.pieces[0],kicks:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('knotStep',{a:a,dur:c.e.dur+.57});
        c.fx('knotHeel',{a:a,dur:c.e.dur+.53});
      }
    },cancel:M.cancelCast
  });
});
// 날실을 따라 밝은 솔기를 넣고 접혀 돌아가는 면은 한 색 어둡게 한다.
function knot(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-5,-2,-1,-3,4,-2,5,1,2,4,-3,3]);
  poly(g,brick,[-4,-1,-2,-2,3,-1,4,1,2,3,-2,2]);
  poly(g,stitch,[-4,-1,-1,-2,4,0,3,2,-2,1]);
  poly(g,cloth,[-2,-2,1,-3,3,-2,-1,2,-3,1]);
  g.restore();
}
function sash(g,d,h,big,small){
  // 당겨지면서 천이 반 바퀴 꼬인다. 꼬인 자리에서 보이는 짙은 안감.
  var m=d*.45;
  poly(g,ink,[0,-1,m,-3+h,d,-1,d,1,m,3+h,0,1]);
  poly(g,big?indigo:hem,[0,0,m,-2+h,d,0,m,2+h]);
  poly(g,linen,[0,0,m,-2+h,d,0,m,h]);
  poly(g,big?denim:cloth,[m,-2+h,d,0,m,2+h,m*.7,h*.7]);
  if(!small)poly(g,stitch,[m,h-.9,d,0,m,h+.6,m*.7,.7*h]);
}
// 허리에 남는 띠. 디딜 때는 한쪽 끝이 따라오고 공격할 때는 두 끝이 뒤로 젖혀진다.
function belt(g,a,w,v,front,name,pose,step){
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.tied;
  var kick=still?0:w.lunge?sin(pi*w.lunge.t):step?.27:0;
  var lift=still?0:sin(t*5)*.9-kick*3,dx=pose==='atk'?.7:pose==='hit'?-.6:0;
  if(!front){
    if(a.cover){
      var f=v.vu[a.ally];
      if(f&&!f.gone&&!f.u.veil){
        var sx=(w.u.face<0?-1:1)*(f.x-w.x)*16,sy=(f.y-w.y)*16,d=Math.hypot(sx,sy);
        // 10~12초 내내 전장을 가르지 않도록 짧게만 연결한다.
        var q=still?.56:t<.78?t/.78:small?1:(t-.78)%2.9/.74;
        if(d>2&&d<90&&q<1){
          place(g,0,-3,Math.atan2(sy,sx),1);
          g.globalAlpha*=still?.42:sin(q*pi);
          sash(g,d,3,a.big,small);
          if(!small)knot(g,out(q)*d,3*sin(pi*out(q)),0,.49);
          g.restore();
        }
      }
    }
    place(g,dx-2,-5.5,0,1.06);
    poly(g,ink,[2,-1,-6,-2+lift,-10,1+lift,-7,1.2+lift,-9,3+lift,-4,2+lift,2,1]);
    poly(g,indigo,[1,0,-6,-1+lift,-9,.7+lift,-6,.5+lift,-7,2.3+lift,-4,1.4+lift]);
    poly(g,cloth,[0,0,-5,-.5+lift,-7,.2+lift,-5,.1+lift]);
    poly(g,stitch,[-6,-1.3+lift,-5,-1+lift,-4,1.6+lift,-5,1.7+lift]);
    if(a.big)poly(g,stitch,[-1,0,-7,-4+lift*.6,-10,-4.5+lift*.6,-6,-2+lift*.6,-3,-1]);
    g.restore();
  }else{
    place(g,dx,-5.5,0,1);
    poly(g,ink,[-4,-1.5,4,-1,3,1.6,-4,1]);
    poly(g,cloth,[-3,-1,3,-.8,3,.5,-3,.2]);
    knot(g,1,.15,lift*.07,.6);
    g.restore();
  }
}
// 딛는 쪽에는 넓적한 뒤축과 빗살을, 맞은 자리에는 짧은 앞창 자국을 남긴다.
function tread(g,small){
  poly(g,ink,[-4,-1,-2,-3,4,-3,6,-1,5,2,1,3,-3,2]);
  poly(g,brick,[-3,-1,0,-2,4,-2,5,-1,4,1,1,2,-3,1]);
  if(!small)for(var i=-2;i<=2;i+=2)poly(g,cloth,[i,-1.8,i+1,-1.8,i+2,.7,i+1,1]);
  poly(g,ink,[-6,-2,-6,2,-10,1,-10,-1]);
}
X.kind('knotStep',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.kicks.length,b=a.kicks[n-1]||a,small=M.compact(v);
  var q=a.end==null?0:ramp((v.gclk-a.end)/.52);
  place(g,b.x,b.y+1,0,1);g.scale(a.s,1);g.globalAlpha*=.75*(1-q);
  oval(g,0,0,12,3,ink);
  place(g,-4,1,n%2?-.27:.28,.84);tread(g,small);g.restore();
  g.restore();
  if(!n)return;
  var t=ramp((v.gclk-b.at)/.33);if(t>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y+4,Math.atan2(h.y-b.y,h.x-b.x),.76);
    g.globalAlpha*=(1-t)*.85;tread(g,small);g.restore();
  }
}});
// 흰 천을 댄 실내화. 고무창, 갑피를 고정한 박음질, 겹쳐 묶은 발목 띠를 따로 그린다.
function shoe(g,small,big){
  poly(g,ink,[-14,-4,-7,-5,-4,-3,2,-1,7,0,9,2,8,5,-11,5,-14,3]);
  poly(g,hem,[-13,-3,-8,-4,-4,-2,3,0,7,1,8,3,1,4,-10,3,-12,2]);
  poly(g,linen,[-12,-3,-8,-4,-5,-2,1,0,6,.6,8,2,1,2,-5,1,-10,-1]);
  poly(g,big?indigo:brick,[-12,-3,-8,-4,-5,-2,-7,2,-12,1]);
  poly(g,cloth,[-11,-3,-10,-3,-8,1,-9,1]);
  poly(g,ink,[-12,2,1,3,9,2,8,5,-11,5]);
  poly(g,stitch,[-11,3,0,4,8,3,7,4,0,4.6,-10,4]);
  if(!small){
    for(var i=-5;i<1;i+=2)poly(g,denim,[i,-1,i+.9,-.9,i+.4,1.3,i-.8,1]);
    poly(g,linen,[1,3.6,6,3.2,5,4,1,4.5]);
  }
}
X.kind('knotHeel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.kicks.length,b=a.kicks[n-1]||a,small=M.compact(v),still=v.calmN;
  var d=n?v.gclk-b.at:v.gclk-a.at,fin=a.end!=null;
  var pull=n?out(fin?(d-.05)/.38:d/.17):1,fall=fin?out(d/.47):0;
  var h=n&&b.hits.length&&b.hits[(n-1)%b.hits.length];
  var s=h&&h.x!==b.x?(h.x<b.x?-1:1):a.s;
  var k=still?.19:pull,dx=h?h.x-b.x:7*s,dy=h?h.y-b.y:-3;
  var x=b.x+(1-k)*dx+s*5*k,y=b.y+(1-k)*dy-3*k;
  // 첫발은 바닥에서 떼어 당기고 마지막 발은 잠시 버틴 다음 내린다.
  var twist=still?0:(n%2?-1:1)*(.26+.9*k);
  if(!n&&!still){
    var lift=out(d/a.first);
    x+=s*(4-2*lift);y+=4-3*lift;twist=.08-.56*lift;
  }
  place(g,x,y,0,small?.68:fin?1.02:.85);
  g.globalAlpha*=1-fall;
  g.scale(s,1);g.rotate((h?Math.atan2(dy,Math.abs(dx)):0)+twist);
  g.translate(-4,0);
  if(!small){
    place(g,-10,-2,pi,1);
    sash(g,10+12*(1-k),5-9*k,a.big,false);
    if(a.big)sash(g,14,7*k-4,false,true);
    g.restore();
  }
  shoe(g,small,a.big);
  g.restore();
  if(!n||d>.26)return;
  var q=still?.22:ramp(d/.26);
  for(var i=0;i<b.hits.length;i++){
    h=b.hits[i];var r=Math.atan2(h.y-b.y,h.x-b.x);
    place(g,h.x,h.y,r,(fin?1.32:.91)*(small?.78:1));g.globalAlpha*=1-q;
    g.translate(3+5*q,0);
    // 발끝이 꺾이는 길에 앞창의 세 홈이 비스듬히 찍힌다.
    poly(g,ink,[0,-5,4,-3,5,2,0,6,2,2]);
    poly(g,linen,[1,-4,3,-2,4,2,1,5,2.5,2]);
    if(!small)for(var j=-1;j<=1;j++){
      var x0=5-j*j;
      poly(g,stitch,[x0,j*3-1,x0+3,j*3-2,x0+.5,j*3+1]);
    }
    g.restore();
  }
}});
M.solo.ran={floor:0,delay:.08,span:.74,
  scene:function(g,p){
    var a=p.knot;if(!a||a.cut||a.kicks.length)return;
    place(g,p.x,p.y+5,0,1);g.scale(a.s,1);
    sash(g,11,-3,a.big,true);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.knot;if(!a||a.cut||a.end==null)return;
    var w=v.vu[a.id],f=a.cover?v.vu[a.ally]:w;
    if(!w||!f||w.u.dead||f.u.veil||f.gone)return;
    if(a.cover?!guarding(a,w,v):!a.def||a.def!==w.u.buffs.def||a.def.t<=0)return;
    var r=out(t),x=f.x*16+8,y=f.y*16+12;
    place(g,x,y,0,1);
    for(var s=-1;s<=1;s+=2){
      place(g,s*(14-13*r),0,.55*s*(1-r),1);g.scale(s,1);
      sash(g,13-6*r,-3,true,M.compact(v));g.restore();
    }
    knot(g,0,0,0,.54+.51*sin(t*pi));g.restore();
  }
};
})(DS);
