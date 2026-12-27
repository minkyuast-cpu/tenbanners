// 한빛탑 위의 검은 해. 각자 자기 챔프만 움직이고 장판은 같은 시각과 회차에서 계산한다.
(function(D){
'use strict';
var R=D.sunRaid={}, first=Date.UTC(2026,11,27,12),day=86400000, intro=9000, length=300000;
var W=11,H=14,period=4800,offset=2000;
R.hp=840000;R.first=first;R.intro=intro;R.length=length;R.period=period;
R.schedule=function(ms){
  var d=Math.max(0,Math.floor((ms-first+21*3600000)/day)),start=first+d*day,open=start-1800000,go=start+intro,end=go+length;
  return {d:d,start:start,open:open,go:go,end:end,mode:ms<open?'early':ms<start?'hall':ms<go?'intro':ms<end?'fight':'over'};
};
R.stats=function(h){
  // 전당의 능력치를 좁은 폭으로 환산한다. 낮은 단도 피해를 피하고 반격하면 끝까지 싸울 수 있다.
  var tier=Math.max(1,Math.min(11,h.tier||D.tierOfL(h.L||1)));
  var edge=Math.max(h.atk||1,h.mag||1),range=(h.rng||[1,1])[1];
  return {hp:Math.round(800+102*tier+Math.min(670,(h.hp||1)*.21)),
    power:Math.round(64+36*tier+Math.min(200,edge*.13)),reach:range>=3?12:range>=2?10:8,
    time:2400,near:range<2};
};
var titles=['세 갈래 낙뢰','불타는 다리','비스듬한 섬광','검은 해의 눈','일식의 틈','두 겹의 불꽃'];
R.pattern=function(d,i){
  var k=i%6,phase=i>=42?3:i>=21?2:1,b=(i*7+3*d+Math.floor(i/6))%11,mask=[],x,y,z;
  for(y=4;y<H;y++)for(x=0;x<W;x++){
    z=(b+x+2*y)%5;
    var red=k===0?(x+b)%5<phase+1:k===1?(y+b)%5<(phase===3?4:3):
      k===2?(x+y+b)%6<phase+2:k===3?((x-5)*(x-5)+(y-8)*(y-8)<(phase===3?17:11))===(b%2===0):
      k===4?Math.abs(x-2-b%7)>(phase===1?2:1):z<(phase===1?2:3);
    mask[y*W+x]=red;
  }
  var at=offset+i*period;
  return {i:i,phase:phase,k:k,name:titles[k],push:k===0||k===3?2:0,mask:mask,at:at,hit:at+[0,2500,2110,1780][phase]};
};
R.hazard=function(d,elapsed){
  var i=Math.floor((elapsed-offset)/period);
  var p=i<0||elapsed>=length?null:R.pattern(d,i);
  return p&&p.hit<length?p:null;
};
R.red=function(p,u){return !!p&&!!p.mask[u.x+W*u.y];};
R.inside=function(x,y){return x>=0&&x<W&&y>=4&&y<H;};
R.bounds=function(u,elapsed){
  // 접속이 끊긴 뒤 밀린 공격을 다시 쏟거나, 장판을 여러 번 맞히지 않는다.
  var i=Math.max(0,(u.tick==null?-1:u.tick)+1),events=[];
  while(offset+i*period<=elapsed){
    var p=R.pattern(u.d,i++);if(elapsed<p.hit||p.hit>=length)break;
    u.tick=p.i;
    if(u.dead)continue;
    if(R.red(p,u)){
      var hurt=460+48*p.phase+(p.k===4?130:0);
      u.hp=Math.max(0,u.hp-hurt);u.dead=+!u.hp;u.focus=0;
      // 탑에서 바깥쪽으로 번지는 충격파. 같은 공격은 재접속해도 한 번만 민다.
      var push=u.dead?0:Math.min(p.push, H-1-u.y);
      u.y+=push;
      events.push({i:p.i,hurt:hurt,push:push});
    }else if(u.dodge===p.i){
      u.focus=1;events.push({i:p.i,evade:true});
    }
  }
  return events;
};
R.strike=function(u,st,t,skill){
  var key=skill?'heavy':'light';
  if(u.dead||u.hp<=0||u.y>st.reach||t<0||t>=length||u[key]>t||u.busy>t)return 0;
  var counter=!!u.focus;
  var amount=Math.round(st.power*(st.near?1.09:1)*(skill?3.05:1)*(counter?1.55:1));
  u.focus=0;u[key]=t+(skill?9400:st.time);u.busy=t+350;
  u.dmg+=amount;u.kind=counter?3:skill?2:1;u.act=first+u.d*day+intro+t;
  return amount;
};
R.contrib=function(rows,d){
  var unique=Object.create(null),arr=[],sum=0;
  rows.forEach(function(r){
    if(r.d!==d||!r.hero||!(r.dmg>0)||!r.id||!Number.isFinite(r.dmg)||r.dmg>R.hp)return;
    if(!unique[r.id]||unique[r.id].dmg<r.dmg)unique[r.id]=r;
  });
  Object.keys(unique).sort().forEach(function(k){arr.push(unique[k]);sum+=unique[k].dmg;});
  return {list:arr,sum:sum};
};
// 실제 확정한 기여량의 합 위에 한 점만 찍는다. 순서가 다른 기기와 재접속도 같은 칸에 멈춘다.
R.draw=function(rows,d){
  var a=R.contrib(rows,d);
  if(a.sum<R.hp)return null;
  var seed=(0x7463a8b1+d)>>>0;
  a.list.forEach(function(r){
    var s=r.id+'|'+r.dmg+'|'+r.joined+';';
    for(var i=0;i<s.length;i++){seed=Math.imul(seed^s.charCodeAt(i),16777619)>>>0;}
  });
  seed=Math.imul(seed^(seed>>>16),0x7feb352d)>>>0;
  seed=Math.imul(seed^(seed>>>15),0x846ca68b)>>>0;
  var point=(seed^(seed>>>16))>>>0,ticket=Math.floor(point/4294967296*a.sum),from=0;
  a.parts=a.list.map(function(r,i){
    var l=from;from+=r.dmg;
    if(ticket>=l&&ticket<from){a.winner=r;a.index=i;a.target=(l+r.dmg/2)/a.sum;}
    return {row:r,start:l/a.sum,end:from/a.sum};
  });
  a.list.some(function(r,i){
    if(!r.claimed)return false;
    a.index=i;a.winner=r;a.target=(a.parts[i].start+a.parts[i].end)/2;return true;
  });
  return a;
};
R.cleared=function(rows){
  var days=Object.create(null);
  for(var i=0;i<rows.length;i++)days[rows[i].d]=1;
  var ds=Object.keys(days).map(Number).sort(function(a,b){return a-b;});
  for(i=0;i<ds.length;i++){var result=R.draw(rows,ds[i]);if(result){result.day=ds[i];return result;}}
  return null;
};
})(DS);
