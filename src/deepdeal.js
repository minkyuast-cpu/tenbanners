// 카드와 물결의 예고는 기술의 박자표를 따라가고, 터지는 자리는 실제로 맞은 순간에만 남긴다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var sat=B.sat,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,out=P.out,ramp=P.ramp;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#160f2e',plum='#5f1648',coral='#ff2379',rose='#ff98ab',gold='#ffc448',white='#fff9dc';
var navy='#0d214e',deep='#19388c',blue='#1275d0',sea='#11c9cd',ice='#9bffff';
function read(c,es,i){
  var a=c.deal,e=es[i],ids=e.ids||[],b={at:c.V.gclk,hits:[],last:!!e.last};
  if(!a.steps.length&&a.cards&&a.big)a.lock=ids.slice();
  a.steps.push(b);
  if(b.last)a.end=b.at;
  while(++i<es.length){
    e=es[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.v>0&&e.by===a.id&&e.type!=='reflect')
      b.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+9});
    if(b.last&&e.t==='status'&&e.s===(a.cards?'mark':'wet'))a.signs.push({id:e.id,mark:w.u.st[e.s]});
  }
  if(!b.hits.length)return;
  if(b.last)c.boom(a.cards?'emberPop':'water').shake(a.big?.24:.14).stop(a.big?.046:.024);
  else if(!(a.steps.length%2)||!a.big)c.sfx(a.cards?'runeTick':'water');
}
function register(id,big){
  var cards=id==='gambit';
  X.reg(D.wiUlt(id,big),{guest:id,own:1,tier:big?5:4,
    motion:cards?(big?'뒤집힌 한 장과 따라붙는 불씨':'다섯 장을 부채로 펼치기'):
      (big?'물살을 감아 올린 뒤 소용돌이로 거두기':'번갈아 세 번 솟는 파도'),
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(cards?.48:.64).castPose(cards?rose:ice).sfx(cards?'swoosh':'water');
      var t=c.S.tempo,at=c.S.beats,plan=[];
      for(var i=0;i<at.length;i++)for(var j=0;j<t.pieces[i];j++)
        plan.push((c.e.fall||0)+D.ultPart({tempo:t,at:at,bi:i,sub:j}).at);
      var a=M.bindCast(c,'deal',read,{cards:cards,big:big,plan:plan,steps:[],signs:[],tiles:c.tiles,
        x:c.ux*16+8,y:c.uy*16+8,tx:c.cx*16+8,ty:c.cy*16+11,side:c.dx<0?-1:1});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx(cards?'lacquerDeck':'tidalWell',{a:a,dur:c.e.dur+.8});
    },cancel:M.cancelCast
  });
}
[false,true].forEach(function(big){register('gambit',big);register('namora',big);});
// 금박을 두른 앞면과 어두운 뒷면. 접힌 두 귀와 보석에 반대 방향으로 빛이 돈다.
function card(g,x,y,r,z,turn){
  place(g,x,y,r,z);g.scale(Math.max(.07,Math.abs(turn)),1);
  var face=turn>0;
  poly(g,ink,[-6,-11,6,-11,8,-9,8,9,6,11,-6,11,-8,9,-8,-9]);
  poly(g,face?white:gold,[-7,-9,6,-10,7,9,-6,10]);
  poly(g,face?coral:plum,[-6,-8,5,-9,6,8,-5,9]);
  poly(g,face?white:ink,[-5,-7,4,-8,5,7,-4,8]);
  poly(g,face?plum:gold,[0,-6,4,0,0,6,-4,0]);
  poly(g,face?coral:rose,[0,-5,2.8,0,0,4,-2.8,0]);poly(g,white,[0,-4,0,1,-2,0]);
  poly(g,gold,[-7,-9,-2,-9,-7,-4]);poly(g,gold,[7,9,2,9,7,4]);
  g.restore();
}
function target(v,a,i){
  if(!a.lock)return [a.tiles[i][0]*16+8,a.tiles[i][1]*16+10];
  var w=v.vu[a.lock[i]];
  if(w&&!w.gone&&!w.u.veil&&!w.u.dead)return [w.x*16+8,w.y*16+10];
}
function burst(g,x,y,t,big,small){
  var q=out(t),d=big?20:11;
  place(g,x,y,pi*.25,d*q);g.globalAlpha=1-ramp(t);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    poly(g,plum,[.1,-.2,1.13,0,.1,.2]);poly(g,big?gold:rose,[.14,-.12,1,0,.14,.12]);
    poly(g,white,[.01,-.08,.74,0,.01,.08]);
    if(!small)poly(g,coral,[.66,.17,1.23,.33,.5,.27]);
  }
  g.restore();
}
X.kind('lacquerDeck',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,n=a.steps.length,total=a.plan.length;
  var i,j,k,s=a.side,hand=a.x-s*31,h=a.y-3,left=total-n;
  if(left){
    var count=Math.min(left,small?2:5),open=still?.45:out(t/.21);
    for(i=0;i<count;i++){
      var r=(i-(count-1)*.5)*.42*open;
      card(g,hand+sin(r)*12,h+12-cos(r)*12,r,.69,a.big?-1:1);
    }
    if(!still)for(i=n;i<Math.min(n+2,total);i++){
      var last=a.big&&i===total-1,q=sat(1-(a.plan[i]-t)/(last?.54:.16));
      if(!q)continue;
      for(j=0;j<(a.lock||a.tiles).length;j++){
        var pos=target(v,a,j);if(!pos)continue;
        var x=pos[0],y=pos[1],dir=(i+j)%2?1:-1;
        if(last){
          k=ramp(q);
          card(g,x+s*(1-k)*16,y-(1-k)*29,s*(1-k)*.52,.89+.18*k,-cos(pi*k));
        }else{
          var cx=hand+(x-hand)*q,cy=h+(y-h)*q+dir*12*sin(q*pi);
          if(!small)stroke(g,hand,h,cx,cy,dir*s*12*q,2.6,coral,rose);
          card(g,cx,cy,dir*q*3,.53,cos(pi*q*2));
        }
      }
    }
  }
  // 한 프레임에 작은 타격이 겹쳐도 마지막 한 장의 모서리는 한 번만 갈라진다.
  for(i=n-1;i>=Math.max(0,n-2);i--){
    var b=a.steps[i],u=(v.gclk-b.at)/(b.last?.42:.135);
    if(u>=1||i<n-1&&(small||b.at===a.steps[n-1].at))continue;
    for(j=0;j<b.hits.length;j++){
      var hit=b.hits[j];
      burst(g,hit.x,hit.y,still?.42:.18+.82*u,a.big&&b.last,small);
    }
  }
}});
// 물마루가 한쪽으로 접히며 속의 빈 공간이 드러난다. 물거품은 솟는 쪽 끝에만 얹는다.
function crest(g,x,y,s,q,z,small){
  var h=sin(pi*q)*z,lip=9+13*q;
  if(h<.03)return;
  place(g,x,y,0,h);g.scale(s,1);
  g.beginPath();g.moveTo(-15,0);g.bezierCurveTo(0,-6,-14,-32,11,-31);
  g.quadraticCurveTo(lip+3,-31,lip,-19+q*6);g.bezierCurveTo(7,-34,-1,-4,15,0);
  g.closePath();g.fillStyle=deep;g.fill();g.strokeStyle=navy;g.lineWidth=1.8;g.stroke();
  stroke(g,-12,-1,8,-30,-15,8,blue,ice);
  stroke(g,7,-2,12,-27,-11,6,sea,ice);
  stroke(g,-4,-23,lip,-19+q*6,-17,6,ice,white);
  for(var j=0;j<(small?2:5);j++)
    oval(g,lip-j*4,-23-8*sin((j+q)*.72)-q*4,2.1-j*.2,2.6-j*.25,j%2?white:ice);
  if(!small)stroke(g,-15,-2,-14,-24,8,3,blue,ice);
  g.restore();
}
function basin(g,x,y,k,angle,small){
  place(g,x,y,0,k);g.scale(1,.36);g.rotate(angle);
  for(var j=0;j<(small?2:4);j++){
    g.rotate(pi/2);
    g.beginPath();g.moveTo(30,-21);g.bezierCurveTo(47,11,11,35,-13,12);
    g.bezierCurveTo(7,24,33,15,30,-21);g.fillStyle=j%2?deep:blue;g.fill();
    stroke(g,32,-14,11,24,-18,4,sea,ice);
  }
  g.restore();
}
X.kind('tidalWell',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,x=a.tx,y=a.ty,small=M.compact(v),still=v.calmN;
  var n=a.steps.length,b=n?a.steps[n-1]:null,age=b?v.gclk-b.at:0,i;
  var fade=a.end==null?1:1-ramp(age/.63);
  if(fade<=0)return;
  g.save();g.globalAlpha*=fade;
  if(a.big)basin(g,x,y,still?.84:(.48+.48*out(t/a.plan[0])+.15*sat(1-age*5))*fade,still?0:t*3+n*.36,small);
  if(a.end==null){
    var q=still?1:sat(t/a.plan[0]);
    var dx=a.x+(x-a.x)*q,dy=a.y+(y-a.y)*q-17*sin(pi*q);
    stroke(g,a.x,a.y+3,dx,dy,still?0:-a.side*18*q,5,deep,ice);
    if(!small)stroke(g,a.x,a.y+4,dx,dy,-a.side*(11+8*sin(10*t))*q,2.8,sea,white);
    if(!b){
      place(g,dx,dy,still?0:t*4,.72+.28*q);
      oval(g,0,0,6.4,5,navy);oval(g,0,0,5.5,4.3,blue);
      stroke(g,-5,-1,5,1,-7,3,sea,white);oval(g,2,-1,1.5,1.4,white);
      if(!small)stroke(g,-10,2,9,-2,13,3,sea,ice);
      g.restore();
    }
  }
  if(b&&b.hits.length){
    var side=n%2?1:-1;
    if(still)crest(g,x+side*15,y,side,.51,.67,true);
    else if(!a.big)crest(g,x-side*17,y,side,sat((age+.052)/.49),b.last?1.27:.94,small);
    else for(i=-1;i<=1;i+=2){
      var pull=out(age/.29);
      crest(g,x+i*(b.last?8+pull*11:31-pull*15),y,b.last?i:-i,
        sat((age+.045)/(b.last?.59:.34)),b.last?1.42:.53,small);
    }
    for(i=0;i<b.hits.length;i++){
      var hit=b.hits[i],r=still?.52:sat(age/.28);
      if(r<1){
        g.globalAlpha=fade*(1-r);
        stroke(g,hit.x-10,hit.y+2,hit.x+10,hit.y+2,5+6*r,3,sea,white);
        if(!small)oval(g,hit.x+side*7,hit.y-13*sin(pi*r),1.4,2.7,ice);
      }
    }
  }
  g.restore();
}});
function finish(g,p,t,v){
  var a=p.deal;if(!a||a.cut||a.end==null)return;
  for(var j=0;j<a.signs.length;j++){
    var h=a.signs[j],w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.dead||w.u.st[a.cards?'mark':'wet']!==h.mark)continue;
    var x=w.x*16+8,y=w.y*16+12,k=out(t);
    if(a.cards){
      // 밀려난 뒤에도 불씨가 표식과 함께 옮겨 간다.
      for(var i=0;i<4;i++){
        place(g,x,y,pi*.25+pi*.5*i,1);
        var r=16-10*k;
        poly(g,plum,[r-4,0,r,-3,r+6,0,r,3]);poly(g,gold,[r-2,0,r,-2,r+4,0,r,2]);
        poly(g,coral,[r+1,0,r+4,-1,r+10-6*k,0,r+4,1]);g.restore();
      }
    }else{
      stroke(g,x-14+7*k,y-5,x+14-7*k,y-5,14-7*k,3,blue,ice);
      if(!M.compact(v))stroke(g,x+12-7*k,y-3,x-12+7*k,y-3,10-6*k,2,navy,sea);
    }
  }
}
M.solo.gambit={floor:0,delay:.04,span:.66,draw:finish,scene:function(g,p){
  var a=p.deal;if(!a||a.cut||p.landed)return;
  stroke(g,a.x-a.side*44,a.y-13,a.x-a.side*16,a.y+7,a.side*18,2,coral,gold);
}};
M.solo.namora={floor:1,delay:.04,span:.78,draw:finish,scene:function(g,p){
  var a=p.deal;if(!a||a.cut||p.landed)return;
  stroke(g,a.tx-28,a.ty,a.tx+28,a.ty,18,3,deep,ice);
  stroke(g,a.tx+28,a.ty,a.tx-28,a.ty,18,3,blue,sea);
}};
})(DS);
