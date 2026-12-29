// 검은 해가 뜨는 밤 · 시작 화면의 공지부터 토벌 결과까지
(function(D){
'use strict';
if(typeof document==='undefined')return;
var R=D.sunRaid,N=D.sunNet,U=D.ui,G=D.G,esc=U.esc,prize=D.asura;
var victory=null,settle=12000,pending=false;
function active(){return G.save&&!G.saveStale&&!document.querySelector('#s-game').hidden;}
function fmt(n){return n.toLocaleString('ko-KR');}
function clock(t){var sec=Math.max(0,Math.ceil(t/1000));return Math.floor(sec/60)+':'+('0'+sec%60).slice(-2);}
function who(r){return D.hallWho(r.hero.own,r.hero.name);}
function share(dmg,total){
  return '내 누적 피해 '+fmt(dmg)+'  ·  기여율 '+(total>0?100*dmg/total:0).toFixed(2)+'%';
}
function pop(name,html,cls){
  return U.overlay('<header class="sr-head"><b>'+name+'</b><span></span><button type="button" data-close aria-label="닫기">×</button></header>'+html,'modal sr-pop '+(cls||''));
}
function when(s){
  return victory||s.d>0?'토벌 완료':s.mode==='early'?(N.now()<R.midnight?'12월 27일':'오늘')+' 밤 10시':s.mode==='hall'?'대기실 열림':s.mode==='over'?'내일 밤 10시':'전투 중';
}
R.entry=function(){
  return D.bellNotice.entry()+'<button class="sr-entry" data-sunentry><b>김썬규 레이드</b><span>'+when(R.schedule(N.now()))+'  〉</span></button>';
};
function face(cv){
  var g=cv.getContext('2d');
  D.sunArt.boss(g,80,141,130,0,{calm:true,phase:2,cast:.16});
}
function findResult(rows){
  var clear=R.cleared(rows);
  if(clear)victory=clear;
  return clear;
}
R.title=function(el){
  if(el.querySelector('.sr-banner'))return;
  var b=document.createElement('button'),asked=false;
  b.className='sr-banner';b.setAttribute('data-sunentry','');
  b.innerHTML='<canvas width="160" height="144"></canvas><span><b></b><small>고대신 김썬규 · 아수라파천검</small></span><i>연습 · 보상 〉</i>';
  el.querySelector('.title-top').appendChild(b);face(b.firstChild);D.bellNotice.title(b);
  function update(){
    if(!b.isConnected||el.hidden)return;
    var t=b.querySelector('b'),str=when(R.schedule(N.now()))+' 레이드';
    if(t.textContent!==str)t.textContent=str;
    if(victory&&!later(victory)){
      b.querySelector('small').textContent=victory.winner?'당첨 · '+who(victory.winner):'토벌 성공';
      b.querySelector('i').textContent='보상 확인 〉';
    }
    if(!asked&&N.ready()&&N.now()>=R.first){
      asked=true;N.read().then(findResult).catch(function(){});
    }
    setTimeout(update,1500);
  }
  setTimeout(update,0);
};
function later(a){
  var stop=0;
  a.list.forEach(function(r){if(r.stop&&(!stop||r.stop<stop))stop=r.stop;});
  var s=R.first+R.day*a.day+R.intro+R.length;
  return a.list.some(function(r){return r.paid||r.claimed;})?0:Math.max(0,Math.min(s,stop||N.now())+settle-N.now());
}
function poster(){
  if(document.querySelector('.sr-pop:not(.ghost)'))return;
  var info=prize.info(active()?G.save:U.load()),s=R.schedule(N.now());
  var o=pop('한빛탑 위의 검은 해',
    '<section class="sr-scroll"><div class="sr-cover"><canvas width="160" height="144"></canvas><div><small>고대신 레이드</small><strong>김썬규</strong><b></b></div></div>'+
    '<div class="sr-details"><p>한국 시각 <b>21:30 대기실 · 22:00 개전 · 22:30 종료</b><br>전당에 등록한 챔프로 도전하세요. '+(s.d===0?'<b>전능한 신 찡규민의 불벼락!</b> 김썬규의 체력이 5%로 줄었어요. 오늘은 쓰러져도 바로 다시 합류할 수 있어요. 불벼락은 기여율과 추첨에서 빠져요.':'쓰러져도 5분 뒤 다시 합류할 수 있고, 그동안 준 피해는 남아요.')+'</p>'+
    '<div class="sr-prize"><div class="sr-weapon"><div><small>토벌 보상</small><strong>'+info.name+'</strong></div>'+prize.panel()+'</div><p>'+esc(info.stats)+'</p>'+
    '<button class="btn wide" data-preview>'+info.skill+' 미리 보기  〉</button><p>'+esc(info.desc)+'</p><small>'+esc(info.cost)+'<br>'+esc(info.extra)+' · 칼무덤 제외</small></div>'+
    '<p>동료의 이름 위에는 지휘관 이름이 떠요. 낙뢰와 검은 해에 맞으면 최대 두 칸 밀려요. 보스를 따라 금빛 원 안으로 들어가세요. 걷기와 기본 공격에 행동력이 들어요. 기술은 마나를 쓰고 기본 공격은 마나를 조금 채워요. 아직 쓸 수 없는 기술을 누르면 예약하고 다시 누르면 취소해요. 자동 전투와 물약은 쓸 수 없어요. <b>붉은 칸</b>을 벗어나 보스의 공격을 피하면 다음 타격이 55% 강해져요. 피하는 중에 공격을 골라 두면 회피 직후에 한 번 반격해요. 일식이 지나면 방금 피한 길에 불이 나요. 다시 움직이세요.</p>'+
    '<p>승리하면 전투에 참여한 사람은 전당에서 보상을 받을 수 있어요. 돌림판은 추첨 대상자가 준 피해에 비례해 칸이 커져요. 실패하면 다음 날 같은 시간에 다시 열려요.</p></div></section>'+
    '<footer><small></small><div class="sr-actions"><button class="btn" data-practice>혼자 연습하기</button><button class="btn gold" data-join></button></div></footer>');
  face(o.querySelector('canvas'));
  var btn=o.querySelector('[data-join]'),note=o.querySelector('footer small'),busy=false,error='',last='';
  var drill=o.querySelector('[data-practice]');
  drill.onclick=function(){if(!busy&&!pending)practice(o);};
  o.querySelector('[data-preview]').onclick=function(){prize.preview();};
  function update(){
    if(!o.isConnected||busy)return;
    s=R.schedule(N.now());
    drill.hidden=!victory&&(s.mode==='intro'||s.mode==='fight');
    var playing=active(),online=N.ready(),h=playing&&N.hero(),early=s.mode==='early',over=s.mode==='over';
    var message=!playing?'게임에 들어가 전당이나 현황에서 참여하세요.':!online?'웹판에서 로그인한 뒤 참여하세요.':
      !h?'전당에 챔프를 먼저 올려 주세요.':h.name+' · '+h.tier+'단  /  '+(early?'21:30부터 입장':over?'이번 도전은 끝났어요.':'입장할 때의 챔프로 끝까지 싸워요.');
    if(victory&&playing&&online)message='토벌 성공! 전투에 함께한 분은 보상을 확인하세요.';
    var action=victory?'돌림판 결과 보기':!playing||!online?'닫기':!h?'전당으로':early?'대기실 열기 전':over?'결과 확인':s.mode==='hall'?'대기실 입장':'전투 합류';
    if(last!==action+message+error){
      last=action+message+error;note.textContent=error||message;
      if(victory)o.querySelector('.sr-details p').textContent='김썬규를 쓰러뜨렸어요! 전당에서 토벌 결과와 보상을 확인하세요. 혼자 연습해도 기록은 그대로예요.';
      btn.disabled=!!(playing&&online&&h&&early&&!victory&&!error);btn.textContent=action;
      o.querySelector('.sr-cover b').textContent=when(s)+(!victory&&(early||over)?' 개전':'');
    }
  }
  function issue(e){
    if(!o.isConnected)return;
    busy=false;error=e&&e.code==='busy'?'진행 중인 결투를 마쳐 주세요.':e&&e.code==='champ'?'전당 등록을 확인하세요.':'연결을 확인하고 다시 눌러 주세요.';
    last='';update();
  }
  btn.onclick=function(){
    if(busy||pending)return;
    if(!victory){
      if(!active()||!N.ready()){o.close();return;}
      if(!N.hero()){o.close();if(!document.querySelector('.ov.hallov:not(.ghost)'))D.hallOpen();return;}
    }
    if(!N.ready()){o.close();return;}
    busy=true;btn.disabled=true;note.textContent='토벌 기록을 확인하고 있어요.';
    N.read().then(function(rows){
      if(!o.isConnected)return;
      var win=findResult(rows);
      if(win){o.close();return finish(win);}
      s=R.schedule(N.now());
      if(s.mode==='early'||s.mode==='over'||!active()){
        error=s.mode==='over'?'시간이 다 됐어요. 내일 밤 9시 30분에 다시 만나요.':'';
        last='';busy=false;update();return;
      }
      enter(o,s,rows,issue);
    }).catch(issue);
  };
  if(N.ready()&&N.now()>=R.first)N.read().then(findResult).catch(function(){});
  update();var tick=setInterval(update,650);o.onclose=function(){clearInterval(tick);};
}
document.addEventListener('click',function(e){if(e.target.closest('[data-sunentry]'))poster();});
// 로그인과 이어하기 순서가 달라도 원래 수령한 계정과 저장을 둘 다 확인한다.
function replacePrize(save) {
  if (!prize.restore(save)) return false;
  if (!U.persist()) return false;
  if (D.refreshUnits) D.refreshUnits();
  U.toast('토벌 보상을 바로잡았어요. 真아수라파천검을 확인하세요.',5000);
  return true;
}
R.recover=function(save){
  if(!save||!save.sunClaimKey||prize.owns(save,true))return;
  var tries=0;
  function check(){
    if(G.save!==save||G.saveStale||prize.owns(save,true))return;
    if(!active()||!N.ready()||pending){if(++tries<40)setTimeout(check,1500);return;}
    var my=D.Online.uid,marker=save.sunClaimKey;
    N.read().then(function(rows){
      var a=R.cleared(rows);
      if(!a||a.unconfirmed||!a.winner||a.winner.id!==my||a.winner.settled!==1||!a.winner.paid||
          pending||G.save!==save||!active()||!N.ready()||D.Online.uid!==my)return;
      victory=a;pending=true;
      return N.claim(0,marker,true).then(function(ok){
        pending=false;
        if(ok&&active()&&G.save===save&&save.sunClaimKey===marker&&D.Online.uid===my&&!prize.owns(save,true))replacePrize(save);
      },function(){pending=false;});
    }).catch(function(){if(++tries<4)setTimeout(check,5000);});
  }
  setTimeout(check,900);
};
function result(a){
  var api=a.bell?D.bellNet:N,gift=a.bell?D.bellGift:prize;
  var my=api.ready()?D.Online.uid:'',won=!!(a.winner&&a.winner.id===my);
  var me=a.list.find(function(r){return r.id===my;});
  var list=a.list.slice().sort(function(a,b){return b.dmg-a.dmg;});
  var title=a.bell?D.bellNotice.name(won):(won?'真':'')+'아수라파천검';
  var o=pop('토벌 성공 · '+(a.bell?'신년복주머니':'아수라파천검'),
    '<section class="sr-scroll">'+(a.winner?'<canvas class="sr-wheel" width="480" height="480"></canvas>':'')+
    '<p class="sr-winner">돌림판이 돌아갑니다</p><div class="sr-list">'+list.map(function(r){
      return '<div><b>'+(r.hero.own?'<small>'+esc(r.hero.own)+'의</small>':'')+esc(r.hero.name)+(r.id===my?' (나)':'')+'</b><span>'+fmt(r.dmg)+'</span><span>'+(100*r.dmg/a.sum).toFixed(2)+'%</span></div>';
    }).join('')+'</div></section><footer><small></small><button class="btn gold wide" data-claim disabled>추첨 중</button></footer>');
  var btn=o.querySelector('[data-claim]'),note=o.querySelector('footer small');
  function reveal(){
    var label=o.querySelector('.sr-winner');
    label.textContent=a.winner?'당첨  ·  '+who(a.winner)+(won?' (나)':''):a.bell?'전투 참가자 전원에게 신년복주머니가 도착했어요.':'참가자 전원에게 검이 도착했어요.';
    if(a.bell&&a.winner){
      label.textContent+=' · '+D.bellNotice.name(true);
    }else if(a.winner){
      var extra=document.createElement('button');
      extra.className='btn wide sr-trophy';
      extra.innerHTML=D.iconHtml('gear',prize.trueId,{size:36})+' '+prize.info(G.save,true).name+' · 기술 보기 〉';
      extra.onclick=function(){prize.preview(true);};
      label.appendChild(extra);
    }
    if(a.unconfirmed){label.textContent='당첨 기록을 확인할 수 없어요.';note.textContent='잠시 뒤 다시 확인해 주세요.';btn.textContent='닫기';btn.disabled=false;btn.onclick=function(){o.close();};return;}
    var repair=!a.bell&&won&&me&&me.settled===1&&me.paid;
    var receive=me&&active()&&(a.bell||!prize.owns(G.save,true))&&(repair||!gift.has(G.save)&&!gift.has(G.save,true));
    note.textContent=!me?'이번 토벌의 참가 기록이 없어요.':!active()?'이어하기 후 전당에서 보상을 받으세요.':
      !receive?'이미 받은 보상이에요.':a.bell?title+' 한 벌을 받아요.':won?'당첨자는 真아수라파천검 한 자루를 받아요.':'참가 보상으로 아수라파천검 한 자루를 받아요.';
    btn.disabled=false;btn.textContent=receive?title+' 받기':'닫기';
    btn.onclick=function(){
      if(!receive){o.close();return;}
      if(pending||!active()||!api.ready()||D.Online.uid!==my)return;
      var save=G.save;
      if(!save.sunClaimKey)save.sunClaimKey=Date.now().toString(36)+Math.random().toString(36).slice(2);
      if(!U.persist()){note.textContent='저장 공간을 먼저 확인하세요.';return;}
      pending=true;btn.disabled=true;
      function fail(){
        pending=false;btn.disabled=false;note.textContent='계정과 처음 받던 저장에서 다시 확인해 주세요.';
      }
      api.claim(a.day,save.sunClaimKey,won).then(function(ok){
        if(!ok||!active()||G.save!==save||D.Online.uid!==my)return fail();
        if(repair){
          if(!replacePrize(save))return fail();
          pending=false;o.close();return;
        }
        if(!gift.has(save,won)&&!gift.grant(save,won))return fail();
        if(!U.persist())return fail();
        pending=false;receive=false;btn.disabled=false;btn.textContent='닫기';
        note.textContent=a.bell?title+' 한 벌을 가방에 넣었어요.':won?'真아수라파천검 한 자루를 가방에 넣었어요.':'아수라파천검 한 자루를 가방에 넣었어요.';
        U.toast(note.textContent);
      }).catch(fail);
    };
  }
  if(a.winner)R.wheel(o.querySelector('canvas'),a,reveal);else reveal();
}
// 마지막 타격 직후 전송 중인 기록을 기다린다. 닫아도 다음에 서버에서 결과를 다시 확인할 수 있다.
function finish(a,bell){
  bell=bell||a&&a.bell;
  var wait=a?later(a):0;
  if(a&&!wait)return result(a);
  var o=pop('토벌 기록','<p class="sr-details"></p><button class="btn wide" data-close>닫기</button>');
  var msg=o.querySelector('p'),due=N.now()+wait,timer;
  function check(){
    if(!o.isConnected)return;
    if(N.now()<due){msg.textContent='마지막 일격을 확인하고 있어요. '+clock(due-N.now());timer=setTimeout(check,400);return;}
    (bell?D.bellNet:N).read().then(function(rows){
      if(!o.isConnected)return;
      var win=bell?R.cleared(rows,true):findResult(rows);
      if(win){o.close();result(win);}
      else msg.textContent='시간이 다 됐어요. 내일 밤 9시 30분에 다시 모여요.';
    }).catch(function(){msg.textContent='연결이 끊겼어요. 전당에서 결과를 다시 확인하세요.';});
  }
  o.onclose=function(){clearTimeout(timer);};check();
}
function enter(poster,s,rows,issue){
  var t=N.now()-s.go,room,lost,rules=s.bell?R.bell.live:R;
  var pos=t<0?{x:1+Math.floor(Math.random()*9),y:5+Math.floor(Math.random()*7),tick:-1}:rules.spawn(s.d,t);
  return (s.bell?D.bellNet:N).join(s.d,pos,function(arr){
    rows=arr;if(room)room.rows(arr);
  },function(e){
    lost=e||{};if(room)room.error(lost);
  }).then(function(net){
    if(!poster.isConnected||!active()||lost||!net.me){net.close();issue(lost);return;}
    poster.close();room=play(net,s,rows);
  }).catch(issue);
}
// 전당에 쓰지 않는 30초. 입장한 방은 그대로 두고 개전 시각이 오면 연습만 닫는다.
function practice(parent,champ){
  var now=N.now(),round=R.schedule(now);
  if(!parent.isConnected||document.querySelector('.sr-drill:not(.ghost)')||!victory&&(round.mode==='intro'||round.mode==='fight'))return;
  var saved=active()?G.save:U.load(),snap=saved&&saved.hall&&saved.hall.c;
  var h=champ||(active()&&N.hero())||(snap&&D.hallChampRow('trial',snap))||R.demo();
  var d=round.mode==='over'?round.d+1:round.d,x=5;
  var first=R.pattern(d,0);
  while(!R.red(first,{x:x,y:8}))x=(x+1)%11;
  var me={id:'practice',hero:h,x:x,y:8,d:d,hp:R.stats(h).hp,dmg:0,tick:-1};
  play(null,{d:d,start:now,go:now,end:now+30000},[],{me:me,parent:parent,until:victory||round.mode==='over'?Infinity:round.start});
}
// 새해의 입장과 수령은 첫 토벌의 내역과 따로 읽고 쓴다.
// 이 창이 열린 채 개방 시각을 지나도 다시 시작할 필요가 없다.
D.bellNotice.actions=function(o){
  R.bell.art.warm();
  var footer=document.createElement('footer'),busy=false,first=R.first+R.bell.day*R.day-R.lobby;
  footer.innerHTML='<small></small><button class="btn gold wide" data-belljoin></button>';
  o.querySelector('.sheet').appendChild(footer);
  var btn=footer.lastChild,note=footer.firstChild,previous='';
  function update(){
    if(!o.isConnected||busy)return;
    var now=D.bellNet.now(),s=R.bell.schedule(now),ready=active()&&D.bellNet.ready();
    var state=now<first?'before':!ready?'login':s.mode;
    if(previous===state)return;
    previous=state;
    btn.disabled=state==='before';
    btn.textContent=state==='before'?'1월 1일 21:30 대기실 개방':!ready?'닫기':
      s.mode==='hall'?'대기실 입장':s.mode==='intro'||s.mode==='fight'?'전투 합류 · 결과 확인':'토벌 결과 확인';
    note.textContent=!ready?'로그인 후 전당이나 모험가 현황에서 입장하세요.':
      state==='before'?'챔프를 미리 전당에 등록해 두세요.':'토벌에 성공하면 이곳에서 보상을 받으세요.';
  }
  function issue(e){
    busy=false;btn.disabled=false;
    note.textContent=e&&e.code==='day'?'대기실은 밤 9시 30분부터 열려요.':
      e&&e.code==='champ'?'전당에 챔프를 먼저 등록하세요.':
      e&&e.code==='busy'?'진행 중인 결투를 마쳐 주세요.':'기록을 다시 확인해 주세요.';
  }
  btn.onclick=function(){
    if(btn.disabled||pending||busy)return;
    if(!active()||!D.bellNet.ready()){o.close();return;}
    busy=true;btn.disabled=true;R.bell.enter(o,issue);
  };
  update();
  var timer=setInterval(update,1000);
  o.onclose=function(){clearInterval(timer);};
  D.bellNet.clock().then(update);
};
R.bell.enter=function(poster,issue){
  var net=D.bellNet;
  if(!active()||!net.ready())return issue({code:'champ'});
  return net.read().then(function(rows){
    if(!poster.isConnected)return;
    var won=R.cleared(rows,true);
    if(won){poster.close();return finish(won,true);}
    var s=R.bell.schedule(net.now());
    if((s.mode==='over'||s.mode==='early')&&s.d>=R.bell.day&&net.now()>=R.first+R.day*R.bell.day){
      poster.close();return finish(null,true);
    }
    if(!net.hero())return issue({code:'champ'});
    if(s.mode==='early'||s.mode==='over')return issue({code:'day'});
    if(rows.some(function(r){return r.win;}))return issue({code:'finished'});
    return enter(poster,s,rows,issue);
  }).catch(issue);
};
R.bell.practice=function(parent,champ,until){
  if(!parent.isConnected||document.querySelector('.sr-drill:not(.ghost)'))return;
  var h=champ||(active()&&N.hero())||R.demo(),start=N.now(),go=start+4200,d=R.bell.day;
  var me={id:'practice',hero:h,x:5,y:8,d:d,hp:R.stats(h).hp,dmg:0,tick:-1};
  // 대기실에서는 앞 두 막까지만. 마지막 막은 실전에서 처음 드러난다.
  var duration=Number.isFinite(until)?8*R.period:16*R.period+1800;
  return play(null,{bell:true,d:d,start:start,go:go,end:go+duration},[],
    {me:me,parent:parent,until:until||Infinity});
};
function play(net,s,rows,drill){
  var B=R.bell,course=s.bell?(drill?B.trial:B.live):null,rules=course||R;
  var helpers=course&&drill?B.helpers(s.go,s.d):null,late=0,falls=0,downAt=0,linkedAt=0;
  var o=pop(course?'새해 첫 종':drill?'연습 · 어스름의 왕':'김썬규',
    '<div class="sr-life"><i></i><b></b></div><div class="sr-board"><canvas aria-label="바닥을 눌러 이동"></canvas></div>'+
    '<div class="sr-share" hidden></div><div class="sr-return" hidden><button class="btn gold wide" data-return disabled></button></div>'+
    '<div class="sr-talk"><div role="log"></div><form><input maxlength="44" placeholder="대기실에 한마디" aria-label="채팅" autocomplete="off"><button>전송</button><button type="button" data-warmup>연습</button></form></div>'+
    '<div class="sr-fight" hidden><div class="sr-alert"></div><div class="sr-hud"></div>'+
    '<div class="sr-keys"></div></div>',drill?'sr-room sr-drill':'sr-room');
  if(course){o.classList.add('bell-room');B.art.warm();}
  var $=function(q){return o.querySelector(q);},cv=$('canvas'),board=R.field(cv),chat=$('input'),log=$('[role=log]');
  var u=Object.assign({},drill?drill.me:net.me),st=R.stats(u.hero),seen=Object.create(null),sum=0,roster=[],note=null;
  if(course)u.course=course;
  var fight=R.combat(u,s.go,!!drill),me=fight.me,buttons=[],bars=[],reported=u.dmg;
  var queued=-1,thrust=null,flashes=Object.create(null),mode='',target=null,nextStep=0,lastChat=0,lastFrame=0,frame,timer,lastHit=0,ended=0,finalizing=false,win,offline=false;
  var counterTurn=-1,impact=null,wound=null;
  var maxHp=helpers?62000:R.maxHp(drill?null:s.d),boltAt=0,retrying=false,myConfirmed=0,back=$('[data-return]');
  back.onclick=function(){
    var now=N.now();
    if(drill||retrying||!u.dead||!u.retryAt||now<R.returnAt(s.d,u.retryAt)||now>=s.end||ended||win)return;
    retrying=true;back.disabled=true;
    net.send({retry:true},true).then(function(ok){
      retrying=false;
      if(!o.isConnected||ended||win)return;
      offline=!ok;
      if(!ok||!net.me||net.me.dead)return;
      u=Object.assign({},net.me);if(course)u.course=course;
      fight=R.combat(u,s.go,false);me=fight.me;reported=u.dmg;
      queued=counterTurn=-1;impact=wound=null;target=null;thrust=null;note=null;nextStep=0;
      board=R.field(cv);board.receive(roster,N.now()-s.go);
      say('다시 합류했어요','#92ffff');
    });
  };
  function text(q,v){var el=$(q);if(el.textContent!==v)el.textContent=v;}
  function say(msg,color){
    note={msg:msg,color:color||'#fff3bb',until:N.now()+940};
  }
  function message(msg){
    var l=document.createElement('div');l.textContent=msg;log.appendChild(l);
    if(log.children.length>40)log.firstChild.remove();
    log.scrollTop=log.scrollHeight;
  }
  message('바닥을 눌러 이동하세요. 대화는 참가자에게 보여요.');
  function receive(arr){
    var now=N.now(),all=arr.filter(function(v){return v.d===s.d;});
    all.sort(function(a,b){return a.ct-b.ct;});
    all.forEach(function(v){
      if(v.id!==u.id&&v.act&&now-v.act<2400){
        var fx=flashes[v.id];
        if(!fx||fx.act!==v.act)fx=flashes[v.id]={act:v.act,shown:now};
        v.shown=fx.shown;
      }
      if(v.chat&&v.ct&&seen[v.id]!==v.ct){
        seen[v.id]=v.ct;message((v.id===u.id?'나':who(v))+'  '+v.chat);
      }
    });
    roster=all.filter(function(v){return v.active&&v.id!==u.id;});
    board.receive(roster,now-s.go);
    var a=R.contrib(all,s.d);if(a.sum>sum)lastHit=now;
    sum=a.sum;
    if(course)late=a.list.reduce(function(n,r){return n+(r.late||0);},0);
    var my=all.find(function(v){return v.id===u.id;});
    if(my)u.hero.own=my.hero.own;
    myConfirmed=my?my.dmg:0;
    if(my&&u.dead&&my.dead&&my.retryAt)u.retryAt=my.retryAt;
    var life=course?B.life(maxHp,sum,late):R.bossLife(s.d,sum);
    if(s.d===0&&!boltAt&&life>0&&life<maxHp-sum)boltAt=now;
    if(!life){win=course?true:findResult(arr);if(!ended)end(now);}
  }
  function sync(urgent,last){
    if(drill){if(!helpers)sum=u.dmg;return;}
    var patch={x:u.x,y:u.y,hp:u.hp,dmg:u.dmg,tick:u.tick,kind:u.kind,act:u.act,dead:u.dead?1:0,
      fight:fight.pack(),busy:u.busy||0};
    if(course)patch.late=u.late||0;
    if(u.dead&&u.fell!=null)patch.fell=u.fell;
    if(last){patch.stop=Math.min(ended,s.end);patch.win=win?1:0;}
    return net.send(patch,urgent).then(function(ok){offline=!ok;return ok;});
  }
  function end(now){
    ended=now;target=null;
    sync(true,true);
  }
  function error(e){
    if(!o.isConnected)return;
    o.close();U.toast(e.code==='replaced'?'다른 창에서 이 챔프를 조작하고 있어요.':'접속이 끊겼어요. 전당에서 다시 입장하세요.');
  }
  // 적의 몸을 한 번 찍거나 기술을 끌어 놓으면 한 번만 접근해 쓴다. 바닥 명령, 밀침, 위험한 다음 칸이 추격보다 우선한다.
  var chase=false,aim=null,ground=null;
  function bossPoint(e){return board.point(e,rules.bossAt(u.d,N.now()-s.go));}
  function order(i){
    if(ended||u.dead||mode!=='fight')return;
    var now=N.now(),t=now-s.go;
    if(!step(now,true)||ended||u.dead)return;
    if(!escaping(rules.hazard(s.d,t),t))target=null;
    queued=counterTurn=-1;chase=false;
    if(!cast(i,t,now)){
      queued=i;chase=counterTurn<0&&!fight.state(i,t).self;
    }
    hud(t);
  }
  function approach(t,p){
    if(p&&p.freeze&&t>=p.hit-1350&&t<p.hit)return null;
    if(!chase||queued<0||!fight.state(queued,t).far)return null;
    var b=rules.bossAt(u.d,t),x=Math.round(b.x),y=Math.round(b.y);
    var next={x:u.x+Math.sign(x-u.x),y:u.y+Math.sign(y-u.y)};
    if(p&&!p.breakable&&t<p.hit&&(R.red(p,u)||R.red(p,next)))return null;
    return next;
  }
  function move(e){
    if(ended||u.dead||mode==='intro'||!mode)return;
    var pos=board.point(e);
    if(pos){
      e.preventDefault();
      if(chase){queued=counterTurn=-1;chase=false;}
      target=pos;
    }
  }
  cv.onpointerdown=function(e){
    if(!e.isPrimary)return;
    aim=null;
    if(cv.setPointerCapture)cv.setPointerCapture(e.pointerId);
    var pos=mode==='fight'&&bossPoint(e);
    ground=pos&&pos.boss?{x:e.clientX,y:e.clientY}:null;
    if(!ground)move(e);
  };
  cv.onpointermove=function(e){
    if(!e.isPrimary||!e.buttons)return;
    if(ground&&Math.hypot(e.clientX-ground.x,e.clientY-ground.y)<12)return;
    ground=null;move(e);
  };
  cv.onpointerup=function(e){
    if(e.isPrimary&&ground){ground=null;var pos=bossPoint(e);if(pos&&pos.boss)order(queued>0?queued:0);}
  };
  cv.onpointercancel=function(){ground=null;};
  $('[data-warmup]').onclick=function(){if(!drill&&mode==='hall'){if(course)B.practice(o,u.hero,s.start);else practice(o,u.hero);}};
  $('form').onsubmit=function(e){
    e.preventDefault();var now=N.now(),msg=chat.value.trim();
    if(drill||now>=s.start||!msg)return;
    if(now-lastChat<1800){say('잠시 뒤 보내세요.');return;}
    lastChat=now;chat.value='';
    net.send({chat:msg,ct:now},true).then(function(ok){if(!ok)message('보내지 못했어요. 연결을 확인하세요.');});
  };
  function report(now){
    if(u.dmg===reported)return false;
    var gain=u.dmg-reported;reported=u.dmg;lastHit=u.shown=now;
    // 연타는 마지막 한 점으로 덮지 않고 내가 실제로 준 피해를 모아 띄운다.
    var combo=impact&&impact.kind===u.kind&&now-impact.at<420&&impact.used===u.castAt;
    impact={kind:u.kind,at:now,used:u.castAt,total:gain+(combo?impact.total:0)};
    note=null;
    return true;
  }
  // 전당의 수동 조작처럼 한 기술만 기다린다. 걷기는 예약에 막히지 않는다.
  // 직접 피하는 도중에 고른 한 수만 기다린다. 치유와 방어는 그 자리에서 쓸 수 있다.
  function escaping(p,t){
    return !!(p&&!p.breakable&&t<p.hit&&!u.focus&&(u.dodge===p.i||target&&R.red(p,u)&&!R.red(p,target)));
  }
  function cast(i,t,now){
    var p=rules.hazard(s.d,t);
    if(escaping(p,t)&&!fight.state(i,t).self){
      counterTurn=p.i;
      return false;
    }
    counterTurn=-1;
    if(!fight.use(i,t))return false;
    // 이미 필살기를 기다리고 있다면 평타를 섞어도 그 예약은 살려 둔다.
    if(i||queued===0){queued=-1;chase=false;}
    u.castAt=i?now:0;
    if(!report(now))say(buttons[i].title,'#ffe9bd');
    sync(false);
    return true;
  }
  function attack(i){
    var now=N.now(),t=now-s.go;
    if(t<0||now>=s.end||ended||u.dead||!step(now,true)||ended||u.dead)return;
    chase=false;
    if(queued===i)queued=counterTurn=-1;
    else if(!cast(i,t,now))queued=i;
    hud(t);
  }
  var keys=$('.sr-keys');
  keys.classList.add('sun-skills');
  keys.classList.toggle('dense',fight.ids.length>12);
  fight.ids.forEach(function(id,i){
    var a=D.SKILLS[id],b=document.createElement('button'),price=fight.state(i,0),name=a?a.name:'공격';
    b.title=name;b.setAttribute('aria-label',name);b.dataset.sunSkill=id;
    if(!i)b.dataset.light='';
    else if(price.ult)b.dataset.sunUlt='';
    else if(i===1)b.dataset.heavy='';
    var type=a?D.skType(a):'attack',ic=a?D.skIcon(a,type):'sk_attack';
    b.style.setProperty('--k','var(--sk-'+type+',#ffce85)');
    b.innerHTML='<span class="sun-sock" aria-hidden="true">'+D.icon(ic,20)+'<i></i></span><b>'+esc(name)+'</b><small></small>';
    var drag=null,ignore=false;
    b.onpointerdown=function(e){
      if(!e.isPrimary||e.button!==0)return;
      ignore=false;
      drag={x:e.clientX,y:e.clientY,id:e.pointerId};
      if(b.setPointerCapture)b.setPointerCapture(e.pointerId);
    };
    b.onpointermove=function(e){
      if(!drag||drag.id!==e.pointerId||!e.buttons)return;
      if(!ignore&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10)return;
      ignore=true;
      var q=fight.state(i,N.now()-s.go),pos=bossPoint(e);
      aim={slot:i,self:q.self,radius:q.radius,on:!!(pos&&(q.self?!pos.boss&&Math.max(Math.abs(pos.x-u.x),Math.abs(pos.y-u.y))<=1:pos.boss))};
    };
    b.onpointercancel=b.onlostpointercapture=function(){if(drag){drag=null;aim=null;}};
    b.onpointerup=function(e){
      if(!drag||drag.id!==e.pointerId)return;
      var fire=aim&&aim.slot===i&&aim.on;
      drag=null;aim=null;
      if(fire)order(i);
    };
    b.onclick=function(e){if(!ignore||!e.detail)attack(i);ignore=false;};
    keys.appendChild(b);buttons.push(b);
  });
  if(buttons.length%4===1)buttons[buttons.length-1].classList.add('wide-end');
  $('.sr-hud').innerHTML='<section><b></b><small></small></section><div class="sun-gauges"></div>';
  ['체력','마나','행동','필살'].forEach(function(name,i){
    if(i===3&&!me.ult)return;
    var b=document.createElement('div');
    b.innerHTML='<i></i><span>'+name+'</span><strong></strong>';
    $('.sun-gauges').appendChild(b);bars.push(b);
  });
  function hud(t){
    text('.sr-hud b',who(u)+' · '+u.hero.tier+'단');
    text('.sr-hud small',drill?'이동 '+Math.ceil(fight.stepCost())+'  ·  내 피해 '+fmt(u.dmg):
      u.dead?'기여 기록 유지':'한 칸 이동 · 행동 '+Math.ceil(fight.stepCost()));
    var vals=[me.hp,me.mp,me.gauge,me.uc],max=[me.mhp,me.mmp,100,100];
    bars.forEach(function(b,i){
      var n=Math.max(0,Math.floor(vals[i]||0)),pct=Math.min(100,Math.floor(n*100/(max[i]||1)));
      b.firstChild.style.width=pct+'%';
      var val=n+(i>=2?'%':'');
      if(b.lastChild.textContent!==val)b.lastChild.textContent=val;
      b.title=b.children[1].textContent+' '+n+' / '+max[i];
    });
    buttons.forEach(function(b,i){
      var q=fight.state(i,t),active=i===queued;
      b.disabled=!!ended||!!u.dead;
      b.classList.toggle('booked',active);
      b.classList.toggle('riposte',active&&counterTurn>=0);
      b.classList.toggle('dim',!q.ready&&!active);
      b.classList.toggle('full',q.ult&&q.ready);
      b.setAttribute('aria-pressed',String(active));
      var tag=q.cd>0?Math.ceil(q.cd)+'초':q.ult?(me.uc>=100?'준비':Math.floor(me.uc)+'%'):
        i?(me.mp<q.mp?'마나 부족':'마나 '+q.mp):'행동 '+Math.ceil(q.ap);
      if(active)tag='예약'+(q.far?' · 거리':q.cd>0?' '+tag:me.mp<q.mp?' · 마나':me.gauge<q.ap?' · 행동':'');
      if(active&&counterTurn>=0&&q.ready)tag='반격 예약';
      var ratio=q.ult?me.uc:q.cd?100*(1-q.cd/Math.max(.01,fight.sim.skCd(me,D.SKILLS[fight.ids[i]]))):i?100:me.gauge*100/q.ap;
      var pct=Math.max(0,Math.min(100,Math.round(ratio)))+'%';
      if(b.style.getPropertyValue('--charge')!==pct)b.style.setProperty('--charge',pct);
      var timer=b.firstChild.lastChild,left=q.cd?String(Math.ceil(q.cd)):'';
      if(timer.textContent!==left)timer.textContent=left;
      b.classList.toggle('aiming',!!aim&&aim.slot===i);
      var cost=b.lastChild;if(cost.textContent!==tag)cost.textContent=tag;
    });
  }
  function step(now,press){
    if(drill&&(!drill.parent.isConnected||now>=drill.until)){o.close();return;}
    var t=drill&&course?Math.min(now,s.end)-s.go:now-s.go,p=rules.hazard(s.d,t),next=now<s.start?'hall':t<0?'intro':'fight';
    if(next!==mode){
      mode=next;target=null;
      if(mode!=='hall')chat.blur();
      $('.sr-talk').hidden=mode!=='hall';$('.sr-fight').hidden=mode!=='fight';
      $('.sr-life').hidden=mode==='intro';
      text('header b',course?'새해 첫 종':drill?'연습 · 어스름의 왕':mode==='hall'?'한빛탑 대기실':mode==='intro'?'서막 · 검은 해':'고대신 김썬규');
      if(mode==='hall')log.scrollTop=log.scrollHeight;
    }
    if(course&&mode==='fight')text('header b',course.phase(t)+'막 · '+course.name(t));
    if(helpers&&mode==='fight'&&!ended){
      var friends=helpers(Math.min(t,s.end-s.go-1));
      if(friends){roster=friends;board.receive(roster,t);}
    }
    var warn=p&&t<p.hit;
    if(warn&&p.freeze&&t>=p.hit-1350&&u.slipped!==p.i&&!u.frozenAt){
      target=null;u.frozenAt=p.i;
    }
    if(!warn||!p.freeze)u.frozenAt=0;
    if(!drill&&(!active()||!(course?D.bellNet:N).ready()||D.Online.uid!==u.id)){error({code:'account'});return;}
    if(!ended){
      var old=u.tick;
      if(!u.dead)R.bounds(u,Math.min(t,s.end-s.go-1),fight).forEach(function(ev){
        if(ev.i===counterTurn){
          if(!ev.evade)queued=-1;
          counterTurn=-1;
        }
        if(ev.evade)say(ev.break?'매듭 해제 · 반격 +55%':p&&p.safe&&p.safe.length?'마나 회복 · 반격 +55%':'회피! 다음 타격 +55%','#74ffff');
        if(ev.push){
          if(chase){chase=false;queued=-1;}
          thrust={at:now,by:ev.push};target=null;nextStep=now+240;
        }
        if(ev.hurt!=null)wound={at:now,msg:(ev.push?ev.push+'칸 밀림  ':'')+(ev.hurt?'-'+fmt(Math.ceil(ev.hurt*me.mhp/st.hp)):'방어!')};
      });
      fight.advance(Math.min(t,s.end-s.go-1));
      if(course&&B.link(u,roster,t,fight)){
        linkedAt=now;say('두 등불 연결! 행동 +30','#87fff4');sync(false);
      }
      if(u.dead&&!drill&&!u.retryAt){
        u.retryAt=(u.fell!=null?s.go+u.fell:now)+R.retryMs;
        target=null;queued=counterTurn=-1;
      }
      var changed=report(now);
      if(helpers){
        sum=u.dmg;late=u.late||0;
        roster.forEach(function(v){sum+=v.dmg;late+=v.late||0;});
        win=!B.life(maxHp,sum,late);
        // 연습에서만 즉시 일어나 다음 수까지 익힌다. 실전은 기존 5분 대기 그대로.
        if(u.dead&&!downAt){downAt=now;falls++;target=null;queued=counterTurn=-1;chase=false;}
        if(downAt&&now-downAt>1250){
          Object.assign(u,course.spawn(s.d,t),{hp:st.hp,dead:0,returned:t,busy:0,focus:0});
          fight=R.combat(u,s.go,true);me=fight.me;downAt=0;
          board=R.field(cv);board.receive(roster,t);
          say('연습 · 다시 일어났어요');
        }
      }
      if(drill&&(now>=s.end||(helpers?win:u.dead))){
        ended=now;target=null;
        keys.classList.remove('sun-skills');keys.innerHTML='<button data-retry>다시 연습</button><button data-close>돌아가기</button>';
        $('[data-retry]').onclick=function(){o.close();if(course)B.practice(drill.parent,u.hero,drill.until);else practice(drill.parent,u.hero);};
      }else if(now>=s.end)end(now);
      else{
        var moved=false,dest=target||approach(t,p);
        if(dest&&!u.dead&&now>=nextStep){
          var leave=warn&&R.red(p,u);
          if(mode==='hall'){
            u.x+=Math.sign(target.x-u.x);u.y+=Math.sign(target.y-u.y);
            nextStep=now+130;moved=true;
          }else if(mode==='fight'&&fight.step(dest.x,dest.y,t)){
            nextStep=now+fight.stride();moved=true;
            if(leave)u.dodge=p.i;
          }
          if(target&&target.x===u.x&&target.y===u.y)target=null;
        }
        if(queued>=0&&!press&&!u.dead&&mode==='fight'&&(!target||queued))cast(queued,t,now);
        if(!drill&&u.dead&&!u.sentDeath&&now>=(u.retrySend||0)){
          u.sentDeath=true;
          sync(true).then(function(ok){if(!ok&&u.dead){u.sentDeath=false;u.retrySend=N.now()+3000;}});
        }else if(!u.dead&&(moved||changed||old!==u.tick))sync(false);
      }
    }else if(!drill&&now-ended>=settle&&!finalizing){
      finalizing=true;o.close();
      finish(null,!!course);
      return;
    }
    var peers=roster.filter(function(v){return now-v.at<30000;});
    if(drill&&ended){
      text('header span',win?'토벌 성공':'연습 끝');
      if(helpers){
        var left=B.life(maxHp,sum,late);
        text('.sr-life b','남은 체력 '+fmt(left));
        $('.sr-life i').style.width=(100*left/maxHp)+'%';
        text('.sr-alert',(win?'토벌 성공':'연습 끝')+' · 쓰러진 횟수 '+falls+'회');
        text('.sr-hud',share(u.dmg,sum));
        $('.sr-alert').classList.remove('hot','evade');
        board.paint({time:t,now:now,u:u,peers:roster,calm:U.calm(),hit:0,fade:win?1:0});
        return;
      }
      $('.sr-life i').style.width='0%';
      text('.sr-alert',u.dead?'쓰러졌어요 · 붉은 칸 밖을 눌러 피하세요':'연습 완료 · 실전에서는 동료와 함께 싸워요');
      text('.sr-hud','내 피해 '+fmt(u.dmg)+'  ·  기록과 보상 없음');
      $('.sr-alert').classList.remove('hot');
      return;
    }
    text('header span',ended?'집계 '+clock(settle-now+ended):mode==='hall'?'개전 '+clock(s.start-now):mode==='fight'?(!drill?(peers.length+1)+'명 · ':'')+clock(s.end-now):'');
    var life=course?B.life(maxHp,sum,late):R.bossLife(drill?null:s.d,sum);
    var guarded=course&&t<course.reveal&&life===Math.round(maxHp*.15);
    text('.sr-life b',mode==='hall'?'참가 '+(peers.length+1)+'명 · 밤 10시 시작':(guarded?'보호 중  ':helpers?'연습  ':drill?'어스름의 왕  ':'')+fmt(life)+' / '+fmt(maxHp));
    $('.sr-life i').style.width=(100*life/maxHp)+'%';
    if(!drill){
      var waiting=mode==='fight'&&u.dead&&!ended,due=R.returnAt(s.d,u.retryAt),remain=due-now;
      $('.sr-share').hidden=mode==='intro';
      if(mode!=='intro')text('.sr-share',share(u.dmg,sum-myConfirmed+u.dmg));
      $('.sr-return').hidden=!waiting;
      if(waiting){
        back.disabled=retrying||!u.retryAt||remain>0||now>=s.end;
        text('[data-return]',retrying?'합류 중…':due>=s.end?'이번 전투는 관전만 가능해요':remain>0?'재도전까지 '+clock(remain):'다시 전투에 합류');
      }
      keys.hidden=!!u.dead;
    }
    if(mode==='fight'){
      var selected=fight.state(aim?aim.slot:Math.max(0,queued),t);
      var danger=warn&&!B.broken(p,u)&&(p.freeze?u.slipped===p.i:R.red(p,u)),far=selected.far,evading=escaping(p,t)&&!danger;
      var hint=warn?(course?p.tip:p.k===4?'불길이 뒤따라와요':p.k===5?'마나가 줄어요':p.k===2?'행동력이 줄어요':p.push?'두 칸 밀려요':'불길이 덮쳐요'):'';
      $('.sr-alert').classList.toggle('evade',!!(evading&&!u.dead&&!ended));
      $('.sr-alert').classList.toggle('hot',!!(danger&&!u.dead&&!ended));
      text('.sr-alert',ended?(win?'토벌 성공! 마지막 일격 확인 중':'시간 종료 · 피해 집계 중'):
        offline?'연결 확인 중 · 잠시 기다려 주세요':u.dead?(helpers?'연습 · 잠시 뒤 다시 일어나요':s.d===0?'기여 기록 유지 · 지금 다시 합류하세요':'대기실 · 전투를 지켜보며 기다려 주세요'):
        warn&&p.freeze?(danger?'얼음이 깨졌어요!':t<p.hit-1350?'곧 바닥이 얼어요 · 걸음을 멈추세요':p.tip):
        danger?(course?hint:'피하세요!  '+hint):
        course&&warn&&B.broken(p,u)?'매듭 해제 · 다음 타격은 반격':
        course&&warn&&p.safe.length?'등불을 나눠 지키면 행동 +30':
        course&&warn&&p.breakable?'안전 · 맞히면 매듭이 풀려요':
        guarded&&!warn?'다음 막이 열릴 때까지 힘을 모으세요':
        course&&t>=course.reveal&&t<course.reveal+1900?'탈이 깨졌다! 달을 삼킨 늑대':
        aim?buttons[aim.slot].title+(aim.on?' · 놓으면 실행':aim.self?' · 나에게 끌기':' · 보스에게 끌기'):
        chase&&far?(warn&&!approach(t,p)?'추격 대기 · 바닥을 눌러 이동':'사거리까지 접근 중 · 바닥을 누르면 취소'):
        evading?(far?'반격하려면 금빛 원 안으로 이동하세요':counterTurn>=0?'반격 예약 · 다시 누르면 취소':'지금 공격을 고르면 회피 후 반격'):
        warn?(p.k===4?'잠시 뒤 이 길에 불이 나요':far?'안전 · 금빛 원 안에서 공격하세요':'안전 · 지금 공격하세요'):
        p&&p.k===4?'보스가 건너뛰어요 · 두 길에서 나오세요':
        target&&me.gauge<fight.stepCost()?'행동력이 차면 계속 이동해요':far?'금빛 원 안으로 이동하세요':u.focus?'반격 준비 · 다음 타격 +55%':
        queued>=0?buttons[queued].title+' 예약 · 다시 누르면 취소':helpers&&t<2000?'연습 동료 2명 · 바닥은 이동, 보스는 공격':drill&&t<2000?'바닥은 이동 · 보스는 공격 · 기술은 눌러 쓰거나 끌기':'붉은 칸을 벗어나 반격하세요');
      hud(t);
    }
    return {fight:fight,bolt:boltAt&&!ended?now-boltAt:null,drill:!!drill,thrust:thrust,time:mode==='intro'?now-s.start:t,now:now,u:u,peers:peers,radius:selected?selected.radius:st.radius,aim:aim,target:target||approach(t,p),p:p,hit:Math.max(0,1-(now-lastHit)/260),
      link:linkedAt&&now-linkedAt<970?(now-linkedAt)/970:null,impact:impact,wound:wound,primed:counterTurn>=0,evading:evading,
      calm:U.calm(),battle:mode==='fight',intro:mode==='intro',note:note,fade:win?Math.min(1,(now-ended)/1300):0};
  }
  function loop(ms){
    if(!o.isConnected)return;
    if(ms-lastFrame>15){
      lastFrame=ms;var a=step(N.now());if(a)board.paint(a);
      if(!o.isConnected||(drill&&ended))return;
    }
    frame=requestAnimationFrame(loop);
  }
  o.onclose=function(){
    cancelAnimationFrame(frame);clearInterval(timer);if(net)net.close();
  };
  if(!drill){u.sentDeath=!!u.dead;receive(rows);}
  timer=setInterval(function(){if(document.hidden||drill&&ended)step(N.now());},350);
  frame=requestAnimationFrame(loop);
  return {rows:receive,error:error};
}
var el=document.getElementById('s-title');if(el&&el.querySelector('.title-top'))R.title(el);
})(DS);
