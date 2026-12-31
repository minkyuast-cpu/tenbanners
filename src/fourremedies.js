// 이제마. 스물네 칸 약장에서 두 번 달여 따르는 약과 네 사람에게 다른 약을 고르는 손길.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,box=P.rect,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,stamp=P.stamps(true),sin=Math.sin,pi=Math.PI;
var ink='#21152b',clay='#ad4e30',wood='#602236',gold='#ffbc43',ivory='#fffbdc';
var pine='#084657',celadon='#24b298',aqua='#a8ffdb',leaf='#adff60',blue='#69d9ff';
var dyes=[leaf,blue,'#ff7060',gold],slots=[[-35,1],[35,1],[-7,-9],[7,1]];
function sprig(g,i){
  var col=dyes[i];
  stroke(g,0,1,0,-17,1,2,pine,ivory);
  for(var j=-1;j<=1;j+=2){
    stroke(g,0,0,9*j,-8,3*j,6,pine,col);
    if(i!==2)stroke(g,0,-4,j*(i===1?5:8),i===1?-17:-13,3*j,5,pine,col);
  }
  if(i===2){
    for(j=-1;j<=1;j++){
      oval(g,j*4,-11-Math.abs(j-1)*2,4,4,ink);
      oval(g,j*4,-11-Math.abs(j-1)*2,3.3,3.3,col);
      oval(g,j*4-1,-12-Math.abs(j-1)*2,1,1,ivory);
    }
  }else stroke(g,0,-4,1,-19,2,6,pine,col);
  if(i===3)for(j=0;j<6;j++)oval(g,4*sin(j*pi/3),-14+4*Math.cos(j*pi/3),2.6,3,gold);
}
function herb(g,i,x,y,z,r){
  place(g,x,y,r||0,z);stamp(g,'h'+i,-11,-22,22,24,sprig,i);g.restore();
}
// 이 기술의 첫 처방이 실제 남긴 강화만 읽는다. 체력만 받은 사람에게는 표식을 달지 않는다.
function remedy(i){
  return function(g,a,w,v,front,spn,pose,step){
    var raised=!v.calmN&&(i===2?pose==='atk':i===1?pose==='hit':step);
    herb(g,i,i===3?-5:5,-1,raised?.52:.33,i===3?-.95:raised?.92:.45);
  };
}
var marks={atk:remedy(2),def:remedy(1),quick:remedy(3)};
function dose(c,events,i){
  var a=c.brew,id=events[i].ids||[],list=Object.create(null);
  a.n++;a.mark=c.V.gclk;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(id.indexOf(e.id)<0)continue;
    var u=c.V.vu[e.id];if(!u||u.gone||u.u.dead||u.u.veil||u.u.side!==c.u.side)continue;
    if(a.n===1&&e.t==='buff'&&marks[e.s])M.bestow(c,events,i,e.s,marks[e.s]);
    if(e.t==='cleanse'&&a.big)list[e.id]=blue;
    if(e.t==='heal'&&e.v>0&&!e.drain&&!list[e.id])list[e.id]=leaf;
  }
  a.gifts=list;
  if(Object.keys(list).length)c.sfx(a.n===a.count?'heal':'chant');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('leejema',big),{guest:'leejema',tier:big?5:4,own:1,
    motion:big?'약장 네 칸을 열어 네 사람에게 약 건네기':'약장에서 약을 꺼내 청자로 두 번 따르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.72:.43).castPose(celadon);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;
      // 도감에선 병사들 뒤, 긴 전장에선 자막 아래쪽에 약장을 펼친다.
      var w=v.W/v.k||192,h=v.H/v.k||122,low=top+h-y>118,z=Math.min(low?1.21:.93,w/(big?202:142));
      var gap=(big?100:69)*z,ox=Math.max(left+gap,Math.min(left+w-gap,x));
      var a=M.bindCast(c,'brew',dose,{big:big,n:0,count:c.S.tempo.count,mark:v.gclk,
        side:c.u.side,sim:v.sim,z:z,ox:ox,oy:low?y+66*z:Math.max(top+28*z,y-51*z),gifts:{}});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('fourRemedies',{a:a,dur:c.e.dur+.99});
    },cancel:M.cancelCast
  });
});
function pot(g){
  for(var j=0;j<2;j++){
    g.strokeStyle=j?gold:ink;g.lineWidth=j?1.9:4.2;g.beginPath();g.arc(0,0,13,pi,pi*2);g.stroke();
  }
  poly(g,ink,[-9,-5,-16,-6,-21,-13,-15,-13,-7,-10]);
  poly(g,aqua,[-9,-7,-15,-8,-19,-12,-7,-9]);
  oval(g,0,0,13,10,ink);oval(g,0,-1,12,9,pine);oval(g,-1,-2,11,8,celadon);
  oval(g,0,-7,10,3,ink);oval(g,0,-8,9,2,gold);oval(g,0,-9,7,2,pine);oval(g,0,-11,2,2,ivory);
  stroke(g,-11,0,-2,-5,-4,3,aqua,ivory);
  stroke(g,-12,1,11,1,7,2,pine,gold);
  for(var i=-1;i<2;i++)stroke(g,i*5-2,1,i*5+2,-4,-2,3,pine,ivory);
}
// 손잡이와 약장 안쪽은 고정된 판에, 당겨 나오는 서랍과 약재만 따로 그린다.
function chest(g){
  box(g,-45,-21,90,43,ink);box(g,-44,-20,88,41,wood);
  for(var i=0;i<6;i++)for(var j=0;j<4;j++){
    var x=-35+14*i,y=-14+10*j;
    box(g,x-6.8,y-4.8,13.6,9.6,ink);box(g,x-6,y-4,12,8,clay);
    box(g,x-6,y-4,12,1,'#fc9d51');box(g,x-6,y+1,12,3,'#84322d');
    oval(g,x,y+.6,2.6,2.7,wood);oval(g,x,y,1.8,1.8,gold);oval(g,x-.4,y-.7,.8,.8,ivory);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,-20,44,-21,49,-26,46,-18,0,-18]);
    poly(g,gold,[0,-21,40,-21,48,-25,44,-20,0,-19]);
    box(g,42,-19,1,40,gold);box(g,0,20,46,2,ink);box(g,0,20,45,1,gold);
    poly(g,ink,[32,21,45,21,45,25,40,25,38,23,32,23]);g.restore();
  }
}
function open(g,i,k,high){
  var x=slots[i][0],y=slots[i][1],col=dyes[i],h=k*7;
  place(g,x,y,0,1);
  box(g,-7,-5,14,11,ink);box(g,-6,-4,12,3+h,col);
  g.save();g.globalAlpha*=.37*k;
  poly(g,col,[-6,1,6,1,12,-high,-12,-high]);g.restore();
  herb(g,i,0,0,k*(high/19));
  box(g,-8,h-3,16,9,ink);box(g,-7,h-2,14,7,col);box(g,-6,h-1,12,5,wood);
  oval(g,0,h+1,2.4,2.4,gold);oval(g,0,h+1,1.4,1.4,ink);g.restore();
}
function shelf(g,n,u){
  stamp(g,'chest',-50,-27,100,53,chest);
  for(var j=0;j<n;j++)if(j<n-1||u>0)open(g,j,j<n-1?.79:u,j<n-1?14:21);
}
// 어깨, 배, 가슴, 골반에 따라 옷의 바깥선과 약빛이 모이는 곳을 다르게 한다.
var build=[[11,5,6,-25],[7,10,8,-16],[9,7,6,-21],[6,5,10,-9]];
function person(g,i){
  var b=build[i],s=b[0],m=b[1],l=b[2],col=dyes[i],shade=['#377354','#345ea1','#a53149','#b15b32'][i];
  var skin='#ffc480',low=i===1?-13:-16;
  // 허리띠 아래는 두루마기 자락으로 모으고, 약장 쪽 소매 위에 손을 내민다.
  if(i%2)g.scale(-1,1);
  oval(g,0,-4,12,2.7,wood);
  g.lineWidth=2;g.strokeStyle=ink;g.fillStyle=shade;
  g.beginPath();g.moveTo(-3,-31);g.lineTo(-s,-28);g.quadraticCurveTo(-s-3,-23,-s-2,-13);
  g.lineTo(-m,-12);g.lineTo(-l-1,-5);g.quadraticCurveTo(1,-2,l+1,-5);
  g.lineTo(m,-13);g.lineTo(s+2,-11);g.lineTo(s+2,-21);g.lineTo(s,-27);
  g.lineTo(3,-31);g.closePath();g.stroke();g.fill();
  poly(g,col,[-3,-31,-s,-28,-s-2,-18,-m,-21,-l,-5,0,-6,3,-12,2,-6,l-1,-6,m,-16,s,-27,3,-31]);
  poly(g,ivory,[-4,-31,4,-22,6,-25,0,-31]);
  poly(g,ink,[4,-32,-5,-21,-4,-18,7,-29]);
  poly(g,ivory,[4,-31,-4,-21,-4,-19,6,-29]);
  poly(g,ink,[-m,low-1,m,low-2,m,low+1,-m,low+2]);
  poly(g,shade,[1,low,6,-5,3,-6,-1,low]);
  oval(g,1,low,1.8,1.8,gold);
  poly(g,shade,[-s,-26,-s+2,-21,-1,-15,-4,-11,-s-2,-15]);
  stroke(g,-s,-25,-5,-14,3,2.7,col,ivory);
  poly(g,shade,[s-2,-25,s+1,-20,12,-23,13,-17,7,-13,4,-16]);
  poly(g,col,[s-2,-24,s,-19,11,-22,11,-18,7,-16,6,-18]);
  stroke(g,11,-21,15,-23,1,4,skin,ivory);
  // 상투와 비녀, 동정의 흰 선이 작은 도감에서도 얼굴과 겹치지 않게 한다.
  oval(g,0,-35,6,7,ink);
  oval(g,i<2?-1:-5,i<2?-42:-37,3,3,ink);
  if(i>=2){box(g,-9,-38,9,1,gold);oval(g,-9,-37.6,1.7,1.7,col);}
  oval(g,1,-34,4.6,5.2,skin);oval(g,2,-34,3.6,4,ivory);
  poly(g,ink,[-5,-34,-5,-40,3,-41,6,-36,2,-38,-2,-36,-4,-32]);
  if(i<2){
    box(g,-5,-39,10,1.5,col);
    poly(g,ink,[-3,-32,1,-30,5,-32,2,i?-28:-25,-2,-29]);
  }
  box(g,.4,-35,1.2,1.3,ink);box(g,4,-35,1.2,1.3,ink);
}
function people(g,n,q,hit){
  for(var i=0;i<n;i++){
    var s=i%2?1:-1,u=i===n-1?q:1;
    var x=s*((i<2?56:83)+4*hit),y=(i<2?26:23)+9*(1-u)-2*hit;
    place(g,x,y,0,.78+.2*u+.06*hit);
    g.globalAlpha*=u*(.84+.16*hit);
    stamp(g,'p'+i,-16,-46,32,47,person,i);
    herb(g,i,-s*12,-21,.39,-s*.64);
    g.restore();
  }
}
// 두 번째엔 약탕기를 더 높이 들고 깊게 기울여 사발을 채운다.
function pour(g,last,q,calm){
  var k=calm?.64:sin(pi*q),angle=(last?.91:.67)*k,x=44+4*k,y=1-(last?10:6)*k;
  var dx=19*Math.cos(angle)+12*sin(angle),dy=19*sin(angle)-12*Math.cos(angle);
  oval(g,17,22,13,2.5,ink);
  poly(g,ink,[1,11,33,11,29,18,22,23,12,23,5,18]);
  poly(g,aqua,[3,12,31,12,27,18,22,21,12,21,6,17]);
  oval(g,17,12,16,4,ink);oval(g,17,12,14,3,ivory);oval(g,17,12,last?13:10,2,clay);
  stroke(g,x-dx,y+dy,17,13,6,8*k,clay,gold);
  stroke(g,x-dx,y+dy,17,13,7,3*k,gold,ivory);
  place(g,x,y,-angle,1);stamp(g,'pot',-22,-16,36,27,pot);g.restore();
  for(var i=-1;i<2;i++)stroke(g,17+i*5,11,14+i*6,-5-9*k,6,2,aqua,ivory);
}
function curl(g,clean){
  stroke(g,-10,-5,10,-2,7,4,pine,clean?blue:leaf);
  for(var s=-1;s<=1;s+=2)herb(g,clean?1:0,s*8,-2,.55,s*(clean?.95:.4));
}
X.kind('fourRemedies',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n||v.sim.result)return;
  var calm=v.calmN,d=v.gclk-a.mark,fin=a.n===a.count;
  var u=calm?1:out(d/.35),q=calm?.5:ramp(d/(a.big?.5:.79));
  var rise=calm?1:out((v.gclk-a.at)/.32),hit=fin&&!calm?sin(q*pi):0;
  g.save();if(fin)g.globalAlpha*=1-ramp((d-.45)/.49);
  place(g,a.ox,a.oy+6*(1-rise),0,a.z*(.67+.33*rise));
  if(a.big){
    people(g,a.n,u,hit);
    place(g,0,0,0,.94+.07*hit);shelf(g,a.n,u);g.restore();
  }else{
    place(g,-22,-2,0,.89);shelf(g,a.n,u);g.restore();pour(g,fin,q,calm);
    // 한 줄기는 약장에 남고, 한 줄기는 주둥이를 기울이기 전에 약탕기로 넘어간다.
    if(!calm&&d<.32){
      var hop=ramp(d/.32),lift=sin(pi*hop),sx=-22+slots[a.n-1][0]*.89;
      herb(g,a.n-1,sx+(43-sx)*hop,-6-14*lift,.84*lift,hop*pi);
    }
  }
  g.restore();
  var count=0;
  for(var id in a.gifts){
    var w=v.vu[id];if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))continue;
    var x=w.x*16+8,y=w.y*16+13,clean=a.gifts[id]===blue;
    var origin=a.big?slots[a.n-1]:[17,12];
    place(g,x,y,0,1);
    if(!calm)g.globalAlpha*=1-.78*q;
    if(!M.compactCast(v)&&count++<4){
      var dx=a.ox+origin[0]*a.z-x,dy=a.oy+origin[1]*a.z-y;
      stroke(g,dx,dy,0,0,(dx>0?-1:1)*(12+22*q),sin(q*pi)*(fin?7:4),clean?blue:celadon,ivory);
    }
    g.translate(0,-2*q);stamp(g,'c'+clean,-17,-16,34,20,curl,clean);g.restore();
  }
  g.restore();
}});
// 마지막 서랍이 열리면 네 갈래 약김이 체질마다 다른 자리에 닿는다.
M.solo.leejema={floor:1,delay:.01,span:.82,
  scene:function(g,p){
    var a=p.brew;if(!a||a.cut||a.sim.result)return;
    // 칸마다 약방울 한 알을 남겨, 회복할 사람이 없어도 몇 번째 약인지 보인다.
    for(var i=0;i<a.n;i++){
      var x=p.x+(i-(a.count-1)/2)*5;
      oval(g,x,p.y+7,2.5,1.9,ink);oval(g,x,p.y+7,1.8,1.3,a.big?dyes[i]:aqua);
    }
  },
  draw:function(g,p,t,v){
    var a=p.brew;if(!a||a.cut||a.n!==a.count||v.sim.result)return;
    place(g,a.ox,a.oy,0,a.z);
    var u=out(t/.57),k=sin(t*pi);
    for(var i=0;i<4;i++){
      var x=slots[i][0],y=slots[i][1],s=i%2?1:-1;
      var dx=s*(i<2?56:83)-x,dy=(i<2?26:23)+build[i][3]-y;
      var h=i<2?-18:20;
      stroke(g,x,y,x+u*dx,y+u*dy,h*s,7*k,dyes[i],ivory);
      herb(g,i,x+u*dx,y+u*dy+3,.58*k,s*.34);
    }
    g.restore();
  }
};
})(DS);
