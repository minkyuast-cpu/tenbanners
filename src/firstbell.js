// 새해 첫 종. 위치와 예고는 개전 시각만으로 계산한다. 늦게 들어와도 같은 칸이 같은 순간에 터진다.
(function(D){
'use strict';
var R=D.sunRaid,B=R.bell={},period=R.period;
B.day=(Date.parse('2027-01-01T22:00:00+09:00')-R.first)/R.day;
B.schedule=function(ms){
  var s=R.schedule(Math.max(ms,R.first+B.day*R.day-R.lobby-1));
  s.bell=true;return s;
};
// 방울을 울리면 마나 회복, 매듭은 예고 중 실제로 한 번 맞혀 풀어야 한다.
var moves=[
  ['눈길 돌진','옆길로 피하세요',2600,2],
  ['첫 종소리','바깥으로 나가세요',2450,2],
  ['돌아오는 울림','가까이 붙으세요',2900],
  ['두 뿔 사이','두 줄 사이로 피하세요',2250],
  ['등불 지키기','푸른 등불로 가세요',3100],
  ['쌍둥이 운석','등불에서 나오세요',1900,1],
  ['얼음 강','강을 건너세요',2400],
  ['얼음 숨','멈추세요 · 공격은 할 수 있어요',2600],
  ['붉은 매듭','지금 맞히거나 옆으로 피하세요',3000,2],
  ['몰아치는 눈','틈으로 빠지세요',2100],
  ['밀려오는 눈','한 줄 옆으로 가세요',1850,1],
  ['별이 지는 밤','푸른 등불로 가세요',2630],
  ['달을 물다','옆으로 피하세요',2260,2],
  ['발톱 자국','빗금에서 나오세요',1850],
  ['엇갈린 발톱','반대쪽 빗금을 피하세요',1780],
  ['달의 추락','발밑에서 멀어지세요',2090,2]
];
var path=[[5,5],[5,7],[5,7],[3,6],[5,6],[5,6],[7,6],[7,6],[5,7],[3,6],[7,6],[5,6],[3,5],[7,8],[7,8],[5,7]];
// 여러 명이 첫눈에 몰려도 마지막 막에서 체력의 15%는 직접 깎아야 한다.
B.life=function(max,sum,late){return Math.max(0,max-sum,Math.round(max*.15)-late);};
function course(n){
  var C={reveal:3*n*period},cache=[];
  C.phase=function(t){return 1+Math.min(3,Math.max(0,Math.floor(t/(n*period))));};
  C.name=function(t){return t<C.reveal?'첫눈의 산양':'달을 삼킨 늑대';};
  function cue(i){
    var m=move(i);
    return 2000+i*period+(m===13?930:m===14?-1080:0);
  }
  C.cue=cue;
  function turn(t){
    if(t<2000)return -1;
    var i=Math.floor((t-2000)/period);
    return t<cue(i)?i-1:t>=cue(i+1)?i+1:i;
  }
  var hunt=[12,13,14,15,8,4,5,12,1,2,13,14,6,7,12,15];
  function move(i){
    var phase=C.phase(i*period);
    if(phase<4)return 4*(phase-1)+i%4;
    // 사냥 중에도 앞서 배운 등불, 매듭, 밀어내기를 섞는다.
    return hunt[(i-3*n)%hunt.length];
  }
  function stand(d,i){
    if(i<0)return {x:5,y:5};
    var pos=path[move(i)],flip=(d+Math.floor(i/4))%2===0;
    return {x:flip?10-pos[0]:pos[0],y:pos[1]};
  }
  C.bossAt=function(d,t){
    var i=turn(t)+1,a=stand(d,i-1),b=stand(d,i);
    var from=i?cue(i-1)+moves[move(i-1)][2]+360:0;
    var f=Math.min(1,Math.max(0,(t-from)/(cue(i)-from))),k=f*f*(3-2*f);
    return {x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,leap:i&&move(i-1)===12?Math.sin(Math.PI*f)*.72:0,
      stride:a.x===b.x&&a.y===b.y?0:Math.sin(k*Math.PI*4)};
  };
  C.pattern=function(d,i){
    if(cache[i]&&cache[i].day===d)return cache[i];
    var m=move(i),v=moves[m],origin=stand(d,i),phase=C.phase(i*period),mirror=(d+Math.floor(i/4))%2;
    var mask=[],safe=[],at=cue(i),shift=(d+Math.floor(i/4))%3;
    for(var y=4;y<=13;y++)for(var x=0;x<=10;x++){
      var a=mirror?x:10-x,dx=x-origin.x,dy=y-origin.y,r=dx*dx+dy*dy;
      var light=Math.min(Math.max(Math.abs(a-2),Math.abs(y-7)),Math.max(Math.abs(a-8),Math.abs(y-10)))<=1;
      var bridge=(y+shift)%5<2,red;
      switch(m){
        case 0:red=Math.abs(dx)<=1||a===1;break;
        case 1:red=r<=10;break;
        case 2:red=r>10;break;
        case 3:red=Math.abs(a-5-Math.floor((y-4)/3))<=1||Math.abs(a-5+Math.floor((y-4)/3))<=1;break;
        case 4:case 11:red=!light;if(!red)safe.push({x:x,y:y});break;
        case 5:red=light;break;
        case 6:red=!bridge;break;
        case 7:red=false;break;
        case 8:red=Math.abs(dx)<4;break;
        case 9:case 10:red=(a+shift+(m===10?1:0))%4!==0;break;
        case 12:red=Math.abs(a-3-Math.floor((y-5)*.65))<=1;break;
        case 13:red=(a+y+shift)%5<3;break;
        case 14:red=(10-a+y+shift)%5<3;break;
        case 15:red=r<=13||y>=12;break;
      }
      mask[11*y+x]=red;
    }
    // 행선지는 판정표에서 고른다. 반전된 전장도 같은 보호 칸을 비운다.
    var rocks=[];
    if(m===5)rocks=[{x:mirror?2:8,y:7},{x:mirror?8:2,y:10}];
    if(m===11)rocks=[{x:0,y:10},{x:5,y:5},{x:10,y:6},{x:3,y:12},{x:6,y:9}];
    if(m===15)rocks=[{x:1,y:12},{x:9,y:12},{x:5,y:9}];
    return cache[i]={rocks:rocks,day:d,i:i,phase:phase,k:6+m,move:m,name:v[0],tip:v[1],at:at,hit:at+v[2],
      push:v[3]||0,radial:m===1||m===15,origin:origin,mask:mask,safe:safe,breakable:m===8,freeze:m===7};
  };
  C.hazard=function(d,t){
    if(t<2000||t>=R.length)return null;
    var p=C.pattern(d,turn(t));
    return p.hit>=R.length||p.phase!==C.phase(t)?null:p;
  };
  C.spawn=function(d,t){return R.spawn(d,t,C);};
  return C;
}
B.live=course(8);B.trial=course(4);
B.broken=function(p,u){return p&&p.breakable&&u.broke===p.i;};
// 한쪽 등불은 한 명만 있어도 켜진다. 같은 시각의 두 등불이 모두 켜지면 한 번만 행동력을 돌려준다.
B.link=function(u,rows,t,fight){
  var ch=u.chime;
  if(!ch||u.dead||u.linked===ch.i)return false;
  var p=u.course.pattern(u.d,ch.i);
  if(!p.safe.length||t<p.hit||t>p.hit+4200)return false;
  if(!rows.some(function(v){
    var other=v.fight&&v.fight.chime;
    return v.id!==u.id&&v.d===u.d&&other&&other.i===ch.i&&other.side!==ch.side;
  }))return false;
  u.linked=ch.i;
  fight.me.gauge=Math.min(100,fight.me.gauge+30);
  return true;
};
// 한 번에 온 연타를 시간순으로 펼친다. 누적 값으로 중복을 버리고 첫 접속 때의 과거 타격은 건너뛴다.
B.stream=function(){
  var totals=Object.create(null),queue=[],started=false;
  function receive(rows,t){
    rows.forEach(function(v){
      var last=totals[v.id]||0;
      if(v.dmg<=last)return;
      totals[v.id]=v.dmg;
      if(!started||!v.active)return;
      var hits=v.fight&&v.fight.hits||[],delay=0;
      hits.forEach(function(e){
        if(e.sum<=last||e.sum>v.dmg||t-e.t>3400||e.t>t+600)return;
        queue.push({id:v.id,at:t+delay,x:e.x,y:e.y,k:e.k,n:Math.min(e.n,e.sum-last)});
        last=e.sum;delay+=88;
      });
    });
    started=true;
    queue=queue.filter(function(e){return e.at>t-700;}).slice(-64);
  }
  function frame(t){
    var shown=Object.create(null),out=[];
    for(var j=queue.length-1;j>=0;j--){
      var e=queue[j],age=t-e.at;
      if(age<0||age>=700||shown[e.id])continue;
      shown[e.id]=1;out.push(e);
    }
    return out.sort(function(a,b){return b.at-a.at;}).slice(0,10);
  }
  return {receive:receive,frame:frame};
};
// 연습 동료도 같은 이동 비용, 사거리, 기술, 피해 계산과 전송 형식을 거친다.
B.helpers=function(start,d){
  var actors=['arc','mag'].map(function(cls,j){
    var h=R.demo(),id='helper'+j;
    Object.assign(h,{id:id,cls:cls,hs:cls,tk:'',name:j?'이슬':'솔바람',own:j?'들꽃':'산새',
      skills:j?['mag_bolt','mag_meteor']:['arc_mark','arc_retreat'],ult:'',rng:[1,4]});
    var v={id:id,hero:h,d:d,active:true,hp:R.stats(h).hp,x:j?8:2,y:j?10:9,tick:-1,dmg:0,course:B.trial};
    return {u:v,f:R.combat(v,start,true),next:j?1260:660,count:0};
  });
  var tick=0;
  return function(t){
    if(t<tick)return null;
    tick=t+180;
    return actors.map(function(actor){
      var u=actor.u,f=actor.f,p=B.trial.hazard(d,t);
      R.bounds(u,t,f);f.advance(t);
      if(p&&t<p.hit&&R.red(p,u)&&!B.broken(p,u)){
        var best=null,dist=Infinity;
        for(var y=4;y<14;y++)for(var x=0;x<11;x++){
          var n=Math.hypot(x-u.x,y-u.y)+Math.abs(y-9)*.08;
          if(n<dist&&!p.mask[11*y+x]){best={x:x,y:y};dist=n;}
        }
        if(best&&f.step(best.x,best.y,t))u.dodge=p.i;
      }else if(t>=actor.next){
        if(f.use([1,0,2,0][actor.count%4],t)||f.use(0,t)){actor.next=t+2250;actor.count++;}
      }
      f.drain();
      return Object.assign({},u,{fight:R.readFight(f.pack()),at:start+t});
    });
  };
};
})(DS);
