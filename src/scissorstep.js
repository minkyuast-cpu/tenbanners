// 네 번 벨 때는 두 칼을 번갈아 던진다. 열두 번 벨 때는 세 번씩 엇갈리고 빈 박자에 손잡이를 바꿔 쥔다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#140f24',iron='#383350',steel='#6481a7',ice='#b5e6fa',white='#fffdea',
    wine='#600c32',red='#d51b39',rose='#ff5363',gold='#ffaf39',sun='#fff283',mint='#8effc3';
function spot(w){return {id:w.u.id,x:w.x*16+8,y:w.y*16+5};}
function read(c,ev,i){
  var a=c.scissor,e=ev[i],v=c.V,ids=e.ids||[],prev;
  if(a.cut||a.end||e.id!==a.id||e.qid!==c.qid||e.sk!==c.e.sk)return;
  var b={at:v.gclk,hits:[],guards:[],heal:0,n:a.taps.length};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(e.last&&h.t==='blink'&&c.v)a.jump={x:c.v.x*16+8,y:c.v.y*16+8,tx:h.x*16+8,ty:h.y*16+8};
      // 보호막에 막혀도 회복할 수 있다. 실제로 찬 양만 모으고, 한 박자에 날아오는 조각은 하나다.
      if(a.big&&h.t==='heal'&&h.v>0&&!h.drain&&prev){
        if(!b.heal){b.origin=prev;a.sips.push(b);}
        b.heal+=h.v;prev=null;
      }
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(!w.u.veil&&h.v>0){
      if(h.t==='hit'&&h.by===a.id&&(!h.series||h.series===c.qid))b.hits.push(prev=spot(w));
      if(h.t==='shd')b.guards.push(prev=spot(w));
    }
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var m=M.activeStatus(c,w,ev,i,a.power);
      if(m){M.clasp(c,w,'st','mark',clasp);w.seam.full=m.t;a.mark.push(h.id);}
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(e.last&&b.guards.length)c.sfx('guard');return;}
  b.focus=b.hits[(a.big?Math.floor(b.n/3):b.n)%b.hits.length];
  if(e.last)c.boom('slash').shake(a.big?.32:.21).stop(a.big?.06:.04);
  else if(!b.n||a.big&&b.n%3===0)c.sfx(b.n%2?'whirl':'sword');
}
function cast(c){
  var big=!!c.S.wa,mark=c.S.eff.find(function(h){return h.t==='status'&&h.s==='mark';});
  D.WI_FXH.con(c);c.dim(c.e.dur+.47).castPose(rose).sfx('sword');
  M.windup(c,'spin',c.e.dur,big?2.8:1.8);
  var a=M.bindCast(c,'scissor',read,{big:big,power:mark.p,plan:M.beatTimes(c.S),w:c.v,pose:c.windup,
    s:c.u.face<0?-1:1,taps:[],mark:[],sips:[]});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  c.fx('splitScabbard',{a:a,dur:c.e.dur+.68});
  c.fx('wi_doom_dpool',{a:a,dur:c.e.dur+.72});
}
D.WI_DOOM_FX.kinds.dpool='wi_doom_dpool';
D.WI_VFX.doom_dpool={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('dpool',big),{guest:'dpool',tier:big?5:4,own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'세 번씩 엇갈려 베고 칼집에 거두기':'두 칼을 번갈아 던져 표식 남기기'});
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 옷깃에 물린 가위쇠는 걸음에 흔들리고 공격 때 벌어졌다 맞을 때 닫힌다.
function clasp(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var life=sat(w.u.st.mark.t/w.seam.full);
  place(g,-3.4+push-hit,-5-walk*.8+hit,.2*walk-.38*hit,1);
  g.globalAlpha*=ramp(life*6);
  stroke(g,0,0,-3-3*push,4+walk,2-walk,2,wine,rose);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.71+.36*push-.48*hit),1);
    box(g,-1,-3,2,6,ink);box(g,-.55,-2.6,1.1,5,s>0?white:rose);
    g.restore();
  }
  box(g,-1,-1,2,2,hit?white:a.big?sun:red);g.restore();
}
function glint(g,x,y,r,c){
  box(g,x-.65,y-r,1.3,2*r,c);box(g,x-r,y-.65,2*r,1.3,c);
}
// 한쪽 날은 붉은 옻칠, 다른 쪽은 푸른 담금질 자국이 있다.
function saber(g,x,y,r,z,hot,flash){
  place(g,x,y,r,z);
  var c=hot?red:steel,h=hot?rose:ice;
  poly(g,ink,[-10,-2,12,-2,18,-4,16,0,13,2,-10,2]);
  poly(g,c,[-1,-1,12,-1,16,-2,13,1,-1,1]);
  poly(g,white,[0,0,12,0,17,-3,13,1.4,0,1.4]);
  box(g,2,-1.4,4,1,h);box(g,7,-1.4,2,1,h);
  box(g,-3,-4,3,8,ink);box(g,-2,-3,1.6,6,gold);
  box(g,-2,-2,1,2,sun);box(g,-10,-1.5,2,3,gold);
  box(g,-7,-1,1.5,2,h);box(g,-5,-1,1,2,c);
  stroke(g,-10,0,-17,4,4,2.5,wine,rose);
  if(flash>0)glint(g,16,-2,flash*3.2,white);
  g.restore();
}
X.kind('splitScabbard',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var j=a.jump,age=a.end?v.gclk-a.end.at:0,k=v.calmN?0:out(age/.24);
  if(age>.61)return;
  g.save();g.globalAlpha*=1-ramp((age-.4)/.21);
  if(j&&k<1&&!v.calmN){
    var x=j.x+(j.tx-j.x)*k,y=j.y+(j.ty-j.y)*k;
    stroke(g,x,y+5,j.tx,j.ty+6,6,8*(1-k),wine,rose);
    stroke(g,x,y+7,j.tx,j.ty+6,3,2*(1-k),red,sun);
  }
  place(g,w.x*16+8,w.y*16+10,0,1);
  P.oval(g,0,5,13,3,'#170c2477');
  for(var s=-1;s<=1;s+=2){
    place(g,s*4,0,-s*(.6+.22*k),1);
    box(g,-2,-11,4,20,ink);box(g,-1,-10,2,18,iron);
    box(g,-2,-10,4,2,s<0?red:steel);box(g,-2,-11,4,1,gold);
    box(g,-1,6,2,2,gold);g.restore();
  }
  g.restore();g.restore();
}});
function cut(g,b,age,big,last,small){
  var t=out(age/(last?.31:.16)),flank=b.n%2?-1:1,third=big&&b.n%3===2;
  if(t>=1)return;
  g.save();g.globalAlpha*=1-t*t;
  b.guards.forEach(function(q){glint(g,q.x,q.y-4,4,ice);});
  b.hits.forEach(function(q,i){
    var heavy=q===b.focus,r=third?.13:flank*(.7+i*.08);
    place(g,q.x,q.y,r,heavy?1:.68);
    var d=10+9*t+(heavy?6:0);
    if(!small&&heavy)stroke(g,-d,-7,d,-7,23,9*(1-t),wine,red);
    stroke(g,-d,-3,d,-3,10,5*(1-t),rose,white);
    if(third||last)stroke(g,-4,-10,5,10,2,4*(1-t),red,sun);
    if(!small)for(var s=-1;s<=1;s+=2)box(g,s*(4+8*t),-5-5*t,2,2,gold);
    g.restore();
  });
  g.restore();
}
X.kind('wi_doom_dpool',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,t=still?0:v.gclk-a.at;
  var n=a.taps.length,b=a.taps[n-1],age=b?Math.max(0,v.gclk-b.at):0,last=!!a.end;
  var pose=!still&&w.skp===a.pose&&a.pose,x=w.x*16+8+(pose?pose.ox:0),y=w.y*16+5+(pose?pose.oy:0);
  if(b)cut(g,b,still?.031:age,a.big,last,small);
  // 마지막에 엇갈린 두 칼자국이 안쪽으로 오므라든다.
  if(last&&b.focus&&!small&&age<.63){
    var d=still?.18:age,shut=ramp((d-.16)/.47),edge=b.focus;
    place(g,edge.x,edge.y,0,(a.big?1.15:1)*(1-.82*shut));
    g.globalAlpha*=1-shut;
    var length=31+8*out(d/.14);
    for(var j=-1;j<=1;j+=2){
      place(g,0,0,j*(.63+.17*shut),1);
      stroke(g,-length,-1,length,0,4,10,ink,j<0?wine:steel);
      stroke(g,-length,-1,length,0,4,6,j<0?red:ice,white);
      if(d<.28)glint(g,-length+length*2*out(d/.29),1,4*(1-d/.28),sun);
      g.restore();
    }
    g.restore();
  }
  var far=b&&b.focus&&!v.onScreen((b.focus.x-8)/16,(b.focus.y-5)/16);
  if(!last||age<.31){
    var open=out(t/a.plan[0]),sweep=still?0:out(age/.21),fade=last?ramp((age-.12)/.19):0;
    for(var s=-1;s<=1;s+=2){
      var angle=s*(1.36-.86*open),xx=x+a.s*4,yy=y+s*(5+7*open);
      var strike=b&&b.focus&&(a.big||s===(n%2?1:-1));
      if(strike&&far){
        // 고른 적이 멀리 있으면 던지는 손 쪽 궤적을 그린다. 칼자국은 실제 피격점에만 생긴다.
        var aim=Math.atan2(b.focus.y-y,(b.focus.x-x)*a.s),reachOut=10+38*sweep;
        var swing=aim+s*(.63-.56*sweep);
        angle=aim+s*(1-sweep)*1.45;
        xx=x+cos(swing)*reachOut*a.s;yy=y+sin(swing)*reachOut;
        if(!small)stroke(g,x,y,xx,yy,s*15,4*(1-fade),s<0?wine:steel,s<0?rose:ice);
      }else if(strike){
        var cycle=a.big?(n-1)%3:n-1,dir=n%2?1:-1;
        angle=dir*(.88-.75*cycle+1.4*sweep)+(s===dir?0:pi);
        var reach=10+13*sweep+(a.big&&cycle===2?5:0);
        xx=b.focus.x-sin(angle)*reach*a.s;yy=b.focus.y+cos(angle)*reach*.82;
      }
      place(g,xx,yy,0,1);g.scale(a.s,1);
      if(strike&&!small){
        g.rotate(angle);
        stroke(g,-18,-11,15,0,12,4*(1-fade),s<0?wine:steel,s<0?rose:ice);
        g.rotate(-angle);
      }
      saber(g,0,0,angle,(a.big?1.14:1)*(1-fade),s<0,small?0:1-sweep);g.restore();
    }
  }
  // 흡혈량이 생긴 박자에서만 회복 조각이 돌아온다.
  for(var i=a.sips.length-1;i>=0;i--){
    var h=a.sips[i],u=sat((v.gclk-h.at)/.27);if(u>=1)break;
    if(still){glint(g,x-6,y,3,mint);break;}
    var q=h.origin,dx=q.x+(x-q.x)*u,dy=q.y+(y-q.y)*u-sin(pi*u)*14;
    if(!small)stroke(g,dx+(q.x-x)*.18,dy+(q.y-y)*.18,dx,dy,2,2,steel,mint);
    poly(g,mint,[dx,dy-4,dx+3,dy,dx,dy+3,dx-3,dy]);box(g,dx-1,dy-2,2,3,white);
  }
}});
M.solo.dpool={floor:1,delay:.035,span:.58,
  scene:function(g,p){
    var a=p.scissor,w=a&&a.w;if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    var k=1-ramp(p.t/a.plan[0]);
    if(k>0)stroke(g,p.x-17,p.y+7,p.x+17,p.y+7,-9,4*k,wine,rose);
  },
  draw:function(g,p,t,v){
    var a=p.scissor,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||!a.end.hits.length)return;
    var k=ramp(t/.85),x=w.x*16+8,y=w.y*16+5;
    for(var s=-1;s<=1;s+=2){
      var dx=x+s*(10+21*(1-k)),dy=y-16*sin(k*pi);
      stroke(g,x+s*4,y+4,dx,dy,s*18,4*(1-k),s>0?steel:wine,s>0?ice:rose);
      saber(g,dx,dy,pi*.5+s*(.76+pi*2*(1-k)),1-.46*k,s<0,k);
    }
  }
};
})(DS);
