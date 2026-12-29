// 기술 구경에서 미리 볼 수 있는 사람을 찾고, 두 필살기를 같은 시계로 돌린다.
// 본편의 부대와 결투 기록에는 손대지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.ui || typeof document === 'undefined') return;
var U=DS.ui, esc=U.esc;
function head(title) {
  return '<header><b>'+title+'</b><button type="button" class="nav-exit nav-back" data-close aria-label="뒤로"></button></header>';
}
function options(keys,text) {
  return '<option value="">'+text+'</option>'+keys.map(function(k){
    return '<option value="'+esc(k)+'">'+esc(DS.CLASSES[k] ? DS.CLASSES[k].name : k)+'</option>';
  }).join('');
}
DS.skillShelf = function () {
  var rows=DS.wiShelfRows(), types=[], tags=[], pin=null, matches=[];
  // 필터가 실제로 거르는 효과와 목록에 보여 주는 기술을 맞춘다.
  rows.forEach(function(r){
    if(types.indexOf(r.w.cls)<0) types.push(r.w.cls);
    r.up=DS.SKILLS[DS.wiUlt(r.w.id,true)];
    r.motion=DS.awakeMotion(r.up);
    r.upTags=DS.wiSkillTags(r.w,true);
    r.tags.concat(r.upTags).forEach(function(t){ if(tags.indexOf(t)<0) tags.push(t); });
  });
  var html=head('위인 찾기')+
    '<div class="sg-query"><input type="search" aria-label="이름, 초성, 기술, 동작, 작품 찾기" maxlength="40" autocomplete="off" enterkeyhint="search" placeholder="이름 · 고유기 · 기술 · 작품"><button data-reset>초기화</button></div>'+
    '<div class="sg-filters"><select aria-label="병과">'+options(types,'모든 병과')+'<option value="ride">기병 전법</option></select><select aria-label="기본 기술 효과">'+options(tags.sort(),'기본 효과')+'</select></div>'+
    '<div class="sg-cohort">'+['전체','극장','우리 만화','새벽 영웅','각성 동작'].map(function(t,i){
      return '<button data-set="'+i+'" aria-pressed="'+(i===0)+'">'+t+'</button>';
    }).join('')+'</div>'+
    '<div class="sg-count"><output aria-live="polite"></output><span></span><button data-unpin hidden>취소</button></div>'+
    '<div class="sg-list" aria-label="기술을 볼 위인"><div class="sg-empty" hidden>맞는 위인이 없어요.<button data-reset>모두 보기</button></div>'+
    rows.map(function(r){
      var w=r.w;
      return '<div class="sg-person"><button data-person="'+esc(w.id)+'"><i>'+DS.dawnFace(w,false)+'</i><span><b>'+esc(w.n)+'</b> <small>'+esc(DS.CLASSES[w.cls].name)+'</small><strong>'+esc(w.sk.name)+'</strong><em>'+esc(r.tags.join(' · ') || '공격')+'</em></span></button>'+
        '<button data-pin="'+esc(w.id)+'" aria-label="'+esc(w.n)+' 비교">비교</button></div>';
    }).join('')+'</div>';
  // 그림은 보이는 줄부터 그린다. 검색할 때 목록을 새로 만들지 않아 한글 조합과 초점이 유지된다.
  var o=U.overlay('<div class="sg-book"></div>','skill-hall sg-layer'), box=o.querySelector('.sg-book');
  box.innerHTML=html;
  var input=box.querySelector('input'), selects=box.querySelectorAll('select'), group=0, list=box.querySelector('.sg-list');
  var persons=list.querySelectorAll('.sg-person'), status=box.querySelector('.sg-count'), obs;
  if (window.IntersectionObserver) obs=new IntersectionObserver(function(records){
    records.forEach(function(entry){
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      if (entry.target.isConnected) U.hydrate(entry.target);
    });
  },{root:list,rootMargin:'120px'});
  rows.forEach(function(r,i){
    r.el=persons[i];
    if (obs) obs.observe(r.el); else U.hydrate(r.el);
  });
  o.onclose=function(){ if(obs) obs.disconnect(); };
  function member(w) {
    if (!group || group===4) return true;
    var ids=group===1 ? DS.WI_SCR_IDS : group===2 ? DS.WI_KR_IDS : DS.WI_DAWN_IDS;
    return ids.indexOf(w.id)>=0;
  }
  function filter() {
    var q=input.value.toLowerCase().replace(/\s+/g,''), cls=selects[0].value, effect=selects[1].value;
    var up=group===4;
    selects[1].setAttribute('aria-label',up?'각성 기술 효과':'기본 기술 효과');
    selects[1].options[0].textContent=up?'각성 효과':'기본 효과';
    matches=[];
    rows.forEach(function(r){
      var w=r.w, tags=up?r.upTags:r.tags;
      var ok=(!q || r.key.indexOf(q)>=0) && (!cls || cls===w.cls || (cls==='ride' && !!r.up.ride)) &&
        (!effect || tags.indexOf(effect)>=0) && member(w);
      r.el.hidden=!ok;
      if (ok) {
        var second=!!(!up && !effect && q && r.secondKey && r.secondKey.indexOf(q)>=0);
        if (!!r.showUp!==up || !!r.showSecond!==second) {
          r.showSecond=second;
          r.el.querySelector('strong').textContent=second?'2단 · '+DS.SECOND[w.id].name:up?r.up.name:w.sk.name;
          r.el.querySelector('em').textContent=second?DS.secondInfo(w.id).aim:up?r.motion:tags.join(' · ') || '공격';
          r.showUp=up;
        }
        r.el.querySelector('[data-person]').disabled=pin===w;
        if (pin!==w) matches.push(w);
      }
    });
    box.querySelectorAll('[data-set]').forEach(function(b){ b.setAttribute('aria-pressed',+b.dataset.set===group); });
    list.classList.toggle('picking',!!pin);
    status.querySelector('output').textContent=matches.length+'명';
    status.querySelector('span').textContent=pin ? pin.n+' · 상대 선택' : up?'비교로 두 각성을 함께 봐요':'누르면 기본과 각성을 함께 봐요';
    status.querySelector('button').hidden=!pin;
    list.querySelector('.sg-empty').hidden=!!matches.length;
    list.scrollTop=0;
  }
  function reset() { input.value=selects[0].value=selects[1].value=''; group=0; filter(); }
  function pick(w) {
    input.blur();
    var trigger=box.querySelector('[data-person="'+w.id+'"]');
    var v=DS.skillPair(pin ? pin.id : w.id,pin ? w.id : null,group===4);
    if (!v) return;
    var done=v.onclose;
    v.onclose=function(){ done(); if(trigger.isConnected) trigger.focus({preventScroll:true}); };
  }
  input.oninput=filter;
  input.onkeydown=function(e){
    if (e.key!=='Enter' || e.isComposing) return;
    if (matches.length===1) pick(matches[0]); else input.blur();
  };
  selects[0].onchange=selects[1].onchange=filter;
  box.addEventListener('click',function(e){
    var b=e.target.closest('button'); if (!b || b.disabled || b.hasAttribute('data-close')) return;
    U.A('tap');
    if (b.hasAttribute('data-reset')) { if (!list.contains(b)) pin=null; reset(); }
    else if (b.hasAttribute('data-set')) { group=+b.dataset.set; filter(); }
    else if (b.dataset.pin) {
      pin=DS.WI[b.dataset.pin];
      if (matches.length===1) {
        input.value=selects[0].value=selects[1].value='';
        if(group!==4) group=0;
        filter();
      }
      else { var top=list.scrollTop; filter(); list.scrollTop=top; }
    } else if (b.hasAttribute('data-unpin')) { pin=null; filter(); }
    else if (b.dataset.person) pick(DS.WI[b.dataset.person]);
  });
  filter();
  return o;
};
// 한 번에 여럿을 맞힌 것과 한 사람을 거듭 맞힌 것을 나눠 읽는다.
// 기술이 끝나면 세기를 멈춰 뒤늦은 화상이나 평타가 앞선 연격에 끼지 않게 한다.
function playResult(sample,sid,slot) {
  var sim=sample.sim, targets={}, hits={}, heal={}, shield={}, marks={}, pulled={}, boost={}, moved={};
  sim.units.forEach(function(u){if (u.side==='enemy') targets[u.id]=[u.x,u.y];});
  var effects={}, flight='', on=false, seq=null, pulse=0, healedAt={};
  var bonusHeal=DS.SKILLS[sid].eff.some(function(e){return e.t==='wMhp'||e.t==='wFour';});
  function effect(name,id) {
    if (!name) return;
    if (!effects[name]) effects[name]={};
    effects[name][id]=1;
  }
  function count(set) { return Object.keys(set).length; }
  function line() {
    var n=count(hits), times=Object.keys(hits).map(function(id){return hits[id];});
    var top=n ? Math.max.apply(null,times) : 0;
    var first=n ? n+'명 명중' : '';
    if (top>1) first=n===1 ? top+'연타' : n+'명 · '+(Math.min.apply(null,times)===top ? top+'타씩':'최대 '+top+'타');
    if (count(heal)) {
      var pulses = Math.max.apply(null,Object.keys(heal).map(function(id){return heal[id];}));
      first=count(heal)+'명 회복'+(pulses>1?' · '+pulses+'회':'');
    }
    var extra='';
    if (count(moved)) {
      var ds=Object.keys(moved).map(function(id){return moved[id];}), max=Math.max.apply(null,ds);
      extra=(ds.length===1?'':Math.min.apply(null,ds)===max?ds.length+'명 ':'최대 ')+max+'칸 밀침';
    } else if (count(pulled)) extra=count(pulled)+'명 끌어당김';
    else if (flight) extra=flight;
    else if (count(shield)) extra=count(shield)+'명 보호막';
    else if (count(boost)) extra=count(boost)+'명 공격 강화';
    else if (count(marks)) extra=count(marks)+'명 표식';
    // 공격에 딸린 상태도 실제로 걸렸을 때만 보여 준다. 전체 효과는 본문에 남는다.
    if (!extra) {
      var type=Object.keys(effects)[0];
      if (type) extra=count(effects[type])+'명 '+type;
    }
    return [first,extra].filter(Boolean).join(' · ');
  }
  return function(events) {
    if (seq===false || !events.length) return;
    events.forEach(function(e){
      if (e.t==='skill' && e.sk===sid && e.id===sim.heroId) { on=true; seq=e.qid; }
      if (!on) return;
      if (bonusHeal && (e.t==='ultPulse'||e.t==='beat') && e.qid===seq) pulse++;
      var id=e.id, pos=targets[id];
      if (e.t==='wiMark' && e.k==='aloft' && id===sim.heroId && e.ids.length) {
        flight=e.ids.length+'명 '+e.dur+'초 비행';
      }
      if (pos) {
        if (e.t==='hit' && e.by===sim.heroId) hits[id]=(hits[id]||0)+1;
        if (e.t==='status' && e.s==='mark') marks[id]=1;
        if (e.t==='status') effect(({burn:'화상',slow:'둔화',wet:'젖음'})[e.s],id);
        if (e.t==='buff' && e.p<0) effect(({atk:'공격 약화',def:'방어 약화'})[e.s],id);
        if (e.t==='knock') {
          var d=Math.abs(e.x-pos[0])+Math.abs(e.y-pos[1]);
          if (d>0) { if (e.pull) pulled[id]=1; else moved[id]=d; }
        }
      } else {
        // 같은 박자에 최대 체력이나 병과에 따른 추가 회복이 붙어도 한 번으로 읽는다.
        if (e.t==='heal' && e.v>0 && (!pulse || healedAt[id]!==pulse)) {
          healedAt[id]=pulse;
          heal[id]=(heal[id]||0)+1;
        }
        if (e.t==='buff' && e.s==='def' && e.p>0) effect('방어 강화',id);
        if (e.t==='buff' && e.s==='shd') shield[id]=1;
        if (e.t==='buff' && e.s==='atk' && e.p>0) boost[id]=1;
      }
      if (e.t==='seqEnd' && e.qid===seq) { on=false; seq=false; }
    });
    if (!on && seq!==false) return;
    var result=line();
    if (result && result!==slot.textContent) {
      slot.textContent=result;
      slot.classList.add('sg-result');
    }
    if (!seq) seq=false;
  };
}
// 각 창에 별도 모의 전장을 두되 두 쪽 모두 같은 순간에 기술을 건다. 피해량은 서로 다른 표적을 합산하지 않는다.
DS.skillPair = function (id, other, awakened) {
  var a=DS.WI[id], b=other ? DS.WI[other] : a;
  var choices=DS.wiShelfRows().map(function(r){return r.w;});
  if (!a || !b || choices.indexOf(a)<0 || choices.indexOf(b)<0) return null;
  var same=a===b, aw=!same && !!awakened, slow=false, paused=false, time=0, last=0, frame, obs, actors=[];
  var o=U.overlay('<div class="sg-pair">'+head(same?esc(a.n)+' · 기본과 각성':'두 기술 비교')+
    '<div class="sg-fields"></div><div class="sg-meter"><i></i></div><div class="sg-actions">'+
    '<button data-speed aria-pressed="false">느리게</button><button data-step hidden aria-label="0.1초 앞으로">0.1초 ▶</button><button data-hold>멈춤</button><button data-again>다시 보기</button>'+
    (same?'':'<button data-aw>'+(aw?'기본 보기':'각성 보기')+'</button>')+'</div><div class="sg-detail"></div></div>','skill-hall sg-layer sg-stage');
  var root=o.querySelector('.sg-pair'), grid=root.querySelector('.sg-fields'), hold=root.querySelector('[data-hold]'), bar=root.querySelector('.sg-meter i');
  var speed=root.querySelector('[data-speed]'), step=root.querySelector('[data-step]');
  function controls() {
    var ended=time>=5.5;
    speed.hidden=paused && !ended;
    step.hidden=!speed.hidden;
    hold.disabled=ended;
    hold.textContent=ended?'끝':paused?'계속':'멈춤';
  }
  function clear() {
    cancelAnimationFrame(frame);
    if (obs) obs.disconnect();
    actors.forEach(function(p){ p.view.map=null; });
    actors=[];
  }
  o.onclose=clear;
  function draw(p,dt) {
    var v=p.view, cv=v.cv;
    if (v.W!==cv.clientWidth || v.H!==cv.clientHeight) v.resize();
    // 짧은 폰에서는 원래의 인물 크기를 지키고, 긴 화면만 기술 위에 여백을 둔다.
    // 미나토의 마지막 이동은 일곱째 줄까지 닿는다. 처음부터 착지할 발밑까지 담는다.
    var span=p.longStep?128:Math.min(122,Math.max(104,v.H*.72));
    v.k0=v.kb=v.k=Math.min(v.W/176,v.H/span);
    v.cam.x=(176-v.W/v.k)/2; v.cam.y=((p.longStep?136:124)-v.H/v.k)/2;
    var events=p.sample.sim.drain();
    p.read(events);
    v.frame(dt,events);
  }
  function advance(dt) {
    time=Math.min(5.5,time+dt);
    actors.forEach(function(p){
      p.sample.sim.update(dt);
      if(!p.fired && time>=.4) { p.fired=true; p.sample.cast(); }
      draw(p,dt);
    });
    bar.style.transform='scaleX('+(time/5.5)+')';
    if (time>=5.5) controls();
  }
  function tick(now) {
    if (!o.isConnected || paused) return;
    var dt=Math.min(.065,Math.max(0,(now-last)/1000))*(slow ? .5 : 1);
    last=now;
    if (!document.hidden) advance(dt);
    if (time<5.5) frame=requestAnimationFrame(tick);
  }
  function start() {
    clear(); time=0; paused=false; controls(); bar.style.transform='scaleX(0)';
    var notes='';
    grid.innerHTML=[a,b].map(function(w,i){
      var up=same ? !!i : aw, sid=DS.wiUlt(w.id,up), s=DS.SKILLS[sid], title=same ? (up?'각성':'기본') : w.n;
      var tags=DS.wiSkillTags(w,up).join(' · ');
      notes+='<p><b>'+esc(title)+'</b> '+(up ? '<em class="aw-action">'+esc(DS.awakeMotion(s))+'</em> ' : '')+esc(DS.wiSkillText(s))+'</p>';
      return '<section data-move="'+esc(sid)+'"><div><b>'+esc(title)+'</b><strong>'+esc(s.name)+'</strong></div>'+
        '<canvas class="px" aria-label="'+esc(w.n+' '+s.name)+'"></canvas><small>'+esc(tags || '공격')+'</small></section>';
    }).join('');
    var detail=root.querySelector('.sg-detail');
    if (!same) notes+=[a,b].map(function(w) { return '<p><b>'+esc(w.n)+'</b></p>'+DS.secondCard(w.id); }).join('');
    else notes+=DS.secondCard(a.id);
    detail.innerHTML=notes; detail.scrollTop=0;
    root.scrollTop=0;
    actors=[a,b].map(function(w,i) {
      var cell=grid.children[i], sample=DS.skillSample(w.cls,w,cell.dataset.move,true), v=new DS.View(cell.querySelector('canvas'));
      v.setScene(sample.sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.trans=null; v.focus=null; v.skillPreview=true;
      // 이름은 각 화면 위에 있으므로 겹치는 말풍선은 생략하고 소리는 한 쪽만 낸다.
      var label=v.float;
      v.float=function(x,y,t,c,opt){return opt && opt.num ? label.call(this,x,y,t,c,Object.assign({},opt,{s:1,pk:1.15,big:false})) : {};};
      if(i) v.sfx=function(){};
      return {view:v,sample:sample,longStep:w.id==='minato',fired:false,read:playResult(sample,cell.dataset.move,cell.querySelector('small'))};
    });
    if (window.ResizeObserver) {
      obs=new ResizeObserver(function(){ actors.forEach(function(p){ draw(p,0); }); });
      actors.forEach(function(p){ obs.observe(p.view.cv); });
    }
    actors.forEach(function(p){draw(p,0);});
    last=performance.now(); frame=requestAnimationFrame(tick);
  }
  hold.onclick=function(){
    paused=!paused; controls();
    if(paused) cancelAnimationFrame(frame);
    else { last=performance.now(); frame=requestAnimationFrame(tick); }
  };
  // 멈춘 채 두 전장을 각각 0.05초씩 두 번 그린다. 첫 타격 직후도 천천히 넘겨 볼 수 있다.
  step.onclick=function(){
    if (!paused || time>=5.5) return;
    advance(.05);
    if(time<5.5) advance(.05);
  };
  speed.onclick=function(){
    slow=!slow; this.setAttribute('aria-pressed',slow);
    if(time>=5.5) start();
  };
  root.querySelector('[data-again]').onclick=start;
  if (!same) root.querySelector('[data-aw]').onclick=function(){
    aw=!aw; this.textContent=aw?'기본 보기':'각성 보기';start();
  };
  start();
  return o;
};
})();
