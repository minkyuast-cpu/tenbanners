// 한빛탑 위의 검은 해. 각자 자기 챔프만 움직이고 장판은 같은 시각과 회차에서 계산한다.
(function(D){
'use strict';
var R=D.sunRaid={}, midnight=Date.parse('2026-12-27T00:00:00+09:00'),day=86400000;
var first=midnight+22*3600000,lobby=1800000, intro=9000, length=1800000-intro;
var W=11,H=14,period=4800,offset=2000;
R.midnight=midnight;R.day=day;R.lobby=lobby;
R.retryMs=300000;R.maxTick=Math.floor((length-offset)/period);
R.hp=4250000;R.first=first;R.intro=intro;R.length=length;R.period=period;
// 12월 27일 개입 시점에 서버가 확정한 총 피해. 개인 기록에 더하지 않고 그 뒤의 공격만 5%에서 뺀다.
R.boltBase=365207;      // 2026-12-27T13:11:22.535Z
// 첫날 추첨과 미수령 보상은 그날의 체력으로 다시 계산한다. 연습과 이후 회차는 처음 체력의 15%.
R.maxHp=function(d){return d===0?R.hp:Math.round(R.hp*.15);};
R.bossLife=function(d,sum){
  var hit=d===0&&sum>=R.boltBase?Math.max(0,R.hp-Math.round(R.hp/20)-R.boltBase):0;
  return Math.max(0,R.maxHp(d)-sum-hit);
};
// 이전 판에서 이미 기다리던 사람도 첫날에는 같은 시각부터 다시 합류한다.
R.returnAt=function(d,due){return d===0&&due?first+intro:due;};
R.schedule=function(ms){
  var d=Math.max(0,Math.floor((ms-midnight)/day)),start=first+d*day,open=start-lobby,go=start+intro,end=go+length;
  return {d:d,start:start,open:open,go:go,end:end,mode:ms<open?'early':ms<start?'hall':ms<go?'intro':ms<end?'fight':'over'};
};
R.stats=function(h){
  // 전당의 능력치를 좁은 폭으로 환산한다. 낮은 단도 피해를 피하고 반격하면 끝까지 싸울 수 있다.
  var tier=Math.max(1,Math.min(11,h.tier||D.tierOfL(h.L||1)));
  var edge=Math.max(h.atk||1,h.mag||1),range=(h.rng||[1,1])[1];
  return {hp:Math.round(800+102*tier+Math.min(670,(h.hp||1)*.21)),
    power:Math.round(64+36*tier+Math.min(200,edge*.13)),radius:range>=3?8:range>=2?6:4,near:range<2};
};
var titles=['세 갈래 낙뢰','불타는 다리','비스듬한 섬광','검은 해의 눈','일식의 틈','되돌아온 불길'];
// 발밑이 사거리의 중심이다. 이동은 직전 공격의 여운 뒤부터 다음 예고 직전까지만 한다.
// 참가자 위치나 통신 순서와 무관하게 같은 순간에는 모두 같은 보스를 본다.
var route=[[5,5],[2,7],[7,6],[5,8],[8,5],[3,6]];
function stand(d,i){
  if(i<0)return {x:5,y:4};
  var v=route[i%6],flip=(d+Math.floor(i/6))%2;
  return {x:flip?10-v[0]:v[0],y:v[1]};
}
function stage(i){return i>=180?3:i>=66?2:1;}
function windup(i){return stage(i)===3?1780:stage(i)===2?2110:2500;}
// 다섯째와 여섯째는 다리를 건너뛰며 이어 친다. 두 타격 사이의 빈 시간만 앞뒤로 나눈다.
// 여섯 수의 길이는 같아서 중간 합류, 관전, 복귀도 같은 회차를 찾는다.
// 첫날 개입 전 기준. 11단 열 명씩 20팀, 5분에 2~4 / 4~6 / 7~9번 실수할 때 16 / 12 / 8팀 격파 (h_sunraid).
function cue(i){
  var k=i%6,shift=(period-windup(i)-1080)/2;
  return offset+i*period+(k===4?shift:k===5?-shift:0);
}
function turn(t){
  if(t<offset)return -1;
  var i=Math.floor((t-offset)/period);
  return t<cue(i)?i-1:t>=cue(i+1)?i+1:i;
}
R.bossAt=function(d,t){
  var i=turn(t)+1,a=stand(d,i-1),b=stand(d,i);
  var end=cue(i),begin=i?cue(i-1)+windup(i-1)+520:0;
  var f=Math.max(0,Math.min(1,(t-begin)/(end-begin))),walk=f*f*(3-2*f);
  return {x:a.x+(b.x-a.x)*walk,y:a.y+(b.y-a.y)*walk,
    leap:i%6===5?(f>0&&f<1?Math.sin(Math.PI*f):0):0,
    stride:walk>0&&walk<1?Math.sin(walk*Math.PI*Math.max(1,Math.abs(b.x-a.x))):0};
};
R.inRange=function(u,b,r){
  return (u.x-b.x)*(u.x-b.x)+(u.y-b.y)*(u.y-b.y)<=r*r;
};
R.pattern=function(d,i){
  var k=i%6,phase=stage(i),o=stand(d,i),b=Math.floor(i/6)+d,mask=[],x,y;
  var across=b%2===1,shift=Math.floor(i/6);
  for(y=4;y<H;y++)for(x=0;x<W;x++){
    var dx=x-o.x,dy=y-o.y;
    // 일식 때 열렸던 두 길을 다음 불길이 그대로 훑는다. 다음 차례에는 가로와 세로가 바뀐다.
    var lane=across?Math.min(Math.abs(y-6),Math.abs(y-11)):Math.min(Math.abs(x-2),Math.abs(x-8));
    var red=k===0?(dx+15+shift)%5<phase+1:k===1?(dy+10+shift)%5<(phase===3?4:3):
      k===2?(dx+(o.x<5?dy:-dy)+24+shift)%6<phase+2:k===3?(dx*dx+dy*dy<(phase===3?15:10))===(b%2===0):
      k===4?lane>(phase===3?0:1):lane<=1;
    mask[y*W+x]=red;
  }
  var at=cue(i);
  return {i:i,phase:phase,k:k,across:across,name:titles[k],push:k===0||k===3?2:0,origin:o,mask:mask,at:at,hit:at+windup(i)};
};
R.hazard=function(d,elapsed){
  var i=turn(elapsed);
  var p=i<0||elapsed>=length?null:R.pattern(d,i);
  return p&&p.hit<length?p:null;
};
R.red=function(p,u){return !!p&&!!p.mask[u.x+W*u.y];};
R.inside=function(x,y){return x>=0&&x<W&&y>=4&&y<H;};
// 이미 맞은 공격은 반복하지 않는다. 복귀 직후에는 다음 장판을 눈으로 보고 피할 수 있는 칸에서 시작한다.
R.spawn=function(d,t,course){
  var rules=course||R,p=rules.hazard(d,t),b=rules.bossAt(d,t),best=Infinity,pos;
  for(var y=4;y<H;y++)for(var x=0;x<W;x++){
    var tile={x:x,y:y};
    if(p&&t<p.hit&&R.red(p,tile))continue;
    var score=Math.hypot(x-b.x,y-b.y-2);
    if(score<best){best=score;pos=tile;}
  }
  pos.tick=p?p.i-(t<p.hit?1:0):t<offset?-1:course?Math.floor((t-offset)/period):R.maxTick;
  return pos;
};
R.bounds=function(u,elapsed,combat){
  // 접속이 끊긴 뒤 밀린 공격을 다시 쏟거나, 장판을 여러 번 맞히지 않는다.
  var i=Math.max(0,(u.tick==null?-1:u.tick)+1),events=[];
  while((u.course?u.course.cue(i):cue(i))<=elapsed){
    var p=(u.course||R).pattern(u.d,i++);if(elapsed<p.hit||p.hit>=length)break;
    u.tick=p.i;
    if(u.dead)continue;
    if(u.course&&combat)combat.advance(p.hit);
    if(u.dead)continue;
    if(u.course&&R.bell.broken(p,u)){
      u.focus=1;events.push({i:p.i,evade:true,break:true});continue;
    }
    if(p.freeze?u.slipped===p.i:R.red(p,u)){
      var hurt=u.course?320+55*p.phase+(p.breakable?120:0):460+48*p.phase+(p.k===4?130:0);
      if(combat)hurt=combat.hurt(hurt,p);
      else u.hp=Math.max(0,u.hp-hurt);
      u.dead=+!u.hp;u.focus=0;
      if(u.dead)u.fell=p.hit;
      // 낙뢰는 다리 아래로, 검은 해는 보스에게서 바깥으로 밀어낸다.
      var dx=(p.radial||p.k===3)?Math.sign(u.x-p.origin.x):0,dy=(p.radial||p.k===3)?Math.sign(u.y-p.origin.y):1;
      if(!dx&&!dy)dy=1;
      var beforeX=u.x,beforeY=u.y,dist=u.dead?0:p.push;
      u.x=Math.max(0,Math.min(W-1,u.x+dx*dist));
      u.y=Math.max(4,Math.min(H-1,u.y+dy*dist));
      var pushed=Math.max(Math.abs(u.x-beforeX),Math.abs(u.y-beforeY));
      if(pushed&&combat)combat.sim.cutChannel(combat.me);
      events.push({i:p.i,hurt:hurt,push:pushed});
    }else if(u.dodge===p.i||p.safe&&p.safe.length||p.freeze){
      if(p.safe&&p.safe.length&&combat){
        u.chime={i:p.i,side:u.x<5?0:1};
        var me=combat.me;
        me.mp=Math.min(me.mmp,me.mp+Math.ceil(me.mmp*.16));
      }
      if(combat)combat.advance(p.hit);
      u.focus=1;events.push({i:p.i,evade:true});
    }
  }
  return events;
};
R.contrib=function(rows,d){
  var unique=Object.create(null),arr=[],sum=0;
  rows.forEach(function(r){
    if(r.d!==d||!r.hero||!(r.dmg>0)||!r.id||!Number.isFinite(r.dmg)||r.dmg>R.maxHp(d))return;
    if(!unique[r.id]||unique[r.id].dmg<r.dmg)unique[r.id]=r;
  });
  Object.keys(unique).sort().forEach(function(k){arr.push(unique[k]);sum+=unique[k].dmg;});
  return {list:arr,sum:sum};
};
// 실제 확정한 기여량의 합 위에 한 점만 찍는다. 순서가 다른 기기와 재접속도 같은 칸에 멈춘다.
R.draw=function(rows,d,bell){
  var a=R.contrib(rows,d);
  if(bell){
    var late=a.list.reduce(function(n,r){return n+(r.late||0);},0);
    if(d<R.bell.day||R.bell.life(R.maxHp(d),a.sum,late)>0)return null;
    a.bell=true;a.day=d;
  }else if(R.bossLife(d,a.sum)>0)return null;
  // 토벌에 참가한 사람과 돌림판의 칸을 구분한다. 전투에 들어온 뒤 피해를 주지 못한 동료도 검을 받는다.
  var go=first+d*day+intro,cut=go+length,seen=Object.create(null);
  a.list.forEach(function(r){
    seen[r.id]=1;
    if(r.stop)cut=Math.min(cut,r.stop);
  });
  var tickets=a.list.filter(function(r){return !r.offDraw;}),pool=0;
  rows.forEach(function(r){
    if(r.d===d&&r.hero&&r.id&&!seen[r.id]&&r.dmg===0&&r.at>=go&&r.joined<=cut){
      seen[r.id]=1;a.list.push(r);
    }
  });
  tickets.forEach(function(r){pool+=r.dmg;});
  if(!pool){a.parts=[];a.winner=null;return a;}
  var seed=(0x7463a8b1+d)>>>0;
  tickets.forEach(function(r){
    var s=r.id+'|'+r.dmg+'|'+r.joined+';';
    for(var i=0;i<s.length;i++){seed=Math.imul(seed^s.charCodeAt(i),16777619)>>>0;}
  });
  seed=Math.imul(seed^(seed>>>16),0x7feb352d)>>>0;
  seed=Math.imul(seed^(seed>>>15),0x846ca68b)>>>0;
  var point=(seed^(seed>>>16))>>>0,ticket=Math.floor(point/4294967296*pool),from=0;
  a.parts=tickets.map(function(r,i){
    var l=from;from+=r.dmg;
    if(ticket>=l&&ticket<from){a.winner=r;a.index=i;a.target=(l+r.dmg/2)/pool;}
    return {row:r,start:l/pool,end:from/pool};
  });
  var settled=d===0&&a.list.some(function(r){return !!r.settled;});
  if(settled){
    // 명단이 일부만 왔거나 기존 특별 수령 기록과 충돌하면 다른 사람을 뽑지 않는다.
    if(!tickets.some(function(r){return r.settled===1;})||a.list.some(function(r){return r.claimed&&r.settled!==1;})){
      a.unconfirmed=true;a.winner=null;a.parts=[];return a;
    }
  }
  tickets.some(function(r,i){
    if(settled?r.settled!==1:!r.claimed)return false;
    a.index=i;a.winner=r;a.target=(a.parts[i].start+a.parts[i].end)/2;return true;
  });
  return a;
};
R.cleared=function(rows,bell){
  var days=Object.create(null);
  for(var i=0;i<rows.length;i++)days[rows[i].d]=1;
  var ds=Object.keys(days).map(Number).sort(function(a,b){return a-b;});
  for(i=0;i<ds.length;i++){var result=R.draw(rows,ds[i],bell);if(result){result.day=ds[i];return result;}}
  return null;
};
})(DS);
