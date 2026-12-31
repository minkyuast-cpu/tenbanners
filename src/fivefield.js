// 역대 맹주전 · 전투 상태는 하나만 진행하고 손님의 화면 좌표만 돌린다.
(function (D) {
'use strict';
var U=D.ui, opposite=function(s){return s==='ally'?'enemy':'ally';};
function mirror(sim) {
  var m=Object.create(sim), X=sim.w-1, Y=sim.h-1;
  m.byId=Object.create(null); m.units=[];
  function point(p) { return [X-p[0],Y-p[1]]; }
  function flip(e) {
    var r=Object.assign({},e);
    if(typeof e.x==='number') r.x=X-e.x;
    if(typeof e.y==='number') r.y=Y-e.y;
    if(typeof e.tx==='number') r.tx=X-e.tx;
    if(typeof e.ty==='number') r.ty=Y-e.ty;
    if(e.side==='ally'||e.side==='enemy') r.side=opposite(e.side);
    if(Array.isArray(e.from)) r.from=point(e.from);
    if(Array.isArray(e.to)) r.to=point(e.to);
    if(e.tiles) r.tiles=e.tiles.map(point);
    return r;
  }
  function update() {
    m.units.length=sim.units.length;
    sim.units.forEach(function(u,i){
      var v=m.byId[u.id];
      if(!v || Object.getPrototypeOf(v)!==u) v=m.byId[u.id]=Object.create(u);
      v.side=opposite(u.side); v.arSide=v.side==='enemy'?1:0;
      v.x=X-u.x; v.y=Y-u.y; m.units[i]=v;
    });
    m.hz=sim.hz.map(flip);
  }
  m.at=function(x,y){var u=sim.at(X-x,Y-y);return u && m.byId[u.id];};
  update();
  return {scene:m,events:function(es){update();return es.map(flip);}};
}
function squad(a,team,foe) {
  return '<div class="fv-strip'+(foe?' foe':'')+'">'+a.map(function(u,i){
    var m=team[i];
    return '<span data-fighter="'+u.id+'" aria-label="'+U.esc(m.g+'대 '+m.c.name)+'">'+
      D.hallSpr(D.hallChampRow(u.id,m.c),2)+'<b>'+m.g+'대</b><i></i><em></em></span>';
  }).join('')+'</div>';
}
function alive(a){return a.reduce(function(n,u){return n+(!u.dead?1:0);},0);}
function amount(n){return Math.round(n).toLocaleString('ko-KR');}
function result(b,mine,foe,opt,next) {
  var draw=b.win==='draw', win=b.win===(opt.guest?'enemy':'ally');
  var st=b.stats[opt.guest?'enemy':'ally'];
  function stats(line,title,red) {
    var first=line.reduce(function(f,u){return u.dead && (!f || u.deadT<f.deadT)?u:f;},null);
    return '<section'+(red?' class="foe"':'')+'><h4><span>'+U.esc(title)+' · '+alive(line)+'명 생존</span>'+
      (first?'<small>첫 탈락 '+first.generation+'대 · '+first.deadT.toFixed(1)+'초</small>':'')+'</h4>'+
      line.map(function(u) {
        return '<div><span>'+u.generation+'대 '+U.esc(u.name)+'</span><b>'+amount(b.dmg[u.id])+'</b>'+
          '<b>'+amount(b.heal[u.id])+'</b><b>'+b.guards[u.id]+'</b></div>';
      }).join('')+'</section>';
  }
  U.A(win?'win':'open');
  return '<div class="fv-report"><h2>'+(draw?'무승부':win?'승리':'패배')+'</h2><p>'+
    (b.how==='time'?'시간 종료 · 생존 수와 남은 체력 비율로 판정':'전멸로 종료')+' · '+b.t.toFixed(1)+'초</p>'+
    '<div class="fv-score"><b>정확한 지휘 '+st.perfect+'회</b><span>막은 피해 '+amount(st.blocked)+'</span><span>추가 피해 '+amount(st.extra)+'</span></div>'+
    '<div class="fv-stats"><span>맹주</span><b>피해</b><b>회복</b><b>방어</b></div>'+
    stats(mine,'우리 진형',false)+stats(foe,opt.foe,true)+'</div>'+
    '<footer><button class="btn" data-close>돌아가기</button>'+
    (opt.link?'':'<button class="btn" data-edit>진형 수정</button><button class="btn gold" data-retry>'+(next?'다음 상대':'다시 도전')+'</button>')+'</footer>';
}
var WINDOW=36, FIRST=80, EVERY=200;
D.fiveField=function(a,b,opt) {
  var seed=opt.seed||1+Math.floor(Math.random()*2147483646), battle=D.fiveBattle(a,b,{seed:seed});
  if(!battle){U.toast('진형을 다시 확인해 주세요.');return null;}
  var guest=opt.guest, link=opt.link, mine=guest?battle.B:battle.A, foe=guest?battle.A:battle.B;
  var side=guest?'enemy':'ally', rev=guest?mirror(battle.sim):null;
  var mode=link?'실시간':opt.practice?'연습전':'등록전';
  var rule=D.FIVE_BATTLE;
  function foeOrder(round){return round%2===0 && opt.plan>1?opt.plan:1;}
  var o=U.overlay('<header class="sr-head"><b>'+mode+' · '+U.esc(opt.foe)+'</b><span></span><button data-close aria-label="나가기">×</button></header>'+
    squad(foe,guest?a:b,true)+'<div class="fv-land"><canvas></canvas><strong></strong></div>'+squad(mine,guest?b:a,false)+
    '<div class="fv-pad"><p aria-live="polite"></p><i><em></em></i>'+
    '<button type="button" data-order="2"><b>패링</b><small>피해 −'+Math.round(100*rule.guard[2])+'%</small></button>'+
    '<button type="button" data-order="3"><b>돌파</b><small>공격 +'+Math.round(100*rule.drive)+'%</small></button></div>',
    'modal sr-pop fv-fight');
  var cv=o.querySelector('.fv-land canvas'), V=new D.View(cv);
  V.liveDuel=!!link; V.mtag='none'; V.pace=1;
  // 전원이 보여야 하므로 필살기 도중에도 한 사람만 확대하지 않는다.
  V.spotZ=function(){return 1;};
  // 한꺼번에 맞는 열 명의 상태 문구가 전장을 덮지 않도록 한다. 기술 외침과 피해·회복 수치는 남긴다.
  var label=V.float;
  V.float=function(x,y,text,color,op){
    if(!op || (!op.num && !op.call && !op.leg && !op.big)){
      var count=0;
      for(var i=this.floats.length-1;i>=0;i--){
        var f=this.floats[i];
        if(f.num || f.call || f.leg || f.big || f.t>=f.life*.8) continue;
        if(++count>5 || (f.text===text && Math.abs(f.x-x*16-8)<36 && Math.abs(f.y-y*16)<46)) return {};
      }
      op=Object.assign({},op,{life:Math.min(.7,op&&op.life||.7)});
    }
    return label.call(this,x,y,text,color,op);
  };
  V.setScene(rev?rev.scene:battle.sim,{rows:battle.rows,theme:'highland',seed:39,pois:[],decor:[]});
  function size(){
    V.resize();
    V.k=V.k0=V.kb=Math.min(V.W/(V.mw*16),V.H/(V.mh*16));
  }
  size();
  var hud=o.querySelector('header span'), banner=o.querySelector('.fv-land strong'), pad=o.querySelector('.fv-pad');
  var note=pad.querySelector('p'), pin=pad.querySelector('em'), keys=pad.querySelectorAll('button');
  var elapsed=0, gate=FIRST, input=null, at=null, zone=22, lastUntil=0, report='', previous=null;
  var last=performance.now(), start=last+(U.calm()?500:1600), raf, wait=false, doneAt=0, finished=false;
  var cells=Array.from(o.querySelectorAll('[data-fighter]')).map(function(el){
    return {el:el, bar:el.querySelector('i'), power:el.querySelector('em'), u:battle.sim.byId[el.dataset.fighter]};
  });
  var state={battle:battle,view:V,abort:function(){o.close();}};
  o.five=state;
  function gaugeZone(){
    pad.style.setProperty('--zone',zone*100/WINDOW+'%');
    pad.style.setProperty('--end',(zone+8)*100/WINDOW+'%');
  }
  gaugeZone();
  function gauge(){return battle.tick-gate+WINDOW;}
  function gold(p){return p>=zone && p<zone+8;}
  function press(e){
    if(e.type==='pointerdown' && !e.isPrimary)return;
    if(e.type==='click' && e.detail)return;
    var p=gauge();
    if(input!=null || wait || battle.done || p<0 || p>=WINDOW)return;
    input=gold(p)?+e.currentTarget.dataset.order:p>=13 && p<35?1:0;
    at=p; U.A(input===2?'shieldSlam':input===3?'slam':input?'tap':'deny'); paint();
  }
  keys.forEach(function(el){
    el.addEventListener('pointerdown',press);
    el.addEventListener('click',press);
  });
  function put(el,text){if(el.textContent!==text)el.textContent=text;}
  function feedback(){
    var g=battle.active(side), enemy=battle.active(opposite(side));
    var theirs=enemy && enemy.grade>=2?(enemy.grade===2?'상대 패링':'상대 돌파')+'  ·  ':'';
    if(g && g.grade>=2) {
      var sec=((g.until-battle.tick+1)/20).toFixed(1);
      return theirs+(g.grade===2?'패링 ':'돌파 ')+sec+'초 · '+amount(g.total)+(g.grade===2?' 막음':' 추가 피해');
    }
    return theirs+(previous && previous.total?amount(previous.total)+' 막음':report);
  }
  function paint(){
    var p=gauge(), open=p>=0 && p<WINDOW && !wait && !battle.done;
    put(hud,alive(mine)+' : '+alive(foe)+'　'+Math.ceil(battle.max-battle.t)+'초');
    var us=0,them=0;
    cells.forEach(function(c){
      var pct=c.u.dead?0:Math.max(0,Math.ceil(c.u.hp*100/c.u.mhp)), power=c.u.dead?0:Math.floor(c.u.uc||0);
      if(power>=85){if(c.u.side===side)us++;else them++;}
      if(pct!==c.hp){
        c.hp=pct; c.bar.style.width=pct+'%'; c.el.classList.toggle('down',pct===0);
      }
      if(power!==c.uc){c.uc=power; c.power.style.width=power+'%';}
      var g=battle.active(c.u.side), stance=g && g.grade>1?g.grade:0;
      if(c.stance!==stance){c.stance=stance; c.el.dataset.stance=stance;}
    });
    put(banner,wait?'상대와 맞추는 중':last<start?'우리 진영은 아래쪽':'');
    pad.classList.toggle('open',open);
    keys.forEach(function(key){
      key.disabled=!open || input!=null;
      key.classList.toggle('ready',open);
      key.classList.toggle('hit',open && gold(p) && input==null);
      key.classList.toggle('chosen',input===+key.dataset.order);
    });
    if(open){pin.style.width='';pin.style.left=(at==null?p:at)*100/WINDOW+'%';}
    else {
      var active=battle.active(side), r=active && active.grade>1?active:null;
      pin.style.width=(battle.done?0:r?(r.until-battle.tick+1)/rule.rally:1+p/(gate===FIRST?FIRST-WINDOW:EVERY-WINDOW))*100+'%';
      var order=r?r.grade:0;
      if(+pin.dataset.order!==order)pin.dataset.order=order;
    }
    var foePlan=link?1:foeOrder((gate-FIRST)/EVERY);
    var ready=foePlan>1?(foePlan===2?'상대 패링 예정':'상대 돌파 예정')+' · 금빛 칸에서 지휘하세요':us+them?'필살기 임박　우리 '+us+'명 · 상대 '+them+'명':'금빛 칸에 맞춰 한쪽을 누르세요';
    put(note,battle.done?'전투 종료':wait?'양쪽 기록을 확인하고 있어요.':battle.tick===gate?'판정 중':open?
      (input==null?ready:['타이밍을 놓쳤어요','한 번 방어 준비','정확해요! 패링 준비','정확해요! 돌파 준비'][input]):
      battle.tick<lastUntil?feedback():'안 누르면 자동 방어 · 지휘까지 '+Math.ceil(-p/20)+'초');
  }
  function advance(){
    if(battle.tick===gate) {
      var my=input==null?1:input, round=(gate-FIRST)/EVERY, other=link?link.sync(round,my,battle.hash()):foeOrder(round);
      if(other==null)return false;
      battle.guard(side,my); battle.guard(opposite(side),other);
      previous=battle.active(side);
      report=my===1?'한 번 방어 · 다음 한 방을 줄여요':'이번 방어 실패';
      lastUntil=gate+(my===1?rule.span:rule.rally)+1;
      // 두 기기에서 같은 구간을 보여 주되 전투의 무작위 순서를 건드리지 않는다.
      zone=[15,24,19][(seed+round)%3]; gaugeZone();
      gate+=EVERY; input=at=null;
    }
    return true;
  }
  function frame(now){
    if(!o.isConnected)return;
    var dt=Math.min(.1,Math.max(0,(now-last)/1000)), es=[];
    last=now;
    if(V.W!==cv.clientWidth || V.H!==cv.clientHeight) size();
    if(now>=start && !battle.done){
      elapsed+=dt;
      while(elapsed>=.05 && !battle.done){
        if(!advance()){elapsed=0;wait=true;break;}
        wait=false; elapsed-=.05;
        es=es.concat(battle.step());
      }
    }
    if(!o.isConnected)return;
    if(battle.done && !doneAt)doneAt=now;
    if(battle.done && !finished) {
      finished=!link || link.finish(battle.hash()); wait=!finished;
      if(!o.isConnected)return;
    }
    if(finished && now-doneAt>900){
      V.map=null; o.five=null;
      var sheet=o.querySelector('.sheet');
      var next=opt.onWin && battle.win==='ally' && opt.onWin();
      sheet.innerHTML=result(battle,mine,foe,opt,next);
      if(!link){
        sheet.querySelector('[data-edit]').onclick=function(){o.close();opt.edit();};
        sheet.querySelector('[data-retry]').onclick=function(){
          if(!o.isConnected)return;
          o.close();
          if(next)next();
          else D.fiveField(a,b,Object.assign({},opt,{seed:seed}));
        };
      }
      return;
    }
    if(rev)es=rev.events(es);
    es.forEach(function(e){
      if(e.t!=='fiveGuard' && e.t!=='fiveDrive')return;
      var u=V.sim.byId[e.id], c=cells.find(function(x){return x.u.id===e.id;});
      if(!u || !c || c.gate===gate)return;
      c.gate=gate;
      var drive=e.t==='fiveDrive';
      V.float(u.x,u.y,drive?'돌파':e.grade===2?'패링!':'방어',drive?'#ffbd73':'#9cfff0',{dy:-16,life:.7});
    });
    V.frame(wait?0:dt,es); paint();
    raf=requestAnimationFrame(frame);
  }
  o.onclose=function(){cancelAnimationFrame(raf);V.map=null;o.five=null;if(link&&!finished)link.leave();};
  raf=requestAnimationFrame(frame);
  return state;
};
})(DS);
