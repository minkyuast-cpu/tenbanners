// 전당의 확정된 챔프로 개인 전투를 계산한다. 공용 전장에는 확정된 누적 피해만 보낸다.
// 발밑 좌표와 기술 판정 좌표는 분리한다. 거대한 적에 대한 돌진이 장판을 공짜로 피하게 하지 않는다.
(function(D){
'use strict';
var R=D.sunRaid, SK=D.SKILLS;
var rows=['FFFFFFFFFFF','F.........F','F.........F','F.........F','F.........F','F.........F','F.........F','F.........F','FFFFFFFFFFF'];
R.demo=function(){
  var tk='cav+cle+mon',a=D.ASC[tk],ch={cls:'cav',tk:tk,L:105};
  D.stdGear(ch,11);
  var st=D.charStats(ch);
  return D.hallChampRow('trial',{name:a.t,cls:ch.cls,tk:tk,L:105,g:4,hp:st.hp,mp:st.mp,atk:st.atk,mag:st.mag,
    spd:Math.round(st.spd*100),r0:1,r1:1,sk:[a.sk,'cav_trample','cav_hunt'].join(',')});
};
// 한 번의 전송에 두 기술이 겹쳐도 앞 기술을 잃지 않는다. 기술 이름·그림은 전당의 실제 슬롯으로만 복원한다.
function recent(list,t){
  var last=-1;
  if(!Array.isArray(list)||list.length>4)return [];
  return list.filter(function(e){
    if(!e||!whole(e.t,t)||e.t<=last||t-e.t>4200||!whole(e.i,20)||!e.i||
        !whole(e.x,10)||!whole(e.y,13)||e.y<4)return false;
    last=e.t;return true;
  }).map(function(e){
    return {t:e.t,i:e.i,x:e.x,y:e.y,cut:whole(e.cut,t)&&e.cut>=e.t?e.cut:0};
  });
}
function whole(x,hi){return Number.isInteger(x)&&x>=0&&x<=hi;}
function recentHits(list,t){
  var last=-1,total=0;
  if(!Array.isArray(list)||list.length>12)return [];
  return list.filter(function(e){
    if(!e||!whole(e.t,t)||e.t<=last||t-e.t>4200||!whole(e.sum,R.hp)||!whole(e.n,e.sum-total)||!e.n||
       !whole(e.k,3)||!e.k||!whole(e.x,10)||!whole(e.y,13)||e.y<4)return false;
    last=e.t;total=e.sum;return true;
  }).map(function(e){return {t:e.t,x:e.x,y:e.y,k:e.k,n:e.n,sum:e.sum};});
}
R.readFight=function(f){
  if(!f||!whole(f.t,R.length)||!whole(f.ap,10000)||!whole(f.uc,10000)||!whole(f.mp,100000000)||
     !whole(f.slot,20)||!whole(f.used,R.length)||!whole(f.pool,5000)||!Array.isArray(f.cd)||f.cd.length>20||
     !f.cd.every(function(x){return whole(x,600000);}))return null;
  var out={t:f.t,ap:f.ap,uc:f.uc,mp:f.mp,slot:f.slot,used:f.used,pool:f.pool,cd:f.cd.slice(),casts:recent(f.casts,f.t)};
  if(f.hits)out.hits=recentHits(f.hits,f.t);
  if(f.chime&&whole(f.chime.i,R.maxTick)&&whole(f.chime.side,1))out.chime={i:f.chime.i,side:f.chime.side};
  if(whole(f.linked,R.maxTick))out.linked=f.linked;
  if(whole(f.slipped,R.maxTick))out.slipped=f.slipped;
  if(whole(f.broke,R.maxTick))out.broke=f.broke;
  return out;
};
R.limit=function(elapsed){
  return (1+Math.floor(elapsed/2400))*1116+(1+Math.floor(elapsed/9400))*3402;
};
R.skillSlots=function(me){
  var kit=me.skills.filter(function(k,i,a){return SK[k]&&!SK[k].item&&!SK[k].ult&&a.indexOf(k)===i;});
  var ids=[''].concat(kit);
  if(me.ult&&SK[me.ult])ids.push(me.ult);
  return ids;
};
R.selfSkill=function(a){
  return !!(a&&(a.tg==='ally'||a.tg==='self'&&!a.eff.some(function(e){return e.t==='dmg';})));
};
R.combat=function(u,start,drill){
  var h=u.hero,st=R.stats(h),unit=D.hallSpec(h,'c:hero'),monster=D.enemySpec('goblin',1,{x:5,y:2});
  var old=R.readFight(u.fight),join=drill?0:Math.max(0,(u.joined||start)-start);
  Object.assign(unit,{id:'fighter',x:5,y:3,auto:false,arena:1});
  // 보스 본체는 방마다 하나다. 이 표적은 접근 판정과 기술별 타격, 약화와 흡혈을 계산할 때만 쓴다.
  var edge=Math.max(unit.atk,unit.mag,1),body=Math.round(edge*12);
  Object.assign(monster,{id:'sun',name:u.course?u.course.name(0):drill?'어스름의 왕':'김썬규',boss:true,hp:body,mhp:body,atk:1,mag:1,
    def:Math.floor(edge*.17),res:Math.floor(edge*.17),skills:[],aggro:true});
  var sim=new D.Sim({map:rows,units:[unit,monster],seed:713+u.d,mode:'scn',objective:'all',inv:{}});
  var me=sim.byId.fighter,boss=sim.byId.sun,think=sim.think;
  // 중독과 화상은 최대 체력에 비례한다. 공용 체력 대신 챔프 크기의 표적을 쓰고,
  // 피해만 꺼낸 뒤 체력을 되돌려 혼자서 표적을 죽여 버리지 않게 한다.
  var take=sim.hurt,pending=0;
  sim.hurt=function(v,dmg,by,opt){
    if(v!==boss)return take.call(sim,v,dmg,by,opt);
    var before=v.hp;
    take.call(sim,v,Math.min(dmg,before-1),by,opt);
    pending+=Math.max(0,before-v.hp);v.hp=before;
  };
  sim.think=function(v){if(v!==me&&v!==boss)think.call(sim,v);};
  boss.aggro=true;sim.combat=true;sim.heroId=sim.leader=me.id;
  var ids=R.skillSlots(me);
  var time=old?old.t:Math.max(join,u.returned||0),slot=old?old.slot:0,used=old?old.used:-10000;
  if(old&&u.course){
    u.chime=old.chime;u.linked=old.linked;u.slipped=old.slipped;u.broke=old.broke;
  }
  var amplified=false,casts=old?old.casts:[],hits=old&&old.hits||[];
  var pool=old?old.pool:st.power*6,events=[];
  me.busy=0;me.gauge=old?old.ap/100:60;me.uc=me.ult?(old?old.uc/100:D.ARENA.ult0):0;
  me.mp=old?Math.min(me.mmp,old.mp/100):me.mmp;
  me.hp=u.dead?0:Math.max(1,Math.round(u.hp/st.hp*me.mhp));
  if(old)ids.forEach(function(k,i){if(k&&old.cd[i])me.cd[k]=old.cd[i]/1000;});
  sim.drain();
  function keep(){
    var out={t:time,casts:recent(casts,time),slot:slot,used:Math.max(0,used),ap:Math.round(me.gauge*100),mp:Math.max(0,Math.round(me.mp*100)),
      uc:Math.round((me.uc||0)*100),pool:Math.floor(pool),
      cd:ids.map(function(k){return Math.max(0,Math.round((me.cd[k]||0)*1000));})};
    if(u.course){
      out.hits=recentHits(hits,time);
      if(u.chime)out.chime=u.chime;
      if(u.linked!=null)out.linked=u.linked;
      if(u.slipped!=null)out.slipped=u.slipped;
      if(u.broke!=null)out.broke=u.broke;
    }
    return out;
  }
  // 기술의 실제 박자에서만 피해를 더한다. 연타와 소환수도 한 사람의 공격 예산을 공유한다.
  function collect(){
    var raw=pending;pending=0;
    var list=sim.drain();
    for(var i=0;i<list.length;i++){
      var ev=list[i];
      if(events.length<160)events.push(ev);
      if(ev.id!==me.id)continue;
      if(ev.t==='skill'&&ids.indexOf(ev.sk)>0){
        casts.push({t:time,i:ids.indexOf(ev.sk),x:u.x,y:u.y,q:ev.qid});
        if(casts.length>4)casts.shift();
      }else if(ev.t==='seqEnd'&&ev.cancel){
        casts.forEach(function(e){if(e.q===ev.qid)e.cut=time;});
      }
    }
    if(u.dead)return;
    u.hp=me.dead?0:Math.max(1,Math.round(me.hp*st.hp/me.mhp));
    if(!u.hp){u.dead=1;return;}
    if(!raw||time<join||time>=R.length)return;
    var counter=u.focus||(amplified&&time-used<=2200);
    var power=Math.min(st.power*(st.near?1.09:1)*raw/edge,pool);
    var dmg=Math.min(Math.round(power*(counter?1.55:1)),R.limit(time-join)-u.dmg);
    if(dmg>0){
      var before=u.dmg;
      amplified=counter;u.kind=counter?3:slot?2:1;u.focus=0;u.act=start+time;u.dmg=Math.min(R.maxHp(drill?null:u.d),u.dmg+dmg);pool-=power;
      if(u.course&&u.dmg>before){
        var p=u.course.hazard(u.d,time),last=hits[hits.length-1];
        if(p&&p.breakable&&p.hit>time)u.broke=p.i;
        if(time>=u.course.reveal)u.late=(u.late||0)+u.dmg-before;
        if(last&&time-last.t<95){
          last.n+=u.dmg-before;last.sum=u.dmg;last.k=u.kind;
        }else{
          hits.push({t:time,k:u.kind,n:u.dmg-before,sum:u.dmg,x:u.x,y:u.y});
          if(hits.length>12)hits.shift();
        }
      }
    }
  }
  function anchor(){
    if(boss.x===5&&boss.y===2&&me.x===5&&me.y===3)return;
    sim.unplace(me);sim.unplace(boss);
    boss.x=me.x=5;boss.y=2;me.y=3;sim.place(boss);sim.place(me);
  }
  function advance(t){
    t=Math.min(R.length-1,Math.floor(t));
    if(u.course)boss.name=u.course.name(t);
    while(time<t&&!u.dead){
      var dt=Math.min(50,t-time);
      time+=dt;pool=Math.min(st.power*6,pool+st.power*.455*dt/1000);
      sim.update(dt/1000);anchor();collect();
    }
  }
  function hurt(n,p){
    advance(p.hit);
    if(u.dead)return 0;
    var hp=u.hp,before=me.hp;
    sim.hurt(me,Math.max(1,Math.round(me.mhp*n/st.hp)),boss,{type:'magic'});
    // 방패로 피해를 다 막으면 섬광과 불꽃의 추가 효과도 막는다.
    if(!me.dead&&me.hp<before){
      if(p.k===2)me.gauge=Math.max(0,me.gauge-20);
      if(p.k===5)me.mp=Math.max(0,me.mp-Math.ceil(me.mmp*.08));
    }
    collect();
    return Math.max(0,hp-u.hp);
  }
  // 전당과 같은 바닥 한 칸의 이동비와 보폭. 기병, 비병과 행동 소모 감소도 그대로 적용한다.
  function stride(){return Math.round(200*Math.max(.8,Math.min(1.15,me.mv)));}
  function stepCost(){return sim.stepCost(me,3*sim.w+4);}
  var next=0;
  function step(x,y,t){
    if(t<time||t<join||t<next||t>=R.length||u.dead||!R.inside(x,y)||
       !Number.isInteger(x)||!Number.isInteger(y)||(x===u.x&&y===u.y))return false;
    advance(t);
    var cost=stepCost();
    if(me.gauge<cost||u.dead)return false;
    // 개인 전투의 표적은 고정되어 있으므로 공용 전장에서 실제로 움직인 순간을 전달한다.
    sim.cutChannel(me);
    if(u.course){
      var p=u.course.hazard(u.d,t);
      if(p&&p.freeze&&t>=p.hit-1350&&t<p.hit)u.slipped=p.i;
    }
    me.gauge-=cost;
    u.x+=Math.sign(x-u.x);u.y+=Math.sign(y-u.y);
    next=t+stride();
    return true;
  }
  // 큰 마나통에서도 싼 기술과 비싼 기술의 차이를 남긴다. 전당 원가와 장비의 마나 반환은 보존한다.
  function price(a){
    var base=D.skMpU(me,a);
    if(!base||a.ult)return base;
    return Math.max(base,Math.ceil(me.mmp*Math.min(.08,.022+base*.00125)));
  }
  // 거대한 몸과 방패 너비는 평타 사거리에 이미 포함된다. 그보다 멀리 쏘는 기술만 여분의 칸을 더한다.
  function reach(a){
    var base=(h.rng||[1,1])[1],len=a&&(a.rng?a.rng[1]:a.tg==='dir'?a.len:0);
    return Math.min(8,st.radius+Math.max(0,(len||0)-base));
  }
  function state(i,t){
    var k=ids[i],a=SK[k],mp=a?price(a):0,ap=a?sim.skCost(me,a):sim.atkCost(me);
    var cd=Math.max(0,me.cd[k]||0),ult=a&&a.ult;
    var lock=t<join||t>=R.length||u.dead||u.busy>t||me.busy>0||me.casting;
    var self=R.selfSkill(a);
    var radius=reach(a),far=!self&&!R.inRange(u,(u.course||R).bossAt(u.d,t),radius);
    return {radius:radius,mp:mp,ap:ap,cd:cd,ult:!!ult,self:!!self,far:far,ready:!!(!lock&&!far&&cd<=0&&me.gauge>=ap&&me.mp>=mp&&(!ult||me.uc>=100))};
  }
  function use(i,t){
    if(!Number.isInteger(i)||i<0||i>=ids.length||t<time||t>=R.length)return false;
    advance(t);
    if(!state(i,t).ready)return false;
    var k=ids[i],a=SK[k],target;
    if(a){
      target=a.tg==='enemy'?boss:a.tg==='ally'?me:a.tg==='dir'||a.tg==='tile'?{x:boss.x,y:boss.y}:null;
      var before=me.mp;
      if(!sim.cast(me,k,target))return false;
      if(me.mp<before)me.mp=Math.max(0,me.mp-(price(a)-D.skMpU(me,a)));
    }else{
      if(!sim.attack(me,boss))return false;
      me.mp=Math.min(me.mmp,me.mp+Math.ceil(me.mmp*.0125));
    }
    slot=i;amplified=false;used=time;u.busy=time+350;anchor();collect();return true;
  }
  return {stride:stride,stepCost:stepCost,step:step,ids:ids,me:me,boss:boss,sim:sim,rows:rows,advance:advance,use:use,state:state,hurt:hurt,pack:keep,
    drain:function(){var out=events;events=[];return out;}};
};
})(DS);
